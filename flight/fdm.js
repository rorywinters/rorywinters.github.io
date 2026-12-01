// ==========================================================
//  SKY READY - FLIGHT MODEL - V1 (draft)
//  A simple Cessna 172-like aeroplane: a rigid body with lift and drag
//  from the angle of attack, stability and damping derivatives, an engine
//  and propeller, and three wheels on springs for the ground roll.
//  Numbers are close to published C172 values, tuned so that:
//    stall about 48 kt flaps up, about 41 kt with full flaps;
//    climb about 700-800 ft/min at 75 kt, full power;
//    top speed about 115 kt level.
//  Axes: the world is Three.js (y up, north = -z, east = +x). The plane's
//  own (body) axes are Three.js local: +x right wing, +y up, -z nose.
//  The aero equations use the usual pilot axes (x nose, y right wing,
//  z down); helpers below swap between the two.
//  Inputs (ctl): elev -1..1 (+ = stick BACK, nose up), ail -1..1 (+ = roll
//  RIGHT), rud -1..1 (+ = yaw RIGHT, nosewheel right), thr 0..1, brake 0..1,
//  flaps 0..3 (0/10/20/30 deg), trim -1..1 (+ = nose up).
// ==========================================================
import * as THREE from 'three';

export const KT = 0.514444, FT = 0.3048, FPM = 0.00508;
const G = 9.81, RHO = 1.225;

export const AC = {
  m: 1043, S: 16.2, b: 11.0, c: 1.49,
  I: new THREE.Vector3(1825, 2667, 1285),          // inertia about local x (pitch), y (yaw), z (roll)
  CL0: 0.31, CLa: 5.14, CLq: 3.9, CLde: 0.43, aStall: 0.268,
  CD0: 0.031, K: 0.054,
  Cm0: 0.03, Cma: -0.89, Cmq: -12.4, Cmde: -1.28, Cmf: -0.045,
  CYb: -0.31, CYdr: 0.187,
  Clb: -0.089, Clp: -0.47, Clr: 0.096, Clda: 0.178, Cldr: 0.0147,
  Cnb: 0.065, Cnp: -0.03, Cnr: -0.099, Cnda: 0.053, Cndr: 0.0657,
  Cmud: 0.02,
  maxDe: 0.30, maxDa: 0.13, maxDr: 0.30, trimDe: 0.10,
  thrustStatic: 2300, power: 70000,                // N, W of thrust power (prop efficiency included)
  FLAPS: [0, 10, 20, 30],
};
// gear and strike points (local metres): nose wheel, left main, right main
export const GEAR = [
  { p: new THREE.Vector3(0, -1.22, -1.55), k: 38000, c: 4200, nose: true },
  { p: new THREE.Vector3(-1.25, -1.22, 0.42), k: 62000, c: 6500 },
  { p: new THREE.Vector3(1.25, -1.22, 0.42), k: 62000, c: 6500 },
];
export const STRIKE = {
  tail: new THREE.Vector3(0, 0.0, 5.5),
  wingL: new THREE.Vector3(-5.5, 1.15, 0.1), wingR: new THREE.Vector3(5.5, 1.15, 0.1),
  prop: new THREE.Vector3(0, -0.95, -2.3),
};

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _r = new THREE.Vector3(), _f = new THREE.Vector3(), _m = new THREE.Vector3();
const _qi = new THREE.Quaternion(), _dq = new THREE.Quaternion();
const UP = new THREE.Vector3(0, 1, 0);

export class Plane {
  constructor(world) {
    this.world = world;            // { groundY(x, z), surface(x, z) -> 'paved' | 'grass' | 'water' }
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3();
    this.q = new THREE.Quaternion(); this.w = new THREE.Vector3();    // angular velocity, local axes (rad/s)
    this.wind = new THREE.Vector3();
    this.opt = { learner: true, pfactor: 1, noStallLimit: false };
    this.out = {};
    this.flapPos = 0;              // degrees, moves slowly toward the selected notch
    this.dropSign = 1; this.inStall = false;
    this.ball = 0; this.t = 0; this.events = []; this.dVf = 0;
    this.contact = [false, false, false]; this.gearLoad = [0, 0, 0];
  }
  // place the plane: hdg in degrees (0 = north, 90 = east)
  reset(o) {
    const h = (o.hdg || 0) * Math.PI / 180;
    this.q.setFromEuler(new THREE.Euler(o.pitch || 0, -h, -(o.bank || 0), 'YXZ'));
    const gam = o.gamma || 0;            // flight path angle (rad), + = climbing
    this.vel.set(Math.sin(h) * Math.cos(gam), Math.sin(gam), -Math.cos(h) * Math.cos(gam)).multiplyScalar((o.kt || 0) * KT);
    this.w.set(0, 0, 0);
    this.flapPos = AC.FLAPS[o.flaps || 0];
    const gy = this.world.groundY(o.x, o.z);
    this.pos.set(o.x, o.onGround ? gy + 1.22 + 0.05 : gy + (o.agl || 300), o.z);
    this.inStall = false; this.ball = 0; this.events = []; this.dVf = 0; this.Vp = undefined; this.airT = o.onGround ? 0 : 30; this.groundT = 0;
    this.crashed = null; this.out = {};
  }
  cl(a, f) {                       // lift coefficient (f = flaps 0..1)
    const aS = AC.aStall - 0.03 * f, cl0 = AC.CL0 + 0.70 * f, max = cl0 + AC.CLa * aS;
    if (a < -0.22) return Math.max(-1.0, cl0 + AC.CLa * -0.22 + (a + 0.22) * 1.5);
    if (a <= aS) return cl0 + AC.CLa * a;
    const over = a - aS;
    let c = max - 2.6 * over;                         // past the stall the lift falls away
    c = Math.max(c, 0.62 * max);
    if (a > 0.6) c = Math.min(c, 1.15 * Math.sin(2 * a) + 0.1);
    return c;
  }
  // one step; returns nothing (read this.out)
  step(dt, ctl) {
    if (this.crashed) return;
    // never let a bad input (NaN) into the physics
    for (const k of ['elev', 'ail', 'rud', 'thr', 'brake', 'trim']) if (!Number.isFinite(ctl[k])) ctl[k] = 0;
    if (!Number.isFinite(ctl.flaps)) ctl.flaps = 0;
    this.t += dt;
    const o = this.out, L = this.opt.learner;
    // flaps move at about 3 deg/s like an electric flap motor
    const ft = AC.FLAPS[ctl.flaps | 0];
    this.flapPos += clamp(ft - this.flapPos, -3.2 * dt, 3.2 * dt);
    const f = this.flapPos / 30;
    // airspeed in body axes
    _qi.copy(this.q).invert();
    _v.copy(this.vel).sub(this.wind).applyQuaternion(_qi);
    const u = -_v.z, vs = _v.x, wz = -_v.y;           // aero: forward, right, down
    const V = Math.max(0.01, _v.length());
    const Ve = Math.max(V, 8);
    let alpha = Math.atan2(wz, Math.max(Math.abs(u), 0.5) * Math.sign(u || 1));
    if (u < 0) alpha = 0;                             // rolling backwards on the ground: no lift
    const fade = clamp((V - 2) / 6, 0, 1);            // no aero forces when nearly stopped
    alpha *= fade;
    const beta = Math.asin(clamp(vs / V, -1, 1)) * fade;
    const qbar = 0.5 * RHO * V * V;
    const p = -this.w.z, qr = this.w.x, r = -this.w.y;   // aero body rates
    const aS = AC.aStall - 0.03 * f;
    // controls -> surfaces
    let elev = ctl.elev;
    // Learner: a soft limit keeps the wing 1 deg short of the stall (except the stall lesson)
    if (L && !this.opt.noStallLimit && elev > 0 && !o.onGround) {
      const room = (aS - 0.02) - alpha;
      if (room < 0.06) elev *= clamp(room / 0.06, 0, 1);
    }
    const de = -elev * AC.maxDe - ctl.trim * AC.trimDe;
    let ail = ctl.ail;
    const bank = this.bankAngle();
    if (L && !o.onGround) {                           // Learner: bank stops at about 50 deg, and the wings creep level
      if (Math.abs(bank) > 0.75 && Math.sign(ail) === Math.sign(bank)) ail *= clamp((0.87 - Math.abs(bank)) / 0.12, 0, 1);
    }
    const da = ail * AC.maxDa, dr = Math.max(-1, Math.min(1, ctl.rud + (ctl.rtrim || 0))) * AC.maxDr;   // f5: + rudder trim (Num 4 / 6)
    // coefficients
    let CL = this.cl(alpha, f) + AC.CLq * qr * AC.c / (2 * Ve) + AC.CLde * de;
    const overS = Math.max(0, alpha - aS);
    let CD = AC.CD0 + AC.K * CL * CL + 0.05 * f + 1.1 * overS + 0.25 * beta * beta;
    const CY = AC.CYb * beta - AC.CYdr * dr;
    // phugoid damper: a small nose-up moment while the plane speeds up (nose-down while it slows),
    // so a hands-off plane settles back to its trimmed speed instead of porpoising up and down
    if (this.Vp === undefined) this.Vp = V;
    const dVdt = (V - this.Vp) / Math.max(dt, 1e-4); this.Vp = V;
    this.dVf += (clamp(dVdt, -5, 5) - this.dVf) * Math.min(1, dt * 2);
    const phug = o.onGround || this.airT < 3 ? 0 : AC.Cmud * clamp(this.dVf, -2, 2);
    let Cm = AC.Cm0 + phug + AC.Cma * alpha + AC.Cmq * qr * AC.c / (2 * Ve) + AC.Cmde * de + AC.Cmf * f - 0.5 * overS;
    const clpK = overS > 0 ? 0.35 : 1;
    let Cl = AC.Clb * beta + AC.Clp * clpK * p * AC.b / (2 * Ve) + AC.Clr * r * AC.b / (2 * Ve) + AC.Clda * da - AC.Cldr * dr;
    let Cn = AC.Cnb * beta + AC.Cnp * p * AC.b / (2 * Ve) + AC.Cnr * r * AC.b / (2 * Ve) - AC.Cnda * (L ? 0.5 : 1) * da + AC.Cndr * dr;
    if (L && !o.onGround) Cl += -0.03 * bank * (1 - Math.min(1, Math.abs(ail) * 3));   // gentle wings-level help
    // the stall: one wing drops
    const stalled = overS > 0.005 && V > 8 && !o.onGround;
    if (stalled && !this.inStall) { this.dropSign = (beta !== 0 ? -Math.sign(beta) : 1) * (Math.random() < 0.75 ? 1 : -1); this.events.push('stall'); }
    this.inStall = stalled;
    if (stalled) Cl += this.dropSign * (L ? 0.022 : 0.04) * clamp(overS / 0.05, 0, 1);
    // forces in aero body axes
    const S = AC.S, ca = Math.cos(alpha), sa = Math.sin(alpha);
    const Lf = qbar * S * CL * fade, Df = qbar * S * CD * fade;
    let Xa = -Df * ca + Lf * sa, Za = -Df * sa - Lf * ca, Ya = qbar * S * CY * fade;
    // engine and propeller
    const thr = clamp(ctl.thr, 0, 1) * (ctl.engine ? 1 : 0), thrE = 0.05 + 0.95 * thr;
    const T = ctl.engine ? Math.max(0, thrE * Math.min(AC.thrustStatic, AC.power / Math.max(u, 1)) - (1 - thr) * 0.004 * qbar * S) : -0.012 * qbar * S;
    Xa += T;
    // moments (N m) in aero axes
    let Lm = qbar * S * AC.b * Cl * fade, Mm = qbar * S * AC.c * Cm * fade, Nm = qbar * S * AC.b * Cn * fade;
    // P-factor / slipstream: nose wants to go LEFT at high power and low speed
    Nm += -thr * 420 * clamp(1 - V / 55, 0.15, 1) * this.opt.pfactor;
    // to local Three axes
    _f.set(Ya, -Za, -Xa);                      // force, local
    _m.set(Mm, -Nm, -Lm);                      // moment, local
    // ground contact
    let onG = false;
    const surf = this.world.surface(this.pos.x, this.pos.z);
    const grass = surf !== 'paved';
    for (let i = 0; i < 3; i++) {
      const g = GEAR[i];
      _r.copy(g.p).applyQuaternion(this.q);                 // arm (world orientation)
      const px = this.pos.x + _r.x, py = this.pos.y + _r.y, pz = this.pos.z + _r.z;
      const gy = this.world.groundY(px, pz);
      const pen = gy - py;
      this.contact[i] = pen > 0; this.gearLoad[i] = 0;
      if (pen <= 0) continue;
      onG = true;
      // velocity of the contact point (world)
      _w.copy(this.w).applyQuaternion(this.q);              // angular velocity in world
      const pv = _v.copy(_w).cross(_r).add(this.vel);
      let Fn = g.k * pen - g.c * pv.y;
      if (Fn < 0) Fn = 0;
      this.gearLoad[i] = Fn;
      // wheel direction on the ground
      const fwd = new THREE.Vector3(0, 0, -1);
      if (g.nose) {
        const gs = Math.hypot(this.vel.x, this.vel.z) / KT;
        const steer = ctl.rud * clamp(0.32 - gs * 0.005, 0.06, 0.32);
        fwd.applyAxisAngle(UP, -steer);
      }
      fwd.applyQuaternion(this.q); fwd.y = 0; fwd.normalize();
      const lat = new THREE.Vector3(-fwd.z, 0, fwd.x);     // right of the wheel
      const vl = pv.x * fwd.x + pv.z * fwd.z, vt = pv.x * lat.x + pv.z * lat.z;
      const mu = grass ? 0.55 : 0.8, rr = grass ? 0.07 : 0.022;
      const brake = g.nose ? 0 : clamp(ctl.brake, 0, 1) * (grass ? 0.35 : 0.5);
      const Fl = -(rr + brake) * Fn * Math.tanh(vl / 0.4);
      const Ft = -mu * Fn * Math.tanh(vt / 0.3);
      const Fw = new THREE.Vector3(fwd.x * Fl + lat.x * Ft, Fn, fwd.z * Fl + lat.z * Ft);
      // to local and add, with its moment
      Fw.applyQuaternion(_qi);
      _f.add(Fw);
      const rl = g.p.clone();
      _m.add(rl.cross(Fw));
      if (pen > 0.45) this.crash(g.nose ? 'The nose wheel hit the ground too hard and the propeller struck the ground.' : 'The plane hit the ground too hard.');
    }
    // the specific force (what the slip ball and you feel), local
    const fx = _f.x / AC.m, fy = _f.y / AC.m;
    // integrate: translation (world)
    const Fworld = _f.clone().applyQuaternion(this.q);
    Fworld.y -= AC.m * G;
    this.vel.addScaledVector(Fworld, dt / AC.m);
    this.pos.addScaledVector(this.vel, dt);
    // rotation (local): I w' = M - w x I w
    const I = AC.I, Iw = new THREE.Vector3(I.x * this.w.x, I.y * this.w.y, I.z * this.w.z);
    const gyro = this.w.clone().cross(Iw);
    _m.sub(gyro);
    this.w.x += _m.x / I.x * dt; this.w.y += _m.y / I.y * dt; this.w.z += _m.z / I.z * dt;
    const wl = this.w.length();
    if (wl > 1e-9) { _dq.setFromAxisAngle(_w.copy(this.w).divideScalar(wl), wl * dt); this.q.multiply(_dq).normalize(); }
    // strike checks
    for (const [k, why] of [['wingL', 'The left wing tip hit the ground.'], ['wingR', 'The right wing tip hit the ground.'], ['prop', 'The propeller hit the ground.']]) {
      _r.copy(STRIKE[k]).applyQuaternion(this.q).add(this.pos);
      if (_r.y < this.world.groundY(_r.x, _r.z) - 0.05) this.crash(why);
    }
    _r.copy(STRIKE.tail).applyQuaternion(this.q).add(this.pos);
    o.tailStrike = _r.y < this.world.groundY(_r.x, _r.z);
    // ground / air timers and touchdowns
    const mains = this.contact[1] || this.contact[2];
    if (mains || this.contact[0]) {
      if (this.airT > 2) this.events.push({ td: true, vs: this.vel.y, nose: this.contact[0] && !mains, x: this.pos.x, z: this.pos.z, hdg: this.heading(), vx: this.vel.x, vz: this.vel.z, kt: V / KT });
      this.airT = 0; this.groundT += dt;
    } else { this.airT += dt; if (this.airT > 0.6) this.groundT = 0; }
    if (this.world.surface(this.pos.x, this.pos.z) === 'water' && this.pos.y - this.world.groundY(this.pos.x, this.pos.z) < 2) this.crash('The plane went into the water.');
    // ball: a little heavy, so it lags
    const ballT = clamp(Math.atan2(-fx, Math.max(fy, 1)) / 0.35, -1, 1);
    this.ball += (ballT - this.ball) * Math.min(1, dt * 4);
    // outputs
    o.kias = V / KT * (V > 9 ? 1 : 0); o.tas = V;
    o.alpha = alpha; o.beta = beta; o.aStall = aS;
    o.stallWarn = alpha > aS - 0.085 && V > 9 && this.airT > 0.3;
    o.stalled = stalled;
    o.onGround = mains || this.contact[0];
    o.agl = this.pos.y - 1.22 - this.world.groundY(this.pos.x, this.pos.z);
    o.altFt = (this.pos.y - 1.22) / FT;
    o.aglFt = o.agl / FT;
    o.vsFpm = this.vel.y / FPM;
    o.hdg = this.heading();
    o.pitch = this.pitchAngle(); o.bank = bank;
    o.gs = Math.hypot(this.vel.x, this.vel.z) / KT;
    o.rpm = ctl.engine ? 650 + 1750 * thr + clamp(V - 20, 0, 60) * 6 * (1 - thr * 0.5) : clamp(V - 25, 0, 60) * 12;
    o.flaps = this.flapPos; o.ball = this.ball; o.g = fy / G;
    o.thrust = T;
  }
  crash(why) { if (!this.crashed) { this.crashed = why; this.events.push({ crash: why }); } }
  heading() { const f = _w.set(0, 0, -1).applyQuaternion(this.q); return ((Math.atan2(f.x, -f.z) * 180 / Math.PI) + 360) % 360; }
  pitchAngle() { const f = _w.set(0, 0, -1).applyQuaternion(this.q); return Math.asin(clamp(f.y, -1, 1)); }
  bankAngle() {              // + = right wing down
    const rgt = new THREE.Vector3(1, 0, 0).applyQuaternion(this.q), up = new THREE.Vector3(0, 1, 0).applyQuaternion(this.q);
    return Math.atan2(-rgt.y, up.y);
  }
}
