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
  return { win, writes };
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

test('with stored consent the ad marker and landing path are added in front of the measured source', async () => {
  const { writes } = setupWindow({
    search: '?gclid=abc&utm_source=google&utm_medium=cpc',
    pathname: '/uslugi/strony-internetowe/',
    consent: 'granted',
  });
  const source = await freshSource();
  source.captureSource();
  assert.equal(
    source.readEntrySource(source.readSource()),
    'ad:yes,land:/uslugi/strony-internetowe/,google/cpc/',
  );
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
  assert.equal(source.readEntrySource(source.readSource()), 'ad:yes,land:/,google/cpc/');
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
  assert.equal(source.readEntrySource('declared:friend'), 'ad:no,land:/wycena/,declared:friend');
});

test('an ad arrival without consent keeps its marker and landing path across client side navigation until consent is granted', async () => {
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
  assert.equal(
    source.readEntrySource(source.readSource()),
    'ad:yes,land:/uslugi/strony-internetowe/,google/cpc/',
  );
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
  assert.match(source.readEntrySource(source.readSource()), /^ad:yes,land:\//);
});
