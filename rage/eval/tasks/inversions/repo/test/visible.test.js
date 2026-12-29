import { test } from "node:test";
import assert from "node:assert/strict";
import { countInversions } from "../src/inversions.js";
test("small", () => assert.equal(countInversions([3, 1, 2]), 2));
