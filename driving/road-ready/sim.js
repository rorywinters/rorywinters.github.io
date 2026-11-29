// ==========================================================
//  ROAD READY - PROGRAM 5 (browser driving simulator, Three.js)
//  P5 (Rory's feedback on P4): start in a PARKING LOT: check the rear-view mirror
//  and do a shoulder check before backing out, look back while backing, stop
//  before the sidewalk, look both ways, signal, and merge into a gap in traffic.
//  Mirrors look like mirrors: rear-view at the top of the windshield, both side
//  mirrors always showing; tap a mirror (M / Z / X) to check it. A-pillars now
//  run from the roof to the corners of the dash.
//  P4 (Rory's feedback on P3): GPS, speed limit, speed, gear and lights moved
//  off the windshield onto a dash panel on the right; steering wheel lowered
//  (only the top shows) with BRAKE and GAS in its two open gaps; higher seat
//  with a SEAT setting; see-through HOOD button; SMALL / MEDIUM / LARGE car;
//  raised curbs; a car interior (pillars, door tops, mirrors) when you look
//  around; hold the brake to shift out of Park; drag the rear-view mirror to aim it.
//  Hood see-through as a percentage, with the front tyres (steering) and bumper showing through.
//  P3 (Rory's feedback on P2): smaller car, lower seat; dashed yellow centre
//  lines; Manitoba-style school zone signs; GOAL goes on the first click or key;
//  keyboard: W A S D drive, arrows = head (up = ahead, down = shoulder check),
//  Q / E signals, C clutch, H headlights, gears P R N G 1-4; manual is 4-speed;
//  GPS on the dash behind the wheel with a countdown bar; brake and gas under
//  the wheel; headlights (needed at night); STOP AHEAD signs and wider stop lines.
//  P2: keyboard = arrows drive the car, W A S D move your head (S = shoulder
//  check); gear shifter P R N D 3 2 1 (keys P R N G 1 2 3, Page Up / Page Down)
//  with reverse; AUTOMATIC or MANUAL (clutch = Shift or the CLUTCH pedal; shift
//  without it and the gears grind; stop in gear and it stalls); LOOK AHEAD
//  button; signal stalk and wiper stalk on the steering column, green signal
//  lights on the dash; RAIN with drops on the windshield and wipers (F key).
//  Scenario 1: four-way stops in a residential grid (Manitoba rules).
//  A 3 x 3 grid of four-way stops, blocks 110 m long, streets end in
//  cul-de-sacs. The GPS gives a turn at each stop; 8 stops = done.
//  Rules checked: full stop at the line, not past it; look left and
//  right; first to stop goes first, tie = car on the right; left turn
//  yields to oncoming on a tie; yield to people in the crosswalk;
//  signal turns; 50 km/h (30 in the school zone); stay on your side;
//  don't hit the curb, cars or people. Break one: alarm, then RESET.
//  Units: metres, seconds. x = east, z = south, y = up.
// ==========================================================
import * as THREE from 'three';

const B = 110, EXT = B + 70, LANE = 2.0, LINE = 11, CW = 9.6, CAR_HALF = 2.2, STOPS_TO_FINISH = 8;
const LIMIT = 50, SCHOOL_LIMIT = 30, LOT_LIMIT = 20;
// P5: parking lot on the south side of the south street, between x = -100 and -20
const LOT = { x0: -100, x1: -20, z0: 110 + 11.5, z1: 110 + 33.5, exitX: -60, exitHalf: 6, stopZ: 110 + 9.0 };
const DIRS = [[0, -1], [-1, 0], [0, 1], [1, 0]];          // travel direction toward the centre, coming FROM S, E, N, W
const SIDE_NAME = ['south', 'east', 'north', 'west'];
const right = (d) => [-d[1], d[0]];
const left = (d) => [d[1], -d[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const dirIndex = (d) => DIRS.findIndex(q => Math.abs(q[0] - d[0]) < 0.01 && Math.abs(q[1] - d[1]) < 0.01);

const NODES = [];
for (const j of [-1, 0, 1]) for (const i of [-1, 0, 1]) NODES.push({ i, j, x: i * B, z: j * B, id: NODES.length });
const nodeAt = (i, j) => NODES.find(n => n.i === i && n.j === j);
const exitDir = (d, t) => t === 'L' ? left(d) : t === 'R' ? right(d) : d;
const exitNode = (n, e) => nodeAt(n.i + Math.round(e[0]), n.j + Math.round(e[1]));

// ---------- renderer, scene, camera ----------
const view = document.getElementById('view');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
view.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const hemi = new THREE.HemisphereLight(0xdfefff, 0x4a5a3a, 1.4);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 2.0);
sun.position.set(60, 120, 40);
scene.add(sun);
const camera = new THREE.PerspectiveCamera(68, 1, 0.1, 400);

// mirrors (rendered into small viewports, flipped like a real mirror)
const rearCam = new THREE.PerspectiveCamera(32, 3.6, 0.5, 250);
const leftCam = new THREE.PerspectiveCamera(30, 1.6, 0.5, 250);
const rightCam = new THREE.PerspectiveCamera(30, 1.6, 0.5, 250);
function flip(cam) {
  cam.updateProjectionMatrix();
  cam.projectionMatrix.elements[0] *= -1;
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
}

const M = (c, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.8, side: THREE.DoubleSide }, extra));
const MAT = {
  grass: M(0x5f8f45), road: M(0x3d3f44), walk: M(0xb9b7ae), curb: M(0xd6d3c8), white: M(0xf2f2f2), yellow: M(0xf2c230),
  post: M(0x8a8f96, { metalness: 0.4 }), trunk: M(0x6b4a2e), leaf: M(0x3f7a35), roof: M(0x5a3f36),
  glass: M(0x1d2a38, { roughness: 0.2 }), tyre: M(0x151515), skin: M(0xc99a77),
  head: new THREE.MeshBasicMaterial({ color: 0xfff6d8, side: THREE.DoubleSide }),
  tail: new THREE.MeshBasicMaterial({ color: 0x7a0f0f, side: THREE.DoubleSide }),
  tailOn: new THREE.MeshBasicMaterial({ color: 0xff2a2a, side: THREE.DoubleSide }),
  amberOff: new THREE.MeshBasicMaterial({ color: 0x5a3a08, side: THREE.DoubleSide }),
  amberOn: new THREE.MeshBasicMaterial({ color: 0xffa21a, side: THREE.DoubleSide }),
};
function strut(a, b, w, d, m, parent = scene) {          // P5: a bar from point a to point b
  const dir = new THREE.Vector3().subVectors(b, a), len = dir.length();
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, len, d), m);
  o.position.copy(a).add(b).multiplyScalar(0.5);
  o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  parent.add(o);
  return o;
}
function box(w, h, d, x, y, z, m, parent = scene) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}

// ---------- sign textures ----------
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const TEX = {
  stop: canvasTex(256, 256, (g, w) => {
    g.fillStyle = '#fff'; oct(g, w / 2, w / 2, 124); g.fill();
    g.fillStyle = '#c4161c'; oct(g, w / 2, w / 2, 114); g.fill();
    g.fillStyle = '#fff'; g.font = 'bold 78px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STOP', w / 2, w / 2 + 4);
  }),
  way4: canvasTex(256, 96, (g, w, h) => {
    g.fillStyle = '#c4161c'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#c4161c'; g.font = 'bold 62px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('4-WAY', w / 2, h / 2 + 3);
  }),
  max50: canvasTex(192, 256, (g, w, h) => limitSign(g, w, h, 50)),
  max30: canvasTex(192, 256, (g, w, h) => limitSign(g, w, h, 30)),
  // P3: Manitoba-style reduced-speed school zone sign: white board, yellow-green school pentagon
  // with two children, MAXIMUM 30 km/h, and the times it applies
  school: canvasTex(256, 448, (g, w, h) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
    schoolPentagon(g, w / 2, 20, 170);
    g.fillStyle = '#111'; g.textAlign = 'center'; g.font = 'bold 30px Arial'; g.fillText('MAXIMUM', w / 2, 232);
    g.font = 'bold 100px Arial'; g.fillText('30', w / 2, 330); g.font = 'bold 26px Arial'; g.fillText('km/h', w / 2, 360);
    g.font = 'bold 20px Arial'; g.fillText('7:00 - 17:30', w / 2, 396); g.fillText('MON-FRI  SEPT-JUNE', w / 2, 422);
  }),
  endSchool: canvasTex(256, 300, (g, w, h) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = '#111'; g.textAlign = 'center'; g.font = 'bold 54px Arial'; g.fillText('END', w / 2, 66);
    schoolPentagon(g, w / 2, 90, 170);
    g.strokeStyle = '#c4161c'; g.lineWidth = 12; g.beginPath(); g.moveTo(52, 270); g.lineTo(204, 104); g.stroke();
  }),
  // P3: STOP AHEAD warning: yellow diamond with a small stop sign and an arrow
  stopAhead: canvasTex(256, 256, (g, w) => {
    g.fillStyle = '#111'; g.beginPath(); g.moveTo(w / 2, 2); g.lineTo(w - 2, w / 2); g.lineTo(w / 2, w - 2); g.lineTo(2, w / 2); g.closePath(); g.fill();
    g.fillStyle = '#f5c400'; g.beginPath(); g.moveTo(w / 2, 12); g.lineTo(w - 12, w / 2); g.lineTo(w / 2, w - 12); g.lineTo(12, w / 2); g.closePath(); g.fill();
    g.fillStyle = '#111'; g.fillRect(w / 2 - 8, 120, 16, 80); g.beginPath(); g.moveTo(w / 2 - 26, 130); g.lineTo(w / 2 + 26, 130); g.lineTo(w / 2, 100); g.fill();
    g.fillStyle = '#c4161c'; oct(g, w / 2, 70, 34); g.fill();
    g.fillStyle = '#fff'; g.font = 'bold 18px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STOP', w / 2, 71);
  }),
  schoolWall: canvasTex(512, 128, (g, w, h) => {
    g.fillStyle = '#7a3b2a'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 64px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('SCHOOL', w / 2, h / 2);
  }),
};
function schoolPentagon(g, cx, top, size) {
  const hw = size / 2;
  g.fillStyle = '#111'; g.beginPath();
  g.moveTo(cx, top); g.lineTo(cx + hw, top + size * 0.42); g.lineTo(cx + hw, top + size); g.lineTo(cx - hw, top + size); g.lineTo(cx - hw, top + size * 0.42); g.closePath(); g.fill();
  const i = 7; g.fillStyle = '#c8e81e'; g.beginPath();
  g.moveTo(cx, top + i * 1.4); g.lineTo(cx + hw - i, top + size * 0.42 + i * 0.3); g.lineTo(cx + hw - i, top + size - i); g.lineTo(cx - hw + i, top + size - i); g.lineTo(cx - hw + i, top + size * 0.42 + i * 0.3); g.closePath(); g.fill();
  // two children walking
  g.fillStyle = '#111';
  for (const [x, s] of [[cx - 26, 1], [cx + 26, 0.8]]) {
    const y = top + size * 0.88;
    g.beginPath(); g.arc(x, y - 92 * s, 12 * s, 0, 7); g.fill();
    g.fillRect(x - 10 * s, y - 78 * s, 20 * s, 40 * s);
    g.lineWidth = 8 * s; g.strokeStyle = '#111'; g.beginPath();
    g.moveTo(x - 5 * s, y - 40 * s); g.lineTo(x - 16 * s, y); g.moveTo(x + 5 * s, y - 40 * s); g.lineTo(x + 14 * s, y);
    g.moveTo(x - 9 * s, y - 72 * s); g.lineTo(x - 22 * s, y - 46 * s); g.moveTo(x + 9 * s, y - 72 * s); g.lineTo(x + 22 * s, y - 48 * s); g.stroke();
  }
}
function oct(g, cx, cy, r) {
  g.beginPath();
  for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4; g.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); }
  g.closePath();
}
function limitSign(g, w, h, n) {
  g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12);
  g.fillStyle = '#111'; g.textAlign = 'center'; g.font = 'bold 30px Arial'; g.fillText('MAXIMUM', w / 2, 52);
  g.font = 'bold 110px Arial'; g.fillText(String(n), w / 2, 170); g.font = 'bold 30px Arial'; g.fillText('km/h', w / 2, 220);
}
const signMat = (t) => new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide });   // double: mirrors flip faces
const SIGN = { stop: signMat(TEX.stop), way4: signMat(TEX.way4), max50: signMat(TEX.max50), max30: signMat(TEX.max30),
  school: signMat(TEX.school), endSchool: signMat(TEX.endSchool), stopAhead: signMat(TEX.stopAhead) };

// a sign on a post, facing traffic that travels in direction d
function sign(x, z, d, mat, w, h, y = 2.2, plate = null) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = Math.atan2(-d[0], -d[1]);     // face back toward oncoming traffic
  scene.add(g);
  box(0.08, y + h / 2, 0.08, 0, (y + h / 2) / 2, -0.04, MAT.post, g);
  const front = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  front.position.set(0, y, 0.01); g.add(front);
  box(w * 0.98, h * 0.98, 0.02, 0, y, -0.02, MAT.post, g);
  if (plate) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.8, w * 0.3), plate); p.position.set(0, y - h / 2 - w * 0.2, 0.01); g.add(p); }
  return g;
}

// ---------- the town ----------
const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), MAT.grass);
ground.rotation.x = -Math.PI / 2;
scene.add(ground);
const LINES = [-B, 0, B];
for (const c of LINES) {
  box(2 * EXT, 0.02, 10, 0, 0.01, c, MAT.road);           // east-west streets
  box(10, 0.021, 2 * EXT, c, 0.011, 0, MAT.road);         // north-south streets
  for (const s of [-1, 1]) {
    const cul1 = new THREE.Mesh(new THREE.CircleGeometry(14, 32), MAT.road);
    cul1.rotation.x = -Math.PI / 2; cul1.position.set(s * EXT, 0.012, c); scene.add(cul1);
    const cul2 = cul1.clone(); cul2.position.set(c, 0.012, s * EXT); scene.add(cul2);
  }
}
// sidewalks between intersections, boulevard trees, houses
const inLotArea = (x, z, m) => x > LOT.x0 - 1 - m && x < LOT.x1 + 1 + m && z > LOT.z0 - 3 - m && z < LOT.z1 + 22 + m;
const houseCols = [0xd9c9a3, 0xa9c2d6, 0xe3e1da, 0xc98f6e, 0x9fb99a, 0xd6b2b2, 0xb8b0d9, 0xefe0b0];
function sideStuff(x0, z0, x1, z1, along) {     // one block face of a street, along x or z
  const len = along === 'x' ? x1 - x0 : z1 - z0;
  if (len < 4) return;
  const lotFace = along === 'x' && z0 === B && x0 === -B + 9;
  for (const s of [-1, 1]) {
    const off = 7.5 * s;
    if (lotFace && s === 1) {          // P5: the parking lot side: sidewalk, curb with a gap for the driveway, a few trees
      const g0 = LOT.exitX - LOT.exitHalf, g1 = LOT.exitX + LOT.exitHalf;
      box(g0 - x0, 0.16, 0.25, (x0 + g0) / 2, 0.08, z0 + 5.12, MAT.curb);
      box(x1 - g1, 0.16, 0.25, (g1 + x1) / 2, 0.08, z0 + 5.12, MAT.curb);
      box(len, 0.15, 2, (x0 + x1) / 2, 0.075, z0 + off, MAT.walk);
      for (const tx of [-96, -82, -40, -26]) {
        box(0.35, 2.4, 0.35, tx, 1.2, z0 + 10, MAT.trunk);
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(2.1, 10, 8), MAT.leaf); leaf.position.set(tx, 3.8, z0 + 10); scene.add(leaf);
      }
      continue;
    }
    // P4: raised curb at the edge of the road
    if (along === 'x') box(len, 0.16, 0.25, (x0 + x1) / 2, 0.08, z0 + 5.12 * s, MAT.curb); else box(0.25, 0.16, len, x0 + 5.12 * s, 0.08, (z0 + z1) / 2, MAT.curb);
    if (along === 'x') box(len, 0.15, 2, (x0 + x1) / 2, 0.075, z0 + off, MAT.walk);
    else box(2, 0.15, len, x0 + off, 0.075, (z0 + z1) / 2, MAT.walk);
    for (let t = 6; t < len - 4; t += 22) {
      const tx = along === 'x' ? x0 + t : x0 + 10.5 * s, tz = along === 'x' ? z0 + 10.5 * s : z0 + t;
      if (inLotArea(tx, tz, 2.5)) continue;
      box(0.35, 2.4, 0.35, tx, 1.2, tz, MAT.trunk);
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(2.1, 10, 8), MAT.leaf);
      leaf.position.set(tx, 3.8, tz); scene.add(leaf);
    }
    for (let t = 4; t < len - 10; t += 17) {
      const w = rnd(8, 11), d = rnd(8, 11), h = rnd(3.2, 5.5);
      const hx = along === 'x' ? x0 + t + w / 2 : x0 + (20 + d / 2) * s, hz = along === 'x' ? z0 + (20 + d / 2) * s : z0 + t + w / 2;
      const hw = along === 'x' ? w : d, hd = along === 'x' ? d : w;
      if (inLotArea(hx, hz, Math.max(hw, hd) / 2 + 3)) continue;     // P5: no houses in the parking lot or the store
      box(hw, h, hd, hx, h / 2, hz, M(pick(houseCols)));
      const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(hw, hd) * 0.75, 2.6, 4), MAT.roof);
      roof.rotation.y = Math.PI / 4; roof.scale.set(hw / Math.max(hw, hd), 1, hd / Math.max(hw, hd));
      roof.position.set(hx, h + 1.3, hz); scene.add(roof);
      // driveway
      if (along === 'x') box(3, 0.03, 8, hx, 0.02, z0 + 12.5 * s, MAT.walk); else box(8, 0.03, 3, x0 + 12.5 * s, 0.02, hz, MAT.walk);
    }
  }
}
const ends = [-EXT + 16, -B - 9, -B + 9, -9, 9, B - 9, B + 9, EXT - 16];
for (const c of LINES) for (let k = 0; k < ends.length; k += 2) {
  sideStuff(ends[k], c, ends[k + 1], c, 'x');
  sideStuff(c, ends[k], c, ends[k + 1], 'z');
}
// intersections: asphalt square, stop lines, crosswalks, stop signs
for (const n of NODES) {
  box(17, 0.025, 17, n.x, 0.015, n.z, MAT.road);
  for (let a = 0; a < 4; a++) {
    const d = DIRS[a], r = right(d);
    // stop line across the incoming lane
    const sl = [n.x - d[0] * (LINE + 0.2) + r[0] * 2.5, n.z - d[1] * (LINE + 0.2) + r[1] * 2.5];
    if (d[0] === 0) box(4.8, 0.03, 0.6, sl[0], 0.033, sl[1], MAT.white); else box(0.6, 0.03, 4.8, sl[0], 0.033, sl[1], MAT.white);   // P3: 60 cm wide
    // crosswalk ladder
    for (let k = -4; k <= 4; k++) {
      const cx = n.x - d[0] * CW + r[0] * k * 1.1, cz = n.z - d[1] * CW + r[1] * k * 1.1;
      if (d[0] === 0) box(0.55, 0.03, 2.4, cx, 0.031, cz, MAT.white); else box(2.4, 0.03, 0.55, cx, 0.031, cz, MAT.white);
    }
    sign(n.x - d[0] * (LINE + 0.6) + r[0] * 6.4, n.z - d[1] * (LINE + 0.6) + r[1] * 6.4, d, SIGN.stop, 0.75, 0.75, 2.2, SIGN.way4);
  }
}
// P3: STOP AHEAD signs about 65 m before each stop (where the block is long enough)
for (const n of NODES) for (let a = 0; a < 4; a++) {
  const d = DIRS[a], r = right(d);
  if (!exitNode(n, [-d[0], -d[1]])) continue;          // the street behind must be a full block
  let k = 65; if (Math.abs(n.x - d[0] * k + r[0] * 6.4 - LOT.exitX) < LOT.exitHalf + 3 && Math.abs(n.z - d[1] * k + r[1] * 6.4 - (B + 6.4)) < 1) k = 48;   // P5: not in the lot driveway
  sign(n.x - d[0] * k + r[0] * 6.4, n.z - d[1] * k + r[1] * 6.4, d, SIGN.stopAhead, 0.85, 0.85, 2.3);
}
// P3: dashed yellow centre line on every street, not inside the intersections
for (const c of LINES) for (let k = 0; k < ends.length; k += 2) {
  const a0 = ends[k] + 2, a1 = ends[k + 1] - 2;
  for (let t = a0; t < a1 - 3; t += 9) {
    box(3, 0.02, 0.14, t + 1.5, 0.028, c, MAT.yellow);
    box(0.14, 0.02, 3, c, 0.029, t + 1.5, MAT.yellow);
  }
}
// speed limit signs just past some intersections
for (const n of NODES) for (let a = 0; a < 4; a++) {
  if ((n.id + a) % 3) continue;
  const d = DIRS[a], r = right(d);   // traffic leaving the node in direction -d ... sign for traffic travelling d away from node
  const e = [-d[0], -d[1]], re = right(e);
  if (!exitNode(n, e)) continue;
  sign(n.x + e[0] * 22 + re[0] * 6.4, n.z + e[1] * 22 + re[1] * 6.4, e, SIGN.max50, 0.6, 0.8, 2.2);
}

// ---------- school zone (one random block each RESET) ----------
const school = { group: new THREE.Group(), n0: null, n1: null };
scene.add(school.group);
function placeSchool() {
  school.group.clear();
  const pairs = [];
  for (const n of NODES) for (const e of [[1, 0], [0, 1]]) { const m = exitNode(n, e); if (m && !(n.j === 1 && n.i === -1 && e[0] === 1)) pairs.push([n, m]); }   // P5: not beside the parking lot
  const [a, b] = pick(pairs);
  school.n0 = a; school.n1 = b;
  const e = [Math.sign(b.x - a.x), Math.sign(b.z - a.z)], side = right(e);
  const mid = [(a.x + b.x) / 2, (a.z + b.z) / 2];
  const sb = new THREE.Mesh(new THREE.BoxGeometry(e[0] ? 60 : 18, 7, e[0] ? 18 : 60), M(0xb9806a));
  sb.position.set(mid[0] + side[0] * 30, 3.5, mid[1] + side[1] * 30); school.group.add(sb);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 3.5), new THREE.MeshBasicMaterial({ map: TEX.schoolWall, side: THREE.DoubleSide }));
  wall.position.set(mid[0] + side[0] * 20.9, 5, mid[1] + side[1] * 20.9);
  wall.rotation.y = Math.atan2(-side[0], -side[1]);
  school.group.add(wall);
  for (const [from, dir] of [[a, e], [b, [-e[0], -e[1]]]]) {
    const r = right(dir);
    const g1 = sign(from.x + dir[0] * 16 + r[0] * 6.4, from.z + dir[1] * 16 + r[1] * 6.4, dir, SIGN.school, 0.62, 1.08, 2.4);
    const g2 = sign(from.x + dir[0] * (B - 16) + r[0] * 6.4, from.z + dir[1] * (B - 16) + r[1] * 6.4, dir, SIGN.endSchool, 0.62, 0.73, 2.4);
    scene.remove(g1, g2); school.group.add(g1, g2);
  }
}
function inSchool(x, z) {
  const a = school.n0, b = school.n1;
  if (!a) return false;
  if (a.z === b.z) return Math.abs(z - a.z) < 6 && x > Math.min(a.x, b.x) + 14 && x < Math.max(a.x, b.x) - 14;
  return Math.abs(x - a.x) < 6 && z > Math.min(a.z, b.z) + 14 && z < Math.max(a.z, b.z) - 14;
}

// ---------- where is road ----------
function onRoad(x, z) {
  for (const c of LINES) {
    if (Math.abs(z - c) <= 5 && Math.abs(x) <= EXT) return true;
    if (Math.abs(x - c) <= 5 && Math.abs(z) <= EXT) return true;
    for (const s of [-1, 1]) {
      if (Math.hypot(x - s * EXT, z - c) <= 14 || Math.hypot(x - c, z - s * EXT) <= 14) return true;
    }
  }
  for (const n of NODES) if (Math.abs(x - n.x) <= 8.5 && Math.abs(z - n.z) <= 8.5) return true;
  if (x >= LOT.x0 && x <= LOT.x1 && z >= LOT.z0 && z <= LOT.z1) return true;                                  // P5: parking lot
  if (Math.abs(x - LOT.exitX) <= LOT.exitHalf && z >= B + 4 && z <= LOT.z0 + 0.5) return true;                // and its driveway
  return false;
}

// ---------- cars ----------
const carCols = [0xc0392b, 0x2e86de, 0xf1c40f, 0x27ae60, 0xecf0f1, 0x2c3e50, 0x8e44ad, 0x7f8c8d, 0xd35400];
function carMesh(col) {
  const g = new THREE.Group();
  const body = M(col, { roughness: 0.5, metalness: 0.2 });
  box(1.8, 0.75, 4.4, 0, 0.65, 0, body, g);
  box(1.6, 0.6, 2.2, 0, 1.32, -0.2, body, g);
  box(1.62, 0.45, 2.0, 0, 1.33, -0.2, MAT.glass, g);
  for (const sx of [-0.8, 0.8]) for (const sz of [-1.4, 1.4]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.25, 14), MAT.tyre);
    w.rotation.z = Math.PI / 2; w.position.set(sx, 0.34, sz); g.add(w);
  }
  g.userData.heads = [box(0.4, 0.15, 0.05, -0.6, 0.75, 2.21, MAT.head, g), box(0.4, 0.15, 0.05, 0.6, 0.75, 2.21, MAT.head, g)];
  g.userData.tails = [box(0.4, 0.15, 0.05, -0.6, 0.8, -2.21, MAT.tail, g), box(0.4, 0.15, 0.05, 0.6, 0.8, -2.21, MAT.tail, g)];
  // turn signals: local +x is the car's LEFT (it faces +z)
  g.userData.sigL = [box(0.18, 0.12, 0.06, 0.82, 0.7, 2.2, MAT.amberOff, g), box(0.18, 0.12, 0.06, 0.82, 0.8, -2.2, MAT.amberOff, g)];
  g.userData.sigR = [box(0.18, 0.12, 0.06, -0.82, 0.7, 2.2, MAT.amberOff, g), box(0.18, 0.12, 0.06, -0.82, 0.8, -2.2, MAT.amberOff, g)];
  scene.add(g);
  return g;
}

// ---------- P5: the parking lot ----------
const PARKED = [];
const STALL = 3.0, ROW_S = LOT.z1 - 2.75, ROW_N = LOT.z0 + 2.75;    // stall centres (5.5 m deep)
const MY_STALL = LOT.x0 + 2 + STALL / 2 + 6 * STALL;    // a stall centre (x = -79.8)
{
  box(LOT.x1 - LOT.x0, 0.02, LOT.z1 - LOT.z0, (LOT.x0 + LOT.x1) / 2, 0.013, (LOT.z0 + LOT.z1) / 2, MAT.road);
  // driveway across the boulevard and the sidewalk
  box(LOT.exitHalf * 2, 0.156, LOT.z0 - (B + 5.25), LOT.exitX, 0.078, (LOT.z0 + B + 5.25) / 2, MAT.road);
  box(LOT.exitHalf * 2 - 4, 0.02, 0.5, LOT.exitX - 1, 0.165, LOT.stopZ, MAT.white);                 // stop line before the sidewalk
  sign(LOT.exitX + LOT.exitHalf + 0.8, LOT.stopZ + 0.6, [0, -1], SIGN.stop, 0.6, 0.6, 2.0);
  box(0.12, 0.02, 2.4, LOT.exitX, 0.03, LOT.z0 + 4, MAT.yellow);                                  // arrow-ish exit mark
  const lot20 = signMat(canvasTex(192, 256, (g, w, h) => limitSign(g, w, h, 20)));
  sign(LOT.x1 - 3, LOT.z0 + 1, [-1, 0], lot20, 0.5, 0.66, 1.9);
  const MATp = M(0xe8e8e8);
  for (let x = LOT.x0 + 2; x <= LOT.x1 - 2 + 0.01; x += STALL) {
    box(0.12, 0.02, 5.2, x, 0.03, ROW_S, MATp);                                                    // stall lines
    if (Math.abs(x - LOT.exitX) > LOT.exitHalf + 0.5) box(0.12, 0.02, 5.2, x, 0.03, ROW_N, MATp);
  }
  box(LOT.x1 - LOT.x0, 0.2, 0.3, (LOT.x0 + LOT.x1) / 2, 0.1, LOT.z1 + 0.2, MAT.curb);             // curb at the front of the stalls
  box(LOT.x1 - LOT.x0, 0.15, 5.6, (LOT.x0 + LOT.x1) / 2, 0.075, LOT.z1 + 3.1, MAT.walk);             // walkway
  box(LOT.x1 - LOT.x0 - 6, 6, 14, (LOT.x0 + LOT.x1) / 2, 3, LOT.z1 + 13, M(0xcfc4ae));            // a store
  box(LOT.x1 - LOT.x0 - 4, 0.5, 15, (LOT.x0 + LOT.x1) / 2, 6.2, LOT.z1 + 13, M(0x6b4a3a));
  for (const wx of [-88, -72, -48, -32]) box(8, 2.4, 0.1, wx, 1.6, LOT.z1 + 5.95, MAT.glass);    // windows
  box(3, 2.4, 0.1, -60, 1.3, LOT.z1 + 5.95, M(0x4a6a8a));                                          // door
  const storeSign = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.2), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, map: canvasTex(512, 80, (g, w, h) => {
    g.fillStyle = '#1f4e79'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 52px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HARDWARE', w / 2, h / 2 + 2); }) }));
  storeSign.position.set(-80, 4.0, LOT.z1 + 5.9); storeSign.rotation.y = Math.PI; scene.add(storeSign);
}
function fillLot() {
  PARKED.forEach(c => scene.remove(c.mesh)); PARKED.length = 0;
  for (let x = LOT.x0 + 2 + STALL / 2; x < LOT.x1 - 2; x += STALL) {
    const mine = Math.abs(x - MY_STALL) < 0.5, beside = Math.abs(Math.abs(x - MY_STALL) - STALL) < 0.5;
    if (!mine && (beside || Math.random() < 0.55)) PARKED.push({ x: x + rnd(-0.15, 0.15), z: ROW_S + rnd(-0.2, 0.2), h: 0 });
    if (Math.abs(x - LOT.exitX) > LOT.exitHalf + 1.5 && Math.random() < 0.45) PARKED.push({ x: x + rnd(-0.15, 0.15), z: ROW_N, h: Math.PI });
  }
  for (const c of PARKED) { c.mesh = carMesh(pick(carCols)); c.mesh.position.set(c.x, 0, c.z); c.mesh.rotation.y = c.h; c.v = 0; }
}

// ---------- the player ----------
const rig = new THREE.Group();
scene.add(rig);
rig.add(camera);
camera.position.set(0.36, 1.06, 0.1);        // driver's seat: left side (+x is the car's left)
rig.add(rearCam); rearCam.position.set(0, 1.3, 0.4); rearCam.rotation.set(0.02, 0, 0);
const mirrorAim = { yaw: 0, pitch: 0.02 };
rig.add(leftCam); leftCam.position.set(1.0, 1.0, 0.9); leftCam.rotation.set(0.0, -0.32, 0);
rig.add(rightCam); rightCam.position.set(-1.0, 1.0, 0.9); rightCam.rotation.set(0.0, 0.32, 0);
// P4: the car you sit in: size, seat height, see-through hood, interior that you see when you turn your head
const CARS = {
  small:  { w: 1.55, half: 1.95, hood: 1.0, eye: 1.12, name: 'Small car' },
  medium: { w: 1.75, half: 2.2, hood: 1.3, eye: 1.22, name: 'Medium car' },
  large:  { w: 1.95, half: 2.5, hood: 1.6, eye: 1.45, name: 'Large (SUV)' },
};
const SEATS = { low: -0.14, normal: 0, high: 0.24 };   // metres the driver's eye moves; the car body stays put, so the hood looks bigger/smaller
const carCfg = { size: 'medium', seat: 'normal', hoodPct: 75 };   // starts 75% see-through (Rory's choice)   // hoodPct: how see-through the hood is (0-90 %)
const frontWheels = [];
const pillarMat = M(0x3d4f6b, { roughness: 0.5, metalness: 0.2 });
const hoodMat = M(0x3d4f6b, { roughness: 0.4, metalness: 0.3, transparent: true, opacity: 1 });
const trimMat = M(0x1b1c1f);
const cabin = new THREE.Group();
rig.add(cabin);
let hood = null, dash = null;
function buildCar() {
  cabin.children.slice().forEach(o => { cabin.remove(o); if (o.geometry) o.geometry.dispose(); });
  const c = CARS[carCfg.size], hw = c.w / 2, eye = c.eye + SEATS[carCfg.seat];
  const sill = c.eye - 0.32;                                  // bottom of the side windows (fixed to the car, not to your eye, so seat height really changes the view)
  // hood: rounded front corners (a flat outline extruded down 0.22 m)
  { const W = c.w * 0.92, Lh = c.hood, r = Math.min(0.34, W * 0.22), sh = new THREE.Shape();
    sh.moveTo(-W / 2, 0); sh.lineTo(W / 2, 0); sh.lineTo(W / 2, Lh - r); sh.quadraticCurveTo(W / 2, Lh, W / 2 - r, Lh);
    sh.lineTo(-W / 2 + r, Lh); sh.quadraticCurveTo(-W / 2, Lh, -W / 2, Lh - r); sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 12 });
    hood = new THREE.Mesh(geo, hoodMat); hood.rotation.x = Math.PI / 2; hood.position.set(0, sill - 0.01, 0.85); cabin.add(hood); }
  dash = box(c.w - 0.1, 0.1, 0.35, 0, sill - 0.16, 0.6, trimMat, cabin);
  for (const sx of [-1, 1]) {
    // P5: A-pillars run from the corner of the dash (bottom of the windshield) up and back to the roof
    strut(new THREE.Vector3(sx * (hw - 0.02), sill, 0.85), new THREE.Vector3(sx * (hw - 0.16), c.eye + 0.42, 0.28), 0.075, 0.06, pillarMat, cabin);
    box(0.05, 0.2, 2.0, sx * (hw - 0.02), sill - 0.12, -0.35, trimMat, cabin);                                  // door tops
    box(0.06, c.eye + 0.52 - sill, 0.1, sx * (hw - 0.05), (sill - 0.1 + c.eye + 0.42) / 2, -0.85, trimMat, cabin);   // B-pillars, sill to roof
    box(0.16, 0.12, 0.08, sx * (hw + 0.12), sill + 0.04, 0.62, trimMat, cabin);                                 // mirror housings
  }
  box(c.w - 0.1, 0.05, 1.5, 0, c.eye + 0.42, -0.45, trimMat, cabin);
  box(c.w - 0.2, 0.07, 0.1, 0, c.eye + 0.4, 0.3, pillarMat, cabin);                                              // P5: top edge of the windshield                                                // roof (above and behind you)
  // front tyres (they steer with the wheel) and the front bumper, seen through a see-through hood
  frontWheels.length = 0;
  for (const sx of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(sx * (hw - 0.22), 0.36, c.half - 0.62); cabin.add(g);
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.26, 20), M(0x232323)); t.rotation.z = Math.PI / 2; g.add(t);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.25, 12), MAT.post); hub.rotation.z = Math.PI / 2; g.add(hub);
    frontWheels.push(g);
  }
  box(c.w, 0.28, 0.18, 0, 0.5, c.half - 0.08, M(0x2b2d31), cabin);
  box(c.w * 0.8, 0.1, 0.2, 0, 0.72, c.half - 0.12, MAT.post, cabin);
  const pct = carCfg.hoodPct / 100;
  hoodMat.opacity = 1 - pct; hoodMat.depthWrite = pct === 0; hoodMat.transparent = pct > 0; hoodMat.needsUpdate = true;
  camera.position.set(hw * 0.42, eye, 0.05);
  rearCam.position.set(0, eye + 0.12, 0.45);
  leftCam.position.set(hw + 0.12, sill + 0.04, 0.62); rightCam.position.set(-hw - 0.12, sill + 0.04, 0.62);
  CAR_HALF_P = c.half; CAR_HW = hw;
}
let CAR_HALF_P = 2.2, CAR_HW = 0.88;
const headlight = new THREE.SpotLight(0xfff3d6, 0, 70, 0.5, 0.5, 1.2);
headlight.position.set(0, 0.8, 2.2); rig.add(headlight);
const hlTarget = new THREE.Object3D(); hlTarget.position.set(0, 0, 20); rig.add(hlTarget); headlight.target = hlTarget;
// a body for the mirrors to see (and for others to see us)
const myBody = carMesh(0x3d4f6b);
myBody.visible = false;           // only drawn in the mirrors (see render)

const P = { trans: 'auto' };
const START = { x: -B + 34, z: B + LANE, h: Math.PI / 2 };   // eastbound on the south street
const LOT_START = { x: MY_STALL, z: ROW_S, h: 0 };            // P5: nose-in to a stall, facing south
let SCENARIO = 'lot';                                         // 'lot' = parking lot then four-way stops; 'stops' = four-way stops only
function resetPlayer() {
  const S0 = SCENARIO === 'lot' ? LOT_START : START;
  Object.assign(P, {
    x: S0.x, z: S0.z, h: S0.h, lot: SCENARIO === 'lot', chkRear: false, chkShoulder: false, chkL: false, chkR: false, revStarted: false,
    revBlind: 0, backedOut: false, exStop: false, exL: false, exR: false, onWalk: false, entered: false, exitSig: 0, mergeAt: -99, v: 0, wheel: 0, gas: 0, brake: false, signal: 0, look: 0, yaw: 0,
    node: null, s: 999, stoppedAtLine: false, arr: null, arrEff: null, lookedL: false, lookedR: false,
    inNode: null, entryH: 0, signalAtLine: 0, gps: null, gpsFor: null, stops: 0, overSpeedT: 0, okT: 0,
    t: 0, done: false, failed: false, keyL: false, keyR: false, dragging: false, stoppedOverLine: false,
    hold: 0, wasGas: false, gear: P.trans === 'manual' ? 'N' : 'P', clutch: false, lights: false, darkT: 0, stalled: false, wiper: 0, blindT: 0,
  });
}

// ---------- traffic ----------
let AI = [], PEDS = [];
let now = 0;
function buildPath(n, a, turn, s0) {
  const d = DIRS[a], r = right(d), e = exitDir(d, turn), re = right(e);
  const pts = [];
  const far = [n.x - d[0] * s0 + r[0] * LANE, n.z - d[1] * s0 + r[1] * LANE];
  const line = [n.x - d[0] * LINE + r[0] * LANE, n.z - d[1] * LINE + r[1] * LANE];
  const out = [n.x + e[0] * LINE + re[0] * LANE, n.z + e[1] * LINE + re[1] * LANE];
  const C = turn === 'S' ? [(line[0] + out[0]) / 2, (line[1] + out[1]) / 2]
    : [n.x + r[0] * LANE + re[0] * LANE, n.z + r[1] * LANE + re[1] * LANE];
  pts.push(far, line);
  for (let k = 1; k <= 12; k++) {
    const t = k / 12, a0 = (1 - t) * (1 - t), a1 = 2 * t * (1 - t), a2 = t * t;
    pts.push([a0 * line[0] + a1 * C[0] + a2 * out[0], a0 * line[1] + a1 * C[1] + a2 * out[1]]);
  }
  const endLen = exitNode(n, e) ? B - 30 : 60;
  pts.push([n.x + e[0] * endLen + re[0] * LANE, n.z + e[1] * endLen + re[1] * LANE]);
  const cum = [0];
  for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
  return { pts, cum, uStop: cum[1] - CAR_HALF, uOut: cum[13] + CAR_HALF, len: cum[cum.length - 1] };
}
function pathPos(c) {
  const { pts, cum } = c.path;
  let k = 1;
  while (k < cum.length - 1 && cum[k] < c.u) k++;
  const f = Math.min(1, Math.max(0, (c.u - cum[k - 1]) / (cum[k] - cum[k - 1] || 1)));
  const x = pts[k - 1][0] + (pts[k][0] - pts[k - 1][0]) * f, z = pts[k - 1][1] + (pts[k][1] - pts[k - 1][1]) * f;
  return { x, z, h: Math.atan2(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]) };
}
function spawnCar(n, a, turn, s0, cruise = rnd(10, 12.5)) {
  const c = { node: n, a, turn, path: buildPath(n, a, turn, s0), u: 0, v: cruise * 0.9, cruise, state: 'approach',
    arr: null, waitT: 0, mesh: carMesh(pick(carCols)), x: 0, z: 0, h: 0, braking: false };
  Object.assign(c, pathPos(c));
  AI.push(c);
  return c;
}
function removeCar(c) {
  scene.remove(c.mesh);
  c.mesh.traverse(o => { if (o.geometry) o.geometry.dispose(); });
}

// pedestrians walk across one crosswalk of a node
const shirtCols = [0xe74c3c, 0x3498db, 0x2ecc71, 0xf39c12, 0x9b59b6, 0x1abc9c, 0xffffff];
function spawnPed(n, side, delay) {
  const d = DIRS[side], r = right(d), dir = Math.random() < 0.5 ? 1 : -1;
  const mid = [n.x - d[0] * CW, n.z - d[1] * CW];
  const g = pedMesh();
  const p = { node: n, side, mid, r, dir, t: -delay, off: -7.8 * dir, speed: rnd(1.1, 1.5), mesh: g, x: 0, z: 0 };
  placePed(p);
  PEDS.push(p);
}
function pedMesh() {
  const g = new THREE.Group();
  box(0.45, 0.8, 0.3, 0, 1.15, 0, M(pick(shirtCols)), g);
  box(0.4, 0.75, 0.28, 0, 0.38, 0, M(0x2c3e50), g);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), MAT.skin); head.position.y = 1.72; g.add(head);
  scene.add(g);
  return g;
}
// P5: people walking in a straight line (across the parking lot, along the sidewalk past the driveway)
let WALK = [];
function spawnWalker(x, z, dx, dz, len, delay) {
  const w = { x, z, dx, dz, len, gone: 0, t: -delay, speed: rnd(1.1, 1.4), mesh: pedMesh(), y: dz === 0 && z > B + 6 && z < B + 9 ? 0.15 : 0 };
  w.mesh.rotation.y = Math.atan2(dx, dz); w.mesh.position.set(x, w.y, z); w.mesh.visible = false;
  WALK.push(w);
}
function stepWalkers(dt) {
  for (const w of WALK) {
    w.t += dt;
    if (w.t < 0) continue;
    w.mesh.visible = true;
    const nx = w.x + w.dx * 1.4, nz = w.z + w.dz * 1.4;
    const f = [Math.sin(P.h), Math.cos(P.h)];
    // waits if your car is right there and moving
    const near = [-1.5, 0, 1.5].some(k => Math.hypot(P.x + f[0] * k - nx, P.z + f[1] * k - nz) < 2.6);
    if (!(near && Math.abs(P.v) > 0.2)) { w.x += w.dx * w.speed * dt; w.z += w.dz * w.speed * dt; w.gone += w.speed * dt; }
    w.mesh.position.set(w.x, w.y, w.z);
    w.mesh.children.forEach((o, k) => { if (k < 2) o.rotation.x = 0.15 * Math.sin(w.t * 7 + k * Math.PI); });
  }
  WALK = WALK.filter(w => { if (w.gone > w.len) { scene.remove(w.mesh); return false; } return true; });
}
function placePed(p) {
  p.x = p.mid[0] + p.r[0] * p.off; p.z = p.mid[1] + p.r[1] * p.off;
  p.mesh.position.set(p.x, 0.15, p.z);
  p.mesh.rotation.y = Math.atan2(p.r[0] * p.dir, p.r[1] * p.dir);
}
const pedInRoad = (p) => p.t >= 0 && Math.abs(p.off) < 6.2;

// ---------- right of way ----------
function waitingAt(n) {
  const list = AI.filter(c => c.node === n && c.state === 'waiting').map(c => ({ who: c, a: c.a, turn: c.turn, arr: c.arr }));
  if (P.node === n && P.stoppedAtLine && !P.inNode) list.push({ who: P, a: P.a, turn: P.signal < 0 ? 'L' : P.signal > 0 ? 'R' : 'S', arr: P.arrEff });
  return list;
}
function precedes(Y, X) {
  const dt = X.arr - Y.arr;
  if (dt > 0.8) return true;
  if (dt < -0.8) return false;
  if (Y.a === (X.a + 1) % 4) return true;                                   // Y is on X's right
  if (Y.a === (X.a + 2) % 4 && X.turn === 'L' && Y.turn !== 'L') return true; // left turn yields to oncoming
  return false;
}
// two movements through the same intersection can share it only when they come from opposite
// sides and neither turns left (or both turn left)
function conflicts(a1, t1, a2, t2) {
  if (a1 === a2) return false;
  if ((a1 + 2) % 4 === a2 && ((t1 !== 'L' && t2 !== 'L') || (t1 === 'L' && t2 === 'L'))) return false;
  return true;
}
const pTurn = () => (P.signal < 0 ? 'L' : P.signal > 0 ? 'R' : 'S');
function boxBusy(n, X) {
  if (AI.some(c => c !== X.who && c.node === n && c.state === 'crossing' && conflicts(c.a, c.turn, X.a, X.turn))) return 'car';
  // you rolling forward from the line = you've taken your turn (other drivers wait)
  if (X.who !== P && P.node === n && P.stoppedAtLine && !P.inNode && P.v > 0.3) return 'car';
  if (X.who !== P && P.inNode === n && conflicts(P.a, P.signalAtLine < 0 ? 'L' : P.signalAtLine > 0 ? 'R' : 'S', X.a, X.turn)) return 'car';
  return '';
}
function pedBlocks(n, sides) {
  return PEDS.some(p => p.node === n && sides.includes(p.side) && pedInRoad(p));
}
// why X may not go yet ('' = may go)
function blockReason(X, n) {
  if (boxBusy(n, X)) return 'box';
  const e = exitDir(DIRS[X.a], X.turn), exitSide = dirIndex([-e[0], -e[1]]);
  if (pedBlocks(n, X.who === P ? [X.a] : [X.a, exitSide])) return 'ped';
  const W = waitingAt(n).filter(Y => Y.who !== X.who);
  if (W.some(Y => precedes(Y, X))) {
    const all = W.concat([X]);
    const first = all.reduce((m, Y) => (Y.arr < m.arr ? Y : m), all[0]);
    if (first.who === X.who && W.every(Y => !precedes(Y, X) || Y.arr >= X.arr)) return '';
    return 'turn';
  }
  return '';
}

// ---------- scenarios: what's waiting at the next stop ----------
function prepareNode(n) {
  // clear far-away leftovers
  AI = AI.filter(c => { const keep = Math.hypot(c.x - P.x, c.z - P.z) < 170; if (!keep) removeCar(c); return keep; });
  const dist = Math.max(10, P.s - LINE - CAR_HALF);
  const eta = dist / Math.max(P.v, 8) + 2.5;
  const others = [0, 1, 2, 3].filter(a => a !== P.a);
  const validTurns = (a) => ['S', 'L', 'R'].filter(t => exitNode(n, exitDir(DIRS[a], t)) || Math.random() < 0.3);
  const fromSide = (a, off) => {
    const cruise = rnd(9, 11.5);
    const s0 = Math.min(B - 16, Math.max(28, LINE + CAR_HALF + cruise * (eta + off) - cruise * cruise / 5));
    const s1 = exitNode(n, [-DIRS[a][0], -DIRS[a][1]]) ? s0 : Math.min(s0, 60);   // the cul-de-sac side is short
    const turns = validTurns(a);
    spawnCar(n, a, pick(turns.length ? turns : ['S']), s1, cruise);
  };
  const roll = Math.random();
  if (roll < 0.25) { /* alone */ }
  else if (roll < 0.62) fromSide(pick(others), rnd(-3.5, 1.5));
  else { const k = 2 + Math.floor(Math.random() * 2); for (let q = 0; q < k; q++) fromSide(pick(others), rnd(-6, 4)); }
  // one or two cars ahead of you in your lane
  if (Math.random() < 0.3 && P.s > 60) {
    const k = Math.random() < 0.6 ? 1 : 2;
    for (let q = 0; q < k; q++) {
      const s0 = P.s - 26 - q * 9;
      if (s0 > LINE + 6) { const c = spawnCar(n, P.a, pick(validTurns(P.a)), s0, 7.5); c.v = Math.min(c.v, 7); }
    }
  }
  // a car behind you (you'll see it in the mirror)
  if (Math.random() < 0.35 && P.s + 30 < B - 12) {
    const c = spawnCar(n, P.a, pick(validTurns(P.a)), P.s + 30, 11);
    c.v = P.v;
  }
  // people walking
  if (Math.random() < 0.45) {
    const k = Math.random() < 0.7 ? 1 : 2;
    for (let q = 0; q < k; q++) spawnPed(n, Math.floor(Math.random() * 4), Math.max(0, eta + rnd(-6, 2)));
  }
}

// ---------- GPS ----------
function chooseGps(n, a) {
  const d = DIRS[a];
  const ok = ['S', 'L', 'R'].filter(t => exitNode(n, exitDir(d, t)));
  return pick(ok);
}

// ---------- rule breaks ----------
function fail(title, why) {
  if (P.failed || P.done) return;
  P.failed = true;
  $('failTitle').textContent = title;
  $('failWhy').textContent = why;
  $('fail').hidden = false;
  alarm();
}
const $ = (id) => document.getElementById(id);

// ---------- sound ----------
let actx = null;
function ac() { if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { actx = null; } } return actx; }
function beep(f, t0, dur, vol = 0.12, type = 'square') {
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = f; g.gain.value = vol;
  o.connect(g); g.connect(a.destination);
  o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur);
}
function alarm() { for (let k = 0; k < 6; k++) { beep(880, k * 0.3, 0.14); beep(660, k * 0.3 + 0.15, 0.14); } }
function tick() { beep(1800, 0, 0.02, 0.05, 'square'); }

// ---------- the drive ----------
let night = false, rain = false;
function setNight(on) { night = on; applySky(); }
function applySky() {
  const sky = night ? (rain ? 0x080a10 : 0x0b1020) : (rain ? 0x7d8590 : 0x9fc7ea);
  scene.background = new THREE.Color(sky);
  scene.fog = new THREE.Fog(sky, night ? 25 : rain ? 35 : 60, night ? 110 : rain ? 130 : 180);
  hemi.intensity = night ? 0.18 : rain ? 0.9 : 1.4; sun.intensity = night ? 0.05 : rain ? 0.4 : 2.0;
  headlight.intensity = P.lights ? (night ? 60 : 8) : 0;
  $('nightBtn').textContent = night ? 'DAY' : 'NIGHT';
}

// ---------- P2: rain drops on the windshield and the wipers ----------
const rainCv = $('rainCv'), rg = rainCv.getContext('2d');
let drops = [], wipeT = 0, wipeAng = 0;
const WIPE = [null, { pause: 4, sweep: 1.3 }, { pause: 0.5, sweep: 1.2 }, { pause: 0, sweep: 0.75 }];
function stepRain(dt) {
  const W = rainCv.clientWidth, H = rainCv.clientHeight;
  if (rainCv.width !== W || rainCv.height !== H) { rainCv.width = W; rainCv.height = H; }
  if (rain && started && !P.failed && !P.done) {
    let n = (6 + Math.abs(P.v) * 1.5) * dt * 6;
    while (n > 0) { if (Math.random() < n) drops.push({ x: Math.random() * W, y: Math.random() * H * 0.78, r: rnd(2, 6) }); n -= 1; }
    if (drops.length > 600) drops.splice(0, drops.length - 600);
  } else if (!rain && drops.length) drops = drops.filter(() => Math.random() > dt * 2);   // dries off
  // wipers sweep up and back down from the bottom; two blades
  const prev = wipeAng;
  const w = WIPE[P.wiper];
  if (w || wipeAng > 0) {
    wipeT += dt;
    const sweep = w ? w.sweep : 1.0, cycle = sweep + (w ? w.pause : 99);
    const t = wipeT % cycle;
    wipeAng = t < sweep ? Math.sin(Math.PI * t / sweep) * 2.6 : 0;
    if (!w && t >= sweep) { wipeAng = 0; wipeT = 0; }
  }
  const lo = Math.min(prev, wipeAng), hi = Math.max(prev, wipeAng);
  const piv = [[W * 0.27, H * 0.86], [W * 0.68, H * 0.86]], L = H * 0.75;
  if (hi > 0.01) drops = drops.filter(d => !piv.some(([px, py]) => {
    const a = Math.atan2(py - d.y, d.x - px), rr = Math.hypot(d.x - px, d.y - py);
    return rr < L && a >= Math.PI - hi - 0.08 && a <= Math.PI - lo + 0.08 && a >= 0;
  }));
  rg.clearRect(0, 0, W, H);
  for (const d of drops) {
    rg.beginPath(); rg.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    rg.fillStyle = 'rgba(200,215,230,0.35)'; rg.fill();
    rg.beginPath(); rg.arc(d.x - d.r * 0.3, d.y - d.r * 0.3, d.r * 0.35, 0, Math.PI * 2);
    rg.fillStyle = 'rgba(255,255,255,0.5)'; rg.fill();
  }
  if (wipeAng > 0.01) for (const [px, py] of piv) {
    rg.strokeStyle = '#111'; rg.lineWidth = 6; rg.beginPath(); rg.moveTo(px, py);
    rg.lineTo(px + Math.cos(Math.PI - wipeAng) * L, py - Math.sin(Math.PI - wipeAng) * L); rg.stroke();
  }
  // no rain inside the car: keep the mirrors clear
  for (const el of [mirrorBoxes.rear, mirrorBoxes.left, mirrorBoxes.right]) {
    if (el.hidden) continue;
    const r = el.getBoundingClientRect(), v = rainCv.getBoundingClientRect();
    rg.clearRect(r.left - v.left - 4, r.top - v.top - 4, r.width + 8, r.height + 8);
  }
}
function reset() {
  AI.forEach(removeCar); AI = [];
  PEDS.forEach(p => scene.remove(p.mesh)); PEDS = [];
  WALK.forEach(w => scene.remove(w.mesh)); WALK = [];
  resetPlayer();
  fillLot();
  if (P.lot) {          // P5: traffic already on the street, maybe someone walking across the lot
    lotCar(true, rnd(30, 45)); lotCar(false, rnd(50, 80)); lotSpawnT = rnd(2, 5);
    if (Math.random() < 0.75) spawnWalker(MY_STALL + 22, ROW_S - 7, -1, 0, 45, rnd(3, 10));
  }
  $('goalText').innerHTML = P.lot ? GOAL_LOT : GOAL_STOPS;
  drops = [];
  placeSchool();
  $('fail').hidden = true; $('done').hidden = true; $('goal').hidden = false;
  msg('');
}
let msgT = 0;
const GOAL_LOT = 'Back out of your parking spot, leave the lot and merge into traffic, then follow the GPS through 8 four-way stops.<small>Before you back up: tap the rear-view mirror (M) and do a shoulder check (&darr;). Keep looking back while you reverse. Stop before the sidewalk, look both ways, signal, and wait for a gap.</small>';
const GOAL_STOPS = 'Follow the GPS through 8 four-way stops without breaking a rule of the road.';
function msg(t, secs = 3) { $('msg').textContent = t; $('msg').hidden = !t; msgT = secs; }

// work out which stop is ahead of the player
function findNext() {
  const f = [Math.sin(P.h), Math.cos(P.h)];
  let a = -1;
  for (let k = 0; k < 4; k++) if (dot(f, DIRS[k]) > 0.8) a = k;
  if (a < 0) return null;
  const d = DIRS[a];
  let best = null;
  for (const n of NODES) {
    const w = [n.x - P.x, n.z - P.z], s = dot(w, d), lat = Math.abs(w[0] * d[1] - w[1] * d[0]);
    if (lat < 6 && s > LINE - 3 && s < B + 20 && (!best || s < best.s)) best = { n, s, a };
  }
  return best;
}

function stepPlayer(dt) {
  // controls
  const steerKey = (P.keyR ? 1 : 0) - (P.keyL ? 1 : 0);
  if (steerKey) P.wheel = Math.max(-450, Math.min(450, P.wheel + steerKey * 320 * dt));
  else if (!P.dragging) {   // the wheel comes back to centre by itself when moving
    const back = (40 + Math.abs(P.v) * 22) * dt;
    P.wheel = Math.abs(P.wheel) <= back ? 0 : P.wheel - Math.sign(P.wheel) * back;
  }
  const gas = Math.max(P.gas, keyGas ? 0.7 : 0), brake = P.brake || keyBrake;
  const clutch = P.clutch || keyClutch, g = P.gear, man = P.trans === 'manual';
  // P2: gears. dir = which way the engine pushes; max = top speed in that gear (m/s)
  let drive = 0, creep = 0, dir = g === 'R' ? -1 : 1, max = 1;
  if (man) {
    if (P.stalled && clutch) { P.stalled = false; msg('Engine started', 1.5); }
    if (!clutch && !P.stalled && g !== 'N') {
      max = { R: 4, 1: 7, 2: 12.5, 3: 18, 4: 24 }[g];
      const power = { R: 2.6, 1: 3.4, 2: 2.6, 3: 1.9, 4: 1.4 }[g];
      drive = gas * power * Math.max(0, 1 - (dir * P.v) / max);
      if (g === '1' || g === 'R') creep = 1.7;          // first and reverse idle along at about 6 km/h
      const minV = g === '2' ? 2.5 : g === '3' ? 5 : g === '4' ? 8 : 0;  // too slow for this gear: the engine stalls
      if ((minV && dir * P.v < minV && gas < 0.25) || (!minV && brake && Math.abs(P.v) < 0.5)) stall();
      if (dir * P.v > max + 0.5) drive -= 2;            // engine braking
    }
  } else if (g !== 'P' && g !== 'N') {
    max = { R: 4, D: 22, 3: 18, 2: 12.5, 1: 7 }[g];
    drive = gas * 3.2 * Math.max(0, 1 - (dir * P.v) / max);
    creep = g === 'R' ? 1.0 : 1.4;                       // an automatic creeps unless you hold the brake
    if (dir * P.v > max + 0.5) drive -= 1.5;
  }
  let acc = dir * drive - Math.sign(P.v) * (0.15 + 0.002 * P.v * P.v);
  if (creep && !P.stalled && !brake && gas === 0 && dir * P.v < creep) acc += dir * 0.9;
  // P5: speed hold: let go of the gas above about 15 km/h and the car holds that speed until you brake (or press gas again)
  const gasOn = gas > 0.02, fwdGear = !man ? ['D', '3', '2', '1'].includes(g) : !['N', 'R'].includes(g) && !clutch;
  if (!holdOn || brake || P.stalled || !fwdGear) { P.hold = 0; P.wasGas = gasOn; }
  else if (gasOn) { P.hold = 0; P.wasGas = true; }
  else if (P.wasGas) { P.wasGas = false; if (P.v > 4) P.hold = P.v; }
  if (P.hold && !gasOn) acc = Math.max(-1.5, Math.min(2, (P.hold - P.v) * 1.5));
  if (brake) acc = -Math.sign(P.v) * 7.5;
  if (!man && g === 'P') acc = -Math.sign(P.v) * 8;     // park holds the car
  const nv = P.v + acc * dt;
  P.v = (P.v !== 0 && Math.sign(nv) !== Math.sign(P.v) && !(drive > 0 && Math.sign(nv) === dir)) ? 0 : nv;
  if (Math.abs(P.v) < 0.02 && (brake || (!creep && !drive) || P.stalled)) P.v = 0;
  const delta = (P.wheel / 15) * Math.PI / 180;       // road wheels
  P.h -= (P.v / 2.7) * Math.tan(delta) * dt;
  P.x += Math.sin(P.h) * P.v * dt;
  P.z += Math.cos(P.h) * P.v * dt;
  // looking: smooth turn of the head (±1 = look left/right, ±2 = shoulder check)
  const want = (Math.abs(P.look) === 2 ? (P.gear === 'R' ? 155 : 135) : 75) * Math.sign(P.look) * Math.PI / 180;
  P.yaw += (want - P.yaw) * Math.min(1, dt * 6);
}

function stall() {
  P.stalled = true; P.v = Math.abs(P.v) < 1 ? 0 : P.v;
  msg('STALLED', 2.5); beep(90, 0, 0.35, 0.15, 'sawtooth');
}
const AUTO_GEARS = ['P', 'R', 'N', 'D', '3', '2', '1'], MAN_GEARS = ['R', 'N', '1', '2', '3', '4'];
function shift(g) {
  const list = P.trans === 'manual' ? MAN_GEARS : AUTO_GEARS;
  if (!list.includes(g) || g === P.gear) return;
  const wrongWay = (g === 'R' && P.v > 0.5) || (g !== 'R' && g !== 'N' && g !== 'P' && P.v < -0.5) || (g === 'P' && Math.abs(P.v) > 0.5);
  if (P.trans === 'manual') {
    if (!(P.clutch || keyClutch) || wrongWay) { beep(140, 0, 0.3, 0.12, 'sawtooth'); msg('GRIND!', 1.5); return; }
  } else if (wrongWay) { msg('Stop before shifting into ' + g, 2); return; }
  else if (P.gear === 'P' && !(P.brake || keyBrake)) { msg('Hold the brake to shift out of Park', 2.5); return; }   // P4
  P.gear = g;
}
function shiftStep(k) {
  const list = P.trans === 'manual' ? MAN_GEARS : AUTO_GEARS;
  const i = list.indexOf(P.gear);
  shift(list[Math.max(0, Math.min(list.length - 1, i + k))]);
}

function checkRules(dt) {
  if (P.failed || P.done) return;
  const f = [Math.sin(P.h), Math.cos(P.h)], r = [-f[1], f[0]];
  // curb
  for (const [lx, lz] of [[CAR_HW, CAR_HALF_P], [-CAR_HW, CAR_HALF_P], [CAR_HW, -CAR_HALF_P], [-CAR_HW, -CAR_HALF_P]]) {
    const x = P.x + f[0] * lz - r[0] * lx, z = P.z + f[1] * lz - r[1] * lx;
    if (!onRoad(x, z)) return fail('HIT THE CURB', 'Your car left the road. Steer to stay in your lane.');
  }
  // wrong side, between intersections
  const nearNode = NODES.some(n => Math.abs(P.x - n.x) < 13 && Math.abs(P.z - n.z) < 13);
  const nearEnd = Math.abs(P.x) > EXT - 16 || Math.abs(P.z) > EXT - 16;
  if (!nearNode && !nearEnd && P.v > 1 && !P.lot && now - P.mergeAt > 4) {
    for (const c of LINES) {
      if (Math.abs(P.z - c) < 5 && Math.abs(f[0]) > 0.7 && (P.z - c) * Math.sign(f[0]) < -0.6)
        return fail('WRONG SIDE OF THE ROAD', 'In Canada you drive on the right side of the street.');
      if (Math.abs(P.x - c) < 5 && Math.abs(f[1]) > 0.7 && (P.x - c) * -Math.sign(f[1]) < -0.6)
        return fail('WRONG SIDE OF THE ROAD', 'In Canada you drive on the right side of the street.');
    }
  }
  // speed
  const limit = P.lot ? LOT_LIMIT : inSchool(P.x, P.z) ? SCHOOL_LIMIT : LIMIT;
  if (Math.abs(P.v) * 3.6 > limit + 3) { P.overSpeedT += dt; if (P.overSpeedT > 1.5) return fail('SPEEDING', 'The limit here is ' + limit + ' km/h' + (limit === SCHOOL_LIMIT ? ' (school zone).' : P.lot ? ' (parking lot).' : '.')); }
  else P.overSpeedT = 0;
  // P2: driving in the rain with the windshield covered
  if (rain && drops.length > 260 && Math.abs(P.v) > 2) { P.blindT += dt; if (P.blindT > 5) return fail("COULDN'T SEE THE ROAD", 'Rain covered your windshield. Turn on your wipers when it rains.'); }
  else P.blindT = 0;
  // P3: headlights must be on at night
  if (night && !P.lights && Math.abs(P.v) > 1) { P.darkT += dt; if (P.darkT > 4) return fail('NO HEADLIGHTS', 'At night, turn your headlights on before you drive.'); }
  else P.darkT = 0;
  // crashes
  const myC = [[P.x + f[0] * 1.1, P.z + f[1] * 1.1], [P.x - f[0] * 1.1, P.z - f[1] * 1.1]];
  for (const c of AI.concat(PARKED)) {
    const cf = [Math.sin(c.h), Math.cos(c.h)];
    for (const [ax, az] of myC) for (const s of [1.1, -1.1])
      if (Math.hypot(ax - (c.x + cf[0] * s), az - (c.z + cf[1] * s)) < 1.95) return fail('CRASH', 'You hit another car.');
  }
  for (const w of WALK) for (const [ax, az] of myC) if (w.t >= 0 && Math.abs(P.v) > 0.3 && Math.hypot(ax - w.x, az - w.z) < 1.3) return fail('YOU HIT A PERSON', 'Watch for people walking, and look where the car is going, forward or backward.');
  for (const p of PEDS) {
    for (const [ax, az] of myC) if (Math.abs(P.v) > 0.3 && Math.hypot(ax - p.x, az - p.z) < 1.3) return fail('YOU HIT A PERSON', 'People walking in a crosswalk always go first.');
    // driving at someone in a crosswalk
    if (pedInRoad(p) && P.v > 0.8 && Math.abs(P.x - p.node.x) < 14 && Math.abs(P.z - p.node.z) < 14) {
      const w = [p.x - P.x, p.z - P.z], ahead = dot(w, f), lat = Math.abs(dot(w, r));
      if (ahead > 0 && ahead < 6.5 && lat < 2.2) return fail("DIDN'T YIELD TO A PERSON WALKING", 'Wait until people are out of your way before you go.');
    }
  }
}

function stepIntersections(dt) {
  if (P.failed || P.done) return;
  // leaving an intersection
  if (P.inNode) {
    const n = P.inNode;
    if (Math.hypot(P.x - n.x, P.z - n.z) > 15) {
      const dh = wrapA(P.h - P.entryH);
      const turn = dh > Math.PI / 4 ? 'L' : dh < -Math.PI / 4 ? 'R' : 'S';
      const want = turn === 'L' ? -1 : turn === 'R' ? 1 : 0;
      if (P.signalAtLine !== want) {
        if (turn === 'S') return fail('SIGNAL ON BUT WENT STRAIGHT', 'Your signal told the other drivers you were turning. Only signal for a turn.');
        return fail('NO ' + (turn === 'L' ? 'LEFT' : 'RIGHT') + ' SIGNAL', 'Signal before you turn, while you wait at the stop line.');
      }
      if (turn !== 'S') P.signal = 0;             // the signal cancels itself after the turn
      P.stops++;
      if (P.gps && turn !== P.gps) msg('Recalculating...');
      P.inNode = null; P.node = null; P.gps = null;
      if (P.stops >= STOPS_TO_FINISH) return finish();
    }
    return;
  }
  const nx = findNext();
  if (!nx) { P.node = null; return; }
  if (nx.n !== P.node) {      // a new stop ahead
    Object.assign(P, { node: nx.n, a: nx.a, s: nx.s, stoppedAtLine: false, stoppedOverLine: false, arr: null, arrEff: null, lookedL: false, lookedR: false, okT: 0 });
    P.gps = chooseGps(nx.n, nx.a);
    prepareNode(nx.n);
  }
  const prevFront = P.s - CAR_HALF_P;
  P.s = nx.s;
  const front = P.s - CAR_HALF_P;
  // stopping at the line
  if (Math.abs(P.v) < 0.15 && front <= LINE + 3.5 && front >= LINE - 0.6) {
    if (!P.stoppedAtLine) { P.stoppedAtLine = true; P.arr = now; P.arrEff = now; }
  }
  if (Math.abs(P.v) < 0.15 && front < LINE - 0.6 && front > LINE - 1.5 && !P.stoppedAtLine)
    return fail('STOPPED PAST THE STOP LINE', 'Stop with the front of your car behind the white line.');
  // looking both ways while stopped
  if (Math.abs(P.v) < 0.5 && front < LINE + 8) {
    if (P.yaw > 0.8) P.lookedL = true;
    if (P.yaw < -0.8) P.lookedR = true;
  }
  // took too long: the other drivers go first
  if (P.stoppedAtLine) {
    const me = { who: P, a: P.a, turn: P.signal < 0 ? 'L' : P.signal > 0 ? 'R' : 'S', arr: P.arrEff };
    if (!blockReason(me, P.node) && Math.abs(P.v) < 0.1) { P.okT += dt; if (P.okT > 6) { P.arrEff = now; P.okT = 0; } }
    if (Math.abs(P.v) >= 0.1) P.okT = 0;
  }
  // crossing the line into the intersection
  if (prevFront >= LINE - 1.5 && front < LINE - 1.5) {     // front of the car reaches the crosswalk
    if (!P.stoppedAtLine) return fail('RAN THE STOP SIGN', 'Come to a full stop (0 km/h) at the stop line every time.');
    if (!(P.lookedL && P.lookedR)) return fail("DIDN'T LOOK BOTH WAYS", 'While you are stopped, look left and look right before you go.');
    const me = { who: P, a: P.a, turn: P.signal < 0 ? 'L' : P.signal > 0 ? 'R' : 'S', arr: P.arrEff };
    const why = blockReason(me, P.node);
    if (why === 'box') return fail('THE INTERSECTION WAS NOT CLEAR', 'Wait until the other car is all the way through.');
    if (why === 'ped') return fail("DIDN'T YIELD TO A PERSON WALKING", 'People in the crosswalk go first.');
    if (why === 'turn') return fail('NOT YOUR TURN', 'The first car to stop goes first. If two stop at the same time, the car on the right goes first. A left turn waits for oncoming cars.');
    P.inNode = P.node; P.entryH = P.h; P.signalAtLine = P.signal;
  }
}

function stepAI(dt) {
  for (const c of AI) {
    const toStop = c.path.uStop - c.u;
    let vt = c.state === 'crossing' ? (c.turn === 'S' ? c.cruise : 5.5) : c.state === 'exit' ? c.cruise : c.cruise;
    if (inSchool(c.x, c.z)) vt = Math.min(vt, 8);
    if (c.state === 'approach' || c.state === 'waiting') vt = Math.min(vt, Math.sqrt(2 * 2.6 * Math.max(0, toStop)));
    // keep a gap behind anything ahead (other cars or you)
    const f = [Math.sin(c.h), Math.cos(c.h)];
    const others = AI.filter(o => o !== c).map(o => [o.x, o.z]).concat([[P.x, P.z]]);
    for (const [ox, oz] of others) {
      const w = [ox - c.x, oz - c.z], along = dot(w, f), lat = Math.abs(w[0] * f[1] - w[1] * f[0]);
      if (along > 0 && along < 26 && lat < 1.7) vt = Math.min(vt, Math.sqrt(2 * 3 * Math.max(0, along - 4.4 - 2.4)));
    }
    for (const p of PEDS) {
      if (!pedInRoad(p)) continue;
      const w = [p.x - c.x, p.z - c.z], along = dot(w, f), lat = Math.abs(w[0] * f[1] - w[1] * f[0]);
      if (along > 0 && along < 10 && lat < 2) vt = 0;
    }
    const before = c.v;
    c.v += Math.max(-6 * dt, Math.min(2.2 * dt, vt - c.v));
    c.v = Math.max(0, c.v);
    c.braking = c.v < before - 0.01 || c.v < 0.05;
    c.u += c.v * dt;
    if (c.state === 'approach' && toStop < 0.35 && c.v < 0.1) { c.state = 'waiting'; c.arr = now; c.waitT = 0; }
    if (c.state === 'waiting') {
      c.waitT += dt;
      if (c.waitT > 1.3 && !blockReason({ who: c, a: c.a, turn: c.turn, arr: c.arr }, c.node)) c.state = 'crossing';
    }
    if (c.state === 'crossing' && c.u > c.path.uOut) c.state = 'exit';
    Object.assign(c, pathPos(c));
    c.mesh.position.set(c.x, 0, c.z);
    c.mesh.rotation.y = c.h;
    const blink = Math.floor(now * 2.5) % 2 === 0 && c.state !== 'exit';
    c.mesh.userData.sigL.forEach(o => { o.material = blink && c.turn === 'L' ? MAT.amberOn : MAT.amberOff; });
    c.mesh.userData.sigR.forEach(o => { o.material = blink && c.turn === 'R' ? MAT.amberOn : MAT.amberOff; });
    c.mesh.userData.tails.forEach(o => { o.material = c.braking || night ? MAT.tailOn : MAT.tail; });
  }
  // P5: traffic passing the parking lot keeps driving on to the next stop instead of vanishing
  for (const c of AI) {
    if (!c.chain || c.u < c.path.len - 0.5) continue;
    const e = exitDir(DIRS[c.a], c.turn), m = exitNode(c.node, e);
    if (!m || Math.hypot(c.x - P.x, c.z - P.z) > 120) continue;
    const a = dirIndex(e), ok = ['S', 'L', 'R'].filter(t => exitNode(m, exitDir(e, t)));
    Object.assign(c, { node: m, a, turn: pick(ok.length ? ok : ['S']), u: 0, state: 'approach', arr: null, waitT: 0 });
    c.path = buildPath(m, a, c.turn, 30);
    c.chain = P.lot;
  }
  AI = AI.filter(c => {
    const gone = c.u >= c.path.len - 0.5 || (c.state === 'exit' && Math.hypot(c.x - P.x, c.z - P.z) > 150);
    if (gone) removeCar(c);
    return !gone;
  });
}
function stepPeds(dt) {
  for (const p of PEDS) {
    p.t += dt;
    if (p.t >= 0) {
      const nx = p.mid[0] + p.r[0] * (p.off + p.dir * 1.2), nz = p.mid[1] + p.r[1] * (p.off + p.dir * 1.2);
      // waits at the curb if a car is in the crosswalk; once in the road, keeps walking
      // also won't step off the curb in front of a car that is already moving toward the crosswalk
      const inWay = Math.abs(p.off) > 5.4 && AI.concat([P]).some(c => {
        const dd = Math.hypot(c.x - nx, c.z - nz);
        if (dd < 3) return true;
        const toward = (nx - c.x) * Math.sin(c.h) + (nz - c.z) * Math.cos(c.h);
        const inBox = Math.hypot(c.x - p.node.x, c.z - p.node.z) < 16;   // or a car turning through the intersection
        return Math.abs(c.v) > 0.2 && ((dd < 20 && toward > 0) || inBox);
      });
      if (!inWay) p.off += p.dir * p.speed * dt;
    }
    placePed(p);
    p.mesh.children.forEach((o, k) => { if (k < 2 && p.t >= 0) o.rotation.x = 0.15 * Math.sin(p.t * 7 + k * Math.PI); });
  }
  PEDS = PEDS.filter(p => {
    const gone = Math.abs(p.off) > 8.5 && Math.sign(p.off) === p.dir;
    if (gone) scene.remove(p.mesh);
    return !gone;
  });
}

// ---------- P5: the parking lot: backing out, the exit, merging ----------
let lotSpawnT = 0;
function lotCar(east, s0) {
  const c = east ? spawnCar(nodeAt(-1, 1), 3, 'S', s0) : spawnCar(nodeAt(0, 1), 1, 'S', s0);
  c.chain = true;
  return c;
}
function stepLotTraffic(dt) {
  if (!P.lot) return;
  if ((lotSpawnT -= dt) > 0) return;
  lotSpawnT = rnd(3, 7);
  if (AI.filter(c => Math.abs(c.z - B) < 4).length > 7) return;
  lotCar(Math.random() < 0.6, rnd(30, 60));
}
// is a car on the street too close to pull out in front of? (side: 1 = cars coming from the west in the near lane, -1 = from the east in the far lane)
function gapTooSmall(side) {
  for (const c of AI) {
    const inLane = side > 0 ? Math.abs(c.z - (B + LANE)) < 1.6 && Math.sin(c.h) > 0.7 : Math.abs(c.z - (B - LANE)) < 1.6 && Math.sin(c.h) < -0.7;
    if (!inLane) continue;
    const d = side > 0 ? P.x - c.x : c.x - P.x;           // how far away it is, coming toward you
    if (d < -3 || d > 45) continue;
    if (d < 9 || (c.v > 1.5 && d / c.v < 3.2)) return true;
  }
  return false;
}
function stepLot(dt) {
  if (!P.lot || P.failed || P.done) return;
  const f = [Math.sin(P.h), Math.cos(P.h)];
  const frontZ = P.z + f[1] * CAR_HALF_P;
  const still = Math.abs(P.v) < 0.3;
  if (still && Math.abs(P.yaw) > 1.9) P.chkShoulder = true;
  // backing out of the stall
  if (P.v < -0.2 && !P.revStarted) {
    P.revStarted = true;
    if (!P.chkRear) return fail('CHECK YOUR MIRROR FIRST', 'Before you back up, check the rear-view mirror (tap it, or press M).');
    if (!P.chkShoulder) return fail('SHOULDER CHECK FIRST', 'Before you back up, turn and look back over your shoulder (press \u2193, or tap LOOK LEFT or LOOK RIGHT twice).');
  }
  if (P.v < -10 / 3.6) return fail('BACKING UP TOO FAST', 'Back up slowly, about walking speed, so you can stop for anything behind you.');
  if (P.v < -0.5 && Math.abs(P.yaw) < 1.8) { P.revBlind += dt; if (P.revBlind > 2.5) return fail('LOOK BACK WHILE YOU BACK UP', 'Keep looking back over your shoulder the whole time the car is moving backward.'); }
  else P.revBlind = 0;
  if (!P.backedOut && P.z + CAR_HALF_P < ROW_S - 2.75) {
    P.backedOut = true;
    if (Math.random() < 0.6) { const from = Math.random() < 0.5 ? 1 : -1; spawnWalker(LOT.exitX + from * 30, B + 7.5, -from, 0, 60, rnd(4, 14)); }   // someone on the sidewalk
  }
  // the exit
  const atExit = Math.abs(P.x - LOT.exitX) < LOT.exitHalf && f[1] < -0.6;
  if (atExit && Math.abs(P.v) < 0.15 && frontZ <= LOT.stopZ + 3.5 && frontZ >= LOT.stopZ - 0.7) P.exStop = true;
  if (atExit && P.exStop && Math.abs(P.v) < 0.5) { if (P.yaw > 0.8) P.exL = true; if (P.yaw < -0.8) P.exR = true; }
  if (atExit && !P.onWalk && frontZ < LOT.stopZ - 0.7) {
    P.onWalk = true;
    if (!P.exStop) return fail("DIDN'T STOP BEFORE THE SIDEWALK", 'Leaving a parking lot or driveway, stop before the sidewalk every time.');
  }
  if (frontZ < B + 9 && frontZ > B + 5 && P.v > 0.3 && WALK.some(w => w.t >= 0 && Math.abs(w.z - (B + 7.5)) < 1.2 && Math.abs(w.x - P.x) < 4.5))
    return fail("DIDN'T YIELD TO A PERSON WALKING", 'People on the sidewalk go first. Wait until they are past the driveway.');
  if (!P.entered && frontZ < B + 5.0 && Math.abs(P.x - LOT.exitX) < LOT.exitHalf + 2) {
    P.entered = true; P.exitSig = P.signal;
    if (!(P.exL && P.exR)) return fail("DIDN'T LOOK BOTH WAYS", 'Stopped at the sidewalk, look left and look right before you pull out.');
    if (!P.signal) return fail('NO SIGNAL', 'Signal which way you will turn before you pull out of the lot.');
    if (gapTooSmall(1) || (P.signal < 0 && gapTooSmall(-1))) return fail('PULLED OUT IN FRONT OF A CAR', 'Wait for a big enough gap. A car on the street should not have to slow down for you.');
  }
  if (P.entered && Math.abs(f[0]) > 0.95) {
    const went = f[0] > 0 ? 1 : -1;
    if (P.exitSig !== went) return fail('WRONG SIGNAL', 'Your signal showed the other drivers the wrong way. Signal the way you are turning.');
    P.lot = false; P.mergeAt = now; P.signal = 0;
    AI.forEach(c => { c.chain = false; });
    msg('Nice merge! Now follow the GPS.', 3);
  }
}

function finish() {
  P.done = true;
  const t = Math.round(P.t);
  $('doneText').textContent = (SCENARIO === 'lot' ? 'Out of the parking lot and ' : '') + STOPS_TO_FINISH + ' four-way stops, no rules broken. Time ' + Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0') + '.';
  $('done').hidden = false;
  beep(660, 0, 0.15, 0.1, 'sine'); beep(880, 0.16, 0.25, 0.1, 'sine');
}

// ---------- HUD ----------
const wheelEl = $('wheel');
const ARROW = { S: '↑', L: '↰', R: '↱' };
const WORD = { S: 'Go straight', L: 'Turn left', R: 'Turn right' };
function hud() {
  wheelEl.style.transform = 'rotate(' + P.wheel + 'deg)';
  $('speed').textContent = Math.round(Math.abs(P.v) * 3.6);
  $('gearShow').textContent = P.stalled ? 'STALL' : P.gear;
  $('holdShow').hidden = !P.hold; $('holdShow').textContent = 'HOLD ' + Math.round(P.hold * 3.6);
  document.querySelectorAll('#shifter [data-g]').forEach(b => { b.hidden = !(P.trans === 'manual' ? MAN_GEARS : AUTO_GEARS).includes(b.dataset.g); b.classList.toggle('on', b.dataset.g === P.gear); b.style.order = (P.trans === 'manual' ? MAN_GEARS : AUTO_GEARS).indexOf(b.dataset.g); });
  $('clutchBtn').hidden = P.trans !== 'manual';
  $('clutchBtn').classList.toggle('on', P.clutch || keyClutch);
  $('transBtn').textContent = P.trans === 'manual' ? 'MANUAL' : 'AUTOMATIC';
  $('rainBtn').classList.toggle('on', rain);
  $('wiperStalk').dataset.m = ['OFF', 'INT', 'LO', 'HI'][P.wiper];
  $('wiperLbl').textContent = ['OFF', 'INT', 'LO', 'HI'][P.wiper];
  $('sigStalk').dataset.s = P.signal;
  $('dashL').classList.toggle('lit', P.signal < 0 && Math.floor(now * 2.5) % 2 === 0);
  $('dashR').classList.toggle('lit', P.signal > 0 && Math.floor(now * 2.5) % 2 === 0);
  $('lookC').classList.toggle('on', P.look === 0);
  const limit = P.lot ? LOT_LIMIT : inSchool(P.x, P.z) ? SCHOOL_LIMIT : LIMIT;
  $('limit').textContent = limit;
  $('limitBox').classList.toggle('school', limit === SCHOOL_LIMIT);
  if (P.lot) {          // P5: parking lot directions
    const t = !P.backedOut ? ['\u2193', 'Back out of your spot'] : !P.exStop ? ['\u2191', 'Drive to the exit. Stop before the sidewalk'] : ['\u21b1', 'Turn right onto the street'];
    $('gpsArrow').textContent = t[0]; $('gpsText').textContent = t[1]; $('gpsDist').textContent = ''; $('gpsBar').style.width = '0%';
  } else if (P.node && P.gps && !P.inNode) {
    const dist = Math.max(0, Math.round(P.s - LINE - CAR_HALF_P));
    $('gpsArrow').textContent = ARROW[P.gps];
    $('gpsText').textContent = WORD[P.gps] + ' at the stop';
    $('gpsDist').textContent = dist + ' m';
    $('gpsBar').style.width = Math.max(0, Math.min(100, 100 - dist)) + '%';
  } else if (P.inNode && P.gps) {
    $('gpsArrow').textContent = ARROW[P.gps]; $('gpsText').textContent = WORD[P.gps]; $('gpsDist').textContent = '';
  } else { $('gpsArrow').textContent = '↑'; $('gpsText').textContent = 'Follow the road'; $('gpsDist').textContent = ''; }
  if (!(P.node && P.gps && !P.inNode)) $('gpsBar').style.width = '0%';
  ['rear', 'left', 'right'].forEach(k => mirrorBoxes[k].classList.toggle('chk', now - (mirrorFlash[k] || -9) < 0.7));
  $('lightsBtn').classList.toggle('on', !!P.lights); $('dashLights').classList.toggle('lit', !!P.lights);
  $('gpsCount').textContent = P.lot ? 'Parking lot' : 'Stop ' + Math.min(P.stops + 1, STOPS_TO_FINISH) + ' of ' + STOPS_TO_FINISH;
  const blink = Math.floor(now * 2.5) % 2 === 0;
  $('lookL').classList.toggle('on', P.look > 0); $('lookR').classList.toggle('on', P.look < 0);
  void blink;
  $('brakeBtn').classList.toggle('on', P.brake || keyBrake);
  $('gasFill').style.height = Math.round(Math.max(P.gas, keyGas ? 0.7 : 0) * 100) + '%';
}

// ---------- every frame ----------
let last = performance.now(), lastBlink = 0;
const mirrorBoxes = { rear: $('mirrorRear'), left: $('mirrorLeft'), right: $('mirrorRight') };
const mirrorFlash = {};
function checkMirror(k) {          // P5: tap a mirror (or M / Z / X) to check it
  start(); mirrorFlash[k] = now;
  if (k === 'rear') P.chkRear = true; else if (k === 'left') P.chkL = true; else P.chkR = true;
  msg({ rear: 'Rear-view mirror checked', left: 'Left mirror checked', right: 'Right mirror checked' }[k], 1.2);
}
function resize() {
  const w = view.clientWidth, h = view.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
function rectOf(el) {
  const r = el.getBoundingClientRect(), v = view.getBoundingClientRect();
  return { x: r.left - v.left, y: v.bottom - r.bottom, w: r.width, h: r.height };
}
function renderMirror(cam, el) {
  if (el.hidden) return;
  const r = rectOf(el);
  if (r.w < 4) return;
  cam.aspect = r.w / r.h; flip(cam);
  renderer.setViewport(r.x, r.y, r.w, r.h);
  renderer.setScissor(r.x, r.y, r.w, r.h);
  renderer.render(scene, cam);
}
function frame(t) {
  const dt = Math.min(0.05, (t - last) / 1000);
  last = t;
  for (let k = 0; k < (window.ROAD_FAST || 1); k++) {     // ROAD_FAST: test speed-up only
    if (P.failed || P.done || !started) break;
    if (window.ROAD_BOT) window.ROAD_BOT(dt);
    now += dt; P.t += dt;
    stepPlayer(dt);
    stepAI(dt); stepPeds(dt); stepWalkers(dt); stepLotTraffic(dt);
    stepIntersections(dt); stepLot(dt);
    checkRules(dt);
  }
  if (P.signal && Math.floor(now * 2.5) !== lastBlink) { lastBlink = Math.floor(now * 2.5); if (lastBlink % 2 === 0) tick(); }
  if (msgT > 0 && (msgT -= dt) <= 0) msg('');
  // camera rig = the car
  rig.position.set(P.x, 0, P.z);
  rig.rotation.y = P.h;
  camera.rotation.set(-0.06, Math.PI + P.yaw, 0);
  myBody.position.set(P.x, 0, P.z); myBody.rotation.y = P.h;
  frontWheels.forEach(g => { g.rotation.y = -(P.wheel / 15) * Math.PI / 180; });   // tyres steer
  hud();
  // P5: both side mirrors show at the edges when you look ahead; turn your head and that mirror moves toward the middle
  const ahead = Math.abs(P.yaw) < 0.6;
  mirrorBoxes.left.hidden = !(ahead || (P.yaw >= 0.6 && P.yaw <= 1.8));
  mirrorBoxes.right.hidden = !(ahead || (P.yaw <= -0.6 && P.yaw >= -1.8));
  mirrorBoxes.left.classList.toggle('ahead', ahead); mirrorBoxes.right.classList.toggle('ahead', ahead);
  mirrorBoxes.rear.hidden = Math.abs(P.yaw) > 1.2;
  if (P.yaw >= 0.6 && P.yaw <= 1.8) P.chkL = true;
  if (P.yaw <= -0.6 && P.yaw >= -1.8) P.chkR = true;
  stepRain(dt);
  // main view
  const w = view.clientWidth, h = view.clientHeight;
  renderer.setScissorTest(false);
  renderer.setViewport(0, 0, w, h);
  cabin.visible = true; myBody.visible = false;
  renderer.render(scene, camera);
  // mirrors
  renderer.setScissorTest(true);
  cabin.visible = false;
  renderMirror(rearCam, mirrorBoxes.rear);
  renderMirror(leftCam, mirrorBoxes.left);
  renderMirror(rightCam, mirrorBoxes.right);
  renderer.setScissorTest(false);
  requestAnimationFrame(frame);
}

// ---------- input ----------
let keyGas = false, keyBrake = false, keyClutch = false, started = false, holdOn = true;
function start() { if (!started) { started = true; } $('goal').hidden = true; ac(); }
// P2: arrows drive the car; W A S D move your head
const KEY = { KeyW: 'gas', KeyS: 'brake', Space: 'brake', KeyA: 'left', KeyD: 'right' };   // P3: W A S D drive
const ACT_KEY = { ArrowUp: 'LOOKC', ArrowLeft: 'LOOKL', ArrowRight: 'LOOKR', ArrowDown: 'SHOULDER',   // P3: arrows = head
  KeyQ: 'SIGL', KeyE: 'SIGR', KeyF: 'WIPER', KeyH: 'LIGHTS', KeyM: 'MIR_rear', KeyZ: 'MIR_left', KeyX: 'MIR_right',
  KeyP: 'G_P', KeyR: 'G_R', KeyN: 'G_N', KeyG: 'G_D', Digit1: 'G_1', Digit2: 'G_2', Digit3: 'G_3', Digit4: 'G_4',
  Numpad1: 'G_1', Numpad2: 'G_2', Numpad3: 'G_3', Numpad4: 'G_4', PageUp: 'G_UP', PageDown: 'G_DOWN' };
window.addEventListener('keydown', e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  if (!$('scen').hidden) { if (e.code === 'Escape') $('scen').hidden = true; return; }
  const k = KEY[e.code];
  if (k) {
    e.preventDefault(); start();
    if (k === 'gas') keyGas = true; else if (k === 'brake') keyBrake = true; else if (k === 'left') P.keyL = true; else P.keyR = true;
    return;
  }
  if (e.code === 'KeyC') { keyClutch = true; start(); return; }   // P3: C = clutch
  if (e.repeat) return;
  const a = ACT_KEY[e.code];
  if (a) { e.preventDefault(); act(a); }
});
window.addEventListener('keyup', e => {
  const k = KEY[e.code];
  if (e.code === 'KeyC') keyClutch = false;
  if (k === 'gas') keyGas = false; else if (k === 'brake') keyBrake = false; else if (k === 'left') P.keyL = false; else if (k === 'right') P.keyR = false;
});
function act(a) {
  if (a === 'RESET') return reset();
  if (a === 'NIGHT') return setNight(!night);
  if (a === 'SCEN') { $('scen').hidden = false; return; }
  if (a === 'SCEN1') { $('scen').hidden = true; SCENARIO = 'lot'; return reset(); }
  if (a === 'SCEN2') { $('scen').hidden = true; SCENARIO = 'stops'; return reset(); }
  if (a.startsWith('MIR_')) return checkMirror(a.slice(4));
  if (a === 'HOLD') { holdOn = !holdOn; P.hold = 0; $('holdBtn').textContent = holdOn ? 'SPEED HOLD ON' : 'SPEED HOLD OFF'; return; }
  if (a === 'RAIN') { rain = !rain; applySky(); return; }
  if (a === 'HOOD') { const L = [0, 25, 50, 75, 90]; carCfg.hoodPct = L[(L.indexOf(carCfg.hoodPct) + 1) % L.length]; $('hoodSel').value = carCfg.hoodPct; buildCar(); return; }
  if (a === 'TRANS') {
    if (Math.abs(P.v) > 0.1) return msg('Stop the car first', 2);
    P.trans = P.trans === 'manual' ? 'auto' : 'manual'; P.gear = P.trans === 'manual' ? 'N' : 'P'; P.stalled = false; return;
  }
  start();
  if (a === 'SIGL') P.signal = P.signal < 0 ? 0 : -1;
  else if (a === 'SIGR') P.signal = P.signal > 0 ? 0 : 1;
  else if (a === 'LOOKL') P.look = P.look === 1 ? 2 : 1;          // tap again for a shoulder check
  else if (a === 'LOOKR') P.look = P.look === -1 ? -2 : -1;
  else if (a === 'LOOKC') P.look = 0;
  else if (a === 'SHOULDER') P.look = P.gear === 'R' ? (P.look > 0 ? 2 : -2) : (P.look < 0 ? -2 : 2);   // P5: backing up straight = look over your right shoulder (MPI handbook)
  else if (a === 'WIPER') P.wiper = (P.wiper + 1) % 4;
  else if (a === 'LIGHTS') { P.lights = !P.lights; applySky(); }
  else if (a === 'G_UP') shiftStep(-1);
  else if (a === 'G_DOWN') shiftStep(1);
  else if (a.startsWith('G_')) shift(a.slice(2));
}
document.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => { act(b.dataset.a); b.blur(); }));
$('scenClose').addEventListener('click', () => { $('scen').hidden = true; });
// P4: car size and seat height
$('carSize').addEventListener('change', e => { carCfg.size = e.target.value; buildCar(); e.target.blur(); });
$('seatSel').addEventListener('change', e => { carCfg.seat = e.target.value; buildCar(); e.target.blur(); });
$('hoodSel').addEventListener('change', e => { carCfg.hoodPct = +e.target.value; buildCar(); e.target.blur(); });
// P4: drag the rear-view mirror to aim it
{
  const el = $('mirrorRear'); let drag = null;
  el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); drag = [e.clientX, e.clientY, mirrorAim.yaw, mirrorAim.pitch]; });
  el.addEventListener('pointermove', e => {
    if (!drag) return;
    mirrorAim.yaw = Math.max(-0.35, Math.min(0.35, drag[2] - (e.clientX - drag[0]) * 0.004));
    mirrorAim.pitch = Math.max(-0.2, Math.min(0.2, drag[3] - (e.clientY - drag[1]) * 0.004));
    rearCam.rotation.set(mirrorAim.pitch, mirrorAim.yaw, 0);
  });
  el.addEventListener('pointerup', e => { if (drag && Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 6) checkMirror('rear'); drag = null; });
  el.addEventListener('pointercancel', () => { drag = null; });
  $('mirrorLeft').addEventListener('click', () => checkMirror('left'));
  $('mirrorRight').addEventListener('click', () => checkMirror('right'));
}
// P3: the GOAL message goes away on the first click, tap or key anywhere
window.addEventListener('pointerdown', () => { $('goal').hidden = true; }, true);
window.addEventListener('keydown', () => { $('goal').hidden = true; }, true);

// steering wheel: drag it round with a finger or the mouse
let grabA = 0, grabW = 0;
const wheelWrap = $('wheelWrap');
const angleAt = (e) => { const r = wheelWrap.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
let lastA = 0;
wheelWrap.addEventListener('pointerdown', e => { start(); wheelWrap.setPointerCapture(e.pointerId); P.dragging = true; lastA = angleAt(e); });
wheelWrap.addEventListener('pointermove', e => {
  if (!P.dragging) return;
  const a = angleAt(e);
  let d = a - lastA; if (d > 180) d -= 360; if (d < -180) d += 360;
  lastA = a;
  P.wheel = Math.max(-450, Math.min(450, P.wheel + d));
});
const letGo = () => { P.dragging = false; };
wheelWrap.addEventListener('pointerup', letGo); wheelWrap.addEventListener('pointercancel', letGo);

// accelerator: slide up; it springs back when you let go
const gasEl = $('gas');
const gasAt = (e) => { const r = gasEl.getBoundingClientRect(); return Math.max(0, Math.min(1, (r.bottom - e.clientY) / r.height)); };
let gasId = null;
gasEl.addEventListener('pointerdown', e => { start(); gasEl.setPointerCapture(e.pointerId); gasId = e.pointerId; P.gas = gasAt(e); });
gasEl.addEventListener('pointermove', e => { if (gasId === e.pointerId) P.gas = gasAt(e); });
const gasUp = (e) => { if (gasId === e.pointerId) { gasId = null; P.gas = 0; } };
gasEl.addEventListener('pointerup', gasUp); gasEl.addEventListener('pointercancel', gasUp);
// brake: hold
const brakeEl = $('brakeBtn');
brakeEl.addEventListener('pointerdown', e => { start(); brakeEl.setPointerCapture(e.pointerId); P.brake = true; });
const brakeUp = () => { P.brake = false; };
brakeEl.addEventListener('pointerup', brakeUp); brakeEl.addEventListener('pointercancel', brakeUp);
const clutchEl = $('clutchBtn');
clutchEl.addEventListener('pointerdown', e => { start(); clutchEl.setPointerCapture(e.pointerId); P.clutch = true; });
const clutchUp = () => { P.clutch = false; };
clutchEl.addEventListener('pointerup', clutchUp); clutchEl.addEventListener('pointercancel', clutchUp);
document.querySelectorAll('#shifter [data-g]').forEach(b => b.addEventListener('click', () => { start(); shift(b.dataset.g); }));
// signal stalk: push up = right, push down = left (tap the same half again to cancel)
$('sigStalk').addEventListener('click', e => { const r = e.currentTarget.getBoundingClientRect(); act(e.clientY < r.top + r.height / 2 ? 'SIGR' : 'SIGL'); });
$('wiperStalk').addEventListener('click', () => act('WIPER'));
document.addEventListener('contextmenu', e => { if (e.target.closest('#controls')) e.preventDefault(); });

reset();
buildCar();
setNight(false);
resize();
requestAnimationFrame(frame);
window.ROAD = { gapTooSmall, lotCar, get WALK() { return WALK; }, PARKED, LOT, B, checkMirror, shift, get keyClutch() { return keyClutch; }, set keyClutch(v) { keyClutch = v; }, P, get AI() { return AI; }, get PEDS() { return PEDS; }, NODES, act, buildPath, blockReason, LINE, CAR_HALF, start: () => start() };   // for testing
