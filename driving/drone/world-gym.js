// ==========================================================
//  DRONE READY - V1 (build dr-1) - WORLD: THE SCHOOL GYMNASIUM
//  Rory (Dec 4 2026): "Make a drone simulator for flying in a gymnasium. So we're going to have bleachers, and we're
//  going to have hoops that the drones fly through..."
//  Rory (Dec 4 2026, later): "get the drone sim working indoors (gym) first. Outdoor flying and Canadian drone rules
//  come later." So each LOCATION lives in its own file. This one builds the gym and hands back what drone.js needs:
//
//    buildGym(THREE, scene) -> {
//      name, bounds {x0,x1,z0,z1,y1}  (inside of the walls, metres; y1 = ceiling)
//      boxes  [{x0,y0,z0,x1,y1,z1,thing}]   solid things (walls, ceiling, beams, lights, bleachers, backboards...)
//      floorY(x, z)                       height of whatever the drone would land on (floor or a bleacher step)
//      pilot  [x, y, z]                   default spot where the pilot stands (LINE OF SIGHT view)
//      labels [{name, text, x, y, z}]     VOCAB words for the gym
//    }
//  A future outdoor location (world-field.js, say) only has to return the same things.
//  Coordinates: metres. x = along the court (east), z = across (south), y = up. Court centre = (0, 0, 0).
// ==========================================================

import { buildSchool } from './world-school.js?v=8';
import { buildCity } from './world-city.js?v=1';   // dr-8: the city, about 400 m north of the school

export function buildGym(THREE, scene) {
  const W = { x0: -17, x1: 17, z0: -11, z1: 11, y1: 8 };
  const boxes = [], labels = [];
  const matCache = {};
  const mat = (c, o) => { const k = c + (o ? JSON.stringify(o) : ''); return matCache[k] || (matCache[k] = new THREE.MeshLambertMaterial(Object.assign({ color: c }, o || {}))); };
  // batched boxes (one InstancedMesh per colour) keep the draw calls low on school laptops and phones
  const BATCH = {};
  const vbox = (x0, y0, z0, x1, y1, z1, c) => { (BATCH[c] = BATCH[c] || []).push([x0, y0, z0, x1, y1, z1]); };
  const solid = (x0, y0, z0, x1, y1, z1, thing, c) => { boxes.push({ x0, y0, z0, x1, y1, z1, thing }); if (c !== null && c !== undefined) vbox(x0, y0, z0, x1, y1, z1, c); };
  const canvasTex = (w, h, draw) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const plane = (w, h, tex, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: tex })); m.position.set(x, y, z); m.rotation.y = ry; scene.add(m); return m; };

  // ---------- light ----------
  scene.background = new THREE.Color(0x9cc8ec);   // dr-4: sky (the yard is outside now)
  scene.add(new THREE.HemisphereLight(0xfff6e8, 0xb9ad98, 1.9));
  const d1 = new THREE.DirectionalLight(0xffffff, 0.7); d1.position.set(5, 20, 8); scene.add(d1);

  // ---------- the floor: maple planks + court lines (drawn on a canvas) ----------
  const PX = 60, FW = (W.x1 - W.x0), FD = (W.z1 - W.z0);
  const floorTex = canvasTex(FW * PX, FD * PX, (g, w, h) => {
    const X = (x) => (x - W.x0) * PX, Z = (z) => (z - W.z0) * PX;
    g.fillStyle = '#d6a466'; g.fillRect(0, 0, w, h);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let y = 0; y < h; y += 0.075 * PX) {                       // 7.5 cm boards running along the court
      for (let x = -rnd() * 300; x < w; x += 1.6 * PX + rnd() * 120) {
        const l = 0.62 + rnd() * 0.12; g.fillStyle = `hsl(${30 + rnd() * 6},${48 + rnd() * 10}%,${l * 100}%)`; g.fillRect(x, y, 1.6 * PX + 140, 0.075 * PX - 1);
        g.fillStyle = 'rgba(80,50,20,.25)'; g.fillRect(x, y, 2, 0.075 * PX);
      }
    }
    // painted keys (the lanes under each basket)
    g.fillStyle = 'rgba(30,70,160,.85)';
    g.fillRect(X(-14), Z(-2.45), 5.8 * PX, 4.9 * PX); g.fillRect(X(14 - 5.8), Z(-2.45), 5.8 * PX, 4.9 * PX);
    g.fillStyle = 'rgba(30,70,160,.85)'; g.beginPath(); g.arc(X(0), Z(0), 1.8 * PX, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 0.05 * PX;
    g.strokeRect(X(-14), Z(-7.5), 28 * PX, 15 * PX);                                 // boundary
    g.beginPath(); g.moveTo(X(0), Z(-7.5)); g.lineTo(X(0), Z(7.5)); g.stroke();        // centre line
    g.beginPath(); g.arc(X(0), Z(0), 1.8 * PX, 0, Math.PI * 2); g.stroke();             // centre circle
    for (const s of [-1, 1]) {
      const bx = 14 * s, rim = bx - 1.575 * s;
      g.strokeRect(s < 0 ? X(-14) : X(14 - 5.8), Z(-2.45), 5.8 * PX, 4.9 * PX);       // key
      g.beginPath(); g.arc(X(bx - 5.8 * s), Z(0), 1.8 * PX, 0, Math.PI * 2); g.stroke(); // free-throw circle
      // three-point line: straight bits 0.9 m from the sidelines, then the 6.75 m arc
      const a = Math.asin(6.6 / 6.75), straight = 6.75 * Math.cos(a);
      g.beginPath(); g.moveTo(X(bx), Z(-6.6)); g.lineTo(X(rim - straight * s), Z(-6.6)); g.stroke();
      g.beginPath(); g.moveTo(X(bx), Z(6.6)); g.lineTo(X(rim - straight * s), Z(6.6)); g.stroke();
      g.beginPath(); if (s > 0) g.arc(X(rim), Z(0), 6.75 * PX, Math.PI - a, Math.PI + a); else g.arc(X(rim), Z(0), 6.75 * PX, -a, a); g.stroke();
    }
    // Rory (Dec 4 2026): "large basketball lines... a volleyball court going crosswise... badminton lines that way too".
    // VOLLEYBALL (yellow): 18 m x 9 m, crosswise (long side across the gym), net line + attack lines 3 m each side.
    g.strokeStyle = '#f5c400'; g.lineWidth = 0.05 * PX;
    g.strokeRect(X(-4.5), Z(-9), 9 * PX, 18 * PX);
    for (const z of [-3, 0, 3]) { g.beginPath(); g.moveTo(X(-4.5), Z(z)); g.lineTo(X(4.5), Z(z)); g.stroke(); }
    // BADMINTON (green): two doubles courts 13.4 m x 6.1 m, crosswise, at each end of the gym
    g.strokeStyle = '#1fa64a'; g.lineWidth = 0.04 * PX;
    for (const cx of [-9.5, 9.5]) {
      const x0 = cx - 3.05, x1 = cx + 3.05;
      g.strokeRect(X(x0), Z(-6.7), 6.1 * PX, 13.4 * PX);
      for (const x of [x0 + 0.46, x1 - 0.46]) { g.beginPath(); g.moveTo(X(x), Z(-6.7)); g.lineTo(X(x), Z(6.7)); g.stroke(); }   // singles sidelines
      for (const z of [-1.98, 1.98, -5.94, 5.94]) { g.beginPath(); g.moveTo(X(x0), Z(z)); g.lineTo(X(x1), Z(z)); g.stroke(); } // short / long service lines
      for (const [a, b] of [[-6.7, -1.98], [1.98, 6.7]]) { g.beginPath(); g.moveTo(X(cx), Z(a)); g.lineTo(X(cx), Z(b)); g.stroke(); } // centre lines
      g.setLineDash([0.15 * PX, 0.1 * PX]); g.beginPath(); g.moveTo(X(x0), Z(0)); g.lineTo(X(x1), Z(0)); g.stroke(); g.setLineDash([]);  // net line
    }
    g.fillStyle = 'rgba(255,255,255,.9)'; g.font = `900 ${0.55 * PX}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('DRONE READY', X(0), Z(0));
  });
  { const f = new THREE.Mesh(new THREE.PlaneGeometry(FW, FD), new THREE.MeshLambertMaterial({ map: floorTex })); f.rotation.x = -Math.PI / 2; f.position.set(0, 0, 0); scene.add(f); }
  labels.push({ name: 'court', text: 'BASKETBALL LINES (white)', x: 0, y: 0, z: 1.8 });
  labels.push({ name: 'vball', text: 'VOLLEYBALL COURT (yellow, crosswise)', x: 4.5, y: 0, z: 6 });
  labels.push({ name: 'badm', text: 'BADMINTON COURTS (green)', x: -6.45, y: 0, z: -4 });

  // ---------- walls, ceiling (solid) ----------
  const WALL = 0xd9d2c3, LOWWALL = 0x5b7fb8;
  solid(W.x0 - 1, 0, W.z0 - 1, W.x1 + 1, W.y1, W.z0, 'THE WALL', WALL);           // north
  // south wall, with the east double door OPEN (x 7..9, 2.2 m high) out to the hallway (dr-4, Rory Dec 18 2026)
  solid(W.x0 - 1, 0, W.z1, 7, W.y1, W.z1 + 1, 'THE WALL', WALL); solid(9, 0, W.z1, W.x1 + 1, W.y1, W.z1 + 1, 'THE WALL', WALL);
  solid(7, 2.2, W.z1, 9, W.y1, W.z1 + 1, 'THE DOOR FRAME', WALL);
  solid(W.x0 - 1, 0, W.z0, W.x0, W.y1, W.z1, 'THE WALL', WALL);                   // west
  solid(W.x1, 0, W.z0, W.x1 + 1, W.y1, W.z1, 'THE WALL', WALL);                   // east
  solid(W.x0 - 1, W.y1, W.z0 - 1, W.x1 + 1, W.y1 + 0.5, W.z1 + 1, 'THE CEILING', 0xb8bcc4);
  // painted bottom band on the walls (a thin skin just inside, visual only)
  vbox(W.x0, 0, W.z1 - 0.01, 7, 1.2, W.z1, LOWWALL); vbox(9, 0, W.z1 - 0.01, W.x1, 1.2, W.z1, LOWWALL); vbox(W.x0, 0, W.z0, W.x1, 1.2, W.z0 + 0.01, LOWWALL);
  vbox(W.x0, 0, W.z0, W.x0 + 0.01, 1.2, W.z1, LOWWALL); vbox(W.x1 - 0.01, 0, W.z0, W.x1, 1.2, W.z1, LOWWALL);
  // wall pads under the baskets
  for (const s of [-1, 1]) { const x = s < 0 ? W.x0 : W.x1 - 0.08; solid(x, 0.1, -4, x + 0.08, 2.1, 4, 'THE WALL PAD', 0x1d3f8a); }
  labels.push({ name: 'pad', text: 'WALL PADS: soft mats so players don\'t hit the wall', x: W.x1 - 0.1, y: 1.3, z: 2.5 });
  // high windows on the south wall
  for (let x = -14; x <= 14; x += 4) vbox(x - 1.2, 5.6, W.z1 - 0.02, x + 1.2, 6.8, W.z1, 0x9fc6e8);

  // ---------- roof beams (trusses) and the lights hanging under them ----------
  for (const x of [-13.5, -9, -4.5, 0, 4.5, 9, 13.5]) {
    solid(x - 0.15, 7.35, W.z0, x + 0.15, 7.6, W.z1, 'A ROOF BEAM', 0x5c6470);         // bottom chord
    vbox(x - 0.08, 7.6, W.z0, x + 0.08, 7.68, W.z1, 0x4b525c);
    for (let z = W.z0 + 1; z < W.z1; z += 2) vbox(x - 0.04, 7.6, z - 0.04, x + 0.04, 8, z + 0.04, 0x4b525c);   // web posts
  }
  labels.push({ name: 'beam', text: 'ROOF BEAM (truss): holds up the roof, very hard', x: 4.5, y: 7.35, z: 3 });
  const lightMat = new THREE.MeshBasicMaterial({ color: 0xfffbe8 });
  const cageGeo = new THREE.BoxGeometry(0.72, 0.26, 0.72), cageMat = new THREE.MeshBasicMaterial({ color: 0x3a3f46, wireframe: true });
  for (const x of [-11.25, -6.75, -2.25, 2.25, 6.75, 11.25]) for (const z of [-6, 0, 6]) {
    solid(x - 0.36, 6.49, z - 0.36, x + 0.36, 7.0, z + 0.36, 'A LIGHT', null);
    vbox(x - 0.35, 6.75, z - 0.35, x + 0.35, 7.0, z + 0.35, 0x7a828c);
    vbox(x - 0.02, 7.0, z - 0.02, x + 0.02, 7.35, z + 0.02, 0x333333);                 // hanging chain
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.02, 0.6), lightMat); l.position.set(x, 6.74, z); scene.add(l);
    const cg = new THREE.Mesh(cageGeo, cageMat); cg.position.set(x, 6.62, z); scene.add(cg);       // wire cage (balls can't break it)
  }
  labels.push({ name: 'light', text: 'LIGHTS in wire cages: don\'t fly into them!', x: 2.25, y: 6.5, z: 0 });

  // ---------- pull-out bleachers along the north side ----------
  // 5 rows, 0.8 m deep, 0.45 m rise each, front edge at z = -7 (just outside the court's sideline)
  // dr-4 (Rory, Dec 18 2026: "also under the stands in the gym would be fun"): the bleachers are now OPEN underneath:
  // each row is a seat/foot board with a closed riser at the front, held up by support legs. Fly in from either END
  // (the back rows are high enough) and weave between the legs. Lost things live under there.
  const BL = { x0: -12, x1: 12, rows: 5, d: 0.8, rise: 0.45, front: -7, tread: 0.06 };
  for (let i = 0; i < BL.rows; i++) {
    const za = BL.front - (i + 1) * BL.d, zb = BL.front - i * BL.d, top = BL.rise * (i + 1);
    solid(BL.x0, top - BL.tread, za, BL.x1, top, zb, 'THE BLEACHERS', i % 2 ? 0x8b5a2b : 0x9c6633);           // the board you stand on
    solid(BL.x0, top - BL.rise, zb - 0.03, BL.x1, top - BL.tread, zb, 'THE BLEACHERS', 0x3d3d44);            // closed riser at the front
    vbox(BL.x0, top - 0.005, zb - 0.32, BL.x1, top + 0.005, zb - 0.02, 0xc98b4a);                              // seat board
    // support legs under the back edge of each row, every 2 m, plus a cross brace (visual)
    for (let x = BL.x0 + 1; x < BL.x1; x += 2) {
      solid(x - 0.04, 0, za, x + 0.04, top - BL.tread, za + 0.08, 'A BLEACHER LEG', 0x4b5563);
      if (i > 0) vbox(x - 0.02, top * 0.45, za + 0.02, x + 0.02, top * 0.45 + 0.04, zb + 0.05, 0x6b7280);
    }
  }
  // end rails: a rail ABOVE each row's seat only (the space under the stands stays open at the ends)
  for (const x of [BL.x0, BL.x1 - 0.06]) for (let i = 0; i < BL.rows; i++) {
    const top = BL.rise * (i + 1);
    solid(x, top, BL.front - (i + 1) * BL.d, x + 0.06, top + 0.9, BL.front - i * BL.d, 'THE BLEACHER RAIL', 0x9aa3ad);
    solid(x, 0, BL.front - i * BL.d - 0.08, x + 0.06, top, BL.front - i * BL.d, 'A BLEACHER LEG', 0x4b5563);  // corner leg
  }
  labels.push({ name: 'bleach', text: 'BLEACHERS: pull-out seats for the crowd', x: -6, y: 1.4, z: -8.6 });
  labels.push({ name: 'under', text: 'UNDER THE STANDS: fly in from the end', x: 12, y: 1.6, z: -10.4 });
  labels.push({ name: 'leg', text: 'BLEACHER LEGS: hold up the seats', x: -3, y: 0.6, z: -10.2 });
  // lost and found under the stands
  { const ball = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 10), mat(0xe8741e)); ball.position.set(-5.3, 0.12, -9.9); scene.add(ball);
    solid(-5.42, 0, -10.02, -5.18, 0.24, -9.78, 'A LOST BASKETBALL', null);
    solid(2.3, 0, -10.6, 2.75, 0.5, -10.3, 'A LOST BACKPACK', 0x7c3aed); solid(-9.6, 0, -9.0, -9.3, 0.12, -8.8, 'A LOST SHOE', 0xf8fafc);
    labels.push({ name: 'lost', text: 'LOST AND FOUND (under the stands)', x: 2.5, y: 0.5, z: -10.45 }); }
  BL.topAt = (x, z, y = 99) => {
    if (x < BL.x0 || x > BL.x1 || z > BL.front || z < W.z0) return 0;
    for (let i = Math.min(BL.rows - 1, Math.floor((BL.front - z) / BL.d)); i >= 0; i--) { const t = BL.rise * (i + 1); if (y >= t - BL.tread) return t; }
    return 0;
  };

  // ---------- basketball hoops at both ends (hung from the ceiling) ----------
  const netMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true });
  for (const s of [-1, 1]) {
    const bx = 14 * s - 1.2 * s;                                                     // backboard 1.2 m in from the baseline
    solid(bx - 0.03, 2.9, -0.9, bx + 0.03, 3.95, 0.9, 'A BACKBOARD', 0xf2f5f8);
    vbox(bx - 0.035 * s, 3.0, -0.3, bx - 0.033 * s + 0.002, 3.45, 0.3, 0xd62828);      // red square (visual, on the court side)
    solid(bx + 0.03 * s - 0.05, 3.95, -0.05, bx + 0.03 * s + 0.05, 7.35, 0.05, 'THE HOOP SUPPORT', 0x5c6470);
    const rx = bx - 0.375 * s;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.012, 6, 24), mat(0xff5a1f)); rim.rotation.x = Math.PI / 2; rim.position.set(rx, 3.05, 0); scene.add(rim);
    solid(rx - 0.25, 3.03, -0.25, rx + 0.25, 3.07, 0.25, 'A BASKETBALL RIM', null);
    const net = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.15, 0.42, 12, 3, true), netMat); net.position.set(rx, 2.83, 0); scene.add(net);
    vbox(bx - 0.02 * s - 0.01, 3.0, -0.03, bx + 0.01, 3.08, 0.03, 0xff5a1f);
  }
  labels.push({ name: 'board', text: 'BACKBOARD', x: 12.8, y: 3.95, z: -0.6 });
  labels.push({ name: 'rim', text: 'BASKETBALL RIM and NET', x: 12.43, y: 3.05, z: 0 });

  // ---------- doors (double doors in the south wall, one at the west end) ----------
  const exitTex = canvasTex(128, 48, (g, w, h) => { g.fillStyle = '#b91c1c'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '900 34px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EXIT', w / 2, h / 2 + 2); });
  { const x = -8;   // the west double door stays shut
    vbox(x - 1.0, 0, W.z1 - 0.06, x + 1.0, 2.2, W.z1 - 0.01, 0x8a5a3a);
    vbox(x - 0.02, 0, W.z1 - 0.07, x + 0.02, 2.2, W.z1 - 0.05, 0x2a2a2a);
    vbox(x - 0.9, 1.0, W.z1 - 0.1, x - 0.1, 1.05, W.z1 - 0.06, 0xb0b0b0); vbox(x + 0.1, 1.0, W.z1 - 0.1, x + 0.9, 1.05, W.z1 - 0.06, 0xb0b0b0);  // push bars
    vbox(x - 0.75, 1.5, W.z1 - 0.07, x - 0.45, 2.0, W.z1 - 0.06, 0x9fc6e8); vbox(x + 0.45, 1.5, W.z1 - 0.07, x + 0.75, 2.0, W.z1 - 0.06, 0x9fc6e8);
    plane(0.5, 0.19, exitTex, x, 2.45, W.z1 - 0.03, Math.PI);
  }
  // the east double door is propped wide OPEN: both leaves swung flat against the hallway wall
  solid(6.0, 0.02, W.z1 + 1, 7.0, 2.18, W.z1 + 1.06, 'THE OPEN DOOR', 0x8a5a3a); solid(9.0, 0.02, W.z1 + 1, 10.0, 2.18, W.z1 + 1.06, 'THE OPEN DOOR', 0x8a5a3a);
  vbox(6.95, 0, W.z1 - 0.01, 7.0, 2.2, W.z1 + 1, 0x2a2a2a); vbox(9.0, 0, W.z1 - 0.01, 9.05, 2.2, W.z1 + 1, 0x2a2a2a);   // frame
  plane(0.5, 0.19, exitTex, 8, 2.45, W.z1 - 0.03, Math.PI);
  vbox(W.x0 + 0.01, 0, 5, W.x0 + 0.06, 2.2, 7, 0x8a5a3a); plane(0.5, 0.19, exitTex, W.x0 + 0.04, 2.45, 6, Math.PI / 2);
  labels.push({ name: 'door', text: 'OPEN DOOR: out to the hallways (2 m wide, 2.2 m high)', x: 8, y: 2.2, z: W.z1 - 0.1 });
  labels.push({ name: 'exit', text: 'EXIT SIGN', x: -8, y: 2.55, z: W.z1 - 0.05 });

  // ---------- scoreboard on the south wall and banners above the bleachers ----------
  const sbTex = canvasTex(512, 200, (g, w, h) => {
    g.fillStyle = '#111'; g.fillRect(0, 0, w, h); g.strokeStyle = '#666'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
    g.font = '800 30px system-ui'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText('HOME', 100, 50); g.fillText('GUEST', 412, 50);
    g.font = '900 72px ui-monospace, monospace'; g.fillStyle = '#ff3b2f'; g.fillText('00', 100, 135); g.fillText('00', 412, 135);
    g.fillStyle = '#ffd84a'; g.fillText('12:00', 256, 120); g.font = '800 26px system-ui'; g.fillStyle = '#fff'; g.fillText('PERIOD 1', 256, 175);
  });
  solid(-2.5, 4.4, W.z1 - 0.3, 2.5, 6.3, W.z1, 'THE SCOREBOARD', 0x1a1a1a);
  plane(4.9, 1.85, sbTex, 0, 5.35, W.z1 - 0.31, Math.PI);
  labels.push({ name: 'score', text: 'SCOREBOARD', x: 0, y: 6.3, z: W.z1 - 0.3 });
  const banner = (txt, sub, col) => canvasTex(256, 384, (g, w, h) => {
    g.fillStyle = col; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.textAlign = 'center';
    g.font = '900 64px system-ui'; g.fillText(txt, w / 2, 150); g.font = '700 30px system-ui'; g.fillText(sub, w / 2, 230); g.fillRect(30, 280, w - 60, 8);
  });
  [['2024', 'CITY CHAMPS', '#1d4ed8'], ['2025', 'ROBOTICS', '#b91c1c'], ['2026', 'VOLLEYBALL', '#047857'], ['DRONE', 'CLUB', '#6d28d9']].forEach((b, i) => plane(1.6, 2.4, banner(...b), -6 + i * 4, 5.6, W.z0 + 0.03));
  labels.push({ name: 'banner', text: 'BANNERS', x: -6, y: 6.8, z: W.z0 + 0.05 });

  // ---------- side baskets on the south wall (folded-out practice hoops) ----------
  for (const x of [-13, 13]) {
    const bz = W.z1 - 1.2;
    solid(x - 0.9, 2.9, bz - 0.03, x + 0.9, 3.95, bz + 0.03, 'A BACKBOARD', 0xf2f5f8);
    solid(x - 0.05, 3.3, bz + 0.03, x + 0.05, 3.5, W.z1, 'THE HOOP ARM', 0x5c6470);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.012, 6, 24), mat(0xff5a1f)); rim.rotation.x = Math.PI / 2; rim.position.set(x, 3.05, bz - 0.375); scene.add(rim);
    solid(x - 0.25, 3.03, bz - 0.625, x + 0.25, 3.07, bz - 0.125, 'A BASKETBALL RIM', null);
    const net = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.15, 0.42, 12, 3, true), netMat); net.position.set(x, 2.83, bz - 0.375); scene.add(net);
  }
  // ---------- safety mats stacked in the south-east corner, a climbing rope at the west end ----------
  solid(14.2, 0, 7.6, 16.9, 0.25, 10.9, 'THE MATS', 0x1e40af); solid(14.3, 0.25, 7.8, 16.8, 0.5, 10.8, 'THE MATS', 0xb91c1c); solid(14.4, 0.5, 8.0, 16.7, 0.75, 10.6, 'THE MATS', 0x1e40af);
  labels.push({ name: 'mats', text: 'SAFETY MATS (stacked)', x: 15.5, y: 0.75, z: 9.3 });
  solid(-13.53, 1.0, 8.47, -13.47, 7.35, 8.53, 'THE CLIMBING ROPE', 0xc8b27a);
  vbox(-13.56, 1.0, 8.44, -13.44, 1.25, 8.56, 0x9c8550);
  labels.push({ name: 'rope', text: 'CLIMBING ROPE', x: -13.5, y: 3.5, z: 8.5 });

  // dr-4: the hallways, the yard, the old building and the race field
  const SCHOOL = buildSchool({ THREE, scene, solid, vbox, canvasTex, labels, mat });
  // dr-8: the New York style city (towers, treasure, sky lanes for flying cars)
  const CITYW = buildCity({ THREE, scene, solid, vbox, canvasTex, labels, mat });

  // finish the batches
  { const geo = new THREE.BoxGeometry(1, 1, 1), m4 = new THREE.Matrix4();
    for (const c in BATCH) { const L = BATCH[c], im = new THREE.InstancedMesh(geo, mat(+c), L.length);
      L.forEach((b, i) => { m4.makeScale(Math.max(0.001, b[3] - b[0]), Math.max(0.001, b[4] - b[1]), Math.max(0.001, b[5] - b[2])).setPosition((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2); im.setMatrixAt(i, m4); });
      scene.add(im); } }

  return {
    name: 'GYM', bounds: W, boxes, labels, bleachers: BL, city: CITYW.group,
    floorY: (x, z, y = 99) => Math.max(BL.topAt(x, z, y), SCHOOL.floorAt(x, z, y), CITYW.floorAt(x, z, y)),
    pilot: [0, 1.6, 9.5],                // standing near the south wall, across from the bleachers
  };
}
