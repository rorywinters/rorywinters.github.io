// ==========================================================
//  ROAD READY - PARALLEL PARKING - V1
//  (PARA) Parallel parking on REAL STREETS: the next step up from the
//  practice lot's cone-car drill (practicelot.js drill 'd' stays as it is).
//  Its own small neighbourhood far north-west of everything else
//  (x -2900 to -2140, z -3000 to -2320; the town is within +/-250, the
//  practice lot is at z 470 to 665, the country road is at x > 3000):
//   * MAIN ST (two-way, east-west, shops), KING ST (two-way, houses),
//     ELM ST (ONE-WAY northbound: park on the LEFT too) and HILL ST
//     (two-way, north-south, a hump: uphill, then downhill, about 10 %).
//     Curbside parking lanes on both sides, rows of parked cars of different
//     sizes (small car, sedan, SUV, pickup) with gaps of different lengths:
//     some too short (pass them), some where you may NOT park (fire hydrant,
//     driveway, crosswalk, bus stop, signed no-parking zone, near the corner).
//   * Traffic: a car comes up behind you while you set up (it waits, then
//     goes around), oncoming cars, a cyclist, people on the sidewalks, and
//     sometimes a parked car's door opens into the lane.
//   * ROUNDS (random order each drive): right side big space (Main St),
//     right side tighter space (King St), left side on the one-way (Elm St),
//     uphill with a curb, downhill with a curb (Hill St). The last round ends
//     by PULLING OUT into traffic (signal, mirror + shoulder check, a gap of
//     at least 4 s). Each round is scored: distance from the curb, angle,
//     centred between the cars, direction changes, touches (and wheels +
//     parking brake on a hill).
//   * V1b (Rory): SCENE LEVELS 1-4 (what is in the street; ?plevel=1..4, remembered):
//     1 = quiet street, nothing moving, one marked box (bigger space, cone at each
//     end) with ONE parked car ahead to line up beside; 2 = quiet street, a normal
//     space between two parked cars; 3 = gaps to judge (some too short), light
//     traffic from behind, the one-way left side; 4 = the full course below.
//     GPS: the step now (big), 'Then: ...' and 'After that: ...' under it.
//   * Helper DIFFICULTY: LEARNER (green space, red no-parking zones with their rule,
//     guide marks: where to stop, the 45 degree point, where to steer the
//     other way; a TOP VIEW helper camera, key T), STANDARD (steps on the
//     dash only), ROAD TEST (no steps, no helpers, solid car body).
//   * PARKING BRAKE: key L or the P-BRAKE button (new). On a hill the car
//     rolls if nothing holds it. Park = P for an automatic. MANUAL: on level
//     ground Neutral counts as Park (like the practice lot); on a HILL leave
//     it in gear (1 or R) with the parking brake on.
//   * The steering wheel stays where you leave it while the car is stopped
//     (in this course only), so you can turn the wheels against the curb.
//  Mistakes go through sim.js mistake() (-1 point, 6 s before the same one
//  counts again). Touching a parked car or hitting the curb hard puts the
//  car back where it was a moment ago.
//  sim.js hooks (each marked 'PARA'): rrY() asks paraY() for the road height
//  here; makeParallel(api) once; PARA.step(dt) every sim step while active
//  (instead of the town traffic and rules), PARA.hud() after hud(),
//  PARA.render() after the mirrors (helper camera), PARA.where() for the
//  mistakes list; startParallel(level, round); ?course=parallel.
//  window.RR_PARA = the course (tests). Units: metres, seconds. x = east,
//  z = south, y = up (same as sim.js).
//
//  SOURCES (written from knowledge, no web access while building: CHECK
//  each item marked CHECK: below against the real documents):
//   - MPI Driver's Handbook (Manitoba), Parallel parking:
//     https://apps.mpi.mb.ca/comms/drivershandbook/parallel-parking.html
//     (signal, check traffic, stop beside the car ahead about 1 m away with
//     the back bumpers lined up, reverse slowly with a shoulder check, steer
//     sharply toward the curb, at about 45 degrees straighten, when your
//     front bumper is past the other car's back bumper steer sharply the
//     other way, straighten and centre in the space).
//   - MPI Driver's Handbook, Parking pointers / Parking on a hill:
//     https://apps.mpi.mb.ca/comms/drivershandbook/parking-pointers.html
//     (uphill with a curb: wheels AWAY from the curb; downhill with a curb:
//     wheels TOWARD the curb; set the parking brake; manual: leave it in
//     gear, first (uphill) or reverse (downhill)).
//   - The Highway Traffic Act (Manitoba), C.C.S.M. c. H60, the sections on
//     stopping and parking (CHECK: section numbers; around s. 189-191):
//     no parking on a sidewalk or crosswalk, in front of a driveway, near a
//     fire hydrant, near a crosswalk / intersection, in a signed zone; park
//     with the right-hand wheels near and parallel to the right curb on a
//     two-way street (on a one-way street either side).
//   - City of Winnipeg Traffic By-law (bus stops, time-limit signs, distances
//     from driveways). CHECK: exact distances.
// ==========================================================
import * as THREE from 'three';

export const PARA_O = { x: -2600, z: -2600 };          // local (0, 0) = the corner of Main St and Hill St
const HILL = { zc: -75, half: 65, H: 4.2, w0: 12, w1: 50 };   // the hump on Hill St (local z), up to 4.2 m high, about 10 % at its steepest

// height of the ground / road here (sim.js rrY() calls this for x < -2000 and z < -2000)
export function paraY(x, z) {
  const lz = z - PARA_O.z, u = (lz - HILL.zc) / HILL.half;
  if (u <= -1 || u >= 1) return 0;
  const ax = Math.abs(x - PARA_O.x);
  if (ax >= HILL.w1) return 0;
  const k = Math.cos(Math.PI * u / 2);
  let w = 1;
  if (ax > HILL.w0) { const t = (ax - HILL.w0) / (HILL.w1 - HILL.w0); w = 1 - t * t * (3 - 2 * t); }
  return HILL.H * k * k * w;
}

// Manitoba rules used here. Change the numbers if a CHECK: finds a different value.
export const PARA_RULES = {
  hydrant: 3,        // CHECK: no parking within 3 m of a fire hydrant (HTA / Winnipeg Traffic By-law)
  crosswalk: 3,      // CHECK: no parking on a crosswalk or within 3 m of it (some provinces use 6 m)
  corner: 9,         // CHECK: keep the first 9 m from an intersection clear (crosswalk + its distance + the approach)
  driveway: 1,       // CHECK: never in front of a driveway; we also keep 1 m clear each side (Winnipeg may say 1.5 m)
  busStop: 18,       // CHECK: length of a signed bus stop zone (no parking anywhere in it)
  curbGood: 0.30,    // CHECK: MPI road test: within 30 cm of the curb
  curbMax: 0.45,     // the most that still counts (same as the practice-lot drill d). CHECK: the HTA may say 50 cm
  angleMax: 10,      // degrees from straight (same as drill d)
  gapSecs: 4,        // CHECK: wait for a gap of at least 4 s in traffic before you pull out
  hillGrade: 0.03,   // steeper than 3 % = a hill for the wheel rules (CHECK)
  wheelMin: 120,     // steering-wheel degrees that count as wheels turned (about 8 degrees at the road wheels)
  bigExtra: 3.0,     // big space = your car's length + 3.0 m (CHECK: MPI suggests a space about 1.5 car lengths)
  tightExtra: 1.8,   // tighter space = your car's length + 1.8 m
  limit: 50,         // km/h on these streets (CHECK: Winnipeg residential default)
  l1Factor: 1.8,     // Level 1 space = 1.8 x your car's length (bigger than normal: easy). CHECK
  l2Factor: 1.5,     // Level 2 space = 1.5 x your car's length (the usual 'big enough' guideline). CHECK
};

export function makeParallel(api) {
  const { scene, P } = api;
  const $ = (id) => document.getElementById(id);
  const O = PARA_O, RU = PARA_RULES;
  const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const deg = (r) => r * 180 / Math.PI;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const clock = (t) => { t = Math.max(0, Math.round(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
  const M = (c, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.85, side: THREE.DoubleSide }, extra));

  const root = new THREE.Group(); root.name = 'parallelStreets'; root.visible = false; scene.add(root);
  const dyn = new THREE.Group(); root.add(dyn);             // rebuilt every round: parked cars, zones, signs in zones
  const learnG = new THREE.Group(); root.add(learnG);       // Learner marks (rebuilt every round)

  // ---------- the streets (local coordinates, turned into world ones) ----------
  const PLW = 2.4;           // parking lane width, from the curb face
  const ST = [
    { id: 'main', name: 'Main St', axis: 'x', c: 0, a0: -300, a1: 460, hw: 5.8, oneway: 0, shops: true },
    { id: 'king', name: 'King St', axis: 'x', c: -150, a0: -300, a1: 460, hw: 5.8, oneway: 0 },
    { id: 'hill', name: 'Hill St', axis: 'z', c: 0, a0: -400, a1: 280, hw: 5.8, oneway: 0 },
    { id: 'elm', name: 'Elm St', axis: 'z', c: 160, a0: -400, a1: 280, hw: 5.6, oneway: -1, shops: true },   // one way, northbound (toward -z)
  ].map(s => { const ox = s.axis === 'x' ? O.x : O.z, oc = s.axis === 'x' ? O.z : O.x; return Object.assign(s, { c: s.c + oc, a0: s.a0 + ox, a1: s.a1 + ox, lo: ox }); });
  const SB = Object.fromEntries(ST.map(s => [s.id, s]));
  const pos = (S, a, off) => S.axis === 'x' ? [a, S.c + off] : [S.c + off, a];
  const loc = (S, x, z) => S.axis === 'x' ? [x, z - S.c] : [z, x - S.c];          // [along, across]
  const hOf = (S, dir) => S.axis === 'x' ? (dir > 0 ? Math.PI / 2 : -Math.PI / 2) : (dir > 0 ? 0 : Math.PI);
  const rSign = (S, dir) => S.axis === 'x' ? dir : -dir;                             // which side (across) is on your right
  const faceOf = (S, side) => S.oneway || (S.axis === 'x' ? side : -side);           // the way cars parked on this side point
  const dirVec = (S, dir) => S.axis === 'x' ? [dir, 0] : [0, dir];
  const acrossVec = (S) => S.axis === 'x' ? [0, 1] : [1, 0];
  const LA = (S, la) => la + S.lo;                                                    // local along -> world along
  // intersections (every x street crosses every z street)
  const XS = [];
  for (const X of ST.filter(s => s.axis === 'x')) for (const Z of ST.filter(s => s.axis === 'z')) XS.push({ x: Z.c, z: X.c, X, Z });
  const boxesOn = (S) => XS.map(I => S.axis === 'x' ? { a: I.x, h: I.Z.hw, I } : { a: I.z, h: I.X.hw, I }).sort((p, q) => p.a - q.a);
  // where is road (between the curbs)? depth > 0 = that far past a curb face
  function curbDepth(x, z) {
    let best = 1e9;
    for (const S of ST) {
      const [a, off] = loc(S, x, z);
      const d = Math.max(Math.abs(off) - S.hw, S.a0 - a, a - S.a1);
      if (d < best) best = d;
    }
    return best;
  }
  const onRoad = (x, z) => curbDepth(x, z) <= 0;

  // ---------- merged geometry builder (one mesh per material keeps phones happy) ----------
  const BUF = new Map();
  const buf = (k) => { if (!BUF.has(k)) BUF.set(k, { p: [], n: [], c: [], uv: [] }); return BUF.get(k); };
  const _v = new THREE.Vector3(), _n3 = new THREE.Matrix3(), _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ');
  function pushGeo(k, geo, m4, col) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const pa = g.attributes.position, na = g.attributes.normal, ua = g.attributes.uv, b = buf(k);
    _n3.getNormalMatrix(m4);
    for (let i = 0; i < pa.count; i++) {
      _v.fromBufferAttribute(pa, i).applyMatrix4(m4); b.p.push(_v.x, _v.y, _v.z);
      _v.fromBufferAttribute(na, i).applyMatrix3(_n3).normalize(); b.n.push(_v.x, _v.y, _v.z);
      if (col) b.c.push(col.r, col.g, col.b);
      if (ua) b.uv.push(ua.getX(i), ua.getY(i));
    }
    if (g !== geo) g.dispose(); geo.dispose();
  }
  const mat4 = (x, y, z, ry = 0, rx = 0, sx = 1, sy = 1, sz = 1) => { _e.set(rx, ry, 0, 'YXZ'); _q.setFromEuler(_e); return _m4.compose(new THREE.Vector3(x, y, z), _q, new THREE.Vector3(sx, sy, sz)); };
  const COL = (hex) => new THREE.Color(hex);
  function boxB(k, w, h, d, x, y, z, ry = 0, col = null) { pushGeo(k, new THREE.BoxGeometry(w, h, d), mat4(x, y, z, ry), col); }
  function quad(k, p0, p1, p2, p3, col = null) {      // points [x, y, z]
    const b = buf(k);
    const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2], vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l; ny /= l; nz /= l;
    for (const q of [p0, p1, p2, p0, p2, p3]) { b.p.push(q[0], q[1], q[2]); b.n.push(nx, ny, nz); if (col) b.c.push(col.r, col.g, col.b); }
  }
  // a flat strip along street S from along aLo..aHi, across oLo..oHi, following the ground height (+ yOff)
  function strip(k, S, aLo, aHi, oLo, oHi, yOff, step = 0) {
    if (aHi <= aLo) return;
    const hilly = S.id === 'hill' || (S.axis === 'x' && false);
    const st = step || (hilly ? 2.5 : 40);
    const n = Math.max(1, Math.ceil((aHi - aLo) / st));
    for (let i = 0; i < n; i++) {
      const a = aLo + (aHi - aLo) * i / n, b = aLo + (aHi - aLo) * (i + 1) / n;
      const P3 = (al, o) => { const [x, z] = pos(S, al, o); return [x, paraY(x, z) + yOff, z]; };
      quad(k, P3(a, oLo), P3(b, oLo), P3(b, oHi), P3(a, oHi));
    }
  }
  function wall(k, S, aLo, aHi, off, y0, y1) {          // vertical face along the street at 'off' (curb faces)
    if (aHi <= aLo) return;
    const st = S.id === 'hill' ? 2.5 : 40, n = Math.max(1, Math.ceil((aHi - aLo) / st));
    for (let i = 0; i < n; i++) {
      const a = aLo + (aHi - aLo) * i / n, b = aLo + (aHi - aLo) * (i + 1) / n;
      const [xa, za] = pos(S, a, off), [xb, zb] = pos(S, b, off), ya = paraY(xa, za), yb = paraY(xb, zb);
      quad(k, [xa, ya + y0, za], [xb, yb + y0, zb], [xb, yb + y1, zb], [xa, ya + y1, za]);
    }
  }
  function flush(parent, mats) {           // every buffer -> one mesh
    for (const [k, b] of BUF) {
      if (!b.p.length) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3));
      if (b.c.length) g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3));
      if (b.uv.length) g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
      g.computeBoundingSphere();
      const m = new THREE.Mesh(g, mats[k] || mats.deco); m.name = 'para-' + k; parent.add(m);
    }
    BUF.clear();
  }

  // ---------- materials and sign textures ----------
  const MATS = {
    grass: M(0x5f8f45), road: M(0x3d3f44), walk: M(0xb9b7ae), curb: M(0xd6d3c8), white: M(0xf2f2f2), yellow: M(0xf2c230), apron: M(0xa6a39b),
    deco: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide }),
    lamp: new THREE.MeshBasicMaterial({ color: 0x9a9a90 }),
  };
  function canvasTex(w, h, draw) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  const signMat = (t, extra = {}) => new THREE.MeshBasicMaterial(Object.assign({ map: t, side: THREE.DoubleSide }, extra));
  function noParkIcon(g, cx, cy, r) {
    g.lineWidth = r * 0.16; g.strokeStyle = '#d0201c'; g.fillStyle = '#111';
    g.font = 'bold ' + Math.round(r * 1.25) + 'px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', cx, cy + r * 0.06);
    g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(cx - r * 0.7, cy - r * 0.7); g.lineTo(cx + r * 0.7, cy + r * 0.7); g.stroke();
  }
  function arrowH(g, cx, cy, len, dirx, col = '#111') {
    g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 10; g.beginPath(); g.moveTo(cx - dirx * len / 2, cy); g.lineTo(cx + dirx * len / 2, cy); g.stroke();
    g.beginPath(); g.moveTo(cx + dirx * (len / 2 + 14), cy); g.lineTo(cx + dirx * (len / 2 - 10), cy - 16); g.lineTo(cx + dirx * (len / 2 - 10), cy + 16); g.closePath(); g.fill();
  }
  const SIGNT = {
    p2hr: canvasTex(160, 240, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#0a7a35'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
      g.fillStyle = '#0a7a35'; g.beginPath(); g.arc(w / 2, 62, 44, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = 'bold 64px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', w / 2, 66);
      g.fillStyle = '#0a7a35'; g.font = 'bold 44px Arial'; g.fillText('2 HR', w / 2, 140); g.font = 'bold 20px Arial'; g.fillText('8 AM - 6 PM', w / 2, 180); g.fillText('MON - SAT', w / 2, 208); }),
    noparkL: canvasTex(160, 240, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d0201c'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); noParkIcon(g, w / 2, 80, 52); arrowH(g, w / 2, 190, 80, -1, '#d0201c'); }),
    noparkR: canvasTex(160, 240, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d0201c'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); noParkIcon(g, w / 2, 80, 52); arrowH(g, w / 2, 190, 80, 1, '#d0201c'); }),
    bus: canvasTex(160, 240, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#1452a8'; g.fillRect(6, 6, w - 12, 128);
      g.fillStyle = '#fff'; g.fillRect(36, 30, 88, 60); g.fillStyle = '#1452a8'; g.fillRect(44, 38, 72, 24); g.fillStyle = '#fff'; g.beginPath(); g.arc(52, 96, 10, 0, 7); g.arc(108, 96, 10, 0, 7); g.fill();
      g.font = 'bold 24px Arial'; g.textAlign = 'center'; g.fillText('BUS STOP', w / 2, 126); noParkIcon(g, w / 2, 186, 38); }),
    xwalk: canvasTex(200, 200, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
      g.fillStyle = '#111'; for (let i = 0; i < 5; i++) g.fillRect(24 + i * 34, 150, 20, 30);
      g.beginPath(); g.arc(100, 40, 14, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = '#111'; g.lineCap = 'round';
      g.beginPath(); g.moveTo(98, 58); g.lineTo(94, 100); g.lineTo(74, 138); g.moveTo(94, 100); g.lineTo(118, 136); g.moveTo(96, 68); g.lineTo(122, 92); g.moveTo(96, 68); g.lineTo(72, 86); g.stroke(); }),
    oneway: canvasTex(256, 96, (g, w, h) => { g.fillStyle = '#111'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(20, 36); g.lineTo(190, 36); g.lineTo(190, 16); g.lineTo(240, 48); g.lineTo(190, 80); g.lineTo(190, 60); g.lineTo(20, 60); g.closePath(); g.fill();
      g.fillStyle = '#111'; g.font = 'bold 22px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ONE WAY', 105, 49); }),
    hill: canvasTex(200, 200, (g, w) => { g.save(); g.translate(w / 2, w / 2); g.rotate(Math.PI / 4); g.fillStyle = '#f5c400'; g.fillRect(-66, -66, 132, 132); g.strokeStyle = '#111'; g.lineWidth = 6; g.strokeRect(-60, -60, 120, 120); g.restore();
      g.fillStyle = '#111'; g.beginPath(); g.moveTo(52, 128); g.lineTo(148, 72); g.lineTo(148, 128); g.closePath(); g.fill(); g.font = 'bold 26px Arial'; g.textAlign = 'center'; g.fillText('10%', 100, 158); }),
  };
  const nameTex = (t) => canvasTex(256, 56, (g, w, h) => { g.fillStyle = '#106b3a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 3; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#fff'; g.font = 'bold 32px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t.toUpperCase(), w / 2, h / 2 + 2); });
  for (const S of ST) SIGNT['name_' + S.id] = nameTex(S.name);
  for (const k in SIGNT) MATS['sign_' + k] = signMat(SIGNT[k]);
  // a sign: post (deco) + face (textured), the face looks along (nx, nz)
  const POST = COL(0x8a8f96);
  function signB(key, x, z, nx, nz, w = 0.6, h = 0.9, top = 2.6, post = true) {
    const y = paraY(x, z), ry = Math.atan2(nx, nz);
    if (post) boxB('deco', 0.08, top, 0.08, x - nx * 0.05, y + top / 2, z - nz * 0.05, 0, POST);
    pushGeo('sign_' + key, new THREE.PlaneGeometry(w, h), mat4(x, y + top - h / 2, z, ry));
  }

  // ---------- the static streets ----------
  const SIDE_W = { curb: 0.3, boul: 1.5, walk: 1.8 };         // curb top, grass boulevard, sidewalk
  const WALK_IN = SIDE_W.curb + SIDE_W.boul, WALK_OUT = WALK_IN + SIDE_W.walk;
  function buildStatic() {
    const g = new THREE.Group(); root.add(g);
    // ground: a flat field and a finer patch over the hill
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(1300, 1100), MATS.grass);
    fl.rotation.x = -Math.PI / 2; fl.position.set(O.x + 80, -0.07, O.z - 60); g.add(fl);
    {
      const gx0 = O.x - 60, gx1 = O.x + 60, gz0 = O.z + HILL.zc - HILL.half - 2, gz1 = O.z + HILL.zc + HILL.half + 2, st = 2.5;
      const nx = Math.round((gx1 - gx0) / st), nz = Math.round((gz1 - gz0) / st);
      const geo = new THREE.PlaneGeometry(gx1 - gx0, gz1 - gz0, nx, nz); geo.rotateX(-Math.PI / 2);
      const pa = geo.attributes.position;
      for (let i = 0; i < pa.count; i++) { const x = pa.getX(i) + (gx0 + gx1) / 2, z = pa.getZ(i) + (gz0 + gz1) / 2; pa.setXYZ(i, x, paraY(x, z) - 0.04, z); }
      geo.computeVertexNormals();
      g.add(new THREE.Mesh(geo, MATS.grass));
    }
    for (const S of ST) {
      strip('road', S, S.a0, S.a1, -S.hw, S.hw, 0);
      const boxes = boxesOn(S);
      // curb segments: between the cross streets' sidewalks
      const segs = []; let a = S.a0;
      for (const b of boxes) { segs.push([a, b.a - b.h]); a = b.a + b.h; }
      segs.push([a, S.a1]);
      for (const [s0, s1] of segs) for (const sd of [-1, 1]) {
        const o = (v) => sd * v;
        const lo = (u, v) => [Math.min(o(u), o(v)), Math.max(o(u), o(v))];
        strip('curb', S, s0, s1, ...lo(S.hw, S.hw + SIDE_W.curb), 0.15);
        wall('curb', S, s0, s1, sd * S.hw, 0, 0.15);
        strip('grass', S, s0, s1, ...lo(S.hw + SIDE_W.curb, S.hw + WALK_IN), 0.12);
        strip('walk', S, s0, s1, ...lo(S.hw + WALK_IN, S.hw + WALK_OUT), 0.13);
        wall('walk', S, s0, s1, sd * (S.hw + WALK_OUT), -0.08, 0.13);
      }
      // centre line (two-way: dashed yellow), lane line (one-way: dashed white), parking lane lines (white)
      const skip = (al) => boxes.some(b => Math.abs(al - b.a) < b.h + 5);
      for (let al = S.a0 + 2; al < S.a1 - 4; al += 6) {
        if (skip(al) || skip(al + 3)) continue;
        strip(S.oneway ? 'white' : 'yellow', S, al, al + 3, -0.07, 0.07, 0.015, 3);
      }
      for (const [s0, s1] of segs) for (const sd of [-1, 1]) {
        const o0 = sd * (S.hw - PLW), lo = Math.min(o0, o0 + sd * 0.1), hi = Math.max(o0, o0 + sd * 0.1);
        strip('white', S, s0 + 4, s1 - 4, lo, hi, 0.014);
      }
      // crosswalks (zebra) on each leg next to the intersections
      for (const b of boxes) for (const sg of [-1, 1]) {
        const a0 = b.a + sg * (b.h + 0.5), a1 = b.a + sg * (b.h + 3.5);
        for (let o = -S.hw + 0.4; o < S.hw - 0.4; o += 1.0) strip('white', S, Math.min(a0, a1), Math.max(a0, a1), o, o + 0.5, 0.016, 3);
      }
    }
    // corner pads (sidewalk squares where two sidewalks meet)
    for (const I of XS) for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const x0 = I.x + sx * I.Z.hw, x1 = I.x + sx * (I.Z.hw + WALK_OUT), z0 = I.z + sz * I.X.hw, z1 = I.z + sz * (I.X.hw + WALK_OUT);
      const y = 0.13;
      quad('walk', [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);
    }
    // buildings, front-yard trees, street lamps
    const shopCols = [0xb5651d, 0x8d4b3a, 0xc9b28f, 0x7f8c8d, 0xa3483a, 0xd7c49e, 0x6d7f99], houseCols = [0xd9c9a3, 0xa9c2d6, 0xe3e1da, 0xc98f6e, 0x9fb99a, 0xd6b2b2, 0xb8b0d9, 0xefe0b0];
    const roofC = COL(0x5a3f36), flatRoof = COL(0x4a4d52), winC = COL(0x2a3644), trunkC = COL(0x6b4a2e), leafC = [COL(0x3f7a35), COL(0x4c8a3c), COL(0x356b2e)];
    for (const S of ST) {
      const boxes = boxesOn(S);
      const nearBox = (al, m) => boxes.some(b => Math.abs(al - b.a) < b.h + m);
      const lim0 = S.lo + (S.axis === 'x' ? -150 : -280), lim1 = S.lo + (S.axis === 'x' ? 300 : 140);
      for (const sd of [-1, 1]) {
        let al = lim0 + rnd(0, 6);
        while (al < lim1) {
          const fw = S.shops ? rnd(10, 16) : rnd(9, 13);
          if (nearBox(al, 26) || nearBox(al + fw, 26)) { al += 4; continue; }
          const set = S.shops ? 0.6 : rnd(4, 7), depth = S.shops ? rnd(10, 14) : rnd(8, 10), ht = S.shops ? rnd(5.5, 9) : rnd(3.2, 5.6);
          const oc = sd * (S.hw + WALK_OUT + set + depth / 2), ac = al + fw / 2;
          const [x, z] = pos(S, ac, oc);
          const ys = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => { const [xx, zz] = pos(S, ac + u * fw / 2, oc + v * depth / 2); return paraY(xx, zz); });
          const yb = Math.min(...ys) - 0.4, yt = Math.max(...ys) + ht;
          const ry = S.axis === 'x' ? 0 : Math.PI / 2;
          const w = S.axis === 'x' ? fw : depth, d = S.axis === 'x' ? depth : fw;
          const col = COL(pick(S.shops ? shopCols : houseCols));
          boxB('deco', w, yt - yb, d, x, (yt + yb) / 2, z, 0, col);
          if (S.shops) {
            boxB('deco', w + 0.3, 0.3, d + 0.3, x, yt + 0.15, z, 0, flatRoof);
            const [wx, wz] = pos(S, ac, sd * (S.hw + WALK_OUT + set - 0.02));       // shop window band
            boxB('deco', S.axis === 'x' ? fw * 0.8 : 0.06, 1.6, S.axis === 'x' ? 0.06 : fw * 0.8, wx, ys[0] + 1.6, wz, 0, winC);
          } else {
            const roof = new THREE.CylinderGeometry(0.01, 1, 1, 4, 1); roof.rotateY(Math.PI / 4);
            pushGeo('deco', roof, mat4(x, yt + 1.1, z, ry, 0, fw * 0.75, 2.2, depth * 0.75), roofC);
            const [wx, wz] = pos(S, ac, sd * (S.hw + WALK_OUT + set - 0.02));
            boxB('deco', S.axis === 'x' ? 1.2 : 0.06, 1.0, S.axis === 'x' ? 0.06 : 1.2, wx + (S.axis === 'x' ? -fw * 0.25 : 0), ys[0] + 1.6, wz + (S.axis === 'x' ? 0 : -fw * 0.25), 0, winC);
            // a tree in the front yard
            const [tx, tz] = pos(S, al + fw + 1.2, sd * (S.hw + WALK_OUT + 2.5)), ty = paraY(tx, tz);
            boxB('deco', 0.3, 2.4, 0.3, tx, ty + 1.2, tz, 0, trunkC);
            pushGeo('deco', new THREE.IcosahedronGeometry(1.6, 0), mat4(tx, ty + 3.2, tz, rnd(0, 3)), pick(leafC));
          }
          void ry;
          al += fw + (S.shops ? rnd(0.5, 2) : rnd(3, 6));
        }
        // street lamps every 32 m (posts in deco, heads glow at night)
        for (let la = lim0 + 10; la < lim1; la += 32) {
          if (nearBox(la, 8)) continue;
          const [x, z] = pos(S, la, sd * (S.hw + 0.9)), y = paraY(x, z), [ix, iz] = pos(S, la, sd * (S.hw - 0.6));
          boxB('deco', 0.16, 6.5, 0.16, x, y + 3.25, z, 0, POST);
          boxB('deco', S.axis === 'x' ? 0.12 : 1.6, 0.12, S.axis === 'x' ? 1.6 : 0.12, (x + ix) / 2, y + 6.4, (z + iz) / 2, 0, POST);
          boxB('lamp', 0.5, 0.18, 0.5, ix, y + 6.3, iz);
        }
      }
    }
    // street name signs at the corners, ONE WAY signs on Elm, the hill sign
    for (const I of XS) {
      const x = I.x + I.Z.hw + 1.0, z = I.z + I.X.hw + 1.0, y = paraY(x, z);
      boxB('deco', 0.1, 3.4, 0.1, x, y + 1.7, z, 0, POST);
      pushGeo('sign_name_' + I.X.id, new THREE.PlaneGeometry(1.4, 0.3), mat4(x + 0.75, y + 3.25, z, 0));
      pushGeo('sign_name_' + I.Z.id, new THREE.PlaneGeometry(1.4, 0.3), mat4(x, y + 2.9, z + 0.75, Math.PI / 2));
      if (I.Z.oneway) { const sx = I.x + I.Z.hw + 0.8, sz = I.z - I.X.hw - 1.2; boxB('deco', 0.08, 2.6, 0.08, sx, 1.3, sz, 0, POST); pushGeo('sign_oneway', new THREE.PlaneGeometry(1.0, 0.38), mat4(sx, 2.4, sz, 0)); }
    }
    { const S = SB.hill, [x, z] = pos(S, LA(S, -14), S.hw + 0.8); signB('hill', x, z, 0, 1, 0.9, 0.9, 2.6); }
    flush(g, MATS);
    return g;
  }
  const staticG = buildStatic();
  void staticG;

  // ---------- parked cars: their shapes come from sim.js (P7f car detail), merged per street ----------
  const PTYPES = {
    small:  { style: 'hatchback', s: [0.93, 0.95, 0.92] },
    sedan:  { style: 'sedan', s: [1.0, 1.0, 1.07] },
    suv:    { style: 'hatchback', s: [1.1, 1.22, 1.22] },
    pickup: { style: 'pickup', s: [1.12, 1.12, 1.28] },
  };
  const BASE_L = { sedan: 4.52, hatchback: 4.12, pickup: 4.52 }, BASE_W = 1.78;
  for (const k in PTYPES) { const t = PTYPES[k]; t.L = BASE_L[t.style] * t.s[2]; t.W = BASE_W * t.s[0]; }
  const TYPE_BAG = ['small', 'sedan', 'sedan', 'sedan', 'suv', 'suv', 'pickup'];
  const CAR_COLS = [0xc0392b, 0x2e86de, 0xf1c40f, 0x27ae60, 0xecf0f1, 0x2c3e50, 0x8e44ad, 0x7f8c8d, 0xd35400, 0x1b1b1b, 0xbfc5cc, 0x7b2d26];
  let STY = null;
  function styles() {
    if (STY) return STY;
    STY = {};
    for (const st of ['sedan', 'hatchback', 'pickup']) {
      const g = api.carMesh(0xffffff, st);
      STY[st] = g.children.map(c => ({ p: c.geometry.attributes.position.array, n: c.geometry.attributes.normal.array }));
      scene.remove(g);
    }
    return STY;
  }
  const CARMATS = {
    body: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.25, side: THREE.DoubleSide }),
    dark: M(0x18191b, { roughness: 0.9 }), glass: M(0x1e2b38, { roughness: 0.12, metalness: 0.6 }),
    lamp: new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }),
  };
  const PART = [['body', null], ['dark', null], ['glass', null], null, ['lamp', 0xfff6d8], ['lamp', 0x7a0f0f], ['lamp', 0x5a3a08], ['lamp', 0x5a3a08]];   // index 3 = rims: left out
  function buildCarChunk(list, parent) {
    if (!list.length) return;
    const sty = styles(), cnt = { body: 0, dark: 0, glass: 0, lamp: 0 };
    for (const c of list) sty[PTYPES[c.type].style].forEach((pt, i) => { if (PART[i]) cnt[PART[i][0]] += pt.p.length / 3; });
    const out = {};
    for (const k in cnt) out[k] = { p: new Float32Array(cnt[k] * 3), n: new Float32Array(cnt[k] * 3), c: k === 'body' || k === 'lamp' ? new Float32Array(cnt[k] * 3) : null, o: 0 };
    const col = new THREE.Color();
    for (const c of list) {
      const T = PTYPES[c.type], m = mat4(c.x, c.y, c.z, c.h, c.pitch, T.s[0], T.s[1], T.s[2]).clone(), e = m.elements, nm = new THREE.Matrix3().getNormalMatrix(m).elements;
      sty[T.style].forEach((pt, i) => {
        if (!PART[i]) return;
        const [k, lc] = PART[i], O2 = out[k];
        col.setHex(lc === null ? c.col : lc);
        for (let j = 0; j < pt.p.length; j += 3) {
          const x = pt.p[j], y = pt.p[j + 1], z = pt.p[j + 2], o = O2.o * 3;
          O2.p[o] = e[0] * x + e[4] * y + e[8] * z + e[12]; O2.p[o + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; O2.p[o + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
          const a = pt.n[j], b = pt.n[j + 1], d = pt.n[j + 2];
          let nx = nm[0] * a + nm[3] * b + nm[6] * d, ny = nm[1] * a + nm[4] * b + nm[7] * d, nz = nm[2] * a + nm[5] * b + nm[8] * d; const l = Math.hypot(nx, ny, nz) || 1;
          O2.n[o] = nx / l; O2.n[o + 1] = ny / l; O2.n[o + 2] = nz / l;
          if (O2.c) { O2.c[o] = col.r; O2.c[o + 1] = col.g; O2.c[o + 2] = col.b; }
          O2.o++;
        }
      });
    }
    for (const k in out) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(out[k].p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(out[k].n, 3));
      if (out[k].c) g.setAttribute('color', new THREE.BufferAttribute(out[k].c, 3));
      g.computeBoundingSphere();
      parent.add(new THREE.Mesh(g, CARMATS[k]));
    }
  }

  // ---------- the rounds ----------
  const KINDS = {
    big:      { name: 'Right side, big space', street: 'main', dir: 1, side: 'R', size: 'big', decoys: ['short', 'hydrant', 'driveway', 'crosswalk'] },
    tight:    { name: 'Right side, tighter space', street: 'king', dir: -1, side: 'R', size: 'tight', decoys: ['short', 'bus', 'nopark'] },
    left:     { name: 'Left side, one-way street', street: 'elm', dir: -1, side: 'L', size: 'big', decoys: ['short', 'hydrant', 'nopark'] },
    uphill:   { name: 'Uphill, curb on the right', street: 'hill', dir: -1, side: 'R', size: 'big', sec: -20, decoys: ['short'], hill: 'up' },
    downhill: { name: 'Downhill, curb on the right', street: 'hill', dir: -1, side: 'R', size: 'big', sec: -88, decoys: ['short'], hill: 'down' },
  };
  KINDS.q1 = { name: 'Quiet street, marked space', street: 'main', dir: 1, side: 'R', size: 'l1', simple: 'box', decoys: [] };
  KINDS.q2 = { name: 'Quiet street, between two cars', street: 'main', dir: 1, side: 'R', size: 'l2', simple: 'cars', decoys: [] };
  const KIND_ORDER = ['big', 'tight', 'left', 'uphill', 'downhill'];
  // SCENE LEVELS: what is in the street (the helper difficulty Learner / Standard / Road test is separate)
  const LEVELS = {
    1: { name: 'Level 1 · marked space, quiet street', plan: () => ['q1', 'q1', 'q1'], traffic: 'none', peds: false, door: false, zones: false, other: 0.3, signs: false, pullOut: false },
    2: { name: 'Level 2 · between two cars, quiet street', plan: () => ['q2', 'q2', 'q2'], traffic: 'none', peds: false, door: false, zones: false, other: 0.5, signs: true, pullOut: false },
    3: { name: 'Level 3 · judge the gaps, light traffic', plan: () => ['big'].concat(shuffle(['left', 'tight'])), traffic: 'behind', peds: false, door: false, zones: false, decoys: ['short', 'short'], other: 0.7, signs: true, pullOut: false },
    4: { name: 'Level 4 · full street: traffic, zones, hills, pull out', plan: () => ['big'].concat(shuffle(['tight', 'left', 'uphill', 'downhill']).slice(0, 3)), traffic: 'full', peds: true, door: true, zones: true, other: 0.7, signs: true, pullOut: true },
  };
  const cfg = () => LEVELS[PA.only ? 4 : PA.plevel] || LEVELS[4];
  const ZONE_TXT = {
    hydrant: ['PARKED BY A FIRE HYDRANT', 'You may not park within ' + RU.hydrant + ' m of a fire hydrant: fire trucks need it.', 'FIRE HYDRANT · NO PARKING WITHIN ' + RU.hydrant + ' m'],
    driveway: ['BLOCKED A DRIVEWAY', 'Never park in front of a driveway (keep ' + RU.driveway + ' m clear each side): people must be able to get in and out.', 'DRIVEWAY · NO PARKING'],
    crosswalk: ['PARKED TOO CLOSE TO A CROSSWALK', 'No parking on a crosswalk or within ' + RU.crosswalk + ' m of it: drivers must be able to see people crossing.', 'CROSSWALK · NO PARKING WITHIN ' + RU.crosswalk + ' m'],
    corner: ['PARKED TOO CLOSE TO THE CORNER', 'Keep the first ' + RU.corner + ' m from an intersection clear (the crosswalk and the corner): other drivers must see.', 'CORNER · NO PARKING'],
    bus: ['PARKED IN A BUS STOP', 'A bus stop zone is only for buses. No parking anywhere between the bus stop signs.', 'BUS STOP · NO PARKING'],
    nopark: ['PARKED IN A NO-PARKING ZONE', 'The red signs mean no parking between them. Read the signs before you park.', 'NO PARKING ZONE'],
  };

  // state
  const PA = {
    active: false, level: 'learner', only: '', plan: [], ri: 0, R: null, CARS: [], ZONES: [], AIV: [], WALKERS: [], KINDS, ST, SB, RULES: RU, O,
    pbrake: false, topView: false, results: [], t0: 0,
  };
  try { const lv = localStorage.getItem('rrParaLevel'); if (['learner', 'standard', 'roadtest'].includes(lv)) PA.level = lv; } catch (e) { /* no storage */ }
  PA.plevel = 1;
  try { const pl = +localStorage.getItem('rrParaPLevel'); if (pl >= 1 && pl <= 4) PA.plevel = pl; } catch (e) { /* no storage */ }
  PA.setPLevel = (n) => { n = +n; if (n >= 1 && n <= 4) { PA.plevel = n; try { localStorage.setItem('rrParaPLevel', String(n)); } catch (e) { /* ok */ } } };
  PA.LEVELS = LEVELS; PA.CONES = [];
  { const q = +new URLSearchParams(location.search).get('plevel'); if (q >= 1 && q <= 4) PA.setPLevel(q); }   // ?plevel=1..4 (remembered)
  const playerL = () => api.carGeom.half * 2;

  function clearDyn() {
    for (const grp of [dyn, learnG]) {
      for (const o of grp.children.slice()) { grp.remove(o); o.traverse(q => { if (q.geometry) q.geometry.dispose(); }); }
    }
  }
  function addCar(S, side, aLo, type, list) {
    const T = PTYPES[type], face = faceOf(S, side), d = rnd(0.15, 0.32);
    const off = side * (S.hw - d - T.W / 2), ac = aLo + T.L / 2;
    const [x, z] = pos(S, ac, off), h = hOf(S, face), f = [Math.sin(h), Math.cos(h)];
    const y = paraY(x, z), pitch = -Math.atan((paraY(x + f[0] * 1.5, z + f[1] * 1.5) - paraY(x - f[0] * 1.5, z - f[1] * 1.5)) / 3);
    const c = { S, side, a0: aLo, a1: aLo + T.L, type, L: T.L, W: T.W, x, z, y, h, pitch, col: pick(CAR_COLS), face };
    list.push(c); return c;
  }
  // fill an interval of curb with cars (density = chance of a car instead of a gap)
  function fillCurb(S, side, lo, hi, density, list) {
    let a = lo + rnd(0.4, 1.2); const placed = [];
    while (true) {
      if (Math.random() > density) { a += rnd(6.5, 9); continue; }
      const type = pick(TYPE_BAG), L = PTYPES[type].L;
      if (a + L > hi) break;
      placed.push(addCar(S, side, a, type, list));
      a += L + rnd(0.7, 1.3);
      if (a > hi) break;
    }
    void placed;
  }
  function curbSegs(S) {          // [lo, hi] along each block face (between the intersections), clipped near the loop
    const boxes = boxesOn(S), segs = []; let a = S.a0;
    for (const b of boxes) { segs.push([a, b.a - b.h]); a = b.a + b.h; }
    segs.push([a, S.a1]);
    const l0 = S.lo + (S.axis === 'x' ? -60 : -210), l1 = S.lo + (S.axis === 'x' ? 220 : 60);
    return segs.map(([p, q]) => [Math.max(p, l0), Math.min(q, l1)]).filter(([p, q]) => q - p > 12);
  }
  function addZone(S, side, a0, a1, kind, extra = {}) { const z = Object.assign({ S, side, a0: Math.min(a0, a1), a1: Math.max(a0, a1), kind }, extra); PA.ZONES.push(z); return z; }

  // the visible things that go with a zone (built into dyn buffers)
  function zoneProps(z) {
    const S = z.S, sd = z.side, mid = (z.a0 + z.a1) / 2, nIn = acrossVec(S).map(v => -v * sd);    // nIn: from the curb toward the road
    if (z.kind === 'hydrant') {
      const [x, zz] = pos(S, mid, sd * (S.hw + 0.55)), y = paraY(x, zz) + 0.12;
      const red = COL(0xc8261e), cap = COL(0xf2c230);
      pushGeo('deco', new THREE.CylinderGeometry(0.16, 0.19, 0.7, 10), mat4(x, y + 0.35, zz), red);
      pushGeo('deco', new THREE.SphereGeometry(0.17, 10, 6), mat4(x, y + 0.72, zz), cap);
      pushGeo('deco', new THREE.CylinderGeometry(0.07, 0.07, 0.5, 8), mat4(x, y + 0.45, zz, 0, Math.PI / 2), red);
    } else if (z.kind === 'driveway') {
      const ap0 = mid - z.apron / 2, ap1 = mid + z.apron / 2;
      strip('apron', S, ap0, ap1, Math.min(sd * S.hw, sd * (S.hw + WALK_OUT + 4)), Math.max(sd * S.hw, sd * (S.hw + WALK_OUT + 4)), 0.155, 2);
    } else if (z.kind === 'bus') {
      const [x, zz] = pos(S, z.signA, sd * (S.hw + 0.7));
      signB('bus', x, zz, nIn[0], nIn[1], 0.55, 0.85, 2.7);
      const [bx, bz] = pos(S, mid, sd * (S.hw + WALK_OUT - 0.4)), by = paraY(bx, bz) + 0.13;
      boxB('deco', S.axis === 'x' ? 2.0 : 0.5, 0.45, S.axis === 'x' ? 0.5 : 2.0, bx, by + 0.45, bz, 0, COL(0x6b4a2e));
    } else if (z.kind === 'nopark') {
      const vr = viewerRight(S, sd);
      for (const [a, other] of [[z.a0, z.a1], [z.a1, z.a0]]) {
        const [x, zz] = pos(S, a, sd * (S.hw + 0.7)), along = dirVec(S, Math.sign(other - a));
        signB(dot(along, vr) > 0 ? 'noparkR' : 'noparkL', x, zz, nIn[0], nIn[1], 0.45, 0.68, 2.6);
      }
    } else if (z.kind === 'crosswalk' && z.main) {
      for (let o = -S.hw + 0.4; o < S.hw - 0.4; o += 1.0) strip('white', S, z.xa0, z.xa1, o, o + 0.5, 0.016, 3);
      for (const s2 of [-1, 1]) { const [x, zz] = pos(S, z.xa0 - 0.3, s2 * (S.hw + 0.7)), n2 = acrossVec(S).map(v => -v * s2); signB('xwalk', x, zz, n2[0], n2[1], 0.6, 0.6, 2.7); }
    }
  }
  function viewerRight(S, side) {            // someone in the road looking at a sign on this curb: their right, as a vector
    const look = acrossVec(S).map(v => v * side);       // looking toward the curb
    return [-look[1], look[0]];
  }

  // build the whole neighbourhood's parked cars and zones for a round
  function buildRound(kindKey) {
    clearDyn(); PA.CARS = []; PA.ZONES = [];
    const K = KINDS[kindKey], S = SB[K.street], dir = K.dir, rs = rSign(S, dir), side = K.side === 'R' ? rs : -rs;
    const L = playerL();
    const tgtLen = K.size === 'l1' ? RU.l1Factor * L : K.size === 'l2' ? RU.l2Factor * L : K.size === 'big' ? Math.max(7.2, L + RU.bigExtra) : L + RU.tightExtra;
    const C = cfg(); PA.CONES = [];
    // corner zones on every curb segment
    const segsBy = new Map();
    for (const S2 of ST) {
      const segs = curbSegs(S2), boxes = boxesOn(S2);
      segsBy.set(S2, segs);
      for (const sd of [-1, 1]) for (const b of boxes) for (const sg of [-1, 1]) {
        const e = b.a + sg * b.h;
        addZone(S2, sd, e, e + sg * RU.corner, 'corner');
      }
    }
    // ---- the round's curb, in driving order ----
    const segs = segsBy.get(S), seg = segs.reduce((best, sg) => {
      const want = K.sec !== undefined ? LA(S, K.sec) : null;
      if (want !== null) return want >= sg[0] && want <= sg[1] ? sg : best;
      const m = (sg[0] + sg[1]) / 2 - LA(S, S.axis === 'x' ? 80 : -75);
      return !best || Math.abs(m) < Math.abs((best[0] + best[1]) / 2 - LA(S, S.axis === 'x' ? 80 : -75)) ? sg : best;
    }, null);
    const uStart = RU.corner, aS = dir > 0 ? seg[0] : seg[1], uEnd = (seg[1] - seg[0]) - RU.corner;
    const A = (u) => aS + dir * u;                         // driving-order distance -> along
    const range = (u0, u1) => [Math.min(A(u0), A(u1)), Math.max(A(u0), A(u1))];
    const carAt = (u, type) => { const L2 = PTYPES[type].L, [lo] = range(u, u + L2); return addCar(S, side, lo, type, PA.CARS); };
    let decoys = shuffle((C.decoys && !K.simple ? C.decoys : K.decoys).slice()), plan;
    const secU = K.sec !== undefined ? (LA(S, K.sec) - aS) * dir : uStart;
    for (let tries = 0; tries < 6; tries++) {
      // dry run: how long is this sequence?
      plan = [];
      plan.push({ k: 'cars', n: K.hill ? 1 : 2 });
      for (const d of decoys) { plan.push({ k: d }); plan.push({ k: 'cars', n: K.hill ? 1 : 1 + (Math.random() < 0.5 ? 1 : 0) }); }
      plan.push({ k: 'target' }); plan.push({ k: 'cars', n: 1 });
      if (K.simple) plan = [{ k: 'gapfree', len: 26 }].concat(K.simple === 'cars' ? [{ k: 'cars', n: 1 }] : []).concat([{ k: 'target' }]).concat(K.simple === 'cars' ? [{ k: 'cars', n: 1 }] : []);   // the target step places the car ahead itself
      const need = plan.reduce((s, it) => s + (it.k === 'cars' ? it.n * 6.0 : it.k === 'target' ? tgtLen : it.k === 'bus' ? RU.busStop : it.k === 'crosswalk' ? 3 + 2 * RU.crosswalk + 1.5 : L + 3), 0);
      if (secU + need < uEnd - 4) break;
      decoys = decoys.slice(0, -1);
    }
    // fill before the section (hill rounds), then the sequence
    if (secU > uStart + 6) { const [lo, hi] = range(uStart, secU - 0.8); fillCurb(S, side, lo, hi, 1, PA.CARS); }
    let u = Math.max(uStart, secU) + rnd(0.3, 0.8), prevCar = null;
    const R = { kind: kindKey, K, S, dir, side, rs, decoys: [], tgt: null, start: null };
    const roundCars = [];
    for (const it of plan) {
      if (it.k === 'cars') {
        for (let i = 0; i < it.n; i++) { const type = pick(TYPE_BAG); if (prevCar) u += rnd(0.8, 1.3); prevCar = carAt(u, type); roundCars.push(prevCar); u += PTYPES[type].L; }
        continue;
      }
      if (it.k === 'gapfree') { u += it.len; continue; }
      if (it.k === 'target') {
        const len = tgtLen;
        const [lo, hi] = range(u, u + len);
        R.tgt = { S, side, a0: lo, a1: hi, len, uStart: u };
        u += len + (K.simple === 'box' ? 0.8 : 0); prevCar = null;      // Level 1: room for the cone between the box and the car ahead
        const type = pick(['sedan', 'suv', 'sedan', 'pickup']);
        const fc = carAt(u, type); roundCars.push(fc); R.tgt.front = fc; u += PTYPES[type].L; prevCar = fc;
        continue;
      }
      let len;
      if (it.k === 'short') { len = L + rnd(-0.5, 0.35); const [lo, hi] = range(u, u + len); R.decoys.push({ k: 'short', a0: lo, a1: hi }); }
      else if (it.k === 'hydrant') { len = L + rnd(2.2, 3.2); const [lo, hi] = range(u, u + len), m = (lo + hi) / 2; addZone(S, side, m - RU.hydrant - 0.2, m + RU.hydrant + 0.2, 'hydrant'); R.decoys.push({ k: 'hydrant', a0: lo, a1: hi }); }
      else if (it.k === 'driveway') { const apr = 4; len = apr + 2 * RU.driveway + rnd(1.0, 2.0); const [lo, hi] = range(u, u + len), m = (lo + hi) / 2; addZone(S, side, m - apr / 2 - RU.driveway, m + apr / 2 + RU.driveway, 'driveway', { apron: apr }); R.decoys.push({ k: 'driveway', a0: lo, a1: hi }); }
      else if (it.k === 'bus') { len = RU.busStop; const [lo, hi] = range(u, u + len); addZone(S, side, lo, hi, 'bus', { signA: A(u + len - 0.5) }); R.decoys.push({ k: 'bus', a0: lo, a1: hi }); }
      else if (it.k === 'nopark') { len = rnd(9, 12); const [lo, hi] = range(u, u + len); addZone(S, side, lo, hi, 'nopark'); R.decoys.push({ k: 'nopark', a0: lo, a1: hi }); }
      else if (it.k === 'crosswalk') {
        len = 3 + 2 * RU.crosswalk + rnd(1.0, 1.6); const [lo, hi] = range(u, u + len), m = (lo + hi) / 2;
        for (const sd of [-1, 1]) addZone(S, sd, m - 1.5 - RU.crosswalk, m + 1.5 + RU.crosswalk, 'crosswalk', { main: sd === side, xa0: m - 1.5, xa1: m + 1.5 });
        R.decoys.push({ k: 'crosswalk', a0: lo, a1: hi });
      }
      u += len; prevCar = null;
    }
    // rest of the round's curb
    if (K.simple === 'box') { u = uEnd; }
    if (uEnd - u > 5) { const [lo, hi] = range(u + 0.9, uEnd); fillCurb(S, side, lo, hi, 0.95, PA.CARS); }
    // ---- every other curb in the neighbourhood: cars, a hydrant or a driveway here and there ----
    for (const S2 of ST) for (const sd of [-1, 1]) {
      for (const [p, q] of segsBy.get(S2)) {
        if (S2 === S && sd === side && seg[0] === p && seg[1] === q) continue;
        const lo = p + RU.corner, hi = q - RU.corner;
        if (hi - lo < 8) continue;
        // pre-placed zones on this curb (crosswalk across the street, random hydrant / driveway)
        if (C.zones && hi - lo > 40 && Math.random() < 0.55) { const m = rnd(lo + 8, hi - 8); addZone(S2, sd, m - RU.hydrant - 0.2, m + RU.hydrant + 0.2, 'hydrant'); }
        if (C.zones && hi - lo > 40 && Math.random() < 0.4) { const m = rnd(lo + 8, hi - 8), apr = 4; if (!PA.ZONES.some(z => z.S === S2 && z.side === sd && z.kind !== 'corner' && z.a0 < m + 5 && z.a1 > m - 5)) addZone(S2, sd, m - apr / 2 - RU.driveway, m + apr / 2 + RU.driveway, 'driveway', { apron: apr }); }
        const blocks = PA.ZONES.filter(z => z.S === S2 && z.side === sd && z.kind !== 'corner' && z.a1 > lo && z.a0 < hi).sort((a, b) => a.a0 - b.a0);
        let c = lo;
        for (const z of blocks) { if (z.a0 - c > 5) fillCurb(S2, sd, c, z.a0 - 0.2, C.other, PA.CARS); c = Math.max(c, z.a1 + 0.2); }
        if (hi - c > 5) fillCurb(S2, sd, c, hi, C.other, PA.CARS);
      }
    }
    // ---- 2 HR signs on long legal stretches; zone props ----
    for (const z of PA.ZONES) if (z.kind !== 'corner') zoneProps(z);
    if (K.simple === 'box' && R.tgt) {          // Level 1: a painted box with a cone at each end
      const T = R.tgt, o0 = side * (S.hw - 0.05), o1 = side * (S.hw - 2.3), lo = Math.min(o0, o1), hi = Math.max(o0, o1);
      strip('white', S, T.a0, T.a1, lo, lo + 0.12, 0.02, 2); strip('white', S, T.a0, T.a1, hi - 0.12, hi, 0.02, 2);
      strip('white', S, T.a0, T.a0 + 0.12, lo, hi, 0.02, 2); strip('white', S, T.a1 - 0.12, T.a1, lo, hi, 0.02, 2);
      const orange = COL(0xff6a00), band = COL(0xffffff);
      for (const a of [T.a0 - 0.35, T.a1 + 0.35]) {
        const [x, z] = pos(S, a, side * (S.hw - 1.15)), y = paraY(x, z);
        pushGeo('deco', new THREE.ConeGeometry(0.18, 0.7, 12), mat4(x, y + 0.37, z), orange);
        pushGeo('deco', new THREE.CylinderGeometry(0.105, 0.125, 0.1, 12), mat4(x, y + 0.44, z), band);
        pushGeo('deco', new THREE.BoxGeometry(0.42, 0.04, 0.42), mat4(x, y + 0.02, z), COL(0x222222));
        PA.CONES.push({ x, z });
      }
    }
    for (const S2 of ST) for (const sd of [-1, 1]) for (const [p, q] of segsBy.get(S2)) {
      for (let a = p + RU.corner + 6; C.signs && a < q - RU.corner - 2; a += 34) {
        if (PA.ZONES.some(z => z.S === S2 && z.side === sd && a > z.a0 - 1 && a < z.a1 + 1)) continue;
        const [x, zz] = pos(S2, a, sd * (S2.hw + 0.7)), dv = dirVec(S2, -faceOf(S2, sd));
        signB('p2hr', x, zz, dv[0], dv[1], 0.4, 0.6, 2.5);
      }
    }
    flush(dyn, MATS);
    // parked cars: one merged chunk per street (frustum culling still works street by street)
    for (const S2 of ST) buildCarChunk(PA.CARS.filter(c => c.S === S2), dyn);
    // where you start: in the lane, 22 m before the first item
    const laneOff = S.oneway ? side * 1.6 : rs * 1.7;
    const a0 = K.simple && R.tgt ? (R.dir > 0 ? R.tgt.a0 : R.tgt.a1) - R.dir * 22 : A(Math.max(uStart, secU) - 22);
    R.start = { x: pos(S, a0, laneOff)[0], z: pos(S, a0, laneOff)[1], h: hOf(S, dir) };
    R.laneOff = laneOff; R.roundCars = roundCars;
    if (R.tgt) { const f = R.tgt.front; R.tgt.Af = dir > 0 ? f.a0 : f.a1; R.tgt.rear = PA.CARS.filter(c => c.S === S && c.side === side).reduce((b, c) => { const e = dir > 0 ? c.a1 : c.a0; const d2 = (R.tgt.Af - dir * R.tgt.len - e) * dir; return d2 >= -0.2 && (!b || d2 < b.d) ? { c, d: d2 } : b; }, null)?.c || null; }
    buildLearner(R);
    return R;
  }

  // ---------- Learner marks: green space, red zones with the rule, where to stop / straighten / steer back ----------
  const labelCache = new Map();
  function labelMat(text, col) {
    const key = text + col;
    if (!labelCache.has(key)) labelCache.set(key, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, map: canvasTex(512, 96, (g, w, h) => {
      g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, 0, w, h); g.fillStyle = col; g.font = 'bold 34px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 2); }) }));
    return labelCache.get(key);
  }
  const fillMat = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide });
  const LM = { green: fillMat(0x3dff6a, 0.32), red: fillMat(0xff3b30, 0.3), orange: fillMat(0xffa21a, 0.3), ghost: fillMat(0x9fc3ff, 0.28), line: fillMat(0xffe14d, 0.85), box: fillMat(0x3dff6a, 0.85) };
  function groundRect(S, a0, a1, o0, o1, m, yOff = 0.05) {     // a flat rectangle on the road (follows the hill)
    const n = Math.max(1, Math.ceil(Math.abs(a1 - a0) / 2)), pts = [];
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
      const P3 = (al, o) => { const [x, z] = pos(S, al, o); return [x, paraY(x, z) + yOff, z]; };
      for (const q of [P3(a, o0), P3(b, o0), P3(b, o1), P3(a, o0), P3(b, o1), P3(a, o1)]) pts.push(...q);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const mesh = new THREE.Mesh(g, m); learnG.add(mesh); return mesh;
  }
  function groundLabel(text, col, S, a, off, dir, w = 4.2) {
    const [x, z] = pos(S, a, off), dv = dirVec(S, dir);
    const g = new THREE.PlaneGeometry(w, w * 96 / 512); g.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(g, labelMat(text, col)); mesh.position.set(x, paraY(x, z) + 0.07, z); mesh.rotation.y = Math.atan2(-dv[0], -dv[1]);
    learnG.add(mesh); return mesh;
  }
  function buildLearner(R) {
    const S = R.S, sd = R.side, dir = R.dir, o = (d) => sd * (S.hw - d);    // d = metres out from the curb
    // zones on the round's curb
    for (const z of PA.ZONES) {
      if (z.S !== S || z.side !== sd || (R.K.simple && z.kind === 'corner')) continue;
      groundRect(S, z.a0, z.a1, o(0.1), o(2.2), LM.red);
      if (z.kind !== 'corner' || z.a1 - z.a0 > 5) groundLabel(ZONE_TXT[z.kind][2], '#ffb3ad', S, (z.a0 + z.a1) / 2, o(2.3), dir, 4.2);
    }
    for (const d of R.decoys) if (d.k === 'short') { groundRect(S, d.a0, d.a1, o(0.1), o(2.2), LM.orange); groundLabel('TOO SHORT · KEEP GOING', '#ffd08a', S, (d.a0 + d.a1) / 2, o(2.0), dir, 3.6); }
    const T = R.tgt; if (!T) return;
    groundRect(T.S, T.a0, T.a1, o(0.1), o(2.2), LM.green);
    groundLabel('YOUR SPACE', '#b8ffc8', S, (T.a0 + T.a1) / 2, o(1.6), dir, 2.8);
    // stop box: 1 m out from the car ahead, back bumpers lined up
    const g = api.carGeom, L = g.half * 2, W = g.hw * 2, Wf = T.front.W, Af = T.Af;
    const dStop = 0.25 + Wf + 1.0 + W / 2;
    const rect = (a0, a1, d0, d1) => { const t = 0.1; groundRect(S, a0, a1, o(d0), o(d0 + t), LM.box); groundRect(S, a0, a1, o(d1 - t), o(d1), LM.box); groundRect(S, a0, a0 + t, o(d0), o(d1), LM.box); groundRect(S, a1 - t, a1, o(d0), o(d1), LM.box); };
    { const p0 = Af, p1 = Af + dir * L; rect(Math.min(p0, p1), Math.max(p0, p1), dStop - W / 2, dStop + W / 2); }
    const lane = (w) => o(PLW + 0.15 + w / 2);          // a label that stays in the open lane (never under a parked car)
    groundLabel('1. STOP HERE: BACK BUMPERS LINED UP', '#b8ffc8', S, Af + dir * (L + 0.8), lane(3.8), dir, 3.8);
    // where you should be at 45 degrees: straighten the wheels there
    const rb = g.rb, R0 = g.wb / Math.tan(30 * Math.PI / 180);
    const uRear = L / 2 - rb - R0 * Math.sin(Math.PI / 4), dRear = dStop - R0 * (1 - Math.cos(Math.PI / 4));
    const uC = uRear + rb * Math.cos(Math.PI / 4), dC = dRear + rb * Math.sin(Math.PI / 4);
    {
      const [cx, cz] = pos(S, Af + dir * uC, o(dC)), h45 = hOf(S, dir) + (R.K.side === 'R' ? 1 : -1) * Math.PI / 4;
      const gg = new THREE.BoxGeometry(W, 1.2, L); const mesh = new THREE.Mesh(gg, LM.ghost);
      mesh.position.set(cx, paraY(cx, cz) + 0.7, cz); mesh.rotation.y = h45; learnG.add(mesh);
      groundLabel('2. AT ABOUT 45°: STRAIGHTEN', '#cfe2ff', S, Af + dir * (L / 2 - 0.4), lane(3.6), dir, 3.6);
    }
    // the line: when your FRONT bumper passes it, steer the other way
    groundRect(S, Af - 0.06, Af + 0.06, o(0.25 + Wf), o(dStop + W / 2 + 0.6), LM.line, 0.06);
    groundLabel('3. FRONT BUMPER PAST THE LINE: STEER ' + (R.K.side === 'R' ? 'LEFT' : 'RIGHT'), '#ffe98a', S, Af - dir * 0.9, lane(3.8), dir, 3.8);
  }

  // ---------- moving things: traffic, a cyclist, people walking, an opening door ----------
  let bikeGeo = null, walkerGeos = null;
  function mergedColGeo(parts) {        // [[geometry, matrix, colour]] -> one geometry with vertex colours
    for (const [geo, m, c] of parts) pushGeo('tmp', geo, m, c);
    const b = BUF.get('tmp'); BUF.delete('tmp');
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3));
    g.computeBoundingSphere(); return g;
  }
  function makeBikeGeo() {
    const dk = COL(0x222222), fr = COL(0x1e88e5), sk = COL(0xc99a77), sh = COL(0xf39c12), helm = COL(0xeeeeee), pants = COL(0x2c3e50);
    const P2 = [];
    for (const z of [-0.55, 0.55]) P2.push([new THREE.TorusGeometry(0.33, 0.04, 6, 14), mat4(0, 0.35, z, Math.PI / 2).clone(), dk]);
    P2.push([new THREE.BoxGeometry(0.05, 0.05, 1.0), mat4(0, 0.62, 0, 0, 0.25).clone(), fr]);
    P2.push([new THREE.BoxGeometry(0.05, 0.5, 0.05), mat4(0, 0.55, -0.2, 0, 0.3).clone(), fr]);
    P2.push([new THREE.BoxGeometry(0.5, 0.05, 0.05), mat4(0, 1.0, 0.5).clone(), dk]);
    P2.push([new THREE.BoxGeometry(0.3, 0.6, 0.25), mat4(0, 1.25, -0.05, 0, 0.45).clone(), sh]);
    P2.push([new THREE.BoxGeometry(0.26, 0.5, 0.2), mat4(0, 0.78, -0.2, 0, -0.3).clone(), pants]);
    P2.push([new THREE.SphereGeometry(0.13, 8, 6), mat4(0, 1.62, 0.12).clone(), sk]);
    P2.push([new THREE.SphereGeometry(0.15, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat4(0, 1.66, 0.12).clone(), helm]);
    return mergedColGeo(P2);
  }
  function makeWalkerGeos() {
    const shirts = [0xe74c3c, 0x3498db, 0x2ecc71, 0xf39c12, 0x9b59b6, 0x1abc9c, 0xffffff];
    return shirts.map(s => mergedColGeo([
      [new THREE.BoxGeometry(0.45, 0.8, 0.3), mat4(0, 1.15, 0).clone(), COL(s)],
      [new THREE.BoxGeometry(0.4, 0.75, 0.28), mat4(0, 0.38, 0).clone(), COL(0x2c3e50)],
      [new THREE.SphereGeometry(0.15, 8, 6), mat4(0, 1.72, 0).clone(), COL(0xc99a77)],
    ]));
  }
  function poseObj(o, x, z, h) {
    const f0 = Math.sin(h), f1 = Math.cos(h);
    o.rotation.order = 'YXZ'; o.position.set(x, paraY(x, z), z); o.rotation.y = h;
    o.rotation.x = -Math.atan((paraY(x + f0 * 1.5, z + f1 * 1.5) - paraY(x - f0 * 1.5, z - f1 * 1.5)) / 3);
  }
  function addVeh(kind, S, dir, a, off, v) {
    let mesh, len, hw, vmax;
    if (kind === 'bike') { if (!bikeGeo) bikeGeo = makeBikeGeo(); mesh = new THREE.Mesh(bikeGeo, MATS.deco); scene.add(mesh); len = 1.8; hw = 0.35; vmax = rnd(4.8, 6); }
    else { const st = pick(['sedan', 'sedan', 'hatchback', 'pickup']); mesh = api.carMesh(pick(CAR_COLS), st); len = st === 'hatchback' ? 4.1 : 4.5; hw = 0.92; vmax = rnd(10, 12); }
    const c = { kind, S, dir, a, off, offT: off, base: off, v: v === undefined ? vmax : v, vmax, len, hw, mesh, wait: 0, blockT: 0, passing: null };
    PA.AIV.push(c); placeVeh(c); return c;
  }
  function placeVeh(c) {
    const [x, z] = pos(c.S, c.a, c.off); c.x = x; c.z = z;
    c.h = hOf(c.S, c.dir) + clamp((c.offT - c.off) * 0.12, -0.25, 0.25) * rSign(c.S, c.dir) * -1 * (c.v > 0.3 ? 1 : 0);
    poseObj(c.mesh, x, z, c.h);
  }
  function removeVeh(c) { scene.remove(c.mesh); }
  function clearTraffic() {
    PA.AIV.forEach(removeVeh); PA.AIV = [];
    PA.WALKERS.forEach(w => scene.remove(w.mesh)); PA.WALKERS = [];
    if (PA.door && PA.door.mesh) { scene.remove(PA.door.mesh); PA.door.mesh.geometry.dispose(); }
    PA.door = null;
  }
  function spawnWalkers(R) {
    if (!walkerGeos) walkerGeos = makeWalkerGeos();
    const S = R.S, mid = R.tgt ? (R.tgt.a0 + R.tgt.a1) / 2 : LA(S, 80);
    for (let i = 0; i < 6; i++) {
      const sd = i % 2 ? 1 : -1, a = mid + rnd(-55, 55), off = sd * (S.hw + WALK_IN + rnd(0.4, 1.4));
      const mesh = new THREE.Mesh(pick(walkerGeos), MATS.deco); scene.add(mesh);
      PA.WALKERS.push({ S, a, off, dir: Math.random() < 0.5 ? 1 : -1, v: rnd(1.0, 1.4), lo: mid - 70, hi: mid + 70, mesh, wait: rnd(0, 6) });
    }
  }
  function stepWalkers(dt) {
    for (const w of PA.WALKERS) {
      if (w.wait > 0) { w.wait -= dt; } else {
        w.a += w.dir * w.v * dt;
        if (w.a < w.lo || w.a > w.hi) { w.dir *= -1; w.a = clamp(w.a, w.lo, w.hi); if (Math.random() < 0.5) w.wait = rnd(2, 8); }
      }
      const [x, z] = pos(w.S, w.a, w.off); w.x = x; w.z = z;
      w.mesh.position.set(x, paraY(x, z) + 0.13, z); w.mesh.rotation.y = hOf(w.S, w.dir);
    }
  }
  // the door of a parked car (on the side toward the lane) opens for a few seconds
  function setupDoor(R) {
    PA.door = null;
    if (Math.random() > 0.5 || R.K.side !== 'R') return;
    const a0 = posAlong(R.S, R.start), tm = (R.tgt.a0 + R.tgt.a1) / 2;
    const cands = R.roundCars.filter(c => { const m = (c.a0 + c.a1) / 2; return c !== R.tgt.front && (m - a0) * R.dir > 25 && (m - tm) * R.dir < -2; });
    if (!cands.length) return;
    const car = pick(cands);
    const g = new THREE.BoxGeometry(0.08, 0.95, 1.05); g.translate(0, 0.75, -0.52);
    const mesh = new THREE.Mesh(g, M(car.col, { roughness: 0.45, metalness: 0.25 })); scene.add(mesh);
    const f = [Math.sin(car.h), Math.cos(car.h)], laneSide = -car.side;       // across sign toward the lane
    const av = acrossVec(car.S), out = [av[0] * laneSide, av[1] * laneSide];
    const hx = car.x + f[0] * 0.45 + out[0] * car.W / 2, hz = car.z + f[1] * 0.45 + out[1] * car.W / 2;
    PA.door = { car, mesh, hx, hz, f, out, open: 0, state: 'closed', t: 0, trigger: true };
    placeDoor();
  }
  const posAlong = (S, p) => loc(S, p.x, p.z)[0];
  function placeDoor() {
    const D = PA.door; if (!D) return;
    const ang = D.open * 1.05, sgn = Math.sign(D.f[0] * D.out[1] - D.f[1] * D.out[0]) || 1;
    D.mesh.position.set(D.hx, paraY(D.hx, D.hz), D.hz);
    D.mesh.rotation.y = D.car.h - sgn * ang;
    const back = [-D.f[0] * Math.cos(ang) + D.out[0] * Math.sin(ang), -D.f[1] * Math.cos(ang) + D.out[1] * Math.sin(ang)];
    D.ex = D.hx + back[0] * 1.05; D.ez = D.hz + back[1] * 1.05;
  }
  function stepDoor(dt) {
    const D = PA.door; if (!D) return;
    if (D.state === 'closed' && D.trigger && PA.R && P.v > 0.5) {
      const S = D.car.S, [pa] = loc(S, P.x, P.z), da = (((D.car.a0 + D.car.a1) / 2) - pa) * PA.R.dir;
      if (da > 8 && da < 26) { D.state = 'opening'; D.trigger = false; }
    }
    if (D.state === 'opening') { D.open = Math.min(1, D.open + dt / 0.9); if (D.open >= 1) { D.state = 'open'; D.t = rnd(4.5, 6.5); } }
    else if (D.state === 'open') { D.t -= dt; if (D.t <= 0) D.state = 'closing'; }
    else if (D.state === 'closing') { D.open = Math.max(0, D.open - dt / 0.9); if (D.open <= 0) D.state = 'closed'; }
    placeDoor();
  }
  // ---------- traffic logic ----------
  function playerSpan(S) {
    const cf = carFrame();
    let a0 = 1e9, a1 = -1e9, o0 = 1e9, o1 = -1e9;
    for (const [x, z] of cf.corners) { const [a, o] = loc(S, x, z); a0 = Math.min(a0, a); a1 = Math.max(a1, a); o0 = Math.min(o0, o); o1 = Math.max(o1, o); }
    return { a0, a1, o0, o1 };
  }
  function doorSpan(S) {
    const D = PA.door; if (!D || D.open < 0.15 || D.car.S !== S) return null;
    const [a0, o0] = loc(S, D.hx, D.hz), [a1, o1] = loc(S, D.ex, D.ez);
    return { a0: Math.min(a0, a1), a1: Math.max(a0, a1), o0: Math.min(o0, o1), o1: Math.max(o0, o1) };
  }
  function travelBounds(S) { const t = S.hw - PLW; return [-t, t]; }
  function canPassAround(c, sp) {
    const [lo, hi] = travelBounds(c.S), rs = rSign(c.S, c.dir);
    const left = sp.o0 - c.hw - 0.6, right = sp.o1 + c.hw + 0.6;
    const cands = [];
    if (left - c.hw >= lo - 0.3) cands.push(left);
    if (right + c.hw <= hi + 0.3) cands.push(right);
    if (!cands.length) return null;
    cands.sort((p, q) => Math.abs(p) - Math.abs(q));
    const o = cands[0];
    // into the other direction's lane on a two-way street: nothing may be coming
    if (!c.S.oneway && o * rs < 0.3) {
      const coming = PA.AIV.some(v => v !== c && v.S === c.S && v.dir !== c.dir && (v.a - c.a) * c.dir > -6 && (v.a - c.a) * c.dir < 120);
      if (coming) return null;
    }
    return o;
  }
  function stepTraffic(dt) {
    const keep = [];
    for (const c of PA.AIV) {
      const S = c.S, fd = c.dir, front = c.a + fd * c.len / 2;
      const band = (o0, o1) => o1 > c.off - c.hw - 0.3 && o0 < c.off + c.hw + 0.3;
      let gap = 1e9, who = null, whoSpan = null;
      for (const o of PA.AIV) {
        if (o === c || o.S !== S) continue;
        const d = (o.a - c.a) * fd; if (d <= 0 || d > 70) continue;
        if (!band(o.off - o.hw, o.off + o.hw)) continue;
        const g = d - (o.len + c.len) / 2;
        if (g < gap) { gap = g; who = o; whoSpan = { a0: o.a - o.len / 2, a1: o.a + o.len / 2, o0: o.off - o.hw, o1: o.off + o.hw }; }
      }
      const ps = playerSpan(S);
      if (band(ps.o0, ps.o1)) { const near = fd > 0 ? ps.a0 : ps.a1, g = (near - front) * fd; if (g > -0.8 && g < gap) { gap = Math.max(0, g); who = 'P'; whoSpan = ps; } }
      const ds = doorSpan(S);
      if (ds && band(ds.o0, ds.o1)) { const near = fd > 0 ? ds.a0 : ds.a1, g = (near - front) * fd; if (g > -0.5 && g < gap) { gap = Math.max(0, g); who = 'door'; whoSpan = ds; } }
      let vT = c.vmax;
      if (gap < 45) vT = Math.min(vT, Math.max(0, (gap - 2.2) * 0.85));
      c.v = vT > c.v ? Math.min(vT, c.v + 2.2 * dt) : Math.max(vT, c.v - 7 * dt);
      if (gap < 0.5) c.v = 0;
      c.a += fd * c.v * dt;
      // stuck behind the student (stopped), an open door or a stopped bike: wait, then go around if there is room
      const still = who === 'P' ? Math.abs(P.v) < 0.25 : who === 'door' ? true : who && who.v < 0.3;
      if (who && still && gap < 14 && c.v < 0.6 && !c.passing) c.wait += dt; else if (!c.passing) c.wait = 0;
      if (!c.passing && c.wait > (c.kind === 'bike' ? 1.0 : who === 'door' ? 1.0 : 2.6)) { const o = canPassAround(c, whoSpan); if (o !== null) { c.offT = o; c.passing = { span: whoSpan, who }; } }
      if (c.passing) {
        const sp = c.passing.who === 'P' ? playerSpan(S) : c.passing.span, far = fd > 0 ? sp.a1 : sp.a0;
        if ((c.a - fd * c.len / 2 - far) * fd > 2.5) { c.offT = c.base; c.passing = null; c.wait = 0; }
      }
      const rate = c.v > 1 ? 1.5 : 0.6;
      if (Math.abs(c.offT - c.off) > 0.01) { c.off += clamp(c.offT - c.off, -rate * dt, rate * dt); if (c.passing && c.v < 1.5) c.v = Math.min(c.vmax, c.v + 1.2 * dt); }
      // a car waiting behind you: blocking traffic for too long is a mistake (once per car)
      if (who === 'P' && c.kind === 'car' && c.v < 1.0 && gap < 15 && !c.passing) {
        c.blockT += dt;
        if (c.blockT > 15 && !c.blockFired) { c.blockFired = true; mistake('BLOCKED TRAFFIC TOO LONG', "A car has been stuck behind you. Don't hold up traffic: let it pass first, or drive on and go around the block."); }
      }
      placeVeh(c);
      const [pa] = loc(S, P.x, P.z);
      if ((c.a - pa) * fd > 210 || c.a < S.a0 + 3 || c.a > S.a1 - 3) { removeVeh(c); continue; }
      keep.push(c);
    }
    PA.AIV = keep;
  }
  function spawnBehind(kind, v) {
    const R = PA.R; if (!R) return null;
    const S = R.S, [pa] = loc(S, P.x, P.z), a = clamp(pa - R.dir * (kind === 'bike' ? 70 : 150), S.a0 + 5, S.a1 - 5);
    const off = kind === 'bike' ? rSign(S, R.dir) * (S.hw - PLW - 0.75) : S.oneway ? rSign(S, R.dir) * 1.6 : rSign(S, R.dir) * 1.7;
    if (PA.AIV.some(o => o.S === S && o.dir === R.dir && Math.abs(o.a - a) < 14)) return null;
    return addVeh(kind, S, R.dir, a, off, v);
  }
  function spawnOncoming() {
    const R = PA.R; if (!R || R.S.oneway) return null;
    const S = R.S, [pa] = loc(S, P.x, P.z), a = clamp(pa + R.dir * 175, S.a0 + 5, S.a1 - 5), dir = -R.dir;
    if (PA.AIV.some(o => o.S === S && o.dir === dir && Math.abs(o.a - a) < 20)) return null;
    return addVeh('car', S, dir, a, rSign(S, dir) * 1.7);
  }

  // ---------- the student's car ----------
  function carFrame() {
    const g = api.carGeom, f = [Math.sin(P.h), Math.cos(P.h)], r = [-f[1], f[0]], hl = g.half, hw = g.hw;
    const at = (l, t) => [P.x + f[0] * l + r[0] * t, P.z + f[1] * l + r[1] * t];
    const ra = -g.rb, fa = -g.rb + g.wb;
    return { f, r, hl, hw, at, corners: [at(hl, hw), at(hl, -hw), at(-hl, -hw), at(-hl, hw)],
      tyres: [at(fa, hw - 0.05), at(fa, -(hw - 0.05)), at(ra, hw - 0.05), at(ra, -(hw - 0.05))] };   // front-right, front-left, rear-right, rear-left
  }
  function obbHit(A, B, m = 0) {        // two rectangles { c, u (unit, along), hu, hv }
    const pa = [-A.u[1], A.u[0]], pb = [-B.u[1], B.u[0]], d = [B.c[0] - A.c[0], B.c[1] - A.c[1]];
    for (const ax of [A.u, pa, B.u, pb]) {
      const ra = A.hu * Math.abs(dot(A.u, ax)) + A.hv * Math.abs(dot(pa, ax));
      const rb = B.hu * Math.abs(dot(B.u, ax)) + B.hv * Math.abs(dot(pb, ax));
      if (Math.abs(dot(d, ax)) > ra + rb + m) return false;
    }
    return true;
  }
  const myBox = (cf, grow = 0) => ({ c: [P.x, P.z], u: cf.f, hu: cf.hl + grow, hv: cf.hw + grow });
  const carBox = (c) => ({ c: [c.x, c.z], u: [Math.sin(c.h), Math.cos(c.h)], hu: c.L / 2, hv: c.W / 2 });
  const vehBox = (c) => ({ c: [c.x, c.z], u: [Math.sin(c.h), Math.cos(c.h)], hu: c.len / 2, hv: c.hw });
  function gradeAhead() {           // rise per metre in the direction the car points
    const f = [Math.sin(P.h), Math.cos(P.h)];
    return (paraY(P.x + f[0] * 1.5, P.z + f[1] * 1.5) - paraY(P.x - f[0] * 1.5, P.z - f[1] * 1.5)) / 3;
  }
  // which curb (street + side) is the car parked against? and how well?
  function evalPark() {
    const cf = carFrame();
    let best = null;
    for (const S of ST) {
      const [a, off] = loc(S, P.x, P.z);
      if (a < S.a0 || a > S.a1 || Math.abs(off) > S.hw + 0.3 || Math.abs(off) < S.hw - PLW - 1.2) continue;
      if (Math.abs(Math.abs(off) - S.hw) < (best ? Math.abs(Math.abs(best.off) - best.S.hw) : 1e9)) best = { S, a, off };
    }
    if (!best) return { found: false };
    const S = best.S, side = Math.sign(best.off), face = faceOf(S, side), av = acrossVec(S);
    let amin = 1e9, amax = -1e9;
    for (const [x, z] of cf.corners) { const [a] = loc(S, x, z); amin = Math.min(amin, a); amax = Math.max(amax, a); }
    const curbOnRight = dot(cf.r, [av[0] * side, av[1] * side]) > 0;
    const tyres = curbOnRight ? [cf.tyres[0], cf.tyres[2]] : [cf.tyres[1], cf.tyres[3]];
    const gaps = tyres.map(([x, z]) => S.hw - Math.abs(loc(S, x, z)[1]));
    const curb = Math.max(...gaps);
    const angFace = Math.abs(deg(wrapA(P.h - hOf(S, face)))), angBack = Math.abs(deg(wrapA(P.h - hOf(S, -face))));
    const wrongWay = !S.oneway && angBack < angFace;
    const ang = Math.min(angFace, angBack);
    const mine = PA.CARS.filter(c => c.S === S && c.side === side);
    let ahead = null, behind = null;
    for (const c of mine) { if (c.a0 >= amax - 0.05 && (!ahead || c.a0 < ahead.a0)) ahead = c; if (c.a1 <= amin + 0.05 && (!behind || c.a1 > behind.a1)) behind = c; }
    const gA = ahead ? ahead.a0 - amax : Infinity, gB = behind ? amin - behind.a1 : Infinity;
    let cen = isFinite(gA) && isFinite(gB) ? Math.abs(gA - gB) / 2 : 0;
    const T0 = PA.R && PA.R.tgt, inTarget = !!T0 && T0.S === S && T0.side === side && amin >= T0.a0 - 0.3 && amax <= T0.a1 + 0.3;
    if (inTarget) cen = Math.abs((amin + amax) / 2 - (T0.a0 + T0.a1) / 2);
    const zone = PA.ZONES.find(z => z.S === S && z.side === side && z.a0 < amax - 0.05 && z.a1 > amin + 0.05) || null;
    const gr = gradeAhead(), hill = Math.abs(gr) > RU.hillGrade ? (gr > 0 ? 'up' : 'down') : null;
    let wheelsOk = true, wheelsWant = '';
    if (hill) {
      const towardRight = curbOnRight ? (hill === 'down') : (hill === 'up');      // turn the wheels to the right?
      wheelsWant = (hill === 'down' ? 'TOWARD' : 'AWAY FROM') + ' the curb (' + (towardRight ? 'right' : 'left') + ')';
      wheelsOk = towardRight ? P.wheel >= RU.wheelMin : P.wheel <= -RU.wheelMin;
    }
    const R = PA.R, roundCurb = !!R && S === R.S && side === R.side;
    const inLane = curb <= PLW - 0.2 && ang < 30;
    return { found: true, S, side, curb, ang, cen, inTarget, gA, gB, zone, hill, wheelsOk, wheelsWant, wrongWay, roundCurb, inLane, amin, amax, gr, curbOnRight };
  }
  const isParkedGear = (hill) => {
    if (P.trans === 'manual') return hill ? ((P.gear === '1' || P.gear === 'R') && PA.pbrake) || P.gear === 'N' : P.gear === 'N' || (PA.pbrake && (P.gear === '1' || P.gear === 'R'));
    return P.gear === 'P';
  };

  // ---------- mistakes ----------
  function mistake(title, why) { const ok = api.mistake(title, why); return ok; }
  let SAFE = [], prevPose = null, prevDepth = 0, curbTouch = false, carTouchT = -9;
  function putBack() {
    let pose = null;
    for (let k = SAFE.length - 1; k >= 0; k--) if (SAFE[k].t <= api.now - 0.9) { pose = SAFE[k]; break; }
    if (!pose) pose = SAFE[0];
    if (pose) { SAFE = SAFE.filter(s => s.t <= pose.t); Object.assign(P, { x: pose.x, z: pose.z, h: pose.h }); }
    Object.assign(P, { v: 0, hold: 0, wasGas: false });
    PA.graceT = api.now + 1.0;
    // nothing moving may be left inside the car
    const cf = carFrame(), mb = myBox(cf, 0.6);
    PA.AIV = PA.AIV.filter(c => { if (obbHit(mb, vehBox(c))) { removeVeh(c); return false; } return true; });
  }

  // ---------- round flow ----------
  const PHASE_TXT = (R, k) => {
    const S = R.K.side === 'R' ? 'RIGHT' : 'LEFT', O2 = R.K.side === 'R' ? 'LEFT' : 'RIGHT';
    const hillTxt = R.K.hill === 'up' ? 'Uphill with a curb: turn the wheels AWAY from the curb (' + O2.toLowerCase() + '), set the parking brake (L), then shift into ' + (P.trans === 'manual' ? '1st gear' : 'P') + '.'
      : R.K.hill === 'down' ? 'Downhill with a curb: turn the wheels TOWARD the curb (' + S.toLowerCase() + '), set the parking brake (L), then shift into ' + (P.trans === 'manual' ? 'R' : 'P') + '.' : '';
    return [
      R.K.simple ? 'Signal ' + S + ' early and drive slowly toward the ' + (R.K.simple === 'box' ? 'white box with the cones' : 'space between the two parked cars') + ' on your ' + S.toLowerCase() + '.' :
      'Signal ' + S + ' early. Drive slowly along ' + R.S.name + ' and find a legal space on your ' + S.toLowerCase() + ' that is big enough. Pass spaces that are too short or where parking is not allowed.',
      'Check your mirror. Stop beside the car AHEAD of the space, about 1 m out, with your back bumper lined up with its back bumper.',
      'A car behind you? Let it go around first. Then shift into R, check your mirrors and shoulder check (' + (R.K.side === 'R' ? '→ twice' : '← twice') + ').',
      'Back up very slowly, steering sharply ' + S + ', until your car is at about 45° to the curb.',
      'Straighten the wheels and keep backing slowly until your front bumper is past the back of the car ahead.',
      'Steer sharply ' + O2 + ' and keep backing slowly. Watch the car behind: don\'t touch it.',
      'Straighten the wheels. Pull forward (or back) to centre the car in the space, within 30 cm of the curb.',
      hillTxt || (P.trans === 'manual' ? 'Shift into N (Neutral counts as Park for a manual on level ground).' : 'Shift into P (Park).'),
    ][k];
  };
  const SHORT_TXT = (R, k) => {          // short form of each step, for the 'Then:' / 'After that:' lines
    const S = R.K.side === 'R' ? 'right' : 'left', O2 = R.K.side === 'R' ? 'left' : 'right';
    return ['find a space on your ' + S, 'stop beside the car ahead, back bumpers lined up', 'shift into R, mirrors and shoulder check',
      'back up, steering sharply ' + S + ' to 45°', 'straighten the wheels, keep backing', 'steer sharply ' + O2 + ' into the space',
      'straighten up and centre the car', R.K.hill ? 'wheels ' + (R.K.hill === 'up' ? 'away from' : 'toward') + ' the curb, parking brake, Park' : (P.trans === 'manual' ? 'shift into N' : 'shift into P'),
      R.last && cfg().pullOut ? 'pull out into traffic' : 'round done'][k] || '';
  };
  // three-level GPS (Rory): now = big, next = 'Then: ...', then = 'After that: ...' (shared helper RR_GPS_SET when sim.js has it)
  function gpsSet(o) {
    if (typeof window.RR_GPS_SET === 'function') { window.RR_GPS_SET(o); return; }
    $('gpsText').textContent = o.now || '';
    if (o.arrow !== undefined) $('gpsArrow').textContent = o.arrow;
    if (o.dist !== undefined) $('gpsDist').textContent = o.dist;
    let n = $('gpsNext');
    if (!n) { const t = $('gpsText'); if (!t) return; n = document.createElement('div'); n.id = 'gpsNext'; t.insertAdjacentElement('afterend', n); }
    const nt = o.next ? 'Then: ' + o.next : '';
    if (n.textContent !== nt) n.textContent = nt;
    const th = $('gpsThen'), tt = o.then ? 'After that: ' + o.then : '';
    if (th && th.textContent !== tt) th.textContent = tt;
  }
  function where() {
    const R = PA.R; if (!R) return 'Parallel parking';
    return 'Parallel parking · round ' + (PA.ri + 1) + ' (' + R.S.name + (R.out ? ', pulling out)' : ', ' + R.K.name.toLowerCase() + ')');
  }
  function startRound(i) {
    clearTraffic();
    PA.ri = i;
    const R = buildRound(PA.plan[i]);
    PA.R = R;
    Object.assign(R, { t0: P.t, phase: 0, touches: 0, moves: 0, lastDir: 0, revSeen: false, sigT: -99, outSigT: -99, mL: -99, mR: -99, mRear: -99, shL: -99, shR: -99, back: -99,
      parkedPrev: false, pbT: -1, result: null, out: false, outPhase: 0, outStart: null, outMoved: false, outGapChecked: false, beHind: false, bikeAt: rnd(6, 18), oncT: rnd(4, 12), behindDone: false, stopT: 0 });
    Object.assign(P, { x: R.start.x, z: R.start.z, h: R.start.h, v: 0, wheel: 0, signal: 0, hold: 0, wasGas: false, lot: false, curb: false, belt: true, lookDeg: 0, look: 0 });
    P.gear = P.trans === 'manual' ? 'N' : 'D'; P.stalled = false;
    PA.pbrake = false; PA.wheelHold = 0;
    SAFE = [{ t: api.now, x: P.x, z: P.z, h: P.h }]; prevPose = { x: P.x, z: P.z, h: P.h }; prevDepth = 0; curbTouch = false;
    PA.door = null;
    if (cfg().door) setupDoor(R);
    if (cfg().peds) spawnWalkers(R);
    if (cfg().traffic === 'full' && Math.random() < 0.6) { const c = spawnOncoming(); if (c) c.a = loc(R.S, P.x, P.z)[0] + R.dir * rnd(60, 110); }
    learnG.visible = PA.level === 'learner';
    api.msg('Round ' + (i + 1) + ' of ' + PA.plan.length + ': ' + R.K.name + ' on ' + R.S.name, 3);
  }
  function choose(level, round) {
    if (['learner', 'standard', 'roadtest'].includes(level)) { PA.level = level; try { localStorage.setItem('rrParaLevel', level); } catch (e) { /* ok */ } }
    PA.only = KINDS[round] ? round : '';
  }
  let seeThroughBefore = null;
  function applyLevel() {
    const sel = $('hoodSel');
    if (PA.level === 'roadtest') { if (seeThroughBefore === null && sel) seeThroughBefore = +sel.value; if (api.setBodySeeThrough) api.setBodySeeThrough(0); }
    else if (seeThroughBefore !== null) { if (api.setBodySeeThrough) api.setBodySeeThrough(seeThroughBefore); seeThroughBefore = null; }
    if (PA.level !== 'learner') PA.topView = false;
    UI.top.hidden = PA.level !== 'learner';
    learnG.visible = PA.level === 'learner';
  }
  const LEVEL_NAME = { learner: 'Learner', standard: 'Standard', roadtest: 'Road test' };
  PA.reset = () => {          // from sim.js reset() when SCENARIO === 'parallel' (town traffic already cleared)
    PA.active = true; root.visible = true; card.hidden = true;
    PA.plan = PA.only ? [PA.only] : cfg().plan();
    PA.results = [];
    applyLevel();
    UI.show(true); if (PA.markLevel) PA.markLevel();
    startRound(0);
    $('goalText').innerHTML = 'PARALLEL PARKING ON THE STREET · ' + (PA.only ? 'Level 4' : cfg().name) + ' · ' + LEVEL_NAME[PA.level] + ' · ' + PA.plan.length + (PA.plan.length === 1 ? ' round' : ' rounds') +
      (cfg().traffic === 'none' ? '<br>A quiet street: no other cars moving, nobody walking. Just practise the parallel park, on the RIGHT side: ' + (PA.plevel === 1 ? 'stop beside the parked car, then back into the white box between the cones.' : 'back into the space between the two parked cars.') : '') +
      '<br>Find a legal space that fits on the RIGHT (on the one-way street: the LEFT), park within 30 cm of the curb, straight and centred, then Park. On a hill: turn the wheels the right way and set the PARKING BRAKE (L). The last round ends by pulling out into traffic.' +
      '<small>Pass spaces that are too short and places you may not park: fire hydrant (' + RU.hydrant + ' m), driveway, crosswalk (' + RU.crosswalk + ' m), bus stop, signed zones, near the corner (' + RU.corner + ' m). Signal, check your mirror and shoulder check before you back up; let traffic pass. Steps: <a href="https://apps.mpi.mb.ca/comms/drivershandbook/parallel-parking.html" target="_blank" rel="noopener">MPI Driver\'s Handbook</a>.' +
      (PA.level === 'learner' ? ' Learner: green = your space, red = no parking, guide marks on the road, TOP VIEW (T).' : PA.level === 'roadtest' ? ' Road test: no steps, no helpers.' : '') + '</small>';
  };
  PA.stop = () => {
    if (!PA.active && !root.visible) return;
    PA.active = false; root.visible = false; card.hidden = true; clearTraffic(); PA.R = null; PA.topView = false;
    if (seeThroughBefore !== null && api.setBodySeeThrough) { api.setBodySeeThrough(seeThroughBefore); seeThroughBefore = null; }
    UI.show(false);
    const gn = $('gpsNext'); if (gn) gn.textContent = '';
  };
  PA.choose = choose;
  PA.where = where;

  function scoreRound(e, R) {
    const items = [
      ['Distance from the curb', Math.max(0, Math.round(e.curb * 100)) + ' cm', e.curb <= RU.curbGood ? 2 : e.curb <= RU.curbMax ? 1 : 0],
      ['Straight', e.ang.toFixed(1) + '°', e.ang <= 3 ? 2 : e.ang <= RU.angleMax ? 1 : 0],
      ['Centred between the cars', e.cen.toFixed(1) + ' m off centre', e.cen <= 0.5 ? 2 : e.cen <= 1.0 ? 1 : 0],
      ['Direction changes', String(R.moves), R.moves <= 2 ? 2 : R.moves <= 4 ? 1 : 0],
      ['Touches (cars, curb)', String(R.touches), R.touches === 0 ? 2 : R.touches === 1 ? 1 : 0],
    ];
    if (R.K.hill) items.push(['Wheels and parking brake', 'OK', 2]);
    const pts = items.reduce((s, it) => s + it[2], 0), max = items.length * 2;
    return { items, pts, max, time: P.t - R.t0 };
  }
  function roundDone(e) {
    const R = PA.R;
    R.result = scoreRound(e, R);
    const last = PA.ri === PA.plan.length - 1, pull = last && cfg().pullOut;
    api.beep(660, 0, 0.15, 0.1, 'sine'); api.beep(880, 0.16, 0.25, 0.1, 'sine');
    const rows = R.result.items.map(([n, v, p]) => '<tr><td>' + n + '</td><td>' + v + '</td><td class="' + (p === 2 ? 'g' : p === 1 ? 'o' : 'b') + '">' + (p === 2 ? 'good' : p === 1 ? 'OK' : 'work on it') + '</td></tr>').join('');
    P.done = true;
    showCard('Parked! Round ' + (PA.ri + 1) + ' of ' + PA.plan.length, '<b>' + R.K.name + '</b> · ' + R.S.name + ' · ' + clock(R.result.time) + ' · score ' + R.result.pts + ' / ' + R.result.max +
      '<table class="ppT">' + rows + '</table>' + (pull ? '<p>Last part: <b>pull out</b> into traffic. Release the parking brake, signal ' + (R.K.side === 'R' ? 'LEFT' : 'RIGHT') + ', check your mirror and shoulder check, and wait for a gap of at least ' + RU.gapSecs + ' s.</p>' : ''),
      [[pull ? 'PULL OUT' : last ? 'SEE RESULTS' : 'NEXT ROUND', () => { P.done = false; if (pull) beginPullOut(); else if (last) finishDrive(); else { PA.results.push(R.result); startRound(PA.ri + 1); } }]]);
  }
  function beginPullOut() {
    const R = PA.R; R.out = true; R.outPhase = 0; R.outStart = { x: P.x, z: P.z, a: loc(R.S, P.x, P.z)[0] };
    R.outT = api.now; R.nextCarT = api.now + rnd(1, 3); R.gaps = shuffle([2.5, 6, 3, 8, 5, 10, 4.5, 7]);
    R.sigT = -99; R.mL = R.mR = R.mRear = R.shL = R.shR = -99;
  }
  function finishDrive() {
    const R = PA.R;
    PA.results.push(Object.assign({}, R.result || { items: [], pts: 0, max: 0, time: 0 }, { pull: R.pullScore }));
    P.done = true;
    const mis = api.MISTAKES || [];
    const totalPts = PA.results.reduce((s, r) => s + r.pts, 0), totalMax = PA.results.reduce((s, r) => s + r.max, 0);
    const rows = PA.results.map((r, i) => '<tr><td>' + (i + 1) + '. ' + KINDS[PA.plan[i]].name + '</td><td>' + r.pts + ' / ' + r.max + '</td><td>' + clock(r.time) + '</td></tr>').join('');
    const ml = mis.length ? '<ol class="ppM">' + mis.map(m => '<li><b>' + m.title + '</b> ' + m.why + '</li>').join('') + '</ol>' : '<p>No mistakes. Well done!</p>';
    const pull = R.pullScore ? '<p>Pulling out: ' + R.pullScore + '</p>' : '';
    api.beep(660, 0, 0.15, 0.1, 'sine'); api.beep(880, 0.16, 0.25, 0.1, 'sine'); api.beep(1100, 0.3, 0.3, 0.1, 'sine');
    showCard('Parallel parking: done!', LEVEL_NAME[PA.level] + ' · time ' + clock(P.t) + ' · parking score ' + totalPts + ' / ' + totalMax + ' · ' + mis.length + (mis.length === 1 ? ' mistake' : ' mistakes') + ' (−' + mis.length + ' points)' +
      '<table class="ppT"><tr><th>Round</th><th>Score</th><th>Time</th></tr>' + rows + '</table>' + pull + ml +
      '<p class="ppSm">Steps: <a href="https://apps.mpi.mb.ca/comms/drivershandbook/parallel-parking.html" target="_blank" rel="noopener">MPI Driver\'s Handbook: Parallel parking</a></p>',
      [['DRIVE AGAIN', () => api.start(PA.level, PA.only)], ['PRACTICE LOT DRILL', () => { if (window.startPracticeLot) window.startPracticeLot('park', 'd'); }, true]]);
  }

  // ---------- every sim step (only while active) ----------
  PA.graceT = 0;
  PA.step = (dt) => {
    if (P.failed || P.done) return;
    const R = PA.R; if (!R) return;
    const now = api.now, keys = api.keys;
    const footBrake = P.brake || keys.brake;
    // the wheel stays where you leave it while stopped (no self-centring at a standstill)
    const steering = P.keyL || P.keyR || P.dragging;
    if (Math.abs(P.v) < 0.05 && !steering && prevPose && prevPose.v !== undefined && Math.abs(prevPose.v) < 0.05) P.wheel = PA.wheelHold;
    // parking brake holds the car
    if (PA.pbrake) {
      if (Math.abs(P.v) > 0) P.v = Math.sign(P.v) * Math.max(0, Math.abs(P.v) - 7 * dt);
      if ((P.gas > 0.05 || keys.gas) && now - (PA.pbMsgT || -9) > 4) { PA.pbMsgT = now; api.msg('Release the parking brake first (L, or the P-BRAKE button)', 2.5); }
    }
    // hills: gravity rolls the car unless something holds it
    const gr = gradeAhead();
    const held = PA.pbrake || footBrake || (P.trans !== 'manual' && P.gear === 'P') || (P.trans === 'manual' && P.stalled && P.gear !== 'N');
    if (Math.abs(gr) > 0.01 && !held) {
      const acc = -9.81 * gr * 0.85;
      P.v += acc * dt;
      if (Math.abs(P.v) < 0.03 && Math.abs(acc) > 0.25) P.v = Math.sign(acc) * 0.03;
    }
    // ---- contacts ----
    const cf = carFrame();
    if (now >= PA.graceT) {
      // the curb: the tyres can't go through it. A gentle touch stops the car; a hard hit is a mistake
      const depth = Math.max(...cf.tyres.map(([x, z]) => curbDepth(x, z)));
      if (depth > 0.003) {
        const spd = prevPose ? Math.abs(prevPose.v || 0) : Math.abs(P.v);
        if (spd > 1.5 || depth > 0.3) {
          R.touches++;
          mistake(depth > 0.3 ? 'UP ON THE CURB' : 'HIT THE CURB', depth > 0.3 ? 'Your wheels went up on the curb. Go slowly when you are near it and steer earlier.' : 'You hit the curb hard. Back in very slowly: a light touch at most.');
          putBack(); return finishStep();
        }
        if (depth > prevDepth + 1e-4 && prevPose) { Object.assign(P, { x: prevPose.x, z: prevPose.z, h: prevPose.h }); P.v = 0; }
        if (!curbTouch) { curbTouch = true; if (!(spd < 0.45 && R.phase >= 6)) { R.touches++; api.msg('Your tyre touched the curb', 1.8); } }
      } else curbTouch = false;
      prevDepth = Math.max(0, Math.max(...carFrame().tyres.map(([x, z]) => curbDepth(x, z))));
      // parked cars
      const mb = myBox(carFrame());
      for (const k of PA.CONES) {
        const c2 = carFrame(), l = (k.x - P.x) * c2.f[0] + (k.z - P.z) * c2.f[1], t = (k.x - P.x) * c2.r[0] + (k.z - P.z) * c2.r[1];
        if (Math.abs(l) < c2.hl + 0.18 && Math.abs(t) < c2.hw + 0.18) { R.touches++; api.beep(220, 0, 0.12, 0.12, 'triangle'); mistake('HIT A CONE', 'The cones mark the ends of the space. Go slower and watch the corners of your car in the mirrors.'); putBack(); return finishStep(); }
      }
      for (const c of PA.CARS) {
        if (Math.abs(c.x - P.x) > 9 || Math.abs(c.z - P.z) > 9) continue;
        if (obbHit(mb, carBox(c))) {
          R.touches++; carTouchT = now;
          api.beep(220, 0, 0.12, 0.12, 'triangle');
          mistake('TOUCHED A PARKED CAR', 'Go slower and watch the corners of your car. Check your mirrors and look back often while you reverse.');
          putBack(); return finishStep();
        }
      }
      // moving traffic, the cyclist, an open door, people
      for (const c of PA.AIV) {
        if (Math.abs(c.x - P.x) > 9 || Math.abs(c.z - P.z) > 9) continue;
        if (obbHit(mb, vehBox(c))) {
          mistake(c.kind === 'bike' ? 'HIT A CYCLIST' : 'CRASH', c.kind === 'bike' ? 'Look for cyclists in your mirror and over your shoulder, and give them room.' : 'You hit another car. Check your mirrors and shoulder check, and wait for traffic to pass.');
          putBack(); return finishStep();
        }
      }
      const D = PA.door;
      if (D && D.open > 0.2) {
        for (let k = 0; k <= 4; k++) { const x = D.hx + (D.ex - D.hx) * k / 4, z = D.hz + (D.ez - D.hz) * k / 4, [l, t] = [(x - P.x) * cf.f[0] + (z - P.z) * cf.f[1], (x - P.x) * cf.r[0] + (z - P.z) * cf.r[1]];
          if (Math.abs(l) < cf.hl && Math.abs(t) < cf.hw) { mistake('HIT AN OPEN CAR DOOR', 'Watch parked cars for people getting out. Slow down and leave room for a door to open.'); putBack(); return finishStep(); } }
      }
      for (const w of PA.WALKERS) if (Math.abs(w.x - P.x) < 4 && Math.abs(w.z - P.z) < 4) {
        const l = (w.x - P.x) * cf.f[0] + (w.z - P.z) * cf.f[1], t = (w.x - P.x) * cf.r[0] + (w.z - P.z) * cf.r[1];
        if (Math.abs(l) < cf.hl + 0.25 && Math.abs(t) < cf.hw + 0.25) { mistake('YOU HIT A PERSON', 'Stay off the sidewalk and watch for people walking.'); putBack(); return finishStep(); }
      }
    }
    // ---- what the student is doing: signals, mirrors, shoulder checks ----
    const curbSig = R.K.side === 'R' ? 1 : -1;
    if (P.signal === curbSig) R.sigT = now;
    if (P.signal === -curbSig) R.outSigT = now;
    if (P.chkL) { R.mL = now; P.chkL = false; }
    if (P.chkR) { R.mR = now; P.chkR = false; }
    if (P.chkRear) { R.mRear = now; P.chkRear = false; }
    if (P.yaw > 1.45) R.shL = now;
    if (P.yaw < -1.45) R.shR = now;
    if (Math.abs(P.yaw) > 2.2) R.back = now;
    // ---- road rules here ----
    const kmh = Math.abs(P.v) * 3.6;
    if (Math.round(kmh) > RU.limit + 3) { PA.spT = (PA.spT || 0) + dt; if (PA.spT > 1.5) { PA.spT = 0; mistake('SPEEDING', 'The limit on these streets is ' + RU.limit + ' km/h. When you are looking for a parking space, go slowly.'); } } else PA.spT = 0;
    if (api.night && !P.lights && Math.abs(P.v) > 1) { PA.darkT = (PA.darkT || 0) + dt; if (PA.darkT > 4) { PA.darkT = 0; mistake('NO HEADLIGHTS', 'At night, turn your headlights on before you drive.'); } } else PA.darkT = 0;
    if (api.rain && P.wiper === 0 && Math.abs(P.v) > 2) { PA.wetT = (PA.wetT || 0) + dt; if (PA.wetT > 8) { PA.wetT = 0; mistake("COULDN'T SEE THE ROAD", 'Rain covered your windshield. Turn on your wipers when it rains.'); } } else PA.wetT = 0;
    {
      const Se = SB.elm, [ea, eo] = loc(Se, P.x, P.z);
      if (Math.abs(eo) < Se.hw && ea > Se.a0 && ea < Se.a1 && Math.cos(P.h) > 0.6 && P.v > 2) { PA.owT = (PA.owT || 0) + dt; if (PA.owT > 1.5) { PA.owT = 0; mistake('WRONG WAY ON A ONE-WAY STREET', 'Elm St is one way, northbound. Read the ONE WAY signs.'); } } else PA.owT = 0;
      const S = R.S, [, o] = loc(S, P.x, P.z), f = [Math.sin(P.h), Math.cos(P.h)], dv = dirVec(S, 1), fd = dot(f, dv);
      if (!S.oneway && Math.abs(o) < S.hw && Math.abs(fd) > 0.8 && P.v > 2 && o * rSign(S, Math.sign(fd)) < -0.6) { PA.wsT = (PA.wsT || 0) + dt; if (PA.wsT > 4) { PA.wsT = 0; mistake('WRONG SIDE OF THE ROAD', 'Keep right. Go around a stopped car or an open door only when the other lane is clear, then come back.'); } } else PA.wsT = 0;
    }
    // ---- the round ----
    if (R.out) stepPullOut(dt, cf); else stepRoundPark(dt, cf);
    // ---- traffic and people ----
    const [pa] = loc(R.S, P.x, P.z), uIn = R.tgt ? (pa - R.tgt.Af) * R.dir : 0;
    const TR = cfg().traffic;
    if (!R.out && TR !== 'none') {
      if (!R.behindDone && (uIn > -30 || P.t - R.t0 > 14)) { R.behindDone = true; if (Math.random() < 0.85) spawnBehind('car'); }
      if (TR === 'full' && P.t - R.t0 > R.bikeAt && R.bikeAt > 0) { R.bikeAt = -1; if (Math.random() < 0.55) spawnBehind('bike'); }
      if (TR === 'full') { R.oncT -= dt; if (R.oncT <= 0) { R.oncT = rnd(9, 22); spawnOncoming(); } }
    } else if (!R.out) {
    } else if (now >= R.nextCarT) {
      const c = spawnBehind('car', 11); R.nextCarT = now + (R.gaps.length ? R.gaps.shift() : rnd(4, 10)) + (c ? 0 : 1);
      if (!R.outBike && Math.random() < 0.3) { R.outBike = true; spawnBehind('bike'); }
      R.oncT -= 1; if (!R.S.oneway && Math.random() < 0.4) spawnOncoming();
    }
    stepTraffic(dt); stepWalkers(dt); stepDoor(dt);
    finishStep();
  };
  function finishStep() {
    // remember a safe spot to come back to
    const cf = carFrame(), mb = myBox(cf, 0.05);
    if (api.now - (PA.safeT || -9) > 0.35 && api.now >= PA.graceT) {
      const ok = cf.tyres.every(([x, z]) => curbDepth(x, z) <= 0) && !PA.CARS.some(c => Math.abs(c.x - P.x) < 9 && Math.abs(c.z - P.z) < 9 && obbHit(mb, carBox(c))) && !PA.AIV.some(c => obbHit(myBox(cf, 0.4), vehBox(c)));
      if (ok) { PA.safeT = api.now; SAFE.push({ t: api.now, x: P.x, z: P.z, h: P.h }); if (SAFE.length > 14) SAFE.shift(); }
    }
    prevPose = { x: P.x, z: P.z, h: P.h, v: P.v };
    PA.wheelHold = P.wheel;
  }
  function stepRoundPark(dt, cf) {
    const R = PA.R, now = api.now, T = R.tgt;
    // direction of travel and direction changes
    const d = Math.abs(P.v) > 0.15 ? Math.sign(P.v) : 0;
    if (d !== 0 && d !== R.lastDir) {
      if (d < 0) {
        if (!R.revSeen) { R.revSeen = true; R.moves = 1; } else R.moves++;
        // checks every time you start to back up
        if (!R.sigOnce) { R.sigOnce = true; if (now - R.sigT > 5 && P.signal !== (R.K.side === 'R' ? 1 : -1)) mistake('NO SIGNAL', 'Signal ' + (R.K.side === 'R' ? 'right' : 'left') + ' before you stop and back into a space, so drivers behind you know what you are doing.'); }
        if (now - Math.max(R.shL, R.shR, R.back) > 5 && Math.abs(P.yaw) < 1.45) mistake('NO SHOULDER CHECK BEFORE REVERSING', 'Before you back up, check your mirrors and look over your shoulder. Keep looking back while you reverse.');
        const [pa] = loc(R.S, P.x, P.z);
        const close = PA.AIV.find(c => c.S === R.S && c.dir === R.dir && (pa - c.a) * R.dir > 0 && (pa - c.a) * R.dir - (c.len + 2 * api.carGeom.half) / 2 < 9 && Math.abs(c.off - loc(R.S, P.x, P.z)[1]) < 2.4);
        if (close) mistake('REVERSED WITH A CAR BEHIND YOU', 'A car was right behind you. Let it go around first, then back up when the lane behind you is clear.');
      } else if (R.revSeen) R.moves++;
      R.lastDir = d;
    }
    // the steps on the dash
    if (T) {
      const g = api.carGeom, rearA = loc(R.S, P.x - cf.f[0] * g.half, P.z - cf.f[1] * g.half)[0], frontA = loc(R.S, P.x + cf.f[0] * g.half, P.z + cf.f[1] * g.half)[0];
      const uR = (rearA - T.Af) * R.dir, uF = (frontA - T.Af) * R.dir;
      const ang = Math.abs(deg(wrapA(P.h - hOf(R.S, R.dir))));
      let ph = R.phase;
      if (ph === 0 && uR > -14) ph = 1;
      if (ph <= 1 && Math.abs(P.v) < 0.05 && Math.abs(uR) < 2.0 && uF > 0) ph = 2;
      if (ph === 2 && P.v < -0.1) ph = 3;
      if (ph === 3 && ang >= 33) ph = 4;
      if (ph === 4 && uF < 0.2) ph = 5;
      if (ph === 5 && ang < 12) ph = 6;
      if (ph >= 1 && ph <= 2 && uR < -10 && !R.revSeen) ph = 0;
      const e0 = evalPark();
      if (ph === 6 && e0.found && e0.roundCurb && e0.curb <= RU.curbMax && e0.ang <= RU.angleMax && Math.abs(P.v) < 0.05) ph = 7;
      R.phase = ph;
    }
    // parked? (P, or for a manual N / in gear with the parking brake)
    const stopped = Math.abs(P.v) < 0.05;
    const e = evalPark();
    const parked = stopped && isParkedGear(e.found && e.hill);
    if (parked && !R.parkedPrev) {
      R.parkedPrev = true; R.parkedAt = now;
      if (!e.found || !e.inLane) api.msg('That is not a parking space. Park along the curb, in the parking lane.', 3);
      else if (e.zone) { const zt = ZONE_TXT[e.zone.kind]; mistake(zt[0], zt[1]); api.msg(zt[0] + ': find a legal space', 3); }
      else if (e.wrongWay) mistake('PARKED ON THE WRONG SIDE', 'On a two-way street, park on the right side, facing the same way as the traffic in that lane.');
      else if (!e.roundCurb) api.msg('This round: park on the ' + (R.K.side === 'R' ? 'RIGHT' : 'LEFT') + ' side of ' + R.S.name, 3);
      else if (e.curb > RU.curbMax) { mistake('PARKED TOO FAR FROM THE CURB', 'Park within ' + Math.round(RU.curbGood * 100) + ' cm of the curb (you were ' + Math.round(e.curb * 100) + ' cm). Pull out a little and try again.'); api.msg('Too far from the curb (' + Math.round(e.curb * 100) + ' cm). Get within ' + Math.round(RU.curbMax * 100) + ' cm.', 3); }
      else if (e.ang > RU.angleMax) api.msg('The car is crooked (' + Math.round(e.ang) + '°). Straighten it to within ' + RU.angleMax + '°.', 3);
      if (e.found && e.inLane && e.hill && !e.wheelsOk) mistake('WRONG WHEEL DIRECTION ON A HILL', 'Parked ' + (e.hill === 'up' ? 'uphill' : 'downhill') + ' with a curb: turn the wheels ' + e.wheelsWant + ' so the car rolls into the curb, not into traffic, if the brakes fail.');
      if (e.found && e.hill && P.trans === 'manual' && P.gear === 'N') api.msg('On a hill, leave a manual car in gear (1st uphill, R downhill) with the parking brake on.', 3.5);
    }
    if (!parked) R.parkedPrev = false;
    if (parked && e.found && e.hill && !PA.pbrake && now - R.parkedAt > 3 && !R.pbFired) { R.pbFired = true; mistake('FORGOT THE PARKING BRAKE', 'On a hill, always set the parking brake (L) as well as Park. It holds the car if the transmission slips.'); }
    if (!parked) R.pbFired = false;
    if (parked && R.K.simple && e.found && e.roundCurb && !e.inTarget && !R.boxMsg) { R.boxMsg = true; api.msg('Park in the marked space' + (R.K.simple === 'box' ? ' (the white box between the cones)' : ' between the two cars'), 3); }
    if (!parked) R.boxMsg = false;
    const success = parked && e.found && e.inLane && e.roundCurb && !e.zone && !e.wrongWay && e.curb <= RU.curbMax && e.ang <= RU.angleMax && (!R.K.simple || e.inTarget) &&
      (!e.hill || (e.wheelsOk && PA.pbrake && (P.trans !== 'manual' || P.gear === '1' || P.gear === 'R')));
    if (success) roundDone(e);
  }
  function stepPullOut(dt, cf) {
    const R = PA.R, now = api.now, S = R.S;
    const trafficSig = R.K.side === 'R' ? -1 : 1;          // pull out toward the lane
    const lookSide = trafficSig < 0 ? 'L' : 'R';
    const [pa, po] = loc(S, P.x, P.z);
    // starting to move out
    if (!R.outMoved && P.v > 0.25) {
      R.outMoved = true;
      const notes = [];
      if (P.signal !== trafficSig && now - R.outSigT > 3) { mistake('NO SIGNAL', 'Signal ' + (trafficSig < 0 ? 'left' : 'right') + ' before you pull out from the curb.'); notes.push('no signal'); }
      const sh = lookSide === 'L' ? R.shL : R.shR, mir = Math.max(lookSide === 'L' ? R.mL : R.mR, R.mRear);
      if (now - sh > 6 && !(lookSide === 'L' ? P.yaw > 1.45 : P.yaw < -1.45)) { mistake('NO SHOULDER CHECK', 'Before you pull out, check your mirror and look over your ' + (lookSide === 'L' ? 'left' : 'right') + ' shoulder for cars and cyclists in your blind spot.'); notes.push('no shoulder check'); }
      if (now - mir > 8) notes.push('mirror not checked');
      R.pullNotes = notes;
    }
    // entering the lane: was the gap big enough?
    let edge = -1e9;
    for (const [x, z] of cf.corners) { const [, o] = loc(S, x, z); edge = Math.max(edge, -R.side * o); }        // how far toward the lane the car reaches
    const laneLine = -(S.hw - PLW);
    if (!R.outGapChecked && R.outMoved && edge > laneLine + 0.3) {
      R.outGapChecked = true;
      const g = api.carGeom, rearA = pa - R.dir * g.half;
      let worst = null;
      for (const c of PA.AIV) {
        if (c.S !== S || c.dir !== R.dir || c.v < 0.5) continue;
        const dist = (rearA - (c.a + R.dir * c.len / 2)) * R.dir; if (dist < -2 || dist > 90) continue;
        const tta = Math.max(0, dist) / Math.max(c.v, 1);
        if (!worst || tta < worst.tta) worst = { c, tta };
      }
      R.pullGap = worst ? worst.tta : Infinity;
      if (worst && worst.tta < RU.gapSecs) {
        if (worst.c.kind === 'bike') mistake("DIDN'T CHECK FOR THE CYCLIST", 'A cyclist was coming. Check your mirror and blind spot for bikes too, and wait until they pass.');
        else mistake('PULLED OUT WITHOUT A SAFE GAP', 'A car was only ' + worst.tta.toFixed(1) + ' s away. Wait for a gap of at least ' + RU.gapSecs + ' s before you pull out.');
      }
    }
    // done: back in the lane, straight, well past the space
    const ang = Math.abs(deg(wrapA(P.h - hOf(S, R.dir))));
    if (R.outMoved && Math.abs(po - R.laneOff) < 1.1 && ang < 15 && (pa - R.outStart.a) * R.dir > 12) {
      const notes = (R.pullNotes || []).slice();
      if (R.pullGap !== undefined && isFinite(R.pullGap)) notes.push('gap ' + R.pullGap.toFixed(1) + ' s'); else notes.push('lane was clear');
      R.pullScore = notes.join(' · ');
      finishDrive();
    }
  }

  // ---------- parking brake, top view, menu, cards (UI) ----------
  const css = document.createElement('style');
  css.textContent = '#ppCard[hidden],#ppTop[hidden],.ppBtn[hidden]{display:none}#ppCard .card{border:3px solid #4dff66;max-height:calc(100vh - 24px);overflow-y:auto}#ppCard h2{color:#4dff66;margin:0 0 8px}' +
    '#ppCard a{color:#9cc9ff}#ppBtns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:8px}#ppBtns button{font-size:15px;padding:9px 14px}#ppBtns button.alt{background:#4b4f55}' +
    '.ppT{border-collapse:collapse;margin:8px auto;font-size:13px}.ppT td,.ppT th{padding:3px 8px;border-bottom:1px solid #333;text-align:left}.ppT td.g{color:#4dff66}.ppT td.o{color:#ffd25e}.ppT td.b{color:#ff8a80}' +
    '.ppM{text-align:left;font-size:12px;max-width:520px;margin:6px auto}.ppSm{font-size:12px;color:#ccc}' +
    '#ppTop{position:fixed;left:10px;top:86px;width:230px;height:172px;border:3px solid #3dff6a;border-radius:8px;z-index:3;pointer-events:none;box-shadow:0 2px 10px rgba(0,0,0,.5)}' +
    '#ppTop span{position:absolute;left:4px;top:2px;font:800 11px system-ui,Arial;color:#3dff6a;text-shadow:0 1px 2px #000}' +
    '#ppPB{color:#4a5568;font-size:10px;font-weight:800;white-space:nowrap;text-align:center;line-height:1.1}#ppPB.lit{color:#ff3b30;text-shadow:0 0 6px #ff3b30}' +
    '.ppBtn.on{background:#b3261e!important;color:#fff}#ppTopBtn.on{background:#2c8a3e!important}' +
    '#scen .ppLv button.on,#scen .ppPv button.on{outline:2px solid #4dff66}#scen .ppPv button{background:#2f6b45}' +
    '#gpsNext{order:2;width:100%;font-size:10px;line-height:1.15;color:#d6e4f5;font-weight:700}' +
    'body.ppOn #rrOv .visit,body.ppOn #rrOv .leg,body.ppOn #rrMapLeg,body.ppOn #rrMapCount{display:none}';   // routemap.js: town-only lines
  document.head.appendChild(css);
  const card = document.createElement('div'); card.className = 'over'; card.id = 'ppCard'; card.hidden = true;
  card.innerHTML = '<div class="card"><h2 id="ppTitle"></h2><div id="ppText"></div><div id="ppBtns"></div></div>';
  document.body.appendChild(card);
  function showCard(title, html, buttons) {
    $('ppTitle').textContent = title; $('ppText').innerHTML = html;
    const bx = $('ppBtns'); bx.innerHTML = '';
    for (const [label, fn, alt] of buttons) { const b = document.createElement('button'); b.textContent = label; if (alt) b.className = 'alt'; b.addEventListener('click', () => { card.hidden = true; fn(); b.blur(); }); bx.appendChild(b); }
    card.hidden = false;
  }
  const UI = {};
  {
    const lp = $('leftPad');
    const mk = (id, html, title) => { const b = document.createElement('button'); b.id = id; b.type = 'button'; b.className = 'ppBtn'; b.innerHTML = html; b.title = title; b.hidden = true; if (lp) lp.appendChild(b); return b; };
    UI.pb = mk('ppPBBtn', 'P-BRAKE <kbd>L</kbd>', 'Parking brake on / off (L). Set it whenever you park on a hill.');
    UI.top = mk('ppTopBtn', 'TOP VIEW <kbd>T</kbd>', 'Learner helper: a camera looking down on your car (T)');
    UI.pb.addEventListener('pointerdown', (e) => { e.preventDefault(); togglePB(); });
    UI.top.addEventListener('pointerdown', (e) => { e.preventDefault(); toggleTop(); });
    UI.frame = document.createElement('div'); UI.frame.id = 'ppTop'; UI.frame.hidden = true; UI.frame.innerHTML = '<span>TOP VIEW</span>'; document.body.appendChild(UI.frame);
    UI.lamp = document.createElement('div'); UI.lamp.id = 'ppPB'; UI.lamp.textContent = '(P) BRAKE'; UI.lamp.title = 'Parking brake'; UI.lamp.hidden = true;
    const dl = $('dashLamps'); if (dl) dl.appendChild(UI.lamp);
    UI.show = (on) => { document.body.classList.toggle('ppOn', on); UI.pb.hidden = !on; UI.top.hidden = !on || PA.level !== 'learner'; UI.lamp.hidden = !on; if (!on) UI.frame.hidden = true; };
  }
  function togglePB() {
    if (!PA.active) return;
    PA.pbrake = !PA.pbrake; P.pbrake = PA.pbrake;
    api.msg(PA.pbrake ? 'Parking brake ON' : 'Parking brake off', 1.2);
  }
  function toggleTop() { if (!PA.active || PA.level !== 'learner') return; PA.topView = !PA.topView; }
  PA.togglePB = togglePB; PA.toggleTop = toggleTop;
  window.addEventListener('keydown', (e) => {
    if (!PA.active || e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    const sc = $('scen'); if (sc && !sc.hidden) return;
    if (e.code === 'KeyL') { e.preventDefault(); togglePB(); }
    else if (e.code === 'KeyT') { e.preventDefault(); toggleTop(); }
  });
  // the SCENARIO menu: an entry for this course (added here, so index.html is untouched)
  {
    const sc = $('scen'), cardEl = sc && sc.querySelector('.card');
    if (cardEl) {
      const box = document.createElement('div');
      box.innerHTML = '<button class="item" type="button" data-pp="go"><b>8 &middot; Parallel parking: street</b><span>Real streets, real parked cars, traffic. Find a legal space that fits (pass the short ones, hydrants, driveways, crosswalks, bus stops), park on the right, on the left on a one-way street, and uphill / downhill with the wheels turned the right way and the parking brake (L). Ends by pulling out into traffic. Several rounds, each one scored.</span></button>' +
        '<div class="plRow ppPv"><button type="button" data-ppv="1" title="Quiet street, a big marked space with cones">Level 1</button><button type="button" data-ppv="2" title="Quiet street, a normal space between two parked cars">Level 2</button><button type="button" data-ppv="3" title="Gaps to judge, light traffic, the one-way street">Level 3</button><button type="button" data-ppv="4" title="Full street: traffic, cyclist, doors, no-parking zones, hills, pull out">Level 4</button></div>' +
        '<div class="plRow ppLv"><button type="button" data-ppl="learner">Learner</button><button type="button" data-ppl="standard">Standard</button><button type="button" data-ppl="roadtest">Road test</button></div>' +
        '<div class="plRow ppRd"><button type="button" data-ppr="big">Big space</button><button type="button" data-ppr="tight">Tighter</button><button type="button" data-ppr="left">Left (one-way)</button><button type="button" data-ppr="uphill">Uphill</button><button type="button" data-ppr="downhill">Downhill</button></div>';
      const anchor = cardEl.querySelector('.plLinks');
      if (anchor && anchor.nextSibling) cardEl.insertBefore(box, anchor.nextSibling); else cardEl.appendChild(box);
      const mark = () => { box.querySelectorAll('[data-ppl]').forEach(b => b.classList.toggle('on', b.dataset.ppl === PA.level)); box.querySelectorAll('[data-ppv]').forEach(b => b.classList.toggle('on', +b.dataset.ppv === PA.plevel)); };
      box.querySelectorAll('[data-ppv]').forEach(b => b.addEventListener('click', () => { PA.setPLevel(b.dataset.ppv); mark(); api.start(PA.level, ''); b.blur(); }));
      mark();
      box.querySelector('[data-pp]').addEventListener('click', (e) => { api.start(PA.level, ''); e.currentTarget.blur(); });
      box.querySelectorAll('[data-ppl]').forEach(b => b.addEventListener('click', () => { PA.level = b.dataset.ppl; mark(); api.start(b.dataset.ppl, ''); b.blur(); }));
      box.querySelectorAll('[data-ppr]').forEach(b => b.addEventListener('click', () => { api.start(PA.level, b.dataset.ppr); b.blur(); }));
      PA.markLevel = mark;
    }
  }

  // ---------- HUD (after sim.js hud()) ----------
  const ARR = ['↑', '↖', '←', '↙', '↓', '↘', '→', '↗'];
  const arrowTo = (x, z) => { const rel = wrapA(Math.atan2(x - P.x, z - P.z) - P.h); return ARR[((Math.round(rel / (Math.PI / 4)) % 8) + 8) % 8]; };
  PA.hud = () => {
    const R = PA.R; if (!R) return;
    $('limit').textContent = RU.limit; $('limitBox').classList.remove('school'); $('limitBox').classList.remove('advis');
    MATS.lamp.color.setHex(api.night ? 0xfff0c0 : 0x9a9a90);
    UI.pb.classList.toggle('on', PA.pbrake); UI.lamp.classList.toggle('lit', PA.pbrake);
    UI.top.classList.toggle('on', PA.topView); UI.frame.hidden = !(PA.topView && PA.level === 'learner') || !card.hidden;
    const T = R.tgt, tc = T ? pos(R.S, (T.a0 + T.a1) / 2, R.side * (R.S.hw - 1.1)) : [P.x, P.z];
    let txt, nx = '', th = '';
    R.last = PA.ri === PA.plan.length - 1;
    if (R.out) {
      const s = R.K.side === 'R' ? 'LEFT' : 'RIGHT';
      txt = PA.level === 'roadtest' ? 'Pull out and drive on.' : (R.outMoved ? 'Pull out smoothly into the lane, straighten up and drive on.' :
        (PA.pbrake ? 'Release the parking brake (L). ' : '') + 'Shift into ' + (P.trans === 'manual' ? '1st' : 'D') + ', signal ' + s + ', check your mirror and shoulder check ' + s + '. Wait for a gap of at least ' + RU.gapSecs + ' s, then pull out.');
    } else {
      txt = PA.level === 'roadtest' ? 'Round ' + (PA.ri + 1) + ': park on the ' + (R.K.side === 'R' ? 'right' : 'left') + ' side of ' + R.S.name + (R.K.hill ? ' (hill)' : '') + '.'
        : (R.phase + 1) + '. ' + PHASE_TXT(R, R.phase);
      if (PA.level !== 'roadtest') { nx = SHORT_TXT(R, R.phase + 1); th = R.phase <= 5 ? SHORT_TXT(R, R.phase + 2) : ''; }
    }
    gpsSet({ now: txt, next: nx, then: th, dist: R.out || PA.level === 'roadtest' ? '' : Math.round(Math.hypot(tc[0] - P.x, tc[1] - P.z)) + ' m',
      arrow: R.out ? (R.K.side === 'R' ? '↰' : '↱') : Math.hypot(tc[0] - P.x, tc[1] - P.z) < 5 ? 'P' : arrowTo(tc[0], tc[1]) });
    $('gpsCount').textContent = 'L' + (PA.only ? 4 : PA.plevel) + ' · round ' + (PA.ri + 1) + ' of ' + PA.plan.length + ' · ' + R.S.name + ' · touches ' + R.touches;
    $('gpsBar').style.width = '0%';
  };
  // ---------- the helper camera (after the mirrors are drawn) ----------
  const topCam = new THREE.OrthographicCamera(-12, 12, 9, -9, 0.5, 120);
  PA.render = () => {
    if (!PA.active || !PA.topView || PA.level !== 'learner' || UI.frame.hidden) return;
    const r = api.renderer, view = $('view'), fr = UI.frame.getBoundingClientRect(), vr = view.getBoundingClientRect();
    const x = fr.left - vr.left + 3, y = vr.bottom - fr.bottom + 3, w = fr.width - 6, h = fr.height - 6;
    if (w < 10 || h < 10) return;
    topCam.left = -12; topCam.right = 12; topCam.top = 12 * h / w; topCam.bottom = -12 * h / w; topCam.updateProjectionMatrix();
    const y0 = paraY(P.x, P.z);
    topCam.position.set(P.x, y0 + 40, P.z); topCam.up.set(Math.sin(P.h), 0, Math.cos(P.h)); topCam.lookAt(P.x, y0, P.z);
    const fog = scene.fog, vis = api.myBody.visible; scene.fog = null; api.myBody.visible = true;
    r.setScissorTest(true); r.setViewport(x, y, w, h); r.setScissor(x, y, w, h); r.render(scene, topCam);
    scene.fog = fog; api.myBody.visible = vis;
  };

  // ---------- the MAP (routemap.js asks RR_COUNTRY_MAP first: answer it while this course is on) ----------
  {
    const prev = window.RR_COUNTRY_MAP;
    window.RR_COUNTRY_MAP = (g, side, ov) => {
      if (!PA.active) return prev ? prev(g, side, ov) : false;
      const x0 = O.x - 80, x1 = O.x + 240, z0 = O.z - 230, z1 = O.z + 90, k = side / Math.max(x1 - x0, z1 - z0);
      const X = (x) => (x - x0) * k, Z = (z) => (z - z0) * k;
      g.fillStyle = '#2b4530'; g.fillRect(0, 0, side, side);
      g.fillStyle = '#5b5e63';
      for (const S of ST) { const [ax, az] = pos(S, S.a0, -S.hw), [bx, bz] = pos(S, S.a1, S.hw); g.fillRect(X(Math.min(ax, bx)), Z(Math.min(az, bz)), Math.abs(bx - ax) * k, Math.abs(bz - az) * k); }
      g.fillStyle = '#aab'; for (const c of PA.CARS) g.fillRect(X(c.x) - 1.5, Z(c.z) - 1.5, 3, 3);
      g.fillStyle = 'rgba(255,60,50,.8)'; for (const zn of PA.ZONES) if (zn.kind !== 'corner') { const [ax, az] = pos(zn.S, zn.a0, zn.side * (zn.S.hw - 1)), [bx, bz] = pos(zn.S, zn.a1, zn.side * (zn.S.hw - 1)); g.fillRect(X(Math.min(ax, bx)) - 1, Z(Math.min(az, bz)) - 1, Math.abs(bx - ax) * k + 2, Math.abs(bz - az) * k + 2); }
      const R = PA.R;
      if (R && R.tgt && PA.level !== 'roadtest') { const [ax, az] = pos(R.S, R.tgt.a0, R.side * (R.S.hw - 1.1)), [bx, bz] = pos(R.S, R.tgt.a1, R.side * (R.S.hw - 1.1)); g.fillStyle = '#3dff6a'; g.fillRect(X(Math.min(ax, bx)) - 2, Z(Math.min(az, bz)) - 2, Math.abs(bx - ax) * k + 4, Math.abs(bz - az) * k + 4); }
      g.fillStyle = '#fff'; g.font = '700 ' + Math.round(side * 0.028) + 'px system-ui,sans-serif'; g.textAlign = 'left';
      for (const S of ST) { const [lx, lz] = S.axis === 'x' ? [O.x + 175, S.c - 8] : [S.c + 8, O.z + 60]; g.fillText(S.name + (S.oneway ? ' (one way ↑)' : '') + (S.id === 'hill' ? ' (hill)' : ''), X(lx), Z(lz)); }
      g.save(); g.translate(X(P.x), Z(P.z)); g.rotate(-P.h + Math.PI); g.fillStyle = '#4da3ff'; g.beginPath(); g.moveTo(0, -side * 0.022); g.lineTo(side * 0.014, side * 0.016); g.lineTo(-side * 0.014, side * 0.016); g.closePath(); g.fill(); g.restore();
      return true;
    };
  }

  // ---------- test helpers ----------
  PA.evalPark = evalPark;
  PA.geom = () => api.carGeom;
  PA.carFrame = carFrame;
  PA.curbDepth = curbDepth;
  PA.setPbrake = (on) => { PA.pbrake = !!on; P.pbrake = PA.pbrake; };
  // put the car in the round's target space: gap = cm from the curb, ang = degrees off straight, frac = 0..1 along the space (0.5 = centred)
  PA.placeInTarget = (o = {}) => {
    const R = PA.R, T = R.tgt, g = api.carGeom, S = R.S;
    const gap = o.gap === undefined ? 0.2 : o.gap, frac = o.frac === undefined ? 0.5 : o.frac;
    const free = T.len - g.half * 2, ac = (R.dir > 0 ? T.a0 : T.a1) + R.dir * (g.half + free * frac);
    const off = R.side * (S.hw - gap - (g.hw - 0.05));      // gap = tyre to curb (what is scored)
    const [x, z] = pos(S, ac, off);
    Object.assign(P, { x, z, h: hOf(S, R.dir) + (o.ang || 0) * Math.PI / 180, v: 0 });
    if (o.wheel !== undefined) { P.wheel = o.wheel; PA.wheelHold = o.wheel; }
    prevPose = { x, z, h: P.h, v: 0 }; prevDepth = 0; PA.graceT = api.now + 0.5;
    SAFE.push({ t: api.now - 2, x, z, h: P.h });
    return { x, z };
  };
  PA.snap = (x, z, height = 60, w = 1200, h = 800, dz = null) => {
    const r = api.renderer, cam = new THREE.PerspectiveCamera(55, w / h, 0.5, 2000);
    const y0 = paraY(x, z);
    cam.position.set(x, y0 + height, z + (dz === null ? height * 0.6 : dz)); cam.lookAt(x, y0, z);
    const fog = scene.fog, vis = api.myBody.visible, size = new THREE.Vector2(); r.getSize(size);
    scene.fog = null; api.myBody.visible = true;
    r.setScissorTest(false); r.setSize(w, h, false); r.setViewport(0, 0, w, h); r.render(scene, cam);
    const url = r.domElement.toDataURL('image/png');
    scene.fog = fog; api.myBody.visible = vis; r.setSize(size.x, size.y, false);
    return url;
  };
  PA.spawnBehind = spawnBehind; PA.spawnOncoming = spawnOncoming; PA.startRound = startRound; PA.beginPullOut = beginPullOut;
  window.RR_PARA = PA;
  return PA;
}
