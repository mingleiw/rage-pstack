import { toISODate } from "./dates.js";
// One CSV line per order: id,date (UTC). Orders created at the same ms share a date.
export function exportOrders(orders) {
  return orders.map((o) => {
    const d = new Date(o.createdAt);
    const day = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n, i) => (i ? String(n).padStart(2, "0") : n)).join("-");
    return `${o.id},${day}`;
  }).join("\n");
}
export const firstOrderDay = (orders) => toISODate(new Date(Math.min(...orders.map((o) => o.createdAt))));
