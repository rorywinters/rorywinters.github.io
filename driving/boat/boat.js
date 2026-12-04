// ==========================================================
//  BOAT READY - SMALL PLEASURE BOAT SIMULATOR - V6  (script #6, build bt-6 Dec 4 2026: every lesson starts with the engine off, arrows for the checklist and START, laptops get a key note; build bt-5, Dec 4 2026: phone controls, labels, PRACTICE / TEST)
//  V5 Rory (Dec 4 2026, phone sideways, Lesson 7): "there's a whole bunch of markers that are all jumbled together"
//  -> VOCAB labels are pushed apart every frame, with leader lines (labels.js). "the controls for the boat don't
//  respond fast enough. They should be way more responsive. You can still have a dead spot where the phone is kind
//  of vertical and stopping" -> turn-to-steer reads the phone straight (no 0.12 s smoothing), small dead zones,
//  full turn at 25 deg (setting), quicker wheel and quicker turning. "A lot of the controls are not necessary if
//  you're using a phone to control it" -> once the phone is zeroed, the STEER pad, 0, WHEEL, TURN TO STEER and the
//  FWD / N / REV slider hide (re-zero and the phone settings are under the gear button). "put little arrows over
//  things that I'm supposed to be aware of with a little label ... a training thing where things are more kind of
//  labeled ... when you're ready to do your test, you could have the labels hidden" -> PRACTICE mode labels buoys,
//  the yellow marker, the dock and other boats on the water (LABELS button); TEST mode hides labels and VOCAB.
//  V4 Rory: "you got to put more stuff in the water. There's got to be people swimming. You got to have people
//  canoeing, kayaking, other boats coming and going ... take points off if you're ... I think you're supposed to
//  pass to the right of another boat coming on, and I think you have to slow down when there's canoes."
//  -> traffic.js (swimmers, canoes, kayaks, powerboats, a sailboat, a head-on boat in Lessons 3 and 7). Serious
//  mistakes now cost more than 1 point (swimmers -3, head-on wrong side -2, not giving way -2). RULES button + card.
//  V3 (bt-3): faster boat, 40-50 m hills and cliffs, taller islands, rippled water
//  Rory: "start with a small pleasure boat, 2 seats or 4 seats, steering wheel, and the controls should be fairly
//  basic ... a lake and a simple dock ... go out around some islands, have some water hazards."
//  Study companion for the Pleasure Craft Operator Card (Transport Canada Safe Boating Guide, TP 511E).
//  A 5.2 m four-seat runabout with an outboard. Lessons: pre-departure check and leaving the dock, throttle and
//  steering, islands and hazards, buoys and the Kilvert channel, rules of the road, docking, lake tour.
//  Every mistake is -1 point with a message, and the lesson carries on (same as Road Ready).
//  Test hook: window.BT
// ==========================================================
import * as THREE from 'three';
import { buildLake, buoyFace, DOCK, SHOALS, KEEP_OUT } from './lake.js?v=3';
import { createTraffic } from './traffic.js?v=1';
import { makeLabelLayer } from './labels.js?v=1';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const KMH = 3.6;
const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));

// ---------- renderer / scene ----------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
$('view').append(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9cc8e8);
scene.fog = new THREE.Fog(0x9cc8e8, 400, 2600);
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 5000);
scene.add(new THREE.HemisphereLight(0xdfefff, 0x445533, 1.1));
const sun = new THREE.DirectionalLight(0xffffff, 1.4); sun.position.set(-300, 500, 200); scene.add(sun);
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

const W = buildLake(scene);

// ---------- boat models ----------
function shapeMesh(pts, depth, mats, y) {
  const sh = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], -p[1])));
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false });
  g.rotateX(-Math.PI / 2); g.translate(0, y, 0);
  return new THREE.Mesh(g, mats);
}
const HULL = [[-1.05, 2.6], [1.05, 2.6], [1.05, 0.2], [0.92, -1.3], [0.55, -2.2], [0, -2.65], [-0.55, -2.2], [-0.92, -1.3], [-1.05, 0.2]];
function inset(p, k) { return p.map(q => [q[0] * k, q[1] * (k + (1 - k) * 0.4)]); }
function person(vest) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.62, 10), new THREE.MeshLambertMaterial({ color: vest ? 0xf26b12 : 0x3b82f6 }));
  body.position.y = 0.31; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), new THREE.MeshLambertMaterial({ color: 0xe0b48c })); head.position.y = 0.76; g.add(head);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.135, 12, 6, 0, 6.3, 0, 1.4), new THREE.MeshLambertMaterial({ color: 0x1f2937 })); cap.position.y = 0.78; g.add(cap);
  g.userData.body = body; return g;
}
function makeBoat(color, crew) {
  const g = new THREE.Group();
  const white = new THREE.MeshLambertMaterial({ color: 0xf5f5f2 }), floor = new THREE.MeshLambertMaterial({ color: 0xd8cdb5 });
  const stripe = new THREE.MeshLambertMaterial({ color });
  g.add(shapeMesh(HULL, 0.95, [floor, white], -0.45));
  // coloured stripe along the hull side
  const st = shapeMesh(inset(HULL, 1.012), 0.16, [stripe, stripe], 0.12); g.add(st);
  // gunwale wall (open cockpit)
  const rim = new THREE.Shape(HULL.map(p => new THREE.Vector2(p[0], -p[1])));
  rim.holes.push(new THREE.Path(inset(HULL, 0.88).reverse().map(p => new THREE.Vector2(p[0], -p[1]))));
  const rg = new THREE.ExtrudeGeometry(rim, { depth: 0.34, bevelEnabled: false }); rg.rotateX(-Math.PI / 2); rg.translate(0, 0.5, 0);
  g.add(new THREE.Mesh(rg, white));
  // bow deck
  g.add(shapeMesh([[-0.92, -1.3], [0.92, -1.3], [0.55, -2.2], [0, -2.65], [-0.55, -2.2]], 0.06, [white, white], 0.82));
  // windshield
  const glass = new THREE.MeshPhongMaterial({ color: 0x9fd3ff, transparent: true, opacity: 0.35, shininess: 90, side: THREE.DoubleSide });
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.42), glass); ws.position.set(0, 1.04, -1.28); ws.rotation.x = -0.45; g.add(ws);
  // console with steering wheel (starboard side)
  const con = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.55, 0.5), new THREE.MeshLambertMaterial({ color: 0xe9e9e4 })); con.position.set(0.52, 0.78, -0.98); g.add(con);
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.04, 0.3), new THREE.MeshLambertMaterial({ color: 0x222222 })); dash.position.set(0.52, 1.07, -0.95); dash.rotation.x = -0.4; g.add(dash);
  const wheel = new THREE.Group();
  const rimW = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.022, 8, 24), new THREE.MeshLambertMaterial({ color: 0x111111 })); wheel.add(rimW);
  const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.025, 0.02), new THREE.MeshLambertMaterial({ color: 0x333333 })); wheel.add(spoke);
  const spoke2 = spoke.clone(); spoke2.rotation.z = Math.PI / 2; wheel.add(spoke2);
  wheel.position.set(0.52, 1.08, -0.68); wheel.rotation.x = -0.55; g.add(wheel);
  // throttle / shift lever on the console's right side
  const lever = new THREE.Group(); const lv = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.26, 0.04), new THREE.MeshLambertMaterial({ color: 0x333333 })); lv.position.y = 0.13; lever.add(lv);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), new THREE.MeshLambertMaterial({ color: 0x111111 })); knob.position.y = 0.27; lever.add(knob);
  lever.position.set(0.86, 0.85, -0.86); g.add(lever);
  // seats: driver, passenger, rear bench
  const seatM = new THREE.MeshLambertMaterial({ color: 0x5b6b7d });
  const seat = (x, z, w) => { const s = new THREE.Group(); const a = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, 0.5), seatM); a.position.y = 0.72; s.add(a); const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.5, 0.1), seatM); b.position.set(0, 0.95, 0.24); s.add(b); s.position.set(x, 0, z); g.add(s); };
  seat(0.52, -0.2, 0.55); seat(-0.52, -0.2, 0.55); seat(0, 1.85, 1.8);
  // outboard motor
  const mot = new THREE.Group();
  const cowl = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.62), new THREE.MeshLambertMaterial({ color: 0x1a1a1a })); cowl.position.set(0, 0.95, 0.2); mot.add(cowl);
  const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.1, 0.22), new THREE.MeshLambertMaterial({ color: 0x2a2a2a })); leg.position.set(0, 0.15, 0.25); mot.add(leg);
  const prop = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 3), new THREE.MeshLambertMaterial({ color: 0x777777 })); prop.rotation.x = Math.PI / 2; prop.position.set(0, -0.32, 0.42); mot.add(prop);
  mot.position.set(0, 0, 2.6); g.add(mot);
  // navigation lights: red port, green starboard (bow), white stern light
  const lr = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2a2a })); lr.position.set(-0.3, 0.92, -2.2); g.add(lr);
  const lg = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0x22ff55 })); lg.position.set(0.3, 0.92, -2.2); g.add(lg);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.0, 6), new THREE.MeshLambertMaterial({ color: 0xdddddd })); pole.position.set(-0.8, 1.35, 2.35); g.add(pole);
  const lw = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); lw.position.set(-0.8, 1.88, 2.35); g.add(lw);
  // crew
  const people = [];
  if (crew) {
    [[0.52, -0.15], [-0.52, -0.15], [-0.45, 1.8], [0.45, 1.8]].slice(0, crew).forEach((p, i) => { const pp = person(true); pp.position.set(p[0], 0.62, p[1]); g.add(pp); people.push(pp); if (i === 0) pp.visible = false; });
  }
  const inner = new THREE.Group(); inner.add(g);
  inner.userData = { wheel, motor: mot, lever, people };
  return inner;
}
function makeCanoe() {
  const g = new THREE.Group();
  const pts = []; for (let i = 0; i <= 16; i++) { const t = i / 16, z = -2.5 + 5 * t; pts.push([0.42 * Math.sin(Math.PI * t), z]); }
  const full = pts.concat(pts.slice(1, -1).reverse().map(p => [-p[0], p[1]]));
  g.add(shapeMesh(full, 0.45, [new THREE.MeshLambertMaterial({ color: 0x3b2716 }), new THREE.MeshLambertMaterial({ color: 0xb4532a })], -0.15));
  [-1, 1].forEach(s => { const p = person(true); p.position.set(0, 0.05, s * 1.5); p.scale.setScalar(0.9); g.add(p); });
  return g;
}

// ---------- player state ----------
const P = { x: 0, z: 0, h: 0, u: 0, v: 0, r: 0, lever: 0, wheel: 0, engine: false, crash: 0, pitch: 0, roll: 0, bob: 0,
  lanyard: true, pfd: true, check: {}, dist: 0, revDist: 0, turnAcc: 0, lastH: 0 };
const boat = makeBoat(0x1d4ed8, 4); scene.add(boat);
const U = boat.userData;
const crumbs = [];

// ---------- settings ----------
const SET = (() => { let s = {}; try { s = JSON.parse(localStorage.getItem('btSet') || '{}') || {}; } catch (e) {} return { view: s.view === 'helm' ? 'helm' : 'chase', zoom: ['close', 'normal', 'far', 'vfar'].includes(s.zoom) ? s.zoom : 'normal',
  mode: s.mode === 'test' ? 'test' : 'practice', labels: s.labels !== false, steerFull: [18, 25, 35, 45].includes(s.steerFull) ? s.steerFull : 25 }; })();   // bt-5: PRACTICE / TEST, LABELS, phone full turn
function saveSet() { try { localStorage.setItem('btSet', JSON.stringify(SET)); } catch (e) {} }
const ZOOM = { close: [8, 3.2], normal: [12, 4.4], far: [19, 6.5], vfar: [32, 11] };

// ---------- input ----------
const keys = {};
let look = 0, lookT = 0, lookTarget = 0, lastArrow = { k: '', t: 0 };
addEventListener('keydown', e => {
  if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(k)) e.preventDefault();
  if (keys[k]) return; keys[k] = true;
  if (k === 'ArrowLeft' || k === 'ArrowRight') {
    const now = performance.now(), dbl = lastArrow.k === k && now - lastArrow.t < 450; lastArrow = { k, t: now };
    lookTarget = (k === 'ArrowLeft' ? -1 : 1) * (dbl ? 2.2 : 1.05); lookT = dbl ? 1.9 : 1.2;
  }
  if (k === 'ArrowUp') { lookTarget = 0; lookT = 0; }
  if (k === 'ArrowDown') { lookTarget = Math.PI; lookT = 1.6; }
  if (k === 'k' || k === 'Enter') toggleEngine();
  if (k === 'n' || k === ' ') goNeutral();
  if (k === 'h') horn(true);
  if (k === 'c') toggleView();
  if (k === 'b') toggleVocab();
  if (k === 'm') showMistakes();
  if (k === 'r') $('rulesCard').hidden = !$('rulesCard').hidden;
});
addEventListener('keyup', e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; keys[k] = false; if (k === 'h') horn(false); });
let leverHold = 0;
function goNeutral() {   // bt-5: with the phone driving the throttle, NEUTRAL holds until the phone is back at level
  P.lever = 0; leverHold = 0.4;
  if (tiltOn()) { PH.nLock = true; say('NEUTRAL: bring the phone back to level to drive again', 2); }
}
// touch steering pad
const T = { steer: 0, held: false };
(function () {
  const pad = $('steerPad'), knob = $('steerKnob'); if (!pad) return;
  let id = null;
  function set(e) { const r = pad.getBoundingClientRect(); T.steer = clamp(((e.clientX - r.left) / r.width - 0.5) * 2.2, -1, 1); knob.style.left = `calc(${(T.steer + 1) * 50}% - 27px)`; }
  pad.addEventListener('pointerdown', e => { id = e.pointerId; pad.setPointerCapture(id); T.held = true; set(e); });
  pad.addEventListener('pointermove', e => { if (e.pointerId === id) set(e); });
  const up = e => { if (e.pointerId !== id) return; id = null; T.held = false; T.steer = 0; knob.style.left = 'calc(50% - 27px)'; };
  pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up);
})();
if (matchMedia('(pointer: coarse)').matches || /[?&]pd=1\b/.test(location.search)) document.body.classList.add('touch');
// bt-2 (Rory, Dec 3 2026): "turns the wrong way when you tilt the phone" -> starts SWAPPED, same as the dirt bike
try { if (window.PhoneDrive) PhoneDrive.init({ mode: 'twoway', fwdLabel: '▲ FWD', revLabel: 'REV ▼', knob: ['FWD', 'REV', 'N'], turnSwap: true }); } catch (e) {}
// Dec 4 2026 (Rory): flashing yellow START STEPS arrows (/assets/startsteps.js, loaded by phonedrive.js): 0 first, then these in order.
// bt-6 (Rory, Dec 4 2026: "a little yellow arrow will point to what needs to be pressed in the order that it needs to be
// pressed for the simulators to start"): Lesson 1 also walks through the pre-departure checklist (arrow inside the card),
// and every lesson now starts with the engine off (quick START with the arrow; the 0 and settings are kept).
(window.StartStepsQ = window.StartStepsQ || []).push({ steps: [
  { id: 'ck', over: true, el: () => document.querySelector('#checkBox .ck:not(.on)'), need: () => !!(L.def && L.def.start.fresh && !checklistDone()),
    text: 'Tap each item on the <b>pre-departure check</b> when it\'s done.' },
  { id: 'ckdone', over: true, el: '#ckDone', need: () => !$('checkCard').hidden && checklistDone(), text: 'All checked. Tap <b>DONE</b>.' },
  { id: 'start', el: '#startT', need: () => !P.engine, text: 'Lever in neutral, then tap <b>START</b> to start the engine.',
    key: 'Press <kbd>K</kbd> to <b>START</b> the engine (lever in neutral).', keyEl: '#eng' }] });
// ---------- bt-5: the phone as the controller ----------
// Rory (Dec 4 2026): "the controls for the boat don't respond fast enough. They should be way more responsive.
// You can still have a dead spot where the phone is kind of vertical and stopping."
// Reads the phone's angle straight from the sensor (Tilt's own 0.12 s smoothing made it feel slow), with only a
// very light 0.03 s filter, a 3 deg dead zone for steering and a 5 deg dead zone for the throttle around the zeroed position.
const PH = { zeroed: false, r: 0, p: 0, init: false, nLock: false, flip: null, flipT: 0, neutral: null };
const STEER_DZ = 3, THR_DZ = 5, THR_FWD_FULL = 13, THR_REV_FULL = 16;   // degrees past the dead zone for full throttle
function tiltOn() { try { return !!(window.Tilt && Tilt.read().on); } catch (e) { return false; } }
function phoneLive() { return tiltOn() && PH.zeroed; }          // the phone is the controller: extra buttons hide
try {
  if (window.Tilt) {
    Tilt.on('enabled', () => { PH.zeroed = false; PH.neutral = null; PH.init = false; });   // same as phonedrive.js: zero again after turning it on
    Tilt.on('disabled', () => { PH.zeroed = false; PH.init = false; });
    Tilt.on('settings', () => { PH.neutral = null; PH.init = false; });
  }
} catch (e) {}
document.addEventListener('click', e => { if (e.target && e.target.closest && e.target.closest('#pdZero')) PH.zeroed = true; }, true);
function wrapD(d) { while (d > 180) d -= 360; while (d < -180) d += 360; return d; }
function phoneFlip() {          // TURN TO STEER DIRECTION (saved by phonedrive.js for this page; the boat starts SWAPPED)
  const now = performance.now(); if (PH.flip !== null && now - PH.flipT < 1000) return PH.flip;
  PH.flipT = now; let f;
  try { const s = JSON.parse(localStorage.getItem('lsPhoneDrive') || '{}'); f = s.flip && s.flip[location.pathname.replace(/index\.html$/, '')]; } catch (e) {}
  PH.flip = f === undefined ? true : !!f; return PH.flip;
}
function phoneInput(dt) {       // -> null, or { steer -1..1, thr -1..1 } from the phone
  let o; try { o = window.Tilt && Tilt.read(); } catch (e) { return null; }
  if (!o || !o.on) return null;
  if (!PH.neutral) { const st = Tilt.settings(); PH.neutral = st.calib || { pitch: ((Tilt.POSES || {})[st.pose] || { pitch: 45 }).pitch, roll: 0 }; }
  const n = PH.neutral, r = wrapD(o.raw.roll - n.roll), p = wrapD(n.pitch - o.raw.pitch);
  if (!PH.init) { PH.r = r; PH.p = p; PH.init = true; }
  const k = Math.min(1, dt / 0.03); PH.r += (r - PH.r) * k; PH.p += (p - PH.p) * k;
  const m = Math.abs(PH.r);
  const steer = m <= STEER_DZ ? 0 : (phoneFlip() ? -1 : 1) * Math.sign(PH.r) * Math.min(1, (m - STEER_DZ) / Math.max(5, SET.steerFull - STEER_DZ));
  const pp = PH.p * (window.__tiltFwdSign === -1 ? -1 : 1), mp = Math.abs(pp);   // TILT GAS direction setting (phonedrive.js)
  const thr = mp <= THR_DZ ? 0 : Math.sign(pp) * Math.min(1, (mp - THR_DZ) / (pp > 0 ? THR_FWD_FULL : THR_REV_FULL));
  if (PH.nLock && thr === 0) PH.nLock = false;          // NEUTRAL button: stays in neutral until the phone is back at level
  return { steer, thr: PH.nLock ? 0 : thr };
}
function pad() { const gp = navigator.getGamepads ? [...navigator.getGamepads()].find(g => g && g.connected) : null; return gp || null; }
let gpPrev = {};

// ---------- audio ----------
let AC = null, eng = null, hornNode = null;
function audio() {
  if (AC) return; try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  const o = AC.createOscillator(), o2 = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain();
  o.type = 'sawtooth'; o2.type = 'square'; f.type = 'lowpass'; f.frequency.value = 420; g.gain.value = 0;
  o.connect(f); o2.connect(f); f.connect(g); g.connect(AC.destination); o.start(); o2.start();
  eng = { o, o2, g, f };
}
addEventListener('pointerdown', audio, { once: false }); addEventListener('keydown', audio);
function horn(on) {
  audio(); if (!AC) return;
  if (on && !hornNode) { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'square'; o.frequency.value = 410; g.gain.value = 0.12; o.connect(g); g.connect(AC.destination); o.start(); hornNode = { o, g }; $('hornT') && $('hornT').classList.add('held'); }
  if (!on && hornNode) { hornNode.o.stop(); hornNode = null; $('hornT') && $('hornT').classList.remove('held'); }
}
function beep(f, d) { audio(); if (!AC) return; const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; g.gain.value = 0.08; o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + d); }

// ---------- UI helpers ----------
let points = 0; const mistakes = []; const cool = {};
function say(t, s) { const m = $('msg'); m.innerHTML = t; m.hidden = false; clearTimeout(say.t); say.t = setTimeout(() => m.hidden = true, (s || 2.5) * 1000); }
function tip(title, body, good, img) {
  const t = $('tip'); t.className = good ? 'good' : ''; t.innerHTML = (img ? `<img src="${img}" alt="">` : '') + `<div class="tt">${title}</div>${body}`; t.hidden = false;
  clearTimeout(tip.t); tip.t = setTimeout(() => t.hidden = true, 9000);
}
function mistake(key, title, body, cd, pts) {
  const now = L.t; pts = pts || 1;
  if (cool[key] && now < cool[key]) return false;
  cool[key] = now + (cd || 8);
  points -= pts; mistakes.push({ title: title + (pts > 1 ? ` (−${pts})` : ''), body, lesson: L.def ? L.def.n : 0 });
  $('ptsChip').textContent = 'Points: ' + points; $('ptsChip').classList.add('bad');
  $('mistBtn').innerHTML = `✗<span class="lg"> MISTAKES</span> (${mistakes.length})`;
  const m = $('minus'); m.textContent = '−' + pts; m.style.opacity = 1; setTimeout(() => m.style.opacity = 0, pts > 1 ? 1500 : 900);
  tip('−' + pts + ' · ' + title, body); beep(220, 0.25);
  return true;
}
function showMistakes() {
  const box = $('mistBox');
  box.innerHTML = '<h2>Mistakes (' + mistakes.length + ')</h2>' + (mistakes.length ? '<ol>' + mistakes.map(m => `<li><b>${m.title}</b><small>${m.body}</small></li>`).join('') + '</ol>' : '<p>None so far. Nice boating.</p>') +
    '<div class="row"><button id="mClose" class="go">BACK TO THE BOAT</button><button id="mRestart">RESTART LESSON</button></div>';
  $('mistCard').hidden = false;
  $('mClose').onclick = () => $('mistCard').hidden = true;
  $('mRestart').onclick = () => { $('mistCard').hidden = true; startLesson(L.idx); };
}

// ---------- lessons ----------
// waypoint types: check (pre-departure checklist), start (engine on), reach, stop, reverse, circle, enc (meet another boat), dock
const LESSONS = [
  { n: 1, title: 'Pre-departure check and leaving the dock', short: 'PFDs, kill switch lanyard, safety kit, start up, idle out of the no-wake zone',
    start: { x: DOCK.slipX, z: DOCK.slipZ, h: Math.PI, engine: false, fresh: true },
    steps: [
      { t: 'check', text: 'Do your <b>pre-departure check</b>. Tap each item on the checklist.' },
      { t: 'start', text: 'Lever in <b>neutral</b>, then <b>START</b> the engine (K).' },
      { t: 'reach', x: -300, z: -800, r: 14, text: 'Idle slowly out of the landing. <b>No wake, 10 km/h max</b> until you pass the two white control buoys.' },
      { t: 'reach', x: -300, z: -700, r: 16, text: 'Past the control buoys. Speed up a little and head to the yellow marker.' },
      { t: 'stop', x: -300, z: -660, r: 18, text: 'Come to a <b>stop</b> beside the yellow marker: lever to <b>neutral</b> (N).' }
    ] },
  { n: 2, title: 'Throttle and steering', short: 'Forward, neutral, reverse. Turn through markers, stop on a mark, back up, full circle',
    start: { x: -300, z: -700, h: Math.PI, engine: true },
    steps: [
      { t: 'reach', x: -200, z: -600, r: 14, text: 'Gentle throttle. Steer to the yellow marker. <b>A boat steers from the back</b>: the stern swings out.' },
      { t: 'reach', x: -330, z: -520, r: 14, text: 'Turn to the next marker.' },
      { t: 'reach', x: -180, z: -460, r: 14, text: 'And the next one.' },
      { t: 'stop', x: -260, z: -560, r: 15, text: 'Stop on the marker. A boat has <b>no brakes</b>: ease off early, or use a little reverse.' },
      { t: 'reverse', dist: 15, text: 'Shift to <b>reverse</b> (S below neutral) and back up 15 m. Look behind you first (↓).' },
      { t: 'circle', text: 'Shift to forward and make one <b>full circle</b>. Watch how wide it is at different speeds.' }
    ] },
  { n: 3, title: 'Islands and hazards', short: 'Read the water: hazard buoys, shoals, depth, 30 m from shore',
    start: { x: -300, z: -700, h: Math.PI, engine: true },
    steps: [
      { t: 'reach', x: -290, z: -420, r: 18, text: 'Head south between <b>Big Island</b> and <b>Gull Rock</b>. Watch the depth on your dash.' },
      { t: 'reach', x: -330, z: 60, r: 20, text: 'Keep going south. The white buoys with an orange diamond mark <b>rocks</b>: stay well clear.' },
      { t: 'reach', x: -660, z: 170, r: 20, text: 'Turn west, between Big Island and Bear Island.' },
      { t: 'reach', x: -960, z: 180, r: 20, text: 'Pass south of Cedar Island. Within <b>30 m of shore, 10 km/h max</b>.' },
      { t: 'reach', x: -1060, z: -160, r: 20, text: 'Turn north, west of Cedar Island.' },
      { t: 'reach', x: -820, z: -650, r: 20, text: 'North past the shoal. The orange keep-out buoys mark the <b>Rushing River dam</b>: stay out.' },
      { t: 'reach', x: -300, z: -700, r: 18, text: 'Back to the yellow marker off the landing.' }
    ] },
  { n: 4, title: 'Buoys: the channel to Kilvert Lake', short: 'Red right returning, port and starboard buoys, control buoys, speed in the channel',
    start: { x: 860, z: -190, h: Math.PI / 2 + 0.25, engine: true },
    steps: [
      { t: 'reach', x: 960, z: -100, r: 16, text: 'Head to the channel. The <b>white buoy with an orange circle</b> means 10 km/h from here.' },
      { t: 'reach', x: 1600, z: -100, r: 20, text: 'Through the channel into Kilvert Lake. Going in counts as <b>upstream</b>: keep the <b>red</b> buoys on your <b>right</b>, green on your left.' },
      { t: 'reach', x: 1700, z: -300, r: 24, text: 'You\'re in Kilvert Lake. Loop around to the marker.' },
      { t: 'reach', x: 1600, z: -100, r: 20, text: 'Come back to the channel mouth. Heading out is <b>downstream</b>: now red is on your <b>left</b>.' },
      { t: 'reach', x: 920, z: -100, r: 18, text: 'Back out through the channel, still 10 km/h.' }
    ] },
  { n: 5, title: 'Rules of the road', short: 'Head-on, crossing, a canoe, overtaking: who gives way',
    start: { x: -250, z: 620, h: Math.PI / 2, engine: true },
    steps: [
      { t: 'enc', kind: 'headon', x: 760, z: 520, text: 'A boat is coming straight at you. <b>Head-on: both boats turn right (starboard)</b> and pass left side to left side.' },
      { t: 'reach', x: 760, z: 520, r: 26, text: 'Carry on to the marker, then turn around.' },
      { t: 'enc', kind: 'cross', x: -200, z: 640, text: 'A boat is crossing from your <b>right (starboard)</b>. It has the right of way. <b>Give way</b>: slow down or turn right and pass behind it.' },
      { t: 'enc', kind: 'canoe', x: -200, z: 640, text: 'A canoe ahead. <b>Power gives way to paddle.</b> Slow right down so your wake doesn\'t swamp it, and give it room.' },
      { t: 'reach', x: -200, z: 640, r: 26, text: 'On to the marker, then turn around.' },
      { t: 'enc', kind: 'overtake', x: 760, z: 520, text: 'You\'re catching a slower boat. <b>The boat overtaking keeps clear.</b> Pass with lots of room.' }
    ] },
  { n: 6, title: 'Docking', short: 'Come back to the landing slowly and tie up against the green bumper',
    start: { x: -300, z: -700, h: 0, engine: true, wind: 0.22 },
    steps: [
      { t: 'reach', x: -300, z: -800, r: 14, text: 'Head for the landing. <b>10 km/h max</b> once you pass the control buoys.' },
      { t: 'dock', text: 'Dock on the <b>green bumper</b> (east side of the dock). Come in slow at a gentle angle, shift to neutral, drift alongside. The wind pushes you toward the dock.' }
    ] },
  { n: 7, title: 'Lake tour (timed)', short: 'Dock to Kilvert Lake and back with every rule scored',
    start: { x: DOCK.slipX, z: DOCK.slipZ, h: Math.PI, engine: true, timed: true },
    steps: [
      { t: 'reach', x: -300, z: -760, r: 18, text: 'Idle out of the landing (10 km/h).' },
      { t: 'reach', x: 380, z: -640, r: 24, text: 'Head east along the north shore.' },
      { t: 'reach', x: 850, z: -420, r: 24, text: 'Southeast, past Loon Island.' },
      { t: 'reach', x: 960, z: -100, r: 18, text: 'To the Kilvert channel. Slow to 10 km/h at the control buoys.' },
      { t: 'reach', x: 1600, z: -100, r: 20, text: 'Through the channel: going in, <b>red on your right</b>.' },
      { t: 'reach', x: 1700, z: -300, r: 24, text: 'To the marker in Kilvert Lake, then turn back.' },
      { t: 'reach', x: 1600, z: -100, r: 20, text: 'Back to the channel mouth.' },
      { t: 'reach', x: 920, z: -100, r: 18, text: 'Out through the channel: going out, <b>red on your left</b>.' },
      { t: 'reach', x: 850, z: -420, r: 24, text: 'Back past Loon Island.' },
      { t: 'reach', x: 380, z: -640, r: 24, text: 'Back along the north shore.' },
      { t: 'reach', x: -300, z: -800, r: 14, text: 'Into the landing at 10 km/h.' },
      { t: 'dock', text: 'Dock on the green bumper.' }
    ] }
];
const L = { idx: 0, def: null, step: 0, t: 0, done: false, stepT: 0, enc: null, running: false, wind: 0, buoySeen: {} };

// target marker
const marker = new THREE.Group();
(function () {
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.7, 16, 12), new THREE.MeshLambertMaterial({ color: 0xffd400 })); ball.position.y = 0.4; marker.add(ball);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 60, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe14a, transparent: true, opacity: 0.18, depthWrite: false })); beam.position.y = 30; marker.add(beam);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.1, 40), new THREE.MeshBasicMaterial({ color: 0xffd400, transparent: true, opacity: 0.7, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.06; marker.add(ring);
  marker.userData.ring = ring; scene.add(marker);
})();

function stepDef() { return L.def && L.def.steps[L.step]; }
function startLesson(i) {
  L.idx = i; L.def = LESSONS[i]; L.step = 0; L.t = 0; L.stepT = 0; L.done = false; L.running = true; L.buoySeen = {}; L.enc && removeEnc(); L.enc = null;
  const s = L.def.start;
  // bt-6: every lesson starts with the engine off (start steps arrows); the lesson waits until it runs (L.wait)
  Object.assign(P, { x: s.x, z: s.z, h: s.h, u: 0, v: 0, r: 0, lever: 0, wheel: 0, engine: false, crash: 0, dist: 0, revDist: 0, turnAcc: 0, lastH: s.h });
  P.lanyard = !s.fresh; P.pfd = !s.fresh; P.check = {}; if (!s.fresh) CHECK.forEach(c => P.check[c.id] = true);
  L.wind = s.wind || 0; crumbs.length = 0; TR.reset(); points = 0; mistakes.length = 0; for (const k in cool) delete cool[k];
  $('ptsChip').textContent = 'Points: 0'; $('ptsChip').classList.remove('bad'); $('mistBtn').innerHTML = '✗<span class="lg"> MISTAKES</span> (0)';
  $('lessonSel').value = String(i); $('startCard').hidden = true; $('doneCard').hidden = true; $('tip').hidden = true;
  L.wait = !!s.engine;
  updateCrew(); stepBegin();
  if (window.StartSteps) window.StartSteps.rearm();
  try { history.replaceState(null, '', location.pathname + '?lesson=' + (i + 1)); } catch (e) {}
}
function stepBegin() {
  const st = stepDef(); L.stepT = 0; P.revDist = 0; P.turnAcc = 0;
  if (!st) return finish();
  $('goal').innerHTML = `<b>${SET.mode === 'test' ? 'TEST · ' : ''}Lesson ${L.def.n} · step ${L.step + 1} of ${L.def.steps.length}</b> ${L.wait ? '<b>START</b> the engine first (lever in neutral). Then: ' : ''}${st.text}`; $('goal').hidden = false;
  if (st.t === 'check') openChecklist();
  if (st.t === 'enc') { removeEnc(); L.enc = { kind: st.kind, armed: false, done: false }; }
  if (st.t === 'dock') { marker.visible = true; marker.position.set(DOCK.slipX, 0, DOCK.slipZ); }
  else if (st.x !== undefined) { marker.visible = true; marker.position.set(st.x, 0, st.z); marker.userData.ring.scale.setScalar(st.r || 14); }
  else marker.visible = false;
}
function nextStep(msg) { if (msg) say(msg, 1.6); beep(880, 0.12); L.step++; stepBegin(); }
function finish() {
  L.done = true; L.running = false; marker.visible = false; $('goal').hidden = true; removeEnc();
  const t = L.t, mm = Math.floor(t / 60), ss = Math.floor(t % 60);
  const pass = mistakes.length <= 3;
  $('doneBox').innerHTML = `<h2>${pass ? '✔ Lesson ' + L.def.n + ' complete' : 'Lesson ' + L.def.n + ' finished'}</h2>
    <p><b>${L.def.title}</b>${L.def.start.timed ? ` · time <b>${mm}:${String(ss).padStart(2, '0')}</b>` : ''}</p>
    <p>Mistakes: <b>${mistakes.length}</b> (points ${points}). ${pass ? 'Good boating.' : 'Try it again with 3 mistakes or fewer.'}</p>
    ${mistakes.length ? '<div class="mlist"><ol>' + mistakes.map(m => `<li><b>${m.title}</b><small>${m.body}</small></li>`).join('') + '</ol></div>' : ''}
    <div class="row">${L.idx < LESSONS.length - 1 ? '<button class="go" id="dNext">NEXT LESSON →</button>' : ''}<button id="dAgain">TRY AGAIN</button><button id="dMenu">ALL LESSONS</button></div>`;
  $('doneCard').hidden = false;
  if ($('dNext')) $('dNext').onclick = () => startLesson(L.idx + 1);
  $('dAgain').onclick = () => startLesson(L.idx); $('dMenu').onclick = () => { $('doneCard').hidden = true; $('startCard').hidden = false; };
}

// ---------- pre-departure checklist ----------
const CHECK = [
  { id: 'pfd', t: 'Lifejacket or PFD for everyone aboard', s: 'One that fits each person (4 of you). Put them on.' },
  { id: 'lanyard', t: 'Kill switch lanyard clipped to the driver', s: 'If you fall out, the engine stops. No lanyard, no start.' },
  { id: 'kit', t: 'Safety kit aboard', s: 'Buoyant heaving line (15 m), bailer, horn or whistle, watertight flashlight, paddle or anchor.' },
  { id: 'wx', t: 'Checked the weather forecast', s: 'Thunderstorms build fast. Head for shore if the sky darkens.' },
  { id: 'plan', t: 'Told someone your trip plan', s: 'Where you\'re going and when you\'ll be back (a sail plan).' },
  { id: 'pcoc', t: 'Proof of competency and boat licence aboard', s: 'Your Pleasure Craft Operator Card (or rental checklist) and ID.' }
];
function openChecklist() {
  const box = $('checkBox');
  box.innerHTML = '<h2>Pre-departure check</h2><p>Tap each item when it\'s done.</p>' + CHECK.map(c => `<button class="ck${P.check[c.id] ? ' on' : ''}" data-id="${c.id}"><span>${P.check[c.id] ? '☑' : '☐'}</span><b>${c.t}</b><small>${c.s}</small></button>`).join('') +
    '<div class="row"><button class="go" id="ckDone">DONE</button></div>';
  $('checkCard').hidden = false;
  box.querySelectorAll('.ck').forEach(b => b.onclick = () => { const id = b.dataset.id; P.check[id] = !P.check[id]; if (id === 'pfd') P.pfd = !!P.check.pfd; if (id === 'lanyard') P.lanyard = !!P.check.lanyard; updateCrew(); openChecklist(); });
  $('ckDone').onclick = () => { $('checkCard').hidden = true; };
}
function checklistDone() { return CHECK.every(c => P.check[c.id]); }
function updateCrew() {
  U.people.forEach(p => p.userData.body.material.color.setHex(P.pfd ? 0xf26b12 : 0x3b82f6));
  $('pfdChip').classList.toggle('bad', !P.pfd); $('lanChip').classList.toggle('bad', !P.lanyard);
  $('pfdChip').textContent = P.pfd ? 'PFDs ON' : 'NO PFDs'; $('lanChip').textContent = P.lanyard ? 'LANYARD ✓' : 'NO LANYARD';
}
function toggleEngine() {
  audio();
  if (P.engine) { P.engine = false; say('Engine off', 1.2); return; }
  if (!P.lanyard) { say('The engine won\'t start: clip on the <b>kill switch lanyard</b> first.', 3); return; }
  if (Math.abs(P.lever) > 0.05) { say('Shift to <b>neutral</b> before you start the engine.', 2.5); return; }
  if (L.def && L.def.start.fresh && !checklistDone()) mistake('ckStart', 'Started before the pre-departure check', 'Finish the checklist (PFDs on, safety kit, weather, trip plan) before you start the engine.', 999);
  P.engine = true; beep(140, 0.4); say('Engine running', 1.2);
}
$('startT') && ($('startT').onclick = toggleEngine);

// ---------- other boats (encounters) ----------
const ai = [];
function addAI(kind, x, z, h, u) {
  const mesh = kind === 'canoe' ? makeCanoe() : makeBoat(kind === 'cross' ? 0xdc2626 : kind === 'overtake' ? 0x16a34a : 0xf59e0b, 2);
  if (kind !== 'canoe') { mesh.userData.people[0].visible = true; }
  scene.add(mesh); const a = { kind, mesh, x, z, h, u, turn: 0 }; ai.push(a); return a;
}
function removeEnc() { ai.splice(0).forEach(a => scene.remove(a.mesh)); }
function fwd(h) { return [Math.sin(h), -Math.cos(h)]; }
function right(h) { return [Math.cos(h), Math.sin(h)]; }
function spawnEnc(kind) {
  removeEnc();
  const f = fwd(P.h), r = right(P.h), sp = Math.max(4, Math.abs(P.u));
  const E = { kind, done: false, min: 1e9, t: 0, judged: false, armed: true };
  if (kind === 'headon') E.a = addAI(kind, P.x + f[0] * 380, P.z + f[1] * 380, P.h + Math.PI, 7);
  if (kind === 'cross') {
    // come in from the right, as far out as the water allows (no driving through islands)
    let k = 1; for (const t of [1, 0.8, 0.65, 0.5]) { k = t; let ok = true; for (let q = 0; q <= 1; q += 0.05) { const x = P.x + f[0] * 230 * t + r[0] * 210 * t * q, z = P.z + f[1] * 230 * t + r[1] * 210 * t * q; if (W.isLand(x, z) || W.shoal(x, z)) { ok = false; break; } } if (ok) break; }
    const tt = 230 * k / sp; E.a = addAI(kind, P.x + f[0] * 230 * k + r[0] * 210 * k, P.z + f[1] * 230 * k + r[1] * 210 * k, P.h - Math.PI / 2, clamp(210 * k / tt, 4, 11));
  }
  if (kind === 'canoe') E.a = addAI(kind, P.x + f[0] * 260 + r[0] * 24, P.z + f[1] * 260 + r[1] * 24, P.h + 0.3, 0.8);
  if (kind === 'overtake') E.a = addAI(kind, P.x + f[0] * 170, P.z + f[1] * 170, P.h, 3.8);
  E.prevLat = null; L.enc = E;
}
function updEnc(dt) {
  let E = L.enc; if (!E) return;
  if (!E.armed) {   // wait until you're moving toward the marker before the other boat shows up
    const st = stepDef(), want = Math.atan2(st.x - P.x, -(st.z - P.z));
    if (Math.abs(wrapA(want - P.h)) < 0.45 && P.u > 1.2) spawnEnc(E.kind);
    return;
  }
  E = L.enc; E.t += dt;
  const a = E.a, dx = a.x - P.x, dz = a.z - P.z, d = Math.hypot(dx, dz);
  const pf = fwd(P.h), pr = right(P.h);
  if (d < E.min) E.min = d;
  if (d < 6.5 && P.crash <= 0) { mistake('aiHit', 'Collision with another boat', 'Keep a proper lookout and keep well clear of other boats.', 6); crash(); }
  if (E.kind === 'headon') {
    if (d < 190 && a.turn < 0.5) { a.turn += 0.3 * dt; a.h += 0.3 * dt; }    // the other boat turns to ITS starboard, as the rules say
    if (!E.judged && E.min < 140 && d > E.min + 3) {
      E.judged = true;
      const side = dx * pr[0] + dz * pr[1];
      if (side > 0) mistake('headon', 'Head-on: passed on the wrong side', 'Meeting head-on, both boats turn right (starboard) and pass port to port (left side to left side).', 30);
      else if (E.min < 12) mistake('close', 'Passed too close', 'Leave plenty of room when you meet another boat.', 30);
      else tip('✔ Head-on done right', 'You turned to starboard and passed port to port.', true);
    }
    if (E.judged && d > 160) E.done = true;
  }
  if (E.kind === 'cross') {
    const af = fwd(a.h), ar = right(a.h);
    const s = (P.x - a.x) * af[0] + (P.z - a.z) * af[1], lat = (P.x - a.x) * ar[0] + (P.z - a.z) * ar[1];
    if (E.prevLat !== null && Math.sign(lat) !== Math.sign(E.prevLat) && s > 0 && s < 110 && !E.judged) {
      E.judged = true; mistake('cross', 'Crossed in front of the stand-on boat', 'A boat on your starboard (right) side has the right of way. Slow down or turn right and pass behind it.', 30);
    }
    E.prevLat = lat;
    if (s < -150 || E.t > 70) { if (!E.judged) tip('✔ You gave way', 'The boat on your right had the right of way, and you let it pass.', true); E.done = true; }
  }
  if (E.kind === 'canoe') {
    if (d < 55 && Math.abs(P.u) * KMH > 11 && !E.judged) { E.judged = true; mistake('wake', 'Too fast near a canoe', 'Slow down near paddlers, swimmers and docks. You\'re responsible for your wake.', 30); }
    const s = -(dx * pf[0] + dz * pf[1]);
    if (s > 60) { if (!E.judged) tip('✔ Nice and slow', 'Power gives way to paddle, and your wake stayed small.', true); E.done = true; }
  }
  if (E.kind === 'overtake') {
    if (d < 9 && !E.judged) { E.judged = true; mistake('overtake', 'Overtook too close', 'The overtaking boat must keep well clear of the boat it passes.', 30); }
    const af = fwd(a.h), s = (P.x - a.x) * af[0] + (P.z - a.z) * af[1];
    if (s > 60) { if (!E.judged) tip('✔ Clean pass', 'You kept clear of the slower boat while you passed.', true); E.done = true; }
    if (E.t > 150) E.done = true;
  }
}
function updAI(dt) {
  ai.forEach(a => {
    const f = fwd(a.h); a.x += f[0] * a.u * dt; a.z += f[1] * a.u * dt;
    a.mesh.position.set(a.x, 0.02 + Math.sin(L.t * 2 + a.x) * 0.03, a.z); a.mesh.rotation.y = -a.h;
    if (a.kind !== 'canoe') a.mesh.children[0].rotation.x = a.u > 5 ? 0.04 : 0.01;
  });
}

// ---------- lake traffic (bt-4) ----------
const TR = createTraffic(scene, W, {
  makeBoat, mistake: (...a) => mistake(...a), tip, crash: () => crash(),
  running: () => L.running, lessonIdx: () => L.idx, inEnc: () => { const st = stepDef(); return !!(st && st.t === 'enc'); },
  marker: () => marker.visible ? { x: marker.position.x, z: marker.position.z } : null
});

// ---------- physics ----------
function hullPts() {
  const f = fwd(P.h), r = right(P.h);
  return [[2.6, 0], [1.2, 0.9], [1.2, -0.9], [-2.5, 1.0], [-2.5, -1.0], [0, 1.05], [0, -1.05]].map(([a, b]) => [P.x + f[0] * a + r[0] * b, P.z + f[1] * a + r[1] * b]);
}
function inDock(x, z) { return x > DOCK.x - DOCK.w / 2 && x < DOCK.x + DOCK.w / 2 && z > DOCK.z0 - 1 && z < DOCK.z1; }
function crash() { P.crash = 1.6; P.u = 0; P.v = 0; P.r = 0; P.lever = 0; beep(90, 0.5); }
function step(dt) {
  // ----- controls -----
  let steerIn = 0, thrAbs = null;
  if (keys.a) steerIn -= 1; if (keys.d) steerIn += 1;
  if (T.held) steerIn = T.steer;
  const ph = phoneInput(dt);   // bt-5: straight from the sensor (was PhoneDrive.steer(), smoothed)
  if (ph && !T.held) steerIn = ph.steer;
  const gp = pad();
  if (gp) {
    const sx = gp.axes[0] || 0; if (Math.abs(sx) > 0.12) steerIn = sx;
    const rt = gp.buttons[7] ? gp.buttons[7].value : 0, lt = gp.buttons[6] ? gp.buttons[6].value : 0;
    if (rt > 0.05 || lt > 0.05) thrAbs = rt > lt ? 0.12 + rt * 0.88 : -(0.12 + lt * 0.88);
    const b = i => gp.buttons[i] && gp.buttons[i].pressed;
    if (b(0) && !gpPrev[0]) toggleEngine(); if (b(3) && !gpPrev[3]) toggleView();
    if (b(1) !== !!gpPrev[1]) horn(b(1));
    gpPrev = { 0: b(0), 1: b(1), 3: b(3) };
  }
  // bt-2 (Rory, Dec 3 2026): "can you have tilt to accelerate?" -> like the dirt bike: with turn-to-steer on,
  // tilt the phone forward = forward throttle, tilt back = slow down, then reverse. Level (after the 0 button) = neutral.
  // The throttle slider still wins while your thumb is on it.
  if (ph && thrAbs === null) thrAbs = ph.thr === 0 ? 0 : Math.sign(ph.thr) * (0.12 + Math.abs(ph.thr) * 0.88);   // bt-5: dead zone = neutral
  try { const th = window.PhoneDrive && PhoneDrive.throttle(); if (th && th.held) thrAbs = Math.abs(th.v) < 0.05 ? 0 : Math.sign(th.v) * (0.12 + Math.abs(th.v) * 0.88); } catch (e) {}
  // phone slider and controller triggers spring back to neutral when you let go
  if (thrAbs !== null) { P.lever = thrAbs; step.abs = true; } else if (step.abs) { step.abs = false; P.lever = 0; }
  else {
    if (leverHold > 0) leverHold -= dt;
    const dir = (keys.w ? 1 : 0) - (keys.s ? 1 : 0);
    if (dir && leverHold <= 0) {
      const before = P.lever; P.lever = clamp(P.lever + dir * 0.55 * dt, -1, 1);
      if (Math.sign(before) !== Math.sign(P.lever) && before !== 0) { P.lever = 0; leverHold = 0.5; say('NEUTRAL', 0.6); }   // the lever clicks into neutral on the way through
    }
  }
  // the wheel turns while you hold it and comes back to centre when you let go
  const wTarget = steerIn;
  const wRate = ph && !T.held ? 9 : 2.4;   // bt-5: the phone turns the wheel almost at once (keys still ease it over)
  P.wheel += clamp(wTarget - P.wheel, -wRate * dt, wRate * dt);
  const delta = P.wheel * 0.52;   // outboard angle, up to 30 degrees

  if (P.crash > 0) { P.crash -= dt; if (P.crash <= 0) recover(); return; }

  // ----- thrust -----
  const gear = Math.abs(P.lever) < 0.12 ? 0 : Math.sign(P.lever);
  const p = gear ? (Math.abs(P.lever) - 0.12) / 0.88 : 0;
  let thrust = 0;
  if (P.engine && gear > 0) thrust = 0.3 + 3.9 * Math.pow(p, 1.15);    // bt-3 (Rory: "a little slow"): top speed about 64 km/h, gets on plane quicker. Idle in gear is still about 6 km/h
  if (P.engine && gear < 0) thrust = -(0.3 + 0.8 * p);
  // ----- drag (with the "hump" before the boat gets up on plane) -----
  const u = P.u, au = Math.abs(u);
  const hump = 0.55 * Math.exp(-Math.pow((au - 6.5) / 2.2, 2));
  const c1 = 0.04 + 0.21 * Math.exp(-au / 3);   // slow: the hull pushes water. On plane: much less
  const drag = Math.sign(u) * (c1 * au + 0.0107 * au * au + hump * Math.min(1, au));
  P.u += (thrust * Math.cos(delta) - drag) * dt;
  if (!P.engine || gear === 0) { if (Math.abs(P.u) < 0.05) P.u = 0; }
  // ----- turning: the outboard pushes the stern sideways -----
  const rT = P.u * Math.sin(delta) / 12.5 + thrust * Math.sin(delta) * 0.35;
  P.r += (rT - P.r) * Math.min(1, dt / 0.28);   // bt-5: turns answer quicker (was 0.45 s)
  P.v += (-0.12 * P.u * P.r - P.v * 2.2) * dt;
  P.h = wrapA(P.h + P.r * dt);
  const f = fwd(P.h), r = right(P.h);
  let vx = f[0] * P.u + r[0] * P.v, vz = f[1] * P.u + r[1] * P.v;
  vx -= L.wind; // wind blows from the east (pushes west)
  const nx = P.x + vx * dt, nz = P.z + vz * dt;
  const ox = P.x, oz = P.z; P.x = nx; P.z = nz;
  P.dist += Math.abs(P.u) * dt; if (P.u < 0) P.revDist += -P.u * dt;
  P.turnAcc += wrapA(P.h - P.lastH); P.lastH = P.h;

  // ----- collisions -----
  const hp = hullPts(), spd = Math.hypot(vx, vz);
  if (hp.some(q => W.isLand(q[0], q[1]))) {
    P.x = ox; P.z = oz;
    if (spd > 1.4) { mistake('shore', 'Hit the shore', 'Slow down near shore and keep a lookout. Granite shores and boulders are everywhere on Shield lakes.', 3); crash(); return; }
    P.u *= -0.2; P.v = 0;
  }
  if (hp.some(q => inDock(q[0], q[1]))) {
    P.x = ox; P.z = oz;
    if (spd > 1.25) { mistake('dock', 'Hit the dock too fast', 'Come in to a dock at idle speed. Shift to neutral early and let the boat drift in.', 3); crash(); return; }
    P.u *= 0.3; P.v = 0; P.x += 0.04;   // gentle push off
  }
  const sh = W.shoal(P.x, P.z);
  if (sh && sh.d < sh.s.r * 0.75) { mistake('shoal', 'Ran aground on a shoal', 'The water over rocky humps can be only a few centimetres deep. Watch your depth and steer around hazard buoys.', 3); crash(); return; }
  // breadcrumbs for putting the boat back after a crash
  L.crumbT = (L.crumbT || 0) + dt;
  if (L.crumbT > 1 && W.shoreDist(P.x, P.z) > 14 && !(sh) && !inDock(P.x, P.z)) { L.crumbT = 0; crumbs.push([P.x, P.z, P.h]); if (crumbs.length > 12) crumbs.shift(); }
}
function recover() {
  const c = crumbs.length > 2 ? crumbs[crumbs.length - 3] : crumbs[0];
  if (c) { P.x = c[0]; P.z = c[1]; P.h = c[2]; } else { const s = L.def.start; P.x = s.x; P.z = s.z; P.h = s.h; }
  P.u = P.v = P.r = 0; P.lever = 0; P.lastH = P.h; say('Put back in safe water. Lever is in neutral.', 2);
}

// ---------- rules that apply all the time ----------
const R = { overT: 0, shoreT: 0, koIn: false, gate: {} };
const GATE_X = [...new Set(W.buoys.filter(b => b.type === 'red').map(b => b.x))];
let prevX = null;
function rules(dt) {
  const kmh = Math.abs(P.u) * KMH;
  const z = W.zoneAt(P.x, P.z);
  if (z && kmh > z.lim + 2) { R.overT += dt; if (R.overT > 1.5 && mistake('zone', `Over ${z.lim} km/h`, `${z.name}. The white buoy with the orange circle and a number is a speed limit in km/h.`, 10)) R.overT = 0; } else R.overT = 0;
  const sd = W.shoreDist(P.x, P.z); L.shore = sd;
  if (!z && sd < 30 && kmh > 12) { R.shoreT += dt; if (R.shoreT > 1.5 && mistake('shore30', 'Too fast near shore', 'In Ontario, the limit is 10 km/h within 30 m of shore (Manitoba too, on most waters).', 10)) R.shoreT = 0; } else R.shoreT = 0;
  const ko = W.keepOutAt(P.x, P.z);
  if (ko && !R.koIn) mistake('ko', ko.swim ? 'Boat in the swimming area' : 'Entered a keep-out area', ko.swim ? 'White buoys mark a swimming area. <b>Boats stay out</b>, always. People are swimming in there.' : 'A white buoy with an orange diamond and a cross means boats keep out (here: a dam).', 6, ko.swim ? 3 : 1);
  TR.judge(dt, P);   // bt-4: lake traffic rules (traffic.js)
  R.koIn = !!ko;
  // channel buoys: pass between each green and red pair
  if (prevX !== null) GATE_X.forEach(gx => {
    if ((prevX - gx) * (P.x - gx) < 0 && P.z > -230 && P.z < 30) {
      if (!(P.z > -119 && P.z < -81)) mistake('gate' + gx, 'Passed on the wrong side of a buoy', 'Going in toward Kilvert Lake (upstream): red on your right, green on your left. Coming out: red on your left. Stay between them.', 4);
    }
  });
  prevX = P.x;
  // buoy info: the first time you come near each kind of buoy
  W.buoys.forEach(b => {
    if (L.buoySeen[b.type]) return;
    if (Math.hypot(b.x - P.x, b.z - P.z) < 90) { L.buoySeen[b.type] = true; buoyTip(b); }
  });
}
const BUOY_INFO = {
  red: ['Starboard hand buoy', 'Red, pointed top, <b>even</b> numbers, red light. Going upstream, keep it on your <b>right</b> (starboard). <i>Red, right, returning.</i> Here, upstream is into the channel toward Kilvert Lake.'],
  green: ['Port hand buoy', 'Green, flat top, <b>odd</b> numbers, green light. Going upstream, keep it on your <b>left</b> (port).'],
  hazard: ['Hazard buoy', 'White with an <b>orange diamond</b>. It marks a danger like a rock or shoal. Stay well clear on every side.'],
  control: ['Control buoy', 'White with an <b>orange circle</b>. It shows a restriction. A number is the speed limit in km/h.'],
  keepout: ['Keep-out buoy', 'White with an <b>orange diamond and a cross</b>. Boats must stay out of the area (a dam, a swimming area).'],
  swim: ['Swimming area buoys', 'Small white buoys mark where people swim. Boats stay out.']
};
function buoyTip(b) { const i = BUOY_INFO[b.type]; if (!i || SET.mode === 'test') return;   // bt-5: no study tips in a test
  tip(i[0], i[1], true, buoyFace(b.type, b.num || (b.type === 'control' ? 10 : 0), 64, 96).toDataURL()); }

// ---------- lesson step checks ----------
function lessonStep(dt) {
  if (!L.running) return;
  if (L.wait) { if (!P.engine) return; L.wait = false; stepBegin(); }    // bt-6: the lesson (and its clock) waits for START
  L.t += dt; L.stepT += dt;
  const st = stepDef(); if (!st) return;
  const d = st.x !== undefined ? Math.hypot(P.x - st.x, P.z - st.z) : 0;
  const kmh = Math.abs(P.u) * KMH;
  if (st.t === 'check') { if (checklistDone()) nextStep('Checklist done'); }
  else if (st.t === 'start') { if (P.engine) nextStep(); }
  else if (st.t === 'reach') { if (d < st.r) nextStep('✔'); }
  else if (st.t === 'stop') { if (d < st.r && kmh < 1) nextStep('✔ Stopped'); }
  else if (st.t === 'reverse') { if (P.revDist >= st.dist) nextStep('✔ Backed up'); }
  else if (st.t === 'circle') { if (Math.abs(P.turnAcc) >= Math.PI * 2) nextStep('✔ Full circle'); }
  else if (st.t === 'enc') { updEnc(dt); if (L.enc && L.enc.done) { L.enc = null; removeEnc(); nextStep(); } }
  else if (st.t === 'dock') {
    const ok = Math.abs(P.x - DOCK.slipX) < 1.3 && Math.abs(P.z - DOCK.slipZ) < 3.5 && kmh < 2 && Math.abs(Math.sin(P.h)) < 0.42;
    L.dockT = ok ? (L.dockT || 0) + dt : 0;
    $('dockChip').hidden = !(Math.hypot(P.x - DOCK.slipX, P.z - DOCK.slipZ) < 25);
    $('dockChip').textContent = ok ? 'TYING UP…' : `DOCK: ${Math.max(0, Math.abs(P.x - DOCK.slipX) - 1.2).toFixed(1)} m · ${kmh.toFixed(1)} km/h`;
    if (L.dockT > 1.5) { $('dockChip').hidden = true; P.u = 0; P.lever = 0; nextStep('✔ Tied up at the dock'); }
  }
}

// ---------- wake foam ----------
const foam = []; const foamG = new THREE.CircleGeometry(1, 12); foamG.rotateX(-Math.PI / 2);
for (let i = 0; i < 180; i++) { const m = new THREE.Mesh(foamG, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; scene.add(m); foam.push({ m, life: 0 }); }
let foamI = 0, foamT = 0;
function updFoam(dt) {
  foamT += dt; const au = Math.abs(P.u);
  if (P.engine && au > 1.5 && foamT > 0.05) {
    foamT = 0; const f = fwd(P.h), r = right(P.h);
    for (const side of [-1, 1]) {
      const F = foam[foamI++ % foam.length]; F.life = 1; F.vx = r[0] * side * 0.25 * au; F.vz = r[1] * side * 0.25 * au;
      F.m.position.set(P.x - f[0] * 2.5 + r[0] * side * 0.7, 0.04, P.z - f[1] * 2.5 + r[1] * side * 0.7); F.m.visible = true; F.s = 0.35;
    }
  }
  foam.forEach(F => { if (F.life <= 0) return; F.life -= dt * 0.6; F.s += dt * 0.9; F.m.position.x += F.vx * dt * 0.3; F.m.position.z += F.vz * dt * 0.3; F.m.scale.setScalar(F.s); F.m.material.opacity = Math.max(0, F.life) * 0.38; if (F.life <= 0) F.m.visible = false; });
}

// ---------- camera ----------
let camPos = new THREE.Vector3(), camInit = false;
function toggleView() { SET.view = SET.view === 'helm' ? 'chase' : 'helm'; saveSet(); $('viewBtn').innerHTML = '<span class="lg">VIEW: </span>' + (SET.view === 'helm' ? 'HELM' : 'CHASE'); syncSel(); }   // bt-4: shorter on a phone
function updCam(dt) {
  // head turns: a tap looks, it comes back on its own
  if (lookT > 0) { lookT -= dt; if (lookT <= 0) lookTarget = 0; }
  look += (lookTarget - look) * Math.min(1, dt * 6);
  const f = fwd(P.h);
  if (SET.view === 'helm') {
    boat.updateMatrixWorld(); const eye = new THREE.Vector3(0.52, 1.72, 0.3).applyMatrix4(boat.matrixWorld);
    camera.position.copy(eye);
    const hh = P.h + look; const tg = new THREE.Vector3(eye.x + Math.sin(hh) * 20, eye.y - 1.15, eye.z - Math.cos(hh) * 20);
    camera.lookAt(tg); U.people[0].visible = false;
  } else {
    let [dist, ht] = ZOOM[SET.zoom]; let hh = P.h + look;
    if (vocabOn) { hh += 2.3; dist = 9; ht = 4.2; }   // VOCAB: swing round to a front-left view so the labels spread out
    const want = new THREE.Vector3(P.x - Math.sin(hh) * dist, ht, P.z + Math.cos(hh) * dist);
    if (!camInit) { camPos.copy(want); camInit = true; }
    camPos.lerp(want, Math.min(1, dt * 4)); camera.position.copy(camPos);
    if (vocabOn) camera.lookAt(P.x, 0.8, P.z); else camera.lookAt(P.x + f[0] * 4, 1.1, P.z + f[1] * 4); U.people[0].visible = true;
  }
}

// ---------- HUD + minimap ----------
const mm = $('mapCv'), mg = mm.getContext('2d');
const MAP = (() => {
  const c = document.createElement('canvas'), s = 0.25, x0 = -1400, z0 = -1100; c.width = 3600 * s; c.height = 2600 * s;
  const g = c.getContext('2d'); g.fillStyle = '#3e6b34'; g.fillRect(0, 0, c.width, c.height);
  const poly = (P, col) => { g.fillStyle = col; g.beginPath(); P.forEach((p, i) => { const X = (p[0] - x0) * s, Y = (p[1] - z0) * s; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); g.fill(); };
  poly(W.lake, '#2f7ea6'); W.islands.forEach(i => poly(i.poly, '#3e6b34'));
  g.fillStyle = 'rgba(190,160,100,.85)'; SHOALS.forEach(sh => { g.beginPath(); g.arc((sh.x - x0) * s, (sh.z - z0) * s, Math.max(2, sh.r * s), 0, 7); g.fill(); });
  return { c, s, x0, z0 };
})();
let mapFull = false; mm.onclick = () => mapFull = !mapFull;
function drawMap() {
  const w = mm.width, h = mm.height; mg.fillStyle = '#3e6b34'; mg.fillRect(0, 0, w, h);
  const span = mapFull ? 3400 : 700, k = w / span;            // pixels per metre on screen
  const cx = mapFull ? 330 : P.x, cz = mapFull ? 100 : P.z;
  const sk = k / MAP.s;
  mg.drawImage(MAP.c, (cx - MAP.x0) * MAP.s - (w / 2) / sk, (cz - MAP.z0) * MAP.s - (h / 2) / sk, w / sk, h / sk, 0, 0, w, h);
  const X = x => (x - cx) * k + w / 2, Y = z => (z - cz) * k + h / 2;
  W.buoys.forEach(b => { if (b.type === 'swim') return; mg.fillStyle = { red: '#ef4444', green: '#22c55e', hazard: '#fff', control: '#fb923c', keepout: '#f97316' }[b.type] || '#fff'; mg.fillRect(X(b.x) - 2, Y(b.z) - 2, 4, 4); });
  mg.fillStyle = '#c69c6d'; mg.fillRect(X(DOCK.x) - 1.5, Y(DOCK.z0), 3, Math.max(2, (DOCK.z1 - DOCK.z0) * k));
  if (marker.visible) { mg.strokeStyle = '#ffd400'; mg.lineWidth = 2; mg.beginPath(); mg.arc(X(marker.position.x), Y(marker.position.z), 6, 0, 7); mg.stroke(); }
  ai.forEach(a => { mg.fillStyle = '#fbbf24'; mg.beginPath(); mg.arc(X(a.x), Y(a.z), 3, 0, 7); mg.fill(); });
  // bt-4 traffic: boats yellow, sailboat white, canoes and kayaks orange, swimmers pink
  const sw = KEEP_OUT[0]; mg.strokeStyle = '#fff'; mg.lineWidth = 1; mg.strokeRect(X(sw.x0), Y(sw.z0), (sw.x1 - sw.x0) * k, (sw.z1 - sw.z0) * k);
  TR.V.forEach(o => { if (!o.active) return; const big = o.kind === 'power' || o.kind === 'sail';
    mg.fillStyle = { power: '#fbbf24', sail: '#ffffff', canoe: '#fb923c', kayak: '#fb923c', swim: '#f472b6' }[o.kind];
    mg.beginPath(); mg.arc(X(o.x), Y(o.z), big ? 3 : 2.2, 0, 7); mg.fill(); });
  mg.save(); mg.translate(X(P.x), Y(P.z)); mg.rotate(P.h); mg.fillStyle = '#fff'; mg.strokeStyle = '#111'; mg.beginPath(); mg.moveTo(0, -8); mg.lineTo(5, 6); mg.lineTo(-5, 6); mg.closePath(); mg.fill(); mg.stroke(); mg.restore();
  mg.fillStyle = '#fff'; mg.font = '700 11px system-ui'; mg.fillText('N ▲', 6, 14); mg.fillText(mapFull ? 'whole lake (tap)' : '700 m (tap)', 6, h - 6);
}
const DIRS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
function hud() {
  const kmh = Math.abs(P.u) * KMH; $('spdN').textContent = Math.round(kmh);
  const z = W.zoneAt(P.x, P.z), tn = TR.near(), near = !z && (L.shore < 30 || !!tn);
  $('lim').hidden = !(z || near); $('limN').textContent = 10; $('limW').textContent = z ? (z.name.startsWith('Landing') ? 'NO WAKE' : 'CHANNEL') : tn || 'SHORE 30 m';
  $('lim').classList.toggle('over', (z || near) && kmh > 12);
  const gear = Math.abs(P.lever) < 0.12 ? 'N' : P.lever > 0 ? 'F' : 'R';
  $('gearN').textContent = gear; $('gearN').className = 'g' + gear;
  $('levKnob').style.bottom = `calc(${(P.lever + 1) * 50}% - 9px)`;
  $('wheelI').style.transform = `rotate(${P.wheel * 135}deg)`;
  const deg = ((P.h * 180 / Math.PI) % 360 + 360) % 360; $('hdg').textContent = `${Math.round(deg)}° ${DIRS[Math.round(deg / 45) % 8]}`;
  const dp = W.depth(P.x, P.z); $('depN').textContent = dp.toFixed(1); $('dep').classList.toggle('bad', dp < 1.5);
  $('eng').textContent = P.engine ? 'ENGINE ON' : 'ENGINE OFF'; $('eng').classList.toggle('off', !P.engine);
  $('startT') && ($('startT').textContent = P.engine ? 'STOP ENGINE' : 'START'); $('startT') && $('startT').classList.toggle('stop', P.engine);
  if (eng) { const rpm = P.engine ? 0.2 + Math.abs(P.lever) * 0.8 : 0; eng.o.frequency.value = 38 + rpm * 120; eng.o2.frequency.value = 19 + rpm * 60; eng.f.frequency.value = 300 + rpm * 900; eng.g.gain.value = P.engine ? 0.035 + rpm * 0.05 : 0; }
  drawMap();
}

// ---------- vocabulary labels ----------
const VOCAB = [
  ['Bow', 'front', 0, 1.0, -2.7], ['Stern', 'back', 0, 1.25, 2.4], ['Port side', 'left · red light', -1.1, 0.7, -0.4], ['Starboard side', 'right · green light', 1.1, 0.7, -0.4],
  ['Helm', 'steering wheel', 0.52, 1.25, -0.7], ['Outboard motor', '', 0, 1.6, 2.85], ['Transom', 'flat back of the hull', 0, 0.2, 2.62],
  ['Gunwale', 'top edge, say "gunnel"', 1.0, 0.86, 1.3], ['Hull', '', -0.9, -0.05, 0.9], ['Throttle / shift lever', 'F · N · R', 0.86, 1.15, -0.86]
];
let vocabOn = false;
function toggleVocab(force) {
  vocabOn = typeof force === 'boolean' ? force : !vocabOn;
  if (SET.mode === 'test') vocabOn = false;                     // bt-5: no VOCAB in a test
  $('vocab').hidden = !vocabOn; $('vocabBtn').classList.toggle('on', vocabOn);
  document.body.classList.toggle('vocabOn', vocabOn);           // phonedrive.js / startsteps.js step aside; the goal and tip boxes hide on a phone
  if (!vocabOn) vocabLayer.clear();
}
// bt-5 (Rory: "a whole bunch of markers that are all jumbled together"): the labels are pushed apart every frame
// and joined to their part of the boat with a line and a little arrow.
const vocabLayer = makeLabelLayer($('vocab'), { color: '#ffd84a', cls: 'lab' });
const _v3 = new THREE.Vector3();
function toScreen(x, y, z) {    // world point -> CSS px, or null when it is behind the camera / far off screen
  _v3.set(x, y, z).project(camera);
  if (_v3.z > 1 || _v3.z < -1) return null;
  const sx = (_v3.x + 1) / 2 * innerWidth, sy = (1 - _v3.y) / 2 * innerHeight;
  if (sx < -40 || sx > innerWidth + 40 || sy < -40 || sy > innerHeight + 40) return null;
  return [sx, sy];
}
// screen boxes the labels must keep off (buttons, dash, map, goal / tip boxes), measured 4 times a second
let obsCache = [], obsT = 0;
const OBS = ['#top > *', '#goal', '#tip', '#dash > *', '#mapCv', '#tbtns', '#steerPad', '#pdSlider', '#pdZero', '#pdTurnBtn', '#ssHint', '#site-version', '#msg', '#dockChip', '#rrNewBuild', '#pdNote'];
function obstacles() {
  const now = performance.now(); if (now - obsT < 250) return obsCache; obsT = now;
  obsCache = [];
  document.querySelectorAll(OBS.join(',')).forEach(el => {
    if (el.hidden) return; const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return;
    obsCache.push({ l: r.left, t: r.top, r: r.right, b: r.bottom });
  });
  return obsCache;
}
function updVocab() {
  if (!vocabOn) return; boat.updateMatrixWorld();
  const c = new THREE.Vector3(0, 0.8, 0.2).applyMatrix4(boat.matrixWorld), cs = toScreen(c.x, c.y, c.z) || [innerWidth / 2, innerHeight / 2];
  const items = [];
  VOCAB.forEach((v, i) => {
    const p = new THREE.Vector3(v[2], v[3], v[4]).applyMatrix4(boat.matrixWorld), q = toScreen(p.x, p.y, p.z); if (!q) return;
    let dx = q[0] - cs[0], dy = q[1] - cs[1], d = Math.hypot(dx, dy);
    if (d < 4) { dx = 0; dy = -1; d = 1; }
    const out = 60;   // start each label out from the middle of the boat, then let them push apart
    items.push({ id: 'v' + i, html: `${v[0]}${v[1] ? ` <small>${v[1]}</small>` : ''}`, ax: q[0], ay: q[1], dx: dx / d * out, dy: dy / d * out * 0.8, pri: 10 - i * 0.1, alpha: 1 });
  });
  vocabLayer.update(items, obstacles());
}

// ---------- bt-5: labels on the water (PRACTICE mode) ----------
// Rory: "put little arrows over things that I'm supposed to be aware of with a little label. So I don't know what a
// white buoy is, and I don't know what that big yellow thing is in the middle ... when you're ready to do your test,
// you could have the labels hidden."  The white buoys at the landing are CONTROL buoys (white, orange circle, 10 =
// 10 km/h no-wake limit); the small white ones are the swimming area. The big yellow thing is the lesson's marker.
const fieldLayer = makeLabelLayer($('flabels'), { color: '#9be3ff', cls: 'fl' });
const BUOY_LABEL = {
  control: b => ['Control buoy', `white + orange circle: ${b.num || 10} km/h limit`],
  swim: () => ['Swimming area', 'small white buoys: boats stay out'],
  hazard: () => ['Hazard buoy', 'rocks under the water: stay clear'],
  keepout: b => ['Keep-out buoy', Math.hypot(b.x + 370, b.z + 870) < 60 ? 'swimmers: boats stay out' : 'dam ahead: boats stay out'],
  red: () => ['Red buoy', 'going in to Kilvert: keep it on your RIGHT'],
  green: () => ['Green buoy', 'going in to Kilvert: keep it on your LEFT']
};
const VESSEL_LABEL = {
  power: o => o.meet ? ['Boat coming at you', 'head-on: both turn RIGHT'] : ['Powerboat', 'keep a lookout; keep right'],
  sail: () => ['Sailboat', 'power gives way to sail'],
  canoe: () => ['Canoe', '10 km/h within 30 m'],
  kayak: () => ['Kayak', '10 km/h within 30 m'],
  swim: () => ['Swimmers', '10 km/h within 30 m; keep away'],
  headon: () => ['Boat coming at you', 'head-on: both turn RIGHT'],
  cross: () => ['Boat on your right', 'it has right of way: give way'],
  overtake: () => ['Slower boat', 'pass with lots of room'],
  aicanoe: () => ['Canoe', 'slow right down, give room']
};
function labelsWanted() { return SET.mode !== 'test' && SET.labels && !vocabOn; }
const fade = (d, near, far) => d <= near ? 1 : d >= far ? 0 : 1 - (d - near) / (far - near);
function updField() {
  if (!labelsWanted()) { fieldLayer.clear(); return; }
  const items = [], add = (id, t, x, y, z, d, near, far, pri) => {
    const a = fade(d, near, far); if (a <= 0.04) return;
    const q = toScreen(x, y, z); if (!q) return;
    items.push({ id, html: `${t[0]}<small>${t[1]}</small>`, ax: q[0], ay: q[1], dx: 0, dy: -46, pri: pri - d / 1000, alpha: a, d });
  };
  const dist = (x, z) => Math.hypot(x - P.x, z - P.z);
  // the yellow marker (the lesson's next stop): always labelled while it is ahead of you
  if (marker.visible) {
    const st = stepDef(), d = dist(marker.position.x, marker.position.z);
    if (d > 10) add('mk', st && st.t === 'dock' ? ['Yellow marker', 'dock here, on the green bumper'] : ['Yellow marker', 'your next stop: drive to it'], marker.position.x, 2.2, marker.position.z, d, 3000, 3001, 9);
  }
  // the dock
  { const dx = DOCK.x, dz = (DOCK.z0 + DOCK.z1) / 2, d = dist(dx, dz), st = stepDef();
    if (!(st && st.t === 'dock')) add('dock', ['Dock', 'come in at idle; no wake'], dx, 1.2, dz, d, 120, 260, 6); }
  // the nearest buoy of each kind (the swimming area gets one label for the whole line)
  const best = {};
  W.buoys.forEach(b => { const d = dist(b.x, b.z); if (!best[b.type] || d < best[b.type].d) best[b.type] = { b, d }; });
  for (const t in best) {
    const { b, d } = best[t], f = BUOY_LABEL[t]; if (!f) continue;
    add('b' + t, f(b), b.x, t === 'swim' ? 0.7 : 2.0, b.z, d, 150, 330, t === 'hazard' || t === 'keepout' ? 8 : 7);
  }
  // a second hazard buoy when two are close
  const hz = W.buoys.filter(b => b.type === 'hazard' && b !== (best.hazard && best.hazard.b)).map(b => ({ b, d: dist(b.x, b.z) })).sort((a, c) => a.d - c.d)[0];
  if (hz) add('bhazard2', BUOY_LABEL.hazard(), hz.b.x, 2.0, hz.b.z, hz.d, 120, 250, 7.5);
  // other boats, paddlers and swimmers: the nearest few (one label for the swimmers)
  const ves = [];
  TR.V.forEach((o, i) => { if (!o.active || (o.mesh && !o.mesh.visible)) return; ves.push({ id: o.kind === 'swim' ? 'vswim' : 'vv' + i, k: o.kind, o, x: o.x, z: o.z, d: dist(o.x, o.z) }); });
  ai.forEach((a, i) => ves.push({ id: 'ai' + i, k: a.kind === 'canoe' ? 'aicanoe' : a.kind, o: a, x: a.x, z: a.z, d: dist(a.x, a.z) }));
  ves.sort((a, c) => a.d - c.d);
  const seen = {}; let n = 0;
  for (const v of ves) {
    if (seen[v.id] || n >= 4) continue; seen[v.id] = 1; n++;
    const f = VESSEL_LABEL[v.k]; if (!f) continue;
    add(v.id, f(v.o), v.x, v.k === 'swim' ? 0.6 : 1.6, v.z, v.d, 160, 380, v.k === 'swim' ? 8.5 : 8);
  }
  items.sort((a, c) => c.pri - a.pri);
  fieldLayer.update(items.slice(0, 9), obstacles());
}

// ---------- draw the boat ----------
function placeBoat(dt) {
  const au = Math.abs(P.u);
  const pitchT = P.crash > 0 ? 0 : 0.14 * Math.exp(-Math.pow((au - 6.5) / 3, 2)) + (au > 9 ? 0.035 : 0) + Math.max(0, P.lever) * 0.02;
  P.pitch += (pitchT - P.pitch) * Math.min(1, dt * 2.5);
  P.roll += (clamp(-P.r * au * 0.03, -0.18, 0.18) - P.roll) * Math.min(1, dt * 3);
  P.bob += dt;
  boat.position.set(P.x, 0.03 + Math.sin(P.bob * 1.7) * 0.04 + (au > 9 ? 0.12 : 0), P.z);
  boat.rotation.set(0, -P.h, 0);
  const g = boat.children[0]; g.rotation.x = P.pitch + Math.sin(P.bob * 1.3) * 0.01; g.rotation.z = P.roll;
  U.wheel.rotation.z = -P.wheel * 2.3; U.motor.rotation.y = -P.wheel * 0.52; U.lever.rotation.x = -P.lever * 0.6;
  if (P.engine && U.motor.children[2]) U.motor.children[2].rotation.y += dt * (5 + Math.abs(P.lever) * 40);
}

// ---------- bt-5: which buttons show ----------
// Rory: "Once you decide that you're on your phone and you can steer it that way, then you should get rid of all
// the things that are not necessary."  body.btPhone = turn-to-steer is on AND the phone has been zeroed: the CSS in
// index.html hides the STEER pad, 0, TURN TO STEER, WHEEL and the FWD / N / REV slider (tilt drives the throttle).
// STOP ENGINE, NEUTRAL, HORN and LOOK stay. Re-zero and turning it off are under the gear button (settings).
let bsPrev = '';
function bodyState() {
  const live = phoneLive(), k = (live ? 1 : 0) + SET.mode + (SET.labels ? 1 : 0);
  if (k === bsPrev) return; bsPrev = k;
  const b = document.body;
  b.classList.toggle('btPhone', live); b.classList.toggle('btTest', SET.mode === 'test');
  $('labelsBtn').classList.toggle('on', SET.labels); $('labelsBtn').hidden = SET.mode === 'test';
  $('vocabBtn').hidden = SET.mode === 'test';
  paintSettings(); obsT = 0;
}

// ---------- main loop ----------
let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (L.running) { for (let i = 0; i < 2; i++) step(dt / 2); rules(dt); lessonStep(dt); }
  updAI(dt); TR.update(dt, P); updFoam(dt); placeBoat(dt); updCam(dt); hud(); updVocab(); updField(); bodyState();
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}

// ---------- start card, top bar ----------
function paintSettings() {
  const on = tiltOn();
  $('tsBtn').textContent = 'TURN TO STEER: ' + (on ? 'ON' : 'OFF'); $('tsBtn').classList.toggle('on', on);
  $('rezBtn').disabled = !on;
  $('sfBtn').textContent = 'PHONE STEERING: FULL TURN AT ' + SET.steerFull + '°' + (SET.steerFull === 25 ? ' (normal)' : SET.steerFull < 25 ? ' (quick)' : ' (gentle)');
  $('setNote').textContent = on ? (PH.zeroed ? 'The phone is the controller. Tilt forward to go, back to slow and reverse, turn it to steer. Level = neutral.' : 'Hold the phone comfortably and tap RE-ZERO.') : 'Turn to steer is off: use the STEER pad and the throttle slider.';
}
function syncSel() {
  document.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === SET.mode));
  document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('on', b.dataset.view === SET.view));
  document.querySelectorAll('[data-zoom]').forEach(b => b.classList.toggle('on', b.dataset.zoom === SET.zoom));
  $('viewBtn').innerHTML = '<span class="lg">VIEW: </span>' + (SET.view === 'helm' ? 'HELM' : 'CHASE');   // bt-4: shorter on a phone
}
(function () {
  $('lessonSel').innerHTML = LESSONS.map((l, i) => `<option value="${i}">${l.n}. ${l.title}</option>`).join('');
  $('lessonSel').onchange = e => startLesson(+e.target.value);
  $('lessonBtns').innerHTML = LESSONS.map((l, i) => `<button data-i="${i}">${l.n}. ${l.title}<small>${l.short}</small></button>`).join('');
  let pick = 0;
  const q = +new URLSearchParams(location.search).get('lesson'); if (q >= 1 && q <= LESSONS.length) pick = q - 1;
  const mark = () => $('lessonBtns').querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.i === pick));
  $('lessonBtns').querySelectorAll('button').forEach(b => b.onclick = () => { pick = +b.dataset.i; mark(); });
  mark();
  document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => { SET.view = b.dataset.view; saveSet(); syncSel(); });
  document.querySelectorAll('[data-zoom]').forEach(b => b.onclick = () => { SET.zoom = b.dataset.zoom; saveSet(); syncSel(); });
  syncSel();
  $('goBtn').onclick = () => { audio(); startLesson(pick); };
  $('viewBtn').onclick = toggleView; $('vocabBtn').onclick = () => toggleVocab(); $('mistBtn').onclick = showMistakes;
  // bt-5: PRACTICE / TEST, LABELS, settings (gear)
  document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { SET.mode = b.dataset.mode; saveSet(); if (SET.mode === 'test') toggleVocab(false); syncSel(); bsPrev = ''; });
  $('labelsBtn').onclick = () => { SET.labels = !SET.labels; saveSet(); bsPrev = ''; $('labelsBtn').blur(); };
  $('setBtn').onclick = () => { paintSettings(); $('setCard').hidden = false; };
  $('setClose').onclick = () => { $('setCard').hidden = true; };
  $('rezBtn').onclick = () => {
    if (!tiltOn()) { $('setNote').textContent = 'Turn on TURN TO STEER first.'; return; }
    $('setCard').hidden = true; const z = $('pdZero'); if (z) z.click(); PH.zeroed = true; say('Zeroed: this is straight and stopped', 1.5);
  };
  $('tsBtn').onclick = () => { const t = $('pdTurnBtn'); if (t) t.click(); setTimeout(paintSettings, 300); setTimeout(paintSettings, 1800); };
  $('sfBtn').onclick = () => { const a = [18, 25, 35, 45]; SET.steerFull = a[(a.indexOf(SET.steerFull) + 1) % a.length]; saveSet(); paintSettings(); };
  try { if (window.PhoneDrive && document.body.classList.contains('touch')) PhoneDrive.buildSettings($('pdSetBox')); } catch (e) {}
  $('resetBtn').onclick = () => startLesson(L.idx);
  const showRules = () => { $('rulesCard').hidden = false; }; $('rulesBtn').onclick = showRules; $('rulesBtn2').onclick = showRules;
  $('rulesClose').onclick = () => { $('rulesCard').hidden = true; };
  $('menuBtn').onclick = () => { $('startCard').hidden = false; };
  $('hornT') && ['pointerdown', 'pointerup', 'pointercancel', 'pointerleave'].forEach(ev => $('hornT').addEventListener(ev, () => horn(ev === 'pointerdown')));
  $('neutT') && ($('neutT').onclick = goNeutral);
  $('lookL') && ($('lookL').onclick = () => { lookTarget = -1.1; lookT = 1.4; });
  $('lookR') && ($('lookR').onclick = () => { lookTarget = 1.1; lookT = 1.4; });
  // show the boat at the dock behind the start card
  const s = LESSONS[pick].start; Object.assign(P, { x: s.x, z: s.z, h: s.h });
  updateCrew();
})();
requestAnimationFrame(loop);

// ---------- test hook ----------
window.BT = { P, L, W, PH, SET, vocabLayer, fieldLayer, phoneInput, LESSONS, SHOALS, startLesson, step: dt => { step(dt); rules(dt); lessonStep(dt); updAI(dt); TR.update(dt, P); }, traffic: TR, render: () => { placeBoat(0.016); updCam(0.5); hud(); renderer.render(scene, camera); }, mistakes, toggleEngine, ai, nextStep, keys };
