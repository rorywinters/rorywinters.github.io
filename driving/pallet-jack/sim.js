// ==========================================================
//  JACK READY - RIDE-ON ELECTRIC PALLET JACK SIMULATOR - pj1 (build 20261201-pj1)
//  The starter vehicle before the forklift (Lift Ready, driving/forklift/). This file was COPIED from the forklift
//  sim and changed: nothing is imported from that folder.
//
//  Rory drove one at a meat plant. The heart of it (his words, turned into rules and lessons):
//   1. The drive / steer wheel is right under the operator platform, so the jack PIVOTS UNDER YOUR FEET and the long
//      forks (and the pallet) swing WIDE on every turn. "Caught a few pallets on the side once in the cooler."
//   2. You ride SIDEWAYS, LEFT or RIGHT stance. Forks first you look one way, power unit first ("the most fun and
//      fastest") you look the other way. The first-person head turns by itself toward the way you are going.
//   3. Plastic STRIP DOORS into a COOLER: hard to see through.
//   4. HORN AT EVERY INTERSECTION (yellow HORN boxes: aisle crossings, doorways, the strip door, the dock door).
//   5. The forks only lift about 17 cm: just enough to get the pallet off the floor.
//   6. People with HEADPHONES don't hear you. Careful workers stop when they hear the horn.
//   7. Lessons: controls and the pivot, pick up / set down, horn, narrow hallway with another jack coming, the cooler,
//      unloading and loading a trailer, a timed job.
//
//  Coordinates: metres. x = east, z = south, y = up. The building is x 0..60, z 0..40. The cooler is the north-east
//  room (x 36..60, z 0..14) with the strip door at x 44..47. The hallway runs east-west through the north-west block
//  (z 6.1..7.9, x 6..28, with a WIDE SPOT at x 13..23). The trailer is outside the south wall at dock door 1 (x 38..41).
//  Jack pose: P = the drive / steer wheel under the platform, heading h. F = (cos h, sin h) points toward the fork
//  tips, right Rt = (-sin h, cos h). Local coords: +x toward the forks, +z to the right.
//  Kinematics: P moves along F (v > 0 = forks first, v < 0 = power unit first). The turn centre is on the line through
//  P, so P hardly moves sideways and the fork end sweeps a big arc. Yaw rate w = |v| * tan(delta) / WB, so A / D
//  always turn the jack toward the side you are looking at (the way you are going). Like a real ride-on jack, it
//  slows down by itself on a sharp turn.
//  Simplified: flat floors, no ramps, no tipping (pallet jacks are low), simple people.
//  pj2 (Rory, Dec 2 2026): phones get /assets/phonedrive.js: THROTTLE SLIDER down the left edge (up = forks first,
//   down = power unit first, springs back), TURN TO STEER (hold the phone like a steering wheel) and the 0 button.
//  Test hook: window.JACK (see the end of this file).
// ==========================================================
import * as THREE from 'three';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const DEG = Math.PI / 180;
const wrapA = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
const BUILD = window.RR_BUILD || 'pj';
const H90 = Math.PI / 2;

// ---------- settings (remembered) ----------
const SKEY = 'jackReadySet';
const SET = Object.assign({ sound: 'on', centre: 'on', mode: 'practice', keys: 'on', stance: 'R' }, (() => { try { return JSON.parse(localStorage.getItem(SKEY) || '{}'); } catch (e) { return {}; } })());
if (/[?&]mode=test\b/.test(location.search)) SET.mode = 'test';
if (/[?&]mode=practice\b/.test(location.search)) SET.mode = 'practice';
function saveSet() { try { localStorage.setItem(SKEY, JSON.stringify(SET)); } catch (e) { } }
const testMode = () => SET.mode === 'test';

// ---------- jack numbers ----------
const WB = 1.7;                   // drive wheel (x = 0) to the load wheels near the fork tips
const DMAX = 80 * DEG;            // steer angle at full lock: the jack nearly spins on the spot
const WMAX = 1.3;                 // the most it turns per second (rad/s)
const REAR = -0.45, FACE = 1.0, FORKLEN = 1.2, HALFW = 0.42, FORKHW = 0.33;   // platform end, backrest / fork face, fork length, half widths
const TIP = FACE + FORKLEN;       // fork tips (local x)
const VMAX_F = 1.6, VMAX_P = 2.5; // forks first about 6 km/h, power unit first about 9 km/h (Shift)
const LIM = 8 / 3.6, LIM_SLOW = 5 / 3.6;
const FORK_MAX = 0.17, LIFT_OFF = 0.05, POCKET_MAX = 0.045;   // forks lift 17 cm; the pallet leaves the floor at 5 cm; forks fit in the pockets below 4.5 cm
const CAP = 2700;
const HORN_OK = 5;                // a horn in the last 5 s counts for an intersection

// ---------- renderer / scene ----------
const view = $('view');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
view.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const BG_WARM = new THREE.Color(0x2b2f36), BG_COLD = new THREE.Color(0xb9cad6);
scene.background = BG_WARM.clone();
scene.fog = new THREE.Fog(0x2b2f36, 80, 240);
const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 260);
const hemi = new THREE.HemisphereLight(0xffffff, 0x555555, 1.9); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 1.2); sun.position.set(20, 40, 10); scene.add(sun);
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

const matCache = {};
const mat = (c) => matCache[c] || (matCache[c] = new THREE.MeshLambertMaterial({ color: c }));
function box(w, h, d, c, x = 0, y = 0, z = 0, parent = scene) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c)); m.position.set(x, y, z); parent.add(m); return m;
}
// static boxes go into one InstancedMesh per colour (fast on school Chromebooks)
const BATCH = {};
function sbox(x0, y0, z0, x1, y1, z1, c) { (BATCH[c] = BATCH[c] || []).push([x0, y0, z0, x1, y1, z1]); }
function flushBatch() {
  const g = new THREE.BoxGeometry(1, 1, 1), m4 = new THREE.Matrix4();
  for (const c in BATCH) {
    const list = BATCH[c], im = new THREE.InstancedMesh(g, mat(+c), list.length);
    list.forEach((b, i) => { m4.makeScale(b[3] - b[0], b[4] - b[1], b[5] - b[2]); m4.setPosition((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2); im.setMatrixAt(i, m4); });
    scene.add(im); delete BATCH[c];
  }
}
function textTex(lines, opt = {}) {
  const cv = document.createElement('canvas'); cv.width = opt.w || 512; cv.height = opt.h || 128;
  const g = cv.getContext('2d'); g.fillStyle = opt.bg || 'rgba(0,0,0,0)'; g.fillRect(0, 0, cv.width, cv.height);
  g.fillStyle = opt.fg || '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const ls = [].concat(lines), fs = opt.fs || Math.floor(cv.height / (ls.length + 0.4));
  g.font = '900 ' + fs + 'px system-ui, Arial, sans-serif';
  ls.forEach((t, i) => g.fillText(t, cv.width / 2, cv.height / 2 + (i - (ls.length - 1) / 2) * fs * 1.05));
  const t = new THREE.CanvasTexture(cv); t.anisotropy = 4; return t;
}
function sign(lines, w, h, x, y, z, ry = 0, opt = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: textTex(lines, opt), transparent: !opt.bg, side: THREE.DoubleSide }));
  m.position.set(x, y, z); m.rotation.y = ry; scene.add(m); return m;
}
// a fixed random sequence, so the stacks look the same every time
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

// ---------- the plant ----------
const PX = 24, FW = 60, FD = 54;     // the floor texture covers x 0..60, z 0..54 (the trailer outside too)
const PALLETS = [];   // every pallet (lesson pallets + the ones stored in the cooler)
let pid = 0;
const OBST = [];      // full-height boxes: { x0, x1, z0, z1, thing }
const HORN = [];      // HORN boxes at intersections and doorways: { x0, x1, z0, z1, name }
const STRIPS = [];    // the plastic strips of the cooler door
function wall(x0, z0, x1, z1, thing = 'THE WALL', c = 0x8d939b, h = 7) { OBST.push({ x0, x1, z0, z1, thing }); sbox(x0, 0, z0, x1, h, z1, c); }
// cooler storage spots on the north wall: x of each spot (pallets lie north-south). Spots 4, 7 and 12 stay EMPTY.
const CSLOTS = []; for (let k = 0; k < 19; k++) CSLOTS.push(+(37.2 + k * 1.2).toFixed(2));
const COOL_EMPTY = [4, 7, 12];
const inCooler = (x, z) => x > 36 && x < 60 && z > 0 && z < 14;
(function buildWorld() {
  const cv = document.createElement('canvas'); cv.width = FW * PX; cv.height = FD * PX;
  const g = cv.getContext('2d');
  const R = (x0, z0, x1, z1, c) => { g.fillStyle = c; g.fillRect(x0 * PX, z0 * PX, (x1 - x0) * PX, (z1 - z0) * PX); };
  const L = (x0, z0, x1, z1, c, w = 0.1, dash) => { g.strokeStyle = c; g.lineWidth = w * PX; g.setLineDash(dash ? dash.map(d => d * PX) : []); g.beginPath(); g.moveTo(x0 * PX, z0 * PX); g.lineTo(x1 * PX, z1 * PX); g.stroke(); g.setLineDash([]); };
  const B = (x0, z0, x1, z1, c, w = 0.1) => { g.strokeStyle = c; g.lineWidth = w * PX; g.strokeRect(x0 * PX, z0 * PX, (x1 - x0) * PX, (z1 - z0) * PX); };
  const T = (s, x, z, c = '#fff', size = 0.9, rot = 0) => { g.save(); g.translate(x * PX, z * PX); g.rotate(rot); g.fillStyle = c; g.font = '900 ' + (size * PX) + 'px system-ui, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 0); g.restore(); };
  R(0, 0, FW, FD, '#9a9b98');
  for (let x = 6; x < FW; x += 6) L(x, 14, x, 40, 'rgba(0,0,0,.12)', 0.03);
  for (let z = 18; z < 40; z += 6) L(0, z, FW, z, 'rgba(0,0,0,.12)', 0.03);
  // red quarry-tile floor in the rooms of the north-west block (dry storage, hallway, packaging)
  R(0, 0, 36, 14, '#8a5d4a');
  for (let x = 0; x < 36; x += 0.6) L(x, 0, x, 14, 'rgba(0,0,0,.16)', 0.02);
  for (let z = 0; z < 14; z += 0.6) L(0, z, 36, z, 'rgba(0,0,0,.16)', 0.02);
  // the cooler: cold, frosty floor
  R(36, 0, 60, 14, '#c3d2dc');
  for (let i = 0; i < 900; i++) { const x = 36 + rnd() * 24, z = rnd() * 14; R(x, z, x + 0.05 + rnd() * 0.12, z + 0.04, 'rgba(255,255,255,.55)'); }
  T('COOLER · 5 km/h', 52, 12.2, '#3d6a88', 0.8);
  T('5 km/h', 10, 7.0, '#ffe3c4', 0.6); T('5 km/h', 25, 7.0, '#ffe3c4', 0.6);
  T('DRY STORAGE', 3, 1.2, 'rgba(255,255,255,.6)', 0.7); T('PACKAGING', 32, 1.2, 'rgba(255,255,255,.6)', 0.7);
  // the hallway's wide spot
  R(13.1, 4.0, 22.9, 6.1, 'rgba(255,255,255,.08)'); B(13.2, 4.1, 22.8, 6.0, '#ffffff', 0.08);
  T('WIDE SPOT · PULL IN HERE', 18, 5.0, '#ffffff', 0.55);
  R(0, 40, FW, FD, '#5f6a5a');     // outside (yard)
  R(37.6, 40, 41.4, 53.2, '#444');   // under the trailer
  // main aisle (east-west) and the cross aisles
  L(0, 16, 60, 16, '#f2c200', 0.12); L(0, 22, 60, 22, '#f2c200', 0.12);
  for (let x = 6; x < 58; x += 14) T('MAIN AISLE · 8 km/h', x + 3, 19, '#f2c200', 0.7);
  L(16, 22, 16, 40, '#f2c200', 0.12); L(22, 22, 22, 40, '#f2c200', 0.12);
  L(34, 22, 34, 37.6, '#f2c200', 0.12); L(42, 22, 42, 40, '#f2c200', 0.12);
  T('STAGING', 50, 23.3, 'rgba(255,255,255,.6)', 1.0);
  for (let i = 0; i < 8; i++) B(43.4 + i * 1.8, 37.6, 44.6 + i * 1.8, 39.8, 'rgba(255,255,255,.35)', 0.05);
  // dock
  L(38, 37.6, 41, 37.6, '#f2c200', 0.15); T('DOCK 1', 39.5, 38.9, '#fff', 0.6);
  R(38, 39.6, 41, 40.6, '#6b6f73');            // dock plate
  for (let x = 38.1; x < 41; x += 0.5) L(x, 39.6, x + 0.3, 40.6, '#f2c200', 0.08);
  // trailer floor
  R(38.25, 40.4, 40.75, 52.4, '#7b5a3c');
  for (let x = 38.35; x < 40.75; x += 0.3) L(x, 40.4, x, 52.4, 'rgba(0,0,0,.18)', 0.02);
  T('5 km/h', 39.5, 41.2, '#fff', 0.5);
  // HORN boxes: every intersection, doorway and the strip door
  const horn = (name, x0, z0, x1, z1, rot = 0) => {
    HORN.push({ name, x0, x1, z0, z1 }); g.save(); g.beginPath(); g.rect(x0 * PX, z0 * PX, (x1 - x0) * PX, (z1 - z0) * PX); g.clip();
    for (let s = -20; s < 30; s += 0.6) L(x0 + s, z0, x0 + s + (z1 - z0), z1, 'rgba(242,194,0,.45)', 0.15);
    g.restore(); B(x0, z0, x1, z1, '#f2c200', 0.12); T('📢 HORN', (x0 + x1) / 2, (z0 + z1) / 2, '#111', 0.62, rot);
  };
  horn('the strip door', 43.6, 12.6, 47.4, 15.4);
  horn('the cooler cross aisle', 43.4, 6.0, 48.2, 10.8);
  horn('the cross aisle', 16, 16, 22, 22); horn('the dock aisle', 34, 16, 42, 22);
  horn('the packaging room door', 28.5, 12.8, 35.5, 15.6); horn('the dry storage door', 0.5, 12.8, 5.5, 15.6);
  horn('the hallway', 26.5, 6.1, 29.5, 7.9, -H90); horn('the hallway', 6.2, 6.1, 8.8, 7.9, -H90);
  horn('the dock door', 37.8, 37.7, 41.2, 40.3);
  const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 8;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(FW, FD), new THREE.MeshLambertMaterial({ map: tex }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(FW / 2, 0, FD / 2); scene.add(floor);
  const yard = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), mat(0x4b5546)); yard.rotation.x = -Math.PI / 2; yard.position.set(30, -0.02, 20); scene.add(yard);

  // outside walls (dock door 1 open)
  wall(-0.3, -0.3, 60.3, 0); wall(-0.3, 0, 0, 40); wall(60, 0, 60.3, 40);
  wall(-0.3, 40, 38, 40.3); wall(41, 40, 60.3, 40.3);
  sbox(38, 4.2, 40, 41, 7, 40.3, 0x8d939b);
  sbox(37.85, 0, 39.95, 38, 4.2, 40.35, 0xf2c200); sbox(41, 0, 39.95, 41.15, 4.2, 40.35, 0xf2c200);
  sbox(39.2, 4.3, 39.85, 39.8, 4.6, 39.95, 0x22c55e);        // dock light: green = trailer chocked, plate down
  sign(['DOCK 1', 'GREEN = SAFE TO ENTER'], 2.2, 0.55, 39.5, 5.0, 39.84, 0, { bg: '#123', fg: '#9f9', w: 512, h: 128 });
  // the north-west block: solid rooms with the hallway through them
  const NW = 0xb9b3a4;
  wall(6, 0, 13, 6.1, 'THE HALLWAY WALL', NW, 3.6); wall(13, 0, 23, 3.9, 'THE HALLWAY WALL', NW, 3.6); wall(23, 0, 28, 6.1, 'THE HALLWAY WALL', NW, 3.6);
  wall(6, 7.9, 28, 14, 'THE HALLWAY WALL', NW, 3.6);
  for (let x = 7; x < 27; x += 3) sbox(x, 0.25, 7.88, x + 0.18, 0.9, 7.9, 0xf2c200);   // corner guards / bumpers (just looks)
  sign(['HALLWAY · 5 km/h', 'ONE LOADED JACK AT A TIME'], 2.6, 0.6, 28.02, 2.9, 7.0, H90, { bg: '#1e3a5f', w: 512, h: 120 });
  sign(['HALLWAY · 5 km/h'], 1.6, 0.4, 5.98, 2.9, 7.0, -H90, { bg: '#1e3a5f', w: 256, h: 64 });
  sign(['PRODUCTION · NO JACKS'], 4, 0.6, 17, 2.4, 14.02, 0, { bg: '#7c2d12', w: 512, h: 72 });
  sign(['DRY STORAGE'], 3, 0.5, 3, 4.0, 14.0, 0, { bg: '#1e3a5f', w: 512, h: 80 });
  sign(['PACKAGING'], 3, 0.5, 32, 4.0, 14.0, 0, { bg: '#1e3a5f', w: 512, h: 80 });
  for (let z = 1; z < 13; z += 2.2) sbox(0.05, 0, z, 0.9, 1.8, z + 1.6, 0x6b7c93);   // shelving in dry storage (against the west wall)
  OBST.push({ x0: 0, x1: 0.9, z0: 1, z1: 13.2, thing: 'THE SHELVES' });
  // the cooler: insulated white panels, strip door at x 44..47
  const CW = 0xe9eef2;
  wall(35.85, 0, 36.15, 14, 'THE COOLER WALL', CW); wall(36, 13.85, 44, 14.15, 'THE COOLER WALL', CW); wall(47, 13.85, 60, 14.15, 'THE COOLER WALL', CW);
  sbox(44, 2.6, 13.85, 47, 7, 14.15, CW);
  sbox(43.8, 0, 13.8, 44, 2.7, 14.2, 0xf2c200); sbox(47, 0, 13.8, 47.2, 2.7, 14.2, 0xf2c200);   // yellow door posts
  for (const zz of [14.17, 13.83]) sign(['❄ COOLER 2°C', 'HORN · STRIP DOOR'], 2.8, 0.7, 45.5, 3.2, zz, zz > 14 ? 0 : Math.PI, { bg: '#0b3550', fg: '#cfefff', w: 512, h: 128 });
  // plastic strips: two staggered layers of clear, frosty strips hanging from the top of the door
  const st = document.createElement('canvas'); st.width = 64; st.height = 256; const sg = st.getContext('2d');
  sg.fillStyle = 'rgba(225,240,246,0.55)'; sg.fillRect(0, 0, 64, 256);
  for (let i = 0; i < 40; i++) { sg.fillStyle = 'rgba(255,255,255,' + (0.12 + rnd() * 0.25) + ')'; sg.fillRect(rnd() * 64, 0, 1 + rnd() * 3, 256); }
  sg.fillStyle = 'rgba(255,255,255,.5)'; sg.fillRect(0, 0, 3, 256); sg.fillRect(61, 0, 3, 256);
  const stTex = new THREE.CanvasTexture(st);
  const stMat = new THREE.MeshLambertMaterial({ map: stTex, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false });
  const stGeo = new THREE.PlaneGeometry(0.3, 2.55); stGeo.translate(0, -1.275, 0);
  for (const [zz, off] of [[13.96, 0], [14.04, 0.125]]) for (let x = 44.15 + off; x < 46.95; x += 0.25) {
    const pv = new THREE.Group(); pv.position.set(x, 2.6, zz); const m = new THREE.Mesh(stGeo, stMat); m.renderOrder = 2; pv.add(m); scene.add(pv);
    STRIPS.push({ x, z: zz, pv, a: 0, va: 0, touch: false });
  }
  // cooler storage: a row along the north wall and a double row in the middle with a gap lined up with the door
  CSLOTS.forEach((x, k) => { if (!COOL_EMPTY.includes(k)) coolerPallet(x, 1.0); });
  for (const x of [38.0, 39.2, 40.4, 41.6, 42.8, 48.8, 50.0, 51.2, 52.4, 53.6, 54.8, 56.0, 57.2]) { coolerPallet(x, 7.8); coolerPallet(x, 9.0); }
  sign(['GREEN = EMPTY SPOT'], 2.2, 0.35, 45.6, 2.9, 0.05, 0, { bg: '#14532d', w: 512, h: 80 });
  for (const k of COOL_EMPTY) { const x = CSLOTS[k]; sbox(x - 0.55, 0.002, 0.35, x + 0.55, 0.012, 0.42, 0x3dff5a); sbox(x - 0.55, 0.002, 1.58, x + 0.55, 0.012, 1.65, 0x3dff5a); }
  // stacked pallets of boxed product on the main floor (two blocks with a cross aisle between them)
  stackBlock(4, 16, 25, 36); stackBlock(22, 34, 25, 36);
  // battery charging for the jacks (just looks + a wall)
  sbox(5, 0, 39.3, 13.5, 1.4, 39.95, 0x3b4b5c); OBST.push({ x0: 5, x1: 13.5, z0: 39.3, z1: 40, thing: 'THE CHARGER' });
  sign(['JACK CHARGING'], 3, 0.4, 9, 1.65, 39.28, Math.PI, { bg: '#7c2d12', w: 512, h: 70 });
  // trailer (outside dock door 1)
  OBST.push({ x0: 38.0, x1: 38.25, z0: 40.3, z1: 52.6, thing: 'THE TRAILER WALL' });
  OBST.push({ x0: 40.75, x1: 41.0, z0: 40.3, z1: 52.6, thing: 'THE TRAILER WALL' });
  OBST.push({ x0: 38.0, x1: 41.0, z0: 52.4, z1: 52.7, thing: 'THE TRAILER WALL' });
  sbox(38.0, 0, 40.3, 38.25, 2.8, 52.6, 0xdfe3e8); sbox(40.75, 0, 40.3, 41.0, 2.8, 52.6, 0xdfe3e8);
  sbox(38.0, 0, 52.4, 41.0, 2.8, 52.7, 0xd0d4da); sbox(38.0, 2.8, 40.3, 41.0, 2.9, 52.7, 0xc7ccd3);
  for (const z of [48.5, 49.8]) for (const x of [37.7, 41.0]) sbox(x, -0.6, z - 0.5, x + 0.3, 0.1, z + 0.5, 0x1f1f1f);
  for (const x of [37.35, 41.35]) sbox(x, -0.02, 47.7, x + 0.3, 0.25, 47.95, 0xf2c200);     // wheel chocks
  // ceiling lights (just looks)
  for (let x = 6; x < 60; x += 12) for (let z = 5; z < 40; z += 10) sbox(x - 1.2, 6.6, z - 0.15, x + 1.2, 6.7, z + 0.15, 0xfff6d8);
  for (const [x, z] of [[40.6, 13.6], [37.0, 15.0]]) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 8, 0, Math.PI), mat(0xd9e6f2)); m.position.set(x, 3.0, z); scene.add(m); }   // convex mirrors (looks)
})();
function stackBlock(x0, x1, z0, z1) {
  OBST.push({ x0, x1, z0, z1, thing: 'THE PALLET STACKS' });
  const cols = [0xb98a52, 0xc69a5d, 0xa87d48, 0xd8d2c4, 0xcfd6dd];
  for (let x = x0 + 0.05; x + 1.0 <= x1 + 0.01; x += 1.05) for (let z = z0 + 0.05; z + 1.2 <= z1 + 0.01; z += 1.25) {
    let y = 0; const n = 1 + (rnd() < 0.6 ? 1 : 0);
    for (let k = 0; k < n; k++) { const h = 0.7 + rnd() * 0.5; sbox(x, y, z, x + 1.0, y + 0.15, z + 1.2, 0x9c7a4c); sbox(x + 0.03, y + 0.15, z + 0.03, x + 0.97, y + 0.15 + h, z + 1.17, cols[Math.floor(rnd() * cols.length)]); y += 0.15 + h; }
  }
}

// ---------- pallets ----------
// A pallet is 1.2 m long (the forks go in along its length) and 1.0 m wide, 0.15 m tall, with two OPEN fork pockets at
// each end (copied from Lift Ready fl2). A pallet jack's forks go all the way in under it.
function palletMesh(loadH, kind) {
  const g = new THREE.Group();
  for (const [z, w] of [[-0.47, 0.06], [0, 0.08], [0.47, 0.06]]) { box(1.2, 0.11, w, 0x8a6a3e, 0, 0.075, z, g); box(1.2, 0.02, w + 0.04, 0xa88452, 0, 0.01, z, g); }
  for (let i = 0; i < 7; i++) box(0.1, 0.022, 1.0, 0xc9a26a, -0.55 + i * 0.183, 0.139, 0, g);   // top deck boards
  { const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 0.96), new THREE.MeshBasicMaterial({ color: 0x1c1a17 })); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.004; g.add(sh); }
  if (loadH > 0) {
    const y0 = 0.15;
    if (kind === 'combo') {         // a big plastic bin with a lid
      box(1.16, loadH, 0.98, 0xcfd6dd, 0, y0 + loadH / 2, 0, g); box(1.2, 0.06, 1.0, 0x9fb0bf, 0, y0 + loadH - 0.03, 0, g);
      box(1.17, 0.04, 0.99, 0xb7c2cc, 0, y0 + loadH * 0.5, 0, g);
    } else if (kind === 'wrap') {    // stretch-wrapped cases
      box(1.14, loadH, 0.96, 0xe8eef2, 0, y0 + loadH / 2, 0, g); box(1.15, 0.03, 0.97, 0xbfc8d0, 0, y0 + loadH * 0.33, 0, g); box(1.15, 0.03, 0.97, 0xbfc8d0, 0, y0 + loadH * 0.66, 0, g);
    } else {                         // brown cartons of boxed product, with seams
      box(1.15, loadH, 0.96, 0xb98a52, 0, y0 + loadH / 2, 0, g);
      for (let k = 1; k < 4; k++) box(1.16, 0.015, 0.97, 0x8c6435, 0, y0 + loadH * k / 4, 0, g);
      box(0.015, loadH, 0.97, 0x8c6435, 0, y0 + loadH / 2, 0, g); box(1.16, loadH, 0.015, 0x8c6435, 0, y0 + loadH / 2, 0, g);
    }
  }
  return g;
}
function makePallet(o) {
  const p = Object.assign({ id: ++pid, x: 0, z: 0, h: 0, ah: 0, y: 0, w: 700, loadH: 0.9, kind: 'boxes', carried: false, lc: 0.6, lat: 0, fixed: false }, o);
  p.mesh = palletMesh(p.loadH, p.kind); LESSONG.add(p.mesh); placeMesh(p); PALLETS.push(p); return p;
}
function placeMesh(p) { if (p.carried) return; p.mesh.position.set(p.x, p.y, p.z); p.mesh.rotation.set(0, -p.h, 0); }
function coolerPallet(x, z) {   // stored in the cooler: batched boxes + a collision record (these stay put)
  const h = 0.8 + rnd() * 0.45, kind = rnd() < 0.5 ? 'combo' : 'boxes';
  sbox(x - 0.5, 0, z - 0.6, x + 0.5, 0.15, z + 0.6, 0x9c7a4c);
  if (kind === 'combo') { sbox(x - 0.49, 0.15, z - 0.58, x + 0.49, 0.15 + h, z + 0.58, 0xcfd6dd); sbox(x - 0.5, 0.15 + h - 0.06, z - 0.6, x + 0.5, 0.15 + h, z + 0.6, 0x9fb0bf); }
  else { sbox(x - 0.48, 0.15, z - 0.57, x + 0.48, 0.15 + h, z + 0.57, [0xb98a52, 0xc69a5d, 0xa87d48][Math.floor(rnd() * 3)]); sbox(x - 0.485, 0.15 + h * 0.5, z - 0.575, x + 0.485, 0.17 + h * 0.5, z + 0.575, 0x8c6435); }
  PALLETS.push({ id: ++pid, x, z, h: H90, y: 0, w: 800, loadH: h, kind, carried: false, stat: true, fixed: true });
}
function clearLessonPallets() { for (let i = PALLETS.length - 1; i >= 0; i--) { const p = PALLETS[i]; if (!p.stat) { if (p.mesh && p.mesh.parent) p.mesh.parent.remove(p.mesh); PALLETS.splice(i, 1); } } }

// ---------- cones and lesson markings ----------
const LESSONG = new THREE.Group(); scene.add(LESSONG);
const CONES = [];
const coneGeo = new THREE.ConeGeometry(0.17, 0.62, 12);
function cone(x, z) {
  const g = new THREE.Group(); const c = new THREE.Mesh(coneGeo, mat(0xff6a00)); c.position.y = 0.33; g.add(c);
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.03, 0.4), mat(0x222222)); b.position.y = 0.015; g.add(b);
  const s = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.08, 12), mat(0xffffff)); s.position.y = 0.42; g.add(s);
  g.position.set(x, 0, z); LESSONG.add(g); const o = { x, z, mesh: g, down: false }; CONES.push(o); return o;
}
function floorBox(x0, z0, x1, z1, c, label, fill = 0.22) {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: fill, depthWrite: false });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), m); p.rotation.x = -Math.PI / 2; p.position.set((x0 + x1) / 2, 0.012, (z0 + z1) / 2); g.add(p);
  const lm = mat(c);
  for (const [w, d, x, z] of [[x1 - x0, 0.08, (x0 + x1) / 2, z0], [x1 - x0, 0.08, (x0 + x1) / 2, z1], [0.08, z1 - z0, x0, (z0 + z1) / 2], [0.08, z1 - z0, x1, (z0 + z1) / 2]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.01, d), lm); b.position.set(x, 0.015, z); g.add(b);
  }
  if (label) { const s = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(2.6, x1 - x0 + 1.2), 0.45), new THREE.MeshBasicMaterial({ map: textTex([label], { fg: '#fff', w: 512, h: 90 }), transparent: true, depthWrite: false })); s.rotation.x = -Math.PI / 2; s.position.set((x0 + x1) / 2, 0.02, z1 + 0.35); g.add(s); }
  LESSONG.add(g); return g;
}
const palBox = (x, z, alongZ, c, label) => alongZ ? floorBox(x - 0.6, z - 0.7, x + 0.6, z + 0.7, c, label) : floorBox(x - 0.7, z - 0.6, x + 0.7, z + 0.6, c, label);
// the "go here" ring with a bouncing arrow
const ring = new THREE.Group(); scene.add(ring); ring.visible = false;
{ const r = new THREE.Mesh(new THREE.RingGeometry(0.75, 0.95, 40), new THREE.MeshBasicMaterial({ color: 0x3dff5a, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.y = 0.02; ring.add(r);
  const a = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.6, 4), new THREE.MeshBasicMaterial({ color: 0x3dff5a })); a.rotation.x = Math.PI; a.position.y = 2.6; a.name = 'arrow'; ring.add(a); }
// green see-through box where the pallet goes
const slotMark = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.9, 1.0), new THREE.MeshBasicMaterial({ color: 0x3dff5a, transparent: true, opacity: 0.25, depthWrite: false })); slotMark.visible = false; scene.add(slotMark);
function goSlot(x, z, axisH) { slotMark.visible = true; slotMark.position.set(x, 0.45, z); slotMark.rotation.y = -axisH; }

// ---------- people (hi-vis vests; some wear HEADPHONES and can't hear the horn) ----------
const PEOPLE = [];
function person(path, speed = 1.1, phones = false) {
  const g = new THREE.Group();
  const legL = box(0.14, 0.82, 0.16, 0x1f2a44, 0, 0.41, -0.1, g), legR = box(0.14, 0.82, 0.16, 0x1f2a44, 0, 0.41, 0.1, g);
  box(0.28, 0.62, 0.46, phones ? 0xff8a00 : 0xc6ff1a, 0, 1.12, 0, g); box(0.29, 0.05, 0.47, 0xd9d9d9, 0, 1.0, 0, g); box(0.29, 0.05, 0.47, 0xd9d9d9, 0, 1.24, 0, g);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8), mat(0xc68c5a)); head.position.y = 1.56; g.add(head);
  const hat = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xffffff)); hat.position.y = 1.6; g.add(hat);
  if (phones) {   // big red ear cups and a black band: easy to see
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 6, 16, Math.PI), mat(0x111111)); band.rotation.y = H90; band.position.y = 1.58; g.add(band);
    for (const z of [-0.155, 0.155]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.07, 14), mat(0xdc2626)); c.rotation.x = H90; c.position.set(0, 1.55, z); g.add(c); }
  }
  LESSONG.add(g);
  const o = { path, i: 0, s: 0, speed, x: path[0][0], z: path[0][1], mesh: g, legL, legR, wait: 0, hit: false, phones, warned: false, heard: false };
  PEOPLE.push(o); return o;
}
function updatePeople(dt) {
  const hornNow = now - T.hornT < 2.5;
  for (const p of PEOPLE) {
    const b = p.path[(p.i + 1) % p.path.length];
    const dx = b[0] - p.x, dz = b[1] - p.z, d = Math.hypot(dx, dz);
    const tdist = Math.hypot(p.x - T.x, p.z - T.z);
    p.wait = Math.max(0, p.wait - dt);
    if (!p.phones) {
      // a careful worker hears the horn and stops to let you by, and stops when a jack comes close
      if (hornNow && tdist < 16) { p.wait = Math.max(p.wait, 2.6); if (!p.heard && tdist > 1.5) { p.heard = true; if (!testMode()) msg('The worker heard your horn and stopped for you', 2); } }
      if (tdist < 5 && Math.abs(T.v) > 0.2) p.wait = Math.max(p.wait, 0.8);
      if (AI.on && Math.hypot(p.x - AI.x, p.z - AI.z) < 3.5) p.wait = Math.max(p.wait, 0.8);
    } else if (tdist < 1.3) p.wait = Math.max(p.wait, 0.6);   // headphones: only notices you at the very last moment
    if (p.hit) { p.wait = 1.5; p.hit = false; }
    let mv = p.wait > 0 ? 0 : p.speed * dt;
    // never walk into the jack: stop if the next step is within 0.6 m of it; if it stays in the way, turn back
    if (mv > 0 && d > 0.05) {
      // (a step that takes them farther from the jack is always OK, so nobody gets stuck against it)
      const sx = p.x + dx / d * 0.35, sz = p.z + dz / d * 0.35;
      const gap = (x, z) => Math.min(...jackPolys(T).map(P => polyDist(P, x, z)), ...(AI.on ? aiPolys().map(P => polyDist(P, x, z)) : [9]));
      const g1 = gap(sx, sz), near = g1 < 0.6 && g1 < gap(p.x, p.z);
      if (near) { mv = 0; p.block = (p.block || 0) + dt; if (p.block > 3) { p.path = p.path.slice().reverse(); p.i = p.path.length - 2 - p.i; if (p.i < 0) p.i = 0; p.block = 0; } }
      else p.block = 0;
    }
    if (d < 0.05 || mv >= d) { p.x = b[0]; p.z = b[1]; p.i = (p.i + 1) % p.path.length; }
    else { p.x += dx / d * mv; p.z += dz / d * mv; }
    p.mesh.position.set(p.x, 0, p.z); if (d > 0.05) p.mesh.rotation.y = -Math.atan2(dz, dx);
    if (mv > 0) p.s += dt * 7; const sw = mv > 0 ? Math.sin(p.s) * 0.4 : 0; p.legL.rotation.z = sw; p.legR.rotation.z = -sw;
    // headphones: warn once (a tip, not a point)
    if (p.phones && !p.warned && tdist < 7 && Math.abs(T.v) > 0.2 && L.on && !L.done) { p.warned = true; if (!testMode()) tipNote('HEADPHONES!', 'That worker (orange vest, red ear cups) has headphones on and can\'t hear your horn. Slow down, stop and let them go by. Never count on the horn alone.'); }
  }
}

// ---------- the pallet jack (original design: no brand) ----------
function wheelMesh(r, w, c = 0x1b1b1b) { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 16), mat(c)); m.rotation.x = H90; g.add(m); const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.5, r * 0.5, w + 0.01, 10), mat(0xbdbdbd)); hub.rotation.x = H90; g.add(hub); return g; }
function buildJack(col, withOp) {
  const J = {};
  const root = new THREE.Group(); scene.add(root); J.root = root;
  const body = new THREE.Group(); root.add(body); J.body = body;
  const DK = 0x2b2e33, BK = 0x15171a;
  // power unit (battery + motor) between the platform and the forks
  box(0.7, 0.88, 0.8, col, 0.6, 0.56, 0, body);
  box(0.74, 0.06, 0.84, DK, 0.6, 1.03, 0, body);
  box(0.02, 0.45, 0.55, 0x3a3d42, 0.245, 0.62, 0, body);                 // panel facing the operator
  box(0.03, 0.05, 0.3, 0xffffff, 0.955, 0.75, 0.2, body);               // capacity plate
  const ed = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 12), mat(0xd32f2f)); ed.position.set(0.6, 1.08, -0.3); body.add(ed);   // emergency power disconnect
  // chassis + operator platform (the drive wheel is under it)
  box(0.7, 0.15, 0.8, DK, -0.1, 0.125, 0, body);
  box(0.66, 0.02, 0.74, 0x555a60, -0.1, 0.21, 0, body);
  for (const z of [-0.38, 0.38]) box(0.05, 0.95, 0.05, DK, -0.43, 0.67, z, body);   // guard posts
  box(0.05, 0.05, 0.8, DK, -0.43, 1.15, 0, body); box(0.05, 0.05, 0.8, DK, -0.43, 0.7, 0, body);
  // control handle (tiller) on top of the power unit: twist-grip throttle, horn button, raise / lower buttons
  const til = new THREE.Group(); til.position.set(0.3, 1.06, 0); body.add(til); J.tiller = til;
  box(0.05, 0.25, 0.05, BK, 0, 0.12, 0, til); box(0.06, 0.05, 0.36, BK, 0, 0.26, 0, til);
  box(0.045, 0.045, 0.08, 0x3b82f6, 0, 0.26, 0.17, til); box(0.045, 0.045, 0.08, 0x3b82f6, 0, 0.26, -0.17, til);   // twist grips
  box(0.03, 0.03, 0.05, 0xf59e0b, 0.03, 0.3, 0, til);                    // horn button
  // load backrest (grill)
  for (let z = -0.33; z <= 0.34; z += 0.165) box(0.03, 1.15, 0.03, DK, 0.97, 0.75, z, body);
  box(0.04, 0.05, 0.72, DK, 0.97, 1.32, 0, body);
  // forks: they go up and down (FORK_MAX 17 cm)
  const forks = new THREE.Group(); body.add(forks); J.forks = forks;
  for (const z of [-0.24, 0.24]) { box(FORKLEN, 0.075, 0.17, BK, FACE + FORKLEN / 2, 0.0425, z, forks); box(0.06, 0.05, 0.17, BK, TIP + 0.03, 0.03, z, forks); }
  box(0.06, 0.2, 0.66, BK, FACE - 0.02, 0.1, 0, forks);
  // load wheels near the fork tips (stay on the floor)
  for (const z of [-0.24, 0.24]) { const w = wheelMesh(0.04, 0.08, 0x9ca3af); w.position.set(TIP - 0.2, 0.04, z); body.add(w); }
  // drive / steer wheel under the platform + two casters
  const dw = new THREE.Group(); dw.position.set(0, 0, 0); body.add(dw); J.dw = dw;
  const dwm = wheelMesh(0.13, 0.09); dwm.position.y = 0.13; dw.add(dwm); J.dwm = dwm;
  for (const z of [-0.3, 0.3]) { const c = wheelMesh(0.05, 0.05, 0x333333); c.position.set(-0.33, 0.05, z); body.add(c); }
  // amber beacon on the guard
  const bc = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.09, 10), new THREE.MeshBasicMaterial({ color: 0xffa000 })); bc.position.set(-0.43, 1.23, -0.33); body.add(bc); J.beacon = bc;
  if (withOp) {   // the operator: stands sideways on the platform (hidden in the platform view)
    const op = new THREE.Group(); op.position.set(-0.12, 0.22, 0); body.add(op); J.op = op;
    box(0.14, 0.8, 0.16, 0x1f2a44, 0, 0.4, -0.1, op); box(0.14, 0.8, 0.16, 0x1f2a44, 0, 0.4, 0.1, op);
    box(0.26, 0.6, 0.44, 0xc6ff1a, 0, 1.1, 0, op);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8), mat(0xc68c5a)); hd.position.y = 1.53; op.add(hd);
    const ht = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xffffff)); ht.position.y = 1.57; op.add(ht);
  }
  return J;
}
const TR = buildJack(0xe8742a, true);
// the fork swing circle (orange) and the pivot dot: shown in Lesson 0 and with VOCAB
{ const sw = new THREE.Mesh(new THREE.RingGeometry(TIP + 0.02, TIP + 0.12, 72), new THREE.MeshBasicMaterial({ color: 0xff9a1f, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false }));
  sw.rotation.x = -Math.PI / 2; sw.position.y = 0.025; sw.visible = false; TR.root.add(sw); TR.swing = sw;
  const pv = new THREE.Mesh(new THREE.CircleGeometry(0.16, 20), new THREE.MeshBasicMaterial({ color: 0xff3b30, depthWrite: false })); pv.rotation.x = -Math.PI / 2; pv.position.y = 0.03; pv.visible = false; TR.root.add(pv); TR.pivot = pv; }

// ---------- the OTHER pallet jack (AI driver, Lesson 3) ----------
const AIJ = buildJack(0x2b6cb0, true); AIJ.root.visible = false;
const AI = { on: false, x: 0, z: 0, h: 0, v: 0, path: [], i: 0, speed: 1.1, blockT: 0, beepT: 0, passed: false, load: null, gone: false };

// ---------- jack state ----------
const T = { x: 52, z: 31, h: -H90, v: 0, steer: 0, forkH: 0, glance: false, hornT: -99, carried: null, left: false, face: 1, w: 0 };
let now = 0;
let paused = false;
const I = { thr: 0, brk: 0, lift: 0, horn: false, steerIn: false };
let OVR = null;     // test override inputs (JACK.input)

// ---------- geometry helpers (copied from Lift Ready) ----------
function rectPoly(pose, x0, x1, z0, z1) {
  const c = Math.cos(pose.h), s = Math.sin(pose.h), out = [];
  for (const [lx, lz] of [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) out.push([pose.x + lx * c - lz * s, pose.z + lx * s + lz * c]);
  return out;
}
function boxPoly(o) { return [[o.x0, o.z0], [o.x1, o.z0], [o.x1, o.z1], [o.x0, o.z1]]; }
function palPoly(p) { const c = Math.cos(p.h), s = Math.sin(p.h), out = []; for (const [lx, lz] of [[-0.6, -0.5], [0.6, -0.5], [0.6, 0.5], [-0.6, 0.5]]) out.push([p.x + lx * c - lz * s, p.z + lx * s + lz * c]); return out; }
function sat(A, B) {
  for (const P of [A, B]) for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length], nx = -(b[1] - a[1]), nz = b[0] - a[0];
    let amin = 1e9, amax = -1e9, bmin = 1e9, bmax = -1e9;
    for (const p of A) { const d = p[0] * nx + p[1] * nz; amin = Math.min(amin, d); amax = Math.max(amax, d); }
    for (const p of B) { const d = p[0] * nx + p[1] * nz; bmin = Math.min(bmin, d); bmax = Math.max(bmax, d); }
    if (amax <= bmin || bmax <= amin) return false;
  }
  return true;
}
function polyCircle(A, cx, cz, r) {
  let inside = true;
  for (let i = 0; i < A.length; i++) {
    const a = A[i], b = A[(i + 1) % A.length], ex = b[0] - a[0], ez = b[1] - a[1];
    const t = clamp(((cx - a[0]) * ex + (cz - a[1]) * ez) / (ex * ex + ez * ez), 0, 1);
    if (Math.hypot(a[0] + ex * t - cx, a[1] + ez * t - cz) < r) return true;
    if (ex * (cz - a[1]) - ez * (cx - a[0]) < 0) inside = false;
  }
  return inside;
}
function polyDist(A, cx, cz) {
  let m = 1e9; for (let i = 0; i < A.length; i++) { const a = A[i], b = A[(i + 1) % A.length], ex = b[0] - a[0], ez = b[1] - a[1];
    const t = clamp(((cx - a[0]) * ex + (cz - a[1]) * ez) / (ex * ex + ez * ez), 0, 1); m = Math.min(m, Math.hypot(a[0] + ex * t - cx, a[1] + ez * t - cz)); }
  return polyCircle(A, cx, cz, 0) ? 0 : m;
}
const toLocal = (pose, x, z) => { const dx = x - pose.x, dz = z - pose.z, c = Math.cos(pose.h), s = Math.sin(pose.h); return [dx * c + dz * s, -dx * s + dz * c]; };
const toWorld = (pose, lx, lz) => { const c = Math.cos(pose.h), s = Math.sin(pose.h); return [pose.x + lx * c - lz * s, pose.z + lx * s + lz * c]; };
function loadPoly(pose, p) { return p ? rectPoly(pose, FACE + p.lc - 0.6, FACE + p.lc + 0.6, p.lat - 0.5, p.lat + 0.5) : null; }
function jackPolys(pose) { const a = [rectPoly(pose, REAR, FACE, -HALFW, HALFW), rectPoly(pose, FACE, TIP + 0.06, -FORKHW, FORKHW)]; if (T.carried) a.push(loadPoly(pose, T.carried)); return a; }
function aiPolys(pose = AI) { const a = [rectPoly(pose, REAR, FACE, -HALFW, HALFW), rectPoly(pose, FACE, TIP + 0.06, -FORKHW, FORKHW)]; if (AI.load) a.push(rectPoly(pose, FACE, TIP, -0.5, 0.5)); return a; }

// is the pallet lined up so the forks slide into its pockets? (ignoreH: only the line-up, not the fork height)
function pocketOK(p, pose, ignoreH) {
  const [lx, lz] = toLocal(pose, p.x, p.z);
  const da = Math.abs(Math.sin(wrapA(pose.h - p.h)));
  const easy = !!(L.def && L.def.easy), tol = easy ? { a: 12, c: 0.16 } : { a: 8, c: 0.12 };
  const why = [];
  if (!ignoreH && pose.forkH > POCKET_MAX && !p.carried) why.push('height');
  if (da > Math.sin(tol.a * DEG)) why.push('square');
  if (Math.abs(lz) > tol.c) why.push('centred');
  const ang = Math.round(Math.asin(Math.min(1, da)) / DEG), off = Math.round(Math.abs(lz) * 100);
  const coach = why.includes('height') ? 'The forks are up ' + Math.round(pose.forkH * 100) + ' cm. LOWER them all the way (hold ↓) so they slide under the pallet.'
    : why.includes('square') ? 'You are ' + ang + '° off square. Back up and point the forks straight at the pallet.'
    : why.includes('centred') ? 'The forks are ' + off + ' cm off centre. Back up and line each fork up with a dark pocket (the FORK CAMERA helps).' : '';
  const inside = lx - 0.6 < TIP && lx + 0.6 > FACE - 0.05 && Math.abs(lz) < 0.7;
  return { ok: why.length === 0, why, coach, depth: inside ? clamp(TIP - (lx - 0.6), 0, 1.2) : 0, lx, lz, inside };
}
// check a pose: returns the first thing that blocks it, plus cones knocked
function checkPose(pose) {
  const body = rectPoly(pose, REAR, FACE, -HALFW, HALFW);
  const forks = rectPoly(pose, FACE, TIP + 0.06, -FORKHW, FORKHW);
  const ld = T.carried ? loadPoly(pose, T.carried) : null;
  const res = { hit: null, cones: [] };
  const H = (kind, thing, why, part, obj) => { if (!res.hit) res.hit = { kind, thing, title: 'HIT ' + thing, why, part, obj }; };
  for (const o of OBST) {
    const bp = boxPoly(o);
    if (sat(body, bp)) H('wall', o.thing, 'Keep the whole jack clear of walls and stacks. Slow down near them.', 'body', o);
    else if (sat(forks, bp)) H('wall', o.thing, 'The forks stick out far past the power unit. Stop well back from walls.', 'forks', o);
    else if (ld && sat(ld, bp)) H('wall', o.thing, 'Your load is as wide as the pallet. Leave room for it.', 'load', o);
  }
  for (const p of PALLETS) {
    if (p.carried) continue;
    const pp = palPoly(p);
    if (sat(body, pp)) {
      const pk = pocketOK(p, pose);
      if (pk.ok && !p.fixed) H('soft', 'A PALLET', '', 'body', p); else H('pallet', 'A PALLET', 'Only the forks go under a pallet. Stop before the power unit touches the load.', 'body', p);
      continue;
    }
    if (sat(forks, pp)) {
      const pk = pocketOK(p, pose);
      if (!pk.ok || p.fixed) H('coach', 'A PALLET', pk.coach || 'That pallet stays where it is. Steer around it.', 'forks', p);
    }
    if (ld && sat(ld, pp)) H('pallet', 'A PALLET', 'Leave room around your load: it is as wide as the pallet.', 'load', p);
  }
  if (AI.on) { const ap = aiPolys(); if (ap.some(A => sat(body, A) || sat(forks, A) || (ld && sat(ld, A)))) H('jack', 'THE OTHER PALLET JACK', 'In a narrow hallway, pull into a wide spot and let the other jack go by.', 'body', AI); }
  for (const c of CONES) {
    if (c.down) continue;
    let part = null;
    if (polyCircle(body, c.x, c.z, 0.17)) part = 'body';
    else if (polyCircle(forks, c.x, c.z, 0.17)) part = 'forks';
    else if (ld && polyCircle(ld, c.x, c.z, 0.17)) part = 'load';
    if (part) res.cones.push({ c, part });
  }
  for (const pe of PEOPLE) {
    if (polyCircle(body, pe.x, pe.z, 0.28) || polyCircle(forks, pe.x, pe.z, 0.28) || (ld && polyCircle(ld, pe.x, pe.z, 0.28)))
      H('person', 'A PERSON', 'People always come first. Slow down, sound the horn, and stop well before anyone walking.', 'body', pe);
  }
  return res;
}
const SWING_WHY = 'The forks swing wide: the jack pivots under your feet. Before you turn, look at the fork tips and leave room on the outside of the turn.';

// ---------- mistakes and points (like Road Ready P7) ----------
const MISTAKES = [];
const lastM = {};
const GAP = 6;
const SERIOUS = /PERSON/;
function mistake(title, why) {
  if (L.done || !L.on) return false;
  if (now - (lastM[title] ?? -1e9) < (L.def && L.def.gentle ? 12 : GAP)) return false;
  lastM[title] = now;
  MISTAKES.push({ t: now - L.t0, title, why, serious: SERIOUS.test(title) && /HIT/.test(title), x: T.x, z: T.z });
  showScore();
  if (!testMode()) { showMinus(); tip(title, why); beep(880, 0, 0.12, 0.03); }
  hap('mistake');
  return true;
}
function showScore() { const n = MISTAKES.length; $('ptsChip').textContent = 'Points: ' + (n ? '−' + n : '0'); $('ptsChip').classList.toggle('neg', n > 0); $('mistBtn').textContent = 'MISTAKES (' + n + ')'; }
let minusT = 0, tipT = 0, msgT = 0;
function showMinus() { $('minus').hidden = false; minusT = 1.1; }
function tip(title, why) { const b = $('tipBox'); b.dataset.c = ''; b.innerHTML = '<b></b><span></span>'; b.firstChild.textContent = title; b.lastChild.textContent = why; b.hidden = false; tipT = 6; }
function tipNote(title, why) { tip(title, why); tipT = 7; }
function coachTip(t) { const b = $('tipBox'); if (!b.hidden && b.dataset.c === t) { tipT = Math.max(tipT, 3); return; } b.innerHTML = '<b>WHY IT STOPPED</b><span></span>'; b.lastChild.textContent = t; b.dataset.c = t; b.hidden = false; tipT = 5; msg('The forks are touching the pallet, not the pockets', 1.6); }
function msg(t, s = 2.2) { const m = $('msg'); m.textContent = t; m.hidden = false; msgT = s; }
const mmss = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
function fillList(el) {
  el.innerHTML = '';
  if (!MISTAKES.length) { const li = document.createElement('li'); li.className = 'none'; li.textContent = 'No mistakes. Well done!'; el.appendChild(li); return; }
  MISTAKES.forEach((m, k) => { const li = document.createElement('li'); const a = document.createElement('span'); a.className = 'mt'; a.textContent = (k + 1) + '. ' + mmss(m.t); const b = document.createElement('b'); b.textContent = m.title + (m.serious ? ' (serious)' : ''); const w = document.createElement('span'); w.className = 'mw'; w.textContent = m.why; li.append(a, b, w); el.appendChild(li); });
}

// ---------- lessons ----------
const L = { n: 0, on: false, done: false, step: 0, t0: 0, steps: [], def: null, timer: 0, flags: {}, inZone: new Set(), glT: 0 };
const at = (x, z, r) => Math.hypot(T.x - x, T.z - z) < r;
const stopped = () => Math.abs(T.v) < 0.06;
const square = (axisH, deg = 6) => Math.abs(Math.sin(wrapA(T.h - axisH))) < Math.sin(deg * DEG);
function placedIn(p, x, z, axisH, tol = 0.3) { return p && !p.carried && Math.hypot(p.x - x, p.z - z) < tol && Math.abs(Math.sin(wrapA(p.h - axisH))) < Math.sin(10 * DEG); }
function forksOut(p) { const pk = pocketOK(p, T, true); return pk.depth <= 0.02 || Math.abs(pk.lz) > 0.9; }
function S_pick(p, extra = '') {
  return { t: 'Pick up the pallet' + extra + ': forks DOWN, line up square, drive the forks ALL the way in, then RAISE until it is off the floor', hint: 'Stop about 1 m in front of it first and line up. Drive in slowly until the pallet touches the backrest, then hold RAISE (↑).',
    ring: () => [p.x - Math.cos(p.ah) * 3.4, p.z - Math.sin(p.ah) * 3.4], onEnter: () => { slotMark.visible = false; }, pallet: p, check: () => T.carried === p && T.forkH >= 0.08 };
}
function S_drop(p, x, z, axisH, text, hint) {
  return { t: text, hint: hint || 'Stop with the pallet over the green box, square with it, then hold LOWER (↓) until the forks are all the way down.', onEnter: () => goSlot(x, z, axisH), check: () => placedIn(p, x, z, axisH, 0.32) };
}
function S_clear(p, text) { return { t: text || 'Forks all the way DOWN, then back straight out until the forks are clear of the pallet', hint: 'Lowered forks slide out of the pallet pockets. Pull out straight: if you turn with the forks still under it, you drag the pallet.', onEnter: () => { slotMark.visible = false; }, check: () => !T.carried && forksOut(p) && T.forkH <= 0.02 && Math.hypot(T.x - p.x, T.z - p.z) > 2.9 } }
function S_park(where) { return { t: 'Finish: stop, forks all the way DOWN, no load, then STEP OFF (L)', hint: (where || 'Anywhere clear of the aisles.') + ' Never park in an intersection or a doorway (HORN box).', park: true, check: () => T.left }; }
function spawnAI(path) {
  AI.on = true; AI.path = path; AI.i = 0; AI.x = path[0][0]; AI.z = path[0][1]; AI.h = Math.atan2(path[1][1] - path[0][1], path[1][0] - path[0][0]); AI.v = 0; AI.blockT = 0; AI.passed = false; AI.gone = false;
  AIJ.root.visible = true;
  if (!AI.load) { AI.load = palletMesh(0.95, 'combo'); AIJ.forks.add(AI.load); AI.load.position.set(FACE + 0.6, -LIFT_OFF, 0); }
  AIJ.forks.position.y = 0.1;
}
function clearAI() { AI.on = false; AIJ.root.visible = false; }
function loadOnForks(p) { p.carried = true; p.lc = 0.6; p.lat = 0; TR.forks.add(p.mesh); p.mesh.position.set(FACE + 0.6, -LIFT_OFF, 0); p.mesh.rotation.set(0, 0, 0); T.carried = p; T.forkH = 0.12; p.y = T.forkH - LIFT_OFF; }

const LESSONS = [
  { title: 'Controls and the pivot', easy: true, gentle: true, swing: true,
    blurb: 'The easy start, out in the open. Pick your stance (you ride sideways), sound the horn, raise and lower the forks, drive forks first and power unit first, then turn on the spot inside a ring of cones and watch how far the forks swing.',
    start: [52, 31, -H90],
    steps: () => [
      { t: 'Pick your STANCE: press T (or STANCE) to switch between LEFT and RIGHT. Switch twice to try both', hint: 'You ride SIDEWAYS on the platform. RIGHT stance: you face the right side of the jack. LEFT stance: you face the left side. The controls work the same either way.', check: () => (L.flags.st || 0) >= 2 },
      { t: 'Sound the HORN (H, or HORN in the middle of the wheel)', hint: 'You will use the horn at every intersection, doorway and strip door.', check: () => T.hornT > L.t0 },
      { t: 'RAISE the forks to the top (hold ↑), then LOWER them all the way (hold ↓)', hint: 'Pallet jack forks lift only about 17 cm: just enough to get a pallet off the floor.', check: () => { if (T.forkH >= FORK_MAX - 0.005) L.flags.up = true; return L.flags.up && T.forkH <= 0.005; } },
      { t: 'Hold W to drive FORKS FIRST to the green ring, then let go to stop', hint: 'Your head turns to look over the forks. Let go of W and the jack slows down. Space brakes.', ring: () => [52, 25.5], check: () => at(52, 25.5, 1.0) && stopped() },
      { t: 'Hold S to drive POWER UNIT FIRST back to the green ring and stop', hint: 'Your head turns the other way, to look past the platform. Power unit first is the faster way (hold Shift for more), but the forks are now behind you and swing out on a turn.', ring: () => [52, 31], check: () => { if (T.v < -0.3) L.flags.rv = true; return L.flags.rv && at(52, 31, 0.9) && stopped(); } },
      { t: 'PIVOT: steer all the way (hold A or D) and creep with W until the jack faces the other way. Keep the forks inside the cones!', hint: 'The orange circle on the floor is where the fork tips go. The jack turns about the red dot under your feet, so the forks sweep a big circle.',
        onEnter: () => { for (let a = 0; a < 360; a += 22.5) cone(52 + Math.cos(a * DEG) * 3.1, 31 + Math.sin(a * DEG) * 3.1); L.flags.turn = 0; L.flags.lastH = T.h; },
        check: () => L.flags.turn >= 170 * DEG && at(52, 31, 1.3) },
      { t: 'GLANCE the other way: press B (or GLANCE), then B again to look back', hint: 'Use it when you are stopped, or for a quick look. While you drive, look where you are going.', check: () => { if (T.glance) L.flags.gl = true; return L.flags.gl && !T.glance; } },
      { t: 'Press V until you see the OVERHEAD view and look at the orange swing circle. Then press V again to get back to the PLATFORM view', hint: 'Platform, chase and overhead. The orange circle shows how far the forks reach when the jack turns.', check: () => { if (viewMode === 'overhead') L.flags.ov = true; return L.flags.ov && viewMode === 'seat'; } },
      S_park('Right here.'),
    ] },
  { title: 'Pick up a pallet and set it down in a box', easy: true,
    blurb: 'One pallet of boxed product. Forks down, line up square, drive the forks all the way in, raise it off the floor, back out, and set it down in the green box beside it.',
    start: [50, 34.5, -H90],
    setup: () => { L.p = makePallet({ x: 50, z: 28.0, h: -H90, ah: -H90, w: 640, loadH: 0.95 }); palBox(50, 28, true, 0x4da3ff, 'PALLET'); palBox(55.5, 28, true, 0x3dff5a, 'SET IT HERE'); T.forkH = 0.1; },
    steps: () => { const p = L.p; return [
      { t: 'LOWER the forks all the way (hold ↓)', hint: 'Forks DOWN on the dash. Only lowered forks fit into the pallet pockets.', check: () => T.forkH <= 0.005 },
      { t: 'Drive forks first (W) toward the pallet and STOP about 1 m in front of it, SQUARE and CENTRED', hint: 'Square = the forks point straight at the pallet. Centred = each fork lines up with a dark pocket (watch the FORK CAMERA).', ring: () => [50, 31.6],
        check: () => { const pk = pocketOK(p, T); return stopped() && T.z > 30.8 && T.z < 32.6 && square(-H90, 5) && Math.abs(pk.lz) < 0.12; } },
      { t: 'Drive in SLOWLY until the pallet touches the backrest', hint: 'The forks slide all the way under the pallet. If it stops you, the tip on the left says why.', check: () => pocketOK(p, T, true).depth >= 1.05 || T.carried === p },
      { t: 'RAISE the forks (hold ↑) until the pallet is off the floor', hint: 'About 8 cm or more on the dash. You only need to clear the floor.', check: () => T.carried === p && T.forkH >= 0.08 },
      { t: 'Back out power unit first (S) to the green ring', hint: 'Straight back. Your head turns to look behind you.', ring: () => [50, 34.2], check: () => T.carried === p && T.z > 33.4 },
      S_drop(p, 55.5, 28, H90, 'Set the pallet down in the green SET IT HERE box: line up, drive in, stop, LOWER the forks all the way', 'Back up and turn so the forks point at the box (watch the forks swing), then drive in straight and stop with the pallet over the box. Lower all the way.'),
      S_clear(p),
      S_park(),
    ]; } },
  { title: 'Horn at every intersection', gentle: true,
    blurb: 'Drive along the main aisle to dry storage. Sound the horn before every yellow HORN box: aisle crossings and doorways. Careful workers stop when they hear you. A worker with HEADPHONES can\'t hear you at all.',
    start: [55, 19, Math.PI],
    setup: () => { person([[38.5, 14.8], [38.5, 24.5]], 0.95); person([[19.5, 24.5], [19.5, 14.6]], 0.95); person([[10, 17.2], [56, 17.2]], 1.0, true); person([[1.5, 3.5], [5.2, 3.5]], 0.6, true); },
    steps: () => [
      { t: 'Drive forks first along the main aisle to the green ring. HORN (H) before the yellow HORN box!', hint: 'Slow down and sound the horn before every intersection, so anyone around the corner knows you are coming.', ring: () => [38, 19], check: () => at(38, 19, 1.3) },
      { t: 'Keep going to the next ring at the cross aisle (HORN again)', hint: 'The worker in the ORANGE vest has headphones on: he can\'t hear you. Give him lots of room.', ring: () => [19, 19], check: () => at(19, 19, 1.3) },
      { t: 'Turn into DRY STORAGE (north, through the doorway: HORN) and drive to the ring', hint: 'Turn wide: the forks swing out. Doorways are intersections too.', ring: () => [3, 9.5], check: () => at(3, 9.5, 1.3) },
      S_park('In dry storage, out of the doorway.'),
    ] },
  { title: 'Narrow hallway: another jack is coming',
    blurb: 'Take a bin of product down the long, narrow hallway to dry storage. Another loaded pallet jack comes the other way. Two loaded jacks can\'t pass in the narrow part: pull into the WIDE SPOT, stop, and let it go by.',
    start: [32, 22, -H90],
    setup: () => { L.p = makePallet({ x: 0, z: 0, h: 0, w: 780, loadH: 0.95, kind: 'combo' }); loadOnForks(L.p); palBox(1.9, 7.0, false, 0x3dff5a, 'SET IT HERE'); },
    steps: () => { const p = L.p; return [
      { t: 'Drive north into PACKAGING (HORN at the doorway), then turn LEFT toward the hallway (HORN at the hallway)', hint: 'Load up about 10 cm. Turn wide in the room: the forks and the bin swing out.', ring: () => [25, 7], check: () => T.x < 26 && T.z > 5.8 && T.z < 8.2 },
      { t: 'Another loaded jack is coming! Pull into the WIDE SPOT, STOP, and let it go by', hint: 'Two loaded jacks can\'t pass in the narrow part. If you are past the wide spot, back up (S) to it. Get your whole jack and load out of the hallway line.',
        onEnter: () => { spawnAI([[1.0, 7.0], [26.5, 7.0], [31.5, 10.5], [32, 19], [56, 19]]); }, check: () => AI.passed },
      S_drop(p, 1.9, 7.0, 0, 'Now drive on to DRY STORAGE (HORN at the end of the hallway) and set the bin down in the green box', 'Straight in, stop over the box, lower the forks all the way.'),
      S_clear(p),
      S_park('In dry storage, out of the hallway.'),
    ]; } },
  { title: 'Strip doors and the cooler', swing: true,
    blurb: 'Take two pallets through the plastic STRIP DOOR into the cooler (2°C). You can\'t see through the strips: horn first, push through slowly. Put each pallet into an empty spot on the back wall, between other pallets, without clipping them.',
    start: [45.6, 19.0, H90],
    setup: () => { L.p = makePallet({ x: 45.6, z: 25.0, h: H90, ah: H90, w: 720, loadH: 1.0 }); L.q = makePallet({ x: 49.2, z: 25.0, h: H90, ah: H90, w: 650, loadH: 0.9, kind: 'combo' });
      palBox(45.6, 25, true, 0x4da3ff, ''); palBox(49.2, 25, true, 0x4da3ff, '');
      person([[37.5, 11.8], [58.5, 11.8]], 0.8); person([[40.5, 21], [40.5, 15.2]], 0.7); },
    steps: () => { const p = L.p, q = L.q; return [
      S_pick(p, ' (left blue box)'),
      { t: 'Back out into the main aisle (S), then TURN AROUND so the forks point at the cooler', hint: 'Steer all the way and creep. The jack pivots under your feet and the forks and the pallet swing around in a big circle: do it in the middle of the aisle.', check: () => T.carried === p && square(-H90, 20) && T.z < 23 },
      { t: 'Drive forks first to the STRIP DOOR. HORN, then push through SLOWLY', hint: 'The strips are clear plastic but you can\'t really see through them. Someone could be right behind. Horn, then creep through.', ring: () => [45.6, 16.8], check: () => T.carried === p && T.z < 12.5 },
      S_drop(p, CSLOTS[7], 1.0, H90, 'Straight on through the gap (HORN) to the green spot on the back wall. Set the pallet down in it', 'Stay square: the pallets on each side are close. Lower all the way.'),
      S_clear(p, 'Forks DOWN, then back straight out of the spot'),
      { t: 'Drive back out of the cooler (HORN at the gap and the strip door)', hint: 'Power unit first is fine: your head turns to look where you are going.', ring: () => [47, 19], check: () => T.z > 16.5 && !T.carried },
      S_pick(q, ' (right blue box). Turn around in the main aisle first'),
      { t: 'Back out, turn around, and into the cooler again (HORN at the strip door and the gap)', hint: 'Turn around in the middle of the main aisle. Slow through the strips.', ring: () => [45.8, 11.5], check: () => T.carried === q && T.z < 9.0 },
      S_drop(q, CSLOTS[12], 1.0, H90, 'Turn RIGHT along the back aisle and put it in the green spot between the two pallets', 'The forks and the bin swing WIDE when you turn. Turn in the middle of the aisle, then line up square with the spot before you go in.'),
      S_clear(q, 'Forks DOWN, then back straight out of the spot'),
      { t: 'Drive out of the cooler to the main aisle', hint: 'HORN at the gap and at the strip door.', ring: () => [47, 19], check: () => T.z > 16.5 },
      S_park('In the main aisle is OK, but not in a HORN box.'),
    ]; } },
  { title: 'Unloading a trailer',
    blurb: 'A trailer is at Dock 1. Check the dock, then pull the two pallets at the back door out of the trailer and set them in the STAGING boxes. 5 km/h in the trailer. Horn at the dock door.',
    start: [39.5, 30, H90],
    setup: () => { L.p = makePallet({ x: 38.9, z: 44.2, h: H90, ah: H90, w: 820, loadH: 1.1 }); L.q = makePallet({ x: 40.1, z: 44.2, h: H90, ah: H90, w: 760, loadH: 1.0, kind: 'wrap' });
      for (const z of [45.6, 47.0]) for (const x of [38.9, 40.1]) makePallet({ x, z, h: H90, ah: H90, loadH: 0.9 + rnd() * 0.3, fixed: true, kind: rnd() < 0.5 ? 'combo' : 'boxes' });
      palBox(44.5, 34, true, 0x3dff5a, ''); palBox(46.1, 34, true, 0x3dff5a, ''); },
    steps: () => { const p = L.p, q = L.q; return [
      { t: 'Dock check: drive to the yellow line at DOCK 1 and stop', hint: 'Before you drive into a trailer: wheels chocked, dock plate down, dock light green.', ring: () => [39.5, 36.3], check: () => at(39.5, 36.3, 1.0) && stopped(), done: () => msg('Dock check OK: wheels chocked ✔  dock plate down ✔  light green ✔', 4) },
      S_pick(p, ' on the LEFT, inside the trailer (HORN at the dock door)'),
      { t: 'Back out of the trailer power unit first (S), HORN at the dock door, and stop on the warehouse floor', hint: 'Power unit first is the fast way, but 5 km/h in the trailer and at the door.', check: () => T.carried === p && T.z < 37 },
      S_drop(p, 44.5, 34, H90, 'Set it down in the LEFT green STAGING box'),
      S_clear(p),
      S_pick(q, ' on the RIGHT, inside the trailer (HORN again)'),
      { t: 'Back out of the trailer (HORN at the door) and stop on the warehouse floor', hint: '', check: () => T.carried === q && T.z < 37 },
      S_drop(q, 46.1, 34, H90, 'Set it down in the RIGHT green STAGING box'),
      S_clear(q),
      S_park(),
    ]; } },
  { title: 'Loading a trailer',
    blurb: 'Load two pallets from STAGING into the front (the nose) of the empty trailer at Dock 1: left spot, then right spot. A long, straight drive in a narrow box. 5 km/h in the trailer.',
    start: [45.3, 28.5, H90],
    setup: () => { L.p = makePallet({ x: 44.5, z: 34, h: H90, ah: H90, w: 700, loadH: 1.0 }); L.q = makePallet({ x: 46.1, z: 34, h: H90, ah: H90, w: 600, loadH: 0.95, kind: 'combo' });
      palBox(44.5, 34, true, 0x4da3ff, ''); palBox(46.1, 34, true, 0x4da3ff, '');
      floorBox(38.35, 51.0, 39.45, 52.3, 0x3dff5a, ''); floorBox(39.55, 51.0, 40.65, 52.3, 0x3dff5a, ''); },
    steps: () => { const p = L.p, q = L.q; return [
      S_pick(p, ' (left blue box)'),
      { t: 'Back out and line up with DOCK 1. Stop at the yellow line', hint: 'Turn so the forks point down the trailer. The forks swing wide: start the turn out in the open.', ring: () => [39.5, 34.2], check: () => T.carried === p && at(38.9, 34.2, 1.3) && stopped(), done: () => msg('Dock check OK: wheels chocked ✔  plate down ✔  light green ✔', 3.5) },
      S_drop(p, 38.9, 51.6, H90, 'HORN, then drive into the trailer and set the pallet in the FRONT LEFT green spot', 'Straight in at 5 km/h. Stop with the pallet over the spot, then lower the forks all the way.'),
      S_clear(p, 'Forks DOWN, then back all the way out of the trailer (HORN at the door)'),
      { t: 'Out on the warehouse floor: stop', hint: '', check: () => !T.carried && T.z < 37.5 && stopped() },
      S_pick(q, ' (right blue box)'),
      S_drop(q, 40.1, 51.6, H90, 'Into the trailer again (HORN): set it in the FRONT RIGHT green spot', 'Stay straight: the first pallet is right beside you.'),
      S_clear(q, 'Forks DOWN, then back all the way out of the trailer (HORN)'),
      { t: 'Out on the warehouse floor: stop', hint: '', check: () => !T.carried && T.z < 37.5 && stopped() },
      S_park(),
    ]; } },
  { title: 'Timed job: trailer to the cooler',
    blurb: 'Unload the two pallets at the back of the trailer and put both into empty spots (green) in the cooler, in 10 minutes. People are walking, some with headphones. Horn at every intersection, doorway and strip door.',
    start: [39.5, 33, H90], timer: 600,
    setup: () => { L.ps = [makePallet({ x: 38.9, z: 44.2, h: H90, ah: H90, w: 820, loadH: 1.05 }), makePallet({ x: 40.1, z: 44.2, h: H90, ah: H90, w: 700, loadH: 0.95, kind: 'combo' })];
      for (const z of [45.6, 47.0]) for (const x of [38.9, 40.1]) makePallet({ x, z, h: H90, ah: H90, loadH: 1.0, fixed: true, kind: 'boxes' });
      person([[38.5, 14.8], [38.5, 24.5]], 0.95); person([[30, 17.4], [58, 17.4]], 1.0, true); person([[37.5, 11.8], [58.5, 11.8]], 0.8); person([[43.5, 30.5], [58, 30.5]], 0.9, true); },
    steps: () => [
      { t: 'Move both pallets from the trailer into empty cooler spots (0 of 2)', hint: 'Trailer: HORN at the dock door. Main aisle: HORN at the dock aisle box. Cooler: HORN at the strip door and the gap. Put each one in a green spot on the back wall.', count: true,
        check: () => { const n = L.ps.filter(p => !p.carried && COOL_EMPTY.some(k => placedIn(p, CSLOTS[k], 1.0, H90, 0.32))).length; L.cnt = n; return n >= 2 && !T.carried; } },
      { t: 'Done! Back out of the spot and drive out of the cooler to the main aisle', hint: 'HORN at the gap and at the strip door.', ring: () => [47, 19], check: () => T.z > 16.5 },
      S_park('Out of the HORN boxes.'),
    ] },
];

// ---------- lesson flow ----------
function resetJack(x, z, h) {
  Object.assign(T, { x, z, h, v: 0, steer: 0, forkH: 0, glance: false, hornT: -99, carried: null, left: false, face: 1, w: 0 });
  lookAng = lookTarget(); camSnap = true;
}
function startLesson(n) {
  const d = LESSONS[n]; if (!d) return;
  CONES.length = 0; PEOPLE.length = 0;
  clearLessonPallets();
  while (LESSONG.children.length) LESSONG.remove(LESSONG.children[0]);
  slotMark.visible = false; clearAI();
  Object.assign(L, { n, def: d, on: true, done: false, step: 0, t0: now, flags: {}, inZone: new Set(), glT: 0, cnt: 0, timer: d.timer || 0, p: null, q: null, ps: null });
  MISTAKES.length = 0; for (const k in lastM) delete lastM[k]; showScore();
  $('tipBox').hidden = true; $('minus').hidden = true; $('msg').hidden = true; tipT = minusT = msgT = 0;
  resetJack(...d.start);
  if (d.setup) d.setup();
  L.steps = d.steps();
  $('timer').hidden = !d.timer;
  ['menu', 'start', 'done', 'mlist'].forEach(id => $(id).hidden = true);
  if (VOC.on) toggleVocab();
  setView('seat');
  for (let i = 0; i < HORN.length; i++) { const z = HORN[i]; if (T.x > z.x0 && T.x < z.x1 && T.z > z.z0 && T.z < z.z1) L.inZone.add(i); }
  TR.swing.visible = TR.pivot.visible = !!d.swing && n === 0;
  enterStep();
  try { history.replaceState(null, '', location.pathname + '?lesson=' + n + (testMode() ? '&mode=test' : '')); } catch (e) { }
}
function enterStep() { const s = L.steps[L.step]; if (s && s.onEnter) s.onEnter(); updGoal(); }
function updGoal() {
  const s = L.steps[L.step]; if (!s) return;
  $('goalStep').textContent = 'LESSON ' + L.n + ' · STEP ' + (L.step + 1) + ' OF ' + L.steps.length;
  $('goalText').textContent = s.count ? s.t.replace(/\(\d of 2\)/, '(' + (L.cnt || 0) + ' of 2)') : s.t;
  $('goalHint').textContent = s.hint || '';
}
function lessonTick(dt) {
  if (!L.on || L.done) return;
  const s = L.steps[L.step];
  if (L.flags.turn !== undefined) { L.flags.turn += Math.abs(wrapA(T.h - L.flags.lastH)); L.flags.lastH = T.h; }
  if (L.timer && s && s.count) { L.timer -= dt; $('timer').textContent = mmss(Math.max(0, L.timer)); if (L.timer <= 0) { finish(true); return; } }
  if (s && s.count) updGoal();
  if (s && s.check()) {
    if (s.done) s.done();
    L.step++; tickSound();
    if (L.step >= L.steps.length) { finish(false); return; }
    enterStep();
  }
  const s2 = L.steps[L.step];
  const rp = s2 && s2.ring ? s2.ring() : null;
  ring.visible = !!rp; if (rp) { ring.position.set(rp[0], 0, rp[1]); ring.getObjectByName('arrow').position.y = 2.4 + Math.sin(now * 4) * 0.25; }
}
function finish(timeUp) {
  L.done = true; ring.visible = false; slotMark.visible = false;
  const n = MISTAKES.length, serious = MISTAKES.some(m => m.serious);
  $('doneTitle').textContent = timeUp ? 'Time is up!' : 'Lesson ' + L.n + ' complete!';
  const v = $('doneVerdict');
  if (testMode()) { const pass = !timeUp && n <= 3 && !serious; v.hidden = false; v.className = pass ? 'pass' : 'fail'; v.textContent = pass ? 'PASS' : 'NOT YET'; }
  else v.hidden = true;
  let t = 'Time ' + mmss(now - L.t0) + ' · Points: ' + (n ? '−' + n : '0') + '.';
  if (L.def && L.def.timer) t += ' Pallets in the cooler: ' + (L.cnt || 0) + ' of 2.';
  if (serious) t += ' You hit a person: in real life a pallet jack can break bones. Slow down and give people room.';
  else if (!n) t += ' A clean run: no mistakes!';
  if (testMode()) t += ' PASS = 3 mistakes or fewer and nothing serious.';
  $('doneText').textContent = t;
  fillList($('doneList'));
  $('doneNext').hidden = L.n >= LESSONS.length - 1;
  $('done').hidden = false;
  if (!timeUp) { try { const d = JSON.parse(localStorage.getItem('jackReadyDone') || '{}'); d[L.n] = 1; localStorage.setItem('jackReadyDone', JSON.stringify(d)); } catch (e) { } }
}
function hornZoneAt(x, z) { return HORN.find(o => x > o.x0 && x < o.x1 && z > o.z0 && z < o.z1); }
function stepOff() {
  kgFlash('off');
  if (!L.on || L.done) return;
  const s = L.steps[L.step];
  const bad = [];
  if (!stopped()) bad.push(['STEPPED OFF MOVING', 'Stop completely before you step off the platform.']);
  if (T.carried) bad.push(['STEPPED OFF WITH A LOAD ON', 'Set the load down first. Never leave a loaded jack.']);
  if (T.forkH > 0.01) bad.push(['FORKS NOT LOWERED', 'Lower the forks all the way before you step off. People trip over raised forks.']);
  if (hornZoneAt(T.x, T.z)) bad.push(['PARKED IN AN INTERSECTION', 'Never park in an intersection, a doorway or in front of the strip door. People and other trucks need it.']);
  if (!s || !s.park) {
    if (bad.length) bad.forEach(b => mistake(b[0], b[1]));
    msg('Not finished yet: follow the goal at the top first.', 2.5); return;
  }
  if (bad.length) { bad.forEach(b => mistake(b[0], b[1])); msg('Fix it, then press STEP OFF again: ' + bad.map(b => b[0].toLowerCase()).join(', '), 3.5); return; }
  T.left = true; T.glance = false; msg('Jack parked: forks down, power off. You stepped off.', 2);
}

// ---------- cards: menu, start ----------
function openMenu() {
  const box = $('menuList'); box.innerHTML = '';
  let done = {}; try { done = JSON.parse(localStorage.getItem('jackReadyDone') || '{}'); } catch (e) { }
  LESSONS.forEach((d, i) => { const b = document.createElement('button'); b.className = 'item' + (done[i] ? ' done' : ''); b.innerHTML = '<b></b><span></span>'; b.firstChild.textContent = i + ' · ' + d.title; b.lastChild.textContent = d.blurb; b.onclick = () => openStart(i); box.appendChild(b); });
  $('menu').hidden = false;
}
let pendingLesson = 0;
function openStart(n) {
  pendingLesson = n; const d = LESSONS[n];
  $('menu').hidden = true; $('startTitle').textContent = 'Lesson ' + n + ': ' + d.title; $('startText').textContent = d.blurb;
  $('startGoals').textContent = (testMode() ? 'TEST mode: mistakes show on the finish card. PASS = 3 mistakes or fewer, nothing serious. ' : 'PRACTICE mode: each mistake shows a −1 and a tip. ') + 'Each mistake costs 1 point and you keep going.' + (d.timer ? ' You have ' + mmss(d.timer) + '.' : '');
  $('start').hidden = false;
}
$('goBtn').onclick = () => { startAudio(); startLesson(pendingLesson); };
$('startMenu').onclick = () => { $('start').hidden = true; openMenu(); };
$('menuClose').onclick = () => { $('menu').hidden = true; if (!L.on) openStart(0); };
$('lessonBtn').onclick = () => openMenu();
$('doneNext').onclick = () => openStart(Math.min(LESSONS.length - 1, L.n + 1));
$('doneAgain').onclick = () => startLesson(L.n);
$('doneMenu').onclick = () => { $('done').hidden = true; openMenu(); };
$('mistBtn').onclick = () => { fillList($('mlistOl')); $('mlist').hidden = false; };
$('mlistClose').onclick = () => { $('mlist').hidden = true; };
$('mlistRestart').onclick = () => startLesson(L.on ? L.n : 0);
$('unpause').onclick = () => togglePause(false);

// ---------- inputs: keyboard ----------
const keys = new Set();
const TOUCH = { thr: 0, brk: 0, steer: null, lift: 0, horn: false };
addEventListener('keydown', (e) => {
  if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  startAudio();
  const c = e.code;
  if (!$('start').hidden && (c === 'Enter' || c === 'Space')) { e.preventDefault(); $('goBtn').click(); return; }
  if (/^(Arrow|Space)/.test(c)) e.preventDefault();
  if (keys.has(c)) return; keys.add(c);
  keyAction(c);
});
addEventListener('keyup', (e) => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
function keyAction(c) {
  if (c === 'Escape') { toggleSettings(); return; }
  if (c === 'KeyP') { togglePause(); return; }
  if (c === 'KeyM') { $('mistBtn').click(); return; }
  if (paused) return;
  if (c === 'KeyT') toggleStance();
  else if (c === 'KeyV') cycleView();
  else if (c === 'KeyB') toggleGlance();
  else if (c === 'KeyG') toggleVocab();
  else if (c === 'KeyL') stepOff();
  else if (c === 'KeyH') hornPress();
}
function setStance(s) {
  if (s === SET.stance) return;
  SET.stance = s; saveSet(); L.flags.st = (L.flags.st || 0) + 1; kgFlash('stance');
  lookAng = lookTarget(); camSnap = true; paintStance(); clickSound();
  msg(s === 'R' ? 'RIGHT stance: you face the right side of the jack' : 'LEFT stance: you face the left side of the jack', 2);
}
function toggleStance() { setStance(SET.stance === 'R' ? 'L' : 'R'); }
function paintStance() { $('stanceBtn').innerHTML = 'STANCE: ' + SET.stance + '<kbd>T</kbd>'; $('stanceShow').textContent = SET.stance === 'R' ? 'RIGHT' : 'LEFT'; $('stL').classList.toggle('on', SET.stance === 'L'); $('stR').classList.toggle('on', SET.stance === 'R'); }
function toggleGlance() { kgFlash('glance'); T.glance = !T.glance; }
function hornPress() { kgFlash('horn'); T.hornT = now; }
function togglePause(v) { paused = v === undefined ? !paused : v; $('pauseCard').hidden = !paused; $('pauseBtn').classList.toggle('on', paused); if (paused) audioQuiet(); }

// ---------- inputs: touch ----------
function holdBtn(el, on, off) {
  const down = (e) => { e.preventDefault(); startAudio(); try { el.setPointerCapture(e.pointerId); } catch (er) { } el.classList.add('on'); on(e); };
  const up = () => { el.classList.remove('on'); off(); };
  el.addEventListener('pointerdown', down); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
}
holdBtn($('brakeBtn'), () => TOUCH.brk = 1, () => TOUCH.brk = 0);
holdBtn($('hornBtn'), () => { TOUCH.horn = true; hornPress(); }, () => TOUCH.horn = false);
{ // the throttle slider = the twist grip: slide up for forks first, down for power unit first; let go = slow down
  const g = $('thrBtn'), f = $('thrFill');
  const set = (e) => { const r = g.getBoundingClientRect(); let v = ((r.top + r.height / 2) - e.clientY) / (r.height / 2 - 18); v = clamp(v, -1, 1); TOUCH.thr = Math.abs(v) < 0.12 ? 0 : v; };
  g.addEventListener('pointerdown', (e) => { e.preventDefault(); startAudio(); try { g.setPointerCapture(e.pointerId); } catch (er) { } g._on = true; set(e); });
  g.addEventListener('pointermove', (e) => { if (g._on) set(e); });
  const up = () => { TOUCH.thr = 0; g._on = false; }; g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up); g.addEventListener('lostpointercapture', up);
  TOUCH.paint = () => { const v = I.thr, h = Math.abs(v) * 50; f.style.height = h + '%'; f.style.top = v >= 0 ? (50 - h) + '%' : '50%'; f.classList.toggle('pw', v < 0); };
}
document.querySelectorAll('#hyd button').forEach(b => { const h = b.dataset.h; holdBtn(b, () => { TOUCH.lift = h === 'up' ? 1 : -1; }, () => { TOUCH.lift = 0; }); });
$('glanceBtn').addEventListener('click', () => { startAudio(); toggleGlance(); });
{ const w = $('wheelWrap'); let a0 = 0, s0 = 0, act = false;
  const ang = (e) => { const r = w.getBoundingClientRect(); return Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))); };
  w.addEventListener('pointerdown', (e) => { if (e.target.closest('#hornBtn')) return; e.preventDefault(); startAudio(); try { w.setPointerCapture(e.pointerId); } catch (er) { } act = true; a0 = ang(e); s0 = TOUCH.steer ?? T.steer; });
  w.addEventListener('pointermove', (e) => { if (!act) return; let d = wrapA(ang(e) - a0); TOUCH.steer = clamp(s0 + d / (150 * DEG), -1, 1); a0 = ang(e); s0 = TOUCH.steer; });
  const up = () => { act = false; TOUCH.steer = null; }; w.addEventListener('pointerup', up); w.addEventListener('pointercancel', up); }
$('stanceBtn').onclick = () => { startAudio(); toggleStance(); };
$('stL').onclick = () => setStance('L'); $('stR').onclick = () => setStance('R');
$('viewBtn').onclick = () => cycleView();
$('lookBtn').onclick = () => toggleGlance();
$('vocabBtn').onclick = () => toggleVocab();
$('leaveBtn').onclick = () => stepOff();

// ---------- tilt steering (phones) ----------
const TILT = window.Tilt || null, HAP = window.Haptics || null, PD = window.PhoneDrive || null;
if (PD) { PD.init({ mode: 'twoway', fwdLabel: '▲ FORKS<br>FIRST', revLabel: 'POWER<br>FIRST ▼', turnSwap: true }); PD.buildSettings($('pdBox')); }
function tiltOn() { try { return !!(TILT && TILT.read().on); } catch (e) { return false; } }
function hap(n) { try { if (HAP && HAP.enabled()) HAP.play(n); } catch (e) { } }
(function setupTilt() {
  const b = $('tiltBtn'); b.hidden = true; if (!TILT) { $('tiltBox').hidden = true; }
  if (TILT) try { TILT.buildPanel($('tiltBox'), { title: 'TILT TO STEER', help: 'Hold the phone sideways like a steering wheel and turn it. Tap 0 to set straight. The brake and fork buttons stay on the screen.' }); } catch (e) { }
  const v = $('vibBtn'); if (!HAP) { v.hidden = true; return; }
  const pv = () => { v.textContent = 'VIBRATION: ' + (HAP.enabled() ? 'ON' : 'OFF'); v.classList.toggle('on', HAP.enabled()); };
  v.onclick = () => { HAP.setEnabled(!HAP.enabled()); pv(); }; pv();
})();

// ---------- game controller (USB or Bluetooth) ----------
// The browser Gamepad API, auto-detected ('standard' layout: Xbox / PlayStation / most others).
// Left stick = steer, RT = forks first, LT = power unit first, B = brake, right stick up / down = raise / lower,
// A = horn, X = glance, Y = view, LB = stance, D-pad right = step off, Back = vocab, Start = pause.
const PAD = { on: false, id: '', prev: [], active: false, steer: 0, thr: 0, brk: 0, lift: 0, horn: false };
const DZ = (v, z = 0.15) => Math.abs(v) < z ? 0 : (v - Math.sign(v) * z) / (1 - z);
function padName(id) { return /xbox|xinput/i.test(id) ? 'Xbox controller' : /054c|dualshock|dualsense|playstation|wireless controller/i.test(id) ? 'PlayStation controller' : (id.replace(/\(.*?\)/g, '').trim() || 'Game controller'); }
function getPad() { const ps = navigator.getGamepads ? navigator.getGamepads() : []; for (const g of ps || []) if (g && g.connected) return g; return null; }
addEventListener('gamepadconnected', (e) => { msg('Controller connected: ' + padName(e.gamepad.id), 3); });
addEventListener('gamepaddisconnected', () => { PAD.active = false; msg('Controller disconnected. Keyboard and screen controls are back.', 3); });
function padPoll() {
  const gp = getPad(); PAD.on = !!gp; $('lPad').hidden = !gp;
  if (!gp) { PAD.active = false; return; }
  PAD.id = gp.id; const ax = gp.axes || [], b = gp.buttons || [];
  const val = (i) => b[i] ? (typeof b[i] === 'object' ? (b[i].value || (b[i].pressed ? 1 : 0)) : b[i]) : 0;
  const down = (i) => val(i) > 0.5;
  const edge = (i, fn) => { if (down(i) && !PAD.prev[i]) fn(); };
  PAD.steer = DZ(ax[0] || 0); PAD.thr = val(7) - val(6); PAD.brk = down(1) ? 1 : 0;
  PAD.lift = -DZ(ax[3] || 0, 0.25); PAD.horn = down(0);
  const cardOpen = !$('start').hidden;
  if (cardOpen) { edge(0, () => $('goBtn').click()); edge(9, () => $('goBtn').click()); }
  else {
    edge(0, () => hornPress()); edge(2, () => keyAction('KeyB')); edge(3, () => keyAction('KeyV')); edge(4, () => keyAction('KeyT'));
    edge(15, () => keyAction('KeyL')); edge(8, () => keyAction('KeyG')); edge(9, () => keyAction('KeyP'));
  }
  if (PAD.steer || Math.abs(PAD.thr) > 0.05 || PAD.brk || PAD.lift || b.some(x => x && x.pressed)) PAD.active = true;
  PAD.prev = b.map((x, i) => down(i));
  if (!$('setPanel').hidden) {
    const bt = b.map((x, i) => x && x.pressed ? i : null).filter(x => x !== null);
    $('padTest').innerHTML = '<b></b><br>Steer <b>' + PAD.steer.toFixed(2) + '</b> · throttle <b>' + Math.round(PAD.thr * 100) + '%</b> · brake <b>' + (PAD.brk ? 'ON' : 'off') + '</b> · forks <b>' + PAD.lift.toFixed(2) + '</b><br>Buttons pressed: <b>' + (bt.length ? bt.join(', ') : 'none') + '</b><br><small>' + ax.map((v, i) => '<span>axis ' + i + ': ' + (+v).toFixed(2) + '</span>').join(' ') + '</small>';
    $('padTest').firstChild.textContent = padName(gp.id) + (gp.mapping === 'standard' ? ' · standard layout' : ' · not a standard layout (buttons may differ)');
  }
}

// combine keyboard, touch, tilt and the controller
function readInputs(dt) {
  const k = (c) => keys.has(c), fast = k('ShiftLeft') || k('ShiftRight');
  let thr = (k('KeyW') ? (fast ? 1 : 0.6) : 0) - (k('KeyS') ? (fast ? 1 : 0.6) : 0);
  if (TOUCH.thr) thr = TOUCH.thr;
  let brk = Math.max(k('Space') ? 1 : 0, TOUCH.brk);
  let st = null, src = 'kb';
  const kd = (k('KeyD') ? 1 : 0) - (k('KeyA') ? 1 : 0);
  if (kd) st = kd;
  if (TOUCH.steer !== null) { st = TOUCH.steer; src = 'direct'; }
  if (tiltOn() && TOUCH.steer === null && !kd) { try { const ps = PD ? PD.steer() : null; st = clamp(ps !== null ? ps : TILT.read().steer, -1, 1); src = 'direct'; } catch (e) { } }
  // pj2 THROTTLE SLIDER (left edge, phones): up = forks first, down = power unit first; let go and it springs back
  if (PD && PD.sliderOn()) { const sl = PD.throttle(); if (sl.v) thr = sl.v; }
  let lift = (k('ArrowUp') ? 1 : 0) - (k('ArrowDown') ? 1 : 0) || TOUCH.lift;
  let horn = k('KeyH') || TOUCH.horn;
  if (PAD.active) {
    if (PAD.steer) { st = PAD.steer; src = 'direct'; }
    if (Math.abs(PAD.thr) > 0.03) thr = PAD.thr; brk = Math.max(brk, PAD.brk); if (PAD.lift) lift = PAD.lift; horn = horn || PAD.horn;
  }
  if (OVR) { if (OVR.thr !== undefined) thr = OVR.thr; if (OVR.brk !== undefined) brk = OVR.brk; if (OVR.steer !== undefined) { st = OVR.steer; src = 'direct'; } if (OVR.lift !== undefined) lift = OVR.lift; if (OVR.horn) horn = true; }
  if (horn) T.hornT = now;
  Object.assign(I, { thr, brk, lift, horn, steerIn: st !== null && Math.abs(st) > 0.05 });
  let target = st;
  if (target === null) target = SET.centre === 'on' ? 0 : T.steer;
  const rate = src === 'direct' ? 4.5 : (target === 0 && kd === 0 ? 2.4 : 1.8);
  T.steer += clamp(target - T.steer, -rate * dt, rate * dt);
}

// ---------- physics step ----------
function step(dt) {
  if (paused) return;
  now += dt;
  if (!L.on || L.done) { readInputs(dt); return; }
  readInputs(dt);
  const loaded = !!T.carried;
  // which way am I going (the head turns to look that way)
  if (I.thr > 0.05) T.face = 1; else if (I.thr < -0.05) T.face = -1; else if (Math.abs(T.v) > 0.1) T.face = Math.sign(T.v);
  // drive: the twist grip sets a target speed; let go and it slows by itself (like a real electric jack)
  const turnCut = 1 - 0.7 * Math.min(1, Math.abs(T.steer));         // it slows down by itself on a sharp turn
  const vt = I.thr * (I.thr > 0 ? VMAX_F : VMAX_P) * turnCut;
  const acc = loaded ? 0.9 : 1.2;
  if (Math.abs(I.thr) > 0.02) {
    if (T.v * I.thr < 0 && Math.abs(T.v) > 0.03) { const d = 2.5 * dt; T.v = Math.abs(T.v) <= d ? 0 : T.v - Math.sign(T.v) * d; }   // twist the other way = plugging brake
    else { const d = clamp(vt - T.v, -2.0 * dt, acc * dt); T.v += d; }
  } else { const d = 1.5 * dt; T.v = Math.abs(T.v) <= d ? 0 : T.v - Math.sign(T.v) * d; }
  if (I.brk > 0) { const d = I.brk * 3.5 * dt; T.v = Math.abs(T.v) <= d ? 0 : T.v - Math.sign(T.v) * d; }
  T.v = clamp(T.v, -VMAX_P, VMAX_F);
  const delta = T.steer * DMAX;
  const w = clamp(Math.abs(T.v) * Math.tan(delta) / WB, -WMAX, WMAX);
  T.w = w;
  const nx = { x: T.x + T.v * Math.cos(T.h) * dt, z: T.z + T.v * Math.sin(T.h) * dt, h: T.h + w * dt, forkH: T.forkH };
  if (T.v !== 0 || w !== 0) {
    const r = checkPose(nx);
    for (const ch of r.cones) knockCone(ch.c, ch.part, Math.abs(w) > 0.15);
    if (r.hit) {
      const swing = Math.abs(w) > 0.15 && (r.hit.part === 'forks' || r.hit.part === 'load');
      const title = swing ? (r.hit.part === 'load' ? 'LOAD' : 'FORKS') + ' SWUNG INTO ' + r.hit.thing : r.hit.title;
      if (r.hit.kind === 'coach' && !swing) {   // the forks touched the pallet face, not the pockets: say why (a point only if it was a real bump)
        if (Math.abs(T.v) > 0.9) mistake(title, r.hit.why); else coachTip(r.hit.why);
        hap('bump');
      } else if (r.hit.kind !== 'soft') { mistake(title, swing ? SWING_WHY : r.hit.why); hap('bump'); if (r.hit.kind === 'person') r.hit.obj.hit = true; bumpSound(); }
      T.v = 0; T.w = 0;
    } else { T.x = nx.x; T.z = nx.z; T.h = wrapA(nx.h); }
  }
  forks(dt);
  rules(dt);
  updatePeople(dt);
  updateAI(dt);
  lessonTick(dt);
}
function forks(dt) {
  const p = T.carried;
  if (I.lift) {
    let nh = clamp(T.forkH + I.lift * (I.lift > 0 ? 0.09 : 0.12) * dt, 0, FORK_MAX);
    if (p && nh < LIFT_OFF) { setDown(p); }
    // can't raise the forks into the bottom of a pallet you're not lined up with
    if (!T.carried && I.lift > 0) {
      for (const q of PALLETS) {
        if (q.carried) continue;
        const pk = pocketOK(q, T, true);
        if (pk.depth > 0.05 && Math.abs(pk.lz) < 0.7) {
          if (q.fixed) { if (nh > POCKET_MAX) { nh = Math.min(nh, POCKET_MAX); if (!msgT) msg('Leave that pallet where it is', 1.5); } }
          else if (pk.ok && pk.depth > 0.3 && nh >= LIFT_OFF) { pickUp(q, pk); break; }
          else if (!pk.ok) nh = Math.min(nh, POCKET_MAX);
        }
      }
    }
    T.forkH = nh;
  }
  if (T.carried) T.carried.y = Math.max(0, T.forkH - LIFT_OFF);
  T.hyd = !!I.lift && T.forkH > 0 && T.forkH < FORK_MAX;
}
function pickUp(q, pk) {
  q.carried = true; q.lc = pk.lx - FACE; q.lat = pk.lz;
  if (pk.depth < 0.9) mistake('FORKS NOT ALL THE WAY IN', 'Drive the forks all the way under the pallet (until it touches the backrest) before you lift. Short forks can tip the pallet or break boards.');
  TR.forks.add(q.mesh);
  q.mesh.position.set(q.lc + FACE, -LIFT_OFF, q.lat); q.mesh.rotation.set(0, 0, 0);
  T.carried = q; hap('tap');
  msg('Load: ' + q.w + ' kg (this jack: ' + CAP + ' kg max)', 1.6);
}
function setDown(q) {
  const [cx, cz] = toWorld(T, FACE + q.lc, q.lat);
  q.carried = false; q.x = cx; q.z = cz; q.y = 0; q.h = T.h;
  LESSONG.add(q.mesh); placeMesh(q);
  T.carried = null;
  msg('Pallet on the floor', 1.2);
}
function knockCone(c, part, swing) {
  c.down = true; c.mesh.rotation.z = H90 * (Math.random() < 0.5 ? 1 : -1); c.mesh.rotation.y = Math.random() * 3; c.mesh.position.y = 0.17;
  if (swing && part !== 'body') mistake('FORKS SWUNG INTO A CONE', SWING_WHY);
  else mistake('HIT A CONE', 'Cones mark where the jack must not go. Slow down and steer earlier.');
}

// ---------- the other jack (AI driver) ----------
function updateAI(dt) {
  if (!AI.on) return;
  if (AI.i >= AI.path.length - 1) { clearAI(); AI.gone = true; return; }
  const b = AI.path[AI.i + 1], dx = b[0] - AI.x, dz = b[1] - AI.z, d = Math.hypot(dx, dz);
  if (d < 0.4) { AI.i++; return; }
  const want = Math.atan2(dz, dx), dh = wrapA(want - AI.h);
  const nh = AI.h + clamp(dh, -1.0 * dt, 1.0 * dt);
  const spd = AI.speed * (Math.abs(dh) > 0.4 ? 0.5 : 1);
  const nx = { x: AI.x + Math.cos(nh) * spd * dt, z: AI.z + Math.sin(nh) * spd * dt, h: nh };
  // it looks ahead along its way: 1.2 m while driving; once it has stopped for you it waits until 3.5 m ahead is clear
  // (so it doesn't creep after you while you back up)
  const mine = jackPolys(T);
  let near = false;
  for (let dd = 0; dd <= 1.2 && !near; dd += 0.4) { const q = { x: nx.x + Math.cos(nh) * dd, z: nx.z + Math.sin(nh) * dd, h: nh }; near = aiPolys(q).some(A => mine.some(B => sat(A, B) || polyGap(A, B) < 0.15)); }
  // once it has stopped for you, it waits until you are out of its lane (all the way to its next turn), so it doesn't
  // creep after you while you back up to the wide spot
  if (!near && AI.blockT > 0) { const lane = rectPoly(AI, REAR, Math.min(d, 16) + TIP, -0.56, 0.56); near = mine.some(B => sat(lane, B)); }
  if (near) {
    AI.blockT += dt; AI.beepT -= dt; AI.v = 0;
    if (AI.beepT <= 0 && AI.blockT > 0.6) { AI.beepT = 2.5; beep(520, 0, 0.18, 0.05); beep(520, 0.25, 0.18, 0.05); if (!testMode()) msg('BEEP BEEP: the other jack can\'t get by!', 1.8); }
    if (AI.blockT > 2.5 && !L.flags.aiTip) { L.flags.aiTip = true; tipNote('LET IT PASS', 'Two loaded jacks can\'t pass in the narrow hallway. Back up (S) to the WIDE SPOT, pull in all the way and stop. Then it can go by.'); }
  } else {
    AI.blockT = 0; AI.x = nx.x; AI.z = nx.z; AI.h = nh; AI.v = spd;
  }
  // passed you: its fork end is well past your platform end along the hallway
  if (!AI.passed && L.n === 3) { const [lx] = toLocal(AI, T.x, T.z); if (AI.x - T.x > 3.2 || lx < -3.4) AI.passed = true; }
  AIJ.root.position.set(AI.x, 0, AI.z); AIJ.root.rotation.y = -AI.h;
  AIJ.op.rotation.y = -H90; AIJ.dw.rotation.y = 0;
}
function polyGap(A, B) { let m = 1e9; for (const p of A) m = Math.min(m, polyDist(B, p[0], p[1])); for (const p of B) m = Math.min(m, polyDist(A, p[0], p[1])); return m; }

// ---------- the safety rules (checked every step) ----------
function zoneLimit() { if (T.z > 40.2 || T.z < 14) return LIM_SLOW; return LIM; }
function rules(dt) {
  const sp = Math.abs(T.v);
  // speed
  const lim = zoneLimit();
  if (sp > lim + 0.12) { T.spT = (T.spT || 0) + dt; if (T.spT > 1.5) mistake('SPEEDING', 'Walking speed or slower: ' + Math.round(lim * 3.6) + ' km/h here. A loaded jack takes a long way to stop, and the forks swing fast on a turn.'); } else T.spT = 0;
  // the pallet must be off the floor when you move it
  if (T.carried && T.carried.y < 0.025 && sp > 0.3) { T.dragT = (T.dragT || 0) + dt; if (T.dragT > 0.6) mistake('DRAGGING THE PALLET', 'Raise the forks until the pallet is clear of the floor (about 8 cm or more) before you move. Dragging breaks pallets and floors.'); } else T.dragT = 0;
  // look where you are going
  if (T.glance && sp > 0.4) { L.glT += dt; if (L.glT > 1.2) mistake('NOT LOOKING WHERE YOU ARE GOING', 'Your head turns toward the way the jack is going. Glance the other way only when you are stopped, or for a moment.'); } else L.glT = 0;
  // horn at every intersection, doorway and the strip door
  for (let i = 0; i < HORN.length; i++) {
    const z = HORN[i], inside = T.x > z.x0 && T.x < z.x1 && T.z > z.z0 && T.z < z.z1;
    if (inside && !L.inZone.has(i)) { L.inZone.add(i); if (sp > 0.15 && now - T.hornT > HORN_OK) mistake('NO HORN AT AN INTERSECTION', 'Slow down and sound the horn before every intersection and doorway (the yellow HORN boxes) so people and other trucks around the corner know you are coming. This one: ' + z.name + '.'); }
    else if (!inside) L.inZone.delete(i);
  }
  // people close by
  if (sp > 0.45) { const ps = jackPolys(T); for (const pe of PEOPLE) if (ps.some(P => polyDist(P, pe.x, pe.z) < 0.9)) mistake('TOO CLOSE TO A PERSON', pe.phones ? 'That worker has headphones on and can\'t hear you. Stop and let them pass, with lots of room.' : 'Keep well away from people walking. Slow down, sound the horn, stop and let them pass.'); }
  // fork swing warning: will the forks or the load hit something in the next half second of this turn?
  if (Math.abs(T.w) > 0.2 && !msgT) {
    const ahead = { x: T.x + T.v * Math.cos(T.h) * 0.5, z: T.z + T.v * Math.sin(T.h) * 0.5, h: T.h + T.w * 0.5, forkH: T.forkH };
    const r = checkPose(ahead);
    if ((r.hit && r.hit.kind !== 'soft' && (r.hit.part === 'forks' || r.hit.part === 'load')) || r.cones.some(c => c.part !== 'body')) msg('Watch the fork swing!', 1.0);
  }
}

// ---------- the strip door (plastic strips swing when something pushes through) ----------
let stripSoundT = 0;
function updateStrips(dt) {
  const polys = jackPolys(T).map(P => ({ P, cz: P.reduce((s, q) => s + q[1], 0) / 4 }));
  if (AI.on) for (const P of aiPolys()) polys.push({ P, cz: P.reduce((s, q) => s + q[1], 0) / 4 });
  let any = false;
  for (const s of STRIPS) {
    const seg = [[s.x - 0.15, s.z - 0.04], [s.x + 0.15, s.z - 0.04], [s.x + 0.15, s.z + 0.04], [s.x - 0.15, s.z + 0.04]];
    let push = 0;
    for (const o of polys) if (sat(seg, o.P)) { push = T.v !== 0 ? -Math.sign(T.v * Math.sin(T.h)) : (o.cz < 14 ? 1 : -1); break; }
    for (const pe of PEOPLE) if (Math.abs(pe.x - s.x) < 0.35 && Math.abs(pe.z - s.z) < 0.35) push = pe.z < 14 ? 1 : -1;
    if (push) { const target = 1.25 * push; s.va += (target - s.a) * 30 * dt; s.va *= Math.exp(-8 * dt); if (!s.touch) any = true; s.touch = true; }
    else { s.va += -s.a * 14 * dt; s.va *= Math.exp(-2.2 * dt); s.touch = false; }
    s.a = clamp(s.a + s.va * dt, -1.4, 1.4);
    s.pv.rotation.x = s.a;
  }
  stripSoundT -= dt;
  if (any && stripSoundT <= 0) { stripSoundT = 0.5; flapSound(); if (L.on && !L.flags.stripMsg && !testMode()) { L.flags.stripMsg = true; msg('Pushing through the strip door: you can\'t see what is on the other side!', 2.6); } }
}

// ---------- camera views ----------
const VIEWS = ['seat', 'chase', 'overhead'];
let viewMode = 'seat', lookAng = 0;
const camPos = new THREE.Vector3(), camTgt = new THREE.Vector3();
function setView(v) { viewMode = v; $('viewBtn').innerHTML = 'VIEW: ' + (v === 'seat' ? 'PLATFORM' : v.toUpperCase()) + '<kbd>V</kbd>'; camSnap = true; }
function cycleView() { kgFlash('view'); setView(VIEWS[(VIEWS.indexOf(viewMode) + 1) % VIEWS.length]); }
let camSnap = true;
// the head: you face the side of the jack (stance), and turn your head toward where you are going
function lookTarget() {
  const side = SET.stance === 'R' ? 1 : -1, f = T.glance ? -T.face : T.face;
  return f > 0 ? side * 14 * DEG : side * (180 - 14) * DEG;
}
function updateCamera(dt) {
  TR.root.updateMatrixWorld(true);
  const F = new THREE.Vector3(Math.cos(T.h), 0, Math.sin(T.h)), P = new THREE.Vector3(T.x, 0, T.z);
  let pos, tgt, up = new THREE.Vector3(0, 1, 0);
  lookAng += clamp(lookTarget() - lookAng, -3.2 * dt, 3.2 * dt);
  TR.op.visible = viewMode !== 'seat' || VOC.on;
  TR.op.rotation.y = -(SET.stance === 'R' ? 1 : -1) * H90;
  if (VOC.on) {
    const k = innerHeight < 520 ? 0.85 : 1;
    pos = TR.root.localToWorld(new THREE.Vector3(1.0, 2.5 * k, -4.4 * k)); tgt = TR.root.localToWorld(new THREE.Vector3(0.85, 0.45, 0));
  } else if (viewMode === 'seat') {
    const side = SET.stance === 'R' ? 1 : -1;
    pos = TR.root.localToWorld(new THREE.Vector3(-0.2, 1.75, side * 0.3));   // you lean out a little to see past the power unit
    const a = T.h + lookAng, dirv = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
    tgt = pos.clone().add(dirv.multiplyScalar(4)).add(new THREE.Vector3(0, -1.05, 0));
  } else if (viewMode === 'chase') {
    const f = T.face, c = P.clone().add(F.clone().multiplyScalar(0.9));
    pos = c.clone().add(F.clone().multiplyScalar(-5.8 * f)).add(new THREE.Vector3(0, 3.4, 0)); tgt = c.clone().add(F.clone().multiplyScalar(1.2 * f)).add(new THREE.Vector3(0, 0.5, 0));
  } else {
    pos = new THREE.Vector3(T.x + F.x * 0.9, 16, T.z + F.z * 0.9 + 0.01); tgt = new THREE.Vector3(T.x + F.x * 0.9, 0, T.z + F.z * 0.9); up = new THREE.Vector3(0, 0, -1);
  }
  const k = camSnap || (viewMode === 'seat' && !VOC.on) ? 1 : 1 - Math.exp(-6 * dt);
  camPos.lerp(pos, k); camTgt.lerp(tgt, k); camSnap = false;
  camera.position.copy(camPos); camera.up.copy(up); camera.lookAt(camTgt);
  $('lookBadge').hidden = !T.glance || VOC.on;
  // cold and hazy inside the cooler
  const cold = inCooler(camera.position.x, camera.position.z) && viewMode !== 'overhead';
  const fc = cold ? BG_COLD : BG_WARM; scene.background.lerp(fc, 1 - Math.exp(-4 * dt)); scene.fog.color.copy(scene.background);
  scene.fog.near += ((cold ? 1.5 : 80) - scene.fog.near) * (1 - Math.exp(-4 * dt)); scene.fog.far += ((cold ? 26 : 240) - scene.fog.far) * (1 - Math.exp(-4 * dt));
  $('coolBadge').hidden = !inCooler(T.x, T.z) || !L.on;
}

// ---------- VOCAB labels ----------
const VOC = { on: false, els: [] };
const VOCAB = [
  ['Forks', 'forks', [1.3, 0.1, -0.24], '', 'The two long arms that slide all the way under the pallet. They lift only about 17 cm.'],
  ['Load wheels', 'body', [TIP - 0.2, 0.05, -0.3], '', 'Small wheels near the fork tips. They carry the weight of the load and roll on the floor.'],
  ['Load backrest', 'body', [0.97, 1.36, -0.3], '', 'The grill behind the forks. The pallet goes in until it touches it.'],
  ['Power unit', 'body', [0.72, 0.62, -0.41], '', 'The box with the battery and the motor, between the platform and the forks.'],
  ['Control handle', 'body', [0.3, 1.36, -0.2], 'ctl', 'The handle you hold. Its twist grip is the throttle: twist one way = forks first (W), the other way = power unit first (S), let go = it slows down. The horn button (H) and the raise / lower buttons are on it too.'],
  ['Emergency disconnect', 'body', [0.6, 1.1, -0.3], 'ctl', 'The red knob. Push it to cut all power if the jack won\'t stop.'],
  ['Operator platform', 'body', [-0.43, 1.18, -0.38], '', 'You ride standing SIDEWAYS here, facing the left or the right side (your stance).'],
  ['Drive / steer wheel = pivot', 'body', [0.02, 0.16, -0.42], '', 'Right under the platform. It drives AND steers the jack, so the jack pivots under your feet.'],
  ['Pivot point', null, null, 'idea', 'The red dot: the jack turns about this spot under your feet. Everything out front swings around it.'],
  ['Fork swing', 'root', [0.6, 0.05, -(TIP + 0.07)], 'idea', 'The orange circle: how far the fork tips sweep when you turn. A pallet on the forks sweeps even wider. Leave room!'],
];
function toggleVocab() {
  kgFlash('vocab');
  VOC.on = !VOC.on; $('vocabBtn').classList.toggle('on', VOC.on);
  $('vocabLayer').hidden = !VOC.on; $('gloss').hidden = !VOC.on;
  TR.swing.visible = TR.pivot.visible = VOC.on || (L.on && L.n === 0);
  document.body.classList.toggle('vocabOn', VOC.on); vocabOffset();
  if (VOC.on && !VOC.els.length) {
    for (const v of VOCAB) { const d = document.createElement('div'); d.className = 'vl ' + v[3]; d.textContent = v[0]; if (!v[1]) d.hidden = true; $('vocabLayer').appendChild(d); VOC.els.push(d); }
    $('gloss').innerHTML = '<h3>VOCAB (G to hide)</h3>' + VOCAB.map(v => '<p><b>' + v[0] + ':</b> ' + v[4] + '</p>').join('');
  }
  camSnap = true;
}
function vocabOffset() {
  const w = innerWidth, h = innerHeight;
  if (VOC.on) { const g = $('gloss').getBoundingClientRect(); camera.setViewOffset(w, h, -Math.round((g.right + 8) / 2), 0, w, h); } else camera.clearViewOffset();
}
addEventListener('resize', () => vocabOffset());
function updateVocab() {
  if (!VOC.on) return;
  const w = innerWidth, h = innerHeight, parts = { forks: TR.forks, body: TR.body, root: TR.root };
  VOCAB.forEach((v, i) => {
    if (!v[1]) return;
    const p = parts[v[1]].localToWorld(new THREE.Vector3(...v[2])).project(camera);
    const el = VOC.els[i]; if (p.z > 1) { el.style.display = 'none'; return; }
    el.style.display = ''; el.style.left = ((p.x + 1) / 2 * w) + 'px'; el.style.top = ((1 - p.y) / 2 * h - 14) + 'px';
  });
}

// ---------- jack visuals ----------
function updateJack(dt) {
  TR.root.position.set(T.x, 0, T.z); TR.root.rotation.y = -T.h;
  TR.dw.rotation.y = -T.steer * DMAX * (T.face >= 0 ? 1 : -1);
  TR.dwm.children[0].rotation.y += T.v * dt / 0.13;
  TR.tiller.rotation.y = -T.steer * 0.35;
  TR.forks.position.y = T.forkH;
  TR.beacon.material.color.setHex(Math.sin(now * 9) > 0 ? 0xffa000 : 0x553300);
}

// ---------- KEY GUIDE (only the keys this lesson uses; a row lights up while you use it) ----------
const KG = {
  fwd: ['W', 'Drive forks first', 'RT', '▲ FORKS'], rev: ['S', 'Drive power unit first', 'LT', '▼ POWER'], fast: ['Shift', 'Faster (with W / S)', '(press harder)', '(slide further)'],
  brake: ['Space', 'Brake', 'B', 'BRAKE'], steer: ['A / D', 'Steer', 'Left stick', 'Wheel'], lift: ['↑ / ↓', 'Raise / lower forks', 'Right stick ↑↓', 'RAISE / LOWER'],
  horn: ['H', 'Horn', 'A', 'HORN'], glance: ['B', 'Glance other way', 'X', 'GLANCE'], view: ['V', 'View', 'Y', 'VIEW'], stance: ['T', 'Stance left / right', 'LB', 'STANCE'],
  vocab: ['G', 'Vocab labels', 'Back', 'VOCAB'], off: ['L', 'Step off', 'D-pad →', 'STEP OFF'],
};
const KG_SETS = [
  ['stance', 'horn', 'lift', 'fwd', 'rev', 'brake', 'steer', 'glance', 'view', 'off'],
  ['lift', 'fwd', 'rev', 'brake', 'steer', 'view', 'off'],
  ['fwd', 'brake', 'steer', 'horn', 'view', 'off'],
  ['fwd', 'rev', 'brake', 'steer', 'horn', 'lift', 'view', 'off'],
  ['fwd', 'rev', 'brake', 'steer', 'lift', 'horn', 'view', 'off'],
  ['fwd', 'rev', 'fast', 'brake', 'steer', 'lift', 'horn', 'view', 'off'],
  ['fwd', 'rev', 'fast', 'brake', 'steer', 'lift', 'horn', 'view', 'off'],
  ['fwd', 'rev', 'fast', 'brake', 'steer', 'lift', 'horn', 'view', 'off'],
];
const kgT = {};
function kgFlash(id) { kgT[id] = performance.now(); }
let kgDev = '', kgLesson = -1;
function kgRender() {
  const coarse = matchMedia('(pointer: coarse)').matches, dev = PAD.on ? 'pad' : coarse ? 'phone' : 'key';
  if (dev === kgDev && kgLesson === L.n) return; kgDev = dev; kgLesson = L.n;
  $('kgDev').textContent = dev === 'pad' ? '(controller)' : dev === 'phone' ? '(screen buttons)' : '';
  $('kgRows').innerHTML = (KG_SETS[L.n] || KG_SETS[0]).map(id => { const k = KG[id]; const main = dev === 'pad' ? k[2] : dev === 'phone' ? k[3] : k[0];
    const other = dev === 'key' ? '🎮 ' + k[2] : dev === 'pad' ? k[0] : ''; return '<div class="kr" data-k="' + id + '"><b>' + main + '</b><span>' + k[1] + '</span><small>' + other + '</small></div>'; }).join('');
}
function kgTick() {
  const show = SET.keys === 'on' && L.on && !L.done;
  $('keyGuide').hidden = !show; $('keysBtn').classList.toggle('on', SET.keys === 'on'); $('keysSet').textContent = 'KEY GUIDE: ' + (SET.keys === 'on' ? 'ON' : 'OFF');
  if (!show) return; kgRender();
  const t = performance.now(), live = { fwd: I.thr > 0.02, rev: I.thr < -0.02, fast: Math.abs(I.thr) > 0.8, brake: I.brk > 0.02, steer: I.steerIn, lift: !!I.lift, horn: now - T.hornT < 0.25, glance: T.glance };
  for (const el of $('kgRows').children) { const id = el.dataset.k; el.classList.toggle('hit', !!live[id] || t - (kgT[id] || -1e9) < 400); }
}
function toggleKeys() { SET.keys = SET.keys === 'on' ? 'off' : 'on'; saveSet(); kgDev = ''; }
$('keysBtn').onclick = () => toggleKeys();
$('keysSet').onclick = () => toggleKeys();

// ---------- dash / UI ----------
let uiT = 0;
function updateUI(dt) {
  if (minusT > 0) { minusT -= dt; if (minusT <= 0) $('minus').hidden = true; }
  if (tipT > 0) { tipT -= dt; if (tipT <= 0) $('tipBox').hidden = true; }
  if (msgT > 0) { msgT -= dt; if (msgT <= 0) { msgT = 0; $('msg').hidden = true; } }
  kgTick(); document.body.classList.toggle('tipOn', !$('tipBox').hidden);
  TOUCH.paint();
  uiT -= dt; if (uiT > 0) return; uiT = 0.08;
  $('spd').textContent = (Math.abs(T.v) * 3.6).toFixed(1);
  $('limitSign').textContent = Math.round(zoneLimit() * 3.6);
  const tr = $('travel'); tr.textContent = T.face > 0 ? '▲ FORKS FIRST' : '▼ POWER UNIT FIRST'; tr.classList.toggle('pw', T.face < 0);
  $('forkShow').textContent = T.forkH < 0.005 ? 'DOWN' : Math.round(T.forkH * 100) + ' cm up';
  $('loadShow').textContent = T.carried ? T.carried.w + ' kg' + (T.carried.y < 0.025 ? ' ⚠ on floor' : '') : 'none';
  $('lHorn').className = now - T.hornT < HORN_OK && L.on ? 'ok' : '';
  $('lookBtn').classList.toggle('on', T.glance); $('glanceBtn').classList.toggle('on', T.glance);
  document.body.classList.toggle('testMode', testMode()); $('testBadge').hidden = !testMode();
}

// ---------- sound (Web Audio; starts on the first key or tap; silent when the page is hidden or closed) ----------
const AU = { ctx: null };
function startAudio() {
  if (AU.ctx && AU.ctx.state === 'suspended') audioResume();
  if (AU.ctx || SET.sound !== 'on' || document.hidden) return;
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(); AU.ctx = c;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
    AU.eng = c.createGain(); AU.eng.gain.value = 0; lp.connect(AU.eng); AU.eng.connect(c.destination);
    AU.o1 = c.createOscillator(); AU.o1.type = 'sawtooth'; AU.o1.frequency.value = 120; AU.o1.connect(lp); AU.o1.start();   // electric motor whine
    AU.hyd = c.createGain(); AU.hyd.gain.value = 0; AU.hyd.connect(c.destination);
    const hl = c.createBiquadFilter(); hl.type = 'bandpass'; hl.frequency.value = 700; hl.connect(AU.hyd);
    AU.o2 = c.createOscillator(); AU.o2.type = 'sawtooth'; AU.o2.frequency.value = 180; AU.o2.connect(hl); AU.o2.start();   // pump
    AU.horn = c.createGain(); AU.horn.gain.value = 0; AU.horn.connect(c.destination);
    AU.h1 = c.createOscillator(); AU.h1.type = 'square'; AU.h1.frequency.value = 470;
    const hf = c.createBiquadFilter(); hf.type = 'lowpass'; hf.frequency.value = 1600; AU.h1.connect(hf); hf.connect(AU.horn); AU.h1.start();
  } catch (e) { AU.ctx = null; }
}
function audioQuiet() { if (!AU.ctx) return; try { AU.eng.gain.value = 0; AU.hyd.gain.value = 0; AU.horn.gain.value = 0; } catch (e) { } }
// Silence it when the page is hidden, close it when the page goes away (Rory: Road Ready kept playing after closing).
function audioStop(close) {
  const c = AU.ctx; if (!c) return;
  audioQuiet();
  if (close) { try { AU.o1.stop(); AU.o2.stop(); AU.h1.stop(); } catch (e) { } try { c.close(); } catch (e) { } AU.ctx = null; }
  else if (c.state === 'running') c.suspend().catch(() => { });
}
function audioResume() { if (AU.ctx && !document.hidden && AU.ctx.state === 'suspended') AU.ctx.resume().catch(() => { }); }
document.addEventListener('visibilitychange', () => { if (document.hidden) audioStop(false); else audioResume(); });
addEventListener('pagehide', () => audioStop(true));
addEventListener('beforeunload', () => audioStop(true));
document.querySelectorAll('a[href]').forEach(a => a.addEventListener('click', () => audioStop(true)));
function soundTick() {
  if (!AU.ctx || document.hidden || AU.ctx.state !== 'running') return;
  const run = L.on && !L.done && !paused && SET.sound === 'on';
  const t = AU.ctx.currentTime, sp = Math.abs(T.v);
  AU.eng.gain.setTargetAtTime(run && (sp > 0.02 || Math.abs(I.thr) > 0.02) ? 0.02 + 0.025 * sp : 0, t, 0.08);
  AU.o1.frequency.setTargetAtTime(110 + 140 * sp, t, 0.1);
  AU.hyd.gain.setTargetAtTime(run && T.hyd ? 0.03 : 0, t, 0.05);
  AU.o2.frequency.setTargetAtTime(I.lift > 0 ? 220 : 160, t, 0.1);
  AU.horn.gain.setTargetAtTime(run && now - T.hornT < 0.12 ? 0.07 : 0, t, 0.02);
}
function beep(f, t0, dur, vol = 0.05, type = 'square') {
  const a = AU.ctx; if (!a || SET.sound !== 'on' || document.hidden) return;
  const o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.value = f; g.gain.value = vol; o.connect(g); g.connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur);
}
const clickSound = () => beep(1600, 0, 0.02, 0.03);
const tickSound = () => { beep(660, 0, 0.08, 0.04, 'sine'); beep(990, 0.09, 0.1, 0.04, 'sine'); };
const bumpSound = () => beep(90, 0, 0.18, 0.12, 'sawtooth');
function flapSound() {
  const a = AU.ctx; if (!a || SET.sound !== 'on' || document.hidden) return;
  const n = a.createBuffer(1, a.sampleRate * 0.35, a.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3) * (0.6 + 0.4 * Math.sin(i / 300));
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); f.type = 'bandpass'; f.frequency.value = 1400; g.gain.value = 0.12; s.buffer = n; s.connect(f); f.connect(g); g.connect(a.destination); s.start();
}

// ---------- settings panel ----------
function toggleSettings() { const p = $('setPanel'); p.hidden = !p.hidden; $('setBtn').classList.toggle('on', !p.hidden); }
$('setBtn').onclick = (e) => { e.stopPropagation(); toggleSettings(); };
document.addEventListener('pointerdown', (e) => { const p = $('setPanel'); if (!p.hidden && !p.contains(e.target) && !e.target.closest('#setBtn')) { p.hidden = true; $('setBtn').classList.remove('on'); } });
function paintSet() {
  $('modeBtn').textContent = 'MODE: ' + (testMode() ? 'TEST' : 'PRACTICE'); $('modeBtn').classList.toggle('on', testMode());
  $('soundBtn').textContent = 'SOUND: ' + (SET.sound === 'on' ? 'ON' : 'OFF');
  $('centreBtn').textContent = 'SELF-CENTRING STEERING: ' + (SET.centre === 'on' ? 'ON' : 'OFF');
  paintStance();
}
$('modeBtn').onclick = () => { SET.mode = testMode() ? 'practice' : 'test'; saveSet(); paintSet(); updateUI(1); msg('Mode: ' + SET.mode.toUpperCase() + '. Restart the lesson for a fresh score.', 2.5); };
$('soundBtn').onclick = () => { SET.sound = SET.sound === 'on' ? 'off' : 'on'; saveSet(); paintSet(); if (SET.sound === 'on') startAudio(); else audioQuiet(); };
$('centreBtn').onclick = () => { SET.centre = SET.centre === 'on' ? 'off' : 'on'; saveSet(); paintSet(); };
$('pauseBtn').onclick = () => togglePause();
$('buildShow').textContent = BUILD;
paintSet();

// ---------- main loop ----------
let last = performance.now(), acc = 0;
function frame(t) {
  requestAnimationFrame(frame);
  let dt = Math.min(0.05, (t - last) / 1000); last = t;
  padPoll();
  if (!JACK.manual) { acc += dt; while (acc >= 1 / 60) { step(1 / 60); acc -= 1 / 60; } }
  updateJack(dt); updateStrips(dt); updateCamera(dt); updateUI(dt); soundTick(); updateVocab();
  renderer.render(scene, camera);
  forkCam();
}
// ---------- FORK CAMERA (copied from Lift Ready fl2) ----------
// From the platform the power unit hides the fork tips. A small picture shows the fork tips and the pallet pockets
// whenever the forks are empty and low and a pallet is close in front of them.
const fcam = new THREE.PerspectiveCamera(72, 16 / 9, 0.03, 40);
function forkCam() {
  let near = false;
  if (L.on && !L.done && !VOC.on && !T.carried && T.forkH < 0.06 && viewMode === 'seat' && T.face > 0 && !T.glance) for (const p of PALLETS) {
    if (p.carried || p.fixed) continue; const [lx, lz] = toLocal(T, p.x, p.z); if (lx > 1.2 && lx < 6.5 && Math.abs(lz) < 1.6) { near = true; break; }
  }
  $('fcLabel').hidden = !near; if (!near) return;
  const el = $('fcLabel').getBoundingClientRect(), H = innerHeight;
  const w = Math.round(el.width), h = Math.round(el.height - 18), x = Math.round(el.left), y = Math.round(H - el.bottom);
  TR.forks.updateMatrixWorld(true);
  fcam.position.copy(TR.forks.localToWorld(new THREE.Vector3(FACE + 0.06, 0.26, 0)));
  fcam.lookAt(TR.forks.localToWorld(new THREE.Vector3(FACE + 2.6, 0.0, 0)));
  fcam.aspect = w / h; fcam.updateProjectionMatrix();
  renderer.setScissorTest(true); renderer.setScissor(x, y, w, h); renderer.setViewport(x, y, w, h);
  renderer.render(scene, fcam);
  renderer.setScissorTest(false); renderer.setViewport(0, 0, innerWidth, innerHeight);
}

// ---------- test hook ----------
// JACK.lesson(n) starts lesson n at once. JACK.input({thr, brk, steer, lift, horn}) holds inputs (null = off).
// JACK.step(n, dt) runs n physics steps right away (JACK.manual = true stops the real-time loop).
// JACK.state() returns the jack, the lesson step and the mistakes. JACK.key('KeyT') presses a key action.
const JACK = window.JACK = {
  manual: false,
  lesson: (n) => { startAudio(); startLesson(n); return JACK.state(); },
  input: (o) => { OVR = o; },
  step: (n = 1, dt = 1 / 60) => { for (let i = 0; i < n; i++) step(dt); updateJack(dt); updateStrips(dt); return JACK.state(); },
  key: (c) => keyAction(c),
  teleport: (x, z, h) => { T.x = x; T.z = z; if (h !== undefined) T.h = h; T.v = 0; },
  set: (o) => Object.assign(T, o),
  state: () => ({ x: T.x, z: T.z, h: T.h, v: T.v, w: T.w, steer: T.steer, face: T.face, forkH: T.forkH, glance: T.glance, stance: SET.stance, carried: T.carried ? T.carried.id : null,
    lesson: L.n, step: L.step, steps: L.steps.length, stepText: L.steps[L.step] ? L.steps[L.step].t : '', done: L.done, left: T.left, cnt: L.cnt,
    mistakes: MISTAKES.map(m => m.title), view: viewMode, vocab: VOC.on, pad: PAD.on, now }),
  pallets: () => PALLETS.filter(p => !p.stat).map(p => ({ id: p.id, x: p.x, z: p.z, h: p.h, y: p.y, w: p.w, carried: p.carried, fixed: p.fixed })),
  pallet: (k) => { const p = k === 'p' ? L.p : k === 'q' ? L.q : L.ps && L.ps[k]; return p ? { id: p.id, x: p.x, z: p.z, h: p.h, y: p.y, carried: p.carried } : null; },
  pocket: (k) => { const p = k === 'p' ? L.p : k === 'q' ? L.q : L.ps && L.ps[k]; return p ? pocketOK(p, T) : null; },
  ai: () => ({ on: AI.on, x: AI.x, z: AI.z, h: AI.h, v: AI.v, blockT: AI.blockT, passed: AI.passed, gone: AI.gone }),
  strips: () => STRIPS.map(s => +s.a.toFixed(2)),
  view: (v) => setView(v),
  vocab: () => toggleVocab(),
  leave: () => stepOff(),
  check: (dx = 0, dz = 0, dh = 0) => { const r = checkPose({ x: T.x + dx, z: T.z + dz, h: T.h + dh, forkH: T.forkH }); return r.hit ? { kind: r.hit.kind, title: r.hit.title, part: r.hit.part } : null; },
  mlog: () => MISTAKES.map(m => [m.title, +m.t.toFixed(1), +m.x.toFixed(2), +m.z.toFixed(2)]),
  lessons: LESSONS.length - 1,
  goStep: (k) => { L.step = k; enterStep(); return JACK.state(); },
  slots: () => COOL_EMPTY.map(k => CSLOTS[k]),
  people: () => PEOPLE.map(p => [+p.x.toFixed(2), +p.z.toFixed(2), p.phones, +p.wait.toFixed(2)]),
  freezePeople: () => PEOPLE.forEach(p => p.speed = 0),
  hornZones: () => HORN.map(h => [h.name, h.x0, h.z0, h.x1, h.z1]),
};

// ---------- start ----------
flushBatch();
updateJack(0);
const qs = new URLSearchParams(location.search).get('lesson'), qn = qs === null ? -1 : +qs;
if (qn >= 0 && qn < LESSONS.length) openStart(qn); else openMenu();
requestAnimationFrame(frame);
