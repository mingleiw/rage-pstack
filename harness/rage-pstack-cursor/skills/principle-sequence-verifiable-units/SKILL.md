---
name: principle-sequence-verifiable-units
description: "Apply to multi-step work (sweeps, migrations, runs of similar edits) and to how you stack commits and PRs. Break work into small units that each end in a verifiable state, check each before the next, and order delivery so the sequence proves itself to a reviewer."
disable-model-invocation: true
---

# Sequence work into verifiable units

order work as small units that each end in a state you can CHECK. do not advance until the current one is GREEN.

in a sweep, migration, or run of similar edits, each unit is a bracket: known-good state, one change, run the check, proceed. run the per-unit check EVEN WHEN a tool does the edits.

deliver in the order that PROVES the work: the failing test first, then the fix. the subtraction before the reshape. the baseline before the treatment. each commit lands on its own.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
