// ==========================================================
//  MATH LAB - INTEGER CHIPS - V1
//  Amber chips are +1, indigo chips are −1. A + chip and a − chip
//  together make a zero pair (worth 0). Positives sit in the top
//  row and negatives in the bottom row, so zero pairs line up.
//  Teach: add + and − chips, add or remove zero pairs, tap a chip
//         to take it away, step through pairing and counting.
//  Test levels:
//   1 What integer do the chips show?
//   2 Add integers (put two groups together)
//   3 Subtract integers (take away; add zero pairs when needed)
//   4 Multiply integers (equal groups)
// ==========================================================
(function () {
const { H } = MathLab;
const R = 30, SP = 74;
const POS = '#fbbf24', NEG = '#6366f1';
const LEVELS = [
  { name: 'Level 1 · What integer is it?' },
  { name: 'Level 2 · Add integers' },
  { name: 'Level 3 · Subtract integers' },
  { name: 'Level 4 · Multiply integers' },
];
const S = H.sgn, br = n => n < 0 ? `(${S(n)})` : String(n);
const many = (n, s, extra) => Array.from({ length: n }, () => Object.assign({ s }, extra || {}));
const val = it => it.chips.filter(c => !c.gone).reduce((a, c) => a + c.s, 0);

function makeItem(level) {
  if (level === 1) {
    let p, n; do { p = H.ri(0, 9); n = H.ri(0, 9); } while (p + n < 2);
    return { chips: H.shuffle(many(p, 1).concat(many(n, -1))), key: p - n, ask: 'What integer do the chips show? <small>Each zero pair (one + and one −) is worth 0.</small>' };
  }
  if (level === 2) {
    let a, b; do { a = H.ri(-8, 8); b = H.ri(-8, 8); } while (!a || !b || (a > 0 && b > 0 && Math.random() < .7));
    const chips = many(Math.abs(a), Math.sign(a), { grp: 0 }).concat(many(Math.abs(b), Math.sign(b), { grp: 1 }));
    return { chips, a, b, key: a + b, eq: `${S(a)} + ${br(b)}`, ask: `<b>${S(a)} + ${br(b)} = ?</b> <small>Put the two groups together, then take out the zero pairs.</small>` };
  }
  if (level === 3) {
    let a, b; do { a = H.ri(-9, 9); b = H.ri(-9, 9); } while (!b || !a || Math.abs(a - b) > 15 || (a > 0 && b > 0 && a > b && Math.random() < .7));
    const sb = Math.sign(b), have = Math.sign(a) === sb ? Math.abs(a) : 0, need = Math.max(0, Math.abs(b) - have);
    const chips = many(Math.abs(a), Math.sign(a));
    const it = { chips, a, b, need, key: a - b, eq: `${S(a)} − ${br(b)}`, ask: `<b>${S(a)} − ${br(b)} = ?</b> <small>Take away ${br(b)}. If there are not enough to take, add zero pairs first.</small>` };
    return it;
  }
  let n, m; do { n = H.pick([2, 3, 4, -2, -3, -4]); m = H.ri(-5, 5); } while (!m);
  const chips = n > 0 ? [].concat(...Array.from({ length: n }, (_, g) => many(Math.abs(m), Math.sign(m), { grp: g }))) : [];
  return { chips, n, m, key: n * m, eq: `${S(n)} × ${br(m)}`, ask: n > 0 ? `<b>${S(n)} × ${br(m)} = ?</b> <small>${n} groups of ${br(m)}.</small>` : `<b>${S(n)} × ${br(m)} = ?</b> <small>A negative number of groups means take away ${-n} groups of ${br(m)}: start with zero pairs.</small>` };
}
function makeTeach(level) {      // the starting chips of a question, and the question to try in the info line
  const it = makeItem(level);
  it.chips = it.chips.map(c => ({ s: c.s }));
  if (it.eq) it.tryText = level === 3 ? `Try ${it.eq}: start with ${S(it.a)}, add zero pairs if you need them, then take away ${br(it.b)}.`
    : level === 4 ? (it.n > 0 ? `Try ${it.eq}: ${it.n} groups of ${br(it.m)}.` : `Try ${it.eq}: add ${-it.n * Math.abs(it.m)} zero pairs, then take away ${-it.n} groups of ${br(it.m)}.`)
    : `Try ${it.eq}: take out the zero pairs and count what is left.`;
  it.teach = true; delete it.need; delete it.n; delete it.b; delete it.a; return it;
}
// the chips once the subtraction or multiplication is carried out
function revealChips(it) {
  if (it.b !== undefined && it.need !== undefined) {                         // subtract: add zero pairs, cross out |b| chips of b's sign
    const out = it.chips.map(c => ({ s: c.s }));
    for (let i = 0; i < it.need; i++) { out.push({ s: 1, added: true }); out.push({ s: -1, added: true }); }
    let left = Math.abs(it.b); const sb = Math.sign(it.b);
    out.forEach(c => { if (left && c.s === sb) { c.gone = true; left--; } });
    return out;
  }
  if (it.n !== undefined && it.n < 0) {                                      // negative groups: zero pairs, take away the groups
    const k = -it.n * Math.abs(it.m), out = [];
    for (let i = 0; i < k; i++) { out.push({ s: 1, added: true }); out.push({ s: -1, added: true }); }
    let left = k; const sm = Math.sign(it.m);
    out.forEach(c => { if (left && c.s === sm) { c.gone = true; left--; } });
    return out;
  }
  return it.chips;
}

function layout(chips, narrow) {
  const per = narrow ? 7 : 12;
  const rows = [chips.filter(c => c.s > 0), chips.filter(c => c.s < 0)].map(r => r.filter(c => !c.gone).concat(r.filter(c => c.gone)));   // crossed-out chips go to the end
  const out = [], lines = [Math.max(1, Math.ceil(rows[0].length / per)), Math.max(1, Math.ceil(rows[1].length / per))];
  rows.forEach((r, ri) => r.forEach((c, i) => {
    const line = Math.floor(i / per), col = i % per;
    const y = ri === 0 ? line * SP : (lines[0] * SP + 40) + line * SP;
    out.push({ c, x: col * SP + SP / 2, y: y + SP / 2, k: i });
  }));
  return { out, w: Math.min(per, Math.max(rows[0].length, rows[1].length, 4)) * SP, h: (lines[0] + lines[1]) * SP + 40, mid: lines[0] * SP + 20 };
}
function chip(g, x, y, c, tap) {
  const grp = H.el('g', {}, g);
  H.circ(x, y, R, { fill: c.s > 0 ? POS : NEG, stroke: c.s > 0 ? '#92400e' : '#312e81', 'stroke-width': 3, 'stroke-dasharray': c.added ? '7 5' : null, opacity: c.gone ? .35 : 1 }, grp);
  H.txt(x, y + 13, c.s > 0 ? '+' : '−', { 'font-size': 40, 'font-weight': 700, fill: c.s > 0 || c.gone ? (c.s > 0 ? '#3b1d04' : '#312e81') : '#ffffff', opacity: c.gone ? .6 : 1 }, grp);
  if (c.gone) H.path(`M${x - R},${y - R} L${x + R},${y + R} M${x + R},${y - R} L${x - R},${y + R}`, { stroke: '#dc2626', 'stroke-width': 5 }, grp);
  if (tap) H.click(grp, tap);
}
function drawGroups(g, it, c) {      // n groups of m: one row per group
  for (let k = 0; k < it.n; k++) {
    H.rect(-14, k * SP + 2, Math.abs(it.m) * SP + 28, SP - 4, { rx: 34, fill: '#f8fafc', stroke: '#64748b', 'stroke-width': 3 }, g);
    H.txt(-30, k * SP + SP / 2 + 9, 'group ' + (k + 1), { 'font-size': 22, fill: '#5a6b78', 'text-anchor': 'end' }, g);
    for (let i = 0; i < Math.abs(it.m); i++) chip(g, i * SP + SP / 2, k * SP + SP / 2, { s: Math.sign(it.m) });
  }
  if (c.revealed) H.txt(Math.abs(it.m) * SP / 2, it.n * SP + 56, `${it.n} × ${br(it.m)} = ${S(it.key)}`, { 'font-size': 32, 'font-weight': 700, fill: '#0f766e' }, g);
}
function draw(g, it, c) {
  const teach = c.mode === 'teach', show = teach ? c.labels : c.revealed;
  if (!teach && it.n > 0) return drawGroups(g, it, c);
  const chips = teach ? it.chips : c.revealed ? revealChips(it) : it.chips;
  const L = layout(chips, c.narrow);
  H.rect(-20, -20, L.w + 40, L.h + 40, { rx: 16, fill: '#f1f5f9', stroke: '#94a3b8', 'stroke-width': 2 }, g);
  H.line(-10, L.mid, L.w + 10, L.mid, { stroke: '#cbd5e1', 'stroke-width': 2, 'stroke-dasharray': '6 6' }, g);
  // zero pairs: link the k-th + with the k-th − (not crossed out)
  const pairsShown = teach ? (c.step >= 1 || c.labels) : c.revealed;
  const live = L.out.filter(o => !o.c.gone), tops = live.filter(o => o.c.s > 0), bots = live.filter(o => o.c.s < 0), np = Math.min(tops.length, bots.length);
  if (pairsShown) for (let k = 0; k < np; k++) {
    const a = tops[k], b = bots[k];
    H.rect(Math.min(a.x, b.x) - R - 6, a.y - R - 6, Math.abs(a.x - b.x) + 2 * R + 12, b.y - a.y + 2 * R + 12, { rx: R + 6, fill: teach && c.step >= 2 ? '#e2e8f0' : 'none', stroke: '#16a34a', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, g);
  }
  L.out.forEach(o => {
    const dim = teach && c.step >= 2 && (o.c.s > 0 ? tops.indexOf(o) : bots.indexOf(o)) > -1 && (o.c.s > 0 ? tops.indexOf(o) : bots.indexOf(o)) < np;
    chip(g, o.x, o.y, dim ? Object.assign({}, o.c, { gone: true }) : o.c, teach ? () => { it.chips.splice(it.chips.indexOf(o.c), 1); c.redraw(); } : null);
  });
  // group outlines for multiplication (positive groups)
  if (!teach && it.n < 0 && !c.revealed) H.txt(L.w / 2, L.h / 2 - 10, `Take away ${-it.n} groups of ${br(it.m)}`, { 'font-size': 30, 'font-weight': 700, fill: '#33475b' }, g);
  if (!teach && it.a !== undefined && it.b !== undefined && it.need === undefined) {   // addition: label the two groups
    H.txt(L.w / 2, -34, `${S(it.a)} and ${br(it.b)} together`, { 'font-size': 28, 'font-weight': 700, fill: '#33475b' }, g);
  }
  const lastStep = teach && c.step >= 3;
  if (show || lastStep) {
    const v = teach ? val(it) : it.key, p = live.filter(o => o.c.s > 0).length, n = live.filter(o => o.c.s < 0).length;
    const line = `${p} positive, ${n} negative, ${Math.min(p, n)} zero pair${Math.min(p, n) === 1 ? '' : 's'} → ${S(v)}`, bw = Math.max(L.w, c.narrow ? 480 : 700) + 60;
    H.txt(L.w / 2, L.h + 70, line, { 'font-size': Math.min(30, 1.85 * bw / line.length), 'font-weight': 700, fill: '#0f766e' }, g);
  }
}
function box(it, c) {
  if (c.mode === 'test' && it.n > 0) { const w = Math.max(Math.abs(it.m) * SP + 200, 520); return [-160, -30, w, it.n * SP + 110]; }
  const chips = c.mode === 'test' && c.revealed ? revealChips(it) : it.chips;
  const L = layout(chips, c.narrow);
  const w = Math.max(L.w, c.narrow ? 480 : 700);
  return [-40 - (w - L.w) / 2, -80, w + 80, L.h + 180];
}
function controls(it, c) {
  if (c.mode === 'test') return [];
  return [
    { sep: 'Add' },
    { label: '+1 chip', short: '+1', act: m => { if (m.chips.length < 30) m.chips.push({ s: 1 }); } },
    { label: '−1 chip', short: '−1', act: m => { if (m.chips.length < 30) m.chips.push({ s: -1 }); } },
    { label: 'Zero pair', act: m => { if (m.chips.length < 29) m.chips.push({ s: 1 }, { s: -1 }); } },
    { sep: 'Remove' },
    { label: 'One zero pair', short: 'Zero pair', act: m => { const p = m.chips.findIndex(x => x.s > 0), n = m.chips.findIndex(x => x.s < 0); if (p >= 0 && n >= 0) { m.chips.splice(Math.max(p, n), 1); m.chips.splice(Math.min(p, n), 1); } } },
    { label: 'All zero pairs', short: 'All pairs', act: m => { const v = val(m); m.chips = many(Math.abs(v), Math.sign(v) || 1); } },
    { label: 'Clear', act: m => { m.chips = []; } },
  ];
}
function teachInfo(it, c) {
  const tip = ' · <small>Tap a chip to take it away.</small>';
  if (!c.labels) return 'Labels are off. Ask the class: <b>how many zero pairs, and what is left?</b>' + (it.tryText ? ` · ${it.tryText}` : '') + tip;
  const p = it.chips.filter(x => x.s > 0).length, n = it.chips.filter(x => x.s < 0).length;
  return `<span class="big">${p} − ${n} = ${S(val(it))}</span> · ${Math.min(p, n)} zero pair${Math.min(p, n) === 1 ? '' : 's'}` + (it.tryText ? ` · ${it.tryText}` : '') + tip;
}
function steps(it) {
  const p = it.chips.filter(x => x.s > 0).length, n = it.chips.filter(x => x.s < 0).length, z = Math.min(p, n), v = val(it);
  return [`Match each + chip with a − chip: <b>${z}</b> zero pair${z === 1 ? '' : 's'}.`, 'Each zero pair is worth 0, so take them away.', `What is left: <b>${Math.abs(v)}</b> ${v > 0 ? 'positive' : v < 0 ? 'negative' : ''} chip${Math.abs(v) === 1 ? '' : 's'}, so the chips show <b>${S(v)}</b>.`];
}
function parse(raw) {
  const s = raw.replace(/^\+/, '').replace(/^\((.*)\)$/, '$1').replace(/^\+/, '');
  if (!/^-?\d+$/.test(s)) return { err: 'Type an integer using digits (put a minus sign in front of a negative number).' };
  return { key: Number(s) };
}
function hint(a, w, it) {
  a = Number(a); w = Number(w);
  if (a === -w && w) return 'Check the sign: are there more + chips or more − chips left after the zero pairs are taken out?';
  if (it.need !== undefined) return it.need ? `There are not enough ${it.b > 0 ? '+' : '−'} chips to take away ${br(it.b)}. Add ${it.need} zero pair${it.need > 1 ? 's' : ''} first (they are worth 0), then take away.` : `Take ${Math.abs(it.b)} ${it.b > 0 ? '+' : '−'} chips away, then count what is left.`;
  if (it.n !== undefined) return it.n > 0 ? `Count all the chips in the ${it.n} groups.` : `Start with zero pairs, take away ${-it.n} groups of ${br(it.m)}, and count what is left.`;
  return 'Match each + with a − (zero pairs are worth 0), then count what is left.';
}
function breakdown(it) {
  if (it.need !== undefined) {
    return `Start with ${S(it.a)}.${it.need ? ` There are not enough ${it.b > 0 ? '+' : '−'} chips, so add <span class="m">${it.need} zero pair${it.need > 1 ? 's' : ''}</span> (dashed chips, worth 0).` : ''} Take away <span class="v">${Math.abs(it.b)} ${it.b > 0 ? '+' : '−'} chips</span> (crossed out). What is left: <b>${it.eq} = ${S(it.key)}</b>.` + (it.b < 0 ? ` Same as ${S(it.a)} + ${-it.b}.` : '');
  }
  if (it.n !== undefined) return it.n > 0 ? `${it.n} groups of ${br(it.m)}: ${Array(it.n).fill(br(it.m)).join(' + ')} = <b>${S(it.key)}</b>.` : `Start with ${-it.n * Math.abs(it.m)} zero pairs (worth 0). Take away ${-it.n} groups of ${br(it.m)} (crossed out). What is left: <b>${it.eq} = ${S(it.key)}</b>.`;
  const p = it.chips.filter(x => x.s > 0).length, n = it.chips.filter(x => x.s < 0).length;
  return `<span class="m">${p} positive</span> and <span class="v">${n} negative</span> chips: ${Math.min(p, n)} zero pair${Math.min(p, n) === 1 ? '' : 's'} are worth 0, leaving ${Math.abs(p - n)} ${p > n ? 'positive' : p < n ? 'negative' : ''} → <b>${it.eq ? it.eq + ' = ' : ''}${S(it.key)}</b>.`;
}
MathLab.start({
  levels: LEVELS, makeItem, makeTeach, draw, box, controls, teachInfo, steps, parse, hint, breakdown,
  format: it => S(it.key), inputmode: 'text', placeholder: () => 'Integer',
  keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '−', '⌫'],
  answer: it => String(it.key), wrong: it => String(it.key === 7 ? 8 : 7),
});
})();
