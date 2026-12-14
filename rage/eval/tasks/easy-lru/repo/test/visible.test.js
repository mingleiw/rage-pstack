import { test } from "node:test";
import assert from "node:assert/strict";
import { LRU } from "../src/lru.js";
test("evicts oldest", () => {
  const c = new LRU(2); c.set("a", 1).set("b", 2).set("c", 3);
  assert.equal(c.has("a"), false);
});
