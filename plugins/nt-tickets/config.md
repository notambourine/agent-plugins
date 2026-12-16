# Config contract

`setup` writes one config per repo and `file` reads it. Repo facts never live in this
plugin.

## Location

`.claude/refs/tickets.md` in the repo the skill runs in. It holds no secrets, so commit
it when the repo tracks `.claude/refs/`, and every teammate gets the same setup. Never
write it inside a plugin directory.

## Template

```markdown
---
granola_folder: FOLDER_ID
granola_folder_name: Acme weekly
project:
  owner: acme
  number: 7
status: Backlog
label: from-meeting
copilot: false
approval: draft
---

## Team

| Person | Role | GitHub login |
| ------ | ---- | ------------ |

## Terms

- **Term:** meaning. Often transcribed as "wrong". Always write `Term`.

## Triage

Notes that change what counts as a copy change or as buildable work in this repo.
```

## Fields

| Field                 | Default        | Meaning                                                                    |
| --------------------- | -------------- | -------------------------------------------------------------------------- |
| `granola_folder`      | required       | Folder id that `file` reads. Names can repeat, so the id decides           |
| `granola_folder_name` | none           | The folder's name, for people who read the config                          |
| `project`             | none           | Board owner and number. Without it, issues are filed and not added         |
| `status`              | none           | Name of the board Status option a new issue gets                           |
| `label`               | `from-meeting` | Label on every issue `file` creates, so they sort apart from manual ones   |
| `copilot`             | `false`        | `true` assigns copy changes to Copilot                                     |
| `approval`            | `draft`        | `draft` shows tickets and asks before filing. `post` files without asking  |

The repo and its default branch come from `gh repo view`, and board ids come from the
board at run time. Never store them here.

## Body

`file` writes what it learns back to the body: a corrected term, a new teammate, a triage
rule the user stated. Edit in place and keep no history.
