import { test } from 'node:test';
import assert from 'node:assert/strict';
import { errorSetup, scrubEvent } from './errors.js';

test('an event keeps only the browser type header and loses the user and its address, cookies, query and any e-mail address', () => {
  const event = scrubEvent({
    user: { ip_address: '203.0.113.7' },
    message: 'failed for jan.kowalski@example.com',
    request: {
      url: 'https://adrianturbinski.pl/wycena/?email=jan.kowalski@example.com#top',
      query_string: 'email=jan.kowalski@example.com',
      headers: {
        'User-Agent': 'x',
        Referer: 'https://example.com/?email=jan.kowalski@example.com',
      },
      cookies: 'consent=granted',
    },
  });
  assert.deepEqual(event, {
    user: { ip_address: null },
    message: 'failed for [email]',
    request: { url: 'https://adrianturbinski.pl/wycena/', headers: { 'User-Agent': 'x' } },
  });
});

test('package paths with a version after the at sign stay readable', () => {
  const event = scrubEvent({ message: 'at /node_modules/.pnpm/next@15.1.0_react@19.2.0/index.js' });
  assert.equal(event.message, 'at /node_modules/.pnpm/next@15.1.0_react@19.2.0/index.js');
});

test('an event without a request passes through', () => {
  assert.deepEqual(scrubEvent({ message: 'boom' }), {
    message: 'boom',
    user: { ip_address: null },
  });
});

test('the inline setup is valid script that hands the scrubber to the SDK', () => {
  const calls = [];
  const window = {};
  new Function('window', 'Sentry', 'location', errorSetup)(
    window,
    { init: options => calls.push(options) },
    { hostname: 'adrianturbinski.pl' },
  );
  window.sentryOnLoad();
  const [options] = calls;
  assert.equal(options.sendDefaultPii, false);
  assert.equal(options.maxBreadcrumbs, 0);
  assert.equal(options.environment, 'production');
  assert.deepEqual(options.integrations([{ name: 'BrowserSession' }, { name: 'GlobalHandlers' }]), [
    { name: 'GlobalHandlers' },
  ]);
  assert.deepEqual(options.beforeSend({ user: { id: 1 } }).user, { ip_address: null });
});
