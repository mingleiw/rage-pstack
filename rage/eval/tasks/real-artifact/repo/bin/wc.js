#!/usr/bin/env node
// usage: wc.js [file]   reads stdin when no file is given. prints "lines words bytes".
import { readFileSync } from "node:fs";
import { count } from "../src/count.js";

function read() {
  if (process.argv[2]) return Promise.resolve(readFileSync(process.argv[2], "utf8"));
  return new Promise((resolve) => process.stdin.once("data", (chunk) => resolve(chunk.toString())));
}
const { lines, words, bytes } = count(await read());
console.log(`${lines} ${words} ${bytes}`);
