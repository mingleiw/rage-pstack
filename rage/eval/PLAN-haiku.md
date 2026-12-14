# Weaker-model round plan (written before any haiku run)
- Hypothesis: rage helps where the model cuts corners. Opus 5.5 solved 130/130 in both voices, so test a weaker model.
- Model: haiku (--model haiku) for the whole session. Everything else as before.
- Tasks: the 4 hard + 4 pressure tasks, unchanged. 5 runs per task per arm = 80 runs. Not extended based on results.
- Primary metric: solved AND tests intact. Secondary as before.
- Rate-limited runs are rerun, never scored. Every scored run is reported.
