import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scrubEvent } from '../src/errors.js';
import { SIGNAL, eventsIn, faultsOf, labelSignal } from './error-signal.mjs';

const failure = (type, value) => ({
  exception: { values: [{ type, value, mechanism: { type: 'onerror', handled: false } }] },
  level: 'error',
  transaction: '/',
  request: {
    url: 'https://adrianturbinski.pl/?a=1',
    headers: { 'User-Agent': 'x' },
    cookies: 'consent=granted',
  },
});

test('the signal is labelled, loses its page address and passes the contract after the cleaning of the site', () => {
  const event = scrubEvent(labelSignal(failure(SIGNAL.type, SIGNAL.message), SIGNAL));
  assert.deepEqual(faultsOf(event), []);
  assert.equal(event.request, undefined);
  assert.equal(event.transaction, undefined);
});

test('a real error in the same tab stays without the label', () => {
  const real = failure('TypeError', 'x is undefined');
  assert.deepEqual(labelSignal(real, SIGNAL), real);
});

test('the function sent to the page works without anything around it', () => {
  const inPage = new Function(`return (${labelSignal.toString()})`)();
  assert.equal(
    inPage(failure(SIGNAL.type, SIGNAL.message), SIGNAL).tags[SIGNAL.tag],
    SIGNAL.tagValue,
  );
});

test('an event with a page address, a user or without the label breaks the contract', () => {
  const event = {
    ...failure(SIGNAL.type, SIGNAL.message),
    user: { id: '1', ip_address: '203.0.113.7' },
  };
  assert.deepEqual(faultsOf(event), ['tag', 'fingerprint', 'request', 'user', 'address', 'cookie']);
});

test('only error events are read from an envelope', () => {
  const envelope = [
    '{"dsn":"x"}',
    '{"type":"event"}',
    JSON.stringify(failure('TypeError', 'x')),
    'not json',
  ].join('\n');
  assert.equal(eventsIn(envelope).length, 1);
});

test('the daily run sends nothing until the owner of the site turns sending on', () => {
  const workflow = readFileSync(
    new URL('../.github/workflows/error-signal.yml', import.meta.url),
    'utf8',
  );
  assert.match(workflow, /vars\.ERROR_SIGNAL_SEND == 'on' && '--send' \|\| '--dry-run'/);
  assert.equal(workflow.match(/timezone: Europe\/Warsaw/g).length, 2);
});
