---
name: craft
description: "Turn a vague 'make it feel good' request into concrete craft mechanics borrowed from AAA game feel and economy design, each with an obligation and evidence. Use for /craft, 'make it feel good', or a UX, CLI, API, or game-feel task that named no mechanic."
disable-model-invocation: true
---

# Craft

"make it feel good" is NOT a check. borrow the PRECISE words from a field that already solved this shape of problem, usually AAA game feel and economy design, and turn each word into a mechanic a run can see.

the [reframe](../reframe/SKILL.md) skill teaches neighboring-field words in general. this skill applies the [craft glossary](../rageprompt/glossary/craft.md) to a flow a person operates: a UI, a CLI, an API, or a game.

if the user said "plan only", "dry run", or "just the prompt", STOP after the rewrite and hand it back.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._

## Frame

1. Restate the request in your own words. Name the flow a person operates and the done check.
2. If the request named no mechanic, say so. Vague taste is the input this skill exists for.

## Pick the mechanics

Read the craft glossary. Pick 3 to 7 rows that would change what gets built. Rank them by how much each would change the result. For each row, copy the `obliges` and `evidence` cells into the plan. A word with no obligation is noise.

Name where the analogy breaks. Hit confirmation on a CLI is an observable success signal, not a sound effect. Rubber banding is either catch-up or snap-back, and you say which.

## Rewrite, then run

Rewrite the request so it asks for those mechanics, each with its evidence. Leave the how to the agent.

Unless the user asked for the plan only, run the rewritten prompt with the [rageprompt](../rageprompt/SKILL.md) skill. Craft without a run is a mood board.
