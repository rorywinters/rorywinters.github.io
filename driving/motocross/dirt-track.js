// ==========================================================
//  DIRT TRACK - V1 (reusable motocross practice track geometry)
//  Built for the Motocross practice sim (driving/motocross/). Written so other sims
//  (the FPV RC car, driving/rc-car/) can drop the same track into their scene.
//
//  USE IT:
//    import * as THREE from 'three';
//    import { buildDirtTrack } from '../motocross/dirt-track.js';
//    const T = buildDirtTrack(THREE, { scale: 1 });      // scale 0.1 = a 1/10 RC-size track
//    scene.add(T.group);
//    T.heightAt(x, z)      ground height (world units) anywhere (track, berms, jumps, pit pad, grass)
//    T.surfaceAt(x, z)     'track' | 'berm' | 'loose' | 'pad' | 'grass' | 'out' (outside the fence)
//    T.gripAt(x, z)        tyre grip (friction, about 0.5 .. 0.85) for that surface
//    T.project(x, z)       { s, d, dist } s = metres along the centre line, d = metres to the RIGHT of it
//    T.sample(s)           { x, z, h (heading), y } a spot on the centre line (h: forward = (sin h, cos h))
//    T.featureAt(s)        the feature at s: { kind: 'berm' | 'flat' | 'rollers' | 'whoops' | 'tabletop' | 'gate', name, s0, s1, turn }
//    T.features            the list of features (s0..s1 in metres along the track)
//    T.colliders           hay bales and fence: [{ x, z, r }] (circles) and T.fence { x0, x1, z0, z1 }
//    T.pad                 the flat pit / practice area { x0, x1, z0, z1 }
//    T.length, T.width     lap length and track width (metres, before scale)
//    T.gate                the start gate: T.gate.set(t) 0 = up (closed) ... 1 = dropped (open)
//    T.makeCone(color?)    a traffic cone mesh (0.45 m tall) to place yourself
//    T.labels              vocabulary anchors: [{ name, text, x, y, z }]
//  Units: metres (times opts.scale). Heading convention: forward = (sin h, cos h), the same as Road Ready.
//  No textures are downloaded: everything is drawn on small canvases.
// ==========================================================
export const TRACK_VERSION = 1;

export function buildDirtTrack(THREE, opts = {}) {
  const SC = opts.scale || 1;
  const W = 7, HALF = W / 2, RIB = 7.5;               // track width, half width, ribbon half width (covers shoulders and berm backs)
  const DS = 0.5;                                     // centre-line sample spacing
  // ---------- the layout (a turtle path that closes on itself) ----------
  // start (-10, 0) heading +x. turn > 0 = right, < 0 = left.
  const JUMPLINE = opts.layout === 'jumps';
  // mx-15 (Rory): a second layout, the JUMP LINE: a long straight with 10 tabletops in a row (the same size as the one on the
  // main track, so speeds carry over), a berm, a plain return straight and another berm back to the gate.
  const JT = { up: 6, top: 10, down: 12, H: 2.0 }, JSTEP = 80, JFIRST = 110, JLEN = 28;   // mx-17: bigger tabletops   // mx-45 (Rory, Dec 18 2026): longer run-ups (was JSTEP 60, JFIRST 50): pinned and still casing the first one
  const OVAL = opts.layout === 'oval';
  // mx-16 (Rory): FLAT TRACK, a flat dirt oval (no berms, no jumps) for practising power slides: lean, inside foot out,
  // back end out, then throttle on hard out of the turn. Left turns, like real flat-track racing.
  // mx-19 (Rory): practice lines, one skill each, about 10 times the track's section: a long whoops line (90 whoops),
  // a long rollers line (30 rollers) and a berm oval (two big banked turns), each with a plain return straight.
  const WLINE = opts.layout === 'whoops', RLINE = opts.layout === 'rollers', BOVAL = opts.layout === 'berms';
  const TURN = opts.dir === 'right' ? 1 : -1;      // mx-21 (Rory): the ovals can run left (default) or right turns
  const ALT = JUMPLINE || OVAL || WLINE || RLINE || BOVAL;
  const lineSegs = (feat, len) => [
    { len, name: 'Practice line', feats: [{ kind: 'gate', at: 10, len: 1, name: 'Start gate' }, feat] },
    { turn: 180, R: 16, berm: true, name: 'Berm 1' },
    { len, name: 'Return straight' },
    { turn: 180, R: 16, berm: true, name: 'Berm 2' },
  ];
  const SEGS = WLINE ? lineSegs({ kind: 'whoops', at: 45, n: 90, L: 3.3, A: 0.42, name: 'Whoops' }, 45 + 90 * 3.3 + 40)
    : RLINE ? lineSegs({ kind: 'rollers', at: 45, n: 30, L: 9, A: 1.0, name: 'Rollers' }, 45 + 30 * 9 + 50)
    : BOVAL ? [
      { len: 80, name: 'Front straight', feats: [{ kind: 'gate', at: 10, len: 1, name: 'Start gate' }] },
      { turn: TURN * 180, R: 16, berm: true, name: 'Berm 1' },
      { len: 80, name: 'Back straight' },
      { turn: TURN * 180, R: 16, berm: true, name: 'Berm 2' },
    ] : OVAL ? [
    { len: 90, name: 'Front straight', feats: [{ kind: 'gate', at: 10, len: 1, name: 'Start gate' }] },
    { turn: TURN * 180, R: 22, name: 'Turn 1' },
    { len: 90, name: 'Back straight' },
    { turn: TURN * 180, R: 22, name: 'Turn 2' },
  ] : JUMPLINE ? [
    { len: JFIRST + 9 * JSTEP + JLEN + 40, name: 'Jump line', feats: [{ kind: 'gate', at: 10, len: 1, name: 'Start gate' }].concat(Array.from({ length: 10 }, (_, i) => Object.assign({ kind: 'tabletop', at: JFIRST + i * JSTEP, name: 'Tabletop ' + (i + 1), idx: i }, JT))) },
    { turn: 180, R: 16, berm: true, name: 'Berm 1' },
    { len: JFIRST + 9 * JSTEP + JLEN + 40, name: 'Return straight' },
    { turn: 180, R: 16, berm: true, name: 'Berm 2' },
  ] : [
    { len: 100, name: 'Start straight', feats: [{ kind: 'gate', at: 10, len: 1, name: 'Start gate' }] },
    { turn: 180, R: 16, berm: true, name: 'Berm 1' },
    { len: 70, name: 'Back straight', feats: [{ kind: 'rollers', at: 22, n: 3, L: 9, A: 1.0, name: 'Rollers' /* mx-13: taller and closer (doubles at about 55 km/h), a longer run-up out of Berm 1 */ }] },
    { turn: -90, R: 14, name: 'Flat turn 1' },
    { len: 50, name: 'Whoops straight', feats: [{ kind: 'whoops', at: 12, n: 9, L: 3.3, A: 0.42, name: 'Whoops' }] },
    { turn: 180, R: 15, berm: true, name: 'Berm 2' },
    { len: 82, name: 'Jump straight', feats: [{ kind: 'tabletop', at: 26, up: 6, top: 10, down: 12, H: 2.0, name: 'Tabletop jump' }  /* mx-17 (Rory): bigger, like a real track: 10 m top, 2 m high */  /* mx-9: longer run-up, steeper face, shorter top: about 30 km/h lands on top, about 35-45 km/h clears it */] },
    { turn: 90, R: 14, name: 'Flat turn 2' },
  ];
  const X = [], Z = [], HD = [];
  const features = [];
  let x = -10, z = 0, h = Math.PI / 2, s = 0;
  const push = () => { X.push(x); Z.push(z); HD.push(h); };
  push();
  for (const g of SEGS) {
    const s0 = s;
    if (g.len) {
      const n = Math.round(g.len / DS);
      for (let i = 0; i < n; i++) { x += Math.sin(h) * DS; z += Math.cos(h) * DS; s += DS; push(); }
      for (const f of g.feats || []) {
        const len = f.kind === 'tabletop' ? f.up + f.top + f.down : f.kind === 'gate' ? f.len : f.n * f.L;
        features.push(Object.assign({}, f, { s0: s0 + f.at, s1: s0 + f.at + len }));
      }
    } else {
      const sgn = Math.sign(g.turn), ang = Math.abs(g.turn) * Math.PI / 180, L = ang * g.R, n = Math.round(L / DS), dA = ang / n;
      // exact arc: rotate about the centre
      const cx = x + sgn * g.R * -Math.cos(h), cz = z + sgn * g.R * Math.sin(h);
      for (let i = 0; i < n; i++) {
        h -= sgn * dA;
        x = cx - sgn * g.R * -Math.cos(h); z = cz - sgn * g.R * Math.sin(h);
        s += L / n; push();
      }
      features.push({ kind: g.berm ? 'berm' : 'flat', name: g.name, s0, s1: s, turn: sgn, R: g.R, cx, cz });
    }
  }
  const N = X.length - 1;                              // the last sample = the first (closed)
  const LEN = s;
  X.pop(); Z.pop(); HD.pop();
  const sAt = (i) => i * (LEN / N);
  const wrap = (v) => ((v % LEN) + LEN) % LEN;
  // ---------- grid index of the centre line (fast nearest-point lookups) ----------
  const CELL = 10, grid = new Map();
  const key = (cx, cz) => cx * 73856093 ^ cz * 19349663;
  for (let i = 0; i < N; i++) { const k = key(Math.floor(X[i] / CELL), Math.floor(Z[i] / CELL)); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(i); }
  function projectM(px, pz) {
    const gx = Math.floor(px / CELL), gz = Math.floor(pz / CELL);
    let best = -1, bd = 1e18;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const L = grid.get(key(gx + a, gz + b)); if (!L) continue;
      for (const i of L) { const dx = px - X[i], dz = pz - Z[i], d2 = dx * dx + dz * dz; if (d2 < bd) { bd = d2; best = i; } }
    }
    if (best < 0) return { s: 0, d: 1e9, dist: 1e9, i: -1 };
    // refine along the local tangent
    const fx = Math.sin(HD[best]), fz = Math.cos(HD[best]);
    const dx = px - X[best], dz = pz - Z[best];
    const along = dx * fx + dz * fz;
    const right = dx * -fz + dz * fx;                  // right = (-cos h, sin h) = (-fz, fx)
    return { s: wrap(sAt(best) + along), d: right, dist: Math.sqrt(bd), i: best };
  }
  // ---------- the height profile in track coordinates ----------
  const smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  function featuresNear(sv) { const out = []; for (const f of features) { const ext = f.kind === 'berm' ? 7 : 0; if (inRange(sv, f.s0 - ext, f.s1 + ext)) out.push(f); } return out; }
  function inRange(sv, a, b) { if (a < 0) return sv >= a + LEN || sv <= b; if (b > LEN) return sv >= a || sv <= b - LEN; return sv >= a && sv <= b; }
  function rel(sv, s0) { let r = sv - s0; if (r < -LEN / 2) r += LEN; if (r > LEN / 2) r -= LEN; return r; }
  function bermHeight(f, sv, d) {
    const into = rel(sv, f.s0), left = f.s1 - f.s0;
    const b = smooth((into + 7) / 12) * smooth((left - into + 7) / 12);   // ramps in and out over about 12 m around the turn ends
    if (b <= 0) return 0;
    const u = -d * f.turn + HALF;                      // 0 at the inside edge, 7 at the outside edge
    let hb = 0;
    if (u <= 0) hb = 0;
    else if (u <= W) hb = 1.5 * Math.pow(u / W, 1.7);
    else if (u <= W + 1.2) hb = 1.5;
    else hb = 1.5 * (1 - smooth((u - W - 1.2) / 2.8));
    return b * hb;
  }
  function alongHeight(f, sv) {
    const r = rel(sv, f.s0);
    if (f.kind === 'rollers' || f.kind === 'whoops') {
      const t = r / f.L; if (t <= 0 || t >= f.n) return 0;
      return f.A * (1 - Math.cos(2 * Math.PI * t)) / 2;
    }
    if (f.kind === 'tabletop') {
      if (r <= 0) return 0;
      if (r < f.up) return f.H * Math.pow(r / f.up, 1.35);
      if (r < f.up + f.top) return f.H;
      const q = r - f.up - f.top; if (q >= f.down) return 0;
      return f.H * (1 - smooth(q / f.down));
    }
    return 0;
  }
  function heightTD(sv, d) {
    const ad = Math.abs(d);
    const lat = 1 - smooth((ad - HALF) / 2.0);         // 1 on the track, 0 two metres outside it
    let hgt = 0.12 * (1 - smooth((ad - HALF) / 1.5));  // the track is a little higher than the grass
    let berm = 0;
    for (const f of featuresNear(sv)) {
      if (f.kind === 'berm') berm = Math.max(berm, bermHeight(f, sv, d));
      else if (lat > 0) hgt += lat * alongHeight(f, sv);
    }
    return Math.max(hgt, berm);
  }
  // ---------- surfaces ----------
  let PAD = { x0: 30, x1: 110, z0: 52, z1: 118 };
  let FENCE = { x0: -48, x1: 128, z0: -28, z1: 134 };
  if (ALT) {
    const mnx = Math.min(...X), mxx = Math.max(...X), mnz = Math.min(...Z), mxz = Math.max(...Z), cz = (mnz + mxz) / 2;
    FENCE = { x0: mnx - 28, x1: mxx + 28, z0: mnz - 28, z1: mxz + 28 };
    PAD = { x0: 40, x1: 120, z0: cz - 6, z1: cz + 6 };           // a strip inside the oval (not used by the jump line)
  }
  const inPad = (px, pz) => !ALT && px >= PAD.x0 && px <= PAD.x1 && pz >= PAD.z0 && pz <= PAD.z1;
  function heightM(px, pz) {
    const p = projectM(px, pz);
    if (p.dist > RIB + 1 || Math.abs(p.d) > RIB) return 0;
    return heightTD(p.s, p.d);
  }
  function surfaceM(px, pz) {
    if (px < FENCE.x0 || px > FENCE.x1 || pz < FENCE.z0 || pz > FENCE.z1) return 'out';
    if (inPad(px, pz)) return 'pad';
    const p = projectM(px, pz);
    if (p.dist > RIB + 1 || Math.abs(p.d) > RIB) return 'grass';
    const f = featuresNear(p.s).find(q => q.kind === 'berm');
    if (f && bermHeight(f, p.s, p.d) > 0.08 && Math.abs(p.d) < HALF + 4.5) return 'berm';
    if (Math.abs(p.d) <= HALF + 0.3) return 'track';
    return 'loose';
  }
  const GRIP = { track: 0.9, berm: 0.95, pad: 0.85, loose: 0.6, grass: 0.5, out: 0.5 };   // mx-22 (Rory): more grip, so you can lean further and hold a slide (was track 0.8, berm 0.85, pad 0.8, loose 0.55)
  // ---------- canvas textures ----------
  function canvasTex(w, hgt, draw, repeat) {
    const c = document.createElement('canvas'); c.width = w; c.height = hgt; const g = c.getContext('2d'); draw(g, w, hgt);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (repeat) t.repeat.set(repeat[0], repeat[1]);
    t.anisotropy = 4; if ('colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  let seed = 12345; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const speckle = (g, w, hh, n, cols, rmax) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[(rnd() * cols.length) | 0]; const r = rnd() * rmax + 0.5; g.fillRect(rnd() * w, rnd() * hh, r, r); } };
  const dirtTex = canvasTex(256, 512, (g, w, hh) => {
    // across the track: u 0..1 = d -7.5 .. +7.5. Track (|d| < 3.5) is u 0.267 .. 0.733
    const grd = g.createLinearGradient(0, 0, w, 0);
    grd.addColorStop(0, '#6e7a3c'); grd.addColorStop(0.17, '#7d6a45'); grd.addColorStop(0.26, '#8a6440');
    grd.addColorStop(0.5, '#93694a'); grd.addColorStop(0.74, '#8a6440'); grd.addColorStop(0.83, '#7d6a45'); grd.addColorStop(1, '#6e7a3c');
    g.fillStyle = grd; g.fillRect(0, 0, w, hh);
    speckle(g, w, hh, 9000, ['#7a5636', '#a57b55', '#6b4a2e', '#b08a62', '#5c3f27'], 2.2);
    // ruts: two darker wandering grooves on the racing lines (d = -1.3 and +1.1) and a few lighter scuffs
    for (const [u0, wd] of [[0.413, 7], [0.573, 6], [0.49, 4]]) {
      g.strokeStyle = 'rgba(60,38,22,0.55)'; g.lineWidth = wd; g.beginPath();
      for (let y = 0; y <= hh; y += 8) { const xx = u0 * w + Math.sin(y / 40) * 3 + Math.sin(y / 13) * 1.2; y ? g.lineTo(xx, y) : g.moveTo(xx, y); }
      g.stroke();
      g.strokeStyle = 'rgba(190,150,110,0.25)'; g.lineWidth = 1.5; g.beginPath();
      for (let y = 0; y <= hh; y += 8) { const xx = u0 * w + wd * 0.6 + Math.sin(y / 40) * 3; y ? g.lineTo(xx, y) : g.moveTo(xx, y); }
      g.stroke();
    }
    // tyre tread marks
    g.fillStyle = 'rgba(55,35,20,0.35)';
    for (let y = 0; y < hh; y += 6) for (const u0 of [0.413, 0.573]) g.fillRect(u0 * w - 3 + Math.sin(y / 40) * 3, y, 6, 2);
  });
  const grassTex = canvasTex(256, 256, (g, w, hh) => { g.fillStyle = '#6f8d3e'; g.fillRect(0, 0, w, hh); speckle(g, w, hh, 7000, ['#5f7f34', '#7f9c4a', '#56722e', '#8aa655', '#6b6a3a'], 2.5); }, [60, 60]);
  const padTex = canvasTex(256, 256, (g, w, hh) => { g.fillStyle = '#9a7652'; g.fillRect(0, 0, w, hh); speckle(g, w, hh, 8000, ['#8a6646', '#a8855f', '#7c5a3c', '#b39370'], 2); }, [10, 8]);
  // ---------- the track ribbon mesh ----------
  const group = new THREE.Group(); group.name = 'dirtTrack';
  const LAT = Math.round((RIB * 2) / 0.5) + 1;
  const pos = new Float32Array((N + 1) * LAT * 3), uv = new Float32Array((N + 1) * LAT * 2);
  for (let i = 0; i <= N; i++) {
    const ii = i % N, rx = -Math.cos(HD[ii]), rz = Math.sin(HD[ii]), sv = sAt(ii);
    for (let j = 0; j < LAT; j++) {
      const d = -RIB + j * 0.5, k = i * LAT + j;
      pos[k * 3] = X[ii] + rx * d; pos[k * 3 + 1] = heightTD(sv, d) + 0.005; pos[k * 3 + 2] = Z[ii] + rz * d;
      uv[k * 2] = j / (LAT - 1); uv[k * 2 + 1] = (i * (LEN / N)) / 8;
    }
  }
  const idx = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < LAT - 1; j++) { const a = i * LAT + j, b = a + 1, c = a + LAT, e = c + 1; idx.push(a, c, b, b, c, e); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
  geo.computeVertexNormals();
  // mx-32 (Rory, Dec 3 2026): "hard to tell the difference between the bumps and the tabletops ... it all blends together,
  // especially on a phone". Shade the dirt by its slope ALONG the track, the way the rider sees it: faces that climb toward
  // you (jump faces, the front of each whoop) are lighter, faces that drop away (landings, backs of bumps) are darker,
  // and flat raised tops (tabletop decks) get a lighter, packed colour. Works whichever way the sun is.
  {
    const col = new Float32Array((N + 1) * LAT * 3);
    for (let i = 0; i <= N; i++) {
      const sv = sAt(i % N);
      for (let j = 0; j < LAT; j++) {
        const d = -RIB + j * 0.5, k = i * LAT + j;
        const h0 = heightTD(sv, d), slope = (heightTD(sv + 0.4, d) - heightTD(sv - 0.4, d)) / 0.8;   // + = climbing in the riding direction
        const side = (heightTD(sv, d + 0.4) - heightTD(sv, d - 0.4)) / 0.8;                          // berms: across the track
        const onTrack = Math.abs(d) < 3.8 ? 1 : 0.45;
        let b = 1 + onTrack * (Math.max(-0.5, Math.min(0.6, slope * (slope > 0 ? 2 : 2.6))) + Math.min(0.3, h0 * 0.55) - 0.08)   /* tops lighter, troughs darker */ - Math.min(0.12, Math.abs(side) * 0.15);
        const deck = h0 > 0.8 && Math.abs(slope) < 0.08 ? 0.16 * onTrack : 0;                          // tabletop deck: packed, lighter
        col[k * 3] = b + deck * 1.1; col[k * 3 + 1] = b + deck; col[k * 3 + 2] = b + deck * 0.75;
      }
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }
  const ribbon = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: dirtTex, side: THREE.DoubleSide, vertexColors: true }));
  ribbon.name = 'trackSurface'; group.add(ribbon);
  // ground and pit pad
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshLambertMaterial({ map: grassTex }));
  ground.rotation.x = -Math.PI / 2; ground.position.set(40, -0.03, 50); group.add(ground);
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(PAD.x1 - PAD.x0, PAD.z1 - PAD.z0), new THREE.MeshLambertMaterial({ map: padTex }));
  pad.rotation.x = -Math.PI / 2; pad.position.set((PAD.x0 + PAD.x1) / 2, 0.004, (PAD.z0 + PAD.z1) / 2); pad.name = 'pitPad'; if (!ALT) group.add(pad);   // mx-19: the pit pad (cones lessons) is only on the main track
  // ---------- hay bales on the outside of the turns, and the fence ----------
  const colliders = [];
  const baleGeo = new THREE.BoxGeometry(1.2, 0.6, 0.6), baleMat = new THREE.MeshLambertMaterial({ color: 0xd8c06a });
  const bales = [];
  for (const f of features) {
    if (f.kind !== 'berm' && f.kind !== 'flat') continue;
    const o = f.kind === 'berm' ? 8.6 : 6.4;
    for (let sv = f.s0 - 4; sv <= f.s1 + 4; sv += 1.25) {
      const i = Math.round(wrap(sv) / (LEN / N)) % N, rx = -Math.cos(HD[i]), rz = Math.sin(HD[i]);
      const d = -f.turn * o;
      bales.push({ x: X[i] + rx * d, z: Z[i] + rz * d, h: HD[i] });
    }
  }
  const baleIM = new THREE.InstancedMesh(baleGeo, baleMat, bales.length); const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), V3 = new THREE.Vector3(), S1 = new THREE.Vector3(1, 1, 1), YAX = new THREE.Vector3(0, 1, 0);
  bales.forEach((b, i) => { Q.setFromAxisAngle(YAX, b.h + Math.PI / 2); M4.compose(V3.set(b.x, 0.3, b.z), Q, S1); baleIM.setMatrixAt(i, M4); colliders.push({ x: b.x, z: b.z, r: 0.55, kind: 'bale' }); });
  baleIM.name = 'hayBales'; group.add(baleIM);
  // perimeter fence: posts every 4 m and two rails
  const posts = [], rails = [];
  const fenceLine = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / 4);
    for (let i = 0; i <= n; i++) posts.push([ax + (bx - ax) * i / n, az + (bz - az) * i / n]);
    rails.push([ax, az, bx, bz, L]);
  };
  fenceLine(FENCE.x0, FENCE.z0, FENCE.x1, FENCE.z0); fenceLine(FENCE.x1, FENCE.z0, FENCE.x1, FENCE.z1);
  fenceLine(FENCE.x1, FENCE.z1, FENCE.x0, FENCE.z1); fenceLine(FENCE.x0, FENCE.z1, FENCE.x0, FENCE.z0);
  // the pit pad fence (low, with a gap facing the track)
  const wood = new THREE.MeshLambertMaterial({ color: 0x8a6a48 }), white = new THREE.MeshLambertMaterial({ color: 0xf2f2f2 });
  const postIM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 1.2, 0.12), wood, posts.length);
  posts.forEach((p, i) => { M4.makeTranslation(p[0], 0.6, p[1]); postIM.setMatrixAt(i, M4); });
  group.add(postIM);
  for (const r of rails) for (const y of [0.55, 1.05]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, r[4]), white);
    m.position.set((r[0] + r[2]) / 2, y, (r[1] + r[3]) / 2); m.rotation.y = Math.atan2(r[2] - r[0], r[3] - r[1]); group.add(m);
  }
  // pit pad border: tyres half buried (just a ring of dark discs)
  const tyreIM = new THREE.InstancedMesh(new THREE.TorusGeometry(0.32, 0.12, 6, 12), new THREE.MeshLambertMaterial({ color: 0x222222 }), 200);
  let nt = 0;
  const tyreLine = (ax, az, bx, bz) => { const L = Math.hypot(bx - ax, bz - az), n = Math.floor(L / 3); for (let i = 0; i <= n && nt < 200; i++) { Q.setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2); M4.compose(V3.set(ax + (bx - ax) * i / n, 0.08, az + (bz - az) * i / n), Q, S1); tyreIM.setMatrixAt(nt++, M4); } };
  if (!ALT) { tyreLine(PAD.x0, PAD.z0, PAD.x1, PAD.z0); tyreLine(PAD.x1, PAD.z0, PAD.x1, PAD.z1); tyreLine(PAD.x1, PAD.z1, PAD.x0, PAD.z1); tyreLine(PAD.x0, PAD.z1, PAD.x0, PAD.z0); }
  tyreIM.count = nt; group.add(tyreIM);
  // trees outside the fence
  const treeN = 70, trunkIM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.25, 2.2, 6), new THREE.MeshLambertMaterial({ color: 0x5b4330 }), treeN);
  const crownIM = new THREE.InstancedMesh(new THREE.ConeGeometry(2.2, 5.5, 7), new THREE.MeshLambertMaterial({ color: 0x2f5a2a }), treeN);
  for (let i = 0; i < treeN; i++) {
    const side = i % 4, t = rnd(), off = 8 + rnd() * 25;
    const tx = side === 0 ? FENCE.x0 + (FENCE.x1 - FENCE.x0) * t : side === 1 ? FENCE.x1 + off : side === 2 ? FENCE.x0 + (FENCE.x1 - FENCE.x0) * t : FENCE.x0 - off;
    const tz = side === 0 ? FENCE.z0 - off : side === 1 ? FENCE.z0 + (FENCE.z1 - FENCE.z0) * t : side === 2 ? FENCE.z1 + off : FENCE.z0 + (FENCE.z1 - FENCE.z0) * t;
    const sc = 0.8 + rnd() * 0.6;
    M4.compose(V3.set(tx, 1.1 * sc, tz), Q.identity(), new THREE.Vector3(sc, sc, sc)); trunkIM.setMatrixAt(i, M4);
    M4.compose(V3.set(tx, (2.2 + 2.5) * sc, tz), Q.identity(), new THREE.Vector3(sc, sc, sc)); crownIM.setMatrixAt(i, M4);
  }
  group.add(trunkIM, crownIM);
  // ---------- the start gate (8 bars that drop forward) and a banner ----------
  const gateF = features.find(f => f.kind === 'gate');
  const gi = Math.round(gateF.s0 / (LEN / N)), gx = X[gi], gz = Z[gi], gh = HD[gi];
  const gateG = new THREE.Group(); gateG.position.set(gx, heightTD(gateF.s0, 0), gz); gateG.rotation.y = gh; group.add(gateG);
  const metal = new THREE.MeshLambertMaterial({ color: 0x9aa3ad }), red = new THREE.MeshLambertMaterial({ color: 0xc8322b });
  const beam = new THREE.Mesh(new THREE.BoxGeometry(W + 1, 0.12, 0.25), metal); beam.position.set(0, 0.08, 0.15); gateG.add(beam);
  const bars = [];
  for (let i = 0; i < 8; i++) {
    const hinge = new THREE.Group(); hinge.position.set(-HALF + 0.45 + i * (W - 0.9) / 7, 0.14, 0.3); gateG.add(hinge);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.55, 0.05), i % 2 ? red : metal); bar.position.set(0, 0.28, 0); hinge.add(bar);
    bars.push(hinge);
  }
  for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.6, 0.2), metal); p.position.set(sx * (HALF + 1), 1.8, 0); gateG.add(p); }
  const bannerTex = canvasTex(512, 96, (g, w, hh) => {
    g.fillStyle = '#1d3f73'; g.fillRect(0, 0, w, hh); g.fillStyle = '#ffd84a'; g.fillRect(0, hh - 10, w, 10); g.fillRect(0, 0, w, 6);
    g.fillStyle = '#fff'; g.font = '900 52px system-ui, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PRACTICE TRACK', w / 2, hh / 2 + 2);
  });
  for (const ry of [0, Math.PI]) {     // two one-sided planes back to back, so the words read correctly from both sides
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(W + 2, 1.1), new THREE.MeshBasicMaterial({ map: bannerTex }));
    banner.position.set(0, 3.2, ry ? -0.01 : 0.01); banner.rotation.y = ry; gateG.add(banner);
  }
  const gate = { group: gateG, s: gateF.s0, set(t) { for (const b of bars) b.rotation.x = clamp(t, 0, 1) * 1.45; } };
  gate.set(0);
  // ---------- cones ----------
  const coneGeo = new THREE.ConeGeometry(0.17, 0.45, 12), coneBase = new THREE.BoxGeometry(0.36, 0.04, 0.36);
  const coneMat = new THREE.MeshLambertMaterial({ color: 0xff7a1a }), stripe = new THREE.MeshLambertMaterial({ color: 0xffffff });
  function makeCone(color) {
    const g = new THREE.Group();
    const c = new THREE.Mesh(coneGeo, color ? new THREE.MeshLambertMaterial({ color }) : coneMat); c.position.y = 0.245; g.add(c);
    const b = new THREE.Mesh(coneBase, color ? c.material : coneMat); b.position.y = 0.02; g.add(b);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.115, 0.07, 12), stripe); st.position.y = 0.27; g.add(st);
    g.scale.setScalar(SC); return g;
  }
  // ---------- vocabulary anchors ----------
  const labels = [];
  const at = (sv, d, dy) => { const i = Math.round(wrap(sv) / (LEN / N)) % N; const rx = -Math.cos(HD[i]), rz = Math.sin(HD[i]); return { x: X[i] + rx * d, z: Z[i] + rz * d, y: heightTD(sAt(i), d) + dy }; };
  for (const f of features) {
    const mid = (f.s0 + f.s1) / 2;
    if (f.kind === 'berm') labels.push(Object.assign({ name: 'berm', text: 'BERM: a banked turn. The dirt wall holds the bike, so you can carry more speed.' }, at(mid, -f.turn * 4.5, 2.2)));
    if (f.kind === 'flat' && f.name === 'Flat turn 1') labels.push(Object.assign({ name: 'flat', text: 'FLAT TURN: no bank. Lean, sit, and use less throttle.' }, at(mid, 0, 1.4)));
    if (f.kind === 'whoops') labels.push(Object.assign({ name: 'whoops', text: 'WHOOPS: a row of small bumps close together. Stand up!' }, at(mid, 0, 1.6)));
    if (f.kind === 'rollers') labels.push(Object.assign({ name: 'rollers', text: 'ROLLERS: big, smooth bumps. Stand, let the bike roll over them.' }, at(mid, 0, 1.9)));
    if (f.kind === 'tabletop') labels.push(Object.assign({ name: 'tabletop', text: 'TABLETOP: a jump with a flat top. Short jumps land on the top safely; faster riders clear it and land on the downslope.' }, at(f.s0 + f.up + f.top / 2, 0, f.H + 1.2)));
    if (f.kind === 'gate') labels.push(Object.assign({ name: 'gate', text: 'START GATE: the bars drop and the race starts.' }, at(f.s0, -2, 1.6)));
  }
  labels.push(Object.assign({ name: 'bales', text: 'HAY BALES: soft walls on the outside of turns.' }, (() => { const b = bales[Math.floor(bales.length * 0.1)]; return { x: b.x, y: 1.2, z: b.z }; })()));
  // ---------- scale everything ----------
  group.scale.setScalar(SC);
  const sc = (o) => { o.x *= SC; o.z *= SC; if (o.y !== undefined) o.y *= SC; if (o.r !== undefined) o.r *= SC; return o; };
  colliders.forEach(sc); labels.forEach(sc);
  return {
    version: TRACK_VERSION, group, scale: SC,
    length: LEN * SC, width: W * SC, features: features.map(f => Object.assign({}, f, { s0: f.s0 * SC, s1: f.s1 * SC })),
    pad: { x0: PAD.x0 * SC, x1: PAD.x1 * SC, z0: PAD.z0 * SC, z1: PAD.z1 * SC },
    fence: { x0: FENCE.x0 * SC, x1: FENCE.x1 * SC, z0: FENCE.z0 * SC, z1: FENCE.z1 * SC },
    colliders, gate, labels, makeCone,
    heightAt: (px, pz) => heightM(px / SC, pz / SC) * SC,
    surfaceAt: (px, pz) => surfaceM(px / SC, pz / SC),
    gripAt: (px, pz) => GRIP[surfaceM(px / SC, pz / SC)],
    project: (px, pz) => { const p = projectM(px / SC, pz / SC); return { s: p.s * SC, d: p.d * SC, dist: p.dist * SC }; },
    sample: (sv) => { const sm = wrap(sv / SC), i = Math.floor(sm / (LEN / N)) % N, j = (i + 1) % N, t = sm / (LEN / N) - Math.floor(sm / (LEN / N)); const hh = HD[i] + (((HD[j] - HD[i] + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * t; return { x: (X[i] + (X[j] - X[i]) * t) * SC, z: (Z[i] + (Z[j] - Z[i]) * t) * SC, h: hh, y: heightTD(sm, 0) * SC }; },
    featureAt: (sv) => { const sm = wrap(sv / SC); const f = features.find(q => inRange(sm, q.s0, q.s1)); return f ? Object.assign({}, f, { s0: f.s0 * SC, s1: f.s1 * SC }) : null; },
    GRIP,
  };
}
