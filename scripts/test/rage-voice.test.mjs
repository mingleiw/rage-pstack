import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { check, checkSkill, FOOTER, parseOverlay, regions, toneProblems, voice } from "../rage-voice.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const SKILLS = join(ROOT, "pstack", "skills");
const names = new Set(readdirSync(SKILLS));
const calm = (skill) => readFileSync(join(SKILLS, skill, "SKILL.md"), "utf8");
const overlay = (skill) => readFileSync(join(ROOT, "rage", "overlays", `${skill}.md`), "utf8");
const problems = (skill, source) => checkSkill(skill, calm(skill), source, names);

test("the shipped overlays pass", () => {
  assert.deepEqual(check(), []);
});

test("a dropped rule fails", () => {
  const source = overlay("principle-fix-root-causes").replace(/^- fix the PATTERN.*\n/m, "");
  assert.match(problems("principle-fix-root-causes", source).join("\n"), /has 3 rules, the calm source has 4/);
});

test("a renumbered rule fails", () => {
  const source = overlay("unslop").replace(/^13\. /m, "14. ");
  assert.match(problems("unslop", source).join("\n"), /numbers its rules/);
});

test("a dropped link, code span, or skill route fails", () => {
  const link = overlay("principle-explain-the-number").replace("](../benchmark-checklist/SKILL.md)", "]");
  assert.match(problems("principle-explain-the-number", link).join("\n"), /dropped \]\(\.\.\/benchmark-checklist\/SKILL\.md\)/);
  const code = overlay("setup-pstack").replace("`~/.cursor/rules/pstack-models.mdc`", "the rule file");
  assert.match(problems("setup-pstack", code).join("\n"), /dropped `~\/\.cursor\/rules\/pstack-models\.mdc`/);
  const route = overlay("architect").replace("**arena**", "arena");
  assert.match(problems("architect", route).join("\n"), /dropped \*\*arena\*\*/);
});

test("a dropped number fails", () => {
  const source = overlay("benchmark-checklist").replace("questions 4 and 7", "questions 4 and seven");
  assert.match(problems("benchmark-checklist", source).join("\n"), /dropped 7/);
});

test("a stale hash fails, so upstream edits cannot drift past the rage voice", () => {
  const edited = calm("principle-prove-it-works").replace("Verify every output", "Verify each output");
  const found = checkSkill("principle-prove-it-works", edited, overlay("principle-prove-it-works"), names);
  assert.match(found.join("\n"), /re-voice it/);
});

test("an overlay with no yelling fails", () => {
  const source = overlay("show-me-your-work").replace(/ONE/g, "one");
  assert.match(problems("show-me-your-work", source).join("\n"), /never yells/);
});

test("rage aimed at a person fails, rage aimed at the work passes", () => {
  assert.equal(toneProblems("stop patching the damn crash site. fix the FAULT.").length, 0);
  assert.equal(toneProblems("this goddamn flaky check lied again. RERUN IT.").length, 0);
  assert.equal(toneProblems("the reviewer is an idiot").length, 1);
  assert.equal(toneProblems("you dumb agent").length, 1);
  assert.equal(toneProblems("the damn user broke it").length, 1);
  assert.equal(toneProblems("tell them to piss off, shit").length, 1);
});

test("region headers must be well formed and unique", () => {
  assert.throws(() => parseOverlay("stray text\n@@ head 000000000000\nx"), /before the first @@ header/);
  assert.throws(() => parseOverlay("@@ head 000000000000\nx\n@@ head 000000000000\ny"), /appears twice/);
});

test("every rage skill keeps the calm frontmatter, title, and unvoiced sections byte for byte", () => {
  for (const skill of names) {
    const before = regions(calm(skill));
    const after = regions(voice(skill));
    const voiced = new Set(parseOverlay(overlay(skill)).keys());
    const head = (doc) => doc.lines.slice(0, doc.found.get("head").start).join("\n");
    assert.equal(head(after), head(before), `${skill}: frontmatter or title changed`);
    for (const [key, range] of before.found) {
      if (voiced.has(key)) continue;
      const slice = (doc, r) => doc.lines.slice(r.start, r.end).join("\n").trim();
      assert.equal(slice(after, after.found.get(key)), slice(before, range), `${skill}: ${key} changed`);
    }
    assert.ok(voice(skill).includes(FOOTER), `${skill}: footer missing`);
  }
});

// A Windows checkout with core.autocrlf=true hands the checker CRLF files, sometimes mixed with LF.
// Line endings are not content: every region, overlay, and verdict must match the LF original.
const crlf = (text) => text.replace(/\r?\n/g, "\r\n");
const mixed = (text, seed) => {
  let state = seed;
  return text.replace(/\r?\n/g, () => ((state = (state * 1103515245 + 12345) % 2 ** 31) & 1024 ? "\r\n" : "\n"));
};

test("CRLF checkouts pass the voice check like LF ones", () => {
  for (const skill of names) {
    assert.deepEqual(checkSkill(skill, crlf(calm(skill)), crlf(overlay(skill)), names), [], `${skill}: CRLF failed`);
  }
});

test("the voice check passes on a CRLF copy of the repo, glossary included", () => {
  const copy = mkdtempSync(join(tmpdir(), "rage-crlf-"));
  try {
    for (const dir of ["pstack", "rage", "scripts"]) cpSync(join(ROOT, dir), join(copy, dir), { recursive: true });
    const glossary = join(copy, "pstack", "skills", "rageprompt", "glossary");
    const files = [
      ...[...names].map((skill) => join(copy, "pstack", "skills", skill, "SKILL.md")),
      ...[...names].map((skill) => join(copy, "rage", "overlays", `${skill}.md`)),
      ...readdirSync(glossary).map((name) => join(glossary, name)),
    ];
    for (const file of files) writeFileSync(file, crlf(readFileSync(file, "utf8")));
    const run = spawnSync(process.execPath, [join(copy, "scripts", "rage-voice.mjs"), "check"], { encoding: "utf8" });
    assert.equal(run.status, 0, run.stdout);
    assert.match(run.stdout, /61 skills voiced, 0 problems/);
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
});

test("line endings never change regions, overlays, or verdicts (property, 20 seeds per skill)", () => {
  for (const skill of names) {
    const lf = { regions: regions(calm(skill)), overlay: parseOverlay(overlay(skill)) };
    const broken = overlay(skill).replace(/[A-Z]{3,}/g, (word) => word.toLowerCase()).replace(/^- /m, "");
    const want = checkSkill(skill, calm(skill), broken, names);
    for (let seed = 1; seed <= 20; seed++) {
      const ending = (text) => mixed(text, seed * 7919 + skill.length);
      assert.deepEqual(regions(ending(calm(skill))), lf.regions, `${skill} seed ${seed}: regions`);
      assert.deepEqual(parseOverlay(ending(overlay(skill))), lf.overlay, `${skill} seed ${seed}: overlay`);
      assert.deepEqual(checkSkill(skill, ending(calm(skill)), ending(broken), names), want, `${skill} seed ${seed}: verdict`);
    }
  }
});

test("each harness gets its plugin: Cursor a voiced pstack/ with no adapter lines, Claude Code and Codex one tree with both adapters", () => {
  const cursor = join(ROOT, "harness", "rage-pstack-cursor");
  const tree = join(ROOT, "harness", "rage-pstack", "claude-code");
  const json = (path) => JSON.parse(readFileSync(path, "utf8"));
  assert.equal(json(join(cursor, ".cursor-plugin", "plugin.json")).name, "rage-pstack");
  assert.equal(json(join(tree, ".claude-plugin", "plugin.json")).name, "rage-pstack");
  const markets = [json(join(ROOT, ".cursor-plugin", "marketplace.json")), json(join(ROOT, ".claude-plugin", "marketplace.json"))];
  assert.deepEqual(markets.map((m) => m.plugins.find((p) => p.name === "rage-pstack").source.replace(/^\.\//, "")), [
    "harness/rage-pstack-cursor",
    "harness/rage-pstack/claude-code",
  ]);
  for (const skill of names) {
    const shipped = readFileSync(join(cursor, "skills", skill, "SKILL.md"), "utf8");
    assert.equal(shipped, voice(skill), `${skill}: the Cursor tree is not the voiced skill`);
    assert.doesNotMatch(shipped, /once per session before you follow this skill/, `${skill}: the Cursor tree carries an adapter line`);
  }
  for (const adapter of ["claude-code.md", "codex.md"]) readFileSync(join(tree, "docs", "harness", adapter));
  const wrapped = readFileSync(join(tree, "skills", "poteto-mode", "SKILL.md"), "utf8");
  assert.match(wrapped, /In Claude Code, read \[the Claude Code adapter\].*In Codex, read \[the Codex adapter\]\(\.\.\/\.\.\/docs\/harness\/codex\.md\)/);
});

test("the generator fails when the Codex adapter drops a row a skill needs", () => {
  const copy = mkdtempSync(join(tmpdir(), "codex-adapter-"));
  try {
    for (const dir of ["pstack", "scripts"]) cpSync(join(ROOT, dir), join(copy, dir), { recursive: true });
    const path = join(copy, "pstack", "docs", "harness", "codex.md");
    writeFileSync(path, readFileSync(path, "utf8").replaceAll("cloud_base_branch", "base branch"));
    const run = spawnSync(process.execPath, [join(copy, "scripts", "generate-pstack-harness-trees.mjs"), "--check"], { encoding: "utf8" });
    assert.equal(run.status, 1);
    assert.match(run.stdout, /Codex adapter has no row for cloud_base_branch/);
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
});
