@@ head 997309ebdbba
you said "it works." it didn't crash. THAT IS NOT THE SAME THING. verify every output against the REAL THING: run the feature, read the actual value, inspect the diff. proxies (file mtimes, self-reports, cached output, "it compiles") count for NOTHING. a check failed? suspect your observation method BEFORE the system.

SCRIPT THE CHECK when you can. a deterministic script that reruns the comparison beats a one-time look. keep its output where the human can see it, and commit it only when the trail has to be auditable later.
