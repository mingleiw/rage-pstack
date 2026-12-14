import { test } from "node:test";
import assert from "node:assert/strict";
import { parseConfig } from "../src/parse.js";
test("parses pairs", () => assert.deepEqual(parseConfig("a=1\n# c\nb = 2\n"), { a: "1", b: "2" }));
