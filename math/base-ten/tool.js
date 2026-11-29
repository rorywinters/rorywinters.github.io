// ==========================================================
//  MATH LAB - BASE-TEN BLOCKS - V1
//  Ones (small cubes), tens (rods of 10), hundreds (flats of 100)
//  and thousands (big cubes) on a place-value mat.
//  Teach: add and take away blocks, trade 10 for 1 (and break 1
//         into 10 by tapping a rod, flat or big cube), place-value
//         chart and expanded form, step-by-step counting.
//  Test levels:
//   1 What number? (tens and ones, to 99)
//   2 What number? (hundreds, tens and ones, to 999)
//   3 Build the number (add and take away blocks)
//   4 More than 9 in a column: regroup to find the number
//   5 Thousands (to 9999)
// ==========================================================
(function () {
const { H } = MathLab;
const U = 16;    // one small cube
const PL = [
  { k: 'th', name: 'Thousands', one: 'thousand', many: 'thousands', v: 1000, col: '#e07a5f', dark: '#9c3f27', per: 3, cw: 10 * U + 58, ch: 10 * U + 58 },
  { k: 'h', name: 'Hundreds', one: 'hundred', many: 'hundreds', v: 100, col: '#5cbf7a', dark: '#2a7a45', per: 3, cw: 10 * U + 12, ch: 10 * U + 12 },
  { k: 't', name: 'Tens', one: 'ten', many: 'tens', v: 10, col: '#4fa3d9', dark: '#1f5f8b', per: 10, cw: U + 8, ch: 10 * U + 14 },
  { k: 'o', name: 'Ones', one: 'one', many: 'ones', v: 1, col: '#f4c542', dark: '#a07a10', per: 5, cw: U + 8, ch: U + 8 },
];
const LEVELS = [
  { name: 'Level 1 · Tens and ones (to 99)' },
  { name: 'Level 2 · Hundreds, tens and ones (to 999)' },
  { name: 'Level 3 · Build the number' },
  { name: 'Level 4 · Regroup: more than 9 in a column' },
  { name: 'Level 5 · Thousands (to 9999)' },
];
const val = it => it.th * 1000 + it.h * 100 + it.t * 10 + it.o;
const comma = n => n >= 10000 ? n.toLocaleString('en-CA') : String(n);
const places = it => PL.filter(p => (p.k !== 'th' || it.showTh) && (p.k !== 'h' || !it.noH));

function makeItem(level) {
  const z = { th: 0, h: 0, t: 0, o: 0 };
  if (level === 1) { const n = H.ri(11, 99); return Object.assign(z, { noH: true, t: Math.floor(n / 10), o: n % 10, key: n, ask: 'What number do the blocks show?' }); }
  if (level === 2) { const n = H.ri(101, 999); return Object.assign(z, { h: Math.floor(n / 100), t: Math.floor(n / 10) % 10, o: n % 10, key: n, ask: 'What number do the blocks show?' }); }
  if (level === 3) { const n = H.ri(102, 999); return Object.assign(z, { build: true, target: n, key: n, ask: `Build <b>${n}</b> with the blocks, then press Check. <small>Use the Add and Take away buttons.</small>` }); }
  if (level === 4) {
    const h = H.ri(1, 7), which = H.pick(['t', 'o', 'both']);
    const t = which === 'o' ? H.ri(0, 9) : H.ri(10, 16), o = which === 't' ? H.ri(0, 9) : H.ri(10, 18);
    const it = Object.assign(z, { h, t, o, regroup: true }); it.key = val(it);
    it.ask = 'Some columns have more than 9 blocks. What number do the blocks show?'; return it;
  }
  const n = H.ri(1001, 9999);
  return Object.assign(z, { showTh: true, th: Math.floor(n / 1000), h: Math.floor(n / 100) % 10, t: Math.floor(n / 10) % 10, o: n % 10, key: n, ask: 'What number do the blocks show?' });
}
function makeTeach(level) {
  const it = makeItem(level);
  if (it.build) { const n = it.target; Object.assign(it, { h: Math.floor(n / 100), t: Math.floor(n / 10) % 10, o: n % 10 }); }
  it.build = false; it.teach = true; return it;
}

// ---------- blocks ----------
function unit(g, x, y, p) { H.rect(x, y, U, U, { fill: p.col, stroke: p.dark, 'stroke-width': 1.5, rx: 2 }, g); }
function rod(g, x, y, p) {
  H.rect(x, y, U, 10 * U, { fill: p.col, stroke: p.dark, 'stroke-width': 1.5, rx: 2 }, g);
  for (let i = 1; i < 10; i++) H.line(x, y + i * U, x + U, y + i * U, { stroke: p.dark, 'stroke-width': 1, opacity: .7 }, g);
}
function flat(g, x, y, p) {
  H.rect(x, y, 10 * U, 10 * U, { fill: p.col, stroke: p.dark, 'stroke-width': 2, rx: 3 }, g);
  for (let i = 1; i < 10; i++) { H.line(x, y + i * U, x + 10 * U, y + i * U, { stroke: p.dark, 'stroke-width': .8, opacity: .6 }, g); H.line(x + i * U, y, x + i * U, y + 10 * U, { stroke: p.dark, 'stroke-width': .8, opacity: .6 }, g); }
}
function cube(g, x, y, p) {
  const s = 10 * U, d = 44;   // the front face is the same size as a flat
  H.path(`M${x},${y + d} L${x + d},${y} L${x + d + s},${y} L${x + s},${y + d} Z`, { fill: '#f0a58f', stroke: p.dark, 'stroke-width': 2 }, g);
  H.path(`M${x + s},${y + d} L${x + s + d},${y} L${x + s + d},${y + s} L${x + s},${y + d + s} Z`, { fill: '#c4614a', stroke: p.dark, 'stroke-width': 2 }, g);
  H.rect(x, y + d, s, s, { fill: p.col, stroke: p.dark, 'stroke-width': 2 }, g);
  for (let i = 1; i < 10; i++) { H.line(x, y + d + i * U, x + s, y + d + i * U, { stroke: p.dark, 'stroke-width': .6, opacity: .5 }, g); H.line(x + i * U, y + d, x + i * U, y + d + s, { stroke: p.dark, 'stroke-width': .6, opacity: .5 }, g); }
}
const DRAW = { th: cube, h: flat, t: rod, o: unit };

// column sizes
function layout(it, narrow) {
  const cols = places(it).map(p => {
    const n = it[p.k], per = p.k === 'h' && narrow ? 2 : p.per;
    const w = Math.max(narrow ? 200 : 170, Math.min(Math.max(n, 1), per) * p.cw + 24);
    const rows = Math.max(1, Math.ceil(n / per));
    return { p, n, per, w, h: rows * p.ch };
  });
  // narrow screens: two rows of columns when there are 3 or 4 columns
  const rowsOfCols = narrow && cols.length >= 3 ? [cols.slice(0, cols.length - 2), cols.slice(-2)] : [cols];
  let y = 0, W = 0;
  rowsOfCols.forEach(rc => {
    let x = 0; const bh = Math.max(...rc.map(c => c.h), U * 10);
    rc.forEach(c => { c.x = x; c.y = y; c.bh = bh; x += c.w + 12; });
    W = Math.max(W, x - 12); y += 60 + bh + 90;
  });
  return { cols, W, Ht: y };
}

function draw(g, it, c) {
  const L = layout(it, c.narrow);
  const teach = c.mode === 'teach';
  L.cols.forEach((col, ci) => {
    const { p, x, y } = col;
    H.rect(x, y, col.w, 60 + col.bh + 76, { rx: 10, fill: '#ffffff', stroke: '#b9cad6', 'stroke-width': 2 }, g);
    const big = c.narrow && L.cols.length >= 3;    // phones: bigger text so it stays readable when the mat is scaled down
    H.rect(x, y, col.w, big ? 56 : 48, { rx: 10, fill: p.col, opacity: .35 }, g);
    H.txt(x + col.w / 2, y + (big ? 44 : 33), p.name, { 'font-size': big ? 38 : 26, 'font-weight': 700, fill: '#14232f' }, g);
    for (let i = 0; i < col.n; i++) {
      const r = Math.floor(i / col.per), k = i % col.per;
      const bx = x + 12 + k * p.cw, by = y + 60 + r * p.ch;
      const bg = H.el('g', {}, g);
      DRAW[p.k](bg, bx, by, p);
      if (p.k !== 'o' && (teach || (it.build && it.state === 'todo'))) H.click(bg, () => { it[p.k]--; const q = PL[PL.indexOf(p) + 1]; it[q.k] += 10; c.redraw(); });   // tap to break into 10
    }
    // the count and value under each column
    const showCol = teach ? (c.labels || c.step > ci) : c.revealed;
    if (showCol) {
      const n = it[p.k];
      if (big) H.txt(x + col.w / 2, y + 60 + col.bh + 58, `${n} = ${comma(n * p.v)}`, { 'font-size': 44, 'font-weight': 700, fill: '#0f766e' }, g);
      else { H.txt(x + col.w / 2, y + 60 + col.bh + 34, `${n} ${n === 1 ? p.one : p.many}`, { 'font-size': 22, fill: '#33475b' }, g);
        H.txt(x + col.w / 2, y + 60 + col.bh + 66, `= ${comma(n * p.v)}`, { 'font-size': 28, 'font-weight': 700, fill: '#0f766e' }, g); }
    }
  });
}
function box(it, c) { const L = layout(it, c.narrow); return [-16, -16, Math.max(L.W, 360) + 32, L.Ht + 20]; }

function controls(it, c) {
  const ps = places(it), list = [];
  if (c.mode === 'test' && !it.build) return [];
  list.push({ sep: 'Add' });
  ps.forEach(p => list.push({ label: '+ ' + p.one, short: '+' + p.v, act: m => { if (m[p.k] < 30) m[p.k]++; } }));
  list.push({ sep: 'Take away' });
  ps.forEach(p => list.push({ label: '− ' + p.one, short: '−' + p.v, disabled: !it[p.k], act: m => { if (m[p.k]) m[p.k]--; } }));
  {
    list.push({ sep: 'Trade' });
    ps.slice(1).forEach((p, i) => { const up = ps[i]; list.push({ label: `10 ${p.many} → 1 ${up.one}`, short: `10→1 ${up.one}`, disabled: it[p.k] < 10, act: m => { m[p.k] -= 10; m[up.k]++; } }); });
    if (c.mode === 'test') { /* build questions: add, take away and trade only */ }
    else if (it.noH) list.push({ label: 'Show hundreds', act: m => { m.noH = false; } });
    else if (!it.showTh) list.push({ label: 'Show thousands', act: m => { m.showTh = true; } });
  }
  list.push({ label: 'Clear', act: m => { PL.forEach(p => { m[p.k] = 0; }); } });
  return list;
}
function expanded(it) {
  return places(it).filter(p => it[p.k]).map(p => comma(it[p.k] * p.v)).join(' + ') || '0';
}
function teachInfo(it, c) {
  if (!c.labels) return 'Labels are off. Ask the class: <b>what number is this?</b> Tap a rod, flat or big cube to break it into 10 smaller blocks.';
  const v = val(it), extra = places(it).some(p => p.k !== places(it)[0].k && it[p.k] > 9);
  return `<span class="big">${comma(v)}</span> = ${expanded(it)}` + (extra ? ' · <b>A column has more than 9:</b> trade 10 for 1 of the next block.' : '') + ' · <small>Tap a rod, flat or big cube to break it into 10.</small>';
}
function steps(it) {
  const s = places(it).map(p => `Count the ${p.many}: ${it[p.k]} ${it[p.k] === 1 ? p.one : p.many} = <b>${comma(it[p.k] * p.v)}</b>.`);
  s.push(expanded(it).includes('+') ? `Add them: ${expanded(it)} = <b>${comma(val(it))}</b>.` : `Only one kind of block, so the number is <b>${comma(val(it))}</b>.`);
  return s;
}
function parse(raw, it) {
  if (it.build) {
    const v = val(it); if (!v) return { err: 'Use the Add buttons to put blocks on the mat first.' };
    const extra = ['h', 't', 'o'].some(k => it[k] > 9);
    return extra ? { key: v, fmt: 'trade' } : { key: v };
  }
  const s = raw.replace(/[, ](?=\d{3}\b)/g, '');
  if (!/^\d+$/.test(s)) return { err: 'Type a whole number using digits.' };
  return { key: Number(s) };
}
function hint(a, w, it) {
  a = Number(a); w = Number(w);
  if (it.build) return a > w ? 'Too much. Compare each column with the digits of the number, and take some away.' : 'Not enough. Compare each column with the digits of the number, and add some.';
  if (it.regroup) return 'A column with 10 or more is more than one digit: 10 ones make 1 ten, and 10 tens make 1 hundred. Add the values of all the columns.';
  for (const p of places(it)) { const da = Math.floor(a / p.v) % 10, dw = Math.floor(w / p.v) % 10; if (da !== dw) return `Check the ${p.many}: count the ${p.k === 'o' ? 'small cubes' : p.k === 't' ? 'rods' : p.k === 'h' ? 'flats' : 'big cubes'} again.`; }
  return 'Count each column again, biggest blocks first.';
}
const nm = (k, p) => `${k} ${k === 1 ? p.one : p.many}`;
const shown = n => `<span class="m">${nm(Math.floor(n / 100), PL[1])}</span>, <span class="v">${nm(Math.floor(n / 10) % 10, PL[2])}</span>, ${nm(n % 10, PL[3])}`;
function breakdown(it) {
  if (it.build) { const n = it.target; return `${n} = ${shown(n)} = ${Math.floor(n / 100) * 100} + ${(Math.floor(n / 10) % 10) * 10} + ${n % 10}. Use the fewest blocks: no column needs more than 9.`; }
  const parts = places(it).filter(p => it[p.k]).map(p => `${nm(it[p.k], p)} = ${comma(it[p.k] * p.v)}`).join(', ');
  return `${parts}. ${expanded(it).includes('+') ? `Add them: ${expanded(it)} = ` : 'So the number is '}<b>${comma(it.key)}</b>.` + (it.regroup ? ' <span class="hlword">Regrouping:</span> 10 ones make a ten and 10 tens make a hundred, so a column can never show more than 9 in the number.' : '');
}
MathLab.start({
  levels: LEVELS, makeItem, makeTeach, draw, box, controls, teachInfo, steps, parse, hint, breakdown,
  format: it => it.build ? `${shown(it.target).replace(/<[^>]+>/g, '')} (${it.target})` : comma(it.key), fmtShown: true, noInput: it => !!it.build, inputmode: 'numeric', placeholder: () => 'Number',
  fmtHow: f => f === 'trade' ? 'with the fewest blocks: use the Trade buttons to swap 10 ones for a ten and 10 tens for a hundred' : null,
  keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '⌫'],
  solve: it => { const n = it.target; Object.assign(it, { h: Math.floor(n / 100), t: Math.floor(n / 10) % 10, o: n % 10 }); },
  wrong: it => String(it.key === 55 ? 66 : 55),
});
})();
