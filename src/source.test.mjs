import { test } from 'node:test';
import assert from 'node:assert/strict';

let counter = 0;

function setupWindow({ search, pathname, consent, referrer = '', navigation }) {
  const writes = [];
  const store = new Map(consent ? [['consent', consent]] : []);
  const win = new EventTarget();
  win.location = { search, pathname, hostname: 'adrianturbinski.pl' };
  win.localStorage = {
    getItem: key => store.get(key) ?? null,
    setItem: (key, value) => {
      writes.push(key);
      store.set(key, value);
    },
  };
  Object.defineProperty(win, 'sessionStorage', {
    get() {
      throw new Error('sessionStorage must not be touched');
    },
  });
  win.gtag = () => {};
  if (navigation) win.performance = { getEntriesByType: () => [{ type: navigation }] };
  globalThis.window = win;
  globalThis.document = {
    referrer,
    cookie: '',
    head: { appendChild: () => {} },
    documentElement: { classList: { remove: () => {} } },
    createElement: () => ({}),
    getElementsByTagName: () => [{ parentNode: { insertBefore: () => {} } }],
  };
  return { win, writes, store };
}

const freshSource = () => import(`./source.js?case=${counter++}`);
const freshConsent = () => import('./consent.js');

test('without consent the source field keeps the value from before the ad marker', async () => {
  const { writes } = setupWindow({ search: '?gclid=abc&utm_source=google', pathname: '/uslugi/' });
  const source = await freshSource();
  source.captureSource();
  assert.equal(source.readEntrySource(source.readSource()), '');
  assert.equal(source.readEntrySource('declared:friend'), 'declared:friend');
  assert.deepEqual(writes, []);
});

test('with stored consent the ad marker is added in front of the measured source', async () => {
  const { writes } = setupWindow({
    search: '?gclid=abc&utm_source=google&utm_medium=cpc',
    pathname: '/uslugi/strony-internetowe/',
    consent: 'granted',
  });
  const source = await freshSource();
  source.captureSource();
  assert.equal(source.readEntrySource(source.readSource()), 'ad:yes,google/cpc/');
  assert.deepEqual(writes, []);
});

test('consent given after load adds the marker, and writes only the consent key', async () => {
  const { writes } = setupWindow({ search: '?gclid=abc', pathname: '/' });
  const source = await freshSource();
  const consent = await freshConsent();
  source.captureSource();
  assert.equal(source.readEntrySource(source.readSource()), '');
  assert.deepEqual(writes, []);
  consent.saveConsent('granted');
  assert.equal(source.readEntrySource(source.readSource()), 'ad:yes,google/cpc/');
  assert.deepEqual(writes, ['consent']);
});

test('denied consent after granting drops the marker again', async () => {
  setupWindow({ search: '?gclid=abc', pathname: '/', consent: 'granted' });
  const source = await freshSource();
  const consent = await freshConsent();
  source.captureSource();
  assert.match(source.readEntrySource(source.readSource()), /^ad:yes/);
  consent.saveConsent('denied');
  assert.equal(source.readEntrySource(source.readSource()), '');
  assert.equal(source.readEntrySource('declared:ad'), 'declared:ad');
});

test('a declared answer is kept next to the marker when the visitor consented but nothing was measured', async () => {
  setupWindow({ search: '', pathname: '/wycena/', consent: 'granted' });
  const source = await freshSource();
  source.captureSource();
  assert.equal(source.readEntrySource('declared:friend'), 'ad:no,declared:friend');
});

test('an ad arrival without consent keeps its marker across client side navigation until consent is granted', async () => {
  const { win, writes } = setupWindow({
    search: '?gclid=x',
    pathname: '/uslugi/strony-internetowe/',
  });
  const source = await freshSource();
  const consent = await freshConsent();
  source.captureSource();
  win.location.search = '';
  win.location.pathname = '/wycena/';
  assert.equal(source.readEntrySource(source.readSource()), '');
  consent.saveConsent('granted');
  assert.equal(source.readEntrySource(source.readSource()), 'ad:yes,google/cpc/');
  assert.deepEqual(writes, ['consent']);
});

test('after a full reload of a later page without the query string the marker is absent, not ad:no', async () => {
  setupWindow({ search: '', pathname: '/wycena/', consent: 'granted', navigation: 'reload' });
  const source = await freshSource();
  source.captureSource();
  assert.equal(source.readEntrySource(source.readSource()), 'direct');
  assert.equal(source.readEntrySource('declared:friend'), 'declared:friend');
});

test('a load arriving from another page of the same site is not an observed entry', async () => {
  setupWindow({
    search: '',
    pathname: '/wycena/',
    consent: 'granted',
    referrer: 'https://adrianturbinski.pl/uslugi/',
  });
  const source = await freshSource();
  source.captureSource();
  assert.equal(source.readEntrySource(source.readSource()), 'direct');
});

test('a reload that still carries the click id keeps the ad marker', async () => {
  setupWindow({ search: '?gclid=x', pathname: '/', consent: 'granted', navigation: 'reload' });
  const source = await freshSource();
  source.captureSource();
  assert.match(source.readEntrySource(source.readSource()), /^ad:yes,google/);
});

test('a custom choice without the visit source keeps the marker out', async () => {
  const { store } = setupWindow({ search: '?gclid=abc', pathname: '/' });
  const source = await freshSource();
  const consent = await freshConsent();
  source.captureSource();
  consent.saveConsent(consent.composeChoice(['clarity', 'analytics']));
  assert.equal(store.get('consent'), 'analytics,clarity');
  assert.equal(source.readEntrySource(source.readSource()), '');
  consent.saveConsent(consent.composeChoice(['source']));
  assert.match(source.readEntrySource(source.readSource()), /^ad:yes/);
});

test('each choice switches only its own tools', async () => {
  const cases = [
    { kinds: [], stored: 'denied', analytics: 'denied', clarity: false },
    { kinds: ['analytics'], stored: 'analytics', analytics: 'granted', clarity: false },
    { kinds: ['clarity'], stored: 'clarity', analytics: 'denied', clarity: true },
    { kinds: ['source'], stored: 'source', analytics: 'denied', clarity: false },
    {
      kinds: ['source', 'clarity', 'analytics'],
      stored: 'granted',
      analytics: 'granted',
      clarity: true,
    },
  ];
  const consent = await freshConsent();
  for (const expected of cases) {
    const { win, store } = setupWindow({ search: '', pathname: '/' });
    const updates = [];
    const scripts = [];
    win.gtag = (...args) => updates.push(args);
    globalThis.document.head.appendChild = script => scripts.push(script);
    consent.saveConsent(consent.composeChoice(expected.kinds));
    assert.equal(store.get('consent'), expected.stored);
    assert.deepEqual(updates, [['consent', 'update', { analytics_storage: expected.analytics }]]);
    assert.equal(scripts.length, expected.clarity ? 1 : 0);
  }
});

test('withdrawing a tool while Clarity runs restarts the page, so nothing keeps recording', async () => {
  const cases = [
    { before: 'granted', kinds: ['analytics'], reloads: 1 },
    { before: 'granted', kinds: ['clarity'], reloads: 1 },
    { before: 'granted', kinds: [], reloads: 1 },
    { before: 'denied', kinds: [], reloads: 1 },
    { before: 'clarity', kinds: ['clarity', 'analytics'], reloads: 0 },
    { before: 'clarity', kinds: ['clarity'], reloads: 0 },
    { before: 'granted', kinds: ['analytics', 'clarity'], reloads: 0 },
  ];
  const consent = await freshConsent();
  for (const expected of cases) {
    const { win, store } = setupWindow({ search: '', pathname: '/', consent: expected.before });
    let reloads = 0;
    win.clarity = () => {};
    win.location.reload = () => {
      reloads += 1;
    };
    consent.saveConsent(consent.composeChoice(expected.kinds));
    assert.equal(reloads, expected.reloads, `${expected.before} to ${store.get('consent')}`);
  }
});

async function otherTab() {
  const consent = await import(`./consent.js?tab=${counter++}`);
  const { win, store } = setupWindow({ search: '', pathname: '/', consent: 'granted' });
  const tab = { consent, win, reloads: 0, orders: [] };
  win.clarity = (...order) =>
    tab.orders.push(order.map(item => item.analytics_Storage ?? item).join(':'));
  win.location.reload = () => {
    tab.reloads += 1;
  };
  consent.followOtherTabs();
  tab.type = form => {
    const typing = new Event('input');
    Object.defineProperty(typing, 'target', { value: { form } });
    win.dispatchEvent(typing);
  };
  tab.choose = choice => {
    const change = new Event('storage');
    Object.assign(change, { key: 'consent', oldValue: store.get('consent'), newValue: choice });
    store.set('consent', choice);
    win.dispatchEvent(change);
  };
  return tab;
}

test('a refusal in another tab stops the tools here and restarts a page without typed text', async () => {
  const tab = await otherTab();
  tab.type(null);
  tab.choose('denied');
  assert.equal(tab.reloads, 1);
  assert.ok(tab.orders.includes('consent:false'));
});

test('a started form survives the refusal and the page restarts when the visitor leaves it', async () => {
  const tab = await otherTab();
  const quote = { isConnected: true };
  const scan = { isConnected: true };
  tab.type(quote);
  tab.type(scan);
  scan.isConnected = false;
  tab.choose('denied');
  assert.equal(tab.reloads, 0);
  assert.ok(tab.orders.includes('consent:false'));
  assert.equal(tab.consent.leavePage(), true);
  assert.equal(tab.reloads, 1);
});

test('agreeing again before the restart brings recording back and cancels the restart', async () => {
  const tab = await otherTab();
  tab.type({ isConnected: true });
  tab.choose('denied');
  tab.choose('granted');
  assert.equal(tab.orders.at(-1), 'consentv2:granted');
  assert.equal(tab.consent.leavePage(), false);
  assert.equal(tab.reloads, 0);
});

test('consent settings opened in one tab close when another tab decides', async () => {
  const tab = await otherTab();
  tab.consent.openConsent();
  assert.equal(tab.consent.consentPending(), true);
  tab.choose('denied');
  assert.equal(tab.consent.consentPending(), false);
});
