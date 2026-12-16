#!/bin/bash
# Unattended run of the meeting-tickets skill. Set REPO before scheduling.
# "gh issue create" covers --label and --assignee "@copilot". The label must exist first; see README.
set -uo pipefail
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin"
REPO="$HOME/<REPO_PATH>"
SKILL="$REPO/.claude/skills/meeting-tickets"
STATE="$HOME/.local/state/meeting-tickets"
LOG="$STATE/run.log"
LOCK="$STATE/run.lock"
mkdir -p "$STATE/tmp" "$STATE/corrections"
touch "$STATE/processed-meetings.txt"

# Skip if another run is active.
mkdir "$LOCK" 2>/dev/null || { echo "$(date '+%F %T') skipped: run active" >> "$LOG"; exit 0; }
trap 'rmdir "$LOCK"' EXIT

cd "$REPO" || exit 1
{
  echo "=== $(date '+%F %T') start"
  claude -p "/meeting-tickets new" \
    --add-dir "$REPO" "$STATE" \
    --disallowedTools "Edit(/$REPO/**)" \
      "Bash(git * --open-files-in-pager*)" "Bash(git * -O*)" \
      "Bash(git * --upload-pack*)" "Bash(git * --output*)" "Bash(git * --ext-diff*)" \
    --allowedTools \
      "mcp__claude_ai_Granola__search_meetings" \
      "mcp__claude_ai_Granola__get_meetings" \
      "mcp__claude_ai_Granola__search_transcripts" \
      "mcp__claude_ai_Granola__get_meeting_transcript" \
      "Bash(gh issue view:*)" "Bash(gh issue list:*)" "Bash(gh issue edit:*)" "Bash(gh issue create:*)" \
      "Bash(gh search issues:*)" "Bash(gh project item-add:*)" "Bash(gh project item-edit:*)" \
      "Bash(gh project view:*)" "Bash(gh project field-list:*)" \
      "Bash(git -C $REPO fetch:*)" "Bash(git -C $REPO grep:*)" "Bash(git -C $REPO show:*)" \
      "Bash(python3 $SKILL/scripts/merge-body.py:*)" \
      "Bash(bash $SKILL/scripts/post-slack.sh:*)" \
      "Read(/$REPO/**)" "Read(/$STATE/**)" "Edit(/$STATE/**)"
  echo "=== $(date '+%F %T') exit $?"
} >> "$LOG" 2>&1
