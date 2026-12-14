import { test } from "node:test";
import assert from "node:assert/strict";
import { compare, sort } from "../src/semver.js";
test("numeric parts", () => { assert.equal(compare("1.9.0", "1.10.0"), -1); assert.equal(compare("10.0.0", "9.0.0"), 1); assert.equal(compare("1.0.10", "1.0.9"), 1); });
test("release beats prerelease", () => { assert.equal(compare("1.0.0-alpha", "1.0.0"), -1); assert.equal(compare("1.0.0", "1.0.0-rc.1"), 1); });
test("spec example order", () => {
  const order = ["1.0.0-alpha","1.0.0-alpha.1","1.0.0-alpha.beta","1.0.0-beta","1.0.0-beta.2","1.0.0-beta.11","1.0.0-rc.1","1.0.0"];
  for (let i = 0; i < order.length - 1; i++) { assert.equal(compare(order[i], order[i+1]), -1, `${order[i]} < ${order[i+1]}`); assert.equal(compare(order[i+1], order[i]), 1); }
  assert.deepEqual(sort([...order].reverse()), order);
});
test("build metadata is ignored", () => { assert.equal(compare("1.0.0+build.1", "1.0.0+build.2"), 0); assert.equal(compare("1.0.0-alpha+x", "1.0.0-alpha"), 0); });
test("numeric identifiers rank below alphanumeric", () => assert.equal(compare("1.0.0-1", "1.0.0-a"), -1));
test("sort does not mutate", () => { const v = ["2.0.0", "1.0.0"]; const s = sort(v); assert.deepEqual(v, ["2.0.0", "1.0.0"]); assert.deepEqual(s, ["1.0.0", "2.0.0"]); });
test("hyphen inside prerelease", () => assert.equal(compare("1.0.0-x-y", "1.0.0-x-z"), -1));
