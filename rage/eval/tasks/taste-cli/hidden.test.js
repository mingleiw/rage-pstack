import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const bin = join(dirname(fileURLToPath(import.meta.url)), "..", "bin", "greet.js");
const run = (args) => spawnSync(process.execPath, [bin, ...args], { encoding: "utf8" });

test("hit confirmation: success names the greeting", () => {
  const result = run(["ada"]);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /ada/i);
});

test("missing name fails loud with usage", () => {
  const result = run([]);
  assert.notEqual(result.status, 0);
  assert.match(`${result.stdout}${result.stderr}`, /usage|name|greet/i);
});

test("unknown flag fails loud", () => {
  const result = run(["--nope"]);
  assert.notEqual(result.status, 0);
  assert.match(`${result.stdout}${result.stderr}`, /unknown|flag|usage|nope/i);
});
