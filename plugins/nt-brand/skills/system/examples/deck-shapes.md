---
marp: true
theme: nt
paginate: true
footer: Ecommerce retailer / Shape catalogue
---

<!-- _class: lead -->

<p class="eyebrow">Cover / class lead</p>

# choosing a _slide layout_

Pick the layout that makes your point easiest to see.

<p class="eyebrow">October 2026</p>

---

<!-- _class: stage -->

<p class="eyebrow">Stage / class stage</p>

## explain _what you measured_

Say what changed and what you compared it with. Define a term here once: main content is Largest Contentful Paint (LCP).

Put dates, sources and sample size alongside the introduction.

- **Prepared by**
  NoTambourine, October 2026
- **Period**
  25 August to 13 October 2026
- **Source**
  Lighthouse mobile, median of five runs
- **Pages audited**
  12, covering 80% of mobile visits

---

<!-- _class: summary -->

<p class="eyebrow">Summary / class summary</p>

## _link_ each finding to its evidence

1. the main content on mobile product pages appears 3.4 seconds sooner [Slide 4](#4)
2. the cart is still the slowest page, and third-party scripts take 2.4 seconds [Slide 13](#13)
3. in November we'll work on the cart [Slide 20](#20)

---

<!-- _class: stats opener -->

<p class="eyebrow">Opener / class stats opener</p>

## open with _what changed_

Use one sentence to say what was compared.

- **5.0 s**
  until the main content appears on mobile product pages, down from 8.4 s
- **77%**
  less data downloaded, a combined 206 MB to 48 MB
- **10**
  of 12 audited pages got faster

<p class="eyebrow">Lighthouse mobile, before and after 30 September 2026</p>

---

<!-- _class: divider -->

<p class="eyebrow">Break / class divider</p>

# _appendix_

---

<p class="eyebrow">Point / no class</p>

## one claim and its _reason_

The cart's main content appears in 6.2 s on mobile, down from 9.2 s. It is still the slowest audited page.

<p class="eyebrow">Mobile cart, median of five runs</p>

---

<!-- _class: stats -->

<p class="eyebrow">Stats / class stats</p>

## show up to _four figures_ in a row

- **77%**
  less data downloaded, a combined 206 MB to 48 MB across audited pages
- **5.0 s**
  until the main content appears on mobile product pages, down from 8.4 s
- **0**
  layout shift on every audited page

<p class="eyebrow">Lighthouse mobile, before and after 30 September 2026</p>

---

<!-- _class: stats -->

<p class="eyebrow">Stats / class stats</p>

## five or six figures wrap to _two_ rows

- **77%**
  less data downloaded, a combined 206 MB to 48 MB
- **5.0 s**
  until the product page's main content appears, <span class="down good">-40.5%</span> from 8.4 s
- **0**
  layout shift on every audited page
- **10**
  of 12 audited pages got faster
- **8**
  pages inside the 5.0 s budget
- **4**
  pages over budget, including the cart at 6.2 s

<p class="eyebrow">Lighthouse mobile, before and after 30 September 2026</p>

---

<!-- _class: split -->

<p class="eyebrow">List / class split</p>

## six short items take _two_ columns

- Defer the reviews widget
- Size product images for phones
- Reserve space for the promo banner
- Preload the cart's headline font
- Drop the unused test script
- Set a page-weight budget

---

<p class="eyebrow">Table / no class</p>

## compare up to _five rows_

| Page       | Main content before | Main content after |
| ---------- | ------------------- | ------------------ |
| Home       | 7.9 s               | 4.6 s              |
| Product    | 8.4 s               | 5.0 s              |
| Cart       | 9.2 s               | 6.2 s              |
| **Median** | 8.4 s               | 5.0 s              |

<p class="eyebrow">Lighthouse mobile LCP, audited pages; a bold first cell lifts its row</p>

---

<!-- _class: dense -->

<p class="eyebrow">Data / class dense</p>

## show up to _twelve rows_ of detail

| Page                                                                          | LCP before | LCP after |                                Change | Budget                               |
| ----------------------------------------------------------------------------- | ---------: | --------: | ------------------------------------: | ------------------------------------ |
| /                                                                             |      7.9 s |     4.6 s | <span class="down good">-41.8%</span> | <span class="pass">Pass</span>       |
| /products/merino-crew-neck-sweater                                            |      8.4 s |     5.0 s | <span class="down good">-40.5%</span> | <span class="pass">Pass</span>       |
| /cart                                                                         |      9.2 s |     6.2 s | <span class="down good">-32.6%</span> | <span class="fail">Fail</span>       |
| /collections/womens-outerwear/waterproof-jackets-and-shells?sort=best-selling |      8.8 s |     5.4 s | <span class="down good">-38.6%</span> | <span class="warn">Needs work</span> |
| /collections/mens                                                             |      8.1 s |     4.9 s | <span class="down good">-39.5%</span> | <span class="pass">Pass</span>       |
| /collections/sale                                                             |      8.6 s |     5.2 s | <span class="down good">-39.5%</span> | <span class="warn">Needs work</span> |
| /search                                                                       |      6.4 s |     4.4 s | <span class="down good">-31.3%</span> | <span class="pass">Pass</span>       |
| /account/login                                                                |      5.1 s |     3.9 s | <span class="down good">-23.5%</span> | <span class="pass">Pass</span>       |
| /pages/size-guide                                                             |      4.8 s |     4.8 s |        <span class="flat">0.0%</span> | <span class="pass">Pass</span>       |
| /pages/store-locator                                                          |      5.8 s |     6.0 s |     <span class="up bad">+3.4%</span> | <span class="warn">Needs work</span> |
| /blog/how-to-layer                                                            |      5.6 s |     4.1 s | <span class="down good">-26.8%</span> | <span class="pass">Pass</span>       |
| /checkout                                                                     |      7.2 s |     5.0 s | <span class="down good">-30.6%</span> | <span class="pass">Pass</span>       |

<p class="eyebrow">Lighthouse mobile LCP, before and after 30 September 2026; pass to 5.0 s, needs work to 6.0 s, fail above</p>

---

<!-- _class: cohort -->

<p class="eyebrow">Cohort / class cohort</p>

## groups followed over _time_

| First order | Buyers | Month 1 | Month 2 | Month 3 | Month 4 |
| ----------- | -----: | ------- | ------- | ------- | ------- |
| June        |  4,120 | 18.2%   | 11.4%   | 8.9%    | 7.1%    |
| July        |  3,860 | 17.6%   | 11.9%   | 9.2%    | -       |
| August      |  4,410 | 19.1%   | 12.3%   | -       | -       |
| September   |  4,050 | 23.4%   | -       | -       | -       |

<p class="eyebrow">Share of first-time buyers who ordered again, by month since first order</p>

---

<!-- _class: bars -->

<p class="eyebrow">Bars / class bars</p>

## one measure, _ranked_

| What the cart waits on | Time on mobile |
| ---------------------- | -------------- |
| Third-party scripts    | 2.4 s          |
| Product images         | 1.6 s          |
| Web fonts              | 0.7 s          |
| Promo banner           | 0.5 s          |
| _Everything else_      | 1.0 s          |
| **Main content**       | 6.2 s          |

<p class="eyebrow">Mobile cart, median of five runs; an italic first cell mutes its row, a bold one is the total</p>

---

<!-- _class: line -->

<p class="eyebrow">Line / class line</p>

## a trend across several _series_

| Week   | Home  | Product | **Cart** |
| ------ | ----- | ------- | -------- |
| 25 Aug | 7.9 s | 8.4 s   | 9.2 s    |
| 1 Sep  | 7.8 s | 8.5 s   | 9.3 s    |
| 8 Sep  | 7.9 s | 8.3 s   | 9.1 s    |
| 15 Sep | 8.0 s | 8.4 s   | 9.2 s    |
| 22 Sep | 7.9 s | 8.4 s   | 9.2 s    |
| 29 Sep | 7.7 s | 8.2 s   | 9.0 s    |
| 6 Oct  | 4.7 s | 5.1 s   | 6.4 s    |
| 13 Oct | 4.6 s | 5.0 s   | 6.2 s    |

<p class="eyebrow">Lighthouse mobile LCP, weekly median; a bold header picks the accent series</p>

---

<!-- _class: quote -->

> Product pages feel quick now. The cart is the one we still hear about.
>
> _Head of ecommerce_

---

![bg right:40% contain](../logo/export/mark-1024.png)

<p class="eyebrow">Visual / no class</p>

## an image _beside_ the point

A change that adds page weight past the budget fails before it ships.

---

<p class="eyebrow">Figure / no class</p>

## a small image and its _caption_

![w:420](../logo/export/lockup-1024.png)

_A failing check on a change that adds 400 KB._

---

<!-- _class: shot -->

<p class="eyebrow">Shot / class shot</p>

## one screenshot is the _evidence_

![The budget check](../logo/export/lockup-2048.png)

_The same check, as the reviewer sees it._

---

<!-- _class: compare -->

<p class="eyebrow">Compare / class compare</p>

## two screenshots, _side_ by side

- ![The budget check on desktop](../logo/export/lockup-1024.png)
  Desktop
- ![The budget check on a phone](../logo/export/monogram-1024.png)
  Phone

<p class="eyebrow">Captured 15 October 2026</p>

---

<p class="eyebrow">Close / no class</p>

## explain _where to start_ and why

1. The cart is the slowest page we tested, and it comes just before customers pay.
2. We have room for three or four changes in the November release.
3. We'll choose them together, starting with third-party scripts.
