// ==========================================================
//  RC READY - FIRST-PERSON (FPV) RC CAR SIMULATOR - rc1 (build 20261203-rc1)
//  Rory (Nov 30 2026): "Can you make a first POV RC car simulator? It'll help the children learn how to use the
//  controls for the car." "Wouldn't have to worry about any of the other signal and stuff like that." He picked
//  BOTH transmitter styles with a switch. Later: "a dirt plot that's kind of like a motocross track".
//
//  What it does:
//   - FPV camera on the front of a 1/10-size car (about 11 cm up), slight wide angle, vignette + a little video
//     static, OSD (REC, car battery volts, radio signal bars, speed). VIEW switches to a chase camera. Settings has an
//     optional video delay (0 / 60 / 120 / 200 ms).
//   - On-screen TRANSMITTER that moves live: PISTOL-GRIP (wheel + trigger) or TWO-STICK (left stick throttle, right
//     stick steering). Both have STEERING TRIM, THROTTLE TRIM, DUAL RATE (D/R) and a battery meter. The trim
//     buttons and the D/R knob can be clicked / tapped.
//   - Speed control like a real RC car: push = brake; stopped, back to neutral, push again = reverse.
//   - VOCAB (G): labels every part of the transmitter and the OSD; tap a label for a one-line meaning.
//   - World: a parking lot (cones, parked cars, stall lines: at RC size it feels huge) and a fenced dirt plot through
//     a gap on the east side (oval with rollers, banked berms and a tabletop jump: the car can get air).
//   - 9 lessons (0..8), easy to hard, Practice and Test modes, points, a timed course, free drive.
//   - Keyboard, phone touch (trigger + wheel, or two sticks), and a USB / Bluetooth game controller.
//  Coordinates: metres. x = east, z = south, y = up. Heading h: forward = (cos h, sin h). three.js rotation.y = -h.
//  The lot is x 0..60, z 0..40. The dirt plot is x 64..124, z 4..36 (oval centre 94,20, straights 14 m each side of
//  centre, turn radius 11, track 3.2 m wide). Simplified: no rollovers (RESET CAR puts it back), simple grip.
//  Test hook: window.RC (see the end of this file).
// ==========================================================
import * as THREE from 'three';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const DEG = Math.PI / 180;
const wrapA = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
const BUILD = window.RR_BUILD || 'rc';
const QS = new URLSearchParams(location.search);

// ---------- settings (saved) ----------
const SKEY = 'rcReadySet';
const SET = Object.assign({ sound: 'on', mode: 'practice', tx: 'pistol', dr: 100, lat: 0, touch: 'auto' }, (() => { try { return JSON.parse(localStorage.getItem(SKEY) || '{}'); } catch (e) { return {}; } })());
if (QS.get('tx') === 'twostick' || QS.get('tx') === 'pistol') SET.tx = QS.get('tx');
function saveSet() { try { localStorage.setItem(SKEY, JSON.stringify(SET)); } catch (e) { } }
const testMode = () => SET.mode === 'test';

// ---------- the car (1/10 size) ----------
const WB = 0.32, DMAX = 28 * DEG, VMAX = 9.0, VREV = 3.0, ACC = 7.0, BRAKE = 12.0;
const LEN = 0.46, WID = 0.24;
const TRIM_STEP = 0.02, TRIM_MAX = 15;          // trim clicks: +-15 clicks of 2%
const V_FULL = 8.4, V_EMPTY = 6.6;              // a 2-cell pack

// ---------- renderer / scene ----------
const view = $('view');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
view.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9cc7ea);
scene.fog = new THREE.Fog(0x9cc7ea, 60, 190);
const camera = new THREE.PerspectiveCamera(95, 1, 0.01, 400);
scene.add(new THREE.HemisphereLight(0xffffff, 0x556655, 1.7));
const sun = new THREE.DirectionalLight(0xffffff, 1.3); sun.position.set(30, 60, 20); scene.add(sun);
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

const matCache = {};
const mat = (c) => matCache[c] || (matCache[c] = new THREE.MeshLambertMaterial({ color: c }));
function box(w, h, d, c, x = 0, y = 0, z = 0, parent = scene) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c)); m.position.set(x, y, z); parent.add(m); return m; }
const BATCH = {};
function sbox(x0, y0, z0, x1, y1, z1, c) { (BATCH[c] = BATCH[c] || []).push([x0, y0, z0, x1, y1, z1]); }
function flushBatch() {
  const g = new THREE.BoxGeometry(1, 1, 1), m4 = new THREE.Matrix4();
  for (const c in BATCH) {
    const L = BATCH[c], im = new THREE.InstancedMesh(g, mat(+c), L.length);
    L.forEach((b, i) => { m4.makeScale(b[3] - b[0], b[4] - b[1], b[5] - b[2]).setPosition((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2); im.setMatrixAt(i, m4); });
    scene.add(im);
  }
}

// ---------- the ground ----------
const LOT = { x0: 0, x1: 60, z0: 0, z1: 40 };
const PLOT = { x0: 64, x1: 124, z0: 4, z1: 36 };
const OV = { cx: 94, cz: 20, half: 14, R: 11, hw: 1.6 };
const ROLLERS = [89, 91.5, 94, 96.5, 99];
const inRect = (r, x, z) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1;
const bump = (u) => Math.abs(u) < 1 ? 0.5 * (1 + Math.cos(Math.PI * u)) : 0;
function trackInfo(x, z) {   // dn = distance out from the track centre line (+ = outside the oval)
  const dx = x - OV.cx;
  if (Math.abs(dx) <= OV.half) return { dn: Math.abs(z - OV.cz) - OV.R, turn: false, north: z < OV.cz };
  const cx = OV.cx + Math.sign(dx) * OV.half;
  return { dn: Math.hypot(x - cx, z - OV.cz) - OV.R, turn: true, north: z < OV.cz };
}
function ground(x, z) {
  if (!inRect(PLOT, x, z)) return 0;
  const ti = trackInfo(x, z), d = Math.abs(ti.dn);
  let h = 0;
  const side = d < OV.hw ? 1 : d < OV.hw + 0.6 ? 1 - (d - OV.hw) / 0.6 : 0;
  if (ti.turn) h += 0.3 * bump((ti.dn - 1.9) / 0.9);                       // banked berm on the outside of each turn
  else if (ti.north) { for (const xr of ROLLERS) h += 0.12 * bump((x - xr) / 0.95) * side; }   // rollers
  else {                                                                     // tabletop (you ride it heading west)
    let p = 0;
    if (x > 102 && x < 104) p = 0.38 * (104 - x) / 2; else if (x >= 98.5 && x <= 102) p = 0.38; else if (x > 95.5 && x < 98.5) p = 0.38 * (x - 95.5) / 3;
    h += p * side;
  }
  return h;
}
function surface(x, z) {
  if (inRect(LOT, x, z)) return 'asphalt';
  if (inRect(PLOT, x, z) && Math.abs(trackInfo(x, z).dn) < OV.hw + 0.3) return 'dirt';
  return 'grass';
}
const SURF = { asphalt: { vmax: 1, grip: 10, drag: 1.3 }, dirt: { vmax: 0.9, grip: 7, drag: 1.8 }, grass: { vmax: 0.55, grip: 5, drag: 3.2 } };

{ // grass, lot, lines
  const g = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), mat(0x5d8a3a)); g.rotation.x = -Math.PI / 2; g.position.set(60, -0.002, 20); scene.add(g);
  const a = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), mat(0x4a4d52)); a.rotation.x = -Math.PI / 2; a.position.set(30, 0.0005, 20); scene.add(a);
  for (let x = 3; x <= 57; x += 3) { sbox(x - 0.05, 0, 0, x + 0.05, 0.003, 5.6, 0xe8e8e8); sbox(x - 0.05, 0, 34.4, x + 0.05, 0.003, 40, 0xe8e8e8); }
  sbox(0, 0, 5.55, 60, 0.003, 5.65, 0xe8e8e8); sbox(0, 0, 34.35, 60, 0.003, 34.45, 0xe8e8e8);
  // building north of the lot, trees and the school-yard feel
  sbox(-10, 0, -14, 70, 7, -1, 0xa36a4e); for (let x = -6; x < 68; x += 6) sbox(x, 2.5, -1.02, x + 3, 4.5, -0.98, 0x2b3b4e);
  sbox(26, 0, -1.02, 30, 2.6, -0.98, 0x334155);
  for (let k = 0; k < 26; k++) { const x = -15 + k * 7, z = k % 2 ? 50 : 48; sbox(x - 0.2, 0, z - 0.2, x + 0.2, 2.5, z + 0.2, 0x5b3d22); const t = new THREE.Mesh(new THREE.SphereGeometry(2.2, 8, 6), mat(0x2f6b2a)); t.position.set(x, 4, z); scene.add(t); }
}
// the dirt plot: a displaced plane coloured by track / off-track
{
  const W = PLOT.x1 - PLOT.x0, D = PLOT.z1 - PLOT.z0, nx = 240, nz = 128;
  const geo = new THREE.PlaneGeometry(W, D, nx, nz); geo.rotateX(-Math.PI / 2); geo.translate((PLOT.x0 + PLOT.x1) / 2, 0, (PLOT.z0 + PLOT.z1) / 2);
  const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), y = ground(x, z); p.setY(i, y + 0.004);
    const d = Math.abs(trackInfo(x, z).dn);
    if (d < OV.hw) c.setHex(0x7a5331).offsetHSL(0, 0, y * 0.25 + (Math.sin(x * 7 + z * 3) * 0.015)); else if (d < OV.hw + 0.5) c.setHex(0x8b6a45); else c.setHex(0x9a7b52).lerp(new THREE.Color(0x6f8a3d), 0.55);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  scene.add(new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true })));
  // tyre markers along the inside of the track and a start gate
  for (let a = 0; a < 360; a += 15) for (const sgn of [-1, 1]) {
    const cx = OV.cx + sgn * OV.half, r = OV.R - OV.hw - 0.3; if (Math.cos(a * DEG) * sgn < 0) continue;
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.06, 6, 10), mat(0x161616)); t.rotation.x = Math.PI / 2; t.position.set(cx + Math.cos(a * DEG) * r, ground(cx + Math.cos(a * DEG) * r, OV.cz + Math.sin(a * DEG) * r) + 0.06, OV.cz + Math.sin(a * DEG) * r); scene.add(t);
  }
  for (let x = OV.cx - OV.half; x <= OV.cx + OV.half; x += 1.5) for (const z of [OV.cz - OV.R + OV.hw + 0.3, OV.cz + OV.R - OV.hw - 0.3]) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.06, 6, 10), mat(0x161616)); t.rotation.x = Math.PI / 2; t.position.set(x, 0.07, z); scene.add(t); }
  sbox(84.9, 0, 7.2, 85.0, 0.6, 7.3, 0xdddddd); sbox(84.9, 0, 10.7, 85.0, 0.6, 10.8, 0xdddddd); sbox(84.9, 0.55, 7.2, 85.0, 0.62, 10.8, 0xd62828);
  sbox(84.95, 0.01, 7.4, 85.05, 0.015, 10.6, 0xffffff);
}

// ---------- walls (curbs, fences, parked cars) ----------
const OBST = [];
function wall(x0, z0, x1, z1, thing, c, h) { OBST.push({ x0, x1, z0, z1, thing }); if (c !== null) sbox(x0, 0, z0, x1, h, z1, c); }
const CURB = 0xb8b8b0, FENCE = 0x8a6a45;
wall(-0.3, -0.3, 60.3, 0, 'THE CURB', CURB, 0.15); wall(-0.3, 40, 60.3, 40.3, 'THE CURB', CURB, 0.15); wall(-0.3, 0, 0, 40, 'THE CURB', CURB, 0.15);
wall(60, 0, 60.3, 17, 'THE CURB', CURB, 0.15); wall(60, 23, 60.3, 40, 'THE CURB', CURB, 0.15);
wall(60.3, 16.8, 64, 17, 'THE FENCE', FENCE, 0.5); wall(60.3, 23, 64, 23.2, 'THE FENCE', FENCE, 0.5);
wall(63.8, 4, 64, 17, 'THE FENCE', FENCE, 0.5); wall(63.8, 23, 64, 36, 'THE FENCE', FENCE, 0.5);
wall(63.8, 3.8, 124.2, 4, 'THE FENCE', FENCE, 0.5); wall(63.8, 36, 124.2, 36.2, 'THE FENCE', FENCE, 0.5); wall(124, 4, 124.2, 36, 'THE FENCE', FENCE, 0.5);
{ const cols = [0xb91c1c, 0x1d4ed8, 0xe5e7eb, 0x111827, 0x15803d, 0x9ca3af, 0xca8a04];
  const parked = [[4.5, 0], [10.5, 1], [16.5, 2], [25.5, 3], [31.5, 4], [40.5, 5], [49.5, 6], [7.5, 2, 1], [19.5, 5, 1], [37.5, 0, 1], [52.5, 3, 1]];
  for (const [x, ci, south] of parked) {
    const z0 = south ? 35.2 : 0.4, z1 = z0 + 4.6, c = cols[ci];
    wall(x - 0.9, z0, x + 0.9, z1, 'A PARKED CAR', null);
    sbox(x - 0.9, 0.18, z0, x + 0.9, 0.9, z1, c); sbox(x - 0.8, 0.9, z0 + 1.2, x + 0.8, 1.45, z1 - 1.0, c); sbox(x - 0.78, 0.95, z0 + 1.15, x + 0.78, 1.4, z0 + 1.25, 0x223344);
    for (const wx of [x - 0.8, x + 0.62]) for (const wz of [z0 + 0.7, z1 - 1.3]) sbox(wx, 0, wz, wx + 0.18, 0.6, wz + 0.6, 0x111111);
  }
  for (const [x, z] of [[52, 10], [52, 30], [8, 31]]) { wall(x - 0.15, z - 0.15, x + 0.15, z + 0.15, 'A LIGHT POLE', 0x6b7280, 8); sbox(x - 0.3, 0, z - 0.3, x + 0.3, 0.5, z + 0.3, 0x9ca3af); }
}

// ---------- the car mesh ----------
function buildCar() {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body); scene.add(root);
  box(0.42, 0.05, 0.2, 0x222222, 0, 0.055, 0, body);                       // chassis
  const shell = box(0.36, 0.08, 0.2, 0x0891b2, -0.01, 0.12, 0, body);         // body shell
  box(0.14, 0.05, 0.17, 0x0b4f63, 0.04, 0.18, 0, body);                       // cab
  box(0.06, 0.012, 0.24, 0x111111, -0.2, 0.22, 0, body); box(0.02, 0.06, 0.012, 0x111111, -0.2, 0.18, 0.09, body); box(0.02, 0.06, 0.012, 0x111111, -0.2, 0.18, -0.09, body);   // wing
  box(0.004, 0.2, 0.004, 0x111111, -0.12, 0.25, 0.07, body);                  // receiver antenna
  box(0.035, 0.03, 0.035, 0x222222, 0.17, 0.16, 0, body);                      // FPV camera
  const wheels = [];
  for (const [x, z, front] of [[0.16, 0.12, 1], [0.16, -0.12, 1], [-0.16, 0.12, 0], [-0.16, -0.12, 0]]) {
    const piv = new THREE.Group(); piv.position.set(x, 0.055, z); body.add(piv);
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.045, 14), mat(0x151515)); w.rotation.x = Math.PI / 2; piv.add(w);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.047, 6), mat(0xd4d4d4)); hub.rotation.x = Math.PI / 2; piv.add(hub);
    wheels.push({ piv, w, front });
  }
  return { root, body, shell, wheels };
}
const CAR = buildCar();

// ---------- cones, rings, painted marks (per lesson) ----------
const LESSONG = new THREE.Group(); scene.add(LESSONG);
const CONES = [];
const coneGeo = new THREE.ConeGeometry(0.06, 0.18, 12); coneGeo.translate(0, 0.09, 0);
function cone(x, z, c = 0xff6a13) {
  const g = new THREE.Group(); const m = new THREE.Mesh(coneGeo, mat(c)); g.add(m);
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.012, 0.13), mat(0x222222)); b.position.y = 0.006; g.add(b);
  g.position.set(x, ground(x, z), z); LESSONG.add(g); CONES.push({ x, z, g, hit: false, vx: 0, vz: 0 }); return g;
}
function paint(x0, z0, x1, z1, c = 0xffd400) { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.004, z1 - z0), mat(c)); m.position.set((x0 + x1) / 2, 0.002, (z0 + z1) / 2); LESSONG.add(m); }
const ringG = new THREE.Group(); scene.add(ringG); ringG.visible = false;
const ringTorus = new THREE.Mesh(new THREE.TorusGeometry(1, 0.025, 6, 40), new THREE.MeshBasicMaterial({ color: 0x3dff5a })); ringTorus.rotation.x = Math.PI / 2; ringTorus.position.y = 0.02; ringG.add(ringTorus);
const ringPole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 6), new THREE.MeshBasicMaterial({ color: 0x3dff5a })); ringPole.position.y = 0.6; ringG.add(ringPole);
const ringFlag = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 8), new THREE.MeshBasicMaterial({ color: 0xffe14d })); ringFlag.rotation.x = Math.PI; ringG.add(ringFlag);
function showRing(r) {
  ringG.visible = !!r; if (!r) return;
  ringG.position.set(r[0], ground(r[0], r[1]), r[1]); ringTorus.scale.set(r[2], r[2], 1);
  ringTorus.material.color.setHex(r[3] ? 0x3dff5a : 0x3df0ff); ringPole.material.color.copy(ringTorus.material.color);
  ringFlag.position.y = 1.4 + Math.sin(now * 4) * 0.1;
}

// ---------- car state ----------
const T = { x: 8, z: 20, h: 0, v: 0, w: 0, y: 0, vy: 0, air: false, airT: 0, pitch: 0, roll: 0, steer: 0, thr: 0, volts: V_FULL, stTrim: 0, thTrim: 0, drift: 0, creep: 0,
  esc: { tapped: false, armed: false, braking: false }, slide: 0 };
let now = 0, paused = false;
const I = { st: 0, th: 0, steerIn: false, thrIn: 0 };   // raw stick / wheel / trigger positions (-1..1) after smoothing
let OVR = null;

// ---------- mistakes / score (same as the other Driving sims) ----------
const MISTAKES = [], lastM = {};
function mistake(title, why) {
  if (L.done || !L.on || L.def.free) return false;
  if (now - (lastM[title] ?? -1e9) < 3) return false;
  lastM[title] = now;
  MISTAKES.push({ t: now - L.t0, title, why });
  showScore();
  if (!testMode()) { $('minus').hidden = false; minusT = 1.1; tip(title, why); beep(880, 0, 0.12, 0.03); }
  hap('mistake');
  return true;
}
function showScore() { const n = MISTAKES.length; $('ptsChip').textContent = 'Points: ' + (n ? '−' + n : '0'); $('ptsChip').classList.toggle('neg', n > 0); $('mistBtn').textContent = 'MISTAKES (' + n + ')'; }
let minusT = 0, tipT = 0, msgT = 0;
function tip(title, why) { const b = $('tipBox'); b.innerHTML = '<b></b><span></span>'; b.firstChild.textContent = title; b.lastChild.textContent = why; b.hidden = false; tipT = 6; }
function msg(t, s = 2.2) { const m = $('msg'); m.textContent = t; m.hidden = false; msgT = s; }
const mmss = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
function fillList(el) {
  el.innerHTML = '';
  if (!MISTAKES.length) { const li = document.createElement('li'); li.className = 'none'; li.textContent = 'No mistakes. Well done!'; el.appendChild(li); return; }
  MISTAKES.forEach((m, k) => { const li = document.createElement('li'); const a = document.createElement('span'); a.className = 'mt'; a.textContent = (k + 1) + '. ' + mmss(m.t); const b = document.createElement('b'); b.textContent = m.title; const w = document.createElement('span'); w.className = 'mw'; w.textContent = m.why; li.append(a, b, w); el.appendChild(li); });
}

// ---------- lessons ----------
const L = { n: 0, on: false, done: false, step: 0, t0: 0, steps: [], def: null, timer: 0, flags: {}, ri: 0, reset: null, pilot: [8, 20] };
const at = (x, z, r) => Math.hypot(T.x - x, T.z - z) < r;
const stopped = () => Math.abs(T.v) < 0.08 && !T.air;
const isPistol = () => SET.tx === 'pistol';
const W = () => isPistol() ? 'the WHEEL' : 'the RIGHT STICK';
const GO = () => isPistol() ? 'pull the TRIGGER' : 'push the LEFT STICK up';
const PUSH = () => isPistol() ? 'push the TRIGGER' : 'pull the LEFT STICK down';
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const lane = (x0, x1, z, half, step = 2) => { for (let x = x0; x <= x1 + 0.01; x += step) { cone(x, z - half); cone(x, z + half); } };
const CPLOT = [[100.5, 9], [113, 10.5], [119, 20], [113, 29.5], [100.5, 31], [93, 31], [80, 31], [70, 24], [70, 16], [78, 9], [86, 9]].map(p => [p[0], p[1], 1.8]);

const LESSONS = [
  { title: 'Controls tour', start: [8, 20, 0],
    blurb: 'Meet the transmitter. Steer, go, brake, click the trims, change the dual rate, see the name of every part, switch the camera, then a 3-question quiz.',
    steps: () => [
      { t: () => 'Turn the steering all the way LEFT, then all the way RIGHT (' + W() + ', or A / D)', hint: 'Watch the transmitter picture at the bottom: it moves when you do. Let go and the steering springs back to the middle.', check: () => { if (I.st < -0.8) L.flags.sl = 1; if (I.st > 0.8) L.flags.sr = 1; return L.flags.sl && L.flags.sr; } },
      { t: () => cap(GO()) + ' a little to roll to the green ring, then ' + PUSH() + ' to stop IN it', hint: 'Keys: W to go, S to brake. A little throttle is plenty: the car is small and quick.', ring: [14, 20, 0.8, 1] },
      { t: 'Click STEERING TRIM both ways: the ◀ ▶ ST TRIM buttons on the transmitter (keys [ and ])', hint: 'Each click moves the "straight ahead" point a tiny bit. The little bar shows where the trim is.', check: () => L.flags.tl && L.flags.tr },
      { t: 'Now put the STEERING TRIM back to the middle (0)', hint: 'Count the clicks back. The trim bar is centred when it is at 0.', check: () => T.stTrim === 0 },
      { t: 'Turn the DUAL RATE down to 50% or less (click the D/R knob, or the - key)', hint: 'Dual rate is how far the front wheels turn at full steering. 100% = all the way.', check: () => SET.dr <= 50 },
      { t: 'Steer all the way and look at the front wheels (VIEW = chase). Then put D/R back to 100% (= key or the knob)', hint: 'At 50% the wheels turn only half as far: gentler, wider turns.', check: () => SET.dr === 100 },
      { t: 'Press VOCAB (G) to see the name of every part. Tap a name to read what it does. Press VOCAB again to hide', hint: 'The yellow labels are the transmitter. The green labels are the FPV screen (OSD).', check: () => { if (VOC.on) L.flags.vo = 1; return L.flags.vo && !VOC.on; } },
      { t: 'Press VIEW (V) to try the chase camera and the DRIVER STAND, then VIEW again to go back to FPV', hint: 'FPV = first-person view: what the tiny camera on the front of the car sees. DRIVER STAND = where RC racers stand to watch their car: when the car drives toward you, left and right are swapped.', check: () => { if (viewMode === 'chase') L.flags.ch = 1; return L.flags.ch && viewMode === 'fpv'; } },
      { t: 'Quick quiz: 3 questions', hint: '', onEnter: () => openQuiz(), check: () => L.flags.quiz },
    ] },
  { title: 'Throttle control: stop on a line', start: [6, 20, 0],
    blurb: 'Drive straight and stop ON the yellow line. Then go faster (over 15 km/h) and stop on a line farther away. Small, smooth throttle!',
    setup: () => { paint(23.7, 18.8, 24.3, 21.2); paint(39.7, 18.8, 40.3, 21.2); lane(10, 44, 20, 1.4, 4); },
    steps: () => [
      { t: () => cap(GO()) + ' to drive to the YELLOW LINE and stop with the car ON it', hint: () => 'Let go early: the car rolls on. ' + cap(PUSH()) + ' to brake.', ring: [24, 20, 0.55, 1], over: 25.8 },
      { t: 'Now go FASTER (over 15 km/h) and stop on the far yellow line', hint: 'The speed is on the right of the screen. Faster means a longer stop: start braking sooner.', ring: [40, 20, 0.6, 1], over: 41.8, fast: true },
    ] },
  { title: 'Steering around cones', start: [6, 20, 0],
    blurb: 'A slalom: weave left and right of the cones through the blue rings, then stop in the green ring. Steer smoothly and keep the speed down.',
    setup: () => { for (const x of [12, 17, 22, 27, 32]) cone(x, 20); },
    steps: () => [
      { t: 'Weave through the slalom: drive through each BLUE ring', hint: () => 'Steer with ' + W() + ' (A / D). Small steering moves! Hitting a cone costs a point.', rings: [[12, 18.6, 0.7], [17, 21.4, 0.7], [22, 18.6, 0.7], [27, 21.4, 0.7], [32, 18.6, 0.7]] },
      { t: 'Stop in the green ring', hint: 'Brake gently so you stop inside it.', ring: [40, 20, 0.8, 1] },
    ] },
  { title: 'Reverse and a three-point turn', start: [16, 20, 0],
    blurb: 'Learn the RC reverse: brake to a stop, back to neutral, push again. Back into a box, then turn around in a narrow lane of cones with a three-point turn.',
    setup: () => { paint(7.4, 19.55, 9.6, 19.6, 0xffffff); paint(7.4, 20.4, 9.6, 20.45, 0xffffff); paint(7.4, 19.55, 7.45, 20.45, 0xffffff); for (const [x, z] of [[7.3, 19.4], [7.3, 20.6], [9.8, 19.3], [9.8, 20.7]]) cone(x, z);
      for (let x = 22; x <= 30.01; x += 0.5) { cone(x, 19.3); cone(x, 20.7); } for (const z of [19.55, 19.85, 20.15, 20.45]) cone(30.3, z); },
    steps: () => [
      { t: () => 'REVERSE: ' + PUSH() + ', let go to the middle, then push again to back up', hint: 'Real RC speed controls work like this: the first push is the brake. Stopped + neutral + push again = reverse. Back up a car-length or two.', check: () => T.v < -0.4 },
      { t: 'Back up all the way into the white box and stop inside it', hint: 'Steering works backwards when you reverse: the back of the car goes the way you steer. In FPV you are looking forward, so switch to VIEW = chase if it helps.', check: () => Math.abs(T.x - 8.5) < 0.55 && Math.abs(T.z - 20) < 0.22 && stopped() && T.v <= 0.01 },
      { t: 'Drive into the narrow cone lane to the blue ring', hint: 'The lane is too narrow to turn around in one go.', ring: [27, 20, 0.5] },
      { t: 'THREE-POINT TURN: forward, reverse, forward until you face back out, then drive out to the blue ring', hint: 'Steer all the way and creep forward, stop before the cones, back up with the steering the other way, then forward again. Don\'t touch the cones!', ring: [20, 20, 0.6], cond: () => Math.cos(T.h) < -0.7 },
    ] },
  { title: 'Figure 8', start: [22, 24.5, -Math.PI / 2],
    blurb: 'Drive a figure 8 around two cones: through every blue ring, two times. Turning both ways, smoothly.',
    setup: () => { for (const [x, z] of [[18, 20], [26, 20]]) { cone(x, z); cone(x + 0.25, z); cone(x - 0.25, z); cone(x, z + 0.25); cone(x, z - 0.25); } },
    steps: () => { const lap = [[22, 20, 0.8], [26, 16.8, 0.9], [29.4, 20, 0.9], [26, 23.2, 0.9], [22, 20, 0.8], [18, 16.8, 0.9], [14.6, 20, 0.9], [18, 23.2, 0.9]];
      return [{ t: 'Figure 8: through every blue ring, around both cone groups, 2 times', hint: 'Right around the far cones, left around the near ones. Keep the speed even.', rings: [...lap, ...lap] }, { t: 'Stop in the green ring', ring: [22, 20, 0.8, 1] }]; } },
  { title: 'Trim: fix a car that pulls', start: [7, 20, 0],
    blurb: 'This car pulls to one side when you let go of the steering, and later it creeps when you let go of the throttle. Fix both with the trims, like at a real track.',
    setup: () => { T.drift = 0.08; lane(10, 46, 20, 2.2, 3); },
    steps: () => [
      { t: () => 'Let go of the steering and ' + GO() + ' a little. Watch: the car pulls to the RIGHT', hint: 'Hands off the steering! A car that pulls needs trim, not steering.', check: () => T.x > 14 || Math.abs(T.z - 20) > 1.0 },
      { t: 'Stop. Click STEERING TRIM ◀ (or [ ) until the car rolls straight (the OSD shows WHEELS 0°)', hint: 'Count the clicks. Roll forward to test it. The OSD on the left shows where the front wheels point when you let go.', check: () => Math.abs(T.drift + T.stTrim * TRIM_STEP) < 0.011 },
      { t: 'Drive to the end of the lane WITHOUT touching the steering', hint: 'If you have to steer, the trim isn\'t right yet: stop and click it once more.', onEnter: () => { L.flags.steered = 0; resetCar(9, 20, 0); msg('Back to the start of the lane. Hands off the steering!', 2.5); }, ring: [46, 20, 1.0] },
      { t: 'Now the car CREEPS forward when you let go! Stop it with THROTTLE TRIM (the TH TRIM buttons, or ; )', hint: 'Let go of the throttle and click TH TRIM down until the car stays still at neutral.', onEnter: () => { T.creep = 0.1; }, check: () => Math.abs(T.creep + T.thTrim * TRIM_STEP) < 0.011 && stopped() },
    ] },
  { title: 'Timed obstacle course', start: [6, 20, 0], timer: 120,
    blurb: 'Through every blue ring: a slalom, a narrow gate, around a cone, back through another gate and stop in the green ring. 2 minutes. Each cone you hit costs a point.',
    setup: () => { for (const x of [12, 16, 20, 24]) cone(x, 20); cone(34, 13.2); cone(34, 14.8); cone(46, 12.5); cone(46.4, 12.5); cone(46.2, 12.2); cone(40, 27.2); cone(40, 28.8); lane(26, 30, 30, 1.1, 1); paint(13.2, 27.2, 14.8, 28.8, 0x3dff5a); },
    steps: () => [
      { t: 'Through every blue ring, then stop in the green ring', hint: 'Fast is good, clean is better. Hit a cone = −1.', count: true, rings: [[12, 18.7, 0.7], [16, 21.3, 0.7], [20, 18.7, 0.7], [24, 21.3, 0.7], [34, 14, 0.6], [45, 10.2, 0.9], [48.6, 12.5, 0.9], [46, 15, 0.9], [40, 28, 0.6], [28, 30, 0.8]] },
      { t: 'Stop in the green ring', count: true, ring: [14, 28, 0.8, 1] },
    ] },
  { title: 'The dirt plot', start: [83, 9, 0], plot: true,
    blurb: 'A small motocross-style dirt track: rollers, banked berms, a tabletop jump. Two laps through every blue ring. Slow down for the berms; about 20 km/h or more clears the tabletop.',
    steps: () => [{ t: 'Two laps: through every blue ring', hint: 'The car flies off the tabletop. Throttle off in the air, straighten up before you land.', rings: [...CPLOT, ...CPLOT] }] },
  { title: 'Free drive', start: [8, 20, 0], free: true,
    blurb: 'No goals and no points. Drive the parking lot, go through the gap on the east side to the dirt plot, practise anything. Watch your battery.',
    setup: () => { for (const x of [14, 18, 22, 26]) cone(x, 26); lane(30, 40, 14, 0.8, 2); },
    steps: () => [{ t: 'Free drive: go anywhere', hint: 'The dirt plot is through the gap in the curb on the east side of the lot (keep the parked cars on your left).', check: () => false }] },
];

function resetCar(x, z, h) {
  Object.assign(T, { x, z, h, v: 0, w: 0, y: ground(x, z), vy: 0, air: false, airT: 0, pitch: 0, roll: 0, steer: 0, thr: 0, slide: 0 });
  T.esc = { tapped: false, armed: false, braking: false }; camSnap = true; camBuf.length = 0;
}
function startLesson(n) {
  const d = LESSONS[n]; if (!d) return;
  CONES.length = 0; while (LESSONG.children.length) LESSONG.remove(LESSONG.children[0]);
  Object.assign(L, { n, def: d, on: true, done: false, step: 0, t0: now, flags: {}, ri: 0, timer: d.timer || 0, reset: d.start.slice(), pilot: [d.start[0], d.start[1]] });
  MISTAKES.length = 0; for (const k in lastM) delete lastM[k]; showScore();
  $('tipBox').hidden = true; $('minus').hidden = true; $('msg').hidden = true; tipT = minusT = msgT = 0;
  Object.assign(T, { stTrim: 0, thTrim: 0, drift: 0, creep: 0, volts: V_FULL });
  resetCar(...d.start);
  if (d.setup) d.setup();
  L.steps = d.steps();
  $('timer').hidden = !d.timer;
  ['menu', 'start', 'done', 'mlist', 'quiz'].forEach(id => $(id).hidden = true);
  if (VOC.on) toggleVocab();
  setView('fpv');
  enterStep();
  try { history.replaceState(null, '', location.pathname + '?lesson=' + n + (QS.get('tester') ? '' : '')); } catch (e) { }
}
const txt = (v) => typeof v === 'function' ? v() : (v || '');
function enterStep() { const s = L.steps[L.step]; L.ri = 0; if (s && s.onEnter) s.onEnter(); updGoal(); }
function updGoal() {
  const s = L.steps[L.step]; if (!s) return;
  $('goalStep').textContent = L.def.free ? 'FREE DRIVE' : 'LESSON ' + L.n + ' · STEP ' + (L.step + 1) + ' OF ' + L.steps.length;
  $('goalText').textContent = txt(s.t) + (s.rings ? '  (' + L.ri + ' of ' + s.rings.length + ')' : '');
  $('goalHint').textContent = txt(s.hint);
}
function curRing() { const s = L.steps[L.step]; if (!s) return null; if (s.rings) return s.rings[L.ri] || null; return s.ring || null; }
function lessonTick(dt) {
  if (!L.on || L.done) return;
  const s = L.steps[L.step]; if (!s) return;
  if (L.timer && s.count) { L.timer -= dt; $('timer').textContent = mmss(Math.max(0, L.timer)); if (L.timer <= 0) { finish(true); return; } }
  if (s.fast && Math.abs(T.v) > 15 / 3.6) L.flags.fast = 1;
  if (s.over && T.x > s.over) { mistake('OVERSHOT THE LINE', 'Let go of the throttle sooner and brake earlier. The car keeps rolling after you let go.'); msg('Too far! Try again from the start.', 2.2); resetCar(L.step ? 26 : 6, 20, 0); L.flags.fast = 0; return; }
  if (L.n === 5 && L.step === 2 && I.steerIn && !L.flags.steered) { L.flags.steered = 1; msg('No steering this time: the trim should keep it straight. Back to the start of the lane.', 3); resetCar(9, 20, 0); L.flags.steered = 0; return; }
  let done = false;
  if (s.rings) {
    const r = s.rings[L.ri];
    if (r && at(r[0], r[1], r[2])) { L.ri++; tickSound(); L.reset = [T.x, T.z, T.h]; updGoal(); }
    done = L.ri >= s.rings.length;
  } else if (s.ring) {
    const r = s.ring; done = at(r[0], r[1], r[2]) && (!r[3] || stopped()) && (!s.cond || s.cond());
    if (done && s.fast && !L.flags.fast) { done = false; if (!L.flags.slowMsg) { L.flags.slowMsg = 1; msg('Stopped on the line, but go over 15 km/h this time! Back up and try again.', 3); } }
    if (r[3] && at(r[0], r[1], r[2] + 0.6) && !stopped()) { /* still rolling: keep braking */ }
  } else done = !!s.check();
  if (done) {
    L.step++; tickSound(); L.reset = [T.x, T.z, T.h];
    if (L.step >= L.steps.length) { finish(false); return; }
    enterStep();
  }
}
function finish(timeUp) {
  L.done = true; showRing(null);
  const n = MISTAKES.length;
  $('doneTitle').textContent = timeUp ? 'Time is up!' : 'Lesson ' + L.n + ' complete!';
  const v = $('doneVerdict');
  if (testMode()) { const pass = !timeUp && n <= 3; v.hidden = false; v.className = pass ? 'pass' : 'fail'; v.textContent = pass ? 'PASS' : 'NOT YET'; } else v.hidden = true;
  let t = 'Time ' + mmss(now - L.t0) + ' · Points: ' + (n ? '−' + n : '0') + '.';
  if (!n) t += ' A clean run: no mistakes!';
  if (testMode()) t += ' PASS = 3 mistakes or fewer.';
  $('doneText').textContent = t; fillList($('doneList'));
  $('doneNext').hidden = L.n >= LESSONS.length - 1;
  $('done').hidden = false;
  if (!timeUp) { try { const d = JSON.parse(localStorage.getItem('rcReadyDone') || '{}'); d[L.n] = 1; localStorage.setItem('rcReadyDone', JSON.stringify(d)); } catch (e) { } }
}

// ---------- quiz (lesson 0) ----------
let quizQ = [], quizK = 0;
function openQuiz() {
  quizQ = [
    isPistol() ? ['On a pistol-grip transmitter, which part makes the car go and stop?', ['The trigger', 'The wheel', 'The antenna'], 0]
      : ['On a two-stick transmitter, which stick makes the car go and stop?', ['The left stick (up and down)', 'The right stick (left and right)', 'Both sticks together'], 0],
    ['When you let go of the steering, the car slowly turns right. What fixes it?', ['Dual rate', 'Steering trim', 'More throttle'], 1],
    ['What does DUAL RATE (D/R) change?', ['How far the front wheels turn at full steering', 'How much battery is left', 'The colour of the car'], 0],
  ];
  quizK = 0; showQ(); $('quiz').hidden = false;
}
function showQ() {
  const q = quizQ[quizK]; $('quizTitle').textContent = 'Quick quiz: question ' + (quizK + 1) + ' of ' + quizQ.length; $('quizQ').textContent = q[0];
  const box = $('quizOpts'); box.innerHTML = '';
  q[1].forEach((o, i) => { const b = document.createElement('button'); b.textContent = (i + 1) + '. ' + o; b.onclick = () => answer(i); box.appendChild(b); });
}
function answer(i) {
  const q = quizQ[quizK], b = $('quizOpts').children[i]; if (!b) return;
  if (i !== q[2]) { b.classList.add('bad'); msg('Not quite. Try again!', 1.5); return; }
  b.classList.add('good'); tickSound();
  setTimeout(() => { quizK++; if (quizK >= quizQ.length) { $('quiz').hidden = true; L.flags.quiz = 1; } else showQ(); }, 450);
}

// ---------- cards ----------
function openMenu() {
  const box = $('menuList'); box.innerHTML = '';
  let done = {}; try { done = JSON.parse(localStorage.getItem('rcReadyDone') || '{}'); } catch (e) { }
  LESSONS.forEach((d, i) => { const b = document.createElement('button'); b.className = 'item' + (done[i] ? ' done' : ''); b.innerHTML = '<b></b><span></span>'; b.firstChild.textContent = i + ' · ' + d.title; b.lastChild.textContent = d.blurb; b.onclick = () => openStart(i); box.appendChild(b); });
  $('menu').hidden = false;
}
let pendingLesson = 0;
function openStart(n) {
  pendingLesson = n; const d = LESSONS[n];
  $('menu').hidden = true; $('done').hidden = true; $('startTitle').textContent = (d.free ? '' : 'Lesson ' + n + ': ') + d.title; $('startText').textContent = d.blurb;
  $('startGoals').textContent = d.free ? 'No points in free drive.' : (testMode() ? 'TEST mode: mistakes show on the finish card. PASS = 3 mistakes or fewer. ' : 'PRACTICE mode: each mistake shows a −1 and a tip. ') + 'Each mistake costs 1 point and you keep going.' + (d.timer ? ' You have ' + mmss(d.timer) + '.' : '');
  $('start').hidden = false;
}
$('goBtn').onclick = () => { startAudio(); startLesson(pendingLesson); };
$('startMenu').onclick = () => { $('start').hidden = true; openMenu(); };
$('lessonBtn').onclick = () => openMenu();
$('menuClose').onclick = () => { $('menu').hidden = true; if (!L.on) openStart(0); };
$('doneNext').onclick = () => openStart(Math.min(LESSONS.length - 1, L.n + 1));
$('doneAgain').onclick = () => startLesson(L.n);
$('doneMenu').onclick = () => { $('done').hidden = true; openMenu(); };
$('mistBtn').onclick = () => { fillList($('mlistOl')); $('mlist').hidden = false; };
$('ptsChip').onclick = () => $('mistBtn').click();
$('mlistClose').onclick = () => { $('mlist').hidden = true; };
$('mlistRestart').onclick = () => startLesson(L.on ? L.n : 0);
$('unpause').onclick = () => togglePause(false);
$('resetBtn').onclick = () => carReset();
function carReset() { if (!L.on) return; const r = L.reset || L.def.start; resetCar(r[0], r[1], r[2]); msg('Car back on its wheels', 1.4); }

// ---------- transmitter: trims, dual rate, style ----------
function trim(which, d) {
  if (which === 'st') { T.stTrim = clamp(T.stTrim + d, -TRIM_MAX, TRIM_MAX); if (d < 0) L.flags.tl = 1; else L.flags.tr = 1; }
  else T.thTrim = clamp(T.thTrim + d, -TRIM_MAX, TRIM_MAX);
  clickSound(); hap('tap');
  const v = which === 'st' ? T.stTrim : T.thTrim;
  msg((which === 'st' ? 'Steering trim ' : 'Throttle trim ') + (v > 0 ? '+' : '') + v + (v === 0 ? ' (centre)' : ''), 1.0);
}
function setDR(v) { SET.dr = clamp(Math.round(v / 10) * 10, 30, 100); saveSet(); clickSound(); msg('Dual rate (D/R): ' + SET.dr + '%', 1.0); }
function setTx(s) {
  SET.tx = s === 'twostick' ? 'twostick' : 'pistol'; saveSet();
  document.body.classList.toggle('pistol', isPistol()); document.body.classList.toggle('twostick', !isPistol());
  $('txBtn').innerHTML = 'TX: ' + (isPistol() ? 'PISTOL' : 'TWO-STICK') + '<kbd>T</kbd>';
  $('txName').textContent = isPistol() ? 'PISTOL-GRIP TRANSMITTER' : 'TWO-STICK TRANSMITTER';
  document.querySelectorAll('[data-tx]').forEach(b => b.classList.toggle('on', b.dataset.tx === SET.tx));
  drawTx(); if (VOC.on) buildVocab(); updGoal();
}
document.querySelectorAll('[data-tx]').forEach(b => b.onclick = () => setTx(b.dataset.tx));
$('txBtn').onclick = () => setTx(isPistol() ? 'twostick' : 'pistol');
$('drDown').onclick = () => setDR(SET.dr - 10); $('drUp').onclick = () => setDR(SET.dr + 10);
$('trimZero').onclick = () => { T.stTrim = 0; T.thTrim = 0; msg('Both trims back to 0', 1.2); };

// The transmitter pictures (original made-up designs). Parts the vocab labels point at have data-part.
const SVGNS = 'http://www.w3.org/2000/svg';
const TXP = {};
function trimBar(x, y, w, h, vert) {   // background bar + a marker that slides with the trim
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="#0b1220" stroke="#5b6b80"/>' +
    (vert ? '<line x1="' + x + '" y1="' + (y + h / 2) + '" x2="' + (x + w) + '" y2="' + (y + h / 2) + '" stroke="#5b6b80"/><rect class="mk" x="' + (x - 1) + '" y="' + (y + h / 2 - 2) + '" width="' + (w + 2) + '" height="4" fill="#ffd84a"/>'
      : '<line x1="' + (x + w / 2) + '" y1="' + y + '" x2="' + (x + w / 2) + '" y2="' + (y + h) + '" stroke="#5b6b80"/><rect class="mk" x="' + (x + w / 2 - 2) + '" y="' + (y - 1) + '" width="4" height="' + (h + 2) + '" fill="#ffd84a"/>');
}
const tbtn = (act, x, y, lbl) => '<g class="tb" data-act="' + act + '"><rect x="' + x + '" y="' + y + '" width="22" height="16" rx="3" fill="#cfd6df" stroke="#111"/><text x="' + (x + 11) + '" y="' + (y + 12) + '" font-size="10" text-anchor="middle" fill="#111" font-weight="900" pointer-events="none">' + lbl + '</text></g>';
const bat = (x, y) => '<g data-part="txbat"><rect x="' + x + '" y="' + y + '" width="56" height="18" rx="3" fill="#0b1220" stroke="#7b8ba0"/>' + [0, 1, 2, 3].map(i => '<rect x="' + (x + 4 + i * 12) + '" y="' + (y + 4) + '" width="9" height="10" fill="#3df06a"/>').join('') + '<rect x="' + (x + 56) + '" y="' + (y + 5) + '" width="3" height="8" fill="#7b8ba0"/></g>';
const dr = (cx, cy) => '<g class="tb" data-act="dr" data-part="dr"><circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#2b3440" stroke="#cfd6df" stroke-width="2"/><line class="drPtr" x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - 10) + '" stroke="#ffd84a" stroke-width="3" stroke-linecap="round"/><text class="drTxt" x="' + cx + '" y="' + (cy + 24) + '" font-size="10" text-anchor="middle" fill="#fff" font-weight="900">D/R 100%</text></g>';
function drawTx() {
  const s = $('txSvg'); let h;
  if (isPistol()) h =
    '<g data-part="antenna"><line x1="262" y1="6" x2="262" y2="48" stroke="#111" stroke-width="5" stroke-linecap="round"/></g>' +
    '<g data-part="grip"><path d="M178 104 L222 104 L236 196 Q236 204 226 204 L194 204 Q184 204 183 196 Z" fill="#2a2f36" stroke="#0e1114" stroke-width="2"/></g>' +
    '<path d="M150 46 Q150 38 160 38 L284 38 Q296 38 296 50 L296 100 Q296 112 284 112 L160 112 Q150 112 150 100 Z" fill="#37404b" stroke="#0e1114" stroke-width="2"/>' +
    '<rect x="118" y="62" width="36" height="16" fill="#2a2f36" stroke="#0e1114"/>' +
    '<g data-part="trigger"><g id="txTrig"><rect x="138" y="112" width="34" height="14" rx="5" fill="#d62828" stroke="#0e1114" stroke-width="2"/><rect x="164" y="108" width="12" height="8" fill="#2a2f36"/></g></g>' +
    '<g data-part="wheel"><g id="txWheel" transform="rotate(0 72 70)"><circle cx="72" cy="70" r="50" fill="none" stroke="#1d2228" stroke-width="13"/><circle cx="72" cy="70" r="50" fill="none" stroke="#56606c" stroke-width="2"/>' +
      '<line x1="22" y1="70" x2="122" y2="70" stroke="#1d2228" stroke-width="8"/><line x1="72" y1="70" x2="72" y2="120" stroke="#1d2228" stroke-width="8"/><circle cx="72" cy="20" r="7" fill="#ffd84a" stroke="#111" stroke-width="2"/><circle cx="72" cy="70" r="11" fill="#56606c"/></g></g>' +
    '<g data-part="sttrim"><text x="166" y="54" font-size="9" fill="#cfe" font-weight="900">ST TRIM</text>' + tbtn('st-', 162, 58, '◀') + trimBar(188, 62, 34, 8) + tbtn('st+', 226, 58, '▶') + '</g>' +
    '<g data-part="thtrim"><text x="166" y="88" font-size="9" fill="#cfe" font-weight="900">TH TRIM</text>' + tbtn('th-', 162, 92, '◀') + trimBar(188, 96, 34, 8) + tbtn('th+', 226, 92, '▶') + '</g>' +
    bat(232, 44) + dr(276, 86).replace('y="' + 110 + '"', 'y="110"') +
    '<g data-part="power"><rect x="250" y="118" width="26" height="12" rx="3" fill="#111"/><circle cx="270" cy="124" r="4" fill="#3df06a"/><text x="250" y="142" font-size="8" fill="#cfe" font-weight="800">POWER</text></g>';
  else h =
    '<g data-part="antenna"><line x1="296" y1="4" x2="296" y2="42" stroke="#111" stroke-width="5" stroke-linecap="round"/></g>' +
    '<rect x="14" y="40" width="302" height="160" rx="22" fill="#37404b" stroke="#0e1114" stroke-width="2"/>' +
    '<g data-part="lstick"><rect x="46" y="84" width="84" height="84" rx="10" fill="#222830" stroke="#0e1114"/><line x1="88" y1="90" x2="88" y2="162" stroke="#3a4450"/><circle cx="88" cy="126" r="9" fill="#111"/><g id="txL"><circle cx="88" cy="126" r="15" fill="#6b7787" stroke="#111" stroke-width="2"/></g><text x="88" y="180" font-size="9" fill="#cfe" text-anchor="middle" font-weight="900">THROTTLE</text></g>' +
    '<g data-part="rstick"><rect x="200" y="84" width="84" height="84" rx="10" fill="#222830" stroke="#0e1114"/><line x1="206" y1="126" x2="278" y2="126" stroke="#3a4450"/><circle cx="242" cy="126" r="9" fill="#111"/><g id="txR"><circle cx="242" cy="126" r="15" fill="#6b7787" stroke="#111" stroke-width="2"/></g><text x="242" y="180" font-size="9" fill="#cfe" text-anchor="middle" font-weight="900">STEERING</text></g>' +
    '<g data-part="thtrim">' + tbtn('th+', 20, 86, '▲') + trimBar(25, 106, 10, 40, true) + tbtn('th-', 20, 150, '▼') + '</g>' +
    '<g data-part="sttrim">' + tbtn('st-', 200, 186 - 2, '◀') + trimBar(226, 188, 32, 8) + tbtn('st+', 262, 184, '▶') + '</g>' +
    bat(137, 48) + dr(165, 92) +
    '<g data-part="power"><rect x="152" y="140" width="26" height="12" rx="3" fill="#111"/><circle cx="172" cy="146" r="4" fill="#3df06a"/><text x="165" y="164" font-size="8" fill="#cfe" text-anchor="middle" font-weight="800">POWER</text></g>';
  s.innerHTML = h;
  TXP.wheel = s.querySelector('#txWheel'); TXP.trig = s.querySelector('#txTrig'); TXP.l = s.querySelector('#txL'); TXP.r = s.querySelector('#txR');
  TXP.st = s.querySelector('[data-part="sttrim"] .mk'); TXP.th = s.querySelector('[data-part="thtrim"] .mk');
  TXP.drPtr = s.querySelector('.drPtr'); TXP.drTxt = s.querySelector('.drTxt'); TXP.bars = s.querySelectorAll('[data-part="txbat"] rect:not(:first-child)');
  TXP.vert = !isPistol();
  s.querySelectorAll('.tb').forEach(g => g.addEventListener('pointerdown', (e) => {
    e.preventDefault(); e.stopPropagation(); startAudio(); const a = g.dataset.act;
    if (a === 'dr') setDR(SET.dr <= 30 ? 100 : SET.dr - 10);
    else trim(a.slice(0, 2), a[2] === '+' ? 1 : -1);
  }));
}
let txBatt = 1;
function paintTx() {
  if (TXP.wheel) TXP.wheel.setAttribute('transform', 'rotate(' + (I.st * 40).toFixed(1) + ' 72 70)');
  if (TXP.trig) TXP.trig.setAttribute('transform', 'translate(' + (I.th * 12).toFixed(1) + ' 0)');
  if (TXP.l) TXP.l.setAttribute('transform', 'translate(0 ' + (-I.th * 32).toFixed(1) + ')');
  if (TXP.r) TXP.r.setAttribute('transform', 'translate(' + (I.st * 32).toFixed(1) + ' 0)');
  const tp = (v) => v / TRIM_MAX;
  if (TXP.st) TXP.st.setAttribute('transform', 'translate(' + (tp(T.stTrim) * (isPistol() ? 15 : 14)).toFixed(1) + ' 0)');
  if (TXP.th) TXP.th.setAttribute('transform', TXP.vert ? 'translate(0 ' + (-tp(T.thTrim) * 18).toFixed(1) + ')' : 'translate(' + (tp(T.thTrim) * 15).toFixed(1) + ' 0)');
  if (TXP.drPtr) { const p = TXP.drPtr, cx = +p.getAttribute('x1'), cy = +p.getAttribute('y1'); p.setAttribute('transform', 'rotate(' + ((SET.dr - 65) * 3.4).toFixed(0) + ' ' + cx + ' ' + cy + ')'); TXP.drTxt.textContent = 'D/R ' + SET.dr + '%'; }
  if (TXP.bars) TXP.bars.forEach((b, i) => b.setAttribute('fill', i < Math.ceil(txBatt * 4) ? '#3df06a' : '#334'));
}

// ---------- inputs: keyboard ----------
const keys = new Set();
addEventListener('keydown', (e) => {
  if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  startAudio();
  const c = e.code;
  if (!$('start').hidden && (c === 'Enter' || c === 'Space')) { e.preventDefault(); $('goBtn').click(); return; }
  if (!$('quiz').hidden && /^Digit[123]$/.test(c)) { answer(+c.slice(5) - 1); return; }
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
  if (c === 'KeyV') cycleView();
  else if (c === 'KeyG') toggleVocab();
  else if (c === 'KeyT') setTx(isPistol() ? 'twostick' : 'pistol');
  else if (c === 'KeyR') carReset();
  else if (c === 'BracketLeft') trim('st', -1); else if (c === 'BracketRight') trim('st', 1);
  else if (c === 'Semicolon') trim('th', -1); else if (c === 'Quote') trim('th', 1);
  else if (c === 'Minus' || c === 'NumpadSubtract') setDR(SET.dr - 10); else if (c === 'Equal' || c === 'NumpadAdd') setDR(SET.dr + 10);
}
function togglePause(v) { paused = v === undefined ? !paused : v; $('pauseCard').hidden = !paused; $('pauseBtn').classList.toggle('on', paused); if (paused) audioQuiet(); }

// ---------- inputs: touch (phones) ----------
const TOUCH = { th: null, st: null };
// rc3 (Rory, Dec 3 2026): sticks must spring back to centre when you let go. Each one follows its own finger and lets go the
// moment that finger lifts, even off the control or off the screen.
const SPRINGS = [];
function spring(el, fn, done) {
  const sp = { id: null, release() { if (sp.id === null) return; sp.id = null; done(); } }; SPRINGS.push(sp);
  el.addEventListener('pointerdown', (e) => { e.preventDefault(); startAudio(); try { el.setPointerCapture(e.pointerId); } catch (er) { } sp.id = e.pointerId; fn(e, true); });
  addEventListener('pointermove', (e) => { if (e.pointerId === sp.id) fn(e, false); });
  const up = (e) => { if (e.pointerId === sp.id) sp.release(); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
}
addEventListener('touchend', (e) => { if (!e.touches.length) SPRINGS.forEach(sp => sp.release()); });
addEventListener('blur', () => SPRINGS.forEach(sp => sp.release()));
document.addEventListener('visibilitychange', () => { if (document.hidden) SPRINGS.forEach(sp => sp.release()); });
const knob = (el) => el.querySelector('.knob');
const vAxis = (el, e) => { const r = el.getBoundingClientRect(); return clamp(((r.top + r.height / 2) - e.clientY) / (r.height / 2 - 20), -1, 1); };
const hAxis = (el, e) => { const r = el.getBoundingClientRect(); return clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2 - 20), -1, 1); };
spring($('pTrig'), (e) => { TOUCH.th = vAxis($('pTrig'), e); }, () => { TOUCH.th = null; });
spring($('sL'), (e) => { TOUCH.th = vAxis($('sL'), e); }, () => { TOUCH.th = null; });
spring($('sR'), (e) => { TOUCH.st = hAxis($('sR'), e); }, () => { TOUCH.st = null; });
{ const w = $('pWheel'); let a0 = 0, s0 = 0;
  const ang = (e) => { const r = w.getBoundingClientRect(); return Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))); };
  spring(w, (e, first) => { if (first) { a0 = ang(e); s0 = 0; TOUCH.st = 0; return; } const d = wrapA(ang(e) - a0); a0 = ang(e); s0 = clamp(s0 + d / (100 * DEG), -1, 1); TOUCH.st = s0; }, () => { TOUCH.st = null; }); }
function paintTouch() {
  const th = I.th, st = I.st, px = (v) => (v * 50).toFixed(1) + '%';
  knob($('pTrig')).style.top = 'calc(50% - ' + px(th * 0.7) + ')'; knob($('sL')).style.top = 'calc(50% - ' + px(th * 0.7) + ')'; knob($('sR')).style.left = 'calc(50% + ' + px(st * 0.7) + ')';
  const a = st * 100 * DEG; $('wheelDot').style.left = 'calc(50% + ' + (Math.sin(a) * 38).toFixed(1) + '%)'; $('wheelDot').style.top = 'calc(50% - ' + (Math.cos(a) * 38).toFixed(1) + '%)';
}
function touchOn() { return SET.touch === 'on' || (SET.touch === 'auto' && (matchMedia('(pointer: coarse)').matches || QS.get('touch') === '1')); }
function paintTouchSet() { document.body.classList.toggle('touch', touchOn()); $('touchBtn').textContent = 'SCREEN CONTROLS: ' + SET.touch.toUpperCase(); }
$('touchBtn').onclick = () => { SET.touch = SET.touch === 'auto' ? 'on' : SET.touch === 'on' ? 'off' : 'auto'; saveSet(); paintTouchSet(); };

// ---------- game controller (USB or Bluetooth) ----------
// The browser Gamepad API, auto-detected ('standard' layout: Xbox / PlayStation / most others).
const HAP = window.Haptics || null;
function hap(n) { try { if (HAP && HAP.enabled()) HAP.play(n); } catch (e) { } }
const PAD = { on: false, prev: [], active: false, st: 0, th: 0 };
const DZ = (v, z = 0.12) => Math.abs(v) < z ? 0 : (v - Math.sign(v) * z) / (1 - z);
function padName(id) { return /xbox|xinput/i.test(id) ? 'Xbox controller' : /054c|dualshock|dualsense|playstation|wireless controller/i.test(id) ? 'PlayStation controller' : (id.replace(/\(.*?\)/g, '').trim() || 'Game controller'); }
function getPad() { const ps = navigator.getGamepads ? navigator.getGamepads() : []; for (const g of ps || []) if (g && g.connected) return g; return null; }
addEventListener('gamepadconnected', (e) => { msg('Controller connected: ' + padName(e.gamepad.id), 3); });
addEventListener('gamepaddisconnected', () => { PAD.active = false; msg('Controller disconnected. Keyboard and screen controls are back.', 3); });
function padPoll() {
  const gp = getPad(); PAD.on = !!gp;
  if (!gp) { PAD.active = false; return; }
  const ax = gp.axes || [], b = gp.buttons || [];
  const val = (i) => b[i] ? (typeof b[i] === 'object' ? (b[i].value || (b[i].pressed ? 1 : 0)) : b[i]) : 0;
  const down = (i) => val(i) > 0.5;
  const edge = (i, fn) => { if (down(i) && !PAD.prev[i]) fn(); };
  const s0 = DZ(ax[0] || 0), s2 = DZ(ax[2] || 0);
  PAD.st = Math.abs(s0) >= Math.abs(s2) ? s0 : s2;
  PAD.th = val(7) - val(6); if (Math.abs(PAD.th) < 0.04) PAD.th = -DZ(ax[1] || 0);
  if (!$('start').hidden) { edge(0, () => $('goBtn').click()); edge(9, () => $('goBtn').click()); }
  else if (!$('quiz').hidden) { edge(0, () => answer(0)); edge(1, () => answer(1)); edge(2, () => answer(2)); }
  else {
    edge(4, () => trim('st', -1)); edge(5, () => trim('st', 1)); edge(12, () => trim('th', 1)); edge(13, () => trim('th', -1));
    edge(14, () => setDR(SET.dr - 10)); edge(15, () => setDR(SET.dr + 10));
    edge(2, () => keyAction('KeyT')); edge(3, () => keyAction('KeyV')); edge(8, () => keyAction('KeyG')); edge(9, () => keyAction('KeyP'));
  }
  if (PAD.st || Math.abs(PAD.th) > 0.04 || b.some(x => x && x.pressed)) PAD.active = true;
  PAD.prev = b.map((x, i) => down(i));
  if (!$('setPanel').hidden) {
    const bt = b.map((x, i) => x && x.pressed ? i : null).filter(x => x !== null);
    $('padTest').innerHTML = '<b></b><br>Steer <b>' + PAD.st.toFixed(2) + '</b> · throttle <b>' + Math.round(PAD.th * 100) + '%</b><br>Buttons pressed: <b>' + (bt.length ? bt.join(', ') : 'none') + '</b><br><small>' + ax.map((v, i) => 'axis ' + i + ': ' + (+v).toFixed(2)).join(' · ') + '</small>';
    $('padTest').firstChild.textContent = padName(gp.id) + (gp.mapping === 'standard' ? ' · standard layout' : ' · not a standard layout (buttons may differ)');
  }
}

// combine keyboard, touch and the controller into the stick / wheel / trigger positions
function readInputs(dt) {
  const k = (c) => keys.has(c);
  const kth = ((k('KeyW') || k('ArrowUp')) ? 1 : 0) - ((k('KeyS') || k('ArrowDown')) ? 1 : 0);
  const kst = ((k('KeyD') || k('ArrowRight')) ? 1 : 0) - ((k('KeyA') || k('ArrowLeft')) ? 1 : 0);
  let th = null, st = null;
  if (kth) th = kth; if (kst) st = kst;
  if (TOUCH.th !== null) th = TOUCH.th; if (TOUCH.st !== null) st = TOUCH.st;
  if (PAD.active) { if (Math.abs(PAD.th) > 0.03) th = PAD.th; if (PAD.st) st = PAD.st; }
  if (OVR) { if (OVR.th !== undefined) th = OVR.th; if (OVR.st !== undefined) st = OVR.st; }
  const kbTh = th === kth && kth !== 0 && TOUCH.th === null, kbSt = st === kst && kst !== 0 && TOUCH.st === null;
  // keys ramp in (like squeezing a trigger), sticks / touch are direct; everything springs back to centre
  const tt = th ?? 0, ts = st ?? 0;
  I.th += clamp(tt - I.th, -(kbTh ? 3.5 : 12) * dt, (kbTh ? 3.5 : 12) * dt);
  I.st += clamp(ts - I.st, -(kbSt ? 4 : 14) * dt, (kbSt ? 4 : 14) * dt);
  I.steerIn = Math.abs(ts) > 0.06;
}

// ---------- physics ----------
function step(dt) {
  if (paused) return;
  now += dt;
  readInputs(dt);
  if (!L.on || L.done || !$('quiz').hidden) { T.v *= Math.exp(-4 * dt); return; }
  const sf = SURF[surface(T.x, T.z)];
  const batt = clamp((T.volts - V_EMPTY) / (V_FULL - V_EMPTY), 0, 1), power = 0.4 + 0.6 * Math.min(1, batt * 2.2);
  // what the car's receiver gets: stick + trim (+ a built-in fault in the trim lesson)
  const e = clamp(I.th + T.thTrim * TRIM_STEP + T.creep, -1, 1);
  const sCmd = clamp(I.st * SET.dr / 100 + T.stTrim * TRIM_STEP + T.drift, -1, 1);
  T.steer += clamp(sCmd - T.steer, -6 * dt, 6 * dt);                     // the steering servo takes a moment
  T.thr = e;
  // the speed control (ESC): push = brake; stopped, back to neutral, push again = reverse
  const DB = 0.05, es = T.esc;
  let a = 0;
  if (!T.air) {
    if (e > DB) { es.tapped = false; es.armed = false; es.braking = false; a = T.v < -0.05 ? BRAKE * e : ACC * e * power * (1 - Math.max(0, T.v) / (VMAX * sf.vmax * power)); }
    else if (e < -DB) {
      if (T.v > 0.05) { a = -BRAKE * -e; es.braking = true; }
      else if (es.armed) { a = -ACC * -e * power * (1 - Math.max(0, -T.v) / (VREV * sf.vmax)); }
      else { es.tapped = true; a = -T.v * 20; es.braking = true; }
    } else {
      if (es.tapped && Math.abs(T.v) < 0.08) { es.armed = true; es.tapped = false; }
      es.braking = false;
    }
    a -= Math.sign(T.v) * (sf.drag + 0.03 * T.v * T.v) * (Math.abs(T.v) > 0.01 ? 1 : 0);
    const nv = T.v + a * dt; T.v = (T.v > 0 && nv < 0 && e >= -DB) || (T.v < 0 && nv > 0 && e <= DB) ? 0 : nv;
    if (Math.abs(e) > DB && Math.abs(e) < 0.13 && e > 0 && T.v < 0.6) T.v = Math.max(T.v, 0.35 * (e / 0.13));   // tiny throttle = a slow creep
    T.v = clamp(T.v, -VREV, VMAX);
  } else T.v *= Math.exp(-0.15 * dt);
  // steering: bicycle model with a grip limit (slides a little if you turn hard at speed)
  let w = T.v * Math.tan(T.steer * DMAX) / WB;
  const lat = Math.abs(w * T.v), grip = sf.grip * (T.air ? 0 : 1);
  T.slide = lat > grip ? 1 - grip / lat : 0;
  if (lat > grip) w *= grip / lat;
  if (T.air) w *= 0.1;
  T.w = w;
  const nx = T.x + T.v * Math.cos(T.h) * dt, nz = T.z + T.v * Math.sin(T.h) * dt, nh = wrapA(T.h + w * dt);
  T.x = nx; T.z = nz; T.h = nh;
  collide();
  // up and down: follow the ground, fly off crests
  const g = ground(T.x, T.z);
  if (!T.air) {
    const vyG = (g - T.y) / dt;
    if (vyG < T.vy - 9.81 * dt - 0.25) { T.air = true; T.airT = 0; T.vy -= 9.81 * dt; T.y += T.vy * dt; }
    else { T.vy = clamp(vyG, -4, 4); T.y = g; }
  } else {
    T.airT += dt; T.vy -= 9.81 * dt; T.y += T.vy * dt;
    if (T.y <= g) {
      if (T.airT > 0.25) { msg(T.vy < -3.2 ? 'Hard landing! Throttle off in the air, land on all four wheels.' : 'AIR! ' + T.airT.toFixed(2) + ' s', 1.2); hap(T.vy < -3.2 ? 'crash' : 'bump'); }
      T.y = g; T.air = false; T.vy = 0; if (T.airT > 0.3) T.v *= 0.92;
    }
  }
  // the battery runs down as you use the throttle
  T.volts = Math.max(V_EMPTY - 0.1, T.volts - (0.0004 + 0.009 * Math.abs(T.thr) * Math.min(1, Math.abs(T.v) / 3 + 0.3)) * dt);
  if (T.volts < 7.0 && !L.flags.lowB) { L.flags.lowB = 1; msg('Car battery low: the car is slowing down. Time to stop and charge (start the lesson again).', 4); }
  updateCones(dt);
  lessonTick(dt);
}
// car = two circles (front and back) against walls and cones
function carCircles() { const c = Math.cos(T.h), s = Math.sin(T.h); return [[T.x + c * 0.12, T.z + s * 0.12], [T.x - c * 0.12, T.z - s * 0.12]]; }
const CR = 0.135;
function collide() {
  for (const [cx, cz] of carCircles()) for (const o of OBST) {
    const px = clamp(cx, o.x0, o.x1), pz = clamp(cz, o.z0, o.z1), dx = cx - px, dz = cz - pz, d = Math.hypot(dx, dz);
    if (d >= CR) continue;
    const nx = d > 1e-6 ? dx / d : 0, nz = d > 1e-6 ? dz / d : 1, push = CR - d;
    T.x += nx * push; T.z += nz * push;
    const vn = T.v * (Math.cos(T.h) * nx + Math.sin(T.h) * nz);
    if (vn < 0) {
      if (Math.abs(T.v) > 2.5) { mistake('CRASHED INTO ' + o.thing, 'Slow down near walls, cars and poles. A real RC car breaks parts in a crash like that.'); hap('crash'); bumpSound(); }
      else if (Math.abs(T.v) > 0.8) { hap('bump'); bumpSound(); }
      T.v = -T.v * 0.25;
    }
  }
  for (const cn of CONES) {
    if (cn.hit) continue;
    for (const [cx, cz] of carCircles()) {
      if (Math.hypot(cx - cn.x, cz - cn.z) < CR + 0.06) {
        cn.hit = true; const sp = Math.max(1, Math.abs(T.v) * 1.2), ang = Math.atan2(cn.z - cz, cn.x - cx);
        cn.vx = Math.cos(ang) * sp * 0.6 + Math.cos(T.h) * T.v * 0.8; cn.vz = Math.sin(ang) * sp * 0.6 + Math.sin(T.h) * T.v * 0.8;
        cn.g.rotation.set(0, Math.random() * 6, Math.PI / 2); cn.g.position.y = ground(cn.x, cn.z) + 0.06;
        T.v *= 0.85; mistake('HIT A CONE', 'Slow down and steer earlier: small, smooth steering moves. Look ahead to the next cone.'); hap('bump'); beep(500, 0, 0.06, 0.05, 'triangle');
        break;
      }
    }
  }
}
function updateCones(dt) {
  for (const cn of CONES) if (cn.hit && (cn.vx || cn.vz)) {
    cn.x += cn.vx * dt; cn.z += cn.vz * dt; const f = Math.exp(-3 * dt); cn.vx *= f; cn.vz *= f; if (Math.hypot(cn.vx, cn.vz) < 0.05) cn.vx = cn.vz = 0;
    cn.g.position.set(cn.x, ground(cn.x, cn.z) + 0.06, cn.z);
  }
}

// ---------- the car mesh pose ----------
function updateCar(dt) {
  CAR.root.position.set(T.x, T.y, T.z); CAR.root.rotation.y = -T.h;
  // lean to the ground slope (pitch) and side slope (roll)
  if (!T.air) {
    const c = Math.cos(T.h), s = Math.sin(T.h);
    const tp = Math.atan2(ground(T.x + c * 0.16, T.z + s * 0.16) - ground(T.x - c * 0.16, T.z - s * 0.16), 0.32);
    const tr = Math.atan2(ground(T.x - s * 0.12, T.z + c * 0.12) - ground(T.x + s * 0.12, T.z - c * 0.12), 0.24);
    T.pitch += (tp - T.pitch) * Math.min(1, 18 * dt); T.roll += (tr - T.roll) * Math.min(1, 18 * dt);
  } else T.pitch += (-0.15 - T.pitch) * Math.min(1, 1.5 * dt);
  CAR.body.rotation.x = -T.roll; CAR.body.rotation.z = T.pitch;
  for (const wh of CAR.wheels) { if (wh.front) wh.piv.rotation.y = -T.steer * DMAX; wh.piv.children[0].rotation.y -= T.v * dt / 0.055; }
}

// ---------- camera: FPV (on the car, with optional video delay) or chase ----------
let viewMode = 'fpv', camSnap = true;
const camLook = new THREE.Vector3(), camPos = new THREE.Vector3(), camQ = new THREE.Quaternion(), camBuf = [];
// rc2 (Rory, Dec 3 2026): "like you're in a high position, you can see the whole track ... realistic to the RC situation where the
// drivers are kind of sitting together and they have to control it while watching their machine go around". STAND view: you stand
// on a raised driver's stand beside the area and your eyes follow the car. Left / right are swapped when it drives toward you.
const STANDS = [{ x: -4.5, z: 20, y: 4.1, alongZ: true }, { x: 94, z: 1, y: 4.1, alongZ: false }];   // west of the parking lot, south of the dirt track
for (const st of STANDS) {
  const B = (a0, y0, b0, a1, y1, b1, c) => st.alongZ ? sbox(st.x + b0, y0, st.z + a0, st.x + b1, y1, st.z + a1, c) : sbox(st.x + a0, y0, st.z + b0, st.x + a1, y1, st.z + b1, c);
  const front = st.alongZ ? 1 : 1;   // the rail faces the driving area (+x for the lot stand, +z for the track stand)
  B(-3, 2.45, -1, 3, 2.6, 1, 0x9a8a6a);                                                        // the deck
  for (const [da, db] of [[-2.9, -0.9], [2.9, -0.9], [-2.9, 0.9], [2.9, 0.9]]) B(da - 0.08, 0, db - 0.08, da + 0.08, 2.45, db + 0.08, 0x6b6b6b);
  B(-3, 3.5, 0.95 * front, 3, 3.58, 1.03 * front, 0x6b6b6b);                                    // front rail
  for (let k = 0; k < 3; k++) B(-2.6, 0.2 + k * 0.8, -1.2 - (2 - k) * 0.4, -1.8, 0.3 + k * 0.8, -0.9 - (2 - k) * 0.4, 0x9a8a6a);   // steps at the back
}
function standFor() { let best = STANDS[0], bd = 1e9; for (const st of STANDS) { const d = Math.hypot(T.x - st.x, T.z - st.z); if (d < bd) { bd = d; best = st; } } return best; }
const VIEWNAME = { fpv: 'FPV', chase: 'CHASE', stand: 'DRIVER STAND' };
function setView(v) { viewMode = v; $('viewBtn').innerHTML = 'VIEW: ' + VIEWNAME[v] + '<kbd>V</kbd>'; document.body.classList.toggle('chase', v !== 'fpv'); camSnap = true; CAR.body.visible = true; }
function cycleView() { setView(viewMode === 'fpv' ? 'chase' : viewMode === 'chase' ? 'stand' : 'fpv'); }
$('viewBtn').onclick = () => cycleView();
const tmpM = new THREE.PerspectiveCamera();
function updateCamera(dt) {
  CAR.root.updateMatrixWorld(true);
  if (viewMode === 'fpv') {
    camera.fov = 95; camera.updateProjectionMatrix();
    const p = CAR.body.localToWorld(new THREE.Vector3(0.19, 0.115, 0));
    tmpM.position.copy(p); tmpM.lookAt(CAR.body.localToWorld(new THREE.Vector3(2, 0.115 - 2 * Math.tan(6 * DEG), 0)));
    camBuf.push({ t: performance.now(), p: p.clone(), q: tmpM.quaternion.clone() });
    const want = performance.now() - (SET.lat || 0); let use = camBuf[camBuf.length - 1];
    while (camBuf.length > 2 && camBuf[1].t <= want) camBuf.shift();
    if (SET.lat && camBuf[0].t <= want) use = camBuf[0];
    camera.position.copy(use.p); camera.quaternion.copy(use.q);
    // a tiny bit of vibration from the road surface
    const sh = surface(T.x, T.z) === 'asphalt' ? 0.0006 : 0.0025; camera.position.y += (Math.random() - 0.5) * sh * Math.min(1, Math.abs(T.v) / 3);
  } else if (viewMode === 'stand') {
    camBuf.length = 0;
    const st = standFor(), d = Math.hypot(T.x - st.x, T.z - st.z, T.y - st.y);
    camera.fov = clamp(2 * Math.atan(9 / Math.max(1, d)) / DEG, 28, 62); camera.updateProjectionMatrix();   // eyes "lean in" a little when it's far away
    if (camSnap) camLook.set(T.x, T.y, T.z); else camLook.lerp(new THREE.Vector3(T.x, T.y + 0.05, T.z), 1 - Math.exp(-6 * dt));
    camera.position.set(st.x + (st.alongZ ? 0.75 : 0), st.y, st.z + (st.alongZ ? 0 : 0.75)); camera.lookAt(camLook);   // leaning on the front rail
  } else {
    camera.fov = 70; camera.updateProjectionMatrix(); camBuf.length = 0;
    const F = new THREE.Vector3(Math.cos(T.h), 0, Math.sin(T.h));
    const pos = new THREE.Vector3(T.x, T.y, T.z).addScaledVector(F, -1.4).add(new THREE.Vector3(0, 0.6, 0));
    const k = camSnap ? 1 : 1 - Math.exp(-5 * dt); camPos.lerp(pos, k);
    camera.position.copy(camPos); camera.lookAt(T.x + F.x * 0.6, T.y + 0.1, T.z + F.z * 0.6);
  }
  camSnap = false;
}

// ---------- FPV static and OSD ----------
const nctx = $('noise').getContext('2d'), nimg = nctx.createImageData(160, 90);
let nT = 0;
function updateNoise(dt, sig) {
  nT -= dt; if (nT > 0) return; nT = 0.05;
  const d = nimg.data; for (let i = 0; i < d.length; i += 4) { const v = Math.random() * 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
  nctx.putImageData(nimg, 0, 0);
  $('noise').style.opacity = (0.05 + (1 - sig) * 0.35).toFixed(3);
}
let uiT = 0;
function updateUI(dt) {
  if (minusT > 0) { minusT -= dt; if (minusT <= 0) $('minus').hidden = true; }
  if (tipT > 0) { tipT -= dt; if (tipT <= 0) $('tipBox').hidden = true; }
  if (msgT > 0) { msgT -= dt; if (msgT <= 0) { msgT = 0; $('msg').hidden = true; } }
  paintTx(); paintTouch();
  const dist = Math.hypot(T.x - L.pilot[0], T.z - L.pilot[1]), sig = clamp(1 - (dist - 35) / 70, 0.15, 1);
  if (viewMode === 'fpv') updateNoise(dt, sig);
  showRing(L.on && !L.done ? curRing() : null);
  uiT -= dt; if (uiT > 0) return; uiT = 0.1;
  $('osdKmh').textContent = Math.round(Math.abs(T.v) * 3.6);
  $('osdTime').textContent = mmss(L.on ? now - L.t0 : 0);
  $('osdRec').style.visibility = Math.floor(now * 2) % 2 ? 'hidden' : 'visible';
  const vb = $('osdBat'); vb.textContent = 'CAR ' + T.volts.toFixed(1) + 'V'; vb.className = T.volts < 7.0 ? 'low' : '';
  $('osdTx').textContent = 'SIGNAL ' + '▮'.repeat(Math.max(1, Math.round(sig * 4))) + '▯'.repeat(4 - Math.max(1, Math.round(sig * 4)));
  let esc = T.v < -0.05 ? 'REVERSE' : T.esc.armed ? 'R READY' : T.esc.braking ? 'BRAKE' : '';
  if (L.on && L.n === 5) { const wd = Math.round((T.drift + T.stTrim * TRIM_STEP) * DMAX / DEG); esc += (esc ? ' · ' : '') + 'WHEELS ' + Math.abs(wd) + '°' + (wd > 0 ? ' R' : wd < 0 ? ' L' : ''); }
  $('osdEsc').textContent = esc;
  document.body.classList.toggle('testMode', testMode()); $('testBadge').hidden = !testMode();
}

// ---------- VOCAB: names of the transmitter parts and the OSD ----------
const VOC = { on: false };
const VOCAB = {
  wheel: ['Steering wheel', 'Turn it left or right to steer the front wheels. Let go and it springs back to straight.'],
  trigger: ['Throttle trigger', 'Pull it toward the grip to go. Push it away to brake. Stopped? Let go, then push again to back up.'],
  grip: ['Grip (handle)', 'Hold it in one hand with your finger on the trigger.'],
  lstick: ['Left stick: throttle', 'Up = go, down = brake. Stopped? Let it go back to the middle, then down again to back up.'],
  rstick: ['Right stick: steering', 'Left and right to steer. Let go and it springs back to straight.'],
  sttrim: ['Steering trim', 'Tiny clicks that move the "straight ahead" point. Fixes a car that pulls to one side.'],
  thtrim: ['Throttle trim', 'Tiny clicks that move the "stopped" point. Fixes a car that creeps when you let go.'],
  dr: ['Dual rate (D/R)', 'How far the front wheels turn at full steering. 100% = all the way. Lower = gentler turns.'],
  txbat: ['Transmitter battery', 'How much battery the transmitter has left. Never drive with a flat transmitter!'],
  antenna: ['Antenna', 'Sends your commands to the car by radio. Keep it pointing up.'],
  power: ['Power switch', 'Transmitter ON first, then the car. When you finish: car OFF first, then the transmitter.'],
};
const VOSD = [['osdRec', 'REC (recording)', 'The FPV video is being recorded.'], ['osdBat', 'Car battery (volts)', 'Full is 8.4 V. Under about 7 V the car slows down: stop and charge.'],
  ['osdTx', 'Radio signal', 'How strong the radio link is. Far away or behind things it gets weaker and the picture gets fuzzy.'], ['osdKmh', 'Speed', 'How fast the car is going, in km/h.']];
function buildVocab() {
  // transmitter parts: labels in two columns beside the transmitter, each with a leader line to its part
  const layer = $('vocabLayer'); layer.innerHTML = '';
  const lines = document.createElementNS(SVGNS, 'svg'); lines.setAttribute('style', 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible'); layer.appendChild(lines);
  const mk = (name, why, cls) => { const d = document.createElement('div'); d.className = 'vl ' + (cls || ''); d.textContent = name; d.style.transform = 'none'; d.onclick = () => msg(name + ': ' + why, 4); layer.appendChild(d); return d; };
  const tx = $('tx').getBoundingClientRect(), mid = tx.left + tx.width / 2;
  const seen = new Set(), cols = { l: [], r: [] };
  $('txSvg').querySelectorAll('[data-part]').forEach(g => {
    const p = g.dataset.part; if (seen.has(p) || !VOCAB[p]) return; seen.add(p);
    const r = g.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    cols[cx < mid ? 'l' : 'r'].push({ p, cx, cy, y: cy });
  });
  for (const side of ['l', 'r']) {
    const c = cols[side].sort((u, v) => u.cy - v.cy), H = innerHeight < 520 ? 18 : 22;
    for (let i = 0; i < c.length; i++) c[i].y = Math.max(c[i].cy, i ? c[i - 1].y + H : 0);
    const over = c.length ? c[c.length - 1].y - (innerHeight - 12) : 0; if (over > 0) c.forEach(o => o.y -= over);
    for (const o of c) {
      const d = mk(VOCAB[o.p][0], VOCAB[o.p][1]); const w = d.offsetWidth, h = d.offsetHeight;
      const x = side === 'l' ? tx.left - 14 - w : tx.right + 14; d.style.left = x + 'px'; d.style.top = (o.y - h / 2) + 'px';
      const ln = document.createElementNS(SVGNS, 'line'); ln.setAttribute('x1', side === 'l' ? x + w : x); ln.setAttribute('y1', o.y); ln.setAttribute('x2', o.cx); ln.setAttribute('y2', o.cy);
      ln.setAttribute('stroke', '#ffd600'); ln.setAttribute('stroke-width', '2'); lines.appendChild(ln);
      const dot = document.createElementNS(SVGNS, 'circle'); dot.setAttribute('cx', o.cx); dot.setAttribute('cy', o.cy); dot.setAttribute('r', '3.5'); dot.setAttribute('fill', '#ffd600'); lines.appendChild(dot);
    }
  }
  // the OSD (green): a label just to the side of each item
  for (const [id, n, w] of VOSD) {
    const el = $(id); const r = el.getBoundingClientRect(); if (!r.width && !r.height) continue; const d = mk(n, w, 'osd');
    if (id === 'osdKmh') { d.style.left = (r.left - d.offsetWidth - 8) + 'px'; d.style.top = (r.top + r.height / 2 - d.offsetHeight / 2) + 'px'; }
    else { d.style.left = ($('osd').getBoundingClientRect().right + 8) + 'px'; d.style.top = (r.top + r.height / 2 - d.offsetHeight / 2) + 'px'; }
  }
  $('gloss').innerHTML = '<h3>VOCAB (G to hide) · tap a label</h3>' + [...seen].map(p => '<p><b>' + VOCAB[p][0] + ':</b> ' + VOCAB[p][1] + '</p>').join('') + VOSD.map(v => '<p><b>' + v[1] + ':</b> ' + v[2] + '</p>').join('') +
    '<p><b>Crosshair (+):</b> the middle of the camera picture: where the car is pointing.</p><p><b>FPV:</b> first-person view: you see what the tiny camera on the car sees, like sitting in the driver\'s seat.</p><p><b>ESC (speed control):</b> the part inside the car that runs the motor. It brakes first, then reverses.</p>';
}
function toggleVocab() {
  VOC.on = !VOC.on; $('vocabBtn').classList.toggle('on', VOC.on); $('vocabLayer').hidden = !VOC.on; $('gloss').hidden = !VOC.on;
  document.body.classList.toggle('vocabOn', VOC.on);
  if (VOC.on) { document.body.classList.remove('vocabOn'); buildVocab(); document.body.classList.add('vocabOn'); }
}
$('vocabBtn').onclick = () => toggleVocab();
addEventListener('resize', () => { if (VOC.on) { document.body.classList.remove('vocabOn'); buildVocab(); document.body.classList.add('vocabOn'); } });

// ---------- sound (with the hush when the page is hidden) ----------
const AU = { ctx: null };
function startAudio() {
  if (AU.ctx && AU.ctx.state === 'suspended') audioResume();
  if (AU.ctx || SET.sound !== 'on' || document.hidden) return;
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(); AU.ctx = c;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
    AU.eng = c.createGain(); AU.eng.gain.value = 0; lp.connect(AU.eng); AU.eng.connect(c.destination);
    AU.o1 = c.createOscillator(); AU.o1.type = 'sawtooth'; AU.o1.frequency.value = 300; AU.o1.connect(lp); AU.o1.start();   // electric motor whine
  } catch (e) { AU.ctx = null; }
}
function audioQuiet() { if (!AU.ctx) return; try { AU.eng.gain.value = 0; } catch (e) { } }
function audioStop(close) {
  const c = AU.ctx; if (!c) return; audioQuiet();
  if (close) { try { AU.o1.stop(); } catch (e) { } try { c.close(); } catch (e) { } AU.ctx = null; }
  else if (c.state === 'running') c.suspend().catch(() => { });
}
function audioResume() { if (AU.ctx && !document.hidden && AU.ctx.state === 'suspended') AU.ctx.resume().catch(() => { }); }
document.addEventListener('visibilitychange', () => { if (document.hidden) audioStop(false); else audioResume(); });
addEventListener('pagehide', () => audioStop(true));
addEventListener('beforeunload', () => audioStop(true));
document.querySelectorAll('a[href]').forEach(a => a.addEventListener('click', () => audioStop(true)));
function soundTick() {
  if (!AU.ctx || document.hidden || AU.ctx.state !== 'running') return;
  const run = L.on && !L.done && !paused && SET.sound === 'on', t = AU.ctx.currentTime, sp = Math.abs(T.v);
  AU.eng.gain.setTargetAtTime(run && (sp > 0.05 || Math.abs(T.thr) > 0.05) ? 0.012 + 0.03 * Math.min(1, Math.abs(T.thr) + sp / VMAX) : 0, t, 0.05);
  AU.o1.frequency.setTargetAtTime(220 + 1100 * sp / VMAX, t, 0.05);
}
function beep(f, t0, dur, vol = 0.05, type = 'square') {
  const a = AU.ctx; if (!a || SET.sound !== 'on' || document.hidden) return;
  const o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.value = f; g.gain.value = vol; o.connect(g); g.connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur);
}
const clickSound = () => beep(1600, 0, 0.02, 0.03);
const tickSound = () => { beep(660, 0, 0.08, 0.04, 'sine'); beep(990, 0.09, 0.1, 0.04, 'sine'); };
const bumpSound = () => beep(90, 0, 0.18, 0.12, 'sawtooth');

// ---------- settings panel ----------
function toggleSettings() { const p = $('setPanel'); p.hidden = !p.hidden; $('setBtn').classList.toggle('on', !p.hidden); }
$('setBtn').onclick = (e) => { e.stopPropagation(); toggleSettings(); };
document.addEventListener('pointerdown', (e) => { const p = $('setPanel'); if (!p.hidden && !p.contains(e.target) && !e.target.closest('#setBtn')) { p.hidden = true; $('setBtn').classList.remove('on'); } });
function paintSet() {
  $('modeBtn').textContent = 'MODE: ' + (testMode() ? 'TEST' : 'PRACTICE'); $('modeBtn').classList.toggle('on', testMode());
  $('soundBtn').textContent = 'SOUND: ' + (SET.sound === 'on' ? 'ON' : 'OFF');
  document.querySelectorAll('#latRow button').forEach(b => b.classList.toggle('on', +b.dataset.lat === +SET.lat));
}
$('modeBtn').onclick = () => { SET.mode = testMode() ? 'practice' : 'test'; saveSet(); paintSet(); msg('Mode: ' + SET.mode.toUpperCase() + '. Restart the lesson for a fresh score.', 2.5); };
$('soundBtn').onclick = () => { SET.sound = SET.sound === 'on' ? 'off' : 'on'; saveSet(); paintSet(); if (SET.sound === 'on') startAudio(); else audioQuiet(); };
$('pauseBtn').onclick = () => togglePause();
document.querySelectorAll('#latRow button').forEach(b => b.onclick = () => { SET.lat = +b.dataset.lat; saveSet(); paintSet(); });
$('buildShow').textContent = BUILD;

// ---------- main loop ----------
let last = performance.now(), acc = 0;
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (t - last) / 1000); last = t;
  padPoll();
  if (!RC.manual) { acc += dt; while (acc >= 1 / 120) { step(1 / 120); acc -= 1 / 120; } }
  updateCar(dt); updateCamera(dt); updateUI(dt); soundTick();
  renderer.render(scene, camera);
}

const RC = window.RC = {
  manual: false,
  lesson: (n) => { startLesson(n); return RC.state(); },
  input: (o) => { OVR = o; },
  step: (n = 1, dt = 1 / 120) => { for (let i = 0; i < n; i++) step(dt); updateCar(dt); return RC.state(); },
  key: (c) => keyAction(c),
  teleport: (x, z, h) => { resetCar(x, z, h ?? T.h); },
  set: (o) => Object.assign(T, o),
  tx: (s) => setTx(s),
  trim: (w, d) => trim(w, d),
  answer: (i) => answer(i),
  state: () => ({ x: T.x, z: T.z, h: T.h, v: T.v, y: T.y, air: T.air, steer: T.steer, thr: T.thr, stIn: I.st, thIn: I.th, volts: T.volts, stTrim: T.stTrim, thTrim: T.thTrim, dr: SET.dr, tx: SET.tx,
    escArmed: T.esc.armed, lesson: L.n, on: L.on, step: L.step, steps: L.steps.length, ri: L.ri, stepText: L.steps[L.step] ? txt(L.steps[L.step].t) : '', done: L.done,
    mistakes: MISTAKES.map(m => m.title), view: viewMode, vocab: VOC.on, pad: PAD.on, padActive: PAD.active, touch: document.body.classList.contains('touch'), quiz: !$('quiz').hidden, now }),
  ring: () => curRing(),
  cones: () => CONES.map(c => [c.x, c.z, c.hit]),
  ground: (x, z) => ground(x, z),
  lessons: LESSONS.length - 1,
};

flushBatch();
setTx(SET.tx); paintSet(); paintTouchSet();
updateCar(0);
const qn = QS.get('lesson') === null ? -1 : +QS.get('lesson');
if (qn >= 0 && qn < LESSONS.length) openStart(qn); else openMenu();
requestAnimationFrame(frame);
