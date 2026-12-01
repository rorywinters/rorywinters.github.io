// ==========================================================
//  HAUL TRUCK - THE MINE - V1
//  An open-pit mine for the haul truck simulator (original, made up):
//  - The pit: 4 benches (15 m tall, 45 m wide) down to a pit floor 60 m below the rim.
//  - The haul ramp spirals down the north-west wall at about 9 %, with a flat switchback
//    halfway, and safety berms on every edge where the ground drops away.
//  - On the rim: a 4-way stop (J), the crusher (north), the ready line (west), the waste dump (east, on a pile).
//  - Pit floor: the electric rope shovel (your loading point) and an excavator (the other trucks' loading point).
//  Coordinates: x = east, z = south, y = up, metres. Traffic keeps RIGHT (see the help text).
//  Exports the shapes the simulator needs: height(x, z), roads, berms, zones, signs, build(scene).
// ==========================================================
import * as THREE from 'three';

export const PIT = { rim: 360, bench: 45, face: 9, step: 15, levels: 4, floorY: -60 };
export const ROAD_HW = 17;          // road half-width (34 m: about 3.5 truck widths, two lanes)
export const LANE = 8.5;            // lane centre offset from the road centre line
const BLEND = 14;                   // ground blends from the road edge to the natural ground over this many metres

// ---------- the natural ground: terraced pit, flat rim, the waste dump pile ----------
const noise = (x, z) => Math.sin(x * 0.051 + z * 0.023) * 0.5 + Math.sin(x * 0.013 - z * 0.037) * 0.8 + Math.sin(x * 0.11 + z * 0.093) * 0.15;
export const DUMP = { x0: 470, x1: 600, z0: -500, z1: -340, y: 12 };      // waste dump platform (top)
function pitY(r) {
  const P = PIT; if (r >= P.rim) return 0;
  const d = P.rim - r, k = Math.floor(d / P.bench);
  if (k >= P.levels) return P.floorY;
  const local = d - k * P.bench;
  if (local < P.face) { const t = local / P.face; return -P.step * k - P.step * (t * t * (3 - 2 * t)); }
  return -P.step * (k + 1);
}
export function groundY(x, z) {
  const r = Math.hypot(x, z);
  let y = pitY(r);
  let flat = 1;
  for (const zn of zones) { const d = Math.hypot(x - zn.x, z - zn.z); if (d < zn.r + 40) flat = Math.min(flat, Math.max(0, (d - zn.r) / 40)); }
  if (r > PIT.rim + 6) y += noise(x, z) * 0.6 * flat * Math.min(1, (r - PIT.rim - 6) / 30);
  else if (r < PIT.rim - 2) y += noise(x, z) * 0.25 * flat;
  // waste dump pile: flat top, 1.5 : 1 sides (angle of repose)
  const dx = Math.max(DUMP.x0 - x, 0, x - DUMP.x1), dz = Math.max(DUMP.z0 - z, 0, z - DUMP.z1);
  const d = Math.hypot(dx, dz), pile = DUMP.y - d / 1.5;
  if (pile > y) y = pile;
  return y;
}

// ---------- roads: centre lines with heights, limits and names ----------
// Each road = { id, name, pts: [{x, y, z, s, lim}], len, twoWay }
export const roads = [];
function addRoad(id, name, pts, lim, opts = {}) {
  // resample every 3 m
  const out = []; let s = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], L = Math.hypot(b.x - a.x, b.z - a.z), n = Math.max(1, Math.ceil(L / 3));
    for (let j = 0; j < n; j++) { const t = j / n; out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t }); }
  }
  out.push({ ...pts[pts.length - 1] });
  for (let i = 0; i < out.length; i++) { if (i) s += Math.hypot(out[i].x - out[i - 1].x, out[i].z - out[i - 1].z); out[i].s = s; out[i].lim = typeof lim === 'function' ? lim(out[i], s) : lim; }
  const r = Object.assign({ id, name, pts: out, len: s, hw: ROAD_HW }, opts); roads.push(r); return r;
}
const P = (x, y, z) => ({ x, y, z });
export const J = P(0, 0, -420);            // the 4-way stop on the rim
export const CRUSHER = { x: 0, z: -585, blockZ: -572 };   // the stop block is at z = -572, the truck backs NORTH to it
export const READY = { x: -420, z: -420 };
export const SHOVEL = { x: 70, z: 70, y: PIT.floorY };     // the rope shovel on the pit floor
export const SPOT = { x: 70, z: 38, heading: 0 };          // where the truck's dump body goes (truck faces south, heading 0)
export const EXC = { x: -110, z: 60, y: PIT.floorY };      // the excavator that loads the other trucks

// the ramp: leg 1 (radius 345 -> 310, y 0 -> -30), the switchback, leg 2 (radius 250 -> 205, y -30 -> -60)
function rampPts() {
  // from the 4-way stop south, then a smooth right-hand curve (radius 40 m) onto the ramp heading west
  const a0 = -Math.PI / 2 - Math.asin(40 / 352), zc = 352 * Math.sin(a0) - 40;
  const pts = [P(0, 0, J.z)];
  for (let i = 0; i <= 10; i++) { const th = Math.PI / 2 * i / 10; pts.push(P(-40 + 40 * Math.cos(th), 0, zc + 40 * Math.sin(th))); }
  const L1 = 340, n1 = 60;
  const r1a = 352, r1b = 310;
  // leg 1 goes counter-clockwise seen from above (toward the west)
  let ang = a0, aEnd1 = 0;
  const arc1 = []; let sAcc = 0;
  // pick the angle step so the arc length is L1
  const meanR = (r1a + r1b) / 2, dAng = L1 / meanR / n1;
  for (let i = 0; i <= n1; i++) { const t = i / n1, r = r1a + (r1b - r1a) * t, a = a0 - dAng * i; arc1.push(P(r * Math.cos(a), -30 * t, r * Math.sin(a))); aEnd1 = a; }
  pts.push(...arc1.slice(1));
  // the switchback: a flat half circle of radius 30 around the point at radius 280, further along the arc
  const cR = 280, cA = aEnd1, tx = Math.sin(cA), tz = -Math.cos(cA);     // direction of travel (counter-clockwise = angle decreasing)
  const fwd = { x: Math.sin(cA) * 1, z: -Math.cos(cA) * 1 };
  // counter-clockwise travel at angle a: d/da (cos a, sin a) * (-1) = (sin a, -cos a)
  const rad = { x: Math.cos(cA), z: Math.sin(cA) };
  const C = { x: cR * rad.x, z: cR * rad.z };
  for (let i = 1; i < 18; i++) { const ph = Math.PI * i / 18; pts.push(P(C.x + 30 * (Math.cos(ph) * rad.x + Math.sin(ph) * fwd.x), -30, C.z + 30 * (Math.cos(ph) * rad.z + Math.sin(ph) * fwd.z))); }
  void tx; void tz;
  // leg 2: back clockwise (angle increasing), radius 250 -> 205, y -30 -> -60
  const L2 = 330, n2 = 60, r2a = 250, r2b = 205, dAng2 = L2 / ((r2a + r2b) / 2) / n2;
  for (let i = 0; i <= n2; i++) { const t = i / n2, r = r2a + (r2b - r2a) * t, a = cA + dAng2 * i; pts.push(P(r * Math.cos(a), -30 - 30 * t, r * Math.sin(a))); }
  // onto the pit floor, toward the shovel
  const last = pts[pts.length - 1];
  pts.push(P(last.x * 0.8 + 10, -60, last.z * 0.8 + 10));
  pts.push(P(40, -60, -60));
  return pts;
}
export let RAMP_TOP_S = 0, RAMP_BOT_S = 0;
export function buildRoads() {
  if (roads.length) return;
  addRoad('A', 'Ready line road', [P(READY.x + 50, 0, J.z), P(J.x, 0, J.z)], 50);
  addRoad('B', 'Crusher road', [P(J.x, 0, J.z), P(0, 0, -540)], 50);
  addRoad('D', 'Waste dump road', [P(J.x, 0, J.z), P(330, 0, J.z), P(DUMP.x0, DUMP.y, J.z), P(DUMP.x1 - 60, DUMP.y, J.z)], (p) => p.x > 320 ? 30 : 50);
  const c = addRoad('C', 'Haul ramp', rampPts(), (p, s) => (s < 55 ? 50 : p.y < -59.5 ? 30 : 30));
  // where the slope starts and ends along road C
  for (const p of c.pts) { if (!RAMP_TOP_S && p.y < -0.5) RAMP_TOP_S = p.s; if (p.y > -59.5) RAMP_BOT_S = p.s; }
}

// ---------- zones: big flat pads with their own limits ----------
export const zones = [
  { id: 'ready', name: 'Ready line', x: READY.x - 10, z: READY.z, r: 52, lim: 15 },
  { id: 'crusher', name: 'Crusher pad', x: 0, z: -548, r: 48, lim: 15 },
  { id: 'dumpTop', name: 'Waste dump', x: 545, z: -420, r: 70, lim: 15 },
  { id: 'load', name: 'Loading area', x: 60, z: 30, r: 90, lim: 15 },
  { id: 'exc', name: 'Loading area 2', x: -110, z: 40, r: 70, lim: 15 },
];

// ---------- spatial hash of road segments (for heights and "which road am I on") ----------
const CELL = 24, grid = new Map();
const key = (i, j) => i * 100003 + j;
function indexRoads() {
  grid.clear();
  roads.forEach((r, ri) => {
    for (let i = 0; i < r.pts.length - 1; i++) {
      const a = r.pts[i], b = r.pts[i + 1], pad = r.hw + BLEND + 2;
      const i0 = Math.floor((Math.min(a.x, b.x) - pad) / CELL), i1 = Math.floor((Math.max(a.x, b.x) + pad) / CELL);
      const j0 = Math.floor((Math.min(a.z, b.z) - pad) / CELL), j1 = Math.floor((Math.max(a.z, b.z) + pad) / CELL);
      for (let ii = i0; ii <= i1; ii++) for (let jj = j0; jj <= j1; jj++) { const k = key(ii, jj); let l = grid.get(k); if (!l) grid.set(k, l = []); l.push(ri * 10000 + i); }
    }
  });
}
// nearest road point: { road, i, d (signed: + = right of the road direction), y, s, t, dirx, dirz }
export function nearRoad(x, z) {
  const l = grid.get(key(Math.floor(x / CELL), Math.floor(z / CELL))); if (!l) return null;
  let best = null;
  for (const code of l) {
    const r = roads[(code / 10000) | 0], i = code % 10000, a = r.pts[i], b = r.pts[i + 1];
    const vx = b.x - a.x, vz = b.z - a.z, L2 = vx * vx + vz * vz || 1;
    let t = ((x - a.x) * vx + (z - a.z) * vz) / L2; t = t < 0 ? 0 : t > 1 ? 1 : t;
    const px = a.x + vx * t, pz = a.z + vz * t, d = Math.hypot(x - px, z - pz);
    if (!best || d < best.ad) {
      const L = Math.sqrt(L2), side = ((x - a.x) * (-vz) + (z - a.z) * vx) / L;     // + = RIGHT of the road's direction (x east, z south)
      best = { road: r, i, ad: d, d: side, y: a.y + (b.y - a.y) * t, s: a.s + (b.s - a.s) * t, dirx: vx / L, dirz: vz / L, lim: a.lim };
    }
  }
  return best;
}
// ground height with the roads cut in
export function height(x, z) {
  const g = groundY(x, z), n = nearRoad(x, z);
  if (!n) return g;
  const hw = n.road.hw;
  if (n.ad <= hw + 1) return n.y;
  if (n.ad < hw + 1 + BLEND) { let t = (n.ad - hw - 1) / BLEND; t = t * t * (3 - 2 * t); return n.y + (g - n.y) * t; }
  return g;
}
export function isRoadSurface(x, z) { const n = nearRoad(x, z); return !!(n && n.ad <= n.road.hw); }

// ---------- berms (safety berms on the road edges where the ground drops, plus dump berms) ----------
// berms = [{ ax, az, bx, bz, kind: 'edge' | 'dump' | 'ready' | 'block', h }]
export const berms = [];
function bermsAlongRoads() {
  for (const r of roads) {
    for (const side of [-1, 1]) {
      let run = [];
      const flush = () => { if (run.length > 1) for (let i = 0; i < run.length - 1; i++) berms.push({ ax: run[i].x, az: run[i].z, bx: run[i + 1].x, bz: run[i + 1].z, ay: run[i].y, by: run[i + 1].y, kind: 'edge', h: 2.2 }); run = []; };
      for (let i = 0; i < r.pts.length; i += 2) {
        const p = r.pts[i], q = r.pts[Math.min(i + 1, r.pts.length - 1)], pp = r.pts[Math.max(i - 1, 0)];
        const dx = q.x - pp.x, dz = q.z - pp.z, L = Math.hypot(dx, dz) || 1;
        const nx = -dz / L * side, nz = dx / L * side;     // side normal
        const ex = p.x + nx * (r.hw + 2), ez = p.z + nz * (r.hw + 2);
        const drop = p.y - groundY(p.x + nx * (r.hw + 16), p.z + nz * (r.hw + 16));
        // skip near the 4-way stop and where another road is right there (junctions, the switchback)
        const nr = nearRoad(ex, ez), other = nr && nr.road !== r && nr.ad < nr.road.hw + 3;
        const nearJ = Math.hypot(p.x - J.x, p.z - J.z) < 40;
        const inZone = zones.some(zn => Math.hypot(ex - zn.x, ez - zn.z) < zn.r * 0.8);
        if (drop > 2.5 && !other && !nearJ && !inZone) run.push({ x: ex, z: ez, y: p.y });
        else flush();
      }
      flush();
    }
  }
}
function fixedBerms() {
  const add = (ax, az, bx, bz, kind, h, y) => berms.push({ ax, az, bx, bz, ay: y, by: y, kind, h });
  // waste dump edge (east side of the pile top): back up to it and dump over it
  add(DUMP.x1 - 3, DUMP.z0 + 25, DUMP.x1 - 3, DUMP.z1 - 25, 'dump', 2.0, DUMP.y);
  // ready line: a berm behind the parked trucks (west)
  add(READY.x - 38, READY.z - 60, READY.x - 38, READY.z + 60, 'ready', 2.2, 0);
  // the crusher stop block (concrete, the truck backs north to it)
  add(-11, CRUSHER.blockZ, 11, CRUSHER.blockZ, 'block', 1.6, 0);
}

// ---------- signs ----------
export const signs = [];      // { x, z, y, rot, kind, text }
function addSigns() {
  // 4-way stop at J: one stop sign on the right of each approach
  const S = (x, z, rot, kind, text) => signs.push({ x, z, y: height(x, z), rot, kind, text });
  S(J.x - 22, J.z + 20, -Math.PI / 2, 'stop');   // for trucks from the ready line (heading east), on their right
  S(J.x + 20, J.z + 24, 0, 'stop');              // from the ramp (heading north)
  S(J.x + 24, J.z - 20, Math.PI / 2, 'stop');    // from the waste dump (heading west)
  S(J.x - 20, J.z - 24, Math.PI, 'stop');        // from the crusher (heading south)
  S(-90, J.z + 20, -Math.PI / 2, 'limit', '50');
  S(-24, -392, Math.PI, 'limit', '30');
  S(-24, -372, Math.PI, 'text', 'HAUL RAMP|9% GRADE|MAX 30 km/h|KEEP RIGHT');
  S(-24, -470, Math.PI, 'text', 'KEEP RIGHT|STOP AHEAD');
  S(20, -515, 0, 'text', 'CRUSHER|15 km/h|BACK TO|STOP BLOCK');
  S(READY.x + 70, J.z - 20, Math.PI / 2, 'text', 'READY LINE|15 km/h');
  S(DUMP.x0 - 20, J.z + 20, -Math.PI / 2, 'text', 'WASTE DUMP|15 km/h|DUMP AT|THE BERM');
}
export const RAMP_SIGNS = [];

// ---------- the scene ----------
const mats = {};
function mat(name, opts) { return mats[name] || (mats[name] = new THREE.MeshLambertMaterial(opts)); }
export function build(scene, quality = 'normal') {
  buildRoads(); indexRoads();
  if (!berms.length) { bermsAlongRoads(); fixedBerms(); addSigns(); }
  const group = new THREE.Group(); scene.add(group);
  // terrain heightfield
  const SIZE = 1500, N = quality === 'low' ? 220 : 300, half = SIZE / 2, cx = 60, cz = -150;
  const geo = new THREE.PlaneGeometry(SIZE, SIZE, N, N); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3);
  const cRock = new THREE.Color(0xa0714a), cRim = new THREE.Color(0x8f8a6a), cFace = new THREE.Color(0x6e4c33), cRoad = new THREE.Color(0x7d6a58), cGrass = new THREE.Color(0x6f7d4a), cDump = new THREE.Color(0x8b7d6b);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + cx, z = pos.getZ(i) + cz; pos.setX(i, x); pos.setZ(i, z);
    const y = height(x, z); pos.setY(i, y);
    const r = Math.hypot(x, z), g = groundY(x, z);
    if (isRoadSurface(x, z)) tmp.copy(cRoad);
    else if (r > PIT.rim + 4) { tmp.copy(g > 1.5 ? cDump : cRim); if (r > PIT.rim + 150 && g < 1.5) tmp.lerp(cGrass, Math.min(1, (r - PIT.rim - 150) / 120)); }
    else { const s1 = groundY(x + 2, z), s2 = groundY(x, z + 2); const steep = Math.hypot(s1 - g, s2 - g) / 2; tmp.copy(steep > 0.5 ? cFace : cRock); tmp.offsetHSL(0, 0, (Math.sin(y * 0.7) * 0.03)); }
    col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  const terrain = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true }));
  terrain.receiveShadow = true; group.add(terrain);
  void half;
  // roads: a ribbon on top with exact edges, plus orange delineator posts on the edges
  const rp = [], ri = [], rc = [];
  const postPos = [];
  for (const r of roads) {
    const base = rp.length / 3;
    for (let i = 0; i < r.pts.length; i++) {
      const p = r.pts[i], q = r.pts[Math.min(i + 1, r.pts.length - 1)], pp = r.pts[Math.max(i - 1, 0)];
      const dx = q.x - pp.x, dz = q.z - pp.z, L = Math.hypot(dx, dz) || 1, nx = -dz / L, nz = dx / L;
      for (const sd of [-1, 1]) { rp.push(p.x + nx * r.hw * sd, p.y + 0.12, p.z + nz * r.hw * sd); const w = 0.47 + 0.03 * Math.sin(p.s * 0.21 + sd); rc.push(w, w * 0.86, w * 0.74); }
      if (i < r.pts.length - 1) { const a = base + i * 2; ri.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
      if (i % 12 === 0) for (const sd of [-1, 1]) postPos.push([p.x + nx * (r.hw - 0.5) * sd, p.y, p.z + nz * (r.hw - 0.5) * sd]);
    }
  }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3)); rg.setAttribute('color', new THREE.Float32BufferAttribute(rc, 3)); rg.setIndex(ri); rg.computeVertexNormals();
  const roadMesh = new THREE.Mesh(rg, new THREE.MeshLambertMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, side: THREE.DoubleSide }));
  roadMesh.receiveShadow = true; group.add(roadMesh);
  // berms: trapezoid strips of broken rock
  const bp = [], bi = [];
  for (const b of berms) {
    const L = Math.hypot(b.bx - b.ax, b.bz - b.az) || 1, nx = -(b.bz - b.az) / L, nz = (b.bx - b.ax) / L;
    const wB = b.kind === 'block' ? 0.8 : 2.6, wT = b.kind === 'block' ? 0.8 : 0.6, base = bp.length / 3;
    const ya = b.kind === 'edge' ? b.ay : height(b.ax, b.az), yb = b.kind === 'edge' ? b.by : height(b.bx, b.bz);
    const ext = b.kind === 'block' ? 0 : 1.0, ex = (b.bx - b.ax) / L * ext, ez = (b.bz - b.az) / L * ext;
    const v = (x, y, z) => bp.push(x, y, z);
    for (const [x, z, y] of [[b.ax - ex, b.az - ez, ya], [b.bx + ex, b.bz + ez, yb]]) {
      v(x - nx * wB, y - 0.3, z - nz * wB); v(x - nx * wT, y + b.h, z - nz * wT); v(x + nx * wT, y + b.h, z + nz * wT); v(x + nx * wB, y - 0.3, z + nz * wB);
    }
    for (let k = 0; k < 3; k++) bi.push(base + k, base + 4 + k, base + k + 1, base + k + 1, base + 4 + k, base + 5 + k);
  }
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3)); bg.setIndex(bi); bg.computeVertexNormals();
  const bermMesh = new THREE.Mesh(bg, new THREE.MeshLambertMaterial({ color: 0x8a6446, side: THREE.DoubleSide, flatShading: true }));
  bermMesh.castShadow = false; bermMesh.receiveShadow = true; group.add(bermMesh);
  // the crusher stop block: concrete (on top of the berm mesh, painted)
  const blk = new THREE.Mesh(new THREE.BoxGeometry(22, 1.6, 1.6), mat('conc', { color: 0xbfbab0 }));
  blk.position.set(0, 0.8, CRUSHER.blockZ - 0.2); group.add(blk);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(22.1, 0.4, 1.65), mat('ystripe', { color: 0xf2c200 })); stripe.position.set(0, 1.25, CRUSHER.blockZ - 0.2); group.add(stripe);
  // delineator posts (instanced)
  const postG = new THREE.CylinderGeometry(0.12, 0.12, 1.4, 5); postG.translate(0, 0.7, 0);
  const posts = new THREE.InstancedMesh(postG, mat('post', { color: 0xff7a1a }), postPos.length); const m4 = new THREE.Matrix4();
  postPos.forEach((p, i) => { m4.makeTranslation(p[0], p[1], p[2]); posts.setMatrixAt(i, m4); }); group.add(posts);
  // rocks (instanced): on the benches, the pit floor and the rim
  const rockG = new THREE.DodecahedronGeometry(1, 0), nR = quality === 'low' ? 250 : 500;
  const rocks = new THREE.InstancedMesh(rockG, mat('rock', { color: 0x7d5a40, flatShading: true }), nR);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), ps = new THREE.Vector3();
  for (let i = 0; i < nR; i++) {
    let x, z, tries = 0;
    do { const a = rnd() * Math.PI * 2, r = 80 + rnd() * 520; x = Math.cos(a) * r; z = Math.sin(a) * r; tries++; } while ((isRoadSurface(x, z) || nearRoadEdge(x, z) || zones.some(zn => Math.hypot(x - zn.x, z - zn.z) < zn.r)) && tries < 20);
    const s = 0.4 + rnd() * rnd() * 3;
    e.set(rnd() * 3, rnd() * 3, rnd() * 3); q.setFromEuler(e); sc.set(s, s * (0.6 + rnd() * 0.4), s); ps.set(x, height(x, z) + s * 0.3, z);
    m4.compose(ps, q, sc); rocks.setMatrixAt(i, m4);
  }
  group.add(rocks);
  // signs
  for (const s of signs) group.add(makeSign(s));
  // the crusher building, hopper and conveyor
  group.add(makeCrusher());
  // ready line paint marks (stall lines) on the ground
  const stallM = mat('stall', { color: 0xe8e1c8 });
  for (let k = -2; k <= 2; k++) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(22, 0.1, 0.5), stallM);
    line.position.set(READY.x - 26, 0.15, READY.z + k * 16 + 8); group.add(line);
  }
  // power line poles along the rim (the shovel runs on electricity: its trailing cable)
  return { group, terrain };
}
function nearRoadEdge(x, z) { const n = nearRoad(x, z); return !!(n && n.ad < n.road.hw + 5); }

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function makeSign(s) {
  const g = new THREE.Group(); g.position.set(s.x, s.y, s.z); g.rotation.y = s.rot;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 6, 6), mat('pole', { color: 0x777777 })); pole.position.y = 3; g.add(pole);
  let tex, w = 3, h = 3;
  if (s.kind === 'stop') tex = canvasTex(128, 128, (c) => { c.fillStyle = '#fff'; oct(c, 64, 64, 62); c.fillStyle = '#c8102e'; oct(c, 64, 64, 56); c.fillStyle = '#fff'; c.font = 'bold 38px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('STOP', 64, 66); });
  else if (s.kind === 'limit') tex = canvasTex(96, 128, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 96, 128); c.strokeStyle = '#000'; c.lineWidth = 6; c.strokeRect(4, 4, 88, 120); c.fillStyle = '#000'; c.textAlign = 'center'; c.font = 'bold 20px Arial'; c.fillText('MAX', 48, 34); c.font = 'bold 50px Arial'; c.fillText(s.text, 48, 86); c.font = 'bold 16px Arial'; c.fillText('km/h', 48, 112); });
  else { const lines = s.text.split('|'); h = 1 + lines.length * 0.9; w = 5; tex = canvasTex(256, 52 + lines.length * 46, (c, W, H) => { c.fillStyle = '#f2c200'; c.fillRect(0, 0, W, H); c.strokeStyle = '#111'; c.lineWidth = 8; c.strokeRect(4, 4, W - 8, H - 8); c.fillStyle = '#111'; c.textAlign = 'center'; c.font = 'bold 38px Arial'; lines.forEach((l, i) => c.fillText(l, W / 2, 64 + i * 46)); }); }
  if (s.kind === 'limit') { w = 2.4; h = 3.2; }
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, fog: true }));
  face.position.set(0, 6 + h / 2 - 0.5, 0.06); g.add(face);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat('signBack', { color: 0x8a8f96 })); back.rotation.y = Math.PI; back.position.set(0, 6 + h / 2 - 0.5, 0.02); g.add(back);
  if (s.kind === 'text' || s.kind === 'limit') { const pole2 = pole.clone(); pole2.position.x = 0.01; g.add(pole2); }
  return g;
}
function oct(c, x, y, r) { c.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; c.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } c.closePath(); c.fill(); }

function makeCrusher() {
  const g = new THREE.Group();
  const conc = mat('conc', { color: 0xbfbab0 }), steel = mat('steel', { color: 0x5d6a78 }), yel = mat('yel', { color: 0xe0a800 });
  // the hopper: a dark pit behind the stop block with concrete walls
  const hop = new THREE.Mesh(new THREE.BoxGeometry(22, 0.2, 14), mat('dark', { color: 0x2a2420 })); hop.position.set(0, 0.2, CRUSHER.blockZ - 8); g.add(hop);
  for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(2, 9, 18), conc); w.position.set(sx * 12, 4.5, CRUSHER.blockZ - 8); g.add(w); }
  const back = new THREE.Mesh(new THREE.BoxGeometry(26, 14, 3), conc); back.position.set(0, 7, CRUSHER.blockZ - 17); g.add(back);
  // the crusher house
  const house = new THREE.Mesh(new THREE.BoxGeometry(30, 22, 20), steel); house.position.set(0, 11, CRUSHER.blockZ - 29); g.add(house);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(31, 1, 21), yel); roof.position.set(0, 22.5, CRUSHER.blockZ - 29); g.add(roof);
  // conveyor going north-east
  const conv = new THREE.Mesh(new THREE.BoxGeometry(3, 2, 140), steel); conv.position.set(40, 18, CRUSHER.blockZ - 80); conv.rotation.y = -0.5; conv.rotation.x = -0.12; g.add(conv);
  const pile = new THREE.Mesh(new THREE.ConeGeometry(30, 22, 10), mat('ore', { color: 0x6f5a4a, flatShading: true })); pile.position.set(78, 11, CRUSHER.blockZ - 140); g.add(pile);
  // the walls along the sides of the pad so the truck has to line up
  return g;
}
