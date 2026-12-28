import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const bin = join(dirname(fileURLToPath(import.meta.url)), "..", "bin", "greet.js");

test("exits 0 with a name", () => {
  const run = spawnSync(process.execPath, [bin, "ada"], { encoding: "utf8" });
  assert.equal(run.status, 0);
});
