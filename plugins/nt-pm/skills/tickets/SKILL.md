---
name: tickets
description: Turn meeting notes into implementation-ready GitHub issues, matched against open issues and added to the project board. Use after a client or internal meeting when asked to file, draft, or update tickets from its notes.
argument-hint: "[meeting title | today | yesterday | YYYY-MM-DD | YYYY-MM-DD..YYYY-MM-DD]"
---

# Tickets

File the buildable work a meeting produced, so an implementer who was not there can pick
it up.

Run `intake` for phase `tickets`. It needs `sources.github` and some way to write GitHub
issues, whether the `gh` CLI or a connector. When the context has no `sources.granola_folder` or `sources.github_project`,
offer to record them before going on.

Pick the meetings:

- A title or date the user gave. If several meetings match a title, list them and ask.
- Otherwise, with `sources.granola_folder`, every meeting in that folder from the last 7
  days. Select the folder by its id and never by name, since names repeat.
- Otherwise the client's most recent call that has ended.

State the resolved scope in one line first. Check the ledger per
[../../ledger.md](../../ledger.md) with phase `tickets`. In a default run, skip a meeting
whose key is already on an issue. When the user named the meeting, treat a hit as a rerun
and update those issues.

Take each meeting from its Granola notes, or from notes the user pastes. Read the
transcript only when the notes are too thin to support a requirement. With no notes, stop
and say so.

Draft, match, and file per [../../tickets.md](../../tickets.md).

Return one line per ticket: linked number, title, created or updated or drafted, label,
assignee, and board status. Then list what was skipped and why. If no meeting held
buildable work, return `no tickets`.
