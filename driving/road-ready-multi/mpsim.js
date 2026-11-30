// ==========================================================
//  ROAD READY MULTIPLAYER - SIM LAYER - S2 (multi build 2)
//  The multiplayer page runs the MAIN simulator (../road-ready/sim.js), so it
//  always has everything the single-player drive has. This file is the
//  multiplayer part only. It talks to sim.js through window.RR_MP (MPH):
//    MPH.others()     the other players in town (sim.js counts them for
//                     right-of-way, the traffic, the people walking, crashes)
//    MPH.crash(D)     you touched player D: a CRASH for both drivers
//    MPH.spawnSpot()  your start spot at the traffic lights; MPH.goal() the GOAL text
//    MPH.hostStep()   host: make traffic where the other players are going
//    MPH.frame()      every frame: draw the other players (and, on a joiner, the
//                     host's traffic and people walking), keep the clock in step
//    MPH.sim          what sim.js lets us use (clock, traffic list, car meshes...)
//  and gives multi.js (lobby + network) window.ROAD.mp: start / pack / applyState /
//  packWorld / applyWorld / addPlayer / remove / hostLeft / crashFrom.
//  Shared clock: everyone uses the host's 'now', so the traffic lights and the
//  times cars stop at a four-way stop are the same on every screen.
//  Other players' cars: solid cars in the player's colour with a name label
//  (the label bubble from ghosts.js, the class ghost cars), drawn 0.15 s in the
//  past and slid smoothly between updates.
// ==========================================================
import { labelTex } from '../road-ready/ghosts.js?v=2';

const MPH = window.RR_MP, S = MPH.sim, R = window.ROAD;
const { THREE, NODES, DIRS, SIG, SIG_NODE, LANE, MAT, scene, P } = S;
const SLOT_COL = [0xe23b3b, 0x2f7fe0, 0xf2c21a, 0x2fae55];
const SLOT_CSS = ['#e23b3b', '#2f7fe0', '#f2c21a', '#2fae55'];
const SLOT_SIDE = [0, 3, 2, 1];          // player 1 drives north, 2 east, 3 south, 4 west (all start round the traffic lights)
const SLOT_WORD = ['north', 'east', 'south', 'west'];
const STATES = ['approach', 'waiting', 'crossing', 'exit'];
const BUF = 0.15;                        // seconds behind the newest update that other cars are drawn (smooth movement)
const r2 = (v) => Math.round(v * 100) / 100, r3 = (v) => Math.round(v * 1000) / 1000;
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const rnd = (a, b) => a + Math.random() * (b - a);

const MP = { myId: 0, remotes: new Map(), finished: 0, respawns: 0, onCrash: null };
let others = [], wasDone = false, carIds = 1, pedIds = 1;
MPH.lobby = true; MPH.on = false; MPH.host = false;
MPH.others = () => others;
MPH.spawnSpot = () => spawnSpot(MP.myId);
MPH.goal = () => goalMP();
MPH.crash = (D) => { if (MP.onCrash) MP.onCrash(D.id, r2(P.x), r2(P.z)); };      // where it happened (you are put back right after)
MPH.onReset = () => { MP.respawns++; if (MPH.host && R.AREA === 't') clearAround(P.x, P.z, 12); };
MPH.hostStep = hostPrepare;
MPH.frame = frame;

function spawnSpot(k) {
  const a = SLOT_SIDE[k % 4], d = DIRS[a], r = S.right(d), n = SIG_NODE;
  return { a, x: n.x - d[0] * 38 + r[0] * LANE, z: n.z - d[1] * 38 + r[1] * LANE, h: Math.atan2(d[0], d[1]) };
}
const goalMP = () => 'You are <b style="color:' + SLOT_CSS[MP.myId % 4] + ';letter-spacing:0">player ' + (MP.myId + 1) + '</b>. Go straight through the traffic lights, heading <b style="letter-spacing:0">' + SLOT_WORD[MP.myId % 4].toUpperCase() +
  '</b>, then follow the GPS through 8 intersections and back to the start.<small>The other players are real cars: they take turns with you at four-way stops (first to stop goes first), at the lights and at the roundabouts, and touching another player is a crash for both drivers. Each mistake costs 1 point (MISTAKES shows the list). RESET puts only you back at your start spot.<br>LEAVE (top bar) goes back to the lobby.</small>';
function clearAround(x, z, r) {
  if (!MPH.host) return;
  S.AI = S.AI.filter(c => { const bad = Math.hypot(c.x - x, c.z - z) < r; if (bad) S.removeCar(c); return !bad; });
}

// ---------------- the shared town ----------------
function worldInit() {          // host: a new school zone, parked cars and light timing for this drive
  S.placeSchool(); S.fillLot();
  SIG.t0 = S.now - rnd(0, SIG.cyc);
  return worldNow();
}
function worldNow() {
  return { now: r3(S.now), t0: r3(SIG.t0), school: [S.school.n0.id, S.school.n1.id], parked: S.PARKED.map(c => [r2(c.x), r2(c.z), r3(c.h), c.col]) };
}
function start(o) {             // o = { host, myId, world, roster }
  Object.assign(MPH, { on: true, host: !!o.host, lobby: false });
  MP.myId = o.myId;
  S.AI.forEach(S.removeCar); S.AI = []; aiById.clear();
  S.PEDS.forEach(p => S.removeMesh(p.mesh)); S.PEDS = []; pedById.clear();
  S.WALK.forEach(w => S.removeMesh(w.mesh)); S.WALK = [];
  NODES.forEach(n => { n.mpPrepT = undefined; });
  if (!MPH.host) { S.now = o.world.now; SIG.t0 = o.world.t0; S.fillLot(o.world.parked); S.placeSchool(o.world.school); }
  for (const p of o.roster || []) addPlayer(p.id, p.name);
  S.act('SCEN3');               // town, intersections only -> sim.js reset() -> mpReset(): you at your start spot
}

// ---------------- your car, about 10 times a second ----------------
function pack() {
  const br = P.brake || S.keyBrake || (P.gear === 'P' && Math.abs(P.v) < 0.1) ? 1 : 0;
  return { t: 'st', id: MP.myId, tm: r3(S.now), x: r2(P.x), z: r2(P.z), h: r3(P.h), v: r2(P.v), yw: r2(P.yaw || 0), sg: P.signal, br, li: P.lights ? 1 : 0,
    nd: P.node ? P.node.id : -1, a: P.a ?? 0, s: r2(P.s ?? 999), sl: P.stoppedAtLine ? 1 : 0, in: P.inNode ? P.inNode.id : -1, ar: P.arrEff == null ? null : r3(P.arrEff),
    ss: P.signalAtLine || 0, rs: MP.respawns, gt: r2(P.graceT || 0), ae: R.AREA, f: P.failed ? 1 : 0, d: P.done ? 1 : 0,
    st: P.stops || 0, tot: S.planTotal(), pt: S.MISTAKES.length, fi: MP.finished };
}

// ---------------- the other players ----------------
function remote(id, name) {
  let D = MP.remotes.get(id);
  if (!D) {
    D = { remote: true, id, name: name || 'Player ' + (id + 1), x: 0, z: 0, h: 0, v: 0, yaw: 0, signal: 0, node: null, a: 0, s: 999, stoppedAtLine: false, inNode: null, arrEff: null,
      signalAtLine: 0, area: 't', buf: [], shown: false, stops: 0, tot: 8, points: 0, finished: 0, failed: false, done: false, prepNode: null };
    D.mesh = S.carMesh(SLOT_COL[id % 4], 'sedan'); D.mesh.visible = false;
    makeLabel(D);
    MP.remotes.set(id, D);
  } else if (name && name !== D.name) { D.name = name; makeLabel(D); }
  return D;
}
function makeLabel(D) {            // the bubble-and-arrow label of the class ghost cars (ghosts.js), with the player's name
  if (D.label) { scene.remove(D.label); D.label.material.map.dispose(); D.label.material.dispose(); }
  const sm = new THREE.SpriteMaterial({ map: labelTex(THREE, D.name, SLOT_CSS[D.id % 4]), transparent: true, depthTest: false, depthWrite: false });
  D.label = new THREE.Sprite(sm); D.label.center.set(0.5, 0); D.label.renderOrder = 999; D.label.visible = false; scene.add(D.label);
}
// in the drive but no update yet: park their car at their start spot now, so nobody (and no traffic) drives into it meanwhile
function addPlayer(id, name) {
  if (id === MP.myId || MP.remotes.has(id)) return;
  const D = remote(id, name), sp = spawnSpot(id);
  Object.assign(D, { x: sp.x, z: sp.z, h: sp.h, v: 0, a: sp.a, shown: true });
  D.mesh.visible = true; D.mesh.position.set(sp.x, 0, sp.z); D.mesh.rotation.y = sp.h; S.rrPose(D.mesh, sp.x, sp.z, sp.h);
  clearAround(sp.x, sp.z, 14);
  listOthers();
}
function applyState(m, name) {
  if (m.id === MP.myId) return;
  const D = remote(m.id, name);
  if (D.lastTm != null && m.tm <= D.lastTm && m.tm > D.lastTm - 1) return;     // old news (out of order)
  D.lastTm = m.tm;
  if (m.rs !== D.rs) { D.rs = m.rs; D.buf = []; clearAround(m.x, m.z, 14); }     // RESET: they jump to their start spot (no sliding across town); host clears it
  if (m.gt !== D.gt) { if (D.gt !== undefined && m.ae === 't') clearAround(m.x, m.z, 3.5); D.gt = m.gt; }   // put back after a curb / crash: nothing may be left inside their car
  if (m.ae !== D.area) D.buf = [];
  D.buf.push([S.now, m.x, m.z, m.h, m.v]); if (D.buf.length > 40) D.buf.shift();       // keyed by when it arrived (our clock)
  Object.assign(D, { signal: m.sg, brake: !!m.br, lights: !!m.li, yaw: m.yw || 0, node: m.nd >= 0 ? NODES[m.nd] : null, a: m.a, s: m.s, stoppedAtLine: !!m.sl,
    inNode: m.in >= 0 ? NODES[m.in] : null, arrEff: m.ar, signalAtLine: m.ss, area: m.ae || 't', failed: !!m.f, done: !!m.d,
    stops: m.st, tot: m.tot || 8, points: m.pt || 0, finished: m.fi || 0, heard: performance.now() });
  if (!D.shown) { D.shown = true; Object.assign(D, { x: m.x, z: m.z, h: m.h, v: m.v }); }
  listOthers();
}
function removeRemote(id, why) {
  const D = MP.remotes.get(id);
  if (!D) return;
  S.removeMesh(D.mesh); scene.remove(D.label); MP.remotes.delete(id);
  listOthers();
  S.msg(D.name + (why || ' left the drive.'), 4);
}
// the players sim.js counts as traffic: everyone in town
function listOthers() { others = [...MP.remotes.values()].filter(D => D.shown && D.area === 't'); }

// ---------------- host: the traffic and the people walking, about 10 times a second ----------------
function carInfo(c) {
  if (!c.mpId) c.mpId = carIds++;
  if (c.mpPath !== c.path) {        // where its path starts (metres before the intersection), to build the same path on the other laptops
    const d = DIRS[c.a], p0 = c.path.pts[0];
    c.mpS0 = r2(-((p0[0] - c.node.x) * d[0] + (p0[1] - c.node.z) * d[1])); c.mpPath = c.path;
  }
  if (c.mpCol === undefined) { const b = c.mesh.children[0]; c.mpCol = b && b.material && b.material.color ? b.material.color.getHex() : 0xc0392b; }
  return c;
}
function packWorld() {
  return { t: 'w', tm: r3(S.now), t0: r3(SIG.t0),
    cars: S.AI.map(c => { carInfo(c); return [c.mpId, c.node.id, c.a, c.turn, c.mpS0, STATES.indexOf(c.state), r2(c.u), r2(c.v), c.arr == null ? null : r3(c.arr), c.braking ? 1 : 0,
      c.mpCol, c.mesh.userData.style || '', c.commitY === undefined ? -1 : c.commitY ? 1 : 0, r2(c.waitT || 0), r2(c.off || 0), r3(c.yawO || 0), c.passSig || '']; }),
    peds: S.PEDS.map(p => { if (!p.mpId) p.mpId = pedIds++; return [p.mpId, p.node.id, p.side, p.dir, r2(p.off), r2(p.t), r2(p.speed)]; }) };
}
const aiById = new Map(), pedById = new Map(), clk = { samples: [], off: 0, set: false };
function applyWorld(m) {           // joiner: the host's traffic
  if (MPH.host) return;
  // keep our clock on the host's: offset = host time - our wall clock; the biggest in the last second is the least delayed message
  const pw = performance.now() / 1000;
  clk.samples.push([pw, m.tm - pw]);
  while (clk.samples.length > 1 && clk.samples[0][0] < pw - 1) clk.samples.shift();
  clk.off = Math.max(...clk.samples.map(q => q[1]));
  if (!clk.set) { clk.set = true; jump(m.tm - S.now); }
  SIG.t0 = m.t0;
  const seen = new Set();
  for (const [id, nd, a, turn, s0, st, u, v, arr, br, col, style, cy, wt, off, yo, ps] of m.cars) {
    seen.add(id);
    let c = aiById.get(id);
    if (!c) {
      c = { mpId: id, mpS0: s0, node: NODES[nd], a, turn, path: S.buildPath(NODES[nd], a, turn, s0), mesh: S.carMesh(col, style || undefined), buf: [], u, v, cruise: 10.5, x: 0, z: 0, h: 0, off, yawO: yo };
      Object.assign(c, S.pathPos(c));
      S.AI.push(c); aiById.set(id, c);
    } else if (c.node.id !== nd || c.a !== a || c.turn !== turn || c.mpS0 !== s0) {     // it drove on to the next intersection
      Object.assign(c, { node: NODES[nd], a, turn, mpS0: s0, path: S.buildPath(NODES[nd], a, turn, s0), buf: [], u });
    }
    Object.assign(c, { state: STATES[st] || 'approach', v, arr, braking: !!br, commitY: cy < 0 ? undefined : !!cy, waitT: wt, passSig: ps, yawO: yo });
    c.buf.push([S.now, u, off]); if (c.buf.length > 20) c.buf.shift();
  }
  S.AI = S.AI.filter(c => { if (seen.has(c.mpId)) return true; S.removeCar(c); aiById.delete(c.mpId); return false; });
  const seenP = new Set();
  for (const [id, nd, side, dir, off, t, speed] of m.peds) {
    seenP.add(id);
    let p = pedById.get(id);
    if (!p) {
      const n = NODES[nd], d = DIRS[side], cw = n.round ? S.RB.cw : S.CW;
      p = { mpId: id, node: n, side, mid: [n.x - d[0] * cw, n.z - d[1] * cw], r: S.right(d), dir, t, off, speed, mesh: S.pedMesh(), x: 0, z: 0, buf: [] };
      S.PEDS.push(p); pedById.set(id, p); S.placePed(p);
    }
    p.t = t; p.buf.push([S.now, off]); if (p.buf.length > 20) p.buf.shift();
  }
  S.PEDS = S.PEDS.filter(p => { if (seenP.has(p.mpId)) return true; S.removeMesh(p.mesh); pedById.delete(p.mpId); return false; });
}
// value at time t from rows [time, value...] (straight line between rows; holds the ends)
function sampleAt(buf, t, k) {
  if (!buf.length) return null;
  if (t <= buf[0][0]) return buf[0][k];
  for (let q = buf.length - 1; q > 0; q--) {
    const a = buf[q - 1], b = buf[q];
    if (t >= a[0] && t <= b[0]) { const f = (t - a[0]) / Math.max(1e-6, b[0] - a[0]); return k === 3 ? a[3] + wrapA(b[3] - a[3]) * f : a[k] + (b[k] - a[k]) * f; }
  }
  return null;
}
const camPos = { x: 0, y: 0, z: 0 };
function frame() {
  if (!MPH.host && clk.set) {              // joiner: steer our clock to the host's
    const target = performance.now() / 1000 + clk.off;
    if (Math.abs(target - S.now) > 0.75) jump(target - S.now); else S.now += (target - S.now) * 0.2;
  }
  if (P.done && !wasDone) MP.finished++;
  wasDone = P.done;
  const now = S.now, rt = now - BUF, area = R.AREA, blink = Math.floor(now * 2.5) % 2 === 0, night = S.night;
  const cam = R.camera; if (cam) { cam.updateMatrixWorld(); const e = cam.matrixWorld.elements; camPos.x = e[12]; camPos.y = e[13]; camPos.z = e[14]; }
  for (const D of MP.remotes.values()) {
    if (D.shown && D.buf.length) {
      const L = D.buf[D.buf.length - 1];
      if (rt > L[0]) {           // no newer update yet: keep it rolling for a moment
        const e = Math.min(0.3, rt - L[0]);
        D.x = L[1] + Math.sin(L[3]) * L[4] * e; D.z = L[2] + Math.cos(L[3]) * L[4] * e; D.h = L[3]; D.v = L[4];
      } else { D.x = sampleAt(D.buf, rt, 1); D.z = sampleAt(D.buf, rt, 2); D.h = sampleAt(D.buf, rt, 3); D.v = sampleAt(D.buf, rt, 4); }
    }
    const show = D.shown && D.area === area;
    D.mesh.visible = D.label.visible = show;
    if (!show) continue;
    D.mesh.position.set(D.x, 0, D.z); D.mesh.rotation.y = D.h; S.rrPose(D.mesh, D.x, D.z, D.h);
    const u = D.mesh.userData;
    u.sigL.forEach(o => { o.material = blink && D.signal < 0 ? MAT.amberOn : MAT.amberOff; });
    u.sigR.forEach(o => { o.material = blink && D.signal > 0 ? MAT.amberOn : MAT.amberOff; });
    u.tails.forEach(o => { o.material = D.brake || D.lights || night ? MAT.tailOn : MAT.tail; });
    const y = D.mesh.position.y + 2.1, dist = Math.hypot(D.x - camPos.x, y - camPos.y, D.z - camPos.z);
    const s = Math.max(1.6, Math.min(90, dist * 0.075));          // grows with distance: always readable (as ghosts.js)
    D.label.position.set(D.x, y, D.z); D.label.scale.set(s, s, 1);
  }
  if (MPH.host) return;
  for (const c of S.AI) {                  // joiner: the host's traffic, a little in the past, smoothly
    if (!c.buf || !c.buf.length) continue;
    const L = c.buf[c.buf.length - 1];
    const late = rt > L[0], u = late ? L[1] + c.v * Math.min(0.3, rt - L[0]) : sampleAt(c.buf, rt, 1);
    c.u = Math.min(u, c.path.len); c.off = late ? L[2] : sampleAt(c.buf, rt, 2);
    Object.assign(c, S.pathPos(c));
    if (c.off || c.yawO) { const r = [-Math.cos(c.h), Math.sin(c.h)]; c.x += r[0] * c.off; c.z += r[1] * c.off; c.h += c.yawO || 0; }
    c.mesh.position.set(c.x, 0, c.z); c.mesh.rotation.y = c.h; S.rrPose(c.mesh, c.x, c.z, c.h);
    const rb = !!c.node.round, sigTurn = c.passSig || (rb ? (c.state !== 'exit' && c.u > c.path.uArc - 9 ? 'R' : '') : c.turn);
    const bl = blink && (c.state !== 'exit' || !!c.passSig);
    c.mesh.userData.sigL.forEach(o => { o.material = bl && sigTurn === 'L' ? MAT.amberOn : MAT.amberOff; });
    c.mesh.userData.sigR.forEach(o => { o.material = bl && sigTurn === 'R' ? MAT.amberOn : MAT.amberOff; });
    c.mesh.userData.tails.forEach(o => { o.material = c.braking || night ? MAT.tailOn : MAT.tail; });
  }
  for (const p of S.PEDS) {
    if (!p.buf || !p.buf.length) continue;
    const L = p.buf[p.buf.length - 1];
    p.off = rt > L[0] ? L[1] : sampleAt(p.buf, rt, 1);
    S.placePed(p);
    p.mesh.children.forEach((o, k) => { if (k < 2 && p.t >= 0) o.rotation.x = 0.15 * Math.sin(now * 7 + k * Math.PI); });
  }
}
// our clock jumped: move the smoothing buffers with it (so nothing freezes or skips)
function jump(j) {
  S.now += j;
  const shift = (b) => { if (b) b.forEach(q => { q[0] += j; }); };
  for (const D of MP.remotes.values()) shift(D.buf);
  S.AI.forEach(c => shift(c.buf)); S.PEDS.forEach(p => shift(p.buf));
}
// host: make traffic at the intersection each other player is coming up to
function hostPrepare() {
  for (const D of others) {
    if (!D.node || D.inNode || D.node === D.prepNode) continue;
    D.prepNode = D.node;
    S.prepareNode(D.node, D);
  }
}
// the host left: keep driving on your own (your page runs the traffic from now on)
function hostLeft() {
  for (const id of [...MP.remotes.keys()]) removeRemote(id, ' left.');
  MPH.host = true;
  for (const c of S.AI) { c.cruise = c.cruise || 10.5; c.buf = null; }
  for (const p of S.PEDS) { p.buf = null; p.speed = p.speed || 1.3; }
}
// another player says they hit you
function crashFrom(name) {
  if (S.mistake('CRASH', name + ' hit your car. A crash between two players counts for both drivers.')) S.putBack();
}

R.mp = { MP, start, worldInit, worldNow, pack, packWorld, applyWorld, applyState, addPlayer, remove: removeRemote, hostLeft, crashFrom, spawnSpot,
  SLOT_CSS, SLOT_WORD, msg: (t, s) => S.msg(t, s), waitingAt: (n) => S.waitingAt(n), get others() { return others; } };
