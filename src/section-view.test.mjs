import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pageChanged, sectionSeen, sectionSteps } from './section-view.js';

const entry = (section, visible, screen = 800) => ({
  isIntersecting: visible > 0,
  intersectionRatio: visible / section,
  intersectionRect: { height: visible },
  rootBounds: { height: screen },
});

test('a section 3.3 screens tall counts once it fills half of the screen', () => {
  assert.equal(sectionSeen(entry(2640, 800)), true);
  assert.equal(sectionSeen(entry(2640, 400)), true);
  assert.equal(sectionSeen(entry(2640, 200)), false);
});

test('a short section counts from 35 percent of its own height', () => {
  assert.equal(sectionSeen(entry(300, 105)), true);
  assert.equal(sectionSeen(entry(300, 90)), false);
});

test('a section outside the screen never counts', () => {
  assert.equal(sectionSeen(entry(300, 0)), false);
});

test('a section up to ten screens tall crosses a step after it fills half of the screen', () => {
  const tall = 8000;
  assert.ok(sectionSteps.some(step => step * tall >= 400 && step * tall <= 800));
});

test('a jump to the form on the same page does not restart section counting', () => {
  const home = { pathname: '/', hash: '' };
  assert.equal(pageChanged(home, undefined), true);
  assert.equal(pageChanged({ pathname: '/', hash: '#wycena' }, home), false);
  assert.equal(pageChanged({ pathname: '/kontakt/', hash: '' }, home), true);
});
