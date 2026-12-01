// ==========================================================
//  ROAD READY MOTORCYCLE - RULES - M1 (moto build 1)
//  Motorcycle rules on top of the car's rules of the road (sim.js keeps all of
//  those: stops, lights, roundabouts, speed, people walking, crashes ...).
//  Every one goes through sim.js mistake(), so PRACTICE | TEST and DIFFICULTY
//  work the same as in the car (NO HELMET is SERIOUS on a Road test).
//  Sources (Manitoba Public Insurance):
//   MPI Motorcycle Handbook  https://www.mpi.mb.ca/en/PDFs/Motorcycle-handbook.pdf
//     p. 14 helmet · p. 17 headlamp on at all times · p. 24 both brakes, front = 70 %
//     pp. 25-26 lane position (dominant position, not on the centre strip)
//     p. 27 four-second following distance · p. 28 no lane splitting
//     p. 29 signal and shoulder check before a lane change · p. 31 counter-steering
//     p. 32 avoid braking while leaning; sand and gravel · p. 45 railway tracks at 45 deg or more
//   MPI Driver's Handbook  https://apps.mpi.mb.ca/comms/drivershandbook/
//  The town gets: gravel at one corner of each four-way stop, and a railway
//  track crossing the north street at 40 deg; the country road gets a track too.
// ==========================================================
import * as THREE from 'three';
const V = window.RR_VEHICLE;
const DEG = Math.PI / 180;
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const MPI = {
  moto: 'https://www.mpi.mb.ca/en/PDFs/Motorcycle-handbook.pdf',
  dh: 'https://apps.mpi.mb.ca/comms/drivershandbook/',
};
export const RULES = {
  FOLLOW_S: 3,             // seconds: closer than this for 3 s = FOLLOWING TOO CLOSE (MPI recommends 4)
  SIGNAL_M: 250,           // metres with a signal on and no turn = SIGNAL LEFT ON
  SIG_CANCEL_DEG: 50,      // degrees turned the signalled way before the signal can cancel itself (build 37: 60)
  SIG_BACK: 1 / 3,         // build 39: ... then it cancels once the lean and the bars are back under this part of their most in the turn
  SIG_STEADY_S: 0.3,       // ... for this many seconds (build 37: 1 s of riding straight)
  HEAD_S: 10,              // seconds before a turn that a head check counts
  CENTRE_D: 0.45,          // metres right of the centre line: closer = ON THE CENTRE LINE
  RIGHT_PART: 0.62,        // fraction of the lane: further right than this for 6 s = LANE POSITION
  TRACK_FALL: 25, TRACK_OK: 45,   // degrees between the bike and the rails
};
V.serious = ['NO HELMET'];
V.manualSignals = true;
V.log = [];

// ---------- mistakes the car sim makes, in motorcycle words ----------
V.rename = (title, why) => {
  if (title === 'NO SEATBELT') return ['NO HELMET', 'Put your helmet on and fasten it (HELMET, or K) before the bike moves. Manitoba: every motorcyclist must wear an approved helmet that is properly adjusted and securely fastened (MPI Motorcycle Handbook, p. 14).'];
  if (title === "COULDN'T SEE THE ROAD") return [title, 'Rain covered your visor. Wipe it with your glove (VISOR, or Y). It also clears faster at higher speed.'];
  if (title === 'NO HEADLIGHTS') return ['NO HEADLIGHT', 'A motorcycle’s headlight must be on at all times when you ride (MPI Motorcycle Handbook, p. 17). Press H.'];
  why = String(why || '')
    .replace(/rear-view mirror \(M\)/g, 'mirrors (Z / X)').replace(/rear-view mirror/g, 'mirrors')
    .replace(/SEATBELT/g, 'HELMET').replace(/\bYour car\b/g, 'Your bike').replace(/\byour car\b/g, 'your bike').replace(/the car moves/g, 'the bike moves')
    .replace(/the car starts/g, 'the bike starts').replace(/Steer to stay/g, 'Lean to stay');
  return [title, why];
};

// ---------- where you are in your lane ----------
// d = metres right of the centre line, w = lane width (centre line to curb / edge); null = not on a straight street
export function lanePos() {
  const sim = V.sim, P = sim.P;
  if (P.lot || sim.SCENARIO === 'practice' || sim.SCENARIO === 'parallel') return null;
  if (P.x > 3000) {
    if (sim.SCENARIO !== 'country') return null;
    const q = sim.crProj(P.x, P.z); const fwd = Math.cos(wrapA(P.h - q.h)) > 0 ? 1 : -1;
    return { d: q.d * fwd, w: sim.crLane(q.s) * 2, country: true, s: q.s };
  }
  if (sim.NODES.some(n => Math.abs(P.x - n.x) < (n.round ? 30 : 18) && Math.abs(P.z - n.z) < (n.round ? 30 : 18))) return null;
  const sh = Math.sin(P.h), ch = Math.cos(P.h);
  if (Math.abs(sh) > 0.94) { const c = sim.LINES.find(c => Math.abs(P.z - c) < 5.5); if (c === undefined) return null; return { d: (P.z - c) * Math.sign(sh), w: sim.CW / 2 }; }
  if (Math.abs(ch) > 0.94) { const c = sim.LINES.find(c => Math.abs(P.x - c) < 5.5); if (c === undefined) return null; return { d: -(P.x - c) * Math.sign(ch), w: sim.CW / 2 }; }
  return null;
}

// ---------- the world: gravel patches at corners, railway tracks ----------
const GRAVEL = [];          // { x, z, r }
const TRACKS = [];          // { x, z, u: [ux, uz], half }
const root = new THREE.Group(); root.name = 'motoRules';
function gravelTex() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.fillStyle = '#8f8270'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 900; i++) { const v = 110 + Math.random() * 90 | 0; g.fillStyle = `rgb(${v},${v - 12},${v - 30})`; g.fillRect(Math.random() * 128, Math.random() * 128, 2, 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function buildWorld(sim) {
  sim.scene.add(root);
  const gm = new THREE.MeshStandardMaterial({ map: gravelTex(), roughness: 1, transparent: true, opacity: 0.95, depthWrite: false });
  // gravel: one corner of each four-way stop (spring sand and gravel swept to the corner, where right turns cut across)
  let k = 0;
  for (const n of sim.NODES) {
    if (n.round || n.sig || n === sim.SIG_NODE) continue;
    const sx = (k % 2) ? 1 : -1, sz = (k % 4) < 2 ? 1 : -1; k++;
    const p = { x: n.x + sx * 3.2, z: n.z + sz * 3.2, r: 2.4 };
    GRAVEL.push(p);
    const m = new THREE.Mesh(new THREE.CircleGeometry(p.r, 20), gm); m.rotation.x = -Math.PI / 2; m.position.set(p.x, 0.035, p.z); m.scale.set(1, 1.25, 1); root.add(m);
  }
  // railway track across the north street (west block) at 40 degrees to the street
  addTrack(sim, -55, -sim.B, 40 * DEG, 13, 0);
  // and across the paved country highway
  if (sim.CR && sim.crPoint) { const s = 420, [x, z, h] = sim.crPoint(s, 0); addTrack(sim, x, z, Math.PI / 2 - h + 40 * DEG, 13, s); }
}
function addTrack(sim, x, z, ang, half, s) {
  const u = [Math.cos(ang), Math.sin(ang)], n = [-u[1], u[0]];
  TRACKS.push({ x, z, u, half });
  const y = (px, pz) => (s && sim.SCENARIO !== undefined && px > 3000 ? (window.ROAD_COUNTRY ? window.ROAD_COUNTRY.crSurf(window.ROAD_COUNTRY.crProj(px, pz).s, 0) : 0) : 0);
  const steel = new THREE.MeshStandardMaterial({ color: 0x6d6f73, roughness: 0.35, metalness: 0.8 });
  const tie = new THREE.MeshStandardMaterial({ color: 0x4a3a2c, roughness: 1 });
  const asph = new THREE.MeshStandardMaterial({ color: 0x2f3134, roughness: 1 });
  const yy = y(x, z);
  const g = new THREE.Group(); g.position.set(x, yy, z); g.rotation.y = Math.atan2(u[0], u[1]); root.add(g);
  const crossing = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.03, half * 2), asph); crossing.position.y = 0.03; g.add(crossing);
  for (const sx of [-0.72, 0.72]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, half * 2 + 40), steel); r.position.set(sx, 0.05, 0); g.add(r); }
  for (let k = -half - 20; k <= half + 20; k += 0.7) { if (Math.abs(k) < half) continue; const t = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.06, 0.22), tie); t.position.set(0, 0.03, k); g.add(t); }
  // crossbuck signs on both sides of the road
  const cb = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }), post = new THREE.MeshStandardMaterial({ color: 0x9aa0a6 });
  for (const sgn of [-1, 1]) {
    const sg = new THREE.Group(); sg.position.set(sgn * 2.6, 0, sgn * (half - 1)); g.add(sg);
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3, 0.08), post); p.position.y = 1.5; sg.add(p);
    for (const r of [0.6, -0.6]) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.2, 0.02), cb); b.position.y = 2.7; b.rotation.z = r; b.rotation.y = Math.PI / 2; sg.add(b); }
  }
  void n;
}
V.surfaceAt = (x, z) => (GRAVEL.some(g => Math.hypot(x - g.x, z - g.z) < g.r) ? 'gravel' : 'pavement');
V.TRACKS = TRACKS; V.GRAVEL = GRAVEL;

// ---------- every sim step ----------
const R = {};
function resetR() { Object.assign(R, { centreT: 0, rightT: 0, followT: 0, hlT: 0, sigOn: 0, sigH: 0, sigDist: 0, sigTurned: false, steadyT: 0, inNode: null, nodeH: 0, nodeT: 0, split: new Set(), trackSide: new Map(), curveT: -99, gravelT: -99, passT: -99, wasLeft: false }); }
resetR();
V.onRulesReset = resetR;
export function rules(dt) {
  const sim = V.sim, P = sim.P, now = sim.now;
  if (P.failed || P.done || P.fallen) return;
  const v = Math.abs(P.v), kmh = v * 3.6;
  // shoulder (head) checks: 90 degrees or more over that shoulder
  if (P.yaw > 1.2) P.shLT = now;
  if (P.yaw < -1.2) P.shRT = now;
  // headlight on at all times (MPI Motorcycle Handbook p. 17)
  if (!P.lights && v > 1) { R.hlT += dt; if (R.hlT > 3 && !P.hlWarned) { P.hlWarned = true; sim.mistake('NO HEADLIGHT', 'A motorcycle’s headlight must be on at all times when you ride, day or night (MPI Motorcycle Handbook, p. 17). Press H.'); } } else R.hlT = 0;
  // visor: rain blows off at speed
  if (sim.rain && v > 14 && sim.drops.length) sim.drops = sim.drops.filter(() => Math.random() > dt * 0.6);
  // braking in a curve (MPI p. 32: avoid braking while leaning)
  if (Math.abs(P.lean) > 18 * DEG && (P.decel || 0) > 3 && (P.brake || P.fKey || P.rBrake || P.rKey || sim.keyBrake || P.fIn > 0 || P.rIn > 0) && now - R.curveT > 6) {
    R.curveT = now; sim.mistake('BRAKED IN A CURVE', 'Do your braking before the curve, while the bike is straight up. Braking hard in a lean can make the tyres slide (MPI Motorcycle Handbook, p. 32).');
  }
  // gravel: too much lean on it
  if (P.surf && P.surf.includes('gravel') && sim.SCENARIO !== 'country' && Math.abs(P.lean) > 18 * DEG && now - R.gravelT > 6) {
    R.gravelT = now; sim.mistake('LEANED ON GRAVEL', 'Watch for gravel at the corners. Slow down before the turn, keep the bike more upright and don\'t brake hard on it (MPI Motorcycle Handbook, p. 44).');
  }
  // railway tracks: cross at 45 degrees or more (MPI p. 45)
  for (const T of TRACKS) {
    const dx = P.x - T.x, dz = P.z - T.z, along = dx * T.u[0] + dz * T.u[1], side = Math.sign(dx * -T.u[1] + dz * T.u[0]) || 1;
    const prev = R.trackSide.get(T); R.trackSide.set(T, side);
    if (prev === undefined || prev === side || Math.abs(along) > T.half || v < 0.5) continue;
    const f = [Math.sin(P.h), Math.cos(P.h)], ang = Math.acos(Math.min(1, Math.abs(f[0] * T.u[0] + f[1] * T.u[1]))) / DEG;
    V.log.push({ t: now, ev: 'track', ang: Math.round(ang), kmh: Math.round(kmh) });
    if (ang < RULES.TRACK_FALL) { P.fallen = { t: 0, side: 1, title: 'CRASH', why: 'Your front wheel dropped into the groove beside the rail. Cross railway tracks at 45° or more (MPI Motorcycle Handbook, p. 45).' }; sim.msg('DOWN!', 2); }
    else if (ang < RULES.TRACK_OK) sim.mistake('CROSSED THE TRACKS AT A SHALLOW ANGLE', 'You crossed the rails at ' + Math.round(ang) + '°. Move over in your lane so you cross at 45° or more, and keep the bike straight up (MPI Motorcycle Handbook, p. 45).');
  }
  // lane position
  const L = lanePos();
  if (L && v > 2 && now >= P.graceT) {
    if (L.d < RULES.CENTRE_D && L.d > -0.6 && !(L.country && R.passT > now - 15)) { R.centreT += dt; if (R.centreT > 1.5) { R.centreT = -4; sim.mistake('ON THE CENTRE LINE', 'Stay off the centre line: an oncoming car’s mirror passes very close. Ride in the left part of your lane, a little away from the line.'); } }
    else R.centreT = Math.min(0, R.centreT + dt);
    if (L.d > RULES.RIGHT_PART * L.w && kmh > 20 && Math.abs(P.lean) < 10 * DEG) { R.rightT += dt; if (R.rightT > 6) { R.rightT = -6; sim.mistake('LANE POSITION', 'Ride in the dominant position: the left wheel track of your lane, closest to the line. Drivers see you sooner and are less likely to squeeze past you in your lane (MPI Motorcycle Handbook, p. 25). Keep right only near hill crests and curves.'); } }
    else R.rightT = Math.max(0, R.rightT - dt);
    // passing on the country road: crossing into the other lane needs a left head check
    if (L.country) { const left = L.d < -0.2; if (left && !R.wasLeft) { R.passT = now; if (!(now - (P.shLT ?? -99) < 6)) sim.mistake('NO HEAD CHECK', 'Before you move out to pass, signal and do a head check over your left shoulder (LOOK LEFT twice). Mirrors miss the blind spot (MPI Motorcycle Handbook, p. 29).'); } R.wasLeft = left; }
  }
  // head check before a turn at an intersection
  if (P.inNode && !R.inNode) { R.inNode = P.inNode; R.nodeH = P.h; R.nodeT = now; }
  else if (!P.inNode && R.inNode) {
    const n = R.inNode, turn = wrapA(P.h - R.nodeH); R.inNode = null;
    if (!n.round && Math.abs(turn) > 0.9) {
      const right = turn < 0, t = right ? P.shRT : P.shLT;
      if (!(t >= R.nodeT - RULES.HEAD_S)) sim.mistake('NO HEAD CHECK', 'Before you turn ' + (right ? 'right' : 'left') + ', do a head check over your ' + (right ? 'right' : 'left') + ' shoulder (LOOK ' + (right ? 'RIGHT' : 'LEFT') + ' twice) for a cyclist or car in your blind spot. On a bike, mirrors are small and shake.');
    }
  }
  // build 37 (Rory): the signal SELF-CANCELS after a turn, like the car's: once the bike has turned SIG_CANCEL_DEG or more
  // the way it signalled and the heading has been steady for SIG_STEADY_S, it switches off. A lane change (small
  // heading change) doesn't cancel it: cancel that one by hand, or it's SIGNAL LEFT ON after SIGNAL_M metres.
  if (P.signal !== R.sigOn) { R.sigOn = P.signal; R.sigH = P.h; R.sigDist = 0; R.sigTurned = false; R.steadyT = 0; R.sigBest = 0; R.pkLean = 0; R.pkBar = 0; R.upT = 0; }
  if (P.signal) {
    R.sigDist += v * dt;
    const turned = -Math.sign(P.signal) * wrapA(P.h - R.sigH);          // + = turned the way the signal points (right turn: heading goes down)
    R.sigBest = Math.max(R.sigBest || 0, turned);
    if (Math.abs(wrapA(P.h - R.sigH)) > 1.0) R.sigTurned = true;
    if (R.sigTurned) R.steadyT = Math.abs(P.yawRate || 0) < 0.06 && v > 1 ? R.steadyT + dt : 0;
    // build 39: cancel as the bike comes back up out of the turn (lean and bars back under a third of their most)
    const lean = Math.abs(P.lean || 0), bar = Math.abs(P.bar || 0);
    R.pkLean = Math.max(R.pkLean || 0, lean); R.pkBar = Math.max(R.pkBar || 0, bar);
    const up = lean <= Math.max(1.5 * DEG, R.pkLean * RULES.SIG_BACK) && bar <= Math.max(1.5 * DEG, R.pkBar * RULES.SIG_BACK);
    R.upT = up ? (R.upT || 0) + dt : 0;
    if (R.sigBest > RULES.SIG_CANCEL_DEG * DEG && R.upT >= RULES.SIG_STEADY_S) {
      P.signal = 0; R.sigOn = 0; if (V.log) V.log.push({ t: now, ev: 'signal-cancel' });
    } else if ((R.sigTurned && R.steadyT > 3) || (!R.sigTurned && R.sigDist > RULES.SIGNAL_M)) {
      sim.mistake('SIGNAL LEFT ON', 'Cancel the signal (tap it again) when your lane change is done, or drivers will think you’re about to turn. It only switches itself off after a turn.');
      R.sigH = P.h; R.sigDist = 0; R.sigTurned = false; R.steadyT = 0; R.sigBest = 0;
    }
  }
  // no lane splitting; following distance
  const f = [Math.sin(P.h), Math.cos(P.h)], r = [-f[1], f[0]];
  let gap = Infinity;
  const cars = (sim.SCENARIO === 'country' && window.ROAD_COUNTRY ? window.ROAD_COUNTRY.veh.map(c => ({ c, x: c.x, z: c.z, h: c.h })) : sim.AI.map(c => ({ c, x: c.x, z: c.z, h: c.mesh ? c.mesh.rotation.y : 0 })));
  for (const o of cars) {
    const dx = o.x - P.x, dz = o.z - P.z, al = dx * f[0] + dz * f[1], la = dx * r[0] + dz * r[1];
    const same = Math.sin(o.h) * f[0] + Math.cos(o.h) * f[1] > 0.8;
    if (!same) continue;
    if (Math.abs(al) < 2.6 && Math.abs(la) < 1.8 && v > 1.5 && !R.split.has(o.c) && !(L && L.country && R.passT > now - 20)) {
      R.split.add(o.c); sim.mistake('LANE SPLITTING', 'Never pass slower or stopped vehicles by riding between them or beside them in their lane (MPI Motorcycle Handbook, p. 28). Wait your turn in the line of traffic.');
    }
    if (al > 0 && Math.abs(la) < 1.6) gap = Math.min(gap, al - 3.5);
  }
  if (kmh > 20 && gap / v < RULES.FOLLOW_S) { R.followT += dt; if (R.followT > 3) { R.followT = -5; sim.mistake('FOLLOWING TOO CLOSE', 'Leave at least four seconds behind the vehicle ahead (MPI Motorcycle Handbook, p. 27). Pick a mark it passes and count: one-thousand-one ... one-thousand-four.'); } }
  else R.followT = Math.max(0, R.followT - dt);
}

V.rules = rules;
V.lanePos = lanePos;
V.readyRules = (sim) => buildWorld(sim);
