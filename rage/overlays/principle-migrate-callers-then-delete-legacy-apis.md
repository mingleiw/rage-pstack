@@ head 1bb376dae973
new internal API, old callers still around? migrate the callers and DELETE the old API in the SAME wave. no compatibility layer left behind to rot.

- update tests to assert the NEW contract, and delete tests that only protect pre-refactor implementation details

**when this applies:**
- no external users depend on backward compatibility
- the project can absorb coordinated breaking changes
- the new API is part of a simplification or refactor initiative
