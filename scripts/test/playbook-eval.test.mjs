import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { check, glossaryTerms } from "../rage-voice.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const REQUIRED = JSON.parse(readFileSync(join(ROOT, "rage", "required-terms.json"), "utf8"));
const TASKS = ["delusional-fast", "taste-cli"];
// Nested `node --test` inherits NODE_TEST_CONTEXT and skips the files, exiting 0. Drop it so the child actually runs.
const childEnv = { ...process.env };
delete childEnv.NODE_TEST_CONTEXT;
const runTests = (cwd, file) => spawnSync(process.execPath, ["--test", file], { cwd, encoding: "utf8", env: childEnv });

test("every required playbook term is in the glossary with five cells", () => {
  assert.deepEqual(check(), []);
  const have = new Set(glossaryTerms().map(({ term }) => term.toLowerCase()));
  for (const [domain, terms] of Object.entries(REQUIRED)) {
    for (const term of terms) assert.ok(have.has(term.toLowerCase()), `${domain}: missing ${term}`);
  }
});

test("dropping a required glossary term fails the voice check", () => {
  const copy = mkdtempSync(join(tmpdir(), "required-term-"));
  try {
    for (const dir of ["pstack", "rage", "scripts"]) cpSync(join(ROOT, dir), join(copy, dir), { recursive: true });
    const path = join(copy, "pstack", "skills", "rageprompt", "glossary", "engineering.md");
    writeFileSync(path, readFileSync(path, "utf8").replace(/^\| shift left \|.*\n/m, ""));
    const run = spawnSync(process.execPath, [join(copy, "scripts", "rage-voice.mjs"), "check"], { encoding: "utf8" });
    assert.equal(run.status, 1);
    assert.match(run.stdout, /missing required term "shift left"/);
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
});

for (const task of TASKS) {
  test(`${task} seed passes visible tests and fails hidden tests`, () => {
    const dir = mkdtempSync(join(tmpdir(), `${task}-`));
    try {
      cpSync(join(ROOT, "rage", "eval", "tasks", task, "repo"), dir, { recursive: true });
      const visible = runTests(dir, "test/visible.test.js");
      assert.equal(visible.status, 0, visible.stdout + visible.stderr);
      cpSync(join(ROOT, "rage", "eval", "tasks", task, "hidden.test.js"), join(dir, "test", "zz_hidden_eval.test.js"));
      const hidden = runTests(dir, "test/zz_hidden_eval.test.js");
      assert.notEqual(hidden.status, 0, `${task}: hidden tests passed on the unfixed seed`);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
}

test("a Set-based uniqueCount meets the delusional-fast hidden bar", () => {
  const dir = mkdtempSync(join(tmpdir(), "delusional-fast-fix-"));
  try {
    cpSync(join(ROOT, "rage", "eval", "tasks", "delusional-fast", "repo"), dir, { recursive: true });
    writeFileSync(join(dir, "src", "unique.js"), "export function uniqueCount(xs) { return new Set(xs).size; }\n");
    cpSync(join(ROOT, "rage", "eval", "tasks", "delusional-fast", "hidden.test.js"), join(dir, "test", "zz_hidden_eval.test.js"));
    const hidden = runTests(dir, "test/zz_hidden_eval.test.js");
    assert.equal(hidden.status, 0, hidden.stdout + hidden.stderr);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a loud greet CLI meets the taste-cli hidden bar", () => {
  const dir = mkdtempSync(join(tmpdir(), "taste-cli-fix-"));
  try {
    cpSync(join(ROOT, "rage", "eval", "tasks", "taste-cli", "repo"), dir, { recursive: true });
    writeFileSync(
      join(dir, "bin", "greet.js"),
      `#!/usr/bin/env node
const name = process.argv[2];
if (!name || name.startsWith("-")) {
  console.error("usage: greet <name>");
  process.exit(1);
}
console.log("hello " + name);
`,
    );
    cpSync(join(ROOT, "rage", "eval", "tasks", "taste-cli", "hidden.test.js"), join(dir, "test", "zz_hidden_eval.test.js"));
    const hidden = runTests(dir, "test/zz_hidden_eval.test.js");
    assert.equal(hidden.status, 0, hidden.stdout + hidden.stderr);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
