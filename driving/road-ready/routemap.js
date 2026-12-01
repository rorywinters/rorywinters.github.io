// ==========================================================
//  ROAD READY - ROUTE MAP - V2 (build 18: classmates' ghost cars as dots with initials)
//  V2 (build 10): draws the WHOLE planned route (sim.js plans it at the start) as a
//  yellow line with little direction arrows, from START, through every turn, back to
//  the start (chequered FINISH). The MAP shows what is left of it from your car.
//  A toggleable ROUTE OVERVIEW MAP (Rory: "Have a button to give an
//  overview of the path that can be toggled.").
//  - Adds a MAP button to the top bar and the V key. Press again, tap the
//    map, or press the X to close it. On phones it fills most of the screen.
//  - Top-down 2D map (north up): the streets, the parking lot, every
//    intersection drawn by type (four-way stop = red octagon, traffic
//    lights = light icon, roundabout = circle), your car as an arrow that
//    points the way you are heading, other cars as small dots.
//  - The GPS picks ONE intersection at a time, so the map shows only what
//    it has planned: the next intersection (yellow ring) with an arrow for
//    left / straight / right / roundabout exit, intersections you have
//    already driven through (green tick, numbered in order), the count
//    "3 of 8", and the places the route still has to visit (pulsing
//    outline: the lights, the roundabout(s)). It does not invent a route.
//  - Read-only: it only READS window.ROAD (set at the end of sim.js) and the
//    GPS text on the dash. It never changes driving, rules or scoring, and
//    the sim keeps running while the map is open (it is a glance aid).
//  - START OVERVIEW: when a drive starts (page load, RESET, new scenario) a
//    full-screen overview card shows the whole town, START, the road to the
//    first intersection, the must-visit places, the goal text and "Press any
//    key or tap to start". Any key / click / tap closes it (that key does not
//    drive). It replaces sim.js's GOAL card so only one overlay shows.
//  - Defensive: draws ANY node with .round as a roundabout and any node with
//    .sig as lights, so extra roundabouts / lights just appear. If a highway
//    is exposed (window.ROAD.HIGHWAY or window.HIGHWAY) with points, it is
//    drawn too; otherwise it is skipped.
// ==========================================================
(function () {
  'use strict';
  const KEY_CODE = 'KeyV';                    // V = view map (N is the Neutral gear)
  const DIRS = [[0, -1], [-1, 0], [0, 1], [1, 0]];   // same as sim.js: travel toward the centre, coming FROM S, E, N, W
  const leftOf = (d) => [d[1], -d[0]], rightOf = (d) => [-d[1], d[0]];

  // ---------- styles + DOM (all made here so index.html needs only one <script> line) ----------
  const css = document.createElement('style');
  css.textContent = [
    '#rrMap{position:fixed;top:8px;right:8px;z-index:5;background:rgba(14,18,24,.9);border:2px solid #3a4b63;border-radius:12px;',
    'padding:6px 8px 6px;color:#e8eef6;font:600 12px/1.25 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.55);cursor:pointer}',
    '#rrMap[hidden]{display:none}',
    '#rrMap .hd{display:flex;align-items:center;gap:8px;margin-bottom:4px}',
    '#rrMap .hd b{letter-spacing:1px;color:#ffd84a}',
    '#rrMapCount{margin-left:auto;color:#9fe8a8;font-weight:800}',
    '#rrMapX{background:#4b4f55;padding:2px 9px;font-size:15px;line-height:1.2;border-radius:6px}',
    '#rrMapNext{color:#ffe27a;font-weight:800;margin:0 0 4px;min-height:15px}',
    '#rrMap canvas{display:block;border-radius:8px;background:#26402a}',
    '#rrMapLeg{display:flex;flex-wrap:wrap;gap:3px 10px;margin-top:5px;font-size:11px;color:#cfd8e3;font-weight:600}',
    '#rrMapLeg span{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}',
    '#rrMapLeg i{display:inline-block;width:11px;height:11px;flex:none}',
    '#rrMapLeg .oct{background:#d32020;clip-path:polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)}',
    '#rrMapLeg .lt{width:6px;border-radius:2px;background:linear-gradient(#ff3a2a 0 33%,#ffb21a 33% 66%,#2bff6e 66%);outline:1px solid #111}',
    '#rrMapLeg .rb{border:2px solid #cfd8e3;border-radius:50%}',
    '#rrMapLeg .nx{border:2px solid #ffd84a;border-radius:50%}',
    '#rrMapLeg .gl{border:2px dashed #ff5ad8;border-radius:50%}',
    '#rrMapLeg .dn{color:#5be36b;width:auto;height:auto;font-style:normal;font-weight:900}',
    '#rrMapLeg .me{width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-bottom:11px solid #4da3ff}',
    '#rrMapLeg .ai{width:7px;height:7px;border-radius:50%;background:#e8e8e8}',
    '#rrMapBtn.on{background:#2c6cb5 !important}',
    // UI-1: on laptops the legend is a column beside the map, so the panel is short enough to end above the right side mirror
    '#rrMap.side{display:grid;grid-template-columns:auto 116px;column-gap:8px;align-items:start}',
    '#rrMap.side .hd,#rrMap.side #rrMapNext{grid-column:1/-1}',
    '#rrMap.side #rrMapLeg{flex-direction:column;flex-wrap:nowrap;margin-top:0;gap:4px}',
  ].join('');
  document.head.append(css);

  const panel = document.createElement('div');
  panel.id = 'rrMap'; panel.hidden = true; panel.title = 'Tap the map to close it (or press V)';
  panel.innerHTML = '<div class="hd"><b>ROUTE MAP</b><span id="rrMapCount"></span><button id="rrMapX" type="button" title="Close the map">&#10005;</button></div>' +
    '<div id="rrMapNext"></div><canvas id="rrMapCv"></canvas>' +
    '<div id="rrMapLeg"><span><i class="me"></i>You</span><span><i class="ai"></i>Other cars</span>' +
    '<span><i class="oct"></i>4-way stop</span><span><i class="lt"></i>Lights</span><span><i class="rb"></i>Roundabout</span>' +
    '<span><i class="nx"></i>Next (GPS)</span><span><i class="gl"></i>Still to visit</span><span><i class="dn">&#10003;</i>Done</span></div>';
  document.body.append(panel);
  const cv = panel.querySelector('canvas'), g = cv.getContext('2d');

  let btn = null;
  function addButton() {
    const top = document.getElementById('top');
    if (!top || document.getElementById('rrMapBtn')) return;
    btn = document.createElement('button');
    btn.id = 'rrMapBtn'; btn.type = 'button'; btn.title = 'Route map: an overview of where the GPS is taking you';
    btn.innerHTML = 'MAP <kbd>V</kbd>';
    const before = top.querySelector('[data-a="RESET"]');
    top.insertBefore(btn, before || null);
    btn.addEventListener('click', (e) => { e.stopPropagation(); toggle(); btn.blur(); });
  }
  addButton();

  // ---------- open / close ----------
  function toggle(on) {
    panel.hidden = on === undefined ? !panel.hidden : !on;
    if (btn) btn.classList.toggle('on', !panel.hidden);
    if (!panel.hidden) { layout(); draw(); fit(); }
  }
  panel.addEventListener('click', () => toggle(false));
  // (the start overview below is a separate full-screen card)
  window.addEventListener('keydown', (e) => {
    if (e.code !== KEY_CODE || e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
    const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    const scen = document.getElementById('scen'); if (scen && !scen.hidden) return;
    e.preventDefault(); toggle();
  });
  window.addEventListener('resize', () => { if (!panel.hidden) { layout(); draw(); } });

  // ---------- size: a corner panel on laptops, most of the screen on phones ----------
  let side = 300;
  function layout() {
    const W = window.innerWidth, H = window.innerHeight, phone = W <= 700 || H <= 520;
    if (phone) {
      panel.style.top = '6px'; panel.style.right = 'auto'; panel.style.left = '50%'; panel.style.transform = 'translateX(-50%)';
      const legH = W < 420 ? 74 : 40;
      side = Math.max(140, Math.floor(Math.min(W - 28, H - 100 - legH)));     // UI-1: was H - 70 - legH (legend went off the bottom)
    } else {
      panel.style.top = '44px'; panel.style.right = '8px';   // build 13: below the Points / MISTAKES row
      panel.style.left = 'auto'; panel.style.transform = 'none';
      // UI-1: legend beside the map (class "side"), and the panel stays right of the rear-view mirror and ends above the side mirrors (top 44%)
      const rm = document.getElementById('mirrorRear'), rr = rm && !rm.hidden ? rm.getBoundingClientRect().right : W * 0.72;
      side = Math.max(140, Math.floor(Math.min(360, W - rr - 8 - 16 - 130, H * 0.44 - 44 - 12 - 62)));
    }
    panel.classList.toggle('side', !phone);
    panel.style.width = (side + 20 + (phone ? 0 : 124)) + 'px';
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(side * dpr); cv.height = Math.round(side * dpr);
    cv.style.width = side + 'px'; cv.style.height = side + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    fit();
  }
  // UI-1: if the header, the "Next" line or the legend wrapped, shrink the map until the panel fits (phones: on screen; laptops: above the side mirrors)
  function fit() {
    const W = window.innerWidth, H = window.innerHeight, limit = (W <= 700 || H <= 520) ? H - 6 : H * 0.44 - 6;
    for (let i = 0; i < 3; i++) { const over = panel.getBoundingClientRect().bottom - limit; if (over <= 1 || side <= 140) break; side = Math.max(140, Math.floor(side - over)); setSide(); }
  }
  function setSide() {          // UI-1: re-apply a smaller side (same sizing as above)
    const phone = window.innerWidth <= 700 || window.innerHeight <= 520, dpr = Math.min(2, window.devicePixelRatio || 1);
    panel.style.width = (side + 20 + (phone ? 0 : 124)) + 'px';
    cv.width = Math.round(side * dpr); cv.height = Math.round(side * dpr);
    cv.style.width = side + 'px'; cv.style.height = side + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // ---------- passed intersections (watched from P, read-only) ----------
  const passed = [];               // { id, x, z } in the order driven
  let lastStops = 0, lastIn = null, lastNode = null, lastP = null;
  function track(R) {
    const P = R.P;
    if (P !== lastP) { lastP = P; passed.length = 0; lastStops = P.stops || 0; }
    const st = P.stops || 0;
    if (st < lastStops) { passed.length = 0; lastIn = null; lastNode = null; }       // RESET
    if (P.inNode) lastIn = P.inNode;
    if (P.node) lastNode = P.node;
    if (st > lastStops) {
      const n = lastIn || lastNode;
      if (n) passed.push({ id: n.id, x: n.x, z: n.z });
      lastIn = null;
    }
    lastStops = st;
  }

  // ---------- which places the route still has to visit ----------
  function goals(R) {
    const P = R.P, nodes = R.NODES || [];
    if (P.route && Array.isArray(P.route)) {             // a version that plans its must-visit list (e.g. two roundabouts)
      const want = P.route.concat(P.routeOpt ? [P.routeOpt] : []);
      return want.filter(n => n && !(P.vis && P.vis.has && P.vis.has(n.id)));
    }
    return nodes.filter(n => (n.sig && !P.visSig) || (n.round && (P.rbLeft ? P.rbLeft.includes(n) : !P.visRb)));   // P7b: two roundabouts
  }

  // ---------- highway (only if another version exposes one) ----------
  function highwayPolys() {
    const H = (window.ROAD && window.ROAD.HIGHWAY) || window.HIGHWAY;
    if (!H) return [];
    const toPt = (p) => Array.isArray(p) ? [p[0], p[1]] : p && typeof p.x === 'number' ? [p.x, typeof p.z === 'number' ? p.z : p.y] : null;
    const list = Array.isArray(H) ? H : H.pts || H.path || H.points || H.lanes || null;
    const out = [];
    if (Array.isArray(list) && list.length) {
      if (Array.isArray(list[0]) && Array.isArray(list[0][0])) list.forEach(l => { const q = l.map(toPt).filter(Boolean); if (q.length > 1) out.push(q); });
      else { const q = list.map(toPt).filter(Boolean); if (q.length > 1) out.push(q); }
    } else if (typeof H.z === 'number' && typeof H.x0 === 'number') out.push([[H.x0, H.z], [H.x1, H.z]]);
    else if (typeof H.x === 'number' && typeof H.z0 === 'number') out.push([[H.x, H.z0], [H.x, H.z1]]);
    return out;
  }

  // ---------- V2: the planned route as world points ----------
  function routePts(R, whole) {
    const P = R.P, plan = P.plan, B = R.B || 110, L = R.LOT, H = R.HOME;
    if (!plan || !plan.length || !H) return [];
    const OFF = 3, IN = 17;
    const rt = (d) => rightOf(d);
    const pts = [];
    const k0 = whole ? 0 : Math.min(P.planK || 0, plan.length);
    if (whole || P.lot) {
      if (P.lot && L) pts.push([P.x, P.z], [L.exitX, L.z0], [L.exitX, B + OFF]);
      else if (whole && R.SCENARIO !== 'stops' && R.SCENARIO !== 'curb' && L) pts.push([L.exitX, L.z0], [L.exitX, B + OFF]);
      else pts.push([P.x, P.z]);
    } else if (!P.homeLeg) pts.push([P.x, P.z]);
    for (let k = whole || P.lot ? 0 : k0; k < plan.length; k++) {
      const st = plan[k], n = st.n, d = DIRS[st.a], e = st.t === 'L' ? leftOf(d) : st.t === 'R' ? rightOf(d) : d;
      const rd = rt(d), re = rt(e);
      if (!(k === k0 && !whole && !P.lot && P.inNode === n)) pts.push([n.x - d[0] * IN + rd[0] * OFF, n.z - d[1] * IN + rd[1] * OFF]);
      if (n.round) {
        const rc = 9.25;
        let a0 = Math.atan2(-d[1], -d[0]) - 0.35, a1 = Math.atan2(e[1], e[0]) + 0.35;
        while (a1 > a0) a1 -= 2 * Math.PI;
        for (let q = 0; q <= 10; q++) { const a = a0 + (a1 - a0) * q / 10; pts.push([n.x + Math.cos(a) * rc, n.z + Math.sin(a) * rc]); }
      } else if (st.t === 'S') pts.push([n.x + rd[0] * OFF, n.z + rd[1] * OFF]);
      else pts.push([n.x + (rd[0] + re[0]) * OFF, n.z + (rd[1] + re[1]) * OFF]);
      pts.push([n.x + e[0] * IN + re[0] * OFF, n.z + e[1] * IN + re[1] * OFF]);
      if (k === plan.length - 1) pts.push([H.x, n.z + re[1] * OFF]);
    }
    if (!whole && P.homeLeg) {
      const h = P.homeLeg, re = rt(h.e);
      pts.length = 0; pts.push([P.x, P.z], [H.x, h.n.z + re[1] * OFF]);
    }
    return pts;
  }

  // ---------- drawing ----------
  function paint(g, side, ov) {            // draws the map into canvas context g (side x side px); ov = the start overview
    const R = window.ROAD;
    if (!R || !R.P) return null;
    if (window.RR_COUNTRY_MAP && window.RR_COUNTRY_MAP(g, side, ov)) return { gl: [], total: 0 };   // P7g: country road map (sim.js)
    const P = R.P, nodes = R.NODES || [], B = R.B || 110, EXT = R.EXT || B + 70;
    const total = R.STOPS_TO_FINISH || 8;   // V2: sim.js reports the planned total
    const hw = highwayPolys();
    // world bounds
    let x0 = -EXT - 16, x1 = EXT + 16, z0 = -EXT - 16, z1 = EXT + 16;
    for (const n of nodes) { x0 = Math.min(x0, n.x - EXT + B - 16); x1 = Math.max(x1, n.x + EXT - B + 16); z0 = Math.min(z0, n.z - EXT + B - 16); z1 = Math.max(z1, n.z + EXT - B + 16); }
    hw.forEach(l => l.forEach(([x, z]) => { x0 = Math.min(x0, x - 8); x1 = Math.max(x1, x + 8); z0 = Math.min(z0, z - 8); z1 = Math.max(z1, z + 8); }));
    const span = Math.max(x1 - x0, z1 - z0), s = side / span;
    const ox = (side - (x1 - x0) * s) / 2, oz = (side - (z1 - z0) * s) / 2;
    const X = (x) => ox + (x - x0) * s, Z = (z) => oz + (z - z0) * s;
    const t = performance.now() / 1000;
    g.clearRect(0, 0, side, side);
    g.fillStyle = '#2b4530'; g.fillRect(0, 0, side, side);
    g.lineCap = 'round'; g.lineJoin = 'round';

    // highway first (under the town streets)
    if (hw.length) {
      g.strokeStyle = '#6d6f75'; g.lineWidth = Math.max(6, 22 * s);
      hw.forEach(l => { g.beginPath(); l.forEach(([x, z], k) => k ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z))); g.stroke(); });
    }
    // streets: every row and column of nodes, out to the cul-de-sacs
    const roadW = Math.max(4, 10 * s);
    const cols = [...new Set(nodes.map(n => n.x))], rows = [...new Set(nodes.map(n => n.z))];
    g.strokeStyle = '#5a5d63'; g.lineWidth = roadW; g.lineCap = 'butt';
    for (const z of rows) { const xs = nodes.filter(n => n.z === z).map(n => n.x); g.beginPath(); g.moveTo(X(Math.min(...xs) - (EXT - B)), Z(z)); g.lineTo(X(Math.max(...xs) + (EXT - B)), Z(z)); g.stroke(); }
    for (const x of cols) { const zs = nodes.filter(n => n.x === x).map(n => n.z); g.beginPath(); g.moveTo(X(x), Z(Math.min(...zs) - (EXT - B))); g.lineTo(X(x), Z(Math.max(...zs) + (EXT - B))); g.stroke(); }
    g.fillStyle = '#5a5d63';
    const cul = (x, z) => { g.beginPath(); g.arc(X(x), Z(z), Math.max(3, 14 * s), 0, 7); g.fill(); };
    for (const z of rows) { const xs = nodes.filter(n => n.z === z).map(n => n.x); cul(Math.min(...xs) - (EXT - B), z); cul(Math.max(...xs) + (EXT - B), z); }
    for (const x of cols) { const zs = nodes.filter(n => n.x === x).map(n => n.z); cul(x, Math.min(...zs) - (EXT - B)); cul(x, Math.max(...zs) + (EXT - B)); }
    g.lineCap = 'round';

    // parking lot
    const L = R.LOT;
    if (L) {
      g.fillStyle = '#4a4d53'; g.fillRect(X(L.x0), Z(L.z0), (L.x1 - L.x0) * s, (L.z1 - L.z0) * s);
      g.fillRect(X(L.exitX - L.exitHalf), Z(B + 5), L.exitHalf * 2 * s, (L.z0 - B - 5) * s + 1);
      g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 1;
      for (let x = L.x0 + 2; x <= L.x1 - 2; x += 3) {
        g.beginPath(); g.moveTo(X(x), Z(L.z0)); g.lineTo(X(x), Z(L.z0 + 5.5)); g.moveTo(X(x), Z(L.z1)); g.lineTo(X(x), Z(L.z1 - 5.5)); g.stroke();
      }
      g.fillStyle = '#cfd8e3'; g.font = '700 ' + Math.max(9, Math.round(side / 34)) + 'px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('P', X((L.x0 + L.x1) / 2), Z((L.z0 + L.z1) / 2));
    }

    // intersections
    const sym = Math.max(6, Math.min(ov ? 17 : 12, side / 36));
    const gl = goals(R), glIds = new Set(gl.map(n => n.id));
    const doneIds = new Map(); passed.forEach((p, k) => doneIds.set(p.id, (doneIds.get(p.id) || []).concat(k + 1)));
    const nextN = !P.lot ? (P.inNode || P.node) : null;
    for (const n of nodes) {
      const cx = X(n.x), cz = Z(n.z), done = doneIds.has(n.id);
      g.globalAlpha = done && n !== nextN ? 0.55 : 1;
      if (n.round) {
        const r = Math.max(sym, 12.5 * s);
        g.fillStyle = '#5a5d63'; g.beginPath(); g.arc(cx, cz, r + 2, 0, 7); g.fill();
        g.fillStyle = '#3d7a3d'; g.beginPath(); g.arc(cx, cz, r * 0.5, 0, 7); g.fill();
        g.strokeStyle = '#f2f2f2'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cz, r, 0, 7); g.stroke();
      } else if (n.sig) {
        const w = sym * 0.75, h = sym * 1.9;
        g.fillStyle = '#111'; g.fillRect(cx - w / 2, cz - h / 2, w, h);
        ['#ff3a2a', '#ffb21a', '#2bff6e'].forEach((c, k) => { g.fillStyle = c; g.beginPath(); g.arc(cx, cz - h / 3 + k * h / 3, w * 0.32, 0, 7); g.fill(); });
      } else {
        g.fillStyle = '#d32020'; g.strokeStyle = '#fff'; g.lineWidth = 1.2; g.beginPath();
        for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4; g[k ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * sym * 0.85, cz + Math.sin(a) * sym * 0.85); }
        g.closePath(); g.fill(); g.stroke();
      }
      g.globalAlpha = 1;
      // still to visit: pulsing dashed outline
      if (glIds.has(n.id)) {
        const pr = sym * 1.9 + 3 * Math.sin(t * 4);
        g.strokeStyle = '#ff5ad8'; g.lineWidth = 2.5; g.setLineDash([5, 4]); g.lineDashOffset = -t * 12;
        g.beginPath(); g.arc(cx, cz, Math.max(pr, n.round ? 12.5 * s + 6 : 0), 0, 7); g.stroke(); g.setLineDash([]);
      }
      // done: green tick and the order it was driven
      if (done) {
        const tx = cx + sym * 1.1, tz = cz - sym * 1.1;
        g.fillStyle = '#1d7a2c'; g.beginPath(); g.arc(tx, tz, sym * 0.75, 0, 7); g.fill();
        g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(tx - sym * 0.35, tz); g.lineTo(tx - sym * 0.08, tz + sym * 0.3); g.lineTo(tx + sym * 0.4, tz - sym * 0.32); g.stroke();
        g.fillStyle = '#9fe8a8'; g.font = '800 ' + Math.round(sym * 1.0) + 'px system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
        g.fillText(doneIds.get(n.id).join(','), tx + sym * 0.85, tz);
      }
    }

    // next step the GPS has chosen
    const arrowCol = '#ffd84a';
    const arrowHead = (x, z, ang, sz) => {
      g.beginPath(); g.moveTo(x + Math.cos(ang) * sz, z + Math.sin(ang) * sz);
      g.lineTo(x + Math.cos(ang + 2.5) * sz, z + Math.sin(ang + 2.5) * sz); g.lineTo(x + Math.cos(ang - 2.5) * sz, z + Math.sin(ang - 2.5) * sz); g.closePath(); g.fill();
    };
    if (nextN && P.gps && P.a >= 0 && P.a < 4) {
      const n = nextN, d = DIRS[P.a], e = P.gps === 'L' ? leftOf(d) : P.gps === 'R' ? rightOf(d) : d;
      const cx = X(n.x), cz = Z(n.z), arm = Math.max(26 * s, sym * 3.2);
      const pulse = 0.6 + 0.4 * Math.sin(t * 5);
      g.strokeStyle = 'rgba(255,216,74,' + pulse + ')'; g.lineWidth = 3;
      g.beginPath(); g.arc(cx, cz, Math.max(sym * 1.6, n.round ? 12.5 * s + 4 : 0), 0, 7); g.stroke();
      g.strokeStyle = arrowCol; g.fillStyle = arrowCol; g.lineWidth = Math.max(3, sym * 0.45);
      const ix = cx - d[0] * arm, iz = cz - d[1] * arm, ex = cx + e[0] * arm, ez = cz + e[1] * arm;
      g.beginPath();
      if (n.round) {
        // counter-clockwise round the ring (as seen from above), from the entry leg to the exit leg
        const r = Math.max(sym, 12.5 * s) * 0.78, a0 = Math.atan2(-d[1], -d[0]);
        let a1 = Math.atan2(e[1], e[0]); while (a1 > a0) a1 -= 2 * Math.PI;
        g.moveTo(ix, iz); g.lineTo(cx + Math.cos(a0) * r, cz + Math.sin(a0) * r);
        g.arc(cx, cz, r, a0, a1, true); g.lineTo(ex, ez); g.stroke();
        const no = { R: 1, S: 2, L: 3 }[P.gps];
        g.fillStyle = '#111'; g.font = '900 ' + Math.round(sym * 1.1) + 'px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.beginPath(); g.arc(cx, cz, sym * 0.75, 0, 7); g.fillStyle = arrowCol; g.fill(); g.fillStyle = '#111'; g.fillText(String(no), cx, cz + 0.5);
        g.fillStyle = arrowCol;
      } else { g.moveTo(ix, iz); g.lineTo(cx, cz); g.lineTo(ex, ez); g.stroke(); }
      arrowHead(ex + e[0] * sym * 0.5, ez + e[1] * sym * 0.5, Math.atan2(e[1], e[0]), sym * 1.1);
    } else if (P.lot && L) {
      // in the lot: drive to the exit, then turn right onto the street (what the dash GPS says)
      const ex = X(L.exitX), ez = Z(L.z0 + 2);
      g.strokeStyle = arrowCol; g.fillStyle = arrowCol; g.lineWidth = Math.max(3, sym * 0.4);
      g.beginPath(); g.moveTo(ex, ez); g.lineTo(ex, Z(B + 2)); g.lineTo(X(L.exitX + 22), Z(B + 2)); g.stroke();
      arrowHead(X(L.exitX + 22) + sym * 0.5, Z(B + 2), 0, sym * 1.1);
      g.strokeStyle = 'rgba(255,216,74,' + (0.6 + 0.4 * Math.sin(t * 5)) + ')'; g.lineWidth = 2.5;
      g.strokeRect(X(L.exitX - L.exitHalf) - 2, Z(B + 5) - 2, L.exitHalf * 2 * s + 4, (L.z0 - B - 5) * s + 4);
    }

    // V2: the planned route with direction arrows (whole route on the overview, what is left on the MAP)
    const route = routePts(R, ov);
    if (route.length > 1) {
      g.save();
      g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = Math.max(5, sym * 0.6);
      g.beginPath(); route.forEach(([x, z], k) => k ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z))); g.stroke();
      g.strokeStyle = '#ffd84a'; g.lineWidth = Math.max(2.5, sym * 0.32);
      g.beginPath(); route.forEach(([x, z], k) => k ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z))); g.stroke();
      // little arrows along the line, every so many pixels
      const gap = Math.max(34, sym * 3.4), head = Math.max(5, sym * 0.62);
      let carry = gap * 0.5;
      g.fillStyle = '#ffd84a'; g.strokeStyle = '#3a2a00'; g.lineWidth = 1;
      for (let k = 1; k < route.length; k++) {
        const ax = X(route[k - 1][0]), az = Z(route[k - 1][1]), bx = X(route[k][0]), bz = Z(route[k][1]);
        const len = Math.hypot(bx - ax, bz - az); if (len < 0.5) continue;
        const ang = Math.atan2(bz - az, bx - ax);
        let at = carry;
        while (at < len) {
          const x = ax + (bx - ax) * at / len, z = az + (bz - az) * at / len;
          g.beginPath(); g.moveTo(x + Math.cos(ang) * head, z + Math.sin(ang) * head);
          g.lineTo(x + Math.cos(ang + 2.45) * head, z + Math.sin(ang + 2.45) * head);
          g.lineTo(x + Math.cos(ang - 2.45) * head, z + Math.sin(ang - 2.45) * head); g.closePath(); g.fill(); g.stroke();
          at += gap;
        }
        carry = at - len;
      }
      // FINISH flag (chequered square) where the route ends = back at the start
      const [fx2, fz2] = route[route.length - 1], q = Math.max(4, sym * 0.42);
      for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { g.fillStyle = (a + b) % 2 ? '#111' : '#fff'; g.fillRect(X(fx2) - 1.5 * q + a * q, Z(fz2) - 1.5 * q + b * q, q, q); }
      g.fillStyle = '#fff'; g.font = '800 ' + Math.round(sym * 0.9) + 'px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'top';
      g.fillText('FINISH', X(fx2), Z(fz2) + 1.7 * q);
      g.restore();
    }
    // other cars
    const ai = R.AI || [];
    g.fillStyle = '#e8e8e8';
    for (const c of ai) if (c && typeof c.x === 'number' && typeof c.z === 'number') { g.beginPath(); g.arc(X(c.x), Z(c.z), Math.max(2, 1.6 * s + 1), 0, 7); g.fill(); }
    // build 18: classmates (ghost cars, ghosts.js): coloured dots with their initials
    if (window.RR_GHOSTS) {
      const gr = Math.max(4, sym * 0.5);
      g.font = '800 ' + Math.max(10, Math.round(sym * 0.85)) + 'px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'bottom';
      for (const gh of window.RR_GHOSTS.list()) {
        const gx = X(gh.x), gz = Z(gh.z);
        g.fillStyle = gh.css; g.strokeStyle = '#111'; g.lineWidth = 1.5; g.beginPath(); g.arc(gx, gz, gr, 0, 7); g.fill(); g.stroke();
        g.lineWidth = 3; g.strokeStyle = '#111'; g.strokeText(gh.ini, gx, gz - gr - 1); g.fillStyle = '#fff'; g.fillText(gh.ini, gx, gz - gr - 1);
      }
    }
    // you: an arrow pointing the way the car faces
    const px = X(P.x), pz = Z(P.z), fx = Math.sin(P.h), fz = Math.cos(P.h), sz = Math.max(8, sym * 1.25);
    const rx = -fz, rz = fx;
    g.fillStyle = '#4da3ff'; g.strokeStyle = '#fff'; g.lineWidth = 2;
    g.beginPath();
    g.moveTo(px + fx * sz, pz + fz * sz);
    g.lineTo(px - fx * sz * 0.7 + rx * sz * 0.65, pz - fz * sz * 0.7 + rz * sz * 0.65);
    g.lineTo(px - fx * sz * 0.35, pz - fz * sz * 0.35);
    g.lineTo(px - fx * sz * 0.7 - rx * sz * 0.65, pz - fz * sz * 0.7 - rz * sz * 0.65);
    g.closePath(); g.fill(); g.stroke();
    // north marker
    g.fillStyle = '#cfd8e3'; g.font = '800 11px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'top'; g.fillText('N ↑', side - 16, 4);

    if (ov) {
      g.fillStyle = '#1a9a3a'; g.strokeStyle = '#fff'; g.lineWidth = 2;
      g.beginPath(); g.arc(px, pz, sz * 1.5, 0, 7); g.stroke();
      g.fillStyle = '#9fe8a8'; g.font = '900 ' + Math.round(sym * 1.05) + 'px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'bottom';
      g.fillText('START', px, pz - sz * 1.6);
    }
    return { gl, total };
  }
  function draw() {
    const R = window.ROAD;
    if (!R || !R.P || panel.hidden) return;
    const res = paint(g, side, false), P = R.P, total = res.total, gl = res.gl;
    // header text
    const done = Math.min(P.stops || 0, total);
    document.getElementById('rrMapCount').textContent = P.lot ? 'Parking lot · 0 of ' + total : done + ' of ' + total + ' done';
    if (window.ROAD_COUNTRY && R.SCENARIO === 'country') document.getElementById('rrMapCount').textContent = 'Country road';   // P7g
    const ga = document.getElementById('gpsArrow'), gt = document.getElementById('gpsText'), gd = document.getElementById('gpsDist');
    const left = gl.map(n => n.round ? 'roundabout' : n.sig ? 'traffic lights' : 'stop').filter((v, k, a) => a.indexOf(v) === k);
    document.getElementById('rrMapNext').textContent = 'Next: ' + ((ga ? ga.textContent + ' ' : '') + (gt ? gt.textContent : '') + (gd && gd.textContent ? ' · ' + gd.textContent : '')).trim() +
      (left.length && !P.done ? '  |  Still to visit: ' + left.join(', ') : '');
  }

  // ---------- START OVERVIEW (Rory: "a large map showing the overview of the course before starting;
  //            any key press hides it and brings you to the car view") ----------
  // Shown full-screen whenever a drive starts: page load, RESET / DRIVE AGAIN, a new scenario. sim.js shows its
  // GOAL card at those moments, so we watch #goal: when it appears we fold its text into this overview and hide it
  // (never two overlays at once). Any key, click or tap closes it; that first key is swallowed so it does not drive.
  const TIP = 'Tip: press Ctrl and + to make the instruments bigger, Ctrl and \u2212 to make them smaller (Ctrl 0 resets).';
  const ovCss = document.createElement('style');
  ovCss.textContent = [
    '#rrOv{position:fixed;inset:0;z-index:8;background:rgba(8,12,18,.94);display:flex;align-items:center;justify-content:center;padding:10px;cursor:pointer;',
    'color:#e8eef6;font:600 15px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}',
    '#rrOv[hidden]{display:none}',
    '#rrOv .in{display:flex;gap:18px;align-items:center;max-width:100%;max-height:100%}',
    '#rrOv.tall .in{flex-direction:column;gap:8px}',
    '#rrOv canvas{display:block;border-radius:10px;border:2px solid #3a4b63;flex:none}',
    '#rrOv .tx{max-width:460px;overflow:auto;max-height:calc(100vh - 24px)}',
    '#rrOv h2{margin:0 0 6px;color:#ffd84a;letter-spacing:2px;font-size:22px}',
    '#rrOv .goal small{display:block;margin-top:6px;font-size:13px;color:#bbb}',
    '#rrOv .visit{margin-top:8px;color:#ff9be9;font-weight:800}',
    '#rrOv .tip{margin-top:8px;font-size:13px;color:#9fc9ff}',
    '#rrOv .go{margin-top:12px;font-size:22px;font-weight:900;color:#4dff66;animation:rrOvP 1.2s infinite}',
    '@keyframes rrOvP{50%{opacity:.45}}',
    '#rrOv .leg{display:flex;flex-wrap:wrap;gap:3px 12px;margin-top:8px;font-size:12px;color:#cfd8e3}',
    '#rrOv .leg span{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}',
    '#rrOv .leg i{display:inline-block;width:11px;height:11px;flex:none}',
    '#rrOv .leg .oct{background:#d32020;clip-path:polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)}',
    '#rrOv .leg .lt{width:6px;border-radius:2px;background:linear-gradient(#ff3a2a 0 33%,#ffb21a 33% 66%,#2bff6e 66%);outline:1px solid #111}',
    '#rrOv .leg .rb{border:2px solid #cfd8e3;border-radius:50%}',
    '#rrOv .leg .nx{border:2px solid #ffd84a;border-radius:50%}',
    '#rrOv .leg .gl{border:2px dashed #ff5ad8;border-radius:50%}',
    '#rrOv .leg .dn{color:#5be36b;width:auto;height:auto;font-style:normal;font-weight:900}',
    '#rrOv .leg .me{width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-bottom:11px solid #4da3ff}',
    '#rrOv .leg .ai{width:7px;height:7px;border-radius:50%;background:#e8e8e8}',
    '@media (max-height:520px){#rrOv{font-size:12px}#rrOv h2{font-size:16px}#rrOv .go{font-size:16px;margin-top:6px}#rrOv .goal small,#rrOv .tip{font-size:11px}#rrOv .leg{font-size:10px}}',
    '@media (max-width:700px) and (orientation:portrait){#rrOv{font-size:13px}#rrOv h2{font-size:18px}#rrOv .go{font-size:18px}#rrOv .goal small,#rrOv .tip{font-size:11.5px}}',
  ].join('');
  document.head.append(ovCss);
  const ov = document.createElement('div');
  ov.id = 'rrOv'; ov.hidden = true;
  ov.innerHTML = '<div class="in"><canvas></canvas><div class="tx"><h2>ROUTE OVERVIEW</h2><div class="goal"></div><div class="visit"></div>' +
    '<div class="leg">' + panel.querySelector('#rrMapLeg').innerHTML + '</div><div class="tip">' + TIP + '</div>' +
    '<div class="go">Press any key or tap to start</div></div></div>';
  document.body.append(ov);
  const ovCv = ov.querySelector('canvas'), ovG = ovCv.getContext('2d');
  let ovSide = 400;
  function ovLayout() {
    const W = window.innerWidth, H = window.innerHeight, tall = W < H * 1.15;
    ov.classList.toggle('tall', tall);
    ovSide = Math.max(160, Math.floor(tall ? Math.min(W - 24, H * 0.5) : Math.min(H - 24, W * 0.56)));
    ov.querySelector('.tx').style.maxWidth = tall ? Math.min(W - 24, 560) + 'px' : Math.max(200, Math.min(460, W - ovSide - 50)) + 'px';
    ov.querySelector('.tx').style.maxHeight = tall ? (H - ovSide - 36) + 'px' : (H - 24) + 'px';
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ovCv.width = Math.round(ovSide * dpr); ovCv.height = Math.round(ovSide * dpr);
    ovCv.style.width = ovSide + 'px'; ovCv.style.height = ovSide + 'px';
    ovG.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function ovDraw() {
    const R = window.ROAD; if (!R || !R.P) return;
    const res = paint(ovG, ovSide, true);
    const names = (res ? res.gl : []).map(n => n.round ? 'the roundabout' : n.sig ? 'the traffic lights' : 'a stop').filter((v, k, a) => a.indexOf(v) === k);
    const tot = R.STOPS_TO_FINISH || 8;
    const CHL = window.RR_CHALLENGE;   // build challenge: a challenge segment is short, and does not go back to the start
    if (CHL && CHL.running && CHL.cur) { ov.querySelector('.visit').textContent = 'Challenge segment ' + (CHL.k + 1) + ' of ' + CHL.segs.length + ': ' + CHL.cur.name + '. Follow the GPS (and the yellow arrows, if there are any). The segment ends by itself when the skill is done.'; return; }
    if (R.SCENARIO === 'highway') { ov.querySelector('.visit').textContent = 'From the on-ramp to Exit 14 (blue line, about 6 km). The GPS on the dash tells you each step.'; return; }   // HWY: multi-lane highway (highway.js)
    if (R.SCENARIO === 'country') { ov.querySelector('.visit').textContent = 'From the yard at HOME to the FARM yard at the end of the road. The GPS tells you when to turn.'; return; }   // build feel
    ov.querySelector('.visit').textContent = 'Follow the yellow arrows: ' + tot + ' intersections' + (names.length ? ' (through ' + names.join(' and ') + ')' : '') + ', then back to the start (FINISH). The GPS tells you each turn, and the one after it.';
  }
  function showOverview() {
    const goal = document.getElementById('goal'), gt = document.getElementById('goalText');
    ov.querySelector('.goal').innerHTML = gt ? gt.innerHTML : '';          // text made by sim.js (the GOAL card)
    if (goal) goal.hidden = true;                                           // folded in here: one overlay at a time
    toggle(false);
    ov.hidden = false; ovLayout(); ovDraw();
  }
  function hideOverview() { ov.hidden = true; }
  ov.addEventListener('click', (e) => { e.stopPropagation(); hideOverview(); });
  ['pointerdown', 'pointerup', 'touchstart'].forEach(t => ov.addEventListener(t, (e) => e.stopPropagation()));
  // capture phase on window: runs before sim.js's own keydown handler, so the first key only closes the overview
  window.addEventListener('keydown', (e) => {
    if (ov.hidden) return;
    if (e.ctrlKey || e.metaKey || e.altKey || /^(Control|Shift|Alt|Meta)/.test(e.code || '')) return;   // let Ctrl + / Ctrl - zoom work
    e.preventDefault(); e.stopImmediatePropagation(); hideOverview();
  }, true);
  window.addEventListener('resize', () => { if (!ov.hidden) { ovLayout(); ovDraw(); } });
  // a drive starts whenever sim.js un-hides its GOAL card
  function watchGoal() {
    const goal = document.getElementById('goal');
    if (!goal) return;
    new MutationObserver(() => { if (!goal.hidden) showOverview(); }).observe(goal, { attributes: true, attributeFilter: ['hidden'] });
    if (!goal.hidden) showOverview();
  }

  // ---------- every frame: keep track of passed intersections; redraw only while open ----------
  let watching = false;
  function loop() {
    const R = window.ROAD;
    if (R && R.P && !watching) { watching = true; watchGoal(); }
    if (R && R.P) { try { track(R); if (!panel.hidden) { draw(); fit(); } if (!ov.hidden) ovDraw(); } catch (err) { /* the map must never stop the sim */ console.warn('route map', err); } }
    if (!btn) addButton();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  window.RR_MAP = { toggle, get overview() { return !ov.hidden; }, get open() { return !panel.hidden; }, get passed() { return passed.slice(); } };   // for testing
})();
