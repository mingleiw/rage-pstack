import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { appendFileSync, cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const walk = (dir) => readdirSync(dir).flatMap((name) => (statSync(join(dir, name)).isDirectory() ? walk(join(dir, name)) : [join(dir, name)]));
const checks = [["rage-voice.mjs", "build", "--check"], ["generate-pstack-harness-trees.mjs", "--check"]];
const run = (copy, [script, ...args]) => spawnSync(process.execPath, [join(copy, "scripts", script), ...args], { encoding: "utf8" });

// What a Windows checkout with core.autocrlf=true hands the generators: text (no NUL byte) in CRLF.
function crlfCopy(dirs, pick) {
  const copy = mkdtempSync(join(tmpdir(), "harness-crlf-"));
  for (const dir of ["pstack", "rage", "harness", "scripts"]) cpSync(join(ROOT, dir), join(copy, dir), { recursive: true });
  for (const path of dirs.flatMap((dir) => walk(join(copy, dir)))) {
    const bytes = readFileSync(path);
    if (!bytes.includes(0) && pick(path)) writeFileSync(path, bytes.toString("utf8").replace(/\r?\n/g, "\r\n"));
  }
  return copy;
}

for (const [name, dirs, pick] of [
  ["CRLF sources", ["pstack", "rage"], (path) => path.endsWith(".md")],
  ["CRLF sources and committed trees", ["pstack", "rage", "harness"], () => true],
]) {
  test(`${name} pass both harness checks, and a real edit still fails them`, () => {
    const copy = crlfCopy(dirs, pick);
    try {
      for (const command of checks) {
        const result = run(copy, command);
        assert.equal(result.status, 0, `${command[0]}: ${result.stdout}${result.stderr}`);
        assert.match(result.stdout, /is up to date\./);
      }
      appendFileSync(join(copy, "pstack", "skills", "tdd", "SKILL.md"), "drift\r\n");
      for (const command of checks) assert.equal(run(copy, command).status, 1, `${command[0]} missed a content change`);
    } finally {
      rmSync(copy, { recursive: true, force: true });
    }
  });
}

for (const [name, pick] of [["an LF", () => false], ["a CRLF", () => true]]) {
  test(`a build from ${name} checkout writes the committed LF trees byte for byte, images included`, () => {
    const copy = crlfCopy(["pstack", "rage", "harness"], pick);
    try {
      rmSync(join(copy, "harness"), { recursive: true, force: true });
      for (const [script, ...args] of checks) assert.equal(run(copy, [script, ...args.filter((arg) => arg !== "--check")]).status, 0);
      const tree = (root) => walk(join(root, "harness")).map((path) => [path.slice(root.length), readFileSync(path).toString("base64")]);
      assert.deepEqual(new Map(tree(copy)), new Map(tree(ROOT)));
    } finally {
      rmSync(copy, { recursive: true, force: true });
    }
  });
}
