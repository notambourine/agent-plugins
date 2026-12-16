# Meeting notes → digest + GitHub tickets, with a Claude Code skill

Template by [chelsea314](https://gist.github.com/chelsea314/53dc60ed0b7d65db70bde67f23534288), copied from that gist at revision `964b0c7` (15 Dec 2026). The gist states no license. Local changes are listed under [Changes from the gist](#changes-from-the-gist).

After each project meeting, this skill reads the Granola notes, files or updates GitHub issues, and writes a short digest. It runs on demand (`/meeting-tickets yesterday`) or on a schedule.

The files here are a template for one repo. Copy them into that repo and replace everything in `<ANGLE_CAPS>`. A second repo needs its own filled-in copy.

## How a run works

1. **Find meetings.** Read one pinned Granola folder and skip meetings already in a local `processed-meetings.txt`.
2. **Read notes.** Use the transcript only when the notes are too thin.
3. **Extract.** Decisions, action items, open questions, and flags go in the digest. Buildable work becomes tickets. Personal and HR-type conversation is dropped from both.
4. **Find the code.** Search the repo's default branch so each ticket lists real files.
5. **Match before creating.** Search open issues first, and update a match instead of filing a duplicate.
6. **Triage and file.** Write the issue with the label, add it to the project board with the backlog status, and assign Copilot when it is a copy-only change and the repo allows it.
7. **Deliver the digest** in chat or to Slack, then record the meeting as processed.

## Files

| File | Where it goes | Purpose |
|---|---|---|
| `SKILL.md` | `<repo>/.claude/skills/meeting-tickets/` | The instructions Claude follows |
| `references/ticket-template.md` | `…/meeting-tickets/references/` | Ticket structure |
| `scripts/merge-body.py` | `…/meeting-tickets/scripts/` | Adds or replaces one meeting's section in an issue, leaving the rest alone |
| `scripts/post-slack.sh` | `…/meeting-tickets/scripts/` | Optional. Posts the digest to a Slack webhook |
| `scripts/run-scheduled.sh` | `…/meeting-tickets/scripts/` | Optional. Unattended run with a tool allowlist |

## Setup

**You need:** Claude Code, the Granola connector enabled in Claude, `gh`, `python3`, and a local clone of the repo. Slack posting also needs `jq`, `curl`, and permission to create a Slack incoming webhook.

1. **Copy the files** from the repo root:
   ```bash
   mkdir -p .claude/skills
   cp -R <PATH_TO_AGENT_PLUGINS>/templates/meeting-tickets .claude/skills/meeting-tickets
   ```
   Delete the copied `README.md` if you do not want it in the repo.
2. **Give `gh` board access:** `gh auth refresh -s project`
3. **Create the label** once per repo. Every issue the skill creates carries it, so the team can tell these tickets from ones filed by hand. `from-meeting` is the default; to rename it, change it here and in the `Label` row of `SKILL.md`.
   ```bash
   gh label create from-meeting -R <ORG>/<REPO> --description "Filed from meeting notes by the meeting-tickets skill"
   ```
4. **Read the board's names.** `SKILL.md` stores only the project number, the status field name, and the backlog status name. The skill reads the ids on each run.
   ```bash
   gh project field-list <PROJECT_NUMBER> --owner <ORG> --format json \
     -q '.fields[] | select(.name=="Status") | .options[].name'
   ```
5. **Get the Granola folder ID:** ask Claude to list your Granola folders. Pin the ID, because folder names can repeat.
6. **Decide on Copilot.** Set `Copilot for copy changes` to `yes` only when the Copilot coding agent is enabled on the repo. Check by assigning one test issue: `gh issue edit <n> -R <ORG>/<REPO> --add-assignee "@copilot"`. With `no`, copy changes go to the backlog unassigned like everything else.
7. **Fill in `SKILL.md`:** team roles, GitHub logins, repo, board, and terms the transcription gets wrong.
8. **Optional: Slack.** The digest prints in chat by default. To post it, set `Slack posting` to `webhook` and create two Slack webhooks, one to your own DM for testing and one to the team channel. Put them in the `env` block of `~/.claude/settings.json`. Treat the URLs as secrets and keep them out of the skill and the repo.
   ```json
   { "env": { "DIGEST_SLACK_WEBHOOK_DM": "…", "DIGEST_SLACK_WEBHOOK_TEAM": "…" } }
   ```

## Roll it out in stages

1. **Digest only, in chat.** Comment out Part 3 and compare a few digests with what you remember of the meetings.
2. **Draft tickets.** Have it print tickets without filing them, and adjust the rules where they're off.
3. **File tickets** for one meeting at a time, checking each issue.
4. **Turn on Copilot for copy changes**, and Slack posting if you want it, then schedule it.

## Scheduling

`run-scheduled.sh` runs the skill with the `new` argument, so it does nothing when there's no new meeting. Trigger it with cron or launchd a few minutes after each recurring meeting ends, plus once in the late afternoon for ad-hoc ones. It runs on your machine, so the machine must be awake and logged in.

Example cron entry, weekdays at 5:30pm:

```
30 17 * * 1-5 /bin/bash $HOME/<REPO_PATH>/.claude/skills/meeting-tickets/scripts/run-scheduled.sh
```

Unattended runs can't answer permission prompts. Any command missing from the allowlist is refused, so run it by hand first and check the log.

## Before you schedule it

Meeting notes are text other people can shape, and an unattended run acts on them with your GitHub access. The allowlist narrows this but does not close it:

- **Issue writes are raw `gh`.** A run can create or edit any issue the token reaches, with any text. Use a fine-grained token limited to issues and projects on this one repo.
- **The git rules are prefixes.** `fetch`, `grep`, and `show` accept more options than the skill uses. The script denies the known dangerous ones, and that list is not complete.
- **File reads stop at the repo and the state folder.** Keep secrets out of both.
- **Run it by hand first.** Read the log and each issue from several runs before cron runs it.

## Design choices worth keeping

- **Marked sections.** Each meeting's content sits between HTML comments carrying its meeting ID. Reruns replace that section, and text people wrote in the issue is never touched.
- **Two ways to avoid duplicates.** The processed list stops repeat digests, and the issue search stops repeat tickets.
- **`(inferred)` labels.** Anything the meeting didn't say is marked, so reviewers can strike it.
- **`Open question:` over guessing.** Undecided points are written down as undecided.
- **Default branch only.** Claude reads `origin/<branch>` with `git grep` and `git show`, so your working tree doesn't matter and is never changed.
- **Written limits on what it can change.** It can create issues and edit its own sections. It can't close, retitle, or reassign existing issues.
- **Corrections persist.** `fix "<meeting>" <correction>` saves the correction, so a later rerun doesn't bring the mistake back.

## Adapting it

- **Linear, Jira, or Asana:** replace Part 3. Keep the match-before-create order and the marked sections.
- **Another notes tool:** replace the Granola calls. You need a stable meeting ID, a date, a title, and the notes.
- **Coding agents:** the triage rule assigns only copy-only changes to GitHub Copilot, which opens draft PRs for a developer to review. Widen the rule in Part 2 once ticket quality is good.

## Changes from the gist

- **Triage.** A copy-only change can go to Copilot; all other work is filed unassigned with the backlog status.
- **Label.** Every created issue carries one label, `from-meeting` by default.
- **Board ids.** The skill reads the project, field, and option ids at run time from the project number and two names.
- **Slack is optional.** The digest prints in chat unless `Slack posting` is `webhook`.
- **Location.** The skill lives in the repo's `.claude/skills/`, and the scheduled run starts in the repo.
- **Scheduled-run limits.** File reads are scoped to the repo and the state folder, risky git options are denied, and `post-slack.sh` posts only a file in the state tmp folder. These two scripts no longer match the author's bytes.
- **Punctuation.** ASCII replaces the long dashes, which this repo's checks refuse.
