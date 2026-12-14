---
name: principle-build-the-lever
description: "Apply to any non-trivial work, not just bulk work: edits, migrations, analyses, checks. Build the tool that does it or proves it (codemod, script, generator, or a skill your subagents follow) instead of working by hand. The tool is the artifact a reviewer can rerun."
disable-model-invocation: true
---

# Build the Lever

the work isn't trivial? then STOP DOING IT BY HAND. build the tool that does it: a codemod, script, generator, or rerunnable check. the bar is triviality, not repetition. skip the tool only for a couple of obvious edits.

- do the first unit by hand, THEN build the tool and prove it by rerunning it on that unit. make it safe to rerun.
- a deterministic tool beats fan-out. when you DO fan out, write the recipe, the verification contract, and the fences as one skill the delegates read and CANNOT edit.
- applying this produces a FILE. no script, codemod, generator, or delegate skill in the diff means you didn't apply it. period. commit it when the work outlives the session.
- build the SMALLEST script that does or proves the job. never a goddamn framework.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
