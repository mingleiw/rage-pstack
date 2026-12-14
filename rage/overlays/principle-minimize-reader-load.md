@@ head 60f72714b650
reader load is the work a reader must do to understand code. two independent axes: layers to trace between the question and the answer, and hidden or mutable state to hold in their head. GUARD BOTH.

- COLLAPSE layers that only forward: wrappers with one caller, adapters with no second implementation, pass-through methods. inline them.
- SHRINK state scope: returns over mutations, locals over fields, fields over module state, module state over globals. derive, don't sync.
- name an invariant ONCE at the boundary, not in every consumer.

the test: can a new reader answer "where does X come from?" and "what can change X?" in under 30 seconds? no? cut layers or cut state. NOW.
