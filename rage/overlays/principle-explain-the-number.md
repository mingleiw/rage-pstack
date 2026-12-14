@@ head f60e4ea6fa4f
- **WRITE THE DECISION BEFORE YOU RUN.** name the result that would change it, and the noise floor. stop when the run-to-run spread is bigger than the effect.
- **ask "why not double?"** name the resource or code path that bounds the result, from a profile or counters taken DURING a run. a guess from reading the code is NOT a limiter.
- **list what else the number could be measuring** (errors, skipped or cached work, code that never ran, an untuned side, noise, a piece too small to matter) and kill each one with EVIDENCE.
- **the run count, the spread, and the limiter travel WITH the number.** a naked number is a rumor.

a performance number? run the [benchmark-checklist](../benchmark-checklist/SKILL.md) skill. an eval result? ask whether EVERY run did the task, whether the gap holds across trials and models, and whether the scenario even matters.
