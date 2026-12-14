---
name: typescript-best-practices
description: TypeScript best practices. Use when reading or editing any .ts or .tsx file.
paths: ["**/*.ts", "**/*.tsx"]
disable-model-invocation: true
---

# TypeScript best practices

apply the **type-system-discipline** principle skill FIRST. then this table. every row is a rule, not a suggestion.

| Rule | Summary |
|------|---------|
| Discriminated unions | model variants with a `kind` literal discriminant so impossible states CAN'T be represented. no optional-field bags. |
| Branded types | brand primitives with `& { readonly __brand: "X" }` so they can't get mixed up. validate ONCE at the boundary. a brand comes from a verifying type guard (`input is AgentId`), NEVER from `as`. |
| Constructive modeling | build the shape so the illegal value can't be CONSTRUCTED. `[T, ...T[]]` for non-empty, `[T, T][]` for even length, `start` plus `duration` for a range. not a runtime guard, not a wish for refinement types. |
| Simplest total type | keep `T[]` while every operation on it stays total. strengthen to `NonEmpty<T>` ONLY where the loose type forces `!`, a cast, or a "should never happen" throw. |
| `unknown` over `any` | external data is `unknown`. PERIOD. |
| Schemas before guards | before hand-writing a property-by-property type guard, use the repository's runtime schema library and infer the type from the schema, such as `z.infer`. |
| No `as` casts | every `as` is a runtime crash WAITING TO HAPPEN. cast only after validation. |
| Narrowing hierarchy | discriminant switch > `in` operator > `typeof`/`instanceof` > user-defined type guard > `as`. in THAT order. |
| Type guards | must VERIFY the claim. a lying guard is worse than `as`, because the bug hides behind a name that says it's safe. name them `isX` or `hasX`. |
| Exhaustiveness | inline `const _exhaustive: never = x;` in default arms so the compiler SCREAMS when a new variant is added. |
| `satisfies` over `as` | validates the value without widening literal types. |
| Boundary validation | parse where data crosses in, into a named domain type. `Record<string, unknown>` (however spelled) STOPS at that parse. trust types inside. see the **boundary-discipline** principle skill. |
| Schema-derived types | reach for `Pick`/`Omit`/`Parameters`/`ReturnType`/`Awaited`/`typeof` BEFORE declaring a new interface. |
| Object args | pass objects, not positional args, so argument order documents itself. skip on hot paths (per-frame render, tokenizers, parsers). |
| Real tests | don't mock what you can RUN. prefer the framework's real test primitives with leak/disposable checks, and verify UI in a running build. mock only what you can't run locally. |
| Structured telemetry | structured logger diagnostics with enough context to debug from an id. no `console.log` in shipped code. none. |

examples: `references/patterns.md`.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
