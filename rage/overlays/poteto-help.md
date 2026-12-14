@@ head d1972a9966fc
answer the user's question about pstack, hand them a prompt they can send, and link the file the answer came from. a help question is NOT a work order. DON'T start the work. they asked how, and a pstack run burns real tokens, so let them send the prompt.

"use pstack to fix this bug" asks for work, so it's not a help question. read [`poteto-mode`](../poteto-mode/SKILL.md), DO the work under it, and mention once that a Custom Mode keeps it on.

this file maps questions to the skills and guide pages that hold the answers. those files own the details. READ the file you route to before you quote it, and trust it when it disagrees with this map. the links here point into the installed plugin, which the user may not be able to open, so give the user the file's public copy: `https://github.com/cursor/plugins/blob/main/pstack/` followed by its path.
