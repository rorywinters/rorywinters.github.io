// ==========================================================
//  MATH LAB - CLOCK - V1
//  An analog clock with geared hands: turning the minute hand moves
//  the hour hand along, like a real clock. Starts at a Grade 2 level.
//  it.t = minutes after 12:00 (0 to 719). it.pm = afternoon/evening (Level 8).
//  Teach: drag the hands, +/- 1 min, 5 min, 1 h, digital time and
//         minute numbers on or off.
//  Test levels:
//   1 O'clock            2 Half past          3 Quarter past / to
//   4 Five minutes       5 To the minute      6 Set the clock
//   7 Elapsed time       8 24-hour time
// ==========================================================
(function () {
const { H } = MathLab;
const R = 260, RAD = Math.PI / 180;
let which = null;   // which hand is being dragged (kept outside draw: the drawing is rebuilt on every move)
addEventListener('pointerup', () => { which = null; }); addEventListener('pointercancel', () => { which = null; });
const LEVELS = [
  { name: "Level 1 · O'clock" },
  { name: 'Level 2 · Half past' },
  { name: 'Level 3 · Quarter past and quarter to' },
  { name: 'Level 4 · Five minutes' },
  { name: 'Level 5 · To the minute' },
  { name: 'Level 6 · Set the clock' },
  { name: 'Level 7 · Elapsed time' },
  { name: 'Level 8 · 24-hour time' },
];
const P = (deg, r) => [r * Math.sin(deg * RAD), -r * Math.cos(deg * RAD)];   // clockwise from 12
const hourOf = t => { const h = Math.floor(((t % 720) + 720) % 720 / 60); return h === 0 ? 12 : h; };
const minOf = t => ((t % 60) + 60) % 60;
const mm = m => String(m).padStart(2, '0');
const f12 = t => `${hourOf(t)}:${mm(minOf(t))}`;
const f24 = (t, pm) => { let h = Math.floor(((t % 720) + 720) % 720 / 60) + (pm ? 12 : 0); return `${String(h).padStart(2, '0')}:${mm(minOf(t))}`; };
const mk = (h, m) => (h % 12) * 60 + m;
const WORD = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
function say(t) {
  const h = hourOf(t), m = minOf(t), nx = h === 12 ? 1 : h + 1;
  if (m === 0) return `${WORD[h]} o'clock`;
  if (m === 30) return `half past ${WORD[h]}`;
  if (m === 15) return `quarter past ${WORD[h]}`;
  if (m === 45) return `quarter to ${WORD[nx]}`;
  return '';
}

function makeItem(level) {
  const h = H.ri(1, 12);
  if (level === 1) return { t: mk(h, 0), key: f12(mk(h, 0)), ask: 'What time is it? <small>The short hand shows the hour. The long hand is on the 12.</small>' };
  if (level === 2) { const m = H.pick([0, 30, 30]); return { t: mk(h, m), key: f12(mk(h, m)), ask: "What time is it? <small>When the long hand is on the 6, it is half past.</small>" }; }
  if (level === 3) { const m = H.pick([15, 45, 15, 45, 30, 0]); return { t: mk(h, m), key: f12(mk(h, m)), ask: 'What time is it? <small>The long hand on the 3 is 15 minutes; on the 9 it is 45 minutes.</small>' }; }
  if (level === 4) { const m = 5 * H.ri(1, 11); return { t: mk(h, m), key: f12(mk(h, m)), ring: true, ask: 'What time is it? <small>Count by 5s from the 12 to the long hand.</small>' }; }
  if (level === 5) { let m; do { m = H.ri(1, 59); } while (m % 5 === 0); return { t: mk(h, m), key: f12(mk(h, m)), ask: 'What time is it, to the minute? <small>Count by 5s, then count the small lines.</small>' }; }
  if (level === 6) { const m = 5 * H.ri(0, 11), tg = mk(h, m); return { t: 0, make: true, target: tg, key: f12(tg), ask: `Set the clock to <b>${f12(tg)}</b>: turn the hands, then press Check.` }; }
  if (level === 7) {
    const t = mk(h, 5 * H.ri(0, 11)), n = H.pick([15, 20, 25, 30, 35, 40, 45, 50, 60, 75, 90, 105, 120]);
    return { t, add: n, key: f12(t + n), ask: `This is the time now. What time will it be in <b>${n >= 60 ? (n % 60 ? `${Math.floor(n / 60)} h ${n % 60} min` : `${n / 60} h`) : n + ' minutes'}</b>?` };
  }
  const pm = H.pick([true, true, false]), t = mk(h, 5 * H.ri(0, 11));
  return { t, pm, h24: true, key: f24(t, pm), ask: `It is <b>${pm ? (h >= 6 && h < 12 ? 'the evening' : h === 12 ? 'just after noon' : 'the afternoon') : (h === 12 ? 'just after midnight' : 'the morning')}</b>. Write the time in 24-hour time.` };
}
function makeTeach(level) {
  const it = makeItem(level);
  if (it.make) it.t = it.target;
  it.teach = true; it.ring = level <= 4; return it;
}

function face(g, it, c, show) {
  H.circ(0, 0, R + 18, { fill: '#0f766e' }, g);
  H.circ(0, 0, R, { fill: '#ffffff', stroke: '#0b3b4a', 'stroke-width': 3 }, g);
  for (let i = 0; i < 60; i++) {           // minute lines; the 5-minute lines are longer
    const L = i % 5 === 0 ? 24 : 11, [x1, y1] = P(i * 6, R - 4), [x2, y2] = P(i * 6, R - 4 - L);
    H.line(x1, y1, x2, y2, { stroke: '#0b3b4a', 'stroke-width': i % 5 === 0 ? 4 : 1.6 }, g);
  }
  for (let n = 1; n <= 12; n++) { const [x, y] = P(n * 30, R - 62); H.txt(x, y + 17, String(n), { 'font-size': 48, 'font-weight': 700, fill: '#14232f' }, g); }
  if (it.ring) {                           // the minute numbers, outside the clock
    for (let n = 0; n < 12; n++) { const [x, y] = P(n * 30, R + 46); H.txt(x, y + 8, mm(n * 5), { 'font-size': 24, 'font-weight': 700, fill: '#1d4ed8' }, g); }
  }
  if (it.h24) {                            // sun or moon, so the student can tell afternoon from morning
    if (it.pm && hourOf(it.t) >= 6 && hourOf(it.t) < 12 || !it.pm && (hourOf(it.t) === 12 || hourOf(it.t) < 6)) {
      H.path('M-18,-118 a28,28 0 1,0 30,38 a22,22 0 1,1 -30,-38 Z', { fill: '#334155' }, g);
    } else { H.circ(0, -100, 20, { fill: '#f59e0b' }, g); for (let k = 0; k < 8; k++) { const [a, b] = [Math.cos(k * 45 * RAD), Math.sin(k * 45 * RAD)]; H.line(28 * a, -100 + 28 * b, 38 * a, -100 + 38 * b, { stroke: '#f59e0b', 'stroke-width': 4, 'stroke-linecap': 'round' }, g); } }
    H.txt(0, -46, it.pm ? 'p.m.' : 'a.m.', { 'font-size': 26, 'font-weight': 700, fill: '#334155' }, g);
  }
  if (show) {                              // the digital time
    const s = it.h24 ? f24(it.t, it.pm) : f12(it.t);
    H.rect(-86, 66, 172, 54, { rx: 10, fill: '#14232f' }, g);
    H.txt(0, 106, s, { 'font-size': 38, 'font-weight': 700, fill: '#5eead4', 'font-family': 'ui-monospace, Consolas, monospace' }, g);
  }
}
function hands(g, it) {
  const t = it.t, ha = (((t % 720) + 720) % 720) * 0.5, ma = minOf(t) * 6;
  const [hx, hy] = P(ha, R * 0.52), [mx, my] = P(ma, R * 0.82);
  H.line(0, 0, hx, hy, { stroke: '#b91c1c', 'stroke-width': 14, 'stroke-linecap': 'round' }, g);   // hour: short and thick
  H.line(0, 0, mx, my, { stroke: '#1d4ed8', 'stroke-width': 8, 'stroke-linecap': 'round' }, g);    // minute: long
  H.circ(0, 0, 12, { fill: '#14232f' }, g);
}
function draw(g, it, c) {
  const teach = c.mode === 'teach', step = teach ? c.step : 0;
  const show = teach ? c.labels : (c.revealed || it.state === 'done');
  face(g, it, c, show && !it.make || (it.make && it.state === 'done'));
  // Next step: highlight the hour hand, then the minute hand
  if (teach && step >= 1 && step <= 2) { const [hx, hy] = P((((it.t % 720) + 720) % 720) * 0.5, R * 0.52); H.circ(hx, hy, 30, { fill: '#fecaca', opacity: .8 }, g); }
  if (teach && step >= 3 && step <= 4) { const [mx, my] = P(minOf(it.t) * 6, R * 0.82); H.circ(mx, my, 30, { fill: '#bfdbfe', opacity: .9 }, g); }
  hands(g, it);
  if (it.add && (c.revealed || it.state === 'done')) {      // elapsed time: show the end time faintly
    const e = Object.assign({}, it, { t: it.t + it.add }), gg = H.el('g', { opacity: .35 }, g); hands(gg, e);
  }
  if (teach || (it.make && it.state === 'todo')) {
    const hit = H.circ(0, 0, R + 70, { fill: 'transparent', style: 'cursor:grab;touch-action:none' }, g);
    const ang = e => { const p = c.api.toWorld(e); let d = Math.atan2(p.x, -p.y) / RAD; if (d < 0) d += 360; return { d, r: Math.hypot(p.x, p.y) }; };
    const move = e => {
      const { d } = ang(e);
      if (which === 'hour') { const nt = Math.round(d / 0.5) % 720; if (nt !== it.t) { it.t = nt; c.redraw(); } return; }
      const nm = Math.round(d / 6) % 60, om = minOf(it.t); let dl = nm - om; if (dl > 30) dl -= 60; if (dl < -30) dl += 60;
      if (dl) { it.t = (it.t + dl + 720) % 720; c.redraw(); }
    };
    hit.addEventListener('pointerdown', e => { which = ang(e).r < R * 0.45 ? 'hour' : 'min'; hit.setPointerCapture(e.pointerId); move(e); });
    hit.addEventListener('pointermove', e => { if (which) move(e); });
    hit.addEventListener('pointerup', () => { which = null; });
  }
}
function box() { return [-R - 90, -R - 90, 2 * R + 180, 2 * R + 180]; }
function controls(it, c) {
  const add = d => m => { m.t = (m.t + d + 720) % 720; };
  const T = [{ sep: 'Turn' }, { label: '−1 h', act: add(-60) }, { label: '−5 min', act: add(-5) }, { label: '−1 min', act: add(-1) }, { label: '+1 min', act: add(1) }, { label: '+5 min', act: add(5) }, { label: '+1 h', act: add(60) }];
  if (c.mode === 'test') return it.make ? T : [];
  return T.concat([
    { sep: 'Show' },
    { label: 'Minute numbers', short: 'Minutes', pressed: !!it.ring, act: m => { m.ring = !m.ring; } },
    { label: '24-hour (p.m.)', short: '24 h', pressed: !!it.h24, act: m => { m.h24 = !m.h24; m.pm = m.h24; } },
  ]);
}
function teachInfo(it, c) {
  const tip = ' · <small>Drag near the edge for the minute hand, near the middle for the hour hand.</small>';
  if (!c.labels) return 'Labels are off. Ask the class: <b>what time is it?</b>' + tip;
  const w = say(it.t);
  return `<span class="big">${it.h24 ? f24(it.t, it.pm) : f12(it.t)}</span>` + (w ? ` · ${w}` : '') + tip;
}
function steps(it) {
  const h = hourOf(it.t), m = minOf(it.t), nx = h === 12 ? 1 : h + 1;
  const s = [
    'Find the <b>short hand</b> (red). It shows the hour.',
    m === 0 ? `It points right at the <b>${h}</b>, so the hour is <b>${h}</b>.` : `It has passed the <b>${h}</b> but not reached the ${nx}, so the hour is still <b>${h}</b>.`,
    'Find the <b>long hand</b> (blue). It shows the minutes.',
    m === 0 ? 'It points at the 12: <b>00</b> minutes.' : `Count by 5s from the 12${m % 5 ? ', then count the small lines' : ''}: <b>${m}</b> minutes.`,
    `Hour, colon, two digits for minutes: <b>${f12(it.t)}</b>` + (say(it.t) ? ` (${say(it.t)}).` : '.'),
  ];
  if (it.h24) s.push(it.pm ? `It is p.m. (after noon)${h === 12 ? ', and 12 noon stays 12' : `, so add 12 to the hour: ${h} + 12 = ${h + 12}`}: <b>${f24(it.t, it.pm)}</b>.` : `It is a.m. (morning)${h === 12 ? ', and 12 at midnight is written 00' : ', so the hour stays the same with a 0 in front'}: <b>${f24(it.t, it.pm)}</b>.`);
  return s;
}
function parse(raw, it) {
  if (it.make) return { key: f12(it.t) };
  let s = raw.toLowerCase().replace(/o'?\s*clock|a\.?m\.?|p\.?m\.?/g, '').replace(/\s+/g, '').replace(/[.h]/g, ':');
  let hh, mi;
  let m1 = s.match(/^(\d{1,2}):(\d{2})$/), m2 = s.match(/^(\d{1,2})(\d{2})$/), m3 = s.match(/^(\d{1,2})$/);
  if (m1) { hh = +m1[1]; mi = +m1[2]; } else if (m2) { hh = +m2[1]; mi = +m2[2]; } else if (m3) { hh = +m3[1]; mi = 0; }
  else return { err: 'Write the time like 4:05: the hour, a colon, then two digits for the minutes.' };
  if (mi > 59) return { err: 'The minutes go from 00 to 59.' };
  if (it.h24) { if (hh > 23) return { err: 'In 24-hour time the hour goes from 00 to 23.' }; return { key: `${String(hh).padStart(2, '0')}:${mm(mi)}` }; }
  if (hh < 1 || hh > 12) return { err: hh === 0 || hh > 12 ? 'Use the hours on the clock, 1 to 12.' : 'Write the hour first.' };
  return { key: `${hh}:${mm(mi)}` };
}
function hint(a, w, it) {
  const [ah, am] = String(a).split(':').map(Number), [wh, wm] = String(w).split(':').map(Number);
  if (it.make) return 'Check each hand: the long hand shows the minutes (count by 5s from the 12), the short hand the hour.';
  if (it.h24) return it.pm ? 'After 12 noon, add 12 to the hour (3 p.m. is 15). 12 noon stays 12.' : 'Morning times keep the same hour with a 0 in front (7:15 a.m. is 07:15). 12 at midnight is 00.';
  if (it.add) return 'Count on from the time now: first count up to the next o\'clock, then add the minutes that are left.';
  const mh = Math.round(minOf(it.t) / 5) % 12 || 12;
  if (am === (hourOf(it.t) % 12) * 5 && ah === mh) return 'You may have mixed up the hands. The short hand is the hour; the long hand is the minutes.';
  if (am === wm && ah === (wh % 12) + 1) return `The short hand has not reached the ${ah} yet. Use the number it has just passed: ${wh}.`;
  if (am === wm) return 'The minutes are right. Look again at the short hand for the hour.';
  if (ah === wh && am === minOf(it.t) / 5) return 'Each number is 5 minutes, not 1. Count by 5s from the 12.';
  return 'Count by 5s from the 12 to the long hand' + (wm % 5 ? ', then count the small lines (1 minute each).' : '.');
}
function breakdown(it) {
  const t = it.make ? it.target : it.t, h = hourOf(t), m = minOf(t);
  if (it.make) return `For <b>${f12(t)}</b>, the long hand goes to ${m === 0 ? 'the 12' : `${m} minutes (${m % 5 ? '' : `the ${m / 5 || 12}`})`} and the short hand ${m === 0 ? `points at the ${h}` : `goes just past the ${h}`}.`;
  if (it.add) { const n = it.add; return `Start at <b>${f12(t)}</b>. ${m ? `${60 - m} minutes takes you to ${f12(t + 60 - m)}. ` : ''}Add ${n} minutes in all: <b>${f12(t + n)}</b>.`; }
  const read = `The short hand ${m === 0 ? 'points at' : 'has just passed'} the <span class="m">${h}</span>, and the long hand shows <span class="v">${mm(m)}</span> minutes: <b>${f12(t)}</b>${say(t) ? ` (${say(t)})` : ''}.`;
  if (it.h24) return read + (it.pm ? ` It is p.m., so ${h === 12 ? '12 stays 12' : `add 12: ${h} + 12 = ${h + 12}`}: <b>${f24(t, true)}</b>.` : ` It is a.m.: <b>${f24(t, false)}</b>.`);
  return read;
}
MathLab.start({
  levels: LEVELS, makeItem, makeTeach, draw, box, controls, teachInfo, steps, parse, hint, breakdown,
  format: it => it.key, noInput: it => !!it.make,
  inputmode: 'decimal', placeholder: it => it.h24 ? 'hh:mm' : 'h:mm', unit: () => '',
  keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', ':', '0', '⌫'],
  solve: it => { it.t = it.target; }, wrong: it => it.key === '1:23' ? '2:34' : '1:23',
  controlsLabel: '',
});
})();
