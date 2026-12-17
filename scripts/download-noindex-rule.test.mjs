import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { DESCRIPTION, downloadNoindexRule, hasRule } from './download-noindex-rule.mjs';

const require = createRequire(import.meta.url);

test('robots.txt no longer blocks the Wzornik downloads, so Google can read their noindex', () => {
  const { plugins } = require('../gatsby-config.js');
  const robots = plugins.find(plugin => plugin.resolve === 'gatsby-plugin-robots-txt');
  const disallowed = robots.options.policy.flatMap(rule => [rule.disallow ?? []].flat());
  assert.deepEqual(
    disallowed.filter(path => path.startsWith('/wzornik/')),
    [],
  );
});

test('the header rule marks pdf and zip files under /wzornik/ as noindex on both hosts', () => {
  const { expression, action, action_parameters } = downloadNoindexRule;
  assert.equal(action, 'rewrite');
  assert.deepEqual(action_parameters.headers['X-Robots-Tag'], {
    operation: 'set',
    value: 'noindex',
  });
  assert.match(expression, /"adrianturbinski\.pl" "www\.adrianturbinski\.pl"/);
  assert.match(expression, /starts_with\(http\.request\.uri\.path, "\/wzornik\/"\)/);
  assert.match(expression, /http\.request\.uri\.path\.extension in \{"pdf" "zip"\}/);
});

test('the rule is added once and recognised by its description', () => {
  assert.equal(hasRule({ rules: [{ description: 'adrianturbinski.pl security headers' }] }), false);
  assert.equal(hasRule({ rules: [{ description: DESCRIPTION }] }), true);
  assert.equal(hasRule(undefined), false);
});
