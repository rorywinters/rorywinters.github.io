// ==========================================================
//  MATH LAB - CASH REGISTER - MONEY - V1
// ==========================================================
// Play money for the cash register: coin and bill pictures (SVG strings) and
// the money maths (rounding, best change, totals). ES module, no dependencies.
//
// DESIGN: Canadian denominations, no penny. Coins keep the real size order
// (dime < nickel < quarter < loonie < toonie, 2 px per real mm at scale 1) and
// the real colours (silver, gold 11-sided loonie, two-tone toonie). Each coin
// shows its value large, a simple original animal/boat drawing, and the words
// "PLAY MONEY" and "MATH LAB" around the rim. Bills keep the real colour
// families (blue 5, purple 10, green 20, red 50, brown 100) but are a squarer
// shape (5:3, real notes are about 2.2:1), are not real size, use original
// drawings (canoe, bison, pines, grain elevator, rocket), carry "PLAY MONEY -
// MATH LAB" and "NOT REAL MONEY", and have no portraits, no bank name, no
// windows, no foil look and no microprint. Only system fonts are used.
//
// CHECK: Rory - please look at the demo page (money-demo.html) and say if any
// coin or bill feels too close to real money, or if a drawing is hard to read.
// ==========================================================

export const DENOMS = [ // smallest to largest
  { id: 'c5',   cents: 5,     kind: 'coin', name: 'nickel',  label: '5¢' },
  { id: 'c10',  cents: 10,    kind: 'coin', name: 'dime',    label: '10¢' },
  { id: 'c25',  cents: 25,    kind: 'coin', name: 'quarter', label: '25¢' },
  { id: 'c100', cents: 100,   kind: 'coin', name: 'loonie',  label: '$1' },
  { id: 'c200', cents: 200,   kind: 'coin', name: 'toonie',  label: '$2' },
  { id: 'b5',   cents: 500,   kind: 'bill', name: 'five',    label: '$5' },
  { id: 'b10',  cents: 1000,  kind: 'bill', name: 'ten',     label: '$10' },
  { id: 'b20',  cents: 2000,  kind: 'bill', name: 'twenty',  label: '$20' },
  { id: 'b50',  cents: 5000,  kind: 'bill', name: 'fifty',   label: '$50' },
  { id: 'b100', cents: 10000, kind: 'bill', name: 'hundred', label: '$100' },
];

const BY_ID = Object.fromEntries(DENOMS.map(d => [d.id, d]));

const TITLES = {
  c5: 'Five cent coin (nickel)',
  c10: 'Ten cent coin (dime)',
  c25: 'Twenty-five cent coin (quarter)',
  c100: 'One dollar coin (loonie)',
  c200: 'Two dollar coin (toonie)',
  b5: 'Five dollar bill',
  b10: 'Ten dollar bill',
  b20: 'Twenty dollar bill',
  b50: 'Fifty dollar bill',
  b100: 'One hundred dollar bill',
};

// Coin diameters in px at scale 1 (real mm x 2): dime 18.03, nickel 21.2,
// quarter 23.88, loonie 26.5, toonie 28.
const COIN_PX = { c5: 42.4, c10: 36, c25: 47.8, c100: 53, c200: 56 };
const BILL_W = 150, BILL_H = 90; // 5:3 - squarer than a real note

const FONT = "system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif";

let uid = 0; // keeps ids unique when many pictures sit on one page

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
const r1 = n => Math.round(n * 10) / 10;

export function moneySize(id, scale = 1) {
  const d = BY_ID[id];
  if (!d) throw new Error('moneySize: unknown id ' + id);
  const s = Number(scale) > 0 ? Number(scale) : 1;
  if (d.kind === 'coin') { const w = r1(COIN_PX[id] * s); return { w, h: w }; }
  return { w: r1(BILL_W * s), h: r1(BILL_H * s) };
}

// ---------- coin drawings (each in a 40 x 24 box) ----------
const COIN_ART = {
  // beaver-ish: round body, flat paddle tail
  c5: ink => `<g fill="${ink}">
    <ellipse cx="7" cy="18.5" rx="7" ry="2.6" transform="rotate(-12 7 18.5)"/>
    <ellipse cx="21" cy="14.5" rx="10.5" ry="6.2"/>
    <circle cx="31" cy="12" r="4.6"/><circle cx="29.5" cy="7.6" r="1.4"/>
    <rect x="16" y="18" width="3.2" height="4.5" rx="1.2"/><rect x="25" y="18" width="3.2" height="4.5" rx="1.2"/>
    <circle cx="35.4" cy="13" r="1.3"/></g>
    <circle cx="32.2" cy="10.8" r="0.9" fill="#fff" opacity=".8"/>`,
  // sailboat outline
  c10: ink => `<g fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
    <path d="M20 2 V18"/><path d="M22 3 L33 17 H22 Z"/><path d="M18 5 L9 17 H18 Z"/>
    <path d="M5 18 H35 L31 22 H9 Z" fill="${ink}"/></g>`,
  // caribou-ish head with branching antlers
  c25: ink => `<g fill="${ink}"><path d="M15 24 L17 15 Q19 11 24 11 L31 13.5 Q34 15 32 17 L26 17.5 L22 24 Z"/>
    <ellipse cx="18.5" cy="12" rx="2.4" ry="1.2" transform="rotate(-30 18.5 12)"/></g>
    <g fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round">
    <path d="M21 11 Q17 6 13 1"/><path d="M17.3 6.2 L12 7"/><path d="M15 3.6 L17 0.8"/>
    <path d="M23 11 Q25 5 29 2"/><path d="M25.2 6 L29.5 6.5"/></g>`,
  // loon-ish bird floating on water
  c100: ink => `<g fill="${ink}"><path d="M5 15 Q12 20 26 19 Q31 18 31 14 Q30 9 22 10 Q12 11 5 15 Z"/>
    <path d="M27 13 Q28 7 32 6.5 Q35 6.5 35.5 8.5 L39.5 9.5 L35 10.5 Q32 11 31 15 Z"/></g>
    <circle cx="33.2" cy="8.2" r="0.8" fill="#fff" opacity=".85"/>
    <path d="M3 22 Q7 20 11 22 T19 22 T27 22 T35 22" fill="none" stroke="${ink}" stroke-width="1.3" stroke-linecap="round"/>`,
  // bear-ish walking shape
  c200: ink => `<path fill="${ink}" d="M4 15 Q4 7 13 7 L25 7 Q28 5 31 6.5 L36 10 Q37.5 11.5 35.5 12.5 L32 13 L31 21.5 L27.5 21.5 L27 16.5 L13 16.5 L12 21.5 L8.5 21.5 L8 16 Q4 17 4 15 Z"/>
    <circle cx="29.5" cy="5.8" r="1.5" fill="${ink}"/><circle cx="32.6" cy="9.4" r="0.8" fill="#fff" opacity=".85"/>`,
};

const SILVER = { light: '#eef1f4', mid: '#c9cfd6', dark: '#9aa3ad', edge: '#5f6973', ink: '#26313c' };
const GOLD = { light: '#fbe7a6', mid: '#e3b945', dark: '#b8891f', edge: '#7a5a0c', ink: '#3f2c03' };

function polygonPoints(n, r, cx = 50, cy = 50, rot = -90) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (rot + i * 360 / n) * Math.PI / 180;
    pts.push(r1(cx + r * Math.cos(a)) + ',' + r1(cy + r * Math.sin(a)));
  }
  return pts.join(' ');
}

function coinBody(id, k) {
  // returns the coin inside a 100 x 100 viewBox
  const top = `${k}t`, bot = `${k}b`, g1 = `${k}g1`, g2 = `${k}g2`;
  const grad = (gid, c) => `<radialGradient id="${gid}" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="${c.light}"/><stop offset=".55" stop-color="${c.mid}"/><stop offset="1" stop-color="${c.dark}"/></radialGradient>`;
  const isToonie = id === 'c200';
  const outer = id === 'c100' ? GOLD : SILVER;
  const inkC = isToonie ? GOLD.ink : outer.ink;
  const label = BY_ID[id].label;
  // rim text paths: top arc left->right, bottom arc left->right (counter-clockwise)
  const rr = id === 'c100' ? 37.5 : 38.5;
  let defs = grad(g1, outer) + (isToonie ? grad(g2, GOLD) : '') +
    `<path id="${top}" d="M${50 - rr} 50 A${rr} ${rr} 0 0 1 ${50 + rr} 50"/>` +
    `<path id="${bot}" d="M${50 - rr - 6.4} 50 A${rr + 6.4} ${rr + 6.4} 0 0 0 ${50 + rr + 6.4} 50"/>`;
  let shape;
  if (id === 'c100') {
    shape = `<polygon points="${polygonPoints(11, 48.5)}" fill="url(#${g1})" stroke="${outer.edge}" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="${polygonPoints(11, 43)}" fill="none" stroke="${outer.edge}" stroke-width="1" opacity=".55"/>`;
  } else {
    shape = `<circle cx="50" cy="50" r="48.5" fill="url(#${g1})" stroke="${outer.edge}" stroke-width="2"/>
      <circle cx="50" cy="50" r="44" fill="none" stroke="${outer.edge}" stroke-width="1" opacity=".55"/>`;
  }
  let inner = '';
  if (isToonie) {
    inner = `<circle cx="50" cy="50" r="29.5" fill="url(#${g2})" stroke="${GOLD.edge}" stroke-width="1.4"/>`;
  }
  const rimInk = outer.ink;
  const rim = `<g font-family="${FONT}" font-weight="700" font-size="${isToonie ? 8 : 8.6}" fill="${rimInk}" letter-spacing="1" opacity=".85">
    <text><textPath href="#${top}" startOffset="50%" text-anchor="middle">PLAY MONEY</textPath></text>
    <text><textPath href="#${bot}" startOffset="50%" text-anchor="middle">MATH LAB</textPath></text></g>`;
  // art and value: toonie squeezes into the gold centre
  const artBox = isToonie ? 'translate(37 26) scale(.65)' : 'translate(32 19) scale(.9)';
  const vSize = isToonie ? (label.length > 2 ? 22 : 26) : (label.length > 2 ? 27 : 31);
  const vY = isToonie ? 67 : 72;
  const value = `<text x="50" y="${vY}" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="${vSize}" fill="${inkC}">${esc(label)}</text>`;
  return `<defs>${defs}</defs>${shape}${inner}${rim}<g transform="${artBox}">${COIN_ART[id](inkC)}</g>${value}`;
}

// ---------- bill drawings (each in a 120 x 96 panel) ----------
const BILL_STYLE = {
  b5:   { strong: '#1f5fa8', tint: '#d9e8f8', ink: '#0d2f57', soft: '#9cc2ea', word: 'FIVE DOLLARS' },
  b10:  { strong: '#6b3fa0', tint: '#e8def5', ink: '#351c57', soft: '#c3a8e3', word: 'TEN DOLLARS' },
  b20:  { strong: '#2d7a3e', tint: '#dbefdd', ink: '#133d1d', soft: '#9fd1a8', word: 'TWENTY DOLLARS' },
  b50:  { strong: '#b3322b', tint: '#f8dcd8', ink: '#5a1410', soft: '#eba59e', word: 'FIFTY DOLLARS' },
  b100: { strong: '#8a5a2b', tint: '#f1e3d2', ink: '#452a10', soft: '#d6b48f', word: 'ONE HUNDRED DOLLARS' },
};

const BILL_ART = {
  // canoe on a lake with sun
  b5: c => `<circle cx="92" cy="24" r="11" fill="${c.soft}"/>
    <path d="M0 62 H120 V96 H0 Z" fill="${c.soft}" opacity=".55"/>
    <path d="M12 56 L108 56 Q104 72 60 72 Q16 72 12 56 Z" fill="${c.strong}"/>
    <circle cx="52" cy="34" r="5" fill="${c.ink}"/><path d="M46 57 L49 42 Q52 39 55 42 L58 57 Z" fill="${c.ink}"/>
    <path d="M40 44 L72 76" stroke="${c.ink}" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="72" cy="77" rx="4.5" ry="2.2" transform="rotate(42 72 77)" fill="${c.ink}"/>
    <path d="M8 84 Q14 81 20 84 M32 88 Q38 85 44 88 M80 86 Q86 83 92 86" fill="none" stroke="${c.strong}" stroke-width="1.6" stroke-linecap="round"/>`,
  // bison on the prairie
  b10: c => `<path d="M0 74 H120 V96 H0 Z" fill="${c.soft}" opacity=".6"/>
    <path fill="${c.strong}" d="M26 60 Q20 44 32 34 Q44 24 60 28 Q72 32 86 36 Q102 38 104 52 L104 76 L98 76 L96 62 L86 62 L84 76 L78 76 L77 62 L52 64 L50 76 L44 76 L43 64 Q36 66 34 64 Q27 66 26 60 Z"/>
    <path fill="${c.ink}" d="M24 50 Q18 50 16 60 Q16 70 24 70 Q32 68 32 58 Q32 50 24 50 Z"/>
    <path d="M20 52 Q15 46 19 42" fill="none" stroke="${c.ink}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M104 50 Q110 54 109 64" fill="none" stroke="${c.strong}" stroke-width="2" stroke-linecap="round"/>
    <circle cx="21" cy="57" r="1.3" fill="#fff"/>`,
  // pine trees by a lake under hills
  b20: c => `<path d="M0 58 L24 34 L44 50 L70 24 L100 52 L120 40 V70 H0 Z" fill="${c.soft}"/>
    <path d="M0 70 H120 V96 H0 Z" fill="${c.soft}" opacity=".5"/>
    ${[[26, 74, 1], [48, 76, .8], [92, 74, 1.1]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c.strong}">
      <path d="M0 -44 L-9 -26 H-4 L-13 -12 H-6 L-16 2 H16 L6 -12 H13 L4 -26 H9 Z"/><rect x="-2.5" y="2" width="5" height="6" fill="${c.ink}"/></g>`).join('')}
    <path d="M60 86 Q66 83 72 86 M10 90 Q16 87 22 90" fill="none" stroke="${c.strong}" stroke-width="1.6" stroke-linecap="round"/>`,
  // prairie grain elevator by a rail line
  b50: c => `<circle cx="98" cy="22" r="10" fill="${c.soft}"/>
    <path d="M0 76 H120 V96 H0 Z" fill="${c.soft}" opacity=".55"/>
    <path d="M36 76 V30 L48 14 L60 30 V76 Z" fill="${c.strong}"/>
    <path d="M42 14 H54 V8 H42 Z" fill="${c.strong}"/>
    <path d="M60 76 V46 H80 V76 Z" fill="${c.strong}" opacity=".8"/>
    <rect x="44" y="38" width="8" height="10" fill="${c.tint}"/>
    <path d="M0 84 H120 M0 88 H120" stroke="${c.ink}" stroke-width="1.6"/>
    ${[6, 18, 30, 42, 54, 66, 78, 90, 102, 114].map(x => `<rect x="${x - 1}" y="82" width="2.2" height="8" fill="${c.ink}"/>`).join('')}`,
  // rocket among stars
  b100: c => `${[[16, 16], [100, 12], [104, 60], [20, 70], [90, 84], [30, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${c.soft}"/>`).join('')}
    <g transform="rotate(30 60 50)">
      <path d="M60 8 Q74 24 72 62 H48 Q46 24 60 8 Z" fill="${c.strong}"/>
      <path d="M48 50 L38 68 L48 64 Z M72 50 L82 68 L72 64 Z" fill="${c.ink}"/>
      <circle cx="60" cy="34" r="6" fill="${c.tint}" stroke="${c.ink}" stroke-width="2"/>
      <path d="M52 64 Q60 90 68 64 Z" fill="#f0a830"/><path d="M56 64 Q60 80 64 64 Z" fill="#fde08a"/></g>`,
};

const LEAF = '10,0 12,4 15,3 14,8 19,6 17,10 20,11 15,14 16,16 11,15 11,20 9,20 9,15 4,16 5,14 0,11 3,10 1,6 6,8 5,3 8,4';

function billBody(id, k) {
  const c = BILL_STYLE[id];
  const n = String(BY_ID[id].cents / 100);
  const cornerSize = n.length > 2 ? 26 : 30;
  const bigSize = n.length > 2 ? 46 : 54;
  return `<defs><clipPath id="${k}p"><rect x="168" y="44" width="114" height="90" rx="8"/></clipPath></defs>
    <rect x="1.5" y="1.5" width="297" height="177" rx="12" fill="${c.tint}" stroke="${c.ink}" stroke-width="3"/>
    <rect x="9" y="9" width="282" height="162" rx="8" fill="none" stroke="${c.strong}" stroke-width="5"/>
    <text x="18" y="43" font-family="${FONT}" font-weight="800" font-size="${cornerSize}" fill="${c.strong}">${n}</text>
    <text x="282" y="164" text-anchor="end" font-family="${FONT}" font-weight="800" font-size="${cornerSize}" fill="${c.strong}">${n}</text>
    <text x="${n.length > 2 ? 182 : 172}" y="33" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="13.5" letter-spacing=".6" fill="${c.ink}">PLAY MONEY — MATH LAB</text>
    <text x="22" y="${n.length > 2 ? 112 : 116}" font-family="${FONT}" font-weight="800" font-size="${bigSize}" fill="${c.ink}">$${n}</text>
    <text x="23" y="${n.length > 2 ? 136 : 138}" font-family="${FONT}" font-weight="700" font-size="${n.length > 2 ? 10.5 : 12}" letter-spacing=".5" fill="${c.strong}">${c.word}</text>
    <polygon points="${LEAF}" transform="translate(22 147) scale(.75)" fill="${c.strong}"/>
    <text x="42" y="161" font-family="${FONT}" font-weight="700" font-size="10" letter-spacing="1" fill="${c.ink}" opacity=".8">NOT REAL MONEY</text>
    <rect x="168" y="44" width="114" height="90" rx="8" fill="#fbfaf6"/>
    <g clip-path="url(#${k}p)"><g transform="translate(168 44) scale(.95 .94)">${BILL_ART[id](c)}</g></g>
    <rect x="168" y="44" width="114" height="90" rx="8" fill="none" stroke="${c.strong}" stroke-width="2.5"/>`;
}

export function moneySVG(id, opts = {}) {
  const d = BY_ID[id];
  if (!d) throw new Error('moneySVG: unknown id ' + id);
  const { w, h } = moneySize(id, opts.scale ?? 1);
  const title = opts.title != null ? String(opts.title) : TITLES[id];
  const k = 'mlm' + (++uid) + id;
  const vb = d.kind === 'coin' ? '0 0 100 100' : '0 0 300 180';
  const body = d.kind === 'coin' ? coinBody(id, k) : billBody(id, k);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}" data-money="${id}"><title>${esc(title)}</title>${body}</svg>`;
}

// ---------- money maths ----------
export function formatCents(cents) {
  const c = Math.round(Number(cents) || 0);
  const a = Math.abs(c);
  const s = '$' + Math.floor(a / 100) + '.' + String(a % 100).padStart(2, '0');
  return c < 0 ? '-' + s : s;
}

// Canadian cash rounding to the nearest 5¢ (1,2 down; 3,4 up to 5; 6,7 down to 5; 8,9 up).
export function cashRound(cents) {
  const c = Math.round(Number(cents) || 0);
  if (c < 0) return -cashRound(-c);
  const r = c % 5;
  return r <= 2 ? c - r : c + (5 - r);
}

export function countPieces(map) {
  let n = 0;
  for (const k in (map || {})) n += Number(map[k]) || 0;
  return n;
}

export function totalCents(map) {
  let t = 0;
  for (const k in (map || {})) if (BY_ID[k]) t += BY_ID[k].cents * (Number(map[k]) || 0);
  return t;
}

function greedy(cents, drawer) {
  const out = {};
  let left = cents;
  for (let i = DENOMS.length - 1; i >= 0; i--) {
    const d = DENOMS[i];
    let n = Math.floor(left / d.cents);
    if (drawer) n = Math.min(n, Math.max(0, Math.floor(Number(drawer[d.id]) || 0)));
    if (n > 0) { out[d.id] = n; left -= n * d.cents; }
  }
  return left === 0 ? out : null;
}

// Fewest pieces of change. drawer = { id: count } limits supply; null = unlimited.
// Returns { id: count } (only ids that are used; {} for 0) or null if impossible.
export function bestChange(cents, drawer = null) {
  const c = Number(cents);
  if (!Number.isInteger(c) || c < 0 || c % 5 !== 0) return null;
  if (c === 0) return {};
  // Canadian coins and bills form a canonical system, so greedy is best when supply is unlimited.
  if (!drawer) return greedy(c, null);

  // Limited supply: bounded min-coin DP in units of 5 cents, using binary splitting.
  const n = c / 5;
  const items = []; // [denomIndex, copies, valueUnits]
  DENOMS.forEach((d, di) => {
    const v = d.cents / 5;
    let have = Math.min(Math.max(0, Math.floor(Number(drawer[d.id]) || 0)), Math.floor(n / v));
    for (let p = 1; have > 0; p *= 2) { const t = Math.min(p, have); items.push([di, t, v * t]); have -= t; }
  });
  const INF = 0x3fffffff;
  const dp = new Int32Array(n + 1).fill(INF);
  dp[0] = 0;
  const take = items.map(() => new Uint8Array(n + 1));
  items.forEach(([, copies, val], ii) => {
    const tk = take[ii];
    for (let j = n; j >= val; j--) {
      const prev = dp[j - val];
      if (prev !== INF && prev + copies < dp[j]) { dp[j] = prev + copies; tk[j] = 1; }
    }
  });
  if (dp[n] === INF) return null;
  // Prefer the familiar "biggest first" answer when it is just as short.
  const g = greedy(c, drawer);
  if (g && countPieces(g) === dp[n]) return g;
  const out = {};
  let j = n;
  for (let ii = items.length - 1; ii >= 0 && j > 0; ii--) {
    if (take[ii][j]) {
      const [di, copies, val] = items[ii];
      const id = DENOMS[di].id;
      out[id] = (out[id] || 0) + copies;
      j -= val;
    }
  }
  return out;
}
