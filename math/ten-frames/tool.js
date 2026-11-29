// ==========================================================
//  MATH LAB - TEN FRAMES - V1
//  A ten frame is 2 rows of 5 squares. Counters fill the top row
//  first, then the bottom row, so 5 and 10 are easy to see.
//  Teach: tap squares, +1 / −1, two colours, 1 or 2 frames,
//         quick-look flash, step-by-step counting.
//  Test levels:
//   1 How many? (1–10)            2 Build the number (tap squares)
//   3 How many more to make 10?   4 Two colours: how many in all?
//   5 Two frames (11–20)          6 Quick look: the frame is hidden after 2 seconds
// ==========================================================
(function () {
const { H } = MathLab;
const COL = { 1: '#e4572e', 2: '#f6b93b' }, NAME = { 1: 'red', 2: 'yellow' };
const CS = 100;          // one square
const LEVELS = [
  { name: 'Level 1 · How many? (to 10)' },
  { name: 'Level 2 · Build the number' },
  { name: 'Level 3 · How many more make 10?' },
  { name: 'Level 4 · Two colours: how many in all?' },
  { name: 'Level 5 · Two ten frames (11 to 20)' },
  { name: 'Level 6 · Quick look (flash)' },
];
const fill = (n, size, b) => Array.from({ length: size }, (_, i) => i < n ? (b !== undefined && i >= n - b ? 2 : 1) : 0);
const count = it => it.cells.filter(c => c).length;
const countC = (it, c) => it.cells.filter(x => x === c).length;
const inFrame = (it, f) => it.cells.slice(f * 10, f * 10 + 10).filter(x => x).length;
const inRow = (it, f, r) => it.cells.slice(f * 10 + r * 5, f * 10 + r * 5 + 5).filter(x => x).length;

function makeItem(level) {
  if (level === 1) { const n = H.ri(1, 10); return { frames: 1, cells: fill(n, 10), key: n, ask: 'How many counters are in the ten frame?' }; }
  if (level === 2) { const n = H.ri(1, 10); return { frames: 1, cells: fill(0, 10), build: true, target: n, key: n, ask: `Put <b>${n}</b> counter${n > 1 ? 's' : ''} in the ten frame, then press Check. <small>Tap a square to add or take away a counter.</small>` }; }
  if (level === 3) { const n = H.ri(1, 9); return { frames: 1, cells: fill(n, 10), key: 10 - n, n, ask: 'How many more counters make 10?' }; }
  if (level === 4) { const a = H.ri(1, 8), b = H.ri(1, 10 - a); return { frames: 1, cells: fill(a + b, 10, b), key: a + b, a, b, ask: 'Red and yellow counters: how many in all?' }; }
  if (level === 5) { const n = H.ri(11, 20); return { frames: 2, cells: fill(n, 20), key: n, ask: 'How many counters are in the two ten frames?' }; }
  const n = H.ri(1, 10); return { frames: 1, cells: fill(n, 10), key: n, flash: true, cover: false, ask: 'Quick look! How many counters were in the frame?' };
}
function makeTeach(level) {
  const m = makeItem(level); m.teach = true; m.colour = 1;
  if (m.build) m.cells = fill(m.target, 10);
  m.flash = false; m.cover = false;
  return m;
}

// where square i of the cells sits
function cellXY(it, i, narrow) {
  const f = Math.floor(i / 10), j = i % 10, r = Math.floor(j / 5), c = j % 5;
  const ox = it.frames === 2 && !narrow ? f * (5 * CS + 60) : 0, oy = it.frames === 2 && narrow ? f * (2 * CS + 70) : 0;
  return [ox + c * CS, oy + r * CS];
}
function frameOrigins(it, narrow) { return it.frames === 1 ? [[0, 0]] : narrow ? [[0, 0], [0, 2 * CS + 70]] : [[0, 0], [5 * CS + 60, 0]]; }

let timer = null;
function startFlash(it, api) {
  it.cover = false; clearTimeout(timer);
  timer = setTimeout(() => { it.cover = true; api.redraw(); }, 2000);
}

function draw(g, it, c) {
  const show = c.mode === 'teach' ? c.labels : c.revealed;
  const step = c.mode === 'teach' ? c.step : 0;
  frameOrigins(it, c.narrow).forEach(([ox, oy]) => {
    H.rect(ox - 6, oy - 6, 5 * CS + 12, 2 * CS + 12, { rx: 12, fill: '#1f4e5f' }, g);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) H.rect(ox + k * CS + 3, oy + r * CS + 3, CS - 6, CS - 6, { rx: 6, fill: '#f8fbfd' }, g);
  });
  const hidden = it.flash && it.cover && !(c.mode === 'test' && c.revealed);
  it.cells.forEach((v, i) => {
    const [x, y] = cellXY(it, i, c.narrow);
    const sq = H.rect(x + 3, y + 3, CS - 6, CS - 6, { rx: 6, fill: 'transparent' }, g);
    if (v && !hidden) {
      H.circ(x + CS / 2, y + CS / 2, 38, { fill: COL[v], stroke: '#1d2b36', 'stroke-width': 3 }, g);
      H.circ(x + CS / 2 - 11, y + CS / 2 - 12, 9, { fill: '#fff', opacity: .45 }, g);
    }
    if (!v && step >= 4 && it.frames === 1) H.circ(x + CS / 2, y + CS / 2, 34, { fill: 'none', stroke: '#16a34a', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, g);
    if (!v && c.mode === 'test' && c.revealed && it.n !== undefined) H.circ(x + CS / 2, y + CS / 2, 34, { fill: 'none', stroke: '#16a34a', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, g);
    const canTap = (c.mode === 'teach') || (it.build && it.state === 'todo');
    if (canTap) H.click(sq, () => {
      if (c.mode === 'teach') it.cells[i] = it.cells[i] === it.colour ? 0 : it.colour; else it.cells[i] = it.cells[i] ? 0 : 1;
      c.redraw();
    });
  });
  if (hidden) frameOrigins(it, c.narrow).forEach(([ox, oy]) => {
    H.rect(ox - 8, oy - 8, 5 * CS + 16, 2 * CS + 16, { rx: 12, fill: '#4b5d6b' }, g);
    H.txt(ox + 2.5 * CS, oy + CS + 16, '?', { 'font-size': 64, 'font-weight': 700, fill: '#fff' }, g);
  });
  if (it.flash && c.mode === 'test' && !it.started && it.state === 'todo') { it.started = true; startFlash(it, c.api); }
  // step brackets (teach): top row, then bottom row
  if (it.frames === 1) {
    if (step >= 1) H.rect(-10, -10, 5 * CS + 20, CS + 10, { rx: 14, fill: 'none', stroke: '#2563eb', 'stroke-width': 5 }, g);
    if (step >= 2) H.rect(-10, CS, 5 * CS + 20, CS + 10, { rx: 14, fill: 'none', stroke: '#c2410c', 'stroke-width': 5, 'stroke-dasharray': '12 8' }, g);
  } else {
    const fo = frameOrigins(it, c.narrow);
    if (step >= 1) H.rect(fo[0][0] - 16, fo[0][1] - 16, 5 * CS + 32, 2 * CS + 32, { rx: 16, fill: 'none', stroke: '#2563eb', 'stroke-width': 5 }, g);
    if (step >= 2) H.rect(fo[1][0] - 16, fo[1][1] - 16, 5 * CS + 32, 2 * CS + 32, { rx: 16, fill: 'none', stroke: '#c2410c', 'stroke-width': 5, 'stroke-dasharray': '12 8' }, g);
  }
  // number labels under the frame
  const [, by] = frameOrigins(it, c.narrow).slice(-1)[0];
  const ly = by + 2 * CS + 62;
  const W = it.frames === 2 && !c.narrow ? 10 * CS + 60 : 5 * CS;
  const lastStep = c.mode === 'teach' && step >= steps(it).length - (it.frames === 1 ? 1 : 0);
  if (show || lastStep) {
    const n = count(it);
    let s = String(n);
    if (c.mode === 'test' && it.build) s = `${it.target}`;
    if (c.mode === 'test' && it.n !== undefined) s = `${it.n} + ${it.key} = 10`;
    if (c.mode === 'test' && it.a !== undefined) s = `${it.a} red + ${it.b} yellow = ${it.key}`;
    if (c.mode === 'teach' && countC(it, 2) && countC(it, 1)) s = `${countC(it, 1)} + ${countC(it, 2)} = ${n}`;
    if (c.mode === 'teach' && it.frames === 2 && inFrame(it, 1)) s = `${inFrame(it, 0)} + ${inFrame(it, 1)} = ${n}`;
    H.txt(W / 2, ly, s, { 'font-size': 52, 'font-weight': 700, fill: '#0f766e' }, g);
  }
}
function box(it, c) {
  const wide = it.frames === 2 && !c.narrow;
  const w = wide ? 10 * CS + 60 : 5 * CS, h = it.frames === 2 && c.narrow ? 4 * CS + 70 : 2 * CS;
  return [-30, -30, w + 60, h + 120];
}
function controls(it, c) {
  if (c.mode === 'test') return it.build ? [{ label: 'Clear the frame', short: 'Clear', act: m => { m.cells = m.cells.map(() => 0); } }] : [];
  const firstEmpty = () => it.cells.findIndex(v => !v);
  return [
    { label: '<span class="dot" style="background:#e4572e"></span> Red', pressed: it.colour === 1, act: m => { m.colour = 1; } },
    { label: '<span class="dot" style="background:#f6b93b"></span> Yellow', pressed: it.colour === 2, act: m => { m.colour = 2; } },
    { label: '+1', title: 'Add a counter in the next empty square', act: m => { const i = firstEmpty(); if (i >= 0) m.cells[i] = m.colour; } },
    { label: '−1', title: 'Take away the last counter', act: m => { for (let i = m.cells.length - 1; i >= 0; i--) if (m.cells[i]) { m.cells[i] = 0; break; } } },
    { label: 'Fill', act: m => { m.cells = m.cells.map(v => v || m.colour); } },
    { label: 'Clear', act: m => { m.cells = m.cells.map(() => 0); } },
    { label: it.frames === 1 ? 'Two frames' : 'One frame', act: m => { m.frames = m.frames === 1 ? 2 : 1; m.cells = m.frames === 2 ? m.cells.concat(fill(0, 10)) : m.cells.slice(0, 10); } },
    { label: 'Quick look', title: 'Hide the counters after 2 seconds', act: (m, api) => { m.flash = true; startFlash(m, api); } },
    { label: 'Show', disabled: !it.flash, act: m => { m.flash = false; m.cover = false; clearTimeout(timer); } },
  ];
}
function teachInfo(it, c) {
  const n = count(it), cap = it.frames * 10;
  if (!c.labels) return 'Labels are off. Ask the class: <b>how many?</b> Tap the squares to change the frame.';
  const parts = [`<span class="big">${n}</span> counter${n === 1 ? '' : 's'}`];
  if (it.frames === 1) parts.push(n < 10 ? `${10 - n} more make 10` : 'a full ten');
  else parts.push(inFrame(it, 0) === 10 ? `one full ten and ${inFrame(it, 1)} more` : `${inFrame(it, 0)} in the first frame and ${inFrame(it, 1)} in the second`);
  if (countC(it, 1) && countC(it, 2)) parts.push(`${countC(it, 1)} red and ${countC(it, 2)} yellow`);
  return parts.join(' · ') + (n > cap ? '' : '');
}
function steps(it) {
  const n = count(it);
  if (it.frames === 2) { const a = inFrame(it, 0), b = inFrame(it, 1);
    return [`Look at the first frame: ${a === 10 ? 'it is full, that is <b>10</b>' : `it has <b>${a}</b>`}.`, `Count the second frame: <b>${b}</b>.`, `${a} and ${b} make <b>${n}</b>.`]; }
  const top = inRow(it, 0, 0), bot = inRow(it, 0, 1);
  return [top === 5 ? 'The top row is full. A full row is <b>5</b>.' : `The top row has <b>${top}</b>.`, `The bottom row has <b>${bot}</b>.`, `${top} and ${bot} make <b>${n}</b>.`, n < 10 ? `Count the empty squares: <b>${10 - n}</b> more ${10 - n === 1 ? 'makes' : 'make'} 10.` : 'No empty squares: the frame shows <b>10</b>.'];
}
function parse(raw, it) {
  if (it.build) { const n = count(it); return n ? { key: n } : { err: 'Tap the squares to put counters in the frame first.' }; }
  if (!/^\d+$/.test(raw)) return { err: 'Type a whole number using digits.' };
  return { key: Number(raw) };
}
function hint(a, w, it) {
  a = Number(a); w = Number(w);
  if (it.build) return a > w ? 'Too many counters. Tap a counter to take it away.' : 'Not enough counters. Tap an empty square to add one.';
  if (it.n !== undefined) return 'Count the empty squares. Counters and empty squares together make 10.';
  if (it.a !== undefined) return 'Count the red counters, then keep counting with the yellow ones.';
  if (it.flash) { it.started = false; it.cover = false; return 'Here it is again for 2 seconds. Look at the top row first: a full row is 5.'; }
  if (it.frames === 2) return 'One full frame is 10. Count on from 10 with the second frame.';
  return 'Count the top row first (a full row is 5), then count on with the bottom row.';
}
function breakdown(it) {
  if (it.build) return `To show ${it.target}: ${it.target >= 5 ? `fill the top row (5)${it.target > 5 ? ` and put ${it.target - 5} in the bottom row` : ''}` : `put ${it.target} in the top row`}.`;
  if (it.n !== undefined) return `There are <span class="m">${it.n}</span> counters and <span class="v">${it.key}</span> empty square${it.key === 1 ? '' : 's'} (green ring${it.key === 1 ? '' : 's'}). ${it.n} + ${it.key} = 10, so <b>${it.key} more</b> make 10.`;
  if (it.a !== undefined) return `<span class="m">${it.a} red</span> and <span class="v">${it.b} yellow</span>: ${it.a} + ${it.b} = <b>${it.key}</b>.`;
  if (it.frames === 2) return `The first frame is full: <span class="m">10</span>. The second frame has <span class="v">${it.key - 10}</span>. 10 + ${it.key - 10} = <b>${it.key}</b>.`;
  const top = Math.min(it.key, 5), bot = it.key - top;
  return `Top row: <span class="m">${top}</span>${top === 5 ? ' (full)' : ''}. Bottom row: <span class="v">${bot}</span>. ${top} + ${bot} = <b>${it.key}</b>.`;
}
MathLab.start({
  levels: LEVELS, makeItem, makeTeach, draw, box, controls, teachInfo, steps, parse, hint, breakdown,
  format: it => String(it.key), noInput: it => !!it.build, inputmode: 'numeric', placeholder: () => 'How many',
  keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '⌫'], controlsLabel: 'Frame',
  solve: it => { it.cells = fill(it.target, 10); }, wrong: it => String(it.key === 9 ? 3 : 9),
  tip: it => { if (!it.build) return ''; const want = fill(it.target, 10).join(''), got = it.cells.map(v => v ? 1 : 0).join('');
    return got === want ? '' : ' Tip: fill the top row first, then the bottom row, so you can see 5 at a glance.'; },
  same: (x, it) => x.key === it.key && Math.random() < .8,
});
})();
