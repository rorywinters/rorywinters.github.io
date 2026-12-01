// ==========================================================
//  ROAD READY - MULTI-LANE HIGHWAY - V1
//  Course: 'Highway: multi-lane' (?course=highway, SCENARIO = 'highway').
//  A divided rural freeway in its own map box (x -9000 to -6000, z -4000 to 4000; HWY.inBox tests exactly that box).
//  The freeway runs north-south along z with gentle curves (radius about 1.7 km and up), 100 km/h (Manitoba).
//  Cross-section (d = metres right of the median centre for northbound traffic, the student's direction):
//    concrete median barrier (d -0.45..0.45), paved left shoulders, solid YELLOW left (median) line at d 2.6,
//    3 lanes of 3.7 m with dashed white lines (3 m dash, 9 m gap), solid WHITE right edge line, 3 m right shoulder.
//    A 4th lane (on the right) exists only in three places: the on-ramp ACCELERATION lane, an ADDED lane
//    (from a second on-ramp) that ends with a LANE DROP ('RIGHT LANE ENDS' / 'MERGE LEFT'), and the exit
//    DECELERATION lane. Southbound: 3 lanes with its own traffic on the other side of the barrier.
//  The drive (about 4 to 5 minutes, the GPS on the dash gives each step):
//    1. Start on the ON-RAMP (stopped). Speed up on the ramp and in the acceleration lane, signal LEFT,
//       mirror + shoulder check (LOOK LEFT twice = shoulder check in this sim), match speed, merge into a gap.
//       Traffic in the right lane comes with gaps of 4 to 10 seconds (Rory's rule; Learner 6-10, Road test 4-8).
//    2. A SLOW TRANSPORT TRUCK (70 km/h) in the right lane: change lanes left to pass, then come back right
//       (keep right except to pass).
//    3. A car stopped on the right shoulder with its HAZARDS on and a tow truck with amber lights: move over a
//       lane (or, if you can't, slow to 60 km/h).
//    4. A lane is ADDED on the right (keep right: move into it), then it ENDS: signal left and merge.
//    5. EXIT 14: get into the right lane early, signal right, move into the DECELERATION lane BEFORE you slow,
//       obey the ramp's 50 km/h advisory curve sign, stop at the STOP sign at the end of the ramp. Finish.
//  AI traffic: cars, pickups and transport trucks in all 3 lanes each way, varied speeds (faster on the left),
//  car-following (IDM) so they brake if you cut in, signalled lane changes (pass slower cars, keep right,
//  move over for the stopped car). New cars are never put where you can see them: only 420 m or more
//  ahead or 280 m or more behind (camera range 400 m, fog 180 m, mirrors 250 m), never within 40 m.
//  The car gets a little extra pull on this course only so it can reach 100 km/h (sim.js tops out near 94).
//  MISTAKES (sim.js mistake(): -1 point, same one not recounted for 6 s; short title + one plain sentence):
//   NO SIGNAL · NO SHOULDER CHECK · NO MIRROR CHECK · CUT IN TOO CLOSE · FOLLOWING TOO CLOSE · SPEEDING ·
//   TOO SLOW · STAYED IN THE LEFT LANE · PASSED ON THE RIGHT · DROVE ON THE SHOULDER ·
//   CROSSED THE SOLID WHITE LINE · STOPPED ON THE HIGHWAY · RAN OUT OF THE MERGE LANE ·
//   DIDN'T MERGE BEFORE THE LANE ENDED · SLOWED DOWN ON THE HIGHWAY (before the exit lane) ·
//   DIDN'T MOVE OVER · TOO FAST ON THE RAMP · STRADDLING LANES · RAN THE STOP SIGN · MISSED THE EXIT ·
//   CRASH / HIT THE MEDIAN BARRIER / LEFT THE ROAD (put back) · WRONG SIDE OF THE ROAD ·
//   NO SEATBELT · NO HEADLIGHTS · COULDN'T SEE THE ROAD · HIGH BEAMS NOT DIMMED (Road test, night).
//  sim.js calls makeHighway(api) once (hooks marked 'HWY'), then HWY.reset() / HWY.stop() from reset(),
//  HWY.step(dt) every sim step while HWY.active, HWY.hud() after hud(), HWY.where() for the mistakes list.
//  window.RR_HWY = HWY (tests: place(), bot, spawn(), state()).
//  Units: metres, seconds. x = east, z = south, y = up (same as sim.js). Heading h: forward = (sin h, cos h).
//
//  SOURCES (MPI Driver's Handbook, https://apps.mpi.mb.ca/comms/drivershandbook/ ; written from memory,
//  no web access while building; every 'CHECK:' needs Rory to confirm):
//   - Highway driving / Entering a freeway: use the acceleration lane to match the speed of traffic, signal,
//     check mirrors and blind spot (shoulder check), merge into a safe gap; do not stop in the acceleration
//     lane unless traffic is very heavy. CHECK: the handbook's exact wording about stopping on the ramp.
//   - Leaving a freeway: move to the right lane well before the exit, signal, move into the deceleration
//     lane, and slow down in the deceleration lane, not on the highway. Ramp speed advisory signs (yellow).
//   - Changing lanes: signal, mirror, shoulder check, one lane at a time, cancel the signal after.
//   - Keep right except to pass; pass on the left. CHECK: Manitoba allows passing on the right on a
//     multi-lane road when it is safe; here it counts as a mistake only when you overtake a car in a lane
//     to your LEFT at least 10 km/h faster than it (Rory's list).
//   - Following distance: at least 2 seconds in good conditions, more in rain or at night (3 s used here
//     in rain). CHECK: the handbook's numbers (2 s, and the bad-weather number).
//   - Slow down, move over (Highway Traffic Act): emergency vehicles and tow trucks with flashing lights
//     stopped on the road or shoulder: slow to 60 km/h where the limit is 80 or more (40 where less) and
//     move over a lane if it is safe. CHECK: whether Manitoba requires BOTH slowing and moving over.
//   - Lane ends / merge: the driver in the ending lane yields and merges into a gap. Sign wording
//     'RIGHT LANE ENDS' and 'MERGE LEFT' from the brief. CHECK: Manitoba sign designs.
//   - Line colours: yellow on the left edge of a divided highway (median side), white right edge, white
//     dashed lane lines (3 m line, 9 m gap). CHECK: dash/gap lengths and the ramp's left-edge colour.
//   - Speed limit 100 km/h on divided rural highways (Manitoba). Minimum speed: not posted; too slow
//     (here under 80 km/h with a clear road for 6 s) can be dangerous. CHECK: the threshold.
//   - High beams: dim within 450 m of oncoming vehicles and 60 m when following (same as sim.js).
// ==========================================================
import * as THREE from 'three';

// HWY: road height in this course's box (the highway is flat)
export function hwyY() { return 0; }

export function makeHighway(api) {
  const { scene, P } = api;
  const $ = (id) => document.getElementById(id);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const sstep = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const kmh = () => Math.abs(P.v) * 3.6;
  const BOX = { x0: -9000, x1: -6000, z0: -4000, z1: 4000 };

  // ---------- cross-section and the course plan (s = metres along the northbound road) ----------
  const LW = 3.7, Y = 2.6, EDGE0 = Y + 3 * LW, SHO = 3.0, BAR = 0.45;
  const laneC = (i) => Y + LW * (i + 0.5);
  const LIMIT = 100, ADVIS = 50;
  const A0 = 480, A1 = 860, A2 = 950;                    // on-ramp joins at A0; acceleration lane full to A1, taper to A2
  const SV = 3100;                                        // stopped car on the shoulder (tow truck 14 m behind it)
  const ADD0 = 3700, ADD1 = 4600, ADD2 = 4700;            // added lane (2nd on-ramp joins at ADD0), lane drop taper ADD1..ADD2
  const EX0 = 5650, EX1 = 5730, EX_D = 5950;              // exit lane taper EX0..EX1, full to EX_D where the ramp leaves
  const SEG3 = [{ a: A0, b: A0, c: A1, e: A2, k: 'acc' }, { a: ADD0, b: ADD0, c: ADD1, e: ADD2, k: 'add' }, { a: EX0, b: EX1, c: EX_D, e: EX_D, k: 'dec' }];
  function w3(s) {
    for (const g of SEG3) {
      if (s < g.a || s > g.e) continue;
      if (s < g.b) return LW * (s - g.a) / (g.b - g.a);
      if (s <= g.c) return LW;
      return LW * (g.e - s) / (g.e - g.c);
    }
    return 0;
  }
  const edgeR = (s) => EDGE0 + w3(s);

  // ---------- the centre line (median), sampled every 1 m of z ----------
  const Z_N = 3950, NSAMP = 7901;
  const X = (z) => -7500 + 200 * Math.sin(z / 900) + 40 * Math.sin(z / 350 + 1);
  const Xd = (z) => 200 / 900 * Math.cos(z / 900) + 40 / 350 * Math.cos(z / 350 + 1);
  const CX = new Float64Array(NSAMP), CZ = new Float64Array(NSAMP), TX = new Float64Array(NSAMP), TZ = new Float64Array(NSAMP), SS = new Float64Array(NSAMP);
  for (let k = 0; k < NSAMP; k++) {
    const z = Z_N - k, dx = -Xd(z), n = Math.hypot(dx, 1);
    CX[k] = X(z); CZ[k] = z; TX[k] = dx / n; TZ[k] = -1 / n;
    if (k) SS[k] = SS[k - 1] + Math.hypot(CX[k] - CX[k - 1], CZ[k] - CZ[k - 1]);
  }
  const L = SS[NSAMP - 1];
  function kAt(s) { let lo = 0, hi = NSAMP - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (SS[m] <= s) lo = m; else hi = m; } return lo; }
  // world point at (s, d): d > 0 = east of the median (the student's side)
  function W(s, d) { const k = kAt(clamp(s, 0, L)), f = s - SS[k]; return [CX[k] + TX[k] * f - TZ[k] * d, CZ[k] + TZ[k] * f + TX[k] * d]; }
  function tanAt(s) { const k = kAt(clamp(s, 0, L)); return [TX[k], TZ[k]]; }
  const headN = (s) => { const t = tanAt(s); return Math.atan2(t[0], t[1]); };     // heading of northbound travel at s
  function locate(x, z) {        // -> { s, d } on the main road (s can be < 0 or > L off the ends)
    let k = clamp(Math.round(Z_N - z), 0, NSAMP - 1);
    for (let it = 0; it < 3; it++) {
      const ds = (x - CX[k]) * TX[k] + (z - CZ[k]) * TZ[k];
      const k2 = clamp(k + Math.round(ds / 1.02), 0, NSAMP - 1); if (k2 === k) break; k = k2;
    }
    const dx = x - CX[k], dz = z - CZ[k];
    return { s: SS[k] + dx * TX[k] + dz * TZ[k], d: -dx * TZ[k] + dz * TX[k] };
  }

  // ---------- ramps and side roads: ribbons (world polylines) ----------
  // a ribbon is built by driving a 'program' of [length, curvature] pieces (curvature > 0 = turning right)
  function program(x, z, h, prog, step = 2) {
    const pts = [[x, z]];
    for (const [len, kap] of prog) {
      const n = Math.max(1, Math.round(len / step)), du = len / n;
      for (let i = 0; i < n; i++) { h -= kap * du / 2; x += Math.sin(h) * du; z += Math.cos(h) * du; h -= kap * du / 2; pts.push([x, z]); }
    }
    return { pts, h };
  }
  function ribbon(name, pts, o) {
    const n = pts.length, u = [0], tx = [], tz = [];
    for (let i = 1; i < n; i++) u.push(u[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], m = Math.hypot(b[0] - a[0], b[1] - a[1]); tx.push((b[0] - a[0]) / m); tz.push((b[1] - a[1]) / m); }
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (const [x, z] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    return Object.assign({ name, pts, u, tx, tz, len: u[n - 1], bb: [x0 - 12, x1 + 12, z0 - 12, z1 + 12], laneL: -1.9, laneR: 1.9, pavL: -2.9, pavR: 3.9 }, o || {});
  }
  function onRib(r, x, z) {        // -> { u, w } (w > 0 = right of the ribbon's direction) or null if far
    if (x < r.bb[0] || x > r.bb[1] || z < r.bb[2] || z > r.bb[3]) return null;
    let best = null;
    for (let i = 0; i < r.pts.length - 1; i++) {
      const a = r.pts[i], b = r.pts[i + 1], ex = b[0] - a[0], ez = b[1] - a[1], l2 = ex * ex + ez * ez;
      const t = clamp(((x - a[0]) * ex + (z - a[1]) * ez) / l2, 0, 1), px = a[0] + ex * t, pz = a[1] + ez * t, dd = Math.hypot(x - px, z - pz);
      if (!best || dd < best.dist) best = { dist: dd, u: r.u[i] + t * Math.sqrt(l2), w: 0, i };
    }
    // sign of w: + = to the right of travel. right of (fx, fz) is (-fz, fx)
    if (best) { const a = r.pts[best.i], b = r.pts[best.i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), fx = (b[0] - a[0]) / l, fz = (b[1] - a[1]) / l; best.w = (x - a[0]) * -fz + (z - a[1]) * fx; }
    return best;
  }
  const ribAt = (r, u) => {          // point and heading at distance u along a ribbon
    u = clamp(u, 0, r.len); let i = 0; while (i < r.pts.length - 2 && r.u[i + 1] < u) i++;
    const a = r.pts[i], b = r.pts[i + 1], t = (u - r.u[i]) / Math.max(1e-6, r.u[i + 1] - r.u[i]);
    return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, h: Math.atan2(b[0] - a[0], b[1] - a[1]) };
  };
  const d3 = laneC(3);
  // ON-RAMP: built backward from where it joins lane 4 (the acceleration lane) at A0
  function rampBack(sJoin, prog) {
    const [x, z] = W(sJoin, d3), h = headN(sJoin) + Math.PI;
    const r = program(x, z, h, prog); r.pts.reverse(); return r.pts;
  }
  const ON_PROG = [[70, 0], [100, -1 / 300], [60, 0], [70 * (Math.PI / 2 - 1 / 3), -1 / 70], [70, 0]];
  const RAMP_ON = ribbon('on', rampBack(A0, ON_PROG), { join: true });
  const RAMP_ADD = ribbon('add', rampBack(ADD0, ON_PROG), { join: true });
  // EXIT ramp: leaves lane 4 at EX_D, curves away, then a 70 m radius right-hand curve (50 km/h advisory), stop sign
  const EXP = program(...W(EX_D, d3), headN(EX_D), [[40, 0], [100, 1 / 300], [60, 0], [70 * (Math.PI / 2 - 1 / 3), 1 / 70], [95, 0]]);
  const RAMP_EX = ribbon('exit', EXP.pts, {});
  RAMP_EX.uC0 = 200; RAMP_EX.uC1 = 200 + 70 * (Math.PI / 2 - 1 / 3); RAMP_EX.uSign = RAMP_EX.uC0 - 75;
  RAMP_EX.uStop = RAMP_EX.len - 6;        // stop line 6 m before the frontage road's edge
  // frontage roads (two-way, 9 m) where the ramps start and end
  function frontage(r, atStart) {
    const p = atStart ? ribAt(r, 0) : ribAt(r, r.len), f = [Math.sin(p.h), Math.cos(p.h)], back = atStart ? -1 : 1;
    const cx = p.x + f[0] * back * 4.5, cz = p.z + f[1] * back * 4.5, side = [-f[1], f[0]];
    return ribbon('front', [[cx - side[0] * 260, cz - side[1] * 260], [cx + side[0] * 260, cz + side[1] * 260]], { laneL: -4.5, laneR: 4.5, pavL: -5.5, pavR: 5.5, two: true });
  }
  const FRONT = [frontage(RAMP_ON, true), frontage(RAMP_ADD, true), frontage(RAMP_EX, false)];
  const RIBS = [RAMP_ON, RAMP_ADD, RAMP_EX, ...FRONT];
  // extend the ramps a little into the frontage roads so the pavement joins
  const START_U = 70 + 70 * (Math.PI / 2 - 1 / 3) + 10;    // the student starts on the on-ramp just after its curve

  // ---------- static scene: merged, vertex-coloured, in chunks of 400 m (phones: frustum culling + few draw calls) ----------
  const root = new THREE.Group(); root.name = 'highway'; scene.add(root);
  const vcMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const CH = new Map();
  const chunkOf = (x, z) => Math.floor((z - BOX.z0) / 400) * 10 + Math.floor((x - BOX.x0) / 1000);
  const getCh = (k) => { if (!CH.has(k)) CH.set(k, { pos: [], nor: [], col: [] }); return CH.get(k); };
  const C = new THREE.Color();
  function tri(c, a, b, d, n, color) {
    C.set(color);
    for (const p of [a, b, d]) { c.pos.push(p[0], p[1], p[2]); c.nor.push(n[0], n[1], n[2]); c.col.push(C.r, C.g, C.b); }
  }
  function quad(a, b, c2, d, color, flat = true) {
    const ch = getCh(chunkOf((a[0] + c2[0]) / 2, (a[2] + c2[2]) / 2));
    let n = [0, 1, 0];
    if (flat && (b[2] - a[2]) * (c2[0] - a[0]) - (b[0] - a[0]) * (c2[2] - a[2]) < 0) { const t = b; b = d; d = t; }   // wind it to face up (DoubleSide flips the normal of a face seen from below)
    if (!flat) { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]; n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const m = Math.hypot(...n) || 1; n = n.map(q => q / m); }
    tri(ch, a, b, c2, n, color); tri(ch, a, c2, d, n, color);
  }
  function addGeo(geo, color) {
    const g = geo.index ? geo.toNonIndexed() : geo; g.computeVertexNormals();
    const p = g.attributes.position.array, n = g.attributes.normal.array; C.set(color);
    let mx = 0, mz = 0; for (let i = 0; i < p.length; i += 3) { mx += p[i]; mz += p[i + 2]; }
    const ch = getCh(chunkOf(mx / (p.length / 3), mz / (p.length / 3)));
    for (let i = 0; i < p.length; i++) { ch.pos.push(p[i]); ch.nor.push(n[i]); }
    for (let i = 0; i < p.length / 3; i++) ch.col.push(C.r, C.g, C.b);
    if (g !== geo) g.dispose(); geo.dispose();
  }
  // a strip along the main road between d = fa(s) and fb(s)
  function strip(s0, s1, fa, fb, y, color, step = 8) {
    const n = Math.max(1, Math.ceil((s1 - s0) / step));
    for (let i = 0; i < n; i++) {
      const a = s0 + (s1 - s0) * i / n, b = s0 + (s1 - s0) * (i + 1) / n;
      const pa = W(a, fa(a)), pb = W(b, fa(b)), qb = W(b, fb(b)), qa = W(a, fb(a));
      quad([pa[0], y, pa[1]], [pb[0], y, pb[1]], [qb[0], y, qb[1]], [qa[0], y, qa[1]], color);
    }
  }
  const K = (v) => () => v;
  function line(s0, s1, fd, wid, color, dash = 0, gap = 0, y = 0.06, only = null) {
    if (!dash) { strip(s0, s1, (s) => fd(s) - wid / 2, (s) => fd(s) + wid / 2, y, color, 6); return; }
    for (let s = s0; s < s1; s += dash + gap) { const e = Math.min(s1, s + dash); if (!only || only(s)) strip(s, e, (q) => fd(q) - wid / 2, (q) => fd(q) + wid / 2, y, color, dash); }
  }
  // ribbon strips
  function ribStrip(r, u0, u1, wa, wb, y, color) {
    for (let i = 0; i < r.pts.length - 1; i++) {
      if (r.u[i + 1] < u0 || r.u[i] > u1) continue;
      const P0 = r.pts[i], P1 = r.pts[i + 1];
      const n0 = [-r.tz[i], r.tx[i]], n1 = [-r.tz[i + 1], r.tx[i + 1]];
      const a = [P0[0] + n0[0] * wa, y, P0[1] + n0[1] * wa], b = [P1[0] + n1[0] * wa, y, P1[1] + n1[1] * wa];
      const c2 = [P1[0] + n1[0] * wb, y, P1[1] + n1[1] * wb], d = [P0[0] + n0[0] * wb, y, P0[1] + n0[1] * wb];
      quad(a, b, c2, d, color);
    }
  }
  const COL = { asph: 0x3b3d42, shoulder: 0x5b5d61, white: 0xf0f0f0, yellow: 0xf2c230, barrier: 0xb8b5ad, grass: 0x8a9a52, field: 0xb7a35f, field2: 0x6f8f3e,
    trunk: 0x5e4630, post: 0x8a8f96, deck: 0x9c9a94, green: 0x1e6b3a };
  function build() {
    // ground (exactly the course box) with a few big fields
    const gnd = new THREE.Mesh(new THREE.PlaneGeometry(BOX.x1 - BOX.x0, BOX.z1 - BOX.z0), new THREE.MeshLambertMaterial({ color: COL.grass, side: THREE.DoubleSide }));   // double: the mirrors flip faces
    gnd.rotation.x = -Math.PI / 2; gnd.position.set((BOX.x0 + BOX.x1) / 2, -0.01, (BOX.z0 + BOX.z1) / 2); root.add(gnd);
    for (let s = 0; s < L; s += 400) for (const sd of [-1, 1]) {
      if (Math.random() < 0.35) continue;
      strip(s + 10, s + 390, K(sd * 55), K(sd * rnd(300, 600)), 0.004, pick([COL.field, COL.field2, 0x9aa85a]), 40);
    }
    // ---- main road: both carriageways ----
    strip(0, L, K(-Y), K(Y), 0.025, COL.shoulder, 10);                          // paved median shoulders
    strip(0, L, K(Y), edgeR, 0.02, COL.asph, 8);                                  // northbound lanes (with the 4th lane where there is one)
    strip(0, L, edgeR, (s) => edgeR(s) + SHO, 0.025, COL.shoulder, 8);            // northbound right shoulder
    strip(0, L, K(-EDGE0), K(-Y), 0.02, COL.asph, 10);                            // southbound lanes
    strip(0, L, K(-EDGE0 - SHO), K(-EDGE0), 0.025, COL.shoulder, 10);
    // lines
    line(0, L, K(Y + 0.15), 0.15, COL.yellow); line(0, L, K(-Y - 0.15), 0.15, COL.yellow);
    line(0, L, (s) => edgeR(s) - 0.15, 0.15, COL.white); line(0, L, K(-EDGE0 + 0.15), 0.15, COL.white);
    for (const k of [1, 2]) { line(0, L, K(Y + LW * k), 0.15, COL.white, 3, 9); line(0, L, K(-Y - LW * k), 0.15, COL.white, 3, 9); }
    for (const g of SEG3) line(g.b, g.c, K(EDGE0), 0.2, COL.white, g.k === 'add' ? 3 : 1.5, g.k === 'add' ? 9 : 3);   // the 4th lane's line
    // median barrier (jersey shape)
    const prof = [[-BAR, 0], [-0.25, 0.28], [-0.15, 0.85], [0.15, 0.85], [0.25, 0.28], [BAR, 0]];
    for (let s = 0; s < L; s += 10) {
      const e = Math.min(L, s + 10);
      for (let i = 0; i < prof.length - 1; i++) {
        const [da, ya] = prof[i], [db, yb] = prof[i + 1], p1 = W(s, da), p2 = W(e, da), p3 = W(e, db), p4 = W(s, db);
        quad([p1[0], ya, p1[1]], [p2[0], ya, p2[1]], [p3[0], yb, p3[1]], [p4[0], yb, p4[1]], i === 2 ? 0xcfccc4 : COL.barrier, false);
      }
    }
    // ---- ramps and frontage roads ----
    for (const r of RIBS) {
      const ext = r.two ? 0 : 3;
      ribStrip(r, 0, r.len + ext, r.pavL, r.laneL, 0.03, COL.shoulder);
      ribStrip(r, 0, r.len + ext, r.laneR, r.pavR, 0.03, COL.shoulder);
      ribStrip(r, 0, r.len + ext, r.laneL, r.laneR, 0.035, COL.asph);
      if (r.two) { ribStrip(r, 0, r.len, -0.08, 0.08, 0.07, COL.yellow); ribStrip(r, 0, r.len, 4.25, 4.4, 0.07, COL.white); ribStrip(r, 0, r.len, -4.4, -4.25, 0.07, COL.white); continue; }
      // right edge white; left edge: white where the ramp runs beside the highway (the gore), yellow elsewhere
      const sepAt = (u) => { const p = ribAt(r, u); return locate(p.x, p.z).d - d3; };
      const uEnd = r.name === 'exit' ? r.uStop : r.len;
      ribStrip(r, 0, uEnd, 1.75, 1.9, 0.07, COL.white);
      for (let u = 0; u < uEnd; u += 6) {
        const sep = sepAt(u + 3); if (sep < 0.6) continue;      // on top of the highway's own edge line
        ribStrip(r, u, Math.min(uEnd, u + 6), -1.9, -1.75, 0.07, sep < 14 ? COL.white : COL.yellow);
      }
      if (r.name === 'exit') ribStrip(r, r.uStop, r.uStop + 0.6, -1.9, 1.9, 0.075, COL.white);    // stop line
    }
    // ---- trees: shelterbelts and clumps, well off the road ----
    const trunkG = (x, z, h) => new THREE.CylinderGeometry(0.18, 0.22, h, 5).translate(x, h / 2, z);
    const crownG = (x, z, h, r) => new THREE.ConeGeometry(r, h, 6).translate(x, h / 2 + 1.6, z);
    const leaf = [0x3f6b30, 0x4a7a36, 0x355f2c, 0x5a7d3a];
    const treeOk = (x, z) => { const q = locate(x, z); if (Math.abs(q.d) < 40) return false; for (const r of RIBS) { const o = onRib(r, x, z); if (o && Math.abs(o.w) < 22 && o.u > -5 && o.u < r.len + 5) return false; } return x > BOX.x0 + 5 && x < BOX.x1 - 5; };
    for (let s = 60; s < L; s += 260) for (const sd of [-1, 1]) {
      if (Math.random() < 0.45) continue;
      const row = Math.random() < 0.5, d0 = sd * rnd(60, 160);
      for (let k = 0; k < 14; k++) {
        const [x, z] = row ? W(s + k * 7, d0) : W(s + rnd(-25, 25), d0 + sd * rnd(0, 40)); if (!treeOk(x, z)) continue;
        const h = rnd(6, 11); addGeo(trunkG(x, z, 2), COL.trunk); addGeo(crownG(x, z, h, rnd(1.8, 3)), pick(leaf));
      }
    }
    // a few farmyards (house, barn, bins)
    for (const s of [1400, 2600, 4300, 5300, 6900]) {
      const sd = s === 4300 ? -1 : 1, [x, z] = W(s, sd * rnd(170, 260)), ry = rnd(0, Math.PI);
      if (!treeOk(x, z)) continue;
      addGeo(new THREE.BoxGeometry(9, 5, 7).rotateY(ry).translate(x, 2.5, z), 0xd9d2c0);
      addGeo(new THREE.BoxGeometry(14, 7, 10).rotateY(ry).translate(x + 22, 3.5, z + 8), 0x8c2f24);
      for (let b = 0; b < 3; b++) addGeo(new THREE.CylinderGeometry(2.4, 2.4, 6, 10).translate(x - 14 + b * 5.5, 3, z - 14), 0xb9bec4);
    }
    // ---- two overpasses (a side road over the highway): deck, girders, piers in the median and beyond the shoulders ----
    for (const s of [1900, 5000]) {
      const h = headN(s), w = 9, deckY = 6.2;
      const at = (d) => W(s, d);
      for (const d of [-21, 0, 21]) { const [x, z] = at(d); addGeo(new THREE.BoxGeometry(1.0, deckY, w - 1).rotateY(h).translate(x, deckY / 2, z), 0xa8a49b); }
      const [xm, zm] = at(0);
      addGeo(new THREE.BoxGeometry(56, 1.2, w).rotateY(h).translate(xm, deckY + 0.6, zm), COL.deck);
      addGeo(new THREE.BoxGeometry(56, 0.9, 0.3).rotateY(h).translate(...(() => { const p = W(s + w / 2, 0); return [p[0], deckY + 1.6, p[1]]; })()), 0xbdb9b0);
      addGeo(new THREE.BoxGeometry(56, 0.9, 0.3).rotateY(h).translate(...(() => { const p = W(s - w / 2, 0); return [p[0], deckY + 1.6, p[1]]; })()), 0xbdb9b0);
      for (const sd of [-1, 1]) {     // embankments down to the ground
        for (let k = 0; k < 8; k++) {
          const da = sd * (28 + k * 10), db = sd * (28 + (k + 1) * 10), ya = deckY + 1.2 - k * (deckY + 1.2) / 8, yb = deckY + 1.2 - (k + 1) * (deckY + 1.2) / 8;
          const p1 = W(s - w / 2 - 2, da), p2 = W(s + w / 2 + 2, da), p3 = W(s + w / 2 + 2, db), p4 = W(s - w / 2 - 2, db);
          quad([p1[0], ya, p1[1]], [p2[0], ya, p2[1]], [p3[0], yb, p3[1]], [p4[0], yb, p4[1]], 0x6e7a4a, false);
          const r1 = W(s - w / 2 + 0.5, da), r2 = W(s + w / 2 - 0.5, da), r3 = W(s + w / 2 - 0.5, db), r4 = W(s - w / 2 + 0.5, db);
          quad([r1[0], ya + 0.05, r1[1]], [r2[0], ya + 0.05, r2[1]], [r3[0], yb + 0.05, r3[1]], [r4[0], yb + 0.05, r4[1]], COL.asph, false);
        }
        const pa = W(s - w / 2 - 2, sd * 28), pb = W(s + w / 2 + 2, sd * 28);
        quad([pa[0], 0, pa[1]], [pb[0], 0, pb[1]], [pb[0], deckY + 1.2, pb[1]], [pa[0], deckY + 1.2, pa[1]], 0xa8a49b, false);   // abutment wall
      }
    }
    // chunks -> meshes
    for (const c of CH.values()) {
      if (!c.pos.length) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(c.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(c.nor, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(c.col, 3)); g.computeBoundingSphere();
      root.add(new THREE.Mesh(g, vcMat));
    }
    CH.clear();
  }
  build();

  // ---------- signs ----------
  const tex = (w, h, draw) => api.canvasTex(w, h, draw);
  const sMat = (t) => new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide });
  const postMat = new THREE.MeshLambertMaterial({ color: COL.post }), backMat = new THREE.MeshLambertMaterial({ color: 0x7d8187 });
  function txt(g, t, x, y, px, col = '#fff', wt = 'bold') { g.fillStyle = col; g.font = wt + ' ' + px + 'px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); }
  function arrow(g, x, y, ang, len, col = '#fff', wid = 12) {
    g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = wid; g.lineCap = 'round';
    g.beginPath(); g.moveTo(0, len / 2); g.lineTo(0, -len / 2 + 18); g.stroke();
    g.beginPath(); g.moveTo(0, -len / 2 - 4); g.lineTo(-18, -len / 2 + 22); g.lineTo(18, -len / 2 + 22); g.closePath(); g.fill(); g.restore();
  }
  const green = (lines, arr) => sMat(tex(512, 256, (g, w, h) => {
    g.fillStyle = '#1e6b3a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16);
    lines.forEach(([t, px, y]) => txt(g, t, w / 2 - (arr ? 40 : 0), y, px));
    if (arr) arrow(g, w - 70, h / 2 + 10, Math.PI / 4, 110);
  }));
  const diamond = (draw) => sMat(tex(256, 256, (g, w, h) => {
    g.fillStyle = '#f5c400'; g.beginPath(); g.moveTo(w / 2, 4); g.lineTo(w - 4, h / 2); g.lineTo(w / 2, h - 4); g.lineTo(4, h / 2); g.closePath(); g.fill();
    g.strokeStyle = '#111'; g.lineWidth = 7; g.beginPath(); g.moveTo(w / 2, 16); g.lineTo(w - 16, h / 2); g.lineTo(w / 2, h - 16); g.lineTo(16, h / 2); g.closePath(); g.stroke();
    draw(g, w, h);
  }));
  const rect = (lines, draw) => sMat(tex(256, 320, (g, w, h) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16);
    lines.forEach(([t, px, y]) => txt(g, t, w / 2, y, px, '#111')); if (draw) draw(g, w, h);
  }));
  const SG = {
    max100: rect([['MAXIMUM', 34, 60], ['100', 120, 170], ['km/h', 34, 270]]),
    merge: diamond((g, w, h) => { g.strokeStyle = '#111'; g.lineWidth = 16; g.beginPath(); g.moveTo(110, 200); g.lineTo(110, 60); g.stroke(); g.beginPath(); g.moveTo(170, 190); g.quadraticCurveTo(160, 130, 116, 110); g.stroke(); g.fillStyle = '#111'; g.beginPath(); g.moveTo(110, 42); g.lineTo(88, 78); g.lineTo(132, 78); g.fill(); }),
    added: diamond((g, w, h) => { g.strokeStyle = '#111'; g.lineWidth = 16; g.beginPath(); g.moveTo(100, 200); g.lineTo(100, 70); g.moveTo(165, 200); g.quadraticCurveTo(160, 130, 150, 70); g.stroke(); g.fillStyle = '#111'; for (const xx of [100, 150]) { g.beginPath(); g.moveTo(xx, 48); g.lineTo(xx - 22, 82); g.lineTo(xx + 22, 82); g.fill(); } }),
    laneEnds: diamond((g, w, h) => { g.strokeStyle = '#111'; g.lineWidth = 14; g.beginPath(); g.moveTo(100, 210); g.lineTo(100, 50); g.moveTo(160, 210); g.lineTo(160, 140); g.quadraticCurveTo(160, 100, 118, 70); g.stroke(); }),
    rightEnds: rect([['RIGHT', 46, 90], ['LANE', 46, 160], ['ENDS', 46, 230]]),
    mergeLeft: rect([['MERGE', 46, 70], ['LEFT', 46, 130]], (g) => arrow(g, 128, 230, -Math.PI / 2, 130, '#111', 16)),
    curve50: diamond((g) => { g.strokeStyle = '#111'; g.lineWidth = 18; g.beginPath(); g.moveTo(100, 210); g.lineTo(100, 140); g.quadraticCurveTo(100, 90, 160, 80); g.stroke(); g.fillStyle = '#111'; g.beginPath(); g.moveTo(190, 80); g.lineTo(150, 54); g.lineTo(150, 106); g.fill(); }),
    adv50: sMat(tex(256, 160, (g, w, h) => { g.fillStyle = '#f5c400'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 7; g.strokeRect(8, 8, w - 16, h - 16); txt(g, '50 km/h', w / 2, h / 2 + 2, 64, '#111'); })),
    city: green([['Winnipeg', 60, 80], ['42 km', 54, 170]]),
    exit2: green([['EXIT 14', 42, 50], ['Road 26', 70, 125], ['2 km', 52, 205]]),
    exit1: green([['EXIT 14', 42, 50], ['Road 26', 70, 125], ['1 km', 52, 205]]),
    exitNow: green([['EXIT 14', 42, 55], ['Road 26', 70, 135], ['RIGHT LANE', 34, 210]], true),
    gore: green([['EXIT', 90, 128]], true),
    rampEntry: green([['Highway 100', 50, 80], ['NORTH', 60, 170]]),
  };
  const signs = new THREE.Group(); root.add(signs);
  // a sign beside the road at (s, d) facing northbound traffic; w x h metres, bottom edge at y0; two posts if wide
  function signAt(x, z, h, mat, w, hh, y0 = 1.8) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = h + Math.PI; signs.add(g);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), mat); face.position.set(0, y0 + hh / 2, 0); g.add(face);
    const back = new THREE.Mesh(new THREE.BoxGeometry(w, hh, 0.05), backMat); back.position.set(0, y0 + hh / 2, -0.04); g.add(back);
    for (const px of w > 2 ? [-w / 3, w / 3] : [0]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.12, y0 + hh, 0.12), postMat); p.position.set(px, (y0 + hh) / 2, -0.1); g.add(p); }
    return g;
  }
  const signN = (s, d, mat, w, hh, y0) => { const [x, z] = W(s, d); return signAt(x, z, headN(s), mat, w, hh, y0); };
  const signS = (s, d, mat, w, hh, y0) => { const [x, z] = W(s, -d); return signAt(x, z, headN(s) + Math.PI, mat, w, hh, y0); };
  const signR = (r, u, w0, mat, w, hh, y0) => { const p = ribAt(r, u), f = [Math.sin(p.h), Math.cos(p.h)]; return signAt(p.x - f[1] * w0, p.z + f[0] * w0, p.h, mat, w, hh, y0); };
  signN(A0 - 180, EDGE0 + SHO + 1.5, SG.merge, 1.2, 1.2, 1.8);
  for (const s of [1100, 2500, 4000, 6500]) signN(s, EDGE0 + SHO + 1.5, SG.max100, 0.9, 1.12, 1.6);
  for (const s of [1500, 3300, 5600]) signS(s, EDGE0 + SHO + 1.5, SG.max100, 0.9, 1.12, 1.6);
  signN(1300, EDGE0 + SHO + 3, SG.city, 4.4, 2.2, 2.2);
  signN(ADD0 - 170, EDGE0 + SHO + 1.5, SG.added, 1.2, 1.2, 1.8);
  signN(EX_D - 2000, EDGE0 + SHO + 3, SG.exit2, 5, 2.5, 2.4);
  signN(EX_D - 1000, EDGE0 + SHO + 3, SG.exit1, 5, 2.5, 2.4);
  for (const s of [ADD1 - 450, ADD1 - 250]) signN(s, edgeR(s) + SHO + 1.5, SG.rightEnds, 1.0, 1.25, 1.6);
  signN(ADD1 - 120, edgeR(ADD1 - 120) + SHO + 1.5, SG.laneEnds, 1.2, 1.2, 1.8);
  signN(ADD1 - 20, edgeR(ADD1 - 20) + SHO + 1.5, SG.mergeLeft, 1.0, 1.25, 1.6);
  signN(EX0 - 60, EDGE0 + SHO + 3, SG.exitNow, 5, 2.5, 2.4);
  { const p = ribAt(RAMP_EX, 75), f = [Math.sin(p.h), Math.cos(p.h)]; signAt(p.x + f[1] * 6, p.z - f[0] * 6, p.h, SG.gore, 2.2, 1.1, 1.2); }   // in the gore, left of the ramp
  signR(RAMP_EX, RAMP_EX.uSign, 5.5, SG.curve50, 1.2, 1.2, 2.0);
  signR(RAMP_EX, RAMP_EX.uSign + 0.1, 5.5, SG.adv50, 0.75, 0.47, 1.45);
  signR(RAMP_EX, RAMP_EX.uStop - 1, 4.8, api.SIGN.stop, 0.75, 0.75, 1.9);
  signR(RAMP_ON, START_U - 40, 5.0, SG.rampEntry, 3.2, 1.6, 2.0);
  const flag = (() => { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.2, 0.08), postMat); p.position.y = 1.6; g.add(p); const f = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.7, 1.1), new THREE.MeshLambertMaterial({ color: 0x2ecc71 })); f.position.set(0, 2.8, 0.55); g.add(f); root.add(g); const q = ribAt(RAMP_EX, RAMP_EX.uStop + 8), ff = [Math.sin(q.h), Math.cos(q.h)]; g.position.set(q.x - ff[1] * 7, 0, q.z + ff[0] * 7); return g; })();
  void flag;
  root.visible = false;

  // ---------- vehicles ----------
  const COLS = [0xb03a2e, 0x1f618d, 0xd0d3d4, 0x17202a, 0x7d8a96, 0xf4f6f7, 0x6e2c00, 0x145a32, 0x5b2c6f, 0xaab7b8, 0x2e4053, 0xca6f1e];
  const TRUCK_GEO = new Map();
  function truckGeo(cab) {
    if (TRUCK_GEO.has(cab)) return TRUCK_GEO.get(cab);
    const pos = [], nor = [], col = [];
    const add = (geo, color) => { const g = geo.toNonIndexed(); g.computeVertexNormals(); const p = g.attributes.position.array, n = g.attributes.normal.array; C.set(color); for (let i = 0; i < p.length; i++) { pos.push(p[i]); nor.push(n[i]); } for (let i = 0; i < p.length / 3; i++) col.push(C.r, C.g, C.b); g.dispose(); geo.dispose(); };
    // faces +z, total about 21 m (cab front at z +10.5)
    add(new THREE.BoxGeometry(2.5, 2.2, 2.4).translate(0, 2.0, 9.2), cab);            // cab
    add(new THREE.BoxGeometry(2.5, 1.2, 1.6).translate(0, 1.5, 7.4), cab);            // sleeper base
    add(new THREE.BoxGeometry(2.4, 0.9, 1.9).translate(0, 3.4, 9.6), 0x1d2a38);       // windshield band
    add(new THREE.BoxGeometry(2.5, 0.4, 7).translate(0, 0.9, 7.3), 0x222222);         // frame
    add(new THREE.BoxGeometry(2.6, 2.9, 15.6).translate(0, 2.65, -2.5), pick([0xeeeeee, 0xd9d9d9, 0xc9d3dc, 0xe8e2d0]));   // trailer
    add(new THREE.BoxGeometry(2.6, 0.25, 15.6).translate(0, 1.1, -2.5), 0x555555);
    for (const z of [9.3, 6.4, 5.2, -7.6, -8.9]) for (const x of [-1.05, 1.05]) add(new THREE.CylinderGeometry(0.52, 0.52, 0.5, 10).rotateZ(Math.PI / 2).translate(x, 0.52, z), 0x151515);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.computeBoundingSphere(); g.dispose = () => {};
    TRUCK_GEO.set(cab, g); return g;
  }
  const lampG = (w, h, x, y, z) => new THREE.BoxGeometry(w, h, 0.06).translate(x, y, z);
  function truckMesh() {
    const cab = pick([0xb03a2e, 0x1f618d, 0xf4f6f7, 0x145a32, 0x17202a, 0xca6f1e]);
    const g = new THREE.Group(); g.add(new THREE.Mesh(truckGeo(cab), vcMat));
    const mk = (geo, m) => { const o = new THREE.Mesh(geo, m); g.add(o); return o; };
    g.userData.heads = [mk(lampG(0.4, 0.2, 0.85, 1.4, 10.42), api.MAT.head), mk(lampG(0.4, 0.2, -0.85, 1.4, 10.42), api.MAT.head)];
    g.userData.tails = [mk(lampG(0.35, 0.22, 1.0, 1.3, -10.33), api.MAT.tail), mk(lampG(0.35, 0.22, -1.0, 1.3, -10.33), api.MAT.tail)];
    g.userData.sigL = [mk(lampG(0.25, 0.2, 1.15, 1.75, 10.42), api.MAT.amberOff), mk(lampG(0.25, 0.22, 1.0, 1.65, -10.33), api.MAT.amberOff)];
    g.userData.sigR = [mk(lampG(0.25, 0.2, -1.15, 1.75, 10.42), api.MAT.amberOff), mk(lampG(0.25, 0.22, -1.0, 1.65, -10.33), api.MAT.amberOff)];
    scene.add(g); return g;
  }
  const POOL = { car: [], pickup: [], truck: [] };
  function getMesh(kind) {
    const m = POOL[kind].pop(); if (m) { m.visible = true; return m; }
    return kind === 'truck' ? truckMesh() : api.carMesh(pick(COLS), kind === 'pickup' ? 'pickup' : pick(['sedan', 'sedan', 'hatchback']));
  }
  const DIM = { car: [2.3, 0.9], pickup: [2.75, 1.0], truck: [10.5, 1.3] };
  function lights(m, braking, sig, haz) {
    const blink = Math.floor(api.now * 2.5) % 2 === 0, ud = m.userData;
    for (const o of ud.tails) o.material = braking || api.night ? api.MAT.tailOn : api.MAT.tail;
    for (const o of ud.sigL) o.material = blink && (haz || sig < 0) ? api.MAT.amberOn : api.MAT.amberOff;
    for (const o of ud.sigR) o.material = blink && (haz || sig > 0) ? api.MAT.amberOn : api.MAT.amberOff;
  }

  // the car stopped on the shoulder (hazards on) and a tow truck with amber lights behind it
  const STOPPED = [];
  {
    const car = api.carMesh(0x7d8a96, 'sedan'); const tow = api.carMesh(0xf4f6f7, 'pickup');
    const bar = []; for (const x of [-0.45, 0.45]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.22), api.MAT.amberOff); b.position.set(x, 2.05, -0.2); tow.add(b); bar.push(b); }
    const bed = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.9, 0.3), postMat); bed.position.set(0, 1.4, -2.6); tow.add(bed);
    for (const [m, s, d] of [[car, SV, EDGE0 + 1.75], [tow, SV - 13, EDGE0 + 1.8]]) {
      const [x, z] = W(s, d); m.position.set(x, 0, z); m.rotation.y = headN(s); m.visible = false;
      STOPPED.push({ m, s, d, x, z, h: headN(s), hl: m === tow ? 2.75 : 2.3, hw: 1.0, tow: m === tow, bar });
    }
  }

  // ---------- state ----------
  const HWY = { active: false, AIS: [], bot: null, noTraffic: false, hintsOverride: null, hintText: '' };
  let RS = null, SAFE = [], PL = null;
  const lvl = () => String((window.RR_LEVEL && window.RR_LEVEL.level) || 'learner').toLowerCase();
  // time gaps (seconds) between cars in a lane: right lane = Rory's 4-10 s rule (Learner a bit bigger, Road test a bit tighter)
  function headway(dir, lane) {
    const L2 = lvl();
    if (dir > 0 && lane === 2) return L2.startsWith('learn') ? rnd(6, 10) : L2 === 'roadtest' ? rnd(4, 8) : rnd(4, 10);
    if (dir > 0) return L2.startsWith('learn') ? rnd(5, 12) : L2 === 'roadtest' ? rnd(3, 8) : rnd(3.5, 9);
    return rnd(3, 10);
  }
  function laneSpeed(dir, lane, s) { if (dir > 0 && lane === 2 && s !== undefined && s < A2 + 600) return rnd(96, 98) / 3.6; return (dir > 0 ? [rnd(104, 114), rnd(98, 108), rnd(92, 102)][lane] : [rnd(102, 112), rnd(97, 106), rnd(92, 100)][lane]) / 3.6; }
  function spawn(dir, lane, s, o = {}) {
    let kind = o.kind;
    if (!kind) { const r = Math.random(); kind = lane === 2 && r < 0.28 ? 'truck' : lane === 1 && r < 0.12 ? 'truck' : r < 0.45 ? 'pickup' : 'car'; }
    const [hl, hw] = DIM[kind];
    const c = { dir, lane, tl: null, lat: lane, s, v: o.v ?? (kind === 'truck' ? rnd(90, 98) / 3.6 : laneSpeed(dir, lane)), kind, hl, hw, m: getMesh(kind), sig: 0, lc: null,
      nextLC: api.now + rnd(2, 6), slow: !!o.slow, braking: false, cutT: -99, rel: 0, x: 0, z: 0, h: 0 };
    c.v0 = o.v0 ?? c.v; c.T = kind === 'truck' ? 1.8 : rnd(1.2, 1.6); c.a = kind === 'truck' ? 0.7 : 1.4; c.b = kind === 'truck' ? 2.0 : 2.6;
    HWY.AIS.push(c); placeAI(c); return c;
  }
  function despawn(c) { c.m.visible = false; POOL[c.kind].push(c.m); c.gone = true; }
  function placeAI(c) {
    const d = c.dir * laneC(c.lat), [x, z] = W(c.s, d), lr = c.lc ? c.lc.rate : 0;
    c.x = x; c.z = z; c.h = headN(c.s) + (c.dir < 0 ? Math.PI : 0) - Math.atan2(lr * LW, Math.max(c.v, 3));
    c.m.position.set(x, 0, z); c.m.rotation.y = c.h;
  }
  const occ = (o, lane) => o.lane === lane || o.tl === lane;
  // the student's body across the lanes: [dLeft, dRight] on the main road (null if not near it)
  function playerBand() { if (!PL || !PL.nearMain) return null; return [PL.d - api.carHW - 0.1, PL.d + api.carHW + 0.1]; }
  const bandOverlap = (b, lane) => b && Math.min(b[1], Y + LW * (lane + 1)) - Math.max(b[0], Y + LW * lane);
  function leaderOf(c) {
    let gap = 1e9, lv = 0, who = null;
    for (const o of HWY.AIS) {
      if (o === c || o.dir !== c.dir || !(occ(o, c.lane) || (c.tl !== null && occ(o, c.tl)))) continue;
      const ds = c.dir * (o.s - c.s); if (ds <= 0) continue;
      const g = ds - o.hl - c.hl; if (g < gap) { gap = g; lv = o.v; who = o; }
    }
    if (c.dir > 0) {
      const b = playerBand();
      if (b && (bandOverlap(b, c.lane) > 0.3 || (c.tl !== null && bandOverlap(b, c.tl) > 0.3))) {
        const ds = PL.s - c.s; if (ds > 0) { const g = ds - api.carHalf - c.hl; if (g < gap) { gap = g; lv = Math.max(0, P.v); who = 'you'; } }
      }
    }
    return { gap, lv, who };
  }
  function laneSafe(c, to) {
    for (const o of HWY.AIS) {
      if (o === c || o.dir !== c.dir || !occ(o, to)) continue;
      const ds = c.dir * (o.s - c.s);
      if (ds > 0) { if (ds - o.hl - c.hl < Math.max(15, c.v * 1.2 + (c.v - o.v) * 3)) return false; }
      else if (-ds - o.hl - c.hl < Math.max(15, o.v * 1.3 + (o.v - c.v) * 3)) return false;
    }
    if (c.dir > 0) {
      const b = playerBand();
      if (b && bandOverlap(b, to) > -0.6) {
        const ds = PL.s - c.s;
        if (ds > 0 ? ds - api.carHalf - c.hl < Math.max(25, c.v * 1.6) : -ds - api.carHalf - c.hl < Math.max(25, P.v * 2)) return false;
      }
    }
    return true;
  }
  function startLC(c, to) { c.lc = { from: c.lane, to, t: -rnd(1.6, 2.4), dur: c.kind === 'truck' ? 5 : rnd(3, 4), rate: 0 }; c.sig = to < c.lane ? -1 : 1; }
  function stepAI(c, dt) {
    const north = c.dir > 0;
    let v0 = c.v0;
    if (north && !c.slow && c.lane === 2 && c.s > SV - 180 && c.s < SV + 10) v0 = Math.min(v0, 60 / 3.6);    // slow for the stopped car if it couldn't move over
    if (north && c.lane === 1 && c.s > SV - 120 && c.s < SV + 10) v0 = Math.min(v0, 90 / 3.6);
    const ld = leaderOf(c);
    const sStar = 4 + c.v * c.T + c.v * (c.v - ld.lv) / (2 * Math.sqrt(c.a * c.b));
    let acc = c.a * (1 - Math.pow(c.v / Math.max(v0, 1), 4) - (ld.gap < 1e8 ? Math.pow(Math.max(0, sStar) / Math.max(ld.gap, 0.3), 2) : 0));
    acc = clamp(acc, -9, c.a); c.braking = acc < -1.2;
    c.v = Math.max(0, c.v + acc * dt); c.s += c.dir * c.v * dt;
    // lane changes
    if (c.lc) {
      const q = c.lc; q.t += dt;
      if (q.t >= 0) {
        const k = q.t / q.dur, prev = c.lat;
        c.lat = q.from + (q.to - q.from) * sstep(k); q.rate = (c.lat - prev) / dt * (q.to > q.from ? 1 : 1);
        if (k < 0.5) { c.lane = q.from; c.tl = q.to; } else { c.lane = q.to; c.tl = q.from; }
        if (k >= 1) {
          c.lat = q.to; c.lane = q.to; c.tl = null; c.lc = null; c.sig = 0; c.nextLC = api.now + rnd(4, 9);
          if (north && PL && PL.mainLane === q.to && c.s > PL.s) c.cutT = api.now;       // it moved in front of you: no 'following too close' for a moment
        }
      }
    } else if (api.now > c.nextLC && !c.slow && !(north && c.lane === 2 && c.s < A2 + 300)) {   // the right lane keeps its gaps through the merge
      c.nextLC = api.now + rnd(0.8, 1.6);
      const lane = c.lane, wantLeft = ld.who && ld.gap < Math.max(60, c.v * 3.5) && ld.lv < v0 - 2.2;
      const moveOver = north && lane === 2 && c.s > SV - 450 && c.s < SV - 40;
      const maxL = c.kind === 'truck' ? 1 : 0;
      if ((wantLeft || moveOver) && lane > maxL && laneSafe(c, lane - 1)) startLC(c, lane - 1);
      else if (lane < 2 && !(north && c.s > SV - 450 && c.s < SV + 20) && !(north && lane === 1 && c.s < A2 + 300) && Math.random() < 0.35) {   // (no moves into the right lane near the merge: keeps its 4-10 s gaps)
        // keep right: the lane to the right is clear well ahead and not slower
        let ok = laneSafe(c, lane + 1);
        if (ok) for (const o of HWY.AIS) if (o !== c && o.dir === c.dir && occ(o, lane + 1)) { const ds = c.dir * (o.s - c.s); if (ds > 0 && ds < Math.max(90, c.v * 4) && o.v < c.v - 1) { ok = false; break; } }
        if (ok) startLC(c, lane + 1);
      } else if (Math.random() < 0.02 && lane > maxL && laneSafe(c, lane - 1)) startLC(c, lane - 1);      // now and then, for no clear reason (signalled)
    }
    placeAI(c);
    lights(c.m, c.braking, c.sig, false);
  }
  // keep each lane filled around the student: never in view (420 m+ ahead, 280 m+ behind), never within 40 m
  let spawnT = 0;
  function feed(dt) {
    spawnT -= dt; if (spawnT > 0 || HWY.noTraffic) return; spawnT = 0.5;
    const ps = PL ? PL.s : 0;
    for (const c of HWY.AIS) if (Math.abs(c.s - ps) > 800 || c.s < -5 || c.s > L + 5) despawn(c);
    HWY.AIS = HWY.AIS.filter(c => !c.gone);
    for (const dir of [1, -1]) for (let lane = 0; lane < 3; lane++) {
      const inL = HWY.AIS.filter(c => c.dir === dir && occ(c, lane));
      // ahead of the student (in the travel direction of this side, 'far' = toward where those cars come from or go)
      if (dir > 0) {
        const front = inL.reduce((m, c) => (!m || c.s > m.s ? c : m), null), rear = inL.reduce((m, c) => (!m || c.s < m.s ? c : m), null);
        if (!front || front.s < ps + 700) { const v = laneSpeed(1, lane, front ? front.s : ps + 500); let s = front ? front.s + headway(1, lane) * v : ps + rnd(420, 650); s = Math.max(s, ps + 420); if (s < L - 60) spawn(1, lane, s, { v }); }
        if (dir > 0 && lane === 2 && ps < A2 + 200) {      // merge time: a steady stream from the start of the road (4-10 s apart, out of view)
          if (api.now >= (RS.emitNext ?? 0)) { const v = laneSpeed(1, 2, 0); spawn(1, 2, 30, { v }); RS.emitNext = api.now + headway(1, 2); }
        } else if (!rear || rear.s > ps - 450) { const v = laneSpeed(1, lane, rear ? rear.s : ps - 400); let s = rear ? rear.s - headway(1, lane) * v : ps - rnd(300, 500); s = Math.min(s, ps - 280); if (s > 30) spawn(1, lane, s, { v }); }
      } else {
        const far = inL.reduce((m, c) => (!m || c.s > m.s ? c : m), null);     // southbound cars come from the north (bigger s)
        if (!far || far.s < ps + 700) { const v = laneSpeed(-1, lane); let s = far ? far.s + headway(-1, lane) * v : ps + rnd(450, 700); s = Math.max(s, ps + 420); if (s < L - 30) spawn(-1, lane, s, { v }); }
      }
    }
  }
  function seed() {             // the traffic already on the road when the drive starts (not near the student)
    const ps = PL ? PL.s : 0;
    for (const dir of [1, -1]) for (let lane = 0; lane < 3; lane++) {
      let s = rnd(20, 120);
      while (s < ps + 1000) { const v = laneSpeed(dir, lane, s); if (Math.hypot(...(() => { const p = W(s, dir * laneC(lane)); return [p[0] - P.x, p[1] - P.z]; })()) > 60) spawn(dir, lane, s, { v }); s += headway(dir, lane) * v; }
    }
  }

  // ---------- the student: where am I ----------
  function where(x, z) {
    const m = locate(x, z), q = { s: m.s, d: m.d, main: false, rib: null, u: 0, w: 0 };
    q.mainPaved = m.s >= 0 && m.s <= L && m.d >= -(EDGE0 + SHO) && m.d <= edgeR(m.s) + SHO;
    for (const r of RIBS) { const o = onRib(r, x, z); if (o && o.u >= -0.5 && o.u <= r.len + (r.two ? 0 : 3) && o.w >= r.pavL && o.w <= r.pavR) { q.rib = r; q.u = o.u; q.w = o.w; break; } }
    return q;
  }
  function inLane(x, z) {        // is this point inside a lane (not on a shoulder, not off the road)?
    const q = where(x, z);
    if (q.rib && q.w >= q.rib.laneL - 0.3 && q.w <= q.rib.laneR + 0.3) return true;
    if (q.mainPaved && q.d >= Y - 0.3 && q.d <= edgeR(q.s) + 0.3) return true;
    return false;
  }
  function locatePlayer() {
    const q = where(P.x, P.z);
    PL = Object.assign(PL || {}, q);
    PL.nearMain = q.s > -50 && q.s < L + 50 && q.d > -1 && q.d < edgeR(q.s) + SHO + 2;
    // which lane (0 = left lane by the median ... 3 = the 4th lane / a ramp joining or leaving)
    let lane = null;
    if (q.rib && (q.rib.name === 'on' || q.rib.name === 'add') && q.d > EDGE0 - 0.05 && q.s < (q.rib.name === 'on' ? A0 : ADD0)) lane = 3;
    else if (q.rib && q.rib.name === 'exit' && q.s > EX_D - 2) lane = 3;
    else if (q.mainPaved && q.d >= Y - 1 && q.d <= edgeR(q.s) + 0.5) lane = clamp(Math.floor((q.d - Y) / LW), 0, 3);
    if (lane === 3 && !q.rib && w3(q.s) < 1.8) lane = null;            // the shoulder, not a lane
    PL.lane = lane; PL.mainLane = lane !== null && lane <= 2 ? lane : (lane === 3 && !q.rib ? 3 : null);
    PL.onMain = lane !== null && !(q.rib && (q.rib.name === 'exit' ? PL.u > 60 : q.s < (q.rib.name === 'on' ? A0 : ADD0) && q.d > EDGE0 + 0.5));
    PL.ramp = q.rib ? q.rib.name : null;
    PL.f = [Math.sin(P.h), Math.cos(P.h)];
  }

  // ---------- rules ----------
  const mistake = (t, w) => api.mistake(t, w);
  function bodyCorners(extra = 0) { const f = [Math.sin(P.h), Math.cos(P.h)], r = [-f[1], f[0]], hl = api.carHalf, hw = api.carHW + extra; return [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([lx, lz]) => [P.x + f[0] * lz * hl + r[0] * lx * hw, P.z + f[1] * lz * hl + r[1] * lx * hw]); }
  function obb(a, b) {
    const ax = [[Math.sin(a.h), Math.cos(a.h)], [Math.cos(a.h), -Math.sin(a.h)]], bx = [[Math.sin(b.h), Math.cos(b.h)], [Math.cos(b.h), -Math.sin(b.h)]];
    const dx = b.x - a.x, dz = b.z - a.z;
    for (const n of [...ax, ...bx]) {
      const ra = a.hl * Math.abs(ax[0][0] * n[0] + ax[0][1] * n[1]) + a.hw * Math.abs(ax[1][0] * n[0] + ax[1][1] * n[1]);
      const rb = b.hl * Math.abs(bx[0][0] * n[0] + bx[0][1] * n[1]) + b.hw * Math.abs(bx[1][0] * n[0] + bx[1][1] * n[1]);
      if (Math.abs(dx * n[0] + dz * n[1]) > ra + rb) return false;
    }
    return true;
  }
  const me = () => ({ x: P.x, z: P.z, h: P.h, hl: api.carHalf, hw: api.carHW });
  function putBack(keepV = true) {
    let pose = null;
    for (let k = SAFE.length - 1; k >= 0; k--) if (SAFE[k].t <= api.now - 1.0) { pose = SAFE[k]; break; }
    if (!pose) pose = SAFE[0];
    if (pose) { SAFE = SAFE.filter(s => s.t <= pose.t); Object.assign(P, { x: pose.x, z: pose.z, h: pose.h }); }
    Object.assign(P, { v: keepV && pose ? pose.v : 0, wheel: 0, hold: keepV && pose ? pose.v : 0, wasGas: false, overSpeedT: 0 });
    RS.graceT = api.now + 2.5;
    locatePlayer();
    for (const c of HWY.AIS) if (c.dir > 0 && Math.abs(c.s - PL.s) < 45 && Math.abs(c.dir * laneC(c.lat) - PL.d) < 3.5) despawn(c);
    HWY.AIS = HWY.AIS.filter(c => !c.gone);
  }
  function poseOk() {
    if (!bodyCorners().every(([x, z]) => inLane(x, z))) return false;
    for (const c of HWY.AIS) if (obb(me(), { x: c.x, z: c.z, h: c.h, hl: c.hl + 4, hw: c.hw + 0.4 })) return false;
    return true;
  }
  const SIDE = { '-1': 'left', '1': 'right' };
  function laneChange(from, to) {
    const sd = to < from ? -1 : 1, s = PL.s;
    RS.changes++;
    if (sd < 0 && from === 3 && to === 2 && PL.lastRamp === 'on' && s < A0 - 4)
      mistake('CROSSED THE SOLID WHITE LINE', 'The solid line between the ramp and the highway means do not cross. Wait until it becomes dashed (the acceleration lane), then merge.');
    if (sd > 0 && from === 2 && to === 3 && s > EX_D + 4)
      mistake('CROSSED THE SOLID WHITE LINE', 'You cut across the solid line to the exit. Move into the exit lane early, where the line is dashed.');
    const sigOk = RS.sigSide === sd && api.now - RS.sigLast < 1.5 && RS.sigLast - RS.sigStart >= 0.8;
    if (!sigOk) mistake('NO SIGNAL', 'Signal ' + SIDE[sd] + ' for a few seconds before you change lanes, so other drivers know what you will do.');
    if (api.now - RS.shT[sd] > 8) mistake('NO SHOULDER CHECK', 'Before you change lanes, look over your ' + SIDE[sd] + ' shoulder (LOOK ' + SIDE[sd].toUpperCase() + ' twice) into your blind spot. Mirrors do not show it.');
    else if (api.now - Math.max(RS.mirT[sd], P.rearT || -99) > 10) mistake('NO MIRROR CHECK', 'Check your mirrors (M, or LOOK ' + SIDE[sd].toUpperCase() + ' once) before you change lanes.');
    // did someone in the new lane have to brake hard for you?
    const e = RS.entry[to] && api.now - RS.entry[to].t < 6 ? RS.entry[to] : null, f = e ? e.f : null;
    if (to <= 2 && f && f.g < Math.max(8, f.v * 1.0) && f.v > e.pv - 1)
      mistake('CUT IN TOO CLOSE', 'You moved in too close in front of another vehicle. Wait for a gap so the car behind you is well back (you can see it in your rear-view mirror).');
    RS.entry = {};
    RS.lcT = api.now; RS.cancel = { sd, t: api.now };
    if (sd > 0) RS.rightT = api.now;
  }
  function rules(dt) {
    if (P.failed || P.done) return false;
    const v = kmh();
    // signals, mirrors, shoulder checks: remember when each happened
    if (P.signal) { if (RS.sigSide !== P.signal) { RS.sigSide = P.signal; RS.sigStart = api.now; } RS.sigLast = api.now; }
    if (P.yaw > 0.6) RS.mirT[-1] = api.now; if (P.yaw > 1.2) RS.shT[-1] = api.now;
    if (P.yaw < -0.6) RS.mirT[1] = api.now; if (P.yaw < -1.2) RS.shT[1] = api.now;
    if (P.chkL) { RS.mirT[-1] = api.now; P.chkL = false; } if (P.chkR) { RS.mirT[1] = api.now; P.chkR = false; }
    // seatbelt, headlights, wipers
    if (!P.belt && !P.beltWarned && Math.abs(P.v) > 1 / 3.6) { P.beltWarned = true; mistake('NO SEATBELT', 'Buckle up (SEATBELT, or K) before the car moves. In Manitoba every driver and passenger must wear a seatbelt.'); }
    if (api.night && !P.lights && Math.abs(P.v) > 1) { RS.darkT += dt; if (RS.darkT > 4) { RS.darkT = 0; mistake('NO HEADLIGHTS', 'At night, turn your headlights on before you drive.'); } } else RS.darkT = 0;
    if (api.rain && P.wiper === 0 && api.drops > 260 && Math.abs(P.v) > 2) { RS.blindT += dt; if (RS.blindT > 5) { RS.blindT = 0; mistake("COULDN'T SEE THE ROAD", 'Rain covered your windshield. Turn on your wipers when it rains.'); } } else RS.blindT = 0;
    if (window.RR_LEVEL && window.RR_LEVEL.HB_CHECK && api.night && P.lights && P.beam === 'high') {
      const bad = HWY.AIS.some(c => { const ds = c.s - PL.s; return c.dir < 0 ? ds > 0 && ds < 450 : ds > 0 && ds < 60 && Math.abs(laneC(c.lat) - PL.d) < 2.5; });
      if (bad) { RS.hbT += dt; if (RS.hbT > 2) { RS.hbT = 0; mistake('HIGH BEAMS NOT DIMMED', 'Switch to low beams within 450 m of oncoming traffic and 60 m behind a vehicle you are following.'); } } else RS.hbT = 0;
    }
    const cs = bodyCorners(), grace = api.now < RS.graceT;
    // off the road / the median barrier / crashes: counted, then put back
    if (!grace) {
      for (const [x, z] of cs) {
        const m = locate(x, z);
        if (m.s > 0 && m.s < L && Math.abs(m.d) < BAR + 0.05) { mistake('HIT THE MEDIAN BARRIER', 'You hit the concrete barrier in the middle. Stay in your lane, between the lines.'); putBack(); return true; }
        const q = where(x, z);
        if (!q.mainPaved && !q.rib) { mistake('LEFT THE ROAD', 'Your car went off the pavement. Steer to stay in your lane.'); putBack(); return true; }
      }
      for (const c of HWY.AIS) if (Math.abs(c.s - PL.s) < 30 && obb(me(), { x: c.x, z: c.z, h: c.h, hl: c.hl, hw: c.hw })) { HWY.lastCrash = { dir: c.dir, lane: c.lane, tl: c.tl, lat: c.lat, ds: c.s - PL.s, v: c.v, pv: P.v, pd: PL.d, kind: c.kind, lc: !!c.lc }; mistake('CRASH', 'You hit another vehicle. Check your mirrors and blind spot, and keep a safe space around your car.'); putBack(); return true; }
      for (const c of STOPPED) if (obb(me(), c)) { mistake('CRASH', 'You hit the stopped vehicle on the shoulder. Move over and give it room.'); putBack(); return true; }
      if (PL.onMain && P.v > 2 && Math.cos(P.h - headN(PL.s)) < -0.3) { mistake('WRONG SIDE OF THE ROAD', 'You are facing the wrong way on a one-way side of a divided highway.'); putBack(false); return true; }
    }
    // lane changes (centre of the car moves to another lane)
    if (PL.lane !== null) {
      // a lane change counts once the centre of the car is 0.35 m into the new lane (no flip-flopping on the line)
      const line = Y + LW * Math.max(PL.lane, RS.lane ?? PL.lane), deep = PL.ramp || Math.abs(PL.d - line) > 0.35 || RS.lane === null || RS.lane === undefined;
      if (deep) {
        if (RS.lane !== null && RS.lane !== undefined && PL.lane !== RS.lane && Math.abs(PL.lane - RS.lane) === 1 && !grace) laneChange(RS.lane, PL.lane);
        RS.lane = PL.lane;
      }
    }
    // when the car's body first reaches into the next lane: who is behind in that lane, and how close?
    if (PL.nearMain && RS.lane !== null && RS.lane !== undefined) for (const to of [RS.lane - 1, RS.lane + 1]) {
      if (to < 0 || to > 2) continue;
      const ov = bandOverlap(playerBand(), to);
      if (ov > 0.3 && !RS.entry[to]) {
        let f = null;
        for (const c of HWY.AIS) { if (c.dir < 0 || !occ(c, to)) continue; const g = PL.s - c.s - api.carHalf - c.hl; if (g > -c.hl && (!f || g < f.g)) f = { g, v: c.v }; }
        RS.entry[to] = { t: api.now, f, pv: P.v };
      } else if (ov < 0) RS.entry[to] = null;
    }
    if (PL.ramp) PL.lastRamp = PL.ramp;
    // the signal goes off by itself once you are settled in the new lane (like a real stalk after a lane change)
    if (RS.cancel && PL.lane !== null && PL.lane <= 3 && !PL.ramp) {
      const off = Math.abs(PL.d - laneC(PL.lane)), err = Math.abs(Math.sin(P.h - headN(PL.s)));
      if (off < 0.7 && err < 0.04 && api.now - RS.cancel.t > 0.8) { if (P.signal === RS.cancel.sd) { P.signal = 0; api.msg('Signal off', 1.2); } RS.cancel = null; }
      else if (api.now - RS.cancel.t > 8) RS.cancel = null;
    }
    // shoulder (wheels past the solid edge lines)
    const outN = cs.filter(([x, z]) => !inLane(x, z)).length;
    if (outN && P.v > 1 && !grace) {
      RS.shoT += dt;
      if (RS.shoT > 1.0) { RS.shoT = -3; const left = cs.some(([x, z]) => { const m = locate(x, z); return m.d < Y - 0.3 && m.d > 0; }); mistake('DROVE ON THE SHOULDER', left ? 'Your wheels went over the solid yellow line onto the left shoulder. Stay between the lines.' : 'Your wheels went over the solid white edge line onto the shoulder. The shoulder is for emergencies only.'); }
    } else if (RS.shoT > 0) RS.shoT = 0; else RS.shoT = Math.min(0, RS.shoT + dt);
    // speed
    const lim = LIMIT;
    if (Math.round(v) > lim + 3) { RS.overT += dt; P.spLimit = lim; if (RS.overT > 1.5) { RS.overT = 0; mistake('SPEEDING', 'The limit on this highway is 100 km/h.'); } } else RS.overT = 0;
    // leader in your lane (for following distance, too slow, slowing before the exit)
    let lead = null;
    if (PL.mainLane !== null) for (const c of HWY.AIS) {
      if (c.dir < 0 || !(occ(c, PL.mainLane))) continue;
      const g = c.s - PL.s - c.hl - api.carHalf; if (g > -1 && (!lead || g < lead.g)) lead = { c, g };
    }
    RS.lead = lead;
    if (lead && P.v > 11 && api.now - lead.c.cutT > 4 && api.now - RS.lcT > 3) {
      const need = api.rain ? 3 : 2;
      if (lead.g / P.v < need) { RS.closeT += dt; if (RS.closeT > 3) { RS.closeT = -2; mistake('FOLLOWING TOO CLOSE', 'Keep at least ' + need + ' seconds behind the vehicle ahead' + (api.rain ? ' in the rain' : '') + ': when it passes a sign, count "one thousand and one, one thousand and two" before you pass it.'); } }
      else if (RS.closeT > 0) RS.closeT = 0;
    } else if (RS.closeT > 0) RS.closeT = 0;
    const s = PL.s, clearAhead = !lead || lead.g > 90 || lead.c.v * 3.6 > 88;
    // stopping on the highway
    if (PL.onMain && !grace && Math.abs(P.v) < 1.4 && s >= A0 - 10) { RS.stopT += dt; if (RS.stopT > 2) { RS.stopT = -4; mistake('STOPPED ON THE HIGHWAY', 'Never stop on a highway or in the acceleration lane unless there is an emergency. Keep moving and find a gap.'); } } else if (RS.stopT > 0) RS.stopT = 0; else RS.stopT = Math.min(0, RS.stopT + dt);
    // too slow, and staying in the left lane
    const zone = (s > SV - 350 && s < SV + 60) || (s > ADD1 - 250 && s < ADD2 + 100) || s > EX0 - 600 || s < A2;
    if (PL.mainLane !== null && PL.mainLane <= 2 && !zone && v > 3 && v < 80 && clearAhead && !grace) { RS.slowT += dt; if (RS.slowT > 6) { RS.slowT = -6; mistake('TOO SLOW', 'Driving far below the limit on a clear highway holds up traffic and causes risky passing. Keep up with traffic, near 100 km/h.'); } } else RS.slowT = RS.slowT > 0 ? 0 : Math.min(0, RS.slowT + dt);
    if (PL.mainLane === 0 && s > A2) {
      const passing = HWY.AIS.some(c => c.dir > 0 && (c.lane === 1 || c.lane === 2) && c.s - PL.s > -15 && c.s - PL.s < 140 && c.v < P.v + 1);
      if (passing) RS.leftT = 0; else { RS.leftT += dt; if (RS.leftT > 15) { RS.leftT = 0; mistake('STAYED IN THE LEFT LANE', 'Keep right except to pass. When you have passed, signal and move back to the right.'); } }
    } else RS.leftT = 0;
    // passing on the right (you overtake a vehicle in a lane to your LEFT)
    for (const c of HWY.AIS) {
      if (c.dir < 0) continue;
      const rel = Math.sign(c.s - PL.s);
      if (c.rel > 0 && rel <= 0 && PL.mainLane !== null && PL.mainLane <= 2 && !c.lc && c.lane < PL.mainLane && P.v - c.v > 10 / 3.6 && Math.abs(c.s - PL.s) < 30)
        mistake('PASSED ON THE RIGHT', 'Pass on the left. Passing on the right is where other drivers do not expect you (their blind spot). Move left to pass, then back right.');
      if (c.slow && c.rel > 0 && rel <= 0 && PL.mainLane !== null && PL.mainLane < c.lane) RS.truckPassed = true;
      c.rel = rel;
    }
    // the merge lane and the lane drop
    if (PL.lane === 3 && !PL.ramp) {
      if (s > A1 + 40 && s < A2 + 20 && !RS.f.accEnd) { RS.f.accEnd = true; mistake('RAN OUT OF THE MERGE LANE', 'The acceleration lane ended before you merged. Match the speed of traffic early, signal, and merge into a gap before the lane ends.'); }
      if (s > ADD1 + 40 && s < ADD2 + 20 && !RS.f.dropEnd) { RS.f.dropEnd = true; mistake("DIDN'T MERGE BEFORE THE LANE ENDED", 'The right lane ended. Watch for the RIGHT LANE ENDS signs, signal left and merge into a gap early.'); }
    }
    // move over for the stopped vehicle with flashing lights
    if (!RS.f.moveOver && PL.nearMain && s + api.carHalf > SV - 16 && s - api.carHalf < SV + 3) {
      const inRight = PL.d + api.carHW > Y + 2 * LW + 0.2;
      if (inRight && v > 63) { RS.f.moveOver = true; mistake("DIDN'T MOVE OVER", 'For a stopped vehicle with flashing lights on the shoulder, move over a lane if it is safe, or slow down to 60 km/h.'); }
    }
    if (s > SV + 10 && PL.nearMain && !RS.f.svPassed) RS.f.svPassed = true;
    if (s > ADD2 && PL.nearMain) RS.f.dropPassed = true;
    if (PL.mainLane !== null && PL.mainLane <= 2 && s >= A0 - 20 && s < A2 + 200) RS.f.merged = true;
    // slowing on the highway before the exit lane
    if (s > EX0 - 500 && s < EX_D && PL.mainLane !== null && PL.mainLane <= 2 && !PL.ramp && v < 80 && v > 3 && clearAhead) { RS.exSlowT += dt; if (RS.exSlowT > 1.5) { RS.exSlowT = -8; mistake('SLOWED DOWN ON THE HIGHWAY', 'Keep your highway speed until you are in the exit lane (deceleration lane). Slow down there, not in the traffic lane.'); } } else if (RS.exSlowT > 0) RS.exSlowT = 0;
    // straddling a lane line
    if (PL.nearMain && !PL.ramp && P.v > 5) {
      const lines = [Y + LW, Y + 2 * LW]; if (w3(s) > 3) lines.push(EDGE0);
      const dl = PL.d - api.carHW, dr = PL.d + api.carHW;
      if (lines.some(Lx => dl < Lx - 0.5 && dr > Lx + 0.5)) { RS.strT += dt; if (RS.strT > 6 || (RS.strT > 3 && !P.signal)) { RS.strT = -4; mistake('STRADDLING LANES', 'Drive in the middle of one lane. Change lanes in one smooth move, then centre your car.'); } } else if (RS.strT > 0) RS.strT = 0; else RS.strT = Math.min(0, RS.strT + dt);
    }
    // the exit ramp: advisory curve, stop sign
    if (PL.ramp === 'exit') {
      RS.onExit = true;
      if (PL.u > RAMP_EX.uC0 - 10 && PL.u < RAMP_EX.uC1 && v > ADVIS + 13 && !RS.f.rampFast) { RS.f.rampFast = true; mistake('TOO FAST ON THE RAMP', 'Slow down to the speed on the yellow curve sign (50 km/h) before the curve. Brake on the straight part, not in the curve.'); }
      const front = PL.u + api.carHalf;
      if (Math.abs(P.v) < 0.15 && front > RAMP_EX.uStop - 4 && front < RAMP_EX.uStop + 0.8) { if (!RS.stopped) { RS.stopped = api.now; api.msg('Good stop.', 1.5); } }
      if (front > RAMP_EX.uStop + 1.5 && !RS.stopped && !RS.f.ranStop) { RS.f.ranStop = true; mistake('RAN THE STOP SIGN', 'Come to a full stop at the stop line at the end of the ramp.'); RS.stopped = api.now - 1; }
    }
    if (!RS.f.missed && !PL.ramp && PL.nearMain && s > EX_D + 250) { RS.f.missed = true; mistake('MISSED THE EXIT', 'Get into the right lane early (the GPS and the green signs say 2 km and 1 km before), signal, and take the exit lane.'); finish(true); return true; }
    if (RS.stopped && api.now - RS.stopped > 0.8 && PL.ramp === 'exit') { finish(false); return true; }
    return false;
  }

  // ---------- extra pull at highway speed (this course only): sim.js tops out near 94 km/h ----------
  function boost(dt) {
    const g = api.gas, man = P.trans === 'manual';
    const fwd = man ? P.gear === '4' && !api.clutch && !P.stalled : P.gear === 'D';
    if (!fwd || g < 0.02 || P.v < 13) return;
    P.v += g * 2.2 * clamp((P.v - 13) / 5, 0, 1) * clamp((34 - P.v) / 6, 0, 1) * dt;
  }

  // ---------- test autopilot (HWY.bot = { lane, v } on the main road, or { rib: 'on'|'exit', w, v }) ----------
  function stepBot(dt) {            // tests only: it keeps its own position (stepPlayer has already moved the car this step)
    const b = HWY.bot;
    P.brake = !!b.stopping;
    if (!b.stopping) P.v += clamp(b.v - P.v, -4 * dt, 3 * dt);     // stopping: the brake in stepPlayer does it
    if (b.rib) {
      const r = RIBS.find(q => q.name === b.rib);
      if (b._u === undefined) { const o = onRib(r, b.x0 ?? P.x, b.z0 ?? P.z) || { u: 0, w: 0 }; b._u = o.u; b._w = o.w; }
      b._u += P.v * dt; b._w += clamp((b.w || 0) - b._w, -1.2 * dt, 1.2 * dt);
      const p = ribAt(r, b._u), f = [Math.sin(p.h), Math.cos(p.h)];
      P.x = p.x - f[1] * b._w; P.z = p.z + f[0] * b._w; P.h = p.h;
      if (b.rib === 'on' && b._u > r.len - 1) { const m = locate(P.x, P.z); HWY.bot = { lane: 3, v: b.v, _s: m.s, _d: m.d }; }
      if (b.stopAt !== undefined && b._u + api.carHalf > b.stopAt - 0.8 - P.v * P.v / 14) b.stopping = true;
      return;
    }
    if (b._s === undefined) { const m = locate(b.x0 ?? P.x, b.z0 ?? P.z); b._s = m.s; b._d = m.d; }
    const td = b.d ?? laneC(b.lane), dd = clamp(td - b._d, -(b.lat || 1.1) * dt, (b.lat || 1.1) * dt);
    b._s += P.v * dt; b._d += dd;
    const [x, z] = W(b._s, b._d);
    P.x = x; P.z = z; P.h = headN(b._s) - Math.atan2(dd / dt, Math.max(P.v, 1));
  }
  HWY.setBot = (o) => {             // tests: start the autopilot from where the car was before this step
    const prev = HWY.bot; HWY.bot = Object.assign({}, o);
    if (prev && prev._s !== undefined && !o.rib) { HWY.bot._s = prev._s; HWY.bot._d = prev._d; }
    if (prev && prev._u !== undefined && o.rib === prev.rib) { HWY.bot._u = prev._u; HWY.bot._w = prev._w; }
  };

  // ---------- every sim step ----------
  HWY.step = (dt) => {
    if (P.failed || P.done) return;
    if (HWY.bot) stepBot(dt); else boost(dt);
    locatePlayer();
    if (!RS.truckOut && PL.mainLane !== null && PL.mainLane <= 2 && PL.s > A0 + 60 && PL.s < SV - 900 && !HWY.noTraffic) {
      RS.truckOut = true;
      const ts = PL.s + 430;
      for (const c of HWY.AIS) if (c.dir > 0 && occ(c, 2) && Math.abs(c.s - ts) < 90) despawn(c);
      HWY.AIS = HWY.AIS.filter(c => !c.gone);
      HWY.truck = spawn(1, 2, ts, { kind: 'truck', v: 70 / 3.6, v0: 70 / 3.6, slow: true });
    }
    feed(dt);
    for (const c of HWY.AIS) stepAI(c, dt);
    for (const c of STOPPED) lights(c.m, false, 0, true);
    { const bl = Math.floor(api.now * 3) % 2 === 0; const t = STOPPED.find(c => c.tow); t.bar[0].material = bl ? api.MAT.amberOn : api.MAT.amberOff; t.bar[1].material = bl ? api.MAT.amberOff : api.MAT.amberOn; }
    if (rules(dt)) return;
    if (api.now - (SAFE.length ? SAFE[SAFE.length - 1].t : -9) > 0.5 && api.now >= RS.graceT && poseOk()) { SAFE.push({ t: api.now, x: P.x, z: P.z, h: P.h, v: P.v }); if (SAFE.length > 14) SAFE.shift(); }
  };
  function finish(missed) {
    P.done = true;
    const t = Math.round(P.t), n = api.mistakes;
    const did = [RS.f.merged && 'merged', RS.truckPassed && 'passed the slow truck', RS.f.svPassed && !RS.f.moveOver && 'moved over for the stopped car', RS.f.dropPassed && 'handled the lane drop'].filter(Boolean);
    $('doneText').textContent = (missed ? 'Highway: you missed Exit 14, so the drive ended there. ' : 'Highway: ' + (did.length ? did.join(', ') + ', and ' : '') + 'took Exit 14. ') +
      RS.changes + ' lane change' + (RS.changes === 1 ? '' : 's') + '. Time ' + Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0') + '.';
    $('doneScore').textContent = n ? 'Finished with ' + n + (n === 1 ? ' mistake' : ' mistakes') + ' (−' + n + (n === 1 ? ' point' : ' points') + ')' : 'Finished with no mistakes (0 points). No rules broken!';
    $('doneScore').classList.toggle('neg', n > 0);
    api.fillList($('doneList')); $('doneList').hidden = !n;
    if (window.RR_LEVEL && window.RR_LEVEL.levelCard) window.RR_LEVEL.levelCard();
    $('warn').hidden = true; $('mlist').hidden = true; $('done').hidden = false;
    api.beep(660, 0, 0.15, 0.1, 'sine'); api.beep(880, 0.16, 0.25, 0.1, 'sine');
  }

  // ---------- reset / stop ----------
  const GOAL = 'MULTI-LANE HIGHWAY (100 km/h, about 5 minutes): merge from the on-ramp, pass a slow truck and move back right, move over for a stopped car, handle a lane that ends, then take Exit 14 and stop at the stop sign.' +
    '<small>Every lane change: signal, mirror, SHOULDER CHECK (LOOK LEFT or RIGHT twice), then move into a gap of at least 2 seconds. Keep right except to pass. Keep 2 seconds behind the vehicle ahead. Slow down in the exit lane, not on the highway.</small>';
  HWY.reset = () => {
    HWY.active = true; root.visible = true; for (const c of STOPPED) c.m.visible = true;
    document.body.classList.add('rrHighway');
    for (const c of HWY.AIS) despawn(c); HWY.AIS = []; HWY.truck = null; HWY.bot = null;
    const p = ribAt(RAMP_ON, START_U), f = [Math.sin(p.h), Math.cos(p.h)], w = 0;
    Object.assign(P, { x: p.x - f[1] * w, z: p.z + f[0] * w, h: p.h, v: 0, wheel: 0, lot: false, lotFwd: false, backedOut: true, curb: false });
    RS = { lane: null, sigSide: 0, sigStart: -99, sigLast: -99, mirT: { '-1': -99, 1: -99 }, shT: { '-1': -99, 1: -99 }, graceT: api.now + 1, changes: 0, lcT: -99, rightT: -99, cancel: null,
      entry: {}, darkT: 0, blindT: 0, hbT: 0, shoT: 0, overT: 0, closeT: 0, stopT: 0, slowT: 0, leftT: 0, exSlowT: 0, strT: 0, f: {}, stopped: 0, truckOut: false, truckPassed: false, onExit: false, lead: null };
    PL = null; locatePlayer();
    SAFE = [{ t: api.now, x: P.x, z: P.z, h: P.h, v: 0 }];
    spawnT = 0;
    if (!HWY.noTraffic) seed();
    { const r = HWY.AIS.filter(c => c.dir > 0 && c.lane === 2).reduce((m, c) => (!m || c.s < m.s ? c : m), null); RS.emitNext = api.now + (r ? Math.max(0, headway(1, 2) - (r.s - 30) / r.v) : 0); }
    $('goalText').innerHTML = GOAL;
    hintEl(); HWY.hintText = '';
  };
  HWY.stop = () => {
    if (!HWY.active && !HWY.AIS.length) return;
    HWY.active = false; root.visible = false; for (const c of STOPPED) c.m.visible = false;
    document.body.classList.remove('rrHighway');
    for (const c of HWY.AIS) despawn(c); HWY.AIS = [];
    const h = document.getElementById('hwHint'); if (h) h.hidden = true;
  };
  HWY.where = () => {
    if (!HWY.active || !PL) return 'Highway';
    if (PL.ramp === 'on' && PL.s < A0) return 'Highway · on-ramp';
    if (PL.ramp === 'exit') return 'Highway · exit ramp';
    if (PL.lane === 3) return 'Highway · ' + (PL.s < A2 ? 'acceleration lane' : PL.s < ADD2 ? 'added lane' : 'exit lane');
    const k = (Math.max(0, PL.s - A0) / 1000).toFixed(1);
    return 'Highway · km ' + k + (PL.mainLane !== null ? ' (' + ['left', 'middle', 'right'][PL.mainLane] + ' lane)' : '');
  };

  // ---------- HUD: GPS, limit, learner hints ----------
  function hintsOn() {
    if (HWY.hintsOverride !== null) return HWY.hintsOverride;
    const L2 = String((window.RR_LEVEL && window.RR_LEVEL.level) || '').toLowerCase();
    if (L2) return L2.startsWith('learn');
    return !api.testMode();
  }
  function hintEl() {
    let el = document.getElementById('hwHint');
    if (!el) {
      const g = document.getElementById('gps'); if (!g) return null;
      el = document.createElement('div'); el.id = 'hwHint';
      el.style.cssText = 'order:3;width:100%;margin-top:2px;font-size:10px;line-height:1.15;color:#1b1f24;background:#ffd84a;border-radius:4px;padding:2px 4px;font-weight:700';
      g.insertBefore(el, document.getElementById('gpsCount'));
    }
    return el;
  }
  const km = (m) => (m >= 1000 ? (m / 1000).toFixed(1) + ' km' : Math.max(0, Math.round(m / 10) * 10) + ' m');
  // upcoming manoeuvres for the NEXT / AFTER THAT lines (s = where each one happens)
  const EVENTS = [
    { id: 'merge', s: A0, t: 'Merge onto the highway' },
    { id: 'truck', s: 0, t: 'Slow truck ahead: pass it on the left' },
    { id: 'sv', s: SV - 16, t: 'Stopped vehicle on the right shoulder: move over' },
    { id: 'add', s: ADD0, t: 'Lane added on the right: keep right' },
    { id: 'drop', s: ADD1, t: 'Right lane ends: merge left' },
    { id: 'exitR', s: EX0 - 1500, t: 'Exit 14: move to the right lane' },
    { id: 'exit', s: EX0, t: 'Exit 14, Road 26: take the exit lane' },
    { id: 'curve', s: EX_D + RAMP_EX.uC0, t: 'Ramp curve: slow to 50 km/h' },
    { id: 'stop', s: EX_D + RAMP_EX.uStop, t: 'Stop at the stop sign' },
  ];
  function gpsNow() {
    const s = PL.s, ln = PL.lane;
    if (PL.ramp === 'exit') {
      if (PL.u < RAMP_EX.uSign) return ['↱', 'Exit ramp: slow down for the 50 km/h curve', km(RAMP_EX.uC0 - PL.u), 'curve'];
      if (PL.u < RAMP_EX.uC1) return ['↱', 'Curve: 50 km/h', '', 'curve'];
      return ['⚑', 'Stop at the STOP sign', Math.max(0, Math.round(RAMP_EX.uStop - PL.u - api.carHalf)) + ' m', 'stop'];
    }
    if (s < A0 || (ln === 3 && s < A2)) {
      if (s < A0 - 120) return ['↑', 'On-ramp: speed up to match the traffic', km(A1 - s), 'merge'];
      return ['↖', 'Signal LEFT, mirror, shoulder check, merge into a gap', km(A1 - s) + ' left', 'merge'];
    }
    if (s > ADD1 - 700 && s < ADD2 + 50) {
      if (ln === 3) return ['↖', 'Right lane ends: signal LEFT and merge into a gap', km(ADD1 - s), 'drop'];
      return ['↑', 'Right lane ends ahead: let merging cars in', km(ADD1 - s), 'drop'];
    }
    if (s > EX0 - 1600) {
      if (ln === 3 && s > EX0) return ['↱', 'In the exit lane: now slow down', km(EX_D - s), 'exit'];
      if (s > EX0 - 100) return ['↱', ln === 2 ? 'Signal RIGHT, check, move into the exit lane' : 'Exit 14: move right now', km(EX_D - s), 'exit'];
      return ['↱', ln === 2 ? 'Exit 14, Road 26: stay in the right lane' : 'Exit 14, Road 26: move to the right lane early', km(EX0 - s), 'exitR'];
    }
    if (s > ADD0 - 150 && s < ADD1 - 700) return ['↗', ln === 3 ? 'Keep right (the added lane ends later)' : 'Lane added on the right: keep right, move into it', '', 'add'];
    if (s > SV - 800 && s < SV + 20) return ['↖', 'Stopped vehicle on the shoulder: move over a lane (or slow to 60)', km(SV - 16 - s), 'sv'];
    const tr = HWY.truck && !HWY.truck.gone ? HWY.truck : null;
    if (tr && tr.s - s > -25 && tr.s - s < 320 && !RS.truckPassed) return ['↖', ln === 2 ? 'Slow truck ahead: pass it on the LEFT' : 'Pass the truck, then move back right', km(Math.max(0, tr.s - s)), 'truck'];
    if (ln !== null && ln < 2) return ['↗', 'Keep right except to pass: move back right when it is safe', '', 'keep'];
    return ['↑', 'Follow the highway (100 km/h)', '', 'keep'];
  }
  function hintNow() {
    const s = PL.s, ln = PL.lane;
    if (P.gear === 'P' || P.gear === 'N') return 'Seatbelt (K), then shift to ' + (P.trans === 'manual' ? '1st' : 'D') + ' and speed up along the ramp.';
    if ((s < A0 || (ln === 3 && s < A2)) && s > A0 - 150) {
      if (kmh() < 80) return 'Speed up in the acceleration lane: match the traffic (about 100 km/h).';
      if (RS.sigSide !== -1 || !P.signal) return 'Signal LEFT (Q). Then mirror and shoulder check (LOOK LEFT twice).';
      if (api.now - RS.shT[-1] > 6) return 'Shoulder check: LOOK LEFT twice. Find a gap of at least 2 seconds.';
      return 'Merge smoothly into the gap. Do not stop in the acceleration lane.';
    }
    if (RS.lead && P.v > 11 && RS.lead.g / P.v < 2.2) return 'Too close: drop back to at least 2 seconds behind.';
    if (ln === 3 && s > ADD1 - 400 && s < ADD2) return 'Signal LEFT, shoulder check, and merge before the lane ends.';
    if (s > SV - 500 && s < SV) return ln === 2 ? 'Flashing lights ahead on the shoulder: signal left and move over, or slow to 60 km/h.' : 'Good: you moved over. Stay here until you are past.';
    if (s > EX0 - 900 && s < EX0 && ln !== 2) return 'Move to the right lane now so you are ready for the exit.';
    if (s > EX0 && s < EX_D && ln === 2) return 'Signal RIGHT, shoulder check right, move into the exit lane, then slow down.';
    if (PL.ramp === 'exit' && PL.u < RAMP_EX.uC0 && kmh() > 55) return 'Brake now, on the straight: 50 km/h for the curve.';
    if (ln === 0 && s > A2) return 'Left lane is for passing. Signal right and move back when it is safe.';
    return '';
  }
  function gpsSet(o) {           // the shared 3-level GPS helper in sim.js when it exists; otherwise our own small lines
    if (window.RR_GPS_SET) { window.RR_GPS_SET(o); return; }
    $('gpsArrow').textContent = o.arrow; $('gpsText').textContent = o.now; $('gpsDist').textContent = o.dist;
    const t = $('gpsText');
    for (const [idn, val] of [['gpsNext', o.next], ['gpsThen', o.then]]) {
      let el = document.getElementById(idn);
      if (!el && t) { el = document.createElement('div'); el.id = idn; el.style.cssText = 'order:2;width:100%;font-size:9.5px;line-height:1.15;opacity:.8;font-weight:600'; (idn === 'gpsNext' ? t : document.getElementById('gpsNext')).after(el); }
      if (el) { if (el.textContent !== val) el.textContent = val; el.hidden = !val; }
    }
  }
  HWY.hud = () => {
    if (!PL) return;
    const adv = PL.ramp === 'exit' && PL.u > RAMP_EX.uSign - 2;
    $('limit').textContent = adv ? ADVIS : LIMIT;
    $('limitBox').classList.remove('school'); $('limitBox').classList.toggle('advis', adv);
    const [a, t, d, id] = gpsNow();
    // NEXT and AFTER THAT: the manoeuvres still ahead, announced well before they are needed
    const here = PL.ramp === 'exit' ? EX_D + PL.u : PL.s, order = EVENTS.map(e => e.id), cur = order.indexOf(id);
    const tr = HWY.truck && !HWY.truck.gone && !RS.truckPassed && HWY.truck.s > here - 30 ? HWY.truck : null;
    const up = EVENTS.filter((e, i) => (cur < 0 || i > cur) && (e.id === 'truck' ? tr && tr.s - here < 1500 : e.s > here) && e.id !== id)
      .map(e => { const at = e.id === 'truck' ? tr.s : e.s; return { at, txt: e.t + ' (' + km(at - here) + ')' }; }).sort((p, q) => p.at - q.at);
    gpsSet({ arrow: a, now: t, dist: d, next: up[0] ? 'Then: ' + up[0].txt : '', then: up[1] ? 'After that: ' + up[1].txt : '' });
    const total = EX_D + RAMP_EX.uStop - START_U, done = PL.ramp === 'exit' ? EX_D + PL.u : Math.max(0, PL.s);
    $('gpsBar').style.width = clamp(done / total * 100, 0, 100) + '%';
    $('gpsCount').textContent = 'Highway · ' + (Math.max(0, done - 260) / 1000).toFixed(1) + ' of ' + ((total - 260) / 1000).toFixed(1) + ' km';
    const el = hintEl();
    if (el) { const h = hintsOn() && !P.done ? hintNow() : ''; HWY.hintText = h; if (el.textContent !== h) el.textContent = h; el.hidden = !h; }
  };

  // ---------- MAP (routemap.js asks window.RR_COUNTRY_MAP first) ----------
  const prevMap = window.RR_COUNTRY_MAP;
  window.RR_COUNTRY_MAP = (g, side, ov) => {
    if (!HWY.active) return prevMap ? prevMap(g, side, ov) : false;
    const span = ov ? EX_D + 700 : 2400, s0 = ov ? 0 : clamp((PL ? PL.s : 0) - 900, 0, L - 2400), s1 = s0 + span;   // the start overview shows the whole drive
    const [ax, az] = W(s0, 0), [bx, bz] = W(s1, 0), cx = (ax + bx) / 2 + (ov ? 120 : 0), cz = (az + bz) / 2, k = side / (span + 100);
    const at = (x, z) => [side / 2 + (x - cx) * k, side / 2 + (z - cz) * k];
    g.fillStyle = '#5b7a3a'; g.fillRect(0, 0, side, side);
    const path = (pts, col, wd) => { g.strokeStyle = col; g.lineWidth = wd; g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, z], i) => { const [px, pz] = at(x, z); if (i) g.lineTo(px, pz); else g.moveTo(px, pz); }); g.stroke(); };
    const mainPts = []; for (let s = s0; s <= s1; s += 40) mainPts.push(W(s, 0));
    path(mainPts, '#6d7178', Math.max(4, 32 * k));
    for (const r of RIBS) path(r.pts, '#6d7178', Math.max(2, 8 * k));
    const route = []; for (let s = Math.max(s0, A0); s <= Math.min(s1, EX_D); s += 40) route.push(W(s, laneC(2)));
    path(RAMP_ON.pts, '#4da3ff', Math.max(2, 4 * k)); path(route, '#4da3ff', Math.max(2, 4 * k)); path(RAMP_EX.pts.slice(0, Math.ceil(RAMP_EX.uStop / 2)), '#4da3ff', Math.max(2, 4 * k));
    { const [x, y] = at(P.x, P.z); g.save(); g.translate(x, y); g.rotate(-P.h + Math.PI); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, -side * 0.025); g.lineTo(side * 0.016, side * 0.018); g.lineTo(-side * 0.016, side * 0.018); g.closePath(); g.fill(); g.restore(); }
    g.fillStyle = '#e8eef5'; g.font = '600 ' + Math.round(side * 0.026) + 'px system-ui,sans-serif'; g.textAlign = 'left'; g.fillText('Highway: blue = your route to Exit 14', side * 0.03, side - side * 0.03);
    return true;
  };

  // SCENARIO menu buttons with data-hw start this course
  document.querySelectorAll('[data-hw]').forEach(bt => bt.addEventListener('click', () => { api.start(); bt.blur(); }));

  // ---------- tests ----------
  HWY.snap = (x, z, height = 60, w = 1200, h = 800, tilt = 0) => {
    const r = api.renderer, cam = new THREE.PerspectiveCamera(55, w / h, 1, 3000);
    cam.position.set(x, height, z + 0.01 + tilt); cam.lookAt(x, 0, z);
    const fog = scene.fog, size = new THREE.Vector2(); r.getSize(size);
    scene.fog = null; r.setScissorTest(false); r.setSize(w, h, false); r.setViewport(0, 0, w, h);
    r.render(scene, cam);
    const url = r.domElement.toDataURL('image/png');
    scene.fog = fog; r.setSize(size.x, size.y, false);
    return url;
  };
  HWY.inBox = (x, z) => x >= BOX.x0 && x <= BOX.x1 && z >= BOX.z0 && z <= BOX.z1;
  HWY.state = () => RS; HWY.pl = () => PL;
  HWY.K = { A0, A1, A2, SV, ADD0, ADD1, ADD2, EX0, EX1, EX_D, L, LW, Y, EDGE0, START_U, RAMP_EX };
  HWY.W = W; HWY.locate = locate; HWY.laneC = laneC; HWY.headN = headN; HWY.spawn = spawn; HWY.ribAt = ribAt; HWY.RIBS = RIBS;
  HWY.place = (s, d, v = 0) => {            // put the student on the main road at s, d (metres right of the median), speed v (m/s)
    const [x, z] = W(s, d);
    Object.assign(P, { x, z, h: headN(s), v, wheel: 0, hold: v });
    SAFE = [{ t: api.now, x, z, h: P.h, v }]; RS.graceT = api.now + 0.5; locatePlayer(); RS.lane = PL.lane;
  };
  HWY.placeRib = (name, u, w = 0, v = 0) => {
    const r = RIBS.find(q => q.name === name), p = ribAt(r, u), f = [Math.sin(p.h), Math.cos(p.h)];
    Object.assign(P, { x: p.x - f[1] * w, z: p.z + f[0] * w, h: p.h, v, wheel: 0, hold: v });
    SAFE = [{ t: api.now, x: P.x, z: P.z, h: P.h, v }]; RS.graceT = api.now + 0.5; locatePlayer(); RS.lane = PL.lane;
  };
  window.RR_HWY = HWY;
  return HWY;
}
