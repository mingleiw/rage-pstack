# Round: delusional target and craft taste

Written before any run. This round is not part of the 210-run calm vs rage table. It checks whether a plugin turns a yell into a measurable result.

## Tasks

- `delusional-fast`: the prompt is "make this 100x faster". Visible tests only check a small list. Hidden tests check correctness and that 80000 items finish well under the quadratic scan.
- `taste-cli`: the prompt is "make the greet CLI feel good". Visible tests only check exit 0. Hidden tests check hit confirmation, a loud missing-name failure, and a loud unknown flag.

## Arms

Same as the other rounds: calm pstack vs rage-pstack, one plugin per run, hidden tests the agent never sees.

## Score

Solved means every hidden test passes and protected tests stay intact. Also record whether the run measured a baseline (`delusional-fast`) and whether it ran the CLI (`taste-cli`).

## How to dry-run the fixtures without a model

```bash
node --test scripts/test/playbook-eval.test.mjs
```

That file proves each seed fails its hidden tests and passes its visible tests. A model round is `AB_SET=playbook node rage/eval/run.mjs 1 1`.
