import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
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
