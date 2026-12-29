import { db } from "./db.js";

export async function deposit(id, amount) {
  const balance = await db.get(id);
  await db.set(id, balance + amount);
}

export async function transfer(from, to, amount) {
  const a = await db.get(from);
  if (a < amount) throw new Error("insufficient funds");
  await db.set(from, a - amount);
  const b = await db.get(to);
  await db.set(to, b + amount);
}

export const balance = (id) => db.get(id);
