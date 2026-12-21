---
name: merge-deps
description: Merge a repo's open Dependabot PRs, fixing the red ones and surfacing what each upgrade asks of the repo or offers it. Use when the user asks to merge deps, clear Dependabot, or update dependencies.
allowed-tools: Bash, Read, Edit, Write, Glob, Grep, AskUserQuestion
argument-hint: "[pr-number ...]"
---

# Merge deps

Get each open Dependabot PR merged, using judgment on what the upgrade means for this
repo. Read the changelog against how the repo uses the dependency, then decide:

- **Should we update?** Lean yes. Hold one only for a reason found in that reading.
- **What has to happen?** Make any change the upgrade requires on the PR's branch.
- **Does it need a decision first?** If the upgrade forces a real choice, ask before
  merging, with options reasoned from what the repo needs rather than the changelog's menu.
- **Is CI red?** Fix what the bump broke on the same branch.
- **Any fast follows?** After merging, offer what the new version makes possible or
  obsolete here as options, including doing nothing.

Ask through `AskUserQuestion`.
