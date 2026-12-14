import { test } from "node:test";
import assert from "node:assert/strict";
import { paginate } from "../src/paginate.js";
test("returns an object", () => assert.equal(typeof paginate([1, 2], 1, 2), "object"));
