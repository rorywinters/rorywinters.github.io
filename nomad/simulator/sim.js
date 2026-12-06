// ==========================================================
//  NOMAD SIM - PROGRAM 19 (browser version, Three.js)
//  P19: ZERO Z with the paper in takes off the paper thickness (0.004 in), so Z zero is the
//  real top of the block and every program cuts to its exact depth (facing = exactly 0.010).
//  The pencil cross and red guide lines sit under the paper, so the paper hides them when it
//  slides over. Facing can be run again: each run goes another 0.010 deeper.
//  P18: LASER on/off; TOOL picker (end mills, ball mills, engraving cutters,
//  face cutters, several sizes); a tool-length setter at the front right of
//  the bed and a MEASURE button; PROGRAM picker: 1 Facing, 2 Contour (the
//  Groove Block, used for the certificate), 3 Spring pass, 4 Chamfer. RUN with
//  the wrong tool sends the head to the tool change spot. A new tool must be
//  MEASURED before RUN, otherwise the machine doesn't know how long it is.
//  CLOSE view keeps your angle and has two zoom steps.
//  P17: SCORE and CERTIFICATE buttons under the views (no pop-up at the end);
//  HOME is an awkward distance from the cross (always 0.004-0.006 left over
//  after the 0.01 step, so the 0.001 step is needed); thinner crosses and a
//  CLOSE view to see thousandths; paper goes yellow 0.001-0.002 high and
//  green at the right height; the message box only says what the machine
//  is doing, no next-step advice; a GOAL message at the start; HINTS button.
//  P16: HINT is a normal button beside RESET and RUN. A hint shows for
//  5 seconds; after a pause the simulator offers one (take it or close
//  it with X). HOME is a little different every RESET (odd thousandths),
//  so big steps alone never land on the cross. The certificate has three
//  scores out of 10: hints, accuracy (thousandths off the cross) and taps
//  (fewest jog taps is best). The program now cuts three laps per depth
//  (50% stepover) for a better finish.
//  P14: on a phone the HINT box sits at the very top, above the machine.
//  P15: HINT gives the hint for the step you are on (not just the next in
//  the list); a hint you already paid for is free to see again; error
//  messages stay until your next action; on a phone the PAPER and ZERO
//  buttons move up by the hints and the readout is one line.
//  P12 added the certificate for a clean run.
//  P13: separate ZERO X / ZERO Y / ZERO Z buttons, and a HINT
//  button. Each hint costs 1 point off the 10/10 certificate.
//  Ported from the Blender Program 9 scripts.
//  All sizes are in inches. Sim axes: X right, Y back, Z up.
//  Three.js axes: x = X, y = Z (up), z = -Y.
// ==========================================================
import * as THREE from 'three';
import { OrbitControls } from '../../assets/three/OrbitControls.js';
import { makeCode, todayYMD } from './certcode.js?v=20261128p19';

const BED_TOP = 1.5, SX = 4.0, SY = 3.0, STOCK_TOP = BED_TOP + 1.0;
const TIP_HOME = 4.0, TOOL_Y = -0.75, RES = 0.02, PAPER = 0.004;
const NOSE = TIP_HOME + 1.75;     // P18: highest spindle nose; the tip can go up to NOSE minus the tool length
const GREEN_LO = 0.003, GREEN_HI = 0.004, YELLOW_HI = 0.006;
const DRAG = 0.02, EPS = 1e-6, XY_OK = 0.02;   // certificate: zero XY within 0.02 in of the pencil cross
const NX = Math.round(SX / RES) + 1, NY = Math.round(SY / RES) + 1;
const X_MIN = -3.5, X_MAX = 3.5, Y_MIN = TOOL_Y - 3.0, Y_MAX = TOOL_Y + 2.5;   // P18: Y reaches the tool setter at the front
// P16: HOME is back right, near the top, but at odd thousandths that change every RESET,
// so 1 in and 0.1 in steps alone can never land exactly on the cross.
const HOME = [X_MAX, Y_MAX, TIP_HOME];
// P17: an awkward distance: hundredths lo..hi (never a round 0.1), thousandths always 4, 5 or 6,
// so the 0.1 and 0.01 steps always leave 0.004-0.006 in to tune with the 0.001 step
function oddThou(lo, hi) {
  let c = lo + Math.floor(Math.random() * (hi - lo + 1));
  if (c % 10 === 0) c += 3;
  return (c * 10 + 4 + Math.floor(Math.random() * 3)) / 1000;
}
function newHome() {
  HOME[0] = Math.round((X_MAX - oddThou(11, 88)) * 1000) / 1000;
  HOME[1] = Math.round((Y_MAX - oddThou(11, 58)) * 1000) / 1000;
  HOME[2] = Math.round((TIP_HOME - oddThou(5, 44)) * 1000) / 1000;
}
// fewest taps to move n thousandths with steps of 1, 10, 100 and 1000 (worked out once)
const BEST = (() => {
  const L = 12000, d = new Int16Array(2 * L + 1).fill(-1), q = [L];
  d[L] = 0;
  for (let h = 0; h < q.length; h++) {
    const u = q[h];
    for (const s of [1, -1, 10, -10, 100, -100, 1000, -1000]) {
      const v = u + s;
      if (v >= 0 && v <= 2 * L && d[v] < 0) { d[v] = d[u] + 1; q.push(v); }
    }
  }
  return n => d[L + Math.round(n)];
})();
// best possible jog taps from HOME: X and Y onto the cross, Z down until the paper pinches
// (top of block to 0.004 above it), then 1 tap up (1 in step) to lift for RUN
function bestTaps() {
  let z = 1e9;
  for (const t of [3, 4]) z = Math.min(z, BEST(Math.round((HOME[2] - STOCK_TOP) * 1000) - t));   // green paper
  return BEST(Math.abs(HOME[0]) * 1000) + BEST(Math.abs(HOME[1]) * 1000) + z + 1;
}
const STEPS = { S1: 0.001, S2: 0.01, S3: 0.1, S4: 1.0 };
// ---------- P18 tool library: L = length below the spindle nose (in) ----------
const TOOLS = {
  em16: { name: '1/16 in end mill', type: 'flat', d: 0.0625, L: 1.45, cut: 0.25 },
  em8:  { name: '1/8 in end mill', type: 'flat', d: 0.125, L: 1.55, cut: 0.4 },
  em4:  { name: '1/4 in end mill', type: 'flat', d: 0.25, L: 1.75, cut: 0.75 },
  em2:  { name: '1/2 in end mill', type: 'flat', d: 0.5, L: 2.0, cut: 1.0 },
  bm8:  { name: '1/8 in ball mill', type: 'ball', d: 0.125, L: 1.6, cut: 0.4 },
  bm4:  { name: '1/4 in ball mill', type: 'ball', d: 0.25, L: 1.8, cut: 0.75 },
  v60:  { name: '60\u00b0 engraving cutter, 1/8 in', type: 'vee', d: 0.125, L: 1.65, ang: 60 },
  v90:  { name: '90\u00b0 engraving cutter, 1/4 in', type: 'vee', d: 0.25, L: 1.7, ang: 90 },
  fm1:  { name: '1 in face cutter', type: 'face', d: 1.0, L: 1.3, cut: 0.3 },
  fm15: { name: '1 1/2 in face cutter', type: 'face', d: 1.5, L: 1.35, cut: 0.3 },
};
const TOOL_GROUPS = [['End mills', ['em16', 'em8', 'em4', 'em2']], ['Ball mills', ['bm8', 'bm4']],
  ['Engraving cutters', ['v60', 'v90']], ['Face cutters', ['fm1', 'fm15']]];
const PROGRAMS = [
  { n: 1, name: 'Facing', tool: 'fm1', what: 'skims 0.010 in off the whole top; each run again goes 0.010 deeper' },
  { n: 2, name: 'Contour', tool: 'em4', what: 'the Groove Block groove: 3 laps \u00d7 2 depths (certificate)' },
  { n: 3, name: 'Spring pass', tool: 'em4', what: 'one more pass at full depth to clean up the walls and floor' },
  { n: 4, name: 'Chamfer', tool: 'v90', what: 'small 45\u00b0 edges on the top of both groove walls' },
];
const SETTER = [3.2, -3.4], SETTER_TOP = BED_TOP + 0.6;   // tool-length setter, front right of the bed
const T = () => TOOLS[S.tool];
const tipMax = () => NOSE - T().L;
const MOVES = { 'X+': [1, 0, 0], 'X-': [-1, 0, 0], 'Y+': [0, 1, 0], 'Y-': [0, -1, 0], 'Z+': [0, 0, 1], 'Z-': [0, 0, -1] };

// ---------- scene ----------
const view = document.getElementById('view');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
view.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x2a2d31);
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 500);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
scene.add(new THREE.HemisphereLight(0xffffff, 0x404048, 1.6));
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(6, 18, 12);
scene.add(sun);
const fill = new THREE.DirectionalLight(0xffffff, 0.8);
fill.position.set(-10, 8, -6);
scene.add(fill);

function resize() {
  const w = view.clientWidth, h = view.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);

// ---------- materials ----------
const std = (c, metal = 0, rough = 0.5, extra = {}) =>
  new THREE.MeshStandardMaterial(Object.assign({ color: c, metalness: metal, roughness: rough }, extra));
const glow = c => new THREE.MeshBasicMaterial({ color: c });
const MAT = {
  dark: std(0x1c1c20, 0.2, 0.6), accent: std(0xd9651a, 0.1, 0.4),
  glass: std(0x9aa6b4, 0, 0.05, { transparent: true, opacity: 0.12, depthWrite: false }),
  bed: std(0x6e6e74, 0.5, 0.45), alu: std(0xc9cdd2, 0.45, 0.35), steel: std(0xa0a0a6, 0.7, 0.25),
  motor: std(0x3a3a3e, 0.4, 0.4), carb: std(0xd9a640, 0.6, 0.3),
  led: glow(0xfff4dc), guide: new THREE.LineBasicMaterial({ color: 0xff2020 }),
  laser: glow(0xff0000), pencil: std(0x111114, 0.1, 0.7),
  paper: std(0xf4f4ee, 0, 0.9), pinch: std(0xffe600, 0, 0.6, { emissive: 0x665c00 }),
  green: std(0x2bd14a, 0, 0.6, { emissive: 0x0d4d18 }),
  torn: std(0x8a8a8a, 0, 0.9), chip: glow(0xffe9b0), hidden: new THREE.MeshBasicMaterial({ visible: false }),
};

// helpers: sizes and positions in sim inches
function box(w, d, h, x, y, z, m, parent = scene) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x, z, -y);
  parent.add(o);
  return o;
}
function cyl(dia, len, x, y, z, m, parent = scene, axis = 'z') {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(dia / 2, dia / 2, len, 32), m);
  if (axis === 'x') o.rotation.z = Math.PI / 2;
  if (axis === 'y') o.rotation.x = Math.PI / 2;
  o.position.set(x, z, -y);
  parent.add(o);
  return o;
}

// ---------- enclosure (a Nomad-like box, not a copy) ----------
box(14, 14, 1, 0, 0, 0.5, MAT.dark);
box(14, 0.5, 0.4, 0, -6.75, 1.2, MAT.accent);
box(14, 0.5, 10, 0, 6.75, 6, MAT.dark);
box(0.5, 13, 10, -6.75, 0, 6, MAT.glass);
box(0.5, 13, 10, 6.75, 0, 6, MAT.glass);
box(13, 0.25, 7.5, 0, -6.75, 6.25, MAT.glass);
box(13, 1.5, 1.5, 0, 1.5, 8.5, MAT.dark);
cyl(0.3, 13, 0, 0.65, 8.0, MAT.steel, scene, 'x');
cyl(0.3, 13, 0, 0.65, 9.0, MAT.steel, scene, 'x');
box(10, 0.2, 0.1, 0, 0.7, 7.6, MAT.led);
cyl(0.3, 13, -5, 0, 1.25, MAT.steel, scene, 'y');
cyl(0.3, 13, 5, 0, 1.25, MAT.steel, scene, 'y');

// ---------- Y axis: the bed and the 4 x 3 x 1 block (moves in Y like a Nomad) ----------
const bedG = new THREE.Group();
scene.add(bedG);
box(9, 9, 0.5, 0, 0, 1.25, MAT.bed, bedG);
// block sides (top face hidden: the cuttable top surface is a separate grid)
const sides = new THREE.Mesh(new THREE.BoxGeometry(SX, 1.0, SY),
  [MAT.alu, MAT.alu, MAT.hidden, MAT.alu, MAT.alu, MAT.alu]);
sides.position.set(0, BED_TOP + 0.5, 0);
bedG.add(sides);
// P18: tool-length setter at the front right of the bed (like a BitSetter)
cyl(0.7, 0.5, SETTER[0], SETTER[1], BED_TOP + 0.25, MAT.dark, bedG);
cyl(0.35, 0.1, SETTER[0], SETTER[1], BED_TOP + 0.55, MAT.steel, bedG);
// cuttable top: a grid of points every 0.02 in
const topPos = new Float32Array(NX * NY * 3);
for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
  const k = (j * NX + i) * 3;
  topPos[k] = -SX / 2 + i * RES; topPos[k + 1] = STOCK_TOP; topPos[k + 2] = -(-SY / 2 + j * RES);
}
const idx = [];
for (let j = 0; j < NY - 1; j++) for (let i = 0; i < NX - 1; i++) {
  const a = j * NX + i, b = a + 1, c = a + NX + 1, d = a + NX;
  idx.push(a, b, d, b, c, d);
}
const topGeo = new THREE.BufferGeometry();
topGeo.setAttribute('position', new THREE.BufferAttribute(topPos, 3));
topGeo.setIndex(idx);
const topCol = new Float32Array(NX * NY * 3).fill(1);   // cut metal shows darker
topGeo.setAttribute('color', new THREE.BufferAttribute(topCol, 3));
topGeo.computeVertexNormals();
bedG.add(new THREE.Mesh(topGeo, std(0xc9cdd2, 0.45, 0.35, { vertexColors: true })));
let topDirty = false;

function rr(w, h, r, n = 10) {          // rounded rectangle points
  const pts = [];
  for (const [cx, cy, a0] of [[w / 2 - r, h / 2 - r, 0], [-(w / 2 - r), h / 2 - r, 90],
                              [-(w / 2 - r), -(h / 2 - r), 180], [w / 2 - r, -(h / 2 - r), 270]])
    for (let k = 0; k <= n; k++) {
      const a = (a0 + 90 * k / n) * Math.PI / 180;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
  return pts;
}
for (const pts of [rr(3.0, 2.0, 0.5), rr(2.0, 1.0, 0.0, 1)]) {
  const g = new THREE.BufferGeometry().setFromPoints(pts.map(([x, y]) => new THREE.Vector3(x, STOCK_TOP + 0.002, -y)));
  bedG.add(new THREE.LineLoop(g, MAT.guide));
}
box(1.2, 0.006, 0.001, 0, 0, STOCK_TOP + 0.0005, MAT.pencil, bedG);   // P19: thinner than the paper, so the paper hides it   // P17: thinner, so thousandths show in CLOSE view
box(0.006, 1.2, 0.001, 0, 0, STOCK_TOP + 0.0005, MAT.pencil, bedG);

// ---------- X carriage and Z spindle with the 1/4 in 2-flute end mill ----------
const carG = new THREE.Group();
scene.add(carG);
box(3, 0.5, 3, 0, 0.25, 8.5, MAT.dark, carG);
const zG = new THREE.Group();
carG.add(zG);
cyl(2, 3, 0, TOOL_Y, TIP_HOME + 3.75, MAT.motor, zG);
cyl(2.1, 0.25, 0, TOOL_Y, TIP_HOME + 2.5, MAT.accent, zG);
cyl(0.75, 0.5, 0, TOOL_Y, TIP_HOME + 2.0, MAT.steel, zG);
// P18: the tool is its own group, built from the tool library; its tip is at the group's origin
const toolG = new THREE.Group();
zG.add(toolG);
function buildTool(t) {
  toolG.children.slice().forEach(o => { toolG.remove(o); o.geometry.dispose(); });
  const add = (geo, m, y) => { const o = new THREE.Mesh(geo, m); o.position.y = y; toolG.add(o); return o; };
  const r = t.d / 2, shank = t.type === 'face' ? 0.5 : t.d < 0.25 ? 0.125 : 0.25;
  let cut = t.cut;
  if (t.type === 'vee') {
    cut = r / Math.tan(t.ang / 2 * Math.PI / 180);
    add(new THREE.ConeGeometry(r, cut, 32), MAT.carb, cut / 2).rotation.x = Math.PI;   // point down
  } else if (t.type === 'ball') {
    add(new THREE.SphereGeometry(r, 24, 12), MAT.carb, r);
    add(new THREE.CylinderGeometry(r, r, cut - r, 24), MAT.carb, r + (cut - r) / 2);
  } else add(new THREE.CylinderGeometry(r, r, cut, 32), t.type === 'face' ? MAT.steel : MAT.carb, cut / 2);
  if (t.type === 'face') for (let k = 0; k < 4; k++) {          // 4 carbide inserts round the edge
    const a = k * Math.PI / 2, ins = add(new THREE.BoxGeometry(0.12, 0.1, 0.12), MAT.carb, 0.05);
    ins.position.x = (r - 0.05) * Math.cos(a); ins.position.z = (r - 0.05) * Math.sin(a);
  }
  add(new THREE.CylinderGeometry(shank / 2, shank / 2, t.L - cut, 24), MAT.steel, cut + (t.L - cut) / 2);
  toolG.position.set(0, NOSE - t.L, -TOOL_Y);
}

// laser: beam under the cutter centre and a red cross on the block
const beam = cyl(0.012, 1.0, 0, TOOL_Y, STOCK_TOP + 0.5, MAT.laser, carG);
const crossX = box(0.6, 0.003, 0.002, 0, TOOL_Y, STOCK_TOP + 0.007, MAT.laser, carG);
const crossY = box(0.003, 0.6, 0.002, 0, TOOL_Y, STOCK_TOP + 0.007, MAT.laser, carG);

// paper strip and its torn halves
const paper = box(1.0, 3.0, PAPER, 0, TOOL_Y - 1.2, STOCK_TOP + PAPER / 2, MAT.paper);
const halves = [box(1.0, 1.4, PAPER, 0, 0, 0, MAT.torn), box(1.0, 1.4, PAPER, 0, 0, 0, MAT.torn)];

// ---------- machine state ----------
const VSEEN = {};   // P21: views picked since the last RESET (basic-training arrows)
const S = {
  p: HOME.slice(), zero: HOME.slice(), zx: false, zy: false, zz: false, hints: 0, hintsSeen: new Set(), hintNow: -1, step: 0.1, stepKey: 'S3',
  paperIn: false, torn: false, tearShown: false, broken: false, running: false,
  path: [], msg: '', flash: 0, phase: 0, rain: [], debris: [],
  // certificate checks (cleared by RESET)
  zOK: false, gouged: false, xyOff: 0, zGap: 0,
  taps: 0, best: 0, done: false,
  laser: true, tool: 'em4', measured: true, prog: 2, job: '', toolFor: '',
};
newHome(); S.p = HOME.slice(); S.zero = HOME.slice(); S.best = bestTaps();
const panel = document.getElementById('panel');
const $ = id => document.getElementById(id);

const over = () => Math.abs(S.p[0]) <= SX / 2 && Math.abs(S.p[1]) <= SY / 2;
const fmt = v => (v < 0 ? '-' : '+') + Math.abs(v).toFixed(3);
function error(msg) { S.msg = msg; S.flash = 1.4; }
// P18: the machine only knows the tip height from the last MEASURED tool length.
// zKnown = where the machine thinks the tip is. Unmeasured longer tool = the tip is really lower.
let knownL = 1.75;
const zKnown = () => S.p[2] + (T().L - knownL);
function setTool(id) { S.tool = id; buildTool(TOOLS[id]); }

function setStep(key) {
  S.stepKey = key; S.step = STEPS[key];
  document.querySelectorAll('button.step').forEach(b => b.classList.toggle('on', b.dataset.a === key));
}

function paperState() {
  if (!S.paperIn) return 'out';
  const z = S.p[2];
  // P17: green 0.003-0.004 above the block (right height), yellow 0.005-0.006 (tight, 1-2 taps high),
  // lower than 0.003 tears the paper
  if (over() && !S.torn && z - STOCK_TOP < GREEN_LO - EPS) S.torn = true;
  if (S.torn) return 'torn';
  if (over()) {
    const gap = z - STOCK_TOP;
    if (gap <= GREEN_HI + EPS) return 'green';
    if (gap <= YELLOW_HI + EPS) return 'yellow';
    if (gap <= DRAG + EPS) return 'drag';
  }
  return 'free';
}

function cutDisc(sx, sy, tz) {
  const zc = Math.max(tz, BED_TOP);
  const t = T(), R = t.d / 2, tanH = t.type === 'vee' ? Math.tan(t.ang / 2 * Math.PI / 180) : 1;
  const i0 = Math.max(0, Math.ceil((sx - R + SX / 2) / RES)), i1 = Math.min(NX - 1, Math.floor((sx + R + SX / 2) / RES));
  const j0 = Math.max(0, Math.ceil((sy - R + SY / 2) / RES)), j1 = Math.min(NY - 1, Math.floor((sy + R + SY / 2) / RES));
  for (let j = j0; j <= j1; j++) {
    const dy = (-SY / 2 + j * RES) - sy;
    for (let i = i0; i <= i1; i++) {
      const dx = (-SX / 2 + i * RES) - sx;
      const r2 = dx * dx + dy * dy;
      if (r2 <= R * R) {
        // P18: the bottom shape of the tool: flat, ball (round) or vee (engraving cutter)
        const rr2 = Math.sqrt(r2);
        const zt = t.type === 'ball' ? zc + R - Math.sqrt(R * R - r2) : t.type === 'vee' ? zc + rr2 / tanH : zc;
        const k = (j * NX + i) * 3 + 1;
        if (topPos[k] > zt) { topPos[k] = zt; topCol[k - 1] = topCol[k] = topCol[k + 1] = 0.55; topDirty = true; if (!S.running) S.gouged = true; }
      }
    }
  }
}
function cutMove(p0, p1) {
  if (S.broken || Math.min(p0[2], p1[2]) >= STOCK_TOP) return;
  const d = Math.hypot(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]);
  const n = Math.max(1, Math.floor(d / 0.01));
  for (let t = 0; t <= n; t++) {
    const f = t / n;
    cutDisc(p0[0] + (p1[0] - p0[0]) * f, p0[1] + (p1[1] - p0[1]) * f, p0[2] + (p1[2] - p0[2]) * f);
  }
}

const rnd = (a, b) => a + Math.random() * (b - a);
function debrisBox(w, d, h, x, y, z, m) {
  const o = box(w, d, h, x, y, z, m, bedG);
  o.rotation.set(rnd(0, 3), rnd(0, 3), rnd(0, 3));
  S.debris.push(o);
  return o;
}
function chips(count = 6) {
  for (let k = 0; k < count; k++) {
    const a = rnd(0, 2 * Math.PI), r = rnd(0.2, 0.9);
    debrisBox(0.05, 0.02, 0.01, S.p[0] + r * Math.cos(a), S.p[1] + r * Math.sin(a), STOCK_TOP + 0.01, MAT.chip);
  }
}
function shatter() {
  S.broken = true;
  toolG.visible = false;
  for (let k = 0; k < 8; k++) {
    const a = rnd(0, 2 * Math.PI), r = rnd(0.25, 1.3);
    const s = debrisBox(rnd(0.05, 0.14), rnd(0.03, 0.08), 0.03, S.p[0] + r * Math.cos(a), S.p[1] + r * Math.sin(a), STOCK_TOP + 0.02, MAT.carb);
    s.rotation.set(0, rnd(0, Math.PI), 0);
  }
  error('CUTTER BROKEN!');
}
function rainBits() {
  for (let k = 0; k < 14; k++) {
    const o = debrisBox(rnd(0.05, 0.12), rnd(0.04, 0.09), PAPER, S.p[0] + rnd(-0.8, 0.8), S.p[1] + rnd(-0.8, 0.8), STOCK_TOP + rnd(0.6, 2.5), MAT.paper);
    S.rain.push([o, rnd(1.3, 3.0)]);
  }
}

function jog(dx, dy, dz) {
  const s = S.step, cl = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(v * 10000) / 10000));
  const p0 = S.p.slice();
  S.p = [cl(p0[0] + dx * s, X_MIN, X_MAX), cl(p0[1] + dy * s, Y_MIN, Y_MAX), cl(p0[2] + dz * s, BED_TOP, tipMax())];
  if (S.broken) return;
  if (dz < 0 && s >= 0.1 && over() && S.p[2] < STOCK_TOP) { shatter(); return; }
  cutMove(p0, S.p);
  if (dz < 0 && over() && S.p[2] < STOCK_TOP - EPS && !S.paperIn) {
    chips();
    error('IN THE METAL!');
  }
}

function startRun() {
  // P17: say what's wrong, not what to do next
  if (S.broken) return error('CANNOT RUN: CUTTER BROKEN');
  const P = PROGRAMS[S.prog - 1];
  if (S.tool !== P.tool) {                 // P18: wrong tool: go to the tool change spot and wait
    goToolChange();
    S.msg = 'TOOL CHANGE: load the ' + TOOLS[P.tool].name;
    return;
  }
  if (!S.measured) return error('CANNOT RUN: TOOL NOT MEASURED');
  if (!S.zx) return error('CANNOT RUN: X NOT ZEROED');
  if (!S.zy) return error('CANNOT RUN: Y NOT ZEROED');
  if (!S.zz) return error('CANNOT RUN: Z NOT ZEROED');
  if (S.paperIn) return error('CANNOT RUN: PAPER UNDER THE CUTTER');
  if (zKnown() - S.zero[2] < 0.2) return error('CANNOT RUN: CUTTER TOO LOW');
  const zc = 0.2, pts = [];
  if (S.prog === 2) {
  // P16: three laps per depth, outside wall to island, 0.125 in apart (50% stepover of the 1/4 in end mill),
  // stepping over at depth from one lap to the next
  for (const d of [-0.03125, -0.0625]) {
    const laps = [rr(2.75, 1.75, 0.375), rr(2.5, 1.5, 0.25), rr(2.25, 1.25, 0.125)];
    pts.push([[laps[0][0][0], laps[0][0][1], zc], true]);
    pts.push([[laps[0][0][0], laps[0][0][1], d], false]);
    let end;
    for (let lap of laps) {
      lap = lap.concat([lap[0]]);
      for (const q of lap) pts.push([[q[0], q[1], d], false]);
      end = lap[0];
    }
    pts.push([[end[0], end[1], zc], true]);
  }
  } else if (S.prog === 1) {
    // facing: back-and-forth rows 0.6 in apart (60% of the 1 in cutter), starting off the block
    // P19: each facing run goes another 0.010 deeper (for an uneven top: run it twice)
    S.faces = (S.faces || 0) + 1;
    const d = -0.010 * S.faces;
    let dir = 1;
    pts.push([[-2.7, -1.2, zc], true]);
    pts.push([[-2.7, -1.2, d], false]);
    for (const y of [-1.2, -0.6, 0, 0.6, 1.2]) {
      pts.push([[-2.7 * dir, y, d], false]);
      pts.push([[2.7 * dir, y, d], false]);
      dir = -dir;
    }
    const e = pts[pts.length - 1][0];
    pts.push([[e[0], e[1], zc], true]);
  } else if (S.prog === 3) {
    // spring pass: the three laps again at full depth
    const d = -0.0625, laps = [rr(2.75, 1.75, 0.375), rr(2.5, 1.5, 0.25), rr(2.25, 1.25, 0.125)];
    pts.push([[laps[0][0][0], laps[0][0][1], zc], true]);
    pts.push([[laps[0][0][0], laps[0][0][1], d], false]);
    for (let lap of laps) for (const q of lap.concat([lap[0]])) pts.push([[q[0], q[1], d], false]);
    pts.push([[laps[2][0][0], laps[2][0][1], zc], true]);
  } else {
    // chamfer: the 90 degree engraving cutter 0.020 deep along the top of both groove walls
    const d = -0.020;
    for (const lap of [rr(3.0, 2.0, 0.5), rr(2.0, 1.0, 0.0, 1)]) {
      pts.push([[lap[0][0], lap[0][1], zc], true]);
      for (const q of lap.concat([lap[0]])) pts.push([[q[0], q[1], d], false]);
      pts.push([[lap[0][0], lap[0][1], zc], true]);
    }
  }
  // path is in the machine's zero; the true tip is off by any unmeasured tool length difference
  const off = T().L - knownL;
  S.path = pts.map(([p, r]) => [p.map((v, i) => v + S.zero[i] - (i === 2 ? off : 0)), r]);
  // finished: lift straight up, then go back to HOME (back right, top)
  const last = S.path[S.path.length - 1][0];
  S.path.push([[last[0], last[1], tipMax()], true]);
  S.path.push([[HOME[0], HOME[1], Math.min(HOME[2], tipMax())], true]);
  S.running = true; S.job = 'program';
  S.certRun = S.prog === 2;           // the certificate is for the Groove Block contour
  hideHint(); hideOffer();
}

// P18: tool change spot: straight up, then front centre
function goToolChange(then) {
  S.path = [[[S.p[0], S.p[1], tipMax()], true], [[0, Y_MIN, tipMax()], true]];
  S.running = true; S.job = 'toolchange'; S.after = then || null;
  hideHint(); hideOffer();
}
function loadTool(id) {
  closeBoxes();
  if (S.running || id === S.tool) return;
  poke(); $('goal').hidden = true; S.msg = '';
  goToolChange(() => {
    const nose = S.p[2] + T().L;          // the spindle stays put; the new tool's tip is somewhere else
    setTool(id); S.measured = false;
    S.p[2] = nose - T().L;
    toolG.visible = true; S.broken = false;
    S.msg = 'TOOL CHANGED: ' + T().name + ' (not measured)';
  });
}
// P18: MEASURE: up, over the tool setter, down slowly until the tip touches it, then up
function measure() {
  const top = tipMax();
  S.path = [[[S.p[0], S.p[1], top], true], [[SETTER[0], SETTER[1], top], true],
    [[SETTER[0], SETTER[1], SETTER_TOP + 0.3], true], [[SETTER[0], SETTER[1], SETTER_TOP], false],
    [[SETTER[0], SETTER[1], top], true]];
  S.running = true; S.job = 'measure';
  S.after = () => { knownL = T().L; S.measured = true; S.msg = 'TOOL MEASURED: ' + T().name; };
  hideHint(); hideOffer();
}

function reset() {
  for (let k = 1; k < topPos.length; k += 3) topPos[k] = STOCK_TOP;
  topCol.fill(1);
  topDirty = true;
  S.debris.forEach(o => { bedG.remove(o); o.geometry.dispose(); });
  S.debris = []; S.rain = [];
  toolG.visible = true;
  // a new block and a fresh 1/4 in end mill, already measured
  setTool('em4'); S.measured = true; knownL = T().L; S.job = ''; S.after = null;
  S.broken = S.paperIn = S.torn = S.tearShown = false;
  // a new block needs a new zero
  S.zx = S.zy = S.zz = S.zOK = S.gouged = false;
  // a new block is a fresh try: hints start again
  S.hints = 0; S.hintsSeen = new Set(); S.hintNow = -1;
  // P16: a new block sits a little differently, so HOME is a little different; the tap count starts again
  newHome(); S.p = HOME.slice(); S.zero = HOME.slice(); S.best = bestTaps();
  S.taps = 0; S.done = false; S.faces = 0; S.certReady = false; S.final = null; certBtn();
  $('goal').hidden = false;
  for (const k in VSEEN) delete VSEEN[k];
  if (window.StartSteps) window.StartSteps.rearm();   // P20: the yellow start arrows come back for a new block
  hideHint(); hideOffer(); offerShut = false;
  showHint();
}

// ---------- hints (Program 13): each one costs 1 point ----------
const HINTS = [
  'Move X and Y so the end mill is over the centre of the part (the black pencil cross). From HOME, press 4 for 1 in steps and use \u2190 and \u2193.',
  'Fine tune: step 0.1 (key 3), then 0.01 (key 2), then 0.001 (key 1), and nudge until the red laser cross is exactly on the black pencil cross. CLOSE view (C) shows it up close.',
  'Zero X and Y: click ZERO X, then ZERO Y. X and Y read +0.000.',
  'Bring the cutter head down with Page Down until it is getting close to the block, about 1/4 in above it. Step 0.1 (key 3).',
  'Slow down so it does not crash in: change the step size to 0.01 (key 2), then 0.001 (key 1) when it is very close.',
  'Use the paper to measure the gap: press P (PAPER) and keep coming down one press at a time.',
  'Yellow paper means 1 or 2 taps too high: press Page Down once more (step 0.001). When the paper turns green and stops, click ZERO Z.',
  'Everything is zeroed. Press P to take the paper out, then raise the cutter head with Page Up to Z +0.200 or more (step 0.1, key 3).',
  'Press RUN. When it finishes, check SCORE and get your CERTIFICATE.',
];
HINTS.push('The end mill is broken. Click RESET for a new end mill and a new block, then start again from step 1.');
HINTS.push('This program needs a different tool. Click TOOL and pick the one shown under the readout for this program (PROGRAM shows which tool each program uses).');
HINTS.push('The machine does not know how long this tool is. Click MEASURE: it touches the tool on the setter at the front right.');
// Which step is the student on right now? (0-8 = the 9 steps, 9 = broken)
function stepNow() {
  if (S.broken) return 9;
  if (S.tool !== PROGRAMS[S.prog - 1].tool) return 10;
  if (!S.measured) return 11;
  const dXY = Math.hypot(S.p[0], S.p[1]);
  const xyDone = S.zx && S.zy && Math.hypot(S.zero[0], S.zero[1]) <= XY_OK + EPS;
  if (!xyDone) {
    if (dXY > 0.1) return 0;            // get over the centre
    if (dXY > XY_OK + EPS) return 1;    // fine tune
    return 2;                           // zero X and Y
  }
  if (!(S.zz && S.zOK)) {
    const gap = S.p[2] - STOCK_TOP;
    if (paperState() === 'green') return 6;          // zero Z now
    if (gap > 0.3) return 3;                         // come down
    if (S.step > 0.01 + EPS) return 4;               // slow down
    return 5;                                        // use the paper
  }
  if (S.paperIn || zKnown() - S.zero[2] < 0.2 - EPS) return 7;  // paper out, lift up
  return 8;                                                 // RUN
}
// P16: the hint shows for 5 seconds over the machine, then goes away.
const HINT_SECS = 5, PAUSE_SECS = 15;
// timers use the real clock (ms), so a slow computer still gets 5 real seconds
let hintUntil = 0, costUntil = 0, lastPoke = performance.now(), offerShut = false;
const hintBtn = document.querySelector('button[data-a="HINT"]');
function showHint() {
  const box = $('hintText');
  box.hidden = S.hintNow < 0;
  if (S.hintNow >= 0) box.innerHTML = (S.hintNow < 9 ? '<b>Step ' + (S.hintNow + 1) + ' of 9:</b> ' : '<b>Hint:</b> ') + HINTS[S.hintNow];
  if (performance.now() >= costUntil) hintBtn.textContent = 'HINTS';
  $('tapText').textContent = 'taps ' + S.taps;
}
function hideHint() { S.hintNow = -1; hintUntil = 0; showHint(); }
function hideOffer() { $('hintOffer').hidden = true; }
function hint() {
  S.hintNow = stepNow();
  // each different hint costs 1 point; seeing the same one again is free
  const paid = !S.hintsSeen.has(S.hintNow);
  if (paid) { S.hintsSeen.add(S.hintNow); S.hints++; }
  hintBtn.textContent = paid ? '\u22121' : 'free';
  costUntil = performance.now() + 1500; hintUntil = performance.now() + HINT_SECS * 1000;
  hideOffer();
  showHint();
}
// any button or key (not the views) counts as "not paused"
function poke() { lastPoke = performance.now(); offerShut = false; hideOffer(); }
$('offerTake').addEventListener('click', () => { if (!S.running) hint(); });
$('offerShut').addEventListener('click', () => { offerShut = true; hideOffer(); });

function act(a) {
  if (a === 'VTOP' || a === 'VFRONT' || a === 'V3D' || a === 'VCLOSE') return setView(a);
  if (a === 'SCORE') return openScore();
  if (a === 'CERT') return S.certReady ? openCert() : error('NO CERTIFICATE YET');
  if (S.running) return;
  poke();
  $('goal').hidden = true;                 // P17: the goal message goes away at the first action
  if (a === 'HINT') return hint();
  if (a === 'TOOL') return openBox('toolBox');
  if (a === 'PROG') return openBox('progBox');
  S.msg = ''; S.flash = 0;
  if (a === 'LASER') { S.laser = !S.laser; return; }
  if (a === 'MEASURE') return measure();
  if (a === 'RESET') reset();
  else if (a === 'RUN') startRun();
  else if (a === 'PAPER') {
    if (S.torn || !S.paperIn) { S.paperIn = true; S.torn = false; S.tearShown = false; }
    else S.paperIn = false;
  }
  else if (a === 'ZX') { S.zero[0] = S.p[0]; S.zx = true; }
  else if (a === 'ZY') { S.zero[1] = S.p[1]; S.zy = true; }
  else if (a === 'ZZ') {
    // P19: with the paper in, zero is set one paper thickness lower: the real top of the block
    S.zero[2] = zKnown() - (S.paperIn && !S.torn ? PAPER : 0); S.zz = true;
    S.zGap = S.p[2] - STOCK_TOP; S.zOK = paperState() === 'green';
  }
  else if (STEPS[a]) setStep(a);
  else if (MOVES[a]) { S.taps++; jog(...MOVES[a]); }
}


// ---------- P20 (Rory, Dec 6 2026): GOAL goes at the first touch; yellow start arrows ----------
// "if you touch it, or if you touch anything else, it should probably go away"
function goalGone(e) {
  if (document.getElementById('simIntro')) return;       // the start card's own click doesn't count
  if (e && e.target && e.target.closest && e.target.closest('#simIntro')) return;
  $('goal').hidden = true;
}
window.addEventListener('pointerdown', goalGone, true);
window.addEventListener('keydown', goalGone, true);
window.addEventListener('wheel', goalGone, { capture: true, passive: true });
// Arrows (free, no point cost) walk through the whole setup in BASIC TRAINING (Rory, Dec 6 2026: "the first time we go
// through it, it's kind of more of a training thing ... keep the yellow hints going"). They follow the same 9 steps as the
// HINTS list (stepNow). The HINTS button and the "Stuck?" offer are for a later competency test mode, not basic training.
const TRAINING = true;
const FAR = 0.5 + EPS;   // closer than this needs a smaller step
const farX = () => Math.abs(S.p[0]) > FAR, farY = () => Math.abs(S.p[1]) > FAR;
const padBtn = a => document.querySelector('#pad button[data-a="' + a + '"]');
const btn = a => document.querySelector('button[data-a="' + a + '"]');
const STEPKEY = [[1, 'S4'], [0.1, 'S3'], [0.01, 'S2'], [0.001, 'S1']];
const STEPNAME = { S4: '1', S3: '.1', S2: '.01', S1: '.001' };
function wantStep(d) { for (const [v, k] of STEPKEY) if (v <= d + EPS) return k; return 'S1'; }
// point at the step size that suits the distance left, or else at the jog button
function guide(d, jogKey, jogText) {
  const k = wantStep(Math.abs(d));
  if (S.stepKey !== k) return { el: btn(k), text: 'Change the step size to <b>' + STEPNAME[k] + '</b> for ' + (STEPS[k] < S.step ? 'smaller, careful' : 'bigger') + ' moves. <kbd>' + k[1] + '</kbd>' };
  return { el: padBtn(jogKey), text: jogText };
}
const ARROW = { '←': 'X-', '→': 'X+', '↓': 'Y-', '↑': 'Y+' };
function fineNow() {
  const ax = Math.abs(S.p[0]) > XY_OK / 2 ? 0 : 1, v = S.p[ax];
  const key = ax === 0 ? (v > 0 ? 'X-' : 'X+') : (v > 0 ? 'Y-' : 'Y+');
  const kb = { 'X-': '←', 'X+': '→', 'Y-': '↓', 'Y+': '↑' }[key];
  return guide(v, key, 'Nudge <b>' + key[0] + '</b> <kbd>' + kb + '</kbd> until the red laser cross sits right on the black pencil cross. The <b>Close</b> view helps.');
}
function downNow() {
  return guide(S.p[2] - STOCK_TOP - 0.25, 'Z-', 'Bring the cutter head down with <b>Z-</b> <kbd>PgDn</kbd> to about 1/4 in above the block.');
}
function paperNow() {
  if (!S.paperIn || S.torn) return { el: btn('PAPER'), text: 'Slide in the <b>PAPER</b> to feel the gap. <kbd>P</kbd>' };
  return guide(S.p[2] - STOCK_TOP - 0.0035 > 0.02 ? 0.01 : 0.001, 'Z-', 'Come down one tap at a time with <b>Z-</b>. Yellow paper means almost there; stop when it turns <b>green</b>.');
}
function liftNow() {
  if (S.paperIn) return { el: btn('PAPER'), text: 'Take the <b>PAPER</b> out. <kbd>P</kbd>' };
  return guide(0.1, 'Z+', 'Raise the cutter head with <b>Z+</b> <kbd>PgUp</kbd> to Z +0.200 or more.');
}
const at = n => () => stepNow() === n;
(window.StartStepsQ = window.StartStepsQ || []).push({
  blocked: () => !TRAINING || S.running || !!document.getElementById('simIntro') ||
    ['toolBox', 'progBox'].some(id => $(id) && !$(id).hidden),
  steps: [
    { id: 'big', el: () => btn('S4'), need: () => at(0)() && (farX() || farY()) && S.stepKey !== 'S4',
      text: 'Pick the <b>1</b> inch step for big moves. <kbd>4</kbd>' },
    { id: 'x', el: () => padBtn(S.p[0] > 0 ? 'X-' : 'X+'), need: () => at(0)() && farX(),
      text: () => 'Jog <b>X</b> ' + (S.p[0] > 0 ? '<kbd>←</kbd>' : '<kbd>→</kbd>') + ' until the cutter lines up with the black pencil cross, left to right.' },
    { id: 'y', el: () => padBtn(S.p[1] > 0 ? 'Y-' : 'Y+'), need: () => at(0)() && farY(),
      text: () => 'Now jog <b>Y</b> ' + (S.p[1] > 0 ? '<kbd>↓</kbd>' : '<kbd>↑</kbd>') + ' until it lines up front to back.' },
    { id: 'vtop', el: () => btn('VTOP'), need: () => stepNow() <= 1 && !farX() && !farY() && !VSEEN.VTOP,
      text: 'Fine tuning is easier from above. Click <b>Top</b> view. <kbd>T</kbd>' },
    { id: 'vclose', el: () => btn('VCLOSE'), need: () => stepNow() <= 1 && !farX() && !farY() && !VSEEN.VCLOSE,
      text: 'Now click <b>Close</b> to zoom in on the crosses (click it again to get even closer). <kbd>C</kbd>' },
    { id: 'fine', el: () => fineNow().el, text: () => fineNow().text, need: () => stepNow() <= 1 && !farX() && !farY() },
    { id: 'zxy', el: () => btn(S.zx ? 'ZY' : 'ZX'), need: at(2),
      text: () => 'Right on the cross! Click <b>' + (S.zx ? 'ZERO Y' : 'ZERO X') + '</b>.' },
    { id: 'vfront', el: () => btn('VFRONT'), need: () => stepNow() === 3 && !VSEEN.VFRONT,
      text: 'To see the gap under the cutter, click <b>Front</b> view. <kbd>F</kbd>' },
    { id: 'down', el: () => downNow().el, text: () => downNow().text, need: at(3) },
    { id: 'slow', el: () => btn('S2'), need: at(4),
      text: 'Getting close: change the step size to <b>.01</b> so it does not crash in. <kbd>2</kbd>' },
    { id: 'paper', el: () => paperNow().el, text: () => paperNow().text, need: at(5) },
    { id: 'zz', el: () => btn('ZZ'), need: at(6), text: 'Green paper: click <b>ZERO Z</b>.' },
    { id: 'lift', el: () => liftNow().el, text: () => liftNow().text, need: at(7) },
    { id: 'run', el: () => btn('RUN'), need: () => at(8)() && !S.done, text: 'All zeroed. Press <b>RUN</b>!' },
    { id: 'broken', count: false, el: () => btn('RESET'), need: at(9), text: 'The end mill broke. Click <b>RESET</b> for a new one and a new block.' },
    { id: 'tool', count: false, el: () => btn('TOOL'), need: at(10), text: 'This program needs a different tool. Click <b>TOOL</b>.' },
    { id: 'meas', count: false, el: () => btn('MEASURE'), need: at(11), text: 'Click <b>MEASURE</b> so the machine knows how long this tool is.' }]
});
if (TRAINING) { hintBtn.hidden = true; hintBtn.style.display = 'none'; hintBtn.parentElement.style.gridTemplateColumns = '1fr 1.4fr'; }

// ---------- drawing the state ----------
function update() {
  // axes
  carG.position.x = S.p[0];
  bedG.position.z = -(TOOL_Y - S.p[1]);
  zG.position.y = S.p[2] + T().L - NOSE;     // P18: spindle nose = tip + tool length
  // laser
  const z = S.p[2], len = over() ? z - STOCK_TOP : z - BED_TOP;
  beam.visible = S.laser && len >= 0.01;
  beam.scale.y = Math.max(len, 0.001);
  beam.position.y = z - len / 2;
  crossX.visible = crossY.visible = S.laser && over();
  $('info').textContent = 'Program ' + S.prog + ' ' + PROGRAMS[S.prog - 1].name + ' \u00b7 ' + T().name + (S.measured ? '' : ' (NOT MEASURED)');
  laserBtn.classList.toggle('on', S.laser);
  // paper
  const st = paperState();
  const torn = st === 'torn';
  paper.visible = S.paperIn && !torn;
  paper.position.x = S.p[0];
  paper.material = st === 'green' ? MAT.green : st === 'yellow' ? MAT.pinch : MAT.paper;
  if (st === 'green' || st === 'yellow') { paper.position.z = -(TOOL_Y - 1.2); paper.rotation.y = 0; }
  halves.forEach((h, i) => {
    const s = i ? 1 : -1;
    h.visible = torn;
    if (torn) { h.position.set(S.p[0] + s * 0.15, STOCK_TOP + PAPER / 2, -(TOOL_Y - 1.2 + s * 0.9)); h.rotation.y = -s * 18 * Math.PI / 180; }
  });
  if (torn && !S.tearShown) { S.tearShown = true; rainBits(); error('PAPER TORN!'); }
  // screen text
  let state;
  // P17: only what the machine is doing (no next-step advice: that's what HINTS are for)
  if (S.broken) state = 'CUTTER BROKEN!';
  else if (S.msg) state = S.msg;
  else if (S.running) state = S.job === 'measure' ? 'MEASURING TOOL...' : S.job === 'toolchange' ? 'GOING TO TOOL CHANGE...' : 'RUNNING PROGRAM ' + S.prog + '...';
  else if (st === 'torn') state = 'PAPER TORN';
  else if (st === 'green') state = 'paper pinched (green)';
  else if (st === 'yellow') state = 'paper tight (yellow)';
  else if (st === 'drag') state = 'paper dragging';
  else if (over() && z < STOCK_TOP - EPS) state = 'IN THE METAL!';
  else if (st === 'free') state = 'paper slides freely';
  else if (S.p.every((v, i) => Math.abs(v - HOME[i]) < EPS)) state = 'at HOME';
  else state = 'ready';
  $('rx').textContent = 'X ' + fmt(S.p[0] - S.zero[0]);
  $('ry').textContent = 'Y ' + fmt(S.p[1] - S.zero[1]);
  $('rz').textContent = 'Z ' + fmt(zKnown() - S.zero[2]);
  $('state').textContent = state;
  $('tapText').textContent = 'taps ' + S.taps;
  return st;
}

// ---------- every frame ----------
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  // error flash
  if (S.flash > 0) {
    S.flash -= dt;
    if (S.flash <= 0) S.flash = 0;   // message stays until the next button or key
  }
  panel.classList.toggle('err', S.flash > 0 && Math.floor(S.flash / 0.18) % 2 === 0);
  // P16 hint timers: hint hides after 5 s; after a pause, offer a hint (X closes it until the next pause)
  if (hintUntil && now >= hintUntil) { hideHint(); lastPoke = now; }   // the pause clock starts again after a hint
  if (costUntil && now >= costUntil) { costUntil = 0; showHint(); }
  if (S.running || S.done || certOpen() || S.hintNow >= 0) lastPoke = now;
  else if (!TRAINING && !offerShut && now - lastPoke >= PAUSE_SECS * 1000 && $('hintOffer').hidden) $('hintOffer').hidden = false;
  // running the program
  if (S.running) {
    let budget = (S.path.length && S.path[0][1] ? 10 : 2.5) * dt;
    while (S.running && budget > 0) {
      const [target, rapid] = S.path[0];
      const p = S.p, d = Math.hypot(target[0] - p[0], target[1] - p[1], target[2] - p[2]);
      let p1;
      if (d <= budget) { p1 = target.slice(); S.path.shift(); budget -= d; }
      else { p1 = p.map((v, i) => v + (target[i] - v) * budget / d); budget = 0; }
      cutMove(p, p1);
      S.p = p1;
      if (!S.path.length) {
        S.running = false;
        const job = S.job; S.job = '';
        if (job === 'program') { S.msg = 'PROGRAM ' + S.prog + ' DONE'; if (S.prog === 2) finished(); }
        else if (S.after) { const f = S.after; S.after = null; f(); }
      }
      else if (S.path[0][1] !== rapid) budget = budget * (S.path[0][1] ? 10 / 2.5 : 2.5 / 10);
    }
  }
  const st = update();
  // paper slides back and forth like a hand moving it; less as it drags, none when pinched
  if (S.paperIn && !S.torn && !S.running) {
    const amp = { free: 0.35, drag: 0.08 }[st] || 0;
    if (amp) {
      S.phase += dt * (st === 'free' ? 8 : 4);
      paper.position.z = -(TOOL_Y - 1.2 + amp * Math.sin(S.phase));
      paper.rotation.y = st === 'drag' ? rnd(-2, 2) * Math.PI / 180 : 0;
    }
  }
  // paper bits falling after a tear
  for (const r of S.rain) {
    const o = r[0];
    if (o.position.y > STOCK_TOP + 0.005) { o.position.y = Math.max(STOCK_TOP + 0.005, o.position.y - r[1] * dt); o.rotation.x += dt * 3; }
  }
  if (topDirty) { topGeo.attributes.position.needsUpdate = true; topGeo.attributes.color.needsUpdate = true; topGeo.computeVertexNormals(); topDirty = false; }
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

// ---------- certificate (Program 12, scored in Program 13) ----------
// A clean run: ZERO X and ZERO Y on the pencil cross, ZERO Z with the paper pinched,
// no cuts into the block before RUN, and the program ran to the end.
const cert = $('cert');
const certOpen = () => !cert.hidden || !$('scoreBox').hidden || !$('toolBox').hidden || !$('progBox').hidden;
// P17: CERTIFICATE button is grey until a clean run is done
function certBtn() { $('certBtn').classList.toggle('ready', !!S.certReady); }
// P17: SCORE shows hints and taps so far; accuracy and the total once the program has run
function openScore() {
  const h = Math.max(0, 10 - S.hints), f = S.final;
  let t = '<h2>Score</h2><div class="srow"><b>Hints</b><span>' + (f ? f.hints : h) + ' / 10</span></div><div class="snote">' +
    (S.hints ? S.hints + (S.hints === 1 ? ' hint' : ' hints') + ' used' : 'no hints used') + '</div>';
  if (f) {
    t += '<div class="srow"><b>Accuracy</b><span>' + f.acc + ' / 10</span></div><div class="snote">X off ' + (f.xo / 1000).toFixed(3) +
      ' in, Y off ' + (f.yo / 1000).toFixed(3) + ' in</div>' +
      '<div class="srow"><b>Taps</b><span>' + f.taps + ' / 10</span></div><div class="snote">' + (S.best + f.extra) + ' taps, best possible ' + S.best + '</div>' +
      '<div class="srow tot"><b>Total</b><span>' + (f.hints + f.acc + f.taps) + ' / 30</span></div>' +
      '<div class="snote">' + (S.certReady ? 'Clean run: press CERTIFICATE to get it.' : 'No certificate: ' + whyNot() + '.') + '</div>';
  } else {
    t += '<div class="srow"><b>Taps so far</b><span>' + S.taps + '</span></div><div class="snote">Fewer is better.</div>' +
      '<div class="srow"><b>Accuracy</b><span>&mdash;</span></div><div class="snote">Shown after the program runs.</div>';
  }
  $('scoreBody').innerHTML = t;
  $('scoreBox').hidden = false;
}
$('scoreClose').addEventListener('click', () => { $('scoreBox').hidden = true; });
// P18: TOOL and PROGRAM pickers
function closeBoxes() { $('toolBox').hidden = $('progBox').hidden = true; }
function openBox(id) {
  if (id === 'toolBox') {
    $('toolList').innerHTML = TOOL_GROUPS.map(([g, ids]) => '<div class="lbl">' + g + '</div><div class="pick">' +
      ids.map(k => '<button class="' + (k === S.tool ? 'run' : 'grey') + '" data-tool="' + k + '">' + TOOLS[k].name + '</button>').join('') + '</div>').join('');
    $('toolList').querySelectorAll('button').forEach(b => b.addEventListener('click', () => loadTool(b.dataset.tool)));
  } else {
    $('progList').innerHTML = PROGRAMS.map(P => '<button class="' + (P.n === S.prog ? 'run' : 'grey') + ' prog" data-prog="' + P.n + '"><b>' + P.n + ' \u00b7 ' + P.name +
      '</b><span>' + P.what + '<br>Tool: ' + TOOLS[P.tool].name + '</span></button>').join('');
    $('progList').querySelectorAll('button').forEach(b => b.addEventListener('click', () => { S.prog = +b.dataset.prog; closeBoxes(); poke(); }));
  }
  $(id).hidden = false;
}
document.querySelectorAll('.boxClose').forEach(b => b.addEventListener('click', closeBoxes));
const laserBtn = document.querySelector('button[data-a="LASER"]');
function whyNot() {
  S.xyOff = Math.hypot(S.zero[0], S.zero[1]);
  if (S.xyOff > XY_OK + EPS) return 'ZERO X / ZERO Y was ' + S.xyOff.toFixed(3) + ' in off the pencil cross (needs 0.020 or less)';
  if (!S.zOK) return 'ZERO Z was not set with the paper green';
  if (S.gouged) return 'the tool cut into the block before RUN';
  return '';
}
// P16 scores, each out of 10
const thou = v => Math.round(Math.abs(v) * 1000);
function scores() {
  const xo = thou(S.zero[0]), yo = thou(S.zero[1]);
  const extra = Math.max(0, S.taps - S.best);
  return {
    hints: Math.max(0, 10 - S.hints),
    acc: Math.max(0, 10 - (xo + yo)), xo, yo,          // 1 point off for each thousandth off the cross
    taps: Math.max(0, 10 - Math.floor(extra / 4)), extra, // 1 point off for every 4 taps over the best possible (0-3 extra is still 10)
  };
}
function finished() {
  const ok = S.certRun && !whyNot();
  S.certRun = false; S.done = true;
  S.final = scores();
  if (ok) { S.msg = 'PROGRAM 2 DONE - clean run: certificate ready'; S.certReady = true; }
  else S.msg = 'PROGRAM 2 DONE - no certificate: ' + whyNot();
  certBtn();
}
function openCert() {
  $('certAsk').hidden = false; $('certShow').hidden = true;
  const c = S.final, tot = c.hints + c.acc + c.taps;
  $('certHints').innerHTML =
    'Hints: ' + c.hints + ' / 10 &nbsp;(' + (S.hints ? S.hints + ' used' : 'none used') + ')<br>' +
    'Accuracy: ' + c.acc + ' / 10 &nbsp;(X off ' + (c.xo / 1000).toFixed(3) + ', Y off ' + (c.yo / 1000).toFixed(3) + ')<br>' +
    'Taps: ' + c.taps + ' / 10 &nbsp;(' + S.taps + ' taps, best possible ' + S.best + ')<br>' +
    '<span style="font-size:20px">Total: ' + tot + ' / 30</span>' +
    (tot < 30 ? '<div style="font-weight:400; margin-top:6px">To raise it: no hints, zero right on the cross (use the .001 step), and use big steps first, then small ones, so you need fewer taps. RESET to try again.</div>' : '');
  cert.hidden = false;
  $('certName').focus();
}
function showCert() {
  const name = $('certName').value.trim().replace(/\s+/g, ' ');
  if (!/[A-Za-z0-9]/.test(name)) { $('certName').focus(); return; }
  const now = new Date(), ymd = todayYMD(now);
  $('cName').textContent = name;
  $('cDate').textContent = now.toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });
  const c = S.final;
  $('cCode').textContent = makeCode(name, ymd, [c.hints, c.acc, c.taps]);
  $('cScore').textContent = (c.hints + c.acc + c.taps) + ' / 30';
  $('cHints').textContent = c.hints + ' / 10 \u00b7 ' + (S.hints === 0 ? 'no hints used' : S.hints + (S.hints === 1 ? ' hint' : ' hints') + ' used');
  $('cAcc').textContent = c.acc + ' / 10 \u00b7 X off ' + (c.xo / 1000).toFixed(3) + ' in, Y off ' + (c.yo / 1000).toFixed(3) + ' in';
  $('cTaps').textContent = c.taps + ' / 10 \u00b7 ' + S.taps + ' taps (best possible ' + S.best + ')';
  $('cZ').textContent = 'paper pinched (green)';
  $('certAsk').hidden = true; $('certShow').hidden = false;
}
$('certGo').addEventListener('click', showCert);
$('certName').addEventListener('keydown', e => { if (e.key === 'Enter') showCert(); });
$('certPrint').addEventListener('click', () => window.print());
document.querySelectorAll('.certClose').forEach(b => b.addEventListener('click', () => { cert.hidden = true; }));

// ---------- views ----------
const TARGET = new THREE.Vector3(0, STOCK_TOP, -TOOL_Y);
// P18: CLOSE keeps the angle you're looking from and zooms in on the cutter in two steps
let closeLv = 0;
function setView(v) {
  VSEEN[v] = true;   // P21: basic-training arrows ask for Top, then Close, then Front
  if (v === 'VCLOSE') {
    closeLv = closeLv === 1 ? 2 : 1;
    const dir = camera.position.clone().sub(controls.target).normalize();
    controls.target.set(S.p[0], STOCK_TOP, -TOOL_Y);
    camera.position.copy(controls.target).addScaledVector(dir, closeLv === 1 ? 3.0 : 0.9);
    controls.update();
    return;
  }
  closeLv = 0;
  controls.target.copy(TARGET);
  if (v === 'VTOP') camera.position.set(0, STOCK_TOP + 9, -TOOL_Y + 5);   // steep, from the front, so the spindle doesn't hide the laser cross
  else if (v === 'VFRONT') camera.position.set(0, STOCK_TOP + 0.5, -TOOL_Y + 12);
  else { controls.target.set(0.5, 3, 0.5); camera.position.set(10, 12, 16); }
  controls.update();
}

// ---------- input ----------
const KEYS = { ArrowRight: 'X+', ArrowLeft: 'X-', ArrowUp: 'Y+', ArrowDown: 'Y-', PageUp: 'Z+', PageDown: 'Z-',
  Digit1: 'S1', Digit2: 'S2', Digit3: 'S3', Digit4: 'S4', Numpad1: 'S1', Numpad2: 'S2', Numpad3: 'S3', Numpad4: 'S4',
  KeyP: 'PAPER', KeyR: 'RESET', KeyT: 'VTOP', KeyF: 'VFRONT', KeyV: 'V3D', KeyC: 'VCLOSE', KeyL: 'LASER', KeyM: 'MEASURE' };
window.addEventListener('keydown', e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.code !== 'Escape' && certOpen()) return;   // typing a name or reading the score: don't jog
  if (e.code === 'Escape') {
    if (!$('scoreBox').hidden || !$('toolBox').hidden || !$('progBox').hidden) { $('scoreBox').hidden = true; closeBoxes(); return; }
    if (S.running) { S.running = false; S.certRun = false; S.path = []; S.job = ''; S.after = null; error('STOPPED'); }
    return;
  }
  const a = KEYS[e.code];
  if (!a) return;
  e.preventDefault();
  act(a);
});
document.querySelectorAll('#panel button').forEach(b => b.addEventListener('click', () => { act(b.dataset.a); b.blur(); }));

// phone layout (P16): the lesson link line at the very top, then the PAPER / ZERO row,
// so the readout sits right above the jog buttons. Computer: link line on the machine, setup row in the panel.
const topBar = $('topBar'), crumb = $('crumb'), setupBox = $('setupBox'), phone = window.matchMedia('(max-width: 760px)');
function placeHints() {
  if (phone.matches) { topBar.hidden = false; topBar.append(crumb, setupBox); }
  else { topBar.hidden = true; $('view').prepend(crumb); $('state').after(setupBox); }
}
phone.addEventListener('change', placeHints);
placeHints();

setTool('em4');
setStep('S3');
showHint();
setView('V3D');
resize();
requestAnimationFrame(frame);
window.NOMAD_SIM = S; window.NOMAD_TOP = topPos;   // for testing
