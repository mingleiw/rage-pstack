---
name: principle-outcome-oriented-execution
description: "Apply during planned rewrites and migrations with explicit phase boundaries. Converge on the target architecture; don't preserve smooth intermediate states with throwaway compatibility code."
disable-model-invocation: true
---

# Outcome-Oriented Execution

optimize for the intended, VERIFIABLE end state, not for keeping every intermediate state smooth.

**why:** keeping every intermediate step fully stable breeds temporary compatibility code that turns into long-lived debt. converge on the TARGET architecture and prove correctness at explicit verification boundaries.

**core rule:**
- END-STATE INTEGRITY over transitional stability
- intermediate breakage is acceptable ONLY when it's planned, scoped, and reversible

**guardrails:**
- use this for planned rewrites and migrations with explicit phase boundaries. it is NOT an excuse for a mess.
- DECLARE where temporary breakage is acceptable
- keep high-signal checks on the areas you're actively touching while migrating
- require FULL static and runtime verification at plan completion. no partial credit.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
