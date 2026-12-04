// ==========================================================
//  BOAT READY - LABELS THAT NEVER OVERLAP - V1  (script #7, build bt-5, Dec 4 2026)
//  Rory (Dec 4 2026, phone sideways, Lesson 7, VOCAB on): "there's a whole bunch of markers that are all jumbled
//  together." and "maybe you should put little arrows over things that I'm supposed to be aware of with a little label."
//  A layer of labels, each tied to a point on the screen (a part of the boat, a buoy, another boat) by a thin line
//  with a little arrow head. Every frame the label boxes are pushed apart from each other, from the point each one
//  labels, and from the buttons and boxes on the screen. A label that still can't find room is hidden for that
//  frame (the least important one goes), so two labels never sit on top of each other.
//
//  const layer = makeLabelLayer(rootEl, { color: '#ffd84a' });
//  layer.update(items, obstacles)   items: [{ id, html, ax, ay, dx, dy, pri, alpha }]
//      ax, ay = the point being labelled (CSS px); dx, dy = where the label would like to sit, from that point;
//      pri = higher wins when there is no room; alpha = 0..1 (fades with distance)
//      obstacles: [{ l, t, r, b }] screen boxes the labels must stay off (buttons, dash, map, goal box...)
//  layer.clear()                    hide everything
//  layer.shown()                    [{ id, l, t, r, b }] of the labels drawn last frame (tests)
// ==========================================================
const NS = 'http://www.w3.org/2000/svg';

export function makeLabelLayer(root, opts) {
  opts = opts || {};
  const color = opts.color || '#ffd84a', cls = opts.cls || 'lab';
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'lnk');
  const mid = 'ah' + Math.random().toString(36).slice(2, 7);
  svg.innerHTML = `<defs><marker id="${mid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">` +
    `<path d="M0,0 L10,5 L0,10 z" fill="${color}" stroke="#111" stroke-width="1"/></marker></defs>`;
  root.prepend(svg);
  const pool = new Map();
  let last = [];

  function get(id, html) {
    let o = pool.get(id);
    if (!o) {
      const div = document.createElement('div'); div.className = cls; root.append(div);
      const sh = document.createElementNS(NS, 'line'); sh.setAttribute('stroke', 'rgba(0,0,0,.75)'); sh.setAttribute('stroke-width', '4'); sh.setAttribute('stroke-linecap', 'round');
      const ln = document.createElementNS(NS, 'line'); ln.setAttribute('stroke', color); ln.setAttribute('stroke-width', '2'); ln.setAttribute('marker-end', `url(#${mid})`);
      svg.append(sh, ln);
      o = { div, sh, ln, html: null, w: 0, h: 0, x: 0, y: 0, fresh: true };
      pool.set(id, o);
    }
    if (o.html !== html) { o.div.innerHTML = html; o.html = html; o.w = 0; }
    return o;
  }
  function hide(o) { o.div.style.display = 'none'; o.sh.style.display = 'none'; o.ln.style.display = 'none'; o.fresh = true; }
  const M = 4;   // gap kept between boxes (px)
  function overlap(a, b) {   // boxes as centre + half size: how far they overlap on each axis
    return [a.hw + b.hw + M - Math.abs(a.x - b.x), a.hh + b.hh + M - Math.abs(a.y - b.y)];
  }

  function update(items, obstacles) {
    const W = innerWidth, H = innerHeight, used = new Set(), L = [];
    obstacles = (obstacles || []).map(r => ({ x: (r.l + r.r) / 2, y: (r.t + r.b) / 2, hw: (r.r - r.l) / 2, hh: (r.b - r.t) / 2 }));
    for (const it of items) {
      if (!(it.alpha > 0.04)) continue;
      const o = get(it.id, it.html); used.add(it.id);
      o.div.style.display = '';
      if (!o.w) { o.w = o.div.offsetWidth; o.h = o.div.offsetHeight; }
      if (!o.w) continue;
      const tx = it.ax + (it.dx || 0), ty = it.ay + (it.dy || 0);
      if (o.fresh) { o.x = tx; o.y = ty; o.fresh = false; }
      else { o.x += (tx - o.x) * 0.25; o.y += (ty - o.y) * 0.25; }   // follow the point, but keep last frame's room-making
      L.push({ it, o, x: o.x, y: o.y, hw: o.w / 2, hh: o.h / 2, pri: it.pri || 0 });
    }
    // the points being labelled are small obstacles too (a label must not hide what another label points at)
    const pts = L.map(l => ({ x: l.it.ax, y: l.it.ay, hw: 7, hh: 7, own: l }));
    const fit = l => { l.x = Math.max(l.hw + 2, Math.min(W - l.hw - 2, l.x)); l.y = Math.max(l.hh + 2, Math.min(H - l.hh - 2, l.y)); };
    function pushOff(l, ob, share) {     // move l (and maybe ob) apart along the shorter way out
      const [ox, oy] = overlap(l, ob); if (ox <= 0 || oy <= 0) return false;
      if (ox < oy * 1.6) { const s = Math.sign(l.x - ob.x) || 1; if (share) { l.x += s * ox / 2; ob.x -= s * ox / 2; } else l.x += s * ox; }
      else { const s = Math.sign(l.y - ob.y) || -1; if (share) { l.y += s * oy / 2; ob.y -= s * oy / 2; } else l.y += s * oy; }
      return true;
    }
    for (let k = 0; k < 40; k++) {
      let moved = false;
      for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) moved = pushOff(L[i], L[j], true) || moved;
      for (const l of L) {
        for (const ob of obstacles) moved = pushOff(l, ob, false) || moved;
        for (const p of pts) if (p.own !== l) moved = pushOff(l, p, false) || moved;
        fit(l);
      }
      if (!moved) break;
    }
    // last check: anything still overlapping loses to the more important label (or stays off a button)
    L.sort((a, b) => b.pri - a.pri);
    const ok = [];
    for (const l of L) {
      const bad = ok.some(m => { const [ox, oy] = overlap(l, m); return ox > M && oy > M; }) ||
        obstacles.some(ob => { const [ox, oy] = overlap(l, ob); return ox > M && oy > M; });
      if (bad) { hide(l.o); used.delete(l.it.id); continue; }
      ok.push(l);
    }
    last = [];
    for (const l of ok) {
      const o = l.o, it = l.it; o.x = l.x; o.y = l.y;
      o.div.style.transform = `translate(${Math.round(l.x - l.hw)}px,${Math.round(l.y - l.hh)}px)`;
      o.div.style.opacity = Math.min(1, it.alpha).toFixed(2);
      last.push({ id: it.id, l: l.x - l.hw, t: l.y - l.hh, r: l.x + l.hw, b: l.y + l.hh });
      // leader line from the edge of the box to the point, with an arrow head at the point
      const dx = it.ax - l.x, dy = it.ay - l.y;
      const k = Math.min(dx ? l.hw / Math.abs(dx) : 1e9, dy ? l.hh / Math.abs(dy) : 1e9);
      const sx = l.x + dx * Math.min(1, k), sy = l.y + dy * Math.min(1, k);
      const len = Math.hypot(it.ax - sx, it.ay - sy);
      const show = k < 1 && len > 6;
      for (const ln of [o.sh, o.ln]) {
        ln.style.display = show ? '' : 'none'; if (!show) continue;
        ln.setAttribute('x1', sx.toFixed(1)); ln.setAttribute('y1', sy.toFixed(1));
        ln.setAttribute('x2', it.ax.toFixed(1)); ln.setAttribute('y2', it.ay.toFixed(1));
        ln.style.opacity = Math.min(1, it.alpha).toFixed(2);
      }
    }
    pool.forEach((o, id) => { if (!used.has(id)) hide(o); });
  }
  function clear() { pool.forEach(hide); last = []; }
  return { update, clear, shown: () => last };
}
