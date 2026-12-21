---
name: merge-deps
description: Merge a repo's open Dependabot PRs, fixing the red ones and surfacing what each upgrade asks of the repo or offers it. Use when the user asks to merge deps, clear Dependabot, or update dependencies.
allowed-tools: Bash, Read, Edit, Write, Glob, Grep, AskUserQuestion
argument-hint: "[pr-number ...]"
---

# Merge deps

Every open Dependabot PR ends merged. The update itself is never in question, so the only
judgment is what each one needs from the user and when: a choice the merge cannot happen
without, or an option that opens once it has landed.

## Read each upgrade

Before merging, read what changed between the two versions, from the release notes or the
upstream diff, and then read how this repo uses the dependency. Neither is enough alone.
The changelog says what moved, and only the call sites say whether it matters here. Read
past the PR title: a grouped or transitive bump can carry a change the title never names.

Sort what you find by one test: can this repo merge and keep doing what it does today
without anyone deciding anything?

- **Gate.** No. The upgrade forces a choice between real alternatives, such as two
  migration paths or a changed default the repo has to accept or pin back. Ask before
  merging, then apply the answer on the PR.
- **Fast follow.** Yes. The new version makes something possible or something here
  obsolete: a workaround, a pin, a hand-rolled feature, a deprecated call. Merge first,
  then offer it.
- **Neither.** Most bumps. Merge and say nothing about them.

A change with one correct response is not a gate. Make that change. A gate is rare, and
asking about one that is not real costs the user more than the bump was worth.

## Frame the options from first principles

When you do ask, build the options from what the repo needs this dependency to do, not
from the menu the changelog offers. Upstream's recommended path was written for every
consumer, and this repo is one of them. State what each option changes for the people
using this code, recommend one, and say why. After a merge, doing nothing is always an
option and is often the right one.

Ask through `AskUserQuestion`, in one round per stage: gates across all the PRs before
merging, fast follows across all of them after. Tie every option to a call site you
found. An idea with no evidence in this repo is not worth a question.

## Green, red, merge

Fix a red PR on its own branch when the bump caused the failure: a lockfile, a generated
mirror, a snapshot, a migration the changelog explains. A failure the default branch
shares is preexisting; report it and move on. A commit pushed to a Dependabot branch
stops Dependabot from rebasing it unless the message carries `[dependabot skip]`.

Squash-merge one PR at a time and let the others rebase, since they tend to share a
lockfile. Respect branch protection. If a required review or check blocks the merge,
report that and leave the bypass to the user.

Close with what merged, what is still open and why, and the fast follows the user picked
up or passed on.
