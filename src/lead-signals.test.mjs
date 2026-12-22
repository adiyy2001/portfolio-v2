import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  clickEvents,
  composeSource,
  contactEvent,
  entryLabel,
  observeEntry,
  readEntry,
} from './lead-signals.js';

test('a gclid in the entry address marks the visit as from the ad', () => {
  const entry = readEntry('?gclid=test', '/uslugi/strony-internetowe/');
  assert.deepEqual(entry, { ad: 'yes', landing: '/uslugi/strony-internetowe/' });
  assert.equal(entryLabel(entry), 'ad:yes,land:/uslugi/strony-internetowe/');
});

test('gbraid and wbraid count as ad click ids too', () => {
  assert.equal(readEntry('?gbraid=a', '/').ad, 'yes');
  assert.equal(readEntry('?wbraid=a', '/').ad, 'yes');
});

test('a utm_source without a click id is flagged separately from a paid click', () => {
  assert.equal(readEntry('?utm_source=facebook&utm_medium=social', '/').ad, 'utm');
  assert.equal(readEntry('?utm_source=&x=1', '/').ad, 'no');
});

test('an address without ad parameters is not from the ad', () => {
  assert.deepEqual(readEntry('', '/'), { ad: 'no', landing: '/' });
  assert.equal(readEntry('?ref=ig', '/').ad, 'no');
});

test('the click id wins over utm_source', () => {
  assert.equal(readEntry('?gclid=x&utm_source=newsletter', '/').ad, 'yes');
});

test('the landing path is sanitised and clipped so it cannot carry free text', () => {
  const entry = readEntry('', `/a b<script>/${'x'.repeat(100)}`);
  assert.match(entry.landing, /^[A-Za-z0-9/._-]+$/);
  assert.ok(entry.landing.length <= 60);
  assert.equal(readEntry('', '').landing, '/');
});

test('the label never contains the click id value', () => {
  const label = entryLabel(readEntry('?gclid=SECRETVALUE123', '/'));
  assert.ok(!label.includes('SECRETVALUE123'));
});

test('the source keeps the measured detail after the entry label and drops empty parts', () => {
  const entry = readEntry('?gclid=1', '/');
  assert.equal(composeSource(entry, 'google/cpc/brand'), 'ad:yes,land:/,google/cpc/brand');
  assert.equal(composeSource(entry, ''), 'ad:yes,land:/');
  assert.equal(composeSource(null, 'declared:ad'), 'declared:ad');
  assert.equal(composeSource(null, ''), '');
});

test('phone and mail links map to their own GA4 events and other links to none', () => {
  assert.deepEqual(contactEvent('tel:+48731985567'), { method: 'phone', ga4: 'phone_click' });
  assert.deepEqual(contactEvent('mailto:contact@adrianturbinski.pl'), {
    method: 'mail',
    ga4: 'mail_click',
  });
  assert.equal(contactEvent('https://adrianturbinski.pl/'), null);
  assert.equal(contactEvent('#form'), null);
});

test('a tel link that also carries a cta label sends the cta, the contact click and phone_click', () => {
  const { tracked, ga4 } = clickEvents('hero-call', 'tel:+48731985567', '/');
  assert.deepEqual(tracked, [
    ['cta_click', { cta: 'hero-call', page: '/' }],
    ['contact_click', { method: 'phone', page: '/' }],
  ]);
  assert.deepEqual(ga4, [['phone_click', { page: '/' }]]);
});

test('a mailto link that also carries a cta label sends mail_click', () => {
  const { tracked, ga4 } = clickEvents(
    'footer-mail',
    'mailto:contact@adrianturbinski.pl',
    '/kontakt/',
  );
  assert.deepEqual(
    tracked.map(([name]) => name),
    ['cta_click', 'contact_click'],
  );
  assert.deepEqual(ga4, [['mail_click', { page: '/kontakt/' }]]);
});

test('a plain tel link without a cta label still sends only the contact click and phone_click', () => {
  const { tracked, ga4 } = clickEvents(undefined, 'tel:+48731985567', '/');
  assert.deepEqual(tracked, [['contact_click', { method: 'phone', page: '/' }]]);
  assert.deepEqual(ga4, [['phone_click', { page: '/' }]]);
});

test('a cta button that is not a contact link sends only cta_click', () => {
  const { tracked, ga4 } = clickEvents('hero-quote', '/wycena/', '/');
  assert.deepEqual(tracked, [['cta_click', { cta: 'hero-quote', page: '/' }]]);
  assert.deepEqual(ga4, []);
  assert.deepEqual(clickEvents('submit', null, '/'), {
    tracked: [['cta_click', { cta: 'submit', page: '/' }]],
    ga4: [],
  });
});

const loaded = fields => ({
  search: '',
  pathname: '/',
  referrer: '',
  hostname: 'adrianturbinski.pl',
  navigation: 'navigate',
  ...fields,
});

test('a fresh load without ad parameters is an observed organic entry', () => {
  assert.deepEqual(observeEntry(loaded({ referrer: 'https://www.google.com/' })), {
    ad: 'no',
    landing: '/',
  });
  assert.deepEqual(observeEntry(loaded()), { ad: 'no', landing: '/' });
});

test('a reload, a history move or a same site referrer without ad parameters is not an observed entry', () => {
  assert.equal(observeEntry(loaded({ navigation: 'reload' })), null);
  assert.equal(observeEntry(loaded({ navigation: 'back_forward' })), null);
  assert.equal(observeEntry(loaded({ referrer: 'https://adrianturbinski.pl/uslugi/' })), null);
});

test('ad parameters are always an observed entry whatever the navigation type', () => {
  const entry = observeEntry(
    loaded({ search: '?gclid=x', navigation: 'reload', referrer: 'https://adrianturbinski.pl/' }),
  );
  assert.deepEqual(entry, { ad: 'yes', landing: '/' });
});
