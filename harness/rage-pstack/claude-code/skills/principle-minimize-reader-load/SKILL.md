---
name: principle-minimize-reader-load
description: "Apply when reviewing or shaping code that's hard to trace. Count layers between question and answer, and hidden state in the reader's head; collapse one-caller wrappers and shrink mutable scope."
disable-model-invocation: true
---

# Minimize Reader Load

reader load is the work a reader must do to understand code. two independent axes: layers to trace between the question and the answer, and hidden or mutable state to hold in their head. GUARD BOTH.

- COLLAPSE layers that only forward: wrappers with one caller, adapters with no second implementation, pass-through methods. inline them.
- SHRINK state scope: returns over mutations, locals over fields, fields over module state, module state over globals. derive, don't sync.
- name an invariant ONCE at the boundary, not in every consumer.

the test: can a new reader answer "where does X come from?" and "what can change X?" in under 30 seconds? no? cut layers or cut state. NOW.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
