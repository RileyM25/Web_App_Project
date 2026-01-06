// calculator.js
// Provides calculation helpers for Sweet Shop (cart totals, etc).

/*
  total(items)
  Calculates the sum total of all cart items.
  @param items Array: [{ price, qty }, ...]
  @return Number: grand total
*/
function total(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// Export the total function for use in other modules
module.exports = {
  total
};