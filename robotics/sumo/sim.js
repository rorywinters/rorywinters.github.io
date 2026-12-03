// ==========================================================
//  SUMO READY - sim.js - V1 (script #1, build 20261203-su1)
//  Robot sumo: your blue wedge robot against the computer's red one on a black ring with a white edge.
//  Rory (Dec 3 2026): start at the start lines in the middle, the computer drives the other robot,
//  10 levels, each win moves you up and the computer gets harder. Controls like the RC car (two-stick),
//  plus TANK (one stick per wheel), keyboard W/S/A/D like the Unreal wedge robot, phone sticks and a game controller.
//  Sizes follow the Unreal lesson: ring radius 7.7 m (white edge), robot top speed 6 m/s (Max Speed 600), turn 150°/s.
//  Wedge rule: a front that hits the other robot's side or back slides under it and lifts its wheels (less grip).
//  Test hook: window.SUMO
// ==========================================================
import * as THREE from 'three';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const DEG = Math.PI / 180;
const wrapA = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
const BUILD = window.RR_BUILD || 'su';
const QS = new URLSearchParams(location.search);

// ---------- settings (saved) ----------
const SKEY = 'sumoReadySet';
const SET = Object.assign({ sound: 'on', tx: 'twostick', touch: 'auto', best: 0, view: 'arena' }, (() => { try { return JSON.parse(localStorage.getItem(SKEY) || '{}'); } catch (e) { return {}; } })());
function saveSet() { try { localStorage.setItem(SKEY, JSON.stringify(SET)); } catch (e) { } }

// ---------- sizes ----------
const R = 7.7, EDGE = 0.55, H_RING = 0.5;          // ring radius, white edge width, ring height
const VMAX = 6.0, WMAX = 330 * DEG, ACC = 16, LATG = 26, WACC = 12;   // su7 (Rory: "wheels aren't very grippy"): more grip for both robots   // speed m/s, turn, drive force, side grip, turn response
const RLEN = 2.0, RWID = 1.8, CR = 0.9, COFF = 0.1;   // robot size; collision = two circles of radius CR at ±COFF
const START = 2.0;   // su2: robots sit right behind their start line (lines are one robot length apart, like mini sumo)
const LIFT = 0.35;                                   // grip left when another wedge is under you

// ---------- renderer / scene ----------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
$('view').appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x2a2f38);
scene.fog = new THREE.Fog(0x2a2f38, 40, 110);
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 300);
scene.add(new THREE.HemisphereLight(0xffffff, 0x445566, 1.6));
const sun = new THREE.DirectionalLight(0xffffff, 1.4); sun.position.set(-8, 20, 6); scene.add(sun);
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();
const M = (c, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ color: c }, o));

// ---------- gym floor and the ring ----------
{
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d');
  for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#c89a5e' : '#bf9156'; g.fillRect(0, i * 32, 512, 32); for (let k = 0; k < 4; k++) { g.fillStyle = 'rgba(80,50,20,.25)'; g.fillRect(((i * 137 + k * 131) % 512), i * 32, 2, 32); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(8, 8); if ('colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshLambertMaterial({ map: t })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
  // painted gym lines
  const line = (w, d, x, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), M(0x1e5aa8)); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.01, z); scene.add(m); };
  line(40, 0.15, 0, -16); line(40, 0.15, 0, 16); line(0.15, 32, -20, 0); line(0.15, 32, 20, 0);
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H_RING, 128), M(0xf2f2f2)); ring.position.y = H_RING / 2; scene.add(ring);
  const top = new THREE.Mesh(new THREE.CircleGeometry(R - EDGE, 128), M(0x111111)); top.rotation.x = -Math.PI / 2; top.position.y = H_RING + 0.005; scene.add(top);
  // the two start lines (brown), side by side across the middle, like a real robot sumo ring
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.2), M(0x8a4b22)); m.rotation.x = -Math.PI / 2; m.position.set(0, H_RING + 0.01, s * 1.0); scene.add(m); }
}

// ---------- the wedge robots (the same design as the Blender lesson: wedge body, two wheels at the back) ----------
function buildRobot(col) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const sh = new THREE.Shape(); sh.moveTo(-RLEN / 2, 0); sh.lineTo(RLEN / 2, 0); sh.lineTo(RLEN / 2, 0.06); sh.lineTo(-RLEN / 2 + 0.15, 0.75); sh.lineTo(-RLEN / 2, 0.75); sh.lineTo(-RLEN / 2, 0);
  const g = new THREE.ExtrudeGeometry(sh, { depth: RWID - 0.5, bevelEnabled: false }); g.translate(0, 0, -(RWID - 0.5) / 2);
  const wedge = new THREE.Mesh(g, M(col)); wedge.position.y = 0.06; body.add(wedge);
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.03, RWID - 0.5), M(0xc9d1d9)); blade.position.set(RLEN / 2 - 0.1, 0.08, 0); blade.rotation.z = Math.atan2(0.69, RLEN - 0.15); body.add(blade);
  const wheels = [];
  for (const s of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.22, 20), M(0x1b1b1b)); w.rotation.x = Math.PI / 2; w.position.set(-0.45, 0.36, s * (RWID / 2 - 0.12)); body.add(w);
    const hub = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.06, 0.23), M(0x999999)); hub.position.copy(w.position); body.add(hub); wheels.push(hub);
  }
  const eye = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.5), M(0xffffff)); eye.position.set(-RLEN / 2 + 0.25, 0.75, 0); body.add(eye);
  scene.add(root); return { root, body, wheels };
}
function newBot(col, name) { return { name, x: 0, z: 0, h: 0, vx: 0, vz: 0, w: 0, grip: 1, lift: 0, out: false, fall: 0, y: H_RING, tilt: 0, th: 0, turn: 0, wl: 0, wr: 0, power: 1, mesh: buildRobot(col), spin: 0 }; }
const YOU = newBot(0x2f7fe0, 'You'), CPU = newBot(0xd9342b, 'CPU');
const BOTS = [YOU, CPU];

// ---------- levels: how the computer drives at each level ----------
// t = 0 at level 1, 1 at level 10. power = its motor strength compared with yours.
function cpuSkill(lv) {
  const t = (lv - 1) / 9;
  return { t, tyres: 0.8 + 0.32 * t, power: 0.7 + 0.4 * t, turn: 0.5 + 0.5 * t, react: 0.65 - 0.57 * t, aimErr: 28 * (1 - t) * DEG, edge: t >= 0.1, flank: t >= 0.3, face: t >= 0.45, dodge: t >= 0.65, wander: 0.4 * (1 - t) };
}
const G = { level: 1, you: 0, cpu: 0, state: 'menu', t: 0, roundT: 0, cd: 0, msgT: 0, paused: false, skill: cpuSkill(1), aiSeen: null, aiT: 0, aiWand: 0, aiSide: 1, aiDodge: 0, winner: null };

function placeBots() {
  // su4 (Rory, Dec 3 2026): your robot sits right in front of you (nearest the arena camera), sideways, facing left or right;
  // the computer's robot is behind its own start line facing the other way. Round 1 is random, then it alternates
  // (left, right, left or right, left, right). A drawn round keeps the same facing.
  const n = G.you + G.cpu, dir = (n % 2 ? -1 : 1) * (G.firstDir || 1);   // +1 = your robot faces right on screen
  G.dir = dir;
  Object.assign(YOU, { wh: 0, x: 0, z: START, h: dir > 0 ? 0 : Math.PI, vx: 0, vz: 0, w: 0, out: false, fall: 0, y: H_RING, tilt: 0, lift: 0, grip: 1, th: 0, turn: 0 });
  Object.assign(CPU, { wh: 0, x: 0, z: -START, h: dir > 0 ? Math.PI : 0, vx: 0, vz: 0, w: 0, out: false, fall: 0, y: H_RING, tilt: 0, lift: 0, grip: 1, th: 0, turn: 0 });
  G.aiSeen = { x: YOU.x, z: YOU.z, h: YOU.h }; G.aiT = 0; G.aiErr = 0; G.aiStuck = 0; G.aiBack = 0; G.aiSide = Math.random() < 0.5 ? -1 : 1; G.aiDodge = 0;
}

// ---------- match flow ----------
function startMatch(lv) {
  G.level = clamp(lv, 1, 10); G.skill = cpuSkill(G.level); G.you = 0; G.cpu = 0; G.firstDir = Math.random() < 0.5 ? -1 : 1;
  CPU.power = G.skill.power; CPU.tyres = G.skill.tyres;
  ['menu', 'done'].forEach(id => $(id).hidden = true);
  startRound(); hud();
}
function startRound() { placeBots(); G.state = 'count'; G.cd = 3.6; G.roundT = 60; G.winner = null; big(''); }
function endRound(winner, why) {
  if (G.state !== 'fight') return;
  G.state = 'over'; G.t = 0; G.winner = winner;
  if (winner === YOU) G.you++; else if (winner === CPU) G.cpu++;
  hud();
  if (winner) { big(winner === YOU ? 'POINT!' : 'OUT!', why); winner === YOU ? tune([660, 880, 1100]) : tune([330, 247]); hap(winner === YOU ? 'tap' : 'bump'); }
  else { big('DRAW', 'Time ran out. Go again.'); tune([440, 440]); }
}
function afterRound() {
  if (G.you >= 2 || G.cpu >= 2) { finishMatch(G.you >= 2); return; }
  startRound();
}
function finishMatch(won) {
  G.state = 'done'; big('');
  if (won && G.level > SET.best) { SET.best = G.level; saveSet(); }
  $('doneTitle').textContent = won ? (G.level >= 10 ? 'Champion! All 10 levels beaten!' : 'You win Level ' + G.level + '!') : 'The computer wins Level ' + G.level;
  $('doneTitle').className = won ? 'win' : 'lose';
  $('doneText').textContent = 'Rounds: you ' + G.you + ', computer ' + G.cpu + '. ' +
    (won ? (G.level < 10 ? 'Level ' + (G.level + 1) + ' is unlocked: the computer pushes harder and drives smarter.' : 'You beat the best the computer has.') : 'Try again. Keep your wedge pointed at the other robot and hit it from the side.');
  $('doneNext').hidden = !won || G.level >= 10; $('doneNext').innerHTML = 'NEXT LEVEL <kbd>Enter</kbd>';
  $('doneAgain').innerHTML = won ? 'AGAIN' : 'TRY AGAIN <kbd>Enter</kbd>';
  $('done').hidden = false; won ? tune([523, 659, 784, 1047]) : tune([392, 330, 262]);
}
$('doneNext').onclick = () => startMatch(G.level + 1);
$('doneAgain').onclick = () => startMatch(G.level);
$('doneMenu').onclick = () => openMenu();
$('resetBtn').onclick = () => { if (G.state !== 'menu') startMatch(G.level); };

function openMenu() {
  G.state = 'menu'; $('done').hidden = true; big('');
  const grid = $('lvlGrid'); grid.innerHTML = '';
  for (let i = 1; i <= 10; i++) {
    const b = document.createElement('button'); const open = i <= SET.best + 1;
    b.innerHTML = i + '<small>' + (i <= SET.best ? 'won ✔' : open ? 'play' : 'locked') + '</small>';
    b.disabled = !open; if (i <= SET.best) b.classList.add('won'); if (i === SET.best + 1) b.classList.add('next');
    b.onclick = () => startMatch(i); grid.appendChild(b);
  }
  $('menu').hidden = false;
}
$('lvlBtn').onclick = () => openMenu();
$('menuClose').onclick = () => { $('menu').hidden = true; if (G.state === 'menu') startMatch(Math.min(10, SET.best + 1)); };
$('levelsReset').onclick = () => { SET.best = 0; saveSet(); msg('Levels locked again: start at Level 1', 2); openMenu(); };

function big(t, sub) { const b = $('big'); if (!t) { b.hidden = true; return; } b.innerHTML = ''; b.append(t); if (sub) { const s = document.createElement('small'); s.textContent = sub; b.appendChild(s); } b.hidden = false; }
function msg(t, s = 2) { const m = $('msg'); m.textContent = t; m.hidden = false; G.msgT = s; }
function hud() { $('lvlChip').textContent = 'Level ' + G.level; $('youChip').textContent = 'You ' + G.you; $('cpuChip').textContent = 'CPU ' + G.cpu; }

// ---------- the computer driver ----------
function cpuThink(dt) {
  const S = G.skill, me = CPU, op = YOU;
  // it only "sees" where you are every react seconds (slow reactions at low levels)
  G.aiT -= dt; if (G.aiT <= 0) { G.aiT = S.react; G.aiSeen = { x: op.x, z: op.z, h: op.h, vx: op.vx, vz: op.vz }; G.aiErr = (Math.random() * 2 - 1) * S.aimErr; }
  const o = G.aiSeen; G.aiWand += dt * (0.6 + Math.random());
  const fwd = [Math.cos(me.h), Math.sin(me.h)];
  let tx = o.x + (o.vx || 0) * S.react * 0.5, tz = o.z + (o.vz || 0) * S.react * 0.5;
  const dx = op.x - me.x, dz = op.z - me.z, dist = Math.hypot(dx, dz) || 1;
  const opF = [Math.cos(o.h), Math.sin(o.h)];
  const opFacesMe = (-dx * opF[0] - dz * opF[1]) / dist;   // 1 = your wedge points straight at it
  // FLANK (level 5+): when your wedge faces it, aim beside you to hit your side instead of nose to nose
  // (su4: only from farther away, and less of an offset as it closes in, so it commits instead of circling)
  if (S.flank && opFacesMe > 0.6 && dist > 3.5) { const lx = -opF[1], lz = opF[0], off = Math.min(2.4, (dist - 3.5) * 0.9); tx += lx * G.aiSide * off; tz += lz * G.aiSide * off; }
  let want = Math.atan2(tz - me.z, tx - me.x) + G.aiErr + Math.sin(G.aiWand) * S.wander;
  // FACE (level 6+): close and you're charging: turn to meet you wedge to wedge (don't show its side)
  if (S.face && dist < 4.2 && opFacesMe > 0.75) want = Math.atan2(dz, dx);
  // DODGE (level 8+): near the edge with you charging straight at it: slip sideways
  const rMe = Math.hypot(me.x, me.z);
  if (S.dodge && rMe > R - 3 && opFacesMe > 0.85 && dist < 4.5 && dist > 2.4) { G.aiDodge = 0.5; }
  if (G.aiDodge > 0) { G.aiDodge -= dt; want = Math.atan2(dz, dx) + G.aiSide * 80 * DEG; }
  // EDGE (level 3+): heading out near the edge and not touching you: turn back to the middle
  const outward = (me.x * fwd[0] + me.z * fwd[1]) / (rMe || 1);
  if (S.edge && rMe > R - 2.2 && outward > 0.25 && dist > 2.6) want = Math.atan2(-me.z, -me.x);
  // STUCK (level 4+): pushing nose to nose and getting nowhere: keep pushing but swing the wedge round toward a side
  const speed = Math.hypot(me.vx, me.vz);
  if (S.flank && dist < 2.3 && opFacesMe > 0.7 && speed < 1) G.aiStuck = Math.min(3, (G.aiStuck || 0) + dt); else G.aiStuck = Math.max(0, (G.aiStuck || 0) - dt);
  if (G.aiStuck > 1.0 - 0.5 * S.t) want = Math.atan2(dz, dx) + G.aiSide * 30 * DEG;
  const err = wrapA(want - me.h);
  me.turn = clamp(err * 4, -1, 1) * S.turn * 0.78;   // its normal turning stays under spin-attack speed
  // su4: line up first, then charge. Pointed well off: slow down and spin on the spot (no circling round each other).
  const ae = Math.abs(err), lim = (40 - 15 * S.t) * DEG;
  me.th = ae < lim ? 1 : ae < 70 * DEG ? 0.35 : dist < 2.4 && ae < 90 * DEG ? 0.6 : 0.05;
  // su6: smart levels (6+) know that ramming nose to nose gets them lifted: when you're facing it and close, it eases in
  // (and stops dead if you're charging, so you ride up onto its wedge)
  const meFacesOp = (dx * fwd[0] + dz * fwd[1]) / dist, opSpeed = Math.max(0, -((op.vx * dx + op.vz * dz) / dist));
  if (S.face && opFacesMe > 0.75 && meFacesOp > 0.75 && dist < 4.5) me.th = opSpeed > 1.5 ? 0.1 : Math.min(me.th, dist < 2.8 ? 0.08 : 0.45);   // the last bit at a crawl, so it doesn't climb your wedge
  if (S.face) me.th = Math.min(me.th, 0.8);            // smart levels keep the stick at 80%: no catwalk
  if (op.lift > 0.25 && meFacesOp > 0.5) me.th = S.face ? 0.8 : 1;   // you're up on its wedge: now push hard
}

// ---------- inputs: keyboard, touch, controller ----------
const keys = new Set();
const isTank = () => SET.tx === 'tank';
addEventListener('keydown', (e) => {
  if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  startAudio(); const c = e.code;
  // su3 (Rory): on a computer, Ctrl + / Ctrl − zoom the view (instead of the whole page); Ctrl 0 = back to normal
  if (e.ctrlKey || e.metaKey) {
    if (c === 'Equal' || c === 'NumpadAdd') { e.preventDefault(); setZoom(ZOOM / 1.2); return; }
    if (c === 'Minus' || c === 'NumpadSubtract') { e.preventDefault(); setZoom(ZOOM * 1.2); return; }
    if (c === 'Digit0' || c === 'Numpad0') { e.preventDefault(); setZoom(1); resetPan(); return; }
    return;
  }
  if (/^(Arrow|Space)/.test(c)) e.preventDefault();
  if (c === 'Enter' && !$('done').hidden) { (!$('doneNext').hidden ? $('doneNext') : $('doneAgain')).click(); return; }
  if (keys.has(c)) return; keys.add(c); keyAction(c);
});
addEventListener('keyup', (e) => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
function keyAction(c) {
  if (c === 'Escape') { toggleSettings(); return; }
  if (c === 'KeyP') { togglePause(); return; }
  if (G.paused) return;
  if (c === 'KeyV') cycleView(); else if (c === 'KeyT') setTx(isTank() ? 'twostick' : 'tank'); else if (c === 'KeyR') $('resetBtn').click();
}
function togglePause(v) { G.paused = v === undefined ? !G.paused : v; $('pauseCard').hidden = !G.paused; $('pauseBtn').classList.toggle('on', G.paused); }
$('pauseBtn').onclick = () => togglePause(); $('unpause').onclick = () => togglePause(false);

const TOUCH = { l: null, r: null };
// su2 (Rory, Dec 3 2026): "make my control sticks return to center if I don't touch them". Each stick follows its own finger,
// wherever it moves, and springs back to the centre the moment that finger lifts, even off the stick or off the screen.
const SPRINGS = [];
function spring(el, fn, done) {
  const sp = { id: null, release() { if (sp.id === null) return; sp.id = null; done(); } }; SPRINGS.push(sp);
  el.addEventListener('pointerdown', (e) => { e.preventDefault(); startAudio(); try { el.setPointerCapture(e.pointerId); } catch (er) { } sp.id = e.pointerId; fn(e); });
  addEventListener('pointermove', (e) => { if (e.pointerId === sp.id) fn(e); });
  const up = (e) => { if (e.pointerId === sp.id) sp.release(); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
}
addEventListener('touchend', (e) => { if (!e.touches.length) SPRINGS.forEach(sp => sp.release()); });   // last finger off: everything back to centre
addEventListener('blur', () => SPRINGS.forEach(sp => sp.release()));
document.addEventListener('visibilitychange', () => { if (document.hidden) SPRINGS.forEach(sp => sp.release()); });
const vAxis = (el, e) => { const r = el.getBoundingClientRect(); return clamp(((r.top + r.height / 2) - e.clientY) / (r.height / 2 - 20), -1, 1); };
const hAxis = (el, e) => { const r = el.getBoundingClientRect(); return clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2 - 20), -1, 1); };
spring($('sL'), (e) => { TOUCH.l = vAxis($('sL'), e); }, () => { TOUCH.l = null; });
spring($('sR'), (e) => { TOUCH.r = isTank() ? vAxis($('sR'), e) : hAxis($('sR'), e); }, () => { TOUCH.r = null; });
function touchOn() { return SET.touch === 'on' || (SET.touch === 'auto' && (matchMedia('(pointer: coarse)').matches || QS.get('touch') === '1')); }
function paintTouchSet() { document.body.classList.toggle('touch', touchOn()); $('touchBtn').textContent = 'SCREEN CONTROLS: ' + SET.touch.toUpperCase(); }
$('touchBtn').onclick = () => { SET.touch = SET.touch === 'auto' ? 'on' : SET.touch === 'on' ? 'off' : 'auto'; saveSet(); paintTouchSet(); };

const HAP = window.Haptics || null;
function hap(n) { try { if (HAP && HAP.enabled()) HAP.play(n); } catch (e) { } }
const PAD = { prev: [], active: false, l: 0, r: 0, ly: 0, ry: 0 };
const DZ = (v, z = 0.12) => Math.abs(v) < z ? 0 : (v - Math.sign(v) * z) / (1 - z);
function padPoll() {
  const ps = navigator.getGamepads ? navigator.getGamepads() : []; let gp = null; for (const g of ps || []) if (g && g.connected) { gp = g; break; }
  if (!gp) { PAD.active = false; return; }
  const ax = gp.axes || [], b = gp.buttons || [];
  const val = (i) => b[i] ? (b[i].value || (b[i].pressed ? 1 : 0)) : 0, down = (i) => val(i) > 0.5;
  const edge = (i, fn) => { if (down(i) && !PAD.prev[i]) fn(); };
  PAD.ly = -DZ(ax[1] || 0); PAD.ry = -DZ(ax[3] || 0); PAD.rx = DZ(ax[2] || 0); PAD.lx = DZ(ax[0] || 0);
  const trig = val(7) - val(6);
  PAD.l = Math.abs(trig) > 0.04 ? trig : PAD.ly;
  PAD.r = PAD.rx || PAD.lx;
  if (!$('done').hidden) { edge(0, () => (!$('doneNext').hidden ? $('doneNext') : $('doneAgain')).click()); }
  else { edge(2, () => keyAction('KeyT')); edge(3, () => keyAction('KeyV')); edge(9, () => keyAction('KeyP')); }
  if (PAD.ly || PAD.ry || PAD.rx || PAD.lx || Math.abs(trig) > 0.04) PAD.active = true;
  PAD.prev = b.map((x, i) => down(i));
}
// I.a / I.b = the two stick positions: two-stick = go and turn, tank = left wheel and right wheel
const I = { a: 0, b: 0 }; let OVR = null;
function readInputs(dt) {
  const k = (c) => keys.has(c);
  const kg = ((k('KeyW') || k('ArrowUp')) ? 1 : 0) - ((k('KeyS') || k('ArrowDown')) ? 1 : 0);
  // su8: A / D turn at a normal speed; hold Shift for the full fast spin
  const kt = (((k('KeyD') || k('ArrowRight')) ? 1 : 0) - ((k('KeyA') || k('ArrowLeft')) ? 1 : 0)) * (k('ShiftLeft') || k('ShiftRight') ? 1 : 0.75);
  let a, b, kb = !!(kg || kt);
  if (isTank()) { a = clamp(kg + kt, -1, 1); b = clamp(kg - kt, -1, 1); }   // keys still mean go / spin in tank mode
  else { a = kg; b = kt; }
  if (TOUCH.l !== null) { a = TOUCH.l; kb = false; } if (TOUCH.r !== null) { b = TOUCH.r; kb = false; }
  if (PAD.active) { const pa = PAD.l, pb = isTank() ? PAD.ry : PAD.r; if (pa) { a = pa; kb = false; } if (pb) { b = pb; kb = false; } }
  if (OVR) { if (OVR.a !== undefined) a = OVR.a; if (OVR.b !== undefined) b = OVR.b; kb = false; }
  const r = kb ? 6 : 14;
  I.a += clamp(a - I.a, -r * dt, r * dt); I.b += clamp(b - I.b, -r * dt, r * dt);
  if (isTank()) { YOU.th = (I.a + I.b) / 2; YOU.turn = (I.a - I.b) / 2 * 2; }   // left wheel faster = turn right
  else { YOU.th = I.a; YOU.turn = I.b; }
  YOU.turn = clamp(YOU.turn, -1, 1);
}

// ---------- physics ----------
function circles(b) { const c = Math.cos(b.h), s = Math.sin(b.h); return [[b.x + c * COFF, b.z + s * COFF], [b.x - c * COFF, b.z - s * COFF]]; }
function drive(b, dt) {
  if (b.out) return;
  const c = Math.cos(b.h), s = Math.sin(b.h);
  const vf = b.vx * c + b.vz * s, vl = -b.vx * s + b.vz * c;
  const p = b.power, g = b.grip * (b.tyres || 1);   // tyres: the computer's grip at this level (yours = 1)
  // wheels: push toward the wanted speed (motors also brake when you let go), side grip stops sliding sideways
  const want = b.th * VMAX * Math.min(1, p);
  // pushing force is limited by the tyres' grip (the same for both robots); power = top speed and how fast it gets there
  const Ff = clamp((want - vf) * 8 * Math.min(1.15, p), -ACC * g, ACC * g);
  const Fl = clamp(-vl * 10, -LATG * g, LATG * g);   // (side grip uses the same tyres)
  b.vx += (Ff * c - Fl * s) * dt; b.vz += (Ff * s + Fl * c) * dt;
  // turning (spins on the spot, like the Unreal robot); a lifted robot can hardly turn
  // su8 (Rory: "robots can spin really fast"): full stick spins about 330 degrees a second; a curve keeps small stick moves gentle
  const tc = Math.sign(b.turn) * (0.35 * Math.abs(b.turn) + 0.65 * Math.abs(b.turn) ** 3);
  const wWant = tc * WMAX * Math.min(1, 0.5 + 0.5 * p);
  b.w += clamp(wWant - b.w, -WACC * g * dt * 4, WACC * g * dt * 4);
  b.h = wrapA(b.h + b.w * dt);
  b.x += b.vx * dt; b.z += b.vz * dt;
  b.wl += (vf + b.w * 0.8) * dt / 0.36; b.wr += (vf - b.w * 0.8) * dt / 0.36;
  // su7 CATWALK (Rory): punch full throttle from slow and the nose pops up (wheels are at the back). Up to about 9 degrees.
  // Ease the stick to about 80% to keep the wedge down. A robot with its nose up rides up onto the other wedge.
  const whWant = b.lift > 0.3 ? 0 : Math.max(0, b.th - 0.82) / 0.18 * Math.max(0, 1 - vf / (VMAX * 0.7)) * 0.16;
  b.wh = (b.wh || 0) + clamp(whWant - (b.wh || 0), -dt * 1.2, dt * 0.9);
}
// su8 (Rory, Dec 3 2026): "the robots kind of go into each other ... make them act more solid" and "once you get under the
// robot you should be able to maintain that". Robots are now solid rectangles (their real 2.0 m x 1.8 m footprint), pushed
// fully apart every step, and a wedge that gets under stays under while its nose stays on the other robot.
function corners(b) {
  const c = Math.cos(b.h), s = Math.sin(b.h), hl = RLEN / 2, hw = RWID / 2;
  return [[hl, hw], [hl, -hw], [-hl, -hw], [-hl, hw]].map(([f, l]) => [b.x + c * f - s * l, b.z + s * f + c * l]);
}
function sat(A, B) {   // separating-axis test for two rectangles: returns { n (unit, A -> B), pen } or null
  const ca = corners(A), cb = corners(B);
  const axes = [[Math.cos(A.h), Math.sin(A.h)], [-Math.sin(A.h), Math.cos(A.h)], [Math.cos(B.h), Math.sin(B.h)], [-Math.sin(B.h), Math.cos(B.h)]];
  let best = null;
  for (const ax of axes) {
    let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
    for (const p of ca) { const d = p[0] * ax[0] + p[1] * ax[1]; a0 = Math.min(a0, d); a1 = Math.max(a1, d); }
    for (const p of cb) { const d = p[0] * ax[0] + p[1] * ax[1]; b0 = Math.min(b0, d); b1 = Math.max(b1, d); }
    const o = Math.min(a1, b1) - Math.max(a0, b0); if (o <= 0) return null;
    if (!best || o < best.pen) { let n = ax; if ((B.x - A.x) * n[0] + (B.z - A.z) * n[1] < 0) n = [-n[0], -n[1]]; best = { n, pen: o }; }
  }
  return best;
}
const SPIN_FLIP = 3.6;   // rad/s (about 200 degrees a second): a spinning wedge this fast that catches the other robot flips it up
function collide(dt) {
  YOU.grip = 1; CPU.grip = 1;
  if (YOU.out || CPU.out) return;
  const A = YOU, B = CPU; let hit = null;
  for (let it = 0; it < 4; it++) {                                        // push apart completely (a few passes)
    const c = sat(A, B); if (!c) break; hit = c;
    const n = c.n, pen = c.pen + 0.002;
    A.x -= n[0] * pen / 2; A.z -= n[1] * pen / 2; B.x += n[0] * pen / 2; B.z += n[1] * pen / 2;
  }
  const now = performance.now();
  if (!hit) {
    // apart: the lift lingers a moment (small bumps don't drop a robot off your wedge), then settles
    for (const b of [A, B]) if (now - (b.liftT || 0) > 350) b.lift = Math.max(0, b.lift - dt * 2.5);
    A.grip = 1 - (1 - LIFT) * A.lift; B.grip = 1 - (1 - LIFT) * B.lift; return;
  }
  const nx = hit.n[0], nz = hit.n[1];                                     // from you toward the computer
  const vr = (B.vx - A.vx) * nx + (B.vz - A.vz) * nz;
  if (vr < 0) { const j = -1.05 * vr / 2; A.vx -= j * nx; A.vz -= j * nz; B.vx += j * nx; B.vz += j * nz; if (-vr > 2.5) bump(-vr); }
  const aFront = Math.cos(A.h) * nx + Math.sin(A.h) * nz;                // 1 = your wedge points right at it
  const bFront = -(Math.cos(B.h) * nx + Math.sin(B.h) * nz);
  const C40 = Math.cos(40 * DEG), C65 = Math.cos(65 * DEG);
  const up = (r, k, max = 1) => { r.lift = Math.min(max, r.lift + dt * k); r.liftT = now; r.liftBy = r === A ? B : A; };
  const hold = (r) => { r.liftT = now; };                                // stays up: no settling while the wedge is still on it
  // SPIN (su8): a robot spinning fast whose wedge catches the other one flicks it up
  if (Math.abs(A.w) > SPIN_FLIP && B.lift < 0.5 && aFront > 0) { up(B, 40, 0.9); spinHit(B, A); }
  else if (Math.abs(B.w) > SPIN_FLIP && A.lift < 0.5 && bFront > 0) { up(A, 40, 0.9); spinHit(A, B); }
  // already under: keep it while the lifter's nose stays on it (within 65 degrees)
  if (B.lift > 0.2 && B.liftBy === A && aFront > C65) hold(B);
  else if (A.lift > 0.2 && A.liftBy === B && bFront > C65) hold(A);
  // the wedge rule: a front that meets a side or back gets under it
  if (aFront > C40 && bFront <= C40 && A.lift < 0.3) up(B, 6);
  else if (bFront > C40 && aFront <= C40 && B.lift < 0.3) up(A, 6);
  else if (aFront > C40 && bFront > C40) {
    // su6/su7: nose to nose, a robot charging into one that is waiting (or with its nose up, catwalk) rides up onto its wedge
    const sa = A.vx * nx + A.vz * nz + Math.max(0, -vr) * 0, sb = -(B.vx * nx + B.vz * nz);
    if (B.lift < 0.3 && ((sa > 1.8 && sb < 0.7) || A.wh > 0.06)) up(A, 4 * Math.max(1, sa - sb), 0.85);
    else if (A.lift < 0.3 && ((sb > 1.8 && sa < 0.7) || B.wh > 0.06)) up(B, 4 * Math.max(1, sb - sa), 0.85);
    else if (A.lift < 0.05 && B.lift < 0.05) {
      const ea = aFront * (YOU.th > 0.3 ? 1 : 0.8), eb = bFront * (CPU.th > 0.3 ? 1 : 0.8);
      if (ea > eb + 0.08) up(B, 2, 0.2); else if (eb > ea + 0.08) up(A, 2, 0.2);
    }
  }
  for (const b of [A, B]) if (now - (b.liftT || 0) > 350) b.lift = Math.max(0, b.lift - dt * 2.5);
  A.grip = 1 - (1 - LIFT) * A.lift; B.grip = 1 - (1 - LIFT) * B.lift;
}
let lastSpinHit = 0;
function spinHit(victim, spinner) {   // the flicked robot gets knocked sideways a little too
  const n = performance.now(); if (n - lastSpinHit < 400) return; lastSpinHit = n;
  const dx = victim.x - spinner.x, dz = victim.z - spinner.z, d = Math.hypot(dx, dz) || 1, sgn = Math.sign(spinner.w);
  const tx = -dz / d * sgn, tz = dx / d * sgn;                            // the way the spinning wedge is sweeping
  victim.vx += (dx / d * 1.2 + tx * 1.8); victim.vz += (dz / d * 1.2 + tz * 1.8);
  beep(180, 0, 0.12, 0.08, 'square'); hap('bump');
}
function checkOut() {
  for (const b of BOTS) {
    if (b.out) continue;
    if (Math.hypot(b.x, b.z) > R) {
      b.out = true; b.fall = 0; thud();
      if (G.state === 'fight') { const other = b === YOU ? CPU : YOU; endRound(other, b === YOU ? 'You went off the ring' : 'You pushed it off!'); }
    }
  }
}
// su3 (Rory, Dec 3 2026): a robot that falls off used to sink into the gym floor. Now it slides clear of the ring,
// tips over the edge as it drops, and lands flat on the floor beside the ring.
function fallStep(b, dt) {
  if (!b.out) return;
  b.fall += dt; const r = Math.hypot(b.x, b.z) || 1, ux = b.x / r, uz = b.z / r;
  if (r < R + 1.3) { const push = Math.max(1.5, (b.vx * ux + b.vz * uz)) * dt; b.x += ux * push; b.z += uz * push; }   // off the edge, clear of the ring's side
  b.x += (b.vx - ux * (b.vx * ux + b.vz * uz)) * dt * 0.5; b.z += (b.vz - uz * (b.vx * ux + b.vz * uz)) * dt * 0.5;  // a little sideways slide
  const drop = H_RING - 4.9 * b.fall * b.fall;
  if (drop > 0) { b.y = drop; b.tilt = Math.min(0.7, b.fall * 3); }                              // tipping as it goes over
  else { b.y = 0; b.tilt = Math.max(0, b.tilt - dt * 4); }                                     // landed: settles flat
  b.y += Math.abs(Math.sin(b.tilt)) * 0.9;                                                      // tipped robots ride on their corner, not through the floor
}
function step(dt) {
  if (G.paused) return;
  if (G.state === 'count') {
    const before = Math.ceil(G.cd); G.cd -= dt; const now = Math.ceil(G.cd);
    if (G.cd > 0.6) { if (now !== before || $('big').hidden) { big(String(now - 1 || 'GO'), 'Round ' + (G.you + G.cpu + 1) + ' · you face ' + (G.dir > 0 ? 'RIGHT ▶' : '◀ LEFT')); beep(now - 1 ? 520 : 1040, 0, 0.18, 0.08, 'square'); } }
    if (G.cd <= 0.6) { G.state = 'fight'; big('GO!'); beep(1040, 0, 0.3, 0.08, 'square'); G.t = 0; }
    YOU.th = YOU.turn = CPU.th = CPU.turn = 0; return;
  }
  if (G.state === 'fight') { G.t += dt; if (G.t > 0.7 && $('big').textContent === 'GO!') big(''); G.roundT -= dt; if (G.roundT <= 0) endRound(null); }
  if (G.state === 'fight') { readInputs(dt); cpuThink(dt); }
  else if (G.state === 'over') { YOU.th *= 0.9; YOU.turn = 0; CPU.th *= 0.9; CPU.turn = 0; G.t += dt; if (G.t > 2.2) afterRound(); }
  else { YOU.th = YOU.turn = CPU.th = CPU.turn = 0; }
  YOU.power = 1;
  for (const b of BOTS) drive(b, dt);
  collide(dt); checkOut();
  for (const b of BOTS) fallStep(b, dt);
}

// ---------- drawing ----------
function poseBots() {
  for (const b of BOTS) {
    const m = b.mesh; m.root.position.set(b.x, b.y, b.z); m.root.rotation.set(0, -b.h, 0);
    // lifted = front of the robot tips up a little (the other wedge is under it); falling = tips over the edge
    const r = Math.hypot(b.x, b.z) || 1, outA = Math.atan2(b.z, b.x) - b.h;
    m.body.rotation.set(b.out ? -Math.sin(outA) * b.tilt : 0, 0, b.out ? -Math.cos(outA) * b.tilt : b.lift * 0.3 + (b.wh || 0));   // su6 nose up on the other wedge; su7 catwalk
    m.body.position.y = b.lift * 0.15 + (b.wh || 0) * 0.45;
    m.wheels[0].rotation.z = -b.wr; m.wheels[1].rotation.z = -b.wl;
  }
}
let viewMode = SET.view === 'chase' || SET.view === 'top' ? SET.view : 'arena', camSnap = true;
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
function setView(v) { viewMode = v; SET.view = v; saveSet(); camSnap = true; $('viewBtn').innerHTML = 'VIEW: ' + v.toUpperCase() + '<kbd>V</kbd>'; }
function cycleView() { setView(viewMode === 'arena' ? 'chase' : viewMode === 'chase' ? 'top' : 'arena'); }
$('viewBtn').onclick = () => cycleView();
// su3: ZOOM (Rory: "is there a zoom function so I can be closer to the action?"). ＋ / − buttons, mouse wheel, two-finger pinch.
// Zoomed in, the camera also follows the robots more closely.
let ZOOM = clamp(+SET.zoom || 1, 0.35, 1.5);
function setZoom(z) { ZOOM = clamp(z, 0.35, 1.5); SET.zoom = +ZOOM.toFixed(2); saveSet(); $('zoomTxt').textContent = Math.round(100 / ZOOM) + '%'; }
$('zoomIn').onclick = () => setZoom(ZOOM / 1.2); $('zoomOut').onclick = () => setZoom(ZOOM * 1.2); $('panHome').onclick = () => { resetPan(); setZoom(1); };
addEventListener('wheel', (e) => { if (!e.ctrlKey && e.target !== renderer.domElement) return; e.preventDefault(); setZoom(ZOOM * (e.deltaY > 0 ? 1.1 : 1 / 1.1)); }, { passive: false });
// su5 (Rory, Dec 3 2026): one finger (or the mouse) drags the view around; two fingers pinch to zoom; double-tap = centre again.
const PAN = { x: 0, z: 0 };
function resetPan() { PAN.x = 0; PAN.z = 0; }
{ const pts = new Map(); let d0 = 0, z0 = 1, lastTap = 0;
  const el = renderer.domElement; el.style.touchAction = 'none';
  const dist = () => { const a = [...pts.values()]; return Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); };
  el.addEventListener('pointerdown', (e) => {
    pts.set(e.pointerId, [e.clientX, e.clientY]); try { el.setPointerCapture(e.pointerId); } catch (er) { }
    if (pts.size === 2) { d0 = dist(); z0 = ZOOM; }
    if (pts.size === 1) { const n = performance.now(); if (n - lastTap < 320) { resetPan(); msg('View centred', 1); } lastTap = n; }
  });
  el.addEventListener('pointermove', (e) => {
    const old = pts.get(e.pointerId); if (!old) return; const now = [e.clientX, e.clientY]; pts.set(e.pointerId, now);
    if (pts.size === 2 && d0 > 20) { setZoom(z0 * d0 / dist()); return; }
    if (pts.size === 1 && viewMode !== 'chase') {
      const wpp = 2 * camPos.distanceTo(camLook) * Math.tan(camera.fov * DEG / 2) / innerHeight;   // world metres per screen pixel
      PAN.x = clamp(PAN.x - (now[0] - old[0]) * wpp, -12, 12); PAN.z = clamp(PAN.z - (now[1] - old[1]) * wpp * (viewMode === 'top' ? 1 : 1.5), -12, 12);
    }
  });
  const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) d0 = 0; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('dblclick', () => { resetPan(); msg('View centred', 1); }); }
function updateCamera(dt) {
  let p, l;
  const follow = clamp((1.15 - ZOOM) / 0.8, 0.3, 1);                 // zoomed in = follow the robots more
  const mx = (YOU.x + CPU.x) / 2 * follow + PAN.x, mz = (YOU.z + CPU.z) / 2 * follow + PAN.z;
  if (viewMode === 'chase' && !YOU.out) {
    const c = Math.cos(YOU.h), s = Math.sin(YOU.h);
    p = new THREE.Vector3(YOU.x - c * 5.5 * ZOOM, 0.8 + 3.4 * ZOOM, YOU.z - s * 5.5 * ZOOM); l = new THREE.Vector3(YOU.x + c * 3, H_RING, YOU.z + s * 3);
    camera.fov = 60;
  } else if (viewMode === 'top') { p = new THREE.Vector3(mx, 21 * ZOOM, mz + 0.01); l = new THREE.Vector3(mx, 0, mz); camera.fov = 52; }
  else {   // arena: from the side, like watching from the stands: you on the left, the computer on the right, wedges seen side-on
    l = new THREE.Vector3(mx, 0, mz - 0.8 * ZOOM);
    p = l.clone().add(new THREE.Vector3(0, 10, 15.8).multiplyScalar(ZOOM)); camera.fov = 50;
  }
  camera.updateProjectionMatrix();
  const k = camSnap ? 1 : 1 - Math.exp(-(PAN.drag ? 12 : 4) * dt); camPos.lerp(p, k); camLook.lerp(l, k);
  camera.position.copy(camPos); camera.lookAt(camLook); camSnap = false;
}

// ---------- the transmitter picture ----------
function drawTx() {
  const tank = isTank();
  $('txSvg').innerHTML =
    '<line x1="224" y1="2" x2="224" y2="30" stroke="#111" stroke-width="5" stroke-linecap="round"/>' +
    '<rect x="10" y="26" width="230" height="110" rx="20" fill="#37404b" stroke="#0e1114" stroke-width="2"/>' +
    '<rect x="30" y="44" width="70" height="70" rx="9" fill="#222830"/><line x1="65" y1="50" x2="65" y2="108" stroke="#3a4450"/>' +
    '<g id="txL"><circle cx="65" cy="79" r="13" fill="#6b7787" stroke="#111" stroke-width="2"/></g>' +
    '<rect x="150" y="44" width="70" height="70" rx="9" fill="#222830"/>' + (tank ? '<line x1="185" y1="50" x2="185" y2="108" stroke="#3a4450"/>' : '<line x1="156" y1="79" x2="214" y2="79" stroke="#3a4450"/>') +
    '<g id="txR"><circle cx="185" cy="79" r="13" fill="#6b7787" stroke="#111" stroke-width="2"/></g>' +
    '<text x="65" y="128" font-size="9" fill="#cfe" text-anchor="middle" font-weight="900">' + (tank ? 'LEFT WHEEL' : 'FORWARD / BACK') + '</text>' +
    '<text x="185" y="128" font-size="9" fill="#cfe" text-anchor="middle" font-weight="900">' + (tank ? 'RIGHT WHEEL' : 'TURN') + '</text>' +
    '<circle cx="125" cy="60" r="5" fill="#3df06a"/><text x="125" y="78" font-size="8" fill="#cfe" text-anchor="middle" font-weight="800">POWER</text>';
}
function paintTx() {
  const l = $('txL'), r = $('txR'); if (!l) return;
  l.setAttribute('transform', 'translate(0 ' + (-I.a * 24).toFixed(1) + ')');
  r.setAttribute('transform', isTank() ? 'translate(0 ' + (-I.b * 24).toFixed(1) + ')' : 'translate(' + (I.b * 24).toFixed(1) + ' 0)');
  const kL = $('sL').querySelector('.knob'), kR = $('sR').querySelector('.knob');
  kL.style.top = 'calc(50% - ' + (I.a * 35).toFixed(1) + '%)';
  if (isTank()) { kR.style.left = '50%'; kR.style.top = 'calc(50% - ' + (I.b * 35).toFixed(1) + '%)'; } else { kR.style.top = '50%'; kR.style.left = 'calc(50% + ' + (I.b * 35).toFixed(1) + '%)'; }
}
function setTx(s) {
  SET.tx = s === 'tank' ? 'tank' : 'twostick'; saveSet(); I.a = I.b = 0;
  $('txBtn').innerHTML = 'TX: ' + (isTank() ? 'TANK' : 'TWO-STICK') + '<kbd>T</kbd>';
  $('txName').textContent = isTank() ? 'TANK TRANSMITTER' : 'TWO-STICK TRANSMITTER';
  $('sLt').textContent = isTank() ? 'LEFT WHEEL ▲' : 'FORWARD'; $('sLb').textContent = isTank() ? 'LEFT STICK ▼' : 'LEFT STICK · BACK';
  $('sRt').textContent = isTank() ? 'RIGHT WHEEL ▲' : 'TURN ◀ ▶'; $('sRb').textContent = isTank() ? 'RIGHT STICK ▼' : 'RIGHT STICK';
  document.querySelectorAll('[data-tx]').forEach(b => b.classList.toggle('on', b.dataset.tx === SET.tx));
  drawTx();
}
document.querySelectorAll('[data-tx]').forEach(b => b.onclick = () => setTx(b.dataset.tx));
$('txBtn').onclick = () => setTx(isTank() ? 'twostick' : 'tank');

// ---------- sound ----------
const AU = { ctx: null, hum: null, g: null };
function startAudio() {
  if (AU.ctx || SET.sound !== 'on') return;
  try {
    AU.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = AU.ctx.createOscillator(), g = AU.ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = 60; g.gain.value = 0; o.connect(g); g.connect(AU.ctx.destination); o.start(); AU.hum = o; AU.g = g;
  } catch (e) { }
}
function beep(f, t0, d, vol = 0.06, type = 'square') {
  const a = AU.ctx; if (!a || SET.sound !== 'on' || document.hidden) return;
  const o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, a.currentTime + t0); g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + d);
  o.connect(g); g.connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + d + 0.02);
}
const tune = (fs) => fs.forEach((f, i) => beep(f, i * 0.12, 0.14, 0.05, 'triangle'));
let lastBump = 0;
function bump(s) { const n = performance.now(); if (n - lastBump < 150) return; lastBump = n; beep(110, 0, 0.12, Math.min(0.15, 0.03 * s), 'sawtooth'); hap('bump'); }
const thud = () => beep(70, 0, 0.35, 0.15, 'sine');
function soundTick() {
  if (!AU.g) return;
  const on = SET.sound === 'on' && !G.paused && (G.state === 'fight' || G.state === 'over');
  const sp = Math.hypot(YOU.vx, YOU.vz) + Math.abs(YOU.w) * 0.6;
  AU.g.gain.value = on ? 0.012 + 0.02 * Math.min(1, sp / VMAX) : 0; AU.hum.frequency.value = 55 + sp * 14;
}

// ---------- settings panel ----------
function toggleSettings() { const p = $('setPanel'); p.hidden = !p.hidden; $('setBtn').classList.toggle('on', !p.hidden); }
$('setBtn').onclick = (e) => { e.stopPropagation(); toggleSettings(); };
document.addEventListener('pointerdown', (e) => { const p = $('setPanel'); if (!p.hidden && !p.contains(e.target) && !e.target.closest('#setBtn')) { p.hidden = true; $('setBtn').classList.remove('on'); } });
function paintSet() { $('soundBtn').textContent = 'SOUND: ' + (SET.sound === 'on' ? 'ON' : 'OFF'); }
$('soundBtn').onclick = () => { SET.sound = SET.sound === 'on' ? 'off' : 'on'; saveSet(); paintSet(); if (SET.sound === 'on') startAudio(); else if (AU.g) AU.g.gain.value = 0; };
$('buildShow').textContent = BUILD;

// ---------- main loop ----------
let last = performance.now(), acc = 0;
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (t - last) / 1000); last = t;
  padPoll();
  if (!SUMO.manual) { acc += dt; while (acc >= 1 / 120) { step(1 / 120); acc -= 1 / 120; } }
  if (G.msgT > 0) { G.msgT -= dt; if (G.msgT <= 0) $('msg').hidden = true; }
  $('timer').hidden = G.state !== 'fight'; { const sec = Math.max(0, Math.ceil(G.roundT)); $('timer').textContent = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); }
  poseBots(); updateCamera(dt); paintTx(); soundTick();
  renderer.render(scene, camera);
}

const SUMO = window.SUMO = {
  manual: false,
  start: (lv) => { startMatch(lv); return SUMO.state(); },
  input: (o) => { OVR = o; },                 // { a, b }: the two sticks (-1..1)
  step: (sec = 1) => { const n = Math.round(sec * 120); for (let i = 0; i < n; i++) step(1 / 120); poseBots(); return SUMO.state(); },
  skipCount: () => { G.cd = 0.61; },
  place: (o) => { for (const k of ['you', 'cpu']) if (o[k]) Object.assign(k === 'you' ? YOU : CPU, o[k]); },
  skill: (lv) => cpuSkill(lv),
  gap: () => { const c = sat(YOU, CPU); return c ? -c.pen : 1; },
  raw: () => ({ CPU: Object.assign({}, CPU, { mesh: 0 }), G: Object.assign({}, G) }),
  render: () => { poseBots(); updateCamera(1); renderer.render(scene, camera); },
  state: () => ({ level: G.level, state: G.state, you: G.you, cpu: G.cpu, roundT: G.roundT,
    me: { x: +YOU.x.toFixed(2), z: +YOU.z.toFixed(2), h: +(YOU.h / DEG).toFixed(0), out: YOU.out, lift: +YOU.lift.toFixed(2) },
    bot: { x: +CPU.x.toFixed(2), z: +CPU.z.toFixed(2), h: +(CPU.h / DEG).toFixed(0), out: CPU.out, lift: +CPU.lift.toFixed(2) }, best: SET.best }),
};

setTx(SET.tx); setView(viewMode); setZoom(ZOOM); paintSet(); paintTouchSet(); placeBots(); hud();
const ql = +QS.get('level');
if (ql >= 1 && ql <= 10) startMatch(ql); else openMenu();
requestAnimationFrame(frame);
