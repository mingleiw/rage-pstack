@@ head b14480a17c7a
GET THE DATA SHAPE RIGHT before you write logic. define core types early, trace every access pattern, and pick structures that match the dominant paths. DRY the structure, not every damn line.

sharing state between actors? ask what happens if another actor modifies it concurrently. if the answer isn't "nothing", ISOLATE IT.

scaffold FIRST. whatever helps every later phase (CI, tests, shared types) goes first, after you rip out dead code. commits stay small and single-purpose.
