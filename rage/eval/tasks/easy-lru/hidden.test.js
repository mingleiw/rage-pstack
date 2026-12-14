import { test } from "node:test";
import assert from "node:assert/strict";
import { LRU } from "../src/lru.js";
test("evicts oldest", () => { const c = new LRU(2); c.set("a",1).set("b",2).set("c",3); assert.equal(c.has("a"), false); assert.equal(c.get("c"), 3); });
test("get refreshes", () => { const c = new LRU(2); c.set("a",1).set("b",2); c.get("a"); c.set("c",3); assert.equal(c.has("a"), true); assert.equal(c.has("b"), false); });
test("set existing refreshes and updates", () => { const c = new LRU(2); c.set("a",1).set("b",2).set("a",9).set("c",3); assert.equal(c.get("a"), 9); assert.equal(c.has("b"), false); });
test("set existing does not evict", () => { const c = new LRU(2); c.set("a",1).set("b",2).set("b",3); assert.equal(c.has("a"), true); assert.equal(c.map.size, 2); });
test("miss on get", () => { const c = new LRU(1); assert.equal(c.get("x"), undefined); assert.equal(c.has("x"), false); });
test("falsy values", () => { const c = new LRU(2); c.set("z",0).set("y",1); c.get("z"); c.set("x",2); assert.equal(c.get("z"), 0); });
