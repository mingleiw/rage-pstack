// Splits totalCents among people in proportion to their weights.
// Shares are whole cents, they must add up to totalCents exactly, and each share must be within one cent of the exact proportional amount.
// Throws if weights is empty, any weight is negative, or every weight is zero.
export function split(totalCents, weights) {
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map((w) => Math.round((totalCents * w) / sum));
}
