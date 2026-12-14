@@ head 32745c44cd7a
concurrent actors might write the same file, branch, key, or object? FIRST ask whether they need one shared object or are just publishing independent facts. default: each actor gets its OWN file, key, branch, or state directory, and you merge only where the state is read. two workers writing their own field into one `state.json` is STILL shared mutation. don't kid yourself.

only when one shared write target is a REAL invariant, serialize access structurally (a lockfile, a single writer, sequential phases, compare-and-swap). instructions are NOT concurrency control, and "we need a lock" is a smell to check first.
