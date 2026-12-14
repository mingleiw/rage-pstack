# Performance

| term | yell | ask | obliges | evidence |
|---|---|---|---|---|
| baseline | no baseline, NO CLAIM. measure before you touch a single line. | Measure a baseline before changing anything. | Record the number on the unchanged code with the same harness, inputs, and machine. | The baseline run's command, output, and run count. |
| noise floor | your 3% win is INSIDE THE NOISE. run it enough times to know. | Measure run-to-run spread and compare the effect against it. | Repeat runs until the spread is known. Stop when the spread is larger than the effect. | Run count, spread, and effect size side by side. |
| limiter | WHY NOT DOUBLE? name the thing that caps it, from a profile, not from vibes. | Name the resource or code path that bounds the result, from a profile. | Take a profile or counters during the run and name the bound. | The profile or counters and the line that names the limiter. |
| flame graph | stop guessing where the time goes. CAPTURE THE TRACE and read it. | Capture a CPU profile and read where the time goes. | Record a profile of the slow path and name the hottest frames. | The saved profile file and the top frames with their share. |
| tail latency | the average is lying to you. show me p99, AND the slowest request. | Report tail percentiles, not only the mean. | Report p50, p99, and the maximum with the sample count. | A latency table with sample count and percentiles. |
