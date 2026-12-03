// ==========================================================
//  MOTOCROSS - RAGDOLL RIDER - V1  (script #1, mx-30, Dec 2 2026)
//  Rory: "when you wipe out, can you do more ragdoll than sort of a clunky bear?"
//  In a crash the rider leaves the bike and becomes a floppy body: 15 points (head, neck, pelvis, shoulders, elbows,
//  hands, hips, knees, feet) joined by sticks of fixed length (Verlet physics). Gravity pulls him down, he keeps the
//  bike's speed plus a throw (over the bars, off the back or sideways), tumbles, flops and slides to a stop on the dirt.
//  makeRagdoll(THREE, scene, MAT) -> { start(joints, vel, kind, side), step(dt, groundAt), stop(), active }
//   joints: { head, neck, pelvis, shL, shR, elL, elR, haL, haR, hipL, hipR, knL, knR, ftL, ftR } (world Vector3s)
// ==========================================================
export function makeRagdoll(THREE, scene, MAT) {
  const N = ['head', 'neck', 'pelvis', 'shL', 'shR', 'elL', 'elR', 'haL', 'haR', 'hipL', 'hipR', 'knL', 'knR', 'ftL', 'ftR'];
  const I = Object.fromEntries(N.map((n, i) => [n, i]));
  const RAD = { head: 0.15, haL: 0.05, haR: 0.05, ftL: 0.07, ftR: 0.07 };
  const pos = N.map(() => new THREE.Vector3()), old = N.map(() => new THREE.Vector3());
  // sticks: [a, b, stiffness]. The torso has cross-braces so it stays a body, the limbs only have their bones.
  const STICKS = [
    ['head', 'neck', 1], ['head', 'shL', 0.6], ['head', 'shR', 0.6],
    ['neck', 'shL', 1], ['neck', 'shR', 1], ['shL', 'shR', 1], ['neck', 'pelvis', 1],
    ['shL', 'pelvis', 1], ['shR', 'pelvis', 1], ['hipL', 'hipR', 1], ['hipL', 'pelvis', 1], ['hipR', 'pelvis', 1],
    ['shL', 'hipL', 1], ['shR', 'hipR', 1], ['shL', 'hipR', 0.8], ['shR', 'hipL', 0.8],
    ['shL', 'elL', 1], ['elL', 'haL', 1], ['shR', 'elR', 1], ['elR', 'haR', 1],
    ['hipL', 'knL', 1], ['knL', 'ftL', 1], ['hipR', 'knR', 1], ['knR', 'ftR', 1],
  ].map(([a, b, k]) => ({ a: I[a], b: I[b], k, L: 0 }));
  // keep limbs from folding flat through themselves (minimum distances, soft)
  const MINS = [['shL', 'haL', 0.16], ['shR', 'haR', 0.16], ['hipL', 'ftL', 0.3], ['hipR', 'ftR', 0.3], ['head', 'pelvis', 0.45], ['head', 'haL', 0.12], ['head', 'haR', 0.12]]
    .map(([a, b, d]) => ({ a: I[a], b: I[b], d }));

  // ---------- the body you see ----------
  const G = new THREE.Group(); G.visible = false; scene.add(G);
  const UP = new THREE.Vector3(0, 1, 0), tA = new THREE.Vector3(), tB = new THREE.Vector3();
  const limb = (r, m) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.9, 1, 8), m); G.add(o); return o; };
  const ball = (r, m) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), m); G.add(o); return o; };
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1, 0.22), MAT.jersey); G.add(torso);
  const helmet = ball(0.15, MAT.helmet);
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.04), MAT.goggle); helmet.add(visor); visor.position.set(0, 0.01, 0.135);
  const chin = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.12), MAT.purple); helmet.add(chin); chin.position.set(0, -0.07, 0.1);
  const bones = [
    [limb(0.05, MAT.jersey), 'shL', 'elL'], [limb(0.05, MAT.jersey), 'elL', 'haL'], [limb(0.05, MAT.jersey), 'shR', 'elR'], [limb(0.05, MAT.jersey), 'elR', 'haR'],
    [limb(0.075, MAT.pants), 'hipL', 'knL'], [limb(0.06, MAT.boot), 'knL', 'ftL'], [limb(0.075, MAT.pants), 'hipR', 'knR'], [limb(0.06, MAT.boot), 'knR', 'ftR'],
    [limb(0.08, MAT.pants), 'hipL', 'hipR'],
  ].map(([o, a, b]) => ({ o, a: I[a], b: I[b] }));
  const joints = [[ball(0.065, MAT.jersey), 'shL'], [ball(0.065, MAT.jersey), 'shR'], [ball(0.055, MAT.jersey), 'elL'], [ball(0.055, MAT.jersey), 'elR'],
    [ball(0.075, MAT.pants), 'knL'], [ball(0.075, MAT.pants), 'knR'], [ball(0.05, MAT.glove), 'haL'], [ball(0.05, MAT.glove), 'haR'],
    [new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.2), MAT.boot), 'ftL'], [new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.2), MAT.boot), 'ftR']]
    .map(([o, n]) => { if (!o.parent) G.add(o); return { o, i: I[n] }; });
  const place = (o, a, b) => { tA.copy(a); tB.copy(b); o.position.copy(tA).add(tB).multiplyScalar(0.5); o.scale.set(1, Math.max(0.01, tA.distanceTo(tB)), 1); o.quaternion.setFromUnitVectors(UP, tB.sub(tA).normalize()); };
  const m4 = new THREE.Matrix4(), xA = new THREE.Vector3(), yA = new THREE.Vector3(), zA = new THREE.Vector3();
  function draw() {
    // torso: a box from the pelvis up to the neck, facing the way the shoulders face
    yA.subVectors(pos[I.neck], pos[I.pelvis]); const len = yA.length(); yA.normalize();
    xA.subVectors(pos[I.shL], pos[I.shR]).normalize(); zA.crossVectors(xA, yA).normalize(); xA.crossVectors(yA, zA);
    m4.makeBasis(xA, yA, zA); torso.quaternion.setFromRotationMatrix(m4);
    torso.position.copy(pos[I.neck]).add(pos[I.pelvis]).multiplyScalar(0.5); torso.scale.set(1, len, 1);
    // head: looks the way the chest faces
    helmet.position.copy(pos[I.head]); helmet.quaternion.copy(torso.quaternion);
    for (const b of bones) place(b.o, pos[b.a], pos[b.b]);
    for (const j of joints) { j.o.position.copy(pos[j.i]); j.o.quaternion.copy(torso.quaternion); }
  }

  // ---------- physics ----------
  const R = { active: false, t: 0 };
  const tmp = new THREE.Vector3();
  R.start = (J, vel, kind, side) => {
    N.forEach((n, i) => { pos[i].copy(J[n]); });
    for (const s of STICKS) s.L = pos[s.a].distanceTo(pos[s.b]);
    // starting speed: the bike's, plus a throw. Over the bars: forward and up, the upper body faster (he pitches over).
    // Off the back: up and back. Sideways: out to the side. A little random spin so no two crashes look the same.
    const fwd = new THREE.Vector3(vel.x, 0, vel.z); const sp = fwd.length(); if (sp > 0.01) fwd.multiplyScalar(1 / sp); else fwd.set(0, 0, 1);
    const right = new THREE.Vector3(-fwd.z, 0, fwd.x);
    const DT = 1 / 60;
    N.forEach((n, i) => {
      const up = pos[i].y - pos[I.pelvis].y;                     // how far above the hips this point is
      const v = new THREE.Vector3().copy(vel);
      if (kind === 'over') v.addScaledVector(fwd, 1.5 + up * 3.2).add(new THREE.Vector3(0, 2.6 + up * 0.8, 0));
      else if (kind === 'back') v.addScaledVector(fwd, -1.2 - up * 2.2).add(new THREE.Vector3(0, 2.2, 0));
      else v.multiplyScalar(0.85).addScaledVector(right, (side || 1) * (1.6 + up * 2.4)).add(new THREE.Vector3(0, 1.4, 0));
      v.add(new THREE.Vector3((Math.random() - 0.5) * 0.8, Math.random() * 0.4, (Math.random() - 0.5) * 0.8));
      old[i].copy(pos[i]).addScaledVector(v, -DT);
    });
    R.dt0 = DT; R.t = 0; R.active = true; G.visible = true; draw();
  };
  R.stop = () => { R.active = false; G.visible = false; };
  R.step = (dt, groundAt) => {
    if (!R.active) return;
    R.t += dt;
    const n = Math.max(1, Math.ceil(dt / R.dt0)), h = Math.min(dt, 0.06) / n;
    for (let s = 0; s < n; s++) {
      // move: Verlet (velocity = where it is - where it was), with a little air drag
      for (let i = 0; i < N.length; i++) {
        const p = pos[i], o = old[i];
        tmp.subVectors(p, o).multiplyScalar(0.995 * (h / R.dt0));
        o.copy(p); p.add(tmp); p.y -= 9.81 * h * h;
      }
      R.dt0 = h;
      for (let it = 0; it < 8; it++) {
        for (const c of STICKS) {
          const a = pos[c.a], b = pos[c.b]; tmp.subVectors(b, a); const d = tmp.length() || 1e-6;
          tmp.multiplyScalar(((d - c.L) / d) * 0.5 * c.k); a.add(tmp); b.sub(tmp);
        }
        for (const c of MINS) {
          const a = pos[c.a], b = pos[c.b]; tmp.subVectors(b, a); const d = tmp.length() || 1e-6;
          if (d < c.d) { tmp.multiplyScalar(((d - c.d) / d) * 0.5); a.add(tmp); b.sub(tmp); }
        }
        // the ground: push points out of it
        for (let i = 0; i < N.length; i++) { const p = pos[i], g = groundAt(p.x, p.z) + (RAD[N[i]] || 0.06); if (p.y < g) p.y = g; }
      }
      // on the ground: dirt friction slows the slide a lot, and a falling point bounces a little (once per step)
      for (let i = 0; i < N.length; i++) {
        const p = pos[i], o = old[i], g = groundAt(p.x, p.z) + (RAD[N[i]] || 0.06);
        if (p.y <= g + 0.005) {
          o.x += (p.x - o.x) * 0.3; o.z += (p.z - o.z) * 0.3;
          if (p.y - o.y < 0) o.y = p.y + (p.y - o.y) * 0.25;
        }
      }
    }
    draw();
  };
  return R;
}
