import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDuration } from "../src/duration.js";
test("full form", () => assert.equal(parseDuration("1h5m10s"), 3910));
