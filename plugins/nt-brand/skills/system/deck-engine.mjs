// Marp engine for the data shapes CSS cannot reach: a stylesheet cannot read a
// cell's figure, so this writes it onto the cell and draws `line` tables as SVG.
const MISSING = /^(|-|n\/a)$/i;
const FIGURE = /^([^\d+\-.]*)([+-]?[\d,]*\.?\d+)\s*(.*)$/;

const plain = (inline) => inline.content.replace(/<[^>]+>/g, "").replace(/[*_`]/g, "").trim();
const figure = (text) => {
  const match = FIGURE.exec(text);
  if (!match) return null;
  return { value: Number(match[2].replace(/,/g, "")), prefix: match[1], suffix: match[3] };
};
const escape = (text) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function readTable(tokens, start) {
  const rows = [];
  let head = false;
  let i = start;
  for (; tokens[i].type !== "table_close"; i++) {
    const token = tokens[i];
    if (token.type === "thead_open") head = true;
    else if (token.type === "thead_close") head = false;
    else if (token.type === "tr_open") rows.push({ head, cells: [] });
    else if (token.type === "th_open" || token.type === "td_open") {
      const source = tokens[i + 1].content.trim();
      const text = plain(tokens[i + 1]);
      rows.at(-1).cells.push({ open: token, text, figure: figure(text), bold: /^\*\*.+\*\*$/.test(source) });
    }
  }
  return { rows, end: i };
}

const setValue = (cell, value) => {
  const style = cell.open.attrGet("style");
  cell.open.attrSet("style", `${style ? `${style};` : ""}--v:${value.toFixed(3)}`);
};

// Percent cells only, so a count column beside them neither shades nor skews the scale.
function shadeCohort(rows) {
  const cells = rows.filter((row) => !row.head).flatMap((row) => row.cells.slice(1));
  const shaded = cells.filter((cell) => cell.figure?.suffix.startsWith("%"));
  const values = shaded.map((cell) => cell.figure.value);
  const min = Math.min(...values);
  const span = Math.max(...values) - min;
  for (const cell of shaded) setValue(cell, span ? (cell.figure.value - min) / span : 1);
  for (const cell of cells) if (MISSING.test(cell.text)) cell.open.attrJoin("class", "na");
}

// From zero, not from the smallest row: a bar's length is its value. A total row would
// set the scale for every other row, so a bold first cell opts the row out.
function sizeBars(rows) {
  const cells = rows
    .filter((row) => !row.head && !row.cells[0].bold)
    .map((row) => row.cells.at(-1))
    .filter((cell) => cell.figure);
  const max = Math.max(...cells.map((cell) => cell.figure.value));
  for (const cell of cells) setValue(cell, max > 0 ? Math.max(cell.figure.value, 0) / max : 0);
}

function ticks(min, max) {
  const rough = (max - min || 1) / 3;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 5, 10].find((m) => m * magnitude >= rough) * magnitude;
  const low = Math.floor(min / step) * step;
  const out = [];
  for (let tick = low; tick < max + step - 1e-9; tick += step) out.push(Number(tick.toFixed(10)));
  return out;
}

const WIDTH = 848;
const HEIGHT = 280;
const PLOT = { left: 48, right: 716, top: 12, bottom: 250 };
const LABEL_GAP = 18;

// Rows are the x axis and each later column is a series. A bold header picks the
// accent series; otherwise the last column is.
function lineChart(rows) {
  const [header, ...body] = rows;
  const names = header.cells.slice(1);
  const bold = names.findIndex((cell) => cell.bold);
  const accent = bold < 0 ? names.length - 1 : bold;
  const series = names.map((name, column) => ({
    name: name.text,
    accent: column === accent,
    points: body.map((row, index) => ({ index, ...row.cells[column + 1] })).filter((p) => p.figure),
  }));
  const all = series.flatMap((s) => s.points.map((p) => p.figure));
  const unit = all[0] ?? { prefix: "", suffix: "" };
  const format = (value) => `${unit.prefix}${value}${unit.suffix === "%" ? "" : " "}${unit.suffix}`.trim();
  const scale = ticks(Math.min(...all.map((f) => f.value)), Math.max(...all.map((f) => f.value)));
  const [low, high] = [scale[0], scale.at(-1)];
  const x = (index) => PLOT.left + (body.length > 1 ? (index / (body.length - 1)) * (PLOT.right - PLOT.left) : 0);
  const y = (value) => PLOT.bottom - ((value - low) / (high - low || 1)) * (PLOT.bottom - PLOT.top);

  const grid = scale.map(
    (tick) =>
      `<line class="grid" x1="${PLOT.left}" x2="${PLOT.right}" y1="${y(tick)}" y2="${y(tick)}"/>` +
      `<text class="tick" x="${PLOT.left - 10}" y="${y(tick)}" text-anchor="end" dominant-baseline="middle">${escape(format(tick))}</text>`,
  );
  const every = Math.ceil(body.length / 8);
  const axis = body.map((row, index) =>
    index % every ? "" : `<text class="tick" x="${x(index)}" y="${HEIGHT - 8}" text-anchor="middle">${escape(row.cells[0].text)}</text>`,
  );

  // Labels sit at the line ends instead of in a legend; nudge apart any that would overlap.
  const ends = series
    .filter((s) => s.points.length)
    .map((s) => ({ s, last: s.points.at(-1), at: y(s.points.at(-1).figure.value) }))
    .sort((a, b) => a.at - b.at);
  ends.forEach((end, i) => {
    if (i && end.at - ends[i - 1].at < LABEL_GAP) end.at = ends[i - 1].at + LABEL_GAP;
  });
  const overflow = Math.max(0, (ends.at(-1)?.at ?? 0) - PLOT.bottom);
  const lines = ends
    .sort((a, b) => a.s.accent - b.s.accent)
    .map(({ s, last, at }) => {
      const kind = s.accent ? " accent" : "";
      const path = s.points.map((p, i) => `${i ? "L" : "M"}${x(p.index).toFixed(1)} ${y(p.figure.value).toFixed(1)}`).join("");
      return (
        `<path class="series${kind}" d="${path}"/>` +
        `<circle class="dot${kind}" cx="${x(last.index)}" cy="${y(last.figure.value)}" r="${s.accent ? 4 : 3}"/>` +
        `<text class="label${kind}" x="${x(last.index) + 12}" y="${at - overflow}" dominant-baseline="middle">${escape(`${s.name} ${last.text}`)}</text>`
      );
    });

  const title = `${series.map((s) => s.name).join(", ")} by ${header.cells[0].text}`;
  return `<svg class="nt-chart" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="${escape(title)}">${grid.join("")}${axis.join("")}${lines.join("")}</svg>\n`;
}

export function ntDeck(md) {
  // Pushed last, so Marpit has already put each slide's `_class` on its section token.
  md.core.ruler.push("nt_deck_data", (state) => {
    const out = [];
    let classes = [];
    for (let i = 0; i < state.tokens.length; i++) {
      const token = state.tokens[i];
      if (token.type === "marpit_slide_open") classes = (token.attrGet("class") ?? "").split(/\s+/);
      if (token.type !== "table_open") {
        out.push(token);
        continue;
      }
      const { rows, end } = readTable(state.tokens, i);
      if (classes.includes("line")) {
        const chart = new state.Token("nt_chart", "", 0);
        chart.block = true;
        chart.content = lineChart(rows);
        out.push(chart);
        i = end;
        continue;
      }
      if (classes.includes("cohort")) shadeCohort(rows);
      if (classes.includes("bars")) sizeBars(rows);
      out.push(token);
    }
    state.tokens = out;
  });
  // Its own token, not an html_block: marp-core sanitizes those unless the deck renders with --html.
  md.renderer.rules.nt_chart = (tokens, i) => tokens[i].content;
}

export default ({ marp }) => marp.use(ntDeck);
