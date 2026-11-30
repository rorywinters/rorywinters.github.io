// ==========================================================
//  ROAD READY MULTIPLAYER - M1 (copy of Road Ready P6 with up to 4 drivers)
//  Everything below is the single-player sim, plus a MULTIPLAYER layer
//  (search for "MP"): other players are real cars in the right-of-way lists
//  (waitingAt / boxBusy / lights / roundabout), touching another player is a
//  CRASH for both, the host runs the traffic and people walking and sends them
//  to everyone; the others draw the host's traffic. Lobby + network: multi.js, net.js.
// ==========================================================
//  ROAD READY - PROGRAM 6 (browser driving simulator, Three.js)
//  P6: TRAFFIC LIGHTS at the centre intersection (poles with mast arms, red /
//  amber / green heads, a timed cycle; Manitoba rules: stop on red, stop on
//  amber if you safely can, right on red only after a full stop and when clear,
//  a left turn on green yields to oncoming cars, people walking go first) and a
//  single-lane ROUNDABOUT on the east street (counter-clockwise, raised island,
//  splitter islands, yield lines, crosswalks set back; slow to 30 km/h, look
//  left, yield to cars already in it, don't stop inside, signal right before
//  your exit). AI cars obey both. GPS: 'Take the 2nd exit'; the route goes
//  through the lights and the roundabout; 8 intersections to finish.
//  New default start: backed into a parking spot, you PULL FORWARD out
//  (scenario 2 is the old back-out start).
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
// MP: multiplayer state. remotes = the other players (id -> a driver object with the same field names as P)
const MP = { on: false, host: false, running: false, lobby: true, myId: 0, remotes: new Map(), fails: 0, finished: 0, onCrash: null, onFail: null };
const turnOf = (s) => (s < 0 ? 'L' : s > 0 ? 'R' : 'S');
// every driver on the road: you, then the other players (MP)
function drivers() {
  if (!MP.on) return [P];
  const out = [P];
  for (const D of MP.remotes.values()) if (D.shown) out.push(D);
  return out;
}
const nearestDriver = (x, z) => Math.min(...drivers().map(D => Math.hypot(D.x - x, D.z - z)));

const NODES = [];
for (const j of [-1, 0, 1]) for (const i of [-1, 0, 1]) NODES.push({ i, j, x: i * B, z: j * B, id: NODES.length });
const nodeAt = (i, j) => NODES.find(n => n.i === i && n.j === j);
const exitDir = (d, t) => t === 'L' ? left(d) : t === 'R' ? right(d) : d;
const exitNode = (n, e) => nodeAt(n.i + Math.round(e[0]), n.j + Math.round(e[1]));
// P6: the centre corner has TRAFFIC LIGHTS, the middle of the east street has a ROUNDABOUT
const SIG_NODE = nodeAt(0, 0), RB_NODE = nodeAt(1, 0);
SIG_NODE.sig = true; RB_NODE.round = true;
// signal cycle (seconds): north-south green, amber, all red, then east-west green, amber, all red
const SIG = { g: 12, y: 3.5, ar: 1.5, t0: 0 };
SIG.cyc = 2 * (SIG.g + SIG.y + SIG.ar);
// roundabout sizes (m from its centre): island, outer edge, the path cars drive, yield line, crosswalk, splitter islands
const RB = { r0: 6, r1: 12.5, rc: 9.25, yl: 13, cw: 19.5, s0: 12.8, s1: 26, zone: 40, inOff: 0.6, outOff: 0.6 };
const RB_LIMIT = 30;
const angOf = (vx, vz) => Math.atan2(-vz, vx);                 // map angle: 0 = east, +90 deg = north (counter-clockwise seen from above)
const wrap2 = (a) => ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
const rbPt = (n, th, r) => [n.x + r * Math.cos(th), n.z - r * Math.sin(th)];
const rbTan = (th) => [-Math.sin(th), -Math.cos(th)];         // the way traffic flows round (counter-clockwise)
const legAng = (a) => angOf(-DIRS[a][0], -DIRS[a][1]);         // the leg that traffic coming FROM side a drives in on
function lineX(p, u, q, v) {                                  // where line p + t u meets line q + s v
  const den = u[0] * v[1] - u[1] * v[0];
  if (Math.abs(den) < 1e-6) return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const t = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / den;
  return [p[0] + u[0] * t, p[1] + u[1] * t];
}
let now = 0;
function sigPhase(a) {          // 'G', 'Y' or 'R' for traffic coming from side a, and seconds left in that colour
  const t = wrap2((now - SIG.t0) * 2 * Math.PI / SIG.cyc) * SIG.cyc / (2 * Math.PI), half = SIG.cyc / 2;
  const u = a % 2 === 0 ? t : (t + half) % SIG.cyc;
  if (u < SIG.g) return ['G', SIG.g - u];
  if (u < SIG.g + SIG.y) return ['Y', SIG.g + SIG.y - u];
  return ['R', SIG.cyc - u];
}
const lightFor = (a) => sigPhase(a)[0];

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
  // P6: YIELD (red-bordered white triangle, point down, as in Canada)
  yieldS: canvasTex(256, 256, (g, w) => {
    const tri = (m) => { g.beginPath(); g.moveTo(m, 22 + m * 0.6); g.lineTo(w - m, 22 + m * 0.6); g.lineTo(w / 2, 236 - m * 1.1); g.closePath(); };
    g.fillStyle = '#fff'; tri(2); g.fill(); g.fillStyle = '#c4161c'; tri(8); g.fill(); g.fillStyle = '#fff'; tri(40); g.fill();
  }),
  // P6: traffic signal ahead: yellow diamond with a signal head
  sigAhead: canvasTex(256, 256, (g, w) => {
    diamond(g, w);
    g.fillStyle = '#111'; g.fillRect(w / 2 - 30, 52, 60, 152);
    [['#e8231b', 88], ['#f5c400', 128], ['#1fae4b', 168]].forEach(([c, y]) => { g.fillStyle = c; g.beginPath(); g.arc(w / 2, y, 17, 0, 7); g.fill(); });
  }),
  // P6: roundabout ahead: yellow diamond with three arrows going counter-clockwise
  rbAhead: canvasTex(256, 256, (g, w) => {
    diamond(g, w);
    g.strokeStyle = '#111'; g.fillStyle = '#111'; g.lineWidth = 15;
    for (let k = 0; k < 3; k++) {
      const a0 = -Math.PI / 2 - k * 2 * Math.PI / 3 - 0.35, a1 = a0 - 1.25;     // canvas angles: smaller = counter-clockwise on screen
      g.beginPath(); g.arc(w / 2, w / 2, 56, a0, a1, true); g.stroke();
      const hx = w / 2 + 56 * Math.cos(a1), hy = w / 2 + 56 * Math.sin(a1), tx = Math.sin(a1), ty = -Math.cos(a1);   // arrow head pointing along the turn
      g.beginPath(); g.moveTo(hx + tx * 24, hy + ty * 24); g.lineTo(hx - ty * 17 - tx * 4, hy + tx * 17 - ty * 4); g.lineTo(hx + ty * 17 - tx * 4, hy - tx * 17 - ty * 4); g.closePath(); g.fill();
    }
  }),
  adv30: canvasTex(256, 128, (g, w, h) => {
    g.fillStyle = '#111'; g.fillRect(0, 0, w, h); g.fillStyle = '#f5c400'; g.fillRect(7, 7, w - 14, h - 14);
    g.fillStyle = '#111'; g.font = 'bold 68px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('30 km/h', w / 2, h / 2 + 4);
  }),
  // P6: chevron board on the roundabout island: go right
  chevron: canvasTex(256, 128, (g, w, h) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#111';
    for (const x of [40, 110, 180]) { g.beginPath(); g.moveTo(x, 14); g.lineTo(x + 30, 14); g.lineTo(x + 62, h / 2); g.lineTo(x + 30, h - 14); g.lineTo(x, h - 14); g.lineTo(x + 32, h / 2); g.closePath(); g.fill(); }
  }),
};
function diamond(g, w) {
  g.fillStyle = '#111'; g.beginPath(); g.moveTo(w / 2, 2); g.lineTo(w - 2, w / 2); g.lineTo(w / 2, w - 2); g.lineTo(2, w / 2); g.closePath(); g.fill();
  g.fillStyle = '#f5c400'; g.beginPath(); g.moveTo(w / 2, 12); g.lineTo(w - 12, w / 2); g.lineTo(w / 2, w - 12); g.lineTo(12, w / 2); g.closePath(); g.fill();
}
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
  school: signMat(TEX.school), endSchool: signMat(TEX.endSchool), stopAhead: signMat(TEX.stopAhead),
  yieldS: signMat(TEX.yieldS), sigAhead: signMat(TEX.sigAhead), rbAhead: signMat(TEX.rbAhead), adv30: signMat(TEX.adv30), chevron: signMat(TEX.chevron) };

// a sign on a post, facing traffic that travels in direction d
function sign(x, z, d, mat, w, h, y = 2.2, plate = null, plateWH = null) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = Math.atan2(-d[0], -d[1]);     // face back toward oncoming traffic
  scene.add(g);
  box(0.08, y + h / 2, 0.08, 0, (y + h / 2) / 2, -0.04, MAT.post, g);
  const front = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  front.position.set(0, y, 0.01); g.add(front);
  if ([SIGN.stopAhead, SIGN.sigAhead, SIGN.rbAhead].includes(mat)) box(w * 0.69, h * 0.69, 0.02, 0, y, -0.02, MAT.post, g).rotation.z = Math.PI / 4;   // P6: diamond back
  else box(w * 0.98, h * 0.98, 0.02, 0, y, -0.02, MAT.post, g);
  if (plate) { const [pw, ph] = plateWH || [w * 0.8, w * 0.3]; const p = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), plate); p.position.set(0, y - h / 2 - ph / 2 - 0.05, 0.01); g.add(p); }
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
// P6: the streets stop a little further back from the roundabout (it is wider than a four-way stop)
function trimEnd(v, c, along) {
  const n = NODES.find(q => q.round && (along === 'x' ? q.z === c && Math.abs(Math.abs(q.x - v) - 9) < 0.01 : q.x === c && Math.abs(Math.abs(q.z - v) - 9) < 0.01));
  return n ? (along === 'x' ? n.x : n.z) + Math.sign(v - (along === 'x' ? n.x : n.z)) * 11.6 : v;
}
for (const c of LINES) for (let k = 0; k < ends.length; k += 2) {
  sideStuff(trimEnd(ends[k], c, 'x'), c, trimEnd(ends[k + 1], c, 'x'), c, 'x');
  sideStuff(c, trimEnd(ends[k], c, 'z'), c, trimEnd(ends[k + 1], c, 'z'), 'z');
}
// intersections: asphalt square, stop lines, crosswalks, stop signs (P6: lights at the centre, a roundabout on the east street)
const SIG_HEADS = [];
const LAMP_COL = { R: [0x3a0b0b, 0xff2a1a], Y: [0x3a2a06, 0xffb21a], G: [0x0b2e16, 0x2bff6e] };
const lampMat = () => new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, fog: false });     // lit lamps shine through night fog
const LAMP_MAT = [0, 1].map(() => ({ R: lampMat(), Y: lampMat(), G: lampMat() }));
const headMat = M(0x17181a, { roughness: 0.6 }), plateYellow = M(0xf5c400, { roughness: 0.6 });
function signalHead(parent, x, y, z, axis) {       // a 3-lamp head: red on top, amber, green; lamp faces local +z
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
  box(0.86, 1.62, 0.02, 0, 0, -0.2, plateYellow, g);       // yellow border of the back plate
  box(0.86, 1.62, 0.02, 0, 0, -0.225, headMat, g);         // its back is black
  box(0.78, 1.54, 0.04, 0, 0, -0.18, headMat, g);         // back plate
  box(0.42, 1.24, 0.3, 0, 0, 0, headMat, g);              // housing
  [['R', 0.38], ['Y', 0], ['G', -0.38]].forEach(([k, ly]) => {
    const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.14, 20), LAMP_MAT[axis][k]); lamp.position.set(0, ly, 0.152); g.add(lamp);
    box(0.36, 0.03, 0.3, 0, ly + 0.17, 0.3, headMat, g);     // hood over the lamp (top and sides), so cross traffic can't read it
    box(0.03, 0.3, 0.3, -0.17, ly + 0.03, 0.3, headMat, g); box(0.03, 0.3, 0.3, 0.17, ly + 0.03, 0.3, headMat, g);
  });
  return g;
}
for (const n of NODES) {
  if (n.round) continue;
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
    if (!n.sig) { sign(n.x - d[0] * (LINE + 0.6) + r[0] * 6.4, n.z - d[1] * (LINE + 0.6) + r[1] * 6.4, d, SIGN.stop, 0.75, 0.75, 2.2, SIGN.way4); continue; }
    // P6: a pole on the far right corner with a mast arm over your lane: one head over the lane, one on the pole
    const g = new THREE.Group();
    g.position.set(n.x + d[0] * (CW + 3.4) + r[0] * 6.6, 0, n.z + d[1] * (CW + 3.4) + r[1] * 6.6);
    g.rotation.y = Math.atan2(-d[0], -d[1]); scene.add(g);      // local +z faces the traffic coming toward it, local +x is that driver's right
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 6.4, 12), MAT.post); pole.position.y = 3.2; g.add(pole);
    box(5.6, 0.16, 0.16, -2.8, 6.0, 0, MAT.post, g);           // mast arm reaching out over the road
    strut(new THREE.Vector3(0, 5.0, 0), new THREE.Vector3(-2.2, 5.96, 0), 0.07, 0.07, MAT.post, g);
    box(0.06, 0.5, 0.06, -4.6, 5.75, 0, MAT.post, g);
    SIG_HEADS.push(signalHead(g, -4.6, 4.75, 0.05, a % 2));     // over the lane (4.6 m in from the pole = your lane)
    SIG_HEADS.push(signalHead(g, -0.42, 3.1, 0.05, a % 2));     // on the pole
    box(0.25, 0.35, 0.18, 0.2, 1.1, 0, headMat, g);             // push-button box for people walking
  }
}
function updateSignals() {
  for (const ax of [0, 1]) {
    const L = lightFor(ax);
    for (const k of ['R', 'Y', 'G']) LAMP_MAT[ax][k].color.setHex(LAMP_COL[k][L === k ? 1 : 0]);
  }
}
// P6: the roundabout: round road, raised island with grass, curbs, splitter islands, yield lines, crosswalks set back
{
  const n = RB_NODE;
  const flat = (geo, m, y) => { const o = new THREE.Mesh(geo, m); o.rotation.x = -Math.PI / 2; o.position.set(n.x, y, n.z); scene.add(o); return o; };
  flat(new THREE.CircleGeometry(RB.r1, 64), MAT.road, 0.015);
  flat(new THREE.RingGeometry(RB.rc - 0.08, RB.rc + 0.08, 64), M(0x55575c), 0.02);        // faint wear line where cars drive
  const isl = new THREE.Mesh(new THREE.CylinderGeometry(RB.r0, RB.r0, 0.22, 64), MAT.curb); isl.position.set(n.x, 0.11, n.z); scene.add(isl);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(RB.r0 - 0.35, RB.r0 - 0.35, 0.3, 64), MAT.grass); top.position.set(n.x, 0.15, n.z); scene.add(top);
  box(0.35, 1.6, 0.35, n.x, 0.9, n.z, MAT.trunk);
  const leaf = new THREE.Mesh(new THREE.SphereGeometry(1.5, 12, 9), MAT.leaf); leaf.position.set(n.x, 2.5, n.z); scene.add(leaf);
  for (let k = 0; k < 8; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.55, 8, 6), MAT.leaf); const t = k * Math.PI / 4 + 0.4; b.position.set(n.x + 3.6 * Math.cos(t), 0.45, n.z + 3.6 * Math.sin(t)); scene.add(b); }
  // outer curb between the streets
  const dl = Math.asin(5 / RB.r1);
  for (let q = 0; q < 4; q++) {
    const t0 = q * Math.PI / 2 + dl, len = Math.PI / 2 - 2 * dl;
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(RB.r1 + 0.05, RB.r1 + 0.05, 0.16, 20, 1, true, t0 + Math.PI / 2, len), MAT.curb);
    wall.position.set(n.x, 0.08, n.z); scene.add(wall);
    flat(new THREE.RingGeometry(RB.r1, RB.r1 + 0.3, 20, 1, t0, len), MAT.curb, 0.16);
  }
  for (let a = 0; a < 4; a++) {
    const d = DIRS[a], r = right(d), at = (s, l) => [n.x - d[0] * s + r[0] * l, n.z - d[1] * s + r[1] * l];
    const along = (s0, s1, l0, l1, h, m, y) => { const c = at((s0 + s1) / 2, (l0 + l1) / 2), L = s1 - s0, W = l1 - l0;
      return d[0] === 0 ? box(W, h, L, c[0], y, c[1], m) : box(L, h, W, c[0], y, c[1], m); };
    // splitter island down the middle of each street, with a gap for the crosswalk
    along(RB.s0, RB.cw - 1.5, -0.65, 0.65, 0.16, MAT.curb, 0.08);
    along(RB.cw + 1.5, RB.s1, -0.65, 0.65, 0.16, MAT.curb, 0.08);
    // yield line: a row of white triangles ("shark teeth") pointing at you
    for (let l = 1.0; l <= 4.6; l += 0.72) {
      const sh = new THREE.Shape(); sh.moveTo(-0.28, 0); sh.lineTo(0.28, 0); sh.lineTo(0, 0.75); sh.closePath();
      const tri = new THREE.Mesh(new THREE.ShapeGeometry(sh), MAT.white); tri.rotation.x = -Math.PI / 2;
      tri.rotation.z = Math.atan2(-d[0], -d[1]) + Math.PI;
      const p = at(RB.yl + 0.1, l); tri.position.set(p[0], 0.034, p[1]); scene.add(tri);
    }
    // crosswalk ladder, with the refuge in the splitter
    for (let k = -4; k <= 4; k++) {
      if (k === 0) continue;
      const c = at(RB.cw, k * 1.1);
      if (d[0] === 0) box(0.55, 0.03, 2.4, c[0], 0.031, c[1], MAT.white); else box(2.4, 0.03, 0.55, c[0], 0.031, c[1], MAT.white);
    }
    // YIELD signs on both sides of your lane, and a chevron board on the island in front of you
    const s1 = at(RB.yl + 0.6, 6.0); sign(s1[0], s1[1], d, SIGN.yieldS, 0.8, 0.8, 2.1);
    const s2 = at(RB.yl + 1.2, 0); sign(s2[0], s2[1], d, SIGN.yieldS, 0.6, 0.6, 1.6);
    const cv = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.75), SIGN.chevron);
    const cp = at(RB.r0 - 0.2, 0); cv.position.set(cp[0], 0.85, cp[1]); cv.rotation.y = Math.atan2(-d[0], -d[1]); scene.add(cv);
    box(1.5, 0.75, 0.03, cp[0] + d[0] * 0.04, 0.85, cp[1] + d[1] * 0.04, MAT.post).rotation.y = Math.atan2(-d[0], -d[1]);
  }
}
// P3: STOP AHEAD signs about 65 m before each stop (where the block is long enough). P6: SIGNAL AHEAD / ROUNDABOUT AHEAD (30 km/h)
for (const n of NODES) for (let a = 0; a < 4; a++) {
  const d = DIRS[a], r = right(d);
  if (!exitNode(n, [-d[0], -d[1]])) continue;          // the street behind must be a full block
  let k = 65; if (Math.abs(n.x - d[0] * k + r[0] * 6.4 - LOT.exitX) < LOT.exitHalf + 3 && Math.abs(n.z - d[1] * k + r[1] * 6.4 - (B + 6.4)) < 1) k = 48;   // P5: not in the lot driveway
  if (n.round) sign(n.x - d[0] * k + r[0] * 6.4, n.z - d[1] * k + r[1] * 6.4, d, SIGN.rbAhead, 0.85, 0.85, 2.5, SIGN.adv30, [0.6, 0.3]);
  else sign(n.x - d[0] * k + r[0] * 6.4, n.z - d[1] * k + r[1] * 6.4, d, n.sig ? SIGN.sigAhead : SIGN.stopAhead, 0.85, 0.85, 2.3);
}
// P3: dashed yellow centre line on every street, not inside the intersections
for (const c of LINES) for (let k = 0; k < ends.length; k += 2) {
  for (const along of ['x', 'z']) {
    const a0 = trimEnd(ends[k], c, along) + 2, a1 = trimEnd(ends[k + 1], c, along) - 2;
    for (let t = a0; t < a1 - 3; t += 9) {
      if (along === 'x') box(3, 0.02, 0.14, t + 1.5, 0.028, c, MAT.yellow); else box(0.14, 0.02, 3, c, 0.029, t + 1.5, MAT.yellow);
    }
  }
}
// speed limit signs just past some intersections
for (const n of NODES) for (let a = 0; a < 4; a++) {
  if ((n.id + a) % 3) continue;
  const d = DIRS[a], r = right(d);   // traffic leaving the node in direction -d ... sign for traffic travelling d away from node
  const e = [-d[0], -d[1]], re = right(e);
  if (!exitNode(n, e)) continue;
  const o = n.round ? 32 : 22;
  sign(n.x + e[0] * o + re[0] * 6.4, n.z + e[1] * o + re[1] * 6.4, e, SIGN.max50, 0.6, 0.8, 2.2);
}

// ---------- school zone (one random block each RESET) ----------
const school = { group: new THREE.Group(), n0: null, n1: null };
scene.add(school.group);
function schoolPairs() {
  const pairs = [];
  for (const n of NODES) for (const e of [[1, 0], [0, 1]]) { const m = exitNode(n, e); if (m && !(n.j === 1 && n.i === -1 && e[0] === 1) && !n.round && !m.round) pairs.push([n, m]); }   // P5: not beside the parking lot; P6: not next to the roundabout
  return pairs;
}
function placeSchool(force) {          // MP: force = [node id, node id] chosen by the host
  school.group.clear();
  const [a, b] = force ? [NODES[force[0]], NODES[force[1]]] : pick(schoolPairs());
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
  {  // P6: the roundabout: island and splitter islands are curb; inside the outer edge is road
    const dx = x - RB_NODE.x, dz = z - RB_NODE.z, r = Math.hypot(dx, dz);
    if (r < RB.r0) return false;
    for (const [al, lat] of [[Math.abs(dx), Math.abs(dz)], [Math.abs(dz), Math.abs(dx)]])
      if (lat < 0.65 && al > RB.s0 && al < RB.s1 && Math.abs(al - RB.cw) > 1.5) return false;
    if (r <= RB.r1) return true;
  }
  for (const c of LINES) {
    if (Math.abs(z - c) <= 5 && Math.abs(x) <= EXT) return true;
    if (Math.abs(x - c) <= 5 && Math.abs(z) <= EXT) return true;
    for (const s of [-1, 1]) {
      if (Math.hypot(x - s * EXT, z - c) <= 14 || Math.hypot(x - c, z - s * EXT) <= 14) return true;
    }
  }
  for (const n of NODES) if (!n.round && Math.abs(x - n.x) <= 8.5 && Math.abs(z - n.z) <= 8.5) return true;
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
function fillLot(list) {          // MP: list = [[x, z, h, colour], ...] from the host, so everyone has the same parked cars
  PARKED.forEach(c => scene.remove(c.mesh)); PARKED.length = 0;
  if (list) list.forEach(([x, z, h, col]) => PARKED.push({ x, z, h, col }));
  else for (let x = LOT.x0 + 2 + STALL / 2; x < LOT.x1 - 2; x += STALL) {
    const mine = Math.abs(x - MY_STALL) < 0.5, beside = Math.abs(Math.abs(x - MY_STALL) - STALL) < 0.5;
    if (!mine && (beside || Math.random() < 0.55)) PARKED.push({ x: x + rnd(-0.15, 0.15), z: ROW_S + rnd(-0.2, 0.2), h: 0 });
    if (Math.abs(x - LOT.exitX) > LOT.exitHalf + 1.5 && Math.random() < 0.45) PARKED.push({ x: x + rnd(-0.15, 0.15), z: ROW_N, h: Math.PI });
  }
  for (const c of PARKED) { c.col = c.col ?? pick(carCols); c.mesh = carMesh(c.col); c.mesh.position.set(c.x, 0, c.z); c.mesh.rotation.y = c.h; c.v = 0; }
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
const LOT_START = { x: MY_STALL, z: ROW_S, h: 0 };            // P5: nose-in to a stall, facing south (you back out)
const LOT_FWD_START = { x: MY_STALL, z: ROW_S, h: Math.PI };   // P6: backed into the stall, facing north (you pull forward out)
// 'lot' = pull forward out of a parking spot, then the town (default); 'lotback' = back out of the spot (harder), then the town; 'stops' = the town only
let SCENARIO = 'lot';
function resetPlayer() {
  const S0 = SCENARIO === 'lot' ? LOT_FWD_START : SCENARIO === 'lotback' ? LOT_START : START;
  Object.assign(P, {
    visSig: false, visRb: false, sigPrev: null, ambD: 0, ambV: 0, entryLight: null, ltChecked: false, rbStopT: 0, rbSigT: -99,
    x: S0.x, z: S0.z, h: S0.h, lot: SCENARIO !== 'stops', lotFwd: SCENARIO === 'lot', chkRear: false, chkShoulder: false, chkL: false, chkR: false, revStarted: false,
    revBlind: 0, backedOut: false, exStop: false, exL: false, exR: false, onWalk: false, entered: false, exitSig: 0, mergeAt: -99, v: 0, wheel: 0, gas: 0, brake: false, signal: 0, look: 0, yaw: 0,
    node: null, s: 999, stoppedAtLine: false, arr: null, arrEff: null, lookedL: false, lookedR: false,
    inNode: null, entryH: 0, signalAtLine: 0, gps: null, gpsFor: null, stops: 0, overSpeedT: 0, okT: 0,
    t: 0, done: false, failed: false, keyL: false, keyR: false, dragging: false, stoppedOverLine: false,
    hold: 0, wasGas: false, gear: P.trans === 'manual' ? 'N' : 'P', clutch: false, lights: false, darkT: 0, stalled: false, wiper: 0, blindT: 0,
  });
}

// ---------- traffic ----------
let AI = [], PEDS = [];
function buildPath(n, a, turn, s0) { return n.round ? buildPathRound(n, a, turn, s0) : buildPathStop(n, a, turn, s0); }
// P6: a path round the roundabout: in to the yield line, curve right onto the circle, round counter-clockwise, curve right off at the exit
function bez(out, p0, c, p1, k) { for (let q = 1; q <= k; q++) { const t = q / k, a0 = (1 - t) * (1 - t), a1 = 2 * t * (1 - t), a2 = t * t; out.push([a0 * p0[0] + a1 * c[0] + a2 * p1[0], a0 * p0[1] + a1 * c[1] + a2 * p1[1]]); } }
function buildPathRound(n, a, turn, s0) {
  const d = DIRS[a], r = right(d), e = exitDir(d, turn), re = right(e);
  const far = [n.x - d[0] * s0 + r[0] * LANE, n.z - d[1] * s0 + r[1] * LANE];
  const yl = [n.x - d[0] * RB.yl + r[0] * LANE, n.z - d[1] * RB.yl + r[1] * LANE];
  const thIn = legAng(a) + RB.inOff;
  let thOut = angOf(e[0], e[1]) - RB.outOff;
  while (thOut < thIn + 0.05) thOut += 2 * Math.PI;
  const pIn = rbPt(n, thIn, RB.rc), pOut = rbPt(n, thOut, RB.rc);
  const xl = [n.x + e[0] * RB.yl + re[0] * LANE, n.z + e[1] * RB.yl + re[1] * LANE];
  const pts = [far, yl];
  bez(pts, yl, lineX(yl, d, pIn, rbTan(thIn)), pIn, 8);
  const kIn = pts.length - 1;
  const steps = Math.max(1, Math.ceil((thOut - thIn) / 0.12));
  for (let q = 1; q <= steps; q++) pts.push(rbPt(n, thIn + (thOut - thIn) * q / steps, RB.rc));
  const kArc = pts.length - 1;
  bez(pts, pOut, lineX(pOut, rbTan(thOut), xl, [-e[0], -e[1]]), xl, 8);
  const kOut = pts.length - 1;
  const endLen = exitNode(n, e) ? B - 30 : 60;
  pts.push([n.x + e[0] * endLen + re[0] * LANE, n.z + e[1] * endLen + re[1] * LANE]);
  const cum = [0];
  for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
  return { pts, cum, uStop: cum[1] - CAR_HALF, uIn: cum[kIn], uArc: cum[kArc], uOut: cum[kOut] + CAR_HALF, len: cum[cum.length - 1], round: true, thIn, thOut };
}
function buildPathStop(n, a, turn, s0) {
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
let carIds = 1;
function spawnCar(n, a, turn, s0, cruise = rnd(10, 12.5)) {
  const col = pick(carCols);
  const c = { id: carIds++, s0, col, node: n, a, turn, path: buildPath(n, a, turn, s0), u: 0, v: cruise * 0.9, cruise, state: 'approach',
    arr: null, waitT: 0, mesh: carMesh(col), x: 0, z: 0, h: 0, braking: false };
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
let pedIds = 1;
function spawnPed(n, side, delay) {
  const d = DIRS[side], r = right(d), dir = Math.random() < 0.5 ? 1 : -1;
  const cw = n.round ? RB.cw : CW;
  const mid = [n.x - d[0] * cw, n.z - d[1] * cw];
  const g = pedMesh();
  const p = { id: pedIds++, node: n, side, mid, r, dir, t: -delay, off: -7.8 * dir, speed: rnd(1.1, 1.5), mesh: g, x: 0, z: 0 };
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
    const near = drivers().some(D => Math.abs(D.v) > 0.2 && [-1.5, 0, 1.5].some(k => Math.hypot(D.x + Math.sin(D.h) * k - nx, D.z + Math.cos(D.h) * k - nz) < 2.6));
    if (!near) { w.x += w.dx * w.speed * dt; w.z += w.dz * w.speed * dt; w.gone += w.speed * dt; }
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
  // you, and (MP) the other players stopped at this intersection, with the time they stopped
  for (const D of drivers()) if (D.node === n && D.stoppedAtLine && !D.inNode && D.arrEff != null) list.push({ who: D, a: D.a, turn: turnOf(D.signal), arr: D.arrEff });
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
  for (const D of drivers()) {          // MP: every player, not only you
    if (X.who === D) continue;
    // a driver rolling forward from the line = they've taken their turn (other drivers wait)
    if (D.node === n && D.stoppedAtLine && !D.inNode && D.v > 0.3) return 'car';
    if (D.inNode === n && conflicts(D.a, turnOf(D.signalAtLine), X.a, X.turn)) return 'car';
  }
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

// ---------- P6: traffic lights: who may go ----------
const toLine = (c) => c.path.uStop - c.u;
// an oncoming car (going straight or right) that a left turn from side a must wait for; T = seconds of gap needed
function oncomingFor(n, a, T, ignore) {
  const o = (a + 2) % 4;
  for (const v of AI) {
    if (v === ignore || v.node !== n || v.a !== o || v.turn === 'L') continue;
    if (v.state === 'crossing') { const sv = dot([n.x - v.x, n.z - v.z], DIRS[o]); if (sv > -2) return v; continue; }
    if (v.state === 'approach' && v.v > 1.5 && (lightFor(o) !== 'R' || v.commitY) && toLine(v) / v.v < T) return v;
    if (ignore && (v.state === 'waiting' || (v.state === 'approach' && toLine(v) < 15)) && lightFor(o) === 'G'
      && !AI.some(q => q !== v && q.node === n && q.a === o && (q.state === 'approach' || q.state === 'waiting') && toLine(q) < toLine(v))) return v;   // first in line, about to go on the green
  }
  const asker = ignore || P;           // MP: the other players are oncoming traffic too
  for (const D of drivers()) {
    if (D === asker || D.a !== o) continue;
    if (D.node === n && !D.inNode && turnOf(D.signal) !== 'L' && D.v > 1 && lightFor(o) !== 'R' && (D.s - CAR_HALF_P - LINE) / D.v < T) return D;
    if (D.inNode === n && D.signalAtLine >= 0 && Math.hypot(D.x - n.x, D.z - n.z) < 12) return D;
    if (ignore && D.node === n && !D.inNode && turnOf(D.signal) !== 'L' && lightFor(o) === 'G' && (D.s - CAR_HALF_P - LINE) < 12) return D;   // hotfix Nov 30: a player waiting at the line goes first on the green (left-turners wait)
  }
  return null;
}
// cars on the cross street still in the middle of the intersection (they went on the amber)
function sigBoxBusy(n, a, turn, who) {
  for (const v of AI) {
    if (v === who || v.node !== n || v.state !== 'crossing' || !conflicts(v.a, v.turn, a, turn)) continue;
    if (turn === 'L' && v.a === (a + 2) % 4) continue;          // a left turn may pull in and wait for oncoming cars
    if (Math.hypot(v.x - n.x, v.z - n.z) < (who === P ? 7.5 : 12)) return v;
  }
  for (const D of drivers()) if (D !== who && D.inNode === n && D.a % 2 !== a % 2 && Math.hypot(D.x - n.x, D.z - n.z) < (who === P ? 7.5 : 12)) return D;
  return null;
}
// a right turn on a red light: wait for anything heading into the same street, and for people walking
function redRightBlocked(n, a, who) {
  const e = right(DIRS[a]);
  for (const v of AI) {
    if (v === who || v.node !== n || v.a === a) continue;
    const ve = exitDir(DIRS[v.a], v.turn);
    if (Math.abs(ve[0] - e[0]) + Math.abs(ve[1] - e[1]) > 0.1) continue;
    if (v.state === 'crossing' || (v.state === 'approach' && lightFor(v.a) === 'G' && toLine(v) < 30 && v.v > 2)) return 'car';
  }
  for (const D of drivers()) {
    if (D === who) continue;
    if (D.node === n && !D.inNode && D.a !== a && lightFor(D.a) === 'G' && D.v > 1 && D.s < 50) return 'car';
    if (D.inNode === n && (who !== P || D.a !== a)) return 'car';
  }
  if (pedBlocks(n, [a, dirIndex([-e[0], -e[1]])])) return 'ped';
  return '';
}
// ---------- P6: the roundabout: who is going round, and may I go in? ----------
function ringVehicles(n) {
  const out = [];
  for (const c of AI) {
    if (c.node !== n || (c.state !== 'crossing' && c.state !== 'exit') || c.u < c.path.uStop + 1) continue;
    const r = Math.hypot(c.x - n.x, c.z - n.z);
    if (r > RB.r1 + 1.5) continue;
    out.push({ who: c, th: angOf(c.x - n.x, c.z - n.z), r, v: c.v, thOut: c.path.thOut, exiting: c.u > c.path.uArc || c.state === 'exit' });
  }
  for (const D of drivers()) if (D.inNode === n) {
    const r = Math.hypot(D.x - n.x, D.z - n.z);
    if (r < RB.r1 + 1.5) out.push({ who: D, th: angOf(D.x - n.x, D.z - n.z), r, v: D.v, exiting: false });
  }
  return out;
}
// '' = clear to go in from side a. strict = the player's check (only clear cases fail)
function rbBlocked(who, a, n, strict) {
  const thE = legAng(a) + RB.inOff;
  for (const V of ringVehicles(n)) {
    if (V.who === who || V.exiting) continue;
    const up = wrap2(thE - V.th);                     // how far round V still has to go to reach where I join
    if (!strict && up > 2 * Math.PI - 0.5) return 'car';  // just past where I join: give it room
    if (up < (strict ? 1.05 : 2.1)) {
      if (V.thOut !== undefined && wrap2(V.thOut - V.th) < up - 0.1) continue;   // it gets off before it reaches me
      if (strict && Math.abs(V.v) < 0.5) continue;
      return 'car';
    }
  }
  return '';
}

// ---------- scenarios: what's waiting at the next stop ----------
function prepareNode(n, D = P) {      // MP: D = the driver coming up to n (only the host makes traffic)
  if (MP.on && !MP.host) return;
  if (MP.on && now - (n.prepT ?? -99) < 8) return;      // MP: another player just made traffic here
  n.prepT = now;
  const old = new Set(AI);
  // clear far-away leftovers
  AI = AI.filter(c => { const keep = nearestDriver(c.x, c.z) < 170; if (!keep) removeCar(c); return keep; });
  const dist = Math.max(10, D.s - LINE - CAR_HALF);
  const eta = dist / Math.max(D.v, 8) + 2.5;
  const others = [0, 1, 2, 3].filter(a => a !== D.a);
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
  if (Math.random() < 0.3 && D.s > 60) {
    const k = Math.random() < 0.6 ? 1 : 2;
    for (let q = 0; q < k; q++) {
      const s0 = D.s - 26 - q * 9;
      if (s0 > LINE + 6) { const c = spawnCar(n, D.a, pick(validTurns(D.a)), s0, 7.5); c.v = Math.min(c.v, 7); }
    }
  }
  // a car behind you (you'll see it in the mirror)
  if (Math.random() < 0.35 && D.s + 30 < B - 12) {
    const c = spawnCar(n, D.a, pick(validTurns(D.a)), D.s + 30, 11);
    c.v = D.v;
  }
  // P6: a car or two already going round the roundabout
  if (n.round) for (let q = 0; q < 2; q++) if (Math.random() < 0.5) {
    const a = pick(others), c = spawnCar(n, a, pick(validTurns(a)), 40, rnd(9, 11));
    c.u = c.path.uIn + rnd(0, Math.max(0.1, c.path.uArc - c.path.uIn - 3)); c.state = 'crossing'; c.go = true; c.v = 6;
    if (AI.some(o => o !== c && Math.hypot(o.x - c.x, o.z - c.z) < 9) || ringVehicles(n).length > 3) { AI.splice(AI.indexOf(c), 1); removeCar(c); }
    else Object.assign(c, pathPos(c));
  }
  // people walking
  if (Math.random() < 0.45) {
    const k = Math.random() < 0.7 ? 1 : 2;
    for (let q = 0; q < k; q++) spawnPed(n, Math.floor(Math.random() * 4), Math.max(0, eta + rnd(-6, 2)));
  }
  // MP: never drop a new car on top of (or right in front of) another player
  if (MP.on) {
    const clash = (c) => drivers().some(Q => Q !== D && Math.hypot(Q.x - c.x, Q.z - c.z) < 10);
    for (const c of AI.filter(q => !old.has(q) && q.u === 0 && clash(q))) {      // start it further back (it queues behind that player)
      AI.splice(AI.indexOf(c), 1); removeCar(c);
      const s0 = Math.min(B - 12, c.s0 + 20);
      if (s0 > c.s0 + 5) { const c2 = spawnCar(n, c.a, c.turn, s0, c.cruise); if (clash(c2)) { AI.splice(AI.indexOf(c2), 1); removeCar(c2); } }
    }
    AI = AI.filter(c => { const bad = !old.has(c) && clash(c); if (bad) removeCar(c); return !bad; });
  }
}

// ---------- GPS ----------
function chooseGps(n, a) {
  const d = DIRS[a];
  const ok = ['S', 'L', 'R'].filter(t => exitNode(n, exitDir(d, t)));
  if (MP.on && P.mpFirst && n === SIG_NODE && P.stops === 0) return 'S';   // MP: each player's first turn goes a different way (north, east, south, west)
  // P6: the route takes you through the traffic lights, then the roundabout, then anywhere
  const target = !P.visSig && n !== SIG_NODE ? SIG_NODE : !P.visRb && n !== RB_NODE ? RB_NODE : null;
  if (target && target !== n) {
    const far = (t) => { const m = exitNode(n, exitDir(d, t)); return Math.abs(m.i - target.i) + Math.abs(m.j - target.j); };
    const best = Math.min(...ok.map(far));
    return pick(ok.filter(t => far(t) === best));
  }
  return pick(ok);
}
const EXIT_NO = { R: 1, S: 2, L: 3 }, ORD = ['', '1st', '2nd', '3rd', '4th'];

// ---------- rule breaks ----------
function fail(title, why) {
  if (P.failed || P.done) return;
  P.failed = true;
  if (MP.on) { MP.fails++; if (MP.onFail) MP.onFail(title); }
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
  if (MP.on) return mpRespawn();          // MP: the town keeps going; only you go back to your start spot
  AI.forEach(removeCar); AI = [];
  PEDS.forEach(p => scene.remove(p.mesh)); PEDS = [];
  WALK.forEach(w => scene.remove(w.mesh)); WALK = [];
  resetPlayer();
  fillLot();
  if (P.lot) {          // P5: traffic already on the street, maybe someone walking across the lot
    lotCar(true, rnd(30, 45)); lotCar(false, rnd(50, 80)); lotSpawnT = rnd(2, 5);
    if (Math.random() < 0.75) spawnWalker(MY_STALL + 22, ROW_S - 7, -1, 0, 45, rnd(3, 10));
  }
  SIG.t0 = now - rnd(0, SIG.cyc);          // P6: the lights start at a random point in their cycle
  $('goalText').innerHTML = SCENARIO === 'lot' ? GOAL_LOT_FWD : SCENARIO === 'lotback' ? GOAL_LOT : GOAL_STOPS;
  drops = [];
  placeSchool();
  $('fail').hidden = true; $('done').hidden = true; $('goal').hidden = MP.lobby;    // MP: no GOAL card behind the lobby
  msg('');
  applySky();   // hotfix Nov 30: headlight beam matches the lights setting after RESET
}
let msgT = 0;
const GOAL_TOWN = 'follow the GPS through 8 intersections: four-way stops, a traffic light and a roundabout.';
const GOAL_LOT_FWD = 'Pull forward out of your parking spot, leave the lot and merge into traffic, then ' + GOAL_TOWN + '<small>At the exit: stop before the sidewalk, look both ways, signal, and wait for a gap.</small>';
const GOAL_LOT = 'Back out of your parking spot, leave the lot and merge into traffic, then ' + GOAL_TOWN + '<small>Before you back up: tap the rear-view mirror (M) and do a shoulder check (&darr;). Keep looking back while you reverse. Stop before the sidewalk, look both ways, signal, and wait for a gap.</small>';
const GOAL_STOPS = 'Follow the GPS through 8 intersections (four-way stops, a traffic light and a roundabout) without breaking a rule of the road.';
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

const rbDist = () => Math.hypot(P.x - RB_NODE.x, P.z - RB_NODE.z);
const curLimit = () => P.lot ? LOT_LIMIT : rbDist() < RB.zone ? RB_LIMIT : inSchool(P.x, P.z) ? SCHOOL_LIMIT : LIMIT;
function checkRules(dt) {
  if (P.failed || P.done) return;
  const f = [Math.sin(P.h), Math.cos(P.h)], r = [-f[1], f[0]];
  // curb
  for (const [lx, lz] of [[CAR_HW, CAR_HALF_P], [-CAR_HW, CAR_HALF_P], [CAR_HW, -CAR_HALF_P], [-CAR_HW, -CAR_HALF_P]]) {
    const x = P.x + f[0] * lz - r[0] * lx, z = P.z + f[1] * lz - r[1] * lx;
    if (!onRoad(x, z)) {
      const rr = Math.hypot(x - RB_NODE.x, z - RB_NODE.z);
      if (rr < RB.r0) return fail('DROVE ONTO THE ROUNDABOUT ISLAND', 'Go around the centre island counter-clockwise: keep it on your left and stay in the circle.');
      if (rr < RB.s1 + 1) return fail('HIT THE SPLITTER ISLAND', 'Stay to the right of the raised island in the middle of the street.');
      return fail('HIT THE CURB', 'Your car left the road. Steer to stay in your lane.');
    }
  }
  // wrong side, between intersections
  const nearNode = NODES.some(n => Math.abs(P.x - n.x) < (n.round ? 15 : 13) && Math.abs(P.z - n.z) < (n.round ? 15 : 13));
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
  const limit = curLimit();
  const rbz = !P.lot && rbDist() < RB.zone;
  if (Math.abs(P.v) * 3.6 > limit + 3) { P.overSpeedT += dt; if (P.overSpeedT > 1.5) return fail(rbz ? 'TOO FAST FOR THE ROUNDABOUT' : 'SPEEDING', rbz ? 'Slow down to 30 km/h before you get to a roundabout, and keep it slow while you go around.' : 'The limit here is ' + limit + ' km/h' + (limit === SCHOOL_LIMIT ? ' (school zone).' : P.lot ? ' (parking lot).' : '.')); }
  else P.overSpeedT = 0;
  // P2: driving in the rain with the windshield covered
  if (rain && P.wiper === 0 && drops.length > 260 && Math.abs(P.v) > 2) {   // hotfix Nov 30: wipers on = never 'couldn't see' (blades can't reach the corners)
   P.blindT += dt; if (P.blindT > 5) return fail("COULDN'T SEE THE ROAD", 'Rain covered your windshield. Turn on your wipers when it rains.'); }
  else P.blindT = 0;
  // P3: headlights must be on at night
  if (night && !P.lights && Math.abs(P.v) > 1) { P.darkT += dt; if (P.darkT > 4) return fail('NO HEADLIGHTS', 'At night, turn your headlights on before you drive.'); }
  else P.darkT = 0;
  // crashes
  const myC = [[P.x + f[0] * 1.1, P.z + f[1] * 1.1], [P.x - f[0] * 1.1, P.z - f[1] * 1.1]];
  const grace = MP.on && now - (P.mpSpawnT ?? -99) < 2.5;     // MP: just put back at your start spot: the host clears traffic off it first
  if (!grace) for (const c of AI.concat(PARKED)) {
    const cf = [Math.sin(c.h), Math.cos(c.h)];
    for (const [ax, az] of myC) for (const s of [1.1, -1.1])
      if (Math.hypot(ax - (c.x + cf[0] * s), az - (c.z + cf[1] * s)) < 1.95) return fail('CRASH', 'You hit another car.');
  }
  if (MP.on && !grace) for (const D of MP.remotes.values()) {      // MP: touching another player = a crash for both of you
    if (!D.shown) continue;
    const cf = [Math.sin(D.h), Math.cos(D.h)];
    for (const [ax, az] of myC) for (const s of [1.1, -1.1])
      if (Math.hypot(ax - (D.x + cf[0] * s), az - (D.z + cf[1] * s)) < 1.95) {
        if (MP.onCrash) MP.onCrash(D.id);
        return fail('CRASH', 'You hit ' + D.name + "'s car. A crash between two players counts for both drivers.");
      }
  }
  for (const w of WALK) for (const [ax, az] of myC) if (w.t >= 0 && Math.abs(P.v) > 0.3 && Math.hypot(ax - w.x, az - w.z) < 1.3) return fail('YOU HIT A PERSON', 'Watch for people walking, and look where the car is going, forward or backward.');
  for (const p of PEDS) {
    for (const [ax, az] of myC) if (Math.abs(P.v) > 0.3 && Math.hypot(ax - p.x, az - p.z) < 1.3) return fail('YOU HIT A PERSON', 'People walking in a crosswalk always go first.');
    // driving at someone in a crosswalk
    const zr = p.node.round ? 24 : 14;
    if (pedInRoad(p) && P.v > 0.8 && Math.abs(P.x - p.node.x) < zr && Math.abs(P.z - p.node.z) < zr) {
      const w = [p.x - P.x, p.z - P.z], ahead = dot(w, f), lat = Math.abs(dot(w, r));
      if (ahead > 0 && ahead < 6.5 && lat < 2.2) return fail("DIDN'T YIELD TO A PERSON WALKING", 'Wait until people are out of your way before you go.');
    }
  }
}

function leaveNode(n, turn) {
  if (turn !== 'S' || n.round) P.signal = 0;             // the signal cancels itself after the turn
  P.stops++;
  if (n.sig) P.visSig = true;
  if (n.round) P.visRb = true;
  if (P.gps && turn !== P.gps) msg('Recalculating...');
  P.inNode = null; P.node = null; P.gps = null;
  if (P.stops >= STOPS_TO_FINISH) finish();
}
function stepIntersections(dt) {
  if (P.failed || P.done) return;
  // leaving an intersection
  if (P.inNode) {
    const n = P.inNode;
    if (n.round) return stepRoundabout(dt);
    if (n.sig && P.signalAtLine < 0 && !P.ltChecked && wrapA(P.h - P.entryH) > 0.45) {      // P6: cutting across for a left turn
      P.ltChecked = true;
      if (oncomingFor(n, P.a, 2.5, null)) return fail('TURNED LEFT IN FRONT OF ONCOMING TRAFFIC', 'On a green light, a left turn waits for oncoming cars to go by (you may wait in the intersection). Turn when there is a safe gap, even if the light turns amber or red.');
    }
    if (Math.hypot(P.x - n.x, P.z - n.z) > 15) {
      const dh = wrapA(P.h - P.entryH);
      const turn = dh > Math.PI / 4 ? 'L' : dh < -Math.PI / 4 ? 'R' : 'S';
      const want = turn === 'L' ? -1 : turn === 'R' ? 1 : 0;
      if (n.sig && P.entryLight === 'R' && turn !== 'R') return fail('RAN A RED LIGHT', 'Red means stop behind the stop line and wait for the green light.');
      if (P.signalAtLine !== want) {
        if (turn === 'S') return fail('SIGNAL ON BUT WENT STRAIGHT', 'Your signal told the other drivers you were turning. Only signal for a turn.');
        return fail('NO ' + (turn === 'L' ? 'LEFT' : 'RIGHT') + ' SIGNAL', n.sig ? 'Signal before you turn, as you come up to the lights.' : 'Signal before you turn, while you wait at the stop line.');
      }
      leaveNode(n, turn);
    }
    return;
  }
  const nx = findNext();
  if (!nx) { P.node = null; return; }
  if (nx.n !== P.node) {      // a new intersection ahead
    Object.assign(P, { node: nx.n, a: nx.a, s: nx.s, stoppedAtLine: false, stoppedOverLine: false, arr: null, arrEff: null, lookedL: false, lookedR: false, okT: 0 });
    P.gps = chooseGps(nx.n, nx.a);
    if (nx.n.sig) { P.sigPrev = lightFor(nx.a); P.ambD = nx.s - CAR_HALF_P - LINE; P.ambV = P.v; }
    prepareNode(nx.n, P);
  }
  const prevFront = P.s - CAR_HALF_P;
  P.s = nx.s;
  const front = P.s - CAR_HALF_P;
  if (P.node.round) return approachRoundabout(prevFront, front);
  if (P.node.sig) return approachSignal(prevFront, front);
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
    if (!blockReason(me, P.node) && Math.abs(P.v) < 0.1) { P.okT += dt; if (P.okT > 15) { P.arrEff = now; P.okT = 0; msg('You waited a long time, so the other drivers may go first now. Check whose turn it is.', 5); } }   // hotfix Nov 30: was 6 s (too short for students)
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
// P6: coming up to the traffic lights
function approachSignal(prevFront, front) {
  const n = P.node, L = lightFor(P.a);
  if (L !== P.sigPrev) { if (L === 'Y') { P.ambD = front - LINE; P.ambV = P.v; } P.sigPrev = L; }
  if (Math.abs(P.v) < 0.15 && front <= LINE + 3.5 && front >= LINE - 0.6) {
    if (!P.stoppedAtLine) { P.stoppedAtLine = true; P.arr = now; }
  }
  if (L === 'G' && Math.abs(P.v) < 0.15 && front < LINE - 0.6) P.stoppedOverLine = true;   // hotfix Nov 30: stopped there on green (waiting to turn) is not a stop-line mistake
  if (Math.abs(P.v) >= 0.5) P.stoppedOverLine = false;
  if (L !== 'G' && Math.abs(P.v) < 0.15 && front < LINE - 0.6 && front > LINE - 1.5 && !P.stoppedAtLine && !P.stoppedOverLine)
    return fail('STOPPED PAST THE STOP LINE', 'At a red or amber light, stop with the front of your car behind the white stop line.');
  if (Math.abs(P.v) < 0.5 && front < LINE + 8) {
    if (P.yaw > 0.8) P.lookedL = true;
    if (P.yaw < -0.8) P.lookedR = true;
  }
  if (prevFront >= LINE - 1.5 && front < LINE - 1.5) {
    const t = pTurn();
    if (L === 'R') {
      if (t !== 'R') return fail('RAN A RED LIGHT', 'Red means stop behind the stop line and wait for the green light.');
      if (!P.stoppedAtLine) return fail('RIGHT ON RED WITHOUT A FULL STOP', 'You may turn right on a red light only after a full stop at the stop line, and only when it is clear.');
      if (!(P.lookedL && P.lookedR)) return fail("DIDN'T LOOK BOTH WAYS", 'Before you turn right on a red light, look left and right while you are stopped.');
      const why = redRightBlocked(n, P.a, P);
      if (why === 'car') return fail("DIDN'T YIELD ON A RIGHT TURN ON RED", 'On a red light you go only when it is clear. Cars with the green light go first.');
    } else if (L === 'Y') {
      const sd = P.ambV * 0.75 + P.ambV * P.ambV / 9;        // reaction time + a firm, normal stop (4.5 m/s2)
      if (P.ambV < 1 || P.ambD > sd + 6) return fail('WENT THROUGH ON AMBER', 'Amber means stop if you can do it safely. You had room to stop at the line, so you should have stopped.');
    } else if (sigBoxBusy(n, P.a, t, P)) return fail('THE INTERSECTION WAS NOT CLEAR', 'Even on a green light, wait for cars that are still in the intersection.');
    if (pedBlocks(n, [P.a])) return fail("DIDN'T YIELD TO A PERSON WALKING", 'People in the crosswalk go first, even when your light is green.');
    P.inNode = n; P.entryH = P.h; P.signalAtLine = P.signal; P.entryLight = L; P.ltChecked = false;
  }
}
// P6: coming up to the roundabout: slow down, look left, yield at the line
function approachRoundabout(prevFront, front) {
  const n = P.node;
  if (front < RB.yl + 24 && P.yaw > 0.8) P.lookedL = true;
  if (prevFront >= RB.cw - 1.2 && front < RB.cw - 1.2 && P.v > 0.3 && pedBlocks(n, [P.a])) return fail("DIDN'T YIELD TO A PERSON WALKING", 'Stop for people in the crosswalk before the roundabout.');
  if (prevFront >= RB.yl && front < RB.yl) {
    if (!P.lookedL) return fail("DIDN'T LOOK LEFT", 'Before you go into a roundabout, look left for cars already going around.');
    if (rbBlocked(P, P.a, n, true)) return fail("DIDN'T YIELD AT THE ROUNDABOUT", 'Cars already in the roundabout (coming from your left) go first. Slow down and wait at the yield line for a gap.');
    P.inNode = n; P.entryH = P.h; P.signalAtLine = P.signal; P.rbStopT = 0; P.rbSigT = P.signal > 0 ? now : -99;
  }
}
// P6: going round
function stepRoundabout(dt) {
  const n = P.inNode, dx = P.x - n.x, dz = P.z - n.z, r = Math.hypot(dx, dz), th = angOf(dx, dz);
  const f = [Math.sin(P.h), Math.cos(P.h)];
  if (P.signal > 0) P.rbSigT = now;
  if (r < RB.r1 + 0.3 && P.v > 1 && dot(f, rbTan(th)) < -0.4)
    return fail('WRONG WAY IN THE ROUNDABOUT', 'Traffic goes around a roundabout counter-clockwise. Turn right as you go in and keep the island on your left.');
  if (r < RB.r1 && Math.abs(P.v) < 0.3) {
    const needed = AI.concat(drivers().filter(D => D !== P)).some(c => Math.hypot(c.x - P.x, c.z - P.z) < 11) || PEDS.some(p => p.node === n && pedInRoad(p) && Math.hypot(p.x - P.x, p.z - P.z) < 14);
    if (!needed) { P.rbStopT += dt; if (P.rbStopT > 3) return fail('STOPPED IN THE ROUNDABOUT', 'Once you are in a roundabout you have the right-of-way. Keep moving slowly. Stop only to avoid a crash or for people walking.'); }
  } else P.rbStopT = 0;
  if (r > 14 && dot(f, [dx / r, dz / r]) > 0.75) {         // driving out along one of the streets
    const e = Math.abs(dx) > Math.abs(dz) ? [Math.sign(dx), 0] : [0, Math.sign(dz)];
    const k = Math.round(wrap2(angOf(e[0], e[1]) - legAng(P.a)) / (Math.PI / 2)) % 4;
    const turn = ['U', 'R', 'S', 'L'][k];
    if (P.signal <= 0 && now - P.rbSigT > 1.0) return fail('NO RIGHT SIGNAL BEFORE YOUR EXIT', 'Signal right before you leave a roundabout, so drivers waiting to go in know you are getting off.');
    leaveNode(n, turn);
  }
}

// P6: two cars at the roundabout at once: the one on the right goes first (so a car on your left waits for you)
function rbYieldToPlayer(c, n) {
  if (c.waitT > 5) return false;
  return drivers().some(D => {          // MP: any player
    if (D.node !== n || D.inNode) return false;
    if (Math.abs(wrapA(legAng(D.a) - legAng(c.a) - Math.PI / 2)) > 0.1) return false;
    const front = D.s - CAR_HALF_P - RB.yl;
    return front < 4 && front > -1;
  });
}
// signals: at the roundabout only a right signal, just before the exit
function aiLights(c) {
  const sigTurn = c.node.round ? (c.state !== 'exit' && c.u > c.path.uArc - 9 ? 'R' : '') : c.turn;
  const blink = Math.floor(now * 2.5) % 2 === 0 && c.state !== 'exit';
  c.mesh.userData.sigL.forEach(o => { o.material = blink && sigTurn === 'L' ? MAT.amberOn : MAT.amberOff; });
  c.mesh.userData.sigR.forEach(o => { o.material = blink && sigTurn === 'R' ? MAT.amberOn : MAT.amberOff; });
  c.mesh.userData.tails.forEach(o => { o.material = c.braking || night ? MAT.tailOn : MAT.tail; });
}
const inRing = (x, z) => Math.hypot(x - RB_NODE.x, z - RB_NODE.z) < RB.r1 + 0.8;
function stepAI(dt) {
  for (const c of AI) {
    const n = c.node, rb = !!n.round, sg = !!n.sig;
    const toStop = c.path.uStop - c.u;
    const onExit = rb && c.u > c.path.uArc;
    let vt = c.state === 'crossing' ? (rb ? (onExit ? Math.min(c.cruise, 6.5 + (c.u - c.path.uArc) * 0.35) : 6.5) : c.turn === 'S' ? c.cruise : 5.5) : c.cruise;
    if (inSchool(c.x, c.z)) vt = Math.min(vt, 8);
    let go = false;          // P6: may it pass the line without stopping? (lights and the roundabout)
    if (c.state === 'approach' || c.state === 'waiting') {
      if (rb) {
        vt = Math.min(vt, Math.sqrt(42 + 4 * Math.max(0, toStop)));        // slow to about 23 km/h at the yield line
        if (!c.go || c.v < 1) c.go = toStop < 6 && !rbBlocked(c, c.a, n, false) && !rbYieldToPlayer(c, n);
        go = c.go;
      } else if (sg) {
        const L = lightFor(c.a);
        if (L === 'G') c.commitY = undefined;
        if (c.commitY && c.v < 0.5) c.commitY = false;
        if (L === 'Y' && c.commitY === undefined) c.commitY = c.v > 3 && toStop < c.v * c.v / 7 + 1.5;   // too close to stop: keep going
        const ready = c.state !== 'waiting' || c.waitT > 0.8;
        if (c.commitY) go = true;
        else if (L === 'G') go = ready && !sigBoxBusy(n, c.a, c.turn, c) && (c.turn !== 'L' || (c.state === 'waiting' && !oncomingFor(n, c.a, 6, c)));
        else if (L === 'R') go = c.turn === 'R' && c.state === 'waiting' && c.waitT > 2 && !redRightBlocked(n, c.a, c);
      }
      if (!go) vt = Math.min(vt, Math.sqrt(2 * 2.6 * Math.max(0, toStop)));
    }
    // keep a gap behind anything ahead (other cars or you)
    const f = [Math.sin(c.h), Math.cos(c.h)];
    if (rb && c.state === 'crossing' && !onExit) {         // P6: going round: keep a gap behind the car ahead on the circle
      const me = angOf(c.x - n.x, c.z - n.z);
      for (const V of ringVehicles(n)) {
        if (V.who === c) continue;
        const ah = wrap2(V.th - me);
        if (ah > 0.02 && ah < 1.6) vt = Math.min(vt, Math.sqrt(2 * 3 * Math.max(0, ah * RB.rc - 6.2)));
      }
    } else {
      const meIn = inRing(c.x, c.z);
      const others = AI.filter(o => o !== c).map(o => [o.x, o.z]).concat(drivers().map(D => [D.x, D.z]));
      for (const [ox, oz] of others) {
        if (!meIn && inRing(ox, oz)) continue;            // cars going round are handled by the yield rule
        const w = [ox - c.x, oz - c.z], along = dot(w, f), lat = Math.abs(w[0] * f[1] - w[1] * f[0]);
        if (along > 0 && along < 26 && lat < (meIn ? 1.4 : 1.7)) vt = Math.min(vt, Math.sqrt(2 * 3 * Math.max(0, along - 4.4 - 2.4)));
      }
    }
    // P6: same lane into the same intersection: keep a gap even on a curve (lights let several cars through at once)
    if (sg || rb) for (const o of AI) {
      if (o === c || o.node !== n) continue;
      let ahead = o.a === c.a && toLine(o) < toLine(c);
      if (!ahead && rb && onExit && (o.state === 'exit' || o.u > o.path.uArc)) {      // two cars leaving by the same exit
        const e1 = exitDir(DIRS[c.a], c.turn), e2 = exitDir(DIRS[o.a], o.turn);
        ahead = e1[0] === e2[0] && e1[1] === e2[1] && Math.hypot(o.x - n.x, o.z - n.z) > Math.hypot(c.x - n.x, c.z - n.z);
      }
      if (!ahead) continue;
      const dd = Math.hypot(o.x - c.x, o.z - c.z);
      if (dd < 14) vt = Math.min(vt, Math.sqrt(2 * 3 * Math.max(0, dd - 6.6)));
    }
    if (rb && c.state !== 'approach' && c.state !== 'waiting') for (const o of AI) {     // close-range safety round the curves
      if (o === c || Math.abs(o.x - c.x) > 7 || Math.abs(o.z - c.z) > 7) continue;
      const w = [o.x - c.x, o.z - c.z], along = dot(w, f), lat = Math.abs(w[0] * f[1] - w[1] * f[0]);
      if (along > 2 && lat < 1.7) vt = Math.min(vt, Math.sqrt(2 * 3 * Math.max(0, along - 4.6)));
    }
    const exitSide = rb ? dirIndex(exitDir(DIRS[c.a], c.turn).map(q => -q)) : -1;
    for (const p of PEDS) {
      if (!pedInRoad(p)) continue;
      if (rb && p.node === n && !((p.side === c.a && c.u < c.path.uStop + 2) || (p.side === exitSide && c.u > c.path.uArc - 4))) continue;
      const w = [p.x - c.x, p.z - c.z], along = dot(w, f), lat = Math.abs(w[0] * f[1] - w[1] * f[0]);
      if (along > 0 && along < 10 && lat < 2) vt = 0;
    }
    const before = c.v;
    c.v += Math.max(-6 * dt, Math.min(2.2 * dt, vt - c.v));
    c.v = Math.max(0, c.v);
    c.braking = c.v < before - 0.01 || c.v < 0.05;
    c.u += c.v * dt;
    if ((c.state === 'approach' || c.state === 'waiting') && go && c.u >= c.path.uStop - 0.3) c.state = 'crossing';
    if (c.state === 'approach' && toStop < 0.35 && c.v < 0.1) { c.state = 'waiting'; c.arr = now; c.waitT = 0; }
    if (c.state === 'waiting') {
      c.waitT += dt;
      if (!rb && !sg && c.waitT > 1.3 && !blockReason({ who: c, a: c.a, turn: c.turn, arr: c.arr }, c.node)) c.state = 'crossing';
    }
    if (c.state === 'crossing' && c.u > c.path.uOut) c.state = 'exit';
    if (c.v < 0.05) c.stillT = (c.stillT || 0) + dt; else c.stillT = 0;
    Object.assign(c, pathPos(c));
    c.mesh.position.set(c.x, 0, c.z);
    c.mesh.rotation.y = c.h;
    aiLights(c);
  }
  // P5: traffic passing the parking lot keeps driving on to the next stop instead of vanishing
  for (const c of AI) {
    if (!c.chain || c.u < c.path.len - 0.5) continue;
    const e = exitDir(DIRS[c.a], c.turn), m = exitNode(c.node, e);
    if (!m || nearestDriver(c.x, c.z) > 120) continue;
    const a = dirIndex(e), ok = ['S', 'L', 'R'].filter(t => exitNode(m, exitDir(e, t)));
    Object.assign(c, { node: m, a, turn: pick(ok.length ? ok : ['S']), u: 0, state: 'approach', arr: null, waitT: 0, go: false, commitY: undefined });
    c.path = buildPath(m, a, c.turn, 30);
    c.chain = P.lot;
  }
  AI = AI.filter(c => {
    const gone = c.u >= c.path.len - 0.5 || (c.state === 'exit' && nearestDriver(c.x, c.z) > 150);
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
      // P6: at the lights, people start across only on the green going their way (with time left to cross)
      const ph = p.node.sig ? sigPhase((p.side + 1) % 4) : null;
      const waitLight = ph && Math.abs(p.off) > 6.25 && !(ph[0] === 'G' && ph[1] > 5);     // wait up on the curb, out of the road
      const inWay = waitLight || (Math.abs(p.off) > 5.4 && AI.concat(drivers()).some(c => {
        const dd = Math.hypot(c.x - nx, c.z - nz);
        if (dd < 3) return true;
        const toward = (nx - c.x) * Math.sin(c.h) + (nz - c.z) * Math.cos(c.h);
        const inBox = !p.node.round && !p.node.sig && Math.hypot(c.x - p.node.x, c.z - p.node.z) < 16;   // or a car turning through the intersection
        return Math.abs(c.v) > 0.2 && ((dd < 20 && toward > 0) || inBox);
      }));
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
  if (!P.backedOut && P.z + CAR_HALF_P < ROW_S - 2.75) {     // the whole car is out of the stall (backing out, or P6: pulling forward out)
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
  if (MP.on) MP.finished++;
  const t = Math.round(P.t);
  $('doneText').textContent = (SCENARIO !== 'stops' ? 'Out of the parking lot and ' : '') + STOPS_TO_FINISH + ' intersections (four-way stops, a traffic light and a roundabout), no rules broken. Time ' + Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0') + '.';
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
  const rbNear = !P.lot && rbDist() < RB.zone + 25;     // P6: show the roundabout's 30 km/h as you come up to it
  const limit = rbNear ? RB_LIMIT : curLimit();
  $('limit').textContent = limit;
  $('limitBox').classList.toggle('school', limit === SCHOOL_LIMIT && !rbNear);
  $('limitBox').classList.toggle('advis', rbNear);
  if (P.lot) {          // P5: parking lot directions
    const t = !P.backedOut ? (P.lotFwd ? ['\u2191', 'Pull forward out of your spot'] : ['\u2193', 'Back out of your spot']) : !P.exStop ? ['\u2191', 'Drive to the exit. Stop before the sidewalk'] : ['\u21b1', 'Turn right onto the street'];
    $('gpsArrow').textContent = t[0]; $('gpsText').textContent = t[1]; $('gpsDist').textContent = ''; $('gpsBar').style.width = '0%';
  } else if (P.node && P.gps && !P.inNode) {
    const n = P.node, dist = Math.max(0, Math.round(P.s - (n.round ? RB.yl : LINE) - CAR_HALF_P));
    $('gpsArrow').textContent = n.round ? '\u21ba' + EXIT_NO[P.gps] : ARROW[P.gps];
    $('gpsText').textContent = n.round ? 'Roundabout: take the ' + ORD[EXIT_NO[P.gps]] + ' exit' : WORD[P.gps] + (n.sig ? ' at the lights' : ' at the stop');
    $('gpsDist').textContent = dist + ' m';
    $('gpsBar').style.width = Math.max(0, Math.min(100, 100 - dist)) + '%';
  } else if (P.inNode && P.gps) {
    if (P.inNode.round) { $('gpsArrow').textContent = '\u21ba' + EXIT_NO[P.gps]; $('gpsText').textContent = 'Take the ' + ORD[EXIT_NO[P.gps]] + ' exit. Signal right before it'; }
    else { $('gpsArrow').textContent = ARROW[P.gps]; $('gpsText').textContent = WORD[P.gps]; }
    $('gpsDist').textContent = '';
  } else { $('gpsArrow').textContent = '↑'; $('gpsText').textContent = 'Follow the road'; $('gpsDist').textContent = ''; }
  if (!(P.node && P.gps && !P.inNode)) $('gpsBar').style.width = '0%';
  ['rear', 'left', 'right'].forEach(k => mirrorBoxes[k].classList.toggle('chk', now - (mirrorFlash[k] || -9) < 0.7));
  $('lightsBtn').classList.toggle('on', !!P.lights); $('dashLights').classList.toggle('lit', !!P.lights);
  $('gpsCount').textContent = P.lot ? 'Parking lot' : 'Intersection ' + Math.min(P.stops + 1, STOPS_TO_FINISH) + ' of ' + STOPS_TO_FINISH;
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
function frame() {
  const t = performance.now();          // MP: real clock (the drivers' games must run at the same speed)
  const el = Math.max(0, (t - last) / 1000);
  last = t;
  const subs = MP.on ? Math.max(1, Math.min(20, Math.ceil(el / 0.05))) : 1;   // MP: a slow frame is done in small steps, so game time keeps up with real time
  const dt = Math.min(0.05, el / subs);
  for (let k = 0; k < subs * (window.ROAD_FAST || 1); k++) {     // ROAD_FAST: test speed-up only
    const playing = started && !P.failed && !P.done;
    if (!(MP.on ? MP.running : playing)) break;           // MP: the town keeps going while you read a message
    if (playing && window.ROAD_BOT) window.ROAD_BOT(dt);
    now += dt; if (playing) P.t += dt;
    if (playing) stepPlayer(dt);
    if (!MP.on || MP.host) {                               // MP: only the host moves the traffic and people walking
      stepAI(dt); stepPeds(dt); stepWalkers(dt); stepLotTraffic(dt);
      if (MP.on) mpHostPrepare();
    }
    if (playing) { stepIntersections(dt); stepLot(dt); checkRules(dt); }
  }
  if (MP.on) mpFrame();
  if (P.signal && Math.floor(now * 2.5) !== lastBlink) { lastBlink = Math.floor(now * 2.5); if (lastBlink % 2 === 0) tick(); }
  if (msgT > 0 && (msgT -= dt) <= 0) msg('');
  // camera rig = the car
  rig.position.set(P.x, 0, P.z);
  rig.rotation.y = P.h;
  camera.rotation.set(-0.06, Math.PI + P.yaw, 0);
  myBody.position.set(P.x, 0, P.z); myBody.rotation.y = P.h;
  frontWheels.forEach(g => { g.rotation.y = -(P.wheel / 15) * Math.PI / 180; });   // tyres steer
  hud(); updateSignals();
  // P5: both side mirrors show at the edges when you look ahead; turn your head and that mirror moves toward the middle
  const ahead = Math.abs(P.yaw) < 0.6;
  // build 15 (Rory): a side mirror only moves to the middle when you GLANCE at it (LOOK once). During a shoulder
  // check (LOOK twice, or the down arrow) the head swings past the mirror, so the mirror stays out of the way.
  mirrorBoxes.left.hidden = !(ahead || (P.look === 1 && P.yaw >= 0.6 && P.yaw <= 1.8));
  mirrorBoxes.right.hidden = !(ahead || (P.look === -1 && P.yaw <= -0.6 && P.yaw >= -1.8));
  mirrorBoxes.left.classList.toggle('ahead', ahead); mirrorBoxes.right.classList.toggle('ahead', ahead);
  mirrorBoxes.rear.hidden = Math.abs(P.yaw) > 1.2;
  if (P.yaw >= 0.6 && P.yaw <= 1.8) P.chkL = true;
  if (P.yaw <= -0.6 && P.yaw >= -1.8) P.chkR = true;
  stepRain(dt);
  if (window.ROAD_NORENDER) { requestAnimationFrame(frame); return; }     // test only: run the sim without drawing (many tabs on one slow test machine)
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
function start() { if (MP.lobby) return; if (!started) { started = true; } $('goal').hidden = true; ac(); }
// P2: arrows drive the car; W A S D move your head
const KEY = { KeyW: 'gas', KeyS: 'brake', Space: 'brake', KeyA: 'left', KeyD: 'right' };   // P3: W A S D drive
const ACT_KEY = { ArrowUp: 'LOOKC', ArrowLeft: 'LOOKL', ArrowRight: 'LOOKR', ArrowDown: 'SHOULDER',   // P3: arrows = head
  KeyQ: 'SIGL', KeyE: 'SIGR', KeyF: 'WIPER', KeyH: 'LIGHTS', KeyM: 'MIR_rear', KeyZ: 'MIR_left', KeyX: 'MIR_right',
  KeyP: 'G_P', KeyR: 'G_R', KeyN: 'G_N', KeyG: 'G_D', Digit1: 'G_1', Digit2: 'G_2', Digit3: 'G_3', Digit4: 'G_4',
  Numpad1: 'G_1', Numpad2: 'G_2', Numpad3: 'G_3', Numpad4: 'G_4', PageUp: 'G_UP', PageDown: 'G_DOWN' };
window.addEventListener('keydown', e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  if (MP.lobby || (e.target && e.target.tagName === 'INPUT')) return;      // MP: typing your name or the code does not drive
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
  if (a === 'SCEN2') { $('scen').hidden = true; SCENARIO = 'lotback'; return reset(); }
  if (a === 'SCEN3') { $('scen').hidden = true; SCENARIO = 'stops'; return reset(); }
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


// ==========================================================
//  MP: MULTIPLAYER (up to 4 drivers). multi.js runs the lobby and the
//  network and calls these. Shared clock: everyone uses the host's 'now',
//  so the traffic lights and arrival times at a stop match on every screen.
// ==========================================================
const SLOT_COL = [0xe23b3b, 0x2f7fe0, 0xf2c21a, 0x2fae55];
const SLOT_CSS = ['#e23b3b', '#2f7fe0', '#f2c21a', '#2fae55'];
const SLOT_SIDE = [0, 3, 2, 1];          // player 1 drives north, 2 east, 3 south, 4 west (all start round the traffic lights)
const SLOT_WORD = ['north', 'east', 'south', 'west'];
const STATES = ['approach', 'waiting', 'crossing', 'exit'];
const BUF = 0.15;                        // seconds behind the newest update (by arrival time) that other cars are drawn (smooth movement)
const r2 = (v) => Math.round(v * 100) / 100, r3 = (v) => Math.round(v * 1000) / 1000;
function spawnSpot(k) {
  const a = SLOT_SIDE[k % 4], d = DIRS[a], r = right(d), n = SIG_NODE;
  return { a, x: n.x - d[0] * 38 + r[0] * LANE, z: n.z - d[1] * 38 + r[1] * LANE, h: Math.atan2(d[0], d[1]) };
}
const goalMP = () => 'You are <b style="color:' + SLOT_CSS[MP.myId % 4] + ';letter-spacing:0">player ' + (MP.myId + 1) + '</b>. Go straight through the traffic lights, heading <b style="letter-spacing:0">' + SLOT_WORD[MP.myId % 4].toUpperCase() +
  '</b>, then follow the GPS through 8 intersections.<small>The other players are real cars: they take turns with you at four-way stops (first to stop goes first) and touching another player is a crash for both drivers.<br>Drive together: the host reads out the 4-digit code, the others press Join a drive and type it (up to 4 drivers). LEAVE (top bar) goes back to the lobby.</small>';
function mpRespawn() {
  SCENARIO = 'stops';
  resetPlayer();
  const S = spawnSpot(MP.myId);
  Object.assign(P, { x: S.x, z: S.z, h: S.h, mpFirst: true, lot: false, mpSpawnT: now });
  MP.respawns = (MP.respawns || 0) + 1;
  if (MP.host) AI = AI.filter(c => { const bad = Math.hypot(c.x - P.x, c.z - P.z) < 12; if (bad) removeCar(c); return !bad; });
  $('goalText').innerHTML = goalMP();
  $('fail').hidden = true; $('done').hidden = true; $('goal').hidden = false;
  drops = [];
  msg(''); applySky();
}
// host: a new shared town (school zone, parked cars, light timing)
function mpWorldInit() {
  const pairs = schoolPairs().filter(([a, b]) => a !== SIG_NODE && b !== SIG_NODE);
  const [a, b] = pick(pairs);
  placeSchool([a.id, b.id]);
  fillLot();
  SIG.t0 = now - rnd(0, SIG.cyc);
  return mpWorldNow();
}
function mpWorldNow() {
  return { now: r3(now), t0: r3(SIG.t0), school: [school.n0.id, school.n1.id], parked: PARKED.map(c => [r2(c.x), r2(c.z), r3(c.h), c.col]) };
}
function mpStart(o) {          // o = { host, myId, world }
  Object.assign(MP, { on: true, host: !!o.host, myId: o.myId, lobby: false, running: true });
  AI.forEach(removeCar); AI = []; aiById.clear();
  PEDS.forEach(p => scene.remove(p.mesh)); PEDS = []; pedById.clear();
  WALK.forEach(w => scene.remove(w.mesh)); WALK = [];
  NODES.forEach(n => { n.prepT = undefined; });
  if (!MP.host) { now = o.world.now; SIG.t0 = o.world.t0; fillLot(o.world.parked); placeSchool(o.world.school); }
  for (const p of o.roster || []) mpAddPlayer(p.id, p.name);
  myBody.traverse(q => { if (q.material && q.material.color && q.material !== MAT.glass && q.material !== MAT.tyre && !q.material.isMeshBasicMaterial) q.material = M(SLOT_COL[MP.myId % 4], { roughness: 0.5, metalness: 0.2 }); });
  mpRespawn();
}
// your own car, about 10 times a second
function mpPack() {
  const br = P.brake || keyBrake || (P.gear === 'P' && Math.abs(P.v) < 0.1) ? 1 : 0;
  return { t: 'st', id: MP.myId, tm: r3(now), x: r2(P.x), z: r2(P.z), h: r3(P.h), v: r2(P.v), w: Math.round(P.wheel), sg: P.signal, br, li: P.lights ? 1 : 0,
    nd: P.node ? P.node.id : -1, a: P.a ?? 0, s: r2(P.s ?? 999), sl: P.stoppedAtLine ? 1 : 0, in: P.inNode ? P.inNode.id : -1, ar: P.arrEff == null ? null : r3(P.arrEff),
    ss: P.signalAtLine || 0, rs: MP.respawns || 0, f: P.failed ? 1 : 0, d: P.done ? 1 : 0, st: P.stops || 0, fl: MP.fails, fi: MP.finished };
}
function nameTag(name, css) {
  const tex = canvasTex(256, 64, (g, w, h) => {
    g.fillStyle = 'rgba(10,12,16,.72)'; g.fillRect(0, 0, w, h); g.fillStyle = css; g.fillRect(0, 0, 14, h);
    g.fillStyle = '#fff'; g.font = 'bold 34px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(name.slice(0, 12), w / 2 + 7, h / 2 + 2);
  });
  // same size on screen however far away the car is (so you can always read who it is)
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true, sizeAttenuation: false, fog: false }));
  sp.scale.set(0.13, 0.0325, 1); sp.position.set(0, 2.5, 0); sp.renderOrder = 10;
  return sp;
}
function mpRemote(id, name) {
  let D = MP.remotes.get(id);
  if (!D) {
    D = { remote: true, id, name: name || 'Player ' + (id + 1), x: 0, z: 0, h: 0, v: 0, signal: 0, node: null, a: 0, s: 999, stoppedAtLine: false, inNode: null, arrEff: null,
      signalAtLine: 0, buf: [], shown: false, stops: 0, fails: 0, finished: 0, failed: false, done: false, prepNode: null };
    D.mesh = carMesh(SLOT_COL[id % 4]); D.mesh.visible = false;
    D.tag = nameTag(D.name, SLOT_CSS[id % 4]); D.mesh.add(D.tag);
    MP.remotes.set(id, D);
  } else if (name && name !== D.name) {
    D.name = name; D.mesh.remove(D.tag); D.tag = nameTag(name, SLOT_CSS[id % 4]); D.mesh.add(D.tag);
  }
  return D;
}
// a player who is in the drive but whose first update has not come yet: park their car at their start spot now,
// so nobody (and no traffic) drives into that spot in the meantime
function mpAddPlayer(id, name) {
  if (id === MP.myId || MP.remotes.has(id)) return;
  const D = mpRemote(id, name), S = spawnSpot(id);
  Object.assign(D, { x: S.x, z: S.z, h: S.h, v: 0, a: S.a, shown: true });
  D.mesh.visible = true; D.mesh.position.set(S.x, 0, S.z); D.mesh.rotation.y = S.h;
  if (MP.host) AI = AI.filter(c => { const bad = Math.hypot(c.x - S.x, c.z - S.z) < 14; if (bad) removeCar(c); return !bad; });
}
function mpApplyState(m, name) {
  if (m.id === MP.myId) return;
  const D = mpRemote(m.id, name);
  if (D.lastTm != null && m.tm <= D.lastTm && m.tm > D.lastTm - 1) return;     // old news (out of order)
  D.lastTm = m.tm;
  if (m.rs !== D.rs) {        // they pressed RESET: they jump back to their start spot (no sliding across town); the host clears traffic there
    D.rs = m.rs; D.buf = [];
    if (MP.host) AI = AI.filter(c => { const bad = Math.hypot(c.x - m.x, c.z - m.z) < 14; if (bad) removeCar(c); return !bad; });
  }
  // keyed by when it arrived here (our clock), so a small clock difference between laptops never delays the picture
  D.buf.push([now, m.x, m.z, m.h, m.v]); if (D.buf.length > 40) D.buf.shift();
  Object.assign(D, { signal: m.sg, brake: !!m.br, lights: !!m.li, node: m.nd >= 0 ? NODES[m.nd] : null, a: m.a, s: m.s, stoppedAtLine: !!m.sl,
    inNode: m.in >= 0 ? NODES[m.in] : null, arrEff: m.ar, signalAtLine: m.ss, failed: !!m.f, done: !!m.d, stops: m.st, fails: m.fl, finished: m.fi, heard: performance.now() });
  if (!D.shown) { D.shown = true; D.mesh.visible = true; Object.assign(D, { x: m.x, z: m.z, h: m.h, v: m.v }); }
}
function mpRemoveRemote(id, why) {
  const D = MP.remotes.get(id);
  if (!D) return;
  scene.remove(D.mesh); MP.remotes.delete(id);
  msg(D.name + (why || ' left the drive.'), 4);
}
// host: the traffic and the people walking, about 10 times a second
function mpPackWorld() {
  return { t: 'w', tm: r3(now), t0: r3(SIG.t0),
    cars: AI.map(c => [c.id, c.node.id, c.a, c.turn, r2(c.s0), STATES.indexOf(c.state), r2(c.u), r2(c.v), c.arr == null ? null : r3(c.arr), c.braking ? 1 : 0, c.col,
      c.commitY === undefined ? -1 : c.commitY ? 1 : 0, r2(c.waitT || 0)]),
    peds: PEDS.map(p => [p.id, p.node.id, p.side, p.dir, r2(p.off), r2(p.t), r2(p.speed)]) };
}
const aiById = new Map(), pedById = new Map(), clk = { samples: [], off: 0, set: false };
function mpApplyWorld(m) {
  if (MP.host) return;
  // keep our clock on the host's clock: offset = host time - our wall clock; the biggest one in the last 1 s is the least delayed message
  const pw = performance.now() / 1000;
  clk.samples.push([pw, m.tm - pw]);
  while (clk.samples.length > 1 && clk.samples[0][0] < pw - 1) clk.samples.shift();
  clk.off = Math.max(...clk.samples.map(q => q[1]));
  if (!clk.set) { clk.set = true; mpJump(m.tm - now); }
  SIG.t0 = m.t0;
  const seen = new Set();
  for (const [id, nd, a, turn, s0, st, u, v, arr, br, col, cy, wt] of m.cars) {
    seen.add(id);
    let c = aiById.get(id);
    if (!c) {
      c = { id, s0, col, node: NODES[nd], a, turn, path: buildPath(NODES[nd], a, turn, s0), mesh: carMesh(col), buf: [], u, v, cruise: 10.5, x: 0, z: 0, h: 0 };
      Object.assign(c, pathPos(c));
      AI.push(c); aiById.set(id, c);
    } else if (c.node.id !== nd || c.a !== a || c.turn !== turn || c.s0 !== s0) {     // it drove on to the next intersection
      Object.assign(c, { node: NODES[nd], a, turn, s0, path: buildPath(NODES[nd], a, turn, s0), buf: [], u });
    }
    Object.assign(c, { state: STATES[st] || 'approach', v, arr, braking: !!br, commitY: cy < 0 ? undefined : !!cy, waitT: wt });
    c.buf.push([now, u]); if (c.buf.length > 20) c.buf.shift();
  }
  AI = AI.filter(c => { if (seen.has(c.id)) return true; removeCar(c); aiById.delete(c.id); return false; });
  const seenP = new Set();
  for (const [id, nd, side, dir, off, t, speed] of m.peds) {
    seenP.add(id);
    let p = pedById.get(id);
    if (!p) {
      const n = NODES[nd], d = DIRS[side], cw = n.round ? RB.cw : CW;
      p = { id, node: n, side, mid: [n.x - d[0] * cw, n.z - d[1] * cw], r: right(d), dir, t, off, speed, mesh: pedMesh(), x: 0, z: 0, buf: [] };
      PEDS.push(p); pedById.set(id, p); placePed(p);
    }
    p.t = t; p.buf.push([now, off]); if (p.buf.length > 20) p.buf.shift();
  }
  PEDS = PEDS.filter(p => { if (seenP.has(p.id)) return true; scene.remove(p.mesh); pedById.delete(p.id); return false; });
}
// value at time t from a buffer of [time, value...] rows (linear between rows; holds the ends)
function sampleAt(buf, t, k) {
  if (!buf.length) return null;
  if (t <= buf[0][0]) return buf[0][k];
  for (let q = buf.length - 1; q > 0; q--) {
    const a = buf[q - 1], b = buf[q];
    if (t >= a[0] && t <= b[0]) { const f = (t - a[0]) / Math.max(1e-6, b[0] - a[0]); return k === 3 ? a[3] + wrapA(b[3] - a[3]) * f : a[k] + (b[k] - a[k]) * f; }
  }
  return null;    // newer than the newest row
}
// every frame: draw the other players (and, on a joiner, the host's traffic) a little in the past, smoothly
function mpFrame() {
  if (!MP.host && clk.set) {               // joiner: steer our clock to the host's
    const target = performance.now() / 1000 + clk.off;
    if (Math.abs(target - now) > 0.75) mpJump(target - now); else now += (target - now) * 0.2;
  }
  const rt = now - BUF;
  const blink = Math.floor(now * 2.5) % 2 === 0;
  for (const D of MP.remotes.values()) {
    if (!D.shown || !D.buf.length) continue;
    const L = D.buf[D.buf.length - 1];
    if (rt > L[0]) {           // no newer update yet: keep it rolling for a moment
      const e = Math.min(0.3, rt - L[0]);
      D.x = L[1] + Math.sin(L[3]) * L[4] * e; D.z = L[2] + Math.cos(L[3]) * L[4] * e; D.h = L[3]; D.v = L[4];
    } else { D.x = sampleAt(D.buf, rt, 1); D.z = sampleAt(D.buf, rt, 2); D.h = sampleAt(D.buf, rt, 3); D.v = sampleAt(D.buf, rt, 4); }
    D.mesh.position.set(D.x, 0, D.z); D.mesh.rotation.y = D.h;
    D.mesh.userData.sigL.forEach(o => { o.material = blink && D.signal < 0 ? MAT.amberOn : MAT.amberOff; });
    D.mesh.userData.sigR.forEach(o => { o.material = blink && D.signal > 0 ? MAT.amberOn : MAT.amberOff; });
    D.mesh.userData.tails.forEach(o => { o.material = D.brake || D.lights || night ? MAT.tailOn : MAT.tail; });
    D.mesh.userData.heads.forEach(o => { o.material = D.lights ? MAT.head : headOff; });
  }
  if (MP.host) return;
  for (const c of AI) {
    if (!c.buf || !c.buf.length) continue;
    const L = c.buf[c.buf.length - 1];
    const u = rt > L[0] ? L[1] + c.v * Math.min(0.3, rt - L[0]) : sampleAt(c.buf, rt, 1);
    c.u = Math.min(u, c.path.len);
    Object.assign(c, pathPos(c));
    c.mesh.position.set(c.x, 0, c.z); c.mesh.rotation.y = c.h;
    aiLights(c);
  }
  for (const p of PEDS) {
    if (!p.buf || !p.buf.length) continue;
    const L = p.buf[p.buf.length - 1];
    p.off = rt > L[0] ? L[1] : sampleAt(p.buf, rt, 1);
    placePed(p);
    p.mesh.children.forEach((o, k) => { if (k < 2 && p.t >= 0) o.rotation.x = 0.15 * Math.sin(now * 7 + k * Math.PI); });
  }
}
// our clock jumped: move the smoothing buffers with it (so nothing freezes or skips)
function mpJump(j) {
  now += j;
  const shift = (b) => { if (b) b.forEach(q => { q[0] += j; }); };
  for (const D of MP.remotes.values()) shift(D.buf);
  AI.forEach(c => shift(c.buf)); PEDS.forEach(p => shift(p.buf));
}
const headOff = new THREE.MeshBasicMaterial({ color: 0x9a9480, side: THREE.DoubleSide });
// host: make traffic at the intersection each other player is coming up to
function mpHostPrepare() {
  for (const D of MP.remotes.values()) {
    if (!D.shown || !D.node || D.inNode || D.node === D.prepNode) continue;
    D.prepNode = D.node;
    prepareNode(D.node, D);
  }
}
// the host left: keep driving on your own (your page runs the traffic from now on)
function mpHostLeft() {
  for (const id of [...MP.remotes.keys()]) mpRemoveRemote(id, ' left.');
  MP.host = true;
  for (const c of AI) { c.cruise = c.cruise || 10.5; c.buf = null; }
  for (const p of PEDS) { p.buf = null; p.speed = p.speed || 1.3; }
}

reset();
buildCar();
setNight(false);
resize();
requestAnimationFrame(frame);
window.ROAD = { gapTooSmall, lotCar, get WALK() { return WALK; }, PARKED, LOT, B, checkMirror, shift, get keyClutch() { return keyClutch; }, set keyClutch(v) { keyClutch = v; }, P, get AI() { return AI; }, get PEDS() { return PEDS; }, NODES, act, buildPath, blockReason, LINE, CAR_HALF, start: () => start(),
  SIG, RB, SIG_NODE, RB_NODE, lightFor, sigPhase, rbBlocked, ringVehicles, spawnCar, removeCar, pedBlocks, spawnPed, oncomingFor, redRightBlocked, pathPos, legAng, angOf, wrap2,
  get now() { return now; }, get SCENARIO() { return SCENARIO; }, onRoad, reset,
  mp: { MP, drivers, waitingAt, boxBusy, start: mpStart, worldInit: mpWorldInit, worldNow: mpWorldNow, pack: mpPack, packWorld: mpPackWorld, applyWorld: mpApplyWorld,
    applyState: mpApplyState, addPlayer: mpAddPlayer, remove: mpRemoveRemote, hostLeft: mpHostLeft, spawnSpot, SLOT_CSS, SLOT_WORD, msg: (t, s) => msg(t, s), fail: (a, b) => fail(a, b) } };   // for testing + multi.js
