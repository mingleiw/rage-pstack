---
name: principle-migrate-callers-then-delete-legacy-apis
description: "Apply when introducing a new internal API while old callers still exist. Migrate callers and delete the old API in the same wave instead of preserving compatibility layers."
disable-model-invocation: true
---

# Migrate Callers Then Delete Legacy APIs

new internal API, old callers still around? migrate the callers and DELETE the old API in the SAME wave. no compatibility layer left behind to rot.

- update tests to assert the NEW contract, and delete tests that only protect pre-refactor implementation details

**when this applies:**
- no external users depend on backward compatibility
- the project can absorb coordinated breaking changes
- the new API is part of a simplification or refactor initiative

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
