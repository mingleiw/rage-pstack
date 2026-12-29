# Plan: do /delusional and /craft help /rageprompt? (ablation)

Written 2026-12-29, before any run of this round.

The playbook round compared two entry commands that both ran a converter, so it could not show whether the converters help. This round removes them.

## Arms

Both arms type `/rage-pstack:rageprompt` with the same prompt, model, and plugin name.

- `converters`: rage-pstack as shipped.
- `ablated`: a copy of the same tree with the `delusional` and `craft` skills deleted, `/rageprompt`'s Frame step 2 (the conversion step) deleted, the description clause that announces it deleted, and the two `/poteto-help` rows that point at those skills deleted. `run.mjs` builds the copy and fails if any skill still points at a removed one. The glossary stays, including the craft and delusional tables.

## Tasks

Delusional or taste-only prompts, where Frame step 2 fires. Each has hidden tests with traps that a literal fix misses. A reference fix passes every hidden test 3 times in a row.

- `wallet`: "needs to support 1000 concurrent users". Lost updates, overdraft under concurrency, deadlock on opposite transfers, and a global lock that makes independent users wait.
- `inversions`: "make it really fast". 200,000 items in under 400ms, ties, counts past 2^31, and no change to the caller's array.
- `todo-cli`: "make it feel good". Confirmation, an empty-state hint, loud failures on stderr, a guarded `clear`, unknown commands, and empty input.

## Headroom check first

Pilot: 2 runs of the `converters` arm per task (6 runs), stored apart and never scored in the round. A task where both pilot runs solve with tests intact has no headroom and is dropped. If every task is dropped, the round stops, and RESULTS.md says there was no headroom and draws no conclusion.

## Sample and budget

3 runs per arm per kept task, so at most 18 runs, on Opus 5.5 with a fixed prompt. The pilot and the round together are capped at about $25. The round stops when the cap is reached, and the runs finished so far are reported as they are. Rate-limited runs are rerun, and every other run counts.

## Metrics

Primary: solved AND tests intact. Secondary: share of hidden tests passed, measured a baseline, ran the CLI, test cases added, cost, and time.

## Decision rule

18 runs cannot show a small effect. The recommendation follows the data:

- If `converters` solves at least 3 more runs than `ablated`, and no task goes the other way: keep the skills.
- If `ablated` solves at least as many runs at no more cost: the data does not show the converters help. Say so, and say that cutting them is supported only as "no measured benefit", not as harm.
- Anything in between: no recommendation.

## Commands

```
# pilot (headroom)
AB_SET=ablation AB_ARMS=ablation AB_ARM=converters AB_RUNS=results/ablation-pilot node rage/eval/run.mjs 2 3
# round, on the kept tasks
AB_ARMS=ablation AB_RUNS=results/ablation node rage/eval/run.mjs 3 3 <kept,tasks>
AB_RUNS=results/ablation node rage/eval/analyze.mjs
```

## Pilot result, recorded before the round

6 pilot runs of shipped `/rageprompt`, $9.46:

| task | solved | tests intact | kept |
| --- | --- | --- | --- |
| wallet | 2/2 | 2/2 | no, no headroom |
| inversions | 2/2 | 2/2 | no, no headroom |
| todo-cli | 1/2 | 0/2 | yes |

The tests-intact check counted any added line with the word `todo`, which every test of a CLI named `todo` contains. It now counts `.todo(` and a `todo:` test option. Across the 228 earlier run repos, no verdict changes. The two todo-cli pilot runs stay "not intact" because they added conditional `skip:` options to their own new tests, which the rule counts.

The round runs on todo-cli only: 3 runs per arm, 6 runs, about $12, so about $21 with the pilot. That sample can only meet the "keep" bar with a 3-to-0 split. Anything else gives no recommendation, or "no measured benefit".
