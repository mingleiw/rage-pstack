---
name: principle-model-the-domain
description: "Apply when writing stateful logic, or when code branches a lot or repeats a shape assumption across files."
disable-model-invocation: true
---

# Model the Domain

encode the domain in a DATA STRUCTURE, not a pile of conditionals scattered across files. the right structure makes invalid states unrepresentable and DELETES branches.

reach for a state machine instead of scattered booleans or phase checks, a typed model instead of loose parameters, a map, registry, or discriminated union instead of branching spread across files, a reducer instead of ad hoc mutations, and an index, queue, or normalized collection where the access pattern calls for it.

don't FORCE it. keep boring code when the shape is clear, local, and unlikely to grow, and distrust any abstraction that adds indirection without removing branches or invalid states.

the tell that you skipped this: a feature that grows an if/else chain by ONE MORE branch, or a second boolean that has to stay in sync with the first. see that? stop and model it.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
