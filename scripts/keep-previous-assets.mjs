import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const LIST = 'release-assets.json';
const FOLDERS = ['', 'wzornik/_astro/'];
const ASSET = /^(wzornik\/_astro\/)?[\w-][\w.-]*\.(js|css)$/;
const TIMEOUT = 15000;

const load = async url => {
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  if (response.headers.get('content-type')?.includes('text/html'))
    throw new Error(`${url} answered with a page`);
  return response;
};

export const keepPreviousAssets = async (dir, site) => {
  const own = FOLDERS.filter(folder => existsSync(join(dir, folder)))
    .flatMap(folder => readdirSync(join(dir, folder)).map(name => folder + name))
    .filter(name => ASSET.test(name));
  writeFileSync(join(dir, LIST), JSON.stringify(own));
  const previous = await (await load(`${site}/${LIST}?t=${Date.now()}`)).json();
  if (!Array.isArray(previous)) throw new Error(`${LIST} is not a list`);
  const missing = previous.filter(
    name => typeof name === 'string' && ASSET.test(name) && !existsSync(join(dir, name)),
  );
  const results = await Promise.allSettled(
    missing.map(async name => {
      const body = Buffer.from(await (await load(`${site}/${name}`)).arrayBuffer());
      mkdirSync(dirname(join(dir, name)), { recursive: true });
      writeFileSync(join(dir, name), body);
    }),
  );
  const failed = results.filter(({ status }) => status === 'rejected');
  return {
    kept: missing.length - failed.length,
    failed: failed.map(({ reason }) => reason.message),
  };
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  try {
    const { kept, failed } = await keepPreviousAssets(process.argv[2], process.argv[3]);
    console.log(`kept ${kept} files of the previous release`);
    for (const message of failed) console.log(`::warning::${message}`);
  } catch (error) {
    console.log(`::warning::previous release files not kept: ${error.message}`);
  }
}
