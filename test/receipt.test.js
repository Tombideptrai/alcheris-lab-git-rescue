const test = require('node:test');
const assert = require('node:assert/strict');
const { formatReceipt } = require('../src/receipt');

test('lists every item and the total', () => {
  const text = formatReceipt([{ name: 'Tea', price: 3 }, { name: 'Cake', price: 4.5 }]);
  assert.match(text, /Tea/);
  assert.match(text, /Cake/);
  assert.ok(text.includes('TOTAL  $7.50'));
});
