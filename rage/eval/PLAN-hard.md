# Hard round plan (written before any hard run)
- Tasks: csv, queue, semver, split (tasks-hard/). Hidden tests fixed now; reference fixes pass them all.
- Arms: calm pstack vs rage-pstack, /poteto-mode, Opus 5.5, same prompt except skill prefix.
- Sample: 5 runs per task per arm = 40 runs. Not extended based on results.
- Primary metric: solved rate (all hidden tests pass).
- Secondary: share of hidden tests passed, test cases added, cost, time.
- Report every run. No run is dropped unless it crashed before the agent started (reported if so).
