// ==========================================================
//  DRONE READY - dr-8 - WORLD: THE CITY (New York style), its hidden treasure, flying-car traffic and the runaway drone
//  Rory (Dec 18 2026): "can you make a bigger city block of big building to explore and hidden treasure. Also ... flying
//  through a futuristic city with a lot of flying cars that he has to dodge, start small and then build bigger.
//  New York could be a theme."
//  Our own city: a Manhattan-style grid (numbered avenues and streets), tall towers with setbacks, rooftop water towers,
//  a park with a pond, an elevated train, a bright crossroads with billboards, a building site with a crane, a stepped
//  SPIRE TOWER, a SKY LOBBY you can fly through, a LIGHT WELL and a narrow ALLEY. Flying cars travel in SKY LANES.
//
//  Coordinates as in the gym: metres, x = east, z = south, y = up. The city sits about 400 m north of the school.
//  Grid: 7 avenues run north-south (12 m wide, centres x = -96, -64, -32, 0, 32, 64, 96: 11 AV ... 5 AV),
//        6 streets run east-west (10 m wide, centres z = -555 ... -405: W 47 ST ... W 42 ST).
//        Blocks are 20 m x 20 m; buildings stand 1.5 m in from the block edge (the sidewalk).
// ==========================================================

export const CITY = { x0: -102, x1: 102, z0: -560, z1: -400, ceil: 160 };
export const AVE = [-96, -64, -32, 0, 32, 64, 96];
export const STR = [-555, -525, -495, -465, -435, -405];
const AV_NAMES = ['11 AV', '10 AV', '9 AV', '8 AV', '7 AV', '6 AV', '5 AV'];
const ST_NAMES = ['W 47 ST', 'W 46 ST', 'W 45 ST', 'W 44 ST', 'W 43 ST', 'W 42 ST'];
const bx = (i) => [-90 + i * 32, -70 + i * 32];             // block i (0..5) x range
const bz = (j) => [-550 + j * 30, -530 + j * 30];           // block j (0..4) z range

// the treasure: 10 chests, each with a clue (the clue for the next one you haven't found shows in the goal box)
export const TREASURE = [
  { id: 'spire', x: 44, y: 100.25, z: -510, clue: 'Way up high: on a ledge near the top of the SPIRE TOWER (the tallest one, east side).' },
  { id: 'site', x: 48, y: 32.25, z: -450, clue: 'Inside the BUILDING SITE (the tower with no walls yet): on floor 8.' },
  { id: 'water', x: -80, y: 38.85, z: -510, clue: 'On the very top of a rooftop WATER TOWER, north-west part of the city.' },
  { id: 'alley', x: 80, y: 0.25, z: -480, clue: 'Down at street level in a narrow ALLEY on the east side.' },
  { id: 'train', x: -80, y: 0.25, z: -525, clue: 'Under the ELEVATED TRAIN tracks, at the west end.' },
  { id: 'pond', x: -32, y: 0.65, z: -495, clue: 'On the little island in the middle of the PARK pond.' },
  { id: 'lobby', x: -77, y: 24.25, z: -450, clue: 'In the SKY LOBBY: a building you can fly right through, west side.' },
  { id: 'board', x: 6.75, y: 10.35, z: -421, clue: 'Behind a BILLBOARD at the bright crossroads, on the catwalk.' },
  { id: 'crane', x: 31.2, y: 71.45, z: -442.3, clue: 'At the very end of the CRANE arm over the building site.' },
  { id: 'well', x: -48, y: 0.25, z: -420, clue: 'At the bottom of a LIGHT WELL: a building with a square hole down the middle.' },
];
export const HELIPAD = { x: 16, z: -540, y: 45 };

export function buildCity(T) {
  const { THREE, solid, vbox, canvasTex, labels } = T;
  const scene = new THREE.Group(); T.scene.add(scene);   // the whole city in one group, hidden while you fly at the school (saves the graphics card)
  const roofs = [];                                  // every solid box here, for the drone's shadow (floorAt)
  const S = (x0, y0, z0, x1, y1, z1, thing, c) => { solid(x0, y0, z0, x1, y1, z1, thing, c); roofs.push([x0, y0, z0, x1, y1, z1]); };
  const rep = (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  let seed = 20261218; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ---------- textures ----------
  // windows: one tile = one floor (4 m) x 4 m wide; white wall so the material colour tints it
  const winTex = rep(canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
    let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (const x0 of [10, 68]) { const lit = r() < 0.3; g.fillStyle = lit ? '#fff1b8' : '#2c3a4a'; g.fillRect(x0, 26, 50, 70); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(x0 + 4, 30, 8, 60); }
    g.fillStyle = '#d6d6d6'; g.fillRect(0, 108, w, 6);
  }));
  const glassTex = rep(canvasTex(128, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#cfe3f5'); gr.addColorStop(1, '#7ea6c9'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#e8eef4'; for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 3, h); g.fillRect(0, 0, w, 4);
  }));
  const asphaltTex = rep(canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#3b3f45'; g.fillRect(0, 0, w, h);
    let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 400; i++) { g.fillStyle = r() < 0.5 ? '#45494f' : '#33363b'; g.fillRect(r() * w, r() * h, 2, 2); }
  }));
  const grassTex = rep(canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#4f8a3c'; g.fillRect(0, 0, w, h);
    let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 500; i++) { g.fillStyle = r() < 0.5 ? '#5a9845' : '#467c35'; g.fillRect(r() * w, r() * h, 2, 3); }
  }));
  const matCache = {};
  const lam = (key, o) => matCache[key] || (matCache[key] = new THREE.MeshLambertMaterial(o));
  const roofM = lam('roof', { color: 0x6b6f75 });
  const FACADES = [
    () => lam('brick', { map: winTex, color: 0xb86a50 }), () => lam('tan', { map: winTex, color: 0xd9c4a0 }),
    () => lam('grey', { map: winTex, color: 0xa5adb6 }), () => lam('cream', { map: winTex, color: 0xeee5cf }),
    () => lam('dark', { map: winTex, color: 0x6c7684 }), () => lam('glass', { map: glassTex, color: 0xffffff }),
  ];
  // a building box: facade on the sides (one window tile per 4 m), plain roof on top, solid for the drone
  const bld = (x0, y0, z0, x1, y1, z1, face, thing = 'A BUILDING') => {
    const w = x1 - x0, h = y1 - y0, d = z1 - z0; if (w <= 0 || h <= 0 || d <= 0) return;
    const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv;
    const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let i = 0; i < uv.count; i++) { const f = Math.floor(i / 4); uv.setXY(i, uv.getX(i) * dims[f][0] / 4, uv.getY(i) * dims[f][1] / 4); }
    const fm = typeof face === 'function' ? face() : face;
    const o = new THREE.Mesh(g, [fm, fm, roofM, roofM, fm, fm]); o.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); scene.add(o);
    S(x0, y0, z0, x1, y1, z1, thing, null);
  };
  const flat = (w, d, x, y, z, m) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); p.rotation.x = -Math.PI / 2; p.position.set(x, y, z); scene.add(p); return p; };
  const sign = (text, x, y, z, ry, w, h, bg, fg, font = 0.62) => {
    const tex = canvasTex(256, Math.max(32, Math.round(256 * h / w)), (g, cw, ch) => { g.fillStyle = bg; g.fillRect(0, 0, cw, ch); g.fillStyle = fg; g.font = `900 ${Math.round(ch * font)}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, cw / 2, ch / 2 + 2); });
    const m = new THREE.MeshBasicMaterial({ map: tex });
    for (const f of [0, Math.PI]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry + f; scene.add(p); }
  };

  // ---------- ground: a big plain for the far distance, the city's streets, and sidewalks round every block ----------
  flat(4000, 4000, 0, -0.06, -200, lam('plain', { color: 0x7c8b6c }));
  { const t = asphaltTex.clone(); t.needsUpdate = true; t.repeat.set((CITY.x1 - CITY.x0 + 60) / 10, (CITY.z1 - CITY.z0 + 60) / 10);
    flat(CITY.x1 - CITY.x0 + 60, CITY.z1 - CITY.z0 + 60, (CITY.x0 + CITY.x1) / 2, -0.02, (CITY.z0 + CITY.z1) / 2, new THREE.MeshLambertMaterial({ map: t })); }
  // centre lines (yellow) and lane dashes (white) on every avenue and street
  for (const x of AVE) { vbox(x - 0.12, -0.015, CITY.z0, x + 0.12, 0.0, CITY.z1, 0xe0b000); }
  for (const z of STR) { vbox(CITY.x0, -0.015, z - 0.12, CITY.x1, 0.0, z + 0.12, 0xe0b000); }
  // crosswalks at every crossing
  for (const x of AVE) for (const z of STR) {
    for (let k = -4; k <= 4; k += 1.6) { vbox(x + k - 0.35, -0.01, z - 7.5, x + k + 0.35, 0.005, z - 5.5, 0xe5e7eb); vbox(x + k - 0.35, -0.01, z + 5.5, x + k + 0.35, 0.005, z + 7.5, 0xe5e7eb); }
  }

  // ---------- the special blocks (i = west..east 0..5, j = north..south 0..4) ----------
  const special = new Set(['1,1', '2,1', '1,2', '2,2', '4,1', '4,3', '0,3', '1,4', '5,2', '3,0', '0,1', '3,4', '2,3', '3,3', '2,4']);
  const side = (i, j) => { const [x0, x1] = bx(i), [z0, z1] = bz(j); vbox(x0, 0, z0, x1, 0.15, z1, 0xbfc3c7); return [x0 + 1.5, x1 - 1.5, z0 + 1.5, z1 - 1.5]; };

  // ---------- ordinary blocks: one tall tower, two halves or four smaller buildings ----------
  const waterTower = (x, y, z, solidIt = true) => {
    const wood = lam('wood', { color: 0x8a5a3a }), legM = lam('leg', { color: 0x3a3a3a });
    for (const [dx, dz] of [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]]) vbox(x + dx - 0.1, y, z + dz - 0.1, x + dx + 0.1, y + 3, z + dz + 0.1, 0x3a3a3a);
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 4, 16), wood); tank.position.set(x, y + 5, z); scene.add(tank);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(2.15, 1.5, 16), legM); cone.position.set(x, y + 7.75, z); scene.add(cone);
    if (solidIt) { S(x - 1.8, y + 3, z - 1.8, x + 1.8, y + 7, z + 1.8, 'A WATER TOWER', null); S(x - 1.1, y + 7, z - 1.1, x + 1.1, y + 8.2, z + 1.1, 'A WATER TOWER', null); S(x - 0.3, y + 8.2, z - 0.3, x + 0.3, y + 8.5, z + 0.3, 'A WATER TOWER', null); }
  };
  const roofJunk = (x0, x1, z0, z1, y) => { const n = 1 + Math.floor(rnd() * 3); for (let k = 0; k < n; k++) { const cx = x0 + 2 + rnd() * (x1 - x0 - 4), cz = z0 + 2 + rnd() * (z1 - z0 - 4); S(cx - 0.9, y, cz - 0.6, cx + 0.9, y + 1.1, cz + 0.6, 'A ROOFTOP FAN UNIT', 0x9aa0a6); } };
  const tower = (x0, x1, z0, z1, h, face) => {
    if (h > 70) {                                     // a setback: the top part steps in, like the old New York towers
      const s = h * 0.62; bld(x0, 0, z0, x1, s, z1, face);
      const i = 2.2; bld(x0 + i, s, z0 + i, x1 - i, h, z1 - i, face); roofJunk(x0 + i, x1 - i, z0 + i, z1 - i, h);
    } else { bld(x0, 0, z0, x1, h, z1, face); roofJunk(x0, x1, z0, z1, h); if (h < 45 && rnd() < 0.45 && x1 - x0 > 7) waterTower((x0 + x1) / 2, h, (z0 + z1) / 2); }
  };
  for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) {
    if (special.has(i + ',' + j)) continue;
    const [x0, x1, z0, z1] = side(i, j), F = () => FACADES[Math.floor(rnd() * FACADES.length)];
    const kind = rnd();
    if (kind < 0.3) tower(x0, x1, z0, z1, 60 + rnd() * 50, F());
    else if (kind < 0.65) { const xm = (x0 + x1) / 2; tower(x0, xm, z0, z1, 18 + rnd() * 55, F()); tower(xm, x1, z0, z1, 18 + rnd() * 55, F()); }
    else { const xm = (x0 + x1) / 2, zm = (z0 + z1) / 2; for (const [a, b, c, d] of [[x0, xm, z0, zm], [xm, x1, z0, zm], [x0, xm, zm, z1], [xm, x1, zm, z1]]) tower(a, b, c, d, 12 + rnd() * 38, F()); }
  }

  // ---------- THE PARK (blocks 1-2 x 1-2, with the avenue and street between them) and its pond ----------
  { const px0 = bx(1)[0], px1 = bx(2)[1], pz0 = bz(1)[0], pz1 = bz(2)[1];
    vbox(px0 - 0.5, 0, pz0 - 0.5, px1 + 0.5, 0.12, pz1 + 0.5, 0xbfc3c7);
    const t = grassTex.clone(); t.needsUpdate = true; t.repeat.set((px1 - px0) / 6, (pz1 - pz0) / 6);
    flat(px1 - px0, pz1 - pz0, (px0 + px1) / 2, 0.13, (pz0 + pz1) / 2, new THREE.MeshLambertMaterial({ map: t }));
    const pond = new THREE.Mesh(new THREE.CircleGeometry(9, 40), lam('water', { color: 0x3b7fb0 })); pond.rotation.x = -Math.PI / 2; pond.position.set(-32, 0.15, -495); scene.add(pond);
    const isl = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.8, 0.45, 24), lam('island', { color: 0x6f8f4a })); isl.position.set(-32, 0.2, -495); scene.add(isl);
    S(-34, 0, -497, -30, 0.42, -493, 'THE ISLAND', null);
    // paths
    vbox(px0, 0.13, -496, -41.5, 0.16, -494, 0xd8ccb0); vbox(-22.5, 0.13, -496, px1, 0.16, -494, 0xd8ccb0);
    vbox(-33, 0.13, pz0, -31, 0.16, -504.5, 0xd8ccb0); vbox(-33, 0.13, -485.5, -31, 0.16, pz1, 0xd8ccb0);
    // trees (not on the paths or in the pond)
    const trunkM = lam('trunk', { color: 0x6b4a2f }), leafM = [lam('leaf1', { color: 0x3f7f35 }), lam('leaf2', { color: 0x4d9440 }), lam('leaf3', { color: 0x356b2c })];
    const leafG = new THREE.SphereGeometry(2.3, 10, 8), trunkG = new THREE.CylinderGeometry(0.25, 0.35, 3.2, 8);
    let n = 0;
    for (let k = 0; k < 400 && n < 34; k++) {
      const x = px0 + 3 + rnd() * (px1 - px0 - 6), z = pz0 + 3 + rnd() * (pz1 - pz0 - 6);
      if (Math.hypot(x + 32, z + 495) < 13) continue;
      if (Math.abs(z + 495) < 3.5 || Math.abs(x + 32) < 3.5) continue;
      const tr = new THREE.Mesh(trunkG, trunkM); tr.position.set(x, 1.6, z); scene.add(tr);
      const lf = new THREE.Mesh(leafG, leafM[n % 3]); lf.position.set(x, 4.6, z); lf.scale.set(1, 0.9 + rnd() * 0.4, 1); scene.add(lf);
      S(x - 0.3, 0, z - 0.3, x + 0.3, 3.2, z + 0.3, 'A TREE', null); S(x - 1.7, 3.0, z - 1.7, x + 1.7, 6.4, z + 1.7, 'A TREE', null);
      n++;
    }
    labels.push({ name: 'park', text: 'THE PARK', x: -50, y: 0.2, z: -512 });
    labels.push({ name: 'pond', text: 'THE POND (with an island)', x: -32, y: 0.2, z: -486 });
  }

  // ---------- THE SPIRE TOWER (block 4,1): stepped, with a ledge at 100 m and a needle to 150 m ----------
  { side(4, 1); const deco = lam('deco', { map: winTex, color: 0xd8d2c4 });
    const tiers = [[39.5, 56.5, -518.5, -501.5, 0, 30], [41, 55, -517, -503, 30, 70], [43, 53, -515, -505, 70, 100], [45, 51, -513, -507, 100, 122]];
    for (const [x0, x1, z0, z1, y0, y1] of tiers) bld(x0, y0, z0, x1, y1, z1, deco, 'THE SPIRE TOWER');
    const nd = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.6, 28, 10), lam('steel', { color: 0xcfd5dc })); nd.position.set(48, 136, -510); scene.add(nd);
    S(47.4, 122, -510.6, 48.6, 150, -509.4, 'THE SPIRE', null);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff3030 })); tip.position.set(48, 150.2, -510); scene.add(tip);
    labels.push({ name: 'spire', text: 'SPIRE TOWER (150 m to the tip)', x: 48, y: 122, z: -501 });
    labels.push({ name: 'ledge', text: 'LEDGE at 100 m', x: 44, y: 100, z: -505 });
  }

  // ---------- THE BUILDING SITE (block 4,3): floors and columns, no walls yet, and a tower crane ----------
  { side(4, 3); const conc = lam('conc', { color: 0xa9a49a }), steel = lam('steelO', { color: 0xe07a1f });
    const fx0 = 39.5, fx1 = 56.5, fz0 = -458.5, fz1 = -441.5;
    for (let k = 1; k <= 15; k++) {                     // a slab every 4 m with a stair hole in one corner
      const y = 4 * k, hx0 = 52, hz0 = -446, ty = y - 0.3;
      for (const [a, b, c, d] of [[fx0, fx1, fz0, hz0], [fx0, hx0, hz0, fz1]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(b - a, 0.3, d - c), conc); m.position.set((a + b) / 2, ty + 0.15, (c + d) / 2); scene.add(m); S(a, ty, c, b, y, d, 'A CONCRETE FLOOR', null); }
    }
    for (const x of [39.75, 45.5, 51, 56.25]) for (const z of [-458.25, -452.5, -447, -441.75]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 60, 0.5), conc); m.position.set(x, 30, z); scene.add(m); S(x - 0.25, 0, z - 0.25, x + 0.25, 60, z + 0.25, 'A COLUMN', null);
    }
    // safety fence round the bottom
    for (const [a, b, c, d] of [[38.4, 57.6, -459.6, -459.4], [38.4, 57.6, -440.6, -440.4]]) S(a, 0, c, b, 2, d, 'THE SITE FENCE', 0xd9d9d9);
    // the crane: mast on the east side, jib out west over 7 AV, counter-jib east with its weight
    { const mast = new THREE.Mesh(new THREE.BoxGeometry(1.4, 72, 1.4), steel); mast.position.set(57.5, 36, -442.3); scene.add(mast); S(56.8, 0, -443, 58.2, 72, -441.6, 'THE CRANE', null);
      const jib = new THREE.Mesh(new THREE.BoxGeometry(32, 1.2, 1.0), steel); jib.position.set(46, 70.6, -442.3); scene.add(jib); S(30, 70, -442.8, 62, 71.2, -441.8, 'THE CRANE ARM', null);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), lam('cab', { color: 0xf2c200 })); cab.position.set(57.5, 73, -442.3); scene.add(cab); S(56.5, 72, -443.3, 58.5, 74, -441.3, 'THE CRANE CAB', null);
      const cw = new THREE.Mesh(new THREE.BoxGeometry(3, 2.4, 1.6), conc); cw.position.set(60.5, 69, -442.3); scene.add(cw); S(59, 67.8, -443.1, 62, 70.2, -441.5, 'THE COUNTERWEIGHT', null);
      vbox(39.97, 40, -442.33, 40.03, 70, -442.27, 0x222222); S(39.95, 40, -442.35, 40.05, 70, -442.25, 'THE CRANE CABLE', null);
      const hook = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.2, 0.8), lam('hook', { color: 0xf2c200 })); hook.position.set(40, 39.4, -442.3); scene.add(hook); S(39.6, 38.8, -442.7, 40.4, 40, -441.9, 'THE CRANE HOOK', null);
    }
    labels.push({ name: 'site', text: 'BUILDING SITE (no walls yet: fly in!)', x: 48, y: 60, z: -441 });
    labels.push({ name: 'crane', text: 'TOWER CRANE', x: 31, y: 71, z: -442 });
  }

  // ---------- THE SKY LOBBY (block 0,3): a 56 m tower with a 6 m open floor at 24 m you can fly straight through ----------
  { const [x0, x1, z0, z1] = side(0, 3), gl = FACADES[5]();
    bld(x0, 0, z0, x1, 24, z1, gl, 'THE SKY LOBBY TOWER'); bld(x0, 30, z0, x1, 56, z1, gl, 'THE SKY LOBBY TOWER');
    for (const [a, c] of [[x0, z0], [x1 - 2, z0], [x0, z1 - 2], [x1 - 2, z1 - 2]]) bld(a, 24, c, a + 2, 30, c + 2, FACADES[3](), 'A SKY LOBBY COLUMN');
    S(-80.6, 24, -450.6, -79.4, 24.3, -449.4, 'A PLANTER', 0x5a8a3a);
    labels.push({ name: 'lobby', text: 'SKY LOBBY (open floor: fly through!)', x: -80, y: 30, z: -441 });
  }

  // ---------- THE LIGHT WELL (block 1,4): a 40 m building with an 8 m square hole down the middle ----------
  { const [x0, x1, z0, z1] = side(1, 4), f = FACADES[0]();
    bld(x0, 0, z0, x1, 40, -424, f, 'THE LIGHT WELL BUILDING'); bld(x0, 0, -416, x1, 40, z1, f, 'THE LIGHT WELL BUILDING');
    bld(x0, 0, -424, -52, 40, -416, f, 'THE LIGHT WELL BUILDING'); bld(-44, 0, -424, x1, 40, -416, f, 'THE LIGHT WELL BUILDING');
    labels.push({ name: 'well', text: 'LIGHT WELL (a hole down the middle)', x: -48, y: 40, z: -420 });
  }

  // ---------- THE ALLEY (block 5,2): two tall buildings with a 2.5 m alley between them ----------
  { const [x0, x1, z0, z1] = side(5, 2);
    bld(x0, 0, z0, 78.75, 64, z1, FACADES[4]()); bld(81.25, 0, z0, x1, 72, z1, FACADES[1]());
    S(79.2, 0, -476, 80.6, 1.3, -474.8, 'A DUMPSTER', 0x2f6f3f);
    labels.push({ name: 'alley', text: 'THE ALLEY (2.5 m wide)', x: 80, y: 6, z: -488.5 });
  }

  // ---------- THE HELIPAD BUILDING (block 3,0) ----------
  { const [x0, x1, z0, z1] = side(3, 0); bld(x0, 0, z0, x1, HELIPAD.y, z1, FACADES[2]());
    const pad = new THREE.Mesh(new THREE.CircleGeometry(4, 32), new THREE.MeshBasicMaterial({ color: 0x23272e })); pad.rotation.x = -Math.PI / 2; pad.position.set(HELIPAD.x, HELIPAD.y + 0.02, HELIPAD.z); scene.add(pad);
    const ring = new THREE.Mesh(new THREE.RingGeometry(3.4, 3.8, 40), new THREE.MeshBasicMaterial({ color: 0xffd400 })); ring.rotation.x = -Math.PI / 2; ring.position.set(HELIPAD.x, HELIPAD.y + 0.03, HELIPAD.z); scene.add(ring);
    const tex = canvasTex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = '900 100px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H', 64, 70); });
    const hm = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ map: tex, transparent: true })); hm.rotation.x = -Math.PI / 2; hm.position.set(HELIPAD.x, HELIPAD.y + 0.04, HELIPAD.z); scene.add(hm);
    labels.push({ name: 'heli', text: 'ROOFTOP HELIPAD (45 m)', x: HELIPAD.x, y: HELIPAD.y, z: HELIPAD.z + 5 });
  }

  // ---------- the water tower with the treasure on top (block 0,1) ----------
  { const [x0, x1, z0, z1] = side(0, 1); bld(x0, 0, z0, x1, 30, z1, FACADES[0]()); waterTower(-80, 30, -510);
    labels.push({ name: 'water', text: 'ROOFTOP WATER TOWER', x: -80, y: 39, z: -507 }); }

  // ---------- THE BRIGHT CROSSROADS (8 AV and W 43 ST): billboards on the four corner blocks ----------
  { const corners = [[2, 3, 46, FACADES[4]()], [3, 3, 52, FACADES[5]()], [2, 4, 38, FACADES[2]()], [3, 4, 40, FACADES[4]()]];
    for (const [i, j, h, f] of corners) { const [x0, x1, z0, z1] = side(i, j); bld(x0, 0, z0, x1, h, z1, f); roofJunk(x0, x1, z0, z1, h); }
    const ad = (words, bg, fg) => canvasTex(512, 256, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, bg[0]); gr.addColorStop(1, bg[1]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 96px system-ui, sans-serif'; g.fillText(words[0], w / 2, h * 0.38);
      g.font = '800 44px system-ui, sans-serif'; g.fillText(words[1], w / 2, h * 0.75);
    });
    // a billboard on a building face: plane, frame, and a catwalk along the bottom. face: 'W' / 'E' (on x) or 'N' / 'S' (on z)
    const board = (cx, cz, face, y0, y1, w, tex) => {
      const m = new THREE.MeshBasicMaterial({ map: tex }), h = y1 - y0, p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
      const ry = face === 'W' ? -Math.PI / 2 : face === 'E' ? Math.PI / 2 : face === 'N' ? Math.PI : 0;
      p.position.set(cx, (y0 + y1) / 2, cz); p.rotation.y = ry; scene.add(p);
      const back = new THREE.Mesh(new THREE.PlaneGeometry(w, h), lam('bback', { color: 0x30343a })); back.position.copy(p.position); back.rotation.y = ry + Math.PI; scene.add(back);
      const alongZ = face === 'W' || face === 'E', o = face === 'W' || face === 'N' ? 1 : -1;
      if (alongZ) { S(cx - 0.05, y0, cz - w / 2, cx + 0.05, y1, cz + w / 2, 'A BILLBOARD', null); S(Math.min(cx, cx + 1.5 * o), y0 - 0.4, cz - w / 2, Math.max(cx, cx + 1.5 * o), y0 - 0.2, cz + w / 2, 'THE BILLBOARD CATWALK', 0x55595f); }
      else { S(cx - w / 2, y0, cz - 0.05, cx + w / 2, y1, cz + 0.05, 'A BILLBOARD', null); S(cx - w / 2, y0 - 0.4, Math.min(cz, cz + 1.5 * o), cx + w / 2, y0 - 0.2, Math.max(cz, cz + 1.5 * o), 'THE BILLBOARD CATWALK', 0x55595f); }
    };
    board(6, -421, 'W', 10.4, 18, 14, ad(['FLY SAFE', 'keep it in sight'], ['#ff2d6f', '#ff9a3c'], '#ffffff'));
    board(-6, -421, 'E', 12, 22, 14, ad(['PIZZA', 'hot slices all night'], ['#ffd400', '#ff6a00'], '#7a1600'));
    board(6, -452, 'W', 14, 24, 14, ad(['SKY LANES', 'flying cars only'], ['#00c2ff', '#2060ff'], '#ffffff'));
    board(-6, -452, 'E', 9, 17, 14, ad(['BAGELS', 'since 1922'], ['#20c040', '#0b6b2a'], '#ffffff'));
    board(16, -440, 'S', 20, 30, 15, ad(['THE BIG SHOW', 'tonight 8 pm'], ['#9030e0', '#e02080'], '#ffffff'));
    board(-16, -430, 'N', 16, 24, 15, ad(['DRONE RACE', 'this weekend'], ['#111111', '#e02020'], '#ffd400'));
    labels.push({ name: 'boards', text: 'THE BRIGHT CROSSROADS (billboards)', x: 0, y: 26, z: -435 });
  }

  // ---------- THE ELEVATED TRAIN along W 46 ST ----------
  { const z = STR[1], dy = 7, steel = lam('railS', { color: 0x4a5560 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(CITY.x1 - CITY.x0 + 40, 0.6, 6), steel); deck.position.set(0, dy + 0.3, z); scene.add(deck);
    S(CITY.x0 - 20, dy, z - 3, CITY.x1 + 20, dy + 0.6, z + 3, 'THE ELEVATED TRAIN TRACK', null);
    vbox(CITY.x0 - 20, dy + 0.6, z - 1.6, CITY.x1 + 20, dy + 0.75, z - 1.4, 0x9aa0a6); vbox(CITY.x0 - 20, dy + 0.6, z + 1.4, CITY.x1 + 20, dy + 0.75, z + 1.6, 0x9aa0a6);
    for (let x = CITY.x0 + 6; x < CITY.x1; x += 16) {
      if (AVE.some(a => Math.abs(a - x) < 7)) continue;
      for (const zz of [z - 2.6, z + 2.6]) S(x - 0.3, 0, zz - 0.3, x + 0.3, dy, zz + 0.3, 'A TRAIN TRACK POST', 0x3d4650);
    }
    const carM = lam('trainC', { color: 0xc9ced4 }), winM = lam('trainW', { color: 0x2c3a4a });
    for (let k = 0; k < 3; k++) { const x0 = 18 + k * 15.5, x1 = x0 + 15;
      S(x0, dy + 0.75, z - 1.5, x1, dy + 4.2, z + 1.5, 'THE TRAIN', null);
      const c = new THREE.Mesh(new THREE.BoxGeometry(15, 3.45, 3), carM); c.position.set((x0 + x1) / 2, dy + 2.48, z); scene.add(c);
      for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(13, 1), winM); w.position.set((x0 + x1) / 2, dy + 3, z + s * 1.51); w.rotation.y = s > 0 ? 0 : Math.PI; scene.add(w); }
    }
    labels.push({ name: 'train', text: 'ELEVATED TRAIN (7 m up)', x: -60, y: dy + 0.6, z });
  }

  // ---------- parked yellow taxis along the curbs ----------
  { const taxiM = lam('taxi', { color: 0xf5c400 }), glassM = lam('taxiG', { color: 0x26323e });
    const taxi = (x, z, alongX) => {
      const L2 = 2.2, W2 = 0.9;
      const a = alongX ? [x - L2, z - W2, x + L2, z + W2] : [x - W2, z - L2, x + W2, z + L2];
      S(a[0], 0, a[1], a[2], 1.45, a[3], 'A PARKED TAXI', null);
      const b = new THREE.Mesh(new THREE.BoxGeometry(a[2] - a[0], 0.8, a[3] - a[1]), taxiM); b.position.set(x, 0.55, z); scene.add(b);
      const c = new THREE.Mesh(new THREE.BoxGeometry((a[2] - a[0]) * (alongX ? 0.5 : 0.9), 0.55, (a[3] - a[1]) * (alongX ? 0.9 : 0.5)), glassM); c.position.set(x, 1.2, z); scene.add(c);
    };
    for (let k = 0; k < 22; k++) {
      if (rnd() < 0.5) { const z = STR[Math.floor(rnd() * 6)], x = CITY.x0 + 12 + rnd() * (CITY.x1 - CITY.x0 - 24);
        if (AVE.some(a => Math.abs(a - x) < 9) || z === STR[1] && Math.abs(x + 80) < 6 || z === STR[2] && x > -62 && x < -2) continue; taxi(x, z + (rnd() < 0.5 ? -3.8 : 3.8), true); }
      else { const x = AVE[Math.floor(rnd() * 7)], z = CITY.z0 + 12 + rnd() * (CITY.z1 - CITY.z0 - 24);
        if (STR.some(s => Math.abs(s - z) < 9) || (x === 0 && z > -416)) continue; if (x === -32 && z > -520 && z < -470) continue; taxi(x + (rnd() < 0.5 ? -4.3 : 4.3), z, false); }
    }
  }

  // ---------- street name signs at the crossings ----------
  for (let a = 0; a < 7; a++) for (let s = 0; s < 6; s++) {
    const x = AVE[a] + 7.2, z = STR[s] + 6.2;
    if (a === 2 && (s === 2)) continue;              // inside the park
    S(x - 0.06, 0, z - 0.06, x + 0.06, 3.6, z + 0.06, 'A SIGN POST', 0x2f4a3a);
    sign(AV_NAMES[a], x, 3.35, z + 0.75, Math.PI / 2, 1.5, 0.3, '#14532d', '#ffffff', 0.7);
    sign(ST_NAMES[s], x + 0.75, 3.0, z, 0, 1.5, 0.3, '#14532d', '#ffffff', 0.7);
  }

  // ---------- ceiling and the edge of the map ----------
  solid(CITY.x0 - 40, CITY.ceil, CITY.z0 - 40, CITY.x1 + 40, CITY.ceil + 1, CITY.z1 + 40, 'THE 160 m CITY CEILING', null);
  for (const b of [[CITY.x0 - 31, CITY.z0 - 31, CITY.x0 - 30, CITY.z1 + 31], [CITY.x1 + 30, CITY.z0 - 31, CITY.x1 + 31, CITY.z1 + 31],
    [CITY.x0 - 31, CITY.z0 - 31, CITY.x1 + 31, CITY.z0 - 30], [CITY.x0 - 31, CITY.z1 + 30, CITY.x1 + 31, CITY.z1 + 31]]) solid(b[0], 0, b[1], b[2], CITY.ceil, b[3], 'THE EDGE OF THE CITY MAP', null);
  labels.push({ name: 'cityE', text: 'CITY EDGE (the map ends here)', x: CITY.x1 + 30, y: 5, z: -480 });

  return {
    group: scene,
    floorAt(x, z, y) {
      if (x < CITY.x0 - 32 || x > CITY.x1 + 32 || z < CITY.z0 - 32 || z > CITY.z1 + 32) return 0;
      let best = 0;
      for (const r of roofs) if (x > r[0] && x < r[3] && z > r[2] && z < r[5] && r[4] <= y + 0.05 && r[4] > best) best = r[4];
      return best;
    },
  };
}

// ==================== FLYING CARS ====================
// A lane: { ax: 'x' | 'z' (the way it runs), a: the other coordinate, y, dir: +1 / -1, from, to, speed (m/s), gap (m), seed }
// Cars are 4.2 m long, 1.9 m wide, 1.1 m tall. They loop round from one end of the lane to the other.
const CAR_COLS = [0xe02020, 0x2060ff, 0xf5c400, 0x20c040, 0xf2f2f2, 0x9030e0, 0xff6a00, 0x22252b, 0x00b8d9];
export function makeTraffic(THREE, parent, lanes) {
  const bodyG = new THREE.BoxGeometry(1.9, 0.7, 4.2), cabG = new THREE.BoxGeometry(1.6, 0.55, 2.0), finG = new THREE.BoxGeometry(0.12, 0.5, 0.9);
  const headG = new THREE.BoxGeometry(1.5, 0.16, 0.05), podG = new THREE.CylinderGeometry(0.42, 0.42, 0.22, 12);
  const glassM = new THREE.MeshLambertMaterial({ color: 0x1d2a38 }), headM = new THREE.MeshBasicMaterial({ color: 0xffffff }), tailM = new THREE.MeshBasicMaterial({ color: 0xff2020 });
  const glowM = new THREE.MeshBasicMaterial({ color: 0x5fe8ff }), bodyM = {};
  const cars = [];
  for (const ln of lanes) {
    let s = ln.seed || 99; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const len = ln.to - ln.from, n = Math.max(1, Math.floor(len / ln.gap));
    for (let k = 0; k < n; k++) {
      const g = new THREE.Group(), col = CAR_COLS[Math.floor(r() * CAR_COLS.length)];
      const bm = bodyM[col] || (bodyM[col] = new THREE.MeshLambertMaterial({ color: col }));
      const b = new THREE.Mesh(bodyG, bm); g.add(b);
      const c = new THREE.Mesh(cabG, glassM); c.position.set(0, 0.55, 0.2); g.add(c);
      const f = new THREE.Mesh(finG, bm); f.position.set(0, 0.55, 1.7); g.add(f);
      const h = new THREE.Mesh(headG, headM); h.position.set(0, 0.05, -2.13); g.add(h);
      const t = new THREE.Mesh(headG, tailM); t.position.set(0, 0.05, 2.13); g.add(t);
      for (const [px, pz] of [[-0.95, -1.4], [0.95, -1.4], [-0.95, 1.4], [0.95, 1.4]]) { const p = new THREE.Mesh(podG, glowM); p.position.set(px, -0.4, pz); g.add(p); }
      const yaw = ln.ax === 'x' ? (ln.dir > 0 ? -Math.PI / 2 : Math.PI / 2) : (ln.dir > 0 ? Math.PI : 0);
      g.rotation.y = yaw; parent.add(g);
      cars.push({ g, ln, p: ln.from + (k + 0.15 + r() * 0.6) * (len / n), bob: r() * 6 });
    }
  }
  const place = (c) => { const y = c.ln.y + Math.sin(c.bob) * 0.08; if (c.ln.ax === 'x') c.g.position.set(c.p, y, c.ln.a); else c.g.position.set(c.ln.a, y, c.p); };
  cars.forEach(place);
  return {
    cars,
    update(dt) {
      for (const c of cars) {
        const ln = c.ln, len = ln.to - ln.from;
        c.p += ln.dir * ln.speed * dt; c.bob += dt * 2;
        if (c.p > ln.to) c.p -= len; if (c.p < ln.from) c.p += len;
        place(c);
      }
    },
    // the car the drone at (x, y, z) is touching (radius r), or null
    hit(x, y, z, r = 0.2) {
      for (const c of cars) {
        const p = c.g.position, ln = c.ln;
        const hl = ln.ax === 'x' ? [2.1, 0.95] : [0.95, 2.1];
        if (Math.abs(x - p.x) < hl[0] + r && Math.abs(z - p.z) < hl[1] + r && y > p.y - 0.6 - r && y < p.y + 0.85 + r) return c;
      }
      return null;
    },
    // the closest car's distance (for the WHOOSH)
    nearest(x, y, z) { let best = 1e9; for (const c of cars) { const p = c.g.position; const d = Math.hypot(x - p.x, y - p.y, z - p.z); if (d < best) best = d; } return best; },
  };
}

// ==================== A TREASURE CHEST ====================
export function makeChest(THREE) {
  const g = new THREE.Group();
  const wood = new THREE.MeshLambertMaterial({ color: 0x8a4b1f }), gold = new THREE.MeshLambertMaterial({ color: 0xffc83d, emissive: 0x6a4a00 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.26, 0.36), wood); base.position.y = 0; g.add(base);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.55, 12, 1, false, 0, Math.PI), wood); lid.rotation.z = Math.PI / 2; lid.position.y = 0.13; g.add(lid);
  for (const x of [-0.2, 0.2]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.3, 0.38), gold); b.position.set(x, 0.05, 0); g.add(b); }
  const lock = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.04), gold); lock.position.set(0, 0.1, 0.19); g.add(lock);
  const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'); const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,230,120,1)'); gr.addColorStop(1, 'rgba(255,230,120,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, opacity: 0.8 })); sp.scale.set(1.3, 1.3, 1); sp.position.y = 0.1; g.add(sp);
  g.userData.sp = sp;
  return g;
}

// ==================== THE RUNAWAY DELIVERY DRONE (for the chase) ====================
export function makeRunaway(THREE) {
  const g = new THREE.Group(), o = new THREE.MeshLambertMaterial({ color: 0xff6a00 }), k = new THREE.MeshLambertMaterial({ color: 0x22252b });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.3, 0.7), o); g.add(body);
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.35, 0.45), new THREE.MeshLambertMaterial({ color: 0xc8a36a })); box.position.y = -0.33; g.add(box);
  for (const [x, z] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) {
    const a = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.08), k); a.position.set(x / 2, 0, z / 2); a.scale.set(1, 1, 1); g.add(a);
    const d = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.02, 16), new THREE.MeshBasicMaterial({ color: 0x111111, transparent: true, opacity: 0.35 })); d.position.set(x, 0.1, z); g.add(d);
  }
  const bl = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2020 })); bl.position.y = 0.22; g.add(bl); g.userData.blink = bl;
  return g;
}
