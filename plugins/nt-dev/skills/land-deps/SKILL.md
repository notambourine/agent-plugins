---
name: land-deps
description: Audit and merge Dependabot PRs, checking what changed upstream against how the repo uses it and fixing the red ones. Use before merging any dependency-bump PR, including a single linked one, and when the user says dependabot, dep bot, dep audit, audit deps, land deps, merge deps, clear Dependabot, or update dependencies.
allowed-tools: Bash, Read, Edit, Write, Glob, Grep, AskUserQuestion
argument-hint: "[pr-number ...]"
---

# Dependabot

The user has opened this repo and asked you to handle its Dependabot PRs. You own the
diligence on them. Nobody else will read the release notes, and nobody else will check
them against what this repo does with the dependency. Dependabot knows a version moved;
what that means here is yours to find out and answer for.

So for each PR, learn what changed upstream between the two versions, then find where and
how the repo relies on it, including the paths its tests do not reach. Most bumps touch
nothing the repo uses, and being able to say so with evidence is the job done well.

This is a recurring chore that starts cold every time, in whatever repo it is run. Take
nothing about the stack, the checks, or earlier upgrades as known. The repo and its PRs
are the record.

The aim is every PR merged, so lean toward updating and hold one only for a reason your
reading turned up. If the upgrade requires a change, or the bump turned CI red, fix it on
the PR's own branch. If it forces a real choice, ask before merging, with options reasoned
from what the repo needs. After merging, offer what the new version makes possible or
obsolete here as options, doing nothing among them. Ask through `AskUserQuestion`.

Report what you read and concluded for each PR, since the user is relying on your audit
in place of their own.
