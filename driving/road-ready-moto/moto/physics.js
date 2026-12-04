// ==========================================================
//  ROAD READY MOTORCYCLE - PHYSICS - V8 (moto build 45, Dec 4 2026)
//  V8 (moto build 45): the engine. Every lesson starts with the bike SHUT DOWN (kill switch OFF, engine off):
//  Rory: "the yellow arrow ... point to what needs to be pressed in the order that it needs to be pressed for the
//  simulators to start." No throttle until the kill switch is on RUN and START is pressed (moto/ui.js).
//  A game controller rider gets the engine started for them on the first throttle (no START button on the pad).
//  Lean / steering quicker again (STEER_W, STEER_RATE, LEAN_RATE, LEAN_TAU): at 30-60 km/h the turn builds to 63 % in
//  about 0.35 s (build 43: 0.95 s, V7: 0.40 s), close to the dirt bike's 3x; it stands itself up in about 0.6 s.
//  V7 (Dec 4 2026, moto build 44): quicker, more nimble steering and lean (see TUNE). Rory: "Looking at the
//  street bike, first of all, it doesn't handle very nimbly." About 2 to 2.5x quicker than build 43, still
//  smoother than the dirt bike (motocross mx-7 is about 3x), less lean than the dirt bike, stands itself up.
//  Phones: PHONE_TURN_GAIN, full lean with less turn of the phone.
//  Rory: "at slower speeds it's turning the handlebars, but at higher speeds
//  it's more of a lean than turning the wheel."
//  sim.js calls RR_VEHICLE.step(P, dt, input) instead of the car physics.
//  Steering input s (-1 left ... +1 right): A / D keys (ramped) or the LEAN
//  pad (P.leanIn, -1 ... 1, null when not touched).
//   * Below about 12 km/h: s turns the handlebars (up to 35 deg, less as the
//     speed rises so the bike never turns tighter than it can lean for).
//   * Above about 25 km/h: s asks for a LEAN (up to 40 deg). The lean builds at
//     a limited rate; a short COUNTER-STEER (bars the other way) starts it; let
//     go and the bike stands itself up. Turn radius: tan(lean) = v^2 / (g r).
//   * 12 to 25 km/h: a smooth blend of the two (half and half at about 18-20).
//  Brakes: front (F, FRONT BRAKE) about 70 %, rear (V, REAR BRAKE) about 30 %,
//  S / Space = both. Grip: friction circle; too much lean for the grip, or too
//  hard a front brake while leaned, is a low-side FALL (a CRASH mistake, then
//  the bike is put back at a safe spot, like the car).
//  Gears: 5-speed manual (lever 1-N-2-3-4-5, clutch C) or automatic.
//  Balance: wobble below about 5 km/h; a foot goes down below about 2 km/h.
//  Units: metres, seconds, radians. P.lean > 0 = leaning right.
// ==========================================================
const V = window.RR_VEHICLE;
const G = 9.81, WB = 1.45;
const DEG = Math.PI / 180;
// ==========================================================
//  STEERING FEEL - TUNING (build moto-37, Rory: "too glitchy, the movements are
//  too big and it reacts too fast, add smoothness"). Change the numbers here.
//  Bigger *_W = quicker (snappier); smaller = smoother and slower.
//  Rates are the most the bars / lean can change in one second.
//  All of it uses dt (seconds), so it feels the same at any frame rate.
//  Before build 37: bars 35 deg at 140 deg/s, lean 40 deg at 55 deg/s, keys ramped
//  straight to full in 0.4 s (that was the jerky part).
// ==========================================================
export const TUNE = {
  // V7 / moto-44 (Rory, Dec 4 2026: "it doesn't handle very nimbly"): quicker. Build 43 values are in each line's (was ...).
  STEER_W: 10,           // V8: 10 (V7: 7.5; was 3.0) how fast the A / D keys (and the LEAN pad / tilt) build up: about 0.5 s to full (build 43: about 1.3 s)
  STEER_W_BACK: 9.0,     // (was 3.9) how fast the steering returns to centre when you let go: about 1 s (build 37: 5.0, about 0.8 s)
  STEER_RATE: 4.5,       // V8: 4.5 (V7: 3.2; was 1.1) fastest change of the steering input (full = 1) per second (build 37: 1.4)
  MAX_BAR: 30,           // (was 26) degrees: most the handlebars turn at walking speed (was 35)
  BAR_RATE: 130,         // (was 50) degrees per second the handlebars can turn (was 140)
  LOW_SPEED_G: 0.55,     // (was 0.45) handlebar turns between walking speed and 25 km/h never ask for more than this much sideways g (less lean; was 0.75)
  MAX_LEAN: 28,          // (was 26; the dirt bike leans 40-50; 28 still holds on dry gravel) degrees: most lean at full input at speed (was 40)
  LEAN_RATE: 95,         // V8: 95 (V7: 65; was 24) degrees per second the bike can roll into / out of a lean (was 55)
  LEAN_TAU: 0.07,        // V8: 0.07 (V7: 0.08; was 0.18) seconds: the lean eases toward what you ask for, then the bike stands itself up smoothly when you let go
  COUNTER_MAX: 4,        // (was 3) degrees: biggest counter-steer flick of the bars (was 6)
  WOBBLE: 1.5,           // degrees: balance wobble below 5 km/h (was 4)
  CAM_ROLL_TAU: 0.3,     // (was 0.4) seconds: rider-view camera roll lags the lean this much (0 = locked to the bike; build 37: 0.25)
  CAM_ROLL_K: 0.38,      // how much of the lean the view rolls (0 = level horizon, 1 = full; was 0.55, build 37: 0.45)
  BLEND_LOW: 8, BLEND_HIGH: 24,    // (was 10 / 28) km/h: handlebars below BLEND_LOW, lean above BLEND_HIGH, a gentle mix between (build 37: 12 and 25)
  YAW_TAU: 0.07,         // (was 0.15) seconds: the turn rate eases toward the new value, so going from bars to lean never jolts
  VIEW_PITCH: 0.09,      // radians the rider view looks down (was 0.05): a bit more of the bars, the front fender and the tyre
  PUSH_KMH: 1.6,         // km/h: pushing the bike backwards with your feet (S + Space, or PUSH BACK)
  HEAD_GLANCE_S: 0.35,   // seconds: one LOOK tap (mirror glance) held this long, then back by itself: about 0.5 s in all (build 37: 0.8)
  HEAD_CHECK_S: 0.6,     // seconds: two quick taps (shoulder check) held this long, then back by itself: about 0.8 s in all (build 37: 1.2)
  HEAD_TURN: 9,          // extra head-turn speed (1/s) on top of the car's 6: the head gets there in about 0.15 s
  HEAD_DOUBLE_S: 0.6,    // seconds: a second tap this soon after the first (even if the head is already back) = shoulder check
  PHONE_TURN_GAIN: 1.8,  // V7: phones (turn to steer): full lean with about half as much turn of the phone (1 = as before)
};
export const PHYS = {
  WB, MAX_LEAN: TUNE.MAX_LEAN * DEG, LEAN_RATE: TUNE.LEAN_RATE * DEG, MAX_BAR: TUNE.MAX_BAR * DEG, BAR_RATE: TUNE.BAR_RATE * DEG,
  LOW: TUNE.BLEND_LOW, HIGH: TUNE.BLEND_HIGH,   // km/h: handlebars below LOW, lean above HIGH
  MU: 0.95, MU_GRAVEL: 0.58, MU_WET: 0.78, // grip (friction): dry pavement, gravel, wet (rain) multiplier
  FRONT: 5.6, REAR: 2.6,                   // m/s^2 with each brake fully on (about 70 / 30; both = about 0.84 g)
  GEARS: ['1', 'N', '2', '3', '4', '5'],   // the lever: 1 down, N half a click up, then 2-5
  TOP: { 1: 13, 2: 20, 3: 27, 4: 33, 5: 40 },        // m/s top speed in each gear (47, 72, 97, 119, 144 km/h)
  POW: { 1: 4.6, 2: 3.7, 3: 2.9, 4: 2.2, 5: 1.7 },    // m/s^2 at full throttle (low in the gear)
  MIN: { 1: 0, 2: 2.5, 3: 5.5, 4: 8, 5: 10.5 },       // m/s: slower than this with the clutch out and little throttle = stall
};
const smooth = (x, a, b) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const toward = (x, t, r) => (Math.abs(t - x) <= r ? t : x + Math.sign(t - x) * r);
// build 37: critically damped spring (no overshoot, eases in AND out) with a top rate; small sub-steps so a slow frame can't jump
function ease(P, key, target, dt) {
  const back = Math.abs(target) < Math.abs(P[key] || 0) - 1e-3;
  const w = back ? TUNE.STEER_W_BACK : TUNE.STEER_W, vk = key + 'V';
  let x = P[key] || 0, xv = P[vk] || 0;
  const n = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / n;
  for (let i = 0; i < n; i++) {
    xv += (w * w * (target - x) - 2 * w * xv) * h;
    xv = Math.max(-TUNE.STEER_RATE, Math.min(TUNE.STEER_RATE, xv));
    x += xv * h;
  }
  P[key] = Math.max(-1, Math.min(1, x)); P[vk] = xv;
  return P[key];
}

// what is under the wheels: dry pavement, gravel (country gravel, gravel patches at corners), wet
export function gripAt(P) {
  const sim = V.sim;
  let mu = PHYS.MU, surf = 'pavement';
  if (sim && sim.SCENARIO === 'country' && P.x > 3000) { const q = sim.crProj(P.x, P.z); if (sim.crGravel(q.s)) { mu = PHYS.MU_GRAVEL; surf = 'gravel'; } }
  if (V.surfaceAt) { const s = V.surfaceAt(P.x, P.z); if (s === 'gravel') { mu = PHYS.MU_GRAVEL; surf = 'gravel'; } }
  if (sim && sim.rain) { mu *= PHYS.MU_WET; surf = surf === 'gravel' ? 'wet gravel' : 'wet pavement'; }
  return { mu, surf };
}

// V8: a game controller is plugged in (gamepad.js): it has no START button, so the first throttle starts the engine
function padConnected() { try { return [...(navigator.getGamepads ? navigator.getGamepads() : [])].some(g => g && g.connected); } catch (e) { return false; } }

function fall(P, title, why) {
  if (P.fallen) return;
  P.fallen = { t: 0, side: Math.sign(P.lean) || 1, title, why };
  if (V.sim) { V.sim.msg(title === 'CRASH' ? 'DOWN!' : title, 2); V.sim.beep(70, 0, 0.5, 0.2, 'sawtooth'); }
  if (V.haptic) V.haptic('fall');
  V.log && V.log.push({ t: V.sim ? V.sim.now : 0, ev: 'fall', why });
}

function stall(P) {
  P.stalled = true;
  if (V.sim) { V.sim.msg('STALLED: pull the clutch (C) to restart', 2.5); V.sim.beep(90, 0, 0.35, 0.15, 'sawtooth'); }
}

export function step(P, dt, inp) {
  const sim = V.sim;
  if (V.headStep) V.headStep(P, dt);       // build 37: the head comes back to the front by itself after a LOOK (moto/ui.js)
  if (P.trans !== 'manual' && P.trans !== 'auto') P.trans = 'auto';
  // ---- a fall in progress: the bike slides down, then CRASH and back to a safe spot
  if (P.fallen) {
    const F = P.fallen; F.t += dt;
    P.lean = toward(P.lean, F.side * 80 * DEG, 160 * DEG * dt);
    P.v = Math.max(0, P.v - 6 * dt);
    P.x += Math.sin(P.h) * P.v * dt; P.z += Math.cos(P.h) * P.v * dt;
    if (F.t > 1.3) {
      P.fallen = null;
      if (sim) { sim.mistake('CRASH', F.why); sim.putBack(); }
      onPutBack(P);
    }
    return;
  }
  // ---- inputs
  const keyS = (P.keyR ? 1 : 0) - (P.keyL ? 1 : 0);
  const T = P.padDown ? null : (inp.tilt && inp.tilt.on ? inp.tilt : V.tiltInput ? V.tiltInput() : null);   // phones: TILT (Tilt.read() via tiltdrive.js when .on, or ui.js's fallback)
  P.tiltGas = Math.max(T ? Math.max(0, T.fwd) : 0, inp.sGas || 0); P.tiltBrake = Math.max(T ? Math.min(1, Math.max(0, -T.fwd) * 1.15) : 0, inp.sBrake || 0);   // build pd: + the phone THROTTLE SLIDER (up = throttle, down = both brakes)   // forward = throttle, back = both brakes (front 70 % of it)
  // build 37: keys, LEAN pad and tilt all ease toward what you ask for (TUNE.STEER_*), no steps
  const steerT = T && !keyS ? Math.max(-1, Math.min(1, T.steer * (TUNE.PHONE_TURN_GAIN || 1))) : (P.leanIn !== null && P.leanIn !== undefined) ? P.leanIn : keyS;
  ease(P, 'steerK', steerT, dt);
  const s = Math.max(-1, Math.min(1, P.steerK));
  // build 38 (Rory): PUSH BACK. No reverse gear on a motorcycle: stopped, the rider paddles it backwards with both feet
  // at walking pace. The engine and gear don't matter; the bars still steer it (backing up turns the other way).
  if (P.stand && (P.pushBack || Math.abs(P.v || 0) > 0.3)) { P.stand = false; if (V.sim) V.sim.msg('Kickstand up', 1.2); }   // MOTO-ALL: pushing or riding off puts the kickstand up
  if (P.pushBack && (P.v || 0) < 0.3) {
    P.v = 0; P.pushing = true; P.footDown = true; P.hold = 0;
    P.pv = toward(P.pv || 0, TUNE.PUSH_KMH / 3.6, 1.2 * dt);
    P.barLow = toward(P.barLow || 0, s * PHYS.MAX_BAR, PHYS.BAR_RATE * dt); P.bar = P.barLow; P.counter = 0;
    P.lean = toward(P.lean || 0, 0, 30 * DEG * dt); P.wob = 0;
    P.h += P.pv * Math.tan(P.bar) / WB * dt;
    P.x -= Math.sin(P.h) * P.pv * dt; P.z -= Math.cos(P.h) * P.pv * dt;
    P.yawRate = 0; P.radius = Infinity; P.decel = 0; P.wheel = P.bar / DEG;
    return;
  }
  P.pushing = false; P.pv = 0;
  const gas = Math.max(P.gas || 0, inp.gas ? 0.7 : 0, P.tiltGas);
  const front = Math.max(P.brake ? 1 : 0, P.fKey ? 1 : 0, inp.brake ? 0.75 : 0, P.fIn || 0, P.tiltBrake * 0.7);      // S / Space = both brakes, front a little gentler than a full grab; tilt back = both, blended
  const rear = Math.max(P.rBrake ? 1 : 0, P.rKey ? 1 : 0, inp.brake ? 1 : 0, P.rIn || 0, P.tiltBrake);
  const clutch = !!(P.clutch || inp.clutch);
  const man = P.trans === 'manual';
  const v = Math.max(0, P.v), kmh = v * 3.6;
  // ---- V8: the engine has to be running (kill switch RUN + START, moto/ui.js) before the throttle does anything
  if (!P.engine && gas > 0.05) {
    if (padConnected()) { P.kill = 'run'; P.engine = true; if (sim) sim.msg('Engine started (game controller)', 1.5); }
    else if (sim && sim.now - (P.engWarnT ?? -99) > 4) { P.engWarnT = sim.now; sim.msg(P.kill !== 'run' ? 'The engine is off: flip the KILL switch to RUN (I), then START (O)' : 'The engine is off: press START (O)', 2.5); }
  }
  // ---- engine and gears
  let drive = 0, creep = 0;
  if (man) {
    if (P.stalled && clutch) { P.stalled = false; sim && sim.msg('Engine running', 1.2); }
    const g = P.gear;
    if (g !== 'N' && !P.stalled && !clutch && P.engine) {     // V8: no stall with the engine off
      drive = gas * PHYS.POW[g] * Math.max(0, 1 - v / PHYS.TOP[g]);
      if (g === '1') creep = 1.8;                                       // first gear idles along at about 6 km/h
      if (v < PHYS.MIN[g] && gas < 0.25 && g !== '1') stall(P);
      else if (g === '1' && v < 0.4 && front + rear > 0.3) stall(P);  // stopped in gear with the clutch out
      if (v > PHYS.TOP[g] + 0.5) drive -= 2.5;
      if (gas < 0.02 && v > 1) drive -= 0.5 + v * 0.04 * (6 - +g) / 5;  // engine braking, stronger in low gears
    }
  } else {
    if (P.gear !== 'N') {
      const ag = v < 5.5 ? 1 : v < 10 ? 2 : v < 15 ? 3 : v < 21 ? 4 : 5;
      P.autoG = ag;
      drive = gas * PHYS.POW[ag] * Math.max(0, 1 - v / PHYS.TOP[5]);
      if (gas < 0.02 && v > 1) drive -= 0.35 + v * 0.02;              // a little engine braking
    }
  }
  if (!P.engine) { drive = 0; creep = 0; }     // V8: engine off = no drive, no idle creep, no engine braking
  // throttle hold (SETTINGS > SPEED HOLD, like the car): let go above 15 km/h and the bike keeps that speed until you brake
  const gasOn = gas > 0.02, inGear = !!P.engine && (man ? (P.gear !== 'N' && !clutch && !P.stalled) : P.gear !== 'N');   // V8: no speed hold with the engine off
  if (!inp.holdOn || front + rear > 0 || !inGear) { P.hold = 0; P.wasGas = gasOn; }
  else if (gasOn) { P.hold = 0; P.wasGas = true; }
  else if (P.wasGas) { P.wasGas = false; if (v > 4.2) P.hold = v; }
  let acc = drive - (0.12 + 0.0014 * v * v);                            // rolling + air
  if (P.hold && !gasOn) acc = Math.max(-1.5, Math.min(2, (P.hold - v) * 1.5));
  if (creep && !P.stalled && front + rear === 0 && gas === 0 && v < creep) acc += 0.9;
  // ---- brakes and grip (friction circle)
  const { mu, surf } = gripAt(P);
  P.surf = surf; P.mu = mu;
  if (V.haptic && surf.includes('gravel') && v > 2) V.haptic('gravel');
  let brakeDec = front * PHYS.FRONT + rear * PHYS.REAR;
  const lat = Math.tan(Math.abs(P.lean || 0));                          // sideways grip used by the lean (in g)
  const room = Math.sqrt(Math.max(0, mu * mu - lat * lat)) * G;          // braking grip left
  P.skid = '';
  // the front tyre does the braking AND holds the lean: too much front brake for what grip is left = the front tucks (low-side)
  if (v > 3 && front > 0.3 && Math.abs(P.lean) > 8 * DEG && front * PHYS.FRONT > 0.68 * room)
    return fall(P, 'CRASH', 'Too much front brake while leaning (' + Math.round(Math.abs(P.lean) / DEG) + '\u00b0) on ' + surf + ': the front tyre slid out (a low-side). Brake before the curve, while the bike is straight up.');
  // gravel: a hard front brake locks the front wheel (it carries most of the braking, and loose stones roll under it)
  if (v > 3 && surf.includes('gravel') && front * PHYS.FRONT > 0.8 * room) return fall(P, 'CRASH', 'The front wheel locked on gravel. On gravel, brake gently and use more rear brake.');
  if (v > 0.3 && brakeDec > room) {
    const leanDeg = Math.abs(P.lean) / DEG;
    if (front > 0.3 && leanDeg > 8) return fall(P, 'CRASH', 'Too much front brake while leaning (' + Math.round(leanDeg) + '°) on ' + surf + ': the front tyre slid out (a low-side). Brake before the curve, while the bike is straight up.');
    P.skid = front > 0.3 ? 'front' : 'rear';
    if (V.haptic) V.haptic(P.skid === 'front' ? 'lock' : 'slide');
    brakeDec = room * 0.92;                                             // the tyre skids: less braking
  }
  if (lat > mu + 0.02 && v > 2) return fall(P, 'CRASH', 'Too much lean for the grip on ' + surf + ' (' + Math.round(Math.abs(P.lean) / DEG) + '°). Slow down before the curve so you need less lean.');
  if (brakeDec > 0 && v > 0) acc -= brakeDec;
  let nv = v + acc * dt;
  if (nv < 0) nv = 0;
  if (nv < 0.03 && (front + rear > 0 || (!drive && !creep) || P.stalled)) nv = 0;
  P.v = nv;
  P.decel = Math.max(0, -acc);
  // low-speed drop: front brake grabbed with the bars turned a lot
  if (v > 0.6 && v < 3 && front > 0.5 && Math.abs(P.bar || 0) > 24 * DEG && !P.footDown)
    return fall(P, 'CRASH', 'You grabbed the front brake with the handlebars turned at low speed, and the bike tipped over. At walking speed, straighten the bars before you brake, and use the rear brake.');
  // ---- steering: handlebars at low speed, lean at speed
  const a = smooth(kmh, PHYS.LOW, PHYS.HIGH);                           // 0 = handlebars, 1 = lean
  const barMax = Math.min(PHYS.MAX_BAR, Math.atan(TUNE.LOW_SPEED_G * G * WB / Math.max(0.01, v * v)));
  const barLowT = s * barMax;
  P.barLow = toward(P.barLow || 0, barLowT, PHYS.BAR_RATE * dt);
  const yawLow = v * Math.tan(P.barLow) / WB;
  const leanEqLow = Math.atan(v * yawLow / G);
  const leanT = (1 - a) * leanEqLow + a * s * PHYS.MAX_LEAN;
  const before = P.lean || 0;
  const leanStep = (leanT - before) * (1 - Math.exp(-dt / TUNE.LEAN_TAU));                    // build 37: eased (no snap at the start or end) ...
  const leanMax = (PHYS.LEAN_RATE * (0.6 + 0.4 * a) + (1 - a) * 2) * dt;                       // ... and never faster than LEAN_RATE
  P.lean = before + Math.max(-leanMax, Math.min(leanMax, leanStep));
  // counter-steer: to start a lean to the right, the bars turn briefly LEFT (push the right grip)
  const cs = -Math.max(-TUNE.COUNTER_MAX * DEG, Math.min(TUNE.COUNTER_MAX * DEG, (leanT - P.lean) * 0.5));
  const steadyBar = Math.atan(WB * G * Math.tan(P.lean) / Math.max(1, v * v));
  P.bar = (1 - a) * P.barLow + a * (cs + steadyBar);
  P.counter = a > 0.5 && Math.abs(cs) > 1 * DEG && Math.sign(cs) !== Math.sign(leanT || 1) ? Math.sign(cs) : 0;
  const yawHigh = v > 0.5 ? G * Math.tan(P.lean) / v : 0;
  const yaw = (1 - a) * yawLow + a * yawHigh;
  const yawS = (P.yawRate || 0) + (yaw - (P.yawRate || 0)) * (1 - Math.exp(-dt / TUNE.YAW_TAU));   // build 39: eased turn rate
  P.yawRate = yawS;
  P.radius = Math.abs(yawS) > 1e-4 ? v / Math.abs(yawS) : Infinity;
  P.h -= yawS * dt;
  P.x += Math.sin(P.h) * P.v * dt; P.z += Math.cos(P.h) * P.v * dt;
  // ---- balance at walking speed
  const k = P.v * 3.6;
  if (k < 2 && (front + rear > 0 || P.v === 0)) { if (!P.footDown && P.v < 0.3) P.footDown = true; }
  if (k > 3.2 || (k > 0.8 && gas > 0.05 && front + rear === 0)) P.footDown = false;     // feet up as soon as you ride off
  P.wobT = (P.wobT || 0) + dt;
  const wobAmp = k > 0.3 && k < 5 && !P.footDown ? (1 - k / 5) * TUNE.WOBBLE * DEG : 0;
  P.wob = wobAmp * (Math.sin(P.wobT * 2.1) * 0.7 + Math.sin(P.wobT * 3.7 + 1) * 0.3);      // build 37: smaller, slower sway
  if (P.footDown) P.lean = toward(P.lean, P.v < 0.05 ? -3 * DEG : 0, 30 * DEG * dt);   // stopped: leaning a little onto the left foot
  P.wheel = (P.bar || 0) / DEG;       // for the HUD (degrees of handlebar)
  // ---- log for tests
  if (V.trace) V.trace.push({ t: sim ? +sim.now.toFixed(2) : 0, kmh: +k.toFixed(1), lean: +(P.lean / DEG).toFixed(1), bar: +(P.bar / DEG).toFixed(1), r: isFinite(P.radius) ? +P.radius.toFixed(1) : null, s: +s.toFixed(2), cs: P.counter });
}

export function onReset(P) {
  Object.assign(P, { lean: 0, bar: 0, barLow: 0, steerK: 0, steerKV: 0, leanIn: null, fallen: null, footDown: true, wob: 0, rBrake: false, fKey: false, rKey: false, fIn: 0, rIn: 0,
    skid: '', counter: 0, yawRate: 0, radius: Infinity, autoG: 1, decel: 0, stand: false,   // MOTO-ALL: stand = kickstand down
    engine: false, kill: 'off', engWarnT: -99 });   // V8: every lesson starts with the bike shut down (kill switch OFF, engine off)
  if (!P.trans || P.trans === 'auto') { P.trans = 'auto'; P.gear = 'D'; } else P.gear = 'N';
  P.belt = false;       // the helmet goes on first (K)
}
export function onPutBack(P) {
  Object.assign(P, { lean: 0, bar: 0, barLow: 0, steerK: 0, steerKV: 0, fallen: null, footDown: true, skid: '', stalled: false });
  if (P.trans === 'manual') P.gear = 'N';
}

// gear lever: 1-N-2-3-4-5 (manual, clutch in), or D / N (automatic)
export function shift(g) {
  const P = V.sim.P, sim = V.sim;
  // MOTO-ALL: a motorcycle has no Park or Reverse. P (the car's Park key) = neutral + kickstand down (stopped only); P again = stand up.
  // A course that asks for Park (practice-lot parking, parking garage) counts the bike as parked in N on its kickstand.
  if (g === 'P') {
    if (P.stand) { P.stand = false; sim.msg('Kickstand up', 1.2); return; }
    if (Math.abs(P.v || 0) > 0.1 || P.pushing) { sim.msg('Stop the bike first, then put the kickstand down', 1.8); return; }
    if (P.trans === 'manual' && P.gear !== 'N') { sim.msg('Shift to N (Neutral) first: hold the clutch (C), tap N. Then the kickstand (P).', 2.5); return; }
    P.gear = 'N'; P.stand = true; sim.msg('Neutral, kickstand down: parked', 1.8); return;
  }
  if (g === 'R') { sim.msg('No reverse on a motorcycle: hold S + Space (PUSH BACK) to push it backwards', 2.5); return; }
  if (P.stand && g !== 'N') { P.stand = false; sim.msg('Kickstand up', 1.2); }
  if (P.trans !== 'manual') {
    if (g === 'N' || g === 'D') P.gear = g;
    else if (/^[1-5]$/.test(g)) P.gear = 'D';
    return;
  }
  if (!PHYS.GEARS.includes(g) || g === P.gear) return;
  if (!(P.clutch || sim.keyClutch)) { sim.beep(140, 0, 0.3, 0.12, 'sawtooth'); sim.msg('Pull the clutch (C) to shift', 1.5); return; }
  P.gear = g;
}
export function shiftStep(k) {       // sim.js: Page Up = -1 (up a gear), Page Down = +1
  const P = V.sim.P;
  if (P.trans !== 'manual') return shift(k < 0 ? 'D' : 'N');
  const L = PHYS.GEARS, i = L.indexOf(P.gear);
  shift(L[Math.max(0, Math.min(L.length - 1, i - k))]);
}

Object.assign(V, { step, onReset, onPutBack, shift, shiftStep, PHYS, TUNE, gripAt });
