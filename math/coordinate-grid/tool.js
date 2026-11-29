// ==========================================================
//  MATH LAB - COORDINATE GRID AND SLOPE - V1
//  A Cartesian grid: (x, y) means go across x, then up or down y.
//  Teach: tap the grid to put points A and B, see their
//         coordinates, the rise and run triangle, the slope and the
//         line through them; first quadrant or four quadrants.
//  Test levels:
//   1 Read a point (first quadrant)
//   2 Read a point (four quadrants)
//   3 Plot a point (tap the grid)
//   4 Slope between two points (rise over run, lowest terms)
//   5 Equation of a line: y = mx + b
// ==========================================================
(function () {
const { H } = MathLab;
const LEVELS = [
  { name: 'Level 1 · Read a point (first quadrant)' },
  { name: 'Level 2 · Read a point (four quadrants)' },
  { name: 'Level 3 · Plot a point' },
  { name: 'Level 4 · Slope (rise over run)' },
  { name: 'Level 5 · Equation of a line' },
];
const S = H.sgn;
const NAMES = 'ABCDEFGHJKMNPQRST';
const Q1 = { lo: 0, hi: 10 }, Q4 = { lo: -8, hi: 8 };
const pt = (x, y) => `(${S(x)}, ${S(y)})`;

function makeItem(level) {
  if (level === 1) { const x = H.ri(0, 10), y = H.ri(0, 10); if (!x && !y) return makeItem(1); return { R: Q1, pts: [[x, y]], name: H.pick(NAMES), key: x + ',' + y, kind: 'read', ask: 'What are the coordinates of the point?' }; }
  if (level === 2) { let x, y; do { x = H.ri(-8, 8); y = H.ri(-8, 8); } while (x >= 0 && y >= 0 && Math.random() < .75 || (!x && !y)); return { R: Q4, pts: [[x, y]], name: H.pick(NAMES), key: x + ',' + y, kind: 'read', ask: 'What are the coordinates of the point?' }; }
  if (level === 3) { let x, y; do { x = H.ri(-8, 8); y = H.ri(-8, 8); } while (!x || !y); return { R: Q4, pts: [], target: [x, y], key: x + ',' + y, kind: 'plot', ask: `Tap the grid to plot the point <b>${pt(x, y)}</b>, then press Check.` }; }
  if (level === 4) {
    let a, b; do { a = [H.ri(-6, 6), H.ri(-6, 6)]; b = [H.ri(-6, 6), H.ri(-6, 6)]; } while (a[0] === b[0] || Math.abs(b[0] - a[0]) > 8 || (a[1] === b[1] && Math.random() < .8));
    if (a[0] > b[0]) [a, b] = [b, a];
    return { R: Q4, pts: [a, b], key: H.fkey(b[1] - a[1], b[0] - a[0]), kind: 'slope', ask: 'What is the slope of the line through the two points? <small>Rise over run, in lowest terms.</small>' };
  }
  const m = H.pick([[1, 1], [2, 1], [3, 1], [-1, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [-2, 3], [3, 2], [-3, 2], [0, 1]]);
  // two whole-number points on the line (x a multiple of the run), both inside the grid
  let b, p1, p2, tries = 0;
  do {
    b = H.ri(-5, 5); const run = m[1] * (m[1] === 1 ? 2 : 1), x1 = m[1] * H.ri(-3, 1);
    p1 = [x1, b + m[0] * x1 / m[1]]; p2 = [x1 + run, b + m[0] * (x1 + run) / m[1]];
  } while (++tries < 200 && [p1, p2].some(p => Math.abs(p[0]) > 7 || Math.abs(p[1]) > 7));
  return { R: Q4, pts: [p1, p2], line: { m, b }, key: H.fkey(m[0], m[1]) + '|' + b, kind: 'eq', ask: 'Write the equation of the line in the form <b>y = mx + b</b>. <small>m is the slope; b is where the line crosses the y-axis.</small>' };
}
function makeTeach(level) {
  const it = makeItem(level);
  if (it.kind === 'plot') it.pts = [it.target];
  if (it.pts.length === 1 && level >= 2) it.pts.push([H.ri(1, 6), H.ri(-6, 6)]);
  it.teach = true; it.showLine = level >= 4; return it;
}

function geom(it, c) {
  const n = it.R.hi - it.R.lo, u = (c.narrow ? 600 : 640) / n;
  return { u, X: x => (x - it.R.lo) * u, Y: y => (it.R.hi - y) * u, W: n * u };
}
function draw(g, it, c) {
  const teach = c.mode === 'teach', show = teach ? c.labels : c.revealed, G = geom(it, c), { u, X, Y, W } = G;
  const lo = it.R.lo, hi = it.R.hi;
  H.rect(0, 0, W, W, { fill: '#ffffff' }, g);
  for (let v = lo; v <= hi; v++) {
    const ax = v === 0;
    H.line(X(v), 0, X(v), W, { stroke: ax ? '#14232f' : '#cbd5e1', 'stroke-width': ax ? 3 : 1.5 }, g);
    H.line(0, Y(v), W, Y(v), { stroke: ax ? '#14232f' : '#cbd5e1', 'stroke-width': ax ? 3 : 1.5 }, g);
  }
  // axis numbers: along the x-axis and the y-axis (or the edges for the first quadrant)
  const fs = c.narrow ? 24 : 22, step = c.narrow && hi - lo > 12 ? 2 : 1;
  for (let v = lo; v <= hi; v++) {
    if (v % step) continue;
    if (v !== 0 || lo === 0) H.txt(X(v), Y(Math.max(lo, 0)) + fs + 6, S(v), { 'font-size': fs, fill: '#33475b' }, g);
    if (v !== 0) H.txt(X(Math.max(lo, 0)) - 8, Y(v) + fs * .35, S(v), { 'font-size': fs, fill: '#33475b', 'text-anchor': 'end' }, g);
  }
  H.txt(W + 12, Y(0) - 10, 'x', { 'font-size': 30, 'font-style': 'italic', 'font-weight': 700, 'text-anchor': 'start' }, g);
  H.txt(X(0) + 14, -12, 'y', { 'font-size': 30, 'font-style': 'italic', 'font-weight': 700, 'text-anchor': 'start' }, g);
  // tap to plot (teach: A then B; test Level 3: one point)
  if (teach || (it.kind === 'plot' && it.state === 'todo')) {
    const hit = H.rect(-u / 2, -u / 2, W + u, W + u, { fill: 'transparent' }, g);
    H.click(hit, e => {
      const p = c.api.toWorld(e), x = Math.round(p.x / u + lo), y = Math.round(hi - p.y / u);
      if (x < lo || x > hi || y < lo || y > hi) return;
      if (teach) { if (it.pts.length >= 2) it.pts = [it.pts[1]]; it.pts.push([x, y]); } else it.pts = [[x, y]];
      c.redraw();
    });
  }
  const P = it.pts;
  // slope triangle and line
  const two = P.length === 2;
  const triShown = teach ? (two && (c.labels || c.step >= 1)) : (c.revealed && (it.kind === 'slope' || it.kind === 'eq'));
  if (two && (teach ? it.showLine && (c.labels || c.step >= 3) : it.kind === 'eq' || c.revealed)) {
    const [a, b] = P; if (a[0] !== b[0]) {
      const m = (b[1] - a[1]) / (b[0] - a[0]), y0 = a[1] - m * a[0];
      let xa = lo, xb = hi; const ya = m * xa + y0, yb = m * xb + y0;
      // clip to the grid
      const clip = (x, y) => { if (y > hi) { x = (hi - y0) / m; y = hi; } if (y < lo) { x = (lo - y0) / m; y = lo; } return [x, y]; };
      const A = m ? clip(xa, ya) : [xa, ya], B = m ? clip(xb, yb) : [xb, yb];
      H.line(X(A[0]), Y(A[1]), X(B[0]), Y(B[1]), { stroke: '#7c3aed', 'stroke-width': 4 }, g);
    } else H.line(X(a[0]), 0, X(a[0]), W, { stroke: '#7c3aed', 'stroke-width': 4 }, g);
  }
  if (triShown) {
    const [a, b] = P, rise = b[1] - a[1], run = b[0] - a[0];
    H.line(X(a[0]), Y(a[1]), X(b[0]), Y(a[1]), { stroke: '#2563eb', 'stroke-width': 5 }, g);
    H.line(X(b[0]), Y(a[1]), X(b[0]), Y(b[1]), { stroke: '#dc2626', 'stroke-width': 5 }, g);
    if (teach ? c.labels || c.step >= 2 : true) {
      H.txt((X(a[0]) + X(b[0])) / 2, Y(a[1]) + (rise > 0 ? 34 : -14), `run ${S(run)}`, { 'font-size': 24, 'font-weight': 700, fill: '#1d4ed8', stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke' }, g);
      H.txt(X(b[0]) + (run > 0 ? 12 : -12), (Y(a[1]) + Y(b[1])) / 2 + 8, `rise ${S(rise)}`, { 'font-size': 24, 'font-weight': 700, fill: '#b91c1c', 'text-anchor': run > 0 ? 'start' : 'end', stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke' }, g);
    }
  }
  // the points
  P.forEach((p, i) => {
    const nm = it.kind === 'read' ? it.name : two ? 'AB'[i] : (teach ? 'A' : '');
    H.circ(X(p[0]), Y(p[1]), 10, { fill: '#e11d48', stroke: '#fff', 'stroke-width': 3 }, g);
    const lab = (nm ? nm + ' ' : '') + ((show || (teach && c.step >= 1)) || (it.kind !== 'read' && !teach && it.kind !== 'plot') ? pt(p[0], p[1]) : '');
    const left = X(p[0]) > W - 140 || (p[0] < 0 && p[0] >= -2);      // keep the label off the y-axis and inside the grid
    if (lab.trim()) H.txt(X(p[0]) + (left ? -14 : 14), Y(p[1]) - 14, lab, { 'font-size': 24, 'font-weight': 700, fill: '#9f1239', 'text-anchor': left ? 'end' : 'start', stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke' }, g);
  });
  if (it.kind === 'plot' && !teach && c.revealed) {
    const [x, y] = it.target;
    H.circ(X(x), Y(y), 16, { fill: 'none', stroke: '#16a34a', 'stroke-width': 4 }, g);
    H.path(`M${X(0)},${Y(0)} L${X(x)},${Y(0)} L${X(x)},${Y(y)}`, { stroke: '#16a34a', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, g);
    H.txt(X(x) + 20, Y(y) + 30, pt(x, y), { 'font-size': 24, 'font-weight': 700, fill: '#15803d', 'text-anchor': X(x) > W - 140 ? 'end' : 'start', stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke' }, g);
  }
  if (it.kind === 'read' && !teach && c.revealed) {
    const [x, y] = P[0];
    H.path(`M${X(0)},${Y(0)} L${X(x)},${Y(0)} L${X(x)},${Y(y)}`, { stroke: '#16a34a', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, g);
  }
}
function box(it, c) { const { W } = geom(it, c); return [-48, -44, W + 90, W + 84]; }
function controls(it, c) {
  if (c.mode === 'test') return [];
  return [
    { sep: 'Grid' },
    { label: 'First quadrant', short: '0 to 10', pressed: it.R === Q1 || it.R.lo === 0, act: m => { m.R = Q1; m.pts = m.pts.filter(p => p[0] >= 0 && p[1] >= 0); } },
    { label: 'Four quadrants', short: '−8 to 8', pressed: it.R.lo < 0, act: m => { m.R = Q4; m.pts = m.pts.filter(p => Math.abs(p[0]) <= 8 && Math.abs(p[1]) <= 8); } },
    { sep: 'Points' },
    { label: 'Clear', act: m => { m.pts = []; } },
    { label: it.showLine ? 'Hide line' : 'Show line', pressed: !!it.showLine, act: m => { m.showLine = !m.showLine; } },
  ];
}
function slopeText(P) { const [a, b] = P, rise = b[1] - a[1], run = b[0] - a[0]; return run ? `${S(rise)}/${S(run)}${H.gcd(rise, run) > 1 || run < 0 ? ' = ' + H.fstr(rise, run) : ''}` : 'undefined (vertical line)'; }
function eqText(m, b) { // m = [num, den]
  const mm = H.fstr(m[0], m[1]); let s = 'y = ';
  if (m[0]) s += (mm === '1' ? '' : mm === '-1' ? '−' : m[1] !== 1 ? `(${mm.replace('-', '−')})` : mm.replace('-', '−')) + 'x';
  if (b || !m[0]) s += m[0] ? (b > 0 ? ' + ' + b : ' − ' + -b) : S(b);
  return s;
}
function teachInfo(it, c) {
  const tip = ' · <small>Tap the grid to put points A and B.</small>';
  if (!c.labels) return 'Labels are off. Ask the class: <b>what are the coordinates? what is the rise, the run and the slope?</b>' + tip;
  const P = it.pts;
  if (P.length < 2) return (P.length ? `<span class="big">A ${pt(...P[0])}</span>` : '<span class="big">Tap to plot a point</span>') + tip;
  const [a, b] = P, run = b[0] - a[0];
  let eq = '';
  if (run) { const rise = b[1] - a[1], g0 = H.gcd(rise, run), mn = [rise / g0 * Math.sign(run), Math.abs(run) / g0], b0n = a[1] * mn[1] - mn[0] * a[0]; if (b0n % mn[1] === 0) eq = ' · ' + eqText(mn, b0n / mn[1]); }
  return `<span class="big">A ${pt(...a)}, B ${pt(...b)} · slope = ${slopeText(P)}</span>${eq}` + tip;
}
function steps(it) {
  const P = it.pts;
  if (P.length === 1) { const [x, y] = P[0]; return [`Start at the origin (0, 0). Go across to the point: <b>${Math.abs(x)} ${x < 0 ? 'left' : 'right'}</b>, so x = ${S(x)}.`, `Then go <b>${Math.abs(y)} ${y < 0 ? 'down' : 'up'}</b>, so y = ${S(y)}.`, `The point is <b>${pt(x, y)}</b>: x first, then y.`]; }
  if (P.length < 2) return ['Tap the grid to put a point.'];
  const [a, b] = P, rise = b[1] - a[1], run = b[0] - a[0];
  return [`Read the points: A ${pt(...a)} and B ${pt(...b)}.`, `Run (across, from A to B): ${S(b[0])} − ${a[0] < 0 ? '(' + S(a[0]) + ')' : a[0]} = <b>${S(run)}</b>. Rise (up or down): ${S(b[1])} − ${a[1] < 0 ? '(' + S(a[1]) + ')' : a[1]} = <b>${S(rise)}</b>.`, `Slope = rise ÷ run = <b>${slopeText(P)}</b>.`];
}
// ---------- answers ----------
function readPoint(raw) {
  const m = raw.replace(/\s+/g, '').replace(/[−–]/g, '-').match(/^\(?(-?\d+),(-?\d+)\)?$/);
  return m ? [Number(m[1]), Number(m[2])] : null;
}
function readEq(raw) {     // y = mx + b
  let s = raw.replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/[+-]{2,}/g, g => (g.split('-').length - 1) % 2 ? '-' : '+').toLowerCase();
  if (!s.startsWith('y=')) return null; s = s.slice(2);
  s = s.replace(/([+-]?)\((-?)(\d+\/\d+)\)/g, (q, sg, neg, f) => ((sg === '-') !== (neg === '-') ? '-' : sg ? '+' : '') + f);   // (−3/2)x -> -3/2x
  s = s.replace(/(^|[+-])(\d*)x\/(\d+)/, (q, sg, n, d) => `${sg}${n || 1}/${d}x`);                 // x/2 -> 1/2x, 3x/2 -> 3/2x
  const sw = s.match(/^([+-]?\d+)([+-]\(?\d*\/?\d*\)?\*?x)$/); if (sw) s = sw[2] + (/^[+-]/.test(sw[1]) ? sw[1] : '+' + sw[1]);   // b + mx -> mx + b
  s = s.replace(/^\+/, '');
  let m = s.match(/^([+-]?)(\(?\d+\/\d+\)?|\d*\.?\d*)\*?x([+-]\d+)?$/), num, den = 1, dec = false;
  if (m) {
    const k = m[2].replace(/[()]/g, '');
    if (k === '') num = 1; else if (k.includes('/')) { [num, den] = k.split('/').map(Number); if (!den) return null; } else { const f = H.readFrac(k); if (!f) return null; num = f.n; den = f.d; dec = f.kind === 'dec'; }
    if (m[1] === '-') num = -num;
    return { m: [num, den], b: m[3] ? Number(m[3]) : 0, dec, lowest: H.gcd(num, den) === 1 || !num };
  }
  m = s.match(/^([+-]?\d+)$/); if (m) return { m: [0, 1], b: Number(m[1]), lowest: true };
  m = s.match(/^([+-]?\d+)([+-])(\d*)\*?x$/);           // y = b + mx
  if (m) { const k = m[3] === '' ? 1 : Number(m[3]); return { m: [m[2] === '-' ? -k : k, 1], b: Number(m[1]), lowest: true }; }
  return null;
}
function parse(raw, it) {
  if (it.kind === 'plot') return it.pts.length ? { key: it.pts[0].join(',') } : { err: 'Tap the grid to plot the point first.' };
  if (it.kind === 'read') {
    const p = readPoint(raw); if (!p) return { err: 'Write the point as (x, y): the x-coordinate, a comma, then the y-coordinate.' };
    return { key: p.join(',') };
  }
  if (it.kind === 'slope') {
    let t = raw.replace(/^m\s*=\s*/i, '').replace(/^([+-])\s+/, '$1').replace(/[−–]/g, '-');
    const neg = t.match(/^(\d+)\s*\/\s*-\s*(\d+)$/); if (neg) t = '-' + neg[1] + '/' + neg[2];          // 2/-3 -> -2/3
    return H.fracAnswer(t, {});
  }
  const e = readEq(raw); if (!e) return { err: 'Write the equation as y = mx + b: y =, the slope times x, then + or − the y-intercept.' };
  const key = H.fkey(e.m[0], e.m[1]) + '|' + e.b;
  if (e.dec) return { key, fmt: 'decimal' };
  if (!e.lowest) return { key, fmt: 'lowest' };
  return { key };
}
function hint(a, w, it) {
  if (it.kind === 'read' || it.kind === 'plot') {
    const [gx, gy] = String(a).split(',').map(Number), [tx, ty] = String(w).split(',').map(Number);
    if (gx === ty && gy === tx) return 'x comes first: go across first (x), then up or down (y).';
    if (gx === -tx && gy === ty || gx === tx && gy === -ty) return 'Check the signs: left of the y-axis x is negative; below the x-axis y is negative.';
    return 'Start at the origin (0, 0). Count across to the point for x, then up or down for y.';
  }
  if (it.kind === 'slope') return 'Slope = rise ÷ run. Count the run (across, left to right) and the rise (up is +, down is −) from one point to the other.';
  return 'Find b where the line crosses the y-axis. Then find the slope m = rise ÷ run between two points on the line.';
}
function breakdown(it) {
  if (it.kind === 'read') { const [x, y] = it.pts[0]; return `From the origin go <span class="m">${Math.abs(x)} ${x < 0 ? 'left' : 'right'}</span> (x = ${S(x)}), then <span class="v">${Math.abs(y)} ${y < 0 ? 'down' : 'up'}</span> (y = ${S(y)}): <b>${pt(x, y)}</b>.`; }
  if (it.kind === 'plot') { const [x, y] = it.target; return `${pt(x, y)}: from the origin go <span class="m">${Math.abs(x)} ${x < 0 ? 'left' : 'right'}</span>, then <span class="v">${Math.abs(y)} ${y < 0 ? 'down' : 'up'}</span> (green ring).`; }
  const [a, b] = it.pts, rise = b[1] - a[1], run = b[0] - a[0];
  const simple = H.fstr(rise, run).replace('-', '−'), raw0 = `${S(rise)}/${run}`;
  const sl = `From ${pt(...a)} to ${pt(...b)}: <span class="v">rise ${S(rise)}</span>, <span class="m">run ${S(run)}</span>, slope = ${raw0 === simple ? '' : raw0 + ' = '}<b>${simple}</b>`;
  if (it.kind === 'slope') return sl + (rise === 0 ? ' (a flat line has slope 0).' : '.');
  return sl.replace('<b>', '').replace('</b>', '') + `. The line crosses the y-axis at <b>${S(it.line.b)}</b>, so b = ${S(it.line.b)}. Equation: <b>${eqText(it.line.m, it.line.b)}</b>.`;
}
function format(it) {
  if (it.kind === 'read') return pt(...it.pts[0]);
  if (it.kind === 'plot') return pt(...it.target);
  if (it.kind === 'slope') { const [n, d] = it.key.split('/').map(Number); return H.fstr(n, d).replace('-', '−'); }
  return eqText(it.line.m, it.line.b);
}
MathLab.start({
  levels: LEVELS, makeItem, makeTeach, draw, box, controls, teachInfo, steps, parse, hint, breakdown, format,
  noInput: it => it.kind === 'plot', inputmode: 'text', wideAnswer: true,
  placeholder: it => it.kind === 'slope' ? 'Slope' : it.kind === 'eq' ? 'y = mx + b' : '(x, y)',
  keys: lv => lv === 5 ? ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'y', '=', 'x', '+', '−', '/', '⌫', 'C'] : lv === 4 ? ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '−', '/', '⌫'] : ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '(', ')', ',', '−', '⌫', 'C'],
  answer: it => format(it).replace(/−/g, '-'), solve: it => { it.pts = [it.target.slice()]; },
  wrong: it => it.kind === 'slope' ? '97' : it.kind === 'eq' ? 'y=9x+9' : '(99,99)', controlsLabel: '',
});
})();
