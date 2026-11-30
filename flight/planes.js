// ==========================================================
//  SKY READY - AEROPLANE MODELS - V1 (draft)
//  makeCessna(colours): a simple high-wing single (like a Cessna 172):
//  fuselage, high wing with struts, tail, moving ailerons, flaps, elevator
//  and rudder, three wheels, propeller (blades when slow, a blur disc when
//  running), nav lights. Local axes: nose = -z, up = +y, origin = centre
//  of gravity; the wheels touch the ground 1.22 m below it.
//  makeCockpit(): what you see from the left seat (cowling, glareshield,
//  window posts, the roof edge). makeFlyingCar(): the FUN skin.
// ==========================================================
import * as THREE from 'three';

const L = (c, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ color: c }, o));
function box(w, h, d, x, y, z, m, parent) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); parent.add(b); return b; }
function frustum(z0, z1, w0, h0, w1, h1, y0, y1, m) {      // a box tapering from (w0, h0) at z0 to (w1, h1) at z1
  const g = new THREE.BoxGeometry(1, 1, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const back = p.getZ(i) > 0, w = back ? w1 : w0, h = back ? h1 : h0, yc = back ? y1 : y0;
    p.setXYZ(i, p.getX(i) * w, yc + p.getY(i) * h, back ? z1 : z0);
  }
  g.computeVertexNormals();
  return new THREE.Mesh(g, m);
}
function strut(a, b, r, m, parent) {
  const d = new THREE.Vector3().subVectors(b, a), len = d.length();
  const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 6), m);
  c.position.copy(a).add(b).multiplyScalar(0.5);
  c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  parent.add(c); return c;
}
function hinged(parent, x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; }

export function makeCessna(col = { body: 0xf4f4f2, trim: 0xc8202a, glass: 0x2a3d52 }) {
  const P = new THREE.Group();
  const body = L(col.body), trim = L(col.trim), glass = L(col.glass), dark = L(0x222222), metal = L(0x9aa0a6);
  const parts = { body: new THREE.Group() }; P.add(parts.body);
  const B = parts.body;
  // cowling and cabin
  B.add(frustum(-2.35, -1.1, 0.85, 0.75, 1.05, 0.95, -0.2, -0.15, body));
  B.add(frustum(-1.1, 1.3, 1.12, 1.7, 1.12, 1.55, 0.1, 0.12, body));
  // tail cone
  B.add(frustum(1.3, 5.7, 1.12, 1.4, 0.22, 0.45, 0.05, 0.45, body));
  // windows: windscreen (sloped), side windows, rear window
  const ws = box(1.06, 0.62, 0.05, 0, 0.62, -0.88, glass, B); ws.rotation.x = -0.75;
  for (const s of [-1, 1]) { box(0.04, 0.5, 1.4, s * 0.57, 0.62, 0.1, glass, B); }
  // stripes
  for (const s of [-1, 1]) { box(0.03, 0.12, 6.6, s * 0.565, -0.2, 2.0, trim, B).scale.x = 1; }
  // wing (white, red tips), ailerons and flaps hinge at the trailing edge (z = 0.85)
  const wingY = 1.0;
  box(11.0, 0.16, 1.15, 0, wingY, 0.12, body, P);
  for (const s of [-1, 1]) box(0.25, 0.17, 1.5, s * 5.45, wingY, 0.25, trim, P);
  parts.ail = [-1, 1].map(s => { const h = hinged(P, s * 4.1, wingY, 0.7); box(2.4, 0.12, 0.4, 0, 0, 0.2, body, h); return h; });
  parts.flap = [-1, 1].map(s => { const h = hinged(P, s * 1.85, wingY - 0.02, 0.7); box(2.4, 0.12, 0.42, 0, 0, 0.21, body, h); return h; });
  // struts
  for (const s of [-1, 1]) strut(new THREE.Vector3(s * 0.55, -0.55, 0.2), new THREE.Vector3(s * 2.7, wingY - 0.05, 0.2), 0.05, body, P);
  // horizontal tail and elevator, fin and rudder
  box(3.4, 0.1, 0.75, 0, 0.42, 5.05, body, P);
  parts.elev = hinged(P, 0, 0.42, 5.42); box(3.2, 0.08, 0.45, 0, 0, 0.22, body, parts.elev);
  const fin = frustum(4.4, 5.55, 0.08, 0.35, 0.08, 1.6, 0.65, 1.3, body); P.add(fin);
  parts.rud = hinged(P, 0, 1.25, 5.55); box(0.07, 1.35, 0.38, 0, 0, 0.19, trim, parts.rud);
  // landing gear
  const wheelG = new THREE.CylinderGeometry(0.3, 0.3, 0.17, 14); wheelG.rotateZ(Math.PI / 2);
  for (const [x, z] of [[-1.25, 0.42], [1.25, 0.42], [0, -1.55]]) {
    const w = new THREE.Mesh(wheelG, dark); w.position.set(x, -0.92, z); P.add(w);
    if (x) strut(new THREE.Vector3(x * 0.4, -0.55, z), new THREE.Vector3(x, -0.92, z), 0.04, metal, P);
    else strut(new THREE.Vector3(0, -0.5, z), new THREE.Vector3(0, -0.92, z), 0.05, metal, P);
    const fair = box(0.26, 0.32, 0.7, x, -0.86, z, x ? trim : body, P); fair.scale.set(1, 1, 1);
  }
  // propeller: spinner, two blades and a blur disc
  const sp = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.42, 12), trim); sp.rotation.x = -Math.PI / 2; sp.position.set(0, -0.15, -2.55); P.add(sp);
  parts.prop = new THREE.Group(); parts.prop.position.set(0, -0.15, -2.42); P.add(parts.prop);
  box(0.12, 1.9, 0.04, 0, 0, 0, dark, parts.prop);
  parts.disc = new THREE.Mesh(new THREE.CircleGeometry(0.95, 28), new THREE.MeshBasicMaterial({ color: 0x333333, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }));
  parts.disc.position.set(0, -0.15, -2.44); P.add(parts.disc);
  // nav lights and the landing light (in the left wing)
  const nav = (c, x) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x, wingY, -0.4); P.add(m); };
  nav(0xff2020, -5.55); nav(0x20ff40, 5.55);
  parts.llight = new THREE.Mesh(new THREE.CircleGeometry(0.12, 10), new THREE.MeshBasicMaterial({ color: 0x444444 })); parts.llight.position.set(-2.2, wingY - 0.02, -0.47); P.add(parts.llight);
  P.userData.parts = parts;
  return P;
}
// move the control surfaces and the propeller (s: { elev, ail, rud, flaps (deg), rpm })
export function animate(P, s, dt) {
  const p = P.userData.parts; if (!p) return;
  if (p.elev) p.elev.rotation.x = s.elev * 0.35;
  if (p.rud) p.rud.rotation.y = -s.rud * 0.4;
  if (p.ail) { p.ail[0].rotation.x = s.ail * 0.3; p.ail[1].rotation.x = -s.ail * 0.3; }
  if (p.flap) for (const f of p.flap) f.rotation.x = -s.flaps * Math.PI / 180;
  if (p.prop) { p.prop.rotation.z += (s.rpm / 60) * Math.PI * 2 * dt; p.prop.visible = s.rpm < 900; }
  if (p.disc) p.disc.visible = s.rpm >= 600;
  if (p.llight) p.llight.material.color.setHex(s.light ? 0xffffee : 0x444444);
}

// what you see from the left seat (Three local of the plane; the eye is at (-0.3, 0.55, -0.15))
export function makeCockpit(col = 0xf4f4f2) {
  const C = new THREE.Group();
  const frame = L(0x2d3136), dash = L(0x1c1d20), cowl = L(col === 0xf4f4f2 ? 0xc9ccd0 : col);
  C.userData.cowl = cowl;
  // cowling (top seen over the panel) and the glareshield
  C.add(frustum(-2.35, -1.05, 0.8, 0.5, 1.0, 0.5, -0.16, -0.1, cowl));
  box(0.08, 0.02, 1.2, 0, 0.155, -1.7, L(0xc8202a), C);   // a red stripe down the middle of the cowling helps line up
  box(1.22, 0.1, 0.5, 0, 0.16, -0.85, dash, C);
  // windscreen posts, header, door posts, sills
  for (const s of [-1, 1]) {
    strut(new THREE.Vector3(s * 0.62, 0.2, -1.0), new THREE.Vector3(s * 0.6, 0.95, -0.4), 0.022, frame, C);
    strut(new THREE.Vector3(s * 0.6, 0.25, 0.45), new THREE.Vector3(s * 0.6, 0.95, 0.45), 0.04, frame, C);
    box(0.06, 0.06, 1.6, s * 0.6, 0.27, -0.25, frame, C);
  }
  box(1.25, 0.12, 0.3, 0, 0.98, -0.3, frame, C);
  box(1.3, 0.03, 1.3, 0, 1.02, 0.25, L(0x8a8f96), C);     // roof liner
  // a small magnetic compass at the top of the windscreen
  box(0.12, 0.09, 0.09, 0, 0.88, -0.42, dash, C);
  return C;
}

// FUN: a cartoon flying car (same flight model)
export function makeFlyingCar(col = 0xe0332b) {
  const P = new THREE.Group();
  const body = L(col), glass = L(0x2a3d52), dark = L(0x202020), wing = L(0xffd23a), chrome = L(0xd8dde2);
  const parts = { body: new THREE.Group() }; P.add(parts.body);
  box(1.9, 0.7, 4.3, 0, -0.45, 0.1, body, parts.body);
  box(1.6, 0.6, 2.0, 0, 0.18, 0.35, body, parts.body);
  const ws = box(1.5, 0.5, 0.05, 0, 0.2, -0.75, glass, parts.body); ws.rotation.x = -0.6;
  for (const s of [-1, 1]) box(0.04, 0.4, 1.6, s * 0.81, 0.2, 0.4, glass, parts.body);
  box(1.7, 0.18, 0.2, 0, -0.55, -2.1, chrome, parts.body);       // bumper
  for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.CircleGeometry(0.16, 12), new THREE.MeshBasicMaterial({ color: 0xffffcc })); h.position.set(s * 0.6, -0.35, -2.06); h.rotation.y = Math.PI; P.add(h); }
  // stubby wings and a tail
  box(7.2, 0.12, 1.2, 0, -0.25, 0.3, wing, P);
  parts.ail = [-1, 1].map(s => { const h = hinged(P, s * 2.8, -0.25, 0.9); box(1.4, 0.1, 0.35, 0, 0, 0.17, wing, h); return h; });
  parts.flap = [-1, 1].map(s => { const h = hinged(P, s * 1.5, -0.27, 0.9); box(1.0, 0.1, 0.35, 0, 0, 0.17, wing, h); return h; });
  box(2.6, 0.08, 0.6, 0, 0.55, 2.3, wing, P);
  parts.elev = hinged(P, 0, 0.55, 2.6); box(2.4, 0.06, 0.3, 0, 0, 0.15, wing, parts.elev);
  box(0.08, 0.9, 0.7, 0, 0.95, 2.2, wing, P);
  parts.rud = hinged(P, 0, 0.95, 2.55); box(0.06, 0.8, 0.3, 0, 0, 0.15, body, parts.rud);
  const wheelG = new THREE.CylinderGeometry(0.34, 0.34, 0.25, 14); wheelG.rotateZ(Math.PI / 2);
  for (const [x, z] of [[-0.95, -1.5], [0.95, -1.5], [-0.95, 1.4], [0.95, 1.4]]) { const w = new THREE.Mesh(wheelG, dark); w.position.set(x, -0.88, z); P.add(w); }
  // propeller on the roof (silly)
  parts.prop = new THREE.Group(); parts.prop.position.set(0, 0.62, -0.95); P.add(parts.prop);
  box(0.1, 1.4, 0.04, 0, 0, 0, dark, parts.prop);
  parts.disc = new THREE.Mesh(new THREE.CircleGeometry(0.7, 20), new THREE.MeshBasicMaterial({ color: 0x333333, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }));
  parts.disc.position.copy(parts.prop.position); P.add(parts.disc);
  P.userData.parts = parts;
  return P;
}
