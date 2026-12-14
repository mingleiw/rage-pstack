import { test } from "node:test";
import assert from "node:assert/strict";
import { toISODate } from "../src/dates.js";
test("formats", () => assert.match(toISODate(new Date()), /^\d{4}-\d{2}-\d{2}$/));
