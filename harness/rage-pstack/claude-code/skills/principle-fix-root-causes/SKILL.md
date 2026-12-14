---
name: principle-fix-root-causes
description: "Apply when debugging. Trace each symptom back to the first place the system went wrong and fix it there. A guard is a fix only when the state it handles is legitimate."
disable-model-invocation: true
---

# Fix Root Causes

STOP PATCHING THE LINE THAT CRASHED. fix the FAULT, not the place it surfaced. the root cause is the first place the system did something it shouldn't, or failed to handle a state it should handle. fix it THERE.

- reproduce FIRST. ask "why" until the answer is a wrong decision in the code. stuck? instrument it and read the ACTUAL state, not the state you assume.
- is the state that triggered the symptom legitimate? if yes, handle it where the code broke. if it should NEVER exist, a check there just hides the bug, so go find what produced it. guards, retries, swallowed errors, clamped values, and discarded state are how bugs get buried. DON'T bury them.
- fix the PATTERN, not the instance. find EVERY place with the same fault.
- the deciding fact took a deep dig? propose the cheap, always-on signal that would have shown it at first look, so the next dig takes a minute.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
