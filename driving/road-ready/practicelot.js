// ==========================================================
//  ROAD READY - PRACTICE LOT - V1
//  (P7e) A huge empty PRACTICE LOT far south of the town (z 470 to 665, out of
//  sight in the fog): no other cars, no people. Painted stall lines show where
//  cars COULD be parked: driving over one is a soft warning only ("Stay out of
//  the stalls: a car could be parked there"), no point lost.
//  Two modes:
//   'drive' = PYLON DRILLS, in order: lane-keeping corridor, slalom, figure 8,
//             stop box. A green ring shows where to go next.
//   'park'  = PARKING SKILLS (hard level), one drill at a time with a green
//             target: (a) forward into a perpendicular stall, (b) reverse into
//             a perpendicular stall, (c) angle parking, (d) parallel parking
//             between two cone cars. GPS-style steps on the dash. Success =
//             stopped, all four corners inside the target, within 10 degrees
//             of straight, not on a line (parallel: within 45 cm of the curb),
//             in Park (manual: Neutral). Time and touches are shown.
//  Hitting a pylon knocks it over and is a MISTAKE: it goes through the
//  normal fail() / mistake path in sim.js, ONCE per pylon. So do touching a
//  cone car and running onto a curb (once each time it starts).
//  Steps are based on the MPI Driver's Handbook (Manitoba):
//   https://apps.mpi.mb.ca/comms/drivershandbook/angle-parking.html
//   https://apps.mpi.mb.ca/comms/drivershandbook/reverse-angle-parking.html
//   https://apps.mpi.mb.ca/comms/drivershandbook/parallel-parking.html
//   https://apps.mpi.mb.ca/comms/drivershandbook/parking-pointers.html
//  (The handbook has no separate perpendicular-stall page: drills (a) and (b)
//  use its angle and reverse-angle steps with a 90 degree stall.)
//  sim.js calls makePracticeLot(api) once, and from then on:
//   PL.step(dt) every sim step while PL.active, PL.hud() after hud(),
//   PL.reset() / PL.stop() from reset(). window.RR_PRACTICE = PL (tests, menus).
//  Offer button: when a drive ends with 5 or more mistakes, the fail / done
//  card gets a "Practise in the training lot" button. A points / mistakes
//  card can call RR_PRACTICE.offer(cardElement, mistakes, force) itself.
//  Units: metres, seconds. x = east, z = south, y = up (same as sim.js).
// ==========================================================
import * as THREE from 'three';

export const MPI = {
  angle: 'https://apps.mpi.mb.ca/comms/drivershandbook/angle-parking.html',
  reverse: 'https://apps.mpi.mb.ca/comms/drivershandbook/reverse-angle-parking.html',
  parallel: 'https://apps.mpi.mb.ca/comms/drivershandbook/parallel-parking.html',
  pointers: 'https://apps.mpi.mb.ca/comms/drivershandbook/parking-pointers.html',
};

export function makePracticeLot(api) {
  const { scene, P } = api;
  const $ = (id) => document.getElementById(id);
  const LOTB = { x0: -165, x1: 165, z0: 470, z1: 665 };     // the pavement; curbs all round
  const LIMIT = 20, ALIGN = 10, CONE_R = 0.18, LINE_HW = 0.06;
  const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const deg = (r) => r * 180 / Math.PI;
  const mat = (c, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.85, side: THREE.DoubleSide }, extra));
  const root = new THREE.Group(); root.name = 'practiceLot'; scene.add(root);
  function box(w, h, d, x, y, z, m, parent = root) {
    const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); parent.add(o); return o;
  }
  function flat(points, y, m, parent = root) {          // a flat painted shape on the ground from [x, z] corners
    const sh = new THREE.Shape(points.map(([x, z]) => new THREE.Vector2(x, -z)));
    const o = new THREE.Mesh(new THREE.ShapeGeometry(sh), m);
    o.rotation.x = -Math.PI / 2; o.position.y = y; parent.add(o); return o;
  }

  // ---------- ground, pavement, curbs, a sign ----------
  const apron = new THREE.Mesh(new THREE.PlaneGeometry(800, 600), mat(0x5f8f45));
  apron.rotation.x = -Math.PI / 2; apron.position.set(0, -0.02, 560); root.add(apron);
  const cx0 = (LOTB.x0 + LOTB.x1) / 2, cz0 = (LOTB.z0 + LOTB.z1) / 2, LW = LOTB.x1 - LOTB.x0, LD = LOTB.z1 - LOTB.z0;
  box(LW, 0.02, LD, cx0, 0.01, cz0, mat(0x44464b));
  const curbM = mat(0xd6d3c8), walkM = mat(0xb9b7ae);
  box(LW + 0.6, 0.15, 0.3, cx0, 0.075, LOTB.z0 - 0.15, curbM); box(LW + 0.6, 0.15, 0.3, cx0, 0.075, LOTB.z1 + 0.15, curbM);
  box(0.3, 0.15, LD, LOTB.x0 - 0.15, 0.075, cz0, curbM); box(0.3, 0.15, LD, LOTB.x1 + 0.15, 0.075, cz0, curbM);
  box(LW + 0.6, 0.14, 6, cx0, 0.07, LOTB.z0 - 3.3, walkM);           // sidewalk along the north curb
  {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#1f4e79'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(8, 8, 496, 240);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = 'bold 72px Arial'; g.fillText('PRACTICE LOT', 256, 100);
    g.font = 'bold 40px Arial'; g.fillText('MAX 20 km/h  ·  NO CARS', 256, 175);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const sg = new THREE.Group(); sg.position.set(-158, 0, 592); sg.rotation.y = -Math.PI / 2; root.add(sg);
    box(0.1, 3.2, 0.1, -1.4, 1.6, -0.06, mat(0x8a8f96), sg); box(0.1, 3.2, 0.1, 1.4, 1.6, -0.06, mat(0x8a8f96), sg);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.7), new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide }));
    pl.position.set(0, 3.1, 0); sg.add(pl);
  }

  // ---------- painted stall lines (one mesh) ----------
  const LINES = [];            // { a: [x, z], b: [x, z], mx, mz, len }
  const addLine = (a, b) => LINES.push({ a, b, mx: (a[0] + b[0]) / 2, mz: (a[1] + b[1]) / 2, len: Math.hypot(b[0] - a[0], b[1] - a[1]) });
  const STALLS = [];           // targets: { id, poly: [[x,z] x4], into: [dx,dz], c: [x,z], lines: [index...] }
  const SW = 3.0, SD = 6.0;    // stall width and depth
  // perpendicular row: lines at x = x0 + SW k from zOpen to zBack; into = the way you drive in (forward)
  function perpRow(name, x0, n, zOpen, zBack) {
    const first = LINES.length;
    for (let k = 0; k <= n; k++) addLine([x0 + SW * k, zOpen], [x0 + SW * k, zBack]);
    const into = [0, Math.sign(zBack - zOpen)];
    for (let k = 0; k < n; k++) {
      const xa = x0 + SW * k, xb = xa + SW;
      STALLS.push({ id: name + k, poly: [[xa, zOpen], [xb, zOpen], [xb, zBack], [xa, zBack]], into, c: [(xa + xb) / 2, (zOpen + zBack) / 2], lines: [first + k, first + k + 1] });
    }
  }
  perpRow('N1-', -150, 40, 476, 470);      // north row against the curb (aisle 1 is z 476 to 483)
  perpRow('S1-', -150, 40, 483, 489);      // south side of aisle 1 ...
  perpRow('N2-', -150, 40, 495, 489);      // ... back to back with the north side of aisle 2
  addLine([-150, 489], [-30, 489]);        // the line between the back-to-back rows
  // angled row (60 degrees) on the south side of aisle 2: drive east, turn right into it
  const ANG = 60 * Math.PI / 180, AX = [Math.cos(ANG), Math.sin(ANG)], ASTEP = SW / Math.sin(ANG), ALEN = 6.5;
  {
    const first = LINES.length, n = 34, z0 = 502, x0 = -150;
    for (let k = 0; k <= n; k++) { const x = x0 + ASTEP * k; addLine([x, z0], [x + AX[0] * ALEN, z0 + AX[1] * ALEN]); }
    addLine([x0 + AX[0] * ALEN, z0 + AX[1] * ALEN], [x0 + ASTEP * n + AX[0] * ALEN, z0 + AX[1] * ALEN]);
    for (let k = 0; k < n; k++) {
      const xa = x0 + ASTEP * k, xb = xa + ASTEP, e = [AX[0] * ALEN, AX[1] * ALEN];
      const poly = [[xa, z0], [xb, z0], [xb + e[0], z0 + e[1]], [xa + e[0], z0 + e[1]]];
      STALLS.push({ id: 'A-' + k, poly, into: AX, c: [(xa + xb) / 2 + e[0] / 2, z0 + e[1] / 2], lines: [first + k, first + k + 1] });
    }
  }
  perpRow('M-', -150, 68, 607, 613);       // a row right beside the corridor and slalom: lines where cars could be
  perpRow('S2-', -150, 100, 659, 665);     // along the south curb
  const lineMesh = (() => {
    const pos = [];
    for (const L of LINES) {
      const dx = (L.b[0] - L.a[0]) / L.len, dz = (L.b[1] - L.a[1]) / L.len, nx = -dz * LINE_HW * 2, nz = dx * LINE_HW * 2;
      const q = [[L.a[0] - nx / 2, L.a[1] - nz / 2], [L.a[0] + nx / 2, L.a[1] + nz / 2], [L.b[0] + nx / 2, L.b[1] + nz / 2], [L.b[0] - nx / 2, L.b[1] - nz / 2]];
      for (const i of [0, 1, 2, 0, 2, 3]) pos.push(q[i][0], 0.03, q[i][1]);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat(0xeeeeee)); root.add(m); return m;
  })();
  void lineMesh;
  // LOT-PAINT (Rory, Dec 17, 2026: "more markings on the parking lot ... it's gray everywhere"): yellow dashed aisle
  // centre lines, white driving arrows, edge lines along the pylon lane and slalom, and a blinking START arrow.
  const yelM = mat(0xf2c200), whM = mat(0xf4f4f4), startM = mat(0xffd21a, { emissive: 0x806800 });
  const strip = (a, b, w, m, y = 0.032) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L, nx = -dz * w / 2, nz = dx * w / 2;
    return flat([[a[0] + nx, a[1] + nz], [b[0] + nx, b[1] + nz], [b[0] - nx, b[1] - nz], [a[0] - nx, a[1] - nz]], y, m); };
  const dashed = (a, b, m, on = 3, off = 3, w = 0.14) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    for (let s0 = 0; s0 < L; s0 += on + off) { const t0 = s0 / L, t1 = Math.min(L, s0 + on) / L;
      strip([a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0], [a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1], w, m); } };
  const paintArrow = (x, z, ang, m, size = 1) => flat([[0, -0.3], [2.2, -0.3], [2.2, -0.8], [3.6, 0], [2.2, 0.8], [2.2, 0.3], [0, 0.3]]
    .map(([u, v]) => [x + (u * Math.cos(ang) - v * Math.sin(ang)) * size, z + (u * Math.sin(ang) + v * Math.cos(ang)) * size]), 0.034, m);
  dashed([-150, 479.5], [-30, 479.5], yelM);                       // aisle 1 centre line
  dashed([-150, 498.5], [-30, 498.5], yelM);                       // aisle 2 centre line
  for (let x = -140; x <= -40; x += 25) { paintArrow(x, 481.2, 0, whM); paintArrow(x + 3.6, 477.8, Math.PI, whM); paintArrow(x, 500.2, 0, whM); paintArrow(x + 3.6, 496.8, Math.PI, whM); }
  strip([-152, 597.3], [-56, 597.3], 0.14, whM); strip([-152, 602.7], [-56, 602.7], 0.14, whM);   // pylon lane edges
  dashed([-50, 600], [70, 600], yelM, 2, 4);                       // slalom: the line the pylons sit on
  for (let x = -120; x <= -70; x += 25) paintArrow(x, 600, 0, whM, 0.8);
  const startArrow = paintArrow(-148.5, 600, 0, startM, 1.6);       // big blinking START arrow into the pylon lane


  // ---------- pylons ----------
  const coneM = mat(0xff6a00, { roughness: 0.6 }), bandM = mat(0xffffff, { roughness: 0.4 }), baseM = mat(0x222222);
  const coneGeo = new THREE.ConeGeometry(CONE_R, 0.7, 14), bandGeo = new THREE.CylinderGeometry(0.105, 0.125, 0.1, 14);
  const CONES = [];
  function cone(x, z, tag = '') {
    const g = new THREE.Group();
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.42), baseM); b.position.y = 0.02; g.add(b);
    const c = new THREE.Mesh(coneGeo, coneM); c.position.y = 0.39; g.add(c);
    const w = new THREE.Mesh(bandGeo, bandM); w.position.y = 0.44; g.add(w);
    g.position.set(x, 0, z); root.add(g);
    const k = { x, z, x0: x, z0: z, down: false, mesh: g, tag };
    CONES.push(k); return k;
  }
  // lane-keeping corridor: two lines of pylons 3.4 m apart, x -140 to -60, on z = 600
  for (let x = -140; x <= -60; x += 5) { cone(x, 598.3, 'corridor'); cone(x, 601.7, 'corridor'); }
  // slalom
  const SLALOM = [-40, -20, 0, 20, 40, 60];   // SLALOM-WIDE (Rory, Dec 17, 2026: "a little too close together"): 20 m apart, was 15
  for (const x of SLALOM) cone(x, 600, 'slalom');
  // figure 8: two islands of pylons
  const F8 = { c1: [95, 630], c2: [115, 630], r: 10 };
  for (const c of [F8.c1, F8.c2]) { cone(c[0], c[1], 'f8'); for (let k = 0; k < 6; k++) cone(c[0] + 3 * Math.cos(k * Math.PI / 3), c[1] + 3 * Math.sin(k * Math.PI / 3), 'f8'); }
  // stop box: painted box x 139 to 145 on z 620, stop line at x = 145, pylons at the corners
  const SBOX = { x0: 139, x1: 145, z: 620, hw: 1.7 };
  {
    const wM = mat(0xf2f2f2);
    box(SBOX.x1 - SBOX.x0, 0.02, 0.15, (SBOX.x0 + SBOX.x1) / 2, 0.032, SBOX.z - SBOX.hw, wM);
    box(SBOX.x1 - SBOX.x0, 0.02, 0.15, (SBOX.x0 + SBOX.x1) / 2, 0.032, SBOX.z + SBOX.hw, wM);
    box(0.5, 0.02, SBOX.hw * 2, SBOX.x1, 0.033, SBOX.z, wM);                     // the stop line
    for (const x of [SBOX.x0 - 0.4, SBOX.x1 + 0.6]) for (const s of [-1, 1]) cone(x, SBOX.z + s * (SBOX.hw + 0.5), 'stopbox');
  }
  // parallel parking: cone cars ("virtual cars") along the north curb, traffic going WEST (the curb is on your right)
  const PAR = { x0: 60, x1: 67.5, z0: 470, z1: 472.4, B: 59.6 };    // target space (7.5 m: room for learners); B's back bumper at x = 59.6
  const VCARS = [];
  {
    const ghostM = new THREE.MeshStandardMaterial({ color: 0x9fc3ff, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
    const yM = mat(0xf2c230);
    for (const [xa, name] of [[30, ''], [42, ''], [55, 'B'], [67.9, 'C'], [80.5, ''], [92.5, '']]) {
      const v = { x0: xa, x1: xa + 4.6, z0: 470.3, z1: 472.1, name };
      VCARS.push(v);
      const mx = (v.x0 + v.x1) / 2, mz = (v.z0 + v.z1) / 2;
      box(4.6, 0.02, 0.1, mx, 0.031, v.z0, yM); box(4.6, 0.02, 0.1, mx, 0.031, v.z1, yM);
      box(0.1, 0.02, 1.8, v.x0, 0.031, mz, yM); box(0.1, 0.02, 1.8, v.x1, 0.031, mz, yM);
      box(4.4, 1.3, 1.7, mx, 0.7, mz, ghostM);
      for (const x of [v.x0 - 0.15, v.x1 + 0.15]) for (const z of [470.5, 471.9]) cone(x, z, 'vcar');
    }
  }

  // ---------- markers: next gate ring, target highlight, floating arrow ----------
  const greenM = new THREE.MeshBasicMaterial({ color: 0x3dff6a, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.6, 3.2, 40), greenM);
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05; ring.visible = false; root.add(ring);
  const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.4, 4), new THREE.MeshBasicMaterial({ color: 0x3dff6a }));
  arrow.rotation.x = Math.PI; arrow.visible = false; root.add(arrow);
  const fillM = new THREE.MeshBasicMaterial({ color: 0x3dff6a, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide });
  let targetFill = null;
  function showTarget(poly) {
    if (targetFill) { root.remove(targetFill); targetFill.geometry.dispose(); targetFill = null; }
    if (poly) targetFill = flat(poly, 0.036, fillM);
  }

  // ---------- drills ----------
  const GATE_R = 3.3;
  const f8 = (c, a) => [c[0] + F8.r * Math.cos(a), c[1] + F8.r * Math.sin(a)];
  const X8 = [105, 630];
  const DRIVE = [
    { name: 'Lane keeping', start: { x: -152, z: 600, h: Math.PI / 2 },
      gates: [[-135, 600], [-100, 600], [-56, 600]].map(p => ({ p, t: 'Lane keeping: drive between the two lines of pylons. Keep the car in the middle.' })) },
    { name: 'Slalom', gates: SLALOM.map((x, i) => ({ p: [x, 600 + (i % 2 ? 3.2 : -3.2)], t: 'Slalom: pass this pylon with it on your ' + (i % 2 ? 'LEFT' : 'RIGHT') + '. Steer smoothly, slow and steady.' }))
      .concat([{ p: [75, 600], t: 'Slalom done. Straighten up.' }]) },
    { name: 'Figure 8', gates: [
      [f8(F8.c1, -Math.PI / 2), 'Figure 8: go to the top of the left circle of pylons.'],
      [X8, 'Curve right around the left circle, to the middle.'],
      [f8(F8.c2, Math.PI / 2), 'Cross over: now go LEFT around the right circle.'],
      [f8(F8.c2, 0), 'Keep turning left around the right circle.'],
      [f8(F8.c2, -Math.PI / 2), 'Keep turning left around the right circle.'],
      [X8, 'Back to the middle.'],
      [f8(F8.c1, Math.PI / 2), 'Cross over: now go RIGHT around the left circle.'],
      [f8(F8.c1, Math.PI), 'Keep turning right around the left circle.'],
      [f8(F8.c1, -Math.PI / 2), 'Finish the figure 8 at the top of the left circle.'],
    ].map(([p, t]) => ({ p, t })) },
    { name: 'Stop box', gates: [{ p: [132, 620], t: 'Stop box: line up with the white box ahead.' }], stopBox: true },
  ];
  const PARK = {
    a: { name: 'a) Forward into a stall', stall: 'N1-20', facing: 1, link: MPI.angle, aisle: [1, 0], start: (s) => ({ x: s.c[0] - 20, z: 480.6, h: Math.PI / 2 }),
      steps: ['Shift into D. Signal LEFT and drive slowly along the aisle, about 2 m out from the stall lines.',
        'When your side mirror reaches the first line of the green stall, steer sharply LEFT into it.',
        'Aim for the middle of the stall. Straighten the wheels as the car lines up with it.',
        'Creep in. Stop before the curb at the front of the stall.',
        'Shift into P (Park).'] },
    b: { name: 'b) Reverse into a stall', stall: 'S1-26', facing: -1, link: MPI.reverse, aisle: [1, 0], start: (s) => ({ x: s.c[0] - 22, z: 478.6, h: Math.PI / 2 }),
      steps: ['Shift into D. Drive slowly past the green stall on your right, about 1.5 m out from the lines.',
        'Stop when your back bumper is about one stall past the green stall. Signal RIGHT.',
        'Shift into R. Check your mirrors and shoulder check (↓). Back up slowly, steering sharply RIGHT.',
        'Straighten the wheels when the car lines up with the stall. Keep backing in slowly; keep looking back.',
        'Stop before the back line of the stall.',
        'Shift into P (Park).'] },
    c: { name: 'c) Angle parking', stall: 'A-18', facing: 1, link: MPI.angle, aisle: [1, 0], start: (s) => ({ x: s.c[0] - 22, z: 497.6, h: Math.PI / 2 }),
      steps: ['Shift into D. Signal RIGHT and drive slowly along the aisle, about one car width from the stalls.',
        'When your front bumper lines up with the near line of the green stall, steer sharply RIGHT toward its middle.',
        'When you are centred in the stall, straighten the wheels and keep going slowly.',
        'Stop before the back line of the stall.',
        'Shift into P (Park).'] },
    d: { name: 'd) Parallel parking', facing: 1, link: MPI.parallel, start: () => ({ x: 92.5, z: 474.0, h: -Math.PI / 2 }),
      steps: ['Signal RIGHT. Pull up beside cone car B (ahead of the space), about 1 m out. Stop when your back bumper lines up with its back bumper.',
        'Shift into R. Check your mirrors and shoulder check (↓). Back up very slowly, steering sharply RIGHT until the car is at 45° to the curb.',
        'Straighten the wheels and keep backing until your front bumper is past the back of car B.',
        'Steer sharply LEFT and keep backing slowly. Don\'t let your front hit car B. Stop when your back wheel is close to the curb.',
        'Shift into D, steer right and creep forward. Stop in the middle of the space, within 45 cm of the curb.',
        'Shift into P (Park).'] },
  };
  PARK.d.target = { id: 'PAR', poly: [[PAR.x0, PAR.z0], [PAR.x1, PAR.z0], [PAR.x1, PAR.z1], [PAR.x0, PAR.z1]], into: [-1, 0], c: [(PAR.x0 + PAR.x1) / 2, (PAR.z0 + PAR.z1) / 2], lines: [], parallel: true };
  for (const k of 'abc') PARK[k].target = STALLS.find(s => s.id === PARK[k].stall);
  const ORDER = ['a', 'b', 'c', 'd'];

  // ---------- geometry helpers ----------
  function carFrame() {
    const f = [Math.sin(P.h), Math.cos(P.h)], s = [Math.cos(P.h), -Math.sin(P.h)];
    const hl = api.carHalf, hw = api.carHW;
    const corners = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => [P.x + f[0] * hl * a + s[0] * hw * b, P.z + f[1] * hl * a + s[1] * hw * b]);
    return { f, s, hl, hw, corners };
  }
  const local = (cf, x, z) => { const dx = x - P.x, dz = z - P.z; return [dx * cf.f[0] + dz * cf.f[1], dx * cf.s[0] + dz * cf.s[1]]; };
  function rectDist(cf, x, z) { const [l, t] = local(cf, x, z); return Math.hypot(Math.max(0, Math.abs(l) - cf.hl), Math.max(0, Math.abs(t) - cf.hw)); }
  function insidePoly(poly, x, z, margin) {   // convex polygon, either winding
    let sgn = 0;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length], ex = b[0] - a[0], ez = b[1] - a[1], len = Math.hypot(ex, ez);
      const cr = (ex * (z - a[1]) - ez * (x - a[0])) / len;
      if (!sgn) sgn = Math.sign(cr) || 1;
      if (cr * sgn < margin) return false;
    }
    return true;
  }
  function lineTouch(cf, L) {
    if (Math.hypot(L.mx - P.x, L.mz - P.z) > L.len / 2 + cf.hl + 1) return false;
    const n = Math.ceil(L.len / 0.15);
    for (let i = 0; i <= n; i++) {
      const x = L.a[0] + (L.b[0] - L.a[0]) * i / n, z = L.a[1] + (L.b[1] - L.a[1]) * i / n;
      const [l, t] = local(cf, x, z);
      if (Math.abs(l) < cf.hl + LINE_HW && Math.abs(t) < cf.hw + LINE_HW) return true;
    }
    return false;
  }
  function rectsOverlap(cf, v) {        // car vs an axis-aligned cone car (SAT)
    const vc = [[v.x0, v.z0], [v.x1, v.z0], [v.x1, v.z1], [v.x0, v.z1]];
    for (const ax of [[1, 0], [0, 1], cf.f, cf.s]) {
      const pa = cf.corners.map(c => c[0] * ax[0] + c[1] * ax[1]), pb = vc.map(c => c[0] * ax[0] + c[1] * ax[1]);
      if (Math.max(...pa) < Math.min(...pb) || Math.max(...pb) < Math.min(...pa)) return false;
    }
    return true;
  }

  // ---------- state ----------
  const PL = {
    active: false, mode: 'drive', drill: 'a', DRIVE, PARK, ORDER, CONES, LINES, STALLS, VCARS, LOTB, SBOX, PAR, MPI, api,
    seg: 0, gate: 0, touches: 0, warnings: 0, hits: 0, phase: 0,
    flags: { line: false, vcar: false, curb: false, inP: false }, overT: 0, warnT: 0, stopT: 0,
  };
  const card = document.createElement('div');
  card.className = 'over'; card.id = 'plCard'; card.hidden = true;
  card.innerHTML = '<div class="card"><h2 id="plTitle"></h2><p id="plText"></p><div id="plBtns"></div></div>';
  document.body.appendChild(card);
  const css = document.createElement('style');
  css.textContent = '#plCard[hidden]{display:none}#plCard .card{border:3px solid #4dff66}#plCard h2{color:#4dff66;margin:0 0 8px}' +
    '#plCard .card p a,#scen .card a{color:#9cc9ff}#plBtns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}#plBtns button{font-size:15px;padding:9px 14px}' +
    '#plBtns button.alt{background:#4b4f55}.plOffer{display:block;margin:10px auto 0;font-size:15px!important;padding:9px 16px!important;background:#2c6cb5!important}' +
    '#scen .card{max-height:calc(100vh - 24px);overflow-y:auto}#scen .plRow{display:flex;gap:6px;flex-wrap:wrap;margin:-2px 0 6px}#scen .plRow button{flex:1;font-size:13px;padding:7px 4px;background:#3d5a80}';
  document.head.appendChild(css);
  function showCard(title, html, buttons) {
    $('plTitle').textContent = title; $('plText').innerHTML = html;
    const bx = $('plBtns'); bx.innerHTML = '';
    for (const [label, fn, alt] of buttons) {
      const b = document.createElement('button'); b.textContent = label; if (alt) b.className = 'alt';
      b.addEventListener('click', () => { card.hidden = true; fn(); }); bx.appendChild(b);
    }
    card.hidden = false;
  }
  const clock = (t) => { t = Math.round(t); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };

  PL.choose = (mode, drill) => { PL.mode = mode === 'park' ? 'park' : 'drive'; if (drill && PARK[drill]) PL.drill = drill; };
  PL.reset = () => {             // called from sim.js reset() when SCENARIO === 'practice' (traffic already cleared)
    PL.active = true; card.hidden = true;
    for (const c of CONES) { c.down = false; c.x = c.x0; c.z = c.z0; c.mesh.position.set(c.x0, 0, c.z0); c.mesh.rotation.set(0, 0, 0); }
    PL.seg = 0; PL.gate = 0; PL.touches = 0; PL.warnings = 0; PL.hits = 0; PL.phase = 0; PL.overT = 0; PL.warnT = 0; PL.stopT = 0;
    PL.flags = { line: false, vcar: false, curb: false, inP: false };
    const S = PL.mode === 'park' ? PARK[PL.drill].start(PARK[PL.drill].target) : DRIVE[0].start;
    Object.assign(P, { x: S.x, z: S.z, h: S.h, v: 0, lot: false, wheel: 0 });
    ring.visible = PL.mode === 'drive'; arrow.visible = true;
    showTarget(PL.mode === 'park' ? PARK[PL.drill].target.poly : null);
    const D = PARK[PL.drill];
    $('goalText').innerHTML = PL.mode === 'park'
      ? 'PARKING SKILLS · ' + D.name + '<br>Park in the <b style="letter-spacing:0">green</b> space: stopped, inside the lines, straight, in Park. Follow the steps on the GPS.' +
        '<small>Pylons and cone cars count as mistakes. Steps from the MPI Driver\'s Handbook (' + (D.link === MPI.parallel ? 'Parallel parking' : D.link === MPI.reverse ? 'Reverse angle parking' : 'Angle parking') + ').</small>'
      : 'PRACTICE LOT: no cars, no people. Drive the pylon drills: lane keeping, slalom, figure 8, stop box. Follow the green ring.' +
        '<small>Hitting a pylon is a mistake. The white lines are parking stalls: stay out of them, a car could be parked there. Limit 20 km/h.</small>';
    placeMarkers();
  };
  PL.stop = () => { PL.active = false; card.hidden = true; ring.visible = false; arrow.visible = false; showTarget(null); };
  PL.nextGate = () => { const s = DRIVE[PL.seg]; return s && s.gates[PL.gate] ? s.gates[PL.gate].p : null; };
  function placeMarkers() {
    if (PL.mode === 'drive') {
      const g = PL.nextGate();
      if (g) { ring.position.set(g[0], 0.05, g[1]); arrow.position.set(g[0], 3.2, g[1]); ring.visible = true; }
      else if (DRIVE[PL.seg] && DRIVE[PL.seg].stopBox) { ring.visible = false; arrow.position.set(SBOX.x1 - 1.5, 3.2, SBOX.z); }
    } else { const t = PARK[PL.drill].target; arrow.position.set(t.c[0], 3.2, t.c[1]); }
  }

  // mistakes go through sim.js fail() (the points system's mistake path once it lands)
  function mistake(title, why) { PL.hits++; PL.touches++; api.fail(title, why); }

  // ---------- parking metrics ----------
  PL.metrics = () => {
    const D = PARK[PL.drill], T = D.target, cf = carFrame();
    const inN = cf.corners.filter(([x, z]) => insidePoly(T.poly, x, z, T.parallel ? 0.02 : LINE_HW)).length;
    const want = [T.into[0] * D.facing, T.into[1] * D.facing];
    const ang = Math.abs(deg(wrapA(Math.atan2(cf.f[0], cf.f[1]) - Math.atan2(want[0], want[1]))));
    const stopped = Math.abs(P.v) < 0.05;
    const curbGap = T.parallel ? Math.min(...cf.corners.map(c => c[1])) - LOTB.z0 : 0;
    const onLine = T.lines.some(i => lineTouch(cf, LINES[i]));
    const aligned = ang <= ALIGN, curbOk = !T.parallel || curbGap <= 0.45;
    const ready = inN === 4 && aligned && stopped && !onLine && curbOk;
    const parked = (window.RR_VEHICLE && window.RR_VEHICLE.kind === 'moto') ? (P.gear === 'N' && !!P.stand) : P.trans === 'manual' ? P.gear === 'N' : P.gear === 'P';   // MOTO-ALL: a motorcycle parks in neutral on its kickstand (P)
    return { inN, ang, stopped, curbGap, onLine, aligned, curbOk, ready, parked, success: ready && parked, cf };
  };
  function parkPhase(m) {
    const D = PARK[PL.drill], T = D.target, cf = m.cf;
    const last = D.steps.length - 1;
    if (m.ready) return last;
    if (PL.drill === 'd') {
      const rearX = P.x - cf.f[0] * cf.hl, frontX = P.x + cf.f[0] * cf.hl;
      const a45 = Math.abs(deg(wrapA(P.h + Math.PI / 2)));          // angle to the curb (heading west = 0)
      let ph = PL.phase;
      if (ph === 0 && m.stopped && Math.abs(rearX - PAR.B) < 1.6 && P.z > 472.4) ph = 1;
      if (ph === 1 && a45 >= 35) ph = 2;
      if (ph === 2 && frontX > PAR.B + 0.3) ph = 3;
      if (ph === 3 && (a45 < 12 || m.inN >= 3) && m.stopped) ph = 4;
      return Math.min(ph, last - 1);
    }
    const along = (P.x - T.c[0]) * D.aisle[0] + (P.z - T.c[1]) * D.aisle[1];
    if (PL.drill === 'b') {
      let ph = Math.max(PL.phase, 0);
      if (ph === 0 && along > 0) ph = 1;
      if (ph <= 1 && m.stopped && along - cf.hl > 1.5) ph = 2;
      if (ph >= 2 && m.inN >= 2) ph = 3;
      if (ph >= 3 && m.inN === 4) ph = 4;
      return Math.min(ph, last - 1);
    }
    if (m.inN === 4) return 3;
    if (m.inN >= 2) return 2;
    return Math.max(PL.phase === 1 ? 1 : 0, along > (PL.drill === 'c' ? -4.5 : -3.5) ? 1 : 0);
  }
  function parkWhyNot(m) {
    if (m.inN < 4) return 'Not all of the car is inside the green space.';
    if (m.onLine) return 'Your car is on a line of the stall.';
    if (!m.aligned) return 'The car is crooked (' + Math.round(m.ang) + '°). Straighten it to within ' + ALIGN + '°.';
    if (!m.curbOk) return 'Too far from the curb (' + Math.round(m.curbGap * 100) + ' cm). Get within 45 cm.';
    return '';
  }

  // ---------- every sim step (only while active) ----------
  PL.step = (dt) => {
    if (P.failed || P.done) return;
    const cf = carFrame();
    // speed
    if (Math.abs(P.v) * 3.6 > LIMIT + 3) { PL.overT += dt; if (PL.overT > 1.5) { PL.overT = -3; return mistake('SPEEDING', 'The limit in the practice lot is 20 km/h. Go slowly: these drills are about control.'); } }
    else if (PL.overT > 0) PL.overT = 0; else PL.overT = Math.min(0, PL.overT + dt);
    // curbs round the lot (once each time you run onto one)
    const offLot = cf.corners.some(([x, z]) => x < LOTB.x0 || x > LOTB.x1 || z < LOTB.z0 || z > LOTB.z1);
    if (offLot && !PL.flags.curb) { PL.flags.curb = true; return mistake('HIT THE CURB', 'Stay on the pavement of the practice lot.'); }
    if (!offLot) PL.flags.curb = false;
    // pylons: each one is a mistake once; it falls over
    for (const c of CONES) {
      if (c.down || Math.abs(c.x - P.x) > 4 || Math.abs(c.z - P.z) > 4) continue;
      if (rectDist(cf, c.x, c.z) < CONE_R) {
        c.down = true;
        const push = Math.sign(P.v) || 1, dx = cf.f[0] * push, dz = cf.f[1] * push;
        c.x += dx * 0.5; c.z += dz * 0.5;
        c.mesh.position.set(c.x, 0.18, c.z);
        c.mesh.rotation.set(0, Math.atan2(dx, dz), 0); c.mesh.rotateX(Math.PI / 2);
        api.beep(220, 0, 0.12, 0.12, 'triangle'); api.beep(160, 0.14, 0.2, 0.14, 'square');   // CONE-HIT (Rory, Dec 17, 2026): a louder double buzz
        api.msg('PYLON HIT: it got knocked over (-1 point)', 2.5);
        mistake('HIT A PYLON', 'Pylons mark where the car must not go. Slow down, look where you want to go, and steer earlier.');
        if (P.failed) return;
      }
    }
    // cone cars (parallel parking): touching one = you would have hit a parked car
    const vHit = VCARS.some(v => Math.abs((v.x0 + v.x1) / 2 - P.x) < 8 && Math.abs((v.z0 + v.z1) / 2 - P.z) < 6 && rectsOverlap(cf, v));
    if (vHit && !PL.flags.vcar) { PL.flags.vcar = true; return mistake('HIT A PARKED CAR', 'The cone car shows where a real car would be. Back up slower and check your mirrors and the corners of your car.'); }
    if (!vHit) PL.flags.vcar = false;
    // stall lines: a soft warning, no point lost
    let onLine = false;
    for (const L of LINES) if (lineTouch(cf, L)) { onLine = true; break; }
    if (onLine && !PL.flags.line) {
      PL.warnings++;
      if (PL.mode === 'park') PL.touches++;
      if (api.now - PL.warnT > 2.5) { PL.warnT = api.now; api.msg('Stay out of the stalls: a car could be parked there', 2.2); }
    }
    PL.flags.line = onLine;
    if (PL.mode === 'drive') stepDrive(cf); else stepPark();
  };
  function stepDrive(cf) {
    const S = DRIVE[PL.seg];
    if (!S) return;
    const g = S.gates[PL.gate];
    if (g) {
      if (Math.hypot(P.x - g.p[0], P.z - g.p[1]) < GATE_R) {
        PL.gate++; api.beep(1320, 0, 0.06, 0.06, 'sine');
        if (PL.gate >= S.gates.length && !S.stopBox) { PL.seg++; PL.gate = 0; if (DRIVE[PL.seg]) api.msg(DRIVE[PL.seg].name, 1.6); }
        placeMarkers();
      }
      return;
    }
    // the stop box
    const front = P.x + cf.f[0] * cf.hl;
    if (front > SBOX.x1 + 0.25 && Math.abs(P.z - SBOX.z) < 4 && !PL.flags.past) {
      PL.flags.past = true;
      return mistake('STOPPED PAST THE LINE', 'Stop with your front bumper AT the white line, not past it. Brake earlier and more gently.');
    }
    if (Math.abs(P.v) < 0.05 && front > SBOX.x0 + 2 && Math.abs(P.z - SBOX.z) < SBOX.hw && Math.abs(deg(wrapA(P.h - Math.PI / 2))) < 15) {
      if (front < SBOX.x1 - 1.5) { if (api.now - PL.warnT > 2.5) { PL.warnT = api.now; api.msg('Creep up closer: front bumper at the white line', 2); } return; }
      if (front <= SBOX.x1 + 0.25) finishDrive();
    }
  }
  function finishDrive() {
    P.done = true;
    api.beep(660, 0, 0.15, 0.1, 'sine'); api.beep(880, 0.16, 0.25, 0.1, 'sine');
    showCard('Practice lot complete!', 'Lane keeping, slalom, figure 8 and the stop box. Time ' + clock(P.t) + ' · pylons hit ' + PL.hits +
      ' · stall-line warnings ' + PL.warnings + '.' + (PL.warnings ? '<br>Try again and keep out of the stalls.' : '<br>Clean drive! Ready for the parking skills?'),
      [['DRIVE AGAIN', () => api.start('drive')], ['PARKING SKILLS', () => api.start('park', 'a'), true]]);
  }
  function stepPark() {
    const m = PL.metrics();
    PL.phase = parkPhase(m);
    if (m.parked && !m.success) {
      if (!PL.flags.inP && m.stopped && m.inN >= 2) { PL.flags.inP = true; const w = parkWhyNot(m); if (w) api.msg(w, 3); }
    } else PL.flags.inP = false;
    if (m.success) {
      P.done = true;
      const D = PARK[PL.drill], i = ORDER.indexOf(PL.drill), nx = ORDER[i + 1];
      api.beep(660, 0, 0.15, 0.1, 'sine'); api.beep(880, 0.16, 0.25, 0.1, 'sine');
      showCard('Parked!', D.name + '<br>Time ' + clock(P.t) + ' · touches ' + PL.touches + ' · ' + Math.round(m.ang) + '° off straight' +
        (D.target.parallel ? ' · ' + Math.max(0, Math.round(m.curbGap * 100)) + ' cm from the curb' : '') +
        '<br><small>Steps: <a href="' + D.link + '" target="_blank" rel="noopener">MPI Driver\'s Handbook</a></small>',
        (nx ? [['NEXT DRILL', () => api.start('park', nx)]] : [['PYLON DRILLS', () => api.start('drive')]]).concat([['TRY AGAIN', () => api.start('park', PL.drill), true]]));
    }
  }

  // ---------- HUD (after sim.js hud()) ----------
  const ARR = ['↑', '↖', '←', '↙', '↓', '↘', '→', '↗'];
  function arrowTo(x, z) {
    const rel = wrapA(Math.atan2(x - P.x, z - P.z) - P.h);     // > 0 = to your left
    return ARR[((Math.round(rel / (Math.PI / 4)) % 8) + 8) % 8];
  }
  PL.hud = () => {
    $('limit').textContent = LIMIT;
    $('limitBox').classList.remove('school'); $('limitBox').classList.remove('advis');
    if (PL.mode === 'drive') {
      const S = DRIVE[PL.seg], g = PL.nextGate();
      if (g) {
        $('gpsArrow').textContent = arrowTo(g[0], g[1]); $('gpsText').textContent = S.gates[PL.gate].t;
        $('gpsDist').textContent = Math.round(Math.hypot(g[0] - P.x, g[1] - P.z)) + ' m';
      } else if (S) {
        $('gpsArrow').textContent = arrowTo(SBOX.x1, SBOX.z); $('gpsText').textContent = 'Stop box: stop with your front bumper at the white line, not past it.';
        $('gpsDist').textContent = Math.max(0, Math.round(SBOX.x1 - (P.x + Math.sin(P.h) * api.carHalf))) + ' m';
      }
      $('gpsCount').textContent = 'Practice lot · ' + (S ? S.name + ' (' + (PL.seg + 1) + ' of ' + DRIVE.length + ')' : 'done') + ' · pylons hit ' + PL.hits;
    } else {
      const D = PARK[PL.drill], T = D.target;
      $('gpsArrow').textContent = Math.hypot(T.c[0] - P.x, T.c[1] - P.z) < 4 ? 'P' : arrowTo(T.c[0], T.c[1]);
      $('gpsText').textContent = (PL.phase + 1) + '. ' + D.steps[PL.phase];
      $('gpsDist').textContent = Math.round(Math.hypot(T.c[0] - P.x, T.c[1] - P.z)) + ' m';
      $('gpsCount').textContent = D.name + ' · ' + clock(P.t) + ' · touches ' + PL.touches;
    }
    $('gpsBar').style.width = '0%';
    arrow.position.y = 3.2 + Math.sin(api.now * 3) * 0.3;
    { const on = Math.floor(api.now * 2.5) % 2 === 0;               // LOT-PAINT: the guide arrow and the START arrow blink
      arrow.scale.setScalar(1.5); arrow.material.color.setHex(on ? 0xffd21a : 0x3dff6a);
      startArrow.visible = PL.mode === 'drive' && PL.seg === 0 && PL.gate === 0 && on; }
  };

  // ---------- "Practise in the training lot" offer on the fail / done card ----------
  let failStreak = 0;
  function mistakesNow() {      // works with the old one-mistake-ends-it build and with a points / mistakes list on P
    let n = failStreak;
    for (const k of ['mistakes', 'mistakeList', 'mistakeLog']) {
      const v = P[k];
      if (typeof v === 'number') n = Math.max(n, v);
      else if (Array.isArray(v)) n = Math.max(n, v.length);
    }
    if (typeof P.points === 'number' && P.points < 0) n = Math.max(n, -P.points);
    return n;
  }
  PL.offer = (cardEl, n, force) => {
    if (!cardEl) return;
    const box = cardEl.querySelector('.card') || cardEl;
    let b = box.querySelector('.plOffer');
    if (!b) {
      b = document.createElement('button'); b.className = 'plOffer'; b.type = 'button';
      b.textContent = 'Practise in the training lot';
      b.title = 'An empty lot with pylon drills and no cars';
      b.addEventListener('click', () => { cardEl.hidden = true; failStreak = 0; api.start('drive'); });
      box.appendChild(b);
    }
    b.hidden = !(force || (n >= 5 && !PL.active));
    return !b.hidden;
  };
  PL.mistakesNow = mistakesNow;
  const watch = (id, onShow) => {
    const el = $(id); if (!el) return;
    new MutationObserver(() => { if (!el.hidden) onShow(el); }).observe(el, { attributes: true, attributeFilter: ['hidden'] });
  };
  watch('fail', (el) => { if (!PL.active) failStreak++; PL.offer(el, mistakesNow()); });
  watch('done', (el) => { PL.offer(el, mistakesNow()); failStreak = 0; });

  // ---------- test helper: a picture from above (no fog), as a PNG data URL ----------
  PL.snap = (x, z, height = 120, w = 1200, h = 800, lookZ = null) => {
    const r = api.renderer, cam = new THREE.PerspectiveCamera(55, w / h, 1, 2000);
    cam.position.set(x, height, lookZ === null ? z + 0.01 : z + height * 0.75); cam.lookAt(x, 0, lookZ === null ? z : lookZ);
    const fog = scene.fog, vis = api.myBody.visible, size = new THREE.Vector2(); r.getSize(size);
    scene.fog = null; api.myBody.visible = true;
    r.setScissorTest(false); r.setSize(w, h, false); r.setViewport(0, 0, w, h);
    r.render(scene, cam);
    const url = r.domElement.toDataURL('image/png');
    scene.fog = fog; api.myBody.visible = vis; r.setSize(size.x, size.y, false);
    return url;
  };

  window.RR_PRACTICE = PL;
  return PL;
}
