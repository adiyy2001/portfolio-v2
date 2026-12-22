import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const SIGNAL = {
  type: 'ErrorReportingSignal',
  message: 'Daily error reporting signal',
  tag: 'signal',
  tagValue: 'daily',
  fingerprint: 'error-reporting-signal',
};

export function labelSignal(event, signal) {
  if (event.exception?.values?.at(-1)?.type !== signal.type) return event;
  const labelled = {
    ...event,
    tags: { ...event.tags, [signal.tag]: signal.tagValue },
    fingerprint: [signal.fingerprint],
  };
  delete labelled.request;
  delete labelled.transaction;
  return labelled;
}

export function eventsIn(envelope) {
  return envelope.split('\n').flatMap(line => {
    try {
      const item = JSON.parse(line);
      return item.exception ? [item] : [];
    } catch {
      return [];
    }
  });
}

export function faultsOf(event, signal = SIGNAL) {
  const failure = event.exception?.values?.at(-1) ?? {};
  const text = JSON.stringify(event);
  return [
    failure.type === signal.type || 'type',
    failure.value === signal.message || 'message',
    failure.mechanism?.handled === false || 'caught by the page itself',
    event.tags?.[signal.tag] === signal.tagValue || 'tag',
    event.fingerprint?.join() === signal.fingerprint || 'fingerprint',
    (event.level ?? 'error') === 'error' || 'level',
    !event.request || 'request',
    !event.user?.id || 'user',
    !event.user?.email || 'email',
    !event.user?.ip_address || 'address',
    !/cookie/i.test(text) || 'cookie',
  ].filter(result => result !== true);
}

const belongsTo = hosts => url =>
  hosts.some(host => url.hostname === host || url.hostname.endsWith(`.${host}`));

export async function sendSignal({ chromium, config, dryRun, waitMs = 20000 }) {
  const browser = await chromium.launch();
  try {
    const page = await (await browser.newContext()).newPage();
    await page.route(belongsTo(config.countersKeptOut), route => route.abort());
    if (dryRun)
      await page.route(belongsTo([config.reportHost]), route =>
        route.fulfill({
          status: 200,
          headers: { 'access-control-allow-origin': '*' },
          contentType: 'application/json',
          body: '{}',
        }),
      );
    const answered = page.waitForResponse(
      response =>
        belongsTo([config.reportHost])(new URL(response.url())) &&
        eventsIn(response.request().postData() ?? '').some(
          event => event.exception.values?.at(-1)?.type === SIGNAL.type,
        ),
      { timeout: waitMs * 2 },
    );
    answered.catch(() => undefined);
    await page.goto(config.page, { waitUntil: 'load', timeout: waitMs });
    await page.waitForFunction(() => window.Sentry?.onLoad, null, { timeout: waitMs });
    await page.evaluate(`new Promise((ready) => {
      const labelEvent = ${labelSignal.toString()};
      window.Sentry.onLoad(() => {
        window.Sentry.addEventProcessor((event) => labelEvent(event, ${JSON.stringify(SIGNAL)}));
        ready();
      });
      window.Sentry.forceLoad();
    })`);
    await page.evaluate(signal => {
      setTimeout(() => {
        const failure = new Error(signal.message);
        failure.name = signal.type;
        throw failure;
      });
    }, SIGNAL);
    const response = await answered;
    const [event] = eventsIn(response.request().postData());
    return { status: response.status(), faults: faultsOf(event), event };
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? 'playwright');
  const config = JSON.parse(
    readFileSync(new URL('./error-signal.config.json', import.meta.url), 'utf8'),
  );
  const dryRun = !process.argv.includes('--send');
  const { status, faults, event } = await sendSignal({ chromium, config, dryRun });
  console.log(`${dryRun ? 'dry run, nothing left the browser' : 'sent'}: answer ${status}`);
  if (dryRun) console.log(JSON.stringify(event, null, 2));
  if (faults.length) console.log(`breaks the contract: ${faults.join(', ')}`);
  process.exitCode = status === 200 && faults.length === 0 ? 0 : 1;
}
