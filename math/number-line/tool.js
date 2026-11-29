// ==========================================================
//  MATH LAB - NUMBER LINE JUMPS - V1
//  A number line with a start dot and jumps drawn as arcs.
//  Right = add (or a positive number), left = subtract.
//  Teach: pick a range, tap a number to set the start, add jumps
//         (±1, ±2, ±5, ±10), undo, step through the jumps one at a time.
//  Test levels:
//   1 Jumps to 20 (add and subtract)
//   2 Add and subtract to 100 (jumps of tens and ones)
//   3 What number is at the arrow? (count by 2s, 5s, 10s, 25s, 100s)
//   4 Integers: add (−10 to 10)
//   5 Integers: subtract (−15 to 15)
// ==========================================================
(function () {
const { H } = MathLab;
let W = 1000;    // line length: shorter on phones so the numbers stay big
const LEVELS = [
  { name: 'Level 1 · Jumps to 20' },
  { name: 'Level 2 · Add and subtract to 100' },
  { name: 'Level 3 · What number is at the arrow?' },
  { name: 'Level 4 · Integers: add' },
  { name: 'Level 5 · Integers: subtract' },
];
const RANGES = [
  { min: 0, max: 20, tick: 1, lab: 1, name: '0 to 20' },
  { min: 0, max: 100, tick: 1, lab: 10, name: '0 to 100' },
  { min: -10, max: 10, tick: 1, lab: 1, name: '−10 to 10' },
  { min: -20, max: 20, tick: 1, lab: 5, name: '−20 to 20' },
];
const sum = it => it.start + it.jumps.reduce((a, b) => a + b, 0);
const S = H.sgn;
const br = n => n < 0 ? `(${S(n)})` : String(n);
// split a jump into tens then ones (for "open number line" adding)
const split = n => { const s = Math.sign(n), a = Math.abs(n), out = []; for (let i = 0; i < Math.floor(a / 10); i++) out.push(10 * s); if (a % 10) out.push((a % 10) * s); return out; };

function makeItem(level) {
  if (level === 1) {
    const add = Math.random() < .6, j = H.ri(2, 9);
    const st = add ? H.ri(0, 20 - j) : H.ri(j, 20);
    const it = { ...RANGES[0], start: st, jumps: [add ? j : -j], hideEnd: true };
    it.key = sum(it); it.ask = `Start at <b>${st}</b>. Jump <b>${j}</b> to the <b>${add ? 'right' : 'left'}</b> (${add ? 'add' : 'take away'} ${j}). Where do you land?`; return it;
  }
  if (level === 2) {
    const add = Math.random() < .6, j = H.ri(12, 48);
    const st = add ? H.ri(10, 100 - j) : H.ri(j + 2, 98);
    const it = { ...RANGES[1], start: st, jumps: split(add ? j : -j), hideEnd: true, eq: `${st} ${add ? '+' : '−'} ${j}` };
    it.key = sum(it); it.ask = `Use the number line: <b>${it.eq} = ?</b> <small>Jump by tens, then ones.</small>`; return it;
  }
  if (level === 3) {
    const sc = H.pick([{ t: 2, lab: 10, n: 10 }, { t: 5, lab: 25, n: 10 }, { t: 10, lab: 50, n: 10 }, { t: 25, lab: 100, n: 8 }, { t: 100, lab: 200, n: 5 }, { t: 5, lab: 10, n: 10 }]);
    const base = sc.t === 100 ? 0 : sc.t >= 25 ? H.pick([0, sc.lab]) : H.pick([0, 0, sc.lab, 2 * sc.lab]);
    const min = base, max = base + sc.t * sc.n * 2;
    let v; do { v = min + sc.t * H.ri(1, sc.n * 2 - 1); } while ((v - min) % sc.lab === 0);
    return { min, max, tick: sc.t, lab: sc.lab, start: null, jumps: [], arrow: v, key: v, ask: `What number is at the arrow? <small>Work out what each small line counts by.</small>` };
  }
  if (level === 4) {
    let a, b; do { a = H.ri(-9, 9); b = H.ri(-9, 9); } while (!b || Math.abs(a + b) > 10 || (a >= 0 && b >= 0));
    const it = { ...RANGES[2], start: a, jumps: [b], hideEnd: true, eq: `${S(a)} + ${br(b)}` };
    it.key = sum(it); it.ask = `<b>${it.eq} = ?</b> <small>Start at ${S(a)}. Adding a positive jumps right; adding a negative jumps left.</small>`; return it;
  }
  let a, b; do { a = H.ri(-9, 9); b = H.ri(-9, 9); } while (!b || Math.abs(a - b) > 15 || (a >= 0 && b > 0 && a > b));
  const it = { min: -15, max: 15, tick: 1, lab: 5, start: a, jumps: [-b], hideEnd: true, sub: b, eq: `${S(a)} − ${br(b)}` };
  it.key = sum(it); it.ask = `<b>${it.eq} = ?</b> <small>Subtracting a positive jumps left; subtracting a negative jumps right.</small>`; return it;
}
function makeTeach(level) {
  const it = makeItem(level);
  if (it.arrow !== undefined) { it.start = it.min + it.tick * 2; it.jumps = [it.tick * 3]; }
  it.hideEnd = false; it.teach = true; return it;
}
const px = (it, v) => (v - it.min) / (it.max - it.min) * W;
const fmtN = v => S(v);

// labels near either end of the line are anchored inwards so they are never cut off
const edge = x => x < 70 ? { 'text-anchor': 'start', x: x - 12 } : x > W - 70 ? { 'text-anchor': 'end', x: x + 12 } : {};
const arcH = (d, i) => Math.max(36, Math.min(160, d * .45)) + (i % 2) * 18;
function topNeeded(it, c) {      // how much room above the line: the tallest arc drawn (or the arrow)
  let top = it.arrow !== undefined ? 110 : 60, p = it.start;
  const showJ = c.mode === 'teach' ? (c.step ? Math.min(c.step, it.jumps.length) : it.jumps.length) : (c.revealed ? it.jumps.length : 0);
  if (p !== null && p !== undefined) it.jumps.slice(0, showJ).forEach((j, i) => { top = Math.max(top, arcH(Math.abs(px(it, p + j) - px(it, p)), i) + 52); p += j; });
  return top;
}
function arc(g, it, a, b, i, colour, label) {
  const x1 = px(it, a), x2 = px(it, b), d = Math.abs(x2 - x1), h = arcH(d, i);
  const mx = (x1 + x2) / 2;
  H.path(`M${x1},-6 Q${mx},${-h * 2} ${x2},-6`, { stroke: colour, 'stroke-width': 4 }, g);
  const dir = Math.sign(x2 - x1);
  H.path(`M${x2},-6 l${-dir * 14},-12 M${x2},-6 l${-dir * 2},-18`, { stroke: colour, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  if (label) H.txt(mx, -h - 12, label, { 'font-size': 26, 'font-weight': 700, fill: colour, stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke' }, g);
}
function draw(g, it, c) {
  W = c.narrow ? 480 : 1000;
  const teach = c.mode === 'teach', labOK = teach ? c.labelsOn : true;
  // the line and ticks
  H.line(-30, 0, W + 30, 0, { 'stroke-width': 4 }, g);
  H.path(`M${W + 34},0 l-16,-10 v20 Z M-34,0 l16,-10 v20 Z`, { fill: '#14232f', stroke: 'none' }, g);
  const nT = Math.round((it.max - it.min) / it.tick), fs = c.narrow ? 24 : 26;
  for (let k = 0; k <= nT; k++) {
    const v = it.min + k * it.tick, x = px(it, v), big = v % it.lab === 0, zero = v === 0;
    H.line(x, big ? -18 : -10, x, big ? 18 : 10, { 'stroke-width': big ? 3 : 2 }, g);
    const every = W / nT * it.lab < 30 ? 2 * it.lab : it.lab;    // phones: number every other big line if they would crowd
    if (big && ((labOK && (v - it.min) % every === 0) || v === it.min || v === it.max || zero)) H.txt(x, 52, fmtN(v), { 'font-size': fs, 'font-weight': zero ? 700 : 400, fill: zero ? '#14232f' : '#33475b' }, g);
  }
  if (teach) { const hit = H.rect(-20, -60, W + 40, 170, { fill: 'transparent' }, g);
    H.click(hit, e => { const p = c.api.toWorld(e), k = Math.max(0, Math.min(nT, Math.round(p.x / W * nT))); it.start = it.min + k * it.tick; it.jumps = []; c.redraw(); }); }
  // jumps
  if (it.start !== null && it.start !== undefined) {
    let p = it.start;
    const showJ = teach ? (c.step ? Math.min(c.step, it.jumps.length) : it.jumps.length) : (c.revealed ? it.jumps.length : (it.level1Hint ? it.jumps.length : 0));
    it.jumps.forEach((j, i) => {
      if (i >= showJ) return;
      const q = p + j, colour = j > 0 ? '#0f766e' : '#c2410c';
      arc(g, it, p, q, i, colour, (j > 0 ? '+' : '−') + Math.abs(j));
      p = q;
    });
    H.circ(px(it, it.start), 0, 13, { fill: '#2563eb', stroke: '#fff', 'stroke-width': 3 }, g);
    H.txt(px(it, it.start), 96, 'start', Object.assign({ 'font-size': 20, fill: '#2563eb', 'font-weight': 700 }, edge(px(it, it.start))), g);
    if (showJ === it.jumps.length && it.jumps.length && (teach ? c.labels || c.step : c.revealed)) {
      const e = sum(it);
      H.circ(px(it, e), 0, 13, { fill: '#f59e0b', stroke: '#fff', 'stroke-width': 3 }, g);
      H.txt(px(it, e), 122, 'land on ' + fmtN(e), Object.assign({ 'font-size': 22, fill: '#b45309', 'font-weight': 700 }, edge(px(it, e))), g);
    }
  }
  if (it.arrow !== undefined && !teach) {
    const x = px(it, it.arrow);
    H.path(`M${x},-22 l-16,-34 h32 Z`, { fill: '#dc2626', stroke: '#7f1d1d', 'stroke-width': 2 }, g);
    H.txt(x, -66, c.revealed ? fmtN(it.arrow) : '?', { 'font-size': 32, 'font-weight': 700, fill: '#dc2626' }, g);
  }
}
function box(it, c) { W = c.narrow ? 480 : 1000; const top = Math.max(c.narrow ? 120 : 150, topNeeded(it, c)); return c.narrow ? [-40, -top, W + 80, top + 140] : [-50, -top, W + 100, top + 150]; }
function controls(it, c) {
  if (c.mode === 'test') return [];
  const list = [{ sep: 'Jump' }];
  const t = it.tick;   // jumps are whole small spaces, so they always land on a line
  [1, 2, 5, 10].forEach(k => { const n = k * t; list.push({ label: '+' + n, act: m => { if (m.start === null || m.start === undefined) m.start = Math.max(m.min, 0); if (sum(m) + n <= m.max) m.jumps.push(n); } }); });
  [1, 2, 5, 10].forEach(k => { const n = k * t; list.push({ label: '−' + n, act: m => { if (m.start === null || m.start === undefined) m.start = Math.max(m.min, 0); if (sum(m) - n >= m.min) m.jumps.push(-n); } }); });
  list.push({ label: 'Undo', disabled: !it.jumps.length, act: m => { m.jumps.pop(); } });
  list.push({ label: 'Clear jumps', short: 'Clear', act: m => { m.jumps = []; } });
  list.push({ sep: 'Line' });
  RANGES.forEach(r => list.push({ label: r.name, pressed: it.min === r.min && it.max === r.max && it.tick === r.tick, act: m => { Object.assign(m, r); m.start = Math.max(r.min, 0); m.jumps = []; delete m.arrow; } }));
  return list;
}
function equation(it) {
  if (it.start === null || it.start === undefined) return '';
  return fmtN(it.start) + it.jumps.map(j => (j > 0 ? ' + ' : ' − ') + Math.abs(j)).join('') + (it.jumps.length ? ' = ' + fmtN(sum(it)) : '');
}
function teachInfo(it, c) {
  const tip = ' · <small>Tap a number to start there; use the jump buttons.</small>';
  if (!c.labels) return 'Labels are off: only the ends and 0 are numbered. Ask the class where each jump lands.' + tip;
  return `<span class="big">${equation(it) || 'Tap a number to start.'}</span>` + tip;
}
function steps(it) {
  if (it.start === null || it.start === undefined) return [];
  let p = it.start;
  return it.jumps.map(j => { const q = p + j, s = `From ${fmtN(p)}, jump ${Math.abs(j)} to the ${j > 0 ? 'right' : 'left'}: land on <b>${fmtN(q)}</b>.`; p = q; return s; });
}
function parse(raw) {
  const s = raw.replace(/[, ](?=\d{3}\b)/g, '').replace(/^\+/, '');
  if (!/^-?\d+$/.test(s)) return { err: 'Type a whole number using digits (put a minus sign in front of a negative number).' };
  return { key: Number(s) };
}
function hint(a, w, it) {
  a = Number(a); w = Number(w);
  if (it.arrow !== undefined) return `Find what one small space is worth: the gap between two numbers ÷ the number of spaces. Then count the jumps from the nearest number.`;
  if (it.sub !== undefined) {
    if (a === it.start + it.sub) return 'Check the direction. Subtracting a positive jumps left; subtracting a negative jumps right.';
    return it.sub > 0 ? `Subtracting a positive jumps left: start at ${fmtN(it.start)} and jump ${it.sub} to the left.` : `Subtracting a negative is the same as adding the positive: start at ${fmtN(it.start)} and jump ${-it.sub} to the right.`;
  }
  if (it.min < 0) return a === it.start - it.jumps[0] ? 'Check the direction. A negative number jumps to the left.' : `Start at ${fmtN(it.start)} and count the jumps one at a time.`;
  if (Math.abs(a - w) >= 10) return 'Check the tens: jump by 10s first, then by 1s.';
  return a - w === 1 || w - a === 1 ? 'Count the jumps, not the lines: don\'t count the number you start on.' : 'Count the jumps again, one at a time.';
}
function breakdown(it) {
  if (it.arrow !== undefined) {
    const below = Math.floor((it.arrow - it.min) / it.lab) * it.lab + it.min, n = (it.arrow - below) / it.tick;
    return `Each small space is worth <b>${it.tick}</b> (${it.lab} ÷ ${it.lab / it.tick} spaces). The arrow is <span class="v">${n} small space${n === 1 ? '' : 's'}</span> (jumps of ${it.tick}) past <span class="m">${fmtN(below)}</span>: ${fmtN(below)} + ${n} × ${it.tick} = <b>${fmtN(it.arrow)}</b>.`;
  }
  if (it.sub !== undefined) return `${it.eq}: subtracting ${fmtN(it.sub)} is the same as adding ${fmtN(-it.sub)}, so start at ${fmtN(it.start)} and jump ${Math.abs(it.sub)} to the <b>${it.sub > 0 ? 'left' : 'right'}</b>. You land on <b>${fmtN(it.key)}</b>.`;
  if (it.min < 0 && it.eq) { const b = it.jumps[0]; return `${it.eq}: start at <span class="m">${fmtN(it.start)}</span>. Adding ${b < 0 ? `a negative (${fmtN(b)}) jumps ${-b} to the <b>left</b>` : `a positive (${b}) jumps ${b} to the <b>right</b>`}. You land on <b>${fmtN(it.key)}</b>, so ${it.eq} = ${fmtN(it.key)}.`; }
  return `Start at <span class="m">${fmtN(it.start)}</span>, then ${it.jumps.map(j => (j > 0 ? '+' : '−') + Math.abs(j)).join(', ')}: ${equation(it).replace(/= [^=]*$/, '')}= <b>${fmtN(it.key)}</b>.`;
}
MathLab.start({
  levels: LEVELS, makeItem, makeTeach, draw, box, controls, teachInfo, steps, parse, hint, breakdown,
  format: it => fmtN(it.key), inputmode: 'text', placeholder: () => 'Number',
  keys: lv => lv >= 4 ? ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '−', '⌫'] : ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '⌫'],
  answer: it => String(it.key), wrong: it => String(it.key === 7 ? 8 : 7),
  controlsLabel: '',
});
})();
