// ==========================================================
//  MEASUREMENT LAB - PRACTICE / TEST MODE - V2
//  V2: vocab: true adds a "Vocabulary test" (id 'vocab', common/vocab.js) to the
//  Test row. A tool with one test then shows "Reading test" and "Vocabulary test".
//  Tools that don't pass vocab are unchanged.
//  Every tool gets two mode buttons: Practice and Test.
//  Practice: the tool's practice options stay on screen (for example
//  the ruler's "Questions" row: cm only, inches only, mixed ...).
//  Test: those rows are hidden. If the tool has more than one test
//  (ruler: CM test, Inches test, Mixed test) a row of test buttons
//  takes their place. Hint still works in a test: that object scores
//  0 and the test carries on. Show reading works the same way.
//  Finished rounds are logged as "Practice" or with the test's name,
//  so the certificate shows which rounds were tests.
//  The choice is remembered in this browser for every tool.
//  Use: const TM = MLabTest({ bar, before, tests: [{ id, label, short }], vocab: true|false,
//         hide: [elements shown only in Practice],
//         onChange(mode, test) {} });   // called when the student switches
//  TM.mode ('practice' | 'test'), TM.test ({id,label}), TM.tag()
// ==========================================================
(function () {
const css = `
#tmGroup button[data-tm="practice"][aria-pressed="true"]{background:#dbeafe;border-color:#2563eb;color:#1e3a8a;font-weight:700}
#tmGroup button[data-tm="test"][aria-pressed="true"]{background:#5b4b9a;border-color:#4c3d87;color:#fff;font-weight:700}
#tmTests button[aria-pressed="true"]{background:#5b4b9a;border-color:#4c3d87;color:#fff;font-weight:700}
#tmTests{border-color:#b9aee6;background:#f6f3fe}
.tmBanner{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:999px;background:#5b4b9a;color:#fff;font-size:.75rem;font-weight:700;vertical-align:middle}
.tmHidden{display:none!important}`;
const st = document.createElement('style'); st.textContent = css; document.head.append(st);
const KEY = 'mlab-mode', TKEY = 'mlab-test-' + location.pathname;
const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

window.MLabTest = function (o) {
  let tests = (o.tests && o.tests.length) ? o.tests.slice() : [{ id: 'test', label: 'Test' }];
  if (o.vocab) {     // V2: the vocabulary test joins the Test row
    if (!(o.tests && o.tests.length)) tests = [{ id: 'test', label: 'Reading test', short: 'Reading' }];
    tests.push({ id: 'vocab', label: 'Vocabulary test', short: 'Vocab' });
  }
  const TM = { mode: get(KEY) === 'test' ? 'test' : 'practice', test: tests.find(t => t.id === get(TKEY)) || tests[0], tests };
  const mk = (cls, label) => { const g = document.createElement('div'); g.className = 'group'; g.setAttribute('role', 'group'); g.setAttribute('aria-label', label); return g; };
  const btn = (txt, short, attrs) => { const b = document.createElement('button'); b.type = 'button';
    b.innerHTML = short ? `<span class="long">${txt}</span><span class="short">${short}</span>` : txt;
    for (const k in attrs) b.setAttribute(k, attrs[k]); return b; };
  // Practice | Test
  const g = mk('group', 'Practice or test'); g.id = 'tmGroup';
  g.innerHTML = '<span class="lbl">Mode</span>';
  const bP = btn('Practice', '', { 'data-tm': 'practice', title: 'Practice: choose the kind of questions. Hints and Show reading score 0.' });
  const bT = btn('Test', '', { 'data-tm': 'test', title: 'Test: a set round of 10. Hint still works, but that object scores 0.' });
  g.append(bP, bT);
  // the test choices (only when there is more than one test)
  const tg = mk('group', 'Which test'); tg.id = 'tmTests';
  tg.innerHTML = '<span class="lbl">Test</span>';
  tests.forEach(t => { const b = btn(t.label, t.short, { 'data-test': t.id }); b.onclick = () => pickTest(t); tg.append(b); });
  const bar = o.bar;
  if (o.before && o.before.parentElement) o.before.parentElement.insertBefore(g, o.before); else bar.append(g);
  g.after(tg);
  function paint() {
    bP.setAttribute('aria-pressed', String(TM.mode === 'practice'));
    bT.setAttribute('aria-pressed', String(TM.mode === 'test'));
    tg.querySelectorAll('[data-test]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.test === TM.test.id)));
    tg.classList.toggle('tmHidden', TM.mode !== 'test' || tests.length < 2);
    (o.hide || []).forEach(el => el && el.classList.toggle('tmHidden', TM.mode === 'test'));
    window.MLabRoundTag = TM.tag();
  }
  TM.tag = () => TM.mode === 'test' ? (tests.length > 1 ? TM.test.label : 'Test') : 'Practice';
  function setMode(m) { if (m === TM.mode) return; TM.mode = m; set(KEY, m); paint(); if (o.onChange) o.onChange(TM.mode, TM.test); }
  function pickTest(t) { TM.test = t; set(TKEY, t.id); if (TM.mode !== 'test') { TM.mode = 'test'; set(KEY, 'test'); } paint(); if (o.onChange) o.onChange(TM.mode, TM.test); }
  bP.onclick = () => setMode('practice'); bT.onclick = () => setMode('test');
  paint();
  return TM;
};
})();
