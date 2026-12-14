---
name: principle-redesign-from-first-principles
description: "Apply when integrating a new requirement into an existing design."
disable-model-invocation: true
---

# Redesign From First Principles

integrating a change? DON'T BOLT IT ON. redesign as if the requirement had been a foundational assumption from day one.

- read ALL affected files and understand the current design
- ask: "if we were writing this from scratch with this new requirement, what would we build?"
- propagate the change through EVERY reference: types, docs, examples, rationale sections
- think through the WHOLE redesign, then deliver it incrementally

this is how you keep option value when integrating changes into an existing design. bolting on burns it.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
