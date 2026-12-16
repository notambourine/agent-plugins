# Ticket template

Write one section per ticket in this shape. Omit `Out of scope`, `Do not touch`,
`Design & assets`, and `Affected files` when there is nothing to put in them.

````markdown
From: [<meeting title>, <YYYY-MM-DD>](<granola meeting url>)

```yaml
title:
kind: copy | work
design_required:
owner:
```

## Goal

## Context

## Scope

**In scope:**
**Out of scope:**
**Do not touch:**

## Requirements

**Expressed:**
**Implied:**

## Design & assets

## Affected files

## Acceptance criteria

- [ ]
````

The reader is an implementer, possibly an LLM, who was not in the meeting.

- **title:** imperative and specific, under 80 characters.
- **Goal:** the outcome, in one or two sentences.
- **Context:** why this came up, what is true today, and decisions that limit the approach.
- **Expressed:** said in the meeting.
- **Implied:** needed but not said. Mark each `(inferred)`.
- **Affected files:** confirmed on the default branch only, each marked `(inferred)`.
- **Acceptance criteria:** outcomes someone can observe and test one at a time.

A `copy` ticket also quotes the exact current text and the exact new text under
Requirements, with the file that holds it.

Never invent a requirement to fill a section. Write `unknown` or an `Open question:`
bullet.
