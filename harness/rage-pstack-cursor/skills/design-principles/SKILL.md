---
name: design-principles
description: "Write and keep the project's own design principles in docs/decisions/principles.md: each one settles a named tradeoff, says what wins, and names the test, lint, type, or CI check that enforces it. Use for /design-principles, 'what are our principles', or when a decision repeats and no principle settles it."
disable-model-invocation: true
---

# Design Principles

a principle is a durable rule for making decisions in THIS project. it settles a real tradeoff, so an agent picks what the owner would pick. "write good code" settles NOTHING. "exact totals over fast totals" does.

these are the project's principles, stored in its repo. the `principle-*` skills are pstack's general rules and ship with the plugin. link to one when a project principle builds on it. do NOT restate it.

this skill, [project-goals](../project-goals/SKILL.md), and [empirical-research](../empirical-research/SKILL.md) are ONE set. principles say what wins. goals say how success is measured. research decides new asks against both, with evidence, and records every decision in `docs/decisions/log.md`.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._

## Write a principle

Each entry in `docs/decisions/principles.md` has this shape:

```
## P3: Exact totals over fast totals
- settles: a fast approximate total vs an exact total
- wins: exact
- unless: the number is a preview the user can refresh
- enforced by: `test/totals.property.test.js`
- from: human, 2026-12-29, D4
```

1. **settles** names both sides of the tradeoff, as "<this> vs <that>". If you can't name the losing side, it isn't a principle yet.
2. **wins** names the side that wins. **unless** names the case where the other side wins, if there is one.
3. **enforced by** names the check that fails when the principle is broken: a test, a lint rule, a type, or a CI step. Prefer a check to prose, per the [encode-lessons-in-structure](../principle-encode-lessons-in-structure/SKILL.md) principle. Write `prose` only when no check can express it yet, and treat each prose principle as a candidate for a check.
4. **from** names the source: the human and the date, and the decisions in `log.md` it came from. Calibration leaves the cited decisions out, because a principle can't be tested on its own source.

## Where principles come from

Don't invent principles for the owner. Mine them from decisions the owner already made: the `by: human` entries in `log.md`, review comments, and reverted changes. When two decisions point the same way, write the rule that covers both and cite them.

Early on, the file is thin, and most asks won't be covered. That is expected. The [empirical-research](../empirical-research/SKILL.md) skill brings an uncovered case to the human and records the answer. This skill turns those answers into principles.

## Keep it small

Ten principles that settle real conflicts beat forty that restate common sense. When a principle is fully enforced by a check and nobody has argued about it in months, it can shrink to one line that points at the check. Delete a principle that no decision has cited and no check enforces.

After you edit the file, run `node <skill dir>/../empirical-research/scripts/decisions.mjs check` and fix every problem it reports. Any change to the principles invalidates the last calibration, until `/empirical-research calibrate` runs again.
