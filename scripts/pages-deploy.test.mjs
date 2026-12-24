import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import yaml from 'js-yaml';

const workflow = yaml.load(
  readFileSync(new URL('../.github/workflows/pages.yml', import.meta.url), 'utf8'),
);
const { steps, environment } = workflow.jobs.deploy;
const isDeploy = step => step.uses?.startsWith('actions/deploy-pages@');
const uploadIndex = steps.findIndex(step =>
  step.uses?.startsWith('actions/upload-pages-artifact@'),
);

const shouldRun = (step, outcomes) => {
  if (!step.if) return true;
  const condition = step.if.match(/^steps\.(\w+)\.outcome == 'failure'$/);
  assert.ok(condition, `unsupported condition: ${step.if}`);
  return outcomes[condition[1]] === 'failure';
};

const runDeploy = artifactVisibleAfter => {
  const outcomes = {};
  let elapsed = 0.5;
  const deployedBy = [];
  for (const step of steps.slice(uploadIndex + 1)) {
    if (!shouldRun(step, outcomes)) {
      outcomes[step.id] = 'skipped';
    } else if (isDeploy(step)) {
      const found = elapsed >= artifactVisibleAfter;
      outcomes[step.id] = found ? 'success' : 'failure';
      if (found) deployedBy.push(step.id);
      if (!found && !step['continue-on-error']) return { green: false, deployedBy };
    } else {
      elapsed += Number(step.run?.match(/^sleep (\d+)$/)?.[1] ?? 0);
    }
  }
  return { green: true, deployedBy };
};

for (const lag of [0, 2, 6, 46]) {
  test(`the site is deployed when GitHub lists the artifact ${lag} s after the upload`, () => {
    const { green, deployedBy } = runDeploy(lag);
    assert.equal(green, true);
    assert.equal(deployedBy.length, 1);
    assert.ok(environment.url.includes(`steps.${deployedBy[0]}.outputs.page_url`));
  });
}

test('the run stays red when the artifact never appears', () => {
  assert.deepEqual(runDeploy(Infinity), { green: false, deployedBy: [] });
});

test('files of the previous release are added after the build and before the upload', () => {
  const keep = steps.findIndex(step => step.run?.includes('keep-previous-assets.mjs public'));
  const build = steps.findIndex(step => step.run === 'yarn build');
  assert.ok(build < keep && keep < uploadIndex);
});
