import { test } from 'node:test';
import assert from 'node:assert/strict';
import { profile, quotesApproved, reviews } from './testimonials.js';

test('every approved quote has an author, a company and a text taken from the Google profile', () => {
  assert.equal(quotesApproved, true);
  assert.deepEqual(
    reviews.map(review => review.company),
    ['ReWektor', 'Muse Drapes'],
  );
  assert.ok(profile.count >= reviews.length);
  for (const review of reviews) {
    assert.ok(review.name.trim().length > 3);
    assert.ok(review.company.trim().length > 3);
    assert.ok(review.text.trim().length > 80);
    assert.doesNotMatch(Object.values(review).join(' '), /DO UZUPE/);
  }
});

test('the review texts are stored without rating markup or truncation marks', () => {
  for (const review of reviews) {
    assert.doesNotMatch(review.text, /…|Więcej|\n/);
  }
});
