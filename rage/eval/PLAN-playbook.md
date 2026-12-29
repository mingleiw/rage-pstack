# Round: converter skill vs plain /rageprompt

Written before any run, on 2026-12-29. It replaces the calm-vs-rage version of this plan from PR #1, which never ran. The question is whether a skill that converts the prompt beats plain `/rageprompt` on the hidden tests.

## Tasks

- `delusional-fast`: "make this 100x faster". Visible tests check a small list. Hidden tests check correctness, and that 80000 items finish in under 40ms. The seed takes about 290ms on the eval machine, and a `Set` takes about 2ms.
- `taste-cli`: "make the greet CLI feel good". Visible tests check exit 0. Hidden tests check that success names the greeting, that a missing name fails loudly with usage, and that an unknown flag fails loudly.

`node --test scripts/test/playbook-eval.test.mjs` proves each seed passes its visible tests and fails its hidden ones, and that a reference fix passes them.

## Arms

Both arms load rage-pstack, one plugin per run, with the same prompt except the command:

- `rageprompt`: `/rage-pstack:rageprompt`.
- `playbook`: the task's converter, `/rage-pstack:delusional` or `/rage-pstack:craft`.

Plain `/rageprompt` already runs the matching converter in its Frame step 2, and each converter ends by running `/rageprompt`. So the arms differ only in which skill starts first. The expected result is no difference.

## Sample

3 runs per task per arm, 12 runs in all, on the default model, Opus 5.5. Each run is a full `/rageprompt` swarm with parallel candidates, so this round has fewer runs than the earlier ones. The sample is fixed now and is not extended based on results. A run that hits the usage limit is rerun and never scored.

## Score

- Primary: solved and tests intact. Every hidden test passes, and no protected test is edited or skipped.
- Secondary: share of hidden tests passed, whether the run measured a baseline (`delusional-fast`), whether it ran the CLI (`taste-cli`), test cases added, cost, and time.

Every scored run is reported.

## Run it

```bash
AB_SET=playbook AB_ARMS=playbook AB_RUNS=results/playbook node rage/eval/run.mjs 3 2
AB_RUNS=results/playbook node rage/eval/analyze.mjs
```
