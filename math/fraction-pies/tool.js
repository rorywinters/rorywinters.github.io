// ==========================================================
//  MATH LAB - FRACTION PIES - V1
//  Round pies cut into equal slices. Shaded slices are the fraction.
//  Teach: pick how many slices (2–12), tap slices to shade, add or
//         remove pies (for mixed numbers), compare pies side by side.
//  Test levels:
//   1 Name the fraction
//   2 Compare two fractions (<, =, >)
//   3 Equivalent fractions: shade the second pie to match
//   4 Mixed numbers and improper fractions
//   5 Add fractions
//  Fraction answers must be in lowest terms (right value in the
//  wrong form is sent back once with no try used).
// ==========================================================
(function () {
const { H } = MathLab;
const R = 140, GAP = 84;
const COLS = ['#f59e0b', '#14b8a6', '#8b5cf6'];
const LEVELS = [
  { name: 'Level 1 · Name the fraction' },
  { name: 'Level 2 · Compare fractions' },
  { name: 'Level 3 · Equivalent fractions' },
  { name: 'Level 4 · Mixed numbers' },
  { name: 'Level 5 · Add fractions' },
];
const pie = (d, n, col) => ({ d, s: Array.from({ length: d }, (_, i) => i < n), col: col || 0 });
const shaded = p => p.s.filter(Boolean).length;
const NAMES = { 2: 'halves', 3: 'thirds', 4: 'fourths', 5: 'fifths', 6: 'sixths', 7: 'sevenths', 8: 'eighths', 9: 'ninths', 10: 'tenths', 11: 'elevenths', 12: 'twelfths' };
const coprime = d => { let a; do { a = H.ri(1, d - 1); } while (H.gcd(a, d) !== 1); return a; };

function makeItem(level) {
  if (level === 1) { const d = H.ri(2, 10), a = coprime(d); return { pies: [pie(d, a)], n: a, d, key: H.fkey(a, d), ask: 'What fraction of the pie is shaded?' }; }
  if (level === 2) {
    let a, b, c, d; const kind = H.pick(['sameD', 'sameN', 'equal', 'any']);
    if (kind === 'sameD') { b = d = H.ri(3, 10); do { a = H.ri(1, b - 1); c = H.ri(1, b - 1); } while (a === c); }
    else if (kind === 'sameN') { a = c = H.ri(1, 3); do { b = H.ri(a + 1, 10); d = H.ri(a + 1, 10); } while (b === d); }
    else if (kind === 'equal') { b = H.pick([2, 3, 4, 5]); a = H.ri(1, b - 1); const m = H.pick([2, 3]); c = a * m; d = b * m; if (d > 12) { c = a * 2; d = b * 2; } if (Math.random() < .5) [a, b, c, d] = [c, d, a, b]; }
    else { do { b = H.ri(2, 8); d = H.ri(2, 8); a = H.ri(1, b - 1); c = H.ri(1, d - 1); } while (b === d || Math.abs(a / b - c / d) < .08); }
    const key = a / b < c / d - 1e-9 ? '<' : a / b > c / d + 1e-9 ? '>' : '=';
    return { pies: [pie(b, a, 0), pie(d, c, 1)], fr: [[a, b], [c, d]], key, ask: `Compare the shaded parts: <b>${a}/${b} ? ${c}/${d}</b>. Choose &lt;, = or &gt;.` };
  }
  if (level === 3) {
    const b = H.pick([2, 3, 4, 5, 6]), a = coprime(b), m = H.pick(b <= 3 ? [2, 3, 4] : b <= 4 ? [2, 3] : [2]), n = b * m;
    return { pies: [pie(b, a, 0), pie(n, 0, 1)], build: 1, target: a * m, a, b, n, key: a * m, ask: `Tap slices to shade the second pie so it shows the same amount: <b>${a}/${b} = ?/${n}</b>. Then press Check.` };
  }
  if (level === 5) {     // add fractions
    let b, d; if (Math.random() < .45) { b = d = H.ri(3, 10); } else { b = H.pick([2, 3, 4, 5]); d = b * H.pick([2, 3]); if (d > 12) d = b * 2; if (Math.random() < .5) [b, d] = [d, b]; }
    const a = coprime(b), c = coprime(d), L = b * d / H.gcd(b, d), N = a * (L / b) + c * (L / d);
    return { pies: [pie(b, a, 0), pie(d, c, 1)], fr: [[a, b], [c, d]], sum: [N, L], key: H.fkey(N, L), ask: `<b>${a}/${b} + ${c}/${d} = ?</b> <small>Answer in lowest terms (an improper fraction or a mixed number).</small>` };
  }
  // Level 4: mixed numbers and improper fractions
  const d = H.ri(2, 8), a = coprime(d), w = H.ri(1, 3), form = Math.random() < .5 ? 'mixed' : 'improper';
  const pies = []; for (let i = 0; i < w; i++) pies.push(pie(d, d)); pies.push(pie(d, a));
  return { pies, w, a, d, form, key: H.fkey(w * d + a, d), ask: form === 'mixed' ? 'How many pies are shaded? Write it as a <b>mixed number</b>.' : 'How many pies are shaded? Write it as an <b>improper fraction</b>.' };
}
function makeTeach(level) {
  const it = makeItem(level);
  if (it.build) it.pies[1].s = it.pies[1].s.map((_, i) => i < it.target);
  delete it.fr; delete it.sum; delete it.build;    // teach: the labels follow the shading
  it.teach = true; it.sel = 0; return it;
}

// pie positions: one row, or two per row on phones
function spots(it, narrow) {
  const n = it.pies.length + (it.showSum ? 1 : 0), per = narrow ? 2 : 4;
  return Array.from({ length: n }, (_, i) => [(i % per) * (2 * R + GAP) + R, Math.floor(i / per) * (2 * R + 130) + R]);
}
function drawPie(g, cx, cy, p, colour, tap, hl, pickPie) {
  if (pickPie) H.click(H.circ(cx, cy, R + 24, { fill: 'transparent' }, g), pickPie);    // tap the crust to choose this pie
  const crust = H.circ(cx, cy, R + 8, { fill: '#d9a066', stroke: '#8a5a2b', 'stroke-width': 3 }, g);   // crust
  if (pickPie) H.click(crust, pickPie);
  for (let i = 0; i < p.d; i++) {
    const a0 = -Math.PI / 2 + i * 2 * Math.PI / p.d, a1 = a0 + 2 * Math.PI / p.d;
    const x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0), x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
    const d = p.d === 1 ? `M${cx - R},${cy} a${R},${R} 0 1,0 ${2 * R},0 a${R},${R} 0 1,0 ${-2 * R},0` : `M${cx},${cy} L${x0},${y0} A${R},${R} 0 0,1 ${x1},${y1} Z`;
    const sl = H.path(d, { fill: p.s[i] ? (p.sc && p.sc[i] !== undefined ? COLS[p.sc[i]] : colour) : '#fff8ec', stroke: '#6b4423', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
    if (tap) H.click(sl, () => tap(i));
  }
  if (hl) H.circ(cx, cy, R + 16, { fill: 'none', stroke: '#2563eb', 'stroke-width': 5, 'stroke-dasharray': '10 8' }, g);
}
function draw(g, it, c) {
  const teach = c.mode === 'teach', show = teach ? c.labels : c.revealed;
  const sp = spots(it, c.narrow);
  it.pies.forEach((p, k) => {
    const [cx, cy] = sp[k];
    const canTap = teach ? true : (it.build && k === 1 && it.state === 'todo');
    drawPie(g, cx, cy, p, COLS[p.col], canTap ? i => { p.s[i] = !p.s[i]; if (teach) it.sel = k; c.redraw(); } : null, teach && it.sel === k && it.pies.length > 1,
      teach ? () => { it.sel = k; c.redraw(); } : null);
    // label under each pie
    let lab = null;
    if (it.fr) lab = it.fr[k];                                   // compare / add: the fractions are part of the question
    else if (it.build) lab = k === 0 ? [it.a, it.b] : (c.revealed || teach && c.labels ? [shaded(p), p.d] : ['?', p.d]);
    else if (show) lab = [shaded(p), p.d];
    if (lab) H.frac(cx, cy + R + 62, lab[0], lab[1], 40, { fill: '#14232f' }, g);
  });
  if (it.sum && !teach) H.txt(sp[0][0] + R + GAP / 2, sp[0][1] + 18, '+', { 'font-size': 60, 'font-weight': 700, fill: '#14232f' }, g);
  if (!teach && c.revealed && it.sum) {                          // the sum, cut into the common denominator
    const [N, L] = it.sum, [[a, b], [cc, d]] = it.fr, na = a * L / b, nc = cc * L / d;
    const sx = sp[sp.length - 1][0] + 2 * R + GAP, n = Math.ceil(N / L);
    for (let j = 0; j < n; j++) {
      const p = pie(L, 0); p.sc = [];
      for (let i = 0; i < L; i++) { const idx = j * L + i; p.s[i] = idx < N; p.sc[i] = idx < na ? 0 : 1; }
      const pos = c.narrow ? [R + j * (2 * R + GAP), sp[sp.length - 1][1] + 2 * R + 200] : [sx + j * (2 * R + GAP), R];
      drawPie(g, pos[0], pos[1], p, COLS[0]);
      if (j === 0) H.frac(pos[0] + (n > 1 && !c.narrow ? R + GAP / 2 : 0), pos[1] + R + 62, N, L, 40, { fill: '#0f766e' }, g);
      if (j === 0) H.txt(pos[0] - (c.narrow ? 0 : R + GAP / 2), (c.narrow ? pos[1] - R - 34 : R + 14), c.narrow ? `${na}/${L} + ${nc}/${L} =` : '=', { 'font-size': c.narrow ? 30 : 50, 'font-weight': 700, fill: '#0f766e' }, g);
    }
  }
  if (it.fr && !it.sum && c.revealed && !teach) {               // compare: the sign between the pies
    H.txt(sp[0][0] + R + GAP / 2, R + 18, it.key, { 'font-size': 64, 'font-weight': 700, fill: '#0f766e' }, g);
  }
}
function box(it, c) {
  const sp = spots(it, c.narrow);
  let n = it.pies.length, extraW = 0, extraH = 0;
  if (it.sum && c.mode === 'test') { const k = Math.ceil(it.sum[0] / it.sum[1]); if (c.narrow) extraH = 2 * R + 200; else extraW = k * (2 * R + GAP); }
  const cols = Math.min(n, c.narrow ? 2 : 4), rows = Math.ceil(n / (c.narrow ? 2 : 4));
  return [-24, -24, cols * (2 * R + GAP) - GAP + 48 + extraW, rows * (2 * R + 130) - 10 + extraH + 20];
}
function controls(it, c) {
  if (c.mode === 'test') return it.build ? [{ label: 'Clear the second pie', short: 'Clear', act: m => { m.pies[1].s = m.pies[1].s.map(() => false); } }] : [];
  const p = it.pies[it.sel] || it.pies[0], list = [{ sep: 'Slices' }];
  [2, 3, 4, 5, 6, 7, 8, 9, 10, 12].forEach(d => list.push({ label: String(d), pressed: p.d === d, act: m => { const q = m.pies[m.sel]; const n = Math.min(shaded(q), d); m.pies[m.sel] = pie(d, n, q.col); } }));
  list.push({ sep: 'Pies' },
    { label: '+ pie', disabled: it.pies.length >= 4, act: m => { const q = m.pies[m.pies.length - 1]; m.pies.push(pie(q.d, 0, m.pies.length % 2)); m.sel = m.pies.length - 1; } },
    { label: '− pie', disabled: it.pies.length <= 1, act: m => { m.pies.pop(); m.sel = Math.min(m.sel, m.pies.length - 1); } },
    { label: 'Shade all', act: m => { const q = m.pies[m.sel]; q.s = q.s.map(() => true); } },
    { label: 'Clear', act: m => { const q = m.pies[m.sel]; q.s = q.s.map(() => false); } });
  return list;
}
function teachInfo(it, c) {
  const tip = ' · <small>Tap a slice to shade it. Tap the crust to choose a pie, then pick how many slices.</small>';
  if (!c.labels) return 'Labels are off. Ask the class: <b>what fraction is shaded?</b>' + tip;
  const fr = it.pies.map(p => `${shaded(p)}/${p.d}`);
  const tot = it.pies.reduce((s, p) => s + shaded(p) / p.d, 0);
  let extra = '';
  if (it.pies.length === 2) { const [p, q] = it.pies, x = shaded(p) * q.d, y = shaded(q) * p.d; extra = ` · ${fr[0]} ${x < y ? '&lt;' : x > y ? '&gt;' : '='} ${fr[1]}`; }
  if (it.pies.length > 1 && it.pies.every(p => p.d === it.pies[0].d)) { const N = it.pies.reduce((s, p) => s + shaded(p), 0), d = it.pies[0].d; extra += ` · together ${H.fstr(N, d)}${N > d && N % d ? ' = ' + H.fstr(N, d, true) : ''}`; }
  return `<span class="big">${fr.join(' and ')}</span>${extra}${tot && it.pies.length === 1 && H.gcd(shaded(it.pies[0]), it.pies[0].d) > 1 ? ` · lowest terms ${H.fstr(shaded(it.pies[0]), it.pies[0].d)}` : ''}` + tip;
}
function parse(raw, it) {
  if (it.build) { const n = shaded(it.pies[1]); return n ? { key: n } : { err: 'Tap slices of the second pie to shade them first.' }; }
  if (it.fr && !it.sum) return { key: raw };
  return H.fracAnswer(raw, { form: it.form || 'any', wantFrac: it.form === 'improper' });
}
function hint(a, w, it) {
  if (it.build) return Number(a) > it.target ? 'Too much is shaded. Compare the two pies: the shaded parts should cover the same amount.' : 'Not enough is shaded. Compare the two pies: the shaded parts should cover the same amount.';
  if (it.fr && !it.sum) return 'Look at how much of each pie is shaded, not how many slices. Smaller slices are worth less.';
  if (it.sum) return it.fr[0][1] === it.fr[1][1] ? 'The slices are the same size, so add the tops and keep the bottom.' : 'Cut the slices so both pies have the same size slices (a common denominator), then add the tops.';
  if (it.w) return `Each whole pie is ${it.d}/${it.d}. ${it.form === 'mixed' ? 'Count the whole pies, then the fraction of the last pie.' : `Count all the slices: ${it.w} whole pies × ${it.d} slices, plus the extra slices.`}`;
  return 'Bottom number: how many equal slices in the pie. Top number: how many are shaded.';
}
function breakdown(it) {
  if (it.build) return `${it.a}/${it.b} = ${it.target}/${it.n}: each slice of the first pie is cut into ${it.n / it.b}, so multiply the top and bottom by ${it.n / it.b}: ${it.a} × ${it.n / it.b} = <b>${it.target}</b> slices.`;
  if (it.fr && !it.sum) { const [[a, b], [c, d]] = it.fr; return `Use a common bottom number: ${a}/${b} = ${a * d}/${b * d} and ${c}/${d} = ${c * b}/${b * d}. ${a * d} ${it.key === '=' ? '=' : it.key === '<' ? '&lt;' : '&gt;'} ${c * b}, so <b>${a}/${b} ${it.key === '<' ? '&lt;' : it.key === '>' ? '&gt;' : '='} ${c}/${d}</b>.`; }
  if (it.sum) { const [[a, b], [c, d]] = it.fr, [N, L] = it.sum; return `${b === d ? `Same size slices (${NAMES[L] || L + 'ths'})` : `Common denominator ${L}: ${[[a, b], [c, d]].filter(([, q]) => q !== L).map(([x, q]) => `${x}/${q} = ${x * L / q}/${L}`).join(' and ')}`}. Add the tops: ${a * L / b} + ${c * L / d} = ${N}, so ${N}/${L}${H.gcd(N, L) > 1 ? ` = ${H.fstr(N, L)}` : ''}${N / H.gcd(N, L) > L / H.gcd(N, L) && N % L ? ` = ${H.fstr(N, L, true)}` : ''}. Answer: <b>${format(it)}</b>.`; }
  if (it.w) return `${it.w} whole pie${it.w > 1 ? 's' : ''} and ${it.a}/${it.d} more. Mixed number: <b>${it.w} ${it.a}/${it.d}</b>. Improper fraction: ${it.w} × ${it.d} + ${it.a} = ${it.w * it.d + it.a} slices, so <b>${it.w * it.d + it.a}/${it.d}</b>.`;
  return `The pie has <span class="m">${it.d}</span> equal slices and <span class="v">${it.n}</span> are shaded: <b>${it.n}/${it.d}</b>.`;
}
function format(it) {
  if (it.build) return `${it.target}/${it.n}`;
  if (it.fr && !it.sum) { const [[a, b], [c, d]] = it.fr; return `${a}/${b} ${it.key} ${c}/${d}`; }
  const [n, d] = it.key.split('/').map(Number);
  if (it.w) return it.form === 'mixed' ? H.fstr(n, d, true) : H.fstr(n, d);
  if (n > d && d > 1) return `${H.fstr(n, d)} (or ${H.fstr(n, d, true)})`;
  return H.fstr(n, d);
}
MathLab.start({
  levels: LEVELS, makeItem, makeTeach, draw, box, controls, teachInfo, parse, hint, breakdown, format,
  noInput: it => !!it.build, choices: it => (it.fr && !it.sum) ? ['<', '=', '>'] : null,
  inputmode: 'text', placeholder: () => 'Fraction',
  keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '/', ' ', '⌫'],
  answer: it => { if (typeof it.key !== 'string' || !it.key.includes('/')) return String(it.key); const [n, d] = it.key.split('/').map(Number); return it.form === 'mixed' ? H.fstr(n, d, true) : H.fstr(n, d); },
  solve: it => { it.pies[1].s = it.pies[1].s.map((_, i) => i < it.target); },
  wrong: () => '1/97',
  controlsLabel: '',
});
})();
