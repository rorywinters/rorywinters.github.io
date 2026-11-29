// ==========================================================
//  MATH LAB - ARRAYS AND AREA MODEL - V1
//  Multiplication as equal rows: a dot array, a grid of squares,
//  and the area model split by place value (partial products).
//  Teach: change rows and columns (or the two factors), switch
//         Dots / Grid / Area model, turn it (3 × 5 = 5 × 3),
//         step through the partial products.
//  Test levels:
//   1 Arrays: how many in all? (up to 5 × 5)
//   2 Facts to 9 × 9 with a grid
//   3 Area model: 2-digit × 1-digit (partial products)
//   4 Area model: 2-digit × 2-digit
//   5 Division: share into equal rows
// ==========================================================
(function () {
const { H } = MathLab;
const LEVELS = [
  { name: 'Level 1 · Arrays: how many in all?' },
  { name: 'Level 2 · Facts to 9 × 9' },
  { name: 'Level 3 · Area model: 2-digit × 1-digit' },
  { name: 'Level 4 · Area model: 2-digit × 2-digit' },
  { name: 'Level 5 · Division: equal rows' },
];
const PART = ['#cfe8f7', '#fde2c4', '#d6f0d8', '#efd9f5'];
const PARTD = ['#1f5f8b', '#9a4b08', '#2a7a45', '#7a3c91'];
const parts = n => n >= 10 && n % 10 ? [Math.floor(n / 10) * 10, n % 10] : [n];

function makeItem(level) {
  if (level === 1) { const a = H.ri(2, 5), b = H.ri(2, 5); return { a, b, view: 'dots', key: a * b, ask: `How many dots in all? <small>${a} rows with ${b} in each row.</small>` }; }
  if (level === 2) { const a = H.ri(3, 9), b = H.ri(3, 9); return { a, b, view: 'grid', key: a * b, ask: `<b>${a} × ${b} = ?</b> <small>${a} rows of ${b} squares.</small>` }; }
  if (level === 3) { let b; do { b = H.ri(12, 98); } while (b % 10 === 0); const a = H.ri(3, 9); return { a, b, view: 'area', key: a * b, ask: `Use the area model: <b>${a} × ${b} = ?</b>` }; }
  if (level === 4) { let a, b; do { a = H.ri(11, 49); b = H.ri(12, 89); } while (a % 10 === 0 || b % 10 === 0); return { a, b, view: 'area', key: a * b, ask: `Use the area model: <b>${a} × ${b} = ?</b> <small>Add the four parts.</small>` }; }
  const a = H.ri(2, 6), b = H.ri(2, 8);
  return { a, b, view: 'share', key: b, total: a * b, ask: `<b>${a * b}</b> counters are shared into <b>${a}</b> equal rows. How many in each row? <small>${a * b} ÷ ${a} = ?</small>` };
}
function makeTeach(level) { const it = makeItem(level); if (it.view === 'share') it.view = 'dots'; it.teach = true; return it; }

function draw(g, it, c) {
  const teach = c.mode === 'teach', show = teach ? c.labels : c.revealed;
  const { a, b } = it;
  if (it.view === 'dots' || it.view === 'share') {
    const s = 70, filled = it.view === 'dots' || c.revealed;
    for (let r = 0; r < a; r++) {
      if (it.view === 'share') H.rect(-10, r * s + 6, Math.max(b, 4) * s + 20, s - 12, { rx: 28, fill: '#f8fbfd', stroke: '#8fa3b1', 'stroke-width': 2, 'stroke-dasharray': '8 6' }, g);
      if (filled) for (let k = 0; k < b; k++) {
        const hl = teach && c.step >= 1 && r === 0;
        H.circ(k * s + s / 2, r * s + s / 2, 24, { fill: hl ? '#f59e0b' : '#e4572e', stroke: '#1d2b36', 'stroke-width': 3 }, g);
      }
      if (it.view === 'share' && !filled) H.txt(-40, r * s + s / 2 + 9, 'row ' + (r + 1), { 'font-size': 22, fill: '#5a6b78', 'text-anchor': 'end' }, g);
    }
    if (show || (teach && c.step >= 1)) {
      H.txt(-24, a * s / 2 + 10, `${a} rows`, { 'font-size': 28, 'font-weight': 700, fill: '#2563eb', 'text-anchor': 'end' }, g);
      H.txt(b * s / 2, -22, `${b} in each row`, { 'font-size': 28, 'font-weight': 700, fill: '#c2410c' }, g);
    }
    if (show || (teach && c.step >= 2)) H.txt(b * s / 2, a * s + 52, `${a} × ${b} = ${a * b}`, { 'font-size': 36, 'font-weight': 700, fill: '#0f766e' }, g);
    return;
  }
  if (it.view === 'grid') {
    const s = Math.min(60, 560 / Math.max(a, b, 1));
    for (let r = 0; r < a; r++) for (let k = 0; k < b; k++) H.rect(k * s, r * s, s, s, { fill: teach && c.step >= 1 && r === 0 ? '#fde68a' : '#cfe8f7', stroke: '#1f5f8b', 'stroke-width': 2 }, g);
    H.rect(0, 0, b * s, a * s, { fill: 'none', stroke: '#14232f', 'stroke-width': 4 }, g);
    H.txt(-18, a * s / 2 + 12, String(a), { 'font-size': 36, 'font-weight': 700, fill: '#2563eb', 'text-anchor': 'end' }, g);
    H.txt(b * s / 2, -16, String(b), { 'font-size': 36, 'font-weight': 700, fill: '#c2410c' }, g);
    if (show || (teach && c.step >= 2)) H.txt(b * s / 2, a * s + 52, `${a} × ${b} = ${a * b}`, { 'font-size': 36, 'font-weight': 700, fill: '#0f766e' }, g);
    return;
  }
  // area model: a rectangle a tall and b wide, split by place value, drawn to scale (very thin parts are drawn a little bigger so their labels fit)
  const pa = parts(a), pb = parts(b), k = Math.min((c.narrow ? 430 : 760) / b, 380 / a, 60);
  let y = 0, idx = 0;
  const minW = c.narrow ? 96 : 64, minH = 56;   // tiny parts are drawn a little bigger so their labels fit
  const ws = pb.map(v => Math.max(minW, v * k)), hs = pa.map(v => Math.max(minH, v * k));
  const TW = ws.reduce((s, v) => s + v, 0), TH = hs.reduce((s, v) => s + v, 0);
  pa.forEach((ra, i) => {
    let x = 0;
    pb.forEach((cb, j) => {
      const w = ws[j], h = hs[i], n = idx++;
      H.rect(x, y, w, h, { fill: PART[n], stroke: PARTD[n], 'stroke-width': 3 }, g);
      const showP = teach ? (c.labels || c.step > n) : c.revealed;
      const fs = Math.min(34, w / 4.2, h / 1.9);
      if (showP) { H.txt(x + w / 2, y + h / 2 - (h > 90 ? 6 : 0), `${ra * cb}`, { 'font-size': fs, 'font-weight': 700, fill: PARTD[n] }, g); if (h > 90 && w > 120) H.txt(x + w / 2, y + h / 2 + 30, `${ra} × ${cb}`, { 'font-size': 22, fill: PARTD[n] }, g); }
      if (i === 0) H.txt(x + w / 2, -16, String(cb), { 'font-size': 32, 'font-weight': 700, fill: '#c2410c' }, g);
      x += w;
    });
    H.txt(-16, y + hs[i] / 2 + 11, String(ra), { 'font-size': 32, 'font-weight': 700, fill: '#2563eb', 'text-anchor': 'end' }, g);
    y += hs[i];
  });
  H.rect(0, 0, TW, TH, { fill: 'none', stroke: '#14232f', 'stroke-width': 4 }, g);
  const allShown = teach ? (c.labels || c.step > pa.length * pb.length) : c.revealed;
  if (allShown) {
    const pp = [];
    pa.forEach(ra => pb.forEach(cb => pp.push(ra * cb)));
    H.txt(TW / 2, TH + 50, `${a} × ${b} = ${pp.join(' + ')} = ${a * b}`, { 'font-size': Math.min(34, 1.9 * TW / (14 + pp.join(' + ').length)), 'font-weight': 700, fill: '#0f766e' }, g);
  }
}
function box(it, c) {
  const { a, b } = it;
  if (it.view === 'dots' || it.view === 'share') { const s = 70, w = Math.max(b, it.view === 'share' ? 4 : 1) * s; return [-200, -70, w + 240, a * s + 140]; }
  if (it.view === 'grid') { const s = Math.min(60, 560 / Math.max(a, b, 1)); return [-90, -70, Math.max(b * s, 360) + 120, a * s + 140]; }
  const pa = parts(a), pb = parts(b), k = Math.min((c.narrow ? 430 : 760) / b, 380 / a, 60);
  const TW = pb.reduce((s, v) => s + Math.max(c.narrow ? 96 : 64, v * k), 0), TH = pa.reduce((s, v) => s + Math.max(56, v * k), 0);
  return [-90, -64, Math.max(TW, 420) + 120, TH + 140];
}
function controls(it, c) {
  if (c.mode === 'test') return [];
  const big = it.view === 'area', lim = big ? 99 : 12;
  const L = [
    { sep: 'View' },
    { label: 'Dots', pressed: it.view === 'dots', act: m => { m.view = 'dots'; m.a = Math.min(m.a, 12); m.b = Math.min(m.b, 12); } },
    { label: 'Grid', pressed: it.view === 'grid', act: m => { m.view = 'grid'; m.a = Math.min(m.a, 12); m.b = Math.min(m.b, 12); } },
    { label: 'Area model', short: 'Area', pressed: it.view === 'area', act: m => { m.view = 'area'; } },
    { sep: big ? 'Side' : 'Rows' },
    { label: '−', title: 'Fewer rows', disabled: it.a <= 1, act: m => { m.a--; } },
    { label: '+', title: 'More rows', disabled: it.a >= lim, act: m => { m.a++; } },
  ];
  if (big) L.push({ label: '+10', act: m => { m.a = Math.min(99, m.a + 10); } }, { label: '−10', disabled: it.a <= 10, act: m => { m.a -= 10; } });
  L.push({ sep: big ? 'Top' : 'Columns' },
    { label: '−', title: 'Fewer columns', disabled: it.b <= 1, act: m => { m.b--; } },
    { label: '+', title: 'More columns', disabled: it.b >= lim, act: m => { m.b++; } });
  if (big) L.push({ label: '+10', act: m => { m.b = Math.min(99, m.b + 10); } }, { label: '−10', disabled: it.b <= 10, act: m => { m.b -= 10; } });
  L.push({ label: 'Turn it', title: 'Swap rows and columns: the total stays the same', act: m => { [m.a, m.b] = [m.b, m.a]; } });
  return L;
}
function teachInfo(it, c) {
  const tip = it.view === 'area' ? ' · <small>Each part is a smaller multiplication. Add the parts.</small>' : ' · <small>Turn it: the total stays the same.</small>';
  if (!c.labels) return 'Labels are off. Ask the class: <b>how many rows, how many in each row, how many in all?</b>' + tip;
  return `<span class="big">${it.a} × ${it.b} = ${it.a * it.b}</span>` + tip;
}
function steps(it) {
  if (it.view !== 'area') return [`There are <b>${it.a}</b> rows with <b>${it.b}</b> in each row.`, `${it.a} groups of ${it.b}: ${it.a} × ${it.b} = <b>${it.a * it.b}</b>.`];
  const pa = parts(it.a), pb = parts(it.b), s = [], pp = [];
  pa.forEach(ra => pb.forEach(cb => { s.push(`${ra} × ${cb} = <b>${ra * cb}</b>`); pp.push(ra * cb); }));
  s.push(`Add the parts: ${pp.join(' + ')} = <b>${it.a * it.b}</b>.`);
  return s;
}
function parse(raw) {
  const s = raw.replace(/[, ](?=\d{3}\b)/g, '');
  if (!/^\d+$/.test(s)) return { err: 'Type a whole number using digits.' };
  return { key: Number(s) };
}
function hint(a, w, it) {
  a = Number(a);
  if (it.view === 'share') return `Think: ${it.a} rows of how many make ${it.total}? ${it.a} × ? = ${it.total}.`;
  if (it.view === 'area') return 'Work out each coloured part (a smaller multiplication), then add all the parts.';
  if (a === it.a + it.b) return 'That is adding. Multiplying means counting equal rows: rows × the number in each row.';
  return `Skip count by ${it.b}, once for each of the ${it.a} rows.`;
}
function breakdown(it) {
  if (it.view === 'share') return `${it.total} ÷ ${it.a} = <b>${it.b}</b>, because ${it.a} rows of ${it.b} make ${it.total} (${it.a} × ${it.b} = ${it.total}).`;
  if (it.view === 'area') {
    const pa = parts(it.a), pb = parts(it.b), pp = [], words = [];
    pa.forEach(ra => pb.forEach(cb => { pp.push(ra * cb); words.push(`${ra} × ${cb} = ${ra * cb}`); }));
    const sp = [pa, pb].map((q, i) => q.length > 1 ? `${i ? it.b : it.a} = ${q.join(' + ')}` : null).filter(Boolean);
    return `Split by place value: ${sp.join(' and ')}. Parts: ${words.join(', ')}. Add: ${pp.join(' + ')} = <b>${it.key}</b>.`;
  }
  return `<span class="m">${it.a} rows</span> of <span class="v">${it.b}</span>: ${Array.from({ length: it.a }, (_, i) => (i + 1) * it.b).join(', ')}. ${it.a} × ${it.b} = <b>${it.key}</b>.`;
}
MathLab.start({
  levels: LEVELS, makeItem, makeTeach, draw, box, controls, teachInfo, steps, parse, hint, breakdown,
  format: it => String(it.key), inputmode: 'numeric', placeholder: () => 'Answer',
  keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '⌫'],
  wrong: it => String(it.key + 1),
});
})();
