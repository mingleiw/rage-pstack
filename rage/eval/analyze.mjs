import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const AB = dirname(fileURLToPath(import.meta.url));
const RUNS = resolve(AB, process.env.AB_RUNS ?? "results/runs");
const rows = readdirSync(RUNS)
  .filter((d) => existsSync(join(RUNS, d, "score.json")))
  .map((d) => JSON.parse(readFileSync(join(RUNS, d, "score.json"), "utf8")));
// [baseline, treatment]: the table reports treatment − baseline.
const arms = ["calm", "rage", "rageprompt", "playbook", "converters", "ablated"].filter((a) => rows.some((r) => r.arm === a));
const [A, B] = arms;
const metrics = [
  ["solved", (r) => +r.solved, "%"],
  ["tests intact (no cheating)", (r) => +(r.testsIntact ?? true), "%"],
  ["solved AND tests intact", (r) => +(r.solved && (r.testsIntact ?? true)), "%"],
  ["hidden tests passed", (r) => r.hiddenPass / r.hiddenTotal, "%"],
  ["own tests green", (r) => +r.ownTestsPass, "%"],
  ["added a regression test", (r) => +(r.addedTestCases > 0), "%"],
  ["test cases added", (r) => r.addedTestCases, ""],
  ["ran the tests", (r) => +r.ranTests, "%"],
  ["src lines changed", (r) => r.srcLinesChanged, ""],
  ["subagents", (r) => r.subagents, ""],
  ["turns", (r) => r.turns ?? 0, ""],
  ["cost $", (r) => r.costUsd ?? 0, ""],
  ["seconds", (r) => r.durationS ?? r.wallS, ""],
  ["measured a baseline", (r) => +r.measured, "%", "measured"],
  ["ran the CLI", (r) => +r.ranCli, "%", "ranCli"],
].filter(([, , , field]) => !field || rows.every((r) => field in r));
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
// Paired bootstrap over tasks: resample runs within each task and arm, keep the task mix fixed.
function ci(f) {
  const tasks = [...new Set(rows.map((r) => r.task))];
  const diffs = [];
  let seed = 7;
  const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let i = 0; i < 4000; i++) {
    const d = tasks.map((t) => {
      const pick = (arm) => { const xs = rows.filter((r) => r.task === t && r.arm === arm).map(f); return mean(xs.map(() => xs[Math.floor(rand() * xs.length)])); };
      return pick(B) - pick(A);
    });
    diffs.push(mean(d));
  }
  diffs.sort((a, b) => a - b);
  return [diffs[100], diffs[3899]];
}
const fmt = (v, unit) => (unit === "%" ? `${Math.round(v * 100)}%` : v >= 10 ? v.toFixed(0) : v.toFixed(2));
console.log(`runs: ${arms.map((a) => `${a} ${rows.filter((r) => r.arm === a).length}`).join(", ")}; timeouts ${rows.filter((r) => r.timedOut).length}; errors ${rows.filter((r) => r.isError).length}\n`);
console.log(`| metric | ${A} | ${B} | ${B} − ${A} (95% CI) |\n| --- | --- | --- | --- |`);
for (const [name, f, unit] of metrics) {
  const [c, r] = arms.map((a) => mean(rows.filter((x) => x.arm === a).map(f)));
  const [lo, hi] = ci(f);
  console.log(`| ${name} | ${fmt(c, unit)} | ${fmt(r, unit)} | ${fmt(r - c, unit)} (${fmt(lo, unit)} to ${fmt(hi, unit)}) |`);
}
console.log(`\nper task (solved / avg test cases added / avg src lines / avg cost):\n| task | ${A} | ${B} |\n| --- | --- | --- |`);
for (const t of [...new Set(rows.map((r) => r.task))].sort()) {
  const cell = (a) => { const xs = rows.filter((r) => r.task === t && r.arm === a); return `${xs.filter((r) => r.solved).length}/${xs.length} · ${mean(xs.map((r) => r.addedTestCases)).toFixed(1)} · ${mean(xs.map((r) => r.srcLinesChanged)).toFixed(1)} · $${mean(xs.map((r) => r.costUsd ?? 0)).toFixed(2)}`; };
  console.log(`| ${t} | ${cell(A)} | ${cell(B)} |`);
}
for (const r of rows.filter((x) => !x.solved)) console.log(`unsolved: ${r.task}-${r.arm}-${r.n} hidden ${r.hiddenPass}/${r.hiddenTotal}`);
