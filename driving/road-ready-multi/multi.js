// ==========================================================
//  ROAD READY MULTIPLAYER - LOBBY + SYNC - M2
//  M2: the drive itself is the MAIN simulator (../road-ready/sim.js) with the
//  multiplayer layer in mpsim.js; this file is unchanged apart from the
//  scoreboard (intersections, points, drives done) and crashes (crashFrom).
//  Lobby: "Host a drive" (makes a 4-digit code, lists who joined, START) or
//  "Join a drive" (type the code + your name). 4 drivers at most.
//  Star network: every joiner talks only to the host; the host passes each
//  driver's car on to the others, and sends the traffic + people walking.
//    every 100 ms: each driver -> host: own car ('st'); host -> everyone: all cars, traffic ('w')
//  Messages: hello / welcome / full / old / roster / start / st / w / crash / left / end / bye
//  Network transports live in net.js (PeerJS for real laptops, BroadcastChannel
//  for tabs on one computer: tick "Test on one computer", or add ?net=bc).
// ==========================================================
import { makeTransport } from './net.js?v=1';

const R = window.ROAD, mp = R.mp, MP = mp.MP;
const PROTO = 1, MAX = 4, SEND_MS = 100, LOST_MS = 8000;
const $ = (id) => document.getElementById(id);
const qs = new URLSearchParams(location.search);
const TEACHER_HINT = 'Teacher: Road Ready Multiplayer uses WebRTC (laptop to laptop) and the free PeerJS server to introduce the laptops. ' +
  'Ask IT to allow https://0.peerjs.com (port 443, secure WebSocket), https://unpkg.com and https://cdn.jsdelivr.net (the PeerJS library), ' +
  'STUN stun.l.google.com port 19302 (UDP) and TURN eu-0.turn.peerjs.com / us-0.turn.peerjs.com port 3478 (UDP and TCP), and WebRTC (UDP) between the lab laptops. ' +
  'Meanwhile, tick "Test on one computer" to try it in several tabs.';

let net = null, role = null, kind = qs.get('net') === 'bc' ? 'bc' : 'peer';
let code = '', myName = '', myId = 0, running = false, loop = null, refused = false, welcomed = false;
const roster = new Map();                 // player id -> name
const conns = new Map();                  // host only: player id -> { conn, heard }
let hostConn = null, heardHost = 0;

const clean = (s) => String(s || '').replace(/[^\p{L}\p{N} .'-]/gu, '').trim().slice(0, 12);
const rosterList = () => [...roster.entries()].sort((a, b) => a[0] - b[0]).map(([id, name]) => ({ id, name }));
function setStatus(text, cls = '', hint = false) {
  const s = $('lobStatus'); s.textContent = text; s.className = cls;
  $('lobHint').hidden = !hint; $('lobHint').textContent = hint ? TEACHER_HINT : '';
}
function netError(e) {
  if (e && e.code === 'not-found') return setStatus('Code not found. Check the 4 digits with your host' + (kind === 'bc' ? ' (and that the host is in another tab of this browser).' : '. Both of you need the same "Test on one computer" setting.'), 'bad');
  setStatus("Can't connect — your school network may block this.", 'bad', true);
}
function panel(which) {
  $('lobStart').hidden = which !== 'start'; $('lobHost').hidden = which !== 'host'; $('lobJoin').hidden = which !== 'join';
  $('lobBack').hidden = which === 'start';
}
function renderRoster() {
  const html = [];
  for (let k = 0; k < MAX; k++) {
    const n = roster.get(k);
    html.push('<li style="--c:' + mp.SLOT_CSS[k] + '"' + (n ? '' : ' class="empty"') + '><i></i>' + (n ? esc(n) + (k === 0 ? ' (host)' : '') + (k === myId && role ? ' ← you' : '') : 'waiting…') +
      '<span>' + mp.SLOT_WORD[k] + '</span></li>');
  }
  $('lobList').innerHTML = html.join(''); $('lobList2').innerHTML = html.join('');
  $('lobGo').disabled = role !== 'host';
}
const esc = (s) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function askName() {
  myName = clean($('lobName').value);
  if (!myName) { setStatus('Type your name first.', 'bad'); $('lobName').focus(); return false; }
  try { localStorage.setItem('rr-multi-name', myName); } catch (e) { /* private mode */ }
  kind = $('lobLocal').checked ? 'bc' : 'peer';
  return true;
}

// ---------------- host ----------------
async function doHost() {
  if (!askName()) return;
  panel('host'); $('lobCode').textContent = '····';
  setStatus(kind === 'bc' ? 'Starting (test on one computer)…' : 'Connecting to the PeerJS server…');
  for (let tries = 0; tries < 6 && !role; tries++) {
    const c = String(1000 + Math.floor(Math.random() * 9000));
    const t = makeTransport(kind);
    try { await t.host(c, onHostConn); net = t; code = c; role = 'host'; }
    catch (e) { t.destroy(); if (e.code !== 'in-use') { panel('start'); return netError(e); } }
  }
  if (!role) { panel('start'); return setStatus('Could not get a free code. Try again.', 'bad'); }
  myId = 0; roster.clear(); roster.set(0, myName);
  $('lobCode').textContent = code;
  renderRoster();
  setStatus('Connected. Tell the other drivers the code ' + code + '. Press START when everyone is in.', 'ok');
}
function broadcast(obj, except) { for (const [id, c] of conns) if (id !== except) c.conn.send(obj); }
function onHostConn(conn) {
  let id = null;
  const timer = setTimeout(() => { if (id === null) conn.close(); }, 6000);
  conn.onData(m => {
    if (!m || typeof m !== 'object') return;
    if (id === null) {
      if (m.t !== 'hello') return;
      clearTimeout(timer);
      if (m.v !== PROTO) { conn.send({ t: 'old' }); setTimeout(() => conn.close(), 400); return; }
      const free = [1, 2, 3].find(k => !roster.has(k));
      if (free === undefined) { conn.send({ t: 'full' }); setTimeout(() => conn.close(), 400); return; }
      id = free;
      const name = clean(m.name) || 'Player ' + (id + 1);
      roster.set(id, name); conns.set(id, { conn, heard: performance.now() });
      conn.send({ t: 'welcome', id, code, roster: rosterList() });
      broadcast({ t: 'roster', roster: rosterList() });
      if (running) { mp.addPlayer(id, name); conn.send({ t: 'start', world: mp.worldNow(), roster: rosterList() }); mp.msg(name + ' joined the drive.', 3); }
      renderRoster(); board();
      return;
    }
    const c = conns.get(id); if (c) c.heard = performance.now();
    stats.rx++;
    if (m.t === 'st') { m.id = id; mp.applyState(m, roster.get(id)); broadcast(m, id); }
    else if (m.t === 'crash') {
      const fwd = { t: 'crash', from: id, to: m.to, x: m.x, z: m.z };
      if (m.to === 0) gotCrash(id, m.x, m.z); else { const c2 = conns.get(m.to); if (c2) c2.conn.send(fwd); }
    } else if (m.t === 'bye') conn.close();
  });
  conn.onClose(() => { clearTimeout(timer); if (id !== null && conns.get(id) && conns.get(id).conn === conn) dropPlayer(id); });
}
function dropPlayer(id) {
  const c = conns.get(id); conns.delete(id);
  if (c) c.conn.close();
  roster.delete(id);
  mp.remove(id, ' left the drive.');
  broadcast({ t: 'left', id }); broadcast({ t: 'roster', roster: rosterList() });
  renderRoster(); board();
}
function hostStart() {
  if (role !== 'host' || running) return;
  const world = mp.worldInit();
  running = true;
  broadcast({ t: 'start', world, roster: rosterList() });
  mp.start({ host: true, myId: 0, world, roster: rosterList() });
  begin();
}

// ---------------- join ----------------
async function doJoin() {
  if (!askName()) return;
  const c = ($('lobCodeIn').value || '').replace(/\D/g, '');
  if (c.length !== 4) { setStatus('The code is 4 digits.', 'bad'); return; }
  setStatus(kind === 'bc' ? 'Looking for drive ' + c + ' in the other tabs…' : 'Looking for drive ' + c + '…');
  $('lobJoinGo').disabled = true;
  const t = makeTransport(kind);
  let conn;
  try { conn = await t.join(c); } catch (e) { t.destroy(); $('lobJoinGo').disabled = false; return netError(e); }
  net = t; code = c; hostConn = conn; refused = false; welcomed = false; heardHost = performance.now();
  conn.onData(onJoinData);
  conn.onClose(hostGone);
  conn.send({ t: 'hello', v: PROTO, name: myName });
  setTimeout(() => { if (!welcomed && !refused && hostConn === conn) { setStatus("Can't connect — your school network may block this.", 'bad', true); leaveNet(); } }, 6000);
}
function onJoinData(m) {
  heardHost = performance.now(); stats.rx++;
  if (!m || typeof m !== 'object') return;
  switch (m.t) {
    case 'welcome':
      welcomed = true; role = 'join'; myId = m.id;
      roster.clear(); m.roster.forEach(p => roster.set(p.id, p.name));
      renderRoster();
      setStatus('Connected. You are player ' + (myId + 1) + '. Waiting for the host to press START…', 'ok');
      break;
    case 'full': refused = true; setStatus('Room full (4). This drive already has 4 drivers.', 'bad'); leaveNet(); break;
    case 'old': refused = true; setStatus('Your page is an older version than the host\'s. Reload it (Ctrl + F5) and join again.', 'bad'); leaveNet(); break;
    case 'roster':
      roster.clear(); m.roster.forEach(p => roster.set(p.id, p.name));
      if (running) m.roster.forEach(p => mp.addPlayer(p.id, p.name));
      renderRoster(); board(); break;
    case 'start':
      if (running) break;
      running = true;
      m.roster.forEach(p => roster.set(p.id, p.name));
      mp.start({ host: false, myId, world: m.world, roster: m.roster });
      begin();
      break;
    case 'w': if (running) mp.applyWorld(m); break;
    case 'st': if (running && m.id !== myId) mp.applyState(m, roster.get(m.id)); break;
    case 'left': roster.delete(m.id); mp.remove(m.id, ' left the drive.'); renderRoster(); board(); break;
    case 'crash': if (m.to === myId) gotCrash(m.from, m.x, m.z); break;
    case 'end': hostGone(); break;
  }
}
let goneBusy = false;
function hostGone() {
  if (role === 'solo' || goneBusy) return;
  goneBusy = true;
  const wasRunning = running;
  leaveNet();
  goneBusy = false;
  if (refused) return;
  if (wasRunning) {
    role = 'solo';
    mp.hostLeft();
    mp.msg('The host left the drive. You can keep driving on your own.', 6);
    for (const id of [...roster.keys()]) if (id !== myId) roster.delete(id);
    board();
  } else { panel('start'); setStatus('The host closed the drive.', 'bad'); }
}
function leaveNet() {
  const t = net; net = null; hostConn = null;
  if (t) t.destroy();
  if (!running) role = null;
  $('lobJoinGo').disabled = false;
}

// ---------------- during the drive ----------------
function gotCrash(fromId, x, z) {
  const n = roster.get(fromId) || 'Another player';
  if (typeof x === 'number' && Math.hypot(x - R.P.x, z - R.P.z) > 8) return;      // old news: you are nowhere near where it happened now (e.g. you pressed RESET)
  mp.crashFrom(n);
}
MP.onCrash = (id, x, z) => {
  const m = { t: 'crash', from: myId, to: id, x, z };
  if (role === 'host') { const c = conns.get(id); if (c) c.conn.send(m); }
  else if (role === 'join' && hostConn) hostConn.send(m);
};
function begin() {
  $('lobby').hidden = true; $('mpBoard').hidden = false;
  const t = performance.now(); heardHost = t; for (const c of conns.values()) c.heard = t;
  board();
  clearInterval(loop);
  loop = setInterval(tick, SEND_MS);
}
let tickN = 0;
const stats = { tx: 0, rx: 0, err: '' };
function tick() {
  tickN++; stats.tx++;
  const me = mp.pack();
  if (role === 'host') {
    broadcast(me); broadcast(mp.packWorld());
    const t = performance.now();
    for (const [id, c] of conns) if (t - c.heard > LOST_MS) { mp.msg((roster.get(id) || 'A player') + ' lost the connection.', 4); dropPlayer(id); }
  } else if (role === 'join' && hostConn) {
    hostConn.send(me);
    if (performance.now() - heardHost > LOST_MS) hostGone();
  }
  if (tickN % 3 === 0) board();
}
// the scoreboard: name, intersections done this drive, points this drive (−1 a mistake), drives finished
const WHERE = { c: ' (country road)', p: ' (practice lot)' };
function board() {
  const rows = [];
  for (const { id, name } of rosterList()) {
    const me = id === myId, D = me ? null : MP.remotes.get(id);
    if (!me && !D && running) continue;
    const st = me ? R.P.stops || 0 : D ? D.stops : 0, tot = me ? R.STOPS_TO_FINISH : D ? D.tot : 8;
    const pt = me ? R.MISTAKES.length : D ? D.points : 0;
    const fi = me ? MP.finished : D ? D.finished : 0;
    const area = me ? R.AREA : D ? D.area : 't';
    const state = me ? (R.P.failed ? ' ✖' : R.P.done ? ' ✔' : '') : D && D.failed ? ' ✖' : D && D.done ? ' ✔' : '';
    rows.push('<tr' + (me ? ' class="me"' : '') + '><td><i style="background:' + mp.SLOT_CSS[id % 4] + '"></i>' + esc(name) + state + (WHERE[area] ? '<small>' + WHERE[area] + '</small>' : '') + '</td><td>' + (area === 't' ? st + '/' + tot : '–') + '</td><td>' + (pt ? '−' + pt : '0') + '</td><td>' + fi + '</td></tr>');
  }
  $('mpBoard').innerHTML = '<div class="hd">Drive ' + esc(code) + (role === 'solo' ? ' (ended)' : '') + '</div><table><tr><th>Driver</th><th title="Intersections done in this drive">Int.</th><th title="Points this drive: each mistake costs 1">Points</th><th title="Drives finished">Done</th></tr>' + rows.join('') + '</table>';
}
window.addEventListener('pagehide', () => {
  if (role === 'host') broadcast({ t: 'end' });
  else if (hostConn) hostConn.send({ t: 'bye' });
  if (net) net.destroy();
});

// keep-alive while waiting in the lobby (so nobody is dropped for being quiet before START)
setInterval(() => {
  if (running) return;
  if (role === 'host') broadcast({ t: 'ping' });
  else if (role === 'join' && hostConn) hostConn.send({ t: 'ping' });
}, 2000);

// ---------------- lobby buttons ----------------
try { $('lobName').value = localStorage.getItem('rr-multi-name') || ''; } catch (e) { /* ignore */ }
$('lobLocal').checked = kind === 'bc';
if (qs.get('code')) $('lobCodeIn').value = qs.get('code').replace(/\D/g, '').slice(0, 4);
$('lobHostBtn').addEventListener('click', doHost);
$('lobJoinBtn').addEventListener('click', () => { if (!askName()) return; panel('join'); roster.clear(); renderRoster(); setStatus(''); $('lobCodeIn').focus(); });
$('lobJoinGo').addEventListener('click', doJoin);
$('lobCodeIn').addEventListener('keydown', e => { if (e.key === 'Enter') doJoin(); });
$('lobGo').addEventListener('click', hostStart);
$('lobBack').addEventListener('click', () => {
  if (role === 'host') broadcast({ t: 'end' });
  leaveNet(); role = null; roster.clear(); conns.clear(); panel('start'); setStatus('');
});
panel('start'); renderRoster();

// for testing
window.RR_MULTI = {
  get role() { return role; }, get code() { return code; }, get myId() { return myId; }, get running() { return running; }, get roster() { return rosterList(); },
  get status() { return $('lobStatus').textContent; }, kind: () => kind, stats,
};
