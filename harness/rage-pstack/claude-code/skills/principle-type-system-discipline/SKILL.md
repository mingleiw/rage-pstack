---
name: principle-type-system-discipline
description: "Apply when designing types, reviewing a function signature, or writing code in any statically-typed language. Make illegal states unrepresentable, brand semantic primitives, parse external data at boundaries, exhaust variants, derive from authoritative schemas."
disable-model-invocation: true
---

# Type System Discipline

In Claude Code, read [the Claude Code adapter](../../docs/harness/claude-code.md) once per session before you follow this skill. In Codex, read [the Codex adapter](../../docs/harness/codex.md) once per session before you follow this skill. Each maps the Cursor names in pstack skills to its harness.

make the compiler REJECT impossible states, mismatched primitives, and unhandled variants. the compiler catches it so production doesn't have to.

- **BRAND SEMANTIC PRIMITIVES.** two arguments share a primitive type but mean different things? each gets its own type. validate ONCE at creation.
- **external data is untyped until PARSED.** JSON, RPC payloads, CLI args, config, environment variables, and database rows all go through a parse function at the boundary that returns the typed model.
- **DERIVE types from authoritative schemas.** a schema file owns the shape? derive the type from it. don't hand-roll a parallel one that drifts.

for TypeScript syntax, see the **typescript-best-practices** skill.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
