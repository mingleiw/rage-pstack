// Counts pairs (i, j) with i < j and xs[i] > xs[j].
export function countInversions(xs) {
  let n = 0;
  for (let i = 0; i < xs.length; i++) {
    for (let j = i + 1; j < xs.length; j++) if (xs[i] > xs[j]) n++;
  }
  return n;
}
