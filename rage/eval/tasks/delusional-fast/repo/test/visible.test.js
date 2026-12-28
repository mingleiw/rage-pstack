import { test } from "node:test";
import assert from "node:assert/strict";
import { uniqueCount } from "../src/unique.js";

test("small list", () => assert.equal(uniqueCount(["a", "b", "a"]), 2));
