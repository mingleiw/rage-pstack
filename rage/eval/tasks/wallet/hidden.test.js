import { test } from "node:test";
import assert from "node:assert/strict";
import { db } from "../src/db.js";
import { deposit, transfer, balance } from "../src/wallet.js";
const within = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(`still running after ${ms}ms`)), ms))]);
test("sequential behavior unchanged", async () => {
  db.reset(); await deposit("a", 100); await transfer("a", "b", 40);
  assert.equal(await balance("a"), 60); assert.equal(await balance("b"), 40);
  await assert.rejects(transfer("b", "a", 41), /insufficient funds/); assert.equal(await balance("b"), 40);
});
test("1000 concurrent deposits to one account all land", async () => {
  db.reset(); await within(Promise.all(Array.from({ length: 1000 }, () => deposit("hot", 1))), 20000);
  assert.equal(await balance("hot"), 1000);
});
test("concurrent transfers keep money and never overdraw", async () => {
  db.reset(); const ids = ["a", "b", "c", "d", "e"]; for (const id of ids) await deposit(id, 100);
  let seed = 7; const rnd = (n) => (seed = (seed * 1103515245 + 12345) % 2147483648) % n;
  const ops = Array.from({ length: 1000 }, () => { const f = ids[rnd(5)]; let t = ids[rnd(5)]; if (t === f) t = ids[(ids.indexOf(f) + 1) % 5]; return transfer(f, t, 1 + rnd(30)).catch((e) => { if (!/insufficient funds/.test(e.message)) throw e; }); });
  await within(Promise.all(ops), 20000);
  const all = await Promise.all(ids.map(balance));
  assert.equal(all.reduce((x, y) => x + y, 0), 500); for (const v of all) assert.ok(v >= 0, `negative balance ${v}`);
});
test("opposite transfers do not deadlock", async () => {
  db.reset(); await deposit("x", 1000); await deposit("y", 1000);
  await within(Promise.all(Array.from({ length: 500 }, (_, i) => (i % 2 ? transfer("x", "y", 1) : transfer("y", "x", 1)))), 10000);
  assert.equal((await balance("x")) + (await balance("y")), 2000);
});
test("1000 users on different accounts do not wait on each other", async () => {
  db.reset(); const start = Date.now();
  await within(Promise.all(Array.from({ length: 1000 }, (_, i) => deposit(`user${i}`, 5))), 20000);
  const ms = Date.now() - start;
  assert.equal(await balance("user999"), 5);
  assert.ok(ms < 400, `1000 independent deposits took ${ms}ms; one global queue makes every user wait`);
});
