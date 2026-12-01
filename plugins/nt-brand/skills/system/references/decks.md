# Deck guidance

Start from `examples/deck.md`, the recommended deck. `examples/deck-shapes.md`
shows every shape below. Both render as is.

Explain the client's system with typographic concept diagrams built from brand
tokens. Do not substitute photography or icons for a chart.

Use this slide grammar: numbered eyebrow, lowercase display headline with one
emphasized word, short body or concept diagram, source sublabel, running footer.
Use `.eyebrow` for both labels and write them in sentence case. The theme
uppercases the first in pink and turns a later one into a muted source note
pinned above the footer. Content slides anchor to the top so headlines hold
their position; only the cover, dividers, and quotes center.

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

## Say each thing once

`examples/deck.md` is the deck to copy: cover, agenda, results, what is left,
what comes next. `examples/deck-shapes.md` is the catalogue, one slide a shape,
and is not a deck to send.

- Use the fewest slides that carry the meeting. Seven is typical.
- Make each point on one slide. Two slides with the same takeaway are one slide;
  keep the shape that shows it best.
- Show each figure once. A stat card is not repeated as a table row or in a
  summary slide.
- Pick a shape because the content has its structure, never to vary the deck.
- Skip dividers under ten slides.
- Close on direction that generates work, never on a finished list of items. A
  list of five tests gets picked apart line by line; a focus, a size, and a way
  of choosing get settled in order and start the work.
- Write for the reader in the room: plain words in the headline, the metric's
  name and unit in the sublabel.

## Shapes

Front matter sets `marp: true`, `theme: nt`, `paginate: true`, and a `footer:`
naming the client by sector and the deck's subject. Separate slides with `---`.
Select a shape with `<!-- _class: name -->`.

| Shape   | Class     | Reach for it when                                          | Source                                                                                                                          |
| ------- | --------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Cover   | `lead`    | Always, first.                                             | Eyebrow, H1, one-line purpose, date sublabel.                                                                                   |
| Agenda  | none      | The meeting reports work and what comes next.              | H2 plus an ordered list of three to five items: the work done, then what comes next.                                            |
| Break   | `divider` | A section starts in a deck long enough to need sections.   | Numbered eyebrow and an H1 naming the section.                                                                                  |
| Point   | none      | One claim needs its reason or a short list.                | Eyebrow, H2, at most two sentences or five bullets.                                                                             |
| Stats   | `stats`   | Two to six figures are the finding.                        | Bullets, each `**figure**` then the label. Five or six wrap to two rows of three.                                               |
| List    | `split`   | Five or six short items would overflow one column.         | Short bullets; the theme sets them in two columns.                                                                              |
| Table   | none      | Up to five rows compare on two or three measures.          | A table, sourced in a sublabel.                                                                                                 |
| Data    | `dense`   | The reader needs every row, up to twelve.                  | A table of at most five columns under a one-line H2. Every cell stays on one line; a long first cell ends in an ellipsis.       |
| Cohort  | `cohort`  | Groups are followed over time: retention, repeat purchase. | A table of cohorts by period, at most eight rows. Percent cells tint by value; write a period that has not happened yet as `-`. |
| Bars    | `bars`    | One measure ranks categories.                              | A table of at most eight rows whose last column is the measure, left-aligned. Order rows from the largest.                      |
| Line    | `line`    | A trend runs over several series or more than six points.  | A table: the first column is the x axis and each later column a series, at most four. A bold header picks the accent series.    |
| Quote   | `quote`   | The client's own words make the point.                     | One blockquote; an italic last line is the attribution.                                                                         |
| Visual  | none      | An image supports a point without being the point.         | `![bg right:40% contain](path)` beside an eyebrow and H2.                                                                       |
| Figure  | none      | A small image needs a caption.                             | An image alone in its paragraph; an italic line captions.                                                                       |
| Shot    | `shot`    | One screenshot is the evidence.                            | One screenshot alone in its paragraph, scaled to fill the slide uncropped; an italic line captions.                             |
| Compare | `compare` | Two screenshots differ in a way worth seeing.              | Two bullets, each an image then its label on the next line.                                                                     |
| Close   | none      | Always, last.                                              | The direction, broad to narrow: the focus and its evidence, the size of the effort, how the work gets chosen.                   |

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

## Content

- Make each headline the slide's takeaway, not its topic.
- Pull numbers from the source with their comparison and measurement window, and
  put the source in the sublabel. Follow the voice rules for anything a client
  sees.
- Use real images only: client screenshots, charts exported from the data, or
  kit artwork. Ask for an asset rather than substituting stock or generated
  imagery. Reference them relative to the deck file.

Keep the running lockup so an exported PDF identifies itself. A full-bleed
`![bg]` slide hides corner furniture, including that lockup; account for the
loss when choosing that layout. Never retype the brand name in display type.
