---
marp: true
theme: nt
paginate: true
footer: Ecommerce retailer / Site speed review
---

<!-- _class: lead -->

<p class="eyebrow">Site speed review</p>

# pages that load _faster_

What the September release changed, and where next quarter focuses.

<p class="eyebrow">October 2026</p>

---

<!-- _class: stage -->

<p class="eyebrow">Ecommerce retailer</p>

## what we _looked at_

The September release rebuilt how pages load on phones. We measured the twelve busiest pages before and after it.

We also followed first-time buyers by the month of their first order, to see whether they came back.

- **Prepared by**
  NoTambourine, October 2026
- **Period**
  25 August to 13 October 2026. Released 30 September
- **Source**
  Lighthouse mobile, weekly median of five runs. Store order export
- **Pages audited**
  12, covering 80% of mobile visits

---

<!-- _class: summary -->

<p class="eyebrow">Ecommerce retailer</p>

## executive _summary_

1. product pages load 40% faster on phones since the September release [Slide 4](#4)
2. the cart is still the slowest page, and scripts are most of its wait [Slide 7](#7)
3. next quarter focuses on the cart [Slide 9](#9)

---

<!-- _class: stats opener -->

<p class="eyebrow">01 / The release</p>

## product pages load _40% faster_ on phones since the September release

The release cut what each page downloads to a quarter of what it was.

- **5.0 s**
  product page load on mobile, down from 8.4 s
- **4x**
  less page weight, 206 MB to 48 MB across audited pages
- **10**
  of 12 audited pages got faster

<p class="eyebrow">Lighthouse mobile, before and after 30 September 2026</p>

---

<!-- _class: line -->

<p class="eyebrow">01 / The release</p>

## mobile load time, _by week_

| Week   | Home  | **Product** | Cart  |
| ------ | ----- | ----------- | ----- |
| 25 Aug | 7.9 s | 8.4 s       | 9.2 s |
| 1 Sep  | 7.8 s | 8.5 s       | 9.3 s |
| 8 Sep  | 7.9 s | 8.3 s       | 9.1 s |
| 15 Sep | 8.0 s | 8.4 s       | 9.2 s |
| 22 Sep | 7.9 s | 8.4 s       | 9.2 s |
| 29 Sep | 7.7 s | 8.2 s       | 9.0 s |
| 6 Oct  | 4.7 s | 5.1 s       | 6.4 s |
| 13 Oct | 4.6 s | 5.0 s       | 6.2 s |

<p class="eyebrow">Lighthouse mobile LCP (largest contentful paint), weekly median; released 30 September 2026</p>

---

<!-- _class: cohort -->

<p class="eyebrow">01 / The release</p>

## repeat orders, by month of _first order_

| First order | Buyers | Month 1 | Month 2 | Month 3 | Month 4 |
| ----------- | -----: | ------- | ------- | ------- | ------- |
| June        |  4,120 | 18.2%   | 11.4%   | 8.9%    | 7.1%    |
| July        |  3,860 | 17.6%   | 11.9%   | 9.2%    | -       |
| August      |  4,410 | 19.1%   | 12.3%   | -       | -       |
| September   |  4,050 | 23.4%   | -       | -       | -       |

<p class="eyebrow">Share of first-time buyers who ordered again, by month since first order. September has one month of data</p>

---

<!-- _class: stats opener -->

<p class="eyebrow">02 / The cart</p>

## the cart is still _the slowest page_, and scripts are most of its wait

**What we believe:** the cart matters most because it is the last step before payment.

- **6.2 s**
  cart load on mobile, down from 9.2 s
- **2.4 s**
  of that is spent waiting on third-party scripts
- **1**
  audited page still misses the 5.0 s budget

<p class="eyebrow">Mobile cart, median of five runs, 13 October 2026</p>

---

<!-- _class: bars -->

<p class="eyebrow">02 / The cart</p>

## what the cart _waits on_

| What the cart waits on | Time on mobile |
| ---------------------- | -------------- |
| Third-party scripts    | 2.4 s          |
| Product images         | 1.6 s          |
| Web fonts              | 0.7 s          |
| Promo banner           | 0.5 s          |
| _Everything else_      | 0.3 s          |
| **Cart load time**     | 6.2 s          |

<p class="eyebrow">Mobile cart, the slowest audited page; median of five runs; the parts overlap</p>

---

<!-- _class: opener -->

<p class="eyebrow">03 / Next quarter</p>

## next quarter focuses on _the cart_

1. **Focus:** the cart, the slowest audited page and the last step before payment
2. **Size:** one November release of three or four changes
3. **How:** the changes get picked in a working session, scripts first
