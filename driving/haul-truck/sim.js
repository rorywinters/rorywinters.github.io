// ==========================================================
//  HAUL TRUCK - OPEN-PIT MINE SIMULATOR - V1 (build haul-1)  ·  h5 Dec 4 2026: START STEPS arrows (climb in, horn, start), every lesson starts with the engine off
//  h6 Dec 4 2026 (Rory, on his phone): "I was at the bottom of the mine and I was ready to be loaded, and the big loader never
//   loaded my vehicle, so I don't know how you initiate the loading sequence." Why: the green ring at the spot was 6 m wide and the
//   GPS said "Stop in the green ring" 12 m out, but the shovel only loaded inside 3.2 m (and only in lessons 4 and 9), with no
//   word about what was wrong. Now: a LOADING BAY outline with cones and a big yellow arrow, a LOADING box that says how far to
//   back up and which way you are off, then set the LOAD BRAKE (B) and the shovel loads you (passes and tonnes shown).
//   "The controls for the engine retarding ... are too small, and it's not clear how much I should use and when I should use it."
//   Now: a big RETARDER lever (OFF, 1-5) with a SET marker at the notch to use, the GRADE, speed vs the safe speed, and
//   a BRAKE TEMP gauge (service brakes heat up with use, cool off over time; overheating is a mistake and they fade).
//  Rory: "You could make a mining truck that goes into a pit mine, and it's enormous."
//  An ultra-class haul truck (original design): 15 m long, 9.5 m wide, tires 4 m tall, cab 7 m up,
//  about 260 t empty and 400 t of rock in the body.
//  CONTROLS: W throttle, S service brake, A / D steer, R direction (forward / reverse, when stopped),
//   Q / E retarder down / up (levels 0-5), U / J dump body raise / lower (hold), H horn,
//   Enter = climb in / start or stop the engine, V view (cab / chase / walk-around), C camera display,
//   G vocab labels, P pause, M mistakes, Esc settings. Walk-around view: A / D walk, W / S closer / farther.
//  Game controller (USB or Bluetooth) and phone touch controls too (see SETTINGS).
//  LESSONS (?lesson=1..9): see LESSONS below. Mistakes cost 1 point (like Road Ready): Practice shows a tip
//  right away, Test shows the list at the end.
//  Test hook: window.HAUL (start, advance, goTo, followRoad, state, ...).
//  Rules are SIMPLIFIED from Canadian mine safety guidance (sources in the help panel).
// ==========================================================
import * as THREE from 'three';
import * as W from './world.js?v=1';
import { TRUCK, makeHaulTruck, poseTruck, makePickup, makePerson, makeShovel, poseShovel, makeExcavator, makeWaterTruck } from './truck.js?v=1';

const $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const angWrap = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
const KMH = 3.6, G = 9.81;

// ---------- settings (saved in this browser) ----------
const SET = Object.assign({ mode: 'practice', horn: 'sim', sound: 'on', quality: 'auto', touch: 'auto', blind: 'vocab' },
  (() => { try { return JSON.parse(localStorage.getItem('haul-settings') || '{}'); } catch (e) { return {}; } })());
for (const k of Object.keys(SET)) if (Q.get(k)) SET[k] = Q.get(k);
const saveSet = () => { try { localStorage.setItem('haul-settings', JSON.stringify(SET)); } catch (e) { } };
const testMode = () => SET.mode === 'test';
const coarse = matchMedia('(pointer: coarse)').matches;
const lowGfx = () => SET.quality === 'low' || (SET.quality === 'auto' && coarse);
// horn codes: [forward, reverse, stopping]. 'sim' = what this simulator teaches (Rory's list, close to the
// Alberta contractor SOP: once forward, twice back); 'manual' = the code printed in many haul truck manuals.
const HORN = { sim: { fwd: 1, rev: 2, stop: 3, name: '1 = starting / moving forward · 2 = reversing · 3 = stopping / parked' },
  manual: { fwd: 2, rev: 3, stop: 1, name: '2 = moving forward · 3 = reversing · 1 = stopped / parked' } };
const hc = () => HORN[SET.horn] || HORN.sim;

// ---------- renderer, scene, cameras ----------
const view = $('view');
const renderer = new THREE.WebGLRenderer({ antialias: !lowGfx(), powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, lowGfx() ? 1 : 1.5));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = !lowGfx(); renderer.shadowMap.type = THREE.PCFShadowMap;
view.append(renderer.domElement);
const scene = new THREE.Scene();
const SKY = 0xb9cbdc;
scene.background = new THREE.Color(SKY); scene.fog = new THREE.Fog(0xcfc8bb, 320, lowGfx() ? 900 : 1300);
const camera = new THREE.PerspectiveCamera(62, 1, 0.3, 2000);
const camF = new THREE.PerspectiveCamera(80, 1.6, 0.3, 400), camR = new THREE.PerspectiveCamera(85, 1.6, 0.3, 400), camB = new THREE.PerspectiveCamera(85, 1.6, 0.3, 400);
scene.add(new THREE.HemisphereLight(0xdde6f0, 0x7a5a40, 1.3));
const sun = new THREE.DirectionalLight(0xfff2dc, 2.0); sun.position.set(120, 200, 80); scene.add(sun); scene.add(sun.target);
sun.castShadow = renderer.shadowMap.enabled; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, near: 10, far: 500 });
const world = W.build(scene, lowGfx() ? 'low' : 'normal');

// ---------- the player's truck and everything else ----------
const truck = makeHaulTruck({ number: '112' }); scene.add(truck);
truck.rotation.order = 'YXZ';
const blindG = new THREE.Group(); truck.add(blindG);        // red blind zone areas (VOCAB, lesson 8)
{
  const m = new THREE.MeshBasicMaterial({ color: 0xff2020, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide });
  const zone = (x0, x1, z0, z1) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), m); p.rotation.x = -Math.PI / 2; p.position.set((x0 + x1) / 2, 0.35, (z0 + z1) / 2); blindG.add(p); };
  for (const b of blindZones()) zone(b.x0, b.x1, b.z0, b.z1);
  blindG.visible = false;
}
// blind zones in truck coordinates (+x = LEFT, +z = forward): in front (bigger on the right), the whole right side, behind
function blindZones() {
  return [
    { name: 'front', x0: -7.5, x1: 3, z0: 7.5, z1: 19 },
    { name: 'right', x0: -15, x1: -4.75, z0: -9, z1: 9 },
    { name: 'rear', x0: -6, x1: 6, z0: -36, z1: -7.5 },
  ];
}
const others = { trucks: [], lvs: [], people: [], water: null };
const shovel = makeShovel(); shovel.position.set(W.SHOVEL.x, W.SHOVEL.y, W.SHOVEL.z); scene.add(shovel);
const SPOT = { x: 92, z: 66, h: Math.PI };       // where the truck stops to be loaded (it backs in going south, facing north)
const SH = { swingT: Math.atan2(SPOT.x - W.SHOVEL.x, SPOT.z + 1.8 - W.SHOVEL.z), state: 'idle', t: 0, pass: 0, passes: 4, swing: 0, reach: 0.4, lift: 0.1, full: false, honked: false };
poseShovel(shovel, 0, 0.4, 0.1, false);
const muck = new THREE.Mesh(new THREE.ConeGeometry(26, 14, 9), new THREE.MeshLambertMaterial({ color: 0x6d5643, flatShading: true })); muck.position.set(W.SHOVEL.x, W.SHOVEL.y + 5, W.SHOVEL.z + 34); scene.add(muck);
const exc = makeExcavator(); exc.position.set(W.EXC.x, W.EXC.y, W.EXC.z); exc.rotation.y = Math.PI / 2; scene.add(exc);
const muck2 = muck.clone(); muck2.position.set(W.EXC.x - 30, W.EXC.y + 4, W.EXC.z); scene.add(muck2);
// guidance ring (the target for the current step)
const ring = new THREE.Mesh(new THREE.TorusGeometry(6, 0.5, 6, 32), new THREE.MeshBasicMaterial({ color: 0x33ff66, fog: false }));
ring.rotation.x = -Math.PI / 2; scene.add(ring); ring.visible = false;
const ringPole = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 30, 6), new THREE.MeshBasicMaterial({ color: 0x33ff66, transparent: true, opacity: 0.5, fog: false })); scene.add(ringPole); ringPole.visible = false;
// h6 (Rory, Dec 4 2026): the LOADING BAY: a yellow outline the size of the truck, cones at its corners, a big bobbing yellow
// arrow and a "LOAD HERE" sign over it, so you can see where to stop from the cab and on the rear camera.
const SPOT_TOL = { along: 2.5, side: 2.2, ang: 0.35 };      // how close counts as "on the spot" (m, m, rad)
const bay = new THREE.Group(); scene.add(bay);
{
  const y0 = W.height(SPOT.x, SPOT.z) + 0.25, lineM = new THREE.MeshBasicMaterial({ color: 0xffd21a, side: THREE.DoubleSide });
  bay.position.set(SPOT.x, y0, SPOT.z); bay.rotation.y = SPOT.h;
  const strip = (w, l, x, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, l), lineM); m.rotation.x = -Math.PI / 2; m.position.set(x, 0, z); bay.add(m); };
  const hw = TRUCK.wid / 2 + 0.8, hl = TRUCK.len / 2 + 0.6;
  strip(0.7, hl * 2, hw, 0); strip(0.7, hl * 2, -hw, 0); strip(hw * 2 + 0.7, 0.9, 0, -hl);      // two sides and the back line (stop here)
  strip(hw * 2, 0.35, 0, 0);                                                                       // the middle mark
  const coneG = new THREE.ConeGeometry(0.6, 1.6, 10), coneM = new THREE.MeshLambertMaterial({ color: 0xff7a1a });
  for (const [x, z] of [[hw, -hl], [-hw, -hl], [hw, hl], [-hw, hl]]) { const c = new THREE.Mesh(coneG, coneM); c.position.set(x, 0.8, z); bay.add(c); }
}
const bayArrow = new THREE.Group(); scene.add(bayArrow);
{
  const m = new THREE.MeshBasicMaterial({ color: 0xffd21a, fog: false });
  const head = new THREE.Mesh(new THREE.ConeGeometry(3.2, 5, 4), m); head.rotation.x = Math.PI; head.position.y = 2.5; bayArrow.add(head);
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(1.6, 6, 1.6), m); shaft.position.y = 8; bayArrow.add(shaft);
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64; const g = cv.getContext('2d');
  g.fillStyle = '#ffd21a'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#1a1405'; g.font = '900 38px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LOAD HERE', 128, 34);
  const sign = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), fog: false })); sign.scale.set(12, 3, 1); sign.position.y = 13.5; bayArrow.add(sign);
  bayArrow.position.set(SPOT.x, W.height(SPOT.x, SPOT.z) + 12, SPOT.z);
}

// ---------- particles: dust, spray, falling rock ----------
const PART = (() => {
  const N = lowGfx() ? 500 : 1000, pos = new Float32Array(N * 3), col = new Float32Array(N * 4), size = new Float32Array(N);
  const vel = new Float32Array(N * 3), life = new Float32Array(N), max = new Float32Array(N), grav = new Float32Array(N), grow = new Float32Array(N);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 4)); geo.setAttribute('size', new THREE.BufferAttribute(size, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { scale: { value: 400 } },
    vertexShader: 'attribute float size; attribute vec4 color; varying vec4 vC; uniform float scale; void main(){ vC=color; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=size*scale/max(1.0,-mv.z); gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'varying vec4 vC; void main(){ vec2 d=gl_PointCoord-0.5; float r=dot(d,d); if(r>0.25) discard; gl_FragColor=vec4(vC.rgb, vC.a*(1.0-r*4.0)); }',
  });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; scene.add(pts);
  let next = 0;
  for (let i = 0; i < N; i++) { life[i] = 0; col[i * 4 + 3] = 0; }
  return {
    mat,
    emit(x, y, z, vx, vy, vz, s, r, g, b, a, t, gr = 0, gw = 1.5) {
      const i = next; next = (next + 1) % N;
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; vel[i * 3] = vx; vel[i * 3 + 1] = vy; vel[i * 3 + 2] = vz;
      size[i] = s; col[i * 4] = r; col[i * 4 + 1] = g; col[i * 4 + 2] = b; col[i * 4 + 3] = a; life[i] = t; max[i] = t; grav[i] = gr; grow[i] = gw;
    },
    tick(dt) {
      for (let i = 0; i < N; i++) {
        if (life[i] <= 0) continue;
        life[i] -= dt;
        vel[i * 3 + 1] -= grav[i] * dt;
        pos[i * 3] += vel[i * 3] * dt; pos[i * 3 + 1] += vel[i * 3 + 1] * dt; pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
        size[i] += grow[i] * dt;
        if (life[i] <= 0) col[i * 4 + 3] = 0; else if (life[i] < max[i] * 0.5) col[i * 4 + 3] *= 0.97;
      }
      geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true; geo.attributes.size.needsUpdate = true;
    },
  };
})();

// ---------- state ----------
const S = {
  x: 0, z: 0, y: 0, h: 0, v: 0, steer: 0, dir: 1, ret: 0, engine: false, inCab: true, body: 0, payload: 0, dist: 0,
  pitch: 0, roll: 0, grade: 0, paused: false, t: 0, lesson: 0, step: 0, done: false, crashed: false, stopT: 10, wasMoving: false,
  view: 'cab', camDisp: false, vocab: false, walkA: 0.4, walkR: 16, walkDone: false, walkChecks: [], brakeTemp: 0, brakeDownT: 0,
  horn: { down: false, presses: [], group: null, last: null }, stopApproach: null, stopMeasure: null, startT: 0, auto: null,
  points: 0, loading: false, spotted: false, timerOn: false,
};
const ctl = { thr: 0, brake: 0, steer: 0, bodyUp: 0, bodyDown: 0 };
const MISTAKES = []; const cool = {};
const keys = new Set();
const look = { yaw: 0, pitch: 0, dragging: false };
let lesson = null;

// ---------- small helpers ----------
const toWorld = (lx, lz, x = S.x, z = S.z, h = S.h) => ({ x: x + lx * Math.cos(h) + lz * Math.sin(h), z: z - lx * Math.sin(h) + lz * Math.cos(h) });
const toLocal = (wx, wz, x = S.x, z = S.z, h = S.h) => { const dx = wx - x, dz = wz - z; return { x: dx * Math.cos(h) - dz * Math.sin(h), z: dx * Math.sin(h) + dz * Math.cos(h) }; };
const kmh = () => Math.abs(S.v) * KMH;
function say(text, sec = 3) { const m = $('msg'); m.innerHTML = text; m.hidden = false; msgT = sec; }
let msgT = 0, tipT = 0;
function tip(title, text, sec = 6) { const t = $('tip'); t.innerHTML = `<b>${title}</b>${text}`; t.hidden = false; tipT = sec; }
function mistake(key, title, why, cd = 10) {
  if (S.done || S.crashed) return false;
  if (cool[key] && S.t - cool[key] < cd) return false;
  cool[key] = S.t;
  S.points -= 1; MISTAKES.push({ key, title, why, t: S.t, x: Math.round(S.x), z: Math.round(S.z) });
  const mn = $('minus'); mn.style.transition = 'none'; mn.style.opacity = 1; requestAnimationFrame(() => { mn.style.transition = 'opacity 1.4s'; mn.style.opacity = 0; });
  if (!testMode()) tip('−1 · ' + title, why);
  beep(260, 0.25); vib('mistake');
  updTop();
  return true;
}
function updTop() {
  $('ptsChip').textContent = 'Points: ' + S.points; $('ptsChip').classList.toggle('bad', S.points < 0); $('ptsChip').title = MISTAKES.length + ' mistakes: tap to see them (M)';
  $('mistBtn').textContent = 'MISTAKES (' + MISTAKES.length + ')';
}

// ---------- physics: the truck ----------
const PHY = { P: 2.6e6, Fmax: 900e3, Fb: 1.4e6, mu: 0.35, rr: 0.02, ret: 700e3, retP: 4.5e6, retC: 24000, vmax: 64 / KMH, steerMax: 0.45 };
// h6: the retarder's pull grows with speed (each notch = retC newtons per m/s), so every notch HOLDS a speed on a hill:
// on the 9 % ramp, empty: notch 1 holds about 27 km/h; loaded (400 t): notch 4 holds about 17 km/h, notch 5 about 14.
const retForce = (level, sp) => level > 0 ? Math.min(PHY.ret, PHY.retP / Math.max(sp, 0.5), level * PHY.retC * sp) : 0;
const mass = () => (TRUCK.empty + S.payload) * 1000;
function sampleGround() {
  const fA = toWorld(0, TRUCK.frontAxle), rA = toWorld(0, TRUCK.rearAxle), L = toWorld(3.9, 0.7), R = toWorld(-3.9, 0.7);
  const hf = W.height(fA.x, fA.z), hr = W.height(rA.x, rA.z), hl = W.height(L.x, L.z), hR = W.height(R.x, R.z);
  return { hf, hr, hl, hR, y: (hf + hr) / 2 * 0.5 + (hl + hR) / 2 * 0.5 };
}
function stoppingDistance(v, grade, payload, retLevel) {      // m, from v (m/s), reaction 1.5 s, grade = + uphill in travel direction
  const m = (TRUCK.empty + payload) * 1000;
  const dec = Math.min(PHY.Fb / m, PHY.mu * G) + G * grade + G * PHY.rr + retForce(retLevel, v) * 0.5 / m;
  if (dec <= 0.05) return 999;
  return v * 1.5 + v * v / (2 * dec);
}
function physics(dt) {
  const m = mass();
  // steering follows the wheel slowly (hydraulic), and it can't turn much at speed
  const maxS = PHY.steerMax * (1 - clamp((Math.abs(S.v) - 6) / 20, 0, 0.6));
  S.steer += clamp(ctl.steer * maxS - S.steer, -0.5 * dt, 0.5 * dt);
  const g = sampleGround(); S.grade = (g.hf - g.hr) / TRUCK.wheelbase;
  const mdir = Math.abs(S.v) > 0.05 ? Math.sign(S.v) : S.dir;
  let F = 0;
  // drive (electric wheel motors): force limited, then power limited
  if (S.engine && ctl.thr > 0 && S.body < 0.05 && !S.loadBrake) {
    const sp = Math.abs(S.v);
    let f = Math.min(PHY.Fmax, 0.18 * m * G, PHY.P / Math.max(sp, 0.5)) * ctl.thr;
    if (S.dir > 0 && sp > PHY.vmax) f = 0;
    if (S.dir < 0 && sp > 12 / KMH) f = 0;                     // reverse is slow
    F += f * S.dir;
  }
  // gravity along the slope, rolling resistance
  F += -m * G * S.grade;
  const resist = m * G * PHY.rr + 40 * S.v * S.v;
  // retarder (engine / electric brake): only works while rolling
  const sp = Math.abs(S.v);
  const retF = S.engine ? retForce(S.ret, sp) : 0;
  // h6: hot service brakes fade (lose grip) above about 70 % heat
  const fade = 1 - 0.45 * clamp((S.brakeTemp - 70) / 30, 0, 1);
  const brakeF = ctl.brake * Math.min(PHY.Fb, PHY.mu * m * G) * fade;
  const stopping = resist + retF + brakeF;
  // hold: stopped, no throttle -> the truck stays put (brake lock) unless gravity beats the brakes
  if (S.loadBrake) S.v = 0;
  else if (sp < 0.15 && (ctl.thr === 0 || !S.engine) && Math.abs(m * G * S.grade) < Math.min(PHY.Fb, PHY.mu * m * G) * 0.95) S.v = 0;
  else {
    let a = F / m; const sv = Math.sign(S.v) || Math.sign(F) || 1;
    const before = S.v;
    S.v += a * dt; S.v -= sv * stopping / m * dt;
    if (before !== 0 && Math.sign(S.v) !== Math.sign(before) && Math.abs(F) < stopping) S.v = 0;
    else if (before === 0 && Math.abs(F) <= stopping) S.v = 0;
  }
  if (S.dir < 0 && S.v > 0.3 && ctl.thr > 0) S.v = Math.max(0, S.v - 2 * dt);
  // brake heat: service brakes going downhill get hot
  const down = -S.grade * mdir;
  // h6 BRAKE TEMP (0-100): heat = the braking power the service brakes soak up; they cool off faster the hotter they are.
  // Holding a loaded truck down the 9 % ramp on the brakes alone overheats them in well under a minute; one hard stop adds 20-30.
  S.brakeTemp = clamp(S.brakeTemp + brakeF * sp * 1.8e-6 * dt - (0.4 + S.brakeTemp * 0.02) * dt, 0, 100);
  // move (bicycle model around the rear axle)
  const yawRate = S.v * Math.tan(S.steer) / TRUCK.wheelbase;
  S.h = angWrap(S.h + yawRate * dt);
  S.x += Math.sin(S.h) * S.v * dt; S.z += Math.cos(S.h) * S.v * dt;
  S.dist += S.v * dt;
  const g2 = sampleGround();
  S.y = g2.y; S.pitch = Math.atan2(g2.hf - g2.hr, TRUCK.wheelbase); S.roll = Math.atan2(g2.hl - g2.hR, 7.8);
  // the dump body
  const bMax = 0.84, upR = 0.11, dnR = 0.14;
  if (ctl.bodyUp && S.engine) S.body = Math.min(bMax, S.body + upR * dt);
  else if (ctl.bodyDown) S.body = Math.max(0, S.body - dnR * dt);
  // rock slides out when the body is high enough
  if (S.body > 0.32 && S.payload > 0) {
    const out = Math.min(S.payload, (S.body - 0.25) * 140 * dt); S.payload -= out;
    const rp = toWorld(0, -9.5);
    for (let i = 0; i < 3; i++) PART.emit(rp.x + (Math.random() - 0.5) * 8, S.y + 3 + Math.random() * 2, rp.z + (Math.random() - 0.5) * 2, Math.sin(S.h) * -3, -2, Math.cos(S.h) * -3, 1.6, 0.42, 0.33, 0.26, 0.95, 1.6, 9, 0.4);
    dumpNoise(true);
  } else dumpNoise(false);
  return down;
}
// collisions with berms (soft stop), the crusher block, other vehicles
function footprint(x = S.x, z = S.z, h = S.h, hl = 7.5, hw = 4.75) {
  const pts = [];
  for (const [lx, lz] of [[hw, hl], [-hw, hl], [hw, -hl], [-hw, -hl], [0, hl], [0, -hl], [hw, 0], [-hw, 0], [hw, hl / 2], [-hw, hl / 2], [hw, -hl / 2], [-hw, -hl / 2]]) pts.push(toWorld(lx, lz, x, z, h));
  return pts;
}
function segDist(px, pz, b) {
  const vx = b.bx - b.ax, vz = b.bz - b.az, L2 = vx * vx + vz * vz || 1;
  let t = ((px - b.ax) * vx + (pz - b.az) * vz) / L2; t = clamp(t, 0, 1);
  return Math.hypot(px - (b.ax + vx * t), pz - (b.az + vz * t));
}
function nearBerms(r = 40) { return W.berms.filter(b => segDist(S.x, S.z, b) < r); }
function bermCheck() {
  const list = nearBerms(), fp = footprint();
  let minEdge = 99, hit = null, minBlock = 99, minDump = 99;
  for (const b of list) {
    const half = b.kind === 'block' ? 0.8 : 1.6;
    for (const p of fp) {
      const d = segDist(p.x, p.z, b) - half;
      if (b.kind === 'edge') minEdge = Math.min(minEdge, d);
      if (b.kind === 'block') minBlock = Math.min(minBlock, d);
      if (b.kind === 'dump' || b.kind === 'ready') minDump = Math.min(minDump, d);
      if (d < 0 && !hit) hit = b;
    }
  }
  return { minEdge, hit, minBlock, minDump };
}
function obbOverlap(a, b) {        // a, b = { x, z, h, hl, hw }
  const axes = [a.h, a.h + Math.PI / 2, b.h, b.h + Math.PI / 2];
  const corners = (o) => [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([sx, sz]) => toWorld(sx * o.hw, sz * o.hl, o.x, o.z, o.h));
  const ca = corners(a), cb = corners(b);
  for (const ang of axes) {
    const ax = Math.sin(ang), az = Math.cos(ang);
    const pa = ca.map(p => p.x * ax + p.z * az), pb = cb.map(p => p.x * ax + p.z * az);
    if (Math.max(...pa) < Math.min(...pb) || Math.max(...pb) < Math.min(...pa)) return false;
  }
  return true;
}
function crash(why, tipText) {
  if (S.crashed || S.done) return;
  S.crashed = true; S.v = 0;
  S.points -= 1; MISTAKES.push({ key: 'crash', title: why, why: tipText, t: S.t }); updTop();
  $('crashWhy').textContent = why; $('crashTip').textContent = tipText; $('crashCard').hidden = false;
  crashSound(); vib('crash');
}

// ---------- horn ----------
function hornDown() { if (S.horn.down) return; S.horn.down = true; S.horn.presses.push(S.t); hornSound(true); startAudio(); }
function hornUp() { S.horn.down = false; hornSound(false); }
function hornTick() {
  const p = S.horn.presses; if (!p.length || S.horn.down) return;
  if (S.t - p[p.length - 1] > 0.9) { S.horn.last = { n: p.length, t: S.t }; S.horn.presses = []; onHorn(S.horn.last.n); }
}
function lastHorn(n, within = 15) { return S.horn.last && S.horn.last.n === n && S.t - S.horn.last.t < within; }
function onHorn(n) {
  const c = hc(), what = n === c.fwd ? 'moving forward' : n === c.rev ? 'reversing' : n === c.stop ? 'stopping / parked' : 'not a signal';
  say(`Horn: ${n} ${n === 1 ? 'honk' : 'honks'} = <b>${what}</b>`, 2.5);
  if (lesson && lesson.onHorn) lesson.onHorn(n);
}

// ---------- the rules (mistakes) ----------
function rules(dt) {
  const sp = kmh(), moving = Math.abs(S.v) > 0.3;
  // starting to move: walk-around, horn signal, blind zone
  if (moving && !S.wasMoving && S.stopT > 1.2) {
    const c = hc(), need = S.v > 0 ? c.fwd : c.rev;
    if (lesson && lesson.walkRequired && !S.walkDone) mistake('walk', 'Moved without a walk-around', 'Before you move a haul truck, walk all the way around it on the ground and check it. People, pickups and damage can hide right beside it.', 600);
    // forward: after a long stop (parked, loading, waiting) · reverse: every time
    if (!(lesson && lesson.noHorn) && (S.v < 0 || S.stopT > 8) && !lastHorn(need, 15)) mistake('horn' + need, `No horn signal before ${S.v > 0 ? 'moving forward' : 'reversing'}`, `Sound the horn ${need} ${need === 1 ? 'time' : 'times'} (H) and wait a moment before you ${S.v > 0 ? 'move forward' : 'back up'}. Horn code here: ${c.name}.`, 2);
    const who = inBlind(S.v > 0 ? ['front', 'right'] : ['rear', 'right']);
    if (who) mistake('blindStart', 'Started moving with someone in your blind zone', `There was a ${who} in your blind zone. Check the camera display (C) and wait until they are clear before you move.`, 5);
  }
  if (moving) S.stopT = 0; else S.stopT += dt;
  S.wasMoving = moving;
  // speeding (signed limits; lower when going down a ramp)
  const lim = limitNow();
  if (sp > lim + 3) { S.speedT = (S.speedT || 0) + dt; if (S.speedT > 1.5) mistake('speed', `Speeding: ${Math.round(sp)} km/h in a ${lim} zone`, `Slow down. A 260 t truck needs a long way to stop. ${S.payload > 50 ? 'Loaded, it needs even longer.' : ''} Use the retarder (E) on hills.`, 10); }
  else S.speedT = 0;
  // service brake used downhill instead of the retarder
  const down = -S.grade * (Math.sign(S.v) || 1);
  if (ctl.brake > 0.3 && down > 0.04 && Math.abs(S.v) > 2) { S.brakeDownT += dt; if (S.brakeDownT > 2.5) { S.brakeDownT = 0; mistake('brakeDown', 'Rode the service brakes downhill', `Going down a ramp, hold your speed with the RETARDER lever (E = more, Q = less). Use the notch marked SET (${retAdvice().rec} here). The service brakes get hot and fade: save them for the final stop.`, 12); } }
  else S.brakeDownT = Math.max(0, S.brakeDownT - dt * 0.08);
  // h6: overheated service brakes (BRAKE TEMP gauge in the red)
  if (S.brakeTemp > 88 && !S.brakeHot) { S.brakeHot = true; mistake('brakeHot', 'Overheated the service brakes', 'The BRAKE TEMP gauge went into the red: hot brakes fade and stop less. Downhill, let the RETARDER hold your speed (use the notch marked SET) and keep the brakes for the final stop. They cool off when you stop using them.', 20); }
  if (S.brakeTemp < 60) S.brakeHot = false;
  // berms and edges
  const bc = bermCheck(); S.bc = bc;
  if (bc.hit) {
    if (bc.hit.kind === 'block') { if (Math.abs(S.v) * KMH > 4) mistake('blockHard', 'Hit the stop block too hard', 'Back up slowly and stop gently just as the rear tires touch the stop block. It is a guide, not a wall.', 5); }
    else if (bc.hit.kind === 'edge') mistake('bermHit', 'Hit the safety berm', 'The berm is there to warn you, not to stop a 260 t truck. Keep your truck in your lane, away from the edge.', 6);
    else if (Math.abs(S.v) * KMH > 4) mistake('dumpBermHard', 'Hit the berm too hard', 'Back up slowly and stop just before the berm.', 5);
    // push back out
    const back = Math.sign(S.v) || S.dir; S.x -= Math.sin(S.h) * back * 0.3; S.z -= Math.cos(S.h) * back * 0.3; S.v = 0;
  } else if (bc.minEdge < 2.0 && Math.abs(S.v) > 0.5) mistake('bermClose', 'Too close to the edge berm', 'Keep at least 3 m between your tires and the berm. Edges can crumble under 660 t. The right side is hard to see: use the camera display (C).', 12);
  // tipping over the edge: a bench face
  if (Math.abs(S.pitch) > 0.42 || Math.abs(S.roll) > 0.3) S.edgeWhy = { x: S.x, z: S.z, p: S.pitch, r: S.roll };
  if (Math.abs(S.pitch) > 0.42 || Math.abs(S.roll) > 0.3) crash('The truck tipped over on a steep slope.', 'Stay on the haul roads. Berms mark the edges, and the pit walls and bench faces are far too steep for a haul truck.');
  // stop signs at the 4-way stop (J)
  const f = toWorld(0, 7.5), dJ = Math.hypot(f.x - W.J.x, f.z - W.J.z), dC = Math.hypot(S.x - W.J.x, S.z - W.J.z);
  if (dC > 70) S.stopApproach = null;
  else if (!S.stopApproach && dJ > 24 && dJ < 60 && Math.hypot(f.x - W.J.x, f.z - W.J.z) < dC) S.stopApproach = { stopped: false };
  if (S.stopApproach) {
    if (dJ > 17 && !moving) S.stopApproach.stopped = true;
    if (dJ < 17 && !S.stopApproach.done) { S.stopApproach.done = true; if (!S.stopApproach.stopped) mistake('stopSign', 'Did not stop at the stop sign', 'Come to a full stop (0 km/h) before the stop sign at every intersection, even in a haul truck. Look both ways for haul trucks and light vehicles.', 3); }
  }
  // following too close (keep 4 truck lengths = 60 m)
  S.gap = null;
  for (const o of others.trucks) {
    const l = toLocal(o.x, o.z); if (l.z < 5 || Math.abs(l.x) > 9) continue;
    const hd = Math.abs(angWrap(o.h - S.h)); if (hd > 0.8) continue;
    const gap = (l.z - 15) / 15; if (S.gap === null || gap < S.gap) S.gap = gap;
  }
  if (S.gap !== null && S.gap < 4 && S.v > 10 / KMH) { S.followT = (S.followT || 0) + dt; if (S.followT > 2.5) mistake('follow', 'Following too close', `Keep at least 4 truck lengths (60 m) behind the truck ahead. You had ${Math.max(0, S.gap).toFixed(1)}. You need that room to stop.`, 15); }
  else S.followT = 0;
  // keep right (two-way haul roads)
  const nr = W.nearRoad(S.x, S.z);
  if (nr && nr.ad < nr.road.hw && sp > 8 && !W.zones.some(zn => Math.hypot(S.x - zn.x, S.z - zn.z) < zn.r) && dC > 45) {
    const along = Math.sin(S.h) * nr.dirx + Math.cos(S.h) * nr.dirz, side = along >= 0 ? nr.d : -nr.d;
    if (side < -1.5) { S.leftT = (S.leftT || 0) + dt; if (S.leftT > 3) mistake('keepRight', 'On the wrong side of the haul road', 'This mine keeps RIGHT (the signs say so). Stay in the right lane so the trucks coming the other way have room.', 15); }
    else S.leftT = 0;
  }
  // the dump body
  if (ctl.bodyUp && S.body > 0.02 && S.body < 0.1) {
    if (moving) mistake('bodyMoving', 'Raised the body while moving', 'Stop first. Raising the dump body while moving can tip the truck or hit power lines.', 8);
    else if (!atDumpPoint()) mistake('bodyAway', 'Raised the body away from the stop block / berm', 'Back up until your rear tires are right at the stop block (crusher) or the dump berm, then raise the body (U).', 8);
  }
  if (S.body > 0.12 && Math.abs(S.v) > 1) mistake('bodyUp', 'Drove with the body up', 'Lower the dump body all the way (J) before you drive away.', 8);
  // moving while the shovel is loading
  if (S.loading && Math.abs(S.v) > 0.3) mistake('loadMove', 'Moved while being loaded', 'Stay stopped until the shovel operator honks to say you are loaded.', 10);
  // collisions
  const me = { x: S.x, z: S.z, h: S.h, hl: 7.5, hw: 4.75 };
  for (const o of others.lvs) if (obbOverlap(me, { x: o.x, z: o.z, h: o.h, hl: 2.8, hw: 1.0 })) crash('You ran over a light vehicle (pickup).', 'From 7 m up, a pickup in front or on the right can be completely hidden. Use the camera display (C) and the horn signals, and never move until the area is clear.');
  for (const o of others.people) if (o.visible !== false && obbOverlap(me, { x: o.x, z: o.z, h: 0, hl: 0.4, hw: 0.4 })) crash('You hit a person on foot.', 'People on foot near a haul truck are almost impossible to see from the cab. Check the camera display, sound the horn and wait until they have moved to a safe place.');
  for (const o of others.trucks) if (obbOverlap(me, { x: o.x, z: o.z, h: o.h, hl: 7.5, hw: 4.75 })) crash('You hit another haul truck.', 'Keep 4 truck lengths back, stop at stop signs and keep right.');
  for (const m of others.parked) if (obbOverlap(me, { x: m.position.x, z: m.position.z, h: m.rotation.y, hl: 7.5, hw: 4.75 })) crash('You hit a parked haul truck.', 'Go slowly at the ready line and use the camera display (C) to see beside and behind you.');
  if (others.water && obbOverlap(me, { x: others.water.x, z: others.water.z, h: others.water.h, hl: 5.6, hw: 3.6 })) crash('You hit the water truck.', 'The water truck is slow. Stay back, keep right and pass only where it is safe.');
  if (obbOverlap(me, { x: W.SHOVEL.x, z: W.SHOVEL.z, h: 0, hl: 8, hw: 7 })) crash('You hit the shovel.', 'Back up slowly to the yellow spot marker beside the shovel. Use the rear camera.');
}
function limitNow() {
  const z = W.zones.find(zn => Math.hypot(S.x - zn.x, S.z - zn.z) < zn.r);
  if (z) return z.lim;
  const nr = W.nearRoad(S.x, S.z);
  let lim = nr && nr.ad < nr.road.hw + 6 ? nr.lim : 40;
  if (nr && nr.road.id === 'C' && Math.abs(nr.y + 30) < 0.6 && nr.s > W.RAMP_TOP_S + 100) lim = 20;     // the switchback
  const down = -S.grade * (Math.sign(S.v) || S.dir);
  if (down > 0.04) lim = Math.min(lim, S.payload > 50 ? 20 : 30);
  return lim;
}
// h6 RETARDER GUIDE (Rory, Dec 4 2026): "it's not clear how much I should use and when I should use it. I guess it's related to the
// grade of the road, and you don't want to use your brakes too much. You want to use your engine retardation."
// rec = the retarder notch that holds this truck (empty or loaded) at the safe speed on this grade; one more if you're too fast.
function retAdvice() {
  const dirN = Math.sign(S.v) || S.dir, down = -S.grade * dirN, m = mass(), safe = limitNow(), sp = kmh();
  const loaded = S.payload > 50, vSafe = Math.max(safe, 5) / KMH;
  // the smallest notch that holds the truck a little under the safe speed (see retForce); one more if you're already too fast
  const vWant = Math.max(3, (safe - 2) / KMH);
  let rec = 0;
  if (down >= 0.02) { rec = 5; for (let n = 1; n <= 5; n++) { const v = vWant, need = m * G * (down - PHY.rr) - 40 * v * v; if (retForce(n, v) >= need) { rec = n; break; } } }
  if (down >= 0.02 && sp > safe + 3) rec = Math.min(5, rec + 1);
  void vSafe;
  const pct = Math.round(Math.abs(S.grade) * 100);
  const kind = down >= 0.02 ? 'down' : down <= -0.02 ? 'up' : 'flat';
  return { rec, safe, sp, pct, kind, loaded, over: sp > safe + 1 };
}
function inBlind(which) {
  const list = [...others.lvs.map(o => ({ o, name: 'light vehicle (pickup)' })), ...others.people.filter(p => p.visible !== false).map(o => ({ o, name: 'person on foot' }))];
  for (const { o, name } of list) {
    const l = toLocal(o.x, o.z);
    for (const b of blindZones()) if (which.includes(b.name) && l.x > b.x0 - 1 && l.x < b.x1 + 1 && l.z > b.z0 - 1 && l.z < b.z1 + 1) return name;
  }
  return null;
}
function atDumpPoint() {
  const bc = S.bc || bermCheck();
  return bc.minBlock < 2.5 || bc.minDump < 3.0;
}

// ---------- the shovel loads the truck in passes ----------
// h6: where the truck is compared with the loading bay. along > 0: the bay's centre is AHEAD of the truck's centre (pull forward),
// along < 0: back up. side > 0: the bay is to your LEFT (+x = left in truck coordinates). ang: how far the truck is turned off.
function spotInfo() {
  const l = toLocal(SPOT.x, SPOT.z), ang = angWrap(S.h - SPOT.h);
  return { along: l.z, side: l.x, ang, d: Math.hypot(S.x - SPOT.x, S.z - SPOT.z),
    ok: Math.abs(l.z) < SPOT_TOL.along && Math.abs(l.x) < SPOT_TOL.side && Math.abs(ang) < SPOT_TOL.ang };
}
function onSpot() { return spotInfo().ok; }
function spotted() { return onSpot() && Math.abs(S.v) < 0.1; }
// h6: the LOAD BRAKE (B, or the LOAD BRAKE button): holds the truck still while it is loaded (and while dumping, if you like).
// Rory: "I don't know how you initiate the loading sequence." On the spot + stopped + LOAD BRAKE on = the shovel starts loading.
function setLoadBrake(on) {
  if (on === undefined) on = !S.loadBrake;
  if (on && !S.engine) { say('Start the engine first.', 2); return; }
  if (on && !stopped()) { say('Stop first, then set the LOAD BRAKE.', 2); return; }
  if (!on && S.loading) mistake('loadRelease', 'Released the load brake while being loaded', 'Keep the LOAD BRAKE on until the shovel has finished and honked once. Then release it and drive away.', 10);
  S.loadBrake = on; ctl.thr = 0;
  say(on ? 'LOAD BRAKE ON: the truck is held still.' : 'LOAD BRAKE OFF: you can drive.', 1.6);
  updButtons();
}
function shovelTick(dt) {
  const u = SH;
  if (u.state === 'idle') {
    u.swing = lerp(u.swing, 0, dt); poseShovel(shovel, u.swing, 0.5, 0.15, false);
    // h6: any lesson (or KEEP DRIVING), not only lessons 4 and 9: on the spot, stopped, LOAD BRAKE on, not already loaded
    if (spotted() && S.loadBrake && S.payload < 300 && !S.crashed) { u.wait = (u.wait || 0) + dt; if (u.wait > 0.8) { u.state = 'dig'; u.t = 0; u.pass = 0; S.loading = true; u.honked = false; say('LOAD BRAKE on, on the spot: <b>the shovel starts loading you.</b> Stay stopped.', 3); } }
    else u.wait = 0;
    return;
  }
  if (u.state === 'pause') { if (spotted() && S.loadBrake) { u.state = 'dig'; u.t = 0; say('Loading again.', 1.5); } return; }
  if ((!spotted() || !S.loadBrake) && u.state !== 'done') { u.state = 'pause'; say('The shovel stopped: <b>stop on the spot with the LOAD BRAKE on</b> to finish loading.', 3); return; }
  u.t += dt;
  const T = [1.6, 2.2, 1.2, 2.0]; // dig, swing over, dump, swing back
  if (u.state === 'dig') { const k = clamp(u.t / T[0], 0, 1); poseShovel(shovel, 0, 0.6 + 0.4 * k, 0.05 + 0.2 * k, k > 0.6); if (u.t > T[0]) { u.state = 'swing'; u.t = 0; } }
  else if (u.state === 'swing') { const k = clamp(u.t / T[1], 0, 1), e = k * k * (3 - 2 * k); u.swing = u.swingT * e; poseShovel(shovel, u.swing, lerp(1, 0.35, e), lerp(0.25, 1, e), true); if (u.t > T[1]) { u.state = 'dump'; u.t = 0; u.add = 95 + Math.random() * 10; } }
  else if (u.state === 'dump') {
    poseShovel(shovel, u.swingT, 0.35, 1, u.t < 0.3);
    const add = u.add / T[2] * dt; S.payload = Math.min(TRUCK.payloadMax * 1.1, S.payload + add);
    const bp = toWorld(0, -1.8);
    for (let i = 0; i < 4; i++) PART.emit(bp.x + (Math.random() - 0.5) * 5, W.SHOVEL.y + 15 + Math.random() * 2, bp.z + (Math.random() - 0.5) * 5, 0, -4, 0, 1.8, 0.42, 0.33, 0.26, 1, 0.9, 12, 0.3);
    dumpNoise(true);
    if (u.t > T[2]) { u.state = 'back'; u.t = 0; u.pass++; dumpNoise(false); say(`Pass ${u.pass} of ${u.passes} · payload ${Math.round(S.payload)} t`, 2); vib('bump'); }
  } else if (u.state === 'back') {
    const k = clamp(u.t / T[3], 0, 1), e = k * k * (3 - 2 * k); u.swing = u.swingT * (1 - e); poseShovel(shovel, u.swing, lerp(0.35, 0.6, e), lerp(1, 0.1, e), false);
    if (u.t > T[3]) { if (u.pass >= u.passes) { u.state = 'done'; u.t = 0; } else { u.state = 'dig'; u.t = 0; } }
  } else if (u.state === 'done') {
    if (!u.honked) { u.honked = true; S.loading = false; shovelHorn(); say('The shovel operator honked once: <b>you are loaded.</b> Release the LOAD BRAKE (B), then go.', 5); }
    if (Math.hypot(S.x - SPOT.x, S.z - SPOT.z) > 20) u.state = 'idle';
  }
}

// ---------- other vehicles: haul trucks, the light vehicle, the water truck (they follow loops) ----------
function lanePts(roadId, s0, s1, off) {
  const r = W.roads.find(q => q.id === roadId), out = [], step = s1 > s0 ? 6 : -6;
  for (let s = s0; step > 0 ? s <= s1 : s >= s1; s += step) {
    const p = atS(r, s), dir = step > 0 ? 1 : -1;
    out.push({ x: p.x + -p.dz * dir * off, z: p.z + p.dx * dir * off, tag: null });
  }
  return out;
}
function atS(r, s) {
  s = clamp(s, 0, r.len); let i = 0; while (i < r.pts.length - 2 && r.pts[i + 1].s < s) i++;
  const a = r.pts[i], b = r.pts[i + 1], t = (s - a.s) / ((b.s - a.s) || 1), L = Math.hypot(b.x - a.x, b.z - a.z) || 1;
  // right of travel along +s: (-dz, dx)
  return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, y: a.y + (b.y - a.y) * t, dx: (b.x - a.x) / L, dz: (b.z - a.z) / L };
}
function circlePts(cx, cz, r, a0, a1, n, tag) { const out = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; out.push({ x: cx + r * Math.cos(a), z: cz + r * Math.sin(a), tag: i === Math.round(n / 2) ? tag : null }); } return out; }
function loopFrom(parts) {
  const pts = parts.flat(); let s = 0;
  for (let i = 0; i < pts.length; i++) { if (i) s += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z); pts[i].s = s; }
  const last = pts[pts.length - 1], first = pts[0];
  return { pts, len: s + Math.hypot(first.x - last.x, first.z - last.z) };
}
let haulLoop = null, lvLoop = null, waterLoop = null;
function buildLoops() {
  const C = W.roads.find(r => r.id === 'C'), D = W.roads.find(r => r.id === 'D'), A = W.roads.find(r => r.id === 'A'), B = W.roads.find(r => r.id === 'B');
  const L = W.LANE;
  // haul trucks: dump top -> D west -> J -> C down -> excavator loop -> C up -> J -> D east -> dump loop
  haulLoop = loopFrom([
    lanePts('D', D.len - 8, 24, L),
    lanePts('C', 24, C.len - 4, L),
    circlePts(W.EXC.x + 35, W.EXC.z - 30, 34, -0.2, Math.PI * 1.6, 24, 'load'),
    lanePts('C', C.len - 4, 24, L),
    lanePts('D', 24, D.len - 8, L),
    circlePts(560, -420, 26, -Math.PI / 2, Math.PI * 1.5, 24, 'dump'),
  ]);
  // light vehicle: ready line road -> J -> crusher road and back
  lvLoop = loopFrom([lanePts('A', 6, A.len - 24, L), lanePts('D', 24, 290, L), circlePts(300, -420, 14, -Math.PI / 2, Math.PI * 0.5, 12, null), lanePts('D', 290, 24, L), lanePts('A', A.len - 24, 6, L), circlePts(-372, -420, 14, Math.PI / 2, Math.PI * 1.5, 12, null)]);
  void B;
  waterLoop = loopFrom([lanePts('D', 30, 320, L), circlePts(330, -420, 16, -Math.PI / 2, Math.PI * 1.5, 12, null), lanePts('D', 320, 30, L), circlePts(30, -420, 16, Math.PI / 2, Math.PI * 2.5, 12, null)]);
}
function loopAt(loop, s) {
  s = ((s % loop.len) + loop.len) % loop.len; const p = loop.pts;
  let lo = 0, hi = p.length - 1; while (lo < hi - 1) { const m = (lo + hi) >> 1; if (p[m].s <= s) lo = m; else hi = m; }
  const a = p[lo], b = lo + 1 < p.length ? p[lo + 1] : p[0], segL = (lo + 1 < p.length ? b.s : loop.len) - a.s, t = segL > 0 ? (s - a.s) / segL : 0;
  return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, h: Math.atan2(b.x - a.x, b.z - a.z), tag: a.tag, i: lo };
}
function spawnTraffic(opts) {
  for (const o of [...others.trucks, ...others.lvs]) if (o.m) scene.remove(o.m);
  if (others.water) scene.remove(others.water.m);
  for (const p of others.people) scene.remove(p.m);
  others.trucks = []; others.lvs = []; others.people = []; others.water = null;
  if (!haulLoop) buildLoops();
  const nums = ['108', '115', '121', '127'];
  (opts.trucks || []).forEach((s, i) => {
    const m = makeHaulTruck({ number: nums[i % 4] }); m.rotation.order = 'YXZ'; scene.add(m);
    const sl = haulLoop.pts.find(q => q.tag === 'load').s, sd = haulLoop.pts.find(q => q.tag === 'dump').s;
    others.trucks.push({ m, s, v: 0, payload: s > sl + 5 && s < sd - 5 ? 380 : 0, wait: 0, body: 0, kind: 'haul', loop: haulLoop, stopDone: false });
  });
  if (opts.lv) { const m = makePickup(); scene.add(m); others.lvs.push({ m, s: opts.lv, v: 0, loop: lvLoop, kind: 'lv', wait: 0 }); }
  if (opts.water) { const m = makeWaterTruck(); m.rotation.order = 'YXZ'; scene.add(m); others.water = { m, s: opts.water, v: 0, loop: waterLoop, kind: 'water', wait: 0 }; }
  for (const o of [...others.trucks, ...others.lvs, ...(others.water ? [others.water] : [])]) placeLoop(o);
}
function placeLoop(o) {
  const p = loopAt(o.loop, o.s), q = loopAt(o.loop, o.s + 4);
  o.x = p.x; o.z = p.z; o.h = Math.atan2(q.x - p.x, q.z - p.z) || p.h; o.tag = p.tag;
  const L = o.kind === 'lv' ? 2.5 : 3.5, f = { x: o.x + Math.sin(o.h) * L, z: o.z + Math.cos(o.h) * L }, r = { x: o.x - Math.sin(o.h) * L, z: o.z - Math.cos(o.h) * L };
  const hf = W.height(f.x, f.z), hr = W.height(r.x, r.z);
  o.m.position.set(o.x, (hf + hr) / 2, o.z); o.m.rotation.y = o.h; o.m.rotation.x = -Math.atan2(hf - hr, 2 * L);
}
function trafficTick(dt) {
  const all = [...others.trucks, ...others.lvs.filter(o => o.loop), ...(others.water ? [others.water] : [])];
  for (const o of all) {
    const p = loopAt(o.loop, o.s + 30);
    const nr = W.nearRoad(o.x, o.z), zone = W.zones.find(zn => Math.hypot(o.x - zn.x, o.z - zn.z) < zn.r);
    let target = o.kind === 'lv' ? 40 : o.kind === 'water' ? 18 : 38;
    if (zone) target = Math.min(target, 14);
    if (o.kind === 'haul') {
      const grade = (W.height(p.x, p.z) - W.height(o.x, o.z)) / 30;
      if (grade > 0.03) target = Math.min(target, o.payload > 50 ? 11 : 24);
      if (grade < -0.03) target = Math.min(target, o.payload > 50 ? 18 : 26);
    }
    if (nr && nr.road.id === 'C' && Math.abs(nr.y + 30) < 1) target = Math.min(target, 18);
    // stop at the 4-way stop, and wait while the player is in the intersection
    const dJ = Math.hypot(o.x - W.J.x, o.z - W.J.z), nextJ = Math.hypot(p.x - W.J.x, p.z - W.J.z);
    if (dJ > 45) o.stopDone = false;
    if (!o.stopDone && dJ < 80 && nextJ < dJ) target = Math.min(target, Math.max(0, dJ - 27) * 1.1);
    if (!o.stopDone && dJ < 34 && nextJ < dJ) { if (o.v < 0.2) { o.wait += dt; if (o.wait > 2 && Math.hypot(S.x - W.J.x, S.z - W.J.z) > 30) { o.stopDone = true; o.wait = 0; } } }
    // jobs: loading at the excavator, dumping at the waste dump
    if (o.kind === 'haul' && o.tag === 'load' && o.payload < 50) { target = 0; if (o.v < 0.2) { o.wait += dt; if (o.wait > 14) { o.payload = 380; o.wait = 0; } } }
    if (o.kind === 'haul' && o.tag === 'dump' && o.payload > 50) { target = 0; if (o.v < 0.2) { o.wait += dt; o.body = Math.min(0.8, o.wait * 0.15); if (o.wait > 6) o.payload = 0; } }
    if (o.kind === 'haul' && o.payload < 50 && o.body > 0) { o.body = Math.max(0, o.body - dt * 0.2); if (o.body > 0) target = 0; else o.wait = 0; }
    // don't run into the player or the vehicle ahead
    const ahead = (x, z, len) => { const l = toLocal(x, z, o.x, o.z, o.h); return l.z > 0 && l.z < len && Math.abs(l.x) < 9; };
    if (ahead(S.x, S.z, o.kind === 'lv' ? 30 : 45)) target = 0;
    for (const q of all) if (q !== o && ahead(q.x, q.z, q.kind === 'lv' || o.kind === 'lv' ? 25 : 55)) target = 0;
    const tv = target / KMH, acc = o.kind === 'lv' ? 2.5 : 0.7, dec = o.kind === 'lv' ? 5 : 2.2;
    o.v = o.v < tv ? Math.min(tv, o.v + acc * dt) : Math.max(tv, o.v - dec * dt);
    o.s += o.v * dt;
    placeLoop(o);
    if (o.m.userData.wheels) poseTruck(o.m, 0, o.s, o.body || 0, (o.payload || 0) / 400);
    // dust behind moving trucks, spray from the water truck
    if (o.v > 3 && Math.random() < (lowGfx() ? 0.25 : 0.5)) {
      const b = toWorld(0, o.kind === 'lv' ? -3 : -8, o.x, o.z, o.h), y = W.height(b.x, b.z);
      if (o.kind === 'water') for (let i = 0; i < 3; i++) PART.emit(b.x + (Math.random() - 0.5) * 6, y + 1.5, b.z, Math.cos(o.h) * (Math.random() - 0.5) * 8, 1, -Math.sin(o.h) * (Math.random() - 0.5) * 8, 0.6, 0.85, 0.9, 1, 0.6, 1.0, 6, 0.6);
      else PART.emit(b.x + (Math.random() - 0.5) * 6, y + 0.8, b.z, (Math.random() - 0.5) * 2, 0.8, (Math.random() - 0.5) * 2, 2, 0.72, 0.62, 0.5, 0.35, 3, 0, 2.5);
    }
  }
  // scripted things (people, parked pickups) are moved by the lessons
  for (const p of others.people) { p.m.position.set(p.x, W.height(p.x, p.z), p.z); p.m.rotation.y = p.h || 0; p.m.visible = p.visible !== false; }
  for (const o of others.lvs) if (!o.loop) { o.m.position.set(o.x, W.height(o.x, o.z), o.z); o.m.rotation.y = o.h; }
}
function addParkedLV(x, z, h) { const m = makePickup(); scene.add(m); const o = { m, x, z, h, kind: 'lv', loop: null }; others.lvs.push(o); return o; }
function addPerson(x, z, h) { const m = makePerson(); scene.add(m); const o = { m, x, z, h, visible: true }; others.people.push(o); return o; }
function addParkedTruck(x, z, h, num) { const m = makeHaulTruck({ number: num }); m.position.set(x, W.height(x, z), z); m.rotation.y = h; scene.add(m); others.parked.push(m); poseTruck(m, 0, 0, 0, 0); return m; }
others.parked = [];

// ---------- lessons ----------
const READY = W.READY;
const C_ROAD = () => W.roads.find(r => r.id === 'C');
const near = (x, z, r) => Math.hypot(S.x - x, S.z - z) < r;
const stopped = () => Math.abs(S.v) < 0.05;
const headingTo = (h, tol = 0.35) => Math.abs(angWrap(S.h - h)) < tol;
const WALK_CHECKS = [
  { a: 0, name: 'Front: lights, bumper, stairway', fact: 'The stairway has about 20 steps. The cab door is about as high as the roof of a two-storey house.' },
  { a: 0.85, name: 'Left front tire', fact: 'Each tire is about 4 m tall (a basketball hoop is 3 m) and weighs about 5 t, as much as 3 cars.' },
  { a: 2.1, name: 'Left rear tires (duals)', fact: 'The back has 4 tires, two on each side ("duals"), because they carry most of the 400 t load.' },
  { a: Math.PI, name: 'Back: dump body and tail', fact: 'The dump body holds about 400 t of rock: about 250 cars, or 33 school buses.' },
  { a: 4.2, name: 'Right rear tires and hoist cylinders', fact: 'The hoist cylinders push the front of the body up so the rock slides out the back.' },
  { a: 5.45, name: 'Right front tire and retarder grids', fact: 'The retarder grids turn the truck\'s motion into heat when it brakes with its motors going downhill.' },
];
function stdStart(o) {
  Object.assign(S, { x: o.x, z: o.z, h: o.h, v: 0, steer: 0, dir: 1, ret: o.ret || 0, engine: o.engine !== false, inCab: o.inCab !== false, body: 0, payload: o.payload || 0,
    dist: 0, walkDone: !!o.walkDone, walkChecks: [], view: o.view || 'cab', walkA: o.walkA ?? 0.4, walkR: 16, brakeTemp: 0, brakeDownT: 0, stopT: 10, wasMoving: false, loading: false, loadBrake: false, brakeHot: false, done: false, crashed: false, stopApproach: null });
  const g = sampleGround(); S.y = g.y;
}
function roadPose(id, s, side, reverse) {        // a pose on road id at distance s, in the right lane for the travel direction
  const r = W.roads.find(q => q.id === id), p = atS(r, s), d = reverse ? -1 : 1;
  return { x: p.x + -p.dz * d * W.LANE * side, z: p.z + p.dx * d * W.LANE * side, h: Math.atan2(p.dx * d, p.dz * d) };
}
const LESSONS = [
  null,
  { id: 1, title: 'Walk-around: how big is it?', time: '10 min', noHorn: true,
    info: 'Walk all the way around the truck at ground level. Next to it: a pickup and a person, for scale. Then a quick quiz on the parts.',
    setup() { stdStart({ x: READY.x + 20, z: READY.z + 50, h: Math.PI / 2, engine: false, inCab: false, view: 'walk', walkA: 0.55 }); addParkedLV(S.x + 4, S.z - 12, Math.PI / 2 + 0.1); addPerson(S.x + 9.5, S.z - 6, -Math.PI / 2); },
    steps: [
      { goal: 'Walk all the way around the truck (<b>A</b> / <b>D</b>, or ◀ ▶). Stop at each of the 6 check points. Look up: you are 1.7 m tall.', check: () => S.walkChecks.length >= 6 },
      { goal: 'Quiz: name the parts.', enter: () => quiz(QUIZ1), check: () => S.quizDone },
    ] },
  { id: 2, title: 'Start-up, horn signals and the ready line', time: '15 min', walkRequired: true,
    info: 'At the ready line: walk-around, climb the stairway, horn and start, pull out, back into your spot, park.',
    setup() { stdStart({ x: READY.x - 26, z: READY.z, h: Math.PI / 2, engine: false, inCab: false, view: 'walk', walkA: 0.3 }); addParkedTruck(READY.x - 26, READY.z - 16, Math.PI / 2, '108'); addParkedTruck(READY.x - 26, READY.z + 16, Math.PI / 2, '115'); },
    steps: [
      { goal: 'Do the walk-around: walk all the way round the truck (<b>A</b> / <b>D</b>) and pass all 6 check points.', check: () => S.walkDone },
      { goal: 'Climb the stairway into the cab: press <b>Enter</b> (or <b>CLIMB IN</b>).', check: () => S.inCab },
      { goal: () => `Sound the horn <b>${hc().fwd === 1 ? 'once' : hc().fwd + ' times'}</b> (H), then start the engine (<b>Enter</b> or <b>START ENGINE</b>).`, check: () => S.engine },
      { goal: () => `Horn <b>${hc().fwd}×</b> (moving forward), then drive forward out of your spot to the green ring. Stop in it.`, target: { x: READY.x + 18, z: READY.z }, check: () => near(READY.x + 18, READY.z, 7) && stopped() },
      { goal: () => `Shift to reverse (<b>R</b>), horn <b>${hc().rev}×</b> (reversing), and back into your spot between the lines. Stop before the berm. The camera display (<b>C</b>) shows what's behind you.`, target: { x: READY.x - 26, z: READY.z }, check: () => near(READY.x - 26, READY.z, 3.5) && headingTo(Math.PI / 2, 0.25) && stopped() },
      { goal: () => `Parked. Horn <b>${hc().stop}×</b> (stopping / parked), then stop the engine (<b>Enter</b>).`, check: () => !S.engine && S.parkHorn },
    ],
    onHorn(n) { if (S.step === 5 && n === hc().stop) S.parkHorn = true; },
    engineCheck(on) { if (on && !lastHorn(hc().fwd, 20)) mistake('hornStart', 'No horn before starting the engine', `Sound the horn ${hc().fwd === 1 ? 'once' : hc().fwd + ' times'} and wait a moment before you start the engine, so anyone near the truck knows it is about to start.`, 5); } },
  { id: 3, title: 'Driving and stopping (empty, on the flat)', time: '10 min',
    info: 'Feel how heavy it is. Speed up to 40 km/h, stop when the sign says BRAKE, and see how far a 260 t truck goes before it stops. Then a full stop at the stop sign.',
    setup() { const p = roadPose('A', 4, 1); stdStart({ x: p.x, z: p.z, h: p.h }); S.stopMeasure = null; },
    steps: [
      { goal: () => `Horn <b>${hc().fwd}×</b>, then drive forward (<b>W</b>). Speed up to <b>40 km/h</b> on the haul road (limit 50). Stay in the right lane.`, check: () => kmh() >= 38 },
      { goal: 'Keep 40 km/h. When <b>BRAKE NOW!</b> shows, brake hard (<b>S</b>) and stop.', enter: () => { S.brakeAt = S.x + 25; }, check: () => brakeTest() },
      { goal: () => `${S.brakeResult || ''} Now horn <b>${hc().fwd}×</b>, drive on and make a full stop at the stop sign at the intersection.`, target: { x: W.J.x - 24, z: W.J.z + W.LANE }, check: () => S.stopApproach && S.stopApproach.stopped && near(W.J.x - 30, W.J.z + W.LANE, 12) },
    ] },
  { id: 4, title: 'Spotting and loading under the shovel', time: '10 min',
    info: 'Back into the yellow LOADING BAY beside the shovel, stop, set the LOAD BRAKE: the shovel loads you in 4 passes. Watch the payload, then leave when the operator honks once.',
    setup() { stdStart({ x: SPOT.x, z: SPOT.z - 95, h: Math.PI }); S.dir = 1; },
    steps: [
      { goal: () => `Shift to reverse (<b>R</b>), horn <b>${hc().rev}×</b>, then back up slowly into the yellow <b>LOADING BAY</b> beside the shovel (big yellow arrow). The LOADING box tells you how far to go. Stop when it says <b>ON THE SPOT</b>.`, target: SPOT, check: () => spotted() },
      { goal: 'On the spot. Set the <b>LOAD BRAKE</b> (<b>B</b> or the LOAD BRAKE button). That tells the shovel operator you are ready: loading starts.', check: () => SH.state !== 'idle' || S.payload >= 300 },
      { goal: 'Stay stopped with the LOAD BRAKE on while the shovel loads you: 4 passes of about 100 t. Watch the LOADING box and the PAYLOAD.', check: () => SH.state === 'done' || S.payload >= 300 },
      { goal: () => `Loaded! The operator honked once. Release the <b>LOAD BRAKE</b> (<b>B</b>), shift to forward (<b>R</b>), horn <b>${hc().fwd}×</b>, and drive away to the green ring.`, target: { x: SPOT.x, z: SPOT.z - 70 }, check: () => near(SPOT.x, SPOT.z - 70, 9) },
    ], loadAllowed: true },
  { id: 5, title: 'Loaded, up the haul ramp', time: '10 min',
    info: 'A full 400 t load up the 9 % ramp. Full throttle gets you about 12 km/h. Keep right, keep 4 truck lengths back, stay off the berm, stop at the top.',
    setup() { const C = C_ROAD(), s = W.RAMP_BOT_S + 30, p = roadPose('C', s, 1, true); stdStart({ x: p.x, z: p.z, h: p.h, payload: 395 }); spawnTraffic({ trucks: [haulAt('C', s - 110, false), haulAt('C', W.RAMP_TOP_S + 120, true)], lv: 300, water: 100 }); void C; },
    steps: [
      { goal: () => `Horn <b>${hc().fwd}×</b>, then full throttle up the ramp. Keep right and keep at least <b>4 truck lengths</b> behind the truck ahead (GAP on the dash).`, check: () => { const n = W.nearRoad(S.x, S.z); return n && n.road.id === 'C' && n.s < W.RAMP_BOT_S - 150; } },
      { goal: 'Keep climbing. The switchback is flat: slow to 20 km/h and keep right around it.', check: () => { const n = W.nearRoad(S.x, S.z); return n && n.road.id === 'C' && n.s < W.RAMP_TOP_S + 120; } },
      { goal: 'Nearly out of the pit. Drive to the top and make a full stop at the stop sign.', target: { x: W.J.x + W.LANE, z: W.J.z + 30 }, check: () => S.stopApproach && S.stopApproach.stopped && near(W.J.x + W.LANE, W.J.z + 30, 14) },
    ] },
  { id: 6, title: 'Downhill with the retarder', time: '10 min',
    info: 'Down the ramp into the pit, empty. Hold your speed with the RETARDER lever (E / Q, or tap the lever), not the service brakes: the yellow SET marker shows the notch to use. Watch the BRAKE TEMP gauge.',
    setup() { const p = roadPose('C', 30, 1); stdStart({ x: p.x, z: p.z, h: p.h }); spawnTraffic({ trucks: [haulAt('C', W.RAMP_TOP_S + 260, false), haulAt('C', W.RAMP_BOT_S - 60, false)], lv: 900 }); },
    steps: [
      { goal: () => `Horn <b>${hc().fwd}×</b>, drive to the top of the ramp and set the <b>RETARDER</b> lever to <b>1</b> (<b>E</b>, or tap 1 on the lever) before you go down. Empty on this 9 % ramp, 1 holds about 27 km/h.`, check: () => { const n = W.nearRoad(S.x, S.z); return S.ret >= 1 && n && n.road.id === 'C' && n.s > 20; } },
      { goal: 'Go down the ramp at <b>30 km/h or less</b>. Keep the RETARDER lever on the yellow <b>SET</b> notch: more retarder (<b>E</b>) = slower, less (<b>Q</b>) = faster. Keep the BRAKE TEMP gauge cool: don\'t ride the service brakes.', check: () => { const n = W.nearRoad(S.x, S.z); return n && n.road.id === 'C' && n.s > W.RAMP_TOP_S + 300; } },
      { goal: 'The switchback: slow to <b>20 km/h</b> with the retarder (one notch more) and keep right around the turn.', check: () => { const n = W.nearRoad(S.x, S.z); return n && n.road.id === 'C' && n.s > W.RAMP_TOP_S + 420; } },
      { goal: 'Down to the pit floor. Stop in the green ring.', target: () => { const p = atS(C_ROAD(), W.RAMP_BOT_S + 40); return { x: p.x - p.dz * W.LANE, z: p.z + p.dx * W.LANE }; }, check: () => { const t = stepTarget(); return t && near(t.x, t.z, 10) && stopped(); } },
    ] },
  { id: 7, title: 'Dumping at the crusher', time: '10 min',
    info: 'Loaded at the crusher: turn around on the pad, back to the stop block, raise the body, let the rock slide out, lower it all the way, drive away.',
    setup() { const p = roadPose('B', 40, 1); stdStart({ x: p.x, z: p.z, h: p.h, payload: 398 }); },
    steps: [
      { goal: 'Drive onto the crusher pad (15 km/h) and turn around so you <b>face away</b> from the crusher, in the green ring.', target: { x: 0, z: -530 }, check: () => near(0, -530, 10) && headingTo(0, 0.3) && stopped() },
      { goal: () => `Reverse (<b>R</b>), horn <b>${hc().rev}×</b>, and back up slowly until your rear tires are at the yellow and grey <b>stop block</b>. Stop there.`, check: () => S.bc && S.bc.minBlock < 1.5 && stopped() },
      { goal: 'Raise the dump body: hold <b>U</b> until it is all the way up and the body is empty.', check: () => S.payload < 5 && S.body > 0.7 },
      { goal: 'Lower the body all the way: hold <b>J</b>.', check: () => S.body < 0.01 },
      { goal: () => `Forward (<b>R</b>), horn <b>${hc().fwd}×</b>, drive away to the green ring.`, target: { x: -W.LANE, z: -470 }, check: () => near(-W.LANE, -470, 10) },
    ] },
  { id: 8, title: 'Blind zones: light vehicles and people', time: '10 min', blind: true,
    info: 'From 7 m up you can\'t see a pickup in front of you or anyone on your right. Use the camera display and the horn, and wait.',
    setup() {
      stdStart({ x: READY.x + 10, z: READY.z - 60, h: Math.PI / 2 }); S.camDisp = false;
      const p = toWorld(-3.5, 13); S.lv8 = addParkedLV(p.x, p.z, S.h - 0.2); S.lv8.state = 'parked';
      const q = toWorld(1.5, -14); S.p8 = addPerson(q.x, q.z, S.h); S.p8.visible = false; S.p8.state = 'hidden';
    },
    steps: [
      { goal: 'A pickup just parked somewhere close to your truck, and you can\'t see it. Turn on the <b>camera display</b> (<b>C</b>) and find it.', check: () => S.camDisp && (S.camT || 0) > 2 },
      { goal: () => `There it is: in front, on your right, in your <b>blind zone</b>. Sound the horn <b>${hc().fwd}×</b> so the driver knows you want to move forward. Wait for it to drive away.`, check: () => S.lv8.state === 'gone' },
      { goal: 'Now it\'s clear. Drive forward to the green ring and stop.', target: () => S.ring8, enter: () => { S.ring8 = toWorld(0, 70); }, check: () => near(S.ring8.x, S.ring8.z, 8) && stopped() },
      { goal: () => `A worker walked behind your truck. Look at the <b>REAR</b> camera (reverse, <b>R</b>). Sound the horn <b>${hc().rev}×</b> and wait until they move away.`, enter: () => { const q = toWorld(1, -16); Object.assign(S.p8, { x: q.x, z: q.z, visible: true, state: 'stand' }); }, check: () => S.p8.state === 'gone' },
      { goal: 'Clear. Back up slowly to the green ring behind you and stop.', target: () => S.ring8b, enter: () => { S.ring8b = toWorld(0, -40); }, check: () => near(S.ring8b.x, S.ring8b.z, 8) && stopped() },
    ],
    onHorn(n) {
      if (S.step === 1 && n === hc().fwd && S.lv8.state === 'parked') { S.lv8.state = 'leaving'; S.lv8.t = 0; say('Pickup driver on the radio: <b>"Truck 112, I see you. Moving out of your way."</b>', 4); }
      if (S.step === 3 && n === hc().rev && S.p8.state === 'stand') { S.p8.state = 'leaving'; S.p8.t = 0; say('The worker waves and walks to a safe place.', 3); }
    },
    tick(dt) {
      const lv = S.lv8; if (lv && lv.state === 'leaving') { lv.t += dt; lv.h = lerp(lv.h, S.h - 1.3, dt); lv.x += Math.sin(lv.h) * 6 * dt; lv.z += Math.cos(lv.h) * 6 * dt; if (lv.t > 7) { lv.state = 'gone'; } }
      const p = S.p8; if (p && p.state === 'leaving') { p.t += dt; const away = toWorld(16, -14); const dx = away.x - p.x, dz = away.z - p.z, d = Math.hypot(dx, dz); if (d > 0.3) { p.x += dx / d * 1.6 * dt; p.z += dz / d * 1.6 * dt; p.h = Math.atan2(dx, dz); } if (!inBlind(['rear', 'right', 'front'])) p.state = 'gone'; }
      if (S.camDisp) S.camT = (S.camT || 0) + dt;
    } },
  { id: 9, title: 'Full haul cycle (timed, with traffic)', time: '20 min', walkRequired: true, timed: true,
    info: 'Everything together, with other trucks, a pickup and the water truck: walk-around, start, down the ramp, load, up the ramp, dump at the crusher. Your time and points at the end.',
    setup() {
      stdStart({ x: READY.x - 26, z: READY.z, h: Math.PI / 2, engine: false, inCab: false, view: 'walk', walkA: 0.3 }); addParkedTruck(READY.x - 26, READY.z - 16, Math.PI / 2, '108');
      spawnTraffic({ trucks: [haulAt('C', W.RAMP_TOP_S + 200, true), haulAt('C', W.RAMP_BOT_S - 100, false), haulAt('D', 200, true)], lv: 150, water: 200 });
    },
    steps: [
      { goal: 'Walk-around: all 6 check points (<b>A</b> / <b>D</b>).', check: () => S.walkDone },
      { goal: () => `Climb in (<b>Enter</b>), horn <b>${hc().fwd}×</b>, start the engine (<b>Enter</b>).`, check: () => S.inCab && S.engine, enter: () => { S.timerOn = true; S.startT = S.t; } },
      { goal: () => `Horn <b>${hc().fwd}×</b>, drive out to the haul road and east to the stop sign. Full stop.`, target: { x: W.J.x - 30, z: W.J.z + W.LANE }, check: () => S.stopApproach && S.stopApproach.stopped && near(W.J.x - 30, W.J.z + W.LANE, 14) },
      { goal: 'Turn right onto the haul ramp and go down into the pit. RETARDER on the yellow SET notch, 30 km/h max, 20 at the switchback.', target: () => { const p = atS(C_ROAD(), W.RAMP_BOT_S + 40); return { x: p.x, z: p.z }; }, check: () => { const n = W.nearRoad(S.x, S.z); return n && n.road.id === 'C' && n.s > W.RAMP_BOT_S + 20; } },
      { goal: 'Drive to the green ring near the shovel and stop <b>facing away</b> from the shovel (north), lined up with the yellow marker.', target: { x: SPOT.x, z: SPOT.z - 70 }, check: () => near(SPOT.x, SPOT.z - 70, 10) && headingTo(Math.PI, 0.35) && stopped() },
      { goal: () => `Reverse (<b>R</b>), horn <b>${hc().rev}×</b>, back into the yellow LOADING BAY until the LOADING box says ON THE SPOT.`, target: SPOT, check: () => spotted() },
      { goal: 'Set the <b>LOAD BRAKE</b> (<b>B</b>) and stay stopped for 4 passes.', check: () => SH.state === 'done' || S.payload >= 300 },
      { goal: () => `Release the LOAD BRAKE (<b>B</b>), forward (<b>R</b>), horn <b>${hc().fwd}×</b>, back up the ramp to the stop sign at the top. Keep 4 truck lengths back.`, target: { x: W.J.x + W.LANE, z: W.J.z + 30 }, check: () => S.stopApproach && S.stopApproach.stopped && near(W.J.x + W.LANE, W.J.z + 30, 14) },
      { goal: 'Straight across to the crusher. Turn around on the pad so you face away from it, in the green ring.', target: { x: 0, z: -530 }, check: () => near(0, -530, 10) && headingTo(0, 0.3) && stopped() },
      { goal: () => `Reverse, horn <b>${hc().rev}×</b>, back to the stop block. Raise the body (<b>U</b>), empty it, lower it all the way (<b>J</b>).`, check: () => S.dumped && S.body < 0.01 },
      { goal: () => `Forward, horn <b>${hc().fwd}×</b>, drive back to the intersection: green ring. Done!`, target: { x: -W.LANE, z: -470 }, check: () => near(-W.LANE, -470, 10) },
    ], loadAllowed: true },
];
function haulAt(road, s, down) {      // a loop position for a truck on road C (down = going into the pit) or D
  if (!haulLoop) buildLoops();
  const p = road === 'C' ? roadPose('C', s, 1, !down) : roadPose('D', s, 1, !down);
  let best = 0, bd = 1e9; for (const q of haulLoop.pts) { const d = Math.hypot(q.x - p.x, q.z - p.z); const qa = loopAt(haulLoop, q.s), qb = loopAt(haulLoop, q.s + 4); const hd = Math.abs(angWrap(Math.atan2(qb.x - qa.x, qb.z - qa.z) - p.h)); if (d + hd * 40 < bd) { bd = d + hd * 40; best = q.s; } }
  return best;
}
// h4 GPS box (Rory, Dec 2 2026): a big arrow to the green ring, the distance, the turn in words, and the step after this one
function gpsShow(ang, d) {
  const b = $('gpsBox'); if (!b) return;
  b.hidden = !S.inCab || S.done;
  const deg = ang * 57.3, a = Math.abs(deg), side = deg > 0 ? 'right' : 'left';
  const rev = S.dir < 0;
  const words = d < 12 ? 'Stop in the green ring' : rev ? (a > 135 ? 'Back up to the ring' : 'Ring is ahead: stop, then go forward')
    : a < 15 ? 'Straight ahead' : a < 60 ? 'Bear ' + side : a < 135 ? 'Turn ' + side : 'Behind you: turn around';
  $('gpsArrow').style.transform = 'rotate(' + deg.toFixed(0) + 'deg)';
  $('gpsTurn').textContent = words;
  $('gpsDist').textContent = d >= 1000 ? (d / 1000).toFixed(1) + ' km' : (d > 100 ? Math.round(d / 10) * 10 : Math.round(d)) + ' m';
  const nx = lesson && lesson.steps[S.step + 1];
  let nt = ''; if (nx) { try { nt = typeof nx.goal === 'function' ? nx.goal() : nx.goal; } catch (e) { nt = ''; } }
  nt = String(nt || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  if (nt.length > 70) nt = nt.slice(0, 68).replace(/\s\S*$/, '') + '…';
  const el = $('gpsNext'), txt = nt ? 'Then: ' + nt : ''; if (el.textContent !== txt) el.textContent = txt;
}
function stepTarget() { const st = lesson && lesson.steps[S.step]; if (!st || !st.target) return null; return typeof st.target === 'function' ? st.target() : st.target; }
function brakeTest() {
  const m = S.stopMeasure;
  if (!m && S.x > S.brakeAt) { S.stopMeasure = { x: S.x, z: S.z, v: kmh(), t: S.t, braked: null }; $('brakeNow').hidden = false; return false; }
  if (!m) return false;
  if (m.braked === null && ctl.brake > 0.5) m.braked = { x: S.x, z: S.z };
  if (stopped() && m.braked) {
    $('brakeNow').hidden = true;
    const react = Math.hypot(m.braked.x - m.x, m.braked.z - m.z), brk = Math.hypot(S.x - m.braked.x, S.z - m.braked.z), v = m.v / KMH;
    const car = v * v / (2 * 7);
    const loaded = stoppingDistance(v, 0, 400, 0) - v * 1.5;
    S.brakeResult = `<b>You stopped in ${Math.round(react + brk)} m</b> (${Math.round(react)} m before you hit the brake + ${Math.round(brk)} m braking) from ${Math.round(m.v)} km/h. A car brakes in about ${Math.round(car)} m. Loaded, this truck would need about ${Math.round(loaded)} m of braking, and more downhill.`;
    tip('Stopping distance', S.brakeResult, 12);
    return true;
  }
  return false;
}
const QUIZ1 = [
  { q: 'What do you climb to get up to the cab?', a: ['The stairway', 'The dump body', 'The hoist cylinder'], c: 0 },
  { q: 'Which part holds the 400 t of rock?', a: ['The canopy', 'The dump body', 'The retarder'], c: 1 },
  { q: 'What does the canopy do?', a: ['Keeps the sun off the tires', 'Protects the cab from falling rock', 'Holds the fuel'], c: 1 },
  { q: 'How tall is one of the truck\'s tires?', a: ['About 1 m', 'About 2 m', 'About 4 m'], c: 2 },
  { q: 'What is the tall pole with a flag on the pickup called?', a: ['A buggy whip', 'An antenna', 'A survey stake'], c: 0 },
];
function quiz(list) {
  let i = 0, right = 0; S.quizDone = false;
  const show = () => {
    const it = list[i]; $('qTitle').textContent = `Quiz ${i + 1} of ${list.length}`; $('qText').textContent = it.q;
    const box = $('qBtns'); box.innerHTML = '';
    it.a.forEach((txt, k) => { const b = document.createElement('button'); b.textContent = txt; b.onclick = () => answer(k); box.append(b); });
    $('qCard').hidden = false;
  };
  const answer = (k) => {
    const it = list[i];
    if (k === it.c) { right++; say('Right!', 1.2); } else { say(`Not quite: it's <b>${it.a[it.c]}</b>.`, 3); mistake('quiz' + i, 'Quiz: ' + it.q, 'The answer is: ' + it.a[it.c] + '. Turn on VOCAB (G) to see the parts labelled.', 0); }
    i++; if (i < list.length) show(); else { $('qCard').hidden = true; S.quizDone = true; S.quizScore = right; }
  };
  window.HAUL && (window.HAUL.answer = (k) => answer(k));
  show();
}
let stepEnterT = 0;
function lessonTick(dt) {
  if (!lesson || S.done || S.crashed) return;
  if (S.wait) { if (!S.engine) return; S.wait = false; if (S.timerOn) S.startT = S.t; showGoal(); }   // h5
  if (lesson.tick) lesson.tick(dt);
  const st = lesson.steps[S.step];
  if (!st) return;
  if (st.check()) {
    S.step++; stepEnterT = S.t; beep(880, 0.12);
    if (S.step >= lesson.steps.length) finish();
    else { const n = lesson.steps[S.step]; if (n.enter) n.enter(); showGoal(); }
  }
  // the dump in lesson 9
  if (S.payload < 5 && S.body > 0.7) S.dumped = true;
}
function showGoal() {
  const st = lesson.steps[S.step]; if (!st) return;
  const g = typeof st.goal === 'function' ? st.goal() : st.goal;
  $('goal').innerHTML = `<small>Lesson ${lesson.id} · step ${S.step + 1} of ${lesson.steps.length}</small>${S.wait ? '<b>Start the engine first</b> (<b>Enter</b> or <b>START ENGINE</b>). Then: ' : ''}${g}`; $('goal').hidden = false;
}
function finish() {
  S.done = true; $('goal').hidden = true; ring.visible = ringPole.visible = false;
  const time = lesson.timed ? ` Time: <b>${fmtTime(S.t - S.startT)}</b>.` : '';
  $('doneTitle').textContent = `Lesson ${lesson.id} complete!`;
  $('doneSum').innerHTML = `Points: <b>${S.points}</b> (${MISTAKES.length} ${MISTAKES.length === 1 ? 'mistake' : 'mistakes'}).${time}${lesson.id === 1 && S.quizScore !== undefined ? ` Quiz: ${S.quizScore} / ${QUIZ1.length}.` : ''}${lesson.id === 3 && S.brakeResult ? '<br>' + S.brakeResult : ''}`;
  $('doneList').innerHTML = MISTAKES.map(m => `<li><b>${m.title}</b><small>${m.why}</small></li>`).join('') || '<li>No mistakes. Well done!</li>';
  $('nextBtn').hidden = lesson.id >= 9;
  $('doneCard').hidden = false;
}
const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
function startLesson(n) {
  n = clamp(+n || 1, 1, 9); lesson = LESSONS[n];
  // clear the scene of lesson things
  for (const o of others.lvs) scene.remove(o.m); for (const p of others.people) scene.remove(p.m); for (const m of others.parked) scene.remove(m);
  others.lvs = []; others.people = []; others.parked = [];
  spawnTraffic({});
  MISTAKES.length = 0; for (const k in cool) delete cool[k];
  Object.assign(S, { lesson: n, step: 0, points: 0, t: 0, done: false, crashed: false, quizDone: false, parkHorn: false, dumped: false, timerOn: false, startT: 0, brakeResult: '', stopMeasure: null, camT: 0, gap: null });
  S.horn = { down: false, presses: [], last: null };
  Object.assign(SH, { state: 'idle', t: 0, pass: 0, swing: 0, wait: 0 });
  lesson.setup();
  // h5 (Rory, Dec 4 2026): each new lesson starts with the truck shut down (in the cab, engine off): a quick START with the
  // arrows; the lesson (and its timer) waits until the engine runs. Settings and the phone's 0 are kept.
  S.wait = !!S.engine; if (S.wait) S.engine = false;
  if (window.StartSteps) window.StartSteps.rearm();
  if (lesson.blind) S.camDisp = false;
  for (const id of ['doneCard', 'crashCard', 'qCard', 'mlistCard']) $(id).hidden = true;
  $('brakeNow').hidden = true; $('tip').hidden = true;
  const st = lesson.steps[0]; if (st.enter) st.enter();
  showGoal(); updTop(); updButtons();
  $('lessonSel').value = String(n);
  look.yaw = 0; look.pitch = 0;
  try { history.replaceState(null, '', '?lesson=' + n); } catch (e) { }
}

// ---------- walk-around ----------
function walkTick(dt) {
  if (S.view !== 'walk') return;
  const k = (c) => keys.has(c);
  let turn = (k('KeyA') || k('ArrowLeft') ? 1 : 0) - (k('KeyD') || k('ArrowRight') ? 1 : 0) + (touch.walk || 0) + (PAD.active ? -PAD.steer : 0);
  if (ctl.autoWalk) turn = ctl.autoWalk;
  S.walkA = (S.walkA + turn * 0.45 * dt + Math.PI * 2) % (Math.PI * 2);
  const io = (k('KeyW') || k('ArrowUp') ? -1 : 0) + (k('KeyS') || k('ArrowDown') ? 1 : 0);
  S.walkR = clamp(S.walkR + io * 6 * dt, 11, 40);
  if (!S.inCab) for (let i = 0; i < WALK_CHECKS.length; i++) {
    if (S.walkChecks.includes(i)) continue;
    if (Math.abs(angWrap(S.walkA - WALK_CHECKS[i].a)) < 0.3 && S.walkR < 24) {
      S.walkChecks.push(i); const c = WALK_CHECKS[i];
      tip(`✔ ${c.name} (${S.walkChecks.length} of 6)`, c.fact, 7); beep(990, 0.1);
      if (S.walkChecks.length >= 6) { S.walkDone = true; say('Walk-around done. Climb the stairway: <b>Enter</b> or <b>CLIMB IN</b>.', 4); }
      updButtons();
    }
  }
}
function action() {     // Enter / the ACTION button: climb in, start or stop the engine
  if (S.done || S.crashed) return;
  if (!S.inCab) { S.inCab = true; S.view = 'cab'; say('You climbed the stairway (about 20 steps) to the cab, 7 m up.', 3); updButtons(); return; }
  if (!S.engine) { if (lesson && lesson.engineCheck) lesson.engineCheck(true); S.engine = true; say('Engine running. The truck is ready.', 2); startAudio(); }
  else if (stopped()) { S.engine = false; S.ret = 0; say('Engine stopped.', 2); }
  else say('Stop the truck before you stop the engine.', 2);
  updButtons();
}
function setDir(d) {
  if (d === S.dir) return;
  if (!stopped()) { say('Stop first, then change direction.', 2); return; }
  S.dir = d; say(d > 0 ? 'FORWARD' : 'REVERSE (the backup alarm beeps)', 1.5);
  if (d < 0 && !S.camDispUser) S.camDispAuto = true;
  updButtons();
}
function setView(v) {
  if (v === 'cab' && !S.inCab) { say('Climb in first (Enter).', 2); return; }
  S.view = v; updButtons();
}
function cycleView() { const order = S.inCab ? ['cab', 'chase', 'walk'] : ['walk', 'chase']; S.view = order[(order.indexOf(S.view) + 1) % order.length]; updButtons(); }
function updButtons() {
  $('viewBtn').textContent = 'VIEW: ' + ({ cab: 'CAB', chase: 'CHASE', walk: innerWidth < 1000 ? 'WALK' : 'WALK-AROUND' }[S.view]);
  $('camBtn').classList.toggle('on', S.camDisp); $('vocabBtn').classList.toggle('on', S.vocab);
  const a = $('actBtn'); a.hidden = false;
  if (!S.inCab) { a.textContent = S.walkDone || !(lesson && lesson.walkRequired) ? 'CLIMB IN (Enter)' : 'CLIMB IN (Enter) · walk-around first!'; }
  else if (!S.engine) a.textContent = 'START ENGINE (Enter)';
  else a.textContent = 'STOP ENGINE (Enter)';
  $('tDir').innerHTML = S.dir > 0 ? '<b>F</b> ▸ R' : '<b>R</b> ▸ F'; $('tDir').classList.toggle('rev', S.dir < 0);
  const lb = $('loadBrakeBtn'); lb.classList.toggle('on', !!S.loadBrake); lb.innerHTML = 'LOAD BRAKE<br><b>' + (S.loadBrake ? 'ON' : 'OFF') + '</b>';
  document.body.classList.toggle('walking', S.view === 'walk');
}

// ---------- input: keyboard ----------
addEventListener('keydown', (e) => {
  if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  startAudio();
  const c = e.code;
  if (['ArrowUp', 'ArrowDown', 'Space', 'ArrowLeft', 'ArrowRight'].includes(c)) e.preventDefault();
  if (c === 'Escape') { if (!$('setPanel').hidden) closeSettings(); else if (!$('mlistCard').hidden) $('mlistCard').hidden = true; else openSettings(); return; }
  if (!$('startCard').hidden) { if (c === 'Enter') { e.preventDefault(); $('goBtn').click(); } return; }
  if (e.repeat) return;
  keys.add(c); keyAction(c);
});
addEventListener('keyup', (e) => { keys.delete(e.code); if (e.code === 'KeyH') hornUp(); });
addEventListener('blur', () => { keys.clear(); hornUp(); });
function keyAction(c) {
  if (c === 'KeyH') hornDown();
  else if (c === 'KeyR') setDir(-S.dir);
  else if (c === 'KeyE') setRet(S.ret + 1);
  else if (c === 'KeyQ') setRet(S.ret - 1);
  else if (c === 'KeyB') setLoadBrake();
  else if (c === 'KeyV') cycleView();
  else if (c === 'KeyC') toggleCam();
  else if (c === 'KeyG') toggleVocab();
  else if (c === 'KeyP') { S.paused = !S.paused; say(S.paused ? 'PAUSED (P)' : 'Go!', S.paused ? 1e9 : 1); }
  else if (c === 'KeyM') openList();
  else if (c === 'Enter') action();
}
function setRet(n) {
  n = clamp(Math.round(n), 0, 5); if (n === S.ret) return;
  S.ret = n; const a = retAdvice();
  say('RETARDER ' + (n ? n + ' of 5' : 'OFF') + (a.kind === 'down' ? ' · SET marker: ' + (a.rec || 'OFF') : ''), 1.2);
}
function toggleCam() { S.camDisp = !S.camDisp; S.camDispUser = true; S.camDispAuto = false; updButtons(); }
function toggleVocab() { S.vocab = !S.vocab; updButtons(); if (!S.vocab) $('vocab').innerHTML = ''; }
function readControls(dt) {
  const k = (x) => keys.has(x);
  if (S.view === 'walk' || !S.inCab) { ctl.thr = 0; ctl.brake = 1; ctl.steer = 0; ctl.bodyUp = ctl.bodyDown = 0; return; }
  let steer = (k('KeyA') || k('ArrowLeft') ? 1 : 0) - (k('KeyD') || k('ArrowRight') ? 1 : 0);
  let thr = k('KeyW') || k('ArrowUp') ? 1 : 0, brake = k('KeyS') || k('ArrowDown') || k('Space') ? 1 : 0;
  if (touch.on) { if (touch.steer) steer = -touch.steer; if (touch.thr) thr = touch.thr; if (touch.brake) brake = 1; }
  const tl = readTilt(); if (tl && !touch.steer) { const ps = PD && !TILT.ext ? PD.steer() : null; steer = -(ps !== null ? ps : tl.steer); }
  // h3 THROTTLE SLIDER (phones, left edge): up = forward, down = reverse. Stopped: it picks the direction for you
  // (the horn rule still applies). Pulled the other way while rolling: it brakes first. Let go: the throttle comes off.
  if (PD && PD.sliderOn()) { const sl = PD.throttle(); if (sl.v) { const want = Math.sign(sl.v), m = Math.abs(sl.v);
    if (S.dir !== want) { if (stopped()) setDir(want); else brake = Math.max(brake, m); }
    if (S.dir === want) thr = Math.max(thr, m); } }
  if (PAD.active) { if (PAD.steer) steer = -PAD.steer; if (PAD.thr) thr = PAD.thr; if (PAD.brake) brake = PAD.brake; }
  // keyboard: the throttle ramps (electric drive), the steering wheel turns at a steady rate
  if (thr && S.loadBrake) { thr = 0; if (!S.lbNagT || S.t - S.lbNagT > 3) { S.lbNagT = S.t; say('The <b>LOAD BRAKE</b> is on: release it (<b>B</b> or the LOAD BRAKE button) to drive.', 2.5); } }
  ctl.thr = thr ? Math.min(thr, ctl.thr + dt * 0.8) : Math.max(0, ctl.thr - dt * 2.5);
  ctl.brake = brake;
  ctl.steer = steer; // + = left
  ctl.bodyUp = k('KeyU') || touch.bodyUp || PAD.bodyUp ? 1 : 0; ctl.bodyDown = k('KeyJ') || touch.bodyDown || PAD.bodyDown ? 1 : 0;
}

// ---------- game controller (USB or Bluetooth) ----------
// Copied from the Sky Ready approach: the browser Gamepad API, auto-detected. Standard layout (Xbox / PlayStation):
// left stick = steer, RT = throttle, LT = brake, LB / RB = retarder down / up, right stick up / down = dump body,
// A = horn (hold), B = forward / reverse, X = camera display, Y = view, D-pad up = vocab, D-pad down = ACTION
// (climb in / engine), Start = pause, Back = mistakes. SETTINGS > Game controller shows it live.
const PAD = { on: false, id: '', prev: [], steer: 0, thr: 0, brake: 0, bodyUp: 0, bodyDown: 0, active: false };
const DZ = (v, z = 0.12) => Math.abs(v) < z ? 0 : (v - Math.sign(v) * z) / (1 - z);
function padName(id) { const n = id.replace(/\(.*?\)/g, '').replace(/\s+/g, ' ').trim(); return /xbox|xinput/i.test(id) ? 'Xbox controller' : /054c|dualshock|dualsense|playstation|wireless controller/i.test(id) ? 'PlayStation controller' : (n || 'Game controller'); }
function getPad() { const ps = navigator.getGamepads ? navigator.getGamepads() : []; for (const g of ps || []) if (g && g.connected) return g; return null; }
addEventListener('gamepadconnected', (e) => { PAD.on = true; PAD.id = e.gamepad.id; say('Controller connected: ' + padName(e.gamepad.id), 3); });
addEventListener('gamepaddisconnected', () => { PAD.on = !!getPad(); PAD.active = false; say('Controller disconnected. Keyboard and screen controls are back.', 3); });
function padPoll() {
  const gp = getPad(); PAD.on = !!gp; if (!gp) { PAD.active = false; return; }
  PAD.id = gp.id; const ax = gp.axes || [], b = gp.buttons || [];
  const val = (i) => b[i] ? (typeof b[i] === 'object' ? (b[i].value || (b[i].pressed ? 1 : 0)) : b[i]) : 0;
  const down = (i) => val(i) > 0.5, edge = (i, fn) => { if (down(i) && !PAD.prev[i]) fn(); };
  PAD.steer = DZ(ax[0] || 0); PAD.thr = val(7) > 0.05 ? val(7) : 0; PAD.brake = val(6) > 0.05 ? val(6) : 0;
  const ry = DZ(ax[3] || 0, 0.35); PAD.bodyUp = ry < 0 ? 1 : 0; PAD.bodyDown = ry > 0 ? 1 : 0;
  if (!$('startCard').hidden) { edge(0, () => $('goBtn').click()); edge(9, () => $('goBtn').click()); }
  else if (!$('qCard').hidden) { edge(0, () => { const bt = $('qBtns').querySelectorAll('button'); if (bt[0]) bt[0].focus(); }); }
  else {
    if (down(0) && !PAD.prev[0]) hornDown(); if (!down(0) && PAD.prev[0]) hornUp();
    edge(1, () => setDir(-S.dir)); edge(2, toggleCam); edge(3, cycleView); edge(4, () => keyAction('KeyQ')); edge(5, () => keyAction('KeyE'));
    edge(12, toggleVocab); edge(13, action); edge(8, openList); edge(9, () => keyAction('KeyP'));
  }
  PAD.active = !!(PAD.steer || PAD.thr || PAD.brake || PAD.bodyUp || PAD.bodyDown || b.some(x => x && x.pressed));
  PAD.prev = b.map((x, i) => down(i));
  if (!$('setPanel').hidden) padTestView(gp);
}
function padTestView(gp) {
  const el = $('padTest'); if (!el) return;
  const bt = (gp.buttons || []).map((x, i) => x && x.pressed ? i : null).filter(x => x !== null);
  el.innerHTML = `<b>${padName(gp.id)}</b>${gp.mapping === 'standard' ? '' : ' · not a standard layout'}<br>Steer <b>${PAD.steer.toFixed(2)}</b> · throttle (RT) <b>${Math.round(PAD.thr * 100)}%</b> · brake (LT) <b>${Math.round(PAD.brake * 100)}%</b> · body <b>${PAD.bodyUp ? 'UP' : PAD.bodyDown ? 'DOWN' : '-'}</b><br>Buttons pressed: <b>${bt.length ? bt.join(', ') : 'none'}</b>`;
}

// ---------- tilt (phones) and vibration: the site's shared tilt.js and haptics.js ----------
const TILT = { ext: null, lib: window.Tilt || null };
const HAP = window.Haptics || null;
// h3 (Rory, Dec 2 2026): /assets/phonedrive.js gives phones the THROTTLE SLIDER (left edge), TURN TO STEER and the 0 button
const PD = window.PhoneDrive || null;
if (PD) { PD.init({ mode: 'twoway', turnSwap: true }); PD.buildSettings($('pdBox')); }
// h5 (Rory, Dec 4 2026): "a little yellow arrow will point to what needs to be pressed in the order that it needs to be
// pressed for the simulators to start" (/assets/startsteps.js): 0 (phone), CLIMB IN, HORN (Lesson 2's rule), START ENGINE.
// Hidden during a walk-around that isn't finished yet, and in Lesson 1 (walk-around only, no startup).
(window.StartStepsQ = window.StartStepsQ || []).push({
  blocked: () => !lesson || lesson.id === 1 || S.done || S.crashed || S.paused || (!S.inCab && lesson.walkRequired && !S.walkDone), steps: [
  { id: 'climb', el: '#actBtn', need: () => !S.inCab, text: 'Tap <b>CLIMB IN</b> to climb the stairway to the cab.', key: 'Press <kbd>Enter</kbd> to <b>CLIMB IN</b>.' },
  { id: 'horn', el: '#tHorn', need: () => !!(lesson && lesson.engineCheck) && !S.engine && !lastHorn(hc().fwd, 20),
    text: () => 'Sound the <b>HORN</b> ' + (hc().fwd === 1 ? 'once' : hc().fwd + ' times') + ' before you start.', key: () => 'Press <kbd>H</kbd> ' + (hc().fwd === 1 ? 'once' : hc().fwd + ' times') + ': <b>HORN</b> before you start.' },
  { id: 'start', el: '#actBtn', need: () => !S.engine, text: 'Tap <b>START ENGINE</b>.', key: 'Press <kbd>Enter</kbd> to <b>START</b> the engine.' }] });
function readTilt() {
  if (TILT.ext) return TILT.ext;
  const T = TILT.lib; if (!T || !T.read) return null;
  try { const r = T.read() || {}; if (!r.on) return null; return { steer: clamp(+r.steer || 0, -1, 1) }; } catch (e) { return null; }
}
function setupTilt() {
  const T = TILT.lib; if (!T) { $('tiltSet').hidden = true; return; }
  T.buildPanel($('tiltBox'), { title: 'TILT TO STEER', help: 'Tilt the phone left / right to steer. GO and BRAKE stay on the screen.' });
  T.mountIndicator(document.body, { id: 'tiltIndHt', label: (o) => Math.abs(o.steer) > 0.02 ? (o.steer > 0 ? 'RIGHT' : 'LEFT') : 'STRAIGHT' });
}
function vib(name) { try { if (HAP && HAP.enabled()) HAP.play(name); } catch (e) { } }
function setupVibration() {
  const b = $('vibBtn'); if (!HAP) { b.hidden = true; return; }
  const paint = () => { const on = HAP.enabled(); b.textContent = 'VIBRATION: ' + (on ? 'ON' : 'OFF'); b.classList.toggle('on', on); };
  b.onclick = () => { HAP.setEnabled(!HAP.enabled()); paint(); }; paint();
}

// ---------- touch controls ----------
const touch = { on: false, steer: 0, thr: 0, brake: false, bodyUp: false, bodyDown: false, walk: 0 };
function setupTouch() {
  const on = SET.touch === 'on' || (SET.touch === 'auto' && coarse);
  touch.on = on; document.body.classList.toggle('touch', on);
  const pad = $('steerPad'), knob = $('steerKnob');
  const mv = (e) => { const r = pad.getBoundingClientRect(); const x = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1); const v = Math.abs(x) < 0.08 ? 0 : x; if (S.view === 'walk') touch.walk = -v; else touch.steer = v; knob.style.left = (50 + x * 40) + '%'; };
  pad.addEventListener('pointerdown', (e) => { pad.setPointerCapture(e.pointerId); mv(e); startAudio(); });
  pad.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') mv(e); });
  const up = () => { touch.steer = 0; touch.walk = 0; knob.style.left = '50%'; };
  pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up);
  const gas = $('gasPad'), fill = $('gasFill');
  const mg = (e) => { const r = gas.getBoundingClientRect(); touch.thr = clamp(1 - (e.clientY - r.top) / r.height, 0, 1); fill.style.height = touch.thr * 100 + '%'; };
  gas.addEventListener('pointerdown', (e) => { gas.setPointerCapture(e.pointerId); mg(e); startAudio(); });
  gas.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') mg(e); });
  const gup = () => { touch.thr = 0; fill.style.height = '0'; };
  gas.addEventListener('pointerup', gup); gas.addEventListener('pointercancel', gup);
  const hold = (id, on, off) => { const b = $(id); b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.classList.add('held'); on(); startAudio(); }); for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, () => { if (b.classList.contains('held')) { b.classList.remove('held'); off(); } }); };
  hold('tBrake', () => touch.brake = true, () => touch.brake = false);
  hold('tUp', () => touch.bodyUp = true, () => touch.bodyUp = false);
  hold('tDown', () => touch.bodyDown = true, () => touch.bodyDown = false);
  hold('tHorn', hornDown, hornUp);
  $('tDir').onclick = () => setDir(-S.dir);
}
// look around with the mouse / finger on the 3D view
view.addEventListener('pointerdown', (e) => { look.dragging = true; look.x0 = e.clientX; look.y0 = e.clientY; look.yaw0 = look.yaw; look.p0 = look.pitch; startAudio(); });
addEventListener('pointerup', () => { look.dragging = false; });
addEventListener('pointermove', (e) => {
  if (!look.dragging) return;
  look.yaw = clamp(look.yaw0 + (e.clientX - look.x0) * 0.005, -2.6, 2.6); look.pitch = clamp(look.p0 + (e.clientY - look.y0) * 0.004, -0.6, 0.9);
});
view.addEventListener('dblclick', () => { look.yaw = 0; look.pitch = 0; });

// ---------- sound (Web Audio; starts after the first key or tap; hushed when the page is hidden) ----------
const AU = { ctx: null };
function startAudio() {
  if (AU.ctx && AU.ctx.state === 'suspended') audioResume();
  if (AU.ctx || SET.sound !== 'on' || document.hidden || AU.closed) return;
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(); AU.ctx = c;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380;
    AU.eng = c.createGain(); AU.eng.gain.value = 0; lp.connect(AU.eng); AU.eng.connect(c.destination);
    AU.o1 = c.createOscillator(); AU.o1.type = 'sawtooth'; AU.o2 = c.createOscillator(); AU.o2.type = 'square'; AU.o1.connect(lp); const g2 = c.createGain(); g2.gain.value = 0.4; AU.o2.connect(g2); g2.connect(lp); AU.o1.start(); AU.o2.start();
    AU.horn = c.createGain(); AU.horn.gain.value = 0; AU.horn.connect(c.destination);
    for (const f of [262, 330]) { const o = c.createOscillator(); o.type = 'square'; o.frequency.value = f; const hl = c.createBiquadFilter(); hl.type = 'lowpass'; hl.frequency.value = 1400; o.connect(hl); hl.connect(AU.horn); o.start(); (AU.hornO = AU.hornO || []).push(o); }
    AU.ret = c.createGain(); AU.ret.gain.value = 0; AU.ret.connect(c.destination); AU.retO = c.createOscillator(); AU.retO.type = 'sine'; AU.retO.connect(AU.ret); AU.retO.start();
    AU.bk = c.createGain(); AU.bk.gain.value = 0; AU.bk.connect(c.destination); AU.bkO = c.createOscillator(); AU.bkO.type = 'square'; AU.bkO.frequency.value = 1100; AU.bkO.connect(AU.bk); AU.bkO.start();
    const nb = c.createBuffer(1, c.sampleRate, c.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    AU.rock = c.createGain(); AU.rock.gain.value = 0; const ns = c.createBufferSource(); ns.buffer = nb; ns.loop = true; const nf = c.createBiquadFilter(); nf.type = 'lowpass'; nf.frequency.value = 500; ns.connect(nf); nf.connect(AU.rock); AU.rock.connect(c.destination); ns.start(); AU.ns = ns;
  } catch (e) { AU.ctx = null; }
}
// Rory (Sky Ready): the sound kept playing after he closed the simulator. Silence it whenever the page is hidden,
// left or a link is clicked; close it when the page goes away.
function audioStop(close) {
  const c = AU.ctx; if (!c) return;
  try { for (const g of [AU.eng, AU.horn, AU.ret, AU.bk, AU.rock]) g.gain.value = 0; } catch (e) { }
  if (close) { try { c.close(); } catch (e) { } AU.ctx = null; AU.closed = true; }
  else if (c.state === 'running') c.suspend().catch(() => { });
}
function audioResume() { if (AU.ctx && !document.hidden && AU.ctx.state === 'suspended') AU.ctx.resume().catch(() => { }); }
document.addEventListener('visibilitychange', () => { if (document.hidden) audioStop(false); else audioResume(); });
addEventListener('pagehide', () => audioStop(true));
addEventListener('beforeunload', () => audioStop(true));
addEventListener('pageshow', (e) => { if (e.persisted) AU.closed = false; });
document.addEventListener('click', (e) => { const a = e.target && e.target.closest && e.target.closest('a[href]'); if (a && a.target !== '_blank' && !a.getAttribute('href').startsWith('#')) audioStop(false); }, true);
let rockOn = false, shovelHornT = 0;
function hornSound(on) { if (AU.ctx && SET.sound === 'on') AU.horn.gain.value = on ? 0.09 : 0; }
function shovelHorn() { if (!AU.ctx || SET.sound !== 'on') return; shovelHornT = 0.7; }
function dumpNoise(on) { rockOn = on; }
function soundTick(dt) {
  if (!AU.ctx || document.hidden || AU.ctx.state !== 'running') return;
  const on = SET.sound === 'on' && !S.paused;
  const sp = Math.abs(S.v), load = S.engine ? 0.35 + ctl.thr * 0.65 : 0;
  AU.o1.frequency.value = 32 + ctl.thr * 22 + sp * 0.8; AU.o2.frequency.value = 64 + ctl.thr * 44 + sp * 1.6;
  AU.eng.gain.value = on ? load * 0.14 : 0;
  AU.retO.frequency.value = 300 + sp * 40; AU.ret.gain.value = on && S.engine && S.ret && sp > 0.5 ? 0.012 * S.ret / 5 : 0;
  AU.bk.gain.value = on && S.engine && S.dir < 0 && (S.t % 1) < 0.5 ? 0.035 : 0;
  AU.rock.gain.value = on && rockOn ? 0.18 : 0;
  if (shovelHornT > 0) { shovelHornT -= dt; AU.horn.gain.value = on && shovelHornT > 0 ? 0.06 : (S.horn.down ? 0.09 : 0); }
}
function beep(f = 520, len = 0.18) { if (!AU.ctx || SET.sound !== 'on' || AU.ctx.state !== 'running') return; const o = AU.ctx.createOscillator(), g = AU.ctx.createGain(); o.frequency.value = f; g.gain.value = 0.06; o.connect(g); g.connect(AU.ctx.destination); o.start(); o.stop(AU.ctx.currentTime + len); }
function crashSound() { if (!AU.ctx || SET.sound !== 'on' || AU.ctx.state !== 'running') return; const n = AU.ctx.createBufferSource(), b = AU.ctx.createBuffer(1, AU.ctx.sampleRate * 0.8, AU.ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); n.buffer = b; const g = AU.ctx.createGain(); g.gain.value = 0.25; n.connect(g); g.connect(AU.ctx.destination); n.start(); }

// ---------- camera views ----------
const tmpV = new THREE.Vector3(), tmpQ = new THREE.Quaternion();
function placeCamera(dt) {
  truck.updateMatrixWorld();
  if (S.view === 'cab') {
    tmpV.copy(TRUCK.eye).applyMatrix4(truck.matrixWorld); camera.position.copy(tmpV);
    const yaw = S.h + look.yaw, pitch = -0.24 - look.pitch * 0.6 + S.pitch * 0.8;
    camera.quaternion.setFromEuler(new THREE.Euler(pitch, yaw + Math.PI, 0, 'YXZ'));
    camera.fov = 66;
  } else if (S.view === 'chase') {
    const a = S.h + look.yaw, back = 42, up = 22 + look.pitch * 20;
    const want = new THREE.Vector3(S.x - Math.sin(a) * back, S.y + up, S.z - Math.cos(a) * back);
    camera.position.lerp(want, Math.min(1, dt * 3)); if (camera.position.distanceTo(want) > 80) camera.position.copy(want);
    camera.lookAt(S.x, S.y + 5, S.z); camera.fov = 55;
  } else {
    // walk-around: you, standing on the ground at 1.7 m, looking at the truck
    const lp = toWorld(Math.sin(S.walkA) * S.walkR, Math.cos(S.walkA) * S.walkR), gy = W.height(lp.x, lp.z);
    camera.position.set(lp.x, gy + 1.7, lp.z);
    const tp = toWorld(0, 0);
    camera.lookAt(tp.x, S.y + 4.5 + look.pitch * 6, tp.z);
    camera.rotateY(-look.yaw * 0.5);
    camera.fov = 70;
  }
  camera.updateProjectionMatrix();
  // the camera display cameras
  const place = (cam, lx, ly, lz, yawOff, pitch) => { tmpV.set(lx, ly, lz).applyMatrix4(truck.matrixWorld); cam.position.copy(tmpV); cam.quaternion.setFromEuler(new THREE.Euler(pitch, S.h + Math.PI + yawOff, 0, 'YXZ')); };
  place(camF, -1.5, 5.2, 7.6, 0, -0.55);
  place(camR, -4.9, 7.4, 6.5, -1.75, -0.6);
  place(camB, 0, 5.0, -8.6, Math.PI, -0.5);
}

// ---------- vocabulary labels ----------
const VOCAB_TRUCK = [
  ['Dump body', 'holds the rock (about 400 t)', 4.9, 6.5, -5.5],
  ['Canopy', 'roof over the cab: protects it from falling rock', 0, 9.6, 6.5],
  ['Cab', 'where the driver sits, about 7 m up', 3.1, 7.5, 7],
  ['Stairway', 'the only way up to the cab', -2.5, 2.2, 8.4],
  ['Retarder grids', 'the electric brake makes heat here', -3.2, 7.8, 5],
  ['Tires', 'about 4 m tall', 4.8, 2, -2.8],
  ['Payload', () => `the rock in the body: ${Math.round(S.payload)} t now (dash: PAYLOAD)`, 0, 9.5, -2.5],
  ['Blind zone', 'red areas: the driver can\'t see the ground there', -5, 0.5, 15],
];
function vocabPoints() {
  const out = [];
  const camPos = camera.position;
  truck.updateMatrixWorld();
  for (const [name, txt, x, y, z] of VOCAB_TRUCK) { const v = new THREE.Vector3(x, y, z).applyMatrix4(truck.matrixWorld); out.push({ name, txt: typeof txt === 'function' ? txt() : txt, v }); }
  // world features: the closest of each
  let bb = null, bd = 1e9; for (const b of W.berms) { if (b.kind !== 'edge') continue; const mx = (b.ax + b.bx) / 2, mz = (b.az + b.bz) / 2, d = Math.hypot(mx - camPos.x, mz - camPos.z); if (d < bd && d > 12) { bd = d; bb = { x: mx, z: mz, y: b.ay }; } }
  if (bb) out.push({ name: 'Berm', txt: 'pile of rock on the edge: a warning, not a wall', v: new THREE.Vector3(bb.x, bb.y + 2.5, bb.z) });
  const ang = Math.atan2(camPos.z, camPos.x), br = W.PIT.rim - W.PIT.bench * 1.6;
  out.push({ name: 'Bench', txt: 'a flat step in the pit wall (15 m high)', v: new THREE.Vector3(Math.cos(ang + 0.5) * br, -15, Math.sin(ang + 0.5) * br) });
  const rp = atS(C_ROAD(), W.RAMP_TOP_S + 120); out.push({ name: 'Haul ramp', txt: 'the road down into the pit, about 9 % steep', v: new THREE.Vector3(rp.x, rp.y + 3, rp.z) });
  out.push({ name: 'Crusher', txt: 'breaks the ore into small pieces', v: new THREE.Vector3(0, 24, -605) });
  out.push({ name: 'Shovel', txt: 'electric rope shovel: loads trucks in passes', v: new THREE.Vector3(W.SHOVEL.x, W.SHOVEL.y + 22, W.SHOVEL.z) });
  let lv = null, ld = 1e9; for (const o of others.lvs) { const d = Math.hypot(o.x - camPos.x, o.z - camPos.z); if (d < ld) { ld = d; lv = o; } }
  if (lv) {
    out.push({ name: 'Light vehicle', txt: 'a pickup: tiny next to a haul truck', v: new THREE.Vector3(lv.x, W.height(lv.x, lv.z) + 2.6, lv.z) });
    const wt = lv.m.userData.whipTop.clone(); lv.m.updateMatrixWorld(); wt.applyMatrix4(lv.m.matrixWorld);
    out.push({ name: 'Buggy whip', txt: 'tall flag so big trucks can see the pickup', v: wt });
  }
  return out;
}
function vocabTick() {
  const box = $('vocab');
  blindG.visible = S.vocab || SET.blind === 'always' || !!(lesson && lesson.blind && SET.blind !== 'off');
  if (!S.vocab) return;
  const W2 = innerWidth, H2 = innerHeight; let html = ''; const placed = [];
  for (const p of vocabPoints().sort((a, b) => b.v.distanceTo(camera.position) - a.v.distanceTo(camera.position)).reverse()) {
    const d = p.v.distanceTo(camera.position); if (d > 700) continue;
    const s = p.v.clone().project(camera); if (s.z > 1 || Math.abs(s.x) > 1.05 || Math.abs(s.y) > 1.05) continue;
    const x = (s.x + 1) / 2 * W2; let y = (1 - s.y) / 2 * H2, ok = false;
    for (let k = 0; k < 5 && !ok; k++) { ok = !placed.some(r => Math.abs(r.x - x) < 165 && Math.abs(r.y - y) < 40); if (!ok) y -= 40; }
    if (!ok) continue; placed.push({ x, y });
    html += `<div class="vl" style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px"><b>${p.name}</b><small>${p.txt}</small></div>`;
  }
  box.innerHTML = html;
}

// ---------- the dash ----------
function dashTick() {
  const lim = limitNow(), sp = kmh();
  $('dSpeed').textContent = Math.round(sp); $('dLimit').textContent = lim; $('dSpeedBox').classList.toggle('over', sp > lim + 3);
  $('dDir').textContent = S.dir > 0 ? 'F' : 'R'; $('dDir').classList.toggle('rev', S.dir < 0);
  $('dRet').innerHTML = [1, 2, 3, 4, 5].map(i => `<i class="${i <= S.ret ? 'on' : ''}"></i>`).join('') + `<span>${S.ret}</span>`;
  $('dPay').textContent = Math.round(S.payload) + ' t'; $('dPayBar').style.width = clamp(S.payload / TRUCK.payloadMax * 100, 0, 110) + '%';
  $('dPayLights').className = S.payload > 380 ? 'full' : S.payload > 280 ? 'near' : S.payload > 1 ? 'some' : '';
  $('dBody').textContent = S.body < 0.01 ? 'DOWN' : Math.round(S.body * 57.3) + '°'; $('dBody').classList.toggle('up', S.body > 0.01);
  const g = S.grade * 100 * (S.dir || 1); $('dGrade').textContent = (Math.abs(g) < 0.5 ? '0' : (g > 0 ? '▲' : '▼') + Math.abs(g).toFixed(0)) + ' %';
  const gr = S.grade * (Math.sign(S.v) || S.dir);
  $('dStop').textContent = Math.abs(S.v) > 0.5 ? Math.round(stoppingDistance(Math.abs(S.v), gr, S.payload, S.ret)) + ' m' : '--';
  $('dStopL').textContent = Math.abs(S.v) > 0.5 ? (S.payload > 50 ? '' : 'loaded: ' + Math.round(stoppingDistance(Math.abs(S.v), gr, 400, S.ret)) + ' m') : '';
  $('dGap').textContent = S.gap === null || S.gap === undefined ? '--' : Math.max(0, S.gap).toFixed(1); $('dGapBox').classList.toggle('over', S.gap !== null && S.gap !== undefined && S.gap < 4);
  $('dTemp').style.width = S.brakeTemp + '%'; $('dTempBox').classList.toggle('over', S.brakeTemp > 60);
  $('dEng').textContent = S.engine ? 'ENGINE ON' : 'ENGINE OFF'; $('dEng').classList.toggle('on', S.engine);
  if (S.timerOn) $('dTime').textContent = fmtTime(S.t - S.startT); $('dTimeBox').hidden = !(lesson && lesson.timed);
  document.body.classList.toggle('cab', S.view === 'cab'); document.body.classList.toggle('engineOn', S.engine);
  // the next target (arrow + distance)
  const t = stepTarget(); $('dNext').hidden = !t;
  if (t) {
    const l = toLocal(t.x, t.z), ang = Math.atan2(-l.x, l.z), d = Math.hypot(l.x, l.z);
    $('dArrow').style.transform = `rotate(${(ang * 57.3).toFixed(0)}deg)`; $('dDist').textContent = Math.round(d) + ' m';
    gpsShow(ang, d);
    const isSpot = t === SPOT;      // h6: the loading bay has its own outline and arrow: no green ring there (it was 6 m wide and misleading)
    ring.visible = ringPole.visible = !isSpot; const y = W.height(t.x, t.z); ring.position.set(t.x, y + 0.6, t.z); ringPole.position.set(t.x, y + 15, t.z);
  } else { ring.visible = ringPole.visible = false; $('gpsBox').hidden = true; }
  // the camera display frames
  const show = S.camDisp || S.camDispAuto && S.dir < 0;
  $('camDisp').hidden = !(show && S.view === 'cab' && S.inCab);
  $('camL1').textContent = S.dir < 0 ? 'REAR' : 'FRONT';
}

// ---------- h6: RETARDER lever + guide, BRAKE TEMP gauge, LOADING box, contextual buttons, yellow hint arrow ----------
function setupHud() {
  const lev = $('retLever');
  lev.innerHTML = '<div class="rlTitle">RETARDER</div>' + [0, 1, 2, 3, 4, 5].map(n => `<div class="rn" data-n="${n}"><span>${n ? n : 'OFF'}</span><em>SET</em></div>`).join('');
  const pick = (e) => {
    const list = [...lev.querySelectorAll('.rn')];
    let best = 0, bd = 1e9; for (const el of list) { const r = el.getBoundingClientRect(), d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)); if (d < bd) { bd = d; best = +el.dataset.n; } }
    setRet(best);
  };
  lev.addEventListener('pointerdown', (e) => { e.preventDefault(); try { lev.setPointerCapture(e.pointerId); } catch (x) { } lev.dataset.drag = '1'; pick(e); startAudio(); });
  lev.addEventListener('pointermove', (e) => { if (lev.dataset.drag === '1') pick(e); });
  for (const ev of ['pointerup', 'pointercancel']) lev.addEventListener(ev, () => { lev.dataset.drag = ''; });
  $('loadBrakeBtn').onclick = (e) => { e.preventDefault(); setLoadBrake(); startAudio(); };
  $('dash').addEventListener('click', () => document.body.classList.toggle('dashOpen'));
  const mb = $('moreBtn'), mp = $('morePanel');
  const place = () => { const r = mb.getBoundingClientRect(); mp.style.top = Math.round(r.bottom + 4) + 'px'; mp.style.left = Math.round(clamp(r.left, 6, innerWidth - mp.offsetWidth - 6)) + 'px'; };
  mb.onclick = (e) => { e.stopPropagation(); mp.hidden = !mp.hidden; mb.classList.toggle('on', !mp.hidden); if (!mp.hidden) place(); };
  mp.addEventListener('click', () => setTimeout(() => { mp.hidden = true; mb.classList.remove('on'); }, 0));
  document.addEventListener('pointerdown', (e) => { if (!mp.hidden && !mp.contains(e.target) && !mb.contains(e.target)) { mp.hidden = true; mb.classList.remove('on'); } });
  $('ptsChip').onclick = openList;
}
let hintEl = null;
function hint(el, html, anchorY) {      // one yellow arrow + note (same look as /assets/startsteps.js), only when the start-step arrow is not showing
  if (!hintEl) { hintEl = document.createElement('div'); hintEl.id = 'htHint'; hintEl.innerHTML = '<span class="ar">▶</span><span class="tx"></span>'; document.body.append(hintEl); }
  const ss = document.getElementById('ssHint'), busy = ss && ss.classList.contains('show');
  const cardOpen = ['startCard', 'doneCard', 'crashCard', 'qCard', 'mlistCard', 'setPanel'].some(id => !$(id).hidden);
  if (!el || busy || cardOpen || S.vocab) { hintEl.className = ''; return; }
  const r = el.getBoundingClientRect(); if (r.width < 2 || getComputedStyle(el).visibility === 'hidden') { hintEl.className = ''; return; }
  hintEl.querySelector('.tx').innerHTML = html;
  const right = r.left + r.width / 2 > innerWidth / 2;
  hintEl.className = 'show ' + (right ? 'toL' : 'toR');
  hintEl.querySelector('.ar').textContent = right ? '▶' : '◀';
  const hw = hintEl.offsetWidth, hh = hintEl.offsetHeight;
  const x = right ? r.left - hw - 4 : r.right + 4, y = clamp((anchorY ?? r.top + r.height / 2) - hh / 2, 46, innerHeight - hh - 4);
  hintEl.style.left = Math.round(clamp(x, 4, innerWidth - hw - 4)) + 'px'; hintEl.style.top = Math.round(y) + 'px';
  const dy = r.top + r.height / 2 - (y + hh / 2);       // the arrow stays lined up with its target when the note is moved
  hintEl.querySelector('.ar').style.transform = Math.abs(dy) > 2 ? `translateY(${Math.round(dy)}px)` : '';
}
function hudTick(dt) {
  const B = document.body, live = S.inCab && S.engine && S.view !== 'walk';
  B.classList.toggle('moving', Math.abs(S.v) > 0.3);
  B.classList.toggle('camOn', !$('camDisp').hidden);
  if (!B.classList.contains('touch')) { const r = $('dash').getBoundingClientRect(); $('retPanel').style.bottom = r.height ? Math.round(innerHeight - r.top + 8) + 'px' : ''; }
  else $('retPanel').style.bottom = '';
  // RETARDER guide and lever
  const a = retAdvice();
  B.classList.toggle('retShow', S.inCab && S.view !== 'walk');
  for (const el of $('retLever').querySelectorAll('.rn')) { const n = +el.dataset.n; el.classList.toggle('on', n === S.ret); el.classList.toggle('rec', a.kind === 'down' && n === a.rec); }
  const gtxt = a.kind === 'down' ? `<b class="dn">▼ ${a.pct} % DOWNHILL</b> · ${a.loaded ? 'LOADED' : 'empty'}`
    : a.kind === 'up' ? `<b class="up">▲ ${a.pct} % UPHILL</b> · ${a.loaded ? 'LOADED' : 'empty'}` : `<b>FLAT</b> (${a.pct} %) · ${a.loaded ? 'LOADED' : 'empty'}`;
  const adv = a.kind === 'down' ? `Retarder <b class="set">${a.rec}</b> · keep ≤ ${a.safe} km/h · save the brakes`
    : a.kind === 'up' ? 'Retarder OFF · throttle up the hill' : 'Retarder OFF · brakes only to stop';
  const spd = `<span class="${a.over ? 'bad' : 'ok'}">${Math.round(a.sp)}</span> / ${a.safe} km/h`;
  const html = `<div>${gtxt}</div><div>${adv}</div><div class="rgS">SPEED ${spd}${a.kind === 'down' && S.ret < a.rec ? ' · <b class="bad">more retarder!</b>' : a.kind === 'down' && S.ret > a.rec + 1 && a.sp < a.safe - 8 ? ' · ease off a notch' : ''}</div>`;
  const rg = $('retGuide'); if (rg.dataset.h !== html) { rg.dataset.h = html; rg.innerHTML = html; }
  // BRAKE TEMP gauge
  const bt = S.brakeTemp, word = bt > 88 ? 'OVERHEATED' : bt > 65 ? 'HOT' : bt > 35 ? 'WARM' : 'COOL';
  $('bgFill').style.width = bt.toFixed(0) + '%'; $('bgTxt').textContent = word; $('brakeGauge').className = word.toLowerCase();
  // contextual buttons (Rory: "a lot of those buttons are really close together"): BODY only when it can be used, LOAD BRAKE near the shovel
  const si = spotInfo(), nearShovel = si.d < 60 && (S.payload < 300 || SH.state !== 'idle');
  B.classList.toggle('needBody', S.body > 0.005 || (stopped() && S.payload > 5 && S.engine));
  B.classList.toggle('needLB', live && (nearShovel || S.loadBrake));
  // the LOADING box (it takes the GPS box's place near the shovel)
  const lbx = $('loadBox'), showLoad = S.inCab && S.view !== 'walk' && !S.done && ((si.d < 45 && (S.payload < 300 || SH.state !== 'idle')) || S.loadBrake);
  lbx.hidden = !showLoad; B.classList.toggle('loadBoxOn', showLoad);
  let hEl = null, hTxt = '';
  if (showLoad) {
    let head, body, cls = 'go', pct = 0;
    const turned = Math.abs(si.ang) > SPOT_TOL.ang, back = -si.along, side = si.side;
    if (S.loadBrake && si.d >= 45) { head = 'LOAD BRAKE ON'; body = 'The truck is held still. Release the <b>LOAD BRAKE</b> (<b>B</b>) to drive.'; hEl = $('loadBrakeBtn'); hTxt = 'Release the <b>LOAD BRAKE</b> to drive.'; }
    else if (SH.state === 'done' || (S.payload >= 300 && !S.loading)) {
      head = '✔ LOADED: ' + Math.round(S.payload) + ' t'; cls = 'done'; pct = 100;
      body = S.loadBrake ? 'The shovel honked once. Release the <b>LOAD BRAKE</b>, then forward, horn, go.' : `Forward (<b>R</b>), horn <b>${hc().fwd}×</b>, drive away.`;
      if (S.loadBrake) { hEl = $('loadBrakeBtn'); hTxt = 'Loaded! Release the <b>LOAD BRAKE</b>.'; }
    } else if (SH.state !== 'idle') {
      const p = SH.state === 'pause' ? '' : ` · pass ${Math.min(SH.pass + 1, SH.passes)} of ${SH.passes}`;
      head = 'LOADING' + p; pct = clamp(S.payload / 400 * 100, 0, 100);
      body = SH.state === 'pause' ? '<b>Paused:</b> stop on the spot with the LOAD BRAKE on.' : `<b>${Math.round(S.payload)} t</b> of about 400 t · stay stopped, LOAD BRAKE on`;
    } else if (si.ok) {
      head = '✔ ON THE SPOT'; cls = 'ok';
      if (!stopped()) body = '<b>STOP</b> now (brake).';
      else if (!S.engine) body = 'Start the engine.';
      else if (!S.loadBrake) { body = 'Set the <b>LOAD BRAKE</b> (<b>B</b>): the shovel starts loading.'; hEl = $('loadBrakeBtn'); hTxt = 'Set the <b>LOAD BRAKE</b>: that tells the shovel you are ready.'; }
      else body = 'LOAD BRAKE on: the shovel is starting…';
    } else {
      head = 'LOADING BAY'; const tips = [];
      if (turned) tips.push(`Turned ${Math.round(Math.abs(si.ang) * 57.3)}° off: pull forward and straighten up`);
      else if (Math.abs(side) >= SPOT_TOL.side) tips.push(`${Math.abs(side).toFixed(1)} m too far ${side > 0 ? 'RIGHT' : 'LEFT'}: pull forward, then back in more to the ${side > 0 ? 'left' : 'right'}`);
      if (back > SPOT_TOL.along) tips.push(`<b>Back up ${back.toFixed(back > 20 ? 0 : 1)} m</b>`);
      else if (back < -SPOT_TOL.along) tips.push(`<b>Too far back: go forward ${(-back).toFixed(1)} m</b>`);
      else if (!turned && Math.abs(side) < SPOT_TOL.side) tips.push('Stop here');
      body = tips.join(' · ') + (S.dir > 0 && back > SPOT_TOL.along && !turned ? ` (reverse: <b>R</b>, horn <b>${hc().rev}×</b>)` : '');
      cls = Math.abs(back) < 8 && !turned && Math.abs(side) < SPOT_TOL.side ? 'close' : 'go';
      pct = 0;
    }
    $('lbHead').innerHTML = head; $('lbBody').innerHTML = body; $('lbBar').style.width = pct.toFixed(0) + '%'; lbx.className = cls;
    // the little map: the bay (outline) seen from above, driver's front at the top; the dot is your truck
    const dot = $('lbDot'); if (si.ok || SH.state !== 'idle') { dot.style.left = '50%'; dot.style.top = '50%'; } else { dot.style.left = clamp(50 + side / 6 * 50, 6, 94) + '%'; dot.style.top = clamp(50 - back / 12 * 50, 4, 96) + '%'; }
    dot.style.transform = 'translate(-50%, -50%) rotate(' + (-si.ang * 57.3).toFixed(0) + 'deg)';
    $('lbMap').hidden = SH.state !== 'idle' || cls === 'done';
  }
  if (showLoad) $('gpsBox').hidden = true;
  // the loading bay's arrow bobs, and only shows while it matters
  bay.visible = S.payload < 300 || SH.state !== 'idle';
  bayArrow.visible = bay.visible && SH.state === 'idle' && !spotted();
  bayArrow.position.y = W.height(SPOT.x, SPOT.z) + 12 + Math.sin(S.t * 3) * 1.2;
  // retarder hint (downhill and not enough retarder) when there's nothing about loading to say
  if (!hEl && live && a.kind === 'down' && a.pct >= 4 && S.ret < a.rec && Math.abs(S.v) > 1) {
    hEl = $('retLever').querySelector(`.rn[data-n="${a.rec}"]`); hTxt = `Downhill ${a.pct} %: set the <b>RETARDER</b> to <b>${a.rec}</b>` + (coarse ? '' : ' (<kbd>E</kbd>)');
  }
  // on a phone the note sits beside the top of the lever (the yellow SET tag marks the notch), so it doesn't cover the GPS box
  // (on a laptop it sits to the right of the whole lever, so it doesn't cover notch 5)
  let anchorY;
  if (hEl && hEl.classList.contains('rn')) { if (B.classList.contains('touch')) anchorY = $('retInfo').getBoundingClientRect().bottom + 34; else hEl = $('retLever'); }
  hint(hEl, hTxt, anchorY);
}

// ---------- settings, cards, buttons ----------
function openSettings() { $('setPanel').hidden = false; $('setBtn').classList.add('on'); }
function closeSettings() { $('setPanel').hidden = true; $('setBtn').classList.remove('on'); }
function openList() {
  $('mlistSum').textContent = `Points: ${S.points}. Each mistake costs 1 point.`;
  $('mlistOl').innerHTML = MISTAKES.map(m => `<li><b>${m.title}</b><small>${m.why}</small></li>`).join('') || '<li>No mistakes yet.</li>';
  $('mlistCard').hidden = false;
}
function setupUI() {
  const sel = $('lessonSel'), btns = $('lessonBtns');
  for (let i = 1; i <= 9; i++) {
    const L = LESSONS[i], o = document.createElement('option'); o.value = String(i); o.textContent = `${i}. ${L.title}`; sel.append(o);
    const b = document.createElement('button'); b.textContent = `${i}. ${L.title}`; b.onclick = () => { pick = i; btns.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); $('lessonInfo').textContent = L.info + ' About ' + L.time + '.'; }; btns.append(b);
  }
  let pick = +(Q.get('lesson') || 1); btns.children[pick - 1] && btns.children[pick - 1].click();
  $('goBtn').onclick = () => { $('startCard').hidden = true; startLesson(pick); startAudio(); };
  sel.onchange = () => startLesson(+sel.value);
  $('viewBtn').onclick = cycleView; $('camBtn').onclick = toggleCam; $('vocabBtn').onclick = toggleVocab;
  $('setBtn').onclick = (e) => { e.stopPropagation(); if ($('setPanel').hidden) openSettings(); else closeSettings(); };
  $('mistBtn').onclick = openList; $('resetBtn').onclick = () => startLesson(S.lesson);
  $('actBtn').onclick = action;
  $('mlistClose').onclick = () => $('mlistCard').hidden = true; $('mlistRestart').onclick = () => startLesson(S.lesson);
  $('againBtn').onclick = () => startLesson(S.lesson); $('nextBtn').onclick = () => startLesson(S.lesson + 1); $('freeBtn').onclick = () => { $('doneCard').hidden = true; };
  $('crashReset').onclick = () => startLesson(S.lesson);
  document.addEventListener('pointerdown', (e) => { if (!$('setPanel').hidden && !$('setPanel').contains(e.target) && e.target !== $('setBtn')) closeSettings(); });
  const bind = (id, k, after) => { const el = $(id); el.value = SET[k]; el.onchange = () => { SET[k] = el.value; saveSet(); if (after) after(); }; };
  bind('sMode', 'mode'); bind('sHorn', 'horn', () => { $('hornCode').textContent = hc().name; if (lesson) showGoal(); }); bind('sSound', 'sound', () => { if (SET.sound !== 'on') audioStop(false); else { startAudio(); audioResume(); } });
  bind('sQuality', 'quality', () => say('Graphics change: press RESTART or reload the page.', 3)); bind('sTouch', 'touch', setupTouch); bind('sBlind', 'blind');
  $('hornCode').textContent = hc().name;
  const keysHtml = [['W / S', 'throttle / service brake'], ['A / D', 'steer left / right'], ['R', 'direction: forward ↔ reverse (stop first)'], ['Q / E', 'RETARDER lever less / more (OFF, 1 to 5): holds your speed downhill. Use the notch marked SET'], ['B', 'LOAD BRAKE on / off (at the shovel: on the spot, stopped, LOAD BRAKE on = loading starts)'], ['U / J (hold)', 'dump body raise / lower'], ['H', 'horn (tap 1, 2 or 3 times)'], ['Enter', 'climb in · start / stop the engine'], ['V', 'view: cab · chase · walk-around'], ['C', 'camera display (front, right side, rear)'], ['G', 'VOCAB labels on / off'], ['P', 'pause'], ['M', 'mistakes list'], ['Esc', 'settings'], ['Mouse drag', 'look around (double-click = straight ahead)']];
  $('keysTable').innerHTML = keysHtml.map(([k, v]) => `<tr><td><kbd>${k}</kbd></td><td>${v}</td></tr>`).join('');
  $('helpKeys').innerHTML = $('keysTable').innerHTML;
}

// ---------- the main loop ----------
let last = performance.now();
function simStep(dt) {
  if (S.paused || (!$('startCard').hidden && !S.auto)) return;
  S.t += dt;
  if (S.auto) S.auto(dt); else readControls(dt);
  hornTick();
  walkTick(dt);
  if (!S.crashed) { physics(dt); rules(dt); }
  shovelTick(dt);
  trafficTick(dt);
  lessonTick(dt);
  // dust from our own tires
  if (Math.abs(S.v) > 3 && Math.random() < (lowGfx() ? 0.35 : 0.7)) { for (const sx of [-4, 4]) { const p = toWorld(sx, -3); PART.emit(p.x, S.y + 0.6, p.z, (Math.random() - 0.5) * 2, 1, (Math.random() - 0.5) * 2, 2.2, 0.74, 0.64, 0.52, 0.32, 3.2, 0, 2.6); } }
  if (tipT > 0 && (tipT -= dt) <= 0) $('tip').hidden = true;
  if (msgT > 0 && (msgT -= dt) <= 0) $('msg').hidden = true;
}
function render(dt) {
  truck.position.set(S.x, S.y, S.z); truck.rotation.set(-S.pitch, S.h, S.roll);
  poseTruck(truck, S.steer, S.dist, S.body, S.payload / TRUCK.payloadMax);
  truck.visible = true;
  sun.position.set(S.x + 120, S.y + 200, S.z + 80); sun.target.position.set(S.x, S.y, S.z);
  placeCamera(dt);
  PART.tick(dt); PART.mat.uniforms.scale.value = innerHeight * 0.9;
  const W2 = innerWidth, H2 = innerHeight;
  renderer.setScissorTest(false); renderer.setViewport(0, 0, W2, H2);
  renderer.render(scene, camera);
  if (!$('camDisp').hidden) {
    renderer.setScissorTest(true);
    const draw = (el, cam) => { const r = el.getBoundingClientRect(); if (r.width < 4) return; cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); const y = H2 - r.bottom; renderer.setViewport(r.left, y, r.width, r.height); renderer.setScissor(r.left, y, r.width, r.height); renderer.render(scene, cam); };
    draw($('camV1'), S.dir < 0 ? camB : camF); draw($('camV2'), camR);
    renderer.setScissorTest(false);
  }
  vocabTick(); dashTick(); hudTick(dt); soundTick(dt);
}
function frame(now) {
  const dt = clamp((now - last) / 1000, 0, 0.1); last = now;
  padPoll(); simStep(dt); render(dt);
  requestAnimationFrame(frame);
}
function resize() { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
addEventListener('resize', resize);

// ---------- test hook (Playwright drives the truck through this) ----------
function pursuit(tx, tz, kmhWant, reverse) {        // returns controls to drive toward a point
  const l = toLocal(tx, tz); const d = Math.hypot(l.x, l.z);
  let steer;
  if (!reverse) steer = clamp(Math.atan2(l.x, Math.max(l.z, 1)) * 2.2, -1, 1);
  else steer = clamp(Math.atan2(l.x, Math.max(-l.z, 1)) * 2.2, -1, 1);
  const sp = kmh(), want = Math.min(kmhWant, 4 + d * 0.9);
  return { steer, thr: sp < want - 1 ? 1 : sp < want ? 0.3 : 0, brake: sp > want + 3 ? 1 : 0, d };
}
window.HAUL = {
  S, ctl, SH, MISTAKES, W, LESSONS, SPOT, others, keys, PART, look,
  start(n, opts = {}) { Object.assign(SET, opts); $('startCard').hidden = true; startLesson(n); return this.state(); },
  keyAction, action, hornDown, hornUp, setDir, setView, toggleCam, toggleVocab, cycleView,
  honk(n) { for (let i = 0; i < n; i++) { hornDown(); this.advance(0.15); hornUp(); this.advance(0.25); } this.advance(1.0); return S.horn.last; },
  advance(sec, fn) { const old = S.auto; S.auto = fn || ((dt) => { ctl.thr = 0; ctl.brake = 0; ctl.steer = 0; ctl.bodyUp = ctl.bodyDown = 0; }); const n = Math.round(sec * 30); for (let i = 0; i < n; i++) simStep(1 / 30); S.auto = old; return this.state(); },
  // drive to (x, z) at a speed, forward or reverse; stops there. Uses the retarder on downhills.
  goTo(x, z, kmhWant = 20, opts = {}) {
    const rev = !!opts.reverse, tol = opts.tol || 4, maxT = opts.maxT || 240; let t = 0;
    if ((rev && S.dir > 0) || (!rev && S.dir < 0)) { this.stop(); setDir(rev ? -1 : 1); }
    if (!opts.noHorn && Math.abs(S.v) < 0.1) this.honk(rev ? hc().rev : hc().fwd);
    while (t < maxT) {
      let want = kmhWant;
      if (S.gap !== null && S.gap !== undefined && S.gap < 5.5) want = Math.min(want, Math.max(0, (S.gap - 4.3) * 10));
      want = Math.min(want, limitNow() - 2);
      const p = pursuit(x, z, want, rev);
      if (p.d < tol || (opts.until && opts.until())) break;
      const down = -S.grade * (Math.sign(S.v) || S.dir);
      this.advance(0.2, () => { ctl.steer = p.steer; ctl.thr = p.thr; ctl.brake = opts.retarder !== false && down > 0.03 ? 0 : p.brake; ctl.bodyUp = ctl.bodyDown = 0; S.ret = down > 0.03 ? Math.min(5, retAdvice().rec + (kmh() > kmhWant ? 1 : 0)) : 0; });
      t += 0.2; if (S.crashed || S.done) break;
    }
    if (!opts.roll) this.stop();
    return this.state();
  },
  stop() { let t = 0; while (Math.abs(S.v) > 0.05 && t < 60) { this.advance(0.2, () => { ctl.thr = 0; ctl.brake = 1; ctl.steer = 0; }); t += 0.2; } return this.state(); },
  // follow road id from s0 to s1 in the right lane (reverse direction if s1 < s0)
  followRoad(id, s0, s1, kmhWant = 25) {
    const step = s1 > s0 ? 20 : -20; let st;
    for (let s = s0; step > 0 ? s <= s1 : s >= s1; s += step) { const p = roadPose(id, s, 1, step < 0); st = this.goTo(p.x, p.z, kmhWant, { roll: true, tol: 9, noHorn: s !== s0 }); if (S.crashed || S.done) break; }
    return st;
  },
  walkAll() { S.view = 'walk'; let t = 0; while (!S.walkDone && t < 40) { this.advance(0.2, () => { ctl.autoWalk = 1; }); t += 0.2; } ctl.autoWalk = 0; return S.walkDone; },
  pick(nx, ny) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(nx, ny), camera); const h = rc.intersectObject(scene, true).filter(q => !q.object.material.transparent && q.object.type !== "Points")[0]; if (!h) return null; const o = h.object; const p = o.geometry.parameters; o.updateMatrixWorld(); const lp = truck.worldToLocal(h.point.clone()); return { geo: o.geometry.type, p, color: o.material.color && o.material.color.getHexString(), local: [lp.x.toFixed(2), lp.y.toFixed(2), lp.z.toFixed(2)], dist: h.distance.toFixed(2) }; },
  lanePose: roadPose, atS, stepTarget, spotted, spotInfo, setLoadBrake, setRet, retAdvice, render: () => render(1 / 30), limitNow, inBlind, stoppingDistance,
  tiltInput: (v) => { TILT.ext = v ? { steer: clamp(+v.steer || 0, -1, 1) } : null; },
  state: () => ({ t: +S.t.toFixed(1), lesson: S.lesson, step: S.step, done: S.done, crashed: S.crashed, x: +S.x.toFixed(1), z: +S.z.toFixed(1), y: +S.y.toFixed(1), h: +S.h.toFixed(2), kmh: +kmh().toFixed(1), dir: S.dir, ret: S.ret, payload: Math.round(S.payload), body: +S.body.toFixed(2), engine: S.engine, inCab: S.inCab, view: S.view, points: S.points, mistakes: MISTAKES.map(m => m.title + ' @' + m.x + ',' + m.z), shovel: SH.state, pass: SH.pass, grade: +(S.grade * 100).toFixed(1), walk: S.walkChecks.length, gap: S.gap, loadBrake: !!S.loadBrake, brakeTemp: +S.brakeTemp.toFixed(1), rec: retAdvice().rec }),
};

// ---------- go ----------
setupUI(); setupHud(); setupTouch(); setupTilt(); setupVibration(); resize();
startLesson(+(Q.get('lesson') || 1));
$('startCard').hidden = Q.get('skipstart') === '1';
requestAnimationFrame(frame);
