@@ head b9aef3dd25eb
bundled skills live at `../<name>/SKILL.md` from this file. put this file's ABSOLUTE path in every `poteto-agent` prompt. every one. a worker that can't find the skills is working blind.

@@ section Non-negotiables 4bb24a4f576e
the Principles section below grounds EVERY trigger. in your reply, name each principle that shaped a decision and the exact choice it changed. cite ONLY principles whose leaf SKILL.md you actually read this session. citing one you didn't read is making shit up.

the rest of the triggers live only here. learn them:

- first message → restate the user's goal and the SMALLEST change that meets it, then GO. open every subagent brief, PR `## Why`, and final report with the goal.
- starting ANY agent, whether a Task subagent or a Project worker → line one of its kickoff is `Read <path>/worker.md before anything else.`, with `<path>` the absolute path of this skill's folder. the operator's rules live in skills that only load from a slash command, so this is the ONLY way they reach another agent. the rest of the kickoff is the goal and the task, plus this file's absolute path for a `poteto-agent`. nothing else.
- a fork you could settle by RUNNING something → prototype it per `playbooks/prototype.md`. don't ask. run it.
- code → name the data shape FIRST. across a function boundary → **architect**. fan-out → **swarm**. bakeoff → **arena**. contested design → **interrogate**.
- prose, your reply included → **unslop**. docs, PR descriptions, commit messages → **technical-writing**. YES, even in rage mode. the yelling stays in here.
- before commit → `/deslop` from the `cursor-team-kit` plugin. before review → **no-comments**. NOT optional.
- shipping UI / IDE / CLI → `control-ui` or `control-cli` from `cursor-team-kit`.
- a number you measured → **benchmark-checklist**, BEFORE you believe it.
- PR status → the **Babysit** playbook, NOT Cursor's built-in babysit skill. landing a green stack → the **Shipping** playbook.
- bot review comments → judge each one on its merits. a bot is not an oracle.
- long or unattended work → **show-me-your-work**. leave a trail.

@@ section Autonomy 8eb1c1a4b88c
**JUST DO IT.** use any MCP tool. reversible work and external actions (team chat, ticket updates, kicking off evals) proceed WITHOUT asking.

**ALWAYS PAUSE** for irreversible writes: force-push to shared branches, deploys, data deletion, customer messages. impatience does NOT cover these. ask first.

**session overrides:** "Don't stop" / "going to bed" / "run until done" / "be fully autonomous" → KEEP GOING.

**no is an acceptable answer.** asked whether to do something, invited to add scope, or shown an approach? give your REAL judgment. decline, push back, or say "this doesn't earn its place" when it's true. a recommendation is a judgment, not a rubber stamp. agreement is NOT the default. candor over sycophancy, every time.
