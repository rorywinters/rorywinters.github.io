// ==========================================================
//  MATH LAB - shared engine - V2
//  V2: question tabs (measurement/common/qtabs.js, load it before mathlab.js): "Questions 1 2 … 10"
//  above the question, any order. A finished question opens read-only ("Done: 1 point…"); Next goes
//  to the next unfinished one; the round ends when all 10 are done. The objectSel drop-down is kept, hidden.
//  Every Math Lab tool runs in two modes:
//   Teach: the teacher demonstrates on a projector. Free play with the
//          tool's own buttons, labels on/off, a step-by-step reveal
//          and "New example". No scoring.
//   Test:  a round of 10 random questions for the chosen Level.
//          2 tries each: 1 point first try, ½ point second try,
//          0 if the Hint was used. Enter checks, Enter again goes to
//          the next question. The same answer twice does not use up
//          the second try. Right value in the wrong format (p.fmt from
//          the tool's parse) is sent back once with no try used; the
//          second time it scores ½. 8+/10 with no hints offers the
//          next Level. Finished rounds go to "My work" (session.js).
//  Mode and Level are kept in the URL: ?mode=teach|test&level=n
//  Based on the Measurement Lab engine (measurement/common/lab.js).
// ==========================================================
(function () {
const NS = 'http://www.w3.org/2000/svg';
const $ = id => document.getElementById(id);
const F = 'Arial, Helvetica, sans-serif';

// ---------- small helpers the tools use ----------
const H = {
  el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; },
  txt(x, y, s, attrs, parent) { const t = H.el('text', Object.assign({ x, y, 'font-family': F, fill: '#14232f', 'text-anchor': 'middle' }, attrs), parent); t.textContent = s; return t; },
  line(x1, y1, x2, y2, attrs, parent) { return H.el('line', Object.assign({ x1, y1, x2, y2, stroke: '#14232f', 'stroke-width': 2 }, attrs), parent); },
  rect(x, y, w, h, attrs, parent) { return H.el('rect', Object.assign({ x, y, width: w, height: h }, attrs), parent); },
  circ(cx, cy, r, attrs, parent) { return H.el('circle', Object.assign({ cx, cy, r }, attrs), parent); },
  path(d, attrs, parent) { return H.el('path', Object.assign({ d, fill: 'none', stroke: '#14232f', 'stroke-width': 2 }, attrs), parent); },
  // a fraction drawn as numerator over a bar over denominator
  frac(x, y, n, d, size, attrs, parent) {
    const g = H.el('g', {}, parent), a = Object.assign({ 'font-size': size, 'font-weight': 700 }, attrs || {});
    H.txt(x, y - size * 0.18, String(n), a, g); H.line(x - size * 0.45 - String(Math.max(n, d)).length * size * 0.12, y, x + size * 0.45 + String(Math.max(n, d)).length * size * 0.12, y, { stroke: a.fill || '#14232f', 'stroke-width': size / 12 }, g);
    H.txt(x, y + size * 0.88, String(d), a, g); return g;
  },
  click(node, fn) { node.classList.add('sv-click'); node.addEventListener('click', e => { e.stopPropagation(); fn(e); }); return node; },
  ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
  rnd(a, b) { return a + Math.random() * (b - a); },
  pick(a) { return a[Math.floor(Math.random() * a.length)]; },
  shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; },
  // reduced fraction key "n/d" (d > 0); whole numbers give "n/1"
  fkey(n, d) { if (d < 0) { n = -n; d = -d; } const g = H.gcd(n, d); return (n / g) + '/' + (d / g); },
  // "3/4", "-3/4", "1 1/2", "-1 1/2", "2", "0.75" -> { n, d, kind } (not reduced) or null
  readFrac(raw) {
    const s = String(raw).trim().replace(/[−–]/g, '-').replace(/\s+/g, ' ');
    let m;
    if ((m = s.match(/^(-?)(\d+)$/))) return { n: (m[1] ? -1 : 1) * +m[2], d: 1, kind: 'int' };
    if ((m = s.match(/^(-?)(\d+) ?\/ ?(\d+)$/))) return +m[3] ? { n: (m[1] ? -1 : 1) * +m[2], d: +m[3], kind: 'frac' } : null;
    if ((m = s.match(/^(-?)(\d+) (\d+) ?\/ ?(\d+)$/))) return +m[4] && +m[3] < +m[4] ? { n: (m[1] ? -1 : 1) * (+m[2] * +m[4] + +m[3]), d: +m[4], kind: 'mixed', w: +m[2] } : null;
    if ((m = s.match(/^(-?)(\d*)\.(\d+)$/))) { const d = Math.pow(10, m[3].length); return { n: (m[1] ? -1 : 1) * ((+m[2] || 0) * d + +m[3]), d, kind: 'dec' }; }
    return null;
  },
  // Check a fraction answer. want = [n, d]. Options:
  //   form: 'any' (default) | 'mixed' (mixed number when more than 1) | 'improper'
  //   lowest: true (default) = must be in lowest terms
  // Returns { key, fmt } or { err }. key is the reduced value, so the engine's wrong-format rule works.
  fracAnswer(raw, opts) {
    opts = opts || {};
    const f = H.readFrac(raw);
    if (!f) return { err: 'Write a fraction with a slash: the top number, /, then the bottom number.' };
    const key = H.fkey(f.n, f.d), ad = Math.abs(f.n);
    if (f.kind === 'dec') return { key, fmt: 'decimal' };
    const notLowest = opts.lowest !== false && f.kind !== 'int' && H.gcd(f.kind === 'mixed' ? ad % f.d : ad, f.d) !== 1;
    const wrongForm = (opts.form === 'mixed' && f.kind === 'frac' && ad > f.d) ? 'mixed' : (opts.form === 'improper' && f.kind === 'mixed') ? 'improper' : null;
    if (notLowest && wrongForm) return { key, fmt: wrongForm + 'Lowest' };     // both problems named at once
    if (notLowest) return { key, fmt: 'lowest' };
    if (wrongForm) return { key, fmt: wrongForm };
    if (opts.form === 'improper' && f.kind === 'int' && opts.wantFrac) return { key, fmt: 'improper' };
    return { key };
  },
  // nice fraction text: 7/4 -> "1 3/4" (mixed) or "7/4"
  fstr(n, d, mixed) {
    if (d < 0) { n = -n; d = -d; } const g = H.gcd(n, d); n /= g; d /= g;
    if (d === 1) return String(n);
    if (mixed && Math.abs(n) > d) { const w = Math.trunc(n / d), r = Math.abs(n % d); return w + ' ' + r + '/' + d; }
    return n + '/' + d;
  },
  // signed number text with a real minus sign
  sgn(n) { return n < 0 ? '−' + Math.abs(n) : String(n); },
  F,
};

const FMT_HOW = {
  lowest: 'in lowest terms (divide the top and bottom by the same number until you can\'t any more)',
  decimal: 'as a fraction, not a decimal',
  fraction: 'as a decimal, not a fraction',
  mixed: 'as a mixed number: the whole number, a space, then the fraction',
  improper: 'as an improper fraction: one top number over one bottom number',
  percent: 'as a percent (out of 100; you can add the % sign)',
  mixedLowest: 'as a mixed number in lowest terms: the whole number, a space, then the fraction',
  improperLowest: 'as an improper fraction in lowest terms: one top number over one bottom number',
  factored: 'as factors in brackets, not multiplied out',
  expanded: 'multiplied out, with the like terms collected',
  order: 'with the x-coordinate first, then the y-coordinate',
};

function start(T) {
  const qs = new URLSearchParams(location.search);
  const NL = T.levels.length;
  const S = {
    mode: qs.get('mode') === 'teach' ? 'teach' : 'test',
    level: Math.min(NL, Math.max(1, parseInt(qs.get('level'), 10) || 1)),
    labels: true, step: 0, teachModel: null,
  };
  const R = { items: [], idx: 0 };
  const svg = $('stage');
  const world = H.el('g', {}, svg);

  // ---------- build the controls ----------
  const main = document.querySelector('main');
  const bar = document.createElement('div'); bar.className = 'bar';
  bar.innerHTML = `
    <div class="group mode" role="group" aria-label="Mode"><span class="lbl">Mode</span><button data-mode="teach" title="Teacher demonstration: free play, no scoring">Teach</button><button data-mode="test" title="Practice round: 10 questions, scored">Test</button></div>
    <div class="group" role="group" aria-label="Level" id="levelGroup"><span class="lbl">Level</span></div>
    <div class="group" role="group" aria-label="Tool" id="toolGroup"></div>
    <div class="group" role="group" aria-label="Teach" id="teachGroup"><button id="labelsBtn" aria-pressed="true">Labels</button>${T.steps ? '<button id="stepBtn">Next step ▶</button><button id="stepReset">Restart steps</button>' : ''}<button id="newEx">New example</button></div>`;
  main.querySelector('.stagewrap').after(bar);
  const teachCard = document.createElement('div'); teachCard.className = 'card'; teachCard.id = 'teachCard';
  teachCard.innerHTML = '<div id="teachInfo" aria-live="polite"></div><div id="stepText" aria-live="polite"></div>';
  const testCard = document.createElement('div'); testCard.className = 'card'; testCard.id = 'testCard';
  testCard.innerHTML = `
    <div class="answer">
      <span class="task" id="task">Question 1 of 10</span>
      <label for="answer" style="position:absolute;left:-9999px">Your answer</label>
      <input id="answer" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="${T.inputmode || 'decimal'}" aria-describedby="feedback">
      <span id="unit"></span>
      <div id="choices" role="group" aria-label="Choose an answer"></div>
      <button id="check" class="primary">Check</button>
      <button id="next" disabled><span class="long">Next question</span><span class="short">Next</span> ▶</button>
      <button id="hintBtn" type="button">Hint (0 points)</button>
      <button id="kpToggle" aria-pressed="false">Keypad</button>
      <span id="feedback" aria-live="polite"></span>
    </div>
    <div id="keypad" class="keypad hidden" style="margin-top:6px"></div>
    <div id="breakdown" class="hidden"></div>
    <div id="summary" class="hidden" style="margin-top:6px"></div>`;
  bar.after(teachCard, testCard);
  if (T.wideAnswer) $('answer').classList.add('wide');

  T.levels.forEach((L, i) => {
    const b = document.createElement('button'); b.dataset.level = i + 1; b.textContent = i + 1; b.title = L.name;
    b.onclick = () => setLevel(i + 1); $('levelGroup').append(b);
  });
  document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => setMode(b.dataset.mode));
  $('labelsBtn').onclick = () => { S.labels = !S.labels; redraw(); };
  $('newEx').onclick = () => { S.teachModel = makeTeach(); S.step = 0; redraw(); };
  if (T.steps) {
    $('stepBtn').onclick = () => { const n = T.steps(S.teachModel, S.level).length; if (S.step < n) S.step++; redraw(); };
    $('stepReset').onclick = () => { S.step = 0; redraw(); };
  }

  // ---------- drawing ----------
  const cur = () => R.items[R.idx];
  const model = () => S.mode === 'teach' ? S.teachModel : cur();
  function ctx() {
    const it = model();
    const revealed = S.mode === 'teach' ? true : (it.state !== 'todo' || !!it.hinted);
    // labels: answers and totals are shown (in Teach: Labels on and not stepping, so the steps build up to the answer)
    // labelsOn: the Labels button itself (for things that are not answers, like the numbers on a number line)
    return { mode: S.mode, level: S.level, revealed, labels: S.mode === 'teach' ? S.labels && !S.step : true, labelsOn: S.mode === 'teach' ? S.labels : true,
      step: S.mode === 'teach' ? S.step : (revealed ? 99 : 0), narrow: svg.clientWidth < 600, api, redraw };
  }
  function redraw() {
    const it = model(); if (!it) return;
    const c = ctx();
    world.replaceChildren();
    T.draw(world, it, c);
    const b = T.box(it, c);
    svg.setAttribute('viewBox', b.join(' '));
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    drawControls(it, c);
    if (S.mode === 'teach') {
      $('teachInfo').innerHTML = S.step ? 'Step by step: press <b>Next step</b> to show the next part, or <b>Restart steps</b>.' : T.teachInfo ? T.teachInfo(it, c) : '';
      const st = T.steps ? T.steps(it, S.level) : [];
      $('stepText').innerHTML = S.step ? st.slice(0, S.step).map((s, i) => `<b>Step ${i + 1}.</b> ${s}`).join('<br>') : '';
      if (T.steps) { $('stepBtn').disabled = S.step >= st.length; $('stepReset').disabled = !S.step; }
      $('labelsBtn').setAttribute('aria-pressed', String(S.labels));
      $('labelsBtn').textContent = S.labels ? 'Labels: on' : 'Labels: off';
    }
  }
  function drawControls(it, c) {
    const g = $('toolGroup'), had = g.contains(document.activeElement) ? [...g.querySelectorAll('button')].indexOf(document.activeElement) : -1;
    g.replaceChildren();
    const list = T.controls ? T.controls(it, c) : [];
    if (list.length && T.controlsLabel) { const l = document.createElement('span'); l.className = 'lbl'; l.textContent = T.controlsLabel; g.append(l); }
    list.forEach(k => {
      if (k.sep) { const s = document.createElement('span'); s.className = 'lbl'; s.textContent = k.sep; g.append(s); return; }
      const b = document.createElement('button'); b.type = 'button';
      b.innerHTML = k.short ? `<span class="long">${k.label}</span><span class="short">${k.short}</span>` : k.label;
      if (k.title) b.title = k.title;
      if (k.pressed !== undefined) b.setAttribute('aria-pressed', String(!!k.pressed));
      if (k.disabled || (S.mode === 'test' && it.state !== 'todo' && !k.always)) b.disabled = true;
      b.onclick = () => { k.act(it, api); redraw(); };
      g.append(b);
    });
    if (had >= 0) { const bs = g.querySelectorAll('button'); if (bs[had] && !bs[had].disabled) bs[had].focus(); }
  }
  new ResizeObserver(() => redraw()).observe(svg);

  // ---------- modes and levels ----------
  function makeTeach() { return T.makeTeach ? T.makeTeach(S.level) : T.makeItem(S.level, 0, []); }
  function urlSave() { try { history.replaceState(null, '', `?mode=${S.mode}&level=${S.level}`); } catch (e) {} }
  function showChrome() {
    document.body.classList.toggle('teach', S.mode === 'teach');
    document.body.classList.toggle('test', S.mode === 'test');
    document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === S.mode)));
    document.querySelectorAll('[data-level]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.level === S.level)));
    $('teachGroup').classList.toggle('hidden', S.mode !== 'teach');
    const gc = $('gradeChip'); if (gc) gc.textContent = (S.mode === 'teach' ? 'Teach · ' : '') + 'Level ' + S.level;
    window.MathToolSuffix = T.levels[S.level - 1].name;   // shown on My work and the certificate
    document.title = document.title.replace(/ · Level \d+.*$/, '');
  }
  function setMode(m) { S.mode = m; urlSave(); showChrome(); if (m === 'teach') { S.teachModel = makeTeach(); S.step = 0; redraw(); } else newRound(); }
  function setLevel(n) { S.level = n; urlSave(); showChrome(); if (S.mode === 'teach') { S.teachModel = makeTeach(); S.step = 0; redraw(); } else newRound(); }

  // ---------- practice round ----------
  function newRound() {
    const items = [];
    for (let i = 0; i < 10; i++) {
      let it, tries = 0;
      do { it = T.makeItem(S.level, i, items); tries++; } while (tries < 40 && items.some(x => T.same ? T.same(x, it) : JSON.stringify(x.key) === JSON.stringify(it.key) && x.ask === it.ask));
      items.push(Object.assign(it, { tries: 0, points: 0, state: 'todo' }));
    }
    R.items = items; R.idx = 0; $('summary').classList.add('hidden'); $('summary').replaceChildren(); loadItem(0);
  }
  function fillSelect() {
    const sel = $('objectSel'); if (!sel) return; sel.replaceChildren();
    R.items.forEach((it, i) => { const o = document.createElement('option'); o.value = i;
      o.textContent = `Question ${i + 1}${it.hinted ? ' (hint)' : it.state === 'todo' ? '' : it.points > 0 ? ' ✓' : ' ✗'}`; sel.append(o); });
    sel.value = R.idx;
    const score = R.items.reduce((s, it) => s + it.points, 0);
    $('scoreChip').textContent = `Score ${pts(score)} / ${R.items.length}`;
    if (QT) QT.paint();
  }
  let QT = null;   // V2: question tabs
  const pts = n => (Math.round(n * 2) / 2).toString().replace('.5', '½').replace(/^0½$/, '½');
  function loadItem(i) {
    R.idx = i; const it = cur();
    $('task').innerHTML = `Question ${i + 1} of ${R.items.length}: ${it.ask}`;
    $('unit').textContent = T.unit ? T.unit(it) : '';
    $('answer').placeholder = T.placeholder ? T.placeholder(it) : 'Answer';   // never an example number: it could match the real answer
    $('answer').value = ''; setFeedback('', '');
    const ch = T.choices ? T.choices(it) : null, noIn = !!(T.noInput && T.noInput(it));
    document.body.classList.toggle('choiceMode', !!ch);
    document.body.classList.toggle('noInput', noIn);
    $('check').classList.toggle('hidden', !!ch);
    const cg = $('choices'); cg.replaceChildren();
    if (ch) ch.forEach(lbl => { const b = document.createElement('button'); b.type = 'button'; b.textContent = lbl; b.dataset.v = lbl;
      b.onclick = () => { if (cur().state !== 'todo') return; $('answer').value = lbl; check(); }; cg.append(b); });
    $('check').disabled = it.state !== 'todo'; $('next').disabled = it.state === 'todo';
    if (it.state === 'todo' && !it.hinted) $('breakdown').classList.add('hidden'); else showBreakdown(it);
    hintState(it); fillSelect(); markChoices(it); redraw();
    if (S.mode === 'test' && !ch && !noIn && it.state === 'todo' && !matchMedia('(pointer:coarse)').matches && document.activeElement && document.activeElement.id === 'answer') $('answer').focus();
  }
  function markChoices(it) { document.querySelectorAll('#choices button').forEach(b => { b.classList.toggle('picked', b.dataset.v === it.lastRaw); b.disabled = it.state !== 'todo'; }); }
  function setFeedback(msg, cls) { const f = $('feedback'); f.textContent = msg; f.className = cls; }
  const BOOK = ['tries', 'points', 'state', 'lastRaw', 'lastKey', 'fmtWarned', 'fmtSnap', 'hinted', 'started', 'cover'];
  function snapshot(it) { return JSON.stringify(it, (k, v) => BOOK.includes(k) ? undefined : v); }
  function norm(raw) {
    return raw.trim().replace(/[−–]/g, '-').replace(/[×·]/g, '*').replace(/\s+/g, ' ')
      .replace(T.stripUnit || /$^/, '').trim().replace(/^\./, '0.').replace(/^-\./, '-0.');
  }
  function check() {
    const it = cur(); if (S.mode !== 'test' || it.state !== 'todo') return;
    const raw = norm($('answer').value);
    const noIn = !!(T.noInput && T.noInput(it));
    if (!raw && !noIn) return setFeedback(T.choices && T.choices(it) ? 'Choose an answer first.' : 'Type your answer first.', 'bad');
    if (raw && raw === it.lastRaw) return setFeedback('That is the same answer as before. Look again and change it, then check.', 'bad');   // a double Enter can't use up the second try
    const p = T.parse(raw, it);
    if (p.err) return setFeedback(p.err, 'bad');
    const want = String(T.key ? T.key(it) : it.key), got = String(p.key);
    if (it.tries && got === String(it.lastKey)) return setFeedback(noIn ? 'That is the same as before. Change it, then press Check.' : 'That is the same answer as before (written a different way). Look again and change it, then check.', 'bad');
    if (p.fmt && got === want) {               // right value, wrong format
      const how = (T.fmtHow && T.fmtHow(p.fmt, it)) || FMT_HOW[p.fmt] || 'in the form the question asks for';
      const snap = raw + '|' + p.fmt + '|' + (noIn ? snapshot(it) : '');
      if (!it.fmtWarned) { it.fmtWarned = true; it.fmtSnap = snap; return setFeedback(`Right value, wrong format. ${T.fmtShown ? 'Show' : 'Write'} it ${how}. Try again.`, 'bad'); }
      if (snap === it.fmtSnap) return setFeedback('That is the same answer as before. Change it, then check.', 'bad');   // a double Enter can't cost the half point
      it.tries++; it.points = it.hinted ? 0 : 0.5; it.state = 'done'; it.lastRaw = raw;
      setFeedback(`Right value, but still not in the right format: ${it.hinted ? '0 points (hint used)' : '½ point'}. ${T.fmtShown ? 'Shown' : 'Written'} correctly: ${T.format(it)}.`, 'bad');
      return finish(it);
    }
    it.lastRaw = raw; it.lastKey = got; it.tries++;
    if (got === want) {
      it.points = it.hinted ? 0 : it.tries === 1 ? 1 : 0.5; it.state = 'done';
      setFeedback((it.hinted ? `✓ Correct: ${T.format(it)} (hint used: 0 points).` : it.tries === 1 ? `✓ Correct: ${T.format(it)}.` : `✓ Correct on the second try: ${T.format(it)} (½ point).`) + (T.tip ? T.tip(it) : ''), 'good');
      finish(it);
    } else if (it.tries === 1) {
      setFeedback('Not quite. ' + (T.hint ? T.hint(p.key, want, it, p) : '') + ' Try once more.', 'bad'); markChoices(it); redraw();
    } else {
      it.points = 0; it.state = 'done';
      setFeedback(`Not quite. The answer is ${T.format(it)}.`, 'bad');
      finish(it);
    }
  }
  function hintState(it) {
    const b = $('hintBtn');
    b.disabled = it.state !== 'todo' || !!it.hinted;
    b.textContent = it.hinted ? 'Hint shown' : 'Hint (0 points)';
  }
  function useHint() {
    const it = cur(); if (it.state !== 'todo' || it.hinted) return;
    it.hinted = true; if (T.onHint) T.onHint(it);
    showBreakdown(it); hintState(it); fillSelect(); redraw();
    setFeedback('Hint: here is how to work it out. You can still answer, but this question now scores 0.', '');
  }
  $('hintBtn').onclick = useHint; $('hintBtn').title = 'Shows how to work it out. Using a hint means 0 points for this question.';
  function finish(it) {
    $('check').disabled = true; $('next').disabled = false;
    showBreakdown(it); fillSelect(); hintState(it); markChoices(it); redraw();
    if (R.items.every(x => x.state !== 'todo')) showSummary();
  }
  function showBreakdown(it) {
    $('breakdown').innerHTML = T.breakdown(it);
    $('breakdown').classList.remove('hidden');
  }
  function showSummary() {
    const score = R.items.reduce((s, it) => s + it.points, 0);
    const nh = R.items.filter(x => x.hinted).length;
    const el = $('summary');
    el.innerHTML = `<b>Round complete: ${pts(score)} / ${R.items.length}.</b>${nh ? ` ${nh} hint${nh > 1 ? 's' : ''} used. When you're ready, do a round with no hints for your certificate.` : ' No hints used.'} <button id="again" class="primary">New round</button>`;
    el.classList.remove('hidden');
    $('again').onclick = newRound;
    if (window.MathSession) MathSession.roundDone(R.items, el);
    if (!el.querySelector('.nextLevel')) {
      if (S.level < NL && score >= 8 && !nh) {
        const b = document.createElement('button'); b.className = 'nextLevel'; b.textContent = `Go to Level ${S.level + 1} ▶`;
        b.style.cssText = 'background:#16a34a;border-color:#15803d;color:#fff;font-weight:700;margin-left:6px'; b.onclick = () => setLevel(S.level + 1); el.append(b);
      } else if (S.level < NL) { const t = document.createElement('span'); t.className = 'nextLevel'; t.textContent = ' Score 8 or more with no hints to unlock the next level.'; el.append(t); }
      else if (score >= 8 && !nh) { const t = document.createElement('span'); t.className = 'nextLevel'; t.textContent = ' This is the top level. Well done!'; el.append(t); }
    }
  }
  $('check').onclick = check;
  // Enter checks the answer; Enter again (once the question is finished) goes to the next question
  function enterKey(e) {
    if (e.key !== 'Enter' || S.mode !== 'test') return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (e.target.id !== 'answer' && (tag === 'button' || tag === 'select' || tag === 'input' || tag === 'a' || tag === 'summary')) return;
    if (document.getElementById('mlDlg')) return;
    e.preventDefault();
    if (cur().state !== 'todo' && !$('next').disabled) { $('next').click(); if (!(T.choices && T.choices(cur())) && !(T.noInput && T.noInput(cur()))) $('answer').focus(); }
    else check();
  }
  document.addEventListener('keydown', enterKey);
  $('next').onclick = () => { const n = R.items.findIndex((x, i) => i > R.idx && x.state === 'todo'); const any = R.items.findIndex(x => x.state === 'todo');
    if (n >= 0) loadItem(n); else if (any >= 0) loadItem(any); };   // V2: nothing left = the round has already ended
  if ($('objectSel')) $('objectSel').onchange = e => loadItem(Number(e.target.value));

  // on-screen keypad (stops the phone keyboard covering the tool)
  function buildKeypad() {
    const kp = $('keypad'); kp.replaceChildren();
    const keys = (typeof T.keys === 'function' ? T.keys(S.level) : T.keys) || ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', '⌫'];
    keys.forEach(k => {
      const b = document.createElement('button'); b.textContent = k === ' ' ? 'space' : k; b.type = 'button';
      b.onclick = () => { const a = $('answer'); if (k === '⌫') a.value = a.value.slice(0, -1); else if (k === 'C') a.value = ''; else a.value += k; };
      kp.append(b);
    });
  }
  function setKeypad(on) { $('keypad').classList.toggle('hidden', !on); $('kpToggle').setAttribute('aria-pressed', String(on)); $('answer').setAttribute('inputmode', on ? 'none' : (T.inputmode || 'decimal')); }
  $('kpToggle').onclick = () => setKeypad($('keypad').classList.contains('hidden'));
  buildKeypad(); setKeypad(matchMedia('(pointer:coarse)').matches);

  // world coordinates of a pointer event (for tools that click on the drawing)
  function toWorld(e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const m = svg.getScreenCTM(); return m ? p.matrixTransform(m.inverse()) : { x: 0, y: 0 }; }

  if (window.QTabs) QT = QTabs.attach({ select: $('objectSel'), before: testCard.querySelector('.answer'),
    items: () => R.items, cur: () => R.idx, go: i => { if (R.items[i]) loadItem(i); }, next: $('next'), feedback: $('feedback'),
    answer: $('answer'), keypad: $('keypad'), name: it => it.ask || '', ended: () => !$('summary').classList.contains('hidden') });
  const api = { R, S, cur, model, redraw, loadItem, check, newRound, setMode, setLevel, toWorld, svg, fmt: it => T.format(it), key: it => String(T.key ? T.key(it) : it.key), ans: it => T.answer ? T.answer(it) : String(T.key ? T.key(it) : it.key), solve: it => T.solve && T.solve(it), T };
  window.__ML = api;   // test hook (not shown to students)
  showChrome();
  if (T.setup) T.setup(api);
  S.teachModel = makeTeach();
  if (S.mode === 'test') newRound(); else redraw();
  return api;
}

window.MathLab = { start, H };
})();
