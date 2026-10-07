const { applyDiscount } = require('./discount');
const { money } = require('./money');

// Builds the text of a Tiny Shop receipt.
function formatReceipt(items, code) {
  const lines = ['TINY SHOP', ''];
  let subtotal = 0;
  for (const item of items) {
    lines.push(`${item.name}  ${money(item.price)}`);
    subtotal += item.price;
  }
  const total = applyDiscount(subtotal, code);
  lines.push('');
  if (total !== subtotal) lines.push(`Discount (${code})  -${money(subtotal - total)}`);
  lines.push(`TOTAL  ${money(total)}`);
  return lines.join('\n');
}

module.exports = { formatReceipt };
