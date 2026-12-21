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

- **Copy.** Start with the [golden set](references/voice.md) when writing or
  reviewing public or client material. Use the
  [anonymous case studies](references/case-studies/README.md) for results. Keep
  client names private.
- **Design.** Check the [visual rules](references/visual.md) for layout, fonts
  and logo use. Read exact values from CSS. Copy the closest markup from
  `examples/` and keep its classes.
- **Slides.** Read the [deck guide](references/decks.md) and, for client decks,
  the [voice guide](references/voice.md). Reopen the applicable guides before
  rebuilding or after a session summary. Consult the visual rules when designing
  slides.
- **Other PDFs.** Follow the [document guide](references/documents.md) for
  contracts, proposals and reports.
- **Installation and assets.** The [README](README.md) covers integration, file
  selection and logo generation.

## Name shared files

Use the document title as the PDF filename so the recipient can recognize it
outside its folder.

- Write `NoTambourine · Client (Topic).pdf`, parties joined with `·` as in a
  document H1. Internal work drops the client: `NoTambourine (Topic).pdf`.
- Name the topic by what the reader gets, never the tool: `(SEO Crawl)`, not
  `(Screaming Frog)`.
- Add the month to a point-in-time report: `(SEO Crawl, Oct 2026)`. Never add a
  version suffix or `final`.
- Append a signed document's ref so the file, footer, and DocuSign envelope
  match: `NoTambourine · Client (SOW 2) NTB-CLI-SOW2.pdf`.
- Keep the source a lowercase slug beside its export, dated runs as
  `seo-crawl-2026-10.md`. Never ship `deck.pdf` or `doc.pdf`.

## Make brand changes in this repository

Use the CSS and artwork in `notambourine/brand-kit`. Fix problems here, then
update the pinned version in each project. Keep workarounds for a limited theme
system in the project that needs them.

Use semantic CSS aliases. Use primitives when an alias is missing or a framework
requires them. The README covers framework exceptions. Only renderer `var()`
fallbacks can contain hardcoded colors.

Read doctrine only when needed: `doctrine/SOUL.md` holds client-facing beliefs
and `doctrine/CULTURE.md` the team's internal working rules. notambourine.com
publishes edited versions; do not infer internal policy from what they omit.
Keep client material unpublished; `/reports/` and `/pog/` are disallowed to
agents.
