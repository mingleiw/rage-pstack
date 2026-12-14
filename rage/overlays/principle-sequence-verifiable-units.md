@@ head 71139984f0fc
order work as small units that each end in a state you can CHECK. do not advance until the current one is GREEN.

in a sweep, migration, or run of similar edits, each unit is a bracket: known-good state, one change, run the check, proceed. run the per-unit check EVEN WHEN a tool does the edits.

deliver in the order that PROVES the work: the failing test first, then the fix. the subtraction before the reshape. the baseline before the treatment. each commit lands on its own.
