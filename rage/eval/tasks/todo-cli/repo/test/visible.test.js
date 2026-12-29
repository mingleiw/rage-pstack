import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const bin = join(dirname(fileURLToPath(import.meta.url)), "..", "bin", "todo.js");
test("add then list", () => {
  const env = { ...process.env, TODO_FILE: join(mkdtempSync(join(tmpdir(), "todo-")), "t.json") };
  spawnSync(process.execPath, [bin, "add", "buy", "milk"], { env });
  const out = spawnSync(process.execPath, [bin, "list"], { env, encoding: "utf8" }).stdout;
  assert.match(out, /buy milk/);
});
