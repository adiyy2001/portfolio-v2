import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { promisify } from 'node:util';
import { keepPreviousAssets } from './keep-previous-assets.mjs';

const live = async (t, files) => {
  const server = createServer((request, response) => {
    const body = files[new URL(request.url, 'http://x').pathname.slice(1)];
    const type = body?.startsWith('<') ? 'text/html; charset=utf-8' : 'text/plain';
    response
      .writeHead(body === undefined ? 404 : 200, { 'content-type': type })
      .end(body ?? 'not found');
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  t.after(() => server.close());
  return `http://127.0.0.1:${server.address().port}`;
};

const build = files => {
  const dir = mkdtempSync(join(tmpdir(), 'release-'));
  for (const [name, body] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, name)), { recursive: true });
    writeFileSync(join(dir, name), body);
  }
  return dir;
};

const read = (dir, name) => readFileSync(join(dir, name), 'utf8');

test('files of the previous release stay next to the new ones', async t => {
  const site = await live(t, {
    'release-assets.json': '["app-old.js","styles.old.css","shared.js"]',
    'app-old.js': 'old',
    'styles.old.css': 'old css',
    'shared.js': 'live copy',
  });
  const dir = build({ 'app-new.js': 'new', 'shared.js': 'own copy', 'index.html': 'page' });
  assert.deepEqual(await keepPreviousAssets(dir, site), { kept: 2, failed: [] });
  assert.equal(read(dir, 'app-old.js'), 'old');
  assert.equal(read(dir, 'styles.old.css'), 'old css');
  assert.equal(read(dir, 'shared.js'), 'own copy');
});

test('the list names only the files of this build, so one release is kept', async t => {
  const site = await live(t, { 'release-assets.json': '["app-old.js"]', 'app-old.js': 'old' });
  const dir = build({ 'app-new.js': 'new', 'index.html': 'page' });
  await keepPreviousAssets(dir, site);
  assert.deepEqual(JSON.parse(read(dir, 'release-assets.json')), ['app-new.js']);
});

test('a missing file is reported and never saved as the error page', async t => {
  const site = await live(t, {
    'release-assets.json': '["gone.js","app-old.js"]',
    'app-old.js': 'old',
  });
  const dir = build({ 'app-new.js': 'new' });
  const { kept, failed } = await keepPreviousAssets(dir, site);
  assert.equal(kept, 1);
  assert.match(failed[0], /gone\.js answered 404/);
  assert.ok(!readdirSync(dir).includes('gone.js'));
});

test('names that leave the folder or are not scripts or styles are ignored', async t => {
  const site = await live(t, {
    'release-assets.json':
      '["../evil.js","a/b.js","wzornik/_astro/../../evil.js",".hidden.js","index.html",7,null]',
  });
  const dir = build({ 'app-new.js': 'new' });
  assert.deepEqual(await keepPreviousAssets(dir, site), { kept: 0, failed: [] });
  assert.deepEqual(readdirSync(dir).sort(), ['app-new.js', 'release-assets.json']);
});

test('a site without the list does not stop the release', async t => {
  const site = await live(t, {});
  const dir = build({ 'app-new.js': 'new' });
  const script = new URL('./keep-previous-assets.mjs', import.meta.url).pathname;
  const { stdout } = await promisify(execFile)(process.execPath, [script, dir, site]);
  assert.match(stdout, /::warning::previous release files not kept/);
  assert.deepEqual(JSON.parse(read(dir, 'release-assets.json')), ['app-new.js']);
});

test('files of the pattern book are listed and kept in their own folder', async t => {
  const site = await live(t, {
    'release-assets.json': '["wzornik/_astro/page.old.js"]',
    'wzornik/_astro/page.old.js': 'old',
  });
  const dir = build({ 'app-new.js': 'new', 'wzornik/_astro/page.new.js': 'new' });
  assert.deepEqual(await keepPreviousAssets(dir, site), { kept: 1, failed: [] });
  assert.equal(read(dir, 'wzornik/_astro/page.old.js'), 'old');
  assert.deepEqual(JSON.parse(read(dir, 'release-assets.json')), [
    'app-new.js',
    'wzornik/_astro/page.new.js',
  ]);
});

test('a page served in place of a script is reported and not saved', async t => {
  const site = await live(t, {
    'release-assets.json': '["app-old.js"]',
    'app-old.js': '<!doctype html>',
  });
  const dir = build({ 'app-new.js': 'new' });
  const { kept, failed } = await keepPreviousAssets(dir, site);
  assert.equal(kept, 0);
  assert.match(failed[0], /answered with a page/);
  assert.ok(!readdirSync(dir).includes('app-old.js'));
});
