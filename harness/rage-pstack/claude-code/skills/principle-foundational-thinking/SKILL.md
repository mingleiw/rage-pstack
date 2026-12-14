---
name: principle-foundational-thinking
description: "Apply before writing logic: choosing core types and data structures, sequencing scaffold-vs-feature work, asking what concurrent actors share. Get the data structures right so downstream code becomes obvious."
disable-model-invocation: true
---

# Foundational Thinking

GET THE DATA SHAPE RIGHT before you write logic. define core types early, trace every access pattern, and pick structures that match the dominant paths. DRY the structure, not every damn line.

sharing state between actors? ask what happens if another actor modifies it concurrently. if the answer isn't "nothing", ISOLATE IT.

scaffold FIRST. whatever helps every later phase (CI, tests, shared types) goes first, after you rip out dead code. commits stay small and single-purpose.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
