// ==========================================================
//  MEASUREMENT LAB - TEACH | PRACTICE | TEST - V1
//  For tools that already have their own Teach / Test buttons
//  (multimeter, digital scale, combination square, speed square).
//  Adds a Practice button between Teach and Test. Practice and Test both
//  run the tool's scored round of 10; the difference is the name the
//  round is logged under ("Practice" or "Test"), so the certificate
//  shows which rounds were tests. Hint works in both (0 points).
//  The choice is shared with testmode.js (localStorage "mlab-mode").
//  Load it after the tool's own script (before menu.js).
// ==========================================================
(function () {
  const KEY = 'mlab-mode';
  const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const set = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  const bTeach = document.querySelector('[data-mode="teach"]'), bTest = document.querySelector('[data-mode="test"]');
  if (!bTeach || !bTest) return;
  const st = document.createElement('style');
  st.textContent = '[data-pmode="practice"][aria-pressed="true"]{background:#dbeafe;border-color:#2563eb;color:#1e3a8a;font-weight:700}' +
    '[data-mode="test"][aria-pressed="true"]{background:#5b4b9a!important;border-color:#4c3d87!important;color:#fff!important;font-weight:700}';
  document.head.append(st);
  const bP = document.createElement('button'); bP.type = 'button'; bP.dataset.pmode = 'practice'; bP.textContent = 'Practice';
  bP.title = 'Practice round of 10, scored. Hint gives 0 for that question.';
  bTest.title = 'Test round of 10, scored. Hint still works, but that question scores 0.';
  bTest.before(bP);
  if (bP.compareDocumentPosition(bTeach) & Node.DOCUMENT_POSITION_FOLLOWING) bP.before(bTeach);   // always Teach | Practice | Test
  let practice = get() !== 'test';
  const setP = (b, v) => { if (b.getAttribute('aria-pressed') !== String(v)) b.setAttribute('aria-pressed', String(v)); };   // only real changes, so the observers don't loop
  function paint() {
    const teach = bTeach.getAttribute('aria-pressed') === 'true';
    if (teach) { setP(bP, false); setP(bTest, false); window.MLabRoundTag = ''; }
    else { setP(bP, practice); setP(bTest, !practice); window.MLabRoundTag = practice ? 'Practice' : 'Test'; }
  }
  // the tool repaints [data-mode] buttons itself; correct the pair after it does
  new MutationObserver(paint).observe(bTest, { attributes: true, attributeFilter: ['aria-pressed'] });
  new MutationObserver(paint).observe(bTeach, { attributes: true, attributeFilter: ['aria-pressed'] });
  bTest.addEventListener('click', () => { practice = false; set('test'); setTimeout(paint, 0); }, true);
  bP.addEventListener('click', () => { practice = true; set('practice'); bTest.click(); practice = true; set('practice'); setTimeout(paint, 0); });
  paint();
})();
