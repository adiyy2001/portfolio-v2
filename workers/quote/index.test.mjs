import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import worker from './index.js';

const token = 'test-leads-token';
const digest = createHash('sha256').update(token).digest('hex');
const base = 'https://api.adrianturbinski.pl';
const site = 'https://adrianturbinski.pl';

const schema = readFileSync(new URL('./schema.sql', import.meta.url), 'utf8');

function fakeD1() {
  const db = new DatabaseSync(':memory:');
  db.exec(schema);
  const run = ({ sql, values }) => {
    const results = db.prepare(sql).all(...values);
    return { results, meta: { changes: Number(db.prepare('SELECT changes() AS n').get().n) } };
  };
  return {
    get rows() {
      return db.prepare('SELECT * FROM leads ORDER BY id').all();
    },
    prepare: sql => ({
      bind(...values) {
        const statement = { sql, values };
        return { ...statement, run: async () => run(statement), all: async () => run(statement) };
      },
    }),
  };
}

function setup({ telegramOk = true } = {}) {
  const sent = [];
  globalThis.fetch = async (url, init) => {
    sent.push({ url, body: JSON.parse(init.body) });
    return new Response('{}', { status: telegramOk ? 200 : 500 });
  };
  const env = { LEADS: fakeD1(), LEADS_TOKEN_SHA256: digest, TG_TOKEN: 't', TG_CHAT: 'c' };
  return { env, sent };
}

const quote = fields =>
  new Request(`${base}/quote`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: site },
    body: JSON.stringify({
      lang: 'pl',
      contact: 'jan@example.com',
      message: 'Strona dla gabinetu',
      elapsed: 9000,
      ...fields,
    }),
  });

test('a lead is stored with its source and without contact or message', async () => {
  const { env, sent } = setup();
  const response = await worker.fetch(
    quote({
      service: 'sites',
      page: '/uslugi/',
      source: 'facebook/reel/ile-kosztuje-strona-internetowa',
    }),
    env,
  );
  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  const [row] = env.LEADS.rows;
  assert.equal(row.source, 'facebook/reel/ile-kosztuje-strona-internetowa');
  assert.equal(row.page, '/uslugi/');
  assert.equal(row.bot, 0);
  assert.ok(!Object.values(row).includes('jan@example.com'));
  assert.ok(!Object.values(row).includes('Strona dla gabinetu'));
});

test('the entry label with the ad flag and landing path survives cleaning and reaches the alert', async () => {
  const { env, sent } = setup();
  const source = 'ad:yes,land:/uslugi/strony-internetowe/,google/cpc/brand';
  await worker.fetch(quote({ source }), env);
  assert.equal(env.LEADS.rows[0].source, source);
  assert.ok(JSON.stringify(sent[0]).includes(source));
});

test('a lead without consent has an empty or declared only source and is still accepted and stored', async () => {
  const { env, sent } = setup();
  const empty = await worker.fetch(quote({ source: '' }), env);
  const declared = await worker.fetch(quote({ source: 'declared:friend' }), env);
  const missing = await worker.fetch(quote(), env);
  assert.deepEqual([empty.status, declared.status, missing.status], [200, 200, 200]);
  assert.deepEqual(
    env.LEADS.rows.map(row => row.source),
    ['', 'declared:friend', ''],
  );
  assert.equal(sent.length, 3);
});

test('a source with markup or spaces is stripped to the allowed characters and clipped', async () => {
  const { env } = setup();
  await worker.fetch(quote({ source: `ad:no,land:/<b>x y</b>${'z'.repeat(400)}` }), env);
  const stored = env.LEADS.rows[0].source;
  assert.match(stored, /^[A-Za-z0-9:,/._-]+$/);
  assert.ok(stored.length <= 200);
});

test('a bot submission is stored as bot and not sent to Telegram', async () => {
  const { env, sent } = setup();
  await worker.fetch(quote({ website: 'spam', contact: 'abc' }), env);
  assert.equal(sent.length, 0);
  assert.equal(env.LEADS.rows[0].bot, 1);
});

test('a storage failure does not block the Telegram delivery', async () => {
  const { env, sent } = setup();
  env.LEADS = {
    prepare: () => ({ bind: () => ({ run: async () => Promise.reject(new Error('d1 down')) }) }),
  };
  const response = await worker.fetch(quote({ source: 'ref:ig' }), env);
  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  assert.match(JSON.stringify(sent[0]), /nie zapisano w bazie/);
});

test('the lead list needs the bearer token', async () => {
  const { env } = setup();
  const response = await worker.fetch(new Request(`${base}/leads`), env);
  assert.equal(response.status, 401);
  const wrong = await worker.fetch(
    new Request(`${base}/leads`, { headers: { Authorization: 'Bearer nope' } }),
    env,
  );
  assert.equal(wrong.status, 401);
});

test('the lead list returns human leads after the given time', async () => {
  const { env } = setup();
  await worker.fetch(quote({ source: 'ref:ig' }), env);
  await worker.fetch(quote({ website: 'spam' }), env);
  const response = await worker.fetch(
    new Request(`${base}/leads?since=2000-01-01T00:00:00Z`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
    env,
  );
  assert.equal(response.status, 200);
  const { leads } = await response.json();
  assert.equal(leads.length, 1);
  assert.equal(leads[0].source, 'ref:ig');
});

test('a fast but valid submission is stored as suspect and still alerts the owner with the reason', async () => {
  const { env, sent } = setup();
  const response = await worker.fetch(quote({ elapsed: 2086, source: 'ref:ig' }), env);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(sent.length, 1);
  const text = sent[0].body.text;
  assert.match(text, /MOŻLIWY BOT/);
  assert.match(text, /2086 ms/);
  assert.match(text, /jan@example\.com/);
  assert.match(text, /Strona dla gabinetu/);
  assert.equal(env.LEADS.rows.length, 1);
  assert.equal(env.LEADS.rows[0].bot, 2);
});

test('a submission without any fill time measurement is also alerted as suspect', async () => {
  const { env, sent } = setup();
  const response = await worker.fetch(quote({ elapsed: 0 }), env);
  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  assert.match(sent[0].body.text, /MOŻLIWY BOT: brak pomiaru/);
  assert.equal(env.LEADS.rows[0].bot, 2);
});

test('a fast submission at the threshold boundary is normal from 2500 ms', async () => {
  const { env, sent } = setup();
  await worker.fetch(quote({ elapsed: 2499 }), env);
  await worker.fetch(quote({ elapsed: 2500 }), env);
  assert.equal(sent.length, 2);
  assert.match(sent[0].body.text, /MOŻLIWY BOT/);
  assert.doesNotMatch(sent[1].body.text, /MOŻLIWY BOT/);
  assert.deepEqual(
    env.LEADS.rows.map(row => row.bot),
    [2, 0],
  );
});

test('a normal submission is stored as human and alerted without a bot mark', async () => {
  const { env, sent } = setup();
  const response = await worker.fetch(quote({ elapsed: 9000 }), env);
  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  assert.doesNotMatch(sent[0].body.text, /MOŻLIWY BOT/);
  assert.equal(env.LEADS.rows[0].bot, 0);
});

test('a honeypot hit stays silent even when it was also fast', async () => {
  const { env, sent } = setup();
  const response = await worker.fetch(
    quote({ website: 'spam', elapsed: 100, contact: 'abc' }),
    env,
  );
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(sent.length, 0);
  assert.equal(env.LEADS.rows[0].bot, 1);
});

test('a fast submission with an unreachable contact is refused, not silently accepted', async () => {
  const { env, sent } = setup();
  const response = await worker.fetch(quote({ elapsed: 500, contact: 'abc' }), env);
  assert.equal(response.status, 422);
  assert.equal(sent.length, 0);
  assert.equal(env.LEADS.rows.length, 0);
});

test('a fast submission whose delivery fails is reported as failed, not as success', async () => {
  const { env, sent } = setup({ telegramOk: false });
  const response = await worker.fetch(quote({ elapsed: 500 }), env);
  assert.equal(response.status, 502);
  assert.equal(sent.length, 1);
});

test('the suspect review list returns only suspect rows and the normal list leaves them out', async () => {
  const { env } = setup();
  await worker.fetch(quote({ elapsed: 9000, source: 'ref:ig' }), env);
  await worker.fetch(quote({ elapsed: 800, source: 'ref:fb' }), env);
  await worker.fetch(quote({ website: 'spam', contact: 'abc', source: 'ref:bot' }), env);
  const headers = { Authorization: `Bearer ${token}` };
  const normal = await worker.fetch(
    new Request(`${base}/leads?since=2000-01-01T00:00:00Z`, { headers }),
    env,
  );
  const normalBody = await normal.json();
  assert.deepEqual(
    normalBody.leads.map(lead => lead.source),
    ['ref:ig'],
  );
  assert.equal('review' in normalBody, false);
  const review = await worker.fetch(
    new Request(`${base}/leads?review=suspect&since=2000-01-01T00:00:00Z`, { headers }),
    env,
  );
  const reviewBody = await review.json();
  assert.equal(reviewBody.review, 'suspect');
  assert.deepEqual(
    reviewBody.leads.map(lead => lead.source),
    ['ref:fb'],
  );
  const anonymous = await worker.fetch(new Request(`${base}/leads?review=suspect`), env);
  assert.equal(anonymous.status, 401);
});

test('a filled trap with a reachable contact is stored as suspect and alerts the owner with the trap reason', async () => {
  const { env, sent } = setup();
  const response = await worker.fetch(quote({ website: 'spam' }), env);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(sent.length, 1);
  const text = sent[0].body.text;
  assert.match(text, /MOŻLIWY BOT: wypełnione pole pułapki/);
  assert.match(text, /jan@example\.com/);
  assert.match(text, /Strona dla gabinetu/);
  assert.equal(env.LEADS.rows.length, 1);
  assert.equal(env.LEADS.rows[0].bot, 2);
});

test('a filled trap with an unreachable contact stays a silent bot and answers with success', async () => {
  const { env, sent } = setup();
  const response = await worker.fetch(quote({ website: 'spam', contact: 'x' }), env);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(sent.length, 0);
  assert.equal(env.LEADS.rows.length, 1);
  assert.equal(env.LEADS.rows[0].bot, 1);
});

test('a filled trap that was also fast sends one alert naming both reasons', async () => {
  const { env, sent } = setup();
  const response = await worker.fetch(quote({ website: 'spam', elapsed: 100 }), env);
  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  const text = sent[0].body.text;
  assert.match(text, /wypełnione pole pułapki/);
  assert.match(text, /100 ms/);
  assert.equal(env.LEADS.rows[0].bot, 2);
});

test('the suspect review list returns a filled trap row with a reachable contact', async () => {
  const { env } = setup();
  await worker.fetch(quote({ website: 'spam', source: 'ref:trap' }), env);
  const review = await worker.fetch(
    new Request(`${base}/leads?review=suspect&since=2000-01-01T00:00:00Z`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
    env,
  );
  const body = await review.json();
  assert.equal(body.review, 'suspect');
  assert.deepEqual(
    body.leads.map(lead => lead.source),
    ['ref:trap'],
  );
});

test('a filled trap with a reachable contact is reported as failed when the alert cannot be delivered', async () => {
  const { env, sent } = setup({ telegramOk: false });
  const response = await worker.fetch(quote({ website: 'spam' }), env);
  assert.equal(response.status, 502);
  assert.deepEqual(await response.json(), { ok: false, error: 'delivery' });
  assert.equal(sent.length, 1);
  assert.equal(env.LEADS.rows[0].bot, 2);
});

const limiter = max => {
  const seen = new Map();
  return {
    seen,
    async limit({ key }) {
      seen.set(key, (seen.get(key) || 0) + 1);
      return { success: seen.get(key) <= max };
    },
  };
};

const from = (ip, fields, type = 'application/json') => {
  const request = quote(fields);
  request.headers.set('CF-Connecting-IP', ip);
  if (type === 'application/json') return request;
  const body = new URLSearchParams({ lang: 'pl', contact: 'jan@example.com', ...fields });
  return new Request(`${base}/quote`, {
    method: 'POST',
    headers: { 'Content-Type': type, Origin: site, 'CF-Connecting-IP': ip },
    body,
  });
};

const send = async (env, count, fields) => {
  const statuses = [];
  for (let i = 0; i < count; i += 1) statuses.push((await worker.fetch(quote(fields), env)).status);
  return statuses;
};

test('one address cannot flood the alerts and the database', async () => {
  const { env, sent } = setup();
  env.LIMITER = limiter(5);
  const statuses = [];
  for (let i = 0; i < 50; i += 1)
    statuses.push((await worker.fetch(from('203.0.113.7'), env)).status);
  assert.equal(sent.length, 5);
  assert.equal(env.LEADS.rows.length, 5);
  assert.deepEqual([...new Set(statuses)], [200, 429]);
  assert.equal((await worker.fetch(from('203.0.113.8'), env)).status, 200);
});

test('addresses from one IPv6 network share the limit', async () => {
  const { env } = setup();
  env.LIMITER = limiter(1);
  assert.equal((await worker.fetch(from('2001:db8:1:2::1'), env)).status, 200);
  assert.equal((await worker.fetch(from('2001:db8:1:2:9:8:7:6'), env)).status, 429);
  assert.equal((await worker.fetch(from('2001:db8:1:3::1'), env)).status, 200);
});

test('a flood from many addresses ends at the daily ceiling and nobody is told it was sent', async () => {
  const { env, sent } = setup();
  const statuses = await send(env, 300);
  assert.equal(sent.length, 100);
  assert.equal(env.LEADS.rows.length, 100);
  assert.deepEqual([...new Set(statuses.slice(100))], [429]);
  assert.equal(sent.filter(({ body }) => !body.disable_notification).length, 15);
  assert.match(sent[14].body.text, /bez dźwięku/);
  assert.match(sent[99].body.text, /Limit/);
});

test('parallel submissions cannot pass the ceiling', async () => {
  const { env, sent } = setup();
  await Promise.all(Array.from({ length: 300 }, () => worker.fetch(quote(), env)));
  assert.equal(sent.length, 100);
});

test('a flood of suspect submissions leaves room for normal ones', async () => {
  const { env, sent } = setup();
  await send(env, 200, { elapsed: 10 });
  assert.equal(sent.length, 30);
  assert.equal(sent.filter(({ body }) => !body.disable_notification).length, 5);
  assert.deepEqual(await send(env, 1), [200]);
  assert.equal(sent.at(-1).body.disable_notification, false);
  assert.doesNotMatch(sent.at(-1).body.text, /MOŻLIWY BOT/);
});

test('trap submissions stop filling the database at the ceiling', async () => {
  const { env, sent } = setup();
  await send(env, 200, { website: 'x', contact: 'brak' });
  assert.equal(env.LEADS.rows.length, 100);
  assert.equal(sent.length, 0);
});

test('a broken limiter and a broken database still deliver the lead', async () => {
  const { env, sent } = setup();
  env.LIMITER = {
    limit: async () => {
      throw new Error('down');
    },
  };
  env.LEADS = {
    prepare() {
      throw new Error('down');
    },
  };
  assert.deepEqual(await send(env, 1), [200]);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].body.disable_notification, false);
  assert.match(sent[0].body.text, /nie zapisano w bazie/);
});

test('a visitor without scripts over the limit gets a page with the direct contact', async () => {
  const { env } = setup();
  env.LIMITER = limiter(0);
  const response = await worker.fetch(
    from('203.0.113.7', {}, 'application/x-www-form-urlencoded'),
    env,
  );
  assert.equal(response.status, 429);
  const page = await response.text();
  assert.match(page, /mailto:/);
  assert.match(page, /731 985 567/);
});

test('the refusal over the limit can be read by the page, so the form shows the direct contact', async () => {
  const { env } = setup();
  env.LIMITER = limiter(0);
  const response = await worker.fetch(from('203.0.113.7'), env);
  assert.equal(response.status, 429);
  assert.equal(response.headers.get('Access-Control-Allow-Origin'), site);
  assert.deepEqual(await response.json(), { ok: false, error: 'limit' });
});

test('a flood while the database is down cannot flood the alerts', async () => {
  const { env, sent } = setup();
  env.UNSAVED_LIMITER = limiter(2);
  env.LEADS.prepare = () => {
    throw new Error('quota');
  };
  const statuses = await send(env, 100);
  assert.equal(sent.length, 2);
  assert.deepEqual(statuses.slice(0, 3), [200, 200, 429]);
});

test('the ceiling of one day does not carry over to the next', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date('2026-12-24T12:00:00Z') });
  const { env, sent } = setup();
  await send(env, 150);
  assert.equal(sent.length, 100);
  t.mock.timers.setTime(new Date('2026-12-25T12:00:00Z').getTime());
  assert.deepEqual(await send(env, 1), [200]);
  assert.equal(sent.at(-1).body.disable_notification, false);
});

test('a refused submission does not make the database scan or write leads', async () => {
  const { env } = setup();
  await send(env, 100);
  const used = [];
  const { prepare } = env.LEADS;
  env.LEADS.prepare = sql => {
    used.push(sql);
    return prepare(sql);
  };
  await send(env, 50);
  assert.equal(used.length, 50);
  assert.ok(used.every(sql => sql.startsWith('INSERT INTO quota') && !sql.includes('leads')));
  assert.equal(env.LEADS.rows.length, 100);
});

test('junk from other addresses does not block a normal lead', async () => {
  const { env, sent } = setup();
  env.LIMITER = limiter(5);
  for (let i = 0; i < 200; i += 1) {
    await worker.fetch(from(`203.0.113.${i}`, { elapsed: 10 }), env);
    await worker.fetch(from(`203.0.113.${i}`, { contact: 'x' }), env);
    await worker.fetch(from(`203.0.113.${i}`, { website: 'x', contact: 'x' }), env);
  }
  assert.equal((await worker.fetch(from('198.51.100.1'), env)).status, 200);
  assert.equal(sent.at(-1).body.disable_notification, false);
});

test('while the database is down suspect submissions do not block a normal lead', async () => {
  const { env, sent } = setup();
  env.UNSAVED_LIMITER = limiter(2);
  env.LEADS.prepare = () => {
    throw new Error('down');
  };
  await send(env, 20, { elapsed: 10 });
  assert.equal(sent.length, 2);
  assert.ok(sent.every(({ body }) => body.disable_notification));
  assert.deepEqual(await send(env, 1), [200]);
  assert.equal(sent.at(-1).body.disable_notification, false);
});

test('a lead that cannot be saved still counts to the ceiling and is delivered', async () => {
  const { env, sent } = setup();
  const { prepare } = env.LEADS;
  env.LEADS.prepare = sql => {
    if (sql.startsWith('INSERT INTO leads')) throw new Error('full');
    return prepare(sql);
  };
  await send(env, 150);
  assert.equal(sent.length, 100);
  assert.match(sent[0].body.text, /nie zapisano w bazie/);
});
