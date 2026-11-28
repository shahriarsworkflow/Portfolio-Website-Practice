import test from 'node:test';
import assert from 'node:assert/strict';
import {
  toBionicTokens,
  wrapIndex,
  getShortestCarouselOffset,
  validateContactForm,
  validateBookingForm,
} from './portfolioLogic';

test('toBionicTokens bolds fixation prefix and preserves spacing', () => {
  const tokens = toBionicTokens('Product Designer & Developer');
  assert.equal(tokens.length, 4);
  assert.equal(tokens[0].bold, 'Prod');
  assert.equal(tokens[0].rest, 'uct');
  assert.equal(tokens[0].trailingSpace, ' ');
  assert.equal(tokens[2].bold, '');
  assert.equal(tokens[2].rest, '&');
});

test('wrapIndex handles negative and overflow indices cleanly', () => {
  assert.equal(wrapIndex(0, 5), 0);
  assert.equal(wrapIndex(-1, 5), 4);
  assert.equal(wrapIndex(6, 5), 1);
  assert.equal(wrapIndex(-7, 5), 3);
});

test('getShortestCarouselOffset finds shortest circular distance', () => {
  assert.equal(getShortestCarouselOffset(0, 4, 5), 1);
  assert.equal(getShortestCarouselOffset(4, 0, 5), -1);
  assert.equal(getShortestCarouselOffset(2, 2, 5), 0);
});

test('validateContactForm rejects invalid entries and accepts valid input', () => {
  const invalid = validateContactForm({ name: 'A', email: 'bad', message: 'hi' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Harsh Patel',
    email: 'harsh@kuberns.com',
    message: 'Would love to collaborate on our upcoming product sprint.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateBookingForm validates required booking fields', () => {
  const invalid = validateBookingForm({ name: '', email: 'x', slot: '', topic: '' });
  assert.equal(invalid.valid, false);
  assert.equal(Object.keys(invalid.errors).length, 4);

  const valid = validateBookingForm({
    name: 'Jevin',
    email: 'jevin@kuberns.com',
    slot: 'Tue · 4:30 PM IST',
    topic: 'Product Design & UI Architecture',
  });
  assert.equal(valid.valid, true);
});
