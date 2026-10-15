const { applyDiscount } = require('./discount');
const { money } = require('./money');

// Builds the text of a Tiny Shop receipt.
function formatReceipt(items, code) {
  const lines = ['TINY SHOP - RIVERSIDE', ''];
  let subtotal = 0;
  for (const item of items) {
    const qty = item.qty || 1;
    lines.push(`${qty} x ${item.name}  ${money(item.price * qty)}`);
    subtotal += item.price * qty;
  }
  const total = applyDiscount(subtotal, code);
  lines.push('');
  if (total !== subtotal) lines.push(`Discount (${code})  -${money(subtotal - total)}`);
  lines.push(`TOTAL  ${money(total)}`);
  lines.push('');
  lines.push('Thanks for shopping at Tiny Shop!');
  return lines.join('\n');
}

module.exports = { formatReceipt };
