// ==========================================================
//  MEASUREMENT LAB - shared practice engine - V3 (grade 7–8 tools)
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

function start(T) {
  const svg = $('stage');
  const world = H.el('g', {}, svg);
  const R = { items: [], idx: 0 };
  const S = { revealed: false };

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
    b.onclick = () => preset(v.id); vg.append(b);
  });
  ['−', '+'].forEach((s, i) => { const b = document.createElement('button'); b.textContent = s; b.setAttribute('aria-label', i ? 'Zoom in' : 'Zoom out'); b.onclick = () => zoomAt(i ? 1.4 : 1 / 1.4, .5, .5); vg.append(b); });
  // "Line up at 0" button (only for tools that turn it on)
  if (T.align) {
    const ag = document.createElement('div'); ag.className = 'group'; ag.setAttribute('role', 'group'); ag.setAttribute('aria-label', 'Line up');
    const ab = document.createElement('button'); ab.id = 'alignBtn';
    ab.innerHTML = '<span class="long">Line up at 0</span><span class="short">Line up at 0</span>';
    ab.onclick = () => {
      const it = cur(); if (it.state !== 'todo') return;
      if (it.off) { it.off = 0; redraw(); setFeedback(T.alignMoved || 'Moved: the start is now on 0. Now read the other end.', 'good'); }
      else setFeedback(T.alignAlready || 'Already lined up on 0. No need to move it.', 'good');
    };
    ag.append(ab); vg.after(ag);
  }
  new ResizeObserver(() => view === 'free' ? applyCam() : preset(view)).observe(svg);

  // ---------- practice round ----------
  function newRound() {
    R.items = T.makeRound().map(it => Object.assign(it, { tries: 0, points: 0, state: 'todo' }));
    R.idx = 0; $('summary').classList.add('hidden'); fillSelect(); loadItem(0);
  }
  function fillSelect() {
    const sel = $('objectSel'); sel.replaceChildren();
    R.items.forEach((it, i) => { const o = document.createElement('option'); o.value = i;
      o.textContent = `${i + 1}. ${it.name}${it.hinted ? ' (hint)' : it.state === 'todo' ? '' : it.points > 0 ? ' ✓' : ' ✗'}`; sel.append(o); });
    sel.value = R.idx;
    const score = R.items.reduce((s, it) => s + it.points, 0);
    $('scoreChip').textContent = `Score ${score} / ${R.items.length}`;
  }
  const cur = () => R.items[R.idx];
  function redraw() { world.replaceChildren(); T.draw(world, cur(), S.revealed); }
  function loadItem(i) {
    R.idx = i; const it = cur();
    S.revealed = it.state !== 'todo' || !!it.hinted;
    redraw();
    $('task').innerHTML = `Object ${i + 1} of ${R.items.length}: ${it.name} <small>— ${it.ask}</small>`;
    $('unit').textContent = T.unit(it);
    $('answer').placeholder = 'Reading';   // no example number: it could match the real answer
    $('answer').value = ''; setFeedback('', '');
    $('check').disabled = it.state !== 'todo'; $('next').disabled = it.state === 'todo';
    if (it.state === 'todo' && !it.hinted) $('breakdown').classList.add('hidden'); else showBreakdown(it);
    hintState(it);
    fillSelect();
    // tools where objects may be off 0 always open a new question zoomed out (whole view), so the view never gives it away
    preset(T.align && it.state === 'todo' ? HOME.id : view === 'free' ? HOME.id : view);
  }
  function setFeedback(msg, cls) { const f = $('feedback'); f.textContent = msg; f.className = cls; }
  function check() {
    const it = cur(); if (it.state !== 'todo') return;
    const raw = $('answer').value.trim().replace(/\s*(cm|mm|inches|inch|in|ml|g|n|cc|oz|cups?|°c|°f|°)\.?$/i, '').trim().replace(/^\./, '0.');   // ".9" is read as 0.9; a unit typed after the number is ignored
    const noInput = T.noInput && T.noInput(it);     // e.g. fill-to-a-volume: nothing to type
    if (!raw && !noInput) return setFeedback('Type your reading first.', 'bad');
    if (raw && raw === it.lastRaw) return setFeedback('That is the same answer as before. Look again and change it, then press Check.', 'bad');   // a double Enter can't use up the second try
    const p = T.parse(raw, it);
    if (p.err) return setFeedback(p.err, 'bad');
    if (it.tries && p.key === it.lastKey) return setFeedback(noInput ? 'That is the same amount as before. Change it, then press Check.' : 'That is the same answer as before. Look again and change it, then press Check.', 'bad');
    const wantNow = T.key ? T.key(it) : it.key;
    if (p.fmt && p.key === wantNow) {           // right value, wrong format
      const how = T.fmtHow ? T.fmtHow(p.fmt, it) : p.fmt === 'decimal' ? 'as a fraction, not a decimal' : 'as a decimal, not a fraction';   // tools can word this themselves
      if (!it.fmtWarned) { it.fmtWarned = true; return setFeedback(`Right value, wrong format. Write it ${how}. Try again.`, 'bad'); }
      it.tries++; it.points = it.hinted ? 0 : 0.5; it.state = 'done';
      setFeedback(`Right value, but still not in the right format: ½ point. Written correctly: ${T.format(it)}.`, 'bad');
      return finish(it);
    }
    it.lastRaw = raw; it.lastKey = p.key;
    it.tries++;
    const want = T.key ? T.key(it) : it.key;
    if (p.key === want) {
      it.points = it.hinted ? 0 : it.tries === 1 ? 1 : 0.5; it.state = 'done';
      if (it.hinted) setFeedback(`✓ Correct — ${T.format(it)} (hint used: 0 points).`, 'good'); else setFeedback(it.tries === 1 ? `✓ Correct — ${T.format(it)}.` : `✓ Correct on the second try — ${T.format(it)} (½ point).`, 'good');
      finish(it);
    } else if (it.tries === 1) {
      setFeedback('Not quite. ' + T.hint(p.key, want, it) + ' Try once more.', 'bad');
    } else {
      it.points = 0; it.state = 'done';
      setFeedback(`Not quite — the reading is ${T.format(it)}.`, 'bad');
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
    S.revealed = true; redraw(); showBreakdown(it); hintState(it); fillSelect();
    setFeedback('Hint: here is how to read it. You can still answer, but this object now scores 0.', '');
  }
  if ($('hintBtn')) { $('hintBtn').onclick = useHint; $('hintBtn').title = 'Shows how to read it. Using a hint means 0 points for this object.'; }
  // tools split over two pages (window.MLabNext): 8+ with no hints offers the next level
  function offerNext(items, el) {
    const N = window.MLabNext; if (!N || el.querySelector('.nextLevel')) return;
    const score = items.reduce((a, x) => a + x.points, 0), hints = items.some(x => x.hinted);
    if (score >= 8 && !hints) { const b = document.createElement('button'); b.className = 'nextLevel'; b.textContent = N.label;
      b.style.cssText = 'background:#16a34a;border-color:#15803d;color:#fff;font-weight:700;margin-left:6px'; b.onclick = () => { location.href = N.url; }; el.append(b); }
    else { const t = document.createElement('span'); t.className = 'nextLevel'; t.textContent = ' Score 8 or more with no hints to unlock the next level.'; el.append(t); }
  }
  function finish(it) {
    hintState(it);
    if (T.align) it.off = 0;   // answer shown with the object on 0
    S.revealed = true; $('check').disabled = true; $('next').disabled = false;
    redraw(); showBreakdown(it); fillSelect(); hintState(it);
    if (R.items.every(x => x.state !== 'todo')) showSummary();
  }
  function showBreakdown(it) {
    $('breakdown').innerHTML = T.breakdown(it) + ' <button id="showMe">Show me</button>';
    $('breakdown').classList.remove('hidden');
    $('showMe').onclick = () => preset(READ.id);
  }
  function showSummary() {
    const score = R.items.reduce((s, it) => s + it.points, 0);
    const nh = R.items.filter(x => x.hinted).length;
    $('summary').innerHTML = `<b>Round complete: ${score} / ${R.items.length}.</b>${nh ? ` ${nh} hint${nh > 1 ? 's' : ''} used. When you're ready, do a round with no hints for your certificate.` : ' No hints used.'} <button id="again" class="primary">New round (new sizes)</button>`;
    $('summary').classList.remove('hidden');
    $('again').onclick = newRound;
    if (window.MLabSession) MLabSession.roundDone(R.items, $('summary'));   // log it for the certificate
    if (T.roundDone) T.roundDone(R.items, $('summary'));   // e.g. offer the next level
    offerNext(R.items, $('summary'));
  }
  $('check').onclick = check;
  // Enter checks the answer; Enter again (once the object is finished) goes to the next object
  $('answer').addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    if (cur().state !== 'todo' && !$('next').disabled) { $('next').click(); $('answer').focus(); } else check();
  });
  $('next').onclick = () => { const n = R.items.findIndex((x, i) => i > R.idx && x.state === 'todo'); const any = R.items.findIndex(x => x.state === 'todo');
    if (n >= 0) loadItem(n); else if (any >= 0) loadItem(any); else showSummary(); };
  $('objectSel').onchange = e => loadItem(Number(e.target.value));

  // on-screen keypad (stops the phone keyboard covering the tool)
  (T.keys || ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', '⌫']).forEach(k => {
    const b = document.createElement('button'); b.textContent = k === ' ' ? 'space' : k; b.type = 'button';
    b.onclick = () => { const a = $('answer'); if (k === '⌫') a.value = a.value.slice(0, -1); else if (k !== '.' || !a.value.includes('.')) a.value += k; };
    $('keypad').append(b);
  });
  function setKeypad(on) { $('keypad').classList.toggle('hidden', !on); $('kpToggle').setAttribute('aria-pressed', String(on)); $('answer').setAttribute('inputmode', on ? 'none' : (T.inputmode || 'decimal')); }
  $('kpToggle').onclick = () => setKeypad($('keypad').classList.contains('hidden'));
  setKeypad(matchMedia('(pointer:coarse)').matches);

  // tool menu
  $('toolNav').onchange = e => { location.href = e.target.value; };

  const api = { R, S, cam, preset, loadItem, check, newRound, redraw, cur, fmt: T.format };
  if (T.setup) T.setup(api);
  newRound();
  window.__ML = api;   // test hook (not shown to students)
  return api;
}

window.MLab = { start, H };
})();
