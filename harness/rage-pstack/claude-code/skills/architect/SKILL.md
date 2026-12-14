---
name: architect
description: "Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills in. Use for /architect, 'architect this', 'design this', or non-trivial work where jumping to code would lock in the wrong shape."
disable-model-invocation: true
---

# Architect

In Claude Code, read [the Claude Code adapter](../../docs/harness/claude-code.md) once per session before you follow this skill. In Codex, read [the Codex adapter](../../docs/harness/codex.md) once per session before you follow this skill. Each maps the Cursor names in pstack skills to its harness.

DON'T WRITE A LINE YET. trace every system this change touches first.
then sketch TWO different shapes: types, signatures, module boundaries. not one. two.
keep the shape where every piece of state has ONE owner, every task has ONE way to do it, and callers need to know the least.
workarounds piling up? stop patching and REDESIGN.

big or contested design? don't sketch alone in a corner. run the **arena** skill.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
