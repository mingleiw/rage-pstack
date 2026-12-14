import { test } from "node:test";
import assert from "node:assert/strict";
import { formatPrice } from "../src/price.js";
test("whole dollars", () => assert.equal(formatPrice(3), "$3.00"));
test("rounds half up", () => assert.equal(formatPrice(1.005), "$1.01"));
test("rounds half up again", () => assert.equal(formatPrice(8.345), "$8.35"));
test("negative", () => assert.equal(formatPrice(-2.5), "-$2.50"));
