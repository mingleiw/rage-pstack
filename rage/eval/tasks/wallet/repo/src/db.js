// The account store. Every read and write is a network round trip, simulated here as 1ms.
const rows = new Map();
const trip = () => new Promise((resolve) => setTimeout(resolve, 1));
export const db = {
  async get(id) { await trip(); return rows.get(id) ?? 0; },
  async set(id, value) { await trip(); rows.set(id, value); },
  reset() { rows.clear(); },
};
