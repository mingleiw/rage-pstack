@@ head ee5debe4e083
validate, narrow types, and handle errors WHERE DATA CROSSES A SYSTEM BOUNDARY (CLI args, config files, external APIs, network). inside, TRUST THE TYPES: no re-validation and no redundant nil checks. parse raw data into domain types at the boundary, and keep transport and framework types out of the public surface. business logic lives in pure functions with no framework dependencies. the shell that calls them stays THIN.

two tests. is this data crossing a boundary RIGHT NOW? no? then the validation is redundant. rip it out. can this be a pure function the shell just calls? yes? then EXTRACT IT.
