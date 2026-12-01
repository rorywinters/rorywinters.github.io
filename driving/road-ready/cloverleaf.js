// ==========================================================
//  ROAD READY - CLOVERLEAF INTERCHANGE - V1
//  Course: 'Highway: cloverleaf interchange' (?course=cloverleaf, SCENARIO = 'cloverleaf').
//  A big cartoon freeway interchange in its own map box (x -2000 to 2000, z -9500 to -5000;
//  CL.inBox tests exactly that box). Centre of the interchange: x 0, z -7250.
//  FREEWAY A (4 lanes each way, east-west) goes OVER FREEWAY B (3 lanes each way, north-south)
//  on a bridge (7.5 m up, ramps of earth fill with concrete walls). Median barriers, 3 m
//  shoulders, dashed lane lines (3 m lines, 9 m gaps), yellow left edge, white right edge.
//  So that a drive can go through the interchange again and again, the two freeways are one
//  big FIGURE 8: past the interchange each freeway swings round a 500 m radius curve (a 'lobe')
//  and comes back as the other freeway (A EAST -> lobe -> B NORTH -> lobe -> A EAST ...).
//  In each lobe one side drops its 4th lane (RIGHT LANE ENDS) and the other side gains one.
//  FULL CLOVERLEAF: 4 LOOP ramps (left turns: go past / over / under, exit right, loop 270°,
//  45 m radius, yellow 40 km/h advisory) and 4 OUTER ramps (right turns, 310 m radius, 60 km/h
//  advisory) with parallel deceleration and acceleration lanes. Between the two loops on each
//  side of the bridge there is a WEAVE: an auxiliary lane that starts where one loop comes in and
//  ends (EXIT ONLY) at the next loop, so entering and exiting cars cross in the same lane.
//  THE WEAVE RULE used here (and by the AI): traffic ENTERING from the loop yields to traffic
//  already on the freeway, including cars moving over into the weave lane to EXIT. Exiting
//  drivers still signal, check and fit into a safe gap.
//   CHECK: the MPI handbook's exact words for weave lanes (it may only say 'merging traffic
//   yields to traffic on the freeway' and 'adjust your speed to let others merge').
//  Exit numbers: on A, 12A (outer) and 12B (loop); on B, 7A (outer) and 7B (loop).
//  THE DRIVE (about 4 to 6 minutes): start stopped at the top of an on-ramp, merge onto
//  Freeway A EAST, then 2 GPS moves through the interchange (one loop ramp and one outer ramp, in a
//  random order; the loop always gives a weave), then the FINISH gantry. Missing an exit plans a new
//  route from where you are (no point lost for that; an unsafe move still counts).
//  AI TRAFFIC on both freeways (both directions) and on the ramps, never added in view or within
//  230 m (always out of sight, never within 40 m ahead), right-lane gaps of 4 to 10 s to merge
//  into (Learner: 6 to 10 s), cars that weave with you (an entering car when you exit at a loop,
//  an exiting car when you enter from one).
//  MISTAKES (sim.js mistake(): -1 point, the same one not recounted for 6 s):
//   NO SIGNAL · NO MIRROR CHECK · NO SHOULDER CHECK · CUT IN TOO CLOSE · FOLLOWING TOO CLOSE ·
//   SPEEDING (100) · TOO FAST ON THE LOOP RAMP (over the 40 km/h advisory) · SLOWED DOWN BEFORE
//   THE EXIT LANE · TOO SLOW ON THE FREEWAY · STOPPED ON THE FREEWAY / STOPPED ON THE RAMP ·
//   DROVE ACROSS THE PAINTED GORE · LAST-SECOND SWERVE TO THE EXIT · DIDN'T YIELD IN THE WEAVE ·
//   MISSED THE MERGE (ONTO THE SHOULDER) · DRIVING ON THE SHOULDER · CRASH · HIT THE BARRIER /
//   LEFT THE ROAD (put back) · WRONG SIDE OF THE ROAD (wrong way) · NO HEADLIGHTS ·
//   COULDN'T SEE THE ROAD · NO SEATBELT.
//  sim.js calls makeCloverleaf(api) once (hooks marked 'CLOVER'), then CL.reset() / CL.stop()
//  from reset(), CL.step(dt) every sim step while CL.active, CL.hud() after hud(), CL.where()
//  for the mistakes list. clY(x, z) is the road height for rrY() in the box. window.RR_CLOVER = CL.
//  Units: metres, seconds. x = east, z = south, y = up (same as sim.js).
//
//  SOURCES (MPI Driver's Handbook, https://apps.mpi.mb.ca/comms/drivershandbook/ ; written from
//  memory, no web access while building; every 'CHECK:' needs Rory to confirm):
//   - Freeway driving / Entering a freeway: use the acceleration lane to match the speed of
//     traffic, signal, check your mirror and do a shoulder check, merge into a safe gap; don't
//     stop in the acceleration lane unless you must. Traffic on the freeway: move over or adjust
//     speed if it is safe. CHECK: wording.
//   - Leaving a freeway: signal early, move into the exit (deceleration) lane, THEN slow down;
//     don't slow down on the freeway itself; if you miss your exit go on to the next one, never
//     stop, back up or cross the painted gore. CHECK: wording.
//   - Changing lanes: mirror, shoulder check (blind spot), signal, then move when there is a
//     safe gap; don't cut in close in front of another vehicle. CHECK: the handbook's order
//     (signal before or after the shoulder check).
//   - Following distance: at least 2 seconds in good conditions, more (3+ s) at night or in rain.
//   - Speed: 100 km/h on these freeways (posted); yellow advisory signs on ramps give a safe
//     speed for the curve (here 40 km/h on loops, 60 km/h on outer ramps). CHECK: Manitoba
//     treats advisory speeds as advice, so 'TOO FAST ON THE LOOP RAMP' is counted at more than
//     10 km/h over it on Learner and 5 km/h over on Standard / Road test.
//   - Weave lanes: see THE WEAVE RULE above. CHECK.
//   - Painted gore ('the triangle between the exit and the freeway'): don't drive on it.
//   - Stopping on a freeway only in an emergency (on the shoulder).
//   - Canadian practice: yellow left edge line, white right edge line, 3 m / 9 m lane dashes,
//     green guide signs, black-on-yellow EXIT ONLY panel. CHECK: Manitoba's sign details.
// ==========================================================
import * as THREE from 'three';

let INST = null;
export function clY(x, z) { return INST ? INST.y(x, z) : 0; }      // sim.js rrY(): road height in the box

export function makeCloverleaf(api) {
  const { scene, P } = api;
  const $ = (id) => document.getElementById(id);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const kmh = () => Math.abs(P.v) * 3.6;

  // ---------- layout ----------
  const CX = 0, CZ = -7250;                       // centre of the interchange (world)
  const RL = 500;                                 // lobe radius
  const LW = 3.7, MED = 1.5, SH = 3.0, BAR = 0.35; // lane width, median half (lane 1 starts here), shoulder, barrier half
  const RLOOP = 45, RR = 310, HB = 7.5, A_TOP = 130, A_FOOT = 300;
  const RAMP_EL = -2.9, RAMP_ER = 3.9, RHALF = 1.85;
  const LIMIT = 100, LOOP_ADV = 40, OUTER_ADV = 60;
  const laneC = (k) => MED + LW * (k - 0.5);      // centre of lane k (1 = next to the median)

  // ---------- paths (polylines, about 2 m apart) ----------
  function mkPath(pts, closed) {
    const n = pts.length, cum = [0], fx = [], fz = [], seg = [];
    const m = closed ? n : n - 1;
    for (let i = 0; i < m; i++) {
      const a = pts[i], b = pts[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6;
      seg.push(l); fx.push((b[0] - a[0]) / l); fz.push((b[1] - a[1]) / l); cum.push(cum[i] + l);
    }
    const L = cum[m];
    const p = { pts, cum, fx, fz, seg, L, closed, m };
    p.idx = (s) => { if (closed) s = ((s % L) + L) % L; else s = clamp(s, 0, L); let lo = 0, hi = m - 1; while (lo < hi) { const md = (lo + hi + 1) >> 1; if (cum[md] <= s) lo = md; else hi = md - 1; } return [lo, s]; };
    p.at = (s) => { const [i, ss] = p.idx(s), a = pts[i], t = (ss - cum[i]); return { x: a[0] + fx[i] * t, z: a[1] + fz[i] * t, fx: fx[i], fz: fz[i], i }; };
    return p;
  }
  // FREEWAY centre line (the median), traversed in direction D1:
  // A EAST (x -RL..RL) -> SE lobe -> B NORTH (z +RL..-RL, local) -> NW lobe -> back to A
  const FP = [];
  for (let x = -RL; x < RL; x += 2) FP.push([x, 0]);
  const arcN = Math.round(1.5 * Math.PI * RL / 2);
  for (let k = 0; k < arcN; k++) { const f = -Math.PI / 2 + 1.5 * Math.PI * k / arcN; FP.push([RL + RL * Math.cos(f), RL + RL * Math.sin(f)]); }
  for (let z = RL; z > -RL; z -= 2) FP.push([0, z]);
  for (let k = 0; k < arcN; k++) { const f = -1.5 * Math.PI * k / arcN; FP.push([-RL + RL * Math.cos(f), -RL + RL * Math.sin(f)]); }
  const F = mkPath(FP.map(([x, z]) => [x + CX, z + CZ]), true);
  const L = F.L;
  const IA0 = 0, IA1 = RL, IB0 = Math.round(RL) + arcN;          // point indexes: A start, A centre, B start
  const sAc = F.cum[RL / 2];                                      // D1 s of the A centre (x = 0)
  const sSE0 = F.cum[RL], sB0 = F.cum[IB0], sBc = F.cum[IB0 + RL / 2], sNW0 = F.cum[IB0 + RL];
  const sMidSE = (sSE0 + sB0) / 2, sMidNW = (sNW0 + L) / 2;
  const wrapS = (s) => ((s % L) + L) % L;
  const dS = (a, b) => { let d = wrapS(a - b); if (d > L / 2) d -= L; return d; };   // a - b, shortest
  const toD1 = (dir, s) => (dir > 0 ? wrapS(s) : wrapS(L - s));
  // a point dir/s/d on the freeway (d = metres to the RIGHT of travel), its forward direction
  function fPt(dir, s, d) {
    const a = F.at(toD1(dir, s));
    if (dir > 0) return { x: a.x - a.fz * d, z: a.z + a.fx * d, fx: a.fx, fz: a.fz };
    return { x: a.x + a.fz * d, z: a.z - a.fx * d, fx: -a.fx, fz: -a.fz };
  }
  // height: only Freeway A is up (a bridge over B in the middle, walls of fill out to |x| 300)
  const hA = (xl) => HB * smooth((A_FOOT - Math.abs(xl)) / (A_FOOT - A_TOP));
  function fY(dir, s) { const s1 = toD1(dir, s); if (s1 > sSE0) return 0; return hA(F.at(s1).x - CX); }
  // the 4th lane (A has 4, B has 3; the lobes drop or add it)
  function w4(dir, s) {
    const s1 = toD1(dir, s);
    if (s1 <= sSE0) return LW;
    if (s1 <= sB0) return LW * clamp((sMidSE + 120 - s1) / 120, 0, 1);
    if (s1 <= sNW0) return 0;
    return LW * clamp((s1 - sMidNW) / 120, 0, 1);
  }
  const eT = (dir, s) => MED + 3 * LW + w4(dir, s);              // outer edge of the through lanes
  const nThru = (dir, s) => (w4(dir, s) > LW / 2 ? 4 : 3);

  // ---------- the four approaches to the bridge ----------
  const AP = {
    EB: { id: 'EB', dir: 1, sc: sAc, fw: 'A', card: 'EAST', n: 4, num: '12' },
    WB: { id: 'WB', dir: -1, sc: wrapS(L - sAc), fw: 'A', card: 'WEST', n: 4, num: '12' },
    NB: { id: 'NB', dir: 1, sc: sBc, fw: 'B', card: 'NORTH', n: 3, num: '7' },
    SB: { id: 'SB', dir: -1, sc: wrapS(L - sBc), fw: 'B', card: 'SOUTH', n: 3, num: '7' },
  };
  const RIGHT_OF = { EB: 'SB', WB: 'NB', NB: 'EB', SB: 'WB' };      // outer ramp target
  const LEFT_OF = { EB: 'NB', WB: 'SB', NB: 'WB', SB: 'EB' };       // loop ramp target
  const oX = (a) => MED + LW * (a.n + 0.5);                          // extra (aux / decel / accel) lane centre
  const oN = (a) => laneC(a.n);                                      // rightmost through lane centre
  for (const a of Object.values(AP)) a.w = oX(AP[LEFT_OF[a.id]]) + RLOOP;   // weave: sc - w .. sc + w
  const apName = (a) => 'Freeway ' + a.fw + ' ' + a.card;

  // ---------- extra lanes (wx = how much of an extra lane is there at s) ----------
  const XL = { 1: [], '-1': [] };
  function wx(dir, s) {
    let w = 0;
    for (const e of XL[dir]) {
      const a = dS(s, e.s0), b = dS(s, e.s1);
      if (a >= 0 && b <= 0) return LW;
      if (a < 0 && a > -e.t0) w = Math.max(w, LW * (1 + a / e.t0));
      if (b > 0 && b < e.t1) w = Math.max(w, LW * (1 - b / e.t1));
    }
    return w;
  }
  function xlAt(dir, s) { for (const e of XL[dir]) { const a = dS(s, e.s0), b = dS(s, e.s1); if (a > -(e.t0 || 0) - 0.01 && b < (e.t1 || 0) + 0.01) return e; } return null; }
  const eR = (dir, s) => eT(dir, s) + wx(dir, s) + SH;

  // ---------- ramps ----------
  const RAMPS = [];
  function rampFrom(pts, o) {
    const r = Object.assign({ path: mkPath(pts, false), eL: RAMP_EL, eR: RAMP_ER }, o);
    RAMPS.push(r); return r;
  }
  function arcPts(out, x, z, fx, fz, R, ang, side) {           // side +1 = turning right
    const rx = -fz * side, rz = fx * side;                       // toward the centre
    const cx = x + rx * R, cz = z + rz * R, n = Math.max(2, Math.ceil(R * ang / 2));
    let h0 = Math.atan2(fx, fz);
    for (let k = 1; k <= n; k++) {
      const h = h0 - side * ang * k / n, f = [Math.sin(h), Math.cos(h)];
      out.push([cx - (-f[1] * side) * R, cz - (f[0] * side) * R]);
    }
  }
  // loops: from approach X's weave end, 270° right, into Y's weave start
  for (const X of Object.values(AP)) {
    const Y = AP[LEFT_OF[X.id]];
    const s0 = X.sc + X.w, p0 = fPt(X.dir, s0, oX(X)), pts = [[p0.x, p0.z]];
    arcPts(pts, p0.x, p0.z, p0.fx, p0.fz, RLOOP, 1.5 * Math.PI, 1);
    const s1 = Y.sc - Y.w, p1 = fPt(Y.dir, s1, oX(Y));
    const miss = Math.hypot(pts[pts.length - 1][0] - p1.x, pts[pts.length - 1][1] - p1.z);
    pts[pts.length - 1] = [p1.x, p1.z];
    const r = rampFrom(pts, { id: 'L' + X.id, kind: 'loop', A: X, B: Y, from: { dir: X.dir, s: s0, d: oX(X) }, to: { dir: Y.dir, s: s1, d: oX(Y) }, adv: LOOP_ADV, miss });
    r.label = 'Exit ' + X.num + 'B: ' + apName(Y) + ' (loop ramp)';
    XL[X.dir].push({ s0: X.sc - X.w, s1: X.sc + X.w, t0: 0, t1: 0, kind: 'aux', ap: X });
  }
  // outer ramps: from X to Z = right of X
  for (const X of Object.values(AP)) {
    const Z = AP[RIGHT_OF[X.id]];
    const sP1 = X.sc - (oX(Z) + RR), sT0 = sP1 - 140, pts = [];
    for (let s = sT0; s < sP1; s += 2) { const d = oN(X) + (oX(X) - oN(X)) * smooth((s - sT0) / 60); const p = fPt(X.dir, s, d); pts.push([p.x, p.z]); }
    const p1 = fPt(X.dir, sP1, oX(X)); pts.push([p1.x, p1.z]);
    arcPts(pts, p1.x, p1.z, p1.fx, p1.fz, RR, Math.PI / 2, 1);
    const sP2 = Z.sc + (oX(X) + RR), p2 = fPt(Z.dir, sP2, oX(Z));
    const miss = Math.hypot(pts[pts.length - 1][0] - p2.x, pts[pts.length - 1][1] - p2.z);
    pts[pts.length - 1] = [p2.x, p2.z];
    const r = rampFrom(pts, { id: 'O' + X.id, kind: 'outer', A: X, B: Z, from: { dir: X.dir, s: sT0, d: oN(X) }, to: { dir: Z.dir, s: sP2, d: oX(Z) }, adv: OUTER_ADV, miss, sDepart: 140 });
    r.label = 'Exit ' + X.num + 'A: ' + apName(Z) + ' (outer ramp)';
    XL[X.dir].push({ s0: sP1 - 80, s1: sP1, t0: 60, t1: 0, kind: 'decel', ap: X, ramp: r });
    XL[Z.dir].push({ s0: sP2, s1: sP2 + 90, t0: 0, t1: 70, kind: 'accel', ap: Z, ramp: r });
  }
  // the start on-ramp: joins D1 in the NW lobe, 560 m before A starts
  const sStart = wrapS(L - 560);
  const START = (() => {
    const p2 = fPt(1, sStart, oX(AP.EB)), q = fPt(1, sStart - 220, oX(AP.EB) + 55);
    const c1 = [q.x + q.fx * 90, q.z + q.fz * 90], c2 = [p2.x - p2.fx * 90, p2.z - p2.fz * 90];
    const pts = [];
    for (let k = 45; k >= 1; k--) pts.push([q.x - q.fx * 2 * k, q.z - q.fz * 2 * k]);
    const n = 120;
    for (let k = 0; k <= n; k++) { const t = k / n, a = (1 - t) ** 3, b = 3 * (1 - t) ** 2 * t, c = 3 * (1 - t) * t * t, d = t ** 3;
      pts.push([a * q.x + b * c1[0] + c * c2[0] + d * p2.x, a * q.z + b * c1[1] + c * c2[1] + d * p2.z]); }
    const r = rampFrom(pts, { id: 'START', kind: 'start', A: null, B: AP.EB, from: null, to: { dir: 1, s: sStart, d: oX(AP.EB) }, adv: 0, miss: 0 });
    XL[1].push({ s0: sStart, s1: sStart + 120, t0: 0, t1: 80, kind: 'accel', ap: AP.EB, ramp: r });
    return r;
  })();
  const RAMP = Object.fromEntries(RAMPS.map(r => [r.id, r]));

  // ---------- a grid of segments for finding where a point is ----------
  const CELL = 20, GRID = new Map();
  const key = (cx, cz) => cx * 100003 + cz;
  function gridAdd(road, path, reach) {
    for (let i = 0; i < path.m; i++) {
      const a = path.pts[i], b = path.pts[(i + 1) % path.pts.length];
      const x0 = Math.floor((Math.min(a[0], b[0]) - reach) / CELL), x1 = Math.floor((Math.max(a[0], b[0]) + reach) / CELL);
      const z0 = Math.floor((Math.min(a[1], b[1]) - reach) / CELL), z1 = Math.floor((Math.max(a[1], b[1]) + reach) / CELL);
      for (let cx = x0; cx <= x1; cx++) for (let cz = z0; cz <= z1; cz++) { const k = key(cx, cz); let l = GRID.get(k); if (!l) GRID.set(k, l = []); l.push(road, i); }
    }
  }
  const FROAD = { id: 'F', kind: 'F', path: F, reach: 25 };
  gridAdd(FROAD, F, 25);
  for (const r of RAMPS) { r.reach = 5; gridAdd(r, r.path, 5); }
  // every road under (x, z): {road, s, d} (F: D1 s and d; d > 0 = right of D1)
  function locateAll(x, z) {
    const out = [], l = GRID.get(key(Math.floor(x / CELL), Math.floor(z / CELL)));
    if (!l) return out;
    for (let k = 0; k < l.length; k += 2) {
      const road = l[k], i = l[k + 1], p = road.path, a = p.pts[i], len = p.seg[i], fx = p.fx[i], fz = p.fz[i];
      let t = (x - a[0]) * fx + (z - a[1]) * fz;
      if (t < -0.25 || t > len + 0.25) continue;
      const d = (x - a[0]) * (-fz) + (z - a[1]) * fx;
      if (Math.abs(d) > road.reach) continue;
      t = clamp(t, 0, len);
      const s = p.cum[i] + t;
      const o = out.find(c => c.road === road && Math.abs(road === FROAD ? dS(c.s, s) : c.s - s) < 30);
      if (o) { if (Math.abs(d) < Math.abs(o.d)) { o.s = s; o.d = d; } continue; }
      out.push({ road, s, d });
    }
    return out;
  }
  // fill in the details of a candidate: direction, height, inside the paved road?
  function detail(c) {
    if (c.road === FROAD) {
      c.dir = c.d >= 0 ? 1 : -1; c.sd = toD1(c.dir, c.s); c.dd = Math.abs(c.d);
      c.y = fY(c.dir, c.sd); c.in = c.dd >= BAR && c.dd <= eR(c.dir, c.sd);
    } else {
      const r = c.road, p = r.path, [i] = p.idx(c.s), t = clamp((c.s - p.cum[i]) / p.seg[i], 0, 1);
      c.y = r.h[i] + (r.h[Math.min(i + 1, r.h.length - 1)] - r.h[i]) * t;
      c.in = c.s > 0.01 && c.s < p.L - 0.01 && c.d >= r.eL && c.d <= r.eR;
    }
    return c;
  }
  function roadsAt(x, z, yRef = null, tol = 2.5) {
    const l = locateAll(x, z).map(detail).filter(c => c.in);
    return yRef === null ? l : l.filter(c => Math.abs(c.y - yRef) < tol);
  }

  // ramp heights (from the freeway height where they leave to where they join) and where they leave the freeway
  for (const r of RAMPS) {
    const p = r.path, n = p.pts.length;
    const h0 = r.from ? fY(r.from.dir, r.from.s) : 0, h1 = fY(r.to.dir, r.to.s);
    r.h = [];
    for (let i = 0; i < n; i++) r.h.push(h0 + (h1 - h0) * smooth((p.cum[i] - 12) / Math.max(1, p.L - 50)));
    r.len = p.L;
    // F coordinates of each point while the ramp lane is still part of the freeway (for car following and the gore)
    r.fmap = [];
    for (let i = 0; i < n; i++) {
      const [x, z] = p.pts[i];
      const c = locateAll(x, z).filter(q => q.road === FROAD).map(detail).find(q => Math.abs(q.y - r.h[i]) < 1.5 && q.dd < eT(q.dir, q.sd) + LW + 6);
      r.fmap.push(c ? { dir: c.dir, s: c.sd, d: c.dd } : null);
    }
    if (r.from) { let i = 0; while (i < n && r.fmap[i] && r.fmap[i].d - RHALF < eT(r.fmap[i].dir, r.fmap[i].s) + 0.3) i++; r.sDepart = p.cum[Math.min(i, n - 1)]; }
    r.sCommit = r.from ? r.sDepart + 12 : 0;
    let j = n - 1; while (j > 0 && r.fmap[j] && r.fmap[j].d - RHALF < eT(r.fmap[j].dir, r.fmap[j].s) + 0.3) j--;
    r.sJoin = p.cum[j];                                // past here the ramp lane is beside the freeway lanes
    // where the curve is (for slowing down): loops all the way, outer ramps from the end of the decel lane
    r.sCurve = r.kind === 'loop' ? 0 : r.kind === 'outer' ? 140 : 1e9;
    r.sCurveEnd = r.kind === 'loop' ? r.len : r.kind === 'outer' ? r.len - 2 : 0;
  }
  function rampFmap(r, s) { const [i] = r.path.idx(s); return r.fmap[i]; }
  function rampPose(r, s, d = 0) {
    const a = r.path.at(s), [i] = r.path.idx(s), t = clamp((s - r.path.cum[i]) / r.path.seg[i], 0, 1);
    return { x: a.x - a.fz * d, z: a.z + a.fx * d, fx: a.fx, fz: a.fz, y: r.h[i] + (r.h[Math.min(i + 1, r.h.length - 1)] - r.h[i]) * t };
  }

  // the painted gores: for each place a ramp leaves or joins, the ramp lane's offset from the freeway
  const GORES = [];
  for (const r of RAMPS) {
    const rows = [];
    r.fmap.forEach((f, i) => { if (!f) return; const gap = f.d - RHALF - eT(f.dir, f.s); if (gap > 0.25 && gap < 6) rows.push({ i, dir: f.dir, s: f.s, gap, off: f.d - RHALF, eT: eT(f.dir, f.s) }); });
    const groups = [];
    for (const q of rows) { const g = groups[groups.length - 1]; if (g && g[g.length - 1].i >= q.i - 3 && g[0].dir === q.dir) g.push(q); else groups.push([q]); }
    for (const gr of groups) {
      const near = r.path.cum[gr[0].i] < r.len / 2;          // leaves the freeway (exit) or joins it (entrance)
      const ss = gr.map(q => q.s), a = ss.reduce((m, x) => (dS(x, m) < 0 ? x : m), ss[0]), b = ss.reduce((m, x) => (dS(x, m) > 0 ? x : m), ss[0]);
      GORES.push({ r, exit: near, rows: gr, dir: gr[0].dir, s0: a, s1: b });
    }
  }
  function goreAt(dir, s, d) {
    for (const g of GORES) {
      if (g.dir !== dir || dS(s, g.s0) < -1 || dS(s, g.s1) > 1) continue;
      let best = null; for (const q of g.rows) if (!best || Math.abs(dS(q.s, s)) < Math.abs(dS(best.s, s))) best = q;
      if (best && best.gap > 0.9 && d > best.eT + 0.25 && d < best.off - 0.25) return g;
    }
    return null;
  }

  // ---------- static scene ----------
  const root = new THREE.Group(); root.name = 'cloverleaf'; scene.add(root);
  const COL = { road: 0x3b3d42, shoulder: 0x46484d, white: 0xf2f2f2, yellow: 0xf2c230, conc: 0xb4b0a6, concD: 0x8f8b82, steel: 0x8a9096, green: 0x0b6b3a, grass: 0x5f8f45 };
  const TILE = 600, BATCH = new Map();
  const MATS = {
    road: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }),
    paint: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    conc: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }),
  };
  function bat(kind, x, z) {
    const k = kind + '|' + Math.floor(x / TILE) + '|' + Math.floor(z / TILE);
    let b = BATCH.get(k); if (!b) BATCH.set(k, b = { kind, pos: [], col: [] }); return b;
  }
  const tmpC = new THREE.Color();
  function quad(kind, a, b, c, d, color) {
    const B = bat(kind, a[0], a[2]); tmpC.set(color);
    B.pos.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (let k = 0; k < 6; k++) B.col.push(tmpC.r, tmpC.g, tmpC.b);
  }
  function boxQ(kind, cx, cy, cz, w, h, d, ry, color) {       // a box (w across x, h up, d along z) turned ry
    const c = Math.cos(ry), s = Math.sin(ry);
    const P3 = (x, y, z) => [cx + x * c + z * s, cy + y, cz - x * s + z * c];
    const X = w / 2, Y = h / 2, Z = d / 2;
    const v = [P3(-X, -Y, -Z), P3(X, -Y, -Z), P3(X, Y, -Z), P3(-X, Y, -Z), P3(-X, -Y, Z), P3(X, -Y, Z), P3(X, Y, Z), P3(-X, Y, Z)];
    [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [3, 2, 6, 7], [4, 5, 1, 0]].forEach(([a, b, e, f]) => quad(kind, v[a], v[b], v[e], v[f], color));
  }
  // where a road edge point is covered by another road (to leave gaps in walls and lines)
  function covered(x, z, y, self, selfS) {
    const l = roadsAt(x, z);
    let same = false, below = false;
    for (const c of l) {
      if (c.road === self && (self !== FROAD || Math.abs(dS(c.s, selfS)) < 40)) continue;
      if (self !== FROAD && c.road === self && Math.abs(c.s - selfS) < 40) continue;
      if (Math.abs(c.y - y) < 1.3) same = true; else if (c.y < y - 2) below = true;
    }
    return { same, below };
  }
  // the asphalt
  function buildRibbon(road, sides, hAt) {     // sides(i) -> [left, right] offsets
    const p = road.path, n = p.pts.length, last = p.closed ? n : n - 1;
    for (let i = 0; i < last; i++) {
      const j = (i + 1) % n, A = p.pts[i], Bp = p.pts[j];
      const fa = [p.fx[Math.min(i, p.m - 1)], p.fz[Math.min(i, p.m - 1)]], fb = [p.fx[Math.min(j, p.m - 1)], p.fz[Math.min(j, p.m - 1)]];
      const [la, ra] = sides(i), [lb, rb] = sides(j), ya = hAt(i) + 0.005, yb = hAt(j) + 0.005;
      quad('road', [A[0] - fa[1] * la, ya, A[1] + fa[0] * la], [A[0] - fa[1] * ra, ya, A[1] + fa[0] * ra], [Bp[0] - fb[1] * rb, yb, Bp[1] + fb[0] * rb], [Bp[0] - fb[1] * lb, yb, Bp[1] + fb[0] * lb], COL.road);
    }
  }
  const FH = (i) => fY(1, F.cum[i]);
  buildRibbon(FROAD, (i) => [-eR(-1, toD1(-1, F.cum[i])), eR(1, F.cum[i])], FH);
  for (const r of RAMPS) buildRibbon(r, () => [r.eL, r.eR], (i) => r.h[i]);
  // ground
  { const g = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4500), new THREE.MeshLambertMaterial({ color: COL.grass })); g.rotation.x = -Math.PI / 2; g.position.set(0, -0.03, -7250); root.add(g); }

  // painted lines along a road: offset(i) at each point, dashed or solid, skipped where another road's lanes cover them
  function paintLine(road, offAt, hAt, color, dash, i0 = 0, i1 = null, w = 0.15, skip = null) {
    const p = road.path, n = p.pts.length; i1 = i1 === null ? (p.closed ? n : n - 1) : i1;
    let run = 0;
    for (let i = i0; i < i1; i++) {
      const j = (i + 1) % n, s = p.cum[i];
      const oa = offAt(i), ob = offAt(j);
      if (oa === null || ob === null) { run = 0; continue; }
      if (dash) { const ph = ((s % 12) + 12) % 12; if (ph >= 3) continue; }
      const A = p.pts[i], Bp = p.pts[j], fa = [p.fx[Math.min(i, p.m - 1)], p.fz[Math.min(i, p.m - 1)]];
      const ax = A[0] - fa[1] * oa, az = A[1] + fa[0] * oa, bx = Bp[0] - fa[1] * ob, bz = Bp[1] + fa[0] * ob;
      if (skip && skip(ax, az, hAt(i), s)) continue;
      const nx = -fa[1] * w / 2, nz = fa[0] * w / 2, ya = hAt(i) + 0.03, yb = hAt(j) + 0.03;
      quad('paint', [ax - nx, ya, az - nz], [ax + nx, ya, az + nz], [bx + nx, yb, bz + nz], [bx - nx, yb, bz - nz], color);
      run++;
    }
  }
  // freeway lines (both sides): yellow left edge, dashed lanes, wide-dashed beside an extra lane, white right edge
  for (const dir of [1, -1]) {
    const sg = dir;          // D1 offset sign
    const sdAt = (i) => toD1(dir, F.cum[i]);
    const notInRamp = (x, z, y) => roadsAt(x, z, y, 1.3).some(c => c.road !== FROAD && Math.abs(c.d) < RHALF - 0.25);
    paintLine(FROAD, () => sg * (MED - 0.12), FH, COL.yellow, false);
    for (const k of [1, 2]) paintLine(FROAD, () => sg * (MED + LW * k), FH, COL.white, true);
    paintLine(FROAD, (i) => (w4(dir, sdAt(i)) > 0.4 ? sg * (MED + 3 * LW) : null), FH, COL.white, true);
    // line between the through lanes and an extra lane (wider dashes), and the right edge
    paintLine(FROAD, (i) => (wx(dir, sdAt(i)) > 0.5 ? sg * eT(dir, sdAt(i)) : null), FH, COL.white, false, 0, null, 0.22, (x, z, y, s) => (Math.floor(s / 3) % 2 === 1));
    paintLine(FROAD, (i) => sg * (eT(dir, sdAt(i)) + wx(dir, sdAt(i))), FH, COL.white, false, 0, null, 0.15, notInRamp);
  }
  // ramp edge lines (only where they are not inside the freeway lanes)
  for (const r of RAMPS) {
    const inF = (x, z, y) => roadsAt(x, z, y, 1.3).some(c => c.road === FROAD && c.dd < eT(c.dir, c.sd) + wx(c.dir, c.sd) - 0.2 && c.dd > BAR);
    paintLine(r, () => -RHALF, (i) => r.h[i], COL.yellow, false, 0, null, 0.15, inF);
    paintLine(r, () => RHALF, (i) => r.h[i], COL.white, false, 0, null, 0.15, inF);
  }
  // gore chevrons
  for (const g of GORES) {
    const r = g.r, rows = g.rows.filter(q => q.gap > 0.5);
    for (let k = 0; k < rows.length; k += 3) {
      const q = rows[k], q2 = rows[Math.min(rows.length - 1, k + 1)];
      const a = fPt(g.dir, q.s, q.eT + 0.1), b = fPt(g.dir, q2.s, q2.off - 0.1), y = fY(g.dir, q.s) + 0.03;
      const nx = (b.x - a.x), nz = (b.z - a.z), l = Math.hypot(nx, nz) || 1, wx2 = -nz / l * 0.22, wz2 = nx / l * 0.22;
      quad('paint', [a.x - wx2, y, a.z - wz2], [a.x + wx2, y, a.z + wz2], [b.x + wx2, y, b.z + wz2], [b.x - wx2, y, b.z - wz2], COL.white);
    }
  }
  // walls under raised road, parapets on raised edges, the median barrier
  function edgeWalls(road, offAt, hAt, step = 2) {
    const p = road.path, n = p.pts.length, last = p.closed ? n : n - 1;
    let prev = null;
    for (let i = 0; i <= last; i += step) {
      const ii = i % n, o = offAt(ii), y = hAt(ii);
      if (y < 0.25 || o === null) { prev = null; continue; }
      const A = p.pts[ii], f = [p.fx[Math.min(ii, p.m - 1)], p.fz[Math.min(ii, p.m - 1)]], sgn = Math.sign(o);
      const x = A[0] - f[1] * o, z = A[1] + f[0] * o;
      const cv = covered(x - f[1] * sgn * 0.3, z + f[0] * sgn * 0.3, y, road, p.cum[ii]);
      const cur = { x, z, y, cv, ox: -f[1] * sgn, oz: f[0] * sgn };
      if (prev && !prev.cv.same && !cur.cv.same) {
        if (!prev.cv.below && !cur.cv.below) quad('conc', [prev.x, -0.05, prev.z], [cur.x, -0.05, cur.z], [cur.x, cur.y - 0.02, cur.z], [prev.x, prev.y - 0.02, prev.z], COL.concD);
        else quad('conc', [prev.x, prev.y - 1.3, prev.z], [cur.x, cur.y - 1.3, cur.z], [cur.x, cur.y, cur.z], [prev.x, prev.y, prev.z], COL.concD);
        if (prev.y > 1.0) {
          const t = 0.35, H = 0.85;
          const pa = [prev.x + prev.ox * t, prev.z + prev.oz * t], ca = [cur.x + cur.ox * t, cur.z + cur.oz * t];
          quad('conc', [prev.x, prev.y, prev.z], [cur.x, cur.y, cur.z], [cur.x, cur.y + H, cur.z], [prev.x, prev.y + H, prev.z], COL.conc);
          quad('conc', [prev.x, prev.y + H, prev.z], [cur.x, cur.y + H, cur.z], [ca[0], cur.y + H, ca[1]], [pa[0], prev.y + H, pa[1]], COL.conc);
          quad('conc', [pa[0], prev.y - 0.02, pa[1]], [ca[0], cur.y - 0.02, ca[1]], [ca[0], cur.y + H, ca[1]], [pa[0], prev.y + H, pa[1]], COL.conc);
        }
      }
      prev = cur;
    }
  }
  edgeWalls(FROAD, (i) => eR(1, F.cum[i]), FH);
  edgeWalls(FROAD, (i) => -eR(-1, toD1(-1, F.cum[i])), FH);
  for (const r of RAMPS) { edgeWalls(r, () => r.eL, (i) => r.h[i], 1); edgeWalls(r, () => r.eR, (i) => r.h[i], 1); }
  // the bridge over B: deck underside, abutments along B, a pier in B's median
  {
    const y = HB, z0 = CZ - 24, z1 = CZ + 24;
    quad('conc', [CX - 22, y - 1.3, z0], [CX + 22, y - 1.3, z0], [CX + 22, y - 1.3, z1], [CX - 22, y - 1.3, z1], COL.concD);
    for (const sx of [-1, 1]) boxQ('conc', CX + sx * (eT(1, sBc) + LW + SH + 0.6), (y - 1.3) / 2, CZ, 1.0, y - 1.3, 48, 0, COL.conc);
    for (const z of [-14, 0, 14]) boxQ('conc', CX, (y - 1.3) / 2, CZ + z, 0.6, y - 1.3, 1.2, 0, COL.concD);
  }
  // median barrier
  for (let i = 0; i < F.pts.length; i += 2) {
    const j = (i + 2) % F.pts.length, a = F.pts[i], b = F.pts[j], ya = FH(i), yb = FH(j), H = 0.85, w = BAR * 0.8;
    const f = [F.fx[i], F.fz[i]], nx = -f[1] * w, nz = f[0] * w;
    quad('conc', [a[0] - nx, ya, a[1] - nz], [b[0] - nx, yb, b[1] - nz], [b[0] - nx * 0.4, yb + H, b[1] - nz * 0.4], [a[0] - nx * 0.4, ya + H, a[1] - nz * 0.4], COL.conc);
    quad('conc', [a[0] + nx, ya, a[1] + nz], [b[0] + nx, yb, b[1] + nz], [b[0] + nx * 0.4, yb + H, b[1] + nz * 0.4], [a[0] + nx * 0.4, ya + H, a[1] + nz * 0.4], COL.conc);
    quad('conc', [a[0] - nx * 0.4, ya + H, a[1] - nz * 0.4], [b[0] - nx * 0.4, yb + H, b[1] - nz * 0.4], [b[0] + nx * 0.4, yb + H, b[1] + nz * 0.4], [a[0] + nx * 0.4, ya + H, a[1] + nz * 0.4], COL.conc);
  }

  // ---------- signs ----------
  const tex = (w, h, draw) => api.canvasTex(w, h, draw);
  const signMats = [];
  function sMat(t) { const m = new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, transparent: true }); signMats.push(m); return m; }
  function arrowDraw(g, x, y, s, ang, col) {     // ang: 0 = up, pi/4 = up-right, pi = down
    g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = col;
    g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.6, -s * 0.2); g.lineTo(s * 0.2, -s * 0.2); g.lineTo(s * 0.2, s); g.lineTo(-s * 0.2, s); g.lineTo(-s * 0.2, -s * 0.2); g.lineTo(-s * 0.6, -s * 0.2); g.closePath(); g.fill(); g.restore();
  }
  // a green guide panel: exit tab, freeway name, direction, arrow(s), optional EXIT ONLY strip
  function guideMat(o) { return (w, h) => guideMatWH(Object.assign({ w, h }, o)); }   // made when its size is known
  function guideMatWH(o) {
    const W = 512, H = Math.max(64, Math.round(512 * o.h / o.w));
    return sMat(tex(W, H, (g) => {
      g.fillStyle = '#0b6b3a'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(8, 8, W - 16, H - 16);
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
      const only = o.only ? Math.round(H * 0.2) : 0;
      let y = 18;
      if (o.exit) { g.font = 'bold ' + Math.round(H * 0.13) + 'px Arial'; g.fillText('EXIT ' + o.exit, W / 2, y + H * 0.08); y += H * 0.19; }
      if (o.title) { g.font = 'bold ' + Math.round(H * (o.exit ? 0.17 : 0.2)) + 'px Arial'; g.fillText(o.title, W / 2, y + H * 0.1); y += H * 0.22; }
      if (o.sub) { g.font = 'bold ' + Math.round(H * 0.14) + 'px Arial'; g.fillText(o.sub, W / 2, y + H * 0.07); y += H * 0.17; }
      if (o.arrows) { const n = o.arrows.length, s = Math.min(H * 0.11, (W - 40) / n * 0.3), ay = H - only - s * 1.3 - 10;
        o.arrows.forEach((a, k) => arrowDraw(g, W * (k + 0.5) / n, ay, s, a, '#fff')); }
      if (o.only) { g.fillStyle = '#f5c400'; g.fillRect(14, H - only - 12, W - 28, only); g.fillStyle = '#111'; g.font = 'bold ' + Math.round(only * 0.7) + 'px Arial'; g.fillText('EXIT ONLY', W / 2, H - only / 2 - 12); }
    }));
  }
  function yellowDiamond(draw) {
    return sMat(tex(256, 256, (g, w) => {
      g.fillStyle = '#111'; g.beginPath(); g.moveTo(w / 2, 2); g.lineTo(w - 2, w / 2); g.lineTo(w / 2, w - 2); g.lineTo(2, w / 2); g.closePath(); g.fill();
      g.fillStyle = '#f5c400'; g.beginPath(); g.moveTo(w / 2, 12); g.lineTo(w - 12, w / 2); g.lineTo(w / 2, w - 12); g.lineTo(12, w / 2); g.closePath(); g.fill();
      g.strokeStyle = '#111'; g.fillStyle = '#111'; draw(g, w);
    }));
  }
  const plateMat = (txt, bg = '#f5c400', fg = '#111', w = 256, h = 110) => sMat(tex(w, h, (g) => {
    g.fillStyle = '#111'; g.fillRect(0, 0, w, h); g.fillStyle = bg; g.fillRect(5, 5, w - 10, h - 10);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const lines = txt.split('\n'); g.font = 'bold ' + Math.round((h - 20) / lines.length * 0.72) + 'px Arial';
    lines.forEach((t, k) => g.fillText(t, w / 2, 10 + (h - 20) * (k + 0.5) / lines.length));
  }));
  const SIGNS = {
    loop: yellowDiamond((g, w) => { g.lineWidth = 16; g.beginPath(); g.arc(w / 2, w / 2 + 6, 46, Math.PI * 0.5, Math.PI * 2.0); g.stroke(); arrowDraw(g, w / 2 + 46, w / 2 - 22, 22, 0, '#111');
      g.fillRect(w / 2 - 8, w / 2 + 50, 16, 40); }),
    curve: yellowDiamond((g, w) => { g.lineWidth = 16; g.beginPath(); g.moveTo(w / 2 - 20, w - 50); g.quadraticCurveTo(w / 2 - 20, w / 2 - 20, w / 2 + 30, w / 2 - 30); g.stroke(); arrowDraw(g, w / 2 + 40, w / 2 - 34, 24, Math.PI / 2, '#111'); }),
    merge: yellowDiamond((g, w) => { g.lineWidth = 16; g.beginPath(); g.moveTo(w / 2 - 6, w - 46); g.lineTo(w / 2 - 6, 70); g.stroke(); arrowDraw(g, w / 2 - 6, 64, 24, 0, '#111');
      g.beginPath(); g.moveTo(w / 2 + 44, w - 52); g.quadraticCurveTo(w / 2 + 40, w / 2, w / 2 - 2, w / 2 - 30); g.stroke(); }),
    laneEnds: yellowDiamond((g, w) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 34px Arial'; g.fillText('RIGHT', w / 2, w / 2 - 32); g.fillText('LANE', w / 2, w / 2 + 4); g.fillText('ENDS', w / 2, w / 2 + 40); }),
    yield: sMat(tex(256, 230, (g, w) => { g.fillStyle = '#c4161c'; g.beginPath(); g.moveTo(4, 4); g.lineTo(w - 4, 4); g.lineTo(w / 2, 226); g.closePath(); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(40, 26); g.lineTo(w - 40, 26); g.lineTo(w / 2, 166); g.closePath(); g.fill(); })),
    max100: sMat(tex(200, 256, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12);
      g.fillStyle = '#111'; g.textAlign = 'center'; g.font = 'bold 32px Arial'; g.fillText('MAXIMUM', w / 2, 56); g.font = 'bold 96px Arial'; g.fillText('100', w / 2, 160); g.font = 'bold 32px Arial'; g.fillText('km/h', w / 2, 210); })),
    adv40: plateMat('40 km/h'), adv60: plateMat('60 km/h'),
    weaveYield: plateMat('YIELD TO\nEXITING TRAFFIC', '#fff', '#111', 256, 128),
    exitGore: sMat(tex(256, 170, (g, w, h) => { g.fillStyle = '#0b6b3a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12);
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 54px Arial'; g.fillText('EXIT', w / 2, 52); arrowDraw(g, w / 2, 118, 36, Math.PI / 4, '#fff'); })),
  };
  const signRoot = new THREE.Group(); root.add(signRoot);
  function panel(mat, w, h, x, y, z, ry) { if (typeof mat === 'function') mat = mat(w, h); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; signRoot.add(m); return m; }
  // a post sign beside the road: dir/s on the freeway (or a ramp pose), off = metres right of travel
  function postSign(pose, mat, w, h, plate = null, ph = 0, y = 2.4) {
    const ry = Math.atan2(-pose.fx, -pose.fz), x = pose.x, z = pose.z, y0 = pose.y || 0;
    boxQ('conc', x, y0 + (y + h / 2) / 2, z, 0.1, y + h / 2, 0.1, 0, COL.steel);
    panel(mat, w, h, x - pose.fx * 0.06, y0 + y + (plate ? ph / 2 : 0), z - pose.fz * 0.06, ry);
    if (plate) panel(plate, w * 0.9, ph, x - pose.fx * 0.06, y0 + y - h / 2 - 0.05, z - pose.fz * 0.06, ry);
  }
  const fPose = (dir, s, d) => Object.assign(fPt(dir, s, d), { y: fY(dir, s) });
  // an overhead gantry across one side of the freeway, with panels {mat, w, h, d: centre offset}
  function gantry(dir, s, panels) {
    const a = fPose(dir, s, 0), ry = Math.atan2(-a.fx, -a.fz), rx = -a.fz, rz = a.fx;
    const d0 = 0.9, d1 = eR(dir, s) + 1.0, top = a.y + 7.2;
    for (const d of [d0, d1]) boxQ('conc', a.x + rx * d, a.y + 3.6, a.z + rz * d, 0.45, 7.2, 0.45, ry, COL.steel);
    const mid = (d0 + d1) / 2;
    boxQ('conc', a.x + rx * mid, top, a.z + rz * mid, d1 - d0 + 0.6, 0.5, 0.5, ry + Math.PI / 2, COL.steel);
    boxQ('conc', a.x + rx * mid, top - 1.0, a.z + rz * mid, d1 - d0 + 0.6, 0.25, 0.25, ry + Math.PI / 2, COL.steel);
    for (const p of panels) panel(p.mat, p.w, p.h, a.x + rx * p.d - a.fx * 0.35, top - 0.4 - p.h / 2 + 0.9, a.z + rz * p.d - a.fz * 0.35, ry);
  }
  const DOWN = Math.PI;
  for (const X of Object.values(AP)) {
    const Z = AP[RIGHT_OF[X.id]], Y = AP[LEFT_OF[X.id]], O = RAMP['O' + X.id], LP = RAMP['L' + X.id];
    const n = X.n, wThru = n * LW;
    // advance gantry (in the lobe): both exits
    gantry(X.dir, X.sc - 950, [{ mat: guideMat({ title: 'Freeway ' + Z.fw, sub: Z.card + ' ' + X.num + 'A · ' + Y.card + ' ' + X.num + 'B', arrows: [0] }), w: 9, h: 4.2, d: laneC(n - 1) + LW / 2 }]);
    // at the start of the decel lane: through lanes + EXIT 12A
    const sT0 = O.from.s;
    gantry(X.dir, sT0 - 60, [
      { mat: guideMat({ title: apName(X).replace('Freeway ', ''), arrows: Array(n - 1).fill(DOWN) }), w: (n - 1) * LW - 0.6, h: 3.4, d: MED + (n - 1) * LW / 2 },
      { mat: guideMat({ exit: X.num + 'A', title: Z.fw + ' ' + Z.card, arrows: [Math.PI * 0.75] }), w: 5.6, h: 4.2, d: laneC(n) + 1.5 }]);
    postSign(fPose(X.dir, O.from.s + O.sDepart + 8, eT(X.dir, O.from.s + O.sDepart + 8) + 2.4), SIGNS.exitGore, 1.8, 1.2, null, 0, 1.6);
    postSign(Object.assign(rampPose(O, O.sDepart + 30, RAMP_ER + 0.6)), SIGNS.curve, 1.3, 1.3, SIGNS.adv60, 0.55);
    // weave: advance and at the weave start (EXIT ONLY over the aux lane)
    gantry(X.dir, X.sc - X.w - 170, [{ mat: guideMat({ exit: X.num + 'B', title: Y.fw + ' ' + Y.card, sub: 'LOOP · 40 km/h', arrows: [Math.PI * 0.75] }), w: 6.0, h: 4.4, d: laneC(n) + 0.5 }]);
    gantry(X.dir, X.sc - X.w + 6, [
      { mat: guideMat({ title: apName(X).replace('Freeway ', ''), arrows: Array(n).fill(DOWN) }), w: wThru - 0.6, h: 3.4, d: MED + wThru / 2 },
      { mat: guideMat({ exit: X.num + 'B', title: Y.fw + ' ' + Y.card, arrows: [DOWN], only: true }), w: 3.6, h: 4.6, d: oX(X) }]);
    postSign(rampPose(LP, 14, RAMP_ER + 0.6), SIGNS.loop, 1.3, 1.3, SIGNS.adv40, 0.55);
    postSign(rampPose(LP, LP.len * 0.55, RAMP_EL - 0.8), SIGNS.loop, 1.0, 1.0, SIGNS.adv40, 0.45);
    // max 100 after the interchange
    postSign(fPose(X.dir, X.sc + 520, eR(X.dir, X.sc + 520) + 1.2), SIGNS.max100, 1.0, 1.3);
  }
  // loop ends: YIELD to exiting traffic; outer ramp accel lanes: MERGE
  for (const r of RAMPS) {
    if (r.kind === 'loop') { const p = rampPose(r, r.len - 40, RAMP_ER + 0.7); postSign(p, SIGNS.yield, 1.1, 1.0, SIGNS.weaveYield, 0.7); }
    if (r.kind === 'outer' || r.kind === 'start') { const s = r.to.s + 30; postSign(fPose(r.to.dir, s, eR(r.to.dir, s) + 1.2), SIGNS.merge, 1.3, 1.3); }
    if (r.kind === 'outer') { const p = rampPose(r, r.sDepart + 140, RAMP_EL - 0.8); postSign(p, guideMat({ title: apName(r.B).replace('Freeway ', ''), arrows: [0] }), 2.6, 1.6, null, 0, 2.6); }
  }
  postSign(rampPose(START, 30, RAMP_ER + 0.8), guideMat({ title: 'A EAST', sub: 'Freeway', arrows: [0] }), 2.8, 2.0, null, 0, 2.8);
  postSign(fPose(1, sMidSE - 320, eR(1, sMidSE - 320) + 1.2), SIGNS.laneEnds, 1.3, 1.3);
  postSign(fPose(-1, toD1(-1, sMidNW + 120) - 320, eR(-1, toD1(-1, sMidNW + 120) - 320) + 1.2), SIGNS.laneEnds, 1.3, 1.3);
  for (const s of [sMidSE + 400, sMidNW - 700]) for (const dir of [1, -1]) { const sd = toD1(dir, s); postSign(fPose(dir, sd, eR(dir, sd) + 1.2), SIGNS.max100, 1.0, 1.3); }

  // trees (two instanced meshes) away from the roads
  {
    const pts = [];
    for (let k = 0; k < 2600 && pts.length < 420; k++) {
      const x = rnd(-1700, 1700), z = CZ + rnd(-1700, 1700);
      if (Math.abs(x) > 1750 || z < -9450 || z > -5050) continue;
      let ok = true;
      for (const [ox, oz] of [[0, 0], [14, 0], [-14, 0], [0, 14], [0, -14]]) if (locateAll(x + ox, z + oz).length) { ok = false; break; }
      if (ok) pts.push([x, z, rnd(0.8, 1.5)]);
    }
    const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.25, 0.35, 3, 6), new THREE.MeshLambertMaterial({ color: 0x6b4a2e }), pts.length);
    const crown = new THREE.InstancedMesh(new THREE.ConeGeometry(2.6, 7, 7), new THREE.MeshLambertMaterial({ color: 0x3f6f35 }), pts.length);
    const m = new THREE.Matrix4();
    pts.forEach(([x, z, s], k) => { m.makeScale(s, s, s).setPosition(x, 1.5 * s, z); trunk.setMatrixAt(k, m); m.makeScale(s, s, s).setPosition(x, 6 * s, z); crown.setMatrixAt(k, m); });
    root.add(trunk, crown);
  }
  // merge the batches into meshes
  for (const b of BATCH.values()) {
    if (!b.pos.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.col, 3));
    g.computeVertexNormals(); g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, MATS[b.kind]); mesh.matrixAutoUpdate = false; root.add(mesh);
  }
  BATCH.clear();

  // ---------- state ----------
  const CL = { moveAps: [], active: false, AIS: [], F, RAMPS, RAMP, AP, GORES, XL, L, route: [], k: 0, wrong: 0, hintsOverride: null, noTraffic: false, log: [] };
  let SN = {}, SAFE = [], dyn = [];
  function addDyn(o) { dyn.push(o); return o; }
  function clearDyn() { for (const o of dyn) { if (o.parent) o.parent.remove(o); api.removeMesh(o); } dyn = []; }
  const level = () => String((window.RR_LEVEL && window.RR_LEVEL.level) || 'learner').toLowerCase();

  // height for rrY(): the road under (x, z), the one the student is on when two overlap (the bridge)
  CL.y = (x, z) => {
    const l = locateAll(x, z).map(detail);
    if (!l.length) return SN.y || 0;
    const inn = l.filter(c => c.in), use = inn.length ? inn : l;
    if (use.length === 1) return use[0].y;
    let best = use[0], bd = 1e9;
    for (const c of use) { const d = Math.abs(c.y - (SN.y ?? c.y)) + (c.road === SN.road ? 0 : 0.5); if (d < bd) { bd = d; best = c; } }
    return best.y;
  };
  INST = CL;

  // ---------- AI cars ----------
  const PCOLS = [0xecf0f1, 0xc0c4c8, 0x2c2f33, 0x7f8c8d, 0xc0392b, 0x2e86de, 0x1f3a5f, 0x27ae60, 0x34495e, 0xd9c9a3, 0x8e44ad, 0x5d4037, 0xf1c40f, 0xb03a2e];
  const AI_HL = 2.25, AI_HW = 0.9;
  function setLights(c) {
    const ud = c.mesh.userData; if (!ud.tails) return;
    const blink = Math.floor(api.now * 2.5) % 2 === 0;
    for (const m of ud.tails) m.material = c.braking ? api.MAT.tailOn : api.MAT.tail;
    for (const m of ud.sigL) m.material = c.sig < 0 && blink ? api.MAT.amberOn : api.MAT.amberOff;
    for (const m of ud.sigR) m.material = c.sig > 0 && blink ? api.MAT.amberOn : api.MAT.amberOff;
  }
  function aiCap() { return { learner: 13, standard: 17, roadtest: 20 }[level()] || 16; }
  function farFromPlayer(x, z, R = 230) { return Math.hypot(x - P.x, z - P.z) >= R; }
  // c: {road: FROAD | ramp, dir, s, d, lane, v, v0, plan: [ramp ids], role}
  function spawnF(dir, s, lane, v, o = {}) {
    s = wrapS(s);
    const n = nThru(dir, s), xl = xlAt(dir, s);
    if (lane > n && !(xl && wx(dir, s) >= LW - 0.1)) return null;
    const d = lane > n ? MED + LW * (n + 0.5) : laneC(lane), p = fPt(dir, s, d);
    if (!o.force && !farFromPlayer(p.x, p.z)) return null;
    for (const c of CL.AIS) if (c.road === FROAD && c.dir === dir && Math.abs(dS(c.s, s)) < 30 && Math.abs(c.d - d) < 2.5) return null;
    const c = { id: Math.random(), road: FROAD, dir, s, d, lane, v, v0: o.v0 || v, plan: o.plan || null, role: o.role || 'thru', mesh: addDyn(api.carMesh(pick(PCOLS))), sig: 0, braking: false, lc: null, x: p.x, z: p.z, y: 0, h: 0, born: api.now, tag: o.tag || '', decided: {} };
    CL.AIS.push(c); poseAI(c); return c;
  }
  function spawnRamp(r, s, v, o = {}) {
    const p = rampPose(r, s);
    if (!o.force && !farFromPlayer(p.x, p.z)) return null;
    for (const c of CL.AIS) if (c.road === r && Math.abs(c.s - s) < 25) return null;
    const c = { id: Math.random(), road: r, dir: 0, s, d: 0, lane: 0, v, v0: o.v0 || 27, plan: null, role: o.role || 'enter', mesh: addDyn(api.carMesh(pick(PCOLS))), sig: 0, braking: false, lc: null, x: p.x, z: p.z, y: 0, h: 0, born: api.now, tag: o.tag || '', decided: {} };
    CL.AIS.push(c); poseAI(c); return c;
  }
  function removeAI(c) { c.gone = true; if (c.mesh.parent) c.mesh.parent.remove(c.mesh); api.removeMesh(c.mesh); dyn = dyn.filter(o => o !== c.mesh); }
  function poseAI(c) {
    let p, y, f;
    if (c.road === FROAD) {
      p = fPt(c.dir, c.s, c.d); y = fY(c.dir, c.s);
      const yaw = c.lc ? Math.atan2(c.lc.rate || 0, Math.max(5, c.v)) : 0;
      const h0 = Math.atan2(p.fx, p.fz); c.h = h0 - yaw;       // + rate = moving right; right turn = h decreasing
      const y2 = fY(c.dir, c.s + 2); c.pitch = -Math.atan((y2 - y) / 2);
    } else {
      p = rampPose(c.road, c.s, c.d); y = p.y; c.h = Math.atan2(p.fx, p.fz);
      const y2 = rampPose(c.road, Math.min(c.road.len, c.s + 2)).y; c.pitch = -Math.atan((y2 - y) / 2);
    }
    c.x = p.x; c.z = p.z; c.y = y; f = null;
    c.mesh.position.set(c.x, c.y, c.z); c.mesh.rotation.order = 'YXZ'; c.mesh.rotation.set(c.pitch || 0, c.h, 0);
    const dist = Math.hypot(c.x - P.x, c.z - P.z); c.mesh.visible = dist < 215; c.dist = dist;
    setLights(c);
  }
  // where each car (and the student) is on the freeway (F presence) and on a ramp
  function presence(c) {
    if (c.road === FROAD) return { f: { dir: c.dir, s: c.s, d: c.d }, r: null };
    const m = rampFmap(c.road, c.s);
    return { f: m ? { dir: m.dir, s: m.s, d: m.d } : null, r: { road: c.road, s: c.s } };
  }
  function playerActor() {
    if (!SN.road) return null;
    const me = { me: true, v: Math.max(0, P.v), hl: api.carHalf, sig: P.signal, x: P.x, z: P.z };
    if (SN.road === FROAD) me.pr = { f: { dir: SN.dir, s: SN.s, d: SN.d }, r: null };
    else { const m = rampFmap(SN.road, SN.s); me.pr = { f: m ? { dir: m.dir, s: m.s, d: m.d + (SN.d || 0) } : null, r: { road: SN.road, s: SN.s } }; }
    return me;
  }
  // the closest thing ahead of actor a in its lane: {gap (bumper to bumper), v, who}
  function leaderOf(a, actors, dOverride = null) {
    let best = null;
    const af = a.pr.f, ar = a.pr.r, myD = dOverride ?? (af ? af.d : 0);
    for (const b of actors) {
      if (b === a) continue;
      let ds = null;
      if (af && b.pr.f && b.pr.f.dir === af.dir) {
        const bd = b.pr.f.d, bt = b.lc ? b.lc.to : bd;
        if (Math.abs(bd - myD) < 2.4 || (Math.abs(bt - myD) < 1.0 && Math.abs(bd - myD) < 3.9)) { const x = dS(b.pr.f.s, af.s); if (x > 0 && x < 170) ds = x; }
      }
      if (ds === null && ar && b.pr.r && b.pr.r.road === ar.road && dOverride === null) { const x = b.pr.r.s - ar.s; if (x > 0 && x < 170) ds = x; }
      if (ds === null) continue;
      const gap = ds - (a.hl || AI_HL) - (b.hl || AI_HL);
      if (!best || gap < best.gap) best = { gap, v: b.v, who: b };
    }
    return best;
  }
  function follower(dir, s, d, actors, except) {     // the closest thing behind a spot in lane d
    let best = null;
    for (const b of actors) {
      if (b === except || !b.pr.f || b.pr.f.dir !== dir) continue;
      const bd = b.pr.f.d, bt = b.lc ? b.lc.to : bd;
      if (Math.abs(bd - d) > 2.4 && Math.abs(bt - d) > 1.0) continue;
      const x = dS(s, b.pr.f.s); if (x <= 0 || x > 170) continue;
      if (!best || x < best.ds) best = { ds: x, v: b.v, who: b };
    }
    return best;
  }
  function idm(v, v0, lead) {
    const aMax = 1.6, b = 2.6, T = 1.3, s0 = 3.5;
    let acc = aMax * (1 - Math.pow(Math.max(0, v) / Math.max(1, v0), 4));
    if (lead) { const dv = v - lead.v, ss = s0 + Math.max(0, v * T + v * dv / (2 * Math.sqrt(aMax * b))); acc -= aMax * Math.pow(ss / Math.max(0.5, lead.gap), 2); }
    return clamp(acc, -8, aMax);
  }
  // speed an AI wants right now (slows ahead of a ramp curve)
  function wantV(c) {
    let v0 = c.v0;
    const advV = (r) => (r.kind === 'loop' ? rnd(0, 0) + 11.2 : r.kind === 'outer' ? 17.5 : 27);
    if (c.road !== FROAD) {
      const r = c.road, vC = c.loopV || advV(r);
      if (c.s < r.sCurveEnd) {
        if (c.s >= r.sCurve) v0 = Math.min(v0, vC); else v0 = Math.min(v0, Math.sqrt(vC * vC + 2 * 1.8 * (r.sCurve - c.s)));
      }
      if (r.kind === 'loop' && c.s > r.len - 40) v0 = Math.max(v0, 14);
    } else if (c.plan && c.plan.length) {
      const r = RAMP[c.plan[0]];
      if (r && r.from.dir === c.dir) { const dist = dS(r.from.s, c.s) + r.sCurve; if (dist > -5 && dist < 900) v0 = Math.min(v0, Math.sqrt(Math.pow(advV(r), 2) + 2 * 1.8 * Math.max(0, dist))); }
    }
    return v0;
  }
  function startLC(c, toD, dur = 3.2) { c.lc = { from: c.d, to: toD, t: -1.3, T: dur, rate: 0 }; c.sig = toD > c.d ? 1 : -1; }
  // can car c move into the lane at offset toD? relax: how much less room it needs behind
  function gapOK(c, toD, actors, relax = 1) {
    const me = { pr: { f: { dir: c.dir, s: c.s, d: toD }, r: null }, hl: AI_HL, v: c.v };
    const lead = leaderOf(me, actors.filter(b => b.ai !== c), toD);
    if (lead && lead.gap < Math.max(8, c.v * 0.7 + (c.v - lead.v) * 1.5)) return false;
    const fol = follower(c.dir, c.s, toD, actors, c.actor);
    if (fol) {
      const gap = fol.ds - 2 * AI_HL, need = (Math.max(6, fol.v * 1.0) + Math.max(0, fol.v - c.v) * 2.0) * relax;
      if (gap < need) return false;
      if (fol.who.me && relax < 1 && gap < Math.max(5, fol.v * 0.45)) return false;
    }
    return true;
  }
  function weaveOf(dir, s) { for (const e of XL[dir]) if (e.kind === 'aux' && dS(s, e.s0) >= 0 && dS(s, e.s1) <= 0) return e; return null; }
  function stepAI(dt) {
    const me = playerActor();
    const actors = CL.AIS.map(c => { const a = { ai: c, v: c.v, hl: AI_HL, sig: c.sig, lc: c.lc, pr: presence(c) }; c.actor = a; return a; });
    if (me) actors.push(me);
    for (const c of CL.AIS) {
      if (c.gone) continue;
      const a = c.actor;
      // ---- decisions on the freeway ----
      if (c.road === FROAD) {
        const n = nThru(c.dir, c.s), ex = wx(c.dir, c.s), xl = xlAt(c.dir, c.s), lane = c.d > eT(c.dir, c.s) - 0.2 ? n + 1 : clamp(Math.round((c.d - MED) / LW + 0.5), 1, n);
        c.lane = lane;
        // plan an exit as it nears each approach
        for (const X of Object.values(AP)) {
          if (X.dir !== c.dir) continue;
          const ahead = dS(X.sc, c.s);
          if (ahead > 300 && ahead < 800 && !c.decided[X.id]) {
            c.decided[X.id] = true;
            if (!c.plan) { const r = Math.random(); c.plan = r < 0.13 ? ['O' + X.id] : r < 0.26 ? ['L' + X.id] : []; }
          }
        }
        const goal = c.plan && c.plan.length ? RAMP[c.plan[0]] : null;
        if (!c.lc) {
          let want = null, relax = 1;
          if (goal && goal.from.dir === c.dir) {
            const dist = dS(goal.from.s, c.s);
            if (goal.kind === 'outer') { if (dist < 700 && lane < n) want = laneC(lane + 1); if (dist < -2) c.plan.shift(); }
            else if (goal.kind === 'loop') {
              const w = weaveOf(c.dir, c.s);
              if (lane < n && dist < 650) want = laneC(lane + 1);
              else if (lane === n && w && w.ap === goal.A && dist > 15) { want = oX(goal.A); relax = 0.45; }
              if (dist < -2) c.plan.shift();
            }
          } else {
            // in an extra lane that ends (accel lane / weave as an entering car): move left
            if (lane === n + 1 && xl && (xl.kind === 'accel' || (xl.kind === 'aux' && !(goal && goal.A === xl.ap)))) {
              const toEnd = dS(xl.s1, c.s) + (xl.t1 || 0);
              // THE WEAVE RULE: an entering car yields to cars moving over to exit
              const exiter = actors.find(b => b !== a && b.pr.f && b.pr.f.dir === c.dir && dS(b.pr.f.s, c.s) > -25 && dS(b.pr.f.s, c.s) < 30 && b.sig > 0 && b.pr.f.d < eT(c.dir, c.s) + 0.3);
              if (!exiter) { want = laneC(n); relax = toEnd < 50 ? 0.5 : 1; }
              c.yieldTo = exiter && dS(exiter.pr.f.s, c.s) > 0 ? exiter : null;    // beside or ahead: drop back; behind: just wait to move over
            } else c.yieldTo = null;
            // the 4th lane ends in a lobe: move left
            if (!want && lane === 4) { for (let q = 40; q < 450; q += 40) if (w4(c.dir, c.s + q) < LW - 0.1) { want = laneC(3); break; } }
            // keep right / pass slower cars
            if (!want && !goal && lane <= n && api.now - c.born > 4) {
              const lead = leaderOf(a, actors);
              if (lead && lead.gap < 60 && lead.v < c.v0 - 2.5 && lane > 1 && Math.random() < dt * 0.6) want = laneC(lane - 1);
              else if (lane < n && Math.random() < dt * 0.08 && !(xl && xl.kind !== 'aux' && lane + 1 === n + 1)) want = laneC(lane + 1);
              // courtesy: someone merging beside in the extra lane -> move left if free
              if (!want && lane === n && lane > 1 && me && me.pr.f && me.pr.f.dir === c.dir && me.pr.f.d > eT(c.dir, me.pr.f.s) - 0.3 && Math.abs(dS(me.pr.f.s, c.s)) < 45 && c.courtesy === undefined) { c.courtesy = Math.random() < 0.4; if (c.courtesy) want = laneC(lane - 1); }
            }
          }
          if (want !== null && Math.abs(want - c.d) > 1 && (want <= eT(c.dir, c.s) || ex > LW - 0.3) && gapOK(c, want, actors, relax)) startLC(c, want);
        }
      }
      // ---- speed ----
      let lead = leaderOf(a, actors);
      if (c.lc && c.road === FROAD) { const l2 = leaderOf(a, actors, c.lc.to); if (l2 && (!lead || l2.gap < lead.gap)) lead = l2; }
      if (c.yieldTo && c.yieldTo.pr.f) { const x = dS(c.yieldTo.pr.f.s, c.s); const g = { gap: Math.max(4, x + 7), v: c.yieldTo.v * 0.85 }; if (!lead || g.gap < lead.gap) lead = g; }
      // an entering car on a loop's last part waits for room in the weave lane
      let v0 = wantV(c);
      if (c.road !== FROAD && c.road.kind === 'loop' && c.sync && me) {          // match the student's arrival at the weave (scripted weave cars)
        const left = c.road.len - c.s, eta = Math.max(1, c.sync());
        if (eta < 60) v0 = clamp(left / eta, 7.5, 13.5);
      }
      const acc = idm(c.v, v0, lead);
      c.braking = acc < -1.2;
      c.v = Math.max(0, c.v + acc * dt);
      // ---- move ----
      if (c.road === FROAD) {
        c.s = wrapS(c.s + c.v * dt);
        if (c.lc) {
          c.lc.t += dt;
          if (c.lc.t > 0) { const t0 = smooth((c.lc.t - dt) / c.lc.T), t1 = smooth(c.lc.t / c.lc.T); const nd = c.lc.from + (c.lc.to - c.lc.from) * t1; c.lc.rate = (nd - c.d) / dt; c.d = nd; void t0; }
          if (c.lc.t >= c.lc.T) { c.d = c.lc.to; c.lc = null; c.sig = 0; }
        }
        // onto a ramp
        if (c.plan && c.plan.length) {
          const r = RAMP[c.plan[0]];
          if (r && r.from.dir === c.dir) {
            const x = dS(c.s, r.from.s);
            if (x >= 0 && x < 6) {
              if (Math.abs(c.d - r.from.d) < 1.0 && !c.lc) { c.road = r; c.s = x; c.d = 0; c.plan.shift(); c.sig = r.kind === 'outer' ? 1 : 0; c.role = 'exit'; c.loopV = r.kind === 'loop' ? rnd(10.5, 12) : null; }
              else c.plan.shift();
            }
          }
        }
      } else {
        const r = c.road;
        c.s += c.v * dt;
        if (r.kind === 'outer' && c.s > r.sDepart + 25) c.sig = 0;
        if (c.s >= r.len) {           // onto the freeway at the start of the accel / weave lane
          c.road = FROAD; c.dir = r.to.dir; c.s = wrapS(r.to.s + (c.s - r.len)); c.d = r.to.d; c.role = 'enter'; c.plan = c.nextPlan || []; c.decided = {}; c.sig = 0;
        }
      }
      poseAI(c);
      // gone: far away and out of sight
      if (c.dist > 470 || (c.dist > 260 && api.now - c.born > 90)) removeAI(c);
    }
    CL.AIS = CL.AIS.filter(c => !c.gone);
  }

  // ---------- traffic sources ----------
  const SRC = { behind: {}, ahead: 0, opp: 0, cross: 0, prefill: false };
  const HEADWAY = () => ({ learner: [[6, 10], [10, 20]], standard: [[4, 10], [8, 16]], roadtest: [[4, 8], [6, 13]] }[level()] || [[4, 10], [8, 16]]);
  function playerRef() {
    if (SN.road === FROAD) return { dir: SN.dir, s: SN.s };
    if (SN.road) { const r = SN.road; return { dir: r.to.dir, s: wrapS(r.to.s - (r.len - SN.s)) }; }
    return { dir: 1, s: sStart - 300 };
  }
  function laneSpeed(k, n) { return (k === n ? rnd(92, 101) : k === n - 1 ? rnd(98, 107) : rnd(102, 114)) / 3.6; }
  function stepSources() {
    if (CL.noTraffic) return;
    const now = api.now, ref = playerRef(), cap = aiCap();
    const count = () => CL.AIS.length;
    // behind: a stream in every lane (the right lane is the one you merge into)
    const n = nThru(ref.dir, ref.s - 260), [hwR, hwO] = HEADWAY();
    for (let k = 1; k <= n; k++) {
      const key2 = ref.dir + ':' + k;
      if ((SRC.behind[key2] || 0) > now || count() >= cap) continue;
      const c = spawnF(ref.dir, ref.s - rnd(255, 275), k, laneSpeed(k, n));
      if (c) SRC.behind[key2] = now + (k === n ? rnd(...hwR) : rnd(...hwO)) * (laneSpeed(k, n) > 27.8 ? 1 : 1);
      else SRC.behind[key2] = now + 0.7;
    }
    // ahead: a slower car now and then (you catch up to it)
    if (now > SRC.ahead && count() < cap) {
      const k = Math.random() < 0.6 ? n : Math.max(1, n - 1 - Math.floor(Math.random() * 2));
      if (spawnF(ref.dir, ref.s + rnd(260, 320), k, rnd(82, 96) / 3.6)) SRC.ahead = now + rnd(7, 14); else SRC.ahead = now + 1;
    }
    // the other side of the freeway: cars coming toward you
    if (now > SRC.opp && count() < cap) {
      const od = -ref.dir, os = wrapS(L - (ref.s + rnd(280, 340))), on = nThru(od, os);
      if (spawnF(od, os, 1 + Math.floor(Math.random() * on), rnd(95, 110) / 3.6)) SRC.opp = now + rnd(3, 7) * (level() === 'learner' ? 1.4 : 1); else SRC.opp = now + 1;
    }
    // near the bridge: traffic on the other freeway too (some of it uses the ramps)
    if (now > SRC.cross && count() < cap) {
      SRC.cross = now + rnd(3, 6);
      for (const X of Object.values(AP)) {
        if (X.dir === ref.dir && Math.abs(dS(X.sc, ref.s)) < 1000) continue;
        const pc = fPt(X.dir, X.sc, 0);
        if (Math.hypot(pc.x - P.x, pc.z - P.z) > 650 || Math.random() < 0.5) continue;
        const r = Math.random(), plan = r < 0.2 ? ['O' + X.id] : r < 0.4 ? ['L' + X.id] : [];
        const k = plan.length ? X.n : 1 + Math.floor(Math.random() * X.n);
        spawnF(X.dir, X.sc - rnd(300, 360), k, rnd(92, 106) / 3.6, { plan });
        break;
      }
    }
  }
  // cars that make the weave happen with the student (scripted, out of sight)
  function weaveCars() {
    if (CL.noTraffic || !SN.road) return;
    const mv = CL.route[CL.k];
    // 1) you will exit at a loop: a car comes off the loop before it, into your weave lane
    if (SN.road === FROAD && mv && mv.act === 'L' && SN.ap && !SN.spawnedIn[SN.ap.id]) {
      const X = SN.ap, toWeave = dS(X.sc - X.w, SN.s), eta = toWeave / Math.max(15, P.v);
      const W = Object.values(AP).find(w => LEFT_OF[w.id] === X.id), r = RAMP['L' + W.id];
      if (eta > 0 && eta < 34) {
        SN.spawnedIn[X.id] = true;
        // already on the loop if there is time, else on its freeway just before
        const sLoop = clamp(r.len - (eta - 1) * 11.5, 5, r.len - 30);
        let c = null;
        if (eta > 8) c = spawnRamp(r, sLoop, 11.5, { tag: 'weaveIn' });
        if (c) { c.loopV = 11.5; c.sync = () => dS(X.sc - X.w, SN.s) / Math.max(12, P.v) - 1.5; CL.log.push({ t: api.now, what: 'weaveIn', at: X.id }); }
      }
    }
    // 2) you are on a loop: a car on the freeway ahead of you will move over to exit
    if (SN.road !== FROAD && SN.road.kind === 'loop' && !SN.spawnedOut[SN.road.id]) {
      const r = SN.road, Y = r.B, left = (r.len - SN.s) / Math.max(8, P.v);
      if (left < 16) {
        SN.spawnedOut[r.id] = true;
        const c = spawnF(Y.dir, Y.sc - Y.w - (left + 3) * 25, Y.n, 25, { plan: ['L' + Y.id], tag: 'weaveOut', v0: 25 });
        if (c) CL.log.push({ t: api.now, what: 'weaveOut', at: Y.id });
      }
    }
  }
  function prefill() {
    // cars already on the freeway near where you merge (all out of sight)
    for (let k = 0; k < 9; k++) { const s = sStart - 200 + k * 75 + rnd(-15, 15), lane = 1 + Math.floor(Math.random() * 4); spawnF(1, s, k % 3 === 0 ? 4 : lane, laneSpeed(lane, 4)); }
    for (let k = 0; k < 5; k++) spawnF(-1, toD1(-1, sStart + 100 * k), 1 + Math.floor(Math.random() * 4), rnd(95, 108) / 3.6);
  }

  // ---------- the route ----------
  const ACT_WORD = { O: 'outer ramp (right turn)', L: 'loop ramp (left turn)', S: 'straight through' };
  function planRoute() {
    // two moves keep the drive to about 4 to 6 minutes (each move = one trip round a lobe): always one loop + one outer ramp
    const moves = [{ act: 'L' }, { act: 'O' }];
    for (let i = moves.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [moves[i], moves[j]] = [moves[j], moves[i]]; }
    return moves;
  }
  // which approach is next for a car on dir at s (the bridge ahead, or the one you are in)
  function approachAt(dir, s, skip = null) {      // skip: the crossing you just joined from a loop (its weave is not a new decision)
    let best = null, bd = 1e9;
    for (const X of Object.values(AP)) { if (X.dir !== dir) continue; let a = wrapS(X.sc + X.w + 30 - s); if (X.id === skip && a < 2 * X.w + 60) a += L; if (a < bd) { bd = a; best = X; } }
    return best;
  }
  function targetOf(X, act) { return act === 'O' ? AP[RIGHT_OF[X.id]] : act === 'L' ? AP[LEFT_OF[X.id]] : X; }
  // what the route looks like ahead (for the map and the test driver): list of {road, dir, s0, s1, d0, d1} pieces
  function routePieces() {
    CL.moveAps = [];
    const out0 = [], out = { push: (pc) => { if (pc.road !== FROAD || dS(pc.s1, pc.s0) > 0.5) out0.push(pc); } };
    let dir, s, road = SN.road;
    if (!road) return out;
    if (road !== FROAD) {
      out.push({ road, s0: SN.s, s1: road.len });
      dir = road.to.dir; s = road.to.s;
      if (road.kind !== 'loop') { out.push({ road: FROAD, dir, s0: s, s1: s + 70, d0: road.to.d, d1: road.to.d }); out.push({ road: FROAD, dir, s0: s + 70, s1: s + 130, d0: road.to.d, d1: laneC(road.B.n) }); s += 130; }
      else { out.push({ road: FROAD, dir, s0: s, s1: s + 20, d0: road.to.d, d1: road.to.d }); out.push({ road: FROAD, dir, s0: s + 20, s1: s + 70, d0: road.to.d, d1: laneC(road.B.n) }); s += 70; }
    } else { dir = SN.dir; s = SN.s; }
    let skip = road !== FROAD && road.kind === 'loop' ? road.B.id : SN.skipAp, T = null;
    let d = road === FROAD ? (SN.d > eT(dir, s) ? eT(dir, s) + LW / 2 : laneC(clamp(Math.floor((SN.d - MED) / LW) + 1, 1, nThru(dir, s)))) : laneC(AP.EB.n);
    if (road === FROAD) {          // in a merge lane (or a weave lane you came into): first move left into the freeway
      const xl0 = xlAt(dir, s), mv0 = CL.route[CL.k], X0 = approachAt(dir, s, skip);
      if (xl0 && SN.d > eT(dir, s) - 0.3) {
        const exiting = mv0 && ((xl0.kind === 'decel' && mv0.act === 'O') || (xl0.kind === 'aux' && mv0.act === 'L' && !SN.enterWeave && xl0.ap === X0));
        if (!exiting) { const len = clamp(dS(xl0.s1, s) + (xl0.t1 || 0) - 15, 25, 80); out.push({ road: FROAD, dir, s0: s, s1: s + len, d0: d, d1: laneC(nThru(dir, s)) }); s += len; d = laneC(nThru(dir, s)); }
      }
    }
    for (let k = CL.k; k < CL.route.length; k++) {
      const X = approachAt(dir, s, skip);
      let act = CL.route[k].act;
      // too late for this exit (you are not in the exit lane and it has gone by): straight on, the GPS plans again
      if (act === 'O' && dS(s, RAMP['O' + X.id].from.s + 80) > 0 && d < eT(dir, s)) act = 'S';
      if (act === 'L' && dS(s, X.sc + X.w - 30) > 0 && d < eT(dir, s)) act = 'S';
      skip = null; T = targetOf(X, act); CL.moveAps[k] = { X, act, T };
      if (act === 'O') {
        const r = RAMP['O' + X.id], sEnd = r.from.s;
        if (d < laneC(X.n) - 1 && dS(sEnd - 450, s) > 0) { out.push({ road: FROAD, dir, s0: s, s1: sEnd - 600, d0: d, d1: d }); out.push({ road: FROAD, dir, s0: sEnd - 600, s1: sEnd - 450, d0: d, d1: laneC(X.n) }); s = sEnd - 450; d = laneC(X.n); }
        if (dS(s, sEnd) < 0) { out.push({ road: FROAD, dir, s0: s, s1: sEnd - 150, d0: d, d1: d }); out.push({ road: FROAD, dir, s0: Math.max(s, sEnd - 150), s1: sEnd, d0: d, d1: r.from.d }); }
        out.push({ road: r, s0: clamp(dS(s, sEnd), 0, 140), s1: r.len });
        dir = r.to.dir; s = r.to.s; d = laneC(r.B.n);
        out.push({ road: FROAD, dir, s0: s, s1: s + 70, d0: r.to.d, d1: r.to.d }); out.push({ road: FROAD, dir, s0: s + 70, s1: s + 130, d0: r.to.d, d1: d }); s += 130;
      } else if (act === 'L') {
        const r = RAMP['L' + X.id], sW = X.sc - X.w;
        out.push({ road: FROAD, dir, s0: s, s1: sW - 200, d0: d, d1: d }); out.push({ road: FROAD, dir, s0: sW - 200, s1: sW - 60, d0: d, d1: laneC(X.n) });
        out.push({ road: FROAD, dir, s0: sW - 60, s1: sW + 10, d0: laneC(X.n), d1: laneC(X.n) }); out.push({ road: FROAD, dir, s0: sW + 10, s1: r.from.s - 25, d0: laneC(X.n), d1: r.from.d });
        out.push({ road: FROAD, dir, s0: r.from.s - 25, s1: r.from.s, d0: r.from.d, d1: r.from.d });
        out.push({ road: r, s0: 0, s1: r.len });
        dir = r.to.dir; s = r.to.s; d = laneC(r.B.n); skip = r.B.id;
        out.push({ road: FROAD, dir, s0: s, s1: s + 20, d0: r.to.d, d1: r.to.d }); out.push({ road: FROAD, dir, s0: s + 20, s1: s + 70, d0: r.to.d, d1: d }); s += 70;
      } else {
        const dd = Math.min(d, laneC(X.n - 1));
        out.push({ road: FROAD, dir, s0: s, s1: X.sc - 600, d0: d, d1: d }); out.push({ road: FROAD, dir, s0: X.sc - 600, s1: X.sc - 480, d0: d, d1: dd });
        out.push({ road: FROAD, dir, s0: X.sc - 480, s1: X.sc + 520, d0: dd, d1: dd }); d = dd; s = X.sc + 520;
      }
      // in a lobe the 4th lane may end: aim for lane 3 or less
      if (d > laneC(3) + 0.1 && k < CL.route.length - 1) { out.push({ road: FROAD, dir, s0: s, s1: s + 150, d0: d, d1: laneC(3) }); s += 150; d = laneC(3); }
    }
    const fin = CL.finish || (T ? { dir, s: wrapS(T.sc + 620) } : null);
    CL.finishGuess = fin;
    out.push({ road: FROAD, dir, s0: s, s1: fin && fin.dir === dir ? s + wrapS(fin.s - s) + 30 : s + 40, d0: d, d1: d });
    return out0;
  }
  function piecePts(pc, step = 4) {
    const out = [];
    if (pc.road === FROAD) {
      const len = dS(pc.s1, pc.s0), n = Math.max(1, Math.ceil(Math.abs(len) / step));
      for (let k = 0; k <= n; k++) { const t = k / n, s = pc.s0 + len * t, d = pc.d0 + (pc.d1 - pc.d0) * smooth(t); const p = fPt(pc.dir, s, d); out.push([p.x, p.z, fY(pc.dir, s)]); }
    } else {
      const n = Math.max(1, Math.ceil((pc.s1 - pc.s0) / step));
      for (let k = 0; k <= n; k++) { const s = pc.s0 + (pc.s1 - pc.s0) * k / n, p = rampPose(pc.road, s); out.push([p.x, p.z, p.y]); }
    }
    return out;
  }
  function finishFor(dir, s) {            // where the drive ends after the last move: in the lobe past the bridge
    const X = approachAt(dir, s);
    const passed = dS(s, X.sc) > -X.w - 30 ? X : null;
    return { dir, s: wrapS((passed ? passed.sc : X.sc - 2000) + 900) };
  }
  const finishMesh = (() => {
    const g = new THREE.Group();
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), sMat(tex(512, 128, (c, w, h) => {
      const q = 32; for (let y = 0; y < h; y += q) for (let x = 0; x < w; x += q) { c.fillStyle = ((x + y) / q) % 2 ? '#111' : '#fff'; c.fillRect(x, y, q, q); }
      c.fillStyle = '#0b6b3a'; c.fillRect(110, 18, w - 220, h - 36); c.fillStyle = '#fff'; c.font = 'bold 64px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('FINISH', w / 2, h / 2 + 2);
    })));
    g.add(m); g.userData.panel = m; root.add(g); g.visible = false;
    const posts = new THREE.Mesh(new THREE.BoxGeometry(0.4, 7.5, 0.4), new THREE.MeshLambertMaterial({ color: COL.steel }));
    const posts2 = posts.clone(); g.add(posts, posts2); g.userData.posts = [posts, posts2];
    return g;
  })();
  function placeFinish() {
    const f = CL.finish; if (!f) { finishMesh.visible = false; return; }
    const a = fPose(f.dir, f.s, 0), w = eR(f.dir, f.s) + 1, mid = w / 2, rx = -a.fz, rz = a.fx;
    finishMesh.visible = true;
    finishMesh.position.set(0, 0, 0);
    const pn = finishMesh.userData.panel; pn.scale.set(w - 1, 2.4, 1); pn.position.set(a.x + rx * mid, a.y + 6.6, a.z + rz * mid); pn.rotation.y = Math.atan2(-a.fx, -a.fz);
    finishMesh.userData.posts.forEach((p, k) => { const d = k ? w : 0.8; p.position.set(a.x + rx * d, a.y + 3.75, a.z + rz * d); });
  }

  // ---------- the student: where am I ----------
  function track() {
    const cands = roadsAt(P.x, P.z, SN.y ?? null, 2.5);
    let cur = null;
    for (const c of cands) {
      if (c.road !== SN.road) continue;
      if (c.road === FROAD) { if (c.dir === SN.dir && Math.abs(dS(c.sd, SN.s)) < 40) cur = c; }
      else if (Math.abs(c.s - SN.s) < 40) cur = c;
    }
    // from the freeway onto a ramp: only where the ramp leaves (you are beside the through lanes)
    if (cur && cur.road === FROAD) {
      const rc = cands.find(c => c.road !== FROAD && c.road.from && c.road.from.dir === cur.dir && c.s < c.road.sDepart + 25 && Math.abs(c.d) < 2.6);
      if (rc && cur.dd > eT(cur.dir, cur.sd) + 0.2) cur = rc;
    }
    if (!cur && cands.length) {
      cur = cands.find(c => c.road !== FROAD && Math.abs(c.d) < 2.6 && !(SN.road === FROAD && c.s > c.road.len - 60)) || cands.find(c => c.road === FROAD) || cands[0];
    }
    if (!cur) return false;
    const prev = SN.road;
    if (cur.road === FROAD) { SN.road = FROAD; SN.dir = cur.dir; SN.s = cur.sd; SN.d = cur.dd; }
    else { SN.road = cur.road; SN.s = cur.s; SN.d = cur.d; SN.dir = 0; }
    SN.y = cur.y;
    if (prev !== SN.road) onRoadChange(prev, SN.road);
    return true;
  }
  function onRoadChange(prev, now) {
    if (now !== FROAD) { SN.rampIn = { road: now, t: api.now, committed: false }; SN.loopT = 0; }
    if (prev && prev !== FROAD && now === FROAD) {
      SN.fromRamp = prev; SN.fromRampT = api.now;
      SN.enterWeave = prev.kind === 'loop' ? weaveOf(SN.dir, SN.s) : null;
      if (prev.kind === 'start') SN.merged = false;
    }
  }
  // moves: taking a ramp (past its gore) or going past the last ramp of an approach on the freeway
  function moveCheck() {
    if (SN.road !== FROAD && SN.rampIn && !SN.rampIn.committed && SN.road.from && SN.s > SN.road.sCommit) {
      SN.rampIn.committed = true;
      moveDone(SN.road.A, SN.road.kind === 'loop' ? 'L' : 'O');
    }
    if (SN.road === FROAD) {
      const X = approachAt(SN.dir, SN.s);
      const past = dS(SN.s, X.sc + X.w + 5);
      if (X.id === SN.skipAp) return;
      if (past > 0 && past < 25 && SN.lastAp !== X.id + ':' + Math.round(api.now / 30)) {
        if (!SN.doneAp[X.id] || api.now - SN.doneAp[X.id] > 40) { SN.doneAp[X.id] = api.now; moveDone(X, 'S'); }
      }
    }
  }
  function moveDone(X, act) {
    SN.doneAp[X.id] = api.now;
    if (act === 'L') SN.skipAp = LEFT_OF[X.id];
    const want = CL.route[CL.k];
    if (!want) return;
    const T = targetOf(X, act);
    CL.done.push({ ap: X.id, act });
    if (want.act !== act) {
      CL.wrong++;
      // a new route from here: the move you missed comes back at the next interchange (no point lost)
      const rest = CL.route.slice(CL.k + 1).map(m => ({ act: m.act }));
      const left = [{ act: want.act }].concat(rest).slice(0, 4);
      CL.route = CL.route.slice(0, CL.k).concat([{ act, missed: want.act, ap: X.id }], left);
      api.msg('Missed it: new route. Follow the GPS.', 3);
    } else CL.route[CL.k].ap = X.id;
    CL.k++;
    if (CL.k >= CL.route.length) {
      const s = act === 'O' ? RAMP['O' + X.id].to.s : act === 'L' ? RAMP['L' + X.id].to.s : X.sc;
      CL.finish = { dir: T.dir, s: wrapS((act === 'S' ? X.sc : T.sc) + 620) };
      void s; placeFinish();
    }
  }

  // ---------- rules ----------
  const mistake = (t, w) => api.mistake(t, w);
  function laneF() {        // which lane you are in (1 = by the median, n+1 = an extra lane, 'S' = shoulder)
    if (SN.road !== FROAD) return 'R';
    const n = nThru(SN.dir, SN.s), e = eT(SN.dir, SN.s), x = wx(SN.dir, SN.s);
    if (SN.d > e + x + 0.3) return 'S';
    if (SN.d > e) return n + 1;
    return clamp(Math.floor((SN.d - MED) / LW) + 1, 1, n);
  }
  function putBack() {
    let pose = null;
    for (let k = SAFE.length - 1; k >= 0; k--) if (SAFE[k].t <= api.now - 1.0) { pose = SAFE[k]; break; }
    if (!pose) pose = SAFE[0];
    if (pose) { SAFE = SAFE.filter(s => s.t <= pose.t); Object.assign(P, { x: pose.x, z: pose.z, h: pose.h }); SN.road = pose.road; SN.s = pose.s; SN.dir = pose.dir; SN.y = pose.y; SN.d = pose.d; }
    // straight in the middle of the lane
    if (SN.road === FROAD) {
      const lane = laneF(), d = lane === 'S' || lane === 'R' ? laneC(nThru(SN.dir, SN.s)) : lane > nThru(SN.dir, SN.s) ? eT(SN.dir, SN.s) + LW / 2 : laneC(lane), p = fPt(SN.dir, SN.s, d);
      Object.assign(P, { x: p.x, z: p.z, h: Math.atan2(p.fx, p.fz) }); SN.d = d;
    } else if (SN.road) { const p = rampPose(SN.road, SN.s); Object.assign(P, { x: p.x, z: p.z, h: Math.atan2(p.fx, p.fz) }); SN.d = 0; }
    Object.assign(P, { v: 0, wheel: 0, hold: 0, wasGas: false, overSpeedT: 0, cruise: 0 });
    SN.graceT = api.now + 2.5; SN.stopOK = api.now + 8; SN.laneK = laneF(); SN.overT = 0;
    // nothing left in or right behind your car
    for (const c of CL.AIS) if (Math.hypot(c.x - P.x, c.z - P.z) < 9) removeAI(c);
    const me = playerActor();
    for (const c of CL.AIS) { if (c.gone || !me || !me.pr.f) continue; const pr = presence(c); if (pr.f && pr.f.dir === me.pr.f.dir && Math.abs(pr.f.d - me.pr.f.d) < 3 && dS(me.pr.f.s, pr.f.s) > 0 && dS(me.pr.f.s, pr.f.s) < 140) removeAI(c); }
    CL.AIS = CL.AIS.filter(c => !c.gone);
  }
  function corners() {
    const f = [Math.sin(P.h), Math.cos(P.h)], r = [-f[1], f[0]];
    return [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([lx, lz]) => [P.x + f[0] * lz * api.carHalf + r[0] * lx * api.carHW, P.z + f[1] * lz * api.carHalf + r[1] * lx * api.carHW]);
  }
  function poseOk() {
    for (const [x, z] of corners()) if (!roadsAt(x, z, SN.y, 1.5).length) return false;
    for (const c of CL.AIS) if (Math.hypot(c.x - P.x, c.z - P.z) < 7) return false;
    return SN.road && laneF() !== 'S';
  }
  function obb(a, b) {
    const dot = (u, v) => u[0] * v[0] + u[1] * v[1];
    const A = [[Math.sin(a.h), Math.cos(a.h)], [Math.cos(a.h), -Math.sin(a.h)]], Bv = [[Math.sin(b.h), Math.cos(b.h)], [Math.cos(b.h), -Math.sin(b.h)]];
    const d = [b.x - a.x, b.z - a.z];
    for (const n of [A[0], A[1], Bv[0], Bv[1]]) {
      const ra = a.hl * Math.abs(dot(A[0], n)) + a.hw * Math.abs(dot(A[1], n)), rb = b.hl * Math.abs(dot(Bv[0], n)) + b.hw * Math.abs(dot(Bv[1], n));
      if (Math.abs(dot(d, n)) > ra + rb) return false;
    }
    return true;
  }
  function travelDir() {     // the way traffic goes where you are
    if (SN.road === FROAD) { const p = fPt(SN.dir, SN.s, SN.d); return [p.fx, p.fz]; }
    const p = rampPose(SN.road, SN.s); return [p.fx, p.fz];
  }
  function rules(dt) {
    const now = api.now, v = P.v, sp = Math.round(kmh());
    // seatbelt (same as sim.js checkRules)
    if (!P.belt && !P.beltWarned && Math.abs(v) > 1 / 3.6) { P.beltWarned = true; mistake('NO SEATBELT', 'Buckle up (SEATBELT, or K) before the car moves. In Manitoba every driver and passenger must wear a seatbelt.'); }
    // off the road / into a barrier
    for (const [x, z] of corners()) {
      if (!roadsAt(x, z, SN.y, 1.5).length) {
        const med = SN.road === FROAD && SN.d < 2.5;
        mistake(med ? 'HIT THE MEDIAN BARRIER' : SN.y > 1 ? 'HIT THE BARRIER' : 'LEFT THE ROAD', med ? 'Stay in your lane: the concrete barrier in the middle keeps the two sides of the freeway apart.' : 'Your car left the paved road. Steer early and stay in your lane, and slow down for ramps.');
        putBack(); return true;
      }
    }
    // wrong way
    const tf = travelDir(), hf = [Math.sin(P.h), Math.cos(P.h)];
    if (v > 1 && tf[0] * hf[0] + tf[1] * hf[1] < -0.2) { mistake('WRONG SIDE OF THE ROAD', 'You were driving the wrong way. Freeways and ramps are one way: never turn around or back up, even if you miss your exit.'); putBack(); return true; }
    // crashes
    if (now >= SN.graceT) {
      const me = { x: P.x, z: P.z, h: P.h, hl: api.carHalf, hw: api.carHW };
      for (const c of CL.AIS) if (c.mesh.visible && Math.abs(c.y - SN.y) < 2 && obb(me, { x: c.x, z: c.z, h: c.h, hl: AI_HL, hw: AI_HW })) { mistake('CRASH', 'You hit another car. Check your mirror and blind spot, signal, and only move into a gap that is big enough.'); putBack(); return true; }
    }
    // speed
    const lim = limitNow(), adv = advNow();
    if (sp > LIMIT + 3) { SN.overT += dt; P.spLimit = LIMIT; if (SN.overT > 1.5) { SN.overT = 0; mistake('SPEEDING', 'The limit on these freeways is 100 km/h.'); } } else SN.overT = 0;
    void lim;
    if (adv && SN.road.kind === 'loop' && SN.s > 8 && sp > adv + (level() === 'learner' ? 10 : 5)) { SN.loopT += dt; if (SN.loopT > 1.0) { SN.loopT = -4; mistake('TOO FAST ON THE LOOP RAMP', 'The yellow sign says 40 km/h for this tight loop. Slow down in the exit lane BEFORE the loop, and keep it slow all the way round.'); } } else if (SN.loopT > 0) SN.loopT = 0; else SN.loopT = Math.min(0, SN.loopT + dt);
    // night and rain
    if (api.night && !P.lights && Math.abs(v) > 1) { SN.darkT += dt; if (SN.darkT > 4) { SN.darkT = 0; mistake('NO HEADLIGHTS', 'At night, turn your headlights on before you drive.'); } } else SN.darkT = 0;
    if (api.rain && P.wiper === 0 && api.drops > 260 && Math.abs(v) > 2) { SN.blindT += dt; if (SN.blindT > 5) { SN.blindT = 0; mistake("COULDN'T SEE THE ROAD", 'Rain covered your windshield. Turn on your wipers when it rains.'); } } else SN.blindT = 0;
    if (sp > 20) SN.moved = true;
    // stopping on the freeway or a ramp
    if (SN.moved && sp < 3 && now > SN.stopOK) {
      SN.stillT += dt;
      const me = playerActor(), lead = me ? leaderOf(me, CL.AIS.map(c => c.actor).filter(Boolean)) : null;
      if (SN.stillT > 2.5 && !(lead && lead.gap < 18 && lead.v < 3)) { SN.stillT = -6; const onF = SN.road === FROAD && !xlAt(SN.dir, SN.s); mistake(onF ? 'STOPPED ON THE FREEWAY' : 'STOPPED ON THE RAMP', onF ? 'Never stop on a freeway except in an emergency. If you miss your exit, keep going to the next one.' : 'Don\'t stop on a ramp or in the merge lane unless you must: use the lane to speed up to the speed of traffic and merge into a gap.'); }
    } else if (SN.stillT > 0) SN.stillT = 0; else SN.stillT = Math.min(0, SN.stillT + dt);
    // look: mirror glances and shoulder checks (positive = left)
    if (P.chkL) { SN.mirT[-1] = now; P.chkL = false; } if (P.chkR) { SN.mirT[1] = now; P.chkR = false; }
    if (P.look >= 2) SN.shT[-1] = now; if (P.look <= -2) SN.shT[1] = now;
    if (P.signal) SN.sigT[P.signal] = now;
    // the freeway rules
    if (SN.road === FROAD) freewayRules(dt);
    else SN.laneK = 'R';
    return false;
  }
  function limitNow() { return LIMIT; }
  function advNow() { return SN.road && SN.road !== FROAD && SN.road.adv && SN.s > SN.road.sDepart - 10 ? SN.road.adv : 0; }
  function freewayRules(dt) {
    const now = api.now, n = nThru(SN.dir, SN.s), lane = laneF(), sp = kmh();
    const me = playerActor(), actors = CL.AIS.map(c => c.actor || { ai: c, v: c.v, hl: AI_HL, pr: presence(c) });
    // lane changes
    const prev = SN.laneK;
    if (lane !== prev && lane !== 'S' && prev !== 'S' && prev !== 'R' && prev !== undefined) {
      // hysteresis: only when you are well over the line
      const k = typeof lane === 'number' ? lane : n + 1, kp = typeof prev === 'number' ? prev : n + 1;
      const side = k > kp ? 1 : -1, line = MED + LW * (side > 0 ? kp : kp - 1);
      if (Math.abs(SN.d - line) > 0.45) { laneChange(side, kp, k, actors); SN.laneK = lane; }
    } else if (lane === 'S' || prev === 'R' || prev === undefined || prev === 'S') SN.laneK = lane;
    // following distance (2 s, 3 s at night or in rain)
    const lead = me ? leaderOf(me, actors) : null;
    const need = api.night || api.rain ? 3 : 2;
    if (lead && P.v > 8 && lead.gap / P.v < need - 0.6) { SN.tailT += dt; if (SN.tailT > 4 || (lead.gap / P.v < 0.8 && SN.tailT > 1.2)) { SN.tailT = 0; mistake('FOLLOWING TOO CLOSE', 'Keep at least ' + need + ' seconds behind the car ahead' + (need > 2 ? ' (more at night and in rain)' : '') + ': pick a sign or a line, and count when the car ahead passes it.'); } } else SN.tailT = 0;
    // the shoulder / missing the end of a merge lane
    if (lane === 'S' && sp > 10) {
      SN.shoulderT += dt;
      if (SN.shoulderT > 0.8) {
        SN.shoulderT = -4;
        const back = XL[SN.dir].find(e => e.kind === 'accel' && dS(SN.s, e.s1) > 0 && dS(SN.s, e.s1) < (e.t1 || 0) + 160);
        if (back) mistake('MISSED THE MERGE (ONTO THE SHOULDER)', 'The merge lane ended and you drove onto the shoulder. Signal, check your mirror and blind spot, speed up to match traffic and merge into a gap before the lane ends.');
        else mistake('DRIVING ON THE SHOULDER', 'The shoulder is only for emergencies. Stay in a lane.');
      }
    } else if (SN.shoulderT > 0) SN.shoulderT = 0; else SN.shoulderT = Math.min(0, SN.shoulderT + dt);
    // the painted gore
    if (goreAt(SN.dir, SN.s, SN.d) && sp > 5) {
      if (!SN.goreHit || now - SN.goreHit > 6) { SN.goreHit = now; mistake('DROVE ACROSS THE PAINTED GORE', 'Never cross the painted triangle (the gore) between the freeway and a ramp. If you are too late for your exit, keep going: the GPS will find a new way.'); }
    }
    // last-second swerve to an exit (fast sideways move right beside a ramp that leaves)
    const ds = (SN.d - (SN.dPrev ?? SN.d)) / Math.max(dt, 1e-3); SN.dPrev = SN.d;
    if (ds > 2.6 && sp > 50) {
      const g = GORES.find(q => q.exit && q.dir === SN.dir && dS(q.s0, SN.s) > -10 && dS(q.s0, SN.s) < 70);
      const xl = xlAt(SN.dir, SN.s);
      if ((g || (xl && (xl.kind === 'decel' || xl.kind === 'aux') && dS(xl.s1, SN.s) < 60)) && (!SN.swT || now - SN.swT > 6)) { SN.swT = now; mistake('LAST-SECOND SWERVE TO THE EXIT', 'Plan ahead: move into the exit lane early and smoothly. A sudden swerve at the last moment surprises the drivers around you.'); }
    }
    // too slow on the freeway / slowing down before the exit lane
    const intoExit = SN.d > laneC(n) + 0.8 && (P.signal > 0 || xlAt(SN.dir, SN.s));
    if (typeof lane === 'number' && lane <= n && !intoExit && sp < 70 && now > SN.stopOK && SN.moved && !(lead && lead.gap < 60 && lead.v * 3.6 < sp + 15)) {
      SN.slowT += dt;
      const mv = CL.route[CL.k], X = SN.ap;
      const exitAhead = mv && X && (mv.act === 'O' || mv.act === 'L') && (() => { const s0 = mv.act === 'O' ? RAMP['O' + X.id].from.s : X.sc - X.w; const a = dS(s0, SN.s); return a > -150 && a < 500; })();
      if (SN.slowT > (exitAhead ? 1.5 : 4)) {
        SN.slowT = -6;
        if (exitAhead) mistake('SLOWED DOWN BEFORE THE EXIT LANE', 'Keep up with traffic on the freeway. Move into the exit lane first, THEN slow down in it.');
        else mistake('TOO SLOW ON THE FREEWAY', 'Driving much slower than traffic is dangerous on a freeway. Keep up with traffic (but no more than 100 km/h).');
      }
    } else if (SN.slowT > 0) SN.slowT = 0; else SN.slowT = Math.min(0, SN.slowT + dt);
    // the weave: when you came in from a loop, yield to cars moving over to exit
    if (SN.enterWeave && lane === n + 1 && weaveOf(SN.dir, SN.s)) {
      for (const c of CL.AIS) {
        if (c.road !== FROAD || c.dir !== SN.dir || !(c.sig > 0 || c.d > eT(c.dir, c.s) - 0.5)) continue;
        if (!(c.plan && c.plan.length && c.plan[0][0] === 'L') && c.role !== 'exit' && !c.lc) continue;
        const x = dS(c.s, SN.s), lat = Math.abs(c.d - SN.d), gapT = (x - AI_HL - api.carHalf) / Math.max(P.v, 3);
        if (((x > -3 && lat < 2.4 && gapT < 0.6) || (Math.abs(x) < 4.5 && lat < 3.2 && c.lc)) && (!SN.weaveT || now - SN.weaveT > 6)) {
          SN.weaveT = now; c.weaveConflict = true;
          mistake("DIDN'T YIELD IN THE WEAVE", 'Cars coming off the loop must yield to cars moving over to exit. Ease off and let the exiting car in, then merge left behind it.');
        }
      }
    }
    if (lane !== n + 1) SN.enterWeave = null;
  }
  function laneChange(side, from, to, actors) {
    const now = api.now, why = side > 0 ? 'right' : 'left';
    if (!(SN.sigT[side] > now - 4)) mistake('NO SIGNAL', 'Signal ' + why + ' before you change lanes, merge or move into an exit lane, so other drivers know what you are going to do.');
    if (!(SN.mirT[side] > now - 7) && !(SN.shT[side] > now - 7)) mistake('NO MIRROR CHECK', 'Check your ' + why + ' mirror before you change lanes (LOOK ' + why.toUpperCase() + ' once, or tap the mirror).');
    else if (!(SN.shT[side] > now - 7)) mistake('NO SHOULDER CHECK', 'Mirrors have a blind spot. Do a shoulder check ' + why + ' (LOOK ' + why.toUpperCase() + ' twice) just before you move over.');
    // cut in too close: a car close behind you in the lane you moved into, or too close ahead
    for (const c of CL.AIS) {
      const pr = presence(c); if (!pr.f || pr.f.dir !== SN.dir || Math.abs(pr.f.d - SN.d) > 2.6) continue;
      const x = dS(SN.s, pr.f.s), gap = Math.abs(x) - AI_HL - api.carHalf;
      if (x > 0 && gap / Math.max(c.v, P.v, 5) < 0.9) { mistake('CUT IN TOO CLOSE', 'You moved in right in front of another car, so it had to brake. Wait until you can see the whole car behind in your mirror, and a gap of about 2 seconds.'); break; }
      if (x < 0 && gap / Math.max(P.v, 5) < 0.6) { mistake('CUT IN TOO CLOSE', 'You moved in right behind another car. Leave a gap of about 2 seconds in front of you too.'); break; }
    }
    CL.lc.push({ t: now, from, to, side });
  }

  // ---------- reset / stop / step ----------
  const css = document.createElement('style');
  css.textContent = 'body.rrClover #rrOv .visit,body.rrClover #rrOv .leg,body.rrClover #rrMapLeg,body.rrClover #rrMapCount{display:none!important}#clHint[hidden]{display:none}';
  document.head.appendChild(css);
  const GOAL = 'CLOVERLEAF INTERCHANGE: merge onto Freeway A, then follow the GPS through the big interchange: a loop ramp, an outer ramp and the WEAVE lanes (about 4 to 5 minutes). 100 km/h.' +
    '<small>Every lane change: mirror, shoulder check, signal, then move into a safe gap. Exits: get into the exit lane early, then slow down in it (loops 40 km/h). In a weave, cars coming IN from the loop yield to cars moving over to get OUT. Keep 2 seconds behind (3 at night or in rain). Never stop, back up or cross the painted gore.</small>';
  CL.reset = () => {
    CL.active = true; document.body.classList.add('rrClover');
    for (const c of CL.AIS) removeAI(c); CL.AIS = []; clearDyn();
    CL.route = planRoute(); CL.k = 0; CL.wrong = 0; CL.done = []; CL.finish = null; CL.lc = []; CL.log = [];
    placeFinish();
    const p = rampPose(START, 30);
    Object.assign(P, { x: p.x, z: p.z, h: Math.atan2(p.fx, p.fz), v: 0, wheel: 0, lot: false, lotFwd: false, backedOut: true, curb: false });
    SN = { road: START, s: 30, d: 0, dir: 0, y: 0, graceT: 0, stopOK: 0, overT: 0, loopT: 0, darkT: 0, blindT: 0, stillT: 0, tailT: 0, shoulderT: 0, slowT: 0,
      mirT: {}, shT: {}, sigT: {}, laneK: 'R', moved: false, doneAp: {}, spawnedIn: {}, spawnedOut: {}, ap: null, hint: '', rampIn: { road: START, committed: true } };
    SAFE = [{ t: api.now, x: P.x, z: P.z, h: P.h, road: START, s: 30, dir: 0, y: 0, d: 0 }];
    SRC.behind = {}; SRC.ahead = api.now + 2; SRC.opp = 0; SRC.cross = 0;
    if (!CL.noTraffic) prefill();
    $('goalText').innerHTML = GOAL;
    hintEl(); CL.hintText = '';
  };
  CL.stop = () => {
    if (!CL.active && !CL.AIS.length) return;
    CL.active = false; document.body.classList.remove('rrClover');
    for (const c of CL.AIS) removeAI(c); CL.AIS = []; clearDyn(); finishMesh.visible = false;
    const h = $('clHint'); if (h) h.hidden = true;
    const lb = document.querySelector('#limitBox small'); if (lb) lb.textContent = 'MAXIMUM';
    for (const id of ['gpsNext']) { const e = $(id); if (e) e.textContent = ''; }
  };
  CL.step = (dt) => {
    if (!CL.active || P.done) return;
    if (!track()) { /* off every road: rules() puts you back */ }
    if (SN.road === FROAD) { if (SN.skipAp && approachAt(SN.dir, SN.s) !== AP[SN.skipAp]) SN.skipAp = null; SN.ap = approachAt(SN.dir, SN.s, SN.skipAp); }
    moveCheck();
    stepSources(); weaveCars();
    stepAI(dt);
    if (rules(dt)) return;
    // finish
    if (CL.finish && SN.road === FROAD && SN.dir === CL.finish.dir) { const x = dS(SN.s, CL.finish.s); if (x > 0 && x < 30) return finish(); }
    if (api.now - (SAFE.length ? SAFE[SAFE.length - 1].t : -9) > 0.5 && api.now >= SN.graceT && poseOk()) { SAFE.push({ t: api.now, x: P.x, z: P.z, h: P.h, road: SN.road, s: SN.s, dir: SN.dir, y: SN.y, d: SN.d }); if (SAFE.length > 14) SAFE.shift(); }
  };
  function finish() {
    P.done = true;
    const t = Math.round(P.t), n = api.mistakes;
    const kinds = CL.done.map(m => m.act);
    $('doneText').textContent = 'Cloverleaf interchange: ' + kinds.filter(k => k === 'L').length + ' loop ramp(s), ' + kinds.filter(k => k === 'O').length + ' outer ramp(s), ' + kinds.filter(k => k === 'S').length + ' straight through' + (CL.wrong ? ', ' + CL.wrong + ' missed exit' + (CL.wrong > 1 ? 's' : '') + ' (new route)' : '') + '. Time ' + Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0') + '.';
    $('doneScore').textContent = n ? 'Finished with ' + n + (n === 1 ? ' mistake' : ' mistakes') + ' (−' + n + (n === 1 ? ' point' : ' points') + ')' : 'Finished with no mistakes (0 points). No rules broken!';
    $('doneScore').classList.toggle('neg', n > 0);
    api.fillList($('doneList')); $('doneList').hidden = !n;
    if (api.levelCard) api.levelCard();
    $('warn').hidden = true; $('mlist').hidden = true; $('done').hidden = false;
    api.beep(660, 0, 0.15, 0.1, 'sine'); api.beep(880, 0.16, 0.25, 0.1, 'sine');
  }
  function fwNameAt(dir, s) {     // the freeway you are on (by position), e.g. 'Freeway B SOUTH' or 'the curve from A EAST to B NORTH'
    const s1 = toD1(dir, s);
    if (s1 <= sSE0) return dir > 0 ? 'Freeway A EAST' : 'Freeway A WEST';
    if (s1 > sB0 && s1 <= sNW0) return dir > 0 ? 'Freeway B NORTH' : 'Freeway B SOUTH';
    if (s1 <= sB0) return dir > 0 ? 'the curve from A EAST to B NORTH' : 'the curve from B SOUTH to A WEST';
    return dir > 0 ? 'the curve from B NORTH to A EAST' : 'the curve from A WEST to B SOUTH';
  }
  CL.where = () => {
    if (!CL.active) return 'Cloverleaf interchange';
    if (!SN.road) return 'Cloverleaf';
    if (SN.road === FROAD) {
      const X = SN.ap, w = weaveOf(SN.dir, SN.s), xl = xlAt(SN.dir, SN.s);
      const where = w ? 'weave lane area' : xl ? (xl.kind === 'decel' ? 'exit lane' : 'merge lane') : 'freeway';
      void X;
      return 'Cloverleaf · ' + fwNameAt(SN.dir, SN.s) + ' · ' + where;
    }
    return 'Cloverleaf · ' + (SN.road.kind === 'loop' ? 'loop ramp' : SN.road.kind === 'outer' ? 'outer ramp' : 'on-ramp');
  };

  // ---------- HUD: GPS, limit, learner hint ----------
  function hintsOn() {
    if (CL.hintsOverride !== null) return CL.hintsOverride;
    const L2 = level(); if (L2) return L2.startsWith('learn');
    return !api.testMode();
  }
  function hintEl() {
    let el = $('clHint');
    if (!el) {
      const g = $('gps'); if (!g) return null;
      el = document.createElement('div'); el.id = 'clHint';
      el.style.cssText = 'order:3;width:100%;margin-top:2px;font-size:10px;line-height:1.15;color:#1b1f24;background:#ffd84a;border-radius:4px;padding:2px 4px;font-weight:700';
      g.insertBefore(el, $('gpsCount'));
    }
    return el;
  }
  function gpsNow() {
    const mv = CL.route[CL.k];
    let arrow = '↑', text = 'Follow the road', dist = '', bar = 0, hint = '';
    if (!SN.road) return { arrow, text, dist, bar, hint };
    if (SN.road !== FROAD) {
      const r = SN.road;
      if (r.kind === 'start') { arrow = '↖'; text = 'Speed up on the ramp, then MERGE onto Freeway A EAST'; dist = Math.max(0, Math.round(r.len - SN.s)) + ' m'; hint = 'Merge: signal left, mirror, shoulder check, match the speed of traffic, move into a gap.'; }
      else if (r.kind === 'loop') { arrow = '↻'; text = 'Loop ramp: 40 km/h. Then you join ' + apName(r.B); dist = Math.max(0, Math.round(r.len - SN.s)) + ' m'; hint = SN.s > r.len - 80 ? 'Weave ahead: cars on the freeway may move into your lane to exit. YIELD to them, then merge left.' : 'Keep it slow (40 km/h) all the way round the loop.'; }
      else { arrow = '↱'; text = 'Outer ramp (60 km/h) to ' + apName(r.B); dist = Math.max(0, Math.round(r.len - SN.s)) + ' m'; hint = SN.s > r.len - 120 ? 'Merge lane ahead: signal left, check, speed up, find a gap.' : 'Slow down in the exit lane, not on the freeway.'; }
      return { arrow, text, dist, bar, hint };
    }
    const lane = laneF(), n = nThru(SN.dir, SN.s), xl = xlAt(SN.dir, SN.s);
    if (xl && xl.kind === 'accel' && lane === n + 1) { arrow = '↖'; text = 'Merge left into ' + apName(xl.ap) + ' before the lane ends'; dist = Math.max(0, Math.round(dS(xl.s1, SN.s) + (xl.t1 || 0))) + ' m'; hint = 'Signal left, mirror, shoulder check, match speed, merge into a gap.'; return { arrow, text, dist, bar, hint }; }
    if (SN.enterWeave && lane === n + 1) { const w = SN.enterWeave; arrow = '↖'; text = 'Weave: yield to exiting cars, then merge left'; dist = Math.max(0, Math.round(dS(w.s1, SN.s))) + ' m'; hint = 'This lane ENDS at the next loop (EXIT ONLY). Let cars moving over to exit go first.'; return { arrow, text, dist, bar, hint }; }
    if (CL.k >= CL.route.length) {
      arrow = '⚑'; text = 'Finish: under the FINISH sign ahead';
      if (CL.finish && SN.dir === CL.finish.dir) dist = Math.max(0, Math.round(dS(CL.finish.s, SN.s))) + ' m';
      return { arrow, text, dist, bar, hint };
    }
    const X = SN.ap; if (!X) return { arrow, text, dist, bar, hint };
    const T = targetOf(X, mv.act);
    if (mv.act === 'O') {
      const r = RAMP['O' + X.id], a = dS(r.from.s, SN.s);
      arrow = '↗'; text = 'Exit ' + X.num + 'A: ' + apName(T) + ' (outer ramp)' + (a > 700 ? ': keep right' : ''); dist = a >= 1000 ? (a / 1000).toFixed(1) + ' km' : Math.max(0, Math.round(a)) + ' m';
      bar = clamp(100 - a / 15, 0, 100);
      if (a < -70 && lane !== n + 1) { text = 'Too late for Exit ' + X.num + 'A: keep going. The GPS will plan a new route'; dist = ''; bar = 0; }
      hint = lane === n + 1 ? 'You are in the exit lane: now slow down for the 60 km/h ramp.' : a < 700 ? 'Get into the right lane now. At the exit lane: mirror, shoulder check, signal right, move over.' : 'Exit on the right after ' + Math.round(a) + ' m. Keep right.';
    } else if (mv.act === 'L') {
      const a = dS(X.sc - X.w, SN.s);
      arrow = '↻'; text = 'Exit ' + X.num + 'B: ' + apName(T) + ' (loop ramp, past the bridge)'; dist = a >= 1000 ? (a / 1000).toFixed(1) + ' km' : Math.max(0, Math.round(a)) + ' m';
      bar = clamp(100 - a / 15, 0, 100);
      if (a < 0) { text = 'Exit ' + X.num + 'B: move right into the weave lane (EXIT ONLY)'; dist = Math.max(0, Math.round(dS(X.sc + X.w, SN.s))) + ' m'; }
      if (dS(SN.s, X.sc + X.w - 25) > 0 && lane !== n + 1) { text = 'Too late for Exit ' + X.num + 'B: keep going. The GPS will plan a new route'; dist = ''; }
      hint = lane === n + 1 ? 'Good: in the exit lane. Slow to 40 km/h before the loop. Cars coming in from the other loop yield to you.' : a < 0 ? 'Weave: mirror, shoulder check, signal right, move into the exit lane. Cars may be coming in from the loop there.' : a < 500 ? 'Keep right (lane ' + n + '). The exit lane starts where the first loop comes in.' : 'Your exit is the second one, after the bridge. Don\'t take the first exit (' + X.num + 'A).';
    } else {
      const a = dS(X.sc, SN.s);
      arrow = '↑'; text = 'Stay on ' + apName(X) + ' through the interchange'; dist = a >= 1000 ? (a / 1000).toFixed(1) + ' km' : Math.max(0, Math.round(a)) + ' m';
      hint = lane >= n ? 'Move left out of the right lane: it is busy with cars getting on and off.' : 'Stay in your lane through the interchange.';
    }
    return { arrow, text, dist, bar, hint };
  }
  // three GPS levels (Rory): the instruction now, 'Then: ...', 'After that: ...', announced as soon as the move before is done
  function moveWords(i) {
    const m = CL.moveAps[i];
    if (!m) return i >= CL.route.length ? 'Finish under the FINISH sign' : '';
    const X = m.X, T = m.T;
    if (m.act === 'O') return 'Exit ' + X.num + 'A to ' + apName(T) + ' (outer ramp, right)';
    if (m.act === 'L') return 'Exit ' + X.num + 'B to ' + apName(T) + ' (loop ramp, past the bridge)';
    return 'Stay on ' + apName(X) + ' through the interchange';
  }
  let gpsTick = 0;
  function gpsLines(g) {
    if (api.now - gpsTick > 0.5 || !CL.moveAps.length) { gpsTick = api.now; routePieces(); }
    const special = SN.road !== FROAD || g.arrow === '↖' || CL.k >= CL.route.length;   // on a ramp / merging: the next move is still to come
    const i0 = CL.k >= CL.route.length ? CL.route.length + 1 : special ? CL.k : CL.k + 1;
    const nx = moveWords(i0), th = i0 < CL.route.length ? moveWords(i0 + 1) : '';
    if (CL.k >= CL.route.length) return { next: SN.road !== FROAD || g.arrow === '↖' ? 'Then: Finish under the FINISH sign' : '', then: '' };
    return { next: nx ? 'Then: ' + nx : '', then: th ? 'After that: ' + th : '' };
  }
  function smallLine(id, order) {
    let el = $(id);
    if (!el) { const gp = $('gps'); if (!gp) return null; el = document.createElement('div'); el.id = id; el.style.cssText = 'order:' + order + ';width:100%;font-size:9.5px;line-height:1.1;color:#b9cbe2;font-weight:600'; gp.insertBefore(el, (id === 'gpsNext' && $('gpsThen')) || $('gpsCount')); }
    return el;
  }
  CL.hud = () => {
    const adv = advNow(), lb = document.querySelector('#limitBox small');
    $('limit').textContent = adv || LIMIT;
    $('limitBox').classList.toggle('advis', !!adv); $('limitBox').classList.remove('school');
    if (lb) lb.textContent = adv ? 'ADVISORY' : 'MAXIMUM';
    const g = gpsNow(), gl = P.done ? { next: '', then: '' } : gpsLines(g);
    CL.gps = { now: g.text, next: gl.next, then: gl.then, dist: g.dist, arrow: g.arrow };
    if (window.RR_GPS_SET) window.RR_GPS_SET(CL.gps);
    else {
      $('gpsArrow').textContent = g.arrow; $('gpsText').textContent = g.text; $('gpsDist').textContent = g.dist;
      const a = smallLine('gpsNext', 2), b = smallLine('gpsThen', 2);
      if (a && a.textContent !== gl.next) a.textContent = gl.next;
      if (b && b.textContent !== gl.then) b.textContent = gl.then;
    }
    $('gpsBar').style.width = g.bar + '%';
    $('gpsCount').textContent = 'Cloverleaf · move ' + Math.min(CL.k + 1, CL.route.length) + ' of ' + CL.route.length + (CL.wrong ? ' · new route' : '');
    const el = hintEl();
    if (el) { const h = hintsOn() && !P.done ? g.hint : ''; CL.hintText = h; if (el.textContent !== h) el.textContent = h; el.hidden = !h; }
  };

  // ---------- MAP (routemap.js calls window.RR_COUNTRY_MAP first: draw the interchange instead of the town) ----------
  const prevMap = window.RR_COUNTRY_MAP;
  window.RR_COUNTRY_MAP = (g, side, ov) => {
    if (!CL.active) return prevMap ? prevMap(g, side, ov) : false;
    const span = 2 * RL * 2 + 200, k = side / span, x0 = CX - span / 2, z0 = CZ - span / 2;
    const at = (x, z) => [(x - x0) * k, (z - z0) * k];
    g.fillStyle = '#2b4530'; g.fillRect(0, 0, side, side);
    g.lineCap = 'round'; g.lineJoin = 'round';
    const line = (pts, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); pts.forEach((p, i) => { const [x, y] = at(p[0], p[1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke(); };
    line(F.pts.concat([F.pts[0]]), Math.max(3, 40 * k), '#5b5e63');
    for (const r of RAMPS) line(r.path.pts, Math.max(2, 9 * k), '#6d7076');
    // A on top of B at the bridge
    line(F.pts.slice(IA1 - 40, IA1 + 40), Math.max(3, 40 * k), '#7a7d84');
    // the route
    const pcs = routePieces();
    g.strokeStyle = '#4da3ff'; g.lineWidth = Math.max(3, side * 0.008); g.beginPath();
    let first = true;
    for (const pc of pcs) for (const p of piecePts(pc, 12)) { const [x, y] = at(p[0], p[1]); if (first) { g.moveTo(x, y); first = false; } else g.lineTo(x, y); }
    g.stroke();
    // labels
    g.fillStyle = '#fff'; g.font = '800 ' + Math.round(side * 0.03) + 'px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    { const [x, y] = at(CX - 300, CZ - 40); g.fillText('A', x, y); const [x2, y2] = at(CX + 40, CZ + 300); g.fillText('B', x2, y2); }
    // finish / start
    const fin = CL.finish || CL.finishGuess;
    if (fin) { const p = fPt(fin.dir, fin.s, 8), [x, y] = at(p.x, p.z); g.fillStyle = '#2ecc71'; g.beginPath(); g.arc(x, y, side * 0.014, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 ' + Math.round(side * 0.024) + 'px system-ui,sans-serif'; g.fillText('FINISH', x, y - side * 0.03); }
    { const p = rampPose(START, 0), [x, y] = at(p.x, p.z); g.fillStyle = '#ffd84a'; g.font = '700 ' + Math.round(side * 0.024) + 'px system-ui,sans-serif'; g.fillText('START', x - side * 0.04, y); }
    // other cars
    g.fillStyle = 'rgba(235,235,235,.8)'; for (const c of CL.AIS) { const [x, y] = at(c.x, c.z); g.fillRect(x - 1.3, y - 1.3, 2.6, 2.6); }
    // the interchange, zoomed (inset)
    const iw = side * 0.36, ix = side - iw - side * 0.02, iy = side * 0.02, ik = iw / 1000;
    g.fillStyle = 'rgba(30,50,34,.95)'; g.fillRect(ix, iy, iw, iw); g.strokeStyle = '#cfd8e3'; g.lineWidth = 1.5; g.strokeRect(ix, iy, iw, iw);
    g.save(); g.beginPath(); g.rect(ix, iy, iw, iw); g.clip();
    const at2 = (x, z) => [ix + iw / 2 + (x - CX) * ik, iy + iw / 2 + (z - CZ) * ik];
    const line2 = (pts, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); pts.forEach((p, i) => { const [x, y] = at2(p[0], p[1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke(); };
    line2(F.pts.slice(IB0, IB0 + RL), 40 * ik, '#5b5e63');
    for (const r of RAMPS) if (r.kind !== 'start') line2(r.path.pts, 9 * ik, '#6d7076');
    line2(F.pts.slice(0, RL), 46 * ik, '#7a7d84');
    g.strokeStyle = '#4da3ff'; g.lineWidth = Math.max(2, side * 0.006); g.beginPath(); first = true;
    for (const pc of pcs) for (const p of piecePts(pc, 6)) { const [x, y] = at2(p[0], p[1]); if (first) { g.moveTo(x, y); first = false; } else g.lineTo(x, y); }
    g.stroke();
    { const [x, y] = at2(P.x, P.z); g.save(); g.translate(x, y); g.rotate(-P.h + Math.PI); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, -side * 0.018); g.lineTo(side * 0.012, side * 0.013); g.lineTo(-side * 0.012, side * 0.013); g.closePath(); g.fill(); g.restore(); }
    g.restore();
    g.fillStyle = '#cfd8e3'; g.font = '600 ' + Math.round(side * 0.02) + 'px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('the interchange (zoomed)', ix + iw / 2, iy + iw + side * 0.02);
    // you
    { const [x, y] = at(P.x, P.z); g.save(); g.translate(x, y); g.rotate(-P.h + Math.PI); g.fillStyle = '#4da3ff'; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, -side * 0.025); g.lineTo(side * 0.016, side * 0.018); g.lineTo(-side * 0.016, side * 0.018); g.closePath(); g.fill(); g.stroke(); g.restore(); }
    // the moves, in words
    g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = '700 ' + Math.round(side * 0.024) + 'px system-ui,sans-serif';
    let ty = side * 0.06; g.fillText('Moves:', side * 0.03, ty);
    CL.route.forEach((m, i) => { ty += side * 0.032; g.fillStyle = i < CL.k ? '#5be36b' : i === CL.k ? '#ffd84a' : '#cfd8e3'; g.fillText((i + 1) + '. ' + ACT_WORD[m.act] + (i < CL.k ? ' ✓' : ''), side * 0.03, ty); });
    g.fillStyle = '#cfd8e3'; g.font = '600 ' + Math.round(side * 0.022) + 'px system-ui,sans-serif'; g.fillText('Blue = your route · grey dots = other cars · A goes over B', side * 0.03, side - side * 0.03);
    return true;
  };

  // SCENARIO menu buttons with data-cl start this course
  document.querySelectorAll('[data-cl]').forEach(bt => bt.addEventListener('click', () => { api.start(); bt.blur(); }));

  // ---------- tests ----------
  CL.snap = (x, z, y = 0, height = 80, w = 1200, h = 800, tilt = 0.6) => {
    const r = api.renderer, cam = new THREE.PerspectiveCamera(55, w / h, 1, 3000);
    cam.position.set(x, y + height, z + height * tilt + 0.01); cam.lookAt(x, y, z);
    const fog = scene.fog, size = new THREE.Vector2(); r.getSize(size);
    scene.fog = null; r.setScissorTest(false); r.setSize(w, h, false); r.setViewport(0, 0, w, h);
    r.render(scene, cam);
    const url = r.domElement.toDataURL('image/png');
    scene.fog = fog; r.setSize(size.x, size.y, false);
    return url;
  };
  CL.state = () => SN;
  CL.inBox = (x, z) => x >= -2000 && x <= 2000 && z >= -9500 && z <= -5000;
  CL.fPt = fPt; CL.fY = fY; CL.eT = eT; CL.wx = wx; CL.laneC = laneC; CL.oX = oX; CL.rampPose = rampPose; CL.locateAll = locateAll; CL.roadsAt = roadsAt;
  CL.spawnF = spawnF; CL.spawnRamp = spawnRamp; CL.routePieces = routePieces; CL.piecePts = piecePts; CL.laneF = laneF; CL.goreAt = goreAt; CL.approachAt = approachAt; CL.track = track;
  // put the student on the freeway (dir, s, d) or a ramp (id, s): moving at v m/s
  CL.place = (where, s, d = null, v = 0) => {
    let p, road;
    if (where === 1 || where === -1) { const dd = d === null ? laneC(2) : d; p = fPt(where, s, dd); road = FROAD; SN.dir = where; SN.d = dd; SN.y = fY(where, s); }
    else { road = RAMP[where]; p = rampPose(road, s, d || 0); SN.y = p.y; SN.d = d || 0; SN.dir = 0; }
    SN.road = road; SN.s = s;
    Object.assign(P, { x: p.x, z: p.z, h: Math.atan2(p.fx, p.fz), v, wheel: 0 });
    if (v > 4) { P.hold = v; SN.moved = true; }
    SN.laneK = road === FROAD ? laneF() : 'R'; SN.rampIn = road === FROAD ? null : { road, committed: true };
    SAFE = [{ t: api.now - 2, x: P.x, z: P.z, h: P.h, road, s, dir: SN.dir, y: SN.y, d: SN.d }]; SN.graceT = api.now + 0.5;
    if (road === FROAD) SN.ap = approachAt(SN.dir, SN.s);
  };
  window.RR_CLOVER = CL;
  return CL;
}
