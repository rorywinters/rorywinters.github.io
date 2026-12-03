// ==========================================================
//  BOAT READY - THE LAKE - V1  (script #1, build bt-1, Dec 3 2026)
//  Rory: "start with a lake and a simple dock ... go out around some islands, have some water hazards.
//  Take a look at Dogtooth Lake in Ontario ... you get a channel and a whole bunch of things you can go through."
//  A lake in the style of Dogtooth Lake near Kenora (not a surveyed map): Rushing River landing and dock on the
//  north shore, Canadian Shield granite islands with pines, rocky shoals and humps marked with hazard buoys,
//  a buoyed channel east into Kilvert Lake, and Echo Bay to the south.
//  World units are metres. x = east, z = south (north is -z). Water is at y = 0.
//  Heading h (radians): 0 = north, PI/2 = east. Forward = (sin h, -cos h), starboard (right) = (cos h, sin h).
// ==========================================================
import * as THREE from 'three';

function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------- shoreline (F = fixed point: the next edge is kept straight) ----------
const BASE = [
  [-1200, -500], [-1000, -760], [-760, -900], [-420, -905, 'F'], [-180, -905], [100, -940], [420, -890], [800, -700],
  [1020, -330], [1060, -130, 'F'], [1500, -130], [1560, -420], [1880, -470], [2060, -120], [1960, 300], [1620, 330, 'F'], [1500, -70, 'F'],
  [1060, -70], [1100, 200], [900, 600], [520, 760], [330, 1080], [110, 1320], [-150, 1260], [-110, 900], [-500, 800], [-1000, 600], [-1250, 100]
];
function shoreline(R) {
  const out = [];
  for (let i = 0; i < BASE.length; i++) {
    const a = BASE[i], b = BASE[(i + 1) % BASE.length];
    out.push([a[0], a[1]]);
    if (a[2] === 'F') continue;
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 55));
    const nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L;
    for (let k = 1; k < n; k++) {
      const t = k / n, j = (R() - 0.5) * 46 * Math.sin(Math.PI * t);
      out.push([a[0] + (b[0] - a[0]) * t + nx * j, a[1] + (b[1] - a[1]) * t + nz * j]);
    }
  }
  return out;
}
function blob(R, cx, cz, r, n) {
  const p = [], ph = R() * 6.28, k1 = 0.12 + R() * 0.12, k2 = 0.06 + R() * 0.08;
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, rr = r * (1 + k1 * Math.sin(2 * a + ph) + k2 * Math.sin(3 * a + ph * 2) + (R() - 0.5) * 0.12);
    p.push([cx + Math.cos(a) * rr, cz + Math.sin(a) * rr]);
  }
  return p;
}

export const ISLAND_SPECS = [
  { name: 'Big Island', x: -600, z: -300, r: 170, h: 16 }, { name: 'Gull Rock', x: -140, z: -170, r: 80, h: 8 },
  { name: 'Pine Island', x: 210, z: -420, r: 110, h: 12 }, { name: 'Long Island', x: 450, z: 90, r: 190, h: 18 },
  { name: 'Bear Island', x: -400, z: 360, r: 130, h: 13 }, { name: 'Loon Island', x: 700, z: -270, r: 65, h: 8 },
  { name: 'Birch Island', x: 0, z: 440, r: 75, h: 9 }, { name: 'Cedar Island', x: -860, z: 0, r: 95, h: 12 },
  { name: 'Kilvert Island', x: 1760, z: -60, r: 75, h: 10 },
  { name: 'Twin Pines', x: 250, z: 270, r: 42, h: 7 }, { name: 'Echo Island', x: 90, z: 1010, r: 55, h: 9 },
  { name: 'Otter Islet', x: -930, z: 370, r: 45, h: 5 }, { name: 'Moss Islet', x: 560, z: -770, r: 38, h: 5 },
  { name: 'Hump Islet', x: 1880, z: 120, r: 35, h: 4 }
];
// shoals: rocky humps just under the surface. Every one has a white HAZARD buoy with an orange diamond.
export const SHOALS = [
  { x: -470, z: -640, r: 26 }, { x: 150, z: -720, r: 22 }, { x: 340, z: -180, r: 28 }, { x: -120, z: 220, r: 26 },
  { x: 830, z: 20, r: 24 }, { x: -700, z: 470, r: 28 }, { x: 620, z: -520, r: 24 }, { x: -900, z: -470, r: 24 },
  { x: -520, z: -10, r: 22 }, { x: 1640, z: -380, r: 22 },
  // rocky spine running off the east end of Long Island
  { x: 690, z: 110, r: 12 }, { x: 714, z: 116, r: 12 }, { x: 738, z: 122, r: 12 }
];
export const DOCK = { x: -300, z0: -905, z1: -872, w: 2.4, slipX: -297.6, slipZ: -884 };   // pier runs north-south off the landing beach
export const CHANNEL = { x0: 1060, x1: 1500, zN: -130, zS: -70 };
// speed / restriction zones (control buoys mark them)
export const ZONES = [
  { name: 'Landing: no wake, 10 km/h', lim: 10, x0: -420, x1: -180, z0: -910, z1: -760 },
  { name: 'Kilvert channel: 10 km/h', lim: 10, x0: 985, x1: 1575, z0: -175, z1: -25 }
];
export const KEEP_OUT = [
  { name: 'Swimming area', swim: true, x0: -410, x1: -330, z0: -905, z1: -862 },
  { name: 'Rushing River outlet (dam): keep out', x: -1110, z: -560, r: 110 }
];

export function buildBuoys() {
  const B = [];
  // channel into Kilvert Lake: heading EAST (into Kilvert) counts as upstream. Red, right, returning.
  const xs = [1010, 1150, 1300, 1450, 1545];
  xs.forEach((x, i) => {
    B.push({ type: 'green', x, z: -119, num: 2 * i + 1 });
    B.push({ type: 'red', x, z: -81, num: 2 * i + 2 });
  });
  B.push({ type: 'control', x: 990, z: -160, num: 10 }, { type: 'control', x: 990, z: -40, num: 10 });
  B.push({ type: 'control', x: 1570, z: -165, num: 10 }, { type: 'control', x: 1572, z: -35, num: 10 });
  B.push({ type: 'control', x: -360, z: -760, num: 10 }, { type: 'control', x: -240, z: -760, num: 10 });
  SHOALS.forEach((s, i) => { if (i < 10 || i === 12) B.push({ type: 'hazard', x: s.x, z: s.z }); });
  // swim area: a line of small white buoys, plus a keep-out sign buoy
  for (let x = -410; x <= -330; x += 10) B.push({ type: 'swim', x, z: -862 });
  for (let z = -890; z < -862; z += 10) { B.push({ type: 'swim', x: -330, z }); B.push({ type: 'swim', x: -410, z }); }
  B.push({ type: 'keepout', x: -370, z: -858 });
  // dam / river outlet
  for (let a = -0.6; a <= 1.4; a += 0.4) { const k = KEEP_OUT[1]; B.push({ type: 'keepout', x: k.x + Math.cos(a) * k.r, z: k.z + Math.sin(a) * k.r }); }
  return B;
}

// ---------- geometry helpers ----------
function inPoly(p, x, z) {
  let c = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const a = p[i], b = p[j];
    if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}
function segDist(x, z, a, b) {
  const dx = b[0] - a[0], dz = b[1] - a[1], L = dx * dx + dz * dz;
  let t = L ? ((x - a[0]) * dx + (z - a[1]) * dz) / L : 0; t = Math.max(0, Math.min(1, t));
  return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t);
}

// ---------- textures ----------
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
// one face of a buoy as a picture (also used for the info cards)
export function buoyFace(type, num, w = 128, h = 192) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  const OR = '#f26b12';
  if (type === 'red' || type === 'green') {
    g.fillStyle = type === 'red' ? '#c81e1e' : '#178a3a'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff'; g.font = `900 ${h * 0.34}px system-ui, Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(num || ''), w / 2, h * 0.55);
  } else {
    g.fillStyle = '#f4f4f0'; g.fillRect(0, 0, w, h);
    if (type !== 'swim') { g.fillStyle = OR; g.fillRect(0, 0, w, h * 0.1); g.fillRect(0, h * 0.9, w, h * 0.1); }
    g.strokeStyle = OR; g.fillStyle = OR; g.lineWidth = w * 0.07;
    const cx = w / 2, cy = h / 2, s = w * 0.36;
    if (type === 'hazard' || type === 'keepout') {
      g.beginPath(); g.moveTo(cx, cy - s); g.lineTo(cx + s, cy); g.lineTo(cx, cy + s); g.lineTo(cx - s, cy); g.closePath(); g.stroke();
      if (type === 'keepout') { g.beginPath(); g.moveTo(cx - s * 0.45, cy - s * 0.45); g.lineTo(cx + s * 0.45, cy + s * 0.45); g.moveTo(cx + s * 0.45, cy - s * 0.45); g.lineTo(cx - s * 0.45, cy + s * 0.45); g.stroke(); }
    } else if (type === 'control') {
      g.beginPath(); g.arc(cx, cy, s, 0, 7); g.stroke();
      g.fillStyle = '#111'; g.font = `900 ${w * 0.32}px system-ui, Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(num), cx, cy + 2);
    }
  }
  return c;
}

// ---------- build the world ----------
export function buildLake(scene) {
  const R = rng(4417);
  const lake = shoreline(R);
  const islands = ISLAND_SPECS.map(s => ({ ...s, poly: blob(R, s.x, s.z, s.r, 22) }));
  const buoys = buildBuoys();

  const rockMat = new THREE.MeshLambertMaterial({ color: 0x9a948c, emissive: 0x2a2826 });   // bt-3: lighter granite so the shady side of tall islands isn't black
  const topMat = new THREE.MeshLambertMaterial({ color: 0x4c7a3a });
  function extrude(polys, depth, holes) {
    const sh = new THREE.Shape(polys.map(p => new THREE.Vector2(p[0], -p[1])));
    (holes || []).forEach(hp => sh.holes.push(new THREE.Path(hp.map(p => new THREE.Vector2(p[0], -p[1])))));
    const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 1 });
    g.rotateX(-Math.PI / 2); g.translate(0, -1.2, 0);
    return new THREE.Mesh(g, [topMat, rockMat]);
  }
  const outer = [[-4000, -4000], [4500, -4000], [4500, 4500], [-4000, 4500]];
  scene.add(extrude(outer, 4.2, [lake.slice().reverse()]));
  // bt-3 (Rory, Dec 3 2026): "the islands got to come out of the water more" -> taller granite islands,
  // and the bigger ones get a second, higher rocky crown in the middle.
  islands.forEach(is => {
    scene.add(extrude(is.poly, is.h + 1.2, null));
    if (is.r >= 80) { is.crown = is.poly.map(q => [is.x + (q[0] - is.x) * 0.55, is.z + (q[1] - is.z) * 0.55]); is.ch = Math.round(is.h * 0.6); scene.add(extrude(is.crown, is.h + is.ch + 1.2, null)); }
  });
  const islandTop = (is, x, z) => is.h + (is.crown && inPoly(is.crown, x, z) ? is.ch : 0);

  // bt-3 (Rory, Dec 3 2026): "the elevation probably goes up about 40 to 50 metres, depending on the cliffs" ->
  // the land behind the shore climbs to 40-50 m. Some stretches are granite cliffs, others slope up gently.
  // The landing (dock, ramp, beach) stays low. A 30 m shore ledge at 3 m keeps the waterline exactly where it was.
  function lakeDist(x, z) { let d = 1e9; for (let k = 0; k < lake.length; k++) d = Math.min(d, segDist(x, z, lake[k], lake[(k + 1) % lake.length])); return d; }
  function hillParams(x, z) {
    const n1 = 0.5 + 0.25 * Math.sin(x * 0.0021 + 1.3) + 0.25 * Math.sin(z * 0.0027 + x * 0.0009);
    const n2 = 0.5 + 0.3 * Math.sin(x * 0.0017 - z * 0.0011 + 2.1) + 0.2 * Math.sin(z * 0.0041 + 0.4);
    let H = 38 + 14 * n1, run = 18 + 190 * Math.max(0, Math.min(1, n2 * 1.25 - 0.15));   // small run = cliff
    const dl = Math.hypot(x + 300, z + 930);
    if (dl < 260) { const k = Math.max(0, (dl - 120) / 140); H = 12 + (H - 12) * k; run = Math.max(run, 140 - 60 * k); }   // the landing: low and gentle
    return { H, run };
  }
  const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  function landH(x, z) {
    if (inPoly(lake, x, z)) return -4;
    const d = lakeDist(x, z); if (d < 30) return 3;
    const { H, run } = hillParams(x, z);
    return 3 + (H - 3) * smooth((d - 30) / run) + 1.5 * Math.sin(x * 0.05) * Math.sin(z * 0.043) * Math.min(1, (d - 30) / 40);
  }
  (function hills() {
    const X0 = -1800, X1 = 2600, Z0 = -1500, Z1 = 1800, STEP = 20;
    const nx = Math.round((X1 - X0) / STEP), nz = Math.round((Z1 - Z0) / STEP);
    const g = new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, nx, nz); g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position, col = new Float32Array(pos.count * 3);
    const green = new THREE.Color(0x4c7a3a), dark = new THREE.Color(0x3a5f2e), rock = new THREE.Color(0x8a8580), c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) + (X0 + X1) / 2, z = pos.getZ(i) + (Z0 + Z1) / 2;
      let y = -4, steep = 0;
      if (!inPoly(lake, x, z)) {
        const d = lakeDist(x, z);
        if (d >= 30) { const hp = hillParams(x, z); y = landH(x, z); const t = (d - 30) / hp.run; if (t < 1.1) steep = Math.min(1, (hp.H / hp.run) / 0.9); }
        else y = -4;   // under the 3 m shore ledge
      }
      pos.setY(i, y + 0.01);
      c.copy(y > 30 ? dark : green).lerp(rock, steep); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }));
    m.position.set((X0 + X1) / 2, 0, (Z0 + Z1) / 2); scene.add(m);
  })();

  // water
  // bt-3: ripples on the water so you can see it slide past (a flat colour made every speed feel slow)
  const rip = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#2b6a86'; g.fillRect(0, 0, w, h); const r2 = rng(77);
    for (let i = 0; i < 260; i++) { const x = r2() * w, y = r2() * h, L = 6 + r2() * 18; g.strokeStyle = r2() < 0.5 ? 'rgba(170,215,235,0.35)' : 'rgba(10,40,60,0.35)'; g.lineWidth = 1 + r2() * 1.5;
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y - 2, x + L, y); g.stroke(); if (x + L > w) { g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w + L / 2, y - 2, x - w + L, y); g.stroke(); } }
  });
  rip.wrapS = rip.wrapT = THREE.RepeatWrapping; rip.repeat.set(9000 / 14, 9000 / 14);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), new THREE.MeshPhongMaterial({ map: rip, shininess: 80, specular: 0x557788 }));
  water.rotation.x = -Math.PI / 2; scene.add(water);

  // shoals: light patch under the surface + a few rocks breaking the water
  const patchMat = new THREE.MeshBasicMaterial({ color: 0x9c8a62, transparent: true, opacity: 0.45, depthWrite: false });
  const rockG = new THREE.DodecahedronGeometry(1, 0);
  SHOALS.forEach((s, i) => {
    const p = new THREE.Mesh(new THREE.CircleGeometry(s.r, 24), patchMat); p.rotation.x = -Math.PI / 2; p.position.set(s.x, 0.03, s.z); scene.add(p);
    const n = 2 + (i % 3);
    for (let k = 0; k < n; k++) {
      const r = new THREE.Mesh(rockG, rockMat); const a = R() * 6.28, d = R() * s.r * 0.4;
      r.position.set(s.x + Math.cos(a) * d, -0.2, s.z + Math.sin(a) * d); r.scale.set(1.2 + R() * 1.5, 0.5 + R() * 0.5, 1 + R() * 1.4); r.rotation.y = R() * 3; scene.add(r);
    }
  });

  // trees (pines) on the shore and the islands
  const inLand = (x, z) => !inPoly(lake, x, z) || islands.some(is => inPoly(is.poly, x, z));
  const pts = [];
  for (let i = 0; i < 14000 && pts.length < 4200; i++) {
    const x = -1700 + R() * 4200, z = -1400 + R() * 3100;
    if (!inLand(x, z)) continue;
    const isl = islands.find(is => inPoly(is.poly, x, z));
    let d = 1e9; const P = isl ? isl.poly : lake;
    for (let k = 0; k < P.length; k++) d = Math.min(d, segDist(x, z, P[k], P[(k + 1) % P.length]));
    if (d < 7 || (!isl && d > 900)) continue;
    if (!isl && d > 30) { const hp = hillParams(x, z); if (hp.H / hp.run > 0.9 && d < 30 + hp.run) continue; }   // no pines on the cliff faces
    pts.push([x, z, isl ? islandTop(isl, x, z) : landH(x, z)]);
  }
  const coneG = new THREE.ConeGeometry(3.2, 13, 6); coneG.translate(0, 9, 0);
  const trunkG = new THREE.CylinderGeometry(0.4, 0.5, 3, 5); trunkG.translate(0, 1.5, 0);
  const cones = new THREE.InstancedMesh(coneG, new THREE.MeshLambertMaterial({ color: 0x24502c }), pts.length);
  const trunks = new THREE.InstancedMesh(trunkG, new THREE.MeshLambertMaterial({ color: 0x5a3d26 }), pts.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), ps = new THREE.Vector3();
  pts.forEach((p, i) => { const s = 0.7 + R() * 0.8; sc.set(s, s * (0.8 + R() * 0.5), s); ps.set(p[0], p[2] - 1.2, p[1]); m.compose(ps, q, sc); cones.setMatrixAt(i, m); trunks.setMatrixAt(i, m); });
  scene.add(cones, trunks);

  // dock, launch ramp and sign
  const wood = new THREE.MeshLambertMaterial({ color: 0x9a7650 });
  const pier = new THREE.Mesh(new THREE.BoxGeometry(DOCK.w, 0.35, DOCK.z1 - DOCK.z0), wood);
  pier.position.set(DOCK.x, 0.65, (DOCK.z0 + DOCK.z1) / 2); scene.add(pier);
  for (let z = DOCK.z0 + 2; z <= DOCK.z1; z += 4) for (const sx of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.4, 6), wood); post.position.set(DOCK.x + sx * (DOCK.w / 2 - 0.1), 0.3, z); scene.add(post);
  }
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.4, 6), new THREE.MeshLambertMaterial({ color: 0x22c55e }));
  bumper.position.set(DOCK.x + DOCK.w / 2 + 0.08, 0.6, DOCK.slipZ); scene.add(bumper);
  const ramp = new THREE.Mesh(new THREE.BoxGeometry(8, 0.3, 26), new THREE.MeshLambertMaterial({ color: 0x8f8f8f }));
  ramp.position.set(-230, 0.2, -912); ramp.rotation.x = 0.12; scene.add(ramp);
  const signT = canvasTex(512, 160, (g, w, h) => { g.fillStyle = '#5b3a1e'; g.fillRect(0, 0, w, h); g.fillStyle = '#f6e7c8'; g.font = '800 44px Georgia, serif'; g.textAlign = 'center'; g.fillText('RUSHING RIVER', w / 2, 66); g.font = '600 32px Georgia, serif'; g.fillText('Landing · Dogtooth Lake', w / 2, 120); });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(8, 2.5), new THREE.MeshBasicMaterial({ map: signT, side: THREE.DoubleSide }));
  sign.position.set(-300, 4.8, -918); scene.add(sign);
  const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 5, 6), wood); sp.position.set(-304, 2.5, -918.2); scene.add(sp);
  const sp2 = sp.clone(); sp2.position.x = -296; scene.add(sp2);
  // a sandy swimming beach
  const sand = new THREE.Mesh(new THREE.PlaneGeometry(80, 12), new THREE.MeshLambertMaterial({ color: 0xd9c38f }));
  sand.rotation.x = -Math.PI / 2; sand.position.set(-370, 0.05, -905); scene.add(sand);

  // buoys
  const texCache = {};
  const buoyObjs = buoys.map(b => {
    const key = b.type + (b.num || '');
    const tex = texCache[key] || (texCache[key] = new THREE.CanvasTexture(buoyFace(b.type, b.num)));
    tex.colorSpace = THREE.SRGBColorSpace;
    const grp = new THREE.Group();
    const small = b.type === 'swim';
    const r = small ? 0.28 : 0.55, hgt = small ? 0.5 : 1.7;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, hgt, 16), new THREE.MeshLambertMaterial({ map: tex }));
    body.position.y = hgt / 2 - 0.1; grp.add(body);
    if (b.type === 'red') { const cone = new THREE.Mesh(new THREE.ConeGeometry(r, 0.8, 16), new THREE.MeshLambertMaterial({ color: 0xc81e1e })); cone.position.y = hgt + 0.3; grp.add(cone); }
    else { const cap = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.06, 16), new THREE.MeshLambertMaterial({ color: b.type === 'green' ? 0x178a3a : (small ? 0xf4f4f0 : 0xf26b12) })); cap.position.y = hgt - 0.07; grp.add(cap); }
    grp.position.set(b.x, 0, b.z); grp.userData.b = b; scene.add(grp);
    return grp;
  });

  // ---------- queries ----------
  const allPolys = [lake, ...islands.map(i => i.poly)];
  function isLand(x, z) { return !inPoly(lake, x, z) || islands.some(is => inPoly(is.poly, x, z)); }
  function shoreDist(x, z) {
    let d = 1e9;
    for (const P of allPolys) {
      // quick reject for islands far away
      if (P !== lake) { const c = P[0]; if (Math.abs(c[0] - x) > 600 || Math.abs(c[1] - z) > 600) continue; }
      for (let k = 0; k < P.length; k++) d = Math.min(d, segDist(x, z, P[k], P[(k + 1) % P.length]));
    }
    return d;
  }
  function shoal(x, z) { for (const s of SHOALS) { const d = Math.hypot(x - s.x, z - s.z); if (d < s.r) return { s, d }; } return null; }
  function depth(x, z) {
    let d = Math.min(14, 0.4 + shoreDist(x, z) * 0.12);
    for (const s of SHOALS) { const k = Math.hypot(x - s.x, z - s.z); if (k < s.r * 2.2) d = Math.min(d, 0.2 + Math.max(0, k - s.r * 0.6) * 0.18); }
    return d;
  }
  function zoneAt(x, z) { return ZONES.find(Z => x > Z.x0 && x < Z.x1 && z > Z.z0 && z < Z.z1) || null; }
  function keepOutAt(x, z) { return KEEP_OUT.find(k => k.r ? Math.hypot(x - k.x, z - k.z) < k.r : (x > k.x0 && x < k.x1 && z > k.z0 && z < k.z1)) || null; }
  function inChannel(x, z) { return x > CHANNEL.x0 && x < CHANNEL.x1 && z > CHANNEL.zN && z < CHANNEL.zS; }

  return { lake, islands, buoys, buoyObjs, isLand, shoreDist, shoal, depth, zoneAt, keepOutAt, inChannel };
}
