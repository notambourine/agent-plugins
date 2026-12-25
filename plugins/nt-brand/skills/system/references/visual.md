# Visual rules

The CSS holds exact values and component behavior. This guide covers the choices
it can't make for you.

## Color

Pages and decks open and close on black, with paper between. Products and tools
can stay dark throughout. Avoid pure white and pure black in both.

Pink means "act here" or "look here", so it stays the only accent: actions,
links and the figure that matters. That is why a screen gets one pink button.
Mint covers supporting icons, structure and status. `--danger` is for errors
only, always with text and an icon so the message doesn't depend on color.

Full color is the exception: a [slide](decks.md#keep-the-background-steady) that
is one number or sentence can fill with pink or mint, and a homepage can give
its best result a mint section. Everything on it turns ink.

Links in prose need an underline, because pink and body grey have similar
luminance. Show selection by inverting to `--fg1`: pressed chips, checked boxes
and the current navigation link.

## Interaction

Buttons have soft rectangular corners; pills are for badges and chips. Use
native inputs inside labels for toggles, checkboxes and radio buttons, and keep
focus rings visible.

Only links and buttons get hover styles, and neither moves. Presses and toggles
use `--ease-spring` and entrances use `.nt-reveal`. Avoid parallax and looping
animation. Only navigation can stick to the screen, which rules out sticky calls
to action, chat bubbles and cookie banners.

## Artwork and type

- Artwork is flat, geometric and two-color. Ask for real assets if you need
  them. Avoid stock photos, generated images and hand-drawn textures. The only
  gradient is the light behind the tambourine, on a page's cover sections and a
  deck's cover, break and close.
- Icons are Lucide SVGs with rounded caps and a 1.75px stroke: 20px in
  navigation and buttons, 24px in features, 16px in inputs. Keep emoji and icon
  fonts out of the interface.
- Never redraw the logo. The [README](../README.md) says which file to use. The
  mark can run oversized off the top right corner as background artwork, faded
  into the ground and in one color. The lockup is never cropped.
  `--font-wordmark` belongs to the lockup, never to headings.
- Sentences, headings and controls are Hanken Grotesk. JetBrains Mono is for
  data: figures in tables, chart labels, sources, badges and code.
- A headline needs no colored or italic word. Its size does the work.

## Layout

- Align the header, every section and the footer to one container: `--page-max`
  wide with a `--gutter` each side. Leave generous space between blocks.
- Keep body copy in one column of at most about 68 characters (`.nt-measure`).
  Card grids take two or three columns, one on mobile, never four.
- Give cards a full border, never a colored stripe down one side. Keep corner
  radii consistent within a component.
- For [reading pages](../examples/prose.html), put `.nt-prose` inside
  `.nt-reading`. Print uses the document stylesheet, which sets its own type
  size.

## Homepage and results

Start with the [homepage example](../examples/home.html).

- `.nt-cover` opens and closes the page: black, with the light and the cropped
  tambourine. Give it `.theme-dark` and put the header or footer inside. The
  headline leads and the lockup sits in the header.
- `.nt-band` holds each section between them, on paper with `.theme-light`.
- `.nt-band--win` fills one section with mint for the page's best result. Use it
  once, with the caveat and source beside the figure.
- Draw a comparison to scale with `.nt-track`, or set both figures large with
  `.nt-figures`, the earlier one first. Never show a big number alone. End with
  a `.nt-source` naming the metric, tool and dates.
- Add the shipping band only when its data arrives.
- Use [an engagement](../examples/engagement.html) to put a result in context on
  other pages, or `.nt-result` alone when the page already explains the project.
  Follow the [case study rules](case-studies/README.md).
- Name each metric and put the earlier value first. The arrow in `.nt-result` is
  decorative, so include "to" for screen readers.
- The shipping board keeps its own table, trend indicators and activity list.
  `.nt-board-intro` applies only to the heading and copy above the heatmap.

## Markdown in documents

| To get       | Write                                                                                         |
| ------------ | --------------------------------------------------------------------------------------------- |
| Introduction | A paragraph immediately after the H1.                                                         |
| Stat cards   | Two to six bullets, each starting with a bold figure followed by a backslash (`**figure**\`). |
| Attribution  | An italic last line inside a quote.                                                           |
| Caption      | An italic line below an image in its own paragraph.                                           |

## When fonts can't load

Never substitute a Google Fonts import, including in mocks. It sends a referrer
to a third party and violates a self-only CSP, which also rules out a CDN: serve
assets from the consumer's origin or embed them as data.

Email clients and artifact hosts may reject fonts even when a page works
locally. Decide what happens there. Inline a supported face as a data URI when
the surface is worth the bytes, or accept the fallback stacks from `vars.css`.
Live wordmark text always needs the wordmark subset inlined.
