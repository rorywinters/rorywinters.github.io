// ==========================================================
//  MEASUREMENT LAB - LIVE READING ("Show reading") - V3
//  V3: optional apparatus: () => element (the tool's own group), so the box goes beside the tool itself
//  when the picture also holds a big board or bench (speed square, combination square).
//  V2: just the reading (no small line under it); the box sits beside the apparatus when there is room, so it never covers it.
//  Teaching help for every tool. A "Show reading (0 points)" button
//  sits next to Hint. When it is on, a box on the tool shows the
//  reading the tool is showing right now and updates as the tool
//  moves (thimble, jaw, riders, plunger...). It sits under the part
//  being read when the tool gives an anchor point, otherwise at the
//  bottom middle of the picture.
//  Scoring: any object worked on while it is on scores 0 (it.shown),
//  the same as a hint. The page marks it; see MLabLive.mark().
//  Use: const L = MLabLive({ stage: svgEl, after: buttonEl,
//         read: () => ({ big: '7.73 mm', small: 'sleeve 7.5 + thimble 0.23' }),
//         anchor: () => ({ x, y }) | null,      // a point in the svg's own coordinates
//         offSide: 'left',                     // optional: zoomed in past the anchor -> bottom-left corner
//         onTurnOn: () => {} });                // mark the current object
//         apparatus: () => svgGroup              // optional (V3): the part the box must sit beside (default: the first <g>)
//  L.isOn(), L.update()
// ==========================================================
(function () {
const css = `
.liveRead{position:absolute;z-index:5;pointer-events:none;background:#123047;color:#fff;border:2px solid #f0b429;border-radius:10px;
  padding:4px 12px 5px;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.25);font-family:Arial,Helvetica,sans-serif;white-space:nowrap}
.liveRead .lrT{font-size:.72rem;letter-spacing:.04em;text-transform:uppercase;color:#f8d77a}
.liveRead .lrB{font-size:1.55rem;font-weight:700;line-height:1.15}
.liveRead .lrS{font-size:.8rem;color:#d6e2ea}
.liveRead.hidden{display:none}
#showRead{border-color:#0f6aa6;color:#0b4f7c;background:#eef6fc}
#showRead[aria-pressed="true"]{background:#0f6aa6;color:#fff;font-weight:700}
@media (max-width:640px){.liveRead .lrB{font-size:1.2rem}.liveRead{padding:3px 8px}}`;
const st = document.createElement('style'); st.textContent = css; document.head.append(st);

window.MLabLive = function (o) {
  const svg = o.stage, wrap = svg.parentElement;
  const box = document.createElement('div'); box.id = 'liveRead'; box.className = 'liveRead hidden'; box.setAttribute('aria-live', 'polite');
  wrap.append(box);
  const b = document.createElement('button'); b.type = 'button'; b.id = 'showRead'; b.setAttribute('aria-pressed', 'false');
  b.textContent = 'Show reading (0 points)';
  b.title = 'Teaching help: shows the reading live while you move the tool. Any object you work on while it is on scores 0. Turn it off to earn points.';
  o.after.after(b);
  let on = false, last = '', raf = 0;
  function place() {
    const W = wrap.clientWidth, Hh = wrap.clientHeight, bw = box.offsetWidth, bh = box.offsetHeight;
    let x = W / 2, y = Hh - bh - 10;
    const a = o.anchor && o.anchor();
    if (a && svg.getScreenCTM()) {
      const p = svg.createSVGPoint(); p.x = a.x; p.y = a.y;
      const s = p.matrixTransform(svg.getScreenCTM()), r = wrap.getBoundingClientRect();
      x = s.x - r.left; y = s.y - r.top + 8;
      // the part is below the picture (zoomed in): tools can ask for the bottom-left corner instead, so the box doesn't cover the scale being read
      if (o.offSide === 'left' && y > Hh - bh - 6) x = bw / 2 + 6;
    }
    // V2: beside the apparatus, not on top of it, when there is room at its side (cylinder, syringe, thermometer...)
    try {
      const r = wrap.getBoundingClientRect(), g = (o.apparatus && o.apparatus()) || svg.querySelector('g'), gb = g && g.getBoundingClientRect();
      if (gb && gb.width) {
        const gl = Math.max(0, gb.left - r.left), gr = Math.min(W, gb.right - r.left), cy = a && svg.getScreenCTM() ? y - 8 : Hh / 2;
        const ty = Math.max(6, Math.min(Hh - bh - 6, cy - bh / 2));
        if (W - gr >= bw + 24) { box.style.left = (gr + 14) + 'px'; box.style.top = ty + 'px'; return; }
        if (gl >= bw + 24) { box.style.left = (gl - bw - 14) + 'px'; box.style.top = ty + 'px'; return; }
      }
    } catch (e) {}
    const left = Math.max(6, Math.min(W - bw - 6, x - bw / 2)), top = Math.max(6, Math.min(Hh - bh - 6, y));
    box.style.left = left + 'px'; box.style.top = top + 'px';
  }
  function update() {
    if (!on || !b.offsetParent) { box.classList.add('hidden'); return; }   // hidden with its card (e.g. a Teach mode)
    const r = o.read() || { big: '—' };
    const html = `<div class="lrT">Reading</div><div class="lrB">${r.big}</div>`;
    if (html !== last) { box.innerHTML = html; last = html; }
    box.classList.remove('hidden');
    place();
  }
  function loop() { update(); raf = on ? requestAnimationFrame(loop) : 0; }   // real time: follows every drag and button press
  function set(v) {
    on = v; b.setAttribute('aria-pressed', String(on));
    b.textContent = on ? 'Reading shown (0 points)' : 'Show reading (0 points)';
    if (on) { if (o.onTurnOn) o.onTurnOn(); if (!raf) loop(); } else { box.classList.add('hidden'); }
  }
  b.onclick = () => set(!on);
  return { isOn: () => on, update, set };
};
// marks an object as "reading shown" (0 points) if the reading is on while it is being worked on
window.MLabLive.mark = function (L, it) { if (L && L.isOn() && it && it.state === 'todo' && !it.shown) { it.shown = true; return true; } return false; };
})();
