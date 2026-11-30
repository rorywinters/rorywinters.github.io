// ==========================================================
//  ROAD READY - NARROW STREETS - V1
//  Course: 'Residential: narrow streets' (?course=narrow, SCENARIO = 'narrow').
//  An older Winnipeg-style neighbourhood in its own map box (x 1500 to 2600, z -3000 to -2200;
//  streets x 1600 to 2050, z -2900 to -2640, ground x 1500 to 2150, z -3000 to -2540):
//  4 x 3 grid of residential streets, 50 km/h, a 30 km/h PLAYGROUND ZONE beside a park,
//  houses, a few front driveways (most houses use the back lane), boulevard elms, fire
//  hydrants, all-way stops. NO centre lines. Three street widths:
//   'one'  (6.8 m curb to curb): cars parked on ONE side. Only one moving car fits beside them.
//   'both' (8.6 m): cars parked on BOTH sides. One car fits down the middle.
//   'wide' (10 m): a normal street: two cars can meet. Cyclist, car pulling out.
//  Each drive: a random GPS route of 9 blocks (about 4 minutes), parked cars re-placed:
//  long unbroken rows or rows with GAPS (empty spaces you can pull into), driveways and
//  hydrants (no parking there). On the route, one-sided streets are set up so that you
//  meet oncoming cars with YOUR side blocked and with THEIR side blocked.
//  ONCOMING AI CARS (one or two per block) turn into your block from the far end and follow
//  the same rule as you:
//   - the driver whose side is blocked by parked cars yields: waits in a gap on their side
//     (or before the parked cars), pulled toward the curb, and flashes the headlights;
//   - both sides blocked: the first car into the narrow part goes, the other waits at a gap;
//   - a driver already in the narrow part keeps going;
//   - sometimes a RUDE driver comes through anyway: slow down, pull right and stop.
//     (A car stuck nose to nose for a while backs up to a gap on its own side.)
//  Also: a ball and a child between parked cars, a person stepping out between cars, a car
//  door opening, a parked car signalling and pulling out, a cyclist coming out of a driveway.
//  Learner helper: a small hint in the GPS box when a meet is coming up (off on Standard /
//  Road test: see hintsOn()).
//  MISTAKES (through sim.js mistake(): -1 point, same one not recounted for 6 s):
//   DIDN'T YIELD (your side blocked) · FORCED A STANDOFF (both sides, they were in first) ·
//   STOPPED WHERE NO ONE CAN PASS · WAITED IN THE INTERSECTION · BLOCKED A DRIVEWAY ·
//   TOO CLOSE TO PARKED CARS · TOO FAST BESIDE PARKED CARS · TOO FAR LEFT ·
//   NO SIGNAL PULLING OUT · DIDN'T SLOW FOR A CHILD · TOO CLOSE TO A CYCLIST ·
//   HIT A PARKED CAR / CLIPPED A MIRROR / CRASH / HIT AN OPEN CAR DOOR / YOU HIT A PERSON /
//   HIT A CYCLIST / HIT THE CURB (put back) · SPEEDING (50, playground 30) · RAN THE STOP SIGN ·
//   STOPPED PAST THE STOP LINE · THE INTERSECTION WAS NOT CLEAR · NO LEFT/RIGHT SIGNAL ·
//   SIGNAL ON BUT WENT STRAIGHT · NO HEADLIGHTS · COULDN'T SEE THE ROAD.
//  sim.js calls makeNarrowStreets(api) once (hooks marked 'NARROW'), then:
//   NS.reset() / NS.stop() from reset(), NS.step(dt) every sim step while NS.active,
//   NS.hud() after hud(), NS.where() for the mistakes list. window.RR_NARROW = NS (tests).
//  Units: metres, seconds. x = east, z = south, y = up (same as sim.js).
//
//  SOURCES (MPI Driver's Handbook, https://apps.mpi.mb.ca/comms/drivershandbook/ ; written
//  from memory, no web access while building; every 'CHECK:' needs Rory to confirm):
//   - Sharing the road / Passing and being passed: you may only move left of the centre of
//     the road to get past something when the way is clear; the driver who must leave their
//     own side to get past an obstruction (parked cars) yields to oncoming traffic.
//     CHECK: the handbook's exact wording for narrow streets with parked cars (it may only be
//     covered by the general 'keep right / pass only when clear' rules and the Highway
//     Traffic Act rule about driving left of centre).
//   - 'Both sides blocked: first one into the narrow part goes, a car already in it keeps
//     going' is common courtesy taught by driving schools. CHECK: not a handbook rule.
//   - Lane position / Parked vehicles: leave about a door's width (about 1 m) beside parked
//     cars and watch for doors opening and people stepping out. CHECK: the number (1 m).
//   - Signalling: signal before you move sideways (pulling away from the curb / out of a gap).
//     CHECK: whether Manitoba expects a signal when pulling back out of a gap you waited in.
//   - Pedestrians / Children: a ball in the street means a child may follow: slow down.
//   - Cyclists: give at least 1 m when passing a cyclist. CHECK: 1 m at 50 km/h or less (and
//     whether it is in the Highway Traffic Act or only advice in the handbook).
//   - Speed: 50 km/h in cities unless posted. Playground zones 30 km/h.
//     CHECK: Manitoba playground zone hours (the sign here says 7:00-21:00 every day).
//   - Intersections / Stop signs: full stop at the line, signal turns. All-way stops.
//     CHECK: the plate on a 3-leg all-way stop (here 'ALL-WAY').
//   - Parking: no parking within 3 m of a hydrant, across a driveway, or within about 9 m of
//     an intersection. CHECK: the exact distances in the handbook / Winnipeg by-law.
//   - Flashing headlights to say 'go ahead' is not a legal signal. CHECK: the handbook's advice.
// ==========================================================
import * as THREE from 'three';

export function makeNarrowStreets(api) {
  const { scene, P } = api;
  const $ = (id) => document.getElementById(id);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const rightOf = (d) => [-d[1], d[0]];
  const leftOf = (d) => [d[1], -d[0]];
  const kmh = () => Math.abs(P.v) * 3.6;

  // ---------- layout ----------
  // map box agreed with the other courses: x 1500..2600, z -3000..-2200 (NS.inBox tests exactly that box)
  const X0 = 1600, Z0 = -2900, BX = 150, BZ = 130, NI = 4, NJ = 3;
  const W_EW = [10.0, 8.6, 6.8];          // avenues (east-west), by row j
  const W_NS = [6.8, 10.0, 8.6, 6.8];     // streets (north-south), by column i
  const CLS = (w) => (w >= 9.5 ? 'wide' : w >= 8 ? 'both' : 'one');
  const LIMIT = 50, PLAY_LIMIT = 30, FILLET = 5, PARK_W = 2.2, NARROW_FREE = 5.2, MIN_GAP = 9.5, ROUTE_N = 9;
  const PCW = 0.89;                       // parked car half width (body, without mirrors)
  const CRUISE = 8.0, NARROW_V = 6.0;     // AI speeds (m/s)

  const NODES = [], BLOCKS = [];
  for (let j = 0; j < NJ; j++) for (let i = 0; i < NI; i++)
    NODES.push({ id: NODES.length, i, j, x: X0 + i * BX, z: Z0 + j * BZ, hx: W_NS[i] / 2, hz: W_EW[j] / 2, blocks: [], legs: {} });
  const nodeAt = (i, j) => NODES.find(n => n.i === i && n.j === j);
  function addBlock(a, b, ax) {
    const f = ax === 'x' ? [1, 0] : [0, 1], r = rightOf(f);
    const W = ax === 'x' ? W_EW[a.j] : W_NS[a.i];
    const blk = { id: BLOCKS.length, a, b, ax, f, r, W, L: ax === 'x' ? BX : BZ, cls: CLS(W), A: [a.x, a.z],
      cars: [], occ: { 1: [], '-1': [] }, runs: { 1: [], '-1': [] }, str: [], drive: { 1: [], '-1': [] }, hyd: {}, houses: { 1: [], '-1': [] }, play: false, grp: ax === 'x' ? 'j' + a.j : 'i' + a.i };
    BLOCKS.push(blk); a.blocks.push(blk); b.blocks.push(blk);
    a.legs[ax === 'x' ? 'E' : 'S'] = blk; b.legs[ax === 'x' ? 'W' : 'N'] = blk;
  }
  for (let j = 0; j < NJ; j++) for (let i = 0; i < NI - 1; i++) addBlock(nodeAt(i, j), nodeAt(i + 1, j), 'x');
  for (let i = 0; i < NI; i++) for (let j = 0; j < NJ - 1; j++) addBlock(nodeAt(i, j), nodeAt(i, j + 1), 'z');
  NODES.forEach(n => { n.stop = n.blocks.length >= 3; });
  const PARK_BLK = BLOCKS.find(b => b.ax === 'x' && b.a.j === 1 && b.a.i === 1);   // the playground zone (park on its north side)
  PARK_BLK.play = true;
  const legKey = (v) => (Math.abs(v[0]) > 0.5 ? (v[0] > 0 ? 'E' : 'W') : (v[1] > 0 ? 'S' : 'N'));
  const crossHalf = (n, b) => (b.ax === 'x' ? n.hx : n.hz);        // half width of the street crossing block b at node n
  const toBlk = (b, x, z) => { const dx = x - b.A[0], dz = z - b.A[1]; return [dx * b.f[0] + dz * b.f[1], dx * b.r[0] + dz * b.r[1]]; };
  const fromBlk = (b, s, d) => [b.A[0] + b.f[0] * s + b.r[0] * d, b.A[1] + b.f[1] * s + b.r[1] * d];
  const toU = (b, t, s) => (t > 0 ? s : b.L - s);                    // block s -> distance along travel direction t
  const endNode = (b, t) => (t > 0 ? b.b : b.a), startNode = (b, t) => (t > 0 ? b.a : b.b);
  const headOf = (v) => Math.atan2(v[0], v[1]);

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

  // ---------- static scene: everything merged into a few meshes ----------
  const root = new THREE.Group(); root.name = 'narrowStreets'; scene.add(root);
  const COL = { road: 0x3d3f44, curb: 0xd6d3c8, walk: 0xb9b7ae, drive: 0xa9a79e, trunk: 0x6b4a2e, white: 0xf2f2f2, post: 0x8a8f96, hyd: 0xc0392b, park: 0x6aa04f, sand: 0xd9c38f };
  const HOUSE = [0xd9c9a3, 0xa9c2d6, 0xe3e1da, 0xc98f6e, 0x9fb99a, 0xd6b2b2, 0xb8b0d9, 0xefe0b0, 0xc4b59a, 0x9aa6ad];
  const ROOF = [0x5a3f36, 0x4a4a4f, 0x6b4f3a, 0x3f4650];
  const LEAF = [0x3f7a35, 0x4a8a3c, 0x366b2e, 0x527f3a];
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
      get count() { return pos.length / 3; },
    };
  }
  const vcMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide });
  const boxG = (w, h, d, x, y, z, ry = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (ry) g.rotateY(ry); return g.translate(x, y, z); };
  const flatG = (pts, y) => {                       // flat shape on the ground from [x, z] points
    const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
    return new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2).translate(0, y, 0);
  };
  // a box laid along block b: s0..s1 along, d0..d1 across, y0..y1 high
  const blkBox = (b, s0, s1, d0, d1, y0, y1) => {
    const [x, z] = fromBlk(b, (s0 + s1) / 2, (d0 + d1) / 2);
    return b.ax === 'x' ? boxG(s1 - s0, y1 - y0, Math.abs(d1 - d0), x, (y0 + y1) / 2, z) : boxG(Math.abs(d1 - d0), y1 - y0, s1 - s0, x, (y0 + y1) / 2, z);
  };
  const S = makeBatch(), signFaces = new Map();   // sign material -> batch of textured quads
  function signQuad(mat, w, h, x, y, z, ry) {
    if (!signFaces.has(mat)) signFaces.set(mat, []);
    signFaces.get(mat).push(new THREE.PlaneGeometry(w, h).rotateY(ry).translate(x, y, z));
  }
  // a sign on a post at (x, z), facing traffic travelling in direction dv (like sim.js sign())
  function signAt(x, z, dv, mat, w, h, y = 2.2, plate = null, pw = 0, ph = 0) {
    const ry = Math.atan2(-dv[0], -dv[1]), fx = Math.sin(ry), fz = Math.cos(ry);
    S.add(boxG(0.08, y + h / 2, 0.08, x - fx * 0.04, (y + h / 2) / 2, z - fz * 0.04), COL.post);
    S.add(boxG(w * 0.96, h * 0.96, 0.02, x - fx * 0.02, y, z - fz * 0.02, ry), COL.post);
    signQuad(mat, w, h, x + fx * 0.012, y, z + fz * 0.012, ry);
    if (plate) { signQuad(plate, pw, ph, x + fx * 0.012, y - h / 2 - ph / 2 - 0.05, z + fz * 0.012, ry); S.add(boxG(pw * 0.98, ph * 0.98, 0.02, x - fx * 0.02, y - h / 2 - ph / 2 - 0.05, z - fz * 0.02, ry), COL.post); }
  }
  const tex = (w, h, draw) => api.canvasTex(w, h, draw);
  const sMat = (t) => new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide });
  const NSIGN = {
    stop: api.SIGN.stop, way4: api.SIGN.way4, max50: api.SIGN.max50,
    allway: sMat(tex(256, 96, (g, w, h) => { g.fillStyle = '#c4161c'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(8, 8, w - 16, h - 16);
      g.fillStyle = '#c4161c'; g.font = 'bold 52px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ALL-WAY', w / 2, h / 2 + 3); })),
    // Manitoba-style playground zone sign (CHECK): white board, fluorescent yellow-green diamond with a child and a ball, MAXIMUM 30 km/h, hours
    play: sMat(tex(256, 448, (g, w, h) => {
      g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
      const cx = w / 2, cy = 108, R = 92;
      g.fillStyle = '#111'; g.beginPath(); g.moveTo(cx, cy - R); g.lineTo(cx + R, cy); g.lineTo(cx, cy + R); g.lineTo(cx - R, cy); g.closePath(); g.fill();
      g.fillStyle = '#c8e81e'; g.beginPath(); g.moveTo(cx, cy - R + 9); g.lineTo(cx + R - 9, cy); g.lineTo(cx, cy + R - 9); g.lineTo(cx - R + 9, cy); g.closePath(); g.fill();
      g.fillStyle = '#111'; g.beginPath(); g.arc(cx - 6, cy - 44, 11, 0, 7); g.fill(); g.fillRect(cx - 14, cy - 32, 18, 36);
      g.lineWidth = 7; g.strokeStyle = '#111'; g.beginPath(); g.moveTo(cx - 8, cy + 2); g.lineTo(cx - 22, cy + 36); g.moveTo(cx - 2, cy + 2); g.lineTo(cx + 10, cy + 36);
      g.moveTo(cx - 12, cy - 26); g.lineTo(cx - 32, cy - 6); g.moveTo(cx + 2, cy - 26); g.lineTo(cx + 22, cy - 14); g.stroke();
      g.beginPath(); g.arc(cx + 34, cy + 26, 13, 0, 7); g.fill();
      g.textAlign = 'center'; g.font = 'bold 30px Arial'; g.fillText('MAXIMUM', cx, 238); g.font = 'bold 100px Arial'; g.fillText('30', cx, 336);
      g.font = 'bold 26px Arial'; g.fillText('km/h', cx, 366); g.font = 'bold 22px Arial'; g.fillText('7:00 - 21:00', cx, 404); g.fillText('PLAYGROUND', cx, 430);
    })),
  };

  // ground
  { const g = new THREE.Mesh(new THREE.PlaneGeometry(BX * 3 + 200, BZ * 2 + 200), new THREE.MeshStandardMaterial({ color: 0x5f8f45, roughness: 0.9 }));
    g.rotation.x = -Math.PI / 2; g.position.set(X0 + BX * 1.5, -0.02, Z0 + BZ); root.add(g); }
  // roads, node squares, fillets
  for (const b of BLOCKS) S.add(blkBox(b, 0, b.L, -b.W / 2, b.W / 2, 0, 0.02), COL.road);
  for (const n of NODES) {
    S.add(boxG(n.hx * 2, 0.02, n.hz * 2, n.x, 0.01, n.z), COL.road);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      if (!(n.legs[sx > 0 ? 'E' : 'W'] && n.legs[sz > 0 ? 'S' : 'N'])) continue;
      const x0 = n.x + sx * n.hx, z0 = n.z + sz * n.hz, cx = n.x + sx * (n.hx + FILLET), cz = n.z + sz * (n.hz + FILLET);
      const pts = [[x0, z0]];          // the paved corner: from the square's corner, round the curb arc (centred on cx, cz)
      for (let k = 0; k <= 8; k++) { const a = k / 8 * Math.PI / 2; pts.push([cx - sx * FILLET * Math.sin(a), cz - sz * FILLET * Math.cos(a)]); }
      S.add(flatG(pts, 0.02), COL.road);
      for (let k = 0; k < 8; k++) {                  // curb round the corner
        const a0 = k / 8 * Math.PI / 2, a1 = (k + 1) / 8 * Math.PI / 2, am = (a0 + a1) / 2, R = FILLET + 0.08;
        const px = cx - sx * R * Math.sin(am), pz = cz - sz * R * Math.cos(am);
        S.add(boxG(0.16, 0.15, R * (a1 - a0) + 0.05, px, 0.075, pz, Math.atan2(sx * Math.cos(am), -sz * Math.sin(am))), COL.curb);
      }
    }
    // a side with no street: curb straight across the square
    for (const [key, v] of [['E', [1, 0]], ['W', [-1, 0]], ['S', [0, 1]], ['N', [0, -1]]]) {
      if (n.legs[key]) continue;
      if (v[0]) S.add(boxG(0.16, 0.15, n.hz * 2 + 0.3, n.x + v[0] * (n.hx + 0.08), 0.075, n.z), COL.curb);
      else S.add(boxG(n.hx * 2 + 0.3, 0.15, 0.16, n.x, 0.075, n.z + v[1] * (n.hz + 0.08)), COL.curb);
    }
  }
  // along every block side: curb, boulevard trees, sidewalk, houses, driveways, a hydrant
  for (const b of BLOCKS) {
    for (const sg of [1, -1]) {
      const side = [b.r[0] * sg, b.r[1] * sg];
      const fA = !!b.a.legs[legKey(side)], fB = !!b.b.legs[legKey(side)];
      const hA = crossHalf(b.a, b), hB = crossHalf(b.b, b);
      const contA = !!b.a.legs[legKey([-b.f[0], -b.f[1]])], contB = !!b.b.legs[legKey(b.f)];
      const c0 = fA ? hA + FILLET : contA ? 0 : -hA - 0.16, c1 = fB ? b.L - hB - FILLET : contB ? b.L : b.L + hB + 0.16;
      const e = b.W / 2;
      S.add(blkBox(b, c0, c1, sg * e, sg * (e + 0.16), 0, 0.15), COL.curb);
      const w0 = fA ? hA + 3 : contA ? 0 : -hA - 4.5, w1 = fB ? b.L - hB - 3 : contB ? b.L : b.L + hB + 4.5;
      S.add(blkBox(b, w0, w1, sg * (e + 3), sg * (e + 4.5), 0, 0.12), COL.walk);
      // houses (the park replaces them on the north side of the playground block)
      const park = b.play && sg === -1;
      const lo = hA + 22, hi = b.L - hB - 22;
      if (!park) {
        let s = lo + rnd(0, 2);
        while (s < hi - 7) {
          const w = rnd(7.5, 10), dpt = rnd(8, 11), ht = rnd(4.5, 7.5);
          if (s + w > hi + 1) break;
          const drive = Math.random() < 0.24 && s + w + 4.2 < hi;
          const sc = s + w / 2, d0 = sg * (e + 11), d1 = sg * (e + 11 + dpt);
          S.add(blkBox(b, s, s + w, d0, d1, 0, ht), pick(HOUSE));
          const [hx, hz] = fromBlk(b, sc, (d0 + d1) / 2), r = Math.max(w, dpt) * 0.74;
          const roof = new THREE.ConeGeometry(r, 2.8, 4).rotateY(Math.PI / 4);
          roof.scale(b.ax === 'x' ? w / Math.max(w, dpt) : dpt / Math.max(w, dpt), 1, b.ax === 'x' ? dpt / Math.max(w, dpt) : w / Math.max(w, dpt));
          S.add(roof.translate(hx, ht + 1.4, hz), pick(ROOF));
          S.add(blkBox(b, sc - 0.7, sc + 0.7, sg * (e + 4.5), sg * (e + 11), 0, 0.1), COL.walk);    // front walk
          b.houses[sg].push([s, s + w]);
          if (drive) {                                // a front driveway beside the house
            const ds = s + w + 2.1;
            S.add(blkBox(b, ds - 1.6, ds + 1.6, sg * (e + 0.1), sg * (e + 11 + dpt * 0.6), 0, 0.13), COL.drive);
            b.drive[sg].push([ds - 1.6 - 0.6, ds + 1.6 + 0.6, ds]);
            s += w + 4.2 + rnd(1.5, 3);
          } else s += w + rnd(2.2, 3.6);
        }
      } else {
        S.add(blkBox(b, lo - 10, hi + 10, sg * (e + 5), sg * (e + 40), 0, 0.03), COL.park);
        S.add(blkBox(b, b.L / 2 - 9, b.L / 2 + 9, sg * (e + 12), sg * (e + 26), 0, 0.05), COL.sand);
        const pc = [0xe74c3c, 0x2e86de, 0xf1c40f];
        for (let k = 0; k < 3; k++) {                // play structure: towers, a deck, a slide
          const s0 = b.L / 2 - 6 + k * 5;
          S.add(blkBox(b, s0, s0 + 2.2, sg * (e + 16), sg * (e + 18.2), 0, 2.6), pc[k]);
          S.add(blkBox(b, s0 - 0.2, s0 + 2.4, sg * (e + 15.8), sg * (e + 18.4), 2.6, 3.4), 0xd35400);
        }
        S.add(blkBox(b, b.L / 2 - 6, b.L / 2 + 6, sg * (e + 16.6), sg * (e + 17.6), 1.6, 1.8), 0x27ae60);
        S.add(blkBox(b, b.L / 2 + 9, b.L / 2 + 13, sg * (e + 16.4), sg * (e + 17.4), 0, 1.2), 0x2e86de);   // slide
        for (const s of [lo - 10, hi + 10]) S.add(blkBox(b, s - 0.05, s + 0.05, sg * (e + 5), sg * (e + 40), 0, 1.1), 0x707a80);
      }
      // hydrant (no parking 3 m each side: CHECK)
      let hs = b.L / 2 + rnd(-25, 25);
      for (let t = 0; t < 8 && b.drive[sg].some(([a, c]) => hs > a - 4 && hs < c + 4); t++) hs = b.L / 2 + rnd(-30, 30);
      b.hyd[sg] = hs;
      { const [x, z] = fromBlk(b, hs, sg * (e + 0.7)); S.add(new THREE.CylinderGeometry(0.16, 0.2, 0.75, 8).translate(x, 0.37, z), COL.hyd); S.add(new THREE.SphereGeometry(0.17, 8, 6).translate(x, 0.78, z), COL.hyd); }
      // boulevard elms
      for (let s = (fA ? hA + 8 : 6) + rnd(0, 3); s < (fB ? b.L - hB - 8 : b.L - 6); s += rnd(10.5, 13)) {
        if (b.drive[sg].some(([a, c]) => s > a - 1.5 && s < c + 1.5) || Math.abs(s - hs) < 2) continue;
        const [x, z] = fromBlk(b, s, sg * (e + 1.6)), th = rnd(3.4, 4.6), rr = rnd(2.6, 3.6);
        S.add(boxG(0.36, th, 0.36, x, th / 2, z), COL.trunk);
        S.add(new THREE.IcosahedronGeometry(rr, 0).scale(1, 0.8, 1).translate(x, th + rr * 0.55, z), pick(LEAF));
      }
    }
    // a stop line on the right half before each all-way stop
    for (const t of [1, -1]) {
      const n = endNode(b, t); if (!n.stop) continue;
      const sl = crossHalf(n, b) + 2.0, s = t > 0 ? b.L - sl : sl;
      S.add(blkBox(b, s - 0.2, s + 0.2, t > 0 ? 0 : -b.W / 2 + 0.2, t > 0 ? b.W / 2 - 0.2 : 0, 0.02, 0.035), COL.white);
    }
  }
  // corner houses (one per corner) and back-lane garages are left out to keep it light
  for (const n of NODES) for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const ex = n.x + sx * (n.hx + 16.5), ez = n.z + sz * (n.hz + 16.5);
    if (PARK_BLK && Math.abs(ez - (PARK_BLK.A[1] - PARK_BLK.W / 2 - 20)) < 22 && ex > PARK_BLK.A[0] - 20 && ex < PARK_BLK.A[0] + PARK_BLK.L + 20) continue;
    const ht = rnd(4.5, 7);
    S.add(boxG(10, ht, 10, ex, ht / 2, ez), pick(HOUSE));
    S.add(new THREE.ConeGeometry(7.4, 2.8, 4).rotateY(Math.PI / 4).translate(ex, ht + 1.4, ez), pick(ROOF));
  }
  // signs: all-way stops, playground zone, 50 at the edges of the zone
  for (const b of BLOCKS) for (const t of [1, -1]) {
    const n = endNode(b, t), F = [b.f[0] * t, b.f[1] * t], R = rightOf(F);
    if (n.stop) {
      const back = crossHalf(n, b) + 1.4, lat = b.W / 2 + 1.1;
      const x = n.x - F[0] * back + R[0] * lat, z = n.z - F[1] * back + R[1] * lat;
      signAt(x, z, F, NSIGN.stop, 0.75, 0.75, 2.2, n.blocks.length >= 4 ? NSIGN.way4 : NSIGN.allway, 0.6, 0.23);
    }
    if (b.play) {
      const st = startNode(b, t), s0 = crossHalf(st, b) + 6, s = t > 0 ? s0 : b.L - s0;
      const [x, z] = fromBlk(b, s, t * (b.W / 2 + 1.1));
      signAt(x, z, F, NSIGN.play, 0.8, 1.4, 2.4);
      const s1 = t > 0 ? b.L + crossHalf(b.b, b) + 8 : -crossHalf(b.a, b) - 8;      // after the zone: back to 50
      const [x1, z1] = fromBlk(b, s1, t * (b.W / 2 + 1.1));
      signAt(x1, z1, F, NSIGN.max50, 0.6, 0.8, 2.3);
    }
  }
  root.add(new THREE.Mesh(S.geometry(), vcMat));
  for (const [mat, list] of signFaces) {
    const pos = [], uv = [], nor = [];
    for (const g of list) { const q = g.toNonIndexed(); pos.push(...q.attributes.position.array); uv.push(...q.attributes.uv.array); nor.push(...q.attributes.normal.array); q.dispose(); g.dispose(); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    root.add(new THREE.Mesh(geo, mat));
  }

  // ---------- parked cars: one instanced 'lite' car, two meshes (painted, dark) per street ----------
  const parkedGeo = (() => {
    const paint = makeBatch(), dark = makeBatch(), L2 = 2.2;
    paint.add(boxG(1.78, 0.55, 4.4, 0, 0.62, 0), 0xffffff);
    paint.add(boxG(1.46, 0.05, 1.12, 0, 1.43, -0.23), 0xffffff);                    // roof
    for (const sx of [-1, 1]) paint.add(boxG(0.08, 0.11, 0.17, sx * 0.97, 1.02, 0.93), 0xffffff);   // mirrors
    const cab = [[-1.45, 0.9], [-0.78, 1.42], [0.32, 1.42], [1.05, 0.9]], sh = new THREE.Shape();
    cab.forEach(([z, y], i) => (i ? sh.lineTo(z, y) : sh.moveTo(z, y)));
    const cg = new THREE.ExtrudeGeometry(sh, { depth: 1.5, bevelEnabled: false }); cg.deleteAttribute('uv'); cg.rotateY(-Math.PI / 2); cg.translate(0.75, 0, 0);
    dark.add(cg, 0x1e2b38);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) dark.add(new THREE.CylinderGeometry(0.33, 0.33, 0.24, 10).rotateZ(Math.PI / 2).translate(sx * 0.79, 0.33, sz * 1.38), 0x151515);
    for (const sz of [-1, 1]) dark.add(boxG(1.84, 0.2, 0.14, 0, 0.42, sz * (L2 - 0.02)), 0x18191b);
    for (const sx of [-1, 1]) { dark.add(boxG(0.38, 0.13, 0.05, sx * 0.55, 0.78, L2 + 0.005), 0xd8d4c0); dark.add(boxG(0.34, 0.13, 0.05, sx * 0.58, 0.8, -L2 - 0.005), 0x7a0f0f); }
    return { paint: paint.geometry(), dark: dark.geometry() };
  })();
  const PCOLS = [0xecf0f1, 0xc0c4c8, 0x2c2f33, 0x7f8c8d, 0xc0392b, 0x2e86de, 0x1f3a5f, 0x27ae60, 0x34495e, 0xd9c9a3, 0x8e44ad, 0x5d4037, 0xf1c40f, 0xb03a2e];
  const paintMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, metalness: 0.25 });
  const darkMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.3 });
  const GROUPS = {};
  for (const b of BLOCKS) { GROUPS[b.grp] = GROUPS[b.grp] || { blocks: [] }; GROUPS[b.grp].blocks.push(b); }
  for (const k in GROUPS) {
    const cap = GROUPS[k].blocks.length * 2 * 34;
    const p = new THREE.InstancedMesh(parkedGeo.paint, paintMat, cap), d = new THREE.InstancedMesh(parkedGeo.dark, darkMat, cap);
    p.count = 0; d.count = 0; p.setColorAt(0, new THREE.Color(1, 1, 1));
    root.add(p); root.add(d); Object.assign(GROUPS[k], { p, d, cap });
  }
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color();

  // ---------- per-drive state ----------
  const NS = { active: false, NODES, BLOCKS, GROUPS, api, onRoad, toBlk, fromBlk, route: [], k: 0, AIS: [], HZ: [], peds: [], met: 0, hintsOverride: null };
  let SN = {}, SAFE = [], dyn = [];        // dyn: meshes to remove on reset
  const occAt = (b, sg, s0, s1) => b.occ[sg].some(([a, c]) => a < s1 && c > s0);
  const runAt = (b, sg, s0, s1) => b.runs[sg].some(([a, c]) => a < s1 && c > s0);
  // where a car travelling in direction t keeps its right side: w = metres to the right of the centre
  function keepRightW(b, t, s) {
    const occR = occAt(b, t, s - 7, s + 7);
    const edge = b.W / 2 - (occR ? PARK_W : 0);
    return Math.max(-b.W / 2 + 1.2, edge - (occR ? 0.95 : 0.7) - 0.9);
  }
  const tuckW = (b) => b.W / 2 - 0.3 - 0.9;
  function strFor(b, t) { return b.str.map(([a, c]) => (t > 0 ? [a, c] : [b.L - c, b.L - a])).sort((p, q) => p[0] - q[0]); }
  function runsOverlapU(b, sg, t, u0, u1) { const s0 = t > 0 ? u0 : b.L - u1, s1 = t > 0 ? u1 : b.L - u0; return runAt(b, sg, s0, s1); }
  function occOverlapU(b, sg, t, u0, u1) { const s0 = t > 0 ? u0 : b.L - u1, s1 = t > 0 ? u1 : b.L - u0; return occAt(b, sg, s0, s1); }

  // ---------- parked cars for this drive ----------
  function clearParked() { for (const b of BLOCKS) { b.cars = []; b.occ = { 1: [], '-1': [] }; b.runs = { 1: [], '-1': [] }; b.str = []; } }
  function fillSide(b, sg, pattern, startMin = 0) {
    if (pattern === 'none') return;
    const hA = crossHalf(b.a, b), hB = crossHalf(b.b, b);
    let s0 = hA + 9, s1 = b.L - hB - 9;                          // CHECK: no parking within about 9 m of an intersection
    if (startMin) { if (startMin > 0) s0 = Math.max(s0, startMin); else s1 = Math.min(s1, b.L + startMin); }
    const forb = b.drive[sg].map(([a, c]) => [a, c]).concat([[b.hyd[sg] - 3, b.hyd[sg] + 3]]);   // CHECK: 3 m from a hydrant
    if (pattern === 'gaps') {                                    // one or two big empty spaces you can pull into
      const n = Math.random() < 0.55 ? 2 : 1;
      for (let k = 0; k < n; k++) { const len = rnd(11, 15), c = s0 + (s1 - s0) * (k + 0.5) / n + rnd(-8, 8); forb.push([c - len / 2, c + len / 2]); }
    }
    const pEmpty = pattern === 'sparse' ? 0.55 : pattern === 'gaps' ? 0.05 : 0.02;
    let s = s0 + rnd(0, 1.2);
    while (true) {
      const sl = rnd(0.92, 1.1), len = 4.4 * sl;
      if (s + len > s1) break;
      const hit = forb.find(([a, c]) => a < s + len && c > s);
      if (hit) { s = hit[1] + rnd(0.3, 0.9); continue; }
      if (Math.random() < pEmpty) { s += rnd(5.5, 7.5); continue; }
      const sc = s + len / 2, d = sg * (b.W / 2 - 0.22 - PCW), [x, z] = fromBlk(b, sc, d);
      b.cars.push({ b, sg, s: sc, d, len, hl: len / 2, hw: PCW, sl, sy: rnd(0.96, 1.12), col: pick(PCOLS), x, z, h: headOf([b.f[0] * sg, b.f[1] * sg]) });
      s += len + rnd(0.7, 1.7);
    }
  }
  function mergeRuns(list) {
    const out = [];
    for (const [a, c] of list.slice().sort((p, q) => p[0] - q[0])) {
      if (out.length && a - out[out.length - 1][1] < MIN_GAP) out[out.length - 1][1] = Math.max(out[out.length - 1][1], c);
      else out.push([a, c]);
    }
    return out;
  }
  function finishBlock(b) {
    for (const sg of [1, -1]) {
      b.occ[sg] = b.cars.filter(c => c.sg === sg).map(c => [c.s - c.hl - 0.15, c.s + c.hl + 0.15]).sort((p, q) => p[0] - q[0]);
      b.runs[sg] = mergeRuns(b.occ[sg]);
    }
    b.str = [];                                   // narrow stretches: two moving cars can't pass
    let st = null;
    for (let s = 0; s <= b.L + 0.01; s += 0.5) {
      const free = b.W - (runAt(b, 1, s, s + 0.01) ? PARK_W : 0) - (runAt(b, -1, s, s + 0.01) ? PARK_W : 0);
      if (free < NARROW_FREE) { if (st === null) st = s; } else if (st !== null) { b.str.push([st, s]); st = null; }
    }
    if (st !== null) b.str.push([st, b.L]);
  }
  function buildInstances() {
    for (const k in GROUPS) {
      const G = GROUPS[k]; let n = 0;
      for (const b of G.blocks) for (const c of b.cars) {
        if (c.special || n >= G.cap) continue;
        _q.setFromEuler(_e.set(0, c.h, 0));
        _m.compose(new THREE.Vector3(c.x, 0, c.z), _q, new THREE.Vector3(1, c.sy, c.sl));
        G.p.setMatrixAt(n, _m); G.d.setMatrixAt(n, _m); G.p.setColorAt(n, _c.setHex(c.col)); n++;
      }
      G.p.count = n; G.d.count = n;
      G.p.instanceMatrix.needsUpdate = true; G.d.instanceMatrix.needsUpdate = true; if (G.p.instanceColor) G.p.instanceColor.needsUpdate = true;
      G.p.computeBoundingSphere(); G.d.computeBoundingSphere();
    }
  }

  // ---------- route ----------
  function planRoute(first, n) {
    let best = null, bestS = -1;
    for (let tries = 0; tries < 400; tries++) {
      const r = [first], used = new Set([first.b.id]);
      while (r.length < n) {
        const last = r[r.length - 1], node = endNode(last.b, last.dir);
        const opts = node.blocks.filter(b => !used.has(b.id));
        if (!opts.length) break;
        const b = pick(opts); r.push({ b, dir: b.a === node ? 1 : -1 }); used.add(b.id);
      }
      if (r.length < n) continue;
      const c = { one: 0, both: 0, wide: 0 }; r.slice(1).forEach(q => c[q.b.cls]++);
      const sc = Math.min(c.one, 4) * 3 + Math.min(c.both, 3) * 3 + Math.min(c.wide, 2) + (r.some(q => q.b.play) ? 1 : 0) + Math.random() * 0.5;
      if (sc > bestS) { bestS = sc; best = r; }
    }
    return best || [first];
  }
  const turnOf = (A, Bq) => {
    const d = [A.b.f[0] * A.dir, A.b.f[1] * A.dir], e = [Bq.b.f[0] * Bq.dir, Bq.b.f[1] * Bq.dir];
    if (dot(d, e) > 0.5) return 'S';
    return dot(leftOf(d), e) > 0.5 ? 'L' : 'R';
  };
  function kindOf(q) {        // what kind of meeting this block gives, from its parked cars and your direction
    const b = q.b;
    if (b.cls === 'one') { const sg = b.occ[1].length >= b.occ[-1].length ? 1 : -1; return sg === q.dir ? 'your' : (q.rude ? 'rude' : 'their'); }
    if (b.cls === 'both') return 'both';
    return 'pass';
  }

  // ---------- dynamic things ----------
  function addDyn(o) { dyn.push(o); return o; }
  function clearDyn() { for (const o of dyn) { if (o.parent) o.parent.remove(o); api.removeMesh(o); } dyn = []; }
  const flashMat = new THREE.MeshBasicMaterial({ color: 0xfffbe8, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const flashGeo = new THREE.CircleGeometry(0.32, 12);
  function aiMesh(col, style) {
    const m = api.carMesh(col, style);
    const fl = new THREE.Group(); fl.visible = false; m.add(fl); m.userData.flash = fl;
    for (const sx of [-0.55, 0.55]) { const c = new THREE.Mesh(flashGeo, flashMat); c.position.set(sx, 0.78, 2.26); fl.add(c); }
    return addDyn(m);
  }
  function setLights(c) {
    const ud = c.mesh.userData; if (!ud.tails) return;
    const blink = Math.floor(api.now * 2.5) % 2 === 0;
    for (const m of ud.tails) m.material = c.braking ? api.MAT.tailOn : api.MAT.tail;
    for (const m of ud.sigL) m.material = c.sig < 0 && blink ? api.MAT.amberOn : api.MAT.amberOff;
    for (const m of ud.sigR) m.material = c.sig > 0 && blink ? api.MAT.amberOn : api.MAT.amberOff;
    if (ud.flash) { const ft = api.now - (c.flashT ?? -99); ud.flash.visible = (ft > 0 && ft < 0.28) || (ft > 0.5 && ft < 0.78); }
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
  function bez(out, p0, c, p1, k) { for (let q = 1; q <= k; q++) { const t = q / k, a0 = (1 - t) * (1 - t), a1 = 2 * t * (1 - t), a2 = t * t; out.push([a0 * p0[0] + a1 * c[0] + a2 * p1[0], a0 * p0[1] + a1 * c[1] + a2 * p1[1]]); } }
  const lanePt = (b, t, s) => fromBlk(b, s, t * keepRightW(b, t, s));

  // An AI car that drives INTO block mb (direction t) from the cross street at its far end, then out the other end.
  function spawnAI(mb, t, role, opts = {}) {
    const F = startNode(mb, t);
    let legs = F.blocks.filter(q => q !== mb && q !== SN.blk);
    if (!legs.length) legs = F.blocks.filter(q => q !== mb);
    if (!legs.length) return null;
    const cb = pick(legs), tc = cb.b === F ? 1 : -1;
    const hF = crossHalf(F, cb), sStop = tc > 0 ? cb.L - hF - 2 - 2.2 : hF + 2 + 2.2;
    const back = opts.back || 45, sSpawn = tc > 0 ? Math.max(crossHalf(cb.a, cb) + 3, sStop - back) : Math.min(cb.L - crossHalf(cb.b, cb) - 3, sStop + back);
    const pts = [];
    for (let k = 0; k <= 12; k++) { const s = sSpawn + (sStop - sSpawn) * k / 12; pts.push(lanePt(cb, tc, s)); }
    const uStopIdx = pts.length - 1;
    const sEnt = t > 0 ? crossHalf(F, mb) + 1.0 : mb.L - crossHalf(F, mb) - 1.0, w0 = keepRightW(mb, t, sEnt);
    const pE = fromBlk(mb, sEnt, t * w0), dIn = [cb.f[0] * tc, cb.f[1] * tc], dOut = [mb.f[0] * t, mb.f[1] * t];
    const p0 = pts[pts.length - 1];
    bez(pts, p0, lineX(p0, dIn, pE, [-dOut[0], -dOut[1]]), pE, 10);
    const path = mkPath(pts);
    const c = { id: Math.random(), kind: 'ai', role, blk: mb, t, phase: 'in', path, u: 0, uStop: path.cum[uStopIdx], stopAtF: F.stop, node: F, stopT: 0,
      s: sEnt, w: w0, v: opts.v ?? 7, cruise: rnd(7.2, 8.6), mesh: aiMesh(pick(PCOLS)), x: 0, z: 0, h: 0, sig: 0, braking: false, mode: 'drive', blockT: 0, waitBoth: 0, faults: {}, met: false };
    if (opts.delay) { c.delay = opts.delay; c.mesh.visible = false; }
    Object.assign(c, pathAt(path, 0));
    c.turnSig = dot(dIn, dOut) > 0.5 ? 0 : dot(leftOf(dIn), dOut) > 0.5 ? -1 : 1;
    NS.AIS.push(c); poseAI(c); return c;
  }
  // a car that starts PARKED on block b (the door car or the car that pulls out)
  function parkedAI(car, kind) {
    const b = car.b, t = car.sg;     // parked facing the way traffic on its side goes
    car.special = kind;
    const c = { id: Math.random(), kind, role: 'drive', blk: b, t, phase: 'blk', s: car.s, w: t * car.d, v: 0, cruise: 7.5, mesh: aiMesh(car.col, 'sedan'), x: car.x, z: car.z, h: car.h,
      sig: 0, braking: false, mode: kind === 'pull' ? 'parked' : 'still', blockT: 0, waitBoth: 0, faults: {}, car, met: true, state: 'idle', st: 0 };
    if (kind === 'door') {
      const piv = new THREE.Group(); piv.position.set(0.9, 0, 0.55); c.mesh.add(piv);
      const dm = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.72, 1.02), new THREE.MeshStandardMaterial({ color: car.col, roughness: 0.45, metalness: 0.25 }));
      dm.position.set(0.02, 0.72, -0.51); piv.add(dm); c.door = piv; c.doorA = 0;
    }
    NS.AIS.push(c); poseAI(c); return c;
  }
  function poseAI(c) {
    if (c.phase === 'blk') {
      const b = c.blk, F = [b.f[0] * c.t, b.f[1] * c.t];
      [c.x, c.z] = fromBlk(b, c.s, c.t * c.w);
      c.h = headOf(F) + (c.yawO || 0);
    } else { const q = pathAt(c.path, c.u); c.x = q.x; c.z = q.z; c.h = q.h; }
    c.mesh.position.set(c.x, 0, c.z); c.mesh.rotation.set(0, c.h, 0);
    setLights(c);
  }
  function aiBody(c) { const f = [Math.sin(c.h), Math.cos(c.h)]; return { x: c.x, z: c.z, h: c.h, hl: 2.2, hw: 0.9, f }; }
  function studentBody(extraW = 0) { return { x: P.x, z: P.z, h: P.h, hl: api.carHalf, hw: api.carHW + extraW }; }
  function obb(a, b) {
    const A = [[Math.sin(a.h), Math.cos(a.h)], [Math.cos(a.h), -Math.sin(a.h)]], Bv = [[Math.sin(b.h), Math.cos(b.h)], [Math.cos(b.h), -Math.sin(b.h)]];
    const d = [b.x - a.x, b.z - a.z];
    for (const n of [A[0], A[1], Bv[0], Bv[1]]) {
      const ra = a.hl * Math.abs(dot(A[0], n)) + a.hw * Math.abs(dot(A[1], n)), rb = b.hl * Math.abs(dot(Bv[0], n)) + b.hw * Math.abs(dot(Bv[1], n));
      if (Math.abs(dot(d, n)) > ra + rb) return false;
    }
    return true;
  }
  // things an AI car must not drive into (besides the student when it is handled by the meeting logic)
  function obstaclePts(except, withStudent) {
    const out = [];
    for (const o of NS.AIS) if (o !== except && o.mesh.visible) { const f = [Math.sin(o.h), Math.cos(o.h)]; for (const k of [-1.5, 0, 1.5]) out.push([o.x + f[0] * k, o.z + f[1] * k, 0.95]); }
    for (const p of NS.peds) if (p.inRoad) out.push([p.x, p.z, 0.4]);
    for (const h of NS.HZ) if (h.cyc && h.cyc.on) out.push([h.cyc.x, h.cyc.z, 0.5]);
    for (const o of NS.AIS) if (o.door && o.doorA > 0.1) { const [a, c] = doorSeg(o); out.push([(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, 0.5], [c[0], c[1], 0.2]); }
    if (withStudent) { const f = [Math.sin(P.h), Math.cos(P.h)]; for (const k of [-1.6, -0.8, 0, 0.8, 1.6]) out.push([P.x + f[0] * k, P.z + f[1] * k, api.carHW]); }
    return out;
  }
  function aheadLimit(c, pts, lookLat = 0) {     // speed limit so c stops before anything in its path
    const f = [Math.sin(c.h), Math.cos(c.h)], r = rightOf(f);
    let gap = 99;
    for (const [x, z, rad] of pts) {
      const w = [x - c.x, z - c.z], al = dot(w, f), lt = dot(w, r);
      if (al > 0 && al < 32 && Math.abs(lt - lookLat) < 0.9 + rad + 0.3) gap = Math.min(gap, al - 2.2 - rad);
    }
    return gap < 99 ? Math.sqrt(2 * 3.2 * Math.max(0, gap - 2.2)) : 99;
  }
  const nodeBusy = (n, except) => NS.AIS.some(o => o !== except && o.mesh.visible && Math.abs(o.x - n.x) < n.hx + 2 && Math.abs(o.z - n.z) < n.hz + 2);
  const studentNear = (n, R = 24) => Math.hypot(P.x - n.x, P.z - n.z) < R;
  function studentWaitedAt(n) { return studentNear(n, 26) && Math.abs(P.v) < 0.2 && (SN.stillT || 0) > 2; }

  function stepAI(c, dt) {
    if (c.delay > 0) { c.delay -= dt; if (c.delay <= 0) c.mesh.visible = true; else return; }
    let vt = c.cruise;
    c.sig = 0;
    if (c.kind === 'door') return stepDoor(c, dt);
    if (c.phase === 'in' || c.phase === 'out') {
      const q = pathAt(c.path, c.u);
      const turning = c.phase === 'in' ? c.u > c.uStop - 1 : c.u < 18;
      if (turning) vt = Math.min(vt, 4.6);
      if (c.phase === 'in') {
        if (c.stopAtF && !c.stopped) {
          vt = Math.min(vt, Math.sqrt(2 * 2.6 * Math.max(0, c.uStop - c.u)));
          if (c.uStop - c.u < 0.35 && c.v < 0.25) { c.stopped = true; c.u = Math.max(c.u, c.uStop - 0.35); }
        }
        if (c.stopAtF && c.stopped && !c.goF) {
          c.stopT += dt; vt = 0;
          if (c.stopT > 1.2 && !nodeBusy(c.node, c) && (!studentNear(c.node) || studentWaitedAt(c.node))) c.goF = true;
        }
        if (!c.stopAtF && c.u > c.uStop - 8 && studentNear(c.node, 16) && !c.goF) vt = Math.min(vt, Math.sqrt(2 * 2.6 * Math.max(0, c.uStop - c.u)));
        else if (!c.stopAtF) c.goF = true;
        const tr = c.turnSig; if (tr && c.u > c.uStop - 30) c.sig = tr;
      }
      vt = Math.min(vt, aheadLimit({ x: q.x, z: q.z, h: q.h }, obstaclePts(c, true)));
      move(c, vt, dt);
      c.u += c.v * dt;
      if (c.phase === 'in' && c.u >= c.path.len) { c.phase = 'blk'; c.u = 0; c.yawO = 0; }
      else if (c.phase === 'out' && c.u >= c.path.len - 0.5) { c.gone = true; return; }
      poseAI(c); return;
    }
    // ----- on the block -----
    const b = c.blk, t = c.t, L = b.L;
    if (c.mode === 'parked') return stepPullout(c, dt);
    let ua = toU(b, t, c.s);
    const wN = keepRightW(b, t, c.s);
    let wt = wN;
    // the student, in my frame: uS ahead, wS to my right
    const [sS, dS] = toBlk(b, P.x, P.z), uS = toU(b, t, sS), wS = t * dS;
    const hS = [Math.sin(P.h), Math.cos(P.h)], F = [b.f[0] * t, b.f[1] * t];
    const onB = sS > -8 && sS < L + 8 && Math.abs(dS) < b.W / 2 + 2.5;
    const facing = onB && dot(hS, F) < -0.3;
    const ahead = uS - ua, vTow = Math.max(0, P.v * -dot(hS, F));
    let meet = facing && ahead > -1 && ahead < 150 && c.kind === 'ai';
    let S = null;
    if (meet) {
      S = strFor(b, t).find(([a0, a1]) => a1 > ua - 2.2 && a0 < uS + 2.2) || null;
      if (S && S[0] > uS) S = null;
    }
    c.S = S; c.why = '';
    if (c.mode === 'rev') {
      vt = -1.6; wt = tuckW(b);
      if (ua <= c.revU) { c.mode = 'wait'; c.forced = true; c.waitS = null; vt = 0; }
    } else if (meet && S) {
      const [a0, a1] = S;
      const aiIn = ua + 2.2 > a0 + 1.0 && ua - 2.2 < a1;
      const committed = aiIn || (a0 + 0.8 - (ua + 2.2)) < (c.v * c.v) / (2 * 5.0);     // in it, or too close to stop before it
      const stIn = uS - api.carHalf < a1 - 0.3 && uS + api.carHalf > a0;
      const ownB = runsOverlapU(b, t, t, a0, a1), othB = runsOverlapU(b, -t, t, a0, a1);
      const distS = (uS - api.carHalf) - a1;                // the student's front to their end of the narrow part
      let go;
      if (c.forced) go = ahead < -1;
      else if (committed) go = true;
      else if (stIn && ahead > 0) { go = false; c.why = 'in'; }
      else if (c.role === 'rude') go = true;
      else if (ownB && !othB) {
        const tA = (a1 + 2.2 - ua) / NARROW_V + 1.0, tS = distS / Math.max(vTow, 2.0);
        go = distS > 0 && tS > tA + 2.5;
        if (!go && c.mode === 'wait' && Math.abs(P.v) < 0.25 && c.v < 0.2) { c.waitBoth += dt; if (c.waitBoth > 6) go = true; } else if (Math.abs(P.v) >= 0.25) c.waitBoth = 0;
        c.why = 'yield';
      } else if (ownB && othB) { go = !(distS < 3 && vTow > 0.5); c.why = 'both'; }
      else go = true;
      if (!go) {
        if (c.mode !== 'wait') { c.mode = 'wait'; c.waitS = a0; c.flashed = false; }
        if (!c.flashed && c.why === 'yield' && ahead < 45 && c.v < 1) { c.flashed = true; c.flashT = api.now; }   // a quick flash: 'go ahead' (CHECK: not a legal signal)
        const stopU = a0 - 2.2 - 0.6;
        vt = Math.min(vt, Math.sqrt(2 * 3 * Math.max(0, stopU - ua)));
        if (!occOverlapU(b, t, t, Math.min(ua, stopU) - 2.2, stopU + 2.1)) {          // pull in to the curb to wait
          wt = tuckW(b);
          if (Math.abs(wt - c.w) > 0.3 && stopU - ua > 0.6) vt = Math.max(vt, Math.min(1.4, stopU - ua));   // creep while pulling in
        }
      } else {
        if (c.mode === 'wait') { c.mode = 'go'; c.pullT = api.now; }
        if (c.mode !== 'go') c.mode = 'go';
        if (aiIn || ua + 2.2 > a0 - 3) vt = Math.min(vt, NARROW_V);
      }
    } else if (c.mode === 'wait' && !(meet && ahead > -1)) { c.mode = 'go'; c.pullT = api.now; c.forced = false; }
    // pulling back out of a gap: signal left first
    if (c.pullT && api.now - c.pullT < 1.2) { c.sig = -1; vt = Math.min(vt, 0.4); wt = c.w; }
    // the student close ahead and facing me: squeeze past on my right if there is room, or stop
    let blockedByStudent = false;
    if (facing && ahead > -(api.carHalf + 3) && ahead < 34) {          // until I am fully past the student
      const ext = api.carHW + 0.25, sMin = wS - ext, sMax = wS + ext;
      const rightLim = b.W / 2 - (occOverlapU(b, t, t, uS - 4, uS + 4) ? PARK_W : 0) - 0.2;
      const lo = sMax + 0.3, hi = rightLim;
      if (hi - lo >= 1.8 && sMin < hi) {
        wt = clamp(c.mode === 'wait' ? Math.max(wt, lo + 0.9) : wN, lo + 0.9, hi - 0.9);
        const clr = wt - 0.9 - sMax;
        if (ahead < 12 && clr < 0.6) vt = Math.min(vt, 2.0);
        if (Math.abs(wt - c.w) > 0.25 && ahead < 10) vt = Math.min(vt, Math.max(0, (ahead - 6)) * 0.6);
      } else if (sMin < hi) {
        blockedByStudent = true;
        if (ahead > 0) vt = Math.min(vt, Math.sqrt(2 * 3.2 * Math.max(0, ahead - api.carHalf - 2.2 - 3.0)));
      }
    }
    if (blockedByStudent && c.v < 0.25 && c.mode !== 'wait') c.blockT += dt; else if (!blockedByStudent) c.blockT = 0;
    // stuck nose to nose: back up to a gap on my own side (if there is one close behind)
    if (c.blockT > (c.role === 'rude' ? 6 : 12) && c.mode !== 'rev' && Math.abs(P.v) < 0.3) {
      const zones = freeZonesU(b, t).filter(([z0, z1]) => z1 < ua + 1 && ua - z1 < 40 && z1 - z0 >= MIN_GAP);
      if (zones.length) { const z = zones[zones.length - 1]; c.mode = 'rev'; c.revU = Math.min(z[1] - 2.2 - 0.5, ua - 0.5); c.blockT = 0; c.role = 'yield'; }
    }
    // other things in my way (not the student when facing: handled above)
    vt = Math.min(vt, aheadLimit(c, obstaclePts(c, !facing)));
    // the end of the block: stop sign, then turn out
    const E = endNode(b, t), uEnd = L - crossHalf(E, b) - 2 - 2.2;
    if (c.mode !== 'rev') {
      if (E.stop && !c.exitGo) {
        vt = Math.min(vt, Math.sqrt(2 * 2.6 * Math.max(0, uEnd - ua)));
        if (uEnd - ua < 0.4 && c.v < 0.25) {
          c.stopT += dt;
          if (c.stopT > 1.2 && !nodeBusy(E, c) && (!studentNear(E) || studentWaitedAt(E))) c.exitGo = true;
        }
      } else if (!E.stop) c.exitGo = c.exitGo || ua > uEnd - 2;
      if (ua > uEnd - 25 && c.outSig === undefined) c.outSig = buildOut(c, true);
      if (c.outSig) c.sig = c.outSig;
    }
    move(c, vt, dt);
    // sideways (smooth, like steering)
    const rate = Math.max(0.12, Math.abs(c.v) * 0.45 + 0.05);
    const dw = clamp(wt - c.w, -rate * dt, rate * dt);
    c.w += dw;
    const ds = c.v * dt;
    c.yawO = (c.yawO || 0) + ((Math.abs(ds) > 1e-3 ? -Math.atan2(dw, Math.abs(ds)) * Math.sign(ds) : 0) - (c.yawO || 0)) * Math.min(1, dt * 5);
    c.s += t * c.v * dt;
    ua = toU(b, t, c.s);
    if (facing && ahead < 0 && !c.met && c.kind === 'ai') { c.met = true; NS.met++; }
    if (c.exitGo && ua >= uEnd - 0.5) { buildOut(c, false); }
    poseAI(c);
  }
  function move(c, vt, dt) {
    const dv = vt - c.v;
    c.v += dv > 0 ? Math.min(dv, 2.2 * dt) : Math.max(dv, -5.5 * dt);
    c.braking = dv < -0.3 || (Math.abs(c.v) < 0.1 && vt < 0.1);
  }
  // free zones on my own side (u in my frame), for backing up into
  function freeZonesU(b, t) {
    const hA = crossHalf(startNode(b, t), b) + 1, hB = b.L - crossHalf(endNode(b, t), b) - 1;
    const runs = b.runs[t].map(([a, c]) => (t > 0 ? [a, c] : [b.L - c, b.L - a])).sort((p, q) => p[0] - q[0]);
    const out = []; let s = hA;
    for (const [a, c] of runs) { if (a > s) out.push([s, a]); s = Math.max(s, c); }
    if (hB > s) out.push([s, hB]);
    return out;
  }
  // the way out of the block at its end node: through the intersection onto another street
  function buildOut(c, onlySig) {
    const b = c.blk, t = c.t, E = endNode(b, t);
    if (!c.outBlk) {
      let legs = E.blocks.filter(q => q !== b && q !== SN.blk);
      if (!legs.length) legs = E.blocks.filter(q => q !== b);
      c.outBlk = pick(legs);
    }
    const ob = c.outBlk, to = ob.a === E ? 1 : -1;
    const d = [b.f[0] * t, b.f[1] * t], e = [ob.f[0] * to, ob.f[1] * to];
    const turn = dot(d, e) > 0.5 ? 0 : dot(leftOf(d), e) > 0.5 ? -1 : 1;
    if (onlySig) return turn;
    const p0 = [c.x, c.z], sE = to > 0 ? crossHalf(E, ob) + 1 : ob.L - crossHalf(E, ob) - 1;
    const pE = lanePt(ob, to, sE);
    const pts = [p0];
    bez(pts, p0, lineX(p0, d, pE, [-e[0], -e[1]]), pE, 10);
    for (let k = 1; k <= 10; k++) { const s = sE + to * k * 6; if (s < 2 || s > ob.L - 2) break; pts.push(lanePt(ob, to, s)); }
    c.path = mkPath(pts); c.phase = 'out'; c.u = 0; c.yawO = 0; c.sig = turn;
  }
  // the parked car that signals and pulls out
  function stepPullout(c, dt) {
    const b = c.blk, t = c.t;
    const [sS] = toBlk(b, P.x, P.z), uS = toU(b, t, sS), ua = toU(b, t, c.s);
    const behind = ua - uS;                     // the student's centre behind me (same direction)
    if (c.state === 'idle' && behind < 70 && behind > 0 && SN.blk === b) { c.state = 'sig'; c.st = 0; }
    if (c.state === 'sig') {
      c.sig = -1; c.st += dt;
      const studentStopped = Math.abs(P.v) < 0.5 && behind > 7 && behind < 40;
      if (c.st > 2.5 && (behind > 38 || behind < -4 || (studentStopped && (c.letT = (c.letT || 0) + dt) > 1.2))) { c.state = 'out'; c.mode = 'go'; c.car.gone = true; }
    }
    if (c.state === 'sig' || c.state === 'idle') { c.braking = false; setLights(c); return; }
  }
  // the parked car whose door opens
  function stepDoor(c, dt) {
    const b = c.blk;
    const [sS] = toBlk(b, P.x, P.z), q = SN.blk === b ? SN.dir : 0;
    const uS = q ? toU(b, q, sS) : -999, uc = q ? toU(b, q, c.s) : 999;
    if (!c.opened && q && uc - uS < 27 && uc - uS > 8 && P.v > 1) { c.opened = api.now; NS.doorOpen = c; }
    let want = 0;
    if (c.opened) { const e = api.now - c.opened; want = e < 7 ? 1 : 0; if (e > 9) c.opened = 0; }
    c.doorA += clamp(want - c.doorA, -dt * 1.2, dt * 1.6);
    c.door.rotation.y = -c.doorA * 1.2;
    poseAI(c);
  }
  function doorSeg(c) {         // hinge and tip of the open door, world
    const f = [Math.sin(c.h), Math.cos(c.h)], l = leftOf(f);   // the car's local +x is its LEFT side
    const hx = c.x + f[0] * 0.55 + l[0] * 0.9, hz = c.z + f[1] * 0.55 + l[1] * 0.9;
    const a = c.doorA * 1.2, dir = [-f[0] * Math.cos(a) + l[0] * Math.sin(a), -f[1] * Math.cos(a) + l[1] * Math.sin(a)];
    return [[hx, hz], [hx + dir[0] * 1.02, hz + dir[1] * 1.02]];
  }

  // ---------- people: a child after a ball, a person stepping out between parked cars ----------
  const ballMat = new THREE.MeshStandardMaterial({ color: 0xff3b3b, roughness: 0.5 });
  function spawnPerson(kind, b, sGap, sg, opts = {}) {
    const m = addDyn(api.pedMesh());
    const kid = kind === 'child';
    if (kid) m.scale.setScalar(0.62);
    const p = { kind, b, s: sGap, sg, d: sg * (b.W / 2 + 3.6), m, state: 'walkout', t: 0, inRoad: false, x: 0, z: 0, wait: opts.wait ?? 2.4, cross: !!opts.cross, speed: kid ? 1.7 : 1.3, edge: sg * (b.W / 2 - PARK_W - (kid ? 0.6 : 0.35)) };
    NS.peds.push(p); placePerson(p); return p;
  }
  function placePerson(p) {
    [p.x, p.z] = fromBlk(p.b, p.s, p.d); p.m.position.set(p.x, Math.abs(p.d) > p.b.W / 2 ? 0.12 : 0, p.z);
    const dir = [p.b.r[0] * -p.sg * (p.back ? -1 : 1), p.b.r[1] * -p.sg * (p.back ? -1 : 1)];
    p.m.rotation.y = headOf(dir);
    p.inRoad = Math.abs(p.d) < p.b.W / 2 - 0.2;
  }
  function stepPeople(dt) {
    for (const p of NS.peds) {
      p.t += dt;
      const inward = -p.sg;            // toward the middle of the street
      if (p.state === 'walkout') {
        p.d += inward * p.speed * dt;
        if ((p.d - p.edge) * inward >= 0) { p.d = p.edge; p.state = 'look'; p.t = 0; }
      } else if (p.state === 'look') {
        const [sS] = toBlk(p.b, P.x, P.z), far = Math.abs(sS - p.s) > 28 || Math.abs(P.v) < 0.3;
        if (p.cross && p.t > 1.2 && far) p.state = 'cross';
        else if (!p.cross && p.t > p.wait) { p.state = 'back'; p.back = true; }
      } else if (p.state === 'cross') {
        p.d += inward * p.speed * dt;
        if (Math.abs(p.d) > p.b.W / 2 + 3.6 && p.d * inward > 0) p.done = true;
      } else if (p.state === 'back') {
        p.d -= inward * p.speed * dt;
        if (Math.abs(p.d) > p.b.W / 2 + 3.6) p.done = true;
      }
      p.m.children.forEach((o, k) => { if (k < 2) o.rotation.x = p.state === 'look' ? 0 : 0.15 * Math.sin(p.t * 7 + k * Math.PI); });
      placePerson(p);
    }
    NS.peds = NS.peds.filter(p => { if (p.done) { api.removeMesh(p.m); dyn = dyn.filter(o => o !== p.m); return false; } return true; });
  }

  // ---------- hazards on route blocks (child, door, pull-out, cyclist, person) ----------
  function carsOnSide(b, sg, t, u0, u1) { return b.cars.filter(c => c.sg === sg && !c.special && toU(b, t, c.s) > u0 && toU(b, t, c.s) < u1); }
  function planHazards() {
    NS.HZ = [];
    const types = ['child', 'door', 'pull', 'cyclist', 'ped'].sort(() => Math.random() - 0.5);
    const free = NS.route.map((q, k) => k).filter(k => k >= 1);
    for (const ty of types) {
      for (const k of free.slice().sort(() => Math.random() - 0.5)) {
        const q = NS.route[k], b = q.b, t = q.dir;
        let h = null;
        if (ty === 'child' || ty === 'ped') {
          const sides = [t, -t].filter(sg => carsOnSide(b, sg, t, 45, b.L - 35).length >= 2);
          if (!sides.length) continue;
          const sg = ty === 'child' ? sides[0] : pick(sides), cs = carsOnSide(b, sg, t, 45, b.L - 35), car = pick(cs.slice(0, -1).length ? cs.slice(0, -1) : cs);
          const uGap = toU(b, t, car.s) + car.hl + 0.5;             // just past this car
          h = { type: ty, k, b, t, sg, uGap };
          if (ty === 'child') { const bm = addDyn(new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), ballMat)); bm.visible = false; h.ball = { m: bm, d: 0, on: false }; }
        } else if (ty === 'door') {
          const cs = carsOnSide(b, t, t, 40, b.L - 30); if (!cs.length) continue;
          h = { type: 'door', k, b, t, car: pick(cs) };
        } else if (ty === 'pull') {
          if (b.cls !== 'wide') continue;
          const cs = carsOnSide(b, t, t, 55, b.L - 32); if (!cs.length) continue;
          h = { type: 'pull', k, b, t, car: pick(cs) };
        } else if (ty === 'cyclist') {
          if (b.cls === 'both') continue;
          const dw = b.drive[t].filter(([a, c, m]) => toU(b, t, m) > 60 && toU(b, t, m) < b.L - 30);
          if (!dw.length) continue;
          h = { type: 'cyclist', k, b, t, dw: pick(dw) };
        }
        if (h) { NS.HZ.push(h); free.splice(free.indexOf(k), 1); break; }
      }
    }
    for (const h of NS.HZ) {
      if (h.type === 'door') h.ai = parkedAI(h.car, 'door');
      if (h.type === 'pull') h.ai = parkedAI(h.car, 'pull');
    }
  }
  function cyclistMesh() {
    const B = makeBatch();
    for (const z of [-0.55, 0.55]) B.add(new THREE.TorusGeometry(0.33, 0.035, 6, 16).rotateY(Math.PI / 2).translate(0, 0.35, z), 0x111111);
    B.add(boxG(0.05, 0.05, 1.0, 0, 0.62, 0), 0x2e86de); B.add(boxG(0.05, 0.4, 0.05, 0, 0.5, -0.2), 0x2e86de);
    B.add(boxG(0.34, 0.6, 0.24, 0, 1.15, -0.1), pick([0xf39c12, 0x27ae60, 0xe74c3c])); B.add(boxG(0.14, 0.5, 0.14, 0.1, 0.72, 0.05), 0x2c3e50); B.add(boxG(0.14, 0.5, 0.14, -0.1, 0.72, 0.05), 0x2c3e50);
    B.add(new THREE.SphereGeometry(0.15, 10, 8).translate(0, 1.6, 0), 0xc99a77); B.add(new THREE.SphereGeometry(0.17, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, 1.66, 0), 0xe74c3c);
    const m = new THREE.Mesh(B.geometry(), vcMat); scene.add(m); return addDyn(m);
  }
  function stepHazards(dt) {
    for (const h of NS.HZ) {
      const onIt = SN.blk === h.b && SN.dir === h.t && NS.k === h.k, uF = onIt ? SN.u + api.carHalf : -999;
      if (h.type === 'child' || h.type === 'ped') {
        if (!h.fired && onIt && uF > h.uGap - 34 && uF < h.uGap - 14 && P.v > 2) {
          h.fired = api.now;
          const sGap = h.t > 0 ? h.uGap : h.b.L - h.uGap;
          if (h.type === 'child') { h.ball.on = true; h.ball.m.visible = true; h.ball.d = h.sg * (h.b.W / 2 - 0.4); h.ball.s = sGap; h.pDelay = 1.1; }
          else h.p = spawnPerson('ped', h.b, sGap, h.sg, { cross: true });
          h.sGap = sGap;
        }
        if (h.type === 'child' && h.ball.on) {
          h.ball.d += -h.sg * 3.0 * dt;
          if (Math.abs(h.ball.d) > h.b.W / 2 + 1.5) h.ball.on = false;
          const [x, z] = fromBlk(h.b, h.ball.s, clamp(h.ball.d, -h.b.W / 2 - 1.2, h.b.W / 2 + 1.2));
          h.ball.m.position.set(x, 0.13, z); h.ball.m.rotation.x += dt * 20;
          if (!h.ball.on) h.ball.m.visible = false;
        }
        if (h.type === 'child' && h.fired && !h.p && api.now - h.fired > h.pDelay) h.p = spawnPerson('child', h.b, h.sGap, h.sg, { wait: 2.6 });
        // didn't slow for the child (checked as your front passes the gap, within 9 s)
        if (h.fired && !h.judged && onIt && uF > h.uGap - 1) {
          h.judged = true;
          if (api.now - h.fired < 9 && kmh() > 20) mistake(h.type === 'child' ? "DIDN'T SLOW FOR A CHILD" : "DIDN'T SLOW FOR A PERSON", h.type === 'child'
            ? 'A ball rolled out between the parked cars, so a child may run out after it. Slow right down (under 20 km/h) and be ready to stop.'
            : 'Someone stepped out between the parked cars. Slow down and be ready to stop until you know what they will do.');
        }
      } else if (h.type === 'cyclist') {
        const [a, c, ms] = h.dw;
        void a; void c;
        if (!h.cyc && onIt && uF > toU(h.b, h.t, ms) - 58 && uF < toU(h.b, h.t, ms) - 22) {
          h.cyc = { m: cyclistMesh(), on: true, s: ms, d: h.t * (h.b.W / 2 + 18), state: 'drive', v: 2.2, x: 0, z: 0, h: 0, warned: false };
        }
        if (h.cyc && h.cyc.on) stepCyclist(h, dt);
      }
    }
  }
  function stepCyclist(h, dt) {
    const y = h.cyc, b = h.b, t = h.t, laneW = () => keepRightW(b, t, y.s) + 0.55;     // cyclists ride about 1 m from parked cars
    if (y.state === 'drive') {                     // down the driveway to the road edge
      const edge = t * (b.W / 2 - 0.6);
      const [sS] = toBlk(b, P.x, P.z), gap = (toU(b, t, y.s) - toU(b, t, sS));
      const wait = Math.abs(y.d) < b.W / 2 + 4.6 && gap < 18 && gap > -6;     // waits for you before riding out
      if (!wait) y.d += -Math.sign(y.d) * 2.0 * dt;
      if ((y.d - edge) * t <= 0) { y.d = edge; y.state = 'ride'; y.v = 2.0; }
      [y.x, y.z] = fromBlk(b, y.s, y.d); y.h = headOf([-b.r[0] * t, -b.r[1] * t]);
    } else {
      y.v = Math.min(4.6, y.v + dt * 1.2);
      const vt = aheadLimit({ x: y.x, z: y.z, h: y.h }, obstaclePts(null, true).filter(p => Math.hypot(p[0] - y.x, p[1] - y.z) > 1));
      y.v = Math.min(y.v, vt);
      y.s += t * y.v * dt;
      const wt = laneW(); y.wl = y.wl === undefined ? t * y.d : y.wl + clamp(wt - y.wl, -0.6 * dt, 0.6 * dt); y.d = t * y.wl;
      [y.x, y.z] = fromBlk(b, y.s, y.d); y.h = headOf([b.f[0] * t, b.f[1] * t]);
      const uE = toU(b, t, y.s);
      if (uE > b.L - crossHalf(endNode(b, t), b) - 1 || Math.hypot(P.x - y.x, P.z - y.z) > 110) { y.on = false; y.m.visible = false; }
    }
    y.m.position.set(y.x, 0, y.z); y.m.rotation.y = y.h;
  }

  // ---------- reset / stop ----------
  const css = document.createElement('style');      // the town's route overview text and map legend don't apply here
  css.textContent = 'body.rrNarrow #rrOv .visit,body.rrNarrow #rrOv .leg,body.rrNarrow #rrMapLeg,body.rrNarrow #rrMapCount{display:none!important}#nsHint[hidden]{display:none}';
  document.head.appendChild(css);
  NS.reset = () => {
    NS.active = true; document.body.classList.add('rrNarrow');
    clearDyn(); NS.AIS = []; NS.HZ = []; NS.peds = []; NS.met = 0; NS.doorOpen = null;
    clearParked();
    // the route first (it decides which side the cars park on along one-sided streets)
    const starts = BLOCKS.filter(b => b.cls === 'wide');
    let route = null;
    for (let k = 0; k < 6 && !route; k++) { const b = pick(starts), dir = Math.random() < 0.5 ? 1 : -1; const r = planRoute({ b, dir }, ROUTE_N); if (r.length === ROUTE_N) route = r; }
    NS.route = route; NS.k = 0;
    // one-sided streets on the route: alternate YOUR side / THEIR side blocked; one of theirs is rude
    let flip = Math.random() < 0.5, theirs = 0;
    const want = {};
    for (const q of route.slice(1)) if (q.b.cls === 'one') { want[q.b.id] = flip ? q.dir : -q.dir; flip = !flip; }
    for (const q of route.slice(1)) if (q.b.cls === 'one' && want[q.b.id] === -q.dir) { theirs++; if (theirs === 2) q.rude = true; }   // the 2nd 'their side' street has a rude driver
    let bothFirst = Math.random() < 0.5;
    for (const q of route.slice(1)) if (q.b.cls === 'both') { q.aiFirst = bothFirst; bothFirst = !bothFirst; }
    const first = route[0], startU = crossHalf(startNode(first.b, first.dir), first.b) + 9;
    for (const b of BLOCKS) {
      const on = route.find(q => q.b === b);
      const pat = () => pick(['long', 'gaps', 'gaps']);
      if (b.cls === 'one') { const sg = want[b.id] || (Math.random() < 0.5 ? 1 : -1); fillSide(b, sg, pat(), on === first && sg === first.dir ? (first.dir > 0 ? startU + 14 : -(startU + 14)) : 0); }
      else if (b.cls === 'both') { for (const sg of [1, -1]) fillSide(b, sg, pat(), on === first && sg === first.dir ? (first.dir > 0 ? startU + 14 : -(startU + 14)) : 0); }
      else for (const sg of [1, -1]) {
        const pt = Math.random() < 0.6 ? 'sparse' : 'none';
        fillSide(b, sg, on && sg === on.dir && on !== first ? 'sparse' : pt, on === first && sg === first.dir ? (first.dir > 0 ? startU + 14 : -(startU + 14)) : 0);
      }
      finishBlock(b);
    }
    route.forEach(q => { q.kind = kindOf(q); });
    planHazards();
    buildInstances();
    // you: in your lane near the start of the first block
    const w = keepRightW(first.b, first.dir, toU(first.b, first.dir, startU));
    const [x, z] = fromBlk(first.b, first.dir > 0 ? startU : first.b.L - startU, first.dir * w);
    Object.assign(P, { x, z, h: headOf([first.b.f[0] * first.dir, first.b.f[1] * first.dir]), v: 0, wheel: 0, lot: false, lotFwd: false, backedOut: true, curb: false });
    SN = { blk: first.b, dir: first.dir, u: startU, w, node: null, inNode: null, stopped: false, app: null, entered: {}, spawned: {}, closeT: 0, fastT: 0, leftT: 0, overT: 0, stillT: 0,
      tucked: false, tuckW: 0, sigOK: false, wrong: 0, graceT: 0, waitNodeT: 0, waitDrT: 0, darkT: 0, blindT: 0, flags: {}, hint: '' };
    NS.wrong = 0;
    SAFE = [{ t: api.now, x: P.x, z: P.z, h: P.h }];
    spawnFor(0);
    placeFlag();
    $('goalText').innerHTML = GOAL;
    hintEl(); NS.hintText = '';
  };
  NS.stop = () => {
    if (!NS.active && !NS.AIS.length) return;
    NS.active = false; document.body.classList.remove('rrNarrow'); clearDyn(); NS.AIS = []; NS.peds = []; NS.HZ = [];
    const h = document.getElementById('nsHint'); if (h) h.hidden = true;
  };
  const GOAL = 'NARROW STREETS: follow the GPS through an older Winnipeg neighbourhood (about 4 minutes). Cars are parked along the streets, so in many places only ONE car fits. ' +
    'The driver whose side is blocked by the parked cars waits in a gap. Both sides blocked: the first car into the narrow part goes, and a car already in it keeps going.' +
    '<small>No centre line: keep right unless parked cars block your side. Keep about 1 m from parked cars (doors open), watch for children between cars, stop at every stop sign. 50 km/h, 30 in the playground zone.</small>';

  // the finish flag on the last block of the route
  const flag = (() => {
    const g = new THREE.Group(), B = makeBatch();
    B.add(boxG(0.08, 3.2, 0.08, 0, 1.6, 0), 0xdddddd); B.add(boxG(0.03, 0.7, 1.1, 0, 2.8, 0.55), 0x2ecc71);
    g.add(new THREE.Mesh(B.geometry(), vcMat)); root.add(g); return g;
  })();
  function finishU() { const q = NS.route[NS.route.length - 1]; return q.b.L - crossHalf(endNode(q.b, q.dir), q.b) - 24; }
  function placeFlag() {
    const q = NS.route[NS.route.length - 1], u = finishU(), s = toU(q.b, q.dir, u);
    const [x, z] = fromBlk(q.b, s, q.dir * (q.b.W / 2 + 1.3)); flag.position.set(x, 0, z); flag.rotation.y = headOf(q.b.r);
  }

  // which meeting cars to send, and when
  function spawnFor(k) {
    const q = NS.route[k]; if (!q || SN.spawned[k]) return;
    SN.spawned[k] = true;
    const opp = -q.dir;
    if (q.kind === 'your') { spawnAI(q.b, opp, 'go'); if (Math.random() < 0.4) spawnAI(q.b, opp, 'go', { delay: 2.6 }); }
    else if (q.kind === 'their') spawnAI(q.b, opp, 'yield');
    else if (q.kind === 'rude') spawnAI(q.b, opp, 'rude');
    else if (q.kind === 'both') spawnAI(q.b, opp, 'first');
    else spawnAI(q.b, opp, 'go', { back: 30 });
  }
  function triggers() {
    if (NS.noAuto) return;                       // tests: no automatic meeting cars
    const k = NS.k, q = NS.route[k], nx = NS.route[k + 1];
    if (!q) return;
    if (nx && !SN.spawned[k + 1] && SN.blk === q.b && SN.u > q.b.L - crossHalf(endNode(q.b, q.dir), q.b) - 48 && !(nx.kind === 'both' && !nx.aiFirst)) spawnFor(k + 1);
    if (SN.blk === q.b && SN.u > crossHalf(startNode(q.b, q.dir), q.b) + 22) spawnFor(k);
  }

  // ---------- the student: where am I ----------
  function locate() {
    const n = nodeIn(P.x, P.z, 0.5);
    let blk = null, s = 0, d = 0;
    if (!n) for (const b of BLOCKS) { const [ss, dd] = toBlk(b, P.x, P.z); if (ss >= 0 && ss <= b.L && Math.abs(dd) < b.W / 2 + 2) { blk = b; s = ss; d = dd; break; } }
    SN.node = n;
    if (blk) {
      const dir = dot([Math.sin(P.h), Math.cos(P.h)], blk.f) >= 0 ? 1 : -1;
      if (blk !== SN.blk || dir !== SN.dir) onNewBlock(blk, dir);
      SN.blk = blk; SN.dir = dir; SN.u = toU(blk, dir, s); SN.w = dir * d;
    }
  }
  function onNewBlock(blk, dir) {
    const q = NS.route[NS.k], nx = NS.route[NS.k + 1];
    if (q && q.b === blk && q.dir === dir) return;
    if (nx && nx.b === blk && nx.dir === dir) { NS.k++; return; }
    // a wrong turn (or a U-turn): a new route from here with the blocks that were left
    const left = Math.max(1, NS.route.length - NS.k - 1);
    const r = planRoute({ b: blk, dir }, left + 1);
    r.forEach(q2 => { q2.kind = kindOf(q2); if (q2.b.cls === 'both') q2.aiFirst = Math.random() < 0.5; });
    NS.route = NS.route.slice(0, NS.k + 1).concat(r); NS.k++;
    NS.wrong++;
    SN.spawned = Object.fromEntries(Object.entries(SN.spawned).filter(([kk]) => +kk <= NS.k - 1));
    for (const h of NS.HZ) if (h.k >= NS.k) h.k = -1;        // hazards on blocks that are no longer on the route are off
    placeFlag();
    api.msg(NS.route.length > NS.k ? 'New route: follow the GPS' : '', 2.5);
  }

  // ---------- rules ----------
  function mistake(t, w) { return api.mistake(t, w); }
  function putBack() {
    let pose = null;
    for (let k = SAFE.length - 1; k >= 0; k--) if (SAFE[k].t <= api.now - 1.0) { pose = SAFE[k]; break; }
    if (!pose) pose = SAFE[0];
    if (pose) { SAFE = SAFE.filter(s => s.t <= pose.t); Object.assign(P, { x: pose.x, z: pose.z, h: pose.h }); }
    Object.assign(P, { v: 0, wheel: 0, hold: 0, wasGas: false, overSpeedT: 0 });
    SN.graceT = api.now + 2; SN.overT = 0;
    const me = studentBody(0.4);
    for (const c of NS.AIS) if (c.kind === 'ai' && obb(me, Object.assign(aiBody(c), { hl: 2.4 }))) { c.gone = true; }
    for (const p of NS.peds) if (Math.hypot(p.x - P.x, p.z - P.z) < 3.2) p.done = true;
    locate();
  }
  function poseOk() {
    const f = [Math.sin(P.h), Math.cos(P.h)], r = rightOf(f);
    for (const [lx, lz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) if (!onRoad(P.x + f[0] * lz * api.carHalf + r[0] * lx * api.carHW, P.z + f[1] * lz * api.carHalf + r[1] * lx * api.carHW)) return false;
    const me = studentBody(0.3);
    for (const c of nearParked(8)) if (obb(me, c)) return false;
    for (const c of NS.AIS) if (obb(me, Object.assign(aiBody(c), { hl: 2.5 }))) return false;
    return true;
  }
  function nearParked(R) {
    const out = [];
    for (const b of BLOCKS) {
      const [s, d] = toBlk(b, P.x, P.z);
      if (s < -R || s > b.L + R || Math.abs(d) > b.W / 2 + R) continue;
      for (const c of b.cars) if (!c.special && Math.abs(c.s - s) < R) out.push(c);
    }
    return out;
  }
  function gapToParked() {           // the closest parked car beside you (lateral gap, body to body)
    const b = SN.blk; if (!b || SN.node) return 99;
    const [s, d] = toBlk(b, P.x, P.z);
    let g = 99;
    for (const c of b.cars) {
      if (c.gone) continue;
      if (Math.abs(c.s - s) < c.hl + api.carHalf - 0.2) g = Math.min(g, Math.abs(d - c.d) - api.carHW - PCW);
    }
    return g;
  }
  function inStretch(b, t, u0, u1) { return strFor(b, t).find(([a, c]) => a < u1 && c > u0) || null; }

  function rules(dt) {
    const f = [Math.sin(P.h), Math.cos(P.h)], r = rightOf(f);
    // curb
    for (const [lx, lz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      if (!onRoad(P.x + f[0] * lz * api.carHalf + r[0] * lx * api.carHW, P.z + f[1] * lz * api.carHalf + r[1] * lx * api.carHW)) {
        mistake('HIT THE CURB', 'Your car left the road. On narrow streets, go slowly and steer early.'); putBack(); return true;
      }
    }
    // crashes (not just after being put back)
    if (api.now >= SN.graceT) {
      const me = studentBody();
      for (const c of nearParked(7)) {
        if (obb(me, c)) { mistake('HIT A PARKED CAR', 'You touched a parked car. Slow down beside parked cars and keep about 1 m away from them.'); putBack(); return true; }
      }
      // mirrors: yours against their bodies, theirs against yours (counts once per car, no put-back)
      const mirrors = [-1, 1].map(sx => ({ x: P.x + f[0] * 0.62 + r[0] * sx * (api.carHW + 0.1), z: P.z + f[1] * 0.62 + r[1] * sx * (api.carHW + 0.1), h: P.h, hl: 0.1, hw: 0.1 }));
      for (const c of nearParked(6)) {
        if (c.mirrorHit) continue;
        const cf = [Math.sin(c.h), Math.cos(c.h)], cr = rightOf(cf);
        const theirs = [-1, 1].map(sx => ({ x: c.x + cf[0] * 0.93 + cr[0] * sx * 0.97, z: c.z + cf[1] * 0.93 + cr[1] * sx * 0.97, h: c.h, hl: 0.09, hw: 0.08 }));
        if (mirrors.some(m => obb(m, c)) || theirs.some(m => obb(me, m))) { c.mirrorHit = true; mistake("CLIPPED A PARKED CAR'S MIRROR", 'Your car brushed a parked car\'s side mirror. Leave about 1 m beside parked cars, and slow down where it is tight.'); }
      }
      for (const c of NS.AIS) {
        if (!c.mesh.visible) continue;
        if (obb(me, aiBody(c))) { mistake('CRASH', c.kind === 'ai' ? 'You hit another car. Where only one car fits, someone has to wait in a gap.' : 'You hit a car that was pulling out or parked. Slow down and leave room.'); putBack(); return true; }
        if (c.door && c.doorA > 0.15) {
          const [h0, h1] = doorSeg(c);
          for (let k = 0; k <= 4; k++) { const x = h0[0] + (h1[0] - h0[0]) * k / 4, z = h0[1] + (h1[1] - h0[1]) * k / 4;
            if (obb(me, { x, z, h: 0, hl: 0.05, hw: 0.05 })) { mistake('HIT AN OPEN CAR DOOR', 'A parked car\'s door opened into your path. Leave about a door\'s width (1 m) beside parked cars, and watch for people in them.'); putBack(); return true; } }
        }
      }
      for (const p of NS.peds) if (obb(me, { x: p.x, z: p.z, h: 0, hl: 0.25, hw: 0.25 }) && Math.abs(P.v) > 0.3) {
        mistake('YOU HIT A PERSON', 'People (and children) can step out between parked cars. Go slowly where you can\'t see past the cars, and be ready to stop.'); putBack(); return true;
      }
      for (const h of NS.HZ) if (h.cyc && h.cyc.on && obb(me, { x: h.cyc.x, z: h.cyc.z, h: h.cyc.h, hl: 0.9, hw: 0.3 })) {
        mistake('HIT A CYCLIST', 'Stay behind a cyclist until you can pass with at least 1 m of space.'); h.cyc.on = false; h.cyc.m.visible = false; putBack(); return true;
      }
    }
    // speed (30 in the playground zone)
    const lim = limitNow(), sp = Math.round(kmh());
    if (sp > lim + 3) { SN.overT += dt; if (SN.overT > 1.5) { SN.overT = 0; mistake('SPEEDING', lim === PLAY_LIMIT ? 'This is a playground zone: 30 km/h. Children can run out from the park or between the cars.' : 'The limit here is 50 km/h. On narrow streets with parked cars, slower is safer.'); } }
    else SN.overT = 0;
    // night and rain (same as the town)
    if (api.night && !P.lights && Math.abs(P.v) > 1) { SN.darkT += dt; if (SN.darkT > 4) { SN.darkT = 0; mistake('NO HEADLIGHTS', 'At night, turn your headlights on before you drive.'); } } else SN.darkT = 0;
    if (api.rain && P.wiper === 0 && api.drops > 260 && Math.abs(P.v) > 2) { SN.blindT += dt; if (SN.blindT > 5) { SN.blindT = 0; mistake("COULDN'T SEE THE ROAD", 'Rain covered your windshield. Turn on your wipers when it rains.'); } } else SN.blindT = 0;
    if (Math.abs(P.v) < 0.2) SN.stillT = (SN.stillT || 0) + dt; else SN.stillT = 0;
    intersections(dt);
    if (SN.blk && !SN.node) narrowRules(dt);
    return false;
  }
  function limitNow() { return SN.blk && SN.blk.play && !SN.node ? PLAY_LIMIT : LIMIT; }

  // stop signs, turns, signals
  function intersections() {
    const b = SN.blk, t = SN.dir;
    if (SN.node && !SN.inNode) { SN.inNode = SN.node; SN.entryH = P.h; SN.sigAt = P.signal; }
    if (!SN.node && SN.inNode) {                                  // out the other side
      const n = SN.inNode, dh = Math.atan2(Math.sin(P.h - SN.entryH), Math.cos(P.h - SN.entryH));
      const turn = dh > Math.PI / 4 ? 'L' : dh < -Math.PI / 4 ? 'R' : 'S';
      if (n.stop) {
        const want = turn === 'L' ? -1 : turn === 'R' ? 1 : 0;
        if (SN.sigAt !== want) {
          if (turn === 'S') mistake('SIGNAL ON BUT WENT STRAIGHT', 'Your signal told the other drivers you were turning. Only signal for a turn.');
          else mistake('NO ' + (turn === 'L' ? 'LEFT' : 'RIGHT') + ' SIGNAL', 'Signal before you turn, while you wait at the stop line.');
        }
      }
      if (turn !== 'S') P.signal = 0;
      SN.inNode = null; SN.app = null;
    }
    if (!b || SN.node) return;
    const n = endNode(b, t);
    if (!n.stop) { SN.app = { node: n, stopped: true }; return; }
    if (!SN.app || SN.app.node !== n) SN.app = { node: n, stopped: false, over: false, crossed: false };
    const A = SN.app, line = crossHalf(n, b) + 2.0, front = (b.L - SN.u) - api.carHalf - line;   // front bumper to the stop line
    if (Math.abs(P.v) < 0.15 && front <= 4 && front >= -0.6) A.stopped = true;
    if (Math.abs(P.v) < 0.15 && front < -0.6 && front > -1.6 && !A.stopped) { A.stopped = true; mistake('STOPPED PAST THE STOP LINE', 'Stop with the front of your car behind the white line.'); }
    if (!A.crossed && front < -1.6) {
      A.crossed = true;
      if (!A.stopped) mistake('RAN THE STOP SIGN', 'Come to a full stop (0 km/h) at the stop line every time.');
      else if (nodeBusy(n)) mistake('THE INTERSECTION WAS NOT CLEAR', 'Wait until the other car is all the way through the intersection before you go.');
    }
  }

  // the narrow-street rules
  function narrowRules(dt) {
    const b = SN.blk, t = SN.dir, u = SN.u, w = SN.w, hc = api.carHalf, hw = api.carHW, F = SN.flags;
    const sp = kmh(), uF = u + hc;
    const oncoming = NS.AIS.filter(c => c.kind === 'ai' && c.phase === 'blk' && c.blk === b && c.t === -t && c.mesh.visible);
    const uOf = (c) => toU(b, t, c.s);
    // 1. going into a narrow part
    const st = inStretch(b, t, uF - 0.4, uF);
    const key = st ? b.id + ':' + t + ':' + Math.round(st[0]) : null;
    if (st && P.v > 0.5 && !SN.entered[key] && uF - st[0] < 3) {
      SN.entered[key] = true;
      const mine = runsOverlapU(b, t, t, st[0], st[1]), theirs = runsOverlapU(b, -t, t, st[0], st[1]);
      for (const c of oncoming) {
        const cu = uOf(c), cFront = cu - 2.2;                  // their front, in my frame
        if (cu + 2.2 < st[0]) continue;                        // already past it (behind me)
        const inside = cFront < st[1] - 0.3 && cu + 2.2 > st[0];
        const tS = (st[1] - uF) / Math.max(P.v, 3), tA = (cFront - st[1]) / Math.max(c.v, 3);
        if (mine && !theirs && (inside || (cFront > st[1] && tA < tS + 1))) {
          mistake("DIDN'T YIELD: YOUR SIDE WAS BLOCKED", 'Parked cars were on your side, so the oncoming car had the right of way. Wait in a gap on your right (or before the parked cars) until it has gone by.'); c.faults.yield = true; break;
        }
        if (mine && theirs && (inside || (cFront - st[1] < 8 && c.v > 3))) {
          mistake('FORCED A STANDOFF', 'The other car was already in the narrow part. With cars parked on both sides, the first car in goes: wait back at a gap until it is through.'); c.faults.yield = true; break;
        }
      }
    }
    // 2. stopped where nobody can get past, with a car that has the right of way waiting for you
    //    (in the narrow part beside the parked cars, or waiting in the middle of the street instead of pulled over to the right)
    const here = inStretch(b, t, u - hc, u + hc);
    const myBlocked = occOverlapU(b, t, t, u - hc, u + hc);
    if (SN.stillT > 3) {
      const c = oncoming.find(o => { const d = uOf(o) - u; return d > 0 && d < 45 && o.v < 0.5 && !o.faults.stuck && !o.faults.yield &&
        ((here && myBlocked) || (o.blockT > 3 && o.mode === 'go' && o.role !== 'rude')); });
      if (c) { c.faults.stuck = true; mistake('STOPPED WHERE NO ONE CAN PASS', here && myBlocked
        ? 'You stopped beside the parked cars, where the other car can\'t get by. Keep going to the end of the narrow part, or wait in a gap on your side, pulled in to the right.'
        : 'The other car can\'t get by. When you wait for an oncoming car, pull over to the right (in a gap, or before the parked cars), not in the middle of the street.'); }
    }
    // 3. waiting in a bad place: in the intersection, or across a driveway
    const nIn = nodeIn(P.x, P.z, 0);
    if (Math.abs(P.v) < 0.2 && NS.AIS.some(c => c.kind === 'ai' && Math.hypot(c.x - P.x, c.z - P.z) < 70)) {
      if (nIn) { SN.waitNodeT += dt; if (SN.waitNodeT > 4 && !F.node) { F.node = true; mistake('WAITED IN THE INTERSECTION', 'Don\'t stop to wait inside the intersection. Wait before it, or in a gap along the street, so cross traffic can get through.'); } }
      const sgR = t, rightEdge = w + hw;
      const drv = b.drive[sgR].find(([a, c]) => { const ua0 = toU(b, t, a), ua1 = toU(b, t, c), lo = Math.min(ua0, ua1), hi = Math.max(ua0, ua1); return Math.min(hi, u + hc) - Math.max(lo, u - hc) > 1.0; });
      // (only when you chose this spot to wait: parked cars on your side ahead)
      if (drv && rightEdge > b.W / 2 - 1.2 && occOverlapU(b, t, t, u, u + 35)) { SN.waitDrT += dt; if (SN.waitDrT > 4 && !F['dr' + drv[2]]) { F['dr' + drv[2]] = true; mistake('BLOCKED A DRIVEWAY', 'You waited across someone\'s driveway. Pick an empty space between parked cars (or wait before the parked cars), not in front of a driveway.'); } }
    } else { SN.waitNodeT = 0; SN.waitDrT = 0; if (P.v > 2) F.node = false; }
    // 4. too close to parked cars / too fast beside them
    const g = gapToParked();
    if ((g < 0.9 && sp > 20) || (g < 0.45 && sp > 6)) { SN.closeT += dt; if (SN.closeT > 0.6) { SN.closeT = 0; mistake('TOO CLOSE TO PARKED CARS', 'Keep about 1 m (a door\'s width) between you and parked cars: a door can open or someone can step out. If there isn\'t room, slow right down.'); } }
    else SN.closeT = 0;
    if (g < 1.6 && sp > 40) { SN.fastT += dt; if (SN.fastT > 0.8) { SN.fastT = 0; mistake('TOO FAST BESIDE PARKED CARS', 'Right beside parked cars, slow down (about 30 km/h or less) so you can stop if a door opens or a child steps out.'); } }
    else SN.fastT = 0;
    // 5. too far left when nothing blocks your side
    const leftEdge = w - hw;
    const nearNode = (b.L - u) < crossHalf(endNode(b, t), b) + 14 || u < crossHalf(startNode(b, t), b) + 12;
    const needed = occOverlapU(b, t, t, u - 4, u + 25) || inStretch(b, t, u - 4, u + 25) || laneObstacle(b, t, u, w) || nearNode;
    if (leftEdge < -0.6 && P.v > 2 && !needed) { SN.leftT += dt; if (SN.leftT > 2.5) { SN.leftT = 0; mistake('TOO FAR LEFT', 'There is no centre line here, but you still keep to the right half of the street. Move left only to get past parked cars or something in your way.'); } }
    else SN.leftT = 0;
    // 6. pulled into a gap and stopped: signal left before you pull back out (CHECK)
    const tucked = w + hw > b.W / 2 - 1.0 && !occOverlapU(b, t, t, u - hc, u + hc) && occOverlapU(b, t, t, u + hc, u + hc + 14);
    if (tucked && SN.stillT > 1.2 && !SN.tucked) { SN.tucked = true; SN.tuckW = w; SN.sigOK = false; }
    if (SN.tucked) {
      if (P.signal < 0) SN.sigOK = true;
      if (w < SN.tuckW - 0.7 && P.v > 0.3) {
        if (!SN.sigOK) mistake('NO SIGNAL PULLING OUT', 'You waited in a gap, then moved back out into the street. Check your mirror and blind spot and signal left before you pull out.');
        SN.tucked = false; SN.sigBack = SN.sigOK;
      } else if (!tucked && SN.stillT === 0 && w >= SN.tuckW - 0.7 && P.v > 2) SN.tucked = false;
    }
    if (SN.sigBack && P.signal < 0 && P.v > 3 && w < SN.tuckW - 1.3) { P.signal = 0; SN.sigBack = false; api.msg('Signal off', 1.2); }
    // 7. a cyclist: at least 1 m when you pass (CHECK)
    for (const h of NS.HZ) if (h.cyc && h.cyc.on && h.cyc.state === 'ride' && h.b === b && !h.cyc.warned) {
      const [cs, cd] = toBlk(b, h.cyc.x, h.cyc.z), along = toU(b, t, cs) - u, lat = Math.abs(t * cd - w) - hw - 0.3;
      if (Math.abs(along) < hc + 0.9 && lat < 1.0 && P.v > h.cyc.v + 0.5) { h.cyc.warned = true; mistake('TOO CLOSE TO A CYCLIST', 'Give a cyclist at least 1 m when you pass. If there isn\'t room with the parked cars, stay behind until there is.'); }
    }
  }
  function laneObstacle(b, t, u, w) {     // something in your half of the street just ahead (cyclist, open door, person, car pulling out)
    for (const h of NS.HZ) if (h.cyc && h.cyc.on && h.b === b) { const [cs] = toBlk(b, h.cyc.x, h.cyc.z), a = toU(b, t, cs) - u; if (a > -6 && a < 30) return true; }
    for (const c of NS.AIS) if (c.kind !== 'ai' && c.blk === b) { const a = toU(b, t, c.s) - u; if (a > -6 && a < 30 && (c.doorA > 0.1 || c.state === 'out' || c.state === 'sig')) return true; }
    for (const p of NS.peds) if (p.b === b && p.inRoad) { const a = toU(b, t, p.s) - u; if (a > -4 && a < 30) return true; }
    return false;
  }

  // ---------- every sim step ----------
  NS.step = (dt) => {
    if (P.failed || P.done) return;
    locate();
    triggers();
    for (const c of NS.AIS) stepAI(c, dt);
    NS.AIS = NS.AIS.filter(c => { if (c.gone) { api.removeMesh(c.mesh); dyn = dyn.filter(o => o !== c.mesh); return false; } return true; });
    stepPeople(dt);
    stepHazards(dt);
    if (rules(dt)) return;
    // finish at the flag on the last block
    const q = NS.route[NS.route.length - 1];
    if (!NS.noAuto && NS.k === NS.route.length - 1 && SN.blk === q.b && SN.dir === q.dir && SN.u + api.carHalf >= finishU()) return finish();
    if (api.now - (SAFE.length ? SAFE[SAFE.length - 1].t : -9) > 0.5 && api.now >= SN.graceT && poseOk()) { SAFE.push({ t: api.now, x: P.x, z: P.z, h: P.h }); if (SAFE.length > 14) SAFE.shift(); }
  };
  function finish() {
    P.done = true;
    const t = Math.round(P.t), n = api.mistakes;
    $('doneText').textContent = 'Narrow streets: ' + NS.route.length + ' blocks, ' + NS.met + ' oncoming car' + (NS.met === 1 ? '' : 's') + ' met' + (NS.wrong ? ', ' + NS.wrong + ' wrong turn' + (NS.wrong > 1 ? 's' : '') : '') + '. Time ' + Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0') + '.';
    $('doneScore').textContent = n ? 'Finished with ' + n + (n === 1 ? ' mistake' : ' mistakes') + ' (−' + n + (n === 1 ? ' point' : ' points') + ')' : 'Finished with no mistakes (0 points). No rules broken!';
    $('doneScore').classList.toggle('neg', n > 0);
    api.fillList($('doneList')); $('doneList').hidden = !n;
    $('warn').hidden = true; $('mlist').hidden = true; $('done').hidden = false;
    api.beep(660, 0, 0.15, 0.1, 'sine'); api.beep(880, 0.16, 0.25, 0.1, 'sine');
  }
  NS.where = () => {
    if (!NS.active) return 'Narrow streets';
    const q = SN.blk, kind = { one: 'parked one side', both: 'parked both sides', wide: 'wide street' }[q ? q.cls : 'wide'];
    return SN.node ? 'Narrow streets · intersection' : 'Narrow streets · block ' + Math.min(NS.k + 1, NS.route.length) + ' (' + kind + (q && q.play ? ', playground zone' : '') + ')';
  };

  // ---------- HUD: GPS, limit, learner hint ----------
  function hintsOn() {
    if (NS.hintsOverride !== null) return NS.hintsOverride;
    const L = String((window.RR_LEVEL && window.RR_LEVEL.level) || '').toLowerCase();    // build 30: the DIFFICULTY menu (learner / standard / roadtest)
    if (L) return L.startsWith('learn');
    return !api.testMode();
  }
  function hintEl() {
    let el = document.getElementById('nsHint');
    if (!el) {
      const g = document.getElementById('gps'); if (!g) return null;
      el = document.createElement('div'); el.id = 'nsHint';
      el.style.cssText = 'order:3;width:100%;margin-top:2px;font-size:10px;line-height:1.15;color:#1b1f24;background:#ffd84a;border-radius:4px;padding:2px 4px;font-weight:700';
      g.insertBefore(el, document.getElementById('gpsCount'));
    }
    return el;
  }
  function hintNow() {
    const b = SN.blk, t = SN.dir; if (!b) return '';
    const u = SN.u;
    for (const h of NS.HZ) if (h.b === b && h.fired && api.now - h.fired < 6) return h.type === 'child' ? 'Ball in the street: a child may follow it. Slow down, cover the brake.' : 'Someone is stepping out between the cars. Slow down.';
    if (NS.doorOpen && NS.doorOpen.doorA > 0.1 && NS.doorOpen.blk === b) return 'A car door opened! Slow down and give it room.';
    for (const c of NS.AIS) if (c.kind === 'pull' && c.blk === b && c.state === 'sig') return 'A parked car is signalling: it may pull out. Cover the brake.';
    const c = NS.AIS.filter(o => o.kind === 'ai' && o.phase === 'blk' && o.blk === b && o.t === -t && o.mesh.visible).map(o => ({ o, d: toU(b, t, o.s) - u })).filter(e => e.d > 0 && e.d < 120).sort((p, q) => p.d - q.d)[0];
    if (c) {
      const st = strFor(b, t).find(([a0, a1]) => a1 > u - api.carHalf && a0 < u + c.d);
      if (c.o.blockT > 1 && c.o.mode !== 'wait' && Math.abs(P.v) < 0.5) return 'They can\'t get by: pull over to the right (or back up to a gap) so they can pass.';
      if (st) {
        const mine = runsOverlapU(b, t, t, st[0], st[1]), theirs = runsOverlapU(b, -t, t, st[0], st[1]);
        const o = c.o, theyIn = o.S && (toU(b, -t, o.s) + 2.2 > o.S[0]);
        if (mine && theirs) return theyIn || o.mode === 'go' ? 'Cars parked on both sides: they are in first. Wait in a gap on your right.' : (u + api.carHalf > st[0] ? 'You are in the narrow part first: keep going, slowly.' : 'Cars parked on both sides: only one car fits. The first car into the narrow part goes.');
        const pulledIn = SN.w + api.carHW > b.W / 2 - 1.0 && !occOverlapU(b, t, t, u - api.carHalf, u + api.carHalf);
        if (mine && pulledIn && Math.abs(P.v) < 0.5) return 'Good: wait here, pulled in to the right, until they have passed.';
        if (mine) return 'Your side is blocked: find a gap on your right (or wait before the parked cars) and let them pass.';
        if (o.role === 'rude' && o.mode === 'go') return 'They are coming anyway! Slow down, pull right and stop if you need to.';
        if (o.mode === 'wait') return 'Their side is blocked: they are waiting for you. Go through, but cover your brake.';
        return 'Their side is blocked: they should wait. Keep right and cover your brake.';
      }
    }
    if (SN.tucked) return 'Signal left before you pull back out.';
    for (const h of NS.HZ) if (h.cyc && h.cyc.on && h.b === b) return 'Cyclist ahead: stay back, or pass with at least 1 m when the way is clear.';
    if (b.play) return 'Playground zone: 30 km/h. Watch for children.';
    if (gapToParked() < 1.0 && P.v > 3) return 'Keep about 1 m from parked cars: doors can open.';
    return '';
  }
  NS.hud = () => {
    const lim = limitNow();
    $('limit').textContent = lim;
    $('limitBox').classList.toggle('school', lim === PLAY_LIMIT); $('limitBox').classList.remove('advis');
    const q = NS.route[NS.k], nx = NS.route[NS.k + 1];
    let arrow = '↑', text = 'Follow the road', dist = '', bar = 0;
    if (q && SN.blk === q.b && SN.dir === q.dir && !SN.node) {
      const n = endNode(q.b, q.dir), toLine = Math.max(0, Math.round((q.b.L - SN.u) - api.carHalf - crossHalf(n, q.b) - 2));
      bar = clamp(SN.u / q.b.L * 100, 0, 100);
      if (!nx) { arrow = '⚑'; text = 'Finish: the green flag on the right'; dist = Math.max(0, Math.round(finishU() - SN.u - api.carHalf)) + ' m'; }
      else {
        const tr = turnOf(q, nx);
        arrow = { S: '↑', L: '↰', R: '↱' }[tr];
        text = n.stop ? { S: 'Go straight', L: 'Turn left', R: 'Turn right' }[tr] + ' at the stop' : 'Follow the road ' + (tr === 'L' ? 'left' : tr === 'R' ? 'right' : '') + ' around the corner';
        dist = toLine + ' m';
      }
    } else if (SN.node && nx && q) { const tr = turnOf(q, nx); arrow = { S: '↑', L: '↰', R: '↱' }[tr]; text = { S: 'Go straight', L: 'Turn left', R: 'Turn right' }[tr]; }
    else if (SN.node && NS.route[NS.k] && SN.blk) { arrow = '↑'; text = 'Follow the road'; }
    $('gpsArrow').textContent = arrow; $('gpsText').textContent = text; $('gpsDist').textContent = dist; $('gpsBar').style.width = bar + '%';
    $('gpsCount').textContent = 'Narrow streets · block ' + Math.min(NS.k + 1, NS.route.length) + ' of ' + NS.route.length + ' · cars met ' + NS.met;
    const el = hintEl();
    if (el) { const h = hintsOn() && !P.done ? hintNow() : ''; NS.hintText = h; if (el.textContent !== h) el.textContent = h; el.hidden = !h; }
  };

  // ---------- MAP (routemap.js calls window.RR_COUNTRY_MAP first: draw this neighbourhood instead of the town) ----------
  const prevMap = window.RR_COUNTRY_MAP;
  window.RR_COUNTRY_MAP = (g, side, ov) => {
    if (!NS.active) return prevMap ? prevMap(g, side, ov) : false;
    const x0 = X0 - 30, z0 = Z0 - 30, span = Math.max(BX * 3, BZ * 2) + 60, k = side / span, oz = (side - (BZ * 2 + 60) * k) / 2;
    const at = (x, z) => [(x - x0) * k, oz + (z - z0) * k];
    g.fillStyle = '#3d5a2e'; g.fillRect(0, 0, side, side);
    for (const b of BLOCKS) {
      const [ax, az] = at(b.a.x, b.a.z), [bx, bz] = at(b.b.x, b.b.z);
      g.strokeStyle = b.cls === 'wide' ? '#7d8188' : b.cls === 'both' ? '#5b5e63' : '#4b4e53'; g.lineWidth = Math.max(3, b.W * k * 1.6); g.lineCap = 'round';
      g.beginPath(); g.moveTo(ax, az); g.lineTo(bx, bz); g.stroke();
      g.fillStyle = 'rgba(230,230,230,.55)';
      for (const c of b.cars) { const [cx, cz] = at(c.x, c.z); g.fillRect(cx - 1.2, cz - 1.2, 2.4, 2.4); }
      if (b.play) { const [mx, mz] = at(b.a.x + BX / 2, b.a.z - 20); g.fillStyle = '#c8e81e'; g.font = '800 ' + Math.round(side * 0.028) + 'px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('PLAYGROUND 30', mx, mz); }
    }
    g.strokeStyle = '#4da3ff'; g.lineWidth = Math.max(3, side * 0.012); g.beginPath();
    NS.route.forEach((q, i) => { const a = startNode(q.b, q.dir), e = endNode(q.b, q.dir), [px, pz] = at(a.x, a.z), [ex, ez] = at(e.x, e.z); if (i === 0) g.moveTo(px, pz); g.lineTo(ex, ez); });
    g.stroke();
    { const [fx, fz] = at(flag.position.x, flag.position.z); g.fillStyle = '#2ecc71'; g.beginPath(); g.arc(fx, fz, side * 0.014, 0, 7); g.fill(); }
    { const [x, y] = at(P.x, P.z); g.save(); g.translate(x, y); g.rotate(-P.h + Math.PI); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, -side * 0.025); g.lineTo(side * 0.016, side * 0.018); g.lineTo(-side * 0.016, side * 0.018); g.closePath(); g.fill(); g.restore(); }
    g.fillStyle = '#cfd8e3'; g.font = '600 ' + Math.round(side * 0.026) + 'px system-ui,sans-serif'; g.textAlign = 'left'; g.fillText('Narrow streets: dots = parked cars, blue = your route', side * 0.03, side - side * 0.03);
    return true;
  };

  // SCENARIO menu buttons with data-ns start this course
  document.querySelectorAll('[data-ns]').forEach(bt => bt.addEventListener('click', () => { api.start(); bt.blur(); }));

  // ---------- tests ----------
  NS.snap = (x, z, height = 60, w = 1200, h = 800, tilt = 0) => {
    const r = api.renderer, cam = new THREE.PerspectiveCamera(55, w / h, 1, 2000);
    cam.position.set(x, height, z + 0.01 + tilt); cam.lookAt(x, 0, z);
    const fog = scene.fog, size = new THREE.Vector2(); r.getSize(size);
    scene.fog = null; r.setScissorTest(false); r.setSize(w, h, false); r.setViewport(0, 0, w, h);
    r.render(scene, cam);
    const url = r.domElement.toDataURL('image/png');
    scene.fog = fog; r.setSize(size.x, size.y, false);
    return url;
  };
  NS.state = () => SN;
  NS.inBox = (x, z) => x >= 1500 && x <= 2600 && z >= -3000 && z <= -2200;
  NS.kindOf = kindOf; NS.strFor = strFor; NS.keepRightW = keepRightW; NS.spawnAI = spawnAI; NS.toU = toU; NS.endNode = endNode; NS.crossHalf = crossHalf; NS.tuckW = tuckW; NS.locate = locate;
  NS.place = (q, u, w) => {        // put the student on block q.b going q.dir, u metres along, w to the right of the centre
    const [x, z] = fromBlk(q.b, toU(q.b, q.dir, u), q.dir * w);
    Object.assign(P, { x, z, h: headOf([q.b.f[0] * q.dir, q.b.f[1] * q.dir]), v: 0, wheel: 0 });
    SAFE = [{ t: api.now, x: P.x, z: P.z, h: P.h }]; SN.graceT = api.now + 0.5; locate();
  };
  window.RR_NARROW = NS;
  return NS;
}
