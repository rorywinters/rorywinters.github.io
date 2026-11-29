// ==========================================================
//  MATH LAB - BALANCE EQUATIONS - V1
//  A balance scale: each bag is the mystery number x, each small
//  cube is 1. The scale is level, so both sides are equal. Solve by
//  doing the same thing to both sides until one bag is alone.
//  Teach: put bags and cubes on either side (the scale tips if the
//         sides are not equal), take the same from both sides,
//         split both sides into equal groups, step through a solve.
//  Test levels:
//   1 x + a = b        2 ax = b
//   3 ax + b = c       4 ax + b = cx + d (x on both sides)
// ==========================================================
(function () {
const { H } = MathLab;
const LEVELS = [
  { name: 'Level 1 · x + a = b' },
  { name: 'Level 2 · ax = b' },
  { name: 'Level 3 · ax + b = c' },
  { name: 'Level 4 · x on both sides' },
];
const BX = 58, UC = 30;
let ARM = 330, PER = 8, BPER = 4, PAN = 150;      // phones: shorter beam, narrower stacks, so the cubes stay big
const weight = (side, xv) => side.x * xv + side.u;
const term = (k, u) => { const p = []; if (k) p.push((k === 1 ? '' : k) + 'x'); if (u || !k) p.push(String(u)); return p.join(' + '); };
const eqText = st => `${term(st.L.x, st.L.u)} = ${term(st.R.x, st.R.u)}`;
const clone = st => ({ L: { ...st.L }, R: { ...st.R }, xv: st.xv });

function makeItem(level) {
  let L, R, xv;
  if (level === 1) { xv = H.ri(1, 12); const a = H.ri(1, 9); L = { x: 1, u: a }; R = { x: 0, u: xv + a }; }
  else if (level === 2) { const a = H.ri(2, 5); xv = H.ri(2, a <= 3 ? 8 : 6); L = { x: a, u: 0 }; R = { x: 0, u: a * xv }; }
  else if (level === 3) { const a = H.ri(2, 4); xv = H.ri(1, 6); const b = H.ri(1, 8); L = { x: a, u: b }; R = { x: 0, u: a * xv + b }; }
  else { const a = H.ri(3, 5), c = H.ri(1, a - 1); xv = H.ri(1, 5); const b = H.ri(0, 6); L = { x: a, u: b }; R = { x: c, u: (a - c) * xv + b }; }
  if (Math.random() < .3 && level > 1) [L, R] = [R, L];       // sometimes the bags are on the right
  const it = { L, R, xv, key: xv };
  it.ask = `The scale is balanced: <b>${eqText(it)}</b>. What is <b>x</b>? <small>Each bag is x; each small cube is 1.</small>`;
  return it;
}
function makeTeach(level) { const it = makeItem(level); it.teach = true; it.showX = false; return it; }

// solving steps: a list of [words, state after]
function solve(st0) {
  const out = []; let st = clone(st0);
  // keep the bags on the left
  if (st.R.x > st.L.x) { st = { L: st.R, R: st.L, xv: st.xv }; }
  if (st.R.x > 0) { const k = st.R.x; st = clone(st); st.L.x -= k; st.R.x = 0; out.push([`Take ${k === 1 ? 'one bag' : k + ' bags'} (${k === 1 ? '' : k}x) off both sides: <b>${eqText(st)}</b>.`, st]); }
  if (st.L.u > 0) { const k = st.L.u; st = clone(st); st.L.u = 0; st.R.u -= k; out.push([`Take ${k} cube${k === 1 ? '' : 's'} off both sides: <b>${eqText(st)}</b>.`, st]); }
  if (st.L.x > 1) { const k = st.L.x; st = clone(st); st.L.x = 1; st.R.u = st.R.u / k; out.push([`Split both sides into ${k} equal groups (÷ ${k}): <b>${eqText(st)}</b>.`, st]); }
  out.push([`One bag balances ${st.R.u} cube${st.R.u === 1 ? '' : 's'}, so <b>x = ${st.R.u}</b>. Check: put ${st.R.u} in for x in ${eqText(st0)}: both sides are ${weight(st0.L, st0.xv)}.`, st]);
  return out;
}

function pile(g, cx, baseY, side, xv, showX) {
  // bags in rows of 4, cubes in rows of 8, stacked up from the pan
  let y = baseY;
  const bags = side.x, cubes = side.u;
  const cr = Math.ceil(cubes / PER);
  for (let r = 0; r < cr; r++) {
    const n = Math.min(PER, cubes - r * PER);
    for (let i = 0; i < n; i++) {
      const x = cx - (n * (UC + 3)) / 2 + i * (UC + 3);
      H.rect(x, y - UC, UC, UC, { rx: 4, fill: '#60a5fa', stroke: '#1e3a8a', 'stroke-width': 2 }, g);
    }
    y -= UC + 3;
  }
  const br = Math.ceil(bags / BPER);
  for (let r = 0; r < br; r++) {
    const n = Math.min(BPER, bags - r * BPER);
    for (let i = 0; i < n; i++) {
      const x = cx - (n * (BX + 6)) / 2 + i * (BX + 6) + 3;
      H.path(`M${x + 8},${y - BX + 10} Q${x + BX / 2},${y - BX - 6} ${x + BX - 8},${y - BX + 10} L${x + BX},${y - 6} Q${x + BX / 2},${y + 4} ${x},${y - 6} Z`, { fill: '#d97706', stroke: '#78350f', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, g);
      H.path(`M${x + 16},${y - BX + 10} Q${x + BX / 2},${y - BX + 18} ${x + BX - 16},${y - BX + 10}`, { stroke: '#78350f', 'stroke-width': 3 }, g);
      H.txt(x + BX / 2, y - 16, showX ? String(xv) : 'x', { 'font-size': showX ? 24 : 30, 'font-weight': 700, fill: '#fff', 'font-style': showX ? 'normal' : 'italic' }, g);
    }
    y -= BX + 6;
  }
}
function scale(g, st, c, showX, label) {
  const wl = weight(st.L, st.xv), wr = weight(st.R, st.xv);
  const ang = Math.max(-10, Math.min(10, (wr - wl) * 1.5)) * Math.PI / 180;     // right heavier: right end goes down
  const ex = ARM * Math.cos(ang), ey = ARM * Math.sin(ang);
  // stand under the beam
  H.path(`M-80,220 L80,220 L18,0 L-18,0 Z`, { fill: '#64748b', stroke: '#334155', 'stroke-width': 3 }, g);
  H.rect(-130, 220, 260, 20, { rx: 6, fill: '#475569' }, g);
  // beam
  H.line(-ex, -ey, ex, ey, { stroke: '#334155', 'stroke-width': 14, 'stroke-linecap': 'round' }, g);
  H.circ(0, 0, 14, { fill: '#f8fafc', stroke: '#334155', 'stroke-width': 4 }, g);
  // pans sit on short posts at the beam ends (no strings to get in the way of the stacks)
  [[-ex, -ey, st.L], [ex, ey, st.R]].forEach(([x, y, side]) => {
    const py = y - 46;
    H.line(x, y, x, py, { stroke: '#334155', 'stroke-width': 8 }, g);
    H.path(`M${x - PAN},${py} Q${x},${py + 34} ${x + PAN},${py} Z`, { fill: '#cbd5e1', stroke: '#334155', 'stroke-width': 3 }, g);
    pile(g, x, py - 2, side, st.xv, showX);
  });
  const top = Math.min(...[st.L, st.R].map(sd => -46 - 12 - Math.ceil(sd.u / PER) * (UC + 3) - Math.ceil(sd.x / BPER) * (BX + 6)));
  if (label) H.txt(0, Math.min(-150, top - 40), label, { 'font-size': 44, 'font-weight': 700, fill: '#14232f' }, g);
  if (Math.abs(wl - wr) > 0) H.txt(0, 285, wl > wr ? 'Left side is heavier' : 'Right side is heavier', { 'font-size': 30, 'font-weight': 700, fill: '#b91c1c' }, g);
  else H.txt(0, 285, 'Balanced: both sides are equal', { 'font-size': 28, fill: '#15803d', 'font-weight': 700 }, g);
}
function sizes(c) { ARM = c.narrow ? 250 : 330; PER = c.narrow ? 6 : 8; BPER = c.narrow ? 3 : 4; PAN = c.narrow ? 120 : 150; }
function draw(g, it, c) {
  sizes(c);
  const teach = c.mode === 'teach';
  if (teach) {
    const ok = weight(it.L, it.xv) === weight(it.R, it.xv) && it.L.x !== it.R.x;
    const st = c.step && ok ? solve(it)[c.step - 1][1] : it;
    const lbl = weight(st.L, st.xv) === weight(st.R, st.xv) ? eqText(st) : eqText(st).replace(' = ', ' ≠ ');   // an unbalanced scale is not an equation
    scale(g, st, c, it.showX, c.labels || c.step ? lbl : '');
    return;
  }
  if (c.revealed) { const fin = solve(it).slice(-1)[0][1]; scale(g, fin, c, true, `${eqText(it)}  →  x = ${it.xv}`); return; }
  scale(g, it, c, false, eqText(it));
}
function box(it, c) {      // fit the tallest stack and the equation above it
  sizes(c);
  const tall = sd => 46 + 12 + Math.ceil(sd.u / PER) * (UC + 3) + Math.ceil(sd.x / BPER) * (BX + 6);
  const sts = [it].concat(c.mode === 'teach' ? [] : c.revealed ? [solve(it).slice(-1)[0][1]] : []);
  const top = Math.max(150, ...sts.map(st => Math.max(tall(st.L), tall(st.R)) + 40)) + 50;
  const half = ARM + PAN + (c.narrow ? 12 : 40);
  return [-half, -top - 10, 2 * half, top + 320];
}
function controls(it, c) {
  if (c.mode === 'test') return [];
  const add = (side, k, d) => m => { const s = m[side]; s[k] = Math.max(0, Math.min(k === 'x' ? 8 : 24, s[k] + d)); };
  const canDiv = it.L.u === 0 && it.R.x === 0 && it.L.x > 1 && it.R.u % it.L.x === 0;
  return [
    { sep: 'Left' }, { label: '+ x', act: add('L', 'x', 1) }, { label: '− x', act: add('L', 'x', -1) }, { label: '+ 1', act: add('L', 'u', 1) }, { label: '− 1', act: add('L', 'u', -1) },
    { sep: 'Right' }, { label: '+ x', act: add('R', 'x', 1) }, { label: '− x', act: add('R', 'x', -1) }, { label: '+ 1', act: add('R', 'u', 1) }, { label: '− 1', act: add('R', 'u', -1) },
    { sep: 'Both sides' },
    { label: '− 1 from both', short: '−1 both', disabled: !it.L.u || !it.R.u, act: m => { m.L.u--; m.R.u--; } },
    { label: '− x from both', short: '−x both', disabled: !it.L.x || !it.R.x, act: m => { m.L.x--; m.R.x--; } },
    { label: canDiv ? `÷ ${it.L.x} both` : '÷ both', disabled: !canDiv, title: 'Split both sides into equal groups (only when one side is all bags and the other all cubes)', act: m => { m.R.u /= m.L.x; m.L.x = 1; } },
    { sep: 'x is' }, { label: '−', act: m => { m.xv = Math.max(1, m.xv - 1); } }, { label: '+', act: m => { m.xv = Math.min(12, m.xv + 1); } },
    { label: it.showX ? 'Hide x' : 'Show x', pressed: it.showX, act: m => { m.showX = !m.showX; } },
  ];
}
function teachInfo(it, c) {
  const wl = weight(it.L, it.xv), wr = weight(it.R, it.xv);
  const state = wl === wr ? 'balanced' : 'not balanced';
  if (!c.labels) return `Labels are off. The scale is ${state}. Ask the class: <b>what equation does it show, and what is x?</b>`;
  return `<span class="big">${wl === wr ? eqText(it) : eqText(it).replace(' = ', ' ≠ ')}</span> · ${state}${it.showX ? ` · x = ${it.xv}` : ' · x is hidden (Show x)'} · <small>Do the same to both sides to keep it balanced.</small>`;
}
function steps(it) { return weight(it.L, it.xv) === weight(it.R, it.xv) && (it.L.x || it.R.x) && it.L.x !== it.R.x ? solve(it).map(s => s[0]) : ['Make the scale balance first (use Show x to see what x is), with bags on one side more than the other.']; }
function parse(raw) {
  const s = raw.replace(/^x\s*=\s*/i, '');
  if (!/^-?\d+$/.test(s)) return { err: 'Type the value of x as a whole number.' };
  return { key: Number(s) };
}
function hint(a, w, it) {
  a = Number(a);
  const lw = it.L.x * a + it.L.u, rw = it.R.x * a + it.R.u;
  const bagSide = it.L.x >= it.R.x ? it.L : it.R;
  const next = it.L.x && it.R.x ? 'First take the same number of bags off both sides.' : bagSide.u ? 'Take the same number of cubes off both sides first.' : 'Split both sides into equal groups, one for each bag.';
  return `Check it: with x = ${a} the sides would be ${lw} and ${rw}, not equal. ` + next;
}
function breakdown(it) { return solve(it).map((s, i) => `${i + 1}. ${s[0]}`).join('<br>'); }
MathLab.start({
  levels: LEVELS, makeItem, makeTeach, draw, box, controls, teachInfo, steps, parse, hint, breakdown,
  format: it => 'x = ' + it.key, inputmode: 'numeric', placeholder: () => 'x =',
  keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '⌫'],
  wrong: it => String(it.key === 7 ? 8 : 7), controlsLabel: '',
});
})();
