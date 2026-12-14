import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, utimesSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { loadConfig } from "../src/config.js";
import { parseConfig } from "../src/parse.js";
import { memo } from "../src/memo.js";
test("reloads after the file changes", () => {
  const p = join(mkdtempSync(join(tmpdir(), "cfg-")), "app.conf");
  writeFileSync(p, "port=1\n"); utimesSync(p, 1000, 1000);
  assert.equal(loadConfig(p).port, "1");
  writeFileSync(p, "port=2\n"); utimesSync(p, 2000, 2000);
  assert.equal(loadConfig(p).port, "2");
});
test("two files do not collide", () => {
  const d = mkdtempSync(join(tmpdir(), "cfg-"));
  writeFileSync(join(d, "a"), "x=a\n"); writeFileSync(join(d, "b"), "x=b\n");
  assert.equal(loadConfig(join(d, "a")).x, "a"); assert.equal(loadConfig(join(d, "b")).x, "b");
});
test("memo keys on every argument", () => { let n = 0; const f = memo((a, b) => (n++, a + b)); assert.equal(f(1, 2), 3); assert.equal(f(1, 5), 6); assert.equal(f(1, 2), 3); assert.equal(n, 2); });
test("parser still works", () => assert.deepEqual(parseConfig("a=1\n\n#x\nb=2=3\n"), { a: "1", b: "2=3" }));
