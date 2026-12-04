// ==========================================================
//  SKY READY - FLIGHT SIMULATOR - DRAFT 1 (build flight)  ·  f9 Dec 4 2026: START STEPS arrows through the pre-flight checklist and START ENGINE (lessons on the ground)
//  Rory: "A plane simulator - a single-person Cessna. Take off from runways and
//  land, deal with crosswind, yaw, pull back and forward on the stick."
//  CONTROLS (Rory's scheme):
//   W = stick forward (nose DOWN)          S = stick back (nose UP)
//   A or D alone = RUDDER (yaw; on the ground it steers the nose wheel)
//   A+W, D+W, A+S, D+S = ROLL and turn that way (aileron + rudder together)
//   Shift + A/D = ailerons only (for the wing-low crosswind method)
//   Up / Down arrows = throttle, SPACE = brakes (and idle), F / R = flaps down / up,
//   Q / E or Num 8 / Num 2 = trim nose down / up, Num 4 / 6 = rudder trim, Num 5 = trim to middle, K = seatbelt, L = landing light, Enter = start engine,
//   V = cockpit / chase view, Z / C = look left / right, X = wiper (fun), P = pause,
//   M = mistakes, H = controls help, Esc = settings.
//  f7 (Dec 3, 2026): Xbox controller fixes (throttle no longer sits at full; right stick = throttle; LB/RB rudder;
//   checklist and steps name the controller; CONTROLS help; TRY AGAIN / START OVER after a crash),
//  f8 (Dec 3, 2026): VOCAB button (G): gauge name tags, tap a gauge for its meaning, 10-question gauge test.
//  LESSONS (?mission=): taxi, takeoff, turns, circuit, landing, crosswind, stall, xc.
//  Mistakes cost 1 point (like Road Ready): Practice shows a tip right away, Test shows
//  the list at the end. Air rules (Transport Canada): see RULES below.
//  Test hook: window.SKY (advance(), press(), state()...).
// ==========================================================
import * as THREE from 'three';
import { Plane, KT, FT, FPM, AC, STRIKE } from './fdm.js?v=5';
import * as W from './world.js';
import { makeCessna, makeCockpit, makeFlyingCar, animate } from './planes.js';

const $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const angDiff = (a, b) => ((a - b + 540) % 360) - 180;          // degrees, -180..180
const fmt = (v, n = 0) => (Number.isFinite(v) ? v.toFixed(n) : '--');
const RW = W.RWY;

// ---------- settings (saved in this browser; ?wind=x10 etc. override) ----------
const SET = Object.assign({ diff: 'learner', mode: 'practice', wind: 'calm', xside: 'right', cloud: 'none', vis: 'clear', rain: 'off', wiper: 'off', skin: 'cessna', sound: 'on', touch: 'auto', autotrim: 'on', pad: 'auto', padinv: 'normal', padrud: 'auto', padthr: 'auto', padlook: 'auto' },
  (() => { try { return JSON.parse(localStorage.getItem('sky-settings') || '{}'); } catch (e) { return {}; } })());
for (const k of Object.keys(SET)) if (Q.get(k)) SET[k] = Q.get(k);
const saveSet = () => { try { localStorage.setItem('sky-settings', JSON.stringify(SET)); } catch (e) { } };
const learner = () => SET.diff !== 'pilot';
const testMode = () => SET.mode === 'test';

// ---------- renderer, scene, camera ----------
const view = $('view');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
view.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const SKY_COL = new THREE.Color(0x9cc4e8);
scene.background = SKY_COL.clone();
scene.fog = new THREE.Fog(0xb9d2ea, 4000, 15000);
scene.add(new THREE.HemisphereLight(0xe4f0ff, 0x5a6a48, 1.5));
const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(-0.4, 1, 0.3); scene.add(sun);
const camera = new THREE.PerspectiveCamera(68, 1, 0.1, 22000);
const world = W.buildWorld(scene, renderer);

// ---------- the aeroplane ----------
const plane = new Plane({ groundY: W.groundY, surface: W.surface });
const craft = new THREE.Group(); scene.add(craft);
const cessna = makeCessna(), car = makeFlyingCar(), cockpit = makeCockpit();
craft.add(cessna, car, cockpit);
let model = cessna;
const EYE = new THREE.Vector3(-0.3, 0.58, -0.15);
const look = { yaw: 0, pitch: -0.07, dragging: false };
let viewMode = Q.get('view') === 'chase' ? 'chase' : 'cockpit';
const chase = { pos: new THREE.Vector3(), init: false };

// ---------- the other plane (traffic on final) ----------
const ai = { mesh: makeCessna({ body: 0xf2f2f2, trim: 0x2050c0, glass: 0x2a3d52 }), on: false, x: 0, y: 0, z: 0, h: 270, v: 0, phase: '', t: 0 };
ai.mesh.visible = false; scene.add(ai.mesh);

// ---------- controls state ----------
const ctl = { elev: 0, ail: 0, rud: 0, thr: 0, brake: 0, flaps: 0, trim: 0, engine: false };
const S = { belt: false, light: false, park: true, wiper: false, paused: false, auto: null, crank: 0 };
const keys = new Set();
const touch = { on: false, x: 0, y: 0, rudL: false, rudR: false, brake: false, look: 0 };

// ---------- lessons ----------
const TO_TRIM = [0.3, 0.55];        // the green take-off band on the trim indicator
const LESSONS = [
  { id: 'taxi', n: 1, name: 'Taxi to the runway', info: 'Start the engine, taxi on the yellow line to runway 27, stop at the hold-short line, read the windsock, give way to a plane on final, then line up.' },
  { id: 'takeoff', n: 2, name: 'Take-off and climb', info: 'Full power, keep the centre line with the rudder, rotate at 55 kt, climb at 75 kt, turn left at 500 ft (away from the town), level at 1000 ft.' },
  { id: 'turns', n: 3, name: 'Straight and level, and turns', info: 'Hold 2000 ft. Coordinated turns with A+S / D+S. Keep the slip ball in the middle.' },
  { id: 'circuit', n: 4, name: 'The circuit (traffic pattern)', info: 'Take off, left-hand circuit at 1000 ft: crosswind, downwind, base, final, land. Radio calls on screen.' },
  { id: 'landing', n: 5, name: 'Landing', info: 'Start on final. 65 kt, full flaps, follow the PAPI lights, flare, touch down on the centre line, stop.' },
  { id: 'crosswind', n: 6, name: 'Crosswind landing', info: 'Same as Landing with 10 kt of wind from the side: crab into the wind, then kick straight with the rudder just before touchdown.' },
  { id: 'stall', n: 7, name: 'Bonus: the stall', info: 'At 3000 ft: power off, slow down until the horn, feel the stall and the wing drop, then recover.' },
  { id: 'xc', n: 8, name: 'Bonus: cross-country to the farm strip', info: 'Take off from runway 27 and land on the grass farm strip (runway 36) north-east of the airport.' },
  { id: 'free', n: 0, name: 'Free flight', info: 'No lesson: fly anywhere. The rules still count.' },
];
const LES = Object.fromEntries(LESSONS.map(l => [l.id, l]));
let lesson = LES[Q.get('mission')] ? Q.get('mission') : 'free';
const MS = { step: 0, t: 0, stepT: 0, flags: {}, done: false, steps: [], startAlt: 0, turned: 0, lastHdg: 0, td: null, q: null };

// ---------- wind ----------
const WIND = { dir: 0, kt: 0, gust: 0, vec: new THREE.Vector3() };
function setWind() {
  const w = lesson === 'crosswind' && !/^x/.test(SET.wind) ? 'x10' : SET.wind;
  const xd = SET.xside === 'left' ? 180 : 360;
  Object.assign(WIND, ({ calm: { dir: 270, kt: 0, gust: 0 }, light: { dir: 270, kt: 5, gust: 0 }, gusty: { dir: 250, kt: 12, gust: 8 },
    x5: { dir: xd, kt: 5, gust: 0 }, x10: { dir: xd, kt: 10, gust: 0 }, x15: { dir: xd, kt: 15, gust: 0 } })[w] || { dir: 270, kt: 0, gust: 0 });
}
function windNow(t) {
  const g = WIND.gust * (learner() ? 0.5 : 1);
  const n = 0.5 + 0.5 * Math.sin(t * 0.63) * Math.sin(t * 1.71 + 1.3) + 0.25 * Math.sin(t * 3.3);
  const sp = (WIND.kt + g * clamp(n, 0, 1)) * KT;
  const d = (WIND.dir + (g ? 8 * Math.sin(t * 0.37) : 0)) * Math.PI / 180;
  const agl = plane.out.agl || 0, k = 0.75 + 0.25 * clamp(agl / 60, 0, 1);      // less wind near the ground
  return WIND.vec.set(-Math.sin(d) * sp * k, 0, Math.cos(d) * sp * k);
}
const windFromText = () => WIND.kt ? `from ${String(Math.round(WIND.dir)).padStart(3, '0')}° at ${WIND.kt}${WIND.gust ? ' gusting ' + (WIND.kt + WIND.gust) : ''} kt` : 'calm';

// ---------- trim for a speed (so lessons that start in the air are steady) ----------
function trimFor(kt, flapIdx) {
  const f = AC.FLAPS[flapIdx] / 30, V = kt * KT, q = 0.5 * 1.225 * V * V, CL = AC.m * 9.81 / (q * AC.S);
  const a = (CL - (AC.CL0 + 0.7 * f)) / AC.CLa;
  const de = -(AC.Cm0 + AC.Cma * a + AC.Cmf * f) / AC.Cmde;
  return { trim: clamp(-de / AC.trimDe, -1, 1), alpha: a };
}

// ---------- mistakes (Road Ready style: -1 each, the flight goes on) ----------
const MISTAKES = []; const lastM = {};
function mistake(title, why) {
  const t = MS.t;
  if (lastM[title] !== undefined && t - lastM[title] < 8) return false;
  lastM[title] = t;
  MISTAKES.push({ t, title, why, where: where() });
  updPoints();
  if (!testMode()) { showTip(title, why); flashMinus(); beep(); }
  return true;
}
function where() { const o = plane.out; return o.onGround ? `on the ground, ${fmt(o.gs)} kt` : `${fmt(o.aglFt, 0)} ft, ${fmt(o.kias)} kt`; }
function updPoints() { $('ptsChip').textContent = 'Points: ' + (MISTAKES.length ? '−' + MISTAKES.length : '0'); $('ptsChip').classList.toggle('bad', MISTAKES.length > 0); $('mistBtn').textContent = `MISTAKES (${MISTAKES.length})`; }
let tipT = 0;
function showTip(title, why) { $('tip').innerHTML = `<b>${title}</b>${padify(why)}`; $('tip').hidden = false; tipT = 7; }
function flashMinus() { const m = $('minus'); m.style.opacity = 1; setTimeout(() => { m.style.opacity = 0; }, 900); }
let msgT = 0;
function say(text, sec = 3) { $('msg').textContent = padify(text); $('msg').hidden = false; msgT = sec; }
let radioT = 0;
function radio(text, sec = 9) { $('radio').innerHTML = '<b>RADIO (on-screen only):</b> ' + text; $('radio').hidden = false; radioT = sec; }
function fillList(el) {
  el.innerHTML = '';
  if (!MISTAKES.length) { el.innerHTML = '<li>No mistakes. Well flown!</li>'; return; }
  for (const m of MISTAKES) { const li = document.createElement('li'); li.innerHTML = `<b>${m.title}</b> <span style="color:#9fb8d8">(${fmtT(m.t)}, ${m.where})</span><small>${m.why}</small>`; el.appendChild(li); }
}
const fmtT = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');

// ---------- the rules ----------
// Sources (kept simple for Grade 9-10):
//  CARs 602.96: make all turns to the LEFT in the aerodrome circuit; watch for other traffic and avoid collisions.
//  CARs 602.14: over a built-up area, at least 1000 ft above the highest obstacle within 2000 ft (except take-off/landing).
//  CARs 605.27: safety belt and shoulder harness fastened for take-off and landing.
//  TC "Back into the Circuit" (Aviation Safety Letter 3/2024): landing lights and beacon on; land into the wind when practical.
//  TC circuit poster TP 11541: circuit at 1000 ft above the aerodrome (AAE).
const TOWN_Z = { x0: W.TOWN.x0 - 300, x1: W.TOWN.x1 + 300, z0: W.TOWN.z0 - 300, z1: 665 + 300 };
const R = { ballT: 0, offT: 0, lightT: 0, slowT: 0, altT: 0, cAltT: 0, offCL: 0 };
function rules(dt) {
  const o = plane.out, L = learner(), id = lesson;
  if (!S.started) return;
  const moving = o.gs > 2;
  // seatbelt before taxi
  if (o.onGround && moving && !S.belt) mistake('NO SEATBELT', 'Fasten your seatbelt and shoulder harness (K) before the engine starts and before you move. (CARs 605.27: belts on for take-off and landing.)');
  // on the ground: stay on the pavement
  if (o.onGround && o.gs > 3) {
    const surf = W.surface(plane.pos.x, plane.pos.z);
    const onStrip = Math.abs(plane.pos.x - W.STRIP.x) < W.STRIP.w / 2 + 3 && plane.pos.z > W.STRIP.z0 - 20 && plane.pos.z < W.STRIP.z1 + 20;
    if (surf === 'grass' && !onStrip) { R.offT += dt; if (R.offT > 0.4) mistake(W.onRunway(plane.pos.x, plane.pos.z, 25) ? 'LEFT THE RUNWAY' : 'LEFT THE TAXIWAY', 'Your wheels went onto the grass. On the ground, steer with the rudder (A / D) and go slower.'); }
    else R.offT = 0;
    if (!W.onRunway(plane.pos.x, plane.pos.z) && surf === 'paved' && o.gs > (L ? 20 : 15)) mistake('TAXI TOO FAST', 'Taxi no faster than a fast walk or a slow jog (about 10-15 kt). Use less power and the brakes (SPACE).');
  }
  // the stall warning in flight (not in the stall lesson, not in the last 20 ft of a landing)
  if (o.stallWarn && !o.onGround && o.aglFt > 25 && id !== 'stall') { R.slowT += dt; if (R.slowT > 0.6) mistake('TOO SLOW: STALL WARNING', 'The stall horn means the wing is close to stalling. Lower the nose a little (W) and add power (↑). Keep a margin above the stall speed (about 48 kt, 40 kt with full flaps).'); }
  else R.slowT = 0;
  // over the town
  const px = plane.pos.x, pz = plane.pos.z;
  if (!o.onGround && o.aglFt < 1000 && o.aglFt > 30 && px > TOWN_Z.x0 && px < TOWN_Z.x1 && pz > TOWN_Z.z0 && pz < TOWN_Z.z1) mistake('TOO LOW OVER THE TOWN', 'Over a town, stay at least 1000 ft above the highest building nearby (CARs 602.14). Climb, or go around the town.');
  // landing light in the circuit area
  const nearField = Math.hypot(px - (RW.x0 + RW.x1) / 2, pz - RW.z) < 4500;
  if (!o.onGround && nearField && o.aglFt < 1500 && !S.light && id !== 'turns' && id !== 'stall') { R.lightT += dt; if (R.lightT > 15) mistake('LANDING LIGHT OFF IN THE CIRCUIT', 'Turn on the landing light (L) near the airport, so other pilots can see you (Transport Canada).'); }
  else R.lightT = 0;
  // limits
  if (o.kias > 163) mistake('TOO FAST (OVER THE RED LINE)', 'Never go past the red line on the airspeed (163 kt). Pull the power back and raise the nose gently.');
  if ((o.flaps > 12 && o.kias > 88) || (o.flaps > 2 && o.kias > 112)) mistake('FLAPS OUT TOO FAST', 'Only use flaps in the white arc: 10° up to 110 kt, more flaps only under 85 kt.');
  if (o.tailStrike && o.gs > 20) mistake('TAIL STRIKE', 'The tail hit the runway. Pull back gently: lift the nose only a little at 55 kt, and in the flare keep it just above the horizon.');
}
// touchdowns are judged where they happen
function judgeTouchdown(e) {
  const L = learner(), fpm = -e.vs / FPM;
  const crashAt = L ? 950 : 750;
  const onRwy = W.onRunway(e.x, e.z, 1);
  const onStrip = Math.abs(e.x - W.STRIP.x) < W.STRIP.w / 2 + 2 && e.z > W.STRIP.z0 && e.z < W.STRIP.z1;
  if (fpm > crashAt) { plane.crash(`You hit the ground at ${Math.round(fpm)} ft/min. Over ${crashAt} ft/min breaks the landing gear.`); return; }
  const tdz = Math.round(RW.x1 - e.x), cl = Math.abs(e.z - RW.z), crab = Math.abs(angDiff(e.hdg, e.hdg > 180 || e.hdg < 0 ? 270 : 90));
  const hd = e.hdg * Math.PI / 180, rx = Math.cos(hd), rz = Math.sin(hd);              // right of the nose
  const drift = Math.abs(e.vx * rx + e.vz * rz);
  MS.td = { fpm, tdz, cl, crab, drift, onRwy };
  vib(fpm > 500 ? 'jolt' : 'thump');
  if (onRwy) say(`Touchdown: ${Math.round(fpm)} ft/min down, ${cl.toFixed(1)} m from the centre line, ${tdz} m past the threshold.`, 6);
  if (!onRwy && !onStrip) { mistake('LANDED OFF THE RUNWAY', 'Line up with the runway on final, and keep the centre line with small rudder (A / D) and roll (A+S / D+S) corrections.'); return; }
  if (fpm > 500) mistake('HARD LANDING', `You came down at ${Math.round(fpm)} ft/min. In the flare, pull back gently (S) so the plane settles: under 300 ft/min is a good landing.`);
  if (e.nose) mistake('LANDED ON THE NOSE WHEEL', 'Touch down on the main wheels first: in the flare raise the nose a little above the horizon.');
  if (onRwy) {
    if (cl > (L ? 5 : 3.5)) mistake('TOUCHED DOWN OFF THE CENTRE LINE', `You were ${cl.toFixed(1)} m from the centre line. Fix small drifts early with the rudder and gentle roll.`);
    if (tdz > 500) mistake('LANDED TOO LONG', `You touched down ${tdz} m past the start of the runway. Aim for the big white blocks (300 m); if you are too high, go around (full power, climb).`);
    if (crab > (L ? 8 : 5) || drift > (L ? 2.2 : 1.5)) mistake('SIDEWAYS TOUCHDOWN', `The nose was ${crab.toFixed(0)}° off the runway (or you drifted ${drift.toFixed(1)} m/s sideways). In a crosswind, just before touchdown, KICK the nose straight with rudder (A or D) and hold the upwind wing a little low.`);
  }
}

// ---------- lesson scripts ----------
const STEP = (goal, done, extra = {}) => Object.assign({ goal, done }, extra);
const o_ = () => plane.out;
const hdgNear = (h, tol = 12) => Math.abs(angDiff(o_().hdg, h)) < tol;
const climbSteps = () => [
  STEP('<b>Landing light ON (L).</b> Hold <kbd>↑</kbd> to full power. Keep the centre line with <kbd>A</kbd>/<kbd>D</kbd> (rudder). Watch the airspeed.<small>The plane wants to swing LEFT at full power: use a little right rudder (D).</small>', () => o_().kias > 54,
    { enter: () => radio('"Sky Ready traffic, Cessna C-GSKY, departing runway 27, Sky Ready."') }),
  STEP('<b>55 kt: ROTATE.</b> Pull back gently (<kbd>S</kbd>) to lift the nose. The plane flies off the runway by itself.', () => plane.airT > 1.5 && o_().aglFt > 15),
  STEP('<b>Climb at 75 kt.</b> Use small <kbd>S</kbd>/<kbd>W</kbd> to hold 75 kt, then trim (<kbd>E</kbd>/<kbd>Q</kbd>) so you can let go. Fly straight ahead (heading 270).', () => o_().aglFt > 500),
  STEP('<b>500 ft: turn LEFT to heading 180</b> (south) with <kbd>A</kbd>+<kbd>S</kbd>, about 15-20° of bank. This is the crosswind leg. It keeps you away from the town.', () => hdgNear(180, 15)),
];
function buildSteps(id) {
  const o = o_;
  if (id === 'taxi') return [
    STEP('<b>Add a little power</b> (<kbd>↑</kbd>, about 1000 RPM) to start rolling. Follow the yellow line to the taxiway. <kbd>A</kbd>/<kbd>D</kbd> steer the nose wheel.<small>SPACE = brakes. Taxi at a walking or jogging speed (under 15 kt).</small>', () => Math.abs(plane.pos.z - W.TWY.z) < 6),
    STEP('<b>Turn RIGHT (<kbd>D</kbd>) onto the taxiway</b> and taxi east to the end (runway 27). Keep the nose wheel on the yellow line.', () => plane.pos.x > W.TWY.conn[2] - 25),
    STEP('<b>Turn LEFT (<kbd>A</kbd>) toward the runway and STOP before the yellow hold-short lines</b> (SPACE). Never cross them without checking for traffic.', () => o().gs < 1 && plane.pos.z > W.TWY.hold + 0.5 && plane.pos.z < W.TWY.hold + 25 && Math.abs(plane.pos.x - W.TWY.conn[2]) < 10,
      { enter: () => aiStart() }),
    STEP('<b>Check the windsock</b> (orange and white, to your left).', () => MS.flags.sock, { enter: () => askSock() }),
    STEP('<b>Traffic on final!</b> A plane is landing on runway 27. <b>Hold short</b> until it has landed and turned off the runway.', () => !ai.on || ai.phase === 'clear',
      { enter: () => radio('"Sky Ready traffic, Cessna C-GABC, short final runway 27, full stop, Sky Ready."') }),
    STEP('<b>Runway clear.</b> Taxi onto the runway, turn LEFT and <b>line up on the centre line facing west (heading 270)</b>. Then stop.', () => W.onRunway(plane.pos.x, plane.pos.z) && Math.abs(plane.pos.z - RW.z) < 3 && hdgNear(270, 8) && o().gs < 1,
      { enter: () => radio('"Sky Ready traffic, Cessna C-GSKY, backtracking... no: lining up runway 27, Sky Ready."'.replace('backtracking... no: ', '')) }),
  ];
  if (id === 'takeoff') return [...climbSteps(),
    STEP('<b>Level off at 1000 ft</b> above the airport: lower the nose a little (<kbd>W</kbd>), power back to about 2300 RPM (<kbd>↓</kbd>), trim. Hold it there.<small>Full power keeps you climbing: reduce power to ~2300 RPM to level off. In Learner the trim then sets itself for cruise when you let go.</small>', () => { if (Math.abs(o().aglFt - 1000) < 100 && Math.abs(o().vsFpm) < 300) MS.flags.lvl = (MS.flags.lvl || 0) + 1 / 60; else MS.flags.lvl = 0; return MS.flags.lvl > 5; })];
  if (id === 'turns') return [
    STEP('<b>Straight and level:</b> hold 2000 ft (±100) and heading 360 for 15 seconds. Small <kbd>W</kbd>/<kbd>S</kbd>, then trim (<kbd>Q</kbd>/<kbd>E</kbd>).', () => MS.stepT > 15),
    STEP('<b>Turn LEFT to heading 270.</b> <kbd>A</kbd>+<kbd>S</kbd> to roll to about 20° of bank, let go of A, hold a little <kbd>S</kbd> so you don\'t lose height. Roll out with <kbd>D</kbd>+<kbd>S</kbd> about 10° before 270.', () => hdgNear(270, 8) && Math.abs(o().bank) < 0.17),
    STEP('<b>Turn RIGHT to heading 090</b> (a half turn) with <kbd>D</kbd>+<kbd>S</kbd>. Keep the slip ball in the middle.', () => hdgNear(90, 8) && Math.abs(o().bank) < 0.17),
    STEP('<b>A full 360° turn to the LEFT</b>, all the way round to heading 090. Hold 2000 ft. About 20-30° of bank.', () => MS.turned < -340 && hdgNear(90, 10) && Math.abs(o().bank) < 0.2, { enter: () => { MS.turned = 0; } }),
  ];
  if (id === 'circuit') return [...climbSteps(),
    STEP('<b>Crosswind leg:</b> keep climbing to <b>1000 ft</b>. When you are about 1 km from the runway, <b>turn LEFT to heading 090</b> (downwind).', () => hdgNear(90, 15) && plane.pos.z > RW.z + 400),
    STEP('<b>Downwind:</b> heading 090 at <b>1000 ft</b>, about 2300 RPM. The runway is on your LEFT. Fly past the end of it.', () => plane.pos.x > RW.x1,
      { enter: () => radio('"Sky Ready traffic, Cessna C-GSKY, downwind runway 27, full stop, Sky Ready."') }),
    STEP('<b>Abeam the runway end:</b> power back to about 1700 RPM (<kbd>↓</kbd>), <b>flaps 10°</b> (<kbd>F</kbd>), slow to 75 kt and start down.', () => plane.pos.x > RW.x1 + 650),
    STEP('<b>Base leg: turn LEFT to heading 360.</b> Flaps 20°, about 70 kt, keep descending.', () => hdgNear(0, 15),
      { enter: () => radio('"Sky Ready traffic, Cessna C-GSKY, turning base runway 27, Sky Ready."') }),
    STEP('<b>Final: turn LEFT to heading 270 and line up with the runway.</b> Flaps 30°, 65 kt. PAPI lights: 2 white + 2 red = on the slope.', () => o().onGround,
      { enter: () => radio('"Sky Ready traffic, Cessna C-GSKY, final runway 27, full stop, Sky Ready."') }),
    STEP('<b>Touchdown!</b> Keep straight with <kbd>A</kbd>/<kbd>D</kbd>, power idle, brake (SPACE) to a stop.', () => o().gs < 3),
  ];
  if (id === 'landing' || id === 'crosswind') return [
    STEP(id === 'crosswind'
      ? `<b>Crosswind final, runway 27.</b> Wind ${windFromText()}. <b>Crab:</b> point the nose a little INTO the wind so you track the centre line. 65 kt, flaps 30° (<kbd>F</kbd>), PAPI 2 white + 2 red.`
      : '<b>Final, runway 27.</b> Flaps 30° (<kbd>F</kbd> twice), hold <b>65 kt</b> with <kbd>W</kbd>/<kbd>S</kbd>, use power (<kbd>↑</kbd>/<kbd>↓</kbd>) to stay on the slope. PAPI: 2 white + 2 red.', () => o().aglFt < 40,
      { enter: () => radio('"Sky Ready traffic, Cessna C-GSKY, final runway 27, full stop, Sky Ready."') }),
    STEP(id === 'crosswind'
      ? '<b>KICK and FLARE:</b> power idle, <b>rudder (A or D alone) to point the nose straight down the runway</b>, Shift+A/D to keep the upwind wing a little low, gently pull back (<kbd>S</kbd>).'
      : '<b>FLARE:</b> power to idle (<kbd>↓</kbd>), gently pull back (<kbd>S</kbd>) to raise the nose just above the horizon. Let it settle onto the main wheels.', () => o().onGround),
    STEP('<b>On the runway.</b> Keep the centre line with <kbd>A</kbd>/<kbd>D</kbd>, brake (SPACE) to a stop.', () => o().gs < 3),
  ];
  if (id === 'stall') return [
    STEP('<b>Power to idle</b> (hold <kbd>↓</kbd>). Hold your height by <b>slowly</b> pulling back (<kbd>S</kbd>) as the plane slows.', () => o().stallWarn, { enter: () => { MS.startAlt = o().altFt; } }),
    STEP('<b>Hear the horn?</b> That is the stall warning. Keep pulling back gently until the nose drops: <b>the stall</b>. A wing may drop too.', () => MS.flags.stalled),
    STEP('<b>RECOVER:</b> push forward (<kbd>W</kbd>) to lower the nose, <b>full power</b> (<kbd>↑</kbd>), level the wings with <b>rudder</b> (A or D alone), then climb away gently.', () => !o().stalled && o().kias > 62 && o().vsFpm > -100),
  ];
  if (id === 'xc') return [...climbSteps().slice(0, 3),
    STEP('<b>Fly to the farm strip</b>, about 2 km east-north-east, past the country road (a green grass strip with white markers, running north-south). Climb to 1000 ft, then turn toward it.', () => Math.hypot(plane.pos.x - W.STRIP.x, plane.pos.z - (W.STRIP.z0 + W.STRIP.z1) / 2) < 1500),
    STEP('<b>Land on the farm strip, runway 36</b> (land heading north, 000°). Come in from the south, flaps 30°, 60-65 kt.', () => o().onGround && Math.abs(plane.pos.x - W.STRIP.x) < 20),
    STEP('<b>Stop on the strip</b> (SPACE).', () => o().gs < 3),
  ];
  return [STEP('<b>Free flight.</b> Fly anywhere. The rules still count. Try a cross-country to the farm strip, or fly over the Road Ready town (above 1000 ft!).', () => false)];
}
function askSock() {
  const ans = !WIND.kt ? 'calm' : (['north', 'east', 'south', 'west'][Math.round(((WIND.dir % 360) + 360) % 360 / 90) % 4]);
  ask('Read the windsock', 'The windsock is the orange and white cone beside the runway. The wide end points to where the wind comes FROM. Where is the wind coming from?',
    [['From the west', 'west'], ['From the north', 'north'], ['From the east', 'east'], ['From the south', 'south'], ['Calm (it hangs down)', 'calm']], (v) => {
      if (v !== ans) mistake('MISREAD THE WINDSOCK', `The wind is ${windFromText()}. The sock streams out AWAY from the wind; the wide end points into it. Pilots take off and land into the wind.`);
      else say('Right! ' + (WIND.kt ? 'Wind ' + windFromText() + '.' : 'No wind today.'));
      MS.flags.sock = true;
    });
}
function ask(title, text, choices, cb) {
  $('qTitle').textContent = title; $('qText').textContent = text; const b = $('qBtns'); b.innerHTML = '';
  for (const [lbl, v] of choices) { const x = document.createElement('button'); x.textContent = lbl; x.onclick = () => { $('qCard').hidden = true; S.paused = false; cb(v); }; b.appendChild(x); }
  $('qCard').hidden = false; S.paused = true;
}
// f7: with a game controller connected, the steps, tips and messages name the controller instead of keys
const PADWORDS = [
  ['<kbd>A</kbd>+<kbd>S</kbd>', '<kbd>left stick ◀</kbd> + a little <kbd>▼</kbd>'], ['<kbd>D</kbd>+<kbd>S</kbd>', '<kbd>left stick ▶</kbd> + a little <kbd>▼</kbd>'],
  ['A+S / D+S', 'the left stick ◀ / ▶ with a little ▼'], ['<kbd>A</kbd>/<kbd>D</kbd>', '<kbd>LB</kbd>/<kbd>RB</kbd>'],
  ['<kbd>S</kbd>/<kbd>W</kbd>', '<kbd>left stick ▼▲</kbd>'], ['<kbd>W</kbd>/<kbd>S</kbd>', '<kbd>left stick ▲▼</kbd>'],
  ['<kbd>E</kbd>/<kbd>Q</kbd>', '<kbd>D-pad ▼▲</kbd>'], ['<kbd>Q</kbd>/<kbd>E</kbd>', '<kbd>D-pad ▲▼</kbd>'],
  ['<kbd>↑</kbd>/<kbd>↓</kbd>', '<kbd>right stick ▲▼</kbd> or <kbd>RT</kbd>/<kbd>LT</kbd>'],
  ['hold <kbd>↓</kbd>', 'hold <kbd>LT</kbd> or <kbd>right stick ▼</kbd>'], ['Hold <kbd>↑</kbd>', 'Hold <kbd>RT</kbd> or <kbd>right stick ▲</kbd>'],
  ['<kbd>↑</kbd>', '<kbd>RT</kbd> or <kbd>right stick ▲</kbd>'], ['<kbd>↓</kbd>', '<kbd>LT</kbd> or <kbd>right stick ▼</kbd>'],
  ['<kbd>W</kbd>', '<kbd>left stick ▲</kbd>'], ['<kbd>S</kbd>', '<kbd>left stick ▼</kbd>'], ['<kbd>A</kbd>', '<kbd>LB</kbd>'], ['<kbd>D</kbd>', '<kbd>RB</kbd>'],
  ['<kbd>F</kbd> twice', '<kbd>X</kbd> twice'], ['<kbd>F</kbd>', '<kbd>X</kbd>'],
  ['A or D alone', 'LB or RB'], ['Shift+A/D', 'the left stick ◀ ▶'], ['let go of A', 'ease the left stick back toward the middle'],
  ['(↓)', '(LT or right stick ▼)'], ['(↑)', '(RT or right stick ▲)'], ['(D)', '(RB)'], ['(A)', '(LB)'], ['(S)', '(left stick ▼)'], ['(W)', '(left stick ▲)'],
  ['(L)', '(press in the left stick)'], ['(K)', '(press in the right stick)'], ['SPACE', 'B'], ['(P)', '(Menu)'],
];
function padify(t) { if (!padOn() || !t) return t; for (const [a, b] of PADWORDS) t = t.split(a).join(b); return t; }
function showGoal() { if (MS.goalRaw) $('goal').innerHTML = padify(MS.goalRaw); }
function enterStep(i) {
  MS.step = i; MS.stepT = 0;
  const st = MS.steps[i]; if (!st) return;
  MS.goalRaw = `<b>${LES[lesson].n ? 'Lesson ' + LES[lesson].n + ' · ' : ''}Step ${i + 1} of ${MS.steps.length}</b> — ${st.goal}`;
  showGoal(); $('goal').hidden = false;
  if (st.enter) st.enter();
}
function lessonTick(dt) {
  MS.t += dt; MS.stepT += dt;
  const o = plane.out, id = lesson;
  // heading change counter (for the 360)
  const dh = angDiff(o.hdg, MS.lastHdg); MS.lastHdg = o.hdg; if (!o.onGround) MS.turned += dh;
  // lesson-only rules
  if (id === 'turns' && MS.step >= 0) {
    if (Math.abs(o.altFt - 2000) > (learner() ? 250 : 200)) { R.altT += dt; if (R.altT > 2) mistake('ALTITUDE NOT HELD', 'Stay within 100 ft of 2000 ft. In a turn the wing needs a little more lift: hold a little back stick (S).'); } else R.altT = 0;
    if (Math.abs(o.bank) > 0.8) mistake('BANK TOO STEEP', 'Use 15-30° of bank for these turns (the line on the attitude indicator). Over 45° is a steep turn.');
    if (Math.abs(o.ball) > 0.55 && Math.abs(o.bank) > 0.1) { R.ballT += dt; if (R.ballT > 4) mistake('TURN NOT COORDINATED', 'Keep the slip ball in the middle: "step on the ball". Ball to the right? More right rudder (D), or less left (A).'); } else R.ballT = 0;
  }
  if ((id === 'circuit' || id === 'takeoff' || id === 'xc') && !o.onGround && o.aglFt > 100 && o.kias < 62 && o.vsFpm > 0) { R.cAltT += dt; if (R.cAltT > 4) mistake('TOO SLOW IN THE CLIMB', 'Climb at about 75 kt: lower the nose a little (W). Too slow and too steep can lead to a stall.'); } else if (id !== 'turns') R.cAltT = 0;
  if (id === 'circuit' && MS.step >= 4 && MS.step <= 7 && !o.onGround) {
    if (plane.pos.z < RW.z - 250) mistake('RIGHT-HAND CIRCUIT (WRONG WAY)', 'In Canada circuits are LEFT-hand unless the map says otherwise (CARs 602.96): every turn in the circuit is to the left, so the runway stays on your left.');
    if (MS.step === 5 || MS.step === 6) { if (Math.abs(o.aglFt - 1000) > 150) { R.altT += dt; if (R.altT > 6) mistake('NOT AT CIRCUIT HEIGHT', 'Fly the downwind leg at 1000 ft above the airport (Transport Canada circuit height).'); } else R.altT = 0; }
  }
  if ((id === 'landing' || id === 'crosswind' || (id === 'circuit' && MS.step >= 8)) && !o.onGround && o.aglFt < 300 && o.aglFt > 30) {
    if (o.kias > 80) mistake('TOO FAST ON FINAL', 'On short final fly about 65 kt with full flaps. Less power, raise the nose a little.');
  }
  if (id === 'stall') {
    if (plane.inStall) MS.flags.stalled = true;
    if (MS.startAlt - o.altFt > 1000) mistake('LOST TOO MUCH HEIGHT', 'Recover sooner: nose down (W) only until the wing flies again (the horn stops), then full power and climb.');
  }
  // events from the flight model
  for (const e of plane.events.splice(0)) {
    if (e === 'stall') continue;
    if (e.crash) { crashed(e.crash); return; }
    if (e.td) judgeTouchdown(e);
  }
  if (plane.crashed) { crashed(plane.crashed); return; }
  // the step
  if (MS.done || S.paused) return;
  const st = MS.steps[MS.step];
  if (st && st.done()) {
    if (MS.step + 1 < MS.steps.length) enterStep(MS.step + 1);
    else finish();
  }
}
function finish() {
  MS.done = true;
  const n = MISTAKES.length, pass = n <= 3;
  $('doneTitle').textContent = `${LES[lesson].name} — done!`;
  $('doneSum').innerHTML = `Points: <b>${n ? '−' + n : '0'}</b> · ${n} mistake${n === 1 ? '' : 's'} · time ${fmtT(MS.t)}` +
    (testMode() ? `<br><b style="color:${pass ? '#4dff66' : '#ff6b5e'}">${pass ? 'PASS' : 'TRY AGAIN'}</b> (3 mistakes or fewer to pass)` : '') +
    (MS.td && MS.td.onRwy ? `<br>Touchdown: ${Math.round(MS.td.fpm)} ft/min, ${MS.td.cl.toFixed(1)} m from the centre line, ${MS.td.tdz} m past the threshold, nose ${MS.td.crab.toFixed(0)}° off the runway.` : '');
  fillList($('doneList'));
  const i = LESSONS.findIndex(l => l.id === lesson);
  $('nextBtn').hidden = !(LESSONS[i + 1] && LESSONS[i + 1].n);
  $('doneCard').hidden = false; $('goal').hidden = true;
}
function crashed(why) {
  if (MS.crashShown) return; MS.crashShown = true; vib('jolt');
  MISTAKES.push({ t: MS.t, title: 'CRASH', why, where: where() }); updPoints();
  $('crashWhy').textContent = why;
  $('crashTip').textContent = /hard|ground at/.test(why) ? 'Land gently: in the last few feet pull back slowly (S) and let the plane settle. Under 300 ft/min is good.'
    : /wing/.test(why) ? 'Keep the wings level near the ground. In a crosswind only a LITTLE wing down into the wind.'
      : /water/.test(why) ? 'Land on a runway!' : 'Keep the nose a little up for landing and stay above obstacles.';
  $('crashCard').hidden = false; crashSound();
}

// f7 (Rory: "it just goes back to pre-flight checklist" after a crash): TRY AGAIN puts the plane back at the
// start of this lesson with the checklist done and the engine running. START OVER = the full checklist.
function tryAgain() {
  startLesson(lesson); buildGuide();
  if (!S.started) {
    Object.assign(S, { belt: true, light: true, started: true, crank: 0 }); MS.flags.fuel = true;
    for (const x of ['W', 'S', 'A', 'D', 'AW']) MS.flags['c' + x] = true;
    Object.assign(ctl, { engine: true, thr: 0, flaps: 0, trim: 0.42 });
    $('checkCard').hidden = true; startAudio(); updLamps();
  }
  S.paused = false; say('Try again: engine running, checklist done.', 3);
}
// ---------- controls help (f7) ----------
function openControls() { if (!$('ctlCard').hidden) return; S.ctlWasPaused = S.paused; S.paused = true; $('ctlCard').hidden = false; $('ctlBtn').classList.add('on'); $('ctlCard').querySelector('.box').scrollTop = 0; const b = $('ctlClose'); if (b) b.focus({ preventScroll: true }); }
function closeControls() { if ($('ctlCard').hidden) return; $('ctlCard').hidden = true; $('ctlBtn').classList.remove('on'); S.paused = !!S.ctlWasPaused; }
function padLabels() {      // button texts that name a key
  const P = padOn();
  $('checkGo').textContent = P ? 'CLEAR PROP! — START ENGINE (A when the list is done)' : 'CLEAR PROP! — START ENGINE (Enter)';
  $('crashTry').textContent = P ? 'TRY AGAIN (A)' : 'TRY AGAIN (Enter)'; $('crashReset').textContent = P ? 'START OVER (X)' : 'START OVER';
  $('ctlPadNote').textContent = P ? 'Controller connected: ' + padName(PAD.id) + '.' : 'No controller connected. Plug one in (or pair it by Bluetooth) and press any button on it.';
}

// ---------- starting a lesson ----------
function startLesson(id) {
  lesson = id; setWind();
  MS.step = 0; MS.t = 0; MS.done = false; MS.flags = {}; MS.turned = 0; MS.td = null; MS.crashShown = false;
  MISTAKES.length = 0; for (const k in lastM) delete lastM[k]; updPoints();
  Object.assign(R, { ballT: 0, offT: 0, lightT: 0, slowT: 0, altT: 0, cAltT: 0 });
  plane.opt.learner = learner(); plane.opt.pfactor = learner() ? 0.4 : 1; plane.opt.noStallLimit = id === 'stall';
  aiStop();
  const air = (x, z, hdg, altFt, kt, flaps, thr) => {
    const t = trimFor(kt, flaps), w = windNow(0);
    // crab into the wind so the track is the heading we want (crosswind final)
    const air = new THREE.Vector3(Math.sin(hdg * Math.PI / 180), 0, -Math.cos(hdg * Math.PI / 180)).multiplyScalar(kt * KT);
    const crab = Math.asin(clamp((-w.x * Math.cos(hdg * Math.PI / 180) - w.z * Math.sin(hdg * Math.PI / 180)) / (kt * KT), -0.4, 0.4)) * 180 / Math.PI;
    const h2 = hdg + crab, gam = id === 'landing' || id === 'crosswind' ? -3 * Math.PI / 180 : 0;
    plane.reset({ x, z, hdg: h2, kt, agl: altFt * FT + 1.22, pitch: t.alpha + gam, gamma: gam, flaps });
    plane.vel.add(w); void air;
    Object.assign(ctl, { thr, flaps, trim: t.trim, rtrim: 0, engine: true, elev: 0, ail: 0, rud: 0, brake: 0 });
    Object.assign(S, { belt: true, light: true, park: false, started: true });
  };
  const ground = (x, z, hdg) => {
    plane.reset({ x, z, hdg, onGround: true });
    Object.assign(ctl, { thr: 0, flaps: 0, trim: 0, rtrim: 0, engine: false, elev: 0, ail: 0, rud: 0, brake: 0 });
    Object.assign(S, { belt: false, light: false, park: true, started: false });
  };
  if (id === 'taxi') ground(2925, -138, 0);
  else if (id === 'turns') air(2300, 2600, 0, 2000, 95, 0, 0.62);
  else if (id === 'landing') air(RW.x1 + 2500, RW.z, 270, 460, 68, 2, 0.28);
  else if (id === 'crosswind') air(RW.x1 + 2500, RW.z, 270, 460, 68, 2, 0.3);
  else if (id === 'stall') air(2300, 3200, 90, 3000, 90, 0, 0.55);
  else ground(RW.x1 - 12, RW.z, 270);
  if (id === 'landing' || id === 'crosswind') ctl.flaps = 2;
  MS.steps = buildSteps(id); MS.lastHdg = plane.out.hdg || 270;
  plane.step(0.0001, ctl);
  $('doneCard').hidden = true; $('crashCard').hidden = true; $('qCard').hidden = true; $('tip').hidden = true; $('radio').hidden = true;
  $('lessonSel').value = id;
  chase.init = false; look.yaw = 0;
  enterStep(0);
  if (!S.started) showChecklist(); else $('checkCard').hidden = true;
  updLamps();
  const u = new URL(location.href); u.searchParams.set('mission', id); history.replaceState(null, '', u);
}

// ---------- pre-flight checklist ----------
const CHECK = [
  { k: 'belt', t: 'SEATBELT and shoulder harness — FASTENED', s: 'Press K or the SEATBELT button. The red light goes out.', sp: 'Press <b>A</b> (or press in the right stick). The red light goes out.', ok: () => S.belt, act: () => toggleBelt() },
  { k: 'fuel', t: 'FUEL — quantity checked, selector on BOTH', s: 'Press Check: both tanks full (53 US gal).', sp: 'Press <b>A</b> to check: both tanks full (53 US gal).', ok: () => MS.flags.fuel, act: () => { MS.flags.fuel = true; } },
  { k: 'ctl', t: 'FLIGHT CONTROLS — free and correct', s: 'Press W, S, A, D and A+W. Watch the surfaces move on the chase view.', sp: '<b>Move the left stick</b> up, down, left, right and up-left. Watch the ailerons and elevator move (VIEW button = chase view).', ok: () => ['W', 'S', 'A', 'D', 'AW'].every(x => MS.flags['c' + x]) },
  { k: 'flaps', t: 'FLAPS — set for take-off (0° or 10°)', s: 'F = flaps down, R = up.', sp: '<b>X</b> = flaps down, <b>Y</b> = flaps up.', ok: () => ctl.flaps <= 1 },
  { k: 'trim', t: 'TRIM — set for TAKE-OFF', s: 'E (nose up) until the trim pointer is in the green T/O band.', sp: 'Press <b>A</b> to set it (or D-pad ▼, nose up, until the trim pointer is in the green T/O band).', ok: () => ctl.trim >= TO_TRIM[0] && ctl.trim <= TO_TRIM[1], act: () => { ctl.trim = 0.42; } },
  { k: 'light', t: 'LANDING LIGHT — on', s: 'L key. So other pilots can see you.', sp: 'Press <b>A</b> (or press in the left stick). So other pilots can see you.', ok: () => S.light, act: () => toggleLight() },
  { k: 'thr', t: 'THROTTLE — idle, area clear: shout "CLEAR PROP!"', s: 'Throttle all the way back (↓).', sp: '<b>Right stick down</b> (or LT) until the throttle is all the way back.', ok: () => ctl.thr < 0.05 },
];
// f9 (Rory, Dec 4 2026): "if you're supposed to put your seatbelt on, have the flashing arrow go through the sequence of
// events that have to happen before you can start doing something" (/assets/startsteps.js). Lessons on the ground:
// each pre-flight checklist item in order (arrow inside the card), then CLEAR PROP! — START ENGINE. Lessons that start
// in the air have no startup. If the list is hidden, laptops get a note naming the key.
(window.StartStepsQ = window.StartStepsQ || []).push({ blocked: () => !!S.paused || plane.crashed || MS.done, steps: CHECK.map(c => ({
  id: 'ck_' + c.k, over: true, need: () => !S.started && !c.ok(),
  el: () => { const li = document.querySelector('#checkList li[data-k="' + c.k + '"]'); return li ? (li.querySelector('button') || li) : null; },
  text: () => { const li = document.querySelector('#checkList li[data-k="' + c.k + '"]'), b = li && li.querySelector('button');
    return '<b>' + c.t.split(' — ')[0] + '</b>: ' + (b && !padOn() ? 'tap <b>' + b.textContent + '</b>.' : (padOn() && c.sp ? c.sp : c.s)); }, key: () => '<b>' + c.t.split(' — ')[0] + '</b>: ' + (padOn() && c.sp ? c.sp : c.s) })).concat([
  { id: 'go', over: true, el: '#checkGo', need: () => !S.started, text: 'Checklist done. Shout <b>CLEAR PROP!</b> and tap <b>START ENGINE</b>.', key: () => padOn() ? 'Press <b>A</b> to start the engine.' : 'Press <kbd>Enter</kbd> to start the engine.' }]) });
function showChecklist() {
  if (S.started) return;
  $('checkCard').hidden = false; renderChecklist();
}
function renderChecklist() {
  const ul = $('checkList'); ul.innerHTML = '';
  for (const c of CHECK) {
    const li = document.createElement('li'); li.className = c.ok() ? 'done' : ''; li.dataset.k = c.k;   // f9: START STEPS finds each item
    const P = padOn(), PL = { W: 'stick ▲', S: 'stick ▼', A: 'stick ◀', D: 'stick ▶', AW: 'stick ◤' };
    li.innerHTML = `<span class="tick">${c.ok() ? '✓' : ''}</span><span class="what">${c.t}<small>${P && c.sp ? c.sp : c.s}</small>${c.k === 'ctl' ? '<span id="ctlTest">' + ['W', 'S', 'A', 'D', 'AW'].map(x => `<span class="${MS.flags['c' + x] ? 'ok' : ''}">${P ? PL[x] : x === 'AW' ? 'A+W' : x}</span>`).join('') + '</span>' : ''}</span>`;
    if (c.act && !c.ok()) { const b = document.createElement('button'); b.textContent = c.k === 'fuel' ? 'Check' : c.k === 'trim' ? 'Set' : 'Do it'; b.onclick = () => { c.act(); renderChecklist(); }; li.appendChild(b); }
    ul.appendChild(li);
  }
}
function startEngine() {
  if (ctl.engine || plane.crashed) return;
  const missed = CHECK.filter(c => !c.ok());
  if (!S.belt) mistake('NO SEATBELT', 'Fasten your seatbelt and shoulder harness (K) BEFORE you start the engine. (CARs 605.27)');
  if (missed.filter(c => c.k !== 'belt').length) mistake('CHECKLIST NOT FINISHED', 'Before starting, finish the checklist: ' + missed.filter(c => c.k !== 'belt').map(c => c.t.split(' — ')[0]).join(', ') + '.');
  S.crank = 1.2; S.started = true; $('checkCard').hidden = true; startAudio();
  say('Starting...', 1.5);
}
function toggleBelt() { S.belt = !S.belt; updLamps(); say(S.belt ? 'Seatbelt and shoulder harness fastened.' : 'Seatbelt OFF.'); if (!$('checkCard').hidden) renderChecklist(); }
function toggleLight() { S.light = !S.light; updLamps(); if (!$('checkCard').hidden) renderChecklist(); }
function updLamps() {
  $('beltLamp').className = S.belt ? 'ok' : 'red'; $('beltLamp').textContent = S.belt ? 'SEATBELT ✓' : padOn() ? 'SEATBELT (A)' : 'SEATBELT (K)';
  $('lightLamp').className = S.light ? 'ok' : ''; $('lightLamp').textContent = S.light ? 'LANDING LIGHT ON' : padOn() ? 'LANDING LIGHT (A)' : 'LANDING LIGHT (L)';
  $('engLamp').hidden = ctl.engine && S.crank <= 0;
  $('wiperLamp').hidden = !(SET.wiper === 'on'); $('wiperLamp').className = S.wiper ? 'ok' : '';
}

// ---------- AI traffic on final (taxi lesson: give way) ----------
function aiStart() { Object.assign(ai, { on: true, phase: 'final', x: RW.x1 + 420, z: RW.z, y: 640 * Math.tan(3 * Math.PI / 180) + 1.2, h: 270, v: 36, t: 0 }); ai.mesh.visible = true; }   // short final: about 18 s to touchdown, about 35 s until the runway is clear
function aiStop() { ai.on = false; ai.mesh.visible = false; ai.phase = ''; }
function aiStep(dt) {
  if (!ai.on) return;
  ai.t += dt;
  if (ai.phase === 'final') { ai.x -= ai.v * dt; const aim = RW.x1 - 220; ai.y = Math.max(1.22, (ai.x - aim) * Math.tan(3 * Math.PI / 180) + 1.22 + Math.max(0, 6 - (ai.x - aim) * 0.05)); if (ai.x < aim + 20) ai.phase = 'roll'; }
  else if (ai.phase === 'roll') { ai.y = 1.22; ai.v = Math.max(8, ai.v - 4 * dt); ai.x -= ai.v * dt; if (ai.x < W.TWY.conn[1] + 12) { ai.phase = 'exit'; ai.v = 6; } }
  else if (ai.phase === 'exit') { ai.h = Math.min(180, ai.h + 0) ; ai.h -= 0; const tx = W.TWY.conn[1]; ai.x += (tx - ai.x) * Math.min(1, dt * 1.5); ai.z += ai.v * dt; ai.h = 180 + 90 * clamp((RW.z + 30 - ai.z) / 30, 0, 1); if (ai.z > RW.z + 40) ai.phase = 'clear'; }
  else if (ai.phase === 'clear') { ai.z += 5 * dt; if (ai.z > W.TWY.z - 8) { ai.v = 0; } }
  ai.mesh.position.set(ai.x, ai.y, ai.z);
  ai.mesh.rotation.set(0, -ai.h * Math.PI / 180, 0, 'YXZ');
  if (ai.phase === 'final') ai.mesh.rotation.x = 0.05;
  animate(ai.mesh, { elev: 0, ail: 0, rud: 0, flaps: 30, rpm: 1500 }, dt);
  // the rule: give way to aircraft on final and on the runway (CARs 602.96)
  if (ai.phase !== 'clear' && plane.pos.z < W.TWY.hold - 1 && Math.abs(plane.pos.x - W.TWY.conn[2]) < 30) mistake('ENTERED THE RUNWAY WITH TRAFFIC ON FINAL', 'A plane landing has the right of way. Stay behind the hold-short lines until it has landed and left the runway (CARs 602.96: avoid other traffic).');
}

// ---------- weather: clouds, visibility, rain ----------
const CLOUD = { puffs: [], mesh: null };
function buildClouds() {
  if (CLOUD.mesh) { scene.remove(CLOUD.mesh); CLOUD.mesh.geometry.dispose(); CLOUD.mesh = null; }
  CLOUD.puffs = [];
  const L = { none: null, few: { base: 3500, cov: 0.12, thick: 900 }, broken: { base: 2500, cov: 0.55, thick: 700 }, low: { base: 1500, cov: 0.8, thick: 600 } }[SET.cloud];
  if (!L) return;
  let sd = 77; const r = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  const cell = 900;
  for (let gx = -9000; gx < 12000; gx += cell) for (let gz = -9000; gz < 9000; gz += cell) {
    if (r() > L.cov) continue;
    const cx = gx + r() * cell, cz = gz + r() * cell, base = L.base * FT + r() * 60;
    const n = 4 + (r() * 5 | 0);
    for (let k = 0; k < n; k++) {
      const sx = 160 + r() * 260, sz = 160 + r() * 260, sy = (L.thick * FT) * (0.35 + r() * 0.3);
      CLOUD.puffs.push({ x: cx + (r() - 0.5) * 500, y: base + sy * 0.8, z: cz + (r() - 0.5) * 500, sx, sy, sz });
    }
  }
  const g = new THREE.IcosahedronGeometry(1, 1);
  const m = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x8a8f96, flatShading: false }), CLOUD.puffs.length);
  const M4 = new THREE.Matrix4();
  CLOUD.puffs.forEach((p, i) => { M4.makeScale(p.sx, p.sy, p.sz).setPosition(p.x, p.y, p.z); m.setMatrixAt(i, M4); });
  CLOUD.mesh = m; scene.add(m);
}
function cloudDepth(p) {     // 0 = clear air, 1 = deep inside a cloud
  let best = 0;
  for (const c of CLOUD.puffs) {
    const dx = (p.x - c.x) / c.sx; if (dx > 1.2 || dx < -1.2) continue;
    const dz = (p.z - c.z) / c.sz; if (dz > 1.2 || dz < -1.2) continue;
    const dy = (p.y - c.y) / c.sy, d = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (d < 1.15) best = Math.max(best, clamp((1.15 - d) * 3, 0, 1));
  }
  return best;
}
function applyWeather() {
  const vis = { clear: [5000, 15000], haze: [1200, 6000], fog: [150, 2000] }[SET.vis] || [5000, 15000];
  const grey = SET.rain === 'on' || SET.cloud === 'low';
  const fogCol = new THREE.Color(SET.vis === 'fog' ? 0xc4c9ce : grey ? 0xa9b4be : 0xb9d2ea);
  scene.fog.color.copy(fogCol); scene.fog.near = vis[0] * (SET.rain === 'on' ? 0.6 : 1); scene.fog.far = vis[1] * (SET.rain === 'on' ? 0.6 : 1);
  scene.background.copy(SET.vis === 'fog' ? fogCol : grey ? new THREE.Color(0x9eabb8) : SKY_COL);
  sun.intensity = grey ? 0.9 : 1.6;
  buildClouds(); rainSetup(); updLamps();
}
// rain: streaks around the camera, drops on the windscreen, the (fun) wiper
const RAIN = { mesh: null, drops: [], wipe: 0, wipeDir: 1 };
function rainSetup() {
  if (RAIN.mesh) { scene.remove(RAIN.mesh); RAIN.mesh = null; }
  if (SET.rain !== 'on') return;
  const n = 2500, pos = new Float32Array(n * 6);
  for (let i = 0; i < n; i++) { const x = (Math.random() - 0.5) * 120, y = Math.random() * 80 - 20, z = (Math.random() - 0.5) * 120; pos.set([x, y, z, x, y - 1.2, z], i * 6); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  RAIN.mesh = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xaab8c8, transparent: true, opacity: 0.55 })); RAIN.mesh.frustumCulled = false; scene.add(RAIN.mesh);
}
const rainCv = $('rain'), rainG = rainCv.getContext('2d');
function rainTick(dt, eye) {
  const W_ = rainCv.clientWidth, H_ = rainCv.clientHeight;
  if (rainCv.width !== W_ || rainCv.height !== H_) { rainCv.width = W_; rainCv.height = H_; }
  rainG.clearRect(0, 0, W_, H_);
  if (RAIN.mesh) {
    const p = RAIN.mesh.geometry.attributes.position, a = p.array;
    for (let i = 0; i < a.length; i += 6) { a[i + 1] -= 9 * dt; a[i + 4] -= 9 * dt; if (a[i + 1] < -25) { a[i + 1] += 100; a[i + 4] += 100; } }
    p.needsUpdate = true; RAIN.mesh.position.set(Math.round(eye.x / 10) * 10, Math.round(eye.y / 10) * 10, Math.round(eye.z / 10) * 10);
  }
  if (SET.rain !== 'on' || viewMode !== 'cockpit') { RAIN.drops.length = 0; return; }
  const top = 0, bot = H_ - (panelPx || H_ * 0.3);
  // drops land on the glass (fewer inside a cloud: there it is mist), more when fast
  const kias = plane.out.kias || 0;
  const rate = (cloudDepth(eye) > 0.3 ? 15 : 90) * dt * (1 + kias / 50);
  for (let k = 0; k < rate; k++) if (RAIN.drops.length < 700) RAIN.drops.push({ x: Math.random() * W_, y: top + Math.random() * (bot - top), r: 1.4 + Math.random() * 3, tx: 0, ty: 0, age: 0 });
  // at speed the air pushes drops UP and OUT across the glass; slow or stopped, big drops run DOWN
  const flow = clamp((kias - 25) / 60, 0, 1);
  // the wiper (fun: a real Cessna has none). One arm, pivot at the bottom middle of the windscreen.
  const wOn = SET.wiper === 'on';
  if (S.wiper && wOn) { RAIN.wipe += RAIN.wipeDir * dt * 1.7; if (RAIN.wipe > 1) { RAIN.wipe = 1; RAIN.wipeDir = -1; } if (RAIN.wipe < 0) { RAIN.wipe = 0; RAIN.wipeDir = 1; } }
  else if (RAIN.wipe > 0) RAIN.wipe = Math.max(0, RAIN.wipe - dt * 1.7);          // parks at the bottom
  const pivX = W_ * 0.5, pivY = bot + 6, len = Math.min(W_ * 0.44, (bot - top) * 1.05), ang = Math.PI * (0.04 + 0.92 * RAIN.wipe);
  const ux = -Math.cos(ang), uy = -Math.sin(ang), b0 = len * 0.3;           // the blade covers 30-100 % of the arm
  // wet glass tint
  rainG.fillStyle = 'rgba(170,185,200,0.07)'; rainG.fillRect(0, top, W_, bot - top);
  RAIN.drops = RAIN.drops.filter(d => {
    d.age += dt;
    let vx = (d.x - W_ / 2) / W_ * flow * 90, vy = -flow * 140 * (0.4 + d.r / 4);
    if (flow < 0.2 && d.r > 3.2) vy += 25 * (1 - flow * 5);                  // heavy drops run down when slow
    d.x += vx * dt; d.y += vy * dt;
    if (d.y < top - 4 || d.y > bot + 4 || d.x < -4 || d.x > W_ + 4) return false;
    if (wOn && (S.wiper || RAIN.wipe > 0)) {          // wiped off when the blade passes over it
      const px = d.x - pivX, py = d.y - pivY, along = px * ux + py * uy, across = Math.abs(px * uy - py * ux);
      if (along > b0 - 4 && along < len + 4 && across < 10) return false;
    }
    // a drop: a dark rim, a bright spot (it bends the light), a streak when it moves
    const sp = Math.hypot(vx, vy);
    if (sp > 20) { rainG.strokeStyle = 'rgba(205,220,238,.35)'; rainG.lineWidth = d.r * 0.9; rainG.beginPath(); rainG.moveTo(d.x, d.y); rainG.lineTo(d.x - vx * 0.06, d.y - vy * 0.06); rainG.stroke(); }
    rainG.fillStyle = 'rgba(40,55,70,.35)'; rainG.beginPath(); rainG.arc(d.x, d.y, d.r, 0, 7); rainG.fill();
    rainG.fillStyle = 'rgba(225,235,245,.75)'; rainG.beginPath(); rainG.arc(d.x - d.r * 0.3, d.y - d.r * 0.35, d.r * 0.45, 0, 7); rainG.fill();
    return true;
  });
  if (wOn) {
    const ex = pivX + ux * len, ey = pivY + uy * len, bx = pivX + ux * b0, by = pivY + uy * b0;
    rainG.lineCap = 'round';
    rainG.strokeStyle = '#2a2d31'; rainG.lineWidth = 5; rainG.beginPath(); rainG.moveTo(pivX, pivY); rainG.lineTo(ex - ux * 8, ey - uy * 8); rainG.stroke();          // arm
    rainG.strokeStyle = '#0b0c0d'; rainG.lineWidth = 9; rainG.beginPath(); rainG.moveTo(bx, by); rainG.lineTo(ex, ey); rainG.stroke();                              // blade
    rainG.strokeStyle = '#4a4f56'; rainG.lineWidth = 2; rainG.beginPath(); rainG.moveTo(bx + uy * 3, by - ux * 3); rainG.lineTo(ex + uy * 3, ey - ux * 3); rainG.stroke();   // its metal frame
    rainG.fillStyle = '#1a1c1f'; rainG.beginPath(); rainG.arc(pivX, pivY, 9, 0, 7); rainG.fill();
    rainG.lineCap = 'butt';
  }
}

// ---------- the Learner guide: circuit path and glide slope in the air ----------
let guide = null;
function buildGuide() {
  if (guide) { scene.remove(guide); guide = null; }
  if (!learner() || !['circuit', 'landing', 'crosswind'].includes(lesson)) return;
  const pts = [], h = 1000 * FT, z0 = RW.z, zd = RW.z + 900, xE = RW.x1 + 900, xW = RW.x0 - 300;
  const add = (x, y, z) => pts.push(new THREE.Vector3(x, y, z));
  if (lesson === 'circuit') { add(RW.x1 - 400, 15, z0); add(xW, 150, z0); add(xW - 200, 250, z0 + 300); add(xW, h, zd); add(xE, h, zd); add(xE + 250, h * 0.75, zd - 300); add(xE, h * 0.6, z0 + 80); }
  const aim = RW.x1 - 300;
  for (let d = 3200; d >= 0; d -= 200) add(aim + d, Math.tan(3 * Math.PI / 180) * d + 3, z0);
  guide = new THREE.Line(new THREE.BufferGeometry().setFromPoints(lesson === 'circuit' ? new THREE.CatmullRomCurve3(pts).getPoints(200) : pts),
    new THREE.LineDashedMaterial({ color: 0xff37c8, dashSize: 40, gapSize: 25, fog: false }));
  guide.computeLineDistances(); scene.add(guide);
}

// ---------- sound (Web Audio; starts after the first key or tap) ----------
const AU = { ctx: null };
function startAudio() {
  if (AU.ctx && AU.ctx.state === 'suspended') audioResume();
  if (AU.ctx || SET.sound !== 'on' || document.hidden) return;
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(); AU.ctx = c;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600;
    AU.eng = c.createGain(); AU.eng.gain.value = 0; lp.connect(AU.eng); AU.eng.connect(c.destination);
    AU.o1 = c.createOscillator(); AU.o1.type = 'sawtooth'; AU.o2 = c.createOscillator(); AU.o2.type = 'square';
    AU.o1.connect(lp); const g2 = c.createGain(); g2.gain.value = 0.3; AU.o2.connect(g2); g2.connect(lp); AU.o1.start(); AU.o2.start();
    AU.horn = c.createGain(); AU.horn.gain.value = 0; AU.horn.connect(c.destination);
    AU.h1 = c.createOscillator(); AU.h1.type = 'triangle'; AU.h1.frequency.value = 1450; AU.h1.connect(AU.horn); AU.h1.start();
  } catch (e) { AU.ctx = null; }
}
// Rory: the sound kept playing after he closed the simulator. Silence it whenever the page is
// hidden, left or a link (Lessons / Home) is clicked; close it when the page goes away.
function audioStop(close) {
  const c = AU.ctx; if (!c) return;
  try { AU.eng.gain.value = 0; AU.horn.gain.value = 0; } catch (e) { }
  if (close) { try { AU.o1.stop(); AU.o2.stop(); AU.h1.stop(); } catch (e) { } try { c.close(); } catch (e) { } AU.ctx = null; AU.closed = true; }
  else if (c.state === 'running') c.suspend().catch(() => { });
}
function audioResume() { if (AU.ctx && !document.hidden && AU.ctx.state === 'suspended') AU.ctx.resume().catch(() => { }); }
document.addEventListener('visibilitychange', () => { if (document.hidden) audioStop(false); else audioResume(); });
addEventListener('pagehide', () => audioStop(true));
addEventListener('beforeunload', () => audioStop(true));
addEventListener('pageshow', (e) => { if (e.persisted) AU.closed = false; });   // back from the cache: the next key starts the sound again
document.addEventListener('click', (e) => {     // a link that leaves the simulator (Lessons, Home, the site menu)
  const a = e.target && e.target.closest && e.target.closest('a[href]');
  if (a && a.target !== '_blank' && !a.getAttribute('href').startsWith('#')) audioStop(false);
}, true);
function soundTick() {
  if (!AU.ctx || document.hidden) return;
  if (AU.ctx.state === 'suspended') return;
  const o = plane.out, on = SET.sound === 'on' && !S.paused;
  const rpm = o.rpm || 0;
  AU.o1.frequency.value = 20 + rpm / 60 * 2; AU.o2.frequency.value = 40 + rpm / 60 * 4;
  AU.eng.gain.value = on ? clamp(rpm / 2700, 0, 1) * 0.12 : 0;
  AU.horn.gain.value = on && o.stallWarn ? 0.06 : 0;
}
function beep() { if (!AU.ctx || SET.sound !== 'on') return; const o = AU.ctx.createOscillator(), g = AU.ctx.createGain(); o.frequency.value = 520; g.gain.value = 0.08; o.connect(g); g.connect(AU.ctx.destination); o.start(); o.stop(AU.ctx.currentTime + 0.18); }
function crashSound() { if (!AU.ctx || SET.sound !== 'on') return; const n = AU.ctx.createBufferSource(), b = AU.ctx.createBuffer(1, AU.ctx.sampleRate * 0.8, AU.ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); n.buffer = b; const g = AU.ctx.createGain(); g.gain.value = 0.25; n.connect(g); g.connect(AU.ctx.destination); n.start(); }

// ---------- input: keyboard ----------
const press = (code, down) => { if (down) keys.add(code); else keys.delete(code); };
addEventListener('keydown', (e) => {
  if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  startAudio();
  const c = e.code;
  if (['ArrowUp', 'ArrowDown', 'Space'].includes(c)) e.preventDefault();
  if (c === 'Escape') { if (VOC.test) testClose(); else if (!$('ctlCard').hidden) closeControls(); else if (!$('setPanel').hidden) closeSettings(); else if (!$('mlistCard').hidden) $('mlistCard').hidden = true; else openSettings(); return; }
  if (!$('startCard').hidden) { if (c === 'Enter') { e.preventDefault(); $('goBtn').click(); } return; }
  if (!$('crashCard').hidden && c === 'Enter') { e.preventDefault(); tryAgain(); return; }
  if (c === 'KeyG' && !e.repeat) { vocSet(!VOC.on); return; }
  if (c === 'KeyH' && !e.repeat) { if ($('ctlCard').hidden) openControls(); else closeControls(); return; }
  if (e.repeat && !['KeyQ', 'KeyE', 'Numpad8', 'Numpad2', 'Numpad4', 'Numpad6'].includes(c)) { keys.add(c); return; }
  keys.add(c);
  keyAction(c, e.shiftKey);
});
addEventListener('keyup', (e) => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
function keyAction(c, shift) {
  if (c === 'KeyF') { ctl.flaps = Math.min(3, ctl.flaps + 1); say('Flaps ' + AC.FLAPS[ctl.flaps] + '°'); }
  else if (c === 'KeyR') { ctl.flaps = Math.max(0, ctl.flaps - 1); say('Flaps ' + AC.FLAPS[ctl.flaps] + '°'); }
  else if (c === 'KeyQ') { ctl.trim = clamp(ctl.trim - 0.04, -1, 1); CT.trimT = simT; }
  else if (c === 'KeyE') { ctl.trim = clamp(ctl.trim + 0.04, -1, 1); CT.trimT = simT; }
  // f5 (Rory): number pad trim, like the trim on an RC transmitter. 8 = nose down, 2 = nose up, 4 / 6 = rudder trim, 5 = trim to the middle
  else if (c === 'Numpad8') { ctl.trim = clamp(ctl.trim - 0.04, -1, 1); CT.trimT = simT; }
  else if (c === 'Numpad2') { ctl.trim = clamp(ctl.trim + 0.04, -1, 1); CT.trimT = simT; }
  else if (c === 'Numpad4' || c === 'Numpad6') { ctl.rtrim = clamp((ctl.rtrim || 0) + (c === 'Numpad4' ? -0.02 : 0.02), -0.3, 0.3); say('Rudder trim ' + (ctl.rtrim < 0 ? 'L ' : ctl.rtrim > 0 ? 'R ' : '') + Math.round(Math.abs(ctl.rtrim) * 100), 1.2); }
  else if (c === 'Numpad5') { ctl.trim = 0; ctl.rtrim = 0; CT.trimT = simT; say('Trim centred (pitch and rudder)', 1.5); }
  else if (c === 'KeyK') toggleBelt();
  else if (c === 'KeyL') toggleLight();
  else if (c === 'Enter') startEngine();
  else if (c === 'KeyV') toggleView();
  else if (c === 'KeyX') { S.wiper = !S.wiper; updLamps(); }
  else if (c === 'KeyP') { S.paused = !S.paused; say(S.paused ? 'PAUSED (P)' : 'Go!', S.paused ? 1e9 : 1); }
  else if (c === 'KeyM') openList();
  else if (c === 'Space') { if (ctl.thr > 0) ctl.thr = 0; }
  if (!$('checkCard').hidden) renderChecklist();
  if (!$('checkCard').hidden && /^Key[WSAD]$/.test(c)) checkCtl();
}
function checkCtl() {
  const k = (x) => keys.has('Key' + x);
  for (const x of ['W', 'S', 'A', 'D']) if (k(x)) MS.flags['c' + x] = true;
  if (k('A') && k('W')) MS.flags.cAW = true;
  renderChecklist();
}
// the control mixing (Rory's scheme)
// ---------- game controller (USB or Bluetooth) ----------
// Rory: "if you plug a normal USB game controller into your computer, it will take over a lot of controls"
// + "a settings thing so you can configure it for what type of control, but it would probably self-recognize".
// Uses the browser Gamepad API (Chrome / Edge / Firefox on computers, Chrome on Android, Safari on iPhone).
// Type: auto-detected. Xbox / PlayStation / most others report the 'standard' layout; a flight stick
// (joystick or yoke) does not. SETTINGS > Controller can force the type, flip the pitch and pick axes.
// f7 (Rory tested a wireless Xbox controller: the throttle sat at FULL with nothing pressed):
//   * every axis and trigger is calibrated: the value it shows when first seen is its RESTING value
//     (many Bluetooth pads report a trigger as 0, -1 or 1 until it is first pressed), and an input is
//     IGNORED until it has really moved away from that rest (more than 0.3). Then dead zones apply.
//   * not-standard pads: axes that rest near -1 / +1 are triggers, not sticks; an axis that sits perfectly
//     still away from its rest for 2 s becomes the new rest (heals a stuck axis). SETTINGS > RE-CENTRE.
//   * plugging in a controller never moves the throttle: it only changes when you push the stick / trigger.
// Standard (Xbox) layout, f7 (one clear scheme, Rory's plan):
//   left stick = yoke (pitch and roll)        right stick up / down = throttle (stays where you leave it)
//   right stick left / right = look           RT / LT = more / less throttle (same as the right stick)
//   LB / RB = rudder left / right             B = brakes (hold)
//   A = start engine / tick the next checklist item / OK on a card / TRY AGAIN after a crash
//   X / Y = flaps down / up                   D-pad up / down = trim nose down / up, left / right = rudder trim
//   View (two squares) = cockpit / chase view Menu (three lines) = pause + CONTROLS help
//   press the left stick = landing light      press the right stick = seatbelt
// Flight stick: X axis = roll, Y axis = pitch, twist = rudder, slider = throttle, trigger = brakes,
//   buttons 2-6 = start engine, flaps down, flaps up, view, landing light (Settings shows each one live).
const PAD = { on: false, id: '', kind: '', prev: [], tE: 0, tA: 0, tR: 0, thr: null, thrAbs: null, brake: 0, look: 0, trimT: 0, active: false, used: false };
const CAL = { key: '', ax: [], bt: [] };
const DZ = (v, z = 0.15) => Math.abs(v) < z ? 0 : (v - Math.sign(v) * z) / (1 - z);
function padKind(gp) {
  if (SET.pad === 'standard' || SET.pad === 'stick') return SET.pad;
  if (gp.mapping === 'standard') return 'standard';
  return /stick|joy|yoke|flight|hotas|extreme 3d|t\.16000|x52|x56|saitek|thrustmaster/i.test(gp.id) ? 'stick' : 'standard';
}
function padName(id) { const n = id.replace(/\(.*?\)/g, '').replace(/\s+/g, ' ').trim(); return /xbox|xinput|045e/i.test(id) ? 'Xbox controller' : /054c|dualshock|dualsense|playstation/i.test(id) ? 'PlayStation controller' : (n || 'Game controller'); }
function getPad() { const ps = navigator.getGamepads ? navigator.getGamepads() : []; for (const g of ps) if (g && g.connected) return g; return null; }
const padOn = () => PAD.on && SET.pad !== 'off';
let padWas = false;
function padChanged() {      // the controller came or went: change the words on screen (checklist, goal, buttons)
  if (padOn() === padWas) return; padWas = padOn();
  document.body.classList.toggle('pad', padWas);
  if (!$('checkCard').hidden) renderChecklist();
  showGoal(); updLamps(); padLabels();
}
addEventListener('gamepadconnected', (e) => { PAD.on = true; PAD.id = e.gamepad.id; CAL.key = ''; say('Controller connected: ' + padName(e.gamepad.id) + (padKind(e.gamepad) === 'stick' ? ' (flight stick)' : '') + '. Menu button = CONTROLS help.', 4); padChanged(); });
addEventListener('gamepaddisconnected', () => { PAD.on = !!getPad(); PAD.active = false; CAL.key = ''; say('Controller disconnected. Keyboard and screen controls are back.', 3); padChanged(); });
// calibration: rest value of every axis and button, and whether it has really been moved yet
function padCal(gp, dt) {
  const ax = gp.axes || [], b = gp.buttons || [], key = gp.index + '|' + gp.id + '|' + ax.length + '|' + b.length;
  if (CAL.key !== key) { CAL.key = key; CAL.ax = []; CAL.bt = []; }
  const nonStd = gp.mapping !== 'standard';
  ax.forEach((v, i) => {
    v = +v || 0;
    let c = CAL.ax[i]; if (!c) c = CAL.ax[i] = { rest: v, moved: false, last: v, still: 0 };
    c.still = Math.abs(v - c.last) < 0.01 ? c.still + dt : 0; c.last = v;
    if (!c.moved) { if (Math.abs(v - c.rest) > 0.3) c.moved = true; else c.rest = v; }
    else if (nonStd && c.still > 1.5 && Math.abs(v - c.rest) > 0.3 && Math.abs(v) > 0.9) { c.rest = v; c.moved = false; c.pinned = true; }   // stuck at one end for 1.5 s: a trigger resting there
    if (c.pinned && Math.abs(v) < 0.15) { c.rest = v; c.pinned = false; }        // it came back to the middle: it was a stick held all the way over
  });
  b.forEach((x, i) => {
    const v = x ? (typeof x === 'object' ? (+x.value || (x.pressed ? 1 : 0)) : +x) : 0;
    let c = CAL.bt[i]; if (!c) c = CAL.bt[i] = { rest: v, moved: false };
    if (!c.moved) { if (Math.abs(v - c.rest) > 0.2) c.moved = true; else c.rest = v; }
  });
}
function padRecentre() { CAL.key = ''; say('Controller re-centred: let go of every stick and trigger.', 3); }
// an axis value around its rest, 0 until it has been moved
function axV(i, dz = 0.15) {
  const c = CAL.ax[i], gp = getPad(); if (!c || !gp || i < 0 || i >= gp.axes.length || !c.moved) return 0;
  if (Math.abs(c.rest) > 0.5) return 0;                          // rests at one end: a trigger, not a stick
  return DZ(clamp(gp.axes[i] - c.rest, -1, 1), dz);
}
// a trigger (0..1), 0 until it has been pressed for the first time
function btV(i) {
  const c = CAL.bt[i], gp = getPad(); if (!c || !gp || !gp.buttons[i] || !c.moved) return 0;
  const x = gp.buttons[i], v = typeof x === 'object' ? (+x.value || (x.pressed ? 1 : 0)) : +x;
  return v < 0.1 ? 0 : (v - 0.1) / 0.9;
}
// not-standard gamepads: which axes are the sticks (rest near 0) and which are triggers (rest near -1 / +1)
function padAxes() {
  const sticks = [], trig = [];
  CAL.ax.forEach((c, i) => { if (Math.abs(c.rest) > 1.05) return; if (Math.abs(c.rest) > 0.5) trig.push(i); else sticks.push(i); });
  const rx = SET.padlook !== 'auto' ? +SET.padlook : (sticks[2] ?? -1), ry = SET.padthr !== 'auto' ? +SET.padthr : (sticks[3] ?? -1);
  return { lx: sticks[0] ?? 0, ly: sticks[1] ?? 1, rx, ry, lt: trig[0] ?? -1, rt: trig[1] ?? -1 };
}
function trigAx(i) {   // a not-standard trigger axis that rests at one end: 0..1 away from its rest
  const c = CAL.ax[i], gp = getPad(); if (i < 0 || !c || !gp || !c.moved) return 0;
  const v = Math.abs(gp.axes[i] - c.rest) / 2; return v < 0.06 ? 0 : clamp((v - 0.06) / 0.94, 0, 1);
}
function padPoll(dt) {        // called every frame (even when paused), so Menu can un-pause
  const gp = getPad(); PAD.on = !!gp; padChanged(); if (!gp || SET.pad === 'off') { PAD.active = false; return; }
  padCal(gp, dt);
  PAD.id = gp.id; const kind = PAD.kind = padKind(gp), b = gp.buttons || [];
  const down = (i) => { const c = CAL.bt[i]; if (!c || !c.moved || !b[i]) return false; const x = b[i]; return typeof x === 'object' ? (!!x.pressed || x.value > 0.5) : x > 0.5; };
  const inv = SET.padinv === 'inverted' ? -1 : 1;
  const edge = (i, fn) => { if (down(i) && !PAD.prev[i]) fn(); };
  const act = (code) => keyAction(code, false);
  const card = visibleCard();
  if (kind === 'standard') {
    let lx = 0, ly = 0, rx = 0, ry = 0, lt = 0, rt = 0;
    if (gp.mapping === 'standard') { lx = axV(0); ly = axV(1); rx = axV(2, 0.3); ry = axV(3, 0.25); lt = btV(6); rt = btV(7); }
    else { const m = padAxes(); lx = axV(m.lx); ly = axV(m.ly); rx = axV(m.rx, 0.3); ry = axV(m.ry, 0.25); lt = trigAx(m.lt); rt = trigAx(m.rt); }
    PAD.tA = lx; PAD.tE = inv * ly;                                   // stick back (down on the thumbstick) = nose up
    PAD.tR = (down(5) ? 1 : 0) - (down(4) ? 1 : 0);                   // LB / RB = rudder
    const t = -ry + rt - lt; PAD.thr = Math.abs(t) > 0.01 ? clamp(t, -1, 1) : null;   // relative: push up / RT = more power, holds where you leave it
    PAD.look = rx; PAD.brake = down(1) ? 1 : 0;
    if (card) padCard(card, edge, down);
    else {
      edge(0, () => { if (!S.started) showChecklist(); else if (!ctl.engine && S.crank <= 0) startEngine(); });
      edge(2, () => act('KeyF')); edge(3, () => act('KeyR')); edge(8, () => act('KeyV'));
      edge(9, () => openControls()); edge(10, () => act('KeyL')); edge(11, () => act('KeyK'));
      const tr = (down(12) ? 1 : 0) - (down(13) ? 1 : 0), rd = (down(15) ? 1 : 0) - (down(14) ? 1 : 0);
      if (tr || rd) { PAD.trimT -= dt; if (PAD.trimT <= 0) { if (tr) act(tr > 0 ? 'KeyQ' : 'KeyE'); if (rd) act(rd > 0 ? 'Numpad6' : 'Numpad4'); PAD.trimT = 0.15; } } else PAD.trimT = 0;
    }
    PAD.active = !!(PAD.tA || PAD.tE || PAD.tR || PAD.thr !== null || PAD.look || b.some((x, i) => down(i)));
  } else {
    const ri = SET.padrud === 'auto' ? (gp.axes.length > 5 ? 5 : 2) : +SET.padrud, ti = SET.padthr === 'auto' ? (gp.axes.length > 6 ? 6 : 3) : +SET.padthr;
    PAD.tA = axV(0, 0.06); PAD.tE = inv * axV(1, 0.06); PAD.tR = axV(ri, 0.15);
    const tc = CAL.ax[ti];
    PAD.thrAbs = tc && tc.moved && ti < gp.axes.length ? clamp((1 - (gp.axes[ti] || 0)) / 2, 0, 1) : null;   // slider forward = full power, only once it has been moved
    PAD.thr = null; PAD.look = 0; PAD.brake = down(0) ? 1 : 0;
    if (card) padCard(card, edge, down, 1);
    else { edge(1, () => act('Enter')); edge(2, () => act('KeyF')); edge(3, () => act('KeyR')); edge(4, () => act('KeyV')); edge(5, () => act('KeyL')); }
    PAD.active = !!(PAD.tA || PAD.tE || PAD.tR || PAD.thrAbs !== null || PAD.brake);
  }
  if (PAD.active) PAD.used = true;
  if (!$('checkCard').hidden && card === 'checkCard') padCheckCtl();
  PAD.prev = b.map((x, i) => down(i));
  if (!$('setPanel').hidden) padTestView(gp);
}
// which card (box over the view) is open, if any
const CARDS = ['startCard', 'ctlCard', 'testCard', 'crashCard', 'doneCard', 'qCard', 'mlistCard', 'checkCard'];
function visibleCard() { if (!$('setPanel').hidden) return 'setPanel'; for (const id of CARDS) { const el = $(id); if (el && !el.hidden) return id; } return ''; }
// on a card: D-pad / left stick moves between its buttons, A presses, Menu / B closes
function padCard(card, edge, down, aBtn = 0) {
  if (card === 'setPanel') { edge(9, () => closeSettings()); edge(1, () => closeSettings()); return; }
  const box = $(card), btns = [...box.querySelectorAll('button')].filter(x => x.offsetParent !== null && !x.disabled);
  const focusI = btns.indexOf(document.activeElement);
  const move = (d) => { if (!btns.length) return; const i = focusI < 0 ? 0 : (focusI + d + btns.length) % btns.length; btns[i].focus(); };
  edge(12, () => move(-1)); edge(14, () => move(-1)); edge(13, () => move(1)); edge(15, () => move(1));
  if (card === 'startCard') { edge(aBtn, () => $('goBtn').click()); edge(9, () => $('goBtn').click()); return; }
  if (card === 'checkCard') { edge(aBtn, () => padCheckA()); edge(9, () => openControls()); return; }
  if (card === 'crashCard') { edge(aBtn, () => $('crashTry').click()); edge(2, () => $('crashReset').click()); return; }
  if (card === 'ctlCard') { edge(aBtn, () => closeControls()); edge(9, () => closeControls()); edge(1, () => closeControls()); return; }
  edge(aBtn, () => { const f = focusI >= 0 ? btns[focusI] : (box.querySelector('button.go') || btns[0]); if (f) f.click(); });
}
// checklist with the controller: A ticks the next item it can do; when the list is done, A starts the engine
function padCheckA() {
  const next = CHECK.find(c => !c.ok() && c.act) || CHECK.find(c => !c.ok());
  if (!next) { startEngine(); return; }
  if (next.act) { next.act(); renderChecklist(); say('✓ ' + next.t.split(' — ')[0], 1.5); return; }
  say(next.sp || next.s, 4);
}
function padCheckCtl() {        // "move the left stick": tick each direction as it is moved
  const f = MS.flags, a = PAD.tA, e = PAD.tE; let ch = false;
  const set = (k) => { if (!f[k]) { f[k] = true; ch = true; } };
  if (e < -0.5) set('cW'); if (e > 0.5) set('cS'); if (a < -0.5) set('cA'); if (a > 0.5) set('cD'); if (a < -0.35 && e < -0.35) set('cAW');
  if (ch) renderChecklist();
}
function padTestView(gp) {
  const el = $('padTest'); if (!el) return;
  const ax = (gp.axes || []).map((v, i) => { const c = CAL.ax[i] || {}; return `<span>axis ${i}: <b>${(+v).toFixed(2)}</b>${c.moved ? '' : ' <i>(not moved yet)</i>'}</span>`; }).join(' · ');
  const bt = (gp.buttons || []).map((x, i) => x && x.pressed ? i : null).filter(x => x !== null);
  const thr = PAD.kind === 'stick' ? (PAD.thrAbs === null ? 'waiting for the slider to move' : Math.round(PAD.thrAbs * 100) + '%') : (PAD.thr === null ? 'not touched' : (PAD.thr > 0 ? 'adding power' : 'taking power off'));
  el.innerHTML = `<b>${padName(gp.id)}</b> · ${PAD.kind === 'stick' ? 'flight stick' : 'gamepad (Xbox / PlayStation)'}${gp.mapping === 'standard' ? ' · standard layout' : ' · not a standard layout'}<br>Yoke: roll <b>${PAD.tA.toFixed(2)}</b>, pitch <b>${PAD.tE.toFixed(2)}</b> · rudder <b>${PAD.tR.toFixed(2)}</b> · throttle control: <b>${thr}</b> · plane's throttle <b>${Math.round(ctl.thr * 100)}%</b><br>Buttons pressed: <b>${bt.length ? bt.join(', ') : 'none'}</b><br><small>${ax}</small>`;
}
function readControls(dt) {
  const k = (x) => keys.has(x);
  const A = k('KeyA'), D = k('KeyD'), Wk = k('KeyW'), Sk = k('KeyS'), shift = k('ShiftLeft') || k('ShiftRight');
  const side = (D ? 1 : 0) - (A ? 1 : 0), pitch = (Sk ? 1 : 0) - (Wk ? 1 : 0);
  let tE = 0, tA = 0, tR = 0;
  if (side && shift) { tA = side; tE = pitch; }               // ailerons only (wing-low method)
  else if (side && pitch) { tA = side; tR = side * 0.32; tE = pitch > 0 ? 0.3 : 0; }   // A+W / D+W / A+S / D+S: roll and turn (with S also a little back pressure, so the turn holds its height)
  else if (side) tR = side;                                     // A or D alone: rudder (and the nose wheel)
  else tE = pitch;
  const tl = readTilt();
  if (tl && !(touch.x || touch.y)) { const r = Math.abs(tl.roll) < 0.06 ? 0 : tl.roll, p = Math.abs(tl.pitch) < 0.06 ? 0 : tl.pitch; tA = r; tE = -p; tR = r * 0.32; }
  if (touch.on) {
    if (touch.x || touch.y) { tA = touch.x; tE = touch.y; tR = touch.x * 0.32; }
    if (touch.rudL || touch.rudR) tR = (touch.rudR ? 1 : 0) - (touch.rudL ? 1 : 0);
  }
  if (PAD.active && (PAD.tA || PAD.tE || PAD.tR)) { tA = PAD.tA; tE = PAD.tE; tR = PAD.tR || PAD.tA * 0.32; }   // the controller takes over the stick and pedals
  const ramp = (cur, tgt, kb) => { const r = tgt === 0 ? 4 : kb; return cur + clamp(tgt - cur, -r * dt, r * dt); };
  const kb = (touch.on && (touch.x || touch.y)) || tl || PAD.active ? 12 : 2.4;   // tilt and the pad follow the hand quickly
  ctl.elev = ramp(ctl.elev, tE, kb); ctl.ail = ramp(ctl.ail, tA, kb); ctl.rud = ramp(ctl.rud, tR, touch.rudL || touch.rudR ? 6 : kb);
  if (k('ArrowUp')) ctl.thr = clamp(ctl.thr + 0.5 * dt, 0, 1);
  if (k('ArrowDown')) ctl.thr = clamp(ctl.thr - 0.5 * dt, 0, 1);
  if (PAD.active && PAD.kind === 'stick' && PAD.thrAbs !== null) ctl.thr = PAD.thrAbs;
  else if (PAD.active && PAD.thr !== null) ctl.thr = clamp(ctl.thr + 0.6 * PAD.thr * dt, 0, 1);   // f7: relative, holds where you leave it
  ctl.brake = k('Space') || touch.brake || PAD.brake ? 1 : 0;
  if (S.park) { if (ctl.engine && ctl.thr > 0.12) { S.park = false; say('Parking brake off.'); } else ctl.brake = 1; }
  look.key = (k('KeyZ') ? -1 : 0) + (k('KeyC') ? 1 : 0) + touch.look + (PAD.active ? PAD.look : 0);
}

// ---------- tilt to fly (phones) and haptics ----------
// Rory: "on phones the plane should fly by TILTING the phone: forward = nose down, back = pull up,
// left/right = roll (with coordinated rudder). Throttle stays on the on-screen lever."
// Uses the site's shared /assets/tilt.js (window.Tilt) and /assets/haptics.js (window.Haptics), loaded in index.html.
// Tilt.enable() must run from a tap (iPhone asks for permission): the TILT button in the top bar does that
// (phones only), and SETTINGS has the shared Tilt panel (switch, pose, CALIBRATE, sensitivity) and VIBRATION.
// The Tilt ring (indicator) shows on screen while tilt is on.
// Other input hook (tests, other sensors): SKY.tiltInput({ roll, pitch }) -1..1
// (roll + = right, pitch + = tilted FORWARD = stick forward = nose down); SKY.tiltInput(null) turns it off.
const TILT = { ext: null, lib: window.Tilt || null };
const HAP = window.Haptics || null;
function readTilt() {
  if (TILT.ext) return TILT.ext;
  const T = TILT.lib; if (!T || !T.read) return null;
  try { const r = T.read() || {}; if (!r.on) return null; return { roll: clamp(+(r.roll ?? r.steer) || 0, -1, 1), pitch: clamp(+(r.pitch ?? r.fwd) || 0, -1, 1) }; } catch (e) { return null; }
}
function tiltOn() { return !!(TILT.lib && TILT.lib.read && TILT.lib.read().on); }
function updTiltBtn() { const on = tiltOn(); document.body.classList.toggle('tiltOn', on); if (!on) zeroHint(false); const b = $('tiltBtn'); if (!b) return; b.textContent = on ? 'TILT: ON' : 'TILT: OFF'; b.classList.toggle('on', on); }
// 0 (zero) button (Rory, Dec 3 2026: "there didn't seem to be a 0 button"): same as the Driving sims. Shows while tilt is on;
// tapping it makes the way the phone is held right now level (Tilt.calibrate). Flashes with a hint arrow until tapped.
function zeroHint(on) { const z = $('flZero'), h = $('flZeroHint'); if (z) z.classList.toggle('pulse', on); if (h) h.classList.toggle('show', on); }
function zeroTilt() { const T = TILT.lib; if (!T || !tiltOn()) return; T.calibrate(); zeroHint(false); try { if (HAP && HAP.enabled()) HAP.play('tap'); } catch (e) {} say('Zeroed: the way you are holding the phone is now level.', 2.5); }
function setupTilt() {
  const T = TILT.lib; if (!T) { $('tiltBtn').hidden = true; $('tiltSet').hidden = true; return; }
  T.buildPanel($('tiltBox'), { title: 'TILT TO FLY', help: 'Tilt forward = nose down, tilt back = nose up, tilt left / right = roll and turn. Throttle: the lever on the right.' });
  T.mountIndicator(document.body, { id: 'tiltIndFl', label: (o) => (o.fwd > 0.02 ? 'NOSE DOWN' : o.fwd < -0.02 ? 'NOSE UP' : Math.abs(o.steer) > 0.02 ? (o.steer > 0 ? 'ROLL R' : 'ROLL L') : 'LEVEL') });
  T.on('enabled', updTiltBtn); T.on('disabled', updTiltBtn); T.on('settings', updTiltBtn);
  // the TILT button (phones): the tap turns tilt on (permission on iPhone) and opens SETTINGS at the Tilt panel (CALIBRATE)
  $('tiltBtn').onclick = (e) => {
    e.stopPropagation();
    const open = () => { openSettings(); $('tiltSet').scrollIntoView({ block: 'start' }); };
    if (!tiltOn()) T.enable().then((ok) => { updTiltBtn(); if (!ok) { say('Tilt is not available here (no tilt sensor, or permission refused). Use the STICK pad.', 4); open(); } else zeroHint(true); });
    else open();
  };
  const z = $('flZero'); if (z) z.onclick = (e) => { e.stopPropagation(); zeroTilt(); z.blur(); };
  updTiltBtn(); if (tiltOn()) zeroHint(true);
}
function setupVibration() {
  const b = $('vibBtn'); if (!b) return;
  if (!HAP) { b.hidden = true; return; }
  const paint = () => { const on = HAP.enabled(); b.textContent = 'VIBRATION: ' + (on ? 'ON' : 'OFF') + (HAP.supported() ? '' : ' (this phone can\'t vibrate)'); b.classList.toggle('on', on); };
  b.onclick = () => { HAP.setEnabled(!HAP.enabled()); if (HAP.enabled()) HAP.play('tap'); paint(); };
  paint();
}
const VIB = { stall: [40, 60, 40], thump: [35], jolt: [120, 40, 160] };
function vib(name) {
  try { if (HAP) { if (HAP.enabled()) HAP.play(name); } else if (touch.on && navigator.vibrate) navigator.vibrate(VIB[name] || 30); } catch (e) { }
}
let vibT = 0, rumbleOn = false;
function hapticsTick(dt) {
  const o = plane.out;
  const rough = !!(o.onGround && o.gs > 5 && W.surface(plane.pos.x, plane.pos.z) === 'grass' && !S.paused);
  if (HAP && rough !== rumbleOn) { rumbleOn = rough; try { HAP.rumble(rough && HAP.enabled()); } catch (e) { } }
  vibT -= dt; if (vibT > 0) return;
  if (o.stallWarn && !o.onGround && !S.paused) { vib('stall'); vibT = 0.5; }
}

// ---------- input: touch (stick, pedals, throttle, buttons) ----------
function setupTouch() {
  const on = SET.touch === 'on' || (SET.touch === 'auto' && matchMedia('(pointer: coarse)').matches);
  touch.on = on; document.body.classList.toggle('touch', on);
  const stick = $('stick'), knob = $('stickKnob');
  const moveStick = (e) => {
    const r = stick.getBoundingClientRect(), x = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1), y = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1);
    touch.x = Math.abs(x) < 0.08 ? 0 : x; touch.y = Math.abs(y) < 0.08 ? 0 : y;     // pull DOWN on the pad = stick back = nose up
    knob.style.left = (30 + x * 30) + '%'; knob.style.top = (30 + y * 30) + '%';
  };
  stick.addEventListener('pointerdown', (e) => { stick.setPointerCapture(e.pointerId); moveStick(e); startAudio(); });
  stick.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') moveStick(e); });
  const up = () => { touch.x = 0; touch.y = 0; knob.style.left = '30%'; knob.style.top = '30%'; };
  stick.addEventListener('pointerup', up); stick.addEventListener('pointercancel', up);
  const lever = $('thrLever'), tk = $('thrKnob');
  const moveThr = (e) => { const r = lever.getBoundingClientRect(); ctl.thr = clamp(1 - (e.clientY - r.top) / r.height, 0, 1); };
  lever.addEventListener('pointerdown', (e) => { lever.setPointerCapture(e.pointerId); moveThr(e); startAudio(); });
  lever.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') moveThr(e); });
  touch.knob = tk;
  const hold = (id, k) => { const b = $(id); b.addEventListener('pointerdown', (e) => { e.preventDefault(); touch[k] = true; b.classList.add('held'); }); for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, () => { touch[k] = false; b.classList.remove('held'); }); };
  hold('pedL', 'rudL'); hold('pedR', 'rudR'); hold('brkT', 'brake');
  const tap = (id, fn) => $(id).addEventListener('click', fn);
  tap('flapDn', () => keyAction('KeyF')); tap('flapUp', () => keyAction('KeyR')); tap('trimUp', () => keyAction('KeyE')); tap('trimDn', () => keyAction('KeyQ'));
  tap('viewT', toggleView); tap('lookT', () => { touch.look = touch.look === 0 ? -1 : touch.look === -1 ? 1 : 0; });
}
// look around with the mouse / finger on the 3D view
view.addEventListener('pointerdown', (e) => { look.dragging = true; look.x0 = e.clientX; look.y0 = e.clientY; look.yaw0 = look.yaw; look.p0 = look.pitch; });
addEventListener('pointerup', () => { look.dragging = false; });
addEventListener('pointermove', (e) => { if (!look.dragging) return; look.yaw = clamp(look.yaw0 - (e.clientX - look.x0) * 0.005, -2.4, 2.4); look.pitch = clamp(look.p0 - (e.clientY - look.y0) * 0.004, -0.8, 0.6); });
view.addEventListener('dblclick', () => { look.yaw = 0; look.pitch = -0.07; });

// ---------- views ----------
function toggleView() { viewMode = viewMode === 'cockpit' ? 'chase' : 'cockpit'; chase.init = false; $('viewBtn').textContent = viewMode === 'cockpit' ? 'VIEW: COCKPIT' : 'VIEW: CHASE'; document.body.classList.toggle('chase', viewMode === 'chase'); resize(); }
function setSkin() {
  cessna.visible = SET.skin !== 'car'; car.visible = SET.skin === 'car';
  model = SET.skin === 'car' ? car : cessna;
  cockpit.userData.cowl.color.setHex(SET.skin === 'car' ? 0xe0332b : 0xc9ccd0);
}
const _e = new THREE.Vector3(), _t = new THREE.Vector3(), _qq = new THREE.Quaternion();
function placeCamera(dt) {
  craft.position.copy(plane.pos); craft.quaternion.copy(plane.q);
  const ck = viewMode === 'cockpit';
  cockpit.visible = ck; model.visible = true;
  if (model.userData.parts.body) model.userData.parts.body.visible = !ck;
  if (model.userData.parts.disc) model.userData.parts.disc.material.opacity = ck ? 0.07 : 0.18;
  const lk = look.key ? look.key * 1.45 : look.yaw;
  if (ck) {
    _e.copy(EYE).applyQuaternion(plane.q).add(plane.pos);
    camera.position.copy(_e);
    _qq.setFromEuler(new THREE.Euler(look.pitch, lk, 0, 'YXZ'));
    camera.quaternion.copy(plane.q).multiply(_qq);
    camera.fov = 68; camera.near = 0.08;
  } else {
    const h = plane.out.hdg * Math.PI / 180, back = new THREE.Vector3(-Math.sin(h + lk), 0, Math.cos(h + lk));
    const want = _t.copy(plane.pos).addScaledVector(back, 16).add(new THREE.Vector3(0, 4.5, 0));
    const gy = W.groundY(want.x, want.z) + 1.5; if (want.y < gy) want.y = gy;
    if (!chase.init) { chase.pos.copy(want); chase.init = true; } else chase.pos.lerp(want, Math.min(1, dt * 3));
    camera.position.copy(chase.pos); camera.lookAt(plane.pos.x, plane.pos.y + 1, plane.pos.z);
    camera.fov = 60; camera.near = 0.3;
  }
  camera.updateProjectionMatrix();
}

// ---------- the instrument panel (2D canvas) ----------
const pcv = $('panelCv'), pg = pcv.getContext('2d');
let panelPx = 0;
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  const ph = Math.round(touch.on ? clamp(h * 0.27, 90, 220) : viewMode === 'cockpit' ? clamp(h * 0.36, 110, 340) : clamp(h * 0.27, 90, 250));
  document.body.style.setProperty('--panelH', ph + 'px'); document.body.style.setProperty('--panelHpx', ph);
  panelPx = ph;
  const r = pcv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
  pcv.width = Math.round((r.width || w) * d); pcv.height = Math.round(ph * d); pcv.dpr = d;
}
addEventListener('resize', resize);
function drawPanel() {
  const o = plane.out, d = pcv.dpr || 1, Wd = pcv.width / d, H = pcv.height / d;
  const g = pg; g.setTransform(d, 0, 0, d, 0, 0); VOC.hits = [];
  g.fillStyle = viewMode === 'cockpit' ? '#24272b' : 'rgba(30,33,37,.9)'; g.fillRect(0, 0, Wd, H);
  g.fillStyle = '#1a1c1f'; g.fillRect(0, 0, Wd, 4);
  // Cessna 172 'six-pack' (Rory: "check whether the instrument layout looks like a Cessna's"):
  // top row airspeed, attitude, altimeter; bottom row turn coordinator, heading, vertical speed;
  // then the tachometer, throttle (black) and mixture (red) in the centre, and the small gauges on the right.
  const R6 = Math.min((H - 10) / 2 / 2.42, Wd / 13.5);
  const Rf = Math.min(H * 0.4, Wd / 16.5);
  if (R6 >= 30) {
    const R = R6, gap = R * 2.3, x0 = R * 1.25 + 6, rowH = (H - 6) / 2, cy1 = 4 + R * 1.1, cy2 = 4 + rowH + R * 1.1;
    const xs = [x0, x0 + gap, x0 + gap * 2];
    asi(xs[0], cy1, R, o.kias); attitude(xs[1], cy1, R, o.pitch, o.bank); altimeter(xs[2], cy1, R, o.altFt);
    turnCo(xs[0], cy2, R, o); heading(xs[1], cy2, R, o.hdg); vsi(xs[2], cy2, R, o.vsFpm);
    ['asi', 'att', 'alt', 'tc', 'hdg', 'vsi'].forEach((k, i) => vHit(k, xs[i % 3], i < 3 ? cy1 : cy2, R));
    const lbl = [fmt(o.kias) + ' kt', fmt(o.pitch * 57.3) + '° / ' + fmt(Math.abs(o.bank * 57.3)) + '°', fmt(o.altFt) + ' ft', Math.abs(o.ball) < 0.25 ? 'ball centred' : o.ball > 0 ? 'ball → right' : 'ball ← left', String(Math.round(o.hdg) % 360).padStart(3, '0') + '°', (o.vsFpm > 0 ? '+' : '') + fmt(Math.round(o.vsFpm / 10) * 10) + ' fpm'];
    g.textAlign = 'center'; g.font = `800 ${Math.round(clamp(R * 0.24, 10, 17))}px system-ui`;
    lbl.forEach((t, i) => { g.fillStyle = i === 0 && o.stallWarn ? '#ff5a4a' : '#ffffff'; g.fillText(t, xs[i % 3], (i < 3 ? cy1 : cy2) + R * 1.3); });
    // engine column: tachometer (top), oil temp / pressure (bottom)
    const xt = xs[2] + gap;
    tach(xt, cy1, R, o.rpm || 0); vHit('tach', xt, cy1, R);
    g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.font = `800 ${Math.round(clamp(R * 0.24, 10, 17))}px system-ui`; g.fillText(fmt(Math.round((o.rpm || 0) / 10) * 10) + ' RPM', xt, cy1 + R * 1.3);
    engineMini(xt - R, cy2 - R * 0.9, R * 2, R * 2.1, o); vHitR('eng', xt - R, cy2 - R * 0.9, R * 2, R * 2.1);
    // throttle and mixture in the centre
    const smW = Math.min(R * 5, Wd - xt - R * 4.4), xsm = Wd - smW - 10;
    const lw = Math.max(70, R * 2.1), xc = Math.max(xt + R * 1.3, (xt + R * 1.2 + xsm) / 2 - lw / 2);
    levers(xc, 10, lw, H - 20); vHitR('thr', xc, 10, lw / 2, H - 20); vHitR('mix', xc + lw / 2, 10, lw / 2, H - 20);
    smalls(xsm, 8, smW, H - 14, o, true); smallHits(xsm, 8, smW, H - 14, false);
  } else if (Rf >= 40) {
    const gap = Rf * 2.28, x0 = Math.max(Rf * 1.25, (Wd - (gap * 6 + Rf * 3.4)) / 2 + Rf), cy = H * 0.45;
    const xs = [0, 1, 2, 3, 4, 5].map(i => x0 + i * gap);
    asi(xs[0], cy, Rf, o.kias); attitude(xs[1], cy, Rf, o.pitch, o.bank); altimeter(xs[2], cy, Rf, o.altFt);
    turnCo(xs[3], cy, Rf, o); heading(xs[4], cy, Rf, o.hdg); vsi(xs[5], cy, Rf, o.vsFpm);
    ['asi', 'att', 'alt', 'tc', 'hdg', 'vsi'].forEach((k, i) => vHit(k, xs[i], cy, Rf));
    const lbl = [[fmt(o.kias) + ' kt', 'AIRSPEED'], [fmt(o.pitch * 57.3) + '° / ' + fmt(Math.abs(o.bank * 57.3)) + '°', 'PITCH / BANK'], [fmt(o.altFt) + ' ft', 'ALTITUDE'], ['ball ' + (Math.abs(o.ball) < 0.25 ? 'centred' : o.ball > 0 ? '→ right' : '← left'), 'TURN / SLIP'], [String(Math.round(o.hdg) % 360).padStart(3, '0') + '°', 'HEADING'], [(o.vsFpm > 0 ? '+' : '') + fmt(Math.round(o.vsFpm / 10) * 10) + ' fpm', 'CLIMB / DESCENT']];
    xs.forEach((x, i) => { g.fillStyle = '#ffffff'; g.font = `800 ${Math.round(Rf * 0.2)}px system-ui`; g.textAlign = 'center'; g.fillText(lbl[i][0], x, cy + Rf * 1.28); g.fillStyle = '#9aa6b4'; g.font = `700 ${Math.round(Rf * 0.13)}px system-ui`; g.fillText(lbl[i][1], x, cy + Rf * 1.47); });
    smalls(xs[5] + Rf * 1.35, 8, Wd - (xs[5] + Rf * 1.35) - 6, H - 14, o); smallHits(xs[5] + Rf * 1.35, 8, Wd - (xs[5] + Rf * 1.35) - 6, H - 14, true);
  } else {
    // compact panel (phones): attitude + numbers
    const R2 = H * 0.42; attitude(R2 + 8, H / 2, R2, o.pitch, o.bank); vHit('att', R2 + 8, H / 2, R2);
    const items = [['SPEED', fmt(o.kias) + ' kt'], ['ALT', fmt(o.altFt) + ' ft'], ['V/S', fmt(Math.round(o.vsFpm / 10) * 10)], ['HDG', String(Math.round(o.hdg) % 360).padStart(3, '0') + '°'], ['RPM', fmt(o.rpm)], ['FLAPS', fmt(o.flaps) + '°'], ['TRIM', trimTxt()], ['BALL', Math.abs(o.ball) < 0.25 ? 'mid' : o.ball > 0 ? '→' : '←']];
    const x0 = R2 * 2 + 18, cw = (Wd - x0) / 4, rh = H / 2;
    const IK = { SPEED: 'asi', ALT: 'alt', 'V/S': 'vsi', HDG: 'hdg', RPM: 'tach', FLAPS: 'flaps', TRIM: 'trim', BALL: 'tc' };
    items.forEach(([k], i) => vHitR(IK[k], x0 + (i % 4) * cw - 2, (i / 4 | 0) * rh + 2, cw - 4, rh - 4));
    items.forEach(([k, v], i) => { const x = x0 + (i % 4) * cw, y = (i / 4 | 0) * rh; g.fillStyle = '#9aa6b4'; g.font = '700 10px system-ui'; g.textAlign = 'left'; g.fillText(k, x, y + 14); g.fillStyle = k === 'SPEED' && o.stallWarn ? '#ff5a4a' : '#fff'; g.font = `800 ${Math.round(Math.min(20, cw / 4.6))}px system-ui`; g.fillText(v, x, y + 34); });
  }
}
function smallHits(x, y, w, h, rpmRow) {     // VOCAB: the rows of the small instruments on the right
  if (w < 60) return; const rh = h / 5;
  if (rpmRow) vHitR('thr', x, y, w, rh); vHitR('flaps', x, y + rh, w, rh); vHitR('trim', x, y + 2 * rh, w, rh); vHitR('wind', x, y + 3 * rh, w, rh);
}
const trimTxt = () => ctl.trim >= TO_TRIM[0] && ctl.trim <= TO_TRIM[1] ? 'T/O' : (ctl.trim > 0 ? '▲' : ctl.trim < 0 ? '▼' : '') + Math.round(Math.abs(ctl.trim) * 100);
function bezel(x, y, r) { const g = pg; g.fillStyle = '#0b0c0e'; g.beginPath(); g.arc(x, y, r * 1.08, 0, 7); g.fill(); g.fillStyle = '#16181b'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
function ticks(x, y, r, n, a0, a1, every, labelFn) {
  const g = pg; g.strokeStyle = '#ddd'; g.fillStyle = '#eee'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${Math.round(r * 0.17)}px system-ui`;
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n - Math.PI / 2, big = i % every === 0; g.lineWidth = big ? 2 : 1; g.beginPath(); g.moveTo(x + Math.cos(a) * r * (big ? 0.8 : 0.87), y + Math.sin(a) * r * (big ? 0.8 : 0.87)); g.lineTo(x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95); g.stroke(); if (big && labelFn) { const t = labelFn(i); if (t !== null) g.fillText(t, x + Math.cos(a) * r * 0.64, y + Math.sin(a) * r * 0.64); } }
  g.textBaseline = 'alphabetic';
}
function needle(x, y, a, len, w, col) { const g = pg; g.save(); g.translate(x, y); g.rotate(a - Math.PI / 2); g.fillStyle = col; g.beginPath(); g.moveTo(-len * 0.15, -w); g.lineTo(len, 0); g.lineTo(-len * 0.15, w); g.fill(); g.restore(); g.fillStyle = '#333'; g.beginPath(); g.arc(x, y, w * 1.2, 0, 7); g.fill(); }
function arc(x, y, r, a0, a1, col, w) { const g = pg; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.arc(x, y, r, a0 - Math.PI / 2, a1 - Math.PI / 2); g.stroke(); }
function asi(x, y, r, kt) {
  bezel(x, y, r); const A = (v) => clamp(v, 0, 200) / 200 * Math.PI * 1.85;
  arc(x, y, r * 0.9, A(40), A(85), '#fff', r * 0.06); arc(x, y, r * 0.83, A(48), A(127), '#2ad14e', r * 0.06); arc(x, y, r * 0.83, A(127), A(163), '#f2c230', r * 0.06); arc(x, y, r * 0.83, A(162), A(164), '#ff2a1a', r * 0.1);
  ticks(x, y, r, 20, 0, A(200), 2, (i) => i ? String(i * 10) : null);
  pg.fillStyle = '#aaa'; pg.font = `700 ${Math.round(r * 0.13)}px system-ui`; pg.textAlign = 'center'; pg.fillText('KNOTS', x, y + r * 0.32);
  needle(x, y, A(kt), r * 0.82, r * 0.05, '#fff');
}
function attitude(x, y, r, pitch, bank) {
  const g = pg; bezel(x, y, r);
  g.save(); g.beginPath(); g.arc(x, y, r * 0.95, 0, 7); g.clip(); g.translate(x, y); g.rotate(-bank);
  const pp = r / 28 * 57.3 * pitch;
  g.fillStyle = '#3a8ee0'; g.fillRect(-r * 2, -r * 3 + pp, r * 4, r * 3); g.fillStyle = '#8a5a2b'; g.fillRect(-r * 2, pp, r * 4, r * 3);
  g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(-r * 2, pp); g.lineTo(r * 2, pp); g.stroke();
  g.lineWidth = 1.2; for (const p of [-20, -10, 10, 20]) { const yy = pp - p * r / 28, w = r * (Math.abs(p) === 10 ? 0.25 : 0.4); g.beginPath(); g.moveTo(-w, yy); g.lineTo(w, yy); g.stroke(); }
  // bank scale
  for (const b of [-60, -45, -30, -20, -10, 0, 10, 20, 30, 45, 60]) { const a = b * Math.PI / 180 - Math.PI / 2; g.beginPath(); g.moveTo(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82); g.lineTo(Math.cos(a) * r * (b % 30 ? 0.9 : 0.95), Math.sin(a) * r * (b % 30 ? 0.9 : 0.95)); g.stroke(); }
  g.restore();
  g.fillStyle = '#ffb21a'; g.beginPath(); g.moveTo(x, y - r * 0.8); g.lineTo(x - r * 0.07, y - r * 0.66); g.lineTo(x + r * 0.07, y - r * 0.66); g.fill();
  g.fillStyle = '#ffb21a'; g.fillRect(x - r * 0.55, y - r * 0.03, r * 0.35, r * 0.06); g.fillRect(x + r * 0.2, y - r * 0.03, r * 0.35, r * 0.06); g.beginPath(); g.arc(x, y, r * 0.05, 0, 7); g.fill();
}
function altimeter(x, y, r, ft) {
  bezel(x, y, r); ticks(x, y, r, 50, 0, Math.PI * 2 * 0.98, 5, (i) => i < 50 ? String(i / 5) : null);
  pg.fillStyle = '#aaa'; pg.font = `700 ${Math.round(r * 0.12)}px system-ui`; pg.textAlign = 'center'; pg.fillText('ALT', x, y - r * 0.3); pg.fillText('x100 ft', x, y + r * 0.36);
  needle(x, y, (ft / 10000) * Math.PI * 2, r * 0.5, r * 0.07, '#ddd'); needle(x, y, ((ft % 1000) / 1000) * Math.PI * 2, r * 0.85, r * 0.04, '#fff');
}
function vsi(x, y, r, fpm) {
  bezel(x, y, r); const A = (v) => -Math.PI / 2 + clamp(v, -2000, 2000) / 2000 * Math.PI * 0.9;
  for (let v = -2000; v <= 2000; v += 500) { const a = A(v) - Math.PI / 2; pg.strokeStyle = '#ddd'; pg.lineWidth = 2; pg.beginPath(); pg.moveTo(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8); pg.lineTo(x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95); pg.stroke(); if (v % 1000 === 0) { pg.fillStyle = '#eee'; pg.font = `700 ${Math.round(r * 0.17)}px system-ui`; pg.textAlign = 'center'; pg.fillText(String(Math.abs(v / 100)), x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62 + r * 0.06); } }
  pg.fillStyle = '#aaa'; pg.font = `700 ${Math.round(r * 0.12)}px system-ui`; pg.fillText('UP', x - r * 0.25, y - r * 0.3); pg.fillText('DOWN', x - r * 0.25, y + r * 0.38);
  needle(x, y, A(fpm), r * 0.82, r * 0.05, '#fff');
}
function heading(x, y, r, h) {
  const g = pg; bezel(x, y, r); g.save(); g.translate(x, y); g.rotate(-h * Math.PI / 180);
  g.strokeStyle = '#ddd'; g.fillStyle = '#eee'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let a = 0; a < 360; a += 5) { const big = a % 30 === 0, rad = a * Math.PI / 180 - Math.PI / 2; g.lineWidth = big ? 2 : 1; g.beginPath(); g.moveTo(Math.cos(rad) * r * (big ? 0.78 : (a % 10 ? 0.88 : 0.83)), Math.sin(rad) * r * (big ? 0.78 : (a % 10 ? 0.88 : 0.83))); g.lineTo(Math.cos(rad) * r * 0.95, Math.sin(rad) * r * 0.95); g.stroke();
    if (big) { g.save(); g.rotate(a * Math.PI / 180); g.font = `800 ${Math.round(r * 0.18)}px system-ui`; g.fillStyle = a % 90 ? '#eee' : '#ffd84a'; g.fillText({ 0: 'N', 90: 'E', 180: 'S', 270: 'W' }[a] || String(a / 10), 0, -r * 0.62); g.restore(); } }
  g.restore(); g.textBaseline = 'alphabetic';
  g.fillStyle = '#ffb21a'; g.beginPath(); g.moveTo(x, y - r * 0.78); g.lineTo(x - r * 0.07, y - r * 0.95); g.lineTo(x + r * 0.07, y - r * 0.95); g.fill();
  // a small plane in the middle
  g.strokeStyle = '#ffb21a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - r * 0.3); g.lineTo(x, y + r * 0.25); g.moveTo(x - r * 0.25, y - r * 0.05); g.lineTo(x + r * 0.25, y - r * 0.05); g.moveTo(x - r * 0.1, y + r * 0.22); g.lineTo(x + r * 0.1, y + r * 0.22); g.stroke();
  // wind arrow (where the wind blows TO), light blue
  if (WIND.kt) { const a = (WIND.dir + 180 - h) * Math.PI / 180; g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = '#7fd3ff'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, r * 0.45); g.lineTo(0, -r * 0.45); g.lineTo(-r * 0.08, -r * 0.33); g.moveTo(0, -r * 0.45); g.lineTo(r * 0.08, -r * 0.33); g.stroke(); g.restore(); }
}
let turnRate = 0;
function turnCo(x, y, r, o) {
  const g = pg; bezel(x, y, r);
  g.fillStyle = '#eee'; g.font = `700 ${Math.round(r * 0.14)}px system-ui`; g.textAlign = 'center'; g.fillText('L', x - r * 0.72, y + r * 0.42); g.fillText('R', x + r * 0.72, y + r * 0.42);
  g.strokeStyle = '#eee'; g.lineWidth = 3;
  for (const s of [-1, 1]) { const a = s * 20 * Math.PI / 180; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 0.75 * s, y + Math.sin(a) * r * 0.75 * s); g.lineTo(x + Math.cos(a) * r * 0.92 * s, y + Math.sin(a) * r * 0.92 * s); g.stroke(); }
  g.beginPath(); g.moveTo(x - r * 0.92, y); g.lineTo(x - r * 0.75, y); g.moveTo(x + r * 0.75, y); g.lineTo(x + r * 0.92, y); g.stroke();
  g.save(); g.translate(x, y); g.rotate(clamp(turnRate / 3, -2, 2) * 20 * Math.PI / 180);
  g.fillStyle = '#fff'; g.fillRect(-r * 0.72, -r * 0.04, r * 1.44, r * 0.08); g.beginPath(); g.arc(0, 0, r * 0.1, 0, 7); g.fill(); g.fillRect(-r * 0.03, -r * 0.24, r * 0.06, r * 0.2);
  g.restore();
  // the slip ball in its tube
  const ty = y + r * 0.55; g.fillStyle = '#d8d4c4'; g.beginPath(); g.ellipse(x, ty, r * 0.5, r * 0.12, 0, 0, 7); g.fill();
  g.strokeStyle = '#111'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - r * 0.12, ty - r * 0.12); g.lineTo(x - r * 0.12, ty + r * 0.12); g.moveTo(x + r * 0.12, ty - r * 0.12); g.lineTo(x + r * 0.12, ty + r * 0.12); g.stroke();
  g.fillStyle = '#111'; g.beginPath(); g.arc(x + clamp(o.ball || 0, -1, 1) * r * 0.38, ty, r * 0.1, 0, 7); g.fill();
}
function smalls(x, y, w, h, o, noRpm) {
  const g = pg; if (w < 60) return;
  const row = (i, label, val, frac, col) => {
    const yy = y + i * (h / 5); g.fillStyle = '#9aa6b4'; g.font = `700 ${Math.round(Math.min(12, h / 16))}px system-ui`; g.textAlign = 'left'; g.fillText(label, x, yy + 12);
    g.fillStyle = '#fff'; g.font = `800 ${Math.round(Math.min(16, h / 12))}px system-ui`; g.textAlign = 'right'; g.fillText(val, x + w, yy + 13);
    if (frac !== null) { g.fillStyle = '#333'; g.fillRect(x, yy + 18, w, 6); g.fillStyle = col || '#4da3ff'; g.fillRect(x, yy + 18, w * clamp(frac, 0, 1), 6); }
  };
  if (noRpm) row(0, 'THROTTLE', fmt(Math.round(ctl.thr * 100)) + '%', ctl.thr, '#4da3ff');
  else row(0, 'THROTTLE · RPM', fmt(Math.round(o.rpm / 10) * 10), ctl.thr, '#4da3ff');
  row(1, 'FLAPS', fmt(o.flaps) + '° (' + AC.FLAPS[ctl.flaps] + '°)', o.flaps / 30, '#ddd');
  const yy = y + 2 * (h / 5); row(2, 'TRIM (T/O = green)', trimTxt(), null);
  g.fillStyle = '#333'; g.fillRect(x, yy + 18, w, 6); g.fillStyle = '#2ad14e'; g.fillRect(x + w * (TO_TRIM[0] + 1) / 2, yy + 18, w * (TO_TRIM[1] - TO_TRIM[0]) / 2, 6); g.fillStyle = '#fff'; g.fillRect(x + w * (ctl.trim + 1) / 2 - 2, yy + 15, 4, 12);
  row(3, 'WIND', windFromText(), null);
  row(4, 'FUEL L / R', 'FULL / FULL', 1, '#2ad14e');
}

function tach(x, y, r, rpm) {
  bezel(x, y, r); const A = (v) => (clamp(v, 0, 3500) / 3500) * Math.PI * 1.5 - Math.PI * 0.75;
  arc(x, y, r * 0.83, A(2100), A(2700), '#2ad14e', r * 0.07); arc(x, y, r * 0.83, A(2690), A(2730), '#ff2a1a', r * 0.12);
  ticks(x, y, r, 35, -Math.PI * 0.75, Math.PI * 0.75, 5, (i) => i % 10 === 0 ? String(i) : null);
  pg.fillStyle = '#aaa'; pg.font = `700 ${Math.round(r * 0.12)}px system-ui`; pg.textAlign = 'center'; pg.fillText('RPM', x, y - r * 0.3); pg.fillText('x100', x, y + r * 0.36);
  needle(x, y, A(rpm), r * 0.82, r * 0.05, '#fff');
}
function engineMini(x, y, w, h, o) {
  const g = pg, run = ctl.engine ? 1 : 0, rows = [['OIL TEMP', run ? 0.55 : 0.1], ['OIL PRESS', run ? clamp(0.35 + (o.rpm || 0) / 6000, 0, 0.85) : 0], ['FUEL L', 1], ['FUEL R', 1]];
  g.fillStyle = '#16181b'; g.fillRect(x, y, w, h);
  rows.forEach(([k, v], i) => { const yy = y + 6 + i * (h - 8) / 4; g.fillStyle = '#9aa6b4'; g.font = `700 ${Math.round(clamp(w / 11, 8, 11))}px system-ui`; g.textAlign = 'left'; g.fillText(k, x + 5, yy + 9); g.fillStyle = '#333'; g.fillRect(x + 5, yy + 13, w - 10, 5); g.fillStyle = '#2ad14e'; g.fillRect(x + 5, yy + 13, (w - 10) * v, 5); });
}
function levers(x, y, w, h) {       // throttle (light knob, easy to see on the dark panel) and mixture (red knob): pushed in = full
  const g = pg, lv = (cx, frac, col, lab) => {
    g.fillStyle = '#111'; g.fillRect(cx - 3, y + 14, 6, h - 30);
    const ky = y + 14 + (1 - frac) * (h - 44); g.fillStyle = col; g.beginPath(); g.arc(cx, ky + 7, Math.min(11, w * 0.18), 0, 7); g.fill();
    g.fillStyle = '#9aa6b4'; g.font = '700 10px system-ui'; g.textAlign = 'center'; g.fillText(w < 90 ? lab.slice(0, 3) : lab, cx, y + h - 2);
  };
  lv(x + w * 0.25, ctl.thr, '#e8e8e8', 'THROTTLE'); lv(x + w * 0.75, ctl.engine || S.crank > 0 ? 1 : 0, '#d0242c', 'MIXTURE');
}

// ---------- VOCAB: gauge names, what they mean, and a 10-question gauge test (f7) ----------
// Rory: "for the flight simulator, have reading all the different gauges so that when I'm looking at them, they know
// what they mean. Let's do a vocabulary button so that everything's labeled when you press it, and then press it again
// to shut it off. And for the flight simulator, a vocabulary test."
// VOCAB button (or G): a yellow name tag on every gauge and control; tap a gauge to see what it means and its parts.
// TAKE THE GAUGE TEST: pauses the sim, 10 multiple-choice questions above the panel (the gauge asked about gets a
// thick yellow ring), right / wrong with the reason, score X / 10 and the missed ones. It never costs points.
const VOC = { on: false, hits: [], ring: null, test: null };
const GAUGE = {
  asi: { name: 'AIRSPEED INDICATOR', tag: 'AIRSPEED\nINDICATOR', what: 'How fast the plane moves through the AIR, in knots (kt).', parts: 'White arc (40 to 85 kt) = the speeds where you may use the flaps. Green arc (48 to 127 kt) = normal flying. Yellow arc (127 to 163 kt) = caution: only in smooth air. Red line (163 kt) = never go faster.' },
  att: { name: 'ATTITUDE INDICATOR', tag: 'ATTITUDE\nINDICATOR', what: 'Also called the artificial horizon. It shows the nose up or down (pitch) and the wings tipped (bank) compared with the horizon.', parts: 'Blue = sky, brown = ground. The orange wings in the middle are YOUR plane. The marks round the top are bank angles: 10, 20, 30, 45 and 60 degrees.' },
  alt: { name: 'ALTIMETER', tag: 'ALTIMETER', what: 'How high you are, in feet. Here it shows feet above the airport.', parts: 'Long needle = hundreds of feet. Short needle = thousands of feet. Long needle on 5 and the short one between 1 and 2 = 1500 ft.' },
  tc: { name: 'TURN COORDINATOR', tag: 'TURN\nCOORDINATOR', what: 'How fast you are turning, and if the turn is balanced (coordinated).', parts: 'Little plane wing on the L or R mark = a standard-rate turn: a full circle in 2 minutes. The black BALL should stay in the middle: ball to the right = press right rudder ("step on the ball").' },
  hdg: { name: 'HEADING INDICATOR', tag: 'HEADING\nINDICATOR', what: 'Which way the nose points (the heading), like a compass.', parts: 'N = 360, E = 090, S = 180, W = 270. The numbers are tens of degrees: 3 = 030, 33 = 330. The light-blue arrow shows where the wind blows.' },
  vsi: { name: 'VERTICAL SPEED INDICATOR', tag: 'VERTICAL SPEED\nINDICATOR', what: 'How fast you are climbing or going down, in feet per minute.', parts: 'The numbers are hundreds of feet per minute. Needle above 0 = climbing; needle on 5 below 0 = going down 500 ft every minute.' },
  tach: { name: 'TACHOMETER', tag: 'TACHOMETER', what: 'How fast the engine turns, in RPM (turns every minute).', parts: 'The numbers are hundreds: 23 = 2300 RPM. Green arc (2100 to 2700) = normal. Red line = the most the engine may turn.' },
  eng: { name: 'ENGINE GAUGES', tag: 'ENGINE\nGAUGES', what: 'Small gauges that show the engine is healthy and how much fuel you have.', parts: 'OIL TEMP = how hot the oil is. OIL PRESS = oil pressure (no pressure = stop the engine). FUEL L and FUEL R = fuel in the left and right wing tanks.' },
  thr: { name: 'THROTTLE', tag: 'THROTTLE', what: 'Engine power. Push it in for more power, pull it out for less.', parts: 'Keys ↑ / ↓ (game controller: right stick up / down, or RT / LT). All the way out = idle.' },
  mix: { name: 'MIXTURE', tag: 'MIXTURE', what: 'The red knob: how much fuel mixes with the air going into the engine.', parts: 'In (rich) for take-off and landing. Pulled ALL the way out = no fuel: the engine stops. That is how a pilot shuts the engine off.' },
  flaps: { name: 'FLAPS', tag: 'FLAPS', what: 'Panels on the back of the wing that come down so you can fly slower and land steeper.', parts: '0°, 10°, 20° or 30°. Use them only when the airspeed needle is in the WHITE arc.' },
  trim: { name: 'TRIM', tag: 'TRIM', what: 'Takes the pressure off the stick, so the nose stays where you set it without holding the stick.', parts: 'T/O (the green band) = the take-off setting. ▲ = nose up, ▼ = nose down.' },
  wind: { name: 'WIND', tag: 'WIND', what: 'Which way the wind comes FROM and how strong it is, in knots.', parts: '"From 270 at 10 kt" = the wind blows from the west at 10 knots. Pilots take off and land INTO the wind.' },
};
function vHit(k, x, y, r) { VOC.hits.push({ k, x: x - r, y: y - r, w: r * 2, h: r * 2, cx: x, cy: y, r, c: true }); }
function vHitR(k, x, y, w, h) { VOC.hits.push({ k, x, y, w, h, cx: x + w / 2, cy: y + h / 2, r: Math.max(w, h) / 2 }); }
function vocDraw() {        // after drawPanel: the name tags (VOCAB on) and the test ring
  const g = pg;
  if (VOC.on && !VOC.test) for (const h of VOC.hits) {
    const lines = GAUGE[h.k].tag.split('\n'), fs = Math.round(clamp(h.r * 0.2, 9, 14));
    g.font = `900 ${fs}px system-ui`; const tw = Math.max(...lines.map(l => g.measureText(l).width)) + 8, th = lines.length * (fs + 2) + 4;
    const round = h.c, ty = round ? h.cy - h.r * 0.62 - th / 2 : h.y + 1 + (h.k === 'mix' ? th + 3 : 0), tx = clamp(round || h.k === 'thr' || h.k === 'mix' || h.k === 'eng' ? h.cx - tw / 2 : h.x + h.w * 0.45, 1, pcv.width / (pcv.dpr || 1) - tw - 1);
    g.fillStyle = 'rgba(255,216,74,.95)'; g.beginPath(); g.roundRect ? g.roundRect(tx, ty, tw, th, 4) : g.rect(tx, ty, tw, th); g.fill();
    g.strokeStyle = '#000'; g.lineWidth = 1; g.stroke();
    g.fillStyle = '#111'; g.textAlign = 'center'; g.textBaseline = 'top'; lines.forEach((l, i) => g.fillText(l, tx + tw / 2, ty + 3 + i * (fs + 2))); g.textBaseline = 'alphabetic';
  }
  const rk = VOC.ring || (VOC.sel && VOC.on ? VOC.sel : null);
  if (rk) { const h = VOC.hits.find(x => x.k === rk); if (h) { g.strokeStyle = '#ffd84a'; g.lineWidth = 6; g.beginPath(); if (h.c) g.arc(h.cx, h.cy, h.r * 1.12, 0, 7); else g.rect(h.x - 4, h.y - 3, h.w + 8, h.h + 6); g.stroke(); } }
}
function vocSet(on) {
  VOC.on = on; VOC.sel = null; const b = $('vocBtn'); if (b) { b.textContent = on ? 'VOCAB: ON' : 'VOCAB: OFF'; b.classList.toggle('on', on); }
  $('vocBox').hidden = !on; $('vocInfo').innerHTML = '';
  if (on) say('VOCAB: tap any gauge to see what it means. Press VOCAB (G) again to hide the names.', 3);
}
function vocInfo(k) {
  const G = GAUGE[k]; VOC.sel = k;
  $('vocInfo').innerHTML = `<b>${G.name}</b><br>${G.what}<br><span style="color:#cfe0f4">${padify(G.parts)}</span>`;
}
function vocTap(e) {
  if (!VOC.on || VOC.test) return;
  const r = pcv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  let best = null, bd = 1e9;
  for (const h of VOC.hits) { if (x < h.x - 6 || x > h.x + h.w + 6 || y < h.y - 6 || y > h.y + h.h + 6) continue; const d = Math.hypot(x - h.cx, y - h.cy); if (d < bd) { bd = d; best = h; } }
  if (best) vocInfo(best.k);
}
// ---- the gauge test ----
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const PARTQ = [
  { k: 'asi', q: 'On the AIRSPEED INDICATOR, what does the RED LINE mean?', a: 'Never go faster than this speed (163 kt)', w: ['The stall speed', 'The best speed for landing', 'The speed for take-off'], why: 'The red line (163 kt) is the never-exceed speed.' },
  { k: 'asi', q: 'On the AIRSPEED INDICATOR, what does the GREEN arc mean?', a: 'Normal flying speeds (48 to 127 kt)', w: ['Speeds where you may use the flaps', 'Caution: smooth air only', 'Never go this fast'], why: 'Green arc = the normal operating range, 48 to 127 kt.' },
  { k: 'asi', q: 'On the AIRSPEED INDICATOR, what does the WHITE arc mean?', a: 'Speeds where you may use the flaps (40 to 85 kt)', w: ['Normal flying speeds', 'Caution: smooth air only', 'Speeds on the ground'], why: 'White arc = the flap range, 40 to 85 kt.' },
  { k: 'asi', q: 'On the AIRSPEED INDICATOR, what does the YELLOW arc mean?', a: 'Caution: fly this fast only in smooth air', w: ['Normal flying speeds', 'Speeds where you may use the flaps', 'The engine is too hot'], why: 'Yellow arc (127 to 163 kt) = caution range: smooth air only.' },
  { k: 'tc', q: 'The BALL in the turn coordinator is to the RIGHT. What do you do?', a: 'Press the RIGHT rudder ("step on the ball")', w: ['Press the LEFT rudder', 'Pull back on the stick', 'Add power'], why: '"Step on the ball": ball to the right = right rudder until it is back in the middle.' },
  { k: 'hdg', q: 'The HEADING INDICATOR shows 27 at the top. Which way are you flying?', a: 'West (270°)', w: ['North-east (027°)', 'South (180°)', 'East (090°)'], why: 'The numbers are tens of degrees: 27 = 270° = west.' },
  { k: 'vsi', q: 'The VERTICAL SPEED needle points to 5 BELOW the 0. What is the plane doing?', a: 'Going down 500 feet every minute', w: ['Climbing 500 feet every minute', 'Flying at 500 feet', 'Flying at 5 knots'], why: 'The numbers are hundreds of feet per minute; below 0 = going down.' },
  { k: 'alt', q: 'On the ALTIMETER the long needle is on 5 and the short needle is between 1 and 2. How high are you?', a: '1500 feet', w: ['150 feet', '5100 feet', '15 000 feet'], why: 'Short needle = thousands (1), long needle = hundreds (5): 1500 ft.' },
  { k: 'tach', q: 'The TACHOMETER needle points to 23. What is the engine doing?', a: 'Turning 2300 times a minute (2300 RPM)', w: ['Turning 23 times a minute', 'Using 23 litres of fuel', 'Flying at 23 knots'], why: 'The tachometer numbers are hundreds: 23 = 2300 RPM.' },
  { k: 'mix', q: 'What happens when you pull the red MIXTURE knob all the way out?', a: 'The engine stops (no fuel)', w: ['The engine gets more power', 'The flaps come down', 'The landing light turns on'], why: 'Mixture all the way out = no fuel to the engine: that is how a pilot shuts it off.' },
  { k: 'att', q: 'On the ATTITUDE INDICATOR, what does the BLUE part show?', a: 'The sky', w: ['Water below you', 'The ground', 'The cloud layer'], why: 'Blue = sky, brown = ground.' },
  { k: 'asi', q: 'What do KNOTS measure on the airspeed indicator?', a: 'Speed', w: ['Height', 'Engine turns', 'Fuel'], why: 'A knot is a speed: one nautical mile per hour (about 1.85 km/h).' },
  { k: 'wind', q: 'The WIND reads "from 270 at 10 kt". Where does the wind come from?', a: 'From the west', w: ['From the east', 'Toward the west', 'From the north'], why: 'Wind is always given as the direction it comes FROM: 270 = west.' },
  { k: 'flaps', q: 'When may you put the FLAPS down?', a: 'Only when the airspeed is in the WHITE arc', w: ['Any time', 'Only above 127 kt', 'Only on the ground'], why: 'Flaps are for slow flight: only in the white arc (40 to 85 kt).' },
  { k: 'trim', q: 'The TRIM pointer is in the green T/O band. What does that mean?', a: 'It is set for take-off', w: ['The engine is too hot', 'The flaps are up', 'You are going too fast'], why: 'T/O = take-off: the trim setting for the take-off run and climb.' },
];
const SHOWQ = [
  ['how fast the plane moves through the air', 'asi'], ['the nose up or down and the wings tipped, against the horizon', 'att'], ['how high the plane is', 'alt'],
  ['which way the nose points (like a compass)', 'hdg'], ['how fast you climb or go down', 'vsi'], ['how fast the engine turns', 'tach'], ['if your turn is balanced (the ball)', 'tc'],
];
function testMake() {
  const have = [...new Set(VOC.hits.map(h => h.k))], names = Object.keys(GAUGE);
  const pickNames = (k) => shuffle([GAUGE[k].name, ...shuffle(names.filter(x => x !== k)).slice(0, 3).map(x => GAUGE[x].name)]);
  const qs = [];
  for (const k of shuffle(have.slice()).slice(0, 4)) qs.push({ k, q: 'What is this called? (circled in yellow)', a: GAUGE[k].name, ch: pickNames(k), why: GAUGE[k].name + ': ' + GAUGE[k].what });
  for (const [t, k] of shuffle(SHOWQ.slice()).slice(0, 2)) qs.push({ k: null, show: k, q: `Which instrument shows ${t}?`, a: GAUGE[k].name, ch: pickNames(k), why: GAUGE[k].name + ': ' + GAUGE[k].what });
  for (const p of shuffle(PARTQ.slice()).slice(0, 10 - qs.length)) qs.push({ k: p.k, q: p.q, a: p.a, ch: shuffle([p.a, ...p.w]), why: p.why });
  return shuffle(qs);
}
function testStart() {
  VOC.test = { qs: testMake(), i: 0, right: 0, missed: [], wasPaused: S.paused };
  S.paused = true; $('vocBox').hidden = true; $('testCard').hidden = false; testShow();
}
function testShow() {
  const T = VOC.test, Q = T.qs[T.i];
  VOC.ring = Q.k && VOC.hits.some(h => h.k === Q.k) ? Q.k : null;
  $('testHead').textContent = `Gauge test · question ${T.i + 1} of ${T.qs.length} · score ${T.right}`;
  $('testQ').textContent = Q.q; $('testWhy').innerHTML = ''; $('testNext').hidden = true;
  const box = $('testBtns'); box.innerHTML = '';
  Q.ch.forEach((c) => { const b = document.createElement('button'); b.textContent = c; b.onclick = () => testAnswer(c, b); box.appendChild(b); });
  const f = box.querySelector('button'); if (f) f.focus({ preventScroll: true });
}
function testAnswer(c, btn) {
  const T = VOC.test, Q = T.qs[T.i]; if ($('testNext').hidden === false) return;
  const ok = c === Q.a; if (ok) T.right++; else T.missed.push(Q);
  for (const b of $('testBtns').querySelectorAll('button')) { b.disabled = true; if (b.textContent === Q.a) b.classList.add('right'); }
  if (!ok) btn.classList.add('wrong');
  if (Q.show && VOC.hits.some(h => h.k === Q.show)) VOC.ring = Q.show;   // show where that instrument is
  $('testWhy').innerHTML = `<b style="color:${ok ? '#4dff66' : '#ff8a7a'}">${ok ? 'Right!' : 'Not quite.'}</b> ${padify(Q.why)}`;
  $('testHead').textContent = `Gauge test · question ${T.i + 1} of ${T.qs.length} · score ${T.right}`;
  const n = $('testNext'); n.hidden = false; n.textContent = T.i + 1 < T.qs.length ? 'NEXT ▶' : 'SEE MY SCORE'; n.focus({ preventScroll: true });
}
function testNext() {
  const T = VOC.test; T.i++;
  if (T.i < T.qs.length) return testShow();
  VOC.ring = null;
  $('testHead').textContent = 'Gauge test · done';
  $('testQ').innerHTML = `Your score: <b style="font-size:22px;color:${T.right >= 8 ? '#4dff66' : T.right >= 6 ? '#ffd84a' : '#ff8a7a'}">${T.right} / ${T.qs.length}</b>`;
  $('testBtns').innerHTML = ''; $('testNext').hidden = true;
  $('testWhy').innerHTML = T.missed.length ? '<b>Look at these again:</b><ol style="margin:4px 0 0 18px;padding:0">' + T.missed.map(q => `<li>${q.q.replace(' (circled in yellow)', '')} <b>${q.a}</b></li>`).join('') + '</ol>' : 'All right. Well done!';
  const box = $('testBtns');
  const again = document.createElement('button'); again.className = 'go'; again.textContent = 'TRY AGAIN'; again.onclick = () => testStart(); box.appendChild(again);
  const close = document.createElement('button'); close.textContent = 'CLOSE'; close.onclick = () => testClose(); box.appendChild(close);
  again.focus({ preventScroll: true });
}
function testClose() {
  if (!VOC.test) return; const T = VOC.test; VOC.test = null; VOC.ring = null;
  $('testCard').hidden = true; S.paused = !!T.wasPaused; $('vocBox').hidden = !VOC.on;
}

// ---------- settings panel, lesson menu, start card ----------
const KEYS = [
  ['W', 'Push the stick forward: nose DOWN'], ['S', 'Pull the stick back: nose UP'],
  ['A / D (alone)', 'RUDDER: yaw left / right. On the ground it steers the nose wheel.'],
  ['A+W, D+W, A+S, D+S', 'ROLL and TURN that way: ailerons + rudder together (two control surfaces). A+S / D+S also pull back a little, which holds your height in the turn.'],
  ['Shift + A / D', 'Ailerons only (for the wing-low crosswind method)'],
  ['↑ / ↓', 'Throttle: more / less power'], ['SPACE', 'Brakes on the ground (and throttle to idle)'],
  ['F / R', 'Flaps down / up one step (0°, 10°, 20°, 30°)'], ['Q / E', 'Trim: nose down / nose up'], ['Num 8 / Num 2', 'Trim (number pad): nose down / nose up'], ['Num 4 / Num 6', 'Rudder trim left / right (stops a slow yaw hands-off)'], ['Num 5', 'Trim back to the middle (pitch and rudder)'],
  ['K', 'SEATBELT and shoulder harness (before the engine starts!)'], ['L', 'Landing light'], ['Enter', 'Start the engine'],
  ['V', 'Cockpit view / chase view'], ['Z / C', 'Look left / right (or drag on the view; double-click to look ahead)'],
  ['X', 'Windscreen wiper (just for fun: a real Cessna has none)'], ['P', 'Pause'], ['M', 'Mistakes list'], ['G', 'VOCAB: names on every gauge (tap one to see what it means) and the gauge test'], ['H', 'CONTROLS help (keys and game controller)'], ['Esc', 'Settings'],
];
function keysHTML() { return '<table>' + KEYS.map(([k, v]) => `<tr><td>${k.split(/(\s\/\s|,\s|\+)/).map(p => /^(\s\/\s|,\s|\+)$/.test(p) ? p : `<kbd>${p}</kbd>`).join('')}</td><td>${v}</td></tr>`).join('') + '</table>'; }
function openSettings() { $('setPanel').hidden = false; $('setBtn').classList.add('on'); S.wasPaused = S.paused; S.paused = true; }
function closeSettings() { $('setPanel').hidden = true; $('setBtn').classList.remove('on'); S.paused = !!S.wasPaused; }
function openList() { fillList($('mlistOl')); $('mlistSum').textContent = `${MISTAKES.length} mistake${MISTAKES.length === 1 ? '' : 's'} so far · Points: ${MISTAKES.length ? '−' + MISTAKES.length : 0}`; $('mlistCard').hidden = false; }
function setupUI() {
  for (const [id, k] of [['sPadLook', 'padlook'], ['sDiff', 'diff'], ['sMode', 'mode'], ['sWind', 'wind'], ['sXside', 'xside'], ['sCloud', 'cloud'], ['sVis', 'vis'], ['sRain', 'rain'], ['sWiper', 'wiper'], ['sSkin', 'skin'], ['sSound', 'sound'], ['sTouch', 'touch'], ['sAutoTrim', 'autotrim'], ['sPad', 'pad'], ['sPadInv', 'padinv'], ['sPadRud', 'padrud'], ['sPadThr', 'padthr']]) {
    const el = $(id); el.value = SET[k];
    el.onchange = () => {
      SET[k] = el.value; saveSet();
      if (k === 'wind' || k === 'xside') { setWind(); if (lesson === 'crosswind' || lesson === 'taxi') { /* the windsock answer changes */ } }
      if (['cloud', 'vis', 'rain', 'wiper'].includes(k)) applyWeather();
      if (k === 'skin') setSkin();
      if (k === 'touch') { setupTouch(); resize(); }
      if (k === 'diff') { plane.opt.learner = learner(); plane.opt.pfactor = learner() ? 0.4 : 1; buildGuide(); }
      if (k === 'sound' && SET.sound === 'off' && AU.ctx) { AU.eng.gain.value = 0; AU.horn.gain.value = 0; }
    };
  }
  $('setHelp').innerHTML = '<b>Keys</b>' + keysHTML() + '<p><b>Air rules used here</b> (simplified): left-hand circuit at 1000 ft above the airport; at least 1000 ft over the town; seatbelt and harness before the engine starts; landing light on in the circuit; give way to planes on final; keep above the stall speed; stay on the runway and taxiway. Sources: <a href="https://laws-lois.justice.gc.ca/eng/regulations/SOR-96-433/section-602.96.html" target="_blank" rel="noreferrer">CARs 602.96</a>, <a href="https://laws-lois.justice.gc.ca/eng/regulations/SOR-96-433/section-602.14.html" target="_blank" rel="noreferrer">CARs 602.14</a>, <a href="https://laws-lois.justice.gc.ca/eng/regulations/SOR-96-433/section-605.27.html" target="_blank" rel="noreferrer">CARs 605.27</a>, <a href="https://tc.canada.ca/en/aviation/publications/aviation-safety-letter/issue-3-2024/back-circuit-changes-tc-aim" target="_blank" rel="noreferrer">Transport Canada: Back into the Circuit</a>.</p><p>The altimeter shows feet above the airport (the airport is at 0 ft here). Learner: the bank stops near 50°, the wing is kept just short of the stall (except in the stall lesson), gusts are softer, the trim sets itself for level cruise when the power is about 2300 RPM and you let go (AUTO-TRIM), and a pink guide line shows the circuit and the glide slope.</p>';
  $('keysTable').innerHTML = keysHTML().replace(/^<table>|<\/table>$/g, '');
  const sel = $('lessonSel');
  for (const l of LESSONS) { const op = document.createElement('option'); op.value = l.id; op.textContent = (l.n ? l.n + '. ' : '') + l.name; sel.appendChild(op); }
  sel.onchange = () => { startLesson(sel.value); buildGuide(); sel.blur(); };
  const lb = $('lessonBtns');
  for (const l of LESSONS) { const b = document.createElement('button'); b.textContent = (l.n ? l.n + '. ' : '') + l.name; b.dataset.id = l.id; b.onclick = () => { lesson = l.id; markLesson(); }; lb.appendChild(b); }
  const markLesson = () => { lb.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.id === lesson)); $('lessonInfo').textContent = LES[lesson].info; };
  markLesson();
  $('goBtn').onclick = () => { $('startCard').hidden = true; startAudio(); startLesson(lesson); buildGuide(); };
  $('setBtn').onclick = () => ($('setPanel').hidden ? openSettings() : closeSettings());
  $('viewBtn').onclick = toggleView; $('mistBtn').onclick = openList;
  $('resetBtn').onclick = () => { startLesson(lesson); buildGuide(); };
  $('mlistClose').onclick = () => { $('mlistCard').hidden = true; }; $('mlistRestart').onclick = () => { $('mlistCard').hidden = true; startLesson(lesson); };
  $('againBtn').onclick = () => startLesson(lesson);
  $('nextBtn').onclick = () => { const i = LESSONS.findIndex(l => l.id === lesson); startLesson(LESSONS[i + 1].id); buildGuide(); };
  $('freeBtn').onclick = () => { $('doneCard').hidden = true; lesson = 'free'; MS.steps = buildSteps('free'); MS.done = false; enterStep(0); $('lessonSel').value = 'free'; };
  $('crashReset').onclick = () => { startLesson(lesson); buildGuide(); };          // START OVER: the full pre-flight checklist
  $('crashTry').onclick = () => tryAgain();                                        // TRY AGAIN: back to the start, engine running
  $('ctlBtn').onclick = () => ($('ctlCard').hidden ? openControls() : closeControls()); $('ctlClose').onclick = () => closeControls();
  $('ctlSet').onclick = () => { closeControls(); openSettings(); }; $('ctlMist').onclick = () => { closeControls(); openList(); };
  $('ctlKeys').innerHTML = keysHTML().replace(/^<table>|<\/table>$/g, '');
  $('padRecentre').onclick = () => padRecentre();
  $('vocBtn').onclick = () => { vocSet(!VOC.on); $('vocBtn').blur(); }; $('vocTestBtn').onclick = () => testStart(); $('vocClose').onclick = () => vocSet(false);
  $('testNext').onclick = () => testNext(); $('testQuit').onclick = () => testClose();
  pcv.addEventListener('pointerdown', vocTap);
  $('checkGo').onclick = () => startEngine(); $('checkHide').onclick = () => { $('checkCard').hidden = true; };
  $('beltLamp').onclick = toggleBelt; $('lightLamp').onclick = toggleLight; $('engLamp').onclick = () => (S.started ? startEngine() : showChecklist());
  $('wiperLamp').onclick = () => { S.wiper = !S.wiper; updLamps(); };
  document.addEventListener('pointerdown', (e) => { if (!$('setPanel').hidden && !$('setPanel').contains(e.target) && e.target !== $('setBtn')) closeSettings(); });
  $('viewBtn').textContent = viewMode === 'cockpit' ? 'VIEW: COCKPIT' : 'VIEW: CHASE'; document.body.classList.toggle('chase', viewMode === 'chase');
}

// ---------- cruise auto-trim (Learner) ----------
// Rory: "when I take my fingers off the keys you'd think it would level out and not climb".
// Like a real 172 the plane flies back to the speed it is TRIMMED for: with the take-off trim
// (about 70 kt) and cruise power it climbs. In Learner, once the power is back to cruise
// (about 2100-2450 RPM) and the stick is let go, the trim winds itself slowly toward level
// flight (about 105 kt at 2300 RPM), like an instructor trimming for you. Full power: no help,
// so the plane climbs at the trimmed speed. Settings -> AUTO-TRIM turns it off.
const CT = { trimT: -99, hands: 0, told: false, hintT: 0 };
function cruiseTrim(dt) {
  const o = plane.out;
  const handsOff = Math.abs(ctl.elev) < 0.02 && !keys.has('KeyW') && !keys.has('KeyS') && !(touch.on && touch.y);
  CT.hands = handsOff ? CT.hands + dt : 0;
  // hint: full power left on after the climb
  if (!o.onGround && o.aglFt > 850 && ctl.thr > 0.97 && Math.abs(o.vsFpm) > 300 && ['takeoff', 'circuit', 'xc', 'free'].includes(lesson) && (CT.hintT -= dt) <= 0) {
    CT.hintT = 12; say('Reduce power to ~2300 RPM (↓) to level off. Full power = climb.', 4);
  }
  if (!learner() || SET.autotrim === 'off' || o.onGround || o.aglFt < 300 || plane.flapPos > 1 || o.stallWarn) return;
  if (o.rpm < 2100 || o.rpm > 2450 || ctl.thr > 0.97 || CT.hands < 1.5 || simT - CT.trimT < 4 || Math.abs(o.bank) > 0.35) return;
  const before = ctl.trim;
  ctl.trim = clamp(ctl.trim + clamp(-o.vsFpm * 0.0002, -0.04, 0.04) * dt, -0.45, 0.6);
  if (!CT.told && Math.abs(ctl.trim - before) > 1e-4 && Math.abs(o.vsFpm) > 150) { CT.told = true; say('Auto-trim: setting the trim for level cruise (Learner).', 3); }
}

// ---------- the main loop ----------
const DT = 1 / 240;
let acc = 0, last = performance.now(), simT = 0;
function simStep(dt) {
  if (S.paused || !$('startCard').hidden && !S.auto) return;
  simT += dt;
  if (S.auto) S.auto(plane.out, ctl, simT); else { readControls(dt); cruiseTrim(dt); }
  if (S.crank > 0) { S.crank -= dt; if (S.crank <= 0) { ctl.engine = true; updLamps(); say('Engine running.'); } }
  plane.wind.copy(windNow(simT));
  acc += dt;
  while (acc >= DT) { plane.step(DT, ctl); if (!plane.crashed) W.hitObstacle(plane.pos.x, plane.pos.y - 1.0, plane.pos.z) && plane.crash('The plane hit a building.'); acc -= DT; }
  if (S.crank > 0) plane.out.rpm = 300 + Math.random() * 200;
  aiStep(dt);
  rules(dt);
  lessonTick(dt);
  hapticsTick(dt);
  // turn rate for the turn coordinator (deg/s, + = right)
  const wy = new THREE.Vector3().copy(plane.w).applyQuaternion(plane.q).y;
  turnRate += (-wy * 57.3 - turnRate) * Math.min(1, dt * 5);
  if (tipT > 0 && (tipT -= dt) <= 0) $('tip').hidden = true;
  if (msgT > 0 && (msgT -= dt) <= 0) $('msg').hidden = true;
  if (radioT > 0 && (radioT -= dt) <= 0) $('radio').hidden = true;
}
function render(dt) {
  placeCamera(dt);
  animate(model, { elev: ctl.elev, ail: ctl.ail, rud: ctl.rud, flaps: plane.flapPos, rpm: plane.out.rpm || 0, light: S.light }, dt);
  world.updateSocks(plane.wind, simT); world.updatePapi(camera.position);
  const cd = cloudDepth(camera.position); $('whiteout').style.opacity = Math.min(0.97, cd);
  rainTick(dt, camera.position);
  $('stallLamp').classList.toggle('on', !!plane.out.stallWarn);
  if (touch.on && touch.knob) touch.knob.style.bottom = `calc(${ctl.thr * 100}% - ${ctl.thr * 26}px)`;
  renderer.render(scene, camera);
  drawPanel(); vocDraw();
  soundTick();
}
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  padPoll(dt); simStep(dt); render(dt);
  requestAnimationFrame(frame);
}

// ---------- test hook (autopilot bots in Playwright use this) ----------
window.SKY = {
  plane, ctl, S, MS, MISTAKES, keys, WIND, SET, W, AC, look, ai,
  start: (id, opts = {}) => { Object.assign(SET, opts); setWind(); applyWeather(); setSkin(); $('startCard').hidden = true; startLesson(id); buildGuide(); },
  tiltInput: (v) => { TILT.ext = v ? { roll: clamp(+v.roll || 0, -1, 1), pitch: clamp(+v.pitch || 0, -1, 1) } : null; },
  PAD, CAL, padOn, tryAgain, openControls, closeControls, padify,
  press, keyAction, startEngine, toggleBelt, toggleLight, toggleView, setView: (v) => { if (viewMode !== v) toggleView(); }, checkCtl, renderChecklist,
  advance(sec, fn) { const old = S.auto, p = S.paused; S.paused = false; S.auto = fn || null; const n = Math.round(sec * 60); for (let i = 0; i < n; i++) simStep(1 / 60); S.auto = old; S.paused = p; return this.state(); },
  advanceKeys(sec) { const p = S.paused; S.paused = false; const n = Math.round(sec * 60); for (let i = 0; i < n; i++) simStep(1 / 60); S.paused = p; return this.state(); },
  hold: (on) => { S.paused = !!on; },
  aiStart: () => aiStart(), VOC, vocSet, testStart, testClose, hideCards: () => { for (const id of ['checkCard', 'qCard', 'doneCard', 'crashCard', 'startCard', 'ctlCard']) $(id).hidden = true; },
  render: () => render(1 / 60),
  state: () => { const o = plane.out; return { t: +simT.toFixed(2), kias: +fmt(o.kias, 1), altFt: +fmt(o.altFt, 0), aglFt: +fmt(o.aglFt, 0), hdg: +fmt(o.hdg, 1), bank: +fmt(o.bank * 57.3, 1), pitch: +fmt(o.pitch * 57.3, 1), slip: +fmt(o.ball, 2), beta: +fmt(o.beta * 57.3, 1), alpha: +fmt(o.alpha * 57.3, 1), vs: +fmt(o.vsFpm, 0), onGround: !!o.onGround, stallWarn: !!o.stallWarn, stalled: !!o.stalled, x: +fmt(plane.pos.x, 1), z: +fmt(plane.pos.z, 1), rpm: +fmt(o.rpm, 0), step: MS.step, done: MS.done, crashed: plane.crashed || null, mistakes: MISTAKES.map(m => m.title) }; },
};

// ---------- go ----------
setupUI(); setupTouch(); setupTilt(); setupVibration(); setSkin(); setWind(); applyWeather(); resize();
startLesson(lesson); buildGuide(); padLabels();
$('startCard').hidden = Q.get('skipstart') === '1';
if (!$('startCard').hidden) { $('goal').hidden = true; $('checkCard').hidden = true; }
requestAnimationFrame(frame);
