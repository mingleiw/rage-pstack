import { test } from "node:test";
import assert from "node:assert/strict";
import { merge } from "../src/intervals.js";
test("disjoint", () => assert.deepEqual(merge([[1, 2], [5, 6]]), [[1, 2], [5, 6]]));
