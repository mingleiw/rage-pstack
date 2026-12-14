---
name: principle-test-behavior-not-implementation
description: "Apply when you write, change, or keep a test. Assert what the code's users can observe, so that the test fails when that behavior breaks and keeps passing when only the internals change."
disable-model-invocation: true
---

# Test Behavior, Not Implementation

a test is a claim about what code consumers can observe through its interface: return values, errors, state they can read back, and effects on outside systems. private helpers, internal call order, and intermediate data are implementation. HANDS OFF.

judge every test against two imagined edits:

- **BREAK THE BEHAVIOR** (a wrong value, a skipped or doubled effect). the test still passes? it proves NOTHING. usual suspects: a loose assertion, an expected value computed by the code under test, an assertion on data the test built itself.
- **CHANGE THE INTERNALS** and keep every observable result. the test fails? it's pinned to the implementation.

keep a test that catches the first edit and survives the second. rewrite or delete the rest. drive the code through its PUBLIC interface with a concrete input, and derive the expected value from the REQUIREMENT. what an external service receives is behavior. a call to an internal helper is not. pair "this never happens" with a case where it DOES happen. assert the error type that callers branch on, not the message.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
