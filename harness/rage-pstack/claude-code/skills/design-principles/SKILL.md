---
name: design-principles
description: "Set up and grow the project's design principles: durable rules for making decisions, kept as a project skill that agents consult on their own. Moves every enforceable rule into code first, so the principles hold only judgment, and evals them before the owner hands decisions over. Use for /design-principles, after the owner corrects an agent, or when the same decision keeps coming back."
disable-model-invocation: true
---

# Design Principles

In Claude Code, read [the Claude Code adapter](../../docs/harness/claude-code.md) once per session before you follow this skill. In Codex, read [the Codex adapter](../../docs/harness/codex.md) once per session before you follow this skill. Each maps the Cursor names in pstack skills to its harness.

principles are the DURABLE rules you use to make decisions in this project. with enough of them, an agent decides the way the owner would. they live in the project as a skill, so an agent reads them every time a decision comes up. nobody pastes them into a prompt.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._

## Shift left first

Before you write a principle, try to make it unnecessary. A rule that code can check belongs in code, as far left as it goes:

1. Make the wrong thing impossible with structure: one owner per piece of state, one supported way to do each task.
2. Block it with a type, or with a lint or CI check whose error names the fix.
3. Catch it with a test.

Prove each check fails on a real violation, then delete any text that restates it. What's left is judgment: a tradeoff no check can settle. Only that becomes a principle. The [correct](../correct/SKILL.md) skill goes deeper.

Whenever the owner corrects an agent, shift left. Fix the mistake at the highest level above, and write a principle only for the part that stays a judgment call.

## Set up the project skill

Look for an existing `principles` skill in `.cursor/skills/`, `.claude/skills/`, and `.agents/skills/`, checking all three paths as written, and keep editing that one copy. If it isn't in this harness's skills folder, add a plain `principles/SKILL.md` there, not a symlink, with the same frontmatter and one line telling the agent to read and follow the copy, so agents here load it too. If no copy exists, create `.cursor/skills/principles/SKILL.md`:

```
---
name: principles
description: "<project>'s design principles. Apply before any decision the code and its checks don't settle: <the kinds of decisions they cover>."
---

# Principles

- **<this> over <that>.** <When it applies, and when the other side wins.> <The owner's example or words.>
```

Leave out `disable-model-invocation`. The description is what makes agents load the skill on their own, so it must name the kinds of decisions the principles cover. Update it whenever a principle adds a new kind.

A principle names both sides of a tradeoff and says which one wins. "Write good code" settles nothing. Don't restate code, checks, or pstack's `principle-*` skills. Where a check enforces part of a principle, link the check and keep only the judgment.

## Grow it with the owner

The principles are the owner's, not yours. At first, stay in the loop. When a decision isn't settled by a check or a principle, bring it to the owner with your recommendation and evidence. Then write their answer as a principle, or shift it left. Past corrections, review comments, and reverts are good sources. Propose a principle in the owner's words, and add it once the owner agrees with the wording.

Delete a principle that no longer changes a decision, and one that a check now enforces.

## Eval them

Text can make an agent worse as well as better. Once the principles cover a few real decisions, check that they lead agents to the owner's call:

1. Pick decisions the owner already made, from history, that the principles should settle. Add one ordinary task they shouldn't affect.
2. Write each as a plain request, the way a user would ask it. Nothing in the prompt, file names, or directory names says it's a test.
3. Run fresh agents in clean copies of the project from before the decision, with the principles skill and without it, at least twice each.
4. Compare each run's decision with the owner's. Read the transcripts to confirm which runs opened the skill.
5. Keep a principle that moves decisions toward the owner's. Rewrite or delete one that doesn't, or that misleads the ordinary task. Turn a repeated miss into a check.

Report each case to the owner: the owner's decision, and what the runs with and without the skill decided. The [eval playbook](../poteto-mode/playbooks/eval.md) has the full method.

## Hand over

The owner decides when agents may decide alone, and on what. Write it in the principles skill in the owner's words. For example: "Decide dependency asks yourself. Bring me anything that changes the file format." Until then, agents recommend and the owner decides.
