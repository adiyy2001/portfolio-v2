import { mkdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';

const playwrightEntry =
  process.env.PLAYWRIGHT_ENTRY ??
  join(homedir(), '.cache/jci-tools/node_modules/playwright/index.mjs');
const { chromium } = await import(playwrightEntry);

const blockedHosts = [
  'googletagmanager.com',
  'google-analytics.com',
  'clarity.ms',
  'goatcounter.com',
  'gc.zgo.at',
];
const touchTargetWarn = 44;
const touchTargetHard = 24;

const windows = [
  { name: '390x844', width: 390, height: 844, deviceScaleFactor: 2, touch: true },
  { name: '375x667', width: 375, height: 667, deviceScaleFactor: 2, touch: true },
  { name: '1440x900', width: 1440, height: 900, deviceScaleFactor: 1, touch: false },
];

const states = [
  { name: 'banner', consent: null },
  { name: 'znany', consent: 'denied' },
];

const measuredRoutes = [
  {
    path: '/',
    slug: 'home',
    ctas: [
      { id: 'hero-quote', selector: '[data-cta="hero-quote"]', required: true },
      { id: 'hero-call', selector: '[data-cta="hero-call"]', required: true },
      { id: 'hero-scan', selector: '[data-cta="hero-scan"]', required: true },
    ],
  },
  {
    path: '/uslugi/strony-internetowe/',
    slug: 'strony-internetowe',
    ctas: [
      { id: 'service-quote', selector: '[data-cta="service-quote"]', required: false },
      { id: 'service-tel', selector: 'a[href^="tel:"]', required: false },
    ],
  },
  {
    path: '/uslugi/sklepy-internetowe/',
    slug: 'sklepy-internetowe',
    ctas: [
      { id: 'service-quote', selector: '[data-cta="service-quote"]', required: false },
      { id: 'service-tel', selector: 'a[href^="tel:"]', required: false },
    ],
  },
];

const shotOnlyRoute = {
  path: '/dla-rekrutera/',
  slug: 'dla-rekrutera',
  views: [
    { window: '390x844', state: 'banner' },
    { window: '1440x900', state: 'znany' },
  ],
};

function parseArguments(argv) {
  const positional = argv.filter(item => !item.startsWith('--'));
  const flags = Object.fromEntries(
    argv
      .filter(item => item.startsWith('--'))
      .map(item => {
        const [key, value] = item.slice(2).split('=');
        return [key, value ?? true];
      }),
  );
  return {
    baseUrl: positional[0],
    outDir: positional[1],
    label: flags.label ?? 'run',
    requirePresent: Boolean(flags['require-present']),
  };
}

const { baseUrl, outDir, label, requirePresent } = parseArguments(process.argv.slice(2));

if (!baseUrl || !outDir) {
  console.error(
    'usage: node first-screen.mjs <baseUrl> <outDir> [--label=<label>] [--require-present]',
  );
  process.exit(2);
}

const absoluteOutDir = resolve(outDir);
mkdirSync(absoluteOutDir, { recursive: true });

function isBlocked(url) {
  const { hostname } = new URL(url);
  return blockedHosts.some(host => hostname === host || hostname.endsWith(`.${host}`));
}

function measureInPage({ selector, touch, warnAt, hardAt }) {
  const describe = node =>
    node
      ? [
          node.tagName.toLowerCase(),
          node.className && typeof node.className === 'string'
            ? `.${node.className.trim().split(/\s+/).join('.')}`
            : '',
          node.dataset?.cta ? `[data-cta=${node.dataset.cta}]` : '',
        ].join('')
      : null;

  const banner = document.querySelector('.consent');
  const bannerRect = banner ? banner.getBoundingClientRect() : null;
  const viewportHeight = window.innerHeight;
  const viewportWidth = window.innerWidth;
  const bannerInfo = bannerRect
    ? {
        present: true,
        top: Math.round(bannerRect.top * 10) / 10,
        height: Math.round(bannerRect.height * 10) / 10,
        share: Math.round((bannerRect.height / viewportHeight) * 10000) / 10000,
      }
    : { present: false, top: null, height: 0, share: 0 };

  const base = { bannerInfo, viewportWidth, viewportHeight };
  if (!selector) return base;

  const element = document.querySelector(selector);
  if (!element) return { present: false };

  const rect = element.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const inViewport =
    centerX >= 0 && centerX <= viewportWidth && centerY >= 0 && centerY <= viewportHeight;
  const hit = inViewport ? document.elementFromPoint(centerX, centerY) : null;
  const reached = Boolean(hit) && (hit === element || element.contains(hit));
  const hitIsBanner = Boolean(hit) && Boolean(banner) && banner.contains(hit);

  const paragraph = element.closest('p, li');
  const inlineInText =
    element.tagName === 'A' &&
    Boolean(paragraph) &&
    paragraph !== element &&
    (paragraph.textContent ?? '').replace(element.textContent ?? '', '').trim().length > 0;

  const smallest = Math.min(rect.width, rect.height);
  let size = 'ok';
  if (!touch) size = 'desktop';
  else if (inlineInText) size = 'exempt-inline';
  else if (smallest < hardAt) size = 'warn-hard';
  else if (smallest < warnAt) size = 'warn';

  const overlapsBanner = bannerRect
    ? rect.bottom > bannerRect.top &&
      rect.top < bannerRect.bottom &&
      rect.right > bannerRect.left &&
      rect.left < bannerRect.right
    : false;

  return {
    present: true,
    label: (element.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 60),
    rect: {
      x: Math.round(rect.left * 10) / 10,
      y: Math.round(rect.top * 10) / 10,
      width: Math.round(rect.width * 10) / 10,
      height: Math.round(rect.height * 10) / 10,
    },
    center: { x: Math.round(centerX * 10) / 10, y: Math.round(centerY * 10) / 10 },
    inViewport,
    covered: inViewport && !reached,
    coveredByBanner: inViewport && !reached && hitIsBanner,
    coveredBy: inViewport && !reached ? describe(hit) : null,
    overlapsBanner,
    gapAboveBanner: bannerRect ? Math.round((bannerRect.top - rect.bottom) * 10) / 10 : null,
    size,
    inlineInText,
  };
}

async function openView(browser, route, windowSpec, state) {
  const context = await browser.newContext({
    viewport: { width: windowSpec.width, height: windowSpec.height },
    deviceScaleFactor: windowSpec.deviceScaleFactor,
    isMobile: windowSpec.touch,
    hasTouch: windowSpec.touch,
    locale: 'pl-PL',
  });
  await context.route('**/*', routeRequest =>
    isBlocked(routeRequest.request().url()) ? routeRequest.abort() : routeRequest.continue(),
  );
  if (state.consent) {
    await context.addInitScript(value => {
      try {
        window.localStorage.setItem('consent', value);
      } catch {
        return;
      }
    }, state.consent);
  }
  const page = await context.newPage();
  await page.goto(new URL(route.path, baseUrl).toString(), { waitUntil: 'load', timeout: 60000 });
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => null);
  await page.evaluate(() => document.fonts.ready);
  if (state.consent) {
    await page
      .waitForFunction(() => !document.querySelector('.consent'), null, { timeout: 10000 })
      .catch(() => null);
  } else {
    await page.waitForSelector('.consent', { timeout: 10000 }).catch(() => null);
  }
  await page.waitForTimeout(2000);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  return { context, page };
}

function shotName(route, windowSpec, state) {
  return `${route.slug}-${windowSpec.name}-${state.name}.png`;
}

const browser = await chromium.launch({ headless: true });
const entries = [];
const shots = [];

for (const route of measuredRoutes) {
  for (const state of states) {
    for (const windowSpec of windows) {
      const { context, page } = await openView(browser, route, windowSpec, state);
      const file = shotName(route, windowSpec, state);
      await page.screenshot({ path: join(absoluteOutDir, file), timeout: 30000 });
      shots.push(file);
      const banner = await page.evaluate(measureInPage, {
        selector: null,
        touch: windowSpec.touch,
        warnAt: touchTargetWarn,
        hardAt: touchTargetHard,
      });
      const view = {
        route: route.path,
        window: windowSpec.name,
        state: state.name,
        shot: file,
        banner: banner.bannerInfo,
        ctas: [],
      };
      for (const cta of route.ctas) {
        const measured = await page.evaluate(measureInPage, {
          selector: cta.selector,
          touch: windowSpec.touch,
          warnAt: touchTargetWarn,
          hardAt: touchTargetHard,
        });
        view.ctas.push({
          id: cta.id,
          selector: cta.selector,
          status: measured.present ? 'present' : 'absent',
          requiredForPresence: cta.required,
          ...measured,
        });
      }
      entries.push(view);
      await context.close();
    }
  }
}

for (const view of shotOnlyRoute.views) {
  const windowSpec = windows.find(item => item.name === view.window);
  const state = states.find(item => item.name === view.state);
  const { context, page } = await openView(browser, shotOnlyRoute, windowSpec, state);
  const file = shotName(shotOnlyRoute, windowSpec, state);
  await page.screenshot({ path: join(absoluteOutDir, file), timeout: 30000 });
  shots.push(file);
  const banner = await page.evaluate(measureInPage, {
    selector: null,
    touch: windowSpec.touch,
    warnAt: touchTargetWarn,
    hardAt: touchTargetHard,
  });
  entries.push({
    route: shotOnlyRoute.path,
    window: windowSpec.name,
    state: state.name,
    shot: file,
    banner: banner.bannerInfo,
    ctas: [],
    shotOnly: true,
  });
  await context.close();
}

await browser.close();

const allCtas = entries.flatMap(view => view.ctas.map(cta => ({ view, cta })));
const covered = allCtas.filter(({ cta }) => cta.covered);
const absentRequired = allCtas.filter(
  ({ view, cta }) => view.route === '/' && cta.requiredForPresence && cta.status === 'absent',
);
const warnings = allCtas.filter(({ cta }) => cta.size === 'warn' || cta.size === 'warn-hard');

const summary = {
  coveredCount: covered.length,
  covered: covered.map(({ view, cta }) => ({
    route: view.route,
    window: view.window,
    state: view.state,
    cta: cta.id,
    coveredBy: cta.coveredBy,
    coveredByBanner: cta.coveredByBanner,
    shot: view.shot,
  })),
  absent: allCtas
    .filter(({ cta }) => cta.status === 'absent')
    .map(({ view, cta }) => ({
      route: view.route,
      window: view.window,
      state: view.state,
      cta: cta.id,
    })),
  absentRequiredCount: absentRequired.length,
  belowFold: allCtas
    .filter(({ cta }) => cta.status === 'present' && !cta.inViewport)
    .map(({ view, cta }) => ({
      route: view.route,
      window: view.window,
      state: view.state,
      cta: cta.id,
    })),
  touchWarnings: warnings.map(({ view, cta }) => ({
    route: view.route,
    window: view.window,
    state: view.state,
    cta: cta.id,
    level: cta.size,
    width: cta.rect.width,
    height: cta.rect.height,
  })),
  bannerShare: entries
    .filter(view => view.state === 'banner')
    .map(view => ({
      route: view.route,
      window: view.window,
      height: view.banner.height,
      share: view.banner.share,
    })),
};

const result = {
  label,
  baseUrl,
  generatedAt: new Date().toISOString(),
  requirePresent,
  shotCount: shots.length,
  shots,
  summary,
  entries,
};

writeFileSync(join(absoluteOutDir, 'first-screen.json'), `${JSON.stringify(result, null, 2)}\n`);

const failedPresence = requirePresent && absentRequired.length > 0;
console.log(
  `${label}: ${shots.length} shots, covered ${covered.length}, absent ${summary.absent.length}, touch warnings ${warnings.length}, required-absent ${absentRequired.length}`,
);
for (const item of summary.covered) {
  console.log(
    `covered ${item.route} ${item.window} ${item.state} ${item.cta} by ${item.coveredBy} (${item.shot})`,
  );
}
if (failedPresence) {
  for (const { view, cta } of absentRequired)
    console.log(`absent ${view.route} ${view.window} ${view.state} ${cta.id}`);
}
process.exit(covered.length > 0 || failedPresence ? 1 : 0);
