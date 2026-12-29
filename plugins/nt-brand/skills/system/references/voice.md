# Voice and copy audit

Write from `doctrine/SOUL.md` (what we believe) and `doctrine/CULTURE.md` (how
we work). Run `/nt-voice:human-voice` on anything clients or strangers see.

## Say who we are and what we do

Most people meet us through a warm introduction. They want to know who this firm
is and what it does, so answer that before anything else. Use these lines as
written.

- Descriptor: `NoTambourine · a boutique AI-native engineering agency`, or under
  the wordmark the eyebrow `Boutique AI-native engineering agency`
- Headline: `We build software for people building companies.`
- How it works:
  `We're a small group of senior engineers who join your team for as long as you need us.`
- What AI-native means:
  `We use AI throughout the job, so one experienced engineer can take on more of it.`
- The work:
  `Platform migrations, redesigns, site speed and ongoing engineering.`
- Next step: [Talk to Tom](https://notambourine.com/tom)

`A small engineering firm for people building big things.` also works as a
headline. These lines can support any of the above:

- `We want you to keep hiring us because the last project paid off.`
- `An engineering team of your own, for as long as you need one.`
- `We learn a lot about your business by working on it.`
- `Launch a product, automate routine work or connect systems and data.`
- `We're comfortable working toward someone else's vision. We'll have plenty of opinions about how to get there.`

## Golden set

Learn the edit from these pairs, then write new copy for the page in front of
you. The same sentence on four pages reads as filler.

**Name who does what.** The first version leaves the reader working out who
recommended what.

- Before: "We like having the engineer who recommended the migration there when
  it goes live."
- After: "Our engineers lead the work and deal with you directly."

**Say what we do about it.** The first version is a remark about the industry.

- Before: "AI has changed how much work one experienced engineer can take on."
- After: "We use AI throughout the job, so one experienced engineer can take on
  more of it."

**Report the measurement.** The first version claims a cause the data can't
show.

- Before: "The redesign drove a 17% lift in mobile conversion."
- After: "In the first 17 days after launch, mobile conversion rose from 1.87%
  to 2.19%. Paid shopping spend roughly doubled in the second week, so we can't
  say how much came from the redesign."

**Give a recommendation the reader can weigh.** The first version has nothing to
agree or disagree with.

- Before: "We recommend prioritizing cart performance."
- After: "The cart takes six seconds to load. We have room for three changes in
  November. We'll choose them together, starting with the scripts."

**Sound like someone who enjoys the work.** The first version labels the data.
Say how we feel about it, and let the page's numbers back it up.

- Before: "How often we ship"
- After: "We like launch days. We have a lot of them."

## Give the lab report, not the diagnosis

This covers client results, reports and review decks. Our own site and marketing
copy should have a point of view.

Report what was measured, how, over what period and against what. Include what
else could explain it and what the data can't tell us. The person who knows the
client decides what it means and what to do next. If they've given you a view to
include, mark it as one: `**What we believe:**`.

## Facts

- `Tom Fuertes · Principal · NoTambourine`: 20 years of organizational-change
  experience across more than 250 engagements.
- Private-equity experience: mention only when relevant.
- Never publish a client list, a named case study, rates, margins, fixed offers,
  deal terms or scope guarantees. References and terms come through a
  conversation.
- Draw proof from the white-labelled [case studies](case-studies/README.md),
  which also cover permission, anonymity and measurement details.

## Write for the person reading

On the site, speak to "you". In a client report, "we" includes the client's
team. Name both parties in proposals and statements of work. Avoid "I"
throughout.

Use the words the client uses in conversation, in writing or on their site. A
folder name in a repository tells you very little about what they call a
project. Say "platform" unless the reader uses the vendor's product. Explain the
constraint without assigning blame, and leave out approval checklists and
instructions to the client.

Pick one plain term for a measurement, define it once and keep using it. We say
"main content" for Largest Contentful Paint (LCP).

## Style

- Headings are in sentence case, except deck headlines, which are lowercase.
  Uppercase is for pink eyebrows and deck footers.
- Skip the comma before the last "and" or "or" in a simple list.
- Use ASCII punctuation in prose. The exceptions are the interpunct between
  name, role and company, and arrows in links and before/after figures.

## Names

- Write the company name as `NoTambourine` in prose.
- `notambourine` only in a path, URL, domain, GitHub org, npm name or CSS class.
- `NoTambourine LLC` at most twice per contract: the signature block and one
  Definitions anchor.
- Never `Notambourine`, `No Tambourine`, any split form or wordplay on the
  instrument.

```sh
rg -n 'notambourine|Notambourine|[Nn]o\s+[Tt]ambourine|NoTambourine LLC' <file>
```
