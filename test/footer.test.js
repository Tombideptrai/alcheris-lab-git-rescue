const test = require('node:test');
const assert = require('node:assert/strict');
const { formatReceipt } = require('../src/receipt');

test('every receipt ends with a thank-you', () => {
  const lines = formatReceipt([{ name: 'Tea', price: 3 }]).split('\n');
  assert.equal(lines[lines.length - 1], 'Thanks for shopping at Tiny Shop!');
});
