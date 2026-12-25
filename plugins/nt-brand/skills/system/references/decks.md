# Deck guidance

Start with the [sample deck](../examples/deck.md). The
[layout catalogue](../examples/deck-shapes.md) shows each slide type.

## Bring the lab report

A draft deck reports what was measured. The principal supplies the diagnosis:
what the numbers mean for this client and what to do about them.

Before drafting slides, send the principal the findings in chat, usually three
to five. For each, give the figures, what they were compared with, what else
could account for the change and where the evidence is weakest. Check whether
the mix of customers changed, whether the periods are comparable, and the effect
of season, sample size and time elapsed. If you can't tell what caused
something, say so.

Build the findings the principal picks. Put an interpretation or recommendation
on a slide only when it comes from them, and start an interpretation with
`**What we believe:**` so readers can tell it from a result.

## Arrange it around the findings

The sample deck's order works for most reviews: a cover, what was measured, a
summary linked to the evidence, a section per finding and the agreed next step.
Drop or reorder slides when the material calls for it. A one-finding deck may
not need a summary, and a deck with two purposes is easier to follow as two.

Two things hold in any order. Someone who stops at the summary should know the
findings, and each figure should sit near its source, period and comparison.
When two slides make the same point, keep the stronger one. Leave out slides
about the presentation itself.

If the deck closes on a recommendation, say where to start and why, how much
work fits and how it will be chosen. Leave individual tasks for the discussion.

## Write slides for the room

- Headlines are lowercase, with emphasis on the phrase that matters most. A
  plain label is fine over a table.
- Put the metric, unit, period and source in the sublabel so the headline reads
  naturally. Charts carry no axis titles, so the reader needs it there.
- Write both labels in sentence case with `.eyebrow`. The theme capitalizes the
  first in pink and sets the second above the footer as a muted source note.
- Name a test by the kind of change, "headline and copy", never the change
  itself.
- Use charts for data. A system is easier to explain in a short paragraph or a
  diagram made from type and brand tokens.
- Use real images: client screenshots, charts exported from the data or kit
  artwork. Ask for an asset you don't have. Reference images relative to the
  deck file.
- Follow the [voice guide](voice.md) for anything a client sees.

## Render

Export a PDF, standalone HTML or PPTX with marp-cli and the self-contained
theme:

```bash
npx @marp-team/marp-cli@4.5.1 <slug>.md --pdf --html --allow-local-files \
  --theme-set node_modules/@notambourine/brand-kit/deck-standalone.css \
  --engine node_modules/@notambourine/brand-kit/deck-engine.mjs \
  -o "NoTambourine · Client (Topic).pdf"
```

- `deck-standalone.css` carries the faces, every token and the lockup as data
  URIs, so the file renders with nothing beside it. It is built from `deck.css`;
  correct the source, never the build.
- `deck-engine.mjs` sizes the `cohort`, `bars` and `line` shapes from their
  tables. Without it those slides render as plain tables.
- Keep decks flat beside their siblings, sharing one `images/` folder.
- `--html` lets the `.eyebrow` paragraphs through. `--allow-local-files` loads
  images by relative path.
- marp-cli drives Chrome. A sandboxed agent shell may refuse to launch it; rerun
  the export unsandboxed.
- Marp renders every newline inside a paragraph as a line break. Keep each
  paragraph and bullet on one line, and set Prettier's `proseWrap: preserve` for
  deck files.

On a web page, feed the Markdown through Marpit with `deck.css` and
`.use(ntDeck)` from `deck-engine.mjs`, and load `tokens.css` on the containing
page. The theme reads the document root. Its color fallbacks cover colors only,
so without `tokens.css` a deck still renders but loses its fonts and logo.

## Shapes

Front matter sets `marp: true`, `theme: nt`, `paginate: true` and a `footer:`
naming the client and the deck's subject. The examples are white-labelled; a
client's deck names the client and the tools they run on. Separate slides with
`---`. Select a shape with `<!-- _class: name -->`.

| Shape   | Class     | Use it when                                                | Source                                                                                                                                              |
| ------- | --------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cover   | `lead`    | The deck opens.                                            | Eyebrow, H1, one-line purpose, date sublabel.                                                                                                       |
| Stage   | `stage`   | The reader needs to know what was measured.                | H2, one or two paragraphs, then bullets of `**Label**` and its value on the next line: prepared by, period, source, anchors.                        |
| Summary | `summary` | The deck has several findings.                             | An ordered list of two to four findings, each ending in a link to its section: `[Slide 6](#6)`.                                                     |
| Opener  | `opener`  | A section starts.                                          | Add it to `stats`: the finding as H2, one sentence on what was compared, then the figures. Alone, it marks a section's first slide.                 |
| Break   | `divider` | The appendix begins.                                       | Numbered eyebrow and an H1 naming the section.                                                                                                      |
| Point   | none      | One finding needs a sentence or a short list.              | Eyebrow, H2, at most two sentences or five bullets.                                                                                                 |
| Stats   | `stats`   | Two to six figures are the finding.                        | Bullets, each `**figure**` then the label. Five or six wrap to two rows of three.                                                                   |
| List    | `split`   | Five or six short items would overflow one column.         | Short bullets; the theme sets them in two columns.                                                                                                  |
| Table   | none      | Up to five rows compare on two or three measures.          | A table, sourced in a sublabel.                                                                                                                     |
| Data    | `dense`   | The reader needs every row, up to twelve.                  | A table of at most five columns under a one-line H2. Every cell stays on one line; a long first cell ends in an ellipsis.                           |
| Cohort  | `cohort`  | Groups are followed over time: retention, repeat purchase. | A table of cohorts by period, at most seven rows under a one-line H2. Percent cells tint by value; write a period that has not happened yet as `-`. |
| Bars    | `bars`    | One measure ranks categories.                              | A table of at most eight rows whose last column is the measure, left-aligned. Order rows from the largest.                                          |
| Line    | `line`    | A trend runs over several series or more than six points.  | A table: the first column is the x axis and each later column a series, at most four. A bold header picks the accent series.                        |
| Quote   | `quote`   | The client's own words make the point.                     | One blockquote; an italic last line is the attribution.                                                                                             |
| Visual  | none      | An image supports a point without being the point.         | `![bg right:40% contain](path)` beside an eyebrow and H2.                                                                                           |
| Figure  | none      | A small image needs a caption.                             | An image alone in its paragraph; an italic line captions.                                                                                           |
| Shot    | `shot`    | One screenshot is the evidence.                            | One screenshot alone in its paragraph, scaled to fill the slide uncropped; an italic line captions.                                                 |
| Compare | `compare` | Two screenshots differ in a way worth seeing.              | Two bullets, each an image then its label on the next line.                                                                                         |
| Close   | none      | The deck ends on an agreed next step.                      | The direction, broad to narrow: the focus and its evidence, the size of the effort, how the work gets chosen.                                       |

In any table, a `---:` column right-aligns its figures, and a long first cell
wraps unless the slide is `dense`. Two sets of inline marks work in a cell or a
stat label:

- Change: `<span class="up">+29.8%</span>`, `down`, or `flat`. Up is good and
  down is bad; add `good` or `bad` where the metric runs the other way
  (`class="down good"` for a faster load time).
- Status: `<span class="pass">Pass</span>`, `warn`, or `fail`. Write the status
  as the word; the tint only groups it.

A row's first cell marks the whole row. Bold it for the total or the row the
headline is about; a bold last row takes a rule above, and `bars` leaves it
unscaled. Italicize it to mute a figure too thin or too caveated to compare.

A short single series reads better as `bars` or a table with change marks.

Capture a screenshot at the viewport, not the full page: a tall capture scales
down to a sliver.

Never add a deck-local `<style>` block or hand-picked brand values. A deck that
overrides the theme misses later brand corrections, so ask for a theme class
here instead.

For print, set `class: theme-light` in the front matter. A `_class` directive
replaces the global class, so write `_class: lead theme-light` on that deck's
cover.

Keep the running lockup and footer so an exported PDF identifies itself. A
full-bleed `![bg]` slide hides both. Never retype the brand name in display
type.

## Check before showing

Never export a deck, or overwrite a shared PDF, until these checks have run on
that draft. Only the principal can waive one, and they have to do it before the
export.

- **Labels.** Before building, list every label coined during analysis or in
  chat. None may appear on a slide. Use the client's term or plain words.
- **Numbers.** On every draft, sum each table, recompute each ratio, compare
  every figure that appears on two slides and match each period to the stage
  slide.
- **A cold read.** Once, on the first full draft, have a fresh agent read only
  the rendered slides. Ask what each one claims, whether its figures support
  that and which words need explaining. Check its findings against the brief,
  since it can misread small type, and carry them forward by hand to later
  drafts.
- **Overreach.** Remove instructions to the client and explanations the data
  doesn't support.
- **Voice.** On any deck a client sees, run `/nt-voice:human-voice` on the slide
  copy.
