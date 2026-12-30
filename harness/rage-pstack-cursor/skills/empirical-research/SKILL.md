---
name: empirical-research
description: "Decide a new ask or idea against the project's principles and goals, backed by evidence you gathered: a run, a measurement, a repro, or code you read. The answer can be no. Asks the human when the record doesn't cover the case yet, records every decision, and replays human decisions blind to check the record reproduces them. Use for /empirical-research, 'should we do X', or a new ask that changes direction."
disable-model-invocation: true
---

# Empirical Research

every new ask or idea gets a VERDICT: yes, yes with a change, or NO. the verdict comes from the project's [principles](../design-principles/SKILL.md) and [goals](../project-goals/SKILL.md), plus evidence you gathered THIS session. your opinion is not evidence. neither is what the code "probably" does.

everything lives in `docs/decisions/` in the project. the helper is `node <skill dir>/scripts/decisions.mjs`, and every command takes `--dir` and `--root`.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._

## 1. Read the record

Run `decisions.mjs check` and `decisions.mjs status`. If the folder doesn't exist yet, create `principles.md`, `goals.md`, and `log.md`, each with a one-line title. `status` prints the mode:

- **ask the human:** fewer than 5 held-out human decisions, or the last blind replay is missing, stale, or under 80%. A human decision is held out when no principle's `from` cites it, so it can test the principles instead of being their source.
- **decide alone:** the principles reproduced held-out human decisions closely enough to be trusted.

## 2. Restate the ask and find what applies

Restate the ask in one sentence. List the principles and goals it touches, by ID. Search `log.md` for a similar past decision.

## 3. Gather evidence

Pick the cheapest evidence that could change the verdict, and get it:

- A goal is at stake: run its `measure` command before and after a spike of the change, in a scratch branch or worktree. Report both numbers.
- A claimed bug or limit: reproduce it.
- A claim about how the code works: read the code and cite `file:line`, using the [how](../how/SKILL.md) skill if it's large.
- A tradeoff between two approaches: build the smallest version of each and measure.

Record the command and its output. If you couldn't get the evidence, say so, and don't decide on a guess.

## 4. Decide, or ask

- **Covered, and the mode is decide alone:** decide. Cite the principles, goals, and evidence. No is a valid answer: the ask breaks a principle, or the evidence shows it misses or hurts a goal.
- **Covered, but the mode is ask the human:** write your recommended verdict, with the citations and evidence, and ask the human to confirm or correct it. Their answer is a held-out case: it tests the principles you cited.
- **Not covered,** because no principle settles the tradeoff or the ask conflicts with a goal: ask the human, whatever the mode. Put the tradeoff in one sentence, give the options and the evidence, and recommend one. Asking for a direction call is not blocking on reversible work. Keep doing everything else in the meantime, per [never-block-on-the-human](../principle-never-block-on-the-human/SKILL.md).

## 5. Record it

Append the decision to `log.md`:

```
## D7: Cache parsed CSVs on disk
- ask: cache parsed CSVs between runs to speed up reports
- verdict: no, the measured gain is 4ms against a 200ms target, and P2 rules out the cache library
- by: agent
- cites: P2, G2
- evidence: `node bench/report.mjs --p95`, 140ms before, 136ms with the spike
```

Use `by: human` when the human made the call, with their words in the verdict. When a human answer settles a tradeoff no principle covered, add the principle with [design-principles](../design-principles/SKILL.md) and cite the decision in its `from`. Then run `decisions.mjs check`.

## Calibrate

This checks whether the record leads an agent to the same calls the human made. Run it after the principles or goals change, and before relying on decide alone:

1. `decisions.mjs cases > cases.json` lists the held-out human decisions with their verdicts hidden. Decisions a principle was written from are left out, because replaying them only proves the principle repeats its source.
2. Give one fresh subagent only `principles.md`, `goals.md`, and `cases.json`, not `log.md`. Ask it for a yes or no on each case, written as `answers.json`, for example `{"D3": "no"}`.
3. `decisions.mjs agree answers.json` scores the answers and writes `calibration.json`.

Each miss means a principle is missing, vague, or wrong. Fix the principle, not the case, and replay again. Report the score to the human as a number of matches out of the total.
