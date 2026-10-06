const { applyDiscount } = require('./discount');

// Builds the text of a Tiny Shop receipt.
function formatReceipt(items, code) {
  const lines = ['TINY SHOP', ''];
  let subtotal = 0;
  for (const item of items) {
    lines.push(`${item.name}  ${item.price}`);
    subtotal += item.price;
  }
  const total = applyDiscount(subtotal, code);
  lines.push('');
  if (total !== subtotal) lines.push(`Discount (${code})  -${subtotal - total}`);
  lines.push(`TOTAL  ${total}`);
  return lines.join('\n');
}

module.exports = { formatReceipt };
