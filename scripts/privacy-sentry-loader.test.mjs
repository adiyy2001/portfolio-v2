import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { errorLoader } from '../src/errors.js';

const text = file =>
  readFileSync(new URL(`../src/pages/${file}`, import.meta.url), 'utf8').replace(/\s+/g, ' ');

const pages = [
  {
    file: 'polityka-prywatnosci.js',
    claims: [
      'Gdy otwierasz stronę, także przed wyborem w banerze, Twoja przeglądarka może pobrać',
      new URL(errorLoader).host,
      'adres IP i informacje o przeglądarce',
      'Data Privacy Framework',
      'Ostatnia aktualizacja: 22 grudnia 2026.',
    ],
  },
  {
    file: 'en/privacy.js',
    claims: [
      'When you open a page, also before you make a choice in the banner, your browser may fetch',
      new URL(errorLoader).host,
      'your IP address and browser details',
      'Data Privacy Framework',
      'Last updated: 22 December 2026.',
    ],
  },
];

for (const { file, claims } of pages) {
  test(`${file} says the Sentry loader is fetched before any consent choice`, () => {
    const section = text(file).split(/<h2>(?:Raporty błędów|Error reports)<\/h2>/)[1];
    const reports = section.split('<h2')[0];
    const updated = text(file).match(/(?:Ostatnia aktualizacja|Last updated):[^<]*/)[0];
    for (const claim of claims) {
      assert.ok(`${reports} ${updated}`.includes(claim), `${file} misses: ${claim}`);
    }
  });
}
