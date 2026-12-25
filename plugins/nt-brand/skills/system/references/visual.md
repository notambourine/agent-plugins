# Visual rules

The CSS holds exact values and component behavior. This guide covers the choices
it can't make for you.

## Color

Start with the dark theme. Light is for print, press pages and occasional
emails, with paper for cards and rose-black for headings. Avoid pure white and
pure black in both.

Pink means "act here" or "look here", so it stays the only accent: actions,
links and headline emphasis. That is why a screen gets one pink button. Mint
covers supporting icons, structure and status. `--danger` is for errors only,
always with text and an icon so the message doesn't depend on color.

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
  gradient allowed is a single radial halo behind a hero lockup.
- Icons are Lucide SVGs with rounded caps and a 1.75px stroke: 20px in
  navigation and buttons, 24px in features, 16px in inputs. Keep emoji and icon
  fonts out of the interface.
- Never redraw the logo. The [README](../README.md) says which file to use.
  `--font-wordmark` belongs to the lockup, never to headings.
- Body text uses `--font-body` and controls use `--font-accent`, both JetBrains
  Mono. `--fs-reading` is for long articles; controls and data tables stay
  compact.
- The drawn pink italic is for a word that deserves extra attention. A headline
  can stand without it.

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

Start with the [homepage example](../examples/hero.html). The static lockup is
the H1, so the home header omits it. Every other page has it in the header.

- In `.nt-intro`, the left column holds the headline and large primary action,
  and the right shows one engagement. On a phone the introduction comes first.
- If shipping data is available, put the heatmap and its `.nt-strip` between the
  lockup and the introduction. Hide both until the data arrives.
- Use [an engagement](../examples/engagement.html) to put a result in context,
  or `.nt-result` alone when the page already explains the project. Keep the
  comparison and source visible and put supporting detail in the disclosure.
  Follow the [case study rules](case-studies/README.md).
- Name each metric and put the earlier value first. The arrow is decorative, so
  include "to" for screen readers.
- The shipping board keeps its own table, trend indicators and activity list.
  `.nt-board-intro` applies only to the heading and copy above the heatmap.

## Markdown in documents

| To get              | Write                                                                                         |
| ------------------- | --------------------------------------------------------------------------------------------- |
| Pink title emphasis | One `*word*` in the H1. H2s and bullet markers are already pink. Leave H2s unstyled.          |
| Introduction        | A paragraph immediately after the H1.                                                         |
| Stat cards          | Two to six bullets, each starting with a bold figure followed by a backslash (`**figure**\`). |
| Attribution         | An italic last line inside a quote.                                                           |
| Caption             | An italic line below an image in its own paragraph.                                           |

## When fonts can't load

Never substitute a Google Fonts import, including in mocks. It sends a referrer
to a third party and violates a self-only CSP, which also rules out a CDN: serve
assets from the consumer's origin or embed them as data.

Email clients and artifact hosts may reject fonts even when a page works
locally. Decide what happens there. Inline a supported face as a data URI when
the surface is worth the bytes, or accept the fallback stacks from `vars.css`.
Live wordmark text always needs the wordmark subset inlined.
