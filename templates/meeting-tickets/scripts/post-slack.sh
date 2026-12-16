#!/bin/bash
# Posts a Slack mrkdwn file to a digest webhook. Usage: post-slack.sh <file> [dm|team]
set -euo pipefail
file="$1"; dest="${2:-dm}"
case "$dest" in
  dm)   url="${DIGEST_SLACK_WEBHOOK_DM:-}" ;;
  team) url="${DIGEST_SLACK_WEBHOOK_TEAM:-}" ;;
  *)    echo "unknown destination: $dest" >&2; exit 2 ;;
esac
[ -n "$url" ] || { echo "webhook env var for '$dest' is unset" >&2; exit 3; }
jq -Rs '{text: .}' "$file" \
  | curl -sS -o /dev/null -w '%{http_code}\n' -X POST -H 'Content-type: application/json' --data @- "$url"
