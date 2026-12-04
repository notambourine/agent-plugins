# Voice and copy audit

Write from `doctrine/SOUL.md` (what we believe) and `doctrine/CULTURE.md` (how
we work). Run `/nt-voice:human-voice` on anything clients or strangers see.

## Golden set

Pick and combine these lines; write new copy in their register. The site owns
where each one lives.

- `NoTambourine · a boutique AI-native engineering agency`, or under the
  wordmark the eyebrow `Boutique AI-native engineering agency`
- `We want you to keep hiring us because the last project paid off.`
- `A skunkworks team that moves your numbers.`
- `Senior engineers who join your team and lead delivery.`
- `Platform migrations, redesigns, site speed, and ongoing engineering.`
- `Launch a product, automate routine work, or connect systems and data.`
- `We plan each project around the business result it should produce.`
- `Start a conversation`, linked to https://notambourine.com/tom
- The headings in `doctrine/SOUL.md`

## Facts

- `Tom Fuertes · Principal · NoTambourine`: 20 years of organizational-change
  experience across more than 250 engagements.
- Private-equity experience: mention only when relevant.
- Never publish a client list, a named case study, rates, margins, fixed offers,
  deal terms, or scope guarantees. References and terms come through a
  conversation.
- Draw proof from the white-labelled [case studies](case-studies/README.md).

## Rules

- Site copy says "you". A client deliverable's "we" is the client's organization
  with us inside it. A proposal or SOW names the parties. Never write "I".
- Back claims with client numbers, shared with permission. For an unnamed
  client, state the metric, the comparison, and the measurement window.
- Report status, facts, and what the numbers show. Never hand the client
  instructions: no `Name an owner`, `Needed from you`, or `for your agreement`.
- Bring direction that generates work, broad to narrow: the focus and its
  evidence, the size of the effort, then how the work gets chosen. Never bring a
  finished list of items to approve.
- Use plain words. A term is the client's only when it comes from something they
  wrote, said, or show on their own site; a name in the repo is not.
- Say "platform", not a vendor, unless the reader runs on it.
- Describe constraints without blaming whoever built the system.
- Sentence case; uppercase only for pink eyebrows and deck footers. ASCII
  punctuation; the interpunct separates name, role, and company.

## Names

- `NoTambourine` in every human-facing sentence.
- `notambourine` only in a path, URL, domain, GitHub org, npm name, or CSS
  class.
- `NoTambourine LLC` at most twice per contract: the signature block and one
  Definitions anchor.
- Never `Notambourine`, `No Tambourine`, any split form, or wordplay on the
  instrument.

```sh
rg -n 'notambourine|Notambourine|[Nn]o\s+[Tt]ambourine|NoTambourine LLC' <file>
```
