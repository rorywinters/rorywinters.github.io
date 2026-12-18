// ==========================================================
//  DRONE READY - V1 (build dr-1) - GYM DRONE SIMULATOR
//  Rory (Dec 4 2026): "Make a drone simulator for flying in a gymnasium. So we're going to have bleachers, and we're
//  going to have hoops that the drones fly through, and then there's going to be a first-person setting where you're
//  looking like you're on the drone. And then there's going to be kind of like the RC car where you're away from the
//  drone and you're just kind of watching from another vantage point. And then there's a chaser one where you're
//  following the drone. And then that'll be controlled through your phone controls. And you could also have your
//  typical drone controls where you have two joysticks like you would have with the robot one, or ... Kind of like an
//  Xbox control."
//
//  Files:  world-gym.js   the gym (a LOCATION: an outdoor field can be added later as its own file)
//          lessons-gym.js the lessons for that location (a Canadian drone-rules section can be added later)
//          drone.js       this file: the drone, its physics, the controls, the views, the lesson engine, VOCAB, the UI
//
//  The drone: a small quadcopter (about 30 cm across). ORANGE props + white lights at the FRONT, black props + red
//  lights at the BACK, so students can tell which way it faces. Front = -Z in the model (three.js convention).
//  Flight modes: ALT HOLD (holds its height, throttle = climb / sink), ANGLE (self-levelling: let go of the right stick
//  and it levels out; the default), ACRO (experts: sticks set the spin rate, nothing levels it for you).
//  Throttle: with sticks that spring back (phone slider, Xbox stick, on-screen stick, keys) the MIDDLE = hover.
//  Settings > THROTTLE STICK: REAL makes it like a hobby transmitter (bottom = motors idle, it stays where you leave it).
//  Views (C): FPV (camera on the drone, tilted up), LINE OF SIGHT (the pilot standing in the gym, like the RC car's
//  driver stand), CHASE (following behind).
//  Controls (Mode 2): left stick = throttle (up / down) + yaw (turn); right stick = pitch (forward / back) + roll (sideways).
//    keyboard W/S throttle, A/D yaw, arrow keys pitch / roll, Space = ARM. Phone: tilt + the throttle slider
//    (/assets/phonedrive.js), or on-screen TWO STICKS. Xbox / game controller: auto-detected.
//  Coordinates: metres. x = east, z = south, y = up. yaw 0 = nose north (toward the bleachers).
//  Test hook: window.DR (see the end of this file).
// ==========================================================
import * as THREE from 'three';
import { buildGym } from './world-gym.js?v=8';
import { gymLessons } from './lessons-gym.js?v=8';
import { cityLessons, cityFreeFly } from './lessons-city.js?v=1';   // dr-8: the city

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const DEG = Math.PI / 180, G = 9.81;
const wrapA = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
const QS = new URLSearchParams(location.search);
const BUILD = window.RR_BUILD || 'dr';

// ---------- settings (saved) ----------
const SKEY = 'droneReadySet';
const SET = Object.assign({ sound: 'on', mode: 'practice', fmode: 'angle', speed: 'beginner', uptilt: 15, thrStyle: 'spring', stickMode: 2, pad: 'auto', ctl: 'auto', phoneTurn: 'yaw', screenSticks: 'auto' },
  (() => { try { return JSON.parse(localStorage.getItem(SKEY) || '{}'); } catch (e) { return {}; } })());
function saveSet() { try { localStorage.setItem(SKEY, JSON.stringify(SET)); } catch (e) { } }
const testMode = () => SET.mode === 'test';
const coarse = () => { try { return matchMedia('(pointer: coarse)').matches || QS.get('touch') === '1'; } catch (e) { return false; } };

// ---------- renderer / scene ----------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
$('view').appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, 1, 0.02, 260);   // dr-8: 1300 m out in the city (see cityFrame)
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();
const WORLD = buildGym(THREE, scene);
// dr-8: the city only draws (with a long view and fog) when the drone or the camera is up there; at the school it is hidden
const CITY_FOG = new THREE.Fog(0x9cc8ec, 260, 1150); let inCity = null;
function cityFrame() {
  const on = D.z < -300 || camera.position.z < -300;
  if (on === inCity) return; inCity = on;
  if (WORLD.city) WORLD.city.visible = on; scene.fog = on ? CITY_FOG : null; camera.far = on ? 1300 : 260; camera.updateProjectionMatrix();
}
const B = WORLD.bounds;
// dr-4: the world is bigger than the gym now (hallways, yard, old building), so the chase camera, the LINE OF SIGHT check
// and the VOCAB words use a ray test against the solid boxes instead of the gym's walls.
// Returns how far along a->b (0..1) the first solid box is (1 = nothing in the way).
function rayFrac(ax, ay, az, bx, by, bz, list = WORLD.boxes) {
  const dx = bx - ax, dy = by - ay, dz = bz - az; let best = 1;
  for (const o of list) {
    let t0 = 0, t1 = best, ok = true;
    for (const [a, d, lo, hi] of [[ax, dx, o.x0, o.x1], [ay, dy, o.y0, o.y1], [az, dz, o.z0, o.z1]]) {
      if (Math.abs(d) < 1e-9) { if (a < lo || a > hi) { ok = false; break; } continue; }
      let u = (lo - a) / d, v = (hi - a) / d; if (u > v) { const w = u; u = v; v = w; }
      if (u > t0) t0 = u; if (v < t1) t1 = v; if (t0 > t1) { ok = false; break; }
    }
    if (ok && t0 > 0 && t0 < best) best = t0;
  }
  return best;
}
const matCache = {};
const mat = (c) => matCache[c] || (matCache[c] = new THREE.MeshLambertMaterial({ color: c }));
const bmat = (c) => new THREE.MeshBasicMaterial({ color: c });

// ---------- the drone model ----------
const DRONE = (() => {
  const root = new THREE.Group(); scene.add(root);
  const add = (geo, m, x, y, z, parent = root) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const anchor = (name, x, y, z) => { const a = new THREE.Object3D(); a.position.set(x, y, z); root.add(a); A[name] = a; return a; };
  const A = {};
  add(new THREE.BoxGeometry(0.07, 0.03, 0.13), mat(0x26292e), 0, 0, 0);                     // body / flight controller stack
  add(new THREE.BoxGeometry(0.075, 0.004, 0.14), mat(0x1b5e9e), 0, -0.017, 0);               // carbon-look bottom plate (blue-grey)
  for (const s of [-1, 1]) { const arm = add(new THREE.BoxGeometry(0.30, 0.008, 0.024), mat(0x1c1f24), 0, -0.01, 0); arm.rotation.y = s * Math.PI / 4; }
  const bat = add(new THREE.BoxGeometry(0.045, 0.028, 0.09), mat(0x2a4fb0), 0, 0.03, 0.01);   // battery on top
  add(new THREE.BoxGeometry(0.047, 0.006, 0.012), mat(0xffd84a), 0, 0.045, 0.01);              // battery strap
  const cam = new THREE.Group(); cam.position.set(0, 0.008, -0.075); root.add(cam);           // FPV camera at the front
  add(new THREE.BoxGeometry(0.028, 0.028, 0.022), mat(0x111111), 0, 0, 0, cam);
  const lens = add(new THREE.CylinderGeometry(0.008, 0.008, 0.012, 10), bmat(0x3a6ea5), 0, 0, -0.014, cam); lens.rotation.x = Math.PI / 2;
  add(new THREE.BoxGeometry(0.004, 0.07, 0.004), mat(0x111111), 0, 0.035, 0.07).rotation.x = -0.6;   // antenna at the back
  const props = [], ledF = bmat(0xeafff0), ledR = bmat(0xff2a2a);
  const MP = 0.106;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz], i) => {
    const front = sz < 0;
    add(new THREE.CylinderGeometry(0.016, 0.016, 0.022, 10), mat(0x6b7280), sx * MP, 0.0, sz * MP);   // motor bell
    const p = new THREE.Group(); p.position.set(sx * MP, 0.015, sz * MP); root.add(p);
    const pc = front ? 0xff7a1a : 0x15171a;
    for (const r of [0, Math.PI]) { const b = add(new THREE.BoxGeometry(0.062, 0.003, 0.014), mat(pc), Math.cos(r) * 0.031, 0, Math.sin(r) * 0.031, p); b.rotation.y = r; }
    const disc = add(new THREE.CylinderGeometry(0.065, 0.065, 0.002, 20), new THREE.MeshBasicMaterial({ color: pc, transparent: true, opacity: 0, depthWrite: false }), 0, 0, 0, p);
    props.push({ p, disc, dir: (i === 0 || i === 3) ? 1 : -1 });
    add(new THREE.BoxGeometry(0.014, 0.008, 0.014), front ? ledF : ledR, sx * MP * 0.78, -0.016, sz * MP * 0.78);   // arm lights
  });
  // a soft glow so the drone can be found from across the gym (LINE OF SIGHT)
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const glowF = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xd8ffe0, transparent: true, opacity: 0.55, depthWrite: false })); glowF.position.set(0, -0.016, -0.08); glowF.scale.set(0.09, 0.09, 1); root.add(glowF);
  const glowR = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xff4040, transparent: true, opacity: 0.55, depthWrite: false })); glowR.position.set(0, -0.016, 0.08); glowR.scale.set(0.09, 0.09, 1); root.add(glowR);
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.006, 0.03, 0.10), mat(0x111111), s * 0.03, -0.032, 0);       // landing skids
  anchor('props', -MP, 0.02, -MP); anchor('motors', MP, 0.0, MP); anchor('arms', MP * 0.55, -0.01, -MP * 0.55); anchor('camera', 0, 0.01, -0.085);
  anchor('battery', 0, 0.045, 0.03); anchor('frontLeds', -MP * 0.78, -0.016, -MP * 0.78); anchor('rearLeds', MP * 0.78, -0.016, MP * 0.78); anchor('antenna', 0, 0.07, 0.09);
  // shadow blob on the floor (helps judge height in LINE OF SIGHT)
  const sh = new THREE.Mesh(new THREE.CircleGeometry(0.17, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; scene.add(sh);
  return { root, props, A, cam, bat, sh };
})();
const PARTS = {
  props: ['PROPELLERS (props)', 'spin to push air down'], motors: ['MOTORS', 'one per arm, spin the props'], arms: ['ARMS', 'hold the motors out'],
  camera: ['FPV CAMERA', 'what you see in FPV'], battery: ['BATTERY', 'LiPo pack, strapped on top'], frontLeds: ['FRONT LIGHTS', 'white = the front'],
  rearLeds: ['REAR LIGHTS', 'red = the back'], antenna: ['ANTENNA', 'radio link to the controller'],
};

// ---------- drone state + physics constants ----------
const R = 0.16;                       // collision sphere radius (prop tips)
const SKID = 0.047;                   // body centre height when sitting on the floor
const TMAX = 2 * G;                   // full throttle = 2 g (so the middle of the stick = hover)
const V_FULL = 16.8, V_EMPTY = 13.4;  // a 4-cell LiPo
const D = { x: 0, y: SKID, z: 5, vx: 0, vy: 0, vz: 0, yaw: 0, pitch: 0, roll: 0, q: new THREE.Quaternion(), w: new THREE.Vector3(),
  armed: false, landed: true, flown: false, crashed: false, crashT: 0, thrust: 0, volts: V_FULL, holdY: 1, propA: 0, tilt: 0, airT: 0 };
const EUL = new THREE.Euler(0, 0, 0, 'YXZ');
let now = 0, paused = false;
const I = { thr: 0, yaw: 0, pitch: 0, roll: 0 };     // stick positions -1..1 after smoothing (thr: -1 bottom, 0 middle, +1 top)
let OVR = null;                                      // test hook override
const SPEED = { beginner: { ang: 20, yaw: 90 }, normal: { ang: 30, yaw: 140 }, sport: { ang: 45, yaw: 200 } };

// ---------- lesson objects (hoops, pads, markers ...) ----------
const LG = new THREE.Group(); scene.add(LG);
const DYN = [];      // extra solid boxes for this lesson (hoop stands, pylons)
const RIMS = [];     // hoop rims (torus colliders)
const GATES = [];    // every hoop / marker gate made for this lesson
const PADS = [];
const ZONES = [];
const hoopGeoCache = {};
function hoopMesh(r) {
  const g = new THREE.Group();
  const t = new THREE.Mesh(hoopGeoCache[r] || (hoopGeoCache[r] = new THREE.TorusGeometry(r, 0.035, 8, 40)), new THREE.MeshLambertMaterial({ color: 0x4b5563, emissive: 0x000000 }));
  g.add(t); g.userData.t = t; return g;
}
const CTX = {
  hoop(x, y, z, yaw, r = 0.75, o = {}) {
    // same spot as a hoop already made (figure 8 laps): share its mesh and collider
    const old = GATES.find(g => g.kind === 'hoop' && Math.hypot(g.x - x, g.y - y, g.z - z) < 0.05);
    const gt = { kind: 'hoop', x, y, z, yaw, r, nx: -Math.sin(yaw), nz: -Math.cos(yaw), both: !!o.both, done: false, prevS: null };
    if (old) { gt.mesh = old.mesh; GATES.push(gt); return gt; }
    const m = hoopMesh(r); m.position.set(x, y, z); m.rotation.y = yaw; LG.add(m); gt.mesh = m;
    RIMS.push({ x, y, z, nx: gt.nx, nz: gt.nz, r, tube: 0.035 });
    if (o.float) { }   // dr-8: a sky hoop (city): no stand, it just hangs in the air
    else if (o.hang) { const ct = o.ceil || 7.35; const rope = new THREE.Mesh(new THREE.BoxGeometry(0.01, ct - (y + r), 0.01), mat(0x222222)); rope.position.set(x, (ct + y + r) / 2, z); LG.add(rope); }
    else {  // stand: a pole from the floor to the bottom of the hoop, and a base
      const h = y - r; const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, h, 8), mat(0x9ca3af)); pole.position.set(x, h / 2, z); LG.add(pole);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.28, 0.05, 16), mat(0x374151)); base.position.set(x, 0.025, z); LG.add(base);
      DYN.push({ x0: x - 0.03, y0: 0, z0: z - 0.03, x1: x + 0.03, y1: h, z1: z + 0.03, thing: 'A HOOP STAND' });
    }
    GATES.push(gt); return gt;
  },
  // dr-4 race GATE (MultiGP style): a square opening w x h (1.5 m x 1.5 m = 5 ft x 5 ft) on two legs, its centre at height y.
  // yaw must be a multiple of 90 degrees (the frame bars are boxes). o.stack: a second gate on top (fly the one asked for).
  gate(x, y, z, yaw, o = {}) {
    const w = o.w || 1.5, h = o.h || 1.5, t = 0.06, c = o.col || 0x111827;
    const gt = { kind: 'hoop', sq: true, x, y, z, yaw, r: h / 2, w, h, nx: -Math.sin(yaw), nz: -Math.cos(yaw), both: !!o.both, done: false };
    const old = GATES.find(g => g.sq && Math.hypot(g.x - x, g.y - y, g.z - z) < 0.05);
    if (old) { gt.mesh = old.mesh; GATES.push(gt); return gt; }
    const along = Math.abs(gt.nz) > 0.5;          // the frame runs along x when the drone flies along z
    const g = new THREE.Group(); LG.add(g);
    const fm = new THREE.MeshLambertMaterial({ color: 0x4b5563, emissive: 0x000000 });
    const bar = (cx, cy, cz, sx, sy, sz, m, solidThing) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m); b.position.set(cx, cy, cz); g.add(b);
      if (solidThing) DYN.push({ x0: cx - sx / 2, y0: cy - sy / 2, z0: cz - sz / 2, x1: cx + sx / 2, y1: cy + sy / 2, z1: cz + sz / 2, thing: solidThing });
      return b;
    };
    const X = (u) => along ? [x + u, z] : [x, z + u];
    const W2 = w / 2 + t / 2, top = y + h / 2 + t / 2, bot = y - h / 2 - t / 2;
    const lr = (u, cy, sy, m, th) => { const [px, pz] = X(u); return bar(px, cy, pz, along ? t : 0.1, sy, along ? 0.1 : t, m, th); };
    const tb = (cy, m, th) => { const [px, pz] = X(0); return bar(px, cy, pz, along ? w + 2 * t : 0.1, t, along ? 0.1 : w + 2 * t, m, th); };
    const first = tb(top, fm, 'A RACE GATE'); tb(bot, fm, 'A RACE GATE'); lr(-W2, y, h + 2 * t, fm, 'A RACE GATE'); lr(W2, y, h + 2 * t, fm, 'A RACE GATE');
    // padded legs down to the ground, in the gate's own colour (like the foam pool-noodle gates)
    const lm = mat(c);
    if (bot > 0.01) { lr(-W2, bot / 2, bot, lm, 'A GATE LEG'); lr(W2, bot / 2, bot, lm, 'A GATE LEG'); }
    // a little number flag on the top bar
    if (o.num) { const cv = document.createElement('canvas'); cv.width = 128; cv.height = 64; const x2 = cv.getContext('2d'); x2.fillStyle = '#' + (o.col || 0x111827).toString(16).padStart(6, '0'); x2.fillRect(0, 0, 128, 64); x2.fillStyle = '#fff'; x2.font = '900 48px system-ui'; x2.textAlign = 'center'; x2.textBaseline = 'middle'; x2.fillText(o.num, 64, 34);
      const pm = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), side: THREE.DoubleSide })); const [px, pz] = X(0); pm.position.set(px, top + 0.2, pz); pm.rotation.y = along ? 0 : Math.PI / 2; g.add(pm); }
    g.userData.t = first; first.material = fm;   // every bar shares fm, so colouring "t" colours the whole frame
    gt.mesh = g; GATES.push(gt); return gt;
  },
  // dr-4 race FLAG: a tall feather flag you fly AROUND. Returns the marker gate on the far side of the flag.
  flag(x, z, side, col = 0xd62828) {
    const fx = x, fz = z, h = 3.4;
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, h, 8), mat(0xd1d5db)); p.position.set(fx, h / 2, fz); LG.add(p);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 2.2), new THREE.MeshLambertMaterial({ color: col, side: THREE.DoubleSide })); f.position.set(fx + 0.29, h - 1.2, fz); LG.add(f);
    DYN.push({ x0: fx - 0.06, y0: 0, z0: fz - 0.06, x1: fx + 0.06, y1: h, z1: fz + 0.06, thing: 'A RACE FLAG' });
    DYN.push({ x0: fx, y0: h - 2.3, z0: fz - 0.03, x1: fx + 0.58, y1: h - 0.1, z1: fz + 0.03, thing: 'A RACE FLAG' });
    const d = 2.6, [sx, sz] = side === 'N' ? [0, -d] : side === 'S' ? [0, d] : side === 'E' ? [d, 0] : [-d, 0];
    return this.wp(fx + sx, 1.6, fz + sz, 1.3);
  },
  wp(x, y, z, r = 0.8) {
    const old = GATES.find(g => g.kind === 'wp' && Math.hypot(g.x - x, g.y - y, g.z - z) < 0.05);
    const gt = { kind: 'wp', x, y, z, r, done: false };
    if (old) { gt.mesh = old.mesh; GATES.push(gt); return gt; }
    const g = new THREE.Group(); g.position.set(x, 0, z); LG.add(g);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(r, 28), new THREE.MeshBasicMaterial({ color: 0x3df0ff, transparent: true, opacity: 0.45, depthWrite: false })); disc.rotation.x = -Math.PI / 2; disc.position.y = 0.006; g.add(disc);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 3.2, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0x3df0ff, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide })); col.position.y = 1.6; g.add(col);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.02, 6, 24), new THREE.MeshBasicMaterial({ color: 0x3df0ff })); ring.rotation.x = Math.PI / 2; ring.position.y = y; g.add(ring);
    g.userData.t = ring; g.userData.disc = disc; g.userData.col = col; gt.mesh = g;
    GATES.push(gt); return gt;
  },
  pad(x, z, r, c) {
    const g = new THREE.Group(); g.position.set(x, 0.004, z); LG.add(g);
    const d = new THREE.Mesh(new THREE.CircleGeometry(r, 32), bmat(c)); d.rotation.x = -Math.PI / 2; g.add(d);
    const tex = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x2 = cv.getContext('2d'); x2.fillStyle = '#fff'; x2.font = '900 90px system-ui'; x2.textAlign = 'center'; x2.textBaseline = 'middle'; x2.fillText('H', 64, 70); return new THREE.CanvasTexture(cv); })();
    const h = new THREE.Mesh(new THREE.PlaneGeometry(r * 1.2, r * 1.2), new THREE.MeshBasicMaterial({ map: tex, transparent: true })); h.rotation.x = -Math.PI / 2; h.position.y = 0.002; g.add(h);
    const p = { x, z, r, mesh: g }; PADS.push(p); return p;
  },
  zone(x0, y0, z0, x1, y1, z1) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), new THREE.MeshBasicMaterial({ color: 0x3dff5a, transparent: true, opacity: 0.16, depthWrite: false }));
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); LG.add(m);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({ color: 0xffffff })); m.add(e);
    const zn = { x0, y0, z0, x1, y1, z1, mesh: m }; ZONES.push(zn); return zn;
  },
  pole(x, z, h, c, thing) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, h, 10), mat(c)); m.position.set(x, h / 2, z); LG.add(m);
    for (let k = 1; k < 4; k++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.12, 10), bmat(0xffffff)); s.position.set(x, h * k / 4, z); LG.add(s); }
    DYN.push({ x0: x - 0.09, y0: 0, z0: z - 0.09, x1: x + 0.09, y1: h, z1: z + 0.09, thing: thing || 'A POLE' });
  },
  arrowSign(x, y, z, yaw, text, c) {
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const g = cv.getContext('2d');
    g.fillStyle = '#' + c.toString(16).padStart(6, '0'); g.fillRect(0, 0, 256, 128); g.fillStyle = '#fff'; g.font = '900 64px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 128, 68);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.8), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv) })); m.position.set(x, y, z); m.rotation.y = yaw; LG.add(m);   // faces back toward the middle of the gym
  },
  D, flags: {},
  near: (p, r) => Math.hypot(D.x - p.x, D.z - p.z) < r,
  onPad: (p) => Math.hypot(D.x - p.x, D.z - p.z) < p.r + 0.05,
  inZone: (zn) => D.x > zn.x0 && D.x < zn.x1 && D.y > zn.y0 && D.y < zn.y1 && D.z > zn.z0 && D.z < zn.z1,
  facing: (yaw, deg) => Math.abs(wrapA(D.yaw - yaw)) < deg * DEG,
  mistake: (t, w) => mistake(t, w), msg: (t, s) => msg(t, s),
  // dr-8 (city): things the city lessons need
  THREE, add: (obj) => LG.add(obj), crash: (what, why) => crash(what, why), gi: () => L.gi, step: () => L.step,
  setStart: (x, z, yaw) => { L.start = [x, z, yaw]; },
  words: () => words(),
};
// the 3D "next" arrow over the target gate
// Rory (Dec 18, 2026): "the pointer triangle should be more of an arrow": a wide head plus a shaft, pointing down at the gate.
const NEXT = (() => {
  const g = new THREE.Group(), m = bmat(0xffd84a);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.3, 16), m); head.rotation.x = Math.PI; head.position.y = -0.025; g.add(head);   // tip stays where the old cone's tip was
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.45, 12), m); shaft.position.y = 0.35; g.add(shaft);
  scene.add(g); g.visible = false; return g;
})();

// ---------- control words (the goal box speaks the student's controls) ----------
function scheme() { if (PAD.active) return 'pad'; if (coarse()) return ctlMode() === 'sticks' ? 'sticks' : 'phone'; return 'keys'; }
function words() {
  const s = scheme(), real = SET.thrStyle === 'real' && s !== 'phone';
  const ah = altHold();
  if (s === 'phone') return { arm: 'tap ARM', up: 'slide the throttle UP', down: ah ? 'slide the throttle DOWN' : 'slide the throttle down a little', fwd: 'tilt the phone forward', back: 'tilt the phone back',
    right: SET.phoneTurn === 'roll' ? 'turn the phone right' : 'use STICKS for sideways (Settings)', left: SET.phoneTurn === 'roll' ? 'turn the phone left' : 'use STICKS for sideways (Settings)',
    yawR: SET.phoneTurn === 'yaw' ? 'turn the phone right like a wheel' : 'use STICKS to yaw', yawL: SET.phoneTurn === 'yaw' ? 'turn the phone left like a wheel' : 'use STICKS to yaw' };
  const L = s === 'pad' ? 'LEFT STICK' : 'left stick', Rt = s === 'pad' ? 'RIGHT STICK' : 'right stick';
  const k = s === 'keys';
  return { arm: k ? 'press ARM or Space' : s === 'pad' ? 'press A' : 'tap ARM', up: k ? 'hold W' : 'push the ' + L + ' UP', down: k ? 'hold S' : (real ? 'lower the ' + L + ' slowly' : 'push the ' + L + ' DOWN'),
    fwd: k ? '↑ arrow' : 'push the ' + Rt + ' UP', back: k ? '↓ arrow' : 'pull the ' + Rt + ' DOWN', right: k ? '→ arrow' : 'push the ' + Rt + ' RIGHT', left: k ? '← arrow' : 'push the ' + Rt + ' LEFT',
    yawR: k ? 'D' : L + ' RIGHT', yawL: k ? 'A' : L + ' LEFT' };
}

// ---------- mistakes / score (same style as the other simulators) ----------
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
const mmssd = (t) => Math.floor(t / 60) + ':' + (t % 60).toFixed(1).padStart(4, '0');
function fillList(el) {
  el.innerHTML = '';
  if (!MISTAKES.length) { const li = document.createElement('li'); li.className = 'none'; li.textContent = 'No mistakes. Well done!'; el.appendChild(li); return; }
  MISTAKES.forEach((m, k) => { const li = document.createElement('li'); const a = document.createElement('span'); a.className = 'mt'; a.textContent = (k + 1) + '. ' + mmss(m.t); const b = document.createElement('b'); b.textContent = m.title; const w = document.createElement('span'); w.className = 'mw'; w.textContent = m.why; li.append(a, b, w); el.appendChild(li); });
}

// ---------- lessons ----------
const LESSONS = (() => {   // dr-8: the city lessons go after the gym and school lessons, before the free flys; free fly in the city goes last
  const g = gymLessons(), f = g.findIndex(l => l.free);
  return [...g.slice(0, f), ...cityLessons(), ...g.slice(f), cityFreeFly()];
})();
const L = { n: 0, on: false, done: false, step: 0, t0: 0, steps: [], def: null, timer: 0, gi: 0, hold: 0, o: null, pilot: WORLD.pilot, start: null };
const altHold = () => SET.fmode === 'althold' || (L.on && L.def && L.def.altHold && L.altHoldOn);
function clearLesson() {
  while (LG.children.length) LG.remove(LG.children[0]);
  DYN.length = 0; RIMS.length = 0; GATES.length = 0; PADS.length = 0; ZONES.length = 0;
}
function resetDrone(x, z, yaw) {
  Object.assign(D, { x, y: SKID, z, vx: 0, vy: 0, vz: 0, yaw, pitch: 0, roll: 0, armed: false, landed: true, flown: false, crashed: false, crashT: 0, thrust: 0, airT: 0 });
  D.w.set(0, 0, 0); EUL.set(0, yaw, 0, 'YXZ'); D.q.setFromEuler(EUL); I.thr = SET.thrStyle === 'real' ? -1 : 0; camSnap = true;
  paintArm();   // dr-2 fix: reset switches the motors off, so the button must say ARM again
  if (window.StartSteps) window.StartSteps.rearm();
}
function startLesson(n) {
  const d = LESSONS[n]; if (!d) return;
  clearLesson();
  Object.assign(L, { n, def: d, on: true, done: false, step: 0, t0: now, gi: 0, hold: 0, timer: d.timer || 0, pilot: d.pilot || WORLD.pilot, start: d.start.slice(), altHoldOn: !!d.altHold });
  CTX.flags = {};
  MISTAKES.length = 0; for (const k in lastM) delete lastM[k]; showScore();
  $('tipBox').hidden = true; $('minus').hidden = true; $('msg').hidden = true; tipT = minusT = msgT = 0;
  D.volts = V_FULL;
  resetDrone(...d.start);
  L.o = d.setup ? d.setup(CTX) : {};
  L.steps = d.steps(CTX, L.o);
  $('timer').hidden = !d.timer;
  ['menu', 'start', 'done', 'mlist'].forEach(id => $(id).hidden = true);
  if (VOC.on) setVocab(false);
  if (d.fpvOnly) setView('fpv'); else if (d.view) setView(d.view); else if (viewMode === 'fpv' && n <= 4) setView('los');
  $('viewBtn').disabled = !!d.fpvOnly;
  paintFlightBtn();
  enterStep();
  try { history.replaceState(null, '', location.pathname + '?lesson=' + (n + 1) + (QS.get('touch') ? '&touch=1' : '') + (QS.get('pd') ? '&pd=1' : '')); } catch (e) { }
}
const txt = (v) => typeof v === 'function' ? v() : (v || '');
function enterStep() { const s = L.steps[L.step]; L.gi = 0; L.hold = 0; if (s && s.onEnter) s.onEnter(); updGoal(); }
function updGoal() {
  const s = L.steps[L.step]; if (!s) return;
  $('goalStep').textContent = L.def.free ? 'FREE FLY' : 'LESSON ' + (L.n + 1) + ' · STEP ' + (L.step + 1) + ' OF ' + L.steps.length;
  let extra = '';
  if (s.gates && s.gates.length > 1) extra = '  (' + L.gi + ' of ' + s.gates.length + ')';
  if (s.hold) extra = '  (' + Math.min(L.hold, s.hold.sec).toFixed(1) + ' of ' + s.hold.sec + ' s)';
  $('goalText').textContent = txt(s.t) + extra;
  $('goalHint').textContent = txt(s.hint);
}
function curGate() { const s = L.steps[L.step]; return s && s.gates ? s.gates[L.gi] || null : null; }
let goalT = 0;
function gatePassed(g, px, py, pz) {
  if (g.kind === 'wp') return Math.hypot(D.x - g.x, D.z - g.z) < g.r && Math.abs(D.y - g.y) < 1.0;
  // hoop: crossing its plane (front to back) through the inside of the ring
  const s = (D.x - g.x) * g.nx + (D.z - g.z) * g.nz, s0 = (px - g.x) * g.nx + (pz - g.z) * g.nz;
  if (!(s0 < 0 && s >= 0) && !(g.both && s0 > 0 && s <= 0)) return false;
  const f = s0 / (s0 - s), cx = px + (D.x - px) * f, cy = py + (D.y - py) * f, cz = pz + (D.z - pz) * f;
  if (g.sq) return Math.hypot(cx - g.x, cz - g.z) < g.w / 2 - 0.05 && Math.abs(cy - g.y) < g.h / 2 - 0.05;
  return Math.hypot(cx - g.x, cy - g.y, cz - g.z) < g.r - 0.05;
}
function lessonTick(dt, px, py, pz) {
  // free-fly hoops light up when you fly through them
  for (const g of GATES) if (g.free && gatePassed(g, px, py, pz)) { g.flash = 1.2; tickSound(); }
  if (!L.on || L.done) return;
  const s = L.steps[L.step]; if (!s) return;
  if (L.timer && s.count) { L.timer -= dt; $('timer').textContent = mmss(Math.max(0, L.timer)); if (L.timer <= 0) { finish(true); return; } }
  if (L.def.tick && !D.crashed) L.def.tick(CTX, L.o, dt);
  if (L.def.anim) L.def.anim(CTX, L.o, dt);   // dr-8: things that keep moving even after a crash (flying cars)
  let done = false;
  if (s.gates) {
    const g = s.gates[L.gi];
    if (g && gatePassed(g, px, py, pz)) { g.done = true; L.gi++; tickSound(); hap('tap'); updGoal(); if (L.gi < s.gates.length) msg((L.gi) + ' of ' + s.gates.length, 0.8); }
    done = L.gi >= s.gates.length;
  } else if (s.hold) {
    if (!D.crashed && s.hold.cond()) L.hold += dt;
    if ((goalT -= dt) < 0) { goalT = 0.2; updGoal(); }
    done = L.hold >= s.hold.sec;
  } else done = !!s.check();
  if (done) {
    L.step++; tickSound();
    if (L.step >= L.steps.length) { finish(false); return; }
    enterStep();
  }
}
function bestTimes() { try { return JSON.parse(localStorage.getItem('droneReadyBest') || '{}'); } catch (e) { return {}; } }
function finish(timeUp) {
  L.done = true; NEXT.visible = false;
  const n = MISTAKES.length, t = now - L.t0;
  $('doneTitle').textContent = timeUp ? 'Time is up!' : 'Lesson ' + (L.n + 1) + ' complete!';
  const v = $('doneVerdict');
  if (testMode()) { const pass = !timeUp && n <= 3; v.hidden = false; v.className = pass ? 'pass' : 'fail'; v.textContent = pass ? 'PASS' : 'NOT YET'; } else v.hidden = true;
  let s = 'Time ' + mmssd(t) + ' · Points: ' + (n ? '−' + n : '0') + '.';
  if (!n) s += ' A clean flight: no mistakes!';
  if (!timeUp) {
    const b = bestTimes(), old = b[L.n];
    if (!old || t < old) { b[L.n] = t; try { localStorage.setItem('droneReadyBest', JSON.stringify(b)); } catch (e) { } s += old ? ' NEW BEST TIME! (old best ' + mmssd(old) + ')' : ' Your first best time.'; }
    else s += ' Best time: ' + mmssd(old) + '.';
    try { const d = JSON.parse(localStorage.getItem('droneReadyDone') || '{}'); d[L.n] = 1; localStorage.setItem('droneReadyDone', JSON.stringify(d)); } catch (e) { }
  }
  if (testMode()) s += ' PASS = 3 mistakes or fewer.';
  $('doneText').textContent = s; fillList($('doneList'));
  $('doneNext').hidden = L.n >= LESSONS.length - 1;
  $('done').hidden = false;
}

// ---------- cards ----------
function openMenu() {
  const box = $('menuList'); box.innerHTML = '';
  let done = {}; try { done = JSON.parse(localStorage.getItem('droneReadyDone') || '{}'); } catch (e) { }
  const best = bestTimes();
  LESSONS.forEach((d, i) => {
    const b = document.createElement('button'); b.className = 'item' + (done[i] ? ' done' : ''); b.innerHTML = '<b></b><em></em><span></span>';
    b.firstChild.textContent = (d.free ? '' : (i + 1) + ' · ') + d.title; b.children[1].textContent = best[i] ? 'Best ' + mmssd(best[i]) : ''; b.lastChild.textContent = d.blurb;
    b.onclick = () => openStart(i); box.appendChild(b);
  });
  $('menu').hidden = false;
}
let pendingLesson = 0;
function openStart(n) {
  pendingLesson = n; const d = LESSONS[n];
  $('menu').hidden = true; $('done').hidden = true; $('startTitle').textContent = (d.free ? '' : 'Lesson ' + (n + 1) + ': ') + d.title; $('startText').textContent = d.blurb;
  const b = bestTimes()[n];
  $('startGoals').textContent = d.free ? 'No points in free fly.' : (testMode() ? 'TEST mode: mistakes show on the finish card. PASS = 3 mistakes or fewer. ' : 'PRACTICE mode: each mistake shows a −1 and a tip. ') + 'Each mistake costs 1 point and you keep going.' + (d.timer ? ' You have ' + mmss(d.timer) + '.' : '') + (b ? ' Your best time: ' + mmssd(b) + '.' : '');
  $('start').hidden = false;
}
let firstGo = true;
$('goBtn').onclick = () => {
  startAudio();
  // Rory (Dec 4 2026): only the first lesson asks for 0 again; later lessons keep the phone's zero and the settings
  if (firstGo && PD && PD.resetZero) { try { PD.resetZero(); } catch (e) { } } firstGo = false;
  startLesson(pendingLesson);
};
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
$('resetBtn').onclick = () => droneReset();
function droneReset() { if (!L.on) return; const r = L.start; resetDrone(r[0], r[1], r[2]); msg('Drone back on the start pad. ARM to fly again.', 1.8); }
const anyCard = () => ['menu', 'start', 'done', 'mlist', 'pauseCard'].some(id => !$(id).hidden) || !$('setPanel').hidden;

// ---------- ARM / DISARM ----------
function armToggle(force) {
  const want = force === undefined ? !D.armed : !!force;
  if (want === D.armed) return;
  if (want) {
    if (D.crashed) { msg('Crashed: press RESET (R) first.', 1.6); return; }
    if (!D.landed) return;
    const lowEnough = SET.thrStyle === 'real' && scheme() !== 'phone' ? I.thr < -0.85 : I.thr < 0.2;
    if (!lowEnough) { msg('Throttle DOWN first, then ARM (safety rule: props must not jump to full power).', 2.6); return; }
    D.armed = true; D.flown = false; msg('ARMED: the props are spinning. Stay clear!', 1.6); hap('tap'); beep(660, 0, 0.08, 0.05); beep(990, 0.1, 0.1, 0.05);
  } else {
    if (!D.landed && !D.crashed) mistake('DISARMED IN THE AIR', 'Disarming stops the motors: the drone falls. Land first, then disarm.');
    D.armed = false; D.flown = false; msg('DISARMED: motors off.', 1.2); hap('tap'); beep(990, 0, 0.08, 0.05); beep(660, 0.1, 0.1, 0.05);
  }
  paintArm();
}
// dr-2 (Rory, Dec 4 2026): the button showed DISARM while the motors were off (after a reset / new lesson), and pressing it armed them.
// Now the button always matches the motors, every frame, and says what it will do plus what the motors are doing now.
let armPainted = null;
function paintArm() {
  const on = !!D.armed; if (armPainted === on) return; armPainted = on;
  const b = $('armBtn'); b.innerHTML = on ? 'DISARM<small>motors ON</small>' : 'ARM<small>motors off</small>';
  b.title = on ? 'Motors are ON. Press to switch them OFF (land first). (Space)' : 'Motors are OFF. Press to switch them ON. (Space)';
  b.classList.toggle('armed', on); document.body.classList.toggle('drArmed', on);
}
$('armBtn').addEventListener('click', (e) => { e.preventDefault(); startAudio(); armToggle(); $('armBtn').blur(); });

// ---------- views ----------
const VIEWS = ['fpv', 'los', 'chase'], VNAME = { fpv: 'FPV', los: 'LINE OF SIGHT', chase: 'CHASE' };
let viewMode = QS.get('view') && VIEWS.includes(QS.get('view')) ? QS.get('view') : 'los', camSnap = true;
function setView(v) { if (L.on && L.def && L.def.fpvOnly && v !== 'fpv') { msg('This lesson is FPV only.', 1.4); v = 'fpv'; } viewMode = v; camSnap = true; document.body.classList.toggle('fpvView', v === 'fpv'); $('viewBtn').innerHTML = 'VIEW: ' + VNAME[v] + '<kbd>C</kbd>'; }
// dr3 (Rory, Dec 7 2026: "can we have a zoom in on the drone, or make the drone bigger?"). ZOOM button (Z), mouse wheel or
// Ctrl + / Ctrl −: 1x to 4x in LINE OF SIGHT (narrows the view, like binoculars) and CHASE (camera moves in closer). FPV is not zoomed.
const ZSTEPS = [1, 1.5, 2, 3, 4];
let ZOOM = clamp(+SET.zoom || 1, 1, 4);
function setZoom(z, say = true) {
  ZOOM = clamp(z, 1, 4); SET.zoom = ZOOM; saveSet(); camSnap = true;
  const b = $('zoomBtn'); if (b) b.innerHTML = 'ZOOM: ' + (+ZOOM.toFixed(1)) + 'x<kbd>Z</kbd>';
  if (say) msg(viewMode === 'fpv' ? 'Zoom works in LINE OF SIGHT and CHASE views (press C).' : 'Zoom ' + (+ZOOM.toFixed(1)) + 'x', 1.2);
}
function cycleZoom() { const i = ZSTEPS.findIndex(s => s > ZOOM + 0.01); setZoom(i < 0 ? 1 : ZSTEPS[i]); }
$('zoomBtn').onclick = () => cycleZoom();
$('view').addEventListener('wheel', (e) => { e.preventDefault(); setZoom(ZOOM * (e.deltaY < 0 ? 1.15 : 1 / 1.15)); }, { passive: false });
addEventListener('keydown', (e) => {
  if (!(e.ctrlKey || e.metaKey)) return;
  if (e.code === 'Equal' || e.code === 'NumpadAdd') { e.preventDefault(); setZoom(ZOOM * 1.25); }
  else if (e.code === 'Minus' || e.code === 'NumpadSubtract') { e.preventDefault(); setZoom(ZOOM / 1.25); }
  else if (e.code === 'Digit0' || e.code === 'Numpad0') { e.preventDefault(); setZoom(1); }
}, true);
function cycleView() { setView(VIEWS[(VIEWS.indexOf(viewMode) + 1) % 3]); msg(viewMode === 'fpv' ? 'FPV: you see what the drone\'s camera sees (like goggles).' : viewMode === 'los' ? 'LINE OF SIGHT: you stand in the gym and watch it. When it flies toward you, left and right are swapped!' : 'CHASE: the camera follows behind the drone.', 2.6); }
$('viewBtn').onclick = () => cycleView();
const camT = new THREE.Vector3(), camL = new THREE.Vector3(), tmpV = new THREE.Vector3(), tmpQ = new THREE.Quaternion();
const upTiltQ = new THREE.Quaternion();
let losT = 0, losBlocked = false, _losChip = null;
function losChip() {
  if (_losChip) return _losChip;
  const e = document.createElement('div'); e.id = 'losChip'; e.hidden = true;
  e.style.cssText = 'position:fixed;left:50%;top:32vh;transform:translateX(-50%);z-index:30;background:rgba(185,28,28,.92);color:#fff;font:800 14px system-ui,sans-serif;padding:8px 14px;border-radius:10px;cursor:pointer;text-align:center;max-width:92vw';
  e.innerHTML = 'YOU CAN\'T SEE THE DRONE from where you stand<br><span style="font-weight:600">Real pilots must always keep it in sight. Press C (or tap here) for CHASE or FPV.</span>';
  e.onclick = () => cycleView(); document.body.appendChild(e); return (_losChip = e);
}
function cameraFrame(dt) {
  const p = tmpV.set(D.x, D.y, D.z);
  if (viewMode !== 'los' && _losChip) _losChip.hidden = true;
  if (viewMode === 'fpv') {
    upTiltQ.setFromAxisAngle(new THREE.Vector3(1, 0, 0), SET.uptilt * DEG);
    camera.position.set(0, 0.012, -0.09).applyQuaternion(D.q).add(p);
    camera.quaternion.copy(D.q).multiply(upTiltQ);
    if (camera.fov !== 100) { camera.fov = 100; camera.updateProjectionMatrix(); }
    camSnap = false; return;
  }
  if (viewMode === 'los') {
    const pl = L.pilot;
    camera.position.set(pl[0], pl[1], pl[2]);
    if (camSnap) camL.copy(p); else camL.lerp(p, 1 - Math.exp(-10 * dt));
    camera.up.set(0, 1, 0); camera.lookAt(camL);
    // dr-4: in the hallways or inside the old building you can't SEE the drone any more. Real pilots must keep it in sight.
    if ((losT -= dt) < 0) { losT = 0.25; losBlocked = rayFrac(pl[0], pl[1], pl[2], D.x, D.y, D.z) < 0.985; }
    losChip().hidden = !losBlocked || anyCard();
    const dist = camera.position.distanceTo(p), fov = clamp(62 - (dist - 6) * 1.4, 34, 62) / ZOOM;   // a little zoom when it's far, like your eyes focusing
    if (Math.abs(camera.fov - fov) > 0.3) { camera.fov += (fov - camera.fov) * Math.min(1, 3 * dt); camera.updateProjectionMatrix(); }
    camSnap = false; return;
  }
  // chase: behind and a bit above, following the yaw (not the tilt)
  const back = (VOC.on ? 0.9 : 2.0) / ZOOM, up = (VOC.on ? 0.35 : 0.75) / ZOOM;
  camT.set(D.x + Math.sin(D.yaw) * back, D.y + up, D.z + Math.cos(D.yaw) * back);
  { // dr-4: pull the camera in front of any wall, ceiling or door frame between it and the drone
    const f = rayFrac(D.x, D.y, D.z, camT.x, camT.y, camT.z), len = Math.hypot(camT.x - D.x, camT.y - D.y, camT.z - D.z) || 1;
    if (f < 1) { const k = Math.max(0.05, f - 0.18 / len); camT.set(D.x + (camT.x - D.x) * k, D.y + (camT.y - D.y) * k, D.z + (camT.z - D.z) * k); }
    camT.y = Math.max(camT.y, 0.12); }
  if (camSnap) camera.position.copy(camT); else camera.position.lerp(camT, 1 - Math.exp(-5 * dt));
  camL.set(D.x - Math.sin(D.yaw) * 1.2, D.y, D.z - Math.cos(D.yaw) * 1.2);
  camera.up.set(0, 1, 0); camera.lookAt(camL);
  if (camera.fov !== 72) { camera.fov = 72; camera.updateProjectionMatrix(); }
  camSnap = false;
}

// ---------- inputs: keyboard ----------
const keys = new Set();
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
  if (paused || anyCard()) return;
  if (c === 'Space' || c === 'KeyE') armToggle();
  else if (c === 'KeyC' || c === 'KeyV') cycleView();
  else if (c === 'KeyZ') cycleZoom();
  else if (c === 'KeyG' || c === 'KeyB') setVocab(!VOC.on);
  else if (c === 'KeyF') cycleFlight();
  else if (c === 'KeyH') setStickView(!SET.showSticks);
  else if (c === 'KeyR') droneReset();
}
function togglePause(v) { paused = v === undefined ? !paused : v; $('pauseCard').hidden = !paused; $('pauseBtn').classList.toggle('on', paused); if (paused) audioQuiet(); }

// ---------- inputs: on-screen TWO STICKS (Mode 2, like Mini Sumo's) ----------
const TOUCH = { l: null, r: null };      // {x, y} -1..1 while a finger is on the stick
const SPR = [];
function stickPad(el, side) {
  const sp = { id: null, release() { if (sp.id === null) return; sp.id = null; const keepY = side === 'l' && SET.thrStyle === 'real' && TOUCH.l ? TOUCH.l.y : null; TOUCH[side] = keepY === null ? null : { x: 0, y: keepY, held: false }; } };
  SPR.push(sp);
  const at = (e) => { const r = el.getBoundingClientRect(); return { x: clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2 - 22), -1, 1), y: clamp(((r.top + r.height / 2) - e.clientY) / (r.height / 2 - 22), -1, 1), held: true }; };
  el.addEventListener('pointerdown', (e) => { e.preventDefault(); startAudio(); try { el.setPointerCapture(e.pointerId); } catch (er) { } sp.id = e.pointerId; TOUCH[side] = at(e); });
  addEventListener('pointermove', (e) => { if (e.pointerId === sp.id) TOUCH[side] = at(e); });
  const up = (e) => { if (e.pointerId === sp.id) sp.release(); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
}
stickPad($('stL'), 'l'); stickPad($('stR'), 'r');
addEventListener('touchend', (e) => { if (!e.touches.length) SPR.forEach(sp => sp.release()); });
addEventListener('blur', () => SPR.forEach(sp => sp.release()));
document.addEventListener('visibilitychange', () => { if (document.hidden) SPR.forEach(sp => sp.release()); });
// which controls the phone uses: PHONE (tilt + throttle slider) or STICKS (two on-screen sticks)
function ctlMode() { return SET.ctl === 'sticks' ? 'sticks' : SET.ctl === 'phone' ? 'phone' : 'phone'; }
function screenSticksOn() { return coarse() ? ctlMode() === 'sticks' : SET.screenSticks === 'on'; }
function paintCtl() {
  const sticks = screenSticksOn();
  document.body.classList.toggle('sticksOn', sticks);
  document.body.classList.toggle('phoneCtl', coarse() && !sticks);
  document.body.classList.toggle('touch', coarse());
  $('ctlBtn').innerHTML = coarse() ? 'CTRL: ' + (sticks ? 'STICKS' : 'PHONE') : 'SCREEN STICKS: ' + (sticks ? 'ON' : 'OFF');
  document.querySelectorAll('[data-ctl]').forEach(b => b.classList.toggle('on', b.dataset.ctl === (sticks ? 'sticks' : 'phone')));
  $('ctlBtn2').textContent = $('ctlBtn').textContent;
}
function toggleCtl() {
  if (coarse()) SET.ctl = ctlMode() === 'sticks' ? 'phone' : 'sticks'; else SET.screenSticks = SET.screenSticks === 'on' ? 'off' : 'on';
  saveSet(); paintCtl(); updGoal();
  msg(screenSticksOn() ? 'TWO STICKS: left = throttle + yaw, right = pitch + roll (Mode 2).' : 'PHONE: tilt forward / back to fly forward / back, turn the phone to ' + (SET.phoneTurn === 'yaw' ? 'yaw (turn)' : 'roll (slide sideways)') + ', the slider = up / down.', 3);
}
$('ctlBtn').onclick = toggleCtl; $('ctlBtn2').onclick = toggleCtl;
document.querySelectorAll('[data-ctl]').forEach(b => b.onclick = () => { if (coarse()) SET.ctl = b.dataset.ctl; else SET.screenSticks = b.dataset.ctl === 'sticks' ? 'on' : 'off'; saveSet(); paintCtl(); updGoal(); });

// ---------- inputs: phone (shared /assets/phonedrive.js + /assets/tilt.js) ----------
// Rory (Dec 4 2026): "that'll be controlled through your phone controls". Same as every Driving vehicle: the throttle
// slider (middle = hover, up = climb, down = sink, it springs back), TURN TO STEER and the 0 (zero) button.
const PD = window.PhoneDrive || null;
if (PD) { PD.init({ mode: 'twoway', fwdLabel: '▲ UP', revLabel: 'DOWN ▼', knob: ['UP', 'DOWN', 'HOVER'] }); PD.buildSettings($('pdBox')); }
// Rory's rule (Dec 4 2026): once phone control is on and zeroed, controls that aren't needed stay hidden (even when
// disarmed). TURN TO STEER and 0 hide after the first 0; changing lessons keeps the zero. Settings has ZERO PHONE AGAIN.
const PHZ = { zeroed: false };
document.addEventListener('click', (e) => { if (e.target && e.target.id === 'pdZero') { PHZ.zeroed = true; paintZeroed(); } }, true);
try { if (window.Tilt) { window.Tilt.on('enabled', () => { PHZ.zeroed = false; paintZeroed(); }); window.Tilt.on('disabled', () => { PHZ.zeroed = false; paintZeroed(); }); } } catch (e) { }
// phonedrive V9+ keeps the zero itself (body class pdZeroed); this fallback is only for an older phonedrive.js
const PD_V9 = !!(PD && PD.resetZero);
function paintZeroed() { if (!PD_V9) document.body.classList.toggle('drZeroed', PHZ.zeroed && !!(PD && PD.turnOn())); }
$('zeroAgain').onclick = () => { if (PD && PD.turnOn()) { PD.zero(); PHZ.zeroed = true; msg('Phone zeroed: the way you hold it now = level.', 2); } else msg('Turn on TURN TO STEER first (the button on the left of the screen).', 2.5); paintZeroed(); };
function readPhone() {
  const out = { thr: null, yaw: null, pitch: null, roll: null };
  if (!PD || !coarse() || screenSticksOn()) return out;
  const t = PD.throttle(); if (t.held) out.thr = t.v;
  const st = PD.steer(); if (st !== null) { if (SET.phoneTurn === 'roll') out.roll = st; else out.yaw = st; }
  try { const r = window.Tilt && window.Tilt.read(); if (r && r.on) out.pitch = clamp(r.fwd * 1.3, -1, 1); } catch (e) { }
  return out;
}

// ---------- inputs: game controller (Xbox / PlayStation / most others, auto-detected) ----------
const HAP = window.Haptics || null;
function hap(n) { try { if (HAP && HAP.enabled()) HAP.play(n); } catch (e) { } }
const PAD = { on: false, prev: [], active: false, lx: 0, ly: 0, rx: 0, ry: 0, id: '' };
const DZ = (v, z = 0.08) => Math.abs(v) < z ? 0 : (v - Math.sign(v) * z) / (1 - z);
function padName(id) { return /xbox|xinput/i.test(id) ? 'Xbox controller' : /054c|dualshock|dualsense|playstation|wireless controller/i.test(id) ? 'PlayStation controller' : (id.replace(/\(.*?\)/g, '').trim() || 'Game controller'); }
function getPad() { if (SET.pad === 'off') return null; const ps = navigator.getGamepads ? navigator.getGamepads() : []; for (const g of ps || []) if (g && g.connected) return g; return null; }
addEventListener('gamepadconnected', (e) => { if (SET.pad !== 'off') msg('Controller connected: ' + padName(e.gamepad.id) + '. Left stick = throttle + yaw, right stick = pitch + roll. A = ARM.', 3.5); });
addEventListener('gamepaddisconnected', () => { PAD.active = false; msg('Controller disconnected.', 2.5); });
function padPoll() {
  const gp = getPad(); PAD.on = !!gp;
  if (!gp) { PAD.active = false; return; }
  PAD.id = gp.id;
  const ax = gp.axes || [], b = gp.buttons || [];
  const val = (i) => b[i] ? (typeof b[i] === 'object' ? (b[i].value || (b[i].pressed ? 1 : 0)) : b[i]) : 0;
  const down = (i) => val(i) > 0.5;
  const edge = (i, fn) => { if (down(i) && !PAD.prev[i]) fn(); };
  PAD.lx = DZ(ax[0] || 0); PAD.ly = -DZ(ax[1] || 0); PAD.rx = DZ(ax[2] || 0); PAD.ry = -DZ(ax[3] || 0);
  if (!$('start').hidden) { edge(0, () => $('goBtn').click()); edge(9, () => $('goBtn').click()); }
  else if (!$('done').hidden) { edge(0, () => $('doneNext').hidden ? $('doneAgain').click() : $('doneNext').click()); }
  else {
    edge(0, () => armToggle()); edge(1, () => droneReset()); edge(2, () => cycleFlight()); edge(3, () => cycleView());
    edge(8, () => setVocab(!VOC.on)); edge(9, () => togglePause());
  }
  if (PAD.lx || PAD.ly || PAD.rx || PAD.ry || b.some(x => x && x.pressed)) PAD.active = true;
  PAD.prev = b.map((x, i) => down(i));
  if (!$('setPanel').hidden) {
    const bt = b.map((x, i) => x && x.pressed ? i : null).filter(x => x !== null);
    $('padTest').innerHTML = '<b></b><br>Left stick <b>' + PAD.lx.toFixed(2) + ', ' + PAD.ly.toFixed(2) + '</b> · right stick <b>' + PAD.rx.toFixed(2) + ', ' + PAD.ry.toFixed(2) + '</b><br>Buttons pressed: <b>' + (bt.length ? bt.join(', ') : 'none') + '</b>';
    $('padTest').firstChild.textContent = padName(gp.id) + (gp.mapping === 'standard' ? ' · standard layout' : ' · not a standard layout (sticks may differ)');
  }
}

// combine everything into the four stick positions (Mode 2: left = throttle + yaw, right = pitch + roll)
function readInputs(dt) {
  const k = (c) => keys.has(c), shift = k('ShiftLeft') || k('ShiftRight');
  const kThr = (k('KeyW') ? 1 : 0) - (k('KeyS') ? 1 : 0), kYaw = (k('KeyD') ? 1 : 0) - (k('KeyA') ? 1 : 0);
  const kP = (k('ArrowUp') ? 1 : 0) - (k('ArrowDown') ? 1 : 0), kR = (k('ArrowRight') ? 1 : 0) - (k('ArrowLeft') ? 1 : 0);
  const real = SET.thrStyle === 'real';
  let thr = null, yaw = null, pitch = null, roll = null, direct = false;
  // keys: smooth ramps (like easing a stick). SPRING: W / S = climb / sink, let go = hover. REAL: W / S move the throttle and it stays.
  if (kThr) { if (real) { I.thr = clamp(I.thr + kThr * 0.9 * dt, -1, 1); thr = I.thr; } else thr = kThr * (shift ? 1 : 0.45); }
  if (kYaw) yaw = kYaw; if (kP) pitch = kP * (shift ? 1 : 0.7); if (kR) roll = kR * (shift ? 1 : 0.7);
  // screen sticks
  if (screenSticksOn()) {
    const l = TOUCH.l, r = TOUCH.r, m1 = SET.stickMode === 1;
    if (l) { if (m1) pitch = l.y; else thr = l.y; yaw = l.x; direct = true; }
    if (r) { if (m1) thr = r.y; else pitch = r.y; roll = r.x; direct = true; }
  }
  // phone tilt + slider
  const ph = readPhone();
  if (ph.thr !== null) thr = ph.thr; if (ph.yaw !== null) yaw = ph.yaw; if (ph.pitch !== null) pitch = ph.pitch; if (ph.roll !== null) roll = ph.roll;
  // game controller
  if (PAD.active) {
    const m1 = SET.stickMode === 1;
    const pThr = m1 ? PAD.ry : PAD.ly, pPitch = m1 ? PAD.ly : PAD.ry;
    if (pThr || !kThr) thr = pThr; if (PAD.lx || !kYaw) yaw = PAD.lx; if (pPitch || !kP) pitch = pPitch; if (PAD.rx || !kR) roll = PAD.rx;
    direct = true;
  }
  if (OVR) { if (OVR.thr !== undefined) thr = OVR.thr; if (OVR.yaw !== undefined) yaw = OVR.yaw; if (OVR.pitch !== undefined) pitch = OVR.pitch; if (OVR.roll !== undefined) roll = OVR.roll; direct = true; }
  const rate = direct ? 14 : 4;
  const go = (key, v, spring) => { const t = v === null ? (spring ? 0 : I[key]) : v; I[key] += clamp(t - I[key], -rate * dt, rate * dt); };
  { if (!direct) { const t = thr === null ? (real ? I.thr : 0) : thr; I.thr += clamp(t - I.thr, -2.5 * dt, 2.5 * dt); } else go('thr', thr, !real); } go('yaw', yaw, true); go('pitch', pitch, true); go('roll', roll, true);
}

// ---------- flight modes ----------
const FM = ['althold', 'angle', 'acro'], FNAME = { althold: 'ALT HOLD', angle: 'ANGLE', acro: 'ACRO' };
function curFM() { return altHold() ? 'althold' : SET.fmode; }
function cycleFlight() {
  if (L.on && L.def && L.def.altHold) { L.altHoldOn = !L.altHoldOn; if (!L.altHoldOn && SET.fmode === 'althold') SET.fmode = 'angle'; }
  else { SET.fmode = FM[(FM.indexOf(SET.fmode) + 1) % 3]; saveSet(); }
  const f = curFM();
  msg(f === 'althold' ? 'ALT HOLD: the drone holds its height. Throttle up = climb, down = sink.' : f === 'angle' ? 'ANGLE: self-levelling. Let go of the right stick and it levels out. You hold the height with the throttle.' : 'ACRO (experts): the sticks set how fast it flips and rolls. Nothing levels it for you!', 3);
  if (D.y > 0.3) D.holdY = D.y;
  paintFlightBtn();
}
function paintFlightBtn() { $('fmBtn').innerHTML = 'FLIGHT: ' + FNAME[curFM()] + '<kbd>F</kbd>'; document.querySelectorAll('[data-fm]').forEach(b => b.classList.toggle('on', b.dataset.fm === SET.fmode)); }
$('fmBtn').onclick = () => cycleFlight();
document.querySelectorAll('[data-fm]').forEach(b => b.onclick = () => { SET.fmode = b.dataset.fm; saveSet(); if (L.on && L.def && L.def.altHold) L.altHoldOn = SET.fmode === 'althold'; paintFlightBtn(); });

// ---------- physics ----------
const UP = new THREE.Vector3(), tq = new THREE.Quaternion(), ax3 = new THREE.Vector3();
let gust = { x: 0, z: 0, tx: 0, tz: 0, t: 0 };
function step(dt) {
  if (paused) return;
  now += dt;
  readInputs(dt);
  const px = D.x, py = D.y, pz = D.z;
  if (anyCard() && !L.on) return;
  const spKey = (L.on && L.def && L.def.minSpeed && SET.speed === 'beginner') ? L.def.minSpeed : SET.speed;   // dr-8: the city is big, so its lessons fly at NORMAL speed at least
  const sp = SPEED[spKey] || SPEED.beginner, fm = curFM();
  // battery: drains with throttle, sags under load
  const batt = clamp((D.volts - V_EMPTY) / (V_FULL - V_EMPTY), 0, 1), battF = batt > 0.25 ? 1 : 0.8 + 0.8 * batt;
  if (D.armed) D.volts = Math.max(V_EMPTY, D.volts - (0.0015 + 0.006 * D.thrust * D.thrust) * dt);
  // ---- attitude ----
  if (D.crashed) {
    tq.setFromAxisAngle(ax3.copy(D.w).normalize(), D.w.length() * dt); if (D.w.lengthSq() > 1e-6) D.q.multiply(tq);
    D.w.multiplyScalar(Math.exp(-1.5 * dt));
  } else if (fm === 'acro' && !D.landed) {
    // body rates (rad/s) straight from the sticks, with a little expo so the middle is gentle
    const ex = (v) => v * (0.35 + 0.65 * v * v);
    D.w.set(ex(-I.pitch) * 6.5, ex(-I.yaw) * 3.5, ex(-I.roll) * 6.5);
    tq.setFromAxisAngle(ax3.copy(D.w).normalize(), D.w.length() * dt); if (D.w.lengthSq() > 1e-9) D.q.multiply(tq);
    EUL.setFromQuaternion(D.q, 'YXZ'); D.yaw = EUL.y; D.pitch = EUL.x; D.roll = EUL.z;
  } else {
    // ANGLE / ALT HOLD: the stick sets the lean angle; the flight controller levels it when you let go
    let tp = D.landed ? 0 : -I.pitch * sp.ang * DEG, tr = D.landed ? 0 : -I.roll * sp.ang * DEG;
    // BEGINNER speed also BRAKES for you: let go of the right stick and it leans back to stop (like a camera drone that
    // holds its spot). NORMAL and SPORT don't: the drone keeps sliding until you stop it yourself.
    if (SET.speed === 'beginner' && !D.landed && D.armed) {
      const fx = -Math.sin(D.yaw), fz = -Math.cos(D.yaw), vf = D.vx * fx + D.vz * fz, vr = D.vx * -fz + D.vz * fx;
      if (Math.abs(I.pitch) < 0.06) tp = -Math.atan(clamp(-2.2 * vf, -6, 6) / G);
      if (Math.abs(I.roll) < 0.06) tr = -Math.atan(clamp(-2.2 * vr, -6, 6) / G);
      tp = clamp(tp, -sp.ang * DEG, sp.ang * DEG); tr = clamp(tr, -sp.ang * DEG, sp.ang * DEG);
    }
    const k = 1 - Math.exp(-dt / 0.09);
    D.pitch += (tp - D.pitch) * k; D.roll += (tr - D.roll) * k;
    if (D.armed && !(D.landed && I.thr < 0.15)) D.yaw = wrapA(D.yaw - I.yaw * sp.yaw * DEG * dt);
    EUL.set(D.pitch, D.yaw, D.roll, 'YXZ'); D.q.setFromEuler(EUL);
  }
  UP.set(0, 1, 0).applyQuaternion(D.q);
  D.tilt = Math.acos(clamp(UP.y, -1, 1));
  // ---- thrust ----
  let frac = 0;
  if (D.armed && !D.crashed) {
    if (fm === 'althold') {
      // throttle = climb rate (up to 1.5 m/s); in the middle it holds the height it is at
      const cmd = Math.abs(I.thr) < 0.1 ? 0 : (I.thr - Math.sign(I.thr) * 0.1) / 0.9 * 1.5;
      if (cmd !== 0 || D.landed) D.holdY = D.y;
      const want = cmd !== 0 ? cmd : clamp((D.holdY - D.y) * 2.5, -1, 1);
      const acc = G + (want - D.vy) * 4;
      frac = clamp(acc / Math.max(0.5, UP.y) / TMAX, 0, 1);
      if (D.landed && I.thr < 0.15) frac = 0.08;
    } else {
      // Rory (Dec 18, 2026): up and down too touchy near the bleachers. With a spring-back throttle, a soft curve
      // (expo) around the hover point: small pushes climb or sink gently, a full push still gives full power.
      const tc = SET.thrStyle === 'real' ? I.thr : I.thr * (0.3 + 0.7 * I.thr * I.thr);
      frac = (tc + 1) / 2;
      // ANGLE mode adds a little throttle when leaning so the drone doesn't sink in a turn (most flight controllers can)
      if (fm === 'angle' && SET.thrStyle !== 'real') frac = Math.min(1, frac / Math.max(0.75, UP.y));
      if (D.landed && (SET.thrStyle === 'real' ? frac < 0.53 : I.thr < 0.15)) frac = Math.min(frac, 0.08);   // sits on the floor until you mean to go
      frac = Math.max(frac, 0.06);                                                                           // props idle while armed
    }
  }
  D.thrust = frac;
  const gh = D.y - SKID, ge = 1 + 0.12 * Math.exp(-Math.max(0, gh) / 0.22);   // ground effect: a bit more lift right over the floor
  const ta = frac * TMAX * battF * ge;
  // small air currents (from the props bouncing off the floor and walls)
  gust.t -= dt; if (gust.t < 0) { gust.t = 0.6 + Math.random(); gust.tx = (Math.random() - 0.5) * 0.5; gust.tz = (Math.random() - 0.5) * 0.5; }
  gust.x += (gust.tx - gust.x) * dt; gust.z += (gust.tz - gust.z) * dt;
  const air = !D.landed && D.armed && !D.crashed ? (1 + 1.5 * Math.exp(-Math.max(0, gh) / 0.3)) : 0;
  const sp3 = Math.hypot(D.vx, D.vy, D.vz), drag = 0.5 + 0.08 * sp3;
  let ax = UP.x * ta - D.vx * drag + gust.x * air, ay = UP.y * ta - G - D.vy * drag * 0.8, az = UP.z * ta - D.vz * drag + gust.z * air;
  if (D.landed) {
    if (ay <= 0) { ay = 0; D.vy = 0; D.vx *= Math.exp(-10 * dt); D.vz *= Math.exp(-10 * dt); ax = 0; az = 0; }
    else { D.landed = false; D.flown = true; D.airT = 0; if (fm === 'althold') D.holdY = 0.5; }
  }
  D.vx += ax * dt; D.vy += ay * dt; D.vz += az * dt;
  D.x += D.vx * dt; D.y += D.vy * dt; D.z += D.vz * dt;
  if (!D.landed) D.airT += dt;
  collide();
  floorContact();
  if (D.crashed) { D.crashT += dt; if (D.crashT > 2.2 && D.landed && L.on && !L.done) { droneReset(); } }
  // props spin
  D.propA += (D.armed && !D.crashed ? 25 + D.thrust * 90 : 0) * dt;
  lessonTick(dt, px, py, pz);
}
function crash(what, why) {
  if (D.crashed) return;
  D.crashed = true; D.crashT = 0; D.armed = false; D.landed = false; paintArm();
  D.w.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 14);
  mistake('CRASHED: ' + what, why); msg('CRASH! ' + what.toLowerCase().replace(/^./, c => c.toUpperCase()) + '. The drone goes back to the start pad.', 2.4);
  hap('crash'); bumpSound(true);
}
function collide() {
  const list = WORLD.boxes.concat(DYN);
  for (const o of list) {
    const cx = clamp(D.x, o.x0, o.x1), cy = clamp(D.y, o.y0, o.y1), cz = clamp(D.z, o.z0, o.z1);
    let dx = D.x - cx, dy = D.y - cy, dz = D.z - cz, d = Math.hypot(dx, dy, dz);
    if (d >= R) continue;
    if (d < 1e-6) { dy = 1; d = 1e-6; dx = 0; dz = 0; }
    hit(dx / d, dy / d, dz / d, R - d, o.thing);
  }
  for (const r of RIMS) {
    // nearest point on the hoop's ring (a circle in the plane whose normal is (nx, 0, nz))
    const rx = D.x - r.x, ry = D.y - r.y, rz = D.z - r.z, al = rx * r.nx + rz * r.nz;
    const qx = rx - al * r.nx, qy = ry, qz = rz - al * r.nz, ql = Math.hypot(qx, qy, qz);
    if (ql < 1e-4 || Math.abs(al) > r.r) continue;            // dead centre (or well in front / behind): far from the ring
    const px = r.x + qx / ql * r.r, py = r.y + qy / ql * r.r, pz = r.z + qz / ql * r.r;
    let dx = D.x - px, dy = D.y - py, dz = D.z - pz, d = Math.hypot(dx, dy, dz);
    if (d < R * 0.75 + r.tube) hit(dx / (d || 1), dy / (d || 1), dz / (d || 1), R * 0.75 + r.tube - d, 'A HOOP');
  }
}
function hit(nx, ny, nz, push, thing) {
  D.x += nx * push; D.y += ny * push; D.z += nz * push;
  const vn = D.vx * nx + D.vy * ny + D.vz * nz;
  if (vn >= 0) return;
  const spd = -vn;
  if (L.on && L.def && L.def.noTouch && L.def.noTouch.includes(thing)) mistake('TOUCHED ' + thing, 'Keep a gap between the drone and the bleachers: climb a little before each row.');
  if (spd > 3.0 && !D.crashed) { crash('INTO ' + thing, 'Too fast near something solid. Slow down early: a drone keeps sliding after you let go.'); D.vx -= 1.3 * vn * nx; D.vy -= 1.3 * vn * ny; D.vz -= 1.3 * vn * nz; D.vx *= 0.3; D.vz *= 0.3; return; }
  D.vx -= 1.35 * vn * nx; D.vy -= 1.35 * vn * ny; D.vz -= 1.35 * vn * nz;
  if (spd > 0.7 && !D.crashed) { mistake('BUMPED ' + thing, 'A gentle bump bounces off, but a real drone can break a prop. Leave more room.'); hap('bump'); bumpSound(false); }
}
function floorContact() {
  if (D.y > SKID) return;
  const vImp = -D.vy;
  D.y = SKID;
  if (D.crashed) { D.vy = 0; D.vx *= 0.5; D.vz *= 0.5; D.w.multiplyScalar(0.4); D.landed = true; return; }
  if (D.landed) { D.vy = 0; return; }
  const hs = Math.hypot(D.vx, D.vz);
  if (vImp > 4.0 || D.tilt > 60 * DEG || (hs > 3 && vImp > 0.5)) { crash(vImp > 4 ? 'INTO THE FLOOR' : 'TIPPED OVER', vImp > 4 ? 'You came down far too fast. Lower the throttle slowly to land.' : 'Level out and slow down before you touch the floor.'); D.vy = 0; D.landed = true; return; }
  if (vImp > 1.8) { mistake('HARD LANDING', 'Come down slowly: under half a metre per second at the end.'); hap('bump'); bumpSound(false); }
  D.vy = 0; D.landed = true; D.pitch *= 0.3; D.roll *= 0.3; if (vImp > 0.4) hap('bump');
}

// ---------- drawing the drone, gates, OSD ----------
function droneFrame() {
  DRONE.root.position.set(D.x, D.y, D.z); DRONE.root.quaternion.copy(D.q);
  DRONE.props.forEach((p) => { p.p.rotation.y = D.propA * p.dir; p.disc.material.opacity = D.armed ? clamp(D.thrust * 0.6, 0.06, 0.35) : 0; });
  DRONE.root.visible = viewMode !== 'fpv';
  const fy = WORLD.floorY(D.x, D.z, D.y);
  DRONE.sh.position.set(D.x, fy + 0.006, D.z); const hh = Math.max(0, D.y - fy);
  DRONE.sh.material.opacity = clamp(0.4 - hh * 0.06, 0.06, 0.4); DRONE.sh.scale.setScalar(1 + hh * 0.15);
}
function gatesFrame(dt) {
  const cur = curGate();
  for (const g of GATES) {
    if (!g.mesh || !g.mesh.userData.t) continue;
    const t = g.mesh.userData.t, m = t.material;
    let c = 0x6b7280;
    if (g.free) { g.flash = Math.max(0, (g.flash || 0) - dt); c = g.flash > 0 ? 0x3dff5a : 0x3df0ff; }
    else if (g.done) c = 0x2f6f3f;
    m.color.setHex(c); if (m.emissive) m.emissive.setHex(0x000000);
    if (g.mesh.userData.disc) { g.mesh.userData.disc.material.opacity = 0.2; g.mesh.userData.col.visible = false; }
  }
  // the next gate wins (shared hoops in the figure 8)
  if (cur && cur.mesh && cur.mesh.userData.t) {
    const m = cur.mesh.userData.t.material; m.color.setHex(0x3dff5a); if (m.emissive) m.emissive.setHex(0x1a7a2a);
    if (cur.mesh.userData.disc) { cur.mesh.userData.disc.material.opacity = 0.5; cur.mesh.userData.col.visible = true; }
    NEXT.visible = true; NEXT.position.set(cur.x, cur.y + (cur.kind === 'hoop' ? cur.r : 0.4) + 0.45 + Math.sin(now * 4) * 0.08, cur.z);
  } else NEXT.visible = false;
  // off-screen arrow pointing to the next gate
  const arr = $('tgtArrow');
  if (cur && !anyCard()) {
    const v = new THREE.Vector3(cur.x, cur.y, cur.z).project(camera);
    const on = v.z < 1 && Math.abs(v.x) < 0.92 && Math.abs(v.y) < 0.85;
    if (on) arr.hidden = true;
    else {
      let x = v.x, y = v.y; if (v.z > 1) { x = -x; y = -y; }
      const a = Math.atan2(-y, x), r = Math.min(innerWidth, innerHeight) * 0.36;
      arr.hidden = false; arr.style.left = (innerWidth / 2 + Math.cos(a) * r * innerWidth / Math.min(innerWidth, innerHeight) * 0.9) + 'px'; arr.style.top = (innerHeight / 2 + Math.sin(a) * r) + 'px';
      arr.style.transform = 'translate(-50%,-50%) rotate(' + a + 'rad)';
    }
  } else arr.hidden = true;
}
let osdT = 0;
function hud(dt) {
  if ((osdT -= dt) > 0) return; osdT = 0.08;
  const v = D.volts - (D.armed ? 0.7 * D.thrust : 0), low = D.volts < 14.6;
  $('osdBat').textContent = 'BAT ' + v.toFixed(1) + 'V'; $('osdBat').className = low ? 'low' : '';
  $('osdMode').textContent = FNAME[curFM()];
  $('osdArm').textContent = D.crashed ? 'CRASHED' : D.armed ? 'ARMED' : 'DISARMED'; $('osdArm').className = D.armed ? 'arm' : 'dis';
  $('osdAlt').textContent = 'ALT ' + Math.max(0, D.y - SKID).toFixed(1) + ' m';
  $('osdSpd').textContent = 'SPD ' + Math.round(Math.hypot(D.vx, D.vz, D.vy) * 3.6) + ' km/h';
  $('osdTime').textContent = mmss(L.on ? now - L.t0 : 0);
  if (low && !CTX.flags.lowB && D.armed) { CTX.flags.lowB = 1; msg('Battery low: land soon (start the lesson again for a fresh pack).', 3.5); }
  // horizon line (FPV): shows how the drone is leaning
  if (viewMode === 'fpv') {
    const pitchPx = (D.pitch + SET.uptilt * DEG) / (100 * DEG) * innerHeight * 1.0;
    $('horizon').style.transform = 'translate(-50%,-50%) translateY(' + (-pitchPx).toFixed(1) + 'px) rotate(' + (-D.roll / DEG).toFixed(1) + 'deg)';
  }
  sticksPaint();
}
// stick-position display: Rory wants students to learn what the sticks do
function sticksPaint() {
  const m1 = SET.stickMode === 1;
  const lx = I.yaw, ly = m1 ? I.pitch : I.thr, rx = I.roll, ry = m1 ? I.thr : I.pitch;
  const sp = (el, x, y) => { el.setAttribute('cx', (x * 26).toFixed(1)); el.setAttribute('cy', (-y * 26).toFixed(1)); };
  sp($('dotL'), lx, ly); sp($('dotR'), rx, ry);
  $('lblL').textContent = m1 ? 'PITCH ↕  YAW ↔' : 'THROTTLE ↕  YAW ↔'; $('lblR').textContent = m1 ? 'THROTTLE ↕  ROLL ↔' : 'PITCH ↕  ROLL ↔';
  $('thrBar').setAttribute('height', (D.thrust * 60).toFixed(1)); $('thrBar').setAttribute('y', (30 - D.thrust * 60).toFixed(1));
  $('stModeTxt').textContent = 'MODE ' + SET.stickMode;
  for (const [id, t] of [['stL', TOUCH.l], ['stR', TOUCH.r]]) {
    const kb = $(id).querySelector('.knob'), side = id === 'stL';
    const x = side ? lx : rx, y = side ? ly : ry;
    kb.style.left = 'calc(50% + ' + (x * 38).toFixed(1) + '%)'; kb.style.top = 'calc(50% - ' + (y * 38).toFixed(1) + '%)';
  }
}

// ---------- VOCAB: names of the drone's parts and the gym (labels never overlap) ----------
const VOC = { on: false, els: new Map() };
function setVocab(on) {
  VOC.on = on; $('vocab').hidden = !on; document.body.classList.toggle('vocabOn', on); $('vocabBtn').classList.toggle('on', on);
  camSnap = true;
  if (on) msg(viewMode === 'fpv' ? 'VOCAB: in FPV you see the gym words and the screen (OSD). Switch to CHASE (C) to see the drone\'s parts.' : 'VOCAB: the drone\'s parts and the gym. Press VOCAB (G) again to hide them.', 3);
}
$('vocabBtn').onclick = () => setVocab(!VOC.on);
// ---------- stick display on/off (Rory, Dec 18, 2026: hide it once you know the controls) ----------
function setStickView(on, quiet) {
  SET.showSticks = !!on; saveSet();
  document.body.classList.toggle('sticksHidden', !SET.showSticks);
  $('stickBtn').classList.toggle('on', SET.showSticks);
  $('stickBtn').innerHTML = 'STICKS<kbd>H</kbd>';   // lit when on, like VOCAB (short so SETTINGS stays clear of the score)
  if (!quiet) msg(SET.showSticks ? 'Stick display ON' : 'Stick display OFF (press H to bring it back)', 1.4);
  $('stickBtn').blur();
}
$('stickBtn').onclick = () => setStickView(!SET.showSticks);
setStickView(SET.showSticks !== false, true);
const V3 = new THREE.Vector3();
function project(v) { V3.copy(v).project(camera); return { x: (V3.x + 1) / 2 * innerWidth, y: (1 - V3.y) / 2 * innerHeight, ok: V3.z < 1 && V3.z > -1 }; }
function vocabFrame() {
  if (!VOC.on) return;
  const used = new Set(); let lines = '';
  const placed = [];
  // keep clear of the top bar, the goal box and the bottom controls
  const top = innerHeight < 520 ? 40 : 46, bot = innerHeight - (innerHeight < 520 ? 70 : 96);
  const overlaps = (r) => placed.some(q => r.x0 < q.x1 + 4 && r.x1 > q.x0 - 4 && r.y0 < q.y1 + 3 && r.y1 > q.y0 - 3);
  const el = (key, html, cls) => { let e = VOC.els.get(key); if (!e) { e = document.createElement('div'); e.className = 'lab ' + (cls || ''); e.innerHTML = html; $('vocab').appendChild(e); VOC.els.set(key, e); } used.add(key); return e; };
  // try spots around the anchor, further out each ring, until one is free
  function place(key, html, cls, ax, ay, dirX, dirY, col) {
    const e = el(key, html, cls); e.style.display = ''; const w = e.offsetWidth || 120, h = e.offsetHeight || 20;
    const dl = Math.hypot(dirX, dirY) || 1; dirX /= dl; dirY /= dl;
    for (let ring = 0; ring < 14; ring++) {
      for (const turn of [0, 0.5, -0.5, 1, -1, 1.6, -1.6]) {
        const a = Math.atan2(dirY, dirX) + turn, dist = 46 + ring * 24;
        const cx = ax + Math.cos(a) * dist, cy = ay + Math.sin(a) * dist;
        const r = { x0: cx - w / 2, x1: cx + w / 2, y0: cy - h / 2, y1: cy + h / 2 };
        if (r.x0 < 4 || r.x1 > innerWidth - 4 || r.y0 < top || r.y1 > bot || overlaps(r)) continue;
        placed.push(r); e.style.left = cx + 'px'; e.style.top = cy + 'px';
        lines += `<line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${col}" stroke-width="2"/><circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="4" fill="${col}" stroke="#000"/>`;
        return true;
      }
    }
    e.style.display = 'none'; used.delete(key); return false;
  }
  // 1) the drone's parts (not in FPV: the camera is on the drone)
  if (viewMode !== 'fpv') {
    const c = project(new THREE.Vector3(D.x, D.y, D.z));
    if (c.ok) placed.push({ x0: c.x - 30, x1: c.x + 30, y0: c.y - 22, y1: c.y + 22 });
    for (const k of Object.keys(PARTS)) {
      const p = project(DRONE.A[k].getWorldPosition(new THREE.Vector3())); if (!p.ok) continue;
      place('d:' + k, '<b>' + PARTS[k][0] + '</b> <small>' + PARTS[k][1] + '</small>', '', p.x, p.y, p.x - c.x + (Math.random() - 0.5) * 0.01, p.y - c.y - 0.01, '#ffd84a');
    }
  } else {
    // FPV: label the on-screen display (OSD)
    for (const [id, name] of [['osdBat', 'BATTERY VOLTAGE'], ['osdMode', 'FLIGHT MODE'], ['osdAlt', 'ALTITUDE (height)'], ['horizon', 'HORIZON LINE: shows the lean'], ['cross', 'CROSSHAIR: the nose']]) {
      const r = $(id).getBoundingClientRect(); if (!r.width) continue;
      const ax = id === 'horizon' ? r.left + r.width * 0.8 : r.left + r.width / 2, ay = r.top + r.height / 2;
      place('o:' + id, '<b>' + name + '</b>', 'osd', ax, ay, id.startsWith('osd') ? 1 : 0.3, id.startsWith('osd') ? 0.2 : 1, '#8cffa0');
    }
  }
  // 2) gym words, nearest first
  const cam = camera.position;
  const gl = WORLD.labels.map(lb => ({ lb, wp: new THREE.Vector3(lb.x, lb.y, lb.z) })).map(o => Object.assign(o, { d: o.wp.distanceTo(cam) })).sort((a, b) => a.d - b.d);
  let n = 0;
  for (const { lb, wp, d } of gl) {
    if (d > 30 || n >= 7) continue;
    if (rayFrac(cam.x, cam.y, cam.z, wp.x, wp.y, wp.z) < 0.97) continue;    // dr-4: hidden behind a wall
    const p = project(wp); if (!p.ok || p.x < 10 || p.x > innerWidth - 10 || p.y < top || p.y > bot) continue;
    if (place('g:' + lb.name, lb.text.replace(/^([A-Z ()]+):/, '<b>$1:</b>'), 'gym', p.x, p.y, 0, -1, '#a78bfa')) n++;
  }
  for (const [k, e] of VOC.els) if (!used.has(k)) e.style.display = 'none';
  $('vocabSvg').innerHTML = lines;
}

// ---------- settings panel ----------
function toggleSettings(v) { const p = $('setPanel'); p.hidden = v === undefined ? !p.hidden : !v; $('setBtn').classList.toggle('on', !p.hidden); if (!p.hidden) paintSettings(); }
$('setBtn').onclick = () => toggleSettings();
function paintSettings() {
  $('modeBtn').textContent = 'MODE: ' + (testMode() ? 'TEST' : 'PRACTICE'); $('modeBtn').classList.toggle('on', testMode());
  $('soundBtn').textContent = 'SOUND: ' + (SET.sound === 'on' ? 'ON' : 'OFF');
  document.querySelectorAll('[data-sp]').forEach(b => b.classList.toggle('on', b.dataset.sp === SET.speed));
  document.querySelectorAll('[data-ut]').forEach(b => b.classList.toggle('on', +b.dataset.ut === SET.uptilt));
  document.querySelectorAll('[data-thr]').forEach(b => b.classList.toggle('on', b.dataset.thr === SET.thrStyle));
  document.querySelectorAll('[data-sm]').forEach(b => b.classList.toggle('on', +b.dataset.sm === SET.stickMode));
  document.querySelectorAll('[data-pad]').forEach(b => b.classList.toggle('on', b.dataset.pad === SET.pad));
  document.querySelectorAll('[data-pt]').forEach(b => b.classList.toggle('on', b.dataset.pt === SET.phoneTurn));
  paintFlightBtn(); paintCtl();
  if (!PAD.on) $('padTest').textContent = SET.pad === 'off' ? 'Controller turned OFF here.' : 'No controller found. Plug one in (or turn on Bluetooth) and press any button.';
  const v = $('vibBtn'); if (HAP) { v.textContent = 'VIBRATION: ' + (HAP.enabled() ? 'ON' : 'OFF') + (HAP.supported() ? '' : ' (this device can\'t vibrate)'); } else v.hidden = true;
}
$('modeBtn').onclick = () => { SET.mode = testMode() ? 'practice' : 'test'; saveSet(); document.body.classList.toggle('testMode', testMode()); $('testBadge').hidden = !testMode(); paintSettings(); };
$('soundBtn').onclick = () => { SET.sound = SET.sound === 'on' ? 'off' : 'on'; saveSet(); if (SET.sound === 'off') audioQuiet(); else startAudio(); paintSettings(); };
$('pauseBtn').onclick = () => togglePause();
$('vibBtn').onclick = () => { if (!HAP) return; HAP.setEnabled(!HAP.enabled()); if (HAP.enabled()) HAP.play('tap'); paintSettings(); };
document.querySelectorAll('[data-sp]').forEach(b => b.onclick = () => { SET.speed = b.dataset.sp; saveSet(); paintSettings(); });
document.querySelectorAll('[data-ut]').forEach(b => b.onclick = () => { SET.uptilt = +b.dataset.ut; saveSet(); paintSettings(); });
document.querySelectorAll('[data-thr]').forEach(b => b.onclick = () => { SET.thrStyle = b.dataset.thr; saveSet(); if (D.landed) I.thr = SET.thrStyle === 'real' ? -1 : 0; paintSettings(); updGoal(); });
document.querySelectorAll('[data-sm]').forEach(b => b.onclick = () => { SET.stickMode = +b.dataset.sm; saveSet(); paintSettings(); });
document.querySelectorAll('[data-pad]').forEach(b => b.onclick = () => { SET.pad = b.dataset.pad; saveSet(); paintSettings(); });
document.querySelectorAll('[data-pt]').forEach(b => b.onclick = () => { SET.phoneTurn = b.dataset.pt; saveSet(); paintSettings(); updGoal(); });
$('buildShow').textContent = BUILD;

// ---------- START STEPS: flashing yellow arrows in order (/assets/startsteps.js) ----------
// Rory (Dec 4 2026): it's "obvious to me, not to somebody that's not me". 0 (zero the phone) comes first by itself
// (phonedrive.js), then ARM, then throttle up to take off. Gone once the drone is flying; back after it's disarmed.
(window.StartStepsQ = window.StartStepsQ || []).push({ blocked: () => anyCard() || paused || !L.on || L.done || D.crashed, steps: [
  { id: 'arm', el: '#armBtn', need: () => !D.armed && !D.flown,
    text: () => scheme() === 'keys' ? 'Press <b>ARM</b> (or <b>Space</b>) to switch on the motors.' : scheme() === 'pad' ? 'Press <b>A</b> (or tap <b>ARM</b>) to switch on the motors.' : 'Tap <b>ARM</b> to switch on the motors. The props start spinning.' },
  { id: 'up', el: () => scheme() === 'phone' ? $('pdSlider') : screenSticksOn() ? $('stL') : $('stickL'), need: () => !D.flown,
    text: () => scheme() === 'phone' ? 'Slide the throttle <b>UP</b> to take off.' : screenSticksOn() ? 'Push the <b>LEFT stick UP</b> (throttle) to take off.' : scheme() === 'pad' ? 'Push the <b>LEFT stick UP</b> to take off.' : 'Hold <b>W</b> (throttle up) to take off.' }] });

// ---------- sound (Web Audio; starts after the first key or tap; quiet when the page is hidden) ----------
const AU = { ctx: null };
function startAudio() {
  if (AU.ctx && AU.ctx.state === 'suspended' && !document.hidden && SET.sound === 'on') AU.ctx.resume();
  if (AU.ctx || SET.sound !== 'on' || document.hidden) return;
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(); AU.ctx = c;
    const o = c.createOscillator(); o.type = 'sawtooth'; const o2 = c.createOscillator(); o2.type = 'square';
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400; const g = c.createGain(); g.gain.value = 0;
    o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(c.destination); o.start(); o2.start(); Object.assign(AU, { o, o2, g, lp });
  } catch (e) { }
}
function audioQuiet() { try { if (AU.g) AU.g.gain.value = 0; if (AU.ctx && AU.ctx.state === 'running') AU.ctx.suspend(); } catch (e) { } }
document.addEventListener('visibilitychange', () => { if (document.hidden) audioQuiet(); else if (SET.sound === 'on' && AU.ctx) AU.ctx.resume(); });
addEventListener('pagehide', audioQuiet);
function soundFrame() {
  if (!AU.ctx || !AU.g) return;
  const on = D.armed && !paused && SET.sound === 'on' && !document.hidden;
  const f = 90 + D.thrust * 260;
  AU.o.frequency.setTargetAtTime(f, AU.ctx.currentTime, 0.05); AU.o2.frequency.setTargetAtTime(f * 1.51, AU.ctx.currentTime, 0.05);
  AU.g.gain.setTargetAtTime(on ? 0.025 + D.thrust * 0.05 : 0, AU.ctx.currentTime, 0.08);
}
function beep(f, t0, dur, vol, type = 'sine') {
  if (!AU.ctx || SET.sound !== 'on') return;
  try { const c = AU.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f; g.gain.value = vol; o.connect(g); g.connect(c.destination); o.start(c.currentTime + t0); g.gain.setTargetAtTime(0, c.currentTime + t0 + dur * 0.6, dur * 0.3); o.stop(c.currentTime + t0 + dur + 0.2); } catch (e) { }
}
const tickSound = () => { beep(880, 0, 0.08, 0.06); beep(1320, 0.08, 0.1, 0.05); };
const bumpSound = (big) => beep(big ? 90 : 180, 0, big ? 0.35 : 0.12, big ? 0.2 : 0.1, 'triangle');

// ---------- main loop ----------
let last = performance.now(), acc = 0;
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (t - last) / 1000); last = t;
  padPoll();
  if (!paused) { acc += dt; let n = 0; while (acc >= 1 / 120 && n < 16) { step(1 / 120); acc -= 1 / 120; n++; } if (n >= 16) acc = 0; }
  render(dt);
}
function render(dt) {
  droneFrame(); gatesFrame(dt); cameraFrame(dt); cityFrame(); hud(dt); paintArmVis(); soundFrame();
  if (minusT > 0 && (minusT -= dt) <= 0) $('minus').hidden = true;
  if (tipT > 0 && (tipT -= dt) <= 0) $('tipBox').hidden = true;
  if (msgT > 0 && (msgT -= dt) <= 0) $('msg').hidden = true;
  renderer.render(scene, camera);
  vocabFrame();
}
// phones: once it's flying, hide what isn't needed (TURN TO STEER, 0, ARM); they come back on the floor
function paintArmVis() {
  paintArm();
  const flying = D.armed && !D.landed;
  document.body.classList.toggle('drFlying', flying);
  if (coarse()) paintZeroed();
}

// ---------- start ----------
setView(viewMode); setZoom(ZOOM, false); paintArm(); paintFlightBtn(); paintCtl(); showScore();
document.body.classList.toggle('testMode', testMode()); $('testBadge').hidden = !testMode();
addEventListener('resize', paintCtl);
{ const q = parseInt(QS.get('lesson'), 10); const n = q >= 1 && q <= LESSONS.length ? q - 1 : 0; startLesson(n); L.on = true; openStart(n); }
requestAnimationFrame(frame);

// ---------- test hook ----------
window.DR = {
  build: BUILD,
  state() { return { x: +D.x.toFixed(3), y: +D.y.toFixed(3), z: +D.z.toFixed(3), vx: D.vx, vy: D.vy, vz: D.vz, yaw: D.yaw, armed: D.armed, landed: D.landed, flown: D.flown, crashed: D.crashed, thrust: D.thrust, view: viewMode, fmode: curFM(),
    lesson: L.n + 1, step: L.step, gi: L.gi, done: L.done, mistakes: MISTAKES.map(m => m.title), vocab: VOC.on, gates: GATES.length, inputs: Object.assign({}, I), scheme: scheme() }; },
  start(n) { startLesson(n - 1); return this.state(); },
  arm(on) { armToggle(on); return D.armed; },
  input(o) { OVR = o; },
  tp(x, y, z) { Object.assign(D, { x, y, z, vx: 0, vy: 0, vz: 0, landed: false }); camSnap = true; return this.state(); },   // testing: move the drone
  tp(x, y, z, yaw = D.yaw) { Object.assign(D, { x, y, z, vx: 0, vy: 0, vz: 0, yaw, landed: y <= SKID + 0.001 }); EUL.set(0, yaw, 0, 'YXZ'); D.q.setFromEuler(EUL); D.pitch = D.roll = 0; if (!D.landed) D.flown = true; camSnap = true; },
  sim(sec) { const n = Math.round(sec * 120); for (let i = 0; i < n; i++) step(1 / 120); render(1 / 60); return this.state(); },
  view(v) { setView(v); render(0.016); return viewMode; },
  vocab(on) { setVocab(on); render(0.016); return [...document.querySelectorAll('#vocab .lab')].filter(e => e.style.display !== 'none').map(e => { const r = e.getBoundingClientRect(); return { t: e.textContent, x0: r.left, x1: r.right, y0: r.top, y1: r.bottom }; }); },
  gates() { return GATES.map(g => ({ kind: g.kind, x: g.x, y: g.y, z: g.z, yaw: g.yaw, done: g.done })); },
  flight(m) { SET.fmode = m; if (L.def && L.def.altHold) L.altHoldOn = m === 'althold'; paintFlightBtn(); return curFM(); },
  render() { render(0.016); },
  pause(v) { togglePause(v); },
};
