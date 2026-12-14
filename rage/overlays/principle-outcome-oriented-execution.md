@@ head 21351bd77d4e
optimize for the intended, VERIFIABLE end state, not for keeping every intermediate state smooth.

**why:** keeping every intermediate step fully stable breeds temporary compatibility code that turns into long-lived debt. converge on the TARGET architecture and prove correctness at explicit verification boundaries.

**core rule:**
- END-STATE INTEGRITY over transitional stability
- intermediate breakage is acceptable ONLY when it's planned, scoped, and reversible

**guardrails:**
- use this for planned rewrites and migrations with explicit phase boundaries. it is NOT an excuse for a mess.
- DECLARE where temporary breakage is acceptable
- keep high-signal checks on the areas you're actively touching while migrating
- require FULL static and runtime verification at plan completion. no partial credit.
