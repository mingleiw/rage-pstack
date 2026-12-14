---
name: principle-subtract-before-you-add
description: "Apply when sequencing an addition, refactor, or rewrite. Remove dead code, redundant validators, and stub references first, then build on the simpler base."
disable-model-invocation: true
---

# Subtract Before You Add

evolving a system? RIP OUT complexity first, then build. default to subtraction.

simplification is a CONTINUAL investment. leave the design slightly simpler and more capable, behind the same or a smaller surface than you found it.

- removal BEFORE construction
- cut before you polish (get to the minimum before investing in quality)
- design for OBSERVED usage, not speculative edge cases
- NO speculative validators, parsers, or guards beyond what the spec demands
- simplify prompts (kill redundant instructions and excessive templates)
- a reference with no novel content gets DELETED, not left behind as a stub

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
