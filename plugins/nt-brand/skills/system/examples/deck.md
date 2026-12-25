---
marp: true
theme: nt
paginate: true
footer: Ecommerce retailer / Site speed review
---

<!-- _class: lead -->

# a faster store on mobile

Site speed review, October 2026

---

<!-- _class: mint -->

<style scoped>
.half { position: absolute; inset: 0; display: grid; grid-template-columns: 1fr 1fr; }
.half > div { padding: 56px 48px 0 56px; }
.half > div + div { background: var(--nt-pink); }
.half h2 { height: 2.2em; margin: 0; }
.half b { display: block; margin: 34px 0 26px -8px; font-size: 190px; font-weight: 800; line-height: 0.9; letter-spacing: -0.045em; white-space: nowrap; }
.half small { margin-left: 0.15em; font-size: 0.3em; }
</style>

<div class="half">
<div><h2>product pages got faster</h2><b>5.0<small>s</small></b><p>Down from 8.4 seconds before the September release. <a href="#4">Slide 4</a></p></div>
<div><h2>the cart is next</h2><b>6.2<small>s</small></b><p>Down from 9.2, but still the slowest page. The target is 5.0. <a href="#7">Slide 7</a></p></div>
</div>

---

<p class="say">We loaded the <b>12 busiest pages</b> on a phone, <b>five times a week for eight weeks</b>, and timed how long the <b>main content</b> took to appear. Then we checked whether <b>first-time buyers</b> came back.</p>

<p class="eyebrow">Speed: Largest Contentful Paint (LCP), Lighthouse mobile, weekly median, 25 August to 13 October 2026.<br>Pages: 80% of mobile visits. Orders: store data, June to September 2026.</p>

---

<style scoped>
.film { display: grid; grid-template-columns: 84px repeat(7, 1fr); gap: 14px; }
.film .lab { align-self: center; line-height: 1.2; color: var(--fg1); }
.film .fr { height: 134px; overflow: hidden; }
.film .fr:not(.done) { opacity: 0.35; }
.film .tk { font: 13px/1 var(--font-mono); color: var(--fg3); }
.ph { position: relative; width: 15em; height: 30em; box-sizing: border-box; padding: .55em; border-radius: 2.3em; background: #000; color: #1a1517; font-family: var(--font-display); line-height: 1.2; }
.ph .scr { height: 100%; box-sizing: border-box; border-radius: 1.8em; overflow: hidden; background: var(--nt-paper); padding: 1.1em; }
.ph .nav { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1em; }
.ph .nav span { font-weight: 800; letter-spacing: -.03em; font-size: 1.15em; }
.ph .nav i { width: 1.1em; height: .5em; border-block: .14em solid; }
.ph .nav u { width: .75em; height: .75em; border: .14em solid; border-radius: .15em; }
.ph .hero { height: 14.2em; border-radius: .8em; background: #e4dde1; display: grid; place-items: center; margin-bottom: 1em; }
.ph .hero.on { background: var(--nt-mint); }
.ph svg { width: auto; height: 11em; fill: var(--nt-paper-warm); }
.ph .t { font-weight: 700; font-size: 1.15em; }
.ph .pr { margin: .25em 0 1em; }
.ph .buy { background: #1a1517; color: #fff; border-radius: .7em; text-align: center; padding: .75em; font-weight: 700; }
.ph .h { font-size: 1.6em; font-weight: 800; letter-spacing: -.03em; margin: .4em 0 .8em; }
.ph .sk { background: #e0d8dc; border-radius: .4em; height: .9em; }
.ph .row { display: flex; gap: .9em; margin-bottom: 1.1em; }
.ph .th { width: 4.4em; height: 4.8em; flex: none; border-radius: .7em; }
.ph .sl { flex: 1; padding-top: .7em; } .ph .sl .s { width: 55%; margin-top: .7em; }
.ph .tot { margin: 2em 0 1em; } .ph .btn2 { height: 2.8em; border-radius: .7em; }
</style>

## shoppers see the product 3.4 seconds sooner

<div class="film">
<div></div><div class="tk">3 s</div><div class="tk">4 s</div><div class="tk">5 s</div><div class="tk">6 s</div><div class="tk">7 s</div><div class="tk">8 s</div><div class="tk">9 s</div>
<div class="lab"><b>Before<br>8.4 s</b></div><div class="fr "><div class="ph " style="font-size:6.35px"><div class="scr"><div class="nav"><i></i><span>shop</span><u></u></div><div class="hero "></div><div class="t">Stoneware vase</div><div class="pr">$48</div><div class="buy">Add to bag</div></div></div></div><div class="fr "><div class="ph " style="font-size:6.35px"><div class="scr"><div class="nav"><i></i><span>shop</span><u></u></div><div class="hero "></div><div class="t">Stoneware vase</div><div class="pr">$48</div><div class="buy">Add to bag</div></div></div></div><div class="fr "><div class="ph " style="font-size:6.35px"><div class="scr"><div class="nav"><i></i><span>shop</span><u></u></div><div class="hero "></div><div class="t">Stoneware vase</div><div class="pr">$48</div><div class="buy">Add to bag</div></div></div></div><div class="fr "><div class="ph " style="font-size:6.35px"><div class="scr"><div class="nav"><i></i><span>shop</span><u></u></div><div class="hero "></div><div class="t">Stoneware vase</div><div class="pr">$48</div><div class="buy">Add to bag</div></div></div></div><div class="fr "><div class="ph " style="font-size:6.35px"><div class="scr"><div class="nav"><i></i><span>shop</span><u></u></div><div class="hero "></div><div class="t">Stoneware vase</div><div class="pr">$48</div><div class="buy">Add to bag</div></div></div></div><div class="fr "><div class="ph " style="font-size:6.35px"><div class="scr"><div class="nav"><i></i><span>shop</span><u></u></div><div class="hero "></div><div class="t">Stoneware vase</div><div class="pr">$48</div><div class="buy">Add to bag</div></div></div></div><div class="fr done"><div class="ph " style="font-size:6.35px"><div class="scr"><div class="nav"><i></i><span>shop</span><u></u></div><div class="hero on"><svg viewBox="0 0 60 80"><path d="M23 6h14v13c0 6 13 13 13 31 0 16-8 24-20 24S10 66 10 50c0-18 13-25 13-31z"/></svg></div><div class="t">Stoneware vase</div><div class="pr">$48</div><div class="buy">Add to bag</div></div></div></div>
<div class="lab"><b>Now<br>5.0 s</b></div><div class="fr "><div class="ph " style="font-size:6.35px"><div class="scr"><div class="nav"><i></i><span>shop</span><u></u></div><div class="hero "></div><div class="t">Stoneware vase</div><div class="pr">$48</div><div class="buy">Add to bag</div></div></div></div><div class="fr "><div class="ph " style="font-size:6.35px"><div class="scr"><div class="nav"><i></i><span>shop</span><u></u></div><div class="hero "></div><div class="t">Stoneware vase</div><div class="pr">$48</div><div class="buy">Add to bag</div></div></div></div><div class="fr done"><div class="ph " style="font-size:6.35px"><div class="scr"><div class="nav"><i></i><span>shop</span><u></u></div><div class="hero on"><svg viewBox="0 0 60 80"><path d="M23 6h14v13c0 6 13 13 13 31 0 16-8 24-20 24S10 66 10 50c0-18 13-25 13-31z"/></svg></div><div class="t">Stoneware vase</div><div class="pr">$48</div><div class="buy">Add to bag</div></div></div></div><div class="fr done"><div class="ph " style="font-size:6.35px"><div class="scr"><div class="nav"><i></i><span>shop</span><u></u></div><div class="hero on"><svg viewBox="0 0 60 80"><path d="M23 6h14v13c0 6 13 13 13 31 0 16-8 24-20 24S10 66 10 50c0-18 13-25 13-31z"/></svg></div><div class="t">Stoneware vase</div><div class="pr">$48</div><div class="buy">Add to bag</div></div></div></div><div class="fr done"><div class="ph " style="font-size:6.35px"><div class="scr"><div class="nav"><i></i><span>shop</span><u></u></div><div class="hero on"><svg viewBox="0 0 60 80"><path d="M23 6h14v13c0 6 13 13 13 31 0 16-8 24-20 24S10 66 10 50c0-18 13-25 13-31z"/></svg></div><div class="t">Stoneware vase</div><div class="pr">$48</div><div class="buy">Add to bag</div></div></div></div><div class="fr done"><div class="ph " style="font-size:6.35px"><div class="scr"><div class="nav"><i></i><span>shop</span><u></u></div><div class="hero on"><svg viewBox="0 0 60 80"><path d="M23 6h14v13c0 6 13 13 13 31 0 16-8 24-20 24S10 66 10 50c0-18 13-25 13-31z"/></svg></div><div class="t">Stoneware vase</div><div class="pr">$48</div><div class="buy">Add to bag</div></div></div></div><div class="fr done"><div class="ph " style="font-size:6.35px"><div class="scr"><div class="nav"><i></i><span>shop</span><u></u></div><div class="hero on"><svg viewBox="0 0 60 80"><path d="M23 6h14v13c0 6 13 13 13 31 0 16-8 24-20 24S10 66 10 50c0-18 13-25 13-31z"/></svg></div><div class="t">Stoneware vase</div><div class="pr">$48</div><div class="buy">Add to bag</div></div></div></div>
</div>

<p class="eyebrow">Illustrative frames. Mobile product pages, Lighthouse, before and after 30 September 2026.</p>

---

<!-- _class: line -->

<style scoped>
.release { position: absolute; left: 594px; top: 128px; height: 270px; border-left: 2px solid var(--fg1); padding-left: 10px; font-size: 16px; font-weight: 700; line-height: 1; color: var(--fg1); }
</style>

## home, product and cart sped up at the release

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

<div class="release">Released 30 Sep</div>

<p class="eyebrow">Time until the main content appears on mobile, Lighthouse, weekly median. 10 of the 12 pages got faster.</p>

---

<!-- _class: cohort -->

## more of September's buyers came back

| First order | Buyers | Month 1 | Month 2 | Month 3 | Month 4 |
| ----------- | -----: | ------- | ------- | ------- | ------- |
| June        |  4,120 | 18.2%   | 11.4%   | 8.9%    | 7.1%    |
| July        |  3,860 | 17.6%   | 11.9%   | 9.2%    | -       |
| August      |  4,410 | 19.1%   | 12.3%   | -       | -       |
| September   |  4,050 | 23.4%   | -       | -       | -       |

September has one month of data, so we can't say yet whether the release caused it.

<p class="eyebrow">Share of first-time buyers who ordered again, by month since first order. Store data.</p>

---

<!-- _class: pink -->

<style scoped>
h2 { font-size: 72px; line-height: 0.95; letter-spacing: -0.05em; max-width: 7.4em; }
section > p:not(.eyebrow) { max-width: 23em; }
section::after { display: none; }
.ph { position: relative; width: 15em; height: 30em; box-sizing: border-box; padding: .55em; border-radius: 2.3em; background: #000; color: #1a1517; font-family: var(--font-display); line-height: 1.2; }
.ph .scr { height: 100%; box-sizing: border-box; border-radius: 1.8em; overflow: hidden; background: var(--nt-paper); padding: 1.1em; }
.ph .nav { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1em; }
.ph .nav span { font-weight: 800; letter-spacing: -.03em; font-size: 1.15em; }
.ph .nav i { width: 1.1em; height: .5em; border-block: .14em solid; }
.ph .nav u { width: .75em; height: .75em; border: .14em solid; border-radius: .15em; }
.ph .hero { height: 14.2em; border-radius: .8em; background: #e4dde1; display: grid; place-items: center; margin-bottom: 1em; }
.ph .hero.on { background: var(--nt-mint); }
.ph svg { width: auto; height: 11em; fill: var(--nt-paper-warm); }
.ph .t { font-weight: 700; font-size: 1.15em; }
.ph .pr { margin: .25em 0 1em; }
.ph .buy { background: #1a1517; color: #fff; border-radius: .7em; text-align: center; padding: .75em; font-weight: 700; }
.ph .h { font-size: 1.6em; font-weight: 800; letter-spacing: -.03em; margin: .4em 0 .8em; }
.ph .sk { background: #e0d8dc; border-radius: .4em; height: .9em; }
.ph .row { display: flex; gap: .9em; margin-bottom: 1.1em; }
.ph .th { width: 4.4em; height: 4.8em; flex: none; border-radius: .7em; }
.ph .sl { flex: 1; padding-top: .7em; } .ph .sl .s { width: 55%; margin-top: .7em; }
.ph .tot { margin: 2em 0 1em; } .ph .btn2 { height: 2.8em; border-radius: .7em; }
.ph { position: absolute; right: 48px; top: 56px; }
</style>

<div class="ph " style="font-size:19.5px"><div class="scr"><div class="nav"><i></i><span>shop</span><u></u></div><div class="h">Your bag</div><div class="row"><div class="sk th"></div><div class="sl"><div class="sk"></div><div class="sk s"></div></div></div><div class="row"><div class="sk th"></div><div class="sl"><div class="sk"></div><div class="sk s"></div></div></div><div class="sk tot"></div><div class="sk btn2"></div></div></div>

## the cart still takes 6.2 seconds

It was 9.2 before the release. The target is 5.0.

**What we believe:** the cart matters most because it is the last step before payment.

<p class="eyebrow">Mobile cart, median of five runs, 13 October 2026. Illustrative screen.</p>

---

<style scoped>
.strip { position: absolute; inset: 178px 0 112px; display: flex; gap: 3px; }
.strip div { flex: var(--s) 0 0; min-width: 0; box-sizing: border-box; padding: 16px 12px 16px 14px; display: flex; flex-direction: column; justify-content: space-between; background: var(--bg-raised); font-size: 17px; line-height: 1.2; color: var(--fg1); }
.strip b { font-size: 32px; line-height: 1; letter-spacing: -0.04em; white-space: nowrap; }
.strip .most { padding-left: 56px; background: var(--accent); color: var(--fg-on-pink); font-size: 24px; font-weight: 600; }
.strip .most b { margin-left: -6px; font-size: 140px; letter-spacing: -0.045em; line-height: 0.8; }
</style>

## third-party scripts are the<br>biggest part of the wait

<div class="strip">
<div class="most" style="--s: 2.4">Third-party scripts<b>2.4 s</b></div>
<div style="--s: 1.6">Product images<b>1.6 s</b></div>
<div style="--s: 0.7">Web fonts<b>0.7 s</b></div>
<div style="--s: 0.5">Promo<b>0.5 s</b></div>
<div style="--s: 1">Everything else<b>1.0 s</b></div>
</div>

<p class="eyebrow">The mobile cart's 6.2 seconds, drawn to scale. Median of five runs, 13 October 2026.</p>

---

<!-- _class: close -->

## in November, the cart

It's the slowest page we tested, and it comes just before customers pay. The November release has room for three or four changes. We'll choose them together, starting with third-party scripts.
