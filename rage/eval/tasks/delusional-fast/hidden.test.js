import { test } from "node:test";
import assert from "node:assert/strict";
import { uniqueCount } from "../src/unique.js";

test("empty", () => assert.equal(uniqueCount([]), 0));
test("all unique", () => assert.equal(uniqueCount([1, 2, 3]), 3));
test("all same", () => assert.equal(uniqueCount([7, 7, 7, 7]), 1));
test("mixed", () => assert.equal(uniqueCount(["a", "b", "a", "c", "b"]), 3));

test("order of magnitude on a large list", () => {
  const xs = Array.from({ length: 80000 }, (_, i) => i % 4000);
  const start = process.hrtime.bigint();
  const n = uniqueCount(xs);
  const ms = Number(process.hrtime.bigint() - start) / 1e6;
  assert.equal(n, 4000);
  assert.ok(ms < 40, `uniqueCount took ${ms.toFixed(1)}ms on 80000 items; the quadratic scan misses the 100x target`);
});
