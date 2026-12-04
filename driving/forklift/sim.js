// ==========================================================
//  LIFT READY - FORKLIFT SIMULATOR - F1 (build fl-1)  ·  fl-9 Dec 4 2026: START STEPS key notes on laptops, arrows again on every new lesson
//  Rory: "Put a forklift. You do a forklift, and it steers. Might be a little weird."
//  The big idea for students: REAR-WHEEL STEERING. The front (drive) wheels stay straight and the
//  BACK wheels steer, so the back of the truck (the counterweight) swings OUT, the opposite way to a car.
//  It turns very tight, so you must watch the tail.
//
//  Built like Road Ready (driving/road-ready/): three.js, a SETTINGS panel, PRACTICE / TEST modes,
//  each mistake costs 1 point and you keep going (MISTAKES list), sound that goes quiet when the page is
//  hidden or closed, a "Test new build" badge (build.json + buildcheck.js), phone touch + tilt, and a
//  USB / Bluetooth game controller (same auto-detect idea as flight/sim.js).
//
//  Coordinates: metres. x = east, z = south, y = up. The warehouse is x 0..60, z 0..40; the trailer is
//  outside the south wall at dock door 1 (x 38..41).
//  Truck pose: P = the middle of the FRONT (drive) axle on the floor, heading h. Forward F = (cos h, sin h),
//  right Rt = (-sin h, cos h). Local truck coords: +x toward the forks, +z to the right.
//  Rear-wheel steering kinematics: P moves along F; yaw rate w = v * tan(delta) / WB (delta = rear wheel
//  angle; + = the driver turns the wheel right). The rear end then moves sideways by -2.05 * w: the tail
//  swings out.
//  Simplified: one truck, no ramps, flat dock plate, simple stability numbers (see stability()).
//  Test hook: window.FORK (see the end of this file).
//
//  fl3 (Rory, Dec 1 2026, after driving fl2: "no depth perception, I can't tell how close I am to the rack"):
//   - GREEN FORK LASER (T): a line on whatever is straight ahead of the forks at fork height + the distance from the
//     fork tips on the dash (real trucks have fork-mounted lasers).
//   - FORK CAMERA has AUTO / ON / OFF (Y). BIRD'S-EYE inset from above the truck (U), like a car's 360 camera.
//   - LOOK LEFT / RIGHT beside you (, and .): tap = glance, two taps = turn right round; the head comes back by itself.
//   - FORK HEIGHT GAUGE on the dash with a green band (first beam, 160 cm) and a blue band (second beam, 320 cm);
//     the rack beams carry matching colour tags. "Level" chip says when the pallet clears a beam.
//   - BACK-WHEEL picture on the dash: steering while stopped only turns the back wheels (normal for a forklift).
//  fl4 (Rory, Dec 2 2026): phones get the shared /assets/phonedrive.js: THROTTLE SLIDER down the left edge (up = forward,
//   down = reverse, springs back to stop), TURN TO STEER (hold the phone like a steering wheel) and the 0 button (zero).
// ==========================================================
import * as THREE from 'three';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const DEG = Math.PI / 180;
const wrapA = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
const BUILD = window.RR_BUILD || 'fl';
const G = 9.81;

// ---------- settings (remembered) ----------
const SKEY = 'liftReadySet';
const SET = Object.assign({ sound: 'on', centre: 'on', mode: 'practice', pad: 'auto', keys: 'on', laser: 'on', fcam: 'auto', bird: 'off' }, (() => { try { return JSON.parse(localStorage.getItem(SKEY) || '{}'); } catch (e) { return {}; } })());
if (/[?&]mode=test\b/.test(location.search)) SET.mode = 'test';
if (/[?&]mode=practice\b/.test(location.search)) SET.mode = 'practice';
function saveSet() { try { localStorage.setItem(SKEY, JSON.stringify(SET)); } catch (e) { } }
const testMode = () => SET.mode === 'test';

// ---------- truck numbers ----------
const WB = 1.5;                 // wheelbase: front axle x = 0, steer axle x = -1.5
const DMAX = 72 * DEG;          // rear wheel angle at full lock (a real counterbalance truck turns about this far)
const REAR = -2.05, FACE = 0.62, FORKLEN = 1.07, HALFW = 0.5;   // back of the counterweight, fork face, fork length, half the width
const TIP = FACE + FORKLEN;     // fork tips (local x)
const VMAX_F = 3.4, VMAX_R = 2.8;   // about 12 and 10 km/h
const LIM = 8 / 3.6, LIM_SLOW = 5 / 3.6;
const CAP = 1800, CAP_LC = 0.5, MRATED = CAP * (CAP_LC + FACE);   // capacity plate: 1800 kg at a 500 mm load centre
const M_TRUCK = 3000;
const FORK_MAX = 4.4;

// ---------- renderer / scene ----------
const view = $('view');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
view.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x2b2f36);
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

// ---------- the warehouse ----------
// fl3: rack level colours (match the fork height gauge on the dash): first beam green, second beam blue
const LEVEL_COL = (y) => y < 2.4 ? 0x22c55e : 0x3b82f6;
function beamTags(r, put) {     // a coloured tag on the aisle face of every beam, in the middle of each bay
  const zf = r.face === 'n' ? r.z0 - 0.012 : r.z1 + 0.012;
  for (let i = 0; i < r.ups.length - 1; i++) { const cx = (r.ups[i] + r.ups[i + 1]) / 2; for (const y of r.beams) put(cx - 0.2, y - 0.11, Math.min(zf, zf + 0.0), cx + 0.2, y - 0.01, zf + 0.01, LEVEL_COL(y)); }
}
// floor: one canvas texture with the painted lines (32 px per metre)
const PX = 24, FW = 60, FD = 54;     // floor covers z 0..54 (the trailer area outside is drawn too)
const PALLETS = [];   // every pallet (lesson pallets + the ones stored in the north racks)
let pid = 0;
const OBST = [];    // full-height boxes: { x0, x1, z0, z1, kind, title }
const RACKS = [];   // racks: { x0, x1, z0, z1, face: 'n'|'s', ups: [x...], beams: [y...] }
const HORN = [];    // STOP + HORN boxes at blind corners
function wall(x0, z0, x1, z1, title = 'HIT THE WALL', c = 0x8d939b, h = 7) { OBST.push({ x0, x1, z0, z1, kind: 'wall', title }); sbox(x0, 0, z0, x1, h, z1, c); }
(function buildWorld() {
  const cv = document.createElement('canvas'); cv.width = FW * PX; cv.height = FD * PX;
  const g = cv.getContext('2d');
  const R = (x0, z0, x1, z1, c) => { g.fillStyle = c; g.fillRect(x0 * PX, z0 * PX, (x1 - x0) * PX, (z1 - z0) * PX); };
  const L = (x0, z0, x1, z1, c, w = 0.1, dash) => { g.strokeStyle = c; g.lineWidth = w * PX; g.setLineDash(dash ? dash.map(d => d * PX) : []); g.beginPath(); g.moveTo(x0 * PX, z0 * PX); g.lineTo(x1 * PX, z1 * PX); g.stroke(); g.setLineDash([]); };
  const B = (x0, z0, x1, z1, c, w = 0.1) => { g.strokeStyle = c; g.lineWidth = w * PX; g.strokeRect(x0 * PX, z0 * PX, (x1 - x0) * PX, (z1 - z0) * PX); };
  const T = (s, x, z, c = '#fff', size = 0.9, rot = 0) => { g.save(); g.translate(x * PX, z * PX); g.rotate(rot); g.fillStyle = c; g.font = '900 ' + (size * PX) + 'px system-ui, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 0); g.restore(); };
  R(0, 0, FW, FD, '#9a9b98');
  // concrete slab joints
  for (let x = 6; x < FW; x += 6) L(x, 0, x, 40, 'rgba(0,0,0,.12)', 0.03);
  for (let z = 6; z < 40; z += 6) L(0, z, FW, z, 'rgba(0,0,0,.12)', 0.03);
  R(0, 40, FW, FD, '#5f6a5a');     // outside (yard)
  R(37.6, 40, 41.4, 53.2, '#444');   // under the trailer
  // main aisle (east-west)
  L(0, 15, 60, 15, '#f2c200', 0.12); L(0, 19, 60, 19, '#f2c200', 0.12);
  for (let x = 4; x < 58; x += 12) { T('MAIN AISLE · 8 km/h', x + 3, 17, '#f2c200', 0.7); }
  // cross aisle at the west end of the rack aisles
  L(25, 0.3, 25, 15, '#f2c200', 0.12);
  // walkway (green) with a crosswalk over the main aisle
  R(0.5, 19.6, 59, 21, '#2f8f4e'); L(0.5, 19.6, 59, 19.6, '#fff', 0.08); L(0.5, 21, 59, 21, '#fff', 0.08);
  for (let x = 3; x < 58; x += 9) T('🚶 WALKWAY', x, 20.3, '#eafff0', 0.75);
  for (let z = 15.2; z < 19.5; z += 0.6) R(22, z, 24, z + 0.32, '#f4f4f4');
  // training floor (west)
  T('TRAINING AREA', 13, 23.2, 'rgba(255,255,255,.55)', 1.2);
  T('TRAINING AREA', 13, 1.6, 'rgba(255,255,255,.55)', 1.2);
  // parking
  for (const x of [4.5, 8, 11.5]) B(x, 33.6, x + 3, 38.4, '#fff', 0.1);
  T('FORKLIFT', 8, 32.6, '#fff', 0.8); T('PARKING', 8, 39.2, '#fff', 0.7);
  // receiving + dock
  B(32, 31.5, 48, 38.6, '#f2c200', 0.12); T('RECEIVING', 40, 30.8, '#f2c200', 0.9);
  L(38, 37.6, 41, 37.6, '#f2c200', 0.15); T('DOCK 1', 39.5, 38.9, '#fff', 0.6); T('DOCK 2', 47.5, 38.9, '#fff', 0.6);
  R(38, 39.6, 41, 40.6, '#6b6f73');            // dock plate
  for (let x = 38.1; x < 41; x += 0.5) L(x, 39.6, x + 0.3, 40.6, '#f2c200', 0.08);
  // training rack: floor slots
  for (let i = 0; i < 6; i++) B(40.1 + i * 1.35, 26.9, 41.3 + i * 1.35, 28.1, 'rgba(255,255,255,.6)', 0.04);
  // STOP + HORN boxes (blind corners)
  const horn = (x0, z0, x1, z1, rot = 0) => {
    HORN.push({ x0, x1, z0, z1 }); g.save(); g.beginPath(); g.rect(x0 * PX, z0 * PX, (x1 - x0) * PX, (z1 - z0) * PX); g.clip();
    for (let s = -20; s < 30; s += 0.6) L(x0 + s, z0, x0 + s + (z1 - z0), z1, 'rgba(242,194,0,.55)', 0.15);
    g.restore(); B(x0, z0, x1, z1, '#f2c200', 0.12); T('STOP · HORN', (x0 + x1) / 2, (z0 + z1) / 2, '#111', 0.62, rot);
  };
  horn(26.8, 2.4, 30, 6.0, -Math.PI / 2); horn(26.8, 8.8, 30, 12.4, -Math.PI / 2);
  horn(37.4, 25.6, 39.8, 29.8, -Math.PI / 2); horn(48.3, 25.6, 50.7, 29.8, -Math.PI / 2);
  T('5 km/h', 28.4, 7.4, '#fff', 0.6, -Math.PI / 2); T('5 km/h', 28.4, 13.6, '#fff', 0.6, -Math.PI / 2);
  // trailer floor
  R(38.25, 40.4, 40.75, 52.4, '#7b5a3c');
  for (let x = 38.35; x < 40.75; x += 0.3) L(x, 40.4, x, 52.4, 'rgba(0,0,0,.18)', 0.02);
  T('5 km/h', 39.5, 41.4, '#fff', 0.5);
  const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 8;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(FW, FD), new THREE.MeshLambertMaterial({ map: tex }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(FW / 2, 0, FD / 2); scene.add(floor);
  // outside the yard
  const yard = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), mat(0x4b5546)); yard.rotation.x = -Math.PI / 2; yard.position.set(30, -0.02, 20); scene.add(yard);

  // walls (with dock door 1 open, dock door 2 closed)
  wall(-0.3, -0.3, 60.3, 0); wall(-0.3, 0, 0, 40); wall(60, 0, 60.3, 40);
  wall(-0.3, 40, 38, 40.3); wall(41, 40, 60.3, 40.3);
  sbox(38, 4.2, 40, 41, 7, 40.3, 0x8d939b);                  // over the door
  sbox(37.85, 0, 39.95, 38, 4.2, 40.35, 0xf2c200); sbox(41, 0, 39.95, 41.15, 4.2, 40.35, 0xf2c200);
  sbox(46, 0, 39.9, 49, 4, 40, 0x6f7780);                    // dock 2 (closed roll-up door)
  for (let y = 0.3; y < 4; y += 0.3) sbox(46, y, 39.88, 49, y + 0.03, 39.9, 0x59606a);
  sbox(39.2, 4.3, 39.85, 39.8, 4.6, 39.95, 0x22c55e);        // dock light: green = the trailer is chocked and the plate is down
  sign(['DOCK 1', 'GREEN = SAFE TO ENTER'], 2.2, 0.55, 39.5, 5.0, 39.84, 0, { bg: '#123', fg: '#9f9', w: 512, h: 128 });
  // office block (a blind corner)
  wall(14, 32, 26, 40, 'HIT THE OFFICE WALL', 0xb9b3a4, 3.2);
  sign(['OFFICE · LUNCH ROOM'], 5, 0.7, 20, 2.6, 31.98, Math.PI, { bg: '#1e3a5f', w: 512, h: 72 });
  for (let x = 15; x < 26; x += 2.2) sbox(x, 1.1, 31.97, x + 1.4, 2.2, 31.99, 0x8ec5e8);
  // battery charger at the parking spots
  sbox(5, 0, 39.3, 13.5, 1.4, 39.95, 0x3b4b5c); OBST.push({ x0: 5, x1: 13.5, z0: 39.3, z1: 40, kind: 'wall', title: 'HIT THE CHARGER' });
  sign(['BATTERY CHARGING'], 3, 0.4, 9, 1.65, 39.28, Math.PI, { bg: '#7c2d12', w: 512, h: 70 });
  // trailer (outside dock door 1)
  OBST.push({ x0: 38.0, x1: 38.25, z0: 40.3, z1: 52.6, kind: 'wall', title: 'HIT THE TRAILER WALL' });
  OBST.push({ x0: 40.75, x1: 41.0, z0: 40.3, z1: 52.6, kind: 'wall', title: 'HIT THE TRAILER WALL' });
  OBST.push({ x0: 38.0, x1: 41.0, z0: 52.4, z1: 52.7, kind: 'wall', title: 'HIT THE TRAILER WALL' });
  sbox(38.0, 0, 40.3, 38.25, 2.8, 52.6, 0xdfe3e8); sbox(40.75, 0, 40.3, 41.0, 2.8, 52.6, 0xdfe3e8);
  sbox(38.0, 0, 52.4, 41.0, 2.8, 52.7, 0xd0d4da); sbox(38.0, 2.8, 40.3, 41.0, 2.9, 52.7, 0xc7ccd3);
  for (const z of [48.5, 49.8]) for (const x of [37.7, 41.0]) sbox(x, -0.6, z - 0.5, x + 0.3, 0.1, z + 0.5, 0x1f1f1f);   // trailer wheels (under the floor)
  for (const x of [37.35, 41.35]) sbox(x, -0.02, 47.7, x + 0.3, 0.25, 47.95, 0xf2c200);     // wheel chocks
  // ceiling lights (just looks)
  for (let x = 6; x < 60; x += 12) for (let z = 5; z < 40; z += 10) sbox(x - 1.2, 7.6, z - 0.15, x + 1.2, 7.7, z + 0.15, 0xfff6d8);
  // racks (blue uprights, orange beams): rows A, B (back to back) and C in the north, the training rack T in the middle
  function rack(x0, x1, z0, z1, face, bays, fill) {
    const ups = []; for (let i = 0; i <= bays; i++) ups.push(x0 + i * (x1 - x0) / bays);
    const r = { x0, x1, z0, z1, face, ups, beams: [1.6, 3.2], name: '' }; RACKS.push(r);
    for (const u of ups) { sbox(u - 0.05, 0, z0, u + 0.05, 4.6, z0 + 0.08, 0x1e4fa3); sbox(u - 0.05, 0, z1 - 0.08, u + 0.05, 4.6, z1, 0x1e4fa3);
      for (let y = 0.4; y < 4.5; y += 0.9) sbox(u - 0.02, y, z0, u + 0.02, y + 0.05, z1, 0x1e4fa3); }
    for (const y of r.beams) { sbox(x0, y - 0.12, z0, x1, y, z0 + 0.08, 0xf07c1b); sbox(x0, y - 0.12, z1 - 0.08, x1, y, z1, 0xf07c1b); }
    beamTags(r, (a, b, c, d, e, f, col) => sbox(a, b, c, d, e, f, col));
    const back = face === 'n' ? z1 : z0;
    sbox(x0, 0, back + (face === 'n' ? 0.25 : -0.29), x1, 4.6, back + (face === 'n' ? 0.29 : -0.25), 0x51606f);   // mesh back guard
    for (const u of ups) sbox(u - 0.03, 0, Math.min(back, back + (face === 'n' ? 0.27 : -0.27)), u + 0.03, 0.08, Math.max(back, back + (face === 'n' ? 0.27 : -0.27)), 0x1e4fa3);
    if (fill) for (let b = 0; b < bays; b++) for (const lv of [0, 1.6, 3.2]) for (const s of [0.7, 2.0]) {
      if (Math.random() < 0.38) continue;
      const cx = ups[b] + s, cz = (z0 + z1) / 2; staticPallet(cx, cz, lv, 0.4 + Math.random() * 0.8);
    }
    return r;
  }
  rack(30, 57, 1.0, 2.1, 's', 10, true); rack(30, 57, 6.3, 7.4, 'n', 10, true); rack(30, 57, 7.4, 8.5, 's', 10, true); rack(30, 57, 12.7, 13.8, 'n', 10, true);
  const rt = rack(40, 48.1, 27.0, 28.1, 'n', 3, false); rt.name = 'training';
  sign(['TRAINING RACK', 'BEAMS 1.6 m · 3.2 m'], 3.2, 0.7, 44, 4.95, 26.98, Math.PI, { bg: '#1e3a5f', w: 512, h: 112 });
  sign(['RACK MAX 1000 kg PER LEVEL'], 2.6, 0.3, 44, 4.42, 26.96, Math.PI, { bg: '#f2c200', fg: '#111', w: 512, h: 60 });
  // aisle-end signs
  sign(['AISLE 1'], 1.6, 0.45, 29.95, 5.2, 4.2, -Math.PI / 2, { bg: '#1e3a5f', w: 256, h: 72 });
  sign(['AISLE 2'], 1.6, 0.45, 29.95, 5.2, 10.6, -Math.PI / 2, { bg: '#1e3a5f', w: 256, h: 72 });
  // convex mirrors at the blind corners (just looks)
  for (const [x, z] of [[30.3, 2.4], [30.3, 12.5], [39.7, 27.0], [48.4, 27.0]]) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 8, 0, Math.PI), mat(0xd9e6f2)); m.position.set(x, 3.0, z); m.rotation.y = Math.PI; scene.add(m); }
})();

// ---------- pallets ----------
// A pallet is 1.2 m long (the forks go in along its length) and 1.0 m wide, 0.15 m tall. Two fork pockets.
function palletMesh(loadH, kind) {
  const g = new THREE.Group();
  // fl2 (Rory: "there's no space under the pallets"): 3 stringers run the way the forks go in, so both ends have two OPEN
  // fork pockets from the floor up to 13 cm. Bottom boards run under the stringers only (nothing across the pockets).
  for (const [z, w] of [[-0.47, 0.06], [0, 0.08], [0.47, 0.06]]) { box(1.2, 0.11, w, 0x8a6a3e, 0, 0.075, z, g); box(1.2, 0.02, w + 0.04, 0xa88452, 0, 0.01, z, g); }
  for (let i = 0; i < 7; i++) box(0.1, 0.022, 1.0, 0xc9a26a, -0.55 + i * 0.183, 0.139, 0, g);   // top deck boards
  { const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 0.96), new THREE.MeshBasicMaterial({ color: 0x1c1a17 })); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.004; g.add(sh); }   // shadow under the deck: the pockets read as dark openings
  if (loadH > 0) {
    if (kind === 'drum') { for (const x of [-0.29, 0.29]) for (const z of [-0.25, 0.25]) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, loadH, 14), mat(0x1d4ed8)); d.position.set(x, 0.15 + loadH / 2, z); g.add(d); } }
    else if (kind === 'steel') { box(1.1, loadH, 0.9, 0x7a8592, 0, 0.15 + loadH / 2, 0, g); box(1.12, 0.03, 0.04, 0xd9a400, 0, 0.15 + loadH * 0.6, 0.46, g); }
    else { box(1.15, loadH, 0.96, 0xc69a5d, 0, 0.15 + loadH / 2, 0, g); box(1.16, 0.06, 0.97, 0xd8b37a, 0, 0.15 + loadH * 0.52, 0, g); box(0.04, loadH + 0.01, 0.97, 0xa9814a, 0, 0.15 + loadH / 2, 0, g); }
  }
  return g;
}
function makePallet(o) {
  const p = Object.assign({ id: ++pid, x: 0, z: 0, h: 0, ah: 0, y: 0, w: 600, loadH: 0.9, kind: 'box', carried: false, lc: 0.6, lat: 0, tag: '' }, o);
  p.mesh = palletMesh(p.loadH, p.kind); scene.add(p.mesh); placeMesh(p); PALLETS.push(p); return p;
}
function placeMesh(p) { if (p.carried) return; p.mesh.position.set(p.x, p.y, p.z); p.mesh.rotation.set(0, -p.h, 0); }
function staticPallet(x, z, y, loadH) {   // stored in the north racks: batched boxes + a collision record
  sbox(x - 0.6, y, z - 0.5, x + 0.6, y + 0.15, z + 0.5, 0x9c7a4c);
  sbox(x - 0.55, y + 0.15, z - 0.46, x + 0.55, y + 0.15 + loadH, z + 0.46, [0xc69a5d, 0xb98c50, 0x6b7c93, 0xd4c3a0][Math.floor(Math.random() * 4)]);
  PALLETS.push({ id: ++pid, x, z, h: Math.PI / 2, y, w: 500, loadH, kind: 'box', carried: false, stat: true });
}
function clearLessonPallets() { for (let i = PALLETS.length - 1; i >= 0; i--) { const p = PALLETS[i]; if (!p.stat) { if (p.mesh) p.mesh.parent && p.mesh.parent.remove(p.mesh); PALLETS.splice(i, 1); } } }

// ---------- cones and lesson markings ----------
const CONES = [];
const coneGeo = new THREE.ConeGeometry(0.17, 0.62, 12);
function cone(x, z) {
  const g = new THREE.Group(); const c = new THREE.Mesh(coneGeo, mat(0xff6a00)); c.position.y = 0.33; g.add(c);
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.03, 0.4), mat(0x222222)); b.position.y = 0.015; g.add(b);
  const s = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.08, 12), mat(0xffffff)); s.position.y = 0.42; g.add(s);
  g.position.set(x, 0, z); LESSONG.add(g); const o = { x, z, mesh: g, down: false }; CONES.push(o); return o;
}
const LESSONG = new THREE.Group(); scene.add(LESSONG);
function floorBox(x0, z0, x1, z1, c, label, fill = 0.22) {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: fill, depthWrite: false });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), m); p.rotation.x = -Math.PI / 2; p.position.set((x0 + x1) / 2, 0.012, (z0 + z1) / 2); g.add(p);
  const lm = mat(c);
  for (const [w, d, x, z] of [[x1 - x0, 0.08, (x0 + x1) / 2, z0], [x1 - x0, 0.08, (x0 + x1) / 2, z1], [0.08, z1 - z0, x0, (z0 + z1) / 2], [0.08, z1 - z0, x1, (z0 + z1) / 2]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.01, d), lm); b.position.set(x, 0.015, z); g.add(b);
  }
  if (label) { const s = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(2.6, x1 - x0 + 0.6), 0.45), new THREE.MeshBasicMaterial({ map: textTex([label], { fg: '#fff', w: 512, h: 90 }), transparent: true, depthWrite: false })); s.rotation.x = -Math.PI / 2; s.position.set((x0 + x1) / 2, 0.02, z0 - 0.35); g.add(s); }
  LESSONG.add(g); return g;
}
function floorLine(x0, z0, x1, z1, c, w = 0.1) {
  const len = Math.hypot(x1 - x0, z1 - z0), b = new THREE.Mesh(new THREE.BoxGeometry(len, 0.01, w), mat(c));
  b.position.set((x0 + x1) / 2, 0.016, (z0 + z1) / 2); b.rotation.y = -Math.atan2(z1 - z0, x1 - x0); LESSONG.add(b); return b;
}
// the "go here" ring with a bouncing arrow
const ring = new THREE.Group(); scene.add(ring); ring.visible = false;
{ const r = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.1, 40), new THREE.MeshBasicMaterial({ color: 0x3dff5a, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.y = 0.02; ring.add(r);
  const a = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.6, 4), new THREE.MeshBasicMaterial({ color: 0x3dff5a })); a.rotation.x = Math.PI; a.position.y = 2.6; a.name = 'arrow'; ring.add(a); }
// green slot marker for rack places (a see-through box where the pallet goes)
const slotMark = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.9, 1.0), new THREE.MeshBasicMaterial({ color: 0x3dff5a, transparent: true, opacity: 0.28, depthWrite: false })); slotMark.visible = false; scene.add(slotMark);

// ---------- people (hi-vis vests) ----------
const PEOPLE = [];
function person(path, speed = 1.15, phase = 0) {
  const g = new THREE.Group();
  const legL = box(0.14, 0.82, 0.16, 0x1f2a44, 0, 0.41, -0.1, g), legR = box(0.14, 0.82, 0.16, 0x1f2a44, 0, 0.41, 0.1, g);
  box(0.28, 0.62, 0.46, 0xc6ff1a, 0, 1.12, 0, g); box(0.29, 0.05, 0.47, 0xd9d9d9, 0, 1.0, 0, g); box(0.29, 0.05, 0.47, 0xd9d9d9, 0, 1.24, 0, g);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8), mat(0xc68c5a)); head.position.y = 1.56; g.add(head);
  const hat = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xffffff)); hat.position.y = 1.6; g.add(hat);
  LESSONG.add(g);
  const o = { path, i: 0, s: phase, speed, x: path[0][0], z: path[0][1], mesh: g, legL, legR, wait: 0, hit: false };
  PEOPLE.push(o); return o;
}
function updatePeople(dt) {
  for (const p of PEOPLE) {
    const b = p.path[(p.i + 1) % p.path.length];
    const dx = b[0] - p.x, dz = b[1] - p.z, d = Math.hypot(dx, dz);
    // a careful worker stops if the truck is close and moving toward them (but can't see around a rack corner)
    const tdist = Math.hypot(p.x - T.x, p.z - T.z);
    p.wait = Math.max(0, p.wait - dt);
    if (tdist < 3.2 && Math.abs(T.v) > 0.2) p.wait = 0.8;
    if (p.hit) { p.wait = 1.5; p.hit = false; }
    let mv = p.wait > 0 ? 0 : p.speed * dt;
    // never walk into the truck: stop if the next step is within 0.7 m of it; if it stays in the way, turn back
    if (mv > 0 && d > 0.05) {
      const body = rectPoly(T, REAR, FACE + (T.carried ? T.carried.lc + 0.6 : FORKLEN), -HALFW, HALFW);
      if (polyDist(body, p.x + dx / d * 0.35, p.z + dz / d * 0.35) < 0.7) { mv = 0; p.block = (p.block || 0) + dt; if (p.block > 3) { p.path = p.path.slice().reverse(); p.i = p.path.length - 2 - p.i; if (p.i < 0) p.i = 0; p.block = 0; } }
      else p.block = 0;
    }
    if (d < 0.05 || mv >= d) { p.x = b[0]; p.z = b[1]; p.i = (p.i + 1) % p.path.length; }
    else { p.x += dx / d * mv; p.z += dz / d * mv; }
    p.mesh.position.set(p.x, 0, p.z); if (d > 0.05) p.mesh.rotation.y = -Math.atan2(dz, dx);
    if (mv > 0) p.s += dt * 7; const sw = mv > 0 ? Math.sin(p.s) * 0.4 : 0; p.legL.rotation.z = sw; p.legR.rotation.z = -sw;
  }
}

// ---------- the forklift (original design: no brand) ----------
const TR = {};
(function buildTruck() {
  const root = new THREE.Group(); root.rotation.order = 'YXZ'; scene.add(root); TR.root = root;
  const tip = new THREE.Group(); root.add(tip); TR.tip = tip;      // tipping-over pivot
  const body = new THREE.Group(); tip.add(body); TR.body = body;
  const Y = 0xf2b705, DK = 0x2b2e33, BK = 0x15171a;
  box(1.95, 0.55, 1.0, Y, -0.85, 0.5, 0, body);             // frame
  box(0.75, 0.95, 1.0, DK, -1.68, 0.67, 0, body);           // counterweight
  box(0.12, 0.6, 0.9, 0x3a3d42, -2.05, 0.62, 0, body);
  for (const z of [-0.36, 0.36]) { box(0.05, 0.1, 0.12, 0xff3b30, -2.09, 1.05, z, body); }   // tail lights
  box(1.15, 0.28, 1.0, Y, -0.7, 0.92, 0, body);            // battery hood
  box(0.42, 0.1, 0.48, BK, -0.95, 1.12, 0, body);           // seat
  box(0.1, 0.5, 0.48, BK, -1.17, 1.4, 0, body);             // seat back
  box(0.04, 0.55, 0.05, 0xd32f2f, -1.1, 1.38, -0.2, body);  // seatbelt (red)
  box(0.35, 0.36, 1.0, Y, -0.05, 0.78, 0, body);            // cowl / dash
  box(0.02, 0.1, 0.16, 0xe5e7eb, 0.13, 0.9, 0.32, body);    // capacity plate (data plate)
  TR.plate = new THREE.Vector3(0.13, 1.05, 0.32);
  // steering column + wheel with a spinner knob
  box(0.07, 0.4, 0.07, BK, -0.3, 1.1, -0.05, body);
  const sw = new THREE.Group(); sw.position.set(-0.42, 1.3, -0.05); sw.rotation.z = 0.75; body.add(sw);
  const swr = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.02, 8, 24), mat(BK)); swr.rotation.x = Math.PI / 2; sw.add(swr); TR.swheel = swr;
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.06, 8), mat(0xd32f2f)); knob.position.set(0.13, 0.03, 0.11); swr.add(knob);
  // levers (right hand): lift, tilt, side-shift; direction lever (left of the column)
  TR.levers = [];
  ['lift', 'tilt', 'ss'].forEach((n, i) => { const l = new THREE.Group(); l.position.set(-0.3, 1.18, 0.33 + i * 0.07); body.add(l); box(0.02, 0.22, 0.02, BK, 0, 0.11, 0, l); const k = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), mat([0x2563eb, 0xf59e0b, 0x16a34a][i])); k.position.y = 0.23; l.add(k); TR.levers.push(l); const hit = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 0.2; hit.userData.lever = i; l.add(hit); });
  const dl = new THREE.Group(); dl.position.set(-0.25, 1.4, -0.1); body.add(dl); box(0.15, 0.02, 0.02, BK, -0.03, 0, -0.06, dl); TR.dirLever = dl;
  // overhead guard
  for (const [x, z] of [[0.12, -0.46], [0.12, 0.46], [-1.38, -0.46], [-1.38, 0.46]]) box(0.07, 1.22, 0.07, BK, x, 1.65, z, body);
  for (const z of [-0.46, 0.46]) box(1.6, 0.07, 0.07, BK, -0.63, 2.24, z, body);
  for (let x = -1.35; x <= 0.15; x += 0.25) box(0.05, 0.05, 0.95, BK, x, 2.24, 0, body);
  // amber beacon + blue pedestrian spot light
  const bc = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 10), new THREE.MeshBasicMaterial({ color: 0xffa000 })); bc.position.set(-1.3, 2.33, -0.35); body.add(bc); TR.beacon = bc;
  const spot = new THREE.Mesh(new THREE.CircleGeometry(0.35, 20), new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.75, depthWrite: false })); spot.rotation.x = -Math.PI / 2; spot.position.set(-3.6, 0.02, 0); root.add(spot); TR.spot = spot;
  // wheels: front drive wheels at x = 0, steer wheels at x = -1.5
  const wheel = (r, w) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 18), mat(0x1b1b1b)); m.rotation.x = Math.PI / 2; const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.5, r * 0.5, w + 0.01, 12), mat(0xbdbdbd)); hub.rotation.x = Math.PI / 2; const g = new THREE.Group(); g.add(m); g.add(hub); return g; };
  TR.fw = [-0.39, 0.39].map(z => { const w = wheel(0.33, 0.24); w.position.set(0, 0.33, z); body.add(w); return w; });
  TR.rw = [-0.38, 0.38].map(z => { const w = wheel(0.24, 0.18); w.position.set(-1.5, 0.24, z); body.add(w); return w; });
  box(0.12, 0.12, 0.62, BK, -1.5, 0.3, 0, body);            // steer axle
  // mast (pivots at the bottom for tilt)
  const mast = new THREE.Group(); mast.position.set(0.45, 0.3, 0); body.add(mast); TR.mast = mast;
  for (const z of [-0.38, 0.38]) { box(0.1, 2.25, 0.08, DK, 0, 0.82, z, mast); }
  box(0.1, 0.1, 0.84, DK, 0, 1.9, 0, mast);
  const inner = new THREE.Group(); mast.add(inner); TR.inner = inner;
  for (const z of [-0.3, 0.3]) box(0.08, 2.2, 0.07, 0x3a3e45, 0.06, 0.8, z, inner);
  box(0.08, 0.08, 0.66, 0x3a3e45, 0.06, 1.88, 0, inner);
  for (const z of [-0.34, 0.34]) box(0.05, 2.0, 0.05, 0x7a828c, -0.06, 0.8, z, inner);   // fl6: twin lift cylinders behind the rails (wide-view mast): nothing in the middle of your view
  // carriage: fork face at local x 0.17 from the mast pivot (= truck x 0.62)
  const car = new THREE.Group(); mast.add(car); TR.car = car;
  box(0.06, 0.42, 0.98, 0x33373d, 0, 0.21, 0, car);
  for (let z = -0.42; z <= 0.43; z += 0.21) box(0.04, 0.75, 0.04, 0x33373d, -0.01, 0.78, z, car);   // load backrest
  box(0.04, 0.05, 0.92, 0x33373d, -0.01, 1.14, 0, car);
  for (const z of [-0.25, 0.25]) { box(1.07, 0.045, 0.1, 0x202124, 0.535, 0.0225, z, car); box(0.045, 0.5, 0.1, 0x202124, 0.02, 0.25, z, car); }
  TR.forkTips = car;
  // load-centre marker (vocab only)
  const lcm = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), new THREE.MeshBasicMaterial({ color: 0x8cffa0 })); lcm.position.set(0.5, 0.1, 0); lcm.visible = false; car.add(lcm); TR.lcm = lcm;
  // stability triangle (vocab only): the two front wheels and the middle of the steer axle
  const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.03, -0.39, -1.5, 0.03, 0, 0, 0.03, 0.39], 3));
  const tri = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ color: 0x4dff66, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false, depthTest: false })); tri.visible = false; tri.renderOrder = 5; root.add(tri); TR.tri = tri;
})();

// ---------- truck state ----------
const T = { x: 6, z: 36, h: -Math.PI / 2, v: 0, steer: 0, dir: 0, forkH: 0, tilt: 0, ss: 0, belt: false, pb: true, look: false,
  hornT: -99, carried: null, tipped: false, tipT: 0, tipKind: '', tipSide: 1, aLong: 0, aLat: 0, risk: 0, rf: 0, rl: 0, left: false };
const SIDE = { d: 0, until: 0, full: false, tapT: { '-1': -9, '1': -9 } };   // fl3: look left (-1) / right (1)
let now = 0;        // sim time (s)
let paused = false;
const I = { thr: 0, brk: 0, steerT: 0, steerSrc: 'kb', lift: 0, tilt: 0, ssc: 0, horn: false };   // combined inputs (computed each step)
let OVR = null;     // test override inputs (FORK.input)

// ---------- geometry helpers ----------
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
const vOver = (a0, a1, b0, b1) => a0 < b1 && b0 < a1;

// fork span (bottom .. top) including the tip rise from tilt
function forkSpan(pose) { const tipY = pose.forkH + FORKLEN * Math.sin(pose.tilt * DEG); return [Math.min(pose.forkH, tipY), Math.max(pose.forkH, tipY) + 0.045]; }
function loadGeom(pose) {
  const p = T.carried; if (!p) return null;
  const poly = rectPoly(pose, FACE + p.lc - 0.6, FACE + p.lc + 0.6, pose.ss + p.lat - 0.5, pose.ss + p.lat + 0.5);
  const y0 = Math.max(0, pose.forkH - 0.03);
  return { poly, y0, y1: y0 + 0.15 + p.loadH };
}
// is the pallet lined up so the forks slide into its pockets?
function pocketOK(p, pose) {
  const [lx, lz] = toLocal(pose, p.x, p.z);
  const da = Math.abs(Math.sin(wrapA(pose.h - p.h)));
  const easy = !!(L.def && L.def.easy), tol = easy ? { a: 12, c: 0.16, lo: 0.03, hi: 0.08, t: 5 } : { a: 8, c: 0.12, lo: 0.02, hi: 0.07, t: 3 };
  const why = [];
  if (da > Math.sin(tol.a * DEG)) why.push('square');
  if (Math.abs(lz - pose.ss) > tol.c) why.push('centred');
  if (pose.forkH < p.y - tol.lo || pose.forkH > p.y + tol.hi) why.push('height');
  if (Math.abs(pose.tilt) > tol.t) why.push('level');
  const ang = Math.round(Math.asin(Math.min(1, da)) / DEG), off = Math.round(Math.abs(lz - pose.ss) * 100), hcm = Math.round((pose.forkH - p.y) * 100);
  const coach = why.includes('height') ? (hcm > 0 ? 'Forks are ' + hcm + ' cm above the pallet bottom. The pockets are 0 to ' + Math.round(tol.hi * 100) + ' cm: LOWER the forks.' : 'Forks are below the pallet. RAISE them a little (0 to ' + Math.round(tol.hi * 100) + ' cm).')
    : why.includes('level') ? 'Forks are tilted ' + Math.round(Math.abs(pose.tilt)) + '°. Make them LEVEL (Tilt 0°) so they slide into the pockets.'
    : why.includes('square') ? 'You are ' + ang + '° off square. Back up and point the truck straight at the pallet.'
    : why.includes('centred') ? 'The forks are ' + off + ' cm off centre. Back up and steer so the forks line up with the two dark pockets (or side-shift Z / C).' : '';
  const inside = lx - 0.6 < TIP && lx + 0.6 > FACE - 0.05 && Math.abs(lz - pose.ss) < 0.7;   // the forks really are in (or at) this pallet
  return { ok: why.length === 0, why, coach, depth: inside ? clamp(TIP - (lx - 0.6), 0, 1.2) : 0, lx, lz, inside };
}
function rackPart(r, poly, y0, y1) {
  const full = { x0: r.x0, x1: r.x1, z0: r.z0 - (r.face === 's' ? 0.3 : 0), z1: r.z1 + (r.face === 'n' ? 0.3 : 0) };
  if (!sat(poly, boxPoly(full))) return null;
  for (const u of r.ups) if (sat(poly, boxPoly({ x0: u - 0.05, x1: u + 0.05, z0: r.z0, z1: r.z1 }))) return 'upright';
  const back = r.face === 'n' ? { x0: r.x0, x1: r.x1, z0: r.z1 + 0.25, z1: r.z1 + 0.29 } : { x0: r.x0, x1: r.x1, z0: r.z0 - 0.29, z1: r.z0 - 0.25 };
  if (sat(poly, boxPoly(back))) return 'back';
  for (const yb of r.beams) if (y0 < yb - 0.03 && y1 > yb - 0.12) {
    if (sat(poly, boxPoly({ x0: r.x0, x1: r.x1, z0: r.z0, z1: r.z0 + 0.08 })) || sat(poly, boxPoly({ x0: r.x0, x1: r.x1, z0: r.z1 - 0.08, z1: r.z1 }))) return 'beam';
  }
  return null;
}
// check a pose: returns the first thing that blocks it, plus cones knocked
function checkPose(pose) {
  const body = rectPoly(pose, REAR, FACE, -HALFW, HALFW);
  const forks = rectPoly(pose, FACE, TIP, pose.ss - 0.31, pose.ss + 0.31);
  const [fy0, fy1] = forkSpan(pose);
  const ld = loadGeom(pose);
  const res = { hit: null, cones: [] };
  const H = (kind, title, why, part, obj) => { if (!res.hit) res.hit = { kind, title, why, part, obj }; };
  for (const o of OBST) {
    const bp = boxPoly(o);
    if (sat(body, bp)) H('wall', o.title, 'Keep the whole truck clear: the back swings out when you turn.', 'body', o);
    else if (sat(forks, bp)) H('wall', o.title, 'The forks stick out past the front of the truck. Stop well back from walls.', 'forks', o);
    else if (ld && sat(ld.poly, bp)) H('wall', o.title, 'Your load is wider and longer than the forks. Leave room for it.', 'load', o);
  }
  for (const r of RACKS) {
    const full = boxPoly({ x0: r.x0, x1: r.x1, z0: r.z0 - (r.face === 's' ? 0.3 : 0), z1: r.z1 + (r.face === 'n' ? 0.3 : 0) });
    if (sat(body, full)) { H('rack', 'HIT THE RACKING', 'Racking can collapse when it is hit. Stop square in front of the rack and only the forks go in.', 'body', r); continue; }
    const fp = rackPart(r, forks, fy0, fy1);
    if (fp) H('rack', 'HIT THE RACKING', fp === 'beam' ? 'The forks hit a beam. Raise them above the beam BEFORE you drive in (stopped and square).' : 'The forks hit the racking. Line up square with the slot first.', 'forks', r);
    if (ld) { const lp = rackPart(r, ld.poly, ld.y0, ld.y1); if (lp) H('rack', 'HIT THE RACKING', lp === 'beam' ? 'The load hit a beam. Stop, raise the load above the beam, then creep in.' : 'The load hit the racking. Square up with the slot before you go in.', 'load', r); }
  }
  for (const p of PALLETS) {
    if (p.carried) continue;
    const pp = palPoly(p), top = p.y + 0.15 + p.loadH;
    if (p.y < 2.2 && sat(body, pp)) {
      const pk = pocketOK(p, pose);
      if (pk.ok) H('soft', '', '', 'body', p); else H('coach', 'HIT A PALLET', pk.coach || 'Stop before you touch the load. Only the forks go into the pallet.', 'body', p);
      continue;
    }
    if (vOver(fy0, fy1, p.y, top) && sat(forks, pp)) {
      const pk = pocketOK(p, pose);
      if (!pk.ok) H('coach', 'FORKS HIT THE PALLET', pk.coach || 'Line up with the pockets first.', 'forks', p);
    }
    if (ld && vOver(ld.y0, ld.y1, p.y, top) && sat(ld.poly, pp)) H('pallet', 'LOAD HIT A PALLET', 'Leave room around your load.', 'load', p);
  }
  for (const c of CONES) {
    if (c.down) continue;
    let part = null;
    if (polyCircle(body, c.x, c.z, 0.17)) part = toLocal(pose, c.x, c.z)[0] < -0.8 ? 'tail' : 'body';
    else if (fy0 < 0.7 && polyCircle(forks, c.x, c.z, 0.17)) part = 'forks';
    else if (ld && ld.y0 < 0.7 && polyCircle(ld.poly, c.x, c.z, 0.17)) part = 'load';
    if (part) res.cones.push({ c, part });
  }
  for (const pe of PEOPLE) {
    if (polyCircle(body, pe.x, pe.z, 0.28) || (fy0 < 1.8 && polyCircle(forks, pe.x, pe.z, 0.28)) || (ld && ld.y0 < 1.8 && polyCircle(ld.poly, pe.x, pe.z, 0.28)))
      H('person', 'HIT A PERSON', 'People always come first. Slow down, sound the horn, and stop well before anyone walking.', 'body', pe);
  }
  return res;
}

// ---------- mistakes and points (like Road Ready P7) ----------
const MISTAKES = [];
const lastM = {};
const GAP = 6;
const SERIOUS = /PERSON|TIPPED/;
function mistake(title, why) {
  if (L.done || !L.on) return false;
  if (now - (lastM[title] ?? -1e9) < (L.def && L.def.gentle ? 15 : GAP)) return false;
  lastM[title] = now;
  MISTAKES.push({ t: now - L.t0, title, why, serious: SERIOUS.test(title), x: T.x, z: T.z });
  showScore();
  if (!testMode()) { showMinus(); tip(title, why); beep(880, 0, 0.12, 0.03); }
  hap('mistake');
  return true;
}
function showScore() { const n = MISTAKES.length; $('ptsChip').textContent = 'Points: ' + (n ? '−' + n : '0'); $('ptsChip').classList.toggle('neg', n > 0); $('mistBtn').textContent = 'MISTAKES (' + n + ')'; }
let minusT = 0, tipT = 0, msgT = 0;
function showMinus() { $('minus').hidden = false; minusT = 1.1; }
function tip(title, why) { const b = $('tipBox'); b.dataset.c = ''; b.innerHTML = '<b></b><span></span>'; b.firstChild.textContent = title; b.lastChild.textContent = why; b.hidden = false; tipT = 6; }
function coachTip(t) { const b = $('tipBox'); if (!b.hidden && b.dataset.c === t) { tipT = Math.max(tipT, 3); return; } b.innerHTML = '<b>WHY IT STOPPED</b><span></span>'; b.lastChild.textContent = t; b.dataset.c = t; b.hidden = false; tipT = 5; msg('The forks are touching the pallet, not the pockets', 1.6); }
function msg(t, s = 2.2) { const m = $('msg'); m.textContent = t; m.hidden = false; msgT = s; }
const mmss = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
function fillList(el) {
  el.innerHTML = '';
  if (!MISTAKES.length) { const li = document.createElement('li'); li.className = 'none'; li.textContent = 'No mistakes. Well done!'; el.appendChild(li); return; }
  MISTAKES.forEach((m, k) => { const li = document.createElement('li'); const a = document.createElement('span'); a.className = 'mt'; a.textContent = (k + 1) + '. ' + mmss(m.t); const b = document.createElement('b'); b.textContent = m.title + (m.serious ? ' (serious)' : ''); const w = document.createElement('span'); w.className = 'mw'; w.textContent = m.why; li.append(a, b, w); el.appendChild(li); });
}

// ---------- stability (simplified) ----------
// Forward: moment of the load about the front axle (plus braking with the weight up high) against the rated moment.
// Sideways: the turn's sideways pull against what the stability triangle can hold at this centre-of-gravity height.
function stability() {
  const p = T.carried, W = p ? p.w : 0, lc = p ? p.lc : CAP_LC;
  const hLoad = p ? T.forkH + 0.1 + p.loadH / 2 : 0;
  const hcg = (M_TRUCK * 0.75 + 250 * (T.forkH + 0.6) + W * hLoad) / (M_TRUCK + 250 + W);
  const brakeF = Math.max(0, T.v > 0 ? -T.aLong : 0);    // slowing down while going forward throws the load forward
  const tiltF = 1 + 0.07 * Math.max(0, -T.tilt) * (T.forkH / 3) * (p ? 1 : 0.2);
  const rf = (W * (lc + FACE) + (M_TRUCK + W) * brakeF / G * hcg * 0.55) / MRATED * tiltF;
  const rl = Math.abs(T.aLat) / (G * 0.5 / hcg);
  T.rf = rf; T.rl = rl; T.hcg = hcg; T.risk = Math.max(rf, rl);
  return T.risk;
}
const staticRf = () => { const p = T.carried; return p ? p.w * (p.lc + FACE) / MRATED : 0; };

// ---------- lessons ----------
const L = { n: 0, on: false, done: false, step: 0, t0: 0, steps: [], def: null, timer: 0, flags: {}, quizDone: false, inZone: new Set(), revT: 0, lastSafe: null };
const H90 = Math.PI / 2;
const at = (x, z, r) => Math.hypot(T.x - x, T.z - z) < r;
const stopped = () => Math.abs(T.v) < 0.06;
const forksClear = (p) => { const pk = pocketOK(p, T); return pk.depth <= 0.02 || Math.abs(pk.lz - T.ss) > 0.9 || Math.abs(T.forkH - p.y) > 0.5 || p.carried; };
function placedIn(p, x, z, y, tol = 0.3) { return p && !p.carried && Math.hypot(p.x - x, p.z - z) < tol && Math.abs(p.y - y) < 0.05; }
function S_ready() { return { t: 'Get ready: SEATBELT on (K), direction lever to FORWARD (F), PARK BRAKE off (X)', hint: 'The dash lamps go green. Buckle up before the truck moves, every time.', check: () => (T.belt && T.dir === 1 && !T.pb) || Math.abs(T.v) > 0.3 }; }   // moving on without it: the mistake is already counted, the lesson goes on
function S_park(where) { return { t: 'Finish: stop, forks flat on the floor, lever in NEUTRAL (N), PARK BRAKE on (X), then LEAVE TRUCK (L)', hint: (where || 'Anywhere clear of the aisle.') + ' Lowered forks can\'t fall on anyone and nobody trips over raised forks.', park: true, check: () => T.left }; }
function S_pick(p, extra = '') { return { t: 'Pick up the pallet' + extra + ': forks level and low, line up square, drive the forks all the way in, lift 10 to 15 cm, tilt back (Q)', hint: 'Stop in front of it first. Forks level (Tilt 0°), centred on the pallet. Then lift a little and tilt the mast back so the load rests against the backrest.', ring: () => [p.x - Math.cos(p.ah) * 3.6, p.z - Math.sin(p.ah) * 3.6], pallet: p, check: () => T.carried === p && T.forkH >= 0.08 && T.forkH <= 0.3 && T.tilt >= 2 };
}
function S_clear(p, text) { return { t: text || 'Back out slowly (look behind, B), forks clear of the pallet, then lower the forks to travel height (10 to 15 cm)', hint: 'Level the forks first so they slide out of the pallet pockets.', check: () => !T.carried && forksClear(p) && T.forkH <= 0.3 && Math.hypot(T.x - p.x, T.z - p.z) > 2.6 } }
// fl2: a rack that exists only in one lesson (meshes in LESSONG, removed when the lesson changes)
function lessonRack(x0, x1, z0, z1, face, bays, beams) {
  const ups = []; for (let i = 0; i <= bays; i++) ups.push(x0 + i * (x1 - x0) / bays);
  const r = { x0, x1, z0, z1, face, ups, beams, name: 'lesson', lesson: true }; RACKS.push(r);
  const top = beams[beams.length - 1] + 0.9, B = (w, h, d, c, x, y, z) => box(w, h, d, c, x, y, z, LESSONG);
  for (const u of ups) { B(0.1, top, 0.08, 0x1e4fa3, u, top / 2, z0 + 0.04); B(0.1, top, 0.08, 0x1e4fa3, u, top / 2, z1 - 0.04); for (let y = 0.4; y < top; y += 0.9) B(0.04, 0.05, z1 - z0, 0x1e4fa3, u, y, (z0 + z1) / 2); }
  for (const y of beams) { B(x1 - x0, 0.12, 0.08, 0xf07c1b, (x0 + x1) / 2, y - 0.06, z0 + 0.04); B(x1 - x0, 0.12, 0.08, 0xf07c1b, (x0 + x1) / 2, y - 0.06, z1 - 0.04); }
  beamTags(r, (a, b, c, d, e, f, col) => B(d - a, e - b, f - c, col, (a + d) / 2, (b + e) / 2, (c + f) / 2));
  const back = face === 'n' ? z1 + 0.27 : z0 - 0.27; B(x1 - x0, top, 0.04, 0x51606f, (x0 + x1) / 2, top / 2, back);
  return r;
}
function goSlot(x, z, y, axisH) { slotMark.visible = true; slotMark.position.set(x, y + 0.45, z); slotMark.rotation.y = -axisH; }

function zeroSteps(p, nm) {       // fl2 Lesson 0: one pallet from the floor onto the first beam, with lots of prompts
  const sz = 29.95, sq = () => Math.abs(Math.sin(wrapA(T.h - H90))) < Math.sin(5 * DEG);
  return [
    { t: 'Forks to the FLOOR (hold LOWER) and LEVEL (Tilt 0°)', hint: 'Forks 0 cm and Tilt 0° on the dash. Flat forks slide into the two dark pockets under the pallet.', check: () => T.forkH <= 0.05 && Math.abs(T.tilt) <= 2 },
    { t: 'Drive up to the ' + nm + ' pallet and STOP about 1 m away, SQUARE and CENTRED', hint: 'Square = the truck points straight at the pallet. Centred = each fork is lined up with a dark pocket. Go slowly.', ring: () => [p.x, p.z - 3.4],
      check: () => { const pk = pocketOK(p, T); return stopped() && T.z > p.z - 4.3 && T.z < p.z - 2.45 && sq() && Math.abs(pk.lz - T.ss) < 0.12; } },
    { t: 'Drive in SLOWLY until the pallet touches the backrest', hint: 'The forks slide into the pockets. If it stops you, the tip on the left says why.', check: () => pocketOK(p, T).depth >= 0.95 || T.carried === p },
    { t: 'LIFT a little: forks 10 to 15 cm', hint: 'Stopped. Hold LIFT (Up arrow) for a moment. The pallet comes off the floor.', check: () => T.carried === p && T.forkH >= 0.08 && T.forkH <= 0.25 },
    { t: 'TILT BACK (Q) so the load leans on the backrest', hint: 'Tilt 3° or more back.', check: () => T.carried === p && T.tilt >= 3 },
    { t: 'Drive to the rack with the load LOW. STOP square about 1 m in front of the green slot', hint: 'Straight ahead (forward, F). Forks stay at 10 to 15 cm while you move.', ring: () => [p.x, 27.0], onEnter: () => goSlot(p.x, sz, 1.6, H90),
      check: () => T.carried === p && stopped() && Math.abs(T.x - p.x) < 0.15 && T.z > 26.3 && T.z < 27.6 && sq() },
    { t: 'Stopped: RAISE the load just ABOVE the orange beam (Forks about 170 cm)', hint: 'The pallet bottom must clear the beam. Look up: the seat view follows the forks.', check: () => T.carried === p && T.forkH >= 1.66 && T.forkH <= 2.1 },
    { t: 'Creep in SLOWLY until the load is over the beam, LEVEL the forks, then LOWER it onto the beam', hint: 'Very slow. When the pallet sits on the beam, the load number on the dash goes to "none".', check: () => placedIn(p, p.x, sz, 1.6, 0.3) },
    { t: 'Back out slowly (R, look behind), STOP, then LOWER the forks to the floor', hint: 'Forks out of the rack first, then down.', onEnter: () => { slotMark.visible = false; }, check: () => !T.carried && T.forkH <= 0.1 && T.z < 27.7 },
  ];
}
const LESSONS = [
  { title: 'First pallets: pick up and put on a low rack', easy: true, gentle: true,
    blurb: 'The easy start. Three pallets out in the open and one low rack with only the first beam. Forks down and level, line up, drive in, lift a little, tilt back, carry it low, raise above the beam, set it down, back out. Three times. Lots of tips.',
    start: [8.6, 17.4, H90], limit: LIM,
    setup: () => { lessonRack(6.6, 14.7, 29.4, 30.5, 'n', 3, [1.6]);
      L.ps = [8.6, 11.3, 14.0].map((x, i) => makePallet({ x, z: 23.4, h: H90, ah: H90, w: [300, 350, 380][i], loadH: [0.7, 0.8, 0.6][i], kind: i === 1 ? 'drum' : 'box' }));
      L.ps.forEach(p => floorBox(p.x - 0.7, p.z - 0.8, p.x + 0.7, p.z + 0.8, 0x4da3ff, '')); },
    steps: () => [S_ready(), ...zeroSteps(L.ps[0], 'first'), ...zeroSteps(L.ps[1], 'second (middle)'), ...zeroSteps(L.ps[2], 'third'), S_park('Right here, clear of the rack.')] },
  { title: 'Controls tour and the pre-shift check', blurb: 'Sit in the truck in the parking spot. Seatbelt, horn, direction lever, park brake, lift, lower, tilt, the BACK wheels steering, and the VOCAB labels. Then a walk-around check quiz and park it properly.',
    start: [6, 36, -H90], limit: LIM,
    steps: () => [
      { t: 'Buckle your SEATBELT (K, or the SEATBELT button)', hint: 'Seatbelt first, every time. If a forklift tips, the seatbelt keeps you inside the overhead guard.', check: () => T.belt },
      { t: 'Sound the HORN (H, or HORN in the middle of the wheel)', hint: 'Use the horn at blind corners, doorways and when people are near.', check: () => T.hornT > L.t0 },
      { t: 'Move the direction lever to FORWARD (F), then NEUTRAL (N)', hint: 'Forward, Neutral, Reverse. The truck only moves in the direction the lever points.', check: () => { if (T.dir === 1) L.flags.f = true; return L.flags.f && T.dir === 0; } },
      { t: 'Release the PARK BRAKE (X), then put it back ON (X)', hint: 'The P-BRAKE lamp on the dash shows when it is on.', check: () => { if (!T.pb) L.flags.pb = true; return L.flags.pb && T.pb; } },
      { t: 'LIFT the forks to about 1 m (hold LIFT, or the Up arrow)', hint: 'Watch the Forks number on the dash. The carriage and forks slide up the mast.', check: () => T.forkH >= 0.95 },
      { t: 'LOWER the forks back to the floor (hold LOWER, or the Down arrow)', hint: 'Forks 0 cm = flat on the floor.', check: () => T.forkH <= 0.02 },
      { t: 'TILT the mast BACK (Q), then FORWARD (E), then make the forks level (0°)', hint: 'Tilt back to hold a load against the backrest. Level (0°) to slide into a pallet.', check: () => { if (T.tilt > 3) L.flags.tb = true; if (L.flags.tb && T.tilt < -2) L.flags.tf = true; return L.flags.tf && Math.abs(T.tilt) <= 1; } },
      { t: 'Turn the steering wheel ALL the way left (A), then ALL the way right (D)', hint: 'Watch the BACK wheels (press V for the chase view). A forklift steers with its back wheels, so the back swings out when you turn.', onEnter: () => { setView('chase'); }, check: () => { if (T.steer < -0.9) L.flags.sl = true; if (L.flags.sl && T.steer > 0.9) L.flags.sr = true; return L.flags.sr; } },
      { t: 'Press VOCAB (G) to see the names of the parts. Read them, then press VOCAB again to hide them', hint: 'Mast, forks, carriage, load backrest, overhead guard, counterweight, steer axle, the levers, load centre and the stability triangle.', check: () => { if (VOC.on) L.flags.voc = true; return L.flags.voc && !VOC.on; } },
      { t: 'Pre-shift walk-around check: answer the quiz', hint: 'Before every shift you walk around the truck and test it. Anything wrong: tag it out and report it.', onEnter: () => openQuiz(), check: () => L.quizDone },
      S_park('Right here in the parking spot.'),
    ] },
  { title: 'Forward and reverse in a straight lane', blurb: 'A lane of cones 3 m wide. Drive forward to the green box and stop in it, then shift to REVERSE, look behind and back up to where you started.',
    start: [4.6, 27, 0], limit: LIM,
    setup: () => { for (let x = 4; x <= 25.1; x += 3) { cone(x, 25.35); cone(x, 28.65); } floorBox(21.4, 25.7, 24.6, 28.3, 0x3dff5a, 'STOP HERE'); floorBox(3.6, 25.7, 6.6, 28.3, 0x4da3ff, 'START'); },
    steps: () => [S_ready(),
      { t: 'Drive FORWARD to the green box and stop inside it', hint: 'Gentle on the accelerator (W). Brake (S) to stop. Keep the forks low.', ring: () => [23, 27], check: () => T.x > 21.6 && T.x < 24.4 && Math.abs(T.z - 27) < 1.1 && stopped() },
      { t: 'Shift to REVERSE (R), LOOK BEHIND (B), then back up to the blue START box and stop', hint: 'When you drive backward, turn and look the way you are going the whole time. Steering in reverse feels backward too: go slowly.', ring: () => [5, 27], check: () => T.x > 3.8 && T.x < 6.4 && Math.abs(T.z - 27) < 1.1 && stopped() && T.dir !== 1 },
      S_park('Right here in the START box.')] },
  { title: 'Rear-wheel steering: figure 8 and the tail swing', blurb: 'Drive a figure 8 around two circles of cones. The BACK of the truck swings out on every turn: keep the outside cones clear of your tail. Try the chase or overhead view (V).',
    start: [12, 13, -H90], limit: LIM,
    setup: () => {
      for (const [cx, cz] of [[9, 8], [15, 8]]) for (let a = 0; a < 5; a++) cone(cx + Math.cos(a * 1.257) * 0.45, cz + Math.sin(a * 1.257) * 0.45);
      for (let a = 100; a <= 260; a += 26.6) cone(9 + Math.cos(a * DEG) * 5.0, 8 + Math.sin(a * DEG) * 5.0);
      for (let a = -80; a <= 80; a += 26.6) cone(15 + Math.cos(a * DEG) * 5.0, 8 + Math.sin(a * DEG) * 5.0);
    },
    steps: () => {
      const W = [[12, 8, 'the middle'], [15, 5, 'the top of the RIGHT circle (turn right)'], [18, 8, 'around the right circle'], [15, 11, 'the bottom of the right circle'], [12, 8, 'the middle again'],
        [9, 5, 'the top of the LEFT circle (now turn LEFT)'], [6, 8, 'around the left circle'], [9, 11, 'the bottom of the left circle'], [12, 8, 'the middle: the 8 is done']];
      return [S_ready(), ...W.map((w, i) => ({ t: 'Drive through the green ring ' + (i + 1) + ' of ' + W.length + ': ' + w[2], hint: i === 1 ? 'Turn the wheel right: the BACK swings LEFT. Watch the outside cones behind you.' : 'Watch the tail! The counterweight swings out on the outside of every turn.', ring: () => [w[0], w[1]], check: () => at(w[0], w[1], 1.2) })),
        { t: 'Stop, then park right here', hint: '', check: () => stopped() }, S_park()];
    } },
  { title: 'Picking up a pallet from the floor', easy: true, blurb: 'One pallet in a marked box. Forks level and low, line up square, drive the forks all the way in, lift a little, tilt back, back out. Then put it back where it was.',
    start: [6, 12.5, -H90], limit: LIM,
    setup: () => { L.p = makePallet({ x: 6, z: 4.0, h: H90, ah: -H90, w: 600, loadH: 0.9 }); floorBox(5.3, 3.2, 6.7, 4.8, 0x4da3ff, 'PALLET'); floorLine(4.8, 6.1, 7.2, 6.1, 0xf2c200, 0.12); },
    steps: () => { const p = L.p; return [S_ready(),
      { t: 'Lower the forks to the floor and make them LEVEL (Tilt 0°)', hint: 'Forks 0 to 5 cm, Tilt 0°. Level forks slide into the pallet pockets without catching.', check: () => T.forkH <= 0.05 && Math.abs(T.tilt) <= 1.5 },
      { t: 'Drive slowly to the yellow line and STOP with the fork tips at the line, square and centred', hint: 'Square = the truck points straight at the pallet. Centred = the forks are the same distance from each side.', ring: () => [6, 7.7], check: () => { const pk = pocketOK(p, T); return stopped() && T.z - TIP < 6.4 && T.z - TIP > 4.65 && Math.abs(Math.sin(wrapA(T.h + H90))) < Math.sin(4 * DEG) && Math.abs(pk.lz - T.ss) < 0.12; } },
      { t: 'Drive the forks ALL the way in, until the pallet touches the backrest', hint: 'Slowly. At least two-thirds of the way in, all the way is best.', check: () => pocketOK(p, T).depth >= 1.0 || T.carried === p },
      { t: 'LIFT a little: forks 10 to 15 cm off the floor', hint: 'Only lift when the truck is stopped.', check: () => T.carried === p && T.forkH >= 0.08 && T.forkH <= 0.25 },
      { t: 'TILT the mast BACK (Q) so the load rests against the backrest', hint: 'Tilt 3° or more back.', check: () => T.carried === p && T.tilt >= 3 },
      { t: 'REVERSE (R), LOOK BEHIND (B) and back out about 3 m', hint: 'Look behind the whole time you go backward.', ring: () => [6, 10], check: () => T.carried === p && T.z > 9.6 },
      { t: 'Put it back: drive forward to the blue box, stop, LEVEL the forks, LOWER the pallet to the floor', hint: 'Stopped, then forks level, then lower all the way.', check: () => placedIn(p, 6, 4.0, 0, 0.4) },
      S_clear(p),
      S_park()]; } },
  { title: 'Carrying a load and setting it down in a marked spot', easy: true, blurb: 'Pick up a pallet, carry it low and tilted back around a corner, and set it down square in the blue box on the other side of the floor.',
    start: [19, 12.5, -H90], limit: LIM,
    setup: () => { L.p = makePallet({ x: 19, z: 4.0, h: H90, ah: -H90, w: 750, loadH: 1.0 }); floorBox(18.3, 3.2, 19.7, 4.8, 0x4da3ff, ''); floorBox(4.8, 9.0, 6.2, 10.2, 0x3dff5a, 'SET IT HERE'); goSlot(5.5, 9.6, 0, Math.PI); },
    steps: () => { const p = L.p; return [S_ready(), S_pick(p),
      { t: 'Carry it to the green box: forks LOW (10 to 15 cm) and tilted BACK. Back out, turn left and drive to the box', hint: 'Going backward, look behind (B). Turning, watch the tail swing. Slow down for the turn.', ring: () => [9.0, 9.6], check: () => T.carried === p && at(8.2, 9.6, 1.4) },
      { t: 'Stop square in front of the box, level the forks, LOWER the pallet to the floor inside the box', hint: 'The pallet goes down when the truck is stopped. Inside the box, square with it.', check: () => placedIn(p, 5.5, 9.6, 0, 0.35) && Math.abs(Math.sin(wrapA(p.h))) < Math.sin(10 * DEG) },
      S_clear(p),
      S_park()]; } },
  { title: 'Stacking on a rack: low, then high', blurb: 'Two pallets go onto the training rack: one on the first beam (1.6 m), one on the second (3.2 m). Raise the load ONLY when the truck is stopped and square.',
    start: [29.5, 23.5, 0], limit: LIM,
    setup: () => { L.p = makePallet({ x: 35.5, z: 24.5, h: 0, w: 500, loadH: 0.8 }); L.q = makePallet({ x: 35.5, z: 22.5, h: 0, w: 400, loadH: 0.7, kind: 'drum' });
      floorBox(34.8, 23.9, 36.2, 25.1, 0x4da3ff, ''); floorBox(34.8, 21.9, 36.2, 23.1, 0x4da3ff, ''); },
    steps: () => { const p = L.p, q = L.q; return [S_ready(), S_pick(p, ' (the box load)'),
      { t: 'Drive to the training rack. STOP about 1 m in front of the green slot, square and centred, forks still LOW', hint: 'Turn to face the rack (watch the tail). Square up before anything goes up.', ring: () => [40.7, 25.0], onEnter: () => goSlot(40.7, 27.55, 1.6, H90), check: () => T.carried === p && stopped() && Math.abs(T.x - 40.7) < 0.15 && T.z > 24.0 && T.z < 25.15 && Math.abs(Math.sin(wrapA(T.h - H90))) < Math.sin(4 * DEG) },
      { t: 'Stopped: RAISE the load until it is just ABOVE the first beam (Forks about 170 cm)', hint: 'Stopped and square. Lift until the bottom of the pallet is a little above the orange beam.', check: () => T.carried === p && T.forkH >= 1.66 && T.forkH <= 2.1 },
      { t: 'Creep forward until the load is over the beam, then LEVEL the forks and LOWER the pallet onto the beam', hint: 'Very slowly. Forks level (0°) before you lower so the load sits flat.', check: () => placedIn(p, 40.7, 27.55, 1.6, 0.25) },
      { t: 'Back out slowly and straight (look behind) until the forks are out of the rack, STOP, then lower the forks to travel height', hint: 'Creep: the forks are still up high. Lower them only when you are out and stopped.', check: () => !T.carried && T.forkH <= 0.3 && T.z < 25.2 },
      S_pick(q, ' (the drums)'),
      { t: 'Back to the same slot. STOP 1 m in front, square, forks LOW', hint: 'Same as before.', onEnter: () => goSlot(40.7, 27.55, 3.2, H90), ring: () => [40.7, 25.0], check: () => T.carried === q && stopped() && Math.abs(T.x - 40.7) < 0.15 && T.z > 24.0 && T.z < 25.15 && Math.abs(Math.sin(wrapA(T.h - H90))) < Math.sin(4 * DEG) },
      { t: 'Stopped: RAISE the load just ABOVE the second beam (about 330 cm)', hint: 'High loads make the truck tippy: no moving or turning while it is up, and never tilt forward up high with a load.', check: () => T.carried === q && T.forkH >= 3.26 && T.forkH <= 3.7 },
      { t: 'Creep in until the load is over the beam, level the forks, LOWER it onto the second beam', hint: 'Slow and smooth.', check: () => placedIn(q, 40.7, 27.55, 3.2, 0.25) },
      { t: 'Back out slowly (look behind) until the forks are out, STOP, then lower the forks to travel height', hint: 'Creep while the forks are high.', onEnter: () => { slotMark.visible = false; }, check: () => !T.carried && T.forkH <= 0.3 && T.z < 25.2 },
      S_park()]; } },
  { title: 'Loading a trailer at the dock', blurb: 'Check the dock (chocks, dock plate, green light), then load two pallets into the front of the trailer: left spot, then right spot. 5 km/h in the trailer.',
    start: [34, 25.5, H90], limit: LIM,
    setup: () => { L.p = makePallet({ x: 34, z: 34.5, h: H90, ah: H90, w: 700, loadH: 1.0 }); L.q = makePallet({ x: 51, z: 34.5, h: H90, ah: H90, w: 450, loadH: 0.9 });
      floorBox(33.3, 33.7, 34.7, 35.3, 0x4da3ff, ''); floorBox(50.3, 33.7, 51.7, 35.3, 0x4da3ff, '');
      floorBox(38.35, 51.0, 39.45, 52.3, 0x3dff5a, ''); floorBox(39.55, 51.0, 40.65, 52.3, 0x3dff5a, '');
      person([[2, 20.3], [57, 20.3]], 1.1, 0); },
    steps: () => { const p = L.p, q = L.q; return [S_ready(),
      { t: 'Dock check: drive to the yellow line at DOCK 1 and stop', hint: 'Before you drive into a trailer: wheels chocked, dock plate down and secure, dock light green.', ring: () => [39.5, 36.4], check: () => at(39.5, 36.4, 1.0) && stopped(), done: () => msg('Dock check OK: trailer wheels chocked ✔  dock plate down ✔  light green ✔', 4) },
      S_pick(p, ' (blue box, left)'),
      { t: 'Drive into the trailer (5 km/h) and set the pallet down in the FRONT LEFT green spot', hint: 'Line up with the door, straight in. Side-shift (Z / C) moves the forks sideways a little. Level, then lower.', ring: () => [38.9, 47.5], onEnter: () => goSlot(38.9, 51.65, 0, H90), check: () => placedIn(p, 38.9, 51.65, 0, 0.3) },
      { t: 'Back out of the trailer (look behind!), forks low, and stop on the warehouse floor', hint: '', check: () => !T.carried && T.z < 38.5 && T.forkH <= 0.3 },
      S_pick(q, ' (blue box, right)'),
      { t: 'Into the trailer again: set it in the FRONT RIGHT green spot', hint: 'Side-shift right (C) helps.', onEnter: () => goSlot(40.1, 51.65, 0, H90), ring: () => [40.1, 47.5], check: () => placedIn(q, 40.1, 51.65, 0, 0.3) },
      { t: 'Back out of the trailer, forks low, stop on the warehouse floor', hint: '', onEnter: () => {}, check: () => !T.carried && T.z < 38.5 && T.forkH <= 0.3 },
      S_park()]; } },
  { title: 'Timed job: four pallets, people walking', blurb: 'Move four pallets from RECEIVING to the green floor slots under the training rack in 15 minutes (the clock stops when the fourth pallet is down). People are walking. Horn at the blind corners at the rack ends (yellow STOP · HORN boxes).',
    start: [36.5, 30.4, Math.PI], limit: LIM, timer: 900,
    setup: () => { L.ps = [[33.5, 35.0], [35.5, 35.0], [44.5, 35.0], [46.5, 35.0]].map(([x, z], i) => makePallet({ x, z, h: H90, ah: H90, w: [650, 420, 800, 520][i], loadH: [1.0, 0.8, 1.1, 0.9][i], kind: i === 2 ? 'steel' : 'box' }));
      L.slots = [[40.7, 27.55], [42.0, 27.55], [43.4, 27.55], [44.7, 27.55]];
      for (const [x, z] of L.slots) floorBox(x - 0.6, z - 0.6, x + 0.6, z + 0.6, 0x3dff5a, '');
      person([[2, 20.3], [57, 20.3]], 1.1, 0); person([[57, 20.6], [3, 20.6]], 1.0, 0); person([[41.6, 31.0], [41.6, 38.2]], 0.9, 0); person([[49.8, 22.4], [49.8, 30.6]], 0.9, 0); },
    steps: () => [S_ready(),
      { t: 'Move all 4 pallets to the green slots under the rack (0 of 4)', hint: 'Pick up at RECEIVING, drive around a rack end (STOP · HORN box: horn!), set each one down in a green slot, facing the rack.', count: true,
        check: () => { const n = L.ps.filter(p => !p.carried && L.slots.some(([x, z]) => placedIn(p, x, z, 0, 0.4))).length; L.cnt = n; return n >= 4 && !T.carried; } },
      { t: 'Done! Lower the forks to travel height and drive to the parking spots by the office', hint: '', ring: () => [9.5, 30.5], check: () => at(9.5, 30.5, 1.8) || at(9.5, 36, 2) },
      S_park('In a FORKLIFT PARKING box.')] },
];

// ---------- lesson flow ----------
function resetTruck(x, z, h) {
  Object.assign(T, { x, z, h, v: 0, steer: 0, dir: 0, forkH: 0, tilt: 0, ss: 0, belt: false, pb: true, look: false, hornT: -99, carried: null, tipped: false, tipT: 0, aLong: 0, aLat: 0, risk: 0, left: false });
  TR.tip.rotation.set(0, 0, 0); TR.tip.position.set(0, 0, 0);
}
function startLesson(n) {
  const d = LESSONS[n]; if (!d) return;
  for (const c of CONES) LESSONG.remove(c.mesh); CONES.length = 0;
  for (const p of PEOPLE) LESSONG.remove(p.mesh); PEOPLE.length = 0;
  while (LESSONG.children.length) LESSONG.remove(LESSONG.children[0]);
  clearLessonPallets(); slotMark.visible = false;
  for (let i = RACKS.length - 1; i >= 0; i--) if (RACKS[i].lesson) RACKS.splice(i, 1);
  Object.assign(L, { n, def: d, on: true, done: false, step: 0, t0: now, flags: {}, quizDone: false, inZone: new Set(), revT: 0, cnt: 0, timer: d.timer || 0, p: null, q: null });
  MISTAKES.length = 0; for (const k in lastM) delete lastM[k]; showScore();
  $('tipBox').hidden = true; $('minus').hidden = true; $('msg').hidden = true; tipT = minusT = msgT = 0;
  resetTruck(...d.start);
  if (d.setup) d.setup();
  L.steps = d.steps();
  hist.length = 0;
  $('timer').hidden = !d.timer;
  ['menu', 'start', 'done', 'tipped', 'mlist', 'quiz'].forEach(id => $(id).hidden = true);
  if (VOC.on) toggleVocab();
  setView('seat'); T.look = false;
  enterStep();
  if (window.StartSteps) window.StartSteps.rearm();   // fl-9 (Dec 4 2026): each lesson starts shut down (belt off, park brake on): arrows again
  try { history.replaceState(null, '', location.pathname + '?lesson=' + n + (testMode() ? '&mode=test' : '')); } catch (e) { }
}
function enterStep() { const s = L.steps[L.step]; if (s && s.onEnter) s.onEnter(); updGoal(); }
function updGoal() {
  const s = L.steps[L.step]; if (!s) return;
  $('goalStep').textContent = 'LESSON ' + L.n + ' · STEP ' + (L.step + 1) + ' OF ' + L.steps.length;
  $('goalText').textContent = s.count ? s.t.replace(/\(\d of 4\)/, '(' + (L.cnt || 0) + ' of 4)') : s.t;
  $('goalHint').textContent = s.hint || '';
}
function lessonTick(dt) {
  if (!L.on || L.done) return;
  const s = L.steps[L.step];
  if (L.timer && s && s.count) { L.timer -= dt; $('timer').textContent = mmss(Math.max(0, L.timer)); if (L.timer <= 0) { finish(true); return; } }
  if (s && s.count) updGoal();
  if (s && s.check()) {
    if (s.done) s.done();
    L.step++; tickSound();
    if (L.step >= L.steps.length) { finish(false); return; }
    enterStep();
  }
  // ring
  const s2 = L.steps[L.step];
  const rp = s2 && s2.ring ? s2.ring() : null;
  ring.visible = !!rp; if (rp) { ring.position.set(rp[0], 0, rp[1]); ring.getObjectByName('arrow').position.y = 2.4 + Math.sin(now * 4) * 0.25; }
}
function finish(timeUp) {
  L.done = true; ring.visible = false; slotMark.visible = false;
  const n = MISTAKES.length, tipped = MISTAKES.some(m => /TIPPED/.test(m.title)), serious = MISTAKES.some(m => m.serious);
  $('doneTitle').textContent = timeUp ? 'Time is up!' : 'Lesson ' + L.n + ' complete!';
  const v = $('doneVerdict');
  if (testMode()) { const pass = !timeUp && n <= 3 && !serious; v.hidden = false; v.className = pass ? 'pass' : 'fail'; v.textContent = pass ? 'PASS' : 'NOT YET'; }
  else v.hidden = true;
  let t = 'Time ' + mmss(now - L.t0) + ' · Points: ' + (n ? '−' + n : '0') + '.';
  if (L.n === 8) t += ' Pallets moved: ' + (L.cnt || 0) + ' of 4.';
  if (tipped) t += ' The truck tipped over: in real life that can kill. Slow, low and square.';
  else if (!n) t += ' A clean run: no mistakes!';
  $('doneText').textContent = t;
  fillList($('doneList'));
  $('doneNext').hidden = L.n >= LESSONS.length - 1;
  $('done').hidden = false;
  if (!timeUp) { try { const d = JSON.parse(localStorage.getItem('liftReadyDone') || '{}'); d[L.n] = 1; localStorage.setItem('liftReadyDone', JSON.stringify(d)); } catch (e) { } }
}
function leaveTruck() {
  kgFlash('leave');
  if (!L.on || L.done) return;
  const s = L.steps[L.step];
  const bad = [];
  if (!stopped()) bad.push(['LEFT THE TRUCK MOVING', 'Stop completely before you get off.']);
  if (T.forkH > 0.02) bad.push(['LEFT THE TRUCK WITH THE FORKS UP', 'Lower the forks flat to the floor before you get off. Raised forks can drop, and people walk into them or trip over them.']);
  if (T.carried) bad.push(['LEFT THE TRUCK WITH A LOAD ON', 'Set the load down first. Never leave a loaded truck.']);
  if (T.dir !== 0) bad.push(['LEFT THE TRUCK IN GEAR', 'Put the direction lever in NEUTRAL before you get off.']);
  if (!T.pb) bad.push(['LEFT THE TRUCK WITHOUT THE PARK BRAKE', 'Set the parking brake before you get off, so the truck can\'t roll.']);
  if (!s || !s.park) {
    if (bad.length) bad.forEach(b => mistake(b[0], b[1]));
    msg('Not finished yet: follow the goal at the top first.', 2.5); return;
  }
  if (bad.length) { bad.forEach(b => mistake(b[0], b[1])); msg('Fix it, then press LEAVE again: ' + bad.map(b => b[0].toLowerCase()).join(', '), 3.5); return; }
  T.left = true; T.belt = false; T.look = false; msg('Truck parked safely. You got off.', 2);
}

// ---------- quiz (lesson 1) ----------
const QUIZ = [
  ['During the walk-around check you find a crack where a fork bends (the heel). What do you do?', ['Use it carefully today and tell someone later', 'Tag the truck "out of service" and report it', 'Turn the fork over and use the other side'], 1, 'A cracked fork can snap under a load. Tag it out and report it. Only the maker repairs forks.'],
  ['Which of these is part of the walk-around (visual) check?', ['Tires, forks, chains, mast, hoses and leaks', 'Only the fuel or battery gauge', 'The radio and cup holder'], 0, 'Walk all the way around: tires and wheels, forks, mast and chains, hoses, leaks, guards, overhead guard, seatbelt, fire extinguisher.'],
  ['In the operational check (key on, before you drive) you test...', ['Nothing: if it starts, it works', 'Only the lights', 'Brakes, parking brake, steering, horn, lift and tilt'], 2, 'Test the controls before you work: brakes, parking brake, steering, horn, back-up alarm and lights, lift and tilt.'],
  ['The seatbelt is cut and frayed. What now?', ['Report it. Don\'t run the truck until it is fixed', 'Tie a knot in it', 'Drive without it, carefully'], 0, 'The seatbelt keeps you inside the overhead guard if the truck tips. No working seatbelt = don\'t operate.'],
  ['Hydraulic oil is dripping under the mast.', ['Wipe it up and keep going', 'Report it and don\'t use the truck', 'It is normal on old trucks'], 1, 'A leak means something can fail (a load could drop) and the floor gets slippery. Report it, tag it out.'],
  ['Where do you find how much this truck can lift?', ['Guess from the size of the truck', 'Ask whoever is nearby', 'On the capacity plate (data plate)'], 2, 'The capacity plate gives the maximum weight at a load centre (this truck: 1800 kg at 500 mm). Never go over it.'],
  ['Who may drive a forklift at work in Manitoba?', ['Anyone 16 or older', 'Only a trained worker the employer has authorized', 'Whoever gets to it first'], 1, 'Only trained and authorized operators. This simulator is practice, not a licence.'],
];
let qi = 0;
function openQuiz() { qi = 0; $('quiz').hidden = false; showQ(); }
function showQ() {
  const q = QUIZ[qi]; $('quizCount').textContent = 'Question ' + (qi + 1) + ' of ' + QUIZ.length; $('quizQ').textContent = q[0]; $('quizFb').textContent = ''; $('quizNext').hidden = true;
  const box = $('quizOpts'); box.innerHTML = '';
  q[1].forEach((o, i) => { const b = document.createElement('button'); b.textContent = o; b.onclick = () => answer(i, b); box.appendChild(b); });
}
function answer(i, b) {
  const q = QUIZ[qi];
  if (i === q[2]) { b.classList.add('right'); $('quizFb').textContent = '✔ ' + q[3]; $('quizNext').hidden = false; [...$('quizOpts').children].forEach(x => x.disabled = true); }
  else { b.classList.add('wrong'); $('quizFb').textContent = 'Not quite. Try again.'; }
}
$('quizNext').onclick = () => { qi++; if (qi >= QUIZ.length) { $('quiz').hidden = true; L.quizDone = true; msg('Pre-shift check done. The truck is safe to use.', 2.5); } else showQ(); };

// ---------- cards: menu, start ----------
function openMenu() {
  const box = $('menuList'); box.innerHTML = '';
  let done = {}; try { done = JSON.parse(localStorage.getItem('liftReadyDone') || '{}'); } catch (e) { }
  LESSONS.forEach((d, i) => { const b = document.createElement('button'); b.className = 'item' + (done[i] ? ' done' : ''); b.innerHTML = '<b></b><span></span>'; b.firstChild.textContent = i + ' · ' + d.title; b.lastChild.textContent = d.blurb; b.onclick = () => openStart(i); box.appendChild(b); });
  $('menu').hidden = false;
}
let pendingLesson = 1;
function openStart(n) {
  pendingLesson = n; const d = LESSONS[n];
  $('menu').hidden = true; $('startTitle').textContent = 'Lesson ' + n + ': ' + d.title; $('startText').textContent = d.blurb;
  $('startGoals').textContent = (testMode() ? 'TEST mode: mistakes show on the finish card. ' : 'PRACTICE mode: each mistake shows a −1 and a tip. ') + 'Each mistake costs 1 point and you keep going.' + (d.timer ? ' You have ' + mmss(d.timer) + '.' : '');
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
$('tipRestart').onclick = () => startLesson(L.on ? L.n : 0);
$('tipBack').onclick = () => putBack();
$('unpause').onclick = () => togglePause(false);

// ---------- tipping over ----------
const hist = [];
function tipOver(kind) {
  if (T.tipped) return;
  T.tipped = true; T.tipT = 0; T.tipKind = kind; T.tipSide = T.aLat >= 0 ? -1 : 1; T.v = 0;
  mistake('TIPPED OVER', kind === 'side' ? 'Too fast for the turn' + (T.forkH > 0.5 ? ' with the load up high' : '') + '. Slow right down before you turn, and keep the load low.' : 'The load tipped the truck forward: too heavy, too high, too far out on the forks, tilted forward up high, or a sudden stop.');
  hap('crash'); crashSound();
  const w = T.carried ? T.carried.w + ' kg load' : 'no load';
  $('tipWhy').textContent = (kind === 'side'
    ? 'It went over SIDEWAYS. You turned too sharply for your speed (' + Math.round(Math.abs(T.v0 || 0) * 3.6) + ' km/h)' + (T.forkH > 0.4 ? ', with the forks ' + Math.round(T.forkH * 100) + ' cm up' : '') + ' (' + w + '). A forklift is narrow and heavy at the back: slow right down before every turn and travel with the forks low.'
    : 'It went over FORWARD (' + w + ', forks ' + Math.round(T.forkH * 100) + ' cm up). The load pulled the centre of gravity past the front wheels: too heavy, too far out on the forks, raised too high, tilted forward up high, or a sudden stop with the load up.')
    + (T.belt ? ' Your seatbelt kept you inside the overhead guard.' : ' You had NO SEATBELT on: in a real tip-over you could be thrown out and crushed by the overhead guard.');
  setTimeout(() => { if (T.tipped) $('tipped').hidden = false; }, 1300);
}
function putBack() {
  const s = hist.find(h => h.risk < 0.5 && now - h.t > 2.5) || hist[hist.length - 1];
  T.tipped = false; TR.tip.rotation.set(0, 0, 0); TR.tip.position.set(0, 0, 0);
  if (s) { T.x = s.x; T.z = s.z; T.h = s.h; }
  T.v = 0; T.steer = 0; T.aLat = 0; T.aLong = 0; T.forkH = T.carried ? 0.15 : Math.min(T.forkH, 0.1); T.tilt = T.carried ? 4 : 0;
  hist.length = 0; $('tipped').hidden = true; msg('Truck back on its wheels. Slow, low and square!', 2.5);
}
function tipAnim(dt) {
  T.tipT += dt; const a = Math.min(1, T.tipT / 1.1), e = a * a;
  if (T.tipKind === 'side') {          // roll over the outside edge (rotation about the truck's long axis)
    const th = e * 80 * DEG * T.tipSide, pz = 0.5 * T.tipSide;
    TR.tip.rotation.set(th, 0, 0); TR.tip.position.set(0, pz * Math.sin(th), pz - pz * Math.cos(th));
  } else {                             // nose down over the front wheels
    const ph = -e * 65 * DEG, px = 0.3;
    TR.tip.rotation.set(0, 0, ph); TR.tip.position.set(px - px * Math.cos(ph), -px * Math.sin(ph), 0);
  }
}

// ---------- inputs: keyboard ----------
const keys = new Set();
const TOUCH = { thr: 0, brk: 0, steer: null, lift: 0, tilt: 0, ss: 0, horn: false };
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
  if (c === 'Comma' || c === 'ArrowLeft') lookSide(-1);
  else if (c === 'Period' || c === 'ArrowRight') lookSide(1);
  else if (c === 'KeyT') toggleLaser();
  else if (c === 'KeyY') cycleFcam();
  else if (c === 'KeyU') toggleBird();
  else if (c === 'Equal' || c === 'NumpadAdd') birdZoom(-1);
  else if (c === 'Minus' || c === 'NumpadSubtract') birdZoom(1);
  else if (c === 'KeyK') toggleBelt();
  else if (c === 'KeyX') togglePB();
  else if (c === 'KeyF') setDir(1);
  else if (c === 'KeyN') setDir(0);
  else if (c === 'KeyR') setDir(T.dir === -1 ? 1 : -1);
  else if (c === 'KeyV') cycleView();
  else if (c === 'KeyB') toggleLook();
  else if (c === 'KeyG') toggleVocab();
  else if (c === 'KeyL') leaveTruck();
  else if (c === 'KeyH') hornPress();
}
function toggleBelt() { kgFlash('belt'); T.belt = !T.belt; T.left = false; msg(T.belt ? 'Seatbelt buckled' : 'Seatbelt OFF', 1.2); hap('tap'); clickSound(); }
function togglePB() { kgFlash('pb'); T.pb = !T.pb; msg(T.pb ? 'Park brake ON' : 'Park brake off', 1.2); clickSound(); }
function setDir(d) {
  kgFlash(d === 1 ? 'fwd' : d === 0 ? 'neu' : 'rev');
  if (T.dir === d) return;
  T.dir = d; clickSound();
  if (d === -1) { msg('REVERSE: look behind (B) before you move', 1.8); }
  if (d === 1 && T.look) { T.look = false; }
}
function toggleLook() { kgFlash('look'); T.look = !T.look; if (T.look) SIDE.d = 0; }
// fl3: look beside you. One tap = a quick glance; a second tap soon after = turn right round. The head comes back by itself.
function lookSide(d) {
  kgFlash('side'); const t = performance.now() / 1000;
  const twice = SIDE.d === d && t - SIDE.tapT[d] < 0.6;
  SIDE.tapT[d] = t; SIDE.d = d; SIDE.full = twice; SIDE.until = t + (twice ? 2.2 : 1.3);
  if (T.look) T.look = false;
}
function sideAngle() {
  const t = performance.now() / 1000;
  if (SIDE.d && ((SIDE.d < 0 ? keys.has('Comma') || keys.has('ArrowLeft') : keys.has('Period') || keys.has('ArrowRight')) || (PAD.held && PAD.held[SIDE.d]))) SIDE.until = Math.max(SIDE.until, t + 0.25);
  if (!SIDE.d || t > SIDE.until) { SIDE.d = 0; return 0; }
  return -SIDE.d * (SIDE.full ? 125 : 75) * DEG;     // a = h - lookAng: right (+z side) is h + 90 degrees
}
function toggleLaser() { kgFlash('laser'); SET.laser = SET.laser === 'on' ? 'off' : 'on'; saveSet(); paintAids(); msg('Fork laser ' + (SET.laser === 'on' ? 'ON' : 'OFF'), 1.2); }
function cycleFcam() { kgFlash('cam'); SET.fcam = SET.fcam === 'auto' ? 'on' : SET.fcam === 'on' ? 'off' : 'auto'; saveSet(); paintAids(); msg('Fork camera: ' + SET.fcam.toUpperCase() + (SET.fcam === 'auto' ? ' (shows when a pallet is close)' : ''), 1.6); }
function toggleBird() { kgFlash('bird'); SET.bird = SET.bird === 'off' ? 'on' : SET.bird === 'on' ? 'big' : 'off'; saveSet(); paintAids(); msg("Bird's-eye: " + (SET.bird === 'on' ? 'ON' : SET.bird === 'big' ? 'BIG' : 'OFF'), 1.2); }
// fl6: bird's-eye zoom (Close / Medium / Wide): tap the picture, or + / - keys
const BZ = [2.6, 3.6, 4.6, 6.5], BZN = ['CLOSE', 'MEDIUM', 'WIDE', 'WIDER'];
function birdZoom(d) { SET.bz = clamp((SET.bz ?? 1) + d, 0, BZ.length - 1); saveSet(); paintAids(); msg("Bird's-eye zoom: " + BZN[SET.bz], 1.0); }
function paintAids() {
  $('laserBtn').classList.toggle('on', SET.laser === 'on');
  const f = $('fcamBtn'); f.innerHTML = 'CAM: ' + SET.fcam.toUpperCase() + '<kbd>Y</kbd>'; f.classList.toggle('on', SET.fcam === 'on'); f.classList.toggle('auto', SET.fcam === 'auto');
  $('birdBtn').classList.toggle('on', SET.bird !== 'off'); document.body.classList.toggle('birdOn', SET.bird !== 'off'); document.body.classList.toggle('birdBig', SET.bird === 'big');
  $('birdBtn').innerHTML = "BIRD'S-EYE" + (SET.bird === 'big' ? ' BIG' : '') + '<kbd>U</kbd>';
  $('beZoom').textContent = BZN[SET.bz ?? 1];
}
function hornPress() { kgFlash('horn'); T.hornT = now; }
function togglePause(v) { paused = v === undefined ? !paused : v; $('pauseCard').hidden = !paused; $('pauseBtn').classList.toggle('on', paused); if (paused) audioQuiet(); }

// ---------- inputs: touch ----------
function holdBtn(el, on, off) {
  const down = (e) => { e.preventDefault(); startAudio(); el.setPointerCapture && el.setPointerCapture(e.pointerId); el.classList.add('on'); on(e); };
  const up = () => { el.classList.remove('on'); off(); };
  el.addEventListener('pointerdown', down); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
}
holdBtn($('brakeBtn'), () => TOUCH.brk = 1, () => TOUCH.brk = 0);
holdBtn($('hornBtn'), () => { TOUCH.horn = true; hornPress(); }, () => TOUCH.horn = false);
{ const g = $('gasBtn'); const set = (e) => { const r = g.getBoundingClientRect(); TOUCH.thr = clamp(0.35 + 0.65 * (r.bottom - e.clientY) / r.height, 0.35, 1); };
  g.addEventListener('pointerdown', (e) => { e.preventDefault(); startAudio(); g.setPointerCapture(e.pointerId); set(e); });
  g.addEventListener('pointermove', (e) => { if (g.hasPointerCapture && g.hasPointerCapture(e.pointerId)) set(e); });
  const up = () => { TOUCH.thr = 0; }; g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up); g.addEventListener('lostpointercapture', up); }
document.querySelectorAll('#hyd button').forEach(b => { const h = b.dataset.h;
  holdBtn(b, () => { if (h === 'up') TOUCH.lift = 1; if (h === 'down') TOUCH.lift = -1; if (h === 'back') TOUCH.tilt = 1; if (h === 'fwd') TOUCH.tilt = -1; if (h === 'ssl') TOUCH.ss = -1; if (h === 'ssr') TOUCH.ss = 1; },
    () => { if (h === 'up' || h === 'down') TOUCH.lift = 0; if (h === 'back' || h === 'fwd') TOUCH.tilt = 0; if (h === 'ssl' || h === 'ssr') TOUCH.ss = 0; }); });
document.querySelectorAll('#dirLever button').forEach(b => b.addEventListener('click', () => { startAudio(); setDir(+b.dataset.dir); }));
{ const w = $('wheelWrap'); let a0 = 0, s0 = 0, act = false;
  const ang = (e) => { const r = w.getBoundingClientRect(); return Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))); };
  w.addEventListener('pointerdown', (e) => { if (e.target.closest('#hornBtn')) return; e.preventDefault(); startAudio(); w.setPointerCapture(e.pointerId); act = true; a0 = ang(e); s0 = TOUCH.steer ?? T.steer; });
  w.addEventListener('pointermove', (e) => { if (!act) return; let d = wrapA(ang(e) - a0); TOUCH.steer = clamp(s0 + d / (150 * DEG), -1, 1); a0 = ang(e); s0 = TOUCH.steer; });
  const up = () => { act = false; TOUCH.steer = null; }; w.addEventListener('pointerup', up); w.addEventListener('pointercancel', up); }
$('beltBtn').onclick = () => { startAudio(); toggleBelt(); };
$('pbBtn').onclick = () => { startAudio(); togglePB(); };
$('viewBtn').onclick = () => cycleView();
$('lookBtn').onclick = () => toggleLook();
$('lookLBtn').onclick = () => lookSide(-1);
$('lookRBtn').onclick = () => lookSide(1);
$('laserBtn').onclick = () => toggleLaser();
$('fcamBtn').onclick = () => cycleFcam();
$('birdBtn').onclick = () => toggleBird();
$('beIn').onclick = (e) => { e.stopPropagation(); birdZoom(-1); }; $('beOut').onclick = (e) => { e.stopPropagation(); birdZoom(1); };
$('beLabel').onclick = () => { SET.bird = SET.bird === 'big' ? 'on' : 'big'; saveSet(); paintAids(); };
$('vocabBtn').onclick = () => toggleVocab();
$('leaveBtn').onclick = () => leaveTruck();

// ---------- tilt steering (phones) ----------
const TILT = window.Tilt || null, HAP = window.Haptics || null, PD = window.PhoneDrive || null;
if (PD) { PD.init({ mode: 'twoway', turnSwap: true }); PD.buildSettings($('pdBox')); }
// Dec 4 2026 (Rory): flashing yellow START STEPS arrows (/assets/startsteps.js, loaded by phonedrive.js): 0 first, then these in order.
(window.StartStepsQ = window.StartStepsQ || []).push({ steps: [
  { id: 'belt', el: '#beltBtn', need: () => !T.belt, text: 'Buckle your <b>SEATBELT</b> first.', key: 'Press <kbd>K</kbd> to buckle your <b>SEATBELT</b>.' },
  { id: 'pb', el: '#pbBtn', need: () => T.pb, text: 'Release the <b>PARK BRAKE</b> to drive.', key: 'Press <kbd>X</kbd> to release the <b>PARK BRAKE</b>.' }] });
function tiltOn() { try { return !!(TILT && TILT.read().on); } catch (e) { return false; } }
function hap(n) { try { if (HAP && HAP.enabled()) HAP.play(n); } catch (e) { } }
(function setupTilt() {
  const b = $('tiltBtn'); b.hidden = true; if (!TILT) { $('tiltBox').hidden = true; }
  if (TILT) try { TILT.buildPanel($('tiltBox'), { title: 'TILT TO STEER', help: 'Hold the phone sideways like a steering wheel and turn it. Tap 0 to set straight. Lift, tilt and the levers stay on the screen.' }); } catch (e) { }
  const v = $('vibBtn'); if (!HAP) { v.hidden = true; return; }
  const pv = () => { v.textContent = 'VIBRATION: ' + (HAP.enabled() ? 'ON' : 'OFF'); v.classList.toggle('on', HAP.enabled()); };
  v.onclick = () => { HAP.setEnabled(!HAP.enabled()); pv(); }; pv();
})();

// ---------- game controller (USB or Bluetooth) ----------
// Same idea as flight/sim.js: the browser Gamepad API, auto-detected. Xbox / PlayStation / most others report the
// 'standard' layout. Left stick = steer, RT = accelerator, LT = brake, right stick up / down = lift / lower,
// right stick left / right = tilt back / forward, A = horn, B = direction (forward / reverse), X = look behind,
// Y = view, LB / RB = side-shift, D-pad up = seatbelt, down = park brake, left = neutral, right = leave truck,
// Back / Select = vocab, Start / Options = pause. SETTINGS shows it live.
const PAD = { on: false, id: '', prev: [], active: false, steer: 0, thr: 0, brk: 0, lift: 0, tilt: 0, ss: 0, horn: false };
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
  PAD.steer = DZ(ax[0] || 0); PAD.thr = val(7); PAD.brk = val(6);
  PAD.lift = -DZ(ax[3] || 0, 0.25); PAD.tilt = -DZ(ax[2] || 0, 0.35);
  PAD.ss = (down(5) ? 1 : 0) - (down(4) ? 1 : 0); PAD.horn = down(0);
  const cardOpen = !$('start').hidden;
  if (cardOpen) { edge(0, () => $('goBtn').click()); edge(9, () => $('goBtn').click()); }
  else {
    edge(0, () => hornPress()); edge(1, () => keyAction('KeyR')); edge(2, () => keyAction('KeyB')); edge(3, () => keyAction('KeyV'));
    edge(12, () => keyAction('KeyK')); edge(13, () => keyAction('KeyX')); edge(14, () => keyAction('KeyN')); edge(15, () => keyAction('KeyL'));
    edge(8, () => keyAction('KeyG')); edge(9, () => keyAction('KeyP'));
    edge(10, () => lookSide(-1)); edge(11, () => lookSide(1));
  }
  PAD.held = { '-1': down(10), '1': down(11) };
  if (PAD.steer || PAD.thr > 0.05 || PAD.brk > 0.05 || PAD.lift || PAD.tilt || b.some(x => x && x.pressed)) PAD.active = true;
  PAD.prev = b.map((x, i) => down(i));
  if (!$('setPanel').hidden) {
    const bt = b.map((x, i) => x && x.pressed ? i : null).filter(x => x !== null);
    $('padTest').innerHTML = '<b></b><br>Steer <b>' + PAD.steer.toFixed(2) + '</b> · accelerator <b>' + Math.round(PAD.thr * 100) + '%</b> · brake <b>' + Math.round(PAD.brk * 100) + '%</b> · lift <b>' + PAD.lift.toFixed(2) + '</b> · tilt <b>' + PAD.tilt.toFixed(2) + '</b><br>Buttons pressed: <b>' + (bt.length ? bt.join(', ') : 'none') + '</b><br><small>' + ax.map((v, i) => '<span>axis ' + i + ': ' + (+v).toFixed(2) + '</span>').join(' ') + '</small>';
    $('padTest').firstChild.textContent = padName(gp.id) + (gp.mapping === 'standard' ? ' · standard layout' : ' · not a standard layout (buttons may differ)');
  }
}

// combine keyboard, touch, tilt and the controller
function readInputs(dt) {
  const k = (c) => keys.has(c);
  let thr = Math.max(k('KeyW') ? (k('ShiftLeft') || k('ShiftRight') ? 1 : 0.6) : 0, TOUCH.thr), brk = Math.max(k('KeyS') || k('Space') ? 1 : 0, TOUCH.brk);
  let st = null, src = 'kb';
  const kd = (k('KeyD') ? 1 : 0) - (k('KeyA') ? 1 : 0);
  if (kd) st = kd;
  if (TOUCH.steer !== null) { st = TOUCH.steer; src = 'direct'; }
  if (tiltOn() && TOUCH.steer === null && !kd) { try { const ps = PD ? PD.steer() : null; st = clamp(ps !== null ? ps : TILT.read().steer, -1, 1); src = 'direct'; } catch (e) { } }
  // fl4 THROTTLE SLIDER (left edge): up = forward, down = reverse. It picks the direction lever for you when the truck
  // is stopped; pulled the other way while rolling it brakes first. Let go and it springs back: the truck slows to a stop.
  let cb = 0;
  if (PD && PD.sliderOn()) {
    const sl = PD.throttle();
    if (sl.v) {
      const want = Math.sign(sl.v), m = Math.abs(sl.v);
      if (T.dir !== want) { if (Math.abs(T.v) < 0.05) setDir(want); else brk = Math.max(brk, m); }
      if (T.dir === want) thr = Math.max(thr, m);
    } else if (thr < 0.02 && brk < 0.02) cb = 1.2;      // slider at stop / let go: slow down like a real truck off the pedal
  }
  let lift = (k('ArrowUp') ? 1 : 0) - (k('ArrowDown') ? 1 : 0) || TOUCH.lift;
  let tilt = (k('KeyQ') ? 1 : 0) - (k('KeyE') ? 1 : 0) || TOUCH.tilt;
  let ss = (k('KeyC') ? 1 : 0) - (k('KeyZ') ? 1 : 0) || TOUCH.ss;
  let horn = k('KeyH') || TOUCH.horn;
  if (PAD.active) {
    if (PAD.steer) { st = PAD.steer; src = 'direct'; }
    thr = Math.max(thr, PAD.thr); brk = Math.max(brk, PAD.brk); if (PAD.lift) lift = PAD.lift; if (PAD.tilt) tilt = PAD.tilt; if (PAD.ss) ss = PAD.ss; horn = horn || PAD.horn;
  }
  if (OVR) { if (OVR.thr !== undefined) thr = OVR.thr; if (OVR.brk !== undefined) brk = OVR.brk; if (OVR.steer !== undefined) { st = OVR.steer; src = 'direct'; } if (OVR.lift !== undefined) lift = OVR.lift; if (OVR.tilt !== undefined) tilt = OVR.tilt; if (OVR.ss !== undefined) ss = OVR.ss; if (OVR.horn) horn = true; }
  if (horn) T.hornT = now;
  Object.assign(I, { cb, thr, brk, lift, tilt, ssc: ss, horn, steerIn: st !== null && Math.abs(st) > 0.05 });
  // steering: keyboard turns the wheel at a steady rate; touch, tilt and the stick go straight to where you point
  let target = st;
  if (target === null) target = SET.centre === 'on' ? 0 : T.steer;
  const rate = src === 'direct' ? 4.5 : (target === 0 && kd === 0 ? 2.2 : 1.6);
  T.steer += clamp(target - T.steer, -rate * dt, rate * dt);
}

// ---------- physics step ----------
function step(dt) {
  if (paused) return;
  now += dt;
  if (!L.on || L.done) { readInputs(dt); return; }
  if (T.tipped) { tipAnim(dt); return; }
  readInputs(dt);
  const W = T.carried ? T.carried.w : 0;
  // drive
  const v0 = T.v;
  let acc = 0;
  if (T.pb) { if (I.thr > 0.1 && !msgT) msg('The PARK BRAKE is on (X)', 1.5); T.v *= Math.max(0, 1 - 8 * dt); if (Math.abs(T.v) < 0.02) T.v = 0; }
  else {
    // the accelerator sets a target speed (more pedal = faster); the brake pedal also works as an inching pedal
    const mf = M_TRUCK / (M_TRUCK + W);
    const vt = T.dir * I.thr * (T.dir > 0 ? VMAX_F : VMAX_R) * (1 - 0.85 * I.brk);
    if (T.dir !== 0 && I.thr > 0.02 && (T.dir > 0 ? T.v < vt : T.v > vt)) { acc = clamp((vt - T.v) * 2.5, -1.8 * mf, 1.8 * mf); T.v += acc * dt; }
    else { if (T.dir === 0 && I.thr > 0.1 && !msgT) msg('NEUTRAL: pick F (forward) or R (reverse)', 1.5); const d = 0.6 * dt; T.v = Math.abs(T.v) <= d ? 0 : T.v - Math.sign(T.v) * d; }
    if (I.cb && I.thr < 0.02) { const d = I.cb * dt; T.v = Math.abs(T.v) <= d ? 0 : T.v - Math.sign(T.v) * d; }
    if (I.brk > 0) { const d = I.brk * 4.2 * dt; T.v = Math.abs(T.v) <= d ? 0 : T.v - Math.sign(T.v) * d; }
    T.v = clamp(T.v, -VMAX_R, VMAX_F);
  }
  T.aLong = (T.v - v0) / dt;
  const delta = T.steer * DMAX;
  const w = T.v * Math.tan(delta) / WB;
  T.aLat = T.v * w; T.v0 = T.v;
  // move (and stop if something is in the way)
  const nx = { x: T.x + T.v * Math.cos(T.h) * dt, z: T.z + T.v * Math.sin(T.h) * dt, h: T.h + w * dt, forkH: T.forkH, tilt: T.tilt, ss: T.ss };
  if (T.v !== 0 || w !== 0) {
    const r = checkPose(nx);
    for (const ch of r.cones) knockCone(ch.c, ch.part);
    if (r.hit) {
      if (r.hit.kind === 'coach') {        // fl2: the forks touched the pallet face, not the pockets: say why (a point only if it was a real bump)
        if (Math.abs(T.v) > 0.9) mistake(r.hit.title, r.hit.why); else coachTip(r.hit.why);
        hap('bump');
      } else if (r.hit.kind !== 'soft') { mistake(r.hit.title, r.hit.why); hap('bump'); if (r.hit.kind === 'person') r.hit.obj.hit = true; bumpSound(); }
      T.v = 0; T.aLong = 0; T.aLat = 0;
    } else { T.x = nx.x; T.z = nx.z; T.h = wrapA(nx.h); }
  }
  // hydraulics: lift, tilt, side-shift
  hydraulics(dt);
  // stability
  const risk = stability();
  T.rfT = T.rf > 1 ? (T.rfT || 0) + dt : 0; T.rlT = T.rl > 1 ? (T.rlT || 0) + dt : 0;
  if (T.rlT > 0.3) tipOver('side');
  else if (T.rfT > 0.3 && T.forkH > 0.35) tipOver('front');
  else if (T.rf > 1 && T.forkH <= 0.35 && !msgT) msg('The BACK wheels are lifting! Too heavy: set the load down.', 2);
  if (T.rl > 0.85) { T.rlW = (T.rlW || 0) + dt; if (T.rlW > 0.5) mistake('TURNED TOO FAST', 'Slow right down before you turn. A forklift is narrow with a heavy back end, and it tips sideways easily.'); } else T.rlW = 0;
  if (T.rf > 0.92 && T.forkH > 0.35) { T.rfW = (T.rfW || 0) + dt; if (T.rfW > 0.4) mistake('NEARLY TIPPED FORWARD', 'Heavy or high load: no sudden stops, never tilt forward up high, and keep the load close to the backrest.'); } else T.rfW = 0;
  rules(dt);
  if (risk < 0.5 && stopped()) { if (!hist.length || now - hist[0].t > 0.5) { hist.unshift({ t: now, x: T.x, z: T.z, h: T.h, risk }); if (hist.length > 30) hist.pop(); } }
  updatePeople(dt);
  lessonTick(dt);
}
function hydraulics(dt) {
  const p = T.carried;
  // lift
  if (I.lift) {
    if (Math.abs(T.v) > 0.25 && (T.forkH > 0.35 || p)) mistake('LIFTED WHILE MOVING', 'Raise and lower the forks only when the truck is stopped. Moving with the load going up makes the truck tippy.');
    const rate = I.lift > 0 ? (p ? 0.3 : 0.42) : 0.5;
    let nh = clamp(T.forkH + I.lift * rate * dt, 0, FORK_MAX);
    if (p && I.lift > 0 && staticRf() > 1 && nh > 0.25) { nh = Math.max(T.forkH, 0.25); if (mistake('OVER CAPACITY', 'This load is heavier than the capacity plate allows at this load centre (1800 kg at 500 mm). The back wheels lift. Set it down.')) msg('TOO HEAVY: the back wheels are lifting!', 2.5); }
    // a carried load comes to rest on the floor or a beam on the way down
    if (p && nh < T.forkH) {
      const ld = loadGeom({ ...T, forkH: T.forkH }), [cx, cz] = toWorld(T, FACE + p.lc, T.ss + p.lat);
      let support = 0;
      for (const r of RACKS) if (cx > r.x0 && cx < r.x1 && Math.abs(cz - (r.z0 + r.z1) / 2) < 0.2) for (const yb of r.beams) if (yb <= ld.y0 + 0.001 && yb > support) support = yb;
      if (nh - 0.03 <= support) { setDown(p, support); }
    }
    const pose = { x: T.x, z: T.z, h: T.h, forkH: nh, tilt: T.tilt, ss: T.ss };
    const r = checkPose(pose);
    if (r.hit && r.hit.kind !== 'soft' && r.hit.kind !== 'person') { if (!msgT) msg(r.hit.part === 'load' ? 'The load is touching something: it can\'t go that way' : 'The forks are touching something', 1.5); }
    else T.forkH = nh;
    // forks in a pallet + lifting = pick it up
    if (!T.carried && I.lift > 0) for (const q of PALLETS) {
      if (q.carried) continue;
      const pk = pocketOK(q, T);
      if (pk.ok && pk.depth > 0.3 && T.forkH - 0.03 > q.y + 0.004) { pickUp(q, pk); break; }
    }
  }
  if (I.tilt) T.tilt = clamp(T.tilt + I.tilt * 4 * dt, -6, 10);
  if (I.ssc) T.ss = clamp(T.ss + I.ssc * 0.15 * dt, -0.1, 0.1);
  if (T.carried) { T.carried.y = Math.max(0, T.forkH - 0.03); }
  T.hyd = !!(I.lift || I.tilt || I.ssc);
}
function pickUp(q, pk) {
  if (q.stat) {   // a pallet stored in the north racks: make it a real one
    q.stat = false; q.mesh = palletMesh(q.loadH, 'box'); scene.add(q.mesh);
    msg('That pallet belongs in the rack, but you can move it.', 2);
  }
  q.carried = true; q.lc = pk.lx - FACE; q.lat = pk.lz - T.ss;
  if (pk.depth < 0.8) mistake('FORKS NOT ALL THE WAY IN', 'Drive the forks at least two-thirds of the way in (all the way is best) before you lift. The load centre moves out and the truck can tip forward.');
  TR.car.add(q.mesh);                      // the pallet now rides on the carriage (it tilts with the mast)
  q.mesh.position.set(q.lc, -0.03, q.lat); q.mesh.rotation.set(0, 0, 0);
  T.carried = q; hap('tap');
  if (staticRf() > 1) msg('Very heavy: ' + q.w + ' kg. Check the capacity plate!', 2.5);
  else msg('Load: ' + q.w + ' kg', 1.5);
}
function setDown(q, y) {
  const [cx, cz] = toWorld(T, FACE + q.lc, T.ss + q.lat);
  q.carried = false; q.x = cx; q.z = cz; q.y = y; q.h = T.h;
  scene.add(q.mesh); placeMesh(q);
  T.carried = null; T.forkH = Math.max(T.forkH, y - 0.02);
  msg(y > 0 ? 'Load set on the beam' : 'Load on the floor', 1.4);
}
function knockCone(c, part) {
  c.down = true; c.mesh.rotation.z = Math.PI / 2 * (Math.random() < 0.5 ? 1 : -1); c.mesh.rotation.y = Math.random() * 3; c.mesh.position.y = 0.17;
  if (part === 'tail') mistake('TAIL SWING HIT A CONE', 'The back of a forklift swings OUT when you turn (rear-wheel steering). Look at the tail before and during every turn, and leave room.');
  else mistake('HIT A CONE', 'Cones mark where the truck must not go. Slow down and steer earlier.');
}

// ---------- the safety rules (checked every step) ----------
function zoneLimit() { if (T.z > 40 || (T.x > 27 && T.z < 14.5)) return LIM_SLOW; return LIM; }
function rules(dt) {
  const sp = Math.abs(T.v);
  if (sp > 0.3 && !T.belt) mistake('NO SEATBELT', 'Buckle the seatbelt before the truck moves. If it tips, the seatbelt keeps you inside the overhead guard.');
  // forks low while travelling
  if (sp > 0.6 && T.forkH > 0.3) { T.hiT = (T.hiT || 0) + dt; if (T.hiT > 0.8) mistake('TRAVELLING WITH THE FORKS UP', 'Travel with the forks low: about 10 to 15 cm off the floor. Creep (very slowly) only when you are lining up at a rack.'); } else T.hiT = 0;
  if (T.carried && sp > 0.6 && T.tilt < 1.5) { T.tbT = (T.tbT || 0) + dt; if (T.tbT > 1.5) mistake('LOAD NOT TILTED BACK', 'With a load on, tilt the mast back a little so the load rests against the backrest and can\'t slide off.'); } else T.tbT = 0;
  // speed
  const lim = zoneLimit();
  if (sp > lim + 0.15) { T.spT = (T.spT || 0) + dt; if (T.spT > 1.5) mistake('SPEEDING', 'Walking speed or slower: ' + Math.round(lim * 3.6) + ' km/h here. A forklift can\'t stop or turn fast with a load.'); } else T.spT = 0;
  // reverse: look behind
  if (T.v < -0.3 && !T.look) { L.revT += dt; if (L.revT > 1.2) mistake('NOT LOOKING BEHIND IN REVERSE', 'When you drive backward, turn and look the way you are going (B) the whole time.'); } else L.revT = 0;
  // horn at blind corners
  for (let i = 0; i < HORN.length; i++) {
    const z = HORN[i], inside = T.x > z.x0 && T.x < z.x1 && T.z > z.z0 && T.z < z.z1;
    if (inside && !L.inZone.has(i)) { L.inZone.add(i); if (sp > 0.2 && now - T.hornT > 5) mistake('NO HORN AT A BLIND CORNER', 'At a blind corner (a STOP · HORN box), slow down and sound the horn so people around the corner know you are coming.'); }
    else if (!inside) L.inZone.delete(i);
  }
  // people close by
  if (sp > 0.5) { const body = rectPoly(T, REAR, FACE + (T.carried ? T.carried.lc + 0.6 : FORKLEN), -HALFW - 0.1, HALFW + 0.1); for (const pe of PEOPLE) if (polyDist(body, pe.x, pe.z) < 0.9) mistake('TOO CLOSE TO A PERSON', 'Keep well away from people walking. Slow down, sound the horn, stop and let them pass.'); }
  // tail warning
  if (Math.abs(T.steer) > 0.3 && sp > 0.15 && !msgT) {
    const tail = rectPoly(T, REAR - 0.35, -1.2, -HALFW - 0.35, HALFW + 0.35);
    if (CONES.some(c => !c.down && polyCircle(tail, c.x, c.z, 0.17)) || PEOPLE.some(p => polyCircle(tail, p.x, p.z, 0.3))) msg('Watch the tail!', 1.0);
  }
}

// ---------- fl6: grab the levers with the mouse (or a finger) ----------
// Blue = LIFT (drag down/toward you = forks up, drag up = forks down), yellow = TILT (drag down = tilt back, up = tilt forward),
// green = SIDE-SHIFT (drag left / right). Let go and the lever springs back to the middle, like the real one.
{
  const rc = new THREE.Raycaster(), ndc = new THREE.Vector2(), el = renderer.domElement, NAMES = ['LIFT lever', 'TILT lever', 'SIDE-SHIFT lever'];
  let grab = null;
  const pick = (e) => { ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); rc.setFromCamera(ndc, camera);
    const hs = rc.intersectObjects(TR.levers, true).filter(h => h.object.userData.lever !== undefined); return hs.length ? hs[0].object.userData.lever : -1; };
  const apply = (e) => { if (!grab) return; const dx = (e.clientX - grab.x) / 60, dy = (e.clientY - grab.y) / 60;
    const v = clamp(grab.i === 2 ? dx : dy, -1, 1), z = Math.abs(v) < 0.15 ? 0 : v;
    if (grab.i === 0) TOUCH.lift = z; else if (grab.i === 1) TOUCH.tilt = z; else TOUCH.ss = z; };
  const let_go = () => { if (!grab) return; if (grab.i === 0) TOUCH.lift = 0; else if (grab.i === 1) TOUCH.tilt = 0; else TOUCH.ss = 0; grab = null; el.style.cursor = ''; };
  el.addEventListener('pointerdown', (e) => { if (viewMode !== 'seat' || VOC.on || paused) return; const i = pick(e); if (i < 0) return;
    e.preventDefault(); startAudio(); el.setPointerCapture(e.pointerId); grab = { i, x: e.clientX, y: e.clientY }; el.style.cursor = 'grabbing';
    kgFlash(['lift', 'tilt', 'ss'][i]); msg(NAMES[i] + (i === 2 ? ': drag left / right' : ': drag down = pull back, up = push forward'), 1.4); });
  el.addEventListener('pointermove', (e) => { if (grab) { apply(e); return; } if (e.pointerType === 'mouse' && viewMode === 'seat') el.style.cursor = pick(e) >= 0 ? 'grab' : ''; });
  el.addEventListener('pointerup', let_go); el.addEventListener('pointercancel', let_go); el.addEventListener('lostpointercapture', let_go);
}

// ---------- camera views ----------
const VIEWS = ['seat', 'chase', 'overhead'];
let viewMode = 'seat', lookAng = 0, lookUp = 0;
const camPos = new THREE.Vector3(), camTgt = new THREE.Vector3();
function setView(v) { viewMode = v; $('viewBtn').innerHTML = 'VIEW: ' + v.toUpperCase() + '<kbd>V</kbd>'; camSnap = true; }
function cycleView() { kgFlash('view'); setView(VIEWS[(VIEWS.indexOf(viewMode) + 1) % VIEWS.length]); }
let camSnap = true;
function updateCamera(dt) {
  TR.root.updateMatrixWorld(true);
  const F = new THREE.Vector3(Math.cos(T.h), 0, Math.sin(T.h)), P = new THREE.Vector3(T.x, 0, T.z);
  let pos, tgt, up = new THREE.Vector3(0, 1, 0);
  const lookT = T.look ? Math.PI * 0.92 : sideAngle();
  lookAng += clamp(lookT - lookAng, -5 * dt, 5 * dt);
  if (VOC.on) {
    const k = innerHeight < 520 ? 0.78 : 1;
    pos = TR.root.localToWorld(new THREE.Vector3(3.3 * k, 2.7 * k + 0.3, -3.6 * k)); tgt = TR.root.localToWorld(new THREE.Vector3(-0.5, 1.0, 0));
  } else if (viewMode === 'seat') {
    pos = TR.tip.localToWorld(new THREE.Vector3(-0.9, 2.0, -0.08));
    const a = T.h - lookAng * (1), dirv = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
    lookUp += clamp((T.look ? 0 : clamp((T.forkH - 0.9) * 1.1, 0, 3.2)) - lookUp, -3 * dt, 3 * dt);   // look up at a raised load (through the overhead guard)
    tgt = pos.clone().add(dirv.multiplyScalar(4)).add(new THREE.Vector3(0, (T.look ? -0.9 : -1.0) + lookUp, 0));
    if (T.tipped) tgt = TR.tip.localToWorld(new THREE.Vector3(3, 1.2, 0));
  } else if (viewMode === 'chase') {
    const back = T.look ? -1 : 1;
    pos = P.clone().add(F.clone().multiplyScalar(-6.5 * back)).add(new THREE.Vector3(0, 3.6, 0)); tgt = P.clone().add(F.clone().multiplyScalar(1.0 * back)).add(new THREE.Vector3(0, 0.9, 0));
  } else {
    pos = new THREE.Vector3(T.x, 17, T.z + 0.01); tgt = P.clone(); up = new THREE.Vector3(0, 0, -1);
  }
  const k = camSnap || viewMode === 'seat' && !VOC.on ? 1 : 1 - Math.exp(-6 * dt);
  camPos.lerp(pos, k); camTgt.lerp(tgt, k); camSnap = false;
  camera.position.copy(camPos); camera.up.copy(up); camera.lookAt(camTgt);
  const sd = !T.look && SIDE.d; $('lookBadge').hidden = !(T.look || sd) || VOC.on;
  $('lookBadge').textContent = T.look ? 'LOOKING BEHIND' : sd ? 'LOOKING ' + (SIDE.d < 0 ? 'LEFT' : 'RIGHT') : '';
}

// ---------- VOCAB labels ----------
const VOC = { on: false, els: [] };
const VOCAB = [
  ['Mast', 'mast', [0, 2.15, -0.38], '', 'The tall upright frame at the front. The carriage and forks slide up and down it. It tilts forward and back.'],
  ['Carriage', 'car', [0, 0.42, 0.45], '', 'The plate the forks hang on. It moves up and down the mast.'],
  ['Forks', 'car', [0.95, 0.05, 0.3], '', 'The two steel arms that go into the pallet pockets and carry the load.'],
  ['Load backrest', 'car', [0, 1.2, -0.2], '', 'The grill above the carriage. It stops the load from falling back toward you.'],
  ['Overhead guard', 'body', [-0.6, 2.28, -0.5], '', 'The roof cage. It protects you from falling objects (and if the truck tips, if you stay inside it with your seatbelt on).'],
  ['Counterweight', 'body', [-1.95, 1.15, -0.3], '', 'The heavy block at the back. It balances the load on the forks, like a teeter-totter.'],
  ['Steer axle (back wheels)', 'body', [-1.5, 0.5, -0.55], '', 'The BACK wheels steer. When you turn, the back of the truck swings OUT: watch the tail.'],
  ['Drive wheels', 'body', [0, 0.7, -0.55], '', 'The front wheels drive the truck and carry most of the load. They do not steer.'],
  ['Lift lever', 'body', [-0.3, 1.43, 0.33], 'ctl', 'Pull back = forks up, push forward = forks down (here: Up / Down arrows or LIFT / LOWER).'],
  ['Tilt lever', 'body', [-0.3, 1.43, 0.42], 'ctl', 'Pull back = mast tilts back toward you, push = tilts forward (Q / E or TILT).'],
  ['Direction lever', 'body', [-0.28, 1.42, -0.17], 'ctl', 'Forward, Neutral, Reverse (F / N / R). Neutral and the park brake when you get off.'],
  ['Seatbelt', 'body', [-1.1, 1.66, -0.2], 'ctl', 'Always on. If the truck tips, stay in the seat, hold on and lean away.'],
  ['Capacity plate', 'body', [0.13, 0.98, 0.32], 'ctl', 'The data plate: the most this truck can lift (1800 kg at a 500 mm load centre). Never go over it.'],
  ['Load centre', 'car', [0.5, 0.14, 0], 'idea', 'The distance from the fork face to the middle of the load. Farther out = the truck can lift less.'],
  ['Stability triangle', 'root', [-0.55, 0.05, 0], 'idea', 'Front wheels + the middle of the steer axle make a triangle. Keep the centre of gravity inside it or the truck tips.'],
];
function toggleVocab() {
  kgFlash('vocab');
  VOC.on = !VOC.on; $('vocabBtn').classList.toggle('on', VOC.on);
  $('vocabLayer').hidden = !VOC.on; $('gloss').hidden = !VOC.on; TR.tri.visible = VOC.on; TR.lcm.visible = VOC.on;
  document.body.classList.toggle('vocabOn', VOC.on); vocabOffset();
  if (VOC.on && !VOC.els.length) {
    for (const v of VOCAB) { const d = document.createElement('div'); d.className = 'vl ' + v[3]; d.textContent = v[0]; $('vocabLayer').appendChild(d); VOC.els.push(d); }
    $('gloss').innerHTML = '<h3>VOCAB (G to hide)</h3>' + VOCAB.map(v => '<p><b>' + v[0] + ':</b> ' + v[4] + '</p>').join('');
  }
  camSnap = true;
}
function vocabOffset() {      // VOCAB: the truck sits in the space to the right of the glossary
  const w = innerWidth, h = innerHeight;
  if (VOC.on) { const g = $('gloss').getBoundingClientRect(); camera.setViewOffset(w, h, -Math.round((g.right + 8) / 2), 0, w, h); } else camera.clearViewOffset();
}
addEventListener('resize', () => vocabOffset());
function updateVocab() {
  if (!VOC.on) return;
  const w = innerWidth, h = innerHeight, parts = { mast: TR.mast, car: TR.car, body: TR.body, root: TR.root };
  VOCAB.forEach((v, i) => {
    const p = parts[v[1]].localToWorld(new THREE.Vector3(...v[2])).project(camera);
    const el = VOC.els[i]; if (p.z > 1) { el.style.display = 'none'; return; }
    el.style.display = ''; el.style.left = ((p.x + 1) / 2 * w) + 'px'; el.style.top = ((1 - p.y) / 2 * h - 14) + 'px';
  });
}

// ---------- truck visuals ----------
function updateTruck(dt) {
  TR.root.position.set(T.x, 0, T.z); TR.root.rotation.y = -T.h;
  const d = T.steer * DMAX; for (const w of TR.rw) w.rotation.y = d;
  const roll = T.v * dt / 0.33; TR.fw.forEach(w => w.rotation.z -= roll);
  TR.swheel.rotation.z = -T.steer * 5;
  TR.mast.rotation.z = T.tilt * DEG;
  TR.car.position.set(0.17, T.forkH - 0.3, T.ss);
  TR.inner.position.y = Math.max(0, T.forkH - 1.0);
  TR.levers[0].rotation.z = -I.lift * 0.4; TR.levers[1].rotation.z = -I.tilt * 0.4; TR.levers[2].rotation.x = I.ssc * 0.4;
  TR.dirLever.rotation.y = -T.dir * 0.5;
  TR.beacon.material.color.setHex(Math.sin(now * 9) > 0 ? 0xffa000 : 0x553300);
  TR.spot.visible = T.dir === -1;
}

// ---------- KEY GUIDE (fl2, Rory's idea from Motocross) ----------
// A small card with ONLY the keys this lesson uses (with the game-controller and phone versions). A row lights up while
// you use it. KEYS in the top bar (and SETTINGS) turns it on / off; on by default, remembered in this browser.
const KG = {
  belt: ['K', 'Seatbelt', 'D-pad ↑', 'SEATBELT'], pb: ['X', 'Park brake', 'D-pad ↓', 'BRAKE (top)'], fwd: ['F', 'Forward', 'B', 'F'], neu: ['N', 'Neutral', 'D-pad ←', 'N'],
  rev: ['R', 'Reverse', 'B', 'R'], gas: ['W', 'Accelerator', 'RT', 'GAS'], brake: ['S', 'Brake', 'LT', 'BRAKE'], steer: ['A / D', 'Steer', 'Left stick', 'Wheel'],
  lift: ['↑ / ↓', 'Lift / lower', 'Right stick ↑↓', 'LIFT / LOWER'], tilt: ['Q / E', 'Tilt back / fwd', 'Right stick ←→', 'TILT'], ss: ['Z / C', 'Side-shift', 'LB / RB', 'SHIFT'],
  horn: ['H', 'Horn', 'A', 'HORN'], look: ['B', 'Look behind', 'X', 'LOOK'], side: ['← / →', 'Look left / right', 'Stick click', '◀ ▶'],
  laser: ['T', 'Fork laser', '', 'LASER'], cam: ['Y', 'Fork camera', '', 'CAM'], bird: ['U  + / −', "Bird's-eye (big, zoom)", '', "BIRD'S-EYE"], view: ['V', 'View', 'Y', 'VIEW'], vocab: ['G', 'Vocab labels', 'Back', 'VOCAB'], leave: ['L', 'Leave truck', 'D-pad →', 'LEAVE'],
};
const KG_SETS = [
  ['belt', 'pb', 'fwd', 'rev', 'neu', 'gas', 'brake', 'steer', 'lift', 'tilt', 'look', 'leave'],
  ['belt', 'horn', 'fwd', 'neu', 'pb', 'lift', 'tilt', 'steer', 'view', 'vocab', 'leave'],
  ['belt', 'pb', 'fwd', 'rev', 'neu', 'gas', 'brake', 'steer', 'look', 'leave'],
  ['belt', 'pb', 'fwd', 'neu', 'gas', 'brake', 'steer', 'view', 'leave'],
  ['belt', 'pb', 'fwd', 'rev', 'neu', 'gas', 'brake', 'steer', 'lift', 'tilt', 'look', 'leave'],
  ['belt', 'pb', 'fwd', 'rev', 'neu', 'gas', 'brake', 'steer', 'lift', 'tilt', 'look', 'leave'],
  ['belt', 'pb', 'fwd', 'rev', 'neu', 'gas', 'brake', 'steer', 'lift', 'tilt', 'look', 'leave'],
  ['belt', 'pb', 'fwd', 'rev', 'neu', 'gas', 'brake', 'steer', 'lift', 'tilt', 'ss', 'look', 'horn', 'leave'],
  ['belt', 'pb', 'fwd', 'rev', 'neu', 'gas', 'brake', 'steer', 'lift', 'tilt', 'look', 'horn', 'leave'],
];
const kgT = {};
function kgFlash(id) { kgT[id] = performance.now(); }
let kgDev = '', kgLesson = -1;
for (const i of [0, 4, 5, 6, 7, 8]) KG_SETS[i].splice(KG_SETS[i].indexOf('look') + 1, 0, 'side', 'laser', 'cam', 'bird');
for (const i of [2, 3]) KG_SETS[i].push('side');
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
  const t = performance.now(), live = { gas: I.thr > 0.02, brake: I.brk > 0.02, steer: I.steerIn, lift: !!I.lift, tilt: !!I.tilt, ss: !!I.ssc, horn: now - T.hornT < 0.25 };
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
  uiT -= dt; if (uiT > 0) return; uiT = 0.08;
  $('spd').textContent = (Math.abs(T.v) * 3.6).toFixed(1);
  $('limitSign').textContent = Math.round(zoneLimit() * 3.6);
  $('dF').className = 'd' + (T.dir === 1 ? ' on' : ''); $('dN').className = 'd' + (T.dir === 0 ? ' on' : ''); $('dR').className = 'd' + (T.dir === -1 ? ' on rv' : '');
  ['dirF', 'dirN', 'dirR'].forEach((id, i) => { const on = T.dir === [1, 0, -1][i]; $(id).classList.toggle('on', on); $(id).classList.toggle('rv', on && i === 2); });
  $('forkShow').textContent = Math.round(T.forkH * 100) + ' cm' + (T.forkH > 0.3 && Math.abs(T.v) > 0.3 ? ' ⚠' : '');
  dashExtras();
  $('tiltShow').textContent = (T.tilt > 0.5 ? Math.round(T.tilt) + '° back' : T.tilt < -0.5 ? Math.round(-T.tilt) + '° fwd' : '0° level');
  $('loadShow').textContent = T.carried ? T.carried.w + ' kg' : 'none';
  const r = T.risk || 0, f = $('stabFill'); f.style.width = Math.min(100, r * 100) + '%'; f.style.background = r < 0.6 ? '#22c55e' : r < 0.85 ? '#f59e0b' : '#ef4444';
  $('stabShow').textContent = r < 0.6 ? 'OK' : r < 0.85 ? 'CAREFUL' : 'DANGER';
  $('stabWarn').hidden = !(r > 0.85 && L.on && !T.tipped && !L.done);
  $('lBelt').className = T.belt ? 'ok' : 'lit'; $('lPb').className = T.pb ? 'lit' : 'ok';
  $('beltBtn').classList.toggle('on', T.belt); $('pbBtn').classList.toggle('on', T.pb); $('lookBtn').classList.toggle('on', T.look);
  document.body.classList.toggle('testMode', testMode()); $('testBadge').hidden = !testMode();
}

// ---------- sound (Web Audio; starts on the first key or tap; silent when the page is hidden or closed) ----------
const AU = { ctx: null };
function startAudio() {
  if (AU.ctx && AU.ctx.state === 'suspended') audioResume();
  if (AU.ctx || SET.sound !== 'on' || document.hidden) return;
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(); AU.ctx = c;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420;
    AU.eng = c.createGain(); AU.eng.gain.value = 0; lp.connect(AU.eng); AU.eng.connect(c.destination);
    AU.o1 = c.createOscillator(); AU.o1.type = 'sawtooth'; AU.o1.frequency.value = 50; AU.o1.connect(lp); AU.o1.start();
    AU.hyd = c.createGain(); AU.hyd.gain.value = 0; AU.hyd.connect(c.destination);
    const hl = c.createBiquadFilter(); hl.type = 'bandpass'; hl.frequency.value = 900; hl.connect(AU.hyd);
    AU.o2 = c.createOscillator(); AU.o2.type = 'sawtooth'; AU.o2.frequency.value = 220; AU.o2.connect(hl); AU.o2.start();
    AU.horn = c.createGain(); AU.horn.gain.value = 0; AU.horn.connect(c.destination);
    AU.h1 = c.createOscillator(); AU.h1.type = 'square'; AU.h1.frequency.value = 415; AU.h2 = c.createOscillator(); AU.h2.type = 'square'; AU.h2.frequency.value = 523;
    const hf = c.createBiquadFilter(); hf.type = 'lowpass'; hf.frequency.value = 1800; AU.h1.connect(hf); AU.h2.connect(hf); hf.connect(AU.horn); AU.h1.start(); AU.h2.start();
    AU.bp = c.createGain(); AU.bp.gain.value = 0; AU.bp.connect(c.destination);
    AU.b1 = c.createOscillator(); AU.b1.type = 'sine'; AU.b1.frequency.value = 1150; AU.b1.connect(AU.bp); AU.b1.start();
  } catch (e) { AU.ctx = null; }
}
function audioQuiet() { if (!AU.ctx) return; try { AU.eng.gain.value = 0; AU.hyd.gain.value = 0; AU.horn.gain.value = 0; AU.bp.gain.value = 0; } catch (e) { } }
// Rory (Road Ready / Sky Ready): the sound kept playing after the simulator was closed. Silence it when the page is hidden, close it when the page goes away.
function audioStop(close) {
  const c = AU.ctx; if (!c) return;
  audioQuiet();
  if (close) { try { AU.o1.stop(); AU.o2.stop(); AU.h1.stop(); AU.h2.stop(); AU.b1.stop(); } catch (e) { } try { c.close(); } catch (e) { } AU.ctx = null; }
  else if (c.state === 'running') c.suspend().catch(() => { });
}
function audioResume() { if (AU.ctx && !document.hidden && AU.ctx.state === 'suspended') AU.ctx.resume().catch(() => { }); }
document.addEventListener('visibilitychange', () => { if (document.hidden) audioStop(false); else audioResume(); });
addEventListener('pagehide', () => audioStop(true));
addEventListener('beforeunload', () => audioStop(true));
document.querySelectorAll('a[href]').forEach(a => a.addEventListener('click', () => audioStop(true)));
function soundTick() {
  if (!AU.ctx || document.hidden || AU.ctx.state !== 'running') return;
  const run = L.on && !L.done && !paused && !T.tipped && SET.sound === 'on';
  const t = AU.ctx.currentTime;
  AU.eng.gain.setTargetAtTime(run ? 0.05 + 0.06 * I.thr : 0, t, 0.08);
  AU.o1.frequency.setTargetAtTime(48 + 45 * I.thr + 12 * Math.abs(T.v), t, 0.1);
  AU.hyd.gain.setTargetAtTime(run && T.hyd ? 0.025 : 0, t, 0.05);
  AU.o2.frequency.setTargetAtTime(I.lift > 0 ? 260 : 200, t, 0.1);
  AU.horn.gain.setTargetAtTime(run && now - T.hornT < 0.12 ? 0.07 : 0, t, 0.02);
  const beep = run && T.dir === -1 && (Math.abs(T.v) > 0.03 || I.thr > 0) && (now % 0.8) < 0.4;
  AU.bp.gain.setTargetAtTime(beep ? 0.035 : 0, t, 0.01);
}
function beep(f, t0, dur, vol = 0.05, type = 'square') {
  const a = AU.ctx; if (!a || SET.sound !== 'on' || document.hidden) return;
  const o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.value = f; g.gain.value = vol; o.connect(g); g.connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur);
}
const clickSound = () => beep(1600, 0, 0.02, 0.03);
const tickSound = () => { beep(660, 0, 0.08, 0.04, 'sine'); beep(990, 0.09, 0.1, 0.04, 'sine'); };
const bumpSound = () => beep(90, 0, 0.18, 0.12, 'sawtooth');
function crashSound() {
  const a = AU.ctx; if (!a || SET.sound !== 'on' || document.hidden) return;
  const n = a.createBuffer(1, a.sampleRate * 0.8, a.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2);
  const s = a.createBufferSource(), g = a.createGain(); g.gain.value = 0.25; s.buffer = n; s.connect(g); g.connect(a.destination); s.start();
}
let stabBeepT = 0;

// ---------- settings panel ----------
function toggleSettings() { const p = $('setPanel'); p.hidden = !p.hidden; $('setBtn').classList.toggle('on', !p.hidden); }
$('setBtn').onclick = (e) => { e.stopPropagation(); toggleSettings(); };
document.addEventListener('pointerdown', (e) => { const p = $('setPanel'); if (!p.hidden && !p.contains(e.target) && !e.target.closest('#setBtn')) { p.hidden = true; $('setBtn').classList.remove('on'); } });
function paintSet() {
  $('modeBtn').textContent = 'MODE: ' + (testMode() ? 'TEST' : 'PRACTICE'); $('modeBtn').classList.toggle('on', testMode());
  $('soundBtn').textContent = 'SOUND: ' + (SET.sound === 'on' ? 'ON' : 'OFF');
  $('centreBtn').textContent = 'SELF-CENTRING STEERING: ' + (SET.centre === 'on' ? 'ON' : 'OFF (like a real truck)');
}
$('modeBtn').onclick = () => { SET.mode = testMode() ? 'practice' : 'test'; saveSet(); paintSet(); updateUI(1); msg('Mode: ' + SET.mode.toUpperCase() + '. Restart the lesson for a fresh score.', 2.5); };
$('soundBtn').onclick = () => { SET.sound = SET.sound === 'on' ? 'off' : 'on'; saveSet(); paintSet(); if (SET.sound === 'on') startAudio(); else audioQuiet(); };
$('centreBtn').onclick = () => { SET.centre = SET.centre === 'on' ? 'off' : 'on'; saveSet(); paintSet(); };
$('pauseBtn').onclick = () => togglePause();
$('buildShow').textContent = BUILD;
paintSet(); paintAids();

// ---------- fl3: fork height gauge, level chip, back wheels ----------
const GMAX = FORK_MAX;
(function buildGauge() {
  const b = $('gBands'), pct = (y) => (100 - y / GMAX * 100) + '%';
  for (const yb of [1.6, 3.2]) {
    const band = document.createElement('div'); band.style.top = pct(yb + 0.5); band.style.height = (0.44 / GMAX * 100) + '%'; band.style.background = yb < 2.4 ? '#22c55e' : '#3b82f6'; b.appendChild(band);
    const m = document.createElement('div'); m.className = 'm'; m.style.top = pct(yb); b.appendChild(m);
  }
})();
let rwHintDone = -1;
function dashExtras() {
  const gh = $('gauge').getBoundingClientRect().height; $('gPtr').style.top = Math.round((1 - T.forkH / GMAX) * (gh - 3)) + 'px';
  const lv = $('lvlShow'); let txt = 'floor', cls = 'lvl';
  if (T.forkH >= 3.26 && T.forkH <= 3.7) { txt = 'BEAM 2 ✔ clears'; cls += ' l2'; }
  else if (T.forkH >= 1.66 && T.forkH <= 2.1) { txt = 'BEAM 1 ✔ clears'; cls += ' l1'; }
  else if (T.forkH > 3.7) txt = 'above beam 2';
  else if (T.forkH > 2.1) txt = (T.forkH > 3.0 ? 'nearly beam 2' : 'above beam 1');
  else if (T.forkH > 1.3) { txt = 'nearly beam 1'; cls += ' near'; }
  else if (T.forkH > 0.3) txt = 'below beam 1';
  else if (T.forkH > 0.02) txt = 'travel height';
  if (T.forkH > 2.8 && T.forkH < 3.26) cls += ' near';
  lv.textContent = txt; lv.className = cls;
  // back wheels: angle + which way the tail will swing
  const d = T.steer * DMAX / DEG;
  $('rwL').setAttribute('transform', 'translate(-12 9) rotate(' + (-d).toFixed(1) + ')'); $('rwR').setAttribute('transform', 'translate(12 9) rotate(' + (-d).toFixed(1) + ')');
  const a = Math.abs(d);
  $('rwArrow').setAttribute('d', a < 5 ? 'M0 0' : d > 0 ? 'M4 17 Q-10 20 -18 12 M-18 12 l5 -1 M-18 12 l1 5' : 'M-4 17 Q10 20 18 12 M18 12 l-5 -1 M18 12 l-1 5');
  $('rwShow').textContent = a < 5 ? 'Back wheels straight' : 'Back wheels ' + Math.round(a) + '° ' + (d > 0 ? 'right' : 'left') + (stopped() ? ': roll to turn' : ': tail swings ' + (d > 0 ? 'left' : 'right'));
  if (L.on && !L.done && stopped() && a > 35 && I.thr < 0.05 && rwHintDone !== L.t0 && !msgT) { rwHintDone = L.t0; msg('Stopped, so only the BACK wheels turn. The truck turns when it rolls (that is normal).', 3.2); }
  const db = $('dash').getBoundingClientRect(); $('aids').style.top = Math.round(db.bottom + 4) + 'px';
  $('laserShow').textContent = SET.laser !== 'on' ? 'off' : LZ.hit ? LZ.text : 'nothing ahead';
}

// ---------- fl3: GREEN FORK LASER ----------
// A laser on the carriage shines straight ahead at fork height. Where it lands it draws a short green line (as wide as the
// forks), so you can see the forks will hit the beam (line on the orange beam) or slide into the pockets (line on the
// pallet's dark openings). The dash shows the distance from the fork tips. Worked out with simple 2D boxes + heights.
const LZ = { hit: false, text: '', d: 0 };
const laserG = new THREE.Group(); scene.add(laserG); laserG.visible = false;
const LZMAT = new THREE.MeshBasicMaterial({ color: 0x39ff4a });
const laserLine = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.035, 0.3), LZMAT); laserG.add(laserLine);
// a real line laser fans out sideways: the line is painted on whatever surfaces it reaches, a little piece per ray
const LZ_SEG = [-1.5, -1.2, -0.9, -0.6, -0.3, 0.3, 0.6, 0.9, 1.2, 1.5].map(off => { const m = new THREE.Mesh(laserLine.geometry, LZMAT); laserG.add(m); return { off, m }; });
const laserDot = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), LZMAT); laserG.add(laserDot);
const laserBeam = new THREE.Mesh(new THREE.BoxGeometry(1, 0.006, 0.006), new THREE.MeshBasicMaterial({ color: 0x39ff4a, transparent: true, opacity: 0.35, depthWrite: false })); laserG.add(laserBeam);
function rayPoly(ox, oz, dx, dz, P) {      // nearest entry distance of the ray into a convex polygon (null if none / inside)
  let best = null, inside = true;
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length], ex = b[0] - a[0], ez = b[1] - a[1];
    if (ex * (oz - a[1]) - ez * (ox - a[0]) < 0) inside = false;
    const den = dx * ez - dz * ex; if (Math.abs(den) < 1e-9) continue;
    const t = ((a[0] - ox) * ez - (a[1] - oz) * ex) / den, u = ((a[0] - ox) * dz - (a[1] - oz) * dx) / den;
    if (t > 1e-4 && u >= 0 && u <= 1 && (best === null || t < best)) best = t;
  }
  return inside ? null : best;
}
function laserTargets(y, ox, oz, R) {
  const out = [], near = (x0, x1, z0, z1) => !(x1 < ox - R || x0 > ox + R || z1 < oz - R || z0 > oz + R);
  const add = (o, kind) => { if (near(o.x0, o.x1, o.z0, o.z1)) out.push([boxPoly(o), kind]); };
  for (const o of OBST) add(o, o.title.includes('TRAILER') ? 'trailer wall' : o.title.includes('OFFICE') ? 'office wall' : 'wall');
  for (const r of RACKS) {
    if (!near(r.x0 - 1, r.x1 + 1, r.z0 - 1, r.z1 + 1)) continue;
    const top = r.lesson ? r.beams[r.beams.length - 1] + 0.9 : 4.6;
    if (y > top) continue;
    for (const u of r.ups) { add({ x0: u - 0.05, x1: u + 0.05, z0: r.z0, z1: r.z0 + 0.08 }, 'upright'); add({ x0: u - 0.05, x1: u + 0.05, z0: r.z1 - 0.08, z1: r.z1 }, 'upright'); }
    for (const yb of r.beams) if (y >= yb - 0.12 && y <= yb) { add({ x0: r.x0, x1: r.x1, z0: r.z0, z1: r.z0 + 0.08 }, 'BEAM'); add({ x0: r.x0, x1: r.x1, z0: r.z1 - 0.08, z1: r.z1 }, 'BEAM'); }
    add(r.face === 'n' ? { x0: r.x0, x1: r.x1, z0: r.z1 + 0.25, z1: r.z1 + 0.29 } : { x0: r.x0, x1: r.x1, z0: r.z0 - 0.29, z1: r.z0 - 0.25 }, 'rack back');
  }
  for (const p of PALLETS) {
    if (p.carried || Math.abs(p.x - ox) > R || Math.abs(p.z - oz) > R) continue;
    if (y < p.y || y > p.y + 0.15 + p.loadH) continue;
    out.push([palPoly(p), y < p.y + 0.13 ? 'pallet pockets' : y < p.y + 0.15 ? 'pallet deck' : 'load']);
  }
  for (const pe of PEOPLE) if (y < 1.8) out.push([boxPoly({ x0: pe.x - 0.25, x1: pe.x + 0.25, z0: pe.z - 0.25, z1: pe.z + 0.25 }), 'PERSON']);
  for (const c of CONES) if (!c.down && y < 0.62) out.push([boxPoly({ x0: c.x - 0.15, x1: c.x + 0.15, z0: c.z - 0.15, z1: c.z + 0.15 }), 'cone']);
  return out;
}
function updateLaser() {
  LZ.hit = false;
  const on = SET.laser === 'on' && L.on && !T.tipped;
  if (!on) { laserG.visible = false; return; }
  const y = Math.max(0.02, T.forkH - 0.02), c = Math.cos(T.h), s = Math.sin(T.h);   // at the bottom of the forks: line above the beam = the pallet clears it
  const [ox, oz] = toWorld(T, FACE, T.ss);
  const R = 12; let best = null, kind = '';
  for (const [P, k] of laserTargets(y, ox, oz, R)) {
    if (/pallet|load/.test(k) && polyCircle(P, ox + c * 0.15, oz + s * 0.15, 0)) { laserG.visible = false; LZ.hit = true; LZ.d = 0; LZ.text = 'forks in the pallet'; return; }
    const t = rayPoly(ox, oz, c, s, P); if (t !== null && t < R && (best === null || t < best)) { best = t; kind = k; } }
  if (best === null) { laserG.visible = false; return; }
  const hx = ox + c * (best - 0.012), hz = oz + s * (best - 0.012);
  laserG.visible = true;
  laserLine.position.set(hx, y, hz); laserLine.rotation.set(0, -T.h, 0);
  const tg = laserTargets(y, ox, oz, R + 2);
  for (const sg of LZ_SEG) {
    const sx = ox - s * sg.off, sz = oz + c * sg.off; let b2 = null;
    for (const [P] of tg) { const t = rayPoly(sx, sz, c, s, P); if (t !== null && t < R && (b2 === null || t < b2)) b2 = t; }
    sg.m.visible = b2 !== null; if (b2 !== null) { sg.m.position.set(sx + c * (b2 - 0.012), y, sz + s * (b2 - 0.012)); sg.m.rotation.set(0, -T.h, 0); }
  }
  laserDot.position.set(hx, y, hz);
  laserBeam.scale.x = Math.max(0.01, best); laserBeam.position.set(ox + c * best / 2, y, oz + s * best / 2); laserBeam.rotation.set(0, -T.h, 0);
  const fromTips = best - FORKLEN;
  LZ.hit = true; LZ.d = fromTips;
  LZ.text = (fromTips <= 0.02 ? 'forks in' : fromTips.toFixed(2) + ' m') + ' · ' + kind;
}

// ---------- fl3: BIRD'S-EYE inset (looking straight down, forks pointing up the picture) ----------
const bcam = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 12);
function birdCam() {
  const show = SET.bird !== 'off' && L.on && !L.done && !VOC.on && !T.tipped;
  $('beLabel').hidden = !show; if (!show) return;
  const el = $('beLabel').getBoundingClientRect(), H = innerHeight;
  const w = Math.round(el.width - 6), h = Math.round(el.height - 24 - 30), x = Math.round(el.left + 3), y = Math.round(H - el.bottom + 3);
  if (w < 20 || h < 20) return;
  const [cx, cz] = toWorld(T, 0.2, 0), half = BZ[SET.bz ?? 1], asp = w / h;
  bcam.left = -half * asp; bcam.right = half * asp; bcam.top = half; bcam.bottom = -half; bcam.updateProjectionMatrix();
  bcam.position.set(cx, 9, cz); bcam.up.set(Math.cos(T.h), 0, Math.sin(T.h)); bcam.lookAt(cx, 0, cz);
  renderer.setScissorTest(true); renderer.setScissor(x, y, w, h); renderer.setViewport(x, y, w, h);
  renderer.render(scene, bcam);
  renderer.setScissorTest(false); renderer.setViewport(0, 0, innerWidth, innerHeight);
}

// ---------- main loop ----------
let last = performance.now(), acc = 0;
function frame(t) {
  requestAnimationFrame(frame);
  let dt = Math.min(0.05, (t - last) / 1000); last = t;
  padPoll();
  if (!FORK.manual) { acc += dt; while (acc >= 1 / 60) { step(1 / 60); acc -= 1 / 60; } }
  updateTruck(dt); updateCamera(dt); updateUI(dt); soundTick(); updateVocab();
  if (T.risk > 0.85 && L.on && !T.tipped) { stabBeepT -= dt; if (stabBeepT <= 0) { beep(1400, 0, 0.08, 0.04); stabBeepT = 0.3; } }
  updateLaser();
  renderer.render(scene, camera);
  forkCam();
  birdCam();
}
// ---------- FORK CAMERA (fl2) ----------
// From the seat the carriage and backrest hide the bottom of the pallet. Like the fork cameras on real trucks, a small
// picture shows the fork tips and the pallet pockets whenever the forks are low and a pallet is close in front.
const fcam = new THREE.PerspectiveCamera(72, 16 / 9, 0.03, 40);
let fcOn = false;
function forkCam() {
  let near = false;
  const can = L.on && !L.done && !VOC.on && !T.tipped && SET.fcam !== 'off';
  if (can && SET.fcam === 'on') near = true;
  else if (can && T.forkH < 0.6 && viewMode === 'seat' && !T.look && !SIDE.d) for (const p of PALLETS) {
    if (p.carried || p.stat || Math.abs(p.y - T.forkH) > 0.5) continue; const [lx, lz] = toLocal(T, p.x, p.z); if (lx > 0.4 && lx < 6 && Math.abs(lz) < 1.6) { near = true; break; }
  }
  fcOn = near; $('fcLabel').hidden = !near; if (!near) return;
  $('fcLabel').firstChild.textContent = SET.fcam === 'on' ? 'FORK CAMERA (Y = auto / on / off)' : 'FORK CAMERA: line the fork tips up with the two dark pockets';
  const el = $('fcLabel').getBoundingClientRect(), H = innerHeight;
  const w = Math.round(el.width), h = Math.round(el.height - 18), x = Math.round(el.left), y = Math.round(H - el.bottom);
  TR.car.updateMatrixWorld(true);
  fcam.position.copy(TR.car.localToWorld(new THREE.Vector3(0.06, 0.24, 0)));
  fcam.lookAt(TR.car.localToWorld(new THREE.Vector3(2.4, 0.0, 0)));
  fcam.aspect = w / h; fcam.updateProjectionMatrix();
  renderer.setScissorTest(true); renderer.setScissor(x, y, w, h); renderer.setViewport(x, y, w, h);
  renderer.render(scene, fcam);
  renderer.setScissorTest(false); renderer.setViewport(0, 0, innerWidth, innerHeight);
}

// ---------- test hook ----------
// FORK.lesson(n) starts lesson n at once. FORK.input({thr, brk, steer, lift, tilt, ss, horn}) holds inputs (null = off).
// FORK.step(n, dt) runs n physics steps right away (FORK.manual = true stops the real-time loop).
// FORK.state() returns the truck, the lesson step and the mistakes. FORK.key('KeyK') presses a key action.
const FORK = window.FORK = {
  manual: false,
  levers: () => TR.levers.map(l => { const v = l.localToWorld(new THREE.Vector3(0, 0.2, 0)).project(camera); const x = (v.x + 1) / 2 * innerWidth, y = (1 - v.y) / 2 * innerHeight; const el = document.elementFromPoint(x, y); return [Math.round(x), Math.round(y), el && el.tagName, el && el.id]; }),
  touch: () => ({ ...TOUCH }),
  lesson: (n) => { startAudio(); startLesson(n); return FORK.state(); },
  input: (o) => { OVR = o; },
  step: (n = 1, dt = 1 / 60) => { for (let i = 0; i < n; i++) step(dt); updateTruck(dt); return FORK.state(); },
  key: (c) => keyAction(c),
  teleport: (x, z, h) => { T.x = x; T.z = z; if (h !== undefined) T.h = h; T.v = 0; },
  set: (o) => Object.assign(T, o),
  state: () => ({ x: T.x, z: T.z, h: T.h, v: T.v, steer: T.steer, dir: T.dir, forkH: T.forkH, tilt: T.tilt, ss: T.ss, belt: T.belt, pb: T.pb, look: T.look, carried: T.carried ? T.carried.id : null,
    tipped: T.tipped, risk: T.risk, rf: T.rf, rl: T.rl, lesson: L.n, step: L.step, steps: L.steps.length, stepText: L.steps[L.step] ? L.steps[L.step].t : '', done: L.done, left: T.left, cnt: L.cnt,
    mistakes: MISTAKES.map(m => m.title), view: viewMode, vocab: VOC.on, pad: PAD.on, padActive: PAD.active, now }),
  pallets: () => PALLETS.filter(p => !p.stat).map(p => ({ id: p.id, x: p.x, z: p.z, h: p.h, y: p.y, w: p.w, carried: p.carried })),
  pallet: (k) => k === 'p' ? L.p : k === 'q' ? L.q : L.ps && L.ps[k],
  pocket: (id) => { const p = PALLETS.find(q => q.id === id); return p ? pocketOK(p, T) : null; },
  quiz: () => { for (let i = 0; i < QUIZ.length; i++) { const b = $('quizOpts').children[QUIZ[qi][2]]; b.click(); $('quizNext').click(); } return L.quizDone; },
  tip: (k) => { tipOver(k || 'side'); },
  putBack: () => putBack(),
  vocab: () => toggleVocab(),
  view: (v) => setView(v),
  leave: () => leaveTruck(),
  check: (dx = 0, dz = 0, dh = 0) => { const r = checkPose({ x: T.x + dx, z: T.z + dz, h: T.h + dh, forkH: T.forkH, tilt: T.tilt, ss: T.ss }); return r.hit ? { kind: r.hit.kind, title: r.hit.title, part: r.hit.part, obj: r.hit.obj && (r.hit.obj.id || r.hit.obj.name || r.hit.obj.title || r.hit.obj.x0) } : null; },
  mlog: () => MISTAKES.map(m => [m.title, +m.t.toFixed(1), +m.x.toFixed(2), +m.z.toFixed(2)]),
  lessons: LESSONS.length - 1,
  slots: () => L.slots,
  people: () => PEOPLE.map(p => [p.x, p.z]),
  freezePeople: () => PEOPLE.forEach(p => p.speed = 0),
  laser: () => { updateLaser(); return { ...LZ, vis: laserG.visible }; }, side: (d) => lookSide(d), aids: () => ({ laser: SET.laser, fcam: SET.fcam, bird: SET.bird, fcOn }),
};

// ---------- start ----------
flushBatch();
updateTruck(0);
const qs = new URLSearchParams(location.search).get('lesson'), qn = qs === null ? -1 : +qs;
if (qn >= 0 && qn < LESSONS.length) openStart(qn); else openMenu();
requestAnimationFrame(frame);
