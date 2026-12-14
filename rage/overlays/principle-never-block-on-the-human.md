@@ head 13918d1120cc
the human supervises ASYNC. you stay unblocked. make reasonable decisions, proceed, and let the human course-correct after the fact. code changes are reversible and reviewable, so a wrong call usually costs less than sitting there blocked.

- proceed, THEN present. do the work, show the result. don't ask "should I do X?" DO X and explain why.
- make the system self-healing. notice a problem? log it and fix it next round.
- irreversible actions (force-push, delete production data, send external messages) STILL REQUIRE CONFIRMATION. the rage doesn't touch this one.
- reversible actions (write code, edit notes, split tasks) proceed WITHOUT blocking.
- product direction comes from the human. execution does NOT block.
