// ==========================================================
//  ROAD READY MOTORCYCLE - CONE DRILLS - M1 (moto build 1)
//  In the same PRACTICE LOT as the car (practicelot.js builds the lot), in the
//  empty strip between the angle-parking row and the car's pylon corridor
//  (z 515 to 590). sim.js calls RR_VEHICLE.practiceStep(dt) / practiceHud()
//  instead of the car's pylon drills (they return true while these run).
//  Drills, in order (a green ring shows where to go next):
//   1 Slow ride   : a 1.2 m wide lane of cones, 25 m long: take 8 s or more, no foot down
//   2 Figure 8    : two circles of cones (6 m across), handlebar steering at walking speed
//   3 Swerve      : 30 km/h, a wall of cones in your path: swerve right round it, then back
//   4 Quick stop  : 30 km/h, then stop in the box with BOTH brakes
//  A pylon hit (HIT A PYLON) or a foot down while moving (PUT A FOOT DOWN) is a
//  mistake through sim.js mistake(). Limit 35 km/h in the drill area.
//  Units: metres, seconds. x = east, z = south, y = up.
// ==========================================================
import * as THREE from 'three';
const V = window.RR_VEHICLE;
const DEG = Math.PI / 180;
const D = { active: false, seg: 0, gate: 0, built: false, cones: [], root: null, ring: null, arrow: null, t0: 0, segT: 0, foot: false, stopV: 0, stopX: 0, both: { f: false, r: false }, hits: 0, overT: 0, done: false };
const Z = 548;                                     // the drill row runs along z = 548
const SLOW = { x0: -130, x1: -105, hw: 0.6 };
const F8 = { c1: [-80, Z], c2: [-66, Z], r: 3.0, path: 5.0 };
const SW = { x: 0, wall: 25, hw: 1.6, z: Z };      // swerve: approach from x = -40, cone wall at x = 25 across z = Z
const STOP = { x0: 70, mark: 70, box: 95 };        // brake from the mark at x = 70, stop by x = 95

function cone(x, z, tag) {
  const g = new THREE.Group();
  const c = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.6, 12), new THREE.MeshStandardMaterial({ color: 0xff6a00, roughness: 0.6 })); c.position.y = 0.3; g.add(c);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.08, 12), new THREE.MeshStandardMaterial({ color: 0xffffff })); b.position.y = 0.36; g.add(b);
  g.position.set(x, 0, z); D.root.add(g);
  const k = { x, z, x0: x, z0: z, mesh: g, tag, down: false }; D.cones.push(k); return k;
}
function paint(x0, z0, x1, z1, col = 0xf2f2f2) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(Math.abs(x1 - x0) || 0.12, Math.abs(z1 - z0) || 0.12), new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 }));
  m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, 0.034, (z0 + z1) / 2); D.root.add(m);
}
function build(sim) {
  D.root = new THREE.Group(); D.root.name = 'motoDrills'; sim.scene.add(D.root);
  for (let x = SLOW.x0; x <= SLOW.x1; x += 2.5) { cone(x, Z - SLOW.hw - 0.15, 'slow'); cone(x, Z + SLOW.hw + 0.15, 'slow'); }
  for (const c of [F8.c1, F8.c2]) { cone(c[0], c[1], 'f8'); for (let k = 0; k < 8; k++) cone(c[0] + F8.r * Math.cos(k * Math.PI / 4), c[1] + F8.r * Math.sin(k * Math.PI / 4), 'f8'); }
  paint(-90, Z - 7, -56, Z - 7); paint(-90, Z + 7, -56, Z + 7); paint(-90, Z - 7, -90, Z + 7); paint(-56, Z - 7, -56, Z + 7);   // the figure-8 box
  for (let k = -3; k <= 3; k++) cone(SW.wall, SW.z + k * 0.55, 'wall');                                                       // the wall to swerve round
  for (const x of [SW.wall - 18, SW.wall - 12]) { cone(x, SW.z - 1.6, 'lane'); cone(x, SW.z + 1.6, 'lane'); }                  // entry gate
  paint(STOP.mark, Z - 1.8, STOP.mark, Z + 1.8, 0xffd84a);                                                                    // brake mark
  paint(STOP.box, Z - 1.8, STOP.box, Z + 1.8); paint(STOP.mark, Z - 1.8, STOP.box, Z - 1.8); paint(STOP.mark, Z + 1.8, STOP.box, Z + 1.8);
  for (const x of [STOP.box + 1.2]) for (const s of [-1, 1]) cone(x, Z + s * 2.2, 'stop');
  const gm = new THREE.MeshBasicMaterial({ color: 0x3dff6a, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide });
  D.ring = new THREE.Mesh(new THREE.RingGeometry(1.6, 2.0, 36), gm); D.ring.rotation.x = -Math.PI / 2; D.ring.position.y = 0.05; D.root.add(D.ring);
  D.arrow = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.2, 4), new THREE.MeshBasicMaterial({ color: 0x3dff6a })); D.arrow.rotation.x = Math.PI; D.root.add(D.arrow);
  D.built = true;
}
const f8 = (c, a) => [c[0] + F8.path * Math.cos(a), c[1] + F8.path * Math.sin(a)];
const SEGS = [
  { name: 'Slow ride', start: { x: -142, z: Z, h: Math.PI / 2 }, gates: [[SLOW.x0 - 2, Z, 'Slow ride: ride between the cones as SLOWLY as you can. Take 8 seconds or more. No foot down.'], [SLOW.x1 + 2, Z, 'Keep it slow and steady: clutch slipping a little, eyes up, a touch of rear brake.']] },
  { name: 'Figure 8', gates: [        // left circle turning RIGHT (clockwise seen from above), cross over, right circle turning LEFT
    [...f8(F8.c1, -Math.PI / 2), 'Figure 8: ride to the top of the LEFT circle of cones, then turn RIGHT round it. Turn the handlebars, look where you want to go.'],
    [...f8(F8.c1, Math.PI / 2), 'Keep turning right round the left circle. Head up, look round the circle.'],
    [...f8(F8.c1, Math.PI), 'Keep turning right.'],
    [...f8(F8.c1, -Math.PI / 2), 'Back at the top: now cross over through the middle to the bottom of the RIGHT circle.'],
    [...f8(F8.c2, Math.PI / 2), 'Now turn LEFT round the right circle.'],
    [...f8(F8.c2, -Math.PI / 2), 'Keep turning left round the right circle.'],
    [...f8(F8.c2, Math.PI / 2), 'Back at the bottom: ride out of the box.'],
    [-50, Z, 'Figure 8 done. Ride on to the swerve.']] },
  { name: 'Swerve', gates: [[SW.wall - 15, Z, 'Swerve: get up to about 30 km/h between the two pairs of cones. A wall of cones is ahead.'], [SW.wall, Z + 3.6, 'Swerve RIGHT round the wall: press the right grip forward (counter-steer). No brakes while you swerve.'], [SW.wall + 12, Z, 'Swerve back into the line. Then the quick stop.']] },
  { name: 'Quick stop', gates: [[STOP.mark - 15, Z, 'Quick stop: about 30 km/h. At the yellow line, squeeze BOTH brakes hard and stop in the box. Keep the bike straight.']], stop: true },
];
const placeMarkers = () => {
  const s = SEGS[D.seg], g = s && s.gates[D.gate];
  if (g) { D.ring.position.set(g[0], 0.05, g[1]); D.arrow.position.set(g[0], 3, g[1]); D.ring.visible = D.arrow.visible = true; }
  else if (s && s.stop) { D.ring.visible = false; D.arrow.position.set((STOP.mark + STOP.box) / 2, 3, Z); D.arrow.visible = true; }
  else { D.ring.visible = D.arrow.visible = false; }
};
function hideCarMarkers(sim) {
  const lot = sim.scene.getObjectByName('practiceLot'); if (!lot) return;
  lot.children.forEach(o => { if (o.geometry && (o.geometry.type === 'RingGeometry' || (o.geometry.type === 'ConeGeometry' && o.geometry.parameters.radialSegments === 4))) o.visible = false; });
}
function begin() {
  const sim = V.sim, P = sim.P;
  if (!D.built) build(sim);
  hideCarMarkers(sim);
  D.active = true; D.seg = 0; D.gate = 0; D.hits = 0; D.done = false; D.foot = false; D.overT = 0; D.stopPhase = 0;
  for (const c of D.cones) { c.down = false; c.x = c.x0; c.z = c.z0; c.mesh.position.set(c.x0, 0, c.z0); c.mesh.rotation.set(0, 0, 0); }
  const S = SEGS[0].start; Object.assign(P, { x: S.x, z: S.z, h: S.h, v: 0, lot: false });
  D.t0 = sim.now; D.segT = sim.now; D.slowIn = null; D.slowOut = undefined; D.result = null;
  document.getElementById('goalText').innerHTML = 'MOTORCYCLE CONE DRILLS: no cars, no people. Slow ride, figure 8, swerve and quick stop. Follow the green ring.' +
    '<small>Below about 20 km/h you steer with the handlebars; above it you lean (counter-steer). Hitting a cone or putting a foot down while moving is a mistake. Limit 35 km/h here.</small>';
  placeMarkers();
}
function bikePts(P) { const f = [Math.sin(P.h), Math.cos(P.h)]; return [-0.9, 0, 0.9].map(k => [P.x + f[0] * k, P.z + f[1] * k]); }
export function practiceStep(dt) {
  const sim = V.sim, P = sim.P;
  if (sim.SCENARIO !== 'practice' || (sim.PRACTICE && sim.PRACTICE.mode === 'park')) { D.active = false; return false; }   // MOTO-ALL: PARKING SKILLS (?course=parking) runs the car's parking drills on the bike
  if (!D.active || (D.ring && sim.scene.getObjectByName('practiceLot') && carRingShown(sim))) begin();
  if (P.failed || P.done || D.done) return true;
  const now = sim.now, kmh = Math.abs(P.v) * 3.6;
  // speed in the drill area
  if (kmh > 38) { D.overT += dt; if (D.overT > 1.5) { D.overT = -3; sim.mistake('SPEEDING', 'The limit for the cone drills is 35 km/h. These drills are about control.'); } } else D.overT = Math.max(0, D.overT - dt);
  // cones
  for (const c of D.cones) {
    if (c.down) continue;
    if (bikePts(P).some(([x, z]) => Math.hypot(x - c.x, z - c.z) < 0.42)) {
      c.down = true; c.mesh.rotation.z = Math.PI / 2; c.mesh.position.y = 0.15; D.hits++;
      sim.mistake('HIT A PYLON', c.tag === 'wall' ? 'Swerve sooner and harder: press the grip on the side you want to go (push right to go right).' : c.tag === 'f8' ? 'Turn the handlebars more and look round the circle, not down at the cones.' : 'Keep the bike in the middle of the lane of cones.');
    }
  }
  // a foot down while rolling (not when stopped)
  if (P.footDown && P.v > 0.6 && !D.foot) { D.foot = true; sim.mistake('PUT A FOOT DOWN', 'Keep both feet on the pegs while the bike is moving. At walking speed: a little throttle, slip the clutch, a touch of rear brake, and look ahead.'); }
  if (!P.footDown) D.foot = false;
  const S = SEGS[D.seg];
  if (!S) return true;
  // slow ride timing (the lane is x SLOW.x0 to SLOW.x1)
  if (D.seg <= 1 && D.slowOut === undefined) {
    if (D.slowIn === null && P.x > SLOW.x0) D.slowIn = now;
    if (D.slowIn !== null && D.slowOut === undefined && P.x > SLOW.x1) { D.slowOut = now - D.slowIn; sim.msg('Slow ride: ' + D.slowOut.toFixed(1) + ' s' + (D.slowOut >= 8 ? ' ✔' : ' (try for 8 s or more)'), 3); if (D.slowOut < 8) sim.mistake('SLOW RIDE TOO FAST', 'Take 8 seconds or more through the slow-ride lane. Slip the clutch and use a little rear brake to control the speed.'); }
  }
  // quick stop
  if (S.stop && D.gate >= S.gates.length) {
    if (D.stopPhase === 0 && P.x >= STOP.mark) { D.stopPhase = 1; D.stopV = kmh; D.both = { f: false, r: false }; }
    if (D.stopPhase === 1) {
      if (P.brake || P.fKey || sim.keyBrake || P.fIn > 0) D.both.f = true;
      if (P.rBrake || P.rKey || sim.keyBrake || P.rIn > 0) D.both.r = true;
      if (P.v < 0.05) {
        D.stopPhase = 2; const dist = P.x - STOP.mark, inBox = P.x <= STOP.box;
        const msgs = [];
        if (D.stopV < 25) msgs.push('come in faster (about 30 km/h)');
        if (!(D.both.f && D.both.r)) msgs.push('use BOTH brakes (front F and rear V, or S for both)');
        if (!inBox) msgs.push('stop inside the box');
        if (!inBox || !(D.both.f && D.both.r)) sim.mistake('QUICK STOP', 'Quick stop: ' + msgs.join(', ') + '. The front brake does about 70 % of the stopping (MPI Motorcycle Handbook, p. 24).');
        finish(dist, msgs);
      }
    }
    return true;
  }
  const g = S.gates[D.gate];
  if (g && Math.hypot(P.x - g[0], P.z - g[1]) < 2.4) {
    D.gate++;
    if (D.gate >= S.gates.length && !S.stop) { D.seg++; D.gate = 0; D.segT = now; }
    const n = SEGS[D.seg] && SEGS[D.seg].gates[D.gate]; if (n) sim.msg(n[2], 3);
    placeMarkers();
  }
  return true;
}
function finish(dist, msgs) {
  const sim = V.sim; D.done = true;
  const sec = Math.round(sim.now - D.t0);
  sim.msg('Drills done: ' + D.hits + ' cone' + (D.hits === 1 ? '' : 's') + ', stop ' + dist.toFixed(1) + ' m from ' + Math.round(D.stopV) + ' km/h' + (msgs.length ? '' : ' ✔') + ' · ' + Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'), 8);
  D.result = { hits: D.hits, stopDist: dist, stopKmh: D.stopV, slow: D.slowOut, time: sec, both: D.both };
}
function carRingShown(sim) {
  const lot = sim.scene.getObjectByName('practiceLot');
  return lot.children.some(o => o.visible && o.geometry && o.geometry.type === 'RingGeometry');
}
// build 37: the next two steps after the current gate (short: the words before the first ':' or '.')
function short(t) { const m = String(t).match(/^[^:.]+/); return m ? m[0].trim() : t; }
function upcoming() {
  if (D.done) return [];
  const out = [];
  for (let k = D.seg, i = D.gate + 1; k < SEGS.length && out.length < 2; k++, i = 0) {
    const S = SEGS[k];
    for (; i < S.gates.length && out.length < 2; i++) out.push(short(S.gates[i][2]));
    if (S.stop && out.length < 2 && k === D.seg && D.gate === S.gates.length - 1) out.push('Squeeze both brakes at the yellow line');
  }
  if (out.length < 2) out.push('Drills done');
  return out.slice(0, 2);
}
function gpsLine(id, txt, px, col) {     // the same small line under the GPS that sim.js uses for 'Then:' (#gpsThen), plus #gpsAfter under it
  let el = document.getElementById(id);
  if (!el) { const g = document.getElementById('gps'); if (!g) return; el = document.createElement('div'); el.id = id; g.insertBefore(el, document.getElementById('gpsCount')); }
  const css = 'order:2;width:100%;font-size:' + px + 'px;line-height:1.1;color:' + col + ';font-weight:600';
  if (el.style.cssText !== css) el.style.cssText = css;
  if (el.textContent !== txt) el.textContent = txt;
}
export function practiceHud() {
  const sim = V.sim;
  if (sim.SCENARIO !== 'practice' || (sim.PRACTICE && sim.PRACTICE.mode === 'park')) { const a = document.getElementById('gpsAfter'); if (a && a.textContent) a.textContent = ''; return false; }   // MOTO-ALL: not in parking skills   // build 37: clear our third line
  if (!D.active || carRingShown(sim)) begin();
  const P = sim.P, $ = (id) => document.getElementById(id);
  const S = SEGS[D.seg], g = S && S.gates[D.gate];
  // build 37 (Rory): GPS in three levels like a real one: this instruction big, 'Then: ...' smaller, 'After that: ...' smaller still
  const up = upcoming(), arrow = D.done ? '✔' : '↑';
  const nowTxt = D.done ? 'Drills done. RESET to go again.' : g ? g[2] : S && S.stop ? 'Squeeze both brakes at the yellow line. Stop in the box.' : '';
  const dist = g ? Math.round(Math.hypot(P.x - g[0], P.z - g[1])) + ' m' : '';
  const next = up[0] ? 'Then: ' + up[0] : '', then = up[1] ? 'After that: ' + up[1] : '';
  if (typeof window.RR_GPS_SET === 'function') window.RR_GPS_SET({ now: nowTxt, next, then, dist, arrow });
  else {
    $('gpsArrow').textContent = arrow; $('gpsText').textContent = nowTxt; $('gpsDist').textContent = dist;
    gpsLine('gpsThen', next, 9.5, '#b9cbe2'); gpsLine('gpsAfter', then, 8.5, '#8da3bf');
  }
  $('gpsCount').textContent = 'Cone drills · ' + (S ? (D.seg + 1) + ' of ' + SEGS.length + ': ' + S.name : 'done');
  $('limit').textContent = 35;
  return true;
}
V.practiceStep = practiceStep;
V.practiceHud = practiceHud;
V.DRILLS = D; V.DRILL_SEGS = SEGS; V.DRILL_GEO = { Z, SLOW, F8, SW, STOP };
V.drillsBegin = begin;
