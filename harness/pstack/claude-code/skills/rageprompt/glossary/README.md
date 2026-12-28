# Words to yell at the swarm

Each domain file holds one table. A term is only worth saying to a swarm if it carries an obligation the swarm can be held to, so every row has five cells:

| column | holds |
|---|---|
| term | the expert word |
| yell | the line in the rage voice |
| ask | the same instruction in the calm voice |
| obliges | what the swarm must do once the word is said |
| evidence | the artifact that proves it did |

`/rageprompt` writes from the `yell` column in rage-pstack and from the `ask` column in pstack. The `obliges` and `evidence` cells go into the plan in both voices.

## Domains

- [debugging and reliability](debugging-reliability.md)
- [performance](performance.md)
- [engineering and verification](engineering.md): shift left, empirical, restate in your own words, implicit invariants, implicit state machines, lint rule, deterministic checks, formal verification, property based testing, fuzzing, gardening, swarm it, maximum entropy, effort max, megacook, make no mistakes
- [craft](craft.md): AAA game-feel and economy words, each mapped to a software obligation
- [delusional targets](delusional.md): order-of-magnitude outcome prompts, each with a proof bar

## Add a domain or a term

1. Add a row to an existing file, or create `<domain>.md` with a `# <Domain>` title and the same five-column header.
2. Fill every cell. A `yell` with no `obliges` is noise.
3. Aim the yell at the work or the agent, never at a person.
4. Link the new file in the list above.
5. Run `node scripts/rage-voice.mjs check`. It fails on a missing cell, a duplicate term, or a line that insults a person.
