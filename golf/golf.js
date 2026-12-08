// ==========================================================
//  GOLF - SIMULATOR - V1  (script #1, build golf-1, Dec 3 2026; now build golf-20, Dec 8 2026: rolling greens)
//  Rory: "I had an idea about a golf simulator ... start with the simulator, and then
//  we'll see what works and if you can pick that course out or not."
//  First draft. Third-person golfer, 3-click swing meter, 8 clubs, wind, lies,
//  water (penalty area) and out of bounds, putting with a power slider and green slope,
//  scorecard, rules/vocabulary tips. Hole layouts live in courses.js (data only).
//  Test hook: window.GOLF
// ==========================================================
import * as THREE from 'three';
import { COURSES } from './courses.js?v=6';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const YD = 0.9144;                    // metres in a yard
const G = 9.81;
const CUP_R = 0.15;                   // golf-7 (Rory: "the hole that it goes in is quite small"): the ball is drawn about 3x real size,
                                      // so the cup is drawn (and catches the ball) at the same scale: a real cup is 2.5 balls across. Real cup: 0.054 m.
const CUP_CATCH = 0.1;               // the ball's centre must get this close to drop (drawn cup edge minus about the ball's radius)
const BALL_VR = 0.053;                // drawn ball radius (real 0.0214). golf-11 (Rory): about 3/4 of the old 0.07 so the club head shows
const BALL_Y = BALL_VR + 0.035;       // golf-7 (Rory: "the ball rides a third of the way into the grass"): sit on top of the grass layers
const BALL_R = 0.0214;
const toYd = m => m / YD;
const fmtD = m => `${Math.round(toYd(m))} yd <small>(${Math.round(m)} m)</small>`;
const fmtDplain = m => `${Math.round(toYd(m))} yd (${Math.round(m)} m)`;
const fmtShort = m => m < 10 ? `${(m * 3.281).toFixed(0)} ft (${m.toFixed(1)} m)` : fmtDplain(m);

// ---------- clubs ----------
// carry and roll in yards (typical recreational golfer), launch angle in degrees, apex in metres, flight time in s
const CLUBS = [
  { id: 'D',  name: 'Driver',          carry: 230, roll: 22, launch: 12, apex: 28, T: 6.4, curve: 1.25 },
  { id: '3W', name: '3 wood',          carry: 210, roll: 16, launch: 14, apex: 27, T: 6.0, curve: 1.15 },
  { id: '5i', name: '5 iron',          carry: 180, roll: 10, launch: 17, apex: 26, T: 5.6, curve: 1.0 },
  { id: '7i', name: '7 iron',          carry: 155, roll: 7,  launch: 20, apex: 25, T: 5.2, curve: 0.9 },
  { id: '9i', name: '9 iron',          carry: 130, roll: 4,  launch: 26, apex: 24, T: 4.9, curve: 0.8 },
  { id: 'PW', name: 'Pitching wedge',  carry: 110, roll: 3,  launch: 30, apex: 23, T: 4.6, curve: 0.7 },
  { id: 'SW', name: 'Sand wedge',      carry: 80,  roll: 2,  launch: 36, apex: 19, T: 4.2, curve: 0.6 },
  { id: 'P',  name: 'Putter',          carry: 0,   roll: 0,  launch: 0,  apex: 0,  T: 0,   curve: 0 }
];
const PUTTER = CLUBS.length - 1;

// surfaces: rolling slow-down (m/s²), how far a landing ball runs, and how a shot from this lie behaves
const SURF = {
  tee:     { name: 'Tee box',  decel: 1.6, runOut: 1.0, carryF: 1.0,  errF: 1.0 },
  fairway: { name: 'Fairway',  decel: 1.6, runOut: 1.0, carryF: 1.0,  errF: 1.0 },
  fringe:  { name: 'Fringe',   decel: 1.1, runOut: 0.8, carryF: 1.0,  errF: 1.0 },
  green:   { name: 'Green',    decel: 0.55, runOut: 0.8, carryF: 1.0, errF: 1.0 },
  rough:   { name: 'Rough',    decel: 4.0, runOut: 0.35, carryF: 0.85, errF: 1.4 },
  sand:    { name: 'Bunker (sand)', decel: 9.0, runOut: 0.05, carryF: 0.65, errF: 1.5 },
  water:   { name: 'Water',    decel: 99, runOut: 0, carryF: 0, errF: 1 },
  ob:      { name: 'Out of bounds', decel: 4.0, runOut: 0.35, carryF: 0.85, errF: 1.4 }
};

// ---------- tips (rules and vocabulary, shown the first time) ----------
const TIPS = {
  par: ['Par', 'Par is the number of strokes a good golfer is expected to need for a hole. Par 3 = one shot to the green and two putts. Par 4 = two shots and two putts. Par 5 = three shots and two putts.'],
  tee: ['Tee box and honour', 'Start each hole between the two tee markers. The player with the best score on the last hole goes first. That is called having the <b>honour</b>.'],
  meter: ['The swing meter', '<b>Hold SWING down</b>: the power climbs while you hold. Let go at the ½ mark for a half swing, ¾ for three-quarters, the 100% line for a full swing. Keep holding into the <b>red</b> for an overswing (up to 125%): more distance, but the ball curves more. (A quick tap instead swings at the <b>SWING SIZE</b> slider.) For more control, press again to set the power yourself, and a 3rd time when the marker comes back to the white line: early = hook (left), late = slice (right). Stop early and the ball curves left (hook). Stop late and it curves right (slice).'],
  wind: ['Wind', 'Wind pushes the ball while it is in the air. Into the wind the ball goes shorter, with the wind it goes farther. A crosswind pushes it sideways, so aim into the wind.'],
  fairway: ['Fairway', 'The short grass between the tee and the green. Shots from the fairway are the easiest to hit.'],
  rough: ['Rough', 'The longer grass beside the fairway. The ball does not go as far from the rough and it is harder to control.'],
  sand: ['Bunker (sand trap)', 'You may not touch the sand with your club before your swing. That is a two-stroke penalty. Rake the sand when you leave. The sand wedge works best here.'],
  green: ['Green', 'The short, smooth grass around the hole. Use the putter. Mark your ball, fix your ball mark (pitch mark) and never walk on another player\'s putting line.'],
  fringe: ['Fringe (first cut)', 'The slightly longer grass around the green. Most players putt from here.'],
  slope: ['Reading the green', 'The arrows on the green point <b>downhill</b>; bigger arrows mean steeper. Greens have mounds and hollows, so the ball can break one way and then the other. Read the arrows along your line and aim a little uphill of the hole.'],
  water: ['Water: penalty area', 'One-stroke penalty. Drop a ball behind the spot where your ball last crossed into the water, keeping that spot between you and the hole.'],
  ob: ['Out of bounds (white stakes)', 'Stroke and distance: add one penalty stroke and play again from where you hit the last shot.'],
  tree: ['Trees', 'Your ball hit a tree. If your ball heads toward other people, shout <b>"Fore!"</b> to warn them.'],
  pickup: ['Pick up', 'To keep play moving, many friendly games stop at double par. Your score for this hole is double par.'],
  ace: ['Hole in one (ace)', 'Into the hole with your first shot. Very rare!'],
  albatross: ['Albatross', 'Three under par on one hole, like a 2 on a par 5.'],
  eagle: ['Eagle', 'Two under par on one hole, like a 3 on a par 5.'],
  birdie: ['Birdie', 'One under par on one hole, like a 3 on a par 4.'],
  parScore: ['Par (score)', 'You took exactly par for the hole. Well played.'],
  bogey: ['Bogey', 'One over par on one hole, like a 5 on a par 4.'],
  double: ['Double bogey', 'Two over par on one hole.'],
  triple: ['Triple bogey', 'Three over par on one hole.'],
  etiquette: ['Etiquette', 'Stand still and stay quiet while someone swings. Stand off to the side, never right behind or in front. Keep up with the group ahead.'],
  scorecard: ['Scorecard', '"E" means even par. "+2" means two over par. "−1" means one under par. Lowest score wins.'],
  range: ['Driving range', 'Every club goes a different distance. Carry = distance in the air. Total = carry plus roll.']
};
let tipsSeen = {};
try { tipsSeen = JSON.parse(localStorage.getItem('golfTipsSeen') || '{}'); } catch (e) { tipsSeen = {}; }
const tipQueue = [];
function tip(key, force) {
  if (!TIPS[key] || (tipsSeen[key] && !force)) return;
  tipsSeen[key] = 1; try { localStorage.setItem('golfTipsSeen', JSON.stringify(tipsSeen)); } catch (e) {}
  if (!tipQueue.includes(key)) tipQueue.push(key);
  showTip();
}
function showTip() {
  const el = $('tip');
  if (!el.hidden || !tipQueue.length) return;
  const key = tipQueue.shift(); const [t, body] = TIPS[key];
  el.innerHTML = `<button class="x" id="tipX" title="Close">✕</button><div class="tt">${t}</div><div>${body}</div>`;
  el.hidden = false; $('tipX').onclick = closeTip;
  clearTimeout(showTip.t); showTip.t = setTimeout(() => { if (!el.hidden) closeTip(); }, 16000);
}
function closeTip() { $('tip').hidden = true; setTimeout(showTip, 200); }

// ---------- geometry helpers (all in METRES in the hole's own flat map) ----------
function inPoly(x, y, pts) {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c;
  }
  return c;
}
function inEllipse(x, y, e, scale = 1) {
  const r = -e.rot * Math.PI / 180; const dx = x - e.c[0], dy = y - e.c[1];
  const u = dx * Math.cos(r) - dy * Math.sin(r), v = dx * Math.sin(r) + dy * Math.cos(r);
  return (u * u) / (e.rx * e.rx * scale * scale) + (v * v) / (e.ry * e.ry * scale * scale) <= 1;
}
function ellipsePts(e, scale = 1, n = 40) {
  const r = (e.rot || 0) * Math.PI / 180; const out = [];
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2; const u = Math.cos(a) * e.rx * scale, v = Math.sin(a) * e.ry * scale;
    out.push([e.c[0] + u * Math.cos(r) - v * Math.sin(r), e.c[1] + u * Math.sin(r) + v * Math.cos(r)]);
  }
  return out;
}
const inShape = (x, y, s) => s.pts ? inPoly(x, y, s.pts) : inEllipse(x, y, s);
const shapePts = s => s.pts || ellipsePts(s);

// convert a hole from yards (data) to metres (play)
function holeToMetres(h) {
  const P = p => [p[0] * YD, p[1] * YD];
  const S = s => s.pts ? { pts: s.pts.map(P) } : { c: P(s.c), rx: s.rx * YD, ry: s.ry * YD, rot: s.rot || 0 };
  return {
    src: h, name: h.name, par: h.par, note: h.note || '', yards: h.yards,
    tee: P(h.tee), pin: P(h.pin),
    fairways: (h.fairways || []).map(f => f.map(P)),
    green: { c: P(h.green.c), rx: h.green.rx * YD, ry: h.green.ry * YD, rot: h.green.rot || 0, slope: h.green.slope || [0, 0] },
    bunkers: (h.bunkers || []).map(S), water: (h.water || []).map(S),
    trees: (h.trees || []).map(t => ({ x: t[0] * YD, y: t[1] * YD, kind: t[2], h: t[3] * YD, r: (t[2] === 'oak' ? 4.2 : t[2] === 'spruce' ? 2.6 : 2.8) })),
    bounds: h.bounds.map(P), aim: (h.aim || []).map(P), targets: (h.targets || []).map(P)
  };
}

// ---------- state ----------
const S = {
  course: null, courseIdx: 0, holeIdx: 0, hole: null,
  ball: { x: 0, y: 0 }, prev: { x: 0, y: 0 }, lie: 'tee', lastLie: 'tee',
  club: 0, aim: 0, putt: 0.4,          // aim = bearing in radians (0 = straight up the hole, + = right)
  strokes: 0, penalties: 0, scores: [], wind: { speed: 0, dir: 0 },
  phase: 'menu',                       // menu | flyover | aim | power | acc | swing | flight | rest | holed | done
  meter: 0, power: 0, acc: 0, meterT: 0,
  shot: null, playT: 0, traces: [], lastShot: null, flyover: true, puttsThisHole: 0, rangeShots: 0, puttMade: 0, puttTries: 0
};

// ---------- surfaces ----------
function surfaceAt(x, y, h = S.hole) {
  if (!inPoly(x, y, h.bounds)) return 'ob';
  for (const w of h.water) if (inShape(x, y, w)) return 'water';
  if (inEllipse(x, y, h.green)) return 'green';
  for (const b of h.bunkers) if (inShape(x, y, b)) return 'sand';
  if (inEllipse(x, y, h.green, 1.18)) return 'fringe';
  const t = h.tee; if (Math.abs(x - t[0]) < 6 && y - t[1] > -5 && y - t[1] < 6) return 'tee';
  for (const f of h.fairways) if (inPoly(x, y, f)) return 'fairway';
  return 'rough';
}
const isPuttLie = l => l === 'green' || l === 'fringe';
// golf-20 (Rory, Dec 8 2026: "make the greens a little bit more up and downy ... more interesting to putt"):
// each green now has 3 or 4 gentle mounds and hollows on top of its overall tilt. They are made from the hole's
// name, so a hole always has the same green. They fade to nothing at the fringe edge and flatten out around the cup.
// Steepest spots stay about 3.5 % so a ball can still stop. A green with slope [0,0] (practice) or bumps:0 stays flat.
function ellipseR(x, y, e) {   // 0 at the centre, 1 on the green's edge
  const r = -e.rot * Math.PI / 180; const dx = x - e.c[0], dy = y - e.c[1];
  const u = dx * Math.cos(r) - dy * Math.sin(r), v = dx * Math.sin(r) + dy * Math.cos(r);
  return Math.sqrt((u * u) / (e.rx * e.rx) + (v * v) / (e.ry * e.ry));
}
function makeBumps(h) {
  const g = h.green, src = h.src.green || {};
  if (src.bumps === 0 || (Math.abs(g.slope[0]) + Math.abs(g.slope[1]) === 0)) return [];
  let seed = 7; for (const ch of (h.name || '') + h.par + g.c[0].toFixed(1)) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const n = src.bumps || 3 + Math.floor(rnd() * 2), out = [], R = Math.min(g.rx, g.ry);
  const rot = g.rot * Math.PI / 180;
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, d = 0.15 + rnd() * 0.55;
    const u = Math.cos(a) * g.rx * d, v = Math.sin(a) * g.ry * d;
    const sig = R * (0.28 + rnd() * 0.2);
    const amp = (i % 2 ? -1 : 1) * sig * (0.022 + rnd() * 0.012);   // peak slope about 0.6 x amp / sig, so 1.3 to 2 %
    out.push({ x: g.c[0] + u * Math.cos(rot) - v * Math.sin(rot), y: g.c[1] + u * Math.sin(rot) + v * Math.cos(rot), s2: 2 * sig * sig, amp });
  }
  return out;
}
function bumpRaw(x, y, B) { let z = 0; for (const b of B) { const dx = x - b.x, dy = y - b.y; z += b.amp * Math.exp(-(dx * dx + dy * dy) / b.s2); } return z; }
// height of the mounds (metres) at x,y; the overall tilt is left out so the drawn green stays level at its edges
function greenBumpH(x, y, h = S.hole) {
  if (!h || !h.bumps || !h.bumps.length) return 0;
  const r = ellipseR(x, y, h.green); if (r >= 1.18) return 0;
  const fade = r <= 0.95 ? 1 : (t => 1 - t * t * (3 - 2 * t))((r - 0.95) / 0.23);
  const z = bumpRaw(x, y, h.bumps);
  const dp = Math.hypot(x - h.pin[0], y - h.pin[1]); const w = Math.exp(-(dp * dp) / 2.2);   // flatter round the cup
  return (z * (1 - w) + h.pinBump * w + (h.zOff || 0)) * fade;   // zOff lifts the hollows above the fairway (a slightly raised green)
}
function slopeAcc(x, y, h = S.hole) {
  if (!inEllipse(x, y, h.green, 1.18)) return [0, 0];
  const k = G * 5 / 7, e = 0.05;
  const gx = (greenBumpH(x + e, y, h) - greenBumpH(x - e, y, h)) / (2 * e), gy = (greenBumpH(x, y + e, h) - greenBumpH(x, y - e, h)) / (2 * e);
  return [(h.green.slope[0] - gx) * k, (h.green.slope[1] - gy) * k];
}
function setupBumps(h = S.hole) {
  h.bumps = makeBumps(h); h.pinBump = h.bumps.length ? bumpRaw(h.pin[0], h.pin[1], h.bumps) : 0;
  // keep the steepest spot (tilt + mounds) at or under 3.6 % so a ball can stop anywhere on the green
  const g = h.green, k = G * 5 / 7;
  const lift = () => { h.zOff = 0; let mn = 0;
    for (let i = -1; i <= 1; i += 0.05) for (let j = -1; j <= 1; j += 0.05) mn = Math.min(mn, greenBumpH(g.c[0] + i * g.rx * 1.18, g.c[1] + j * g.ry * 1.18, h));
    h.zOff = -mn + 0.01; };
  for (let it = 0; it < 20 && h.bumps.length; it++) {
    lift(); let mx = 0;
    for (let i = -1; i <= 1; i += 0.08) for (let j = -1; j <= 1; j += 0.08) {
      const x = g.c[0] + i * g.rx * 1.18, y = g.c[1] + j * g.ry * 1.18; const a = slopeAcc(x, y, h); mx = Math.max(mx, Math.hypot(a[0], a[1]) / k);
    }
    if (mx <= 0.036) break;
    for (const b of h.bumps) b.amp *= 0.88; h.pinBump = bumpRaw(h.pin[0], h.pin[1], h.bumps);
  }
  if (h.bumps.length) lift();
}

// ---------- the ball simulation (deterministic, so tests can preview a shot) ----------
// returns { samples:[[x,y,h]...] at 60 Hz, landIdx, result:{type, x, y, lie}, carry, total, curveTxt }
function simulate(opt) {
  const h = S.hole, dt = 1 / 60;
  const club = CLUBS[opt.club]; const start = { x: opt.x, y: opt.y }; const lie = opt.lie;
  const aim = opt.aim; const dir = [Math.sin(aim), Math.cos(aim)], perp = [Math.cos(aim), -Math.sin(aim)];
  const samples = []; let x = start.x, y = start.y, vx = 0, vy = 0;
  let landIdx = 0, hitTree = false, carry = 0;
  const wind = opt.wind || S.wind; const wx = Math.sin(wind.dir) * wind.speed, wy = Math.cos(wind.dir) * wind.speed;
  const along = wx * dir[0] + wy * dir[1], cross = wx * perp[0] + wy * perp[1];
  if (opt.club !== PUTTER) {
    const sf = SURF[lie] || SURF.rough;
    let lieF = sf.carryF; if (lie === 'sand' && club.id === 'SW') lieF = 0.85; if (club.id === 'D' && lie !== 'tee') lieF *= 0.88;
    const p = clamp(opt.power, 0.05, 1.25);
    // golf-3 (Rory: "I am consistently slicing"): a small dead-on zone around the white line, and small misses curve much less
    const a0 = Math.abs(opt.acc), aEff = Math.sign(opt.acc) * Math.max(0, a0 - 0.03) * (0.45 + 0.55 * Math.min(1, a0 / 0.15));
    let e = aEff * sf.errF; if (p > 1) e *= 1 + (p - 1) * 6;
    const hf = club.apex / 28;
    const carryM = club.carry * YD * p * lieF * (1 + 0.03 * along * hf);   // golf-11: wind counts more (was 0.018)
    const T = club.T * (0.55 + 0.45 * p), H = club.apex * (0.35 + 0.65 * p) * (lie === 'rough' ? 0.85 : 1);
    const drift = cross * T * 0.6 * hf;   // golf-11: was 0.33
    const k = 0.9, norm = 1 - Math.exp(-k);
    const N = Math.max(2, Math.round(T / dt));
    for (let i = 0; i <= N; i++) {
      const u = i / N; const s = carryM * (1 - Math.exp(-k * u)) / norm;
      const lat = carryM * e * (0.35 * u + u * u) * club.curve + drift * Math.pow(u, 1.6);
      const hh = H * Math.sin(Math.PI * Math.pow(u, 0.82));
      x = start.x + dir[0] * s + perp[0] * lat; y = start.y + dir[1] * s + perp[1] * lat;
      samples.push([x, y, hh]);
      if (i > 3 && hh > 1.2) {                          // hit a tree?
        for (const t of h.trees) {
          if (hh < t.h && hh > t.h * 0.3 && Math.hypot(x - t.x, y - t.y) < t.r * (1 - 0.5 * Math.abs((hh - t.h * 0.62) / (t.h * 0.45)))) { hitTree = true; break; }
        }
        if (hitTree) break;
      }
    }
    if (hitTree) {                                      // ball drops out of the tree
      let [hx, hy, hh] = samples[samples.length - 1]; const [px, py] = samples[samples.length - 2];
      let fvx = (hx - px) / dt * 0.08, fvy = (hy - py) / dt * 0.08, vz = 0;
      while (hh > 0) { vz -= G * dt; hh += vz * dt; hx += fvx * dt; hy += fvy * dt; samples.push([hx, hy, Math.max(0, hh)]); }
      x = hx; y = hy; vx = fvx * 0.5; vy = fvy * 0.5;
    } else {
      const a = samples[samples.length - 1], b = samples[samples.length - 3];
      const dx = a[0] - b[0], dy = a[1] - b[1], d = Math.hypot(dx, dy) || 1;
      const land = surfaceAt(x, y);
      if (land !== 'water') {
        const runYd = club.roll * (0.4 + 0.6 * p) * (SURF[land] || SURF.rough).runOut * (1 + 0.02 * along);
        const v0 = Math.sqrt(2 * (SURF[land] || SURF.rough).decel * Math.max(0, runYd) * YD);
        vx = dx / d * v0; vy = dy / d * v0;
      }
    }
    landIdx = samples.length - 1; carry = Math.hypot(x - start.x, y - start.y);
    opt._curve = e;
  } else {
    // putt: the slider sets how far the ball would roll on a FLAT green
    const dist = opt.dist != null ? opt.dist : opt.power * 30;
    const v0 = Math.sqrt(2 * SURF.green.decel * Math.max(0.05, dist));
    vx = dir[0] * v0; vy = dir[1] * v0; samples.push([x, y, 0]); landIdx = 0;
  }
  // ---------- roll ----------
  const result = { type: 'rest', x, y, lie: 'rough', hitTree };
  if (surfaceAt(x, y) === 'water') {
    Object.assign(result, { type: 'water', ...waterDrop(samples, start, landIdx) });
    return { samples, landIdx, result, carry, total: carry };
  }
  const sub = 4, ddt = dt / sub; let t = 0, bounceT = 0; const pin = h.pin;
  const hop = opt.club !== PUTTER && !hitTree;
  while (t < 30) {
    let done = false;
    for (let k = 0; k < sub; k++) {
      const surf = surfaceAt(x, y); const sp = Math.hypot(vx, vy);
      if (surf === 'water') {
        Object.assign(result, { type: 'water', ...waterDrop(samples, start, samples.length - 1) });
        return { samples, landIdx, result, carry, total: Math.hypot(x - start.x, y - start.y) };
      }
      const a = (SURF[surf] || SURF.rough).decel; const [sx, sy] = slopeAcc(x, y);
      if (sp < 0.03 && Math.hypot(sx, sy) < a * 0.5) { vx = vy = 0; done = true; break; }
      const nx = x + vx * ddt, ny = y + vy * ddt;
      // the cup
      if (S.course.mode !== 'range') {
        const ex = nx - x, ey = ny - y, L2 = ex * ex + ey * ey || 1e-9;
        const tt = clamp(((pin[0] - x) * ex + (pin[1] - y) * ey) / L2, 0, 1);
        const cd = Math.hypot(x + ex * tt - pin[0], y + ey * tt - pin[1]);
        if (cd < CUP_CATCH && sp < 1.6 * (1 - 0.55 * (cd / CUP_CATCH) ** 2)) {   /* golf-7: Rory finds putting easy, so the catch stays tighter than the drawn cup */
          samples.push([pin[0], pin[1], -0.05]);
          Object.assign(result, { type: 'holed', x: pin[0], y: pin[1], lie: 'green' });
          return { samples, landIdx, result, carry, total: Math.hypot(pin[0] - start.x, pin[1] - start.y) };
        }
      }
      x = nx; y = ny;
      const ns = Math.max(0, sp - a * ddt); const f = sp > 0 ? ns / sp : 0;
      vx = vx * f + sx * ddt; vy = vy * f + sy * ddt;
    }
    t += dt; bounceT += dt;
    const bh = hop ? Math.abs(Math.sin(bounceT * 7)) * 0.9 * Math.exp(-bounceT * 4) : 0;
    samples.push([x, y, bh]);
    if (done) break;
  }
  // golf-8 (Rory's screenshot: the ball stopped hanging over the drawn hole): a ball that stops with its centre over the
  // hole falls in (more than half the ball is over the hole), like a real ball on the lip.
  { const pin = h.pin; if (S.course.mode !== 'range' && pin && Math.hypot(x - pin[0], y - pin[1]) < CUP_R) {
    samples.push([pin[0], pin[1], -0.05]);
    Object.assign(result, { type: 'holed', x: pin[0], y: pin[1], lie: 'green' });
    return { samples, landIdx, result, carry, total: Math.hypot(pin[0] - start.x, pin[1] - start.y) };
  } }
  const restLie = surfaceAt(x, y);
  result.x = x; result.y = y; result.lie = restLie;
  if (restLie === 'ob') result.type = 'ob';
  return { samples, landIdx, result, carry, total: Math.hypot(x - start.x, y - start.y) };
}

// Water: find where the ball last crossed into the water, drop 2 yd behind it on the line from the hole.
function waterDrop(samples, start, idx) {
  let i = Math.min(idx, samples.length - 1);
  while (i > 0 && surfaceAt(samples[i][0], samples[i][1]) === 'water') i--;
  const cx = samples[i][0], cy = samples[i][1];
  const pin = S.hole.pin; let dx = cx - pin[0], dy = cy - pin[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
  for (let back = 2; back < 60; back += 2) {
    const px = cx + dx * back * YD, py = cy + dy * back * YD; const s = surfaceAt(px, py);
    if (s !== 'water' && s !== 'ob') return { x: px, y: py, crossX: cx, crossY: cy, lie: s };
  }
  return { x: start.x, y: start.y, crossX: cx, crossY: cy, lie: surfaceAt(start.x, start.y) };
}

// ---------- renderer / scene ----------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
$('view').append(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9cc9ef);
scene.fog = new THREE.Fog(0xb7d6ee, 250, 900);
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 2000);
scene.add(new THREE.HemisphereLight(0xdfefff, 0x4a6a2a, 1.0));
const sun = new THREE.DirectionalLight(0xfff3dd, 1.6); sun.position.set(-120, 200, 80); scene.add(sun);
addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); drawMap(); });

const W = (x, y, h = 0) => new THREE.Vector3(x, h, -y);       // hole map (x right, y forward) -> world
let holeGroup = new THREE.Group(); scene.add(holeGroup);
const sky = new THREE.Mesh(new THREE.SphereGeometry(1500, 24, 12), new THREE.MeshBasicMaterial({ color: 0x9cc9ef, side: THREE.BackSide, fog: false }));
scene.add(sky);

function flatMesh(pts, color, yh) {
  const sh = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
  const g = new THREE.ShapeGeometry(sh); g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color })); m.position.y = yh; return m;
}
function stake(x, y, color) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.0, 5), new THREE.MeshLambertMaterial({ color }));
  m.position.copy(W(x, y, 0.5)); return m;
}
function stakesAlong(pts, color, every, group, closed = true) {
  const n = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]; const d = Math.hypot(b[0] - a[0], b[1] - a[1]); const k = Math.max(1, Math.floor(d / every));
    for (let j = 0; j < k; j++) group.add(stake(a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k, color));
  }
}

let flag, cupRing, slopeArrows, aimLine, landRing, puttDot;
// golf-20: a round mesh (rings x spokes) lifted by the green's mounds, so the hills show in the light
function bumpyEllipse(e, scale, color, yh) {
  const rings = 22, segs = 72, rot = (e.rot || 0) * Math.PI / 180, pos = [], idx = [], col = [], base = new THREE.Color(color);
  const P = (rr, a) => { const u = Math.cos(a) * e.rx * scale * rr, v = Math.sin(a) * e.ry * scale * rr;
    const x = e.c[0] + u * Math.cos(rot) - v * Math.sin(rot), y = e.c[1] + u * Math.sin(rot) + v * Math.cos(rot);
    const z = greenBumpH(x, y); pos.push(x, yh + z, -y);
    const f = clamp(0.84 + z * 3.2, 0.74, 1.26); col.push(base.r * f, base.g * f, base.b * f); };   // lighter on the crowns, darker in the hollows
  P(0, 0);
  for (let i = 1; i <= rings; i++) for (let j = 0; j < segs; j++) P(i / rings, j / segs * Math.PI * 2);
  for (let j = 0; j < segs; j++) idx.push(0, 1 + j, 1 + (j + 1) % segs);
  for (let i = 1; i < rings; i++) for (let j = 0; j < segs; j++) {
    const a = 1 + (i - 1) * segs + j, b = 1 + (i - 1) * segs + (j + 1) % segs, c = a + segs, d = b + segs;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  return new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }));
}
function buildHole() {
  holeGroup.remove(ballMesh, ballShadow, golfer, traceLine); scene.remove(holeGroup); holeGroup.traverse(o => { if (o.geometry) o.geometry.dispose(); });
  holeGroup = new THREE.Group(); scene.add(holeGroup);
  const h = S.hole;
  // farm field outside the course, rough inside the bounds
  const field = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshLambertMaterial({ color: 0xc8b46a }));
  field.rotation.x = -Math.PI / 2; field.position.y = -0.02; holeGroup.add(field);
  holeGroup.add(flatMesh(h.bounds, 0x4f8a37, 0.0));
  for (const f of h.fairways) holeGroup.add(flatMesh(f, 0x74b84c, 0.012));
  // mowing stripes on fairways (a few lighter bands)
  setupBumps(h);
  holeGroup.add(bumpyEllipse(h.green, 1.18, 0x6fbf4f, 0.02));
  holeGroup.add(bumpyEllipse(h.green, 1, 0x86d65c, 0.026));
  for (const b of h.bunkers) { holeGroup.add(flatMesh(shapePts(b).map(p => p), 0xd9c690, 0.03)); holeGroup.add(flatMesh(shrink(shapePts(b), 0.85), 0xeadcaa, 0.034)); }
  for (const w of h.water) { holeGroup.add(flatMesh(shapePts(w), 0x2d6aa3, 0.035)); stakesAlong(shapePts(w), 0xf4c20d, 9, holeGroup); }
  // tee box and markers
  const t = h.tee; if (S.course.mode !== 'putt') { holeGroup.add(flatMesh([[t[0] - 6, t[1] - 5], [t[0] + 6, t[1] - 5], [t[0] + 6, t[1] + 6], [t[0] - 6, t[1] + 6]], 0x7cc552, 0.016));
  for (const sx of [-3, 3]) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), new THREE.MeshLambertMaterial({ color: 0x2563eb })); m.position.copy(W(t[0] + sx, t[1] + 1, 0.1)); holeGroup.add(m); } }   // golf-3: no tee box or blue tee markers on the putting course
  // out of bounds: white stakes
  if (S.course.mode !== 'putt') stakesAlong(h.bounds, 0xffffff, 14, holeGroup);
  // trees (instanced)
  const kinds = { aspen: { trunk: 0xe8e6dc, crown: 0x8fc24a, crownG: new THREE.SphereGeometry(1, 9, 7) },
                  oak:   { trunk: 0x5a4330, crown: 0x3f6f2a, crownG: new THREE.IcosahedronGeometry(1, 1) },
                  spruce:{ trunk: 0x5a4330, crown: 0x2e5233, crownG: new THREE.ConeGeometry(1, 1, 8) } };
  const trunkG = new THREE.CylinderGeometry(0.18, 0.28, 1, 6);
  for (const k of Object.keys(kinds)) {
    const list = h.trees.filter(t => t.kind === k); if (!list.length) continue;
    const tm = new THREE.InstancedMesh(trunkG, new THREE.MeshLambertMaterial({ color: kinds[k].trunk }), list.length);
    const cm = new THREE.InstancedMesh(kinds[k].crownG, new THREE.MeshLambertMaterial({ color: kinds[k].crown, flatShading: true }), list.length);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), Sc = new THREE.Vector3();
    list.forEach((tr, i) => {
      const th = tr.h * (k === 'oak' ? 0.4 : 0.55);
      M.compose(W(tr.x, tr.y, th / 2), Q, Sc.set(1, th, 1)); tm.setMatrixAt(i, M);
      if (k === 'aspen') M.compose(W(tr.x, tr.y, tr.h * 0.62), Q, Sc.set(tr.r * 0.85, tr.h * 0.4, tr.r * 0.85));
      else if (k === 'oak') M.compose(W(tr.x, tr.y, tr.h * 0.62), Q, Sc.set(tr.r, tr.h * 0.38, tr.r));
      else M.compose(W(tr.x, tr.y, tr.h * 0.55), Q, Sc.set(tr.r, tr.h * 0.8, tr.r));
      cm.setMatrixAt(i, M);
    });
    holeGroup.add(tm, cm);
  }
  // range targets
  for (const tg of h.targets) {
    holeGroup.add(flatMesh(ellipsePts({ c: tg, rx: 7, ry: 7, rot: 0 }), 0x86d65c, 0.03));
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.4, 5), new THREE.MeshLambertMaterial({ color: 0xffffff })); p.position.copy(W(tg[0], tg[1], 1.2)); holeGroup.add(p);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.45), new THREE.MeshLambertMaterial({ color: 0xffd84a, side: THREE.DoubleSide })); fl.position.copy(W(tg[0] + 0.35, tg[1], 2.15)); holeGroup.add(fl);
  }
  // flag and cup
  flag = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.3, 6), new THREE.MeshLambertMaterial({ color: 0xffffff })); pole.position.y = 1.15;
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.4).translate(0.3, 0, 0), new THREE.MeshLambertMaterial({ color: 0xdc2626, side: THREE.DoubleSide })); cloth.position.set(0, 2.05, 0);   // golf-3: hinged at the pole so it turns around the pole and streams downwind
  flag.add(pole, cloth); flag.position.copy(W(h.pin[0], h.pin[1], greenBumpH(h.pin[0], h.pin[1]))); holeGroup.add(flag);
  cupRing = new THREE.Mesh(new THREE.CircleGeometry(CUP_R, 20), new THREE.MeshBasicMaterial({ color: 0x111111 })); cupRing.rotation.x = -Math.PI / 2; cupRing.position.copy(W(h.pin[0], h.pin[1], 0.03 + greenBumpH(h.pin[0], h.pin[1]))); holeGroup.add(cupRing);
  const cupBig = new THREE.Mesh(new THREE.RingGeometry(CUP_R * 1.02, CUP_R * 2.2, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 })); cupBig.rotation.x = -Math.PI / 2; cupBig.position.copy(W(h.pin[0], h.pin[1], 0.029 + greenBumpH(h.pin[0], h.pin[1]))); holeGroup.add(cupBig);
  // slope arrows on the green
  slopeArrows = new THREE.Group(); holeGroup.add(slopeArrows);
  // golf-20: each arrow shows the slope right where it sits (bigger arrow = steeper), so the mounds can be read
  {
    const shape = new THREE.Shape([new THREE.Vector2(-0.18, -0.5), new THREE.Vector2(0.18, -0.5), new THREE.Vector2(0.18, 0.1), new THREE.Vector2(0.4, 0.1), new THREE.Vector2(0, 0.6), new THREE.Vector2(-0.4, 0.1), new THREE.Vector2(-0.18, 0.1)]);
    const ag = new THREE.ShapeGeometry(shape); ag.rotateX(-Math.PI / 2);
    const am = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4 });
    const g = h.green; const step = 3.0; const k = G * 5 / 7;
    for (let gx = -g.rx; gx <= g.rx; gx += step) for (let gy = -g.ry; gy <= g.ry; gy += step) {
      const px = g.c[0] + gx, py = g.c[1] + gy;
      if (!inEllipse(px, py, g, 0.92) || Math.hypot(px - h.pin[0], py - h.pin[1]) < 1.5) continue;
      const [ax, ay] = slopeAcc(px, py); const sm = Math.hypot(ax, ay) / k; if (sm < 0.002) continue;
      const a = new THREE.Mesh(ag, am); a.position.copy(W(px, py, 0.06 + greenBumpH(px, py))); a.rotation.y = -Math.atan2(ax, ay); a.scale.setScalar(0.35 + Math.min(0.7, sm * 25)); slopeArrows.add(a);
    }
  }
  slopeArrows.visible = false;
  // aim line, landing ring, putt dot
  aimLine = new THREE.Group(); holeGroup.add(aimLine);
  landRing = new THREE.Mesh(new THREE.RingGeometry(2.6, 3.2, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })); landRing.rotation.x = -Math.PI / 2; holeGroup.add(landRing);
  puttDot = new THREE.Mesh(new THREE.RingGeometry(0.12, 0.2, 20), new THREE.MeshBasicMaterial({ color: 0xffd84a })); puttDot.rotation.x = -Math.PI / 2; holeGroup.add(puttDot);
  holeGroup.add(ballMesh, ballShadow, golfer, traceLine);
}
function shrink(pts, f) { let cx = 0, cy = 0; pts.forEach(p => { cx += p[0]; cy += p[1]; }); cx /= pts.length; cy /= pts.length; return pts.map(p => [cx + (p[0] - cx) * f, cy + (p[1] - cy) * f]); }

// ball, shadow, trace
const ballMesh = new THREE.Mesh(new THREE.SphereGeometry(BALL_VR, 14, 10), new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x555555 }));
const ballShadow = new THREE.Mesh(new THREE.CircleGeometry(BALL_VR * 0.85, 16), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.18 }));   // golf-11: the big dark shadow made the ball look sunk in a hole
ballShadow.rotation.x = -Math.PI / 2;
const TRACE_MAX = 3000;
const traceGeo = new THREE.BufferGeometry(); traceGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(TRACE_MAX * 3), 3)); traceGeo.setDrawRange(0, 0);
const traceLine = new THREE.Line(traceGeo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 }));
traceLine.frustumCulled = false;
function setTrace(pts) { const a = traceGeo.attributes.position; const n = Math.min(TRACE_MAX, pts.length); for (let i = 0; i < n; i++) a.setXYZ(i, pts[i].x, pts[i].y, pts[i].z); a.needsUpdate = true; traceGeo.setDrawRange(0, n); }

// ---------- the golfer (simple low-poly figure) ----------
const golfer = new THREE.Group(); const arms = new THREE.Group(); let clubHead;
(function makeGolfer() {
  const skin = new THREE.MeshLambertMaterial({ color: 0xe0b48a }), shirt = new THREE.MeshLambertMaterial({ color: 0x1d4ed8 }),
    pants = new THREE.MeshLambertMaterial({ color: 0x374151 }), cap = new THREE.MeshLambertMaterial({ color: 0xdc2626 }), shoe = new THREE.MeshLambertMaterial({ color: 0xf3f4f6 });
  const box = (w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); return b; };
  golfer.add(box(0.16, 0.85, 0.18, pants, 0.16, 0.43, 0), box(0.16, 0.85, 0.18, pants, -0.16, 0.43, 0));
  golfer.add(box(0.2, 0.08, 0.3, shoe, 0.16, 0.04, 0.05), box(0.2, 0.08, 0.3, shoe, -0.16, 0.04, 0.05));
  const torso = box(0.5, 0.62, 0.28, shirt, 0, 1.18, 0.05); torso.rotation.x = 0.35; golfer.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), skin); head.position.set(0, 1.58, 0.2); golfer.add(head);
  const capM = new THREE.Mesh(new THREE.SphereGeometry(0.135, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), cap); capM.position.set(0, 1.62, 0.2); golfer.add(capM);
  const brim = box(0.2, 0.02, 0.14, cap, 0, 1.63, 0.34); golfer.add(brim);
  // arms + club swing around the shoulders
  arms.position.set(0, 1.38, 0.22); golfer.add(arms);
  const armL = box(0.1, 0.62, 0.1, shirt, 0.06, -0.3, 0.12); armL.rotation.x = -0.35; arms.add(armL);
  const armR = box(0.1, 0.62, 0.1, shirt, -0.06, -0.3, 0.12); armR.rotation.x = -0.35; arms.add(armR);
  const hands = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), skin); hands.position.set(0, -0.6, 0.25); arms.add(hands);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.0, 5), new THREE.MeshLambertMaterial({ color: 0xd1d5db }));
  const clubG = new THREE.Group(); clubG.position.set(0, -0.6, 0.25); clubG.rotation.x = -0.35; arms.add(clubG);
  shaft.scale.y = 0.85; shaft.position.y = -0.425; clubG.add(shaft);
  clubG.position.set(0, -0.6, 0.25); clubG.rotation.x = 0; clubG.remove(shaft);
})();

// golf-11 (Rory: "the putter is not looking like a putter at all, and it goes into the grass"): a real head for each club, its
// face tilted back by the club's LOFT, the sole resting on the grass just behind the ball (target side = golfer's left = +x).
const LOFT = { D: 10.5, '3W': 15, '5i': 26, '7i': 34, '9i': 42, PW: 46, SW: 56, P: 3 };
let builtClub = -1;
function buildClub() {
  if (builtClub === S.club) return; builtClub = S.club;
  const clubG = arms.children.find(c => c.isGroup); while (clubG.children.length) clubG.remove(clubG.children[0]);
  const c = CLUBS[S.club], id = c.id, steel = new THREE.MeshLambertMaterial({ color: 0xd1d5db }), dark = new THREE.MeshLambertMaterial({ color: 0x1f2937 }), grip = new THREE.MeshLambertMaterial({ color: 0x111111 });
  const wood = id === 'D' || id === '3W', putter = id === 'P';
  const HS = (id === 'D' || id === '3W') ? 1.35 : 1.9;   // heads drawn about 2x like the ball, so they show beside it
  const hh = wood ? (id === 'D' ? 0.06 : 0.045) : putter ? 0.028 : 0.05;             // head height
  const ground = 0.03;                                                                // grass top (golfer feet at 0)
  const headC = new THREE.Vector3(-(BALL_VR + (wood ? 0.06 : 0.025) * HS), ground + hh * HS / 2, 0.78);   // in golfer space, behind the ball
  const neck = headC.clone().add(new THREE.Vector3(0, hh * 0.4 * HS, -(wood ? 0.05 : 0.035) * HS));      // shaft meets the heel side
  const hands = new THREE.Vector3(0, 0.78, 0.47), toLocal = v => v.clone().sub(hands);         // clubG sits at the hands
  const n = toLocal(neck), len = n.length();
  const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.012, len, 6), steel); sh.position.copy(n.clone().multiplyScalar(0.5));
  sh.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), n.clone().normalize()); clubG.add(sh);
  const gr = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.22, 6), grip); gr.position.copy(n.clone().normalize().multiplyScalar(0.1)); gr.quaternion.copy(sh.quaternion); clubG.add(gr);
  const head = new THREE.Group(); head.position.copy(toLocal(headC));
  if (wood) {                    // driver / fairway wood: a big round head, flat-ish face toward the target
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), dark); m.scale.set(id === 'D' ? 0.055 : 0.045, hh / 2, id === 'D' ? 0.06 : 0.05); head.add(m);
    const face = new THREE.Mesh(new THREE.BoxGeometry(0.006, hh * 0.8, id === 'D' ? 0.09 : 0.075), steel); face.position.x = (id === 'D' ? 0.052 : 0.042); head.add(face);
  } else if (putter) {           // putter: a flat blade, square to the target
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.025, hh, 0.11), steel); head.add(b);
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.002, 0.03), new THREE.MeshBasicMaterial({ color: 0xffffff })); line.position.set(0, hh / 2 + 0.001, 0.012); head.add(line);
  } else {                       // irons and wedges: a thin blade, bigger toe for the wedges
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.018, hh, 0.085), steel); head.add(b);
    const toe = new THREE.Mesh(new THREE.BoxGeometry(0.018, hh * 0.35, 0.03), steel); toe.position.set(0, hh * 0.55, 0.028); head.add(toe);
  }
  head.scale.setScalar(HS); head.rotation.z = (LOFT[id] || 0) * Math.PI / 180;   // loft: the face (toward +x) tilts back and up
  clubG.add(head); clubHead = head;
}

// ---------- hole start ----------
// golf-10 (Rory, Dec 3 2026: "have all the different fairways on the map ... and the wind should change depending on where you are
// and which of the fairways"): each course gets a ROUTING. Hole i points along compass heading th (0 = north, clockwise) and starts
// at tee position P in course metres (x = east, y = north). The holes go round in a loop, each tee a short walk from the last green.
// ONE wind blows over the whole course; each hole sees it turned by its own heading, so a hole that heads the other way plays into it.
function courseLayout(ci) {
  const c = COURSES[ci]; if (c.mode) return null;
  if (c._layout) return c._layout;
  const holes = c.holes.map(holeToMetres), n = holes.length; let P = [0, 0]; const out = [];
  if (c.route) return (c._layout = holes.map((h, i) => ({ P: [c.route[i][0] * YD, c.route[i][1] * YD], th: c.route[i][2] * Math.PI / 180, h })));   // golf-13: a real routing
  for (let i = 0; i < n; i++) {
    const th = (i / n) * Math.PI * 2 * (n >= 3 ? 1 : 0.5) + (c.layoutTurn || 0);
    out.push({ P: [...P], th, h: holes[i] });
    const g = toCourse({ P, th }, holes[i].pin[0] + 18, holes[i].pin[1] + 12);   // walk to the next tee: just past and right of the green
    P = g;
  }
  return (c._layout = out);
}
function toCourse(L, x, y) { const c = Math.cos(L.th), s = Math.sin(L.th); return [L.P[0] + x * c + y * s, L.P[1] - x * s + y * c]; }
function courseWind(ci) { let s = (ci * 131 + 17 + (S.round || 0) * 7919) >>> 0; const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); return { speed: 2 + r() * 7, dir: r() * Math.PI * 2 }; }   // golf-11: 7 to 32 km/h (was 4 to 20), new wind each round
const COMPASS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
const compassName = a => COMPASS[Math.round((((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) / (Math.PI / 4)) % 8];
function windFor(ci, hi) {
  const L = courseLayout(ci);
  if (L && L[hi]) { const w = courseWind(ci); return { speed: w.speed, dir: w.dir - L[hi].th, compass: w.dir }; }   // the course wind seen from this hole
  let s = (ci * 97 + hi * 31 + 7) >>> 0; const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); return { speed: r() * 5.5, dir: r() * Math.PI * 2 }; }
function startCourse(idx) {
  if (COURSES[idx].training) {           // golf-19 Basic Training: every tip again, Learner level, no flyover, yellow arrows
    tipsSeen = {}; try { localStorage.removeItem('golfTipsSeen'); } catch (e) {}
    S.level = 'learner'; document.querySelectorAll('[data-level]').forEach(x => x.classList.toggle('on', x.dataset.level === 'learner'));
    S.trainClub = false;
    if (window.StartSteps && StartSteps.rearm) StartSteps.rearm();
  }
  S.round = (S.round || 0) + 1; S.courseIdx = idx; S.course = COURSES[idx]; S.scores = []; S.rangeShots = 0; S.puttMade = 0; S.puttTries = 0;
  $('startCard').hidden = true; $('finalCard').hidden = true; startHole(0, !S.instant && !COURSES[idx].training);
}
function startHole(i, fly) {
  S.holeIdx = i; S.hole = holeToMetres(S.course.holes[i]); S.strokes = 0; S.penalties = 0; S.traces = []; S.lastShot = null; S.puttsThisHole = 0; S.dropMark = null;
  S.wind = S.course.mode === 'putt' ? { speed: 0, dir: 0 } : windFor(S.courseIdx, i);
  if (S.course.training) S.wind = { speed: 0.6, dir: S.wind.dir };   // golf-19: Basic Training is nearly calm
  S.ball = { x: S.hole.tee[0], y: S.hole.tee[1] }; S.lie = 'tee';
  if (S.course.mode === 'putt') newPuttSpot();
  buildHole(); setTrace([]);
  $('holeCard').hidden = true;
  setupAddress();
  if (fly && S.flyover && S.course.mode !== 'putt') startFlyover(); else S.phase = 'aim';
  if (S.course.mode === 'range') tip('range');
  else if (S.course.mode !== 'putt') { tip('par'); tip('tee'); if (i === 1) tip('etiquette'); }
  if (S.course.mode !== 'putt') tip('meter');
  newGust(); if (S.wind.speed > 2) tip('wind');
  drawMap(); updateHud();
}
function newPuttSpot() {
  const g = S.hole.green; let s = (S.puttTries * 7919 + 13) >>> 0; const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  // pin somewhere on the green, ball 2 to 10 m away
  for (let k = 0; k < 50; k++) {
    const px = g.c[0] + (r() - 0.5) * g.rx * 1.2, py = g.c[1] + (r() - 0.5) * g.ry * 1.2;
    const a = r() * Math.PI * 2, d = 2 + r() * 8; const bx = px + Math.sin(a) * d, by = py + Math.cos(a) * d;
    if (inEllipse(px, py, g, 0.8) && inEllipse(bx, by, g, 0.95)) { S.hole.pin = [px, py]; S.ball = { x: bx, y: by }; S.lie = 'green'; return; }
  }
  S.hole.pin = [g.c[0], g.c[1] + 2]; S.ball = { x: g.c[0], y: g.c[1] - 4 }; S.lie = 'green';
}

// pick the aim and club for where the ball is
function aimPoint() {
  const h = S.hole, b = S.ball; const toPin = Math.hypot(h.pin[0] - b.x, h.pin[1] - b.y);
  for (const a of h.aim) { const d = Math.hypot(a[0] - b.x, a[1] - b.y); if (a[1] > b.y + 30 && toPin > d + 60) return a; }
  return h.pin;
}
function autoClub() {
  const h = S.hole; const toPin = Math.hypot(h.pin[0] - S.ball.x, h.pin[1] - S.ball.y);
  if (isPuttLie(S.lie)) return PUTTER;
  if (S.course.mode === 'range') return 3;
  if (S.lie === 'sand' && toPin < 75 * YD) return 6;
  const ap = aimPoint(); const d = Math.hypot(ap[0] - S.ball.x, ap[1] - S.ball.y);
  for (let i = PUTTER - 1; i >= 0; i--) { if (i === 0 && S.lie !== 'tee') continue; if ((CLUBS[i].carry + CLUBS[i].roll * 0.5) * YD * (SURF[S.lie] || SURF.rough).carryF >= d) return i; }
  return S.lie === 'tee' ? 0 : 1;
}
function setupAddress() {
  const ap = aimPoint(); S.aim = Math.atan2(ap[0] - S.ball.x, ap[1] - S.ball.y);
  S.club = autoClub();
  if (S.club === PUTTER) { const d = Math.hypot(S.hole.pin[0] - S.ball.x, S.hole.pin[1] - S.ball.y); S.putt = clamp(d / 30, 0.02, 1); $('puttRange').value = Math.round(S.putt * 1000); }
  S.meter = 0; S.phase = S.phase === 'flyover' ? 'flyover' : 'aim';
  placeBall(); updateAimVisuals();
  slopeArrows.visible = isPuttLie(S.lie) || S.course.mode === 'putt';
  if (isPuttLie(S.lie)) { tip(S.lie); if (Math.hypot(...S.hole.green.slope) > 0.002 || (S.hole.bumps && S.hole.bumps.length)) tip('slope'); }
  else if (S.lie !== 'tee') tip(S.lie);
  updateHud();
}
function placeBall(h = 0) {
  const gb = greenBumpH(S.ball.x, S.ball.y);
  ballMesh.position.copy(W(S.ball.x, S.ball.y, BALL_Y + h + gb)); ballShadow.position.copy(W(S.ball.x, S.ball.y, 0.045 + gb));
  const perp = [Math.cos(S.aim), -Math.sin(S.aim)];
  const gx = S.ball.x - perp[0] * 0.78, gy = S.ball.y - perp[1] * 0.78;
  golfer.position.copy(W(gx, gy, greenBumpH(gx, gy))); golfer.rotation.y = Math.atan2(perp[0], -perp[1]);
  arms.rotation.z = 0; golfer.visible = true; buildClub();
}
function updateAimVisuals() {
  while (aimLine.children.length) aimLine.remove(aimLine.children[0]);
  const dir = [Math.sin(S.aim), Math.cos(S.aim)];
  let len;
  if (S.club === PUTTER) len = S.level === 'golfer' ? 1.5 : S.putt * 30; else {
    const c = CLUBS[S.club]; let lf = (SURF[S.lie] || SURF.rough).carryF; if (S.lie === 'sand' && c.id === 'SW') lf = 0.85; if (c.id === 'D' && S.lie !== 'tee') lf *= 0.88;
    len = c.carry * YD * lf;
  }
  const n = Math.max(2, Math.floor(len / (S.club === PUTTER ? 0.4 : 4)));
  const geo = new THREE.SphereGeometry(S.club === PUTTER ? 0.035 : 0.18, 6, 4); const mat = new THREE.MeshBasicMaterial({ color: S.club === PUTTER ? 0xffffff : 0xffd84a });
  for (let i = 1; i <= n; i++) { const d = len * i / n; const m = new THREE.Mesh(geo, mat); m.position.copy(W(S.ball.x + dir[0] * d, S.ball.y + dir[1] * d, 0.08 + greenBumpH(S.ball.x + dir[0] * d, S.ball.y + dir[1] * d))); aimLine.add(m); }
  const ex = S.ball.x + dir[0] * len, ey = S.ball.y + dir[1] * len;
  landRing.visible = S.club !== PUTTER; landRing.position.copy(W(ex, ey, 0.06 + greenBumpH(ex, ey)));
  puttDot.visible = S.club === PUTTER && S.level !== 'golfer'; puttDot.position.copy(W(ex, ey, 0.05 + greenBumpH(ex, ey)));
  aimLine.visible = true;
  S.aimEnd = [ex, ey];
}

// ---------- swing ----------
const METER_SPEED = 0.95;   // meter units per second
// golf-4 (Rory, Dec 3 2026: "no matter what I do, it goes 100% or over"): SWING SIZE slider. The power meter stops on its own
// at the swing size you picked (half swing = 50%), so one press of SWING gives that swing. Press again earlier for less.
// If you don't press the 3rd time, the shot goes about straight (a little random) instead of a big slice.
S.size = 1;
const sizeName = v => v >= 1 ? 'Full (100%)' : v >= 0.75 ? 'Three-quarter (' + Math.round(v * 100) + '%)' : v >= 0.5 ? 'Half (' + Math.round(v * 100) + '%)' : 'Chip (' + Math.round(v * 100) + '%)';
function press() {
  if (!$('tip').hidden && S.phase === 'aim') closeTip();
  if (S.phase === 'flyover') { endFlyover(); return; }
  if (S.phase === 'holed') { nextHole(); return; }
  if (S.club === PUTTER && S.level !== 'golfer') { if (S.phase === 'aim') takeShot({ club: PUTTER, aim: S.aim, dist: S.putt * 30 }); return; }
  // golf-9 (Rory: "have the swing chart stay for putts at harder levels"): GOLFER level putts with the hold meter, no yellow stop ring.
  if (S.club === PUTTER) {
    if (S.phase === 'aim') { S.phase = 'power'; S.meter = 0; S.holdT0 = performance.now(); }
    else if (S.phase === 'power') puttGo();
    updateHud(); return;
  }
  if (S.phase === 'aim') { S.phase = 'power'; S.meter = 0; S.meterT = 0; S.autoPow = false; S.autoAcc = false; S.holdT0 = performance.now(); }
  else if (S.phase === 'power') { S.power = S.meter; S.phase = 'acc'; }
  else if (S.phase === 'acc') { S.acc = S.meter; takeShot({ club: S.club, aim: S.aim, power: S.power, acc: -S.acc }); }
  updateHud();
}
// golf-4 (Rory: "if you're pressing down on the swing button ... a light press then it would be different"): HOLD to swing.
// Hold SWING (or Space / A) and the power climbs; let go to set it. A quick tap still works the old way (stops at SWING SIZE).
const PUTT_MAX = 15, PUTT_SPEED = 0.42;   // golf-9: full putt meter = 15 m on a flat green; slower meter so putts can be judged
function puttGo() { S.holdT0 = 0; takeShot({ club: PUTTER, aim: S.aim, dist: Math.max(0.05, S.meter) * PUTT_MAX }); }
function release() {
  if (S.club === PUTTER && S.phase === 'power') { if (S.holdT0 && performance.now() - S.holdT0 > 180) puttGo(); return; }
  if (S.phase === 'power' && S.holdT0 && performance.now() - S.holdT0 > 180) { S.power = S.meter; S.phase = 'acc'; updateHud(); }
  S.holdT0 = 0;
}
function meterTick(dt) {
  if (S.phase === 'power' && S.club === PUTTER) { S.meter += dt * PUTT_SPEED; if (S.meter >= 1) { S.meter = 1; puttGo(); } return; }
  // golf-12 (Rory, Dec 4 2026: "it doesn't let me go past 100%"): while SWING is HELD the meter keeps climbing into the red
  // overswing zone, up to 125% (more distance, more curve). A quick tap still stops at the SWING SIZE line.
  if (S.phase === 'power') { const cap = S.holdT0 ? 1.25 : S.size; S.meter += dt * METER_SPEED; if (S.meter >= cap) { S.meter = cap; S.power = cap; S.phase = 'acc'; S.autoPow = true; } }
  else if (S.phase === 'acc') { S.meter -= dt * METER_SPEED * 0.8; /* golf-3: slower on the way back to the white line */ if (S.meter <= 0) { S.meter = 0; S.autoAcc = true; const a = (Math.random() - 0.5) * 0.08; S.acc = a; takeShot({ club: S.club, aim: S.aim, power: S.power, acc: a }); } }
}
function takeShot(o) {
  camView.pan.set(0, 0, 0);   // putting course: the view comes back to the ball for each putt
  const opt = { ...o, x: S.ball.x, y: S.ball.y, lie: S.lie };
  if (!opt.wind && S.wind.speed > 0) opt.wind = { speed: S.wind.speed * (S.gust || 1), dir: S.wind.dir };   // golf-11: GUSTS
  if (opt.power == null) opt.power = 1;
  if (opt.acc == null) opt.acc = 0;
  const sim = simulate(opt);
  S.prev = { x: S.ball.x, y: S.ball.y }; S.lastLie = S.lie;
  S.strokes++; if (o.club === PUTTER) S.puttsThisHole++;
  S.shot = { sim, opt, curve: opt._curve || 0 };
  aimLine.visible = false; landRing.visible = false; puttDot.visible = false;
  if (S.instant) { finishShot(); return sim.result; }
  S.phase = 'swing'; S.playT = 0; S.swingT = 0;
  updateHud();
  return sim.result;
}
// golf-4 (Rory, Dec 3 2026: "when I press swing it basically does everything ... I'm always slicing"): if SWING is pressed only
// once, the meter runs into the red (overswing) and comes back past the white line on its own = a big slice. Say so.
function swingHelp() {
  return '';   // golf-4: one press now gives your SWING SIZE and a nearly straight shot, so nothing to explain
}
function newGust() { S.gust = S.gustTo = S.course && S.course.mode === 'putt' ? 1 : 0.8 + Math.random() * 0.3; S.gustT = 2; }
// golf-16 (Rory: "could you put a flag that we can see whether it's gusting or not?"): the wind now rises and falls while you
// aim (60% to 140% of the steady wind, a new gust every 2 to 6 s), the shot takes the wind at the moment you swing, and a
// flag in the wind box (and the flag on the green) streams out and flaps hard in a gust, droops when it eases.
function gustTick(dt) {
  if (!S.course || S.course.mode === 'putt' || !S.wind.speed) { S.gust = 1; return; }
  S.gustT = (S.gustT || 0) - dt;
  if (S.gustT <= 0) { const r = Math.random(); S.gustTo = r < 0.3 ? 1.15 + Math.random() * 0.25 : r < 0.55 ? 0.6 + Math.random() * 0.25 : 0.85 + Math.random() * 0.3; S.gustT = 2 + Math.random() * 4; }
  S.gust = (S.gust || 1) + ((S.gustTo || 1) - (S.gust || 1)) * Math.min(1, dt * 1.5);
}
function drawGustFlag() {
  const el = $('gustFlag'); if (!el) return; const ws = S.wind.speed * 3.6 * (S.gust || 1), g = S.gust || 1, t = performance.now() / 1000;
  const k = Math.min(1, ws / 30), droop = (1 - k) * 22, flap = Math.sin(t * (4 + 10 * k * g)) * (2 + 6 * k * Math.max(0, g - 0.9));
  const L = 10 + 16 * k, y0 = 4 + droop * 0.3, gusting = g > 1.15;
  el.querySelector('path').setAttribute('d', `M3 ${3} Q ${3 + L * 0.5} ${y0 + flap} ${3 + L} ${y0 + droop * 0.6 + flap * 0.6} L ${3 + L} ${y0 + 9 + droop * 0.6 + flap * 0.6} Q ${3 + L * 0.5} ${y0 + 9 + flap} 3 12 Z`);
  el.querySelector('path').setAttribute('fill', gusting ? '#f97316' : g < 0.85 ? '#cbd5e1' : '#facc15');
  el.querySelector('text').textContent = gusting ? 'GUST' : g < 0.85 ? 'easing' : 'steady';
  el.querySelector('text').setAttribute('fill', gusting ? '#fdba74' : '#e2e8f0');
}
function finishShot() {
  const { sim, opt } = S.shot; const r = sim.result; const h = S.hole;
  const last = sim.samples[sim.samples.length - 1];
  S.traces.push(sim.samples.filter((_, i) => i % 6 === 0 || i === sim.samples.length - 1).map(s => [s[0], s[1]]));
  let msg = '', bad = false;
  const rangeMode = S.course.mode === 'range';
  if (opt.club !== PUTTER) {
    const e = S.shot.curve; const sh = Math.abs(e) < 0.025 ? 'Straight' : e < 0 ? (e < -0.08 ? 'Hook (curved hard left)' : 'Draw (curved a little left)') : (e > 0.08 ? 'Slice (curved hard right)' : 'Fade (curved a little right)');
    msg = `${sh} · carry ${fmtDplain(sim.carry)}` + swingHelp();
  }
  S.lastShot = { carry: sim.carry, total: sim.total, club: CLUBS[opt.club].name, type: r.type };
  if (r.hitTree) tip('tree');
  if (rangeMode) {
    S.rangeShots++;
    msg = `${CLUBS[opt.club].name}: carry ${fmtDplain(sim.carry)}, total ${fmtDplain(sim.total)}`;
    msg += swingHelp();
    S.ball = { x: h.tee[0], y: h.tee[1] }; S.lie = 'tee'; S.strokes = 0;
    if (!S.instant) setTimeout(() => { if (S.phase === 'rangewait') { S.phase = 'aim'; setupAddress(); drawMap(); } }, 1600);
    S.phase = S.instant ? 'aim' : 'rangewait'; flash(msg); if (S.instant) setupAddress(); updateHud(); drawMap(); return r;
  }
  if (r.type === 'water') {
    S.strokes++; S.penalties++; bad = true; tip('water');
    S.ball = { x: r.x, y: r.y }; S.lie = r.lie;
    msg = 'Splash! Water: +1 penalty stroke. Drop behind where it crossed.';
    S.dropMark = [r.crossX, r.crossY];
  } else if (r.type === 'ob') {
    S.strokes++; S.penalties++; bad = true; tip('ob');
    S.ball = { ...S.prev }; S.lie = S.lastLie;
    msg = 'Out of bounds: +1 penalty stroke. Play again from the same spot.';
  } else if (r.type === 'holed') {
    S.ball = { x: h.pin[0], y: h.pin[1] }; S.lie = 'green';
    if (S.course.mode === 'putt') { S.puttMade++; S.puttTries++; flash(`In the hole! ${S.puttMade} made out of ${S.puttTries} spots.`); newPuttSpot(); S.strokes = 0; buildHole(); S.phase = 'aim'; setupAddress(); drawMap(); return r; }
    holeOut(); return r;
  } else {
    S.ball = { x: r.x, y: r.y }; S.lie = r.lie; S.dropMark = null;
    if (opt.club === PUTTER) msg = `Left ${fmtShort(Math.hypot(h.pin[0] - r.x, h.pin[1] - r.y))} to go`;
    else msg += ` · now on the ${SURF[r.lie].name.toLowerCase()}`;
  }
  // double-par pick up
  if (S.course.mode !== 'putt' && S.strokes >= h.par * 2) { tip('pickup'); holeOut(true); return r; }
  flash(msg, bad);
  S.phase = 'aim'; setupAddress(); drawMap();
  return r;
}
function holeOut(pickup) {
  const h = S.hole; const score = pickup ? h.par * 2 : S.strokes;
  S.scores[S.holeIdx] = { strokes: score, par: h.par, putts: S.puttsThisHole, pen: S.penalties, pickup: !!pickup };
  const d = score - h.par;
  let name = d <= -3 ? 'Albatross' : d === -2 ? 'Eagle' : d === -1 ? 'Birdie' : d === 0 ? 'Par' : d === 1 ? 'Bogey' : d === 2 ? 'Double bogey' : d === 3 ? 'Triple bogey' : `${d} over par`;
  if (score === 1 && !pickup) name = 'Hole in one!';
  if (!pickup) tip(score === 1 ? 'ace' : d <= -3 ? 'albatross' : d === -2 ? 'eagle' : d === -1 ? 'birdie' : d === 0 ? 'parScore' : d === 1 ? 'bogey' : d === 2 ? 'double' : d === 3 ? 'triple' : 'scorecard');
  tip('scorecard');
  S.phase = 'holed'; golfer.visible = true;
  const last = S.holeIdx === S.course.holes.length - 1;
  $('holeBox').innerHTML = `<h2>${pickup ? 'Picked up' : name}</h2>
    <p>Hole ${S.holeIdx + 1}, par ${h.par}: <b>${score}</b> stroke${score === 1 ? '' : 's'}${S.penalties ? ` (including ${S.penalties} penalty stroke${S.penalties > 1 ? 's' : ''})` : ''}. Putts: ${S.puttsThisHole}.</p>
    <p>Total so far: <b>${totalStrokes()}</b> · ${vsPar(totalVsPar())}</p>
    ${cardTable()}
    <div class="row"><button class="go" id="nextBtn">${last ? 'FINAL SCORECARD' : 'NEXT HOLE →'}</button><button id="replayBtn">PLAY THIS HOLE AGAIN</button></div>`;
  $('holeCard').hidden = false;
  $('nextBtn').onclick = nextHole; $('replayBtn').onclick = () => { S.scores.length = S.holeIdx; startHole(S.holeIdx, false); };
  updateHud(); drawMap();
}
function nextHole() {
  if (S.phase !== 'holed') return;
  if (S.holeIdx < S.course.holes.length - 1) startHole(S.holeIdx + 1, !S.instant);
  else showFinal();
}
function holeYards(h) { if (h.yards) return h.yards; const p = [h.tee, ...(h.aim || []), h.pin]; let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return Math.round(L); }
const totalStrokes = () => S.scores.reduce((a, s) => a + (s ? s.strokes : 0), 0);
const totalVsPar = () => S.scores.reduce((a, s) => a + (s ? s.strokes - s.par : 0), 0);
const vsPar = d => d === 0 ? 'E (even par)' : d > 0 ? `+${d} (${d} over par)` : `−${-d} (${-d} under par)`;
const vsShort = d => d === 0 ? 'E' : d > 0 ? `+${d}` : `−${-d}`;
function cardTable() {
  const hs = S.course.holes;
  let r1 = '<tr><td>Hole</td>', r2 = '<tr><td>Par</td>', r3 = '<tr><td>Yards</td>', r4 = '<tr><td>Score</td>', r5 = '<tr><td>+/−</td>';
  let tp = 0, ty = 0, run = 0;
  hs.forEach((h, i) => {
    const yds = holeYards(h);
    const sc = S.scores[i]; tp += h.par; ty += yds;
    r1 += `<td>${i + 1}</td>`; r2 += `<td>${h.par}</td>`; r3 += `<td>${yds}</td>`;
    if (sc) { run += sc.strokes - sc.par; const d = sc.strokes - sc.par; r4 += `<td class="${d < 0 ? 'under' : d > 0 ? 'over' : ''}">${sc.strokes}${sc.pickup ? '*' : ''}</td>`; r5 += `<td>${vsShort(run)}</td>`; }
    else { r4 += '<td></td>'; r5 += '<td></td>'; }
  });
  r1 += '<td>Total</td></tr>'; r2 += `<td>${tp}</td></tr>`; r3 += `<td>${ty}</td></tr>`; r4 += `<td><b>${totalStrokes() || ''}</b></td></tr>`; r5 += `<td><b>${S.scores.length ? vsShort(totalVsPar()) : ''}</b></td></tr>`;
  return `<div class="cardWrap"><table class="sc">${r1}${r2}${r3}${r4}${r5}</table></div>`;
}
function showFinal() {
  S.phase = 'done';
  const tp = S.course.holes.reduce((a, h) => a + h.par, 0);
  $('finalBox').innerHTML = `<h2>Final scorecard: ${S.course.name}</h2>
    <p>You took <b>${totalStrokes()}</b> strokes on a par ${tp} course: <b>${vsPar(totalVsPar())}</b>.</p>
    ${cardTable()}
    <p style="font-size:12px;color:#b8c3d0">* = picked up at double par. Red = over par, green = under par.</p>
    <div class="row"><button class="go" id="againBtn">PLAY AGAIN</button><button id="menu2Btn">PICK A COURSE</button></div>`;
  $('holeCard').hidden = true; $('finalCard').hidden = false;
  $('againBtn').onclick = () => startCourse(S.courseIdx); $('menu2Btn').onclick = showMenu;
}

// ---------- flyover ----------
function startFlyover() { S.phase = 'flyover'; S.flyT = 0; $('msg').hidden = false; $('msg').textContent = 'Flyover: press SWING to skip'; }
function endFlyover() { S.phase = 'aim'; $('msg').hidden = true; camSnap = true; }
function holePath() {
  const h = S.hole; return [h.tee, ...h.aim, h.pin];
}
function pathAt(pts, f) {
  let L = 0; const seg = []; for (let i = 0; i < pts.length - 1; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(d); L += d; }
  let t = f * L; for (let i = 0; i < seg.length; i++) { if (t <= seg[i] || i === seg.length - 1) { const u = seg[i] ? clamp(t / seg[i], 0, 1) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u, i]; } t -= seg[i]; }
  return [...pts[pts.length - 1], 0];
}

// ---------- camera ----------
let camSnap = true; const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
const camView = { zoom: 1, pan: new THREE.Vector3() };     // putting course: pinch zoom + drag to look around
function resetView() { camView.zoom = 1; camView.pan.set(0, 0, 0); }
function updateCamera(dt) {
  const h = S.hole; if (!h) return;
  let pos, look;
  if (S.phase === 'flyover') {
    S.flyT += dt / 6; const pts = holePath(); const f = clamp(S.flyT, 0, 1);
    const [x, y] = pathAt(pts, Math.max(0, f - 0.12)); const [lx, ly] = pathAt(pts, Math.min(1, f + 0.15));
    pos = W(x, y, 45 - 20 * f); look = W(lx, ly, 0);
    if (S.flyT >= 1.15) endFlyover();
  } else if ((S.phase === 'flight' || S.phase === 'rest') && S.shot) {
    const b = ballMesh.position; const d = [Math.sin(S.shot.opt.aim), Math.cos(S.shot.opt.aim)];
    const putt = S.shot.opt.club === PUTTER;
    pos = new THREE.Vector3(S.prev.x - d[0] * (putt ? 4 : 9), putt ? 2.2 : 4.5, -(S.prev.y - d[1] * (putt ? 4 : 9)));
    // follow the ball once it is far away
    const bw = b.clone(); const dist = pos.distanceTo(bw);
    if (dist > 40) { const back = bw.clone().sub(pos).setY(0).normalize(); pos = bw.clone().sub(back.multiplyScalar(40)); pos.y = Math.max(6, b.y * 0.6 + 8); }
    look = bw;
  } else {
    const d = [Math.sin(S.aim), Math.cos(S.aim)]; const putt = S.club === PUTTER;
    const back = putt ? 4.2 : 6.5, up = putt ? 2.9 : 2.6, ahead = putt ? Math.max(3, S.putt * 30 * 0.7) : 40;
    pos = W(S.ball.x - d[0] * back + (putt ? Math.cos(S.aim) * 0.7 : 0), S.ball.y - d[1] * back - (putt ? Math.sin(S.aim) * 0.7 : 0), up);
    look = W(S.ball.x + d[0] * ahead, S.ball.y + d[1] * ahead, 0);
    if (putt) look.y = 0;
  }
  if (S.course && S.course.mode === 'putt' && S.phase !== 'flyover') {
    if (S.phase === 'aim') { pos.add(camView.pan); look.add(camView.pan); }
    pos = look.clone().add(pos.clone().sub(look).multiplyScalar(camView.zoom)); if (pos.y < 0.4) pos.y = 0.4;
  }
  if (camSnap) { camPos.copy(pos); camLook.copy(look); camSnap = false; }
  const k = 1 - Math.exp(-dt * (S.phase === 'flyover' ? 20 : (S.phase === 'aim' && touches.size) ? 25 : 5));
  camPos.lerp(pos, k); camLook.lerp(look, k);
  camera.position.copy(camPos); camera.lookAt(camLook);
}

// ---------- HUD ----------
function updateHud() {
  buildClub();
  const h = S.hole; if (!h) return;
  const toPin = Math.hypot(h.pin[0] - S.ball.x, h.pin[1] - S.ball.y);
  const mode = S.course.mode;
  $('holeChip').innerHTML = mode === 'range' ? `RANGE · ${S.rangeShots} balls` : mode === 'putt' ? `PUTTING · ${S.puttMade}/${S.puttTries} holed` :
    `HOLE ${S.holeIdx + 1}/${S.course.holes.length} · PAR ${h.par} · ${S.phase === 'holed' || S.phase === 'done' ? 'IN THE HOLE' : 'SHOT ' + (S.strokes + 1)} · ${S.scores.length ? vsShort(totalVsPar()) : 'E'}`;
  $('iPin').innerHTML = mode === 'range' ? (S.lastShot ? `Last: carry ${fmtD(S.lastShot.carry)}<br>total ${fmtD(S.lastShot.total)}` : 'Hit toward the flags') : (toPin < 20 ? fmtShort(toPin) : fmtD(toPin));
  $('iHole').innerHTML = mode ? S.course.name : `Hole ${S.holeIdx + 1}${/^Hole \d+$/.test(h.name) ? '' : ': ' + h.name} · ${holeYards(h.src)} yd <small>(${Math.round(holeYards(h.src) * YD)} m)</small>`;
  $('iPinL').textContent = mode === 'range' ? 'LAST SHOT' : 'TO THE PIN';
  $('iLie').textContent = SURF[S.lie] ? SURF[S.lie].name : S.lie; $('iLie').className = 'lie-' + S.lie;
  const ws = S.wind.speed * 3.6 * (S.gust || 1);
  $('iWind').innerHTML = ws < 1 ? 'Calm' : `${Math.round(ws)} km/h <small>(${Math.round(ws * 0.621)} mph)${(S.gust || 1) > 1.15 ? ' GUSTING' : (S.gust || 1) < 0.85 ? ' easing' : ''}</small>` + (S.wind.compass != null ? `<br><small>from the ${compassName(S.wind.compass + Math.PI)}</small>` : '');
  // wind arrow relative to the aim (up on screen = toward where you aim)
  $('windArrow').style.transform = `rotate(${(S.wind.dir - S.aim) * 180 / Math.PI}deg)`;
  $('windArrow').style.opacity = ws < 1 ? 0.2 : 1;
  const c = CLUBS[S.club];
  $('clubName').textContent = c.name; $('clubBtnName').textContent = c.name;
  if (S.club === PUTTER) $('clubInfo').innerHTML = S.level === 'golfer' ? 'Hold PUTT, let go to set the distance' : `Putt length on a flat green: <b>${fmtShort(S.putt * 30)}</b>`;
  else { let lf = (SURF[S.lie] || SURF.rough).carryF; if (S.lie === 'sand' && c.id === 'SW') lf = 0.85; if (c.id === 'D' && S.lie !== 'tee') lf *= 0.88;
    $('clubInfo').innerHTML = `Carry ${fmtD(c.carry * YD * lf)} · launch ${c.launch}°${lf < 1 ? ` <span class="warn">(${S.lie === 'sand' ? 'sand' : S.lie === 'rough' ? 'rough' : 'off the deck'}: shorter)</span>` : ''}`; }
  document.body.classList.toggle('putting', S.club === PUTTER && S.level !== 'golfer');
  $('swingBtn').textContent = S.phase === 'holed' ? 'NEXT HOLE' : S.phase === 'flyover' ? 'SKIP' : S.club === PUTTER ? 'PUTT' : S.phase === 'power' ? 'SET POWER' : S.phase === 'acc' ? 'SET AIM' : 'SWING';
  $('swingBtn').disabled = !(['aim', 'power', 'acc', 'flyover', 'holed'].includes(S.phase));
}
function drawMeter() {
  const cv = $('meterCv'), g = cv.getContext('2d'); const w = cv.width, hh = cv.height;
  g.clearRect(0, 0, w, hh);
  if (S.club === PUTTER && S.level !== 'golfer') return;
  const P = S.club === PUTTER;
  const x0 = 40, x1 = w - 30; const X = v => x0 + (v + 0.15) / (1.25 + 0.15) * (x1 - x0);
  g.fillStyle = 'rgba(10,16,24,.85)'; g.beginPath(); g.roundRect(4, 4, w - 8, hh - 8, 10); g.fill();
  const grd = g.createLinearGradient(X(0), 0, X(1), 0); grd.addColorStop(0, '#16a34a'); grd.addColorStop(0.7, '#facc15'); grd.addColorStop(1, '#f97316');
  g.fillStyle = '#222'; g.fillRect(X(-0.15), 16, X(1.25) - X(-0.15), hh - 32);
  g.fillStyle = grd; g.fillRect(X(0), 18, X(1) - X(0), hh - 36);
  g.fillStyle = '#dc2626'; g.fillRect(X(1), 18, X(1.25) - X(1), hh - 36);
  if (S.phase === 'acc' || S.phase === 'swing' || S.phase === 'flight') { g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(X(0), 18, X(S.power) - X(0), hh - 36); g.fillStyle = '#fff'; g.fillRect(X(S.power) - 2, 10, 4, hh - 20); }
  g.fillStyle = '#fff'; g.fillRect(X(0) - 2, 8, 4, hh - 16);  // accuracy line
  // golf-4: half and three-quarter swing marks (press the 2nd time there for a half or 3/4 swing)
  g.fillStyle = 'rgba(255,255,255,.75)'; g.font = '700 10px system-ui';
  if (S.size < 1) { g.fillStyle = '#4ade80'; g.fillRect(X(S.size) - 2, 8, 4, hh - 16); g.fillStyle = 'rgba(255,255,255,.75)'; }
  for (const [v, t] of [[0.5, '½'], [0.75, '¾']]) { g.fillRect(X(v) - 1, 16, 2, hh - 32); g.fillText(t, X(v) - 3, hh - 4); }
  g.font = '700 11px system-ui'; g.fillStyle = '#cbd5e1'; g.fillText(P ? '15 m' : '100%', X(1) - 14, 14);
  if (['power', 'acc'].includes(S.phase)) { g.fillStyle = '#ffd84a'; g.beginPath(); g.moveTo(X(S.meter), hh - 6); g.lineTo(X(S.meter) - 7, hh - 18); g.lineTo(X(S.meter) + 7, hh - 18); g.fill(); g.fillRect(X(S.meter) - 1.5, 12, 3, hh - 24); }
  g.fillStyle = '#e2e8f0'; g.font = '800 12px system-ui';
  g.fillText(P ? (S.phase === 'power' ? 'HOLD PUTT: let go to set the distance' : 'Hold PUTT, let go to set the distance') : S.phase === 'power' ? 'HOLD SWING: let go to set the power' : S.phase === 'acc' ? 'BACK TO THE WHITE LINE: press again' : 'Press SWING to start', x0 + 2, 14);
}
let flashT = 0;
function flash(text, bad) { const m = $('shotMsg'); m.textContent = text; m.className = bad ? 'bad' : ''; m.hidden = false; flashT = 4.5; }

// ---------- hole map (2D canvas) ----------
function mapXform(cv, h, pad = 10) {
  const xs = h.bounds.map(p => p[0]), ys = h.bounds.map(p => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const s = Math.min((cv.width - pad * 2) / (maxX - minX), (cv.height - pad * 2) / (maxY - minY));
  const ox = (cv.width - (maxX - minX) * s) / 2, oy = (cv.height - (maxY - minY) * s) / 2;
  return { s, f: (x, y) => [ox + (x - minX) * s, cv.height - oy - (y - minY) * s], inv: (px, py) => [(px - ox) / s + minX, (cv.height - oy - py) / s + minY] };
}
function drawHoleMap(cv) {
  const h = S.hole; if (!h) return; const g = cv.getContext('2d'); const T = mapXform(cv, h); const f = T.f;
  g.fillStyle = '#b8a560'; g.fillRect(0, 0, cv.width, cv.height);
  const poly = (pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach((p, i) => { const [x, y] = f(p[0], p[1]); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fill(); };
  poly(h.bounds, '#4f8a37');
  g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.setLineDash([4, 3]); g.beginPath(); h.bounds.forEach((p, i) => { const [x, y] = f(p[0], p[1]); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.stroke(); g.setLineDash([]);
  h.fairways.forEach(p => poly(p, '#79c04f'));
  poly(ellipsePts(h.green, 1.18), '#6fbf4f'); poly(ellipsePts(h.green), '#9be36a');
  h.bunkers.forEach(b => poly(shapePts(b), '#eadcaa')); h.water.forEach(w => poly(shapePts(w), '#2d6aa3'));
  h.targets.forEach(t => poly(ellipsePts({ c: t, rx: 7, ry: 7, rot: 0 }), '#9be36a'));
  for (const t of h.trees) { const [x, y] = f(t.x, t.y); g.fillStyle = t.kind === 'aspen' ? '#7fae3f' : '#2f5a22'; g.beginPath(); g.arc(x, y, Math.max(1.5, t.r * T.s), 0, 7); g.fill(); }
  // slope arrow on the green
  const sl = h.green.slope; if (Math.hypot(sl[0], sl[1]) > 0.002) { const [cx, cy] = f(h.green.c[0], h.green.c[1]); const a = Math.atan2(sl[0], sl[1]); const L = Math.max(8, h.green.ry * T.s * 0.6);
    g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - Math.sin(a) * L, cy + Math.cos(a) * L); g.lineTo(cx + Math.sin(a) * L, cy - Math.cos(a) * L); g.stroke();
    const tx = cx + Math.sin(a) * L, ty = cy - Math.cos(a) * L; g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx - Math.sin(a + 0.5) * 6, ty + Math.cos(a + 0.5) * 6); g.lineTo(tx - Math.sin(a - 0.5) * 6, ty + Math.cos(a - 0.5) * 6); g.closePath(); g.fillStyle = '#fff'; g.fill(); }
  // traces
  g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.5;
  for (const tr of S.traces) { g.beginPath(); tr.forEach((p, i) => { const [x, y] = f(p[0], p[1]); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); }
  // tee, pin, ball, aim
  { const [x, y] = f(h.tee[0], h.tee[1]); g.fillStyle = '#2563eb'; g.fillRect(x - 4, y - 3, 8, 6); }
  { const [x, y] = f(h.pin[0], h.pin[1]); g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 14); g.stroke(); g.fillStyle = '#dc2626'; g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x + 9, y - 11); g.lineTo(x, y - 8); g.fill(); }
  if (S.aimEnd && ['aim', 'power', 'acc', 'flyover'].includes(S.phase)) { const [ax, ay] = f(S.ball.x, S.ball.y), [bx, by] = f(S.aimEnd[0], S.aimEnd[1]); g.strokeStyle = '#ffd84a'; g.lineWidth = 2; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke(); g.setLineDash([]); g.beginPath(); g.arc(bx, by, Math.max(4, 3 * T.s), 0, 7); g.stroke(); }
  if (S.dropMark && S.phase === 'aim') { const [x, y] = f(S.dropMark[0], S.dropMark[1]); g.strokeStyle = '#f4c20d'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 4, y - 4); g.lineTo(x + 4, y + 4); g.moveTo(x + 4, y - 4); g.lineTo(x - 4, y + 4); g.stroke(); }
  const bp = (S.phase === 'flight' || S.phase === 'swing') ? [ballMesh.position.x, -ballMesh.position.z] : [S.ball.x, S.ball.y];
  { const [x, y] = f(bp[0], bp[1]); g.fillStyle = '#fff'; g.strokeStyle = '#111'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); g.stroke(); }
  return T;
}
// golf-10: the WHOLE COURSE on one map: every hole in its place, numbers on the tees, this hole bright, a north arrow and the wind
function drawCourseMap(cv) {
  const L = courseLayout(S.courseIdx); if (!L) return drawHoleMap(cv);
  const g = cv.getContext('2d'); const all = [];
  for (const l of L) for (const p of l.h.bounds) all.push(toCourse(l, p[0], p[1]));
  const xs = all.map(p => p[0]), ys = all.map(p => p[1]), minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys), pad = 24;
  const sc = Math.min((cv.width - pad * 2) / (maxX - minX), (cv.height - pad * 2) / (maxY - minY));
  const ox = (cv.width - (maxX - minX) * sc) / 2, oy = (cv.height - (maxY - minY) * sc) / 2;
  const F = q => [ox + (q[0] - minX) * sc, cv.height - oy - (q[1] - minY) * sc];
  g.fillStyle = '#b8a560'; g.fillRect(0, 0, cv.width, cv.height);
  const poly = (l, pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach((p, i) => { const [x, y] = F(toCourse(l, p[0], p[1])); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fill(); };
  for (const l of L) poly(l, l.h.bounds, '#4f8a37');
  L.forEach((l, i) => {
    const cur = i === S.holeIdx; g.globalAlpha = cur ? 1 : 0.75;
    l.h.fairways.forEach(p => poly(l, p, cur ? '#8fd85f' : '#79c04f'));
    poly(l, ellipsePts(l.h.green), '#b6f08a'); l.h.water.forEach(w => poly(l, shapePts(w), '#2d6aa3')); l.h.bunkers.forEach(b => poly(l, shapePts(b), '#eadcaa'));
    g.globalAlpha = 1;
    for (const t of l.h.trees) { const [x, y] = F(toCourse(l, t.x, t.y)); g.fillStyle = t.kind === 'aspen' ? '#7fae3f' : '#2f5a22'; g.beginPath(); g.arc(x, y, Math.max(1, t.r * sc), 0, 7); g.fill(); }
  });
  // walking path between holes, then tee numbers and flags
  g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1.5; g.setLineDash([3, 4]);
  for (let i = 0; i + 1 < L.length; i++) { const a = F(toCourse(L[i], L[i].h.pin[0], L[i].h.pin[1])), b = F(L[i + 1].P); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
  g.setLineDash([]);
  L.forEach((l, i) => {
    const cur = i === S.holeIdx, [tx, ty] = F(l.P), [px, py] = F(toCourse(l, l.h.pin[0], l.h.pin[1]));
    if (cur) { g.strokeStyle = '#ffd84a'; g.lineWidth = 3; g.beginPath(); g.moveTo(tx, ty); g.lineTo(px, py); g.stroke(); }
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(px, py); g.lineTo(px, py - 12); g.stroke(); g.fillStyle = '#dc2626'; g.fillRect(px, py - 12, 7, 5);
    g.fillStyle = cur ? '#ffd84a' : '#1e3a8a'; g.beginPath(); g.arc(tx, ty, 10, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke();
    g.fillStyle = cur ? '#111' : '#fff'; g.font = '800 11px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), tx, ty + 0.5);
  });
  { const l = L[S.holeIdx], [x, y] = F(toCourse(l, S.ball.x, S.ball.y)); g.fillStyle = '#fff'; g.strokeStyle = '#111'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill(); g.stroke(); }
  // north arrow + course wind
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  const nx = cv.width - 30, ny = 34; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(nx, ny - 16); g.lineTo(nx - 7, ny + 4); g.lineTo(nx + 7, ny + 4); g.fill(); g.font = '800 13px system-ui'; g.fillText('N', nx - 4, ny + 18);
  const w = courseWind(S.courseIdx), wx = 40, wy = 40;
  g.fillStyle = 'rgba(10,20,14,.8)'; g.fillRect(8, 8, 150, 64); g.fillStyle = '#7dd3fc'; g.save(); g.translate(wx, wy); g.rotate(w.dir); g.beginPath(); g.moveTo(0, -16); g.lineTo(8, -2); g.lineTo(3, -2); g.lineTo(3, 14); g.lineTo(-3, 14); g.lineTo(-3, -2); g.lineTo(-8, -2); g.fill(); g.restore();
  g.fillStyle = '#fff'; g.font = '800 12px system-ui'; g.fillText('WIND', 64, 30); g.font = '600 11px system-ui'; g.fillText(Math.round(w.speed * 3.6) + ' km/h from the', 64, 46); g.fillText(compassName(w.dir + Math.PI), 64, 60);
}
function drawMap() { if (S.hole) { drawHoleMap($('mapCv')); if (!$('mapCard').hidden) (S.mapAll ? drawCourseMap : drawHoleMap)($('bigMap')); } }
function openMap() {
  const cv = $('bigMap'); const box = $('mapCard').querySelector('.box');
  $('mapCard').hidden = false;
  const w = Math.min(innerWidth - 40, 900), hh = innerHeight - 130; cv.width = w; cv.height = Math.max(200, hh);
  $('mapTitle').innerHTML = S.course.mode ? S.course.name : `Hole ${S.holeIdx + 1}: ${S.hole.name} · par ${S.hole.par} · ${S.hole.note}`;
  $('mapAll').hidden = !courseLayout(S.courseIdx); $('mapAll').textContent = S.mapAll ? 'THIS HOLE' : 'WHOLE COURSE';
  (S.mapAll && courseLayout(S.courseIdx) ? drawCourseMap : drawHoleMap)(cv);
}
$('bigMap').addEventListener('click', e => {
  if (!['aim'].includes(S.phase) || S.mapAll) return;
  const cv = $('bigMap'); const r = cv.getBoundingClientRect(); const T = mapXform(cv, S.hole);
  const [x, y] = T.inv((e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height);
  S.aim = Math.atan2(x - S.ball.x, y - S.ball.y);
  if (S.club === PUTTER) { S.putt = clamp(Math.hypot(x - S.ball.x, y - S.ball.y) / 30, 0.02, 1); $('puttRange').value = Math.round(S.putt * 1000); }
  updateAimVisuals(); placeBall(); updateHud(); drawHoleMap(cv); drawHoleMap($('mapCv'));
});

// ---------- input ----------
const keys = {};
addEventListener('keydown', e => {
  if (e.repeat && (e.code === 'Space' || e.code === 'Enter')) return;
  keys[e.code] = true;
  if (!$('startCard').hidden) return;
  if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); press(); }
  if (e.code === 'KeyQ' || e.code === 'Minus') changeClub(-1);
  if (e.code === 'KeyE' || e.code === 'Equal') changeClub(1);
  if (e.code === 'KeyM') { $('mapCard').hidden ? openMap() : ($('mapCard').hidden = true); }
  if (e.code === 'KeyC') toggleCard();
  if (e.code === 'KeyF' && S.phase === 'aim') startFlyover();
  if (e.code === 'Escape') { $('mapCard').hidden = true; $('scoreCard').hidden = true; }
});
addEventListener('keyup', e => { keys[e.code] = false; if (e.code === 'Space' || e.code === 'Enter') release(); });
function changeClub(d) {
  if (S.phase !== 'aim') return;
  let c = S.club + d;
  if (c === 0 && S.lie !== 'tee' && d < 0 && S.course.mode !== 'range') c = 0; // driver off the deck is allowed but shorter
  c = clamp(c, 0, PUTTER); S.club = c;
  if (c === PUTTER) { const dd = Math.hypot(S.hole.pin[0] - S.ball.x, S.hole.pin[1] - S.ball.y); S.putt = clamp(dd / 30, 0.02, 1); $('puttRange').value = Math.round(S.putt * 1000); }
  updateAimVisuals(); updateHud(); drawMap();
}
// drag to aim (mouse or finger on the 3D view)
// Putting course (golf-2, Rory: "the controls block a lot of the view"): two fingers pinch to zoom,
// one finger (or mouse) drags to look around, mouse wheel zooms. Aim there with the AIM buttons / A D,
// power with the slider / W S. Double-tap the green puts the view back.
let drag = null;
const view = $('view');
const isPuttCourse = () => S.course && S.course.mode === 'putt' && S.phase !== 'flyover';
const touches = new Map(); let pinch = null, lastTap = 0;
function panBy(dx, dy) {        // move the ground with the finger
  const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd); fwd.y = 0; fwd.normalize();
  const right = new THREE.Vector3(fwd.z * -1, 0, fwd.x);     // right of the view direction
  const k = camPos.distanceTo(camLook) * 1.6 / innerHeight;
  camView.pan.addScaledVector(right, -dx * k).addScaledVector(fwd, dy * k);
  const m = 25; camView.pan.x = clamp(camView.pan.x, -m, m); camView.pan.z = clamp(camView.pan.z, -m, m);
}
function zoomBy(f) { camView.zoom = clamp(camView.zoom * f, 0.35, 3); }
view.addEventListener('pointerdown', e => {
  if (isPuttCourse()) {
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY }); view.setPointerCapture(e.pointerId);
    if (touches.size === 2) { const [a, b] = [...touches.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), zoom: camView.zoom, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; }
    else { const now = performance.now(); if (now - lastTap < 300) resetView(); lastTap = now; }
    return;
  }
  if (S.phase === 'aim') { drag = { x: e.clientX, y: e.clientY, aim: S.aim, putt: S.putt }; view.setPointerCapture(e.pointerId); }
});
view.addEventListener('wheel', e => { if (!isPuttCourse()) return; e.preventDefault(); zoomBy(Math.exp(e.deltaY * 0.0015)); }, { passive: false });
const endTouch = e => { touches.delete(e.pointerId); if (touches.size < 2) pinch = null; };
view.addEventListener('pointerup', endTouch); view.addEventListener('pointercancel', endTouch);
view.addEventListener('pointermove', e => {
  if (touches.has(e.pointerId)) {
    const t = touches.get(e.pointerId), dx = e.clientX - t.x, dy = e.clientY - t.y; t.x = e.clientX; t.y = e.clientY;
    if (pinch && touches.size >= 2) {
      const [a, b] = [...touches.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > 10) camView.zoom = clamp(pinch.zoom * pinch.d / d, 0.35, 3);
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; panBy(mx - pinch.mx, my - pinch.my); pinch.mx = mx; pinch.my = my;
    } else if (touches.size === 1) panBy(dx, dy);
    return;
  }
  if (!drag) return;
  const dx = e.clientX - drag.x; S.aim = drag.aim + dx * (S.club === PUTTER ? 0.0015 : 0.003);
  if (S.club === PUTTER) { S.putt = clamp(drag.putt - (e.clientY - drag.y) * 0.0015, 0.02, 1); $('puttRange').value = Math.round(S.putt * 1000); }
  updateAimVisuals(); placeBall(); updateHud();
});
view.addEventListener('pointerup', () => { drag = null; drawMap(); });
view.addEventListener('pointercancel', () => { drag = null; });
$('swingBtn').addEventListener('pointerdown', e => { e.preventDefault(); press(); });
for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) $('swingBtn').addEventListener(ev, release);
$('clubBtn').onclick = () => { $('clubPanel').hidden = !$('clubPanel').hidden; };
$('clubSelect').addEventListener('click', () => { S.trainClub = true; });
$('clubSelect').onclick = () => { $('clubPanel').hidden = true; };
$('clubMinus').onclick = () => changeClub(-1); $('clubPlus').onclick = () => changeClub(1);
$('sizeRange').addEventListener('input', () => { S.size = $('sizeRange').value / 100; $('sizeVal').textContent = sizeName(S.size); });
$('puttRange').addEventListener('input', () => { S.putt = $('puttRange').value / 1000; updateAimVisuals(); updateHud(); });
const hold = (id, d) => { const b = $(id); let t = null; const st = e => { e.preventDefault(); b.classList.add('held'); t = d; holdAim = d; }; const en = () => { b.classList.remove('held'); holdAim = 0; };
  b.addEventListener('pointerdown', st); b.addEventListener('pointerup', en); b.addEventListener('pointerleave', en); b.addEventListener('pointercancel', en); };
let holdAim = 0; hold('aimL', -1); hold('aimR', 1);
// golf-4: Xbox / game controller. A = SWING (same 3 presses), LB / RB = club, left stick or d-pad = aim,
// d-pad up / down = swing size.
let padAim = 0, padPrev = [];
function padPoll() {
  const gp = [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(g => g && g.connected); if (!gp) { padAim = 0; return; }
  const b = gp.buttons.map(x => x && x.pressed), ax = gp.axes || [];
  const edge = i => b[i] && !padPrev[i];
  if (edge(0)) { if (!$('startCard').hidden) { const b = $('courseBtns').querySelector('button'); if (b) b.click(); } else press(); }
  if (!b[0] && padPrev[0]) release();
  if (edge(4)) changeClub(-1); if (edge(5)) changeClub(1);
  if (edge(13) || edge(12)) { S.size = clamp(Math.round((S.size + (edge(12) ? 0.25 : -0.25)) * 4) / 4, 0.25, 1); $('sizeRange').value = Math.round(S.size * 100); $('sizeVal').textContent = sizeName(S.size); }
  const x = Math.abs(ax[0] || 0) > 0.2 ? ax[0] : 0;
  padAim = x || (b[15] ? 1 : b[14] ? -1 : 0);
  padPrev = b;
}
$('mapAll').onclick = () => { S.mapAll = !S.mapAll; openMap(); };
$('mapCv').onclick = openMap; $('mapBtn').onclick = openMap; $('mapClose').onclick = () => { $('mapCard').hidden = true; };
$('flyBtn').onclick = () => { if (S.phase === 'aim') startFlyover(); };
$('cardBtn').onclick = toggleCard;
function toggleCard() {
  if (!$('scoreCard').hidden) { $('scoreCard').hidden = true; return; }
  if (S.course.mode) { flash('No scorecard on the practice areas.'); return; }
  $('scoreBox').innerHTML = `<h2>Scorecard: ${S.course.name}</h2>${cardTable()}<p>Total: <b>${totalStrokes()}</b> · ${vsPar(totalVsPar())}</p><div class="row"><button class="go" id="scClose">CLOSE</button></div>`;
  $('scoreCard').hidden = false; $('scClose').onclick = () => { $('scoreCard').hidden = true; };
}
$('menuBtn').onclick = showMenu;
$('restartBtn').onclick = () => { if (S.course) startHole(S.holeIdx, false); };
$('tipsBtn').onclick = () => { $('tip').hidden = true; tipQueue.length = 0; showTipList(); };
function showTipList() {
  $('scoreBox').innerHTML = `<h2>Golf words and rules</h2><table>${Object.values(TIPS).map(([t, b]) => `<tr><td><b>${t}</b></td><td>${b}</td></tr>`).join('')}</table><div class="row"><button class="go" id="scClose">CLOSE</button></div>`;
  $('scoreCard').hidden = false; $('scClose').onclick = () => { $('scoreCard').hidden = true; };
}

// ---------- start menu ----------
// golf-19 (Rory, Dec 7 2026): "What do you want to do?" One tap on a choice goes straight into it (no PLAY button).
// Shown easiest first. COURSES keeps its own order (wind and layout are keyed by position).
const MENU_ORDER = ['training', 'putting', 'pitchputt', 'range', 'practice', 'belacres9', 'breezy8'];
const MENU_NAME = { practice: 'Sample Course (3 holes)', belacres9: 'Bel Acres front 9', breezy8: 'Breezy Bend 18 holes' };
function showMenu() {
  S.phase = 'menu'; $('holeCard').hidden = true; $('finalCard').hidden = true; $('scoreCard').hidden = true; $('clubPanel').hidden = true;
  const order = MENU_ORDER.map(id => COURSES.findIndex(c => c.id === id)).filter(i => i >= 0);
  COURSES.forEach((c, i) => { if (!order.includes(i)) order.push(i); });
  $('courseBtns').innerHTML = order.map(i => { const c = COURSES[i]; return `<button data-c="${i}" class="${c.training ? 'train' : ''}">${MENU_NAME[c.id] || c.short}<small>${c.about}</small></button>`; }).join('');
  $('courseBtns').querySelectorAll('button').forEach(b => b.onclick = () => startCourse(+b.dataset.c));
  $('startCard').hidden = false;
}
S.level = 'learner';
document.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { S.level = b.dataset.level; document.querySelectorAll('[data-level]').forEach(x => x.classList.toggle('on', x === b)); });
document.querySelectorAll('[data-fly]').forEach(b => b.onclick = () => { S.flyover = b.dataset.fly === 'on'; document.querySelectorAll('[data-fly]').forEach(x => x.classList.toggle('on', x === b)); });
const clubRows = CLUBS.slice(0, PUTTER).map(c => `<tr><td>${c.name}</td><td>${c.carry} yd</td><td>${Math.round(c.carry * YD)} m</td><td>${c.launch}°</td></tr>`).join('');
$('clubTable').innerHTML = `<tr><td><b>Club</b></td><td><b>Carry</b></td><td></td><td><b>Launch</b></td></tr>${clubRows}<tr><td>Putter</td><td colspan="3">rolls the ball on the green</td></tr>`;
if (matchMedia('(pointer: coarse)').matches || /[?&]pd=1\b/.test(location.search)) document.body.classList.add('touch');

// ---------- main loop ----------
let lastT = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
  if (S.hole) {
    padPoll();
    if (padAim || holdAim || keys.KeyA || keys.KeyD || keys.ArrowLeft || keys.ArrowRight) {
      if (S.phase === 'aim') { const d = holdAim || padAim || ((keys.KeyD || keys.ArrowRight) ? 1 : 0) - ((keys.KeyA || keys.ArrowLeft) ? 1 : 0); S.aim += d * dt * (keys.ShiftLeft || keys.ShiftRight ? 0.05 : S.club === PUTTER ? 0.18 : 0.35); updateAimVisuals(); placeBall(); updateHud(); }
    }
    if (S.club === PUTTER && S.phase === 'aim' && (keys.KeyW || keys.KeyS || keys.ArrowUp || keys.ArrowDown)) {
      S.putt = clamp(S.putt + ((keys.KeyW || keys.ArrowUp) ? 1 : -1) * dt * 0.12, 0.02, 1); $('puttRange').value = Math.round(S.putt * 1000); updateAimVisuals(); updateHud();
    }
    meterTick(dt); gustTick(dt); drawGustFlag();
    if (S.phase === 'swing') {
      S.swingT += dt; const putt = S.shot.opt.club === PUTTER; const back = putt ? 0.45 : 0.55, down = putt ? 0.35 : 0.22;
      const maxBack = putt ? -0.35 * clamp(S.shot.opt.dist / 10, 0.3, 1.5) : -2.3 * clamp(S.shot.opt.power, 0.3, 1);
      if (S.swingT < back) arms.rotation.z = maxBack * Math.sin(S.swingT / back * Math.PI / 2);
      else if (S.swingT < back + down) arms.rotation.z = maxBack * (1 - (S.swingT - back) / down);
      else { S.phase = 'flight'; S.playT = 0; }
    }
    if (S.phase === 'flight') {
      if (arms.rotation.z < (S.shot.opt.club === PUTTER ? 0.35 : 2.2)) arms.rotation.z += dt * 8;
      const sm = S.shot.sim.samples; S.playT += dt * (keys.ShiftLeft ? 3 : 1);
      const i = Math.min(sm.length - 1, Math.floor(S.playT * 60)); const [x, y, hh] = sm[i];
      const gb = greenBumpH(x, y);
      ballMesh.position.copy(W(x, y, BALL_Y + hh + (hh < 0.01 ? gb : 0))); ballShadow.position.copy(W(x, y, 0.045 + gb));
      setTrace(sm.slice(0, i + 1).filter((_, k) => k % 3 === 0).map(s => W(s[0], s[1], BALL_Y + s[2] + (s[2] < 0.01 ? greenBumpH(s[0], s[1]) : 0))));
      if (i >= sm.length - 1) { S.phase = 'rest'; S.restT = 0; }
      if (i % 10 === 0) drawMap();
    }
    if (S.phase === 'rest') { S.restT += dt; if (S.restT > 0.9) { S.phase = 'aimwait'; finishShot(); setTrace([]); } }
    if (flashT > 0) { flashT -= dt; if (flashT <= 0) $('shotMsg').hidden = true; }
    cloth();
    updateCamera(dt);
    { const d = camera.position.distanceTo(ballMesh.position); const sc = Math.max(1, d / 14); ballMesh.scale.setScalar(sc); }
    drawMeter();
    if (['power', 'acc', 'swing', 'flight', 'rest', 'flyover'].includes(S.phase) || frame.n++ % 10 === 0) updateHud();
  }
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
frame.n = 0;
function cloth() { if (flag) { const c = flag.children[1]; const g = S.gust || 1; c.rotation.y = -S.wind.dir + Math.PI / 2 + Math.sin(performance.now() / (300 / g)) * 0.15 * g; c.scale.x = 0.75 + 0.25 * Math.min(1.3, g); flag.visible = S.course.mode !== 'range'; } }
requestAnimationFrame(frame);
showMenu();

// ---------- test hook ----------
window.GOLF = {
  CLUBS, COURSES, slopeAt: (x, y) => { const k = G * 5 / 7; const a = slopeAcc(x, y); return [a[0] / k, a[1] / k]; }, bumpH: (x, y) => greenBumpH(x, y), hole: () => S.hole, goHole: i => startHole(i, false),
  state: () => ({ course: S.course && S.course.id, holeIdx: S.holeIdx, holes: S.course && S.course.holes.length, par: S.hole && S.hole.par,
    strokes: S.strokes, penalties: S.penalties, ball: { ...S.ball }, pin: S.hole && [...S.hole.pin], lie: S.lie, club: S.club, clubName: CLUBS[S.club].name,
    aimDeg: S.aim * 180 / Math.PI, phase: S.phase, toPin: S.hole ? Math.hypot(S.hole.pin[0] - S.ball.x, S.hole.pin[1] - S.ball.y) : 0,
    scores: S.scores.map(s => ({ ...s })), total: totalStrokes(), vsPar: totalVsPar(), wind: { ...S.wind }, lastShot: S.lastShot }),
  start: (id, opts = {}) => { S.instant = !!opts.instant; S.flyover = !opts.instant && S.flyover; tipsSeen = opts.keepTips ? tipsSeen : tipsSeen; startCourse(Math.max(0, COURSES.findIndex(c => c.id === id))); return GOLF.state(); },
  setInstant: v => { S.instant = !!v; },
  setLevel: v => { S.level = v; updateAimVisuals(); updateHud(); },
  setWind: (speedMs, dirDeg) => { S.wind = { speed: speedMs, dir: dirDeg * Math.PI / 180 }; updateHud(); },
  setClub: c => { S.club = typeof c === 'number' ? c : CLUBS.findIndex(x => x.id === c || x.name === c); updateAimVisuals(); updateHud(); },
  setAim: deg => { S.aim = deg * Math.PI / 180; updateAimVisuals(); placeBall(); updateHud(); },
  aimAt: (x, y) => { S.aim = Math.atan2(x - S.ball.x, y - S.ball.y); updateAimVisuals(); placeBall(); return S.aim * 180 / Math.PI; },
  placeBall: (x, y) => { S.ball = { x, y }; S.lie = surfaceAt(x, y); S.phase = 'aim'; setupAddress(); return S.lie; },
  surfaceAt: (x, y) => surfaceAt(x, y),
  preview: o => { const opt = { club: S.club, aim: S.aim, power: 1, acc: 0, ...o, x: S.ball.x, y: S.ball.y, lie: S.lie }; if (o.aimDeg != null) opt.aim = o.aimDeg * Math.PI / 180; const s = simulate(opt); return { ...s.result, carry: s.carry, total: s.total }; },
  shot: o => { if (S.phase !== 'aim') return { error: 'phase ' + S.phase }; const opt = { club: S.club, aim: S.aim, power: 1, acc: 0, ...o }; if (o.aimDeg != null) opt.aim = o.aimDeg * Math.PI / 180; delete opt.aimDeg; if (opt.club !== PUTTER) S.club = opt.club; return takeShot(opt); },
  putt: (dist, aimDeg) => GOLF.shot({ club: PUTTER, dist, aimDeg: aimDeg != null ? aimDeg : S.aim * 180 / Math.PI }),
  press, nextHole, showFinal, openMap,
  resetTips: () => { tipsSeen = {}; try { localStorage.removeItem('golfTipsSeen'); } catch (e) {} },
  tipsSeen: () => Object.keys(tipsSeen),
  cardText: () => (document.querySelector('#finalCard:not([hidden]) table, #holeCard:not([hidden]) table') || {}).innerText || ''
};

// golf-19 Basic Training: yellow arrows (assets/startsteps.js) show what to press first: the CLUB button, SELECT, then SWING.
(window.StartStepsQ = window.StartStepsQ || []).push({ steps: [
  { id: 'club', el: '#clubBtn', text: 'Tap the red <b>CLUB</b> button to see which club you have.', need: () => !S.trainClub && $('clubPanel').hidden },
  { id: 'select', el: '#clubSelect', over: true, text: 'This club is fine for now. Tap <b>SELECT</b>.', need: () => !S.trainClub },
  { id: 'swing', el: '#swingBtn', text: '<b>Hold SWING</b>, let go near 100%, then tap again at the white line.', key: 'Hold <kbd>Space</kbd> to swing.', need: () => S.strokes === 0 && S.phase === 'aim' }
], blocked: () => !(S.course && S.course.training) || !['aim', 'power', 'acc'].includes(S.phase) });
