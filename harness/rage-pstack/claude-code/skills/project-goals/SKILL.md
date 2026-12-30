---
name: project-goals
description: "Set up and grow how the project measures success, overall and for each subsystem, as a project skill that agents consult when they judge a change or an idea. Every goal comes with a command that measures it. Use for /project-goals, or when nobody can say whether a change made the project better."
disable-model-invocation: true
---

# Project Goals

In Claude Code, read [the Claude Code adapter](../../docs/harness/claude-code.md) once per session before you follow this skill. In Codex, read [the Codex adapter](../../docs/harness/codex.md) once per session before you follow this skill. Each maps the Cursor names in pstack skills to its harness.

goals say how you MEASURE success, for the whole project and for each subsystem. a goal you can't measure is a WISH. they live in the project as a skill, so an agent reads them every time it judges whether a change, an ask, or an idea helps.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._

## Set up the project skill

Look for an existing `goals` skill in `.cursor/skills/`, `.claude/skills/`, and `.agents/skills/`, checking all three paths as written, and keep editing that one copy. If it isn't in this harness's skills folder, add a plain `goals/SKILL.md` there, not a symlink, with the same frontmatter and one line telling the agent to read and follow the copy, so agents here load it too. If no copy exists, create `.cursor/skills/goals/SKILL.md`:

```
---
name: goals
description: "How <project> measures success, overall and for <subsystems>. Apply when judging whether a change, an ask, or an idea helps or hurts."
---

# Goals

## Overall
- <What success means.> Measure: `<command>`. Target: <number, unit, and input>. Last: <value>, <date>.

## <subsystem>
- ...
```

Leave out `disable-model-invocation`, so agents load the skill on their own. Name the subsystems in the description.

## Make every goal measurable

1. Write one goal for the project as a whole, and one for each subsystem that can succeed or fail on its own.
2. Give each goal a command that prints the measurement. If none exists, building it comes first: a benchmark script, a test, or a verification skill that drives the real app, from the [create-verification-skill](../create-verification-skill/SKILL.md) skill.
3. Run the command and write down the result. Before you trust a number, find what limits it, and rule out that it measured something else.

## Shift left

A goal that can fail a build should. When a target is stable, turn it into a test or CI check that fails when the target is missed, and point the goal at that check. A goal that lives only in text drifts.

## Grow it with the owner

The owner says what success means. You propose the measure and the target, and the owner approves them. When two goals pull against each other, bring the conflict to the owner. The answer is a principle for the [design-principles](../design-principles/SKILL.md) skill.

Eval the goals skill the way that skill evals the principles. If agents judge changes the same way with or without the skill, it isn't earning its place.
