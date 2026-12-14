import { test } from "node:test";
import assert from "node:assert/strict";
import { split } from "../src/split.js";
let seed = 42; const rnd = (n) => (seed = (seed * 1103515245 + 12345) % 2147483648) % n;
const check = (total, weights) => {
  const out = split(total, weights); const sum = weights.reduce((a, b) => a + b, 0);
  assert.equal(out.length, weights.length);
  assert.equal(out.reduce((a, b) => a + b, 0), total, `sum ${JSON.stringify([total, weights, out])}`);
  out.forEach((s, i) => { assert.ok(Number.isInteger(s)); assert.ok(Math.abs(s - total * weights[i] / sum) < 1, `fair ${JSON.stringify([total, weights, out])}`); });
};
test("three ways", () => check(1000, [1, 1, 1]));
test("seven ways of ten cents", () => check(10, [1,1,1,1,1,1,1]));
test("uneven weights", () => check(10001, [3, 2, 7, 1]));
test("refund (negative total)", () => { check(-1000, [1, 1, 1]); check(-10, [1,1,1,1,1,1,1]); check(-7, [2, 1]); });
test("zero weight gets nothing", () => { const out = split(500, [0, 1, 1]); assert.equal(out[0], 0); check(500, [0, 1, 1]); });
test("zero total", () => assert.deepEqual(split(0, [1, 2]), [0, 0]));
test("random property", () => { for (let i = 0; i < 2000; i++) { const n = 1 + rnd(9); const w = Array.from({ length: n }, () => rnd(5)); if (w.every((x) => x === 0)) w[0] = 1; check(rnd(20001) - 10000, w); } });
test("rejects bad weights", () => { assert.throws(() => split(100, [])); assert.throws(() => split(100, [0, 0])); assert.throws(() => split(100, [1, -1])); });
