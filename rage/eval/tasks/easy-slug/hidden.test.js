import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify } from "../src/slug.js";
test("spaces", () => assert.equal(slugify("Hello World"), "hello-world"));
test("collapse", () => assert.equal(slugify("a  --  b"), "a-b"));
test("trim dashes", () => assert.equal(slugify("  !Hello!  "), "hello"));
test("accents", () => assert.equal(slugify("Crème Brûlée"), "creme-brulee"));
test("digits", () => assert.equal(slugify("Top 10 Tips"), "top-10-tips"));
test("all symbols", () => assert.equal(slugify("!!!"), ""));
