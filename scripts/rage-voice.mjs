#!/usr/bin/env node

// rage-pstack: one source of truth for the rules (pstack/skills), two voices on top.
//
//   node scripts/rage-voice.mjs check            overlays cover every skill, track their source, keep every rule and token, stay on target
//   node scripts/rage-voice.mjs scaffold <skill> print the calm regions of a skill with the hashes an overlay must carry
//   node scripts/rage-voice.mjs build [--check]  render harness/rage-pstack from pstack/ plus rage/overlays (with --check, fail on drift)
//
// An overlay is rage/overlays/<skill>.md. Each region starts with a header line:
//   @@ head <hash>                  the text between the skill's title (or frontmatter) and its first `##` heading
//   @@ section <Heading> <hash>     the body of `## <Heading>`
// <hash> is the first 12 hex characters of sha256 over the trimmed calm text of that region.

import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { chmodSync, cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PSTACK = join(ROOT, "pstack");
const SKILLS = join(PSTACK, "skills");
const RAGE = join(ROOT, "rage");
const OVERLAYS = join(RAGE, "overlays");
const GLOSSARY = join(SKILLS, "rageprompt", "glossary");
const REQUIRED_TERMS = join(RAGE, "required-terms.json");
const OUT = join(ROOT, "harness", "rage-pstack");
// Cursor installs a plugin folder as it is, with no adapter lines, so it gets the voiced copy of pstack/ itself.
const CURSOR_OUT = join(ROOT, "harness", "rage-pstack-cursor");

export const FOOTER =
  "_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. " +
  "replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. " +
  "the steps below are pstack's, unchanged._";

// Words that insult a person's intelligence or worth. The voice yells at behavior, never at identity.
const INSULT = /\b(idiot\w*|stupid\w*|moron\w*|dumb\w*|imbecil\w*|retard\w*|loser\w*|worthless|pathetic|incompetent|clown\w*|cretin\w*|dimwit\w*|halfwit\w*)\b/i;
const PROFANE = /\b(fuck\w*|shit\w*|damn\w*|goddamn\w*|hell|crap\w*|ass|bullshit|wtf|bloody)\b/i;
const PERSON = /\b(users?|operators?|humans?|people|person|reviewers?|authors?|maintainers?|colleagues?|engineers?|developers?|team(mates)?|customers?|they|them|he|she|his|her)\b/i;
const YELL = /\b[A-Z][A-Z'.]{2,}\b/;

// Text arrives with LF or CRLF endings (a Windows checkout with core.autocrlf=true). Every parser splits through here.
const splitLines = (text) => text.split(/\r?\n/);
export const sha = (text) => createHash("sha256").update(text.trim()).digest("hex").slice(0, 12);
const skills = () => readdirSync(SKILLS).filter((name) => existsSync(join(SKILLS, name, "SKILL.md"))).sort();

// Line ranges of the regions an overlay may replace. Fenced code never starts or ends a region.
export function regions(markdown) {
  const lines = splitLines(markdown);
  let start = 0;
  if (lines[0] === "---") start = lines.indexOf("---", 1) + 1;
  let fenced = false;
  const headings = [];
  for (let i = start; i < lines.length; i++) {
    if (/^\s*(```|~~~)/.test(lines[i])) fenced = !fenced;
    if (!fenced && /^#{1,2} /.test(lines[i])) headings.push(i);
  }
  const title = headings.find((i) => /^# /.test(lines[i]));
  const sections = headings.filter((i) => /^## /.test(lines[i]));
  const headStart = (title ?? start - 1) + 1;
  const headEnd = sections.find((i) => i > headStart) ?? lines.length;
  const found = new Map([["head", { start: headStart, end: headEnd }]]);
  sections.forEach((line, n) => {
    found.set(`section ${lines[line].slice(3).trim()}`, { start: line + 1, end: sections[n + 1] ?? lines.length });
  });
  return { lines, found };
}

const text = ({ lines }, { start, end }) => lines.slice(start, end).join("\n").trim();

export function parseOverlay(source) {
  const parsed = new Map();
  let current;
  for (const line of splitLines(source)) {
    const header = line.match(/^@@ (head|section (.+)) ([0-9a-f]{12})\s*$/);
    if (header) {
      current = header[1];
      if (parsed.has(current)) throw new Error(`region ${current} appears twice`);
      parsed.set(current, { hash: header[3], body: [] });
    } else if (current) parsed.get(current).body.push(line);
    else if (line.trim() && !/^<!--.*-->$/.test(line.trim())) throw new Error(`text before the first @@ header: ${line}`);
  }
  for (const region of parsed.values()) region.body = region.body.join("\n").trim();
  return parsed;
}

// Every list item and table row is one rule. Numbered rules keep their numbers.
function rules(region) {
  const items = splitLines(region).filter((line) => /^\s*([-*] |\d+\. )/.test(line));
  const rows = splitLines(region).filter((line) => /^\|/.test(line) && !/^\|[\s:|-]+\|\s*$/.test(line));
  const numbers = items.map((line) => line.match(/^\s*(\d+)\. /)?.[1]).filter(Boolean);
  return { count: items.length + rows.length, numbers: numbers.join(",") };
}

function tokens(region, names) {
  const found = new Set();
  for (const [token] of region.matchAll(/`[^`\n]+`/g)) found.add(token);
  for (const [, href] of region.matchAll(/\]\(([^)\s]+)\)/g)) found.add(`](${href})`);
  for (const [, name] of region.matchAll(/\*\*([a-z0-9-]+)\*\*/g)) if (names.has(name) || names.has(`principle-${name}`)) found.add(`**${name}**`);
  const prose = region.replace(/`[^`\n]+`/g, " ").replace(/\]\([^)\s]+\)/g, " ").replace(/^\s*\d+\. /gm, " ");
  for (const [, name] of prose.matchAll(/(?<=^|[\s(])\/([a-z][a-z0-9-]*)(?![\w/])/gm)) found.add(`/${name}`);
  for (const [number] of prose.matchAll(/(?<![\w.-])\d+(?:\.\d+)?(?![\w-])/g)) found.add(number);
  return found;
}

// Lines that break the "rage targets the agent and the bugs" rule.
export function toneProblems(body) {
  const problems = [];
  for (const line of splitLines(body)) {
    if (INSULT.test(line)) problems.push(`insult "${line.match(INSULT)[0]}": ${line.trim()}`);
    else if (PROFANE.test(line) && PERSON.test(line)) {
      problems.push(`profanity next to a person ("${line.match(PERSON)[0]}"): ${line.trim()}`);
    }
  }
  return problems;
}

export function glossaryTerms() {
  const files = existsSync(GLOSSARY) ? readdirSync(GLOSSARY).filter((name) => name.endsWith(".md") && name !== "README.md") : [];
  const terms = [];
  for (const name of files) {
    const rows = splitLines(readFileSync(join(GLOSSARY, name), "utf8")).filter((line) => /^\|/.test(line));
    for (const row of rows.slice(2)) {
      const term = row.split("|").slice(1, -1)[0]?.trim();
      if (term) terms.push({ file: name, term });
    }
  }
  return terms;
}

function checkGlossary() {
  const problems = [];
  const files = existsSync(GLOSSARY) ? readdirSync(GLOSSARY).filter((name) => name.endsWith(".md") && name !== "README.md") : [];
  if (files.length === 0) problems.push("pstack/skills/rageprompt/glossary has no domain files");
  const across = new Map();
  for (const name of files) {
    const body = readFileSync(join(GLOSSARY, name), "utf8");
    const rows = splitLines(body).filter((line) => /^\|/.test(line));
    const header = rows[0]?.split("|").slice(1, -1).map((cell) => cell.trim().toLowerCase());
    if (header?.join(",") !== "term,yell,ask,obliges,evidence") {
      problems.push(`glossary/${name}: the first table header must be | term | yell | ask | obliges | evidence |`);
      continue;
    }
    const seen = new Set();
    for (const row of rows.slice(2)) {
      const cells = row.split("|").slice(1, -1).map((cell) => cell.trim());
      if (cells.length !== 5 || cells.some((cell) => !cell)) problems.push(`glossary/${name}: row needs 5 non-empty cells: ${row}`);
      const term = cells[0]?.toLowerCase();
      if (seen.has(term)) problems.push(`glossary/${name}: duplicate term ${cells[0]}`);
      seen.add(term);
      if (term) {
        if (across.has(term)) problems.push(`glossary: duplicate term ${cells[0]} in ${across.get(term)} and ${name}`);
        else across.set(term, name);
      }
    }
    if (seen.size === 0) problems.push(`glossary/${name}: no terms`);
    for (const problem of toneProblems(body)) problems.push(`glossary/${name}: ${problem}`);
  }
  if (existsSync(REQUIRED_TERMS)) {
    const required = JSON.parse(readFileSync(REQUIRED_TERMS, "utf8"));
    for (const [domain, list] of Object.entries(required)) {
      if (!Array.isArray(list) || list.length === 0) problems.push(`rage/required-terms.json: ${domain} has no terms`);
      for (const term of list ?? []) {
        if (!across.has(String(term).toLowerCase())) problems.push(`glossary is missing required term "${term}" from rage/required-terms.json (${domain})`);
      }
    }
  } else problems.push("rage/required-terms.json is missing");
  return problems;
}

// Problems with one overlay against its calm SKILL.md. `names` is the set of skill names, for routing tokens.
export function checkSkill(skill, calmMarkdown, overlaySource, names) {
  const where = `rage/overlays/${skill}.md`;
  const problems = [];
  let overlay;
  try {
    overlay = parseOverlay(overlaySource);
  } catch (error) {
    return [`${where}: ${error.message}`];
  }
  if (!overlay.has("head")) problems.push(`${where} has no @@ head region`);
  const calm = regions(calmMarkdown);
  let yelled = false;
  for (const [key, { hash, body }] of overlay) {
    const range = calm.found.get(key);
    if (!range) {
      problems.push(`${where}: pstack/skills/${skill}/SKILL.md has no region "${key}"`);
      continue;
    }
    const source = text(calm, range);
    if (sha(source) !== hash) {
      problems.push(`${where}: "${key}" voices calm text ${hash}, but the source is now ${sha(source)}. re-voice it, then update the hash`);
    }
    if (!body) problems.push(`${where}: "${key}" is empty`);
    const [want, have] = [rules(source), rules(body)];
    if (want.count !== have.count) problems.push(`${where}: "${key}" has ${have.count} rules, the calm source has ${want.count}`);
    if (want.numbers !== have.numbers) problems.push(`${where}: "${key}" numbers its rules ${have.numbers || "(none)"}, the calm source ${want.numbers}`);
    const kept = tokens(body, names);
    for (const token of tokens(source, names)) if (!kept.has(token)) problems.push(`${where}: "${key}" dropped ${token}`);
    for (const problem of toneProblems(body)) problems.push(`${where}: ${problem}`);
    yelled ||= YELL.test(body.replace(/`[^`\n]+`/g, "").replace(/\]\([^)]*\)/g, ""));
  }
  if (!yelled) problems.push(`${where} never yells. put the must-not-skip word in CAPS`);
  return problems;
}

export function check() {
  const problems = [];
  const names = new Set(skills());
  const overlays = existsSync(OVERLAYS) ? readdirSync(OVERLAYS).filter((name) => name.endsWith(".md")) : [];
  for (const file of overlays) {
    if (!names.has(file.slice(0, -3))) problems.push(`rage/overlays/${file} has no skill pstack/skills/${file.slice(0, -3)}`);
  }
  for (const skill of names) {
    const path = join(OVERLAYS, `${skill}.md`);
    if (!existsSync(path)) {
      problems.push(`rage/overlays/${skill}.md is missing. run: node scripts/rage-voice.mjs scaffold ${skill}`);
      continue;
    }
    problems.push(...checkSkill(skill, readFileSync(join(SKILLS, skill, "SKILL.md"), "utf8"), readFileSync(path, "utf8"), names));
  }
  problems.push(...checkGlossary());
  return problems;
}

// The rage SKILL.md: the calm file with each voiced region swapped, and the footer after the head.
export function voice(skill) {
  const calm = regions(readFileSync(join(SKILLS, skill, "SKILL.md"), "utf8"));
  const overlay = parseOverlay(readFileSync(join(OVERLAYS, `${skill}.md`), "utf8"));
  const swaps = [...overlay].map(([key, { body }]) => ({ ...calm.found.get(key), body: key === "head" ? `${body}\n\n${FOOTER}` : body }));
  const lines = [...calm.lines];
  for (const { start, end, body } of swaps.sort((a, b) => b.start - a.start)) {
    const tail = end < lines.length ? [""] : [];
    lines.splice(start, end - start, "", ...splitLines(body), ...tail);
  }
  return lines.join("\n").replace(/\n*$/, "\n");
}

function files(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { recursive: true })
    .map((name) => join(dir, name))
    .filter((path) => statSync(path).isFile() && !/(^|\/)(node_modules|\.DS_Store)(\/|$)/.test(relative(dir, path)));
}

// The same normalization the harness generator applies: a CRLF checkout must write the committed LF bytes.
function bytes(path) {
  const raw = readFileSync(path);
  if (raw.includes(0) || !raw.includes("\r\n")) return raw;
  return Buffer.from(raw.toString("latin1").replace(/\r\n/g, "\n"), "latin1");
}

// Writes `from` to `to`, or with checkOnly reports the files that differ. Returns true when `to` matches.
function syncTree(from, to, checkOnly) {
  const name = relative(ROOT, to);
  if (!checkOnly) {
    rmSync(to, { recursive: true, force: true });
    for (const path of files(from)) {
      const target = join(to, relative(from, path));
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, bytes(path));
      chmodSync(target, statSync(path).mode & 0o111 ? 0o755 : 0o644);
    }
    console.log(`${name}: ${files(to).length} files`);
    return true;
  }
  const want = new Map(files(from).map((path) => [relative(from, path), path]));
  const have = new Map(files(to).map((path) => [relative(to, path), path]));
  const drifted = [...new Set([...want.keys(), ...have.keys()])].sort().filter((path) => {
    const [a, b] = [want.get(path), have.get(path)];
    return !a || !b || !bytes(a).equals(bytes(b)) || Boolean(statSync(a).mode & 0o111) !== Boolean(statSync(b).mode & 0o111);
  });
  for (const path of drifted.slice(0, 20)) console.log(`${name}/${path}`);
  console.log(drifted.length ? `${name} is out of date. Run \`node scripts/rage-voice.mjs build\` and commit the result.` : `${name} is up to date.`);
  return drifted.length === 0;
}

function build(checkOnly) {
  const problems = check();
  for (const problem of problems) console.log(`FAIL ${problem}`);
  if (problems.length > 0) process.exit(1);
  const work = mkdtempSync(join(tmpdir(), "rage-pstack-"));
  try {
    const source = join(work, "pstack");
    cpSync(PSTACK, source, { recursive: true });
    for (const skill of skills()) writeFileSync(join(source, "skills", skill, "SKILL.md"), voice(skill));
    cpSync(join(RAGE, "README.md"), join(source, "README.md"));
    const manifest = JSON.parse(readFileSync(join(PSTACK, "plugin.json"), "utf8"));
    const rage = JSON.parse(readFileSync(join(RAGE, "plugin.json"), "utf8"));
    writeFileSync(join(source, "plugin.json"), `${JSON.stringify({ ...manifest, ...rage, version: manifest.version }, null, 2)}\n`);
    const cursorManifest = JSON.parse(readFileSync(join(PSTACK, ".cursor-plugin", "plugin.json"), "utf8"));
    const merged = { ...cursorManifest, ...rage, version: cursorManifest.version, displayName: rage.name };
    writeFileSync(join(source, ".cursor-plugin", "plugin.json"), `${JSON.stringify(merged, null, 2)}\n`);
    const cursorOk = syncTree(source, CURSOR_OUT, checkOnly);
    const run = spawnSync(process.execPath, [join(ROOT, "scripts", "generate-pstack-harness-trees.mjs"), ...(checkOnly ? ["--check"] : [])], {
      stdio: "inherit",
      env: {
        ...process.env,
        PSTACK_SOURCE: source,
        PSTACK_OUT: OUT,
        PSTACK_TREE_NAME: "rage-pstack",
        PSTACK_COMMAND: "node scripts/rage-voice.mjs build",
      },
    });
    process.exitCode = run.status || (cursorOk ? 0 : 1);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

function scaffold(skill) {
  if (!skill || !existsSync(join(SKILLS, skill, "SKILL.md"))) {
    console.error(`usage: node scripts/rage-voice.mjs scaffold <skill>. known skills: ${skills().join(", ")}`);
    process.exit(2);
  }
  const calm = regions(readFileSync(join(SKILLS, skill, "SKILL.md"), "utf8"));
  for (const [key, range] of calm.found) {
    const source = text(calm, range);
    console.log(`@@ ${key} ${sha(source)}\n${source}\n`);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [command, arg] = process.argv.slice(2);
  if (command === "check") {
    const problems = check();
    for (const problem of problems) console.log(`FAIL ${problem}`);
    console.log(problems.length ? `${problems.length} problems` : `rage voice: ${skills().length} skills voiced, 0 problems`);
    process.exit(problems.length ? 1 : 0);
  } else if (command === "scaffold") scaffold(arg);
  else if (command === "build") build(process.argv.includes("--check"));
  else {
    console.error("usage: node scripts/rage-voice.mjs check | scaffold <skill> | build [--check]");
    process.exit(2);
  }
}
