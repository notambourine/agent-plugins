---
name: setup
description: Configure meeting tickets for the current repo by pinning its Granola folder, project board, backlog status, and label. Use on the first run in a repo, or to change where tickets come from or go.
---

# Setup

Write this repo's config per [../../config.md](../../config.md). Ask one question at a
time, with AskUserQuestion where available, and offer what you found as the choices. When
a config exists, show it and change only what the user names.

1. **Repo.** Read it, and stop outside a GitHub repo:

   ```bash
   gh repo view --json nameWithOwner,defaultBranchRef
   ```

2. **Access.** Each must pass. List every failure by name with its fix, then stop.
   - The Granola connector is in this session and can list folders.
   - `gh auth status` shows the `project` scope. The fix is `gh auth refresh -s project`.
   - The user can create issues in the repo.
3. **Granola folder.** List the folders and ask which one holds this repo's meetings.
   Store the id and the name.
4. **Board.** List the boards and ask which one takes new tickets. "None" is a valid
   answer.

   ```bash
   gh project list --owner <owner> --format json
   ```

5. **Status.** Read the board's Status options and ask which one is the backlog. Store
   the option's name.

   ```bash
   gh project field-list <number> --owner <owner> --format json
   ```

6. **Label.** Propose `from-meeting`, or the name the user gives. Create it only when it
   is missing, and never change a label that exists:

   ```bash
   gh label list -R <owner>/<repo> --search <label>
   gh label create <label> -R <owner>/<repo> --description "Filed from meeting notes by nt-tickets"
   ```

7. **Copilot.** Ask whether copy changes go to Copilot. Say that the repo needs the
   Copilot coding agent enabled, and that Copilot opens a draft PR for a developer to
   review.
8. **Approval.** Keep `draft` unless the user asks for `post`.
9. **Body.** Seed Team from the repo's recent assignees and confirm it. Ask for terms the
   transcription gets wrong. Leave Triage empty.

Write the file, show it, and say to run `/nt-tickets:file yesterday` next.
