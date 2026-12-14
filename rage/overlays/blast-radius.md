@@ head 24ebb3d59019
find what this change breaks SOMEWHERE ELSE, before it ships. "blast radius of X", "what could this break", or a small diff you don't trust yet: all of it lands here.

companion to `how` and `why`. `how` says what the code does. `why` says why it's shaped that way. blast radius says what it BREAKS somewhere else.

listing the callers is NOT the job. you can grep those in a second. the job is the breakage grep WON'T show you.
