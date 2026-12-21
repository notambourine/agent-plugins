# Voice and copy audit

Write from `doctrine/SOUL.md` (what we believe) and `doctrine/CULTURE.md` (how
we work). Run `/nt-voice:human-voice` on anything clients or strangers see.

## Golden set

### Headline options

Our first choice is `We build software for people building companies.`

Each of these alternatives can stand on its own.

- `A little more engineering behind your ambitions.`
- `A small engineering firm for people building big things.`
- `A small company in the business of helping other companies grow.`

Write for someone who already has plans for the business. Give their team credit
for the work underway and be specific about where we can help.

### Supporting copy

- `NoTambourine · a boutique AI-native engineering agency`, or under the
  wordmark the eyebrow `Boutique AI-native engineering agency`
- `We want you to keep hiring us because the last project paid off.`
- `An engineering team of your own, for as long as you need one.`
- `We learn a lot about your business by working on it.`
- `Platform migrations, redesigns, site speed, and ongoing engineering.`
- `Launch a product, automate routine work, or connect systems and data.`
- `We're comfortable working toward someone else's vision. We'll have plenty of opinions about how to get there.`
- [Talk to Tom](https://notambourine.com/tom)

## Facts

- `Tom Fuertes · Principal · NoTambourine`: 20 years of organizational-change
  experience across more than 250 engagements.
- Private-equity experience: mention only when relevant.
- Never publish a client list, a named case study, rates, margins, fixed offers,
  deal terms, or scope guarantees. References and terms come through a
  conversation.
- Draw proof from the white-labelled [case studies](case-studies/README.md).

## Write for the person reading

On the site, speak to "you". In a client report, "we" includes the client's
team. Name both parties in proposals and statements of work. Avoid "I"
throughout.

Use the words the client uses in conversation, in writing or on their site. A
folder name in a repository tells you very little about what they call a
project. Say "platform" unless the reader uses the vendor's product. Explain the
constraint without assigning blame.

Give a recommendation the reader can weigh. "The cart takes six seconds to load.
We have room for three changes in November. We'll choose them together, starting
with the scripts." Leave out approval checklists and instructions to the client.

Use the [case study rules](case-studies/README.md) for permission, anonymity and
measurement details. Write headings in sentence case. Reserve uppercase for pink
eyebrows and deck footers. Use ASCII punctuation except for the interpunct
between name, role and company.

## Names

- Write the company name as `NoTambourine` in prose.
- `notambourine` only in a path, URL, domain, GitHub org, npm name, or CSS
  class.
- `NoTambourine LLC` at most twice per contract: the signature block and one
  Definitions anchor.
- Never `Notambourine`, `No Tambourine`, any split form, or wordplay on the
  instrument.

```sh
rg -n 'notambourine|Notambourine|[Nn]o\s+[Tt]ambourine|NoTambourine LLC' <file>
```
