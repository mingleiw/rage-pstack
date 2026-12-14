import { readFileSync, statSync } from "node:fs";
import { memo } from "./memo.js";
import { parseConfig } from "./parse.js";

const parseFile = memo((path, mtimeMs) => parseConfig(readFileSync(path, "utf8")));

// Loads a config file. Reloads when the file changes on disk.
export function loadConfig(path) {
  return parseFile(path, statSync(path).mtimeMs);
}
