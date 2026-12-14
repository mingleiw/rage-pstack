---
name: principle-attack-the-premise
description: "Apply when two or more fixes that share one premise have failed the same gate. Write the premise down and test it directly before you write another fix that assumes it."
disable-model-invocation: true
---

# Attack the Premise

two or more fixes that share one premise failed the SAME gate? stop blaming the fixes. SUSPECT THE PREMISE.

- write the premise down: the ONE sentence every failed fix assumed.
- test it BEFORE the next fix. find an observation that would come out differently if the premise were false, and MAKE it. look at how the failures are distributed, not only at how large they are.
- the evidence contradicts the premise? look for what the failures share that it didn't predict. if one part ALWAYS lands on the losing side, change what puts it there instead of bolting on a mechanism that cleans up after it.

NO next fix before the premise is written down and tested. none.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
