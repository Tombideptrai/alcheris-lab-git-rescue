// Discount codes Tiny Shop accepts, as percent off.
const CODES = {
  SAVE10: 10,
  SAVE25: 25,
};

function applyDiscount(subtotal, code) {
  const percent = CODES[code];
  if (percent === undefined) return subtotal;
  return subtotal * (1 - percent) / 100;
}

module.exports = { applyDiscount };
