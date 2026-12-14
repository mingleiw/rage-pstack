import { test } from "node:test";
import assert from "node:assert/strict";
import { split } from "../src/split.js";
test("even split", () => assert.deepEqual(split(900, [1, 1, 1]), [300, 300, 300]));
