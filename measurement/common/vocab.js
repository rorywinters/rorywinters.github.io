// ==========================================================
//  MEASUREMENT LAB - VOCABULARY (Show names + Vocabulary test) - V2
//  V2: question tabs (common/qtabs.js) above the vocabulary test: any order; an answered
//  question opens read-only; Next goes to the next unanswered one (wrapping); the score shows
//  once every question is answered.
//  Rory's ask: a vocabulary test on each measuring tool. In Practice
//  a "Show names" button labels every part of the tool, to help students
//  learn the words. In Test a "Vocabulary test" is multiple choice (no
//  spelling needed): 5 options a question, exactly one of them right.
//  PRACTICE: "Show names" (teal) sits next to Hint / Show reading. When it
//  is on, each part gets a teal name tag with a leader line to the part.
//  The tags are drawn on the SVG (they pan and zoom with the tool) but
//  keep the same size on screen, and are redrawn every time the tool
//  redraws (new object, slider moved, view changed). It never changes
//  the score. The button is hidden in Test mode.
//  TEST ("Vocabulary test" in the Test row, testmode.js V2): one question
//  per part, shuffled. The tool is shown on its whole view with the part
//  marked (pulsing orange ring + arrow, no names): "What is this part
//  called?" About one question in four is the other way round: a
//  definition is shown, choose the word. Wrong options come from the
//  tool's other part names and its `extra` words, never a synonym of the
//  right answer. 1 point if right, 0 if wrong; the right answer and its
//  meaning are shown, then Next. Keys 1-5 pick an option, Enter = Next.
//  The end uses the big results banner (results.js V2) with review, and
//  the round is logged as "… · Vocabulary test" (session.js).
//  Use (lab.js V17 does this for tools that pass `vocab: { parts, extra, prep }`):
//    const V = MLabVocab({ stage: svgEl, world: gEl,   // the <g> the tool draws into
//      parts: [{ name: 'Meniscus', def: 'the curved top surface of a liquid',
//                at: it => ({ x, y }),        // the part, in the svg's own (viewBox) coordinates
//                label: { dx, dy },           // where the tag sits, in SCREEN pixels from the part
//                when: it => true,            // optional: is the part drawn right now?
//                syn: ['Curve'] }],           // optional: other names for the same part
//      extra: ['Beaker', 'Burette'],          // wrong-answer words that are not parts of this tool
//      item: () => current object, after: buttonEl,
//      hide: () => [elements hidden during the vocabulary test],
//      panelBefore: el, summary: el, scoreChip: el,
//      fresh: () => {},                       // new objects for a new test
//      show: i => {},                         // draw object i on the whole view (prepared for naming)
//      home: () => {} });                     // back to the whole view
//    V.mode('practice' | 'test'), V.startTest(), V.stop(), V.refresh(), V.isTest()
// ==========================================================
(function () {
const NS = 'http://www.w3.org/2000/svg';
const css = `
#vocabBtn{border-color:#0f766e;color:#115e59;background:#ecfdf9}
#vocabBtn:hover{background:#d5f7ef}
#vocabBtn[aria-pressed="true"]{background:#0f766e;border-color:#0f766e;color:#fff;font-weight:700}
.vocabHidden{display:none!important}
#vocabPanel{display:flex;flex-direction:column;gap:8px}
#vocabPanel .vqT{font-weight:600;font-size:1.05rem}
#vocabPanel .vqT small{font-weight:400;color:#5a6b78}
#vocabPanel .vqQ{font-size:1.2rem;font-weight:700;color:#14232f}
#vocabPanel .vqDef{font-size:1.1rem;padding:8px 12px;border-left:5px solid #0f766e;background:#ecfdf9;border-radius:6px}
#vocabPanel .vqOpts{display:flex;flex-wrap:wrap;gap:8px}
#vocabPanel .vqOpts button{flex:1 1 180px;min-height:48px;font-size:1.05rem;text-align:left;display:flex;align-items:center;gap:10px;padding:6px 12px}
#vocabPanel .vqOpts .vqK{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;border-radius:50%;background:#e6eef5;color:#2b4456;font-weight:700;font-size:.9rem}
#vocabPanel .vqOpts button.vqRight{background:#dcfce7;border-color:#16a34a;color:#14532d;font-weight:700;opacity:1}
#vocabPanel .vqOpts button.vqWrong{background:#fee2e2;border-color:#b91c1c;color:#7f1d1d;font-weight:700;opacity:1;text-decoration:line-through}
#vocabPanel .vqFb{font-weight:600;min-height:1.3em;line-height:1.45}
#vocabPanel .vqFb.good{color:#13784a}#vocabPanel .vqFb.bad{color:#a2421a}
#vocabPanel .vqFb .vqDefTxt{font-weight:400;color:#14232f}
#vocabPanel .vqNav{display:flex;gap:8px;flex-wrap:wrap}
#vocabPanel .vqNav button{min-height:44px}
#vocabPanel .vqNext{background:#16a34a;border-color:#15803d;color:#fff;font-weight:700}
@media (max-width:640px){#vocabPanel .vqOpts button{flex:1 1 100%}#vocabPanel .vqQ{font-size:1.05rem}}`;
const st = document.createElement('style'); st.textContent = css; document.head.append(st);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const low = s => String(s).trim().toLowerCase();
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const TEAL = '#0f766e', ORANGE = '#ea580c';
const calm = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

window.MLabVocab = function (o) {
  const svg = o.stage, parts = o.parts || [], extra = o.extra || [];
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  const layer = el('g', { class: 'vocabLayer', 'pointer-events': 'none' }); svg.appendChild(layer);   // after the tool's own <g>, so it is drawn on top
  let on = false, mode = 'practice', T = null;

  // ---------- Show names button (Practice only) ----------
  const b = document.createElement('button'); b.type = 'button'; b.id = 'vocabBtn'; b.setAttribute('aria-pressed', 'false');
  b.title = 'Shows the name of each part of the tool. It does not change your score.';
  const paintBtn = () => { b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Hide names' : 'Show names'; b.classList.toggle('vocabHidden', mode === 'test'); };
  b.onclick = () => { on = !on; paintBtn(); draw(); };
  if (o.after) o.after.after(b);
  paintBtn();

  // ---------- drawing (labels, or the marker in the test) ----------
  const avail = (p, it) => it && (!p.when || p.when(it)) && p.at && p.at(it);
  function geom() {
    const m = svg.getScreenCTM(); if (!m || !m.a) return null;
    const r = svg.getBoundingClientRect(); if (!r.width) return null;
    return { k: 1 / m.a, x0: (r.left - m.e) / m.a, y0: (r.top - m.f) / m.d, x1: (r.right - m.e) / m.a, y1: (r.bottom - m.f) / m.d, narrow: r.width < 600 };
  }
  const offOf = (p, G) => { const d = p.label || { dx: 70, dy: -50 }, f = G.narrow ? .7 : 1; return { dx: d.dx * f, dy: d.dy * f }; };
  function drawLabels(list, G) {
    const k = G.k, fs = (G.narrow ? 11 : 13) * k, pad = 5 * k, gap = 4 * k;
    const lines = el('g', {}, layer), tags = el('g', {}, layer), boxes = [];
    list.forEach(({ p, A }) => {
      if (A.x < G.x0 || A.x > G.x1 || A.y < G.y0 || A.y > G.y1) return;   // the part is off screen (zoomed in elsewhere)
      const d = offOf(p, G), g = el('g', {}, tags);
      const r = el('rect', { rx: 6 * k, fill: TEAL, stroke: '#fff', 'stroke-width': 1.5 * k }, g);
      const t = el('text', { 'font-size': fs, 'font-weight': 700, fill: '#fff', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'Arial, Helvetica, sans-serif' }, g);
      t.textContent = p.name;
      let w = 0, h = fs * 1.2; try { const bb = t.getBBox(); w = bb.width; h = Math.max(bb.height, fs); } catch (e) { w = p.name.length * fs * .6; }
      boxes.push({ p, A, g, r, t, w: w + 2 * pad, h: h + 2 * pad * .6, cx: A.x + d.dx * k, cy: A.y + d.dy * k, dir: Math.sign(d.dy) || 1 });
    });
    // push overlapping tags apart (up or down, the way their leader already goes)
    for (let n = 0; n < 40; n++) {
      let moved = false;
      for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i], c = boxes[j];
        if (Math.abs(a.cx - c.cx) < (a.w + c.w) / 2 + gap && Math.abs(a.cy - c.cy) < (a.h + c.h) / 2 + gap) {
          const dir = Math.sign(c.cy - a.cy) || c.dir; c.cy = a.cy + dir * ((a.h + c.h) / 2 + gap + .01); moved = true;
        }
      }
      // keep every tag inside the picture
      boxes.forEach(B => { const m = 4 * k;
        B.cx = Math.max(G.x0 + B.w / 2 + m, Math.min(G.x1 - B.w / 2 - m, B.cx));
        B.cy = Math.max(G.y0 + B.h / 2 + m, Math.min(G.y1 - B.h / 2 - m, B.cy)); });
      if (!moved) break;
    }
    boxes.forEach(B => {
      el('line', { x1: B.A.x, y1: B.A.y, x2: B.cx, y2: B.cy, stroke: '#fff', 'stroke-width': 4 * k, 'stroke-linecap': 'round', opacity: .8 }, lines);
      el('line', { x1: B.A.x, y1: B.A.y, x2: B.cx, y2: B.cy, stroke: TEAL, 'stroke-width': 1.8 * k }, lines);
      el('circle', { cx: B.A.x, cy: B.A.y, r: 3.6 * k, fill: TEAL, stroke: '#fff', 'stroke-width': 1.4 * k }, lines);
      B.r.setAttribute('x', B.cx - B.w / 2); B.r.setAttribute('y', B.cy - B.h / 2); B.r.setAttribute('width', B.w); B.r.setAttribute('height', B.h);
      B.t.setAttribute('x', B.cx); B.t.setAttribute('y', B.cy);
    });
  }
  function drawMarker(p, A, G, noArrow) {
    const k = G.k, g = el('g', { class: 'vocabMark' }, layer);
    if (!noArrow) {
    // arrow comes from the side the part's name tag would sit on; flipped if that is off screen
    let d = offOf(p, G), L = Math.hypot(d.dx, d.dy) || 1, ux = d.dx / L, uy = d.dy / L;
    const inside = (x, y) => x > G.x0 + 20 * k && x < G.x1 - 20 * k && y > G.y0 + 20 * k && y < G.y1 - 20 * k;
    if (!inside(A.x + ux * 95 * k, A.y + uy * 95 * k)) {
      const sx = Math.sign(ux) || 1, tries = [[sx, 0], [ux, -uy], [-ux, uy], [-ux, -uy], [0, -1], [0, 1], [-sx, 0]];
      for (const [x, y] of tries) { const n = Math.hypot(x, y); if (inside(A.x + x / n * 95 * k, A.y + y / n * 95 * k)) { ux = x / n; uy = y / n; break; } }
    }
    const tail = { x: A.x + ux * 95 * k, y: A.y + uy * 95 * k }, head = { x: A.x + ux * 26 * k, y: A.y + uy * 26 * k };
    el('line', { x1: tail.x, y1: tail.y, x2: head.x + ux * 8 * k, y2: head.y + uy * 8 * k, stroke: '#fff', 'stroke-width': 9 * k, 'stroke-linecap': 'round' }, g);
    el('line', { x1: tail.x, y1: tail.y, x2: head.x + ux * 8 * k, y2: head.y + uy * 8 * k, stroke: ORANGE, 'stroke-width': 5 * k, 'stroke-linecap': 'round' }, g);
    const px = -uy, py = ux, s = 11 * k;
    el('path', { d: `M${head.x},${head.y} L${head.x + ux * 1.6 * s + px * s},${head.y + uy * 1.6 * s + py * s} L${head.x + ux * 1.6 * s - px * s},${head.y + uy * 1.6 * s - py * s} Z`, fill: ORANGE, stroke: '#fff', 'stroke-width': 1.5 * k }, g);
    el('circle', { cx: tail.x, cy: tail.y, r: 13 * k, fill: ORANGE, stroke: '#fff', 'stroke-width': 2 * k }, g);
    const q = el('text', { x: tail.x, y: tail.y, 'font-size': 17 * k, 'font-weight': 700, fill: '#fff', 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'Arial, Helvetica, sans-serif' }, g); q.textContent = '?';
    }
    el('circle', { cx: A.x, cy: A.y, r: 13 * k, fill: 'none', stroke: '#fff', 'stroke-width': 6 * k, opacity: .85 }, g);
    const ring = el('circle', { cx: A.x, cy: A.y, r: 13 * k, fill: 'none', stroke: ORANGE, 'stroke-width': 3.5 * k }, g);
    if (!calm()) {
      el('animate', { attributeName: 'r', values: `${11 * k};${24 * k};${11 * k}`, dur: '1.4s', repeatCount: 'indefinite' }, ring);
      el('animate', { attributeName: 'stroke-opacity', values: '1;.35;1', dur: '1.4s', repeatCount: 'indefinite' }, ring);
    }
    el('circle', { cx: A.x, cy: A.y, r: 3 * k, fill: ORANGE }, g);
  }
  function draw() {
    layer.replaceChildren();
    const G = geom(); if (!G) return;
    const it = o.item && o.item();
    if (T) {                          // vocabulary test: only the marked part (and its name once answered)
      const q = T.qs[T.i]; if (!q) return;
      const A = avail(q.part, it); if (!A) return;
      if (!q.rev || q.state !== 'todo') drawMarker(q.part, A, G, q.state !== 'todo');   // answered: ring + name tag, no arrow
      if (q.state !== 'todo') drawLabels([{ p: q.part, A }], G);
      return;
    }
    if (!on || mode === 'test' || !b.offsetParent) return;
    drawLabels(parts.map(p => ({ p, A: avail(p, it) })).filter(x => x.A), G);
  }
  let queued = false;
  const refresh = () => { if (queued) return; queued = true; Promise.resolve().then(() => { queued = false; draw(); }); };
  if (o.world) new MutationObserver(refresh).observe(o.world, { childList: true });           // the tool redrew
  new MutationObserver(refresh).observe(svg, { attributes: true, attributeFilter: ['viewBox'] }); // pan / zoom / view button / resize

  // ---------- vocabulary test ----------
  const sameAs = (term, p) => [p.name].concat(p.syn || []).some(s => low(s) === low(term));
  function options(p) {
    const seen = new Set([low(p.name)]), pool = [];
    parts.map(x => x.name).concat(extra).forEach(t => {
      if (seen.has(low(t))) return;
      if (sameAs(t, p)) return;                                            // a synonym of the right answer
      if (parts.some(x => x !== p && low(x.name) === low(t) && (x.syn || []).some(s => low(s) === low(p.name)))) return;
      seen.add(low(t)); pool.push(t);
    });
    if (pool.length < 4 && window.console) console.warn('MLabVocab: fewer than 4 wrong answers for', p.name, '- add more `extra` words');
    return shuffle(shuffle(pool).slice(0, 4).concat(p.name));
  }
  let panel = null, hidden = [], QT = null, qbox = null;   // V2: question tabs
  const nextOpen = () => { if (!T) return -1; const n = T.qs.length; for (let k = 1; k <= n; k++) { const i = (T.i + k) % n; if (T.qs[i].state === 'todo') return i; } return -1; };
  const nextLbl = () => nextOpen() < 0 ? 'See my score ▶' : 'Next question ▶';
  function setHidden(hide) {
    if (hide) { hidden = (typeof o.hide === 'function' ? o.hide() : o.hide || []).filter(Boolean); hidden.forEach(e => e.classList.add('vocabHidden')); }
    else { hidden.forEach(e => e.classList.remove('vocabHidden')); hidden = []; }
  }
  function startTest() {
    stop(true);
    if (o.fresh) o.fresh();
    setHidden(true);
    if (o.summary) { o.summary.classList.add('hidden'); o.summary.replaceChildren(); }
    const it0 = o.show ? o.show(0) : (o.item && o.item());
    const list = shuffle(parts.filter(p => avail(p, it0)));
    const nRev = list.length >= 5 ? Math.round(list.length / 4) : 0, rev = new Set(shuffle(list.map((p, i) => i)).slice(0, nRev));
    T = { i: 0, done: false, qs: list.map((p, i) => ({ part: p, rev: rev.has(i), right: p.name, opts: options(p), obj: i, state: 'todo', points: 0, tries: 0,
      name: rev.has(i) ? 'Choose the word for a meaning' : 'Name the marked part' })) };
    panel = document.createElement('div'); panel.id = 'vocabPanel'; panel.setAttribute('role', 'group'); panel.setAttribute('aria-label', 'Vocabulary test');
    (o.panelBefore || o.summary).before(panel);
    if (window.QTabs) { qbox = document.createElement('div'); qbox.id = 'vocabTabs'; panel.before(qbox);
      QT = QTabs.attach({ box: qbox, items: () => T ? T.qs : [], cur: () => T ? T.i : 0, hidden: () => !T,
        go: i => { if (!T || !T.qs[i]) return; if (T.done) { T.reviewing = true; ask(i, true); } else ask(i); } }); }
    ask(0);
  }
  function showObj(q) {        // draw the object for this question; if the part is not on it, try the others
    if (!o.show) return;
    for (let n = 0; n < 12; n++) { const it = o.show(q.obj + n); if (avail(q.part, it)) { q.obj += n; return; } }
  }
  function score() { if (o.scoreChip && T) o.scoreChip.textContent = `Score ${T.qs.reduce((a, q) => a + q.points, 0)} / ${T.qs.length}`; }
  function ask(i, review) {
    T.i = i; const q = T.qs[i], last = i === T.qs.length - 1;
    showObj(q);
    const opts = q.opts.map((t, n) => `<button type="button" data-n="${n}" aria-label="${n + 1}: ${esc(t)}"><span class="vqK" aria-hidden="true">${n + 1}</span><span>${esc(t)}</span></button>`).join('');
    panel.innerHTML = `<div class="vqT"><span class="tmBanner">Vocabulary test</span> ${review ? `Review: question ${i + 1} of ${T.qs.length}` : `Question ${i + 1} of ${T.qs.length}`}
        <small>· 5 choices, one is right · keys 1–5 to choose, Enter for Next</small></div>
      ${q.rev ? `<div class="vqQ">Which word matches this meaning?</div><div class="vqDef">${esc(q.part.def)}</div>`
        : `<div class="vqQ">What is this part called? <small style="font-weight:400;color:#5a6b78">Look for the orange ring and arrow on the tool.</small></div>`}
      <div class="vqOpts">${opts}</div>
      <div class="vqFb" aria-live="polite"></div>
      <div class="vqNav">${review ? '' : `<button type="button" class="vqNext vocabHidden">${nextLbl()}</button>`}</div>`;
    panel.querySelectorAll('.vqOpts button').forEach(x => x.onclick = () => answer(+x.dataset.n));
    const nx = panel.querySelector('.vqNext'); if (nx) nx.onclick = next;
    if (q.state !== 'todo') paintAnswer(q);
    score(); draw(); if (QT) QT.paint();
    if (!review) setTimeout(() => { try { panel.scrollIntoView({ block: 'nearest' }); } catch (e) {} }, 0);
  }
  function paintAnswer(q) {
    panel.querySelectorAll('.vqOpts button').forEach(x => { const t = q.opts[+x.dataset.n]; x.disabled = true;
      if (t === q.right) x.classList.add('vqRight'); else if (t === q.chosen) x.classList.add('vqWrong'); });
    const fb = panel.querySelector('.vqFb'), ok = q.points === 1;
    fb.className = 'vqFb ' + (ok ? 'good' : 'bad');
    fb.innerHTML = (ok ? `✓ Correct: <b>${esc(q.right)}</b>` : `✗ Not quite${q.chosen ? ` (you chose ${esc(q.chosen)})` : ''}. The right answer is <b>${esc(q.right)}</b>`) +
      ` <span class="vqDefTxt">— ${esc(q.part.def)}</span>`;
    const nx = panel.querySelector('.vqNext'); if (nx) { nx.classList.remove('vocabHidden'); nx.textContent = nextLbl(); }
  }
  function answer(n) {
    const q = T && T.qs[T.i]; if (!q || q.state !== 'todo' || T.reviewing) return;
    q.chosen = q.opts[n]; if (q.chosen == null) return;
    q.tries = 1; q.state = 'done'; q.points = q.chosen === q.right ? 1 : 0;
    if (!q.points) q.wrongRaw = q.chosen;
    paintAnswer(q); score(); draw(); if (QT) QT.paint();
    const nx = panel.querySelector('.vqNext'); if (nx) nx.focus({ preventScroll: true });
  }
  function next() {
    if (!T) return; const q = T.qs[T.i]; if (q.state === 'todo') return;
    const n = nextOpen();   // V2: the next unanswered question, wrapping round
    if (n >= 0) ask(n); else if (!T.done) finish();
  }
  function finish() {
    T.done = true; T.reviewing = false;
    panel.innerHTML = '<div class="vqT"><span class="tmBanner">Vocabulary test</span> Finished: your score is below. Review the ones you missed, or take the test again.</div>';
    if (o.home) o.home(); draw();
    if (window.MLabResults) {
      MLabResults({ summary: o.summary, items: T.qs, title: 'Vocabulary test', again: startTest, againLabel: 'Take the vocabulary test again',
        right: q => q.right, unit: () => '', marks: false, itemWord: 'question', perfect: 'Every question right!',
        why: () => 'Wrong answer (0 points).', note: 'The right answer is in green, with what it means.',
        open: i => { T.reviewing = true; ask(i, true); },
        show: () => { if (o.home) o.home(); },
        onReview: v => { if (T) T.reviewing = v; } });
    } else { o.summary.innerHTML = `<b>Vocabulary test complete: ${T.qs.reduce((a, q) => a + q.points, 0)} / ${T.qs.length}.</b>`; o.summary.classList.remove('hidden'); }
    if (window.MLabSession) MLabSession.roundDone(T.qs, o.summary);   // "… · Vocabulary test" on the certificate
  }
  function stop(quiet) {
    if (!T && !panel) return;
    T = null; if (panel) { panel.remove(); panel = null; } if (QT) QT.destroy(); if (qbox) qbox.remove(); qbox = null; QT = null;
    const rv = document.getElementById('resReview'); if (rv) rv.remove();
    setHidden(false);
    if (!quiet) draw();
  }
  document.addEventListener('keydown', e => {
    if (!T || T.done && !T.reviewing) return;
    const tg = e.target, tag = tg && tg.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (tg && tg.isContentEditable) || document.getElementById('mlDlg')) return;
    if (/^[1-5]$/.test(e.key)) { e.preventDefault(); answer(+e.key - 1); }
    else if (e.key === 'Enter' && T.qs[T.i] && T.qs[T.i].state !== 'todo' && !T.reviewing && !T.done) { e.preventDefault(); next(); }
  });

  return {
    mode(m) { mode = m === 'test' ? 'test' : 'practice'; paintBtn(); draw(); },
    startTest, stop: () => stop(false), refresh: draw, isTest: () => !!T, isOn: () => on,
    set(v) { on = !!v; paintBtn(); draw(); },
    _q: () => T && T.qs[T.i] && { right: T.qs[T.i].right, rev: T.qs[T.i].rev, part: T.qs[T.i].part.name },   // test hook (not shown to students)
  };
};
})();
