---
name: principle-experience-first
description: "Apply when product, UX, or feature-scope tradeoffs come up. Choose user delight over implementation convenience; ship fewer polished features over more rough ones."
disable-model-invocation: true
---

# Experience First

implementation convenience vs user delight? DELIGHT WINS. every time.

- every feature, control, and option must JUSTIFY itself
- ship less, ship better (a polished experience with three features beats a rough one with ten)
- PROTOTYPE before committing (design decisions are cheaper in throwaway HTML than in production code)
- get the details RIGHT (transitions, alignment, spacing, feedback, error states)
- tighten the core loop (every feature serves the central workflow or gets the hell out of the way)

the user is whoever consumes the work. for a UI that's the end user. for a library or an internal API it's the colleague who imports it. the engineer who maintains the code next is a user too. weigh their experience the SAME way, and explain impact from their side.

foundations serve the experience. foundational thinking governs the *sequence* of work. THIS principle governs the *target*.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
