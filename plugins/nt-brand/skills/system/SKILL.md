---
name: system
description:
  Build or review NoTambourine-branded surfaces, slide decks, and copy. Use
  whenever you make an artifact, page, deck, or document, and for brand styling,
  color questions, positioning, deck and document PDF export, and copy audits
  before shipping.
---

# NoTambourine brand

## Choose a reference

- **Copy.** The [voice guide](references/voice.md) has our descriptor, approved
  lines and before/after examples. Results come from the
  [anonymous case studies](references/case-studies/README.md). Keep client names
  private.
- **Design.** The [visual rules](references/visual.md) cover color, layout, type
  and logo use. Take exact values from the CSS, and copy the closest markup from
  `examples/` with its classes.
- **Slides.** Read the [deck guide](references/decks.md), plus the voice guide
  for client decks and the visual rules when designing slides. Reread them
  before a rebuild or after a session summary, since a deck rebuilt from memory
  drifts from the guidance.
- **Other PDFs.** The [document guide](references/documents.md) covers
  contracts, proposals and reports.
- **Installation and assets.** The [README](README.md) covers integration and
  file selection.

In client results, reports and review decks, give the lab report, not the
diagnosis: what was measured, against what and what it can't tell us. The person
who knows the client decides what it means. Our own site and marketing copy
should have a point of view.

## Name shared files

The PDF filename is the document title, so the recipient can recognize it
outside its folder.

| File                 | Name                                                                                                              |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Client work          | `NoTambourine · Client (Topic).pdf`, parties joined with `·` as in a document H1                                  |
| Internal work        | `NoTambourine (Topic).pdf`                                                                                        |
| Point-in-time report | Add the month: `(SEO Crawl, Oct 2026)`                                                                            |
| Signed document      | Append the ref: `NoTambourine · Client (SOW 2) NTB-CLI-SOW2.pdf`, so the file, footer and DocuSign envelope match |
| Source               | A lowercase slug beside its export, dated runs as `seo-crawl-2026-10.md`                                          |

Name the topic by what the reader gets, never the tool: `(SEO Crawl)`, not
`(Screaming Frog)`. Never add a version suffix or `final`, and never ship
`deck.pdf` or `doc.pdf`.

## Make brand changes in this repository

Fix a problem with the CSS or artwork in `notambourine/brand-kit`, then update
the pinned version in each project. A workaround for a limited theme system
stays in the project that needs it.

Use semantic CSS aliases, and primitives only when an alias is missing or a
framework requires them (the README covers those). Only renderer `var()`
fallbacks can contain hardcoded colors.

`doctrine/SOUL.md` holds client-facing beliefs and `doctrine/CULTURE.md` the
team's internal working rules. Read them when the task needs them.
notambourine.com publishes edited versions; do not infer internal policy from
what they omit. Keep client material unpublished; `/reports/` and `/pog/` are
disallowed to agents.
