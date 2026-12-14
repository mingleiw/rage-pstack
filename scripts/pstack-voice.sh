#!/usr/bin/env bash
# Switch Claude Code between calm pstack and rage-pstack.
# Both plugins are rendered from one source (pstack/skills). Only the voice differs, so exactly one should be enabled.
#
#   scripts/pstack-voice.sh rage      enable rage-pstack, disable pstack
#   scripts/pstack-voice.sh calm      enable pstack, disable rage-pstack
#   scripts/pstack-voice.sh status    print which voice is on
#
# It reads the current state and applies only the difference, so rerunning it is safe.
# It installs a missing plugin from the marketplace named by PSTACK_MARKETPLACE (default: rage-pstack).
# Start a new Claude Code session afterwards: a running session keeps the skills it loaded.
set -euo pipefail

marketplace="${PSTACK_MARKETPLACE:-rage-pstack}"
calm="pstack@${marketplace}"
rage="rage-pstack@${marketplace}"

state() {
  claude plugin list --json | node -e '
    const ids = process.argv.slice(1);
    const list = JSON.parse(require("fs").readFileSync(0, "utf8"));
    for (const id of ids) {
      const found = list.find((plugin) => plugin.id === id);
      console.log(`${id} ${found ? (found.enabled ? "enabled" : "disabled") : "missing"}`);
    }' "$calm" "$rage"
}

status_of() { state | awk -v id="$1" '$1 == id { print $2 }'; }

want() { # want <plugin> <enabled|disabled>
  local plugin="$1" target="$2" now
  now="$(status_of "$plugin")"
  if [[ "$now" == "missing" && "$target" == "enabled" ]]; then
    claude plugin install "$plugin"
    now="$(status_of "$plugin")"
  fi
  if [[ "$now" == "missing" || "$now" == "$target" ]]; then return 0; fi
  if [[ "$target" == "enabled" ]]; then claude plugin enable "$plugin"; else claude plugin disable "$plugin"; fi
}

case "${1:-}" in
  rage) want "$calm" disabled; want "$rage" enabled ;;
  calm) want "$rage" disabled; want "$calm" enabled ;;
  status) ;;
  *) echo "usage: $0 rage|calm|status" >&2; exit 2 ;;
esac

on="$(state | awk '$2 == "enabled" { print $1 }')"
case "$on" in
  "$rage") echo "voice: rage ($rage)" ;;
  "$calm") echo "voice: calm ($calm)" ;;
  "") echo "voice: none (neither $calm nor $rage is enabled)" ;;
  *) echo "voice: BOTH enabled. run '$0 rage' or '$0 calm' to pick one" ;;
esac
