---
marp: true
theme: nt
paginate: true
footer: NoTambourine / 2026, wrapped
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

# 2026, wrapped

Team recap, December 2026

---

<!-- _class: pink -->

<style scoped>
h2 { max-width: 6.6em; font-size: 74px; line-height: 0.95; letter-spacing: -0.05em; }
.race { position: absolute; inset: 56px 56px 92px; display: flex; align-items: flex-end; gap: 4px; }
.race i { flex: 1; min-height: 2px; height: calc(var(--n) / 223 * 100%); background: var(--nt-ink); }
.race div { flex: 6; box-sizing: border-box; height: 100%; margin-left: 20px; padding: 16px 18px; background: var(--nt-ink); color: var(--nt-pink); font-weight: 600; line-height: 1.2; }
.race b { display: block; font-size: 60px; font-weight: 800; line-height: 1; letter-spacing: -0.05em; }
.april { position: absolute; left: 56px; bottom: 136px; font-weight: 600; line-height: 1.2; }
.april b { display: block; font-size: 60px; font-weight: 800; line-height: 1; letter-spacing: -0.05em; }
</style>

## one day in October beat all of April

<div class="april"><b>199</b>commits in 30 days</div>
<div class="race"><i style="--n:4"></i><i style="--n:0"></i><i style="--n:10"></i><i style="--n:1"></i><i style="--n:1"></i><i style="--n:0"></i><i style="--n:1"></i><i style="--n:4"></i><i style="--n:1"></i><i style="--n:0"></i><i style="--n:2"></i><i style="--n:0"></i><i style="--n:4"></i><i style="--n:2"></i><i style="--n:7"></i><i style="--n:6"></i><i style="--n:25"></i><i style="--n:31"></i><i style="--n:8"></i><i style="--n:3"></i><i style="--n:4"></i><i style="--n:5"></i><i style="--n:1"></i><i style="--n:0"></i><i style="--n:2"></i><i style="--n:0"></i><i style="--n:1"></i><i style="--n:15"></i><i style="--n:50"></i><i style="--n:11"></i><div><b>223</b>on Tuesday 6 October</div></div>

---

<style scoped>
.days { position: absolute; inset: 124px 56px 96px; display: flex; align-items: flex-end; gap: 6px; }
.days div { flex: 1; box-sizing: border-box; height: calc(var(--v) * 100%); padding: 12px 14px; background: var(--bg-raised); color: var(--fg1); font-weight: 700; line-height: 1.2; }
.days span { display: block; font: 14px/1.4 var(--font-mono); }
.days .top { background: var(--accent); color: var(--nt-ink); }
</style>

## Tuesday carried the team

<div class="days"><div style="--v: 0.857">Mon<span>2,856</span></div><div class="top" style="--v: 1.000">Tue<span>3,332</span></div><div style="--v: 0.964">Wed<span>3,212</span></div><div style="--v: 0.878">Thu<span>2,926</span></div><div style="--v: 0.656">Fri<span>2,185</span></div><div style="--v: 0.250">Sat<span>832</span></div><div style="--v: 0.249">Sun<span>829</span></div></div>

<p class="eyebrow">Commits by weekday, 14 December 2025 to 16 December 2026. Shipping board.</p>

---

<!-- _class: mint -->

<style scoped>
h2 { max-width: 6.4em; font-size: 72px; line-height: 0.95; letter-spacing: -0.05em; }
section > p { max-width: 15em; }
section::after { display: none; }
.phone { position: absolute; }
.pic { background: var(--nt-pink); }
.win { position: absolute; left: 430px; top: 286px; width: 350px; font-size: 18px; }
.edit { display: flex; gap: 1.1em; }
.field { padding: 0.35em 0.6em; border: 2px solid var(--nt-ink); border-radius: 0.4em; font-weight: 700; }
</style>

<div class="ui phone" style="font-size:19.5px;right:56px;top:56px"><div class="scr"><div class="bar"><i></i><b>shop</b><u></u></div><div class="pic" style="height:14em"> <svg viewBox="0 0 60 80"><path d="M23 6h14v13c0 6 13 13 13 31 0 16-8 24-20 24S10 66 10 50c0-18 13-25 13-31z"/></svg></div><p style="margin-top:1em;font-size:1.15em"><b>Stoneware vase</b></p><p style="margin:.25em 0 1em">$42</p><span class="btn">Add to bag</span></div></div>
<div class="ui win"><div class="top"><i></i><i></i><i></i><span>Edit product</span></div><div class="in edit"><div class="pic" style="height:6em;width:5.4em;flex:none"><svg viewBox="0 0 60 80"><path d="M23 6h14v13c0 6 13 13 13 31 0 16-8 24-20 24S10 66 10 50c0-18 13-25 13-31z"/></svg></div><div style="flex:1"><p><b>Stoneware vase</b></p><p class="mut" style="margin:.7em 0 .25em">Price</p><p class="field">$42.00</p></div></div></div>

## shoppers wait 3.4 seconds less

Product pages went from 8.4 seconds to 5.0. A price change went from a week to a minute.

---

<style scoped>
.chat { display: grid; gap: 10px; }
.chat div { justify-self: start; box-sizing: border-box; max-width: 640px; padding: 12px 22px 15px; border-radius: 22px 22px 22px 4px; background: var(--bg-raised); color: var(--fg1); font-size: 26px; font-weight: 600; line-height: 1.15; letter-spacing: -0.02em; }
.chat small { display: block; margin-bottom: 4px; font-size: 15px; font-weight: 500; letter-spacing: 0; color: var(--fg3); }
.chat .us { justify-self: end; border-radius: 22px 22px 4px 22px; background: var(--nt-ink); color: var(--nt-paper); }
.chat .us small { color: var(--nt-fg2-dark); }
.chat .ask { background: var(--accent); color: var(--nt-ink); }
.chat .ask small { color: var(--nt-ink); }
</style>

## the thread we screenshotted

<div class="chat">
<div><small>[client], 9:02</small>Did you change something? The site feels quick.</div>
<div class="us"><small>[name], 9:04</small>We might have.</div>
<div class="ask"><small>[client], 9:04</small>Great. Do the cart next.</div>
</div>

<p class="eyebrow">Sample messages. Paste in a real thread, with permission.</p>

---

<!-- _class: pink -->

<style scoped>
h2 { max-width: 7em; font-size: 84px; line-height: 0.93; letter-spacing: -0.055em; }
section > p { max-width: 12em; font-size: 28px; font-weight: 600; line-height: 1.2; }
.win { position: absolute; right: 56px; bottom: 104px; width: 400px; font-size: 20px; }
.win h3 { font-size: 1.25em; color: inherit; }
.diff { display: flex; align-items: baseline; gap: 0.5em; margin: 0.35em 0 0.3em; font-weight: 800; letter-spacing: -0.05em; line-height: 1; }
.diff b { font-size: 4.2em; } .diff span { font-size: 1.6em; }
.cut { display: grid; grid-template-columns: 1fr 60fr; gap: 3px; height: 18px; }
.cut i { background: var(--nt-mint); } .cut i + i { background: var(--nt-ink); }
</style>

## most code deleted

[name] took out 60 lines for every one added.

<div class="ui win"><div class="top"><i></i><i></i><i></i><span>Merged</span></div><div class="in"><h3>Remove the old cart</h3><p class="diff"><b>-4,210</b><span>+70</span></p><div class="cut"><i></i><i></i></div></div></div>

---

<!-- _class: close -->

## see you in January

The cart will still be there.
