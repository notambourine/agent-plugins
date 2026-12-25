# Deck guidance

Start from the example closest to your deck: a
[client review](../examples/deck.md) led by data, a
[proposal](../examples/deck-proposal.md) led by words, or a
[live recap](../examples/deck-recap.md) that runs on color. They share a look,
not an outline. Storybook shows every slide type under Decks.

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

## Design each slide around its point

Start from the claim, not the layout. Decide what would make it obvious from the
back of the room (a figure beside the one it beat, a bar split to scale, two
screenshots, a sentence on its own), then build that. The [shapes](#shapes) are
shortcuts for common cases. Use one when it shows the point best and compose the
slide when none does.

To compose, put a `<style scoped>` on the slide and write any layout you like in
HTML and CSS. Take every color and font from a token (`var(--accent)`,
`var(--bg-raised)`, `var(--font-display)`), so the deck still picks up brand
corrections and the slide works on any ground. Leave the lockup, footer and page
number in place. Most of the example slides are built this way.

Never leave a big number alone. Put what it's measured against on the same
slide, such as the earlier value, the target or the rest of the group, and draw
the difference to scale when you can. A total with nothing beside it says
little, however large you set it.

When the subject is software, show the software. A price field, an order list or
a chat thread drawn in markup explains more than a paragraph about it. Label it
illustrative unless it is a real screen.

Let the content vary the pace: a figure, then a chart, then a table, then a
screenshot. The background stays put.

### Keep the background steady

Slides are paper, so a change of background means something. The first and last
are always black, with the tambourine and its light: `lead` opens, `close` ends,
and `divider` marks the appendix. Nobody picks a color for those.

| Class  | What it does                                                             |
| ------ | ------------------------------------------------------------------------ |
| none   | Paper. Anything a reader has to read: tables, charts, methods.           |
| `pink` | Fills the slide. The thing to act on.                                    |
| `mint` | Fills the slide. A result that went well.                                |
| `dark` | Near-black for a whole deck shown in a dark room. Set it on every slide. |

Fill a slide with color only when a single number or sentence is the point, on
about one slide in four, and never for a table, a chart or a method. A deck
presented live, such as a recap or an award, can use color more often, including
behind one simple comparison.

On paper, pink marks the one figure, row or line that matters, and everything
else stays grey. Sentences are Hanken Grotesk. Figures, axis labels and sources
are JetBrains Mono.

## Write slides for the room

- Headlines are lowercase and state the point. Tint a figure in one with `<b>`
  when the slide turns on it; most need nothing.
- Put the metric, unit, period and source in the sublabel so the headline reads
  naturally. Charts carry no axis titles, so the reader needs it there.
- Put the source in a last `<p class="eyebrow">`, which the theme sets above the
  footer. A label above the headline is optional, and most slides are better
  without one.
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

| Shape     | Class     | Use it when                                                | Source                                                                                                                                              |
| --------- | --------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cover     | `lead`    | The deck opens.                                            | H1, then one line with the subject and date.                                                                                                        |
| Stage     | `stage`   | The reader needs to know what was measured.                | H2, one or two paragraphs, then bullets of `**Label**` and its value on the next line: prepared by, period, source, anchors.                        |
| Summary   | `summary` | The deck has several findings.                             | An ordered list of two to four findings, each led by a bold figure and ending in a link to its slide: `[Slide 6](#6)`.                              |
| Break     | `divider` | The appendix begins.                                       | An H1 naming the section.                                                                                                                           |
| Point     | none      | One finding needs a sentence or a short list.              | Eyebrow, H2, at most two sentences or five bullets.                                                                                                 |
| Stats     | `stats`   | Two to six figures are the finding.                        | Bullets, each `**figure**` then the label. Five or six wrap to two rows of three.                                                                   |
| List      | `split`   | Five or six short items would overflow one column.         | Short bullets; the theme sets them in two columns.                                                                                                  |
| Table     | none      | Up to five rows compare on two or three measures.          | A table, sourced in a sublabel.                                                                                                                     |
| Data      | `dense`   | The reader needs every row, up to twelve.                  | A table of at most five columns under a one-line H2. Every cell stays on one line; a long first cell ends in an ellipsis.                           |
| Cohort    | `cohort`  | Groups are followed over time: retention, repeat purchase. | A table of cohorts by period, at most seven rows under a one-line H2. Percent cells tint by value; write a period that has not happened yet as `-`. |
| Bars      | `bars`    | One measure ranks categories.                              | A table of at most eight rows whose last column is the measure, left-aligned. Order rows from the largest; the first takes the pink.                |
| Line      | `line`    | A trend runs over several series or more than six points.  | A table: the first column is the x axis and each later column a series, at most four. A bold header picks the accent series.                        |
| Quote     | `quote`   | The client's own words make the point.                     | One blockquote; an italic last line is the attribution.                                                                                             |
| Visual    | none      | An image supports a point without being the point.         | `![bg right:40% contain](path)` beside an eyebrow and H2.                                                                                           |
| Figure    | none      | A small image needs a caption.                             | An image alone in its paragraph; an italic line captions.                                                                                           |
| Shot      | `shot`    | One screenshot is the evidence.                            | One screenshot alone in its paragraph, scaled to fill the slide uncropped; an italic line captions.                                                 |
| Compare   | `compare` | Two screenshots differ in a way worth seeing.              | Two bullets, each an image then its label on the next line.                                                                                         |
| Statement | none      | A paragraph is the whole slide, such as the method.        | `<p class="say">` with the facts in `<b>`.                                                                                                          |
| Close     | `close`   | The deck ends on an agreed next step.                      | H2 with the direction, then why, how much fits and how the work gets chosen.                                                                        |

In any table, a `---:` column right-aligns its figures and sets them in mono,
and a long first cell wraps unless the slide is `dense`. Two sets of inline
marks work in a cell or a stat label:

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

Never hard-code a brand color or font, and never restyle the whole deck with an
unscoped `<style>`: both miss later brand corrections. When the same composed
layout turns up in a second deck, propose it as a shape here.

Keep the running lockup and footer so an exported PDF identifies itself. A
full-bleed `![bg]` slide hides both. Never retype the brand name in display
type.

## Check before showing

Never export a deck, or overwrite a shared PDF, until these checks have run on
that draft. Only the principal can waive one, and they have to do it before the
export.

- **The look.** Render every slide to an image (`--images png` in place of
  `--pdf`) and look at each one, then at the deck as a run. Fix anything
  clipped, colliding, off the margins or too small to read across a room, any
  slide whose point isn't the first thing you see. Then put them all on one
  sheet and look at the run: fix a background that changes without a reason and
  any stretch that looks the same. Render again after fixing.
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
