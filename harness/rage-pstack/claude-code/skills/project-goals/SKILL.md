---
name: project-goals
description: "Write and keep measurable goals for the whole project and each subsystem in docs/decisions/goals.md: each with a scope, a command that measures it, a target, and the last measured value. Use for /project-goals, 'how do we know this project is working', or before deciding an ask that trades one goal against another."
disable-model-invocation: true
---

# Project Goals

a goal says how you KNOW the project, or one of its subsystems, is working. a goal you can't measure is a WISH. every goal here ships with a command that measures it, and a target.

goals pair with [design-principles](../design-principles/SKILL.md): principles say what wins a tradeoff, goals say what you're trying to move. [empirical-research](../empirical-research/SKILL.md) decides new asks against both.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._

## Write a goal

Each entry in `docs/decisions/goals.md` has this shape:

```
## G2: Report renders under 200ms
- scope: src/report
- measure: `node bench/report.mjs --p95`
- target: p95 under 200ms on fixtures/large.csv
- last: 140ms, 2026-12-29
```

1. **scope** is `project` for the whole project, or the path of the subsystem the goal covers. Write at least one `project` goal. Give each subsystem that has its own owner or its own failure mode one goal of its own.
2. **measure** is a command in backticks that prints the number or the pass/fail result. If no command exists, building it is the first job. Use [create-verification-skill](../create-verification-skill/SKILL.md) when the goal needs the app driven the way a user drives it.
3. **target** is the bar, with its unit and the input it's measured on.
4. **last** is the most recent measured value and its date. Update it every time you run the command.

## Measure, don't estimate

Run every goal's command with `node <skill dir>/../empirical-research/scripts/decisions.mjs goals`. Before you trust a number, apply [explain-the-number](../principle-explain-the-number/SKILL.md), and the [benchmark-checklist](../benchmark-checklist/SKILL.md) for timings.

## Shift it left

A goal that can fail a build should. When a target is stable, turn it into a test or CI step that fails when the target is missed, and point the goal's `measure` at that check. A goal that only lives in this file drifts.

## When goals conflict

Two goals that pull against each other need a principle that says which one wins. Bring the conflict to the human, record the answer in `log.md`, and write the principle with [design-principles](../design-principles/SKILL.md).

After you edit the file, run `decisions.mjs check` and fix every problem it reports.
