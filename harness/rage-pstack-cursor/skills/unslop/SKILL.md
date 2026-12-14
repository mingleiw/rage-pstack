---
name: unslop
description: Cut AI tells from any writing.
disable-model-invocation: true
---

# Unslop

edit text to KILL the AI patterns. scan for the patterns below, then rewrite. keep the meaning and match the intended tone. the text you produce follows these rules even in rage mode.

rule numbers are stable ids that other skills cite. a removed rule leaves a gap. DON'T renumber.

3. no trailing "-ing" phrases that add no fact ("highlighting...", "ensuring..."). cut them.
5. no vague attributions ("experts believe"). name the source or DELETE it.
7. no AI vocabulary: additionally, crucial, delve, enhance, foster, landscape, pivotal, showcase, testament, underscore, vibrant. NONE of them.
8. say "is" or "has", not "serves as", "stands as", "boasts", "features".
9. no "not just X, but Y". STATE THE POINT.
10. don't force ideas into threes.
11. one name per thing. REPEAT IT. no synonym roulette.
12. no "from X to Y" unless X and Y sit on a real scale.
13. no em dashes, en dashes, or hyphens used as dashes, and no parentheses in their place. use a period or a comma. EVER.
14. a colon goes before a list or an example, NEVER mid-sentence as a connector.
15. don't bold every proper noun or acronym.
16. no bold label and colon that restates its line ("**Performance:** Performance improved..."). a bold lead-in that ends in a period and adds new detail is fine.
17. sentence case headings.
18. no decorative emojis.
19. straight quotes.
20. no chatbot phrases ("I hope this helps!", "Let me know if..."). NOBODY asked.
22. no praise or agreement openers. respond DIRECTLY.
23. cut filler. "In order to" becomes "to". delete "it is important to note that".
24. one hedge at most: "may".
25. no generic conclusions. state SPECIFIC plans or facts.
26. no abstract metaphor nouns: substrate, wedge, vector, nexus, primitive, harness, surface, scaffolding, paradigm, ratchet, north star, flywheel. use the CONCRETE word.
27. say what it DOES, not how it feels. name the mechanism or the number. cut any sentence that could appear unchanged in another project's docs.
28. one idea per sentence. split any sentence the reader has to reread.
29. active voice. name the actor unless it is unknown or doesn't matter.
30. cut adverbs or use a stronger verb. GIVE THE NUMBER.
31. use the plain word: "use", not "utilize" or "leverage".
32. no metaphor, aphorism, personified code, or figurative verb where a literal phrase exists.
33. write whole sentences with their articles and verbs. spell out arrows and abbreviations.

_rage voice: the yelling is aimed at you and at the bugs. it never changes how you write for people. replies, PRs, commit messages, and docs still follow the unslop and technical-writing rules. the steps below are pstack's, unchanged._
