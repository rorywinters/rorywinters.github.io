// ==========================================================
//  ROAD READY - ONE-WAY STREETS - V1 (build oneway)
//  Course: 'One-way streets' (?course=oneway, SCENARIO = 'oneway').
//  A downtown-style grid in its own map box (x -1300 to -300, z -3000 to -2200):
//  4 x 4 nodes, 130 m by 120 m blocks, every street 7.4 m curb to curb (two 3.7 m lanes).
//   - the outside ring (columns 0 and 3, rows 0 and 3) is TWO-WAY: one lane each way, a yellow centre line;
//   - the inside streets are ONE-WAY, two lanes the same way, a white dashed line between them, no yellow line:
//       column 1 northbound, column 2 southbound, row 1 westbound, row 2 eastbound.
//   - the 4 inside intersections (one-way meets one-way) have traffic lights; the ring T-intersections are
//     all-way stops; the 4 corners are plain bends.
//   - ONE WAY arrow signs at every corner of a one-way street (facing the cross street), DO NOT ENTER signs
//     at the wrong end of every one-way block, arrows painted in each lane.
//  Each drive: a GPS route of 9 blocks that obeys the one-ways and includes left turns from a one-way onto
//  a one-way at the lights (the light is nudged so you usually meet a red there: practise LEFT ON RED).
//  The GPS tells you which lane: 'Left lane for your left turn'. AI traffic obeys the one-ways, the lights
//  (it never turns on red) and the stop signs.
//  MISTAKES (through sim.js mistake()):
//   WRONG WAY ON A ONE-WAY STREET (serious: automatic FAIL on a Road test; you are put back) ·
//   LEFT ON RED WITHOUT A FULL STOP (serious) · RIGHT ON RED WITHOUT A FULL STOP (serious, same as the town) ·
//   RAN A RED LIGHT (serious; also a left on red that is not one-way onto one-way) ·
//   DIDN'T YIELD ON A TURN ON RED · TURNED FROM THE WRONG LANE · TURNED INTO THE WRONG LANE ·
//   NO SIGNAL CHANGING LANES · DRIVING ON THE LANE LINE · WRONG SIDE OF THE ROAD (two-way ring, serious) ·
//   RAN THE STOP SIGN (serious) · STOPPED PAST THE STOP LINE · THE INTERSECTION WAS NOT CLEAR ·
//   NO LEFT/RIGHT SIGNAL · SIGNAL ON BUT WENT STRAIGHT · SPEEDING · HIT THE CURB · CRASH (serious) ·
//   NO SEATBELT · NO HEADLIGHTS · COULDN'T SEE THE ROAD.
//  sim.js calls makeOneWay(api) once (hooks marked 'build oneway'), then OW.reset() / OW.stop() from reset(),
//  OW.step(dt) every sim step while OW.active, OW.hud() after hud(), OW.where(). window.RR_ONEWAY = OW (tests).
//  Units: metres, seconds. x = east, z = south, y = up (same as sim.js).
//
//  SOURCES: MPI Driver's Handbook, checked with a web fetch on 30 Nov 2026:
//   https://apps.mpi.mb.ca/comms/drivershandbook/left-turns.html
//     One-way to one-way: "move into the left lane closest to the left curb" ... "Turn into the lane closest
//     to the left curb unless blocked within 30 metres of the intersection."
//     "Unless otherwise indicated, you may turn left from a one-way street to a one-way street on a red
//     traffic light, after stopping and yielding the right-of-way to pedestrians and other traffic."
//     One-way to two-way: from the left lane, "turn into the lane immediately to the right of the centre line".
//     Two-way to one-way: "Turn from the lane next to the centre line into the lane nearest the left curb".
//   https://apps.mpi.mb.ca/comms/drivershandbook/right-turns.html
//     "Right turns must be made from the right lane nearest the curb into the right lane nearest the curb of
//     the other road" (unless blocked within 30 m).
//   https://apps.mpi.mb.ca/comms/drivershandbook/regulatory-signs.html
//     "One Way: Proceed in direction of arrow only." and the DO NOT ENTER sign.
//   Rory (30 Nov 2026): a turn on red without a full stop is an automatic fail on a road test (the same rule
//   for a left on red from one-way to one-way); a wrong-way entry is a serious mistake.
//   CHECK (not on those pages): signalling a lane change (general handbook rule, 'Signalling'); the
//   'blocked within 30 m' exception is not modelled (there are no parked cars here).
// ==========================================================
import * as THREE from 'three';

export function makeOneWay(api) {
  const { scene, P } = api;
  const $ = (id) => document.getElementById(id);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const rightOf = (d) => [-d[1], d[0]];
  const leftOf = (d) => [d[1], -d[0]];
  const kmh = () => Math.abs(P.v) * 3.6;
  const headOf = (v) => Math.atan2(v[0], v[1]);

  // ---------- layout ----------
  const X0 = -1100, Z0 = -2900, BX = 130, BZ = 120, NI = 4, NJ = 4, W = 7.4, LW = 1.85;   // LW: lane centre from the middle of the street
  const OW_COL = [0, -1, 1, 0];   // columns (north-south streets): -1 = northbound (toward -z), +1 = southbound
  const OW_ROW = [0, -1, 1, 0];   // rows (east-west avenues): -1 = westbound, +1 = eastbound
  const NODE_M = 3.0, LIMIT = 50, FILLET = 6, LINE_BACK = 3, ROUTE_N = 9;
  const SIG_G = 16, SIG_Y = 3.5, SIG_AR = 2, SIG_C = 2 * (SIG_G + SIG_Y + SIG_AR);
  const AI_N = 11;

  const NODES = [], BLOCKS = [];
  for (let j = 0; j < NJ; j++) for (let i = 0; i < NI; i++)
    NODES.push({ id: NODES.length, i, j, x: X0 + i * BX, z: Z0 + j * BZ, hx: W / 2, hz: W / 2, blocks: [], legs: {}, t0: 0, lock: null });
  const nodeAt = (i, j) => NODES.find(n => n.i === i && n.j === j);
  function addBlock(a, b, ax) {
    const f = ax === 'x' ? [1, 0] : [0, 1], r = rightOf(f);
    const blk = { id: BLOCKS.length, a, b, ax, f, r, W, L: ax === 'x' ? BX : BZ, A: [a.x, a.z], ow: ax === 'x' ? OW_ROW[a.j] : OW_COL[a.i] };
    BLOCKS.push(blk); a.blocks.push(blk); b.blocks.push(blk);
    a.legs[ax === 'x' ? 'E' : 'S'] = blk; b.legs[ax === 'x' ? 'W' : 'N'] = blk;
  }
  for (let j = 0; j < NJ; j++) for (let i = 0; i < NI - 1; i++) addBlock(nodeAt(i, j), nodeAt(i + 1, j), 'x');
  for (let i = 0; i < NI; i++) for (let j = 0; j < NJ - 1; j++) addBlock(nodeAt(i, j), nodeAt(i, j + 1), 'z');
  NODES.forEach(n => {
    n.sig = n.blocks.length === 4 && n.blocks.every(b => b.ow);         // one-way meets one-way: traffic lights
    n.stop = !n.sig && n.blocks.length >= 3;                              // ring T-intersections: all-way stops
  });
  const legal = (b, t) => !b.ow || b.ow === t;
  const crossHalf = (n, b) => (b.ax === 'x' ? n.hx : n.hz);
  const toBlk = (b, x, z) => { const dx = x - b.A[0], dz = z - b.A[1]; return [dx * b.f[0] + dz * b.f[1], dx * b.r[0] + dz * b.r[1]]; };
  const fromBlk = (b, s, d) => [b.A[0] + b.f[0] * s + b.r[0] * d, b.A[1] + b.f[1] * s + b.r[1] * d];
  const toU = (b, t, s) => (t > 0 ? s : b.L - s);
  const endNode = (b, t) => (t > 0 ? b.b : b.a), startNode = (b, t) => (t > 0 ? b.a : b.b);
  const dirOf = (b, t) => [b.f[0] * t, b.f[1] * t];
  const tOut = (n, b) => (b.a === n ? 1 : -1);          // the direction you travel on b when you leave node n along it
  const turnBetween = (d, e) => (dot(d, e) > 0.5 ? 'S' : dot(leftOf(d), e) > 0.5 ? 'L' : dot(rightOf(d), e) > 0.5 ? 'R' : 'U');

  // ---------- where is road ----------
  function onRoad(x, z) {
    for (const n of NODES) {
      const dx = x - n.x, dz = z - n.z, ax = Math.abs(dx), az = Math.abs(dz);
      if (ax <= n.hx && az <= n.hz) return true;
      if (ax > n.hx && ax < n.hx + FILLET && az > n.hz && az < n.hz + FILLET) {
        const sx = Math.sign(dx), sz = Math.sign(dz);
        if (n.legs[sx > 0 ? 'E' : 'W'] && n.legs[sz > 0 ? 'S' : 'N'] && Math.hypot(dx - sx * (n.hx + FILLET), dz - sz * (n.hz + FILLET)) >= FILLET) return true;
      }
    }
    for (const b of BLOCKS) { const [s, d] = toBlk(b, x, z); if (s >= 0 && s <= b.L && Math.abs(d) <= b.W / 2) return true; }
    return false;
  }
  function nodeIn(x, z, m = 0) { return NODES.find(n => Math.abs(x - n.x) < n.hx + m && Math.abs(z - n.z) < n.hz + m) || null; }

  // ---------- static scene (merged) ----------
  const root = new THREE.Group(); root.name = 'oneWayStreets'; scene.add(root);
  const COL = { road: 0x3b3d42, curb: 0xd6d3c8, walk: 0xb9b7ae, white: 0xf2f2f2, yellow: 0xf2c230, post: 0x8a8f96, trunk: 0x6b4a2e, black: 0x1a1a1a };
  const BLDG = [0xb9a48a, 0x9aa6ad, 0xc98f6e, 0xd9c9a3, 0x8f8a84, 0xa9c2d6, 0xc4b59a, 0x7f8c8d, 0xd6b2b2];
  const LEAF = [0x3f7a35, 0x4a8a3c, 0x366b2e];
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
  const vcMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide });
  const boxG = (w, h, d, x, y, z, ry = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (ry) g.rotateY(ry); return g.translate(x, y, z); };
  const flatG = (pts, y) => {
    const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
    return new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2).translate(0, y, 0);
  };
  const blkBox = (b, s0, s1, d0, d1, y0, y1) => {
    const [x, z] = fromBlk(b, (s0 + s1) / 2, (d0 + d1) / 2);
    return b.ax === 'x' ? boxG(s1 - s0, y1 - y0, Math.abs(d1 - d0), x, (y0 + y1) / 2, z) : boxG(Math.abs(d1 - d0), y1 - y0, s1 - s0, x, (y0 + y1) / 2, z);
  };
  const S = makeBatch(), signFaces = new Map();
  function signQuad(mat, w, h, x, y, z, ry) {
    if (!signFaces.has(mat)) signFaces.set(mat, []);
    signFaces.get(mat).push(new THREE.PlaneGeometry(w, h).rotateY(ry).translate(x, y, z));
  }
  // a sign on a post at (x, z), facing traffic travelling in direction dv
  function signAt(x, z, dv, mat, w, h, y = 2.2, plate = null, pw = 0, ph = 0, post = true) {
    const ry = Math.atan2(-dv[0], -dv[1]), fx = Math.sin(ry), fz = Math.cos(ry);
    if (post) S.add(boxG(0.08, y + h / 2, 0.08, x - fx * 0.04, (y + h / 2) / 2, z - fz * 0.04), COL.post);
    S.add(boxG(w * 0.96, h * 0.96, 0.02, x - fx * 0.02, y, z - fz * 0.02, ry), COL.post);
    signQuad(mat, w, h, x + fx * 0.012, y, z + fz * 0.012, ry);
    if (plate) { signQuad(plate, pw, ph, x + fx * 0.012, y - h / 2 - ph / 2 - 0.05, z + fz * 0.012, ry); S.add(boxG(pw * 0.98, ph * 0.98, 0.02, x - fx * 0.02, y - h / 2 - ph / 2 - 0.05, z - fz * 0.02, ry), COL.post); }
  }
  const tex = (w, h, draw) => api.canvasTex(w, h, draw);
  const sMat = (t) => new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.FrontSide });
  function oneWayTex(right) {     // black board, white arrow, ONE WAY in black on the arrow (MPI: 'Proceed in direction of arrow only')
    return sMat(tex(384, 128, (g, w, h) => {
      g.fillStyle = '#111'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(5, 5, w - 10, h - 10);
      g.save(); if (!right) { g.translate(w, 0); g.scale(-1, 1); }
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(24, 40); g.lineTo(270, 40); g.lineTo(270, 18); g.lineTo(360, 64); g.lineTo(270, 110); g.lineTo(270, 88); g.lineTo(24, 88); g.closePath(); g.fill();
      g.restore();
      g.fillStyle = '#111'; g.font = 'bold 40px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ONE WAY', right ? 150 : w - 150, 66);
    }));
  }
  const OSIGN = {
    stop: api.SIGN.stop, way4: api.SIGN.way4, max50: api.SIGN.max50,
    oneR: oneWayTex(true), oneL: oneWayTex(false),
    allway: sMat(tex(256, 96, (g, w, h) => { g.fillStyle = '#c4161c'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(8, 8, w - 16, h - 16);
      g.fillStyle = '#c4161c'; g.font = 'bold 52px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ALL-WAY', w / 2, h / 2 + 3); })),
    dne: sMat(tex(256, 256, (g, w, h) => {      // DO NOT ENTER: red circle, white bar
      g.clearRect(0, 0, w, h); g.fillStyle = '#fff'; g.beginPath(); g.arc(w / 2, h / 2, 126, 0, 7); g.fill();
      g.fillStyle = '#c4161c'; g.beginPath(); g.arc(w / 2, h / 2, 118, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.fillRect(36, h / 2 - 22, w - 72, 44);
      g.font = 'bold 30px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DO NOT', w / 2, h / 2 - 56); g.fillText('ENTER', w / 2, h / 2 + 58);
    })),
  };
  // ground
  { const g = new THREE.Mesh(new THREE.PlaneGeometry(BX * 3 + 260, BZ * 3 + 260), new THREE.MeshStandardMaterial({ color: 0x6f8f55, roughness: 0.9 }));
    g.rotation.x = -Math.PI / 2; g.position.set(X0 + BX * 1.5, -0.02, Z0 + BZ * 1.5); root.add(g); }
  for (const b of BLOCKS) S.add(blkBox(b, 0, b.L, -b.W / 2, b.W / 2, 0, 0.02), COL.road);
  for (const n of NODES) {
    S.add(boxG(n.hx * 2, 0.02, n.hz * 2, n.x, 0.01, n.z), COL.road);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      if (!(n.legs[sx > 0 ? 'E' : 'W'] && n.legs[sz > 0 ? 'S' : 'N'])) continue;
      const x0 = n.x + sx * n.hx, z0 = n.z + sz * n.hz, cx = n.x + sx * (n.hx + FILLET), cz = n.z + sz * (n.hz + FILLET);
      const pts = [[x0, z0]];
      for (let k = 0; k <= 8; k++) { const a = k / 8 * Math.PI / 2; pts.push([cx - sx * FILLET * Math.sin(a), cz - sz * FILLET * Math.cos(a)]); }
      S.add(flatG(pts, 0.02), COL.road);
      for (let k = 0; k < 8; k++) {
        const a0 = k / 8 * Math.PI / 2, a1 = (k + 1) / 8 * Math.PI / 2, am = (a0 + a1) / 2, R = FILLET + 0.08;
        const px = cx - sx * R * Math.sin(am), pz = cz - sz * R * Math.cos(am);
        S.add(boxG(0.16, 0.15, R * (a1 - a0) + 0.05, px, 0.075, pz, Math.atan2(sx * Math.cos(am), -sz * Math.sin(am))), COL.curb);
      }
    }
    for (const [key, v] of [['E', [1, 0]], ['W', [-1, 0]], ['S', [0, 1]], ['N', [0, -1]]]) {
      if (n.legs[key]) continue;
      if (v[0]) S.add(boxG(0.16, 0.15, n.hz * 2 + 0.3, n.x + v[0] * (n.hx + 0.08), 0.075, n.z), COL.curb);
      else S.add(boxG(n.hx * 2 + 0.3, 0.15, 0.16, n.x, 0.075, n.z + v[1] * (n.hz + 0.08)), COL.curb);
    }
  }
  const legKey = (v) => (Math.abs(v[0]) > 0.5 ? (v[0] > 0 ? 'E' : 'W') : (v[1] > 0 ? 'S' : 'N'));
  for (const b of BLOCKS) {
    const hA = crossHalf(b.a, b), hB = crossHalf(b.b, b), e = b.W / 2;
    for (const sg of [1, -1]) {
      const side = [b.r[0] * sg, b.r[1] * sg];
      const fA = !!b.a.legs[legKey(side)], fB = !!b.b.legs[legKey(side)];
      const c0 = fA ? hA + FILLET : hA, c1 = fB ? b.L - hB - FILLET : b.L - hB;
      S.add(blkBox(b, c0, c1, sg * e, sg * (e + 0.16), 0, 0.15), COL.curb);
      S.add(blkBox(b, fA ? hA + FILLET : hA, fB ? b.L - hB - FILLET : b.L - hB, sg * (e + 0.16), sg * (e + 3.2), 0, 0.13), COL.walk);
      // buildings (downtown-ish: shops and walk-ups close to the sidewalk)
      let s = hA + 14 + rnd(0, 3);
      while (s < b.L - hB - 20) {
        const w = rnd(12, 20), dpt = rnd(10, 16), ht = rnd(6, 15);
        if (s + w > b.L - hB - 12) break;
        S.add(blkBox(b, s, s + w, sg * (e + 5), sg * (e + 5 + dpt), 0, ht), pick(BLDG));
        S.add(blkBox(b, s + 0.5, s + w - 0.5, sg * (e + 4.95), sg * (e + 5.0), 0.6, 3.0), 0x2a3640);   // shop windows
        s += w + rnd(1.5, 5);
      }
      for (let t = hA + 12 + rnd(0, 4); t < b.L - hB - 10; t += rnd(14, 20)) {     // street trees
        const [x, z] = fromBlk(b, t, sg * (e + 1.3)), th = rnd(3, 4), rr = rnd(1.8, 2.5);
        S.add(boxG(0.3, th, 0.3, x, th / 2, z), COL.trunk);
        S.add(new THREE.IcosahedronGeometry(rr, 0).scale(1, 0.8, 1).translate(x, th + rr * 0.55, z), pick(LEAF));
      }
    }
    // lane markings
    const m0 = hA + FILLET + 1, m1 = b.L - hB - FILLET - 1;
    if (b.ow) {
      for (let s = m0; s < m1 - 3; s += 9) S.add(blkBox(b, s, s + 3, -0.06, 0.06, 0.02, 0.032), COL.white);      // white dashes between the two lanes
      // lane arrows (straight) in both lanes, a third of the way along
      for (const lw of [-LW, LW]) {
        const sMid = b.ow > 0 ? b.L * 0.38 : b.L * 0.62, F = dirOf(b, b.ow);
        const [cx, cz] = fromBlk(b, sMid, b.ow * lw), R = rightOf(F), q = (a, l) => [cx + F[0] * a + R[0] * l, cz + F[1] * a + R[1] * l];
        S.add(flatG([q(-2.6, -0.12), q(0.6, -0.12), q(0.6, -0.45), q(2.0, 0), q(0.6, 0.45), q(0.6, 0.12), q(-2.6, 0.12)], 0.034), COL.white);
      }
    } else {
      S.add(blkBox(b, m0, m1, -0.06, 0.06, 0.02, 0.032), COL.yellow);   // solid yellow centre line on the two-way ring
    }
    // stop lines (stop signs and lights), only for the legal way in
    for (const t of [1, -1]) {
      if (!legal(b, t)) continue;
      const n = endNode(b, t); if (!n.stop && !n.sig) continue;
      const sl = crossHalf(n, b) + LINE_BACK, s = t > 0 ? b.L - sl : sl;
      S.add(blkBox(b, s - 0.25, s + 0.25, b.ow ? -b.W / 2 + 0.2 : t > 0 ? 0.1 : -b.W / 2 + 0.2, b.ow ? b.W / 2 - 0.2 : t > 0 ? b.W / 2 - 0.2 : -0.1, 0.02, 0.035), COL.white);
    }
  }
  // corner buildings
  for (const n of NODES) for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const ht = rnd(7, 14), ex = n.x + sx * (n.hx + 13), ez = n.z + sz * (n.hz + 13);
    S.add(boxG(12, ht, 12, ex, ht / 2, ez), pick(BLDG));
  }
  // signs
  for (const b of BLOCKS) for (const t of [1, -1]) {
    const n = endNode(b, t), F = dirOf(b, t), R = rightOf(F);
    if (n.stop && legal(b, t)) {
      const back = crossHalf(n, b) + LINE_BACK - 0.6, lat = b.W / 2 + 1.1;
      signAt(n.x - F[0] * back + R[0] * lat, n.z - F[1] * back + R[1] * lat, F, OSIGN.stop, 0.75, 0.75, 2.2, n.blocks.length >= 4 ? OSIGN.way4 : OSIGN.allway, 0.6, 0.23);
    }
  }
  for (const b of BLOCKS) {
    if (!b.ow) continue;
    const D = dirOf(b, b.ow);
    // ONE WAY signs at both ends of the one-way block, on both corners, facing the cross street both ways
    for (const n of [b.a, b.b]) {
      const away = n === b.a ? [b.f[0], b.f[1]] : [-b.f[0], -b.f[1]];       // from the node into the block
      const along = crossHalf(n, b) + FILLET + 0.8;
      for (const sg of [-1, 1]) {
        const R = rightOf(away), lat = sg * (b.W / 2 + 1.0);
        const x = n.x + away[0] * along + R[0] * lat, z = n.z + away[1] * along + R[1] * lat;
        S.add(boxG(0.08, 2.9, 0.08, x, 1.45, z), COL.post);
        for (const V of [R, [-R[0], -R[1]]]) {      // cross traffic coming along V sees this face
          const rightV = rightOf(V), rt = dot(D, rightV) > 0;
          signAt(x - V[0] * 0.05, z - V[1] * 0.05, V, rt ? OSIGN.oneR : OSIGN.oneL, 1.05, 0.35, 2.55, null, 0, 0, false);
        }
      }
    }
    // DO NOT ENTER at the wrong end (where the one-way traffic leaves), both sides, facing wrong-way drivers
    const E = endNode(b, b.ow), into = [-D[0], -D[1]];
    const along = crossHalf(E, b) + FILLET + 2.5;
    for (const sg of [-1, 1]) {
      const R = rightOf(into), lat = sg * (b.W / 2 + 1.1);
      signAt(E.x + into[0] * along + R[0] * lat, E.z + into[1] * along + R[1] * lat, into, OSIGN.dne, 0.75, 0.75, 2.1);
    }
  }
  // 50 km/h at the start of a few streets
  for (const b of BLOCKS.filter((_, k) => k % 5 === 0)) for (const t of [1, -1]) if (legal(b, t)) {
    const s = t > 0 ? crossHalf(b.a, b) + 16 : b.L - crossHalf(b.b, b) - 16, [x, z] = fromBlk(b, s, t * (b.W / 2 + 1.1));
    signAt(x, z, dirOf(b, t), OSIGN.max50, 0.6, 0.8, 2.3);
  }
  // traffic light poles (static) and heads (lamps change colour)
  const LAMPS = new Map();       // node id + axis -> {R, Y, G} materials
  const lampGeo = new THREE.CircleGeometry(0.13, 14);
  for (const n of NODES) if (n.sig) {
    for (const ax of ['x', 'z']) {
      const mats = { R: new THREE.MeshBasicMaterial({ color: 0x330000 }), Y: new THREE.MeshBasicMaterial({ color: 0x332200 }), G: new THREE.MeshBasicMaterial({ color: 0x002a10 }) };
      LAMPS.set(n.id + ax, mats);
    }
    for (const b of n.blocks) {
      const t = endNode(b, 1) === n ? 1 : -1; if (!legal(b, t)) continue;        // only the legal approach
      const F = dirOf(b, t), R = rightOf(F), mats = LAMPS.get(n.id + b.ax), far = crossHalf(n, b) + 1.6;
      for (const sg of [1, -1]) {
        const x = n.x + F[0] * far + R[0] * sg * (b.W / 2 + 1.2), z = n.z + F[1] * far + R[1] * sg * (b.W / 2 + 1.2);
        S.add(boxG(0.14, 3.6, 0.14, x, 1.8, z), COL.post);
        S.add(boxG(0.42, 1.15, 0.32, x, 3.05, z, headOf(F)), COL.black);
        for (const [k, dy] of [['R', 0.35], ['Y', 0], ['G', -0.35]]) {
          const m = new THREE.Mesh(lampGeo, mats[k]);
          m.position.set(x - F[0] * 0.17, 3.05 + dy, z - F[1] * 0.17); m.rotation.y = headOf([-F[0], -F[1]]);
          root.add(m);
        }
      }
    }
  }
  root.add(new THREE.Mesh(S.geometry(), vcMat));
  for (const [mat, list] of signFaces) {
    const pos = [], uv = [], nor = [];
    for (const g of list) { const q = g.toNonIndexed(); pos.push(...q.attributes.position.array); uv.push(...q.attributes.uv.array); nor.push(...q.attributes.normal.array); q.dispose(); g.dispose(); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    root.add(new THREE.Mesh(geo, mat));
  }
  root.visible = false;

  // ---------- traffic lights ----------
  const OW = { active: false, NODES, BLOCKS, route: [], k: 0, AIS: [], noTraffic: false, stats: { aiWrong: 0, aiRed: 0 }, legal, onRoad, nodeAt, toBlk, fromBlk, toU };
  function lightFor(n, ax) {
    if (n.force && n.force[ax]) return n.force[ax];
    const T = (((api.now - n.t0) % SIG_C) + SIG_C) % SIG_C, half = SIG_G + SIG_Y + SIG_AR;
    const tt = ax === 'z' ? T : (T - half + SIG_C) % SIG_C;
    return tt < SIG_G ? 'G' : tt < SIG_G + SIG_Y ? 'Y' : 'R';
  }
  function lightTimeLeft(n, ax) {          // seconds until this axis's light changes
    const T = (((api.now - n.t0) % SIG_C) + SIG_C) % SIG_C, half = SIG_G + SIG_Y + SIG_AR;
    const tt = ax === 'z' ? T : (T - half + SIG_C) % SIG_C;
    return tt < SIG_G ? SIG_G - tt : tt < SIG_G + SIG_Y ? SIG_G + SIG_Y - tt : SIG_C - tt;
  }
  const LAMP_ON = { R: 0xff2a1a, Y: 0xffb21a, G: 0x22ee66 }, LAMP_OFF = { R: 0x330000, Y: 0x332200, G: 0x002a10 };
  function paintLamps() {
    for (const n of NODES) if (n.sig) for (const ax of ['x', 'z']) {
      const L = lightFor(n, ax), m = LAMPS.get(n.id + ax);
      for (const k of ['R', 'Y', 'G']) m[k].color.setHex(k === L ? LAMP_ON[k] : LAMP_OFF[k]);
    }
  }

  // ---------- route ----------
  function exitsFrom(n, b) {       // legal ways out of node n arriving on block b (no U-turns)
    return n.blocks.filter(q => q !== b).map(q => ({ b: q, dir: tOut(n, q) })).filter(q => legal(q.b, q.dir));
  }
  const turnOf = (A, Bq) => turnBetween(dirOf(A.b, A.dir), dirOf(Bq.b, Bq.dir));
  function turnKind(A, Bq) {       // what this turn teaches
    const n = endNode(A.b, A.dir), tr = turnOf(A, Bq);
    if (tr === 'L' && n.sig && A.b.ow && Bq.b.ow) return 'LOR';          // left from one-way onto one-way (left on red allowed)
    if (tr === 'L' && A.b.ow && !Bq.b.ow) return 'L12';
    if (tr === 'L' && !A.b.ow && Bq.b.ow) return 'L21';
    if (tr === 'R' && (A.b.ow || Bq.b.ow)) return 'R1';
    return tr;
  }
  function planRoute(first, n) {
    let best = null, bestS = -1;
    for (let tries = 0; tries < 500; tries++) {
      const r = [first], used = new Set([first.b.id]);
      while (r.length < n) {
        const last = r[r.length - 1], node = endNode(last.b, last.dir);
        const opts = exitsFrom(node, last.b).filter(q => !used.has(q.b.id));
        if (!opts.length) break;
        const q = pick(opts); r.push(q); used.add(q.b.id);
      }
      if (r.length < n) continue;
      const c = {}; for (let k = 1; k < r.length; k++) { const tk = turnKind(r[k - 1], r[k]); c[tk] = (c[tk] || 0) + 1; }
      const ow = r.filter(q => q.b.ow).length;
      const sc = Math.min(c.LOR || 0, 2) * 5 + Math.min(c.L12 || 0, 1) * 2 + Math.min(c.L21 || 0, 1) * 2 + Math.min(c.R1 || 0, 2) + Math.min(ow, 5) + Math.random() * 0.5;
      if (sc > bestS) { bestS = sc; best = r; }
    }
    return best || [first];
  }

  // ---------- AI traffic ----------
  let dyn = [];
  function clearDyn() { for (const o of dyn) { if (o.parent) o.parent.remove(o); api.removeMesh(o); } dyn = []; }
  const PCOLS = [0xecf0f1, 0xc0c4c8, 0x2c2f33, 0x7f8c8d, 0xc0392b, 0x2e86de, 0x1f3a5f, 0x27ae60, 0x34495e, 0xd9c9a3, 0x8e44ad, 0xf1c40f];
  function setLights(c) {
    const ud = c.mesh.userData; if (!ud.tails) return;
    const blink = Math.floor(api.now * 2.5) % 2 === 0;
    for (const m of ud.tails) m.material = c.braking || api.night ? api.MAT.tailOn : api.MAT.tail;
    if (ud.sigL) for (const m of ud.sigL) m.material = c.sig < 0 && blink ? api.MAT.amberOn : api.MAT.amberOff;
    if (ud.sigR) for (const m of ud.sigR) m.material = c.sig > 0 && blink ? api.MAT.amberOn : api.MAT.amberOff;
  }
  function mkPath(pts) {
    const cum = [0];
    for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
    return { pts, cum, len: cum[cum.length - 1] };
  }
  function pathAt(p, u) {
    let k = 1; while (k < p.cum.length - 1 && p.cum[k] < u) k++;
    const a = p.pts[k - 1], c = p.pts[k], f = clamp((u - p.cum[k - 1]) / ((p.cum[k] - p.cum[k - 1]) || 1), 0, 1);
    return { x: a[0] + (c[0] - a[0]) * f, z: a[1] + (c[1] - a[1]) * f, h: Math.atan2(c[0] - a[0], c[1] - a[1]) };
  }
  function lineX(p, u, q, v) {
    const den = u[0] * v[1] - u[1] * v[0];
    if (Math.abs(den) < 1e-6) return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const t = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / den;
    return [p[0] + u[0] * t, p[1] + u[1] * t];
  }
  function laneFor(b, turn, cur) {       // lane (w) to be in on block b before a turn
    if (!b.ow) return LW;
    return turn === 'L' ? -LW : turn === 'R' ? LW : (cur < 0 ? -LW : LW);
  }
  function chooseNext(c) {
    const E = endNode(c.b, c.t), opts = exitsFrom(E, c.b);
    if (!opts.length) return null;
    const st = opts.filter(q => turnBetween(dirOf(c.b, c.t), dirOf(q.b, q.dir)) === 'S');
    const q = st.length && Math.random() < 0.45 ? st[0] : pick(opts);
    return { b: q.b, t: q.dir, turn: turnBetween(dirOf(c.b, c.t), dirOf(q.b, q.dir)) };
  }
  function spawnAI(b, t, s, lane) {
    if (!legal(b, t)) return null;
    const m = api.carMesh(pick(PCOLS)); dyn.push(m);
    const c = { id: Math.random(), b, t, s, w: lane, wt: lane, v: rnd(6, 10), cruise: rnd(11, 13.3), mesh: m, x: 0, z: 0, h: 0, phase: 'blk', sig: 0, braking: false, stopT: 0, stuckT: 0, go: false };
    c.next = chooseNext(c); if (c.next) c.wt = laneFor(b, c.next.turn, lane);
    OW.AIS.push(c); poseAI(c); return c;
  }
  function poseAI(c) {
    if (c.phase === 'blk') { [c.x, c.z] = fromBlk(c.b, c.s, c.t * c.w); c.h = headOf(dirOf(c.b, c.t)) + (c.yawO || 0); }
    else { const q = pathAt(c.path, c.u); c.x = q.x; c.z = q.z; c.h = q.h; }
    c.mesh.position.set(c.x, 0, c.z); c.mesh.rotation.set(0, c.h, 0);
    setLights(c);
  }
  const studentBody = (extra = 0) => ({ x: P.x, z: P.z, h: P.h, hl: api.carHalf, hw: api.carHW + extra });
  const aiBody = (c) => ({ x: c.x, z: c.z, h: c.h, hl: 2.2, hw: 0.9 });
  function obb(a, b) {
    const A = [[Math.sin(a.h), Math.cos(a.h)], [Math.cos(a.h), -Math.sin(a.h)]], Bv = [[Math.sin(b.h), Math.cos(b.h)], [Math.cos(b.h), -Math.sin(b.h)]];
    const d = [b.x - a.x, b.z - a.z];
    for (const n of [A[0], A[1], Bv[0], Bv[1]]) {
      const ra = a.hl * Math.abs(dot(A[0], n)) + a.hw * Math.abs(dot(A[1], n)), rb = b.hl * Math.abs(dot(Bv[0], n)) + b.hw * Math.abs(dot(Bv[1], n));
      if (Math.abs(dot(d, n)) > ra + rb) return false;
    }
    return true;
  }
  function obstaclePts(except) {
    const out = [];
    for (const o of OW.AIS) if (o !== except) { const f = [Math.sin(o.h), Math.cos(o.h)]; for (const k of [-1.6, 0, 1.6]) out.push([o.x + f[0] * k, o.z + f[1] * k, 0.95]); }
    if (OW.testGhost) return out;            // tests only: traffic ignores the student (soak test)
    const f = [Math.sin(P.h), Math.cos(P.h)]; for (const k of [-1.6, -0.8, 0, 0.8, 1.6]) out.push([P.x + f[0] * k, P.z + f[1] * k, api.carHW]);
    return out;
  }
  function aheadLimit(x, z, h, pts) {
    const f = [Math.sin(h), Math.cos(h)], r = rightOf(f);
    let gap = 99;
    for (const [px, pz, rad] of pts) {
      const w = [px - x, pz - z], al = dot(w, f), lt = dot(w, r);
      if (al > 0 && al < 38 && Math.abs(lt) < 0.9 + rad + 0.25) gap = Math.min(gap, al - 2.2 - rad);
    }
    return gap < 99 ? Math.sqrt(2 * 3.5 * Math.max(0, gap - 2.0)) : 99;
  }
  // a turning car looks along its own curved path (then straight on past its end), not straight ahead
  function pathLimit(c, pts) {
    const end = pathAt(c.path, c.path.len), f = [Math.sin(end.h), Math.cos(end.h)];
    let gap = 99;
    for (let du = 1; du <= 30 && gap === 99; du += 1) {
      const u = c.u + du, q = u <= c.path.len ? pathAt(c.path, u) : { x: end.x + f[0] * (u - c.path.len), z: end.z + f[1] * (u - c.path.len) };
      for (const [px, pz, rad] of pts) if (Math.hypot(px - q.x, pz - q.z) < 0.9 + rad + 0.15) { gap = du - 2.2 - rad; break; }
    }
    return gap < 99 ? Math.sqrt(2 * 3.5 * Math.max(0, gap - 1.0)) : 99;
  }
  const nodeBusy = (n, except) => OW.AIS.some(o => o !== except && Math.abs(o.x - n.x) < n.hx + 2.5 && Math.abs(o.z - n.z) < n.hz + 2.5);
  const studentIn = (n, m = 1.5) => Math.abs(P.x - n.x) < n.hx + m && Math.abs(P.z - n.z) < n.hz + m;
  const studentNear = (n, R = 24) => Math.hypot(P.x - n.x, P.z - n.z) < R;
  const studentWaited = (n) => studentNear(n, 26) && Math.abs(P.v) < 0.2 && (SN.stillT || 0) > 2;
  function move(c, vt, dt) {
    const dv = vt - c.v;
    c.v += dv > 0 ? Math.min(dv, 2.4 * dt) : Math.max(dv, -6 * dt);
    if (c.v < 0) c.v = 0;
    c.braking = dv < -0.3 || (c.v < 0.1 && vt < 0.1);
  }
  function exitClear(c) {          // room on the street I'm turning onto (don't block the intersection)
    const E = endNode(c.b, c.t), nx = c.next; if (!nx) return true;
    const uE = crossHalf(E, nx.b) + 3 + 9;
    if (OW.AIS.some(o => o !== c && ((o.phase === 'blk' && o.b === nx.b && o.t === nx.t && toU(o.b, o.t, o.s) < uE) || (o.phase === 'turn' && o.next && o.next.b === nx.b && o.next.t === nx.t)))) return false;
    if (!OW.testGhost && SN.blk === nx.b && SN.dir === nx.t && !SN.node && SN.u < uE) return false;
    return true;
  }
  function startTurn(c) {
    const E = endNode(c.b, c.t), nx = c.next;
    const p0 = fromBlk(c.b, c.s, c.t * c.w), dIn = dirOf(c.b, c.t), dOut = dirOf(nx.b, nx.t);
    const wN = nx.b.ow ? (nx.turn === 'L' ? -LW : nx.turn === 'R' ? LW : (c.w < 0 ? -LW : LW)) : LW;
    const sEnt = nx.t > 0 ? crossHalf(E, nx.b) + 3 : nx.b.L - crossHalf(E, nx.b) - 3;
    const pE = fromBlk(nx.b, sEnt, nx.t * wN), ctl = lineX(p0, dIn, pE, [-dOut[0], -dOut[1]]);
    const pts = [p0];
    for (let q = 1; q <= 14; q++) { const t = q / 14, a0 = (1 - t) * (1 - t), a1 = 2 * t * (1 - t), a2 = t * t; pts.push([a0 * p0[0] + a1 * ctl[0] + a2 * pE[0], a0 * p0[1] + a1 * ctl[1] + a2 * pE[1]]); }
    c.path = mkPath(pts); c.u = 0; c.phase = 'turn'; c.node = E; c.wN = wN; c.sEnt = sEnt;
    if (E.stop) E.lock = c.id;
  }
  function stepAI(c, dt) {
    c.sig = 0;
    if (c.phase === 'turn') {
      const q = pathAt(c.path, c.u);
      let vt = c.next.turn === 'S' ? c.cruise : 5.5;
      vt = Math.min(vt, pathLimit(c, obstaclePts(c)));
      if (c.next.turn !== 'S' && c.u < c.path.len * 0.7) c.sig = c.next.turn === 'L' ? -1 : 1;
      move(c, vt, dt); c.u += c.v * dt;
      if (c.u >= c.path.len) {
        if (c.node.lock === c.id) c.node.lock = null;
        c.b = c.next.b; c.t = c.next.t; c.s = c.sEnt; c.w = c.wN; c.phase = 'blk'; c.yawO = 0; c.stopT = 0; c.go = false;
        if (!legal(c.b, c.t)) OW.stats.aiWrong++;
        c.next = chooseNext(c); c.wt = c.next ? laneFor(c.b, c.next.turn, c.w) : c.w;
      }
      poseAI(c); return;
    }
    const b = c.b, t = c.t, E = endNode(b, t), ua = toU(b, t, c.s);
    const uStop = b.L - crossHalf(E, b) - LINE_BACK - 2.3;
    let vt = c.cruise;
    // lane change toward wt (one-ways): only when the other lane is clear beside me (other cars and the student);
    // blocked part way over: go back to the nearer lane. No new lane change in the last 20 m before the stop line.
    let dw = 0;
    if (Math.abs(c.wt - c.w) > 0.02) {
      const tgt = Math.sign(c.wt);
      const other = OW.AIS.some(o => o !== c && o.b === b && o.t === t && Math.sign(o.w) === tgt && Math.abs(o.s - c.s) < 11 && (o.phase === 'blk' || o.u > o.path.len - 6));
      const sP = toBlk(b, P.x, P.z);
      const stud = !OW.testGhost && Math.abs(sP[1]) < b.W / 2 + 1 && Math.sign(t * sP[1]) === tgt && Math.abs(sP[0] - c.s) < 11;
      const late = uStop - ua < 20 && Math.sign(c.w) !== tgt;
      if (late && c.next && c.next.turn !== 'S') {     // too late to get into the turn lane: go straight instead (if there is a straight)
        const st = exitsFrom(E, b).find(q => turnBetween(dirOf(b, t), dirOf(q.b, q.dir)) === 'S');
        if (st) { c.next = { b: st.b, t: st.dir, turn: 'S' }; c.wt = c.w >= 0 ? LW : -LW; }
      }
      const aim = other || stud || late ? (c.w >= 0 ? LW : -LW) : c.wt;
      const rate = c.v > 1 ? 0.9 : c.v > 0.2 ? 0.4 : 0;
      dw = clamp(aim - c.w, -rate * dt, rate * dt); if (Math.abs(aim - c.w) > 0.05) c.sig = Math.sign(aim - c.w);
    }
    const dist = uStop - ua;
    if (E.sig) {                 // lights: go on green; on amber only if I can't stop; never on red (no AI turns on red)
      const L = lightFor(E, b.ax);
      if (L === 'G') c.go = c.go || exitClear(c);
      else if (L === 'Y') c.go = c.go && dist < (c.v * c.v) / (2 * 4.5) + 0.5;
      else c.go = false;
      if (!c.go) vt = Math.min(vt, Math.sqrt(2 * 3.0 * Math.max(0, dist)));
    } else if (E.stop) {
      if (!c.go) {
        vt = Math.min(vt, Math.sqrt(2 * 2.8 * Math.max(0, dist)));
        if (dist < 0.5 && c.v < 0.25) {
          c.stopT += dt;
          if (c.stopT > 1.2 && !E.lock && !nodeBusy(E, c) && !studentIn(E) && (!studentNear(E) || studentWaited(E)) && exitClear(c)) c.go = true;
        }
      }
    } else c.go = c.go || exitClear(c);
    if (!c.go) vt = Math.min(vt, Math.sqrt(2 * 3.0 * Math.max(0, dist)));     // wait at the line (or the corner) until I may go
    if (c.next && c.next.turn !== 'S' && ua > uStop - 40) c.sig = c.next.turn === 'L' ? -1 : 1;
    if (c.next && c.next.turn !== 'S' && ua > uStop - 25) vt = Math.min(vt, 7);
    if (!E.stop && !E.sig) vt = Math.min(vt, ua > uStop - 25 ? 6 : vt);
    const f = dirOf(b, t);
    vt = Math.min(vt, aheadLimit(c.x, c.z, headOf(f), obstaclePts(c)));
    move(c, vt, dt);
    c.w += dw;
    const ds = c.v * dt;
    c.yawO = (c.yawO || 0) + ((Math.abs(ds) > 1e-3 ? -Math.atan2(dw, Math.abs(ds)) : 0) - (c.yawO || 0)) * Math.min(1, dt * 5);
    c.s += t * ds;
    if (toU(b, t, c.s) >= uStop - 0.3 && c.go && c.next) {
      if (E.sig && lightFor(E, b.ax) === 'R') OW.stats.aiRed++;
      startTurn(c);
    }
    c.stuckT = c.v < 0.1 ? c.stuckT + dt : 0;
    poseAI(c);
  }
  function spawnSome(n) {
    for (let k = 0; k < 40 && n > 0; k++) {
      const b = pick(BLOCKS), t = b.ow || (Math.random() < 0.5 ? 1 : -1), u = rnd(15, b.L - 30), s = t > 0 ? u : b.L - u;
      const lane = b.ow ? pick([LW, -LW]) : LW, [x, z] = fromBlk(b, s, t * lane);
      if (Math.hypot(x - P.x, z - P.z) < 75) continue;
      if (OW.AIS.some(o => Math.hypot(o.x - x, o.z - z) < 16)) continue;
      if (spawnAI(b, t, s, lane)) n--;
    }
  }
  function stepTraffic(dt) {
    if (OW.noTraffic) return;
    for (const c of OW.AIS) stepAI(c, dt);
    OW.AIS = OW.AIS.filter(c => {
      const far = Math.hypot(c.x - P.x, c.z - P.z) > 90;
      if (c.stuckT > 30 && far) { if (c.node && c.node.lock === c.id) c.node.lock = null; api.removeMesh(c.mesh); dyn = dyn.filter(o => o !== c.mesh); return false; }
      return true;
    });
    if (OW.AIS.length < AI_N && Math.random() < dt * 0.5) spawnSome(1);
  }

  // ---------- the student ----------
  let SN = {}, SAFE = [];
  function locate() {
    // the intersection zone reaches NODE_M past the node square, so a turn is (nearly) finished when you leave it
    const n = nodeIn(P.x, P.z, NODE_M);
    let blk = null, s = 0, d = 0, best = 99;
    if (!n) for (const b of BLOCKS) {
      const [ss, dd] = toBlk(b, P.x, P.z);
      if (ss >= crossHalf(b.a, b) && ss <= b.L - crossHalf(b.b, b) && Math.abs(dd) < b.W / 2 + 2 && Math.abs(dd) < best) { blk = b; s = ss; d = dd; best = Math.abs(dd); }
    }
    SN.node = n;
    if (blk) {
      const dir = dot([Math.sin(P.h), Math.cos(P.h)], blk.f) >= 0 ? 1 : -1;
      if (blk !== SN.blk || dir !== SN.dir) onNewBlock(blk, dir);
      SN.blk = blk; SN.dir = dir; SN.u = toU(blk, dir, s); SN.w = dir * d;
    }
  }
  function onNewBlock(blk, dir) {
    const q = OW.route[OW.k], nx = OW.route[OW.k + 1];
    if (q && q.b === blk && q.dir === dir) return;
    if (nx && nx.b === blk && nx.dir === dir) { OW.k++; return; }
    if (!legal(blk, dir)) return;               // wrong way: the rule puts you back
    const left = Math.max(1, OW.route.length - OW.k - 1);
    const r = planRoute({ b: blk, dir }, left + 1);
    OW.route = OW.route.slice(0, OW.k + 1).concat(r); OW.k++;
    OW.wrong++; SN.nudged = {};
    placeFlag();
    api.msg('New route: follow the GPS', 2.5);
  }
  function mistake(t, w) { return api.mistake(t, w); }
  // after a wrong-way turn: back on the street you came from, stopped behind its stop line (or where you were before a U-turn)
  function wrongWayPose() {
    const E = SN.lastEntry;
    if (E && E.b && legal(E.b, E.t) && SN.u < crossHalf(startNode(SN.blk, SN.dir), SN.blk) + 15) {
      const n = endNode(E.b, E.t), u = E.b.L - crossHalf(n, E.b) - ((n.stop || n.sig) ? LINE_BACK + 1 : 2) - api.carHalf;
      const [x, z] = fromBlk(E.b, toU(E.b, E.t, u), E.t * (Math.abs(E.w) > 0.5 ? E.w : LW));
      return { x, z, h: headOf(dirOf(E.b, E.t)), t: api.now };
    }
    return SN.legalPose;
  }
  function putBack(pose) {
    if (!pose) { for (let k = SAFE.length - 1; k >= 0; k--) if (SAFE[k].t <= api.now - 1.0) { pose = SAFE[k]; break; } }
    if (!pose) pose = SAFE[0];
    if (pose) { SAFE = SAFE.filter(s => s.t <= (pose.t ?? api.now)); Object.assign(P, { x: pose.x, z: pose.z, h: pose.h }); }
    Object.assign(P, { v: 0, wheel: 0, hold: 0, cruise: 0, wasGas: false });
    SN.graceT = api.now + 2; SN.overT = 0; SN.inNode = null; SN.app = null; SN.exitChk = null;
    const me = studentBody(0.5);
    OW.AIS = OW.AIS.filter(c => { if (obb(me, Object.assign(aiBody(c), { hl: 2.6 }))) { if (c.node && c.node.lock === c.id) c.node.lock = null; api.removeMesh(c.mesh); return false; } return true; });
    locate();
  }
  function poseOk() {
    const f = [Math.sin(P.h), Math.cos(P.h)], r = rightOf(f);
    for (const [lx, lz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) if (!onRoad(P.x + f[0] * lz * api.carHalf + r[0] * lx * api.carHW, P.z + f[1] * lz * api.carHalf + r[1] * lx * api.carHW)) return false;
    if (SN.blk && !SN.node && !legal(SN.blk, SN.dir)) return false;
    return true;
  }
  const limitNow = () => LIMIT;

  // cross traffic that a turn on red must yield to
  function redBlocked(n, b, R = 40) {
    for (const c of OW.AIS) {
      if (Math.abs(c.x - n.x) < n.hx + 1.5 && Math.abs(c.z - n.z) < n.hz + 1.5) return true;
      if (c.phase === 'blk' && c.b.ax !== b.ax && endNode(c.b, c.t) === n && c.v > 1) {
        const d = c.b.L - toU(c.b, c.t, c.s) - crossHalf(n, c.b);
        if (d < R) return true;
      }
    }
    return false;
  }

  function rules(dt) {
    const f = [Math.sin(P.h), Math.cos(P.h)], r = rightOf(f);
    for (const [lx, lz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      if (!onRoad(P.x + f[0] * lz * api.carHalf + r[0] * lx * api.carHW, P.z + f[1] * lz * api.carHalf + r[1] * lx * api.carHW)) {
        mistake('HIT THE CURB', 'Your car left the road. Slow down before a turn and steer early.'); putBack(); return true;
      }
    }
    if (api.now >= SN.graceT) {
      const me = studentBody();
      for (const c of OW.AIS) if (obb(me, aiBody(c))) {
        mistake('CRASH', 'You hit another car. Watch the traffic: on a one-way street cars can be beside you in the other lane.'); putBack(); return true;
      }
    }
    // speed
    const sp = Math.round(kmh()); P.spLimit = limitNow();
    if (sp > LIMIT + 3) { SN.overT += dt; if (SN.overT > 1.5) { SN.overT = 0; mistake('SPEEDING', 'The limit here is 50 km/h.'); } } else SN.overT = 0;
    if (!P.belt && !P.beltWarned && Math.abs(P.v) > 1 / 3.6) { P.beltWarned = true; mistake('NO SEATBELT', 'Buckle up (SEATBELT, or K) before the car moves. In Manitoba every driver and passenger must wear a seatbelt.'); }
    if (api.night && !P.lights && Math.abs(P.v) > 1) { SN.darkT += dt; if (SN.darkT > 4) { SN.darkT = 0; mistake('NO HEADLIGHTS', 'At night, turn your headlights on before you drive.'); } } else SN.darkT = 0;
    if (api.rain && P.wiper === 0 && api.drops > 260 && Math.abs(P.v) > 2) { SN.blindT += dt; if (SN.blindT > 5) { SN.blindT = 0; mistake("COULDN'T SEE THE ROAD", 'Rain covered your windshield. Turn on your wipers when it rains.'); } } else SN.blindT = 0;
    if (Math.abs(P.v) < 0.2) SN.stillT = (SN.stillT || 0) + dt; else SN.stillT = 0;
    if (P.signal) SN.sigSeen[P.signal] = api.now;
    // WRONG WAY: on a one-way block, moving against the arrows
    if (SN.blk && !SN.node && !legal(SN.blk, SN.dir) && P.v > 0.3) {
      const st = startNode(SN.blk, SN.dir);
      if (SN.u > crossHalf(st, SN.blk) - 0.5) {
        mistake('WRONG WAY ON A ONE-WAY STREET', 'This street is ONE WAY the other way: look for the ONE WAY arrows and the DO NOT ENTER signs before you turn. Going the wrong way is very dangerous (serious mistake).');
        OW.wrongWay++;
        putBack(wrongWayPose()); return true;
      }
    }
    if (SN.blk && !SN.node && legal(SN.blk, SN.dir)) SN.legalPose = { x: P.x, z: P.z, h: P.h, t: api.now };
    intersections();
    if (SN.blk && !SN.node) laneRules(dt);
    return false;
  }

  function intersections() {
    const b = SN.blk, t = SN.dir;
    if (SN.node && !SN.inNode) {
      SN.inNode = SN.node; SN.entryH = P.h; SN.sigAt = P.signal;
      SN.entry = SN.lastEntry = { b, t, w: SN.w, app: SN.app };
    }
    if (!SN.node && SN.inNode) {               // out the other side
      const n = SN.inNode, E = SN.entry || {}, dh = Math.atan2(Math.sin(P.h - SN.entryH), Math.cos(P.h - SN.entryH));
      const nb = SN.blk, nt = SN.dir;
      let turn = dh > Math.PI / 4 ? 'L' : dh < -Math.PI / 4 ? 'R' : 'S';
      if (E.b && nb && (nb !== E.b || nt !== E.t)) turn = turnBetween(dirOf(E.b, E.t), dirOf(nb, nt));   // from the street you came in on to the one you are on now
      else if (E.b && nb === E.b && nt !== E.t) turn = 'U';
      if ((n.stop || n.sig) && turn !== 'U') {
        const want = turn === 'L' ? -1 : turn === 'R' ? 1 : 0;
        if (SN.sigAt !== want) {
          if (turn === 'S') mistake('SIGNAL ON BUT WENT STRAIGHT', 'Your signal told the other drivers you were turning. Only signal for a turn.');
          else mistake('NO ' + (turn === 'L' ? 'LEFT' : 'RIGHT') + ' SIGNAL', n.sig ? 'Signal before you turn, as you come up to the lights.' : 'Signal before you turn, while you wait at the stop line.');
        }
      }
      const A = E.app;
      if (n.sig && A && A.node === n && A.light === 'R' && E.b && nb) {
        const owToOw = E.b.ow && nb.ow && legal(nb, nt);
        if (turn === 'S') mistake('RAN A RED LIGHT', 'Stop and wait at a red light. Going straight on red is never allowed.');
        else if (turn === 'R') {
          if (!A.stopped) mistake('RIGHT ON RED WITHOUT A FULL STOP', 'You may turn right on a red light only after a full stop at the stop line, and only when it is clear.');
          else if (A.blocked) mistake("DIDN'T YIELD ON A TURN ON RED", 'On a red light you go only when it is clear. Cars with the green light go first.');
          else OW.turnsOnRed++;
        } else if (turn === 'L') {
          if (!owToOw) mistake('RAN A RED LIGHT', 'A left turn on red is allowed only from a one-way street onto a one-way street going left.');
          else if (!A.stopped) mistake('LEFT ON RED WITHOUT A FULL STOP', 'From a one-way onto a one-way you may turn left on red, but only after a FULL STOP at the stop line (0 km/h), and only when it is clear. Same rule as a right on red.');
          else if (A.blocked) mistake("DIDN'T YIELD ON A TURN ON RED", 'On a red light you go only when it is clear. Cars with the green light go first.');
          else OW.turnsOnRed++;
        }
      }
      // lanes for the turn (MPI: left from the left lane of a one-way, right from the right lane)
      if ((turn === 'L' || turn === 'R') && E.b && E.b.ow && legal(E.b, E.t)) {
        if (turn === 'L' && E.w > -0.5) mistake('TURNED FROM THE WRONG LANE', 'On a one-way street, turn left from the LEFT lane (the one closest to the left curb). Move over before the intersection.');
        if (turn === 'R' && E.w < 0.5) mistake('TURNED FROM THE WRONG LANE', 'Turn right from the RIGHT lane (the one closest to the right curb). Move over before the intersection.');
      }
      if ((turn === 'L' || turn === 'R') && nb && nb.ow && legal(nb, nt)) SN.exitChk = { b: nb, t: nt, turn, u: crossHalf(n, nb) + 9 };
      if (turn !== 'S') P.signal = 0;
      SN.inNode = null; SN.app = null; SN.entry = null;
    }
    if (SN.exitChk && SN.blk === SN.exitChk.b && SN.dir === SN.exitChk.t && !SN.node && SN.u >= SN.exitChk.u) {
      const X = SN.exitChk; SN.exitChk = null;
      if (X.turn === 'L' && SN.w > 0.3) mistake('TURNED INTO THE WRONG LANE', 'A left turn onto a one-way street ends in the LEFT lane (closest to the left curb). Change lanes later, with a signal, if you need to.');
      if (X.turn === 'R' && SN.w < -0.3) mistake('TURNED INTO THE WRONG LANE', 'A right turn ends in the RIGHT lane (closest to the right curb). Change lanes later, with a signal, if you need to.');
    } else if (SN.exitChk && (SN.blk !== SN.exitChk.b)) { if (!SN.node) SN.exitChk = null; }
    if (!b || SN.node || !legal(b, t)) return;
    const n = endNode(b, t);
    if (!n.stop && !n.sig) { SN.app = null; return; }
    if (!SN.app || SN.app.node !== n) SN.app = { node: n, stopped: false, crossed: false, light: null, blocked: false };
    const A = SN.app, line = crossHalf(n, b) + LINE_BACK, front = (b.L - SN.u) - api.carHalf - line;
    SN.front = front;
    if (Math.abs(P.v) < 0.15 && front <= 5 && front >= -1.0) A.stopped = true;
    if (n.stop && Math.abs(P.v) < 0.15 && front < -1.0 && front > -2.2 && !A.stopped) { A.stopped = true; mistake('STOPPED PAST THE STOP LINE', 'Stop with the front of your car behind the white line.'); }
    if (n.sig && A.stopped && Math.abs(P.v) > 0.5 && front > 5) A.stopped = false;
    if (!A.crossed && front < -1.0) {
      A.crossed = true;
      if (n.stop) {
        if (!A.stopped) mistake('RAN THE STOP SIGN', 'Come to a full stop (0 km/h) at the stop line every time.');
        else if (nodeBusy(n)) mistake('THE INTERSECTION WAS NOT CLEAR', 'Wait until the other car is all the way through the intersection before you go.');
      } else {
        A.light = lightFor(n, b.ax);
        A.blocked = A.light === 'R' && redBlocked(n, b);
      }
    }
  }

  function laneRules(dt) {
    const b = SN.blk, t = SN.dir, u = SN.u, w = SN.w;
    const nearNode = u < crossHalf(startNode(b, t), b) + 10 || (b.L - u) < crossHalf(endNode(b, t), b) + 8;
    if (!b.ow) {                              // two-way ring: keep right of the yellow line
      if (w < -0.2 && P.v > 1 && !nearNode) { SN.wsT += dt; if (SN.wsT > 1.0) { SN.wsT = 0; mistake('WRONG SIDE OF THE ROAD', 'This street is two-way: stay to the right of the yellow centre line.'); } }
      else SN.wsT = 0;
      SN.lane = 0; return;
    }
    // one-way: stay in one lane, signal lane changes
    if (Math.abs(w) < 0.7 && P.v > 3 && !nearNode) { SN.lineT += dt; if (SN.lineT > 4) { SN.lineT = 0; mistake('DRIVING ON THE LANE LINE', 'Keep your car in the middle of ONE lane. The white dashed line separates two lanes going the same way.'); } }
    else SN.lineT = 0;
    const lane = w > 1.0 ? 1 : w < -1.0 ? -1 : 0;
    if (lane && SN.lane && lane !== SN.lane && SN.laneBlk === b && P.v > 1) {
      const need = lane < 0 ? -1 : 1;
      if (api.now - (SN.sigSeen[need] ?? -99) > 3) mistake('NO SIGNAL CHANGING LANES', 'Check your mirror and blind spot, and signal before you change lanes.');
      OW.laneChanges++;
      // the signal stays on only if your next turn is that way
      const q = OW.route[OW.k], nx = OW.route[OW.k + 1], tr = q && nx ? turnOf(q, nx) : 'S';
      if (P.signal === need && !(tr === (need < 0 ? 'L' : 'R'))) { P.signal = 0; api.msg('Signal off', 1.2); }
    }
    if (lane) { SN.lane = lane; SN.laneBlk = b; }
  }

  // nudge the lights so you usually meet a RED where the route turns left from one-way onto one-way
  function nudgeLights() {
    const q = OW.route[OW.k]; if (!q || !SN.blk || SN.blk !== q.b) return;
    for (let k = OW.k + 1; k < Math.min(OW.route.length, OW.k + 3); k++) {
      const A = OW.route[k - 1], Bq = OW.route[k];
      if (turnKind(A, Bq) !== 'LOR' || SN.nudged[k]) continue;
      if (k - 1 !== OW.k + 1) continue;           // do it while you are one block before the approach block (the lights are far away)
      const n = endNode(A.b, A.dir), dist = (q.b.L - SN.u) + A.b.L;
      if (OW.route.slice(OW.k, k - 1).some(r => endNode(r.b, r.dir) === n)) { SN.nudged[k] = true; continue; }   // the route crosses this node before the turn: leave its lights alone
      if (OW.AIS.some(c => Math.hypot(c.x - n.x, c.z - n.z) < 45)) continue;     // a car near those lights: try again in a moment
      if (SN.node || Math.hypot(P.x - n.x, P.z - n.z) < 110 || endNode(SN.blk, SN.dir) === n) continue;   // you could see it change (or you are about to cross it now)
      SN.nudged[k] = true;
      const T = dist / 10 + 4;                    // about when you get there
      // at arrival, your axis should be about 5 s into its red (z is red from G+Y; x from half+G+Y)
      const half = SIG_G + SIG_Y + SIG_AR;
      const want = ((A.b.ax === 'z' ? SIG_G + SIG_Y : half + SIG_G + SIG_Y) + 5) % SIG_C;
      n.t0 = api.now + T - want;
    }
  }

  // ---------- reset / stop ----------
  const GOAL = 'ONE-WAY STREETS: follow the GPS downtown (about 4 minutes). Inside streets are ONE WAY: two lanes going the same way, a white dashed line between them, no yellow line. ' +
    'Look for the ONE WAY arrows and never pass a DO NOT ENTER sign.' +
    '<small>Turn left from the LEFT lane into the left lane, right from the RIGHT lane. Signal lane changes. From a one-way onto a one-way going left you may turn LEFT ON RED after a full stop, when it is clear (like a right on red). 50 km/h.</small>';
  const flag = (() => {
    const g = new THREE.Group(), B = makeBatch();
    B.add(boxG(0.08, 3.2, 0.08, 0, 1.6, 0), 0xdddddd); B.add(boxG(0.03, 0.7, 1.1, 0, 2.8, 0.55), 0x2ecc71);
    g.add(new THREE.Mesh(B.geometry(), vcMat)); root.add(g); return g;
  })();
  function finishU() { const q = OW.route[OW.route.length - 1]; return q.b.L - crossHalf(endNode(q.b, q.dir), q.b) - 30; }
  function placeFlag() {
    const q = OW.route[OW.route.length - 1], s = toU(q.b, q.dir, finishU());
    const [x, z] = fromBlk(q.b, s, q.dir * (q.b.W / 2 + 1.3)); flag.position.set(x, 0, z);
  }
  const css = document.createElement('style');
  css.textContent = 'body.rrOneWay #rrOv .visit,body.rrOneWay #rrOv .leg,body.rrOneWay #rrMapLeg,body.rrOneWay #rrMapCount{display:none!important}#owLane[hidden],#owHint[hidden]{display:none}';
  document.head.appendChild(css);
  OW.reset = () => {
    OW.active = true; root.visible = true; document.body.classList.add('rrOneWay');
    clearDyn(); OW.AIS = []; OW.stats = { aiWrong: 0, aiRed: 0 };
    for (const n of NODES) { n.t0 = api.now - rnd(0, SIG_C); n.lock = null; n.force = null; }
    const starts = [];
    for (const b of BLOCKS) if (!b.ow) for (const t of [1, -1]) starts.push({ b, dir: t });
    let route = null;
    for (let k = 0; k < 8 && !route; k++) { const r = planRoute(pick(starts), ROUTE_N); if (r.length === ROUTE_N) route = r; }
    OW.route = route; OW.k = 0; OW.wrong = 0; OW.wrongWay = 0; OW.turnsOnRed = 0; OW.laneChanges = 0;
    const first = route[0], startU = crossHalf(startNode(first.b, first.dir), first.b) + 14;
    const [x, z] = fromBlk(first.b, toU(first.b, first.dir, startU), first.dir * LW);
    Object.assign(P, { x, z, h: headOf(dirOf(first.b, first.dir)), v: 0, wheel: 0, lot: false, lotFwd: false, backedOut: true, curb: false });
    SN = { blk: first.b, dir: first.dir, u: startU, w: LW, node: null, inNode: null, app: null, exitChk: null, overT: 0, stillT: 0, graceT: 0, darkT: 0, blindT: 0,
      wsT: 0, lineT: 0, lane: 0, laneBlk: null, sigSeen: {}, nudged: {}, legalPose: { x, z, h: P.h, t: api.now }, front: 99 };
    SAFE = [{ t: api.now, x: P.x, z: P.z, h: P.h }];
    if (!OW.noTraffic) spawnSome(AI_N);
    placeFlag();
    $('goalText').innerHTML = GOAL;
    laneEl(); hintEl();
  };
  OW.stop = () => {
    if (!OW.active && !OW.AIS.length) { root.visible = false; return; }
    OW.active = false; root.visible = false; document.body.classList.remove('rrOneWay'); clearDyn(); OW.AIS = [];
    for (const id of ['owLane', 'owHint']) { const h = $(id); if (h) h.hidden = true; }
  };

  // ---------- every sim step ----------
  OW.step = (dt) => {
    if (P.failed || P.done) return;
    locate();
    nudgeLights();
    stepTraffic(dt);
    if (OW.testGhost) return;
    if (rules(dt)) return;
    const q = OW.route[OW.route.length - 1];
    if (!OW.noAuto && OW.k === OW.route.length - 1 && SN.blk === q.b && SN.dir === q.dir && SN.u + api.carHalf >= finishU()) return finish();
    if (api.now - (SAFE.length ? SAFE[SAFE.length - 1].t : -9) > 0.5 && api.now >= SN.graceT && poseOk()) { SAFE.push({ t: api.now, x: P.x, z: P.z, h: P.h }); if (SAFE.length > 14) SAFE.shift(); }
  };
  function finish() {
    P.done = true;
    const t = Math.round(P.t), n = api.mistakes;
    $('doneText').textContent = 'One-way streets: ' + OW.route.length + ' blocks' + (OW.turnsOnRed ? ', ' + OW.turnsOnRed + ' turn' + (OW.turnsOnRed > 1 ? 's' : '') + ' on red' : '') + (OW.wrong ? ', ' + OW.wrong + ' wrong turn' + (OW.wrong > 1 ? 's' : '') : '') + '. Time ' + Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0') + '.';
    $('doneScore').textContent = n ? 'Finished with ' + n + (n === 1 ? ' mistake' : ' mistakes') + ' (−' + n + (n === 1 ? ' point' : ' points') + ')' : 'Finished with no mistakes (0 points). No rules broken!';
    $('doneScore').classList.toggle('neg', n > 0);
    api.fillList($('doneList')); $('doneList').hidden = !n;
    if (api.levelCard) api.levelCard();
    $('warn').hidden = true; $('mlist').hidden = true; $('done').hidden = false;
    api.beep(660, 0, 0.15, 0.1, 'sine'); api.beep(880, 0.16, 0.25, 0.1, 'sine');
  }
  OW.where = () => {
    if (!OW.active) return 'One-way streets';
    const q = SN.blk;
    return SN.node ? 'One-way streets · ' + (SN.node.sig ? 'traffic lights' : SN.node.stop ? 'all-way stop' : 'corner') : 'One-way streets · block ' + Math.min(OW.k + 1, OW.route.length) + ' (' + (q && q.ow ? 'one-way' : 'two-way') + ')';
  };

  // ---------- HUD ----------
  function hintsOn() {
    const L = String((window.RR_LEVEL && window.RR_LEVEL.level) || '').toLowerCase();
    if (L) return L.startsWith('learn');
    return !api.testMode();
  }
  function mkLine(id, bg) {
    let el = $(id);
    if (!el) {
      const g = $('gps'); if (!g) return null;
      el = document.createElement('div'); el.id = id;
      el.style.cssText = 'order:3;width:100%;margin-top:2px;font-size:10px;line-height:1.15;color:#1b1f24;background:' + bg + ';border-radius:4px;padding:2px 4px;font-weight:700';
      g.insertBefore(el, $('gpsCount'));
    }
    return el;
  }
  const laneEl = () => mkLine('owLane', '#bfe3ff');
  const hintEl = () => mkLine('owHint', '#ffd84a');
  function laneAdvice() {          // the GPS lane line (shown on every difficulty: it is GPS information)
    const q = OW.route[OW.k], nx = OW.route[OW.k + 1];
    if (!q || !nx || SN.node || SN.blk !== q.b || SN.dir !== q.dir) return '';
    const tr = turnOf(q, nx);
    if (q.b.ow && tr === 'L') return 'Left lane for your left turn' + (nx.b.ow ? ', into the left lane' : '');
    if (q.b.ow && tr === 'R') return 'Right lane for your right turn';
    if (!q.b.ow && tr === 'L' && nx.b.ow) return 'Turn left into the LEFT lane of the one-way';
    if (!q.b.ow && tr === 'R' && nx.b.ow) return 'Turn right into the RIGHT lane of the one-way';
    return '';
  }
  function hintNow() {
    const b = SN.blk; if (!b) return '';
    if (SN.node) return '';
    if (!legal(b, SN.dir)) return 'WRONG WAY! This is a one-way street.';
    const q = OW.route[OW.k], nx = OW.route[OW.k + 1], n = endNode(b, SN.dir);
    if (q && nx && SN.blk === q.b && n.sig && SN.front < 45) {
      const L = lightFor(n, b.ax), tr = turnOf(q, nx);
      if (L === 'R' && tr === 'L' && b.ow && nx.b.ow) return 'Red light, left onto a one-way: you MAY turn left on red after a FULL STOP at the line, when it is clear.';
      if (L === 'R' && tr === 'R') return 'Red light: right on red only after a FULL STOP at the line, when it is clear.';
      if (L === 'R') return 'Red light: stop at the white line and wait for green.';
    }
    if (q && nx && SN.blk === q.b) {
      const tr = turnOf(q, nx), nxN = endNode(nx.b, nx.dir);
      if (nx.b.ow && tr !== 'S' && SN.front < 50) return 'Check the ONE WAY arrow: you are turning onto a one-way going ' + (tr === 'L' ? 'left' : 'right') + '.';
      void nxN;
    }
    if (b.ow && Math.abs(SN.w) < 0.8 && P.v > 3) return 'Pick a lane: stay between the lines.';
    return '';
  }
  OW.hud = () => {
    paintLamps();
    $('limit').textContent = LIMIT;
    $('limitBox').classList.remove('school'); $('limitBox').classList.remove('advis');
    const q = OW.route[OW.k], nx = OW.route[OW.k + 1];
    let arrow = '↑', text = 'Follow the road', dist = '', bar = 0;
    if (SN.blk && !legal(SN.blk, SN.dir) && !SN.node) { arrow = '⛔'; text = 'Wrong way: one-way street'; }
    else if (q && SN.blk === q.b && SN.dir === q.dir && !SN.node) {
      const n = endNode(q.b, q.dir), toLine = Math.max(0, Math.round((q.b.L - SN.u) - api.carHalf - crossHalf(n, q.b) - LINE_BACK));
      bar = clamp(SN.u / q.b.L * 100, 0, 100);
      if (!nx) { arrow = '⚑'; text = 'Finish: the green flag on the right'; dist = Math.max(0, Math.round(finishU() - SN.u - api.carHalf)) + ' m'; }
      else {
        const tr = turnOf(q, nx);
        arrow = { S: '↑', L: '↰', R: '↱' }[tr] || '↑';
        const at = n.sig ? ' at the lights' : n.stop ? ' at the stop' : '';
        text = n.sig || n.stop ? { S: 'Go straight', L: 'Turn left', R: 'Turn right' }[tr] + at : 'Follow the road ' + (tr === 'L' ? 'left' : tr === 'R' ? 'right' : '') + ' around the corner';
        dist = toLine + ' m';
      }
    } else if (SN.node && q && nx) { const tr = turnOf(q, nx); arrow = { S: '↑', L: '↰', R: '↱' }[tr] || '↑'; text = { S: 'Go straight', L: 'Turn left', R: 'Turn right' }[tr] || 'Follow the road'; }
    $('gpsArrow').textContent = arrow; $('gpsText').textContent = text; $('gpsDist').textContent = dist; $('gpsBar').style.width = bar + '%';
    $('gpsCount').textContent = 'One-way streets · block ' + Math.min(OW.k + 1, OW.route.length) + ' of ' + OW.route.length;
    const le = laneEl(); if (le) { const s = P.done ? '' : laneAdvice(); OW.laneText = s; if (le.textContent !== s) le.textContent = s; le.hidden = !s; }
    const he = hintEl(); if (he) { const h = hintsOn() && !P.done ? hintNow() : ''; OW.hintText = h; if (he.textContent !== h) he.textContent = h; he.hidden = !h; }
  };

  // ---------- MAP ----------
  const prevMap = window.RR_COUNTRY_MAP;
  window.RR_COUNTRY_MAP = (g, side, ov) => {
    if (!OW.active) return prevMap ? prevMap(g, side, ov) : false;
    const x0 = X0 - 40, z0 = Z0 - 40, span = Math.max(BX, BZ) * 3 + 80, k = side / span;
    const at = (x, z) => [(x - x0) * k, (z - z0) * k];
    g.fillStyle = '#3d5a2e'; g.fillRect(0, 0, side, side);
    for (const b of BLOCKS) {
      const [ax, az] = at(b.a.x, b.a.z), [bx, bz] = at(b.b.x, b.b.z);
      g.strokeStyle = b.ow ? '#6b6f76' : '#8a8e95'; g.lineWidth = Math.max(4, b.W * k * 1.8); g.lineCap = 'round';
      g.beginPath(); g.moveTo(ax, az); g.lineTo(bx, bz); g.stroke();
      if (b.ow) {        // one-way arrow
        const D = dirOf(b, b.ow), [mx, mz] = at((b.a.x + b.b.x) / 2, (b.a.z + b.b.z) / 2), a = side * 0.025;
        g.fillStyle = '#fff'; g.beginPath(); g.moveTo(mx + D[0] * a, mz + D[1] * a); g.lineTo(mx - D[0] * a + D[1] * a * 0.6, mz - D[1] * a - D[0] * a * 0.6); g.lineTo(mx - D[0] * a - D[1] * a * 0.6, mz - D[1] * a + D[0] * a * 0.6); g.closePath(); g.fill();
      }
    }
    for (const n of NODES) if (n.sig) { const [x, z] = at(n.x, n.z); g.fillStyle = '#f2c230'; g.beginPath(); g.arc(x, z, side * 0.01, 0, 7); g.fill(); }
    g.strokeStyle = '#4da3ff'; g.lineWidth = Math.max(3, side * 0.012); g.beginPath();
    OW.route.forEach((q, i) => { const a = startNode(q.b, q.dir), e = endNode(q.b, q.dir), [px, pz] = at(a.x, a.z), [ex, ez] = at(e.x, e.z); if (i === 0) g.moveTo(px, pz); g.lineTo(ex, ez); });
    g.stroke();
    { const [fx, fz] = at(flag.position.x, flag.position.z); g.fillStyle = '#2ecc71'; g.beginPath(); g.arc(fx, fz, side * 0.014, 0, 7); g.fill(); }
    { const [x, y] = at(P.x, P.z); g.save(); g.translate(x, y); g.rotate(-P.h + Math.PI); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, -side * 0.025); g.lineTo(side * 0.016, side * 0.018); g.lineTo(-side * 0.016, side * 0.018); g.closePath(); g.fill(); g.restore(); }
    g.fillStyle = '#cfd8e3'; g.font = '600 ' + Math.round(side * 0.026) + 'px system-ui,sans-serif'; g.textAlign = 'left'; g.fillText('Arrows = one-way, dots = lights, blue = route', side * 0.03, side - side * 0.03);
    return true;
  };

  document.querySelectorAll('[data-ow]').forEach(bt => bt.addEventListener('click', () => { api.start(); bt.blur(); }));

  // ---------- tests ----------
  OW.state = () => SN;
  OW.lightFor = lightFor; OW.lightTimeLeft = lightTimeLeft; OW.locate = locate; OW.turnOf = turnOf; OW.turnKind = turnKind; OW.planRoute = planRoute;
  OW.endNode = endNode; OW.startNode = startNode; OW.crossHalf = crossHalf; OW.dirOf = dirOf; OW.LW = LW; OW.LINE_BACK = LINE_BACK; OW.exitsFrom = exitsFrom;
  OW.redBlocked = redBlocked; OW.spawnAI = spawnAI; OW.clearTraffic = () => { for (const c of OW.AIS) api.removeMesh(c.mesh); OW.AIS = []; dyn = []; for (const n of NODES) n.lock = null; };
  OW.blockOf = (i, j, ax) => BLOCKS.find(b => b.ax === ax && b.a.i === i && b.a.j === j);
  OW.inBox = (x, z) => x >= -1300 && x <= -300 && z >= -3000 && z <= -2200;
  OW.place = (b, dir, u, w) => {
    const [x, z] = fromBlk(b, toU(b, dir, u), dir * w);
    Object.assign(P, { x, z, h: headOf(dirOf(b, dir)), v: 0, wheel: 0 });
    SAFE = [{ t: api.now, x: P.x, z: P.z, h: P.h }]; SN.graceT = api.now + 0.5; SN.inNode = null; SN.app = null; SN.exitChk = null; SN.legalPose = { x, z, h: P.h, t: api.now };
    locate();
  };
  OW.setRoute = (r) => { OW.route = r; OW.k = 0; SN.nudged = {}; placeFlag(); };
  OW.snap = (x, z, height = 60, w = 1200, h = 800, tilt = 0) => {
    const r = api.renderer, cam = new THREE.PerspectiveCamera(55, w / h, 1, 2000);
    cam.position.set(x, height, z + 0.01 + tilt); cam.lookAt(x, 0, z);
    const fog = scene.fog, size = new THREE.Vector2(); r.getSize(size);
    scene.fog = null; r.setScissorTest(false); r.setSize(w, h, false); r.setViewport(0, 0, w, h);
    paintLamps(); r.render(scene, cam);
    const url = r.domElement.toDataURL('image/png');
    scene.fog = fog; r.setSize(size.x, size.y, false);
    return url;
  };
  window.RR_ONEWAY = OW;
  return OW;
}
