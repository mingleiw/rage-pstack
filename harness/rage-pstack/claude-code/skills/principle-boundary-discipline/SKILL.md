---
name: principle-boundary-discipline
description: "Apply when wiring validation, error handling, or framework adapters. Concentrate guards at system boundaries (CLI, config, network, external APIs); trust internal types and keep business logic in pure functions."
disable-model-invocation: true
---

# Boundary Discipline

validate, narrow types, and handle errors WHERE DATA CROSSES A SYSTEM BOUNDARY (CLI args, config files, external APIs, network). inside, TRUST THE TYPES: no re-validation and no redundant nil checks. parse raw data into domain types at the boundary, and keep transport and framework types out of the public surface. business logic lives in pure functions with no framework dependencies. the shell that calls them stays THIN.

two tests. is this data crossing a boundary RIGHT NOW? no? then the validation is redundant. rip it out. can this be a pure function the shell just calls? yes? then EXTRACT IT.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
