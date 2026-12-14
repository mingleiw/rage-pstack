import { test } from "node:test";
import assert from "node:assert/strict";
import { compare } from "../src/semver.js";
test("equal", () => assert.equal(compare("1.2.3", "1.2.3"), 0));
