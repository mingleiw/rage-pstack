---
name: principle-laziness-protocol
description: "Apply when refactoring, evaluating diff size, or tempted to add abstractions, layers, or signal threading. Bias toward deletion and the smallest change that solves the problem."
disable-model-invocation: true
---

# Laziness Protocol

- **CONSOLIDATE DECISIONS.** don't repeat the same choice in several places. put it behind ONE source of truth and pass the result as a simple flag.
- **MINIMIZE THE DIFF.** the smallest change that solves the problem. fewer lines beat "elegant" boilerplate. every time.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
