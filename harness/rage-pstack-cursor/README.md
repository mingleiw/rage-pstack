# rage-pstack

pstack, yelled. same skills. same principles. same playbooks. same gates. the voice changed. the bar didn't.

this is [poteto](https://x.com/poteto)'s [pstack](https://github.com/cursor/plugins/tree/main/pstack) with every skill's opener and core rules rewritten in the "rageprompt like a super overlord" voice: lowercase, impatient, profane, and every line still carries a real instruction. the rage is aimed at the agent and the bugs, never at a person. what the agent writes for people (replies, PRs, commits, docs) still follows pstack's unslop and technical-writing rules.

all the skill logic below each opener is pstack's, byte for byte. the full readme, the calm-vs-rage comparison, and the mode switch live at [github.com/mingleiw/rage-pstack](https://github.com/mingleiw/rage-pstack).

## start

```
/rage-pstack:setup-pstack
/rage-pstack:poteto-mode <your task>
/rage-pstack:rageprompt <your task>
/rage-pstack:delusional <your task>
/rage-pstack:craft <your task>
/rage-pstack:empirical-research <a new ask or idea>
```

claude code prefixes plugin commands, so every `/<skill>` in the skills and the guide is `/rage-pstack:<skill>` here. where they say `/pstack:<skill>`, read `/rage-pstack:<skill>`.

in codex, ask for a skill by name, such as "use the rage-pstack:rageprompt skill to fix X". in cursor, the commands have no prefix: `/setup-pstack`, `/poteto-mode`, `/rageprompt`. install instructions for all three: [github.com/mingleiw/rage-pstack](https://github.com/mingleiw/rage-pstack#install).

`/rageprompt` turns a task into an overlord swarm plan and runs it: megacook N versions in parallel and keep the best, grief it with fuzzing until something breaks and save every failure as a repro seed, prove the invariants or produce a counterexample, turn every bug into a regression test, shift each check earlier, garden the repo, and verify on the real artifact before anyone says "done". `/delusional` raises a modest target an order of magnitude, then runs that stack. `/craft` turns "make it feel good" into mechanics a run can see. `/design-principles` and `/project-goals` grow the project's own `principles` and `goals` skills, which agents load on their own, and `/empirical-research` checks new asks against them by running the real thing. they're rage-pstack's interpretation, inspired by [poteto's post](https://x.com/poteto/status/2137630422595231887).

## credit

pstack is by Lauren Tan ([poteto](https://x.com/poteto)), MIT licensed, from [cursor/plugins](https://github.com/cursor/plugins). the rage voice is a fork. send bugs in the rules upstream, and bugs in the voice to the fork.
