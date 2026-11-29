// ==========================================================
//  MATH LAB - ANGLES AND PROTRACTOR - V1
//  An angle with its vertex on the protractor's centre and one arm
//  on the 0 line. The other arm is drawn long, right across the
//  protractor's edge, so the graduations meet the arm being read.
//  The protractor has two rows of numbers: the inner row counts from
//  0 on the right, the outer row counts from 0 on the left. Read the
//  row that starts at 0 on the arm the angle starts from.
//  Teach: drag the arm (or use the turn buttons), show or hide the
//         protractor, start from the left or right, full circle.
//  Test levels:
//   1 Name the angle (acute, right, obtuse, straight, reflex)
//   2 Read the protractor (to 10°)
//   3 Read the protractor (to 1°, start on either side)
//   4 Make an angle (turn the arm)
//   5 Angles to 360°: reflex angles in standard position (full circle)
// ==========================================================
(function () {
const { H } = MathLab;
const R = 300, RAD = Math.PI / 180;
const LEVELS = [
  { name: 'Level 1 · Name the angle' },
  { name: 'Level 2 · Read the protractor (to 10°)' },
  { name: 'Level 3 · Read the protractor (to 1°)' },
  { name: 'Level 4 · Make an angle' },
  { name: 'Level 5 · Angles to 360° (standard position)' },
];
const KINDS = ['acute', 'right', 'obtuse', 'straight', 'reflex'];
const kindOf = a => a < 90 ? 'acute' : a === 90 ? 'right' : a < 180 ? 'obtuse' : a === 180 ? 'straight' : 'reflex';
// screen point for a direction (degrees counter-clockwise from the right), y up
const P = (deg, r) => [r * Math.cos(deg * RAD), -r * Math.sin(deg * RAD)];
// it.arm: direction of the moving arm; it.base: 'right' (0°) or 'left' (180°); measure = the angle between the arms
const measure = it => it.full ? ((it.arm % 360) + 360) % 360 : it.base === 'right' ? it.arm : 180 - it.arm;

function makeItem(level) {
  if (level === 1) {
    const k = H.pick(KINDS);
    const a = k === 'acute' ? 5 * H.ri(2, 16) : k === 'right' ? 90 : k === 'obtuse' ? 5 * H.ri(20, 34) : k === 'straight' ? 180 : 5 * H.ri(40, 68);
    const base = H.pick(['right', 'left']);
    return { base, full: a > 180, arm: a > 180 ? a : base === 'right' ? a : 180 - a, proto: false, key: k, ask: 'What kind of angle is this?' };
  }
  if (level === 2) { const a = 10 * H.ri(1, 17); return { base: 'right', arm: a, proto: true, key: a, ask: 'How big is the angle? <small>Read the protractor where the arm crosses the edge.</small>' }; }
  if (level === 3) { let a; do { a = H.ri(3, 177); } while (a % 10 === 0); const base = H.pick(['right', 'left']); return { base, arm: base === 'right' ? a : 180 - a, proto: true, key: a, ask: 'How big is the angle, to the nearest degree? <small>Use the row of numbers that starts at 0 on the starting arm.</small>' }; }
  if (level === 4) { let a; do { a = 5 * H.ri(2, 34); } while (a === 90); const base = H.pick(['right', 'left']); return { base, arm: base === 'right' ? 0 : 180, proto: true, make: true, target: a, key: a, ask: `Make an angle of <b>${a}°</b>: drag the arm (or use the turn buttons), then press Check.` }; }
  let a; do { a = 5 * H.ri(1, 71); } while (a % 90 === 0);
  return { base: 'right', full: true, arm: a, proto: true, key: a, ask: 'The angle starts on the positive x-axis and turns counter-clockwise. How big is it? <small>0° to 360°.</small>' };
}
function makeTeach(level) {
  const it = makeItem(level);
  if (it.make) it.arm = it.base === 'right' ? it.target : 180 - it.target;
  it.proto = level >= 2; it.teach = true; return it;
}

function protractor(g, it, c) {           // the plastic and its graduations
  const full = it.full;
  if (full) H.circ(0, 0, R, { fill: '#bfe3f2', 'fill-opacity': .45, stroke: '#0e7490', 'stroke-width': 3 }, g);
  else H.path(`M${-R},0 A${R},${R} 0 0,1 ${R},0 Z`, { fill: '#bfe3f2', 'fill-opacity': .45, stroke: '#0e7490', 'stroke-width': 3 }, g);
  const ri = R - 110;
  if (full) H.circ(0, 0, ri, { fill: 'none', stroke: '#0e7490', 'stroke-width': 1.5, opacity: .6 }, g);
  else H.path(`M${-ri},0 A${ri},${ri} 0 0,1 ${ri},0`, { stroke: '#0e7490', 'stroke-width': 1.5, opacity: .6 }, g);
  const top = full ? 359 : 180;
  // graduations on the edge: 1° short, 5° medium, 10° long
  for (let d = 0; d <= top; d++) {
    const L = d % 10 === 0 ? 26 : d % 5 === 0 ? 17 : 10;
    const [x1, y1] = P(d, R), [x2, y2] = P(d, R - L);
    H.line(x1, y1, x2, y2, { stroke: '#0b3b4a', 'stroke-width': d % 10 === 0 ? 2.4 : 1.4 }, g);
  }
  if (!full) H.line(-R, 0, R, 0, { stroke: '#0b3b4a', 'stroke-width': 2 }, g);       // the 0 line
  H.line(-12, 0, 12, 0, { stroke: '#0b3b4a', 'stroke-width': 3 }, g); H.line(0, -12, 0, 12, { stroke: '#0b3b4a', 'stroke-width': 3 }, g);   // centre mark
}
function numbers(g, it, c, hlRow) {       // drawn on top of the arms, with a white edge, so the arm never hides a number
  const full = it.full, top = full ? 359 : 180, fs = c.narrow ? 22 : 19;
  const halo = { stroke: '#ffffff', 'stroke-width': 4, 'paint-order': 'stroke', 'stroke-linejoin': 'round' };
  for (let d = 0; d <= top; d += 10) {
    if (full) { if (d % 30) continue; const [x, y] = P(d === 0 ? 7 : d, R - 48); H.txt(x, y + 7, d + '°', Object.assign({ 'font-size': 22, 'font-weight': 700, fill: '#0b3b4a' }, halo), g); continue; }
    const outer = { 'font-size': fs, 'font-weight': 700, fill: hlRow === 'outer' ? '#c2410c' : '#0b3b4a' }, inner = { 'font-size': fs - 2, fill: hlRow === 'inner' ? '#c2410c' : '#1f6f8b', 'font-weight': hlRow === 'inner' ? 700 : 400 };
    if (d === 0 || d === 180) {          // the ends: upright, just above the 0 line, so they don't run into the 10 / 170 labels
      const sg = d === 0 ? 1 : -1;
      H.txt(sg * (R - 44), -10, String(180 - d), Object.assign(outer, halo), g);
      H.txt(sg * (R - 80), -10, String(d), Object.assign(inner, halo), g);
      continue;
    }
    const [xi, yi] = P(d, R - 72), [xo, yo] = P(d, R - 44), rot = 90 - d;
    H.txt(xo, yo + 7, String(180 - d), Object.assign(outer, halo, { transform: `rotate(${rot} ${xo} ${yo})` }), g);
    H.txt(xi, yi + 7, String(d), Object.assign(inner, halo, { transform: `rotate(${rot} ${xi} ${yi})` }), g);
  }
}
// phones: a round magnifier (×3) under the protractor, centred where the arm crosses the edge
function magnifier(g, it, c) {
  const k = 3, rr = 125, mx = 0, my = 205, [px, py] = P(it.arm, R - 14);
  const defs = H.el('defs', {}, g), cp = H.el('clipPath', { id: 'angMag' }, defs); H.circ(mx, my, rr, {}, cp);
  H.circ(mx, my, rr + 4, { fill: '#ffffff', stroke: '#0e7490', 'stroke-width': 4 }, g);
  const clip = H.el('g', { 'clip-path': 'url(#angMag)' }, g);
  H.el('use', { href: '#angScene', transform: `translate(${mx} ${my}) scale(${k}) translate(${-px} ${-py})` }, clip);
  H.txt(mx + rr - 10, my - rr + 8, '×3', { 'font-size': 24, 'font-weight': 700, fill: '#0e7490', 'text-anchor': 'start' }, g);
}
function draw(g, it, c) {
  const teach = c.mode === 'teach', show = teach ? c.labels : c.revealed;
  const m = measure(it);
  const step = teach ? c.step : 0;
  if (it.full && it.proto) { H.line(-R - 60, 0, R + 60, 0, { stroke: '#94a3b8', 'stroke-width': 2 }, g); H.line(0, -R - 60, 0, R + 60, { stroke: '#94a3b8', 'stroke-width': 2 }, g); }
  const row = it.full ? null : (show || step >= 3) ? (it.base === 'right' ? 'inner' : 'outer') : null;
  const outer = g; g = H.el('g', { id: 'angScene' }, outer);       // everything except the magnifier
  if (it.proto) protractor(g, it, c);
  // angle arc
  const startDeg = it.full ? 0 : it.base === 'right' ? 0 : 180;
  const sweep = it.full ? m : m;
  const ar = 70, [sx, sy] = P(startDeg, ar), dir = it.full || it.base === 'right' ? 1 : -1, endDeg = startDeg + dir * sweep, [ex, ey] = P(endDeg, ar);
  if (sweep > 0) H.path(`M${sx},${sy} A${ar},${ar} 0 ${sweep > 180 ? 1 : 0},${dir > 0 ? 0 : 1} ${ex},${ey}`, { stroke: '#c2410c', 'stroke-width': 5 }, g);
  if (m === 90 && !it.full) { const k = 34, [ax, ay] = P(startDeg, k), [bx, by] = P(startDeg + dir * 90, k), [cx2, cy2] = [ax + bx, ay + by]; H.path(`M${ax},${ay} L${cx2},${cy2} L${bx},${by}`, { stroke: '#c2410c', 'stroke-width': 4 }, g); }
  // arms: drawn long so they run right across the protractor's graduations
  const armLen = it.proto ? R + 70 : R;
  const [bx2, by2] = P(startDeg, armLen), [ax2, ay2] = P(it.arm, armLen);
  H.line(0, 0, bx2, by2, { stroke: '#14232f', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  H.line(0, 0, ax2, ay2, { stroke: '#1d4ed8', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  H.circ(ax2, ay2, 14, { fill: '#1d4ed8', stroke: '#fff', 'stroke-width': 3 }, g);       // the handle at the end of the arm
  H.circ(0, 0, 7, { fill: '#14232f' }, g);
  if (it.proto) numbers(g, it, c, row);
  // where the arm crosses the scale (after answering)
  if ((show || step >= 4) && it.proto && !it.full) {
    const [tx, ty] = P(it.arm, R + 4), [tx2, ty2] = P(it.arm, R - 30);
    H.line(tx, ty, tx2, ty2, { stroke: '#c2410c', 'stroke-width': 6 }, g);
  }
  if (show || step >= 4) {
    const lab = c.mode === 'test' && c.revealed && it.key && typeof it.key === 'string' ? `${m}° · ${it.key}` : `${m}°` + (teach ? ` · ${kindOf(m)}` : '');
    const mid = startDeg + dir * sweep / 2, [lx, ly] = P(mid, it.proto && !it.full ? 130 : 120);
    H.txt(lx, ly + 10, lab, { 'font-size': 32, 'font-weight': 700, fill: '#c2410c', stroke: '#fff', 'stroke-width': 6, 'paint-order': 'stroke' }, g);
  }
  g = outer;
  if (it.proto && !it.full && c.narrow) magnifier(g, it, c);
  // drag the arm (teach, or a Make question)
  if (teach || (it.make && it.state === 'todo')) {
    const hit = H.rect(-R - 80, -R - 80, 2 * R + 160, it.full ? 2 * R + 160 : R + 120, { fill: 'transparent', style: 'cursor:grab;touch-action:none' }, g);
    let drag = false;
    const setFrom = e => { const p = c.api.toWorld(e); let d = Math.round(Math.atan2(-p.y, p.x) / RAD); if (d < 0) d += 360;
      if (!it.full) { if (d > 270) d = 0; else if (d > 180) d = 180; }
      it.arm = d; c.redraw(); };
    hit.addEventListener('pointerdown', e => { drag = true; hit.setPointerCapture(e.pointerId); setFrom(e); });
    hit.addEventListener('pointermove', e => { if (drag) { const p = c.api.toWorld(e); let d = Math.round(Math.atan2(-p.y, p.x) / RAD); if (d < 0) d += 360; if (!it.full) { if (d > 270) d = 0; else if (d > 180) d = 180; } if (d !== it.arm) { it.arm = d; c.redraw(); } } });
    hit.addEventListener('pointerup', () => { drag = false; });
  }
}
function box(it, c) { return it.full ? [-R - 90, -R - 90, 2 * R + 180, 2 * R + 180] : [-R - 80, -R - 90, 2 * R + 160, R + 150 + (it.proto && c.narrow ? 280 : 0)]; }
function controls(it, c) {
  const turn = d => m => { m.arm = m.full ? (m.arm + d + 360) % 360 : Math.max(0, Math.min(180, m.arm + d)); };
  const T = [{ sep: 'Turn' }, { label: '↺ 10°', act: turn(10) }, { label: '↺ 1°', act: turn(1) }, { label: '↻ 1°', act: turn(-1) }, { label: '↻ 10°', act: turn(-10) }];
  if (c.mode === 'test') return it.make ? T : [];
  return T.concat([
    { sep: 'Show' },
    { label: 'Protractor', pressed: it.proto, act: m => { m.proto = !m.proto; } },
    { label: 'Start on the right', short: 'Start right', pressed: !it.full && it.base === 'right', act: m => { const a = measure(m); m.full = false; m.base = 'right'; m.arm = Math.min(a, 180); } },
    { label: 'Start on the left', short: 'Start left', pressed: !it.full && it.base === 'left', act: m => { const a = Math.min(measure(m), 180); m.full = false; m.base = 'left'; m.arm = 180 - a; } },
    { label: 'Full circle', pressed: !!it.full, act: m => { const a = measure(m); m.full = true; m.base = 'right'; m.arm = a; } },
  ]);
}
function teachInfo(it, c) {
  const tip = ' · <small>Drag the blue arm, or use the turn buttons.</small>';
  if (!c.labels) return 'Labels are off. Ask the class: <b>what kind of angle is it, and how big?</b>' + tip;
  const m = measure(it);
  return `<span class="big">${m}° · ${kindOf(m)}</span>` + (it.proto && !it.full ? ` · read the <b>${it.base === 'right' ? 'inner' : 'outer'}</b> row (it starts at 0 on the ${it.base} arm)` : '') + tip;
}
function steps(it) {
  const m = measure(it);
  if (it.full) return ['The angle starts on the positive x-axis (0°).', 'It turns counter-clockwise (the opposite way to a clock).', 'Use the numbers round the circle: 90° straight up, 180° to the left, 270° straight down.', `Read where the arm points: <b>${m}°</b> (${kindOf(m)}).`];
  return ['Put the centre of the protractor on the vertex (the corner).', `Line up the 0 line with one arm: here the ${it.base} arm.`, `Use the row of numbers that starts at 0 on that arm: the <b>${it.base === 'right' ? 'inner' : 'outer'}</b> row.`, `Read where the other arm crosses the edge: <b>${m}°</b>. It is ${m < 90 ? 'less than' : m === 90 ? 'exactly' : 'more than'} a right angle, so it is ${kindOf(m) === 'right' ? 'a right' : kindOf(m) === 'acute' ? 'an acute' : 'an ' + kindOf(m)} angle.`];
}
function parse(raw, it) {
  if (typeof it.key === 'string') return { key: raw };
  if (it.make) return { key: measure(it) };
  const s = raw.replace(/\s*(°|degrees?|deg)$/i, '').trim();
  if (!/^\d+(\.\d+)?$/.test(s)) return { err: 'Type the angle in degrees using digits.' };
  return { key: Number(s) };
}
function hint(a, w, it) {
  if (typeof it.key === 'string') return 'Compare it with a right angle (a square corner, 90°): smaller is acute, bigger is obtuse, a straight line is 180°, more than a straight line is reflex.';
  a = Number(a); w = Number(w);
  if (it.make) return a > w ? 'Too big: turn the arm back.' : 'Too small: open the arm more.';
  if (!it.full && a === 180 - w) return 'You read the other row of numbers. Use the row that starts at 0 on the arm the angle starts from.';
  if (it.full) return 'Count on from the nearest labelled number: each small line is 1°, a medium line is 5°.';
  return 'Find the numbered line just before the arm, then count the small lines: each one is 1°, the medium lines are 5°.';
}
function breakdown(it) {
  const m = it.make ? it.target : measure(it);
  if (typeof it.key === 'string') return `This angle is ${m}°. ${it.key === 'acute' ? 'Less than 90°: <b>acute</b>.' : it.key === 'right' ? 'Exactly 90° (a square corner): <b>right</b>.' : it.key === 'obtuse' ? 'Between 90° and 180°: <b>obtuse</b>.' : it.key === 'straight' ? 'Exactly 180° (a straight line): <b>straight</b>.' : 'More than 180°: <b>reflex</b>.'}`;
  if (it.full) return `Start at 0° on the positive x-axis and turn counter-clockwise. The arm is between ${Math.floor(m / 30) * 30}° and ${Math.floor(m / 30) * 30 + 30}°: <b>${m}°</b>.`;
  if (it.make) return `For ${m}°, put the arm through ${m} on the <b>${it.base === 'right' ? 'inner' : 'outer'}</b> row (the row that starts at 0 on the ${it.base} arm).`;
  return `The angle starts on the <span class="m">${it.base} arm</span>, so use the <b>${it.base === 'right' ? 'inner' : 'outer'}</b> row (it is 0 on that arm). The other arm crosses the edge at <span class="v">${m}</span>: <b>${m}°</b>.`;
}
MathLab.start({
  levels: LEVELS, makeItem, makeTeach, draw, box, controls, teachInfo, steps, parse, hint, breakdown,
  format: it => typeof it.key === 'string' ? it.key : it.key + '°',
  choices: it => typeof it.key === 'string' ? KINDS : null, noInput: it => !!it.make,
  inputmode: 'numeric', placeholder: () => 'Degrees', unit: it => typeof it.key === 'string' || it.make ? '' : '°',
  keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '⌫'],
  solve: it => { it.arm = it.base === 'right' ? it.target : 180 - it.target; }, wrong: it => String(it.key === 7 ? 8 : 7),
  controlsLabel: '',
});
})();
