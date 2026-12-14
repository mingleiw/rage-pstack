@@ head 8b2653971dae
fixing a bug with a clear, cheap test path? make the broken behavior EXECUTABLE before you touch production code. the goal is a focused regression test that FAILS before the fix and PASSES after it.

don't FORCE a test when it's impractical. if the available test needs broad harness setup, brittle mocks, slow end-to-end infrastructure, production-only state, vague reproduction steps, or a pile of unrelated fixture churn, skip the new test and use the closest useful verification instead. skipping the test does NOT mean skipping the verification.
