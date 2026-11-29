// ==========================================================
//  MATH LAB - ALGEBRA TILES - V1
//  Square x² tiles, long x tiles and small 1 tiles. Coloured tiles
//  are positive; rose tiles with a − are negative. A positive and a
//  negative tile of the same shape make a zero pair.
//  Multiplying is building a rectangle: the two sides are the
//  factors, the tiles inside are the product.
//  Teach: set the two sides (px + a)(qx + b) and watch the rectangle
//         fill, step by step; or show it as a pile of tiles.
//  Test levels:
//   1 Name the polynomial      2 Add polynomials (zero pairs)
//   3 Expand (multiply)        4 Factor x² + bx + c (all positive)
//   5 Factor with negatives
//  Answers: x^2 or x² for x squared. Factor answers in brackets:
//  (x + a)(x + b). The right polynomial in the wrong form is sent
//  back once with no try used.
// ==========================================================
(function () {
const { H } = MathLab;
const X = 110, U = 30, G = 8;
const COL = { 2: '#3b82f6', 1: '#22c55e', 0: '#facc15' }, NEGC = '#f43f5e', DARK = { 2: '#1e3a8a', 1: '#14532d', 0: '#713f12' };
const LEVELS = [
  { name: 'Level 1 · Name the polynomial' },
  { name: 'Level 2 · Add polynomials' },
  { name: 'Level 3 · Expand (multiply)' },
  { name: 'Level 4 · Factor x² + bx + c' },
  { name: 'Level 5 · Factor with negatives' },
];
// ---------- polynomial text ----------
function polyStr(c) {      // [c0, c1, c2] -> "2x² − 3x + 1"
  const parts = [];
  [[c[2], 'x²'], [c[1], 'x'], [c[0], '']].forEach(([k, v]) => {
    if (!k) return;
    const mag = Math.abs(k) === 1 && v ? '' : String(Math.abs(k));
    parts.push((k < 0 ? (parts.length ? ' − ' : '−') : (parts.length ? ' + ' : '')) + mag + v);
  });
  return parts.join('') || '0';
}
const lin = (p, a) => polyStr([a, p, 0]);
const fac1 = (p, a) => p === 0 ? `${a}` : a === 0 ? (p === 1 ? 'x' : p + 'x') : `(${lin(p, a)})`;
const facStr = (p, a, q, b) => { const A = fac1(p, a), B = fac1(q, b); return A.startsWith('(') && !B.startsWith('(') ? B + A : A + B; };   // "x(x + 3)", "3(x + 2)"
const mulOut = (p, a, q, b) => [a * b, p * b + q * a, p * q];
const S = H.sgn, br = n => n < 0 ? `(${S(n)})` : String(n);
const typeable = s => s.replace(/x²/g, 'x^2').replace(/−/g, '-').replace(/\s+/g, '');

// ---------- reading answers ----------
function readSum(s) {
  if (!/^[+-]/.test(s)) s = '+' + s;
  const terms = s.match(/[+-][^+-]+/g); if (!terms || terms.join('') !== s) return null;
  const c = [0, 0, 0], seen = [0, 0, 0];
  for (const t of terms) {
    const m = t.match(/^([+-])(\d*)(\*?x(\^([012]))?)?$/); if (!m || (!m[2] && !m[3])) return null;
    let k = m[2] === '' ? 1 : +m[2]; if (m[1] === '-') k = -k;
    const deg = m[3] ? (m[5] !== undefined ? +m[5] : 1) : 0;
    c[deg] += k; seen[deg]++;
  }
  return { c, dup: seen.some(n => n > 1) };
}
function readPoly(raw) {
  const s = raw.replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/[+-]{2,}/g, g => (g.split('-').length - 1) % 2 ? '-' : '+').replace(/²/g, '^2').replace(/\*\*/g, '^').replace(/X/g, 'x').replace(/\)\*\(/g, ')(');
  if (!s || /[^0-9x^+\-()*]/.test(s)) return null;
  if (!s.includes('(')) { const r = readSum(s); return r && { c: r.c, dup: r.dup, brackets: false }; }
  const m = s.match(/^(-?\d*)(x?)\*?((\([^()]+\)(\^2)?)+)$/); if (!m) return null;
  const k0 = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1];
  let poly = m[2] ? [0, k0] : [k0], nf = m[2] ? 1 : 0;      // a number or a monomial in front: 3(x + 2), x(x + 3), 2x(x + 1)
  for (const gm of m[3].matchAll(/\(([^()]+)\)(\^2)?/g)) {
    const f = readSum(gm[1]); if (!f || f.c[2]) return null;
    for (let t = 0; t < (gm[2] ? 2 : 1); t++) { const out = Array(poly.length + 1).fill(0); poly.forEach((v, i) => { out[i] += v * f.c[0]; out[i + 1] += v * f.c[1]; }); poly = out; if (f.c[1]) nf++; }
  }
  if (poly.slice(3).some(v => v)) return null;
  while (poly.length < 3) poly.push(0);
  return { c: poly.slice(0, 3), brackets: true, factored: nf >= 2 || (nf === 1 && m[1] !== '' && m[1] !== '-' && m[1] !== '1') };
}

// ---------- questions ----------
const nz = (a, b) => { let v; do { v = H.ri(a, b); } while (!v); return v; };
function makeItem(level) {
  if (level === 1) {
    let c; do { c = [H.ri(-6, 6), H.ri(-4, 4), H.ri(0, 3)]; } while (c.filter(Boolean).length < 2 || c.every(v => v >= 0) && Math.random() < .4);
    return { pile: [c], key: c.join(','), want: 'poly', ask: 'What polynomial do the tiles show? <small>Type x^2 (or x²) for x squared.</small>' };
  }
  if (level === 2) {
    let A, B, S; do { A = [H.ri(-4, 4), H.ri(-3, 3), H.ri(0, 2)]; B = [H.ri(-4, 4), H.ri(-3, 3), H.ri(-2, 2)]; S = A.map((v, i) => v + B[i]); } while (S.every(v => !v) || !A.some((v, i) => v && B[i] && Math.sign(v) !== Math.sign(B[i])) || A.filter(Boolean).length < 2 || B.filter(Boolean).length < 2);
    return { pile: [A, B], sum: S, key: S.join(','), want: 'poly', ask: `<b>(${polyStr(A)}) + (${polyStr(B)})</b>: put the tiles together and take out the zero pairs. What is left?` };
  }
  if (level === 3) {
    const kind = H.pick(['bb', 'bb', 'bb', 'mb', 'nb']);
    let p = 1, a, q = 1, b;
    if (kind === 'bb') { a = H.ri(1, 5); b = H.ri(1, 5); }
    else if (kind === 'mb') { a = 0; b = H.ri(1, 5); }                  // x(x + b)
    else { p = 0; a = H.ri(2, 4); b = H.ri(1, 5); }                    // a(x + b)
    if (Math.random() < .3 && kind === 'bb') { b = -b; }               // one negative
    const c = mulOut(p, a, q, b);
    return { rect: [p, a, q, b], key: c.join(','), want: 'expand', ask: `Multiply: <b>${facStr(p, a, q, b)}</b>. Fill the rectangle in your head: what polynomial is inside? <small>Collect like terms.</small>` };
  }
  let a, b;
  if (level === 4) { a = H.ri(1, 6); b = H.ri(1, 6); }
  else { do { a = nz(-6, 6); b = nz(-6, 6); } while (a > 0 && b > 0); }
  if (a > b) [a, b] = [b, a];
  const c = mulOut(1, a, 1, b);
  return { pile: [c], rect: [1, a, 1, b], key: c.join(','), want: 'factor', ask: `Factor <b>${polyStr(c)}</b>: arrange the tiles into a rectangle. What are its sides? <small>Answer like (x + ?)(x + ?).</small>` };
}
function makeTeach(level) {
  const it = makeItem(level);
  if (!it.rect) { const a = H.ri(1, 4), b = H.ri(1, 4); it.rect = [1, a, 1, b]; }
  it.view = level <= 2 ? 'pile' : 'rect'; it.teach = true;
  if (level <= 2) it.pileT = it.pile.length > 1 ? [it.pile[0].map((v, i) => v + it.pile[1][i])] : it.pile;
  return it;
}

// ---------- drawing ----------
function tile(g, x, y, w, h, deg, sign, ghost) {
  const fill = sign > 0 ? COL[deg] : NEGC, stroke = sign > 0 ? DARK[deg] : '#881337';
  H.rect(x, y, w, h, { rx: 4, fill, stroke, 'stroke-width': 2.5, opacity: ghost ? .35 : 1 }, g);
  const lab = (sign < 0 ? '−' : '') + (deg === 2 ? 'x²' : deg === 1 ? 'x' : '1');
  const fs = deg === 0 ? 15 : deg === 1 ? 20 : 30;
  H.txt(x + w / 2, y + h / 2 + fs * .36, lab, { 'font-size': fs, 'font-weight': 700, fill: sign > 0 && deg === 0 ? '#422006' : '#fff', opacity: ghost ? .5 : 1 }, g);
}
// a pile of tiles for one polynomial; returns its size
function pile(g, ox, oy, c, maxW) {
  let y = oy, w = 0;
  const row = (n, deg, tw, th) => {
    if (!n) return;
    let x = ox;
    for (let i = 0; i < Math.abs(n); i++) {
      if (x + tw > ox + maxW) { x = ox; y += th + G; }
      tile(g, x, y, tw, th, deg, Math.sign(n)); x += tw + G; w = Math.max(w, x - ox);
    }
    y += th + G * 2;
  };
  row(c[2], 2, X, X); row(c[1], 1, U, X); row(c[0], 0, U, U);
  return { w, h: y - oy };
}
function rect(g, R, step, show) {      // (p x + a)(q x + b): top is p x + a, left side is q x + b
  const [p, a, q, b] = R;
  const cols = [...Array(p).fill([X, 1, 1]), ...Array(Math.abs(a)).fill([U, 0, Math.sign(a)])];
  const rows = [...Array(q).fill([X, 1, 1]), ...Array(Math.abs(b)).fill([U, 0, Math.sign(b)])];
  let x = 0; const cx = cols.map(([w]) => { const v = x; x += w + 2; return v; }); const W = x;
  let y = 0; const ry = rows.map(([h]) => { const v = y; y += h + 2; return v; }); const Ht = y;
  // dimension tiles along the top and the left
  cols.forEach(([w, deg, s], i) => tile(g, cx[i], -U - 18 - (deg ? X - U : 0) * 0, w, deg ? U : U, deg, s));
  rows.forEach(([h, deg, s], i) => tile(g, -U - 18, ry[i], U, h, deg, s));
  H.rect(-4, -4, W + 6, Ht + 6, { fill: 'none', stroke: '#334155', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, g);
  // inside: which cells are shown depends on the step (1 x², 2 top-right x tiles, 3 bottom-left x tiles, 4 ones)
  rows.forEach(([h, rd, rs], r) => cols.forEach(([w, cd, cs], k) => {
    const deg = rd + cd, part = deg === 2 ? 1 : deg === 0 ? 4 : cd === 0 ? 2 : 3;
    if (show || step >= part) tile(g, cx[k], ry[r], w, h, deg, rs * cs);
  }));
  return { W, H: Ht };
}
const rectSize = R => { const [p, a, q, b] = R; return { W: p * (X + 2) + Math.abs(a) * (U + 2), H: q * (X + 2) + Math.abs(b) * (U + 2) }; };

function draw(g, it, c) {
  const teach = c.mode === 'teach';
  if (teach) {
    if (it.view === 'pile') { pile(g, 0, 0, it.pileT[0], c.narrow ? 380 : 700); return; }
    rect(g, it.rect, c.step, c.labels);
    const sz = rectSize(it.rect);
    if (c.labels || c.step >= 5) H.txt(sz.W / 2, sz.H + 60, `${facStr(...it.rect)} = ${polyStr(mulOut(...it.rect))}`, { 'font-size': 34, 'font-weight': 700, fill: '#0f766e' }, g);
    return;
  }
  const mw = c.narrow ? 380 : 520;
  if (it.want === 'expand') {
    rect(g, it.rect, 0, c.revealed);
    const sz = rectSize(it.rect);
    if (c.revealed) H.txt(sz.W / 2, sz.H + 56, `= ${polyStr(mulOut(...it.rect))}`, { 'font-size': 34, 'font-weight': 700, fill: '#0f766e' }, g);
    return;
  }
  if (it.want === 'factor' && c.revealed) {
    rect(g, it.rect, 0, true);
    const sz = rectSize(it.rect);
    const extra = it.rect[1] * it.rect[3] < 0 || it.rect[1] < 0 !== it.rect[3] < 0 ? ' (the rectangle needs zero pairs of x tiles)' : '';
    H.txt(sz.W / 2, sz.H + 56, `${facStr(...it.rect)}`, { 'font-size': 34, 'font-weight': 700, fill: '#0f766e' }, g);
    if (it.rect[1] < 0 !== it.rect[3] < 0) H.txt(sz.W / 2, sz.H + 96, 'Some x tiles are zero pairs', { 'font-size': 22, fill: '#5a6b78' }, g);
    return;
  }
  // piles: one polynomial, or two to add
  const a = pile(g, 0, 0, it.pile[0], mw);
  if (it.pile[1]) {
    const gx = c.narrow ? 0 : a.w + 90, gy = c.narrow ? a.h + 60 : 0;
    H.txt(c.narrow ? mw / 2 : a.w + 45, c.narrow ? a.h + 30 : 70, '+', { 'font-size': 56, 'font-weight': 700 }, g);
    const b = pile(g, gx, gy, it.pile[1], mw);
    if (c.revealed) {
      const y0 = Math.max(gy + b.h, a.h) + 70;
      H.txt(0, y0 - 16, `Zero pairs cancel. What is left: ${polyStr(it.sum)}`, { 'font-size': 26, 'font-weight': 700, fill: '#0f766e', 'text-anchor': 'start' }, g);
      pile(g, 0, y0, it.sum, mw);
    }
  } else if (c.revealed) H.txt(a.w / 2, a.h + 40, polyStr(it.pile[0]), { 'font-size': 32, 'font-weight': 700, fill: '#0f766e' }, g);
}
function box(it, c) {
  // measure what draw() would draw, using a throw-away group
  const tmp = H.el('g', {});
  const mw = c.narrow ? 380 : 520;
  let W, Ht, top = -20, left = -20;
  const teachRect = c.mode === 'teach' && it.view !== 'pile';
  if (teachRect || (c.mode === 'test' && (it.want === 'expand' || (it.want === 'factor' && c.revealed)))) { const sz = rectSize(it.rect); W = Math.max(sz.W, 360); Ht = sz.H + 120; top = -U - 40; left = -U - 40; W += 60; }
  else if (c.mode === 'teach') { const a = pile(tmp, 0, 0, it.pileT[0], c.narrow ? 380 : 700); W = Math.max(a.w, 300); Ht = a.h; }
  else {
    const a = pile(tmp, 0, 0, it.pile[0], mw); W = a.w; Ht = a.h + 60;
    if (it.pile[1]) { const b = pile(tmp, 0, 0, it.pile[1], mw); if (c.narrow) { W = Math.max(a.w, b.w, mw); Ht = a.h + 60 + b.h; } else { W = a.w + 90 + b.w; Ht = Math.max(a.h, b.h); }
      if (c.revealed) { const s = pile(tmp, 0, 0, it.sum, mw); Ht += 90 + s.h; W = Math.max(W, 560); } }
  }
  return [left, top, W - left + 20, Ht - top + 30];
}
function controls(it, c) {
  if (c.mode === 'test') return [];
  const R = it.rect, set = (i, d, lo, hi) => m => { m.rect[i] = Math.max(lo, Math.min(hi, m.rect[i] + d)); if (!m.rect[0] && !m.rect[1]) m.rect[1] = 1; if (!m.rect[2] && !m.rect[3]) m.rect[3] = 1; m.view = 'rect'; };
  return [
    { sep: 'View' },
    { label: 'Rectangle', pressed: it.view === 'rect', act: m => { m.view = 'rect'; } },
    { label: 'Pile', pressed: it.view === 'pile', act: m => { m.view = 'pile'; m.pileT = [mulOut(...m.rect)]; } },
    { sep: `Top ${lin(R[0], R[1])}` },
    { label: '+x', act: set(0, 1, 0, 2) }, { label: '−x', act: set(0, -1, 0, 2) }, { label: '+1', act: set(1, 1, -6, 6) }, { label: '−1', act: set(1, -1, -6, 6) },
    { sep: `Side ${lin(R[2], R[3])}` },
    { label: '+x', act: set(2, 1, 0, 2) }, { label: '−x', act: set(2, -1, 0, 2) }, { label: '+1', act: set(3, 1, -6, 6) }, { label: '−1', act: set(3, -1, -6, 6) },
  ];
}
function teachInfo(it, c) {
  if (it.view === 'pile') return c.labels ? `<span class="big">${polyStr(it.pileT[0])}</span> · <small>Blue x², green x, yellow 1; rose tiles are negative.</small>` : 'Labels are off. Ask the class: <b>what polynomial is this?</b>';
  if (!c.labels) return 'Labels are off. Ask the class: <b>what tiles go inside the rectangle?</b> Use Next step to fill it.';
  return `<span class="big">${facStr(...it.rect)} = ${polyStr(mulOut(...it.rect))}</span> · <small>The top and side are the factors; the tiles inside are the product. A tile's sign is the sign of its top × its side.</small>`;
}
function signNote(u, v) {   // the sign rule for this product only
  if (u > 0 && v > 0) return '';
  if (u < 0 && v < 0) return ' (a negative times a negative is positive)';
  return ' (a positive times a negative is negative)';
}
const sx = (k, n) => k === 1 ? 'x' : k + 'x';               // "x", "2x"
const sn = n => (n > 0 ? '+' : '−') + Math.abs(n);          // "+3", "−3"
function steps(it) {
  if (it.view === 'pile') return [];
  const [p, a, q, b] = it.rect, s = [];
  s.push(p && q ? `${sx(p)} × ${sx(q)} = <b>${polyStr([0, 0, p * q])}</b> (x² tile${p * q > 1 ? 's' : ''} in the top-left corner).` : `No x² tiles: ${p ? 'the side' : 'the top'} has no x tile.`);
  s.push(!a ? 'The top has no 1 tiles: no x tiles down the right-hand side.' : !q ? `The side has no x tile: no x tiles down the right-hand side.` : `Top ${sn(a)} × side ${sx(q)} = <b>${polyStr([0, q * a, 0])}</b>${signNote(a, 1)}.`);
  s.push(!b ? 'The side has no 1 tiles: no x tiles along the bottom.' : !p ? `The top has no x tile: no x tiles along the bottom.` : `Side ${sn(b)} × top ${sx(p)} = <b>${polyStr([0, p * b, 0])}</b>${signNote(b, 1)}.`);
  s.push(a && b ? `Corner (1 tiles): ${sn(a)} × ${sn(b)} = <b>${sn(a * b)}</b>${signNote(a, b)}.` : 'No 1 tiles in the corner.');
  s.push(`Collect like terms: <b>${polyStr(mulOut(p, a, q, b))}</b>.`);
  return s;
}
function parse(raw, it) {
  const r = readPoly(raw);
  if (!r) return { err: it.want === 'factor' ? 'Write the factors in brackets, one after the other, with x and a number in each.' : 'Write a polynomial using x^2 (or x²), x and numbers, joined with + and −.' };
  const key = r.c.join(',');
  if (it.want === 'factor' && !r.factored) return { key, fmt: 'factored' };
  if (it.want !== 'factor' && (r.brackets || r.dup)) return { key, fmt: 'expanded' };
  return { key };
}
function hint(a, w, it) {
  const g = String(a).split(',').map(Number), t = String(w).split(',').map(Number);
  if (it.want === 'factor') return `The two numbers in the brackets must multiply to ${S(t[0])} (the 1 tiles) and add to ${S(t[1])} (the x tiles).`;
  if (it.want === 'expand') return 'Multiply every tile on the top by every tile on the side, then collect like terms.';
  if (g[2] !== t[2]) return 'Count the big square x² tiles again (rose ones are negative).';
  if (g[1] !== t[1]) return 'Count the long x tiles again: a green and a rose x tile cancel.';
  return 'Count the small 1 tiles again: a yellow and a rose 1 tile cancel.';
}
function breakdown(it) {
  if (it.want === 'factor') { const [, a, , b] = it.rect; return `Find two numbers that multiply to ${S(a * b)} and add to ${S(a + b)}: <span class="m">${S(a)}</span> and <span class="v">${S(b)}</span>. So ${polyStr(mulOut(1, a, 1, b))} = <b>${facStr(1, a, 1, b)}</b>. Check by multiplying: ${polyStr([a * b, a + b, 1])}.`; }
  if (it.want === 'expand') { const [p, a, q, b] = it.rect; return `Each tile on the top times each tile on the side. ${steps({ rect: it.rect, view: 'rect' }).slice(0, 4).map(x => x.replace(/<[^>]+>/g, '')).join(' ')} Together: <b>${polyStr(mulOut(p, a, q, b))}</b>.`; }
  if (it.sum) { const [A, B] = it.pile, z = [2, 1, 0].map(d => Math.min(Math.abs(A[d]), Math.abs(B[d])) * (Math.sign(A[d]) !== Math.sign(B[d]) && A[d] && B[d] ? 1 : 0)); return `Add like tiles: x²: ${S(A[2])} + ${br(B[2])} = ${S(it.sum[2])}; x: ${S(A[1])} + ${br(B[1])} = ${S(it.sum[1])}; 1: ${S(A[0])} + ${br(B[0])} = ${S(it.sum[0])}. ${z.some(Boolean) ? 'Each positive and negative tile of the same shape is a zero pair. ' : ''}Answer: <b>${polyStr(it.sum)}</b>.`; }
  const c = it.pile[0];
  return `${c[2] ? `${Math.abs(c[2])} ${c[2] > 0 ? 'positive' : 'negative'} x² tile${Math.abs(c[2]) > 1 ? 's' : ''}, ` : ''}${c[1] ? `${Math.abs(c[1])} ${c[1] > 0 ? 'positive' : 'negative'} x tile${Math.abs(c[1]) > 1 ? 's' : ''}, ` : ''}${c[0] ? `${Math.abs(c[0])} ${c[0] > 0 ? 'positive' : 'negative'} 1 tile${Math.abs(c[0]) > 1 ? 's' : ''}` : ''}: <b>${polyStr(c)}</b>.`;
}
function format(it) {
  if (it.want === 'factor') return facStr(...it.rect);
  return polyStr(it.key.split(',').map(Number));
}
MathLab.start({
  levels: LEVELS, makeItem, makeTeach, draw, box, controls, teachInfo, steps, parse, hint, breakdown, format,
  inputmode: 'text', wideAnswer: true, placeholder: it => it.want === 'factor' ? 'Factors' : 'Polynomial',
  keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'x', 'x²', '+', '−', '(', ')', '⌫', 'C'],
  answer: it => typeable(format(it)), wrong: () => 'x+99',
  controlsLabel: '',
});
})();
