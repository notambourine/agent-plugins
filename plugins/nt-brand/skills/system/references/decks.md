# Deck guidance

Start with the [sample deck](../examples/deck.md). The
[layout catalogue](../examples/deck-shapes.md) demonstrates each slide type.
Both files render as written. Keep the catalogue for reference.

## Decide what the deck needs to establish

Before drafting slides, send the principal three to five possible claims in
chat. For each, explain what changed, what might account for it and where the
evidence is weakest. Develop only the claims the principal approves. If the deck
has two purposes, split it.

Check other explanations before attributing a change to the work. Did the mix of
customers change? Are the periods comparable? Check seasonality, sample size and
how much time has passed.

## Give each finding a section

1. Open with a cover. On the second slide, say what you measured, who prepared
   the analysis, when and with which sources.
2. Link each summary card to the section that supports it. A reader who stops at
   the summary should still know the findings.
3. Open each section with the finding, a sentence explaining it and the key
   figures. Show those figures once more in the supporting table. Label the
   table with the measure, group and period.
4. Close with a recommendation. Explain where to start and why, how much work
   fits and how you'll choose it. Leave individual tasks for that discussion.

Keep the stronger slide when two make the same point. Reserve dividers for the
appendix. Use the layout that best shows the comparison.

## Write slides for the room

Use a numbered eyebrow and a lowercase headline. Emphasize the phrase that
matters most. A label can stand alone. Keep the metric and unit in the source
line so the headline reads naturally.

Use a short paragraph or draw a diagram with type and brand tokens to explain a
system. Use charts for data. Keep the running footer.

Write both labels in sentence case with `.eyebrow`. The theme capitalizes the
first in pink and places the second above the footer as a muted source note.
Content starts at the top except on covers, dividers and quote slides.

## Render

Export a PDF, standalone HTML, or PPTX with marp-cli and the self-contained
theme:

```bash
npx @marp-team/marp-cli@4.5.1 <slug>.md --pdf --html --allow-local-files \
  --theme-set node_modules/@notambourine/brand-kit/deck-standalone.css \
  --engine node_modules/@notambourine/brand-kit/deck-engine.mjs \
  -o "NoTambourine · Client (Topic).pdf"
```

- `deck-standalone.css` carries the faces, every token, and the lockup as data
  URIs, so the file renders with nothing beside it. It is built from `deck.css`;
  correct the source, never the build.
- `deck-engine.mjs` sizes the `cohort`, `bars`, and `line` shapes from their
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
page. The theme reads the document root; its color fallbacks do not provide font
faces or logo data. Do not mistake a deck that renders for one whose assets
loaded.

## Shapes

Front matter sets `marp: true`, `theme: nt`, `paginate: true`, and a `footer:`
naming the client and the deck's subject. The examples are white-labelled; a
client's deck names the client and the tools they run on. Separate slides with
`---`. Select a shape with `<!-- _class: name -->`.

| Shape   | Class     | Reach for it when                                          | Source                                                                                                                                              |
| ------- | --------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cover   | `lead`    | Always, first.                                             | Eyebrow, H1, one-line purpose, date sublabel.                                                                                                       |
| Stage   | `stage`   | Always, second.                                            | H2, one or two paragraphs, then bullets of `**Label**` and its value on the next line: prepared by, period, source, anchors.                        |
| Summary | `summary` | Always, third.                                             | An ordered list of two to four claims, each ending in a link to its section: `[Slide 6](#6)`.                                                       |
| Opener  | `opener`  | A section starts.                                          | Add it to `stats`: the claim as H2, one sentence on how it came about, then the figures. Alone, it marks a section's first slide.                   |
| Break   | `divider` | The appendix begins.                                       | Numbered eyebrow and an H1 naming the section.                                                                                                      |
| Point   | none      | One claim needs its reason or a short list.                | Eyebrow, H2, at most two sentences or five bullets.                                                                                                 |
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
| Close   | none      | Always, last.                                              | The direction, broad to narrow: the focus and its evidence, the size of the effort, how the work gets chosen.                                       |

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

A short single series reads better as `bars` or a table with change marks. Name
the measure and its unit in the sublabel, since the chart carries no axis
titles.

Capture a screenshot at the viewport, not the full page: a tall capture scales
down to a sliver.

Never add a deck-local `<style>` block or hand-picked brand values. Shared decks
are immutable artifacts, so embedded overrides cannot receive later brand
corrections. Ask for a theme class here instead.

For print, set `class: theme-light` in the front matter. A `_class` directive
replaces the global class, so write `_class: lead theme-light` on that deck's
cover.

## Edit slide copy

Cut slides that describe the presentation itself. Readers can follow the
argument from the summary links, dates and section labels. Put measurement
details beside the evidence they explain.

- Mark what is believed apart from what the numbers show: start the sentence
  `**What we believe:**`.
- Name a test by the kind of change, "headline and copy", never the change
  itself.
- Pull numbers from the source with their comparison and measurement window, and
  put the source in the sublabel. Follow the voice rules for anything a client
  sees.
- Use real images only: client screenshots, charts exported from the data, or
  kit artwork. Ask for an asset rather than substituting stock or generated
  imagery. Reference them relative to the deck file.

## Check before showing

Never export a deck, or overwrite a shared PDF, until these checks have run on
that draft. Only the principal waives one; a skipped check reported afterwards
is not a waiver.

- Before building, list every label coined during analysis or in chat. None may
  appear on a slide; use the client's term or plain words.
- On every draft, sum each table, recompute each ratio, compare every figure
  that appears on two slides, and match each period to the stage slide.
- On the first full draft, once, have a fresh agent read only the rendered
  slides and report what each claims, whether its cells support that, and which
  words need explaining. Carry its findings forward by hand; never rerun it on
  later drafts.
- Check the review against the brief and inspect any small type the reviewer may
  have misread. Keep instructions to the client and unsupported explanations out
  of the deck.
- On any deck a client sees, run `/nt-voice:human-voice` on the slide copy.

Keep the running lockup so an exported PDF identifies itself. A full-bleed
`![bg]` slide hides the lockup and other corner elements. Choose the layout with
that in mind. Never retype the brand name in display type.
