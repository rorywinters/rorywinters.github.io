// ==========================================================
//  MOTOCROSS - THE DIRT BIKE AND RIDER - V2  (script #1 of this file, V2 Dec 8 2026)
//  V2 (Rory, Dec 8 2026: make it look like the Canva banner, "I kind of like the purple"):
//   purple tank, fenders and fork guards; black plates with white 17s; teal jersey with an outlined white 17;
//   purple gloves; black pants with purple knee pads; white boots with black soles; teal goggles.
//  A stripped-down practice dirt bike: no lights, no turn signals, no mirrors.
//  Knobby tyres, long forks, high front fender, tall flat seat, number plates (#17).
//  Original design: purple plastics, black number plates, no brand names or logos.
//  makeDirtBike(THREE) -> { root, yaw, pitch, roll, steer, rider, anchors, set(state) }
//   root.position = the ground contact point (world). yaw.rotation.y = heading,
//   pitch.rotation.x = -nose-up angle, roll.rotation.z = lean (+ = right).
//   Model axes: +z forward, +y up, -x = the rider's RIGHT.
//   anchors: named Object3Ds for the VOCAB labels (they move with the bike).
// ==========================================================
export function makeDirtBike(THREE, opts = {}) {
  const NUM = opts.number || '17';
  const M = (c, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ color: c }, o));
  const MAT = {
    white: M(0xf4f4f2), purple: M(opts.color || 0x6d28d9),   // mx-29: opts.color / opts.jersey colour other riders' bikes (race with friends)
    yellow: M(0xffd23a), black: M(0x1b1b1d), tyre: M(0x232323), rim: M(0x2b2f36),
    silver: M(0xb9c0c8), gold: M(0xd4a017), seat: M(0x26272b), pipe: M(0x9da3aa), spring: M(0xe0b000),
    jersey: M(opts.jersey || 0x17a99e), jersey2: M(0xf4f4f2), pants: M(0x1c1c22), boot: M(0xf0f0ee), glove: M(opts.color || 0x6d28d9), helmet: M(0xf4f4f2), goggle: M(0x22c8c8),
    sole: M(0x141416),
  };
  const root = new THREE.Group(), yaw = new THREE.Group(), pitch = new THREE.Group(), roll = new THREE.Group();
  root.add(yaw); yaw.add(pitch); pitch.add(roll);
  const box = (w, h, d, x, y, z, m, p = roll) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); p.add(o); return o; };
  const cylBetween = (a, b, r, m, p = roll, seg = 8) => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B);
    const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, seg), m);
    o.position.copy(A).add(B).multiplyScalar(0.5);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); p.add(o); return o;
  };
  const anchors = {};
  const anchor = (name, x, y, z, p = roll) => { const o = new THREE.Object3D(); o.position.set(x, y, z); p.add(o); anchors[name] = o; return o; };
  // ---------- knobby wheels ----------
  function wheel(R, parent, x, y, z) {
    const w = new THREE.Group(); w.position.set(x, y, z); parent.add(w);
    const spin = new THREE.Group(); w.add(spin);
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(R - 0.055, 0.058, 8, 28), MAT.tyre); tyre.rotation.y = Math.PI / 2; spin.add(tyre);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(R - 0.115, 0.014, 6, 28), MAT.rim); rim.rotation.y = Math.PI / 2; spin.add(rim);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.12, 10), MAT.silver); hub.rotation.z = Math.PI / 2; spin.add(hub);
    for (let i = 0; i < 18; i++) {     // spokes
      const a = i / 18 * Math.PI * 2, r1 = R - 0.12;
      cylBetween([(i % 2 ? 0.03 : -0.03), 0, 0], [0, Math.cos(a) * r1, Math.sin(a) * r1], 0.004, MAT.silver, spin, 4);
    }
    const nK = 30, kn = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.035, 0.05), MAT.tyre, nK * 2);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), X = new THREE.Vector3(1, 0, 0);
    for (let i = 0; i < nK * 2; i++) {
      const a = (i / 2 | 0) / nK * Math.PI * 2 + (i % 2) * Math.PI / nK, rr = R - 0.005;
      q.setFromAxisAngle(X, -a);
      m4.compose(new THREE.Vector3(i % 2 ? 0.035 : -0.035, Math.cos(a) * rr, Math.sin(a) * rr), q, new THREE.Vector3(0.6, 1, 1)); kn.setMatrixAt(i, m4);
    }
    spin.add(kn);
    return { w, spin, R };
  }
  const RF = 0.37, RR = 0.35;
  // ---------- frame, engine, swingarm, rear wheel ----------
  const rear = wheel(RR, roll, 0, RR, -0.74);
  cylBetween([0.07, 0.44, -0.04], [0.06, RR, -0.74], 0.025, MAT.silver);   // swingarm
  cylBetween([-0.07, 0.44, -0.04], [-0.06, RR, -0.74], 0.025, MAT.silver);
  cylBetween([0, 1.02, 0.42], [0, 0.82, -0.05], 0.03, MAT.silver);           // main frame
  cylBetween([0, 1.0, 0.42], [0, 0.45, 0.18], 0.025, MAT.silver);           // down tube
  cylBetween([0, 0.82, -0.05], [0, 0.42, -0.05], 0.03, MAT.silver);
  cylBetween([0, 0.82, -0.05], [0, 0.98, -0.55], 0.02, MAT.silver);          // subframe
  box(0.22, 0.3, 0.34, 0, 0.55, 0.08, MAT.black);                              // engine
  box(0.26, 0.12, 0.2, 0, 0.66, -0.02, MAT.silver);                            // cylinder head
  const shock = cylBetween([0, 0.8, -0.18], [0, 0.48, -0.42], 0.035, MAT.spring);
  void shock;
  // exhaust: header pipe forward and around, then the silencer high on the right side
  cylBetween([0, 0.72, 0.18], [-0.1, 0.48, 0.3], 0.025, MAT.pipe);
  cylBetween([-0.1, 0.48, 0.3], [-0.14, 0.6, -0.15], 0.028, MAT.pipe);
  cylBetween([-0.14, 0.62, -0.15], [-0.15, 0.86, -0.72], 0.055, MAT.silver, roll, 12);
  // tank, shrouds, seat, rear fender, side number plates
  const tank = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), MAT.purple); tank.scale.set(1.1, 0.75, 1.5); tank.position.set(0, 1.0, 0.18); roll.add(tank);
  for (const sx of [-1, 1]) {
    const sh = box(0.03, 0.26, 0.34, sx * 0.16, 0.94, 0.3, MAT.purple); sh.rotation.y = sx * -0.25; sh.rotation.x = -0.25;
    box(0.035, 0.2, 0.26, sx * 0.135, 0.9, 0.31, MAT.black);                   // radiator
  }
  const seat = box(0.2, 0.08, 0.82, 0, 1.03, -0.27, MAT.seat); seat.rotation.x = -0.05;
  const rf = box(0.22, 0.025, 0.55, 0, 1.0, -0.82, MAT.purple); rf.rotation.x = 0.28;
  // number texture
  function numTex(bg, fg, outline) {
    const c = document.createElement('canvas'); c.width = 128; c.height = 112; const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, 128, 112); g.font = '900 86px system-ui, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (outline) { g.strokeStyle = outline; g.lineWidth = 10; g.lineJoin = 'round'; g.strokeText(NUM, 64, 60); }
    g.fillStyle = fg; g.fillText(NUM, 64, 60);
    const t = new THREE.CanvasTexture(c); if ('colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  const sideTex = numTex('#141416', '#ffffff');
  for (const sx of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.26), new THREE.MeshLambertMaterial({ map: sideTex, side: THREE.DoubleSide }));
    p.position.set(sx * 0.125, 0.88, -0.6); p.rotation.y = sx * Math.PI / 2; if (sx < 0) p.scale.x = -1; roll.add(p);
  }
  // foot pegs and the rear brake pedal
  for (const sx of [-1, 1]) { box(0.09, 0.025, 0.05, sx * 0.17, 0.44, -0.05, MAT.silver); }
  anchor('pegs', 0.2, 0.44, -0.05);
  box(0.03, 0.02, 0.18, -0.15, 0.43, 0.08, MAT.silver);
  anchor('rearBrake', -0.16, 0.43, 0.15);
  // ---------- steering: forks, front wheel, fender, plate, handlebars ----------
  const head = new THREE.Group(); head.position.set(0, 1.04, 0.46); head.rotation.x = -0.42; roll.add(head);
  const steer = new THREE.Group(); head.add(steer);
  const FORK = 0.73;
  for (const sx of [-1, 1]) {
    cylBetween([sx * 0.08, 0.05, 0], [sx * 0.08, -0.42, 0], 0.032, MAT.gold, steer);      // upper tubes
    cylBetween([sx * 0.08, -0.4, 0], [sx * 0.08, -FORK, 0], 0.026, MAT.black, steer);     // lowers
    box(0.035, 0.26, 0.07, sx * 0.105, -0.56, 0.02, MAT.purple, steer);                     // V2: purple fork guards
  }
  box(0.24, 0.05, 0.1, 0, 0.02, 0, MAT.silver, steer); box(0.24, 0.05, 0.1, 0, -0.17, 0, MAT.silver, steer);   // triple clamps
  const frontW = new THREE.Group(); frontW.position.set(0, -FORK, 0); frontW.rotation.x = 0.42; steer.add(frontW);
  const front = wheel(RF, frontW, 0, 0, 0);
  const ff = box(0.17, 0.025, 0.62, 0, -0.22, 0.1, MAT.purple, steer); ff.rotation.x = 0.42 + 0.1;   // high front fender
  const plateTex = numTex('#141416', '#ffffff');
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.25), new THREE.MeshLambertMaterial({ map: plateTex, side: THREE.DoubleSide }));
  plate.position.set(0, -0.05, 0.13); plate.rotation.x = 0.42 - 0.2; steer.add(plate);
  anchor('plate', 0, -0.05, 0.14, steer);
  // handlebars (wide, with a crossbar pad), grips, levers, kill switch
  const barY = 0.17;
  box(0.06, 0.12, 0.05, 0, 0.09, -0.02, MAT.black, steer);                 // bar clamp
  const barG = new THREE.Group(); barG.position.set(0, barY, -0.03); barG.rotation.x = 0.42; steer.add(barG);
  cylBetween([-0.4, 0.02, -0.02], [0.4, 0.02, -0.02], 0.012, MAT.silver, barG);
  box(0.22, 0.05, 0.05, 0, 0.05, 0, MAT.purple, barG);                     // crossbar pad
  for (const sx of [-1, 1]) {
    cylBetween([sx * 0.34, 0.02, -0.02], [sx * 0.45, 0.02, -0.02], 0.018, MAT.black, barG);          // grips
    const lev = box(0.17, 0.01, 0.02, sx * 0.3, 0.0, 0.05, MAT.silver, barG); lev.rotation.y = sx * 0.3;
  }
  box(0.025, 0.025, 0.025, 0.2, 0.04, 0.01, M(0xd11f1f), barG);            // kill switch (left bar)
  // mx-11: grip markers, so the rider's hands stay on the grips when the bars turn
  const gripMk = [0.4, -0.4].map(x => { const o = new THREE.Object3D(); o.position.set(x, 0.02, -0.02); barG.add(o); return o; });
  anchor('throttle', -0.42, 0.02, -0.02, barG); anchor('frontBrake', -0.3, 0.0, 0.07, barG);
  anchor('clutch', 0.3, 0.0, 0.07, barG); anchor('kill', 0.2, 0.05, 0.01, barG); anchor('bars', 0.12, 0.06, 0, barG);
  anchor('tyres', 0, -RF + 0.05, 0.3, frontW);
  // ---------- the rider ----------
  const rider = new THREE.Group(); roll.add(rider);
  const R = {};
  R.torso = box(0.36, 0.48, 0.22, 0, 0, 0, MAT.jersey, rider);
  const numBack = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.2), new THREE.MeshLambertMaterial({ map: numTex('#' + MAT.jersey.color.getHexString(), '#ffffff', '#111111') }));
  numBack.position.set(0, 0.05, -0.112); numBack.rotation.y = Math.PI; R.torso.add(numBack);
  R.helmet = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), MAT.helmet); rider.add(R.helmet);
  const chin = box(0.16, 0.1, 0.12, 0, -0.07, 0.1, MAT.purple, R.helmet); void chin;
  box(0.22, 0.02, 0.14, 0, 0.1, 0.12, MAT.purple, R.helmet).rotation.x = -0.25;   // peak (visor)
  box(0.2, 0.06, 0.04, 0, 0.01, 0.135, MAT.goggle, R.helmet);                      // goggles
  const limb = (r, m) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.9, 1, 8), m); rider.add(o); return o; };
  R.parts = { uaL: limb(0.05, MAT.jersey), uaR: limb(0.05, MAT.jersey), faL: limb(0.05, MAT.jersey), faR: limb(0.05, MAT.jersey),   // mx-11: full sleeves to the gloves, like a real MX jersey
    thL: limb(0.075, MAT.pants), thR: limb(0.075, MAT.pants), shL: limb(0.06, MAT.boot), shR: limb(0.06, MAT.boot) };
  R.handL = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.07, 0.1), MAT.glove); rider.add(R.handL);   // mx-11: gloves wrapped round the grip
  R.handR = R.handL.clone(); rider.add(R.handR);
  // mx-11: elbows and shoulders (round joints so the arm reads as upper arm + forearm), white cuff stripe at the wrist
  const joint = (r, m) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), m); rider.add(o); return o; };
  R.elbL = joint(0.055, MAT.jersey); R.elbR = joint(0.055, MAT.jersey); R.shL = joint(0.065, MAT.jersey); R.shR = joint(0.065, MAT.jersey);
  // V2: purple knee pads and black boot soles, like the banner rider
  R.kneeL = joint(0.08, MAT.purple); R.kneeR = joint(0.08, MAT.purple);
  R.soleL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.05, 0.24), MAT.sole); rider.add(R.soleL); R.soleR = R.soleL.clone(); rider.add(R.soleR);
  R.cuffL = new THREE.Mesh(new THREE.CylinderGeometry(0.053, 0.053, 0.05, 10), MAT.jersey2); rider.add(R.cuffL); R.cuffR = R.cuffL.clone(); rider.add(R.cuffR);
  const tmpQ = new THREE.Quaternion(), tmpQ2 = new THREE.Quaternion();
  const UP = new THREE.Vector3(0, 1, 0), tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3();
  const place = (o, a, b) => { tmpA.copy(a); tmpB.copy(b); o.position.copy(tmpA).add(tmpB).multiplyScalar(0.5); const L = tmpA.distanceTo(tmpB); o.scale.set(1, L, 1); o.quaternion.setFromUnitVectors(UP, tmpB.sub(tmpA).normalize()); };
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // grips in roll space (approximately; ignores the small steering angle)
  const gripL = v3(0.4, 1.33, 0.36), gripR = v3(-0.4, 1.33, 0.36);
  function gripsFollowBars() { roll.updateMatrixWorld(true); for (const [i, g] of [[0, gripL], [1, gripR]]) { gripMk[i].getWorldPosition(g); roll.worldToLocal(g); } }
  let standNow = 0, footNow = 0;   // footNow: -1..1, the inside foot put out in a turn (mx-16; + = left foot)
  const JL = {};                // mx-30: the joints of the current pose (rider space), for the ragdoll
  function pose(st) {          // st 0 = sitting, 1 = standing (blend)
    const hip = v3(0, 1.08 + 0.32 * st, -0.24 + 0.17 * st);
    const lean = 0.35 + 0.15 * st;                        // forward lean of the torso
    const sh = hip.clone().add(v3(0, Math.cos(lean) * 0.48, Math.sin(lean) * 0.48));
    R.torso.position.copy(hip).add(sh).multiplyScalar(0.5); R.torso.rotation.set(lean, 0, 0);
    R.helmet.position.copy(sh).add(v3(0, 0.17, 0.08));
    JL.pelvis = hip.clone(); JL.neck = sh.clone(); JL.head = R.helmet.position.clone();
    for (const sx of [-1, 1]) {
      const S = sh.clone().add(v3(sx * 0.2, -0.04, 0)), G = sx > 0 ? gripL : gripR;
      const E = S.clone().lerp(G, 0.5).add(v3(sx * 0.14, -0.06 + 0.05 * st, -0.08));
      place(R.parts[sx > 0 ? 'uaL' : 'uaR'], S, E); place(R.parts[sx > 0 ? 'faL' : 'faR'], E, G);
      const hd = sx > 0 ? R.handL : R.handR; hd.position.copy(G); hd.quaternion.copy(steer.getWorldQuaternion(tmpQ)).premultiply(roll.getWorldQuaternion(tmpQ2).invert());
      (sx > 0 ? R.elbL : R.elbR).position.copy(E); (sx > 0 ? R.shL : R.shR).position.copy(S);
      const cf = sx > 0 ? R.cuffL : R.cuffR; place(cf, E.clone().lerp(G, 0.82), E.clone().lerp(G, 0.92)); cf.scale.y = 1;
      const Hp = hip.clone().add(v3(sx * 0.12, -0.05, 0)), F = v3(sx * 0.19, 0.5, -0.06);
      const out = Math.max(0, footNow * sx);                                // this side's foot is the one put out
      if (out > 0) F.lerp(v3(sx * 0.62, 0.16, 0.42), out);                   // leg out to the side and forward, boot near the ground
      const K = Hp.clone().lerp(F, 0.5).add(v3(sx * 0.1, 0.02, 0.22 - 0.08 * st));
      place(R.parts[sx > 0 ? 'thL' : 'thR'], Hp, K); place(R.parts[sx > 0 ? 'shL' : 'shR'], K, F);
      (sx > 0 ? R.kneeL : R.kneeR).position.copy(K).add(v3(0, 0, 0.03)); (sx > 0 ? R.soleL : R.soleR).position.copy(F).add(v3(0, -0.04, 0.05));
      const sfx = sx > 0 ? 'L' : 'R'; JL['sh' + sfx] = S.clone(); JL['el' + sfx] = E.clone(); JL['ha' + sfx] = G.clone(); JL['hip' + sfx] = Hp.clone(); JL['kn' + sfx] = K.clone(); JL['ft' + sfx] = F.clone();
    }
  }
  pose(0);
  let dist = 0;
  return {
    root, yaw, pitch, roll, steer, rider, anchors, front, rear, MAT,
    // mx-30: world positions of the rider's joints right now (the ragdoll starts from these)
    joints() { root.updateMatrixWorld(true); const out = {}; for (const k in JL) out[k] = rider.localToWorld(JL[k].clone()); return out; },
    set(o) {
      // o: { x, y, z, h, pitch, lean, bar, v, dt, stand (0/1), riderLean (extra body lean) }
      root.position.set(o.x, o.y, o.z); yaw.rotation.y = o.h; pitch.rotation.x = -(o.pitch || 0); roll.rotation.z = o.lean || 0;
      steer.rotation.y = -(o.bar || 0);         // bar > 0 = turned to the right (-x)
      dist += (o.v || 0) * (o.dt || 0);
      front.spin.rotation.x = dist / RF; rear.spin.rotation.x = dist / RR;
      const tgt = o.stand ? 1 : 0;
      standNow += Math.max(-0.08, Math.min(0.08, tgt - standNow));
      footNow += Math.max(-0.12, Math.min(0.12, (o.footOut || 0) * (o.stand ? 0 : 1) - footNow));
      gripsFollowBars(); pose(standNow);
      rider.rotation.z = (o.riderLean || 0);
      // mx-14 / mx-22 (Rory): thrown off in a crash, then he tumbles along the ground and ends up lying on it (never under it).
      // dir 1 = over the bars (forward), -1 = off the back, 0 = sideways (side +1 = to the right). The rider is placed in
      // the bike's heading frame, so the bike's own pitch and lean are undone for him.
      if (o.thrown) {
        const t = o.thrown.t, d = o.thrown.dir, sd = o.thrown.side || 1;
        const turn = (2 * Math.PI + Math.PI / 2) * Math.min(1, t * 1.15);        // one full tumble, then flat on the ground
        const qR = new THREE.Quaternion().setFromAxisAngle(d ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1), d ? d * turn : sd * turn);
        const th = turn % Math.PI, half = 0.95 * Math.abs(Math.cos(th)) + 0.48 * Math.abs(Math.sin(th));   // half his height, straight down, at this angle
        const yc = 1.2 + (half + 0.35 * Math.sin(Math.min(1, t) * Math.PI) - 1.2) * Math.min(1, t * 3);
        const cx = d ? 0 : -sd * t * 1.5, cz = d ? d * t * 2.4 : t * 0.8;
        const C = new THREE.Vector3(0, 1.2, -0.05);
        const M = new THREE.Matrix4().makeTranslation(cx, yc, cz).multiply(new THREE.Matrix4().makeRotationFromQuaternion(qR)).multiply(new THREE.Matrix4().makeTranslation(-C.x, -C.y, -C.z));
        pitch.updateMatrix(); roll.updateMatrix();
        const PR = new THREE.Matrix4().multiplyMatrices(pitch.matrix, roll.matrix).invert();
        rider.matrixAutoUpdate = false; rider.matrix.multiplyMatrices(PR, M); rider.matrixWorldNeedsUpdate = true;
      } else { rider.matrixAutoUpdate = true; rider.position.set(0, 0, 0); rider.rotation.x = 0; }
      // mx-11: in the rider's-eye view, hide the body but keep the forearms and gloves on the grips (like looking down at your own arms)
      const full = o.showRider !== false; rider.visible = !o.hideRider;   // mx-30: hidden while the ragdoll is off the bike
      for (const c of rider.children) c.visible = full;
      for (const c of [R.parts.faL, R.parts.faR, R.handL, R.handR, R.cuffL, R.cuffR]) c.visible = true;
    },
  };
}
