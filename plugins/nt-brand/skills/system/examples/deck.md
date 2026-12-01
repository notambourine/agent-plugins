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

<p class="eyebrow">Agenda</p>

## what shipped, then what comes _next_

1. What the September release changed
2. Where the cart stands
3. Where next quarter focuses

---

<!-- _class: stats -->

<p class="eyebrow">01 / Results</p>

## ten of twelve pages got _faster_

- **4x**
  less page weight, 206 MB to 48 MB across audited pages
- **5.0 s**
  product page load on mobile, down from 8.4 s
- **0**
  layout shift on every audited page

<p class="eyebrow">Lighthouse mobile, before and after 30 September 2026</p>

---

<!-- _class: line -->

<p class="eyebrow">01 / Results</p>

## load time fell the week of the _release_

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

<p class="eyebrow">Lighthouse mobile LCP (largest contentful paint), weekly median; released 30 September 2026</p>

---

<!-- _class: cohort -->

<p class="eyebrow">01 / Results</p>

## September's buyers came _back_ soonest

| First order | Buyers | Month 1 | Month 2 | Month 3 | Month 4 |
| ----------- | -----: | ------- | ------- | ------- | ------- |
| June        |  4,120 | 18.2%   | 11.4%   | 8.9%    | 7.1%    |
| July        |  3,860 | 17.6%   | 11.9%   | 9.2%    | -       |
| August      |  4,410 | 19.1%   | 12.3%   | -       | -       |
| September   |  4,050 | 23.4%   | -       | -       | -       |

<p class="eyebrow">Share of first-time buyers who ordered again, by month since first order</p>

---

<!-- _class: bars -->

<p class="eyebrow">02 / The cart</p>

## scripts are the cart's _longest_ wait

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

<p class="eyebrow">03 / Next quarter</p>

## next quarter focuses on the _cart_

1. **Focus:** the cart, the slowest audited page and the last step before payment
2. **Size:** one November release of three or four changes
3. **How:** the changes get picked in a working session, scripts first
