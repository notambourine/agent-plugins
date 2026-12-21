# NoTambourine brand kit

Use this package for NoTambourine pages, presentations and printed documents.
Start with the [installation instructions](#install-the-kit) or see the
[guide to brand references](SKILL.md) for help with writing and design.

## Choose the files you need

| Link this             | To get                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------- |
| `tokens.css`          | Fonts, design tokens and default HTML styles.                                                     |
| `vars.css`            | Design tokens only. Use this if you supply your own fonts and base styles.                        |
| `components.css`      | The page shell, `.nt-btn`, `.nt-card`, and the rest, all `var()`-based.                           |
| `tailwind.css`        | `vars.css` plus a Tailwind v4 `@theme`, so a Tailwind surface needs no bridge.                    |
| `examples/`           | Copyable HTML for every component and the page shell, a starter deck, and a deck shape catalogue. |
| `tokens/`             | The source of `vars.css` and `tailwind.css`, in DTCG format.                                      |
| `deck.css`            | The Marpit slide theme, 960x540. Load `tokens.css` on the page too.                               |
| `deck-engine.mjs`     | The marp-cli engine that sizes cohort, bars, and line slides from their tables.                   |
| `deck-standalone.css` | `deck.css` with faces, tokens, and logo inlined, for marp-cli PDF export.                         |
| `prose.css`           | `.nt-prose` for rendered markdown, on screen and on paper.                                        |
| `print.css`           | `.print-doc`: Letter page box, paper density, and the first-page lockup.                          |
| `doc-standalone.css`  | `prose.css` and `print.css` with faces, tokens, and logo inlined, for document PDFs.              |
| `doc-template.html`   | The pandoc template that wraps markdown for `doc-standalone.css`.                                 |
| `logo/`               | The mark, the lockup, the icons, and the rasters cut from them.                                   |
| `doctrine/`           | Client commitments and internal working practices. The site publishes edited versions.            |

## Build a page with the kit

Load `tokens.css` before `components.css`. Add `prose.css` for articles.

| To build        | Start with                                                                                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Homepage        | [Hero](examples/hero.html) with the static lockup, a two-column introduction and one result. Insert the shipping board at the HTML comment when data is available. |
| Project summary | [Engagement](examples/engagement.html). Copy the `.nt-result` figure by itself for a standalone comparison.                                                        |
| Reading page    | [Prose](examples/prose.html). The `.nt-reading` wrapper sets the measure and type size. Tailwind projects can also use `text-reading`.                             |
| Shipping board  | Add `.nt-board-intro` to the header above the heatmap. Keep the application's data and table markup.                                                               |

The [visual guide](references/visual.md) explains how to use the components. The
Storybook comparison at `/compare` includes design studies and a dated board
snapshot. Neither ships in the npm package.

## Tokens and examples

`tokens/*.tokens.json` is the source for every value. `npm run build:tokens`
compiles it into `vars.css` and `tailwind.css`, which are generated and
gitignored; `prepack` builds them, so the published package always carries both.
Change a value in the JSON, never in the CSS.

`examples/` holds plain HTML fragments that use only the kit's classes. Read or
paste them as-is. `npm run storybook` renders each one with the kit loaded, with
a toolbar toggle for the light theme. The built Storybook deploys to its own
Worker from `wrangler.jsonc` and is served with `noindex`.

## Logo

`scripts/build-logo.py` holds the mark's path data and the wordmark's type
parameters, and writes every file under `logo/`. It traces the wordmark out of
`fonts/nunito-latin-var.woff2`, so the outlines cannot drift from the face the
stylesheets load. Change the logo by editing that script and re-running it:

```bash
./scripts/build-logo.py    # needs rsvg-convert on PATH
```

The raster half shells out to `rsvg-convert`, which ships in librsvg:
`brew install librsvg` on macOS or Linux, the GTK runtime on Windows. The vector
half runs without it.

### Pick a file

- `lockup.svg` is the default: mark plus outlined wordmark, no font needed.
  `-white` goes on dark, pink, or a photo; `-ink` on one-color print or light
  backgrounds where pink lacks contrast.
- `monogram*` is the short form (avatar, app icon, stamp). `mark*` drops the
  letters for watermarks or anywhere `no` would read as a word.
- `favicon.svg` and `icon*.svg` cover browser tabs and app tiles, including iOS
  square and Android maskable. Use `favicon.svg` at 16px; the monogram's letters
  lose detail there.
- `lockup-text.svg` is for editing the type only. librsvg and resvg overrun its
  viewBox, so ship and rasterize `lockup.svg`.
- `logo/export/` is generated output: regenerate it, never retouch it.

### Add icons to a page

`logo/site.webmanifest` names its icons relative to itself, so it works wherever
`logo/` is served as a unit.

```html
<link rel="icon" href="/logo/favicon.svg" type="image/svg+xml" />
<link rel="icon" href="/logo/export/favicon.ico" sizes="32x32" />
<link rel="apple-touch-icon" href="/logo/export/apple-touch-icon.png" />
<link rel="manifest" href="/logo/site.webmanifest" />
```

## Install the kit

Install the package and import its stylesheets from `node_modules`. Keep copied
assets tied to the installed version.

```bash
npm install @notambourine/brand-kit
```

There is no `exports` map, so import or copy any shipped path directly:

```js
import "@notambourine/brand-kit/tokens.css";
```

```bash
cp -R node_modules/@notambourine/brand-kit/{fonts,logo} public/
```

`tokens.css` declares the `@font-face` rules and every `var()` the other
stylesheets read, so load it first and serve `fonts/` beside it. The paths
inside it are relative to the CSS file, so inlining it into a `<style>` block
breaks the faces.

### With Tailwind or StyleX

For Tailwind v4, import `tailwind.css`. It carries `vars.css` and maps it onto
Tailwind's theme names (`bg-page`, `text-fg-subtle`, `rounded-md`), so you can
switch themes with `.theme-light` without writing your own `@theme`.

```css
@import "tailwindcss";
@import "@notambourine/brand-kit/tailwind.css";
@import "@notambourine/brand-kit/components.css" layer(components);
```

For StyleX, import `vars.css` alone. Read semantic aliases with `var()`.

```js
import "@notambourine/brand-kit/vars.css";

const styles = stylex.create({
  card: { backgroundColor: "var(--bg-card)", padding: "var(--sp-6)" },
});
```

Tailwind claims the `--font-*` and `--ease-*` namespaces for its own utilities,
which is why those two groups ship a `--nt-*` primitive under the alias: a
Tailwind surface reads the primitive. StyleX hashes the names it generates and
collides with neither.

Use raw `var()` strings so each element reads its local theme. With
`stylex.defineVars`, the browser resolves values on `:root`. Elements inside
`.theme-light` can then inherit the dark value.

If you enable `useCSSLayers`, unlayered rules such as the `h1` in `elements.css`
take precedence over StyleX. Put the base styles in a layer:

```css
@import "@notambourine/brand-kit/tokens.css" layer(base);
```

## Check upgrades in the consuming project

Pin an exact version so each upgrade gets a review. A removed token can go
unnoticed when the browser uses a fallback. In CI, compare font hashes with the
files in `fonts/`, check colors against the kit and verify that each `var()`
still refers to a defined property.

## Release

Update `version` in `package.json` and the lockfile, then merge to main. The
publish workflow releases versions that are not already on npm and tags the
published commit. Formatting must pass before the package is packed or
published.

Publishing uses npm trusted publishing with provenance.

## License

MIT for the stylesheets and `SKILL.md`. The faces in `fonts/` are SIL Open Font
License; see `fonts/OFL.txt`.
