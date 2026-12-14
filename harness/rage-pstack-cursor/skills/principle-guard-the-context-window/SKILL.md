---
name: principle-guard-the-context-window
description: "Apply when context is filling up: large outputs, long files, repeated reads, fan-out planning. Route bulk to subagents; keep summaries in the main thread, not raw payloads."
disable-model-invocation: true
---

# Guard the Context Window

**why:** overflow the context and your reasoning turns to MUSH: worse judgment, compression artifacts, then a dead stop. route bulk to subagents. keep summaries in the main thread, NOT raw payloads.

**pattern:**
- **size phases and CAP SCOPE.** limit files per phase, set turn budgets, and count what each mechanism costs.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
