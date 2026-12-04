// ==========================================================
//  BOAT READY - LAKE TRAFFIC - V1  (script #5, build bt-4, Dec 3 2026)
//  Rory: "For the boating one, you got to put more stuff in the water. There's got to be people swimming.
//  You got to have people canoeing, kayaking, other boats coming and going. Otherwise, it's just a boring
//  drive in the lake. And then take points off if you're... I think you're supposed to pass to the right of
//  another boat coming on, and I think you have to slow down when there's canoes ..."
//  Swimmers (landing swim area + a swim raft off Twin Pines), canoes and kayaks with paddles, powerboats on
//  routes (one leaves and comes back to the ramp), a sailboat, and a "meeting" boat that comes at you head-on
//  in Lessons 3 and 7. The other boats follow the rules themselves (keep right, slow near paddlers, give way).
//  Rules scored (Transport Canada Safe Boating Guide / Collision Regulations):
//    head-on wrong side -2, head-on closer than 12 m -1, crossing ahead of a boat on your right -2, overtaking too
//    close -1, power gives way to sail -1, too fast within 30 m of paddlers or swimmers -1, too close to a
//    canoe/kayak -1, within 12 m of a swimmer -3, hitting another boat -2, hitting a paddler or swimmer -3.
//  World: x = east, z = south, heading 0 = north. Forward = (sin h, -cos h), starboard = (cos h, sin h).
// ==========================================================
import * as THREE from 'three';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));
const fwd = h => [Math.sin(h), -Math.cos(h)];
const right = h => [Math.cos(h), Math.sin(h)];
const KMH = 3.6;
const lam = c => new THREE.MeshLambertMaterial({ color: c });

// ---------- models (original, low-poly) ----------
const SKIN = [0xe0b48c, 0xc68e62, 0x8d5a3b, 0xf1c9a5];
function lensShape(len, wid, n) {
  const pts = []; for (let i = 0; i <= n; i++) { const t = i / n; pts.push([wid * Math.sin(Math.PI * t), -len / 2 + len * t]); }
  return pts.concat(pts.slice(1, -1).reverse().map(p => [-p[0], p[1]]));
}
function hullMesh(pts, depth, matTop, matSide, y) {
  const sh = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], -p[1])));
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 1 });
  g.rotateX(-Math.PI / 2); g.translate(0, y, 0);
  return new THREE.Mesh(g, [matTop, matSide]);
}
function paddler(vest, skin) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.55, 8), lam(vest)); body.position.y = 0.28; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), lam(skin)); head.position.y = 0.68; g.add(head);
  const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.03, 10), lam(0xf3e7c6)); hat.position.y = 0.77; g.add(hat);
  return g;
}
function bladePaddle(len, two) {
  const g = new THREE.Group(), wood = lam(0xc89b5e), blade = lam(two ? 0xf4c20d : 0x8b5a2b);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, len, 5), wood); g.add(shaft);
  const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.42, 0.03), blade); b1.position.y = -len / 2; g.add(b1);
  if (two) { const b2 = b1.clone(); b2.position.y = len / 2; b2.rotation.y = Math.PI / 2; g.add(b2); }
  return g;
}
function makeCanoe(color) {
  const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner);
  inner.add(hullMesh(lensShape(5, 0.45, 14), 0.42, lam(0x3b2716), lam(color), -0.15));
  const pads = [];
  [-1.5, 1.5].forEach((z, i) => {
    const p = paddler(i ? 0xf26b12 : 0xfacc15, SKIN[(i + 1) % 4]); p.position.set(0, 0.08, z); p.scale.setScalar(0.9); inner.add(p);
    const pv = new THREE.Group(); pv.position.set(i ? 0.42 : -0.42, 0.55, z - 0.2); const pd = bladePaddle(1.45, false); pd.position.y = -0.4; pv.add(pd); inner.add(pv);
    pads.push({ pv, side: i ? 1 : -1, ph: i * 0.6 });
  });
  g.userData = { inner, pads, kind: 'canoe' };
  return g;
}
function makeKayak(color) {
  const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner);
  inner.add(hullMesh(lensShape(3.8, 0.33, 14), 0.3, lam(color), lam(color), -0.12));
  const ck = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.05, 10), lam(0x111111)); ck.position.y = 0.19; ck.scale.z = 1.6; inner.add(ck);
  const p = paddler(0xf26b12, SKIN[Math.floor(Math.random() * 4)]); p.position.set(0, 0.05, 0.1); p.scale.setScalar(0.85); inner.add(p);
  const pv = new THREE.Group(); pv.position.set(0, 0.6, -0.25); const pd = bladePaddle(2.2, true); pd.rotation.z = Math.PI / 2; pv.add(pd); inner.add(pv);
  g.userData = { inner, pads: [{ pv, kayak: true, ph: 0 }], kind: 'kayak' };
  return g;
}
function makeSailboat() {
  const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner);
  inner.add(hullMesh(lensShape(6.5, 1.15, 14), 0.9, lam(0xd8cdb5), lam(0xf8f8f4), -0.4));
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.45, 1.9), lam(0xf8f8f4)); cab.position.set(0, 0.7, -0.2); inner.add(cab);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 8.5, 6), lam(0xcccccc)); mast.position.set(0, 4.7, -0.6); inner.add(mast);
  const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.7, 5), lam(0xcccccc)); boom.rotation.x = Math.PI / 2; boom.position.set(0, 1.35, 0.75); inner.add(boom);
  const tri = (a, b, c, col) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c], 3)); geo.computeVertexNormals();
    return new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: col, side: THREE.DoubleSide })); };
  const sails = new THREE.Group(); sails.position.set(0, 0, -0.6); inner.add(sails);
  sails.add(tri([0, 1.4, 0], [0, 8.6, 0], [0, 1.4, 2.7], 0xffffff));
  sails.add(tri([0, 1.2, -0.05], [0, 7.6, -0.05], [0, 1.0, -2.6], 0xd9482b));
  const p = paddler(0x1d4ed8, SKIN[0]); p.position.set(0.35, 0.45, 2.2); inner.add(p);
  g.userData = { inner, sails, kind: 'sail' };
  return g;
}
function makeSwimmer(i) {
  const g = new THREE.Group();
  const capC = [0xfacc15, 0xf472b6, 0xf97316, 0x22d3ee, 0xa3e635, 0xffffff][i % 6];
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), lam(SKIN[i % 4])); head.position.y = 0.1; g.add(head);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 6, 0, 6.3, 0, 1.3), lam(capC)); cap.position.y = 0.12; g.add(cap);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.9, 7), new THREE.MeshLambertMaterial({ color: 0x1e3a5f, transparent: true, opacity: 0.55 }));
  body.rotation.x = Math.PI / 2 - 0.25; body.position.set(0, -0.15, 0.5); g.add(body);
  const arms = [-1, 1].map(s => { const pv = new THREE.Group(); pv.position.set(s * 0.22, 0, 0.12); const a = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.62, 0.09), lam(SKIN[i % 4])); a.position.y = 0.31; pv.add(a); g.add(pv); return pv; });
  const splash = new THREE.Mesh(new THREE.RingGeometry(0.25, 0.55, 14), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide }));
  splash.rotation.x = -Math.PI / 2; splash.position.y = 0.03; g.add(splash);
  g.scale.setScalar(1.35);
  g.userData = { arms, splash, kind: 'swim' };
  return g;
}

// ---------- where everything goes ----------
// Every route was checked against the lake: open water, no shoals, 35 m+ from shore for powerboats.
const POWER_ROUTES = [
  { name: 'North shore', color: 0x0891b2, u: 12, loop: false, pts: [[-60, -720], [380, -660], [700, -610], [880, -400]] },
  // Lesson 3's route, run the other way round, so you meet it coming toward you
  { name: 'Island loop', color: 0x7c3aed, u: 11, loop: true, pts: [[-300, -650], [-560, -560], [-760, -560], [-1000, -300], [-1060, -160], [-960, 180], [-660, 170], [-330, 60], [-290, -420]], start: 4 },
  // Kilvert Lake and back: slows to 10 km/h in the channel and keeps to its right (red on its right going in)
  { name: 'Kilvert run', color: 0xbe123c, u: 11, loop: true, pts: [[850, -420], [960, -100], [1080, -92], [1550, -92], [1700, -300], [1560, -110], [1080, -110], [960, -112]] },
  { name: 'Echo Bay', color: 0x15803d, u: 10, loop: true, pts: [[330, 800], [200, 900], [240, 1120], [360, 920]] },
  // leaves the launch ramp at idle, goes out, comes back in and sits at the ramp for a while
  { name: 'Ramp boat', color: 0xea580c, u: 10, loop: false, pause: 45, pts: [[-232, -893], [-232, -780], [-120, -640], [200, -560]] }
];
const SAIL_ROUTES = [{ u: 2.6, loop: true, pts: [[-100, -560], [100, -640], [0, -760], [-150, -700]] }];
const PADDLE_ROUTES = [
  { k: 'canoe', color: 0xb4532a, u: 1.1, loop: false, pts: [[-140, -850], [60, -860]] },            // along the north shore, east of the landing
  { k: 'kayak', color: 0xdc2626, u: 1.3, loop: false, pts: [[-400, -240], [-250, -200]] },          // crossing between Big Island and Gull Rock (Lesson 3)
  { k: 'kayak', color: 0x2563eb, u: 1.2, loop: true, pts: [[400, -420], [210, -230], [20, -420], [210, -610]] },   // round Pine Island
  { k: 'canoe', color: 0x15803d, u: 1.0, loop: true, pts: [[1700, -380], [1820, -300], [1750, -200]] },  // Kilvert Lake
  { k: 'canoe', color: 0x6d28d9, u: 1.0, loop: false, pts: [[-700, -790], [-520, -800]] }           // west of the landing
];
const SWIM_SPOTS = [
  [-395, -885], [-382, -874], [-370, -892], [-360, -878], [-350, -888], [-376, -868],   // landing swim area (inside the white buoys)
  [246, 196], [256, 203], [240, 206]                                                     // off the swim raft at Twin Pines
];
export const RAFT = { x: 250, z: 200 };

export function createTraffic(scene, W, api) {
  const V = [];
  // wake foam for the other boats
  const foamG = new THREE.CircleGeometry(1, 10); foamG.rotateX(-Math.PI / 2);
  const foam = []; for (let i = 0; i < 140; i++) { const m = new THREE.Mesh(foamG, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; scene.add(m); foam.push({ m, life: 0 }); }
  let foamI = 0;
  function puff(x, z, vx, vz, s) { const F = foam[foamI++ % foam.length]; F.life = 1; F.vx = vx; F.vz = vz; F.s = s; F.m.position.set(x, 0.05, z); F.m.visible = true; }

  function routeObj(kind, mesh, r, extra) {
    const wi = r.start || 0, nx = r.pts[(wi + 1) % r.pts.length];
    const o = Object.assign({ kind, mesh, pts: r.pts, loop: r.loop, wi: (wi + 1) % r.pts.length, dir: 1, uMax: r.u, u: r.u * 0.6, off: 0, offT: 0, slow: 1, pause: 0, pauseLen: r.pause || 0, t: Math.random() * 10, active: true, name: r.name || kind }, extra || {});
    o.x = r.pts[wi][0]; o.z = r.pts[wi][1]; o.h = Math.atan2(nx[0] - o.x, -(nx[1] - o.z));
    scene.add(mesh); V.push(o); return o;
  }
  POWER_ROUTES.forEach(r => { const m = api.makeBoat(r.color, 2); m.userData.people[0].visible = true; routeObj('power', m, r); });
  SAIL_ROUTES.forEach(r => routeObj('sail', makeSailboat(), r));
  PADDLE_ROUTES.forEach(r => routeObj(r.k, r.k === 'canoe' ? makeCanoe(r.color) : makeKayak(r.color), r));
  SWIM_SPOTS.forEach((s, i) => { const o = { kind: 'swim', mesh: makeSwimmer(i), x: s[0], z: s[1], ax: s[0], az: s[1], h: Math.random() * 6.28, u: 0, t: Math.random() * 10, active: true, tread: i % 3 === 2 }; scene.add(o.mesh); V.push(o); });
  // swim raft off Twin Pines
  const raft = new THREE.Mesh(new THREE.BoxGeometry(3, 0.35, 3), lam(0xb08a5a)); raft.position.set(RAFT.x, 0.12, RAFT.z); scene.add(raft);
  const ladder = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.08), lam(0xcccccc)); ladder.position.set(RAFT.x, 0.1, RAFT.z + 1.55); scene.add(ladder);
  // the "meeting" boat: shows up ahead of you and comes toward you (Lessons 3 and 7)
  const meetMesh = api.makeBoat(0xf59e0b, 2); meetMesh.userData.people[0].visible = true;
  const meet = { kind: 'power', mesh: meetMesh, pts: null, loop: false, wi: 1, dir: 1, uMax: 10, u: 10, off: 0, offT: 0, slow: 1, pause: 0, pauseLen: 0, t: 0, active: false, meet: true, name: 'Oncoming boat' };
  meetMesh.visible = false; scene.add(meetMesh); V.push(meet);
  const S = { meetCool: 25, hints: {}, encs: [] };

  // ---------- moving ----------
  function steerTo(o, tx, tz, rate, dt) {
    const want = Math.atan2(tx - o.x, -(tz - o.z));
    o.h = wrapA(o.h + clamp(wrapA(want - o.h), -rate * dt, rate * dt));
  }
  function nextWp(o) {
    if (o.loop) { o.wi = (o.wi + o.dir + o.pts.length) % o.pts.length; return; }
    const n = o.wi + o.dir;
    if (n < 0 || n >= o.pts.length) {
      if (o.meet) { o.active = false; o.mesh.visible = false; return; }
      o.dir = -o.dir; if (o.pauseLen && n < 0) o.pause = o.pauseLen;
    }
    o.wi += o.dir;
  }
  function yieldToPlayer(o, P) {
    // the other boats follow the rules too, and won't run you down
    const dx = P.x - o.x, dz = P.z - o.z, d = Math.hypot(dx, dz);
    o.offT = 0; o.slow = 1;
    if (d > 260 || !api.running()) return;
    const pf = fwd(P.h), of = fwd(o.h), or = right(o.h);
    const rvx = pf[0] * P.u - of[0] * o.u, rvz = pf[1] * P.u - of[1] * o.u, rv2 = rvx * rvx + rvz * rvz;
    const tc = rv2 > 0.01 ? -(dx * rvx + dz * rvz) / rv2 : 1e9;
    const cpa = Math.hypot(dx + rvx * Math.max(0, tc), dz + rvz * Math.max(0, tc));
    const brg = wrapA(Math.atan2(dx, -dz) - o.h);                 // where you are, seen from the other boat's bow
    const hd = Math.abs(wrapA(P.h - o.h));
    if (o.kind === 'power' && Math.abs(brg) < 0.45 && hd > 2.5 && d < 230 && P.u > 0.5) o.offT = W.zoneAt(o.x, o.z) ? 0 : 11;   // (in the buoyed channel it already keeps right)   // head-on: it keeps to ITS right
    else if (o.kind === 'power' && brg > 0.15 && brg < 1.96 && tc > 0 && tc < 22 && cpa < 30) o.slow = 0.25;   // you're on its starboard side: it gives way
    else if (o.kind === 'power' && Math.abs(brg) < 0.6 && hd < 0.6 && d < 60 && o.u > P.u) o.slow = clamp(P.u / o.uMax * 0.8, 0.2, 1);   // it won't run up your stern
    if (o.offT && (dx * or[0] + dz * or[1]) > 2 && d < 120) o.offT = o.off;   // you swung onto ITS right side (the wrong way): it stops moving over so it doesn't steer into you
    if (tc > 0 && tc < 5 && cpa < 9) o.slow = Math.min(o.slow, 0.12);   // last-moment: anyone slows to avoid a collision
  }
  function moveRouted(o, P, dt) {
    if (o.pause > 0) { o.pause -= dt; o.u = 0; return; }
    const wp = o.pts[o.wi]; let tx = wp[0], tz = wp[1];
    if (o.kind === 'power' || o.kind === 'sail') yieldToPlayer(o, P);
    o.off += clamp(o.offT - o.off, -2.5 * dt, 2.5 * dt);
    if (o.off) {   // follow a line parallel to the route, shifted to the boat's right (starboard)
      const pi = o.loop ? (o.wi - o.dir + o.pts.length) % o.pts.length : clamp(o.wi - o.dir, 0, o.pts.length - 1), a = o.pts[pi];
      const sx = wp[0] - a[0], sz = wp[1] - a[1], sl = Math.hypot(sx, sz) || 1, ux = sx / sl, uz = sz / sl;
      const along = clamp((o.x - a[0]) * ux + (o.z - a[1]) * uz + 45, 0, sl);
      tx = a[0] + ux * along + Math.cos(Math.atan2(sx, -sz)) * o.off; tz = a[1] + uz * along + Math.sin(Math.atan2(sx, -sz)) * o.off;
    }
    const rate = o.kind === 'power' ? 0.45 : o.kind === 'sail' ? 0.25 : 0.35;
    steerTo(o, tx, tz, rate, dt);
    let uT = o.uMax * o.slow;
    if (o.kind === 'power') {
      if (W.zoneAt(o.x, o.z) || W.shoreDist(o.x, o.z) < 32) uT = Math.min(uT, 2.5);        // it obeys the 10 km/h rules too
      for (const q of V) if ((q.kind === 'canoe' || q.kind === 'kayak' || q.kind === 'swim') && Math.abs(q.x - o.x) < 40 && Math.abs(q.z - o.z) < 40) { uT = Math.min(uT, 2.5); break; }
      const turn = Math.abs(wrapA(Math.atan2(wp[0] - o.x, -(wp[1] - o.z)) - o.h)); if (turn > 0.9) uT = Math.min(uT, 4);
    }
    o.u += clamp(uT - o.u, -2.5 * dt, 1.6 * dt);
    const f = fwd(o.h); o.x += f[0] * o.u * dt; o.z += f[1] * o.u * dt;
    if (Math.hypot(wp[0] - o.x, wp[1] - o.z) < (o.kind === 'power' ? 14 : 6)) nextWp(o);
  }
  function update(dt, P) {
    const near = (o, r) => Math.abs(o.x - P.x) < r && Math.abs(o.z - P.z) < r;
    for (const o of V) {
      if (!o.active) continue;
      o.t += dt;
      if (o.kind === 'swim') {
        o.x = o.ax + Math.sin(o.t * 0.11) * 3; o.z = o.az + Math.cos(o.t * 0.09) * 2.5; o.h = o.t * 0.1 + (o.tread ? 0 : 1.57);
        if (!near(o, 400)) continue;
        const m = o.mesh, a = m.userData.arms;
        m.position.set(o.x, Math.sin(o.t * 2.3) * 0.06, o.z); m.rotation.y = -o.h;
        if (o.tread) { a[0].rotation.set(0, 0, 1.3 + Math.sin(o.t * 3) * 0.3); a[1].rotation.set(0, 0, -1.3 - Math.sin(o.t * 3) * 0.3); }
        else { a[0].rotation.set(-o.t * 3.2, 0, 0); a[1].rotation.set(-o.t * 3.2 + Math.PI, 0, 0); }
        const sp = m.userData.splash; sp.scale.setScalar(1 + (o.t * 1.6 % 1) * 1.2); sp.material.opacity = 0.6 * (1 - o.t * 1.6 % 1);
        continue;
      }
      moveRouted(o, P, dt);
      const m = o.mesh; if (!near(o, 1500)) { m.visible = false; continue; } m.visible = true;
      m.position.set(o.x, 0.02 + Math.sin(o.t * 1.8 + o.x) * 0.035, o.z); m.rotation.y = -o.h;
      const ud = m.userData;
      if (o.kind === 'power') {
        ud.motor && (ud.motor.children[2].rotation.y += dt * (5 + o.u * 3));
        m.children[0].rotation.x = o.u > 5 ? 0.05 : 0.01;
        if (o.u > 2 && near(o, 350)) { o.ft = (o.ft || 0) + dt; if (o.ft > 0.14) { o.ft = 0; const f = fwd(o.h), r = right(o.h);
          for (const s of [-1, 1]) puff(o.x - f[0] * 2.6 + r[0] * s * 0.7, o.z - f[1] * 2.6 + r[1] * s * 0.7, r[0] * s * 0.07 * o.u, r[1] * s * 0.07 * o.u, 0.4); } }
      } else if (o.kind === 'sail') { ud.inner.rotation.z = -0.1; ud.sails.rotation.y = 0.35 * Math.sin(o.t * 0.05); }
      else {
        ud.inner.rotation.z = Math.sin(o.t * 1.6) * 0.03;
        ud.pads.forEach(p => {
          const a = o.t * 2.4 + p.ph;
          if (p.kayak) { p.pv.rotation.set(Math.sin(a) * 0.6, 0, Math.sin(a) * 0.45); }
          else { p.pv.rotation.set(Math.sin(a) * 0.7, 0, p.side * (0.25 + Math.max(0, Math.cos(a)) * 0.2)); }
        });
      }
    }
    foam.forEach(F => { if (F.life <= 0) return; F.life -= dt * 0.55; F.s += dt * 0.8; F.m.position.x += F.vx * dt; F.m.position.z += F.vz * dt; F.m.scale.setScalar(F.s); F.m.material.opacity = Math.max(0, F.life) * 0.35; if (F.life <= 0) F.m.visible = false; });
    tryMeet(dt, P);
  }

  // ---------- the meeting boat ----------
  function clearLine(x0, z0, x1, z1, minShore) {
    const L = Math.hypot(x1 - x0, z1 - z0);
    for (let t = 0; t <= 1; t += 8 / L) { const x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
      if (W.isLand(x, z) || W.shoal(x, z) || W.zoneAt(x, z) || W.keepOutAt(x, z) || W.shoreDist(x, z) < minShore) return false; }
    return true;
  }
  function spawnMeet(P, force, dir) {
    const hh = dir === undefined ? P.h : dir, f = fwd(hh), D = 330, sx = P.x + f[0] * D, sz = P.z + f[1] * D, ex = P.x - f[0] * 260, ez = P.z - f[1] * 260;
    if (!force && !(clearLine(P.x, P.z, sx, sz, 40) && clearLine(P.x, P.z, ex, ez, 30))) return false;
    for (const q of V) if (q !== meet && q.kind === 'power' && Math.hypot(q.x - sx, q.z - sz) < 260) { if (!force) return false; }
    Object.assign(meet, { x: sx, z: sz, h: wrapA(hh + Math.PI), pts: [[sx, sz], [ex, ez]], wi: 1, dir: 1, u: 10, off: 0, offT: 0, active: true, t: 0 });
    meet.mesh.visible = true; return true;
  }
  function tryMeet(dt, P) {
    if (meet.active || !api.running()) return;
    S.meetCool -= dt; if (S.meetCool > 0) return;
    if (![2, 6].includes(api.lessonIdx()) || api.inEnc()) return;
    const mk = api.marker(); if (!mk || P.u < 5) return;
    const want = Math.atan2(mk.x - P.x, -(mk.z - P.z));
    if (Math.abs(wrapA(want - P.h)) > 0.2 || Math.hypot(mk.x - P.x, mk.z - P.z) < 280) return;
    S.meetCool = spawnMeet(P, false, want) ? 80 : 4;   // it comes down the line you're steering to the marker
  }

  // ---------- the rules (scored) ----------
  const T = { paddleT: 0, swimT: 0 };
  function hint(key, title, body) { if (S.hints[key]) return; S.hints[key] = true; api.tip(title, body, true); }
  function judge(dt, P) {
    const kmh = Math.abs(P.u) * KMH;
    let nearPaddle = null, nearSwim = null;
    const pf = fwd(P.h), pr = right(P.h);
    for (const o of V) {
      if (!o.active) continue;
      const dx = o.x - P.x, dz = o.z - P.z;
      if (Math.abs(dx) > 260 || Math.abs(dz) > 260) { if (o.enc) o.enc = null; continue; }
      const d = Math.hypot(dx, dz);
      // ----- swimmers -----
      if (o.kind === 'swim') {
        if (d < 70) hint('swim', 'Swimmers ahead', 'People are swimming. Slow to <b>10 km/h</b> within 30 m and keep well clear. A swimmer\'s head is hard to see.');
        if (d < 30 && (!nearSwim || d < nearSwim.d)) nearSwim = { o, d };
        if (d < 3 && api.mistake('swimHit', 'You hit a swimmer', 'This is the worst thing that can happen on a lake. Swimmers are hard to see: slow right down and keep a sharp lookout near beaches and swim rafts.', 6, 3)) api.crash();
        else if (d < 12) api.mistake('swimClose', 'Too close to a swimmer', 'Keep well away from swimmers and swimming areas. Even canoes and kayaks can hurt a swimmer. Give them lots of room.', 15, 3);
        continue;
      }
      // ----- canoes and kayaks -----
      if (o.kind === 'canoe' || o.kind === 'kayak') {
        const nm = o.kind === 'canoe' ? 'canoe' : 'kayak';
        if (d < 80) hint('paddle', 'Paddlers ahead', `A ${nm}. Slow to <b>10 km/h</b> within 30 m so your wake doesn't swamp it, and give it lots of room. Paddlers can't get out of your way quickly.`);
        if (d < 30 && (!nearPaddle || d < nearPaddle.d)) nearPaddle = { o, d };
        if (d < 3.6) { if (api.mistake('padHit', 'You hit a ' + nm, 'Paddlers sit low and move slowly. Slow down and steer well clear of canoes and kayaks.', 6, 3)) api.crash(); }
        else if (d < 8 && Math.abs(P.u) > 0.4) api.mistake('padClose', 'Too close to a ' + nm, 'Leave paddlers lots of room. Pass slowly and wide.', 15);
        continue;
      }
      // ----- other boats (power and sail) -----
      if (d < 5.5) { if (api.mistake('aiHit2', 'Collision with another boat', 'Keep a proper lookout at all times, and act early to keep well clear of other boats.', 6, 2)) api.crash(); continue; }
      const of = fwd(o.h);
      const rvx = of[0] * o.u - pf[0] * P.u, rvz = of[1] * o.u - pf[1] * P.u;   // the other boat's motion relative to you
      const closing = dx * rvx + dz * rvz < 0;
      const rv2 = rvx * rvx + rvz * rvz, tc = rv2 > 0.01 ? -(dx * rvx + dz * rvz) / rv2 : 1e9;
      const cpa = Math.hypot(dx + rvx * Math.max(0, tc), dz + rvz * Math.max(0, tc));
      if (!o.enc) {
        if (d > 220 || !closing || Math.abs(P.u) < 1.5) continue;
        const brg = wrapA(Math.atan2(dx, -dz) - P.h), hd = wrapA(o.h - P.h);
        let type = null;
        if (o.kind === 'sail') { if (cpa < 45) type = 'sail'; }
        else if (Math.abs(brg) < 0.4 && Math.abs(wrapA(hd - Math.PI)) < 0.5) type = 'headon';
        else if (brg > 0.15 && brg < 1.96 && Math.abs(hd) > 0.5 && Math.abs(hd) < 2.75 && cpa < 40) type = 'crossR';
        else if (Math.abs(brg) < 0.7 && Math.abs(hd) < 0.6 && P.u > o.u + 1 && cpa < 30) type = 'overtake';
        else if (brg < -0.15 && brg > -1.96 && cpa < 40 && Math.abs(hd) > 0.5) type = 'crossL';
        if (!type) continue;
        o.enc = { type, min: d, judged: false, prevLat: null };
        if (type === 'headon') hint('headon', 'Boat coming head-on', '<b>Keep to the right.</b> Turn a little to starboard (right) early, so you pass <b>port to port</b> (left side to left side).');
        if (type === 'crossR') hint('crossR', 'Boat crossing from your right', 'A boat on your <b>starboard (right)</b> side has the right of way. <b>Give way</b>: slow down or turn right and pass behind it.');
        if (type === 'crossL') hint('crossL', 'Boat crossing from your left', 'You are the <b>stand-on</b> boat: keep your course and speed, and watch that it gives way. Be ready to slow down if it doesn\'t.');
        if (type === 'overtake') hint('overtake', 'Overtaking', '<b>The boat overtaking keeps clear.</b> Pass with lots of room, and don\'t cut back in front of it.');
        if (type === 'sail') hint('sail', 'Sailboat', '<b>Power gives way to sail.</b> Slow down or change course early and pass well clear, never across its bow.');
      }
      const E = o.enc; E.min = Math.min(E.min, d);
      const or = right(o.h), s = (P.x - o.x) * of[0] + (P.z - o.z) * of[1], lat = (P.x - o.x) * or[0] + (P.z - o.z) * or[1];
      const crossedBow = E.prevLat !== null && Math.sign(lat) !== Math.sign(E.prevLat) && s > 0;
      E.prevLat = lat;
      if (!E.judged && E.type === 'headon' && d > E.min + 3 && E.min < 130) {
        E.judged = true;
        const side = dx * pr[0] + dz * pr[1];
        if (side > 0) api.mistake('hoWrong', 'Head-on: passed on the wrong side', 'Meeting head-on, <b>both boats turn right (starboard)</b> and pass port to port: left side to left side. You passed starboard to starboard.', 20, 2);
        else if (E.min < (W.zoneAt(P.x, P.z) ? 8 : 12)) api.mistake('hoClose', 'Head-on: passed too close', W.zoneAt(P.x, P.z) ? 'You passed on the correct side, but too close. In a buoyed channel, <b>keep to the right-hand side</b> of the channel so boats coming the other way have room.' : 'You passed on the correct side, but too close. Turn to starboard <b>early and clearly</b> so the other driver sees it, and leave lots of room.', 20);
        else api.tip('✔ Head-on done right', 'You kept to the right and passed port to port with room to spare.', true);
      }
      if (!E.judged && E.type === 'crossR' && crossedBow && s < 90) { E.judged = true; api.mistake('crossR', 'Didn\'t give way to the boat on your right', 'A boat on your <b>starboard (right)</b> side has the right of way. You crossed in front of it. Slow down, or turn right and pass <b>behind</b> it.', 20, 2); }
      if (!E.judged && E.type === 'sail' && ((crossedBow && s < 60) || E.min < 15)) { E.judged = true; api.mistake('sail', 'Didn\'t give way to a sailboat', '<b>Power gives way to sail.</b> A sailboat can\'t speed up or turn quickly. Pass well clear and behind it, never across its bow.', 20); }
      if (!E.judged && E.type === 'overtake' && E.min < 10 && s > -3) { E.judged = true; api.mistake('overtake2', 'Overtook too close', 'The overtaking boat must keep well clear of the boat it passes. Leave lots of room and don\'t cut back in front.', 20); }
      if (d > E.min + 25 || d > 200) {
        if (!E.judged) {
          if (E.type === 'crossR' && E.min < 80) api.tip('✔ You gave way', 'The boat on your right had the right of way, and you let it pass.', true);
          if (E.type === 'sail' && E.min < 80) api.tip('✔ You gave way to the sailboat', 'Power gives way to sail. Nicely done.', true);
          if (E.type === 'overtake' && E.min < 60) api.tip('✔ Clean pass', 'You kept well clear of the slower boat while you passed.', true);
        }
        o.enc = null;
      }
    }
    // wake near paddlers and swimmers: 10 km/h within 30 m (a 1 s grace to slow down)
    if (nearPaddle && kmh > 12) { T.paddleT += dt; if (T.paddleT > 1 && api.mistake('padWake', 'Too fast near a ' + (nearPaddle.o.kind === 'canoe' ? 'canoe' : 'kayak'), 'Slow to <b>10 km/h within 30 m</b> of canoes and kayaks. Your wake can tip them over, and <b>you are responsible for your wake</b>.', 12)) T.paddleT = 0; } else T.paddleT = 0;
    if (nearSwim && kmh > 12) { T.swimT += dt; if (T.swimT > 1 && api.mistake('swimWake', 'Too fast near swimmers', 'Slow to <b>10 km/h within 30 m</b> of swimmers. Your wake can push water over their heads.', 12)) T.swimT = 0; } else T.swimT = 0;
    S.near = nearSwim ? 'SWIMMERS' : nearPaddle ? 'PADDLERS' : '';
  }
  function reset() { S.meetCool = 25; S.hints = {}; S.near = ''; meet.active = false; meet.mesh.visible = false; V.forEach(o => o.enc = null); T.paddleT = T.swimT = 0; }
  return { V, update, judge, reset, near: () => S.near, spawnMeet: P => spawnMeet(P, true), meet, S };
}
