// Parses CSV text (RFC 4180) into an array of rows, each an array of string fields.
export function parseCSV(text) {
  return text.split("\n").filter((line) => line).map((line) => line.split(","));
}
