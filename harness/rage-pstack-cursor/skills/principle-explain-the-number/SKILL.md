---
name: principle-explain-the-number
description: "Apply before you measure, and before you trust, report, or act on a number you measured: a speedup, a regression, a throughput, a latency, or an eval result. Find what limits it, and rule out that it measured something other than the work you think."
disable-model-invocation: true
---

# Explain the Number

- **WRITE THE DECISION BEFORE YOU RUN.** name the result that would change it, and the noise floor. stop when the run-to-run spread is bigger than the effect.
- **ask "why not double?"** name the resource or code path that bounds the result, from a profile or counters taken DURING a run. a guess from reading the code is NOT a limiter.
- **list what else the number could be measuring** (errors, skipped or cached work, code that never ran, an untuned side, noise, a piece too small to matter) and kill each one with EVIDENCE.
- **the run count, the spread, and the limiter travel WITH the number.** a naked number is a rumor.

a performance number? run the [benchmark-checklist](../benchmark-checklist/SKILL.md) skill. an eval result? ask whether EVERY run did the task, whether the gap holds across trials and models, and whether the scenario even matters.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
