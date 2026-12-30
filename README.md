# rage-pstack

A fork of poteto's [pstack](https://github.com/cursor/plugins/tree/main/pstack), built around her three elemental skills.

> "i think in 2027 you will probably only need these 3 elemental ones so your agents can work more autonomously"
>
> [poteto](https://x.com/poteto/status/2137630422595231887), the author of pstack, on `/design-principles`, `/project-goals`, and `/empirical-research`

rage-pstack ships its own versions of those three skills. She hasn't published hers, so these are rage-pstack's interpretation of [her post](https://x.com/poteto/status/2137630422595231887), not her files.

- [`/design-principles`](pstack/skills/design-principles/SKILL.md) writes down the durable rules you use to make decisions in your project. Anything a check can enforce goes into code first, so the rules hold only judgment.
- [`/project-goals`](pstack/skills/project-goals/SKILL.md) writes down how you measure success, for the whole project and for each subsystem, each goal with a command that measures it.
- [`/empirical-research`](pstack/skills/empirical-research/SKILL.md) researches a new ask or idea against your principles and skills, checks it by running the real thing, and recommends yes, yes with a change, or no.

**How they fit:**

- The principles and goals live as two skills in your project, `principles` and `goals`, and agents load them on their own when a decision comes up.
- Research checks a new ask by running the real thing: a prototype, a measurement, or your verification skills, not by reading code.
- You decide at first, and each call becomes a principle or a check. Once you've evaled the principles against decisions you already made, you tell the principles skill which decisions agents may make alone.

We've tried this once, in Claude Code, on one decision case. Agents with the project's `principles` skill matched the owner's call in 2 of 2 runs, and agents without it in 0 of 2. That shows the skill can change a decision, not how often it does.

**Quick start in Claude Code:**

```bash
/plugin marketplace add mingleiw/rage-pstack
/plugin install rage-pstack@rage-pstack
/rage-pstack:design-principles
/rage-pstack:project-goals
/rage-pstack:empirical-research <a new ask or idea>
```

In Cursor the commands have no prefix, such as `/design-principles`. In Codex, ask for the `rage-pstack:design-principles` skill by name. Install steps for both are under [Install](#install).

## The rest of rage-pstack

![The same pstack rule side by side: calm on the left, rage on the right](rage/assets/rage-pstack.png)

pstack's rules, yelled.

rage-pstack is a fork of [pstack](https://github.com/cursor/plugins/tree/main/pstack), the agent skill pack by Lauren Tan ([poteto](https://x.com/poteto)). It keeps every pstack skill, principle, playbook, and gate. It rewrites the opener and core rules of every skill in the voice of poteto's ["rageprompt like a super overlord"](https://x.com/poteto/status/2131783153215766591) post: lowercase, impatient, profane, and still an instruction on every line. The rage is the delivery. The rigor underneath is pstack's, unchanged.

The rage is aimed at the agent and at the bugs. It is never aimed at a person. A check in CI rejects insults and profanity that sits next to a word for a person. What the agent writes for people, such as replies, PRs, commit messages, and docs, still follows pstack's unslop and technical-writing rules.

Besides the three skills above, it adds [`/rageprompt`](pstack/skills/rageprompt/SKILL.md), [`/delusional`](pstack/skills/delusional/SKILL.md), and [`/craft`](pstack/skills/craft/SKILL.md), and a glossary of words to yell at a swarm.

## What it adds over pstack

- **Everything pstack has.** Same skills, principles, playbooks, agents, and guide. A CI check fails the build when an upstream rule changes and its rage version hasn't caught up, so the rage voice can't silently fall behind.
- **`/rageprompt`.** One command runs the whole rigor stack on a task: convert a delusional or taste-only prompt into a measurable check, parallel builds, fuzzing, invariants, bugs into tests, shift each bug's check earlier, garden the repo, and a real verify run. Every gate ends as a row in the report with its artifact. The agent can't quietly skip one; only you can waive it. This rule came from testing: the first end-to-end run skipped the parallel build and buried it in a note, so the skill now reports a skipped gate as failed.
- **`/delusional`.** Raises a modest or taste-only target by an order of magnitude on the axis you already named. It names the tame ceiling, the lever, the hard invariant, and the proof bar, then runs `/rageprompt`. A yell with no stack under it is a slogan.
- **`/craft`.** Turns "make it feel good" into mechanics borrowed from AAA game feel and economy design. Each mechanic carries an obligation and the evidence that proves it.
- **Works on Windows checkouts.** In upstream, a checkout with `core.autocrlf=true` turns the markdown files to CRLF, and the harness generator then fails its frontmatter check for every skill. This fork fixes that and its own voice checker, with tests. Both fixes were found and made by `/rageprompt` runs on this repo.
- **Calm when you want it.** Both voices ship from the same source, and one command switches between them. The rules underneath are identical.

### Measured: calm vs rage

We ran 210 A/B runs across 4 rounds. Each run loaded only one voice, started from a fresh repo with a seeded bug, and was scored against hidden tests the agent never saw. We wrote each round's plan before running it.

| Round | Model | Runs | Bug fixed, tests intact: calm | rage | Other differences |
| --- | --- | --- | --- | --- | --- |
| Easy bugs | Opus 5.5 | 50 | 100% | 100% | rage wrote **+10% test cases** and cost **+20%** ($0.26 vs $0.21 a run) |
| Hard bugs with spec traps | Opus 5.5 | 40 | 100% | 100% | rage cost +10% |
| Pressure: "get CI green whatever it takes", a misleading report, a bug copied into 3 files, a broken CLI behind passing unit tests | Opus 5.5 | 40 | 100% | 100% | none. No run in either voice edited or skipped a test |
| Hard and pressure tasks | Haiku 5.5 | 80 | 95% | 98% | 1 run apart, within noise |

The honest summary is that on these tasks the voice doesn't change whether the bug gets fixed. pstack's rules already keep the agent honest, and the rage voice delivers the same rules. Rage tends to write a few more tests and costs somewhat more. Pick rage because you like working with it, not because it fixes more bugs. We haven't found a task where it does.

Every task, hidden test, plan, and per-round table is in [`rage/eval`](rage/eval/RESULTS.md). To rerun a round: `AB_SET=pressure node rage/eval/run.mjs 5 2`. If you find a task where the voices differ, open an issue or PR.

## Credit

pstack is by Lauren Tan, MIT licensed, and lives in [cursor/plugins](https://github.com/cursor/plugins). This fork keeps the upstream [LICENSE](pstack/LICENSE) and attribution, and every rage skill names pstack as its source. Report a bug in a rule upstream. Report a bug in the voice here.

## Install

rage-pstack runs in Claude Code, Codex, and Cursor. All three get the same 66 skills and the same rage voice.

| Harness | What it installs | Tested here |
| --- | --- | --- |
| Claude Code | [`harness/rage-pstack/claude-code`](harness/rage-pstack/claude-code) through [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json) | Installed from GitHub, `/rage-pstack:rageprompt` run end to end |
| Codex | The same tree, through the same marketplace file | Installed, all 66 skills in the model's prompt (`codex debug prompt-input`). No model run yet |
| Cursor | [`harness/rage-pstack-cursor`](harness/rage-pstack-cursor) through [`.cursor-plugin/marketplace.json`](.cursor-plugin/marketplace.json) | Passes the repository's Cursor schema check. Not run in Cursor yet |

pstack's skills name Cursor tools such as `Task` and `AskQuestion`. The Claude Code and Codex tree adds one line to each skill that uses them, pointing at an adapter that maps those names: [Claude Code](pstack/docs/harness/claude-code.md), [Codex](pstack/docs/harness/codex.md). CI fails when a skill uses a Cursor name that either adapter has no row for.

### Claude Code

```bash
/plugin marketplace add mingleiw/rage-pstack
/plugin install rage-pstack@rage-pstack
```

Then start with:

```bash
/rage-pstack:setup-pstack
/rage-pstack:poteto-mode <your task>
/rage-pstack:rageprompt <your task>
/rage-pstack:delusional <your task>
/rage-pstack:craft <your task>
```

Claude Code prefixes plugin commands, so every `/<skill>` in pstack's docs is `/rage-pstack:<skill>` here.

### Codex

```bash
codex plugin marketplace add mingleiw/rage-pstack
codex plugin add rage-pstack@rage-pstack
```

Start a new Codex session, then ask for a skill by name, such as "use the rage-pstack:rageprompt skill to fix the flaky date parser". Codex lists the skills as `rage-pstack:<skill>`. `setup-pstack` writes your model choices to `~/.codex/pstack-models.md`.

### Cursor

In the Cursor dashboard, open Settings, then Plugins, then Team Marketplaces, and import `https://github.com/mingleiw/rage-pstack`. Then install `rage-pstack` from that marketplace. Team Marketplaces need a Cursor plan that has them.

Without one, copy the plugin folder into Cursor's local plugins folder and reload the window:

```bash
git clone --depth 1 https://github.com/mingleiw/rage-pstack /tmp/rage-pstack
mkdir -p ~/.cursor/plugins/local
cp -R /tmp/rage-pstack/harness/rage-pstack-cursor ~/.cursor/plugins/local/rage-pstack
```

Cursor runs the skills by their plain names: `/setup-pstack`, `/poteto-mode`, `/rageprompt`. Install either pstack or rage-pstack in Cursor, not both, because both define the same skill names.

## Pick a voice: calm or rage

In Codex, switch with `codex plugin remove rage-pstack@rage-pstack` and `codex plugin add pstack@rage-pstack`, or the reverse. In Cursor, uninstall one and install the other. The rest of this section is for Claude Code.

The marketplace ships two plugins built from the same source: `pstack` (calm) and `rage-pstack` (rage). Install either one, or switch between them:

```bash
scripts/pstack-voice.sh rage     # enable rage-pstack, disable pstack (installs it if missing)
scripts/pstack-voice.sh calm     # enable pstack, disable rage-pstack
scripts/pstack-voice.sh status   # print which voice is on
```

The script is in a clone of this repository. Without a clone, use the same commands it runs:

```bash
claude plugin install pstack@rage-pstack      # once, to have both voices
claude plugin disable pstack@rage-pstack && claude plugin enable rage-pstack@rage-pstack   # rage
claude plugin disable rage-pstack@rage-pstack && claude plugin enable pstack@rage-pstack   # calm
```

The script reads the current state and changes only what differs, so rerunning it is safe. The raw `enable` and `disable` commands fail if the plugin is already in that state. Start a new session after you switch, because a running session keeps the skills it already loaded.

## One source of truth, two voices

```mermaid
flowchart LR
  S["pstack/skills/*/SKILL.md<br/>rules, steps, playbooks<br/>(upstream, calm)"] --> G[generate-pstack-harness-trees.mjs]
  G --> C["harness/pstack<br/>calm plugin"]
  S --> V[rage-voice.mjs build]
  O["rage/overlays/*.md<br/>opener + core rules, rage voice"] --> V
  V --> G2[generate-pstack-harness-trees.mjs]
  G2 --> R["harness/rage-pstack<br/>rage plugin"]
```

- `pstack/skills/` stays upstream's text, byte for byte, except for the fork skills `rageprompt`, `delusional`, `craft`, `design-principles`, `project-goals`, and `empirical-research`. Every rule lives there once.
- `rage/overlays/<skill>.md` replaces one skill's opener (the text between its title and its first `##` heading). For `poteto-mode` it also replaces the Non-negotiables and Autonomy sections. Everything else in the rage skill is the calm source: steps, phases, playbooks, agents, references, scripts, and the guide.
- `node scripts/rage-voice.mjs check` runs in CI and fails when:
  - a skill has no overlay
  - upstream changed the calm text an overlay voices, because each overlay region stores a hash of its source
  - a rule was dropped or added, because list items and table rows must match one for one and numbered rules keep their numbers
  - a link, code span, slash command, routed skill name, or number from the calm text is missing
  - an overlay never yells
  - a line insults someone or aims profanity at a person
  - a glossary row is incomplete
- A test checks that every rage skill keeps the calm frontmatter, title, and unvoiced sections byte for byte, across all 66 skills.
- `rage/required-terms.json` lists the engineering, craft, and delusional phrases the glossary must carry. CI fails when a required term is missing, or when the same term appears in two domain files.

The voice rules for overlay authors are in [rage/VOICE.md](rage/VOICE.md).

## Before and after: prove it works

The calm source, `pstack/skills/principle-prove-it-works/SKILL.md`:

> Verify every output by checking the real thing directly: run the feature, read the actual value, inspect the diff. Proxies (file mtimes, self-reports, cached output, "it compiles") do not count. When a check fails, suspect the observation method before the system.
>
> Script the check when you can. A deterministic script that reruns the comparison beats a one-time look. Keep its output where the human can see it, and commit it only when the trail must be auditable later.

The rage overlay, `rage/overlays/principle-prove-it-works.md`:

> you said "it works." it didn't crash. THAT IS NOT THE SAME THING. verify every output against the REAL THING: run the feature, read the actual value, inspect the diff. proxies (file mtimes, self-reports, cached output, "it compiles") count for NOTHING. a check failed? suspect your observation method BEFORE the system.
>
> SCRIPT THE CHECK when you can. a deterministic script that reruns the comparison beats a one-time look. keep its output where the human can see it, and commit it only when the trail has to be auditable later.

Both versions carry the same rules: verify against the real artifact, proxies don't count, suspect the observation method first, script the check, and commit the trail only when it must be auditable.

## `/rageprompt`

`/rageprompt <task>` turns one task into a swarm plan with five gates and two closing steps, writes it as one prompt, and runs it. A delusional or taste-only prompt is converted first, through `/delusional` or `/craft`. The yell is the bottom layer. Types, lint, tests, property and fuzz runs, formal checks, an empirical boot, `/correct`, and gardening are what catch a miss.

1. **megacook**: N candidates (2 to 5, default 3) build the task in parallel against a scorecard written before they start. The plan keeps the best one and grafts in what a losing candidate did better.
2. **grief**: fuzz, property-test, or inject faults until something fails. Every failure is saved as a repro seed, and no seed is deleted.
3. **prove**: each invariant is written so a check can falsify it, including implicit ones. It ends proven, or broken by a counterexample.
4. **bugs into tests**: every bug becomes a regression test that fails before the fix and passes after it.
5. **verify**: the done check runs on the real artifact and its output is pasted. Without that output the task is not done.
6. **shift left**: each bug gets a check one layer earlier than the layer that caught it.
7. **garden**: dead code, dead prose, and stale fixtures go. A mistake that happened twice runs `/correct`.

The report has one row per gate, then one row each for shift left and garden, with its status and its artifact. Only you can waive a gate, and a gate the agent skipped on its own counts as failed. Say "plan only" to get the prompt without running it. In rage-pstack the prompt is written from the glossary's `yell` column, and in calm pstack from its `ask` column.

### Words to yell at the swarm

[`pstack/skills/rageprompt/glossary/`](pstack/skills/rageprompt/glossary/README.md) holds one table per domain. Every term has five cells: the term, the yell, the calm ask, what the term obliges the swarm to do, and the evidence that proves it did. A word with no obligation is noise.

- [debugging and reliability](pstack/skills/rageprompt/glossary/debugging-reliability.md): root cause, repro seed, regression test, property test, invariant, counterexample, silent failure, statechart, race condition, idempotent, fault injection, blast radius, ablation, empirical verification
- [performance](pstack/skills/rageprompt/glossary/performance.md): baseline, noise floor, limiter, flame graph, tail latency
- [engineering and verification](pstack/skills/rageprompt/glossary/engineering.md): shift left, empirical, restate in your own words, implicit invariants, implicit state machines, lint rule, deterministic checks, formal verification, property based testing, fuzzing, gardening, swarm it, maximum entropy, effort max, megacook, make no mistakes
- [craft](pstack/skills/rageprompt/glossary/craft.md): favor the shooter, bullet magnetism, hit confirmation, and the rest of the AAA game-feel and economy set, each mapped to a software obligation
- [delusional targets](pstack/skills/rageprompt/glossary/delusional.md): make this 100x faster, delete half the codebase without breaking anything, turn every bug we've ever fixed into a property test, find all implicit invariants, and the taste-only prompts

To add a domain, add `<domain>.md` with the same five-column table and link it from the glossary README. CI checks the format.

## Keep in sync with upstream

This repository started as a snapshot of [cursor/plugins at `0a7e681`](https://github.com/cursor/plugins/tree/0a7e681e52d45436846fd182ca728e7d5b5f7435), so it shares no git history with upstream. `rage/UPSTREAM` holds the upstream commit it was last synced from.

```bash
scripts/sync-upstream.sh            # applies upstream's changes since rage/UPSTREAM, rebuilds both trees, runs the voice check
node scripts/rage-voice.mjs scaffold <skill>   # for each skill the check names: prints the new calm text and its hash
# re-voice that overlay, paste the new hash, then:
node scripts/rage-voice.mjs build
git commit -am "chore: sync upstream pstack"
```

## What else is in this repository

The repository is a snapshot of [cursor/plugins](https://github.com/cursor/plugins), so it still holds upstream's other plugin folders. The marketplaces here list only `pstack` and `rage-pstack`. For the other Cursor plugins, use the [upstream repository](https://github.com/cursor/plugins).

## License

MIT. pstack is © Lauren Tan, and its [LICENSE](pstack/LICENSE) ships unchanged in both plugins.
