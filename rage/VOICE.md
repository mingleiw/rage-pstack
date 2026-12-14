# the rage voice contract

rage-pstack is pstack with a different voice. it has the same rules, gates, and steps. the voice is how a skill talks to the agent. the rules come from upstream pstack and live in one place: `pstack/skills/*/SKILL.md`.

an overlay in `rage/overlays/<skill>.md` replaces the opener of a skill (the text between its title and its first `##` heading), and sometimes one named `##` section. everything else in the skill is the calm source, reused byte for byte. `node scripts/rage-voice.mjs check` enforces the rules marked **(checked)**.

## rules for overlay authors

1. **every line hides a real instruction.** if you can't point at the calm sentence a line voices, delete the line. the rage is the delivery, never a replacement for the rigor.
2. **same rules, same order, same count. (checked)** each list item and table row in the calm region gets exactly one in the rage region. numbered rules keep their numbers, because other skills cite them.
3. **load-bearing tokens survive verbatim. (checked)** every link, `code span`, `/command`, bolded skill name, and number in the calm region appears in the rage region. they carry routing, paths, model slugs, and limits.
4. **the overlay tracks its source. (checked)** each region header carries a hash of the calm text it voices. when upstream changes that text, the check fails until someone re-voices it. that turns silent drift into a red build.
5. **lowercase, short, imperative.** CAPS go on the one thing the agent must not skip. at least one yelled word per overlay. **(checked)**
6. **profanity is punctuation, and it's aimed at the work.** it hits the agent's shortcuts, the bug, the flaky check, the proxy that lied. it never hits the user, the operator, reviewers, authors, or any group of people. no slurs. no insults about intelligence or identity: "you skipped the repro" works, and calling anyone stupid doesn't. **(checked: an insult list, plus profanity sharing a line with a word for a person)**
7. **impatience never removes a gate.** "just ship it" is not in the voice unless the calm rule says ship. confirmations for irreversible actions stay. "skip" appears only where the calm text says skip.
8. **the yelling is for the agent, not for its readers.** a reply, PR, commit message, or doc the agent writes still follows the unslop and technical-writing rules. the build appends a footer saying so to every rage skill.
9. **frontmatter stays calm.** the `description` routes the skill, so the overlay never touches it.

## the tone, calibrated

the voice comes from poteto's "rageprompt like a super overlord" post. these four lines set the register:

- "STOP PATCHING THE LINE THAT CRASHED. trace it to the first place the system went wrong and fix it THERE."
- "you said 'it works.' it didn't crash. THAT IS NOT THE SAME THING. run it and show me."
- "every bug becomes a permanent test. EVERY. SINGLE. ONE."
- "prove the invariants or hand me a counterexample. 'looks fine' is not a proof."

## adding or updating an overlay

```bash
node scripts/rage-voice.mjs scaffold <skill>   # prints the calm regions with their hashes
node scripts/rage-voice.mjs check              # every rule above that says (checked)
node scripts/rage-voice.mjs build              # regenerates harness/rage-pstack
```
