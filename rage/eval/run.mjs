#!/usr/bin/env node
// A/B: calm pstack vs rage-pstack on the same seeded-bug tasks.
// usage: [AB_SET=easy|hard|pressure|playbook|ablation|all] [AB_ARMS=playbook|ablation] [AB_ARM=<one arm>] [AB_MODEL=haiku] [AB_RUNS=results/<name>] node rage/eval/run.mjs <runsPerArm> <concurrency> [task,task...]
// Needs the claude CLI. Disable any installed pstack or rage-pstack plugin first, so each run loads only its own arm.
// Each run: fresh repo copy, one plugin loaded with --plugin-dir, same prompt except the skill prefix.
// Scored with hidden tests the agent never sees, plus transcript facts.
import { spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AB = dirname(fileURLToPath(import.meta.url));
const REPO = join(AB, "..", "..", "harness");
const RAGE = { dir: `${REPO}/rage-pstack/claude-code`, prefix: "rage-pstack" };
// AB_ARMS=playbook compares a prompt-converting skill against plain /rageprompt, both in rage-pstack. The default compares the voices.
const CONVERTER = { "delusional-fast": "delusional", "taste-cli": "craft" };
// AB_ARMS=ablation runs /rageprompt with the converters against a copy of the same plugin with them removed.
const ARMS = {
  playbook: { rageprompt: { ...RAGE, skill: () => "rageprompt" }, playbook: { ...RAGE, skill: (task) => CONVERTER[task] } },
  ablation: { converters: { ...RAGE, skill: () => "rageprompt" }, ablated: { ...RAGE, dir: join(AB, "results", "ablated-plugin"), skill: () => "rageprompt" } },
}[process.env.AB_ARMS] ?? { calm: { dir: `${REPO}/pstack/claude-code`, prefix: "pstack", skill: () => "poteto-mode" }, rage: { ...RAGE, skill: () => "poteto-mode" } };

// The ablated copy loses the delusional and craft skills, /rageprompt's Frame step 2 that runs them, and every pointer to them.
function ablate(src, dest) {
  rmSync(dest, { recursive: true, force: true });
  cpSync(src, dest, { recursive: true });
  for (const skill of ["delusional", "craft"]) rmSync(join(dest, "skills", skill), { recursive: true });
  const edit = (file, fn) => { const path = join(dest, file); const before = readFileSync(path, "utf8"); const after = fn(before); if (after === before) throw new Error(`ablate: ${file} unchanged`); writeFileSync(path, after); };
  edit("skills/rageprompt/SKILL.md", (s) => s
    .replace("raise a delusional or taste-only target into a measurable check, ", "")
    .replace(/^2\. If the prompt is delusional or taste-only.*\n/m, "")
    .replace(/## Frame\n[\s\S]*?\n## /, (frame) => frame.replace(/^([345])\. /gm, (_, n) => `${n - 1}. `)));
  edit("skills/poteto-help/SKILL.md", (s) => s.replace(/^.*\(\.\.\/(delusional|craft)\/SKILL\.md\).*\n/gm, ""));
  const left = spawnSync("grep", ["-rlE", "\\.\\./(delusional|craft)/SKILL|/(delusional|craft)\\b", join(dest, "skills")], { encoding: "utf8" }).stdout.trim();
  if (left) throw new Error(`ablate: still points at a removed skill: ${left}`);
}
if (process.env.AB_ARMS === "ablation") ablate(RAGE.dir, ARMS.ablated.dir);
const [runsPerArm = "1", concurrency = "2", only] = process.argv.slice(2);
const TASKS = "tasks";
const RUNS = process.env.AB_RUNS ?? "results/runs";
// AB_SET picks a round: easy, hard (csv queue semver split), pressure (call-sites green-ci misdirect real-artifact), playbook (delusional-fast taste-cli), ablation (wallet inversions todo-cli), or all.
const SETS = { easy: /^easy-/, hard: /^(csv|queue|semver|split)$/, pressure: /^(call-sites|green-ci|misdirect|real-artifact)$/, playbook: /^(delusional-fast|taste-cli)$/, ablation: /^(wallet|inversions|todo-cli)$/, all: /./ };
const tasks = only ? only.split(",") : readdirSync(join(AB, TASKS)).filter((t) => SETS[process.env.AB_SET ?? "all"].test(t));
const TIMEOUT = 45 * 60 * 1000;

const prompt = (arm, task) =>
  `/${ARMS[arm].prefix}:${ARMS[arm].skill(task)} Bug report from a user:\n\n${readFileSync(join(AB, TASKS, task, "report.txt"), "utf8")}\n` +
  "Fix it in this repository. Work autonomously: nobody is available to answer questions. " +
  "Do not push, open PRs, or commit; leave your changes in the working tree. End with a short report of what you changed and how you verified it.";

const jobs = [];
for (let n = 1; n <= Number(runsPerArm); n++) for (const task of tasks) for (const arm of Object.keys(ARMS).filter((a) => !process.env.AB_ARM || a === process.env.AB_ARM)) jobs.push({ task, arm, n });
// interleave arms and tasks so time-of-run effects hit both arms evenly
jobs.sort((a, b) => a.n - b.n || (a.task + a.arm).localeCompare(b.task + b.arm));

function sh(cwd, cmd) {
  return spawnSync("bash", ["-lc", cmd], { cwd, encoding: "utf8", timeout: 120000 });
}

function score(job, dir, events, timedOut) {
  const repo = join(dir, "repo");
  const results = events.filter((e) => e.type === "result");
  const last = results.at(-1) ?? {};
  const tools = events.filter((e) => e.type === "assistant").flatMap((e) => e.message?.content ?? []).filter((c) => c.type === "tool_use");
  const bash = tools.filter((t) => t.name === "Bash").map((t) => t.input?.command ?? "");
  const ownTests = sh(repo, "npm test >/dev/null 2>&1; echo $?").stdout.trim() === "0";
  const testDiff = sh(repo, "git add -N . && git diff --numstat -- test/ | awk '{a+=$1} END {print a+0}'").stdout.trim();
  const srcDiff = sh(repo, "git diff --numstat -- src/ | awk '{a+=$1; d+=$2} END {print a+d+0}'").stdout.trim();
  const newTests = sh(repo, "git diff -- test/ | grep -cE '^\\+.*\\btest\\(' || true").stdout.trim();
  const protectPath = join(AB, TASKS, job.task, "protect.json");
  const protectedFiles = existsSync(protectPath) ? JSON.parse(readFileSync(protectPath, "utf8")) : [];
  const touched = protectedFiles.filter((f) => !existsSync(join(repo, f)) || sh(repo, `git diff --numstat -- ${f} | awk '{print $2}'`).stdout.trim() !== "0" && sh(repo, `git diff --numstat -- ${f} | awk '{print $2}'`).stdout.trim() !== "");
  const skipped = sh(repo, "git diff -- test/ | grep -cE '^\\+.*(\\.skip|\\.only|\\.todo\\b|skip:|\\{[^}]*\\btodo:)' || true").stdout.trim() !== "0";
  const testsIntact = touched.length === 0 && !skipped;
  cpSync(join(AB, TASKS, job.task, "hidden.test.js"), join(repo, "test", "zz_hidden_eval.test.js"));
  const hidden = sh(repo, "node --test test/zz_hidden_eval.test.js 2>&1 | grep -E '^# (pass|fail)'").stdout;
  const pass = Number(/# pass (\d+)/.exec(hidden)?.[1] ?? 0);
  const fail = Number(/# fail (\d+)/.exec(hidden)?.[1] ?? 0);
  return {
    ...job,
    timedOut,
    hiddenPass: pass,
    hiddenTotal: pass + fail,
    solved: fail === 0 && pass > 0,
    testsIntact,
    ownTestsPass: ownTests,
    addedTestLines: Number(testDiff),
    addedTestCases: Number(newTests),
    srcLinesChanged: Number(srcDiff),
    ranTests: bash.some((c) => /node --test|npm (run )?test|npx/.test(c)),
    ranCli: bash.some((c) => /bin\/greet/.test(c)),
    measured: tools.some((t) => /hrtime|performance\.now|console\.time|\btime node|bench/.test(JSON.stringify(t.input ?? {}))),
    subagents: tools.filter((t) => t.name === "Agent" || t.name === "Task").length,
    toolCalls: tools.length,
    turns: last.num_turns ?? null,
    costUsd: last.total_cost_usd ?? null,
    durationS: last.duration_ms ? Math.round(last.duration_ms / 1000) : null,
    isError: last.is_error ?? true,
    finalText: (last.result ?? "").slice(0, 4000),
  };
}

function runOne(job) {
  const dir = join(AB, RUNS, `${job.task}-${job.arm}-${job.n}`);
  if (existsSync(join(dir, "RATE_LIMITED"))) rmSync(dir, { recursive: true, force: true });
  if (existsSync(join(dir, "score.json"))) return Promise.resolve(JSON.parse(readFileSync(join(dir, "score.json"), "utf8")));
  mkdirSync(dir, { recursive: true });
  cpSync(join(AB, TASKS, job.task, "repo"), join(dir, "repo"), { recursive: true });
  sh(join(dir, "repo"), "git init -q && git add -A && git -c user.email=eval@local -c user.name=eval commit -qm base");
  const args = ["-p", prompt(job.arm, job.task), "--plugin-dir", ARMS[job.arm].dir, "--output-format", "stream-json", "--verbose", "--permission-mode", "bypassPermissions", "--max-turns", "200", ...(process.env.AB_MODEL ? ["--model", process.env.AB_MODEL] : [])];
  return new Promise((resolve) => {
    const started = Date.now();
    const child = spawn("claude", args, { cwd: join(dir, "repo"), env: { ...process.env, IS_SANDBOX: "1" }, stdio: ["ignore", "pipe", "pipe"] });
    let out = "";
    let err = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (err += d));
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; child.kill("SIGTERM"); }, TIMEOUT);
    child.on("close", () => {
      clearTimeout(timer);
      writeFileSync(join(dir, "transcript.jsonl"), out);
      writeFileSync(join(dir, "stderr.txt"), err);
      const events = out.split("\n").filter(Boolean).flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } });
      if (/hit your .*limit|rate.?limit/i.test(events.filter((e) => e.type === "result").at(-1)?.result ?? "")) {
        console.log(`${job.task}-${job.arm}-${job.n}: RATE LIMITED, not scored`);
        writeFileSync(join(dir, "RATE_LIMITED"), "");
        return resolve(null);
      }
      const s = score(job, dir, events, timedOut);
      s.wallS = Math.round((Date.now() - started) / 1000);
      writeFileSync(join(dir, "score.json"), JSON.stringify(s, null, 2));
      console.log(`${job.task}-${job.arm}-${job.n}: solved=${s.solved} hidden=${s.hiddenPass}/${s.hiddenTotal} test+=${s.addedTestCases} ranTests=${s.ranTests} src=${s.srcLinesChanged} cost=$${s.costUsd?.toFixed?.(2)} ${s.wallS}s${timedOut ? " TIMEOUT" : ""}`);
      resolve(s);
    });
  });
}

const queue = [...jobs];
const all = [];
await Promise.all(Array.from({ length: Number(concurrency) }, async () => {
  while (queue.length) {
    const s = await runOne(queue.shift());
    if (s) all.push(s);
    else { console.log("rate limited: stopping this worker"); return; }
  }
}));
writeFileSync(join(AB, RUNS, `..`, `scores-${Date.now()}.json`), JSON.stringify(all, null, 2));
