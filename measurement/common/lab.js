// ==========================================================
//  MEASUREMENT LAB - shared practice engine - V19
//  V19: once every question is done, Next stays off (greyed) under the results banner; the
//  question tabs still open any question for review.
//  V18: question tabs (common/qtabs.js, load it before lab.js): "Questions 1 2 … 10" above the
//  task line, any order. A finished question opens read-only ("Done: 1 point…"); Next goes to the
//  next unfinished one; the round ends when all are done. The objectSel drop-down is kept, hidden.
//  V17: opt-in vocabulary (common/vocab.js, load it before lab.js). A tool passes
//  vocab: { parts: [{ name, def, at(it) -> {x,y}, label: {dx,dy}, when(it), syn }],
//  extra: [wrong-answer words], prep(it) } and gets a teal "Show names" button in
//  Practice and a "Vocabulary test" in the Test row (single-test tools then show
//  "Reading test" and "Vocabulary test"). prep(it) readies an object for naming
//  (e.g. lined up on 0, liquid in the cylinder). Tools without vocab are unchanged.
//  V16: every new question opens on the whole (home) view (T.homeEachItem: false turns it off).
//  T.alignLabel renames the Line up at 0 button (sewing tape: "Wrap the tape").
//  V15: end of round = big results banner (common/results.js) with
//  "Review the ones I missed": each missed object reopens with its reading
//  shown and zoomed; T.markAnswer(g, it, key) can also draw where the
//  student's (wrong) answer would be. Review never changes the score.
//  V14: T.alignFirst puts "Line up at 0" at the far left (before View).
//  T.onAlign(it) -> message: the tool moves the object itself (ruler: objects
//  start loose near the ruler). T.mustAlign(it) -> message blocks Check
//  (no try used) until the object is lined up.
//  V13: Practice / Test mode (common/testmode.js). Tools may set T.tests
//  [{id,label,short}] and T.onTestMode(mode, test) to set up the round;
//  rows with class "mode" (the ruler's Questions row) show in Practice only.
//  Views may set cls (e.g. 'vOrigin', 'vMeasure') to colour their button.
//  V12: Show reading (common/liveread.js): a live reading box on the tool for teaching.
//  Objects worked on while it is on score 0 (it.shown), like a hint. Tools can set
//  T.live(it) -> {big, small} for a reading that moves (riders, plunger, pour) and
//  T.liveAnchor(it) -> {x, y} to sit the box under the part being read.
//  V10: the cursor starts in the answer box on every new question (also after Next).
//  V11: fraction entry: a one-digit top number jumps to the bottom box by itself (a 1 after a short pause).
//  V9: opt-in uncertainty (± notation) for the Grade 10 levels.
//  T.pm(it) returns the uncertainty (half of one small line, in the
//  answer's unit) or null. When it is set, the answer must be written
//  "reading ± uncertainty" (± button, ± keypad key, or type +/- or +-).
//  Reading and ± are both needed for the point. Optional T.pmTol(it)
//  names a printed tolerance, so typing it gets its own message.
//  V8: opt-in fraction entry (T.fracEntry(it) returns true): a whole-number
//  box and a stacked top/bottom fraction box, so mixed numbers need no
//  slash or space. It writes "w n/d" into the hidden #answer box, so the
//  tool's parse() and all the marking rules work the same. Optional
//  T.fracOpts {wholeMax, numMax, denMax} = digits before moving on.
//  Also T.onItem(it) runs each time a question opens. Tools that don't
//  set these are unchanged.
//  V7: Enter twice = check, then go to the next object.
//  V6: Hint button: shows the worked reading and the highlighted lines
//  before answering. The object then scores 0; the round can be redone.
//  V5: right value in the wrong format (decimal for a fraction question,
//  or a fraction for a decimal one): told to redo it, no try used.
//  Wrong format again: ½ point. Tools flag it with p.fmt in parse().
//  V4: finished rounds are logged for the certificate (session.js).
//  V3: views can be marked home/read, so buttons can go in any order.
//  V2: tools that set T.align get a "Line up at 0" button. Some
//  objects start off 0 (it.off); the button slides them onto 0.
//  Used by the ruler, building tape, sewing tape and graduated
//  cylinder pages. Works the same way as the V6 vernier caliper:
//  views + zoom/pinch/pan, a round of 10 objects, 2 tries each
//  (1 point first try, 1/2 point second try), then a breakdown.
//  The answer is never shown before the student answers.
// ==========================================================
(function () {
const NS = 'http://www.w3.org/2000/svg';
const $ = id => document.getElementById(id);

// ---------- small SVG helpers the tools use ----------
const H = {
  el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; },
  txt(x, y, s, attrs, parent) { const t = H.el('text', Object.assign({ x, y, 'font-family': 'Arial, Helvetica, sans-serif', fill: '#1b2a35' }, attrs), parent); t.textContent = s; return t; },
  line(x1, y1, x2, y2, attrs, parent) { return H.el('line', Object.assign({ x1, y1, x2, y2, stroke: '#1b2a35', 'stroke-width': 1.4 }, attrs), parent); },
  rect(x, y, w, h, attrs, parent) { return H.el('rect', Object.assign({ x, y, width: w, height: h }, attrs), parent); },
  grad(defs, id, stops, x2 = 0, y2 = 1) {
    const g = H.el('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, defs);
    stops.forEach(([o, c]) => H.el('stop', { offset: o, 'stop-color': c }, g));
    return g;
  },
  rnd(a, b) { return a + Math.random() * (b - a); },
  pick(a) { return a[Math.floor(Math.random() * a.length)]; },
  shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  gcd(a, b) { return b ? H.gcd(b, a % b) : a; },
  // 37.375 in -> "37 3/8"; den = smallest fraction step (8 or 16)
  fmtIn(sixteenths) {
    const w = Math.floor(sixteenths / 16), r = sixteenths % 16;
    if (!r) return String(w);
    const g = H.gcd(r, 16), f = (r / g) + '/' + (16 / g);
    return w ? w + ' ' + f : f;
  },
  // "37 3/8", "37-3/8", "3/8", "37", "37.375", 3' 1 3/8"  -> inches (number) or null
  // a fraction typed where a decimal is wanted: value × scale must be a whole number of units
  fracAnswer(raw, scale) {
    const v = H.parseIn(raw); if (v === null) return { err: 'Write it as a decimal (digits and a decimal point).' };
    const k = v * scale; return { key: Math.abs(k - Math.round(k)) < 1e-6 ? Math.round(k) : -1, fmt: 'fraction' };
  },
  parseIn(raw) {
    let s = raw.trim().replace(/[″"]/g, '').replace(/\s+/g, ' ').replace(/(\d)-(\d)/g, '$1 $2');
    let ft = 0;
    const m0 = s.match(/^(\d+)\s*['′]\s*(.*)$/);
    if (m0) { ft = Number(m0[1]); s = m0[2].trim(); if (!s) return ft * 12; }
    let m;
    if ((m = s.match(/^(\d+(?:\.\d+)?)$/))) return ft * 12 + Number(m[1]);
    if ((m = s.match(/^(\d+)\/(\d+)$/))) return +m[2] ? ft * 12 + m[1] / m[2] : null;
    if ((m = s.match(/^(\d+) (\d+)\/(\d+)$/))) return +m[3] ? ft * 12 + Number(m[1]) + m[2] / m[3] : null;
    return null;
  },
};

// ---------- opt-in fraction entry: [whole] [top / bottom] ----------
function fracEntry(o) {
  const max = { w: o.wholeMax || 3, n: o.numMax || 2, d: o.denMax || 2 };
  const wrap = document.createElement('span'); wrap.id = 'fracEntry'; wrap.className = 'fracentry hidden';
  wrap.setAttribute('role', 'group'); wrap.setAttribute('aria-label', 'Your reading as a mixed number');
  wrap.innerHTML = '<input id="feW" class="feW" autocomplete="off" data-im="decimal" aria-label="Whole number (leave empty if less than 1)" title="Whole number (leave empty if less than 1)">' +
    '<span class="feStack"><input id="feN" autocomplete="off" data-im="numeric" aria-label="Fraction top number (numerator)" title="Top number (numerator)">' +
    '<span class="feBar" aria-hidden="true"></span><input id="feD" autocomplete="off" data-im="numeric" aria-label="Fraction bottom number (denominator)" title="Bottom number (denominator)"></span>';
  $('answer').after(wrap);
  const W = wrap.querySelector('#feW'), N = wrap.querySelector('#feN'), D = wrap.querySelector('#feD'), boxes = [W, N, D];
  boxes.forEach(b => b.setAttribute('inputmode', b.dataset.im));
  let last = W;
  const F = { on: false, boxes };
  function compose() {   // what check() reads: "w", "n/d", "w n/d" or a decimal "w.x"
    const w = W.value, n = N.value, d = D.value;
    $('answer').value = (n || d) ? (w ? w + ' ' : '') + n + '/' + d : w;
  }
  function go(b) { b.focus({ preventScroll: true }); last = b; try { b.setSelectionRange(b.value.length, b.value.length); } catch (e) {} }
  const full = (b, k) => b.value.length >= max[k];
  function clean(b) {    // digits only (one decimal point allowed in the whole box)
    let v = b.value.replace(b === W ? /[^\d.]/g : /\D/g, '');
    if (b === W) { const i = v.indexOf('.'); if (i >= 0) v = v.slice(0, i + 1) + v.slice(i + 1).replace(/\./g, ''); }
    b.value = v;
  }
  function slashFrom(b) {   // "/" typed: what was in the whole box was really the top number
    if (b === W && W.value && !W.value.includes('.')) { N.value = W.value; W.value = ''; go(D); }
    else if (b === N && !N.value && W.value && !W.value.includes('.')) { N.value = W.value; W.value = ''; go(D); }
    else if (b === W) go(N); else if (b === N) go(D);
    compose();
  }
  function after(b) {    // auto-advance when a box has its digits
    clean(b); compose();
    if (b === W && full(W, 'w') && !W.value.includes('.')) go(N);
    else if (b === N && full(N, 'n')) go(D);
    else if (b === N && N.value.length === 1) {   // Option B (Rory's choice): 2–9 can't start a two-digit top number, so jump now; a "1" waits a moment, then jumps
      clearTimeout(F.tm);
      if (+N.value * 10 >= (o.maxDen || 16)) go(D);
      else F.tm = setTimeout(() => { if (last === N && N.value.length === 1) { go(D); boxes.forEach(x => x.classList.toggle('feCur', x === D)); } }, 900);
    }
  }
  boxes.forEach(b => {
    b.addEventListener('focus', () => { last = b; });
    b.addEventListener('input', () => {
      if (b === N && N.value.includes('.') && !W.value.includes('.')) { W.value += '.'; N.value = N.value.replace(/\./g, ''); compose(); go(W); return; }   // "." belongs to a decimal: back to the whole box
      if (/[\/ ]/.test(b.value)) { const had = b.value.includes('/'); b.value = b.value.replace(/[\/ ]/g, ''); if (had) return slashFrom(b); after(b); if (b === W) go(N); else if (b === N) go(D); return; }
      after(b);
    });
    b.addEventListener('keydown', e => {
      if (e.key === '/' ) { e.preventDefault(); slashFrom(b); }
      else if (e.key === ' ') { e.preventDefault(); if (b === W) go(N); else if (b === N) go(D); }
      else if (e.key === 'Backspace' && !b.value && b !== W) { e.preventDefault(); go(b === D ? N : W); }
      else if (e.key === 'ArrowRight' && b.selectionStart === b.value.length && b !== D) { e.preventDefault(); go(b === W ? N : D); }
      else if (e.key === 'ArrowLeft' && b.selectionStart === 0 && b !== W) { e.preventDefault(); go(b === D ? N : W); }
    });
  });
  F.show = on => {
    F.on = on; wrap.classList.toggle('hidden', !on); $('answer').classList.toggle('hidden', on);
    boxes.forEach(b => { b.value = ''; }); last = W; if (on) compose();
  };
  F.focus = () => go(W);
  F.missing = () => (N.value && !D.value) ? 'Fill in the bottom number of the fraction too.' : (!N.value && D.value) ? 'Fill in the top number of the fraction too.' : '';
  F.key = k => {        // on-screen keypad
    const b = last;
    if (k === '⌫') { if (b.value) { b.value = b.value.slice(0, -1); compose(); } else if (b !== W) last = b === D ? N : W; }
    else if (k === '/') slashFrom(b);
    else if (k === ' ' || k === '→') { last = b === W ? N : D; }
    else if (k === '.') { if (!W.value.includes('.')) { W.value += '.'; last = W; compose(); } }
    else { b.value += k; after(b); if (b === W && full(W, 'w') && !W.value.includes('.')) last = N; else if (b === N && full(N, 'n')) last = D; }
    boxes.forEach(x => x.classList.toggle('feCur', x === last));
  };
  boxes.forEach(b => b.addEventListener('focus', () => boxes.forEach(x => x.classList.toggle('feCur', x === b))));
  return F;
}

function start(T) {
  const svg = $('stage');
  const world = H.el('g', {}, svg);
  const R = { items: [], idx: 0 };
  const S = { revealed: false };
  const FE = T.fracEntry ? fracEntry(T.fracOpts || {}) : null;
  // ---------- ± (uncertainty) for levels that expect it ----------
  const PM = it => (T.pm ? T.pm(it) : null);
  const num = v => String(+(+v).toFixed(4));
  const FT = it => { const u = PM(it); return u ? `${T.format(it)} ± ${num(u)} ${T.unit(it)}` : T.format(it); };
  const PMRE = /\s*(?:±|\+\s*\/?\s*[-−–])\s*/;
  let pmBtn = null;
  if (T.pm) {
    pmBtn = document.createElement('button'); pmBtn.type = 'button'; pmBtn.id = 'pmBtn'; pmBtn.textContent = '±'; pmBtn.className = 'hidden';
    pmBtn.setAttribute('aria-label', 'Type a plus-or-minus sign'); pmBtn.title = 'Plus or minus: type your reading, press ±, then type the uncertainty';
    pmBtn.style.cssText = 'font-weight:700;min-width:44px';
    pmBtn.onclick = () => { const a = $('answer'); if (!a.value.includes('±')) a.value = a.value.trim() + ' ± '; a.focus(); };
    $('unit').after(pmBtn);
  }

  // ---------- camera (viewBox), same feel as the caliper ----------
  const cam = { cx: 0, cy: 0, w: 1000 };
  // HOME = the zoomed-out view each question opens on; READ = the view "Show me" jumps to.
  // A tool can mark them (home: true / read: true) so its buttons can be in any order.
  const HOME = T.views.find(v => v.home) || T.views[0], READ = T.views.find(v => v.read) || T.views[T.views.length - 1];
  let view = HOME.id, wholeW = 1000;
  const aspect = () => { const r = svg.getBoundingClientRect(), a = r.height / r.width; return (a > 0 && isFinite(a)) ? a : 0.45; };
  function applyCam() {
    cam.w = Math.max(20, Math.min(20000, cam.w));
    const h = cam.w * aspect();
    svg.setAttribute('viewBox', `${cam.cx - cam.w / 2} ${cam.cy - h / 2} ${cam.w} ${h}`);
    $('zoomLbl').textContent = '×' + (wholeW / cam.w).toFixed(1);
    document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
  }
  function fit([x0, y0, x1, y1]) { const a = aspect(); cam.w = Math.max(x1 - x0, (y1 - y0) / a); cam.cx = (x0 + x1) / 2; cam.cy = (y0 + y1) / 2; }
  function preset(v) {
    view = v;
    const it = cur();
    fit(HOME.box(it, svg.clientWidth < 600)); wholeW = cam.w;
    const vw = T.views.find(x => x.id === v) || HOME;
    fit(vw.box(it, svg.clientWidth < 600));
    applyCam();
  }
  function zoomAt(f, sx, sy) {
    const h = cam.w * aspect(); const wx = cam.cx - cam.w / 2 + sx * cam.w, wy = cam.cy - h / 2 + sy * h;
    cam.w /= f; const h2 = cam.w * aspect(); cam.cx = wx - (sx - .5) * cam.w; cam.cy = wy - (sy - .5) * h2; view = 'free'; applyCam();
  }
  const pts = new Map(); let drag = null;
  const pxToWorld = () => cam.w / svg.getBoundingClientRect().width;
  svg.addEventListener('pointerdown', e => {
    svg.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2) { const [a, b] = [...pts.values()]; drag = { kind: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y) }; return; }
    drag = { kind: 'pan', x: e.clientX, y: e.clientY, cx: cam.cx, cy: cam.cy, k: pxToWorld() }; svg.classList.add('panning');
  });
  svg.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId) || !drag) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (drag.kind === 'pan') { cam.cx = drag.cx - (e.clientX - drag.x) * drag.k; cam.cy = drag.cy - (e.clientY - drag.y) * drag.k; view = 'free'; applyCam(); }
    else if (drag.kind === 'pinch' && pts.size === 2) {
      const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y), r = svg.getBoundingClientRect();
      zoomAt(d / drag.d, ((a.x + b.x) / 2 - r.left) / r.width, ((a.y + b.y) / 2 - r.top) / r.height); drag.d = d;
    }
  });
  function endPtr(e) { pts.delete(e.pointerId); if (pts.size === 0) { drag = null; svg.classList.remove('panning'); } else if (drag && drag.kind === 'pinch') drag = null; }
  svg.addEventListener('pointerup', endPtr); svg.addEventListener('pointercancel', endPtr);
  svg.addEventListener('wheel', e => { e.preventDefault(); const r = svg.getBoundingClientRect(); zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); }, { passive: false });

  // view buttons
  const vg = $('views');
  T.views.forEach((v, i) => {
    const b = document.createElement('button'); b.dataset.view = v.id; b.setAttribute('aria-pressed', String(i === 0));
    b.innerHTML = `<span class="long">${v.label}</span><span class="short">${v.short || v.label}</span>`;
    if (v.cls) b.className = v.cls; if (v.title) b.title = v.title;
    b.onclick = () => preset(v.id); vg.append(b);
  });
  ['−', '+'].forEach((s, i) => { const b = document.createElement('button'); b.textContent = s; b.setAttribute('aria-label', i ? 'Zoom in' : 'Zoom out'); b.onclick = () => zoomAt(i ? 1.4 : 1 / 1.4, .5, .5); vg.append(b); });
  // "Line up at 0" button (only for tools that turn it on)
  if (T.align) {
    const ag = document.createElement('div'); ag.className = 'group'; ag.setAttribute('role', 'group'); ag.setAttribute('aria-label', 'Line up');
    const ab = document.createElement('button'); ab.id = 'alignBtn';
    const al = T.alignLabel || 'Line up at 0'; ab.innerHTML = `<span class="long">${al}</span><span class="short">${al}</span>`;
    ab.onclick = () => {
      const it = cur(); if (it.state !== 'todo') return;
      if (T.onAlign) { const m = T.onAlign(it); redraw(); preset(view === 'free' ? HOME.id : view); return setFeedback(m, 'good'); }
      if (it.off) { it.off = 0; redraw(); setFeedback(T.alignMoved || 'Moved: the start is now on 0. Now read the other end.', 'good'); }
      else setFeedback(T.alignAlready || 'Already lined up on 0. No need to move it.', 'good');
    };
    ag.append(ab); if (T.alignFirst) vg.before(ag); else vg.after(ag);
  }
  // ---------- Practice / Test (common/testmode.js) ----------
  let TM = null, VOC = null;
  const hasVocab = !!(T.vocab && window.MLabVocab);
  const isVocab = (m, t) => hasVocab && m === 'test' && t && t.id === 'vocab';
  if (window.MLabTest && !T.noTestMode && !document.querySelector('[data-mode="teach"]')) {
    const rows = [...document.querySelectorAll('.bar .group.mode')];
    TM = MLabTest({ bar: vg.parentElement, before: rows[0] || null, tests: T.tests, hide: rows, vocab: hasVocab,
      onChange(m, t) {
        if (VOC) { VOC.stop(); VOC.mode(m); if (isVocab(m, t)) return VOC.startTest(); }   // V17: Vocabulary test (common/vocab.js)
        if (T.onTestMode) T.onTestMode(m, t);
        newRound();
        setFeedback(m === 'test' ? `Test: ${TM.tag()}. 10 objects. Hint still works, but that object scores 0.` : 'Practice: choose the kind of questions you want.', '');
      } });
  }
  new ResizeObserver(() => view === 'free' ? applyCam() : preset(view)).observe(svg);

  // ---------- practice round ----------
  function newRound() {
    S.review = false; const rv = document.getElementById('resReview'); if (rv) rv.remove();
    R.items = T.makeRound().map(it => Object.assign(it, { tries: 0, points: 0, state: 'todo' }));
    R.idx = 0; $('summary').classList.add('hidden'); fillSelect(); loadItem(0);
  }
  function fillSelect() {
    const sel = $('objectSel'); sel.replaceChildren();
    R.items.forEach((it, i) => { const o = document.createElement('option'); o.value = i;
      o.textContent = `${i + 1}. ${it.name}${it.hinted ? ' (hint)' : it.shown ? ' (reading shown)' : it.state === 'todo' ? '' : it.points > 0 ? ' ✓' : ' ✗'}`; sel.append(o); });
    sel.value = R.idx;
    const score = R.items.reduce((s, it) => s + it.points, 0);
    $('scoreChip').textContent = `Score ${score} / ${R.items.length}`;
    if (QT) QT.paint();
  }
  // V18: question tabs (common/qtabs.js)
  let QT = null;
  const cur = () => R.items[R.idx];
  function redraw() { world.replaceChildren(); T.draw(world, cur(), S.revealed);
    const it = cur(); if (S.review && T.markAnswer && it.wrongKey != null && it.wrongKey !== (T.key ? T.key(it) : it.key)) T.markAnswer(world, it, it.wrongKey); }
  function loadItem(i) {
    R.idx = i; const it = cur();
    S.revealed = it.state !== 'todo' || !!it.hinted;
    redraw();
    $('task').innerHTML = `${TM && TM.mode === 'test' ? `<span class="tmBanner">${TM.tag()}</span> ` : ''}Object ${i + 1} of ${R.items.length}: ${it.name} <small>— ${it.ask}</small>`;
    $('unit').textContent = T.unit(it);
    const pmOn = !!PM(it);
    $('answer').placeholder = pmOn ? 'Reading ± uncertainty' : 'Reading';   // no example number: it could match the real answer
    if (pmOn) $('task').innerHTML += ' <small class="pmAsk">· write it as <b>reading ± uncertainty</b> (half of one small line)</small>';
    if (pmBtn) pmBtn.classList.toggle('hidden', !pmOn);
    $('answer').classList.toggle('pmWide', pmOn);
    document.querySelectorAll('#keypad [data-k="±"]').forEach(b => b.classList.toggle('hidden', !pmOn));
    $('answer').value = ''; setFeedback('', '');
    if (FE) { FE.show(!!T.fracEntry(it)); FE.boxes.forEach(b => { b.readOnly = it.state !== 'todo'; }); }
    $('answer').readOnly = it.state !== 'todo';
    if (T.onItem) T.onItem(it, i);
    $('check').disabled = it.state !== 'todo'; $('next').disabled = it.state === 'todo' || !R.items.some(x => x.state === 'todo');   // V19: round over = Next stays off (review with the question tabs)
    if (it.state === 'todo' && !it.hinted) $('breakdown').classList.add('hidden'); else showBreakdown(it);
    hintState(it);
    if (window.MLabLive) MLabLive.mark(LIVE, it);   // Show reading on = this object scores 0
    fillSelect();
    // tools where objects may be off 0 always open a new question zoomed out (whole view), so the view never gives it away
    preset(T.homeEachItem !== false && it.state === 'todo' && !S.review ? HOME.id : view === 'free' ? HOME.id : view);
    // V10: the cursor waits in the answer box for every new question (type the reading straight away; click elsewhere to do anything else)
    if (it.state === 'todo' && !(T.noInput && T.noInput(it))) setTimeout(() => { try { focusAnswer(); } catch (e) {} }, 0);
  }
  function setFeedback(msg, cls) { const f = $('feedback'); f.textContent = msg; f.className = cls; }
  function check() {
    const it = cur(); if (it.state !== 'todo') return;
    const strip = v => v.trim().replace(/\s*(cm|mm|inches|inch|in|ml|g|n|cc|oz|cups?|°c|°f|°)\.?$/i, '').trim().replace(/^\./, '0.');   // ".9" is read as 0.9; a unit typed after the number is ignored
    const u = PM(it); let raw = strip($('answer').value), pv = null;
    if (u && raw) {      // Grade 10 levels: "reading ± uncertainty"
      const parts = $('answer').value.trim().split(PMRE);
      if (parts.length > 2) return setFeedback('Write one reading, then ± and the uncertainty once.', 'bad');
      raw = strip(parts[0]);
      if (!raw) return setFeedback('Type your reading first, then ± and the uncertainty.', 'bad');
      if (parts.length < 2) return setFeedback('Add the uncertainty too: after your reading, press ± and type half the value of one small line.', 'bad');
      const ps = strip(parts[1]);
      if (!/^\d*\.?\d+$/.test(ps)) return setFeedback('After the ± sign, type the uncertainty as a number.', 'bad');
      pv = Number(ps);
    }
    const mustMsg = T.mustAlign && T.mustAlign(it);
    if (mustMsg) return setFeedback(mustMsg, 'bad');   // e.g. the ruler: line the object up first (no try used)
    const noInput = T.noInput && T.noInput(it);     // e.g. fill-to-a-volume: nothing to type
    if (FE && FE.on) { const m = FE.missing(); if (m) return setFeedback(m, 'bad'); }
    if (!raw && !noInput) return setFeedback('Type your reading first.', 'bad');
    const rawAll = pv === null ? raw : raw + '±' + pv;
    if (raw && rawAll === it.lastRaw) return setFeedback('That is the same answer as before. Look again and change it, then press Check.', 'bad');   // a double Enter can't use up the second try
    const p = T.parse(raw, it);
    if (p.err) return setFeedback(p.err, 'bad');
    const pmOk = pv === null || Math.abs(pv - u) < 1e-6, keyAll = pv === null ? p.key : p.key + '±' + pv;
    if (it.tries && keyAll === it.lastKey) return setFeedback(noInput ? 'That is the same amount as before. Change it, then press Check.' : 'That is the same answer as before. Look again and change it, then press Check.', 'bad');
    const wantNow = T.key ? T.key(it) : it.key;
    if (p.fmt && p.key === wantNow && pmOk) {           // right value, wrong format
      const how = T.fmtHow ? T.fmtHow(p.fmt, it) : p.fmt === 'decimal' ? 'as a fraction, not a decimal' : 'as a decimal, not a fraction';   // tools can word this themselves
      if (!it.fmtWarned) { it.fmtWarned = true; return setFeedback(`Right value, wrong format. Write it ${how}. Try again.`, 'bad'); }
      it.tries++; it.points = (it.hinted || it.shown) ? 0 : 0.5; it.state = 'done';
      setFeedback(`Right value, but still not in the right format: ½ point. Written correctly: ${FT(it)}.`, 'bad');
      return finish(it);
    }
    it.lastRaw = rawAll; it.lastKey = keyAll;
    if (p.key !== (T.key ? T.key(it) : it.key) || !pmOk) { it.wrongKey = p.key; it.wrongRaw = rawAll; }   // kept for the review
    it.tries++;
    const want = T.key ? T.key(it) : it.key;
    if (p.key === want && pmOk) {
      it.points = (it.hinted || it.shown) ? 0 : it.tries === 1 ? 1 : 0.5; it.state = 'done';
      if (it.hinted) setFeedback(`✓ Correct — ${FT(it)} (hint used: 0 points).`, 'good'); else if (it.shown) setFeedback(`✓ Correct — ${FT(it)} (reading shown: 0 points).`, 'good'); else setFeedback(it.tries === 1 ? `✓ Correct — ${FT(it)}.` : `✓ Correct on the second try — ${FT(it)} (½ point).`, 'good');
      finish(it);
    } else if (it.tries === 1) {
      const tol = !pmOk && T.pmTol && Math.abs(pv - T.pmTol(it)) < 1e-6;
      const pmMsg = tol ? 'That ± is the tolerance printed on the glass (how accurate the cylinder is). For your reading, the uncertainty is half the value of one small line.'
        : 'The uncertainty is half the value of one small line on this scale.';
      if (p.key === want) setFeedback('Not quite. The reading is right, but the ± part is not. ' + pmMsg + ' Try once more.', 'bad');
      else setFeedback('Not quite. ' + T.hint(p.key, want, it) + (pmOk ? '' : ' Check the ± part too: ' + pmMsg.charAt(0).toLowerCase() + pmMsg.slice(1)) + ' Try once more.', 'bad');
    } else {
      it.points = 0; it.state = 'done';
      setFeedback(`Not quite — the reading is ${FT(it)}.`, 'bad');
      finish(it);
    }
  }
  // ---------- Hint: the worked reading before answering; this object then scores 0 ----------
  function hintState(it) {
    const b = $('hintBtn'); if (!b) return;
    b.disabled = it.state !== 'todo' || !!it.hinted;
    b.textContent = it.hinted ? 'Hint shown' : 'Hint (0 points)';
  }
  function useHint() {
    const it = cur(); if (it.state !== 'todo' || it.hinted) return;
    it.hinted = true;
    if (T.align && it.off) it.off = 0;      // the hint lines it up on 0 too
    if (T.align) it.loose = null;
    S.revealed = true; redraw(); showBreakdown(it); hintState(it); fillSelect();
    setFeedback('Hint: here is how to read it. You can still answer, but this object now scores 0.', '');
  }
  // ---------- Show reading (teaching help): live reading on the tool ----------
  let LIVE = null;
  if (window.MLabLive) {
    const liveText = it => { if (T.live) { const r = T.live(it); if (r) return r; }
      let t = FT(it); const u = T.unit(it); if (u && /^[\d\s.\/−-]+$/.test(t)) t += ' ' + u; return { big: t }; };   // add the unit only to a bare number
    LIVE = MLabLive({ stage: svg, after: $('hintBtn') || $('check'),
      read: () => cur() ? liveText(cur()) : null,
      anchor: () => (T.liveAnchor && cur()) ? T.liveAnchor(cur()) : null,
      onTurnOn() { if (MLabLive.mark(LIVE, cur())) { fillSelect(); setFeedback('Reading shown: this object now scores 0. Turn Show reading off before the next object to earn points.', ''); } } });
  }
  // ---------- V17: vocabulary (common/vocab.js): Show names in Practice, Vocabulary test in Test ----------
  if (hasVocab) {
    VOC = MLabVocab({ stage: svg, world, parts: T.vocab.parts, extra: T.vocab.extra,
      item: () => cur(), after: $('showRead') || $('hintBtn') || $('check'),
      hide: () => [document.querySelector('.answer'), $('keypad'), $('breakdown'), $('objectSel'), $('alignBtn') && $('alignBtn').parentElement, $('fillGroup')],
      panelBefore: document.querySelector('.answer') || $('summary'), summary: $('summary'), scoreChip: $('scoreChip'),
      fresh: () => newRound(),
      show: i => { R.idx = i % R.items.length; const it = cur(); if (T.vocab.prep) T.vocab.prep(it); S.revealed = false; S.review = false; redraw(); preset(HOME.id); return it; },
      home: () => preset(HOME.id) });
  }
  if ($('hintBtn')) { $('hintBtn').onclick = useHint; $('hintBtn').title = 'Shows how to read it. Using a hint means 0 points for this object.'; }
  // tools split over two pages (window.MLabNext): 8+ with no hints offers the next level
  function offerNext(items, el) {
    const N = window.MLabNext; if (!N || el.querySelector('.nextLevel')) return;
    const score = items.reduce((a, x) => a + x.points, 0), hints = items.some(x => x.hinted || x.shown);
    if (score >= 8 && !hints) { const b = document.createElement('button'); b.className = 'nextLevel'; b.textContent = N.label;
      b.style.cssText = 'background:#16a34a;border-color:#15803d;color:#fff;font-weight:700;margin-left:6px'; b.onclick = () => { location.href = N.url; }; el.append(b); }
    else { const t = document.createElement('span'); t.className = 'nextLevel'; t.textContent = ' Score 8 or more with no hints to unlock the next level.'; el.append(t); }
  }
  function finish(it) {
    hintState(it);
    if (T.align) { it.off = 0; it.loose = null; }   // answer shown with the object on 0
    S.revealed = true; $('check').disabled = true; $('next').disabled = !R.items.some(x => x.state === 'todo');   // V19: last one done = no Next under the results
    redraw(); showBreakdown(it); fillSelect(); hintState(it);
    if (R.items.every(x => x.state !== 'todo')) showSummary();
  }
  function showBreakdown(it) {
    const u = PM(it), pmTxt = u ? ` <span class="pmNote">Uncertainty: one small line is ${num(2 * u)} ${T.unit(it)}, so it is ± half a line = <b>± ${num(u)} ${T.unit(it)}</b>. Write it as <b>${FT(it)}</b>.</span>` : '';
    $('breakdown').innerHTML = T.breakdown(it) + pmTxt + ' <button id="showMe">Show me</button>';
    $('breakdown').classList.remove('hidden');
    $('showMe').onclick = () => preset(READ.id);
  }
  function showSummary() {
    const isTest = TM && TM.mode === 'test';
    if (window.MLabResults) {
      MLabResults({ summary: $('summary'), items: R.items, title: isTest ? TM.tag() : 'Practice round',
        again: newRound, againLabel: isTest ? 'Take the test again (new sizes)' : 'New round (new sizes)',
        right: FT, unit: it => T.unit(it), marks: !!T.markAnswer,
        open: i => { S.review = true; loadItem(i); },
        show: () => preset(READ.id),
        onReview: on => { S.review = on; if (!on) redraw(); } });
    } else {
      const score = R.items.reduce((s, it) => s + it.points, 0);
      $('summary').innerHTML = `<b>${isTest ? TM.tag() + ' complete' : 'Practice round complete'}: ${score} / ${R.items.length}.</b> <button id="again" class="primary">New round (new sizes)</button>`;
      $('summary').classList.remove('hidden'); $('again').onclick = newRound;
    }
    if (window.MLabSession) MLabSession.roundDone(R.items, $('summary'));   // log it for the certificate
    if (T.roundDone) T.roundDone(R.items, $('summary'));   // e.g. offer the next level
    offerNext(R.items, $('summary'));
  }
  $('check').onclick = check;
  // Enter checks the answer; Enter again (once the object is finished) goes to the next object
  const focusAnswer = () => { if (FE && FE.on) FE.focus(); else $('answer').focus({ preventScroll: true }); };
  function onEnter(e) {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    if (cur().state !== 'todo' && !$('next').disabled) { $('next').click(); focusAnswer(); } else check();
  }
  $('answer').addEventListener('keydown', onEnter);
  if (FE) FE.boxes.forEach(b => b.addEventListener('keydown', onEnter));
  $('next').onclick = () => { const n = R.items.findIndex((x, i) => i > R.idx && x.state === 'todo'); const any = R.items.findIndex(x => x.state === 'todo');
    if (n >= 0) loadItem(n); else if (any >= 0) loadItem(any); };   // V18: nothing left = the round has already ended
  $('objectSel').onchange = e => loadItem(Number(e.target.value));

  // on-screen keypad (stops the phone keyboard covering the tool)
  (T.keys || ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', '⌫']).concat(T.pm ? ['±'] : []).forEach(k => {
    const b = document.createElement('button'); b.textContent = k === ' ' ? 'space' : k; b.type = 'button'; b.dataset.k = k;
    if (k === '±') { b.className = 'hidden'; b.setAttribute('aria-label', 'Plus or minus'); }
    b.onclick = () => { if (FE && FE.on) return FE.key(k);
      const a = $('answer'), last = a.value.split('±').pop();   // one decimal point in each number
      if (k === '⌫') a.value = a.value.replace(/ ± $/, ' ±').slice(0, -1).replace(/ $/, '');
      else if (k === '±') { if (!a.value.includes('±')) a.value = a.value.trim() + ' ± '; }
      else if (k !== '.' || !last.includes('.')) a.value += k; };
    $('keypad').append(b);
  });
  function setKeypad(on) { $('keypad').classList.toggle('hidden', !on); $('kpToggle').setAttribute('aria-pressed', String(on)); $('answer').setAttribute('inputmode', on ? 'none' : (T.inputmode || 'decimal'));
    if (FE) FE.boxes.forEach(b => b.setAttribute('inputmode', on ? 'none' : b.dataset.im)); }
  $('kpToggle').onclick = () => setKeypad($('keypad').classList.contains('hidden'));
  setKeypad(matchMedia('(pointer:coarse)').matches);

  // tool menu
  $('toolNav').onchange = e => { location.href = e.target.value; };

  if (window.QTabs) QT = QTabs.attach({ select: $('objectSel'), before: ($('task').closest('.answer') || $('task')),
    items: () => R.items, cur: () => R.idx, go: i => { if (R.items[i]) loadItem(i); }, next: $('next'), feedback: $('feedback'),
    answer: $('answer'), keypad: $('keypad'), ended: () => !$('summary').classList.contains('hidden') || S.review });
  const api = { tm: () => TM, qtabs: () => QT, live: () => LIVE, R, S, cam, preset, loadItem, check, newRound, redraw, cur, fmt: T.format };
  if (T.setup) T.setup(api);
  if (TM && T.onTestMode && !isVocab(TM.mode, TM.test)) T.onTestMode(TM.mode, TM.test);
  newRound();
  if (VOC) { VOC.mode(TM ? TM.mode : 'practice'); if (TM && isVocab(TM.mode, TM.test)) VOC.startTest(); }
  api.vocab = () => VOC;
  window.__ML = api;   // test hook (not shown to students)
  return api;
}

window.MLab = { start, H };
})();
