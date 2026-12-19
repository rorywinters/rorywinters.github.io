// ==========================================================
//  MOTOCROSS PRACTICE - V2 (build mx-2, DRAFT)  ·  mx-40 Dec 4 2026: every new lesson starts with the bike shut down (quick startup with the arrows, the 0 and settings kept), laptops get key notes  ·  mx-37/38 Dec 4 2026: start-step arrows, lessons 1-6 three times as long, phone: tilt steering by default, extra buttons hide while riding
//  mx-2: controller map on screen (Settings > Controller: Auto / Xbox / PlayStation / Generic; KEYS button),
//   hold-to-stand (hold Numpad 8 or top-row 7, controller X, phone STAND; let go = sit; E = backup toggle).
//  Rory: "a dirt plot that's just kind of like a motocross track. Then you could have a
//  stripped-down motorcycle that's more like a motocross bike, and that'll help them get
//  used to the leaning."
//  TEACHING FOCUS: LEANING. Lean gauge (with the grip limit), speed, counter-steer sign,
//  body position (STAND over bumps and jumps, SIT in turns).
//  Physics: the Road Ready motorcycle model (moto/physics.js): handlebars at walking speed,
//  lean at speed (tan(lean) = v^2 / (g r)), counter-steer, eased steering, friction circle,
//  low-side falls. Tuned for dirt, plus berms (bank), jumps (air, pitch, landings), whoops.
//  No traffic rules or signals.
//  CONTROLS: W / Up = throttle (Shift = full), A D / Left Right = lean, S / Down = both brakes, Space / V = rear brake,
//   F = front brake, V = rear brake, hold 8 / 7 = stand (E = toggle), K = kill switch, Enter = start engine,
//   C = view, B = VOCAB, R = pick the bike up, P = pause, M = mistakes, Esc = settings.
//  Phones: LEAN pad, THROTTLE lever (springs back), brakes, STAND, KILL, START, RESET; TILT.
//  Game controller (USB or Bluetooth): Gamepad API, auto-detected (see padPoll). Left stick BACK = pull on the bars (mx-33).
//  LESSONS (?lesson=1..8 or ?lesson=free, ?mode=test, ?diff=rider).
//  Test hook: window.MX (start, advance, auto, state, press, release, vocab ...).
// ==========================================================
import * as THREE from 'three';
import { buildDirtTrack } from './dirt-track.js?v=11';
import { makeDirtBike } from './bike.js?v=11';
import { makeRagdoll } from './ragdoll.js?v=1';

const $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search);
const DEG = Math.PI / 180, G = 9.81, WB = 1.48;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const smooth = (x, a, b) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const toward = (x, t, r) => (Math.abs(t - x) <= r ? t : x + Math.sign(t - x) * r);
const fmtT = (t) => { const m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1); };

// ---------- settings (saved in this browser; ?mode=test etc. override) ----------
const SET = Object.assign({ ovalDir: 'left', bike: '250', diff: 'learner', mode: 'practice', cam: 'chase', zoom: 'normal', sound: 'on', touch: 'auto', pad: 'auto', keys: 'on', gauge: 'off' },
  (() => { try { return JSON.parse(localStorage.getItem('mx-settings') || '{}'); } catch (e) { return {}; } })());
for (const k of Object.keys(SET)) if (Q.get(k)) SET[k] = Q.get(k);
if (SET.pad === 'standard') SET.pad = 'auto';                          // mx-1 setting names
if (!['auto', 'xbox', 'ps', 'generic', 'joystick'].includes(SET.pad)) SET.pad = 'auto';
const saveSet = () => { try { localStorage.setItem('mx-settings', JSON.stringify(SET)); } catch (e) { } };
const learner = () => SET.diff !== 'rider';
const testMode = () => SET.mode === 'test';

// ==========================================================
//  TUNING (change the numbers here). Dirt bikes are lighter and quicker to lean than road bikes.
// ==========================================================
export const TUNE = {
  // mx-7 (Rory, Dec 2 2026): about 3x more responsive (was STEER_W 4.2, BACK 4.8, RATE 2.2, BAR_RATE 90, LEAN_RATE 50, LEAN_TAU 0.14, YAW_TAU 0.12)
  STEER_W: 12.6, STEER_W_BACK: 14.4, STEER_RATE: 6.6, // how fast A / D (and the pad / tilt / stick) build up and let go
  MAX_BAR: 30, BAR_RATE: 270, LOW_SPEED_G: 0.5,        // handlebars at walking speed
  LEAN_LEARNER: 40, LEAN_RIDER: 50,   // mx-22: was 35 / 46                   // degrees at full input (Learner stays just inside the grip of hard dirt)
  LEAN_RATE: 150, LEAN_TAU: 0.047,                     // degrees per second, seconds
  COUNTER_MAX: 4,                                     // degrees: the counter-steer flick of the bars
  BLEND_LOW: 6, BLEND_HIGH: 18,                       // km/h: handlebars below, lean above
  YAW_TAU: 0.04,
  PHONE_TURN_GAIN: 3, PHONE_GAS_GAIN: 3.6,           // mx-7: phone turn-to-steer and tilt-forward throttle (were 1 and 1.2)
  POW: 8.4, VMAX: 21, LAUNCH: 0.75,                                 // mx-13 (Rory): punchier throttle (was POW 5.6)
                                  // m/s^2 at full throttle (low speed), top speed m/s (about 75 km/h)
  ROLL: 0.35, DRAG: 0.0035, ENGINE_BRAKE: 0.7,
  FRONT: 6.2, REAR: 3.0,                              // m/s^2 with each brake fully on
  KEY_GAS: 0.65,                                      // W alone = a steady throttle; Shift + W = full
  WARN_AT: 0.88,                                      // grip used (of the limit) where the gauge turns yellow and NEAR THE LIMIT shows
};
const GRIP = { track: 0.92, berm: 0.98, pad: 0.92, loose: 0.66, grass: 0.6, out: 0.6 };   // mx-9 (Rory): falls less (was 0.8 / 0.85 / 0.8 / 0.55 / 0.5)
const SURF_NAME = { track: 'hard-packed dirt', berm: 'the berm', pad: 'the pit area', loose: 'loose dirt at the edge', grass: 'grass', out: 'grass' };

// ---------- renderer, scene, camera ----------
const view = $('view');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, matchMedia('(pointer: coarse)').matches ? 1.5 : 2));   // mx-47 (Rory, Dec 18 2026): blurry on his desktop: computers draw at full sharpness (up to 2x), phones stay at 1.5x for speed
view.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xa9cbe8);
scene.fog = new THREE.Fog(0xc4d8ea, 140, 460);
scene.add(new THREE.HemisphereLight(0xeaf3ff, 0x6b5a40, 1.3));   // mx-32: a little less flat fill, a little more sun = more shape on the bumps
const sun = new THREE.DirectionalLight(0xffffff, 1.75); sun.position.set(-0.5, 1, 0.35); scene.add(sun);
const camera = new THREE.PerspectiveCamera(62, 1, 0.08, 1500);
const TRACK = ['jumps', 'oval', 'whoops', 'rollers', 'berms'].includes(Q.get('track')) ? Q.get('track') : 'main';   // mx-16: ?track=oval = the flat track      // mx-15: ?track=jumps loads the 10-tabletop jump line
const T = buildDirtTrack(THREE, { layout: TRACK, dir: SET.ovalDir === 'right' ? 'right' : 'left' });
scene.add(T.group);
const BIKE = makeDirtBike(THREE, { number: '17' });
scene.add(BIKE.root);
const RAG = makeRagdoll(THREE, scene, BIKE.MAT);      // mx-30 (Rory): ragdoll crashes instead of a stiff tumble
const shadowG = new THREE.Group(); scene.add(shadowG);
const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false }));
shadow.rotation.x = -Math.PI / 2; shadow.scale.set(0.9, 2.2, 1); shadowG.add(shadow);
const lessonG = new THREE.Group(); scene.add(lessonG);
function resize() {
  const w = innerWidth, h = innerHeight; renderer.setSize(w, h); camera.aspect = w / h;
  camera.fov = w / h < 1.6 ? 66 : 60; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

// ==========================================================
//  RIDER + BIKE STATE
// ==========================================================
const P = {};
function resetBike(x, z, h, opt = {}) {
  Object.assign(P, {
    x, z, h, y: T.heightAt(x, z), v: opt.v || 0, vy: 0, air: false, airT: 0, maxY: 0, lean: 0, bar: 0, barLow: 0, steerK: 0, steerKV: 0,
    pitch: 0, pitchCtl: 0, wh: 0, whV: 0, gas: 0, gasK: 0, front: 0, rear: 0, stand: false, engine: !!opt.engine, kill: opt.kill || 'run',
    fallen: null, yawRate: 0, counter: 0, bounce: 0, slideT: 0, overT: 0, warn: '', s: 0, d: 0, surf: 'pad', mu: 0.8, bank: 0, lip: null,
    skid: '', hold: !!opt.hold, landed: null, grip: 0,
  });
  P.y = T.heightAt(x, z); P.pitch = groundPitch(x, z, h);
  const pr = T.project(x, z); P.s = pr.s; P.d = pr.d;
  SAFE.length = 0; SAFE.push({ x, z, h, t: 0 });
}
const SAFE = [];
function groundPitch(x, z, h) { const fx = Math.sin(h), fz = Math.cos(h); return Math.atan2(T.heightAt(x + fx * 0.75, z + fz * 0.75) - T.heightAt(x - fx * 0.73, z - fz * 0.73), 1.48); }
function groundBank(x, z, h) { const rx = -Math.cos(h), rz = Math.sin(h); return Math.atan2(-(T.heightAt(x + rx * 0.5, z + rz * 0.5) - T.heightAt(x - rx * 0.5, z - rz * 0.5)), 1.0); }

// ==========================================================
//  INPUT: keyboard, touch, tilt, game controller, autopilot (tests)
// ==========================================================
const keys = new Set();
const touch = { on: false, lean: null, thr: 0, fb: false, rb: false, stand: false };
const AUTO = { on: false, out: null, plan: null };
const SCRIPT = { on: false, steer: 0, gas: 0, front: 0, rear: 0 };
function readInputs(dt) {
  const k = (c) => keys.has(c);
  let steer = ((k('KeyD') || k('ArrowRight')) ? 1 : 0) - ((k('KeyA') || k('ArrowLeft')) ? 1 : 0);
  const shift = k('ShiftLeft') || k('ShiftRight');
  const keyGasT = (k('KeyW') || k('ArrowUp')) ? (shift ? 1 : TUNE.KEY_GAS) : 0;
  P.gasK = toward(P.gasK || 0, keyGasT, (keyGasT > (P.gasK || 0) ? 5 : 6) * dt)   /* mx-13: throttle snaps on faster (was 2.2) */;     // keys roll the throttle on smoothly
  let gas = P.gasK;
  const both = k('KeyS') || k('ArrowDown');
  let front = Math.max(both ? 0.75 : 0, k('KeyF') ? 1 : 0), rear = Math.max(both ? 1 : 0, k('KeyV') || k('Space') ? 1 : 0);   // mx-12 (Rory): Space = rear (back) brake
  let usingPad = false;
  if (touch.lean !== null) { steer = touch.lean; usingPad = true; }
  gas = Math.max(gas, touch.thr);
  if (touch.fb) { front = 1; if (TUT()) rear = 1; } if (touch.rb) rear = 1;   // mx-41: in Training the one BRAKE button works both brakes
  const tl = readTilt();
  const ps = PD && !TILT.ext ? PD.steer() : null;              // mx-3: TURN TO STEER (hold the phone like handlebars), full lock = setting
  if (tl && !usingPad && !steer) steer = clamp((ps !== null ? ps : tl.steer) * TUNE.PHONE_TURN_GAIN, -1, 1);
  if (PD && PD.sliderOn()) gas = Math.max(gas, PD.throttle().v);  // mx-3: THROTTLE SLIDER on the left edge (springs back)
  if (tl) { if (tl.fwd > 0.05) gas = Math.max(gas, clamp(tl.fwd * TUNE.PHONE_GAS_GAIN, 0, 1)); else if (tl.fwd < -0.08) { const b = clamp(-tl.fwd * 1.3, 0, 1); front = Math.max(front, b * 0.75); rear = Math.max(rear, b); } }
  if (PAD.active) {
    if (PAD.lean) steer = PAD.lean;
    gas = Math.max(gas, PAD.thr); front = Math.max(front, PAD.front); rear = Math.max(rear, PAD.rear);
  }
  // mx-33 (Rory, Dec 3 2026): pull the left stick BACK = pull on the bars / weight back: the front comes up more easily
  let back = PAD.active ? (PAD.back || 0) : 0;
  if (SCRIPT.on) { ({ steer, gas, front, rear } = SCRIPT); back = SCRIPT.back || 0; }
  if (AUTO.on && AUTO.out) { ({ steer, gas, front, rear } = AUTO.out); back = 0; }
  return { steer: clamp(steer, -1, 1), gas: clamp(gas, 0, 1), front: clamp(front, 0, 1), rear: clamp(rear, 0, 1), back: clamp(back, 0, 1) };
}
// critically damped ease (moto/physics.js, build 37): smooth, no overshoot
function ease(key, target, dt) {
  const back = Math.abs(target) < Math.abs(P[key] || 0) - 1e-3;
  const w = back ? TUNE.STEER_W_BACK : TUNE.STEER_W, vk = key + 'V';
  let x = P[key] || 0, xv = P[vk] || 0;
  const n = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / n;
  for (let i = 0; i < n; i++) { xv += (w * w * (target - x) - 2 * w * xv) * h; xv = clamp(xv, -TUNE.STEER_RATE, TUNE.STEER_RATE); x += xv * h; }
  P[key] = clamp(x, -1, 1); P[vk] = xv; return P[key];
}

// ==========================================================
//  PHYSICS STEP
// ==========================================================
const maxLean = () => (learner() ? TUNE.LEAN_LEARNER : TUNE.LEAN_RIDER) * DEG;
let simT = 0;
function physStep(dt, inp) {
  if (P.fallen) return fallStep(dt);
  if (P.hold) { P.v = 0; P.vy = 0; }
  const gas = P.engine ? inp.gas : 0;
  P.gas = gas; P.front = inp.front; P.rear = inp.rear;
  ease('steerK', inp.steer, dt);
  const s = P.steerK;
  const v = P.v, kmh = v * 3.6;
  const surf = T.surfaceAt(P.x, P.z);
  P.surf = surf; P.mu = ((surf === 'grass' || surf === 'loose') && !isRace()) ? 0.9 : (GRIP[surf] || 0.6);   // mx-27: grass / loose dirt ride well outside the race
  const feat = Math.abs(P.d) < 5 ? T.featureAt(P.s) : null;
  P.feat = feat;
  const fx = Math.sin(P.h), fz = Math.cos(P.h);
  if (!P.air) {
    P.bank = groundBank(P.x, P.z, P.h);
    // ---- engine, rolling, slope, brakes (friction circle)
    let acc = 0;
    if (P.engine) {
      acc += gas * TUNE.POW * Math.max(0, 1 - v / TUNE.VMAX) * (v < 3 ? TUNE.LAUNCH + v * (1 - TUNE.LAUNCH) / 3 : 1);
      if (gas < 0.03 && v > 1) acc -= TUNE.ENGINE_BRAKE * (0.5 + v / 20);
    }
    if (v > 0.05) acc -= TUNE.ROLL + TUNE.DRAG * v * v;
    acc -= G * Math.sin(P.pitch);
    const rel = P.lean - P.bank;
    const lat = Math.tan(Math.abs(rel));
    const room = Math.sqrt(Math.max(0, P.mu * P.mu - lat * lat)) * G;
    let brakeDec = inp.front * TUNE.FRONT + inp.rear * TUNE.REAR;
    P.skid = '';
    if (v > 3 && inp.front > 0.3 && Math.abs(rel) > 12 * DEG && inp.front * TUNE.FRONT > 0.85 * room)
      return fall('Front brake while leaning', 'You grabbed the front brake while leaning ' + Math.round(Math.abs(P.lean) / DEG) + '°, and the front tyre slid out (a low-side). Brake BEFORE the turn, while the bike is straight up.');
    if (v > 0.3 && brakeDec > room) { P.skid = inp.front > 0.3 ? 'front' : 'rear'; brakeDec = room * 0.9; }
    if (v > 0.02) acc -= brakeDec;
    let nv = v + acc * dt;
    if (nv < 0) nv = 0;
    if (nv < 0.05 && (inp.front + inp.rear > 0.1 || gas < 0.03)) nv = 0;
    P.v = nv;
    // ---- mx-28 (Rory, Dec 2 2026): WHEELIE / CATWALK. "If you give it too much, I want the front end to come up and possibly go over."
    // The bike pivots on the back wheel. Throttle (drive) lifts the front; gravity pulls it down until the BALANCE POINT (about 50°),
    // past which it keeps going over. Feather the throttle to hold it (a catwalk); the REAR BRAKE pulls the front down.
    // Sitting back makes it come up easier than standing (weight forward). Past 80° you loop out (fall over backwards).
    {
      const aD = P.engine ? gas * TUNE.POW * Math.max(0, 1 - v / TUNE.VMAX) * (v < 3 ? TUNE.LAUNCH + v * (1 - TUNE.LAUNCH) / 3 : 1) : 0;
      // only the top of the throttle lifts the front (W alone = steady throttle never wheelies; Shift + W / full slider can)
      // mx-33: pulling back on the bars (left stick back) lets the front come up from less throttle, and lifts harder
      const bk = inp.back || 0, gTop = 0.75 - 0.35 * bk;
      const lift = aD * clamp((gas - gTop) / (1 - gTop), 0, 1) * 1.35 * (1 + 0.6 * bk) * clamp(1 - kmh / 75, 0.2, 1);   // higher gears (faster) lift less
      const b0 = ((P.stand ? 56 : 62) - 5 * bk) * DEG, phi = b0 + P.wh * (90 * DEG - b0) / (55 * DEG);   // balance point about 55°
      let tq = 0.5 * (lift * Math.sin(phi) - G * Math.cos(phi)) - 2.2 * P.whV - inp.rear * TUNE.REAR * 1.2 * Math.sin(phi) - (gas < 0.03 && P.engine ? 0.5 : 0);
      if (P.wh <= 0 && tq <= 0) { P.wh = 0; P.whV = 0; }
      else {
        P.whV += tq * dt; P.wh += P.whV * dt;
        if (P.wh < 0) { P.wh = 0; P.whV = 0; }
        if (P.wh > 80 * DEG) { const w = P.wh; fall('Looped out', 'Too much throttle: the front came up past the balance point and the bike went over backwards. To hold a wheelie (a catwalk), ease off the throttle as the front rises, and tap the REAR brake ({REAR}) to bring the front down.', 'back'); if (P.fallen) P.fallen.pt = w; P.wh = 0; P.whV = 0; return; }
      }
    }
    // ---- grip limit: too much lean = low-side
    const standFlat = P.stand && feat && feat.kind === 'flat' && Math.abs(P.lean) > 18 * DEG;
    const muEff = P.mu * (standFlat ? 0.92 : 1);
    P.grip = lat / muEff;
    P.warn = P.wh > 50 * DEG ? 'TOO HIGH! Ease off or tap the REAR brake' : P.wh > 6 * DEG ? 'WHEELIE!' : '';
    const safeSlow = P.donut || (P.donutGrace > 0) || kmh < 20;   // mx-32: slow tight circles and donuts don't take you down
    if (v > 2 && lat > muEff && safeSlow) { P.overT = 0; P.warn = P.donut ? 'DONUT!' : 'SLIDING (slow, you\'ll hold it)'; }
    else if (v > 2 && lat > muEff) {
      P.overT += dt; P.warn = 'SLIDING!';
      if (P.overT > 1.2) return fall('Too much lean', 'Too much lean (' + Math.round(Math.abs(P.lean) / DEG) + '°) for the grip on ' + SURF_NAME[surf] + '. The tyres slid out: a low-side. Go slower into the turn, so you need less lean' + (surf === 'loose' || surf === 'grass' ? ', and stay on the packed dirt.' : '.'));
    } else { P.overT = Math.max(0, P.overT - dt); if (v > 2 && P.grip > TUNE.WARN_AT) P.warn = 'NEAR THE GRIP LIMIT'; }
    // ---- mx-16 (Rory): POWER SLIDE. Leaned over with the throttle on, the back tyre has to give both sideways grip and drive.
    // Past its grip it breaks loose: the back end steps out, the bike turns tighter into the corner and throws a lot of dirt.
    // Bigger engines break loose sooner (a 450 does it easily, an 85 hardly ever). Berms hold the tyre, so less slide there.
    // A little slide is how fast riders turn; too much for too long on a flat turn and it slides right out from under you.
    {
      const drive = gas * TUNE.POW * Math.max(0, 1 - v / TUNE.VMAX) / G;         // drive force as a share of the bike's weight
      const leanUse = Math.min(1, lat / (P.mu || 0.8));                          // how much of the grip the lean is using
      const need = Math.hypot(drive * 2 * (TUNE.SLIDE || 1), leanUse)   /* mx-35 (Rory): the 250 should kick the back end out more easily */ * (surf === 'berm' ? 0.85 : 1);
      let slipT = v > 4 && Math.abs(rel) > 8 * DEG ? clamp((need - 0.8) / 0.5, 0, 1) : 0;   // mx-22: breaks loose a bit later (was 0.7)
      // mx-22 (Rory): DONUTS. Slow, bars turned, lots of throttle: the back wheel spins and swings round the front wheel.
      const donut = v > 0.8 && kmh < (P.donut ? 22 : 18) && Math.abs(P.bar) > 10 * DEG && Math.abs(s) > 0.85 && gas > 0.55;   // full lock + throttle, starting slow   // start it slow (under 12 km/h)
      if (donut) slipT = Math.max(slipT, clamp((gas * TUNE.POW / 10.2 - 0.25) * 1.6, 0, 1));
      P.donut = donut;
      // mx-32 (Rory, Dec 3 2026): "donuts are about the safest thing to do on a dirt bike". No falls during a donut,
      // or for 1.5 s after it, or at walking-to-jogging speeds (under 20 km/h) on the flat.
      P.donutGrace = donut ? 1.5 : Math.max(0, (P.donutGrace || 0) - dt);
      P.slip = toward(P.slip || 0, slipT, (slipT > (P.slip || 0) ? 4 : 2.5) * dt);
      if (P.slip > 0.05) {
        const dir = P.donut ? Math.sign(P.bar) : Math.sign(rel);
        P.h -= dir * P.slip * (P.donut ? 2.6 : 0.9) * dt;   // donuts spin fast round the front wheel                                           // the tail swings out: tighter turn
        P.slideAng = toward(P.slideAng || 0, -dir * P.slip * 28 * DEG, 3 * dt);   // the bike points into the turn (drawn)
        if (P.donut) P.v = toward(P.v, 3.5, 16 * dt);   // in a donut the power goes into wheelspin, not speed
        else {
          // mx-22 (Rory): a sliding back end works like a brake. The tyre pushes partly sideways, so less drive goes forward,
          // and the sideways scrub eats speed (more the faster you go).
          P.v = Math.max(0, P.v - P.slip * (0.5 + 0.08 * P.v + 0.4 * gas * TUNE.POW * Math.max(0, 1 - P.v / TUNE.VMAX)) * dt);
        }   // a donut stays slow and tight                               // a slide scrubs a little speed
        if (P.slip > 0.35 && (!P.warn || P.warn === 'NEAR THE GRIP LIMIT')) P.warn = P.donut ? 'DONUT!' : 'BACK END STEPPING OUT';
      } else P.slideAng = toward(P.slideAng || 0, 0, 2 * dt);
      if (P.slip > 0.95 && surf !== 'berm' && !P.donut && !(P.donutGrace > 0) && kmh > 20 && Math.abs(rel) > 30 * DEG) { P.slideT += dt;   /* mx-22: only a full slide while leaned right over takes you down */ P.warn = 'REAR WHEEL SLIDING OUT! Ease the throttle'; } else P.slideT = Math.max(0, P.slideT - dt * 2);
      if (P.slideT > 1.6) return fall('Too much throttle in a turn', 'Too much throttle while leaned over on a flat turn: the back tyre spun and slid right out. A little slide is fine, but in flat turns sit down and roll the throttle on gently ({GAS}, not {FULL}).');
    }
    // ---- mx-15 (Rory): JAM the front brake alone at speed, going straight: the weight pitches forward, the back wheel lifts
    // (a stoppie) and, held on, you go over the handlebars. Squeeze it on, and use both brakes.
    if (inp.front > 0.9 && inp.rear < 0.3 && Math.abs(rel) < 12 * DEG && v > 3 && (P.frontGrabKmh || kmh > 30)) {
      if (!P.frontGrabKmh) { P.frontGrabKmh = kmh; P.frontJamT = 0; }
      P.frontJamT += dt;
      P.warn = 'BACK WHEEL LIFTING! Ease off the front brake';
      if (P.frontJamT > 0.25 + Math.max(0, 50 - P.frontGrabKmh) / 40) return fall('Over the bars: jammed the front brake', 'You grabbed the front brake hard on its own at ' + Math.round(P.frontGrabKmh) + ' km/h. All the weight pitched forward, the back wheel came up and you went over the handlebars. Squeeze the brakes on smoothly, and use BOTH ({BRAKE}).', 'over');
    } else { P.frontGrabKmh = 0; P.frontJamT = 0; }
    P.frontPrev = inp.front;
    // ---- mx-14 (Rory): stomp the BACK brake alone and the rear wheel locks and skids. Leaned over or steering, the back end
    // steps out sideways; hold it locked in a turn and the bike slides out from under you (a low-side).
    if (v > 4 && inp.rear > 0.8 && inp.front < 0.3) {
      P.rearLockT = (P.rearLockT || 0) + dt; P.skid = 'rear';
      if (!P.warn || P.warn === 'NEAR THE GRIP LIMIT') P.warn = 'BACK WHEEL LOCKED: SKIDDING';
      const turnIn = Math.abs(rel) / DEG + Math.abs(s) * 12;                        // how hard you are leaned / steering
      const sideKick = Math.sign(rel || s || 1) * Math.min(0.9, 0.12 + turnIn / 40) * Math.min(1, v / 8);
      P.h -= sideKick * dt;      // the tail swings out and the bike turns further INTO the lean (mx-15 fix: was turning the wrong way; h goes down for a right turn)
      P.rearYaw = toward(P.rearYaw || 0, -sideKick * 0.5, 2 * dt);
      // mx-46 (Rory, Dec 18 2026): "coming into the corner hard ... hit the back brake, it kicks the back end out and you make me
      // crash. On a normal bike that wouldn't make me crash." Dragging the back brake into a turn is a normal motocross move:
      // the tail steps out and scrubs speed. Only a locked rear held a long time while leaned right over slides the bike out.
      if (Math.abs(rel) > 40 * DEG && P.rearLockT > 2.0) return fall('Locked the back brake in a turn', 'You stomped on the back brake while leaned over: the back wheel locked, skidded sideways and the bike slid out. Brake while the bike is straight up, and squeeze the brakes, don\'t stomp.');
    } else { P.rearLockT = 0; P.rearYaw = toward(P.rearYaw || 0, 0, 3 * dt); }
    // ---- steering: handlebars at walking speed, lean at speed (Road Ready moto/physics.js)
    const a = smooth(kmh, TUNE.BLEND_LOW, TUNE.BLEND_HIGH);
    const barMax = Math.min(TUNE.MAX_BAR * DEG, Math.atan(TUNE.LOW_SPEED_G * G * WB / Math.max(0.01, v * v)));
    P.barLow = toward(P.barLow, s * barMax, TUNE.BAR_RATE * DEG * dt);
    const yawLow = v * Math.tan(P.barLow) / WB;
    const leanEqLow = Math.atan(v * yawLow / G);
    const leanT = (1 - a) * leanEqLow + a * s * maxLean();
    const before = P.lean;
    const step = (leanT - before) * (1 - Math.exp(-dt / TUNE.LEAN_TAU));
    const lmax = (TUNE.LEAN_RATE * DEG * (0.6 + 0.4 * a) + (1 - a) * 2) * dt;
    P.lean = before + clamp(step, -lmax, lmax);
    const cs = -clamp((leanT - P.lean) * 0.5, -TUNE.COUNTER_MAX * DEG, TUNE.COUNTER_MAX * DEG);
    const steadyBar = Math.atan(WB * G * Math.tan(P.lean) / Math.max(1, v * v));
    P.bar = (1 - a) * P.barLow + a * (cs + steadyBar);
    P.counter = a > 0.5 && Math.abs(cs) > 1 * DEG && Math.sign(cs) !== Math.sign(leanT || 1) ? Math.sign(cs) : 0;
    const yawHigh = v > 0.5 ? G * Math.tan(P.lean) / v : 0;
    const yaw = (1 - a) * yawLow + a * yawHigh;
    P.yawRate += (yaw - P.yawRate) * (1 - Math.exp(-dt / TUNE.YAW_TAU));
    P.h -= P.yawRate * dt;
    if (P.v < 0.05) P.lean = toward(P.lean, 0, 20 * DEG * dt);
  } else {
    // ---- in the air: no steering; the bike keeps its heading. Throttle lifts the front, the rear brake drops it.
    if (P.wh) { P.pitch += P.wh; P.wh = 0; P.whV = 0; }      // mx-28: a wheelie off a lip becomes nose-up in the air
    P.v = Math.max(0, P.v - TUNE.DRAG * P.v * P.v * dt);
    P.lean = toward(P.lean, s * 8 * DEG, 25 * DEG * dt);
    P.bar = toward(P.bar, 0, 1 * dt); P.counter = 0; P.yawRate = 0; P.warn = '';
    const gam = Math.atan2(P.vy, Math.max(1, P.v));
    let rate = (gam - P.pitch) / 0.9 + P.pitchCtl;
    if (gas > 0.92) rate += 0.55;
    rate += 0.7 * (inp.back || 0);                            // mx-33: pull back on the bars in the air = nose up
    if (inp.rear > 0.3) rate -= 1.0;
    P.pitch += rate * dt;
    P.airT += dt;
  }
  // ---- move, then the ground under the wheels
  const fx2 = Math.sin(P.h), fz2 = Math.cos(P.h);
  void fx; void fz;
  P.x += fx2 * P.v * dt; P.z += fz2 * P.v * dt;
  const gH = T.heightAt(P.x, P.z);
  if (!P.air) {
    // take off when the ground drops away faster than gravity can pull the bike down (the lip of a jump, the top of a bump)
    const gA = T.heightAt(P.x + fx2 * P.v * dt, P.z + fz2 * P.v * dt), gvy = (gA - gH) / dt, vyB = P.vy - G * dt;
    // mx-13: smooth bumps (rollers, whoops) curve away gently, so the one-step test above never fires on them. Add up how far the
    // ground has fallen away below a free-flying bike over the last few steps; past 3 cm the wheels are off the ground.
    P.sep = vyB > gvy ? (P.sep || 0) + (vyB - gvy) * dt : 0;
    if (P.v > 3 && (vyB > gvy + 0.6 || P.sep > 0.03)) { P.sep = 0; P.air = true; P.airT = 0; P.y = gH; P.vy = vyB; P.maxY = P.y; takeoff(inp); }
    else { P.vy = (gH - P.y) / dt; P.y = gH; P.pitch = groundPitch(P.x, P.z, P.h); }
  } else {
    P.vy -= G * dt; P.y += P.vy * dt; P.maxY = Math.max(P.maxY, P.y);
    if (P.y <= gH) land(gH);
  }
  const pr = T.project(P.x, P.z); P.s = pr.s; P.d = pr.d; P.dist = pr.dist;
  // ---- hay bales and the fence
  for (const c of T.colliders) {
    const dx = P.x - c.x, dz = P.z - c.z, rr = c.r + 0.45;
    if (dx * dx + dz * dz < rr * rr && P.y - T.heightAt(c.x, c.z) < 0.7) {   // mx-23: flying over the bales (off the top of a berm) is not hitting them
      if (P.v > 6.5) return fall('Ran into the hay bales', 'You ran wide into the hay bales: too fast for the turn. Slow down BEFORE the turn (brake while the bike is straight up), then lean.', 'over');
      const dd = Math.sqrt(dx * dx + dz * dz) || 1; P.x = c.x + dx / dd * rr; P.z = c.z + dz / dd * rr; P.v = Math.min(P.v, 1); break;
    }
  }
  if (P.surf === 'out' && !P.fallen) return fall('Hit the fence', 'You rode into the fence around the track. Look where you want to go, and slow down sooner.');
  // ---- body position over bumps: STAND on the pegs (legs soak up the hits). Sitting = bounced around.
  const bumpy = feat && (feat.kind === 'whoops' || feat.kind === 'rollers');
  // mx-18 (Rory): rolling over the bumps slowly while sitting is fine. Only from about 22 km/h does sitting start to bounce you around.
  if (bumpy && !P.stand && kmh > 22) P.bounce += dt * (kmh - 22) / 14 * (feat.kind === 'whoops' ? 1.25 : 0.6);
  else P.bounce = Math.max(0, P.bounce - dt * 0.8);
  if (P.bounce > 1.6) return fall('Bounced off', 'Sitting down over the ' + (feat ? feat.kind : 'bumps') + ' bounced you off the bike. STAND on the foot pegs ({STAND}) before the bumps, knees bent, and let the bike move under you.', P.pitch > 2 * DEG ? 'back' : 'over');
  hapticsRumble(bumpy && P.v > 3 && !P.fallen);
  // ---- remember a safe spot (to pick the bike up after a fall)
  if (!P.air && Math.abs(P.lean) < 20 * DEG && (P.surf === 'track' || P.surf === 'pad' || P.surf === 'berm') && simT - (SAFE[SAFE.length - 1] || { t: -9 }).t > 0.5) {
    SAFE.push({ x: P.x, z: P.z, h: P.h, t: simT }); if (SAFE.length > 6) SAFE.shift();
  }
}
function takeoff(inp) {
  P.pitchCtl = 0;
  const chop = inp.gas < 0.25, brake = inp.front + inp.rear > 0.3, pinned = inp.gas > 0.95;
  if (brake) P.pitchCtl = -0.9; else if (chop) P.pitchCtl = -0.55; else if (pinned) P.pitchCtl = 0.35;
  P.lip = { gas: inp.gas, chop, brake, pinned, kmh: P.v * 3.6, s: P.s, t: simT };
  if (L.def && L.def.onTakeoff) L.def.onTakeoff(P.lip);
}
// mx-9: where on the tabletop the bike came down: 'top', 'down' (cleared it, on the downslope) or 'flat' (overshot)
function tableZone() { const r = P.s - TABLE.s0; return r < TABLE.up + TABLE.top ? 'top' : r < TABLE.up + TABLE.top + TABLE.down ? 'down' : 'flat'; }
function land(gH) {
  const slope = groundPitch(P.x, P.z, P.h);
  const diff = (P.pitch - slope) / DEG;
  const vn = P.v * Math.sin(slope) - P.vy * Math.cos(slope);      // speed into the ground
  const airT = P.airT, drop = P.maxY - gH;
  P.air = false; P.y = gH; P.vy = P.v * Math.tan(slope); P.pitch = slope; P.pitchCtl = 0;
  if (P.airT > 0.2 && typeof dustPuff === 'function') dustPuff(P.x, gH, P.z, Math.min(16, 4 + Math.round(vn * 2)), 2.2, 0.8, 0.8);   // mx-15: landing dust
  if (airT < 0.28 && drop < 0.45) return;                           // a little skip over a bump
  P.landed = { diff, vn, airT, drop, t: simT };
  if (Math.abs(P.lean) > 38 * DEG && airT > 0.35) return fall('Landed leaning'   /* mx-23: was 26°, any air time */, 'You landed with the bike leaned over. In the air, keep the bike straight up and the bars straight.');
  if (vn > (P.stand ? 9 : 7.5)) return fall('Landed too hard', 'That landing was too hard (' + vn.toFixed(1) + ' m/s down into the ground). Land on the downslope of the jump, not on the flat, and STAND so your legs soak it up.', diff < -8 ? 'over' : diff > 20 ? 'back' : 'side');
  if (diff > 35) return fall('Looped out', 'The front end was way up when you landed (' + Math.round(diff) + '°): the bike looped out. Keep a STEADY throttle on the jump face; don\'t twist it wide open in the air.', 'back');
  if (diff < -30) return fall('Nose dive', 'The front wheel hit first (nose ' + Math.round(-diff) + '° down): a nose dive. Don\'t chop the throttle or brake on the jump face. Keep it steady all the way up.', 'over');
  sound('thud', clamp(vn / 6, 0.2, 1)); haptic('bump');
  P.v *= Math.max(0.6, Math.cos(diff * DEG)) * (vn > 3.5 ? 0.92 : 1);
  if (Math.abs(diff) > 12) mistake(diff > 0 ? 'Landed nose high' : 'Landed nose low', 'Land with both wheels together, the bike level with the landing. ' + (diff > 0 ? 'Too much throttle in the air lifts the front.' : 'Chopping the throttle or braking on the face drops the front.'));
  else if (airT > 0.4) say('Nice landing: level, both wheels', 1.6);
  if (!P.stand && vn > 2.2) mistake('Sitting on a landing', 'Stand on the foot pegs for jumps ({STAND}). Your knees and ankles soak up the landing; sitting slams the seat into you.');
  if (L.def && L.def.onLand) L.def.onLand(P.landed);
}
// mx-14 (Rory): not every crash tips over sideways. kind 'side' = low-side (left or right, whichever way you lean),
// 'over' = over the handlebars (nose dive, hard landing nose-first, hay bales head-on), 'back' = looped out backwards.
function fall(title, why, kind) {
  if (P.fallen) return;
  P.fallen = { t: 0, side: Math.sign(P.lean) || (Math.random() < 0.5 ? -1 : 1), kind: kind || 'side', title, why, pt: 0, throw: 0 };
  P.warn = '';
  FALLS.push({ t: L.t, title, why: KT(why) });
  mistake('FALL: ' + title, why, true);
  say('DOWN! ' + title, 2); haptic('crash'); sound('crash', 1);
}
function fallStep(dt) {
  const F = P.fallen; F.t += dt;
  F.throw = Math.min(1, F.t / 1.1);
  if (F.kind === 'side') P.lean = toward(P.lean, F.side * 80 * DEG, 170 * DEG * dt);
  else {
    // the bike tips end over end about the wheel on the ground, the rider is thrown, then the bike flops onto its side
    const want = F.kind === 'over' ? -72 * DEG : 80 * DEG;
    if (F.t < 0.7) F.pt = toward(F.pt, want, (F.kind === 'over' ? 240 : 180) * DEG * dt);
    else { F.pt = toward(F.pt, 0, 130 * DEG * dt); P.lean = toward(P.lean, F.side * 80 * DEG, 140 * DEG * dt); }
  }
  P.v = Math.max(0, P.v - 7 * dt); P.gas = 0;
  if (P.air) { P.vy -= G * dt; P.y += P.vy * dt; const gH = T.heightAt(P.x, P.z); if (P.y <= gH) { P.y = gH; P.air = false; } }
  else P.y = T.heightAt(P.x, P.z);
  P.x += Math.sin(P.h) * P.v * dt; P.z += Math.cos(P.h) * P.v * dt;
  if (F.t > 2.4) { P.fallen = null; putBack(); showTip('FALL: ' + F.title, F.why + ' (The bike was picked up for you.)', true); }
}
function putBack() {
  const sp = SAFE[0] || { x: P.x, z: P.z, h: P.h };
  const eng = P.engine, kill = P.kill;
  const keep = { gasK: 0 };
  resetBike(sp.x, sp.z, sp.h, { engine: eng, kill });
  Object.assign(P, keep);
  if (L.def && L.def.onPutBack) L.def.onPutBack();
}

// ==========================================================
//  MISTAKES AND POINTS (Road Ready style: -1 each, the ride goes on)
// ==========================================================
const MISTAKES = [], FALLS = [], lastM = {};
function mistake(title, why, always) {
  if (L.done || P.ekill) return false;          // mx-40: nothing counts while an emergency KILL brings the bike to a stop
  const t = L.t;
  if (lastM[title] !== undefined && t - lastM[title] < 6) return false;
  lastM[title] = t;
  title = KT(title); why = KT(why);
  MISTAKES.push({ t, title, why });
  updPoints();
  if (!testMode() && !always) { showTip(title, why); flashMinus(); beep(); }
  else if (!testMode()) flashMinus();
  return true;
}
function updPoints() { $('ptsChip').textContent = 'Points: ' + (MISTAKES.length ? '−' + MISTAKES.length : '0'); $('ptsChip').classList.toggle('bad', MISTAKES.length > 0); $("mistBtn").innerHTML = `✗<span class="lg"> MISTAKES</span> (${MISTAKES.length})`; }
let tipT = 0;
function showTip(title, why, force, good) {
  if (testMode() && !force) return;
  $('tip').innerHTML = `<b>${KT(title)}</b>${KT(why)}`; $('tip').hidden = false; $('tip').classList.toggle('good', !!good); tipT = 8;
}
function flashMinus() { const m = $('minus'); m.style.opacity = 1; setTimeout(() => { m.style.opacity = 0; }, 900); }
let msgT = 0;
function say(text, sec = 3) { $('msg').textContent = KT(text); $('msg').hidden = false; msgT = sec; }
function fillList(el) {
  el.innerHTML = '';
  if (!MISTAKES.length) { el.innerHTML = '<li>No mistakes. Well ridden!</li>'; return; }
  for (const m of MISTAKES) { const li = document.createElement('li'); li.innerHTML = `<b>${m.title}</b> <span style="color:#b9b3cf">(${fmtT(m.t)})</span><small>${m.why}</small>`; el.appendChild(li); }
}

// ==========================================================
//  LESSONS
// ==========================================================
const L = { id: null, def: null, t: 0, step: 0, done: false, f: {}, stats: {} };
const PAD_LANE = { z: 62, x0: 36, line: 92 };
const WEAVE = { z: 85, cones: [46, 58, 70, 82, 94], finish: 106, A: 1.8 };
const CIRC = { x: 70, z: 100, r: 10 };
const feat = (kind, name) => T.features.find(f => f.kind === kind && (!name || f.name === name));
const BERM1 = feat('berm', 'Berm 1'), FLAT1 = feat('flat', 'Flat turn 1'), WHOOPS = feat('whoops'), TABLE = feat('tabletop'), ROLLERS = feat('rollers'), GATE = feat('gate');

// ---------- mx-13 BIKE SIZE (Rory): real motocross classes. Smaller engine = gentler pull and lower top speed.
// 85 cc = junior / kids' class, 125 cc = two-stroke youth / beginner, 250 cc = the default (the speeds on the signs were set on it), 450 cc = open class.
// mx-16 (Rory): all bikes punchier again (were 4.6 / 5.8 / 7.0 / 8.6) so you can 'give her the beans' out of a corner
const BIKES = { '85': { name: '85 cc (junior)', POW: 5.6, VMAX: 17.5 }, '125': { name: '125 cc', POW: 7.0, VMAX: 19.5 }, '250': { name: '250 cc', POW: 8.4, VMAX: 21, SLIDE: 1.3 }, '450': { name: '450 cc', POW: 14.5, VMAX: 30, LAUNCH: 0.95 } };   // mx-44 (Rory, Dec 7 2026): more horsepower for everyone (was POW 13.5, VMAX 25)   // mx-34 (Rory, Dec 3 2026): the 450 'wasn't very zippy' (was POW 10.2, VMAX 23, soft launch)
function applyBike() { const b = BIKES[SET.bike] || BIKES['250']; TUNE.POW = b.POW; TUNE.VMAX = b.VMAX; TUNE.LAUNCH = b.LAUNCH || 0.75; TUNE.SLIDE = b.SLIDE || 1; for (const id of ['sBike', 'sBike2', 'sBike3']) { const e = $(id); if (e && e.value !== SET.bike) e.value = SET.bike; } }
// ---------- mx-11 SPEED LIMIT SIGNS (Rory): a yellow MAX sign before every turn, the bumps and the jump, so riders get in the
// habit of reading the posted speed, like driving in town. The HUD shows the limit for the next part of the track and turns
// red when you are over it. The jump limit is 30 for a short jump, 45 in the lessons where you clear the tabletop.
// mx-13: the bumps show two speeds, measured in the sim standing on the pegs: DOUBLE = take one, skip one, land on the next; MAX = faster lands too hard / too far.
const DOUBLE_OF = (f) => f.kind === 'whoops' ? 35 : f.kind === 'rollers' ? 55 : 0;
const LIMIT_OF = (f) => f.kind === 'berm' ? 35 : f.kind === 'flat' ? 25 : f.kind === 'rollers' ? 57 : f.kind === 'whoops' ? 45 : f.kind === 'tabletop' ? (L.id === 'clear' || L.id === 'lap' || L.id === 'line' ? 52 : 35) : 0;
const SIGN_WORD = { berm: 'BERM', flat: 'TURN', rollers: 'ROLLERS', whoops: 'WHOOPS', tabletop: 'JUMP' };
const SIGN_BEFORE = 14, SIGN_ZONE = 12;   // metres: sign stands 14 m before the part; the limit counts from 12 m before it to its end
const SPEED_SIGNS = T.features.filter(f => SIGN_WORD[f.kind] && TRACK !== 'oval').map(f => {
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 160;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const g = new THREE.Group();
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.6, 0.08), new THREE.MeshLambertMaterial({ color: 0x8a8f96 })); post.position.y = 0.8; g.add(post);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.0), new THREE.MeshBasicMaterial({ map: tex })); face.position.set(0, 1.95, 0.05); g.add(face);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.0), new THREE.MeshLambertMaterial({ color: 0x9aa0a8 })); back.position.set(0, 1.95, 0.04); back.rotation.y = Math.PI; g.add(back);
  const sv = f.s0 - SIGN_BEFORE, a = T.sample(sv - 1), b = T.sample(sv + 1), c = T.sample(sv);
  let dx = b.x - a.x, dz = b.z - a.z; const n = Math.hypot(dx, dz) || 1; dx /= n; dz /= n;
  const side = 5.4;                                       // to the rider's right (Canadian roads), just off the track edge
  g.position.set(c.x - dz * side, T.heightAt(c.x - dz * side, c.z + dx * side), c.z + dx * side);
  g.rotation.y = Math.atan2(-dx, -dz);                    // face the rider coming toward it
  scene.add(g);
  return { f, cv, tex, g, shown: -1 };
});
function paintSign(o, lim) {
  const x = o.cv.getContext('2d'), W = 128, H = 160;
  x.fillStyle = '#111'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#ffd400'; x.fillRect(5, 5, W - 10, H - 10);
  x.fillStyle = '#111'; x.textAlign = 'center'; x.textBaseline = 'middle';
  const dbl = DOUBLE_OF(o.f);
  if (dbl) {
    x.font = '900 18px Arial'; x.fillText('DOUBLE', W / 2, 20); x.font = '900 40px Arial'; x.fillText(String(dbl), W / 2, 52);
    x.fillRect(14, 74, W - 28, 3);
    x.font = '900 18px Arial'; x.fillText('MAX', W / 2, 92); x.font = '900 32px Arial'; x.fillText(String(lim), W / 2, 120);
  } else {
    x.font = '900 26px Arial'; x.fillText('MAX', W / 2, 26);
    x.font = '900 66px Arial'; x.fillText(String(lim), W / 2, 80);
    x.font = '800 18px Arial'; x.fillText('km/h', W / 2, 118);
  }
  x.font = '900 17px Arial'; x.fillText(SIGN_WORD[o.f.kind], W / 2, 142);
  o.tex.needsUpdate = true; o.shown = lim;
}
function nextLimit() {
  // the part of the track you are in (or about to enter); else the next sign ahead
  const L2 = T.length; let best = null, bestD = 1e9;
  for (const o of SPEED_SIGNS) {
    let r = P.s - o.f.s0; if (r < -L2 / 2) r += L2; if (r > L2 / 2) r -= L2;   // metres past the start of this part (negative = before it)
    if (r >= -SIGN_ZONE && r <= o.f.s1 - o.f.s0) return { o, lim: LIMIT_OF(o.f), zone: true };
    const d = -r;
    if (d > 0 && d < bestD) { bestD = d; best = o; }
  }
  return best && bestD < 60 ? { o: best, lim: LIMIT_OF(best.f), zone: false } : null;
}
function speedSignsTick() {
  for (const o of SPEED_SIGNS) { const lim = LIMIT_OF(o.f); if (lim !== o.shown) paintSign(o, lim); }
  const el = $('lim'); if (!el) return;
  const nl = Math.abs(P.d) < 6 && !P.fallen ? nextLimit() : null;
  el.hidden = !nl; if (!nl) return;
  const kmh = Math.round(P.v * 3.6), over = nl.zone && kmh > nl.lim + 2;
  const dbl = DOUBLE_OF(nl.o.f);
  $('limN').textContent = nl.lim; $('limW').textContent = (dbl ? 'DOUBLE ' + dbl + ' · ' : '') + (nl.zone ? SIGN_WORD[nl.o.f.kind] : 'NEXT: ' + SIGN_WORD[nl.o.f.kind]);
  el.classList.toggle('over', over);
  if (over && !P.warn) P.warn = 'OVER THE LIMIT: ' + nl.lim + ' km/h';
}
function addCone(x, z, c) { const m = T.makeCone(c); m.position.set(x, T.heightAt(x, z), z); lessonG.add(m); return m; }
function chalkLine(pts, color = 0xffffff, w = 0.18, dashed = false) {
  // a flat strip on the ground through the points
  const pos = [], idx = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0], dz = b[1] - a[1], L2 = Math.hypot(dx, dz) || 1, nx = -dz / L2 * w / 2, nz = dx / L2 * w / 2;
    const y = T.heightAt(pts[i][0], pts[i][1]) + 0.02;
    pos.push(pts[i][0] + nx, y, pts[i][1] + nz, pts[i][0] - nx, y, pts[i][1] - nz);
    if (i < pts.length - 1 && (!dashed || i % 4 < 2)) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })); lessonG.add(m); return m;
}
function trackLine(sv, color, w = 0.3) { const p = T.sample(sv), rx = -Math.cos(p.h), rz = Math.sin(p.h), pts = []; for (let d = -3.6; d <= 3.61; d += 0.4) pts.push([p.x + rx * d, p.z + rz * d]); return chalkLine(pts, color, w); }
// mx-13 (Rory): the tabletop lessons are 10 jumps in a row, so there is time to practise. After each jump the bike goes back
// to the run-up out of Berm 2 and the next jump starts. The result lists every jump.
const JUMP_REPS = 10;
// mx-37 (Rory, Dec 4 2026): "make each of the training things about triple the length ... so you get more of a feel of
// the bike before you have to do the course". Lessons 1 to 6 now go 3 times (circle: 6 laps). Jumps were already 10.
const TRAIN_REPS = 3;
function trainTag(w) { return '<span style="color:#ffd84a">' + w + ' ' + Math.min(TRAIN_REPS, L.f.rep || 1) + ' of ' + TRAIN_REPS + ' · </span>'; }
function trainNext(w, respawn) { L.f.rep = L.f.rep || 1; if (L.f.rep >= TRAIN_REPS) return true; L.f.rep++; respawn(); AUTO.plan = null; say(w + ' ' + L.f.rep + ' of ' + TRAIN_REPS, 2); return false; }
function repTag() { return L.f.reps ? '<span style="color:#ffd84a">Jump ' + Math.min(JUMP_REPS, L.f.reps.length + 1) + ' of ' + JUMP_REPS + ' · </span>' : ''; }
function jumpRepDone() {
  if (!L.f.reps) return true;
  const zone = L.id === 'clear' ? (L.f.zone || (L.f.jumped ? tableZone() : 'none')) : (L.f.land ? (Math.abs(L.f.land.diff) <= 12 ? 'level' : 'off') : 'none');
  L.f.reps.push({ kmh: Math.round(L.stats.lipKmh || 0), zone });
  if (L.f.reps.length >= JUMP_REPS) return true;
  const st = P.stand;
  spawnTrack(feat('berm', 'Berm 2').s1 + 3); P.stand = st;
  L.f.jumped = false; L.f.land = null; L.f.zone = null; L.stats.lipKmh = 0;
  say('Jump ' + (L.f.reps.length + 1) + ' of ' + JUMP_REPS + (L.id === 'clear' ? ' · last one: ' + ({ down: 'CLEARED', top: 'short (on the top)', flat: 'overshot', none: 'no jump' })[zone] + ' at ' + L.f.reps[L.f.reps.length - 1].kmh + ' km/h' : ''), 2.2);
  return false;
}
function repSummary() {
  const r = L.f.reps; if (!r || !r.length) return '';
  if (L.id === 'clear') { const c = r.filter(x => x.zone === 'down').length; return 'Cleared ' + c + ' of ' + r.length + ' jumps. Lip speeds: ' + r.map(x => x.kmh + (x.zone === 'down' ? '✓' : '')).join(', ') + ' km/h.'; }
  const lv = r.filter(x => x.zone === 'level').length; return 'Level landings: ' + lv + ' of ' + r.length + '. Lip speeds: ' + r.map(x => x.kmh).join(', ') + ' km/h.';
}
function spawnTrack(sv, opt) { const p = T.sample(sv); resetBike(p.x, p.z, p.h, Object.assign({ engine: true }, opt)); L.prog = 0; L.lastS = P.s; }
function progress() { let ds = P.s - L.lastS; if (ds > T.length / 2) ds -= T.length; if (ds < -T.length / 2) ds += T.length; if (Math.abs(ds) < 15) L.prog += ds; L.lastS = P.s; return L.prog; }
// mx-27 (Rory, Dec 2 2026): "be more forgiving of being on the grass unless you're in a formal racing situation".
// Only the gate-drop timed lap (Lesson 9) is a race: there, leaving the track still costs a point and grass is slippery.
// Everywhere else (Rory: "you should be able to drive pretty well everywhere unless it's like going over a chain"): ride anywhere
// inside the fence: no point lost, no reminder nagging, grass and loose dirt grip almost like the track, and you are only put back
// if you get really lost (60 m away). The fence still stops you.
const isRace = () => L.id === 'lap' || L.id === 'race';
let grassTipT = -99;
function offTrack() {
  if (P.surf === 'pad') return;
  const off = Math.abs(P.d) > 5.6 && P.surf !== 'berm';
  if (off) {
    if (isRace()) mistake('Left the track', 'Stay on the packed dirt between the edges. Slow down before turns so you can make them.');
    else if (L.t - grassTipT > 30) { grassTipT = L.t; say('Riding off the track: that is fine here', 1.6); }
  }
  if (P.dist > (isRace() ? 12 : 60) && !P.fallen) { putBack(); say('Back on the track', 1.5); }
}
const isTrackLesson = (id) => ['berm', 'flat', 'whoops', 'jump', 'lap', 'free', 'race'].includes(id);

const LESSONS = [
  { id: 'ride', n: 1, name: 'Start up and ride straight', short: 'Kill switch, START, ride, stop on the line',
    info: 'Flip the kill switch to RUN ({KILL}), press START ({START}), ride straight down the cone lane and stop with your front wheel on the white line. Brake smoothly with BOTH brakes ({BRAKE}). You do the run 3 times: after each stop the bike goes back to the start, engine running.',
    setup() {
      resetBike(PAD_LANE.x0, PAD_LANE.z, 90 * DEG, { engine: false, kill: 'off' });
      for (let x = 40; x <= 96; x += 6) { addCone(x, PAD_LANE.z - 2.2); addCone(x, PAD_LANE.z + 2.2); }
      chalkLine([[PAD_LANE.line, PAD_LANE.z - 2], [PAD_LANE.line, PAD_LANE.z + 2]], 0xffffff, 0.35);
      chalkLine([[PAD_LANE.line - 1.5, PAD_LANE.z - 2], [PAD_LANE.line - 1.5, PAD_LANE.z + 2]], 0xffd84a, 0.08);
      chalkLine([[PAD_LANE.line + 1.5, PAD_LANE.z - 2], [PAD_LANE.line + 1.5, PAD_LANE.z + 2]], 0xffd84a, 0.08);
    },
    goal() {
      if (P.kill !== 'run') return '<b>Kill switch:</b> flip it to RUN (<kbd>{KILL}</kbd>)<small>The kill switch is the red button on the left handlebar. OFF = the engine can\'t run.</small>';
      if (!P.engine) return '<b>Start:</b> press START (<kbd>{START}</kbd>)';
      return trainTag('Run') + '<b>Ride:</b> straight down the lane (<kbd>{GAS}</kbd>) and STOP with the front wheel on the white line (<kbd>{BRAKE}</kbd>)<small>Front wheel to the line: ' + Math.max(0, PAD_LANE.line - frontX()).toFixed(1) + ' m · stop between the yellow lines</small>';
    },
    tick() {
      if (Math.abs(P.z - PAD_LANE.z) > 2.3) mistake('Left the lane', 'Ride straight: look far ahead at the end of the lane, not at your front wheel.');
      if (P.engine && P.v < 0.03 && frontX() > PAD_LANE.line - 4 && L.t - (L.f.t0 || 0) > 1) {
        const off = frontX() - PAD_LANE.line;
        L.stats.stop = off; (L.stats.stops = L.stats.stops || []).push(off);
        if (off > 1.5) mistake('Stopped past the line', 'You stopped ' + off.toFixed(1) + ' m past the line. Start braking sooner and squeeze the brakes smoothly.');
        else if (off < -1.5) mistake('Stopped short of the line', 'You stopped ' + (-off).toFixed(1) + ' m before the line. Roll a little closer before you brake.');
        return trainNext('Run', () => { resetBike(PAD_LANE.x0, PAD_LANE.z, 90 * DEG, { engine: true, kill: 'run' }); L.f.t0 = L.t; });
      }
    },
    result() { const a = L.stats.stops || []; return a.length ? 'Stops: ' + a.map(o => Math.abs(o).toFixed(1) + ' m ' + (o > 0 ? 'past' : 'before')).join(', ') + ' the line.' : ''; },
    plan() { return { pts: [[PAD_LANE.x0, PAD_LANE.z], [PAD_LANE.line + 20, PAD_LANE.z]], speed: () => Math.min(22 / 3.6, Math.sqrt(Math.max(0, 2 * 2.6 * (PAD_LANE.line + 0.2 - frontX())))), stopAtEnd: true }; },
  },
  { id: 'weave', n: 2, name: 'Gentle lean: weave through cones', short: 'Small, smooth leans left and right',
    info: 'Weave through the 5 cones: pass the first cone on your RIGHT side, the next on your LEFT, and so on. Ride about 15 to 20 km/h. Keep the leans gentle (under 25°): lean the bike, don\'t yank the bars. You ride the weave 3 times.',
    setup() {
      resetBike(30, WEAVE.z, 90 * DEG, { engine: true });
      L.f.cones = WEAVE.cones.map(x => ({ x, m: addCone(x, WEAVE.z), done: false }));
      chalkLine([[WEAVE.finish, WEAVE.z - 4], [WEAVE.finish, WEAVE.z + 4]], 0xffffff, 0.35);
      if (learner()) { const pts = []; for (let x = 32; x <= WEAVE.finish; x += 0.5) pts.push([x, weaveZ(x)]); chalkLine(pts, 0x9bd1ff, 0.12, true); }
      L.stats.maxLean = 0;
    },
    goal() { const n = L.f.cones.filter(c => c.done).length; return trainTag('Pass') + '<b>Weave:</b> first cone on your RIGHT, then LEFT, RIGHT ... (' + n + ' of 5)<small>Gentle leans, under 25°.' + (gaugeOn() ? ' Watch the lean gauge.' : '') + ' The blue dashes show a good line (Learner).</small>'; },
    tick() {
      L.stats.maxLean = Math.max(L.stats.maxLean, Math.abs(P.lean) / DEG);
      if (Math.abs(P.lean) > 28 * DEG) mistake('Too much lean for a weave', 'A cone weave needs only small, gentle leans. Start each lean a little earlier and use less.');
      L.f.cones.forEach((c, i) => {
        if (c.done || P.x < c.x) return;
        c.done = true;
        const wantRight = i % 2 === 0, side = P.z < WEAVE.z;     // heading +x: the rider's right is +z, so a cone on the right means the bike is at lower z
        if (Math.abs(P.z - WEAVE.z) < 0.55) { mistake('Hit a cone', 'Leave more room around each cone.'); c.m.rotation.z = 1.4; }
        else if (side !== wantRight) mistake('Missed a cone', 'Cone ' + (i + 1) + ' should be on your ' + (wantRight ? 'RIGHT' : 'LEFT') + '. Plan the next lean early.');
      });
      if (Math.abs(P.z - WEAVE.z) > 6) mistake('Off the course', 'Stay close to the line of cones.');
      if (P.x <= WEAVE.finish) return false;
      return trainNext('Weave pass', () => { resetBike(30, WEAVE.z, 90 * DEG, { engine: true }); L.f.cones.forEach(c => { c.done = false; c.m.rotation.z = 0; }); });
    },
    result() { return 'Most lean: ' + Math.round(L.stats.maxLean) + '°' + (L.stats.maxLean <= 25 ? ' (nice and gentle)' : ''); },
    plan() { const pts = []; for (let x = 30; x <= WEAVE.finish + 15; x += 1) pts.push([x, WEAVE.z + (weaveZ(x) - WEAVE.z) * 1.25]); return { pts, speed: () => 15 / 3.6, tight: true }; },
  },
  { id: 'circle', n: 3, name: 'Lean angle: hold a steady lean', short: 'Six laps of a circle, needle steady',
    info: 'Ride 6 laps around the chalk circle (10 m radius) at about 20 km/h. Find the lean that keeps you on the circle (about 15° to 25°), then HOLD it steady: the needle on the lean gauge should hardly move.',
    setup() {
      resetBike(CIRC.x - 14, CIRC.z - CIRC.r, 90 * DEG, { engine: true });
      const pts = []; for (let a = 0; a <= 360; a += 3) pts.push([CIRC.x + Math.sin(a * DEG) * CIRC.r, CIRC.z - Math.cos(a * DEG) * CIRC.r]); chalkLine(pts, 0xffffff, 0.25);
      for (let a = 0; a < 360; a += 30) addCone(CIRC.x + Math.sin(a * DEG) * (CIRC.r - 2.6), CIRC.z - Math.cos(a * DEG) * (CIRC.r - 2.6));
      L.f.turned = 0; L.f.prevH = P.h; L.stats.samples = [];
    },
    goal() { return '<b>Circle:</b> ' + Math.min(6, Math.abs(L.f.turned) / (2 * Math.PI)).toFixed(1) + ' of 6 laps · hold a steady lean (about 15° to 25°)<small>Ride onto the circle, lean, then hold the throttle and the lean steady. The blue marks on the gauge show 15° to 25°.</small>'; },
    tick(dt) {
      const r = Math.hypot(P.x - CIRC.x, P.z - CIRC.z);
      let dh = P.h - L.f.prevH; dh = ((dh + Math.PI * 3) % (Math.PI * 2)) - Math.PI; L.f.prevH = P.h;
      const onRing = r > CIRC.r - 2.5 && r < CIRC.r + 2.5;
      if (onRing) { L.f.turned += dh; L.f.on = true; }
      if (L.f.on && Math.abs(L.f.turned) > 0.5) {
        if (r > CIRC.r + 3.5) mistake('Ran wide', 'You drifted outside the circle: a little more lean (or a little less speed).');
        if (r < CIRC.r - 3.5) mistake('Cut inside', 'You cut inside the circle: a little less lean (or a little more speed).');
        if (onRing && P.v > 3) L.stats.samples.push(Math.abs(P.lean) / DEG);
      }
      void dt;
      if (Math.abs(L.f.turned) >= 12 * Math.PI) {
        const sm = L.stats.samples, n = sm.length || 1, mean = sm.reduce((a, b) => a + b, 0) / n, sd = Math.sqrt(sm.reduce((a, b) => a + (b - mean) * (b - mean), 0) / n);
        L.stats.mean = mean; L.stats.sd = sd;
        if (sd > 6) mistake('Lean was not steady', 'Your lean moved about ±' + sd.toFixed(1) + '°. Hold the throttle steady and make tiny, smooth changes.');
        return true;
      }
    },
    result() { return L.stats.mean !== undefined ? 'Average lean ' + L.stats.mean.toFixed(0) + '°, steadiness ±' + L.stats.sd.toFixed(1) + '° (under ±6° is steady).' : ''; },
    plan() { const pts = [[CIRC.x - 14, CIRC.z - CIRC.r]]; for (let a = 0; a <= 2400; a += 4) pts.push([CIRC.x + Math.sin(a * DEG) * CIRC.r, CIRC.z - Math.cos(a * DEG) * CIRC.r]); return { pts, speed: () => 20 / 3.6, tight: true }; },
  },
  { id: 'berm', n: 4, name: 'Berms: carry speed', short: 'Lean into the bank, keep your speed',
    info: 'Ride down the start straight and through Berm 1 (a banked turn). Brake BEFORE the berm, then lean into the bank with a steady throttle. The dirt wall holds your tyres, so you can keep your speed: stay above 20 km/h all the way around. You ride it 3 times.',
    setup() { spawnTrack(55); L.f.minV = 99; L.f.finish = BERM1.s1 + 14 - 55; trackLine(BERM1.s1 + 14, 0xffffff); },
    goal() { return trainTag('Pass') + '<b>Berm 1:</b> brake before it, then lean in and keep your speed above ' + bermMin() + ' km/h' + (L.f.inBerm ? ' · in the berm: <b>' + Math.round(P.v * 3.6) + ' km/h</b>' : '') + '<small>Ride the outside half of the berm: it is steeper there, so it holds you better.</small>'; },
    tick() {
      offTrack();
      const pg = progress(), inB = P.s > BERM1.s0 + 4 && P.s < BERM1.s1 - 4;
      if (inB) { L.f.inBerm = true; L.f.minV = Math.min(L.f.minV, P.v * 3.6); if (P.front > 0.3 && Math.abs(P.lean) > 15 * DEG) mistake('Braking in the berm', 'Do your braking before the berm, while the bike is straight up. In the berm, lean and use a steady throttle.'); }
      else L.f.inBerm = false;
      if (pg >= L.f.finish) { if (L.f.minV < bermMin()) mistake('Lost speed in the berm', 'Your slowest speed in the berm was ' + Math.round(L.f.minV) + ' km/h. Trust the bank: lean in and keep a steady throttle.');
        (L.stats.mins = L.stats.mins || []).push(Math.round(L.f.minV));
        return trainNext('Berm pass', () => { spawnTrack(55); L.f.minV = 99; L.f.inBerm = false; }); }
    },
    result() { const a = L.stats.mins || []; return a.length ? 'Slowest speed in the berm: ' + a.join(', ') + ' km/h (goal: ' + bermMin() + '+).' : ''; },
    plan() { return trackPlan(55, BERM1.s1 + 30); },
  },
  { id: 'flat', n: 5, name: 'Flat turns: lean, less throttle', short: 'Slow first, sit, gentle throttle',
    info: 'Flat turn 1 has no bank. Slow down BEFORE it (to about 20 to 25 km/h), SIT down, lean, and roll the throttle on gently. Too much throttle while leaned over makes the back wheel slide out. You ride it 3 times.',
    setup() { spawnTrack(ROLLERS.s1 + 1); L.f.finish = FLAT1.s1 + 12 - (ROLLERS.s1 + 1); L.f.entry = null; trackLine(FLAT1.s1 + 12, 0xffffff); trackLine(FLAT1.s0 - 2, 0xffd84a, 0.15); },
    goal() { return trainTag('Pass') + '<b>Flat turn:</b> slow to about 20 to 25 km/h before the yellow line, sit, lean, gentle throttle' + (L.f.entry !== null ? ' · entry speed <b>' + Math.round(L.f.entry) + ' km/h</b>' : '') + '<small>' + (gaugeOn() ? 'Watch the gauge: no' : 'No') + ' bank here, so the grip limit is lower than in a berm.</small>'; },
    tick() {
      offTrack();
      const pg = progress();
      if (L.f.entry === null && P.s > FLAT1.s0 - 2 && P.s < FLAT1.s1) {
        L.f.entry = P.v * 3.6;
        if (L.f.entry > flatMax()) mistake('Too fast into the flat turn', 'You came in at ' + Math.round(L.f.entry) + ' km/h. Brake while you are still straight, before the turn, to about 20 to 25 km/h.');
      }
      if (P.s > FLAT1.s0 && P.s < FLAT1.s1) {
        if (P.stand && Math.abs(P.lean) > 15 * DEG) mistake('Standing in a flat turn', 'SIT down in flat turns ({SIT}). Your weight on the seat pushes the tyres into the dirt for more grip.');
        if (P.gas > 0.82 && Math.abs(P.lean) > 18 * DEG) mistake('Too much throttle while leaned', 'Roll the throttle on gently in a flat turn ({GAS}, not {FULL}). Add more as the bike stands up at the exit.');
      }
      if (pg < L.f.finish) return false;
      if (L.f.entry !== null) (L.stats.entries = L.stats.entries || []).push(Math.round(L.f.entry));
      return trainNext('Flat turn pass', () => { spawnTrack(ROLLERS.s1 + 1); L.f.entry = null; });
    },
    result() { const a = L.stats.entries || []; if (a.length) return 'Entry speeds: ' + a.join(', ') + ' km/h (goal: ' + flatMax() + ' or less).'; return L.f.entry !== null ? 'Entry speed: ' + Math.round(L.f.entry) + ' km/h (goal: ' + flatMax() + ' or less).' : ''; },
    plan() { return trackPlan(ROLLERS.s1 + 1, FLAT1.s1 + 25); },
  },
  { id: 'whoops', n: 6, name: 'Bumps and whoops: stand up', short: 'Stand on the pegs, steady throttle',
    info: 'The whoops are a row of small bumps. STAND on the foot pegs ({STAND}) BEFORE them, knees bent, eyes ahead, and keep a steady throttle (about 20 to 30 km/h). Sitting down over bumps bounces you off. You ride them 3 times.',
    setup() { spawnTrack(FLAT1.s1 + 1); L.f.finish = WHOOPS.s1 + 6 - (FLAT1.s1 + 1); trackLine(WHOOPS.s0 - 4, 0xffd84a, 0.15); trackLine(WHOOPS.s1 + 6, 0xffffff); L.f.entered = false; },
    goal() { return trainTag('Pass') + '<b>Whoops:</b> ' + (P.stand ? 'you are STANDING, good. Steady throttle.' : 'STAND up (<kbd>{STAND}</kbd>) before the yellow line') + '<small>Body: ' + (P.stand ? 'standing on the foot pegs' : 'sitting') + ' · bounce meter ' + Math.round(P.bounce * 90) + '%</small>'; },
    tick() {
      offTrack();
      const pg = progress();
      if (!L.f.entered && P.s > WHOOPS.s0 && P.s < WHOOPS.s1) { L.f.entered = true; if (!P.stand) mistake('Sitting at the whoops', 'Stand up BEFORE the bumps start ({STAND}): on the pegs, knees bent, elbows up.'); }
      if (P.bounce > 0.4) P.warn = 'STAND UP! ({STAND})';
      if (P.s > WHOOPS.s0 && P.s < WHOOPS.s1) { L.stats.n = (L.stats.n || 0) + 1; if (P.stand) L.stats.up = (L.stats.up || 0) + 1; L.stats.maxB = Math.max(L.stats.maxB || 0, P.bounce); }
      if (pg < L.f.finish || P.air) return false;
      return trainNext('Whoops pass', () => { const st = P.stand; spawnTrack(FLAT1.s1 + 1); P.stand = st; L.f.entered = false; });
    },
    result() { return L.stats.n ? 'Standing for ' + Math.round(100 * (L.stats.up || 0) / L.stats.n) + '% of the whoops. Biggest bounce: ' + Math.round((L.stats.maxB || 0) * 90) + '%.' : ''; },
    plan() { return trackPlan(FLAT1.s1 + 1, WHOOPS.s1 + 20); },
  },
  { id: 'jump', n: 7, name: 'Small jumps: steady throttle', short: 'Stand, steady throttle, land level',
    info: 'The tabletop jump has a flat top, so a short jump lands safely on the top. STAND up, ride up the face with a STEADY throttle ({GAS}, about 30 to 35 km/h), don\'t chop the throttle or brake on the face, and land with both wheels together. (Clearing the whole top comes next, in Lesson 8.)',
    setup() { spawnTrack(feat('berm', 'Berm 2').s1 + 3); L.f.finish = TABLE.s1 + 12 - L.lastS; trackLine(TABLE.s0 - 6, 0xffd84a, 0.15); trackLine(TABLE.s1 + 12, 0xffffff); L.f.jumped = false; L.f.land = null; L.f.reps = []; },
    goal() { return repTag() + '<b>Tabletop:</b> stand up before the yellow line, steady throttle up the face, land level' + (L.f.land ? ' · landing: ' + (Math.abs(L.f.land.diff) <= 12 ? 'level' : L.f.land.diff > 0 ? 'nose high' : 'nose low') : '') + '<small>{GAS} = steady throttle. {FULL} in the air lifts the front; the rear brake ({REAR}) in the air drops it.</small>'; },
    onTakeoff(lip) {
      if (!(lip.s > TABLE.s0 - 1 && lip.s < TABLE.s0 + TABLE.up + 2)) return;
      L.f.jumped = true; L.stats.lipKmh = lip.kmh;
      if (lip.brake) mistake('Braked on the jump face', 'Never brake on the face of a jump: it pitches the front down. Set your speed before the face.');
      else if (lip.chop) mistake('Chopped the throttle', 'You closed the throttle on the face. Keep it steady all the way up, or the front drops in the air.');
      if (!P.stand) mistake('Sitting on a jump', 'Stand on the foot pegs ({STAND}) before the jump face.');
    },
    onLand(l) { if (L.f.jumped && !L.f.land) L.f.land = l; },
    tick() {
      offTrack();
      const pg = progress();
      if (P.s > TABLE.s0 - 1 && P.s < TABLE.s0 + 1 && !P.stand) P.warn = 'STAND UP! ({STAND})';
      return pg >= L.f.finish && !P.air && jumpRepDone();
    },
    result() { return repSummary() || (L.stats.lipKmh ? 'Speed on the lip: ' + Math.round(L.stats.lipKmh) + ' km/h. ' : '') + (L.f.land ? 'Landing: ' + (Math.abs(L.f.land.diff) <= 12 ? 'level (' : 'off by ') + Math.round(L.f.land.diff) + '°' + (Math.abs(L.f.land.diff) <= 12 ? ')' : '') + ', ' + L.f.land.airT.toFixed(2) + ' s in the air.' : ''); },
    plan() { return trackPlan(feat('berm', 'Berm 2').s1 + 3, TABLE.s1 + 25); },
  },
  { id: 'clear', n: 8, name: 'Clear the tabletop', short: 'More speed: fly over the top, land on the downslope',
    info: 'Real motocross riders clear the whole tabletop: they jump off the face, fly over the flat top and land on the downslope on the far side. STAND up, then carry more speed up the face with a STEADY throttle: about 42 to 52 km/h on the lip. Too slow and you land on the top (safe, but try again faster). Too fast and you overshoot onto the flat ground (a hard landing).',
    setup() { spawnTrack(feat('berm', 'Berm 2').s1 + 3); L.f.finish = TABLE.s1 + 12 - L.lastS; trackLine(TABLE.s0 - 6, 0xffd84a, 0.15); trackLine(TABLE.s0 + TABLE.up + TABLE.top, 0x4dff66, 0.15); trackLine(TABLE.s1 + 12, 0xffffff); L.f.jumped = false; L.f.land = null; L.f.zone = null; L.f.reps = []; },
    goal() { return repTag() + '<b>Clear it:</b> stand, steady throttle, about 42 to 52 km/h on the lip, land past the green line' + (L.f.zone ? ' · landed: <b>' + (L.f.zone === 'down' ? 'on the downslope, CLEARED!' : L.f.zone === 'top' ? 'on the top (more speed)' : 'past the downslope (less speed)') + '</b>' : ' · now <b>' + Math.round(P.v * 3.6) + ' km/h</b>') + '<small>The green line is the end of the flat top. Build your speed out of Berm 2, then hold the throttle steady up the face ({GAS}).</small>'; },
    onTakeoff(lip) {
      if (!(lip.s > TABLE.s0 - 1 && lip.s < TABLE.s0 + TABLE.up + 2)) return;
      L.f.jumped = true; L.stats.lipKmh = lip.kmh;
      if (lip.brake) mistake('Braked on the jump face', 'Never brake on the face of a jump: it pitches the front down. Set your speed before the face.');
      else if (lip.chop) mistake('Chopped the throttle', 'You closed the throttle on the face. Keep it steady all the way up, or the front drops in the air.');
      if (!P.stand) mistake('Sitting on a jump', 'Stand on the foot pegs ({STAND}) before the jump face.');
    },
    onLand(l) {
      if (!L.f.jumped || L.f.land) return;
      L.f.land = l; L.f.zone = tableZone();
      if (L.f.zone === 'down') say('CLEARED IT! Landed on the downslope', 2.2);
      else if (L.f.zone === 'top') mistake('Landed on the top', 'You came up short and landed on the flat top (' + Math.round(L.stats.lipKmh || 0) + ' km/h on the lip). Carry more speed out of the berm: about 42 to 52 km/h on the lip.');
      else mistake('Overshot the downslope', 'Too fast (' + Math.round(L.stats.lipKmh || 0) + ' km/h on the lip): you flew past the downslope and landed on the flat. Aim for about 42 to 52 km/h.');
    },
    tick() {
      offTrack();
      const pg = progress();
      if (P.s > TABLE.s0 - 1 && P.s < TABLE.s0 + 1 && !P.stand) P.warn = 'STAND UP! ({STAND})';
      return pg >= L.f.finish && !P.air && jumpRepDone();
    },
    result() { return repSummary() || (L.stats.lipKmh ? 'Speed on the lip: ' + Math.round(L.stats.lipKmh) + ' km/h. ' : '') + (L.f.zone === 'down' ? 'You cleared the tabletop!' : L.f.zone === 'top' ? 'Landed on the top: try more speed.' : L.f.zone === 'flat' ? 'Overshot: try a little less speed.' : ''); },
    plan() { return trackPlan(feat('berm', 'Berm 2').s1 + 3, TABLE.s1 + 25); },
  },
  { id: 'lap', n: 9, name: 'Timed lap of the full track', short: 'Gate drop, one full lap',
    info: 'Wait behind the start gate. When it drops, ride one full lap: Berm 1, the rollers, flat turn 1, the whoops, Berm 2, the tabletop and the last flat turn, back to the gate. Stand on bumps and jumps, sit in the turns. Your best lap is saved on this computer.',
    setup() { spawnTrack(GATE.s0 - 2.2, { hold: true }); L.f.count = 3.2; T.gate.set(0); L.f.lap = null; lapSetup(); },
    goal() { return L.f.count > 0 ? '<b>Get ready:</b> the gate drops in ' + Math.ceil(L.f.count) + '<small>Throttle ready. Sit for the start.</small>' : '<b>Lap:</b> ' + fmtT(L.f.lapT || 0) + ' · ' + Math.round(100 * Math.min(1, (L.prog || 0) / T.length)) + '% of the lap' + (bestLap() ? '<small>Best lap: ' + fmtT(bestLap()) + '</small>' : '<small>Follow the track all the way round.</small>'); },
    tick(dt) {
      if (L.f.count > 0) {
        L.f.count -= dt; $('count').hidden = false; $('count').textContent = Math.ceil(L.f.count);
        if (L.f.count <= 0) { P.hold = false; $('count').textContent = 'GO!'; setTimeout(() => { $('count').hidden = true; }, 700); L.f.drop = 0; L.f.lapT = 0; sound('gate', 1); }
        return false;
      }
      if (L.f.drop !== undefined && L.f.drop < 1) { L.f.drop = Math.min(1, L.f.drop + dt * 4); T.gate.set(L.f.drop); }
      L.f.lapT += dt; offTrack();
      return lapTick();
    },
    result() { return L.f.lap ? 'Lap time: <b>' + fmtT(L.f.lap) + '</b>' + (L.f.best ? ' · NEW BEST LAP!' : bestLap() ? ' · best ' + fmtT(bestLap()) : '') : ''; },
    plan() { return trackPlan(GATE.s0 - 2.2, GATE.s0 + T.length + 30); },
  },
  { id: 'line', n: 10, track: 'jumps', name: 'Tabletop line: 10 in a row', short: 'A straight with 10 tabletops: judge your speed',
    info: 'A long straight with 10 tabletops in a row, each the same size as the one on the track. STAND, then try to clear every one: about 42 to 52 km/h on each lip, landing on the downslope. There is room between the jumps to fix your speed, so watch the speed box and learn what the right speed feels like.',
    setup() { const TB = T.features.filter(f => f.kind === 'tabletop'); L.f.tb = TB; spawnTrack(GATE.s1 + 4); L.f.res = []; L.f.cur = -1;
      const end = TB[TB.length - 1].s1 + 15; L.f.finish = end - L.lastS; trackLine(end, 0xffffff); for (const f of TB) trackLine(f.s0 + f.up + f.top, 0x4dff66, 0.15); },
    goal() { const n = L.f.res.length, c = L.f.res.filter(r => r && r.zone === 'down').length, last = L.f.res[n - 1];
      return '<b>Jump line:</b> ' + Math.min(10, n + 1) + ' of 10 · cleared <b>' + c + '</b>' + (last ? ' · last: ' + ({ down: 'CLEARED', top: 'short', flat: 'overshot' })[last.zone] + ' at ' + last.kmh + ' km/h' : '') + '<small>Stand, steady throttle, about 42 to 52 km/h on each lip, land past the green line.</small>'; },
    onTakeoff(lip) {
      const f = L.f.tb.find(q => lip.s > q.s0 - 1 && lip.s < q.s0 + q.up + 2); if (!f) return;
      L.f.cur = f; L.f.lipKmh = Math.round(lip.kmh);
      if (lip.brake) mistake('Braked on the jump face', 'Never brake on the face of a jump: it pitches the front down. Set your speed before the face.');
      if (!P.stand) mistake('Sitting on a jump', 'Stand on the foot pegs ({STAND}) before the jump face.');
    },
    onLand(l) {
      const f = L.f.cur; if (!f || f === -1) return; L.f.cur = -1;
      const r = P.s - f.s0, zone = r < f.up + f.top ? 'top' : r < f.up + f.top + f.down ? 'down' : 'flat';
      L.f.res.push({ kmh: L.f.lipKmh, zone });
      say(zone === 'down' ? 'CLEARED! (' + L.f.lipKmh + ' km/h)' : zone === 'top' ? 'Short: landed on the top (' + L.f.lipKmh + ' km/h): a bit faster' : 'Overshot (' + L.f.lipKmh + ' km/h): a bit slower', 1.6);
    },
    tick() {
      offTrack();
      for (const f of L.f.tb) if (P.s > f.s0 - 3 && P.s < f.s0 + 1 && !P.stand) P.warn = 'STAND UP! ({STAND})';
      return progress() >= L.f.finish && !P.air;
    },
    result() { const r = L.f.res || []; return 'Cleared ' + r.filter(x => x.zone === 'down').length + ' of 10 tabletops. Lip speeds: ' + (r.length ? r.map(x => x.kmh + (x.zone === 'down' ? '✓' : '')).join(', ') + ' km/h.' : 'none'); },
    plan() { return trackPlan(GATE.s1 + 4, T.features.filter(f => f.kind === 'tabletop').pop().s1 + 25); },
  },
  { id: 'oval', n: 11, track: 'oval', name: 'Flat track: slide the turns', short: 'A flat dirt oval: back end out, throttle out',
    info: 'A flat dirt oval with no berms: the way flat-track racers ride. Into each turn: brake while straight, SIT, lean in and put your inside foot out. Roll on the throttle while leaned and the back tyre breaks loose: the back end steps out and the bike turns tighter. Hold the slide with the throttle, then give it the beans out of the turn as the bike stands up. Too much throttle for too long and it slides right out. Ride 3 laps. Bigger bikes (250, 450) slide much more easily than an 85.',
    setup() { spawnTrack(GATE.s1 + 4); L.f.laps = 0; L.f.lapT = 0; L.f.times = []; L.f.slideT = 0; L.f.best = 0; L.f.start = L.lastS; },
    goal() { return '<b>Flat track:</b> lap ' + Math.min(3, L.f.laps + 1) + ' of 3 · ' + fmtT(L.f.lapT) + (L.f.times.length ? ' · last ' + fmtT(L.f.times[L.f.times.length - 1]) : '') + '<small>Slide time this lap: ' + L.f.slideT.toFixed(1) + ' s · longest slide ' + L.f.best.toFixed(1) + ' s. Sit, foot out, throttle on while leaned; full throttle as you straighten up.</small>'; },
    tick(dt) {
      offTrack(); L.f.lapT += FIX;
      if ((P.slip || 0) > 0.3) { L.f.slideT += FIX; L.f.cur = (L.f.cur || 0) + FIX; L.f.best = Math.max(L.f.best, L.f.cur); } else L.f.cur = 0;
      if (progress() >= (L.f.laps + 1) * T.length) { L.f.times.push(L.f.lapT); L.f.laps++; say('Lap ' + L.f.laps + ': ' + fmtT(L.f.lapT), 1.8); L.f.lapT = 0; L.f.slideT = 0; }
      return L.f.laps >= 3;
    },
    result() { const t = L.f.times; return t.length ? 'Lap times: ' + t.map(fmtT).join(', ') + '. Best ' + fmtT(Math.min(...t)) + '. Longest slide: ' + L.f.best.toFixed(1) + ' s.' : ''; },
    plan() { return trackPlan(GATE.s1 + 4, GATE.s1 + 4 + T.length * 3); },
  },
  // ---- mx-19 (Rory): practice lines, one skill each, about 10 times as long as on the track
  { id: 'whoopline', n: 12, track: 'whoops', name: 'Whoops line: 90 whoops', short: 'A long straight of whoops: stand, find your rhythm',
    info: 'A long straight with 90 whoops in a row (10 times the track\'s whoops section). STAND on the pegs before the first one and keep a steady throttle. Slow, you roll over every bump. Faster, you start skipping: at about 35 km/h you DOUBLE them (take one, skip one, land on the next). Try different speeds and feel the rhythm change.',
    setup() { const f = T.features.find(q => q.kind === 'whoops'); L.f.ft = f; spawnTrack(GATE.s1 + 4); L.f.end = f.s1 + 15; L.f.finish = L.f.end - L.lastS; trackLine(f.s0 - 4, 0xffd84a, 0.15); trackLine(L.f.end, 0xffffff); L.stats = { n: 0, up: 0, maxB: 0, vs: 0, jumps: 0, dbl: 0 }; L.f.take = null; },
    goal() { const st = L.stats; return '<b>Whoops line:</b> ' + (P.stand ? 'STANDING' : 'stand up (<kbd>{STAND}</kbd>)') + ' · ' + Math.round(P.v * 3.6) + ' km/h · doubles so far: <b>' + st.dbl + '</b><small>About 35 km/h doubles them. Steady throttle, eyes ahead.</small>'; },
    onTakeoff() { L.f.take = P.s; },
    onLand() { if (L.f.take !== null && P.s > L.f.ft.s0 && P.s < L.f.ft.s1 + 4) { L.stats.jumps++; if (P.s - L.f.take > L.f.ft.L * 1.6) L.stats.dbl++; } L.f.take = null; },
    tick() {
      offTrack(); const f = L.f.ft;
      if (P.s > f.s0 && P.s < f.s1) { L.stats.n++; if (P.stand) L.stats.up++; L.stats.maxB = Math.max(L.stats.maxB, P.bounce); L.stats.vs += P.v * 3.6; }
      if (P.s > f.s0 - 4 && P.s < f.s0 && !P.stand) P.warn = 'STAND UP! ({STAND})';
      return progress() >= L.f.finish && !P.air;
    },
    result() { const st = L.stats; return st.n ? 'Standing ' + Math.round(100 * st.up / st.n) + '% of the way · average ' + Math.round(st.vs / st.n) + ' km/h · ' + st.dbl + ' doubles · biggest bounce ' + Math.round(st.maxB * 90) + '%.' : ''; },
    plan() { return trackPlan(GATE.s1 + 4, T.features.find(q => q.kind === 'whoops').s1 + 25); },
  },
  { id: 'rollerline', n: 13, track: 'rollers', name: 'Rollers line: 30 rollers', short: 'A long straight of big rollers: roll them, then double them',
    info: 'A long straight with 30 big rollers in a row. STAND up. Slower, you roll up and over each one. Faster, the bike lifts off the top of each roller. At about 55 km/h you can DOUBLE them: take off one, fly over the next and land on the back of the one after. Over about 57 km/h you land too hard.',
    setup() { const f = T.features.find(q => q.kind === 'rollers'); L.f.ft = f; spawnTrack(GATE.s1 + 4); L.f.end = f.s1 + 15; L.f.finish = L.f.end - L.lastS; trackLine(f.s0 - 4, 0xffd84a, 0.15); trackLine(L.f.end, 0xffffff); L.stats = { n: 0, up: 0, vs: 0, jumps: 0, dbl: 0 }; L.f.take = null; },
    goal() { return '<b>Rollers line:</b> ' + (P.stand ? 'STANDING' : 'stand up (<kbd>{STAND}</kbd>)') + ' · ' + Math.round(P.v * 3.6) + ' km/h · jumps <b>' + L.stats.jumps + '</b> · doubles <b>' + L.stats.dbl + '</b><small>About 55 km/h doubles them; over 57 lands too hard.</small>'; },
    onTakeoff() { L.f.take = P.s; },
    onLand() { if (L.f.take !== null && P.s > L.f.ft.s0 && P.s < L.f.ft.s1 + 6) { L.stats.jumps++; if (P.s - L.f.take > L.f.ft.L * 1.5) L.stats.dbl++; } L.f.take = null; },
    tick() {
      offTrack(); const f = L.f.ft;
      if (P.s > f.s0 && P.s < f.s1) { L.stats.n++; if (P.stand) L.stats.up++; L.stats.vs += P.v * 3.6; }
      if (P.s > f.s0 - 4 && P.s < f.s0 && !P.stand) P.warn = 'STAND UP! ({STAND})';
      return progress() >= L.f.finish && !P.air;
    },
    result() { const st = L.stats; return st.n ? 'Standing ' + Math.round(100 * st.up / st.n) + '% · average ' + Math.round(st.vs / st.n) + ' km/h · ' + st.jumps + ' jumps, ' + st.dbl + ' doubles.' : ''; },
    plan() { return trackPlan(GATE.s1 + 4, T.features.find(q => q.kind === 'rollers').s1 + 25); },
  },
  { id: 'bermoval', n: 14, track: 'berms', name: 'Berm oval: carry your speed', short: 'Two big berms, 3 laps: keep your speed up',
    info: 'An oval with two big berms (banked turns). Brake before each berm, lean in, and let the bank hold you: you can carry much more speed than on a flat turn. Try to keep your speed up all the way around. 3 timed laps.',
    setup() { spawnTrack(GATE.s1 + 4); L.f.laps = 0; L.f.lapT = 0; L.f.times = []; L.f.minB = 99; },
    goal() { return '<b>Berm oval:</b> lap ' + Math.min(3, L.f.laps + 1) + ' of 3 · ' + fmtT(L.f.lapT) + (L.f.times.length ? ' · last ' + fmtT(L.f.times[L.f.times.length - 1]) : '') + '<small>Slowest speed in a berm this lap: ' + (L.f.minB < 99 ? Math.round(L.f.minB) + ' km/h' : '-') + '. Brake before, lean in, steady throttle.</small>'; },
    tick() {
      offTrack(); L.f.lapT += FIX;
      if (P.surf === 'berm') L.f.minB = Math.min(L.f.minB, P.v * 3.6);
      if (progress() >= (L.f.laps + 1) * T.length) { L.f.times.push(L.f.lapT); L.f.laps++; say('Lap ' + L.f.laps + ': ' + fmtT(L.f.lapT), 1.8); L.f.lapT = 0; L.f.minB = 99; }
      return L.f.laps >= 3;
    },
    result() { const t = L.f.times; return t.length ? 'Lap times: ' + t.map(fmtT).join(', ') + '. Best ' + fmtT(Math.min(...t)) + '.' : ''; },
    plan() { return trackPlan(GATE.s1 + 4, GATE.s1 + 4 + T.length * 3); },
  },
  { id: 'free', n: 0, name: 'Free ride on the track', short: 'No goals: practise anything',
    info: 'Ride the whole track as long as you like. Laps are timed from the gate.',
    setup() { spawnTrack(GATE.s0 + 3); T.gate.set(1); lapSetup(); L.f.lapT = 0; },
    goal() { return '<b>Free ride</b> · lap ' + fmtT(L.f.lapT || 0) + (bestLap() ? ' · best ' + fmtT(bestLap()) : '') + '<small>Try the lessons\' skills anywhere: berms, flat turns, rollers, whoops, the tabletop.</small>'; },
    tick(dt) { L.f.lapT += dt; offTrack(); if (lapTick()) { say('Lap: ' + fmtT(L.f.lap) + (L.f.best ? ' · NEW BEST!' : ''), 3); lapSetup(); L.f.lapT = 0; } return false; },
    result() { return ''; },
    plan() { return trackPlan(GATE.s0 + 3, GATE.s0 + 3 + T.length * 3); },
  },
  // mx-29 (Rory, Dec 2 2026): RACE WITH FRIENDS (race.js does the pairing). Up to 4 riders side by side behind the gate,
  // a shared READY / 3 / 2 / 1 / GO, then 1 to 3 laps. Hidden from the lesson lists; started by race.js.
  { id: 'race', hidden: true, name: 'Race with friends', short: 'Up to 4 riders, gate drop',
    info: 'A race with friends. Wait behind the gate for the countdown, then ride the laps. Leaving the track costs a point, like the timed lap.',
    setup() { const R = window.MXR || {}; spawnTrack(GATE.s0 - 2.2, { hold: true }); const off = [-3, -1, 1, 3][R.slot || 0] || 0;
      P.x += -Math.cos(P.h) * off; P.z += Math.sin(P.h) * off; P.y = T.heightAt(P.x, P.z); camSnap = true;
      T.gate.set(0); L.f.lap = null; L.f.laps = 0; L.f.go = false; L.f.total = 0; L.f.lapT = 0; lapSetup(); },
    goal() { const R = window.MXR || {}; return !L.f.go ? (R.goAt ? '<b>Get ready!</b> Throttle ready, sit for the start.' : '<b>Race with friends:</b> waiting for the host to start the race') :
      '<b>Lap ' + Math.min((L.f.laps || 0) + 1, R.laps || 1) + ' of ' + (R.laps || 1) + '</b> · ' + fmtT(L.f.total || 0) + (R.place ? ' · ' + R.place() : ''); },
    tick(dt) {
      const R = window.MXR || {};
      if (!L.f.go) {
        if (!R.goAt) { $('count').hidden = true; return false; }
        const left = (R.goAt - performance.now()) / 1000; $('count').hidden = false;
        $('count').textContent = left > 3 ? 'READY' : left > 0 ? Math.ceil(left) : 'GO!';
        if (left <= 0) { L.f.go = true; P.hold = false; L.f.drop = 0; L.f.lapT = 0; L.f.total = 0; sound('gate', 1); setTimeout(() => { $('count').hidden = true; }, 700); }
        return false;
      }
      if (L.f.drop !== undefined && L.f.drop < 1) { L.f.drop = Math.min(1, L.f.drop + dt * 4); T.gate.set(L.f.drop); }
      L.f.lapT += dt; L.f.total += dt; offTrack();
      if (lapTick()) {
        L.f.laps++;
        if (L.f.laps >= (R.laps || 1)) { if (R.onFinish) R.onFinish(L.f.total); return true; }
        say('Lap ' + L.f.laps + ' of ' + (R.laps || 1) + ': ' + fmtT(L.f.lapT), 2.5); lapSetup(); L.f.lapT = 0;
      }
      return false;
    },
    result() { const R = window.MXR || {}; return 'Your race time: <b>' + fmtT(L.f.total || 0) + '</b>' + (R.resultHTML ? R.resultHTML() : ''); },
    plan() { return trackPlan(GATE.s0 - 2.2, GATE.s0 + T.length * 3); },
  },
];
function weaveZ(x) { return x < 40 ? WEAVE.z + WEAVE.A * smooth(x, 32, 40) : WEAVE.z - WEAVE.A * Math.cos(Math.PI * (x - WEAVE.cones[0]) / 12); }
function frontX() { return P.x + Math.sin(P.h) * 0.76 + 0.37; }
const bermMin = () => (learner() ? 20 : 26);
const flatMax = () => (learner() ? 32 : 36);
function bestLap() { try { return +localStorage.getItem('mx-best-' + SET.diff) || 0; } catch (e) { return 0; } }
function lapSetup() { L.prog = 0; L.lastS = P.s; L.f.cps = []; for (let s = 25; s < T.length - 10; s += 25) L.f.cps.push(s); L.f.next = 0; L.f.startS = P.s; }
function lapTick() {
  const pg = progress();
  const cps = L.f.cps;
  while (L.f.next < cps.length) {
    const target = (L.f.startS + cps[L.f.next]) % T.length; let ds = P.s - target; if (ds > T.length / 2) ds -= T.length; if (ds < -T.length / 2) ds += T.length;
    if (ds >= 0 && ds < 15 && Math.abs(P.d) < 9) L.f.next++; else break;
  }
  if (pg >= T.length - (L.f.startS - GATE.s0)) {
    const missed = cps.length - L.f.next;
    if (missed > 1) { mistake('Cut the track', 'You skipped part of the track, so the lap does not count. Follow the track all the way round.'); lapSetup(); L.f.lapT = 0; return false; }
    L.f.lap = L.f.lapT; L.f.best = false;
    if (!bestLap() || L.f.lap < bestLap()) { L.f.best = true; try { localStorage.setItem('mx-best-' + SET.diff, L.f.lap.toFixed(2)); } catch (e) { } }
    return true;
  }
  return false;
}

function startLesson(id) {
  const def = LESSONS.find(l => l.id === id) || LESSONS[0];
  if (def.id !== 'ride') setTut(false);
  $('tutCard').hidden = true;
  if ((def.track || 'main') !== TRACK) {           // mx-15: this lesson rides the other track: reload the page with it
    const u = new URLSearchParams(location.search); u.set('lesson', def.id); u.set('go', '1'); if (def.track) u.set('track', def.track); else u.delete('track');
    location.search = u.toString(); return;
  }
  while (lessonG.children.length) lessonG.remove(lessonG.children[0]);
  Object.assign(L, { id: def.id, def, t: 0, step: 0, done: false, f: {}, stats: {}, prog: 0 });
  MISTAKES.length = 0; FALLS.length = 0; for (const k in lastM) delete lastM[k]; updPoints();
  T.gate.set(def.id === 'lap' ? 0 : 1);
  $('count').hidden = true;
  def.setup();
  // mx-40 (Rory, Dec 4 2026): "When I change my lesson, weird things happen with the settings... It's probably best to just
  // go through a quick startup. It's only 3 buttons." Every lesson starts with the engine off and the kill switch OFF;
  // the lesson waits (clock and gate countdown held) until the engine runs. Settings and the phone's 0 are kept.
  // The FIRST lesson (it teaches the startup) starts from scratch, 0 included. The race keeps the host's countdown.
  if (def.id !== 'ride' && def.id !== 'race') { P.engine = false; P.kill = 'off'; L.wait = true; } else L.wait = false;
  if (def.id === 'race') { P.engine = false; P.kill = 'off'; }
  if (def.id === 'ride' && PD && PD.resetZero) PD.resetZero();
  if (window.StartSteps) window.StartSteps.rearm();
  P.gasK = 0;
  AUTO.plan = null;
  $('lessonSel').value = def.id;
  $('tip').hidden = true; $('doneCard').hidden = true; $('startCard').hidden = true; $('mlistCard').hidden = true;
  $('goal').hidden = false;
  $('lapChip').hidden = !(def.id === 'lap' || def.id === 'free');
  camSnap = true;
  S.paused = false;
  try { history.replaceState(null, '', location.pathname + '?lesson=' + (def.n || def.id) + (testMode() ? '&mode=test' : '')); } catch (e) { }
  if (!testMode()) say(def.name, 2.2);
}
function finishLesson() {
  if (L.done) return;
  L.done = true;
  const def = L.def, n = MISTAKES.length, pass = n <= 3;
  $('doneTitle').textContent = (def.n ? 'Lesson ' + def.n + ': ' : '') + def.name + ' — done!';
  const res = def.result ? def.result() : '';
  $('doneSum').innerHTML = `Points: <b>${n ? '−' + n : '0'}</b> · ${n} mistake${n === 1 ? '' : 's'} (${FALLS.length} fall${FALLS.length === 1 ? '' : 's'}) · time ${fmtT(L.t)}` + (res ? '<br>' + res : '') +
    (testMode() ? `<br><b style="color:${pass ? '#4dff66' : '#ff6b5e'};font-size:18px">${pass ? 'PASS' : 'TRY AGAIN'}</b> (3 mistakes or fewer to pass)` : '');
  fillList($('doneList'));
  const i = LESSONS.findIndex(l => l.id === def.id);
  $('nextBtn').hidden = !(LESSONS[i + 1] && LESSONS[i + 1].n);
  $('doneCard').hidden = false; $('goal').hidden = true; AUTO.on && (AUTO.done = true);
  L.result = { pass, mistakes: n, falls: FALLS.length, text: res, time: L.t };
}

// ==========================================================
//  AUTOPILOT (for tests: a scripted rider that follows the lesson's line)
// ==========================================================
function trackPlan(s0, s1) {
  const pts = [], sp = [], st = [];
  for (let s = s0; s <= s1; s += 1) {
    const f = T.featureAt(s), p = T.sample(s);
    let d = 0;
    if (f && f.kind === 'berm') d = -f.turn * 1.2;
    const rx = -Math.cos(p.h), rz = Math.sin(p.h);
    pts.push([p.x + rx * d, p.z + rz * d]);
    let v = 46;
    if (f) v = f.kind === 'berm' ? 31 : f.kind === 'flat' ? 21 : f.kind === 'whoops' ? 24 : f.kind === 'rollers' ? 30 : f.kind === 'tabletop' ? 31 : f.kind === 'gate' ? 46 : 46;
    sp.push(v / 3.6);
    const ahead = [0, 4, 8].map(k => T.featureAt(s + k)).find(q => q && ['whoops', 'rollers', 'tabletop'].includes(q.kind));
    st.push(!!ahead || (f && ['whoops', 'rollers', 'tabletop'].includes(f.kind)));
  }
  for (let i = sp.length - 2; i >= 0; i--) sp[i] = Math.min(sp[i], Math.sqrt(sp[i + 1] * sp[i + 1] + 2 * 3.2 * 1));    // brake in time (3.2 m/s^2)
  return { pts, sp, st };
}
function autoStep() {
  if (!AUTO.on || !L.def) return;
  if (L.def.id === 'ride' || L.def.id === 'race' || L.wait) { if (P.kill !== 'run') toggleKill(); else if (!P.engine) startEngine(); }
  if (!AUTO.plan) { AUTO.plan = L.def.plan(); AUTO.i = 0; }
  const pl = AUTO.plan, pts = pl.pts;
  // nearest point ahead
  let best = AUTO.i, bd = 1e9;
  for (let i = AUTO.i; i < Math.min(pts.length, AUTO.i + 40); i++) { const d = (pts[i][0] - P.x) ** 2 + (pts[i][1] - P.z) ** 2; if (d < bd) { bd = d; best = i; } }
  if (bd > 36) for (let i = 0; i < pts.length; i++) { const d = (pts[i][0] - P.x) ** 2 + (pts[i][1] - P.z) ** 2; if (d < bd - 1e-6 && Math.abs(i - AUTO.i) < 120) { bd = d; best = i; } }
  AUTO.i = best;
  const v = P.v, Ld = pl.tight ? 2 + v * 0.3 : 3.5 + v * 0.6;
  const wrapA = (x) => { x = (x + Math.PI) % (Math.PI * 2); if (x < 0) x += Math.PI * 2; return x - Math.PI; };
  const hd = (i) => { const i0 = Math.min(pts.length - 2, i); return Math.atan2(pts[i0 + 1][0] - pts[i0][0], pts[i0 + 1][1] - pts[i0][1]); };
  // predict where the bike will be in TL seconds (the steering and lean take a moment to respond), then steer from there
  const TL = 0.45, hP = P.h - P.yawRate * TL * 0.8, pX = P.x + Math.sin(P.h - P.yawRate * TL * 0.4) * v * TL, pZ = P.z + Math.cos(P.h - P.yawRate * TL * 0.4) * v * TL;
  let bp = best, bpd = 1e9;
  for (let i = best; i < Math.min(pts.length, best + 30); i++) { const d = (pts[i][0] - pX) ** 2 + (pts[i][1] - pZ) ** 2; if (d < bpd) { bpd = d; bp = i; } }
  const rx = -Math.cos(hP), rz = Math.sin(hP);
  const e = (pts[bp][0] - pX) * rx + (pts[bp][1] - pZ) * rz;                     // + = the line is to the right
  const eh = wrapA(hP - hd(bp + 1));                                             // + = the line points to the right of us
  const ia = bp + Math.round(v * 0.25) + 1, ib = ia + 3;
  const kff = ib < pts.length - 1 ? wrapA(hd(ia) - hd(ib)) / 3 : 0;              // the line's own curvature ahead (+ = right)
  const kappa = kff + 2 * e / (Ld * Ld) + 2 * Math.sin(eh) / Ld;
  const a = smooth(v * 3.6, TUNE.BLEND_LOW, TUNE.BLEND_HIGH);
  const leanDes = Math.atan(v * v * kappa / G), barMax = Math.min(TUNE.MAX_BAR * DEG, Math.atan(TUNE.LOW_SPEED_G * G * WB / Math.max(0.01, v * v)));
  const steer = clamp((1 - a) * Math.atan(kappa * WB) / barMax + a * leanDes / maxLean(), -1, 1);
  AUTO.dbg = [+e.toFixed(2), +eh.toFixed(3), +kff.toFixed(3), +kappa.toFixed(3), +steer.toFixed(2), bp];
  let vT = pl.sp ? pl.sp[Math.min(pl.sp.length - 1, best + 2)] : pl.speed();
  if ((AUTO.boost || AUTO.jumpBoost) && pl.sp) {   // mx-42 DEMO: ride harder on open straights; carry more speed at a tabletop to clear it
    let near = null; for (let k = -4; k <= 26; k += 2) { const q = T.featureAt(P.s + k); if (q && q.kind !== 'gate') { near = q; break; } }
    if (!near) vT *= AUTO.boost || 1; else if (near.kind === 'tabletop' && AUTO.jumpBoost) vT *= AUTO.jumpBoost;
  }
  if (pl.stopAtEnd) vT = pl.speed();
  let gas = clamp((vT - v) * 0.9 + 0.12 * (vT > 0.5) + 0.03 * vT, 0, AUTO.boost > 1 && v > 12 && !P.air ? 1 : 0.8), front = 0, rear = 0;   // mx-42 DEMO: wide open when boosted, once rolling fast (lower down it loops out)
  if (v > vT + 0.8) { const b = clamp((v - vT) * 0.35, 0, 1); front = b * (Math.abs(P.lean) < 10 * DEG ? 0.7 : 0); rear = b; gas = 0; }
  if (vT < 0.05 && v < 1.2) { front = 0.6; rear = 1; gas = 0; }
  // jump face: a steady throttle, no braking
  const f = P.feat;
  if (f && f.kind === 'tabletop' && P.s < f.s0 + f.up + 1) { gas = clamp(gas, 0.4, 0.8); front = 0; rear = 0; }
  if (f && f.kind === 'flat') gas = Math.min(gas, 0.6);
  if (pl.st) { const want = pl.st[Math.min(pl.st.length - 1, best)]; if (want !== P.stand) toggleStand(); }
  else if (P.stand) toggleStand();
  AUTO.out = { steer, gas, front, rear };
}

// ==========================================================
//  ACTIONS
// ==========================================================
const S = { paused: false };
// mx-40 (Rory, Dec 4 2026): "Maybe a kill switch in case things are going horribly wrong and you want to kill the game and
// shut the bike off." KILL while the engine runs (phone KILL button, K, controller kill) = emergency stop: engine off at
// once and the bike brakes itself gently to a stop (no mistakes, no points lost). Then the arrows: KILL to RUN, START.
function toggleKill() {
  P.kill = P.kill === 'run' ? 'off' : 'run';
  if (P.kill === 'off' && P.engine) { P.engine = false; P.ekill = P.v > 0.4; say(P.ekill ? 'KILL: engine off. Braking to a stop.' : 'Kill switch OFF: engine stopped', 1.8); }
  else say('Kill switch: ' + (P.kill === 'run' ? 'RUN' : 'OFF'), 1.3);
  haptic('tap');
}
function ekillInp(inp) {                     // mx-40: after an emergency KILL, gentle braking until stopped (the rider can still steer)
  if (!P.ekill) return inp;
  if (P.v < 0.3 || P.fallen || P.engine) { P.ekill = false; return inp; }
  inp.gas = 0; inp.front = Math.max(inp.front, 0.35); inp.rear = Math.max(inp.rear, 0.35); return inp;
}
function startEngine() {
  startAudio();
  if (P.engine) return say('The engine is already running', 1.2);
  if (P.kill !== 'run') { say('The kill switch is OFF. Flip it to RUN first ({KILL}).', 2.2); return; }
  P.engine = true; say('Engine running', 1.2); sound('start', 1); haptic('tap');
}
// mx-26 (Rory, Dec 2 2026): "the start button should also be a stop button". Phone START turns into STOP while the engine runs.
function stopEngine() { if (!P.engine) return; P.engine = false; say('Engine stopped', 1.2); haptic('tap'); }
function startStopEngine() { if (P.engine) stopEngine(); else startEngine(); }
function toggleStand() { P.stand = !P.stand; if (!AUTO.on) say(P.stand ? 'STANDING on the foot pegs' : 'SITTING', 0.9); haptic('tap'); }
// HOLD TO STAND (mx-2, Rory): hold Numpad 8 (or top-row 7, controller X) = stand; let go = sit. E stays a toggle. Phone STAND is a tap toggle (mx-8).
const STH = { prev: false };
function standHeld() { return keys.has('Numpad8') || keys.has('Digit7') || !!PAD.standHeld || !!touch.stand; }
function standTick() {
  const h = standHeld();
  if (h && !STH.prev && !P.stand) { P.stand = true; haptic('tap'); }
  else if (!h && STH.prev && P.stand) { P.stand = false; haptic('tap'); }
  STH.prev = h;
}
function toggleView() { SET.cam = SET.cam === 'chase' ? 'rider' : 'chase'; saveSet(); $('sCam').value = SET.cam; if ($('sCam2')) $('sCam2').value = SET.cam; camSnap = true; say(SET.cam === 'rider' ? 'Rider view (helmet)' : 'Chase view', 1.2); }
function togglePause() { S.paused = !S.paused; say(S.paused ? 'PAUSED (P)' : 'Go!', S.paused ? 1e9 : 1); }
function openList() { $('mlistSum').textContent = MISTAKES.length ? `${MISTAKES.length} mistake${MISTAKES.length === 1 ? '' : 's'} so far.` : 'No mistakes so far.'; fillList($('mlistOl')); $('mlistCard').hidden = false; }
function anyCard() { return !$('tutCard').hidden || !$('startCard').hidden || !$('doneCard').hidden || !$('mlistCard').hidden; }
function keyAction(c) {
  if (c === 'KeyE') toggleStand();
  else if (c === 'KeyK') toggleKill();
  else if (c === 'Enter') { if (!$('tutCard').hidden) $('tutGo').click(); else if (!$('startCard').hidden) $('goBtn').click(); else if (!$('doneCard').hidden) $('againBtn').click(); else startEngine(); }
  else if (c === 'KeyC') toggleView();
  else if (c === 'KeyB') setVocab(!VOC.on);
  else if (c === 'KeyR') { if (!P.fallen) { putBack(); say('Bike picked up', 1.2); } }
  else if (c === 'KeyP') togglePause();
  else if (c === 'KeyM') openList();
  else if (c === 'Escape') { if (!$('mlistCard').hidden) $('mlistCard').hidden = true; else toggleSettings(); }
}
addEventListener('keydown', (e) => {
  if (e.target && (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT')) return;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  startAudio();
  if (!keys.has(e.code)) keyAction(e.code);
  keys.add(e.code);
});
addEventListener('keyup', (e) => keys.delete(e.code));
addEventListener('blur', () => keys.clear());

// ==========================================================
//  GAME CONTROLLER (USB or Bluetooth) - the same approach as Sky Ready (flight/sim.js)
//  Browser Gamepad API (Chrome / Edge / Firefox on computers, Chrome on Android, Safari on iPhone).
//  Type: auto-detected. Xbox / PlayStation / most others report the 'standard' layout.
//  Standard: left stick = lean · RT = throttle · LT or B = rear brake · LB = front brake (mx-42) · X = stand / sit
//   A = start engine (RIDE on the menu) · Y = view · RB = VOCAB · D-pad up = kill switch · D-pad down = pick up
//   Start = pause · Back = mistakes.   Other (generic joystick): axis 0 = lean, axis 1 forward = throttle,
//   back = both brakes, button 0 = start, 1 = stand, 2 = view.
// ==========================================================
const PAD = { on: false, id: '', kind: '', prev: [], lean: 0, back: 0, thr: 0, front: 0, rear: 0, active: false };
const DZ = (v, z = 0.12) => Math.abs(v) < z ? 0 : (v - Math.sign(v) * z) / (1 - z);
function padKind(gp) { if (SET.pad === 'joystick') return 'generic'; if (SET.pad !== 'auto') return 'standard'; return gp.mapping === 'standard' ? 'standard' : 'generic'; }
function padName(id) { const n = id.replace(/\(.*?\)/g, '').replace(/\s+/g, ' ').trim(); return /xbox|xinput/i.test(id) ? 'Xbox controller' : /054c|dualshock|dualsense|playstation|wireless controller/i.test(id) ? 'PlayStation controller' : (n || 'Game controller'); }
function getPad() { const ps = navigator.getGamepads ? navigator.getGamepads() : []; for (const g of ps || []) if (g && g.connected) return g; return null; }
addEventListener('gamepadconnected', (e) => { PAD.on = true; PAD.id = e.gamepad.id; say('Controller connected: ' + padName(e.gamepad.id) + '. Its map is in the corner (KEYS).', 3); cmDirty(); });
addEventListener('gamepaddisconnected', () => { PAD.on = !!getPad(); PAD.active = false; PAD.standHeld = false; cmDirty(); say('Controller disconnected. Keyboard and screen controls are back.', 3); });
function padPoll() {
  const gp = getPad(), was = PAD.on; PAD.on = !!gp;
  if (!gp) { PAD.active = false; PAD.standHeld = false; PAD.b = []; if (was) cmDirty(); return; }
  if (!was || gp.id !== PAD.id) { PAD.id = gp.id; cmDirty(); }     // a controller that was already plugged in shows up on the first poll that sees it
  PAD.id = gp.id; const kind = PAD.kind = padKind(gp), ax = gp.axes || [], b = gp.buttons || [];
  const val = (i) => b[i] ? (typeof b[i] === 'object' ? (b[i].value || (b[i].pressed ? 1 : 0)) : b[i]) : 0;
  const down = (i) => val(i) > 0.5;
  const edge = (i, fn) => { if (down(i) && !PAD.prev[i]) fn(); };
  const card = !$('startCard').hidden || !$('doneCard').hidden;
  if (kind === 'standard') {
    PAD.lean = DZ(ax[0] || 0); PAD.back = Math.max(0, DZ(ax[1] || 0, 0.15)); PAD.thr = val(7); PAD.front = down(4) ? 1 : 0; PAD.rear = Math.max(val(6), down(1) ? 1 : 0);   // mx-42 (Rory, Dec 7 2026): rear brake on LT, front brake on LB
    if (card) { edge(0, () => keyAction('Enter')); edge(9, () => keyAction('Enter')); }
    else {
      edge(0, () => startEngine()); edge(3, () => toggleView()); edge(5, () => setVocab(!VOC.on));
      edge(12, () => toggleKill()); edge(13, () => keyAction('KeyR')); edge(8, () => openList()); edge(9, () => togglePause());
    }
    PAD.standHeld = !card && down(2);                                 // X (Square) held = stand, let go = sit
    PAD.active = !!(PAD.lean || PAD.back || PAD.thr > 0.02 || PAD.front > 0.02 || PAD.rear || b.some(x => x && x.pressed));
  } else {
    PAD.lean = DZ(ax[0] || 0, 0.08); const y = DZ(ax[1] || 0, 0.1);
    PAD.thr = y < 0 ? -y : 0; PAD.front = y > 0 ? y * 0.75 : 0; PAD.rear = y > 0 ? y : 0;
    if (card) edge(0, () => keyAction('Enter'));
    else { edge(0, () => startEngine()); edge(2, () => toggleView()); }
    PAD.standHeld = !card && down(1);
    PAD.active = true;
  }
  PAD.prev = b.map((x, i) => down(i)); PAD.b = PAD.prev; PAD.ax = ax;
  if (!$('setPanel').hidden) padTestView(gp);
}
function padTestView(gp) {
  const el = $('padTest'); if (!el) return;
  const ax = (gp.axes || []).map((v, i) => `<span>axis ${i}: <b>${(+v).toFixed(2)}</b></span>`).join(' ');
  const bt = (gp.buttons || []).map((x, i) => x && x.pressed ? i : null).filter(x => x !== null);
  el.innerHTML = `<b>${padName(gp.id)}</b> · ${PAD.kind === 'standard' ? 'names: ' + STYLE_NAME[padStyle()] : 'other joystick (generic)'}${gp.mapping === 'standard' ? '' : ' · not a standard layout'}<br>Lean <b>${PAD.lean.toFixed(2)}</b> · throttle <b>${Math.round(PAD.thr * 100)}%</b> · front brake <b>${Math.round(PAD.front * 100)}%</b> · rear brake <b>${Math.round(PAD.rear * 100)}%</b><br>Buttons pressed: <b>${bt.length ? bt.join(', ') : 'none'}</b><br><small>${ax}</small>`;
}

// ==========================================================
//  CONTROLLER MAP + KEY GUIDE (mx-2, Rory: "a drop-down that says Xbox and then which joysticks control
//  what, so that it'll be kind of on the screen"). Settings > Controller: Auto / Xbox / PlayStation / Generic.
//  An original drawing of an Xbox-style controller (no logos) with labels. Full size on the start card when a
//  controller is connected; a small corner card while riding lights up the stick / button in use.
//  KEYS (top bar, Settings) shows / hides it; on by default, remembered in this browser.
// ==========================================================
const PADN = {
  xbox: { a: 'A', b: 'B', x: 'X', y: 'Y', lb: 'LB', rb: 'RB', lt: 'LT', rt: 'RT', view: 'View', menu: 'Menu', ls: 'Left stick', rs: 'Right stick', up: 'D-pad ↑', down: 'D-pad ↓' },
  ps: { a: 'Cross ✕', b: 'Circle ○', x: 'Square □', y: 'Triangle △', lb: 'L1', rb: 'R1', lt: 'L2', rt: 'R2', view: 'Share', menu: 'Options', ls: 'Left stick', rs: 'Right stick', up: 'D-pad ↑', down: 'D-pad ↓' },
  generic: { a: 'Bottom button', b: 'Right button', x: 'Left button', y: 'Top button', lb: 'Left bumper', rb: 'Right bumper', lt: 'Left trigger', rt: 'Right trigger', view: 'Select', menu: 'Start', ls: 'Left stick', rs: 'Right stick', up: 'D-pad ↑', down: 'D-pad ↓' },
};
const STYLE_NAME = { xbox: 'Xbox', ps: 'PlayStation', generic: 'generic gamepad' };
const FACE = { xbox: { a: 'A', b: 'B', x: 'X', y: 'Y' }, ps: { a: '✕', b: '○', x: '□', y: '△' }, generic: { a: '', b: '', x: '', y: '' } };
function padStyle() {
  if (SET.pad === 'xbox' || SET.pad === 'ps' || SET.pad === 'generic') return SET.pad;
  const id = PAD.id || '';
  return !/xbox|xinput|045e/i.test(id) && /054c|dualshock|dualsense|playstation|wireless controller/i.test(id) ? 'ps' : 'xbox';   // Auto: Xbox names unless it looks like a PlayStation pad
}
// what each stick / button does in Motocross (the real mapping in padPoll)
const CM_DO = { ls: 'lean left / right · pull BACK = pull on the bars (front up)', lt: 'rear brake', lb: 'front brake', rt: 'throttle', b: 'rear brake', x: 'HOLD = stand (let go = sit)', a: 'start engine · RIDE on menus', y: 'camera view',
  rb: 'VOCAB labels', up: 'kill switch RUN / OFF', down: 'pick the bike up', view: 'mistakes list', menu: 'pause', rs: 'not used' };
// standard-layout button numbers for each part of the drawing
const CM_BTN = { a: 0, b: 1, x: 2, y: 3, lb: 4, rb: 5, lt: 6, rt: 7, view: 8, menu: 9, up: 12, down: 13 };
function ctrlSVG(full) {
  const st = padStyle(), N = PADN[st], F = FACE[st];
  const fc = st === 'ps' ? { a: '#8fb4ff', b: '#ff8080', x: '#f5a3dc', y: '#5fe0b2' } : { a: '#4ade80', b: '#f87171', x: '#60a5fa', y: '#facc15' };
  const OX = full ? 250 : 0, OY = full ? 18 : 0;
  const g = (id, inner) => `<g class="cs" data-c="${id}">${inner}</g>`;
  const sh = (id, x, y, w, h, rx, fs, t) => g(id, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/><text x="${x + w / 2}" y="${y + h / 2 + 0.5}" style="font-size:${fs}px">${t}</text>`);
  const short = st === 'generic' ? { lt: 'LT', rt: 'RT', lb: 'LB', rb: 'RB' } : N;
  let inner = sh('lt', 92, 6, 56, 24, 9, 13, short.lt) + sh('rt', 252, 6, 56, 24, 9, 13, short.rt) + sh('lb', 80, 33, 80, 17, 7, 11, short.lb) + sh('rb', 240, 33, 80, 17, 7, 11, short.rb);
  inner += '<path class="body" d="M110,47 H290 C340,47 370,70 380,120 C392,180 380,222 350,222 C325,222 312,200 296,178 H104 C88,200 75,222 50,222 C20,222 8,180 20,120 C30,70 60,47 110,47 Z"/>';
  inner += g('ls', '<circle cx="120" cy="100" r="25"/><circle cx="120" cy="100" r="15" style="fill:#525c70"/>');
  inner += '<rect x="135" y="143" width="50" height="18" rx="3" style="fill:#3a4252;stroke:#9aa6b6;stroke-width:2"/>' +
    g('up', '<rect x="151" y="127" width="18" height="17" rx="3"/>') + g('down', '<rect x="151" y="160" width="18" height="17" rx="3"/>') + '<rect x="152" y="144" width="16" height="16" style="fill:#3a4252"/>';
  inner += g('rs', '<circle cx="240" cy="152" r="23"/><circle cx="240" cy="152" r="14" style="fill:#525c70"/>');
  for (const [id, x, y] of [['y', 285, 76], ['x', 261, 100], ['b', 309, 100], ['a', 285, 124]])
    inner += g(id, `<circle cx="${x}" cy="${y}" r="12"/><text x="${x}" y="${y + 0.5}" style="fill:${fc[id]}">${F[id]}</text>`);
  inner += g('view', '<rect x="166" y="90" width="20" height="12" rx="6"/>') + g('menu', '<rect x="214" y="90" width="20" height="12" rx="6"/>');
  inner += '<circle cx="200" cy="70" r="10" style="fill:#3a4150;stroke:#9aa6b6;stroke-width:2"/>';
  if (!full) return `<svg viewBox="0 0 400 228" aria-hidden="true">${inner}</svg>`;
  // callout labels: left column (right-aligned) and right column
  const A = { lt: [120, 14], lb: [96, 40], ls: [120, 100], view: [176, 96], up: [160, 133], down: [160, 170], rt: [280, 14], rb: [304, 40], y: [285, 76], x: [261, 100], b: [309, 100], a: [285, 124], menu: [224, 96], rs: [240, 152] };
  const LEFT = [['lt', 18], ['lb', 52], ['ls', 96], ['view', 140], ['up', 184], ['down', 228]];
  const RIGHT = [['rt', 14], ['rb', 44], ['y', 74], ['x', 104], ['b', 134], ['a', 164], ['menu', 194], ['rs', 228]];
  let lab = '';
  const one = (id, ly, left) => {
    const [ax, ay] = A[id], px = ax + OX, py = ay + OY, lx = left ? 240 : 660;
    lab += `<g class="cl${id === 'rs' ? ' unused' : ''}" data-c="${id}"><line x1="${left ? lx + 4 : lx - 4}" y1="${ly}" x2="${px}" y2="${py}"/><circle cx="${px}" cy="${py}" r="3"/>` +
      `<text x="${lx}" y="${ly}" text-anchor="${left ? 'end' : 'start'}"><tspan class="n">${N[id]}</tspan>: ${CM_DO[id]}</text></g>`;
  };
  LEFT.forEach(([id, y]) => one(id, y, true)); RIGHT.forEach(([id, y]) => one(id, y, false));
  return `<svg viewBox="0 0 900 262" aria-hidden="true">${lab}<g transform="translate(${OX},${OY})">${inner}</g></svg>`;
}
let cmKey = '';
function cmDirty() { cmKey = ''; }
// which parts are in use right now (live), for the highlights
function cmLive() {
  const on = {}; if (!PAD.on || PAD.kind !== 'standard') return on;
  const b = PAD.b || [];
  for (const [id, i] of Object.entries(CM_BTN)) if (b[i]) on[id] = true;
  if (PAD.thr > 0.05) on.rt = true; if (PAD.front > 0.05) on.lt = true;
  const ax = PAD.ax || []; if (Math.abs(ax[0] || 0) > 0.15 || Math.abs(ax[1] || 0) > 0.3) on.ls = true; if (Math.abs(ax[2] || 0) > 0.3 || Math.abs(ax[3] || 0) > 0.3) on.rs = true;
  return on;
}
function cmPaint(root, on) { if (!root) return; for (const el of root.querySelectorAll('[data-c]')) el.classList.toggle('hit', !!on[el.dataset.c]); }

// KEY GUIDE rows: [action id, what it does, keyboard, controller part, phone button]
const ACT = {
  lean: ['Lean', 'A / D or ← / →', 'ls', 'LEAN pad'], gas: ['Throttle', 'W or ↑ (Shift = full)', 'rt', 'THROTTLE'], brake: ['Both brakes', 'S or ↓', null, 'both BRAKES'],
  front: ['Front brake', 'F', 'lb', 'FRONT BRAKE'], rear: ['Rear brake', 'Space or V', 'lt', 'REAR BRAKE'], stand: ['Stand (hold) · E = stand / sit', 'hold 8 or 7', 'x', 'tap STAND'],
  start: ['Start engine', 'Enter', 'a', 'START'], kill: ['Kill switch', 'K', 'up', 'KILL'], pickup: ['Pick bike up', 'R', 'down', 'PICK UP'],
  view: ['Camera view', 'C', 'y', 'VIEW'],
};
const KG_ALL = ['lean', 'gas', 'front', 'rear', 'stand', 'start', 'kill', 'pickup'];
const kgT = {};
function kgFlash(id) { kgT[id] = performance.now(); }
function kgDev() { return PAD.on && PAD.kind === 'standard' ? 'pad' : touch.on ? 'phone' : 'key'; }
function kgSet() { return kgDev() === 'key' ? ['lean', 'gas', 'brake', 'front', 'rear', 'stand', 'start', 'kill', 'pickup', 'view'] : KG_ALL; }
let kgKey = '';
function kgTick() {
  const dev = kgDev(), keysOn = SET.keys !== 'off';
  $('keysBtn').classList.toggle('on', keysOn); $('keysBtn').textContent = 'KEYS: ' + (keysOn ? 'ON' : 'OFF');
  if ($('sKeys').value !== SET.keys) $('sKeys').value = SET.keys;
  // start-card map and the settings map / help (redrawn when the controller or the names change)
  const key = [PAD.on, PAD.kind, padStyle(), dev, L.id].join('|');
  if (key !== cmKey) {
    cmKey = key; kgKey = '';
    const st = padStyle(), N = PADN[st], showPad = PAD.on && PAD.kind === 'standard';
    $('padMap').hidden = !(showPad && keysOn); $('padHint').hidden = PAD.on;
    if (showPad) { $('padMapSvg').innerHTML = ctrlSVG(true); $('padMapT').textContent = 'Your controller (' + STYLE_NAME[st] + ' names): what each stick and button does'; }
    $('padMapSet').innerHTML = ctrlSVG(true);
    $('padHelp').innerHTML = '<b>' + STYLE_NAME[st] + ':</b> ' + ['ls', 'rt', 'lt', 'lb', 'b', 'x', 'a', 'y', 'rb', 'up', 'down', 'menu', 'view'].map(id => N[id] + ' = ' + CM_DO[id]).join(' · ') + '.';
  }
  const live = cmLive();
  if (!$('startCard').hidden && !$('padMap').hidden) cmPaint($('padMap'), live);
  if (!$('setPanel').hidden) cmPaint($('padMapSet'), live);
  // the small corner card while riding
  const show = keysOn && !anyCard() && L.def && !L.done && !VOC.on && (dev === 'pad' || dev === 'key');   // mx-9: keyboard riders get the key card too (Rory couldn't find STAND)
  $('keyGuide').hidden = !show; document.body.classList.toggle('kgOn', show);
  if (!show) return;
  const set = kgSet(), N = PADN[padStyle()];
  const k2 = dev + '|' + set.join(',') + '|' + padStyle();
  if (k2 !== kgKey) {
    kgKey = k2;
    $('kgDev').textContent = dev === 'pad' ? '(' + (padStyle() === 'generic' ? 'gamepad' : STYLE_NAME[padStyle()]) + ')' : dev === 'phone' ? '(screen buttons)' : '(keyboard)';
    $('kgPad').innerHTML = dev === 'pad' ? ctrlSVG(false) : '';
    $('kgRows').innerHTML = set.map(id => { const a = ACT[id]; const main = dev === 'pad' ? (a[2] ? N[a[2]] + (id === 'rear' ? ' / ' + N.b : '') : N.lt + ' + ' + N.lb) : dev === 'phone' ? a[3] : a[1];
      return '<div class="kr" data-k="' + id + '"><b>' + main + '</b><span>' + a[0] + '</span></div>'; }).join('');
  }
  const t = performance.now(), k = (c) => keys.has(c);
  const act = {
    lean: Math.abs(P.steerK || 0) > 0.05 && (dev !== 'pad' || live.ls), gas: dev === 'pad' ? !!live.rt : P.gas > 0.03,
    front: dev === 'pad' ? !!live.lt : P.front > 0.05, rear: dev === 'pad' ? !!(live.lb || live.b) : P.rear > 0.05, brake: P.front > 0.05 && P.rear > 0.05,
    stand: standHeld() || k('KeyE'), start: dev === 'pad' ? !!live.a : k('Enter'), kill: dev === 'pad' ? !!live.up : k('KeyK'), pickup: dev === 'pad' ? !!live.down : k('KeyR'), view: dev === 'pad' ? !!live.y : k('KeyC'),
  };
  for (const el of $('kgRows').children) { const id = el.dataset.k; el.classList.toggle('hit', !!act[id] || t - (kgT[id] || -1e9) < 400); }
  if (dev === 'pad') cmPaint($('kgPad'), live);
}
function toggleKeys() { SET.keys = SET.keys === 'off' ? 'on' : 'off'; saveSet(); cmDirty(); }
// device-aware key names in goals, tips and messages: {STAND} {SIT} {LEAN} {GAS} {FULL} {BRAKE} {FRONT} {REAR} {START} {KILL}
function KT(s) {
  if (!s || s.indexOf('{') < 0) return s;
  const d = PAD.on ? (PAD.kind === 'standard' ? 'pad' : 'joy') : touch.on ? 'phone' : 'key', N = PADN[padStyle()];
  const tok = d === 'pad' ? { STAND: 'hold ' + N.x, SIT: 'let go of ' + N.x, LEAN: N.ls, GAS: N.rt, FULL: N.rt + ' all the way', BRAKE: N.lt + ' + ' + N.lb, FRONT: N.lt, REAR: N.lb, START: N.a, KILL: N.up }
    : d === 'joy' ? { STAND: 'hold button 2', SIT: 'let go of button 2', LEAN: 'the stick', GAS: 'stick forward', FULL: 'stick all the way forward', BRAKE: 'stick back', FRONT: 'stick back', REAR: 'stick back', START: 'button 1', KILL: 'K' }
    : d === 'phone' ? { STAND: 'tap STAND', SIT: 'tap STAND again', LEAN: 'the LEAN pad', GAS: 'THROTTLE', FULL: 'THROTTLE to the top', BRAKE: 'both BRAKE buttons', FRONT: 'FRONT BRAKE', REAR: 'REAR BRAKE', START: 'START', KILL: 'KILL' }
    : { STAND: 'hold 8', SIT: 'let go of 8', LEAN: 'A / D', GAS: 'W', FULL: 'Shift + W', BRAKE: 'S', FRONT: 'F', REAR: 'Space', START: 'Enter', KILL: 'K' };
  return s.replace(/\{([A-Z]+)\}/g, (m, k) => tok[k] !== undefined ? tok[k] : m);
}

// ==========================================================
//  TILT (phones: shared /assets/tilt.js) and VIBRATION (/assets/haptics.js)
//  Tilt left / right = lean, tilt forward = throttle, tilt back = both brakes.
// ==========================================================
const TILT = { ext: null, lib: window.Tilt || null };
const HAP = window.Haptics || null;
// mx-3 (Rory, Dec 2 2026): /assets/phonedrive.js gives phones the THROTTLE SLIDER (left edge), TURN TO STEER and the 0 button
const PD = window.PhoneDrive || null;
// mx-6: Rory found the turn-to-steer lean backwards on the bike, so it starts SWAPPED (Settings > TURN TO STEER DIRECTION)
if (PD) { PD.init({ mode: 'oneway', fwdLabel: '▲ GAS', turnSwap: true }); PD.buildSettings($('pdBox')); }
// mx-37 (Rory, Dec 4 2026): flashing yellow START STEPS arrows (/assets/startsteps.js): 0 (zero the phone), KILL to RUN,
// then START. Each one goes away when it's done; once the engine is running they stop until the kill switch / engine is off again.
// mx-40 (Rory, Dec 4 2026): on a laptop (no phone buttons) the note names the key instead.
(window.StartStepsQ = window.StartStepsQ || []).push({ blocked: () => anyCard() || !!S.paused || !L.def || L.done, steps: [
  { id: 'kill', el: '#killT', need: () => P.kill !== 'run', text: 'Flip the <b>KILL</b> switch to <b>RUN</b> (on). Then you can start the bike.',
    key: () => KT('Press <kbd>{KILL}</kbd>: flip the <b>KILL</b> switch to <b>RUN</b>.'), keyEl: '#eng' },
  { id: 'start', el: '#startT', need: () => !P.engine, text: 'Tap <b>START</b> to start the engine.',
    key: () => KT('Press <kbd>{START}</kbd> to <b>START</b> the engine.'), keyEl: '#eng' }] });
function readTilt() {
  if (TILT.ext) return TILT.ext;
  const Tl = TILT.lib; if (!Tl || !Tl.read) return null;
  try { const r = Tl.read() || {}; if (!r.on) return null; return { steer: clamp(+r.steer || 0, -1, 1), fwd: clamp(+r.fwd || 0, -1, 1) }; } catch (e) { return null; }
}
function tiltOn() { return !!(TILT.lib && TILT.lib.read && TILT.lib.read().on); }
function updTiltBtn() { const b = $('tiltBtn'); if (!b) return; const on = tiltOn(); b.textContent = on ? 'TILT: ON' : 'TILT: OFF'; b.classList.toggle('on', on); }
function setupTilt() {
  const Tl = TILT.lib; if (!Tl) { $('tiltBtn').hidden = true; $('tiltSet').hidden = true; return; }
  Tl.buildPanel($('tiltBox'), { title: 'TILT TO RIDE', help: 'Tilt left / right = lean. Tilt forward = throttle, tilt back = brakes. The THROTTLE lever and brake buttons still work.' });
  Tl.mountIndicator(document.body, { id: 'tiltIndMx', label: (o) => (o.fwd > 0.05 ? 'THROTTLE' : o.fwd < -0.08 ? 'BRAKE' : Math.abs(o.steer) > 0.02 ? (o.steer > 0 ? 'LEAN R' : 'LEAN L') : 'UPRIGHT') });
  Tl.on('enabled', updTiltBtn); Tl.on('disabled', updTiltBtn); Tl.on('settings', updTiltBtn);
  $('tiltBtn').onclick = (e) => {
    e.stopPropagation();
    const open = () => { openSettings(); $('tiltSet').scrollIntoView({ block: 'start' }); };
    if (!tiltOn()) Tl.enable().then((ok) => { updTiltBtn(); say(ok ? 'Tilt is ON. Hold the phone the way you like and tap CALIBRATE.' : 'Tilt is not available here. Use the LEAN pad.', 4); open(); });
    else open();
  };
  updTiltBtn();
}
function setupVibration() {
  const b = $('vibBtn'); if (!b) return;
  if (!HAP) { b.hidden = true; return; }
  const paint = () => { const on = HAP.enabled(); b.textContent = 'VIBRATION: ' + (on ? 'ON' : 'OFF') + (HAP.supported() ? '' : ' (this device can\'t vibrate)'); b.classList.toggle('on', on); };
  b.onclick = () => { HAP.setEnabled(!HAP.enabled()); if (HAP.enabled()) HAP.play('tap'); paint(); };
  paint();
}
function haptic(name) { try { if (HAP && HAP.enabled()) HAP.play(name); } catch (e) { } }
let rumbleOn = false;
function hapticsRumble(on) { if (!HAP || on === rumbleOn) return; rumbleOn = on; try { HAP.rumble(on && HAP.enabled(), 'rumble'); } catch (e) { } }

// ==========================================================
//  TOUCH CONTROLS (phones / tablets)
// ==========================================================
function setupTouch() {
  const on = SET.touch === 'on' || (SET.touch === 'auto' && matchMedia('(pointer: coarse)').matches);
  touch.on = on; document.body.classList.toggle('touch', on);
  const pad = $('leanPad'), knob = $('leanKnob');
  const moveLean = (e) => { const r = pad.getBoundingClientRect(); const x = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1); touch.lean = Math.abs(x) < 0.06 ? 0 : x; knob.style.left = `calc(${50 + x * 40}% - 27px)`; };
  pad.addEventListener('pointerdown', (e) => { try { pad.setPointerCapture(e.pointerId); } catch (er) { } moveLean(e); startAudio(); });
  pad.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') moveLean(e); });
  const upL = () => { touch.lean = null; knob.style.left = 'calc(50% - 27px)'; };
  pad.addEventListener('pointerup', upL); pad.addEventListener('pointercancel', upL);
  const lever = $('thrLever'), tk = $('thrKnob');
  const moveThr = (e) => { const r = lever.getBoundingClientRect(); touch.thr = clamp(1 - (e.clientY - r.top) / r.height, 0, 1); tk.style.bottom = `calc(${touch.thr * 100}% - ${touch.thr * 26}px)`; };
  lever.addEventListener('pointerdown', (e) => { try { lever.setPointerCapture(e.pointerId); } catch (er) { } moveThr(e); startAudio(); });
  lever.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') moveThr(e); });
  const upT = () => { touch.thr = 0; tk.style.bottom = '0'; };      // a throttle springs back when you let go
  lever.addEventListener('pointerup', upT); lever.addEventListener('pointercancel', upT);
  const hold = (id, k) => { const b = $(id); b.addEventListener('pointerdown', (e) => { try { b.setPointerCapture(e.pointerId); } catch (er) { } touch[k] = true; b.classList.add('held'); startAudio(); }); const up = () => { touch[k] = false; b.classList.remove('held'); }; b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); };
  hold('fbT', 'fb'); hold('rbT', 'rb');
  { const b = $('standT');                                             // mx-8 (Rory, Dec 2 2026): phone STAND is tap to stand, tap again to sit (big, see-through)
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); toggleStand(); kgFlash('stand'); startAudio(); }); }
  $('startT').onclick = () => startStopEngine();
  // KILL and RESET: extra buttons made here
  const kb = document.createElement('button'); kb.id = 'killT'; kb.textContent = 'KILL: RUN'; kb.onclick = () => toggleKill();
  const rb = document.createElement('button'); rb.id = 'resetT'; rb.textContent = 'PICK UP'; rb.onclick = () => keyAction('KeyR');
  $('tbtns').append(kb, rb); $('tbtns').style.gridTemplateColumns = 'repeat(3, ' + (innerHeight < 520 ? 62 : 70) + 'px)';
}

// ==========================================================
//  VOCAB: labels on the bike's parts and the track (like Sky Ready's VOCAB). B or the VOCAB button.
// ==========================================================
const VOC = { on: false, els: new Map() };
const BIKE_WORDS = {
  throttle: ['THROTTLE', 'right grip: twist to go'], frontBrake: ['FRONT BRAKE', 'right-hand lever'], clutch: ['CLUTCH', 'left lever (this sim shifts for you)'],
  rearBrake: ['REAR BRAKE', 'right foot pedal'], pegs: ['FOOT PEGS', 'stand on these over bumps'], bars: ['HANDLEBARS', 'steer and counter-steer'],
  kill: ['KILL SWITCH', 'red button: stops the engine'], tyres: ['KNOBBY TYRES', 'knobs dig into the dirt'], plate: ['NUMBER PLATE', 'no lights or mirrors on a dirt bike'],
};
function setVocab(on) {
  VOC.on = on; $('vocab').hidden = !on; document.body.classList.toggle('vocabOn', on); $('vocabBtn').classList.toggle('on', on); $('vocabBtn').textContent = on ? 'VOCAB: ON' : 'VOCAB';
  camSnap = true;
  if (!on) return;
  say('VOCAB: the bike\'s parts and the track words. Press VOCAB (B) again to hide them.', 2.5);
}
const V3 = new THREE.Vector3();
function project(v) { V3.copy(v).project(camera); return { x: (V3.x + 1) / 2 * innerWidth, y: (1 - V3.y) / 2 * innerHeight, ok: V3.z < 1 && V3.z > -1 }; }
function vocabFrame() {
  if (!VOC.on) return;
  const svg = $('vocabSvg'); let lines = '';
  const used = new Set();
  const el = (key, html, cls) => { let e = VOC.els.get(key); if (!e) { e = document.createElement('div'); e.className = 'lab ' + (cls || ''); e.innerHTML = html; $('vocab').appendChild(e); VOC.els.set(key, e); } used.add(key); return e; };
  // bike parts: labels pushed out from the bike's centre on screen, then spread so they don't overlap
  const c = project(BIKE.root.localToWorld(new THREE.Vector3(0, 0.9, 0)));
  // two columns (left and right of the bike), each sorted top to bottom, so no label hides another
  const items = [];
  for (const k of Object.keys(BIKE_WORDS)) {
    const a = BIKE.anchors[k]; if (!a) continue;
    const p = project(a.getWorldPosition(new THREE.Vector3())); if (!p.ok) continue;
    const w = BIKE_WORDS[k];
    items.push({ k, p, html: '<b>' + w[0] + '</b> <small>' + w[1] + '</small>', wd: (w[0].length * 8.2 + w[1].length * 6.1) + 18 });
  }
  const byX = items.slice().sort((A, B) => A.p.x - B.p.x); byX.forEach((it, i) => { it.left = i < Math.floor(byX.length / 2); });
  const small = innerHeight < 520, top = small ? 56 : 90, bot = innerHeight - (small ? 110 : 165);
  for (const side of [true, false]) {
    const col = items.filter(it => it.left === side).sort((A, B) => A.p.y - B.p.y);
    if (!col.length) continue;
    const gap = Math.min(34, (bot - top) / col.length);
    const y0 = clamp(col.reduce((t, it) => t + it.p.y, 0) / col.length - gap * (col.length - 1) / 2, top, Math.max(top, bot - gap * (col.length - 1)));
    const colX = side ? Math.min(c.x - 190, innerWidth * 0.3) : Math.max(c.x + 190, innerWidth * 0.7), edge = small && touch.on ? 92 : 6;
    col.forEach((it, i) => {
      it.ly = y0 + i * gap;
      it.lx = side ? clamp(colX - it.wd / 2, it.wd / 2 + 6, innerWidth - it.wd / 2 - edge) : clamp(colX + it.wd / 2, it.wd / 2 + 6, innerWidth - it.wd / 2 - edge);
      const e = el('b:' + it.k, it.html); e.style.left = it.lx + 'px'; e.style.top = it.ly + 'px';
      const ex = side ? it.lx + it.wd / 2 : it.lx - it.wd / 2;
      lines += `<line x1="${it.p.x}" y1="${it.p.y}" x2="${ex}" y2="${it.ly}" stroke="#ffd84a" stroke-width="2"/><circle cx="${it.p.x}" cy="${it.p.y}" r="4" fill="#ffd84a" stroke="#000" stroke-width="1"/>`;
    });
  }
  // track words (berm, whoops, tabletop, rollers, flat turn, gate, hay bales) when they are in front and not too far
  const cam = camera.position, placed = [];
  const tl = T.labels.map(lb => ({ lb, wp: new THREE.Vector3(lb.x, lb.y, lb.z) })).map(o => Object.assign(o, { dist: o.wp.distanceTo(cam) })).sort((a, b) => a.dist - b.dist);
  for (const { lb, wp, dist } of tl) {
    if (dist > 85) continue;
    const p = project(wp); if (!p.ok || p.x < -50 || p.x > innerWidth + 50 || p.y < 60 || p.y > innerHeight - 60) continue;
    if (placed.some(q => Math.abs(q.x - p.x) < 200 && Math.abs(q.y - p.y) < 50)) continue;      // the nearer word wins when two would overlap
    placed.push(p);
    const e = el('t:' + lb.name, lb.text.replace(/^([A-Z ]+):/, '<b>$1:</b>'), 'trk');
    const ly = p.y - 46;
    e.style.left = p.x + 'px'; e.style.top = ly + 'px';
    lines += `<line x1="${p.x}" y1="${p.y}" x2="${p.x}" y2="${ly}" stroke="#a78bfa" stroke-width="2"/><circle cx="${p.x}" cy="${p.y}" r="4" fill="#a78bfa" stroke="#000"/>`;
  }
  for (const [k, e] of VOC.els) e.style.display = used.has(k) ? '' : 'none';
  svg.innerHTML = lines;
}

// ==========================================================
//  SOUND (Web Audio; starts after the first key or tap). Hush-on-hide fix from Sky Ready / Road Ready:
//  Rory: the sound kept playing after he closed the simulator. Silence it whenever the page is hidden,
//  left or a link is clicked; close it when the page goes away.
// ==========================================================
const AU = { ctx: null };
function startAudio() {
  if (AU.ctx && AU.ctx.state === 'suspended') audioResume();
  if (AU.ctx || SET.sound !== 'on' || document.hidden) return;
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(); AU.ctx = c;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; AU.lp = lp;
    AU.eng = c.createGain(); AU.eng.gain.value = 0;
    // mx-24: a pulse (amplitude wobble) at the firing rate: deep for the four-stroke thump, slight for a two-stroke
    AU.am = c.createGain(); AU.am.gain.value = 0.6; lp.connect(AU.am); AU.am.connect(AU.eng); AU.eng.connect(c.destination);
    AU.lfo = c.createOscillator(); AU.lfo.type = 'square'; AU.lfoG = c.createGain(); AU.lfoG.gain.value = 0.3; AU.lfo.connect(AU.lfoG); AU.lfoG.connect(AU.am.gain); AU.lfo.start();
    AU.o1 = c.createOscillator(); AU.o1.type = 'sawtooth'; AU.o2 = c.createOscillator(); AU.o2.type = 'square';
    AU.o1.connect(lp); const g2 = c.createGain(); g2.gain.value = 0.45; AU.o2.connect(g2); g2.connect(lp); AU.o1.start(); AU.o2.start();
    const len = c.sampleRate * 1, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; AU.noise = buf;
  } catch (e) { AU.ctx = null; }
}
function audioStop(close) {
  const c = AU.ctx; if (!c) return;
  try { AU.eng.gain.value = 0; } catch (e) { }
  if (close) { try { AU.o1.stop(); AU.o2.stop(); AU.lfo.stop(); } catch (e) { } try { c.close(); } catch (e) { } AU.ctx = null; AU.closed = true; }
  else if (c.state === 'running') c.suspend().catch(() => { });
}
function audioResume() { if (AU.ctx && !document.hidden && AU.ctx.state === 'suspended') AU.ctx.resume().catch(() => { }); }
document.addEventListener('visibilitychange', () => { if (document.hidden) audioStop(false); else audioResume(); });
addEventListener('pagehide', () => audioStop(true));
addEventListener('beforeunload', () => audioStop(true));
addEventListener('pageshow', (e) => { if (e.persisted) AU.closed = false; });
document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a'); if (a) audioStop(false); }, true);
function audioTick() {
  const c = AU.ctx; if (!c || c.state !== 'running') return;
  const on = P.engine && !S.paused && !anyCard() && SET.sound === 'on';
  const kmh = P.v * 3.6, bands = [0, 16, 30, 44, 58, 90];
  let g = 1; while (g < 5 && kmh > bands[g]) g++;
  const frac = clamp((kmh - bands[g - 1]) / (bands[g] - bands[g - 1]), 0, 1);
  // mx-24 (Rory): each bike sounds like its engine. 85 and 125 = TWO-STROKES (fire every turn of the crank, rev very high:
  // a buzzy, nasal "ring-ding-ding"). 250 and 450 = FOUR-STROKE singles (fire every second turn: a lower, deeper thump;
  // the 450 is the deepest). ES = engine sound settings: rev scale, the two tones (x firing rate), filter, pulse depth, volume.
  const ES = { '85': { rs: 1.3, two: true, m1: 1, m2: 2, lp0: 1500, lpG: 3200, am: 0.08, vol: 0.85 },
    '125': { rs: 1.18, two: true, m1: 1, m2: 2, lp0: 1250, lpG: 2800, am: 0.1, vol: 0.95 },
    '250': { rs: 1.08, two: false, m1: 1, m2: 0.5, lp0: 650, lpG: 1700, am: 0.38, vol: 1 },
    '450': { rs: 1.0, two: false, m1: 1, m2: 0.5, lp0: 480, lpG: 1300, am: 0.5, vol: 1.15 } }[SET.bike] || null;
  const E = ES || { rs: 1, two: false, m1: 1, m2: 0.5, lp0: 500, lpG: 1400, am: 0.3, vol: 1 };
  let rpm = (kmh < 3 ? 1700 + P.gas * 7000 : 3200 + frac * 8000) * E.rs;
  if (P.air) rpm = (3500 + P.gas * 9000) * E.rs;
  if ((P.slip || 0) > 0.3) rpm *= 1 + P.slip * 0.15;                              // wheelspin in a slide: revs flare
  AU.rpm = (AU.rpm || 1700) + (rpm - (AU.rpm || 1700)) * 0.15;
  const fire = AU.rpm / 60 / (E.two ? 1 : 2), t = c.currentTime;                  // power pulses per second
  AU.o1.type = E.two ? 'sawtooth' : 'sawtooth'; AU.o2.type = E.two ? 'sawtooth' : 'square';
  AU.o1.frequency.setTargetAtTime(fire * E.m1, t, 0.03); AU.o2.frequency.setTargetAtTime(fire * E.m2, t, 0.03);
  AU.lfo.frequency.setTargetAtTime(fire, t, 0.03); AU.lfoG.gain.setTargetAtTime(E.am, t, 0.05); AU.am.gain.setTargetAtTime(1 - E.am, t, 0.05);
  AU.lp.frequency.setTargetAtTime(E.lp0 + P.gas * E.lpG, t, 0.05);
  AU.eng.gain.setTargetAtTime(on ? (0.05 + P.gas * 0.07) * E.vol : 0, t, 0.05);
}
function sound(kind, amt = 1) {
  const c = AU.ctx; if (!c || c.state !== 'running' || SET.sound !== 'on') return;
  const t = c.currentTime;
  if (kind === 'thud' || kind === 'crash') {
    const src = c.createBufferSource(); src.buffer = AU.noise; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = kind === 'crash' ? 900 : 220;
    const g = c.createGain(); g.gain.setValueAtTime(0.35 * amt, t); g.gain.exponentialRampToValueAtTime(0.001, t + (kind === 'crash' ? 0.9 : 0.25));
    src.connect(f); f.connect(g); g.connect(c.destination); src.start(t); src.stop(t + 1);
  } else if (kind === 'start' || kind === 'gate') {
    const o = c.createOscillator(); o.type = kind === 'gate' ? 'square' : 'sawtooth'; o.frequency.setValueAtTime(kind === 'gate' ? 220 : 40, t); o.frequency.linearRampToValueAtTime(kind === 'gate' ? 110 : 90, t + 0.35);
    const g = c.createGain(); g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.4); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.45);
  }
}
function beep() {
  const c = AU.ctx; if (!c || c.state !== 'running' || SET.sound !== 'on') return;
  const o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.frequency.value = 520; g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.25); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.3);
}

// ==========================================================
//  HUD: lean gauge (with the grip limit for the surface and bank under you), speed, body, engine
// ==========================================================
const lcv = $('leanCv'), lg = lcv.getContext('2d');
// mx-40 (Rory, Dec 4 2026): "I don't know if we need that lean thing that's in the middle centre at the bottom... try
// turning that off. You don't have to throw it away". Settings > LEAN GAUGE: OFF (default) / ON. Lesson 3 (hold a steady
// lean, "needle steady") still shows it, because that lesson is about the needle.
function gaugeOn() { return SET.gauge === 'on' || L.id === 'circle'; }
function drawGauge() {
  document.body.classList.toggle('mxGauge', gaugeOn());
  if (!gaugeOn()) return;
  const W = 500, H = 280, cx = 250, cy = 250, R = 205;
  lg.clearRect(0, 0, W, H);
  lg.fillStyle = 'rgba(14,18,24,.82)'; lg.beginPath(); lg.arc(cx, cy, R + 30, Math.PI, 0); lg.lineTo(cx + R + 30, cy + 26); lg.lineTo(cx - R - 30, cy + 26); lg.closePath(); lg.fill();
  const MAXG = 60 * DEG, ang = (th) => -Math.PI / 2 + th * (Math.PI / 2) / MAXG;     // 0 = straight up, +-60 deg at the sides
  const lim = Math.atan(P.mu || 0.8);
  const limR = lim + (P.bank || 0), limL = lim - (P.bank || 0);
  const arc = (a0, a1, col, w = 26, r = R) => { lg.strokeStyle = col; lg.lineWidth = w; lg.beginPath(); lg.arc(cx, cy, r, ang(a0), ang(a1)); lg.stroke(); };
  const warnF = Math.atan(TUNE.WARN_AT * (P.mu || 0.8));
  // right side (positive) and left side (negative)
  arc(0, Math.min(MAXG, warnF + (P.bank || 0)), '#22c55e'); arc(Math.min(MAXG, warnF + (P.bank || 0)), Math.min(MAXG, limR), '#facc15'); if (limR < MAXG) arc(limR, MAXG, '#ef4444');
  arc(-Math.min(MAXG, warnF - (P.bank || 0)), 0, '#22c55e'); arc(-Math.min(MAXG, limL), -Math.min(MAXG, warnF - (P.bank || 0)), '#facc15'); if (limL < MAXG) arc(-MAXG, -limL, '#ef4444');
  if (L.id === 'circle') { arc(15 * DEG, 25 * DEG, '#60a5fa', 10, R - 26); arc(-25 * DEG, -15 * DEG, '#60a5fa', 10, R - 26); }
  // ticks
  lg.strokeStyle = '#fff'; lg.lineWidth = 3; lg.fillStyle = '#dfe6ef'; lg.font = '700 20px system-ui'; lg.textAlign = 'center'; lg.textBaseline = 'middle';
  for (let d = -60; d <= 60; d += 15) { const a = ang(d * DEG); lg.beginPath(); lg.moveTo(cx + Math.cos(a) * (R + 14), cy + Math.sin(a) * (R + 14)); lg.lineTo(cx + Math.cos(a) * (R - 14), cy + Math.sin(a) * (R - 14)); lg.stroke(); if (d % 30 === 0) lg.fillText(Math.abs(d) + '°', cx + Math.cos(a) * (R - 40), cy + Math.sin(a) * (R - 40)); }
  // the bike (needle): a little bike from behind, leaning
  const th = clamp(P.lean || 0, -MAXG * 1.4, MAXG * 1.4);
  lg.save(); lg.translate(cx, cy); lg.rotate(th);
  lg.strokeStyle = '#fff'; lg.lineWidth = 8; lg.lineCap = 'round'; lg.beginPath(); lg.moveTo(0, 0); lg.lineTo(0, -R + 20); lg.stroke();
  lg.fillStyle = '#1b1b1d'; lg.fillRect(-11, -78, 22, 78);                   // tyre
  lg.fillStyle = '#f4f4f2'; lg.fillRect(-30, -120, 60, 30);                  // fender / bike
  lg.fillStyle = '#6d28d9'; lg.fillRect(-22, -150, 44, 30);                  // rider
  lg.fillStyle = '#f4f4f2'; lg.beginPath(); lg.arc(0, -168, 16, 0, Math.PI * 2); lg.fill();   // helmet
  lg.strokeStyle = '#ccc'; lg.lineWidth = 6; lg.beginPath(); lg.moveTo(-48, -112); lg.lineTo(48, -112); lg.stroke();   // bars
  lg.restore();
  lg.fillStyle = '#fff'; lg.font = '900 34px system-ui'; lg.textAlign = 'center';
  const deg = Math.round(Math.abs(P.lean || 0) / DEG);
  lg.fillStyle = 'rgba(14,18,24,.9)'; lg.fillRect(cx - 95, cy - 18, 190, 40); lg.fillStyle = '#fff';
  lg.fillText('LEAN ' + deg + '°' + (deg ? (P.lean > 0 ? ' R' : ' L') : ''), cx, cy + 4);
  lg.font = '700 18px system-ui'; lg.fillStyle = '#c4b5fd';
  const limHere = (P.lean || 0) >= 0 ? limR : limL;
  lg.fillText((P.surf === 'berm' ? 'BERM: bank ' + Math.round(Math.abs(P.bank || 0) / DEG) + '° · ' : '') + 'grip limit ' + Math.round(limHere / DEG) + '°', cx, cy - 34);
}
function hud(dt) {
  drawGauge(); speedSignsTick();
  $('spdN').textContent = Math.round(P.v * 3.6);
  const b = $('body'); b.textContent = P.stand ? 'STANDING' : 'SITTING'; b.classList.toggle('stand', P.stand);
  const e = $('eng'); e.textContent = P.engine ? 'ENGINE ON' : P.kill === 'off' ? 'KILL: OFF' : 'ENGINE OFF'; e.classList.toggle('off', !P.engine);
  $('thrBar').firstChild.style.height = Math.round(P.gas * 100) + '%'; $('fbBar').firstChild.style.height = Math.round(P.front * 100) + '%'; $('rbBar').firstChild.style.height = Math.round(P.rear * 100) + '%';
  const cs = $('cs'); cs.classList.toggle('on', !!P.counter); if (P.counter) cs.textContent = 'COUNTER-STEER: push the ' + (P.counter < 0 ? 'RIGHT' : 'LEFT') + ' grip to lean ' + (P.counter < 0 ? 'right' : 'left');
  const w = $('warn'); w.textContent = KT(P.warn || ''); w.classList.toggle('on', !!P.warn && !P.fallen);
  if (L.def && !L.done) $('goal').innerHTML = KT(L.wait ? '<b>Start the bike:</b> kill switch to RUN (<kbd>{KILL}</kbd>), then START (<kbd>{START}</kbd>)<small>Then: ' + L.def.short + '</small>' : L.def.goal());
  if (L.id === 'lap' || L.id === 'free') $('lapChip').textContent = 'Lap ' + fmtT(L.f.lapT || 0);
  const st = $('standT'); if (st) { st.classList.toggle('on', P.stand); st.textContent = P.stand ? 'STANDING (tap to sit)' : 'TAP: STAND'; }
  const sb = $('startT'); if (sb) { sb.textContent = P.engine ? 'STOP' : 'START'; sb.classList.toggle('stop', !!P.engine); }
  const kt = $('killT'); if (kt) kt.textContent = P.engine ? 'KILL' : 'KILL: ' + (P.kill === 'run' ? 'RUN' : 'OFF');   // mx-40: a small red emergency KILL while running
  // mx-38 (Rory, Dec 4 2026): "get rid of all the other controls that aren't going to be needed once the person starts
  // driving". Phone only: with the engine running, KILL, TURN TO STEER and the LEAN pad (if turn-to-steer is on) hide;
  // START / STOP and 0 hide while moving; PICK UP shows only after a fall. They all come back when the bike stops / engine is off.
  { const b = document.body; b.classList.toggle('mxRun', !!P.engine); b.classList.toggle('mxMove', P.v > 1.5); b.classList.toggle('mxFall', !!P.fallen); }
  if (tipT > 0) { tipT -= dt; if (tipT <= 0) $('tip').hidden = true; }
  if (msgT > 0) { msgT -= dt; if (msgT <= 0) $('msg').hidden = true; }
}

// ==========================================================
//  CAMERA
// ==========================================================
let camSnap = true;
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
let camH = 0;
const ZOOM = { close: 0.7, normal: 1, far: 1.4, vfar: 1.9 };          // mx-28 (Rory): "set how far I'm zooming in" (chase view)
function cameraFrame(dt) {
  const fx = Math.sin(P.h), fz = Math.cos(P.h);
  const k = camSnap ? 1 : 1 - Math.exp(-dt / 0.25);
  let dh = P.h - camH; dh = ((dh + Math.PI * 3) % (Math.PI * 2)) - Math.PI; camH += dh * (camSnap ? 1 : 1 - Math.exp(-dt / 0.35));
  const cx = Math.sin(camH), cz = Math.cos(camH);
  if (VOC.on) {
    // a close three-quarter view from the right-front, so the labels have room
    const rx = -Math.cos(P.h), rz = Math.sin(P.h);
    const tp = new THREE.Vector3(P.x + rx * 2.3 + fx * 1.9, P.y + 1.55, P.z + rz * 2.3 + fz * 1.9);
    camPos.lerp(tp, camSnap ? 1 : 1 - Math.exp(-dt / 0.2)); camera.position.copy(camPos);
    camLook.set(P.x + fx * 0.1, P.y + 0.85, P.z + fz * 0.1); camera.up.set(0, 1, 0); camera.lookAt(camLook);
  } else if (SET.cam === 'rider') {
    BIKE.root.updateMatrixWorld(true);
    const eye = BIKE.roll.localToWorld(new THREE.Vector3(0, P.stand ? 1.95 : 1.72, P.stand ? -0.12 : -0.32));
    const look = BIKE.pitch.localToWorld(new THREE.Vector3(0, -0.9, 9));
    const up = BIKE.roll.localToWorld(new THREE.Vector3(0, 1, 0)).sub(BIKE.roll.localToWorld(new THREE.Vector3(0, 0, 0)));
    camera.position.copy(eye); camera.up.set(0, 1, 0).lerp(up, 0.5).normalize(); camera.lookAt(look);
  } else {
    const z = ZOOM[SET.zoom] || 1, back = 5.4 * z, up = 2.2 * (0.55 + 0.45 * z);   // mx-28 (Rory): ZOOM setting
    const gy = Math.max(P.y, T.heightAt(P.x - cx * back, P.z - cz * back));
    const tp = new THREE.Vector3(P.x - cx * back, gy + up, P.z - cz * back);
    camPos.lerp(tp, k); camera.position.copy(camPos);
    camLook.set(P.x + cx * 3, P.y + 0.9, P.z + cz * 3);
    camera.up.set(0, 1, 0); camera.lookAt(camLook);
  }
  if (P.bounce > 0.2 && !VOC.on) { camera.position.y += (Math.random() - 0.5) * P.bounce * 0.06; }
  camSnap = false;
}
// ---------- mx-15 DUST (Rory): puffs of dirt kicked up by the back tyre. More with speed and throttle, a big cloud when the
// rear wheel spins or skids, a burst on every landing and on a crash. Grass and the hard pad make less.
const DUST = { pool: [], i: 0, acc: 0 };
{
  const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(176,146,104,1)'); gr.addColorStop(0.55, 'rgba(160,132,96,0.55)'); gr.addColorStop(1, 'rgba(150,124,90,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(cv);
  for (let i = 0; i < 140; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 })); sp.visible = false; scene.add(sp); DUST.pool.push({ sp, life: 0, max: 1, vx: 0, vy: 0, vz: 0, s0: 0.4 }); }
}
function dustPuff(x, y, z, n, spread, up, size) {
  for (let k = 0; k < n; k++) {
    const d = DUST.pool[DUST.i++ % DUST.pool.length];
    d.sp.position.set(x + (Math.random() - 0.5) * 0.4, y + 0.15, z + (Math.random() - 0.5) * 0.4);
    d.vx = (Math.random() - 0.5) * spread; d.vz = (Math.random() - 0.5) * spread; d.vy = up * (0.5 + Math.random() * 0.7);
    d.life = 0; d.max = 0.9 + Math.random() * 0.9; d.s0 = size * (0.7 + Math.random() * 0.6); d.sp.visible = true;
  }
}
function dustFrame(dt) {
  if (!dt) return;
  const surfK = P.surf === 'grass' ? 0.25 : P.surf === 'pad' ? 0.35 : P.surf === 'out' ? 0 : 1;
  const rx = P.x - Math.sin(P.h) * WB / 2, rz = P.z - Math.cos(P.h) * WB / 2, ry = T.heightAt(rx, rz);
  if (!P.air && !P.fallen && P.v > 1.5 && surfK) {
    const spin = (P.slip || 0) * 5 + (P.skid === 'rear' || P.rearLockT > 0 ? 2.5 : 0);   // mx-16: power slides roost a lot of dirt
    DUST.acc += dt * surfK * (P.v * 0.9 + P.gas * 10 + spin * 10);
    const back = -1.2;                                         // kicked out behind the wheel
    while (DUST.acc > 1) { DUST.acc -= 1; dustPuff(rx, ry, rz, 1, 1.2 + spin * 0.4, 0.5 + spin * 0.2, 0.55 + P.v * 0.02 + spin * 0.15); const d = DUST.pool[(DUST.i - 1) % DUST.pool.length]; d.vx += Math.sin(P.h) * back; d.vz += Math.cos(P.h) * back; }
  }
  if (P.fallen && !P.fallen.dusted) { P.fallen.dusted = true; dustPuff(P.x, T.heightAt(P.x, P.z), P.z, 18, 3, 1.2, 1.1); }
  for (const d of DUST.pool) {
    if (!d.sp.visible) continue;
    d.life += dt; const t = d.life / d.max;
    if (t >= 1) { d.sp.visible = false; continue; }
    d.sp.position.x += d.vx * dt; d.sp.position.y += d.vy * dt; d.sp.position.z += d.vz * dt;
    d.vx *= 1 - 1.5 * dt; d.vz *= 1 - 1.5 * dt; d.vy *= 1 - 1.2 * dt;
    const sz = d.s0 * (1 + t * 2.2); d.sp.scale.set(sz, sz, 1);
    d.sp.material.opacity = 0.55 * (1 - t) * Math.min(1, t * 6);
  }
}
function bikeFrame(dt) {
  dustFrame(dt);
  // mx-30: in a crash the rider comes off as a RAGDOLL (ragdoll.js) that keeps the bike's speed, is thrown, and flops to a stop
  if (P.fallen && !P.fallen.rag) {
    P.fallen.rag = true;
    RAG.start(BIKE.joints(), new THREE.Vector3(Math.sin(P.h) * P.v, P.air ? P.vy : 0, Math.cos(P.h) * P.v), P.fallen.kind, P.fallen.side);
  }
  if (!P.fallen && RAG.active) RAG.stop();
  if (RAG.active) RAG.step(dt, T.heightAt);
  const FF = P.fallen, fp = FF && FF.pt ? FF.pt : (P.air ? 0 : (P.wh || 0)), arm = fp < 0 ? WB / 2 : -WB / 2, lift = Math.abs(Math.sin(fp)) * WB / 2, fwd = arm * (1 - Math.cos(fp));
  BIKE.set({ x: P.x + Math.sin(P.h) * fwd, y: P.y + lift, z: P.z + Math.cos(P.h) * fwd, h: P.h + (P.rearYaw || 0) + (P.fallen ? 0 : (P.slideAng || 0)), pitch: P.pitch + fp, thrown: null, hideRider: RAG.active, lean: P.lean + (P.fallen ? 0 : 0), bar: clamp(P.bar, -0.6, 0.6), v: P.v, dt, stand: P.stand && !P.fallen, footOut: P.fallen || P.air ? 0 : -Math.sign(P.lean) * clamp(Math.max((P.slip || 0) * 2, !P.stand && Math.abs(P.lean) > 14 * DEG && P.v < 12 ? 0.8 : 0), 0, 1), riderLean: P.stand ? -P.lean * 0.15 : 0, showRider: !(SET.cam === 'rider' && !VOC.on) });
  const gH = T.heightAt(P.x, P.z);
  shadowG.position.set(P.x, gH + 0.03, P.z); shadowG.rotation.y = P.h;
  const hgt = Math.max(0, P.y - gH); shadow.material.opacity = clamp(0.38 - hgt * 0.08, 0.1, 0.38); shadow.scale.set(0.9 + hgt * 0.1, 2.2 + hgt * 0.1, 1);
}

// ==========================================================
//  THE LOOP
// ==========================================================
const FIX = 1 / 120;
function simStep(dt) {
  simT += dt;
  if (L.done) { standTick(); const inp = ekillInp(readInputs(dt)); physStep(dt, inp); return; }
  if (L.wait) {                               // mx-40: hold the lesson until the bike is started
    if (P.engine) L.wait = false;
    else { autoStep(); standTick(); physStep(dt, ekillInp(readInputs(dt))); return; }
  }
  L.t += dt;
  autoStep();
  standTick();
  const inp = ekillInp(readInputs(dt));
  physStep(dt, inp);
  if (L.def && !P.fallen) { if (L.def.tick(dt)) finishLesson(); }
}
const FRAME_HOOKS = [];
let last = performance.now(), accT = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  padPoll();
  if (!S.paused && !anyCard()) { accT += dt; while (accT >= FIX) { simStep(FIX); accT -= FIX; } } else accT = 0;
  bikeFrame(dt); cameraFrame(dt); hud(dt); kgTick(); audioTick();
  for (const f of FRAME_HOOKS) { try { f(dt); } catch (e) { console.warn(e); } }      // mx-29: race.js draws the other riders here
  renderer.render(scene, camera);
  vocabFrame();
  requestAnimationFrame(frame);
}

// ==========================================================
//  MENUS, SETTINGS
// ==========================================================
function openSettings() { $('setPanel').hidden = false; }
function toggleSettings() { $('setPanel').hidden = !$('setPanel').hidden; }
function setupMenus() {
  const sel = $('lessonSel');
  for (const l of LESSONS) { if (l.hidden) continue; const o = document.createElement('option'); o.value = l.id; o.textContent = (l.n ? l.n + '. ' : '') + l.name; sel.appendChild(o); }
  sel.onchange = () => { pick = sel.value; startLesson(sel.value); sel.blur(); };
  let pick = LESSONS[0].id;
  const btns = $('lessonBtns');
  const paintPick = () => { for (const b of btns.children) b.classList.toggle('on', b.dataset.id === pick); const l = LESSONS.find(q => q.id === pick); $('lessonInfo').innerHTML = '<b>' + (l.n ? 'Lesson ' + l.n + ': ' : '') + l.name + '.</b> ' + KT(l.info); };
  for (const l of LESSONS) {
    if (l.hidden) continue;
    const b = document.createElement('button'); b.dataset.id = l.id; b.innerHTML = (l.n ? l.n + '. ' : '') + l.name + '<small>' + l.short + '</small>';
    b.onclick = () => { pick = l.id; paintPick(); }; btns.appendChild(b);
  }
  const paintMode = () => { $('mPractice').classList.toggle('on', !testMode()); $('mTest').classList.toggle('on', testMode()); $('dLearner').classList.toggle('on', learner()); $('dRider').classList.toggle('on', !learner()); $('sMode').value = SET.mode; $('sDiff').value = SET.diff; };
  $('mPractice').onclick = () => { SET.mode = 'practice'; saveSet(); paintMode(); };
  $('mTest').onclick = () => { SET.mode = 'test'; saveSet(); paintMode(); };
  $('dLearner').onclick = () => { SET.diff = 'learner'; saveSet(); paintMode(); };
  $('dRider').onclick = () => { SET.diff = 'rider'; saveSet(); paintMode(); };
  $('goBtn').onclick = () => { startAudio(); startLesson(pick); };
  $('againBtn').onclick = () => startLesson(L.id);
  $('nextBtn').onclick = () => { const i = LESSONS.findIndex(l => l.id === L.id); startLesson(LESSONS[i + 1].id); };
  $('freeBtn').onclick = () => startLesson('free');
  $('menuBtn').onclick = () => { setTut(false); pick = L.id || pick; paintPick(); $('doneCard').hidden = true; $('startCard').hidden = false; };
  $('mlistClose').onclick = () => { $('mlistCard').hidden = true; };
  $('mlistRestart').onclick = () => startLesson(L.id);
  $('resetBtn').onclick = () => startLesson(L.id || pick);
  $('mistBtn').onclick = () => openList();
  $('setBtn').onclick = () => toggleSettings();
  $('viewBtn').onclick = () => toggleView();
  $('vocabBtn').onclick = () => setVocab(!VOC.on);
  const bindSel = (id, key, after) => { const e = $(id); e.value = SET[key]; e.onchange = () => { SET[key] = e.value; saveSet(); paintMode(); if (after) after(); e.blur(); }; };
  bindSel('sDiff', 'diff'); bindSel('sMode', 'mode'); bindSel('sCam', 'cam', () => { camSnap = true; for (const id of ['sCam2']) { const e = $(id); if (e) e.value = SET.cam; } }); bindSel('sCam2', 'cam', () => { camSnap = true; $('sCam').value = SET.cam; }); bindSel('sZoom', 'zoom', () => { camSnap = true; $('sZoom2').value = SET.zoom; }); bindSel('sZoom2', 'zoom', () => { camSnap = true; $('sZoom').value = SET.zoom; }); bindSel('sSound', 'sound', () => { if (SET.sound !== 'on') audioStop(false); else startAudio(); });
  bindSel('sBike', 'bike', applyBike); bindSel('sBike2', 'bike', applyBike); bindSel('sBike3', 'bike', () => { applyBike(); say('Bike: ' + (BIKES[SET.bike] || BIKES['250']).name, 1.5); }); applyBike();
  bindSel('sTouch', 'touch', () => { setupTouchClass(); cmDirty(); }); bindSel('sPad', 'pad', () => cmDirty()); bindSel('sKeys', 'keys', () => cmDirty());
  $('keysBtn').onclick = () => toggleKeys();
  // mx-21: LEFT / RIGHT turns on the two ovals (flat track, berm oval). The track is rebuilt, so the page reloads into the same lesson.
  { const b = $('dirBtn'), oval = TRACK === 'oval' || TRACK === 'berms'; b.hidden = !oval;
    b.textContent = 'TURNS: ' + (SET.ovalDir === 'right' ? 'RIGHT ↻' : 'LEFT ↺');
    b.onclick = () => { SET.ovalDir = SET.ovalDir === 'right' ? 'left' : 'right'; saveSet(); const u = new URLSearchParams(location.search); u.set('lesson', L.id || (TRACK === 'oval' ? 'oval' : 'bermoval')); u.set('track', TRACK); u.set('go', '1'); location.search = u.toString(); }; }
  paintMode();
  const ql = Q.get('lesson');
  const want = ql && (LESSONS.find(l => String(l.n) === ql || l.id === ql));
  if (want) pick = want.id;
  paintPick();
  return { want };
}
function setupTouchClass() { const on = SET.touch === 'on' || (SET.touch === 'auto' && matchMedia('(pointer: coarse)').matches); touch.on = on; document.body.classList.toggle('touch', on); }

// ---------- Training (mx-41, Rory Dec 7 2026) ----------
// "Eliminate all the choices because the screen's overwhelming ... say that this is a tutorial phase." The page opens on a
// Training card. Training = Lesson 1 (straight lane) on the 85 cc bike with only what that lesson needs: the 0, KILL, START,
// throttle and one BRAKE button. STAND, the rear brake, the gauge and the top-bar extras are hidden (body.mxTut); TURN TO STEER
// shrinks to a tiny "No tilt?" button for phones that can't rotate. FULL SIMULATOR goes to the normal screen.
const TUT = () => document.body.classList.contains('mxTut');
function setTut(on) {
  document.body.classList.toggle('mxTut', !!on);
  const fb = $('fbT'); if (fb) fb.textContent = on ? 'BRAKE' : 'FRONT BRAKE';
  const tb = $('pdTurnBtn'); if (tb && on) tb.title = 'No tilt on your phone? Tap to use the LEAN pad instead.';
}

// ---------- start ----------
resetBike(PAD_LANE.x0, PAD_LANE.z, 90 * DEG, { engine: false, kill: 'off' });
L.def = LESSONS[0]; L.id = 'ride'; L.def.setup();
const boot = setupMenus();
setupTouch(); setupTilt(); setupVibration();
{ const gb = $('gaugeBtn');                // mx-40: Settings > LEAN GAUGE
  if (gb) { const pg = () => { gb.textContent = 'LEAN GAUGE: ' + (SET.gauge === 'on' ? 'ON' : 'OFF'); gb.classList.toggle('on', SET.gauge === 'on'); };
    gb.onclick = () => { SET.gauge = SET.gauge === 'on' ? 'off' : 'on'; saveSet(); pg(); }; pg(); } }
if (boot.want && Q.get('go') === '1') startLesson(boot.want.id);
else if (!boot.want) { $('startCard').hidden = true; $('tutCard').hidden = false; }   // mx-41: open on the simple Training card
$('tutGo').onclick = () => {
  startAudio(); setTut(true);
  SET.bike = '85'; SET.diff = 'learner'; SET.mode = 'practice'; applyBike();   // the basic bike, learner, practice (not saved)
  startLesson('ride'); say('Training', 2);
};
$('tutFull').onclick = () => { setTut(false); $('tutCard').hidden = true; $('startCard').hidden = false; };
$('fullBtn').onclick = () => { setTut(false); $('doneCard').hidden = true; $('startCard').hidden = false; };
requestAnimationFrame(frame);

// ==========================================================
//  TEST HOOK: window.MX
// ==========================================================
window.MX = {
  version: 'mx-2', TRACK, TUNE, P, T, L, LESSONS: LESSONS.map(l => l.id),
  // mx-29: for race.js (race with friends)
  THREE, scene, makeDirtBike, TRACK, FRAME_HOOKS, fmtT, say, startLesson, sim: { G, DEG, BIKES, getSet: () => SET },
  start(id, opt = {}) { if (opt.mode) SET.mode = opt.mode; if (opt.diff) SET.diff = opt.diff; startLesson(id); return this.state(); },
  auto(on = true) { AUTO.on = on; AUTO.plan = null; AUTO.out = null; return on; },
  script(o) { if (o === null) { SCRIPT.on = false; return; } Object.assign(SCRIPT, { steer: 0, gas: 0, front: 0, rear: 0 }, o, { on: true }); },
  advance(sec, opts = {}) {
    const n = Math.round(sec / FIX);
    for (let i = 0; i < n; i++) { if (S.paused) break; simStep(FIX); if (opts.untilDone && L.done) break; if (opts.until && opts.until()) break; }
    camSnap = true; bikeFrame(0); cameraFrame(0.016); hud(0); renderer.render(scene, camera); vocabFrame();
    return this.state();
  },
  render() { bikeFrame(0); cameraFrame(0.016); hud(0); renderer.render(scene, camera); vocabFrame(); },
  state() {
    return { lesson: L.id, t: +L.t.toFixed(2), done: L.done, result: L.result || null, mistakes: MISTAKES.map(m => m.title), falls: FALLS.map(f => f.title),
      x: +P.x.toFixed(2), z: +P.z.toFixed(2), y: +P.y.toFixed(2), kmh: +(P.v * 3.6).toFixed(1), lean: +(P.lean / DEG).toFixed(1), s: +P.s.toFixed(1), d: +P.d.toFixed(2),
      air: P.air, stand: P.stand, engine: P.engine, kill: P.kill, fallen: !!P.fallen, surf: P.surf, warn: P.warn, vocab: VOC.on, pad: PAD.on ? { kind: PAD.kind, lean: PAD.lean, thr: PAD.thr } : null };
  },
  press(code) { if (!keys.has(code)) keyAction(code); keys.add(code); },
  release(code) { keys.delete(code); },
  vocab(on) { setVocab(on); return VOC.on; },
  labels() { return [...VOC.els.entries()].filter(([, e]) => e.style.display !== 'none').map(([k]) => k); },
  fall(why, kind) { fall('Test', why || 'forced by the test hook', kind); },
  riderLow() { BIKE.root.updateMatrixWorld(true); const bx = new THREE.Box3().setFromObject(BIKE.rider); return +(bx.min.y - T.heightAt(P.x, P.z)).toFixed(2); },
  tilt(o) { TILT.ext = o; },
  pad: PAD, padPoll, AUTO, SET, KT,
  // mx-42: for demo.js (the self-playing DEMO for videos)
  startAudio, setTut, applyBike, toggleKill, startEngine, setCam(c) { SET.cam = c; camSnap = true; for (const id of ['sCam', 'sCam2']) { const e = $(id); if (e) e.value = c; } },
  keyGuide() { const g = $('keyGuide'); return { shown: !g.hidden, rows: [...$('kgRows').children].map(e => e.textContent), hit: [...$('kgRows').querySelectorAll('.hit')].map(e => e.dataset.k), padHit: [...$('kgPad').querySelectorAll('.cs.hit')].map(e => e.dataset.c) }; },
};
