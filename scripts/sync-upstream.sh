#!/usr/bin/env bash
# Pull upstream pstack changes into rage-pstack.
# This repo started as a snapshot of cursor/plugins, so it shares no git history with it. rage/UPSTREAM holds the
# upstream commit the code was last synced from. The sync applies only what upstream changed since then, three-way,
# rebuilds both plugin trees, and runs the voice check, which names every skill whose calm text changed.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
git remote get-url upstream >/dev/null 2>&1 || git remote add upstream https://github.com/cursor/plugins
base="$(cat rage/UPSTREAM)"
git fetch -q --depth=1 upstream main
next="$(git rev-parse upstream/main)"
if [[ "$base" == "$next" ]]; then echo "already at upstream $next"; exit 0; fi
git fetch -q --depth=1 upstream "$base"
if ! git diff --binary "$base" "$next" | git apply --3way --index; then
  echo "conflicts: resolve them (keep upstream's rules, keep the rage files), then rerun from 'node scripts/...' below"
  exit 1
fi
echo "$next" > rage/UPSTREAM
node scripts/generate-pstack-harness-trees.mjs
node scripts/rage-voice.mjs check || echo "re-voice the skills above: node scripts/rage-voice.mjs scaffold <skill>, then node scripts/rage-voice.mjs build"
git add -A rage/UPSTREAM harness
echo "synced ${base:0:7}..${next:0:7}. review with 'git diff --cached', then commit"
