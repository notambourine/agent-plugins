---
marp: true
theme: nt
paginate: true
footer: Ecommerce retailer / Platform move
---

<style>
/* Screens drawn in markup, sized in em: set font-size on .phone or .win. */
.ui { color: var(--nt-ink-rose); font-family: var(--font-display); line-height: 1.25; }
.ui p { font-size: 1em; }
.win { box-sizing: border-box; border: 0.2em solid var(--nt-ink); border-radius: 1em; overflow: hidden; background: var(--nt-paper); }
.win .top { display: flex; align-items: center; gap: 0.4em; padding: 0.55em 0.9em; background: var(--nt-ink); color: var(--nt-paper); font-weight: 600; }
.win .top i { width: 0.6em; height: 0.6em; border-radius: 50%; background: var(--nt-border-control); }
.win .top span { margin-left: 0.5em; }
.win .in { padding: 1.1em 1.2em; }
.phone { box-sizing: border-box; width: 15em; height: 30em; padding: 0.55em; border-radius: 2.3em; background: var(--nt-ink); }
.phone .scr { box-sizing: border-box; height: 100%; padding: 1.1em; border-radius: 1.8em; overflow: hidden; background: var(--nt-paper); }
.bar { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1em; }
.bar b { font-size: 1.15em; letter-spacing: -0.03em; }
.bar i { width: 1.1em; height: 0.5em; border-block: 0.14em solid; }
.bar u { width: 0.75em; height: 0.75em; border: 0.14em solid; border-radius: 0.15em; }
.pic { display: grid; place-items: center; border-radius: 0.8em; background: var(--nt-mint); }
.pic svg { width: auto; height: 78%; fill: var(--nt-paper-warm); }
.btn { display: block; padding: 0.65em 1em; border-radius: 0.6em; background: var(--nt-ink-rose); color: var(--nt-paper); font-weight: 700; text-align: center; }
.mut { color: var(--nt-mid-deep); }
</style>

<!-- _class: lead -->

# a store your team can run

Proposal for a platform move, October 2026

---

<style scoped>
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; }
.two h2 { height: 2.2em; margin-bottom: 18px; }
.win { height: 252px; font-size: 17px; }
.step { display: grid; grid-template-columns: 6.2em 1fr; padding: 0.42em 0; border-bottom: 1px solid var(--nt-line); }
.step:last-child { border: 0; }
.step span { font: 13px/1.7 var(--font-mono); color: var(--nt-mid-deep); }
.field { padding: 0.35em 0.6em; border: 2px solid var(--nt-ink); border-radius: 0.4em; font-weight: 700; }
.edit { display: flex; gap: 1.1em; margin-bottom: 1.1em; }
.btn { background: var(--nt-pink); color: var(--nt-ink); }
</style>

<div class="two">
<div><h2>today, a new price takes a week</h2><div class="ui win"><div class="top"><i></i><i></i><i></i><span>Ticket: vase to $42</span></div><div class="in"><p class="step"><span>Mon 5</span>Merchandising asks</p><p class="step"><span>Wed 7</span>A developer picks it up</p><p class="step"><span>Fri 9</span>It waits for the release</p><p class="step"><span>Mon 12</span><b>The price changes</b></p></div></div></div>
<div><h2>after the move, it takes a minute</h2><div class="ui win"><div class="top"><i></i><i></i><i></i><span>Edit product</span></div><div class="in"><div class="edit"><div class="pic" style="height:6em;width:5.4em;flex:none"><svg viewBox="0 0 60 80"><path d="M23 6h14v13c0 6 13 13 13 31 0 16-8 24-20 24S10 66 10 50c0-18 13-25 13-31z"/></svg></div><div style="flex:1"><p><b>Stoneware vase</b></p><p class="mut" style="margin:.7em 0 .25em">Price</p><p class="field">$42.00</p></div></div><span class="btn">Save</span></div></div></div>
</div>

<p class="eyebrow">Illustrative screens, based on our call on 6 October 2026.</p>

---

<!-- _class: pink -->

<style scoped>
h2 { max-width: 7em; margin: 0 0 0.35em; font-size: 80px; line-height: 0.95; letter-spacing: -0.05em; }
section > p { max-width: 21em; }
section::after { display: none; }
.phone { position: absolute; right: 56px; top: 56px; font-size: 19.5px; }
.it { margin-bottom: 0.7em; padding: 0.7em 0.8em; border-radius: 0.7em; background: var(--nt-line); }
.it b { display: block; font-size: 1.35em; letter-spacing: -0.03em; }
</style>

<div class="ui phone"><div class="scr"><div class="bar"><i></i><b>shop</b><u></u></div><p style="margin-bottom:.6em;font-size:1.5em;letter-spacing:-.03em"><b>Your account</b></p><p class="it">Gift card<b>$50.00</b></p><p class="it">Subscription<b>Ships 3 Nov</b></p><p class="it">Order #1042<b>On its way</b></p></div></div>

## the switch is the risky part

Customers have money on gift cards, subscriptions running and orders in the post. All of it has to carry over while the store stays open.

---

<style scoped>
.pairs { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 22px; }
.win { font-size: 18px; }
.win .in { padding: 0.4em 0; }
.o { display: flex; justify-content: space-between; padding: 0.42em 1.2em; font-family: var(--font-mono); }
.bad { background: var(--nt-pink); font-weight: 700; }
</style>

## so every order goes to both stores

<div class="pairs">
<div class="ui win"><div class="top"><i></i><i></i><i></i><span>Current store</span></div><div class="in"><p class="o"><span>#1042</span><span>$96.00</span></p><p class="o"><span>#1043</span><span>$48.00</span></p><p class="o"><span>#1044</span><span>$64.00</span></p><p class="o"><span>#1045</span><span>$132.00</span></p></div></div>
<div class="ui win"><div class="top"><i></i><i></i><i></i><span>New store</span></div><div class="in"><p class="o"><span>#1042</span><span>$96.00</span></p><p class="o"><span>#1043</span><span>$48.00</span></p><p class="o bad"><span>#1044</span><span>$59.00</span></p><p class="o"><span>#1045</span><span>$132.00</span></p></div></div>
</div>

We compare the two every morning for two weeks, and fix anything that differs, like the tax on #1044. We switch after five clean days in a row.

<p class="eyebrow">Illustrative orders.</p>

---

<style scoped>
h2 { max-width: 7em; }
section > p:not(.eyebrow) { max-width: 13.5em; }
section > p.eyebrow { max-width: none; }
.win { position: absolute; left: 392px; right: 56px; top: 56px; height: 396px; font-size: 17px; }
.hero { position: relative; display: grid; grid-template: 100% / 1.15fr 1fr; align-items: center; height: 190px; margin: 0.9em 0; border-radius: 0.8em; background: var(--nt-mint); }
.hero b { padding-left: 0.7em; font-size: 34px; line-height: 1; letter-spacing: -0.04em; }
.hero .pic { height: 100%; }
.row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.8em; }
.row i { height: 70px; border-radius: 0.6em; background: var(--nt-line); }
.note { box-sizing: border-box; position: absolute; z-index: 1; left: 590px; top: 306px; width: 306px; padding: 14px 18px; border-radius: 14px 14px 14px 0; background: var(--nt-pink); font-size: 17px; }
.note + .note { left: 640px; top: 392px; width: 236px; border-radius: 14px 14px 0 14px; background: var(--nt-ink); color: var(--nt-paper); }
</style>

## you see it every week

From week 4 there's a working preview to click through on your phone. Comment on the page, and we answer there.

<div class="ui win"><div class="top"><i></i><i></i><i></i><span>Preview, week 6</span></div><div class="in"><div class="bar" style="margin:0"><i></i><b>shop</b><u></u></div><div class="hero"><b>made to be used daily</b><div class="pic"><svg viewBox="0 0 60 80"><path d="M23 6h14v13c0 6 13 13 13 31 0 16-8 24-20 24S10 66 10 50c0-18 13-25 13-31z"/></svg></div></div><div class="row"><i></i><i></i><i></i><i></i></div></div></div>
<div class="ui note"><b>Head of ecommerce</b><br>Can the sale banner go above this?</div>
<div class="ui note"><b>NoTambourine</b><br>Done, have a look.</div>

<p class="eyebrow">Illustrative screen.</p>

---

<style scoped>
.plan { display: grid; grid-template-columns: 3fr 8fr 2fr 1fr; gap: 3px; margin: 14px 0 34px; }
.plan div { height: 64px; padding-left: 14px; display: flex; align-items: center; background: var(--bg-raised); color: var(--fg1); font-size: 18px; font-weight: 600; white-space: nowrap; }
.plan .key { background: var(--accent); color: var(--nt-ink); }
.stops { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
.stops b { display: block; margin-bottom: 8px; font-size: 44px; font-weight: 800; line-height: 1; letter-spacing: -0.05em; color: var(--fg1); }
</style>

## fourteen weeks, with something to keep at each stage

<div class="plan"><div>Plan</div><div>Build</div><div class="key">Run both</div><div></div></div>

<div class="stops">
<div><b>week 3</b>A written plan and a date for the switch. You can stop here.</div>
<div><b>week 11</b>A finished store, tested by your customer service team.</div>
<div><b>week 14</b>The new store open, and your team trained to run it.</div>
</div>

---

## what we'd need from you

| What                               | Who                   | When    |
| ---------------------------------- | --------------------- | ------- |
| One person who can make decisions  | Head of ecommerce     | Week 1  |
| Access to the current store's code | Your engineering lead | Week 1  |
| A full product and customer export | Your engineering lead | Week 3  |
| Two people to test the checkout    | Customer service      | Week 11 |

**Not included:** a new visual design, the warehouse system, and stores outside the US.

---

<!-- _class: close -->

## start with the first three weeks

You'd get a written plan and a date for the switch, and you could stop there. If it looks right, the same engineers build it.
