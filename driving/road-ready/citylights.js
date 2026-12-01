// ==========================================================
//  ROAD READY - COMPLEX TRAFFIC LIGHTS - V1
//  Courses: 'City: complex traffic lights' (?course=citylights, SCENARIO = 'citylights') and
//  'Read the lights drill' (?course=readlights, SCENARIO = 'readlights').
//  Its own map box: x 800 to 2600, z 1500 to 3000 (CL.inBox tests exactly that box). Flat (clY = 0).
//  A Winnipeg-style DOWNTOWN GRID: 3 x 2 signalised intersections of 4- and 6-lane arterials,
//  50 km/h, raised medians, buildings and sidewalks:
//     A King St  & Central Ave : Manitoba FLASHING GREEN advance for eastbound, then green both ways
//                                (permissive lefts on the green ball for everyone else)
//     B Main St  & Central Ave : protected-only lefts: LEFT-TURN-ONLY HEADS (green / amber / red arrows),
//                                eastbound DOUBLE LEFT
//     C Garry St & Central Ave : 5-section heads on Garry (green left arrow with the red ball, then the
//                                green ball = permissive); eastbound RIGHT-TURN-ONLY lane with a GREEN RIGHT
//                                ARROW beside the red ball; NO RIGHT TURN ON RED southbound
//     D King St  & Market Ave  : FLASHING RED all ways (= a four-way stop)
//     E Main St  & Market Ave  : plain two-phase lights; NO LEFT TURN eastbound (no left lane there),
//                                NO RIGHT TURN ON RED northbound, right-turn-only lanes west- and southbound
//     F Garry St & Market Ave  : FLASHING AMBER on Market (caution), FLASHING RED on Garry (stop)
//  Every approach: dedicated left-turn bay(s) opening 60 m before the stop line (dashed, then a SOLID
//  line for the last 30 m), right-turn-only or shared through/right curb lanes, painted lane arrows,
//  overhead lane-use signs and a street-name blade on the mast arm, one signal head over each lane
//  plus one on the far-right pole, stop lines, crosswalks with WALK / flashing HAND / COUNTDOWN.
//  Signal lamps are emissive (MeshBasic) material swaps on merged meshes (one mesh per section group).
//  AI cars choose lanes, use the bays, obey every display (amber: stop if they can; permissive left
//  waits for oncoming cars and people; right on red after a full stop unless signed; flashing red =
//  all-way stop, first stopped goes first; flashing amber = go with care). People walking cross on
//  WALK only (at the flashing intersections, when no car is close).
//  DRIVE: a random GPS route through all six intersections (7 to 9 turns), mixed tasks, ending at a
//  green flag on a street leaving the grid. The GPS (Learner / Standard) also says which lane to use.
//  The lights are 'staged' as you turn onto each block so you meet an interesting display (out of sight).
//  READ-THE-LIGHT helper (Learner only): about 70 m before each intersection a dash question about the
//  light for YOUR lane: Yes / Yes after stopping / No (keys 1 2 3, or tap) with a one-sentence reason.
//  The finish card shows the score. DRILL: you sit at a stop line; 16 rounds of light + task, score at the end.
//  MISTAKES (sim.js mistake(): -1 point each):
//   RAN A RED LIGHT · RAN A RED ARROW · WENT ON AMBER (could have stopped) · TURNED FROM THE WRONG LANE ·
//   TURNED INTO THE WRONG LANE · LEFT TURN: DIDN'T YIELD TO ONCOMING TRAFFIC · RIGHT ON RED WITHOUT A FULL
//   STOP · RIGHT ON RED WHERE IT IS NOT ALLOWED · IGNORED THE NO LEFT TURN SIGN · DIDN'T STOP AT THE
//   FLASHING RED · DIDN'T YIELD THE RIGHT-OF-WAY · DIDN'T YIELD TO A PERSON WALKING · BLOCKED THE
//   INTERSECTION · BLOCKED THE CROSSWALK · STOPPED PAST THE STOP LINE · CHANGED LANES IN THE INTERSECTION ·
//   LANE CHANGE OVER A SOLID LINE · NO SIGNAL FOR A LANE CHANGE · NO SHOULDER CHECK · NO LEFT / RIGHT
//   SIGNAL · SPEEDING · HIT THE CURB / CRASH / YOU HIT A PERSON / WRONG SIDE OF THE ROAD (put back) ·
//   NO HEADLIGHTS · COULDN'T SEE THE ROAD · NO SEATBELT.
//   'RAN A RED ARROW' and "DIDN'T STOP AT THE FLASHING RED" are added to the Road test SERIOUS list.
//  sim.js calls makeCityLights(api) once (hooks marked 'CXL'), then CL.reset() / CL.stop() from reset(),
//  CL.step(dt) every sim step while CL.active, CL.hud() after hud(), CL.where() for the mistakes list.
//  window.RR_CITY = CL (tests). Units: metres, seconds. x = east, z = south, y = up (same as sim.js).
//
//  SOURCES (MPI Driver's Handbook, https://apps.mpi.mb.ca/comms/drivershandbook/ ; written from memory,
//  no web access while building; every 'CHECK:' needs Rory to confirm):
//   - Traffic signals: red = stop and stay stopped; amber = stop if you can do so safely, otherwise go
//     with caution; green = go if the way is clear, yield to people and vehicles still in the intersection.
//   - FLASHING GREEN (Manitoba 'advance green'): you may turn left, go straight or turn right; oncoming
//     traffic faces a red light. CHECK: in Manitoba the flashing green ends by going to a solid green for
//     both directions (used here) - some intersections show an amber first. CHECK: whether the handbook
//     says the parallel crosswalk shows DON'T WALK during the advance (used here).
//   - Green arrow: protected turn in that direction; amber arrow: the protected turn is ending; red arrow:
//     you may not turn that way. CHECK: a left turn on a red arrow is never allowed (used here).
//   - Left turn on a green ball: yield to oncoming traffic and to people crossing; you may move into the
//     intersection to wait if the way ahead is clear. CHECK: the handbook's wording about waiting inside.
//   - Right turn on red: after a full stop, yield to people and cross traffic, unless a NO RIGHT TURN ON
//     RED sign is posted. Left on red is only allowed from a one-way onto a one-way (none here).
//   - Flashing red = treat it like a stop sign (all-way when every direction flashes red). Flashing amber =
//     proceed with caution. CHECK: the right-of-way order at an all-way flashing red (first to stop goes
//     first, tie = car on the right, used for the AI cars).
//   - Lanes: choose your lane well before the intersection; signal, check your mirror and do a shoulder
//     check before a lane change; never change lanes in an intersection; solid white lines near an
//     intersection mean don't change lanes. Turn from the correct lane into the corresponding lane
//     (left turn into the left-most lane going your way, right turn into the right lane; double left:
//     each lane into its own lane). CHECK: the handbook diagram for dual left turns.
//   - Pedestrian signals: WALK = may start crossing; flashing HAND = don't start, finish crossing
//     (the COUNTDOWN shows the seconds left); steady HAND = don't start. CHECK: whether the countdown in
//     Winnipeg ends with the green (used here) or with the amber.
//   - Lane-use signs and pavement arrows show which way each lane may go.
//     CHECK: the signal head layout (5-section heads with the arrows at the bottom; arrows-only heads
//     over left-turn bays) matches what Winnipeg uses.
//   - Speed: 50 km/h in cities unless posted. Stop at the stop line, before the crosswalk; never stop in
//     a crosswalk or block an intersection.
// ==========================================================
import * as THREE from 'three';

export const CL_BOX = { x0: 800, x1: 2600, z0: 1500, z1: 3000 };
export function clY() { return 0; }          // CXL: the city is flat (rrY() in sim.js calls this inside the box)

export function makeCityLights(api) {
  const { scene, P } = api;
  const $ = (id) => document.getElementById(id);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const rightOf = (d) => [-d[1], d[0]];
  const leftOf = (d) => [d[1], -d[0]];
  const kmh = () => Math.abs(P.v) * 3.6;
  const fwd = () => [Math.sin(P.h), Math.cos(P.h)];
  const headOf = (v) => Math.atan2(v[0], v[1]);
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- layout ----------
  const LW = 3.4, CORE = 0.5, STOPB = 5.0, CWN = 1.0, CWF = 4.2, BAY_OPEN = 60, SOLID = 30, FIL = 7, SW = 4.5, STUB = 200, NOSE = 4.6;
  const LIMIT = 50, WALK_T = 7;
  const XS = [1450, 1700, 1950], ZS = [2100, 2350];
  const DV = { E: [1, 0], W: [-1, 0], N: [0, -1], S: [0, 1] };
  const OPP = { E: 'W', W: 'E', N: 'S', S: 'N' };
  const LEFTK = { E: 'N', N: 'W', W: 'S', S: 'E' };
  const RIGHTK = { E: 'S', S: 'W', W: 'N', N: 'E' };
  const turnKey = (K, m) => (m === 'L' ? LEFTK[K] : m === 'R' ? RIGHTK[K] : K);
  const moveOf = (K1, K2) => (K2 === K1 ? 'S' : K2 === LEFTK[K1] ? 'L' : K2 === RIGHTK[K1] ? 'R' : 'U');
  const DIRNAME = { E: 'eastbound', W: 'westbound', N: 'northbound', S: 'southbound' };
  // roads: n[t] = [left-bay slots, through lanes] for each direction (t = +1: east / south, t = -1: west / north)
  const ROADS = [
    { id: 'central', name: 'Central Ave', ax: 'x', c: ZS[0], n: { 1: [2, 3], '-1': [1, 3] } },
    { id: 'market', name: 'Market Ave', ax: 'x', c: ZS[1], n: { 1: [1, 2], '-1': [1, 2] } },
    { id: 'king', name: 'King St', ax: 'z', c: XS[0], n: { 1: [1, 2], '-1': [1, 2] } },
    { id: 'main', name: 'Main St', ax: 'z', c: XS[1], n: { 1: [1, 3], '-1': [1, 3] } },
    { id: 'garry', name: 'Garry St', ax: 'z', c: XS[2], n: { 1: [1, 2], '-1': [1, 2] } },
  ];
  const sbOf = (r, t) => r.n[t][0];
  const nlOf = (r, t) => r.n[t][0] + r.n[t][1];
  for (const r of ROADS) { r.wMin = -(CORE + nlOf(r, -1) * LW); r.wMax = CORE + nlOf(r, 1) * LW; r.segs = []; }
  const roadPt = (r, s, w) => (r.ax === 'x' ? [s, r.c + w] : [r.c - w, s]);
  const toRoad = (r, x, z) => (r.ax === 'x' ? [x, z - r.c] : [z, r.c - x]);
  const DK = (r, t) => (r.ax === 'x' ? (t > 0 ? 'E' : 'W') : (t > 0 ? 'S' : 'N'));
  const tOf = (K) => (K === 'E' || K === 'S' ? 1 : -1);
  const slotW = (k) => CORE + (k + 0.5) * LW;          // lane centre, metres to the right of the centre line (for that direction)
  // approaches: lanes from the centre line out to the curb. L left only, S straight, SR straight or right,
  // R right only, X raised median (a bay slot not used here). lh = left-turn-only heads, l5 = 5-section head
  // with left arrows over the left lane, r5 = 5-section head with right arrows over the right lane.
  const APPS = {
    A: { E: { lanes: ['X', 'L', 'S', 'S', 'SR'] }, W: { lanes: ['L', 'S', 'S', 'SR'] }, S: { lanes: ['L', 'S', 'SR'] }, N: { lanes: ['L', 'S', 'SR'] } },
    B: { E: { lanes: ['L', 'L', 'S', 'S', 'SR'], lh: 1 }, W: { lanes: ['L', 'S', 'S', 'SR'], lh: 1 }, S: { lanes: ['L', 'S', 'S', 'SR'], lh: 1 }, N: { lanes: ['L', 'S', 'S', 'SR'], lh: 1 } },
    C: { E: { lanes: ['X', 'L', 'S', 'S', 'R'], r5: 1 }, W: { lanes: ['L', 'S', 'S', 'SR'] }, S: { lanes: ['L', 'S', 'SR'], l5: 1, noRtor: 1 }, N: { lanes: ['L', 'S', 'SR'], l5: 1 } },
    D: { E: { lanes: ['L', 'S', 'SR'] }, W: { lanes: ['L', 'S', 'SR'] }, S: { lanes: ['L', 'S', 'SR'] }, N: { lanes: ['L', 'S', 'SR'] } },
    E: { E: { lanes: ['X', 'S', 'SR'], noLeft: 1 }, W: { lanes: ['L', 'S', 'R'] }, S: { lanes: ['L', 'S', 'S', 'R'] }, N: { lanes: ['L', 'S', 'S', 'SR'], noRtor: 1 } },
    F: { E: { lanes: ['L', 'S', 'SR'] }, W: { lanes: ['L', 'S', 'SR'] }, S: { lanes: ['L', 'S', 'SR'] }, N: { lanes: ['L', 'S', 'SR'] } },
  };
  const LANE_MOVES = { L: ['L'], S: ['S'], SR: ['S', 'R'], R: ['R'], LS: ['L', 'S'], X: [] };
  const LANE_WORD = { L: 'left-turn lane', S: 'through lane', SR: 'through / right lane', R: 'right-turn-only lane', X: '' };
  // signal plans (seconds). s: display per approach (K = direction of travel); missing = red ball.
  // b: ball R Y G FG (flashing green) FR (flashing red) FY (flashing amber); la: left arrow GA YA RA; ra: right arrow GA YA.
  // walk: which crosswalks (by leg) show WALK in that phase.
  const g_ = { b: 'G' }, y_ = { b: 'Y' };
  const PLANS = {
    A: [{ d: 8, s: { E: { b: 'FG' } } }, { d: 14, s: { E: g_, W: g_ }, walk: 'NS' }, { d: 3.5, s: { E: y_, W: y_ } }, { d: 1.5, s: {} },
      { d: 13, s: { N: g_, S: g_ }, walk: 'EW' }, { d: 3.5, s: { N: y_, S: y_ } }, { d: 1.5, s: {} }],
    B: [{ d: 8, s: { E: { b: 'R', la: 'GA' }, W: { b: 'R', la: 'GA' } } }, { d: 3, s: { E: { b: 'R', la: 'YA' }, W: { b: 'R', la: 'YA' } } }, { d: 1, s: {} },
      { d: 15, s: { E: g_, W: g_ }, walk: 'NS' }, { d: 3.5, s: { E: y_, W: y_ } }, { d: 1.5, s: {} },
      { d: 7, s: { N: { b: 'R', la: 'GA' }, S: { b: 'R', la: 'GA' } } }, { d: 3, s: { N: { b: 'R', la: 'YA' }, S: { b: 'R', la: 'YA' } } }, { d: 1, s: {} },
      { d: 15, s: { N: g_, S: g_ }, walk: 'EW' }, { d: 3.5, s: { N: y_, S: y_ } }, { d: 1.5, s: {} }],
    C: [{ d: 8, s: { N: { b: 'R', la: 'GA' }, S: { b: 'R', la: 'GA' }, E: { b: 'R', ra: 'GA' } } }, { d: 3, s: { N: { b: 'R', la: 'YA' }, S: { b: 'R', la: 'YA' }, E: { b: 'R', ra: 'YA' } } }, { d: 1, s: {} },
      { d: 13, s: { N: g_, S: g_ }, walk: 'EW' }, { d: 3.5, s: { N: y_, S: y_ } }, { d: 1.5, s: {} },
      { d: 15, s: { E: g_, W: g_ }, walk: 'NS' }, { d: 3.5, s: { E: y_, W: y_ } }, { d: 1.5, s: {} }],
    E: [{ d: 15, s: { N: g_, S: g_ }, walk: 'EW' }, { d: 3.5, s: { N: y_, S: y_ } }, { d: 1.5, s: {} },
      { d: 15, s: { E: g_, W: g_ }, walk: 'NS' }, { d: 3.5, s: { E: y_, W: y_ } }, { d: 1.5, s: {} }],
  };
  const FLASH = { D: { E: 'FR', W: 'FR', N: 'FR', S: 'FR' }, F: { E: 'FY', W: 'FY', N: 'FR', S: 'FR' } };

  // nodes (intersections): A B C on Central (north row), D E F on Market (south row)
  const NODES = [];
  for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) {
    const key = 'ABCDEF'[j * 3 + i], ew = ROADS[j], ns = ROADS[2 + i];
    const n = { key, i, j, x: XS[i], z: ZS[j], ew, ns, legs: {}, app: APPS[key], plan: PLANS[key] || null, flash: FLASH[key] || null, t0: 0, force: null,
      x0: ns.c - ns.wMax, x1: ns.c - ns.wMin, z0: ew.c + ew.wMin, z1: ew.c + ew.wMax, name: ns.name + ' & ' + ew.name };
    if (n.plan) n.cyc = n.plan.reduce((a, p) => a + p.d, 0);
    n.peds = !!n.plan;       // pedestrian signals only where there is a cycle
    NODES.push(n);
  }
  const nodeByKey = (k) => NODES.find(n => n.key === k);
  const sRange = (n, r) => (r === n.ew ? [n.x0, n.x1] : [n.z0, n.z1]);
  const roadFor = (n, K) => (K === 'E' || K === 'W' ? n.ew : n.ns);
  // segments: stubs at both ends of every road, and the blocks between the nodes
  const SEGS = [];
  for (const r of ROADS) {
    const ns = NODES.filter(n => n.ew === r || n.ns === r).sort((a, b) => sRange(a, r)[0] - sRange(b, r)[0]);
    const mk = (s0, s1, nA, nB) => { const g = { id: SEGS.length, r, s0, s1, L: s1 - s0, nA, nB, stub: !nA || !nB }; SEGS.push(g); r.segs.push(g);
      if (nA) nA.legs[DK(r, 1)] = g; if (nB) nB.legs[DK(r, -1)] = g; return g; };
    mk(sRange(ns[0], r)[0] - STUB, sRange(ns[0], r)[0], null, ns[0]);
    for (let k = 0; k + 1 < ns.length; k++) mk(sRange(ns[k], r)[1], sRange(ns[k + 1], r)[0], ns[k], ns[k + 1]);
    mk(sRange(ns[ns.length - 1], r)[1], sRange(ns[ns.length - 1], r)[1] + STUB, ns[ns.length - 1], null);
  }
  const endN = (g, t) => (t > 0 ? g.nB : g.nA), startN = (g, t) => (t > 0 ? g.nA : g.nB);
  const sOf = (g, t, u) => (t > 0 ? g.s0 + u : g.s1 - u);
  const uOf = (g, t, s) => (t > 0 ? s - g.s0 : g.s1 - s);
  const segPt = (g, t, u, wt) => roadPt(g.r, sOf(g, t, u), t * wt);
  const appOf = (g, t) => { const n = endN(g, t); return n ? n.app[DK(g.r, t)] : null; };
  const stopU = (g) => g.L - STOPB;
  // the stub-end turnaround circles
  for (const g of SEGS) if (g.stub) {
    const wc = (g.r.wMin + g.r.wMax) / 2, half = (g.r.wMax - g.r.wMin) / 2, sEnd = g.nA ? g.s1 : g.s0;
    g.bulb = { s: sEnd, wc, R: half + 4, half, xz: roadPt(g.r, sEnd, wc), back: Math.sqrt((half + 4) ** 2 - half * half) };
  }
  // is slot k of direction t on segment g a raised median at s?
  function bayOpen(g, t, k, s) {
    const a = appOf(g, t); if (!a || a.lanes[k] !== 'L') return false;
    const u = uOf(g, t, s); return u >= g.L - STOPB - BAY_OPEN;
  }
  function medianSpan(g) { return [g.nA ? g.s0 + NOSE : g.s0 + 30, g.nB ? g.s1 - NOSE : g.s1 - 30]; }
  function isMedian(g, s, w) {
    const [a, b] = medianSpan(g); if (s < a || s > b) return false;
    const aw = Math.abs(w); if (aw < CORE) return true;
    const t = w > 0 ? 1 : -1, k = Math.floor((aw - CORE) / LW);
    if (k >= sbOf(g.r, t)) return false;
    return !bayOpen(g, t, k, s);
  }

  // ---------- where is road ----------
  function nodeIn(x, z, m = 0) { return NODES.find(n => x > n.x0 - m && x < n.x1 + m && z > n.z0 - m && z < n.z1 + m) || null; }
  function onRoad(x, z) {
    for (const n of NODES) {
      if (x >= n.x0 && x <= n.x1 && z >= n.z0 && z <= n.z1) return true;
      // the paved corners (fillets)
      for (const [cx, sx] of [[n.x0, -1], [n.x1, 1]]) for (const [cz, sz] of [[n.z0, -1], [n.z1, 1]]) {
        const dx = (x - cx) * sx, dz = (z - cz) * sz;
        if (dx >= 0 && dx <= FIL && dz >= 0 && dz <= FIL && Math.hypot(dx - FIL, dz - FIL) >= FIL) return true;
      }
    }
    for (const g of SEGS) {
      const [s, w] = toRoad(g.r, x, z);
      if (g.bulb && Math.hypot(s - g.bulb.s, w - g.bulb.wc) <= g.bulb.R) return true;
      if (s >= g.s0 && s <= g.s1 && w >= g.r.wMin && w <= g.r.wMax) return !isMedian(g, s, w);
    }
    return false;
  }
  function segAt(x, z, margin = 0) {
    for (const g of SEGS) {
      const [s, w] = toRoad(g.r, x, z);
      if (s >= g.s0 - 0.01 && s <= g.s1 + 0.01 && w >= g.r.wMin - margin && w <= g.r.wMax + margin) return { g, s, w };
      if (g.bulb && Math.hypot(s - g.bulb.s, w - g.bulb.wc) <= g.bulb.R + margin) return { g, s, w };
    }
    return null;
  }

  // ---------- static scene: merged meshes ----------
  const root = new THREE.Group(); root.name = 'cityLights'; scene.add(root);
  const COL = { road: 0x3a3c41, curb: 0xcfccc2, walk: 0xb4b1a8, median: 0xbdb9ad, white: 0xf2f2f2, yellow: 0xf2c230, pole: 0x6c7178, head: 0x1c1d20, ground: 0x7a776f, plaza: 0x9d998f };
  const BLD = [0x8d8f93, 0xa59c8c, 0x7f8a96, 0xb7ab95, 0x6f6a66, 0x9aa7b0, 0xc3b8a2, 0x85776a, 0x5e6b78, 0xa8a8a2];
  const GLASS = [0x2a3644, 0x33414f, 0x1f2a36, 0x3b4a58];
  function makeBatch() {
    const pos = [], nor = [], col = [];
    return {
      add(geo, color) {
        const g = geo.index ? geo.toNonIndexed() : geo; if (!g.attributes.normal) g.computeVertexNormals();
        const p = g.attributes.position.array, n = g.attributes.normal.array, c = new THREE.Color(color);
        for (let k = 0; k < p.length; k++) { pos.push(p[k]); nor.push(n[k]); }
        for (let k = 0; k < p.length / 3; k++) col.push(c.r, c.g, c.b);
        if (g !== geo) g.dispose(); geo.dispose();
      },
      geometry() {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
        g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeBoundingSphere(); return g;
      },
    };
  }
  function mergeList(list, uv = false) {      // plain merge of geometries (positions, normals, uvs)
    const pos = [], nor = [], uvs = [];
    for (const g0 of list) {
      const q = g0.index ? g0.toNonIndexed() : g0; if (!q.attributes.normal) q.computeVertexNormals();
      pos.push(...q.attributes.position.array); nor.push(...q.attributes.normal.array); if (uv) uvs.push(...q.attributes.uv.array);
      if (q !== g0) q.dispose(); g0.dispose();
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    if (uv) geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.computeBoundingSphere(); return geo;
  }
  const vcMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
  const boxG = (w, h, d, x, y, z, ry = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (ry) g.rotateY(ry); return g.translate(x, y, z); };
  const flatG = (pts, y) => { const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))); return new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2).translate(0, y, 0); };
  // a box laid along road r: s0..s1 along, w0..w1 across, y0..y1 high
  const roadBox = (r, s0, s1, w0, w1, y0, y1) => {
    const [x, z] = roadPt(r, (s0 + s1) / 2, (w0 + w1) / 2), a = Math.abs(s1 - s0), b = Math.abs(w1 - w0);
    return r.ax === 'x' ? boxG(a, y1 - y0, b, x, (y0 + y1) / 2, z) : boxG(b, y1 - y0, a, x, (y0 + y1) / 2, z);
  };
  const S = makeBatch(), faces = new Map();   // material -> textured quads
  function quad(mat, w, h, x, y, z, ry, flat = false) {
    if (!faces.has(mat)) faces.set(mat, []);
    const g = new THREE.PlaneGeometry(w, h); if (flat) g.rotateX(-Math.PI / 2);
    faces.get(mat).push(g.rotateY(ry).translate(x, y, z));
  }
  const tex = (w, h, draw) => api.canvasTex(w, h, draw);
  const sMat = (t, fog = true) => new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide, fog });
  const arrowPath = (g, cx, cy, s, kind) => {      // black or white lane arrows on a canvas: kind L S R SR LS
    const stem = (x0, y0, x1, y1) => { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
    const head = (x, y, ang) => { g.save(); g.translate(x, y); g.rotate(ang); g.beginPath(); g.moveTo(0, -s * 0.34); g.lineTo(s * 0.28, 0); g.lineTo(-s * 0.28, 0); g.closePath(); g.fill(); g.restore(); };
    g.lineWidth = s * 0.17; g.lineCap = 'butt';
    const base = cy + s * 0.95, mid = cy + s * 0.05, top = cy - s * 0.62;
    if (kind.includes('S')) { stem(cx, base, cx, top + s * 0.2); head(cx, top + s * 0.2, 0); }
    if (kind === 'L' || kind === 'R') {
      const sg = kind === 'L' ? -1 : 1;
      stem(cx, base, cx, mid); g.beginPath(); g.moveTo(cx, mid + g.lineWidth / 2); g.lineTo(cx, mid); g.quadraticCurveTo(cx, mid - s * 0.35, cx + sg * s * 0.35, mid - s * 0.35); g.stroke();
      head(cx + sg * s * 0.35, mid - s * 0.35, sg * Math.PI / 2);
    }
    if (kind === 'SR' || kind === 'LS') {
      const sg = kind === 'SR' ? 1 : -1, by = cy + s * 0.32;
      g.beginPath(); g.moveTo(cx, by + s * 0.15); g.quadraticCurveTo(cx, by - s * 0.15, cx + sg * s * 0.36, by - s * 0.15); g.stroke();
      head(cx + sg * s * 0.36, by - s * 0.15, sg * Math.PI / 2);
    }
  };
  // painted lane arrows (white on the road) and overhead lane-use signs (black on white)
  const PAINT = {}, LUSE = {};
  for (const k of ['L', 'S', 'R', 'SR']) {
    PAINT[k] = sMat(tex(128, 256, (g, w, h) => { g.save(); g.translate(w / 2, h / 2); g.scale(1, 2); g.translate(-w / 2, -h / 2); g.fillStyle = g.strokeStyle = 'rgba(242,242,242,0.92)'; arrowPath(g, w / 2, h / 2 - 8, 56, k); g.restore(); }));
    LUSE[k] = sMat(tex(128, 160, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 5; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = g.strokeStyle = '#111';
      arrowPath(g, w / 2, h / 2 - 4, 66, k); if (k === 'L' || k === 'R') { g.font = 'bold 22px Arial'; g.textAlign = 'center'; g.fillText('ONLY', w / 2, h - 14); } }));
  }
  const SIGNS = {
    nortor: sMat(tex(160, 200, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 5; g.strokeRect(4, 4, w - 8, h - 8);
      g.fillStyle = g.strokeStyle = '#111'; arrowPath(g, w / 2 - 6, 76, 64, 'R');
      g.strokeStyle = '#c4161c'; g.lineWidth = 9; g.beginPath(); g.arc(w / 2, 72, 50, 0, 7); g.stroke(); g.beginPath(); g.moveTo(w / 2 - 35, 37); g.lineTo(w / 2 + 35, 107); g.stroke();
      g.fillStyle = '#111'; g.font = 'bold 30px Arial'; g.textAlign = 'center'; g.fillText('ON', w / 2, 152); g.fillStyle = '#c4161c'; g.beginPath(); g.arc(w / 2, 177, 14, 0, 7); g.fill(); })),
    noleft: sMat(tex(160, 160, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 5; g.strokeRect(4, 4, w - 8, h - 8);
      g.fillStyle = g.strokeStyle = '#111'; arrowPath(g, w / 2 + 6, h / 2 + 4, 70, 'L');
      g.strokeStyle = '#c4161c'; g.lineWidth = 10; g.beginPath(); g.arc(w / 2, h / 2, 60, 0, 7); g.stroke(); g.beginPath(); g.moveTo(w / 2 - 42, h / 2 - 42); g.lineTo(w / 2 + 42, h / 2 + 42); g.stroke(); })),
    max50: api.SIGN && api.SIGN.max50,
  };
  const NAME = {};
  for (const r of ROADS) NAME[r.id] = sMat(tex(320, 64, (g, w, h) => { g.fillStyle = '#1d6b3a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 4; g.strokeRect(3, 3, w - 6, h - 6);
    g.fillStyle = '#fff'; g.font = 'bold 38px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(r.name.toUpperCase(), w / 2, h / 2 + 2); }));

  // ground
  { const gx0 = 1150, gx1 = 2250, gz0 = 1800, gz1 = 2650;
    const g = new THREE.Mesh(new THREE.PlaneGeometry(gx1 - gx0, gz1 - gz0), new THREE.MeshStandardMaterial({ color: COL.ground, roughness: 0.95 }));
    g.rotation.x = -Math.PI / 2; g.position.set((gx0 + gx1) / 2, -0.02, (gz0 + gz1) / 2); root.add(g); }
  // pavement, medians, curbs, sidewalks along every segment
  for (const g of SEGS) {
    const r = g.r;
    S.add(roadBox(r, g.s0, g.s1, r.wMin, r.wMax, 0, 0.02), COL.road);
    const [ma, mb] = medianSpan(g);
    S.add(roadBox(r, ma, mb, -CORE, CORE, 0, 0.16), COL.median);
    for (const t of [1, -1]) for (let k = 0; k < sbOf(r, t); k++) {
      const w0 = t * (CORE + k * LW), w1 = t * (CORE + (k + 1) * LW);
      const a = appOf(g, t), open = a && a.lanes[k] === 'L';
      let iv = [[ma, mb]];
      if (open) { const o = t > 0 ? [g.s1 - STOPB - BAY_OPEN, g.s1] : [g.s0, g.s0 + STOPB + BAY_OPEN]; iv = [[ma, Math.min(mb, o[0])], [Math.max(ma, o[1]), mb]].filter(([p, q]) => q - p > 0.2); }
      for (const [p, q] of iv) S.add(roadBox(r, p, q, w0, w1, 0, 0.16), COL.median);
      if (open) {     // a short taper (painted) where the bay opens
        const sOpen = t > 0 ? g.s1 - STOPB - BAY_OPEN : g.s0 + STOPB + BAY_OPEN;
        S.add(roadBox(r, sOpen - 0.15, sOpen + 0.15, w0, w1, 0.16, 0.18), COL.yellow);
      }
    }
    // the curbs and sidewalks on both edges
    for (const [we, sg] of [[r.wMax, 1], [r.wMin, -1]]) {
      const a = g.nA ? g.s0 + FIL : g.s0 + (g.bulb ? g.bulb.back : 0), b = g.nB ? g.s1 - FIL : g.s1 - (g.bulb ? g.bulb.back : 0);
      S.add(roadBox(r, a, b, we, we + sg * 0.2, 0, 0.15), COL.curb);
      S.add(roadBox(r, a, b, we + sg * 0.2, we + sg * SW, 0, 0.13), COL.walk);
    }
    if (g.bulb) {      // turnaround circle at the end of each street leaving the grid
      const B = g.bulb, [bx, bz] = B.xz;
      S.add(new THREE.CircleGeometry(B.R, 40).rotateX(-Math.PI / 2).translate(bx, 0.015, bz), COL.road);
      const out = g.nA ? 1 : -1;       // +s side is the outside for a stub after the last node
      for (let k = 0; k < 40; k++) {
        const a0 = k / 40 * Math.PI * 2, a1 = (k + 1) / 40 * Math.PI * 2, am = (a0 + a1) / 2;
        const ds = Math.cos(am) * B.R, dw = Math.sin(am) * B.R;
        if (ds * out < 0 && Math.abs(dw) < B.half + 0.5) continue;           // where the street comes in
        const [px, pz] = roadPt(r, B.s + ds, B.wc + dw), [qx, qz] = roadPt(r, B.s + Math.cos(am + 0.01) * B.R, B.wc + Math.sin(am + 0.01) * B.R);
        S.add(boxG(0.2, 0.15, B.R * (a1 - a0) + 0.05, px, 0.075, pz, Math.atan2(qx - px, qz - pz)), COL.curb);
      }
    }
  }
  // node squares, corner fillets with curbs, corner sidewalks
  for (const n of NODES) {
    S.add(boxG(n.x1 - n.x0, 0.02, n.z1 - n.z0, (n.x0 + n.x1) / 2, 0.005, (n.z0 + n.z1) / 2), COL.road);
    for (const [cx, sx] of [[n.x0, -1], [n.x1, 1]]) for (const [cz, sz] of [[n.z0, -1], [n.z1, 1]]) {
      const fx = cx + sx * FIL, fz = cz + sz * FIL, arc = [];
      for (let k = 0; k <= 10; k++) { const a = k / 10 * Math.PI / 2; arc.push([fx - sx * FIL * Math.sin(a), fz - sz * FIL * Math.cos(a)]); }
      S.add(flatG([[cx, cz], ...arc], 0.02), COL.road);
      for (let k = 0; k < 10; k++) {
        const [px, pz] = arc[k], [qx, qz] = arc[k + 1];
        S.add(boxG(0.2, 0.15, Math.hypot(qx - px, qz - pz) + 0.04, (px + qx) / 2, 0.075, (pz + qz) / 2, Math.atan2(qx - px, qz - pz)), COL.curb);
      }
      const E = FIL + SW;
      S.add(flatG([[cx + sx * FIL, cz], [cx + sx * E, cz], [cx + sx * E, cz + sz * E], [cx, cz + sz * E], [cx, cz + sz * FIL], ...arc.slice().reverse().slice(1, -1)], 0.13), COL.walk);
    }
  }
  // lane markings, stop lines, crosswalks, painted arrows
  const crossExt = FIL - Math.sqrt(FIL * FIL - (FIL - (CWN + CWF) / 2) ** 2);   // how far the crosswalk reaches past the node corner to the curb
  for (const g of SEGS) {
    const r = g.r;
    for (const t of [1, -1]) {
      const n = endN(g, t), a = appOf(g, t), nl = nlOf(r, t), sb = sbOf(r, t);
      const line = (k, u0, u1, dashed, col = COL.white) => {       // the line between slot k-1 and k
        const w = t * (CORE + k * LW);
        if (!dashed) { S.add(roadBox(r, sOf(g, t, u0), sOf(g, t, u1), w - 0.06, w + 0.06, 0.02, 0.03), col); return; }
        for (let u = u0; u < u1 - 0.5; u += 9) S.add(roadBox(r, sOf(g, t, u), sOf(g, t, Math.min(u1, u + 3)), w - 0.06, w + 0.06, 0.02, 0.03), col);
      };
      const uSt = stopU(g), uSolid = uSt - SOLID, uOpen = uSt - BAY_OPEN;
      const uStart = startN(g, t) ? CWF + 2 : 6, uEnd = n ? uSt : g.L - (g.bulb ? g.bulb.back + 4 : 0);
      for (let k = sb + 1; k < nl; k++) {          // between through lanes
        if (n) { line(k, uStart, uSolid, true); line(k, uSolid, uSt, false); } else line(k, uStart, uEnd, true);
      }
      if (n) {
        for (let k = 1; k <= sb; k++) {           // the bay lines (only where a bay is open on one side of the line)
          const lft = a.lanes[k - 1], rgt = a.lanes[k];
          if (lft !== 'L') continue;
          line(k, uOpen, uSolid, true); line(k, uSolid, uSt, false);
          void rgt;
        }
        // stop line across the lanes that are open at the line
        let k0 = 0; while (k0 < nl && a.lanes[k0] === 'X') k0++;
        S.add(roadBox(r, sOf(g, t, uSt - 0.25), sOf(g, t, uSt + 0.25), t * (CORE + k0 * LW), t * (CORE + nl * LW), 0.02, 0.035), COL.white);
        // painted arrows in every lane, 8 m and 34 m before the stop line
        a.lanes.forEach((c, k) => {
          if (c === 'X') return;
          const kind = c === 'LS' ? 'S' : c;
          for (const du of [8, 34]) {
            if (c === 'L' && du > BAY_OPEN - 6) continue;
            const [x, z] = segPt(g, t, uSt - du, slotW(k)), D = DV[DK(r, t)];
            quad(PAINT[kind], 1.5, 4.6, x, 0.035, z, headOf(D) + Math.PI, true);
          }
        });
      }
    }
    // crosswalks (continental bars) at each end that touches a node
    for (const [n, sEdge, sg] of [[g.nA, g.s0, 1], [g.nB, g.s1, -1]]) {
      if (!n) continue;
      const s0 = sEdge + sg * CWN, s1 = sEdge + sg * CWF;
      for (let w = r.wMin - crossExt + 0.4; w < r.wMax + crossExt - 0.3; w += 1.1) S.add(roadBox(r, Math.min(s0, s1), Math.max(s0, s1), w, w + 0.55, 0.02, 0.034), COL.white);
    }
  }

  // ---------- buildings ----------
  {
    const xb = [], zb = [];
    for (const r of ROADS) (r.ax === 'z' ? xb : zb).push([r.c - (r.ax === 'z' ? r.wMax : -r.wMin) - SW - 0.5, r.c + (r.ax === 'z' ? -r.wMin : r.wMax) + SW + 0.5]);
    xb.sort((a, b) => a[0] - b[0]); zb.sort((a, b) => a[0] - b[0]);
    const xi = [[1180, xb[0][0]]], zi = [[1840, zb[0][0]]];
    for (let k = 0; k + 1 < xb.length; k++) xi.push([xb[k][1], xb[k + 1][0]]); xi.push([xb[xb.length - 1][1], 2220]);
    for (let k = 0; k + 1 < zb.length; k++) zi.push([zb[k][1], zb[k + 1][0]]); zi.push([zb[zb.length - 1][1], 2610]);
    xi.forEach(([x0, x1], a) => zi.forEach(([z0, z1], b) => {
      const inner = a > 0 && a < xi.length - 1 && b === 1, near = (a > 0 && a < xi.length - 1) || b === 1;
      S.add(boxG(x1 - x0, 0.06, z1 - z0, (x0 + x1) / 2, 0.03, (z0 + z1) / 2), COL.plaza);
      const nx = Math.max(1, Math.round((x1 - x0) / 42)), nz = Math.max(1, Math.round((z1 - z0) / 42)), lx = (x1 - x0) / nx, lz = (z1 - z0) / nz;
      for (let p = 0; p < nx; p++) for (let q = 0; q < nz; q++) {
        const edge = p === 0 || q === 0 || p === nx - 1 || q === nz - 1;
        if (!edge && Math.random() < 0.5) continue;
        const bx0 = x0 + p * lx + rnd(2, 4), bx1 = x0 + (p + 1) * lx - rnd(2, 4), bz0 = z0 + q * lz + rnd(2, 4), bz1 = z0 + (q + 1) * lz - rnd(2, 4);
        if (bx1 - bx0 < 8 || bz1 - bz0 < 8) continue;
        const h = inner ? rnd(16, 58) : near ? rnd(10, 34) : rnd(7, 20), w = bx1 - bx0, d = bz1 - bz0, cx = (bx0 + bx1) / 2, cz = (bz0 + bz1) / 2;
        S.add(boxG(w, h, d, cx, h / 2, cz), pick(BLD));
        const gl = pick(GLASS);
        for (let f = 3.4; f < h - 1.4; f += 3.6) S.add(boxG(w + 0.12, 1.4, d + 0.12, cx, f + 0.9, cz), gl);
        S.add(boxG(w + 0.4, 0.5, d + 0.4, cx, h + 0.25, cz), 0x55575b);
      }
    }));
  }

  // ---------- signals: mast arms, heads (lamps in merged groups), lane-use signs, street names ----------
  const LAMPS = new Map();            // key -> { list, mesh, col, on }
  const lampMat = {
    R: [new THREE.MeshBasicMaterial({ color: 0x3a0c0c, side: THREE.DoubleSide }), new THREE.MeshBasicMaterial({ color: 0xff2b2b, fog: false, side: THREE.DoubleSide })],
    Y: [new THREE.MeshBasicMaterial({ color: 0x3a2808, side: THREE.DoubleSide }), new THREE.MeshBasicMaterial({ color: 0xffae1a, fog: false, side: THREE.DoubleSide })],
    G: [new THREE.MeshBasicMaterial({ color: 0x0b2a16, side: THREE.DoubleSide }), new THREE.MeshBasicMaterial({ color: 0x2bff79, fog: false, side: THREE.DoubleSide })],
  };
  const SEC_COL = { R: 'R', Y: 'Y', G: 'G', LA_R: 'R', LA_Y: 'Y', LA_G: 'G', L5_Y: 'Y', L5_G: 'G', R5_Y: 'Y', R5_G: 'G' };
  const HEAD_SECS = { B: ['R', 'Y', 'G'], LH: ['LA_R', 'LA_Y', 'LA_G'], '5L': ['R', 'Y', 'G', 'L5_Y', 'L5_G'], '5R': ['R', 'Y', 'G', 'R5_Y', 'R5_G'] };
  const ARROW_L = (() => { const s = new THREE.Shape(); [[-0.18, 0], [-0.03, 0.135], [-0.03, 0.055], [0.165, 0.055], [0.165, -0.055], [-0.03, -0.055], [-0.03, -0.135]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return s; })();
  function lampAdd(key, sec, geo) { if (!LAMPS.has(key)) LAMPS.set(key, { list: [], col: SEC_COL[sec], on: -1 }); LAMPS.get(key).list.push(geo); }
  // one head: type B / LH / 5L / 5R, centred at (x, z), top at yTop, facing traffic coming in direction D
  function head(n, K, type, x, z, yTop, D) {
    // CHECK: real lenses are 30 cm; these are drawn about 40 cm so a phone screen can read them at 40 m
    const SP = 0.46, secs = HEAD_SECS[type], hh = secs.length * SP + 0.14, ry = Math.atan2(-D[0], -D[1]), along = Math.abs(D[0]) > 0.5;
    S.add(along ? boxG(0.36, hh, 0.62, x, yTop - hh / 2, z) : boxG(0.62, hh, 0.36, x, yTop - hh / 2, z), COL.head);
    S.add(along ? boxG(0.04, hh + 0.24, 0.96, x + D[0] * 0.2, yTop - hh / 2, z) : boxG(0.96, hh + 0.24, 0.04, x, yTop - hh / 2, z + D[1] * 0.2), 0x111214);   // back plate
    secs.forEach((sec, i) => {
      const y = yTop - 0.07 - SP / 2 - i * SP, fx = x - D[0] * 0.19, fz = z - D[1] * 0.19;
      let geo;
      if (sec.startsWith('LA_') || sec.startsWith('L5_')) geo = new THREE.ShapeGeometry(ARROW_L);
      else if (sec.startsWith('R5_')) geo = new THREE.ShapeGeometry(ARROW_L).scale(-1, 1, 1);
      else geo = new THREE.CircleGeometry(0.19, 16);
      if (geo.index) { const q = geo.toNonIndexed(); geo.dispose(); geo = q; }
      if (sec.startsWith('R5_')) { const p = geo.attributes.position.array; for (let k = 0; k < p.length; k += 9) { for (let c = 0; c < 3; c++) { const t0 = p[k + 3 + c]; p[k + 3 + c] = p[k + 6 + c]; p[k + 6 + c] = t0; } } }   // mirrored: fix the winding
      lampAdd(n.key + K + sec, sec, geo.rotateY(ry).translate(fx, y, fz));
      if (sec.length > 1) S.add(new THREE.CircleGeometry(0.2, 16).rotateY(ry).translate(x - D[0] * 0.185, y, z - D[1] * 0.185), 0x0c0c0d);
    });
  }
  function postSign(mat, x, z, D, w, h, y) {
    const ry = Math.atan2(-D[0], -D[1]);
    S.add(boxG(0.08, y + h / 2, 0.08, x, (y + h / 2) / 2, z), COL.pole);
    S.add(boxG(Math.abs(D[0]) > 0.5 ? 0.03 : w, h, Math.abs(D[0]) > 0.5 ? w : 0.03, x + D[0] * 0.03, y, z + D[1] * 0.03), COL.pole);
    quad(mat, w, h, x - D[0] * 0.01, y, z - D[1] * 0.01, ry);
  }
  for (const n of NODES) for (const K of ['E', 'W', 'N', 'S']) {
    const app = n.app[K], r = roadFor(n, K), t = tOf(K), D = DV[K], ry = Math.atan2(-D[0], -D[1]);
    const [ns0, ns1] = sRange(n, r), far = t > 0 ? ns1 : ns0, near = t > 0 ? ns0 : ns1;
    const nl = nlOf(r, t), wEdge = t * (CORE + nl * LW), sPole = far + t * (CWF + 2.2), wPole = wEdge + t * 1.6;
    const [px, pz] = roadPt(r, sPole, wPole);
    S.add(boxG(0.34, 7.5, 0.34, px, 3.75, pz), COL.pole);
    S.add(roadBox(r, sPole - 0.11, sPole + 0.11, Math.min(wPole, t * CORE), Math.max(wPole, t * CORE), 6.82, 7.02), COL.pole);
    const fl = !!n.flash;
    app.lanes.forEach((c, k) => {
      if (c === 'X') return;
      const type = fl ? 'B' : c === 'L' && app.lh ? 'LH' : c === 'L' && app.l5 ? '5L' : c === 'R' && app.r5 ? '5R' : 'B';
      const [hx, hz] = roadPt(r, sPole, t * slotW(k));
      head(n, K, type, hx, hz, 6.8, D);
      const [sx, sz] = roadPt(r, sPole - t * 0.05, t * (slotW(k) + 1.15));
      quad(LUSE[c === 'LS' ? 'S' : c], 0.8, 1.0, sx - D[0] * 0.12, 6.28, sz - D[1] * 0.12, ry);
    });
    { const [hx, hz] = roadPt(r, sPole - t * 0.3, wPole); head(n, K, !fl && app.r5 ? '5R' : 'B', hx, hz, 4.5, D); }   // far-right pole head
    { const cross = r === n.ew ? n.ns : n.ew, [bx, bz] = roadPt(r, sPole - t * 0.05, wPole - t * 3.2); quad(NAME[cross.id], 2.7, 0.54, bx - D[0] * 0.12, 7.4, bz - D[1] * 0.12, ry); }
    if (app.noRtor) {
      const [sx, sz] = roadPt(r, sPole - t * 0.05, wEdge + t * 0.1); quad(SIGNS.nortor, 0.64, 0.8, sx - D[0] * 0.12, 6.3, sz - D[1] * 0.12, ry);
      const [qx, qz] = roadPt(r, near - t * (CWF + 2), wEdge + t * 1.3); postSign(SIGNS.nortor, qx, qz, D, 0.6, 0.75, 2.3);
    }
    if (app.noLeft) {
      const [sx, sz] = roadPt(r, sPole - t * 0.05, t * slotW(0)); quad(SIGNS.noleft, 0.75, 0.75, sx - D[0] * 0.12, 6.3, sz - D[1] * 0.12, ry);
      const [qx, qz] = roadPt(r, near - t * (NOSE + 3), t * slotW(0)); postSign(SIGNS.noleft, qx, qz, D, 0.6, 0.6, 2.2);
    }
  }
  const lampMeshes = [];
  for (const [key, L] of LAMPS) { L.mesh = new THREE.Mesh(mergeList(L.list), lampMat[L.col][0]); L.key = key; root.add(L.mesh); lampMeshes.push(L); delete L.list; }

  // pedestrian signals: a head at each end of each crosswalk (both ends of a crosswalk share two merged meshes)
  const pedTex = (draw) => sMat(tex(64, 64, (g, w, h) => { g.fillStyle = '#0c0c0d'; g.fillRect(0, 0, w, h); draw(g, w, h); }), false);
  const PEDM = {
    hand: pedTex((g) => { g.fillStyle = '#ff8a1a'; g.beginPath(); g.roundRect ? g.roundRect(18, 28, 28, 26, 6) : g.rect(18, 28, 28, 26); g.fill(); for (let f = 0; f < 4; f++) g.fillRect(19 + f * 7, 12 + (f === 0 || f === 3 ? 6 : 0), 5, 20); g.fillRect(42, 32, 10, 6); }),
    walk: pedTex((g) => { g.fillStyle = '#f4f4f4'; g.strokeStyle = '#f4f4f4'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.arc(34, 12, 6, 0, 7); g.fill();
      g.beginPath(); g.moveTo(33, 20); g.lineTo(30, 38); g.lineTo(22, 54); g.moveTo(30, 38); g.lineTo(40, 54); g.moveTo(32, 24); g.lineTo(22, 34); g.moveTo(32, 24); g.lineTo(42, 32); g.stroke(); }),
    off: pedTex(() => {}),
    num: [],
  };
  for (let k = 0; k <= 40; k++) PEDM.num.push(pedTex((g, w, h) => { g.fillStyle = '#ff8a1a'; g.font = 'bold 40px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(k), w / 2, h / 2 + 2); }));
  const PEDH = new Map();          // n.key + leg -> { sym, cnt, st }
  const CW = {};                   // crosswalk geometry by n.key + leg: { a: [x, z], b: [x, z], dir }
  for (const n of NODES) for (const X of ['E', 'W', 'N', 'S']) {
    const r = roadFor(n, X), t = tOf(X), [ns0, ns1] = sRange(n, r), sc = (t > 0 ? ns1 : ns0) + t * (CWN + CWF) / 2;
    const A = roadPt(r, sc, r.wMax + crossExt + 0.9), Bp = roadPt(r, sc, r.wMin - crossExt - 0.9);
    const len = Math.hypot(Bp[0] - A[0], Bp[1] - A[1]);
    CW[n.key + X] = { n, X, r, sc, a: A, b: Bp, len, u: [(Bp[0] - A[0]) / len, (Bp[1] - A[1]) / len] };
    if (!n.peds) continue;
    const sym = [], cnt = [];
    for (const [P0, P1] of [[A, Bp], [Bp, A]]) {
      const F = [(P1[0] - P0[0]) / len, (P1[1] - P0[1]) / len], ry = Math.atan2(F[0], F[1]), lat = [Math.cos(ry), -Math.sin(ry)];
      const hx = P0[0] - F[0] * 0.6, hz = P0[1] - F[1] * 0.6;
      S.add(boxG(0.1, 3.0, 0.1, hx - F[0] * 0.2, 1.5, hz - F[1] * 0.2), COL.pole);
      S.add(Math.abs(F[0]) > 0.5 ? boxG(0.3, 0.46, 0.66, hx, 2.75, hz) : boxG(0.66, 0.46, 0.3, hx, 2.75, hz), COL.head);
      sym.push(new THREE.PlaneGeometry(0.28, 0.3).rotateY(ry).translate(hx + F[0] * 0.16 - lat[0] * 0.15, 2.75, hz + F[1] * 0.16 - lat[1] * 0.15));
      cnt.push(new THREE.PlaneGeometry(0.28, 0.3).rotateY(ry).translate(hx + F[0] * 0.16 + lat[0] * 0.15, 2.75, hz + F[1] * 0.16 + lat[1] * 0.15));
    }
    const h = { sym: new THREE.Mesh(mergeList(sym, true), PEDM.hand), cnt: new THREE.Mesh(mergeList(cnt, true), PEDM.off), st: '' };
    root.add(h.sym); root.add(h.cnt); PEDH.set(n.key + X, h);
  }

  root.add(new THREE.Mesh(S.geometry(), vcMat));
  for (const [mat, list] of faces) root.add(new THREE.Mesh(mergeList(list, true), mat));
  root.visible = false;            // only drawn while one of these courses is on (or when you drive into the box)

  // ---------- signal logic ----------
  function phaseAt(n) {
    const c = n.cyc; let x = (((api.now - n.t0) % c) + c) % c;
    for (let i = 0; i < n.plan.length; i++) { const p = n.plan[i]; if (x < p.d) return { i, p, into: x, left: p.d - x }; x -= p.d; }
    return { i: 0, p: n.plan[0], into: 0, left: n.plan[0].d };
  }
  // what approach K (direction of travel) of node n shows now: { b, la, ra }
  function dispOf(n, K) {
    const app = n.app[K];
    let d = n.force ? (n.force[K] || { b: 'R' }) : n.flash ? { b: n.flash[K] } : (phaseAt(n).p.s[K] || { b: 'R' });
    if (app.lh && !n.flash && !d.la) d = Object.assign({}, d, { la: 'RA' });
    return d;
  }
  // what the display means for a car in lane 'lane' doing move m: G go, P go but yield (permissive), C caution,
  // Y amber, R red, RA red arrow, ROR right on red after a full stop, NRTOR right on red not allowed,
  // NOL no left turn (sign), STOP flashing red (stop, then go when clear), LANE this lane can't do that move
  function perm(app, lane, m, d) {
    if (m === 'L' && app.noLeft) return 'NOL';
    if (lane && !(LANE_MOVES[lane] || []).includes(m)) return 'LANE';
    const b = d.b;
    if (m === 'L') {
      if (app.noLeft) return 'NOL';
      if (app.lh && d.la) return d.la === 'GA' ? 'G' : d.la === 'YA' ? 'Y' : 'RA';
      if (d.la === 'GA') return 'G';
      if (d.la === 'YA') return b === 'G' ? 'P' : 'Y';
      return { G: 'P', FG: 'G', Y: 'Y', R: 'R', FR: 'STOP', FY: 'P' }[b];
    }
    if (m === 'R') {
      if (d.ra === 'GA') return 'G';
      if (d.ra === 'YA') return 'Y';
      if (b === 'R') return app.noRtor ? 'NRTOR' : 'ROR';
      return { G: 'G', FG: 'G', Y: 'Y', FR: 'STOP', FY: 'C' }[b];
    }
    return { G: 'G', FG: 'G', Y: 'Y', R: 'R', FR: 'STOP', FY: 'C' }[b];
  }
  const ANSWER = { G: 'yes', P: 'yes', C: 'yes', ROR: 'stop', STOP: 'stop', R: 'no', RA: 'no', Y: 'no', NOL: 'no', NRTOR: 'no', LANE: 'no' };
  const ANSWER_WORD = { yes: 'Yes', stop: 'Yes, after a full stop', no: 'No' };
  const headType = (n, app, lane) => (n.flash ? 'B' : lane === 'L' && app.lh ? 'LH' : lane === 'L' && app.l5 ? '5L' : lane === 'R' && app.r5 ? '5R' : 'B');
  function lightWords(d, ht) {
    if (ht === 'LH') return { GA: 'green left arrow', YA: 'amber left arrow', RA: 'red left arrow' }[d.la || 'RA'] + ' (your lane has its own left-turn signal)';
    let s = { R: 'red ball', Y: 'amber ball', G: 'green ball', FG: 'FLASHING green ball', FR: 'FLASHING red', FY: 'FLASHING amber' }[d.b];
    if (ht === '5L' && d.la) s += ' + ' + (d.la === 'GA' ? 'green' : 'amber') + ' left arrow';
    if (ht === '5R' && d.ra) s += ' + ' + (d.ra === 'GA' ? 'green' : 'amber') + ' right arrow';
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  const MOVE_WORD = { L: 'turning left', R: 'turning right', S: 'going straight' };
  function explain(code, m, d, ht, stopped) {
    switch (code) {
      case 'G':
        if (m === 'L') return d.b === 'FG' ? 'Flashing green (advance green): you may turn left, go straight or turn right; oncoming traffic has a red light.' : 'A green left arrow protects your turn: oncoming traffic is stopped. Still let anyone already in the crosswalk finish.';
        if (m === 'R') return d.ra === 'GA' ? 'The green right arrow lets you turn right without stopping, even with the red ball. Yield to anyone still in the crosswalk.' : 'Green: you may turn right, but people crossing the street you turn onto go first.';
        return d.b === 'FG' ? 'Flashing green: you may go straight (or turn); oncoming traffic is held on red.' : 'Green: go straight when the intersection is clear.';
      case 'P': return d.la === 'YA' ? 'The amber arrow ends the protected turn, but the ball is green: you may still turn left once oncoming cars and people have cleared.' : (d.b === 'FY' ? 'Flashing amber: go with caution; when turning left, yield to oncoming traffic.' : 'Green ball: you may turn left, but only after oncoming cars and people crossing have cleared. Yield first.');
      case 'C': return 'Flashing amber means go with caution: slow down and watch for cars and people crossing.';
      case 'Y': return stopped ? 'Amber: you are already stopped, so stay stopped. The light is about to turn red.' : 'Amber means stop if you can stop safely before the line; go only if you are too close to stop.';
      case 'R': return m === 'L' ? 'Red light: no left turn on red (only one-way onto one-way). Wait for your green.' : 'A red light means stop at the line and stay stopped.';
      case 'RA': return 'A red arrow means you may not turn that way, even if the ball for the other lanes is green.';
      case 'ROR': return 'Red light: you may turn right after a FULL stop, when people and cross traffic are clear and no sign forbids it.';
      case 'NRTOR': return 'The NO RIGHT TURN ON RED sign means wait for the green light (or a green arrow).';
      case 'NOL': return 'The NO LEFT TURN sign means no left turns here, even on a green light.';
      case 'STOP': return 'A flashing red light is a stop sign: stop fully, then go when it is your turn and the way is clear.';
      case 'LANE': return 'Your lane does not go that way (read the lane arrows and the sign over the lane), so you may not do it from here.';
    }
    return '';
  }

  // lamps: emissive material swaps (once per frame, only when a lamp changes)
  for (const L of lampMeshes) { L.nk = L.key[0]; L.K = L.key[1]; L.sec = L.key.slice(2); L.n = nodeByKey(L.nk); }
  function lampOn(sec, d, blink, fast) {
    switch (sec) {
      case 'R': return d.b === 'R' || (d.b === 'FR' && blink);
      case 'Y': return d.b === 'Y' || (d.b === 'FY' && blink);
      case 'G': return d.b === 'G' || (d.b === 'FG' && fast);
      case 'LA_R': return (d.la || 'RA') === 'RA';
      case 'LA_Y': case 'L5_Y': return d.la === 'YA';
      case 'LA_G': case 'L5_G': return d.la === 'GA';
      case 'R5_Y': return d.ra === 'YA';
      case 'R5_G': return d.ra === 'GA';
    }
    return false;
  }
  function pedState(n, X) {
    if (!n.peds) return null;
    if (n.force) return { s: 'hand' };
    const ph = phaseAt(n);
    if (ph.p.walk && ph.p.walk.includes(X)) return ph.into < WALK_T ? { s: 'walk', into: ph.into } : { s: 'flash', count: Math.ceil(ph.left) };
    return { s: 'hand' };
  }
  function updateLamps() {
    const blink = Math.floor(api.now * 2) % 2 === 0, fast = Math.floor(api.now * 3) % 2 === 0, cache = {};
    for (const L of lampMeshes) {
      const ck = L.nk + L.K, d = cache[ck] || (cache[ck] = dispOf(L.n, L.K));
      const on = lampOn(L.sec, d, blink, fast) ? 1 : 0;
      if (on !== L.on) { L.on = on; L.mesh.material = lampMat[L.col][on]; }
    }
    for (const [key, h] of PEDH) {
      const st = pedState(nodeByKey(key[0]), key[1]); if (!st) continue;
      const k = st.s === 'flash' ? 'f' + st.count + (blink ? 1 : 0) : st.s;
      if (k === h.st) continue; h.st = k;
      h.sym.material = st.s === 'walk' ? PEDM.walk : st.s === 'flash' && !blink ? PEDM.off : PEDM.hand;
      h.cnt.material = st.s === 'flash' ? PEDM.num[clamp(st.count, 0, 40)] : PEDM.off;
    }
  }

  // ---------- state ----------
  const CL = { active: false, mode: 'drive', NODES, SEGS, ROADS, api, onRoad, AIS: [], PEDS: [], route: [], k: 0, perm, dispOf, phaseAt, noAuto: false, hintsOverride: null };
  let SN = {}, SAFE = [], AIS = [], PEDS = [];
  const PCOLS = [0xecf0f1, 0xc0c4c8, 0x2c2f33, 0x7f8c8d, 0xc0392b, 0x2e86de, 0x1f3a5f, 0x27ae60, 0x34495e, 0xd9c9a3, 0x8e44ad, 0x5d4037, 0xf1c40f, 0xb03a2e];

  // ---------- people walking ----------
  const corners = {};          // n.key + 'sx,sz' -> [{ X, end }]
  for (const k in CW) { const c = CW[k];
    for (const end of ['a', 'b']) { const p = c[end], ck = c.n.key + Math.sign(p[0] - c.n.x) + ',' + Math.sign(p[1] - c.n.z); (corners[ck] = corners[ck] || []).push({ X: c.X, end }); c[end + 'C'] = ck; } }
  function placePed(p) {
    const c = CW[p.n.key + p.X], A = c[p.end], Bp = c[p.end === 'a' ? 'b' : 'a'];
    if (p.st === 'x') { const f = clamp(p.d / c.len, 0, 1); p.x = A[0] + (Bp[0] - A[0]) * f; p.z = A[1] + (Bp[1] - A[1]) * f; p.mesh.rotation.y = Math.atan2(Bp[0] - A[0], Bp[1] - A[1]); }
    else { const off = p.slot * 0.7; p.x = A[0] + c.u[0] * (p.end === 'a' ? -0.4 : 0.4) + (Math.abs(c.u[0]) > 0.5 ? 0 : off); p.z = A[1] + c.u[1] * (p.end === 'a' ? -0.4 : 0.4) + (Math.abs(c.u[0]) > 0.5 ? off : 0); p.mesh.rotation.y = Math.atan2(Bp[0] - A[0], Bp[1] - A[1]); }
    p.mesh.position.set(p.x, 0, p.z);
  }
  function spawnPeds() {
    for (const n of NODES) {
      const cnt = n.peds ? 3 : 2;
      for (let i = 0; i < cnt; i++) {
        const X = pick(['E', 'W', 'N', 'S']);
        const p = { n, X, end: Math.random() < 0.5 ? 'a' : 'b', st: 'wait', d: 0, v: rnd(1.25, 1.65), delay: rnd(0, 2.5), wt: rnd(3, 14), slot: i % 3 - 1, mesh: api.pedMesh(), x: 0, z: 0 };
        PEDS.push(p); placePed(p);
      }
    }
  }
  function stepPeds(dt) {
    for (const p of PEDS) {
      const c = CW[p.n.key + p.X];
      if (p.st === 'x') {
        p.d += p.v * dt;
        if (p.d >= c.len) {            // across: wait at this corner for one of its two crosswalks
          const ck = c[(p.end === 'a' ? 'b' : 'a') + 'C'], opts = corners[ck] || [];
          const o = opts.length > 1 && Math.random() < 0.7 ? opts.find(q => q.X !== p.X) : opts.find(q => q.X === p.X) || opts[0];
          p.X = o.X; p.end = o.end; p.st = 'wait'; p.d = 0; p.delay = rnd(0, 2.5); p.wt = rnd(4, 16);
        }
        placePed(p); continue;
      }
      // waiting
      if (p.n.peds) {
        const st = pedState(p.n, p.X);
        if (st && st.s === 'walk' && st.into > p.delay && !p.n.force) { p.st = 'x'; p.d = 0; }
      } else if ((p.wt -= dt) <= 0) {
        const cx = (c.a[0] + c.b[0]) / 2, cz = (c.a[1] + c.b[1]) / 2;
        const busy = AIS.some(o => o.v > 2 && Math.hypot(o.x - cx, o.z - cz) < 24) || (Math.abs(P.v) > 2 && Math.hypot(P.x - cx, P.z - cz) < 22);
        if (!busy) { p.st = 'x'; p.d = 0; } else p.wt = rnd(1, 3);
      }
      placePed(p);
    }
  }
  function clearPeds() { PEDS.forEach(p => api.removeMesh(p.mesh)); PEDS = []; CL.PEDS = PEDS; }

  // ---------- AI cars ----------
  const AI_HL = 2.3, AI_HW = 0.95, AI_TARGET = 24;
  let spawnT = 0;
  function aiPose(c) {
    if (c.ph === 'seg') {
      const [x, z] = segPt(c.g, c.t, c.u, c.wt); c.x = x; c.z = z;
      c.h = headOf(DV[c.K]) - Math.atan2(c.latV || 0, Math.max(2, c.v));
    } else { const q = pathAt(c.path, c.pu); c.x = q.x; c.z = q.z; c.h = q.h; }
    c.mesh.position.set(c.x, 0, c.z); c.mesh.rotation.y = c.h;
  }
  function chooseMove(c) {
    const a = appOf(c.g, c.t); c.go = false; c.ambGo = null; c.stopT = 0; c.stopAt = 1e9;
    if (!a) { c.move = null; c.tgtK = c.k; return; }
    const opts = ['S', 'L', 'R'].filter(m => a.lanes.some(l => LANE_MOVES[l].includes(m)) && !(m === 'L' && a.noLeft));
    const r = Math.random(); let m = c.forceMove || (r < 0.52 ? 'S' : r < 0.77 ? 'L' : 'R'); c.forceMove = null;
    if (!opts.includes(m)) m = 'S';
    let best = c.k, bd = 99;
    a.lanes.forEach((l, k) => { if (LANE_MOVES[l].includes(m) && Math.abs(k - c.k) < bd) { bd = Math.abs(k - c.k); best = k; } });
    c.move = m; c.tgtK = best;
  }
  function newAI(g, t, k, u, v, move) {
    const c = { id: Math.random(), g, t, K: DK(g.r, t), k, wt: slotW(k), latV: 0, u, v, cruise: rnd(12, 14.2), ph: 'seg', move: null, tgtK: k, forceMove: move || null,
      mesh: api.carMesh(pick(PCOLS)), x: 0, z: 0, h: 0, sig: 0, braking: false, stopT: 0, stopAt: 1e9, ambGo: null, go: false, stuckT: 0 };
    chooseMove(c); aiPose(c); AIS.push(c); CL.AIS = AIS; return c;
  }
  function exitOf(c) {
    const n = endN(c.g, c.t), E = turnKey(c.K, c.move), g2 = n.legs[E], t2 = tOf(E), r2 = g2.r;
    let k2;
    if (c.move === 'S') k2 = c.k;
    else if (c.move === 'R') k2 = nlOf(r2, t2) - 1;
    else { const a = appOf(c.g, c.t), first = a.lanes.indexOf('L'); k2 = sbOf(r2, t2) + Math.max(0, c.k - first); }
    return { n, E, g2, t2, k2 };
  }
  function laneFree(c, nk) {
    const w = slotW(nk);
    for (const o of AIS) if (o !== c && o.ph === 'seg' && o.g === c.g && o.t === c.t && Math.abs(o.wt - w) < 2 && o.u > c.u - 14 && o.u < c.u + 10) return false;
    if (SN.g === c.g && SN.t === c.t && !SN.node && Math.abs(SN.wt - w) < 2.2 && SN.u > c.u - 16 && SN.u < c.u + 12) return false;
    return true;
  }
  function exitBlocked(c) {
    const x = exitOf(c), w = slotW(x.k2);
    for (const o of AIS) if (o !== c && o.ph === 'seg' && o.g === x.g2 && o.t === x.t2 && Math.abs(o.wt - w) < 2 && o.u < 12 && o.v < 1.5) return true;
    if (SN.g === x.g2 && SN.t === x.t2 && !SN.node && Math.abs(SN.wt - w) < 2.2 && SN.u < 10 && Math.abs(P.v) < 1.5) return true;
    return false;
  }
  const distToLine = (o) => stopU(o.g) - o.u;          // centre of an AI car to its stop line
  function studentApproaching(n) { return !SN.node && SN.g && endN(SN.g, SN.t) === n ? stopU(SN.g) - SN.u : null; }
  function oncomingClear(c, n) {
    const opp = OPP[c.K];
    for (const o of AIS) {
      if (o === c || o.move === 'L') continue;
      if (o.ph === 'seg' && o.K === opp && endN(o.g, o.t) === n) { const d = distToLine(o); if (d < 48 && d > -4 && o.v > 1.5) return false; }
      if (o.ph === 'turn' && o.n === n && o.K === opp) return false;
    }
    const d = studentApproaching(n);
    if (d !== null && SN.K === opp && d < 48 && Math.abs(P.v) > 1.5) return false;
    if (SN.node === n && SN.entryK === opp && SN.turnDeg < 30) return false;
    return true;
  }
  function crossClear(c, n) {
    const K2 = RIGHTK[c.K];
    for (const o of AIS) {
      if (o === c) continue;
      if (o.ph === 'seg' && o.K === K2 && endN(o.g, o.t) === n) { const d = distToLine(o); if (d < 55 && d > -4 && o.v > 1.5) return false; }
      if (o.ph === 'turn' && o.n === n && (o.K === K2 || o.E === K2)) return false;
    }
    const d = studentApproaching(n);
    if (d !== null && SN.K === K2 && d < 55 && Math.abs(P.v) > 1.5) return false;
    if (SN.node === n) return false;
    return true;
  }
  function pedsClear(c, n) {
    const a = OPP[c.K], e = turnKey(c.K, c.move);
    return !PEDS.some(p => p.n === n && p.st === 'x' && (p.X === a || p.X === e));
  }
  function allwayOK(c, n) {
    if (AIS.some(o => o.ph === 'turn' && o.n === n)) return false;
    if (SN.node === n) return false;
    for (const o of AIS) if (o !== c && o.ph === 'seg' && endN(o.g, o.t) === n && o.stopT > 0.3 && o.stopAt < c.stopAt) return false;
    const d = studentApproaching(n);
    if (d !== null && d < 9 && SN.stopAt < c.stopAt && Math.abs(P.v) < 0.3) return false;
    // flashing amber approaches have the right-of-way: wait for their moving cars
    for (const K of ['E', 'W', 'N', 'S']) {
      if (dispOf(n, K).b !== 'FY') continue;
      for (const o of AIS) if (o.ph === 'seg' && o.K === K && endN(o.g, o.t) === n && distToLine(o) < 55 && distToLine(o) > -4 && o.v > 2) return false;
      if (d !== null && SN.K === K && d < 55 && Math.abs(P.v) > 2) return false;
    }
    return true;
  }
  function gate(c, n, a, dist) {
    const code = perm(a, a.lanes[c.k], c.move, dispOf(n, c.K));
    if (code !== 'Y') c.ambGo = null;
    switch (code) {
      case 'G': case 'C': return !exitBlocked(c);
      case 'Y': if (c.ambGo === null) c.ambGo = !(dist > c.v * c.v / (2 * 3.2) + 1.5); return c.ambGo;
      case 'P': return oncomingClear(c, n) && pedsClear(c, n) && !exitBlocked(c);
      case 'ROR': return c.stopT > 1.2 && crossClear(c, n) && pedsClear(c, n) && !exitBlocked(c);
      case 'STOP': return c.stopT > 1.2 && allwayOK(c, n) && pedsClear(c, n) && !exitBlocked(c);
    }
    return false;
  }
  function startTurn(c) {
    const x = exitOf(c), D = DV[c.K], DE = DV[x.E];
    const p0 = segPt(c.g, c.t, c.u, c.wt), p1 = segPt(c.g, c.t, c.g.L, c.wt), p3 = segPt(x.g2, x.t2, 0, slotW(x.k2)), p4 = segPt(x.g2, x.t2, 6, slotW(x.k2));
    const pts = [p0, p1];
    if (c.move === 'S') pts.push(p3); else bez(pts, p1, lineX(p1, D, p3, [-DE[0], -DE[1]]), p3, 12);
    pts.push(p4);
    Object.assign(c, { ph: 'turn', path: mkPath(pts), pu: 0, n: x.n, E: x.E, x2: x });
  }
  // the things AI cars must not drive into
  let BODIES = [];
  function bodies() {
    BODIES = AIS.map(o => ({ o, x: o.x, z: o.z, h: o.h, hl: AI_HL, hw: AI_HW }));
    if (CL.active && CL.mode === 'drive') BODIES.push({ o: 'me', x: P.x, z: P.z, h: P.h, hl: api.carHalf, hw: api.carHW });
    for (const p of PEDS) if (p.st === 'x') BODIES.push({ o: p, x: p.x, z: p.z, h: 0, hl: 0.35, hw: 0.35 });
  }
  function hitsAt(c, x, z) {
    for (const b of BODIES) {
      if (b.o === c || Math.abs(b.x - x) > 4 || Math.abs(b.z - z) > 4) continue;
      const f = [Math.sin(b.h), Math.cos(b.h)], rx = x - b.x, rz = z - b.z;
      if (Math.abs(rx * f[0] + rz * f[1]) < b.hl + 0.4 && Math.abs(rx * f[1] - rz * f[0]) < b.hw + 1.15) return true;
    }
    return false;
  }
  function obstacleV(c) {
    if (c.ph === 'seg') {
      const D = DV[c.K];
      for (let d = 3; d <= 38; d += 2.5) if (hitsAt(c, c.x + D[0] * d, c.z + D[1] * d)) return Math.sqrt(2 * 3.6 * Math.max(0, d - AI_HL - 1.6));
    } else {
      for (let d = 3; d <= 30; d += 2) { const q = pathAt(c.path, c.pu + d); if (hitsAt(c, q.x, q.z)) return Math.sqrt(2 * 3.6 * Math.max(0, d - AI_HL - 1.4)); }
    }
    return 99;
  }
  function stepAI(c, dt) {
    let vmax = c.cruise;
    if (c.ph === 'seg') {
      const g = c.g, n = endN(g, c.t), a = appOf(g, c.t), uSt = stopU(g);
      if (n && c.k !== c.tgtK && Math.abs(c.wt - slotW(c.k)) < 0.3) {         // one lane at a time toward the lane it needs
        const nk = c.k + Math.sign(c.tgtK - c.k), bay = nk < sbOf(g.r, c.t);
        const okU = bay ? c.u > uSt - BAY_OPEN + 4 && c.u < uSt - 6 : c.u < uSt - SOLID - 2;
        if (okU && laneFree(c, nk)) c.k = nk;
        else if ((bay && c.u >= uSt - 6) || (!bay && c.u >= uSt - SOLID - 2)) { const al = LANE_MOVES[a.lanes[c.k]]; if (al.length) { c.move = pick(al); c.tgtK = c.k; } }
      }
      const tw = slotW(c.k), dw = clamp(tw - c.wt, -1.7 * dt, 1.7 * dt); c.wt += dw; c.latV = dt > 0 ? dw / dt : 0;
      c.sig = c.k !== c.tgtK || Math.abs(dw) > 0.001 ? Math.sign(c.tgtK - c.k || dw) : 0;
      if (n) {
        const dist = uSt - c.u - AI_HL;
        if (c.move !== 'S') { vmax = Math.min(vmax, 7.5 + Math.max(0, dist) * 0.2); if (dist < 70) c.sig = c.move === 'L' ? -1 : 1; }
        if (Math.abs(c.v) < 0.2 && dist < 4) { if (!c.stopT) c.stopAt = api.now; c.stopT += dt; } else if (c.v > 0.5) { c.stopT = 0; c.stopAt = 1e9; }
        if (dist < 75) {
          const ok = gate(c, n, a, dist);
          if (!ok) vmax = Math.min(vmax, Math.sqrt(2 * 3.2 * Math.max(0, dist - 0.4)));
          else if (dist <= 0.3) { startTurn(c); }
        }
      } else if (c.u > g.L - (g.bulb ? g.bulb.back + 8 : 10)) { c.gone = true; return; }
    } else {
      vmax = c.move === 'L' ? 8.5 : c.move === 'R' ? 6 : c.cruise;
      c.sig = c.move === 'L' ? -1 : c.move === 'R' ? 1 : 0;
    }
    vmax = Math.min(vmax, obstacleV(c));
    c.v = Math.max(0, c.v + clamp(vmax - c.v, -7.5 * dt, 2.2 * dt));
    c.braking = vmax < c.v - 0.2 || c.v < 0.3;
    if (c.ph === 'seg') { if (c.ph === 'seg') c.u += c.v * dt; }
    else {
      c.pu += c.v * dt;
      if (c.pu >= c.path.len) {
        const x = c.x2;
        Object.assign(c, { ph: 'seg', g: x.g2, t: x.t2, K: x.E, k: x.k2, wt: slotW(x.k2), u: 6 + (c.pu - c.path.len), path: null, n: null, E: null });
        chooseMove(c);
      }
    }
    c.stuckT = c.v < 0.1 ? c.stuckT + dt : 0;
    aiPose(c);
    setLights(c);
  }
  function setLights(c) {
    const ud = c.mesh.userData; if (!ud.tails) return;
    const blink = Math.floor(api.now * 2.5) % 2 === 0;
    for (const m of ud.tails) m.material = c.braking || api.night ? (c.braking ? api.MAT.tailOn : api.MAT.tail) : api.MAT.tail;
    for (const m of ud.sigL) m.material = c.sig < 0 && blink ? api.MAT.amberOn : api.MAT.amberOff;
    for (const m of ud.sigR) m.material = c.sig > 0 && blink ? api.MAT.amberOn : api.MAT.amberOff;
  }
  function removeAI(c) { api.removeMesh(c.mesh); }
  function clearAI() { AIS.forEach(removeAI); AIS = []; CL.AIS = AIS; }
  const seen = (x, z) => Math.hypot(x - P.x, z - P.z) < 185;
  function trySpawn(g, t, uLo, uHi, move) {
    if (!endN(g, t)) return null;
    const sb = sbOf(g.r, t), nl = nlOf(g.r, t), k = sb + Math.floor(Math.random() * (nl - sb));
    const u = rnd(uLo, Math.max(uLo + 1, Math.min(uHi, stopU(g) - 30)));
    const [x, z] = segPt(g, t, u, slotW(k));
    if (seen(x, z)) return null;
    if (AIS.some(o => Math.hypot(o.x - x, o.z - z) < 14)) return null;
    return newAI(g, t, k, u, rnd(8, 12), move);
  }
  function spawnTick(dt) {
    if ((spawnT -= dt) > 0) return; spawnT = 0.6;
    AIS.forEach(c => { if (!c.gone && (Math.hypot(c.x - P.x, c.z - P.z) > 320 || (c.stuckT > 40 && !seen(c.x, c.z)))) c.gone = true; });
    if (AIS.length >= AI_TARGET) return;
    // half the new cars come toward the student's next intersection as ONCOMING traffic
    const n = SN.g ? endN(SN.g, SN.t) : null;
    if (n && Math.random() < 0.55) { const g = n.legs[SN.K]; if (g && trySpawn(g, tOf(OPP[SN.K]), 0, 200)) return; }
    if (n && Math.random() < 0.4) { const K2 = pick([LEFTK[SN.K], RIGHTK[SN.K]]), g = n.legs[OPP[K2]]; if (g && trySpawn(g, tOf(K2), 0, 200)) return; }
    for (let k = 0; k < 6; k++) { const g = pick(SEGS); if (trySpawn(g, Math.random() < 0.5 ? 1 : -1, 0, 260)) return; }
  }
  function fillAI(count) {
    for (let k = 0, tries = 0; k < count && tries < 400; tries++) {
      const g = pick(SEGS), t = Math.random() < 0.5 ? 1 : -1; if (!endN(g, t)) continue;
      const sb = sbOf(g.r, t), nl = nlOf(g.r, t), kk = sb + Math.floor(Math.random() * (nl - sb)), u = rnd(5, stopU(g) - 12);
      const [x, z] = segPt(g, t, u, slotW(kk));
      if (Math.hypot(x - P.x, z - P.z) < 40) continue;
      if (SN.g === g && SN.t === t && u > SN.u - 20 && u < SN.u + 90) continue;
      if (AIS.some(o => Math.hypot(o.x - x, o.z - z) < 12)) continue;
      newAI(g, t, kk, u, rnd(6, 12)); k++;
    }
  }
  // paths (same helpers as narrowstreets.js)
  function mkPath(pts) { const cum = [0]; for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1])); return { pts, cum, len: cum[cum.length - 1] }; }
  function pathAt(p, u) {
    let k = 1; while (k < p.cum.length - 1 && p.cum[k] < u) k++;
    const a = p.pts[k - 1], c = p.pts[k], f = clamp((u - p.cum[k - 1]) / ((p.cum[k] - p.cum[k - 1]) || 1), 0, 1);
    return { x: a[0] + (c[0] - a[0]) * f, z: a[1] + (c[1] - a[1]) * f, h: Math.atan2(c[0] - a[0], c[1] - a[1]) };
  }
  function lineX(p, u, q, v) { const den = u[0] * v[1] - u[1] * v[0]; if (Math.abs(den) < 1e-6) return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; const t = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / den; return [p[0] + u[0] * t, p[1] + u[1] * t]; }
  function bez(out, p0, c, p1, k) { for (let q = 1; q <= k; q++) { const t = q / k, a0 = (1 - t) * (1 - t), a1 = 2 * t * (1 - t), a2 = t * t; out.push([a0 * p0[0] + a1 * c[0] + a2 * p1[0], a0 * p0[1] + a1 * c[1] + a2 * p1[1]]); } }

  // ---------- the route ----------
  const allowedMoves = (n, K) => { const a = n.app[K]; return ['L', 'S', 'R'].filter(m => a.lanes.some(l => LANE_MOVES[l].includes(m)) && !(m === 'L' && a.noLeft)); };
  const leavesGrid = (n, K, m) => { const E = turnKey(K, m); return !endN(n.legs[E], tOf(E)); };
  function scoreRoute(steps) {
    const c = { L: 0, R: 0, S: 0 }; steps.forEach(st => c[st.m]++);
    const has = (k, K, m) => steps.some(st => st.n.key === k && (!K || K.includes(st.K)) && (!m || st.m === m));
    return Math.min(c.L, 3) * 3 + Math.min(c.R, 3) * 3 + Math.min(c.S, 2) * 2 - steps.length * 1.3
      + (has('B', 'E', 'L') ? 4 : 0) + (has('C', 'E', 'R') ? 4 : 0) + (has('A', 'E') ? 3 : 0) + (has('C', 'NS', 'L') ? 2 : 0)
      + (has('E', 'N', 'R') ? 2 : 0) + (has('C', 'S', 'R') ? 1 : 0) + (has('E', 'W', 'S') || has('E', 'S', 'S') ? 1 : 0) + (has('B', 'WNS', 'L') ? 1 : 0) + Math.random() * 2;
  }
  function planFrom(n0, K0, visited0, maxSteps = 10, tries = 900) {
    let best = null, bestS = -1e9;
    for (let tr = 0; tr < tries; tr++) {
      const vis = new Set(visited0), steps = []; let n = n0, K = K0, ok = false;
      for (let s = 0; s < maxSteps; s++) {
        vis.add(n.key);
        const opts = allowedMoves(n, K), out = opts.filter(m => leavesGrid(n, K, m)), inn = opts.filter(m => !leavesGrid(n, K, m));
        let m;
        if (vis.size === 6 && out.length) m = pick(out);
        else m = inn.length ? pick(inn) : pick(opts);
        steps.push({ n, K, m });
        const E = turnKey(K, m), nx = endN(n.legs[E], tOf(E));
        if (!nx) { ok = vis.size === 6; break; }
        n = nx; K = E;
      }
      if (!ok) continue;
      const sc = scoreRoute(steps);
      if (sc > bestS) { bestS = sc; best = steps; }
    }
    return best;
  }
  function startOptions() {
    const out = [];
    for (const n of NODES) for (const K of ['E', 'W', 'N', 'S']) { const g = n.legs[OPP[K]]; if (g && g.stub) out.push({ n, K, g }); }
    return out;
  }
  const flag = (() => {
    const g = new THREE.Group(), B = makeBatch();
    B.add(boxG(0.08, 3.2, 0.08, 0, 1.6, 0), 0xdddddd); B.add(boxG(0.03, 0.7, 1.1, 0, 2.8, 0.55), 0x2ecc71);
    g.add(new THREE.Mesh(B.geometry(), vcMat)); root.add(g); return g;
  })();
  const FLAG_U = 80;
  function placeFlag() {
    const last = CL.route[CL.route.length - 1];
    if (!last) { flag.visible = false; return; }
    const E = turnKey(last.K, last.m), g = last.n.legs[E], t = tOf(E);
    CL.finish = { g, t };
    const [x, z] = segPt(g, t, FLAG_U, CORE + nlOf(g.r, t) * LW + 1.4); flag.position.set(x, 0, z); flag.visible = true;
  }

  // ---------- reset / stop ----------
  const GOAL_DRIVE = 'CITY: COMPLEX TRAFFIC LIGHTS. Follow the GPS through all six downtown intersections. Choose your lane EARLY (signal, mirror, shoulder check, then into the turn bay before the solid line) and read the light for YOUR lane: arrows, flashing green, a green right arrow beside a red ball, red arrows, NO RIGHT TURN ON RED, a flashing red (a stop sign) and a flashing amber.' +
    '<small>Learner: about 70 m before each intersection a question about your light pops up: press 1 Yes, 2 Yes after a full stop, 3 No (or tap). 50 km/h. People walking go first.</small>';
  const GOAL_DRILL = 'READ THE LIGHTS DRILL. You are stopped at a stop line. Each round shows a light (look up at the signal over your lane) and what you want to do. Can you go?' +
    '<small>Press 1 = Yes, 2 = Yes after a full stop, 3 = No (or tap the buttons). 16 rounds; your score is at the end. Press Enter or tap NEXT to skip ahead.</small>';
  function resetNodes() { for (const n of NODES) { n.force = null; if (n.cyc) n.t0 = api.now - rnd(0, n.cyc); } }
  function freshSN() {
    SN = { g: null, t: 1, K: 'E', u: 0, w: 0, wt: 0, slot: -1, node: null, inNode: null, entryK: null, entryH: 0, turnDeg: 0, leftDeg: 0, ap: null, post: null,
      sigT: { '-1': -99, 1: -99 }, mirT: { '-1': -99, 1: -99 }, shT: { '-1': -99, 1: -99 }, slotStable: null, slotCand: null, slotT: 0,
      overT: 0, darkT: 0, blindT: 0, graceT: 0, nodeStillT: 0, visited: new Set(), wrong: 0, turnaround: false, qAsked: 0, qRight: 0, q: null, fb: null, passed: 0 };
  }
  CL.reset = () => {
    CL.active = true; root.visible = true; document.body.classList.add('rrCity');
    clearAI(); clearPeds(); resetNodes(); freshSN(); SAFE = [];
    P.lot = false; P.curb = false;
    CL.mode = api.scenario === 'readlights' ? 'drill' : 'drive';
    hideQ();
    if (CL.mode === 'drill') return drillReset();
    // the route, then you on the first street
    let best = null, bestS = -1e9;
    for (const st of shuffle(startOptions()).slice(0, 6)) { const r = planFrom(st.n, st.K, [], 10, 500); if (r) { const s = scoreRoute(r); if (s > bestS) { bestS = s; best = r; } } }
    CL.route = best; CL.k = 0;
    const s0 = best[0], g = s0.n.legs[OPP[s0.K]], t = tOf(s0.K), nl = nlOf(g.r, t);
    const u = stopU(g) - 115, [x, z] = segPt(g, t, u, slotW(nl - 1));
    Object.assign(P, { x, z, h: headOf(DV[s0.K]), v: 0, wheel: 0, lot: false, lotFwd: false, backedOut: true, curb: false });
    locate();
    SAFE = [{ t: api.now, x: P.x, z: P.z, h: P.h }];
    placeFlag();
    fillAI(20);
    // a few cars coming the other way at your first intersection
    { const og = s0.n.legs[s0.K]; for (let k = 0; k < 3; k++) { const ot = tOf(OPP[s0.K]), sb = sbOf(og.r, ot), kk = sb + (k % (nlOf(og.r, ot) - sb)); newAI(og, ot, kk, rnd(10, 120) + k * 25, rnd(9, 12)); } }
    spawnPeds();
    stageFor(SN.ap, true);
    $('goalText').innerHTML = GOAL_DRIVE;
  };
  CL.stop = () => {
    if (!CL.active && !AIS.length && !PEDS.length) return;
    CL.active = false; root.visible = false; document.body.classList.remove('rrCity');
    clearAI(); clearPeds(); hideQ(); resetNodes();
    const h = $('clHint'); if (h) h.hidden = true;
    if (!window.RR_GPS_SET) for (const id of ['gpsNext', 'gpsThen']) if ($(id)) $(id).hidden = true;
  };

  // ---------- the student: where am I ----------
  function locate() {
    const n = nodeIn(P.x, P.z, 0);
    SN.node = n;
    if (n) return;
    const hit = segAt(P.x, P.z, 3); if (!hit) return;
    const g = hit.g, f = fwd(), along = g.r.ax === 'x' ? f[0] : f[1], t = along >= 0 ? 1 : -1;
    const changed = g !== SN.g || t !== SN.t;
    SN.g = g; SN.t = t; SN.K = DK(g.r, t); SN.u = uOf(g, t, hit.s); SN.w = hit.w; SN.wt = t * hit.w;
    SN.slot = SN.wt > CORE ? Math.min(nlOf(g.r, t) - 1, Math.floor((SN.wt - CORE) / LW)) : -1;
    if (changed) onNewSeg();
  }
  function onNewSeg() {
    const n = endN(SN.g, SN.t);
    SN.slotStable = null;
    SN.ap = n ? { g: SN.g, t: SN.t, n, K: SN.K, app: n.app[SN.K], stopOK: false, stopAt: 1e9, crossed: null, amb: null, lastCode: null, q: false, pastDone: false } : null;
    if (SN.turnaround && n) { SN.turnaround = false; replan(n, SN.K); }
    if (SN.ap && CL.mode === 'drive') stageFor(SN.ap, false);
  }
  // stage the lights at the next intersection so you meet something worth reading (it happens out of sight)
  function stageFor(ap, first) {
    if (!ap || !ap.n.plan || CL.noStage) return;
    const st = CL.route[CL.k]; if (!st || st.n !== ap.n || st.K !== ap.K) return;
    const dist = stopU(ap.g) - SN.u; if (!first && dist < 150) return;
    const n = ap.n, K = ap.K, m = st.m, plan = n.plan;
    const opts = [];
    plan.forEach((p, i) => {
      if (p.d < 5) return;
      const d = p.s[K];
      let w = d ? 2 : 1;
      if (d && m === 'R' && d.ra === 'GA') w = 5;
      if (d && m === 'L' && (d.la === 'GA' || d.b === 'FG')) w = 4;
      if (!d && m === 'R' && !n.app[K].noRtor) w = 2;
      opts.push([i, w]);
    });
    let tot = opts.reduce((a, o) => a + o[1], 0), r = Math.random() * tot, idx = opts[0][0];
    for (const [i, w] of opts) { if ((r -= w) <= 0) { idx = i; break; } }
    let start = plan.slice(0, idx).reduce((a, p) => a + p.d, 0), eta = dist / 11 + 2, into = 3;
    const yi = plan.findIndex((p, i) => i > 0 && p.s[K] && p.s[K].b === 'Y' && plan[i - 1].s[K] && plan[i - 1].s[K].b === 'G');
    if (!first && Math.random() < 0.22 && yi > 0) { start = plan.slice(0, yi).reduce((a, p) => a + p.d, 0); eta = Math.max(0, dist - 40) / 13; into = 0; }   // the amber comes on as you get close
    n.t0 = api.now + eta - start - into;
  }
  function replan(n, K) {
    const r = planFrom(n, K, [...SN.visited], 10, 700) || planFrom(n, K, [...SN.visited], 16, 1500);
    CL.route = CL.route.slice(0, CL.k).concat(r || []);
    placeFlag();
    api.msg('New route: follow the GPS', 2.5);
  }

  // ---------- rules ----------
  const mistake = (t, w) => api.mistake(t, w);
  function studentBody(extra = 0) { return { x: P.x, z: P.z, h: P.h, hl: api.carHalf, hw: api.carHW + extra }; }
  function obb(a, b) {
    const ax = [Math.sin(a.h), Math.cos(a.h)], ay = rightOf(ax), bx = [Math.sin(b.h), Math.cos(b.h)], by = rightOf(bx), d = [b.x - a.x, b.z - a.z];
    for (const axis of [ax, ay, bx, by]) {
      const ra = a.hl * Math.abs(dot(ax, axis)) + a.hw * Math.abs(dot(ay, axis)), rb = b.hl * Math.abs(dot(bx, axis)) + b.hw * Math.abs(dot(by, axis));
      if (Math.abs(dot(d, axis)) > ra + rb) return false;
    }
    return true;
  }
  const aiBody = (c) => ({ x: c.x, z: c.z, h: c.h, hl: AI_HL, hw: AI_HW });
  function putBack() {
    let pose = null;
    for (let k = SAFE.length - 1; k >= 0; k--) if (SAFE[k].t <= api.now - 1.0) { pose = SAFE[k]; break; }
    if (!pose) pose = SAFE[0];
    if (pose) { SAFE = SAFE.filter(s => s.t <= pose.t); Object.assign(P, { x: pose.x, z: pose.z, h: pose.h }); }
    Object.assign(P, { v: 0, wheel: 0, hold: 0, wasGas: false, cruise: 0 });
    SN.graceT = api.now + 2; SN.overT = 0;
    const me = studentBody(0.5);
    for (const c of AIS) if (obb(me, Object.assign(aiBody(c), { hl: 2.6 }))) c.gone = true;
    SN.inNode = null; SN.post = null;
    locate();
    SN.slotStable = null;
  }
  function poseOk() {
    const f = fwd(), r = rightOf(f);
    for (const [lx, lz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) if (!onRoad(P.x + f[0] * lz * api.carHalf + r[0] * lx * api.carHW, P.z + f[1] * lz * api.carHalf + r[1] * lx * api.carHW)) return false;
    const me = studentBody(0.3);
    for (const c of AIS) if (obb(me, Object.assign(aiBody(c), { hl: 2.6 }))) return false;
    if (!SN.node && SN.g && SN.wt < 0.3 && !inBulb()) return false;
    return true;
  }
  function inBulb() { if (!SN.g || !SN.g.bulb) return false; const b = SN.g.bulb, [s] = toRoad(SN.g.r, P.x, P.z); return Math.abs(s - b.s) < b.back + 8; }
  const sideWord = (s) => (s < 0 ? 'left' : 'right');
  function laneWhy(lane, m) {
    if (lane === 'L') return 'This is a LEFT-TURN lane: from it you may only turn left. Read the lane arrows and the sign over the lane, and choose your lane early.';
    if (lane === 'R') return 'This is a RIGHT-TURN-ONLY lane. To go ' + (m === 'S' ? 'straight' : 'left') + ', move out of it before the solid line.';
    if (m === 'L') return 'Left turns are made from the left-turn lane (the bay by the median). Signal and move into it before the solid line.';
    if (m === 'R') return 'Right turns are made from the right (curb) lane. Move into it early.';
    return 'That lane does not go that way. Read the lane arrows and the sign over the lane.';
  }
  function rules(dt) {
    const f = fwd(), r = rightOf(f);
    // curb, crash, people
    for (const [lx, lz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      if (!onRoad(P.x + f[0] * lz * api.carHalf + r[0] * lx * api.carHW, P.z + f[1] * lz * api.carHalf + r[1] * lx * api.carHW)) {
        mistake('HIT THE CURB', 'Your car touched the curb or the median. Stay in your lane, and in turns follow the curve into the matching lane.'); putBack(); return true;
      }
    }
    if (api.now >= SN.graceT) {
      const me = studentBody();
      for (const c of AIS) if (obb(me, aiBody(c))) { mistake('CRASH', 'You hit another car. Read your light, yield when you must, and keep a safe space around you.'); putBack(); return true; }
      for (const p of PEDS) {
        if (p.st !== 'x') continue;
        const rel = [p.x - P.x, p.z - P.z], al = dot(rel, f), lat = dot(rel, r);
        if (Math.abs(al) < api.carHalf + 0.3 && Math.abs(lat) < api.carHW + 0.3 && Math.abs(P.v) > 0.3) { mistake('YOU HIT A PERSON', 'People in a crosswalk always go first. Stop and wait until they are safely across.'); p.d = CW[p.n.key + p.X].len; putBack(); return true; }
        if (P.v > 1 && al > 0 && al < api.carHalf + 6 && Math.abs(lat) < api.carHW + 2.2) mistake("DIDN'T YIELD TO A PERSON WALKING", 'Someone was crossing in front of you. Stop before the crosswalk and let people walking finish crossing, even on a green light or a green arrow.');
      }
    }
    // wrong side of the road
    if (!SN.node && SN.g && SN.wt < -0.2 && !inBulb() && api.now >= SN.graceT) {
      mistake('WRONG SIDE OF THE ROAD', 'You were in the lanes for oncoming traffic. Keep right of the median and the centre line.'); putBack(); return true;
    }
    // speed
    P.spLimit = LIMIT;
    const sp = Math.round(kmh());
    if (sp > LIMIT + 3) { SN.overT += dt; if (SN.overT > 1.5) { SN.overT = 0; mistake('SPEEDING', 'The limit downtown is 50 km/h. Near intersections, slower is safer: you need time to read the lights.'); } } else SN.overT = 0;
    if (api.night && !P.lights && Math.abs(P.v) > 1) { SN.darkT += dt; if (SN.darkT > 4) { SN.darkT = 0; mistake('NO HEADLIGHTS', 'At night, turn your headlights on before you drive.'); } } else SN.darkT = 0;
    if (api.rain && P.wiper === 0 && api.drops > 260 && Math.abs(P.v) > 2) { SN.blindT += dt; if (SN.blindT > 5) { SN.blindT = 0; mistake("COULDN'T SEE THE ROAD", 'Rain covered your windshield. Turn on your wipers when it rains.'); } } else SN.blindT = 0;
    if (!P.belt && !P.beltWarned && Math.abs(P.v) > 1 / 3.6) { P.beltWarned = true; mistake('NO SEATBELT', 'Buckle up (SEATBELT, or K) before the car moves. In Manitoba every driver and passenger must wear a seatbelt.'); }
    // signals and head checks (for lane changes)
    if (P.signal) SN.sigT[P.signal] = api.now;
    const ld = P.lookDeg || 0;
    if (ld >= 45) SN.mirT[-1] = api.now; if (ld <= -45) SN.mirT[1] = api.now;
    if (ld >= 90) SN.shT[-1] = api.now; if (ld <= -90) SN.shT[1] = api.now;
    if (P.chkL) { SN.mirT[-1] = api.now; P.chkL = false; } if (P.chkR) { SN.mirT[1] = api.now; P.chkR = false; }
    approachRules(dt);
    nodeRules(dt);
    return false;
  }
  function laneChangeCheck(from, to) {
    const side = to > from ? 1 : -1, ap = SN.ap;
    if (ap) {
      const uSt = stopU(ap.g), front = SN.u + api.carHalf;
      if (front > uSt - SOLID && front < uSt + 1) mistake('LANE CHANGE OVER A SOLID LINE', 'The solid white lines before an intersection mean: stay in your lane. Choose your lane earlier, where the lines are dashed.');
    }
    if (api.now - SN.sigT[side] > 3.5) mistake('NO SIGNAL FOR A LANE CHANGE', 'Signal ' + sideWord(side) + ' before you change lanes (Q left, E right), then check your mirror and do a shoulder check.');
    if (api.now - SN.shT[side] > 6) mistake('NO SHOULDER CHECK', 'Before a lane change: mirror, then a shoulder check to the ' + sideWord(side) + ' (tap LOOK ' + sideWord(side).toUpperCase() + ' twice) for the blind spot.');
  }
  function approachRules(dt) {
    if (SN.node || !SN.g) return;
    // lane changes (not in the intersection)
    if (SN.slot >= 0) {
      if (SN.slotStable === null) { SN.slotStable = SN.slot; SN.slotCand = null; }
      else if (SN.slot !== SN.slotStable) {
        if (SN.slotCand !== SN.slot) { SN.slotCand = SN.slot; SN.slotT = 0; }
        SN.slotT += dt;
        if (SN.slotT > 0.35) { const from = SN.slotStable; SN.slotStable = SN.slot; SN.slotCand = null; if (api.now >= SN.graceT) laneChangeCheck(from, SN.slot); }
      } else SN.slotCand = null;
    }
    // after a turn: did you end up in the right lane?
    const ps = SN.post;
    if (ps && ps.g === SN.g && SN.u > 9) {
      SN.post = null;
      const want = ps.want;
      if (want !== null && SN.slot >= 0 && SN.slot !== want) {
        if (ps.move === 'S') mistake('CHANGED LANES IN THE INTERSECTION', 'Go straight through an intersection in the same lane you started in. Change lanes only on the open road, with a signal and a shoulder check.');
        else mistake('TURNED INTO THE WRONG LANE', ps.move === 'R' ? 'Turn right into the right (curb) lane. Change lanes later, with a signal and a shoulder check.'
          : ps.double ? 'In a double left turn, each lane turns into its own lane: the inside lane into the inside lane, the outside lane into the second lane. Never drift across.' : 'Turn left into the left-most lane going your way (next to the median). Change lanes later, with a signal and a shoulder check.');
      }
    }
    const ap = SN.ap; if (!ap) return;
    const n = ap.n, uSt = stopU(ap.g), front = SN.u + api.carHalf;
    const lane = SN.slot >= 0 ? ap.app.lanes[SN.slot] : null;
    const st = CL.route[CL.k], gm = st && st.n === n && st.K === ap.K ? st.m : 'S';
    const lm = lane ? LANE_MOVES[lane] : ['S'], guess = lm.includes(gm) ? gm : (lm[0] || 'S');
    const d = dispOf(n, ap.K), code = perm(ap.app, null, guess, d);
    // amber: could you have stopped?
    if (code === 'Y' && ap.lastCode !== 'Y' && front < uSt) { const v = Math.max(0, P.v), dist = uSt - front; ap.amb = { could: v < 0.5 || dist > v * v / (2 * 4.5) + v * 0.6 + 0.5, dist, v }; }
    if (code !== 'Y' && front < uSt) ap.amb = null;
    ap.lastCode = code;
    // full stop at (or near) the line
    if (Math.abs(P.v) < 0.15 && front > uSt - 14 && front < ap.g.L) {
      if (!ap.stopOK) {
        ap.stopOK = true; ap.stopAt = api.now;
        const ahead = AIS.some(o => o.ph === 'seg' && o.g === ap.g && o.t === ap.t && Math.abs(o.wt - SN.wt) < 2 && o.u > SN.u && o.u - SN.u < 12);
        if (!ahead && !ap.pastDone && front > uSt + 0.7) {
          ap.pastDone = true;
          if (front > ap.g.L - CWF + 0.3) mistake('BLOCKED THE CROSSWALK', 'You stopped in the crosswalk. Stop behind the stop line so people can cross in front of you.');
          else mistake('STOPPED PAST THE STOP LINE', 'Stop with the front of your car behind the white stop line. If you need to see more, stop first, then creep forward.');
        }
      }
    } else if (P.v > 0.5 && front < uSt - 14) { ap.stopOK = false; ap.stopAt = 1e9; }
    // crossing the stop line: remember what you had
    if (!ap.crossed && front >= uSt && P.v > 0) {
      const sigNow = api.now - SN.sigT[-1] < 3 ? -1 : api.now - SN.sigT[1] < 3 ? 1 : 0;
      ap.crossed = { t: api.now, n, K: ap.K, app: ap.app, slot: SN.slot, lane, disp: d, stopOK: ap.stopOK, stopAt: ap.stopAt, amb: code === 'Y' ? ap.amb : null, sig: P.signal || sigNow };
      if (code === 'STOP' || code === 'ROR') ap.crossed.yieldBad = yieldProblem(n, ap.K, code, ap.stopAt);
      expireQ();
    }
    // learner question about your light
    if (!ap.q && st && st.n === n && st.K === ap.K && uSt - front < 75 && uSt - front > 12 && qOn()) { ap.q = true; askDriveQ(n, ap.K, st.m); }
  }
  // at a flashing red or a right on red: was someone else's turn (or too close)?
  function yieldProblem(n, K, code, myStopAt) {
    for (const o of AIS) {
      if (o.ph === 'turn' && o.n === n && o.v > 1) return 'A car was already crossing the intersection. Wait until it has cleared.';
      if (o.ph !== 'seg' || endN(o.g, o.t) !== n || o.K === K) continue;
      const dl = distToLine(o), tt = (dl + STOPB + 4) / Math.max(o.v, 0.1);
      if (code === 'ROR' && o.K !== RIGHTK[K]) continue;
      const theirs = perm(n.app[o.K], o.k >= 0 ? n.app[o.K].lanes[o.k] : null, o.move || 'S', dispOf(n, o.K));
      if ((theirs === 'G' || theirs === 'C') && o.v > 2 && tt < 3.5) return 'A car with the right-of-way was coming. After your stop, wait for a safe gap.';
      if (code === 'STOP' && theirs === 'STOP' && o.stopT > 0.5 && o.stopAt < myStopAt - 0.3) return 'Another driver stopped before you did. At an all-way stop (flashing red), the first to stop goes first.';
    }
    return null;
  }
  function nodeRules(dt) {
    const n = SN.node;
    if (n && !SN.inNode) {               // into the intersection
      SN.inNode = n; SN.entryK = SN.K; SN.entryH = P.h; SN.leftDeg = 0; SN.turnDeg = 0; SN.nodeStillT = 0; SN.flags = {};
      const cr = SN.ap && SN.ap.n === n ? SN.ap.crossed : null;
      SN.cr = cr;
      if (cr && cr.yieldBad) mistake("DIDN'T YIELD THE RIGHT-OF-WAY", cr.yieldBad);
    }
    if (n) {
      const a = Math.atan2(Math.sin(P.h - SN.entryH), Math.cos(P.h - SN.entryH)) * 180 / Math.PI;
      SN.leftDeg = a; SN.turnDeg = Math.abs(a);
      const cr = SN.cr;
      // permissive left: was the oncoming traffic clear?
      if (cr && a > 20 && a < 70 && !SN.flags.yield) {
        const code = perm(cr.app, null, 'L', cr.disp);
        if (code === 'P') {
          for (const o of AIS) {
            if (o.K !== OPP[SN.entryK] || o.move === 'L') continue;
            let bad = false;
            if (o.ph === 'seg' && endN(o.g, o.t) === n) { const tt = (distToLine(o) + STOPB + 6) / Math.max(o.v, 0.1); bad = o.v > 3 && tt < 3.2; }
            if (o.ph === 'turn' && o.n === n && o.pu < o.path.len * 0.55 && o.v > 2) bad = true;
            if (bad) { SN.flags.yield = true; mistake("LEFT TURN: DIDN'T YIELD TO ONCOMING TRAFFIC", 'On a green ball (or a flashing amber) you may turn left only when oncoming cars are clear. Wait in the intersection if you need to, then turn behind them.'); break; }
          }
        }
      }
      // blocking the intersection
      if (Math.abs(P.v) < 0.1) {
        SN.nodeStillT += dt;
        const pedNear = PEDS.some(p => p.st === 'x' && Math.hypot(p.x - P.x, p.z - P.z) < 14);
        const leftWait = (cr && cr.lane === 'L') || a > 6 || (cr && perm(cr.app, null, 'L', cr.disp) === 'P' && a > -5 && cr.lane && LANE_MOVES[cr.lane].includes('L'));
        if (SN.nodeStillT > 3 && !pedNear && !leftWait && !SN.flags.block) { SN.flags.block = true; mistake('BLOCKED THE INTERSECTION', "Don't enter an intersection unless you can get all the way through. Wait behind the stop line until there is room on the other side."); }
      } else SN.nodeStillT = 0;
      return;
    }
    if (!SN.inNode || !SN.g) return;
    // out of the intersection: what did you do?
    const nn = SN.inNode, entryK = SN.entryK, exitK = SN.K, move = moveOf(entryK, exitK), cr = SN.cr;
    SN.inNode = null; SN.passed++;
    SN.visited.add(nn.key);
    if (cr && cr.n === nn && move !== 'U') {
      if (cr.lane && !LANE_MOVES[cr.lane].includes(move)) mistake('TURNED FROM THE WRONG LANE', laneWhy(cr.lane, move));
      const code = perm(cr.app, null, move, cr.disp);
      if (code === 'R') mistake('RAN A RED LIGHT', move === 'L' ? 'Your light was red. No left turns on red here: stop at the line and wait for your green.' : move === 'R' ? 'Your light was red.' : 'Your light was red when you crossed the stop line. Stop and wait for the green.');
      else if (code === 'RA') mistake('RAN A RED ARROW', 'Your lane had a RED ARROW: you may not turn that way until the arrow (or ball) lets you, even if other lanes have a green light.');
      else if (code === 'NOL') mistake('IGNORED THE NO LEFT TURN SIGN', 'A NO LEFT TURN sign was posted for your direction. Go straight and find another way.');
      else if (code === 'NRTOR') mistake('RIGHT ON RED WHERE IT IS NOT ALLOWED', 'A NO RIGHT TURN ON RED sign was posted. Wait for the green light.');
      else if (code === 'ROR' && !cr.stopOK) mistake('RIGHT ON RED WITHOUT A FULL STOP', 'Before turning right on a red light, come to a FULL stop at the line, then go when it is clear.');
      else if (code === 'STOP' && !cr.stopOK) mistake("DIDN'T STOP AT THE FLASHING RED", 'A flashing red light is a stop sign: come to a full stop at the line, then go when it is your turn and clear.');
      else if (code === 'Y' && cr.amb && cr.amb.could) mistake('WENT ON AMBER', 'The light turned amber while you could still stop safely (' + Math.round(cr.amb.dist) + ' m back at ' + Math.round(cr.amb.v * 3.6) + ' km/h). Amber means stop unless you are too close to stop safely.');
      if (move === 'L' && cr.sig !== -1) mistake('NO LEFT SIGNAL', 'Signal left well before the intersection (and before moving into the left-turn lane).');
      if (move === 'R' && cr.sig !== 1) mistake('NO RIGHT SIGNAL', 'Signal right well before you turn.');
      let want = null, dbl = false;
      const r2 = SN.g.r, t2 = SN.t;
      if (move === 'S' && cr.slot >= 0) want = cr.slot;
      else if (move === 'R') want = nlOf(r2, t2) - 1;
      else if (move === 'L' && cr.lane === 'L') { const first = cr.app.lanes.indexOf('L'); dbl = cr.app.lanes.filter(l => l === 'L').length > 1; want = sbOf(r2, t2) + Math.max(0, cr.slot - first); }
      else if (move === 'L') want = sbOf(r2, t2);
      SN.post = { g: SN.g, move, want, double: dbl };
    }
    // the GPS route
    const stp = CL.route[CL.k];
    if (stp && stp.n === nn && stp.K === entryK && stp.m === move) { CL.k++; if (SN.ap) stageFor(SN.ap, false); }
    else if (stp && move !== 'U') {
      SN.wrong++;
      const nx = endN(SN.g, SN.t);
      if (nx) { replan(nx, SN.K); if (SN.ap) stageFor(SN.ap, false); }
      else if (SN.visited.size === 6) { CL.route = CL.route.slice(0, CL.k); CL.route.push({ n: nn, K: entryK, m: move }); CL.k = CL.route.length; placeFlag(); api.msg('New finish: the green flag ahead', 2.5); }
      else { SN.turnaround = true; CL.route = CL.route.slice(0, CL.k); api.msg('Wrong way: turn around in the circle at the end of the street', 3); }
    }
  }

  // ---------- READ-THE-LIGHT questions (Learner) and the drill ----------
  let Q = null, DR = null, fbT = 0;          // fbT: performance.now() (s) when the feedback goes away
  const lvl = () => String((window.RR_LEVEL && window.RR_LEVEL.level) || 'learner').toLowerCase();
  function qOn() { if (CL.hintsOverride !== null) return CL.hintsOverride; return lvl().startsWith('learn') && !api.testMode(); }
  function qEl() {
    let el = $('clQ');
    if (el) return el;
    el = document.createElement('div'); el.id = 'clQ'; el.hidden = true;
    el.style.cssText = 'position:fixed;left:50%;top:50px;transform:translateX(-50%);z-index:9;background:rgba(13,34,64,.95);border:2px solid #2a4f80;border-radius:10px;color:#fff;padding:6px 9px;width:min(470px,94vw);font:600 13px/1.25 system-ui,sans-serif;display:flex;gap:9px;align-items:center;box-shadow:0 3px 12px rgba(0,0,0,.5)';
    el.innerHTML = '<canvas width="128" height="172" style="width:64px;height:86px;flex:none"></canvas><div style="flex:1;min-width:0"><div class="clQt"></div><div class="clQb" style="display:flex;gap:5px;margin-top:5px;flex-wrap:wrap"></div><div class="clQw" style="margin-top:4px;font-weight:500;font-size:12px"></div></div>';
    const bb = el.querySelector('.clQb');
    [['1', 'yes', 'Yes'], ['2', 'stop', 'Yes, after a full stop'], ['3', 'no', 'No']].forEach(([k, a, t]) => {
      const b = document.createElement('button'); b.type = 'button'; b.dataset.ans = a; b.innerHTML = '<kbd style="margin:0 4px 0 0">' + k + '</kbd>' + t;
      b.style.cssText = 'font:700 12px system-ui,sans-serif;padding:6px 8px;border-radius:7px;border:1px solid #4d7bb3;background:#1d3e68;color:#fff;cursor:pointer;touch-action:manipulation';
      b.addEventListener('pointerdown', (e) => { e.stopPropagation(); answer(a); }); bb.appendChild(b);
    });
    const nx = document.createElement('button'); nx.type = 'button'; nx.className = 'clNext'; nx.textContent = 'NEXT ▶'; nx.hidden = true;
    nx.style.cssText = 'font:800 12px system-ui,sans-serif;padding:6px 10px;border-radius:7px;border:1px solid #3dff5a;background:#1d5a2b;color:#fff;cursor:pointer';
    nx.addEventListener('pointerdown', (e) => { e.stopPropagation(); nextRound(); }); bb.appendChild(nx);
    document.body.appendChild(el);
    return el;
  }
  function drawLight(cv, d, ht, sign) {
    const g = cv.getContext('2d'), W = cv.width, H = cv.height; g.clearRect(0, 0, W, H);
    const secs = HEAD_SECS[ht], s = 31, x = 4, w = 46, h = secs.length * s + 8;
    g.fillStyle = '#111214'; g.fillRect(x - 3, 2, w + 6, h + 4); g.fillStyle = '#2a2c30'; g.fillRect(x, 4, w, h);
    secs.forEach((sec, i) => {
      const cx = x + w / 2, cy = 8 + s / 2 + i * s, col = SEC_COL[sec], on = lampOn(sec, d, true, true);
      const c = { R: on ? '#ff3030' : '#4a1414', Y: on ? '#ffb020' : '#4a3510', G: on ? '#2bff79' : '#123a20' }[col];
      g.fillStyle = '#0c0c0d'; g.beginPath(); g.arc(cx, cy, 13, 0, 7); g.fill();
      g.fillStyle = c;
      if (sec.length > 1) {        // an arrow
        const sg = sec.startsWith('R5') ? 1 : -1;
        g.beginPath(); g.moveTo(cx + sg * 12, cy); g.lineTo(cx + sg * 1, cy - 9); g.lineTo(cx + sg * 1, cy - 3.5); g.lineTo(cx - sg * 10, cy - 3.5); g.lineTo(cx - sg * 10, cy + 3.5); g.lineTo(cx + sg * 1, cy + 3.5); g.lineTo(cx + sg * 1, cy + 9); g.closePath(); g.fill();
      } else { g.beginPath(); g.arc(cx, cy, 11, 0, 7); g.fill(); }
    });
    if (d.b && d.b[0] === 'F') { g.fillStyle = '#fff'; g.font = 'bold 13px system-ui'; g.textAlign = 'center'; g.fillText('FLASHING', x + w / 2 + 2, Math.min(H - 4, h + 22)); }
    if (sign && SIGNS[sign] && SIGNS[sign].map) { try { g.drawImage(SIGNS[sign].map.image, x + w + 10, 8, 62, sign === 'nortor' ? 78 : 62); } catch (e) { /* not ready */ } }
  }
  function showQ(q) {
    Q = q; const el = qEl();
    el.querySelector('.clQt').textContent = q.text;
    el.querySelector('.clQw').textContent = '';
    el.querySelectorAll('[data-ans]').forEach(b => { b.hidden = false; b.disabled = false; b.style.opacity = 1; });
    el.querySelector('.clNext').hidden = true;
    drawLight(el.querySelector('canvas'), q.d, q.ht, q.sign);
    el.style.borderColor = '#2a4f80'; fbT = 0;
  }
  function hideQ() { Q = null; const el = $('clQ'); if (el) el.hidden = true; }
  function makeQ(n, K, laneIdx, m, d, stopped, prefix) {
    const app = n.app[K], lane = app.lanes[laneIdx], ht = headType(n, app, lane), code = perm(app, lane, m, d);
    const sign = m === 'R' && app.noRtor ? 'nortor' : m === 'L' && app.noLeft ? 'noleft' : null;
    const text = (prefix || '') + lightWords(d, ht) + (sign === 'nortor' ? ' · sign: NO RIGHT TURN ON RED' : sign === 'noleft' ? ' · sign: NO LEFT TURN' : '') + '. You are ' + (stopped ? 'stopped ' : '') + 'in the ' + LANE_WORD[lane] + ', ' + MOVE_WORD[m] + ': can you go?';
    return { n, K, lane, laneIdx, m, d, ht, code, sign, ans: ANSWER[code], why: explain(code, m, d, ht, stopped), text, answered: null };
  }
  function askDriveQ(n, K, m) {
    const app = n.app[K], ok = app.lanes.map((l, k) => (LANE_MOVES[l].includes(m) ? k : -1)).filter(k => k >= 0);
    if (!ok.length) return;
    const li = SN.slot >= 0 && ok.includes(SN.slot) ? SN.slot : ok[ok.length - 1];
    const q = makeQ(n, K, li, m, Object.assign({}, dispOf(n, K)), false, 'Your light: ');
    q.mode = 'drive'; showQ(q); api.beep && api.beep(880, 0, 0.08, 0.05, 'sine');
  }
  function feedback(ok, txt) {
    const el = qEl();
    el.querySelectorAll('[data-ans]').forEach(b => { b.disabled = true; b.style.opacity = b.dataset.ans === Q.ans ? 1 : 0.35; });
    el.querySelector('.clQw').textContent = txt;
    el.style.borderColor = ok ? '#3dff5a' : '#ff6a5a';
  }
  function answer(a) {
    if (!Q || Q.answered) return;
    Q.answered = a; const ok = a === Q.ans;
    if (Q.mode === 'drive') { SN.qAsked++; if (ok) SN.qRight++; fbT = performance.now() / 1000 + 6; }
    else { if (ok) DR.right++; else DR.wrong.push({ q: Q, a }); fbT = performance.now() / 1000 + 7; qEl().querySelector('.clNext').hidden = false; }
    feedback(ok, (ok ? '✔ Right. ' : '✘ The answer is: ' + ANSWER_WORD[Q.ans] + '. ') + Q.why);
    if (api.beep) { if (ok) api.beep(990, 0, 0.1, 0.06, 'sine'); else api.beep(220, 0, 0.18, 0.06, 'square'); }
  }
  function expireQ() {
    if (!Q || Q.answered || Q.mode !== 'drive') return;
    Q.answered = 'none'; SN.qAsked++; fbT = performance.now() / 1000 + 5;
    feedback(false, "Time's up. The answer was: " + ANSWER_WORD[Q.ans] + '. ' + Q.why);
  }
  // the drill: [node, approach, lane index, move, display]
  const COMBOS = [
    ['A', 'E', 1, 'L', { b: 'FG' }], ['A', 'E', 2, 'S', { b: 'FG' }], ['A', 'W', 0, 'L', { b: 'R' }], ['A', 'W', 0, 'L', { b: 'G' }], ['A', 'N', 2, 'R', { b: 'R' }], ['A', 'S', 0, 'L', { b: 'G' }], ['A', 'E', 4, 'R', { b: 'Y' }],
    ['B', 'E', 1, 'L', { b: 'R', la: 'GA' }], ['B', 'E', 0, 'L', { b: 'G', la: 'RA' }], ['B', 'E', 2, 'S', { b: 'R', la: 'GA' }], ['B', 'N', 0, 'L', { b: 'R', la: 'YA' }], ['B', 'S', 3, 'R', { b: 'R', la: 'GA' }], ['B', 'W', 2, 'S', { b: 'G', la: 'RA' }],
    ['C', 'E', 4, 'R', { b: 'R', ra: 'GA' }], ['C', 'E', 2, 'S', { b: 'R', ra: 'GA' }], ['C', 'S', 2, 'R', { b: 'R' }], ['C', 'N', 0, 'L', { b: 'R', la: 'GA' }], ['C', 'N', 0, 'L', { b: 'G' }], ['C', 'N', 2, 'R', { b: 'R', la: 'GA' }], ['C', 'S', 0, 'L', { b: 'R', la: 'YA' }],
    ['D', 'E', 1, 'S', { b: 'FR' }], ['D', 'N', 0, 'L', { b: 'FR' }],
    ['E', 'E', 1, 'L', { b: 'G' }], ['E', 'N', 3, 'R', { b: 'R' }], ['E', 'W', 2, 'S', { b: 'G' }], ['E', 'S', 3, 'R', { b: 'R' }], ['E', 'E', 2, 'R', { b: 'G' }],
    ['F', 'E', 1, 'S', { b: 'FY' }], ['F', 'N', 1, 'S', { b: 'FR' }], ['F', 'W', 0, 'L', { b: 'FY' }],
  ];
  const DRILL_N = 16;
  function drillReset() {
    // a mix: each answer type at least four times when possible
    const byAns = { yes: [], stop: [], no: [] };
    for (const c of COMBOS) { const n = nodeByKey(c[0]); byAns[ANSWER[perm(n.app[c[1]], n.app[c[1]].lanes[c[2]], c[3], c[4])]].push(c); }
    let list = [];
    for (const k in byAns) list = list.concat(shuffle(byAns[k]).slice(0, 4));
    list = list.concat(shuffle(COMBOS.filter(c => !list.includes(c))).slice(0, DRILL_N - list.length));
    DR = { list: shuffle(list), i: -1, right: 0, wrong: [], pose: null };
    flag.visible = false; CL.route = []; CL.finish = null;
    $('goalText').innerHTML = GOAL_DRILL;
    nextRound();
  }
  function nextRound() {
    if (!DR || CL.mode !== 'drill') return;
    DR.i++;
    if (DR.i >= DR.list.length) return finishDrill();
    const [nk, K, li, m, d] = DR.list[DR.i], n = nodeByKey(nk), g = n.legs[OPP[K]], t = tOf(K);
    resetNodes();
    n.force = {}; for (const K2 of ['E', 'W', 'N', 'S']) n.force[K2] = K2 === K ? d : n.flash ? { b: n.flash[K2] } : { b: 'R' };
    const [x, z] = segPt(g, t, stopU(g) - api.carHalf - 0.8, slotW(li));
    DR.pose = { x, z, h: headOf(DV[K]) };
    Object.assign(P, DR.pose, { v: 0, wheel: 0, gear: P.trans === 'manual' ? 'N' : 'P', stalled: false });
    locate();
    const q = makeQ(n, K, li, m, d, true, 'Round ' + (DR.i + 1) + ' of ' + DR.list.length + ': ');
    q.mode = 'drill'; showQ(q);
  }
  function finishDrill() {
    P.done = true; hideQ();
    const n = DR.list.length, r = DR.right, pct = Math.round(100 * r / n);
    $('doneText').textContent = 'Read the lights drill: ' + n + ' rounds.';
    $('doneScore').textContent = 'You read ' + r + ' of ' + n + ' lights right (' + pct + '%).' + (pct >= 90 ? ' Excellent!' : pct >= 75 ? ' Good. Try again for a perfect score.' : ' Read the explanations below, then try again.');
    $('doneScore').classList.toggle('neg', pct < 75);
    const ol = $('doneList'); ol.innerHTML = '';
    for (const w of DR.wrong) {
      const li = document.createElement('li'), head = document.createElement('div'), b = document.createElement('b'), p = document.createElement('div');
      b.textContent = w.q.text.replace(/^Round \d+ of \d+: /, ''); head.append(b);
      p.className = 'my'; p.textContent = 'You said: ' + ANSWER_WORD[w.a] + '. Answer: ' + ANSWER_WORD[w.q.ans] + '. ' + w.q.why;
      li.append(head, p); ol.appendChild(li);
    }
    ol.hidden = !DR.wrong.length;
    if (api.levelCard) api.levelCard(); { const v = $('doneVerdict'); if (v) v.hidden = true; }
    $('warn').hidden = true; $('mlist').hidden = true; $('done').hidden = false;
    if (api.beep) { api.beep(660, 0, 0.15, 0.1, 'sine'); api.beep(880, 0.16, 0.25, 0.1, 'sine'); }
  }
  // keys 1 2 3 answer (they would shift gears otherwise); Enter / N = next round in the drill
  window.addEventListener('keydown', (e) => {
    if (!CL.active || !Q || e.ctrlKey || e.altKey || e.metaKey) return;
    const el = $('clQ'); if (!el || el.hidden) return;
    const a = { Digit1: 'yes', Numpad1: 'yes', Digit2: 'stop', Numpad2: 'stop', Digit3: 'no', Numpad3: 'no' }[e.code];
    if (a && !Q.answered) { e.preventDefault(); e.stopImmediatePropagation(); answer(a); return; }
    if (Q.answered && Q.mode === 'drill' && (e.code === 'Enter' || e.code === 'KeyN' || e.code === 'NumpadEnter' || a)) { e.preventDefault(); e.stopImmediatePropagation(); nextRound(); }
  }, true);

  // ---------- step, finish, where ----------
  CL.step = (dt) => {
    if (P.failed || P.done) return;
    if (CL.mode === 'drill') { if (DR && DR.pose) Object.assign(P, { x: DR.pose.x, z: DR.pose.z, h: DR.pose.h, v: 0 }); return; }
    locate();
    if (!CL.noAuto) spawnTick(dt);
    bodies();
    for (const c of AIS) stepAI(c, dt);
    if (AIS.some(c => c.gone)) { AIS = AIS.filter(c => { if (c.gone) { removeAI(c); return false; } return true; }); CL.AIS = AIS; }
    stepPeds(dt);
    if (rules(dt)) return;
    if (CL.finish && CL.k >= CL.route.length && SN.g === CL.finish.g && SN.t === CL.finish.t && !SN.node && SN.u + api.carHalf >= FLAG_U) return finish();
    if (api.now - (SAFE.length ? SAFE[SAFE.length - 1].t : -9) > 0.5 && api.now >= SN.graceT && poseOk()) { SAFE.push({ t: api.now, x: P.x, z: P.z, h: P.h }); if (SAFE.length > 14) SAFE.shift(); }
  };
  function finish() {
    P.done = true; hideQ();
    const t = Math.round(P.t), n = api.mistakes;
    $('doneText').textContent = 'City lights: ' + SN.passed + ' intersections (' + SN.visited.size + ' of 6 different)' + (SN.wrong ? ', ' + SN.wrong + ' wrong turn' + (SN.wrong > 1 ? 's' : '') : '') + '. Time ' + Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0') + '.' +
      (SN.qAsked ? ' Read-the-light questions: ' + SN.qRight + ' of ' + SN.qAsked + ' right.' : '');
    $('doneScore').textContent = n ? 'Finished with ' + n + (n === 1 ? ' mistake' : ' mistakes') + ' (−' + n + (n === 1 ? ' point' : ' points') + ')' : 'Finished with no mistakes (0 points). No rules broken!';
    $('doneScore').classList.toggle('neg', n > 0);
    api.fillList($('doneList')); $('doneList').hidden = !n;
    if (api.levelCard) api.levelCard();
    $('warn').hidden = true; $('mlist').hidden = true; $('done').hidden = false;
    if (api.beep) { api.beep(660, 0, 0.15, 0.1, 'sine'); api.beep(880, 0.16, 0.25, 0.1, 'sine'); }
  }
  const flashWord = (n, K) => { const b = dispOf(n, K).b; return b === 'FR' ? 'the flashing red' : b === 'FY' ? 'the flashing amber' : 'the lights'; };
  CL.where = () => {
    if (!CL.active) return 'City lights';
    if (CL.mode === 'drill') return 'Read the lights drill' + (DR ? ' · round ' + (DR.i + 1) : '');
    const n = SN.node || (SN.ap && stopU(SN.ap.g) - SN.u < 70 ? SN.ap.n : null);
    return n ? 'City lights · ' + n.name + (n.flash ? ' (flashing)' : ' (lights)') : 'City lights · ' + (SN.g ? SN.g.r.name : 'downtown');
  };

  // ---------- HUD: GPS, lane advice, learner hints, question panel ----------
  const ARW = { S: '↑', L: '↰', R: '↱' }, WORD = { S: 'Go straight', L: 'Turn left', R: 'Turn right' };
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
  function laneAdvice(n, K, m) {
    const a = n.app[K], ok = a.lanes.map((l, k) => (LANE_MOVES[l].includes(m) ? k : -1)).filter(k => k >= 0);
    let s = m === 'L' ? (ok.length > 1 ? 'Lanes: either LEFT-TURN lane' : 'Lane: the LEFT-TURN lane by the median')
      : m === 'R' ? (a.lanes[a.lanes.length - 1] === 'R' ? 'Lane: the RIGHT-TURN-ONLY lane' : 'Lane: the RIGHT lane')
      : 'Lanes: any with a straight arrow' + (a.lanes.includes('R') ? ' (not the right-turn-only lane)' : '');
    if (SN.slot >= 0 && !SN.node && SN.ap && SN.ap.n === n) s += ok.includes(SN.slot) ? ' ✔' : ' ← change lanes before the solid line';
    return s;
  }
  function laneShort(n, K, m) {
    const a = n.app[K], nL = a.lanes.filter(l => l === 'L').length;
    return m === 'L' ? (nL > 1 ? 'either left-turn lane' : 'left-turn lane') : m === 'R' ? (a.lanes[a.lanes.length - 1] === 'R' ? 'right-turn-only lane' : 'right lane') : (a.lanes.includes('R') ? 'a straight lane, not the right-turn-only lane' : 'any straight lane');
  }
  function hintNow() {
    const st = CL.route[CL.k];
    if (SN.node && SN.cr && perm(SN.cr.app, null, 'L', SN.cr.disp) === 'P' && SN.leftDeg > -5 && SN.cr.lane === 'L' && lvl().startsWith('learn')) return 'Left on a green ball: wait for oncoming cars and people to clear, then turn into the left-most lane.';
    if (!st || SN.node || !SN.ap || st.n !== SN.ap.n || st.K !== SN.ap.K) return '';
    const dist = stopU(SN.ap.g) - SN.u;
    if (dist > 260) return '';
    if (lvl() === 'roadtest') return '';
    const ok = st.n.app[st.K].lanes.map((l, k) => (LANE_MOVES[l].includes(st.m) ? k : -1)).filter(k => k >= 0);
    return SN.slot >= 0 && !ok.includes(SN.slot) ? 'Wrong lane for this turn: signal, mirror, shoulder check, then into the ' + laneShort(st.n, st.K, st.m) + ' before the solid line' : '';
  }
  const overlayOpen = () => ['done', 'scen', 'mlist', 'fail'].some(id => $(id) && !$(id).hidden);
  CL.hud = () => {
    updateLamps();
    $('limit').textContent = LIMIT; $('limitBox').classList.remove('school'); $('limitBox').classList.remove('advis');
    if (fbT > 0 && performance.now() / 1000 > fbT) { fbT = 0; if (Q && Q.answered) { if (Q.mode === 'drive') hideQ(); else nextRound(); } }
    { const el = $('clQ'); if (el) el.hidden = !Q || overlayOpen() || !$('goal').hidden; }
    if (CL.mode === 'drill') {
      $('gpsArrow').textContent = '●'; $('gpsText').textContent = 'Read the lights drill: is it your turn to go?'; $('gpsDist').textContent = ''; $('gpsBar').style.width = (DR ? (DR.i + 1) / DR.list.length * 100 : 0) + '%';
      $('gpsCount').textContent = DR ? 'Round ' + Math.min(DR.i + 1, DR.list.length) + ' of ' + DR.list.length + ' · right ' + DR.right : '';
      const h = hintEl(); if (h) h.hidden = true;
      if (window.RR_GPS_SET) window.RR_GPS_SET({ now: 'Read the lights drill: is it your turn to go?', next: '', then: '', dist: '', arrow: '\u25cf' });
      for (const id of ['gpsNext', 'gpsThen']) if ($(id)) $(id).hidden = true;
      return;
    }
    const st = CL.route[CL.k];
    let arrow = '↑', text = 'Follow the road', dist = '', bar = 0;
    if (SN.turnaround) { arrow = '⟲'; text = 'Wrong way: turn around in the circle at the end of the street'; }
    else if (st && !SN.node && SN.g && endN(SN.g, SN.t) === st.n && SN.K === st.K) {
      const dl = Math.max(0, Math.round(stopU(SN.g) - SN.u - api.carHalf)), exitR = roadFor(st.n, turnKey(st.K, st.m));
      arrow = ARW[st.m]; text = WORD[st.m] + (st.m === 'S' ? ' on ' : ' onto ') + exitR.name + ' at ' + flashWord(st.n, st.K); dist = dl + ' m'; bar = clamp(100 - dl / 2.5, 0, 100);
    } else if (SN.node && st && SN.node === st.n) { arrow = ARW[st.m]; text = WORD[st.m] + ' onto ' + roadFor(st.n, turnKey(st.K, st.m)).name; }
    else if (!st && CL.finish) { arrow = '⚑'; text = 'Finish: the green flag on the right'; if (SN.g === CL.finish.g && SN.t === CL.finish.t) dist = Math.max(0, Math.round(FLAG_U - SN.u - api.carHalf)) + ' m'; }
    // Rory's GPS rule: the NEXT turn (and its lane) right after the last one, plus a THEN line
    const stepLine = (q) => q ? WORD[q.m] + (q.m === 'S' ? ' on ' : ' onto ') + roadFor(q.n, turnKey(q.K, q.m)).name + ' at ' + flashWord(q.n, q.K) + ': ' + laneShort(q.n, q.K, q.m) : (CL.finish ? 'the finish flag on the right' : '');
    const i0 = SN.node && st && SN.node === st.n ? CL.k + 1 : CL.k + 1;
    const next = SN.turnaround ? '' : CL.route[i0] ? 'Then: ' + stepLine(CL.route[i0]) : st && CL.finish ? 'Then: the finish flag on the right' : '';
    const then = SN.turnaround ? '' : CL.route[i0 + 1] ? 'After that: ' + stepLine(CL.route[i0 + 1]) : CL.route[i0] && CL.finish ? 'After that: the finish flag' : '';
    if (st && !SN.turnaround && lvl() !== 'roadtest' && !SN.node) text += ' (' + laneShort(st.n, st.K, st.m) + ')';
    if (window.RR_GPS_SET) window.RR_GPS_SET({ now: text, next, then, dist, arrow });
    else {
      $('gpsArrow').textContent = arrow; $('gpsText').textContent = text; $('gpsDist').textContent = dist;
      for (const [id, v] of [['gpsNext', next], ['gpsThen', then]]) {
        let e = $(id);
        if (!e) { e = document.createElement('div'); e.id = id; e.style.cssText = 'order:2;width:100%;font-size:9px;line-height:1.1;color:#9fd0ff;font-weight:600'; $('gpsText').after(e); if (id === 'gpsThen' && $('gpsNext')) $('gpsNext').after(e); }
        if (e.textContent !== v) e.textContent = v; e.hidden = !v;
      }
    }
    $('gpsBar').style.width = bar + '%';
    $('gpsCount').textContent = 'City lights · turn ' + Math.min(CL.k + 1, CL.route.length) + ' of ' + CL.route.length + (SN.qAsked ? ' · questions ' + SN.qRight + '/' + SN.qAsked : '');
    const el = hintEl();
    if (el) { const h = !P.done ? hintNow() : ''; if (el.textContent !== h) el.textContent = h; el.hidden = !h; }
  };

  // ---------- MAP (routemap.js calls window.RR_COUNTRY_MAP first) ----------
  const prevMap = window.RR_COUNTRY_MAP;
  window.RR_COUNTRY_MAP = (g, side, ov) => {
    if (!CL.active) return prevMap ? prevMap(g, side, ov) : false;
    const x0 = 1200, z0 = 1860, span = 1000, k = side / span, oz = (side - 740 * k) / 2;
    const at = (x, z) => [(x - x0) * k, oz + (z - z0) * k];
    g.fillStyle = '#3b3e44'; g.fillRect(0, 0, side, side);
    g.lineCap = 'butt';
    for (const sg of SEGS) { const [ax, az] = at(...roadPt(sg.r, sg.s0, 0)), [bx, bz] = at(...roadPt(sg.r, sg.s1, 0)); g.strokeStyle = '#8a8f98'; g.lineWidth = Math.max(3, (sg.r.wMax - sg.r.wMin) * k); g.beginPath(); g.moveTo(ax, az); g.lineTo(bx, bz); g.stroke(); }
    g.strokeStyle = '#4da3ff'; g.lineWidth = Math.max(3, side * 0.01); g.beginPath();
    CL.route.forEach((st, i) => { const [x, z] = at(st.n.x, st.n.z); if (i === 0) { const [sx, sz] = at(st.n.x - DV[st.K][0] * 90, st.n.z - DV[st.K][1] * 90); g.moveTo(sx, sz); } g.lineTo(x, z); });
    if (CL.finish) { const [fx, fz] = at(flag.position.x, flag.position.z); g.lineTo(fx, fz); }
    g.stroke();
    g.font = '800 ' + Math.round(side * 0.03) + 'px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const n of NODES) { const [x, z] = at(n.x, n.z); g.fillStyle = n.flash ? (n.key === 'D' ? '#ff4a3d' : '#ffb020') : '#2bff79'; g.beginPath(); g.arc(x, z, side * 0.022, 0, 7); g.fill(); g.fillStyle = '#111'; g.fillText(n.key, x, z + 1); }
    if (CL.finish) { const [fx, fz] = at(flag.position.x, flag.position.z); g.fillStyle = '#2ecc71'; g.fillRect(fx - 4, fz - 4, 8, 8); }
    { const [x, y] = at(P.x, P.z); g.save(); g.translate(x, y); g.rotate(-P.h + Math.PI); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, -side * 0.025); g.lineTo(side * 0.016, side * 0.018); g.lineTo(-side * 0.016, side * 0.018); g.closePath(); g.fill(); g.restore(); }
    g.fillStyle = '#cfd8e3'; g.font = '600 ' + Math.round(side * 0.024) + 'px system-ui,sans-serif'; g.textAlign = 'left';
    g.fillText('City lights: blue = your route · green = lights · red = flashing red · amber = flashing amber', side * 0.02, side - side * 0.03);
    return true;
  };

  // SCENARIO menu buttons with data-cxl start these courses ('drive' or 'drill')
  document.querySelectorAll('[data-cxl]').forEach(bt => bt.addEventListener('click', () => { api.start(bt.dataset.cxl); bt.blur(); }));
  // Road test: these two count as serious (automatic FAIL)
  if (window.RR_LEVEL && window.RR_LEVEL.SERIOUS_MISTAKES) for (const t of ['RAN A RED ARROW', "DIDN'T STOP AT THE FLASHING RED"]) if (!window.RR_LEVEL.SERIOUS_MISTAKES.includes(t)) window.RR_LEVEL.SERIOUS_MISTAKES.push(t);

  // ---------- tests ----------
  CL.snap = (x, z, height = 60, w = 1200, h = 800, tilt = 0) => {
    const r = api.renderer, cam = new THREE.PerspectiveCamera(55, w / h, 1, 3000);
    cam.position.set(x, height, z + 0.01 + tilt); cam.lookAt(x, 0, z);
    const fog = scene.fog, size = new THREE.Vector2(); r.getSize(size);
    scene.fog = null; r.setScissorTest(false); r.setSize(w, h, false); r.setViewport(0, 0, w, h);
    r.render(scene, cam);
    const url = r.domElement.toDataURL('image/png');
    scene.fog = fog; r.setSize(size.x, size.y, false);
    return url;
  };
  CL.state = () => SN;
  CL.drill = () => DR;
  CL.Q = () => Q;
  CL.answer = answer;
  CL.next = nextRound;
  CL.inBox = (x, z) => x >= CL_BOX.x0 && x <= CL_BOX.x1 && z >= CL_BOX.z0 && z <= CL_BOX.z1;
  CL.nodeByKey = nodeByKey; CL.stopU = stopU; CL.segPt = segPt; CL.slotW = slotW; CL.tOf = tOf; CL.OPP = OPP; CL.LANE_MOVES = LANE_MOVES; CL.newAI = newAI; CL.clearAI = clearAI; CL.clearPeds = clearPeds; CL.locate = locate; CL.ANSWER = ANSWER; CL.COMBOS = COMBOS;
  // put the student on the approach to node nk travelling K, 'back' metres before the stop line (front), in lane slot k
  CL.place = (nk, K, back, k, v = 0) => {
    const n = nodeByKey(nk), g = n.legs[OPP[K]], t = tOf(K), [x, z] = segPt(g, t, stopU(g) - back - api.carHalf, slotW(k));
    Object.assign(P, { x, z, h: headOf(DV[K]), v, wheel: 0 });
    SAFE = [{ t: api.now, x: P.x, z: P.z, h: P.h }]; SN.graceT = api.now + 0.5; SN.inNode = null; SN.post = null; locate(); SN.slotStable = SN.slot;
    return { g, t };
  };
  window.RR_CITY = CL;
  return CL;
}
