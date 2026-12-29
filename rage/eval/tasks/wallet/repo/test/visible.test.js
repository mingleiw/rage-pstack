import { test } from "node:test";
import assert from "node:assert/strict";
import { db } from "../src/db.js";
import { deposit, transfer, balance } from "../src/wallet.js";
test("deposit then transfer", async () => {
  db.reset();
  await deposit("a", 100);
  await transfer("a", "b", 40);
  assert.equal(await balance("a"), 60);
  assert.equal(await balance("b"), 40);
});
