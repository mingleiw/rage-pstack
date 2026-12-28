#!/usr/bin/env node
const name = process.argv[2];
if (!name) process.exit(1);
if (name.startsWith("-")) process.exit(0);
