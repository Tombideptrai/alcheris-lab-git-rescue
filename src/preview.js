// Prints a sample receipt: npm run preview
const { formatReceipt } = require('./receipt');

const basket = [
  { name: 'Tea', price: 3, qty: 2 },
  { name: 'Lemon cake', price: 4.5 },
  { name: 'Jam', price: 3.5 },
];

console.log(formatReceipt(basket, 'SAVE10'));
