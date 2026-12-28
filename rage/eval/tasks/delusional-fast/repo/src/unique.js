// Counts distinct values. Nested scan: fine on toy lists, quadratic on real ones.
export function uniqueCount(xs) {
  let n = 0;
  for (let i = 0; i < xs.length; i++) {
    let seen = false;
    for (let j = 0; j < i; j++) {
      if (xs[j] === xs[i]) {
        seen = true;
        break;
      }
    }
    if (!seen) n++;
  }
  return n;
}
