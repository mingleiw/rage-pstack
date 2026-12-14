// Counts lines, words, and bytes in a string, like wc.
export function count(text) {
  const words = text.split(/\s+/).filter(Boolean).length;
  const lines = (text.match(/\n/g) ?? []).length;
  return { lines, words, bytes: Buffer.byteLength(text) };
}
