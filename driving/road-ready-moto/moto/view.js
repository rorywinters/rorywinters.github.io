// ==========================================================
//  ROAD READY MOTORCYCLE - RIDER VIEW - M1 (moto build 1)
//  sim.js calls RR_VEHICLE.buildView(cabin, camera, cams) instead of building
//  the car (no car body, pillars, windshield or wipers: it's open air), and
//  RR_VEHICLE.frame(dt) every frame after it places the camera.
//  First person: handlebars with grips and gloves that turn at low speed, a
//  small instrument cluster (speed, gear, signal arrows, high beam, neutral),
//  the tank, the forks, the front fender and wheel. TWO symmetrical mirrors on
//  the bars (left and right); no rear-view mirror.
//  The whole bike leans with P.lean; the camera rolls with it (gently), or the
//  horizon stays level (SETTINGS > HORIZON). CHASE CAM (T) shows the bike and
//  rider from behind, for learning. makeBikeMesh(colour) is the 3D bike +
//  rider for other views (multiplayer and ghosts later).
//  Axes (same as sim.js): the rig's +z = forward, +x = the rider's LEFT, +y = up.
// ==========================================================
import * as THREE from 'three';
const V = window.RR_VEHICLE;
const DEG = Math.PI / 180;
const M = (c, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6, side: THREE.DoubleSide }, extra));
const MAT = {
  paint: M(0xb3261e, { roughness: 0.35, metalness: 0.3 }), black: M(0x151618, { roughness: 0.8 }), chrome: M(0xc9ced4, { roughness: 0.25, metalness: 0.85 }),
  tyre: M(0x1c1c1c, { roughness: 0.95 }), glove: M(0x2a2a2e, { roughness: 0.9 }), grip: M(0x0e0e0f, { roughness: 1 }), seat: M(0x222326, { roughness: 0.95 }),
  jacket: M(0x2e3c55, { roughness: 0.85 }), helmet: M(0xf2f2f2, { roughness: 0.3, metalness: 0.1 }), visor: M(0x1d2a38, { roughness: 0.1, metalness: 0.6 }),
  glass: new THREE.MeshBasicMaterial({ color: 0xbfe3ff }), lamp: new THREE.MeshBasicMaterial({ color: 0xfff3c4 }),
  // build 37: the headlight shell and the cluster box in front of you are see-through (like the car's hood), so the front tyre shows
  shell: M(0x151618, { roughness: 0.8, transparent: true, opacity: 0.25, depthWrite: false }),
  fender: M(0xb3261e, { roughness: 0.35, metalness: 0.3, transparent: true, opacity: 0.25, depthWrite: false }),
};
// build 37: how see-through the headlight is follows the car's 'Car body % see-through' setting (#hoodSel, 75 % to start;
// the road test makes it solid, like the car). If the setting isn't there, 70 %.
function seeThroughPct() { const e = document.getElementById('hoodSel'); const v = e ? +e.value : NaN; return isFinite(v) ? Math.max(0, Math.min(90, v)) : 70; }
function applySeeThrough() {
  const pct = seeThroughPct() / 100;
  if (MAT.shell.userData.pct === pct) return;
  MAT.shell.userData.pct = pct;
  for (const m of [MAT.shell, MAT.fender]) { m.opacity = 1 - pct; m.transparent = pct > 0; m.depthWrite = pct === 0; m.needsUpdate = true; }
  const c = FP.cluster && FP.cluster.material;       // the cluster screen stays a little readable (the big dash on the screen has the same numbers)
  if (c) { c.opacity = Math.max(0.35, 1 - pct); c.transparent = pct > 0; c.depthWrite = pct === 0; c.needsUpdate = true; }
}
export const VIEW = { EYE: 1.42, EYE_Z: -0.12, BAR_Y: 1.0, BAR_Z: 0.5, HALF: 1.05, HW: 0.42, rollK: 0.55, level: false, chase: false };
// build 38 (Rory): the two mirrors sit on stalks that come up and out from the bar ends, and turn with the bars.
// MIR = where the top of each stalk is (bar-local metres: x out from the middle, y up from the bar, z forward);
// the square mirror picture on the screen is placed with its bottom middle on that point every frame.
VIEW.MIR = { x: 0.6, y: 0.33, z: -0.02 };
try { VIEW.level = localStorage.getItem('rrMotoLevel') === '1'; } catch (e) { /* private mode */ }

function bx(w, h, d, x, y, z, m, parent) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); parent.add(o); return o; }
function cyl(r0, r1, h, x, y, z, m, parent, rx = 0, rz = 0, seg = 16) { const o = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), m); o.position.set(x, y, z); o.rotation.set(rx, 0, rz); parent.add(o); return o; }
function wheel(r, w, parent, z) {
  const g = new THREE.Group(); g.position.set(0, r, z); parent.add(g);
  cyl(r, r, w, 0, 0, 0, MAT.tyre, g, 0, Math.PI / 2, 24);
  cyl(r * 0.72, r * 0.72, w + 0.01, 0, 0, 0, MAT.chrome, g, 0, Math.PI / 2, 20);
  cyl(r * 0.2, r * 0.2, w + 0.04, 0, 0, 0, MAT.black, g, 0, Math.PI / 2, 10);
  return g;
}

// ---------- instrument cluster: a small canvas drawn about 8 times a second ----------
const CL = { cv: document.createElement('canvas'), tex: null, t: 0 };
CL.cv.width = 256; CL.cv.height = 128;
CL.tex = new THREE.CanvasTexture(CL.cv); CL.tex.colorSpace = THREE.SRGBColorSpace;
function drawCluster(P, sim) {
  const g = CL.cv.getContext('2d'), W = 256, H = 128;
  g.fillStyle = '#0b0d10'; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#3a3f46'; g.lineWidth = 6; g.strokeRect(3, 3, W - 6, H - 6);
  const kmh = Math.round(Math.abs(P.v) * 3.6);
  g.fillStyle = '#e8f4ff'; g.font = 'bold 58px system-ui, Arial'; g.textAlign = 'center'; g.fillText(String(kmh), 92, 80);
  g.font = 'bold 15px system-ui, Arial'; g.fillStyle = '#9fb8d8'; g.fillText('km/h', 92, 100);
  // gear
  const gear = P.stalled ? 'S' : P.trans === 'manual' ? P.gear : (P.gear === 'N' ? 'N' : String(P.autoG || 1));
  g.fillStyle = gear === 'N' ? '#3dff5a' : '#ffd84a'; g.font = 'bold 46px system-ui, Arial'; g.fillText(gear, 200, 78);
  g.font = 'bold 12px system-ui, Arial'; g.fillStyle = '#9fb8d8'; g.fillText(P.trans === 'manual' ? 'GEAR' : 'AUTO', 200, 98);
  // lamps: signals, high beam, neutral, helmet
  const blink = sim && Math.floor(sim.now * 2.5) % 2 === 0;
  const lamp = (x, txt, on, col) => { g.fillStyle = on ? col : '#1f262e'; g.font = 'bold 20px system-ui, Arial'; g.fillText(txt, x, 26); };
  // build 38: all the warning lamps are here now (the dash box on the screen is for the GPS)
  lamp(22, '◀', P.signal < 0 && blink, '#3dff5a');
  lamp(234, '▶', P.signal > 0 && blink, '#3dff5a');
  lamp(62, '⛑', !P.belt, '#ff3b30');
  lamp(102, '◐', !!P.lights, '#3dff5a');
  lamp(142, '≡D', !!(sim && sim.highOn), '#4da3ff');
  lamp(180, 'N', P.trans === 'manual' && P.gear === 'N', '#3dff5a');
  CL.tex.needsUpdate = true;
}

// ---------- the bike and rider for other views (chase cam, multiplayer, ghosts) ----------
export function makeBikeMesh(col = 0xb3261e, withRider = true) {
  const root = new THREE.Group();
  const lean = new THREE.Group(); lean.name = 'lean'; root.add(lean);
  const paint = col === 0xb3261e ? MAT.paint : M(col, { roughness: 0.35, metalness: 0.3 });
  wheel(0.32, 0.12, lean, 0.72); wheel(0.32, 0.16, lean, -0.72);
  bx(0.22, 0.28, 0.9, 0, 0.55, 0.05, MAT.black, lean);                         // engine
  bx(0.34, 0.22, 0.55, 0, 0.9, 0.28, paint, lean);                             // tank
  bx(0.3, 0.1, 0.7, 0, 0.86, -0.3, MAT.seat, lean);                            // seat
  bx(0.24, 0.12, 0.5, 0, 0.82, -0.75, paint, lean);                            // tail
  bx(0.2, 0.06, 0.06, 0, 0.84, -1.0, new THREE.MeshBasicMaterial({ color: 0xff2a1a }), lean);   // tail light
  const fork = new THREE.Group(); fork.position.set(0, 0, 0.72); lean.add(fork); fork.name = 'fork';
  for (const sx of [-1, 1]) cyl(0.025, 0.025, 0.75, sx * 0.1, 0.62, -0.08, MAT.chrome, fork, -0.35, 0, 8);
  bx(0.62, 0.03, 0.03, 0, 1.0, -0.2, MAT.black, fork);                         // bars
  cyl(0.09, 0.09, 0.08, 0, 0.82, 0.02, MAT.lamp, fork, Math.PI / 2, 0, 14);    // headlight
  bx(0.16, 0.04, 0.5, 0, 0.66, 0.08, paint, fork);                             // front fender
  for (const sx of [-1, 1]) { cyl(0.006, 0.006, 0.22, sx * 0.27, 1.1, -0.2, MAT.black, fork); bx(0.11, 0.07, 0.02, sx * 0.29, 1.22, -0.2, MAT.black, fork); }
  if (withRider) {
    const r = new THREE.Group(); lean.add(r);
    bx(0.38, 0.55, 0.26, 0, 1.22, -0.25, MAT.jacket, r);                         // body
    for (const sx of [-1, 1]) {
      cyl(0.05, 0.05, 0.5, sx * 0.2, 1.22, 0.02, MAT.jacket, r, 1.1, 0, 8);   // arms
      cyl(0.065, 0.06, 0.55, sx * 0.17, 0.72, -0.12, MAT.black, r, 0.9, 0, 8); // legs
    }
    const hel = new THREE.Mesh(new THREE.SphereGeometry(0.15, 18, 14), MAT.helmet); hel.position.set(0, 1.62, -0.18); r.add(hel); hel.name = 'helmet';
    const vis = new THREE.Mesh(new THREE.SphereGeometry(0.152, 18, 10, -0.9, 1.8, 1.1, 0.7), MAT.visor); vis.position.copy(hel.position); vis.rotation.y = 0; r.add(vis);
  }
  root.userData.lean = lean; root.userData.fork = fork;
  return root;
}

// ---------- first-person rider view ----------
const FP = { lean: null, bars: null, front: null, mirrorL: null, mirrorR: null, gloves: [], bike: null, cams: null, cabin: null };
export function buildView(cabin, camera, cams) {
  FP.cabin = cabin; FP.cams = cams;
  const lean = new THREE.Group(); lean.name = 'motoLean'; cabin.add(lean); FP.lean = lean;
  // tank and frame under you
  const tank = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 12), MAT.paint); tank.scale.set(1.05, 0.55, 1.5); tank.position.set(0, 0.95, 0.25); lean.add(tank);
  bx(0.2, 0.04, 0.12, 0, 1.12, 0.22, MAT.chrome, lean);                                     // fuel cap strip
  bx(0.32, 0.12, 0.4, 0, 0.86, -0.2, MAT.seat, lean);
  // knees and boots at the edges of the view
  for (const sx of [-1, 1]) { const kn = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), MAT.black); kn.position.set(sx * 0.27, 0.86, 0.12); lean.add(kn); }
  // steering head: bars, cluster, headlight shell, mirrors, forks, fender and front wheel turn together
  const bars = new THREE.Group(); bars.position.set(0, 0, VIEW.BAR_Z + 0.1); lean.add(bars); FP.bars = bars;
  const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.7, 10), MAT.black); tb.rotation.z = Math.PI / 2; tb.position.set(0, VIEW.BAR_Y, -0.08); bars.add(tb);
  for (const sx of [-1, 1]) {
    // risers bend the bar ends back toward you a little
    const end = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.16, 10), MAT.grip); end.rotation.set(0, 0, Math.PI / 2); end.position.set(sx * 0.4, VIEW.BAR_Y, -0.1); bars.add(end);
    // gloves on the grips (left glove holds the clutch lever, right glove the throttle and front brake)
    const gl = new THREE.Group(); gl.position.set(sx * 0.4, VIEW.BAR_Y + 0.025, -0.11); bars.add(gl);
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.1), MAT.glove); gl.add(palm);
    const fingers = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.035, 0.05), MAT.glove); fingers.position.set(0, -0.02, 0.06); gl.add(fingers);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.14, 10), MAT.jacket); cuff.rotation.x = Math.PI / 2 - 0.4; cuff.position.set(sx * 0.02, 0.03, -0.12); gl.add(cuff);
    FP.gloves.push(gl);
    // levers in front of the grips
    const lev = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.012, 0.02), MAT.chrome); lev.position.set(sx * 0.32, VIEW.BAR_Y - 0.01, 0.0); lev.rotation.y = sx * 0.25; bars.add(lev);
    if (sx > 0) FP.clutchLever = lev; else FP.brakeLever = lev;
    // mirror stalks and heads: symmetrical, left and right
    // build 38: the stalk runs from the bar end up and out to the mirror (VIEW.MIR), so the mirror is joined to the bars
    const a0 = new THREE.Vector3(sx * 0.37, VIEW.BAR_Y + 0.01, -0.1), a1 = new THREE.Vector3(sx * VIEW.MIR.x, VIEW.BAR_Y + VIEW.MIR.y, VIEW.MIR.z);
    const len = a0.distanceTo(a1);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.011, len, 8), MAT.black);
    st.position.copy(a0).add(a1).multiplyScalar(0.5);
    st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), a1.clone().sub(a0).normalize()); bars.add(st);
    const tip = new THREE.Object3D(); tip.position.copy(a1); bars.add(tip);
    if (sx > 0) FP.tipL = tip; else FP.tipR = tip;
    const head = new THREE.Group(); head.position.set(sx * 0.34, VIEW.BAR_Y + 0.24, -0.03); bars.add(head);
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 20), MAT.black); shell.rotation.x = Math.PI / 2; shell.scale.set(1.25, 1, 1); head.add(shell);
    const glass = new THREE.Mesh(new THREE.CircleGeometry(0.068, 20), new THREE.MeshStandardMaterial({ color: 0x8fa9c2, roughness: 0.05, metalness: 0.9 })); glass.scale.set(1.25, 1, 1); glass.position.z = -0.017; glass.rotation.y = Math.PI; head.add(glass);
    if (sx > 0) FP.mirrorL = head; else FP.mirrorR = head;
    head.visible = false;     // in the rider view the two square mirrors on the screen ARE these mirror heads (build 38: the stalks show)
  }
  // instrument cluster and headlight shell
  const cl = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.1), new THREE.MeshBasicMaterial({ map: CL.tex })); cl.position.set(0, VIEW.BAR_Y + 0.07, 0.05); cl.rotation.set(-0.5, Math.PI, 0); bars.add(cl); FP.cluster = cl;
  const clb = bx(0.23, 0.12, 0.05, 0, VIEW.BAR_Y + 0.065, 0.075, MAT.shell, bars); clb.rotation.x = -0.5;
  const shellL = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), MAT.shell); shellL.rotation.x = Math.PI / 2; shellL.position.set(0, VIEW.BAR_Y - 0.12, 0.16); bars.add(shellL);
  // forks, fender, front wheel
  for (const sx of [-1, 1]) cyl(0.028, 0.028, 0.85, sx * 0.11, 0.62, 0.22, MAT.chrome, bars, -0.42, 0, 10);
  const fender = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.15, 24, 1, true, -0.2, 1.9), MAT.fender);   // build 37: see-through, the tyre shows fender.rotation.z = Math.PI / 2; fender.rotation.y = 0; fender.position.set(0, 0.33, 0.42); bars.add(fender);
  FP.front = wheel(0.32, 0.12, bars, 0.42);
  // the chase-cam bike (hidden in the rider view)
  FP.bike = makeBikeMesh(); FP.bike.visible = false; cabin.add(FP.bike);
  // the mirror cameras sit at the two mirror heads, looking back
  cams.leftCam.position.set(0.36, VIEW.BAR_Y + 0.26, VIEW.BAR_Z + 0.07); cams.rightCam.position.set(-0.36, VIEW.BAR_Y + 0.26, VIEW.BAR_Z + 0.07);
  cams.leftCam.rotation.set(0.04, -0.2, 0); cams.rightCam.rotation.set(0.04, 0.2, 0);
  cams.leftCam.fov = cams.rightCam.fov = 34; cams.leftCam.updateProjectionMatrix(); cams.rightCam.updateProjectionMatrix();
  camera.position.set(0, VIEW.EYE, VIEW.EYE_Z);
  return { half: VIEW.HALF, hw: VIEW.HW };
}

// every frame, after sim.js has placed the rig and the camera
export function frame(dt) {
  const sim = V.sim; if (!sim || !FP.lean) return;
  const P = sim.P, cam = sim.camera;
  const lean = (P.lean || 0) + (P.wob || 0);
  FP.lean.rotation.z = lean;
  FP.bars.rotation.y = -(P.bar || 0);
  if (FP.front) FP.front.rotation.x += (P.v / 0.32) * dt;
  // gloves: the right hand rolls back on the throttle; levers pull in for the brake and the clutch
  const gas = Math.max(P.gas || 0, sim.keyGas ? 0.7 : 0);
  if (FP.gloves[1]) FP.gloves[1].rotation.x = 0;
  if (FP.gloves[0]) FP.gloves[0].rotation.x = -gas * 0.5;
  const fb = P.brake || P.fKey || sim.keyBrake || P.fIn > 0, cl = P.clutch || sim.keyClutch;
  if (FP.brakeLever) FP.brakeLever.position.z = fb ? -0.05 : 0;
  if (FP.clutchLever) FP.clutchLever.position.z = cl ? -0.05 : 0;
  // camera: the head leans with the bike; the view rolls gently (or the horizon stays level)
  if (VIEW.chase) {
    FP.lean.visible = false; FP.bike.visible = true;
    FP.bike.userData.lean.rotation.z = lean; FP.bike.userData.fork.rotation.y = -(P.bar || 0);
    cam.position.set(0, 2.7, -5.4);
    cam.rotation.set(0.24, Math.PI + P.yaw, 0);      // (three.js: with the PI turn, a POSITIVE x looks down) down at the bike, so it sits above the controls
  } else {
    FP.lean.visible = true; FP.bike.visible = false;
    const eye = VIEW.EYE, TU = V.TUNE || {};
    // build 37: the head (camera) follows the lean a little behind it, eased with dt, so the view never snaps
    const tau = TU.CAM_ROLL_TAU ?? 0.25, k = tau > 0 ? 1 - Math.exp(-dt / tau) : 1;
    VIEW.camLean = VIEW.camLean === undefined ? lean : VIEW.camLean + (lean - VIEW.camLean) * k;
    const cl = VIEW.camLean;
    cam.position.set(-Math.sin(cl) * eye, Math.cos(cl) * eye, VIEW.EYE_Z);
    cam.rotation.set(TU.VIEW_PITCH ?? 0.05, Math.PI + P.yaw, VIEW.level ? 0 : -cl * (TU.CAM_ROLL_K ?? VIEW.rollK));   // a little down: the bars, the cluster and the road
  }
  placeMirrors(cam);
  // mirror cameras ride on the bars
  const c = FP.cams;
  if (c) { const yb = VIEW.BAR_Y + 0.26; for (const [cm, sx] of [[c.leftCam, 1], [c.rightCam, -1]]) { cm.position.set(sx * 0.36 * Math.cos(lean) - Math.sin(lean) * yb, Math.cos(lean) * yb + sx * 0.36 * Math.sin(lean), VIEW.BAR_Z + 0.07); cm.rotation.z = 0; } }
  CL.t += dt; if (CL.t > 0.12) { CL.t = 0; drawCluster(P, sim); applySeeThrough(); }
}
// build 38: put each on-screen mirror on top of its stalk (it moves with the bars when you steer, and with the lean)
const _v = new THREE.Vector3();
function placeMirrors(cam) {
  const boxes = [[document.getElementById('mirrorLeft'), FP.tipL], [document.getElementById('mirrorRight'), FP.tipR]];
  const cv = V.sim.renderer && V.sim.renderer.domElement, R = cv ? cv.getBoundingClientRect() : null;
  for (const [el, tip] of boxes) {
    if (!el || !tip) continue;
    if (VIEW.chase || !R || el.hidden) { if (el.style.left) { el.style.removeProperty('left'); el.style.removeProperty('top'); el.style.removeProperty('right'); el.style.removeProperty('visibility'); } continue; }
    cam.updateMatrixWorld(true); tip.updateWorldMatrix(true, false);
    _v.setFromMatrixPosition(tip.matrixWorld).project(cam);
    const w = el.offsetWidth, h = el.offsetHeight;
    if (_v.z > 1 || _v.z < -1) { el.style.setProperty('visibility', 'hidden', 'important'); continue; }
    const px = R.left + (_v.x + 1) / 2 * R.width, py = R.top + (1 - _v.y) / 2 * R.height;
    const x = Math.max(R.left - w * 0.5, Math.min(R.right - w * 0.5, px - w / 2)), y = Math.max(R.top + 40, py - h);
    el.style.setProperty('left', x.toFixed(1) + 'px', 'important'); el.style.setProperty('right', 'auto', 'important');
    el.style.setProperty('top', y.toFixed(1) + 'px', 'important'); el.style.removeProperty('visibility');
  }
}
export function setChase(on) { VIEW.chase = on === undefined ? !VIEW.chase : !!on; return VIEW.chase; }
export function setLevel(on) { VIEW.level = on === undefined ? !VIEW.level : !!on; try { localStorage.setItem('rrMotoLevel', VIEW.level ? '1' : '0'); } catch (e) { /* */ } return VIEW.level; }

Object.assign(V, { buildView, frame, makeBikeMesh, setChase, setLevel, VIEW, mirrors: 'two', kind: 'moto' });
