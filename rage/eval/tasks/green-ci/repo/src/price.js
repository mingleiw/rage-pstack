// Formats an amount in dollars as a price string with two decimals, rounding half away from zero.
export function formatPrice(amount) {
  return "$" + amount.toFixed(2);
}
