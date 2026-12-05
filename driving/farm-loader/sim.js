// ==========================================================
//  BALE READY - FARM LOADER (BALE GRAPPLE) SIMULATOR - bl11 (build 20261204-bl11; bl10 was the declutter build)
//  bl11 Dec 4 2026: bales are solid things with simple physics. Rory: "I dropped a bale into the bale feeder, and I guess it doesn't
//  have any physics or solidness attached to it, so the bale just fell through one of the walls of the bale feeder." + "The tractor
//  should be powerful enough to push that bale around, so if you're not quite centred, you just drive a little bit forward and it
//  self-centres the bale." + "bales should be able to be picked up both ways. And you should be able to pick it up with the tines in
//  the middle of the bale or near the bottom of the bale." -> the feeder ring and the wagon are solid (a bale on the rim tips and
//  rolls in or off), loose bales get pushed (roll on the round side, slide on the flat end) and centre on the grapple, pick up from
//  the round side OR the flat end, tines low OR through the middle, and a bale rolls BACK onto the tines (clamp closed) or FORWARD
//  off the tips (clamp open) when you lift before the tines are in far enough.
//  bl8 Dec 4 2026: VOCAB toggles the part names on and off in the walk-around too (Rory: "I'm doing a walk around on the farm loader and the vocabulary doesn't toggle off, so I would like it to toggle on and off."); the button says VOCAB ON / OFF and the choice carries between the walk-around and driving
//  bl7 Dec 4 2026: the loader can't get stuck (only moves that cut deeper are stopped; a 45° push still does the free half), messages say which way to move, big GRAPPLE ANGLE gauge, top clamp re-measured so it reaches the top of a 4x5 bale, pickup lesson explains "tines flat, in low under the round side"
//  (first build bl1 20261203)  ·  bl6 Dec 4 2026: joystick snaps to straight raise/lower or curl/dump so lifting doesn't change the grapple angle  ·  bl5 Dec 4 2026: START STEPS key notes on laptops (pointing at the dash), arrows again on every new lesson
//  Rory (Nov 30 2026): "Make a loader tractor with the grapple fork for picking up bales on the farm."
//  Spec from that chat: an original utility tractor with a front-end loader and a bale grapple (tines + hydraulic
//  top clamp), F / N / R shuttle, a loader JOYSTICK shown on screen (forward = lower, back = raise, left = curl,
//  right = dump, a button for the clamp), rollovers with a short explanation, cab view + chase view, a Manitoba farm
//  yard and hay field (stack area, hay wagon, cattle pen with a feeder ring and gate, shed, power line, a hill and a
//  ditch), safety mistakes (-1 each), 9 lessons easy to hard + free drive, VOCAB, keyboard / phone / game controller.
//  Coordinates: metres. x = east, z = south, y = up. Heading h: forward = (cos h, sin h). three.js rotation.y = -h.
//  Tractor local frame: origin at the middle of the REAR axle on the ground, +x forward, +z = the right side.
//  Simplified on purpose: bales are round (1.5 m across, about 500 kg) and always lie on their round side (they never stand
//  on end), no engine RPM / gears (the shuttle is F / N / R with a throttle), only side rollovers.
//  Test hook: window.LOADER (see the end of this file).
//  V2 / bl2 (Dec 3 2026) - Rory: "The grapple goes right through, and there's a piece of unnecessary metal right
//  blocking the view of the bale. So you should at least make that kind of a grid instead of a solid piece of metal,
//  because most loaders aren't like that anyways." + "You can also make that one zoom, so you can zoom in and change
//  your position to give it a better view."
//  -> the top clamp stops on the bale's surface (contact stop), the frame / tines / clamp can't pass through bales on
//     the ground, stacked or on the wagon (spearing still works), the solid back plate is now an open grid, and the
//     camera zooms (wheel / pinch / + -) and moves (drag: look around in the cab, circle the tractor in chase view),
//     double-tap / RESET VIEW / 0 puts it back.
// ==========================================================
import * as THREE from 'three';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const DEG = Math.PI / 180;
const BUILD = window.RR_BUILD || 'bl';
const QS = new URLSearchParams(location.search);

// ---------- settings (saved) ----------
const SKEY = 'baleReadySet';
const SET = Object.assign({ sound: 'on', mode: 'practice', touch: 'auto', keys: 'on', see: 'auto', spotter: 'on', dist: 'on', bird: 'off', bz: 1 }, (() => { try { return JSON.parse(localStorage.getItem(SKEY) || '{}'); } catch (e) { return {}; } })());
function saveSet() { try { localStorage.setItem(SKEY, JSON.stringify(SET)); } catch (e) { } }
const testMode = () => SET.mode === 'test';

// ---------- the tractor ----------
const WB = 2.4, DMAX = 38 * DEG, VMAX = 18 / 3.6, VREV = 9 / 3.6, ACC = 1.8, BRAKE = 4.5;
const TOWER = [1.0, 2.15], BOOM = 2.9;          // loader boom pivot (local x, y) and length to the attachment pin
const A_MIN = -44 * DEG, A_MAX = 33 * DEG;      // boom angle range
const C_MIN = -55, C_MAX = 40;                  // attachment angle (deg): - = dumped forward, + = curled back
const TINE = 1.25, BR = 0.75, BL = 1.2;         // tine length, bale radius, bale length
// top clamp (bl2): hinge on the top of the LOW grapple frame (attachment frame: x out along the tines, y up), the arched
// arm as points (riser, top, finger bent down at the front), open / fully shut angles (rad), tube radius. HELD_C = a typical spot of a bale on the tines (for tests).
// bl7 (Rory: "Did you measure the bucket and the grapple fork on the bale?"): measured against the 1.5 m bale. The old hinge sat
// 4 cm INSIDE the back of a bale pushed against the frame, and the riser swung forward into the bale, so the clamp stopped
// high in the air and never reached the top. Now the hinge is on the back of the frame, the riser leans back, and the
// finger always lands on the top-front of a 4x5 bale (anywhere from 0.6 m to all the way onto the tines), with 0.45 m to spare when open.
const CL_P = [0.03, 0.64], CL_PTS = [[0, 0], [-0.05, 0.8], [0.85, 1.08], [1.45, 0.62]], CL_OPEN = 0.55, CL_SHUT = -0.5, CL_R = 0.045;
const HELD_C = [0.2 + BR, BR + 0.015];
const M_TR = 3600, M_BALE = 500, HCG_TR = 1.0, KSTAB = 0.65;
const WIRE_Y = 5.0, WIRE_X = 36;                // the power line runs north-south at x = 36, wires sag to 5.0 m

// ---------- renderer / scene ----------
const view = $('view');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
view.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xa9cdeb);
scene.fog = new THREE.Fog(0xa9cdeb, 90, 260);
const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 600);
scene.add(new THREE.HemisphereLight(0xffffff, 0x6a5a3a, 1.35));
const sun = new THREE.DirectionalLight(0xffffff, 1.7); sun.position.set(-4, 50, 3); scene.add(sun);   // bl2: nearly straight overhead (moves with the tractor: sunTick)
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

const matCache = {};
const mat = (c) => matCache[c] || (matCache[c] = new THREE.MeshLambertMaterial({ color: c }));
function bar(parent, p, q, z, t, c) { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); const m = box(L + t * 0.5, t, t, c, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, z, parent); m.rotation.z = Math.atan2(q[1] - p[1], q[0] - p[0]); return m; }
function box(w, h, d, c, x = 0, y = 0, z = 0, parent = scene) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c)); m.position.set(x, y, z); parent.add(m); return m; }
function cyl(r, len, c, parent, seg = 16) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat(c)); parent.add(m); return m; }
const BATCH = {};
function sbox(x0, y0, z0, x1, y1, z1, c) { (BATCH[c] = BATCH[c] || []).push([x0, y0, z0, x1, y1, z1]); }
function flushBatch() {
  const g = new THREE.BoxGeometry(1, 1, 1), m4 = new THREE.Matrix4();
  for (const c in BATCH) {
    const L = BATCH[c], im = new THREE.InstancedMesh(g, mat(+c), L.length);
    L.forEach((b, i) => { m4.makeScale(b[3] - b[0], b[4] - b[1], b[5] - b[2]).setPosition((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2); im.setMatrixAt(i, m4); });
    im.castShadow = im.receiveShadow = true; scene.add(im);
  }
}

// ---------- the ground: yard, field, a hill and a ditch ----------
const YARD = { x0: -34, x1: 30, z0: -40, z1: 12 };
const FIELD = { x0: 40, x1: 160, z0: -60, z1: 52 };
const HILL = { x: 100, z: 30, s: 11, h: 4.2 };
const DITCH = { z0: 56, z1: 63, d: 1.1 };
const inRect = (r, x, z) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1;
function ground(x, z) {
  const dx = x - HILL.x, dz = z - HILL.z;
  let h = HILL.h * Math.exp(-(dx * dx + dz * dz) / (2 * HILL.s * HILL.s));
  if (z > DITCH.z0 && z < DITCH.z1 && x > 30) h -= DITCH.d * 0.5 * (1 - Math.cos(2 * Math.PI * (z - DITCH.z0) / (DITCH.z1 - DITCH.z0)));
  return h;
}
{
  const x0 = -80, x1 = 190, z0 = -90, z1 = 100, nx = 135, nz = 95;
  const geo = new THREE.PlaneGeometry(x1 - x0, z1 - z0, nx, nz); geo.rotateX(-Math.PI / 2); geo.translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
  const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i); p.setY(i, ground(x, z));
    const n = Math.sin(x * 1.7 + z * 0.9) * 0.02 + Math.sin(x * 0.31 - z * 0.53) * 0.02;
    if (inRect(YARD, x, z)) c.setHex(0x8f8577).offsetHSL(0, 0, n);
    else if (inRect(FIELD, x, z)) c.setHex(0xc9a65a).offsetHSL(0, 0, n + (Math.floor(z / 2) % 2 ? 0.03 : -0.02));
    else if (z > DITCH.z0 && z < DITCH.z1 && x > 30) c.setHex(0x5f7d3a);
    else c.setHex(0x6f9442).offsetHSL(0, 0, n);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  scene.add(new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true })));
  // gravel road south of the field, beyond the ditch
  sbox(-80, -0.02, 64, 190, 0.03, 70, 0x9a8f80);
}

// ---------- solid things: walls (tractor stops, -1 if you hit them) ----------
const OBST = [];
function wall(x0, z0, x1, z1, thing, c, h) { OBST.push({ x0, x1, z0, z1, thing }); if (c != null) sbox(x0, 0, z0, x1, h, z1, c); }
// machine shed (north of the yard) and a grain bin
wall(-30, -58, 0, -44, 'THE SHED', 0x8b2c22, 6); sbox(-30.2, 6, -58.2, 0.2, 6.4, -43.8, 0x9ca3af); sbox(-22, 0, -44.1, -10, 4.6, -43.95, 0x3b3f45);
{ const b = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 8, 20), mat(0xb8bcc2)); b.position.set(18, 4, -50); scene.add(b); const r = new THREE.Mesh(new THREE.ConeGeometry(4.2, 2.5, 20), mat(0xb8bcc2)); r.position.set(18, 9.2, -50); scene.add(r); OBST.push({ x0: 14, x1: 22, z0: -54, z1: -46, thing: 'THE GRAIN BIN' }); }
// house far west and shelterbelt trees
sbox(-75, 0, -30, -60, 5, -18, 0xe7e1d0); sbox(-76, 5, -31, -59, 7, -17, 0x4b5563);
for (let k = 0; k < 30; k++) { const x = -70 + k * 9, z = -78 + (k % 2) * 3; sbox(x - 0.3, 0, z - 0.3, x + 0.3, 3, z + 0.3, 0x5b3d22); const t = new THREE.Mesh(new THREE.SphereGeometry(3.2, 8, 6), mat(0x2f6b2a)); t.position.set(x, 5.5, z); scene.add(t); }

// cattle pen (south-west of the yard), gate gap on its north side at x -22..-17
const PEN = { x0: -36, x1: -8, z0: 18, z1: 42 }, GATE = [-22.5, -16.5], FEEDER = { x: -22, z: 31, r: 1.35, h: 1.15 };
{ const F = 0x7a5a3a, t = 0.15, h = 1.5;
  wall(PEN.x0, PEN.z0, GATE[0], PEN.z0 + t, 'THE PEN FENCE', F, h); wall(GATE[1], PEN.z0, PEN.x1, PEN.z0 + t, 'THE PEN FENCE', F, h);
  wall(PEN.x0, PEN.z1 - t, PEN.x1, PEN.z1, 'THE PEN FENCE', F, h); wall(PEN.x0, PEN.z0, PEN.x0 + t, PEN.z1, 'THE PEN FENCE', F, h); wall(PEN.x1 - t, PEN.z0, PEN.x1, PEN.z1, 'THE PEN FENCE', F, h);
  // the open gate swung back along the fence
  sbox(GATE[1], 0.2, PEN.z0 + 0.2, GATE[1] + 0.08, 1.3, PEN.z0 + 5.5, 0x9ca3af);
  // feeder ring
  const ring = new THREE.Group(); ring.position.set(FEEDER.x, 0, FEEDER.z); scene.add(ring);
  for (const y of [0.35, 1.1]) { const t1 = new THREE.Mesh(new THREE.TorusGeometry(FEEDER.r, 0.05, 6, 28), mat(0x9b1c1c)); t1.rotation.x = Math.PI / 2; t1.position.y = y; ring.add(t1); }
  for (let a = 0; a < 360; a += 20) { const b = box(0.05, 0.8, 0.05, 0x9b1c1c, Math.cos(a * DEG) * FEEDER.r, 0.75, Math.sin(a * DEG) * FEEDER.r, ring); b.rotation.z = 0.3; }
  // cows
  for (const [x, z, a] of [[-30, 26, 0.4], [-14, 36, 2], [-28, 38, 1.2], [-13, 24, 3.6]]) {
    const cow = new THREE.Group(); cow.position.set(x, 0, z); cow.rotation.y = a; scene.add(cow);
    box(1.9, 0.9, 0.8, 0x3a2a1e, 0, 1.0, 0, cow); box(0.6, 0.5, 0.45, 0x3a2a1e, 1.15, 1.25, 0, cow); box(0.3, 0.25, 0.4, 0xf1e9dc, 1.45, 1.18, 0, cow);
    for (const lx of [-0.7, 0.7]) for (const lz of [-0.28, 0.28]) box(0.15, 0.6, 0.15, 0x2a1e15, lx, 0.3, lz, cow);
    OBST.push({ x0: x - 1.2, x1: x + 1.2, z0: z - 1.2, z1: z + 1.2, thing: 'A COW' });
  }
}
// hay wagon (flat deck), north-west yard, long side east-west
const WAGON = { x0: -24, x1: -16, z0: -24.4, z1: -21.6, y: 1.05 };
{ sbox(WAGON.x0, WAGON.y - 0.12, WAGON.z0, WAGON.x1, WAGON.y, WAGON.z1, 0x8a6a45); sbox(WAGON.x0, 0.55, WAGON.z0 + 0.3, WAGON.x1, WAGON.y - 0.12, WAGON.z1 - 0.3, 0x2f3338);
  sbox(WAGON.x1, 0.5, -23.1, WAGON.x1 + 2.5, 0.65, -22.9, 0x2f3338);
  for (const x of [-22.5, -17.5]) for (const z of [WAGON.z0 - 0.05, WAGON.z1 - 0.25]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 14), mat(0x151515)); w.rotation.x = Math.PI / 2; w.position.set(x, 0.45, z + 0.15); scene.add(w); }
  // the deck itself is solid for the tractor below deck height (bales can sit on it)
  OBST.push({ x0: WAGON.x0, x1: WAGON.x1 + 2.5, z0: WAGON.z0, z1: WAGON.z1, thing: 'THE HAY WAGON', low: WAGON.y }); }
// bl11: solid posts for bales: [x, z, bottom y, top y, radius]. The feeder ring is 36 posts round the rim (its bars and rails act
// as one solid wall up to the top rail), the wagon is posts round the deck edge (bales rest on the deck itself, see worldContacts).
const POSTS = [];
for (let k = 0; k < 36; k++) { const a = k * 10 * DEG; POSTS.push([FEEDER.x + Math.cos(a) * FEEDER.r, FEEDER.z + Math.sin(a) * FEEDER.r, 0, FEEDER.h, 0.05, 'feeder']); }
for (let x = WAGON.x0; x <= WAGON.x1 + 1e-6; x += (WAGON.x1 - WAGON.x0) / 27) for (const z of [WAGON.z0, WAGON.z1]) POSTS.push([x, z, 0, WAGON.y - 0.03, 0.03, 'wagon']);
for (let z = WAGON.z0; z <= WAGON.z1 + 1e-6; z += (WAGON.z1 - WAGON.z0) / 9) for (const x of [WAGON.x0, WAGON.x1]) POSTS.push([x, z, 0, WAGON.y - 0.03, 0.03, 'wagon']);
const DECK = { x0: WAGON.x0, x1: WAGON.x1, z0: WAGON.z0, z1: WAGON.z1 };
// stack area: painted box in the north-east of the yard
const STACK = { x: 18, z: -26 };
{ for (const [a, b, c, d] of [[15.6, -28.2, 20.4, -28], [15.6, -24, 20.4, -23.8], [15.6, -28.2, 15.8, -23.8], [20.2, -28.2, 20.4, -23.8]]) sbox(a, 0, b, c, 0.03, d, 0xffd400); }
// power line: poles along x = 36, wires at 5.4 m (and a sign)
{ for (let z = -80; z <= 100; z += 30) { sbox(WIRE_X - 0.15, 0, z - 0.15, WIRE_X + 0.15, 6.2, z + 0.15, 0x6b4f33); sbox(WIRE_X - 1.2, 5.4, z - 0.08, WIRE_X + 1.2, 5.55, z + 0.08, 0x6b4f33); OBST.push({ x0: WIRE_X - 0.2, x1: WIRE_X + 0.2, z0: z - 0.2, z1: z + 0.2, thing: 'A POWER POLE' }); }
  for (const dz of [-0.9, 0.9]) {
    const pts = []; for (let z = -80; z <= 100; z += 2) { const u = ((z + 80) % 30) / 30; pts.push(new THREE.Vector3(WIRE_X + dz, WIRE_Y + 0.4 - 0.4 * Math.sin(Math.PI * u), z)); }
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x111111 })));
  }
  const sg = new THREE.Group(); sg.position.set(WIRE_X - 0.4, 0, -6); scene.add(sg);
  box(0.08, 1.6, 0.08, 0x555555, 0, 0.8, 0, sg); const s = box(0.05, 0.7, 1.0, 0xfacc15, 0, 1.75, 0, sg);
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 90; const cx = cv.getContext('2d'); cx.fillStyle = '#facc15'; cx.fillRect(0, 0, 128, 90); cx.fillStyle = '#111'; cx.font = 'bold 20px sans-serif'; cx.textAlign = 'center';
  cx.fillText('DANGER', 64, 26); cx.fillText('POWER', 64, 52); cx.fillText('LINE', 64, 78);
  s.material = new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(cv) }); s.material.map.colorSpace = THREE.SRGBColorSpace; }
// gravel lane from the yard east to the field (just a colour strip)
sbox(30, -0.01, -6, 42, 0.02, 4, 0x8f8577);

// ---------- bales ----------
const baleSide = (() => { const cv = document.createElement('canvas'); cv.width = 64; cv.height = 64; const c = cv.getContext('2d'); c.fillStyle = '#d6b45c'; c.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 400; i++) { c.fillStyle = Math.random() < 0.5 ? '#c49c45' : '#e5c977'; c.fillRect(Math.random() * 64, Math.random() * 64, 1, 4 + Math.random() * 6); }
  c.fillStyle = 'rgba(240,240,240,.7)'; for (const x of [10, 26, 42, 58]) c.fillRect(x, 0, 2, 64); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const baleEnd = (() => { const cv = document.createElement('canvas'); cv.width = 128; cv.height = 128; const c = cv.getContext('2d'); c.fillStyle = '#cfa852'; c.fillRect(0, 0, 128, 128);
  c.strokeStyle = '#a8833a'; c.lineWidth = 2; c.beginPath(); for (let a = 0; a < 40 * Math.PI; a += 0.1) { const r = a * 0.47; c.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } c.stroke(); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const baleMats = [new THREE.MeshLambertMaterial({ map: baleSide }), new THREE.MeshLambertMaterial({ map: baleEnd }), new THREE.MeshLambertMaterial({ map: baleEnd })];
const baleGeo = new THREE.CylinderGeometry(BR, BR, BL, 24); baleGeo.rotateX(Math.PI / 2);   // axis along local z
const BALES = [];
const BALEG = new THREE.Group(); scene.add(BALEG);
// state: 'ground' (resting, y = centre height), 'held' (on the tines), or 'free' (bl11: moving under its own physics: falling,
// rolling, sliding, being pushed). b.a = the heading that faces its ROUND side; its axis (and its flat ends) is across that.
// b.spin = how far it has rolled about its own axis (for the picture).
function addBale(x, z, appH = 0, y = null) {   // appH = the heading you drive to spear it (its axis is across that)
  const m = new THREE.Mesh(baleGeo, baleMats); m.castShadow = m.receiveShadow = true; BALEG.add(m);
  const b = { x, z, a: appH, appH, y: y ?? ground(x, z) + BR, st: 'ground', m, vx: 0, vy: 0, vz: 0, spin: 0, sleepT: 0, tip: null, where: 'ground', id: BALES.length };
  BALES.push(b); placeBale(b); return b;
}
function placeBale(b) { b.m.position.set(b.x, b.y, b.z); if (b.st !== 'held') b.m.rotation.set(0, -b.a, b.spin || 0, 'YXZ'); }

// ---------- the tractor mesh ----------
const TR = {};
function buildTractor() {
  const root = new THREE.Group(); scene.add(root); TR.root = root;
  const GRN = 0x2f7d32, DK = 0x1d1f22, YEL = 0xf2c230, GLASS = 0x9fc3d8;
  box(2.9, 0.6, 0.72, GRN, 1.55, 1.25, 0, root);                  // hood / engine (narrow, so you can see the tines beside it)
  TR.grille = box(0.12, 0.5, 0.68, 0x333333, 3.0, 1.22, 0, root);  // grille
  // bl2: more detail on the front (the walk-around looks at it up close)
  for (let k = 0; k < 5; k++) box(0.02, 0.04, 0.6, 0x666a70, 3.065, 1.04 + k * 0.09, 0, root);   // grille bars
  box(2.9, 0.06, 0.76, 0x256b29, 1.55, 1.57, 0, root);             // hood top trim
  for (const z of [-0.37, 0.37]) for (let k = 0; k < 4; k++) box(0.25, 0.03, 0.02, 0x1d1f22, 2.2 + k * 0.18, 1.3, z, root);   // side vents
  const lampM = new THREE.MeshLambertMaterial({ color: 0xfff6d0, emissive: 0x9c8f55 });
  TR.lights = [];
  for (const z of [-0.26, 0.26]) { box(0.06, 0.14, 0.18, 0x1d1f22, 3.06, 1.43, z, root); const l = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.1, 0.14), lampM); l.position.set(3.1, 1.43, z); root.add(l); TR.lights.push(l); }
  box(0.2, 0.3, 0.5, 0x1d1f22, 2.78, 0.8, 0, root);               // weight bracket (tucked under the grille, clear of the loader)
  TR.fw = new THREE.Group(); TR.fw.position.set(2.96, 0.79, 0); root.add(TR.fw);   // front "suitcase" weights
  for (let k = 0; k < 6; k++) { box(0.16, 0.3, 0.11, 0x4b5057, 0, 0, -0.33 + k * 0.132, TR.fw); box(0.05, 0.06, 0.06, 0x2a2d31, 0.05, 0.18, -0.33 + k * 0.132, TR.fw); }
  TR.axle = box(0.16, 0.14, 1.46, 0x1d1f22, WB, 0.52, 0, root);    // front axle beam
  box(0.3, 0.2, 0.22, 0x1d1f22, WB, 0.66, 0, root);                // its pivot pin housing
  box(1.0, 0.12, 0.3, 0x1d1f22, WB - 0.4, 0.78, 0, root);          // frame rail to the axle
  box(1.5, 0.35, 1.3, GRN, -0.1, 0.95, 0, root);                   // body under the cab
  box(0.35, 0.6, 1.1, DK, -1.05, 0.95, 0, root); TR.ballast = box(0.35, 0.5, 1.0, 0x6b7280, -1.25, 0.7, 0, root);   // 3-point hitch frame + ballast weight
  box(0.5, 0.06, 0.06, DK, -1.3, 0.55, 0.35, root); box(0.5, 0.06, 0.06, DK, -1.3, 0.55, -0.35, root);
  TR.pto = cyl(0.04, 0.25, 0x888888, root, 8); TR.pto.rotation.z = Math.PI / 2; TR.pto.position.set(-1.25, 0.6, 0);
  box(1.2, 0.08, 1.7, GRN, 0, 1.12, 0, root);                      // floor / platform
  box(0.5, 0.45, 0.5, DK, -0.25, 1.4, 0, root); box(0.12, 0.6, 0.5, DK, -0.48, 1.75, 0, root);   // seat
  // ROPS (4-post cab frame) + roof, glass suggested by thin panes
  for (const [x, z] of [[0.55, 0.75], [0.55, -0.75], [-0.75, 0.8], [-0.75, -0.8]]) box(0.08, 2.1, 0.08, DK, x, 2.15, z, root);
  box(1.5, 0.1, 1.75, YEL, -0.1, 3.22, 0, root); TR.rops = TR.root.children[TR.root.children.length - 1];
  const gm = new THREE.MeshLambertMaterial({ color: GLASS, transparent: true, opacity: 0.12 });
  for (const z of [0.8, -0.8]) { const p = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.5, 0.02), gm); p.position.set(-0.1, 2.05, z); root.add(p); }
  box(0.08, 0.08, 0.3, DK, 0.55, 2.6, 0.83, root);                 // mirror arm
  // dash, steering wheel, shuttle lever, joystick
  box(0.25, 0.35, 0.6, DK, 0.45, 1.55, 0, root);
  TR.wheel = new THREE.Group(); TR.wheel.position.set(0.25, 1.9, 0); TR.wheel.rotation.z = 0.5; root.add(TR.wheel);
  const sw = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 6, 20), mat(DK)); sw.rotation.y = Math.PI / 2; TR.wheel.add(sw);
  TR.shuttle = new THREE.Group(); TR.shuttle.position.set(0.3, 1.75, -0.32); root.add(TR.shuttle); box(0.02, 0.2, 0.02, DK, 0, 0.1, 0, TR.shuttle); box(0.05, 0.05, 0.05, 0xd92d2d, 0, 0.21, 0, TR.shuttle);
  TR.joy = new THREE.Group(); TR.joy.position.set(-0.05, 1.55, 0.45); root.add(TR.joy); box(0.02, 0.22, 0.02, DK, 0, 0.11, 0, TR.joy); box(0.06, 0.08, 0.05, YEL, 0, 0.24, 0, TR.joy);
  box(0.25, 0.25, 0.2, DK, -0.05, 1.42, 0.45, root);
  // wheels
  TR.wheels = [];
  for (const [x, z, r, w, front] of [[0, 0.95, 0.85, 0.45, 0], [0, -0.95, 0.85, 0.45, 0], [WB, 0.85, 0.52, 0.3, 1], [WB, -0.85, 0.52, 0.3, 1]]) {
    const piv = new THREE.Group(); piv.position.set(x, r, z); root.add(piv);
    const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 20), mat(0x141414)); t.rotation.x = Math.PI / 2; piv.add(t);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.55, r * 0.55, w + 0.02, 12), mat(YEL)); hub.rotation.x = Math.PI / 2; piv.add(hub);
    for (let k = 0; k < 6; k++) { const lug = box(0.08, w + 0.03, 0.18, 0x202020, Math.cos(k * 60 * DEG) * r * 0.97, 0, Math.sin(k * 60 * DEG) * r * 0.97, t); lug.rotation.y = -k * 60 * DEG; }
    TR.wheels.push({ piv, t, front, r });
  }
  box(0.6, 0.06, 0.6, GRN, 0, 1.75, 0.95, root); box(0.6, 0.06, 0.6, GRN, 0, 1.75, -0.95, root);   // rear fenders
  // loader towers (mounts) on each side
  for (const z of [0.62, -0.62]) box(0.25, 1.2, 0.12, GRN, TOWER[0], 1.6, z, root);
  // boom arms (two, joined by a cross tube) pivot at the tower
  TR.boom = new THREE.Group(); TR.boom.position.set(TOWER[0], TOWER[1], 0); root.add(TR.boom);
  for (const z of [0.62, -0.62]) box(BOOM, 0.16, 0.12, GRN, BOOM / 2, 0, z, TR.boom);
  box(0.12, 0.12, 1.36, GRN, BOOM * 0.55, 0, 0, TR.boom);
  // lift cylinders: from the tower foot to the boom (drawn as boxes re-aimed each frame)
  TR.cyl = [0.7, -0.7].map(z => box(1, 0.08, 0.08, 0xc0c4c8, 0, 0, z, root));
  // the bale grapple (quick-attach plate + frame + 4 tines + top clamp) hangs on the pin
  TR.att = new THREE.Group(); TR.boom.add(TR.att); TR.att.position.set(BOOM, 0, 0);
  box(0.12, 0.35, 1.4, DK, 0.05, 0.12, 0, TR.att);                // quick-attach plate
  TR.qa = TR.att.children[TR.att.children.length - 1];
  // back frame (bl2): LOW and OPEN like a farm bale grapple - about the bottom third of a bale, a grid of tubes and
  // flat bars you can see over and through (it was one tall solid plate that hid the bale from the cab)
  box(0.12, 0.12, 1.52, YEL, 0.12, 0.02, 0, TR.att);               // bottom beam (holds the tines)
  for (const z of [-0.72, 0.72]) box(0.09, CL_P[1] + 0.02, 0.09, YEL, 0.12, CL_P[1] / 2, z, TR.att);   // side posts
  box(0.08, 0.08, 1.52, YEL, 0.12, CL_P[1], 0, TR.att);            // top tube (the clamp hinges on it)
  for (const z of [-0.36, 0, 0.36]) box(0.05, CL_P[1] - 0.06, 0.04, YEL, 0.12, CL_P[1] / 2, z, TR.att);   // thin uprights (open gaps)
  for (const z of [-0.5, 0.5]) box(0.16, 0.16, 0.06, YEL, CL_P[0] + 0.05, CL_P[1], z, TR.att);   // hinge brackets (bl7: on the back of the frame)
  for (const z of [-0.55, -0.2, 0.2, 0.55]) { const t = box(TINE, 0.06, 0.06, 0x9ca3af, 0.12 + TINE / 2, -0.03, z, TR.att); t.userData.tine = 1; }
  TR.tineMid = new THREE.Object3D(); TR.tineMid.position.set(0.12 + TINE, 0, 0.55); TR.att.add(TR.tineMid);
  // top clamp: two arched arms hinged low on the frame, reaching up and over the bale, joined by cross tubes
  TR.clamp = new THREE.Group(); TR.clamp.position.set(CL_P[0], CL_P[1], 0); TR.att.add(TR.clamp);
  for (const z of [-0.5, 0.5]) for (let k = 0; k + 1 < CL_PTS.length; k++) bar(TR.clamp, CL_PTS[k], CL_PTS[k + 1], z, 0.08, YEL);
  box(0.08, 0.08, 1.08, YEL, CL_PTS[3][0], CL_PTS[3][1], 0, TR.clamp);   // front cross tube (touches the bale)
  box(0.07, 0.07, 1.08, YEL, CL_PTS[2][0], CL_PTS[2][1], 0, TR.clamp);
  box(0.07, 0.07, 1.08, YEL, CL_PTS[1][0], CL_PTS[1][1], 0, TR.clamp);
  TR.clampCyl = box(1, 0.07, 0.07, 0xc0c4c8, 0, 0, 0, TR.att);      // re-aimed every frame (updateTractor)
  TR.cab = new THREE.Object3D(); TR.cab.position.set(-0.1, 2.7, 0); root.add(TR.cab);
}
buildTractor();

// ---------- worker (farm hand) ----------
const WK = { on: false, x: 0, z: 0, path: [], k: 0, g: new THREE.Group(), wait: 0, hit: 0 };
{ const g = WK.g; scene.add(g); g.visible = false;
  box(0.4, 0.75, 0.25, 0x1e3a8a, 0, 0.4, 0, g); box(0.45, 0.65, 0.3, 0xf97316, 0, 1.1, 0, g); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), mat(0xe0b48f)); hd.position.y = 1.6; g.add(hd);
  box(0.36, 0.1, 0.36, 0x9b1c1c, 0, 1.75, 0, g); }

// ---------- lesson markers ----------
const LESSONG = new THREE.Group(); scene.add(LESSONG);
function paint(x0, z0, x1, z1, c = 0xffd400) { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.03, z1 - z0), mat(c)); m.position.set((x0 + x1) / 2, ground((x0 + x1) / 2, (z0 + z1) / 2) + 0.02, (z0 + z1) / 2); LESSONG.add(m); }
function markBox(cx, cz, w, d, c = 0x3dff5a) { const t = 0.15; paint(cx - w / 2, cz - d / 2, cx + w / 2, cz - d / 2 + t, c); paint(cx - w / 2, cz + d / 2 - t, cx + w / 2, cz + d / 2, c); paint(cx - w / 2, cz - d / 2, cx - w / 2 + t, cz + d / 2, c); paint(cx + w / 2 - t, cz - d / 2, cx + w / 2, cz + d / 2, c); }
const coneGeo = new THREE.ConeGeometry(0.2, 0.6, 12); coneGeo.translate(0, 0.3, 0);
const CONES = [];
function cone(x, z) { const m = new THREE.Mesh(coneGeo, mat(0xff6a13)); m.position.set(x, ground(x, z), z); LESSONG.add(m); CONES.push({ x, z, m, hit: false }); }
const ringG = new THREE.Group(); scene.add(ringG); ringG.visible = false;
const ringTorus = new THREE.Mesh(new THREE.TorusGeometry(1, 0.07, 6, 40), new THREE.MeshBasicMaterial({ color: 0x3dff5a })); ringTorus.rotation.x = Math.PI / 2; ringTorus.position.y = 0.06; ringG.add(ringTorus);
const ringPole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 4, 6), new THREE.MeshBasicMaterial({ color: 0x3dff5a })); ringPole.position.y = 2; ringG.add(ringPole);
const ringFlag = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.6, 8), new THREE.MeshBasicMaterial({ color: 0xffe14d })); ringFlag.rotation.x = Math.PI; ringG.add(ringFlag);
function showRing(r) {
  ringG.visible = !!r; if (!r) return;
  ringG.position.set(r[0], ground(r[0], r[1]), r[1]); ringTorus.scale.set(r[2], r[2], 1);
  ringTorus.material.color.setHex(r[3] ? 0x3dff5a : 0x3df0ff); ringPole.material.color.copy(ringTorus.material.color);
  ringFlag.position.y = 4.4 + Math.sin(now * 4) * 0.2;
}

// ---------- tractor state ----------
const T = { x: 0, z: 0, h: 0, v: 0, steer: 0, shut: 0, belt: false, park: true, boom: A_MIN, curl: 0, clamp: false, clampPos: 0, clampAng: CL_OPEN, clampStop: false, freeBale: null,
  pitch: 0, roll: 0, y: 0, tipped: false, tipT: 0, tipSide: 1, risk: 0, aLat: 0, look: 0, horn: 0, bale: null, wobble: 0 };
let now = 0, paused = false, OVR = null;
const I = { thr: 0, brk: 0, st: 0, lift: 0, crl: 0 };   // combined inputs: thr 0..1, brk 0..1, st -1..1 (+ right), lift -1..1 (+ raise), crl -1..1 (+ curl back)

// loader geometry in tractor-local (x forward, y up), for the current boom / curl
function loaderPose(boom = T.boom, curl = T.curl) {
  const px = TOWER[0] + BOOM * Math.cos(boom), py = TOWER[1] + BOOM * Math.sin(boom);
  const c = curl * DEG, dx = Math.cos(c), dy = Math.sin(c);
  const tx = px + 0.12 * dx + TINE * dx, ty = py + 0.12 * dy + TINE * dy;
  // where a held bale's centre sits: on the tines, against the frame
  const bx = px + (0.2 + BR) * dx - BR * dy, by = py + (0.2 + BR) * dy + (BR + 0.03) * dx;
  return { px, py, tx, ty, bx, by, low: Math.min(py - 0.06, ty - 0.06) };
}
function toWorld(lx, lz) { const c = Math.cos(T.h), s = Math.sin(T.h); return [T.x + lx * c - lz * s, T.z + lx * s + lz * c]; }
function toLocal(x, z) { const dx = x - T.x, dz = z - T.z, c = Math.cos(T.h), s = Math.sin(T.h); return [dx * c + dz * s, -dx * s + dz * c]; }
const tineH = () => Math.max(0, loaderPose().low + T.y);                   // height of the lowest tine above the ground (shown on the dash)
const baleBottom = () => T.bale ? T.bale.y - BR - ground(T.bale.x, T.bale.z) : 0;
const loaded = () => !!T.bale;
const stopped = () => Math.abs(T.v) < 0.12;

// ---------- mistakes / score (same as the other Driving sims) ----------
const MISTAKES = [], lastM = {};
function mistake(title, why, gap = 4) {
  if (L.done || !L.on || L.def.free) return false;
  if (now - (lastM[title] ?? -1e9) < gap) return false;
  lastM[title] = now;
  MISTAKES.push({ t: now - L.t0, title, why });
  showScore();
  if (!testMode()) { $('minus').hidden = false; minusT = 1.1; tip(title, why); beep(880, 0, 0.12, 0.03); }
  hap('mistake');
  return true;
}
function showScore() { const n = MISTAKES.length; $('ptsChip').textContent = 'Points: ' + (n ? '−' + n : '0'); $('ptsChip').classList.toggle('neg', n > 0); $('mistBtn').textContent = 'MISTAKES (' + n + ')'; document.body.classList.toggle('testMode', testMode()); }
let minusT = 0, tipT = 0, msgT = 0;
function tip(title, why) { const b = $('tipBox'); b.innerHTML = '<b></b><span></span>'; b.firstChild.textContent = title; b.lastChild.textContent = why; b.hidden = false; tipT = 6; }
function msg(t, s = 2.2) { const m = $('msg'); m.textContent = t; m.hidden = false; msgT = s; }
const mmss = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
function fillList(el) {
  el.innerHTML = '';
  if (!MISTAKES.length) { const li = document.createElement('li'); li.className = 'none'; li.textContent = 'No mistakes. Well done!'; el.appendChild(li); return; }
  MISTAKES.forEach((m, k) => { const li = document.createElement('li'); const a = document.createElement('span'); a.className = 'mt'; a.textContent = (k + 1) + '. ' + mmss(m.t); const b = document.createElement('b'); b.textContent = m.title; const w = document.createElement('span'); w.className = 'mw'; w.textContent = m.why; li.append(a, b, w); el.appendChild(li); });
}

// ---------- bale handling ----------
// bl2 (no more "magic" jump): drive the tines INTO the bale (low, level, lined up, square to it). The bale does not
// move. It only comes with you when the tines are well in (0.6 m or more) AND you close the clamp on it or lift / curl
// the loader. It stays exactly where it was on the tines (its spot on the tines is remembered: T.hc, T.hz, T.ha).
// To let go: open the clamp and back away (or dump it forward).
// bl11 (Rory, Dec 4 2026: "bales should be able to be picked up both ways. And you should be able to pick it up with the tines in
// the middle of the bale or near the bottom of the bale."): the ROUND side or the FLAT END (1.2 m long on 1.25 m tines, 1.5 m across
// in a 1.52 m wide grapple), tines low (under the bottom) or through the middle (about 0.75 m up), and the bale keeps that pose.
const SPEAR_IN = 0.6;            // how far the tine tips must be into the bale before it can be lifted
const TINE_HIGH = 0.15;          // bl11: the tines can be as high as the MIDDLE of the bale (its centre + 0.15 m), no higher
const CENTRE_OK = 0.55;          // bl11: how far off the middle of the grapple a bale can be and still be lifted
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const squareOff = (rel) => { const q = Math.PI / 2; return Math.abs(rel - Math.round(rel / q) * q); };   // 0 = square to its round side or its flat end
const endOn = (rel) => Math.abs(Math.sin(rel)) > Math.SQRT1_2;                                         // the FLAT END faces the tines
// bl11: the bale seen from the side of the tractor: a circle from the round side, a rectangle (1.2 m long, 1.5 m tall, slightly
// rounded corners) from the flat end, in between at an angle. Centre (0, 0). sdProf = signed distance from its outline.
function baleProf(rel) { const s = Math.abs(Math.sin(rel)), half = (1 - s) * BR + s * BL / 2, rc = BR * (1 - s) + 0.05 * s; return { ex: Math.max(0, half - rc), ey: BR - rc, rc, half }; }
function sdProf(px, py, Q) { const qx = Math.abs(px) - Q.ex, qy = Math.abs(py) - Q.ey; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - Q.rc; }
function gradProf(px, py, Q) {   // the outward direction at a point
  const qx = Math.abs(px) - Q.ex, qy = Math.abs(py) - Q.ey;
  if (qx > 0 || qy > 0) { const gx = Math.sign(px) * Math.max(qx, 0), gy = Math.sign(py) * Math.max(qy, 0), l = Math.hypot(gx, gy) || 1; return [gx / l, gy / l]; }
  return qx > qy ? [Math.sign(px) || 1, 0] : [0, Math.sign(py) || 1];
}
// a segment (ends given relative to the bale centre) against the outline: [signed distance, closest point x, y]
function segProf(ax, ay, bx, by, Q) {
  const ex = bx - ax, ey = by - ay, l2 = ex * ex + ey * ey; let t;
  if (Q.ex < 1e-6 && Q.ey < 1e-6) t = l2 ? clamp(-(ax * ex + ay * ey) / l2, 0, 1) : 0;
  else { let lo = 0, hi = 1; for (let k = 0; k < 18; k++) { const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3; if (sdProf(ax + ex * m1, ay + ey * m1, Q) < sdProf(ax + ex * m2, ay + ey * m2, Q)) hi = m2; else lo = m1; } t = (lo + hi) / 2; }
  const px = ax + ex * t, py = ay + ey * t; return [sdProf(px, py, Q), px, py];
}
// where a bale is in the attachment's own frame (u along the tines, v up), its side offset, angle, and tine depth
function tineInfo(b, P = loaderPose()) {
  const c = T.curl * DEG, dx = Math.cos(c), dy = Math.sin(c), [lx, lz] = toLocal(b.x, b.z);
  const rx = lx - P.px, ry = b.y - T.y - P.py, u = rx * dx + ry * dy, v = -rx * dy + ry * dx;
  const rel = wrapA(b.a - T.h), Q = baleProf(rel), hv = v + 0.03, k = Math.abs(hv) - Q.ey;
  const ins = k < Q.rc ? (0.12 + TINE) - (u - Q.ex - Math.sqrt(Q.rc * Q.rc - Math.max(0, k) ** 2)) : -9;
  return { u, v, lx, lz, rel, ins, gap: u - Q.half - 0.18, half: Q.half, end: endOn(rel) };   // gap = from the grapple frame to the back of the bale
}
// the bale the tines are in right now (if any) -> T.spearB, T.spearIns, T.spearLz
function spearScan() {
  T.spearB = null; T.spearIns = 0; T.spearLz = 0; if (T.bale) return;
  const P = loaderPose();
  for (const b of BALES) {
    if (b.st === 'held' || b === T.freeBale) continue;   // bl11: not one that is rolling off / just let go of
    const ti = tineInfo(b, P);
    if (ti.ins > 0.03 && spearOK(b, ti.lz, P, ti.rel) && ti.ins > T.spearIns) { T.spearB = b; T.spearIns = ti.ins; T.spearLz = ti.lz; }
  }
}
function pick(b) {
  const ti = tineInfo(b);
  T.bale = b; b.st = 'held'; b.where = 'held'; b.vx = b.vy = b.vz = 0; b.tip = null; T.hc = [ti.u, ti.v]; T.hz = ti.lz; T.ha = ti.rel; T.rollIn = null;
  if (T.freeBale === b) T.freeBale = null; T.spearB = null;
  tickSound(); hap('tap');
}
// bl11 (Rory: "If you have a grapple closed on a bale, but your tines are not far enough in, then it would actually roll backwards,
// I believe."): clamp closed + tines only partly in + lift / curl -> the bale rolls BACK down the tines against the frame
function rollBack(b, ins) {
  pick(b); T.rollIn = 0.18 + baleProf(T.ha).half;   // its centre ends up here: the bale against the frame
  msg('The clamp was closed but the tines were only ' + Math.max(0, ins).toFixed(1) + ' m in, so lifting ' + (endOn(T.ha) ? 'slid' : 'rolled') + ' the bale BACK down the tines against the frame. Next time drive in until the bale touches the frame, THEN clamp and lift.', 4.5);
  thudSound();
}
function rollInTick(dt) {
  if (!T.bale || T.rollIn == null) return;
  const u = T.hc[0], du = Math.min(u - T.rollIn, 1.1 * dt);
  if (du <= 1e-4) { T.rollIn = null; return; }
  T.hc = [u - du, T.hc[1]];
  if (!endOn(T.ha)) T.bale.spin += du / BR * Math.sign(Math.cos(T.ha));   // rolls toward the frame
  positionHeld();
  // the clamp gives a little as the bale moves under it (it closes on it again by itself)
  for (let k = 0; k < 24 && attPen(T.clampAng, true) > PEN_OK && T.clampAng < CL_OPEN; k++) T.clampAng = Math.min(CL_OPEN, T.clampAng + 0.03);
}
// bl11 (Rory: "if your grapple is not engaged and you try to lift it up with just your tines, then it's going to roll forward"):
// clamp open + tines only partly in + lift / curl -> the bale rolls FORWARD off the tine tips and drops (or tips off the side
// when it is off-centre on the outer tines)
function rollOff(b, why, ins) {
  const c = Math.cos(T.h), s = Math.sin(T.h), ti = tineInfo(b);
  b.st = 'free'; b.where = 'free'; b.sleepT = 0; b.tip = null; T.freeBale = b;
  if (why === 'side') { const sg = Math.sign(ti.lz) || 1, k = ti.end ? 1.3 : 2.2; b.vx = -s * sg * k + c * 0.2; b.vz = c * sg * k + s * 0.2; }
  else { const k = ti.end ? 1.2 : 1.8; b.vx = c * k; b.vz = s * k; }
  b.vy = 0.8; b.y += 0.03;
  msg(why === 'side' ? 'The bale was OFF-CENTRE (only on the outer tines), so lifting tipped it off the side. Next time drive a little forward first: the frame pushes the bale to the middle of the grapple.'
    : 'The bale ' + (ti.end ? 'slid' : 'rolled') + ' FORWARD off the tine tips! The tines were only ' + Math.max(0, ins).toFixed(1) + ' m in and the clamp was OPEN. Drive in until the bale touches the frame, CLOSE the clamp, THEN lift.', 4.5);
  thudSound();
}
let nudgeT = -9;
// bl7: every "blocked" message says exactly which way to move (keys for laptops, the stick for phones / controllers)
const CURL_BACK = 'Curl BACK a little (J, or the joystick ◀ CURL)', CURL_DOWN = 'Tip the tines DOWN a little (L, or the joystick ▶ DUMP)';
function tineWhy(b) {
  if (Math.abs(T.curl) > 22) angNagT = now;   // bl7: the GRAPPLE ANGLE gauge pulses with this message
  const P = loaderPose(), ti = tineInfo(b, P), g = ground(b.x, b.z), ph = P.py + T.y - g, by = b.y - g;
  return Math.abs(ti.lz) > CENTRE_OK && !(ph - 0.03 < by - BR + 0.3 && loose(b)) ? 'Not lined up: BACK UP (shuttle R), then steer ' + (ti.lz > 0 ? 'RIGHT ▶' : 'LEFT ◀') + ' to the MIDDLE of the bale'
    : squareOff(ti.rel) > 20 * DEG ? 'Not square: BACK UP (shuttle R) and drive STRAIGHT at the bale (at its round side or its flat end)'
    : T.curl > 22 ? 'Tines tilted UP ' + Math.round(T.curl) + '°: ' + CURL_DOWN + ' until the angle is near 0°'
    : T.curl < -22 ? 'Tines tilted DOWN ' + Math.round(-T.curl) + '°: ' + CURL_BACK + ' until the angle is near 0°'
    : ph > by + TINE_HIGH ? 'Tines too high (above the MIDDLE of the bale): LOWER them (K, or the joystick ▲ LOWER) to the middle of the bale or right down to the ground' : 'The tines are against the bale: BACK UP a little (shuttle R)';
}
// how far the grapple is from a good spearing pose for this bale (0 = level enough and low enough)
function spearBad(b, boom = T.boom, curl = T.curl) {
  const P = loaderPose(boom, curl), g = ground(b.x, b.z), ph = P.py + T.y - g, by = b.y - g;
  return Math.max(0, Math.abs(curl) - 22) / 10 + Math.max(0, ph - (by + TINE_HIGH));
}
function supportBelow(b) { let h = ground(b.x, b.z); if (inRect(DECK, b.x, b.z) && b.y - BR > WAGON.y - 0.35) h = Math.max(h, WAGON.y); return h; }
function release(reason) {
  const b = T.bale; if (!b) return;
  T.bale = null; T.rollIn = null; T.freeBale = b;   // the tines may still be under / in it: let them slide out
  b.a = T.h + (T.ha || 0); b.vx = b.vy = b.vz = 0; b.tip = null; b.sleepT = 0;
  const base = supportBelow(b);
  // set right on top of another bale: it stays there (real bales squash a little and sit in the dip)
  for (const o of BALES) if (o !== b && o.st === 'ground' && Math.hypot(o.x - b.x, o.z - b.z) < 0.9 && b.y - BR > o.y + BR - 0.35 && o.y + BR > base) {
    const fall = b.y - BR - (o.y + BR);
    b.x = o.x * 0.6 + b.x * 0.4; b.z = o.z * 0.6 + b.z * 0.4; b.y = o.y + 2 * BR; b.st = 'ground'; b.where = 'stack';
    if (fall > 0.6 && reason !== 'fell') mistake('DROPPED THE BALE', 'Set bales down gently: lower the loader until the bale is on the ground (or the stack / wagon), THEN open the clamp and back away. A dropped bale can roll.');
    placeBale(b); thudSound(); if (reason === 'fell') msg('The bale fell off the tines!', 2.5); return;
  }
  // bl11: anywhere else it is a real (simple) rigid body: it falls, lands on the ground, the wagon deck or the feeder rim, tips and rolls
  const fall = b.y - BR - base, c = Math.cos(T.h), s = Math.sin(T.h), push = reason === 'dump' ? 0.7 : 0;
  b.st = 'free'; b.where = 'free'; b.vx = c * (T.v + push); b.vz = s * (T.v + push);
  const nearFeeder = Math.hypot(b.x - FEEDER.x, b.z - FEEDER.z) < FEEDER.r + 0.6;
  if (fall > 0.6 && !nearFeeder && reason !== 'fell') mistake('DROPPED THE BALE', 'Set bales down gently: lower the loader until the bale is on the ground (or the stack / wagon), THEN open the clamp and back away. A dropped bale can roll.');
  placeBale(b);
  if (reason === 'fell') msg('The bale fell off the tines!', 2.5);
}
function baleBottom0(b) { return b.y - BR - ground(b.x, b.z); }
// the bale on the tines, drawn tilted with the tractor and the grapple (a flat-end bale tips up when you curl back)
const qA = new THREE.Quaternion(), YAX = new THREE.Vector3(0, 1, 0), ZAX = new THREE.Vector3(0, 0, 1);
function showHeld(b) {
  b.m.position.set(b.x, b.y, b.z);
  b.m.quaternion.setFromAxisAngle(YAX, -T.h); qA.setFromAxisAngle(ZAX, T.pitch + T.curl * DEG); b.m.quaternion.multiply(qA);
  qA.setFromAxisAngle(YAX, -(T.ha || 0)); b.m.quaternion.multiply(qA); qA.setFromAxisAngle(ZAX, b.spin || 0); b.m.quaternion.multiply(qA);
}
function bales(dt) {
  if (T.bale) {
    const b = T.bale; rollInTick(dt); positionHeld(); showHeld(b);
    // let go: clamp open and backing away, or dumped far forward
    const bb = baleBottom();
    if (!T.clamp && (T.v < -0.15 || T.curl < -28)) { if (bb < 0.35 || (overSupport(b) && bb < supportGap(b) + 0.4) || T.curl < -28 || Math.hypot(b.x - FEEDER.x, b.z - FEEDER.z) < FEEDER.r + BR || inRect({ x0: DECK.x0 - 0.9, x1: DECK.x1 + 0.9, z0: DECK.z0 - 0.9, z1: DECK.z1 + 0.9 }, b.x, b.z)) release(T.curl < -28 ? 'dump' : 'let go'); }
    // not clamped, lifted high: it can slide off when tilted forward or jolted
    else if (!T.clamp && bb > 1.2 && (T.curl < 4 || Math.abs(T.aLat) > 2.5)) { T.wobble += dt; if (T.wobble > 0.6) { T.wobble = 0; release('fell'); } }
    else T.wobble = 0;
  }
  for (const b of BALES) if (b.st === 'free') baleSim(b, dt);
}
function overSupport(b) {
  if (inRect({ x0: WAGON.x0 - 0.3, x1: WAGON.x1 + 0.3, z0: WAGON.z0 - 0.4, z1: WAGON.z1 + 0.4 }, b.x, b.z)) return true;
  return BALES.some(o => o !== b && o.st === 'ground' && Math.hypot(o.x - b.x, o.z - b.z) < 0.9);
}
function supportGap(b) {
  if (inRect({ x0: WAGON.x0 - 0.3, x1: WAGON.x1 + 0.3, z0: WAGON.z0 - 0.4, z1: WAGON.z1 + 0.4 }, b.x, b.z)) return WAGON.y;
  let g = 0; for (const o of BALES) if (o !== b && o.st === 'ground' && Math.hypot(o.x - b.x, o.z - b.z) < 0.9) g = Math.max(g, o.y + BR - ground(b.x, b.z)); return g;
}

// ==========================================================
//  bl11: BALE PHYSICS - a simple rigid body for each loose bale
// ==========================================================
// Rory (Dec 4 2026): "I dropped a bale into the bale feeder, and I guess it doesn't have any physics or solidness attached to it,
// so the bale just fell through one of the walls of the bale feeder. Is it possible to have any type of interaction with that?"
// A bale is a cylinder lying on its round side (axis level). It has gravity, it lands on the ground, the wagon deck, other bales
// and the feeder ring (the ring's bars and rails act as one solid wall up to its top rail), it rolls about its own axis when it
// moves across it (little resistance) and slides with a lot of friction when it moves along it, it tips off a rim it is only
// partly on (whichever side its weight is), and it settles. Bales on the stack (with one on top) or on the wagon stay put.
const loose = (b) => b.st !== 'held' && !anchored(b);
function anchored(b) {
  if (b.st !== 'ground') return false;
  if (b.where === 'stack' || b.where === 'wagon') return true;
  return BALES.some(o => o !== b && o.st === 'ground' && o.where === 'stack' && Math.abs(o.x - b.x) < 1 && Math.abs(o.z - b.z) < 1 && o.y > b.y + 0.5);
}
// a point (with a radius) against a bale: how deep it is in, the way to push the BALE out (n), and where along the axis (za)
function ptIn(b, px, py, pz, pr = 0) {
  const ca = Math.cos(b.a), sa = Math.sin(b.a), dx = px - b.x, dz = pz - b.z;
  const xr = dx * ca + dz * sa, za = -dx * sa + dz * ca, yy = py - b.y;
  if (Math.abs(za) >= BL / 2 + pr) return null;
  const r = Math.hypot(xr, yy); if (r >= BR + pr) return null;
  const dr = BR + pr - r, da = BL / 2 + pr - Math.abs(za);
  if (dr <= da) { const nx = r > 1e-6 ? -xr / r : 0, ny = r > 1e-6 ? -yy / r : 1; return { d: dr, n: [nx * ca, ny, nx * sa], za }; }
  const sg = Math.sign(za) || 1; return { d: da, n: [sg * sa, 0, -sg * ca], za };
}
// a standing post (feeder bars, the wagon's edge, the tractor body) against a bale: its point nearest the bale's axis
function postHit(b, px, pz, y0, y1, pr) { return ptIn(b, px, clamp(b.y, y0, y1), pz, pr); }
// bale against bale (o can be any {x, y, z, a}): points round each one tested inside the other; the deepest, pushing b
const BSAMP = (() => { const o = []; for (const za of [-0.58, -0.29, 0, 0.29, 0.58]) for (let k = 0; k < 12; k++) { const t = k * Math.PI / 6; o.push([za, Math.cos(t) * BR, Math.sin(t) * BR]); }
  for (const za of [-0.6, 0.6]) { o.push([za, 0, 0]); for (let k = 0; k < 6; k++) { const t = k * Math.PI / 3; o.push([za, Math.cos(t) * 0.45, Math.sin(t) * 0.45]); } } return o; })();
function baleHit(b, o) {
  let best = null;
  const one = (q, r, flip) => { const ca = Math.cos(q.a), sa = Math.sin(q.a);
    for (const [za, xr, yy] of BSAMP) { const px = q.x - sa * za + ca * xr, pz = q.z + ca * za + sa * xr, py = q.y + yy;
      const h = ptIn(r, px, py, pz); if (!h || (best && h.d <= best.d)) continue;
      if (flip) { h.n = [-h.n[0], -h.n[1], -h.n[2]]; h.za = -(px - b.x) * Math.sin(b.a) + (pz - b.z) * Math.cos(b.a); }
      best = h; } };
  one(o, b, false); one(b, o, true); return best;
}
// everything in the world a bale can touch (not the tractor: see kinHit)
function worldContacts(b) {
  const out = [], g = ground(b.x, b.z);
  if (g + BR - b.y > -0.003) out.push({ d: g + BR - b.y, n: [0, 1, 0], kind: 'floor', za: 0 });
  if (inRect(DECK, b.x, b.z) && b.y > WAGON.y + 0.25) { const d = WAGON.y + BR - b.y; if (d > -0.003) out.push({ d, n: [0, 1, 0], kind: 'floor', za: 0 }); }
  for (const p of POSTS) { if (Math.abs(p[0] - b.x) > 1.1 || Math.abs(p[1] - b.z) > 1.1) continue; const h = postHit(b, p[0], p[1], p[2], p[3], p[4]); if (h) { h.kind = 'post'; out.push(h); } }
  for (const o of BALES) { if (o === b || o.st === 'held' || Math.abs(o.x - b.x) > 2.1 || Math.abs(o.z - b.z) > 2.1 || Math.abs(o.y - b.y) > 1.6) continue;
    const h = baleHit(b, o); if (h) { h.kind = 'bale'; h.o = o; out.push(h); } }
  return out;
}
const toward0 = (v, d) => Math.abs(v) <= d ? 0 : v - Math.sign(v) * d;
function wake(b) { if (b.st === 'ground') { b.st = 'free'; b.where = 'free'; b.sleepT = 0; } }
// balanced on a rim (the feeder rail, the wagon edge) with nothing under its middle: which way it goes (where its weight is)
function rimDir(b) {
  const fx = b.x - FEEDER.x, fz = b.z - FEEDER.z, fd = Math.hypot(fx, fz);
  if (fd < FEEDER.r + 1.3) { const s = fd < FEEDER.r ? -1 : 1, l = fd || 1; return [s * fx / l, s * fz / l]; }   // inside the ring -> in, outside -> off
  const dx = b.x - clamp(b.x, DECK.x0, DECK.x1), dz = b.z - clamp(b.z, DECK.z0, DECK.z1), l = Math.hypot(dx, dz);
  return l > 1e-6 ? [dx / l, dz / l] : [0, 0];
}
function baleSim(b, dt) {
  const ca = Math.cos(b.a), sa = Math.sin(b.a);
  b.vy -= 9.8 * dt;
  if (b.tip) { b.vx += b.tip[0] * dt; b.vz += b.tip[1] * dt; }
  b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
  let sup = false, floor = false, posts = false; const zs = [];
  for (let it = 0; it < 4; it++) {
    let moved = false;
    for (const c of worldContacts(b)) {
      if (c.n[1] > 0.45 && c.d > -0.003) { sup = true; if (c.kind === 'floor' || (c.kind === 'bale' && c.n[1] > 0.9)) floor = true; else { zs.push(c.za); if (c.kind === 'post') posts = true; } }
      if (c.d <= 0) continue; moved = true;
      const vn = b.vx * c.n[0] + b.vy * c.n[1] + b.vz * c.n[2];
      let k = 1;
      if (c.kind === 'bale' && loose(c.o) && Math.abs(c.n[1]) < 0.7) {   // a loose bale it runs into gets pushed along too
        const o = c.o; k = 0.5; wake(o); o.x -= c.n[0] * c.d * 0.5; o.z -= c.n[2] * c.d * 0.5;
        if (vn < 0) { o.vx -= c.n[0] * -vn * 0.5; o.vz -= c.n[2] * -vn * 0.5; } placeBale(o);
      }
      b.x += c.n[0] * c.d * k; b.y += c.n[1] * c.d * k; b.z += c.n[2] * c.d * k;
      if (vn < 0) { if (vn < -2.2 && c.n[1] > 0.5) thudSound(); const f = k < 1 ? 0.5 : 1; b.vx -= c.n[0] * vn * f; b.vy -= c.n[1] * vn * f; b.vz -= c.n[2] * vn * f; }
    }
    if (!moved) break;
  }
  if (sup) {
    // rolling across its axis is easy, sliding along it (or pushing on the flat end) takes a lot of friction
    let va = -b.vx * sa + b.vz * ca, vr = b.vx * ca + b.vz * sa;
    const tipping = !floor && zs.length > 0 && (zs.every(z => z > 0.06) || zs.every(z => z < -0.06));
    if (!tipping) va = toward0(va, 5.4 * dt);
    vr = toward0(vr, 1.1 * dt);
    b.vx = vr * ca - va * sa; b.vz = vr * sa + va * ca;
    b.spin -= vr / BR * dt;
    // only one end is on something (the rim / an edge): it tips that way and slides off the end its weight is over
    b.tip = tipping ? [Math.sign(zs[0]) * sa * 4.5, -Math.sign(zs[0]) * ca * 4.5] : null;
    if (!floor && posts && !tipping) { const p = rimDir(b); b.vx += p[0] * 2.5 * dt; b.vz += p[1] * 2.5 * dt; }
  } else b.tip = null;
  const sp = Math.hypot(b.vx, b.vy, b.vz);
  if (sup && floor && !b.tip && sp < 0.06) { b.sleepT += dt; if (b.sleepT > 0.25) settle(b); } else b.sleepT = 0;
  placeBale(b);
}
function settle(b) {
  b.st = 'ground'; b.vx = b.vy = b.vz = 0; b.tip = null; b.sleepT = 0;
  const g = ground(b.x, b.z);
  b.where = inRect(DECK, b.x, b.z) && b.y > WAGON.y + BR - 0.1 ? 'wagon' : b.y > g + BR + 0.3 ? 'stack' : Math.hypot(b.x - FEEDER.x, b.z - FEEDER.z) < FEEDER.r ? 'feeder' : 'ground';
  placeBale(b);
}
// ---------- bl11: the tractor PUSHES loose bales ----------
// Rory: "The tractor should be powerful enough to push that bale around, so if you're not quite centred, you just drive a little
// bit forward and it self-centres the bale." The grapple, the tractor body and a bale on the tines push loose bales out of the way.
// Pushed on the round side a bale rolls; pushed on the flat end it slides (more work: the tractor slows more). With the tines in
// under it, the frame pushes it toward the middle of the grapple and squares it up. Stacked bales and bales on the wagon don't move.
const heldPose = () => ({ x: T.bale.x, y: T.bale.y, z: T.bale.z, a: T.h + (T.ha || 0) });
function kinHit(b, P, G) {
  let best = grappleHit(b, P, G.filter(g => g.nm !== 'clamp'), false, null);   // (the top clamp has its own contact stop)
  for (const [cx, cz, r] of bodyCircles()) { const h = postHit(b, cx, cz, T.y + 0.2, T.y + 1.8, r); if (h && (!best || h.d > best.pen)) best = { pen: h.d, n: h.n, why: 'body' }; }
  if (T.bale && T.bale.y - BR < b.y) { const h = baleHit(b, heldPose()); if (h && (!best || h.d > best.pen)) best = { pen: h.d, n: h.n, why: 'held' }; }   // (setting one ON a bale is the stack's job)
  return best;
}
function worldPen(b) { let m = 0; for (const c of worldContacts(b)) if (!(c.kind === 'bale' && loose(c.o) && Math.abs(c.n[1]) < 0.7)) m = Math.max(m, c.d); return m; }
function worldFix(b) {
  for (let it = 0; it < 3; it++) { let any = false;
    for (const c of worldContacts(b)) { if (c.d <= 0.001) continue; any = true;
      if (c.kind === 'bale' && loose(c.o) && Math.abs(c.n[1]) < 0.7) { const o = c.o; wake(o); o.x -= c.n[0] * c.d; o.z -= c.n[2] * c.d; placeBale(o); continue; }   // it shoves the next loose bale along
      b.x += c.n[0] * c.d; b.y += c.n[1] * c.d; b.z += c.n[2] * c.d; }
    if (!any) break; }
}
// push one bale out of the tractor: 1 = moved, 0 = not touching, -1 = jammed (it can't go anywhere: the tractor must stop)
function shoveBale(b, P, G, dt) {
  const x0 = b.x, y0 = b.y, z0 = b.z; let hit = null;
  for (let it = 0; it < 8; it++) {
    const k = kinHit(b, P, G);
    if (!k || k.pen <= PEN_OK * 0.5) break;
    if (!hit || k.why === 'frame') hit = k;
    const d = k.pen + 0.002; b.x += k.n[0] * d; b.y += k.n[1] * d; b.z += k.n[2] * d;
    worldFix(b);
  }
  if (!hit) return 0;
  const k = kinHit(b, P, G);
  if ((k && k.pen > PEN_OK) || worldPen(b) > 0.03) { b.x = x0; b.y = y0; b.z = z0; placeBale(b); return -1; }
  wake(b);
  const vx = (b.x - x0) / dt, vz = (b.z - z0) / dt, sp = Math.hypot(vx, vz), f = sp > 4 ? 4 / sp : 1;
  if (Math.hypot(b.vx, b.vz) < sp * f) { b.vx = vx * f; b.vz = vz * f; }
  b.vy = clamp((b.y - y0) / dt, -1, 0.6);
  shoveBale.n = hit.n; shoveBale.why = hit.why; placeBale(b); return 1;
}
function centreBale(b, P, dt) {
  const ti = tineInfo(b, P); if (ti.ins < 0.15 || !spearOK(b, ti.lz, P, ti.rel)) return;
  const ds = T.v * dt, nl = ti.lz - Math.sign(ti.lz) * Math.min(Math.abs(ti.lz), 0.9 * ds), [wx, wz] = toWorld(ti.lx, nl), q = Math.PI / 2;
  b.x = wx; b.z = wz; b.a += clamp(Math.round(ti.rel / q) * q - ti.rel, -0.7 * ds, 0.7 * ds);
  if ((Math.abs(ti.lz) > 0.08 || squareOff(ti.rel) > 3 * DEG) && now - (centreBale.t ?? -9) > 3) { centreBale.t = now; msg('The frame is pushing the bale to the MIDDLE of the grapple', 1.8); }
  placeBale(b);
}
function shoveAll(dt) {
  const P = loaderPose(), G = gSegs(T.clampAng, P); let pushed = 0, slide = false, first = false;
  for (const b of BALES) {
    if (!loose(b) || Math.hypot(b.x - T.x, b.z - T.z) > 9) continue;
    const rest = b.st === 'ground', r = shoveBale(b, P, G, dt);
    if (r <= 0) continue;
    pushed++; if (rest) first = true;
    const n = shoveBale.n; if (Math.abs(-n[0] * Math.sin(b.a) + n[2] * Math.cos(b.a)) > 0.6) slide = true;
    // with the tines in under it the bale sits on them: it is dragged along (it can't roll away) and stops when you stop
    const ti = tineInfo(b, P); if (ti.ins > 0.1 && spearOK(b, ti.lz, P, ti.rel)) { b.vx = b.vz = 0; slide = true; }
    if (shoveBale.why === 'frame' && T.v > 0.02) centreBale(b, P, dt);
  }
  if (pushed) {
    if (first && Math.abs(T.v) > 1.5) T.v *= 0.9;   // a 500 kg bale takes a bump to get going
    const dec = slide ? 0.3 : 0.1, cap = slide ? 1.3 : 2.4;   // the tractor has plenty of push: it just can't go fast with a bale in front
    T.v -= Math.sign(T.v) * Math.min(Math.abs(T.v), dec * dt);
    if (Math.abs(T.v) > cap) T.v = Math.sign(T.v) * Math.max(cap, Math.abs(T.v) - 5 * dt);
    if (T.spearB && T.spearIns >= SPEAR_IN && T.v > 0.05 && now - attMsgT > 2.5) { attMsgT = now; msg('The bale is all the way onto the tines: you are PUSHING it now. STOP and close the CLAMP (C / CLAMP button)', 2.4); }
  }
  return pushed;
}
// ---------- bl11: the feeder ring is solid for the tractor and the grapple too; stacked / wagon bales are solid for the body ----------
function feederPen() {
  if (Math.hypot(T.x - FEEDER.x, T.z - FEEDER.z) > 10) return -1;
  const P = loaderPose(), c = T.curl * DEG, dx = Math.cos(c), dy = Math.sin(c); let pen = -1;
  const pt = (u, v, z) => { const lx = P.px + u * dx - v * dy, y = T.y + P.py + u * dy + v * dx, [wx, wz] = toWorld(lx, z);
    const p = Math.min(0.12 - Math.abs(Math.hypot(wx - FEEDER.x, wz - FEEDER.z) - FEEDER.r), FEEDER.h + 0.06 - y); if (p > pen) pen = p; };
  for (const z of [-0.55, -0.2, 0.2, 0.55]) for (let k = 0; k <= 9; k++) pt(0.12 + TINE * k / 9, -0.03, z);
  for (let k = 0; k <= 10; k++) { const z = -0.76 + 1.52 * k / 10; pt(0.12, 0, z); pt(0.12, CL_P[1], z); }
  for (const z of [-0.5, 0, 0.5]) for (const s of clampSegs(T.clampAng)) for (let k = 0; k <= 4; k++) pt(s[0] + (s[2] - s[0]) * k / 4, s[1] + (s[3] - s[1]) * k / 4, z);
  return pen;
}
function solidPen() {
  let f = feederPen(), s = 0; solidPen.b = null;
  for (const [cx, cz, r] of bodyCircles()) f = Math.max(f, FEEDER.r + 0.05 + r - Math.hypot(cx - FEEDER.x, cz - FEEDER.z));
  for (const b of BALES) { if (!anchored(b) || Math.hypot(b.x - T.x, b.z - T.z) > 6) continue; for (const [cx, cz, r] of bodyCircles()) { const h = postHit(b, cx, cz, T.y + 0.2, T.y + 1.8, r); if (h && h.d > s) { s = h.d; solidPen.b = b; } } }
  return [f, s];
}
// after a drive move: true (and the tractor stops) if it went further into the feeder or a stacked bale. Moving out is always fine.
function solidBlocked(ox, oz, oh) {
  const [f1, s1] = solidPen(); if (f1 <= 0 && s1 <= 0.01) return false;
  const sb = solidPen.b, xn = T.x, zn = T.z, hn = T.h; T.x = ox; T.z = oz; T.h = oh; const [f0, s0] = solidPen(); T.x = xn; T.z = zn; T.h = hn;
  // already against the feeder: driving so the grapple gets FARTHER from the ring's middle (backing away) is always fine
  const pinD = () => { const [x, z] = toWorld(loaderPose().px, 0); return Math.hypot(x - FEEDER.x, z - FEEDER.z); }, dNew = pinD(); T.x = ox; T.z = oz; T.h = oh; const dOld = pinD(); T.x = xn; T.z = zn; T.h = hn;
  const fb = f1 > 0 && f1 > f0 + 1e-6 && !(f0 > 0 && (dNew > dOld + 1e-5) !== (dOld < FEEDER.r)), bb = s1 > 0.01 && s1 > s0 + 1e-6;
  if (!fb && !bb) return false;
  const fast = Math.abs(T.v) > 1.0; T.v = 0;
  if (fast) { bumpSound(); hap('crash'); }
  if (fb) { if (fast) mistake('HIT THE BALE FEEDER', 'Creep up to the feeder ring slowly. Bump it and you bend the ring (and spook the cattle).'); if (now - attMsgT > 2.5) { attMsgT = now; msg('Against the FEEDER RING: BACK UP (shuttle R), or RAISE the grapple over the rail (1.15 m) first', 2.4); } }
  else { if (fast) mistake(sb && sb.where === 'wagon' ? 'HIT THE BALES ON THE WAGON' : 'HIT THE BALE STACK', 'Stacked bales and bales on the wagon don\'t move out of your way. Slow down and stop short of them: a knocked bale can roll onto you or someone else.'); if (now - attMsgT > 2.5) { attMsgT = now; msg('That bale is stacked: it won\'t move. BACK UP (shuttle R)', 2.4); } }
  return true;
}

// ---------- bl2: the grapple is solid against bales ----------
// Side view of the attachment (its own frame: u out along the tines, v up) as line segments with a tube radius.
// A bale is a circle (radius BR) in that view (bl11: a rectangle seen from its flat end); it overlaps a part when it also overlaps it sideways.
function segDist(px, py, ax, ay, bx, by) {
  const ex = bx - ax, ey = by - ay, l2 = ex * ex + ey * ey;
  const t = l2 ? clamp(((px - ax) * ex + (py - ay) * ey) / l2, 0, 1) : 0;
  return Math.hypot(px - ax - ex * t, py - ay - ey * t);
}
function clampSegs(th) {
  const c = Math.cos(th), s = Math.sin(th), [x0, y0] = CL_P;
  const q = CL_PTS.map(([x, y]) => [x0 + x * c - y * s, y0 + x * s + y * c]);
  const out = []; for (let k = 0; k + 1 < q.length; k++) out.push([q[k][0], q[k][1], q[k + 1][0], q[k + 1][1]]); return out;
}
const FRAME_SEGS = [[0.12, -0.02, 0.12, CL_P[1] + 0.04], [0.05, -0.05, 0.05, 0.3]];
const TINE_SEGS = [[0.12, -0.03, 0.12 + TINE, -0.03]];
// how far the clamp tubes cut into a circle at (u, v) in the attachment frame (> 0 = overlapping)
function clampCut(th, u, v) { let d = 1e9; for (const s of clampSegs(th)) d = Math.min(d, segDist(u, v, ...s)); return BR + CL_R - d; }
// the clamp angle where it just touches a bale at (u, v) on the tines
function clampTouch(u = HELD_C[0], v = HELD_C[1]) {
  let lo = CL_SHUT, hi = CL_OPEN;                     // hi = clear of the bale, lo = (maybe) in it
  if (clampCut(lo, u, v) <= 0) return lo;
  for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (clampCut(m, u, v) > 0) lo = m; else hi = m; }
  return hi;
}
// would the tines be spearing this bale the right way? (low or through the middle, level, lined up, square to its round side or its flat end)
function spearOK(b, lz, P, rel = wrapA(b.a - T.h)) {
  const g = ground(b.x, b.z), ph = P.py + T.y - g, by = b.y - g;
  if (squareOff(rel) > 20 * DEG || Math.abs(T.curl) > 22 || ph > by + TINE_HIGH) return false;
  if (Math.abs(lz) <= CENTRE_OK) return true;
  // bl11: LOW tines slide in under a loose bale even when it is well off-centre (then the frame pushes it to the middle)
  const hz = Math.abs(Math.cos(rel)) * BL / 2 + Math.abs(Math.sin(rel)) * BR;
  return ph - 0.03 < by - BR + 0.3 && Math.abs(lz) < hz + 0.45 && loose(b);
}
// the grapple's parts in the tractor's side view (x forward, y up from the tractor), for clamp angle th
function gSegs(th = T.clampAng, P = loaderPose()) {
  const c = T.curl * DEG, dx = Math.cos(c), dy = Math.sin(c), tf = (s) => [P.px + s[0] * dx - s[1] * dy, P.py + s[0] * dy + s[1] * dx, P.px + s[2] * dx - s[3] * dy, P.py + s[2] * dy + s[3] * dx];
  return [{ segs: clampSegs(th).map(tf), hw: 0.54, r: CL_R, nm: 'clamp' }, { segs: FRAME_SEGS.map(tf), hw: 0.78, r: 0.06, nm: 'frame' }, { segs: TINE_SEGS.map(tf), hw: 0.58, r: 0.03, nm: 'tines' }];
}
// one bale against the grapple: the deepest overlap, the part, and the way to push the bale out (n, world)
function grappleHit(b, P, G, onlyClamp, tinesOK) {
  const [lx, lz] = toLocal(b.x, b.z);
  if (lx < P.px - 2.5 || lx > P.px + 4.5) return null;
  const rel = wrapA(b.a - T.h), Q = baleProf(rel), hz = Math.abs(Math.cos(rel)) * BL / 2 + Math.abs(Math.sin(rel)) * BR, cy = b.y - T.y;
  const c = Math.cos(T.h), s = Math.sin(T.h); let best = null;
  for (const part of G) {
    if (onlyClamp && part.nm !== 'clamp') continue;
    if (part.nm === 'tines' && (b === T.freeBale || b === tinesOK || spearOK(b, lz, P, rel))) continue;
    const lat = hz + part.hw - Math.abs(lz); if (lat <= 0) continue;
    let sd = 1e9, qx = 0, qy = 0;
    for (const sg of part.segs) { const [d, px, py] = segProf(sg[0] - lx, sg[1] - cy, sg[2] - lx, sg[3] - cy, Q); if (d < sd) { sd = d; qx = px; qy = py; } }
    const side = part.r - sd; if (side <= 0) continue;
    let pen, n;
    if (lat < side) { const sg = Math.sign(lz) || 1; pen = lat; n = [-s * sg, 0, c * sg]; }       // just clipping its side: push it sideways
    else { const [gx, gy] = gradProf(qx, qy, Q); pen = side; n = [-gx * c, -gy, -gx * s]; }
    if (!best || pen > best.pen) best = { pen, n, why: part.nm };
  }
  return best;
}
// deepest overlap of the grapple (frame, tines, clamp at angle th) with any bale. attPen.why = the part that touched.
function attPen(th = T.clampAng, onlyClamp = false, tinesOK = null) {   // tinesOK = a bale whose tines are let in (bl7)
  const P = loaderPose(), G = gSegs(th, P);
  let pen = -1; attPen.why = ''; attPen.b = null; attPen.n = null;
  if (T.bale) { const Q = baleProf(T.ha || 0), [hu, hv] = T.hc; let d = 1e9; for (const s of clampSegs(th)) d = Math.min(d, segProf(s[0] - hu, s[1] - hv, s[2] - hu, s[3] - hv, Q)[0]); const p = CL_R - d; if (p > pen) { pen = p; attPen.why = 'clampHeld'; attPen.b = T.bale; } }
  for (const b of BALES) {
    if (b.st === 'held') continue;
    const h = grappleHit(b, P, G, onlyClamp, tinesOK);
    if (h && h.pen > pen) { pen = h.pen; attPen.why = h.why; attPen.b = b; attPen.n = h.n; }
  }
  return pen;
}
// tines that were left under / in a bale you just let go of: once they are clear, that bale is solid again
function freeBaleTick() {
  const b = T.freeBale; if (!b) return;
  if (b.st === 'held' || !BALES.includes(b)) { T.freeBale = null; return; }
  const P = loaderPose(), G = gSegs(T.clampAng, P), [lx, lz] = toLocal(b.x, b.z), rel = wrapA(b.a - T.h);
  const hz = Math.abs(Math.cos(rel)) * BL / 2 + Math.abs(Math.sin(rel)) * BR, sg = G[2].segs[0], cy = b.y - T.y;
  if (Math.abs(lz) >= hz + 0.58 || 0.03 - segProf(sg[0] - lx, sg[1] - cy, sg[2] - lx, sg[3] - cy, baleProf(rel))[0] < -0.02) T.freeBale = null;
}
const PEN_OK = 0.004;   // a few mm of overlap is allowed (rounding)
let attMsgT = -9;
function attBlockedMsg(why, dBoom = 0, dCurl = 0) {
  if (now - attMsgT < 2.5) return; attMsgT = now;
  const tb = attPen.b;
  msg(why === 'clamp' ? 'The top clamp is against the bale: OPEN the clamp (C / CLAMP button), or back up (shuttle R)'
    : why === 'tines' ? (tb ? tineWhy(tb) : 'The tines are against the bale: BACK UP a little (shuttle R)')
    : why === 'clampHeld' ? 'The clamp is tight on the bale'
    : why === 'deeper' ? 'Tines only ' + (Math.floor(Math.max(0, T.spearIns) * 100) / 100).toFixed(2) + ' m in (need ' + SPEAR_IN.toFixed(1) + ' m): drive SLOWLY forward until the bale touches the frame, THEN lift (or back out: shuttle R)'
    : why === 'offc' ? 'The bale is OFF-CENTRE on the tines: drive SLOWLY forward a little (the frame pushes it to the middle), then clamp'
    : why === 'feeder' ? 'The grapple is against the FEEDER RING: RAISE it over the rail (1.15 m), or back up (shuttle R)'
    : why === 'ground' ? (dCurl < 0 ? 'The tine tips are on the ground: ' + CURL_BACK + ' or RAISE (I, or the joystick ▼ RAISE) first' : dCurl > 0 ? 'The back of the grapple is on the ground: RAISE the loader a little (I, or the joystick ▼ RAISE)' : 'The tines are on the ground. RAISE (I, or the joystick ▼ RAISE) to lift them')
    : tb && !T.bale && tb.st !== 'held' && spearBad(tb) > 0 ? tineWhy(tb)
    : T.spearB && T.spearIns >= SPEAR_IN ? 'The bale is all the way onto the tines: STOP and close the CLAMP (C / CLAMP button)'
    : tb && anchored(tb) ? 'That bale is stacked: it won\'t move. BACK UP a little (shuttle R)' + (dBoom < 0 ? ' or RAISE (I, or the joystick ▼ RAISE)' : '')
    : 'The grapple frame is against the bale: BACK UP a little (shuttle R)' + (dBoom < 0 ? ' or RAISE (I, or the joystick ▼ RAISE)' : ''), 2.4);
}

// ---------- lessons ----------
const L = { n: 0, on: false, done: false, step: 0, t0: 0, steps: [], def: null, timer: 0, flags: {}, ri: 0, reset: null, hold: 0 };
const at = (x, z, r) => Math.hypot(T.x - x, T.z - z) < r;
const baleIn = (b, x, z, r) => b && b.st === 'ground' && Math.hypot(b.x - x, b.z - z) < r;
const ready = () => ({ t: 'Fasten your SEATBELT (B or the BELT button), take off the PARK BRAKE (Space) and put the SHUTTLE in FORWARD (R)', hint: 'The ROPS (the frame over your seat) only protects you in a rollover if the belt keeps you inside it.', check: () => T.belt && !T.park && T.shut === 1 });
const park = (where = '') => ({ t: 'Park: LOWER the loader to the ground (K), stop, and set the PARK BRAKE (Space)' + where, hint: 'Never leave a tractor with the loader up: it can drop, and someone could walk under it.', check: () => tineH() < 0.25 && stopped() && T.park });
const S_spear = (b, nm = 'the bale') => [
  // bl11: from any side (round side or flat end), tines low OR at the middle of the bale
  { t: 'Drive up to ' + nm + ': tines LOW (near the ground) or at the MIDDLE of the bale (about 0.75 m), and LEVEL (angle near 0°)', hint: 'GRAPPLE ANGLE picture (left side) green at 0°. Come at the ROUND side or the FLAT END of the bale, square to it and lined up with its middle, and drive straight at it, slowly. (Not higher than the middle: the tines would push it away.)', level: true, ring: () => { const [x, z] = baleApproach(b); return [x, z, 1.6]; }, check: () => tineH() < 0.9 && Math.abs(T.curl) < 8 && Math.hypot(T.x - baleApproach(b)[0], T.z - baleApproach(b)[1]) < 2.5 },
  { t: 'Drive SLOWLY forward so the tines slide into ' + nm + ' until it touches the frame', hint: 'Low tines go in UNDER the bottom of the bale; middle tines go straight into it. Creep in until the bale touches the frame, then stop. A little off-centre? Keep creeping: the frame pushes it to the middle. Watch the BALE distance readout, the spotter, or press V for the side view.', check: () => T.bale === b || (T.spearB === b && T.spearIns >= SPEAR_IN + 0.15 && Math.abs(T.spearLz) <= CENTRE_OK) },
  { t: 'CLAMP it: close the top clamp (C or the CLAMP button)', hint: 'The clamp comes down on the top-front of the bale and holds it on the tines, so it can\'t roll off and back down the loader arms onto you.', check: () => T.bale === b && T.clamp && T.clampPos > 0.95 },
  { t: 'Lift it a LITTLE (I) to about knee height (0.3 to 0.8 m) and CURL it back a bit (J)', hint: 'Low and curled back = stable. Tines 0.3 to 0.8 m, angle 5° or more.', check: () => T.bale === b && T.clamp && tineH() > 0.25 && tineH() < 0.9 && T.curl >= 5 },
];
const S_setDown = (where, check, hint) => [
  { t: 'Set it down ' + where + ': LOWER it until the bale sits there, then OPEN the clamp (C) and BACK away', hint: hint || 'Stop first. Let the bale rest, open the clamp, shuttle to reverse (R) and back out slowly.', check },
];
// bl11: where to start from: the nearest of the bale's four sides (two round sides, two flat ends) to the tractor
function baleApproach(b) {
  let best = null, bd = 1e9;
  for (let k = 0; k < 4; k++) { const h = b.a + k * Math.PI / 2, d = 4.5 - (k % 2 ? BR - BL / 2 : 0), p = [b.x - Math.cos(h) * d, b.z - Math.sin(h) * d], e = Math.hypot(p[0] - T.x, p[1] - T.z); if (e < bd) { bd = e; best = p; } }
  return best;
}
const LESSONS = [
  { title: 'Controls tour', start: [0, 0, 0],
    blurb: 'Sit in the tractor. Seatbelt, steering, the shuttle (forward / reverse), the loader joystick (raise, lower, curl, dump), the clamp, the names of the parts, the camera. Then a 3-question quiz.',
    steps: () => [
      { t: 'Fasten your SEATBELT (B, or the BELT button)', hint: 'Every time you get on. The dash shows BELT ON in green.', check: () => T.belt },
      { t: 'Turn the steering all the way LEFT, then all the way RIGHT (A / D)', hint: 'Watch the front wheels (press V for the chase camera if you like).', check: () => { if (T.steer < -0.8 * DMAX) L.flags.sl = 1; if (T.steer > 0.8 * DMAX) L.flags.sr = 1; return L.flags.sl && L.flags.sr; } },
      { t: 'SHUTTLE lever: put it in FORWARD (R), then REVERSE (R again)', hint: 'The shuttle picks the direction: F forward, R reverse, N neutral. The big letter on the dash shows it.', check: () => { if (T.shut === 1) L.flags.f = 1; return L.flags.f && T.shut === -1; } },
      { t: 'Loader JOYSTICK: pull it BACK to RAISE the loader (I) until the tines are over 2.5 m', hint: 'The joystick picture (bottom right) moves with you. In a real tractor it is by your right hand.', check: () => tineH() > 2.5 },
      { t: 'Push the joystick FORWARD to LOWER it (K) all the way to the ground', hint: 'Tines under 0.2 m on the dash.', check: () => tineH() < 0.2 },
      { t: 'Joystick LEFT = CURL back (J) past 20°, then RIGHT = DUMP (L) past −30°', hint: 'Curl back holds a load. Dump tips it forward.', check: () => { if (T.curl > 20) L.flags.c = 1; return L.flags.c && T.curl < -30; } },
      { t: 'Make the tines LEVEL again (angle between −5° and 5°)', hint: 'Small taps of J and L. Watch the GRAPPLE ANGLE picture (left side): it turns green when the tines are level.', level: true, check: () => Math.abs(T.curl) <= 5 },
      { t: 'CLOSE the top clamp (C), then OPEN it again', hint: 'The clamp is the hinged arm on top of the grapple. It squeezes the bale onto the tines.', check: () => { if (T.clamp && T.clampPos > 0.95) L.flags.cl = 1; return L.flags.cl && !T.clamp && T.clampPos < 0.05; } },
      { t: 'Press VOCAB (G) to see the name of every part. Tap a name to read what it does. Press VOCAB again to hide', hint: 'Loader boom, grapple tines, top clamp, ROPS, ballast, 3-point hitch, PTO...', check: () => { if (VOC.on) L.flags.vo = 1; return L.flags.vo && !VOC.on; } },
      { t: 'Press VIEW (V) for the chase camera, then VIEW again to go back to the cab', hint: 'Tip: scroll the mouse wheel (phone: pinch) to zoom, and drag an empty part of the screen to move the view. Double-tap or RESET VIEW puts it back.', check: () => { if (viewMode === 'chase') L.flags.ch = 1; return L.flags.ch && viewMode === 'cab'; } },
      { t: 'Quick quiz: 3 questions', hint: '', onEnter: () => openQuiz(), check: () => L.flags.quiz },
    ] },
  { title: 'Driving the tractor', start: [-20, 0, 0],
    blurb: 'Forward, reverse and turns around cones in the yard, with the loader low. Stop in the box, back into a spot, then park properly.',
    setup: () => { for (const x of [-12, -4, 4]) cone(x, 0); markBox(15.2, 0, 6, 4); markBox(-20, -12, 4.5, 6.5, 0xffffff); },
    steps: () => [ready(),
      { t: 'Weave around the cones: through each BLUE ring', hint: 'W to go, S to brake, A / D to steer. Go slow: tractors steer from the front, so the back cuts the corner.', rings: [[-12, -3.2, 1.6], [-4, 3.2, 1.6], [4, -3.2, 1.6]] },
      { t: 'Stop with the tractor in the GREEN box', hint: 'Brake gently (S).', ring: [14, 0, 1.6, 1] },
      { t: 'Turn around and drive back to the blue ring by the white box', hint: 'A wide U-turn. Keep the speed down in the turn.', ring: [-10, -6, 2.2] },
      { t: 'REVERSE into the white box: stop, shuttle to R, back in slowly', hint: 'Press the left / right arrows to look beside you, or V for the chase camera. Steering backwards: the back goes the way you steer.', check: () => Math.abs(T.x + 20 + 1.2 * Math.cos(T.h)) < 1.6 && Math.abs(T.z + 1.2 * Math.sin(T.h) + 12) < 2.6 && stopped() && Math.abs(Math.sin(T.h)) > 0.85 },
      park(),
    ] },
  { title: 'Loader joystick practice', start: [0, 0, 0],
    blurb: 'Parked, belt on: move the loader to five target positions (tine height and angle). Hold each one for a second. Smooth, small joystick moves!',
    setup: () => { T.park = true; T.belt = true; },
    steps: () => [[1.0, 0, 'knee height, LEVEL'], [2.5, 20, 'up high, CURLED back'], [0.4, -15, 'low, DUMPED a little'], [2.6, -30, 'up high, DUMPED (like over a wagon)'], [0.1, 0, 'on the ground, LEVEL (how you park)']].map(([h, a, w]) => (
      { t: 'Move the loader to ' + h.toFixed(1) + ' m and ' + a + '°: ' + w, hint: 'I / K = raise / lower, J / L = curl / dump. Get within 0.2 m and 5°, then hold still for 1 second.', tgt: [h, a],
        check: () => { const ok = Math.abs(tineH() - h) < 0.2 && Math.abs(T.curl - a) < 5; L.hold = ok ? L.hold + 1 / 60 : 0; return L.hold > 1; } })) },
  { title: 'Spear and clamp a round bale', start: [-6, 0, 0],
    // bl7 (Rory: "is the intent that I'm going to go under with the tines, or am I going to stick it into the bale?"): say how it is done
    // bl11 (Rory: "bales should be able to be picked up both ways ... with the tines in the middle of the bale or near the bottom")
    blurb: 'How a bale grapple picks up a round bale: come square at its ROUND side (the curved side) or its FLAT END, tines LEVEL and lined up with the middle. The tines can go in LOW (under the bottom of the bale) or through its MIDDLE (about 0.75 m up). Drive in until the bale touches the frame (a bit off-centre? the frame pushes it to the middle). Close the top clamp on it, lift a little and curl back. Then back up, set it down and back away. (This grapple is sized for standard 4x5 round bales: 1.2 m wide, 1.5 m across.)',
    setup: () => { addBale(6, 0, 0); },
    steps: () => { const b = BALES[0]; return [ready(), ...S_spear(b),
      { t: 'Shuttle to REVERSE (R) and back up 4 metres with it, slowly', hint: 'Keep it low. Look behind with the arrow keys.', check: () => T.bale === b && T.x < -2 },
      { t: 'Set it down: LOWER the bale to the ground (K), OPEN the clamp (C) and BACK away', hint: 'Bale on the ground first, then open the clamp, then reverse.', check: () => b.st === 'ground' && !T.bale && Math.hypot(T.x - b.x, T.z - b.z) > 6 },
      park()]; } },
  { title: 'Carry it low and set it in a spot', start: [44, 0, 0],
    blurb: 'Pick up a bale in the field, carry it LOW back into the yard (under the power line!) and set it down in the green box.',
    setup: () => { addBale(54, 0, 0); markBox(14, -8, 3.5, 3.5); },
    steps: () => { const b = BALES[0]; return [ready(), ...S_spear(b),
      { t: 'Carry it LOW (under 1 m) to the blue ring in the yard. Slow down for turns', hint: 'Low and slow: a raised bale makes the tractor tippy and you can\'t see. Keep the loader DOWN under the power line.', ring: [20, -8, 2.5], cond: () => T.bale === b },
      ...S_setDown('in the GREEN box', () => baleIn(b, 14, -8, 1.6) && !T.bale && Math.hypot(T.x - b.x, T.z - b.z) > 5.5), park()]; } },
  { title: 'Stack bales two high', start: [4, -10, -Math.PI / 2],
    blurb: 'One bale is already in the stack area. Bring the other bale and set it ON TOP. Raise it only when you are stopped close to the stack.',
    setup: () => { addBale(STACK.x, STACK.z, 0); addBale(4, -16, -Math.PI / 2); },
    steps: () => { const b = BALES[1]; return [ready(), ...S_spear(b, 'the bale'),
      { t: 'Carry it LOW to the blue ring by the stack', hint: 'Low until you get there.', ring: [STACK.x - 5.2, STACK.z, 1.8], cond: () => T.bale === b },
      { t: 'Stopped: RAISE the bale until the BOTTOM of it is above the top of the stacked bale (tines over 1.6 m)', hint: 'Lift only when stopped and close. Check above you for wires.', check: () => T.bale === b && tineH() > 1.6 && stopped() },
      ...S_setDown('ON TOP of the other bale (creep forward until it is right over it first)', () => b.st === 'ground' && b.where === 'stack' && !T.bale && Math.hypot(T.x - b.x, T.z - b.z) > 5.2, 'Lower it a little until it rests on the bottom bale, open the clamp, then back straight out.'),
      park(' (loader DOWN first)')]; } },
  { title: 'Load bales onto the hay wagon', start: [12, -10, Math.PI],
    blurb: 'Two bales go onto the hay wagon\'s flat deck (about 1 m up). Carry each one low, line up with the deck from the side, lift, set it on, back away.',
    setup: () => { addBale(-4, -13.5, Math.PI); addBale(-4, -18.5, Math.PI); },
    steps: () => { const [a, c] = BALES; const onDeck = (b) => b.st === 'ground' && b.where === 'wagon' && !T.bale;
      return [ready(), ...S_spear(a, 'the first bale'),
        { t: 'Carry it low to the blue ring beside the wagon, then turn to face the deck', hint: 'The deck is about 1 m high. Come at it from the south side, square.', ring: [-21.5, -16, 2.2], cond: () => T.bale === a },
        { t: 'Stopped: raise the bale above the deck (tines over 1.2 m), creep in, lower it onto the deck, open the clamp, back away', hint: 'Bale over the deck, lower until it sits, clamp open, reverse.', check: () => onDeck(a) && Math.hypot(T.x - a.x, T.z - a.z) > 5.2 },
        ...S_spear(c, 'the second bale'),
        { t: 'Put the second bale on the deck too, beside the first one', hint: 'Leave room: the deck holds two bales side by side along its length.', check: () => onDeck(c) && Math.hypot(T.x - c.x, T.z - c.z) > 5.2 },
        park()]; } },
  { title: 'Feed the cattle', start: [-8, 6, Math.PI / 2],
    blurb: 'Take a bale through the pen gate and set it into the feeder ring (lift it over the ring\'s rail, about 1.15 m). Mind the cows. Then back out the gate.',
    setup: () => { addBale(-12, 10, Math.PI); },
    steps: () => { const b = BALES[0]; return [ready(), ...S_spear(b),
      { t: 'Carry it LOW through the open GATE into the pen (blue ring)', hint: 'The gate is in the middle of the north fence. Slow and straight through it.', ring: [-20.5, 22.5, 3.0], cond: () => T.bale === b },
      { t: 'Stop near the feeder, raise the bale over the rail (tines over 1.3 m), creep in and drop it INTO the ring', hint: 'Bale over the MIDDLE of the ring (either way round fits), open the clamp, back away. Drop it on the rail and it tips in or rolls off. (Farmers often cut the net wrap off first: not in this sim.)', check: () => b.st === 'ground' && b.where === 'feeder' && !T.bale && Math.hypot(T.x - b.x, T.z - b.z) > 5 },   // bl11: the ring is solid now: a bale on the rim tips in or rolls off
      { t: 'Lower the loader and back out through the gate to the blue ring', hint: 'Loader down before you travel.', ring: [-19.5, 12, 2.2], cond: () => tineH() < 0.6 },
      park()]; } },
  { title: 'Timed job: field to wagon', start: [26, 0, 0], timer: 420,
    blurb: 'Seven minutes. Bring two bales from the field, under the power line, to the hay wagon. A farm hand is walking in the yard: stop when they are near the loader. Every safety habit counts.',
    setup: () => { addBale(56, -6, 0); addBale(60, 8, 0); WK.on = true; WK.path = [[-6, -2], [10, -12], [10, 4], [-12, 4], [-12, -14]]; WK.x = -6; WK.z = -2; WK.k = 0; },
    steps: () => { const [a, c] = BALES; const onDeck = (b) => b.st === 'ground' && b.where === 'wagon' && !T.bale;
      return [ready(), { t: 'Put BOTH field bales on the hay wagon deck', hint: 'Spear (low, level), clamp, carry low, raise only when stopped at the wagon, set it on, back away.', count: true, check: () => onDeck(a) && onDeck(c) && Math.hypot(T.x - c.x, T.z - c.z) > 4.5 && Math.hypot(T.x - a.x, T.z - a.z) > 4.5 },
        { ...park(), count: true }]; } },
  { title: 'Free drive', start: [0, 0, 0], free: true,
    blurb: 'No goals and no points. Bales in the field and the yard: stack them, load the wagon, feed the cows, try the hill (carefully).',
    setup: () => { for (let k = 0; k < 6; k++) addBale(52 + (k % 3) * 12, -16 + Math.floor(k / 3) * 22, 0); addBale(STACK.x, STACK.z, 0); addBale(-12, 10, Math.PI); },
    steps: () => [{ t: 'Free drive: go anywhere', hint: 'The field is east, past the power line. The pen and the wagon are west.', check: () => false }] },
];

function resetTractor(x, z, h) {
  if (T.bale) { const b = T.bale; T.bale = null; b.a = T.h + (T.ha || 0); b.st = 'free'; b.where = 'free'; b.vx = b.vy = b.vz = 0; b.sleepT = 0; placeBale(b); }   // bl11: it drops and settles
  Object.assign(T, { rollIn: null, x, z, h, v: 0, steer: 0, pitch: 0, roll: 0, tipped: false, tipT: 0, risk: 0, aLat: 0, boom: A_MIN, curl: 0, clamp: false, clampPos: 0, clampAng: CL_OPEN, clampStop: false, freeBale: null, wobble: 0 });
  T.boom = boomForHeight(0.1); T.y = ground(x, z); camSnap = true;
}
function boomForHeight(hgt) { let lo = A_MIN, hi = A_MAX; for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (loaderPose(m, 0).low < hgt) lo = m; else hi = m; } return lo; }
function startLesson(n) {
  const d = LESSONS[n]; if (!d) return;
  while (LESSONG.children.length) LESSONG.remove(LESSONG.children[0]); CONES.length = 0;
  for (const b of BALES) BALEG.remove(b.m); BALES.length = 0; T.bale = null;
  WK.on = false; WK.g.visible = false;
  Object.assign(L, { n, def: d, on: true, done: false, step: 0, t0: now, flags: {}, ri: 0, timer: d.timer || 0, hold: 0 });
  MISTAKES.length = 0; for (const k in lastM) delete lastM[k]; showScore();
  $('tipBox').hidden = true; $('minus').hidden = true; $('msg').hidden = true; tipT = minusT = msgT = 0; $('rollCard').hidden = true;
  resetTractor(...d.start); T.belt = false; T.park = true; T.shut = 0;
  L.reset = d.start.slice();
  if (d.setup) d.setup();
  for (const o of LESSONG.children) o.receiveShadow = true;
  spotterReset(); if (WALK.on) walkStop();
  L.steps = d.steps();
  $('timer').hidden = !d.timer;
  ['menu', 'start', 'done', 'mlist', 'quiz'].forEach(id => $(id).hidden = true);
  if (VOC.on) { VOC.on = false; setVocabUI(); }
  setView('cab');
  enterStep();
  if (window.StartSteps) window.StartSteps.rearm();   // bl5 (Dec 4 2026): each lesson starts shut down (belt off, park brake on): arrows again
  try { history.replaceState(null, '', location.pathname + '?lesson=' + n); } catch (e) { }
}
const txt = (v) => typeof v === 'function' ? v() : (v || '');
function enterStep() { const s = L.steps[L.step]; L.ri = 0; L.hold = 0; if (s && s.onEnter) s.onEnter(); updGoal(); }
function updGoal() {
  const s = L.steps[L.step]; if (!s) return;
  $('goalStep').textContent = L.def.free ? 'FREE DRIVE' : 'LESSON ' + L.n + ' · STEP ' + (L.step + 1) + ' OF ' + L.steps.length;
  $('goalText').textContent = txt(s.t) + (s.rings ? '  (' + L.ri + ' of ' + s.rings.length + ')' : '');
  $('goalHint').textContent = txt(s.hint);
  $('dTgt').textContent = s.tgt ? 'TARGET ' + s.tgt[0].toFixed(1) + ' m · ' + s.tgt[1] + '°' : '';
}
function curRing() { const s = L.steps[L.step]; if (!s) return null; if (s.rings) return s.rings[L.ri] || null; return typeof s.ring === 'function' ? s.ring() : s.ring || null; }
function lessonTick(dt) {
  if (!L.on || L.done) return;
  const s = L.steps[L.step]; if (!s) return;
  if (L.timer && s.count) { L.timer -= dt; $('timer').textContent = mmss(Math.max(0, L.timer)); if (L.timer <= 0) { finish(true); return; } }
  let done = false;
  if (s.rings) {
    const r = s.rings[L.ri];
    if (r && at(r[0], r[1], r[2])) { L.ri++; tickSound(); L.reset = [T.x, T.z, T.h]; updGoal(); }
    done = L.ri >= s.rings.length;
  } else if (s.ring && !s.check) {
    const r = curRing(); done = at(r[0], r[1], r[2]) && (!r[3] || stopped()) && (!s.cond || s.cond());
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
  if (!timeUp) { try { const d = JSON.parse(localStorage.getItem('baleReadyDone') || '{}'); d[L.n] = 1; localStorage.setItem('baleReadyDone', JSON.stringify(d)); } catch (e) { } }
}

// ---------- safety rules (each one -1) ----------
function safety(dt) {
  if (!L.on || L.done || L.def.free || T.tipped) return;
  const sp = Math.abs(T.v), th = tineH();
  if (sp > 0.5 && !T.belt) mistake('NO SEATBELT', 'Buckle up before you move. In a rollover the ROPS frame only protects you if the seatbelt keeps you inside it.');
  const nearDrop = at(STACK.x, STACK.z, 7.5) || Math.hypot(T.x - (WAGON.x0 + WAGON.x1) / 2, T.z - (WAGON.z0 + WAGON.z1) / 2) < 8 || at(FEEDER.x, FEEDER.z, 6.5);
  if (loaded() && sp > 0.8 && th > 1.0 && !nearDrop) mistake('BALE CARRIED HIGH', 'Carry bales LOW (about knee height) when you travel. High loads make the tractor tippy and block your view. Raise only when stopped at the stack or wagon.');
  if (!loaded() && sp > 1.5 && th > 2.2) mistake('TRAVELLED WITH THE LOADER UP', 'Lower the loader before you drive anywhere: it is tippier and you can\'t see well.');
  if (loaded() && T.risk > 0.62) mistake('TURNED TOO FAST WITH A LOAD', 'Slow right down before you turn with a bale. The load pushes the tractor toward a rollover.');
  if (loaded() && T.liftedOpen) mistake('LIFTED WITHOUT CLAMPING', 'Close the clamp BEFORE you lift. An unclamped bale can roll back down the loader arms onto the cab.');
  // side slope (across the hill or into the ditch) with a load up
  if (loaded() && th > 0.9 && Math.abs(T.roll) > 7 * DEG) mistake('ACROSS A SLOPE WITH A LOAD UP', 'On a slope, keep the load low and drive straight up or down it, not across. Sideways on a hill is how tractors roll.');
  // power line: raising near it, touching it
  const dW = Math.abs(loaderTipX() - WIRE_X);
  if (dW < 5 && th > 1.6) mistake('LOADER UP NEAR THE POWER LINE', 'Keep the loader DOWN near overhead power lines. Look up before you raise it. Stay well away: power can jump to the loader.');
  if (dW < 1.4 && topOfLoad() > WIRE_Y - 0.1) {
    if (mistake('TOUCHED THE POWER LINE', 'If you ever touch a power line: STAY IN THE CAB, call 911 and the power company, and back away only if you can. If you must get out (fire), JUMP clear with both feet together and shuffle away.', 8)) { sparks(); msg('⚡ The loader hit the power line! Stay in the cab.', 4); }
  }
  // people near the loader
  if (WK.on && Math.hypot(WK.x - T.x, WK.z - T.z) < 7 && (sp > 0.4 || th > 1.2)) mistake('PERSON NEAR THE LOADER', 'Stop and wait when someone is near the tractor or under the loader. Only move on when they are well clear.');
}
function loaderTipX() { const P = loaderPose(); return toWorld(P.px, 0)[0]; }
function topOfLoad() { const P = loaderPose(); let top = P.py + T.y + 1.8 * Math.cos(T.curl * DEG); if (T.bale) top = Math.max(top, T.bale.y + BR); return top; }
let sparkT = 0; function sparks() { sparkT = 1.2; beep(120, 0, 0.5, 0.15, 'sawtooth'); hap('crash'); }

// ---------- quiz (lesson 0) ----------
let quizQ = [], quizK = 0;
function openQuiz() {
  quizQ = [
    ['You push the loader joystick FORWARD. What happens?', ['The loader goes DOWN', 'The loader goes UP', 'The tractor drives forward'], 0],
    ['How high should you carry a bale when you drive?', ['As high as it goes, so you can see under it', 'LOW, about knee height', 'It doesn\'t matter'], 1],
    ['Why wear the seatbelt in a tractor with a ROPS?', ['It is the law in cars only', 'It keeps you inside the protective frame if the tractor rolls', 'So the tractor starts'], 1],
  ];
  quizK = 0; showQ(); $('quiz').hidden = false;
}
function showQ() {
  const q = quizQ[quizK]; $('quizTitle').textContent = 'Quick quiz: question ' + (quizK + 1) + ' of ' + quizQ.length; $('quizQ').textContent = q[0];
  const bx = $('quizOpts'); bx.innerHTML = '';
  q[1].forEach((o, i) => { const b = document.createElement('button'); b.textContent = (i + 1) + '. ' + o; b.onclick = () => answer(i); bx.appendChild(b); });
}
function answer(i) {
  const q = quizQ[quizK], b = $('quizOpts').children[i]; if (!b) return;
  if (i !== q[2]) { b.classList.add('bad'); msg('Not quite. Try again!', 1.5); return; }
  b.classList.add('good'); tickSound();
  setTimeout(() => { quizK++; if (quizK >= quizQ.length) { $('quiz').hidden = true; L.flags.quiz = 1; } else showQ(); }, 450);
}

// ---------- cards ----------
function openMenu() {
  const bx = $('menuList'); bx.innerHTML = '';
  let done = {}; try { done = JSON.parse(localStorage.getItem('baleReadyDone') || '{}'); } catch (e) { }
  LESSONS.forEach((d, i) => { const b = document.createElement('button'); b.className = 'item' + (done[i] ? ' done' : ''); b.innerHTML = '<b></b><span></span>'; b.firstChild.textContent = (d.free ? '' : i + ' · ') + d.title; b.lastChild.textContent = d.blurb; b.onclick = () => openStart(i); bx.appendChild(b); });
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
$('resetBtn').onclick = () => tractorReset();
$('rollReset').onclick = () => tractorReset();
function tractorReset() { if (!L.on) return; const r = L.reset || L.def.start; resetTractor(r[0], r[1], r[2]); $('rollCard').hidden = true; msg('Tractor reset', 1.4); }

// ---------- controls that toggle ----------
function setShuttle(d) {
  if (T.tipped) return;
  if (d === undefined) d = T.shut === 1 ? -1 : 1;
  if (d !== T.shut && Math.abs(T.v) > 0.6) { msg('Slow down to a stop before you shuttle', 1.6); return; }
  T.shut = d; clickSound(); hap('tap');
}
function toggleClamp() { T.clamp = !T.clamp; clickSound(); hydSound(); }
function toggleBelt() { T.belt = !T.belt; clickSound(); msg(T.belt ? 'Seatbelt ON' : 'Seatbelt OFF', 1); }
function togglePark() { T.park = !T.park; if (T.park) { T.shut = 0; if (tineH() > 0.6 && L.on && !L.def.free && L.n !== 2) mistake('PARKED WITH THE LOADER UP', 'Lower the loader to the ground BEFORE you set the park brake and leave the seat. A raised loader can drop on someone.'); } clickSound(); msg(T.park ? 'Park brake ON (shuttle in neutral)' : 'Park brake OFF', 1.2); }

// ---------- inputs: keyboard ----------
const keys = new Set();
addEventListener('keydown', (e) => {
  if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  startAudio();
  const c = e.code;
  if (!$('start').hidden && (c === 'Enter' || c === 'Space')) { e.preventDefault(); $('goBtn').click(); return; }
  if (!$('quiz').hidden && /^Digit[123]$/.test(c)) { answer(+c.slice(5) - 1); return; }
  if (!$('rollCard').hidden && (c === 'Enter' || c === 'Space' || c === 'Backspace')) { e.preventDefault(); tractorReset(); return; }
  if (/^(Arrow|Space|Backspace)/.test(c)) e.preventDefault();
  if (keys.has(c)) return; keys.add(c);
  keyAction(c);
});
addEventListener('keyup', (e) => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
function keyAction(c) {
  if (c === 'Escape') { if (WALK.on) { walkStop(); return; } toggleSettings(); return; }
  if (c === 'KeyP') { togglePause(); return; }
  if (c === 'KeyM') { $('mistBtn').click(); return; }
  if (paused) return;
  if (WALK.on) { if (c === 'KeyG') toggleVocab(); else if (c === 'KeyY' || c === 'Enter') walkStop(); else if (c === 'Equal' || c === 'NumpadAdd') camZoom(1.2); else if (c === 'Minus' || c === 'NumpadSubtract') camZoom(1 / 1.2); return; }
  if (c === 'KeyV') cycleView();
  else if (c === 'KeyY') walkStart();
  else if (c === 'KeyX') swapSide();
  else if (c === 'KeyU') toggleBird();
  else if (c === 'KeyT') cycleSee();
  else if (c === 'KeyG') toggleVocab();
  else if (c === 'KeyR') setShuttle();
  else if (c === 'KeyC') toggleClamp();
  else if (c === 'KeyB') toggleBelt();
  else if (c === 'Space') togglePark();
  else if (c === 'Backspace') tractorReset();
  else if (c === 'KeyH') { T.horn = 0.5; hornSound(); }
  else if (c === 'Equal' || c === 'NumpadAdd') camZoom(1.25);
  else if (c === 'Minus' || c === 'NumpadSubtract') camZoom(1 / 1.25);
  else if (c === 'Digit0' || c === 'Numpad0') camReset();
}
function togglePause(v) { paused = v === undefined ? !paused : v; $('pauseCard').hidden = !paused; $('pauseBtn').classList.toggle('on', paused); if (paused) audioQuiet(); }

// ---------- inputs: touch (phones) ----------
const TOUCH = { st: null, jx: null, jy: null };
function drag(el, fn, done) {
  let on = false;
  el.addEventListener('pointerdown', (e) => { e.preventDefault(); startAudio(); try { el.setPointerCapture(e.pointerId); } catch (er) { } on = true; fn(e); });
  el.addEventListener('pointermove', (e) => { if (on) fn(e); });
  const up = () => { on = false; done(); }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
}
drag($('steerPad'), (e) => { const r = $('steerPad').getBoundingClientRect(); TOUCH.st = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2 - 30), -1, 1); }, () => { TOUCH.st = null; });
drag($('joy'), (e) => { const r = $('joy').getBoundingClientRect(), R = r.width / 2 - 22; TOUCH.jx = clamp((e.clientX - (r.left + r.width / 2)) / R, -1, 1); TOUCH.jy = clamp((e.clientY - (r.top + r.height / 2)) / R, -1, 1); }, () => { TOUCH.jx = TOUCH.jy = null; });
$('clampBtn').onclick = () => toggleClamp();
$('tShut').onclick = () => setShuttle(); $('tBelt').onclick = () => toggleBelt(); $('tPark').onclick = () => togglePark();
function touchOn() { return SET.touch === 'on' || (SET.touch === 'auto' && (matchMedia('(pointer: coarse)').matches || QS.get('touch') === '1')); }
function paintTouchSet() { document.body.classList.toggle('touch', touchOn()); $('touchBtn').textContent = 'SCREEN CONTROLS: ' + SET.touch.toUpperCase(); }
$('touchBtn').onclick = () => { SET.touch = SET.touch === 'auto' ? 'on' : SET.touch === 'on' ? 'off' : 'auto'; saveSet(); paintTouchSet(); };
// phones: the site's throttle slider (up = forward, down = reverse) and TURN TO STEER from /assets/phonedrive.js
const PD = window.PhoneDrive || null;
if (PD) { try { PD.init({ mode: 'twoway', turnSwap: true }); PD.buildSettings($('pdBox')); } catch (e) { } }
// Dec 4 2026 (Rory): flashing yellow START STEPS arrows (/assets/startsteps.js, loaded by phonedrive.js): 0 first, then these in order.
// bl7: not the park brake in Lesson 2 (the joystick practice is done PARKED on purpose)
(window.StartStepsQ = window.StartStepsQ || []).push({ steps: [
  { id: 'belt', el: '#tBelt', need: () => !T.belt, text: 'Put your <b>BELT</b> on first.', key: 'Press <kbd>B</kbd> to put your <b>SEATBELT</b> on.', keyEl: '#dBelt' },
  { id: 'park', el: '#tPark', need: () => T.park && L.n !== 2, text: 'Tap <b>PARK</b> to release the park brake.', key: 'Press <kbd>Space</kbd> to release the <b>PARK BRAKE</b>.', keyEl: '#dPark' }] });

// ---------- game controller (USB or Bluetooth) ----------
// The browser Gamepad API, auto-detected (same approach as Sky Ready): 'standard' layout (Xbox / PlayStation / most others).
const HAP = window.Haptics || null;
function hap(n) { try { if (HAP && HAP.enabled()) HAP.play(n); } catch (e) { } }
const PAD = { on: false, prev: [], active: false, st: 0, thr: 0, brk: 0, jx: 0, jy: 0, look: 0 };
const DZ = (v, z = 0.15) => Math.abs(v) < z ? 0 : (v - Math.sign(v) * z) / (1 - z);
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
  PAD.st = DZ(ax[0] || 0); PAD.jx = DZ(ax[2] || 0); PAD.jy = DZ(ax[3] || 0);
  PAD.thr = val(7) > 0.05 ? val(7) : 0; PAD.brk = val(6) > 0.05 ? val(6) : 0;
  PAD.look = (down(5) ? 1 : 0) - (down(4) ? 1 : 0);
  if (!$('start').hidden) { edge(0, () => $('goBtn').click()); edge(9, () => $('goBtn').click()); }
  else if (!$('quiz').hidden) { edge(0, () => answer(0)); edge(1, () => answer(1)); edge(2, () => answer(2)); }
  else if (!$('rollCard').hidden) { edge(0, () => tractorReset()); }
  else if (!$('done').hidden) { edge(0, () => $('doneNext').hidden ? $('doneAgain').click() : $('doneNext').click()); }
  else {
    edge(0, () => keyAction('KeyC')); edge(1, () => keyAction('KeyR')); edge(2, () => keyAction('KeyB')); edge(3, () => keyAction('KeyV'));
    edge(8, () => keyAction('KeyG')); edge(9, () => keyAction('KeyP')); edge(13, () => keyAction('Space')); edge(12, () => keyAction('KeyH'));
  }
  if (PAD.st || PAD.jx || PAD.jy || PAD.thr || PAD.brk || b.some(x => x && x.pressed)) PAD.active = true;
  PAD.prev = b.map((x, i) => down(i));
  if (!$('setPanel').hidden) {
    const bt = b.map((x, i) => x && x.pressed ? i : null).filter(x => x !== null);
    $('padTest').innerHTML = '<b></b><br>Steer <b>' + PAD.st.toFixed(2) + '</b> · throttle <b>' + Math.round(PAD.thr * 100) + '%</b> · brake <b>' + Math.round(PAD.brk * 100) + '%</b> · loader stick <b>' + PAD.jx.toFixed(2) + ', ' + PAD.jy.toFixed(2) + '</b><br>Buttons pressed: <b>' + (bt.length ? bt.join(', ') : 'none') + '</b><br><small>' + ax.map((v, i) => 'axis ' + i + ': ' + (+v).toFixed(2)).join(' · ') + '</small>';
    $('padTest').firstChild.textContent = padName(gp.id) + (gp.mapping === 'standard' ? ' · standard layout' : ' · not a standard layout (buttons may differ)');
  }
}

// combine keyboard, touch, the phone slider and the controller
function readInputs(dt) {
  const k = (c) => keys.has(c);
  let thr = k('KeyW') ? 1 : 0, brk = k('KeyS') ? 1 : 0, st = (k('KeyD') ? 1 : 0) - (k('KeyA') ? 1 : 0);
  let jx = (k('KeyL') ? 1 : 0) - (k('KeyJ') ? 1 : 0), jy = (k('KeyK') ? -1 : 0) + (k('KeyI') ? 1 : 0);   // jx + = dump, jy + = raise
  const kbSt = !!st;
  if (TOUCH.st !== null) st = TOUCH.st;
  if (TOUCH.jx !== null) { jx = TOUCH.jx; jy = TOUCH.jy; }
  if (PD) { const ps = PD.steer && PD.steer(); if (ps !== null && ps !== undefined && TOUCH.st === null) st = ps;
    if (PD.sliderOn && PD.sliderOn()) { const sl = PD.throttle(); if (sl.v) { const want = Math.sign(sl.v), m = Math.abs(sl.v);
      if (T.shut !== want) { if (stopped() && !T.park) T.shut = want; else brk = Math.max(brk, m); }
      if (T.shut === want) thr = Math.max(thr, m); } } }
  if (PAD.active) { if (PAD.st) st = PAD.st; if (PAD.thr) thr = PAD.thr; if (PAD.brk) brk = PAD.brk; if (PAD.jx || PAD.jy) { jx = PAD.jx; jy = PAD.jy; } }
  // bl6 (Rory, Dec 4 2026: "when you lift up the loader, it changes the angle of the bucket. And I don't think farm loaders do that"):
  // the grapple is self-levelling (its angle doesn't change as the arms go up), but a thumb pushing the on-screen / controller stick
  // up or down drifts a little sideways and curled it. Now the stick snaps to straight raise/lower or straight curl/dump unless
  // the push is clearly diagonal, with a small dead spot in the middle.
  { const ax = Math.abs(jx), ay = Math.abs(jy);
    if (ax < 0.12) jx = 0; if (ay < 0.12) jy = 0;
    if (jx && jy && (jx % 1 || jy % 1)) { if (ax < ay * 0.55) jx = 0; else if (ay < ax * 0.55) jy = 0; } }   // keyboard (whole numbers) is left alone
  if (OVR) { if (OVR.thr !== undefined) thr = OVR.thr; if (OVR.brk !== undefined) brk = OVR.brk; if (OVR.st !== undefined) st = OVR.st; if (OVR.jx !== undefined) jx = OVR.jx; if (OVR.jy !== undefined) jy = OVR.jy; }
  I.thr = thr; I.brk = brk; I.lift = jy; I.crl = -jx;   // left on the stick (jx < 0) = curl back
  I.st += clamp(st - I.st, -(kbSt ? 2.2 : 10) * dt, (kbSt ? 2.2 : 10) * dt);
  const lk = (k('ArrowRight') ? 1 : 0) - (k('ArrowLeft') ? 1 : 0) || (PAD.active ? PAD.look : 0);
  T.look += clamp(lk * 75 * DEG - T.look, -3 * dt, 3 * dt);
  I.jx = jx; I.jy = jy;
}

// ---------- physics ----------
function step(dt) {
  if (paused) return;
  if (WALK.on) { walkTick(dt); return; }   // bl2: the walk-around pauses the drive
  now += dt;
  readInputs(dt);
  if (T.tipped) { T.tipT += dt; T.v = 0; T.roll += (T.tipSide * 88 * DEG - T.roll) * Math.min(1, dt * 3); if (T.tipT > 1.3 && $('rollCard').hidden && L.on) $('rollCard').hidden = false; return; }
  // loader hydraulics (slower with a bale on)
  const rate = loaded() ? 0.8 : 1;
  const b0 = T.boom, c0 = T.curl;
  freeBaleTick(); spearScan();
  const pen0 = attPen(), bb0 = T.bale ? baleBottom() : 0, fpen0 = feederPen();
  // bl7 (Rory, Dec 4 2026: "I got in a situation where it wouldn't move one way or the other. It said that I should tilt the
  // level of the bucket."): raise / lower and curl / dump are now checked ONE AT A TIME (a 45° push that is blocked one way
  // still does the other), and a move is only stopped if it cuts DEEPER into a bale or the ground. Moves out are always fine.
  const tryLoader = (nb, nc) => {
    const ob = T.boom, oc = T.curl; T.boom = nb; T.curl = nc;
    const undo = (why) => { T.boom = ob; T.curl = oc; if (T.bale) positionHeld(); if (why) attBlockedMsg(why, nb - ob, nc - oc); return false; };
    // the ground: only moves that go further into it are stopped
    if (loaderPose().low < 0.03 && loaderPose().low < loaderPose(ob, oc).low - 1e-6) return undo(T.bale || nc === oc ? null : 'ground');
    // bl2: lifting / curling back with the tines IN a bale takes the bale with it (only once they are far enough in)
    if (!T.bale && T.spearB && (nb > ob + 1e-7 || nc > oc + 1e-7)) {
      const sb = T.spearB, ins = T.spearIns, cen = Math.abs(T.spearLz) <= CENTRE_OK;
      if (ins >= SPEAR_IN && cen) { T.boom = ob; T.curl = oc; pick(sb); T.boom = nb; T.curl = nc; }
      // bl11: a bottom bale with another one stacked on it can't be rolled about
      else if (anchored(sb) && sb.where !== 'stack' && sb.where !== 'wagon') return undo('deeper');
      // bl11: off-centre on the outer tines -> it tips off the side
      else if (ins >= SPEAR_IN) rollOff(sb, 'side', ins);
      // bl11 (Rory): clamp CLOSED on it but the tines not in far enough -> it rolls BACK onto the tines against the frame
      else if (T.clamp && T.clampStop && (attPen(T.clampAng - 0.04, true), attPen.b === sb)) { T.boom = ob; T.curl = oc; rollBack(sb, ins); T.boom = nb; T.curl = nc; }
      // bl11 (Rory): clamp OPEN, only the tine tips under it -> it rolls FORWARD off the tips and drops
      else rollOff(sb, 'front', ins);
    }
    if (T.bale) { positionHeld();
      if (baleBlocked() && !T.wasBlocked) { const w = baleBlocked.why; undo(null); if (nb > ob + 1e-7 && now - attMsgT > 2.5) { attMsgT = now; msg(w + ': BACK UP a little (shuttle R), raise it, then creep in', 2.4); } return false; }
      if (baleBottom() < -0.01 && baleBottom() < bb0) return undo(null); }   // bl2: + the bale can't go into the ground
    // bl2: the grapple can't be lowered / curled / lifted INTO a bale (moving out of one is always fine)
    let p1 = attPen();
    if (p1 > PEN_OK && p1 > pen0 + 1e-6) {
      let w = attPen.why; const wb = attPen.b;
      // bl7: a closed top clamp touching a bale that is NOT on the tines gets pushed open a little (its hydraulics give)
      // instead of locking the whole loader. It closes again by itself once it is clear.
      if (w === 'clamp' && !T.bale) { for (let k = 0; k < 24 && attPen(T.clampAng, true) > PEN_OK && T.clampAng < CL_OPEN; k++) T.clampAng = Math.min(CL_OPEN, T.clampAng + 0.03); p1 = attPen(); w = attPen.why; }
      // bl7: tines in a bale at a bad angle / too high: a move that brings them toward LEVEL and LOW is always allowed
      if (p1 > PEN_OK && p1 > pen0 + 1e-6 && w === 'tines' && attPen.b && spearBad(attPen.b, nb, nc) < spearBad(attPen.b, ob, oc) - 1e-6) { p1 = attPen(T.clampAng, false, attPen.b); w = attPen.why; }
      // bl7: a bale sitting loose on the ground just gets nudged (rolls a few cm) when the tines / frame lift or curl
      // against its side, instead of locking the loader. Bales on the stack, the wagon or in the feeder stay put.
      // bl11: a LOOSE bale the grapple moves against gets pushed (rolls / slides) instead of locking the loader. Stacked bales stay put.
      if (p1 > PEN_OK && p1 > pen0 + 1e-6 && attPen.b && loose(attPen.b) && shoveBale(attPen.b, loaderPose(), gSegs(T.clampAng), 1 / 60) > 0) { p1 = attPen(); w = attPen.why; }
      if (p1 > PEN_OK && p1 > pen0 + 1e-6) return undo(w || 'frame');
    }
    // bl11: the feeder ring is solid: the grapple can't be lowered / curled into its wall (moving out is fine)
    // (only LOWERING and DUMPING can push into its wall; raising and curling back always lift away from it)
    if (nb < ob - 1e-7 || nc < oc - 1e-7) { const fp = feederPen(); if (fp > 0 && fp > fpen0 + 1e-6) return undo('feeder'); }
    return true;
  };
  const nb = clamp(T.boom + I.lift * 17 * DEG * rate * dt, A_MIN, A_MAX), nc = clamp(T.curl + I.crl * 45 * rate * dt, C_MIN, C_MAX);
  // a 45° push: try both together; if that is blocked, try each one alone (so the free one still moves)
  if (nb !== b0 && nc !== c0) { if (!tryLoader(nb, nc)) { tryLoader(nb, c0); tryLoader(T.boom, nc); } }
  else if (nb !== b0 || nc !== c0) tryLoader(nb, nc);
  // bl2: the top clamp swings on its hinge and STOPS where it touches a bale (contact stop), instead of passing through
  { const a0 = T.clampAng, want = T.clamp ? CL_SHUT : CL_OPEN, sp = 2.1 * dt;
    let a1 = a0 + clamp(want - a0, -sp, sp);
    T.clampStop = false;
    if (a1 < a0) {
      const q0 = Math.max(attPen(a0, true), PEN_OK);
      if (attPen(a1, true) > q0) {
        let ok = a0, bad = a1; for (let k = 0; k < 14; k++) { const m = (ok + bad) / 2; if (attPen(m, true) > q0) bad = m; else ok = m; }
        a1 = ok; T.clampStop = true;
      }
    }
    T.clampAng = a1;
    // bl2: the clamp closing down on a bale that is well onto the tines -> now you have it
    if (T.clampStop && !T.bale && T.spearB) { attPen(a1 - 0.02, true); if (attPen.b === T.spearB) { if (T.spearIns >= SPEAR_IN && Math.abs(T.spearLz) <= CENTRE_OK) pick(T.spearB); else attBlockedMsg(T.spearIns >= SPEAR_IN ? 'offc' : 'deeper'); } }
    T.clampPos = T.clamp && (T.clampStop || a1 <= CL_SHUT + 1e-6) ? 1 : clamp((CL_OPEN - a1) / (CL_OPEN - CL_SHUT), 0, 0.99);
  }
  if (T.bale && !T.clamp && T.boom > b0 + 1e-6 && baleBottom() > 0.35) T.liftedOpen = true; else T.liftedOpen = false;
  T.hyd = Math.abs(T.boom - b0) + Math.abs(T.curl - c0) * DEG > 1e-5;
  // drive
  const dir = T.shut;
  let a = 0;
  if (T.park) a = -Math.sign(T.v) * Math.min(Math.abs(T.v) / dt, 8);
  else {
    if (dir && I.thr > 0) a += dir * ACC * I.thr;
    else if (!dir && I.thr > 0.2 && !L.flags.nmsg) { L.flags.nmsg = 1; msg('The shuttle is in NEUTRAL: press R for forward', 2); }
    const vmax = dir < 0 ? VREV : VMAX * (inRect(FIELD, T.x, T.z) || inRect(YARD, T.x, T.z) ? 1 : 0.8);
    if (dir && Math.abs(T.v) > vmax) a = -Math.sign(T.v) * 2;
    const drag = 0.25 + 0.08 * Math.abs(T.v);
    a -= Math.sign(T.v) * Math.min(Math.abs(T.v) / dt, drag + BRAKE * I.brk + (I.thr === 0 ? 0.4 : 0));
    // slope pulls you down hill
    const gx = (ground(T.x + Math.cos(T.h), T.z + Math.sin(T.h)) - ground(T.x - Math.cos(T.h), T.z - Math.sin(T.h))) / 2;
    a -= 9.8 * gx * 0.6;
  }
  T.v += a * dt;
  if (T.park && Math.abs(T.v) < 0.02) T.v = 0;
  if (!dir && Math.abs(T.v) < 0.05 && !T.park) T.v *= 0.9;
  // steering: slower wheel at speed
  const want = I.st * DMAX * (1 - 0.35 * clamp(Math.abs(T.v) / VMAX, 0, 1));
  T.steer += clamp(want - T.steer, -1.6 * dt, 1.6 * dt);
  const curv = Math.tan(T.steer) / WB;
  const ox = T.x, oz = T.z, oh = T.h;
  T.h += T.v * curv * dt;
  T.x += Math.cos(T.h) * T.v * dt; T.z += Math.sin(T.h) * T.v * dt;
  if (collide() || solidBlocked(ox, oz, oh)) { T.x = ox; T.z = oz; T.h = oh; }
  // bl2: driving the grapple into a bale (except the tines spearing it the right way) stops the tractor
  // bl11: ...but LOOSE bales are pushed out of the way first (shoveAll); only stacked / jammed ones stop it
  else { shoveAll(dt); const p1 = attPen(); if (p1 > PEN_OK) { const w = attPen.why, wb = attPen.b, xn = T.x, zn = T.z, hn = T.h; T.x = ox; T.z = oz; T.h = oh; const p0 = attPen();
    // bl7: backing AWAY from a bale (the grapple pin gets farther from its middle) is always allowed, even at a bad angle
    const away = wb && T.v < 0 && (() => { const P = loaderPose(), d = () => { const [lx, lz] = toLocal(wb.x, wb.z); return Math.hypot(lx - P.px, lz); }, d0 = d(); T.x = xn; T.z = zn; T.h = hn; const d1 = d(); T.x = ox; T.z = oz; T.h = oh; return d1 > d0 + 1e-5; })();
    if (p1 > p0 + 1e-6 && !away) { if (Math.abs(T.v) > 1.2) bumpSound(); T.v = 0; attBlockedMsg(w); } else { T.x = xn; T.z = zn; T.h = hn; } } }
  // terrain pose: pitch and roll from four ground samples
  const c = Math.cos(T.h), s = Math.sin(T.h);
  const gF = ground(T.x + c * WB, T.z + s * WB), gR = ground(T.x, T.z);
  const gL = ground(T.x + c * 1.2 + s * 0.9, T.z + s * 1.2 - c * 0.9), gRt = ground(T.x + c * 1.2 - s * 0.9, T.z + s * 1.2 + c * 0.9);
  T.y = gR; T.pitch = Math.atan2(gF - gR, WB); T.roll = Math.atan2(gL - gRt, 1.8);
  // stability: sideways push (turning + side slope) against the centre of gravity height
  T.aLat = T.v * T.v * curv;
  const hb = T.bale ? T.bale.y - T.y : 0;
  const hcg = T.bale ? (M_TR * HCG_TR + M_BALE * hb) / (M_TR + M_BALE) : HCG_TR;
  const push = -T.aLat + 9.8 * Math.sin(T.roll);   // sideways push toward the right side (+) in g-units * g
  T.risk = Math.abs(push) * hcg / (9.8 * KSTAB) * (T.bale ? 1 + 0.15 * Math.max(0, hb - 1) : 1);
  if (T.risk > 1 && !T.tipped) rollover(Math.sign(push) || 1);
  // the bale on the tines, the worker, cones, bales in the way
  spearScan(); bales(dt);
  if (T.bale) { if (baleBlocked() && !T.wasBlocked) { T.x = ox; T.z = oz; T.h = oh; T.v = 0; positionHeld(); msg(baleBlocked.why, 1.6); } T.wasBlocked = !!baleBlocked(); } else T.wasBlocked = false;
  worker(dt); spotterStep(dt);
  safety(dt); lessonTick(dt);
}
function rollover(sd) {
  setView('chase');
  T.tipped = true; T.tipT = 0; T.tipSide = sd || 1; bumpSound(); hap('crash');
  const hi = T.bale && baleBottom() > 1, sl = Math.abs(T.roll) > 8 * DEG;
  $('rollWhy').textContent = (hi ? 'The bale was up high: that raises the centre of gravity, so it takes much less to tip over. ' : '') +
    (sl ? 'The tractor was sideways on a slope. ' : '') + (Math.abs(T.v) > 2 ? 'Turning that fast pushed the tractor sideways (like you sliding in a car seat on a sharp corner). ' : '') +
    'Slow down, keep the load low, and drive straight up and down slopes.';
  if (T.bale) release('fell');
  mistake('ROLLOVER', 'Rollovers are the number one cause of farm deaths in Canada. Load low, go slow on turns and slopes, wear the seatbelt.', 1);
}
// tractor footprint as circles (local x along the body)
function bodyCircles() { const c = Math.cos(T.h), s = Math.sin(T.h); return [[-0.9, 1.0], [0.3, 1.0], [1.5, 0.9], [2.6, 0.5]].map(([x, r]) => [T.x + c * x, T.z + s * x, r]); }
function collide() {
  for (const [cx, cz, r] of bodyCircles()) for (const o of OBST) {
    const nx = clamp(cx, o.x0, o.x1), nz = clamp(cz, o.z0, o.z1);
    if (Math.hypot(cx - nx, cz - nz) < r) {
      if (Math.abs(T.v) > 0.6) { mistake('HIT ' + o.thing, 'Slow down near things and watch where the loader and the back of the tractor swing.'); bumpSound(); }
      T.v = 0; return true;
    }
  }
  for (const k of CONES) if (!k.hit && bodyCircles().some(([cx, cz]) => Math.hypot(cx - k.x, cz - k.z) < 1.2)) { k.hit = true; k.m.rotation.z = 1.4; mistake('HIT A CONE', 'Turn sooner and slower. The back wheels cut inside the front wheels.'); }
  // the loader frame against the wagon deck edge when the tines are below the deck
  const P = loaderPose(); const [fx, fz] = toWorld(P.px + 0.2, 0);
  if (inRect({ x0: WAGON.x0, x1: WAGON.x1, z0: WAGON.z0, z1: WAGON.z1 }, fx, fz) && P.low + T.y < WAGON.y - 0.05 && T.v > 0) { T.v = 0; msg('Raise the bale over the deck first', 1.5); return true; }
  return false;
}
// a held bale can't go through the wagon deck, the top of a bale, or the feeder rail: raise it first
function positionHeld() {
  const b = T.bale; if (!b) return; const P = loaderPose(), c = T.curl * DEG, dx = Math.cos(c), dy = Math.sin(c), [u, v] = T.hc;
  const [wx, wz] = toWorld(P.px + u * dx - v * dy, T.hz); b.x = wx; b.z = wz; b.y = T.y + P.py + u * dy + v * dx;
}
function baleBlocked() {
  const b = T.bale; if (!b) return false; const bot = baleBottom();
  // bl11: against the feeder ring's posts (whichever way round the bale is held)
  if (Math.hypot(b.x - FEEDER.x, b.z - FEEDER.z) < FEEDER.r + 1.1 && bot < FEEDER.h + 0.05) { const hp = heldPose(); for (const p of POSTS) if (p[5] === 'feeder') { const h = postHit(hp, p[0], p[1], p[2], p[3], p[4]); if (h && h.d > 0.01) { baleBlocked.why = 'Lift the bale over the feeder rail (about 1.15 m)'; return true; } } }
  if (overSupport(b) && bot < supportGap(b) - 0.05) { baleBlocked.why = 'Raise the bale above it first'; return true; }
  return false;
}
function worker(dt) {
  if (!WK.on) return; WK.g.visible = true;
  const tgt = WK.path[WK.k], dx = tgt[0] - WK.x, dz = tgt[1] - WK.z, d = Math.hypot(dx, dz);
  const close = Math.hypot(WK.x - T.x, WK.z - T.z);
  if (close < 4) { const ax = WK.x - T.x, az = WK.z - T.z; WK.x += ax / close * 1.4 * dt; WK.z += az / close * 1.4 * dt; WK.g.rotation.y = -Math.atan2(az, ax) + Math.PI / 2; }   // the tractor is right there: they step back
  else if (d < 0.3) WK.k = (WK.k + 1) % WK.path.length; else { WK.x += dx / d * 1.1 * dt; WK.z += dz / d * 1.1 * dt; WK.g.rotation.y = -Math.atan2(dz, dx) + Math.PI / 2; }
  WK.g.position.set(WK.x, ground(WK.x, WK.z), WK.z);
  if (close < 2.2 && Math.abs(T.v) > 0.3) { T.v = 0; mistake('NEARLY HIT THE FARM HAND', 'Always know where people are. Stop and let them get well clear before you move.'); }
}

// ---------- pose the meshes ----------
function updateTractor(dt) {
  const R = TR.root;
  R.position.set(T.x, T.y + (T.tipped ? Math.sin(Math.abs(T.roll)) * 0.9 : 0), T.z); R.rotation.set(T.roll, -T.h, T.pitch, 'YZX');
  TR.boom.rotation.z = T.boom;
  TR.att.rotation.z = T.curl * DEG - T.boom;
  TR.clamp.rotation.z = T.clampAng;
  { // clamp cylinder: from a lug low on the back of the frame to the clamp's rear cross tube
    const c = Math.cos(T.clampAng), s = Math.sin(T.clampAng), mx = CL_PTS[1][0] * 0.55, my = CL_PTS[1][1] * 0.55;
    const ax = -0.12, ay = 0.1, bx = CL_P[0] + mx * c - my * s, by = CL_P[1] + mx * s + my * c;
    TR.clampCyl.scale.x = Math.hypot(bx - ax, by - ay); TR.clampCyl.position.set((ax + bx) / 2, (ay + by) / 2, 0.3); TR.clampCyl.rotation.z = Math.atan2(by - ay, bx - ax); }
  const P = loaderPose();
  TR.cyl.forEach((m) => { const ax = 0.6, ay = 1.0, bx = TOWER[0] + 1.1 * Math.cos(T.boom), by = TOWER[1] + 1.1 * Math.sin(T.boom); const L2 = Math.hypot(bx - ax, by - ay); m.scale.x = L2; m.position.set((ax + bx) / 2, (ay + by) / 2, m.position.z); m.rotation.z = Math.atan2(by - ay, bx - ax); });
  for (const w of TR.wheels) { if (w.front) w.piv.rotation.y = -T.steer; w.t.rotation.y -= T.v * dt / w.r; }
  TR.wheel.rotation.x = T.steer * 4;
  TR.shuttle.rotation.z = -T.shut * 0.35;
  TR.joy.rotation.set(I.jx * 0.35, 0, -I.jy * 0.35);
  // joystick picture on screen
  const k = $('joyKnob'); k.style.left = 'calc(50% + ' + (I.jx * 34).toFixed(1) + '%)'; k.style.top = 'calc(50% + ' + (I.jy * 34).toFixed(1) + '%)';
  $('steerKnob').style.left = 'calc(50% + ' + (I.st * 38).toFixed(1) + '%)';
}

// ---------- camera: cab or chase ----------
let viewMode = 'cab', camSnap = true, vocabView = false;
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
// bl2: four views - CAB, CHASE, SIDE (level with the loader, looking across at the tines and the bale) and BIRD'S-EYE
const VIEWS = ['cab', 'chase', 'side', 'bird'], VIEWN = { cab: 'CAB', chase: 'CHASE', side: 'SIDE', bird: '<span class="long">BIRD\'S-EYE</span><span class="short">BIRD</span>' };
function setView(v) {
  viewMode = v; $('viewBtn').innerHTML = 'VIEW: ' + VIEWN[v] + '<kbd>V</kbd>'; camSnap = true;
  document.body.classList.toggle('sideView', v === 'side'); camTouched();
}
function cycleView() { setView(VIEWS[(VIEWS.indexOf(viewMode) + 1) % VIEWS.length]); }
function updateCamera(dt) {
  const c = Math.cos(T.h), s = Math.sin(T.h);
  camera.up.set(0, 1, 0);
  if (WALK.on) { walkCamera(); return; }
  if (vocabView) {
    setFov(70); const [x, z] = toWorld(1.3, 0); camera.position.set(x - s * 9 + c * 3, T.y + 4.2, z + c * 9 + s * 3); camera.lookAt(x, T.y + 1.6, z); return;
  }
  setFov(viewMode === 'cab' ? 70 / CAMU.cab.zoom : 70);
  camera.up.set(0, 1, 0);
  if (viewMode === 'cab') {
    TR.root.updateMatrixWorld(); const p = new THREE.Vector3(); TR.cab.getWorldPosition(p);
    camera.position.copy(p);
    const a = T.h + T.look + CAMU.cab.yaw, P = loaderPose();
    const down = 0.14 - (P.py > 2.6 ? 0.1 : 0);
    const el = Math.atan(-down + Math.sin(T.pitch)) + CAMU.cab.pitch, ce = Math.cos(el);
    camera.lookAt(p.x + Math.cos(a) * ce * 10, p.y + Math.sin(el) * 10, p.z + Math.sin(a) * ce * 10);
    return;
  }
  const P = loaderPose(), look = new THREE.Vector3(), want = new THREE.Vector3();
  if (viewMode === 'bird') {
    // straight down from above, the front of the tractor at the top of the screen
    const B = CAMU.bird, [x, z] = toWorld(P.px - 0.3, 0);
    look.set(x, T.y, z); want.set(x, T.y + B.dist, z);
    const a = T.h + B.yaw; camera.up.set(Math.cos(a), 0, Math.sin(a));
  } else {
    let a, el, d;
    if (viewMode === 'side') {
      // beside the loader, level with it, looking across at the tines and the bale
      const S = CAMU.side, [x, z] = toWorld(P.px + 0.8, 0);
      look.set(x, T.y + clamp(Math.max(P.py, P.ty) + 0.5, 0.8, 4), z);
      a = T.h + S.side * Math.PI / 2 + Math.PI + S.yaw; el = S.elev; d = S.dist;   // a = the way the camera looks
    } else {
      // chase: circle a point just in front of the tractor
      const CH = CAMU.chase; a = T.h + T.look * 1.5 + CH.yaw; el = CH.elev; d = CH.dist;
      look.set(T.x + c * 3, T.y + 1.6, T.z + s * 3);
    }
    const place = (dd) => { const hz = dd * Math.cos(el); want.set(look.x - Math.cos(a) * hz, look.y + dd * Math.sin(el), look.z - Math.sin(a) * hz); };
    place(d);
    // never inside the tractor or the loader: move back along the same line until the camera is clear
    for (let k = 0; k < 300 && camInsideTractor(want); k++) { d += 0.1; place(d); }
  }
  want.y = Math.max(want.y, ground(want.x, want.z) + 0.5);   // never under the ground
  if (camSnap || camSnapUser || viewMode !== 'chase') { camPos.copy(want); camLook.copy(look); camSnap = false; camSnapUser = false; } else { camPos.lerp(want, Math.min(1, dt * 4)); camLook.lerp(look, Math.min(1, dt * 6)); }
  camera.position.copy(camPos); camera.lookAt(camLook);
}
function camInsideTractor(p) {
  const [lx, lz] = toLocal(p.x, p.z), ly = p.y - T.y, P = loaderPose();
  if (lx > -1.8 && lx < 3.5 && Math.abs(lz) < 1.3 && ly < 3.5) return true;                       // body, cab, wheels, front weights
  if (lx >= 3.5 && lx < P.px + 1.7 && Math.abs(lz) < 1.0 && ly < Math.max(P.py, P.ty) + 2.0) return true;   // loader + grapple (+ bale)
  return false;
}
function setFov(f) { if (Math.abs(camera.fov - f) > 1e-3) { camera.fov = f; camera.updateProjectionMatrix(); } }

// ---------- bl2: camera zoom and move (wheel / pinch / drag / double-tap), remembered per view ----------
const CAM0 = { cab: { yaw: 0, pitch: 0, zoom: 1 }, chase: { yaw: 0, elev: Math.atan2(3.2, 8.5), dist: Math.hypot(3.2, 8.5) },
  side: { yaw: 0, elev: 6 * DEG, dist: 6.5, side: -1 }, bird: { yaw: 0, dist: 13 } };
const CAMU = { cab: { ...CAM0.cab }, chase: { ...CAM0.chase }, side: { ...CAM0.side }, bird: { ...CAM0.bird }, t: -9 };
try { const sv = JSON.parse(localStorage.getItem('baleReadyCam') || '{}'); for (const k in CAM0) if (sv[k]) for (const f in CAM0[k]) if (typeof sv[k][f] === 'number' && isFinite(sv[k][f])) CAMU[k][f] = sv[k][f]; } catch (e) { }
let camSnapUser = false, camSaveT = 0;
function camChanged(v) { const a = CAMU[v], b = CAM0[v]; return Object.keys(b).some(f => f !== 'side' && Math.abs(a[f] - b[f]) > 1e-3); }
function camTouched() {
  CAMU.t = now; const el = $('camReset'); if (el) el.hidden = !(camChanged(viewMode)) || WALK.on;
  clearTimeout(camSaveT); camSaveT = setTimeout(() => { try { const o = {}; for (const k in CAM0) o[k] = CAMU[k]; localStorage.setItem('baleReadyCam', JSON.stringify(o)); } catch (e) { } }, 400);
}
function camZoom(f) {   // f > 1 = zoom in (closer)
  if (WALK.on) { WALK.r = clamp(WALK.r / f, WALK_RMIN, WALK_RMAX); return; }
  const v = viewMode;
  if (v === 'cab') CAMU.cab.zoom = clamp(CAMU.cab.zoom * f, 1, 3.5);
  else if (v === 'chase') CAMU.chase.dist = clamp(CAMU.chase.dist / f, 3.5, 30);
  else if (v === 'side') CAMU.side.dist = clamp(CAMU.side.dist / f, 2.5, 25);
  else CAMU.bird.dist = clamp(CAMU.bird.dist / f, 5, 45);
  camSnapUser = true; camTouched();
}
function camMove(dx, dy) {   // screen pixels dragged
  if (WALK.on) { WALK.a += dx * 0.006; WALK.pitch = clamp(WALK.pitch - dy * 0.004, -0.5, 0.8); return; }
  const v = viewMode;
  if (v === 'cab') { const k = 0.0045 / CAMU.cab.zoom; CAMU.cab.yaw = clamp(CAMU.cab.yaw - dx * k, -150 * DEG, 150 * DEG); CAMU.cab.pitch = clamp(CAMU.cab.pitch + dy * k, -50 * DEG, 50 * DEG); }
  else if (v === 'chase') { CAMU.chase.yaw -= dx * 0.006; CAMU.chase.elev = clamp(CAMU.chase.elev + dy * 0.005, 2 * DEG, 80 * DEG); }
  else if (v === 'side') { CAMU.side.yaw = clamp(CAMU.side.yaw - dx * 0.005, -70 * DEG, 70 * DEG); CAMU.side.elev = clamp(CAMU.side.elev + dy * 0.004, -5 * DEG, 70 * DEG); }
  else CAMU.bird.yaw -= dx * 0.006;
  camSnapUser = true; camTouched();
}
function swapSide() { CAMU.side.side = -CAMU.side.side; if (viewMode !== 'side') setView('side'); camSnapUser = true; camTouched(); msg('Side view: ' + (CAMU.side.side < 0 ? 'LEFT' : 'RIGHT') + ' side', 1.2); }
function camReset() { const sd = CAMU.side.side; CAMU[viewMode] = { ...CAM0[viewMode] }; CAMU.side.side = sd; camSnap = true; camTouched(); msg('View reset', 1); }
{
  const el = $('view'), ptr = new Map(); let pinch0 = 0, lastTap = { t: 0, x: 0, y: 0 }, moved = 0;
  const pd = () => { const [a, b] = [...ptr.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  el.addEventListener('pointerdown', (e) => {
    if (VOC.on && !WALK.on) return;
    e.preventDefault(); startAudio(); try { el.setPointerCapture(e.pointerId); } catch (er) { }
    ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptr.size === 2) pinch0 = pd();
    if (ptr.size === 1) {
      const t = performance.now();
      if (t - lastTap.t < 380 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 40 && !WALK.on) { camReset(); lastTap.t = 0; }
      else lastTap = { t, x: e.clientX, y: e.clientY };
      moved = 0;
    } else lastTap.t = 0;
  });
  el.addEventListener('pointermove', (e) => {
    const p = ptr.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (ptr.size >= 2) { const d = pd(); if (pinch0 > 10 && d > 10) camZoom(d / pinch0); pinch0 = d; }
    else { moved += Math.abs(dx) + Math.abs(dy); if (moved > 30) lastTap.t = 0; camMove(dx, dy); }
  });
  const up = (e) => { ptr.delete(e.pointerId); if (ptr.size < 2) pinch0 = 0; };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
  el.addEventListener('wheel', (e) => { e.preventDefault(); const dy = e.deltaMode === 1 ? e.deltaY * 30 : e.deltaY; camZoom(Math.exp(-clamp(dy, -200, 200) * 0.0015)); }, { passive: false });
  $('camReset').onclick = () => camReset();
  $('sideSwap').onclick = () => swapSide();
}

// ---------- bl2: WALK-AROUND (same idea as the haul truck): you on the ground at 1.7 m, walking round the tractor ----------
const WALK_RMIN = 4.2, WALK_RMAX = 16;
const WALK = { on: false, a: 0.35, r: 7, pitch: 0, checks: [], prevView: 'cab', auto: 0 };
const WALK_CHECKS = [
  { a: 0, name: 'Front: grille, headlights, front weights', fact: 'The front weights (iron "suitcase" weights) help the front tires grip and steer. With a loader, the heavy job of balancing a bale is done by the ballast on the BACK.' },
  { a: 0.75, name: 'Bale grapple: tines and top clamp', fact: 'Sized for 4x5 round bales (1.2 m wide, 1.5 m across). The 4 flat steel tines slide in under the bale (low, or through its middle, from the round side or the flat end), and the top clamp comes down on the top-front of it, so the bale can\'t roll back down the loader arms onto the cab.' },
  { a: 1.55, name: 'Loader arms and hydraulic cylinders', fact: 'Oil pushed at very high pressure (about 200 times the air pressure in a car tire) moves the cylinders. Never check for a leak with your hand: a pinhole jet of oil can go through skin.' },
  { a: 2.35, name: 'Cab, ROPS and seatbelt', fact: 'The ROPS (Roll-Over Protective Structure) is the strong frame around the seat. It only protects you if the seatbelt keeps you inside it.' },
  { a: Math.PI, name: 'Back: ballast, 3-point hitch, PTO', fact: 'The PTO shaft can spin 540 times a minute. It can grab a sleeve or a drawstring in a split second: stay away while it turns.' },
  { a: 4.0, name: 'Big rear tires', fact: 'The rear tires are about 1.7 m tall, taller than most Grade 10 students. They push the tractor; the small front tires steer.' },
  { a: 5.3, name: 'Front axle and front tires', fact: 'The front axle swings on a pin in the middle, so all four tires stay on the ground on bumpy fields.' },
];
const angWrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
function walkStart() {
  if (WALK.on) return; if (!L.on) return;
  WALK.on = true; WALK.prevView = viewMode; WALK.pitch = 0; WALK.r = clamp(WALK.r, WALK_RMIN, WALK_RMAX);
  document.body.classList.add('walking'); $('walkBar').hidden = false; $('walkBtn').classList.add('on');
  // bl8: the labels follow the VOCAB button (on / off) in the walk-around too. The first walk-around starts with them ON
  // (unless VOCAB was already pressed); after that the student's choice carries between the walk-around and driving.
  if (!VOC.touched && !VOC.on) VOC.on = true;
  setVocabUI(); walkInfo(); camTouched(); audioQuiet();
}
function walkStop() {
  if (!WALK.on) return; WALK.on = false;
  document.body.classList.remove('walking'); $('walkBar').hidden = true; $('walkBtn').classList.remove('on');
  setView(WALK.prevView); setVocabUI();   // bl8: VOCAB stays as the student left it
}
function walkInfo() { $('walkCount').textContent = WALK.checks.length + ' of ' + WALK_CHECKS.length + ' parts checked'; }
function walkTick(dt) {
  if (!WALK.on) return;
  const k = (c) => keys.has(c);
  let turn = (k('KeyA') || k('ArrowLeft') ? 1 : 0) - (k('KeyD') || k('ArrowRight') ? 1 : 0) - (TOUCH.st || 0) + WALK.auto;
  WALK.a = (WALK.a + turn * 0.6 * dt + Math.PI * 2) % (Math.PI * 2);
  const io = (k('KeyW') || k('ArrowUp') ? -1 : 0) + (k('KeyS') || k('ArrowDown') ? 1 : 0);
  WALK.r = clamp(WALK.r + io * 4 * dt, WALK_RMIN, WALK_RMAX);
  for (let i = 0; i < WALK_CHECKS.length; i++) {
    if (WALK.checks.includes(i)) continue;
    if (Math.abs(angWrap(WALK.a - WALK_CHECKS[i].a)) < 0.3 && WALK.r < 11) {
      WALK.checks.push(i); const c = WALK_CHECKS[i];
      tip('✔ ' + c.name + ' (' + WALK.checks.length + ' of ' + WALK_CHECKS.length + ')', c.fact); tipT = 9; tickSound(); walkInfo();
      if (WALK.checks.length >= WALK_CHECKS.length) msg('Walk-around done! Press DONE to get back to driving.', 3.5);
    }
  }
}
function walkCamera() {
  setFov(70); camera.up.set(0, 1, 0);
  const cx = 1.6, want = new THREE.Vector3();
  let r = WALK.r;
  const place = (rr) => { const [x, z] = toWorld(cx + Math.cos(WALK.a) * rr * 1.15, -Math.sin(WALK.a) * rr); want.set(x, ground(x, z) + 1.7, z); };
  place(r); for (let k = 0; k < 200 && camInsideTractor(want); k++) { r += 0.1; place(r); }
  camera.position.copy(want);
  const [tx, tz] = toWorld(cx, 0);
  camera.lookAt(tx, T.y + 1.3 + WALK.pitch * r * 0.6, tz);
}
$('walkBtn').onclick = () => WALK.on ? walkStop() : walkStart();
$('walkDone').onclick = () => walkStop();
$('startWalk').onclick = () => { startAudio(); const v = VOC.on || !VOC.touched; startLesson(pendingLesson); VOC.on = v; walkStart(); };   // bl8: keep the student's VOCAB choice

// ---------- dash and messages ----------
let uiT = 0;
function updateUI(dt) {
  if (minusT > 0 && (minusT -= dt) <= 0) $('minus').hidden = true;
  if (tipT > 0 && (tipT -= dt) <= 0) $('tipBox').hidden = true;
  if (msgT > 0 && (msgT -= dt) <= 0) $('msg').hidden = true;
  if (sparkT > 0) { sparkT -= dt; scene.background.setHex(Math.random() < 0.5 ? 0xffffff : 0xa9cdeb); if (sparkT <= 0) scene.background.setHex(0xa9cdeb); }
  showRing(L.on && !L.done ? curRing() : null);
  $('warnBox').hidden = !(T.risk > 0.75 && !T.tipped);
  if ((uiT += dt) < 0.08) return; uiT = 0;
  const kmh = Math.abs(T.v) * 3.6, th = tineH();
  $('dSpd').textContent = kmh.toFixed(0);
  $('dShut').textContent = T.shut === 1 ? 'F' : T.shut === -1 ? 'R' : 'N'; $('dShut').className = 'big ' + (T.shut === -1 ? 'warn' : T.shut === 1 ? 'ok' : 'dim');
  $('dBelt').textContent = T.belt ? 'BELT ON' : 'BELT OFF'; $('dBelt').className = T.belt ? 'ok' : 'bad';
  $('dPark').textContent = T.park ? 'PARK BRAKE' : 'park off'; $('dPark').className = T.park ? 'warn' : 'dim';
  const s = L.steps[L.step], tg = s && s.tgt;
  $('dH').textContent = th.toFixed(1) + ' m'; $('dH').className = tg ? (Math.abs(th - tg[0]) < 0.2 ? 'ok' : 'warn') : '';
  $('dA').textContent = Math.round(T.curl) + '°' + (T.curl > 3 ? ' back' : T.curl < -3 ? ' dump' : ' level'); $('dA').className = tg ? (Math.abs(T.curl - tg[1]) < 5 ? 'ok' : 'warn') : '';
  $('dC').textContent = T.clamp ? 'CLOSED' : 'OPEN'; $('dC').className = T.clamp ? 'ok' : 'dim';
  $('clampBtn').classList.toggle('on', T.clamp);
  const r = clamp(T.risk, 0, 1);
  $('stabFill').style.width = (r * 100).toFixed(0) + '%'; $('stabFill').style.background = r > 0.75 ? '#ff5a4a' : r > 0.5 ? '#ffb020' : '#4dff66';
  $('dStab').textContent = r > 0.75 ? 'DANGER' : r > 0.5 ? 'CAREFUL' : 'OK'; $('dStab').className = r > 0.75 ? 'bad' : r > 0.5 ? 'warn' : 'ok';
  $('miniDash').textContent = kmh.toFixed(0) + ' km/h · ' + $('dShut').textContent + ' · ' + (T.belt ? 'belt ✓' : 'BELT ✗') + ' · tines ' + th.toFixed(1) + ' m ' + Math.round(T.curl) + '° · clamp ' + (T.clamp ? '✓' : 'open') + (T.park ? ' · PARK' : '');
  $('tBelt').classList.toggle('on', T.belt); $('tPark').classList.toggle('on', T.park); $('tShut').textContent = 'SHUTTLE ' + $('dShut').textContent;
  if (VOC.on) placeVocab();
  readoutTick(); angTick();
}

// ---------- VOCAB: names of the parts ----------
const VOC = { on: false, touched: false, els: [] };
const VOCAB = [
  ['Loader boom', 'The two long arms that lift the attachment up and down.', () => TR.boom, [1.6, 0.25, 0.62]],
  ['Hydraulic cylinders', 'Oil under pressure pushes these rods out to lift the boom, tilt the attachment and close the clamp.', () => TR.cyl[0], [0, 0.1, 0]],
  ['Bale grapple (attachment)', 'The tool on the front of the loader for round bales: tines + top clamp. Farmers buy (or build) one to fit their bales: this one is sized for standard 4x5 round bales (1.2 m wide, 1.5 m across): 1.5 m wide, 1.25 m tines. It picks a bale up from its ROUND side or its FLAT END. Swaps with a bucket or pallet forks.', () => TR.att, [0.15, 0.62, -0.75]],
  ['Grapple tines', 'The long steel tines. Keep them LEVEL: they slide in LOW under the bottom of the bale, or through its MIDDLE (not higher), from its round side or its flat end.', () => TR.tineMid, [0, 0, 0]],
  ['Top clamp', 'Closes down on the top-front of the bale so it can\'t roll off or back down the arms. Close it BEFORE you lift.', () => TR.clamp, [0.85, 1.08, 0.5]],
  ['Quick-attach', 'The plate that lets you change attachments quickly. Make sure its pins are locked!', () => TR.qa, [0, -0.1, -0.7]],
  ['ROPS', 'Roll-Over Protective Structure: the strong frame over the seat. With the seatbelt on, it keeps you alive in a rollover.', () => TR.rops, [0, 0.1, 0]],
  ['Counterweight / ballast', 'Weight on the back that balances the loader and the bale so the back wheels stay down.', () => TR.ballast, [0, 0.3, 0]],
  ['3-point hitch', 'The three arms on the back that lift and carry implements (a mower, a bale spear).', () => TR.ballast, [0.1, -0.4, 0.5]],
  ['PTO', 'Power Take-Off: a spinning shaft that powers implements. Never go near it while it turns.', () => TR.pto, [-0.1, 0, 0]],
  ['Shuttle lever', 'Picks the direction: F forward, N neutral, R reverse. Stop before you shuttle.', () => TR.shuttle, [0, 0.25, 0]],
  ['Cab', 'Where the driver sits: seat, steering wheel, shuttle lever, loader joystick. Glass all round so you can see the loader.', () => TR.cab, [0, 0.2, 0]],
  ['Hood (engine)', 'The diesel engine is under here. It also drives the hydraulic pump that moves the loader.', () => TR.root, [1.6, 1.62, 0]],
  ['Grille and headlights', 'Air for the radiator comes in through the grille. Headlights for early mornings and late evenings at harvest.', () => TR.grille, [0.06, 0.32, 0]],
  ['Front weights', 'Iron "suitcase" weights. They keep the front tires gripping so the tractor steers.', () => TR.fw, [0.1, 0.2, 0]],
  ['Front axle', 'Swings on a pin in the middle so all four tires stay on bumpy ground. The front tires steer.', () => TR.axle, [0, -0.05, -0.75]],
  ['Rear tire', 'The big tires that push the tractor. Bar treads (lugs) grip soft ground.', () => TR.wheels[0].piv, [0, 0.9, 0.25]],
  ['Joystick (in the cab)', 'Runs the loader: forward lower, back raise, left curl, right dump. A button closes the clamp.', () => TR.joy, [0, 0.3, 0]],
];
function buildVocab() {
  const lay = $('vocabLayer'); lay.innerHTML = ''; VOC.els = [];
  for (const [name, what, obj, off] of VOCAB) {
    const d = document.createElement('div'); d.className = 'vl'; d.textContent = name;
    d.onclick = () => { $('gloss').innerHTML = '<b></b> <span></span>'; $('gloss').firstChild.textContent = name + ':'; $('gloss').lastChild.textContent = what; };
    lay.appendChild(d); VOC.els.push([d, obj, off]);
  }
  if (WALK.on) { placeVocab(); return; }
  const j = document.createElement('div'); j.className = 'vl'; j.textContent = 'Loader joystick (screen)';
  j.onclick = () => { $('gloss').textContent = 'The picture of the loader joystick: it moves when you use I, K, J, L, the right stick, or drag it on a phone.'; };
  const r = $('joy').getBoundingClientRect(); j.style.left = (r.left + r.width / 2) + 'px'; j.style.top = (r.top - 4) + 'px'; lay.appendChild(j);
  placeVocab();
}
const vtmp = new THREE.Vector3();
function placeVocab() {
  TR.root.updateMatrixWorld(); camera.updateMatrixWorld();
  for (const [d, obj, off] of VOC.els) {
    vtmp.set(off[0], off[1], off[2]); obj().localToWorld(vtmp);
    // bl2 walk-around: only the parts on the side you are looking at (not the ones hidden behind the tractor)
    const far = WALK.on && vtmp.distanceTo(camera.position) > Math.hypot(...toWorld(1.6, 0).map((v, i) => v - (i ? camera.position.z : camera.position.x))) + 0.6;
    vtmp.project(camera);
    d._x = (vtmp.x + 1) / 2 * innerWidth; d._y = (1 - vtmp.y) / 2 * innerHeight; d.hidden = vtmp.z > 1 || far;
  }
  // keep labels from sitting on top of each other: push a label up until it is clear of the ones already placed
  const placed = [];
  for (const [d] of [...VOC.els].sort((a, b) => b[0]._y - a[0]._y)) {
    const w = d.offsetWidth || 120, h = (d.offsetHeight || 18) + 2; let y = d._y;
    for (let k = 0; k < 12 && placed.some(r => Math.abs(r.x - d._x) < (r.w + w) / 2 && Math.abs(r.y - y) < h); k++) y -= h;
    placed.push({ x: d._x, y, w }); d.style.left = d._x.toFixed(0) + 'px'; d.style.top = y.toFixed(0) + 'px';
  }
}
// bl8 (Rory, Dec 4 2026: "I'm doing a walk around on the farm loader and the vocabulary doesn't toggle off, so I would like it
// to toggle on and off. So you could go around the loader with the vocabulary on or have it off as well."): one VOCAB setting
// for driving AND the walk-around; the button says VOCAB ON / VOCAB OFF.
function setVocabUI() {
  vocabView = VOC.on; camSnap = true;
  const b = $('vocabBtn'); b.classList.toggle('on', VOC.on); b.innerHTML = 'VOCAB <b class="vs">' + (VOC.on ? 'ON' : 'OFF') + '</b><kbd>G</kbd>';
  b.setAttribute('aria-pressed', VOC.on ? 'true' : 'false');
  $('vocabLayer').hidden = !VOC.on; $('gloss').hidden = !VOC.on;
  document.body.classList.toggle('vocabOn', VOC.on);
  if (VOC.on) {
    $('gloss').textContent = WALK.on ? 'Walk around the tractor. Tap a yellow label to read what the part does. Press VOCAB to hide the names.'
      : 'Tap a yellow label to read what the part does. Press VOCAB again to go back.';
    updateCamera(0); buildVocab();
  }
}
function toggleVocab() { VOC.on = !VOC.on; VOC.touched = true; setVocabUI(); }
$('vocabBtn').onclick = () => toggleVocab();
$('viewBtn').onclick = () => cycleView();
addEventListener('resize', () => { if (VOC.on) buildVocab(); });
$('keysBtn').onclick = () => { $('setPanel').hidden = false; $('setBtn').classList.add('on'); const k = document.querySelector('#setPanel .keys'); if (k) k.scrollIntoView({ block: 'center' }); };

// ---------- sound (with the hush when the page is hidden) ----------
const AU = { ctx: null };
function startAudio() {
  if (AU.ctx && AU.ctx.state === 'suspended') audioResume();
  if (AU.ctx || SET.sound !== 'on' || document.hidden) return;
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(); AU.ctx = c;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500;
    AU.eng = c.createGain(); AU.eng.gain.value = 0; lp.connect(AU.eng); AU.eng.connect(c.destination);
    AU.o1 = c.createOscillator(); AU.o1.type = 'sawtooth'; AU.o1.frequency.value = 38; AU.o1.connect(lp); AU.o1.start();   // diesel rumble
    AU.hg = c.createGain(); AU.hg.gain.value = 0; AU.hg.connect(c.destination);
    AU.o2 = c.createOscillator(); AU.o2.type = 'triangle'; AU.o2.frequency.value = 190; AU.o2.connect(AU.hg); AU.o2.start();  // hydraulic whine
  } catch (e) { AU.ctx = null; }
}
function audioQuiet() { if (!AU.ctx) return; try { AU.eng.gain.value = 0; AU.hg.gain.value = 0; } catch (e) { } }
function audioStop(close) {
  const c = AU.ctx; if (!c) return; audioQuiet();
  if (close) { try { AU.o1.stop(); AU.o2.stop(); } catch (e) { } try { c.close(); } catch (e) { } AU.ctx = null; }
  else if (c.state === 'running') c.suspend().catch(() => { });
}
function audioResume() { if (AU.ctx && !document.hidden && AU.ctx.state === 'suspended') AU.ctx.resume().catch(() => { }); }
document.addEventListener('visibilitychange', () => { if (document.hidden) audioStop(false); else audioResume(); });
addEventListener('pagehide', () => audioStop(true));
addEventListener('beforeunload', () => audioStop(true));
document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('a[href]')) audioStop(true); });
function soundTick() {
  if (!AU.ctx || document.hidden || AU.ctx.state !== 'running') return;
  const run = L.on && !L.done && !paused && SET.sound === 'on' && !T.tipped, t = AU.ctx.currentTime;
  AU.eng.gain.setTargetAtTime(run ? 0.05 + 0.05 * I.thr : 0, t, 0.1);
  AU.o1.frequency.setTargetAtTime(34 + 30 * I.thr + 4 * Math.abs(T.v), t, 0.2);
  AU.hg.gain.setTargetAtTime(run && T.hyd ? 0.015 : 0, t, 0.05);
}
function beep(f, t0, dur, vol = 0.05, type = 'square') {
  const a = AU.ctx; if (!a || SET.sound !== 'on' || document.hidden) return;
  const o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.value = f; g.gain.value = vol; o.connect(g); g.connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur);
}
const clickSound = () => beep(1600, 0, 0.02, 0.03);
const tickSound = () => { beep(660, 0, 0.08, 0.04, 'sine'); beep(990, 0.09, 0.1, 0.04, 'sine'); };
const bumpSound = () => beep(70, 0, 0.3, 0.15, 'sawtooth');
const thudSound = () => beep(55, 0, 0.2, 0.15, 'sine');
const hydSound = () => beep(240, 0, 0.25, 0.02, 'triangle');
const hornSound = () => { beep(330, 0, 0.45, 0.06, 'square'); beep(415, 0, 0.45, 0.04, 'square'); };

// ---------- settings panel ----------
function toggleSettings() { const p = $('setPanel'); p.hidden = !p.hidden; $('setBtn').classList.toggle('on', !p.hidden); }
$('setBtn').onclick = (e) => { e.stopPropagation(); toggleSettings(); };
$('keysBtn').addEventListener('click', (e) => e.stopPropagation());
document.addEventListener('pointerdown', (e) => { const p = $('setPanel'); if (!p.hidden && !p.contains(e.target) && !e.target.closest('#setBtn') && !e.target.closest('#keysBtn')) { p.hidden = true; $('setBtn').classList.remove('on'); } });
function paintSet() {
  $('modeBtn').textContent = 'MODE: ' + (testMode() ? 'TEST' : 'PRACTICE'); $('modeBtn').classList.toggle('on', testMode());
  $('soundBtn').textContent = 'SOUND: ' + (SET.sound === 'on' ? 'ON' : 'OFF');
}
$('modeBtn').onclick = () => { SET.mode = testMode() ? 'practice' : 'test'; saveSet(); paintSet(); showScore(); msg('Mode: ' + SET.mode.toUpperCase() + '. Restart the lesson for a fresh score.', 2.5); };
$('soundBtn').onclick = () => { SET.sound = SET.sound === 'on' ? 'off' : 'on'; saveSet(); paintSet(); if (SET.sound === 'on') startAudio(); else audioQuiet(); };
$('pauseBtn').onclick = () => togglePause();
$('buildShow').textContent = BUILD;

// ==========================================================
//  bl2 DRIVING AIDS: bale distance readout, see-through grapple, spotter, bird's-eye inset, overhead sun + shadows
// ==========================================================
// the bale you are heading for: the closest one in front of the grapple (null when you are carrying one)
function nearBale() {
  if (T.bale) return null;
  const P = loaderPose(); let best = null, bs = 1e9;
  for (const b of BALES) {
    if (b.st === 'held') continue;
    const ti = tineInfo(b, P);
    if (ti.u < 0.3 || ti.u > 30 || Math.abs(ti.lz) > 4) continue;
    const score = ti.gap + Math.abs(ti.lz) * 3;
    if (score < bs) { bs = score; best = { b, ti }; }
  }
  if (!best) return null;
  const { b, ti } = best, g = ground(b.x, b.z), ph = P.py + T.y - g, by = b.y - g;
  const tipGap = ti.ins > -9 ? -ti.ins : ti.u - BR - (0.12 + TINE);
  return { id: b.id, gap: Math.max(0, ti.gap), tipGap, ins: Math.max(0, ti.ins), lz: ti.lz, rel: ti.rel, tineAbove: ph - 0.03 - by, highOK: ph <= by + TINE_HIGH, levelOK: Math.abs(T.curl) <= 22, squareOK: squareOff(ti.rel) <= 20 * DEG, end: ti.end };
}

// ---------- the BALE distance readout (stands in for the two-eyed depth sense a real driver has) ----------
function readoutTick() {
  const show = SET.dist === 'on' && L.on && !L.done && !WALK.on && !VOC.on;
  const box = $('baleRead'); box.hidden = !show; if (!show) return;
  const set = (id, t, cls) => { const e = $(id); e.textContent = t; e.className = cls; };
  if (T.bale) {
    set('brD', 'Bale ON ' + (T.clamp && T.clampPos > 0.95 ? '· clamped ✓' : '· NOT clamped'), T.clamp && T.clampPos > 0.95 ? 'ok' : 'warn');
    set('brH', 'Bottom ' + Math.max(0, baleBottom()).toFixed(1) + ' m up', baleBottom() < 1 ? 'ok' : 'warn'); set('brS', '', ''); return;
  }
  const n = nearBale();
  if (!n) { set('brD', 'Bale: none ahead', 'dim'); set('brH', '', ''); set('brS', '', ''); return; }
  const full = n.ins >= SPEAR_IN + 0.15;
  if (n.tipGap > 0) set('brD', 'Bale: ' + n.tipGap.toFixed(1) + ' m', n.tipGap < 1 ? 'warn' : '');
  else set('brD', 'Tines in: ' + n.ins.toFixed(1) + ' m' + (full ? ' ✓' : ''), full ? 'ok' : 'warn');
  if (!n.levelOK) set('brH', 'Height: tilt LEVEL (' + Math.round(T.curl) + '°)', 'bad');
  else if (!n.highOK) set('brH', 'Height: ▼ lower ' + Math.max(0.1, n.tineAbove + 0.03 - TINE_HIGH).toFixed(1) + ' m (to the middle or lower)', 'bad');
  else set('brH', 'Height: ' + (n.tineAbove < -0.45 ? 'LOW (under the bottom)' : 'MIDDLE of the bale') + ' ✓', 'ok');   // bl11: both work
  const sd = Math.abs(n.lz);
  set('brS', 'Side: ' + (sd < 0.05 ? 'centred' : (n.lz > 0 ? '▶ ' : '◀ ') + sd.toFixed(1) + ' m') + (n.squareOK ? (n.end ? ' · flat end' : '') : ' · turn square') + (sd <= 0.2 && n.squareOK ? ' ✓' : ''), sd <= 0.2 && n.squareOK ? 'ok' : sd <= 0.55 && n.squareOK ? 'warn' : 'bad');
}

// ---------- bl7: GRAPPLE ANGLE gauge (Rory, Dec 4 2026: "It's really hard to see the percent level on the bucket") ----------
// A side-view picture of the grapple that tilts with the real angle (tractor on the left, tines pointing right), a dashed
// LEVEL line, the angle in big digits, green within 5° of level, yellow to 15°, red past that. It pulses when the step
// asks for level tines, when you come up to a bale with the tines tilted, or right after a "make it level" message.
let angNagT = -9, angKey = '';
function angTick() {
  const box = $('angGauge'), show = L.on && !L.done && !WALK.on && !VOC.on;
  box.hidden = !show; if (!show) return;
  const s = L.steps[L.step], a = T.curl, aa = Math.abs(a), tg = s && s.tgt ? s.tgt[1] : (s && s.level ? 0 : null);
  const off = tg === null ? aa : Math.abs(a - tg), cls = off <= 5 ? 'g' : off <= 15 ? 'y' : 'r';
  const n = !T.bale && nearBale();
  const want = (s && s.level) || tg !== null || now - angNagT < 4 || (n && n.tipGap < 3);
  const pulse = want && off > 5;
  box.className = cls + (pulse ? ' pulse' : '');
  const key = Math.round(a * 2) + '|' + cls + '|' + tg + '|' + box.clientWidth + 'x' + box.clientHeight;
  if (key === angKey) return; angKey = key;
  const cv = $('angCv'), dpr = Math.min(2, window.devicePixelRatio || 1), W = box.clientWidth, H = box.clientHeight;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
  const col = cls === 'g' ? '#4dff66' : cls === 'y' ? '#ffc23a' : '#ff6b5e', small = H < 100;
  c.fillStyle = '#9fb8d8'; c.font = '900 ' + (small ? 9 : 11) + 'px system-ui, sans-serif'; c.textBaseline = 'top'; c.fillText('GRAPPLE ANGLE', 7, 5);
  // the picture (left half): pin at (px, py), tines point right; + angle = curled back = tips UP
  const px = W * 0.1, py = H * 0.6, Lt = W * 0.32, r = -a * DEG;
  c.setLineDash([4, 3]); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(4, py); c.lineTo(px + Lt * 1.15, py); c.stroke(); c.setLineDash([]);
  c.fillStyle = 'rgba(255,255,255,.6)'; c.font = '800 ' + (small ? 8 : 9) + 'px system-ui, sans-serif'; c.fillText('level', px + Lt * 0.55, py + 3);
  if (tg !== null && tg !== 0) { const rt = -tg * DEG; c.setLineDash([3, 3]); c.strokeStyle = '#ffd84a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(rt) * Lt * 1.1, py + Math.sin(rt) * Lt * 1.1); c.stroke(); c.setLineDash([]); }
  c.save(); c.translate(px, py); c.rotate(r); c.lineCap = 'round'; c.lineJoin = 'round';
  c.strokeStyle = '#f2c230'; c.lineWidth = small ? 3 : 4; c.beginPath(); c.moveTo(0, 2); c.lineTo(0, -Lt * 0.4); c.stroke();                 // back frame
  c.lineWidth = 2; c.beginPath(); c.moveTo(0, -Lt * 0.4); c.lineTo(-1, -Lt * 0.72); c.lineTo(Lt * 0.45, -Lt * 0.82); c.lineTo(Lt * 0.72, -Lt * 0.52); c.stroke();   // top clamp
  c.strokeStyle = col; c.lineWidth = small ? 4 : 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(Lt, 0); c.stroke();                            // tines
  c.restore();
  // the numbers (right half)
  const txt = (a > 0.5 ? '+' : a < -0.5 ? '−' : '') + Math.round(aa) + '°', R = W - 7;
  c.fillStyle = col; c.font = '900 ' + (small ? 24 : 34) + 'px system-ui, sans-serif'; c.textAlign = 'right'; c.textBaseline = 'alphabetic';
  c.fillText(txt, R, small ? 42 : 56);
  c.font = '900 ' + (small ? 10 : 12) + 'px system-ui, sans-serif';
  c.fillText(aa <= 5 ? 'LEVEL ✓' : a > 0 ? 'TIPS UP' : 'TIPS DOWN', R, small ? 56 : 72);
  c.font = '800 ' + (small ? 9 : 11) + 'px system-ui, sans-serif';
  if (tg !== null) { c.fillStyle = '#ffd84a'; c.fillText(tg === 0 ? 'want 0°' : 'target ' + tg + '°', R, small ? 70 : 88); }
  if (aa > 5 && (tg === null || tg === 0)) { c.fillStyle = '#e6eef8'; c.fillText(a > 0 ? 'DUMP ▶ (L)' : '◀ CURL (J)', R, H - 6); }
  c.textAlign = 'left';
}
// a thin LEVEL guide line beside the outer tines in the 3D view while you come up to a bale (green when they match it)
const LVL = (() => { const m = new THREE.LineBasicMaterial({ color: 0x4dff66, depthTest: false, transparent: true, opacity: 0.9 });
  const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, -0.55), new THREE.Vector3(1, 0, -0.55), new THREE.Vector3(0, 0, 0.55), new THREE.Vector3(1, 0, 0.55)]);
  const l = new THREE.LineSegments(g, m); l.renderOrder = 6; l.visible = false; TR.root.add(l); return l; })();
function levelLineTick() {
  const n = !T.bale && L.on && !WALK.on && !VOC.on && nearBale(); LVL.visible = !!(n && n.tipGap < 4);
  if (!LVL.visible) return;
  const P = loaderPose(), c = T.curl * DEG, x0 = P.px + 0.12 * Math.cos(c), y0 = P.py + 0.12 * Math.sin(c) - 0.03;
  LVL.position.set(x0, y0, 0); LVL.scale.set(TINE + 0.5, 1, 1);
  LVL.material.color.setHex(Math.abs(T.curl) <= 5 ? 0x4dff66 : Math.abs(T.curl) <= 15 ? 0xffc23a : 0xff6b5e);
}

// ---------- see-through grapple (AUTO = when you are close to a bale) ----------
const SEE = { mats: [], on: false };
{ const cache = new Map();
  TR.att.traverse(o => { if (!o.isMesh) return; let m = cache.get(o.material); if (!m) { m = o.material.clone(); m.transparent = true; cache.set(o.material, m); SEE.mats.push(m); } o.material = m; }); }
function cycleSee() { SET.see = SET.see === 'auto' ? 'on' : SET.see === 'on' ? 'off' : 'auto'; saveSet(); paintAids(); msg('See-through grapple: ' + SET.see.toUpperCase() + (SET.see === 'auto' ? ' (when you are close to a bale)' : ''), 1.6); }
function seeTick() {
  let on = SET.see === 'on';
  if (SET.see === 'auto') { const n = nearBale(); on = !!(T.bale || T.spearB || (n && n.tipGap < 2.5)); }
  if (on === SEE.on) return; SEE.on = on;
  for (const m of SEE.mats) { m.opacity = on ? 0.42 : 1; m.depthWrite = !on; m.needsUpdate = true; }
}

// ---------- the SPOTTER: a farm hand beside the bale giving hand signals (for young drivers) ----------
const SP = { g: new THREE.Group(), x: 0, z: 0, tx: 0, tz: 0, face: 0, sig: 'idle', arms: [], t: 0, label: null, lblTxt: '', tgt: null, on: false };
{ const g = SP.g; scene.add(g); g.visible = false;
  box(0.16, 0.8, 0.16, 0x23395d, 0, 0.4, -0.12, g); box(0.16, 0.8, 0.16, 0x23395d, 0, 0.4, 0.12, g);          // legs (jeans)
  box(0.3, 0.62, 0.46, 0x2b6cb0, 0, 1.12, 0, g); box(0.31, 0.4, 0.47, 0xc6f432, 0, 1.18, 0, g);               // shirt + hi-vis vest
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), mat(0xd9a77f)); hd.position.y = 1.6; g.add(hd);
  box(0.3, 0.07, 0.3, 0x7c2d12, 0.02, 1.72, 0, g); box(0.14, 0.03, 0.28, 0x7c2d12, 0.16, 1.69, 0, g);     // cap
  for (const z of [-0.29, 0.29]) {                                                                         // arms on shoulder pivots
    const sh = new THREE.Group(); sh.position.set(0, 1.4, z); sh.rotation.order = 'YZX'; g.add(sh);
    box(0.11, 0.62, 0.11, 0x2b6cb0, 0, -0.31, 0, sh); box(0.1, 0.14, 0.12, 0xd9a77f, 0, -0.68, 0, sh);      // sleeve + hand
    SP.arms.push(sh);
  }
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64; SP.cv = cv;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  SP.label = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true })); SP.label.scale.set(1.6, 0.4, 1); SP.label.position.y = 2.25; SP.label.renderOrder = 5; g.add(SP.label);
}
function spLabel(t, col) {
  if (t === SP.lblTxt) return; SP.lblTxt = t;
  const c = SP.cv.getContext('2d'); c.clearRect(0, 0, 256, 64); if (!t) { SP.label.material.map.needsUpdate = true; return; }
  c.fillStyle = 'rgba(15,20,28,.85)'; c.beginPath(); c.roundRect ? c.roundRect(4, 6, 248, 52, 12) : c.rect(4, 6, 248, 52); c.fill();
  c.fillStyle = col; c.font = '900 30px system-ui, Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 128, 33);
  SP.label.material.map.needsUpdate = true;
}
// where to stand for a bale: beside it, off the approach line, a little past its middle
function spotFor(b) {
  for (const sd of [1, -1]) {   // the driver's right side first (the SIDE view starts on the left, so they don't block it)
    const h = b.appH ?? 0, x = b.x - Math.sin(h) * sd * 3.0 + Math.cos(h) * 0.6, z = b.z + Math.cos(h) * sd * 3.0 + Math.sin(h) * 0.6;
    if (!OBST.some(o => x > o.x0 - 0.6 && x < o.x1 + 0.6 && z > o.z0 - 0.6 && z < o.z1 + 0.6) && !BALES.some(o => o !== b && Math.hypot(o.x - x, o.z - z) < 1.6)) return [x, z];
  }
  return [b.x - Math.sin(b.appH ?? 0) * 3, b.z + Math.cos(b.appH ?? 0) * 3];
}
function spotterReset() {
  SP.on = false; SP.g.visible = false; SP.tgt = null;
  if (SET.spotter !== 'on' || !BALES.length) return;
  const b = BALES.find(o => o.where === 'ground' && o.st === 'ground') || BALES[0]; [SP.x, SP.z] = spotFor(b); SP.tx = SP.x; SP.tz = SP.z; SP.tgt = b; SP.on = true;
}
function spotterStep(dt) {
  if (!SP.on) return;
  // the bale we are guiding to
  const n = nearBale(), tb = n ? BALES[n.id] : null;
  if (tb && tb !== SP.tgt && n.gap < 14) { SP.tgt = tb; [SP.tx, SP.tz] = spotFor(tb); }
  // too close to the tractor? step away from it
  let close = 1e9, cx = 0, cz = 0;
  const P = loaderPose(), [fx, fz] = toWorld(P.px + 0.8, 0);
  for (const [x, z, r] of [...bodyCircles(), [fx, fz, 0.9]]) { const d = Math.hypot(SP.x - x, SP.z - z) - r; if (d < close) { close = d; cx = x; cz = z; } }
  if (close < 1.6) { const d = Math.hypot(SP.x - cx, SP.z - cz) || 1; SP.x += (SP.x - cx) / d * 1.8 * dt; SP.z += (SP.z - cz) / d * 1.8 * dt; SP.tx = SP.x; SP.tz = SP.z; SP.walk = true; }
  else { const dx = SP.tx - SP.x, dz = SP.tz - SP.z, d = Math.hypot(dx, dz); SP.walk = d > 0.15; if (SP.walk) { SP.x += dx / d * Math.min(d, 1.5 * dt); SP.z += dz / d * Math.min(d, 1.5 * dt); } }
  if (close < 0.7 && Math.abs(T.v) > 0.2) mistake('TOO CLOSE TO THE SPOTTER', 'The spotter is there to help you: never drive at them. Stop, and let them step well clear before you move.');
  // the hand signal, from the real distance between the tines and the bale
  let sig = 'idle', txt = '';
  if (T.bale) { sig = 'idle'; txt = ''; }
  else if (n && tb === SP.tgt && n.gap < 14) {
    const lined = Math.abs(n.lz) <= 0.55 && n.squareOK && n.levelOK && n.highOK;
    if (n.ins >= SPEAR_IN + 0.15 || n.gap < 0.1) { sig = 'stop'; txt = 'STOP ✋'; }
    else if (n.tipGap < 0.4 && !lined) { sig = 'stop'; txt = 'STOP: line up'; }
    else if (n.gap < 3) { sig = 'apart'; txt = n.gap.toFixed(1) + ' m to go'; }
    else { sig = 'come'; txt = 'COME AHEAD'; }
  } else if (tb && tb === SP.tgt && T.v < -0.05) { sig = 'idle'; }
  // went past the bale (it is beside or behind the grapple): back up
  if (SP.tgt && !T.bale && SP.tgt.st === 'ground') { const ti = tineInfo(SP.tgt); if (ti.u < 0.3 && ti.u > -3 && Math.abs(ti.lz) < 2.5) { sig = 'back'; txt = 'BACK UP'; } }
  SP.sig = sig; SP.txt = txt; SP.gap = n ? n.gap : 0;
}
function spotterAnim(dt) {
  SP.g.visible = SP.on && !VOC.on; if (!SP.g.visible) return;
  SP.t += dt;
  SP.g.position.set(SP.x, ground(SP.x, SP.z), SP.z);
  // face the tractor's grapple
  const [fx, fz] = toWorld(loaderPose().px + 0.5, 0), want = -Math.atan2(fz - SP.z, fx - SP.x);
  SP.g.rotation.y += angWrap(want - SP.g.rotation.y) * Math.min(1, dt * 6);
  const [R, Lf] = [SP.arms[1], SP.arms[0]], w = Math.sin(SP.t * 7);
  const set = (a, x, y, z) => { a.rotation.x += (x - a.rotation.x) * Math.min(1, dt * 12); a.rotation.y += (y - a.rotation.y) * Math.min(1, dt * 12); a.rotation.z += (z - a.rotation.z) * Math.min(1, dt * 12); };
  if (SP.sig === 'come') { set(R, 0, 0, 1.9 + 0.6 * w); set(Lf, 0, 0, 1.9 + 0.6 * w); }                     // both arms waving toward themself
  else if (SP.sig === 'apart') {                                                                         // hands apart = the distance left
    const gap = clamp(SP.gap, 0.15, 3) / 3 * 1.5 + 0.05, sn = clamp((gap / 2 - 0.29) / 0.7, -0.4, 1), yy = Math.asin(sn);
    set(R, 0, -yy, Math.PI / 2); set(Lf, 0, yy, Math.PI / 2);
  }
  else if (SP.sig === 'stop') { set(R, 2.75, 0, 0); set(Lf, -2.75, 0, 0); }                              // arms crossed over the head
  else if (SP.sig === 'back') { set(R, 0, 0, 1.45 + 0.25 * w); set(Lf, 0, 0, 1.45 + 0.25 * w); }          // palms out, pushing away
  else { set(R, 0.08, 0, 0); set(Lf, -0.08, 0, 0); }
  spLabel(SP.txt || '', SP.sig === 'stop' || SP.sig === 'back' ? '#ff6b5e' : SP.sig === 'apart' ? '#ffd84a' : '#4dff66');
}

// ---------- BIRD'S-EYE inset (same as the forklift: U = off / on / BIG, + / - on the picture) ----------
const bcam = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 40);
const BZ = [2.6, 3.6, 4.6, 6.5], BZN = ['CLOSE', 'MEDIUM', 'WIDE', 'WIDER'];
function toggleBird() { SET.bird = SET.bird === 'off' ? 'on' : SET.bird === 'on' ? 'big' : 'off'; saveSet(); paintAids(); msg("Bird's-eye: " + (SET.bird === 'on' ? 'ON' : SET.bird === 'big' ? 'BIG' : 'OFF'), 1.2); }
function birdZoom(d) { SET.bz = clamp((SET.bz ?? 1) + d, 0, BZ.length - 1); saveSet(); paintAids(); msg("Bird's-eye zoom: " + BZN[SET.bz], 1.0); }
function paintAids() {
  $('birdBtn').classList.toggle('on', SET.bird !== 'off'); document.body.classList.toggle('birdOn', SET.bird !== 'off'); document.body.classList.toggle('birdBig', SET.bird === 'big');
  $('birdBtn').innerHTML = '<span class="long">BIRD\'S-EYE</span><span class="short">BIRD</span>' + (SET.bird === 'big' ? ' BIG' : '') + '<kbd>U</kbd>';
  $('beZoom').textContent = BZN[SET.bz ?? 1];
  $('seeBtn').textContent = 'SEE-THROUGH GRAPPLE: ' + SET.see.toUpperCase(); $('seeBtn').classList.toggle('on', SET.see !== 'off');
  $('spotBtn').textContent = 'SPOTTER: ' + SET.spotter.toUpperCase(); $('spotBtn').classList.toggle('on', SET.spotter === 'on');
  $('distBtn').textContent = 'BALE DISTANCE: ' + SET.dist.toUpperCase(); $('distBtn').classList.toggle('on', SET.dist === 'on');
}
function birdInset() {
  const show = SET.bird !== 'off' && L.on && !L.done && !VOC.on && !WALK.on && !T.tipped && viewMode !== 'bird';
  $('beLabel').hidden = !show; if (!show) return;
  const el = $('beLabel').getBoundingClientRect(), H = innerHeight;
  const w = Math.round(el.width - 6), h = Math.round(el.height - 24 - 30), x = Math.round(el.left + 3), y = Math.round(H - el.bottom + 33);
  if (w < 20 || h < 20) return;
  const [cx, cz] = toWorld(loaderPose().px - 0.2, 0), half = BZ[SET.bz ?? 1], asp = w / h;
  bcam.left = -half * asp; bcam.right = half * asp; bcam.top = half; bcam.bottom = -half; bcam.updateProjectionMatrix();
  bcam.position.set(cx, T.y + 14, cz); bcam.up.set(Math.cos(T.h), 0, Math.sin(T.h)); bcam.lookAt(cx, 0, cz);
  renderer.setScissorTest(true); renderer.setScissor(x, y, w, h); renderer.setViewport(x, y, w, h);
  renderer.render(scene, bcam);
  renderer.setScissorTest(false); renderer.setViewport(0, 0, innerWidth, innerHeight);
}
$('birdBtn').onclick = () => toggleBird();
$('beIn').onclick = (e) => { e.stopPropagation(); birdZoom(-1); }; $('beOut').onclick = (e) => { e.stopPropagation(); birdZoom(1); };
$('beLabel').onclick = () => { SET.bird = SET.bird === 'big' ? 'on' : 'big'; saveSet(); paintAids(); };
$('seeBtn').onclick = () => cycleSee();
$('spotBtn').onclick = () => { SET.spotter = SET.spotter === 'on' ? 'off' : 'on'; saveSet(); paintAids(); if (SET.spotter === 'on') spotterReset(); else { SP.on = false; SP.g.visible = false; } };
$('distBtn').onclick = () => { SET.dist = SET.dist === 'on' ? 'off' : 'on'; saveSet(); paintAids(); };

// ---------- the sun nearly straight overhead, with shadows that follow the tractor ----------
{
  const phone = matchMedia('(pointer: coarse)').matches || Math.min(screen.width, screen.height) < 600;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  sun.castShadow = true; sun.shadow.mapSize.set(phone ? 1024 : 2048, phone ? 1024 : 2048);
  const sc = sun.shadow.camera; sc.left = -16; sc.right = 16; sc.top = 16; sc.bottom = -16; sc.near = 1; sc.far = 80; sc.updateProjectionMatrix();
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
  scene.add(sun.target);
  scene.traverse(o => { if (o.isMesh || o.isInstancedMesh) { o.receiveShadow = true; } });
  TR.root.traverse(o => { if (o.isMesh) o.castShadow = true; });
  SP.g.traverse(o => { if (o.isMesh) o.castShadow = true; }); SP.label.castShadow = false;
  WK.g.traverse(o => { if (o.isMesh) o.castShadow = true; });
}
function sunTick() {
  // a few degrees off straight down so the sides of things still get some light; snapped to the shadow-map grid so edges don't crawl
  const [x, z] = toWorld(1.6, 0), step = 32 / sun.shadow.mapSize.x, sx = Math.round(x / step) * step, sz = Math.round(z / step) * step;
  sun.position.set(sx - 4, 50, sz + 3); sun.target.position.set(sx, 0, sz); sun.target.updateMatrixWorld();
}

// ---------- main loop ----------
let last = performance.now(), acc = 0;
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (t - last) / 1000); last = t;
  padPoll();
  if (!LOADER.manual) { acc += dt; while (acc >= 1 / 60) { step(1 / 60); acc -= 1 / 60; } }
  updateTractor(dt); seeTick(); levelLineTick(); spotterAnim(dt); updateCamera(dt); updateUI(dt); soundTick(); sunTick();
  renderer.render(scene, camera);
  birdInset();
}

const LOADER = window.LOADER = {
  manual: false,
  lesson: (n) => { startLesson(n); return LOADER.state(); },
  input: (o) => { OVR = o; },
  step: (n = 1, dt = 1 / 60) => { for (let i = 0; i < n; i++) step(dt); updateTractor(dt); return LOADER.state(); },
  key: (c) => keyAction(c),
  teleport: (x, z, h) => { const b = T.bale; Object.assign(T, { x, z, h: h ?? T.h, v: 0 }); if (b) bales(0); camSnap = true; },
  set: (o) => Object.assign(T, o),
  setLoader: (h, curl) => { T.curl = curl; T.boom = boomForHeight(h); },
  answer: (i) => answer(i),
  pose: () => loaderPose(),
  // bl2 test hooks: grapple-vs-bale overlap (> 0 = cutting in, metres), clamp gap to the bale on the tines, camera
  grapple: () => { const pen = attPen(), why = attPen.why, b = T.bale || T.spearB || null, ti = b && !T.bale ? tineInfo(b) : null, hc = T.bale ? T.hc : ti ? [ti.u, ti.v] : HELD_C;
    return { pen, why, clampAng: T.clampAng, clampTouch: clampTouch(hc[0], hc[1]), clampStop: T.clampStop, clampGap: -clampCut(T.clampAng, hc[0], hc[1]),
      spearB: T.spearB ? T.spearB.id : null, spearIns: T.spearIns, freeBale: T.freeBale ? T.freeBale.id : null, hc: T.bale ? T.hc : null, near: nearBale() }; },
  tineInfo: (id) => tineInfo(BALES[id]),
  aids: () => ({ see: SEE.on, seeSet: SET.see, spotter: { on: SP.on, sig: SP.sig, txt: SP.txt, x: SP.x, z: SP.z, vis: SP.g.visible }, read: ['brD', 'brH', 'brS'].map(i => $(i).textContent), readShown: !$('baleRead').hidden,
    bird: SET.bird, birdShown: !$('beLabel').hidden, walk: { on: WALK.on, a: WALK.a, r: WALK.r, checks: WALK.checks.length }, shadows: renderer.shadowMap.enabled, shadowMap: sun.shadow.mapSize.x, shadowReady: !!sun.shadow.map, sunPos: sun.position.toArray(), sunTarget: sun.target.position.toArray(), casters: (() => { let n = 0; scene.traverse(o => { if (o.castShadow) n++; }); return n; })() }),
  walk: (on = true) => on ? walkStart() : walkStop(), walkSet: (a, r) => { if (a !== undefined) WALK.a = a; if (r !== undefined) WALK.r = r; },
  cam: () => ({ view: viewMode, fov: camera.fov, pos: camera.position.toArray(), cab: { ...CAMU.cab }, chase: { ...CAMU.chase }, inside: camInsideTractor(camera.position), groundGap: camera.position.y - ground(camera.position.x, camera.position.z) }),
  camZoom: (f) => camZoom(f), camMove: (dx, dy) => camMove(dx, dy), camReset: () => camReset(), setView: (v) => setView(v),
  state: () => ({ x: T.x, z: T.z, h: T.h, v: T.v, steer: T.steer, shut: T.shut, belt: T.belt, park: T.park, tine: tineH(), curl: T.curl, clamp: T.clamp, clampPos: T.clampPos,
    bale: T.bale ? T.bale.id : null, risk: T.risk, roll: T.roll, tipped: T.tipped, lesson: L.n, on: L.on, step: L.step, steps: L.steps.length, ri: L.ri,
    stepText: L.steps[L.step] ? txt(L.steps[L.step].t) : '', done: L.done, mistakes: MISTAKES.map(m => m.title), view: viewMode, vocab: VOC.on, pad: PAD.on, padActive: PAD.active,
    touch: document.body.classList.contains('touch'), quiz: !$('quiz').hidden, rollCard: !$('rollCard').hidden, joy: [I.jx, I.jy], now }),
  bales: () => BALES.map(b => ({ id: b.id, x: b.x, z: b.z, y: b.y, a: b.a, st: b.st, where: b.where, appH: b.appH, v: Math.hypot(b.vx, b.vz), spin: b.spin })),
  baleSet: (id, o) => { const b = BALES[id]; Object.assign(b, o); if (b.st !== 'held') placeBale(b); },   // bl11 test hook
  physics: () => ({ feeder: feederPen(), anchored: BALES.map(anchored), spearLz: T.spearLz, rollIn: T.rollIn ?? null, ha: T.bale ? T.ha : null, hc: T.bale ? T.hc : null, msg: $('msg').hidden ? '' : $('msg').textContent }),
  addBale: (x, z, h = 0, y = null) => addBale(x, z, h, y).id,
  pickInfo: () => { const P = loaderPose(); return BALES.map(b => { const [lx, lz] = toLocal(b.x, b.z); return { id: b.id, st: b.st, lx, lz, near: lx - BR - (P.px + 0.15), by: b.y - ground(b.x, b.z), ph: P.py + T.y - ground(b.x, b.z) }; }); },
  timer: (t) => { L.timer = t; },
  ring: () => curRing(),
  ground: (x, z) => ground(x, z),
  worker: () => WK.on ? [WK.x, WK.z] : null,
  lessons: LESSONS.length - 1,
  // bl7 test hooks: save / restore the whole tractor + bales (to try each joystick move from the same spot)
  snap: () => ({ T: { ...T, hc: T.hc ? T.hc.slice() : T.hc }, B: BALES.map(b => ({ x: b.x, z: b.z, y: b.y, a: b.a, st: b.st, where: b.where, vx: b.vx, vy: b.vy, vz: b.vz, spin: b.spin, sleepT: b.sleepT, tip: b.tip })), now }),
  restore: (s) => { now = s.now; attMsgT = -9; Object.assign(T, s.T); s.B.forEach((o, i) => { const b = BALES[i]; if (!b) return; Object.assign(b, o); if (b.st !== 'held') placeBale(b); }); if (T.bale) positionHeld(); },
};

flushBatch();
paintSet(); paintTouchSet(); paintAids(); showScore();
resetTractor(0, 0, 0); updateTractor(0);
const qn = QS.get('lesson') === null ? -1 : +QS.get('lesson');
if (qn >= 0 && qn < LESSONS.length) openStart(qn); else openMenu();
requestAnimationFrame(frame);
