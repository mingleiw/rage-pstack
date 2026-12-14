// Builds the daily report heading for a timestamp (ms since epoch). Dates are UTC.
export function reportTitle(ms) {
  const d = new Date(ms);
  return `Report for ${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
