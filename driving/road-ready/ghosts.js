// ==========================================================
//  ROAD READY - CLASS GHOST CARS - G1 (build 18; build 26: labelTex exported for multiplayer)
//  Rory: "there is an arrow with their initials over their car, and it is
//  doing what they are doing". Off until a student presses JOIN in
//  SETTINGS > CLASS (initials 2-3 letters + the 4-digit class code on the board).
//
//  - GHOSTS ONLY: every student still drives their own town with their own
//    traffic and rules. A ghost is a see-through car (50%) with a coloured
//    arrow and initials over it. Ghosts never collide, never count for
//    right-of-way and never cause a mistake (sim.js does not know about them).
//  - Shows only classmates in the same world as you (town / country road /
//    practice lot: window.ROAD.AREA).
//  - Network: net.js from Road Ready Multiplayer (PeerJS + the free
//    0.peerjs.com broker, or BroadcastChannel for "Test on one computer").
//    Room id 'g' + code (so a class code never clashes with a multiplayer drive).
//    The first student in a code becomes the HUB: everyone sends their car to
//    the hub about 8 times a second; the hub sends everyone one bundle of the
//    cars that changed, 10 times a second. If the hub leaves, the student it
//    named as next ('succ') takes over and the others reconnect.
//  - Each ghost is drawn about 0.15 s in the past and slid smoothly between
//    updates (short guess ahead if an update is late).
//  - If the network is blocked: a short friendly message; driving goes on.
//  - Exposes window.RR_GHOST_TICK (called by sim.js each frame, inside try)
//    and window.RR_GHOSTS (list for the MAP, state for tests).
// ==========================================================
import { makeTransport } from '../road-ready-multi/net.js?v=1';

const PROTO = 1, SEND_MS = 125, BATCH_MS = 100, KEEP_MS = 1000, LOST_MS = 5000, HUB_QUIET_MS = 4500, MAX = 34, DELAY = 150, EXTRA = 400;
const COLS = ['#ff4d4d', '#ffb31a', '#36c8ff', '#6fe84a', '#c77dff', '#ff6ad5', '#ffe14d', '#5a7dff', '#2fe0b0', '#ff8a4d', '#b5ff3a', '#ff9eb5'];
const MSG_BLOCKED = "Can't reach the class link — your school network may block it. You can still drive on your own.";
const TEACHER_HINT = 'Teacher: class ghost cars use WebRTC and the free PeerJS server (https://0.peerjs.com, port 443) plus unpkg.com / cdn.jsdelivr.net for the PeerJS library. ' +
  'Tick "Test on one computer" to try it in several tabs of one browser.';
const $ = (id) => document.getElementById(id);
const qs = new URLSearchParams(location.search);
const nowMs = () => performance.now();
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const cleanIni = (s) => String(s || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3);
const cleanId = (s) => (typeof s === 'string' && /^g[a-z0-9]{4,12}$/.test(s)) ? s : null;
const num = (v, lim) => (typeof v === 'number' && isFinite(v) && Math.abs(v) < lim) ? v : null;
const r2 = (v) => Math.round(v * 100) / 100, r3 = (v) => Math.round(v * 1000) / 1000;
const hash = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } return null; };

const me = { id: 'g' + Math.random().toString(36).slice(2, 10), ini: '', code: '' };
let role = 'off';                 // off | connecting | hub | member
let net = null, hubConn = null, kind = 'peer', gen = 0, heardHub = 0, succ = null, lastBatch = 0, failMsg = '';
let myPack = null, lastSent = null, lastSentT = 0;
const members = new Map();        // hub only: id -> { conn, heard, st }
const fresh = new Map();          // hub only: id -> state to send in the next bundle
const ghosts = new Map();         // id -> ghost

// ---------------- state of your own car ----------------
// [id, initials, area, x, z, heading, speed, flags, time]   flags: 1 brake, 2 left signal, 4 right signal, 8 headlights
function pack() {
  const R = window.ROAD; if (!R || !R.P) return null;
  const P = R.P;
  const fl = ((P.brake || R.keyBrake) ? 1 : 0) | (P.signal < 0 ? 2 : 0) | (P.signal > 0 ? 4 : 0) | (P.lights ? 8 : 0);
  return [me.id, me.ini, R.AREA || 't', r2(P.x), r2(P.z), r3(P.h), r2(P.v || 0), fl, Math.round(nowMs())];
}
function changed(a, b) {
  if (!b) return true;
  for (let k = 2; k < 8; k++) if (a[k] !== b[k]) return true;
  return false;
}
function sanitize(d, forceId) {
  if (!Array.isArray(d) || d.length < 9) return null;
  const id = forceId || cleanId(d[0]), ini = cleanIni(d[1]), area = ['t', 'c', 'p'].includes(d[2]) ? d[2] : null;
  const x = num(d[3], 1e5), z = num(d[4], 1e5), h = num(d[5], 1e4), v = num(d[6], 200), fl = num(d[7], 64), tm = num(d[8], 1e13);
  if (!id || ini.length < 2 || !area || x === null || z === null || h === null || v === null || fl === null || tm === null) return null;
  return [id, ini, area, x, z, h, v, fl | 0, tm];
}

// ---------------- sending (every 125 ms; a parked car only once a second) ----------------
setInterval(() => {
  if (role !== 'hub' && role !== 'member') return;
  const p = pack(); if (!p) return;
  myPack = p;
  const t = nowMs();
  if (!changed(p, lastSent) && t - lastSentT < KEEP_MS) return;
  lastSent = p; lastSentT = t;
  if (role === 'member' && hubConn) hubConn.send({ t: 's', d: p });
  else if (role === 'hub') fresh.set(me.id, p);
}, SEND_MS);

// hub: one bundle to everyone; member: watch that the hub is still there
setInterval(() => {
  const t = nowMs();
  if (role === 'hub') {
    for (const [id, m] of members) if (t - m.heard > LOST_MS) m.conn.close();      // gone quiet: drop (onClose tidies up)
    if (fresh.size || t - lastBatch >= KEEP_MS) {
      const s = [...fresh.values()]; fresh.clear(); lastBatch = t;
      const msg = { t: 'b', s, succ: successor() };
      for (const m of members.values()) m.conn.send(msg);
    }
  } else if (role === 'member' && t - heardHub > HUB_QUIET_MS) hubLost();
  if (role !== 'off') status();
}, BATCH_MS);

function successor() { for (const id of members.keys()) return id; return null; }
function allStates() { const out = []; if (myPack) out.push(myPack); for (const m of members.values()) if (m.st) out.push(m.st); return out; }

// ---------------- hub ----------------
function onMemberConn(conn) {
  let id = null;
  const timer = setTimeout(() => { if (id === null) conn.close(); }, 6000);
  conn.onData(m => {
    if (!m || typeof m !== 'object') return;
    if (id === null) {
      if (m.t !== 'hi') return;
      clearTimeout(timer);
      if (m.v !== PROTO) { conn.send({ t: 'old' }); setTimeout(() => conn.close(), 300); return; }
      const want = cleanId(m.id);
      if (!want || want === me.id) { conn.close(); return; }
      if (members.size >= MAX && !members.has(want)) { conn.send({ t: 'full' }); setTimeout(() => conn.close(), 300); return; }
      const old = members.get(want); if (old) { members.delete(want); old.conn.close(); }
      id = want;
      members.set(id, { conn, heard: nowMs(), st: null });
      conn.send({ t: 'b', s: allStates(), succ: successor() });      // see everyone at once
      return;
    }
    const mm = members.get(id); if (!mm || mm.conn !== conn) return;
    mm.heard = nowMs();
    if (m.t === 's') { const d = sanitize(m.d, id); if (d) { mm.st = d; fresh.set(id, d); applyGhost(d); } }
    else if (m.t === 'bye') conn.close();
  });
  conn.onClose(() => {
    clearTimeout(timer);
    if (id === null) return;
    const mm = members.get(id); if (!mm || mm.conn !== conn) return;
    members.delete(id); fresh.delete(id); removeGhost(id);
    for (const o of members.values()) o.conn.send({ t: 'gone', id });
  });
}

// ---------------- member ----------------
function onHubData(m) {
  heardHub = nowMs();
  if (!m || typeof m !== 'object') return;
  if (m.t === 'b' && Array.isArray(m.s)) {
    if (cleanId(m.succ) || m.succ === null) succ = m.succ;
    for (const raw of m.s.slice(0, MAX + 1)) { const d = sanitize(raw); if (d && d[0] !== me.id) applyGhost(d); }
  } else if (m.t === 'gone') removeGhost(m.id);
  else if (m.t === 'full') { leave(); failMsg = 'Class ' + me.code + ' is full (' + MAX + ' cars). Ask your teacher for a second code.'; status(); }
  else if (m.t === 'old') { leave(); failMsg = 'Your classmates have a newer Road Ready. Reload this page.'; status(); }
}
function hubLost() {
  if (role !== 'member') return;
  const first = succ === me.id;
  dropNet();
  connect(first ? 0 : 1200 + Math.random() * 1500, first);
}

// ---------------- connect: join the hub, or be the hub ----------------
function dropNet() {
  const n = net, c = hubConn;
  net = null; hubConn = null; members.clear(); fresh.clear();      // first, so the closing link does not look like a lost hub
  if (n) { try { if (c) c.send({ t: 'bye' }); } catch (e) { /* ignore */ } try { n.destroy(); } catch (e) { /* ignore */ } }
}
async function connect(waitMs = 0, hostFirst = false) {
  const my = ++gen;
  role = 'connecting'; failMsg = ''; status();
  if (waitMs) await sleep(waitMs);
  for (let attempt = 0; attempt < 5; attempt++) {
    if (my !== gen) return;
    if (!(hostFirst && attempt === 0)) {
      const t = makeTransport(kind);
      try {
        const conn = await t.join('g' + me.code);
        if (my !== gen) { t.destroy(); return; }
        net = t; hubConn = conn; role = 'member'; heardHub = nowMs(); lastSent = null;
        conn.onData(onHubData);
        conn.onClose(() => { if (hubConn === conn) hubLost(); });
        conn.send({ t: 'hi', v: PROTO, id: me.id });
        status(); return;
      } catch (e) {
        t.destroy();
        if (my !== gen) return;
        if (e.code !== 'not-found') return netFail(e);
      }
    }
    const h = makeTransport(kind);
    try {
      await h.host('g' + me.code, onMemberConn);
      if (my !== gen) { h.destroy(); return; }
      net = h; role = 'hub'; succ = null; lastSent = null; lastBatch = 0;
      if (h.kind === 'peer') h.onError = () => { /* a member's link failed: its onClose tidies up */ };
      status(); return;
    } catch (e) {
      h.destroy();
      if (my !== gen) return;
      if (e.code !== 'in-use') return netFail(e);
    }
    await sleep(300 + Math.random() * 900);
  }
  netFail({ code: 'network' });
}
function netFail(e) {
  role = 'off'; dropNet(); failMsg = MSG_BLOCKED;
  console.info('Road Ready class link:', e && (e.message || e.code));
  status(); toast(MSG_BLOCKED, 7);
  clearGhosts();
}
function join() {
  const ini = cleanIni($('classIni').value), code = ($('classCode').value || '').replace(/\D/g, '');
  $('classIni').value = ini;
  if (ini.length < 2) { failMsg = 'Type your initials: 2 or 3 letters (no full names).'; status(); $('classIni').focus(); return; }
  if (code.length !== 4) { failMsg = 'The class code is 4 digits (your teacher writes it on the board).'; status(); $('classCode').focus(); return; }
  store('rr-class-ini', ini); store('rr-class-code', code);
  me.ini = ini; me.code = code;
  kind = $('classLocal').checked || qs.get('net') === 'bc' ? 'bc' : 'peer';
  dropNet(); clearGhosts();
  connect();
}
function leave() {
  gen++; role = 'off'; dropNet(); failMsg = ''; clearGhosts(); status();
}
window.addEventListener('pagehide', () => { if (role !== 'off') dropNet(); });

// ---------------- ghost cars ----------------
// build 26: exported for Road Ready Multiplayer (road-ready-multi/mpsim.js draws the other players' name labels with it);
// a longer text (a first name) gets a smaller font so it fits the bubble
export function labelTex(THREE, ini, css) {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256;
  const g = cv.getContext('2d');
  g.fillStyle = css; g.strokeStyle = '#111'; g.lineWidth = 8; g.lineJoin = 'round';
  g.beginPath(); g.roundRect ? g.roundRect(28, 8, 200, 120, 26) : g.rect(28, 8, 200, 120); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(78, 140); g.lineTo(178, 140); g.lineTo(128, 248); g.closePath(); g.fill(); g.stroke();      // arrow pointing down at the car
  let fs = ini.length > 2 ? 78 : 92;
  g.font = '900 ' + fs + 'px system-ui, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  while (ini.length > 3 && fs > 24 && g.measureText(ini).width > 184) { fs -= 4; g.font = '900 ' + fs + 'px system-ui, Arial, sans-serif'; }
  g.lineWidth = 10; g.strokeStyle = '#111'; g.strokeText(ini, 128, 72); g.fillStyle = '#fff'; g.fillText(ini, 128, 72);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace || tex.colorSpace;
  return tex;
}
function makeGhost(id, ini) {
  const R = window.ROAD, THREE = R._THREE, scene = R._scene;
  const css = COLS[hash(id) % COLS.length], hex = parseInt(css.slice(1), 16);
  const mesh = R.carMesh(hex, 'sedan');
  const mats = new Map(), own = [];
  const see = (m0, op) => { const m = m0.clone(); m.transparent = true; m.opacity = op; m.userData.op0 = op; m.depthWrite = false; own.push(m); return m; };   // build diff: op0 = full ghost opacity (for the fade)
  mesh.traverse(o => { if (o.isMesh) { let m = mats.get(o.material); if (!m) { m = see(o.material, 0.5); mats.set(o.material, m); } o.material = m; o.renderOrder = 2; } });
  const L = { tailOff: see(R.MAT.tail, 0.55), tailOn: see(R.MAT.tailOn, 0.95), ambOff: see(R.MAT.amberOff, 0.55), ambOn: see(R.MAT.amberOn, 0.95) };
  const sm = new THREE.SpriteMaterial({ map: labelTex(THREE, ini, css), transparent: true, depthTest: false, depthWrite: false });
  const label = new THREE.Sprite(sm); label.center.set(0.5, 0); label.renderOrder = 999; scene.add(label);
  return { id, ini, css, area: 't', buf: [], off: null, heard: nowMs(), mesh, label, L, own, x: 0, z: 0, h: 0, shown: false };
}
function applyGhost(d) {
  const R = window.ROAD; if (!R || !R._THREE || !R.carMesh) return;
  const [id, ini, area, x, z, h, v, fl, tm] = d;
  if (id === me.id) return;
  let G = ghosts.get(id);
  if (G && G.ini !== ini) { removeGhost(id); G = null; }
  if (!G) { G = makeGhost(id, ini); ghosts.set(id, G); }
  const recv = nowMs(), o = recv - tm;
  if (G.off === null || o < G.off) G.off = o; else G.off += (o - G.off) * 0.01;      // that student's clock -> ours (smallest delay seen)
  const t = tm + G.off, last = G.buf[G.buf.length - 1];
  G.heard = recv; G.area = area;
  if (last && t <= last.t) return;                                                      // late / repeated: skip
  G.buf.push({ t, x, z, h, v, fl });
  if (G.buf.length > 40) G.buf.shift();
}
function freeGhost(G) {
  const scene = window.ROAD._scene;
  scene.remove(G.mesh); scene.remove(G.label);
  G.mesh.traverse(o => { if (o.isMesh && o.geometry) o.geometry.dispose(); });      // detail cars share geometry (dispose is a no-op there)
  G.own.forEach(m => m.dispose());
  G.label.material.map.dispose(); G.label.material.dispose();
}
function removeGhost(id) { const G = ghosts.get(id); if (!G) return; freeGhost(G); ghosts.delete(id); }
function clearGhosts() { for (const id of [...ghosts.keys()]) removeGhost(id); }
const wrapA = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
function poseAt(G, rt) {
  const b = G.buf; if (!b.length) return null;
  while (b.length > 2 && b[1].t <= rt) b.shift();
  const a = b[0];
  if (rt <= a.t) return a;
  if (b.length > 1) {
    const c = b[1], k = Math.min(1, (rt - a.t) / Math.max(1, c.t - a.t));
    return { x: a.x + (c.x - a.x) * k, z: a.z + (c.z - a.z) * k, h: a.h + wrapA(c.h - a.h) * k, v: c.v, fl: k < 0.5 ? a.fl : c.fl, t: rt };
  }
  const dt = Math.min(rt - a.t, EXTRA) / 1000;                                             // late: a short guess ahead
  return { x: a.x + Math.sin(a.h) * a.v * dt, z: a.z + Math.cos(a.h) * a.v * dt, h: a.h, v: a.v, fl: a.fl, t: rt };
}
const camPos = { x: 0, y: 0, z: 0 };
// build diff: a classmate's ghost near your own car (e.g. the same start spot) was drawn over your car and tinted the
// cockpit red. Now: the ghost fades out as its body comes within NEAR_FADE m of your car's box, and is hidden (car and
// label) inside NEAR_HIDE m or inside your car's box.
const NEAR_FADE = 4, NEAR_HIDE = 1.5, MY_HW = 0.95;
function gapToMe(R, p) {          // shortest distance from the ghost's body (5 points along its length) to your car's box (0 = touching / inside)
  const P = R.P, half = (R.carGeom && R.carGeom.half) || 2.3, f = [Math.sin(P.h), Math.cos(P.h)], g = [Math.sin(p.h), Math.cos(p.h)];
  let best = 1e9;
  for (const s of [-2.2, -1.1, 0, 1.1, 2.2]) {
    const wx = p.x + g[0] * s - P.x, wz = p.z + g[1] * s - P.z;
    const along = wx * f[0] + wz * f[1], lat = wx * f[1] - wz * f[0];
    const dx = Math.max(0, Math.abs(along) - half), dz = Math.max(0, Math.abs(lat) - MY_HW);
    best = Math.min(best, Math.hypot(dx, dz) - 0.9);           // 0.9 = half the ghost's width
  }
  return Math.max(0, best);
}
function fadeGhost(G, k) {
  if (G.fade === k) return;
  G.fade = k;
  G.own.forEach(m => { m.opacity = m.userData.op0 * k; });
  G.label.material.opacity = Math.max(0.35, k);
}
function tick() {
  if (!ghosts.size) return;
  const R = window.ROAD; if (!R) return;
  const t = nowMs(), rt = t - DELAY, area = R.AREA, blink = Math.floor(t / 400) % 2 === 0;
  const cam = R.camera; if (cam) { cam.updateMatrixWorld(); const e = cam.matrixWorld.elements; camPos.x = e[12]; camPos.y = e[13]; camPos.z = e[14]; }
  for (const G of [...ghosts.values()]) {
    if (t - G.heard > LOST_MS) { removeGhost(G.id); continue; }
    const p = poseAt(G, rt);
    const show = !!p && G.area === area;
    G.mesh.visible = G.label.visible = G.shown = show;
    if (!show) continue;
    G.x = p.x; G.z = p.z; G.h = p.h;
    const gap = R.P ? gapToMe(R, p) : 99, k = Math.max(0, Math.min(1, (gap - NEAR_HIDE) / (NEAR_FADE - NEAR_HIDE)));   // build diff
    G.near = gap < NEAR_FADE;
    if (k <= 0) { G.mesh.visible = G.label.visible = false; G.fade = 0; continue; }
    fadeGhost(G, Math.round(k * 20) / 20);
    G.mesh.position.set(p.x, 0, p.z); G.mesh.rotation.y = p.h;
    if (R.rrPose) R.rrPose(G.mesh, p.x, p.z, p.h);
    const u = G.mesh.userData, L = G.L;
    if (u.tails) u.tails.forEach(o => { o.material = (p.fl & 1) ? L.tailOn : L.tailOff; });
    if (u.sigL) u.sigL.forEach(o => { o.material = (p.fl & 2) && blink ? L.ambOn : L.ambOff; });
    if (u.sigR) u.sigR.forEach(o => { o.material = (p.fl & 4) && blink ? L.ambOn : L.ambOff; });
    const y = G.mesh.position.y + 2.1, dist = Math.hypot(p.x - camPos.x, y - camPos.y, p.z - camPos.z);
    const s = Math.max(1.6, Math.min(90, dist * 0.075));                                  // grows with distance: always readable
    G.label.position.set(p.x, y, p.z); G.label.scale.set(s, s, 1);
  }
}
window.RR_GHOST_TICK = tick;

// ---------------- panel (SETTINGS > CLASS) ----------------
let toastT = null;
function toast(text, sec) {
  let el = $('classToast');
  if (!el) { el = document.createElement('div'); el.id = 'classToast'; document.body.append(el); }
  el.textContent = text; el.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, sec * 1000);
}
function shownCount() { let n = 0; for (const G of ghosts.values()) if (G.shown) n++; return n; }
let lastLine = '';
function status() {
  const st = $('classStatus'), btn = $('classState'); if (!st) return;
  let line = '', cls = '';
  if (role === 'connecting') { line = 'Connecting to class ' + me.code + (kind === 'bc' ? ' (test on one computer)' : '') + '…'; }
  else if (role === 'hub' || role === 'member') {
    const n = ghosts.size, here = shownCount();
    line = 'In class ' + me.code + ' as ' + me.ini + ' · ' + (n ? n + ' classmate' + (n === 1 ? '' : 's') + (here < n ? ' (' + here + ' near you)' : '') : 'waiting for classmates') + '.';
    cls = 'ok';
  } else if (failMsg) { line = failMsg; cls = 'bad'; }
  else line = 'Off. Classmates are not shown.';
  if (line !== lastLine) { st.textContent = line; st.className = cls; st.title = failMsg === MSG_BLOCKED ? TEACHER_HINT : ''; lastLine = line; }
  const on = role === 'hub' || role === 'member';
  const bt = on ? me.code + ' · ' + ghosts.size : role === 'connecting' ? '…' : 'OFF';
  if (btn.textContent !== bt) btn.textContent = bt;
  $('classBtn').classList.toggle('on', on);
  $('classJoin').hidden = on || role === 'connecting'; $('classLeave').hidden = !(on || role === 'connecting');
  $('classIni').disabled = $('classCode').disabled = $('classLocal').disabled = on || role === 'connecting';
}
function initPanel() {
  const box = $('classBox'); if (!box) return;
  $('classIni').value = cleanIni(store('rr-class-ini') || '');
  $('classCode').value = (store('rr-class-code') || '').replace(/\D/g, '').slice(0, 4);
  if (qs.get('net') === 'bc') $('classLocal').checked = true;
  $('classBtn').addEventListener('click', () => { box.hidden = !box.hidden; $('classBtn').blur(); if (!box.hidden && role === 'off' && !$('classIni').value) $('classIni').focus(); });
  $('classIni').addEventListener('input', () => { const v = cleanIni($('classIni').value); if (v !== $('classIni').value) $('classIni').value = v; });
  $('classCode').addEventListener('input', () => { const v = $('classCode').value.replace(/\D/g, '').slice(0, 4); if (v !== $('classCode').value) $('classCode').value = v; });
  ['classIni', 'classCode'].forEach(k => $(k).addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); join(); } }));
  $('classJoin').addEventListener('click', () => { join(); $('classJoin').blur(); });
  $('classLeave').addEventListener('click', () => { leave(); $('classLeave').blur(); });
  status();
}
initPanel();

window.RR_GHOSTS = {
  // the MAP (routemap.js) and the country-road map: classmates shown in your world right now
  list: () => [...ghosts.values()].filter(G => G.shown).map(G => ({ id: G.id, ini: G.ini, css: G.css, x: G.x, z: G.z, h: G.h })),
  get role() { return role; }, get count() { return ghosts.size; }, get me() { return { ...me }; }, get members() { return members.size; },
  get ghosts() { return ghosts; }, join, leave,
};
