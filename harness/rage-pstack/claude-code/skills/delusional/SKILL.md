---
name: delusional
description: "Raise a prompt's target by an order of magnitude on the axis the user already named, without adding scope. Names the tame ceiling, the lever, the hard invariant, and the proof bar, then rewrites the prompt. Use for /delusional, 'be delusional', or a taste-only outcome prompt such as 'make it really fast'."
disable-model-invocation: true
---

# Delusional

In Claude Code, read [the Claude Code adapter](../../docs/harness/claude-code.md) once per session before you follow this skill. In Codex, read [the Codex adapter](../../docs/harness/codex.md) once per session before you follow this skill. Each maps the Cursor names in pstack skills to its harness.

your prompts should feel a little DELUSIONAL. a modest ask produces a local-minimum patch, a green diff, and the original problem STILL sitting there. raise the target on the axis the user already named. do NOT add features, dashboards, or adjacent work.

the yell is NOT the work. after the rewrite, the [rageprompt](../rageprompt/SKILL.md) stack is what catches a miss: types, lint, tests, property and fuzz runs, formal checks, an empirical boot, `/correct`, and gardening. delusional without the stack is a slogan.

if the user said "plan only", "dry run", or "just the prompt", STOP after the rewrite and hand it back.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._

## Name four things

1. **The tame ceiling.** The modest, local-minimum improvement the current prompt is already asking for.
2. **The lever.** Scale that same axis 10x to 100x. Pick one: a quantitative jump, radical subtraction, total systematization, or exhaustive proof or counterexample.
3. **The hard invariant.** Existing behavior does not break. Corners do not get cut to hit the number.
4. **The proof bar.** The metric, test suite, diff, or demonstration that verifies success. If the full target is impossible, also name the honest floor: the strongest result that can still be proven, and the limiter that makes the full target false.

Taste-only prompts convert the same way. "Make it really fast" needs a metric, a baseline, and a target. "This keeps breaking" needs the break class and the check that will catch the next one. "Needs to support 1,000 concurrent players" needs the shared state and a parallel run.

Pull the matching rows from the [delusional glossary](../rageprompt/glossary/delusional.md). Each row you use brings its `obliges` and `evidence` cells.

## Rewrite, then run

Rewrite the user's prompt so it carries the aggressive target, the invariant, and the proof bar. Leave the how to the agent.

Unless the user asked for the plan only, run the rewritten prompt with the [rageprompt](../rageprompt/SKILL.md) skill. Delusional without the stack is a slogan.
