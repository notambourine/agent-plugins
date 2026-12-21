# Document guidance

For a proposal, contract, statement of work or report, write the document in
Markdown. The [visual rules](visual.md) show how lists, images and quotes will
print.

## Give the document a title and reference number

Start the file with this front matter.

```yaml
---
pagetitle: NoTambourine · Client (SOW 2)
ref: NTB-CLI-SOW2
---
```

## Export the PDF

Use pandoc to create a self-contained HTML file, then print it with Chrome.

```bash
KIT=node_modules/@notambourine/brand-kit
pandoc <slug>.md -f gfm+yaml_metadata_block -s --embed-resources \
  --template $KIT/doc-template.html --css $KIT/doc-standalone.css -o doc.html
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless \
  --no-pdf-header-footer \
  --print-to-pdf="NoTambourine · Client (SOW 2) NTB-CLI-SOW2.pdf" doc.html
```

- `ref` prints in every page's footer beside the page number. Build it as
  `NTB-<client code>-<document><number>` and use the same string in the filename
  and the DocuSign envelope, so a citation finds all three.
- `-f gfm` keeps a lone image a paragraph rather than a `<figure>` and turns a
  trailing `\` into the break a stat card needs.
- `doc-standalone.css` carries the faces, tokens, and lockup as data URIs, so
  `doc.html` is also a single file to attach. It is built from `prose.css` and
  `print.css`; correct the sources, never the build.
- The page box, margins, page numbers, light theme, and lockup come from the
  sheet. Never add a document-local `<style>` or print flags for them.
- Chrome may refuse to launch in a sandboxed agent shell; rerun the print
  unsandboxed.

## Lay out the document

- Start with `# NoTambourine · Client (*SOW 2*)`. Both parties appear in the
  title. You can leave them out of the body. Only the short document name gets
  emphasis.
- State the purpose in the first paragraph. It prints in larger type. Put
  references in the next paragraph.
- Give each section an H2 and each clause an H3. The stylesheet colors H2s and
  bullet markers pink automatically. Leave emphasis out of H2s.
- Put fees and dates in a table and right-align money columns with `---:`. Put
  figures worth seeing first in stat cards.
- For signatures, put the parties in the table header. Add rows for `Name`,
  `Signature` and `Date`. Leave the signature and date cells empty so the
  stylesheet can draw the lines.
- Follow the voice rules for anything a client signs or reads.
