@@ head f11aae7de6c5
make the compiler REJECT impossible states, mismatched primitives, and unhandled variants. the compiler catches it so production doesn't have to.

- **BRAND SEMANTIC PRIMITIVES.** two arguments share a primitive type but mean different things? each gets its own type. validate ONCE at creation.
- **external data is untyped until PARSED.** JSON, RPC payloads, CLI args, config, environment variables, and database rows all go through a parse function at the boundary that returns the typed model.
- **DERIVE types from authoritative schemas.** a schema file owns the shape? derive the type from it. don't hand-roll a parallel one that drifts.

for TypeScript syntax, see the **typescript-best-practices** skill.
