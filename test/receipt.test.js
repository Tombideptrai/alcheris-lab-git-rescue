const test = require('node:test');
const assert = require('node:assert/strict');
const { formatReceipt } = require('../src/receipt');

test('lists every item and the total', () => {
  const text = formatReceipt([{ name: 'Tea', price: 3 }, { name: 'Cake', price: 4.5 }]);
  assert.match(text, /Tea/);
  assert.match(text, /Cake/);
  assert.ok(text.includes('Total due  $7.50'));
});

test('multiplies the price by the quantity', () => {
  const text = formatReceipt([{ name: 'Tea', price: 3, qty: 2 }]);
  assert.ok(text.includes('2 x Tea  $6.00'));
  assert.ok(text.includes('Total due  $6.00'));
});

test('an empty cart costs nothing', () => {
  assert.ok(formatReceipt([]).includes('Total due  $0.00'));
});

test('the header counts the items', () => {
  const text = formatReceipt([{ name: 'Tea', price: 3, qty: 2 }, { name: 'Jam', price: 3.5 }]);
  assert.equal(text.split('\n')[1], '3 items');
});
