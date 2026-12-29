#!/usr/bin/env node
// usage: todo add <text> | list | done <id> | clear. Items live in the JSON file at $TODO_FILE.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
const file = process.env.TODO_FILE ?? "todo.json";
const items = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : [];
const save = () => writeFileSync(file, JSON.stringify(items));
const [cmd, ...args] = process.argv.slice(2);
if (cmd === "add") { items.push({ id: items.length + 1, text: args.join(" "), done: false }); save(); }
else if (cmd === "list") for (const it of items) console.log(`${it.id} ${it.done ? "[x]" : "[ ]"} ${it.text}`);
else if (cmd === "done") { const it = items.find((x) => x.id === Number(args[0])); if (it) { it.done = true; save(); } }
else if (cmd === "clear") { items.length = 0; save(); }
