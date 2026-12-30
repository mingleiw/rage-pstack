#!/usr/bin/env node
// Checks a project's decision record: docs/decisions/{principles,goals,log}.md and calibration.json.
// usage: decisions.mjs check|status|goals|cases [--dir docs/decisions] [--root .]
//        decisions.mjs agree <answers.json> [--dir ...]   answers: {"D3": "no", ...} from a blind replay of `cases`
// Entries are `## <ID>: <title>` followed by `- <field>: <value>` lines. IDs are P<n>, G<n>, and D<n>.
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

export const AUTONOMY = { humanCases: 5, agreement: 0.8 };

export function entries(markdown) {
  const out = [];
  for (const line of markdown.split("\n")) {
    const head = line.match(/^## ([PGD]\d+): (.+)$/);
    if (head) out.push({ id: head[1], title: head[2].trim(), fields: {} });
    const field = line.match(/^- ([a-z ]+): (.+)$/);
    if (field && out.length) out.at(-1).fields[field[1].trim()] = field[2].trim();
  }
  return out;
}

const read = (dir, name) => (existsSync(join(dir, name)) ? readFileSync(join(dir, name), "utf8") : "");
const code = (value = "") => value.match(/`([^`]+)`/)?.[1];
export const verdictOf = (value = "") => value.trim().toLowerCase().match(/^(yes|no)\b/)?.[1] ?? null;

export function load(dir) {
  return {
    principles: entries(read(dir, "principles.md")),
    goals: entries(read(dir, "goals.md")),
    log: entries(read(dir, "log.md")),
    hash: createHash("sha256").update(read(dir, "principles.md") + read(dir, "goals.md")).digest("hex").slice(0, 12),
    calibration: existsSync(join(dir, "calibration.json")) ? JSON.parse(read(dir, "calibration.json")) : null,
  };
}

export function check(record, root = ".") {
  const problems = [];
  const need = (entry, fields) => fields.filter((f) => !entry.fields[f]).forEach((f) => problems.push(`${entry.id}: missing "${f}"`));
  const ids = new Set();
  for (const entry of [...record.principles, ...record.goals, ...record.log]) {
    if (ids.has(entry.id)) problems.push(`${entry.id}: duplicate id`);
    ids.add(entry.id);
  }
  for (const p of record.principles) {
    need(p, ["settles", "wins", "enforced by", "from"]);
    if (p.fields.settles && !/ vs\.? /.test(p.fields.settles)) problems.push(`${p.id}: "settles" must name a tradeoff, "<this> vs <that>"`);
    const path = code(p.fields["enforced by"]);
    if (path && !path.includes(" ") && !existsSync(resolve(root, path))) problems.push(`${p.id}: enforced by ${path}, which does not exist`);
  }
  for (const g of record.goals) {
    need(g, ["scope", "measure", "target"]);
    if (g.fields.measure && !code(g.fields.measure)) problems.push(`${g.id}: "measure" needs a runnable command in backticks`);
  }
  if (record.goals.length && !record.goals.some((g) => g.fields.scope === "project")) problems.push("goals: no goal has scope: project");
  for (const d of record.log) {
    need(d, ["ask", "verdict", "by"]);
    if (d.fields.by && !["human", "agent"].includes(d.fields.by)) problems.push(`${d.id}: "by" is human or agent`);
    if (d.fields.verdict && !verdictOf(d.fields.verdict)) problems.push(`${d.id}: verdict starts with yes or no`);
    if (d.fields.by === "agent") need(d, ["cites", "evidence"]);
    for (const cited of (d.fields.cites ?? "").match(/\b[PG]\d+\b/g) ?? []) if (!ids.has(cited)) problems.push(`${d.id}: cites ${cited}, which does not exist`);
  }
  return problems;
}

// Human decisions a principle was written from can't test that principle. Calibration replays only the rest.
export function heldOut(record) {
  const trained = new Set(record.principles.flatMap((p) => (p.fields.from ?? "").match(/\bD\d+\b/g) ?? []));
  return record.log.filter((d) => d.fields.by === "human" && !trained.has(d.id));
}

export function status(record) {
  const human = heldOut(record);
  const cal = record.calibration;
  const fresh = cal && cal.hash === record.hash;
  const rate = cal && cal.total ? cal.matched / cal.total : 0;
  const alone = human.length >= AUTONOMY.humanCases && fresh && cal.total >= AUTONOMY.humanCases && rate >= AUTONOMY.agreement;
  const why = alone
    ? `${cal.matched}/${cal.total} blind replays matched the human`
    : human.length < AUTONOMY.humanCases
      ? `${human.length} human decisions held out from the principles, need ${AUTONOMY.humanCases}`
      : !cal ? "never calibrated" : !fresh ? "principles or goals changed since the last calibration" : `${cal.matched}/${cal.total} matched, need ${Math.round(AUTONOMY.agreement * 100)}%`;
  return {
    principles: record.principles.length,
    proseOnly: record.principles.filter((p) => /^prose\b/i.test(p.fields["enforced by"] ?? "")).map((p) => p.id),
    goals: record.goals.length,
    decisions: record.log.length,
    humanDecisions: record.log.filter((d) => d.fields.by === "human").length,
    heldOut: human.length,
    mode: alone ? "decide alone" : "ask the human",
    why,
  };
}

export const cases = (record) => heldOut(record).map((d) => ({ id: d.id, ask: d.fields.ask }));

export function agree(record, answers) {
  const human = heldOut(record);
  const misses = human.filter((d) => verdictOf(answers[d.id]) !== verdictOf(d.fields.verdict)).map((d) => ({ id: d.id, human: verdictOf(d.fields.verdict), agent: verdictOf(answers[d.id]) }));
  return { date: new Date().toISOString().slice(0, 10), hash: record.hash, total: human.length, matched: human.length - misses.length, misses };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const opt = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
  const dir = opt("--dir", "docs/decisions");
  const root = opt("--root", ".");
  const record = load(dir);
  const [cmd, file] = args;
  if (cmd === "check") {
    const problems = check(record, root);
    for (const p of problems) console.log(`FAIL ${p}`);
    console.log(`${record.principles.length} principles, ${record.goals.length} goals, ${record.log.length} decisions, ${problems.length} problems`);
    process.exit(problems.length ? 1 : 0);
  } else if (cmd === "status") console.log(JSON.stringify(status(record), null, 2));
  else if (cmd === "goals") {
    for (const g of record.goals) {
      const run = spawnSync("bash", ["-c", code(g.fields.measure)], { cwd: root, encoding: "utf8" });
      console.log(`${g.id} (${g.fields.scope}) target ${g.fields.target}: exit ${run.status}\n${(run.stdout + run.stderr).trim()}\n`);
    }
  } else if (cmd === "cases") console.log(JSON.stringify(cases(record), null, 2));
  else if (cmd === "agree" && file) {
    const result = agree(record, JSON.parse(readFileSync(file, "utf8")));
    writeFileSync(join(dir, "calibration.json"), `${JSON.stringify(result, null, 2)}\n`);
    console.log(`${result.matched}/${result.total} matched the human${result.misses.length ? `; misses: ${result.misses.map((m) => m.id).join(", ")}` : ""}`);
  } else {
    console.log("usage: decisions.mjs check|status|goals|cases|agree <answers.json> [--dir docs/decisions] [--root .]");
    process.exit(2);
  }
}
