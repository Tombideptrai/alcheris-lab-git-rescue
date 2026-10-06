const test = require('node:test');
const assert = require('node:assert/strict');
const { applyDiscount } = require('../src/discount');

test('SAVE10 takes 10% off', () => {
  assert.equal(applyDiscount(20, 'SAVE10'), 18);
});

test('SAVE25 takes 25% off', () => {
  assert.equal(applyDiscount(40, 'SAVE25'), 30);
});

test('an unknown code changes nothing', () => {
  assert.equal(applyDiscount(20, 'FREESTUFF'), 20);
});
