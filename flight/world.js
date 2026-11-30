// ==========================================================
//  SKY READY - WORLD - V1 (draft)
//  Rory: "same world as Road Ready". A lighter copy of the Road Ready town
//  and the P7g country road, built from the SAME layout numbers as
//  driving/road-ready/sim.js (B = 110 m grid, EXT, roundabouts on the east
//  and west streets, traffic lights at the centre corner, the parking lot,
//  the divided highway at z = 55 with the overpass, the practice lot, and the
//  country road from x = 4000). Seen from the air it uses less detail:
//  houses and trees are instanced boxes and cones, no signs or curbs.
//  Nothing here changes the car simulator.
//  Sky Ready Field (made up): runway 09/27, 1000 m x 23 m, between the town and
//  the country road; parallel taxiway, apron, hangars, windsock, PAPI lights.
//  A grass farm strip (18/36) near the country road for cross-country flights.
//  Manitoba-style 1-mile section grid of fields, a lake and a river.
//  Map: north = -z, east = +x (same as Road Ready).
// ==========================================================
import * as THREE from 'three';

// ---------- the same layout numbers as Road Ready (driving/road-ready/sim.js) ----------
const B = 110, EXT = B + 70;
const LOT = { x0: -100, x1: -20, z0: 110 + 11.5, z1: 110 + 33.5 };
const HW = { z: 55, e0: 45.3, e1: 64.7, hi: 5.4, lo: -3.4, len: 450 };
const OVP = { x: 0, z0: 16, za: 44.6, zb: 65.4, z1: 94, top: 2.1, half: 5.6 };
const PLOT = { x0: -165, x1: 165, z0: 470, z1: 665 };            // practicelot.js LOTB
const CR = {
  X0: 4000, Z0: 400, SMIN: -200, SMAX: 2300, DS: 2, GRAVEL: 950, PAVE_EDGE: 3.6, GRAV_EDGE: 4.1, SHOULDER: 5.0,
  BUMPS: [[190, 160, 1.0], [440, 170, 7], [700, 140, -2], [1070, 150, 1.4], [1340, 150, 6.5], [1600, 120, -1.5], [1840, 150, 1.6]],
  CURVES: [[620, 840, 0.49], [1480, 1720, -0.56]], APPROACH: [[900, 935, 1]],
};
// ---------- Sky Ready airport ----------
export const RWY = { x0: 2400, x1: 3400, z: -300, w: 23, name: ['09', '27'] };
export const TWY = { z: -190, w: 12, conn: [2420, 2900, 3380], hold: -245 };   // taxiway south of the runway; hold lines 55 m from the centre line
export const APRON = { x0: 2800, x1: 3050, z0: -184, z1: -110 };
export const SOCK = { x: 3290, z: -262 };
export const STRIP = { x: 5200, z0: -1500, z1: -900, w: 25, name: ['36', '18'] };
export const TOWN = { x0: -240, x1: 240, z0: -240, z1: 240 };
export const LAKE = { x: 1250, z: -1650, r: 430 };
export const PAPI = [{ x: RWY.x1 - 300, z: RWY.z + 26, hdg: 270 }, { x: RWY.x0 + 300, z: RWY.z - 26, hdg: 90 }];

let seed = 12345;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const rr = (a, b) => a + rnd() * (b - a);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const M = (c, extra = {}) => new THREE.MeshLambertMaterial(Object.assign({ color: c }, extra));
const riverX = (z) => 540 + 70 * Math.sin(z / 330) + 28 * Math.sin(z / 97 + 1);
const lakeR = (a) => LAKE.r * (1 + 0.18 * Math.sin(3 * a + 0.5) + 0.1 * Math.sin(5 * a + 2));

// ---------- the country road centre line (same maths as Road Ready P7g) ----------
function crH(s) { let y = 0; for (const [c, w, h] of CR.BUMPS) { const u = (s - c) / w; if (u > -1 && u < 1) { const k = Math.cos(Math.PI * u / 2); y += h * k * k; } } return y; }
function crK(s) { for (const [s0, s1, turn] of CR.CURVES) { if (s < s0 || s > s1) continue; const R = 60, km = turn / (s1 - s0 - R); return km * Math.min(1, (s - s0) / R, (s1 - s) / R); } return 0; }
const crSS = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const CRN = Math.round((CR.SMAX - CR.SMIN) / CR.DS) + 1;
const CRX = new Float64Array(CRN), CRZ = new Float64Array(CRN), CRHD = new Float64Array(CRN);
{
  let x = 0, z = 0, h = Math.PI;
  for (let i = 0; i < CRN; i++) {
    CRX[i] = x; CRZ[i] = z; CRHD[i] = h;
    const s = CR.SMIN + i * CR.DS, hm = h + crK(s + CR.DS / 2) * CR.DS / 2;
    x += Math.sin(hm) * CR.DS; z += Math.cos(hm) * CR.DS; h += crK(s + CR.DS / 2) * CR.DS;
  }
  const i0 = Math.round(-CR.SMIN / CR.DS), ox = CR.X0 - CRX[i0], oz = CR.Z0 - CRZ[i0];
  for (let i = 0; i < CRN; i++) { CRX[i] += ox; CRZ[i] += oz; }
}
function crPoint(s, d = 0) {
  const f = Math.max(0, Math.min(CRN - 1.0001, (s - CR.SMIN) / CR.DS)), i = Math.floor(f), t = f - i;
  const x = CRX[i] + (CRX[i + 1] - CRX[i]) * t, z = CRZ[i] + (CRZ[i + 1] - CRZ[i]) * t, h = CRHD[i] + (CRHD[i + 1] - CRHD[i]) * t;
  return [x - Math.cos(h) * d, z + Math.sin(h) * d, h];
}
function crProj(x, z) {                 // nearest centre-line sample (good enough for the terrain)
  let best = 1e18, bi = 0;
  for (let i = 0; i < CRN; i += 4) { const d = (CRX[i] - x) ** 2 + (CRZ[i] - z) ** 2; if (d < best) { best = d; bi = i; } }
  for (let i = Math.max(0, bi - 4); i <= Math.min(CRN - 1, bi + 4); i++) { const d = (CRX[i] - x) ** 2 + (CRZ[i] - z) ** 2; if (d <= best) { best = d; bi = i; } }
  const h = CRHD[bi], dx = x - CRX[bi], dz = z - CRZ[bi];
  const along = dx * Math.sin(h) + dz * Math.cos(h);
  return { s: CR.SMIN + bi * CR.DS + along, d: -dx * Math.cos(h) + dz * Math.sin(h) };
}
function crCross(s, d) {
  const a = Math.abs(d), e = s >= CR.GRAVEL ? CR.GRAV_EDGE : CR.PAVE_EDGE;
  if (a <= e) return 0;
  let y = -0.04 * (Math.min(a, CR.SHOULDER) - e);
  if (a > CR.SHOULDER) {
    const fill = CR.APPROACH.some(([s0, s1, side]) => s >= s0 - 6 && s <= s1 + 6 && Math.sign(d) === side);
    y -= (fill ? 0 : 1.1) * (a < 9.5 ? crSS((a - 5) / 3) : 1 - crSS((a - 9.5) / 3.5));
    const g = Math.max(0, Math.min(1, (a - 14) / 30));
    y += g * (1.3 * Math.sin(s / 41 + d / 27) + 0.9 * Math.sin(d / 53 - s / 77));
  }
  return y;
}
// the country area box (a height grid; flat ground everywhere else)
let cx0 = 1e9, cx1 = -1e9, cz0 = 1e9, cz1 = -1e9;
for (let i = 0; i < CRN; i++) { cx0 = Math.min(cx0, CRX[i]); cx1 = Math.max(cx1, CRX[i]); cz0 = Math.min(cz0, CRZ[i]); cz1 = Math.max(cz1, CRZ[i]); }
export const CBOX = { x0: Math.floor(cx0 - 260), x1: Math.ceil(cx1 + 260), z0: Math.floor(cz0 - 200), z1: Math.ceil(cz1 + 200), step: 10 };
const CNX = Math.round((CBOX.x1 - CBOX.x0) / CBOX.step) + 1, CNZ = Math.round((CBOX.z1 - CBOX.z0) / CBOX.step) + 1;
CBOX.x1 = CBOX.x0 + (CNX - 1) * CBOX.step; CBOX.z1 = CBOX.z0 + (CNZ - 1) * CBOX.step;
const CH = new Float32Array(CNX * CNZ);
for (let j = 0; j < CNZ; j++) for (let i = 0; i < CNX; i++) {
  const x = CBOX.x0 + i * CBOX.step, z = CBOX.z0 + j * CBOX.step;
  const q = crProj(x, z);
  const sIn = Math.min(1, Math.max(0, (q.s - CR.SMIN) / 60), Math.max(0, (CR.SMAX - q.s) / 60));
  const fade = 1 - crSS((Math.abs(q.d) - 150) / 90);
  CH[j * CNX + i] = (crH(Math.max(CR.SMIN, Math.min(CR.SMAX, q.s))) * sIn + crCross(q.s, q.d) * sIn) * fade;
}
// edges of the box exactly 0
for (let i = 0; i < CNX; i++) { CH[i] = 0; CH[(CNZ - 1) * CNX + i] = 0; }
for (let j = 0; j < CNZ; j++) { CH[j * CNX] = 0; CH[j * CNX + CNX - 1] = 0; }

export function groundY(x, z) {
  if (x <= CBOX.x0 || x >= CBOX.x1 || z <= CBOX.z0 || z >= CBOX.z1) return 0;
  const fx = (x - CBOX.x0) / CBOX.step, fz = (z - CBOX.z0) / CBOX.step, i = Math.floor(fx), j = Math.floor(fz), tx = fx - i, tz = fz - j;
  const a = CH[j * CNX + i], b = CH[j * CNX + i + 1], c = CH[(j + 1) * CNX + i], d = CH[(j + 1) * CNX + i + 1];
  return (a * (1 - tx) + b * tx) * (1 - tz) + (c * (1 - tx) + d * tx) * tz;
}
export function onRunway(x, z, m = 0) { return x > RWY.x0 - m && x < RWY.x1 + m && Math.abs(z - RWY.z) < RWY.w / 2 + m; }
export function onTaxi(x, z, m = 0) {
  if (x > RWY.x0 + 10 - m && x < RWY.x1 - 10 + m && Math.abs(z - TWY.z) < TWY.w / 2 + m) return true;
  for (const cx of TWY.conn) if (Math.abs(x - cx) < TWY.w / 2 + m && z > RWY.z && z < TWY.z + 6) return true;
  return x > APRON.x0 - m && x < APRON.x1 + m && z > APRON.z0 - m && z < APRON.z1 + m;
}
export function inWater(x, z) {
  if (Math.abs(x - riverX(z)) < 20 && Math.abs(z) > 12) return true;        // the road bridge is at z = 0
  const dx = x - LAKE.x, dz = z - LAKE.z, r = Math.hypot(dx, dz);
  return r < lakeR(Math.atan2(dz, dx));
}
export function surface(x, z) {
  if (onRunway(x, z) || onTaxi(x, z)) return 'paved';
  if (inWater(x, z)) return 'water';
  return 'grass';
}
// buildings you can fly into (axis-aligned boxes: x0, x1, z0, z1, top)
export const OBST = [];
export function hitObstacle(x, y, z) {
  if (y > 25) return false;
  for (const o of OBST) if (y < o.top && x > o.x0 && x < o.x1 && z > o.z0 && z < o.z1) return true;
  return false;
}

// ---------- building helpers ----------
function quadGeo(pts, uvFn) {   // pts: [[x, y, z] x 4] in order a(x0,z0) b(x0,z1) c(x1,z0) d(x1,z1)
  const g = new THREE.BufferGeometry();
  const P = [pts[0], pts[1], pts[2], pts[2], pts[1], pts[3]];
  g.setAttribute('position', new THREE.Float32BufferAttribute(P.flat(), 3));
  if (uvFn) g.setAttribute('uv', new THREE.Float32BufferAttribute(P.map(p => uvFn(p[0], p[2])).flat(), 2));
  g.computeVertexNormals();
  return g;
}
const rect = (x0, x1, z0, z1, y, uvFn) => quadGeo([[x0, y, z0], [x0, y, z1], [x1, y, z0], [x1, y, z1]], uvFn);
function merge(geos) {          // merge non-indexed geometries with the same attributes
  const names = Object.keys(geos[0].attributes), out = new THREE.BufferGeometry();
  for (const n of names) {
    const it = geos[0].attributes[n].itemSize; let len = 0;
    for (const g of geos) len += g.attributes[n].array.length;
    const a = new Float32Array(len); let o = 0;
    for (const g of geos) { a.set(g.attributes[n].array, o); o += g.attributes[n].array.length; }
    out.setAttribute(n, new THREE.BufferAttribute(a, it));
  }
  return out;
}
function boxGeo(w, h, d, x, y, z, ry = 0) { const g = new THREE.BoxGeometry(w, h, d).toNonIndexed(); if (ry) g.rotateY(ry); g.translate(x, y, z); g.deleteAttribute('uv'); return g; }
function ribbon(pts, w, y, yFn) {   // a flat strip along a polyline [[x, z], ...]
  const pos = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az) || 1, nx = -(bz - az) / L * w / 2, nz = (bx - ax) / L * w / 2;
    const ya = yFn ? yFn(ax, az, i) : y, yb = yFn ? yFn(bx, bz, i + 1) : y;
    const a = [ax - nx, ya, az - nz], b = [ax + nx, ya, az + nz], c = [bx - nx, yb, bz - nz], d = [bx + nx, yb, bz + nz];
    // winding so the face points up
    const up = ((b[0] - a[0]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[0] - a[0])) < 0;
    pos.push(...(up ? [a, b, c, c, b, d] : [a, c, b, b, c, d]).flat());
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
}
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// ---------- build everything ----------
export function buildWorld(scene, renderer) {
  seed = 12345;
  const G = { group: new THREE.Group() }; scene.add(G.group);
  const add = (geo, mat) => { const m = new THREE.Mesh(geo, mat); G.group.add(m); return m; };
  const maxAniso = renderer ? renderer.capabilities.getMaxAnisotropy() : 4;
  // --- ground: one big field map, 1-mile sections (Manitoba), 24 km square ---
  const SZ = 24000, X0 = 1500 - SZ / 2, Z0 = -300 - SZ / 2, PX = 2048, mpp = SZ / PX;
  const toPx = (x, z) => [(x - X0) / mpp, (z - Z0) / mpp];
  const FIELD = ['#c9b26b', '#d9cf3c', '#6f9a3e', '#5f8f45', '#8a7050', '#b7a160', '#86a64a', '#a1b25a', '#7c8f3e'];
  const groundTex = canvasTex(PX, PX, (g) => {
    g.fillStyle = '#6f9a4a'; g.fillRect(0, 0, PX, PX);
    const sec = 1609.3, half = sec / 2;
    for (let qx = Math.floor(X0 / half) * half; qx < X0 + SZ; qx += half) for (let qz = Math.floor(Z0 / half) * half; qz < Z0 + SZ; qz += half) {
      const [px, pz] = toPx(qx, qz), s = half / mpp;
      g.fillStyle = pick(FIELD); g.fillRect(px, pz, s + 0.5, s + 0.5);
      g.globalAlpha = 0.18; g.strokeStyle = '#000';
      if (rnd() < 0.6) for (let k = 2; k < s; k += 3) { g.beginPath(); if (rnd() < 0.5) { g.moveTo(px + k, pz); g.lineTo(px + k, pz + s); } else { g.moveTo(px, pz + k); g.lineTo(px + s, pz + k); } g.stroke(); }
      g.globalAlpha = 1;
      if (rnd() < 0.18) { g.fillStyle = '#2f5a2a'; const along = rnd() < 0.5; along ? g.fillRect(px, pz + s - 3, s, 3) : g.fillRect(px + s - 3, pz, 3, s); }   // shelterbelt
      if (rnd() < 0.07) { g.fillStyle = '#3c5f34'; g.fillRect(px + s * 0.1, pz + s * 0.1, 6, 6); g.fillStyle = '#ddd'; g.fillRect(px + s * 0.1 + 2, pz + s * 0.1 + 2, 2, 2); }  // farmyard
    }
    g.strokeStyle = '#a89a7a'; g.lineWidth = 1.6;                // gravel section roads every mile
    for (let x = Math.floor(X0 / sec) * sec; x < X0 + SZ; x += sec) { const [px] = toPx(x, 0); g.beginPath(); g.moveTo(px, 0); g.lineTo(px, PX); g.stroke(); }
    for (let z = Math.floor(Z0 / sec) * sec; z < Z0 + SZ; z += sec) { const [, pz] = toPx(0, z); g.beginPath(); g.moveTo(0, pz); g.lineTo(PX, pz); g.stroke(); }
    // lawn around the town and the airport, mown strip at the farm
    g.fillStyle = '#6a9a48';
    let [ax, az] = toPx(TOWN.x0 - 60, TOWN.z0 - 60); g.fillRect(ax, az, (TOWN.x1 - TOWN.x0 + 120) / mpp, (PLOT.z1 + 60 - TOWN.z0 + 60) / mpp);
    [ax, az] = toPx(RWY.x0 - 150, RWY.z - 160); g.fillRect(ax, az, (RWY.x1 - RWY.x0 + 300) / mpp, 300 / mpp);
    g.fillStyle = '#7fae55'; [ax, az] = toPx(STRIP.x - 40, STRIP.z0 - 30); g.fillRect(ax, az, 80 / mpp, (STRIP.z1 - STRIP.z0 + 60) / mpp);
  });
  groundTex.anisotropy = maxAniso;
  const gMat = M(0xffffff, { map: groundTex });
  const uvW = (x, z) => [(x - X0) / SZ, 1 - (z - Z0) / SZ];
  const gx0 = X0, gx1 = X0 + SZ, gz0 = Z0, gz1 = Z0 + SZ;
  add(merge([rect(gx0, CBOX.x0, gz0, gz1, 0, uvW), rect(CBOX.x1, gx1, gz0, gz1, 0, uvW), rect(CBOX.x0, CBOX.x1, gz0, CBOX.z0, 0, uvW), rect(CBOX.x0, CBOX.x1, CBOX.z1, gz1, 0, uvW)]), gMat);
  // the country terrain (hills), same texture
  {
    const pos = [], uv = [];
    const P = (i, j) => { const x = CBOX.x0 + i * CBOX.step, z = CBOX.z0 + j * CBOX.step; return [x, CH[j * CNX + i], z]; };
    for (let j = 0; j < CNZ - 1; j++) for (let i = 0; i < CNX - 1; i++) {
      const a = P(i, j), b = P(i, j + 1), c = P(i + 1, j), d = P(i + 1, j + 1);
      for (const p of [a, b, c, c, b, d]) { pos.push(...p); uv.push(...uvW(p[0], p[2])); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
    add(g, gMat);
  }
  // --- water: lake and river ---
  const waterMat = M(0x3f6f9a, { emissive: 0x0a1a2a });
  {
    const sh = new THREE.Shape();
    for (let k = 0; k <= 64; k++) { const a = k / 64 * Math.PI * 2, r = lakeR(a); const x = r * Math.cos(a), z = r * Math.sin(a); k ? sh.lineTo(x, -z) : sh.moveTo(x, -z); }
    const g = new THREE.ShapeGeometry(sh, 4); g.rotateX(-Math.PI / 2); g.translate(LAKE.x, 0.08, LAKE.z);
    add(g, waterMat);
    const pts = []; for (let z = -9000; z <= 9000; z += 40) pts.push([riverX(z), z]);
    add(ribbon(pts, 40, 0.07), waterMat);
  }
  // --- roads (asphalt) ---
  const roadMat = M(0x4a4d52), lineW = M(0xf2f2f2), lineY = M(0xf2c230), walkMat = M(0xb8b4aa), gravelMat = M(0x9c8b6e);
  const roads = [];
  const LINES = [-B, 0, B];
  for (const c of LINES) { roads.push(rect(-EXT, EXT, c - 5, c + 5, 0.06)); roads.push(rect(c - 5, c + 5, -EXT, EXT, 0.061)); }
  // cul-de-sacs and roundabouts
  const disc = (x, z, r, y) => { const g = new THREE.CircleGeometry(r, 24).toNonIndexed(); g.rotateX(-Math.PI / 2); g.translate(x, y, z); g.deleteAttribute('uv'); return g; };
  for (const c of LINES) for (const s of [-1, 1]) { roads.push(disc(s * EXT, c, 14, 0.062)); roads.push(disc(c, s * EXT, 14, 0.062)); }
  for (const x of [-B, B]) roads.push(disc(x, 0, 12.5, 0.064));
  // the road to the airport and the country road
  roads.push(ribbon([[EXT + 10, 0], [2925, 0], [3600, 0], [3990, 560], [4000, 620]], 9, 0.06));
  roads.push(ribbon([[2925, 0], [2925, APRON.z1]], 8, 0.061));
  // parking lot and the practice lot
  roads.push(rect(LOT.x0, LOT.x1, LOT.z0, LOT.z1 + 18, 0.063));
  roads.push(rect(PLOT.x0, PLOT.x1, PLOT.z0, PLOT.z1, 0.063));
  roads.push(rect(-5, 5, B, PLOT.z0, 0.06));
  add(merge(roads), roadMat);
  // roundabout islands, the lot store
  add(merge([disc(-B, 0, 6, 0.3), disc(B, 0, 6, 0.3)]), M(0x5d8f45));
  // highway (divided, on bridges over the east and west streets) and the overpass
  {
    const hy = (x) => { const a = Math.abs(x); const y = a >= B ? HW.hi : (HW.hi + HW.lo) / 2 - (HW.hi - HW.lo) / 2 * Math.cos(Math.PI * a / B); return Math.max(0.09, y); };
    const pts = []; for (let x = -HW.len / 2; x <= HW.len / 2; x += 10) pts.push([x, 0]);
    for (const zc of [HW.e0 + 4.2, HW.e1 - 4.2]) add(ribbon(pts.map(p => [p[0], zc]), 8.4, 0, (x) => hy(x)), roadMat);
    const deck = []; for (let z = OVP.z0; z <= OVP.z1; z += 3) { const y = z <= OVP.za ? OVP.top * crSS((z - OVP.z0) / (OVP.za - OVP.z0)) : z >= OVP.zb ? OVP.top * crSS((OVP.z1 - z) / (OVP.z1 - OVP.zb)) : OVP.top; deck.push([0, z, y + 0.12]); }
    add(ribbon(deck.map(p => [p[0], p[1]]), 2 * OVP.half, 0, (x, z, i) => deck[i][2]), roadMat);
    const piers = []; for (const x of [-B, B]) for (const z of [HW.e0 + 1, HW.e1 - 1]) piers.push(boxGeo(1.2, HW.hi, 1.2, x - 6, HW.hi / 2, z), boxGeo(1.2, HW.hi, 1.2, x + 6, HW.hi / 2, z));
    add(merge(piers), M(0x9a9a96));
  }
  // centre line paint on the airport road (helps find the way)
  // --- town houses, trees, school, store (instanced / merged) ---
  const houseCols = [0xd9c9a3, 0xa9c2d6, 0xe3e1da, 0xc98f6e, 0x9fb99a, 0xd6b2b2, 0xb8b0d9, 0xefe0b0];
  const houses = [], trees = [];
  const ends = [-EXT + 16, -B - 9, -B + 9, -9, 9, B - 9, B + 9, EXT - 16];
  const inLot = (x, z, m) => x > LOT.x0 - 1 - m && x < LOT.x1 + 1 + m && z > LOT.z0 - 3 - m && z < LOT.z1 + 22 + m;
  const nearHwy = (z, m) => z > HW.e0 - m && z < HW.e1 + m;
  const school = { x0: 25, x1: 85, z0: -101 + 0, z1: -101 + 18 };          // a fixed school (Road Ready picks one at random each drive)
  const inSchool = (x, z, m) => x > school.x0 - m && x < school.x1 + m && z > school.z0 - m && z < school.z1 + m;
  for (const c of LINES) for (let k = 0; k < ends.length; k += 2) for (const along of ['x', 'z']) {
    const v0 = ends[k], v1 = ends[k + 1], len = v1 - v0;
    for (const s of [-1, 1]) {
      for (let t = 6; t < len - 4; t += 44) {
        const tx = along === 'x' ? v0 + t : c + 10.5 * s, tz = along === 'x' ? c + 10.5 * s : v0 + t;
        if (!inLot(tx, tz, 2.5) && !nearHwy(tz, 3)) trees.push([tx, tz, 1]);
      }
      for (let t = 4; t < len - 10; t += 17) {
        const w = rr(8, 11), d = rr(8, 11), h = rr(3.2, 5.5);
        const hx = along === 'x' ? v0 + t + w / 2 : c + (20 + d / 2) * s, hz = along === 'x' ? c + (20 + d / 2) * s : v0 + t + w / 2;
        const hw = along === 'x' ? w : d, hd = along === 'x' ? d : w;
        if (inLot(hx, hz, Math.max(hw, hd) / 2 + 3) || nearHwy(hz, hd / 2 + 4) || inSchool(hx, hz, 8)) continue;
        if (houses.some(q => Math.abs(q[0] - hx) < (q[2] + hw) / 2 && Math.abs(q[1] - hz) < (q[3] + hd) / 2)) continue;
        houses.push([hx, hz, hw, hd, h, pick(houseCols)]);
      }
    }
  }
  {
    const n = houses.length, box = new THREE.BoxGeometry(1, 1, 1); box.translate(0, 0.5, 0);
    const walls = new THREE.InstancedMesh(box, M(0xffffff), n);
    const roofG = new THREE.ConeGeometry(0.75, 1, 4); roofG.rotateY(Math.PI / 4); roofG.translate(0, 0.5, 0);
    const roofs = new THREE.InstancedMesh(roofG, M(0x6b4a3a), n);
    const m4 = new THREE.Matrix4(), col = new THREE.Color();
    houses.forEach(([x, z, w, d, h, c], i) => {
      m4.makeScale(w, h, d).setPosition(x, 0, z); walls.setMatrixAt(i, m4); walls.setColorAt(i, col.setHex(c));
      const mx = Math.max(w, d); m4.makeScale(w * 1.35 * mx / mx, 2.6, d * 1.35).setPosition(x, h, z); roofs.setMatrixAt(i, m4);
      OBST.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, top: h + 2 });
    });
    G.group.add(walls, roofs);
  }
  // school, store at the lot, and a few town buildings downtown
  add(merge([boxGeo(60, 7, 18, (school.x0 + school.x1) / 2, 3.5, (school.z0 + school.z1) / 2), boxGeo(70, 6, 14, (LOT.x0 + LOT.x1) / 2, 3, LOT.z1 + 30)]), M(0xb9806a));
  OBST.push({ x0: school.x0, x1: school.x1, z0: school.z0, z1: school.z1, top: 7 }, { x0: LOT.x0 - 5, x1: LOT.x1 + 5, z0: LOT.z1 + 23, z1: LOT.z1 + 37, top: 6 });
  // traffic lights at the centre corner (poles and heads)
  add(merge([[-7, -7], [7, -7], [-7, 7], [7, 7]].flatMap(([x, z]) => [boxGeo(0.3, 5, 0.3, x, 2.5, z), boxGeo(0.6, 1.4, 0.6, x * 0.6, 5, z * 0.6)])), M(0x222222));
  // parked cars in the lot (just colour blocks)
  {
    const cars = []; const cc = [0xc0392b, 0x2e86de, 0xf1c40f, 0x27ae60, 0xecf0f1, 0x2c3e50];
    for (let i = 0; i < 18; i++) if (rnd() < 0.7) cars.push([LOT.x0 + 3.5 + i * 4.3, LOT.z1 - 2.8]);
    for (let i = 0; i < 18; i++) if (rnd() < 0.5) cars.push([LOT.x0 + 3.5 + i * 4.3, LOT.z0 + 2.8]);
    const g = new THREE.BoxGeometry(1.8, 1.4, 4.4); g.translate(0, 0.7, 0);
    const im = new THREE.InstancedMesh(g, M(0xffffff), cars.length), m4 = new THREE.Matrix4(), col = new THREE.Color();
    cars.forEach(([x, z], i) => { m4.makeTranslation(x, 0, z); im.setMatrixAt(i, m4); im.setColorAt(i, col.setHex(pick(cc))); });
    G.group.add(im);
  }
  // --- the country road (paved, then gravel), farms ---
  {
    const pave = [], grav = [];
    for (let s = CR.SMIN; s < CR.SMAX; s += 4) {
      const s1 = Math.min(CR.SMAX, s + 4), e = s < CR.GRAVEL ? CR.PAVE_EDGE : CR.GRAV_EDGE;
      const [ax, az] = crPoint(s, -e), [bx, bz] = crPoint(s, e), [cx, cz] = crPoint(s1, -e), [dx, dz] = crPoint(s1, e);
      const ya = groundY(...crPoint(s, 0).slice(0, 2)) + 0.07, yb = groundY(...crPoint(s1, 0).slice(0, 2)) + 0.07;
      const q = [[ax, ya, az], [bx, ya, bz], [cx, yb, cz], [dx, yb, dz]];
      const up = ((q[1][0] - q[0][0]) * (q[2][2] - q[0][2]) - (q[1][2] - q[0][2]) * (q[2][0] - q[0][0])) < 0;
      (s < CR.GRAVEL ? pave : grav).push(up ? quadGeo(q) : quadGeo([q[0], q[2], q[1], q[3]]));
    }
    add(merge(pave), roadMat); add(merge(grav), gravelMat);
    const farm = [], bins = [], roofs = [];
    const at = (s, d) => { const [x, z, h] = crPoint(s, d); return [x, groundY(x, z), z, h]; };
    const house = (s, d, w, l, h) => { const [x, y, z, hd] = at(s, d); farm.push(boxGeo(w, h, l, x, y + h / 2, z, hd)); roofs.push(boxGeo(w + 0.6, 0.5, l + 0.6, x, y + h + 0.25, z, hd)); OBST.push({ x0: x - 9, x1: x + 9, z0: z - 9, z1: z + 9, top: y + h + 1 }); };
    const bin = (s, d, r, h) => { const [x, y, z] = at(s, d); const g = new THREE.CylinderGeometry(r, r, h, 12).toNonIndexed(); g.translate(x, y + h / 2, z); g.deleteAttribute('uv'); bins.push(g); };
    house(1160, -62, 8, 11, 3.2); house(1185, -82, 12, 18, 6); bin(1135, -70, 3.2, 6.5); bin(1127, -78, 3.2, 6.5); bin(1119, -86, 3.6, 7.5);
    house(2035, 48, 9, 12, 3.4); house(2070, 70, 10, 16, 5.5); bin(2005, 62, 3.4, 7); bin(2000, 72, 3.4, 7); bin(1995, 82, 3.8, 8);
    for (let s = 1100; s <= 1230; s += 14) trees.push([...at(s, -105)].filter((_, k) => k !== 1 && k !== 3).concat(1));
    for (let s = 1980; s <= 2110; s += 14) trees.push([...at(s, 100)].filter((_, k) => k !== 1 && k !== 3).concat(1.1));
    for (let s = 120; s <= 380; s += 16) trees.push([...at(s, -60)].filter((_, k) => k !== 1 && k !== 3).concat(0.9));
    for (let s = 1300; s <= 1520; s += 16) trees.push([...at(s, 70)].filter((_, k) => k !== 1 && k !== 3).concat(1));
    add(merge(farm), M(0xc9302c)); add(merge(roofs), M(0x5a5a5a)); add(merge(bins), M(0xb9bec4));
  }
  // --- the other Road Ready map boxes, seen from the air (simple: streets, houses, a park) ---
  // NARROW STREETS (narrowstreets.js): a 4 x 3 grid, X0 1600, Z0 -2900, blocks 150 x 130 m, three street widths.
  // PARALLEL PARKING streets (parallel.js): Main St and Hill St crossing at (-2600, -2600).
  {
    const streets = [], nh = [], park = [];
    const NX0 = 1600, NZ0 = -2900, BX = 150, BZ = 130, W_EW = [10, 8.6, 6.8], W_NS = [6.8, 10, 8.6, 6.8];
    for (let j = 0; j < 3; j++) streets.push(rect(NX0 - 3, NX0 + 3 * BX + 3, NZ0 + j * BZ - W_EW[j] / 2, NZ0 + j * BZ + W_EW[j] / 2, 0.06));
    for (let i = 0; i < 4; i++) streets.push(rect(NX0 + i * BX - W_NS[i] / 2, NX0 + i * BX + W_NS[i] / 2, NZ0 - 3, NZ0 + 2 * BZ + 3, 0.061));
    const houseAt = (x, z, w, d) => { nh.push([x, z, w, d, rr(3.2, 5), pick(houseCols)]); };
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) for (const s of [-1, 1]) {
      if (j === 1 && i === 1 && s === -1) continue;                         // the park (playground zone) north of this block
      for (let x = NX0 + i * BX + 12; x < NX0 + (i + 1) * BX - 12; x += 13) houseAt(x, NZ0 + j * BZ + s * (W_EW[j] / 2 + 10), 9, 10);
    }
    park.push(rect(NX0 + BX + 8, NX0 + 2 * BX - 8, NZ0 + BZ - 60, NZ0 + BZ - 9, 0.05));
    const PO = { x: -2600, z: -2600 };
    streets.push(rect(PO.x - 260, PO.x + 260, PO.z - 6, PO.z + 6, 0.06), rect(PO.x - 6, PO.x + 6, PO.z - 300, PO.z + 300, 0.061));
    for (let t = -240; t <= 240; t += 14) for (const s of [-1, 1]) { if (Math.abs(t) > 16) { houseAt(PO.x + t, PO.z + s * 20, 9, 10); } }
    for (let t = -280; t <= 280; t += 14) for (const s of [-1, 1]) { if (Math.abs(t) > 26) houseAt(PO.x + s * 20, PO.z + t, 10, 9); }
    add(merge(streets), roadMat); add(merge(park), M(0x5f9a45));
    const box = new THREE.BoxGeometry(1, 1, 1); box.translate(0, 0.5, 0);
    const walls = new THREE.InstancedMesh(box, M(0xffffff), nh.length);
    const roofG = new THREE.ConeGeometry(0.75, 1, 4); roofG.rotateY(Math.PI / 4); roofG.translate(0, 0.5, 0);
    const roofs = new THREE.InstancedMesh(roofG, M(0x6b4a3a), nh.length), m4 = new THREE.Matrix4(), col = new THREE.Color();
    nh.forEach(([x, z, w, d, h, c], i) => { m4.makeScale(w, h, d).setPosition(x, 0, z); walls.setMatrixAt(i, m4); walls.setColorAt(i, col.setHex(c)); m4.makeScale(w * 1.35, 2.6, d * 1.35).setPosition(x, h, z); roofs.setMatrixAt(i, m4); OBST.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, top: h + 2 }); });
    G.group.add(walls, roofs);
  }
  // --- shelterbelts and trees around (instanced cones) ---
  for (let i = 0; i < 260; i++) { const x = rr(-3000, 6000), z = rr(-4000, 3000); if (surface(x, z) !== 'grass' || (x > TOWN.x0 - 30 && x < TOWN.x1 + 30 && z > TOWN.z0 - 30 && z < PLOT.z1 + 30) || (x > RWY.x0 - 350 && x < RWY.x1 + 350 && z > RWY.z - 220 && z < -40) || (x > CBOX.x0 && x < CBOX.x1 && z > CBOX.z0 && z < CBOX.z1) || Math.abs(x - STRIP.x) < 120) continue; const n = 4 + (rnd() * 8 | 0), ax = rnd() < 0.5; for (let k = 0; k < n; k++) trees.push([x + (ax ? k * 9 : 0), z + (ax ? 0 : k * 9), rr(0.9, 1.4)]); }
  {
    const g = new THREE.ConeGeometry(2.6, 8, 6); g.translate(0, 5.5, 0);
    const tr = new THREE.CylinderGeometry(0.3, 0.3, 1.6, 5); tr.translate(0, 0.8, 0);
    const im = new THREE.InstancedMesh(g, M(0x2f5f2c), trees.length), it = new THREE.InstancedMesh(tr, M(0x5a4030), trees.length), m4 = new THREE.Matrix4();
    trees.forEach(([x, z, s], i) => { const y = groundY(x, z); m4.makeScale(s, s, s).setPosition(x, y, z); im.setMatrixAt(i, m4); it.setMatrixAt(i, m4); });
    G.group.add(im, it);
  }
  // --- the airport ---
  {
    const L = RWY.x1 - RWY.x0, PXL = 2048, PXW = 48;
    const tex = canvasTex(PXL, PXW, (g) => {
      const k = PXL / L, kw = PXW / RWY.w;       // px per metre along / across
      g.fillStyle = '#3d4044'; g.fillRect(0, 0, PXL, PXW);
      g.fillStyle = '#f4f4f4';
      g.fillRect(0, 1, PXL, 1); g.fillRect(0, PXW - 2, PXL, 1);                     // edge lines
      for (let x = 70; x < L - 70; x += 50) g.fillRect(x * k, PXW / 2 - 0.5, 30 * k, 1.4);   // centre line dashes
      for (const end of [0, 1]) {
        // threshold piano keys
        for (let i = 0; i < 8; i++) { const y = 2 + i * (PXW - 4) / 8 + 0.5; const x = end ? (L - 36) * k : 6 * k; g.fillRect(x, y, 30 * k, (PXW - 4) / 8 - 1.6); }
        // aiming point blocks at 300 m
        const xa = end ? (L - 300 - 45) * k : 300 * k;
        g.fillRect(xa, 5, 45 * k, 4); g.fillRect(xa, PXW - 9, 45 * k, 4);
      }
      // numbers: drawn rotated so they read from the approach end
      // canvas x = west -> east; '09' read heading east (bottom of the text toward the west end)
      g.save(); g.translate(60 * k, PXW / 2); g.rotate(Math.PI / 2); g.scale(PXW / PXW * 0.9, 1.9); g.font = 'bold 15px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('09', 0, 0); g.restore();
      g.save(); g.translate((L - 60) * k, PXW / 2); g.rotate(-Math.PI / 2); g.scale(0.9, 1.9); g.font = 'bold 15px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('27', 0, 0); g.restore();
    });
    tex.anisotropy = maxAniso;
    const uvR = (x, z) => [(x - RWY.x0) / L, 1 - (z - (RWY.z - RWY.w / 2)) / RWY.w];
    add(rect(RWY.x0, RWY.x1, RWY.z - RWY.w / 2, RWY.z + RWY.w / 2, 0.08, uvR), new THREE.MeshLambertMaterial({ map: tex }));
    // taxiway, connectors, apron
    const tw = [rect(RWY.x0 + 10, RWY.x1 - 10, TWY.z - TWY.w / 2, TWY.z + TWY.w / 2, 0.075)];
    for (const cx of TWY.conn) tw.push(rect(cx - TWY.w / 2, cx + TWY.w / 2, RWY.z + RWY.w / 2 - 0.5, TWY.z - TWY.w / 2 + 0.5, 0.075));
    tw.push(rect(APRON.x0, APRON.x1, APRON.z0, APRON.z1, 0.074));
    add(merge(tw), M(0x55585c));
    // yellow taxi lines and hold-short lines (2 solid + 2 dashed, solid on the taxiway side)
    const yl = [rect(RWY.x0 + 10 + 8, RWY.x1 - 10 - 8, TWY.z - 0.15, TWY.z + 0.15, 0.09)];
    for (const cx of TWY.conn) {
      yl.push(rect(cx - 0.15, cx + 0.15, RWY.z + 4, TWY.z, 0.09));
      for (const dz of [0, 0.6]) yl.push(rect(cx - TWY.w / 2, cx + TWY.w / 2, TWY.hold + 1.5 + dz, TWY.hold + 1.5 + dz + 0.3, 0.091));
      for (const dz of [0, 0.6]) for (let x = cx - TWY.w / 2; x < cx + TWY.w / 2; x += 1.8) yl.push(rect(x, x + 1.0, TWY.hold + dz, TWY.hold + dz + 0.3, 0.091));
    }
    yl.push(rect(2925 - 0.15, 2925 + 0.15, TWY.z, APRON.z1 - 6, 0.09));
    add(merge(yl), new THREE.MeshBasicMaterial({ color: 0xf2c230 }));
    // hangars (curved roofs), a fuel shed, parked planes are added by the sim
    const hang = [], roofG = [];
    for (let i = 0; i < 4; i++) {
      const x = APRON.x0 + 30 + i * 60, z = APRON.z1 + 18;
      hang.push(boxGeo(36, 5, 26, x, 2.5, z));
      const r = new THREE.CylinderGeometry(18, 18, 26, 16, 1, false, -Math.PI / 2, Math.PI).toNonIndexed(); r.rotateX(-Math.PI / 2); r.scale(1, 0.28, 1); r.translate(x, 5, z); r.deleteAttribute('uv'); roofG.push(r);
      OBST.push({ x0: x - 18, x1: x + 18, z0: z - 13, z1: z + 13, top: 10 });
    }
    hang.push(boxGeo(10, 3.5, 8, APRON.x1 + 25, 1.75, APRON.z0 + 15));
    add(merge(hang), M(0xc7ccd1)); add(merge(roofG), M(0x8e979f));
    // farm strip
    add(rect(STRIP.x - STRIP.w / 2, STRIP.x + STRIP.w / 2, STRIP.z0, STRIP.z1, 0.05), M(0x86b860));
    const mk = []; for (let z = STRIP.z0; z <= STRIP.z1; z += 60) for (const s of [-1, 1]) mk.push(boxGeo(1.2, 0.4, 2.5, STRIP.x + s * (STRIP.w / 2 + 1), 0.2, z));
    for (const z of [STRIP.z0 + 3, STRIP.z1 - 3]) for (let x = -10; x <= 10; x += 4) mk.push(boxGeo(2, 0.1, 1, STRIP.x + x, 0.1, z));
    add(merge(mk), M(0xf4f4f4));
  }
  // --- windsocks (orange and white, point downwind) ---
  G.socks = [];
  for (const [x, z] of [[SOCK.x, SOCK.z], [STRIP.x + 30, STRIP.z0 + 60]]) {
    const g = new THREE.Group(); g.position.set(x, 0, z); G.group.add(g);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 6, 6), M(0xdddddd)); pole.position.y = 3; g.add(pole);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 6, 14), M(0x222222)); ring.position.y = 6; ring.rotation.y = Math.PI / 2; g.add(ring);
    const sock = new THREE.Group(); sock.position.y = 6; g.add(sock);
    for (let k = 0; k < 5; k++) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.45 - k * 0.06, 0.45 - (k + 1) * 0.06, 0.72, 10, 1, true), M(k % 2 ? 0xffffff : 0xff6a10, { side: THREE.DoubleSide }));
      c.rotation.z = -Math.PI / 2; c.position.x = 0.36 + k * 0.72; sock.add(c);
    }
    G.socks.push({ g, sock });
  }
  // --- PAPI lights (4 boxes beside the touchdown zone; white = high, red = low) ---
  G.papi = PAPI.map((p) => {
    const lamps = [];
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.9, 1.4), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }));
      const side = p.hdg === 270 ? 1 : -1;             // further from the runway for the later lights
      m.position.set(p.x, 0.6, p.z + side * i * 9); G.group.add(m); lamps.push(m);
    }
    return { ...p, lamps };
  });
  G.updatePapi = (eye) => {
    for (const p of G.papi) {
      const dx = eye.x - p.x, along = p.hdg === 270 ? dx : -dx;     // distance out on the approach side
      const ang = Math.atan2(eye.y - 0.6, Math.max(1, along)) * 180 / Math.PI;
      p.lamps.forEach((m, i) => { const lim = [3.5, 3.17, 2.83, 2.5][i]; m.material.color.setHex(along < 30 ? 0x553333 : ang > lim ? 0xffffff : 0xff2a1a); });
    }
  };
  G.updateSocks = (wind, t) => {        // wind: { x, z } m/s (the way the air moves)
    const sp = Math.hypot(wind.x, wind.z), kt = sp / 0.5144;
    for (const s of G.socks) {
      const yaw = Math.atan2(-wind.z, wind.x);      // point downwind
      s.sock.rotation.y = sp > 0.3 ? yaw : s.sock.rotation.y;
      s.sock.rotation.z = -Math.PI / 2 * (1 - Math.min(1, kt / 15)) * 0.95 + Math.sin(t * 3.1) * 0.03 * Math.min(1, kt / 5);   // full out at 15 kt
    }
  };
  return G;
}
