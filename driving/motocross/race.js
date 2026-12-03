// ==========================================================
//  MOTOCROSS - RACE WITH FRIENDS - V1  (script #1, mx-29, Dec 2 2026)
//  Rory: "whoever is the host, they have a barcode, and other people scan that barcode and then they're paired up,
//  and then they race. At the start you could have a countdown: ready, go." / "make it so it might be more than two,
//  like four people." / "I don't want this to be a security risk between phones."
//
//  HOW IT WORKS
//   - HOST A RACE: makes a random 6-character race code and shows it with a QR code. Phones scan the QR (their
//     camera opens this page with the code filled in); a laptop types the code.
//   - Up to 4 riders (the host + 3). The HOST must tap ALLOW for every rider who asks to join.
//   - START RACE: everyone is put behind the gate side by side, READY, 3, 2, 1, GO, then 1 to 3 laps.
//     Other riders show as bikes in their colour with their initials over them. Bikes pass through each other.
//   - Results: finishing order and times on every screen. The host can RACE AGAIN.
//  NETWORK: PeerJS (WebRTC) through ../road-ready-multi/net.js. The free PeerJS broker only introduces the devices;
//  the riding data then goes device to device (the host relays it). No sign-up, no account, no key in the page.
//  SAFETY:
//   - Only bike positions, initials (3 letters max) and race times are ever sent. Nothing else is read from the device.
//   - Every message is checked: unknown kinds are ignored, numbers are clamped, names are cut to 3 letters or digits.
//     The host decides which rider number each connection is (a joiner can't pretend to be someone else).
//   - The code is random (about 1 billion possibilities), lives only while the host's page is open, and the host must
//     ALLOW each rider. Ending the room or closing the page ends the code.
//   - Devices that are linked directly can see each other's internet address (normal for any direct link), so share
//     the code only with people in the room, not publicly.
//   - School networks often block this kind of direct link (Rory, Nov 30: it won't work on the division network).
// ==========================================================
import { makeTransport } from '../road-ready-multi/net.js?v=1';

const MX = window.MX;
const { THREE, scene, makeDirtBike, P, L, fmtT } = MX;
const $ = (id) => document.getElementById(id);
const MAX = 4;
const COL = [0x16a34a, 0xe23b3b, 0x2f7fe0, 0xf2a01a], CSS = ['#22c55e', '#e23b3b', '#2f7fe0', '#f2a01a'];   // your own bike stays purple
const JER = [0x14532d, 0x7f1d1d, 0x1e3a8a, 0x713f12];
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
// ?racenet=bc: test on one computer (tabs of the same browser, no network)
const KIND = new URLSearchParams(location.search).get('racenet') === 'bc' ? 'bc' : 'peer';
const QR_URLS = ['https://unpkg.com/qrcode-generator@1.4.4/qrcode.js', 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js'];

const R = window.MXR = {
  role: null,            // 'host' | 'join' | null
  slot: 0, laps: 1, goAt: null,
  players: [],           // [{ slot, n }]  (the host's list, copied to everyone)
  results: [],           // [{ slot, time }]
  onFinish: null, resultHTML: null, place: null,
};
let net = null, hostConn = null;
const conns = new Map();          // host: conn -> { slot, n, ok, pending }
const ghosts = new Map();         // slot -> { bike, label, buf: [] }
let myName = '';
try { myName = localStorage.getItem('mx-race-name') || ''; } catch (e) { }

// ---------- checking what comes in ----------
const num = (v, a, b, d = 0) => (typeof v === 'number' && isFinite(v) ? Math.max(a, Math.min(b, v)) : d);
const cleanName = (s) => String(s == null ? '' : s).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3);
const cleanCode = (s) => String(s == null ? '' : s).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
const okMsg = (m) => m && typeof m === 'object' && !Array.isArray(m) && typeof m.t === 'string' && m.t.length < 8;
function cleanState(m) {
  return { x: num(m.x, -3000, 3000), y: num(m.y, -100, 400), z: num(m.z, -3000, 3000), h: num(m.h, -20, 20), p: num(m.p, -3.2, 3.2),
    l: num(m.l, -1.6, 1.6), b: num(m.b, -1, 1), v: num(m.v, 0, 80), s: m.s === 1 ? 1 : 0, f: m.f === 1 ? 1 : 0,
    lp: Math.round(num(m.lp, 0, 9)), pr: num(m.pr, 0, 1) };
}
function cleanPlayers(a) {
  if (!Array.isArray(a)) return [];
  const out = [];
  for (const p of a.slice(0, MAX)) { if (!p || typeof p !== 'object') continue; const slot = Math.round(num(p.slot, 0, MAX - 1, -1)); if (slot < 0 || out.some(q => q.slot === slot)) continue; out.push({ slot, n: cleanName(p.n) || 'P' + (slot + 1) }); }
  return out;
}
function cleanResults(a) {
  if (!Array.isArray(a)) return [];
  return a.slice(0, MAX).map(r => ({ slot: Math.round(num(r && r.slot, 0, MAX - 1, 0)), time: num(r && r.time, 0, 36000, 0) })).filter(r => r.time > 0);
}

// ---------- the panel ----------
const css = document.createElement('style');
css.textContent = `
#raceBtn { background: #15803d !important; }
#racePanel { position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 30; width: min(560px, calc(100vw - 24px)); max-height: calc(100vh - 24px); max-height: calc(100dvh - 24px); overflow: auto;
  background: rgba(20,22,32,.98); border: 2px solid #4ade80; border-radius: 14px; padding: 12px 14px; color: #eef; font: 15px/1.4 system-ui, sans-serif; box-shadow: 0 10px 40px #000; }
#racePanel[hidden] { display: none; }
#racePanel h2 { margin: 0 0 6px; font-size: 20px; color: #86efac; }
#racePanel p { margin: 6px 0; }
#racePanel .row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin: 8px 0; }
#racePanel button { font: 800 15px system-ui, sans-serif; padding: 9px 14px; border-radius: 9px; border: 0; background: #3a3f56; color: #fff; cursor: pointer; }
#racePanel button.go { background: #16a34a; } #racePanel button.no { background: #b91c1c; } #racePanel button:disabled { opacity: .45; }
#racePanel input { font: 800 20px system-ui, sans-serif; padding: 6px 10px; border-radius: 8px; border: 2px solid #4ade80; background: #0d1117; color: #fff; text-transform: uppercase; width: 7.5em; letter-spacing: 2px; }
#racePanel input.nm { width: 4.5em; }
#racePanel select { font: 800 15px system-ui, sans-serif; padding: 7px; border-radius: 8px; background: #2b3242; color: #fff; border: 2px solid #4ade80; }
#racePanel .code { font: 900 34px/1 ui-monospace, monospace; letter-spacing: 4px; color: #fde047; }
#racePanel .qr { background: #fff; padding: 6px; border-radius: 8px; display: inline-block; line-height: 0; }
#racePanel .qr svg, #racePanel .qr img { width: 180px; height: 180px; }
#racePanel .pl { display: flex; align-items: center; gap: 8px; padding: 4px 8px; border-radius: 8px; background: #262a3a; margin: 3px 0; font-weight: 800; }
#racePanel .dot { width: 14px; height: 14px; border-radius: 50%; display: inline-block; }
#racePanel .small { font-size: 12.5px; color: #b8c0d8; }
#racePanel .warn { color: #fca5a5; font-weight: 700; }
#racePanel .hostBox { display: flex; gap: 14px; flex-wrap: wrap; align-items: flex-start; }
#raceChip { position: fixed; left: 8px; bottom: 8px; z-index: 9; background: rgba(20,22,32,.9); border: 2px solid #4ade80; border-radius: 10px; padding: 4px 8px; font: 800 12px system-ui, sans-serif; color: #eef; display: flex; gap: 6px; align-items: center; }
#raceChip[hidden] { display: none; }
#raceChip button { font: 800 12px system-ui; padding: 3px 8px; border-radius: 7px; border: 0; background: #3a3f56; color: #fff; }
body.touch #raceChip { bottom: auto; top: 44px; left: auto; right: 8px; }
#raceRes { margin: 6px 0; } #raceRes .pl b { min-width: 2.2em; }
@media (max-height: 520px) { #racePanel { font-size: 13.5px; padding: 8px 10px; } #racePanel .qr svg, #racePanel .qr img { width: 140px; height: 140px; } #racePanel .code { font-size: 26px; } #racePanel h2 { font-size: 17px; } }
`;
document.head.appendChild(css);
const panel = document.createElement('div'); panel.id = 'racePanel'; panel.hidden = true; document.body.appendChild(panel);
const chip = document.createElement('div'); chip.id = 'raceChip'; chip.hidden = true; document.body.appendChild(chip);
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const dot = (slot) => '<span class="dot" style="background:' + CSS[slot] + '"></span>';
const plRow = (p, extra = '') => '<div class="pl">' + dot(p.slot) + 'Rider ' + (p.slot + 1) + ': ' + esc(p.n) + (p.slot === R.slot && R.role ? ' (you)' : '') + extra + '</div>';
function keysOff(el) { el.addEventListener('keydown', e => e.stopPropagation()); el.addEventListener('keyup', e => e.stopPropagation()); }
keysOff(panel);

function show(html) { panel.innerHTML = html; panel.hidden = false; }
function hide() { panel.hidden = true; }
function nameInput() { return '<input class="nm" id="rcName" maxlength="3" placeholder="ABC" value="' + esc(myName) + '" autocomplete="off">'; }
function readName() { const e = $('rcName'); if (e) { myName = cleanName(e.value); try { localStorage.setItem('mx-race-name', myName); } catch (x) { } } return myName; }

function menu(prefill) {
  if (MX.TRACK !== 'main') { location.href = location.pathname + '?race=' + (prefill ? encodeURIComponent(prefill) : 'menu'); return; }
  if (R.role) return R.role === 'host' ? hostView() : joinView();
  show('<h2>Race with friends</h2>' +
    '<p>Up to 4 riders on the main track. One person <b>hosts</b> and shows a QR code; the others scan it with their phone camera (or type the code on a laptop).</p>' +
    '<div class="row"><b>Your initials:</b>' + nameInput() + '</div>' +
    '<div class="row"><button class="go" id="rcHost">HOST A RACE</button></div>' +
    '<div class="row"><b>Join with a code:</b><input id="rcCode" maxlength="7" placeholder="ABC234" value="' + esc(prefill || '') + '" autocomplete="off"><button class="go" id="rcJoin">JOIN</button></div>' +
    '<p class="small">Only bike positions, initials and race times are sent. The host has to allow each rider. Share the code only with people in the room. School networks may block racing; home Wi-Fi or phone data works best.</p>' +
    '<div class="row"><button id="rcClose">CLOSE</button></div><p id="rcMsg" class="warn"></p>');
  keysOff(panel);
  $('rcHost').onclick = () => { readName(); host(); };
  $('rcJoin').onclick = () => { readName(); const c = cleanCode($('rcCode').value); if (c.length !== 6) { $('rcMsg').textContent = 'The code has 6 letters and numbers.'; return; } join(c); };
  $('rcClose').onclick = hide;
  if (prefill) setTimeout(() => { const n = $('rcName'); if (n && !n.value) n.focus(); }, 50);
}

// ---------- QR code ----------
let qrLib = null;
function loadQR() {
  if (window.qrcode) return Promise.resolve(window.qrcode);
  if (qrLib) return qrLib;
  qrLib = new Promise((res, rej) => {
    let k = 0;
    const next = () => { if (k >= QR_URLS.length) { qrLib = null; return rej(new Error('qr')); }
      const s = document.createElement('script'); s.src = QR_URLS[k++]; s.async = true;
      s.onload = () => (window.qrcode ? res(window.qrcode) : next()); s.onerror = () => { s.remove(); next(); }; document.head.append(s); };
    next();
  });
  return qrLib;
}
const joinURL = (code) => location.origin + location.pathname.replace(/index\.html$/, '') + '?race=' + code;

// ---------- HOST ----------
let code = '';
function newCode() { const a = new Uint8Array(6); crypto.getRandomValues(a); return [...a].map(b => ALPHA[b % ALPHA.length]).join(''); }
async function host() {
  show('<h2>Race with friends</h2><p>Setting up the race room…</p>');
  for (let tries = 0; tries < 3; tries++) {
    code = newCode(); net = makeTransport(KIND);
    try { await net.host('mx' + code, onHostConn); break; }
    catch (e) { try { net.destroy(); } catch (x) { } net = null; if (e.code !== 'in-use') { show('<h2>Race with friends</h2><p class="warn">Couldn\'t reach the race service (' + esc(e.code || 'network') + '). Check the internet connection. School networks often block this; home Wi-Fi or phone data usually works.</p><div class="row"><button id="rcBack">BACK</button></div>'); $('rcBack').onclick = () => menu(); return; } }
  }
  if (!net) return;
  R.role = 'host'; R.slot = 0; R.players = [{ slot: 0, n: myName || 'P1' }]; R.results = [];
  hostView(); paintChip();
}
function onHostConn(c) {
  const info = { slot: -1, n: '', ok: false, pending: false, t0: performance.now() };
  conns.set(c, info);
  c.onData(m => hostMsg(c, info, m));
  c.onClose(() => { conns.delete(c); if (info.ok) { R.players = R.players.filter(p => p.slot !== info.slot); dropGhost(info.slot); sendRoster(); } hostView(true); });
  setTimeout(() => { if (conns.has(c) && !info.ok && !info.pending) c.close(); }, 15000);      // said nothing: close
}
function hostMsg(c, info, m) {
  if (!okMsg(m)) return;
  if (m.t === 'hi' && !info.ok && !info.pending) {
    const full = R.players.length + [...conns.values()].filter(i => i.pending).length >= MAX;
    if (full) { c.send({ t: 'no', why: 'The race is full (4 riders).' }); setTimeout(() => c.close(), 300); return; }
    if (L.id === 'race' && !L.done && R.goAt) { c.send({ t: 'no', why: 'A race is running. Try again when it ends.' }); setTimeout(() => c.close(), 300); return; }
    info.n = cleanName(m.n); info.pending = true;
    setTimeout(() => { if (info.pending) { info.pending = false; c.send({ t: 'no', why: 'The host didn\'t answer.' }); setTimeout(() => c.close(), 300); hostView(true); } }, 60000);
    hostView(true); MX.say('A rider wants to join the race', 2); return;
  }
  if (!info.ok) return;                                  // nothing else is listened to until the host allows them
  if (m.t === 'st') { const st = cleanState(m); ghostIn(info.slot, st); relay(Object.assign({ t: 'st', k: info.slot }, st), c); }
  else if (m.t === 'fin') { const time = num(m.time, 1, 36000, 0); if (time && !R.results.some(r => r.slot === info.slot)) { R.results.push({ slot: info.slot, time }); sendResults(); } }
}
function allow(c, yes) {
  const info = conns.get(c); if (!info || !info.pending) return;
  info.pending = false;
  if (!yes) { c.send({ t: 'no', why: 'The host said no.' }); setTimeout(() => c.close(), 300); hostView(true); return; }
  const used = R.players.map(p => p.slot); let slot = 1; while (used.includes(slot)) slot++;
  if (slot >= MAX) { c.send({ t: 'no', why: 'The race is full.' }); setTimeout(() => c.close(), 300); return; }
  info.slot = slot; info.ok = true; if (!info.n) info.n = 'P' + (slot + 1);
  R.players.push({ slot, n: info.n }); R.players.sort((a, b) => a.slot - b.slot);
  c.send({ t: 'ok', slot, players: R.players });
  sendRoster(); hostView(true);
}
const okConns = () => [...conns.entries()].filter(([, i]) => i.ok).map(([c]) => c);
function relay(m, except) { for (const c of okConns()) if (c !== except) c.send(m); }
function sendRoster() { relay({ t: 'roster', players: R.players }); paintChip(); }
function sendResults() { relay({ t: 'res', results: R.results }); paintResults(); }
async function hostView(refresh) {
  if (refresh && panel.hidden) { paintChip(); const pend = [...conns.values()].some(i => i.pending); if (!pend) return; }
  const pend = [...conns.entries()].filter(([, i]) => i.pending);
  show('<h2>Race with friends: you are the host</h2>' +
    '<div class="hostBox"><div class="qr" id="rcQR"></div><div><p>Scan with a phone camera, or type this code:</p><div class="code">' + code + '</div>' +
    '<p class="small">Up to 3 friends can join. You have to allow each one.</p></div></div>' +
    (pend.length ? '<p><b>Wants to join:</b></p>' + pend.map(([, i], k) => '<div class="pl">' + esc(i.n || '?') + ' <button class="go" data-ok="' + k + '">ALLOW</button><button class="no" data-no="' + k + '">NO</button></div>').join('') : '') +
    '<p><b>Riders:</b></p>' + R.players.map(p => plRow(p)).join('') +
    '<div class="row"><b>Laps:</b><select id="rcLaps"><option value="1">1</option><option value="2">2</option><option value="3">3</option></select>' +
    '<button class="go" id="rcStart">START RACE</button></div>' +
    '<div id="raceRes"></div>' +
    '<div class="row"><button id="rcHide">HIDE</button><button class="no" id="rcEnd">END RACE ROOM</button></div>');
  keysOff(panel);
  $('rcLaps').value = String(R.laps);
  $('rcLaps').onchange = () => { R.laps = +$('rcLaps').value || 1; };
  pend.forEach(([c], k) => { panel.querySelector('[data-ok="' + k + '"]').onclick = () => allow(c, true); panel.querySelector('[data-no="' + k + '"]').onclick = () => allow(c, false); });
  $('rcStart').onclick = startRace;
  $('rcHide').onclick = hide;
  $('rcEnd').onclick = () => leave('You ended the race room.');
  paintResults();
  try { const qrcode = await loadQR(); const q = qrcode(0, 'M'); q.addData(joinURL(code)); q.make(); const el = $('rcQR'); if (el) el.innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); }
  catch (e) { const el = $('rcQR'); if (el) el.outerHTML = '<p class="small">(The QR code couldn\'t load. Type the code instead.)</p>'; }
}
function startRace() {
  R.laps = +($('rcLaps') && $('rcLaps').value) || R.laps || 1;
  R.results = []; const IN = 4500;
  relay({ t: 'go', laps: R.laps, inMs: IN });
  beginRace(IN);
}
function beginRace(inMs) {
  hide(); for (const g of ghosts.values()) g.buf.length = 0;
  MX.startLesson('race');
  R.goAt = performance.now() + inMs;
  paintChip();
}

// ---------- JOIN ----------
async function join(c6) {
  show('<h2>Race with friends</h2><p>Finding race ' + esc(c6) + '…</p>');
  net = makeTransport(KIND);
  try { hostConn = await net.join('mx' + c6); }
  catch (e) { try { net.destroy(); } catch (x) { } net = null; hostConn = null;
    show('<h2>Race with friends</h2><p class="warn">' + (e.code === 'not-found' ? 'No race with that code. Check the code, and that the host\'s page is still open.' : 'Couldn\'t connect (' + esc(e.code || 'network') + '). School networks often block this; home Wi-Fi or phone data usually works.') + '</p><div class="row"><button id="rcBack">BACK</button></div>');
    $('rcBack').onclick = () => menu(c6); return; }
  code = c6; R.role = 'join';
  hostConn.onData(joinMsg);
  hostConn.onClose(() => { if (R.role) leave('The host left, so the race ended.'); });
  hostConn.send({ t: 'hi', n: myName });
  show('<h2>Race with friends</h2><p>Asking the host to let you in… (they need to tap ALLOW)</p><div class="row"><button id="rcLeave">CANCEL</button></div>');
  $('rcLeave').onclick = () => leave('');
}
function joinMsg(m) {
  if (!okMsg(m)) return;
  if (m.t === 'no') { leave(String(m.why || 'The host said no.').slice(0, 80)); return; }
  if (m.t === 'ok') { R.slot = Math.round(num(m.slot, 1, MAX - 1, 1)); R.players = cleanPlayers(m.players); R.joined = true; joinView(); paintChip(); return; }
  if (!R.joined) return;
  if (m.t === 'roster') { R.players = cleanPlayers(m.players); for (const s of [...ghosts.keys()]) if (!R.players.some(p => p.slot === s)) dropGhost(s); if (!panel.hidden) joinView(); paintChip(); }
  else if (m.t === 'go') { R.laps = Math.round(num(m.laps, 1, 3, 1)); R.results = []; beginRace(num(m.inMs, 1000, 8000, 4500)); }
  else if (m.t === 'st') { const k = Math.round(num(m.k, 0, MAX - 1, -1)); if (k >= 0 && k !== R.slot) ghostIn(k, cleanState(m)); }
  else if (m.t === 'res') { R.results = cleanResults(m.results); paintResults(); }
}
function joinView() {
  if (!R.joined) return;
  show('<h2>Race with friends</h2><p>You\'re in race <b>' + esc(code) + '</b>. Waiting for the host to start.</p>' +
    '<p><b>Riders:</b></p>' + R.players.map(p => plRow(p)).join('') + '<div id="raceRes"></div>' +
    '<div class="row"><button id="rcHide">HIDE</button><button class="no" id="rcLeave">LEAVE RACE</button></div>');
  keysOff(panel);
  $('rcHide').onclick = hide; $('rcLeave').onclick = () => leave('');
  paintResults();
}

// ---------- leaving ----------
function leave(msg) {
  const was = R.role;
  R.role = null; R.joined = false; R.goAt = null; R.players = []; R.results = []; R.slot = 0;
  try { if (was === 'host') relay({ t: 'bye' }); } catch (e) { }
  for (const c of [...conns.keys()]) { try { c.close(); } catch (e) { } } conns.clear();
  try { if (net) net.destroy(); } catch (e) { } net = null; hostConn = null;
  for (const s of [...ghosts.keys()]) dropGhost(s);
  paintChip();
  if (msg) { show('<h2>Race with friends</h2><p>' + esc(msg) + '</p><div class="row"><button id="rcBack">OK</button></div>'); $('rcBack').onclick = () => menu(); } else hide();
}
window.addEventListener('pagehide', () => { if (R.role) leave(''); });

// ---------- finishing and results ----------
R.onFinish = (time) => {
  R.goAt = null;
  if (R.role === 'host') { if (!R.results.some(r => r.slot === 0)) R.results.push({ slot: 0, time }); sendResults(); }
  else if (R.role === 'join' && hostConn) hostConn.send({ t: 'fin', time: Math.round(time * 100) / 100 });
};
function standings() {
  const done = [...R.results].sort((a, b) => a.time - b.time);
  const nm = (s) => (R.players.find(p => p.slot === s) || { n: 'P' + (s + 1) }).n;
  const rows = done.map((r, i) => ({ slot: r.slot, n: nm(r.slot), txt: (i + 1) + '. ' + fmtT(r.time) }));
  for (const p of R.players) if (!done.some(r => r.slot === p.slot)) rows.push({ slot: p.slot, n: p.n, txt: 'still riding' });
  return rows;
}
R.resultHTML = () => R.role ? '<div style="margin-top:6px">' + standings().map(r => '<div style="display:flex;gap:6px;align-items:center">' + dot(r.slot) + '<b>' + esc(r.n) + '</b> ' + esc(r.txt) + '</div>').join('') + (R.role === 'host' ? '<div class="small">Host: open RACE to start another race.</div>' : '') + '</div>' : '';
R.place = () => { if (!R.role || R.players.length < 2) return ''; const me = progOf(R.slot); let ahead = 0; for (const p of R.players) if (p.slot !== R.slot && progOf(p.slot) > me) ahead++; return 'place ' + (ahead + 1) + ' of ' + R.players.length; };
function progOf(slot) { if (slot === R.slot) return (L.f && L.f.laps || 0) + Math.min(1, (L.prog || 0) / MX.T.length); const g = ghosts.get(slot); const st = g && g.buf.length && g.buf[g.buf.length - 1].st; return st ? st.lp + st.pr : 0; }
function paintResults() {
  const el = $('raceRes'); if (el) el.innerHTML = R.results.length ? '<p><b>Last race:</b></p>' + standings().map(r => '<div class="pl">' + dot(r.slot) + '<b>' + esc(r.n) + '</b> ' + esc(r.txt) + '</div>').join('') : '';
  if (L.id === 'race' && L.done) { const d = $('doneSum'); if (d && L.def) { const old = d.innerHTML.split('<div style="margin-top:6px">')[0]; d.innerHTML = old + R.resultHTML(); } }
  paintChip();
}
function paintChip() {
  if (!R.role) { chip.hidden = true; return; }
  chip.hidden = false;
  chip.innerHTML = '<span>RACE ' + esc(code) + ' · ' + R.players.length + ' rider' + (R.players.length === 1 ? '' : 's') + '</span>' + ([...conns.values()].some(i => i.pending) ? '<b style="color:#fde047">· someone wants in</b>' : '') + '<button id="rcOpen">OPEN</button>';
  $('rcOpen').onclick = () => (R.role === 'host' ? hostView() : joinView());
}

// ---------- the other riders' bikes ----------
function makeLabel(text, color) {
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 64; const g = cv.getContext('2d');
  g.fillStyle = 'rgba(0,0,0,.55)'; g.beginPath(); g.roundRect ? g.roundRect(4, 6, 120, 52, 14) : g.rect(4, 6, 120, 52); g.fill();
  g.strokeStyle = color; g.lineWidth = 6; g.stroke();
  g.fillStyle = '#fff'; g.font = '900 34px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 64, 34);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), depthTest: false, transparent: true }));
  sp.scale.set(1.2, 0.6, 1); sp.renderOrder = 5; return sp;
}
function ghostOf(slot) {
  let g = ghosts.get(slot); if (g) return g;
  const n = (R.players.find(p => p.slot === slot) || { n: 'P' + (slot + 1) }).n;
  const bike = makeDirtBike(THREE, { number: String(slot + 1), color: COL[slot], jersey: JER[slot] });
  const label = makeLabel(n, CSS[slot]); scene.add(bike.root); scene.add(label);
  g = { bike, label, buf: [], n }; ghosts.set(slot, g); return g;
}
function dropGhost(slot) { const g = ghosts.get(slot); if (!g) return; scene.remove(g.bike.root); scene.remove(g.label); ghosts.delete(slot); }
function ghostIn(slot, st) { if (slot === R.slot) return; const g = ghostOf(slot); g.buf.push({ t: performance.now(), st }); if (g.buf.length > 20) g.buf.shift(); }
const lerpA = (a, b, k) => { let d = b - a; d = Math.atan2(Math.sin(d), Math.cos(d)); return a + d * k; };
let sendT = 0;
MX.FRAME_HOOKS.push((dt) => {
  const racing = R.role && L.id === 'race';
  // send my bike about 15 times a second
  if (racing && (sendT += dt) > 0.066) {
    sendT = 0;
    const st = { x: +P.x.toFixed(2), y: +P.y.toFixed(2), z: +P.z.toFixed(2), h: +P.h.toFixed(3), p: +((P.pitch || 0) + (P.air ? 0 : (P.wh || 0))).toFixed(3), l: +(P.fallen ? 1.4 * (P.fallen.side || 1) : P.lean).toFixed(3),
      b: +(P.bar || 0).toFixed(2), v: +P.v.toFixed(2), s: P.stand ? 1 : 0, f: P.fallen ? 1 : 0, lp: (L.f && L.f.laps) || 0, pr: +Math.min(1, (L.prog || 0) / MX.T.length).toFixed(3) };
    if (R.role === 'host') relay(Object.assign({ t: 'st', k: 0 }, st));
    else if (hostConn) hostConn.send(Object.assign({ t: 'st' }, st));
  }
  // draw the others, 0.12 s behind the newest update so they move smoothly
  const now = performance.now() - 120;
  for (const [, g] of ghosts) {
    const vis = racing && g.buf.length > 0; g.bike.root.visible = vis; g.label.visible = vis; if (!vis) continue;
    let a = g.buf[0], b = g.buf[g.buf.length - 1];
    for (let i = g.buf.length - 1; i > 0; i--) if (g.buf[i - 1].t <= now) { a = g.buf[i - 1]; b = g.buf[i]; break; }
    const k = b.t > a.t ? Math.max(0, Math.min(1, (now - a.t) / (b.t - a.t))) : 1, A = a.st, B = b.st;
    const x = A.x + (B.x - A.x) * k, y = A.y + (B.y - A.y) * k, z = A.z + (B.z - A.z) * k;
    g.bike.set({ x, y, z, h: lerpA(A.h, B.h, k), pitch: A.p + (B.p - A.p) * k, lean: A.l + (B.l - A.l) * k, bar: B.b, v: B.v, dt, stand: !!B.s, riderLean: 0, footOut: 0, showRider: true, thrown: null });
    g.label.position.set(x, y + 2.35, z);
  }
});

// ---------- the RACE button and ?race= links ----------
{
  const view = $('viewBtn');
  const b = document.createElement('button'); b.id = 'raceBtn'; b.textContent = 'RACE'; b.title = 'Race with friends: up to 4 riders, pair up with a QR code';
  b.onclick = () => { b.blur(); menu(); };
  if (view && view.parentNode) view.insertAdjacentElement('afterend', b);
  const q = new URLSearchParams(location.search).get('race');
  if (q) {
    try { const u = new URL(location.href); u.searchParams.delete('race'); history.replaceState(null, '', u.pathname + u.search); } catch (e) { }
    const c6 = cleanCode(q);
    setTimeout(() => { const sc = $('startCard'); if (sc) sc.hidden = true; menu(c6.length === 6 ? c6 : ''); }, 600);
  }
}
