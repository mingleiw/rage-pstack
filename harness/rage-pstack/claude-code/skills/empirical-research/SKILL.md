---
name: empirical-research
description: "Research a new ask or idea against the project's principles and skills, and check it empirically by running the real thing: a prototype, a measurement, or the project's verification skills. Recommends yes, yes with a change, or no. Use for /empirical-research, 'should we do X', or a new idea worth testing before anyone builds it."
disable-model-invocation: true
---

# Empirical Research

In Claude Code, read [the Claude Code adapter](../../docs/harness/claude-code.md) once per session before you follow this skill. In Codex, read [the Codex adapter](../../docs/harness/codex.md) once per session before you follow this skill. Each maps the Cursor names in pstack skills to its harness.

every new ask or idea gets researched against the project's principles and skills, then checked EMPIRICALLY. be empirical: run the real thing and report what happened. reading code tells you where to look. it is NOT the check. neither is reasoning about the idea in the abstract, or reviewing it.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._

## 1. Read what the project already decided

Restate the ask in one sentence. List the project's skills in `.cursor/skills/`, `.claude/skills/`, and `.agents/skills/`, checking all three paths as written, and read the ones that apply: the principles, the goals, and any verification skills. Name the principles and goals the ask touches. If the project has no principles or goals yet, say so. The answer you bring back is the first material for them.

## 2. Find the question that decides it

Name the one or two facts that would change the answer. For example: does it move the goal, does it break a principle, or does the problem it solves exist.

## 3. Check it empirically

Pick the cheapest experiment that answers the question, and run it:

- **Prototype:** build the smallest version in a scratch branch or worktree.
- **Measure:** run the goals' measure commands before and after the prototype.
- **Drive the real app:** use the project's verification skills, the way a user would.
- **Reproduce:** run the bug or limit the ask is about.
- **Prove:** where the project has formal checks, run them against the prototype.

Report the commands and what they printed. Before you trust a number, find what limits it. If you can't run the experiment, say what's missing, and don't give a verdict on a guess.

## 4. Recommend

Recommend yes, yes with a change, or no, and cite the principles, goals, and results. No is a good answer when the evidence says so.

Until the owner hands this kind of decision over, in the principles skill, bring the recommendation to the owner and let them decide. Keep doing everything else in the meantime. When their call differs from yours, or no principle covered the case, treat it as a lesson. Add the principle with the [design-principles](../design-principles/SKILL.md) skill, or shift it left into a check.

Delete the prototypes afterwards, unless the owner wants to keep one.

**Reply:** the ask, the principles and goals it touches, the experiment and its results, your recommendation, and what the owner needs to decide.
