// Formats a number of dollars for the receipt, always with cents.
function money(amount) {
  return '$' + amount.toFixed(2);
}

module.exports = { money };
