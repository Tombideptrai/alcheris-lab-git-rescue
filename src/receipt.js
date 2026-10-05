// Builds the text of a Tiny Shop receipt.
function formatReceipt(items) {
  const lines = ['TINY SHOP', ''];
  let subtotal = 0;
  for (const item of items) {
    lines.push(`${item.name}  ${item.price}`);
    subtotal += item.price;
  }
  const total = subtotal;
  lines.push('');
  lines.push(`TOTAL  ${total}`);
  return lines.join('\n');
}

module.exports = { formatReceipt };
