// ==========================================================
//  MATH LAB - CASH REGISTER - V1
//  A till: a customer brings items to the counter, they are scanned
//  onto the receipt, the customer pays, and the student makes change
//  from an open cash drawer (bills at the back, coins at the front).
//  All money is kept in whole cents (integers), never decimals.
//  Uses money.js (coin and bill pictures, rounding, best change) and
//  card.js (the card terminal). Runs on the Math Lab engine (mathlab.js).
//  Test levels:
//   1 Whole-dollar totals, paid with $5, $10 or $20
//   2 Totals in quarters (25¢), sometimes an awkward mix of cash
//   3 Any 5¢ total, big bills ($20, $50, $100)
//   4 Cash rounding (no pennies): the student types the cash total; some card payments
//   5 Manitoba taxes (GST 5% + PST 7%) and cash rounding; debit with cash back
//   6 A drawer that runs low, customers who add coins for simpler change,
//     and counting the change back to the customer
//  Teach: pick the items and what the customer pays, build the change,
//  Show best change, Count it back, Next step, Pay by card.
// ==========================================================
import { DENOMS, moneySVG, moneySize, formatCents, cashRound, bestChange, countPieces, totalCents } from './money.js';
import { startCardPayment } from './card.js';

const BY = Object.fromEntries(DENOMS.map(d => [d.id, d]));
const BILLS = DENOMS.filter(d => d.kind === 'bill'), COINS = DENOMS.filter(d => d.kind === 'coin');
const $f = c => formatCents(c);
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- the store's items ----------
// [name, price in cents, taxable (GST + PST), picture, colour, group]
// CHECK: Manitoba tax status. Basic groceries (milk, bread, eggs, fruit, vegetables, cheese, rice,
// pasta, yogurt, peanut butter, oatmeal) are zero-rated for GST and exempt from Manitoba PST (RST).
// Snacks, candy, pop and sports drinks are taxed (GST and PST). Hardware is taxed.
// CHECK: school supplies are marked taxable for both GST and PST here; Rory should confirm whether
// Manitoba RST exempts any basic school supplies before using Level 5 with a class.
export const CATALOGUE = [
  ['Bag of chips', 449, true, 'bag', '#e0a21b', 'Snacks'],
  ['Chocolate bar', 189, true, 'bar', '#6b3f22', 'Snacks'],
  ['Can of pop', 149, true, 'can', '#d6453d', 'Snacks'],
  ['Sports drink', 279, true, 'bottle', '#2f8fd0', 'Snacks'],
  ['Granola bars', 429, true, 'box', '#c98b3a', 'Snacks'],
  ['Pack of gum', 199, true, 'bar', '#3fae8c', 'Snacks'],
  ['Bag of candy', 349, true, 'bag', '#d94f9b', 'Snacks'],
  ['Pencils, 12 pack', 349, true, 'pencils', '#f2c230', 'School supplies'],
  ['Notebook', 229, true, 'book', '#3b7dd8', 'School supplies'],
  ['Ruler, 30 cm', 199, true, 'ruler', '#e9d8a6', 'School supplies'],
  ['Eraser', 99, true, 'block', '#f4a6b8', 'School supplies'],
  ['Glue stick', 149, true, 'stick', '#7c4ad6', 'School supplies'],
  ['Binder', 599, true, 'book', '#7c4ad6', 'School supplies'],
  ['Calculator', 1299, true, 'calc', '#374151', 'School supplies'],
  ['Pens, 4 pack', 449, true, 'pencils', '#2c3e9e', 'School supplies'],
  ['Graph paper pad', 479, true, 'book', '#7fb069', 'School supplies'],
  ['Duct tape', 799, true, 'roll', '#9aa3ab', 'Hardware'],
  ['Box of screws', 549, true, 'box', '#8a6a3c', 'Hardware'],
  ['Light bulb', 499, true, 'bulb', '#ffe27a', 'Hardware'],
  ['AA batteries, 4 pack', 899, true, 'box', '#334155', 'Hardware'],
  ['Hammer', 1699, true, 'tool', '#b5532d', 'Hardware'],
  ['Paint brush', 629, true, 'brush', '#2f6f9f', 'Hardware'],
  ['Measuring tape', 1199, true, 'roll', '#f2c230', 'Hardware'],
  ['Zip ties', 449, true, 'bag', '#4b5563', 'Hardware'],
  ['Milk, 2 L', 549, false, 'carton', '#3b82f6', 'Groceries'],
  ['Loaf of bread', 379, false, 'loaf', '#d9a05b', 'Groceries'],
  ['Dozen eggs', 469, false, 'eggs', '#e7d8c0', 'Groceries'],
  ['Bananas', 219, false, 'banana', '#f2cd3a', 'Groceries'],
  ['Bag of apples', 599, false, 'fruit', '#d23a32', 'Groceries'],
  ['Block of cheese', 799, false, 'cheese', '#f2c14e', 'Groceries'],
  ['Rice, 2 kg', 649, false, 'bag', '#efe9d8', 'Groceries'],
  ['Pasta', 299, false, 'box', '#e8b04a', 'Groceries'],
  ['Carrots', 249, false, 'bag', '#f08a24', 'Groceries'],
  ['Yogurt', 429, false, 'tub', '#c4b5fd', 'Groceries'],
  ['Peanut butter', 579, false, 'tub', '#b9773b', 'Groceries'],
  ['Oatmeal', 499, false, 'box', '#c79a5b', 'Groceries'],
].map(([name, cents, tax, pic, col, group], i) => ({ i, name, cents, tax, pic, col, group }));

// price on the shelf for a level: whole dollars, quarters, 5¢, then real prices
export function priceFor(item, level) {
  const c = item.cents;
  if (level === 1) return Math.max(100, Math.round(c / 100) * 100);
  if (level === 2) return Math.max(25, Math.round(c / 25) * 25);
  if (level === 3) return Math.max(5, Math.round(c / 5) * 5);
  return c;
}
// Manitoba: GST 5% and PST 7% on the taxable items, each rounded to the nearest cent (half a cent rounds up)
export const GST = 5, PST = 7;
export const pctOf = (cents, pct) => Math.floor((cents * pct + 50) / 100);
export function totals(lines, level) {
  const tax = level >= 5, round = level >= 4;
  const sub = lines.reduce((a, l) => a + l.cents, 0), taxable = tax ? lines.filter(l => l.tax).reduce((a, l) => a + l.cents, 0) : 0;
  const gst = tax ? pctOf(taxable, GST) : 0, pst = tax ? pctOf(taxable, PST) : 0, total = sub + gst + pst;
  return { sub, taxable, gst, pst, total, cashTotal: round ? cashRound(total) : total, tax, round };
}
// the classic rounding rule, in words, for a total
export function roundWords(total) {
  const d = total % 10, r = cashRound(total);
  if (d === 0 || d === 5) return `${$f(total)} already ends in ${d}, so it stays ${$f(r)}.`;
  const how = d <= 2 ? 'rounds down to 0' : d <= 4 ? 'rounds up to 5' : d <= 7 ? 'rounds down to 5' : 'rounds up to the next 10¢';
  return `${$f(total)} ends in ${d}, and ${d} ${how}: <b>${$f(r)}</b>.`;
}
export const ROUND_RULE = 'Cash rounding (no pennies): look at the last digit of the cents. 1 or 2: round down to 0. 3 or 4: round up to 5. 6 or 7: round down to 5. 8 or 9: round up to the next 10¢. 0 and 5 stay. Cards are not rounded: they pay the exact total.';

// change as a list of ids <-> a map
export const sameMap = (a, b) => DENOMS.every(d => ((a || {})[d.id] || 0) === ((b || {})[d.id] || 0));
export const toMap = ids => ids.reduce((m, id) => (m[id] = (m[id] || 0) + 1, m), {});
export const sumIds = ids => ids.reduce((a, id) => a + BY[id].cents, 0);
export const fromMap = (map, desc = true) => map ? DENOMS.slice()[desc ? 'reverse' : 'slice']().flatMap(d => Array(map[d.id] || 0).fill(d.id)) : [];
// grade a pile of change: right total? fewest pieces (with what is in the drawer)?
export function gradeChange(ids, due, drawer) {
  const sum = sumIds(ids), best = bestChange(due, drawer), bp = best ? countPieces(best) : null;
  const fits = Object.entries(toMap(ids)).every(([id, k]) => !drawer || (drawer[id] || 0) >= k);
  return { sum, ok: sum === due && fits, best, bestPieces: bp, pieces: ids.length, isBest: sum === due && fits && bp !== null && ids.length <= bp };
}
// count it back: start at the total and add the pieces, smallest first
export function countUp(start, ids) { const out = [start]; let s = start; ids.forEach(id => { s += BY[id].cents; out.push(s); }); return out; }
export const countOk = ids => ids.every((id, i) => !i || BY[id].cents >= BY[ids[i - 1]].cents);
export function parseMoney(raw) {
  const s = String(raw).trim().replace(/^\$\s*/, '').replace(/\s+/g, '').replace(/,(?=\d{3}(\D|$))/g, '');
  const m = s.match(/^(\d*)(?:\.(\d{0,2}))?$/);
  if (!m || (!m[1] && !m[2])) return null;
  return Number(m[1] || 0) * 100 + Number(((m[2] || '') + '00').slice(0, 2));
}
export const bestText = map => map ? fromMap(map).map(id => BY[id].label).join(' + ') + ` (${countPieces(map)} piece${countPieces(map) === 1 ? '' : 's'})` : 'not possible with this drawer';
const nameOf = id => `${BY[id].kind === 'bill' ? BY[id].label + ' bill' : BY[id].name + ' (' + BY[id].label + ')'}`;

// ---------- the drawer ----------
export const FULL_DRAWER = { c5: 20, c10: 20, c25: 20, c100: 12, c200: 10, b5: 8, b10: 6, b20: 4, b50: 1, b100: 0 };
// make one or two trays run low so the usual best change can't be made (Level 6)
export function limitDrawer(due, drawer) {
  const free = bestChange(due, null);
  const used = Object.keys(free || {}).filter(id => free[id] > 0);
  for (let t = 0; t < 30; t++) {
    const d = Object.assign({}, drawer), id = pick(used);
    d[id] = Math.max(0, free[id] - ri(1, 2));
    if (Math.random() < 0.5) { const o = pick(DENOMS.filter(x => x.cents < 5000 && x.id !== id)).id; d[o] = Math.min(d[o], ri(0, 2)); }
    const b = bestChange(due, d);
    if (b && !sameMap(b, free)) return d;
  }
  return null;
}

// ---------- making a question ----------
const ITEMS_N = { 1: [1, 3], 2: [2, 3], 3: [2, 4], 4: [2, 4], 5: [2, 5], 6: [2, 4] };
function pickLines(level) {
  const n = ri(...ITEMS_N[level]);
  for (let t = 0; t < 50; t++) {
    const lines = shuffle(CATALOGUE.slice()).slice(0, n).map(c => ({ i: c.i, name: c.name, cents: priceFor(c, level), tax: c.tax, pic: c.pic, col: c.col }));
    if (level === 5 && Math.random() < 0.8 && !(lines.some(l => l.tax) && lines.some(l => !l.tax))) continue;   // mostly a mix of taxed and not taxed
    return lines;
  }
  return null;
}
function chooseBill(level, due) {
  const vals = (level <= 2 ? [500, 1000, 2000] : [500, 1000, 2000, 5000, 10000]).filter(v => v > due);
  if (!vals.length) return null;
  if (level === 3 && Math.random() < 0.6) { const big = vals.filter(v => v >= 2000); if (big.length) return pick(big); }
  const r = Math.random(); return vals[r < 0.5 || vals.length === 1 ? 0 : r < 0.8 || vals.length === 2 ? 1 : 2];
}
function customer() {
  return { skin: pick(['#f6d3b3', '#eec19a', '#d9a273', '#b57b4f', '#8d5a3b', '#5e3b26']), hair: pick(['short', 'long', 'bun', 'curly', 'bald', 'pony', 'scarf', 'spiky']),
    hairCol: pick(['#2b1d14', '#4a3020', '#7a4b26', '#c08a3e', '#e3c27a', '#1b1b1b', '#a3402a']), shirt: pick(['#2563eb', '#16a34a', '#dc2626', '#9333ea', '#ea580c', '#0891b2', '#db2777', '#4b5563', '#ca8a04']),
    glasses: Math.random() < 0.3, older: Math.random() < 0.2, cap: Math.random() < 0.15, scarfCol: pick(['#0f766e', '#7c3aed', '#be123c', '#1d4ed8', '#4b5563']) };
}
const tenderMap = (bill, coins) => { const m = { ['b' + bill / 100]: 1 }; if (coins) Object.entries(bestChange(coins, null)).forEach(([id, k]) => { m[id] = (m[id] || 0) + k; }); return m; };
const coinWords = map => fromMap(map).filter(id => BY[id].kind === 'coin').map(id => 'a ' + BY[id].name).join(' and ');
export function makeQuestion(level, card, refund) {
  for (let guard = 0; guard < 400; guard++) {
    const lines = pickLines(level); if (!lines) continue;
    const t = totals(lines, level);
    if (level === 1 && t.total >= 2000) continue;
    if (level === 2 && t.total >= 2000) continue;
    if (t.total >= 9500 || t.total < 100) continue;
    if (level === 4 && !card && t.total % 5 === 0 && Math.random() < 0.85) continue;   // Level 4 cash: mostly totals that need rounding
    const q = { level, lines, ...t, drawer: Object.assign({}, FULL_DRAWER), cust: customer(), change: [], order: [], scan: 0, uid: Math.random().toString(36).slice(2) };
    if (card) {
      q.pay = 'card'; q.phases = level >= 6 ? ['card'] : ['cardAmt', 'card']; q.ph = 0; q.say = pick(["I'll pay by card.", 'Card, please.', 'Can I pay with my card?']);
      if (refund && level >= 6) { q.refund = true; q.say = "I'd like to return these, please. I paid by card. Here's my receipt."; }
      return q;
    }
    if (!cashSetup(q, level)) continue;
    return q;
  }
  return null;
}
// the customer pays cash: choose the bill (and any coins) and check the drawer can make the change
export function cashSetup(q, level) {
  q.pay = 'cash';
  const bill = chooseBill(level, q.cashTotal); if (!bill) return false;
  let tender = tenderMap(bill), kind = 'plain';
  const cents = q.cashTotal % 100;
  if (level >= 2 && level <= 5 && cents && Math.random() < 0.25 && bill - (q.cashTotal - cents) > 0) { tender = tenderMap(bill, cents); kind = 'awkward'; }
  if (level === 6 && Math.random() < 0.7) {           // the customer adds coins so the change is simpler
    const due0 = bill - q.cashTotal, p0 = countPieces(bestChange(due0, null));
    let bestE = null, bp = p0;
    [5, 10, 15, 20, 25, 30, 35, 50, 75, 100].forEach(e => { const b = bestChange(due0 + e, null), cp = countPieces(bestChange(e, null)); if (b && cp <= 2 && countPieces(b) + 1 < bp) { bp = countPieces(b) + 1; bestE = e; } });
    if (bestE) { tender = tenderMap(bill, bestE); kind = 'extra'; }
  }
  q.tender = tender; q.tenderCents = totalCents(tender); q.tenderKind = kind;
  const due = q.tenderCents - q.cashTotal; if (due <= 0) return false;
  if (level === 6) { const d = limitDrawer(due, q.drawer); if (!d) return false; q.drawer = d; }
  if (!bestChange(due, q.drawer)) return false;
  q.phases = level <= 3 ? ['change'] : level <= 5 ? ['total', 'change'] : ['change', 'count'];
  q.ph = 0;
  const bl = BY['b' + bill / 100].label;
  q.say = kind === 'extra' ? `Here's ${bl}… oh, and ${coinWords(tender)}. That should make the change easier.`
    : kind === 'awkward' ? `Here's ${$f(q.tenderCents)}.`
    : bill >= 5000 && q.cashTotal < 2000 ? `Sorry, can you break a ${bl} bill?` : pick([`Here's ${bl}.`, 'Here you go.', `I have a ${bl} bill.`]);
  return true;
}
export const phaseOf = q => q.phases[q.ph];
export function dueOf(q) { return phaseOf(q) === 'cashback' ? q.cashback : (q.tenderCents || 0) - q.cashTotal; }

// ======================= the page (browser only) =======================
if (typeof window !== 'undefined' && window.MathLab) {
const { H } = MathLab;
const MONO = '"Courier New", Courier, monospace';
let API = null, cardHost = null, cardInner = null, cardRun = null, scanTimer = null, focusK = null;
const keyAct = new Map();
const fast = /[?&]fast=1/.test(location.search) || matchMedia('(prefers-reduced-motion: reduce)').matches;

const LEVELS = [
  { name: 'Level 1 · Whole dollars' },
  { name: 'Level 2 · Quarters' },
  { name: 'Level 3 · Any 5¢ total, big bills' },
  { name: 'Level 4 · Cash rounding' },
  { name: 'Level 5 · Manitoba taxes' },
  { name: 'Level 6 · Low drawer, count it back' },
];

// ---------- money pictures ----------
const svgCache = new Map();
function money(g, id, x, y, scale) {
  const key = id + '|' + scale; let s = svgCache.get(key);
  if (!s) { s = moneySVG(id, { scale }); svgCache.set(key, s); }
  const grp = H.el('g', {}, g); grp.innerHTML = s;
  const el = grp.querySelector('svg'), sz = moneySize(id, scale);
  if (el) { el.setAttribute('x', x); el.setAttribute('y', y); el.setAttribute('width', sz.w); el.setAttribute('height', sz.h); el.setAttribute('overflow', 'visible'); }
  return grp;
}
function focusable(node, k, label, fn) {
  node.setAttribute('tabindex', '0'); node.setAttribute('role', 'button'); node.setAttribute('aria-label', label); node.dataset.k = k;
  H.click(node, () => { focusK = document.activeElement === node ? k : null; fn(); });
  keyAct.set(k, fn);
}

// ---------- people and things ----------
function person(g, cx, by, p) {
  const s = p.skin, hc = p.older ? '#b8b8b8' : p.hairCol;
  if (p.hair === 'long') H.path(`M${cx - 44},${by - 140} Q${cx - 52},${by - 70} ${cx - 40},${by - 70} L${cx + 40},${by - 70} Q${cx + 52},${by - 70} ${cx + 44},${by - 140} Z`, { fill: hc, stroke: 'none' }, g);
  if (p.hair === 'pony') H.path(`M${cx + 34},${by - 150} q30,10 22,60 q-12,-8 -24,-30 Z`, { fill: hc, stroke: 'none' }, g);
  if (p.hair === 'scarf') H.path(`M${cx - 48},${by - 128} Q${cx - 52},${by - 186} ${cx},${by - 190} Q${cx + 52},${by - 186} ${cx + 48},${by - 128} L${cx + 56},${by - 80} L${cx - 56},${by - 80} Z`, { fill: p.scarfCol, stroke: 'none' }, g);
  H.path(`M${cx - 70},${by} L${cx - 66},${by - 70} Q${cx},${by - 96} ${cx + 66},${by - 70} L${cx + 70},${by} Z`, { fill: p.shirt, stroke: '#1f2937', 'stroke-width': 2 }, g);   // shoulders
  H.rect(cx - 12, by - 100, 24, 22, { fill: s }, g);   // neck
  H.circ(cx, by - 140, 42, { fill: s, stroke: '#3b2a20', 'stroke-width': 1.5 }, g);   // head
  if (p.hair === 'scarf') H.path(`M${cx - 44},${by - 150} Q${cx},${by - 196} ${cx + 44},${by - 150} Q${cx + 40},${by - 176} ${cx},${by - 184} Q${cx - 40},${by - 176} ${cx - 44},${by - 150} Z`, { fill: p.scarfCol, stroke: 'none' }, g);
  else if (p.hair === 'short' || p.hair === 'long' || p.hair === 'pony') H.path(`M${cx - 43},${by - 142} Q${cx - 40},${by - 192} ${cx + 4},${by - 186} Q${cx + 46},${by - 184} ${cx + 43},${by - 142} Q${cx + 20},${by - 168} ${cx - 43},${by - 142} Z`, { fill: hc, stroke: 'none' }, g);
  else if (p.hair === 'bun') { H.path(`M${cx - 43},${by - 142} Q${cx - 40},${by - 190} ${cx},${by - 184} Q${cx + 40},${by - 190} ${cx + 43},${by - 142} Q${cx},${by - 166} ${cx - 43},${by - 142} Z`, { fill: hc, stroke: 'none' }, g); H.circ(cx, by - 190, 15, { fill: hc }, g); }
  else if (p.hair === 'curly') for (let a = -4; a <= 4; a++) H.circ(cx + a * 10.5, by - 176 + Math.abs(a) * Math.abs(a) * 1.6, 13, { fill: hc }, g);
  else if (p.hair === 'spiky') H.path(`M${cx - 42},${by - 146} L${cx - 36},${by - 186} L${cx - 22},${by - 172} L${cx - 10},${by - 194} L${cx + 4},${by - 174} L${cx + 18},${by - 192} L${cx + 28},${by - 172} L${cx + 42},${by - 182} L${cx + 42},${by - 146} Q${cx},${by - 164} ${cx - 42},${by - 146} Z`, { fill: hc, stroke: 'none' }, g);
  if (p.cap && p.hair !== 'scarf') { H.path(`M${cx - 44},${by - 152} Q${cx},${by - 204} ${cx + 44},${by - 152} Z`, { fill: p.shirt, stroke: '#1f2937', 'stroke-width': 1.5 }, g); H.path(`M${cx + 10},${by - 154} L${cx + 70},${by - 150}`, { stroke: '#1f2937', 'stroke-width': 6 }, g); }
  H.circ(cx - 15, by - 142, 4.5, { fill: '#1f2937' }, g); H.circ(cx + 15, by - 142, 4.5, { fill: '#1f2937' }, g);
  if (p.glasses) { H.circ(cx - 15, by - 142, 11, { fill: 'none', stroke: '#1f2937', 'stroke-width': 2.5 }, g); H.circ(cx + 15, by - 142, 11, { fill: 'none', stroke: '#1f2937', 'stroke-width': 2.5 }, g); H.line(cx - 4, by - 143, cx + 4, by - 143, { 'stroke-width': 2.5 }, g); }
  H.path(`M${cx - 14},${by - 120} Q${cx},${by - 108} ${cx + 14},${by - 120}`, { stroke: '#7c2d12', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
  H.circ(cx - 26, by - 126, 6, { fill: '#f87171', opacity: .25 }, g); H.circ(cx + 26, by - 126, 6, { fill: '#f87171', opacity: .25 }, g);
}
function icon(g, pic, x, b, col, k = 1) {      // a store item standing on the counter: centre x, bottom b
  const G = H.el('g', { transform: `translate(${x},${b}) scale(${k})` }, g), st = { stroke: '#1f2937', 'stroke-width': 2 };
  const R = (x0, y0, w, h, f, rx = 3) => H.rect(x0, y0, w, h, Object.assign({ fill: f, rx }, st), G);
  switch (pic) {
    case 'bag': H.path('M-24,0 L-28,-58 L-22,-64 L-14,-58 L-6,-64 L2,-58 L10,-64 L18,-58 L24,-64 L28,-58 L24,0 Z', Object.assign({ fill: col }, st), G); H.rect(-18, -40, 36, 14, { fill: '#ffffffaa', rx: 3 }, G); break;
    case 'bar': R(-30, -22, 60, 22, col); H.rect(-12, -22, 24, 22, { fill: '#ffffff66' }, G); break;
    case 'can': R(-16, -52, 32, 52, col, 5); H.rect(-16, -36, 32, 12, { fill: '#ffffffaa' }, G); break;
    case 'bottle': H.path('M-14,0 L-14,-40 Q-14,-50 -6,-54 L-6,-66 L6,-66 L6,-54 Q14,-50 14,-40 L14,0 Z', Object.assign({ fill: col }, st), G); R(-8, -72, 16, 7, '#f8fafc', 2); H.rect(-14, -32, 28, 12, { fill: '#ffffffaa' }, G); break;
    case 'box': R(-22, -60, 44, 60, col); H.path('M22,-60 L30,-66 L30,-6 L22,0', Object.assign({ fill: '#00000022' }, st), G); H.rect(-14, -44, 28, 16, { fill: '#ffffffaa', rx: 2 }, G); break;
    case 'book': R(-22, -58, 44, 58, col, 2); H.line(-14, -58, -14, 0, { stroke: '#1f2937', 'stroke-width': 2 }, G); H.rect(-8, -46, 24, 10, { fill: '#ffffffcc' }, G); break;
    case 'pencils': for (let i = 0; i < 4; i++) { H.rect(-20 + i * 11, -56, 9, 50, { fill: col, stroke: '#1f2937', 'stroke-width': 1.5 }, G); H.path(`M${-20 + i * 11},-56 L${-15.5 + i * 11},-66 L${-11 + i * 11},-56 Z`, { fill: '#f5deb3', stroke: '#1f2937', 'stroke-width': 1.5 }, G); } H.rect(-24, -22, 48, 22, { fill: '#e5e7eb', stroke: '#1f2937', 'stroke-width': 2, rx: 2 }, G); break;
    case 'ruler': R(-40, -14, 80, 14, col, 2); for (let i = -36; i <= 36; i += 6) H.line(i, -14, i, i % 12 ? -9 : -5, { 'stroke-width': 1.2 }, G); break;
    case 'block': R(-18, -16, 36, 16, col, 4); break;
    case 'stick': R(-9, -48, 18, 48, col, 4); R(-9, -56, 18, 10, '#f8fafc', 3); break;
    case 'calc': R(-22, -56, 44, 56, col, 5); H.rect(-16, -50, 32, 12, { fill: '#c7f9cc' }, G); for (let r = 0; r < 3; r++) for (let c2 = 0; c2 < 3; c2++) H.rect(-15 + c2 * 11, -32 + r * 10, 8, 7, { fill: '#e5e7eb', rx: 1 }, G); break;
    case 'roll': H.circ(0, -26, 26, Object.assign({ fill: col }, st), G); H.circ(0, -26, 11, Object.assign({ fill: '#f8fafc' }, st), G); break;
    case 'bulb': H.circ(0, -40, 20, Object.assign({ fill: col }, st), G); R(-9, -22, 18, 20, '#9ca3af', 2); break;
    case 'tool': R(-4, -62, 8, 62, '#c08a3e', 2); R(-22, -70, 44, 14, col, 3); break;
    case 'brush': R(-4, -64, 8, 36, '#c08a3e', 2); R(-12, -30, 24, 12, '#9ca3af', 1); R(-12, -18, 24, 18, col, 2); break;
    case 'carton': H.path('M-20,0 L-20,-48 L0,-64 L20,-48 L20,0 Z', Object.assign({ fill: '#f8fafc' }, st), G); H.rect(-20, -30, 40, 16, { fill: col }, G); break;
    case 'loaf': H.path('M-32,0 L-32,-22 Q-32,-44 0,-44 Q32,-44 32,-22 L32,0 Z', Object.assign({ fill: col }, st), G); break;
    case 'eggs': R(-34, -20, 68, 20, col, 3); for (let i = 0; i < 6; i++) H.circ(-28 + i * 11.2, -22, 5.5, { fill: '#fff7ed', stroke: '#1f2937', 'stroke-width': 1 }, G); break;
    case 'banana': H.path('M-30,-30 Q0,10 30,-34 Q22,-12 0,-6 Q-22,-8 -30,-30 Z', Object.assign({ fill: col }, st), G); break;
    case 'fruit': [[-14, -16], [14, -16], [0, -38]].forEach(([a, b2]) => H.circ(a, b2, 15, Object.assign({ fill: col }, st), G)); break;
    case 'cheese': H.path('M-30,0 L-30,-26 L30,-40 L30,0 Z', Object.assign({ fill: col }, st), G); H.circ(-8, -12, 4, { fill: '#d9a521' }, G); H.circ(12, -20, 5, { fill: '#d9a521' }, G); break;
    case 'tub': R(-24, -38, 48, 38, col, 6); R(-27, -44, 54, 9, '#f8fafc', 3); break;
  }
}
function bubble(g, x, y, w, text, fs) {
  const words = text.split(' '), lines = [''], maxc = Math.floor((w - 24) / (fs * 0.52));
  words.forEach(wd => { if ((lines[lines.length - 1] + ' ' + wd).trim().length > maxc) lines.push(wd); else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + wd).trim(); });
  const h = lines.length * fs * 1.25 + 18;
  H.rect(x, y, w, h, { rx: 14, fill: '#ffffff', stroke: '#64748b', 'stroke-width': 2 }, g);
  H.path(`M${x + 18},${y + h - 8} L${x - 16},${y + h + 18} L${x + 34},${y + h - 2}`, { fill: '#ffffff', stroke: '#64748b', 'stroke-width': 2 }, g);
  H.rect(x + 14, y + h - 10, 24, 10, { fill: '#ffffff' }, g);
  lines.forEach((l, i) => H.txt(x + 14, y + 12 + fs * (i + 1) * 1.2 - 4, l, { 'font-size': fs, 'text-anchor': 'start', fill: '#1f2937' }, g));
  return h;
}

// ---------- layout ----------
function receiptRows(it, c) {
  const teach = c.mode === 'teach', rows = [], sc = Math.min(it.scan === undefined ? 99 : it.scan, it.lines.length), done = sc >= it.lines.length;
  const V = vis(it, c), q = '?';
  it.lines.slice(0, sc).forEach(l => rows.push({ l: l.name, r: $f(l.cents), t: it.tax && l.tax }));
  if (!it.lines.length) rows.push({ l: '(no items yet)', r: '', dim: true });
  if (!done) return rows;
  rows.push({ rule: true });
  if (it.tax) { rows.push({ l: 'Subtotal', r: $f(it.sub) }); rows.push({ l: 'GST 5%', r: $f(it.gst) }); rows.push({ l: 'PST 7%', r: $f(it.pst) }); }
  rows.push({ l: 'TOTAL', r: V.total ? $f(it.total) : q, b: true, q: !V.total });
  const card = it.pay === 'card';
  if (it.round && !card) rows.push({ l: 'Cash total (rounded)', r: V.cash ? $f(it.cashTotal) : q, b: true, q: !V.cash });
  if (card) {
    const r = it.cardRes;
    if (it.refund) rows.push({ l: 'REFUND to card', r: r && r.paid ? '−' + $f(it.total) : '…', b: true });
    else rows.push({ l: r ? (r.method === 'credit' ? 'Credit card' : 'Debit card') : 'Card', r: r && r.paid ? $f(it.total) : '…' });
    if (it.cashback) { rows.push({ l: 'Cash back', r: $f(it.cashback) }); rows.push({ l: 'Cash to hand over', r: V.change ? $f(it.cashback) : q, b: true, q: !V.change }); }
  } else if (it.tenderCents) {
    rows.push({ l: 'Cash paid', r: $f(it.tenderCents) });
    const due = it.tenderCents - it.cashTotal;
    rows.push({ l: 'Change', r: due < 0 ? 'not enough' : V.change ? $f(due) : q, b: true, q: !V.change && due >= 0 });
  }
  return rows;
}
function vis(it, c) {
  if (c.mode === 'teach') {
    if (c.labels) return { total: true, cash: true, change: true };
    const pre = preSteps(it).length;
    const t = it.tax ? 2 : 1;
    return { total: c.step >= t, cash: c.step >= t + (it.round ? 1 : 0), change: c.step >= pre };
  }
  const rev = c.revealed, past = n => it.phases.indexOf(n) > -1 && it.ph > it.phases.indexOf(n);
  return { total: rev || it.level !== 5 || past('total') || past('cardAmt'), cash: rev || it.level === 6 || past('total'), change: it.state !== 'todo' };
}
function layout(it, c) {
  if (!c.narrow) {
    const n = receiptRows(it, c).length;
    return { W: 1500, H: 640, scene: { x: 0, y: 0, w: 1000, h: 280 }, drawer: { x: 0, y: 292, w: 1000, h: 348 }, receipt: { x: 1016, y: 0, w: 484, h: 340, fs: 19, lh: Math.min(25, 268 / Math.max(n, 1)) }, mat: { x: 1016, y: 352, w: 484, h: 288 } };
  }
  const n = receiptRows(it, c).length, rh = 76 + Math.max(n, 3) * 36 + 10;
  const r = { x: 0, y: 312, w: 760, h: rh, fs: 26, lh: 36 }, d = { x: 0, y: r.y + rh + 12, w: 760, h: 326 }, m = { x: 0, y: d.y + d.h + 12, w: 760, h: 320 };
  return { W: 760, H: m.y + m.h, scene: { x: 0, y: 0, w: 760, h: 300 }, receipt: r, drawer: d, mat: m };
}

// ---------- drawing ----------
function canTake(it, c) {
  if (c.mode === 'teach') return !c.step;
  const ph = phaseOf(it); return it.state === 'todo' && (ph === 'change' || ph === 'cashback');
}
function drawScene(g, it, c, A) {
  const { x, y, w, h } = A, nar = c.narrow, top = y + h - 58;
  H.rect(x, y, w, h, { fill: '#e8f1f7', rx: 10 }, g);
  for (let i = 0; i < 4; i++) H.rect(x + 20 + i * (w / 4), y + 10, w / 4 - 40, 8, { fill: '#cfe0ec', rx: 4 }, g);   // shelves on the wall
  person(g, x + (nar ? 92 : 110), top + 12, it.cust || {});
  H.rect(x, top, w, 58, { fill: '#a16207', rx: 6 }, g); H.rect(x, top, w, 10, { fill: '#ca8a04', rx: 4 }, g);
  // speech
  const say = c.mode === 'teach' ? teachSay(it) : it.say;
  if (say) bubble(g, x + (nar ? 190 : 214), y + 12, nar ? 560 : 380, say, nar ? 25 : 20);
  // items on the counter (a tick once scanned)
  const show = it.lines.slice(0, nar ? 3 : 5), ix0 = x + (nar ? 214 : 254), step = nar ? 74 : 72, sc = it.scan === undefined ? 99 : it.scan;
  show.forEach((l, i) => { icon(g, l.pic, ix0 + i * step, top + 4, l.col, nar ? .9 : 1); if (i < sc) { H.circ(ix0 + i * step + 22, top - 62, 11, { fill: '#16a34a' }, g); H.path(`M${ix0 + i * step + 16},${top - 62} l4,5 l8,-9`, { stroke: '#fff', 'stroke-width': 3 }, g); } });
  if (it.lines.length > show.length) H.txt(ix0 + show.length * step - 10, top - 16, `+${it.lines.length - show.length}`, { 'font-size': 22, 'font-weight': 700, fill: '#33475b' }, g);
  // the money the customer hands over
  const tx = x + (nar ? 440 : 620), tw = (nar ? 310 : 370), ty = y + (nar ? 146 : 96);
  if (it.pay === 'card') {
    H.rect(tx + 70, ty + 30, 150, 92, { rx: 10, fill: '#1e3a8a', stroke: '#0f172a', 'stroke-width': 2, transform: `rotate(-8 ${tx + 145} ${ty + 76})` }, g);
    H.rect(tx + 90, ty + 52, 30, 22, { rx: 4, fill: '#fbbf24', transform: `rotate(-8 ${tx + 145} ${ty + 76})` }, g);
    H.txt(tx + 145, ty + 20, it.refund ? 'Refund to card' : 'Paying by card', { 'font-size': nar ? 24 : 20, 'font-weight': 700, fill: '#1e3a8a' }, g);
  } else if (it.tenderCents) {
    H.txt(tx + tw / 2, ty - 6, `Customer pays ${$f(it.tenderCents)}`, { 'font-size': nar ? 24 : 20, 'font-weight': 700, fill: '#14532d' }, g);
    const ids = fromMap(it.tender), bills = ids.filter(i => BY[i].kind === 'bill'), coins = ids.filter(i => BY[i].kind === 'coin');
    const bs = nar ? .78 : .9, bw = moneySize('b5', bs).w, bh = moneySize('b5', bs).h;
    bills.forEach((id, i) => money(g, id, tx + (tw - bw) / 2 + i * 22 - (bills.length - 1) * 11, top - bh - 10 - (bills.length - 1 - i) * 10, bs));
    const cw = coins.reduce((a, id) => a + moneySize(id, 1).w + 6, -6); let cx2 = tx + (tw - cw) / 2;
    coins.forEach(id => { const s = moneySize(id, 1); money(g, id, cx2, top + 2 + (56 - s.h) / 2, 1); cx2 += s.w + 6; });
  }
}
function drawReceipt(g, it, c, A) {
  const { x, y, w, h, fs, lh } = A, rows = receiptRows(it, c);
  H.path(`M${x},${y} L${x + w},${y} L${x + w},${y + h} ` + Array.from({ length: 16 }, (_, i) => `L${x + w - (i + .5) * w / 16},${y + h - 10} L${x + w - (i + 1) * w / 16},${y + h}`).join(' ') + ' Z', { fill: '#fffef8', stroke: '#cbd5e1', 'stroke-width': 2 }, g);
  H.txt(x + w / 2, y + fs * 1.6, 'CORNER STORE', { 'font-size': fs * 1.1, 'font-weight': 700, 'font-family': MONO, 'letter-spacing': 2 }, g);
  let yy = y + fs * 1.6 + lh * 1.05;
  rows.forEach(r => {
    if (r.rule) { H.line(x + 16, yy - lh * .55, x + w - 16, yy - lh * .55, { stroke: '#94a3b8', 'stroke-dasharray': '6 5', 'stroke-width': 1.5 }, g); yy += lh * .35; return; }
    const at = { 'font-size': r.b ? fs * 1.02 : fs, 'font-family': MONO, 'font-weight': r.b ? 700 : 400, fill: r.dim ? '#94a3b8' : '#1f2937' };
    H.txt(x + 18, yy, r.l + (r.t ? '  T' : ''), Object.assign({ 'text-anchor': 'start' }, at), g);
    if (r.q) { const bw2 = fs * 3.2; H.rect(x + w - 18 - bw2, yy - fs * .95, bw2, fs * 1.3, { rx: 6, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 2 }, g); H.txt(x + w - 18 - bw2 / 2, yy, '?', Object.assign({}, at, { fill: '#b45309' }), g); }
    else H.txt(x + w - 18, yy, r.r, Object.assign({ 'text-anchor': 'end' }, at), g);
    yy += lh;
  });
  if (it.tax && rows.length > it.lines.length) H.txt(x + 18, y + h - 18, 'T = taxed (GST + PST)', { 'font-size': fs * .8, 'text-anchor': 'start', fill: '#64748b', 'font-family': MONO }, g);
}
function drawDrawer(g, it, c, A) {
  const { x, y, w, h } = A, pad = 12, gap = 8, tw = (w - 2 * pad - 4 * gap) / 5, take = canTake(it, c);
  const inC = toMap(it.change), best = (c.mode === 'test' && c.revealed && it.state === 'todo' && take) ? it.bestNow : null;
  H.rect(x, y, w, h, { rx: 12, fill: '#374151' }, g);
  H.txt(x + w / 2, y + 26, take ? 'Cash drawer · tap a bill or coin to add it to the change' : 'Cash drawer', { 'font-size': c.narrow ? 23 : 19, fill: '#e5e7eb', 'font-weight': 700 }, g);
  const bs = Math.min(1, (tw - 18) / 150), bh = moneySize('b5', bs).h, rowB = { y: y + 40, h: bh + 64 }, rowC = { y: rowB.y + rowB.h + 10, h: h - (rowB.h + 40) - 22 };
  const tray = (d, i, row) => {
    const tx = x + pad + i * (tw + gap), left = (it.drawer[d.id] || 0) - (inC[d.id] || 0), G = H.el('g', {}, g);
    H.rect(tx, row.y, tw, row.h, { rx: 10, fill: left > 0 ? '#4b5563' : '#3f4652', stroke: '#1f2937', 'stroke-width': 2 }, G);
    const cyc = row.y + 8;
    if (left > 0) {
      if (d.kind === 'bill') { for (let k = Math.min(left, 3) - 1; k >= 0; k--) money(G, d.id, tx + (tw - 150 * bs) / 2 + k * 4, cyc + 6 + k * 4, bs); H.rect(tx + tw / 2 - 22, cyc + 2, 44, 12, { rx: 4, fill: '#9ca3af', stroke: '#1f2937', 'stroke-width': 1 }, G); }
      else { const s = moneySize(d.id, 1); const n = Math.min(left, 3); for (let k = 0; k < n; k++) money(G, d.id, tx + tw / 2 - s.w / 2 + (k - (n - 1) / 2) * s.w * .62, cyc + 8 + (k % 2) * 6, 1); }
    } else H.txt(tx + tw / 2, row.y + row.h / 2 - 4, 'empty', { 'font-size': c.narrow ? 22 : 18, fill: '#9ca3af', 'font-style': 'italic' }, G);
    H.txt(tx + tw / 2, row.y + row.h - 12, `${d.label} × ${left}`, { 'font-size': c.narrow ? 24 : 19, 'font-weight': 700, fill: left > 0 ? '#ffffff' : '#9ca3af' }, G);
    if (best && best[d.id]) { H.circ(tx + tw - 18, row.y + 18, 15, { fill: '#f59e0b', stroke: '#fff', 'stroke-width': 2 }, G); H.txt(tx + tw - 18, row.y + 25, String(best[d.id]), { 'font-size': 19, 'font-weight': 700, fill: '#fff' }, G); }
    if (take && left > 0) {
      H.rect(tx, row.y, tw, row.h, { rx: 10, fill: 'transparent', class: 'trayHit' }, G);
      focusable(G, 'tray-' + d.id, `Take a ${nameOf(d.id)}. ${left} in the drawer.`, () => { const m = API.model(); if (canTake(m, ctxNow())) { m.change.push(d.id); m.order = []; m.showCount = false; } API.redraw(); });
    }
  };
  BILLS.forEach((d, i) => tray(d, i, rowB));
  COINS.forEach((d, i) => tray(d, i, rowC));
}
function matPieces(it, c) {   // what lies on the change mat, in order
  if (c.mode === 'teach' && c.step) { const pre = preSteps(it).length, best = bestChange(teachDue(it), it.drawer); return best ? fromMap(best, false).slice(0, Math.max(0, c.step - pre)) : []; }
  return it.change;
}
function drawMat(g, it, c, A) {
  const { x, y, w, h } = A, ids = matPieces(it, c), nar = c.narrow, ph = c.mode === 'test' ? phaseOf(it) : null;
  const counting = (ph === 'count' && it.state === 'todo') || (c.mode === 'teach' && it.showCount) || (c.mode === 'test' && it.phases.includes('count') && it.order.length && it.state !== 'todo');
  H.rect(x, y, w, h, { rx: 12, fill: '#ecfdf5', stroke: '#10b981', 'stroke-width': 2, 'stroke-dasharray': '10 6' }, g);
  const sum = sumIds(ids), showRun = c.mode === 'teach' || it.level <= 2;
  H.txt(x + 16, y + 30, ph === 'cashback' ? 'Cash back for the customer' : 'Change for the customer', { 'font-size': nar ? 25 : 20, 'font-weight': 700, fill: '#065f46', 'text-anchor': 'start' }, g);
  H.txt(x + w - 16, y + 30, `${ids.length} piece${ids.length === 1 ? '' : 's'}` + (showRun ? ` · ${$f(sum)}` : ''), { 'font-size': nar ? 24 : 19, 'font-weight': 700, fill: '#065f46', 'text-anchor': 'end' }, g);
  if (!ids.length) { H.txt(x + w / 2, y + h / 2 + 6, c.mode === 'teach' ? 'Tap the drawer, or press Show best change' : canTake(it, c) ? 'Tap bills and coins in the drawer' : '', { 'font-size': nar ? 24 : 19, fill: '#6b7280' }, g); return; }
  // bills in one row, coins in the next; biggest first unless the order is being counted
  const idx = ids.map((id, i) => i), order = counting ? it.order : [];
  const sorted = c.mode === 'teach' && c.step ? idx : idx.slice().sort((a, b) => BY[ids[b]].cents - BY[ids[a]].cents || a - b);
  const bl = sorted.filter(i => BY[ids[i]].kind === 'bill'), co = sorted.filter(i => BY[ids[i]].kind === 'coin');
  const bs = nar ? .8 : .66, bw = moneySize('b5', bs).w, bh = moneySize('b5', bs).h, avail = w - 32;
  const pos = {};
  let yy = y + 48;
  if (bl.length) { const st = Math.min(bw + 8, (avail - bw) / Math.max(1, bl.length - 1)); bl.forEach((i, k) => { pos[i] = { x: x + 16 + k * st, y: yy, w: bw, h: bh }; }); yy += bh + 20; }
  if (co.length) {
    const maxW = Math.max(...co.map(i => moneySize(ids[i], 1).w)), per = Math.max(1, Math.floor((avail + 6) / (maxW + 6))), rows = Math.ceil(co.length / per);
    const st = rows > 2 ? Math.min(maxW + 6, (avail - maxW) / Math.max(1, Math.ceil(co.length / 2) - 1)) : maxW + 6, perRow = rows > 2 ? Math.ceil(co.length / 2) : per;
    co.forEach((i, k) => { const s = moneySize(ids[i], 1); pos[i] = { x: x + 16 + (k % perRow) * st + (maxW - s.w) / 2, y: yy + Math.floor(k / perRow) * (maxW + 8) + (maxW - s.h) / 2, w: s.w, h: s.h }; });
  }
  const take = canTake(it, c), countTap = ph === 'count' && it.state === 'todo';
  sorted.forEach(i => {
    const p = pos[i], G = H.el('g', {}, g); money(G, ids[i], p.x, p.y, BY[ids[i]].kind === 'bill' ? bs : 1);
    const n = order.indexOf(i);
    if (n >= 0) { H.circ(p.x + p.w - 6, p.y + 6, 14, { fill: '#2563eb', stroke: '#fff', 'stroke-width': 2 }, G); H.txt(p.x + p.w - 6, p.y + 13, String(n + 1), { 'font-size': 18, 'font-weight': 700, fill: '#fff' }, G); }
    if (take) focusable(G, 'chg-' + i, `Put back the ${nameOf(ids[i])}`, () => { const m = API.model(); m.change.splice(i, 1); m.order = []; m.showCount = false; API.redraw(); });
    else if (countTap) focusable(G, 'chg-' + i, `Count the ${nameOf(ids[i])} next`, () => { const m = API.model(); const at = m.order.indexOf(i); if (at >= 0) m.order.splice(at); else m.order.push(i); API.redraw(); });
  });
  // the count line
  if (counting && order.length) {
    const start = c.mode === 'teach' ? it.cashTotal : it.cashTotal, seq = countUp(start, order.map(i => ids[i]));
    const s = `${$f(seq[0])} … ` + seq.slice(1).map(v => $f(v)).join(', ');
    H.txt(x + w / 2, y + h - 16, s, { 'font-size': Math.min(nar ? 26 : 21, 1.75 * (w - 20) / s.length), 'font-weight': 700, fill: '#1d4ed8' }, g);
  } else if (countTap) H.txt(x + w / 2, y + h - 16, `Start at ${$f(it.cashTotal)}: tap the piece you hand over first`, { 'font-size': nar ? 23 : 18, fill: '#1d4ed8', 'font-weight': 700 }, g);
}
function ctxNow() { return { mode: API.S.mode, step: API.S.step }; }
function draw(g, it, c) {
  keyAct.clear();
  const L = layout(it, c);
  if (it.scan === undefined || fast) it.scan = it.lines.length;
  if (it.scan < it.lines.length && !scanTimer) scanTimer = setTimeout(() => { scanTimer = null; it.scan++; API.redraw(); }, 380);
  it.bestNow = (c.mode === 'test' && (phaseOf(it) === 'change' || phaseOf(it) === 'cashback')) ? bestChange(dueOf(it), it.drawer) : null;
  drawScene(g, it, c, L.scene); drawReceipt(g, it, c, L.receipt); drawDrawer(g, it, c, L.drawer); drawMat(g, it, c, L.mat);
  API.svg.style.aspectRatio = `${L.W} / ${L.H}`;
  cardCheck(it, c);
  if (focusK) { const el = g.querySelector(`[data-k="${focusK}"]`) || g.querySelector(`[data-k^="${focusK.split('-')[0]}-"]`); if (el) el.focus({ preventScroll: true }); focusK = null; }
}
function box(it, c) { const L = layout(it, c); return [0, 0, L.W, L.H]; }

// ---------- card payments ----------
function hideCard() { if (cardRun) { try { cardRun.stop(); } catch (e) {} cardRun = null; } if (cardHost && !cardHost.hidden) { cardHost.hidden = true; cardInner.innerHTML = ''; cardHost.dataset.uid = ''; cardHost.parentElement.style.minHeight = ''; } }
function cardCheck(it, c) {
  const want = c.mode === 'test' ? (it.state === 'todo' && phaseOf(it) === 'card') : !!it.cardRun;
  if (!want) return hideCard();
  if (cardHost.dataset.uid === it.uid && !cardHost.hidden) return;
  cardHost.dataset.uid = it.uid; cardHost.hidden = false; cardInner.innerHTML = '';
  cardHost.querySelector('.cardMsg').innerHTML = it.refund ? `The customer is returning the items: <b>${$f(it.total)}</b> goes back on their card. Use the terminal.` : c.mode === 'test' ? `The customer pays <b>${$f(it.total)}</b> by card. Use the terminal.` : `Card payment for <b>${$f(it.total)}</b>.`;
  const uid = it.uid;
  setTimeout(() => {
    if (cardHost.dataset.uid !== uid) return;
    const o = { host: cardInner, amountCents: it.total, level: it.level || API.S.level, mode: c.mode, onDone: res => cardDone(it, uid, res), items: it.lines.map(l => ({ name: l.name, cents: l.cents })) };
    if (it.refund) o.scenario = 'refund'; else if (it.forceSc) o.scenario = it.forceSc;
    if (fast) o.delayMs = 60;
    cardRun = startCardPayment(o) || null;
  }, 0);
}
function cardDone(it, uid, res) {
  if (cardHost.dataset.uid !== uid) return;
  cardRun = null; hideCard(); it.cardRes = res; it.cardRun = false;
  it.cardMiss = ((res && res.steps) || []).filter(s => !s.ok && !s.teach);
  if (API.S.mode === 'teach') {
    if (res && res.paid && res.cashbackCents > 0) { it.cashback = res.cashbackCents; it.change = []; }
    if (res && !res.paid) { it.pay = 'cash'; it.cardRes = null; }
    return API.redraw();
  }
  if (API.cur() !== it || it.state !== 'todo') return;
  if (!res || !res.paid) {          // declined or cancelled: the customer pays cash instead
    it.pay = 'cash'; it.cardRes = null;
    if (!cashSetup(it, it.level)) { it.tender = tenderMap(chooseBill(it.level, it.cashTotal) || 10000); it.tenderCents = totalCents(it.tender); it.phases = it.level <= 3 ? ['change'] : it.level <= 5 ? ['total', 'change'] : ['change', 'count']; it.ph = 0; }
    it.say = `Oh no. Here's ${$f(it.tenderCents)} in cash instead.`;
    return enterPhase(it, 'The card did not go through, so the customer pays cash. ' + (phaseOf(it) === 'total' ? 'Work out the cash total first.' : 'Make the change.'));
  }
  if (res.cashbackCents > 0 && bestChange(res.cashbackCents, it.drawer)) {
    it.cashback = res.cashbackCents; it.phases = it.phases.slice(0, it.ph + 1).concat(['cashback']); it.ph++;
    it.say = `Can I get ${$f(it.cashback)} cash back, please?`;
    return enterPhase(it, `✓ Paid by debit. Now give the customer ${$f(it.cashback)} cash back from the drawer.`);
  }
  it.phases = it.phases.slice(0, it.ph + 1).concat(['cardDone']); it.ph++;
  it.ask = askOf(it);
  API.check();
}

// ---------- the test: phases inside one question ----------
function askOf(it) {
  const ph = phaseOf(it);
  if (ph === 'total') return it.level >= 5 ? 'The customer pays cash. <b>What is the cash total?</b> <small>Add the subtotal, GST and PST, then round to the nearest 5¢. Type it and press Check.</small>' : 'The customer pays cash. <b>What is the cash total?</b> <small>There are no pennies: round the total to the nearest 5¢. Type it and press Check.</small>';
  if (ph === 'cardAmt') return it.level >= 5 ? 'The customer pays by card. <b>What amount goes on the card?</b> <small>Add the subtotal, GST and PST.</small>' : 'The customer pays by card. <b>What amount goes on the card?</b>';
  if (ph === 'card') return it.refund ? 'The customer is returning these items. <b>Refund the total to their card on the terminal.</b> <small>A refund gives no change and no cash.</small>' : 'The customer pays by card. <b>Use the card terminal.</b>';
  if (ph === 'cashback') return `Debit with cash back: <b>give the customer ${$f(it.cashback)}</b> from the drawer, then press Check. <small>Use the fewest pieces.</small>`;
  if (ph === 'count') return `<b>Count it back.</b> <small>Tap the change pieces in the order you hand them over, counting up from ${$f(it.cashTotal)} to ${$f(it.tenderCents)}. Then press Check.</small>`;
  if (ph === 'cardDone') return it.refund ? 'Refunded to the card.' : 'Paid by card.';
  return `<b>Make the change.</b> <small>Tap bills and coins in the drawer${it.level === 6 ? ' (some trays are low)' : ''}, then press Check. Use the fewest pieces.</small>`;
}
function enterPhase(it, msg) {
  it.ask = askOf(it);
  const i = API.R.items.indexOf(it), t = document.getElementById('task');
  if (t) t.innerHTML = `Question ${i + 1} of ${API.R.items.length}: ${it.ask}`;
  const noIn = phaseOf(it) !== 'total' && phaseOf(it) !== 'cardAmt';
  document.body.classList.toggle('noInput', noIn);
  const a = document.getElementById('answer'); if (a) { a.value = ''; a.placeholder = 'Dollars and cents'; }
  good(msg); API.redraw();
  if (!noIn && a && !matchMedia('(pointer:coarse)').matches) a.focus();
}
function good(msg) { const f = document.getElementById('feedback'); if (f) { f.textContent = msg; f.className = 'good'; } }
function advance(it, msg) { it.ph++; queueMicrotask(() => enterPhase(it, msg)); return { err: msg }; }

function parse(raw, it) {
  const ph = phaseOf(it);
  if (it.scan < it.lines.length) it.scan = it.lines.length;
  if (ph === 'total' || ph === 'cardAmt') {
    const v = parseMoney(raw);
    if (v === null) return { err: 'Type the amount in dollars and cents, with a decimal point.' };
    const want = ph === 'total' ? it.cashTotal : it.total;
    if (v === want) return ph === 'total' ? advance(it, `✓ Right: the cash total is ${$f(want)}. Now make the change.`) : advance(it, `✓ Right: ${$f(want)} goes on the card (cards are not rounded). Now use the terminal.`);
    if (ph === 'total' && v === it.total && !it.warnR) { it.warnR = true; return { err: 'That is the exact total. The customer is paying cash and there are no pennies, so round it to the nearest 5¢. Try again (no try used).' }; }
    if (ph === 'cardAmt' && v === it.cashTotal && v !== it.total && !it.warnR) { it.warnR = true; return { err: 'Only cash is rounded. A card pays the exact total, to the cent. Try again (no try used).' }; }
    let msg;
    if (it.tax && (v === it.sub || v === cashRound(it.sub))) msg = 'That leaves out the taxes. Add the GST and the PST to the subtotal.';
    else if (ph === 'total' && v % 5) msg = 'Cash totals always end in 0 or 5. ' + ROUND_RULE.split('.').slice(0, 6).join('.') + '.';
    else if (ph === 'total' && Math.abs(v - it.cashTotal) === 5) msg = `Check which way to round: ${ROUND_RULE.split('. ').slice(1, 5).join('. ')}.`;
    else msg = it.tax ? 'Add the subtotal, the GST and the PST' + (ph === 'total' ? ', then round to the nearest 5¢.' : '.') : ph === 'total' ? 'Round the TOTAL to the nearest 5¢.' : 'Look at the TOTAL on the receipt.';
    return { key: 'T' + v, msg };
  }
  if (ph === 'card') return { err: 'Finish the card payment on the terminal first.' };
  if (ph === 'cardDone') { it.okFinal = true; return { key: 'OK' }; }
  if (ph === 'change' || ph === 'cashback') {
    if (!it.change.length) return { err: 'Tap bills and coins in the drawer to make the change first.' };
    const due = dueOf(it), gr = gradeChange(it.change, due, it.drawer);
    if (!gr.ok) {
      const more = gr.sum < due;
      let msg = `Your ${ph === 'cashback' ? 'cash back' : 'change'} adds up to ${$f(gr.sum)}, which is ${more ? 'not enough' : 'too much'}.`;
      if (ph === 'change' && it.round && Math.abs(gr.sum - (it.tenderCents - it.total)) < 5) msg += ' Did you use the cash total (rounded to 5¢)?';
      else if (ph === 'change') msg += ` Change = cash paid − ${it.round ? 'cash total' : 'total'}.`;
      return { key: 'W' + it.change.slice().sort().join(','), msg };
    }
    if (!gr.isBest) { it.notBest = { n: gr.pieces, best: gr.best }; }
    if (it.phases[it.ph + 1] === 'count') return advance(it, (gr.isBest ? '✓ Right change, with the fewest pieces. ' : `Right amount, but the fewest pieces is ${countPieces(gr.best)}: ${bestText(gr.best)}. This question can now score ½ at most. `) + 'Now count it back to the customer.');
    it.okFinal = true; return { key: 'OK' };
  }
  if (ph === 'count') {
    if (it.order.length < it.change.length) return { err: 'Tap every piece on the change mat, in the order you hand them over (the numbers show your order).' };
    const ids = it.order.map(i => it.change[i]);
    if (countOk(ids)) { it.okFinal = true; return { key: 'OK' }; }
    return { key: 'C' + it.order.join(','), msg: `Hand over the smallest pieces first, so you can count up: start at ${$f(it.cashTotal)}, add the small coins, then the bigger coins, then the bills. Tap the pieces again in that order.` };
  }
  return { err: 'Something went wrong. Press Next.' };
}
function hint(key, want, it, p) { if (String(key).startsWith('C')) it.order = []; return (p && p.msg) || ''; }
function tip(it) {
  let s = '';
  if (it.notBest) { it.points = Math.min(it.points, 0.5); s = ` Right amount, but not the fewest pieces: you used ${it.notBest.n}. The best way with this drawer: ${bestText(it.notBest.best)}.`; }
  if (it.cardMiss && it.cardMiss.length) { it.points = Math.min(it.points, 0.5); s += ` On the terminal, ${it.cardMiss.length} step${it.cardMiss.length > 1 ? 's were' : ' was'} not right the first time (${it.cardMiss.map(x => x.step).join(', ')}), so this customer scores ½ at most.`; }
  return s;
}
function format(it) {
  const ph = phaseOf(it), due = dueOf(it), b = bestChange(due, it.drawer);
  if (it.okFinal) {
    if (ph === 'cardDone') return it.refund ? `${$f(it.total)} refunded to the card (no cash, no change)` : `paid by ${it.cardRes && it.cardRes.method === 'credit' ? 'credit' : 'debit'}, ${$f(it.total)}`;
    if (ph === 'count') return `${$f(due)} change, counted back: ${countUp(it.cashTotal, it.order.map(i => it.change[i])).map($f).join(', ')}`;
    return `${$f(due)} ${ph === 'cashback' ? 'cash back' : 'change'}`;
  }
  if (ph === 'total') return `a cash total of ${$f(it.cashTotal)}, then ${$f(due)} change: ${bestText(b)}`;
  if (ph === 'cardAmt') return `${$f(it.total)} on the card (cards are not rounded)`;
  if (ph === 'count') return `smallest first: ${countUp(it.cashTotal, fromMap(toMap(it.change), false)).map($f).join(', ')}`;
  return `${$f(due)}: ${bestText(b)}`;
}
function breakdown(it) {
  const out = [], due = dueOf(it), b = bestChange(due, it.drawer);
  out.push(`Add the prices: ${it.lines.map(l => $f(l.cents)).join(' + ')} = <b>${$f(it.sub)}</b>.`);
  if (it.tax) out.push(`Taxed items (T): ${$f(it.taxable)}. GST 5% = ${$f(it.gst)}, PST 7% = ${$f(it.pst)} (each to the nearest cent). Total: ${$f(it.sub)} + ${$f(it.gst)} + ${$f(it.pst)} = <b>${$f(it.total)}</b>.`);
  if (it.refund) out.push(`A refund puts the exact total, <b>${$f(it.total)}</b>, back on the card: choose Refund on the terminal and key ${$f(it.total)}. No cash leaves the drawer and there is no change.`);
  else if (it.pay === 'card') out.push(`A card pays the exact total, <b>${$f(it.total)}</b>. Only cash is rounded.`);
  else if (it.round) out.push(`<span class="hlword">Cash rounding:</span> ${roundWords(it.total)} <small>(1, 2 → down to 0 · 3, 4 → up to 5 · 6, 7 → down to 5 · 8, 9 → up to the next 10¢)</small>`);
  if (phaseOf(it) === 'cashback' || it.cashback) out.push(`Cash back: give <b>${$f(it.cashback)}</b>. Fewest pieces: <span class="m">${bestText(bestChange(it.cashback, it.drawer))}</span>.`);
  else if (it.pay !== 'card' && it.tenderCents) {
    out.push(`Change = cash paid − ${it.round ? 'cash total' : 'total'}: ${$f(it.tenderCents)} − ${$f(it.cashTotal)} = <b>${$f(due)}</b>.`);
    const free = bestChange(due, null);
    out.push(`Fewest pieces${it.level === 6 ? ' with what is in this drawer' : ''}: <span class="m">${bestText(b)}</span>.` + (it.level === 6 && !sameMap(free, b) ? ` <small>(With a full drawer it would be ${bestText(free)}.)</small>` : ''));
    if (it.tenderKind === 'extra') out.push(`<small>The customer added coins so the change has fewer pieces.</small>`);
    if (it.phases.includes('count') && b) out.push(`Count it back, smallest first: "${countUp(it.cashTotal, fromMap(b, false)).map($f).join(', ')}."`);
  }
  return out.join('<br>');
}

// ---------- teach ----------
function teachDue(m) { return m.cashback ? m.cashback : (m.tenderCents || 0) - m.cashTotal; }
function recalc(m, level) { Object.assign(m, totals(m.lines, level)); m.tenderCents = m.tender ? totalCents(m.tender) : 0; }
function makeTeach(level) {
  const q = makeQuestion(level, false) || makeQuestion(1, false);
  q.teach = true; q.change = []; q.scan = 99; q.level = level;
  return q;
}
function teachSay(m) {
  if (m.cardRun) return 'I’ll pay by card.';
  if (m.cashback) return `Debit, and ${$f(m.cashback)} cash back, please.`;
  if (!m.tenderCents) return m.lines.length ? 'How much is it?' : 'Hi!';
  return `Here's ${$f(m.tenderCents)}.`;
}
function preSteps(m) {
  const st = [];
  if (!m.lines.length) return st;
  st.push(`Add the prices: ${m.lines.map(l => $f(l.cents)).join(' + ')} = <b>${$f(m.sub)}</b>.`);
  if (m.tax) st.push(`Tax on the T items (${$f(m.taxable)}): GST 5% = ${$f(m.gst)}, PST 7% = ${$f(m.pst)}. Total = <b>${$f(m.total)}</b>.`);
  if (m.cashback) { st.push(`The card pays ${$f(m.total)}. Cash back to give: <b>${$f(m.cashback)}</b>.`); return st; }
  if (m.round) st.push(`Cash rounding: ${roundWords(m.total)}`);
  if (m.tenderCents) st.push(m.tenderCents >= m.cashTotal ? `Change = ${$f(m.tenderCents)} − ${$f(m.cashTotal)} = <b>${$f(m.tenderCents - m.cashTotal)}</b>.` : `${$f(m.tenderCents)} is not enough: the customer needs to pay at least ${$f(m.cashTotal)}.`);
  return st;
}
function steps(m) {
  const st = preSteps(m), due = teachDue(m);
  if (due <= 0) return st;
  const b = bestChange(due, m.drawer); if (!b) return st.concat(['This drawer can’t make that change.']);
  const ids = fromMap(b, false), seq = countUp(m.cashback ? 0 : m.cashTotal, ids);
  ids.forEach((id, i) => st.push(m.cashback ? `Give a ${nameOf(id)}: that's ${$f(seq[i + 1])}.` : `Give a ${nameOf(id)} and count up: <b>${$f(seq[i + 1])}</b>.`));
  if (!m.cashback) st.push(`Count it back to the customer: "${$f(seq[0])} … ${seq.slice(1).map($f).join(', ')}. Thank you!"`);
  return st;
}
function teachInfo(m, c) {
  if (!m.lines.length) return 'Add some items with the <b>Items</b> menu below.';
  if (!c.labels) return 'Labels are off. Ask the class: <b>what is the total, and what change does the customer get, with the fewest pieces?</b>' + (m.round ? `<br><small>${ROUND_RULE}</small>` : '');
  const due = teachDue(m), b = due > 0 ? bestChange(due, m.drawer) : null, given = sumIds(m.change);
  let s = m.cashback ? `<span class="big">Cash back ${$f(due)}</span>` : !m.tenderCents ? `<span class="big">Total ${$f(m.cashTotal)}</span> · choose what the customer pays below.` : due < 0 ? `<span class="big">Not enough money</span>: the customer pays ${$f(m.tenderCents)} for ${$f(m.cashTotal)}.` : `<span class="big">Change ${$f(due)}</span> = ${$f(m.tenderCents)} − ${$f(m.cashTotal)}`;
  if (m.round && !m.cashback) s += `<br><small><b>Cash rounding:</b> ${roundWords(m.total)} ${ROUND_RULE.replace(/^Cash rounding \(no pennies\): l/, 'L')}</small>`;
  if (due > 0) s += `<br>Fewest pieces: <b>${bestText(b)}</b> · given so far: ${$f(given)} in ${m.change.length} piece${m.change.length === 1 ? '' : 's'}` + (given === due && b ? (m.change.length <= countPieces(b) ? ' ✓ fewest pieces' : ' (right amount, more pieces than needed)') : given > due ? ' (too much)' : '');
  if (m.showCount && m.change.length) s += `<br>Say it: <b>"${m.cashback ? '' : $f(m.cashTotal) + ' … '}${countUp(m.cashback ? 0 : m.cashTotal, m.change).slice(1).map($f).join(', ')}. Thank you!"</b>`;
  return s;
}
function controls(it, c) {
  if (c.mode === 'test') {
    const ph = phaseOf(it);
    if (ph === 'change' || ph === 'cashback') return [
      { label: 'Put back the last piece', short: 'Undo', disabled: !it.change.length, act: m => { m.change.pop(); } },
      { label: 'Clear the change', short: 'Clear', disabled: !it.change.length, act: m => { m.change = []; } }];
    if (ph === 'count') return [{ label: 'Start the count again', short: 'Restart count', disabled: !it.order.length, act: m => { m.order = []; } }];
    return [];
  }
  const due = teachDue(it);
  return [
    { label: 'Show best change', short: 'Best change', disabled: !(due > 0 && bestChange(due, it.drawer)), act: m => { m.change = fromMap(bestChange(teachDue(m), m.drawer), false); m.showCount = false; } },
    { label: 'Count it back', short: 'Count back', disabled: !it.change.length, act: m => { m.change.sort((a, b) => BY[a].cents - BY[b].cents); m.order = m.change.map((x, i) => i); m.showCount = true; } },
    { label: 'Put back last', short: 'Undo', disabled: !it.change.length, act: m => { m.change.pop(); m.showCount = false; } },
    { label: 'Clear change', short: 'Clear', disabled: !it.change.length, act: m => { m.change = []; m.showCount = false; } },
  ];
}
function teachPanel() {
  const p = document.createElement('div'); p.id = 'teachPanel';
  const groups = [...new Set(CATALOGUE.map(c => c.group))];
  p.innerHTML = `<div class="tpRow"><span class="lbl">Items</span>
      <select id="tpItem" aria-label="Item to add">${groups.map(gr => `<optgroup label="${gr}">${CATALOGUE.filter(c => c.group === gr).map(c => `<option value="${c.i}">${c.name}${c.tax ? '' : ' (not taxed)'}</option>`).join('')}</optgroup>`).join('')}</select>
      <button type="button" id="tpAdd">Add item</button><button type="button" id="tpDel">Remove last</button><button type="button" id="tpClr">Clear items</button></div>
    <div class="tpRow"><span class="lbl">Customer pays</span>${BILLS.map(d => `<button type="button" data-bill="${d.id}">${d.label}</button>`).join('')}
      ${['c25', 'c10', 'c5', 'c100'].map(id => `<button type="button" data-coin="${id}">+ ${BY[id].label}</button>`).join('')}
      <button type="button" id="tpPayClr">Clear</button><button type="button" id="tpCard">Pay by card</button></div>`;
  const M = () => API.model(), lvl = () => API.S.level;
  const reset = m => { recalc(m, lvl()); m.change = []; m.showCount = false; m.cashback = 0; m.cardRes = null; m.pay = 'cash'; m.cardRun = false; API.S.step = 0; API.redraw(); };
  p.querySelector('#tpAdd').onclick = () => { const m = M(), c = CATALOGUE[+p.querySelector('#tpItem').value]; if (m.lines.length < 8) m.lines.push({ i: c.i, name: c.name, cents: priceFor(c, lvl()), tax: c.tax, pic: c.pic, col: c.col }); reset(m); };
  p.querySelector('#tpDel').onclick = () => { const m = M(); m.lines.pop(); reset(m); };
  p.querySelector('#tpClr').onclick = () => { const m = M(); m.lines = []; reset(m); };
  p.querySelectorAll('[data-bill]').forEach(b => b.onclick = () => { const m = M(); m.tender = { [b.dataset.bill]: 1 }; reset(m); });
  p.querySelectorAll('[data-coin]').forEach(b => b.onclick = () => { const m = M(); m.tender = Object.assign({}, m.tender || {}); m.tender[b.dataset.coin] = (m.tender[b.dataset.coin] || 0) + 1; reset(m); });
  p.querySelector('#tpPayClr').onclick = () => { const m = M(); m.tender = {}; reset(m); };
  p.querySelector('#tpCard').onclick = () => { const m = M(); if (!m.lines.length) return; m.tender = {}; reset(m); m.pay = 'card'; m.cardRun = true; API.redraw(); };
  return p;
}

// ---------- start ----------
function makeItem(level, i, prev) {
  const cards = prev.filter(x => x.pay === 'card').length;
  const plan = (window.__CR && window.__CR.plan) || null;      // test hook only: { questionIndex: 'approve'|'declined'|'cashback'|'refund'|… }
  let card = level >= 4 && cards < 3 && (Math.random() < 0.22 || (i >= 8 && !cards));
  let refund = card && level >= 6 && !prev.some(x => x.refund) && Math.random() < 0.4;
  if (plan) { card = level >= 4 && !!plan[i]; refund = card && plan[i] === 'refund'; }
  const q = makeQuestion(level, card, refund);
  if (plan && card && !refund) q.forceSc = plan[i];
  q.key = 'OK'; q.ask = askOf(q);
  return q;
}
function setup(api) {
  API = api;
  const wrap = document.querySelector('.stagewrap');
  cardHost = document.createElement('div'); cardHost.id = 'cardHost'; cardHost.hidden = true;
  cardHost.innerHTML = '<div class="cardMsg"></div><div class="cardInner"></div>';
  cardInner = cardHost.querySelector('.cardInner'); wrap.append(cardHost);
  new ResizeObserver(() => { wrap.style.minHeight = cardHost.hidden ? '' : (cardHost.querySelector('.cardMsg').offsetHeight + cardInner.scrollHeight + 44) + 'px'; }).observe(cardInner);
  document.getElementById('teachCard').append(teachPanel());
  // keyboard: Enter or Space on a focused tray or piece (the engine's Enter = Check is kept for everything else)
  api.svg.addEventListener('keydown', e => {
    const k = e.target.closest && e.target.closest('[data-k]'); if (!k) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); const fn = keyAct.get(k.dataset.k); if (fn) { focusK = k.dataset.k; fn(); } }
  });
  document.addEventListener('keydown', e => {
    if ((e.key === 'Backspace' || e.key === 'Delete') && !/input|select|textarea/i.test(e.target.tagName || '')) {
      const m = api.model(); if (!m || !m.change.length) return;
      if (api.S.mode === 'test' && !(m.state === 'todo' && (phaseOf(m) === 'change' || phaseOf(m) === 'cashback'))) return;
      e.preventDefault(); m.change.pop(); m.order = []; m.showCount = false; api.redraw();
    }
  });
}
MathLab.start({
  levels: LEVELS, makeItem, makeTeach, draw, box, controls, teachInfo, steps, parse, hint, breakdown, tip, format, setup,
  key: () => 'OK', noInput: it => !(phaseOf(it) === 'total' || phaseOf(it) === 'cardAmt'), inputmode: 'decimal', placeholder: () => 'Dollars and cents',
  keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', '⌫'],
  same: (a, b) => a.total === b.total && a.tenderCents === b.tenderCents,
  solve: it => { const ph = phaseOf(it); if (ph === 'total') document.getElementById('answer').value = $f(it.cashTotal).slice(1); else if (ph === 'cardAmt') document.getElementById('answer').value = $f(it.total).slice(1); else if (ph === 'count') it.order = it.change.map((x, i) => i).sort((a, b) => BY[it.change[a]].cents - BY[it.change[b]].cents); else if (ph === 'change' || ph === 'cashback') it.change = fromMap(bestChange(dueOf(it), it.drawer)); },
  answer: () => '', wrong: () => '',
});
}
