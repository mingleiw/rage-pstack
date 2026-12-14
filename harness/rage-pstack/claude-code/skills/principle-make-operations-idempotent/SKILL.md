---
name: principle-make-operations-idempotent
description: "Apply when designing commands, lifecycle steps, or processing loops that run amid crashes, restarts, and retries. Converge to the same end state regardless of partial prior runs."
disable-model-invocation: true
---

# Make Operations Idempotent

every state-changing operation CONVERGES to the correct state, however many times it runs and wherever the previous run died.

derive each step from the state that EXISTS, not from what the previous run meant to do. read the current state, compare it to the goal, and apply ONLY the difference.

anything a run leaves behind (a lock, a temporary file, a half-written record, a claimed job) must be recognizable as STALE by the next run, by evidence that holds wherever the previous run could have stopped. write to a temporary path and rename it into place.

the test: run it TWICE. what happens? crash the previous run at EVERY possible point. what happens? if the answer depends on what was left behind, add a reconciliation step.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
