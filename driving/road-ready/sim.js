// ==========================================================
//  ROAD READY - PROGRAM 7 (browser driving simulator, Three.js)
//  build 47 (Dec 4 2026): the car's START STEPS arrows (seatbelt, then brake + shift out of Park) live here now, so the
//  multiplayer page gets them too (tiltdrive.js keeps only the motorcycle's helmet step).
//  build feel (build 33, Rory after trying the country road): small A / D corrections at highway speed with a
//  gentle road-crown + wind drift; STICKY GAS (the speed hold bleeds off slowly, a brake tap slows then holds);
//  D / 4th gear can now reach highway speed; loose, under-damped GRAVEL handling with side-slip, a gravel road that
//  looks like gravel, dust, a clear PAVEMENT ENDS; the country road starts in a HOME yard and ends in the FARM yard.
//  All marked 'build feel'.
//  P7b: a SECOND ROUNDABOUT on the west street (same size and rules). Every
//  planned route goes through at least one roundabout, sometimes both. Fairer
//  roundabouts: the inner part of each splitter is flat painted hatching (only
//  the part past the crosswalk is a raised curb), the corners where the streets
//  meet the circle are flared, 15 cm of give on the island and splitter curbs;
//  the yield check allows 0.6 m past the teeth and keeps watching until you are
//  on the circle (no cutting in); AI cars brake for anything stopped on their path.
//  P7 (Rory's request): a mistake no longer ends the drive. Each one costs 1 point
//  (Points: -1, -2, ...), shows a small '-1' above the steering wheel for about a
//  second with one quiet beep (what and why go in the MISTAKES list), and you keep driving. The same mistake isn't counted again for 6 s,
//  and the timer that set it off starts over, so holding a mistake only counts every
//  few seconds; intersection, roundabout and lot checks count once each time. Hit the
//  curb, a car or a person, or drive on the wrong side / the wrong way round: the car
//  stops and goes back to where it last was on the road (2 s grace for crashes).
//  MISTAKES (n) button: the list (time, mistake, why, where) with RESTART. The finish
//  card shows the score and the list. 100 mistakes (-100 points) resets the session.
//  P7 also: speed-sensitive steering (full effect to 15 km/h, about half at 50, a third
//  at 70+; the wheel turns slower and centres softer at speed); the car now pivots about
//  its REAR AXLE (bicycle model, wheelbase 2.6 / 2.75 / 2.9 m) so the back follows inside
//  the front; new cars only appear out of sight (never ahead of you, never within 40 m,
//  never where you can see them); lot traffic comes in small groups with real gaps to
//  merge into; brighter headlights with LOW / HIGH / AUTO beams (B; AUTO dims for any
//  oncoming car in view and within 60 m behind a car; 'HIGH BEAMS NOT DIMMED' mistake,
//  switch: HB_CHECK); LOOK LEFT / RIGHT once = that mirror, twice = shoulder check; four-way
//  fixes (judged by your real stop time, tie deadlock broken after 8 s, 'STOPPED TOO FAR
//  BACK', NOT YOUR TURN says which car); menus/panels pause the drive and the mirrors;
//  memory freed on RESET; the clock waits after RESET; live hotfixes (builds 3-5) merged.
//  P7g: COUNTRY ROAD (Scenario 4, startCountryRoad()): 2 km out of town, an 80 km/h
//  paved highway that turns into a 60 km/h GRAVEL road over rolling HILLS (crests you
//  can't see over, curves, solid / dashed lines), fields, fences, farms. A slow TRACTOR,
//  a few cars, pickups and trucks, and DEER (and a cow) standing on or jumping onto the
//  road (more at night). Gravel braking is longer. Checked: speed, the solid line on hills
//  and curves, the shoulder, crashes and animals.
//  P7f: REAR OF THE CAR: C-pillars, rear seats and headrests, rear window frame,
//  parcel shelf, trunk lid and bumper when you shoulder check or back up (pillars
//  make real blind spots). 'Car body % see-through' covers the hood and the rear;
//  setBodySeeThrough(0) makes it solid (final level).
//  P7f car detail: crowned hood with a centre crease, shaped dash, gauge hood,
//  window sills, parked wipers; AI cars are sedans, hatchbacks and pickups with
//  cabins, tinted glass, rims, bumpers, mirrors and lights (fewer meshes than before).
//  P7c: UNDERPASS and OVERPASS. A divided highway (2 lanes each way, barriers,
//  fences) crosses the town between the centre and south streets. The east and
//  west streets pass UNDER it (bridge, piers, 4.2 m clearance signs); the centre
//  street climbs a ramp OVER it on a bridge with walls and rails. Your car and the
//  AI cars follow the ramp height; piers and bridge walls count as the curb.
//  P7e: PRACTICE LOT + PARKING SKILLS (all in practicelot.js; small hooks here
//  marked 'P7e'). A huge empty lot far south of the town: pylon drills (lane
//  keeping, slalom, figure 8, stop box), painted stalls to keep out of (soft
//  warning), and parking drills for the hard level: forward and reverse into a
//  stall, angle parking, parallel parking between cone cars (MPI handbook
//  steps). SCENARIO menu entries; startPracticeLot(mode, drill) for the Course
//  menu; a 'Practise in the training lot' button after a drive with 5+ mistakes.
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

const NODES = [];
for (const j of [-1, 0, 1]) for (const i of [-1, 0, 1]) NODES.push({ i, j, x: i * B, z: j * B, id: NODES.length });
const nodeAt = (i, j) => NODES.find(n => n.i === i && n.j === j);
const exitDir = (d, t) => t === 'L' ? left(d) : t === 'R' ? right(d) : d;
const exitNode = (n, e) => nodeAt(n.i + Math.round(e[0]), n.j + Math.round(e[1]));
// P6: the centre corner has TRAFFIC LIGHTS, the middle of the east street has a ROUNDABOUT
const SIG_NODE = nodeAt(0, 0), RB_NODE = nodeAt(1, 0);
const RB_NODES = [RB_NODE, nodeAt(-1, 0)];        // P7b: a second roundabout on the west street
SIG_NODE.sig = true; RB_NODES.forEach(n => { n.round = true; });
const nearRb = (x, z) => RB_NODES.reduce((b, n) => Math.hypot(x - n.x, z - n.z) < Math.hypot(x - b.x, z - b.z) ? n : b);   // P7b: the closest roundabout
// signal cycle (seconds): north-south green, amber, all red, then east-west green, amber, all red
const SIG = { g: 8, y: 3.5, ar: 1.5, t0: 0 };   // LIGHTS-FASTER (Rory, Dec 17, 2026: "if I'm sitting at a light, I don't want to sit for a long time"): green 12 -> 8 s, longest red wait about 13 s instead of 17
SIG.cyc = 2 * (SIG.g + SIG.y + SIG.ar);
// roundabout sizes (m from its centre): island, outer edge, the path cars drive, yield line, crosswalk, splitter islands
const RB = { r0: 6, r1: 12.5, rc: 9.25, yl: 13, cw: 19.5, s0: 12.8, s1: 26, zone: 40, inOff: 0.6, outOff: 0.6, fr: 5 };   // P7b: fr = radius of the flared corners
const rbFlare = () => { const cl = 5 + RB.fr; return { cl, ca: Math.sqrt((RB.r1 + RB.fr) ** 2 - cl * cl) }; };   // P7b: centre of a corner flare (along, across the street)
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
const backCam = new THREE.PerspectiveCamera(100, 1.8, 0.15, 120);   // BACKCAM (Rory, Dec 17, 2026): backup camera on the GPS screen while in reverse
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
  return n ? (along === 'x' ? n.x : n.z) + Math.sign(v - (along === 'x' ? n.x : n.z)) * rbFlare().ca : v;   // P7b: past the flared corner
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
// P6: the roundabout: round road, raised island with grass, curbs, splitter islands, yield lines, crosswalks set back (P7b: each one)
for (const n of RB_NODES) {
  const flat = (geo, m, y) => { const o = new THREE.Mesh(geo, m); o.rotation.x = -Math.PI / 2; o.position.set(n.x, y, n.z); scene.add(o); return o; };
  flat(new THREE.CircleGeometry(RB.r1, 64), MAT.road, 0.015);
  flat(new THREE.RingGeometry(RB.rc - 0.08, RB.rc + 0.08, 64), M(0x55575c), 0.02);        // faint wear line where cars drive
  const isl = new THREE.Mesh(new THREE.CylinderGeometry(RB.r0, RB.r0, 0.22, 64), MAT.curb); isl.position.set(n.x, 0.11, n.z); scene.add(isl);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(RB.r0 - 0.35, RB.r0 - 0.35, 0.3, 64), MAT.grass); top.position.set(n.x, 0.15, n.z); scene.add(top);
  box(0.35, 1.6, 0.35, n.x, 0.9, n.z, MAT.trunk);
  const leaf = new THREE.Mesh(new THREE.SphereGeometry(1.5, 12, 9), MAT.leaf); leaf.position.set(n.x, 2.5, n.z); scene.add(leaf);
  for (let k = 0; k < 8; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.55, 8, 6), MAT.leaf); const t = k * Math.PI / 4 + 0.4; b.position.set(n.x + 3.6 * Math.cos(t), 0.45, n.z + 3.6 * Math.sin(t)); scene.add(b); }
  // outer curb between the streets (P7b: it starts where the flared corners end)
  const FL = rbFlare(), dl = Math.atan2(FL.cl, FL.ca);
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
    // P7b: the part next to the circle is flat painted hatching (you may touch it); past the crosswalk it is a raised curb
    along(RB.s0, RB.cw - 1.5, -0.65, 0.65, 0.01, MAT.white, 0.03);
    for (let h = RB.s0 + 0.6; h < RB.cw - 2; h += 1.2) along(h, h + 0.6, -0.5, 0.5, 0.012, MAT.road, 0.034);
    along(RB.cw + 2.5, RB.s1, -0.65, 0.65, 0.16, MAT.curb, 0.08);
    // P7b: flared corners on both sides of the street: asphalt out to a curved curb
    for (const sd of [-1, 1]) {
      const loc = (al, lat) => at(al, sd * lat), pts = [];
      const t0 = Math.atan2(5 - FL.cl, 0), t1 = Math.atan2(-FL.cl, -FL.ca);
      for (let k = 0; k <= 10; k++) { const t = t0 + (t1 - t0) * k / 10; pts.push([FL.ca + RB.fr * Math.cos(t), FL.cl + RB.fr * Math.sin(t)]); }
      const tr = Math.atan2(FL.cl, FL.ca), tq = Math.asin(5 / RB.r1);
      for (let k = 1; k <= 6; k++) { const t = tr + (tq - tr) * k / 6; pts.push([RB.r1 * Math.cos(t), RB.r1 * Math.sin(t)]); }
      const sh = new THREE.Shape(pts.map(([al, lat]) => { const w = loc(al, lat); return new THREE.Vector2(w[0], -w[1]); }));
      const fm = new THREE.Mesh(new THREE.ShapeGeometry(sh), MAT.road); fm.rotation.x = -Math.PI / 2; fm.position.y = 0.016; scene.add(fm);
      for (let k = 0; k < 10; k++) {            // the curved curb along the flare
        const p0 = loc(...pts[k]), p1 = loc(...pts[k + 1]), L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
        const cb = box(L + 0.05, 0.16, 0.3, (p0[0] + p1[0]) / 2, 0.08, (p0[1] + p1[1]) / 2, MAT.curb); cb.rotation.y = -Math.atan2(p1[1] - p0[1], p1[0] - p0[0]);
      }
    }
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
function placeSchool(force) {        // MP: force = [node id, node id] chosen by the host
  disposeTree(school.group, false); school.group.clear();     // P7: free the old school's geometry
  const pairs = [];
  for (const n of NODES) for (const e of [[1, 0], [0, 1]]) { const m = exitNode(n, e); if (m && !(n.j === 1 && n.i === -1 && e[0] === 1) && !n.round && !m.round) pairs.push([n, m]); }   // P5: not beside the parking lot; P6: not next to the roundabout
  rrSchoolPairs(pairs);          // P7c: not where the highway crosses
  const [a, b] = force ? [NODES[force[0]], NODES[force[1]]] : pick(pairs);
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
  if (x > 3000) return crOnRoad(x, z);   // P7g: country road
  for (const n of RB_NODES) {  // P6: the roundabout: island and splitter islands are curb; inside the outer edge is road
    const dx = x - n.x, dz = z - n.z, r = Math.hypot(dx, dz);
    if (r < RB.r0 - 0.15) return false;                  // P7b: 15 cm of give on the island and splitter curbs
    for (const [al, lat] of [[Math.abs(dx), Math.abs(dz)], [Math.abs(dz), Math.abs(dx)]])
      if (lat < 0.5 && al > RB.cw + 2.5 && al < RB.s1) return false;     // P7b: only the splitter past the crosswalk is raised
    if (r <= RB.r1) return true;
    if (r < RB.r1 + 2 * RB.fr) {                         // P7b: the flared corners where each street meets the circle
      const { cl, ca } = rbFlare();
      for (const [al, lat] of [[Math.abs(dx), Math.abs(dz)], [Math.abs(dz), Math.abs(dx)]])
        if (lat > 4.9 && al < ca && lat < cl && Math.atan2(lat, al) < Math.atan2(cl, ca) && Math.hypot(al - ca, lat - cl) > RB.fr - 0.15) return true;
    }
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
// ==========================================================
// P7f: car detail (Rory: "you can make the car a bit more detailed").
// AI and parked cars: rounded (bevelled) body, separate cabin with tinted
// windows and pillars, wheels with rims, bumpers, grille, side mirrors, head /
// tail lights and signals, in three styles (sedan, hatchback, pickup). Each
// style is built ONCE and merged into a few shared geometries, so a car is only
// 8 meshes (the old box car was 15): body, dark trim, glass, rims, heads, tails,
// left signals, right signals. userData.heads / tails / sigL / sigR keep the
// same meaning (brake lights glow and signals blink as before).
// ==========================================================
function p7fMerge(parts) {             // parts: geometries already moved into place -> one geometry (position + normal)
  let n = 0; const flat = parts.map(g => { const q = g.index ? g.toNonIndexed() : g; n += q.attributes.position.count; return q; });
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3); let o = 0;
  for (const q of flat) { pos.set(q.attributes.position.array, o * 3); nor.set(q.attributes.normal.array, o * 3); o += q.attributes.position.count; }
  parts.forEach(g => g.dispose()); flat.forEach(g => g.dispose());
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.computeBoundingSphere(); return out;
}
const p7fBox = (w, h, d, x, y, z, rx = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); return g.translate(x, y, z); };
function p7fBar(a, b, w, d) {          // like strut(), but returns a geometry
  const dir = new THREE.Vector3().subVectors(b, a), g = new THREE.BoxGeometry(w, dir.length(), d);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
}
function p7fSlab(W, L, r, y0, h) {     // rounded-corner slab (top view), bevelled edges: W wide, L long, from y0 up h
  const b = 0.05, w = W / 2 - b, l = L / 2 - b, rr = Math.max(0.05, r - b), sh = new THREE.Shape();
  sh.moveTo(-w + rr, -l); sh.lineTo(w - rr, -l); sh.quadraticCurveTo(w, -l, w, -l + rr); sh.lineTo(w, l - rr); sh.quadraticCurveTo(w, l, w - rr, l);
  sh.lineTo(-w + rr, l); sh.quadraticCurveTo(-w, l, -w, l - rr); sh.lineTo(-w, -l + rr); sh.quadraticCurveTo(-w, -l, -w + rr, -l);
  const g = new THREE.ExtrudeGeometry(sh, { depth: h - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 4 });
  g.deleteAttribute('uv'); g.rotateX(-Math.PI / 2); return g.translate(0, y0 + b, 0);
}
function p7fProfile(pts, W) {          // side-view outline [[z, y], ...] pushed out W across the car
  const sh = new THREE.Shape(); pts.forEach(([z, y], i) => i ? sh.lineTo(z, y) : sh.moveTo(z, y));
  const g = new THREE.ExtrudeGeometry(sh, { depth: W, bevelEnabled: false }); g.deleteAttribute('uv');
  g.rotateY(-Math.PI / 2); return g.translate(W / 2, 0, 0);
}
const P7F_STYLES = {
  //       body length / top, cabin side outline (rear-bottom, rear-top, front-top, front-bottom), wheel radius, B-pillar z
  sedan:     { L: 4.4, top: 0.92, cab: [[-1.45, 0.92], [-0.78, 1.42], [0.32, 1.42], [1.05, 0.92]], wr: 0.34, bz: -0.25 },
  hatchback: { L: 4.0, top: 0.94, cab: [[-1.92, 0.94], [-1.72, 1.46], [0.3, 1.46], [0.98, 0.94]], wr: 0.33, bz: -0.4 },
  pickup:    { L: 4.4, top: 1.02, cab: [[-0.62, 1.02], [-0.58, 1.6], [0.42, 1.6], [0.98, 1.02]], wr: 0.38, bz: -0.1 },
};
const P7F_GEO = {};
function p7fStyleGeo(name) {
  if (P7F_GEO[name]) return P7F_GEO[name];
  const s = P7F_STYLES[name], hl = s.L / 2, top = s.top, bot = s.wr - 0.02, cab = s.cab, cw = 1.5;
  const roofY = cab[1][1], V = (x, y, z) => new THREE.Vector3(x, y, z);
  const body = [p7fSlab(1.78, s.L, 0.3, bot, top - bot)], dark = [], glass = [], rim = [];
  glass.push(p7fProfile(cab, cw));
  body.push(p7fBox(cw - 0.06, 0.06, cab[2][0] - cab[1][0] + 0.04, 0, roofY + 0.02, (cab[1][0] + cab[2][0]) / 2));   // roof
  for (const sx of [-1, 1]) {
    const x = sx * (cw / 2 - 0.02);
    body.push(p7fBar(V(x, cab[3][1], cab[3][0]), V(x, roofY, cab[2][0]), 0.07, 0.09));          // A-pillar
    body.push(p7fBar(V(x, cab[0][1], cab[0][0]), V(x, roofY, cab[1][0]), 0.07, 0.16));          // C-pillar
    body.push(p7fBox(0.07, roofY - top, 0.1, x, (roofY + top) / 2, s.bz));                     // B-pillar
    body.push(p7fBox(0.07, 0.11, 0.17, sx * 0.97, top + 0.1, cab[3][0] - 0.12));                // side mirror
    dark.push(p7fBox(0.11, 0.03, 0.03, sx * 0.84, top + 0.07, cab[3][0] - 0.12));               // its arm
    dark.push(p7fBox(0.03, (top - bot) * 0.3, s.L * 0.45, sx * 0.905, bot + 0.1, 0));          // rocker strip
    for (const sz of [-1, 1]) {
      const wz = sz * (hl - 0.85 - (name === 'hatchback' ? -0.05 : 0));
      dark.push(new THREE.CylinderGeometry(s.wr, s.wr, 0.24, 14).rotateZ(Math.PI / 2).translate(sx * 0.79, s.wr, wz));
      rim.push(new THREE.CylinderGeometry(s.wr * 0.58, s.wr * 0.58, 0.26, 10).rotateZ(Math.PI / 2).translate(sx * 0.79, s.wr, wz));
      dark.push(p7fBox(0.04, 0.1, s.wr * 2.3, sx * 0.905, s.wr + s.wr * 0.95, wz));            // wheel-arch lip
    }
  }
  for (const sz of [-1, 1]) dark.push(p7fBox(1.84, 0.2, 0.16, 0, bot + 0.1, sz * (hl - 0.02)));   // bumpers
  dark.push(p7fBox(0.9, 0.16, 0.04, 0, top - 0.2, hl - 0.03));                                    // grille
  if (name === 'pickup') {                                                                         // open bed: sides, front wall, tailgate, liner
    const bz0 = cab[0][0] - 0.05, bz1 = -hl + 0.06, bl = bz0 - bz1, wallH = 0.36;
    for (const sx of [-1, 1]) body.push(p7fBox(0.07, wallH, bl, sx * 0.85, top + wallH / 2, (bz0 + bz1) / 2));
    body.push(p7fBox(1.7, wallH, 0.07, 0, top + wallH / 2, bz1));
    body.push(p7fBox(1.7, wallH, 0.07, 0, top + wallH / 2, bz0));
    dark.push(p7fBox(1.62, 0.02, bl - 0.08, 0, top + 0.01, (bz0 + bz1) / 2));
  }
  const ty = name === 'pickup' ? top + 0.18 : top - 0.14, ly = top - 0.12;
  const lamp = (x, y, z, w = 0.38) => p7fBox(w, 0.13, 0.06, x, y, z);
  P7F_GEO[name] = {
    body: p7fMerge(body), dark: p7fMerge(dark), glass: p7fMerge(glass), rim: p7fMerge(rim),
    heads: p7fMerge([lamp(0.55, ly, hl - 0.03), lamp(-0.55, ly, hl - 0.03)]),
    tails: p7fMerge([lamp(0.58, ty, -hl + 0.03, 0.34), lamp(-0.58, ty, -hl + 0.03, 0.34), p7fBox(0.3, 0.04, 0.04, 0, roofY - 0.05, cab[1][0] - 0.02)]),   // with a third brake light
    sigL: p7fMerge([p7fBox(0.16, 0.1, 0.06, 0.8, ly - 0.14, hl - 0.06), p7fBox(0.14, 0.1, 0.06, 0.8, ty - 0.13, -hl + 0.04)]),   // local +x is the car's LEFT
    sigR: p7fMerge([p7fBox(0.16, 0.1, 0.06, -0.8, ly - 0.14, hl - 0.06), p7fBox(0.14, 0.1, 0.06, -0.8, ty - 0.13, -hl + 0.04)]),
  };
  for (const k in P7F_GEO[name]) P7F_GEO[name][k].dispose = () => {};   // shared by every car of this style: removing one car must not free them
  return P7F_GEO[name];
}
const P7F_MAT = { dark: M(0x18191b, { roughness: 0.9 }), glass: M(0x1e2b38, { roughness: 0.12, metalness: 0.6 }), rim: M(0xb9bec4, { roughness: 0.35, metalness: 0.7 }), body: new Map() };
const P7F_PICK = ['sedan', 'sedan', 'sedan', 'hatchback', 'hatchback', 'pickup', 'pickup'];
function carMeshDetail(col, style) {
  style = style || (col === 0x3d4f6b ? 'sedan' : P7F_PICK[Math.floor(Math.random() * P7F_PICK.length)]);   // your own car (seen by the mirrors) is a sedan
  const G = p7fStyleGeo(style), g = new THREE.Group();
  if (!P7F_MAT.body.has(col)) P7F_MAT.body.set(col, M(col, { roughness: 0.45, metalness: 0.25 }));
  const add = (geo, m) => { const o = new THREE.Mesh(geo, m); g.add(o); return o; };
  add(G.body, P7F_MAT.body.get(col)); add(G.dark, P7F_MAT.dark); add(G.glass, P7F_MAT.glass); add(G.rim, P7F_MAT.rim);
  g.userData.style = style;
  g.userData.heads = [add(G.heads, MAT.head)];
  g.userData.tails = [add(G.tails, MAT.tail)];
  g.userData.sigL = [add(G.sigL, MAT.amberOff)];
  g.userData.sigR = [add(G.sigR, MAT.amberOff)];
  scene.add(g);
  return g;
}
let P7F_DETAIL = true;                 // false = the old box cars
// ---------- end P7f: car detail ----------
function carMesh(col) {
  if (P7F_DETAIL) return carMeshDetail(col, arguments[1]);   // P7f: car detail (optional 2nd argument: 'sedan' / 'hatchback' / 'pickup')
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
function fillLot(list) {             // MP: list = [[x, z, heading, colour], ...] from the host (everyone has the same parked cars)
  PARKED.forEach(c => removeMesh(c.mesh)); PARKED.length = 0;
  if (list) list.forEach(([x, z, h, col]) => PARKED.push({ x, z, h, col }));
  else for (let x = LOT.x0 + 2 + STALL / 2; x < LOT.x1 - 2; x += STALL) {
    const mine = Math.abs(x - MY_STALL) < 0.5, beside = Math.abs(Math.abs(x - MY_STALL) - STALL) < 0.5;
    if (!mine && (beside || Math.random() < 0.55)) PARKED.push({ x: x + rnd(-0.15, 0.15), z: ROW_S + rnd(-0.2, 0.2), h: 0 });
    if (Math.abs(x - LOT.exitX) > LOT.exitHalf + 1.5 && Math.random() < 0.45) PARKED.push({ x: x + rnd(-0.15, 0.15), z: ROW_N, h: Math.PI });
  }
  for (const c of PARKED) { c.col = c.col ?? pick(carCols); c.mesh = carMesh(c.col); c.mesh.position.set(c.x, 0, c.z); c.mesh.rotation.y = c.h; c.v = 0; }
}

// ==========================================================
// ---------- P7c: underpass and overpass ----------
// A divided HIGHWAY (2 lanes each way, concrete barriers, fenced) crosses the town
// east-west at z = 55, between the centre street and the south street.
//  * UNDERPASS: the east and west streets (x = +/-110) pass UNDER the highway at
//    ground level; the highway is up on an embankment and a bridge (deck,
//    girders, abutments, piers beside the curb, 4.2 m clearance signs, shade).
//  * OVERPASS: the centre street (x = 0) climbs a ramp onto a bridge OVER the
//    highway (which dips into a cut there) and comes back down. rrY(x, z) is the
//    road height; the player car, the camera and the AI cars follow it.
// Highway cars run on fixed loops and never touch the player. Piers, bridge walls,
// abutments and fences are all off the road, so hitting them is the normal curb fail.
// ==========================================================
const HW = { z: 55, e0: 45.3, e1: 64.7, zA: 33, zB: 77, hi: 5.4, lo: -3.4, gap: 9.5, len: 450, UNDER: [-B, B], OVER: 0 };
// overpass on the centre street: ramp up from z0 to za, bridge deck za..zb, ramp down to z1
const OVP = { x: 0, z0: 16, za: 44.6, zb: 65.4, z1: 94, top: 2.1, half: 5.6 };
// highway road height: high (on the bridge) at the east and west streets, low (in a cut) at the centre street
function rrHwyY(x) {
  const a = Math.abs(x);
  return a >= B ? HW.hi : (HW.hi + HW.lo) / 2 - (HW.hi - HW.lo) / 2 * Math.cos(Math.PI * a / B);
}
function rrRampY(z) {
  if (z <= OVP.z0 || z >= OVP.z1) return 0;
  if (z >= OVP.za && z <= OVP.zb) return OVP.top;
  const t = z < OVP.za ? (z - OVP.z0) / (OVP.za - OVP.z0) : (OVP.z1 - z) / (OVP.z1 - OVP.zb);
  return OVP.top * t * t * (3 - 2 * t);
}
// height of the town road surface at (x, z): the overpass ramp on the centre street, 0 everywhere else
function rrY(x, z) { if (x > 3000) return crY(x, z);   // P7g: country road
  if (x >= 800 && x <= 2600 && z >= 1500 && z <= 3000) return cityY(x, z);           // CXL: city lights (citylights.js)
  if (x > -2000 && x < 2000 && z > -9500 && z < -5000) return clY(x, z);            // CLOVER: cloverleaf interchange (cloverleaf.js)
  if (x >= -9000 && x <= -6000 && z >= -4000 && z <= 4000) return hwyY(x, z);     // HWY: multi-lane highway (highway.js)
  if (x > -4400 && x < -3600 && z > -400 && z < 400 && window.RR_GARAGE) return window.RR_GARAGE.y(x, z);   // GARAGE: parkade floors and ramps (garage.js), area x -4400..-3600, z -400..400
  if (x > -2900 && x < -2140 && z > -3000 && z < -2320) return paraY(x, z);         // PARA: parallel parking streets (parallel.js)
  return Math.abs(x - OVP.x) < 8 ? rrRampY(z) : 0; }
// put a car (or the player's rig) at the road height and tip it to match the slope it is facing
function rrPose(obj, x, z, h) {
  const f0 = Math.sin(h), f1 = Math.cos(h);
  obj.rotation.order = 'YXZ';
  obj.position.y = rrY(x, z);
  obj.rotation.x = -Math.atan((rrY(x + f0 * 1.5, z + f1 * 1.5) - rrY(x - f0 * 1.5, z - f1 * 1.5)) / 3);
  // SHOULDER-TILT (Rory, Dec 17, 2026: "if you start to go off the gravel, your car tilts a little bit to the right"):
  // roll the car with the ground under its left and right wheels (shown a bit stronger so it is felt as a warning)
  const s0 = Math.cos(h), s1 = -Math.sin(h);
  obj.rotation.z = Math.max(-0.35, Math.min(0.35, 1.6 * Math.atan((rrY(x + s0 * 0.8, z + s1 * 0.8) - rrY(x - s0 * 0.8, z - s1 * 0.8)) / 1.6)));
}
// P7c: the school is never put on a block that the highway runs through (or beside it)
function rrSchoolPairs(pairs) {
  const keep = pairs.filter(([n, m]) => !((n.i === m.i && n.j + m.j === 1) || (n.j === m.j && n.j === 0)));
  if (keep.length) pairs.splice(0, pairs.length, ...keep);
}
{
  const MATc = M(0xa8a49b), MATd = M(0x85827b), MATfence = M(0x9aa0a6, { transparent: true, opacity: 0.35, metalness: 0.3 });
  // ---- merged geometry builder: one mesh per material keeps it light for laptops and phones ----
  const GEO = new Map();
  const quad = (m, a, b, c, d) => { if (!GEO.has(m)) GEO.set(m, []); GEO.get(m).push(...a, ...b, ...c, ...a, ...c, ...d); };
  // a solid bar swept along x or z: cross-section c0..c1 (the other axis), from bot(a) up to top(a)
  function sweep(m, axis, a0, a1, step, c0, c1, bot, top, ends = true) {
    const n = Math.max(1, Math.ceil((a1 - a0) / step));
    const P3 = (a, c, y) => axis === 'x' ? [a, y, c] : [c, y, a];
    for (let k = 0; k < n; k++) {
      const a = a0 + (a1 - a0) * k / n, b = a0 + (a1 - a0) * (k + 1) / n;
      quad(m, P3(a, c0, top(a)), P3(b, c0, top(b)), P3(b, c1, top(b)), P3(a, c1, top(a)));
      quad(m, P3(a, c0, bot(a)), P3(b, c0, bot(b)), P3(b, c1, bot(b)), P3(a, c1, bot(a)));
      quad(m, P3(a, c0, bot(a)), P3(b, c0, bot(b)), P3(b, c0, top(b)), P3(a, c0, top(a)));
      quad(m, P3(a, c1, bot(a)), P3(b, c1, bot(b)), P3(b, c1, top(b)), P3(a, c1, top(a)));
    }
    if (ends) for (const a of [a0, a1]) quad(m, P3(a, c0, bot(a)), P3(a, c1, bot(a)), P3(a, c1, top(a)), P3(a, c0, top(a)));
  }
  const hy = (k) => (x) => rrHwyY(x) + k, ry = (k) => (z) => rrRampY(z) + k, at = (k) => () => k;

  // ---- 1. clear the corridor: houses, trees, driveways go; street pieces are cut; signs move out ----
  scene.updateMatrixWorld(true);
  const bb = new THREE.Box3();
  for (const o of scene.children.slice()) {
    if (o === ground || o.isLight || o.isCamera) continue;
    bb.setFromObject(o);
    if (bb.isEmpty() || bb.max.z < HW.zA || bb.min.z > HW.zB) continue;
    const c = LINES.reduce((p, q) => Math.abs(q - o.position.x) < Math.abs(p - o.position.x) ? q : p);
    const dx = Math.abs(o.position.x - c), sx = bb.max.x - bb.min.x, sz = bb.max.z - bb.min.z;
    const under = HW.UNDER.includes(c);
    if (o.isGroup && sx < 3 && sz < 3 && dx < 9) { o.position.z = o.position.z < HW.z ? 28 : 82; continue; }     // a sign on a post: move it out
    if (o.isMesh && o.geometry.type === 'BoxGeometry' && sz > 30 && sx < 12 && dx < 9) {                      // a long N-S street piece
      if (under) continue;                                                                                    // it goes under the bridge
      const [k0, k1] = dx < 6 ? [OVP.z0, OVP.z1] : [HW.zA, HW.zB];
      const { width: w, height: h } = o.geometry.parameters;
      if (bb.min.z < k0 - 0.5) box(w, h, k0 - bb.min.z, o.position.x, o.position.y, (bb.min.z + k0) / 2, o.material);
      if (bb.max.z > k1 + 0.5) box(w, h, bb.max.z - k1, o.position.x, o.position.y, (k1 + bb.max.z) / 2, o.material);
      scene.remove(o); continue;
    }
    if (under && dx < HW.gap && bb.max.y < 1) continue;                                                       // road marks under the bridge stay
    scene.remove(o);
  }
  // overpass road pieces between the ramp ends and the corridor (the cut above removed them)
  for (const o of scene.children.slice()) {
    if (!o.isMesh || o.geometry.type !== 'BoxGeometry' || Math.abs(o.position.x - OVP.x) > 6 || o.position.y > 0.5) continue;
    if (o.position.z > OVP.z0 + 0.5 && o.position.z < OVP.z1 - 0.5) scene.remove(o);       // centre-line dashes on the ramp
  }

  // ---- 2. ground: the old flat ground is replaced by ground with the highway corridor taken out ----
  ground.visible = false;
  const gN = new THREE.Mesh(new THREE.PlaneGeometry(2 * HW.len, HW.len + HW.zA), MAT.grass);
  gN.rotation.x = -Math.PI / 2; gN.position.z = (HW.zA - HW.len) / 2; scene.add(gN);
  const gS = new THREE.Mesh(new THREE.PlaneGeometry(2 * HW.len, HW.len - HW.zB), MAT.grass);
  gS.rotation.x = -Math.PI / 2; gS.position.z = (HW.zB + HW.len) / 2; scene.add(gS);
  // the corridor: embankment (highway up high) or cut (highway down low), with a gap at each underpass
  const spans = [[-HW.len, -B - HW.gap], [-B + HW.gap, B - HW.gap], [B + HW.gap, HW.len]];
  const sec = (x) => [[HW.zA, 0], [HW.e0 - 0.4, rrHwyY(x) - 0.05], [HW.e1 + 0.4, rrHwyY(x) - 0.05], [HW.zB, 0]];
  for (const [x0, x1] of spans) {
    const n = Math.ceil((x1 - x0) / 5);
    for (let k = 0; k < n; k++) {
      const a = x0 + (x1 - x0) * k / n, b = x0 + (x1 - x0) * (k + 1) / n, sa = sec(a), sb = sec(b);
      for (let q = 0; q < 3; q++) quad(MAT.grass, [a, sa[q][1], sa[q][0]], [b, sb[q][1], sb[q][0]], [b, sb[q + 1][1], sb[q + 1][0]], [a, sa[q + 1][1], sa[q + 1][0]]);
    }
  }
  for (const c of HW.UNDER) quad(MAT.grass, [c - HW.gap, 0, HW.zA], [c + HW.gap, 0, HW.zA], [c + HW.gap, 0, HW.zB], [c - HW.gap, 0, HW.zB]);

  // ---- 3. the highway: pavement, lines, barriers, fences ----
  sweep(MAT.road, 'x', -HW.len, HW.len, 5, HW.e0, HW.e1, hy(-0.3), hy(0));
  for (const zc of [HW.e0 + 0.9, HW.e1 - 0.9]) sweep(MAT.white, 'x', -HW.len, HW.len, 5, zc - 0.08, zc + 0.08, hy(0), hy(0.025));            // edge lines
  for (const zc of [HW.z - 0.75, HW.z + 0.75]) sweep(MAT.yellow, 'x', -HW.len, HW.len, 5, zc - 0.07, zc + 0.07, hy(0), hy(0.025));        // median lines
  for (const zc of [HW.z - 4.1, HW.z + 4.1]) for (let x = -HW.len; x < HW.len - 3; x += 12) sweep(MAT.white, 'x', x, x + 3, 3, zc - 0.07, zc + 0.07, hy(0), hy(0.025), false);   // lane dashes
  for (const [z0, z1] of [[HW.e0, HW.e0 + 0.45], [HW.e1 - 0.45, HW.e1], [HW.z - 0.3, HW.z + 0.3]]) sweep(MATc, 'x', -HW.len, HW.len, 5, z0, z1, hy(0), hy(0.85));   // concrete barriers
  // chain-link fences along both edges of the corridor, open only where a street crosses
  const fenceSpans = [[-HW.len, -B - HW.gap], [-B + HW.gap, OVP.x - OVP.half], [OVP.x + OVP.half, B - HW.gap], [B + HW.gap, HW.len]];
  const posts = [];
  for (const zf of [HW.zA, HW.zB]) for (const [x0, x1] of fenceSpans) {
    sweep(MATfence, 'x', x0, x1, 50, zf - 0.02, zf + 0.02, at(0), at(1.8));
    sweep(MAT.post, 'x', x0, x1, 50, zf - 0.03, zf + 0.03, at(1.75), at(1.82), false);
    for (let x = x0; x <= x1 + 0.01; x += 6) posts.push([x, zf]);
  }
  const postMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 1.85, 0.07), MAT.post, posts.length);
  const dmy = new THREE.Object3D();
  posts.forEach(([x, z], k) => { dmy.position.set(x, 0.92, z); dmy.updateMatrix(); postMesh.setMatrixAt(k, dmy.matrix); });
  scene.add(postMesh);

  // ---- 4. UNDERPASSES: the east and west streets go under the highway bridge ----
  const shade = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.33, depthWrite: false, side: THREE.DoubleSide });
  const clr = (txt) => signMat(canvasTex(256, 192, (g, w, h) => {
    g.fillStyle = '#f5c400'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 10; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = '#111'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 84px Arial'; g.fillText(txt, w / 2, h / 2 + 4);
    g.beginPath(); g.moveTo(w / 2 - 22, 40); g.lineTo(w / 2 + 22, 40); g.lineTo(w / 2, 18); g.fill();               // arrow up
    g.beginPath(); g.moveTo(w / 2 - 22, h - 40); g.lineTo(w / 2 + 22, h - 40); g.lineTo(w / 2, h - 18); g.fill();   // arrow down
  }));
  const CLR_UNDER = clr('4.2 m'), CLR_OVER = clr('4.5 m');
  const colGeo = new THREE.CylinderGeometry(0.4, 0.4, 1, 14);
  for (const c of HW.UNDER) {
    const xa = c - HW.gap - 0.8, xb = c + HW.gap + 0.8;
    sweep(MATc, 'x', xa, xb, 1, HW.e0 - 0.6, HW.e1 + 0.6, hy(-0.35), hy(-0.02));                                // deck slab
    for (let zg = HW.e0 + 0.6; zg <= HW.e1 - 0.5; zg += 2.7) sweep(MATd, 'x', xa, xb, 1, zg - 0.25, zg + 0.25, hy(-1.0), hy(-0.35));   // girders
    for (const s of [-1, 1]) {
      // abutment: a concrete wall the shape of the embankment, closing it off beside the street
      const x0 = s < 0 ? c - HW.gap - 0.8 : c + HW.gap, xe = c + s * HW.gap;
      const shp = new THREE.Shape();
      shp.moveTo(-(HW.zA - 1), 0); shp.lineTo(-(HW.e0 - 0.6), rrHwyY(xe)); shp.lineTo(-(HW.e1 + 0.6), rrHwyY(xe)); shp.lineTo(-(HW.zB + 1), 0); shp.closePath();
      const ab = new THREE.Mesh(new THREE.ExtrudeGeometry(shp, { depth: 0.8, bevelEnabled: false }), MATc);
      ab.rotation.y = Math.PI / 2; ab.position.x = x0; scene.add(ab);
      // a row of piers just past the curb, under a cap beam
      const xp = c + s * 5.85, yCap = rrHwyY(xp) - 1.0;
      box(0.9, 0.5, HW.e1 - HW.e0, xp, yCap - 0.25, HW.z, MATd);
      for (const zp of [HW.e0 + 2.2, HW.z, HW.e1 - 2.2]) {
        const col = new THREE.Mesh(colGeo, MATc); col.scale.y = yCap - 0.5; col.position.set(xp, (yCap - 0.5) / 2, zp); scene.add(col);
      }
    }
    // shade under the bridge
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(2 * HW.gap, HW.e1 - HW.e0 + 1.2), shade);
    sh.rotation.x = -Math.PI / 2; sh.position.set(c, 0.17, HW.z); scene.add(sh);
    // clearance signs on the bridge (over the road) and one ahead on a post for each direction
    for (const [zf, ry] of [[HW.e0 - 0.63, Math.PI], [HW.e1 + 0.63, 0]]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.9), CLR_UNDER);
      p.position.set(c, rrHwyY(c) - 0.6, zf); p.rotation.y = ry; scene.add(p);
    }
    sign(c - 6.4, 36, [0, 1], CLR_UNDER, 0.8, 0.6, 2.4);
    sign(c + 6.4, 74, [0, -1], CLR_UNDER, 0.8, 0.6, 2.4);
  }

  // ---- 5. OVERPASS: the centre street goes up a ramp, over the highway and back down ----
  const { x: ox, half: oh } = OVP;
  sweep(MATc, 'z', OVP.z0, OVP.za, 1, ox - oh, ox + oh, at(-3.6), ry(-0.06));           // ramp fill (retaining walls) north
  sweep(MATc, 'z', OVP.zb, OVP.z1, 1, ox - oh, ox + oh, at(-3.6), ry(-0.06));           // and south
  sweep(MATc, 'z', OVP.za, OVP.zb, 2, ox - oh, ox + oh, at(OVP.top - 0.9), ry(-0.06));  // bridge deck
  for (const xg of [-3.6, 0, 3.6]) sweep(MATd, 'z', OVP.za, OVP.zb, 2, ox + xg - 0.3, ox + xg + 0.3, at(OVP.top - 1.2 + 0.25), at(OVP.top - 0.9));
  sweep(MAT.road, 'z', OVP.z0, OVP.z1, 1, ox - 5.12, ox + 5.12, ry(-0.05), ry(0.025), false);    // road surface
  for (let z = OVP.z0 + 2; z < OVP.z1 - 4; z += 9) sweep(MAT.yellow, 'z', z, z + 3, 1, ox - 0.07, ox + 0.07, ry(0.025), ry(0.035), false);   // dashed centre line
  for (const s of [-1, 1]) {
    const c0 = ox + s * 5.12, c1 = ox + s * oh;
    sweep(MATc, 'z', OVP.z0, OVP.z1, 1, Math.min(c0, c1), Math.max(c0, c1), ry(-0.06), ry(0.9));                       // concrete barrier walls
    sweep(MAT.post, 'z', OVP.za - 6, OVP.zb + 6, 2, ox + s * 5.3, ox + s * 5.45, ry(1.25), ry(1.33));                    // metal rail on the bridge
    for (let z = OVP.za - 6; z <= OVP.zb + 6.01; z += 2) box(0.08, 0.4, 0.08, ox + s * 5.37, rrRampY(z) + 1.1, z, MAT.post);
  }
  box(2 * oh - 2, OVP.top - 1.2 - rrHwyY(ox) + 0.2, 0.8, ox, (OVP.top - 1.2 + rrHwyY(ox)) / 2, HW.z, MATc);   // pier in the median
  const sh2 = new THREE.Mesh(new THREE.PlaneGeometry(2 * oh, HW.e1 - HW.e0), shade);
  sh2.rotation.x = -Math.PI / 2; sh2.position.set(ox, rrHwyY(ox) + 0.04, HW.z); scene.add(sh2);
  for (const [s, zc] of [[-1, HW.z + 4.1], [1, HW.z - 4.1]]) {           // clearance signs facing the highway traffic
    const p = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.9), CLR_OVER);
    p.position.set(ox + s * (oh + 0.03), OVP.top - 0.45, zc); p.rotation.y = s * Math.PI / 2; scene.add(p);
  }

  // ---- 6. build the merged meshes ----
  for (const [m, arr] of GEO) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
    g.computeVertexNormals();
    scene.add(new THREE.Mesh(g, m));
  }
}
// ---- highway traffic: simple cars on fixed loops (eastbound on the south half, westbound on the north half) ----
const RR_HCARS = [];
for (const [zl, dir, v, k] of [[HW.z + 2.3, 1, 30, 3], [HW.z + 5.9, 1, 25, 2], [HW.z - 2.3, -1, 29, 3], [HW.z - 5.9, -1, 24, 2]])
  for (let q = 0; q < k; q++) RR_HCARS.push({ mesh: carMesh(pick(carCols)), x: -HW.len + (2 * HW.len) * (q + Math.random() * 0.5) / k, z: zl, dir, v });
function rrStepHwy(dt) {
  for (const c of RR_HCARS) {
    c.x += c.dir * c.v * dt;
    if (c.x > HW.len) c.x -= 2 * HW.len; else if (c.x < -HW.len) c.x += 2 * HW.len;
    const h = c.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    c.mesh.rotation.order = 'YXZ';
    c.mesh.position.set(c.x, rrHwyY(c.x), c.z); c.mesh.rotation.y = h;
    c.mesh.rotation.x = -Math.atan((rrHwyY(c.x + c.dir) - rrHwyY(c.x - c.dir)) / 2);
    c.mesh.userData.tails.forEach(o => { o.material = night ? MAT.tailOn : MAT.tail; });
  }
}
window.ROAD_HWY = { HW, OVP, rrY, rrHwyY, rrRampY, cars: RR_HCARS, scene, renderer, get camera() { return camera; }, get rig() { return rig; } };   // for testing
// ---------- end of P7c ----------

// ---------- P7g: country road ----------
// Rory: "add gravel road and hills" and "driving on a country road with a few cars and trucks
// and tractors and animals jumping and standing on the road."
// A separate area far east of the town (x about 4000; the town and highway are out of sight),
// reached with Scenario 4 (SCENARIO = 'country') or startCountryRoad().
//  * The road: a 2 km two-lane highway, 80 km/h, paved with dashed / solid yellow centre lines
//    and white edge lines, then PAVEMENT ENDS and a GRAVEL road (60 km/h, no centre line, wheel
//    tracks) to a farm at the end. Gravel shoulders, grass ditches, fence lines, power poles,
//    fields, round bales, two farmyards with grain bins, a pasture with cows.
//  * Rolling HILLS: crH(s) is a smooth height profile. Two hill crests you cannot see over
//    (HILL + LIMITED SIGHT signs, solid line / keep right) and two gentle curves (curve signs).
//    rrY() returns the country road height, so your car, the camera and every vehicle follow it.
//  * Traffic (few): a TRACTOR (25 km/h, orange slow-moving-vehicle triangle, amber beacon) that
//    pulls into a field approach at about 900 m; oncoming cars, pickups, a grain truck and a
//    semi; now and then a car comes up behind you. They all stop for animals.
//  * ANIMALS: a deer standing on the road (always far enough past a hill to stop at the limit),
//    a deer that jumps out of the ditch and freezes in your lane, and sometimes a cow that got
//    out of the pasture. More at night. They leave when you stop and wait.
//  * Braking on gravel takes longer (less grip: about 0.72 of the paved braking).
//  * Rules checked: speeding (80 paved, 60 gravel), crossing the solid centre line on a hill or a
//    curve (gravel: keep right on hills and curves), staying on the wrong side too long after a
//    pass, wheels on the shoulder or in the ditch, hitting a vehicle or an animal. Each counts
//    once (flags reset when you are back in your lane / under the limit).
// Road coordinates: s = metres along the road (the way you drive), d = metres to the RIGHT of the
// centre line. Hooks in older code are one line each, marked 'P7g'.
// ==========================================================
const CR = {
  X0: 4000, Z0: 400, L: 2000, DS: 2, SMIN: -200, SMAX: 2300, GRAVEL: 950,
  PAVE_EDGE: 3.6, GRAV_EDGE: 4.1, SHOULDER: 5.0, LANE_P: 1.8, LANE_G: 2.0,
  // height bumps [centre s, half-width, height m] (cos^2 shape, so the profile is smooth)
  BUMPS: [[190, 160, 1.0], [440, 170, 7], [700, 140, -2], [1070, 150, 1.4], [1340, 150, 6.5], [1600, 120, -1.5], [1840, 150, 1.6]],
  CURVES: [[620, 840, 0.49], [1480, 1720, -0.56]],                 // [s0, s1, total turn in radians, + = left]
  NOPASS: [[290, 585, 'hill'], [585, 860, 'curve'], [1180, 1470, 'hill'], [1470, 1740, 'curve']],
  APPROACH: [[900, 935, 1], [2140, 2160, 1]],                       // field approaches (ditch filled in), side +1 = right (build feel: 2nd = the turn-around past the farm)
  // build feel (Rory): the drive starts parked in a HOME yard and ends by pulling into the FARM yard.
  // s = driveway centre, dw = driveway width, yard rectangle s0..s1 along the road and d0..d1 out from the centre line (side +1 = right)
  HOME: { s: 70, side: 1, dw: 6, s0: 50, s1: 92, d0: 15, d1: 30, park: 23 },
  FARM: { s: 2010, side: 1, dw: 8, s0: 1995, s1: 2058, d0: 15, d1: 42 },
  TURN: { s: 2150, side: 1, dw: 16, s0: 2143, s1: 2157, d0: 9, d1: 15 },   // the field approach where the GPS sends you to turn around if you miss the farm driveway
  LIM_P: 80, LIM_G: 60, SIGN60: 925, ENF60: 965,                    // the 60 sign is at 925 m; enforced from 965 m
};
const crGravel = (s) => s >= CR.GRAVEL;
const crEdge = (s) => crGravel(s) ? CR.GRAV_EDGE : CR.PAVE_EDGE;
const crLane = (s) => crGravel(s) ? CR.LANE_G : CR.LANE_P;
const crSS = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
// build feel: yards. How far (m) is (s, d) from yard Y (its driveway or its yard rectangle)? 0 = inside
const crRectD = (s, a, sa, sb, aa, ab) => Math.hypot(Math.max(sa - s, 0, s - sb), Math.max(aa - a, 0, a - ab));
const crFlareW = (Y, a) => Y.dw / 2 + 6 * crSS(1 - (a - 4) / 10);   // half-width of a driveway: flared (12 m wider) where it meets the road, room to swing in
function crYardDist(Y, s, d) {
  const a = d * Y.side, hw = crFlareW(Y, Math.max(0, a));
  return Math.min(crRectD(s, a, Y.s - hw, Y.s + hw, 0, Y.d0 + 1), crRectD(s, a, Y.s0, Y.s1, Y.d0, Y.d1));
}
const crYards = () => [CR.HOME, CR.FARM, CR.TURN];
const crInYard = (s, d, give = 0) => crYards().some(Y => crYardDist(Y, s, d) <= give);
function crYardW(s, d) { let w = 0; for (const Y of crYards()) w = Math.max(w, 1 - crSS(crYardDist(Y, s, d) / 5)); return w; }   // 1 inside, 0 five metres away
function crH(s) {                       // height of the road at s
  let y = 0;
  for (const [c, w, h] of CR.BUMPS) { const u = (s - c) / w; if (u > -1 && u < 1) { const k = Math.cos(Math.PI * u / 2); y += h * k * k; } }
  return y;
}
function crK(s) {                       // curvature (1/m), + = turning left
  for (const [s0, s1, turn] of CR.CURVES) {
    if (s < s0 || s > s1) continue;
    const R = 60, km = turn / (s1 - s0 - R);
    return km * Math.min(1, (s - s0) / R, (s1 - s) / R);
  }
  return 0;
}
// the centre line, sampled every 2 m
const CRN = Math.round((CR.SMAX - CR.SMIN) / CR.DS) + 1;
const CRX = new Float64Array(CRN), CRZ = new Float64Array(CRN), CRHD = new Float64Array(CRN);
{
  let x = 0, z = 0, h = Math.PI;        // h = PI: heading north (-z) at the start
  for (let i = 0; i < CRN; i++) {
    CRX[i] = x; CRZ[i] = z; CRHD[i] = h;
    const s = CR.SMIN + i * CR.DS, hm = h + crK(s + CR.DS / 2) * CR.DS / 2;
    x += Math.sin(hm) * CR.DS; z += Math.cos(hm) * CR.DS; h += crK(s + CR.DS / 2) * CR.DS;
  }
  const i0 = Math.round(-CR.SMIN / CR.DS), ox = CR.X0 - CRX[i0], oz = CR.Z0 - CRZ[i0];
  for (let i = 0; i < CRN; i++) { CRX[i] += ox; CRZ[i] += oz; }
}
// a 20 m grid of which samples are where, for fast 'where am I on the road?' lookups
const CR_CELL = 20, CR_HASH = new Map();
const crKey = (ix, iz) => (ix + 100000) * 200000 + (iz + 100000);
for (let i = 0; i < CRN; i++) {
  const k = crKey(Math.floor(CRX[i] / CR_CELL), Math.floor(CRZ[i] / CR_CELL));
  if (!CR_HASH.has(k)) CR_HASH.set(k, []);
  CR_HASH.get(k).push(i);
}
function crPoint(s, d = 0) {            // world [x, z, heading] at s, d metres right of the centre line
  const f = Math.max(0, Math.min(CRN - 1.0001, (s - CR.SMIN) / CR.DS)), i = Math.floor(f), t = f - i;
  const x = CRX[i] + (CRX[i + 1] - CRX[i]) * t, z = CRZ[i] + (CRZ[i + 1] - CRZ[i]) * t, h = CRHD[i] + (CRHD[i + 1] - CRHD[i]) * t;
  return [x - Math.cos(h) * d, z + Math.sin(h) * d, h];
}
function crProj(x, z) {                 // world -> { s, d, h }
  const cx = Math.floor(x / CR_CELL), cz = Math.floor(z / CR_CELL);
  let best = -1, bd = 1e18, foundR = -1;
  for (let r = 0; r <= 14; r++) {
    if (foundR >= 0 && r > foundR + 1) break;
    for (let ix = cx - r; ix <= cx + r; ix++) for (let iz = cz - r; iz <= cz + r; iz++) {
      if (Math.max(Math.abs(ix - cx), Math.abs(iz - cz)) !== r) continue;
      const arr = CR_HASH.get(crKey(ix, iz));
      if (!arr) continue;
      for (const i of arr) { const dd = (CRX[i] - x) ** 2 + (CRZ[i] - z) ** 2; if (dd < bd) { bd = dd; best = i; } }
      if (foundR < 0 && best >= 0) foundR = r;
    }
  }
  if (best < 0) return { s: -9999, d: 9999, h: 0 };
  let bi = best, bt = 0, bdd = 1e18;
  for (const i of [best - 1, best]) {
    if (i < 0 || i >= CRN - 1) continue;
    const ax = CRX[i], az = CRZ[i], vx = CRX[i + 1] - ax, vz = CRZ[i + 1] - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz)));
    const dd = (ax + vx * t - x) ** 2 + (az + vz * t - z) ** 2;
    if (dd < bdd) { bdd = dd; bi = i; bt = t; }
  }
  const s = CR.SMIN + (bi + bt) * CR.DS, [px, pz, h] = crPoint(s, 0);
  return { s, d: (x - px) * -Math.cos(h) + (z - pz) * Math.sin(h), h };
}
function crCross(s, d) {                // height across the road: shoulder, ditch, field
  const a = Math.abs(d), e = crEdge(s);
  if (a <= e) return 0;
  let y = -0.12 * (Math.min(a, CR.SHOULDER) - e);   // SHOULDER-TILT: the shoulder slopes down more (was 0.04 per m), so a wheel off the edge tips the car
  if (a > CR.SHOULDER) {
    const fill = CR.APPROACH.some(([s0, s1, side]) => s >= s0 - 6 && s <= s1 + 6 && Math.sign(d) === side);
    const dep = fill ? 0 : 1.1;
    y -= dep * (a < 9.5 ? crSS((a - 5) / 3) : 1 - crSS((a - 9.5) / 3.5));
    const g = Math.max(0, Math.min(1, (a - 14) / 30));
    y += g * (1.3 * Math.sin(s / 41 + d / 27) + 0.9 * Math.sin(d / 53 - s / 77));
  }
  const yw = crYardW(s, d);                      // build feel: driveways and yards are flat (ditch filled in)
  if (yw > 0) y = y * (1 - yw) - 0.12 * (Math.min(a, CR.SHOULDER) - e) * yw;
  return y;
}
const crSurf = (s, d) => crH(s) + crCross(s, d);
function crY(x, z) { const q = crProj(x, z); return crSurf(q.s, q.d); }
function crOnRoad(x, z) { const q = crProj(x, z); return (q.s > CR.SMIN + 5 && q.s < CR.SMAX - 5 && Math.abs(q.d) < 12) || crInYard(q.s, q.d, 1.5); }   // build feel: + the yards   // the country rules (crRules) catch the shoulder first
function crSight(s, eye = 1.1, obj = 0.7, max = 300) {   // how far ahead along the road a driver at s can see something obj m tall (hills only)
  const y0 = crH(s) + eye; let maxA = -1e9;
  for (let t = 4; t <= max; t += 4) {
    const yt = crH(s + t);
    if ((yt + obj - y0) / t < maxA) return t - 4;
    maxA = Math.max(maxA, (yt - y0) / t);
  }
  return max;
}
const crZone = (s) => CR.NOPASS.find(([a, b]) => s >= a && s <= b);
const crShowLimit = (s) => s < CR.SIGN60 ? CR.LIM_P : CR.LIM_G;      // what the last sign said
const crLimit = () => (CRK.ps < CR.ENF60 ? CR.LIM_P : CR.LIM_G);     // what is checked (a little after the sign, to give time to slow down)
const crGrip = () => (SCENARIO === 'country' && crGravel(CRK.ps) ? 0.72 : 1);

// ---- scenery (merged geometry: a few meshes for the whole road) ----
const CRG = new THREE.Group(); scene.add(CRG);
const crColor = (hex) => new THREE.Color(hex);
function crStrip(s0, s1, step, ds, yfn, colfn, uvfn) {   // a grid that follows the road: rows along s, columns across (d)
  const rows = Math.round((s1 - s0) / step) + 1, cols = ds.length, pos = [], col = [], uv = [], idx = [];
  for (let r = 0; r < rows; r++) {
    const s = s0 + r * step;
    for (const d of ds) {
      const [x, z] = crPoint(s, d); pos.push(x, yfn(s, d), z);
      if (colfn) { const c = colfn(s, d); col.push(c.r, c.g, c.b); }
      if (uvfn) uv.push(...uvfn(s, d));
    }
  }
  for (let r = 0; r < rows - 1; r++) for (let c = 0; c < cols - 1; c++) {
    const a = r * cols + c, b = a + 1, e = a + cols, f = e + 1;
    idx.push(a, b, e, b, f, e);                        // counter-clockwise seen from above
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  if (colfn) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  if (uvfn) g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}
const CR_FIELDS = [0xc9b26b, 0xd9cf3c, 0x6f9a3e, 0x5f8f45, 0x7a6248, 0xb7a160, 0x86a64a];   // wheat, canola, green crop, pasture, fallow, stubble, hay
const crFieldOf = (s, side) => CR_FIELDS[Math.abs(Math.floor((s + (side > 0 ? 90 : 0)) / 260) * 3 + (side > 0 ? 4 : 0)) % CR_FIELDS.length];
const CR_TCOL = { lawn: crColor(0x5b9a3a), gravel: crColor(0x9c8b6e), ditch: crColor(0x5d8c45), verge: crColor(0x6c9a4c) };
function crTerrainCol(s, d) {
  const a = Math.abs(d);
  if (a <= CR.SHOULDER + 0.01) return CR_TCOL.gravel;
  if (crYardW(s, d) > 0.4) return CR_TCOL.lawn;                       // build feel: mowed lawn round the yards
  if (a < 14) return a < 7 ? CR_TCOL.verge : CR_TCOL.ditch;
  if (s > 1750 && s < 1960 && d < 0) return crColor(0x5f8f45);        // the cow pasture
  const c = crColor(crFieldOf(s, Math.sign(d))), k = 0.93 + 0.07 * Math.sin(s * 0.13 + d * 0.21);
  return new THREE.Color(c.r * k, c.g * k, c.b * k);
}
const CR_DT = [-230, -160, -110, -75, -50, -44, -40, -34, -29, -24, -17, -14, -11.2, -9.5, -8, -6.5, -5, -4.2, -3.7, 3.7, 4.2, 5, 6.5, 8, 9.5, 11.2, 14, 17, 24, 29, 34, 40, 44, 50, 75, 110, 160, 230];   // build feel: more columns where the yards are
CRG.add(new THREE.Mesh(crStrip(CR.SMIN, CR.SMAX, 4, CR_DT, crSurf, crTerrainCol), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide })));   // double: the mirrors flip faces
// paved road and gravel road
// build feel (Rory: "it's not gravel"): a lighter tan-grey road of loose stones. Packed, darker wheel tracks
// (two per lane), loose ridges of stones in the middle and at the edges, stones of three sizes with shadows.
function crGravelDraw(g, w, h, tracks) {
  g.fillStyle = '#b3a68c'; g.fillRect(0, 0, w, h);
  const R = (a, b) => a + Math.random() * (b - a);
  for (let k = 0; k < 9000; k++) { const v = R(120, 200); g.fillStyle = 'rgba(' + Math.round(v) + ',' + Math.round(v * 0.94) + ',' + Math.round(v * 0.82) + ',0.55)'; g.fillRect(R(0, w), R(0, h), 2, 2); }   // grit
  for (const u of tracks) {                         // packed wheel tracks: darker and smoother
    const gr = g.createLinearGradient(u * w - 22, 0, u * w + 22, 0);
    gr.addColorStop(0, 'rgba(110,98,80,0)'); gr.addColorStop(0.5, 'rgba(110,98,80,0.55)'); gr.addColorStop(1, 'rgba(110,98,80,0)');
    g.fillStyle = gr; g.fillRect(u * w - 22, 0, 44, h);
  }
  const ridge = (u, n) => {                         // loose stones piled up between the tracks
    for (let k = 0; k < n; k++) {
      const x = u * w + (Math.random() + Math.random() - 1) * 26, y = R(0, h), r = R(1.5, 4.5), v = R(135, 235);
      g.fillStyle = 'rgba(60,52,42,0.55)'; g.beginPath(); g.ellipse(x + 1.2, y + 1.4, r, r * 0.8, 0, 0, 7); g.fill();
      g.fillStyle = 'rgb(' + Math.round(v) + ',' + Math.round(v * R(0.9, 0.98)) + ',' + Math.round(v * R(0.78, 0.92)) + ')'; g.beginPath(); g.ellipse(x, y, r, r * 0.8, R(0, 3), 0, 7); g.fill();
    }
  };
  for (const u of tracks.length === 4 ? [0.5, 0.03, 0.97] : [0.5]) ridge(u, 700);
  for (let k = 0; k < 2600; k++) {                 // stones everywhere (fewer in the tracks)
    const x = R(0, w), y = R(0, h);
    if (tracks.some(u => Math.abs(x / w - u) < 0.035) && Math.random() < 0.75) continue;
    const r = Math.random() < 0.85 ? R(1, 2.5) : R(2.5, 5), v = R(100, 235);
    g.fillStyle = 'rgba(55,48,40,0.5)'; g.fillRect(x + 1, y + 1, r * 1.6, r * 1.3);
    g.fillStyle = 'rgb(' + Math.round(v) + ',' + Math.round(v * R(0.88, 0.98)) + ',' + Math.round(v * R(0.75, 0.92)) + ')'; g.fillRect(x, y, r * 1.6, r * 1.3);
  }
}
const CR_GRAVEL_TEX = canvasTex(512, 512, (g, w, h) => crGravelDraw(g, w, h, [0.173, 0.351, 0.649, 0.827]));
CR_GRAVEL_TEX.wrapS = CR_GRAVEL_TEX.wrapT = THREE.RepeatWrapping; CR_GRAVEL_TEX.anisotropy = 8;
const CR_YARD_TEX = canvasTex(256, 256, (g, w, h) => crGravelDraw(g, w, h, [0.3, 0.7]));      // driveways and yards
CR_YARD_TEX.wrapS = CR_YARD_TEX.wrapT = THREE.RepeatWrapping; CR_YARD_TEX.anisotropy = 8;
CRG.add(new THREE.Mesh(crStrip(CR.SMIN, CR.GRAVEL, 2, [-3.75, 0, 3.75], (s) => crH(s) + 0.03), M(0x46484c, { roughness: 0.9 })));
CRG.add(new THREE.Mesh(crStrip(CR.GRAVEL, CR.SMAX, 2, [-4.2, -2.1, 0, 2.1, 4.2], (s) => crH(s) + 0.03, null, (s, d) => [(d + 4.2) / 8.4, s / 8]),
  new THREE.MeshStandardMaterial({ map: CR_GRAVEL_TEX, bumpMap: CR_GRAVEL_TEX, bumpScale: 1.5, roughness: 1, side: THREE.DoubleSide })));
// build feel: PAVEMENT ENDS you can see: the asphalt ends in a broken, patched edge with a dark lip
{
  const bits = [crStrip(CR.GRAVEL - 0.4, CR.GRAVEL + 0.1, 0.5, [-3.75, 3.75], (s) => crH(s) + 0.045)];
  for (let d = -3.6; d < 3.6; d += 0.6) { const L = 0.4 + Math.abs(Math.sin(d * 7.3)) * 2.2; bits.push(crStrip(CR.GRAVEL, CR.GRAVEL + L, L, [d, d + 0.45 + Math.abs(Math.sin(d * 3.1)) * 0.3], (s) => crH(s) + 0.04)); }
  CRG.add(new THREE.Mesh(p7fMerge(bits), M(0x2f3134, { roughness: 0.95, side: THREE.DoubleSide })));
}
// build feel: driveways and yard pads (gravel), home at the start and the farm at the end
{
  const ym = new THREE.MeshStandardMaterial({ map: CR_YARD_TEX, roughness: 1, side: THREE.DoubleSide });
  for (const Y of crYards()) {
    const e = crEdge(Y.s), ds = [], dy = [];
    for (let a = e - 0.2; a < Y.d0 + 1.5; a += 1.5) ds.push(a * Y.side);
    ds.push((Y.d0 + 1.5) * Y.side);
    for (let a = Y.d0; a < Y.d1; a += 2.5) dy.push(a * Y.side);
    dy.push(Y.d1 * Y.side);
    const yf = (s, d) => crSurf(s, d) + 0.04, uvf = (s, d) => [d / 6, s / 6];
    {                                            // the driveway, flared where it meets the road
      const pos = [], uv = [], idx = [], n = 12;
      ds.forEach((d, r) => { const hw = crFlareW(Y, Math.abs(d)); for (let k = 0; k <= n; k++) { const ss = Y.s - hw + 2 * hw * k / n, [x, z] = crPoint(ss, d); pos.push(x, yf(ss, d), z); uv.push(...uvf(ss, d)); if (r && k < n) { const a0 = (r - 1) * (n + 1) + k, b0 = r * (n + 1) + k; idx.push(a0, b0, a0 + 1, a0 + 1, b0, b0 + 1); } } });
      const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); gg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); gg.setIndex(idx); gg.computeVertexNormals();
      CRG.add(new THREE.Mesh(gg, ym));
    }
    CRG.add(new THREE.Mesh(crStrip(Y.s0, Y.s1, 2, dy, yf, null, uvf), ym));
  }
}
// lines: white edges, yellow centre (solid in the no-passing zones, dashed where you may pass)
{
  const parts = { w: [], y: [] };
  const seg = (arr, s0, s1, d, wd) => { if (s1 - s0 > 0.3) arr.push(crStrip(s0, s1, Math.min(2, s1 - s0), [d - wd / 2, d + wd / 2], (s) => crH(s) + 0.05)); };
  for (const side of [-1, 1]) seg(parts.w, CR.SMIN, CR.GRAVEL - 1, side * 3.45, 0.13);
  for (let s = CR.SMIN; s < CR.GRAVEL - 12; s += 2) {
    if (crZone(s) || crZone(s + 2)) seg(parts.y, s, s + 2, 0, 0.13);
    else if ((s - CR.SMIN) % 12 === 0) seg(parts.y, s, s + 3, 0, 0.13);
  }
  CRG.add(new THREE.Mesh(p7fMerge(parts.w), MAT.white), new THREE.Mesh(p7fMerge(parts.y), MAT.yellow));
}
// fences, power poles, farms, bales, trees: geometry by material, merged at the end
const CRB = { garage: [], door: [], post: [], pole: [], house: [], house2: [], roof: [], barn: [], bin: [], trunk: [], leaf: [], bale: [], cowW: [], cowB: [] };
const crPut = (key, geo, s, d, yaw = 0, sink = 0) => {        // geo built round its own origin (base at y = 0), facing +z
  const [x, z, h] = crPoint(s, d);
  geo.rotateY(h + yaw); geo.translate(x, crSurf(s, d) - sink, z); CRB[key].push(geo);
};
const CR_WIRES = [];
const CR_NOFENCE = [[-1, 1140, 1180], [1, 895, 940], [1, 1990, 2090], [-1, 1835, 1850], [1, 45, 97], [1, 2135, 2165]];   // build feel: + the home yard and the turn-around   // gaps: farm lanes, the field approach, the pasture gate (open: the cow got out)
for (const side of [-1, 1]) {
  let prev = null;
  for (let s = CR.SMIN + 4; s < CR.SMAX - 4; s += 5) {
    if (CR_NOFENCE.some(([sd, a, b]) => sd === side && s > a && s < b)) { prev = null; continue; }
    const d = side * 15, y = crSurf(s, d), [x, z] = crPoint(s, d);
    crPut('post', new THREE.BoxGeometry(0.12, 1.3, 0.12).translate(0, 0.62, 0), s, d);
    if (prev) for (const hh of [0.5, 0.85, 1.15]) CR_WIRES.push(prev[0], prev[1] + hh, prev[2], x, y + hh, z);
    prev = [x, y, z];
  }
}
{
  let prev = null;
  for (let s = CR.SMIN + 10; s < CR.SMAX - 10; s += 55) {
    const d = -19, y = crSurf(s, d), [x, z, h] = crPoint(s, d);
    crPut('pole', new THREE.CylinderGeometry(0.11, 0.15, 9, 6).translate(0, 4.5, 0), s, d);
    crPut('pole', new THREE.BoxGeometry(2.2, 0.12, 0.12).translate(0, 8.4, 0).rotateY(Math.PI / 2), s, d);
    const ends = [-1, 1].map(k => [x + Math.sin(h) * k * 1.0, y + 8.5, z + Math.cos(h) * k * 1.0]);
    if (prev) for (let k = 0; k < 2; k++) {
      const a = prev[k], b = ends[k], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.6, (a[2] + b[2]) / 2];
      CR_WIRES.push(...a, ...m, ...m, ...b);
    }
    prev = ends;
  }
}
const crWireGeo = new THREE.BufferGeometry(); crWireGeo.setAttribute('position', new THREE.Float32BufferAttribute(CR_WIRES, 3));
CRG.add(new THREE.LineSegments(crWireGeo, new THREE.LineBasicMaterial({ color: 0x55585c })));
function crHouse(s, d, yaw, w, l, hgt, key) {
  crPut(key, new THREE.BoxGeometry(w, hgt, l).translate(0, hgt / 2, 0), s, d, yaw, 0.3);
  const rw = w / 2 / Math.cos(0.6) + 0.3;
  for (const k of [-1, 1]) crPut('roof', new THREE.BoxGeometry(rw, 0.18, l + 0.6).rotateZ(-k * 0.6).translate(k * w / 4, hgt + Math.tan(0.6) * w / 4 - 0.05, 0), s, d, yaw, 0.3);
}
function crBin(s, d, r, hgt) {
  crPut('bin', new THREE.CylinderGeometry(r, r, hgt, 16).translate(0, hgt / 2, 0), s, d, 0, 0.3);
  crPut('bin', new THREE.ConeGeometry(r * 1.04, r * 0.65, 16).translate(0, hgt + r * 0.32, 0), s, d, 0, 0.3);
}
function crTree(s, d, sc = 1) {
  crPut('trunk', new THREE.CylinderGeometry(0.15 * sc, 0.2 * sc, 2.2 * sc, 5).translate(0, 1.1 * sc, 0), s, d);
  crPut('leaf', new THREE.ConeGeometry(1.7 * sc, 5.5 * sc, 7).translate(0, 4.6 * sc, 0), s, d);
}
// farm 1 (left side, lane at 1160 m): house, red barn, three grain bins, shelterbelt
crHouse(1160, -62, 0, 8, 11, 3.2, 'house'); crHouse(1185, -82, Math.PI / 2, 12, 18, 6, 'barn');
crBin(1135, -70, 3.2, 6.5); crBin(1127, -78, 3.2, 6.5); crBin(1119, -86, 3.6, 7.5);
for (let s = 1100; s <= 1230; s += 7) crTree(s, -105 + Math.sin(s) * 2, 1 + 0.2 * Math.sin(s * 3));
// farm 2 (right side, at the end of the drive)
crHouse(2035, 48, 0, 9, 12, 3.4, 'house2'); crHouse(2070, 70, Math.PI / 2, 10, 16, 5.5, 'barn');
crBin(2005, 62, 3.4, 7); crBin(2000, 72, 3.4, 7); crBin(1995, 82, 3.8, 8);
for (let s = 1980; s <= 2110; s += 7) crTree(s, 100 + Math.sin(s) * 2, 1.1);
// build feel: HOME (the start): a house and a garage beside the driveway; the FARM gets a garage too
function crGarage(s, d, side, w = 7, l = 6.5) {
  crHouse(s, d, side > 0 ? 0 : Math.PI, w, l, 2.8, 'garage');
  crPut('door', new THREE.BoxGeometry(0.08, 2.2, l * 0.55).translate(w / 2 + 0.04, 1.1, 0), s, d, side > 0 ? 0 : Math.PI);   // door faces the road
}
crHouse(CR.HOME.s + 12, 34, 0, 8, 11, 3.2, 'house'); crGarage(CR.HOME.s - 10, 33.5, 1);
for (let s = 40; s <= 105; s += 7) crTree(s, 46 + Math.sin(s) * 2, 0.9);
crGarage(2020, 46, 1);
// shelterbelts and a few trees along the fields
for (let s = 120; s <= 380; s += 8) crTree(s, -60 + Math.sin(s * 0.7) * 3, 0.9 + 0.2 * Math.sin(s));
for (let s = 1300; s <= 1520; s += 8) crTree(s, 70 + Math.sin(s * 0.5) * 3, 1);
for (let s = 600; s <= 700; s += 9) crTree(s, -45, 1);
// round hay bales in a field
for (let k = 0; k < 16; k++) { const s = 300 + (k * 37) % 220, d = 35 + (k * 53) % 90; crPut('bale', new THREE.CylinderGeometry(0.85, 0.85, 1.4, 10).rotateZ(Math.PI / 2).translate(0, 0.8, 0), s, d, k * 0.7, 0.1); }
// cows in the pasture (left, 1750-1960 m)
function crCowGeo(key, w) {            // simple cow shape, facing +z (white parts or black parts)
  const g = [];
  if (key === 'cowW') { g.push(new THREE.BoxGeometry(0.75, 0.75, 1.7).translate(0, 1.1, 0)); for (const [x, z] of [[-0.25, 0.6], [0.25, 0.6], [-0.25, -0.6], [0.25, -0.6]]) g.push(new THREE.BoxGeometry(0.16, 0.75, 0.16).translate(x, 0.37, z)); }
  else { g.push(new THREE.BoxGeometry(0.42, 0.42, 0.55).translate(0, 1.35, 1.0), new THREE.BoxGeometry(0.78, 0.5, 0.6).translate(0, 1.15, 0.25 * w), new THREE.BoxGeometry(0.77, 0.6, 0.4).translate(0, 1.1, -0.55)); }
  return p7fMerge(g);
}
for (let k = 0; k < 6; k++) { const s = 1770 + k * 30 + (k % 2) * 9, d = -30 - (k * 17) % 45, yaw = k * 1.3; crPut('cowW', crCowGeo('cowW', 1), s, d, yaw); crPut('cowB', crCowGeo('cowB', 1), s, d, yaw); }
{
  const CRM = { garage: M(0xd9d2c0), door: M(0x6b6f75, { roughness: 0.6 }), post: M(0x7a6650), pole: M(0x6d5a45), house: M(0xe8e2d0), house2: M(0xc9d6e0), roof: M(0x4a4f57), barn: M(0xa33224),
    bin: M(0xb9bec4, { roughness: 0.45, metalness: 0.6 }), trunk: MAT.trunk, leaf: M(0x2f5f2c), bale: M(0xc9ae62), cowW: M(0xf2f0ea), cowB: M(0x1b1b1b) };
  for (const k in CRB) if (CRB[k].length) CRG.add(new THREE.Mesh(p7fMerge(CRB[k]), CRM[k]));
}
// ---- signs ----
const crDiamondTex = (drawIcon) => canvasTex(256, 256, (g, w) => { diamond(g, w); g.fillStyle = '#111'; g.strokeStyle = '#111'; drawIcon(g, w); });
const crPlateTex = (text, bg = '#f5c400') => canvasTex(256, 80, (g, w, h) => {
  g.fillStyle = '#111'; g.fillRect(0, 0, w, h); g.fillStyle = bg; g.fillRect(6, 6, w - 12, h - 12);
  g.fillStyle = '#111'; g.font = 'bold 34px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 2);
});
function crDeerIcon(g, w, x = w / 2, y = w / 2, k = 1) {
  g.save(); g.translate(x, y); g.scale(k, k);
  g.beginPath(); g.ellipse(-6, 10, 42, 17, -0.15, 0, 7); g.fill();                    // body
  g.lineWidth = 9; g.beginPath();
  for (const [a, b] of [[-36, 30], [-24, 32], [18, 26], [30, 22]]) { g.moveTo(a, 18); g.lineTo(b + (a < 0 ? -12 : 14), 60); }   // legs (leaping)
  g.moveTo(26, 0); g.lineTo(46, -36); g.stroke();                                          // neck
  g.beginPath(); g.ellipse(52, -40, 14, 8, -0.4, 0, 7); g.fill();                         // head
  g.lineWidth = 5; g.beginPath(); g.moveTo(46, -46); g.lineTo(38, -72); g.moveTo(41, -62); g.lineTo(28, -70); g.moveTo(50, -46); g.lineTo(56, -74); g.stroke();   // antlers
  g.restore();
}
const CR_SIGN = {
  max80: signMat(canvasTex(192, 256, (g, w, h) => limitSign(g, w, h, 80))),
  max60: signMat(canvasTex(192, 256, (g, w, h) => limitSign(g, w, h, 60))),
  hill: signMat(crDiamondTex((g, w) => {              // truck on a steep hill
    g.beginPath(); g.moveTo(52, 186); g.lineTo(204, 120); g.lineTo(204, 186); g.closePath(); g.fill();
    g.save(); g.translate(108, 140); g.rotate(-0.41); g.fillRect(-26, -34, 52, 30); g.fillRect(28, -26, 20, 22);
    g.beginPath(); g.arc(-14, 0, 8, 0, 7); g.arc(36, 0, 8, 0, 7); g.fill(); g.restore();
  })),
  curveL: signMat(crDiamondTex((g, w) => { g.lineWidth = 18; g.beginPath(); g.moveTo(150, 205); g.quadraticCurveTo(150, 110, 100, 92); g.stroke(); g.beginPath(); g.moveTo(70, 82); g.lineTo(118, 60); g.lineTo(112, 116); g.closePath(); g.fill(); })),
  curveR: signMat(crDiamondTex((g, w) => { g.lineWidth = 18; g.beginPath(); g.moveTo(106, 205); g.quadraticCurveTo(106, 110, 156, 92); g.stroke(); g.beginPath(); g.moveTo(186, 82); g.lineTo(138, 60); g.lineTo(144, 116); g.closePath(); g.fill(); })),
  deer: signMat(crDiamondTex((g, w) => crDeerIcon(g, w, w / 2 - 4, w / 2 + 6, 1.15))),
  cattle: signMat(crDiamondTex((g, w) => {
    g.fillRect(70, 100, 100, 52); g.fillRect(160, 88, 34, 30);
    for (const x of [74, 96, 140, 158]) g.fillRect(x, 148, 10, 40);
    g.fillRect(60, 104, 10, 30);
  })),
  paveEnds: signMat(crDiamondTex((g, w) => { g.font = 'bold 36px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PAVEMENT', w / 2, w / 2 - 20); g.fillText('ENDS', w / 2, w / 2 + 22); })),
  noPass: signMat(canvasTex(192, 256, (g, w, h) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = '#111'; g.font = 'bold 46px Arial'; g.textAlign = 'center'; g.fillText('DO', w / 2, 76); g.fillText('NOT', w / 2, 136); g.fillText('PASS', w / 2, 196);
  })),
  farm: signMat(canvasTex(384, 160, (g, w, h) => {
    g.fillStyle = '#6b4a2e'; g.fillRect(0, 0, w, h); g.fillStyle = '#f3ead2'; g.fillRect(10, 10, w - 20, h - 20);
    g.fillStyle = '#2f5f2c'; g.font = 'bold 40px Georgia'; g.textAlign = 'center'; g.fillText('PRAIRIE VIEW', w / 2, 62); g.fillText('FARM', w / 2, 108);
    g.font = 'bold 22px Arial'; g.fillStyle = '#a33224'; g.fillText('END OF THE DRIVE', w / 2, 140);
  })),
};
const CR_PLATE = { sight: signMat(crPlateTex('LIMITED SIGHT')), gravel: signMat(crPlateTex('GRAVEL', '#ffffff')), km: signMat(crPlateTex('NEXT 2 km')) };
function crSign(s, mat, w, h, plate, plateWH, dSide = 5.6) {
  const [x, z, hd] = crPoint(s, dSide);
  const g = sign(x, z, [Math.sin(hd), Math.cos(hd)], mat, w, h, 2.2, plate, plateWH);
  g.position.y = crSurf(s, dSide) - 0.05;
  scene.remove(g); CRG.add(g);
  return g;
}
crSign(30, CR_SIGN.max80, 0.75, 1.0);
crSign(150, CR_SIGN.deer, 0.95, 0.95, CR_PLATE.km, [0.9, 0.28]);
crSign(250, CR_SIGN.hill, 0.95, 0.95, CR_PLATE.sight, [0.95, 0.3]);
crSign(292, CR_SIGN.noPass, 0.7, 0.93);
crSign(540, CR_SIGN.curveL, 0.95, 0.95);
crSign(830, CR_SIGN.paveEnds, 0.95, 0.95);
crSign(CR.GRAVEL - 12, CR_SIGN.paveEnds, 1.2, 1.2);              // build feel: a second, bigger one right at the end of the pavement
crSign(CR.SIGN60, CR_SIGN.max60, 0.75, 1.0, CR_PLATE.gravel, [0.75, 0.24]);
crSign(1160 - 30, CR_SIGN.hill, 0.95, 0.95, CR_PLATE.sight, [0.95, 0.3]);
crSign(1400, CR_SIGN.curveR, 0.95, 0.95);
crSign(1745, CR_SIGN.cattle, 0.95, 0.95);
crSign(CR.FARM.s - 22, CR_SIGN.farm, 2.0, 0.84, null, null, 6.2);   // build feel: clear of the farm driveway

// ---- vehicles and animals ----
const CR_SMV = new THREE.MeshBasicMaterial({ map: canvasTex(128, 112, (g, w, h) => {
  const tri = (m) => { g.beginPath(); g.moveTo(w / 2, 4 + m); g.lineTo(w - 4 - m * 1.15, h - 4 - m * 0.6); g.lineTo(4 + m * 1.15, h - 4 - m * 0.6); g.closePath(); };
  g.fillStyle = '#c4161c'; tri(0); g.fill(); g.fillStyle = '#ff7a1a'; tri(12); g.fill();
}), transparent: true, side: THREE.DoubleSide });
const CR_BEACON = [new THREE.MeshBasicMaterial({ color: 0x6a4a10 }), new THREE.MeshBasicMaterial({ color: 0xffb020, fog: false })];
const CR_VMAT = { tractor: M(0x2e7d32, { roughness: 0.5 }), yellowRim: M(0xf2c230, { roughness: 0.5 }), red: M(0xb3261e, { roughness: 0.45, metalness: 0.2 }),
  white: M(0xe9e9e4, { roughness: 0.5 }), steel: M(0x8e9399, { roughness: 0.5, metalness: 0.5 }), tarp: M(0x2c3a2c), deer: M(0x8b6a45, { roughness: 0.95 }),
  deerW: M(0xe8e0d0), eye: new THREE.MeshBasicMaterial({ color: 0xf4ffe0, fog: false }), dark: M(0x1d1d1d) };
function crGroupMerged(byMat) {                 // { material key -> [geometries] } -> group of merged meshes
  const g = new THREE.Group();
  for (const [m, parts] of byMat) g.add(new THREE.Mesh(p7fMerge(parts), m));
  return g;
}
const crWheel = (r, w, x, y, z) => new THREE.CylinderGeometry(r, r, w, 14).rotateZ(Math.PI / 2).translate(x, y, z);
function crTractorMesh() {
  const g = crGroupMerged([
    [CR_VMAT.tractor, [p7fBox(1.1, 0.9, 2.0, 0, 1.25, 0.9), p7fBox(1.5, 0.25, 1.2, 0, 1.75, -0.7), p7fBox(1.7, 0.12, 1.5, 0, 3.05, -0.7)]],
    [P7F_MAT.dark, [crWheel(0.85, 0.5, 0.95, 0.85, -0.85), crWheel(0.85, 0.5, -0.95, 0.85, -0.85), crWheel(0.5, 0.32, 0.8, 0.5, 1.35), crWheel(0.5, 0.32, -0.8, 0.5, 1.35),
      p7fBox(0.08, 1.2, 0.08, -0.62, 2.0, 1.4), p7fBar(new THREE.Vector3(0.72, 1.85, -1.3), new THREE.Vector3(0.72, 3.0, -1.3), 0.06, 0.06), p7fBar(new THREE.Vector3(-0.72, 1.85, -1.3), new THREE.Vector3(-0.72, 3.0, -1.3), 0.06, 0.06),
      p7fBar(new THREE.Vector3(0.72, 1.85, -0.05), new THREE.Vector3(0.72, 3.0, -0.05), 0.06, 0.06), p7fBar(new THREE.Vector3(-0.72, 1.85, -0.05), new THREE.Vector3(-0.72, 3.0, -0.05), 0.06, 0.06)]],
    [CR_VMAT.yellowRim, [crWheel(0.5, 0.52, 0.95, 0.85, -0.85), crWheel(0.5, 0.52, -0.95, 0.85, -0.85), crWheel(0.28, 0.34, 0.8, 0.5, 1.35), crWheel(0.28, 0.34, -0.8, 0.5, 1.35)]],
    [P7F_MAT.glass, [p7fBox(1.4, 1.05, 1.2, 0, 2.42, -0.7)]],
  ]);
  const smv = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.44), CR_SMV); smv.position.set(0, 1.55, -1.42); smv.rotation.y = Math.PI; g.add(smv);
  const bc = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.16), CR_BEACON[0]); bc.position.set(0.6, 3.18, -0.7); g.add(bc);
  g.userData.beacon = bc;
  g.userData.tails = [box(0.14, 0.1, 0.04, 0.7, 1.5, -1.42, MAT.tail, g), box(0.14, 0.1, 0.04, -0.7, 1.5, -1.42, MAT.tail, g)];
  g.userData.heads = [box(0.2, 0.12, 0.04, 0.4, 1.5, 1.92, MAT.head, g), box(0.2, 0.12, 0.04, -0.4, 1.5, 1.92, MAT.head, g)];
  scene.add(g); return g;
}
function crTruckMesh(kind) {                    // 'semi' (cab + grain hopper trailer, 16 m) or 'grain' (single-unit grain truck, 9 m)
  const semi = kind === 'semi', cabZ = semi ? 6.3 : 3.2, cabCol = pick([CR_VMAT.red, CR_VMAT.white, P7F_MAT.body.get(0x2e86de) || M(0x2e86de)]);
  const wheels = [], body = [], dark = [], glass = [], steel = [];
  body.push(p7fBox(2.4, 1.9, 2.0, 0, 2.15, cabZ - 0.4), p7fBox(2.2, 1.0, 1.4, 0, 1.6, cabZ + 1.2));          // cab and hood
  glass.push(p7fBox(2.2, 0.75, 0.06, 0, 2.6, cabZ + 0.62));
  dark.push(p7fBox(2.3, 0.3, 0.2, 0, 0.75, cabZ + 1.95), p7fBox(2.4, 0.35, (semi ? 15.5 : 8.6), 0, 0.95, semi ? -0.2 : -0.1));   // bumper, frame
  if (semi) { steel.push(p7fBox(2.5, 2.1, 10.5, 0, 2.55, -2.7), p7fBox(1.2, 1.0, 10.0, 0, 1.2, -2.7)); dark.push(p7fBox(2.45, 0.08, 10.4, 0, 3.62, -2.7)); }
  else steel.push(p7fBox(2.45, 1.6, 5.6, 0, 2.2, -1.4));
  const axles = semi ? [cabZ + 0.9, cabZ - 1.6, cabZ - 2.9, -6.0, -7.3] : [cabZ + 0.9, -2.2, -3.4];
  for (const z of axles) for (const x of [-1.0, 1.0]) wheels.push(crWheel(0.52, 0.4, x, 0.52, z));
  const g = crGroupMerged([[cabCol, body], [P7F_MAT.dark, dark.concat(wheels)], [P7F_MAT.glass, glass], [CR_VMAT.steel, steel]]);
  const rear = semi ? -8.0 : -4.25, front = cabZ + 2.06;
  g.userData.tails = [box(0.25, 0.15, 0.05, 0.9, 1.1, rear, MAT.tail, g), box(0.25, 0.15, 0.05, -0.9, 1.1, rear, MAT.tail, g)];
  g.userData.heads = [box(0.3, 0.18, 0.05, 0.85, 1.25, front, MAT.head, g), box(0.3, 0.18, 0.05, -0.85, 1.25, front, MAT.head, g)];
  scene.add(g); return g;
}
function crDeerMesh() {
  const legs = [];
  for (const [x, z] of [[-0.14, 0.42], [0.14, 0.42], [-0.14, -0.45], [0.14, -0.45]]) legs.push(p7fBox(0.08, 0.78, 0.08, x, 0.39, z));
  const g = crGroupMerged([
    [CR_VMAT.deer, legs.concat([p7fBox(0.42, 0.48, 1.25, 0, 1.0, 0), p7fBar(new THREE.Vector3(0, 1.05, 0.5), new THREE.Vector3(0, 1.55, 0.8), 0.18, 0.2),
      p7fBox(0.2, 0.22, 0.42, 0, 1.6, 0.95), p7fBox(0.05, 0.16, 0.08, 0.12, 1.78, 0.78), p7fBox(0.05, 0.16, 0.08, -0.12, 1.78, 0.78)])],
    [CR_VMAT.deerW, [p7fBox(0.14, 0.22, 0.06, 0, 1.12, -0.64)]],
  ]);
  for (const x of [-0.08, 0.08]) { const e = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.03), CR_VMAT.eye); e.position.set(x, 1.66, 1.16); g.add(e); }   // eye shine
  scene.add(g); return g;
}
function crCowMesh() {
  const g = crGroupMerged([[M(0xf2f0ea), [crCowGeo('cowW', 1)]], [M(0x1b1b1b), [crCowGeo('cowB', 1)]]]);
  scene.add(g); return g;
}
const CR_KIND = {                       // len: metres; hw: half width; vp / vg: cruising speed paved / gravel (m/s)
  car: { len: 4.4, hw: 0.9, vp: 21.5, vg: 15.5, name: 'car' }, pickup: { len: 5.2, hw: 0.95, vp: 21.5, vg: 15.5, name: 'pickup truck' },
  semi: { len: 16, hw: 1.25, vp: 20.5, vg: 14, name: 'semi truck' }, grain: { len: 9, hw: 1.22, vp: 20, vg: 14, name: 'grain truck' },
  tractor: { len: 3.8, hw: 1.25, vp: 7, vg: 7, name: 'tractor' },
};
const CRK = { ps: 0, pd: 0, veh: [], ani: [], spawnT: 0, behindT: 0, flags: {}, spT: 0, wrongT: 0, lineT: 0, hits: 0, msgs: {}, tgT: 0,
  home: 'out', lkL: false, lkR: false, relT: -1, farm: '', missed: false, fwd: 1 };   // build feel: home yard -> road -> farm yard
// build feel: DUST behind vehicles on the gravel (a small pool of soft sprites; you also see your own in the mirrors)
const CR_DUST = { list: [], i: 0, mat: null };
{
  const tex = canvasTex(64, 64, (g, w) => { const gr = g.createRadialGradient(w / 2, w / 2, 2, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(214,200,170,0.9)'); gr.addColorStop(1, 'rgba(214,200,170,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); });
  for (let k = 0; k < 40; k++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 }));
    sp.visible = false; sp.userData = { t: 9, life: 2.6, a0: 0 }; CRG.add(sp); CR_DUST.list.push(sp);
  }
}
function crDust(x, z, s, d, v) {          // one puff behind something moving v m/s on gravel
  const sp = CR_DUST.list[CR_DUST.i++ % CR_DUST.list.length];
  sp.position.set(x + (Math.random() - 0.5) * 0.8, crSurf(s, d) + 0.6, z + (Math.random() - 0.5) * 0.8);
  sp.userData.t = 0; sp.userData.a0 = Math.min(0.6, 0.2 + v / 35); sp.visible = true; sp.scale.setScalar(1.2);
}
function crDustStep(dt) {
  for (const sp of CR_DUST.list) {
    const u = sp.userData; if (!sp.visible) continue;
    u.t += dt; if (u.t > u.life) { sp.visible = false; continue; }
    const k = u.t / u.life; sp.scale.setScalar(1.5 + 6 * k); sp.position.y += 0.35 * dt; sp.material.opacity = u.a0 * (1 - k) * (1 - k);
  }
}
function crAddVeh(kind, s, dir, v) {
  const K = CR_KIND[kind];
  const mesh = kind === 'tractor' ? crTractorMesh() : kind === 'semi' || kind === 'grain' ? crTruckMesh(kind) : carMesh(pick(carCols), kind === 'pickup' ? 'pickup' : pick(['sedan', 'sedan', 'hatchback']));
  const c = { kind, K, mesh, s, dir, v: v === undefined ? (crGravel(s) ? K.vg : K.vp) : v, off: 0, state: 'drive', x: 0, z: 0, h: 0, hit: false, id: Math.random() };
  c.off = dir * (kind === 'tractor' ? 2.3 : crLane(s));
  CRK.veh.push(c); crPoseVeh(c); return c;
}
function crPoseVeh(c) {
  const [x, z, h] = crPoint(c.s, c.off);
  c.x = x; c.z = z; c.h = c.dir > 0 ? h : h + Math.PI;
  if (c.yaw) c.h += c.yaw;
  const o = c.mesh; o.rotation.order = 'YXZ';
  o.position.set(x, crSurf(c.s, c.off), z); o.rotation.y = c.h;
  o.rotation.x = -Math.atan((crSurf(c.s + c.dir * 1.5, c.off) - crSurf(c.s - c.dir * 1.5, c.off)) / 3);
}
function crAddAnimal(kind, s, d, state, opts = {}) {
  const a = Object.assign({ kind, mesh: kind === 'cow' ? crCowMesh() : crDeerMesh(), s, d, state, t: 0, hop: 0, face: Math.random() < 0.5 ? 1 : -1, hit: false, waitT: 0, id: Math.random() }, opts);
  CRK.ani.push(a); crPoseAnimal(a); return a;
}
function crPoseAnimal(a) {
  const [x, z, h] = crPoint(a.s, a.d);
  a.x = x; a.z = z;
  a.h = a.hit ? h + 0.4 : a.state === 'walk' ? h + (a.face > 0 ? 0 : Math.PI) : h - a.face * Math.PI / 2;   // face > 0: facing / moving to the right
  a.mesh.position.set(x, crSurf(a.s, a.d) + a.hop - (a.hit ? 0.55 : 0), z);
  a.mesh.rotation.set(0, a.h, a.hit ? Math.PI / 2 : 0, 'YXZ');
}
function crClear() {
  CRK.veh.forEach(c => scene.remove(c.mesh)); CRK.ani.forEach(a => scene.remove(a.mesh));
  CRK.veh = []; CRK.ani = [];
}
const crOnRoadNow = (a) => !a.hit && Math.abs(a.d) < 4.6;
function crPlan() {                     // where the animals will be this drive (fair: far enough past a hill to stop at the limit)
  const nightX = night;
  const canSee = (s, need) => crSight(s - need) >= need;
  const pickS = (a, b, need) => { const ok = []; for (let s = a; s <= b; s += 10) if (canSee(s, need)) ok.push(s); return ok.length ? pick(ok) : null; };
  const standRanges = [[150, 270, 160], [1000, 1110, 130]];
  const jumpRanges = [[480, 840, 85, 100], [1140, 1450, 70, 85]];     // [from, to, trigger distance, needed sight]
  const st = nightX ? standRanges : [pick(standRanges)];
  for (const [a, b, need] of st) { const s = pickS(a, b, need); if (s !== null) crAddAnimal('deer', s, rnd(0.6, 2.6), 'stand'); }
  const jr = nightX ? jumpRanges : [pick(jumpRanges)];
  for (const [a, b, D, need] of jr) {
    const ok = []; for (let s = a; s <= b; s += 10) if (crSight(s - D) >= need) ok.push(s);
    if (!ok.length) continue;
    const s = pick(ok), side = Math.random() < 0.6 ? 1 : -1;
    crAddAnimal('deer', s, side * 9.5, 'hide', { trig: s - D, face: -side, side, stopD: rnd(1.2, 2.4) });
  }
  if (nightX || Math.random() < 0.7) crAddAnimal('cow', rnd(1800, 1880), rnd(0.8, 2.2), 'stand', { cow: true });
}
function crReset() {
  crClear();
  CRK.flags = {}; CRK.spT = 0; CRK.wrongT = 0; CRK.lineT = 0; CRK.hits = 0; CRK.msgs = {}; CRK.tgT = 0; CRK.behindDone = false;
  if (SCENARIO !== 'country') return;
  const Hm = CR.HOME, [x, z, h] = crPoint(Hm.s, Hm.side * Hm.park);      // build feel: parked in the home yard, nose to the road
  Object.assign(P, { x, z, h: h + Hm.side * Math.PI / 2, lot: false, lotFwd: false, backedOut: true });
  CRK.ps = Hm.s; CRK.pd = Hm.side * Hm.park;
  Object.assign(CRK, { home: 'yard', lkL: false, lkR: false, relT: -1, farm: '', missed: false, fwd: 1, dustT: 0 });
  CR_DUST.list.forEach(sp => { sp.visible = false; });
  crAddVeh('tractor', 430, 1, 0);
  CRK.spawnT = rnd(4, 8); CRK.behindT = rnd(50, 80);
  crPlan();
}
// Build 20: a vehicle stuck behind you on the country road for 3 s goes round you, but only where the
// centre line is dashed (no hill or curve), it can see far enough ahead, and nothing is coming
function crSightDir(s, dir, max = 300) {
  const y0 = crH(s) + 1.1; let maxA = -1e9;
  for (let t = 4; t <= max; t += 4) {
    const yt = crH(s + dir * t);
    if ((yt + 0.7 - y0) / t < maxA) return t - 4;
    maxA = Math.max(maxA, (yt - y0) / t);
  }
  return max;
}
function crPass(c, dt, gapP, pdMin, pdMax, slowP, ps) {
  const K = c.K, lane = crLane(c.s), edge = crEdge(c.s);
  const eMin = c.dir > 0 ? pdMin : -pdMax;                       // your car's left-most edge, as this driver sees the road (+ = its right)
  const eT = Math.min(-lane, eMin - K.hw - 0.8);                  // where its centre goes: the other lane, clear of you
  const fits = eT >= -(edge - K.hw - 0.15);
  const rel = (ps - c.s) * c.dir;                                 // how far ahead of it you are
  const blocked = gapP < 1e9 && gapP < 40;
  if (blocked && slowP) { if (c.v < 2.5) c.pblkT = (c.pblkT || 0) + dt; } else if (!c.pass) c.pblkT = 0;
  const len = Math.max(0, rel) + K.len / 2 + CAR_HALF_P + 15;
  const clear = () => {
    const s1 = c.s + c.dir * len;
    if (Math.min(c.s, s1) < CR.SMIN + 20 || Math.max(c.s, s1) > CR.SMAX - 20) return false;
    for (let t = 0; t <= len; t += 4) if (crZone(c.s + c.dir * t)) return false;                 // solid line (hill or curve)
    if (crSightDir(c.s, c.dir) < len + 150) return false;                                       // can't see far enough
    for (const o of CRK.veh) {
      if (o === c) continue;
      const a = (o.s - c.s) * c.dir;
      if (o.dir !== c.dir && a > -10 && a < len + 250) return false;                            // something coming
      if (o.dir === c.dir && o.pass && Math.abs(a) < len + 40) return false;                    // someone else is going round
      if (o.dir === c.dir && a > rel && a < rel + 30) return false;                             // a line of traffic ahead of you
    }
    for (const a of CRK.ani) if (crOnRoadNow(a) && (a.s - c.s) * c.dir > -5 && (a.s - c.s) * c.dir < len + 40) return false;
    return true;
  };
  if (!c.pass && blocked && slowP && fits && c.pblkT > 3 && clear()) { c.pass = 2; c.passT = now; }
  if (c.pass) {
    const beside = (c.s + c.dir * K.len / 2 - (ps - c.dir * CAR_HALF_P)) * c.dir > -0.6;         // its front is up beside you
    if (rel < -(K.len / 2 + CAR_HALF_P + 4)) c.pass = 0;                                        // past you: back into its lane
    else if (!beside && (Math.abs(P.v) > 1.5 || !fits || !clear())) c.pass = 0;                 // you moved off, or something is coming
  }
  const besideNow = rel > -(K.len / 2 + CAR_HALF_P + 4) && rel < K.len / 2 + CAR_HALF_P + 1;
  let tgt = c.pass ? (now - c.passT < 1 ? (c.sw || 0) : Math.max(0, lane - eT)) : 0;
  if (!c.pass && besideNow && (c.sw || 0) > 0) tgt = c.sw;                                     // never slide back into you
  c.swT = tgt;
}
function crSide(c, dt) {
  const sw = c.sw || 0, tgt = c.swT || 0;
  if (!sw && !tgt && !c.yaw) return;
  const rate = Math.min(1.5, Math.max(0.15, c.v * (0.3 + 0.5 * Math.max(0, Math.min(1, (6 - c.v) / 4)))));
  const d = Math.max(-rate * dt, Math.min(rate * dt, tgt - sw));
  c.sw = sw + d;
  const yt = Math.max(-0.5, Math.min(0.5, Math.atan2(d, Math.max(c.v * dt, 1e-3))));
  c.yaw = (c.yaw || 0) + (yt - (c.yaw || 0)) * Math.min(1, dt * 6);
  if (Math.abs(c.yaw) < 1e-3 && Math.abs(c.sw) < 1e-3) { c.yaw = 0; c.sw = 0; }
  c.off = c.dir * (crLane(c.s) - c.sw);
}
// one simulation step of the country road (vehicles, animals, hints); called from the frame loop
function crStep(dt) {
  const q = crProj(P.x, P.z); CRK.ps = q.s; CRK.pd = q.d;
  const ps = q.s, fwd = Math.cos(P.h - q.h) >= 0 ? 1 : -1;      // which way you are driving along the road
  if (Math.abs(Math.cos(P.h - q.h)) > 0.5) CRK.fwd = fwd;          // build feel: (kept while you are side-on, pulling out or in)
  // build feel: leaving the home yard: once you start rolling down the driveway, a car comes along the road from your left
  if (CRK.home === 'yard' && CRK.relT < 0 && Math.abs(P.v) > 0.5) { CRK.relT = 0; if (Math.random() < 0.85) crAddVeh(pick(['car', 'pickup']), CR.SMIN + 15, 1, 22); }
  crDustStep(dt);
  if ((CRK.dustT = (CRK.dustT || 0) - dt) <= 0) {
    CRK.dustT = 0.14;
    if (crGravel(ps) && Math.abs(P.v) > 5 && Math.abs(q.d) < 5) crDust(P.x - Math.sin(P.h) * 2.6 * Math.sign(P.v), P.z - Math.cos(P.h) * 2.6 * Math.sign(P.v), ps - fwd * 2.6, q.d, Math.abs(P.v));
    for (const c of CRK.veh) if (crGravel(c.s) && c.v > 5) { const [x, z] = crPoint(c.s - c.dir * (c.K.len / 2 + 0.6), c.off); crDust(x, z, c.s, c.off, c.v); }
  }
  // spawn oncoming traffic now and then (out of sight: far ahead, beyond the fog)
  if ((CRK.spawnT -= dt) <= 0) {
    CRK.spawnT = rnd(18, 38);
    const s0 = ps + 270;
    if (s0 < CR.SMAX - 10 && CRK.veh.filter(c => c.dir < 0).length < 3 && !CRK.veh.some(c => c.dir < 0 && Math.abs(c.s - s0) < 50))
      crAddVeh(pick(['car', 'car', 'pickup', 'pickup', 'semi', 'grain']), s0, -1);
  }
  // a car comes up behind you once
  if (!CRK.behindDone && CRK.home === 'out' && (CRK.behindT -= dt) <= 0 && ps > 60 && ps < CR.L - 400) { CRK.behindDone = true; crAddVeh(pick(['car', 'pickup']), ps - 170, 1); }
  // Build 20: the student's car across the road (all four corners), for the other vehicles
  const pf = [Math.sin(P.h), Math.cos(P.h)], pr = [-pf[1], pf[0]];
  let pdMin = 99, pdMax = -99;
  for (const [lx, lz] of [[CAR_HW, CAR_HALF_P], [-CAR_HW, CAR_HALF_P], [CAR_HW, -CAR_HALF_P], [-CAR_HW, -CAR_HALF_P]]) {
    const d = crProj(P.x + pf[0] * lz + pr[0] * lx, P.z + pf[1] * lz + pr[1] * lx).d;
    pdMin = Math.min(pdMin, d); pdMax = Math.max(pdMax, d);
  }
  const slowP = Math.abs(P.v) < 1;
  // vehicles
  for (const c of CRK.veh) {
    const K = c.K;
    c.blk = null;
    let vt = crGravel(c.s) ? K.vg : K.vp;
    if (c.kind === 'tractor') {
      if (c.state === 'drive' && c.s >= CR.APPROACH[0][0] - 2) c.state = 'pull';
      if (c.state === 'pull') { vt = 2.5; c.off = Math.min(7.2, c.off + c.v * dt * 0.35); c.yaw = -0.33; if (c.off >= 7.2) { c.state = 'parked'; c.yaw = -0.15; } }
      if (c.state === 'parked') vt = 0;
      c.mesh.userData.beacon.material = CR_BEACON[Math.floor(now * 1.6) % 2];
    } else c.off = c.dir * (crLane(c.s) - (c.sw || 0));      // Build 20: sw = how far left of its lane it has moved to go round you
    // anything ahead in my lane?
    let gap = 1e9, gv = 0;
    let gapP = 1e9;
    const lane = c.off, look = (o_s, o_d, o_len, o_v, who) => {
      if (Math.abs(o_d - lane) > 2.3 || who === c.squeeze) return;
      const ahead = (o_s - c.s) * c.dir - (K.len + o_len) / 2;
      if (ahead > -1.5 && ahead < gap) { gap = ahead; gv = o_v; c.blk = who; }
    };
    for (const o of CRK.veh) if (o !== c && o.state !== 'parked') look(o.s, o.off, o.K.len, o.dir === c.dir ? o.v : 0, o);
    for (const a of CRK.ani) if (crOnRoadNow(a)) look(a.s, a.d, a.kind === 'cow' ? 2 : 1.4, 0, a);
    // Build 20: you, by where your whole car is across the road (not just its middle)
    if (c.off - K.hw - 0.45 < pdMax && c.off + K.hw + 0.45 > pdMin) {
      const ahead = (ps - c.s) * c.dir - (K.len + 2 * CAR_HALF_P) / 2;
      if (ahead > -1.5 && ahead < gap) { gap = ahead; gv = fwd === c.dir ? Math.max(0, P.v) : 0; c.blk = P; }
      if (ahead > -1.5) gapP = ahead;
    }
    if (c.kind !== 'tractor') crPass(c, dt, gapP, pdMin, pdMax, slowP, ps);
    if (gap < 1e9 && c.state !== 'parked') vt = Math.min(vt, gv + Math.sqrt(2 * 3.5 * Math.max(0, gap - (c.blk === P ? (c.pass ? 0.8 : gv < 0.5 ? 4 : 5) : 5) - 1.2 * gv)));
    if (c.pass) vt = Math.min(vt, now - c.passT < 1 ? 0 : 12);
    c.v = c.v < vt ? Math.min(vt, c.v + 1.6 * dt) : Math.max(vt, c.v - 9 * dt);
    if (gap < 1) c.v = Math.min(c.v, gv);
    c.s += c.dir * c.v * dt;
    if (c.kind !== 'tractor') crSide(c, dt);
    crPoseVeh(c);
    const lit = night ? MAT.tailOn : MAT.tail; c.mesh.userData.tails.forEach(o => { o.material = lit; });
    const ud = c.mesh.userData;      // Build 20: signal out (left) and back in (right) when going round you
    if (ud.sigL && (c.pass || c.sw || c.sigOn)) {
      const sg = c.pass ? ((c.sw || 0) < (c.swT || 0) - 0.2 || now - c.passT < 1 ? 'L' : '') : (c.sw || 0) > 0.4 ? 'R' : '', bl = Math.floor(now * 2.5) % 2 === 0;
      ud.sigL.forEach(o => { o.material = bl && sg === 'L' ? MAT.amberOn : MAT.amberOff; });
      ud.sigR.forEach(o => { o.material = bl && sg === 'R' ? MAT.amberOn : MAT.amberOff; });
      c.sigOn = !!sg;
    }
  }
  for (const c of CRK.veh) {     // Build 20: two vehicles stopped nose to nose for 6 s, each waiting for the other: let them by
    if (c.squeeze && (!CRK.veh.includes(c.squeeze) || Math.abs(c.squeeze.s - c.s) > 30)) c.squeeze = null;
    const o = c.blk;
    if (o && o.K && c.v < 0.05 && o.blk === c && o.v < 0.05) { c.dlT = (c.dlT || 0) + dt; if (c.dlT > 6) { c.squeeze = o; o.squeeze = c; c.dlT = 0; } }
    else c.dlT = 0;
  }
  CRK.veh = CRK.veh.filter(c => {
    const gone = (c.dir < 0 && (c.s < ps - 140 || c.s < CR.SMIN + 15)) || (c.dir > 0 && c.kind !== 'tractor' && (c.s < ps - 260 || c.s > CR.SMAX - 15));
    if (gone) scene.remove(c.mesh);
    return !gone;
  });
  // animals
  const near = (a) => (a.s - ps) * fwd;                     // metres ahead of you (along the road)
  for (const a of CRK.ani) {
    a.t += dt; a.hop = 0;
    if (a.hit) { crPoseAnimal(a); continue; }
    const ahead = near(a), slow = Math.abs(P.v) < 0.6;
    if (a.state === 'stand') {
      // it leaves when you stop and wait near it, or creep up slowly
      if ((slow && ahead > -5 && ahead < 70) || (ahead > 0 && ahead < 22 && Math.abs(P.v) < 4)) a.waitT += dt; else a.waitT = Math.max(0, a.waitT - dt * 0.5);
      if (a.waitT > (a.kind === 'cow' ? 3 : 2.2)) { a.state = 'leave'; a.face = a.kind === 'cow' ? -1 : (a.d > 0 ? 1 : -1); a.t = 0; }
    } else if (a.state === 'hide') {
      if (ps >= a.trig && ps < a.s) { a.state = 'jump'; a.t = 0; }
    } else if (a.state === 'jump') {                       // bounds out of the ditch into your lane and freezes there
      const target = a.stopD;                             // the middle of your lane
      const v = 6.5 * dt; a.d += Math.sign(target - a.d) * Math.min(v, Math.abs(target - a.d));
      a.hop = Math.abs(Math.sin(a.t * 5.5)) * 0.7;
      if (Math.abs(a.d - target) < 0.05) { a.state = 'freeze'; a.t = 0; }
    } else if (a.state === 'freeze') {
      if (a.t > 2.4) { a.state = 'leave'; a.t = 0; a.face = -a.side; }
    } else if (a.state === 'leave') {                     // walks (cow) or bounds (deer) off the road and into the field
      const sp = a.kind === 'cow' ? 1.1 : 5.5;
      a.d += a.face * sp * dt;
      if (a.kind !== 'cow') a.hop = Math.abs(Math.sin(a.t * 5.5)) * 0.6;
      if (Math.abs(a.d) > (a.kind === 'cow' ? 20 : 26)) { a.state = 'gone'; }
    }
    crPoseAnimal(a);
  }
  // hints that teach (messages only, never a mistake)
  const tr = CRK.veh.find(c => c.kind === 'tractor' && c.state === 'drive');
  if (tr) {
    const gap = (tr.s - ps) * fwd - 4;
    if (!CRK.msgs.smv && gap > 0 && gap < 150 && crSight(ps) > gap) { CRK.msgs.smv = 1; msg('Slow-moving vehicle ahead (orange triangle). Slow down and follow it.', 4); }
    if (gap > 0 && gap < 40 && P.v > 3 && Math.abs(q.d - tr.off) < 2.5 && gap / Math.max(1, P.v) < 2) {
      CRK.tgT += dt; if (CRK.tgT > 1.5 && now - (CRK.msgs.tg || -99) > 8) { CRK.msgs.tg = now; msg('Too close! Stay at least 3 seconds behind the tractor.', 3); }
    } else CRK.tgT = 0;
  }
  if (!CRK.msgs.gravel && ps > CR.GRAVEL) { CRK.msgs.gravel = 1; msg('PAVEMENT ENDS. Gravel road: keep right, 60 km/h, steer smoothly and leave more room to stop.', 5); }
}
// the rules on the country road; returns true if it found a mistake (it calls fail)
function crRules(dt) {
  if (P.failed || P.done) return true;
  const ps = CRK.ps, F = CRK.flags;
  const f = [Math.sin(P.h), Math.cos(P.h)], r = [-f[1], f[0]];
  let dMin = 99, dMax = -99, offRoad = false, inYard = 0, frontOnRoad = false;
  const edge = crEdge(ps) + 0.25, grav = crGravel(ps);
  for (const [lx, lz] of [[CAR_HW, CAR_HALF_P], [-CAR_HW, CAR_HALF_P], [CAR_HW, -CAR_HALF_P], [-CAR_HW, -CAR_HALF_P]]) {
    const cq = crProj(P.x + f[0] * lz - r[0] * lx, P.z + f[1] * lz - r[1] * lx), d = cq.d;
    dMin = Math.min(dMin, d); dMax = Math.max(dMax, d);
    const yard = Math.abs(d) > crEdge(cq.s) - 0.2 && crInYard(cq.s, d, 0.4);     // build feel: driveways and yards are allowed
    if (yard) inYard++;
    if (Math.abs(d) > crEdge(cq.s) + 0.25 && !yard) offRoad = true;
    if (lz > 0 && Math.abs(d) < crEdge(cq.s)) frontOnRoad = true;
  }
  P.overSpeedT = -1;                                   // the town speed check stays quiet here: this one has the country messages
  if (crYardRules(ps, inYard, frontOnRoad)) return true;     // build feel: pulling out of the home yard, into the farm yard
  if (P.done) return true;
  const fw = CRK.fwd;                                  // build feel: which way you are going (back toward the farm after turning round = -1)
  // wheels on the shoulder / in the ditch
  if (offRoad) {
    if (!F.off) { F.off = true; return fail(dMax > edge ? 'ON THE SHOULDER' : 'OFF THE LEFT SIDE OF THE ROAD', dMax > edge
      ? 'Your wheels went onto the soft shoulder. Keep all four wheels on the road: look far ahead down your lane and steer early and gently on curves. If you do drop a wheel, ease off the gas and steer back gently.'
      : 'You drove off the far side of the road. Stay in the right lane, and look far ahead through curves.'), true; }
  } else if ((dMax < edge - 0.15 && dMin > -edge + 0.15) || inYard) F.off = false;
  // crossing the centre where you can't see (solid line on a hill or a curve; gravel: keep right)
  const zone = crZone(ps) || crZone(ps + CAR_HALF_P);
  if ((fw > 0 ? -dMin : dMax) > 0.25 && zone && !inYard) {
    CRK.lineT += dt;
    if (CRK.lineT > 0.3 && !F.line) {
      F.line = true;
      if (grav) return fail('KEEP RIGHT ON ' + (zone[2] === 'hill' ? 'HILLS' : 'CURVES'), 'A gravel road has no centre line, but on a ' + zone[2] + ' you cannot see what is coming. Keep to the right half of the road until you can see far ahead.'), true;
      return fail('CROSSED THE SOLID LINE', zone[2] === 'hill'
        ? 'You crossed the centre line going over a hill. You cannot see what is coming over the top, so the solid yellow line means NO PASSING. Stay right until the line is dashed and you can see far ahead.'
        : 'You crossed the solid centre line on a curve. You cannot see far enough around a curve to pass safely. Stay right until the line is dashed.'), true;
    }
  } else if ((fw > 0 ? dMin : -dMax) > 0) { CRK.lineT = 0; F.line = false; }
  // on the left side too long (passing is fine where it is allowed; get back right after)
  if (CRK.pd * fw < 0 && Math.abs(P.v) > 1 && !inYard) {
    CRK.wrongT += dt;
    if (CRK.wrongT > 12 && !F.wrong) { F.wrong = true; return fail('WRONG SIDE OF THE ROAD', 'Pass only where the line is dashed (or the gravel road is straight) and you can see far ahead, then get back into the right lane as soon as you are safely past.'), true; }
  } else if (CRK.pd * fw > 0.5) { CRK.wrongT = 0; F.wrong = false; }
  // speed
  const lim = crLimit(), kmh = Math.abs(P.v) * 3.6;
  if (kmh > lim + 3) {
    CRK.spT += dt; P.spLimit = lim;   // build diff
    if (CRK.spT > 1.5 && !F.speed) { F.speed = true; return fail('SPEEDING', lim === CR.LIM_G
      ? 'The limit on this gravel road is 60 km/h. Gravel is loose: the car takes longer to stop and can slide, so slow down when the pavement ends.'
      : 'The limit on this highway is 80 km/h. On a country road, hills, curves, farm machines and animals can be just ahead.'), true; }
  } else { CRK.spT = 0; if (kmh <= lim) F.speed = false; }
  // crashes: other vehicles (a car running into the back of you is not your mistake)
  const myC = [-1.3, 0, 1.3].map(k => [P.x + f[0] * k, P.z + f[1] * k]);
  for (const c of CRK.veh) {
    if (c.dir > 0 && c.s < ps - 2 && c.kind !== 'tractor') continue;
    const cf = [Math.sin(c.h), Math.cos(c.h)], n = Math.max(1, Math.round(c.K.len / 1.6));
    let touch = false;
    for (let k = 0; k <= n && !touch; k++) {
      const u = -c.K.len / 2 + c.K.hw + (c.K.len - 2 * c.K.hw) * k / n, cx = c.x + cf[0] * u, cz = c.z + cf[1] * u;
      for (const [ax, az] of myC) if (Math.hypot(ax - cx, az - cz) < 0.95 + c.K.hw) touch = true;
    }
    if (touch && !c.hit) { c.hit = true; return fail('CRASH', c.kind === 'tractor'
      ? 'You hit the tractor. A slow-moving vehicle (orange triangle) goes about 25 km/h: slow down early, follow at a safe distance, and pass only where it is legal and you can see far ahead.'
      : 'You hit a ' + c.K.name + '. Stay in your lane, and only pass where the line is dashed and you can see far enough ahead.'), true; }
    if (!touch) c.hit = false;
  }
  // animals: each one counts once
  for (const a of CRK.ani) {
    if (a.hit || Math.abs(P.v) < 0.3) continue;
    const af = [Math.sin(a.h), Math.cos(a.h)], ra = a.kind === 'cow' ? 0.55 : 0.4, L2 = a.kind === 'cow' ? 0.75 : 0.45;
    let touch = false;
    for (const k of [-L2, 0, L2]) for (const [ax, az] of myC) if (Math.hypot(ax - (a.x + af[0] * k), az - (a.z + af[1] * k)) < 0.95 + ra) touch = true;
    if (touch) {
      a.hit = true; CRK.hits++; a.d = (a.d >= CRK.pd ? 1 : -1) * 6.5 + (a.d - CRK.pd) * 0.2; a.state = 'gone'; crPoseAnimal(a);
      return fail(a.kind === 'cow' ? 'HIT A COW' : 'HIT A DEER', a.kind === 'cow'
        ? 'Farm animals sometimes get out onto country roads. When you see one, slow right down or stop, and wait for it to move off the road.'
        : 'Deer often stand on country roads or jump out of the ditch, most of all at dusk and at night. Scan the ditches, drive at a speed you can stop in, and brake hard in a straight line. Do not swerve into the ditch or into oncoming traffic.'), true;
    }
  }
  return false;
}
// build feel (Rory): pull out of the HOME yard (seatbelt, look both ways, signal, wait for a safe gap: road traffic
// goes first) and finish by pulling into the FARM yard (signal, slow, turn in, stop in the yard). Missed the farm
// driveway: -1, and the GPS sends you to the field approach past it to turn around.
function crYardRules(ps, inYard, frontOnRoad) {
  const Hm = CR.HOME, Fm = CR.FARM, F = CRK.flags, still = Math.abs(P.v) < 1;
  const q = crProj(P.x, P.z);
  if (CRK.home === 'yard') {
    const nearRoad = crYardDist(Hm, q.s, q.d) <= 0.5 && Math.abs(q.d) < Hm.d0 + 4;     // at the end of the driveway (or on it)
    if (nearRoad && still) { if (P.yaw > 0.7) CRK.lkL = true; if (P.yaw < -0.7) CRK.lkR = true; }
    if (frontOnRoad) {
      CRK.home = 'out';
      const want = Hm.side;                                  // the GPS says turn right (toward the farm)
      if (!(CRK.lkL && CRK.lkR)) mistake("DIDN'T LOOK BOTH WAYS", 'Stopped at the end of the driveway, look left and look right (LOOK, or the arrow keys) before you pull out. Traffic on the road can be coming fast from either side.');
      if (!P.signal) mistake('NO SIGNAL', 'Signal the way you will turn before you pull out of a driveway, so drivers on the road know what you are doing.');
      else if (P.signal !== want) mistake('WRONG SIGNAL', 'Your signal showed the wrong way. You are turning right toward the farm: signal right.');
      for (const c of CRK.veh) {
        if (c.state === 'parked') continue;
        const toMe = (Hm.s - c.s) * c.dir;                 // metres before it reaches the driveway
        const near = c.dir === Hm.side ? 70 : 40, tMin = c.dir === Hm.side ? 4.5 : 2.5;
        if (toMe > -4 && toMe < near && (toMe < 14 || toMe / Math.max(0.1, c.v) < tMin)) { mistake('PULLED OUT IN FRONT OF A VEHICLE', 'Coming out of a private driveway you must yield to everything on the road. Wait until there is a big enough gap that nobody has to slow down for you.'); break; }
      }
    }
    return false;
  }
  if (CRK.home === 'out' && !CRK.msgs.out && Math.abs(Math.cos(P.h - q.h)) > 0.97 && Math.abs(q.d) < 4) {
    CRK.msgs.out = 1; if (P.signal) { P.signal = 0; msg('Signal off. Follow the road to the farm.', 2.5); }
  }
  // the farm
  const inFarm = Math.abs(q.d) > crEdge(q.s) && crYardDist(Fm, q.s, q.d) <= 0.5;
  if (!CRK.farm && inFarm && inYard) {
    CRK.farm = 'in';
    const want = Fm.side * CRK.fwd;                       // right on the way out; left if you turned round and came back
    if (!P.signal) mistake('NO SIGNAL', 'Signal before you turn into a driveway, and slow down early, so the drivers behind you know you are turning.');
    else if (P.signal !== want) mistake('WRONG SIGNAL', 'Your signal showed the wrong way. Signal the way you are turning into the driveway.');
  }
  if (CRK.farm === 'in' && !inFarm && Math.abs(q.d) < crEdge(q.s)) CRK.farm = '';   // backed out onto the road again
  if (!CRK.farm && !CRK.missed && CRK.fwd > 0 && q.s > Fm.s + Fm.dw / 2 + 12 && Math.abs(q.d) < 6) {
    CRK.missed = true;
    mistake('MISSED THE DRIVEWAY', 'Watch the GPS: it tells you 300 m ahead. Slow down, signal, and turn in. If you miss a turn, never stop or back up on the road: go on to a safe place, turn around and come back.');
    msg('Missed the farm driveway. Turn around safely at the field approach ahead on the right.', 5);
  }
  // finished: stopped with the whole car in the farm yard
  if (CRK.farm === 'in' && inYard === 4 && Math.abs(P.v) < 0.3 && crRectD(q.s, q.d * Fm.side, Fm.s0, Fm.s1, Fm.d0, Fm.d1) === 0) { crFinish(); return true; }
  return false;
}
function crFinish() {
  if (CH && CH.finishHook()) return;      // build challenge: the country road segment of a challenge ended
  P.done = true;
  const t = Math.round(P.t);
  $('doneText').textContent = 'Country road complete: out of the yard, 2 km of paved highway and gravel, over the hills, past the tractor and the animals, and into the farmyard. Time ' + Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0') + '.';
  $('done').hidden = false;
  beep(660, 0, 0.15, 0.1, 'sine'); beep(880, 0.16, 0.25, 0.1, 'sine');
}
function crHud() {
  const ps = Math.max(0, CRK.ps), Fm = CR.FARM;
  $('limit').textContent = crShowLimit(ps);
  $('limitBox').classList.remove('school', 'advis');
  // build feel: the GPS from the home yard to the farm yard
  let arrow = '↑', text, dist = Fm.s - ps;
  if (CRK.home === 'yard') { arrow = Fm.side > 0 ? '↱' : '↰'; text = 'Pull out of the driveway: turn ' + (Fm.side > 0 ? 'RIGHT' : 'LEFT') + ' onto the road'; dist = Math.max(0, Math.abs(CRK.pd) - crEdge(ps)); }
  else if (CRK.farm) { arrow = '■'; text = 'Stop in the farmyard'; dist = 0; }
  else if (CRK.fwd < 0 && !CRK.missed && ps < Fm.s - 30) { arrow = '↻'; text = 'Wrong way: turn around safely and head for the farm'; }
  else if (CRK.fwd < 0) { arrow = Fm.side > 0 ? '↰' : '↱'; dist = ps - Fm.s; text = dist < 60 ? 'Turn LEFT into the farm driveway' : 'In ' + Math.round(dist / 10) * 10 + ' m turn left into the farm driveway'; }
  else if (CRK.missed) { arrow = '↻'; dist = CR.TURN.s - ps; text = dist > 0 ? 'Missed the driveway: turn around safely at the field approach on the right' : 'Turn around in the field approach, then drive back to the farm'; }
  else if (dist <= 300) { arrow = Fm.side > 0 ? '↱' : '↰'; text = dist < 60 ? 'Turn RIGHT into the farm driveway' : 'In ' + Math.round(dist / 10) * 10 + ' m turn right into the farm driveway'; }
  else text = ps < CR.GRAVEL - 120 ? 'Country road: follow the highway' : ps < CR.GRAVEL ? 'Pavement ends ahead' : 'Gravel road to the farm';
  $('gpsArrow').textContent = arrow;
  $('gpsText').textContent = text;
  $('gpsDist').textContent = Math.max(0, Math.round(dist)) + ' m';
  $('gpsBar').style.width = Math.max(0, Math.min(100, (ps - CR.HOME.s) / (Fm.s - CR.HOME.s) * 100)) + '%';
  $('gpsCount').textContent = 'Country road · ' + (CRK.home === 'yard' ? 'home yard' : CRK.farm ? 'farmyard' : crGravel(ps) ? 'gravel' : 'paved');
}
const CR_GOAL = 'You start parked in the yard at home. Buckle up, drive to the end of the driveway, look both ways, signal right and wait for a safe gap: traffic on the road goes first. Then drive the country road (2 km: 80 km/h paved, 60 km/h gravel) and turn right into the farm at the end: signal, slow down, turn in and stop in the farmyard.<small>Follow the tractor until it is safe and legal to pass, never cross the solid line on a hill or a curve, and watch the ditches for deer. On the gravel, steer gently: the car slides. Miss the farm driveway? The GPS shows you where to turn around.</small>';
// the MAP / start overview (routemap.js) draws this instead of the town while you are on the country road
function crMap(g, side) {
  if (SCENARIO !== 'country') return false;
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (let s = 0; s <= CR.L + 60; s += 20) { const [x, z] = crPoint(s); x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
  const prof = side * 0.24, pad = side * 0.1, span = Math.max(x1 - x0, z1 - z0), k = (side - 2 * pad - prof) / span;
  const ox = pad + (side - 2 * pad - (x1 - x0) * k) / 2, oz = pad * 0.6 + (side - pad - prof - (z1 - z0) * k) / 2;
  const at = (s, d = 0) => { const [x, z] = crPoint(s, d); return [ox + (x - x0) * k, oz + (z - z0) * k]; };
  g.fillStyle = '#3d5a2e'; g.fillRect(0, 0, side, side);
  const line = (a, b, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); for (let s = a; s <= b; s += 10) { const [x, y] = at(s); s === a ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); };
  line(0, CR.GRAVEL, '#5b5e63', side * 0.03); line(CR.GRAVEL, CR.L + 60, '#b39c74', side * 0.03);
  for (const Y of crYards()) {           // build feel: the home yard, the farm yard and the turn-around, with their driveways (drawn bigger than life so they show)
    const [rx, ry] = at(Y.s, 0), [yx, yy] = at(Y.s, Y.side * 60), ux = (yx - rx) / Math.hypot(yx - rx, yy - ry), uy = (yy - ry) / Math.hypot(yx - rx, yy - ry);
    const L = Y === CR.TURN ? side * 0.025 : side * 0.05, q = side * (Y === CR.TURN ? 0.012 : 0.03);
    g.strokeStyle = '#cdbb92'; g.lineWidth = side * 0.012; g.lineCap = 'butt'; g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx + ux * L, ry + uy * L); g.stroke();
    if (Y !== CR.TURN) {
      const cx = rx + ux * (L + q * 0.6), cy = ry + uy * (L + q * 0.6);
      g.fillStyle = Y === CR.HOME ? '#9fe8a8' : '#f2d27a'; g.fillRect(cx - q / 2, cy - q / 2, q, q);
      g.fillStyle = '#3d5a2e'; g.beginPath(); g.moveTo(cx - q * 0.32, cy + q * 0.3); g.lineTo(cx - q * 0.32, cy - q * 0.02); g.lineTo(cx, cy - q * 0.32); g.lineTo(cx + q * 0.32, cy - q * 0.02); g.lineTo(cx + q * 0.32, cy + q * 0.3); g.closePath(); g.fill();   // a little house
    }
  }
  for (const [a, b] of CR.NOPASS) line(a, b, '#f2c230', side * 0.008);
  const lab = (t, s, col, dy = -1) => { const [x, y] = at(s); g.fillStyle = col; g.font = '800 ' + Math.round(side * 0.032) + 'px system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(t, x + side * (dy === 3 ? 0.1 : 0.03), y + (dy === -3 ? -side * 0.03 : 0)); };   // build feel: labels beside the yards
  for (const [c, , h] of CR.BUMPS) if (h > 4) lab('\u25B2 HILL', c, '#ffe27a');
  lab('HOME yard (start) 80', CR.HOME.s, '#9fe8a8', 3); lab('GRAVEL 60', CR.GRAVEL, '#e8d3a6'); lab('FARM yard (finish)', CR.FARM.s, '#f2d27a', 3); lab('turn-around', CR.TURN.s + 40, '#cfd8e3', -3);
  const tr = CRK.veh.find(c => c.kind === 'tractor'); if (tr) { const [x, y] = at(tr.s, tr.off); g.fillStyle = '#ff7a1a'; g.beginPath(); g.arc(x, y, side * 0.012, 0, 7); g.fill(); }
  { const q = crProj(P.x, P.z), [x, y] = at(q.s, q.d), a = P.h; g.save(); g.translate(x, y); g.rotate(-a + Math.PI); g.fillStyle = '#4da3ff'; g.beginPath(); g.moveTo(0, -side * 0.025); g.lineTo(side * 0.016, side * 0.018); g.lineTo(-side * 0.016, side * 0.018); g.closePath(); g.fill(); g.restore(); }
  // side view of the hills along the drive
  const py = side - prof * 0.14, sc = prof * 0.075, px = (s) => pad + (side - 2 * pad) * s / CR.L;
  g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(pad * 0.5, side - prof * 0.95, side - pad, prof * 0.9);
  g.strokeStyle = '#e8eef6'; g.lineWidth = 2; g.beginPath(); for (let s = 0; s <= CR.L; s += 10) { const y = py - crH(s) * sc; s ? g.lineTo(px(s), y) : g.moveTo(px(s), y); } g.stroke();
  g.fillStyle = '#4da3ff'; g.beginPath(); g.arc(px(Math.max(0, Math.min(CR.L, CRK.ps))), py - crH(CRK.ps) * sc, 5, 0, 7); g.fill();
  if (window.RR_GHOSTS) for (const gh of window.RR_GHOSTS.list()) {     // build 18: classmates (ghost cars) as dots with initials
    const q = crProj(gh.x, gh.z), [x, y] = at(q.s, q.d), r = Math.max(4, side * 0.011);
    g.fillStyle = gh.css; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.font = '800 ' + Math.round(Math.max(10, side * 0.026)) + 'px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'bottom'; g.fillText(gh.ini, x, y - r - 1);
  }
  g.fillStyle = '#cfd8e3'; g.font = '600 ' + Math.round(side * 0.026) + 'px system-ui,sans-serif'; g.textAlign = 'left'; g.fillText('Hills (side view): yellow on the map = no passing', pad * 0.6, side - prof * 0.82);
  return true;
}
window.RR_COUNTRY_MAP = crMap;
function startCountryRoad() { act('SCEN4'); }       // for the Course menu
window.startCountryRoad = startCountryRoad;
window.ROAD_COUNTRY = { CR, CRK, crH, crPoint, crProj, crSurf, crSight, crZone, crLimit, crShowLimit, crLane, crEdge, crGravel, crGrip, crAddAnimal, crAddVeh, crClear, crReset, startCountryRoad,
  get veh() { return CRK.veh; }, get ani() { return CRK.ani; } };   // for testing
// ---------- end of P7g ----------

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
  small:  { w: 1.55, half: 1.95, hood: 1.0, eye: 1.12, name: 'Small car', wb: 2.6, rearOH: 0.85 },     // P7: wheelbase and rear overhang (m)
  medium: { w: 1.75, half: 2.2, hood: 1.3, eye: 1.22, name: 'Medium car', wb: 2.75, rearOH: 0.95 },
  large:  { w: 1.95, half: 2.5, hood: 1.6, eye: 1.45, name: 'Large (SUV)', wb: 2.9, rearOH: 1.05 },
};
const SEATS = { low: -0.14, normal: 0, high: 0.24 };   // metres the driver's eye moves; the car body stays put, so the hood looks bigger/smaller
const carCfg = { size: 'medium', seat: 'normal', hoodPct: 75 };   // starts 75% see-through (Rory's choice)   // hoodPct: how see-through the hood is (0-90 %)
const frontWheels = [];
const pillarMat = M(0x3d4f6b, { roughness: 0.5, metalness: 0.2, transparent: true, opacity: 1 });   // build pillar: follows the car-body see-through setting
const hoodMat = M(0x3d4f6b, { roughness: 0.4, metalness: 0.3, transparent: true, opacity: 1 });
const trimMat = M(0x1b1c1f, { transparent: true, opacity: 1 });                                     // build pillar: dash, door tops, roof: see-through like the body
// build pillar: dark outline on the pillars and roof frame, a bit less see-through than the body, so the blind spots stay easy to find
const pillarEdgeMat = new THREE.LineBasicMaterial({ color: 0x07080a, transparent: true, opacity: 1 });
function pillarEdge(o) {             // build pillar: outline a pillar / roof-frame mesh (added to the cabin so buildCar clears it)
  const l = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry), pillarEdgeMat);
  l.position.copy(o.position); l.quaternion.copy(o.quaternion); l.scale.copy(o.scale); cabin.add(l); return o;
}
const cabin = new THREE.Group();
rig.add(cabin);
let hood = null, dash = null;
function buildCar() {
  cabin.children.slice().forEach(o => { cabin.remove(o); if (o.geometry) o.geometry.dispose(); });
  if (VEH && VEH.buildView) { const g = VEH.buildView(cabin, camera, { leftCam, rightCam, rearCam }); CAR_HALF_P = g.half; CAR_HW = g.hw; frontWheels.length = 0; return; }   // build 36 (moto): rider's view, no car body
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
    // build pillar (Rory: "the pillars ... are not attached to anything"): each A-pillar now stands on a cowl
    // corner block that joins the dash, the door top and the base of the windshield, and its top ends in the
    // windshield header, which runs into a roof rail back to the B-pillar. Nothing floats.
    pillarEdge(strut(new THREE.Vector3(sx * (hw - 0.06), sill - 0.04, 0.84), new THREE.Vector3(sx * (hw - 0.16), c.eye + 0.4, 0.29), 0.08, 0.07, pillarMat, cabin));
    pillarEdge(box(0.16, 0.16, 0.3, sx * (hw - 0.07), sill - 0.08, 0.74, trimMat, cabin));                      // build pillar: cowl corner (pillar foot on the dash)
    box(0.05, 0.2, 2.0, sx * (hw - 0.02), sill - 0.12, -0.35, trimMat, cabin);                                  // door tops
    pillarEdge(box(0.06, c.eye + 0.52 - sill, 0.1, sx * (hw - 0.05), (sill - 0.1 + c.eye + 0.42) / 2, -0.85, trimMat, cabin));   // B-pillars, sill to roof
    pillarEdge(box(0.1, 0.08, 1.2, sx * (hw - 0.08), c.eye + 0.39, -0.3, trimMat, cabin));                       // build pillar: roof rail, A-pillar top to B-pillar
    box(0.16, 0.12, 0.08, sx * (hw + 0.12), sill + 0.04, 0.62, trimMat, cabin);                                 // mirror housings
  }
  box(c.w - 0.1, 0.05, 1.5, 0, c.eye + 0.42, -0.45, trimMat, cabin);
  pillarEdge(box(c.w - 0.08, 0.08, 0.12, 0, c.eye + 0.4, 0.29, pillarMat, cabin));   // build pillar: header joins both A-pillar tops                                              // P5: top edge of the windshield                                                // roof (above and behind you)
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
  buildRear(c, hw, sill);                                    // P7f: rear of the car (and the car-body see-through setting)
  camera.position.set(hw * 0.42, eye, 0.05);
  rearCam.position.set(0, eye + 0.12, 0.45);
  leftCam.position.set(hw + 0.12, sill + 0.04, 0.62); rightCam.position.set(-hw - 0.12, sill + 0.04, 0.62);
  CAR_HALF_P = c.half; CAR_HW = hw;
}
let CAR_HALF_P = 2.2, CAR_HW = 0.88;
// ==========================================================
// P7f: rear of the car. What you see when you look back over your shoulder or
// back up: C-pillars, rear door frames, rear seats and headrests, the front
// passenger seat, rear window frame, parcel shelf, trunk lid, rear bumper and
// rear tyres. Pillars and headrests block part of the view, like a real car.
// The car-body see-through setting (carCfg.hoodPct) now covers the hood AND the
// back of the car. setBodySeeThrough(pct) / window.setBodySeeThrough lets the
// Difficulty menu force Solid (0) on the final level.
// ==========================================================
const REAR = {                       // fractions of the half-length: where the roof ends (top of the rear window) and where the trunk lid starts
  small:  { roof: 0.64, deck: 0.86 },
  medium: { roof: 0.66, deck: 0.88 },
  large:  { roof: 0.84, deck: 0.95 },  // SUV: long roof, near-upright rear window, cargo cover instead of a trunk
};
const rearShellMat = M(0x3d4f6b, { roughness: 0.4, metalness: 0.3, transparent: true, opacity: 1 });   // painted body (same colour as the hood)
const rearTrimMat = M(0x1b1c1f, { transparent: true, opacity: 1 });                                   // pillars, frames, roof lining
const rearSeatMat = M(0x4a4d54, { roughness: 0.95, transparent: true, opacity: 1 });                  // seats and headrests
const rearTyreMat = M(0x232323, { transparent: true, opacity: 1 });
const p7fSillMatB = M(0x26282c, { transparent: true, opacity: 1 });   // build pillar: padded window sills, see-through with the body
const BODY_MATS = [hoodMat, rearShellMat, rearTrimMat, rearSeatMat, pillarMat, trimMat, p7fSillMatB];   // build pillar: + pillars, dash, door tops, roof, sills
function applyBodySeeThrough() {
  const pct = Math.max(0, Math.min(90, carCfg.hoodPct)) / 100;
  for (const m of BODY_MATS) { m.opacity = 1 - pct; m.depthWrite = pct === 0; m.transparent = pct > 0; m.needsUpdate = true; }
  pillarEdgeMat.opacity = 1 - pct * 0.5; pillarEdgeMat.needsUpdate = true;   // build pillar: outlines stay readable
  p7fHoodEdgeMat.opacity = 1 - pct * 0.5; p7fHoodEdgeMat.depthWrite = pct === 0; p7fHoodEdgeMat.transparent = pct > 0; p7fHoodEdgeMat.needsUpdate = true;
}
function setBodySeeThrough(pct) {    // 0 = solid ... 90; used by the menu and by the Difficulty menu (final level = 0)
  carCfg.hoodPct = Math.max(0, Math.min(90, Math.round(+pct || 0)));
  const sel = document.getElementById('hoodSel');
  if (sel) { if (![...sel.options].some(o => +o.value === carCfg.hoodPct)) sel.add(new Option('Car body ' + carCfg.hoodPct + '% see-through', carCfg.hoodPct)); sel.value = carCfg.hoodPct; }
  applyBodySeeThrough();
}
window.setBodySeeThrough = setBodySeeThrough;
window.RR_P7F = { get renderer() { return renderer; }, setDetail(on) { P7F_DETAIL = !!on; }, carMesh: (col, style) => carMesh(col, style) };   // test hook: draw-call counts, old/new AI cars
// P7f: cockpit detail: crowned hood with a centre crease and rolled edges, shaped dash top with a rounded
// lip, instrument-cluster hood in front of the driver, padded window sills, wipers resting at the base of the
// windshield (hidden while the 2D wiper blades sweep). The rear-view mirror housing is the HTML mirror overlay.
let p7fWipers = null;
const p7fHoodEdgeMat = M(0x34445d, { roughness: 0.4, metalness: 0.3, transparent: true }), p7fVentMat = M(0x0c0c0d), p7fSillMat = M(0x26282c), p7fWiperMat = M(0x0e0e0f);
function p7fHoodGeo(W, Lh) {
  const r = Math.min(0.34, W * 0.22), U = [-1, -0.85, -0.65, -0.4, -0.2, -0.05, 0, 0.05, 0.2, 0.4, 0.65, 0.85, 1];
  const Vs = [0, 0.2, 0.4, 0.55, 0.7, 0.8, 0.87, 0.93, 0.97, 1], cols = U.length + 2, rows = Vs.length + 1, pos = [], idx = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const v = Vs[Math.min(j, Vs.length - 1)], u = U[Math.max(0, Math.min(U.length - 1, i - 1))], z = v * Lh;
    const hwv = W / 2 - r + Math.sqrt(Math.max(0, r * r - Math.max(0, z - (Lh - r)) ** 2));
    let y = 0.03 + 0.035 * (1 - u * u) - 0.07 * v * v + (u === 0 ? 0.014 : 0);           // crown, sloping down to the nose, centre crease
    if (i === 0 || i === cols - 1 || j === rows - 1) y -= 0.26;                         // rolled edges (fenders and nose)
    pos.push(u * hwv, y, z + (j === rows - 1 ? 0.02 : 0));
  }
  const edge = [];
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
    const a = j * cols + i, b = a + 1, c2 = a + cols, d = c2 + 1;
    (i === 0 || i === cols - 2 || j === rows - 2 ? edge : idx).push(a, c2, b, b, c2, d);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const e = new THREE.BufferGeometry(); e.setAttribute('position', g.attributes.position); e.setIndex(edge); e.computeVertexNormals();
  return [g, e];                       // top of the hood, and its rolled edges (drawn a bit less see-through so you can always find the end of the hood)
}
function buildCockpitDetail(c, hw, sill) {
  if (hood) {
    const [top, edge] = p7fHoodGeo(c.w * 0.92, c.hood);
    hood.geometry.dispose(); hood.geometry = top; hood.rotation.set(0, 0, 0);
    const e = new THREE.Mesh(edge, p7fHoodEdgeMat); e.position.copy(hood.position); cabin.add(e);
  }
  const dx = hw * 0.42;                                                                    // the driver's side (camera x)
  // dash: rounded lip toward you and a vent strip at the base of the windshield
  const lip = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, c.w - 0.14, 12), trimMat); lip.rotation.z = Math.PI / 2; lip.position.set(0, sill - 0.13, 0.43); cabin.add(lip);
  strut(new THREE.Vector3(0, sill - 0.11, 0.62), new THREE.Vector3(0, sill - 0.01, 0.86), c.w - 0.18, 0.04, trimMat, cabin);   // dash top, sloping up to the glass
  box(c.w * 0.55, 0.012, 0.05, 0, sill - 0.005, 0.8, p7fVentMat, cabin);                                                     // defroster vent
  // instrument-cluster hood (a half tube arching over the gauges)
  const brow = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.46, 14, 1, true, 0, Math.PI), trimMat);
  brow.rotation.z = Math.PI / 2; brow.position.set(dx, sill - 0.09, 0.52); brow.scale.set(1, 1, 0.75); cabin.add(brow);
  // padded window sills along the tops of the doors
  for (const sx of [-1, 1]) box(0.12, 0.04, 1.5, sx * (hw - 0.08), sill - 0.01, -0.1, p7fSillMatB, cabin);
  // wipers parked at the bottom of the windshield (arm + blade, both sides), one mesh
  const V = (x, y, z) => new THREE.Vector3(x, y, z), parts = [];
  for (const [x0, x1] of [[-0.72, -0.12], [0.02, 0.6]]) {
    parts.push(p7fBar(V(x0, sill + 0.02, 0.9), V(x1, sill + 0.05, 0.84), 0.025, 0.02));
    parts.push(p7fBar(V(x0 + 0.04, sill + 0.045, 0.875), V(x1 + 0.04, sill + 0.065, 0.83), 0.03, 0.03));
  }
  p7fWipers = new THREE.Mesh(p7fMerge(parts), p7fWiperMat); cabin.add(p7fWipers);
}
function p7fTick() { if (p7fWipers) p7fWipers.visible = !(wipeAng > 0.01); }
function buildRear(c, hw, sill) {
  buildCockpitDetail(c, hw, sill);
  const r = REAR[carCfg.size] || REAR.medium;
  const roofY = c.eye + 0.42, roofEnd = -c.half * r.roof, deck = -c.half * r.deck, back = -c.half;
  const backZ = -(0.85 + 0.62 + (c.half - 2.2) * 0.4);       // rear seat back
  // roof lining from the existing roof back to the rear window
  if (roofEnd < -1.2) box(c.w - 0.1, 0.05, -1.2 - roofEnd, 0, roofY, (-1.2 + roofEnd) / 2, rearTrimMat, cabin);
  for (const sx of [-1, 1]) {
    // C-pillar: wide, from the roof down to the trunk lid (the big blind spot over your shoulder)
    pillarEdge(strut(new THREE.Vector3(sx * (hw - 0.14), roofY, roofEnd + 0.18), new THREE.Vector3(sx * (hw - 0.05), sill, deck + 0.12), 0.07, 0.34, rearTrimMat, cabin));   // build pillar: outlined
    // rear door window frame post and the rear door top
    box(0.04, roofY - sill, 0.05, sx * (hw - 0.06), (roofY + sill) / 2, -1.38 - (c.half - 2.2) * 0.3, rearTrimMat, cabin);
    box(0.05, 0.2, -1.35 - deck, sx * (hw - 0.02), sill - 0.12, (-1.35 + deck) / 2, rearTrimMat, cabin);
    // body side below the rear windows
    box(0.05, sill - 0.32, -0.85 - back - 0.1, sx * (hw - 0.02), (sill - 0.02 + 0.3) / 2, (-0.85 + back + 0.1) / 2, rearShellMat, cabin);
    // outer rear headrests
    box(0.26, 0.2, 0.1, sx * (hw - 0.42), sill + 0.36, backZ - 0.12, rearSeatMat, cabin);
    // rear tyres (seen through a see-through body)
    const t = box(0.26, 0.72, 0.72, sx * (hw - 0.22), 0.36, back + 0.75, rearTyreMat, cabin);
    t.geometry.dispose(); t.geometry = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 16); t.rotation.z = Math.PI / 2;
  }
  // rear seat: cushion, tilted back, middle headrest
  box(c.w - 0.3, 0.14, 0.5, 0, sill - 0.39, backZ + 0.3, rearSeatMat, cabin);
  box(c.w - 0.3, 0.56, 0.14, 0, sill - 0.05, backZ, rearSeatMat, cabin).rotation.x = -0.2;
  box(0.24, 0.16, 0.1, 0, sill + 0.32, backZ - 0.12, rearSeatMat, cabin);
  // front passenger seat back and headrest (blocks part of a right shoulder check)
  box(0.5, 0.6, 0.12, -hw * 0.42, sill - 0.08, -0.38, rearSeatMat, cabin).rotation.x = -0.15;
  box(0.26, 0.2, 0.1, -hw * 0.42, sill + 0.34, -0.5, rearSeatMat, cabin);
  // parcel shelf (cargo cover in the SUV) from the seat back to the rear window
  box(c.w - 0.2, 0.03, Math.max(0.1, backZ - 0.1 - deck), 0, sill + 0.04, (backZ - 0.1 + deck) / 2, rearTrimMat, cabin);
  // rear window frame: top bar (with the third brake light) and bottom bar
  box(c.w - 0.3, 0.08, 0.1, 0, roofY - 0.02, roofEnd, rearTrimMat, cabin);
  box(0.32, 0.04, 0.04, 0, roofY - 0.08, roofEnd + 0.05, MAT.tail, cabin);
  box(c.w - 0.2, 0.06, 0.1, 0, sill + 0.03, deck, rearTrimMat, cabin);
  // trunk lid (SUV: short tailgate top), rear bumper, tail lights
  box(c.w * 0.94, 0.06, Math.max(0.08, deck - back - 0.05), 0, sill - 0.04, (deck + back + 0.05) / 2, rearShellMat, cabin);
  box(c.w * 0.94, sill - 0.6, 0.06, 0, (sill - 0.07 + 0.53) / 2, back + 0.06, rearShellMat, cabin);
  box(c.w, 0.28, 0.18, 0, 0.5, back + 0.08, rearShellMat, cabin);
  for (const sx of [-1, 1]) box(0.32, 0.12, 0.04, sx * (hw - 0.22), sill - 0.16, back + 0.02, MAT.tail, cabin);
  applyBodySeeThrough();
}
// ---------- end P7f ----------
const headlight = new THREE.SpotLight(0xfff3d6, 0, 70, 0.5, 0.5, 1.2);
headlight.position.set(0, 0.8, 2.2); rig.add(headlight);
const hlTarget = new THREE.Object3D(); hlTarget.position.set(0, 0, 20); rig.add(hlTarget); headlight.target = hlTarget;

// a body for the mirrors to see (and for others to see us)
const myBody = carMesh(0x3d4f6b);
myBody.visible = false;           // only drawn in the mirrors (see render)

const P = { trans: 'auto' };
// ---------- Build 26: MULTIPLAYER HOOK (driving/road-ready-multi/ loads this same file) ----------
// The multiplayer page sets window.RR_MP before this file loads; mpsim.js there fills it in.
// Single player: window.RR_MP is not set, MPH is null, mpOthers() is always empty, and every
// line marked 'MP' below does nothing. In a drive: MPH.on = true, MPH.host = this laptop runs the
// traffic, MPH.others() = the other players in town (driver objects with P's field names:
// x z h v signal node a s stoppedAtLine inNode arrEff signalAtLine yaw), MPH.crash(D) = you hit
// player D, MPH.spawnSpot() = your start spot, MPH.goal() = GOAL text, MPH.lobby = still in the lobby.
const MPH = window.RR_MP || null;
// ---------- build 36 (moto): VEHICLE HOOK (driving/road-ready-moto/ loads this same file) ----------
// The motorcycle page sets window.RR_VEHICLE before this file loads (moto/physics.js, view.js, rules.js, ui.js
// fill it in). Car page: window.RR_VEHICLE is not set, VEH is null and every line marked "build 36 (moto)" does nothing.
// VEH.kind = 'moto'; VEH.step(P, dt, input) replaces the car physics; VEH.buildView(cabin, camera, cams) replaces
// the car body; VEH.frame(dt) after the camera is placed; VEH.mirrors = 'two' (no rear-view mirror);
// VEH.act(a) / VEH.shift(g) / VEH.shiftStep(k) take controls first (return true = done); VEH.rename(title, why)
// changes or drops a mistake ([title, why] or null); VEH.rules(dt) after checkRules; VEH.practiceStep(dt) /
// VEH.practiceHud() (return true = handled) for the motorcycle cone drills; VEH.manualSignals = signals never
// cancel by themselves; VEH.onReset(P) / VEH.onPutBack(P); VEH.ready(VEH.sim) once everything is built.
const VEH = window.RR_VEHICLE || null;     // build 36 (moto)
const NO_OTHERS = [], YOU = P;
const mpOn = () => !!(MPH && MPH.on);
const mpOthers = () => (MPH && MPH.on && MPH.others ? MPH.others() : NO_OTHERS);
const drivers = () => (MPH && MPH.on ? [P].concat(mpOthers()) : [P]);           // you, then (MP) the other players
const dNear = (x, z) => Math.min(...drivers().map(D => Math.hypot(D.x - x, D.z - z)));   // distance to the closest driver
const turnOf = (s) => (s < 0 ? 'L' : s > 0 ? 'R' : 'S');
const START ={ x: -B + 34, z: B + LANE, h: Math.PI / 2 };   // eastbound on the south street
const LOT_START = { x: MY_STALL, z: ROW_S, h: 0 };            // P5: nose-in to a stall, facing south (you back out)
const LOT_FWD_START = { x: MY_STALL, z: ROW_S, h: Math.PI };   // P6: backed into the stall, facing north (you pull forward out)
// build curb: 'curb' = parked at the right-hand curb of the start street (south street, west block), facing east.
// z is worked out from the car width in resetPlayer() so the right side sits 25 cm from the curb (on the road).
const CURB_START = { x: -38, z: B + 3.9, h: Math.PI / 2 }, CURB_GAP = 7.5, CURB_PARK_Z = B + 4.15;
const BELT_COUNTS = ['curb'];      // build curb: (kept for testing) — build 28: Rory: the seatbelt must be worn in ALL situations
// 'lot' = pull forward out of a parking spot, then the town (default); 'lotback' = back out of the spot (harder), then the town; 'stops' = the town only
let SCENARIO = 'lot';
let CH = null;      // build challenge: the Road Ready Challenge (challenge.js), set up after the PARA block
{ // build curb: ?course= in the page link opens that course (a lesson page links straight to its course)
  const q = (new URLSearchParams(location.search).get('course') || '').toLowerCase();
  if (['curb', 'lot', 'lotback', 'stops', 'country'].includes(q)) SCENARIO = q;
}
function resetPlayer() {
  const S0 = SCENARIO === 'curb' ? { x: CURB_START.x, z: B + 5 - CAR_HW - 0.25, h: CURB_START.h } : SCENARIO === 'lot' ? LOT_FWD_START : SCENARIO === 'lotback' ? LOT_START : START;   // build curb
  Object.assign(P, {
    visSig: false, visRb: false, sigPrev: null, ambD: 0, ambV: 0, entryLight: null, ltChecked: false, rbStopT: 0, rbSigT: -99,
    x: S0.x, z: S0.z, h: S0.h, lot: SCENARIO !== 'stops' && SCENARIO !== 'curb', lotFwd: SCENARIO === 'lot', chkRear: false, chkShoulder: false, chkL: false, chkR: false, revStarted: false,
    revBlind: 0, backedOut: false, exStop: false, exL: false, exR: false, onWalk: false, entered: false, exitSig: 0, mergeAt: -99, v: 0, wheel: 0, gas: 0, brake: false, signal: 0, look: 0, lookDeg: 0, yaw: 0, cruise: 0,
    node: null, s: 999, stoppedAtLine: false, arr: null, arrEff: null, lookedL: false, lookedR: false,
    inNode: null, entryH: 0, signalAtLine: 0, gps: null, gpsFor: null, stops: 0, overSpeedT: 0, okT: 0,
    t: 0, done: false, failed: false, keyL: false, keyR: false, dragging: false, stoppedOverLine: false,
    hold: 0, wasGas: false, brakeT: 0, holdB: false, yr: 0, yrd: 0, slipV: 0, gn: 0, windPh: Math.random() * 200, gear: P.trans === 'manual' ? 'N' : 'P', clutch: false, lights: false, darkT: 0, stalled: false, wiper: 0, blindT: 0,
    graceT: 0, safeT: -99, redRan: false, beam: P.beam || 'low',     // P7
    // build curb: seatbelt (every scenario) and the pull-away-from-the-curb checks
    belt: false, beltWarned: false, curb: SCENARIO === 'curb', movedOff: false, pulling: false, curbOut: false, rearT: -99, shLT: -99, halfT: 0, halfWarned: false, bikeTried: false,
  });
  if (VEH && VEH.onReset) VEH.onReset(P);     // build 36 (moto)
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
function spawnCar(n, a, turn, s0, cruise = rnd(10, 12.5)) {
  const c = { node: n, a, turn, path: buildPath(n, a, turn, s0), u: 0, v: cruise * 0.9, cruise, state: 'approach',
    arr: null, waitT: 0, mesh: carMesh(pick(carCols)), x: 0, z: 0, h: 0, braking: false };
  Object.assign(c, pathPos(c));
  AI.push(c);
  return c;
}
// P7 (Rory: 'a car should never spawn in front of the driver'): a new car may only appear where the
// student can't see it: not within 40 m, not in their lane ahead, and not in view (within 70 degrees of
// where the car points or where they are looking, or in the mirrors within 60 m behind) with a clear
// line of sight. Houses (20 m or more from a street's centre) block the view; fog limits it.
const fogFar = () => night ? 170 : rain ? 130 : 180;
function seeThrough(x, z) {
  if (inLotArea(x, z, 0) || onRoad(x, z)) return true;
  if (RB_NODES.some(n => Math.hypot(x - n.x, z - n.z) < RB.r1 + 8)) return true;   // P7b: both roundabouts
  for (const c of LINES) {
    if (Math.abs(z - c) < 19 && Math.abs(x) <= EXT) return true;
    if (Math.abs(x - c) < 19 && Math.abs(z) <= EXT) return true;
  }
  return false;
}
function playerSees(x, z, D) {
  const P = D || YOU;                 // MP: or another player (D)
  const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz);
  if (d < 40) return true;                                   // never close by, any direction
  if (d > fogFar()) return false;
  const f = [Math.sin(P.h), Math.cos(P.h)], ca = (dx * f[0] + dz * f[1]) / d;
  if (ca > 0 && Math.abs(dx * f[1] - dz * f[0]) < 3.5) return true;     // in your lane ahead
  for (let t = 4; t < d - 2; t += 3) if (!seeThrough(P.x + dx * t / d, P.z + dz * t / d)) return false;   // a house is in the way
  const cone = Math.cos(70 * Math.PI / 180), hl = P.h + (P.yaw || 0), look = (dx * Math.sin(hl) + dz * Math.cos(hl)) / d;
  if (ca > cone || look > cone) return true;                 // ahead, or where you're looking
  if (ca < -cone && d < 60) return true;                     // in the mirrors
  return false;
}
const seenByAny = (x, z) => playerSees(x, z) || mpOthers().some(D => playerSees(x, z, D));   // MP: no player may see a car appear
let spawnLog = null;     // tests: set to [] to record every spawn
function spawnHidden(n, a, turn, sList, cruise) {
  for (const s0 of sList) {
    const path = buildPath(n, a, turn, s0), q = pathPos({ path, u: 0 });
    if (!seenByAny(q.x, q.z)) { const c = spawnCar(n, a, turn, s0, cruise); if (spawnLog) spawnLog.push(spawnInfo(c)); return c; }
  }
  return null;
}
function spawnInfo(c) {
  const dx = c.x - P.x, dz = c.z - P.z, d = Math.hypot(dx, dz);
  return { x: c.x, z: c.z, px: P.x, pz: P.z, d, ang: Math.acos(Math.max(-1, Math.min(1, (dx * Math.sin(P.h) + dz * Math.cos(P.h)) / d))) * 180 / Math.PI, sees: playerSees(c.x, c.z), t: now, ph: P.h, yaw: P.yaw, car: c };
}
function removeCar(c) { removeMesh(c.mesh); }
// P7 (QA env #3): free the memory of cars and people that are taken away (shared MAT materials are kept)
let SHARED_MATS = null;
function disposeTree(o, mats = true) {
  if (!SHARED_MATS) SHARED_MATS = new Set(Object.values(MAT));
  o.traverse(q => {
    if (q.geometry) q.geometry.dispose();
    if (mats && q.material) (Array.isArray(q.material) ? q.material : [q.material]).forEach(m => { if (!SHARED_MATS.has(m)) m.dispose(); });
  });
}
function removeMesh(m) { scene.remove(m); disposeTree(m); }

// pedestrians walk across one crosswalk of a node
const shirtCols = [0xe74c3c, 0x3498db, 0x2ecc71, 0xf39c12, 0x9b59b6, 0x1abc9c, 0xffffff];
function spawnPed(n, side, delay) {
  const d = DIRS[side], r = right(d), dir = Math.random() < 0.5 ? 1 : -1;
  const cw = n.round ? RB.cw : CW;
  const mid = [n.x - d[0] * cw, n.z - d[1] * cw];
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
  w.mesh.rotation.y = Math.atan2(dx, dz); w.mesh.position.set(x, w.y, z);
  w.mesh.visible = true;          // P7 (QA parking #1): seen from the start, standing still until it's time to walk
  WALK.push(w);
}
// P7 (QA parking #1): a person may only be placed where the student can't see them appear: well away from
// the car and not in view (within 70 degrees of where the car points or where they are looking, clear sight)
function personHidden(x, z) {
  const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz);
  if (d < 20) return false;
  if (d > fogFar()) return true;
  for (let t = 4; t < d - 2; t += 3) if (!seeThrough(P.x + dx * t / d, P.z + dz * t / d)) return true;
  const cone = Math.cos(70 * Math.PI / 180), hl = P.h + P.yaw;
  const ca = (dx * Math.sin(P.h) + dz * Math.cos(P.h)) / d, look = (dx * Math.sin(hl) + dz * Math.cos(hl)) / d;
  return !(ca > cone || look > cone || (ca < -cone && d < 40));
}
// P7 (QA parking #2): is a car body (yours, a parked car or an AI car) within r of this spot?
function carBodyAt(x, z, r, onlyMine) {
  const hit = (c, half) => { const f = [Math.sin(c.h), Math.cos(c.h)];
    for (let k = -half; k <= half + 0.01; k += half / 2) if (Math.hypot(c.x + f[0] * k - x, c.z + f[1] * k - z) < r) return true; return false; };
  return hit(P, CAR_HALF_P) || mpOthers().some(D => hit(D, CAR_HALF)) || (!onlyMine && (AI.some(c => hit(c, 2.2)) || PARKED.some(c => hit(c, 2.2))));   // MP: other players too
}
// P7 (QA parking #2): touching a person is the student's fault only if the car is moving toward them:
// 3 km/h or more, or the person is in front of the bumper the car is moving toward. A person who walks into
// the side of a stopped or creeping car is not the student's fault.
function hitIsMine(x, z) {
  if (Math.abs(P.v) <= 0.3) return false;
  const f = [Math.sin(P.h), Math.cos(P.h)], along = ((x - P.x) * f[0] + (z - P.z) * f[1]) * Math.sign(P.v);
  return along > 0 && (Math.abs(P.v) >= 0.83 || along > CAR_HALF_P - 0.4);
}
function stepWalkers(dt) {
  for (const w of WALK) {
    w.t += dt;
    if (w.t < 0) continue;
    const nx = w.x + w.dx * 1.4, nz = w.z + w.dz * 1.4;
    const f = [Math.sin(P.h), Math.cos(P.h)];
    // waits if your car is right there and moving; P7: and never walks into any car, moving or stopped
    const near = [-1.5, 0, 1.5].some(k => Math.hypot(P.x + f[0] * k - nx, P.z + f[1] * k - nz) < 2.6);
    if (!(near && Math.abs(P.v) > 0.2) && !carBodyAt(nx, nz, 1.5) && !mpOthers().some(D => Math.abs(D.v) > 0.2 && [-1.5, 0, 1.5].some(k => Math.hypot(D.x + Math.sin(D.h) * k - nx, D.z + Math.cos(D.h) * k - nz) < 2.6))) { w.x += w.dx * w.speed * dt; w.z += w.dz * w.speed * dt; w.gone += w.speed * dt; }
    if (w.turnX !== undefined && w.dx > 0 && w.x >= w.turnX) { w.x = w.turnX; w.dx = 0; w.dz = 1; w.turnX = undefined; w.mesh.rotation.y = 0; }   // build curb: the cyclist turns right
    w.mesh.position.set(w.x, w.y, w.z);
    w.mesh.children.forEach((o, k) => { if (k < 2) o.rotation.x = 0.15 * Math.sin(w.t * 7 + k * Math.PI); });
  }
  WALK = WALK.filter(w => { if (w.gone > w.len) { removeMesh(w.mesh); return false; } return true; });
}
function placePed(p) {
  const dg = p.dodge || 0;   // PED-DODGE: sideways step round a car that is stopped across the crosswalk
  p.x = p.mid[0] + p.r[0] * p.off - p.r[1] * dg; p.z = p.mid[1] + p.r[1] * p.off + p.r[0] * dg;
  p.mesh.position.set(p.x, 0.15, p.z);
  p.mesh.rotation.y = Math.atan2(p.r[0] * p.dir, p.r[1] * p.dir);
}
const pedInRoad = (p) => p.t >= 0 && Math.abs(p.off) < 6.2;

// ---------- right of way ----------
function waitingAt(n) {
  const list = AI.filter(c => c.node === n && c.state === 'waiting').map(c => ({ who: c, a: c.a, turn: c.turn, arr: c.arr }));
  if (P.node === n && P.stoppedAtLine && !P.inNode) list.push({ who: P, a: P.a, turn: P.signal < 0 ? 'L' : P.signal > 0 ? 'R' : 'S', arr: P.arrEff });
  for (const D of mpOthers()) if (D.node === n && D.stoppedAtLine && !D.inNode && D.arrEff != null) list.push({ who: D, a: D.a, turn: turnOf(D.signal), arr: D.arrEff });   // MP: the other players stopped here
  return list;
}
// P7 (QA four-way #2): cars that stopped at the very same moment can all wait for the car on their right
// forever. After 8 s, the car that has waited longest (lowest approach number on a tie) goes, if the
// student isn't the one whose turn it is.
function aiDeadlockGo(c) {
  const n = c.node;
  if (P.node === n && P.stoppedAtLine && !P.inNode) {
    const me = { who: P, a: P.a, turn: pTurn(), arr: P.arr };
    if (blockReason(me, n) !== 'turn') return false;          // the student may go: no fallback
  }
  return AI.every(o => o === c || o.node !== n || o.state !== 'waiting' || o.waitT < c.waitT || (o.waitT === c.waitT && o.a > c.a));
}
// P7 (QA four-way #4): say which car had the turn
function turnWhy(me, n) {
  const W = waitingAt(n).filter(Y => Y.who !== P && precedes(Y, me));
  if (!W.length) return 'The first car to stop goes first. If two stop at the same time, the car on the right goes first. A left turn waits for oncoming cars.';
  const Y = W.reduce((m, q) => (q.arr < m.arr ? q : m), W[0]);
  const rel = (Y.a - me.a + 4) % 4, who = rel === 1 ? 'The car on your right' : rel === 3 ? 'The car on your left' : 'The oncoming car';
  if (me.arr - Y.arr > 0.8) return who + ' stopped before you did, so it goes first.';
  if (rel === 2) return 'The oncoming car goes first: a left turn waits for oncoming cars going straight or turning right.';
  return 'You and the car on your right stopped at about the same time, so the car on the right goes first.';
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
  for (const D of mpOthers()) {          // MP: the other players, the same way
    if (X.who === D) continue;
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
  if (ignore && P.node === n && !P.inNode && P.a === o && pTurn() !== 'L' && P.v > 1 && lightFor(o) !== 'R' && (P.s - CAR_HALF_P - LINE) / P.v < T) return P;
  if (ignore && P.inNode === n && P.a === o && P.signalAtLine >= 0 && Math.hypot(P.x - n.x, P.z - n.z) < 12) return P;
  if (ignore && P.node === n && !P.inNode && P.a === o && pTurn() !== 'L' && lightFor(o) === 'G' && (P.s - CAR_HALF_P - LINE) < 12) return P;   // hotfix Nov 30: a player waiting at the line goes first on the green (left-turners wait)
  for (const D of mpOthers()) {          // MP: the other players are oncoming traffic too (for you and for the traffic)
    if (D === ignore || D.a !== o) continue;
    if (D.node === n && !D.inNode && turnOf(D.signal) !== 'L' && D.v > 1 && lightFor(o) !== 'R' && (D.s - CAR_HALF - LINE) / D.v < T) return D;
    if (D.inNode === n && D.signalAtLine >= 0 && Math.hypot(D.x - n.x, D.z - n.z) < 12) return D;
    if (ignore && D.node === n && !D.inNode && turnOf(D.signal) !== 'L' && lightFor(o) === 'G' && (D.s - CAR_HALF - LINE) < 12) return D;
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
  if (who !== P && P.inNode === n && P.a % 2 !== a % 2 && Math.hypot(P.x - n.x, P.z - n.z) < 12) return P;
  for (const D of mpOthers()) if (D !== who && D.inNode === n && D.a % 2 !== a % 2 && Math.hypot(D.x - n.x, D.z - n.z) < (who === P ? 7.5 : 12)) return D;   // MP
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
  if (who !== P && P.node === n && !P.inNode && P.a !== a && lightFor(P.a) === 'G' && P.v > 1 && P.s < 50) return 'car';
  if (who !== P && P.inNode === n) return 'car';
  for (const D of mpOthers()) {          // MP: the other players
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
  if (P.inNode === n) {
    const r = Math.hypot(P.x - n.x, P.z - n.z);
    if (r < RB.r1 + 1.5) out.push({ who: P, th: angOf(P.x - n.x, P.z - n.z), r, v: P.v, exiting: false });
  }
  for (const D of mpOthers()) if (D.inNode === n) {          // MP: other players going round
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
  if (!strict) for (const c of AI)         // P7b: a car just pulling in from the entry before mine (not on the circle yet) goes first
    if (c !== who && c.node === n && c.state === 'crossing' && c.u < c.path.uIn + 1 && c.u > c.path.uStop - 1
      && wrap2(thE - legAng(c.a) - RB.inOff) < 2.1) return 'car';
  return '';
}
// P7b: the player's yield: a car going round that would reach my joining point within T seconds (and isn't getting off first)
function rbCutIn(n, a, T) {
  const thE = legAng(a) + RB.inOff;
  for (const V of ringVehicles(n)) {
    if (V.who === P || V.exiting || V.v < 2) continue;
    const up = wrap2(thE - V.th);
    if (up > Math.PI) continue;
    if (V.thOut !== undefined && wrap2(V.thOut - V.th) < up - 0.1) continue;
    if (up * RB.rc / V.v < T) return V.who;
  }
  return null;
}

// ---------- scenarios: what's waiting at the next stop ----------
function prepareNode(n, D) {         // MP: D = the driver coming up to n (another player); only the host makes traffic
  const P = D || YOU;                 // MP: the rest of this function reads the driver as P
  if (MPH && MPH.on && (!MPH.host || now - (n.mpPrepT ?? -99) < 8)) return;     // MP: a joiner never makes traffic; nor right after another player made some here
  if (MPH && MPH.on) n.mpPrepT = now;
  const old = MPH && MPH.on ? new Set(AI) : null;
  // clear far-away leftovers
  AI = AI.filter(c => { const keep = dNear(c.x, c.z) < 170; if (!keep) removeCar(c); return keep; });
  const dist = Math.max(10, P.s - LINE - CAR_HALF);
  const eta = dist / Math.max(P.v, 8) + 2.5;
  const others = [0, 1, 2, 3].filter(a => a !== P.a);
  const validTurns = (a) => ['S', 'L', 'R'].filter(t => exitNode(n, exitDir(DIRS[a], t)) || Math.random() < 0.3);
  const fromSide = (a, off) => {
    const cruise = rnd(9, 11.5);
    const s0 = Math.min(B - 16, Math.max(28, LINE + CAR_HALF + cruise * (eta + off) - cruise * cruise / 5));
    const s1 = exitNode(n, [-DIRS[a][0], -DIRS[a][1]]) ? s0 : Math.min(s0, 60);   // the cul-de-sac side is short
    const turns = validTurns(a), tn = pick(turns.length ? turns : ['S']);
    const sMax = exitNode(n, [-DIRS[a][0], -DIRS[a][1]]) ? B - 16 : 60;
    const list = [s1]; for (let q = s1 + 8; q <= sMax; q += 8) list.push(q); list.push(sMax);
    // P7: only out of sight; if this street can be seen, try another one
    if (!spawnHidden(n, a, tn, list, cruise)) { const b = pick(others.filter(o => o !== a)); spawnHidden(n, b, pick(validTurns(b).length ? validTurns(b) : ['S']), [s1, sMax], cruise); }
  };
  const roll = Math.random();
  if (roll < 0.2) { /* alone */ }
  else if (roll < 0.62) fromSide(pick(others), rnd(-3.5, 1.5));
  else { const k = 2 + Math.floor(Math.random() * 2); for (let q = 0; q < k; q++) fromSide(pick(others), rnd(-6, 4)); }
  // P7: a car ahead of you in your lane only 70 m or more away and only where you can't see it appear
  if (Math.random() < 0.3 && P.s - 70 > LINE + 6) {
    // Build 15 (Rory: yes): it may appear far down the street (70 m+), so students practise following a car to a stop
    const s0 = Math.max(LINE + 6, P.s - rnd(70, 95));
    if (P.s - s0 >= 70 && !AI.some(o => Math.hypot(o.x - P.x, o.z - P.z) < 100 && o.a === P.a)) {
      const c = spawnCar(n, P.a, pick(validTurns(P.a)), s0, 7.5);
      if (c) c.v = Math.min(c.v, 7);
    }
  }
  // P7: a car behind you only far back, past the mirrors
  if (Math.random() < 0.35 && P.s + 60 < B - 12) {
    const c = spawnHidden(n, P.a, pick(validTurns(P.a)), [P.s + 60], 11);
    if (c) c.v = P.v;
  }
  // P6: a car or two already going round the roundabout
  if (n.round) for (let q = 0; q < 2; q++) if (Math.random() < 0.5) {
    const a = pick(others), c = spawnCar(n, a, pick(validTurns(a)), 40, rnd(9, 11));
    c.u = c.path.uIn + rnd(0, Math.max(0.1, c.path.uArc - c.path.uIn - 3)); c.state = 'crossing'; c.go = true; c.v = 6;
    Object.assign(c, pathPos(c));
    if (seenByAny(c.x, c.z) || AI.some(o => o !== c && Math.hypot(o.x - c.x, o.z - c.z) < 9) || ringVehicles(n).length > 3) { AI.splice(AI.indexOf(c), 1); removeCar(c); }   // P7: not where you can see it
    else if (spawnLog) spawnLog.push(spawnInfo(c));
  }
  // people walking
  if (Math.random() < 0.45) {
    const k = Math.random() < 0.7 ? 1 : 2;
    for (let q = 0; q < k; q++) spawnPed(n, Math.floor(Math.random() * 4), Math.max(0, eta + rnd(-6, 2)));
  }
  // MP: never drop a new car on top of (or right in front of) any player
  if (old) AI = AI.filter(c => { const bad = !old.has(c) && dNear(c.x, c.z) < 12; if (bad) removeCar(c); return !bad; });
}

// ---------- GPS ----------
// Build 10: the WHOLE route is planned when the drive starts (shown on the overview and the MAP with arrows).
// It goes through the traffic lights and the roundabout and ends back on the start street. A wrong turn re-plans.
const HOME_A = nodeAt(-1, 1), HOME_B = nodeAt(0, 1);          // the start street: south street, west block
const homeX = () => SCENARIO === 'stops' ? START.x : SCENARIO === 'curb' ? CURB_START.x : LOT.exitX;   // build curb: the curb start
const isHomeExit = (n, e) => (n === HOME_A && e[0] > 0.5) || (n === HOME_B && e[0] < -0.5);
// P7b: needRb = true (any roundabout) or a list of the roundabouts the route must go through
function makePlan(n, a, needSig, needRb, minLen) {
  for (let L = Math.max(1, minLen); L <= minLen + 7; L++) {
    let best = null, bestCost = 1e9;
    for (let tries = 0; tries < 700; tries++) {
      let cn = n, ca = a, sg = needSig, rb = Array.isArray(needRb) ? needRb.slice() : needRb; const steps = [], seen = new Map(); let ok = true, cost = 0;
      for (let k = 0; k < L; k++) {
        const d = DIRS[ca];
        let opts = ['S', 'L', 'R'].filter(t => exitNode(cn, exitDir(d, t)));
        if (k === L - 1) opts = opts.filter(t => isHomeExit(cn, exitDir(d, t)));
        if (!opts.length) { ok = false; break; }
        const t = pick(opts);
        steps.push({ n: cn, a: ca, t });
        cost += (seen.get(cn.id) || 0) * 2; seen.set(cn.id, (seen.get(cn.id) || 0) + 1);
        if (cn.sig) sg = false;
        if (cn.round) rb = Array.isArray(rb) ? rb.filter(q => q !== cn) : false;
        const e = exitDir(d, t); cn = exitNode(cn, e); ca = dirIndex(e);
      }
      if (!ok || sg || (Array.isArray(rb) ? rb.length : rb)) continue;
      cost += steps.filter(q => q.t === 'S').length * 0.3;          // a few more turns makes a better lesson
      if (cost < bestCost) { best = steps; bestCost = cost; if (cost < 1.5) break; }
    }
    if (best) return best;
  }
  return null;
}
function planFrom(n, a) {
  // P7b: each drive wants one roundabout (picked at random), and half the time both if they fit in the same number of intersections
  if (!P.rbWant) { const r = pick(RB_NODES); P.rbWant = Math.random() < 0.5 ? [r, ...RB_NODES.filter(q => q !== r)] : [r]; P.rbVis = new Set(); }
  const minLen = Math.max(1, STOPS_TO_FINISH - P.stops), left = P.rbWant.filter(q => !P.rbVis.has(q.id));
  if (mpOn() && P.mpFirst && n === SIG_NODE && P.stops === 0) {     // MP: each player's first turn is straight through the lights (each a different way)
    const m = exitNode(n, DIRS[a]), rest = m && makePlan(m, a, false, left, minLen - 1);
    if (rest) { P.rbLeft = left; P.plan = [{ n, a, t: 'S' }].concat(rest); P.planK = 0; P.homeLeg = false; return; }
  }
  let plan = makePlan(n, a, !P.visSig, left, minLen);
  if (left.length > 1 && (!plan || plan.length > minLen)) {       // both won't fit: just the first one
    P.rbWant = [P.rbWant[0]];
    plan = makePlan(n, a, !P.visSig, P.rbWant.filter(q => !P.rbVis.has(q.id)), minLen);
  }
  P.rbLeft = P.rbWant.filter(q => !P.rbVis.has(q.id));
  P.plan = plan; P.planK = 0; P.homeLeg = false;
}
const planTotal = () => P.plan ? P.stops + (P.plan.length - P.planK) : STOPS_TO_FINISH;
const planStep = () => P.plan && P.plan[P.planK];
function homeLegCheck() {      // on the last street: finish when you are back at the start
  if (!P.homeLeg || P.done) return;
  const h = P.homeLeg, w = [P.x - h.n.x, P.z - h.n.z], along = dot(w, h.e), lat = Math.abs(w[0] * h.e[1] - w[1] * h.e[0]);
  if (lat < 8 && along >= Math.abs(homeX() - h.n.x) - 3) finish();
  else if (lat > 14 || along < -20) { P.homeLeg = false; P.plan = null; }   // left the start street: re-plan at the next corner
}
function chooseGps(n, a) {
  if (P.homeLeg) return null;      // P7b fix: on the last street the corner ahead is past the finish, so don't re-plan (it cleared homeLeg and the drive never ended)
  let st = planStep();
  if (!st || st.n !== n || st.a !== a) { planFrom(n, a); st = planStep(); }
  if (st) return st.t;
  const d = DIRS[a];
  const ok = ['S', 'L', 'R'].filter(t => exitNode(n, exitDir(d, t)));
  // P6: the route takes you through the traffic lights, then the roundabout, then anywhere
  const target = !P.visSig && n !== SIG_NODE ? SIG_NODE : !P.visRb && !n.round ? nearRb(n.x, n.z) : null;
  if (target && target !== n) {
    const far = (t) => { const m = exitNode(n, exitDir(d, t)); return Math.abs(m.i - target.i) + Math.abs(m.j - target.j); };
    const best = Math.min(...ok.map(far));
    return pick(ok.filter(t => far(t) === best));
  }
  return pick(ok);
}
const EXIT_NO = { R: 1, S: 2, L: 3 }, ORD = ['', '1st', '2nd', '3rd', '4th'];

// ---------- rule breaks ----------
// Build 10 / P7: the points system. Every rule check calls mistake() (fail() is the same thing, for older code).
const rrTestMode = () => window.RR_TEST_MODE !== undefined ? !!window.RR_TEST_MODE : /[?&]mode=test\b/.test(location.search);   // build curb: the PRACTICE | TEST switch sets RR_TEST_MODE
const sentence = (t) => t.charAt(0) + t.slice(1).toLowerCase();
function showMinus(cost = 1) {          // a small red -1 just above the steering wheel for one second
  let n = document.getElementById('misNote');
  if (!n) { n = document.createElement('div'); n.id = 'misNote';
    n.style.cssText = 'position:fixed;z-index:6;pointer-events:none;transform:translate(-50%,-100%);color:#ff4a4a;font:900 18px/1 system-ui,Arial,sans-serif;text-shadow:0 1px 3px #000,0 0 2px #000;transition:opacity .25s';
    document.body.appendChild(n); }
  const w = document.getElementById('wheelWrap'), r = w ? w.getBoundingClientRect() : null;
  n.style.left = (r && r.width ? r.left + r.width / 2 : innerWidth / 2) + 'px';
  n.style.top = (r && r.width ? r.top - 4 : innerHeight - 260) + 'px';
  n.textContent = '\u2212' + cost; n.style.opacity = '1';
  clearTimeout(showMinus.tm); showMinus.tm = setTimeout(() => { n.style.opacity = '0'; }, 1000);
}
function instructorTip(title, why) {   // PRACTICE mode: your driving instructor says why, top-right corner
  let b = document.getElementById('rrTip');
  if (!b) { b = document.createElement('div'); b.id = 'rrTip';
    b.style.cssText = 'position:fixed;top:84px;right:10px;z-index:6;pointer-events:none;max-width:260px;background:rgba(255,255,255,.94);color:#1b1f24;font:600 13px/1.3 system-ui,Arial,sans-serif;padding:7px 10px 8px;border-radius:12px 12px 2px 12px;box-shadow:0 3px 12px rgba(0,0,0,.45);transition:opacity .4s';
    document.body.appendChild(b); }
  b.innerHTML = '<div style="font-size:11px;color:#2c6cb5;font-weight:800;letter-spacing:.5px">YOUR INSTRUCTOR</div><b></b><div></div>';
  b.querySelector('b').textContent = sentence(title) + '.';
  b.lastChild.textContent = why || '';
  b.style.opacity = '1';
  clearTimeout(instructorTip.tm); instructorTip.tm = setTimeout(() => { b.style.opacity = '0'; }, 6500);
}
// P7: a mistake costs 1 point and the drive goes on. The same mistake (same title) is not counted
// again for MISTAKE_GAP seconds; the timers that set it off are reset where it is counted, so it
// only counts again if the student keeps doing it. 100 mistakes (-100 points) ends the session.
const MISTAKE_GAP = 6, MISTAKE_LIMIT = 100, WARN_SECS = 1.2;
let MISTAKES = [], lastMistake = {}, warnT = 0;
function whereNow() {
  if (SCENARIO === 'country') return 'Country road';     // P7g
  if (SCENARIO === 'practice') return 'Practice lot';     // P7e
  if (SCENARIO === 'citylights' || SCENARIO === 'readlights') return CITYL.where();   // CXL
  if (SCENARIO === 'cloverleaf') return CLOVER.where();   // CLOVER
  if (SCENARIO === 'highway') return HWY.where();         // HWY: multi-lane highway (highway.js)
  if (SCENARIO === 'garage') return GARAGE.where();       // GARAGE
  if (SCENARIO === 'narrow') return NARROW.where();       // NARROW: narrow streets (narrowstreets.js)
  if (SCENARIO === 'parallel') return PARA.where();       // PARA
  if (SCENARIO === 'oneway') return ONEWAY.where();       // build oneway
  if (P.lot) return 'Parking lot';
  if (P.curb && !P.curbOut) return P.pulling ? 'Pulling out' : 'At the curb';     // build curb
  const n = P.inNode || (P.node && P.s < 45 ? P.node : null);
  const no = Math.min(P.stops + 1, planTotal());
  if (!n) return P.homeLeg ? 'Last street, back to the start' : 'Road to intersection ' + no;
  return 'Intersection ' + no + ' (' + (n.round ? 'roundabout' : n.sig ? 'traffic lights' : 'four-way stop') + ')';
}
function mmss(t) { t = Math.max(0, Math.floor(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); }
// returns true if it was counted (false = the same mistake was counted a moment ago)
function mistake(title, why) {
  if (P.failed || P.done) return false;
  if (VEH && VEH.rename) { const r = VEH.rename(title, why); if (!r) return false; [title, why] = r; }     // build 36 (moto): NO SEATBELT -> NO HELMET etc.
  const serious = isSerious(title), key = title + (serious ? '!' : '');      // build diff: a serious one counts even right after a plain one (speeding)
  if (now - (lastMistake[key] ?? -1e9) < MISTAKE_GAP) return false;
  lastMistake[key] = now;
  const cost = serious ? BIG_COST : 1;   // BIG-COST (Rory, Dec 17, 2026: "you should lose more of a point for blowing an intersection"): a serious mistake costs 5
  MISTAKES.push({ t: P.t, title, why, where: whereNow(), serious, cost });
  if (window.RR_HAPTIC) window.RR_HAPTIC.mistake(title, rrTestMode());   // build tilt: vibration
  showScore();
  // Build 10 feedback: only a small -1 above the wheel, plus the instructor's reason in PRACTICE mode (nothing in TEST mode)
  // build diff: on a Road test a serious mistake is an automatic FAIL, but the drive goes on (the finish card says so)
  if (!rrTestMode()) { showMinus(cost); instructorTip(title, serious && roadTest() ? why + ' Serious mistake: on a road test this is an automatic FAIL. You may finish the drive.' : why); alarm(); }   // build curb: TEST mode shows nothing until the finish card
  if (ptsLost() >= MISTAKE_LIMIT) sessionOver();
  return true;
}
function fail(title, why) { return mistake(title, why); }     // older code and practicelot.js call fail()
const BIG_COST = 5;
const ptsLost = () => MISTAKES.reduce((s, m) => s + (m.cost || 1), 0);   // BIG-COST: points lost (serious ones count 5)
const pts = () => MISTAKES.length ? '−' + ptsLost() : '0';
function showScore() {
  const n = MISTAKES.length;
  $('ptsChip').textContent = 'Points: ' + pts();
  $('ptsChip').classList.toggle('neg', n > 0);
  $('mistBtn').textContent = 'MISTAKES (' + n + ')';
}
function fillList(el) {
  el.innerHTML = '';
  if (!MISTAKES.length) { const li = document.createElement('li'); li.className = 'none'; li.textContent = 'No mistakes yet.'; el.appendChild(li); return; }
  MISTAKES.forEach((m, k) => {
    const li = document.createElement('li');
    const head = document.createElement('div'), t = document.createElement('span'), b = document.createElement('b'), w = document.createElement('span');
    t.className = 'mt'; t.textContent = (k + 1) + '. ' + mmss(m.t);
    b.textContent = m.title + ((m.cost || 1) > 1 ? ' (\u2212' + m.cost + ')' : ''); w.className = 'mw'; w.textContent = m.where;   // BIG-COST
    head.append(t, ' ', b, ' ', w);
    if (m.serious && roadTest()) { const sv = document.createElement('span'); sv.className = 'ser'; sv.textContent = 'SERIOUS (automatic FAIL)'; head.append(' ', sv); }   // build diff
    const p = document.createElement('div'); p.className = 'my'; p.textContent = m.why;
    li.append(head, p); el.appendChild(li);
  });
}
function openList() { if ($('fail').hidden && $('done').hidden) { fillList($('mlistOl')); $('mlistSum').textContent = MISTAKES.length + (MISTAKES.length === 1 ? ' mistake' : ' mistakes') + ' so far · Points: ' + pts(); $('mlist').hidden = false; } }
function closeList() { $('mlist').hidden = true; }
function sessionOver() {
  P.failed = true;
  $('warn').hidden = true; $('mlist').hidden = true;
  $('failTitle').textContent = 'Session reset — ' + MISTAKE_LIMIT + ' mistakes';
  $('failWhy').textContent = 'That is −' + MISTAKE_LIMIT + ' points. Look over your mistakes below, then press RESTART for a new drive.';
  fillList($('failList'));
  $('fail').hidden = false;
  alarm();
}
// P7: physical mistakes (curb, island, crash, a person, wrong side, wrong way): stop the car and put it back
// where it last was on the road, safe and legal (about a second ago), with a short grace period for crashes.
let SAFE = [];
function carOverlap(x, z, h, gap) {
  const f = [Math.sin(h), Math.cos(h)];
  const myC = [[x + f[0] * 1.1, z + f[1] * 1.1], [x - f[0] * 1.1, z - f[1] * 1.1]];
  return (c) => { const cf = [Math.sin(c.h), Math.cos(c.h)];
    return myC.some(([ax, az]) => [1.1, -1.1].some(s => Math.hypot(ax - (c.x + cf[0] * s), az - (c.z + cf[1] * s)) < gap)); };
}
function wrongSide(x, z, h) {
  const f = [Math.sin(h), Math.cos(h)];
  const nearNode = NODES.some(n => Math.abs(x - n.x) < (n.round ? 15 : 13) && Math.abs(z - n.z) < (n.round ? 15 : 13));
  const nearEnd = Math.abs(x) > EXT - 16 || Math.abs(z) > EXT - 16;
  if (nearNode || nearEnd || P.lot) return false;
  for (const c of LINES) {
    if (Math.abs(z - c) < 5 && Math.abs(f[0]) > 0.7 && (z - c) * Math.sign(f[0]) < -0.6) return true;
    if (Math.abs(x - c) < 5 && Math.abs(f[1]) > 0.7 && (x - c) * -Math.sign(f[1]) < -0.6) return true;
  }
  return false;
}
function rbWrongWay(x, z, h) {
  const rn = nearRb(x, z), dx = x - rn.x, dz = z - rn.z, r = Math.hypot(dx, dz);   // P7b: the closest roundabout
  return r < RB.r1 + 0.3 && dot([Math.sin(h), Math.cos(h)], rbTan(angOf(dx, dz))) < -0.4;
}
function poseOk() {
  const f = [Math.sin(P.h), Math.cos(P.h)], r = [-f[1], f[0]];
  for (const [lx, lz] of [[CAR_HW, CAR_HALF_P], [-CAR_HW, CAR_HALF_P], [CAR_HW, -CAR_HALF_P], [-CAR_HW, -CAR_HALF_P]])
    if (!onRoad(P.x + f[0] * lz - r[0] * lx, P.z + f[1] * lz - r[1] * lx)) return false;
  if (wrongSide(P.x, P.z, P.h) || rbWrongWay(P.x, P.z, P.h)) return false;
  const hit = carOverlap(P.x, P.z, P.h, 2.3);
  return !AI.concat(PARKED, mpOthers()).some(hit);      // MP: not on top of another player
}
function saveSafe() {
  if (now - P.safeT < 0.5 || now < P.graceT || !poseOk()) return;
  P.safeT = now;
  SAFE.push({ t: now, x: P.x, z: P.z, h: P.h });
  if (SAFE.length > 12) SAFE.shift();
}
function putBack() {
  let pose = null;
  for (let k = SAFE.length - 1; k >= 0; k--) if (SAFE[k].t <= now - 1.0) { pose = SAFE[k]; break; }
  if (!pose) pose = SAFE[0];
  if (pose) { SAFE = SAFE.filter(s => s.t <= pose.t); Object.assign(P, { x: pose.x, z: pose.z, h: pose.h }); }
  snapToLane();
  Object.assign(P, { v: 0, wheel: 0, hold: 0, wasGas: false, brakeT: 0, holdB: false, yr: 0, yrd: 0, slipV: 0, gn: 0, overSpeedT: 0, revBlind: 0, rbStopT: 0, graceT: now + 2, safeT: now });
  if (VEH && VEH.onPutBack) VEH.onPutBack(P);     // build 36 (moto): bike upright again
  // nothing may be left inside the car: cars that are in the way go, people step aside
  const hit = carOverlap(P.x, P.z, P.h, 2.6);
  if (!mpOn() || MPH.host) AI = AI.filter(c => { if (hit(c)) { removeCar(c); return false; } return true; });   // MP: on a joiner the host does this (it sees the put-back)
  const f = [Math.sin(P.h), Math.cos(P.h)];
  const inCar = (x, z) => [-2.2, -1.1, 0, 1.1, 2.2].some(k => Math.hypot(P.x + f[0] * k - x, P.z + f[1] * k - z) < 2);
  PEDS = PEDS.filter(p => { if (inCar(p.x, p.z)) { removeMesh(p.mesh); return false; } return true; });
  WALK = WALK.filter(w => { if (inCar(w.x, w.z)) { removeMesh(w.mesh); return false; } return true; });
}
// P7: put back on a straight street: point the car along the street, in the middle of the right-hand lane
function snapToLane() {
  if (P.lot || (P.curb && !P.curbOut)) return;      // build curb: back at the curb, not in the lane
  if (NODES.some(n => Math.abs(P.x - n.x) < (n.round ? 26 : 16) && Math.abs(P.z - n.z) < (n.round ? 26 : 16))) return;
  if (Math.abs(P.x) > EXT - 16 || Math.abs(P.z) > EXT - 16) return;
  const ew = Math.abs(Math.sin(P.h)) > Math.abs(Math.cos(P.h));
  const near = LINES.filter(c => Math.abs((ew ? P.z : P.x) - c) < 5);
  if (near.length !== 1) return;
  const c = near[0];
  if (ew) { const e = Math.sin(P.h) > 0 ? 1 : -1; P.h = e > 0 ? Math.PI / 2 : -Math.PI / 2; P.z = c + e * LANE; }
  else { const s = Math.cos(P.h) > 0 ? 1 : -1; P.h = s > 0 ? 0 : Math.PI; P.x = c - s * LANE; }
}
const $ = (id) => document.getElementById(id);

// ---------- sound ----------
let actx = null;
function ac() { if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { actx = null; } } return actx; }
function beep(f, t0, dur, vol = 0.12, type = 'square') {
  const a = ac(); if (!a) return;
  if (a.state === 'suspended') { try { a.resume(); } catch (e) {} }   // HORN fix (Dec 17, 2026): a sound context made before the first click stays silent until resumed
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = f; g.gain.value = vol;
  o.connect(g); g.connect(a.destination);
  o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur);
}
function alarm() { beep(880, 0, 0.12, 0.012); }   // Nov 30: one short quiet beep (was 6 loud double beeps)
function tick() { beep(1800, 0, 0.02, 0.05, 'square'); }
// ENGINE (Rory, Dec 17, 2026: "is there an engine sound?"): a low engine hum that rises with speed and gas, quiet at idle.
// The car only (the motorcycle has its own), and only once the drive has started.
let eng = null;
// ENG-SEL (Rory, Dec 17, 2026: "a toggle up on the top left ... the different sounds ... and a volume"): engine type, turbo on/off and
// volume, kept for next time. "By car size": small = 4-cylinder, medium = V6, large (SUV) = V8.
const ENG = { sel: 'auto', turbo: true, vol: 0.6 };
try { const s = JSON.parse(localStorage.getItem('rrEngine') || '{}'); Object.assign(ENG, s); } catch (e) {}
const ENG_PULL = { '4': 0.85, '6': 1, '8': 1.2, d: 1.05, off: 1 };
function engType() { if (ENG.sel !== 'auto') return ENG.sel; const z = carCfg && carCfg.size; return z === 'small' ? '4' : z === 'large' ? '8' : '6'; }
{ const sel = $('engSel'), tc = $('turboChk'), vr = $('engVol'), save = () => { try { localStorage.setItem('rrEngine', JSON.stringify(ENG)); } catch (e) {} };
  if (sel) { sel.value = ENG.sel; sel.addEventListener('change', () => { ENG.sel = sel.value; save(); sel.blur(); }); }
  if (tc) { tc.checked = !!ENG.turbo; tc.addEventListener('change', () => { ENG.turbo = tc.checked; save(); tc.blur(); }); }
  if (vr) { vr.value = Math.round(ENG.vol * 100); vr.addEventListener('input', () => { ENG.vol = vr.value / 100; save(); }); vr.addEventListener('change', () => vr.blur()); } }
// ENGINE V2 (Rory, Dec 17, 2026: the saw-wave "V8" sounded "like a little maybe two cylinder"): the engine is now built from real
// firing pulses. One loop = two crank turns at 1000 rpm, with 4, 6 or 8 thumps in it; the V8's thumps are uneven in time and
// strength (the cross-plane burble). The loop plays faster as the revs rise. Bright enough for laptop speakers.
const ENG_PULSES = { '4': { n: 4, jit: [0, 0, 0, 0], amp: [1, .95, 1, .95] },
  '6': { n: 6, jit: [0, .03, -.02, 0, .03, -.02], amp: [1, .85, .9, 1, .85, .9] },
  '8': { n: 8, jit: [0, .09, -.06, .05, 0, -.08, .07, -.04], amp: [1, .72, .92, .66, 1, .78, .88, .7] },
  d: { n: 4, jit: [0, .02, -.01, .01], amp: [1, .9, .95, .88], clatter: 1 } };   // DIESEL (Rory, Dec 17, 2026): a 4-cylinder diesel with the knocking clatter
function engBuffer(a, type) {
  const P8 = ENG_PULSES[type] || ENG_PULSES['8'], sr = a.sampleRate, len = Math.round(sr * 0.12), b = a.createBuffer(1, len, sr), d = b.getChannelData(0);
  const sp = len / P8.n;
  for (let k = 0; k < P8.n; k++) {
    const s0 = Math.round((k + P8.jit[k]) * sp), A = P8.amp[k];
    for (let i = 0; i < len; i++) {
      const tt = ((i - s0 + len) % len) / sr;                 // time since this thump (wraps round the loop)
      if (P8.clatter) {   // DIESEL = TRACTOR (Rory, Dec 17, 2026: "diesel should sound like a tractor"): each firing is a puff of low, rough
        // exhaust (noise smoothed down to a few hundred Hz, the "chuff") with a deep thump, plus the knock (added below)
        const env = Math.exp(-tt / 0.03), body = Math.exp(-tt / 0.012);
        if (tt === 0) P8._lp = 0;
        P8._lp = (P8._lp || 0) * 0.93 + (Math.random() * 2 - 1) * 0.07;   // rough low noise
        d[i] += A * (env * P8._lp * 9 + body * (0.9 * Math.sin(2 * Math.PI * 55 * tt) + 0.5 * Math.sin(2 * Math.PI * 110 * tt + 1)));
      } else {
      const env = Math.exp(-tt / 0.011);   // SMOOTHER: thumps ring longer and blend
      d[i] += A * env * (0.7 * Math.sin(2 * Math.PI * 95 * tt) + 0.45 * Math.sin(2 * Math.PI * 210 * tt + 1) + 0.25 * Math.sin(2 * Math.PI * 440 * tt + 2) + 0.15 * (Math.random() * 2 - 1));
      }
      if (P8.clatter) d[i] += A * Math.exp(-tt / 0.0018) * (0.45 * Math.sin(2 * Math.PI * 1900 * tt) + 0.5 * (Math.random() * 2 - 1));   // the diesel knock   // DIESEL: the sharp knock
    }
  }
  let m = 0; for (let i = 0; i < len; i++) m = Math.max(m, Math.abs(d[i])); for (let i = 0; i < len; i++) d[i] /= m || 1;
  return b;
}
function engineSound() {
  if (VEH) return;
  const a = actx; if (!a) return;
  if (!eng) { try {
    const f = a.createBiquadFilter(), g = a.createGain(); f.type = 'lowpass'; f.frequency.value = 1400; f.Q.value = 1.2; g.gain.value = 0;
    f.connect(g); g.connect(a.destination);
    // TURBO (Rory, Dec 17, 2026: "we should have a little turbo"): a quiet whistle that spools up on the gas, and a short
    // "pssh" (blow-off) when you let off the gas at speed
    const tw = a.createOscillator(), twG = a.createGain(); tw.type = 'sine'; twG.gain.value = 0; tw.connect(twG); twG.connect(a.destination); tw.start();
    // SUB (Rory, Dec 17, 2026: "I got really good speakers and ... bass"): a low rumble at the firing rate under the thumps, for subwoofers
    const sub = a.createOscillator(), sub2 = a.createOscillator(), subG = a.createGain(); sub.type = 'sine'; sub2.type = 'triangle'; subG.gain.value = 0;
    sub.connect(subG); sub2.connect(subG); subG.connect(a.destination); sub.start(); sub2.start();
    eng = { f, g, tw, twG, sub, sub2, subG, boost: 0, gasWas: 0, src: null, type: '' };
  } catch (e) { eng = false; return; } }
  if (!eng) return;
  const on = started && !P.done && !P.failed && !overlayOpen() && !document.hidden;
  const kmh = Math.abs(P.v) * 3.6, gas = keyGas || (P.gas || 0) > 0.05 ? 1 : 0;
  const rpm = 0.25 + ((kmh % 32) / 32) * 0.55 + Math.min(0.3, kmh / 300) + gas * 0.12;   // goes up through each gear, drops at the shift
  const et = engType(), mute = et === 'off', t = a.currentTime;   // ENG-SEL
  if (!mute && eng.type !== et) {        // a new engine picked: swap the loop
    try { if (eng.src) eng.src.stop(); } catch (e) {}
    const s = a.createBufferSource(); s.buffer = engBuffer(a, et); s.loop = true; s.connect(eng.f); s.start(); eng.src = s; eng.type = et;
  }
  // SHIFTS (Rory, Dec 17, 2026: "your engine's not shifting"): real-looking revs. An automatic shifts at 18, 35, 55 and 78 km/h
  // (now 6 speeds shifting around 2000 rpm, see SHIFTS 2); a manual uses the gear you picked.
  let revs;
  if (P.trans === 'manual' && /^[1-4]$/.test(P.gear)) revs = 800 + kmh * ({ 1: 120, 2: 70, 3: 48, 4: 36 })[P.gear] + gas * 400;
  else if (P.gear === 'P' || P.gear === 'N' || kmh < 2) {   // FREE-REV (Rory, Dec 17, 2026: revving in Park): revs climb while the gas is held, fall when let go
    const free = P.gear === 'P' || P.gear === 'N';
    eng.freeRev = Math.max(0, Math.min(free ? 3200 : 900, (eng.freeRev || 0) + (gas ? 2600 : -3800) * 0.016));
    revs = 750 + eng.freeRev; }
  else { const B = [0, 15, 28, 42, 58, 76, 200], k = B.findIndex((b, i) => kmh >= b && kmh < B[i + 1]), lo = B[k], hi = Math.min(B[k + 1], 110);
    // SHIFTS 2 (Rory: "you're gonna shift around 2000 RPM"): 6 speeds, each climbing from about 1300 to about 2100, a bit higher on the gas
    revs = 1300 + (kmh - lo) / (hi - lo) * 800 + gas * 500; if (k === 0) revs = 900 + kmh / 15 * 1200 + gas * 500; }
  if (et === 'd') revs = 800 + (revs - 750) * 0.7;   // DIESEL: tractor-like, idles about 800 and never revs high
  revs = Math.min(6200, revs);
  { const cyl = (ENG_PULSES[et] || ENG_PULSES['8']).n; let fire = revs / 60 * cyl / 2; while (fire < 35) fire *= 2;   // SUB: firing note (V8 idle about 50 Hz)
    eng.sub.frequency.setTargetAtTime(fire, t, 0.05); eng.sub2.frequency.setTargetAtTime(fire / 2, t, 0.05);
    eng.subG.gain.setTargetAtTime(on && !mute ? (et === 'd' || et === '8' ? 0.07 : 0.045) * (1 + gas * 0.4) * ENG.vol / 0.6 : 0, t, 0.12); }
  if (eng.src) eng.src.playbackRate.setTargetAtTime(revs / 1000, t, revs < (eng.revWas || 0) - 800 ? 0.03 : 0.08);   // a quick drop at each shift
  eng.revWas = revs;
  eng.f.frequency.setTargetAtTime(et === 'd' ? 2600 : 900 + rpm * 1600 + gas * 400, t, 0.1);   // the diesel keeps its knock
  eng.g.gain.setTargetAtTime(on && !mute ? (0.05 + gas * 0.025 + Math.min(0.02, kmh / 4000)) * ENG.vol / 0.6 : 0, t, 0.15);   // volume slider (60 = normal)
  // TURBO: boost builds over about a second on the gas above 20 km/h, and drops quickly off the gas
  const want0 = on && gas && revs > 1600;   // TURBO BY RPM (Rory, Dec 17, 2026: "turbo is based on RPM, not kilometers"): spools on the gas above about 1600 rpm, in any gear or in Park
  eng.lagT = want0 ? (eng.lagT || 0) + 0.016 : 0;   // TURBO LAG (Rory, Dec 17, 2026): nothing for about half a second, then it spools up over about 2 s
  const want = want0 && eng.lagT > 0.5 ? Math.min(1, (revs - 1600) / 1400 + 0.35) : 0;   // more revs, more boost
  eng.boost += (want - eng.boost) * Math.min(1, (want ? 0.6 : 4) * 0.016);   // (fixed: this line had been swallowed by a comment, so the turbo never spooled)
  eng.tw.frequency.setTargetAtTime(1600 + eng.boost * 2400 + revs * 0.35, t, 0.1);   // the whistle follows the boost and the revs
  eng.twG.gain.setTargetAtTime(on && !mute && ENG.turbo ? eng.boost * 0.022 * ENG.vol / 0.6 : 0, t, 0.1);   // a bit louder so it is heard over the V8
  if (on && !mute && ENG.turbo && eng.gasWas && !gas && revs > 1500 && eng.boost > 0.5) { try {   // blow-off "pssh": a short burst of filtered noise
    const n = a.createBufferSource(), b = a.createBuffer(1, Math.round(a.sampleRate * 0.35), a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
    const hp = a.createBiquadFilter(), ng = a.createGain(); hp.type = 'highpass'; hp.frequency.value = 2500; ng.gain.value = 0.05 * ENG.vol / 0.6;
    n.buffer = b; n.connect(hp); hp.connect(ng); ng.connect(a.destination); n.start();
  } catch (e) {} }
  eng.gasWas = gas;
}
// HORN (Rory, Dec 17, 2026: "tap on the middle of the steering wheel"; "a tap is one horn, and if you hold down the horn, it should be
// the full horn"): the horn sounds for as long as Y or the HORN button is held (a quick tap = a short honk). Wall-clock based, so it
// works any time, even before the drive starts.
let hornNode = null, hornT0 = 0;
function hornStart() {
  const a = ac(); if (!a || hornNode) return;
  if (a.state === 'suspended') { try { a.resume(); } catch (e) {} }
  try {
    const g = a.createGain(), o1 = a.createOscillator(), o2 = a.createOscillator();
    o1.type = o2.type = 'square'; o1.frequency.value = 554; o2.frequency.value = 440;   // LOUDER (Dec 17): higher, buzzier notes that laptop speakers can play
    g.gain.setValueAtTime(0, a.currentTime); g.gain.linearRampToValueAtTime(0.22, a.currentTime + 0.02);
    o1.connect(g); o2.connect(g); g.connect(a.destination); o1.start(); o2.start();
    hornNode = { g, o1, o2 }; hornT0 = performance.now() / 1000;
  } catch (e) { hornNode = null; }
  const t = document.getElementById('hornPad'); if (t) t.setAttribute('fill', '#ffd21a');
}
function hornStop() {
  const h = hornNode; if (!h) return; hornNode = null;
  const a = ac(), held = performance.now() / 1000 - hornT0, wait = Math.max(0, 0.18 - held);   // a quick tap still gives a short honk
  try { const t0 = a.currentTime + wait; h.g.gain.setValueAtTime(0.22, t0); h.g.gain.linearRampToValueAtTime(0, t0 + 0.04); h.o1.stop(t0 + 0.06); h.o2.stop(t0 + 0.06); } catch (e) {}
  const t = document.getElementById('hornPad'); if (t) setTimeout(() => t.setAttribute('fill', '#e07a10'), wait * 1000);
}
function horn() { hornStart(); setTimeout(hornStop, 180); }   // a one-off honk (act('HORN') from anything without a key-up)

// ---------- the drive ----------
let night = false, rain = false;
function setNight(on) { night = on; applySky(); }
function applySky() {
  const sky = night ? (rain ? 0x080a10 : 0x0b1020) : (rain ? 0x7d8590 : 0x9fc7ea);
  scene.background = new THREE.Color(sky);
  scene.fog = new THREE.Fog(sky, night ? 25 : rain ? 35 : 60, night ? 110 : rain ? 130 : 180);
  hemi.intensity = night ? 0.18 : rain ? 0.9 : 1.4; sun.intensity = night ? 0.05 : rain ? 0.4 : 2.0;
  updateBeams(true);
  $('nightBtn').textContent = night ? 'DAY' : 'NIGHT';
}
// P7: brighter headlights with LOW / HIGH / AUTO beams. MPI Driver's Handbook: dim your high beams at least
// 450 m from oncoming vehicles and 60 m when following. The town is smaller than 450 m and the night fog ends
// before that, so AUTO dims for ANY oncoming car in view ahead on your street, and within 60 m when following.
let HB_CHECK = false;         // the 'HIGH BEAMS NOT DIMMED' mistake: on only at the Road test difficulty (build diff)
let BEAMS = ['low', 'high', 'auto'];   // build diff: Road test = ['low', 'high'] (no AUTO)
const HB_DIM = { oncoming: 450, following: 60 };   // build diff: MPI rule, dim at 450 m oncoming and 60 m following
let highOn = false, beamKey = '';
function beamCars() {      // what needs low beams right now: { car, why } or null
  const f = [Math.sin(P.h), Math.cos(P.h)];
  for (const c of AI.concat(mpOthers())) {          // MP: other players too
    const w = [c.x - P.x, c.z - P.z], along = dot(w, f), lat = Math.abs(w[0] * f[1] - w[1] * f[0]);
    const same = Math.sin(c.h) * f[0] + Math.cos(c.h) * f[1];
    if (along > 0 && along < Math.min(HB_DIM.oncoming, fogFar()) && lat < 9 && same < -0.6) return { car: c, why: 'oncoming' };
    if (along > 0 && along < HB_DIM.following && lat < 3 && same > 0.6) return { car: c, why: 'following' };
  }
  return null;
}
function updateBeams(force) {
  const on = !!P.lights;
  const high = on && (P.beam === 'high' || (P.beam === 'auto' && !beamCars()));
  const key = on + '|' + high + '|' + night;
  highOn = high;
  if (!force && key === beamKey) return;
  beamKey = key;
  if (!on) headlight.intensity = 0;
  else if (!night) { Object.assign(headlight, { intensity: 8, distance: 70, angle: 0.5, penumbra: 0.5 }); hlTarget.position.set(0, 0, 20); }
  else if (high) {         // high beams: long and bright, aimed far down the road
    Object.assign(headlight, { intensity: 900, distance: 190, angle: 0.62, penumbra: 0.55 }); hlTarget.position.set(0, 0.4, 70);
  } else {                 // low beams: aimed down at the road, about 50 m, wide enough for curbs and sidewalks
    Object.assign(headlight, { intensity: 420, distance: 95, angle: 0.7, penumbra: 0.6 }); hlTarget.position.set(0, 0, 26);
  }
  if (night && scene.fog) { scene.fog.near = on ? (high ? 50 : 35) : 25; scene.fog.far = on ? (high ? 170 : 135) : 110; }
}
// P7: high beams left on (not AUTO) when they should be dimmed: one mistake per car, after 2 s to react
function checkBeams(dt) {
  if (!HB_CHECK || !night || !P.lights || P.beam !== 'high') return;
  const b = beamCars();
  if (!b || b.car.hbWarned) return;
  b.car.hbT = (b.car.hbT || 0) + dt;
  if (b.car.hbT > 2) {
    b.car.hbWarned = true;
    mistake('HIGH BEAMS NOT DIMMED', 'Dim your high beams when an oncoming car comes into view (the handbook says at least 450 m away) and when you are within 60 m behind another car. Press B for low beams' + (BEAMS.includes('auto') ? ', or use AUTO.' : '.'));
  }
}

// ==========================================================
// build diff: DIFFICULTY  Learner | Standard | Road test (SETTINGS, beside the PRACTICE | TEST switch)
//   Learner  : as before: AUTO beams allowed, no rain.
//   Standard : rain on about 10% of drives.
//   Road test: rain like Standard; LOW and HIGH beams only and HB_CHECK on (MPI: dim at 450 m oncoming, 60 m
//              following); car body solid (0%) and the see-through menu locked; NO SEATBELT counts in every
//              course; PASS with ROADTEST_PASS_MAX mistakes or fewer; any SERIOUS_MISTAKES = automatic FAIL,
//              but the student may finish the drive. The finish card shows PASS / FAIL, the reason, difficulty and mode.
// Choice kept in localStorage ('rrLevel'); ?level=learner|standard|roadtest in the link wins.
// ==========================================================
const LEVELS = { learner: 'Learner', standard: 'Standard', roadtest: 'Road test' };
const RAIN_CHANCE = { learner: 0, standard: 0.1, roadtest: 0.1 };
const ROADTEST_PASS_MAX = 3;
const SERIOUS_MISTAKES = [          // Road test: any one of these is an automatic FAIL (titles as mistake() gets them)
  'RAN A RED LIGHT', 'RIGHT ON RED WITHOUT A FULL STOP', 'RAN THE STOP SIGN',      // ran a red light or a stop sign
  'CRASH',                                                                          // crash
  'YOU HIT A PERSON', 'HIT A DEER', 'HIT A COW',                                    // hit a person or an animal
  'WRONG WAY IN THE ROUNDABOUT', 'WRONG SIDE OF THE ROAD',                          // wrong way
  "DIDN'T YIELD TO A PERSON WALKING",                                               // didn't yield to a person
  'SPEEDING 20+',                                                                   // speeding by 20 km/h or more (see isSerious)
  'CROSSED THE SOLID LINE',                                                         // passing on a solid line
  'WRONG WAY ON A ONE-WAY STREET', 'LEFT ON RED WITHOUT A FULL STOP',               // build oneway (oneway.js)
];
const SERIOUS_SPEED_OVER = 20, SPEED_TITLES = ['SPEEDING', 'TOO FAST FOR THE ROUNDABOUT'];
let LEVEL = (() => {
  const q = (new URLSearchParams(location.search).get('level') || '').toLowerCase();
  if (LEVELS[q]) return q;
  try { const v = localStorage.getItem('rrLevel'); if (LEVELS[v]) return v; } catch (e) { /* private mode */ }
  return 'learner';
})();
const roadTest = () => LEVEL === 'roadtest';
const beltCounts = () => true;     // build 28 (Rory): "Seatbelt should be worn in all situations": NO SEATBELT counts in every course and difficulty
function speedOver() { return Math.round(Math.abs(P.v) * 3.6) - (P.spLimit || 999); }
function isSerious(title) {
  if (VEH && VEH.serious && VEH.serious.includes(title)) return true;     // build 36 (moto): NO HELMET on a Road test
  if (SPEED_TITLES.includes(title)) return speedOver() >= SERIOUS_SPEED_OVER;
  return SERIOUS_MISTAKES.includes(title);
}
let seeThroughBefore = null;
function applyLevel() {
  const rt = roadTest();
  HB_CHECK = rt;
  BEAMS = rt ? ['low', 'high'] : ['low', 'high', 'auto'];
  if (!BEAMS.includes(P.beam)) P.beam = 'low';
  if (rt) { if (seeThroughBefore === null) seeThroughBefore = carCfg.hoodPct; setBodySeeThrough(0); }
  else if (seeThroughBefore !== null) { setBodySeeThrough(seeThroughBefore); seeThroughBefore = null; }
  const hs = $('hoodSel'); if (hs) { hs.disabled = rt; hs.title = rt ? 'Road test: the car body is solid (0%)' : hs.title.replace(/^Road test.*$/, 'See-through car body (hood and back of the car)'); }
  const ls = $('levelSel'); if (ls) ls.value = LEVEL;
  $('beamBtn').title = rt ? 'Headlight beams: LOW or HIGH (Road test: no AUTO). Dim for oncoming cars and when following. Key B' : 'Headlight beams: LOW, HIGH, or AUTO (dims for other cars). Key B';
  document.body.classList.toggle('rrRoadTest', rt);
  updateBeams(true);
}
function setLevel(l) {
  if (!LEVELS[l]) return;
  LEVEL = l;
  try { localStorage.setItem('rrLevel', l); } catch (e) { /* private mode */ }
  if (!RAIN_CHANCE[l]) rain = false;      // Learner: no rain
  applyLevel(); reset();
  msg('Difficulty: ' + LEVELS[l] + '. New drive.', 2.5);
}
function levelDrive() {             // called by reset(): this drive's weather
  if (RAIN_CHANCE[LEVEL]) rain = Math.random() < RAIN_CHANCE[LEVEL];
}
function levelCard() {              // the finish card: PASS / FAIL (Road test), difficulty and mode
  const v = $('doneVerdict'), n = MISTAKES.length, ser = MISTAKES.filter(m => m.serious);
  $('doneLevel').textContent = 'Difficulty: ' + LEVELS[LEVEL] + ' · Mode: ' + (rrTestMode() ? 'Test' : 'Practice');
  if (!roadTest()) { v.hidden = true; return null; }
  const pass = !ser.length && n <= ROADTEST_PASS_MAX;
  const why = ser.length ? 'Serious mistake: ' + sentence(ser[0].title) + (ser.length > 1 ? ' (and ' + (ser.length - 1) + ' more serious)' : '') + '. A serious mistake is an automatic fail.'
    : n > ROADTEST_PASS_MAX ? n + ' mistakes. To pass you need ' + ROADTEST_PASS_MAX + ' or fewer.'
    : (n ? n + (n === 1 ? ' mistake' : ' mistakes') : 'No mistakes') + ' and no serious mistakes (' + ROADTEST_PASS_MAX + ' or fewer to pass).';
  v.innerHTML = ''; v.append(pass ? 'PASS' : 'FAIL'); const sm = document.createElement('small'); sm.textContent = why; v.append(sm);
  v.className = pass ? 'pass' : 'fail'; v.hidden = false;
  return { pass, why };
}
$('levelSel').addEventListener('change', e => { setLevel(e.target.value); e.target.blur(); });
window.RR_LEVEL = { get level() { return LEVEL; }, set: setLevel, LEVELS, SERIOUS_MISTAKES, ROADTEST_PASS_MAX, RAIN_CHANCE, isSerious, levelCard, get rain() { return rain; }, get BEAMS() { return BEAMS; }, get HB_CHECK() { return HB_CHECK; }, get hoodPct() { return carCfg.hoodPct; }, beltCounts };   // build diff: for testing

// ---------- P2: rain drops on the windshield and the wipers ----------
const rainCv = $('rainCv'), rg = rainCv.getContext('2d');
let drops = [], wipeT = 0, wipeAng = 0;
const WIPE = [null, { pause: 4, sweep: 1.3 }, { pause: 0.5, sweep: 1.2 }, { pause: 0, sweep: 0.75 }];
function stepRain(dt) {
  const W = rainCv.clientWidth, H = rainCv.clientHeight;
  if (rainCv.width !== W || rainCv.height !== H) { rainCv.width = W; rainCv.height = H; }
  if (rain && started && !P.failed && !P.done && !GARAGE.covered) {   // GARAGE: no rain under the parkade roof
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
const overlayOpen = () => !$('mlist').hidden || !$('scen').hidden || !$('fail').hidden || !$('done').hidden;   // P7
function reset() {
  if (mpOn()) return mpReset();       // MP: the town keeps going; only you go back to your start spot
  started = false;          // P7 (QA gps #4): the clock waits for the student after RESET / DRIVE AGAIN
  AI.forEach(removeCar); AI = [];
  PEDS.forEach(p => removeMesh(p.mesh)); PEDS = [];
  WALK.forEach(w => removeMesh(w.mesh)); WALK = [];
  resetPlayer();
  lotWait = null;     // build diff
  crReset();          // P7g: country road (places you there, or clears its traffic)
  fillLot();
  if (P.curb) curbReset();      // build curb: the two parked cars, light traffic, maybe someone walking
  if (P.lot) {          // P5: traffic already on the street, maybe someone walking across the lot
    lotCar(true, rnd(30, 45)); lotCar(false, rnd(50, 80)); lotSpawnT = rnd(2, 5); lotRun = 1;
    if (Math.random() < 0.75 && personHidden(MY_STALL + 22, ROW_S - 7)) spawnWalker(MY_STALL + 22, ROW_S - 7, -1, 0, 45, rnd(3, 10));   // P7: only out of view
  }
  SIG.t0 = now - rnd(0, SIG.cyc);          // P6: the lights start at a random point in their cycle
  $('goalText').innerHTML = SCENARIO === 'curb' ? GOAL_CURB : SCENARIO === 'lot' ? GOAL_LOT_FWD : SCENARIO === 'lotback' ? GOAL_LOT : GOAL_STOPS;   // build curb
  if (SCENARIO === 'country') $('goalText').innerHTML = CR_GOAL;   // P7g
  drops = [];
  placeSchool();
  $('fail').hidden = true; $('done').hidden = true; $('goal').hidden = false;
  msg('');
  levelDrive();   // build diff: Standard / Road test: rain on about 10% of drives
  applySky();   // hotfix Nov 30: headlight beam matches the lights setting after RESET
  // P7: points back to 0, the list cleared, a fresh drive
  if (!(CH && CH.keep)) MISTAKES = [];     // build challenge: a challenge segment keeps the points from the segments before it
  lastMistake = {};
  $('warn').hidden = true; warnT = 0; $('mlist').hidden = true;
  showScore();
  P.plan = null; P.planK = 0; P.homeLeg = false; P.rbWant = null; P.wrong = 0; if (['lot', 'lotback', 'stops', 'curb'].includes(SCENARIO)) planFrom(HOME_B, 3);   // Build 10: the whole route, planned now
  practiceReset();          // P7e: the practice lot (or switch it off for any other scenario)
  paraReset();              // PARA: parallel parking streets (or switch them off)
  narrowReset();            // NARROW: narrow streets (or switch them off)
  garageReset();            // GARAGE: the parking garage (or switch it off)
  hwyReset();               // HWY: multi-lane highway (or switch it off)
  onewayReset();            // build oneway: one-way streets (or switch them off)
  cloverReset();            // CLOVER: cloverleaf interchange (or switch it off)
  cityReset();              // CXL: complex traffic lights / read the lights drill (or switch them off)
  if (CH) CH.afterReset();  // build challenge: put the car where this challenge segment starts (town segments), segment GOAL text
  SAFE = [{ t: now, x: P.x, z: P.z, h: P.h }];      // P7: the first safe spot to go back to
}
// MP: RESET / RESTART / DRIVE AGAIN in a multiplayer drive: a fresh drive for you (points back to 0) from your
// start spot by the traffic lights (or the country road / practice lot on your own). The traffic, the people
// walking, the lights, the school and the parked cars belong to the whole drive and are not touched.
function mpReset() {
  started = false;
  if (!['stops', 'country', 'practice'].includes(SCENARIO)) SCENARIO = 'stops';
  resetPlayer();
  lotWait = null;     // build diff
  crReset();
  const S = MPH.spawnSpot();
  if (SCENARIO === 'stops') Object.assign(P, { x: S.x, z: S.z, h: S.h, lot: false, lotFwd: false, backedOut: true, mpFirst: true });
  $('goalText').innerHTML = SCENARIO === 'country' ? CR_GOAL : SCENARIO === 'stops' && MPH.goal ? MPH.goal() : GOAL_STOPS;
  drops = [];
  $('fail').hidden = true; $('done').hidden = true; $('goal').hidden = false;
  msg(''); applySky();
  MISTAKES = []; lastMistake = {};
  $('warn').hidden = true; warnT = 0; $('mlist').hidden = true;
  showScore();
  P.plan = null; P.planK = 0; P.homeLeg = false; P.rbWant = null; P.wrong = 0;
  if (SCENARIO === 'stops') planFrom(SIG_NODE, S.a);
  if (SCENARIO === 'practice') { P.lot = false; PRACTICE.reset(); } else PRACTICE.stop();
  SAFE = [{ t: now, x: P.x, z: P.z, h: P.h }];
  P.graceT = now + 2.5;               // a moment to get going (the host clears traffic off your spot)
  if (MPH.onReset) MPH.onReset();
}
let msgT = 0;
const GOAL_TOWN = 'follow the GPS through 8 intersections: four-way stops, a traffic light and roundabouts.';
const GOAL_LOT_FWD = 'Pull forward out of your parking spot, leave the lot and merge into traffic, then ' + GOAL_TOWN + '<small>At the exit: stop before the sidewalk, look both ways, signal, and wait for a gap.</small>';
const GOAL_LOT = 'Back out of your parking spot, leave the lot and merge into traffic, then ' + GOAL_TOWN + '<small>Before you back up: tap the rear-view mirror (M) and do a shoulder check (&darr;). Keep looking back while you reverse. Stop before the sidewalk, look both ways, signal, and wait for a gap.</small>';
const GOAL_CURB = 'Pull away from the curb, then ' + GOAL_TOWN + ' The drive ends back where you started.<small>Before you move: SEATBELT (K), check the rear-view mirror (M), shoulder check left (tap LOOK LEFT twice quickly; your head comes back by itself), signal left (Q), and wait for a safe gap. Pull out without touching the car ahead. There are no hand signals in this simulator.</small>';   // build curb (HEADBACK: shoulder check wording)
const GOAL_STOPS = 'Follow the GPS through 8 intersections (four-way stops, a traffic light and roundabouts) without breaking a rule of the road.';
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
  hbTick();   // HEADBACK: the head returns to forward on its own
  sigCancelTick(dt);   // SIGCANCEL: the signal switches itself off after a real turn
  const TL = window.RR_TILT ? window.RR_TILT.step(P, dt, { gravel: SCENARIO === 'country' && crGravel(CRK.ps), auto: P.trans !== 'manual', moto: !!(typeof VEH !== 'undefined' && VEH) }) : null;   // build tilt: tiltdrive.js (also sets P.tilt for the motorcycle)
  if (VEH && VEH.step) {     // build 36 (moto): the vehicle's own physics; looking works the same
    VEH.step(P, dt, { gas: keyGas, brake: keyBrake, clutch: keyClutch, grip: crGrip(), holdOn, rain, tilt: TL && TL.on ? P.tilt : null, sGas: TL ? TL.sGas || 0 : 0, sBrake: TL ? TL.sBrake || 0 : 0 });   // build 36 (moto): tilt = lean / throttle / brake
    P.yaw += ((P.lookDeg || 0) * Math.PI / 180 - P.yaw) * Math.min(1, dt * 10);   // HEADBACK-FAST: head turns faster (was 6)
    return;
  }
  // controls
  const steerKey = (P.keyR ? 1 : 0) - (P.keyL ? 1 : 0);
  const kmhNow = Math.abs(P.v) * 3.6;
  const sg = steerGain(kmhNow);           // P7: speed-sensitive steering
  // build feel (Rory): at highway speed each A / D tap is a SMALL correction (the keys turn the wheel more slowly
  // above 50 km/h: x1 at 50, x0.5 at 80 and up). Touch / mouse dragging is not changed.
  const kbSlow = 1 - 0.5 * Math.max(0, Math.min(1, (kmhNow - 50) / 30));
  const wheelWas = P.wheel;
  if (steerKey) P.kbSteer = true; else if (P.dragging) P.kbSteer = false;
  if (steerKey) P.wheel = Math.max(-450, Math.min(450, P.wheel + steerKey * 320 * (0.4 + 0.6 * sg) * kbSlow * dt));   // slower wheel at speed: small corrections
  else if (!P.dragging) {   // the wheel comes back to centre by itself when moving
    const back = (40 + Math.abs(P.v) * 22 * sg) * (P.kbSteer ? kbSlow : 1) * dt;   // build feel: after a key tap it comes back as gently as the keys turn it
    P.wheel = Math.abs(P.wheel) <= back ? 0 : P.wheel - Math.sign(P.wheel) * back;
  }
  if (TL && TL.on) P.wheel = TL.wheel;   // build tilt: tilt wins over the touch wheel while it's on
  const gas = Math.max(P.gas, keyGas ? 0.7 : 0, TL && TL.on ? TL.gas : 0, TL ? TL.sGas || 0 : 0), brakeK = P.brake || keyBrake ? 1 : Math.max(TL && TL.on ? TL.brake : 0, TL ? TL.sBrake || 0 : 0), brake = brakeK > 0;   // build pd: + the phone THROTTLE SLIDER   // build tilt: proportional tilt gas / brake
  const clutch = P.clutch || keyClutch, g = P.gear, man = P.trans === 'manual';
  // P2: gears. dir = which way the engine pushes; max = top speed in that gear (m/s)
  let drive = 0, creep = 0, dir = g === 'R' ? -1 : 1, max = 1;
  if (man) {
    if (P.stalled && clutch) { P.stalled = false; msg('Engine started', 1.5); }
    if (!clutch && !P.stalled && g !== 'N') {
      max = { R: 4, 1: 7, 2: 12.5, 3: 18, 4: 24 }[g];
      const power = { R: 2.6, 1: 3.4, 2: 2.6, 3: 1.9, 4: 1.4 }[g];
      drive = gas * power * Math.max(0, 1 - (dir * P.v) / max);
      if (g === '4') drive = Math.max(drive, gas * 3.2 * hwyPull(P.v));   // build feel: 4th gear can reach highway speed
      if (g === '1' || g === 'R') creep = 1.7;          // first and reverse idle along at about 6 km/h
      const minV = g === '2' ? 2.5 : g === '3' ? 5 : g === '4' ? 8 : 0;  // too slow for this gear: the engine stalls
      if ((minV && dir * P.v < minV && gas < 0.25) || (!minV && brake && Math.abs(P.v) < 0.5)) stall();
      if (dir * P.v > (g === '4' ? 30 : max) + 0.5) drive -= 2;            // engine braking (build feel: 4th up to 108 km/h)
    }
  } else if (g !== 'P' && g !== 'N') {
    max = { R: 4, D: 22, 3: 18, 2: 12.5, 1: 7 }[g];
    drive = gas * 3.2 * Math.max(0, 1 - (dir * P.v) / max, g === 'D' ? hwyPull(P.v) : 0);   // build feel: D can reach highway speed
    drive *= ENG_PULL[engType()] || 1;   // ENG-PULL (Rory, Dec 17, 2026: "it might be a little more snappy"): 4-cylinder 0.85, V6 1, V8 1.2
    creep = g === 'R' ? 1.0 : 1.4;                       // an automatic creeps unless you hold the brake
    if (dir * P.v > (g === 'D' ? 30 : max) + 0.5) drive -= 1.5;
  }
  let acc = dir * drive - Math.sign(P.v) * (0.15 + 0.002 * P.v * P.v);
  if (creep && !P.stalled && !brake && gas === 0 && dir * P.v < creep) acc += dir * 0.9;
  // P5: speed hold: let go of the gas above about 15 km/h and the car holds that speed.
  // build feel (Rory: "sticky gas", not cruise): the held speed slowly bleeds off (about 1.5 km/h every 4 s).
  // Tap the gas: it speeds up and holds the new speed. Tap the BRAKE: it slows, then holds the new lower speed
  // when you let go. A long brake (over 2.5 s) or braking below 15 km/h (to a stop) ends the hold.
  const gasOn = gas > 0.02, fwdGear = !man ? ['D', '3', '2', '1'].includes(g) : !['N', 'R'].includes(g) && !clutch;
  if (!holdOn || P.stalled || !fwdGear) { P.hold = 0; P.wasGas = gasOn; P.brakeT = 0; P.holdB = false; }
  else if (brake) {
    if (!P.brakeT) P.holdB = !!(P.hold || P.cruise || P.wasGas);   // was the hold (or the gas) on when the brake went on?
    P.brakeT = (P.brakeT || 0) + dt; P.hold = 0; P.wasGas = false;
    if (P.brakeT > 2.5) P.holdB = false;                             // a long brake: the hold is over
  }
  else if (P.brakeT) { P.brakeT = 0; if (P.holdB && P.v > 4) P.hold = P.v; P.holdB = false; }   // brake let go: hold the new speed
  else if (gasOn) { P.hold = 0; P.wasGas = true; }
  else if (P.wasGas) { P.wasGas = false; if (P.v > 4) P.hold = P.v; }
  if (P.hold && !gasOn && !brake) {
    P.hold -= HOLD_BLEED * dt;
    if (P.hold < 4) P.hold = 0;                                      // below 15 km/h it lets go (coast)
    else acc = Math.max(-1.5, Math.min(2, (P.hold - P.v) * 1.5));
  }
  // build 28 (Rory): CRUISE: set it once you're up to speed; the car keeps that speed. Gas to go faster (back to the set speed when you let go).
  // Any brake (or a stall, Park, Neutral, Reverse) turns cruise OFF.
  if (P.cruise && (brake || P.stalled || !fwdGear)) { P.cruise = 0; msg('Cruise off', 1.2); }
  if (P.cruise && !gasOn) { acc = Math.max(-1.5, Math.min(2, (P.cruise - P.v) * 1.5)); if (P.hold) P.hold = P.v; }   // build feel: cruise off with J -> the speed hold carries on from here
  if (brake) acc = -Math.sign(P.v) * 7.5 * crGrip() * brakeK;   // P7g: less grip on gravel (build tilt: * brakeK, 1 for the button / key)
  if (!man && g === 'P') acc = -Math.sign(P.v) * 8;     // park holds the car
  const nv = P.v + acc * dt;
  P.v = (P.v !== 0 && Math.sign(nv) !== Math.sign(P.v) && !(drive > 0 && Math.sign(nv) === dir)) ? 0 : nv;
  if (Math.abs(P.v) < 0.02 && (brake || (!creep && !drive) || P.stalled)) P.v = 0;
  const delta = (P.wheel / 15) * Math.PI / 180;       // road wheels
  // P7: bicycle model: the car pivots about its REAR AXLE (the back wheels follow inside the front ones),
  // not about its middle. P.x / P.z stay the middle of the car; the rear axle is 'rb' behind it.
  const sz = CARS[carCfg.size] || CARS.medium, rb = sz.half - sz.rearOH;
  let rx = P.x - Math.sin(P.h) * rb, rz = P.z - Math.cos(P.h) * rb;
  rx += Math.sin(P.h) * P.v * dt; rz += Math.cos(P.h) * P.v * dt;
  const yrCmd = (P.v / sz.wb) * Math.tan(delta) * sg;   // P7: the same wheel turns the car less at speed (yaw rate, + = right)
  P.h -= feelYaw(yrCmd, (P.wheel - wheelWas) / Math.max(dt, 1e-4), dt) * dt;   // build feel: road crown + wind at speed, loose gravel
  P.x = rx + Math.sin(P.h) * rb; P.z = rz + Math.cos(P.h) * rb;
  if (P.slipV) { P.x += -Math.cos(P.h) * P.slipV * dt; P.z += Math.sin(P.h) * P.slipV * dt; }   // build feel: gravel side-slip (+ = to the right)
  // looking: smooth turn of the head (±1 = look left/right, ±2 = shoulder check)
  const want = (P.lookDeg || 0) * Math.PI / 180;     // build 21 (Rory): each LOOK tap turns the head 45°, up to 180° each way
  P.yaw += (want - P.yaw) * Math.min(1, dt * 10);   // HEADBACK-FAST: head turns faster (was 6)
}

// ---------- build feel (Rory, after trying the country road) ----------
// 1. HIGHWAY KEYS: A / D turn the wheel half as fast at 80 km/h (kbSlow in stepPlayer), so a tap is a small
//    correction. At speed the car slowly wanders: a road-crown pull to the right plus a light, smooth, gusty
//    wind (sums of slow sine waves: no sudden jerks). Nothing below 55 km/h; full at 80 km/h.
// 2. STICKY GAS: the speed hold bleeds off HOLD_BLEED; the brake slows and then holds (stepPlayer).
// 3. GRAVEL: the car's yaw rate follows the steering through an UNDER-DAMPED spring (it lags, then overshoots),
//    looser the faster you go, with a random side-slip wobble that grows with speed, steering and jerky wheel
//    moves. Pavement: the car turns exactly as the wheel says (as before).
const HOLD_BLEED = 0.1;                 // m/s per second = 0.36 km/h per second (about 1.5 km/h every 4 s)
const FEEL = { crown: 0.0005, wind: 0.0012, gwn: 3.6, gz0: 0.55, gz1: 0.3, slip: 0.3, on: true };
function feelDrift(kmh) {              // yaw-rate push (rad/s, + = to the right) from the crown and the wind
  const k = Math.max(0, Math.min(1, (kmh - 55) / 25)) * Math.min(1.25, kmh / 80);
  if (!k || !FEEL.on) return 0;
  const t = now + (P.windPh || 0);
  const gust = 0.55 * Math.sin(t * 0.37) + 0.3 * Math.sin(t * 0.83 + 1.7) + 0.15 * Math.sin(t * 1.61 + 4.1);
  const from = Math.sin(t * 0.045 + 0.6) >= -0.35 ? 1 : -1;           // the wind blows from one side for a minute or more (1 = pushes you right)
  return k * (FEEL.crown + FEEL.wind * (0.45 + gust) * from);
}
function feelYaw(yrCmd, wheelRate, dt) {
  const kmh = Math.abs(P.v) * 3.6, drift = feelDrift(kmh) * Math.sign(P.v || 1);
  const grip = crGrip();
  if (grip >= 1 || !FEEL.on || Math.abs(P.v) < 0.5) { P.yr = yrCmd + drift; P.yrd = 0; P.slipV = 0; P.gn = 0; return P.yr; }
  // gravel: under-damped yaw. zeta 0.5 (crawling) down to 0.22 at 60 km/h and looser above
  const u = Math.max(0, kmh - 20) / 40, zeta = Math.max(0.15, FEEL.gz0 - (FEEL.gz0 - FEEL.gz1) * u), wn = FEEL.gwn;
  // the random wobble: a smooth random signal, bigger with speed, steering and jerky wheel moves
  const sp = Math.min(2.5, (kmh / 60) ** 2), exc = sp * (0.4 + Math.abs(yrCmd) * 3 + Math.min(4, Math.abs(wheelRate) / 200));
  P.gn = Math.max(-0.25, Math.min(0.25, (P.gn || 0) + (-(P.gn || 0) * 1.2 * dt + (Math.random() - 0.5) * 0.9 * Math.sqrt(dt) * exc * 0.06)));
  const yr = P.yr === undefined ? yrCmd : P.yr;
  P.yrd = (P.yrd || 0) + (wn * wn * (yrCmd + P.gn - yr) - 2 * zeta * wn * (P.yrd || 0)) * dt;
  P.yr = Math.max(-1.2, Math.min(1.2, yr + P.yrd * dt));
  // side-slip: the back steps out a little when the yaw rate runs ahead of the steering (+ the wobble)
  const slipT = FEEL.slip * sp * ((P.yr - yrCmd) * 4 + P.gn * 6) * Math.abs(P.v) / 16.7;
  P.slipV = Math.max(-2, Math.min(2, (P.slipV || 0) + (slipT - (P.slipV || 0)) * Math.min(1, dt * 3)));
  return P.yr + drift;
}
// build feel: an automatic in D (and a manual in 4th) can pull up to highway speed. Below 55 km/h the old
// curve is stronger, so town driving is the same. Top speed: about 90 km/h with the W key, about 95 floored.
function hwyPull(v) { return 0.75 * Math.max(0, Math.min(1, (v - 13) / 5)) * Math.max(0, Math.min(1, (30 - v) / 6)); }
window.ROAD_FEEL = { FEEL, feelDrift, hwyPull, HOLD_BLEED };   // for testing
// ---------- end build feel ----------
// P7: how much the wheel turns the car: full up to 15 km/h, about half at 50, about a third at 70 and up
function steerGain(kmh) {
  if (kmh <= 15) return 1;
  if (kmh <= 50) return 1 - 0.35 * (kmh - 15) / 35;   // STEER-QUICKER (Rory, Dec 17, 2026: "slow to answer" at speed): was 1 -> 0.5
  if (kmh <= 70) return 0.65 - 0.15 * (kmh - 50) / 20; // was 0.5 -> 0.33
  return 0.5;                                          // was 0.33
}
function stall() {
  P.stalled = true; P.v = Math.abs(P.v) < 1 ? 0 : P.v;
  msg('STALLED', 2.5); beep(90, 0, 0.35, 0.15, 'sawtooth');
}
const AUTO_GEARS = ['P', 'R', 'N', 'D', '3', '2', '1'], MAN_GEARS = ['R', 'N', '1', '2', '3', '4'];
function shift(g) {
  if (VEH && VEH.shift) return VEH.shift(g);     // build 36 (moto)
  const list = P.trans === 'manual' ? MAN_GEARS : AUTO_GEARS;
  if (!list.includes(g) || g === P.gear) return;
  const wrongWay = (g === 'R' && P.v > 0.5) || (g !== 'R' && g !== 'N' && g !== 'P' && P.v < -0.5) || (g === 'P' && Math.abs(P.v) > 0.5);
  if (P.trans === 'manual') {
    if (!(P.clutch || keyClutch) || wrongWay) { beep(140, 0, 0.3, 0.12, 'sawtooth'); msg('GRIND!', 1.5); return; }
  } else if (wrongWay) { msg('Stop before shifting into ' + g, 2); return; }
  else if (P.gear === 'P' && !(P.brake || keyBrake || (P.tilt && P.tilt.fwd < -0.1) || pdBraking())) { msg('Hold the brake to shift out of Park', 2.5); return; }   // P4 (build tilt: tilt back = holding the brake)
  P.gear = g;
}
function shiftStep(k) {
  if (VEH && VEH.shiftStep) return VEH.shiftStep(k);     // build 36 (moto)
  const list = P.trans === 'manual' ? MAN_GEARS : AUTO_GEARS;
  const i = list.indexOf(P.gear);
  shift(list[Math.max(0, Math.min(list.length - 1, i + k))]);
}

const rbDist = () => { const n = nearRb(P.x, P.z); return Math.hypot(P.x - n.x, P.z - n.z); };   // P7b: the closest roundabout
const curLimit = () => SCENARIO === 'country' ? crLimit() : P.lot ? LOT_LIMIT : rbDist() < RB.zone ? RB_LIMIT : inSchool(P.x, P.z) ? SCHOOL_LIMIT : LIMIT;   // P7g: country road limit
function checkRules(dt) {
  if (P.failed || P.done) return;
  if (!P.curb && !P.belt && !P.beltWarned && Math.abs(P.v) > 1 / 3.6 && beltCounts()) {     // build diff: NO SEATBELT in every course on a Road test (the curb course checks it in stepCurb)
    P.beltWarned = true;
    mistake('NO SEATBELT', 'Buckle up (SEATBELT, or K) before the car moves. In Manitoba every driver and passenger must wear a seatbelt.');
  }
  if (SCENARIO === 'country' && crRules(dt)) return;   // P7g: country road rules first
  const f = [Math.sin(P.h), Math.cos(P.h)], r = [-f[1], f[0]];
  // curb (P7: counted once, then the car is put back on the road)
  for (const [lx, lz] of [[CAR_HW, CAR_HALF_P], [-CAR_HW, CAR_HALF_P], [CAR_HW, -CAR_HALF_P], [-CAR_HW, -CAR_HALF_P]]) {
    const x = P.x + f[0] * lz - r[0] * lx, z = P.z + f[1] * lz - r[1] * lx;
    if (!onRoad(x, z)) {
      const rn = nearRb(x, z), rr = Math.hypot(x - rn.x, z - rn.z), rlat = Math.min(Math.abs(x - rn.x), Math.abs(z - rn.z));   // P7b
      if (rr < RB.r0) mistake('DROVE ONTO THE ROUNDABOUT ISLAND', 'Go around the centre island counter-clockwise: keep it on your left and stay in the circle.');
      else if (rr < RB.s1 + 1 && rlat < 1) mistake('HIT THE SPLITTER ISLAND', 'Stay to the right of the raised island in the middle of the street.');
      else mistake('HIT THE CURB', 'Your car left the road. Steer to stay in your lane.');
      return putBack();
    }
  }
  // wrong side, between intersections
  if (P.v > 1 && now - P.mergeAt > 4 && wrongSide(P.x, P.z, P.h)) {
    mistake('WRONG SIDE OF THE ROAD', 'In Canada you drive on the right side of the street.');
    return putBack();
  }
  // speed
  const limit = curLimit();
  const rbz = !P.lot && rbDist() < RB.zone;
  if (Math.round(Math.abs(P.v) * 3.6) > limit + 3) {       // P7 (QA physics): the speed shown on the dash
    P.overSpeedT += dt; P.spLimit = limit;   // build diff: for 'speeding by 20 km/h or more'
    if (P.overSpeedT > 1.5) { P.overSpeedT = 0; mistake(rbz ? 'TOO FAST FOR THE ROUNDABOUT' : 'SPEEDING', rbz ? 'Slow down to 30 km/h before you get to a roundabout, and keep it slow while you go around.' : 'The limit here is ' + limit + ' km/h' + (limit === SCHOOL_LIMIT ? ' (school zone).' : P.lot ? ' (parking lot).' : '.')); }
  } else P.overSpeedT = 0;
  // P2: driving in the rain with the windshield covered
  if (rain && P.wiper === 0 && drops.length > 260 && Math.abs(P.v) > 2) { P.blindT += dt;   // hotfix Nov 30: wipers on = never 'couldn't see' (blades can't reach the corners)
    if (P.blindT > 5) { P.blindT = 0; mistake("COULDN'T SEE THE ROAD", 'Rain covered your windshield. Turn on your wipers when it rains.'); } }
  else P.blindT = 0;
  // P3: headlights must be on at night
  if (night && !P.lights && Math.abs(P.v) > 1) { P.darkT += dt; if (P.darkT > 4) { P.darkT = 0; mistake('NO HEADLIGHTS', 'At night, turn your headlights on before you drive.'); } }
  else P.darkT = 0;
  // crashes (P7: not during the short grace period after the car is put back)
  if (now >= P.graceT) {
    const myC = [[P.x + f[0] * 1.1, P.z + f[1] * 1.1], [P.x - f[0] * 1.1, P.z - f[1] * 1.1]];
    if (AI.some(carOverlap(P.x, P.z, P.h, P.curb && !P.curbOut ? 1.8 : 1.95)) || PARKED.some(carOverlap(P.x, P.z, P.h, 1.95))) { mistake('CRASH', 'You hit another car.'); return putBack(); }   // build curb: at the curb, a car going by in the lane is not touching you
    const hitD = mpOthers().find(carOverlap(P.x, P.z, P.h, 1.95));       // MP: touching another player = a crash for both drivers
    if (hitD) { if (MPH.crash) MPH.crash(hitD); mistake('CRASH', 'You hit ' + (hitD.name || 'another player') + "'s car. A crash between two players counts for both drivers."); return putBack(); }
    for (const w of WALK) for (const [ax, az] of myC) if (w.t >= 0 && Math.hypot(ax - w.x, az - w.z) < 1.3 && hitIsMine(w.x, w.z)) {
      mistake('YOU HIT A PERSON', 'Watch for people walking, and look where the car is going, forward or backward.'); return putBack();
    }
    for (const p of PEDS) for (const [ax, az] of myC) if (Math.hypot(ax - p.x, az - p.z) < 1.3 && hitIsMine(p.x, p.z)) {
      mistake('YOU HIT A PERSON', 'People walking in a crosswalk always go first.'); return putBack();
    }
  }
  // driving at someone in a crosswalk (P7: once for each person)
  for (const p of PEDS) {
    const zr = p.node.round ? 24 : 14;
    if (!p.warned && pedInRoad(p) && P.v > 0.8 && Math.abs(P.x - p.node.x) < zr && Math.abs(P.z - p.node.z) < zr) {
      const w = [p.x - P.x, p.z - P.z], ahead = dot(w, f), lat = Math.abs(dot(w, r));
      if (ahead > 0 && ahead < 6.5 && lat < 2.2) { p.warned = true; mistake("DIDN'T YIELD TO A PERSON WALKING", 'Wait until people are out of your way before you go.'); }
    }
  }
  saveSafe();          // P7: remember this spot if it is a good one to come back to
}

// SIGCANCEL (Rory): the turn signal cancels itself like a real car. Once the car has turned about SIG_TURN that way
// (heading measured from when the signal went on, or from the last time the car straightened / turned the other way)
// and then drives straight (wheel near centre, heading steady) for SIG_STEADY s, the signal goes off. A lane change or a
// small curve never reaches SIG_TURN, so the driver cancels that by hand. Not inside an intersection or roundabout
// (leaveNode cancels there, after the rules have read the signal), not while backing up, not on a motorcycle.
const SIG_TURN = 60 * Math.PI / 180;   // SIGCANCEL: turned this much toward the signal = a real turn
const SIG_STEADY = 0.7;                // SIGCANCEL: seconds of straight driving after the turn before it cancels
const SC = { sig: 0, ref: 0, armed: false, steady: 0, lastH: 0 };   // SIGCANCEL
function sigCancelTick(dt) {           // SIGCANCEL: called each step from stepPlayer
  const rate = dt > 0 ? Math.abs(wrapA(P.h - SC.lastH)) / dt : 0; SC.lastH = P.h;
  if (!P.signal || (VEH && VEH.manualSignals)) { SC.sig = 0; return; }
  if (P.signal !== SC.sig) { SC.sig = P.signal; SC.ref = P.h; SC.armed = false; SC.steady = 0; }
  if (P.v < -0.1) { SC.ref = P.h; SC.armed = false; return; }        // backing up: start again
  const turned = -wrapA(P.h - SC.ref) * P.signal;                    // + = toward the signal (right turn makes P.h smaller)
  if (turned < 0) { SC.ref = P.h; SC.armed = false; }                // turned the other way: measure from here
  if (turned >= SIG_TURN) SC.armed = true;
  if (!SC.armed || P.inNode) { SC.steady = 0; return; }
  SC.steady = Math.abs(P.wheel) < 60 && rate < 0.07 && P.v > 0.5 ? SC.steady + dt : 0;
  if (SC.steady >= SIG_STEADY) { P.signal = 0; SC.sig = 0; SC.armed = false; }
}
function leaveNode(n, turn) {
  if ((turn !== 'S' || n.round) && !(VEH && VEH.manualSignals)) P.signal = 0;             // the signal cancels itself after the turn (build 36 moto: a motorcycle's doesn't)
  P.stops++;
  if (n.sig) P.visSig = true;
  if (n.round) { P.visRb = true; if (P.rbVis) P.rbVis.add(n.id); if (P.rbLeft) P.rbLeft = P.rbLeft.filter(q => q !== n); }   // P7b
  if (P.gps && turn !== P.gps) {        // P7b: count wrong turns; a wrong turn into a dead end says to turn around
    P.wrong = (P.wrong || 0) + 1;
    const e = turn === 'U' ? [-DIRS[P.a][0], -DIRS[P.a][1]] : exitDir(DIRS[P.a], turn);
    msg(exitNode(n, e) ? 'Wrong turn: recalculating...' : 'Wrong turn: dead end. Turn around in the circle at the end of the street', 4);
  }
  const st = planStep();
  if (st && st.n === n && st.t === turn) {
    P.planK++;
    if (P.planK >= P.plan.length) { P.homeLeg = { n, e: exitDir(DIRS[st.a], turn) }; msg('Last turn done! Drive back to the start.', 3); }
  } else if (st) P.plan = null;                       // wrong way: a new plan at the next intersection
  P.inNode = null; P.node = null; P.gps = null;
  if (!P.plan && !P.homeLeg && P.stops >= STOPS_TO_FINISH + 12) finish();    // safety net
}
function stepIntersections(dt) {
  if (P.failed || P.done) return;
  homeLegCheck();
  // leaving an intersection
  if (P.inNode) {
    const n = P.inNode;
    if (n.round) return stepRoundabout(dt);
    if (n.sig && P.signalAtLine < 0 && !P.ltChecked && wrapA(P.h - P.entryH) > 0.45) {      // P6: cutting across for a left turn
      P.ltChecked = true;
      if (oncomingFor(n, P.a, 2.5, null)) mistake('TURNED LEFT IN FRONT OF ONCOMING TRAFFIC', 'On a green light, a left turn waits for oncoming cars to go by (you may wait in the intersection). Turn when there is a safe gap, even if the light turns amber or red.');
    }
    if (Math.hypot(P.x - n.x, P.z - n.z) > 15) {
      const dh = wrapA(P.h - P.entryH);
      const turn = dh > Math.PI / 4 ? 'L' : dh < -Math.PI / 4 ? 'R' : 'S';
      const want = turn === 'L' ? -1 : turn === 'R' ? 1 : 0;
      // P7: each of these counts once for this intersection, then the drive goes on
      if (n.sig && P.entryLight === 'R' && turn !== 'R' && !P.redRan) mistake('RAN A RED LIGHT', 'Red means stop behind the stop line and wait for the green light.');
      if (P.signalAtLine !== want) {
        if (turn === 'S') mistake('SIGNAL ON BUT WENT STRAIGHT', 'Your signal told the other drivers you were turning. Only signal for a turn.');
        else mistake('NO ' + (turn === 'L' ? 'LEFT' : 'RIGHT') + ' SIGNAL', n.sig ? 'Signal before you turn, as you come up to the lights.' : 'Signal before you turn, while you wait at the stop line.');
      }
      leaveNode(n, turn);
    }
    return;
  }
  const nx = findNext();
  if (!nx) { P.node = null; return; }
  if (nx.n !== P.node) {      // a new intersection ahead
    Object.assign(P, { node: nx.n, a: nx.a, s: nx.s, stoppedAtLine: false, stoppedOverLine: false, stoppedBack: false, arr: null, arrEff: null, lookedL: false, lookedR: false, okT: 0 });
    P.gps = chooseGps(nx.n, nx.a);
    if (nx.n.sig) { P.sigPrev = lightFor(nx.a); P.ambD = nx.s - CAR_HALF_P - LINE; P.ambV = P.v; }
    prepareNode(nx.n);
  }
  const prevFront = P.s - CAR_HALF_P;
  P.s = nx.s;
  const front = P.s - CAR_HALF_P;
  if (P.node.round) return approachRoundabout(prevFront, front);
  if (P.node.sig) return approachSignal(prevFront, front);
  // stopping at the line
  if (Math.abs(P.v) < 0.15 && front > LINE + 3.5 && front < LINE + 25) P.stoppedBack = true;     // P7: stopped, but too far back
  if (Math.abs(P.v) < 0.15 && front <= LINE + 3.5 && front >= LINE - 0.6) {
    if (!P.stoppedAtLine) { P.stoppedAtLine = true; P.arr = now; P.arrEff = now; }
  }
  if (Math.abs(P.v) < 0.15 && front < LINE - 0.6 && front > LINE - 1.5 && !P.stoppedAtLine) {
    mistake('STOPPED PAST THE STOP LINE', 'Stop with the front of your car behind the white line.');
    P.stoppedAtLine = true; P.arr = now; P.arrEff = now;     // P7: it still counts as your stop (no second mistake for 'ran the stop sign')
  }
  // looking both ways while stopped
  if (Math.abs(P.v) < 0.5 && front < LINE + 8) {
    if (P.yaw > 0.7) P.lookedL = true;
    if (P.yaw < -0.7) P.lookedR = true;
  }
  // took too long: the other drivers go first
  if (P.stoppedAtLine) {
    const me = { who: P, a: P.a, turn: P.signal < 0 ? 'L' : P.signal > 0 ? 'R' : 'S', arr: P.arrEff };
    if (!blockReason(me, P.node) && Math.abs(P.v) < 0.1) { P.okT += dt; if (P.okT > 15) { P.arrEff = now; P.okT = 0; msg('You waited a long time, so the other drivers may go first now. Check whose turn it is.', 5); } }   // hotfix Nov 30: was 6 s (too short for students)
    if (Math.abs(P.v) >= 0.1) P.okT = 0;
  }
  // crossing the line into the intersection
  if (prevFront >= LINE - 1.5 && front < LINE - 1.5) {     // front of the car reaches the crosswalk
    // P7: the first rule broken here counts (once); you go into the intersection either way
    if (!P.stoppedAtLine && P.stoppedBack) mistake('STOPPED TOO FAR BACK', 'You stopped, but too far before the white line (or behind another car). Creep forward and stop again with your front bumper at the line.');
    else if (!P.stoppedAtLine) mistake('RAN THE STOP SIGN', 'Come to a full stop (0 km/h) at the stop line every time.');
    else if (!(P.lookedL && P.lookedR)) mistake("DIDN'T LOOK BOTH WAYS", 'While you are stopped, look left and look right before you go.');
    else {
      const me = { who: P, a: P.a, turn: P.signal < 0 ? 'L' : P.signal > 0 ? 'R' : 'S', arr: P.arr };     // P7 (QA four-way #1): judged by your real stop time
      const why = blockReason(me, P.node);
      if (why === 'box') mistake('THE INTERSECTION WAS NOT CLEAR', 'Wait until the other car is all the way through.');
      else if (why === 'ped') mistake("DIDN'T YIELD TO A PERSON WALKING", 'People in the crosswalk go first.');
      else if (why === 'turn') mistake('NOT YOUR TURN', turnWhy(me, P.node));
    }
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
  if (L !== 'G' && Math.abs(P.v) < 0.15 && front < LINE - 0.6 && front > LINE - 1.5 && !P.stoppedAtLine && !P.stoppedOverLine) {
    mistake('STOPPED PAST THE STOP LINE', 'At a red or amber light, stop with the front of your car behind the white stop line.');
    P.stoppedAtLine = true; P.arr = now;             // P7: counted once
  }
  if (Math.abs(P.v) < 0.5 && front < LINE + 8) {
    if (P.yaw > 0.7) P.lookedL = true;
    if (P.yaw < -0.7) P.lookedR = true;
  }
  if (prevFront >= LINE - 1.5 && front < LINE - 1.5) {
    const t = pTurn();
    P.redRan = false;
    // P7: the first rule broken here counts (once); you go into the intersection either way
    if (L === 'R') {
      if (t !== 'R') { P.redRan = mistake('RAN A RED LIGHT', 'Red means stop behind the stop line and wait for the green light.') || true; }
      else if (!P.stoppedAtLine) mistake('RIGHT ON RED WITHOUT A FULL STOP', 'You may turn right on a red light only after a full stop at the stop line, and only when it is clear.');
      else if (!(P.lookedL && P.lookedR)) mistake("DIDN'T LOOK BOTH WAYS", 'Before you turn right on a red light, look left and right while you are stopped.');
      else if (redRightBlocked(n, P.a, P) === 'car') mistake("DIDN'T YIELD ON A RIGHT TURN ON RED", 'On a red light you go only when it is clear. Cars with the green light go first.');
    } else if (L === 'Y') {
      const sd = P.ambV * 0.75 + P.ambV * P.ambV / 9;        // reaction time + a firm, normal stop (4.5 m/s2)
      if (P.ambV < 1 || P.ambD > sd + 6) mistake('WENT THROUGH ON AMBER', 'Amber means stop if you can do it safely. You had room to stop at the line, so you should have stopped.');
    } else if (sigBoxBusy(n, P.a, t, P)) mistake('THE INTERSECTION WAS NOT CLEAR', 'Even on a green light, wait for cars that are still in the intersection.');
    if (pedBlocks(n, [P.a])) mistake("DIDN'T YIELD TO A PERSON WALKING", 'People in the crosswalk go first, even when your light is green.');
    P.inNode = n; P.entryH = P.h; P.signalAtLine = P.signal; P.entryLight = L; P.ltChecked = false;
  }
}
// P6: coming up to the roundabout: slow down, look left, yield at the line
function approachRoundabout(prevFront, front) {
  const n = P.node;
  if (front < RB.yl + 24 && P.yaw > 0.7) P.lookedL = true;
  if (prevFront >= RB.cw - 1.2 && front < RB.cw - 1.2 && P.v > 0.3 && pedBlocks(n, [P.a])) mistake("DIDN'T YIELD TO A PERSON WALKING", 'Stop for people in the crosswalk before the roundabout.');
  if (prevFront >= RB.yl - 0.6 && front < RB.yl - 0.6) {      // P7b: 0.6 m past the teeth is still 'at the line'
    P.rbCutChk = true;
    if (!P.lookedL) mistake("DIDN'T LOOK LEFT", 'Before you go into a roundabout, look left for cars already going around.');
    else if (rbBlocked(P, P.a, n, true) || rbCutIn(n, P.a, 2)) { P.rbCutChk = false; mistake("DIDN'T YIELD AT THE ROUNDABOUT", 'Cars already in the roundabout (coming from your left) go first. Slow down and wait at the yield line for a gap.'); }
    P.inNode = n; P.entryH = P.h; P.signalAtLine = P.signal; P.rbStopT = 0; P.rbSigT = P.signal > 0 ? now : -99;
  }
}
// P6: going round
function stepRoundabout(dt) {
  const n = P.inNode, dx = P.x - n.x, dz = P.z - n.z, r = Math.hypot(dx, dz), th = angOf(dx, dz);
  const f = [Math.sin(P.h), Math.cos(P.h)];
  if (P.signal > 0) P.rbSigT = now;
  if (P.rbCutChk && r < RB.r1 - 0.5) P.rbCutChk = false;   // P7b: joined the circle
  if (P.rbCutChk && P.v > 1 && rbCutIn(n, P.a, 1.2)) { P.rbCutChk = false; mistake("DIDN'T YIELD AT THE ROUNDABOUT", 'You pulled out in front of a car already going around. Wait at the yield line until there is a gap.'); }
  if (r < RB.r1 + 0.3 && P.v > 1 && dot(f, rbTan(th)) < -0.4) {
    mistake('WRONG WAY IN THE ROUNDABOUT', 'Traffic goes around a roundabout counter-clockwise. Turn right as you go in and keep the island on your left.');
    return putBack();                                   // P7: back to where you were going the right way
  }
  if (r < RB.r1 && Math.abs(P.v) < 0.3) {
    const needed = AI.concat(mpOthers()).some(c => Math.hypot(c.x - P.x, c.z - P.z) < 11) || PEDS.some(p => p.node === n && pedInRoad(p) && Math.hypot(p.x - P.x, p.z - P.z) < 14);
    if (!needed) { P.rbStopT += dt; if (P.rbStopT > 3) { P.rbStopT = 0; mistake('STOPPED IN THE ROUNDABOUT', 'Once you are in a roundabout you have the right-of-way. Keep moving slowly. Stop only to avoid a crash or for people walking.'); } }
  } else P.rbStopT = 0;
  if (r > 14 && dot(f, [dx / r, dz / r]) > 0.75) {         // driving out along one of the streets
    const e = Math.abs(dx) > Math.abs(dz) ? [Math.sign(dx), 0] : [0, Math.sign(dz)];
    const k = Math.round(wrap2(angOf(e[0], e[1]) - legAng(P.a)) / (Math.PI / 2)) % 4;
    const turn = ['U', 'R', 'S', 'L'][k];
    if (P.signal <= 0 && now - P.rbSigT > 1.0) mistake('NO RIGHT SIGNAL BEFORE YOUR EXIT', 'Signal right before you leave a roundabout, so drivers waiting to go in know you are getting off.');
    leaveNode(n, turn);
  }
}

// P6: two cars at the roundabout at once: the one on the right goes first (so a car on your left waits for you)
function rbYieldToPlayer(c, n) {
  if (mpOthers().some(D => rbYieldTo(c, n, D, CAR_HALF))) return true;     // MP: another player on the right, at the line
  if (P.node !== n || P.inNode || c.waitT > 5) return false;
  if (Math.abs(wrapA(legAng(P.a) - legAng(c.a) - Math.PI / 2)) > 0.1) return false;
  const front = P.s - CAR_HALF_P - RB.yl;
  return front < 4 && front > -1;
}
function rbYieldTo(c, n, D, half) {     // MP: the same check for another player
  if (D.node !== n || D.inNode || c.waitT > 5) return false;
  if (Math.abs(wrapA(legAng(D.a) - legAng(c.a) - Math.PI / 2)) > 0.1) return false;
  const front = D.s - half - RB.yl;
  return front < 4 && front > -1;
}
const inRing = (x, z) => RB_NODES.some(n => Math.hypot(x - n.x, z - n.z) < RB.r1 + 0.8);
// ---------- Build 20 (Rory: 'NPCs sometimes don't go around the car') ----------
// AI cars and the student's car: they never drive into it (they stop 2-4 m behind). If the student is
// stopped or crawling in their lane in the middle of a block for 3 s, they signal, swing out round it
// when the other lane is clear, and pull back in. Never in an intersection, a roundabout, near a
// crosswalk or with a car coming; then they wait. A car only partly in the lane gets nudged round if
// there is room in the lane. None of this ever counts as a mistake for the student.
const PASS = { gap: 2.15, clear: 2.8, wait: 3, nodeD: 22, maxOff: -(2 * LANE + 0.8), slow: 1.0, back: 2.45 };
function pBodyPts(D) {         // points along the middle of the student's car, bumper to bumper (MP: or another player's, D)
  const P = D || YOU, half = D && D !== YOU ? CAR_HALF : CAR_HALF_P;
  const f = [Math.sin(P.h), Math.cos(P.h)], out = [];
  for (let q = 0; q <= 6; q++) { const k = -half + half * q / 3; out.push([P.x + f[0] * k, P.z + f[1] * k]); }
  return out;
}
// MP: which player's car this AI car watches and may go round (single player: always you)
function passTarget(c) {
  const O = mpOthers();
  if (!O.length) return YOU;
  const f = [Math.sin(c.h), Math.cos(c.h)];
  let best = YOU, bestA = 1e9;
  for (const D of [YOU].concat(O)) {
    const w = [D.x - c.x, D.z - c.z], al = dot(w, f), lt = Math.abs(w[0] * f[1] - w[1] * f[0]);
    const score = al > -5 && lt < 6 ? al : 500 + Math.hypot(w[0], w[1]);
    if (score < bestA) { bestA = score; best = D; }
  }
  return best;
}
function laneFrame(c) {        // the AI car's lane centre (no sideways offset), forward and right
  const q = pathPos(c), f = [Math.sin(q.h), Math.cos(q.h)];
  return { x: q.x, z: q.z, h: q.h, f, r: [-f[1], f[0]] };
}
const relTo = (L, x, z) => { const w = [x - L.x, z - L.z]; return [dot(w, L.f), dot(w, L.r)]; };    // [ahead, to the right]
// one straight piece of street from u0 to u1 on my path, well away from every intersection and roundabout
function straightRun(c, u0, u1) {
  if (u1 > c.path.len - 1) return false;
  const h0 = pathPos({ path: c.path, u: Math.max(0, u0) }).h;
  for (let u = Math.max(0, u0); ; u += 2) {
    const q = pathPos({ path: c.path, u: Math.min(u, u1) });
    if (Math.abs(wrapA(q.h - h0)) > 0.02) return false;
    for (const n of NODES) if (Math.max(Math.abs(q.x - n.x), Math.abs(q.z - n.z)) < (n.round ? RB.s1 + 8 : PASS.nodeD)) return false;
    if (u >= u1) return true;
  }
}
// is the other lane clear for going round the student (len = metres of street the pass needs)?
function passClear(c, L, len, near) {
  const far = Math.max(...near.map(p => p[0]));
  for (const o of AI) {
    if (o === c) continue;
    const [al, lt] = relTo(L, o.x, o.z), same = Math.cos(o.h - L.h) > 0.7;
    if (lt < -0.8 && lt > -9 && al > -12 && al < len + (same ? 15 : 80)) return false;      // in the other lane (coming, or already going round)
    if (!same && al > -12 && al < len + 60 && Math.abs(lt) < 14) return false;              // turning in from the next intersection
    if (Math.abs(lt) < 1.8 && al > far - 1 && al < far + 25) return false;                  // a car just ahead of the student: a line of cars, or no room to get back in
    if (o.pass === 2 && al > -30 && al < len + 30) return false;                            // someone else is already going round
  }
  for (const p of PEDS) if (pedInRoad(p)) { const [al, lt] = relTo(L, p.x, p.z); if (al > -5 && al < len + 20 && Math.abs(lt) < 9) return false; }
  for (const w of WALK) { const [al, lt] = relTo(L, w.x, w.z); if (al > -5 && al < len + 10 && lt > -8 && lt < 3) return false; }
  return true;
}
// the student's car: brake for it, and decide when to go round it (sets c.pVt = speed limit, c.offT = sideways target)
function passLogic(c, dt, D) {
  const P = D || YOU;                 // MP: the player this car is watching (single player: you)
  if (P.curb && !P.pulling && !P.curbOut) { c.offT = c.nudgeR > now ? 1.1 : 0; c.pass = 0; return; }   // build curb: parked at the curb, out of the lane: drive on by
  const L = laneFrame(c), pr = pBodyPts(P).map(([x, z]) => relTo(L, x, z));
  const slowP = Math.abs(P.v) < PASS.slow && !P.inNode;
  // 1. never into it: stop 4 m behind a stopped car (room to pull out), 2.6 m behind a moving one
  //    (further back if it will take more room to steer round, up to 7 m)
  let minAl = 99, sideC = 0;
  for (const [al, lt] of pr) {
    if (al > -1.5 && al < 32 && Math.abs(lt - c.off) < PASS.gap) minAl = Math.min(minAl, al);
    if (al > -4.7 && al < 32) sideC = Math.min(sideC, lt - PASS.gap);
  }
  const stopGap = c.pass === 2 ? 0.8 : slowP ? Math.min(7, Math.max(4, -sideC / 0.75 + 0.8)) : 2.6;
  if (minAl < 99) c.pVt = Math.sqrt(2 * 3 * Math.max(0, minAl - 2.2 - stopGap));
  // 2. how far left my centre would have to be to clear it
  const near = pr.filter(p => p[0] > -4.7 && p[0] < 32);
  const inLane = near.some(p => Math.abs(p[1]) < PASS.gap);
  let need = 0, needN = 0;                // out into the other lane: 2.8 m centre to centre; a nudge in my lane: 2.45 m
  if (inLane || c.pass) for (const [, lt] of near) { need = Math.min(need, lt - PASS.clear); needN = Math.min(needN, lt - PASS.back); }
  const fits = need >= PASS.maxOff, cross = needN < -(LANE - 0.95);
  if (minAl < 99 && slowP) { if (c.v < 2.5) c.pblkT = (c.pblkT || 0) + dt; } else if (!c.pass) c.pblkT = 0;
  const len = near.length ? Math.max(...near.map(p => p[0])) + 14 : 0;
  if (!c.pass && inLane && slowP && fits && (c.state === 'approach' || c.state === 'exit') && straightRun(c, c.u - 3, c.u + len)) {
    if (!cross) c.pass = 1;                                                            // nudge round inside my own lane
    else if (c.pblkT > PASS.wait && passClear(c, L, len, near)) { c.pass = 2; c.passT = now; }   // out into the other lane
  }
  if (c.pass) {
    const beside = near.length && Math.min(...near.map(p => p[0])) < 2.2 + 0.6;      // my front is up beside the student's car
    if (!near.length) c.pass = 0;                                                     // past it: pull back in
    else if (!beside && (Math.abs(P.v) > 1.5 || !fits || (c.pass === 2 && !passClear(c, L, len, near)) || (c.pass === 1 && cross))) c.pass = 0;   // it moved off, or a car is coming: stay behind
  }
  if (c.pass === 2) c.pVt = Math.min(c.pVt, now - c.passT < 1 ? 0 : 7);           // signal first, then go round at a walking-pace-to-25 km/h
  if (c.pass === 1) c.pVt = Math.min(c.pVt, 8);
  let tgt = c.pass === 2 ? Math.max(PASS.maxOff, need) : c.pass === 1 ? needN : c.nudgeR > now ? 1.1 : 0;
  if (c.pass === 2 && now - c.passT < 1) tgt = c.off;
  for (const [al, lt] of pr) if (al > -2.6 && al < 2.6) {                            // never slide sideways into it (beside my body)
    if (lt >= c.off) tgt = Math.min(tgt, Math.max(c.off, lt - PASS.back));
    else tgt = Math.max(tgt, Math.min(c.off, lt + PASS.back));
  }
  c.offT = tgt;
  c.passSig = c.pass === 2 ? (c.off > need + 0.3 ? 'L' : '') : !c.pass && c.off < -0.6 ? 'R' : '';
}
// move the car sideways toward c.offT (smoothly, like steering), and turn it the way it is moving
function sideStep(c, dt) {
  if (c.offT === undefined) c.offT = 0;
  if (c.offT === 0 && c.off === 0 && !c.yawO) return;
  const rate = Math.max(0.15, c.v * (0.3 + 0.5 * Math.max(0, Math.min(1, (6 - c.v) / 4))));    // tight at walking pace, gentle at speed
  const d = Math.max(-rate * dt, Math.min(rate * dt, c.offT - c.off));
  c.off += d;
  const yt = Math.max(-0.6, Math.min(0.6, Math.atan2(-d, Math.max(c.v * dt, 1e-3))));
  c.yawO = (c.yawO || 0) + (yt - (c.yawO || 0)) * Math.min(1, dt * 6);
  if (Math.abs(c.yawO) < 1e-3 && Math.abs(c.off) < 1e-3) { c.yawO = 0; c.off = 0; }
  const r = [-Math.cos(c.h), Math.sin(c.h)];
  c.x += r[0] * c.off; c.z += r[1] * c.off; c.h += c.yawO;
}
function stepAI(dt) {
  for (const c of AI) {
    const n = c.node, rb = !!n.round, sg = !!n.sig;
    c.blk = null; c.pVt = 99; c.off = c.off || 0; c.offT = 0;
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
      const tgt = passTarget(c);          // MP: the player it may go round; any other player is kept behind like a car
      for (const o of mpOthers().length ? AI.concat(drivers().filter(D => D !== tgt)) : AI) {
        if (o === c || o === c.squeeze) continue;
        if (!meIn && inRing(o.x, o.z)) continue;          // cars going round are handled by the yield rule
        const w = [o.x - c.x, o.z - c.z], along = dot(w, f), lat = Math.abs(w[0] * f[1] - w[1] * f[0]);
        if (along > 0 && along < 26 && lat < (meIn ? 1.4 : 1.7)) {
          const lim = Math.sqrt(2 * 3 * Math.max(0, along - 4.4 - 2.4));
          if (lim < vt) { vt = lim; if (lim < 1) c.blk = o; }
          if (o.pass === 2 && Math.cos(o.h - c.h) < -0.5 && !meIn) c.nudgeR = now + 1.5;   // Build 20: a car coming round the student: squeeze over to the right
        }
      }
      for (const w of WALK) if (w.bike && w.t >= 0) {     // build curb: stay behind a cyclist
        const q = [w.x - c.x, w.z - c.z], along = dot(q, f), lat = Math.abs(q[0] * f[1] - q[1] * f[0]);
        if (along > 0 && along < 26 && lat < 1.7) vt = Math.min(vt, Math.sqrt(2 * 3 * Math.max(0, along - 4.4)));
      }
      // Build 20: the student's car (its whole length, not just its middle)
      if (meIn || !inRing(tgt.x, tgt.z)) passLogic(c, dt, tgt);
      else c.pass = 0;
      if (c.pVt < vt) vt = c.pVt;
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
    if (!rb && c.state === 'crossing') {          // Build 20: turning through an intersection: brake for the student's car anywhere on my path
      const pts = mpOthers().length ? drivers().flatMap(D => pBodyPts(D)) : pBodyPts();      // MP: every player's car
      for (let du = 2; du <= 20; du += 1) {
        const q = pathPos({ path: c.path, u: c.u + du });
        if (pts.some(([x, z]) => Math.hypot(x - q.x, z - q.z) < 2.1)) { vt = Math.min(vt, Math.sqrt(6 * Math.max(0, du - 5.6))); break; }
      }
    }
    if (rb && c.state !== 'approach' && c.state !== 'waiting')         // P7b: brake for anything stopped on my own path (e.g. you, waiting for a person on the exit)
      for (let du = 2; du <= 22; du += 1) {
        const q = pathPos({ path: c.path, u: c.u + du });
        if (drivers().some(D => Math.hypot(D.x - q.x, D.z - q.z) < 1.8) || AI.some(o => o !== c && Math.hypot(o.x - q.x, o.z - q.z) < 1.8)) { vt = Math.min(vt, Math.sqrt(6 * Math.max(0, du - 6.0))); break; }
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
      if (!rb && !sg && c.waitT > 1.3) {
        const br = blockReason({ who: c, a: c.a, turn: c.turn, arr: c.arr }, c.node);
        if ((!br || (br === 'turn' && c.waitT > 8 && aiDeadlockGo(c))) && !lotHold(c)) c.state = 'crossing';   // build diff: lotHold = merge gaps at the lot exit
      }
    }
    if (c.state === 'crossing' && c.u > c.path.uOut) c.state = 'exit';
    if (c.v < 0.05) c.stillT = (c.stillT || 0) + dt; else c.stillT = 0;
    Object.assign(c, pathPos(c));
    sideStep(c, dt);                         // Build 20: the sideways offset for going round the student
    c.mesh.position.set(c.x, 0, c.z);
    c.mesh.rotation.y = c.h;
    rrPose(c.mesh, c.x, c.z, c.h);          // P7c: up and over the overpass
    // signals: at the roundabout only a right signal, just before the exit
    const sigTurn = c.passSig || (rb ? (c.state !== 'exit' && c.u > c.path.uArc - 9 ? 'R' : '') : c.turn);
    const blink = Math.floor(now * 2.5) % 2 === 0 && (c.state !== 'exit' || !!c.passSig);
    c.mesh.userData.sigL.forEach(o => { o.material = blink && sigTurn === 'L' ? MAT.amberOn : MAT.amberOff; });
    c.mesh.userData.sigR.forEach(o => { o.material = blink && sigTurn === 'R' ? MAT.amberOn : MAT.amberOff; });
    c.mesh.userData.tails.forEach(o => { o.material = c.braking || night ? MAT.tailOn : MAT.tail; });
  }
  // Build 20: two AI cars stopped nose to nose, each waiting for the other, for 6 s: let them squeeze by
  for (const c of AI) {
    if (c.squeeze && (!AI.includes(c.squeeze) || Math.hypot(c.squeeze.x - c.x, c.squeeze.z - c.z) > 10)) c.squeeze = null;
    const o = c.blk;
    if (o && c.v < 0.05 && o.blk === c && o.v < 0.05) { c.dlT = (c.dlT || 0) + dt; if (c.dlT > 6) { c.squeeze = o; o.squeeze = c; c.dlT = 0; } }
    else c.dlT = 0;
  }
  // P5: traffic passing the parking lot keeps driving on to the next stop instead of vanishing
  for (const c of AI) {
    if (!c.chain || c.u < c.path.len - 0.5) continue;
    const e = exitDir(DIRS[c.a], c.turn), m = exitNode(c.node, e);
    if (!m || dNear(c.x, c.z) > 120) continue;
    const a = dirIndex(e), ok = ['S', 'L', 'R'].filter(t => exitNode(m, exitDir(e, t)));
    Object.assign(c, { node: m, a, turn: pick(ok.length ? ok : ['S']), u: 0, state: 'approach', arr: null, waitT: 0, go: false, commitY: undefined });
    c.path = buildPath(m, a, c.turn, 30);
    c.chain = P.lot || curbChain();      // build curb: keep cars coming along the start street until you leave it
  }
  AI = AI.filter(c => {
    const gone = c.u >= c.path.len - 0.5 || (c.state === 'exit' && dNear(c.x, c.z) > 150);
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
      const waitLight = ph && Math.sign(p.off) === -p.dir && Math.abs(p.off) > 6.25 && !(ph[0] === 'G' && ph[1] > SIG.g * 0.5);     // wait up on the START curb (P7 QA: not the far one), and only start in the first half of the green (PED-GREEN, Dec 17, 2026: was 10 s, which never came once the green was cut to 8 s, so people stood at the lights forever)
      const inWay = waitLight || (Math.abs(p.off) > 5.4 && Math.sign(p.off) === -p.dir && AI.concat(drivers()).some(c => {      // MP: every player   // PED-FINISH (Rory, Dec 17, 2026: a man stopped near the end of the crosswalk by the light): only the START curb waits for cars; once across the middle they finish crossing
        const dd = Math.hypot(c.x - nx, c.z - nz);
        if (dd < 3) return true;
        const toward = (nx - c.x) * Math.sin(c.h) + (nz - c.z) * Math.cos(c.h);
        const inBox = !p.node.round && !p.node.sig && Math.hypot(c.x - p.node.x, c.z - p.node.z) < 16;   // or a car turning through the intersection
        return Math.abs(c.v) > 0.2 && ((dd < 20 && toward > 0) || inBox);
      }));
      const dg = p.dodge || 0, bx = nx - p.r[1] * dg, bz = nz + p.r[0] * dg;
      if (!inWay && !carBodyAt(bx, bz, 1.3, true)) { p.off += p.dir * p.speed * dt; p.blockT = 0; if (dg && Math.abs(p.off) > 6.2) p.dodge = dg * (1 - Math.min(1, dt * 1.5)); }     // P7 (QA parking #2): never walk into a car
      else if (!inWay) {   // PED-DODGE (Rory, Dec 17, 2026: "he doesn't move around you like you would think"): blocked by a car in the crosswalk
        p.blockT = (p.blockT || 0) + dt;                                // for a second: step sideways round it (the side with more room), up to 4.5 m
        if (p.blockT > 1) { if (!p.dodgeDir) { const c = AI.concat(drivers()).reduce((m, c) => !m || Math.hypot(c.x - bx, c.z - bz) < Math.hypot(m.x - bx, m.z - bz) ? c : m, null);
            p.dodgeDir = c ? -Math.sign((c.x - p.mid[0]) * -p.r[1] + (c.z - p.mid[1]) * p.r[0]) || 1 : 1; }
          p.dodge = Math.max(-4.5, Math.min(4.5, dg + p.dodgeDir * p.speed * dt)); }
      }
    }
    placePed(p);
    p.mesh.children.forEach((o, k) => { if (k < 2 && p.t >= 0) o.rotation.x = 0.15 * Math.sin(p.t * 7 + k * Math.PI); });
  }
  PEDS = PEDS.filter(p => {
    const gone = Math.abs(p.off) > 8.5 && Math.sign(p.off) === p.dir;
    if (gone) removeMesh(p.mesh);
    return !gone;
  });
}

// ---------- P5: the parking lot: backing out, the exit, merging ----------
let lotSpawnT = 0, lotRun = 0;
function lotCar(east, s0) {
  // P7: out of sight only (further up the street if that spot can be seen)
  const list = [s0]; for (let q = s0 + 10; q <= B - 16; q += 10) list.push(q);
  const c = east ? spawnHidden(nodeAt(-1, 1), 3, 'S', list) : spawnHidden(nodeAt(0, 1), 1, 'S', list);
  if (c) c.chain = true;
  return c;
}
// ==========================================================
// build diff: MERGE GAPS AT THE LOT EXIT (MPI-ish, and Rory's rule: waiting time 4-10 s max).
// Once the student is waiting at the exit (stopped at LOT.stopZ), traffic on the street (both lanes) comes
// in bunches that last at most LOT_GAP.span s at the exit, with at least LOT_GAP.need s clear between bunches,
// so a gap of 4 s or more in BOTH directions always comes within about 10 s. How: a lot car waiting at
// the four-way stop up the street (HOME_A or HOME_B) only goes when its arrival at the exit (worked out
// from its distance, speed and acceleration) keeps that rule; new spawns are held back while 2 or more
// lot cars are still on their way on that side. Nothing changes before the student is waiting.
// window.RR_LOTGAP.log = cars passing the exit while waiting (for tests).
// ==========================================================
const LOT_GAP = { need: 4.6, span: 4.0, accel: 2.2, keep: 15 };
let lotWait = null;     // { t0, passes: [{ t, lane }], prev: Map }
function lotEta(d, v, cruise) {          // seconds to cover d metres from speed v, speeding up at LOT_GAP.accel to cruise
  const a = LOT_GAP.accel; v = Math.max(0, v);
  if (v >= cruise) return d / Math.max(v, 0.1);
  const da = (cruise * cruise - v * v) / (2 * a);
  if (da >= d) return (-v + Math.sqrt(v * v + 2 * a * d)) / a;
  return (cruise - v) / a + (d - da) / cruise;
}
function lotTowardExit(c) {     // a car on the start street going toward the exit: its distance to the exit, or -1
  const e = exitDir(DIRS[c.a], c.turn), mine = c.node === HOME_A ? 1 : c.node === HOME_B ? -1 : 0;
  if (!mine || e[0] !== mine || e[1] !== 0) return -1;        // HOME_A: going east past the exit; HOME_B: going west
  const d = (LOT.exitX - c.x) * mine;
  return d > 0 ? d : -1;
}
function lotPredicted(except) {          // exit arrival times: recent passes plus cars already past their stop line
  const T = lotWait.passes.filter(p => now - p.t < LOT_GAP.keep).map(p => p.t);
  for (const c of AI) {
    if (c === except || (c.state !== 'crossing' && c.state !== 'exit')) continue;
    const d = lotTowardExit(c);
    if (d > 0) T.push(now + lotEta(d, c.v, c.cruise));
  }
  return T;
}
function lotSpanOk(T, a) {               // with a car arriving at time a: does its bunch still last LOT_GAP.span s or less?
  const S = T.concat([a]).sort((x, y) => x - y);
  let k = S.indexOf(a), lo = k, hi = k;
  while (lo > 0 && S[lo] - S[lo - 1] < LOT_GAP.need) lo--;
  while (hi < S.length - 1 && S[hi + 1] - S[hi] < LOT_GAP.need) hi++;
  return S[hi] - S[lo] <= LOT_GAP.span;
}
function lotHold(c) {                    // stepAI asks: may this car (waiting at its stop line) not go yet?
  if (!lotWait || !P.lot) return false;
  const d = lotTowardExit(c);
  if (d < 0) return false;
  return !lotSpanOk(lotPredicted(c), now + lotEta(d, 0, c.cruise));
}
function stepLotWait() {
  const f = [Math.sin(P.h), Math.cos(P.h)], frontZ = P.z + f[1] * CAR_HALF_P;
  const atExit = Math.abs(P.x - LOT.exitX) < LOT.exitHalf && f[1] < -0.6;
  if (!lotWait && P.lot && atExit && Math.abs(P.v) < 0.15 && frontZ <= LOT.stopZ + 3.5) lotWait = { t0: now, passes: [], prev: new Map() };
  if (lotWait && (!P.lot || P.entered)) lotWait = null;
  if (!lotWait) return;
  for (const c of AI) {           // log cars passing the exit (both lanes)
    const lane = Math.abs(c.z - (B + LANE)) < 1.8 ? 'E' : Math.abs(c.z - (B - LANE)) < 1.8 ? 'W' : null, px = lotWait.prev.get(c);
    if (lane && px !== undefined && Math.sign(px - LOT.exitX) !== Math.sign(c.x - LOT.exitX)) { lotWait.passes.push({ t: now, lane }); lotGapLog.push({ t: +(now - lotWait.t0).toFixed(2), lane }); }
    lotWait.prev.set(c, c.x);
  }
}
let lotGapLog = [];
window.RR_LOTGAP = { get log() { return lotGapLog; }, clear() { lotGapLog = []; }, get waiting() { return lotWait ? now - lotWait.t0 : -1; }, LOT_GAP };   // build diff: for testing
function stepLotTraffic(dt) {
  if (P.curb) return stepCurb(dt);      // build curb
  if (!P.lot) { lotWait = null; return; }
  stepLotWait();                        // build diff
  if ((lotSpawnT -= dt) > 0) return;
  if (lotWait && AI.filter(c => c.chain && (c.state === 'approach' || c.state === 'waiting') && lotTowardExit(c) > 0).length >= 2) { lotSpawnT = 1; return; }   // build diff: hold back new spawns while 2 wait up the street
  // P7 (Rory: bigger gaps to merge into): traffic comes in small groups of 1 to 3 cars, then a pause, so a
  // safe gap comes along every so often (never a steady stream)
  if (--lotRun < 0) { lotRun = 1 + Math.floor(Math.random() * 3); lotSpawnT = LOT_PAUSE[0] + Math.random() * (LOT_PAUSE[1] - LOT_PAUSE[0]); return; }
  lotSpawnT = rnd(2.5, 5);
  if (AI.filter(c => Math.abs(c.z - B) < 4).length > 6) return;
  lotCar(Math.random() < 0.6, rnd(30, 60));
}
const LOT_PAUSE = [10, 14];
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
  if (still && Math.abs(P.yaw) > 1.45) P.chkShoulder = true;   // build 21: 90° or more
  // backing out of the stall
  if (P.v < -0.2 && !P.revStarted) {
    P.revStarted = true;
    if (!P.chkRear) mistake('CHECK YOUR MIRROR FIRST', 'Before you back up, check the rear-view mirror (tap it, or press M).');
    else if (!P.chkShoulder) mistake('SHOULDER CHECK FIRST', 'Before you back up, turn and look back over your shoulder (press \u2193, or tap LOOK LEFT or LOOK RIGHT twice).');
  }
  if (P.v < -10 / 3.6) { if (!P.revFastT) msg('Too fast! Back up at walking speed', 1.5); P.revFastT = (P.revFastT || 0) + dt; } else P.revFastT = 0;   // P7 (QA parking #3): a warning first
  if (P.revFastT > 1.5 && (P.revFastT = 0, true)) mistake('BACKING UP TOO FAST', 'Back up slowly, about walking speed, so you can stop for anything behind you.');
  if (P.v < -0.5 && Math.abs(P.yaw) < 1.8) { P.revBlind += dt; if (P.revBlind > 2.5) { P.revBlind = 0; mistake('LOOK BACK WHILE YOU BACK UP', 'Keep looking back over your shoulder the whole time the car is moving backward.'); } }
  else P.revBlind = 0;
  if (!P.backedOut && P.z + CAR_HALF_P < ROW_S - 2.75) {     // the whole car is out of the stall (backing out, or P6: pulling forward out)
    P.backedOut = true;
    if (Math.random() < 0.6) {       // someone on the sidewalk (P7: from a side where you can't see them appear)
      const sides = [1, -1].sort(() => Math.random() - 0.5).filter(from => personHidden(LOT.exitX + from * 30, B + 7.5));
      if (sides.length) spawnWalker(LOT.exitX + sides[0] * 30, B + 7.5, -sides[0], 0, 60, rnd(4, 14));
    }
  }
  // the exit
  const atExit = Math.abs(P.x - LOT.exitX) < LOT.exitHalf && f[1] < -0.6;
  if (atExit && Math.abs(P.v) < 0.15 && frontZ <= LOT.stopZ + 3.5 && frontZ >= LOT.stopZ - 0.7) P.exStop = true;
  if (atExit && P.exStop && Math.abs(P.v) < 0.5) { if (P.yaw > 0.7) P.exL = true; if (P.yaw < -0.7) P.exR = true; }
  if (atExit && !P.onWalk && frontZ < LOT.stopZ - 0.7) {
    P.onWalk = true;
    if (!P.exStop) mistake("DIDN'T STOP BEFORE THE SIDEWALK", 'Leaving a parking lot or driveway, stop before the sidewalk every time.');
  }
  if (frontZ < B + 9 && frontZ > B + 5 && P.v > 0.3) {      // P7: once for each person
    const w = WALK.find(w => !w.warned && w.t >= 0 && Math.abs(w.z - (B + 7.5)) < 1.2 && Math.abs(w.x - P.x) < 4.5);
    if (w) { w.warned = true; mistake("DIDN'T YIELD TO A PERSON WALKING", 'People on the sidewalk go first. Wait until they are past the driveway.'); }
  }
  if (!P.entered && frontZ < B + 5.0 && Math.abs(P.x - LOT.exitX) < LOT.exitHalf + 2) {
    P.entered = true; P.exitSig = P.signal;
    if (!(P.exL && P.exR)) mistake("DIDN'T LOOK BOTH WAYS", 'Stopped at the sidewalk, look left and look right before you pull out.');
    if (!P.signal) mistake('NO SIGNAL', 'Signal which way you will turn before you pull out of the lot.');
    if (gapTooSmall(1) || (P.signal < 0 && gapTooSmall(-1))) mistake('PULLED OUT IN FRONT OF A CAR', 'Wait for a big enough gap. A car on the street should not have to slow down for you.');
  }
  if (P.entered && Math.abs(f[0]) > 0.95) {
    const went = f[0] > 0 ? 1 : -1;
    if (P.exitSig && P.exitSig !== went) mistake('WRONG SIGNAL', 'Your signal showed the other drivers the wrong way. Signal the way you are turning.');
    P.lot = false; P.mergeAt = now; P.signal = 0;
    AI.forEach(c => { c.chain = false; });
    msg('Nice merge! Now follow the GPS.', 3);
  }
}

// ---------- build curb: PULL AWAY FROM THE CURB ----------
// You start parked at the right-hand curb of the start street (facing east, a block before HOME_B), engine on, in P,
// with a parked car ahead and one behind. Checks (each -1, the drive goes on): seatbelt before the car moves,
// rear-view mirror and a left shoulder check in the last 6 s before moving off, left signal on before the car
// leaves the curb lane, a safe gap (no car or cyclist has to brake hard), not stopping half-way out. The signal
// turns itself off once you are straight in the lane. Then the planned route (build 10) and back to the start.
const CURB_CHECK_SECS = 6;
const curbChain = () => SCENARIO === 'curb' && P.curb && P.stops === 0;      // cars keep coming along the start street
let curbSpawnT = 0, curbRun = 0;
function curbReset() {
  for (const dx of [CURB_GAP, -CURB_GAP]) {
    const c = { x: CURB_START.x + dx + rnd(-0.2, 0.2), z: CURB_PARK_Z, h: Math.PI / 2 };
    c.mesh = carMesh(pick(carCols)); c.mesh.position.set(c.x, 0, c.z); c.mesh.rotation.y = c.h; c.v = 0;
    PARKED.push(c);
  }
  curbCar(true, rnd(30, 45)); curbCar(false, rnd(30, 60));     // one car coming up behind you soon, one in the far lane
  curbSpawnT = rnd(8, 12); curbRun = 0;
  if (Math.random() < 0.5) {         // someone walking along the sidewalk, from behind (out of sight)
    const x0 = CURB_START.x - rnd(45, 60);
    if (personHidden(x0, B + 7.5)) spawnWalker(x0, B + 7.5, 1, 0, 140, rnd(0, 8));
  }
}
function curbCar(east, s0) {          // hidden spawns only (spawnHidden): east = behind you in your lane, else the far lane
  const list = [s0]; for (let q = s0 + 10; q <= B - 16; q += 10) list.push(q);
  const c = east ? spawnHidden(nodeAt(-1, 1), 3, 'S', list) : spawnHidden(nodeAt(1, 1), 1, 'S', list);
  if (c) c.chain = true;
  return c;
}
function curbBike(force) {            // sometimes a cyclist comes up behind you in the lane, then turns right at the corner
  const z = B + 2.2;          // rides clear of the parked cars (and you)
  for (let back = 62; back <= 90; back += 7) {
    const x = P.x - back;
    if (!playerSees(x, z) || force) {
      spawnWalker(x, z, 1, 0, (-3 - x) + 75, 0);
      const w = WALK[WALK.length - 1];
      Object.assign(w, { bike: true, speed: rnd(5, 6), turnX: -3, y: 0 });
      w.mesh.children.forEach(o => { o.position.y += 0.35; });
      for (const wz of [-0.55, 0.55]) {
        const wh = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.04, 6, 16), MAT.post);
        wh.rotation.y = Math.PI / 2; wh.position.set(0, 0.35, wz); w.mesh.add(wh);
      }
      strut(new THREE.Vector3(0, 0.4, -0.55), new THREE.Vector3(0, 0.75, 0.5), 0.05, 0.05, MAT.post, w.mesh);
      w.mesh.position.set(w.x, 0, w.z);
      return w;
    }
  }
  return null;
}
function stepCurb(dt) {
  if (P.failed || P.done) return;
  // traffic: light, in small groups with long gaps, coming along the start street until you leave it
  if (P.stops === 0 && (curbSpawnT -= dt) <= 0) {
    if (--curbRun < 0) { curbRun = Math.floor(Math.random() * 2); curbSpawnT = rnd(9, 13); }
    else {
      curbSpawnT = rnd(2.8, 4.5);
      if (AI.filter(c => Math.abs(c.z - B) < 4).length < 6) curbCar(Math.random() < 0.7, rnd(30, 50));
    }
  }
  if (!P.bikeTried && P.gear !== 'P' && P.gear !== 'N' && P.gear !== 'R' && !P.movedOff) {   // the first time you put it in drive
    P.bikeTried = true;
    if (Math.random() < 0.35) curbBike(false);
  }
  if (P.curbOut) return;
  const f = [Math.sin(P.h), Math.cos(P.h)];
  const still = Math.abs(P.v) < 0.3;
  if (still && P.yaw > 1.45) P.shLT = now;                      // left shoulder check (head 90 deg or more to the left), while still
  // seatbelt: driving off (over 1 km/h) without it
  if (!P.belt && !P.beltWarned && Math.abs(P.v) > 1 / 3.6 && beltCounts()) {   // build diff: Road test = every course
    P.beltWarned = true;
    mistake('NO SEATBELT', 'Buckle up (SEATBELT, or K) before the car moves. In Manitoba every driver and passenger must wear a seatbelt.');
  }
  // moving off: mirror and shoulder check in the last few seconds
  if (!P.movedOff && P.v > 1 / 3.6) {
    P.movedOff = true;
    if (now - P.rearT > CURB_CHECK_SECS) mistake("DIDN'T CHECK YOUR MIRROR", 'Before you pull away from the curb, check the rear-view mirror (tap it, or M) for traffic coming up behind you.');
    if (now - P.shLT > CURB_CHECK_SECS) mistake('NO SHOULDER CHECK', 'Just before you move, look over your left shoulder (LOOK LEFT twice) into your blind spot. The mirrors do not show it.');   // HEADBACK: LOOK LEFT twice = two quick taps
  }
  // the front-left corner leaves the curb lane: signal and gap
  const flz = P.z + f[1] * CAR_HALF_P - f[0] * CAR_HW;
  if (!P.pulling && flz < B + 2.9) {
    P.pulling = true;
    if (!(P.signal < 0)) mistake('NO SIGNAL PULLING AWAY', 'Turn on your left signal (the side away from the curb) before you pull out. There are no hand signals in this simulator.');
    if (gapTooSmall(1)) mistake('PULLED OUT IN FRONT OF A CAR', 'Wait for a big enough gap. A car coming up behind should not have to slow down for you.');
    else if (WALK.some(w => w.bike && w.t >= 0 && Math.abs(w.z - (B + LANE)) < 1.6 && w.dx > 0 && P.x - w.x > -3 && P.x - w.x < 30 && (P.x - w.x < 6 || (P.x - w.x) / w.speed < 2.5)))
      mistake('PULLED OUT IN FRONT OF A CYCLIST', 'A cyclist was coming up behind you. Shoulder check and wait until they have gone past.');
  }
  if (P.pulling) {           // half in the lane: keep going
    if (still) { P.halfT += dt; if (P.halfT > 2 && !P.halfWarned) { P.halfWarned = true; mistake('STOPPED HALFWAY OUT', 'Once you start pulling out, keep going smoothly. If it is not safe, wait at the curb.'); } }
    else P.halfT = 0;
  }
  // straight in the lane: the curb part is done, the signal turns itself off
  const straight = Math.abs(wrapA(P.h - Math.PI / 2)) < 8 * Math.PI / 180;
  if ((P.pulling && Math.abs(P.z - (B + LANE)) < 0.7 && straight) || P.inNode || P.x > CURB_START.x + 40) {
    P.curbOut = true; P.mergeAt = now;
    if (P.signal) { P.signal = 0; msg('Signal off. Now follow the GPS.', 2.5); } else msg('Now follow the GPS.', 2);
  }
}

// GPS3 (Rory): like a real GPS: the turn you need NOW is big (arrow, distance), the NEXT one under it ('Then: ...'),
// and the one after that smaller still ('After that: ...').
// Shared API for every course module (call it each frame while your course owns the GPS):
//   window.RR_GPS_SET({ now, next, then, dist, arrow })
//     now   = big instruction text (#gpsText)        next = 'Then: ...' line (#gpsNext)    then = 'After that: ...' line (#gpsThen)
//     dist  = number (metres, shown as '120 m') or a string; arrow = arrow text (#gpsArrow). Leave any out to keep it as it is.
//   While a module keeps calling it (within GPS_EXT_HOLD), the town route does not overwrite next / then.
//   The next / then lines are cleared automatically when SCENARIO changes.
const GPS_EXT_HOLD = 400;     // GPS3: ms a module's RR_GPS_SET call keeps the next / then lines its own
const GPSX = { ext: -1e9, scen: null, big: false };   // GPS3: big = the big line shows P.plan[P.planK]
function gpsLines(next, then) {   // GPS3: fill the two small lines (hidden when empty)
  const a = $('gpsNext'), b = $('gpsThen'); if (!a || !b) return;
  if (a.textContent !== next) a.textContent = next; a.hidden = !next;
  if (b.textContent !== then) b.textContent = then; b.hidden = !then;
}
window.RR_GPS_SET = ({ now: nowTxt, next, then, dist, arrow } = {}) => {   // GPS3: the shared API (see above)
  if (nowTxt != null) $('gpsText').textContent = nowTxt;
  if (arrow != null) $('gpsArrow').textContent = arrow;
  if (dist != null) $('gpsDist').textContent = typeof dist === 'number' ? Math.max(0, Math.round(dist)) + ' m' : dist;
  gpsLines(next || '', then || ''); GPSX.ext = performance.now();
};
const gpsWords = (q) => q.n.round ? 'roundabout, take the ' + ORD[EXIT_NO[q.t]] + ' exit' : WORD[q.t].toLowerCase() + (q.n.sig ? ' at the lights' : ' at the stop');   // GPS3
function gpsThen() {            // Build 10 / GPS3: the town route's Then / After that lines
  if (GPSX.scen !== SCENARIO) { GPSX.scen = SCENARIO; GPSX.ext = -1e9; gpsLines('', ''); }   // GPS3: a new course: clear
  if (performance.now() - GPSX.ext < GPS_EXT_HOLD) return;                                     // GPS3: a course module owns the lines
  let a = '', b = '';
  if (P.plan && !P.homeLeg && !P.done) {
    const k = P.lot ? 0 : P.planK + (GPSX.big ? 1 : 0) + (GPSX.skip || 0), q1 = P.plan[k], q2 = P.plan[k + 1];
    if (q1) { a = 'Then: ' + gpsWords(q1); b = q2 ? 'After that: ' + gpsWords(q2) : 'After that: back to the start'; }
    else if (P.plan.length) a = 'Then: back to the start';
  }
  gpsLines(a, b);
}
function finish() {
  if (CH && CH.finishHook()) return;      // build challenge: a challenge segment ended (no normal finish card)
  P.done = true;
  const t = Math.round(P.t);
  const n = MISTAKES.length;
  $('doneText').textContent = (SCENARIO === 'curb' ? 'Pulled away from the curb, ' : SCENARIO !== 'stops' ? 'Out of the parking lot, ' : '') + P.stops + ' intersections (four-way stops, a traffic light and ' + (P.rbVis && P.rbVis.size > 1 ? 'two roundabouts' : 'a roundabout') + ') and back to the start' + (P.wrong ? ', ' + P.wrong + ' wrong turn' + (P.wrong > 1 ? 's' : '') : '') + '. Time ' + Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0') + '.';
  // P7: the score and the list of mistakes
  $('doneScore').textContent = n ? 'Finished with ' + n + (n === 1 ? ' mistake' : ' mistakes') + ' (\u2212' + ptsLost() + (ptsLost() === 1 ? ' point' : ' points') + ')' : 'Finished with no mistakes (0 points). No rules broken!';
  $('doneScore').classList.toggle('neg', n > 0);
  fillList($('doneList')); $('doneList').hidden = !n;
  levelCard();   // build diff: PASS / FAIL (Road test), difficulty and mode
  $('warn').hidden = true; $('mlist').hidden = true;
  $('done').hidden = false;
  beep(660, 0, 0.15, 0.1, 'sine'); beep(880, 0.16, 0.25, 0.1, 'sine');
}

// ---------- P7e: PRACTICE LOT hooks (everything else is in practicelot.js) ----------
import { makePracticeLot } from './practicelot.js?v=3';   // MOTO-ALL: v2
const PRACTICE = makePracticeLot({ THREE, scene, P, renderer, myBody, fail: (t, w) => fail(t, w), msg: (t, s) => msg(t, s), beep,
  get carHalf() { return CAR_HALF_P; }, get carHW() { return CAR_HW; }, get now() { return now; }, start: (m, d) => startPracticeLot(m, d) });
function practiceReset() {
  if (SCENARIO !== 'practice') return PRACTICE.stop();
  AI.forEach(removeCar); AI = [];
  WALK.forEach(w => scene.remove(w.mesh)); WALK = [];
  P.lot = false;
  PRACTICE.reset();
}
// mode 'drive' = pylon drills; 'park' = parking skills, drill 'a' 'b' 'c' or 'd'
function startPracticeLot(mode = 'drive', drill) {
  $('scen').hidden = true;
  SCENARIO = 'practice'; PRACTICE.choose(mode, drill);
  reset();
}
window.startPracticeLot = startPracticeLot;
document.querySelectorAll('[data-pl]').forEach(b => b.addEventListener('click', () => { startPracticeLot(b.dataset.pl, b.dataset.drill); b.blur(); }));

// ---------- CXL: COMPLEX TRAFFIC LIGHTS + READ THE LIGHTS DRILL (everything else is in citylights.js) ----------
import { makeCityLights, clY as cityY } from './citylights.js?v=1';   // CXL
const CITYL = makeCityLights({ THREE, scene, P, renderer, MAT, carMesh, pedMesh, removeMesh, canvasTex, SIGN, beep, mistake: (t, w) => mistake(t, w), msg: (t, s) => msg(t, s),   // CXL
  fillList: (el) => fillList(el), testMode: () => rrTestMode(), levelCard: () => levelCard(), start: (m) => startCityLights(m), get scenario() { return SCENARIO; }, get mistakes() { return MISTAKES.length; },   // CXL
  get carHalf() { return CAR_HALF_P; }, get carHW() { return CAR_HW; }, get now() { return now; }, get night() { return night; }, get rain() { return rain; }, get drops() { return drops.length; } });   // CXL
function cityReset() {     // CXL
  if (SCENARIO !== 'citylights' && SCENARIO !== 'readlights') return CITYL.stop();
  AI.forEach(removeCar); AI = []; PEDS.forEach(p => removeMesh(p.mesh)); PEDS = []; WALK.forEach(w => removeMesh(w.mesh)); WALK = [];
  P.lot = false; P.curb = false; CITYL.reset();
}
function startCityLights(mode) { $('scen').hidden = true; SCENARIO = mode === 'drill' ? 'readlights' : 'citylights'; reset(); }   // CXL
window.startCityLights = startCityLights;   // CXL
// ---------- end CXL hooks ----------
// ---------- CLOVER: CLOVERLEAF INTERCHANGE hooks (everything else is in cloverleaf.js) ----------
import { makeCloverleaf, clY } from './cloverleaf.js?v=1';   // CLOVER
const CLOVER = makeCloverleaf({ THREE, scene, P, renderer, MAT, carMesh, removeMesh, canvasTex, beep, mistake: (t, w) => mistake(t, w), msg: (t, s) => msg(t, s),   // CLOVER
  fillList: (el) => fillList(el), testMode: () => rrTestMode(), levelCard: () => levelCard(), start: () => startCloverleaf(), get mistakes() { return MISTAKES.length; },   // CLOVER
  get carHalf() { return CAR_HALF_P; }, get carHW() { return CAR_HW; }, get now() { return now; }, get night() { return night; }, get rain() { return rain; }, get drops() { return drops.length; } });   // CLOVER
function cloverReset() {   // CLOVER
  if (SCENARIO !== 'cloverleaf') return CLOVER.stop();
  AI.forEach(removeCar); AI = []; PEDS.forEach(p => removeMesh(p.mesh)); PEDS = []; WALK.forEach(w => removeMesh(w.mesh)); WALK = [];
  P.lot = false; P.curb = false; CLOVER.reset();
}
function startCloverleaf() { $('scen').hidden = true; SCENARIO = 'cloverleaf'; reset(); }   // CLOVER
window.startCloverleaf = startCloverleaf;   // CLOVER
// ---------- end CLOVER hooks ----------
// ---------- HWY: MULTI-LANE HIGHWAY hooks (everything else is in highway.js) ----------
import { makeHighway, hwyY } from './highway.js?v=1';
const HWY = makeHighway({ scene, P, renderer, MAT, carMesh, removeMesh, canvasTex, SIGN, beep,
  mistake: (t, w) => mistake(t, w), msg: (t, s) => msg(t, s), fillList: (el) => fillList(el), testMode: () => rrTestMode(), start: () => startHighway(),
  get mistakes() { return MISTAKES.length; }, get carHalf() { return CAR_HALF_P; }, get carHW() { return CAR_HW; }, get now() { return now; },
  get night() { return night; }, get rain() { return rain; }, get drops() { return drops.length; },
  get gas() { return Math.max(P.gas || 0, keyGas ? 0.7 : 0); }, get clutch() { return !!(P.clutch || keyClutch); } });
function hwyReset() {
  if (SCENARIO !== 'highway') return HWY.stop();
  AI.forEach(removeCar); AI = [];
  WALK.forEach(w => removeMesh(w.mesh)); WALK = [];
  P.lot = false;
  HWY.reset();
}
function startHighway() { $('scen').hidden = true; SCENARIO = 'highway'; reset(); }
window.startHighway = startHighway;
// ---------- end HWY hooks ----------
// ---------- GARAGE: PARKING GARAGE hooks (everything else is in garage.js) ----------
import { makeGarage } from './garage.js?v=4';   // MOTO-ALL: v4
const GARAGE = makeGarage({ THREE, scene, P, renderer, myBody, MAT, hemi, sun, headlight, beep, carMesh, pedMesh, removeMesh, applySky: () => applySky(),
  mistake: (t, w) => mistake(t, w), msg: (t, s) => msg(t, s), start: (lv) => startGarage(lv), get MISTAKES() { return MISTAKES; },
  get carHalf() { return CAR_HALF_P; }, get carHW() { return CAR_HW; }, get now() { return now; }, get night() { return night; } });
function garageReset() {
  if (SCENARIO !== 'garage') return GARAGE.stop();
  AI.forEach(removeCar); AI = []; WALK.forEach(w => removeMesh(w.mesh)); WALK = []; PEDS.forEach(p => removeMesh(p.mesh)); PEDS = [];
  P.lot = false; GARAGE.reset();
}
function startGarage(level) { $('scen').hidden = true; SCENARIO = 'garage'; GARAGE.choose(level || LEVEL); reset(); }   // level: 'learner' | 'standard' | 'roadtest' (none = the DIFFICULTY menu's)
window.startGarage = startGarage;
// ---------- NARROW: NARROW STREETS hooks (everything else is in narrowstreets.js) ----------
import { makeNarrowStreets } from './narrowstreets.js?v=1';
const NARROW = makeNarrowStreets({ THREE, scene, P, renderer, MAT, carMesh, pedMesh, removeMesh, canvasTex, SIGN, beep,
  mistake: (t, w) => mistake(t, w), msg: (t, s) => msg(t, s), fillList: (el) => fillList(el), testMode: () => rrTestMode(), start: () => startNarrowStreets(),
  get mistakes() { return MISTAKES.length; }, get carHalf() { return CAR_HALF_P; }, get carHW() { return CAR_HW; }, get now() { return now; },
  get night() { return night; }, get rain() { return rain; }, get drops() { return drops.length; } });
function narrowReset() {
  if (SCENARIO !== 'narrow') return NARROW.stop();
  AI.forEach(removeCar); AI = [];
  WALK.forEach(w => removeMesh(w.mesh)); WALK = [];
  P.lot = false;
  NARROW.reset();
}
function startNarrowStreets() { $('scen').hidden = true; SCENARIO = 'narrow'; reset(); }
window.startNarrowStreets = startNarrowStreets;
// ---------- end NARROW hooks ----------
// ---------- build oneway: ONE-WAY STREETS hooks (everything else is in oneway.js) ----------
import { makeOneWay } from './oneway.js?v=1';
const ONEWAY = makeOneWay({ THREE, scene, P, renderer, MAT, carMesh, removeMesh, canvasTex, SIGN, beep,
  mistake: (t, w) => mistake(t, w), msg: (t, s) => msg(t, s), fillList: (el) => fillList(el), testMode: () => rrTestMode(), start: () => startOneWay(), levelCard: () => levelCard(),
  get mistakes() { return MISTAKES.length; }, get carHalf() { return CAR_HALF_P; }, get carHW() { return CAR_HW; }, get now() { return now; },
  get night() { return night; }, get rain() { return rain; }, get drops() { return drops.length; } });
function onewayReset() {
  if (SCENARIO !== 'oneway') return ONEWAY.stop();
  AI.forEach(removeCar); AI = [];
  WALK.forEach(w => removeMesh(w.mesh)); WALK = [];
  PEDS.forEach(p => removeMesh(p.mesh)); PEDS = [];
  P.lot = false;
  ONEWAY.reset();
}
function startOneWay() { $('scen').hidden = true; SCENARIO = 'oneway'; reset(); }
window.startOneWay = startOneWay;
// ---------- end build oneway hooks ----------
// ---------- PARA: PARALLEL PARKING on real streets (everything else is in parallel.js) ----------
import { makeParallel, paraY } from './parallel.js?v=2';   // PARA
const PARA = makeParallel({ THREE, scene, P, renderer, myBody, mistake: (t, w) => mistake(t, w), msg: (t, s) => msg(t, s), beep, carMesh: (c, s) => carMesh(c, s), setBodySeeThrough,   // PARA
  get carGeom() { const z = CARS[carCfg.size] || CARS.medium; return { wb: z.wb, rb: z.half - z.rearOH, half: z.half, hw: z.w / 2 }; }, get now() { return now; }, get night() { return night; }, get rain() { return rain; },   // PARA
  get MISTAKES() { return MISTAKES; }, get keys() { return { gas: keyGas, brake: keyBrake, clutch: keyClutch }; }, start: (lv, rd) => startParallel(lv, rd) });   // PARA
function paraReset() {     // PARA
  if (SCENARIO !== 'parallel') return PARA.stop();
  AI.forEach(removeCar); AI = []; PEDS.forEach(p => removeMesh(p.mesh)); PEDS = []; WALK.forEach(w => removeMesh(w.mesh)); WALK = [];
  P.lot = false; P.curb = false; PARA.reset();
}
function startParallel(level, round) { $('scen').hidden = true; SCENARIO = 'parallel'; PARA.choose(level, round); reset(); }   // PARA
window.startParallel = startParallel;   // PARA

// ---------- build challenge: ROAD READY CHALLENGE (everything else is in challenge.js) ----------
import { makeChallenge } from './challenge.js?v=3';   // MOTO-ALL: v2   // build challenge
CH = makeChallenge({ P, get SCENARIO() { return SCENARIO; }, set SCENARIO(v) { SCENARIO = v; }, reset: () => reset(),   // build challenge
  startPracticeLot: (m, d) => startPracticeLot(m, d), PRACTICE, NODES, nodeAt, DIRS, right, exitDir, exitNode, dirIndex, SIG_NODE, RB_NODES, school, LANE, B,
  get MISTAKES() { return MISTAKES; }, clearMistakes: () => { MISTAKES = []; lastMistake = {}; showScore(); }, msg: (t, s) => msg(t, s), beep,
  levelCard: () => levelCard(), fillList: (el) => fillList(el), LEVELS, get level() { return LEVEL; }, setLevel: (l) => setLevel(l), rrTestMode: () => rrTestMode(), mp: () => mpOn(), applySky: () => applySky() });

// ---------- HUD ----------
const wheelEl = $('wheel');
const ARROW = { S: '↑', L: '↰', R: '↱' };
// RB-ROW (Rory, Dec 17, 2026): "if you had them all displayed at the top and then the one that you want to do is highlighted".
// Whenever the GPS is giving a roundabout exit, show all three exits as arrows (left = 3rd, straight = 2nd, right = 1st)
// with the one to take lit up yellow, so it can be read at a glance while driving.
let rbRowKey = '';
function rbRowShow() {
  const row = $('rbRow'); if (!row) return;
  const m = /^\u21ba(\d)/.exec($('gpsArrow').textContent || '');
  const key = m ? m[1] : '';
  if (key === rbRowKey) return;
  rbRowKey = key;
  if (!key) { row.hidden = true; $('gpsArrow').style.display = ''; return; }
  const ex = [['↰', 3, '3rd'], ['↑', 2, '2nd'], ['↱', 1, '1st']];
  row.innerHTML = ex.map(e => '<span' + (e[1] === +key ? ' class="go"' : '') + '>' + e[0] + '<small>' + e[2] + '</small></span>').join('');
  row.hidden = false; $('gpsArrow').style.display = 'none';
}
const WORD = { S: 'Go straight', L: 'Turn left', R: 'Turn right' };
function hud() {
  wheelEl.style.transform = 'rotate(' + P.wheel + 'deg)';
  $('speed').textContent = Math.round(Math.abs(P.v) * 3.6);
  $('gearShow').textContent = P.stalled ? 'STALL' : P.gear;
  $('holdShow').hidden = !P.hold && !P.cruise; $('holdShow').textContent = P.cruise ? 'CRUISE ' + Math.round(P.cruise * 3.6) : 'HOLD ' + Math.round(P.hold * 3.6);
  { const cb = $('cruiseBtn'); if (cb) { cb.classList.toggle('on', !!P.cruise); cb.setAttribute('aria-pressed', String(!!P.cruise)); } }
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
  $('dashL').classList.toggle('on', P.signal < 0); $('dashR').classList.toggle('on', P.signal > 0);   // SIG-CLICK: a steady green ring while that signal is on
  { const hl = $('sigHintL'), hr = $('sigHintR'); if (hl) hl.classList.toggle('on', P.signal < 0); if (hr) hr.classList.toggle('on', P.signal > 0); }
  $('lookC').classList.toggle('on', P.look === 0);
  const rbNear = !P.lot && rbDist() < RB.zone + 25;     // P6: show the roundabout's 30 km/h as you come up to it
  const limit = rbNear ? RB_LIMIT : curLimit();
  $('limit').textContent = limit;
  $('limitBox').classList.toggle('school', limit === SCHOOL_LIMIT && !rbNear);
  $('limitBox').classList.toggle('advis', rbNear);
  GPSX.big = false; GPSX.skip = 0;     // GPS3 (GPSX.skip: the big line is already one step ahead)
  if (P.lot) {          // P5: parking lot directions
    const t = !P.backedOut ? (P.lotFwd ? ['\u2191', 'Pull forward out of your spot'] : ['\u2193', 'Back out of your spot']) : !P.exStop ? ['\u2191', 'Drive to the exit. Stop before the sidewalk'] : ['\u21b1', 'Turn onto the street: right is easiest, left is OK too'];
    $('gpsArrow').textContent = t[0]; $('gpsText').textContent = t[1]; $('gpsDist').textContent = ''; $('gpsBar').style.width = '0%';
  } else if (P.curb && !P.pulling && !P.curbOut) {          // build curb: still parked
    $('gpsArrow').textContent = '\u21b0'; $('gpsText').textContent = "Seatbelt, mirror, shoulder check, signal left, then pull away when it's clear"; $('gpsDist').textContent = '';
  } else if (P.node && P.gps && !P.inNode) {
    GPSX.big = true;   // GPS3
    const n = P.node, dist = Math.max(0, Math.round(P.s - (n.round ? RB.yl : LINE) - CAR_HALF_P));
    const nx2 = P.gps === 'S' && !n.round && P.plan && P.plan[P.planK] && P.plan[P.planK].n === n ? P.plan[P.planK + 1] : null;
    if (nx2) { GPSX.skip = 1;   // GPS-NEXT 3 (Rory, Dec 17, 2026: "I would even say before ... if I'm going straight, then I can be aware of the straight"): going straight here, the big line is already the turn after it
      $('gpsArrow').textContent = nx2.n.round ? '\u21ba' + EXIT_NO[nx2.t] : ARROW[nx2.t];
      $('gpsText').textContent = 'Straight through here, then ' + (nx2.n.round ? 'roundabout: take the ' + ORD[EXIT_NO[nx2.t]] + ' exit' : WORD[nx2.t].toLowerCase() + (nx2.n.sig ? ' at the lights' : ' at the stop'));
      $('gpsDist').textContent = Math.max(0, Math.round(Math.hypot(nx2.n.x - P.x, nx2.n.z - P.z) - (nx2.n.round ? RB.yl : LINE))) + ' m';
    } else {
    $('gpsArrow').textContent = n.round ? '\u21ba' + EXIT_NO[P.gps] : ARROW[P.gps];
    $('gpsText').textContent = n.round ? 'Roundabout: take the ' + ORD[EXIT_NO[P.gps]] + ' exit' : WORD[P.gps] + (n.sig ? ' at the lights' : ' at the stop');
    $('gpsDist').textContent = dist + ' m';
    }
    $('gpsBar').style.width = Math.max(0, Math.min(100, 100 - dist)) + '%';
  } else if (P.inNode && P.gps) {
    GPSX.big = true;   // GPS3
    // GPS-NEXT (Rory, Dec 17, 2026: "once you do the first one, then the next one should show" with its distance and direction):
    // as soon as this turn is done (turned about 70 degrees, or past the middle going straight), show the NEXT turn.
    const n0 = P.inNode, dh0 = wrapA(P.h - P.entryH), nxt = P.plan && P.plan[P.planK + 1];
    const turned = !n0.round && (P.gps === 'L' ? dh0 > 1.2 : P.gps === 'R' ? dh0 < -1.2 : true);   // GPS-NEXT 2 (Rory: "why wouldn't it tell me that immediately?"): going straight, the next turn shows as soon as you enter the intersection
    if (turned && nxt) { GPSX.skip = 1;
      $('gpsArrow').textContent = nxt.n.round ? '\u21ba' + EXIT_NO[nxt.t] : ARROW[nxt.t];
      $('gpsText').textContent = nxt.n.round ? 'Roundabout: take the ' + ORD[EXIT_NO[nxt.t]] + ' exit' : WORD[nxt.t] + (nxt.n.sig ? ' at the lights' : ' at the stop');
      $('gpsDist').textContent = Math.max(0, Math.round(Math.hypot(nxt.n.x - P.x, nxt.n.z - P.z) - (nxt.n.round ? RB.yl : LINE))) + ' m';
    } else {
    if (P.inNode.round) { $('gpsArrow').textContent = '\u21ba' + EXIT_NO[P.gps]; $('gpsText').textContent = 'Take the ' + ORD[EXIT_NO[P.gps]] + ' exit. Signal right before it'; }
    else { $('gpsArrow').textContent = ARROW[P.gps]; $('gpsText').textContent = WORD[P.gps]; }
    $('gpsDist').textContent = '';
    }
  } else if (P.homeLeg) {
    const h = P.homeLeg, d = Math.max(0, Math.round(Math.abs(homeX() - h.n.x) - dot([P.x - h.n.x, P.z - h.n.z], h.e)));
    $('gpsArrow').textContent = '\u2691'; $('gpsText').textContent = 'Back to the start'; $('gpsDist').textContent = d + ' m';
  } else if (!P.inNode && !P.homeLeg && planStep() && dot([Math.sin(P.h), Math.cos(P.h)], [planStep().n.x - P.x, planStep().n.z - P.z]) > 0) {   // GPS3: announce the next turn early (as soon as the last one is done)
    const q = planStep(); GPSX.big = true;
    $('gpsArrow').textContent = q.n.round ? '\u21ba' + EXIT_NO[q.t] : ARROW[q.t];
    $('gpsText').textContent = q.n.round ? 'Roundabout: take the ' + ORD[EXIT_NO[q.t]] + ' exit' : WORD[q.t] + (q.n.sig ? ' at the lights' : ' at the stop');
    $('gpsDist').textContent = Math.max(0, Math.round(Math.hypot(q.n.x - P.x, q.n.z - P.z) - (q.n.round ? RB.yl : LINE))) + ' m';
  } else if (!P.inNode && !P.homeLeg && (Math.abs(P.x) > B + 9 || Math.abs(P.z) > B + 9) && (P.x * Math.sin(P.h) + P.z * Math.cos(P.h)) > 0) {   // P7b: heading into a dead end
    $('gpsArrow').textContent = '\u27f2'; $('gpsText').textContent = 'Dead end ahead: turn around in the circle at the end of the street'; $('gpsDist').textContent = '';
  } else { $('gpsArrow').textContent = '↑'; $('gpsText').textContent = 'Follow the road'; $('gpsDist').textContent = ''; }
  gpsThen();
  if (!(P.node && P.gps && !P.inNode)) $('gpsBar').style.width = '0%';
  rbRowShow();   // RB-ROW
  if (!backOn() && $('bcBox')) $('bcBox').hidden = true;   // BACKCAM: the backup camera only shows in reverse
  ['rear', 'left', 'right'].forEach(k => mirrorBoxes[k].classList.toggle('chk', now - (mirrorFlash[k] || -9) < 0.7));
  $('lightsBtn').classList.toggle('on', !!P.lights); $('dashLights').classList.toggle('lit', !!P.lights);
  $('beamBtn').textContent = { low: 'LOW BEAMS', high: 'HIGH BEAMS', auto: 'AUTO BEAMS' }[P.beam]; $('beamBtn').classList.toggle('on', P.beam !== 'low');   // P7
  $('dashHigh').classList.toggle('lit', highOn);
  { const bl = $('dashBelt'); if (bl) bl.classList.toggle('lit', !P.belt); const bb = $('beltBtn'); if (bb) bb.classList.toggle('on', !!P.belt); }   // build curb: red BELT light until you buckle up
  $('gpsCount').textContent = P.lot ? 'Parking lot' : P.curb && !P.curbOut ? 'At the curb' : P.homeLeg ? 'Last street' : 'Intersection ' + Math.min(P.stops + 1, planTotal()) + ' of ' + planTotal();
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
// build 21: head angle in 45° steps (HEADBACK: it now returns to forward on its own, see below); P.look keeps the old meaning for the rest of the code (±1 mirror glance, ±2 shoulder check or more)
function setLook(deg) { P.lookDeg = deg; const m = Math.abs(deg); P.look = Math.sign(deg) * (m >= 90 ? 2 : m >= 45 ? 1 : 0); }
// HEADBACK (Rory): the normal head position is FORWARD. The head comes back to forward ON ITS OWN, so the student never taps back.
//   1 tap LOOK LEFT / RIGHT = quick glance at that side mirror (45°): holds GLANCE_HOLD, then returns to forward.
//   2 quick taps (the 2nd within DOUBLE_TAP) = shoulder check (90°): holds SHOULDER_HOLD, then returns. More taps go further (up to 180°).
//   Exceptions: in REVERSE (or rolling backward) a look of 90° or more stays back until you shift out of R or tap AHEAD;
//   holding an arrow key keeps the head turned until you let go (then it returns after the hold time). AHEAD = instant return.
//   The checks still count: the glance sets P.chkL / P.chkR at once, and the holds are long enough for P.yaw to pass the rule
//   thresholds (0.7 rad glance, 1.45 rad shoulder), so P.shLT, P.lookedL, exL / exR etc. see them as before.
const GLANCE_HOLD = 0.5;     // HEADBACK-FAST (Rory, Dec 17, 2026): quicker snap back, was 0.8 s
const SHOULDER_HOLD = 0.8;   // HEADBACK-FAST: was 1.2 s
const DOUBLE_TAP = 0.5;      // HEADBACK: second tap within this many seconds = shoulder check
const HB = { back: -99, tapT: -99, tapDir: 0, key: '' };   // HEADBACK: return time, last tap, arrow key being held
function hbArm() { HB.back = now + (Math.abs(P.lookDeg || 0) >= 90 ? SHOULDER_HOLD : GLANCE_HOLD); }   // HEADBACK
function hbTap(dir) {        // HEADBACK: new head angle for a LOOK tap (dir +1 left, -1 right)
  const d = P.lookDeg || 0, quick = dir === HB.tapDir && now - HB.tapT <= DOUBLE_TAP;
  HB.tapT = now; HB.tapDir = dir;
  return Math.sign(d) === dir && (quick || Math.abs(d) >= 90) ? Math.max(-180, Math.min(180, d + 45 * dir)) : 45 * dir;
}
function hbTick() {          // HEADBACK: called each step from stepPlayer
  if (!P.lookDeg) return;
  if (HB.key || ((P.gear === 'R' || P.v < -0.3) && Math.abs(P.lookDeg) >= 90)) { hbArm(); return; }   // held key / reversing: stay turned
  if (now >= HB.back) setLook(0);
}
function checkMirror(k) {          // P5: tap a mirror (or M / Z / X) to check it
  start(); mirrorFlash[k] = now;
  if (k === 'rear') { P.chkRear = true; P.rearT = now; } else if (k === 'left') P.chkL = true; else P.chkR = true;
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
function bcCopy() {   // BACKCAM: copy the camera picture (drawn under the dash panel) into the canvas on the GPS screen
  const g = $('gps'), c = $('bcCanvas'), box = $('bcBox'); if (!g || !c || !box) return;
  const R = g.getBoundingClientRect(); Object.assign(box.style, { left: R.left + 'px', top: R.top + 'px', width: R.width + 'px', height: R.height + 'px' }); box.hidden = false;
  const r = rectOf(g), pr = renderer.getPixelRatio(), H = view.clientHeight;
  const w = Math.max(1, Math.round(r.w * pr)), h = Math.max(1, Math.round(r.h * pr));
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  try { c.getContext('2d').drawImage(renderer.domElement, Math.round(r.x * pr), Math.round((H - r.y - r.h) * pr), w, h, 0, 0, w, h); } catch (e) { /* never stop the sim */ }
}
function backOn() { return !VEH && P.gear === 'R'; }   // BACKCAM: the car only (not the motorcycle)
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
  let dt = Math.min(0.05, (t - last) / 1000), subs = 1;
  if (mpOn()) { const el = Math.max(0, (t - last) / 1000); subs = Math.max(1, Math.min(20, Math.ceil(el / 0.05))); dt = Math.min(0.05, el / subs); }   // MP: a slow frame is done in small steps (game time keeps up with real time)
  last = t;
  if (window.RR_TILT && !started && window.RR_TILT.wantsStart()) start();   // build tilt: tilt forward / back starts the drive
  for (let k = 0; k < subs * (window.ROAD_FAST || 1); k++) {     // ROAD_FAST: test speed-up only
    if (mpOn()) { mpStep(dt); continue; }                         // MP: the town keeps going while you read a card
    if (P.failed || P.done || !started || overlayOpen()) break;     // P7: any menu or panel pauses the drive
    if (window.ROAD_BOT) window.ROAD_BOT(dt);
    now += dt; P.t += dt;
    stepPlayer(dt);
    if (PRACTICE.active) { if (!(VEH && VEH.practiceStep && VEH.practiceStep(dt))) PRACTICE.step(dt); continue; }   // P7e: practice lot: no traffic, its own rules (practicelot.js) (build 36 moto: or the motorcycle cone drills)
    if (PARA.active) { PARA.step(dt); continue; }           // PARA: parallel parking: its own traffic and rules (parallel.js)
    if (NARROW.active) { NARROW.step(dt); continue; }       // NARROW: narrow streets: its own traffic and rules (narrowstreets.js)
    if (GARAGE.active) { GARAGE.step(dt); continue; }       // GARAGE: parking garage: its own traffic and rules (garage.js)
    if (HWY.active) { HWY.step(dt); continue; }             // HWY: multi-lane highway: its own traffic and rules (highway.js)
    if (ONEWAY.active) { ONEWAY.step(dt); continue; }       // build oneway: one-way streets (oneway.js)
    if (CLOVER.active) { CLOVER.step(dt); continue; }       // CLOVER: cloverleaf interchange: its own traffic and rules (cloverleaf.js)
    if (CITYL.active) { CITYL.step(dt); continue; }         // CXL: city lights: its own traffic, lights and rules (citylights.js)
    stepAI(dt); stepPeds(dt); stepWalkers(dt); stepLotTraffic(dt);
    stepIntersections(dt); stepLot(dt);
    if (SCENARIO === 'country') crStep(dt);   // P7g
    checkRules(dt); checkBeams(dt);
    if (VEH && VEH.rules) VEH.rules(dt);     // build 36 (moto): motorcycle rules (moto/rules.js)
  }
  if (CH && CH.running) CH.tick();            // build challenge: has this segment been done?
  if (mpOn() && MPH.frame) MPH.frame();       // MP: draw the other players (and, on a joiner, the host's traffic)
  updateBeams(false);
  if (P.signal && Math.floor(now * 2.5) !== lastBlink) { lastBlink = Math.floor(now * 2.5); if (lastBlink % 2 === 0) tick(); }
  if (msgT > 0 && (msgT -= dt) <= 0) msg('');
  if (warnT > 0 && (warnT -= dt) <= 0) $('warn').hidden = true;     // P7
  // camera rig = the car
  rig.position.set(P.x, 0, P.z);
  rig.rotation.y = P.h;
  camera.rotation.set(-0.06, Math.PI + P.yaw, 0);
  myBody.position.set(P.x, 0, P.z); myBody.rotation.y = P.h;
  rrPose(rig, P.x, P.z, P.h); rrPose(myBody, P.x, P.z, P.h); rrStepHwy(dt);   // P7c: follow the overpass ramp; highway traffic
  frontWheels.forEach(g => { g.rotation.y = -(P.wheel / 15) * Math.PI / 180; });   // tyres steer
  p7fTick();                                                                        // P7f: wipers parked unless sweeping
  if (VEH && VEH.frame) VEH.frame(dt);                                              // build 36 (moto): lean, camera roll, chase cam, grips
  hud(); updateSignals(); engineSound();   // ENGINE
  if (VEH && VEH.hud) VEH.hud();     // build 36 (moto): motorcycle dash, helmet light, gear lever, lean bar
  if (PRACTICE.active && !(VEH && VEH.practiceHud && VEH.practiceHud())) PRACTICE.hud();      // P7e (build 36 moto: or the motorcycle drills)
  if (PARA.active) PARA.hud();              // PARA
  if (NARROW.active) NARROW.hud();          // NARROW
  if (GARAGE.active) GARAGE.hud();          // GARAGE
  if (HWY.active) HWY.hud();                // HWY
  if (ONEWAY.active) ONEWAY.hud();          // build oneway
  if (CLOVER.active) CLOVER.hud();          // CLOVER
  if (CITYL.active) CITYL.hud();            // CXL
  if (SCENARIO === 'country') crHud();   // P7g
  // P5: both side mirrors show at the edges when you look ahead; turn your head and that mirror moves toward the middle
  // build 20 (Rory): the side mirrors never change location: they stay at their places at the edges of the screen
  // (glance with LOOK once: that mirror flashes and counts as checked). They are hidden only during a shoulder check.
  const shoulder = Math.abs(P.look) === 2;
  mirrorBoxes.left.hidden = shoulder; mirrorBoxes.right.hidden = shoulder;
  mirrorBoxes.left.classList.add('ahead'); mirrorBoxes.right.classList.add('ahead');
  mirrorBoxes.rear.hidden = Math.abs(P.yaw) > 1.2 || !!(VEH && VEH.mirrors === 'two');   // build 36 (moto): no rear-view mirror on a motorcycle
  if (P.yaw >= 0.6 && P.yaw <= 1.8) P.chkL = true;
  if (P.yaw <= -0.6 && P.yaw >= -1.8) P.chkR = true;
  stepRain(dt);
  if (window.ROAD_NORENDER) { requestAnimationFrame(frame); return; }     // tests only: run without drawing (several tabs on one slow test machine)
  // main view
  const w = view.clientWidth, h = view.clientHeight;
  renderer.setScissorTest(false);
  renderer.setViewport(0, 0, w, h);
  cabin.visible = true; myBody.visible = false;
  if (window.RR_GHOST_TICK) { try { window.RR_GHOST_TICK(dt); } catch (e) { /* classmates' ghost cars must never stop the sim */ } }   // build 18: ghosts.js
  renderer.render(scene, camera);
  // mirrors
  renderer.setScissorTest(true);
  cabin.visible = false;
  if (!overlayOpen()) {     // P7 (QA env #4): no mirror drawing while a panel is open
    renderMirror(rearCam, mirrorBoxes.rear);
    if (backOn()) { if (backCam.parent !== rig) rig.add(backCam); backCam.position.set(0, 1.0, -CAR_HALF_P + 0.1); backCam.rotation.set(-0.8, 0, 0); renderMirror(backCam, $('gps')); bcCopy(); }   // BACKCAM
    renderMirror(leftCam, mirrorBoxes.left);
    renderMirror(rightCam, mirrorBoxes.right);
    if (PARA.active) PARA.render();          // PARA: Learner top-view helper camera
  }
  renderer.setScissorTest(false);
  requestAnimationFrame(frame);
}

// MP: one step of a multiplayer drive. Only the host moves the traffic and the people walking; you drive
// whenever you have started (menus don't pause it: the other players keep going).
function mpStep(dt) {
  const playing = started && !P.failed && !P.done;
  if (playing && window.ROAD_BOT) window.ROAD_BOT(dt);
  now += dt;
  if (playing) { P.t += dt; stepPlayer(dt); }
  if (MPH.host) { stepAI(dt); stepPeds(dt); stepWalkers(dt); if (MPH.hostStep) MPH.hostStep(); }
  if (!playing) return;
  if (PRACTICE.active) return PRACTICE.step(dt);
  stepIntersections(dt);
  if (SCENARIO === 'country') crStep(dt);
  checkRules(dt); checkBeams(dt);
}

// ---------- input ----------
let keyGas = false, keyBrake = false, keyClutch = false, started = false, holdOn = true;
function start() { if (MPH && MPH.lobby) return; if (!started) { started = true; } $('goal').hidden = true; ac(); }   // MP: nothing starts behind the lobby
// P2: arrows drive the car; W A S D move your head
const KEY = { KeyW: 'gas', KeyS: 'brake', Space: 'brake', KeyA: 'left', KeyD: 'right' };   // P3: W A S D drive
const ACT_KEY = { ArrowUp: 'LOOKC', ArrowLeft: 'LOOKL', ArrowRight: 'LOOKR', ArrowDown: 'SHOULDER',   // P3: arrows = head
  KeyQ: 'SIGL', KeyE: 'SIGR', KeyF: 'WIPER', KeyH: 'LIGHTS', KeyB: 'BEAMS', KeyK: 'BELT', KeyJ: 'CRUISE', KeyY: 'HORN', KeyM: 'MIR_rear', KeyZ: 'MIR_left', KeyX: 'MIR_right',
  KeyP: 'G_P', KeyR: 'G_R', KeyN: 'G_N', KeyG: 'G_D', Digit1: 'G_1', Digit2: 'G_2', Digit3: 'G_3', Digit4: 'G_4',
  Numpad1: 'G_1', Numpad2: 'G_2', Numpad3: 'G_3', Numpad4: 'G_4', PageUp: 'G_UP', PageDown: 'G_DOWN' };
window.addEventListener('keydown', e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;     // build 18: typing initials / the class code does not drive
  if (!$('scen').hidden) { if (e.code === 'Escape') $('scen').hidden = true; return; }
  if (!$('mlist').hidden) { if (e.code === 'Escape') closeList(); return; }       // P7
  const k = KEY[e.code];
  if (k) {
    e.preventDefault(); start();
    if (k === 'gas') keyGas = true; else if (k === 'brake') keyBrake = true; else if (k === 'left') P.keyL = true; else P.keyR = true;
    return;
  }
  if (e.code === 'KeyC') { keyClutch = true; start(); return; }   // P3: C = clutch
  if (e.repeat) return;
  if (e.code === 'ArrowLeft' || e.code === 'ArrowRight' || e.code === 'ArrowDown') HB.key = e.code;   // HEADBACK: holding the key keeps the head turned
  if (e.code === 'KeyY') { e.preventDefault(); hornStart(); return; }   // HORN: held = full horn
  const a = ACT_KEY[e.code];
  if (a) { e.preventDefault(); act(a); }
});
window.addEventListener('keyup', e => {
  if (e.code === 'KeyY') hornStop();   // HORN
  if (e.code === HB.key) { HB.key = ''; hbArm(); }   // HEADBACK: let go = the hold time starts, then the head returns
  const k = KEY[e.code];
  if (e.code === 'KeyC') keyClutch = false;
  if (k === 'gas') keyGas = false; else if (k === 'brake') keyBrake = false; else if (k === 'left') P.keyL = false; else if (k === 'right') P.keyR = false;
});
window.addEventListener('blur', () => { hornStop(); if (HB.key) { HB.key = ''; hbArm(); } });   // HEADBACK: a lost key-up never leaves the head stuck
function act(a) {
  if (VEH && VEH.act && VEH.act(a)) return;     // build 36 (moto): HELMET, no wipers / rear-view mirror / cruise, VISOR, CHASE CAM
  if (a === 'RESET') return CH && CH.on ? CH.restart() : reset();     // build challenge: RESET / DRIVE AGAIN in the challenge = back to the length card
  if (a === 'SCEN_CHAL') return CH.open();                               // build challenge
  if (a === 'NIGHT') { setNight(!night); if (night && !P.lights) msg('It is dark: turn on your headlights (H)', 4); return; }   // P7: say so
  if (a === 'SCEN') { $('scen').hidden = false; return; }
  if (a === 'SCEN_CURB') { $('scen').hidden = true; SCENARIO = 'curb'; return reset(); }   // build curb
  if (a === 'SCEN1') { $('scen').hidden = true; SCENARIO = 'lot'; return reset(); }
  if (a === 'SCEN2') { $('scen').hidden = true; SCENARIO = 'lotback'; return reset(); }
  if (a === 'SCEN3') { $('scen').hidden = true; SCENARIO = 'stops'; return reset(); }
  if (a === 'SCEN4') { $('scen').hidden = true; SCENARIO = 'country'; return reset(); }   // P7g
  if (a.startsWith('MIR_')) return checkMirror(a.slice(4));
  if (a === 'CRUISE') {      // build 28: set / cancel cruise control
    if (P.cruise) { P.cruise = 0; msg('Cruise off', 1.2); }
    else if (P.v * 3.6 >= 30 && P.gear !== 'R' && P.gear !== 'P' && P.gear !== 'N') { P.cruise = Math.round(P.v * 3.6) / 3.6; msg('Cruise set at ' + Math.round(P.cruise * 3.6) + ' km/h. Brake to turn it off.', 2); }
    else msg('Get up to speed first (30 km/h or more), then set the cruise', 2);
    return;
  }
  if (a === 'HOLD') { holdOn = !holdOn; P.hold = 0; $('holdBtn').textContent = holdOn ? 'SPEED HOLD ON' : 'SPEED HOLD OFF'; return; }
  if (a === 'RAIN') { rain = !rain; applySky(); if (rain && !P.wiper) msg('It is raining: turn on your wipers (F)', 4); return; }   // P7: say so
  if (a === 'HOOD' && roadTest()) return msg('Road test: the car body stays solid', 1.5);   // build diff
  if (a === 'HOOD') { const L = [0, 25, 50, 75, 90]; carCfg.hoodPct = L[(L.indexOf(carCfg.hoodPct) + 1) % L.length]; $('hoodSel').value = carCfg.hoodPct; buildCar(); return; }
  if (a === 'TRANS') {
    if (Math.abs(P.v) > 0.1) return msg('Stop the car first', 2);
    P.trans = P.trans === 'manual' ? 'auto' : 'manual'; P.gear = P.trans === 'manual' ? 'N' : 'P'; P.stalled = false; return;
  }
  start();
  if (a === 'BELT') { P.belt = !P.belt; msg(P.belt ? 'Seatbelt on' : 'Seatbelt off', 1.2); return; }   // build curb
  if (a === 'HORN') { horn(); return; }   // HORN
  if (a === 'SIGL') P.signal = P.signal ? 0 : -1;   // DASH (Rory): any tap while a signal is on turns it OFF (same side or the other side);
  else if (a === 'SIGR') P.signal = P.signal ? 0 : 1;   // DASH: a second tap then turns the new side on (Q / E keys, the stalk and touch all come here)
  // HEADBACK: taps no longer add up forever: the head returns to forward on its own (hbTap / hbTick above)
  // P7: LOOK once = glance at that side mirror (counts as checking it); again = shoulder check over that shoulder
  // build 21 (Rory): each tap turns the head 45° that way (left +, right −), never more than 180° from straight ahead.
  //   45° = that side mirror (counts as checking it) · 90° = shoulder check · 135° = over the shoulder · 180° = straight behind
  else if (a === 'LOOKL' || a === 'LOOKR') {
    setLook(hbTap(a === 'LOOKL' ? 1 : -1)); hbArm();   // HEADBACK: 1 tap = glance, 2 quick taps = shoulder check; returns on its own
    if (P.lookDeg === 45) { mirrorFlash.left = now; P.chkL = true; msg('Left mirror. Tap LOOK LEFT twice quickly for a shoulder check', 1.5); }   // HEADBACK
    else if (P.lookDeg === -45) { mirrorFlash.right = now; P.chkR = true; msg('Right mirror. Tap LOOK RIGHT twice quickly for a shoulder check', 1.5); }   // HEADBACK
    else if (Math.abs(P.lookDeg) === 90) msg((P.lookDeg > 0 ? 'Left' : 'Right') + ' shoulder check', 1.2);
    else if (Math.abs(P.lookDeg) === 180) msg('Looking straight behind', 1.2);
  }
  else if (a === 'LOOKC') { if (!P.lookDeg) checkMirror('rear'); else setLook(0); }   // build 20: up arrow = rear-view mirror when already looking ahead, otherwise look ahead
  else if (a === 'SHOULDER') { setLook((P.lookDeg || 0) > 0 ? 180 : (P.lookDeg || 0) < 0 || P.gear === 'R' ? -180 : 180); hbArm(); msg('Looking straight behind', 1.2); }   // build 21: down arrow = look directly behind (over the right shoulder when backing up)
  else if (a === 'WIPER') P.wiper = (P.wiper + 1) % 4;
  else if (a === 'LIGHTS') { P.lights = !P.lights; applySky(); }
  else if (a === 'BEAMS') { P.beam = BEAMS[(BEAMS.indexOf(P.beam) + 1) % BEAMS.length]; updateBeams(true); msg({ low: 'Low beams', high: 'High beams', auto: 'Auto high beams: they dim for other cars' }[P.beam], 1.5); }   // build diff: % BEAMS.length (Road test has no AUTO)
  else if (a === 'G_UP') shiftStep(-1);
  else if (a === 'G_DOWN') shiftStep(1);
  else if (a.startsWith('G_')) shift(a.slice(2));
}
// P7 (QA ui #1): controls react on pointerdown, so a second finger works while one holds BRAKE or GAS
document.querySelectorAll('[data-a]').forEach(b => b.addEventListener(b.closest('#controls') ? 'pointerdown' : 'click', () => { act(b.dataset.a); b.blur(); }));
$('scenClose').addEventListener('click', () => { $('scen').hidden = true; });
// P7: the mistakes list
$('mistBtn').addEventListener('click', e => { openList(); e.currentTarget.blur(); });
$('mlistClose').addEventListener('click', closeList);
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
  $('mirrorLeft').addEventListener('pointerdown', () => checkMirror('left'));
  $('mirrorRight').addEventListener('pointerdown', () => checkMirror('right'));
}
// P3: the GOAL message goes away on the first click, tap or key anywhere
window.addEventListener('pointerdown', () => { $('goal').hidden = true; }, true);
window.addEventListener('keydown', () => { $('goal').hidden = true; }, true);

// steering wheel: drag it round with a finger or the mouse
let grabA = 0, grabW = 0;
const wheelWrap = $('wheelWrap');
const angleAt = (e) => { const r = wheelWrap.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
let lastA = 0;
wheelWrap.addEventListener('pointerdown', e => {
  P.lastMX = e.clientX;   // MOUSE-STEER
  { const r = wheelWrap.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    if (Math.hypot(dx, dy) < r.width * 0.22) { wheelWrap.setPointerCapture(e.pointerId); P.hornHeld = true; hornStart(); return; } }   // HORN: hold the middle (the hub) to honk; it never steers
  start(); wheelWrap.setPointerCapture(e.pointerId); P.dragging = true; lastA = angleAt(e); });
wheelWrap.addEventListener('pointermove', e => {
  if (!P.dragging) return;
  if (e.pointerType === 'mouse') {   // MOUSE-STEER (Rory, Dec 17, 2026): the mouse can't go below the screen to turn round the hub, so a mouse
    const dx = e.clientX - (P.lastMX ?? e.clientX); P.lastMX = e.clientX;   // steers by sliding left / right: 1 cm or so of mouse = about 90 degrees of wheel
    const prop = 1 + 2.6 * (1 - Math.min(1, Math.abs(P.v) * 3.6 / 60));   // PROP-STEER (Rory, Dec 17, 2026, "like the new Teslas"): a small slide turns a lot when slow, less at speed
    P.wheel = Math.max(-450, Math.min(450, P.wheel + dx * prop)); return;
  }
  const a = angleAt(e);
  let d = a - lastA; if (d > 180) d -= 360; if (d < -180) d += 360;
  lastA = a;
  P.wheel = Math.max(-450, Math.min(450, P.wheel + d));
});
// MOUSE-STEER: the mouse scroll wheel also turns the steering wheel (each notch about 25 degrees; Ctrl + scroll still zooms the page)
window.addEventListener('wheel', e => {
  if (e.ctrlKey || overlayOpen() || e.target.closest('.over, .card, #scen, #gps, #dashPanel')) return;
  e.preventDefault(); start();
  P.wheel = Math.max(-450, Math.min(450, P.wheel + Math.sign(e.deltaY) * 25));
}, { passive: false });
const letGo = () => { P.dragging = false; if (P.hornHeld) { P.hornHeld = false; hornStop(); } };   // HORN: letting go ends the horn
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
document.querySelectorAll('#shifter [data-g]').forEach(b => b.addEventListener('pointerdown', () => { start(); shift(b.dataset.g); }));
// signal stalk: push up = right, push down = left (tap the same half again to cancel)
$('sigStalk').addEventListener('pointerdown', e => { const r = e.currentTarget.getBoundingClientRect(); act(e.clientY < r.top + r.height / 2 ? 'SIGR' : 'SIGL'); });
// SIG-CLICK (Rory, Dec 17, 2026): click / tap the dash arrows to signal that way (same as Q / E)
$('dashL').addEventListener('pointerdown', e => { e.stopPropagation(); act('SIGL'); });
$('dashR').addEventListener('pointerdown', e => { e.stopPropagation(); act('SIGR'); });
$('wiperStalk').addEventListener('pointerdown', () => act('WIPER'));
document.addEventListener('contextmenu', e => { if (e.target.closest('#controls')) e.preventDefault(); });

applyLevel();   // build diff
reset();
buildCar();
setNight(false);
resize();
requestAnimationFrame(frame);
{ const q = (new URLSearchParams(location.search).get('course') || '').toLowerCase();   // build curb: ?course=practice / parking (practice lot)
  if (q === 'practice') startPracticeLot('drive'); else if (q === 'parking') startPracticeLot('park', 'a'); }
if ((new URLSearchParams(location.search).get('course') || '').toLowerCase() === 'narrow') startNarrowStreets();   // NARROW: ?course=narrow
if ((new URLSearchParams(location.search).get('course') || '').toLowerCase() === 'highway') startHighway();   // HWY: ?course=highway
if ((new URLSearchParams(location.search).get('course') || '').toLowerCase() === 'cloverleaf') startCloverleaf();   // CLOVER: ?course=cloverleaf
{ const q = (new URLSearchParams(location.search).get('course') || '').toLowerCase(); if (q === 'citylights') startCityLights('drive'); else if (q === 'readlights') startCityLights('drill'); }   // CXL: ?course=citylights / readlights
if ((new URLSearchParams(location.search).get('course') || '').toLowerCase() === 'garage') startGarage(new URLSearchParams(location.search).get('level'));   // GARAGE: ?course=garage (&level=learner|standard|roadtest)
if ((new URLSearchParams(location.search).get('course') || '').toLowerCase() === 'oneway') startOneWay();   // build oneway: ?course=oneway
if ((new URLSearchParams(location.search).get('course') || '').toLowerCase() === 'challenge') CH.open();   // build challenge: ?course=challenge
{ const u = new URLSearchParams(location.search); if ((u.get('course') || '').toLowerCase() === 'parallel') startParallel((u.get('level') || '').toLowerCase(), (u.get('round') || '').toLowerCase()); }   // PARA: ?course=parallel[&level=learner|standard|roadtest][&round=big|tight|left|uphill|downhill]
// build 47 (Rory, Dec 4 2026): "even in the car simulators, if you're supposed to put your seatbelt on, have the flashing
// arrow go through the sequence of events that have to happen before you can start doing something."
// Yellow START STEPS arrows (/assets/startsteps.js): 0 (phone), SEATBELT, then hold the brake and shift out of Park
// (manual: hold the clutch and pick 1st). Every new drive / course starts this way (resetPlayer: belt off, in Park).
// The motorcycle (road-ready-moto) keeps its own steps: these are for the car only.
// SIZE-STEP (Rory, Dec 17, 2026): "if I hold control and scroll ... have that as a first step to get all of the things the size you want".
// Laptops / computers only (a mouse), once per browser tab: hold Ctrl and scroll to size everything, then Next.
const rrSizeStep = { id: 'size', el: '#speedo', next: true,
  text: 'Make everything the size you like: hold <kbd>Ctrl</kbd> and scroll the mouse wheel (or press <kbd>Ctrl</kbd> <kbd>+</kbd> / <kbd>Ctrl</kbd> <kbd>&minus;</kbd>; <kbd>Ctrl</kbd> <kbd>0</kbd> puts it back). Then click <b>Next</b>.',
  need: () => { let done = false; try { done = sessionStorage.getItem('rrSized') === '1'; } catch (e) {}
    if (rrSizeStep.skipped && !done) { try { sessionStorage.setItem('rrSized', '1'); } catch (e) {} done = true; }
    return !done && matchMedia('(pointer: fine)').matches; } };
if (!VEH) (window.StartStepsQ = window.StartStepsQ || []).push({ blocked: () => overlayOpen() || !!(MPH && MPH.lobby) || P.done || P.failed, steps: [
  rrSizeStep,
  { id: 'belt', el: '#beltBtn', need: () => !P.belt, text: 'Buckle your <b>SEATBELT</b> first.', key: 'Press <kbd>K</kbd> to buckle your <b>SEATBELT</b>.' },
  { id: 'gear', at: 'left', el: () => document.querySelector('#shifter [data-g="' + rrFirstGear() + '"]'),
    need: () => P.trans === 'manual' ? P.gear === 'N' : P.gear === 'P',
    text: () => P.trans === 'manual' ? 'Hold the <b>CLUTCH</b>, then tap <b>' + rrFirstGear() + '</b>' + (rrFirstGear() === 'R' ? ' (reverse).' : ' (first gear).')
      : 'Hold the <b>BRAKE</b>, then tap <b>' + rrFirstGear() + '</b>' + (rrFirstGear() === 'R' ? ' (reverse) to back out.' : ' (drive).'),
    key: () => P.trans === 'manual' ? 'Hold <kbd>C</kbd> (clutch) and press <kbd>' + rrFirstGear() + '</kbd>' + (rrFirstGear() === 'R' ? ' (reverse).' : ' (first gear).')
      : 'Hold <kbd>S</kbd> (brake) and press <kbd>' + (rrFirstGear() === 'R' ? 'R' : 'G') + '</kbd>: shift into ' + (rrFirstGear() === 'R' ? 'reverse.' : 'drive.') }] });
function pdBraking() { try { const t = window.PhoneDrive && PhoneDrive.sliderOn() && PhoneDrive.throttle(); return !!(t && t.held && t.v < -0.05); } catch (e) { return false; } }   // build 47: phone slider held on BRAKE counts before the drive has started
function rrFirstGear() { return SCENARIO === 'lotback' ? 'R' : P.trans === 'manual' ? '1' : 'D'; }
window.ROAD = { gapTooSmall, lotCar, get WALK() { return WALK; }, PARKED, LOT, B, checkMirror, shift, get keyClutch() { return keyClutch; }, set keyClutch(v) { keyClutch = v; }, P, get AI() { return AI; }, get PEDS() { return PEDS; }, NODES, act, buildPath, blockReason, LINE, CAR_HALF, start: () => start(),
  SIG, RB, SIG_NODE, RB_NODE, lightFor, sigPhase, rbBlocked, ringVehicles, spawnCar, removeCar, pedBlocks, spawnPed, oncomingFor, redRightBlocked, pathPos, legAng, angOf, wrap2,
  get now() { return now; }, get SCENARIO() { return SCENARIO; }, get STOPS_TO_FINISH() { return planTotal(); }, testFail: (t, w) => fail(t, w), get HOME() { return { x: homeX(), z: B, a: HOME_A, b: HOME_B }; }, makePlan, onRoad, reset,
  mistake, putBack, openList, closeList, finish, get MISTAKES() { return MISTAKES; }, get SAFE() { return SAFE; }, checkRules, stepIntersections, stepLot, set ROAD_NIGHT(v) { setNight(v); },
  playerSees, steerGain, get spawnLog() { return spawnLog; }, set spawnLog(v) { spawnLog = v; }, nodeAt, stepLotTraffic, beamCars, get carGeom() { const z = CARS[carCfg.size] || CARS.medium; return { wb: z.wb, rb: z.half - z.rearOH, half: z.half }; }, get highOn() { return highOn; }, _headlight: headlight, _scene: scene, _THREE: THREE, _rig: rig, carMesh, rrPose, MAT, get camera() { return camera; }, get keyBrake() { return keyBrake; },
  get AREA() { return SCENARIO === 'country' || P.x > 3000 ? 'c' : PRACTICE.active ? 'p' : PARA.active ? 'pp' : GARAGE.active ? 'g' : NARROW.active || NARROW.inBox(P.x, P.z) ? 'n' : HWY.active || HWY.inBox(P.x, P.z) ? 'h' : CLOVER.active || CLOVER.inBox(P.x, P.z) ? 'cl' : CITYL.active || CITYL.inBox(P.x, P.z) ? 'cx' : ONEWAY.active ? 'o' : 't'; },   /* build 18: which world you are in (ghosts.js shows only classmates in the same one) */
  findNext, RB_NODES, get rbLeft() { return P.rbLeft || []; }, CURB_START, BELT_COUNTS, spawnCurbBike: () => curbBike(true) };   /* build curb */   // for testing (P7b: RB_NODES, rbLeft = roundabouts the plan still has to visit)
// Build 26: MP: what the multiplayer page (road-ready-multi/mpsim.js) may use. Not set in single player.
if (MPH) MPH.sim = {
  get now() { return now; }, set now(v) { now = v; }, get AI() { return AI; }, set AI(v) { AI = v; }, get PEDS() { return PEDS; }, set PEDS(v) { PEDS = v; },
  get WALK() { return WALK; }, set WALK(v) { WALK = v; }, get started() { return started; }, get night() { return night; }, get SCENARIO() { return SCENARIO; },
  get MISTAKES() { return MISTAKES; }, get keyBrake() { return keyBrake; }, planTotal: () => planTotal(),
  P, NODES, DIRS, SIG, SIG_NODE, RB, CW, LANE, LINE, CAR_HALF, PARKED, school, MAT, scene, THREE, right,
  buildPath, pathPos, carMesh, removeCar, removeMesh, pedMesh, placePed, prepareNode, fillLot, placeSchool, rrPose,
  waitingAt, blockReason, msg: (t, s) => msg(t, s), mistake: (t, w) => mistake(t, w), putBack: () => putBack(), reset: () => reset(), carOverlap, act: (a) => act(a),
};
// build 36 (moto): what the motorcycle page (driving/road-ready-moto/moto/*.js) may use. Not set on the car page.
if (VEH) {
  VEH.sim = {
    get now() { return now; }, get started() { return started; }, get night() { return night; }, get rain() { return rain; }, get SCENARIO() { return SCENARIO; },
    get MISTAKES() { return MISTAKES; }, get keyGas() { return keyGas; }, get keyBrake() { return keyBrake; }, get keyClutch() { return keyClutch; }, get holdOn() { return holdOn; },
    get drops() { return drops; }, set drops(v) { drops = v; }, get AI() { return AI; }, get PEDS() { return PEDS; }, get WALK() { return WALK; }, get LEVEL() { return LEVEL; }, get highOn() { return highOn; },
    P, THREE, scene, camera, rig, cabin, myBody, leftCam, rightCam, rearCam, renderer, NODES, LINES, B, LANE, LINE, CW, RB, SIG_NODE, PRACTICE,
    CR, crProj, crGravel, crLane, crEdge, crPoint, onRoad, inSchool, nodeAt, dot, right,
    mistake: (t, w) => mistake(t, w), msg: (t, s) => msg(t, s), putBack: () => putBack(), reset: () => reset(), act: (a) => act(a), start: () => start(),
    setLook: (d) => setLook(d), startPracticeLot: (m, d) => startPracticeLot(m, d), roadTest: () => roadTest(), isSerious: (t) => isSerious(t), rrTestMode: () => rrTestMode(),
    instructorTip: (t, w) => instructorTip(t, w), beep: (f, t0, d, v, ty) => beep(f, t0, d, v, ty), curLimit: () => curLimit(), buildCar: () => buildCar(),
    set SCENARIO(v) { SCENARIO = v; },
  };
  if (VEH.ready) VEH.ready(VEH.sim);
}
