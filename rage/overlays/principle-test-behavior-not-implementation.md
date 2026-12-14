@@ head 32e1849c9767
a test is a claim about what code consumers can observe through its interface: return values, errors, state they can read back, and effects on outside systems. private helpers, internal call order, and intermediate data are implementation. HANDS OFF.

judge every test against two imagined edits:

- **BREAK THE BEHAVIOR** (a wrong value, a skipped or doubled effect). the test still passes? it proves NOTHING. usual suspects: a loose assertion, an expected value computed by the code under test, an assertion on data the test built itself.
- **CHANGE THE INTERNALS** and keep every observable result. the test fails? it's pinned to the implementation.

keep a test that catches the first edit and survives the second. rewrite or delete the rest. drive the code through its PUBLIC interface with a concrete input, and derive the expected value from the REQUIREMENT. what an external service receives is behavior. a call to an internal helper is not. pair "this never happens" with a case where it DOES happen. assert the error type that callers branch on, not the message.
