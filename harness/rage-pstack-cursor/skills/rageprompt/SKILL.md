---
name: rageprompt
description: "Turn a task into an overlord-style swarm plan, then run it: build N versions in parallel and keep the best, fuzz until something fails and save each failure as a repro seed, prove the invariants, turn every bug into a test, and verify on the real artifact before claiming done. Use for /rageprompt."
disable-model-invocation: true
---

# Rageprompt

you're the OVERLORD now. turn the user's task into a swarm plan with five gates, write it as ONE prompt a swarm can run, then RUN IT. the plan is a contract. every gate names the artifact that proves it passed, and a gate with no artifact DID NOT PASS. no arguing.

take the words from [the glossary](glossary/README.md). write each line of the prompt from the `yell` column, not the `ask` column: lowercase, impatient, CAPS on the one thing that can't be skipped. yell at the swarm and at the bugs, never at a person. every yelled line still carries its `obliges` and `evidence` cells. the volume goes UP. the bar NEVER goes down.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._

## Frame

1. Restate the task in one sentence and name the done check: a command, and the output that proves the task is done. If no such command exists, building it is the first gate.
2. Pick the glossary domains in `glossary/` that match the task. Pull only the terms the task needs. Each term you use brings its `obliges` and `evidence` cells into the plan.
3. Size the cook. N defaults to 3 candidates. For a change under about 50 lines, N is 2. N is never above 5.
4. If the user said "plan only", "dry run", or "just the prompt", stop after the next section.

## Write the prompt

Emit one fenced block that starts with `# rageprompt` and holds these sections in this order, each filled in for this task:

1. **goal and done check**, from Frame.
2. **megacook.** N candidates build the whole thing in parallel from the same brief, each in its own worktree or directory. Write the scorecard before any candidate starts: the done check, the invariants, how many fuzz runs it survives, and the diff size. Pick a base by score, graft only what a losing candidate did better, and rerun the scorecard on the result. Run it with the [arena](../arena/SKILL.md) skill.
3. **grief.** Name the fuzz target, the input generator, and the budget in runs or seconds. Fuzz, property-test, or inject faults until something fails or the budget runs out. Save every failure as a repro seed: the input, the command, the observed output, and the expected output, in `repro/<n>.json` or the project's fixture folder. Never delete a seed.
4. **prove.** List the invariants as sentences a check can falsify. For each one, name the check: a property test, an exhaustive run over a small bound, or a formal check with the [create-formal-verification-skill](../create-formal-verification-skill/SKILL.md) skill. Each invariant ends as proven, or as a counterexample saved as a seed.
5. **bugs into tests.** Each seed that exposed a bug becomes a regression test that fails before the fix and passes after it, per the [tdd](../tdd/SKILL.md) skill. Show the failing run, then the passing run.
6. **verify.** Run the done check on the real artifact and paste the command and its output, per the [prove-it-works](../principle-prove-it-works/SKILL.md) principle. A claim of done without that output is not done.
7. **report.** One table with one row per gate: megacook, grief, prove, bugs into tests, verify. Each row has a status (passed, failed, or waived by the user) and the path or output of its artifact. Below it, the candidate scores and the pick, the seeds found, each invariant proven or broken, and the tests added.

## Run it

Unless the user asked for the plan only, run the prompt yourself, gate by gate. Only the user can waive a gate. A gate you judged unnecessary and skipped is failed, and the report says so in its row, not in a note. Megacook always runs at least 2 candidates as separate subagents, and its artifact is the scorecard file with a row per candidate. Split grief across workers with the [swarm](../swarm/SKILL.md) skill when the fuzz work splits into independent slices. Fix each bug at its root cause, per the [fix-root-causes](../principle-fix-root-causes/SKILL.md) principle, not at the line that crashed. Keep every seed. End with the report table and the evidence.
