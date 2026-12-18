// ==========================================================
//  DRONE READY - V3 (build dr-4) - WORLD: THE SCHOOL HALLWAYS, THE YARD, THE OLD BUILDING, THE RACE FIELD
//  Rory (Dec 18 2026): "I had a student try the drone simulator. He did all the levels. I need to have the gym door open
//  and let the drone fly the hallways. Also, an old building to explore with broken windows that it could fly through."
//  Then: "if you can find a drone racing track that would be awesome."
//
//  Called by buildGym() with its helpers, so everything stays in ONE connected world:
//    gym (east south door open) -> hallway loop round two classroom blocks (+ a cross hall) -> exit door ->
//    the yard: an old two-storey building with broken windows, a hole in the floor and a hole in the roof,
//    and a mown race field (the gates and flags are built by the race lessons, MultiGP time-trial style).
//  Coordinates as in the gym: metres, x = east, z = south, y = up. Gym south wall is at z = 11..12.
// ==========================================================

export const HALL = { H: 3.2, x0: -30, x1: 30, z0: 12, z1: 48 };          // hallway loop (inside of the outer walls)
export const OLD = { x0: -12, x1: 12, z0: 75, z1: 95, fl: 4, fl2: 4.3, rf: 8, rf2: 8.3, t: 0.4,
  floorHole: [6, 85, 9, 88], roofHole: [-8, 79, -4, 83] };
export const FIELD = { x0: 22, x1: 58, z0: 52, z1: 128 };
export const YARD = { x0: -60, x1: 60, z0: -40, z1: 130, sky: 30 };

export function buildSchool(T) {
  const { THREE, scene, solid, vbox, canvasTex, labels } = T;
  const H = HALL.H;

  // ---------- a textured box whose texture repeats every `tile` metres on every face ----------
  const tbox = (x0, y0, z0, x1, y1, z1, m, tile = 2) => {
    const w = x1 - x0, h = y1 - y0, d = z1 - z0; if (w <= 0 || h <= 0 || d <= 0) return;
    const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv;
    const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let i = 0; i < uv.count; i++) { const f = Math.floor(i / 4); uv.setXY(i, uv.getX(i) * dims[f][0] / tile, uv.getY(i) * dims[f][1] / tile); }
    const o = new THREE.Mesh(g, m); o.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); scene.add(o);
  };
  const rep = (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const lam = (o) => new THREE.MeshLambertMaterial(o);
  // a sign: text on a canvas, both sides, plus a thin solid so the drone can hit it
  const sign = (text, x, y, z, alongX, w, h, bg, fg, thing) => {
    const tex = canvasTex(256, Math.round(256 * h / w), (g, cw, ch) => { g.fillStyle = bg; g.fillRect(0, 0, cw, ch); g.fillStyle = fg; g.font = `900 ${Math.round(ch * 0.62)}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, cw / 2, ch / 2 + 2); });
    const m = new THREE.MeshBasicMaterial({ map: tex });   // two one-sided faces back to back, so the words read the right way from both sides
    for (const f of [0, Math.PI]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = (alongX ? 0 : Math.PI / 2) + f; scene.add(p); }
    if (thing) { if (alongX) solid(x - w / 2, y - h / 2, z - 0.02, x + w / 2, y + h / 2, z + 0.02, thing, null); else solid(x - 0.02, y - h / 2, z - w / 2, x + 0.02, y + h / 2, z + w / 2, thing, null); }
  };
  // a wall with holes cut in it. along 'x' (the wall runs east-west, f0..f1 = its z) or 'z'. holes: [a0, a1, b0, b1] (b = height)
  const holeWall = (along, f0, f1, a0, a1, y0, y1, holes, thing, draw) => {
    const put = (p0, q0, p1, q1) => { if (p1 - p0 < 1e-3 || q1 - q0 < 1e-3) return; const b = along === 'x' ? [p0, q0, f0, p1, q1, f1] : [f0, q0, p0, f1, q1, p1]; solid(b[0], b[1], b[2], b[3], b[4], b[5], thing, null); draw(...b); };
    const cols = [...new Set(holes.map(h => h[0] + '|' + h[1]))].map(k => k.split('|').map(Number)).sort((a, b) => a[0] - b[0]);
    let cur = a0;
    for (const [c0, c1] of cols) {
      put(cur, y0, c0, y1);
      const hs = holes.filter(h => h[0] === c0 && h[1] === c1).sort((a, b) => a[2] - b[2]);
      let yc = y0; for (const h of hs) { put(c0, yc, c1, h[2]); yc = h[3]; } put(c0, yc, c1, y1);
      cur = c1;
    }
    put(cur, y0, a1, y1);
  };

  // ==================== THE HALLWAYS ====================
  const HW = 0xe6dcc6, BLOCK = 0xefe7d4, CEIL = 0xe9e7e1;
  const tileTex = rep(canvasTex(256, 256, (g, w, h) => {
    let s = 3; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const cols = ['#e8e4da', '#d9d3c5', '#e8e4da', '#b9c3cf'];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = cols[(i + j * 3 + (i * j)) % 4]; g.fillRect(i * 64, j * 64, 64, 64); }
    for (let k = 0; k < 900; k++) { g.fillStyle = `rgba(${90 + r() * 60},${90 + r() * 60},${90 + r() * 60},.25)`; g.fillRect(r() * w, r() * h, 2, 2); }
    g.strokeStyle = 'rgba(120,115,105,.6)'; g.lineWidth = 1.5; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); }
  }));
  tileTex.repeat.set(62 / 1.2, 37 / 1.2);
  { const f = new THREE.Mesh(new THREE.PlaneGeometry(62, 37), new THREE.MeshLambertMaterial({ map: tileTex })); f.rotation.x = -Math.PI / 2; f.position.set(0, 0.002, 30.5); scene.add(f); }

  // outer walls (the gym's south wall is the hallway's north wall between x = -18 and 18)
  solid(-31, 0, 11, -18, H + 0.3, 12, 'THE WALL', HW); solid(18, 0, 11, 31, H + 0.3, 12, 'THE WALL', HW);
  solid(-31, 0, 11, -30, H + 0.3, 49, 'THE WALL', HW); solid(30, 0, 11, 31, H + 0.3, 49, 'THE WALL', HW);
  // south outer wall with the open EXIT doors (x -1.2..1.2, 2.4 m high) out to the yard
  holeWall('x', 48, 49, -31, 31, 0, H + 0.3, [[-1.2, 1.2, 0, 2.4]], 'THE WALL', (...b) => vbox(...b, HW));
  // the two classroom blocks (solid) with a cross hall between them
  solid(-27, 0, 15, -1.5, H, 45, 'THE CLASSROOM WALL', BLOCK); solid(1.5, 0, 15, 27, H, 45, 'THE CLASSROOM WALL', BLOCK);
  // ceiling over all the halls (its top is the school's flat roof)
  solid(-31, H, 12, 31, H + 0.3, 49, 'THE CEILING', CEIL);
  vbox(-31, H + 0.3, 11, 31, H + 0.35, 49, 0x6b6f76);                                    // roof membrane (seen from the yard)

  // ceiling lights (glowing panels down the middle of every hall)
  { const L = [], gl = new THREE.BoxGeometry(1.2, 0.03, 0.5), m = new THREE.MeshBasicMaterial({ color: 0xfffdf2 });
    for (let x = -28; x <= 28; x += 4) { L.push([x, 13.3]); L.push([x, 46.7]); }
    for (let z = 18; z <= 43; z += 4) { L.push([28.7, z, 1]); L.push([-28.5, z, 1]); L.push([0, z, 1]); }
    const im = new THREE.InstancedMesh(gl, m, L.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1);
    L.forEach((p, i) => { q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), p[2] ? Math.PI / 2 : 0); m4.compose(new THREE.Vector3(p[0], H - 0.02, p[1]), q, s); im.setMatrixAt(i, m4); });
    scene.add(im); }

  // LOCKERS: one solid row each, drawn as separate blue doors
  const lockers = (along, f0, f1, a0, a1, face) => {
    if (along === 'x') solid(a0, 0, f0, a1, 1.9, f1, 'THE LOCKERS', null); else solid(f0, 0, a0, f1, 1.9, a1, 'THE LOCKERS', null);
    let k = 0;
    for (let a = a0 + 0.02; a + 0.43 <= a1; a += 0.45, k++) {
      const c = k % 2 ? 0x2f5fa8 : 0x3567b4;
      if (along === 'x') { vbox(a, 0.08, f0, a + 0.43, 1.88, f1, c); vbox(a + 0.08, 1.55, face, a + 0.35, 1.7, face + (f0 === face ? -0.004 : 0.004), 0x1d3f75); }
      else { vbox(f0, 0.08, a, f1, 1.88, a + 0.43, c); vbox(face + (f0 === face ? -0.004 : 0.004), 1.55, a + 0.08, face, 1.7, a + 0.35, 0x1d3f75); }
    }
    if (along === 'x') vbox(a0, 0, f0 - 0.01, a1, 0.08, f1, 0x2a2d33); else vbox(f0 - 0.01, 0, a0, f1, 0.08, a1, 0x2a2d33);
  };
  lockers('x', 14.6, 15, -27, -1.5, 14.6); lockers('x', 14.6, 15, 1.5, 27, 14.6);
  lockers('x', 45, 45.4, -27, -1.5, 45.4); lockers('x', 45, 45.4, 1.5, 27, 45.4);
  lockers('z', 27, 27.4, 15, 45, 27.4);
  labels.push({ name: 'lockers', text: 'LOCKERS', x: -10, y: 1.9, z: 14.7 });

  // classroom doors (painted on, closed) in the cross hall and the west hall
  const cdoor = (x, z, alongX, nameNo) => {
    if (alongX) vbox(x - 0.45, 0, z - 0.01, x + 0.45, 2.1, z + 0.01, 0x7a4b2a); else vbox(x - 0.01, 0, z - 0.45, x + 0.01, 2.1, z + 0.45, 0x7a4b2a);
    if (alongX) vbox(x - 0.15, 1.3, z - 0.015, x + 0.15, 1.8, z + 0.015, 0x9fc6e8); else vbox(x - 0.015, 1.3, z - 0.15, x + 0.015, 1.8, z + 0.15, 0x9fc6e8);
  };
  for (let z = 19; z <= 41; z += 7) { cdoor(-1.5, z, false); cdoor(1.5, z, false); cdoor(-27, z, false); }
  labels.push({ name: 'cdoor', text: 'CLASSROOM DOORS (closed)', x: -27, y: 2.1, z: 26 });

  // FIRE DOORS: a low header across the hall with the doors propped open against the walls
  const fireDoor = (alongX, at, s0, s1) => {
    if (alongX) { // hall runs along x, header crosses it at x = at, from z s0 to s1
      solid(at - 0.1, 2.3, s0, at + 0.1, H, s1, 'THE FIRE DOOR FRAME', 0x8c1d1d);
      solid(at - 0.1, 0, s0, at + 0.1, 2.3, s0 + 0.12, 'THE FIRE DOOR FRAME', 0x8c1d1d); solid(at - 0.1, 0, s1 - 0.12, at + 0.1, 2.3, s1, 'THE FIRE DOOR FRAME', 0x8c1d1d);
      solid(at + 0.1, 0.02, s0 + 0.02, at + 1.35, 2.25, s0 + 0.08, 'THE FIRE DOOR', 0xa8a29e); solid(at + 0.1, 0.02, s1 - 0.08, at + 1.35, 2.25, s1 - 0.02, 'THE FIRE DOOR', 0xa8a29e);
    } else {      // hall runs along z, header crosses it at z = at, from x s0 to s1
      solid(s0, 2.3, at - 0.1, s1, H, at + 0.1, 'THE FIRE DOOR FRAME', 0x8c1d1d);
      solid(s0, 0, at - 0.1, s0 + 0.12, 2.3, at + 0.1, 'THE FIRE DOOR FRAME', 0x8c1d1d); solid(s1 - 0.12, 0, at - 0.1, s1, 2.3, at + 0.1, 'THE FIRE DOOR FRAME', 0x8c1d1d);
      solid(s0 + 0.02, 0.02, at + 0.1, s0 + 0.08, 2.25, at + 1.35, 'THE FIRE DOOR', 0xa8a29e); solid(s1 - 0.08, 0.02, at + 0.1, s1 - 0.02, 2.25, at + 1.35, 'THE FIRE DOOR', 0xa8a29e);
    }
  };
  fireDoor(true, 20, 12, 14.6); fireDoor(true, -20, 12, 14.6);
  fireDoor(false, 30, 27.4, 30); fireDoor(false, 30, -30, -27); fireDoor(false, 30, -1.5, 1.5);
  labels.push({ name: 'fire', text: 'FIRE DOOR: the frame hangs low (2.3 m)', x: 20, y: 2.3, z: 13.3 });

  // other hallway things
  solid(-5, 0.2, 12, -1, 2.2, 12.45, 'THE TROPHY CASE', 0x5a3a22); vbox(-4.9, 0.4, 12.45, -1.1, 2.1, 12.47, 0xbfe0f5);
  for (const [x, y] of [[-4.4, 1.0], [-3.6, 1.15], [-2.8, 0.95], [-2, 1.1], [-3.2, 1.7], [-2.3, 1.75]]) vbox(x - 0.08, y, 12.15, x + 0.08, y + 0.3, 12.3, 0xd4a017);
  labels.push({ name: 'trophy', text: 'TROPHY CASE', x: -3, y: 2.2, z: 12.5 });
  solid(12, 0.7, 12, 12.5, 1.0, 12.35, 'THE WATER FOUNTAIN', 0xb0b6bd);
  labels.push({ name: 'fount', text: 'WATER FOUNTAIN', x: 12.25, y: 1.0, z: 12.3 });
  sign('GYM', 8, 2.75, 13.3, false, 0.9, 0.36, '#1d4ed8', '#fff', 'A HANGING SIGN');
  sign('EXIT ↓', 0, 2.75, 44, true, 1.0, 0.36, '#15803d', '#fff', 'A HANGING SIGN');
  sign('OFFICE →', -28.5, 2.75, 16.5, true, 1.1, 0.36, '#334155', '#fff', 'A HANGING SIGN');
  labels.push({ name: 'hsign', text: 'HANGING SIGN: it sticks down from the ceiling', x: 0, y: 2.55, z: 44 });
  // EXIT sign over the outside doors (hallway side) + doors swung open outside
  sign('EXIT', 0, 2.65, 47.95, true, 0.6, 0.22, '#b91c1c', '#fff', null);
  solid(-2.4, 0.02, 49, -2.34, 2.35, 50.2, 'THE OPEN DOOR', 0x8a5a3a); solid(2.34, 0.02, 49, 2.4, 2.35, 50.2, 'THE OPEN DOOR', 0x8a5a3a);
  labels.push({ name: 'exitd', text: 'EXIT DOORS (open) to the yard', x: 0, y: 2.4, z: 48.5 });

  // ==================== THE YARD ====================
  const grassTex = rep(canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#5f8f3a'; g.fillRect(0, 0, w, h); let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let k = 0; k < 4000; k++) { g.fillStyle = `hsl(${85 + r() * 25},${35 + r() * 20}%,${26 + r() * 18}%)`; g.fillRect(r() * w, r() * h, 2, 3); }
  }));
  grassTex.repeat.set(220 / 6, 260 / 6);
  { const f = new THREE.Mesh(new THREE.PlaneGeometry(220, 260), new THREE.MeshLambertMaterial({ map: grassTex })); f.rotation.x = -Math.PI / 2; f.position.set(0, -0.03, 45); scene.add(f); }
  // walking path from the exit doors to the old building
  vbox(-1.5, -0.03, 49, 1.5, 0.004, 75, 0x8d8a83);
  // the outside of the school is brick-red below the roof line
  vbox(-31.02, 0, 11, -31, H + 0.3, 49.02, 0xa0522d); vbox(31, 0, 11, 31.02, H + 0.3, 49.02, 0xa0522d); vbox(-31.02, 0, 49, 31.02, H + 0.3, 49.02, 0xa0522d);
  labels.push({ name: 'school', text: 'THE SCHOOL (gym + hallways)', x: 20, y: 3.5, z: 49 });

  // trees (a trunk you can hit and a crown that is also solid)
  const trunkM = lam({ color: 0x6b4a2b }), crownM = lam({ color: 0x2f6b2a });
  for (const [x, z, s] of [[-22, 62, 1], [-34, 88, 1.2], [-20, 112, 1.1], [14, 118, 0.9], [-44, 60, 1.3], [-8, 120, 1]]) {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * s, 0.25 * s, 2.4 * s, 8), trunkM); t.position.set(x, 1.2 * s, z); scene.add(t);
    const c = new THREE.Mesh(new THREE.ConeGeometry(2.0 * s, 5 * s, 10), crownM); c.position.set(x, 2.4 * s + 2.5 * s, z); scene.add(c);
    solid(x - 0.25 * s, 0, z - 0.25 * s, x + 0.25 * s, 2.4 * s, z + 0.25 * s, 'A TREE', null);
    solid(x - 1.2 * s, 2.4 * s, z - 1.2 * s, x + 1.2 * s, 5.6 * s, z + 1.2 * s, 'A TREE', null);
  }
  labels.push({ name: 'tree', text: 'TREES: branches are solid too', x: -22, y: 3, z: 62 });

  // the fence round the yard + an invisible height limit (the drone stays in the practice area)
  const fenceTex = canvasTex(64, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(200,205,210,.9)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke(); });
  rep(fenceTex);
  const fence = (x0, z0, x1, z1) => {
    const len = Math.hypot(x1 - x0, z1 - z0), t = fenceTex.clone(); t.needsUpdate = true; t.repeat.set(len / 0.3, 3 / 0.3);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(len, 3), new THREE.MeshLambertMaterial({ map: t, transparent: true, alphaTest: 0.2, side: THREE.DoubleSide }));
    m.position.set((x0 + x1) / 2, 1.5, (z0 + z1) / 2); if (x0 === x1) m.rotation.y = Math.PI / 2; scene.add(m);
    solid(Math.min(x0, x1) - 0.05, 0, Math.min(z0, z1) - 0.05, Math.max(x0, x1) + 0.05, 3, Math.max(z0, z1) + 0.05, 'THE FENCE', null);
    for (let k = 0; k <= len; k += 3) { const px = x0 + (x1 - x0) * k / len, pz = z0 + (z1 - z0) * k / len; vbox(px - 0.04, 0, pz - 0.04, px + 0.04, 3.05, pz + 0.04, 0x9aa3ad); }
  };
  fence(YARD.x0, YARD.z0, YARD.x1, YARD.z0); fence(YARD.x0, YARD.z1, YARD.x1, YARD.z1); fence(YARD.x0, YARD.z0, YARD.x0, YARD.z1); fence(YARD.x1, YARD.z0, YARD.x1, YARD.z1);
  solid(YARD.x0 - 1, YARD.sky, YARD.z0 - 1, YARD.x1 + 1, YARD.sky + 1, YARD.z1 + 1, 'THE 30 m PRACTICE CEILING', null);
  labels.push({ name: 'fence', text: 'FENCE: the edge of the flying area', x: -60, y: 3, z: 80 });

  // ==================== THE OLD BUILDING ====================
  const brickTex = rep(canvasTex(512, 512, (g, w, h) => {
    let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    g.fillStyle = '#6e6259'; g.fillRect(0, 0, w, h);
    const bw = 64, bh = 17;
    for (let row = 0; row * bh < h; row++) for (let x = -(row % 2) * bw / 2; x < w; x += bw) {
      g.fillStyle = `hsl(${8 + r() * 14},${30 + r() * 25}%,${26 + r() * 16}%)`; g.fillRect(x + 2, row * bh + 2, bw - 3, bh - 3);
    }
    for (let k = 0; k < 14; k++) { const x = r() * w, y = r() * h, rr = 30 + r() * 80; const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(30,30,25,.45)'); gr.addColorStop(1, 'rgba(30,30,25,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  }));
  const concTex = rep(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#8a8780'; g.fillRect(0, 0, w, h); let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let k = 0; k < 3000; k++) { g.fillStyle = `rgba(${r() * 60},${r() * 60},${r() * 60},.18)`; g.fillRect(r() * w, r() * h, 3, 3); }
    g.strokeStyle = 'rgba(40,40,40,.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(20, 30); g.lineTo(90, 70); g.lineTo(120, 160); g.lineTo(210, 190); g.stroke(); }));
  const brickM = lam({ map: brickTex }), concM = lam({ map: concTex }), roofM = lam({ color: 0x3b3d40 });
  const glassM = new THREE.MeshLambertMaterial({ color: 0xa7d3ee, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide });
  const shardM = new THREE.MeshLambertMaterial({ color: 0xbfe3f7, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide });
  const shardPos = [];
  let sd = 21; const sr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  // jagged glass left in the frame. P(a, b) -> world point on the window's plane
  const shards = (P, a0, a1, b0, b1, edges) => {
    const tri = (p, q, t) => shardPos.push(...P(...p), ...P(...q), ...P(...t));
    const run = (n, f) => { for (let i = 0; i < n; i++) f(i / n, (i + 1) / n); };
    if (edges.includes('b')) run(6, (u0, u1) => { const x0 = a0 + (a1 - a0) * u0, x1 = a0 + (a1 - a0) * u1; tri([x0, b0], [x1, b0], [(x0 + x1) / 2 + (sr() - .5) * .1, b0 + 0.08 + sr() * 0.3]); });
    if (edges.includes('t')) run(6, (u0, u1) => { const x0 = a0 + (a1 - a0) * u0, x1 = a0 + (a1 - a0) * u1; tri([x0, b1], [x1, b1], [(x0 + x1) / 2, b1 - 0.06 - sr() * 0.25]); });
    if (edges.includes('l')) run(5, (u0, u1) => { const y0 = b0 + (b1 - b0) * u0, y1 = b0 + (b1 - b0) * u1; tri([a0, y0], [a0, y1], [a0 + 0.06 + sr() * 0.22, (y0 + y1) / 2]); });
    if (edges.includes('r')) run(5, (u0, u1) => { const y0 = b0 + (b1 - b0) * u0, y1 = b0 + (b1 - b0) * u1; tri([a1, y0], [a1, y1], [a1 - 0.06 - sr() * 0.22, (y0 + y1) / 2]); });
    if (edges.includes('j')) run(7, (u0, u1) => { const x0 = a0 + (a1 - a0) * u0, x1 = a0 + (a1 - a0) * u1; tri([x0, b0], [x1, b0], [(x0 + x1) / 2, b0 + 0.05 + sr() * 0.35]); });   // a broken top edge on half glass
  };
  // windows: [centre along the wall, 'open' | 'board' | 'glass' | 'half' | 'door']
  const GROUND = [1.0, 2.6], UPPER = [5.0, 6.6];
  const faces = [
    { along: 'x', f0: OLD.z0, f1: OLD.z0 + OLD.t, a0: OLD.x0, a1: OLD.x1, g: [[-8, 'board'], [-4.5, 'open'], [0, 'door'], [4.5, 'half'], [8, 'glass']], u: [[-8, 'open'], [-4.5, 'board'], [0, 'open'], [4.5, 'glass'], [8, 'open']] },
    { along: 'x', f0: OLD.z1 - OLD.t, f1: OLD.z1, a0: OLD.x0, a1: OLD.x1, g: [[-8, 'open'], [-4.5, 'glass'], [0, 'board'], [4.5, 'open'], [8, 'board']], u: [[-8, 'board'], [-4.5, 'open'], [0, 'open'], [4.5, 'board'], [8, 'half']] },
    { along: 'z', f0: OLD.x1 - OLD.t, f1: OLD.x1, a0: OLD.z0 + OLD.t, a1: OLD.z1 - OLD.t, g: [[79, 'board'], [85, 'open'], [91, 'half']], u: [[79, 'open'], [85, 'glass'], [91, 'board']] },
    { along: 'z', f0: OLD.x0, f1: OLD.x0 + OLD.t, a0: OLD.z0 + OLD.t, a1: OLD.z1 - OLD.t, g: [[79, 'half'], [85, 'board'], [91, 'open']], u: [[79, 'board'], [85, 'open'], [91, 'open']] },
  ];
  const plankM = lam({ color: 0x8b6f47 });
  for (const F of faces) {
    const holes = [], mid = (F.f0 + F.f1) / 2;
    const P = (a, b) => F.along === 'x' ? [a, b, mid] : [mid, b, a];
    const fill = (c, kind, [b0, b1]) => {
      const a0 = c - (kind === 'door' ? 1 : 0.8), a1 = c + (kind === 'door' ? 1 : 0.8); if (kind === 'door') b0 = 0;
      holes.push([a0, a1, b0, b1]);
      const box = (p0, q0, p1, q1, th, thing, m) => {   // a thin box in the opening, at the outside face
        const fo = F.f0 === OLD.z0 || F.f0 === OLD.x1 - OLD.t ? (F.f0 === OLD.z0 ? F.f0 : F.f1 - th) : (F.f0 === OLD.x0 ? F.f0 : F.f1 - th);
        const b = F.along === 'x' ? [p0, q0, fo, p1, q1, fo + th] : [fo, q0, p0, fo + th, q1, p1];
        if (thing) solid(...b, thing, null);
        if (m) { const g = new THREE.Mesh(new THREE.BoxGeometry(b[3] - b[0], b[4] - b[1], b[5] - b[2]), m); g.position.set((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2); scene.add(g); }
      };
      if (kind === 'board' || kind === 'door') {
        box(a0, b0, a1, b1, 0.05, kind === 'door' ? 'THE BOARDED-UP DOOR' : 'A BOARDED-UP WINDOW', null);
        const n = kind === 'door' ? 8 : 5;
        for (let i = 0; i < n; i++) { const y = b0 + (b1 - b0) * (i + 0.5) / n; box(a0 - 0.1, y - 0.11, a1 + 0.1, y + 0.11, 0.05, null, plankM); }
      } else if (kind === 'glass') {
        box(a0, b0, a1, b1, 0.03, 'A WINDOW (the glass is still in it)', glassM);
        box(c - 0.03, b0, c + 0.03, b1, 0.05, null, roofM);
      } else if (kind === 'half') {
        const bm = b0 + (b1 - b0) * 0.5;
        box(a0, b0, a1, bm, 0.03, 'A WINDOW (the glass is still in it)', glassM);
        shards(P, a0, a1, bm, b1, 'jt');
      } else shards(P, a0, a1, b0, b1, 'btlr');
      // sill
      if (kind !== 'door') { if (F.along === 'x') vbox(a0 - 0.1, b0 - 0.12, F.f0 - 0.08, a1 + 0.1, b0, F.f1 + 0.08, 0x5b5650); else vbox(F.f0 - 0.08, b0 - 0.12, a0 - 0.1, F.f1 + 0.08, b0, a1 + 0.1, 0x5b5650); }
    };
    F.g.forEach(([c, k]) => fill(c, k, GROUND)); F.u.forEach(([c, k]) => fill(c, k, UPPER));
    holeWall(F.along, F.f0, F.f1, F.a0, F.a1, 0, OLD.rf, holes, 'THE OLD BRICK WALL', (x0, y0, z0, x1, y1, z1) => tbox(x0, y0, z0, x1, y1, z1, brickM, 2));
  }
  { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(shardPos, 3)); g.computeVertexNormals(); scene.add(new THREE.Mesh(g, shardM)); }

  // floors: ground floor slab (visual), the upper floor with a HOLE, the roof with a HOLE
  const ix0 = OLD.x0 + OLD.t, ix1 = OLD.x1 - OLD.t, iz0 = OLD.z0 + OLD.t, iz1 = OLD.z1 - OLD.t;
  tbox(ix0, -0.03, iz0, ix1, 0.01, iz1, concM, 3);
  const slabWithHole = (y0, y1, [hx0, hz0, hx1, hz1], X0, Z0, X1, Z1, thing, m) => {
    for (const b of [[X0, Z0, hx0, Z1], [hx1, Z0, X1, Z1], [hx0, Z0, hx1, hz0], [hx0, hz1, hx1, Z1]]) { solid(b[0], y0, b[1], b[2], y1, b[3], thing, null); tbox(b[0], y0, b[1], b[2], y1, b[3], m, 3); }
  };
  slabWithHole(OLD.fl, OLD.fl2, OLD.floorHole, ix0, iz0, ix1, iz1, 'THE UPPER FLOOR', concM);
  slabWithHole(OLD.rf, OLD.rf2, OLD.roofHole, OLD.x0 - 0.2, OLD.z0 - 0.2, OLD.x1 + 0.2, OLD.z1 + 0.2, 'THE ROOF', roofM);
  // broken edges round the holes (little jagged bits sticking in)
  for (const [[hx0, hz0, hx1, hz1], y] of [[OLD.floorHole, OLD.fl], [OLD.roofHole, OLD.rf]]) {
    for (let k = 0; k < 7; k++) { const u = hx0 + (hx1 - hx0) * (k + 0.5) / 7; vbox(u - 0.12, y, hz0 - 0.01, u + 0.12, y + 0.3, hz0 + 0.05 + sr() * 0.25, y > 6 ? 0x3b3d40 : 0x7d7a74); vbox(u - 0.12, y, hz1 - 0.05 - sr() * 0.25, u + 0.12, y + 0.3, hz1 + 0.01, y > 6 ? 0x3b3d40 : 0x7d7a74); }
  }
  // inside: columns, crates, rubble under the roof hole, an old shelf
  for (const [x, z] of [[-4, 81], [4, 81], [-4, 89], [4, 89]]) { solid(x - 0.2, 0, z - 0.2, x + 0.2, OLD.fl, z + 0.2, 'A COLUMN', null); tbox(x - 0.2, 0, z - 0.2, x + 0.2, OLD.fl, z + 0.2, concM, 1.5);
    solid(x - 0.2, OLD.fl2, z - 0.2, x + 0.2, OLD.rf, z + 0.2, 'A COLUMN', null); tbox(x - 0.2, OLD.fl2, z - 0.2, x + 0.2, OLD.rf, z + 0.2, concM, 1.5); }
  for (const [x, z, s, y] of [[-9, 78, 1, 0], [-8.1, 78.2, 0.8, 0], [-8.6, 78.1, 0.7, 1], [9.5, 92.5, 1, 0], [-1, 92, 0.9, 0], [6.5, 77.5, 0.8, 0]]) solid(x - s / 2, y, z - s / 2, x + s / 2, y + s, z + s / 2, 'A CRATE', 0x8a6a3e);
  solid(-8.2, OLD.fl2, 79.5, -3.8, OLD.fl2 + 0.5, 82.5, 'THE RUBBLE', 0x6f6a62); solid(-7.4, OLD.fl2 + 0.5, 80.2, -4.6, OLD.fl2 + 0.9, 81.8, 'THE RUBBLE', 0x5f5a52);
  solid(-11.6, 0, 86, -11.1, 2.2, 90, 'AN OLD SHELF', 0x5a4632);
  // a fallen beam leaning down from the roof hole edge (drawn tilted, collides as two boxes)
  { const m = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.25, 4.2), lam({ color: 0x4e3b28 })); m.position.set(-6, 6.2, 84.4); m.rotation.x = 0.55; scene.add(m);
    solid(-6.13, 6.2, 82.6, -5.87, 7.2, 84.4, 'A FALLEN BEAM', null); solid(-6.13, 5.2, 84.4, -5.87, 6.2, 86.2, 'A FALLEN BEAM', null); }
  sign('KEEP OUT', 0, 3.1, OLD.z0 - 0.06, true, 1.6, 0.45, '#facc15', '#111', null);
  labels.push({ name: 'old', text: 'THE OLD BUILDING (empty for years)', x: -10, y: 8.3, z: 75 });
  labels.push({ name: 'broken', text: 'BROKEN WINDOW: fly through it, mind the glass', x: -4.5, y: 2.6, z: 75 });
  labels.push({ name: 'boarded', text: 'BOARDED-UP WINDOW: solid, no way in', x: -8, y: 2.6, z: 75 });
  labels.push({ name: 'halfw', text: 'HALF-BROKEN WINDOW: only the top is open', x: 4.5, y: 2.6, z: 75 });
  labels.push({ name: 'fhole', text: 'HOLE IN THE FLOOR', x: 7.5, y: OLD.fl2, z: 86.5 });
  labels.push({ name: 'rhole', text: 'HOLE IN THE ROOF', x: -6, y: OLD.rf2, z: 81 });
  labels.push({ name: 'column', text: 'COLUMN', x: 4, y: 2.5, z: 81 });

  // ==================== THE RACE FIELD ====================
  // mown stripes + a white start/finish line. The gates and flags are lesson objects (MultiGP-style 1.5 m x 1.5 m gates).
  { const t = canvasTex(256, 512, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#6aa043' : '#5b9138'; g.fillRect(0, i * h / 8, w, h / 8); } g.strokeStyle = '#fff'; g.lineWidth = 4; g.strokeRect(2, 2, w - 4, h - 4); });
    const f = new THREE.Mesh(new THREE.PlaneGeometry(FIELD.x1 - FIELD.x0, FIELD.z1 - FIELD.z0), new THREE.MeshLambertMaterial({ map: t }));
    f.rotation.x = -Math.PI / 2; f.position.set((FIELD.x0 + FIELD.x1) / 2, -0.01, (FIELD.z0 + FIELD.z1) / 2); scene.add(f); }
  vbox(34.5, -0.01, 61.95, 37.5, 0.006, 62.05, 0xffffff);
  // pilots' tent at the side of the field
  solid(17, 0, 84, 17.06, 2.4, 84.06, 'THE TENT POLE', 0xdddddd); solid(17, 0, 90, 17.06, 2.4, 90.06, 'THE TENT POLE', 0xdddddd);
  solid(19.94, 0, 84, 20, 2.4, 84.06, 'THE TENT POLE', 0xdddddd); solid(19.94, 0, 90, 20, 2.4, 90.06, 'THE TENT POLE', 0xdddddd);
  solid(16.9, 2.4, 83.9, 20.1, 2.55, 90.16, 'THE TENT', 0xd62828);
  solid(17.4, 0, 85.5, 19.4, 0.75, 88.5, 'THE PILOTS\' TABLE', 0x9ca3af);
  labels.push({ name: 'field', text: 'RACE FIELD (fits in a football field)', x: 40, y: 0, z: 70 });
  labels.push({ name: 'tent', text: 'PILOTS\' TENT: racers stand here', x: 18.5, y: 2.55, z: 87 });

  return {
    // where the ground is under (x, z) for something at height y (for the drone's shadow)
    floorAt(x, z, y) {
      if (x > OLD.x0 && x < OLD.x1 && z > OLD.z0 && z < OLD.z1) {
        const inH = (h) => x > h[0] && x < h[2] && z > h[1] && z < h[3];
        if (y > OLD.rf2 && !inH(OLD.roofHole)) return OLD.rf2;
        if (y > OLD.fl2 && y < OLD.rf && !inH(OLD.floorHole)) return OLD.fl2;
      }
      return 0;
    },
  };
}
