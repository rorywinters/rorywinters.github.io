// ==========================================================
//  MATH LAB - HUNDREDTHS GRID - V1
//  A 10 × 10 grid: each column is one tenth, each square is one
//  hundredth (1%). Shading fills down each column, left to right.
//  Teach: tap a square to shade up to it, ± one square, ± one
//         column, show the fraction, decimal and percent together.
//  Test levels:
//   1 Tenths as a decimal
//   2 Hundredths as a decimal
//   3 Shade a fraction (tap the grid)
//   4 Percent
//   5 Fraction, decimal or percent (lowest terms for fractions)
//  Right value in the wrong form (for example a decimal when a percent
//  is asked) is sent back once with no try used.
// ==========================================================
(function () {
const { H } = MathLab;
const S = 54, N = 10;
const LEVELS = [
  { name: 'Level 1 · Tenths' },
  { name: 'Level 2 · Hundredths' },
  { name: 'Level 3 · Shade a fraction' },
  { name: 'Level 4 · Percent' },
  { name: 'Level 5 · Fraction, decimal and percent' },
];
const FR = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 20], [3, 20], [7, 20], [9, 20], [11, 20], [1, 25], [3, 25], [6, 25], [12, 25], [1, 50], [7, 50], [13, 50], [21, 50]];
const dec = n => n === 100 ? '1' : n === 0 ? '0' : '0.' + String(n).padStart(2, '0').replace(/0$/, '');
const fr = n => H.fstr(n, 100);
const WANT = { dec: 'a decimal', pct: 'a percent', frac: 'a fraction in lowest terms' };

function makeItem(level) {
  if (level === 1) { const k = H.ri(1, 9); return { n: k * 10, ask: 'What decimal is shaded? <small>Each column is one tenth.</small>', want: 'dec', key: k * 10 }; }
  if (level === 2) { let n; do { n = H.ri(1, 99); } while (n % 10 === 0); return { n, ask: 'What decimal is shaded? <small>Each small square is one hundredth.</small>', want: 'dec', key: n }; }
  if (level === 4) { const n = H.ri(1, 99); return { n, ask: 'What percent is shaded? <small>Each small square is 1%.</small>', want: 'pct', key: n }; }
  if (level === 3) { const [a, b] = H.pick(FR); return { n: 0, build: true, a, b, key: a * 100 / b, ask: `Shade <b>${a}/${b}</b> of the grid, then press Check. <small>Tap a square to shade up to it.</small>` }; }
  const want = H.pick(['dec', 'pct', 'frac']);
  let n; if (want === 'frac') { const [a, b] = H.pick(FR); n = a * 100 / b; } else n = H.ri(1, 99);
  return { n, want, key: n, ask: `What part of the grid is shaded? Write it as <b>${WANT[want]}</b>.` };
}
function makeTeach(level) { const it = makeItem(level); if (it.build) it.n = it.key; it.build = false; it.teach = true; return it; }

function draw(g, it, c) {
  const teach = c.mode === 'teach', show = teach ? c.labels : c.revealed;
  const tapOK = teach || (it.build && it.state === 'todo');
  for (let i = 0; i < 100; i++) {
    const col = Math.floor(i / N), row = i % N, on = i < it.n;
    const hl = teach && c.step === 1 && on && col < Math.floor(it.n / 10);
    const sq = H.rect(col * S, row * S, S, S, { fill: on ? (hl ? '#0d9488' : '#2bb3a9') : '#ffffff', stroke: '#8fb8c9', 'stroke-width': 1.5 }, g);
    if (tapOK) H.click(sq, () => { it.n = it.n === i + 1 ? i : i + 1; c.redraw(); });
  }
  for (let k = 0; k <= N; k++) H.line(k * S, 0, k * S, N * S, { stroke: '#1f5f8b', 'stroke-width': k % 10 ? 3 : 5 }, g);   // strong column lines: tenths
  H.line(0, 0, N * S, 0, { stroke: '#1f5f8b', 'stroke-width': 5 }, g); H.line(0, N * S, N * S, N * S, { stroke: '#1f5f8b', 'stroke-width': 5 }, g);
  // labels: fraction, decimal, percent
  const lx = c.narrow ? 0 : N * S + 50, ly = c.narrow ? N * S + 60 : 70;
  const items = [];
  if (show || (teach && c.step >= 3)) items.push(['Decimal', dec(it.n)]);
  if (show || (teach && c.step >= 4)) items.push(['Percent', it.n + '%']);
  if (show || (teach && c.step >= 5)) items.push(['Fraction', it.n + '/100' + (H.gcd(it.n, 100) > 1 && it.n ? ' = ' + fr(it.n) : '')]);
  if (teach && c.step >= 1 && !show) items.unshift(['Tenths', Math.floor(it.n / 10) + ' full column' + (Math.floor(it.n / 10) === 1 ? '' : 's')]);
  items.forEach(([k, v], i) => {
    const x = c.narrow ? (i % 2) * 280 : lx, y = c.narrow ? ly + Math.floor(i / 2) * 90 : ly + i * 110;
    H.txt(x, y, k, { 'font-size': 26, fill: '#5a6b78', 'text-anchor': 'start' }, g);
    H.txt(x, y + 46, v, { 'font-size': 42, 'font-weight': 700, fill: '#0f766e', 'text-anchor': 'start' }, g);
  });
}
function box(it, c) { return c.narrow ? [-12, -12, N * S + 24, N * S + 230] : [-20, -20, N * S + 420, N * S + 40]; }
function controls(it, c) {
  if (c.mode === 'test') return it.build ? [{ sep: 'Shade' }, { label: '−1', act: m => { m.n = Math.max(0, m.n - 1); } }, { label: '+1', act: m => { m.n = Math.min(100, m.n + 1); } }, { label: '−10', act: m => { m.n = Math.max(0, m.n - 10); } }, { label: '+10', act: m => { m.n = Math.min(100, m.n + 10); } }, { label: 'Clear', act: m => { m.n = 0; } }] : [];
  return [{ sep: 'Shade' },
    { label: '−1 square', short: '−1', act: m => { m.n = Math.max(0, m.n - 1); } },
    { label: '+1 square', short: '+1', act: m => { m.n = Math.min(100, m.n + 1); } },
    { label: '−1 column', short: '−10', act: m => { m.n = Math.max(0, m.n - 10); } },
    { label: '+1 column', short: '+10', act: m => { m.n = Math.min(100, m.n + 10); } },
    { label: 'Clear', act: m => { m.n = 0; } },
    { label: 'Fill', act: m => { m.n = 100; } },
    { sep: 'Show' },
    ...[[1, 2], [1, 4], [3, 4], [1, 5], [1, 10]].map(([a, b]) => ({ label: `${a}/${b}`, act: m => { m.n = a * 100 / b; } })),
  ];
}
function teachInfo(it, c) {
  const tip = ' · <small>Tap a square to shade up to it (tap the last shaded square to take one away).</small>';
  if (!c.labels) return `Labels are off. Ask the class: <b>what decimal, percent and fraction is shaded?</b>` + tip;
  return `<span class="big">${it.n} hundredths = ${dec(it.n)} = ${it.n}% = ${fr(it.n)}</span>` + tip;
}
function steps(it) {
  const t = Math.floor(it.n / 10), h = it.n % 10;
  return [`Count the full columns: <b>${t}</b> tenth${t === 1 ? '' : 's'}.`, `Count the extra squares: <b>${h}</b> hundredth${h === 1 ? '' : 's'}.`, `${t} tenths and ${h} hundredths is <b>${dec(it.n)}</b>.`, `Out of 100 squares, ${it.n} are shaded: <b>${it.n}%</b> (per cent means out of 100).`, `As a fraction: ${it.n}/100${H.gcd(it.n, 100) > 1 ? ` = <b>${fr(it.n)}</b> in lowest terms` : ''}.`];
}
// read any form: returns { n: hundredths, form } or null
function readAny(raw) {
  let s = raw.replace(/\s*(per ?cent|percent)$/i, '%').trim(), m;
  if ((m = s.match(/^(\d+(?:\.\d+)?)\s*%$/))) return { v: Number(m[1]), form: 'pct' };
  if (/\//.test(s)) { const f = H.readFrac(s); return f ? { v: f.n * 100 / f.d, form: 'frac', f } : null; }
  if ((m = s.match(/^\d*\.\d+$|^\d+$/))) return { v: Number(s) * 100, form: s.includes('.') || Number(s) <= 1 ? 'dec' : 'num' };
  return null;
}
function parse(raw, it) {
  if (it.build) return it.n ? { key: it.n } : { err: 'Tap the grid to shade squares first.' };
  if (it.want === 'pct' && /^\d+$/.test(raw)) return { key: Number(raw) };          // "35" means 35%
  const r = readAny(raw);
  if (!r) return { err: it.want === 'pct' ? 'Type a percent: digits, then % if you like.' : it.want === 'frac' ? 'Type a fraction with a slash: top number / bottom number.' : 'Type a decimal: digits and a decimal point.' };
  if (it.want === 'pct' && r.form === 'num') return { key: r.v / 100 };                  // "35" means 35%
  const key = Math.round(r.v * 1000) / 1000;
  if (r.form === 'num') return { key };                                                  // a whole number: just a wrong value
  if (it.want === 'pct' && r.form !== 'pct') return { key, fmt: 'percent' };
  if (it.want === 'dec' && r.form !== 'dec') return { key, fmt: r.form === 'pct' ? 'decimalNotPct' : 'fraction' };
  if (it.want === 'frac') {
    if (r.form !== 'frac') return { key, fmt: r.form === 'pct' ? 'fracNotPct' : 'decimal' };
    if (H.gcd(r.f.n, r.f.d) !== 1) return { key, fmt: 'lowest' };
  }
  return { key };
}
function hint(a, w, it) {
  if (it.build) return Number(a) > it.key ? 'Too many squares. ' + `${it.a}/${it.b} of 100 squares: work out 100 ÷ ${it.b} × ${it.a}.` : 'Not enough squares. ' + `${it.a}/${it.b} of 100 squares: work out 100 ÷ ${it.b} × ${it.a}.`;
  if (Number(a) * 10 === Number(w) || Number(a) === Number(w) * 10) return 'Check the place value: a full column is one tenth (0.1); one small square is one hundredth (0.01).';
  return 'Count the full columns (tenths) first, then the extra squares (hundredths).';
}
function breakdown(it) {
  const n = it.key, t = Math.floor(n / 10), h = n % 10;
  if (it.build) return `${it.a}/${it.b} = ${it.a * (100 / it.b)}/100 (multiply the top and bottom by ${100 / it.b}), so shade <b>${n}</b> squares = ${dec(n)} = ${n}%.`;
  return `<span class="m">${t} full column${t === 1 ? '' : 's'}</span> (tenths) and <span class="v">${h} more square${h === 1 ? '' : 's'}</span> (hundredths): ${n} out of 100. Decimal <b>${dec(n)}</b> · percent <b>${n}%</b> · fraction ${n}/100${H.gcd(n, 100) > 1 ? ` = <b>${fr(n)}</b>` : ''}.`;
}
function format(it) {
  if (it.build) return `${it.key} squares (${it.a}/${it.b} = ${dec(it.key)} = ${it.key}%)`;
  return it.want === 'pct' ? it.key + '%' : it.want === 'frac' ? fr(it.key) : dec(it.key);
}
MathLab.start({
  levels: LEVELS, makeItem, makeTeach, draw, box, controls, teachInfo, steps, parse, hint, breakdown, format,
  noInput: it => !!it.build, inputmode: 'text', placeholder: it => it.want === 'pct' ? 'Percent' : it.want === 'frac' ? 'Fraction' : 'Decimal',
  fmtHow: f => ({ decimalNotPct: 'as a decimal, not a percent', fracNotPct: 'as a fraction, not a percent' })[f],
  keys: lv => lv === 4 ? ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '%', '⌫'] : lv === 5 ? ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', '/', '%', '⌫'] : ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', '⌫'],
  answer: it => format(it), solve: it => { it.n = it.key; }, wrong: it => it.want === 'pct' ? '0%' : it.want === 'frac' ? '1/97' : '0.001',
  controlsLabel: '',
});
})();
