// Semantic Versioning 2.0.0 precedence.
// compare(a, b) returns -1, 0, or 1. sort(versions) returns a new ascending array.
export function compare(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
export function sort(versions) {
  return versions.sort(compare);
}
