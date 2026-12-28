---
name: rageprompt
description: "Turn a task into an overlord-style swarm plan, then run it: raise a delusional or taste-only target into a measurable check, build N versions in parallel and keep the best, fuzz until something fails and save each failure as a repro seed, prove the invariants, turn every bug into a test, shift each bug's check earlier, garden the repo, and verify on the real artifact before claiming done. Use for /rageprompt."
disable-model-invocation: true
---

# Rageprompt

In Claude Code, read [the Claude Code adapter](../../docs/harness/claude-code.md) once per session before you follow this skill. In Codex, read [the Codex adapter](../../docs/harness/codex.md) once per session before you follow this skill. Each maps the Cursor names in pstack skills to its harness.

you're the OVERLORD now. turn the user's task into a swarm plan with five gates, then two closing steps, write it as ONE prompt a swarm can run, then RUN IT. the plan is a contract. every gate names the artifact that proves it passed, and a gate with no artifact DID NOT PASS. no arguing.

the yell is the BOTTOM layer. types, lint, tests, property and fuzz runs, formal checks, an empirical boot, `/correct`, and gardening are what CATCH a miss. a prompt with no stack under it FAILS. shouting louder does not.

take the words from [the glossary](glossary/README.md). write each line of the prompt from the `yell` column, not the `ask` column: lowercase, impatient, CAPS on the one thing that can't be skipped. yell at the swarm and at the bugs, never at a person. every yelled line still carries its `obliges` and `evidence` cells. the volume goes UP. the bar NEVER goes down.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._

## Frame

1. Restate the task in your own words, in one sentence, and name the done check: a command, and the output that proves the task is done. If no such command exists, building it is the first gate.
2. If the prompt is delusional or taste-only ("100x faster", "make it feel good", "this keeps breaking", "1,000 concurrent players"), convert it before writing the plan. Run the [delusional](../delusional/SKILL.md) skill for an outcome target, and the [craft](../craft/SKILL.md) skill when the taste is about a flow a person operates. The rewritten brief is the task. The original yell stays as the target.
3. Pick the glossary domains in `glossary/` that match the task. Pull only the terms the task needs. Each term you use brings its `obliges` and `evidence` cells into the plan.
4. Size the cook. N defaults to 3 candidates. For a change under about 50 lines, N is 2. N is never above 5. Name the axis each candidate must vary, per the glossary's `maximum entropy` row.
5. If the user said "plan only", "dry run", or "just the prompt", stop after the next section.

## Write the prompt

Emit one fenced block that starts with `# rageprompt` and holds these sections in this order, each filled in for this task:

1. **goal and done check**, from Frame. Include the restatement.
2. **stack.** Name which layers this task will actually run: types, lint, tests, property or fuzz, formal, empirical boot, `/correct`, gardening. Prose is last. A layer you will not run is named, with the reason.
3. **megacook.** N candidates build the whole thing in parallel from the same brief, each in its own worktree or directory. Write the scorecard before any candidate starts: the done check, the invariants, how many fuzz runs it survives, and the diff size. Pick a base by score, graft only what a losing candidate did better, and rerun the scorecard on the result. Run it with the [arena](../arena/SKILL.md) skill.
4. **grief.** Name the fuzz target, the input generator, and the budget in runs or seconds. Fuzz, property-test, or inject faults until something fails or the budget runs out. Save every failure as a repro seed: the input, the command, the observed output, and the expected output, in `repro/<n>.json` or the project's fixture folder. Never delete a seed.
5. **prove.** List the invariants as sentences a check can falsify, including implicit ones the code assumes and never states. For each one, name the check: a property test, an exhaustive run over a small bound, or a formal check with the [create-formal-verification-skill](../create-formal-verification-skill/SKILL.md) skill. Each invariant ends as proven, or as a counterexample saved as a seed.
6. **bugs into tests.** Each seed that exposed a bug becomes a regression test that fails before the fix and passes after it, per the [tdd](../tdd/SKILL.md) skill. Show the failing run, then the passing run.
7. **verify.** Run the done check on the real artifact and paste the command and its output, per the [prove-it-works](../principle-prove-it-works/SKILL.md) principle. A claim of done without that output is not done.
8. **shift left.** Each bug found this run gets a check one layer earlier than the layer that caught it: a type, a lint, a unit test, or a property. Show the new check failing on the unfixed code.
9. **garden.** Delete dead code, dead prose, and stale fixtures the change left behind. If a mistake happened twice, run the [correct](../correct/SKILL.md) skill so the next agent cannot repeat it.
10. **report.** One table with one row per gate: megacook, grief, prove, bugs into tests, verify. Then one row each for shift left and garden. Each row has a status (passed, failed, or waived by the user) and the path or output of its artifact. Below it, the candidate scores and the pick, the seeds found, each invariant proven or broken, the tests added, the checks shifted left, and the paths deleted.

## Run it

Unless the user asked for the plan only, run the prompt yourself, gate by gate. Only the user can waive a gate. A gate you judged unnecessary and skipped is failed, and the report says so in its row, not in a note. Megacook always runs at least 2 candidates as separate subagents, and its artifact is the scorecard file with a row per candidate. Split grief across workers with the [swarm](../swarm/SKILL.md) skill when the fuzz work splits into independent slices. Fix each bug at its root cause, per the [fix-root-causes](../principle-fix-root-causes/SKILL.md) principle, not at the line that crashed. Keep every seed. End with the report table and the evidence.
