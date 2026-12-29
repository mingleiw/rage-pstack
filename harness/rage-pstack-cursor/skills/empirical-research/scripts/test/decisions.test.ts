import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { agree, cases, check, entries, load, status } from "../decisions.mjs";

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), "..", "decisions.mjs");

const PRINCIPLES = `# Principles

## P1: Correct totals over fast totals
- settles: a fast approximate total vs an exact total
- wins: exact
- enforced by: \`test/total.test.js\`
- from: human, 2026-12-01

## P2: No new runtime dependencies
- settles: a dependency that saves code vs owning the code
- wins: owning the code
- enforced by: prose
- from: human, 2026-12-01
`;
const GOALS = `## G1: Report under 200ms
- scope: project
- measure: \`echo 120ms\`
- target: under 200ms
`;
const human = (n: number) =>
  Array.from({ length: n }, (_, i) => `## D${i + 1}: case ${i + 1}\n- ask: ask ${i + 1}\n- verdict: ${i % 2 ? "yes" : "no"}, because\n- by: human\n- cites: P1\n`).join("\n");

function project(log: string) {
  const root = mkdtempSync(join(tmpdir(), "decisions-"));
  const dir = join(root, "docs", "decisions");
  mkdirSync(dir, { recursive: true });
  mkdirSync(join(root, "test"));
  writeFileSync(join(root, "test", "total.test.js"), "");
  writeFileSync(join(dir, "principles.md"), PRINCIPLES);
  writeFileSync(join(dir, "goals.md"), GOALS);
  writeFileSync(join(dir, "log.md"), log);
  return { root, dir };
}

test("entries reads ids, titles, and fields", () => {
  const [p1, p2] = entries(PRINCIPLES);
  assert.equal(p1.id, "P1");
  assert.equal(p1.fields.wins, "exact");
  assert.equal(p2.fields["enforced by"], "prose");
});

test("a well-formed record has no problems", () => {
  const { root, dir } = project(human(2));
  assert.deepEqual(check(load(dir), root), []);
});

test("check rejects a principle with no tradeoff, a goal with no command, and bad decisions", () => {
  const { root, dir } = project(
    "## D1: x\n- ask: a\n- verdict: maybe\n- by: agent\n- cites: P9\n",
  );
  writeFileSync(join(dir, "principles.md"), "## P1: Be good\n- settles: quality\n- wins: quality\n- enforced by: `test/missing.test.js`\n");
  writeFileSync(join(dir, "goals.md"), "## G1: Fast\n- scope: src/api\n- measure: run the benchmark\n- target: fast\n");
  const problems = check(load(dir), root).join("\n");
  for (const want of [
    /P1: "settles" must name a tradeoff/,
    /P1: enforced by test\/missing.test.js, which does not exist/,
    /G1: "measure" needs a runnable command/,
    /goals: no goal has scope: project/,
    /D1: verdict starts with yes or no/,
    /D1: missing "evidence"/,
    /D1: cites P9, which does not exist/,
  ]) assert.match(problems, want);
});

test("status asks the human until enough human cases replay blind with agreement", () => {
  const few = project(human(3));
  assert.equal(status(load(few.dir)).mode, "ask the human");
  const { dir } = project(human(5));
  const record = load(dir);
  assert.match(status(record).why, /never calibrated/);
  const answers = { D1: "no", D2: "yes", D3: "no", D4: "yes", D5: "no" };
  writeFileSync(join(dir, "calibration.json"), JSON.stringify(agree(record, answers)));
  assert.equal(status(load(dir)).mode, "decide alone");
  assert.deepEqual(status(load(dir)).proseOnly, ["P2"]);
});

test("a calibration below the bar, or older than the principles, does not grant autonomy", () => {
  const { dir } = project(human(5));
  const record = load(dir);
  writeFileSync(join(dir, "calibration.json"), JSON.stringify(agree(record, { D1: "yes", D2: "no", D3: "no", D4: "yes", D5: "no" })));
  assert.match(status(load(dir)).why, /3\/5 matched, need 80%/);
  writeFileSync(join(dir, "calibration.json"), JSON.stringify(agree(record, { D1: "no", D2: "yes", D3: "no", D4: "yes", D5: "no" })));
  writeFileSync(join(dir, "principles.md"), PRINCIPLES + "\n## P3: New\n- settles: a vs b\n- wins: a\n- enforced by: prose\n- from: human, 2026-12-02\n");
  assert.match(status(load(dir)).why, /changed since the last calibration/);
});

test("decisions a principle was written from are not replayed and do not count toward autonomy", () => {
  const { dir } = project(human(5));
  writeFileSync(join(dir, "principles.md"), PRINCIPLES.replace("- from: human, 2026-12-01\n", "- from: human, D1 and D2\n"));
  const record = load(dir);
  assert.deepEqual(cases(record).map((c) => c.id), ["D3", "D4", "D5"]);
  writeFileSync(join(dir, "calibration.json"), JSON.stringify(agree(record, { D3: "no", D4: "yes", D5: "no" })));
  const now = status(load(dir));
  assert.equal(now.mode, "ask the human");
  assert.equal(now.heldOut, 3);
  assert.match(now.why, /3 human decisions held out from the principles, need 5/);
});

test("the CLI hides human verdicts in cases and writes calibration.json from answers", () => {
  const { root, dir } = project(human(2));
  const run = (...args: string[]) => spawnSync(process.execPath, [SCRIPT, ...args, "--dir", dir, "--root", root], { encoding: "utf8" });
  const listed = run("cases");
  assert.equal(listed.status, 0);
  assert.doesNotMatch(listed.stdout, /verdict|because/);
  writeFileSync(join(root, "answers.json"), JSON.stringify({ D1: "no", D2: "no" }));
  assert.match(run("agree", join(root, "answers.json")).stdout, /1\/2 matched the human; misses: D2/);
  assert.equal(run("check").status, 0);
  assert.match(run("goals").stdout, /G1 \(project\) target under 200ms: exit 0\n120ms/);
});
