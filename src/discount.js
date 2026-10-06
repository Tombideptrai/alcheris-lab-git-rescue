// Discount codes Tiny Shop accepts, as percent off.
function applyDiscount(subtotal, code) {
  if (code === 'SAVE10') return subtotal * (1 - 10 / 100);
  if (code === 'SAVE25') return subtotal * (1 - 25 / 100);
  return subtotal;
}

module.exports = { applyDiscount };
