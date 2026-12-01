// ==========================================================
//  HAUL TRUCK - MODELS - V1
//  Original designs (no real brands or logos), built from simple boxes and cylinders.
//  makeHaulTruck(): ultra-class rigid-frame haul truck. Local frame: +z = forward, origin on the
//    ground under the middle of the truck. 15 m long, 9.5 m wide, tires 4 m tall, cab eye about 7 m up,
//    stairway across the front, dump body that pivots at the back, canopy over the cab.
//  makePickup(): the "light vehicle" with a buggy whip flag.   makePerson(): a worker in hi-vis.
//  makeShovel(): electric rope shovel.   makeExcavator(): hydraulic excavator.
// ==========================================================
import * as THREE from 'three';

export const TRUCK = {
  len: 15, wid: 9.5, tireR: 2.0, tireW: 1.7, frontAxle: 4.2, rearAxle: -2.8, wheelbase: 7.0,
  eye: new THREE.Vector3(3.1, 7.15, 5.2),             // the driver's eyes (cab on the left of the deck; local +x = LEFT)
  hinge: new THREE.Vector3(0, 3.4, -6.4),             // dump body pivot
  empty: 260, payloadMax: 400,                        // tonnes (rounded, ultra class)
};
const M = {};
const lam = (name, color, extra) => M[name] || (M[name] = new THREE.MeshLambertMaterial(Object.assign({ color }, extra || {})));
function box(w, h, d, m, x, y, z, parent) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; if (parent) parent.add(b); return b; }
function cyl(r, h, m, seg = 16) { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m); c.castShadow = true; return c; }

function tire(parent, x, z, r, w) {
  const g = new THREE.Group(); g.position.set(x, r, z);
  const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 22, 1, false), lam('tire', 0x1d1d1f)); t.rotation.z = Math.PI / 2; t.castShadow = true; g.add(t);
  // tread blocks so the wheel turning can be seen
  const tread = new THREE.Mesh(new THREE.BoxGeometry(w * 1.02, 0.25, 0.5), lam('tread', 0x2c2c2e));
  for (let i = 0; i < 14; i++) { const b = tread.clone(); const a = i / 14 * Math.PI * 2; b.position.set(0, Math.cos(a) * (r - 0.05), Math.sin(a) * (r - 0.05)); b.rotation.x = -a; g.add(b); }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.48, r * 0.48, w * 1.04, 14), lam('rim', 0xc9b04a)); hub.rotation.z = Math.PI / 2; g.add(hub);
  parent.add(g); return g;
}

export function makeHaulTruck(opts = {}) {
  const T = TRUCK, root = new THREE.Group(), body = lam(opts.color ? 'hb' + opts.color : 'hbody', opts.color || 0xe8a417), dark = lam('frame', 0x2f3134), grey = lam('grey', 0x6b7078), glass = lam('glass', 0x6f93a8, { transparent: true, opacity: 0.22, depthWrite: false }), white = lam('white', 0xe8e8e8);
  root.userData.parts = {};
  // frame rails and axles
  box(2.6, 1.2, 14.2, dark, 0, 2.6, 0, root);
  box(5.6, 1.4, 2.2, dark, 0, T.tireR, T.rearAxle, root);    // rear axle housing
  box(3.6, 1.0, 1.4, dark, 0, T.tireR + 0.2, T.frontAxle, root);
  // tires: 2 front (they steer), 4 rear (duals)
  const wheels = { front: [], rear: [] };
  for (const sx of [-1, 1]) {
    const fg = new THREE.Group(); fg.position.set(sx * 3.85, 0, T.frontAxle); root.add(fg);
    wheels.front.push({ pivot: fg, spin: tire(fg, 0, 0, T.tireR, T.tireW) });
    wheels.rear.push({ spin: tire(root, sx * 2.15, T.rearAxle, T.tireR, T.tireW) });
    wheels.rear.push({ spin: tire(root, sx * 3.92, T.rearAxle, T.tireR, T.tireW) });
  }
  // engine module and radiator grille at the front
  box(3.4, 2.4, 2.9, grey, 0, 3.6, 5.2, root);
  const grille = box(4.4, 3.4, 0.6, dark, 0, 3.9, 6.9, root);
  for (let i = 0; i < 6; i++) box(4.2, 0.12, 0.05, grey, 0, 2.6 + i * 0.5, 7.22, root);
  // bumper
  box(9.0, 1.0, 0.9, body, 0, 2.2, 7.0, root);
  // the upper deck (full width) the cab and stairway sit on
  box(9.5, 0.35, 3.2, body, 0, 5.45, 5.6, root);
  // handrails around the deck
  const railM = lam('rail', 0xf3d03e);
  for (const [x, z, w, d] of [[0, 7.15, 9.5, 0.08], [-4.72, 5.6, 0.08, 3.2], [4.72, 5.6, 0.08, 3.2]]) { box(w, 0.08, d, railM, x, 6.55, z, root); box(w, 0.08, d, railM, x, 6.05, z, root); }
  for (let i = 0; i < 8; i++) box(0.08, 1.1, 0.08, railM, -4.6 + i * 1.32, 6.05, 7.15, root);
  // the cab (left side) with windows
  const cab = new THREE.Group(); cab.position.set(3.1, 5.6, 4.8); root.add(cab);
  box(2.9, 2.7, 2.9, body, 0, 1.35, -0.4, cab);
  box(2.95, 1.3, 0.06, glass, 0, 1.85, 1.08, cab);           // windscreen
  box(0.06, 1.2, 2.2, glass, -1.48, 1.85, -0.3, cab);        // left window
  box(0.06, 1.2, 2.2, glass, 1.48, 1.85, -0.3, cab);         // right window
  box(3.1, 0.2, 3.2, white, 0, 2.8, -0.3, cab);              // cab roof
  root.userData.parts.cab = cab;
  // the retarder grid cabinet (right side of the deck): the electric brake turns motion into heat here
  const grid = box(2.6, 2.0, 2.6, grey, -3.2, 6.6, 5.0, root);
  for (let i = 0; i < 5; i++) box(2.62, 0.08, 2.4, dark, -3.2, 5.9 + i * 0.35, 5.0, root);
  root.userData.parts.retarder = grid;
  // the stairway: diagonal across the front, from the ground (right) up to the deck (left)
  const stairs = new THREE.Group(); root.add(stairs); root.userData.parts.stairs = stairs;
  const stepM = lam('step', 0x9aa0a8);
  for (let i = 0; i < 20; i++) { const t = i / 19; box(0.9, 0.08, 0.9, stepM, -4.1 + t * 6.4, 0.55 + t * 4.85, 7.95, stairs); }
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 8.3, 6), railM); rail.position.set(-0.9, 4.0, 8.35); rail.rotation.z = -Math.atan2(6.4, 4.85); stairs.add(rail);
  const rail2 = rail.clone(); rail2.position.z = 7.55; stairs.add(rail2);
  // mirrors (left on the cab, right on a long arm on the deck)
  box(0.1, 0.6, 0.4, dark, 5.3, 6.9, 6.9, root); box(0.1, 0.9, 0.5, dark, -5.0, 7.3, 7.0, root);
  // headlights
  for (const x of [-3.5, -2.8, 2.8, 3.5]) box(0.5, 0.35, 0.1, lam('lamp', 0xfffbe0, { emissive: 0x666655 }), x, 5.9, 7.18, root);
  // the dump body (pivots at the hinge at the back)
  const bodyPivot = new THREE.Group(); bodyPivot.position.copy(T.hinge); root.add(bodyPivot);
  const db = new THREE.Group(); db.position.set(-T.hinge.x, -T.hinge.y, -T.hinge.z); bodyPivot.add(db);
  box(9.0, 0.5, 11.0, body, 0, 3.75, -2.0, db);          // floor
  for (const sx of [-1, 1]) box(0.45, 3.9, 11.6, body, sx * 4.5, 5.6, -1.8, db);   // sides
  box(9.0, 5.2, 0.5, body, 0, 6.2, 3.6, db);             // front wall
  box(9.6, 0.4, 4.6, body, 0, 8.75, 5.75, db);           // the canopy over the cab
  for (let i = 0; i < 4; i++) box(0.3, 0.6, 4.4, body, -3.6 + i * 2.4, 8.3, 5.8, db);   // canopy ribs
  box(9.0, 0.6, 1.4, body, 0, 4.3, -7.6, db).rotation.x = -0.5;    // tail
  // ribs on the sides
  for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) box(0.3, 3.8, 0.35, body, sx * 4.82, 5.6, -6.5 + i * 2.6, db);
  // fleet number on the canopy front
  const num = makeLabelPlane(opts.number || '112', 3.2, 1.0); num.position.set(0, 8.75, 8.1); db.add(num);
  // the load in the body
  const loadM = lam('load', 0x6d5643, { flatShading: true });
  const loadG = new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2); loadG.scale(4.2, 2.8, 5.4);
  const load = new THREE.Mesh(loadG, loadM); load.position.set(0, 4.0, -1.8); load.visible = false; load.castShadow = true; db.add(load);
  // hoist cylinders (stretch between the frame and the body)
  const hoist = [];
  for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1, 10), lam('chrome', 0xc0c6cc)); h.castShadow = true; root.add(h); hoist.push({ m: h, sx }); }
  // amber beacon on the canopy
  const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.4, 10), lam('beacon', 0xffa000, { emissive: 0x884400 })); beacon.position.set(4.0, 9.15, 7.0); db.add(beacon);
  root.userData.parts.body = bodyPivot; root.userData.parts.dumpBody = db; root.userData.parts.canopy = num;
  root.userData.wheels = wheels; root.userData.load = load; root.userData.hoist = hoist; root.userData.bodyPivot = bodyPivot;
  root.userData.spin = 0;
  return root;
}
function makeLabelPlane(text, w, h) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 80; const g = c.getContext('2d');
  g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, 256, 80); g.fillStyle = '#fff'; g.font = 'bold 64px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 128, 44);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t }));
}
// pose the truck: steer (rad), wheel travel (m, for the spin), body angle (rad), payload 0..1
export function poseTruck(t, steer, dist, bodyAng, loadFrac) {
  const u = t.userData;
  for (const w of u.wheels.front) { w.pivot.rotation.y = steer; w.spin.rotation.x = dist / TRUCK.tireR; }
  for (const w of u.wheels.rear) w.spin.rotation.x = dist / TRUCK.tireR;
  u.bodyPivot.rotation.x = -bodyAng;
  u.load.visible = loadFrac > 0.01; if (u.load.visible) { const s = Math.max(0.15, Math.sqrt(loadFrac)); u.load.scale.set(Math.min(1, 0.6 + 0.4 * s), s, Math.min(1, 0.5 + 0.5 * s)); }
  // hoist cylinders from the frame (z = -0.5) to the body floor (z = +0.5 in body coords)
  const H = TRUCK.hinge, bz = 0.5 - H.z, by = 3.6 - H.y, c = Math.cos(bodyAng), s = Math.sin(bodyAng);
  const top = new THREE.Vector3(0, H.y + by * c + bz * s, H.z + bz * c - by * s);
  for (const h of u.hoist) {
    const a = new THREE.Vector3(h.sx * 1.6, 2.4, -0.5), b = new THREE.Vector3(h.sx * 1.6, top.y, top.z);
    const L = a.distanceTo(b); h.m.scale.set(1, Math.max(0.1, L), 1); h.m.position.copy(a).add(b).multiplyScalar(0.5);
    h.m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  }
}

export function makePickup(color = 0xf4f4f4) {
  const g = new THREE.Group(), body = lam('pu' + color, color), dark = lam('pud', 0x222222), glass = lam('glass', 0x6f93a8, { transparent: true, opacity: 0.22, depthWrite: false });
  box(2.0, 0.8, 5.6, body, 0, 0.95, 0, g);
  box(1.9, 0.75, 2.4, body, 0, 1.7, 0.6, g);
  box(1.92, 0.55, 2.0, glass, 0, 1.75, 0.65, g);
  box(1.9, 0.5, 0.15, body, 0, 1.6, -2.7, g);
  for (const [x, z] of [[-0.9, 1.8], [0.9, 1.8], [-0.9, -1.7], [0.9, -1.7]]) { const w = cyl(0.42, 0.3, dark, 12); w.rotation.z = Math.PI / 2; w.position.set(x, 0.42, z); g.add(w); }
  box(0.9, 0.15, 0.25, lam('beacon', 0xffa000, { emissive: 0x884400 }), 0, 2.15, 0.9, g);
  // the buggy whip: a tall pole with a flag and a light, so the big trucks can see it
  const whip = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 5.5, 5), lam('whip', 0xdddddd)); whip.position.set(-0.85, 1.2 + 2.75, -2.4); g.add(whip);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6), lam('flag', 0xff3b1a, { side: THREE.DoubleSide, emissive: 0x551100 })); flag.position.set(-0.85, 6.4, -2.85); flag.rotation.y = Math.PI / 2; g.add(flag);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), lam('tipLight', 0xff2a00, { emissive: 0xff2a00 })); tip.position.set(-0.85, 6.8, -2.4); g.add(tip);
  g.userData.whipTop = new THREE.Vector3(-0.85, 6.6, -2.4);
  g.userData.size = { len: 5.6, wid: 2.0 };
  return g;
}
export function makePerson() {
  const g = new THREE.Group();
  const legs = box(0.45, 0.85, 0.28, lam('jeans', 0x2b3550), 0, 0.43, 0, g);
  const vest = box(0.5, 0.65, 0.3, lam('vest', 0xff7a00, { emissive: 0x331100 }), 0, 1.18, 0, g);
  for (const y of [1.0, 1.3]) box(0.52, 0.06, 0.32, lam('refl', 0xeeeeee, { emissive: 0x666666 }), 0, y, 0, g);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), lam('skin', 0xc99a74)); head.position.y = 1.62; g.add(head);
  const hat = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), lam('hat', 0xffffff)); hat.position.y = 1.68; g.add(hat);
  void legs; void vest;
  g.userData.size = { len: 0.6, wid: 0.6 };
  return g;
}
// electric rope shovel: crawlers, a house that swings, a long boom, the dipper (bucket) on a handle
export function makeShovel() {
  const g = new THREE.Group(), body = lam('shov', 0xd9d4c4), dark = lam('frame', 0x2f3134), red = lam('shovR', 0xb8312f);
  for (const sx of [-1, 1]) box(3.0, 3.2, 14, dark, sx * 5, 1.6, 0, g);
  box(8, 2, 9, dark, 0, 3.6, 0, g);
  const house = new THREE.Group(); house.position.y = 4.6; g.add(house);
  box(12, 8, 14, body, 0, 4, -1, house);
  box(12.2, 0.6, 14.2, red, 0, 8.2, -1, house);
  box(3.2, 3.0, 3.2, body, -4.6, 9.6, 5.2, house);   // operator's cab
  box(3.25, 1.2, 0.1, lam('glass', 0x23404f, { transparent: true, opacity: 0.55 }), -4.6, 10.2, 6.85, house);
  // boom (angled up and forward)
  const boom = new THREE.Group(); boom.position.set(0, 4, 6); boom.rotation.x = -0.72; house.add(boom);
  box(2.6, 2.2, 34, red, 0, 0, 17, boom);
  const sheave = cyl(1.6, 2.8, dark); sheave.rotation.z = Math.PI / 2; sheave.position.set(0, 0, 34); boom.add(sheave);
  // handle (stick) + dipper: positioned by poseShovel
  const handle = new THREE.Group(); handle.position.set(0, 1.6, 13); house.add(handle);
  box(1.4, 1.4, 14, dark, 0, 0, 7, handle);
  const dipper = new THREE.Group(); dipper.position.set(0, 0, 14); handle.add(dipper);
  box(5.6, 5.0, 5.0, body, 0, -1.6, 0, dipper);
  box(5.8, 0.4, 0.6, dark, 0, -4.0, 2.4, dipper);
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1, 4), dark); house.add(rope);
  // the rock in the dipper
  const rock = new THREE.Mesh(new THREE.SphereGeometry(2.4, 8, 5), lam('load', 0x6d5643, { flatShading: true })); rock.position.set(0, 0.4, 0); rock.scale.y = 0.6; dipper.add(rock);
  g.userData = { house, handle, dipper, rope, rock, boom, swing: 0 };
  // trailing power cable on the ground
  const cable = new THREE.Mesh(new THREE.TorusGeometry(10, 0.18, 4, 24, Math.PI * 1.2), lam('cable', 0x111111)); cable.rotation.x = Math.PI / 2; cable.position.set(-8, 0.2, -16); g.add(cable);
  return g;
}
// reach: 0 (tucked in) .. 1 (out), lift: 0 (low, digging) .. 1 (high, over the truck)
export function poseShovel(s, swing, reach, lift, full) {
  const u = s.userData; u.house.rotation.y = swing;
  const ang = 0.15 - lift * 0.75; u.handle.rotation.x = ang; u.handle.position.z = 10 + reach * 6;
  u.dipper.rotation.x = -ang - 0.1;
  u.rock.visible = !!full;
  // hoist rope from the boom tip to the dipper
  const tip = new THREE.Vector3(0, 4 + 34 * Math.sin(0.72), 6 + 34 * Math.cos(0.72));
  const dp = new THREE.Vector3(0, 0, 14).applyEuler(u.handle.rotation).add(u.handle.position);
  const L = tip.distanceTo(dp); u.rope.scale.set(1, L, 1); u.rope.position.copy(tip).add(dp).multiplyScalar(0.5);
  u.rope.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dp.clone().sub(tip).normalize());
}
export function makeExcavator() {
  const g = new THREE.Group(), body = lam('exc', 0xe0b21a), dark = lam('frame', 0x2f3134);
  for (const sx of [-1, 1]) box(2.2, 2.4, 10, dark, sx * 3.6, 1.2, 0, g);
  const house = new THREE.Group(); house.position.y = 2.6; g.add(house);
  box(8, 5, 9, body, 0, 2.5, -1, house); box(2.6, 2.6, 2.6, body, -2.4, 6.2, 3, house);
  const boom = new THREE.Group(); boom.position.set(1.2, 4, 3); boom.rotation.x = -0.6; house.add(boom);
  box(1.6, 1.8, 13, body, 0, 0, 6.5, boom);
  const stick = new THREE.Group(); stick.position.set(0, 0, 13); boom.add(stick); stick.rotation.x = 1.9;
  box(1.2, 1.2, 9, body, 0, 0, 4.5, stick);
  const bucket = box(4, 3, 3, dark, 0, -1, 9, stick);
  g.userData = { house, boom, stick, bucket };
  return g;
}
export function makeWaterTruck() {
  const t = makeHaulTruck({ color: 0x3a6fb0, number: 'W2' });
  t.userData.bodyPivot.visible = false;
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 10, 16), lam('tank', 0x3a6fb0)); tank.rotation.x = Math.PI / 2; tank.position.set(0, 6.2, -2); tank.castShadow = true; t.add(tank);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(8, 0.3, 0.3), lam('frame', 0x2f3134)); bar.position.set(0, 2.6, -7.6); t.add(bar);
  t.scale.setScalar(0.75);
  return t;
}
