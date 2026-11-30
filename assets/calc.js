// ==========================================================
//  LESSON SITE - SIMPLE CALCULATOR - V4
//  V4: power keys x², x³, xʸ and √ (Rory). V3: button sits with the tool's own
//  buttons (after Keypad or Hint). V2: notes calculator use on the certificate.
//  Rory: "a simple calculator for the math lessons; it can be a toggle
//  so students can use their own".
//  - A small "Calculator" button at the bottom right. Tap it to open or
//    close the calculator; it stays closed until a student opens it.
//  - Basic keys: 0-9, decimal point, + - x ÷, =, C (clear), ⌫ (back), ±.
//    Works left to right like a simple pocket calculator, but × and ÷ are
//    done before + and − (it evaluates the whole line, like a phone).
//  - The keyboard works while the calculator has focus (click on it).
//  - "Copy" puts the answer on the clipboard to paste into an answer box.
//  - Remembers open/closed and where it is per browser (if allowed).
//  - Add to a page with: <script src="/assets/calc.js" defer></script>
// ==========================================================
(function () {
  if (window.__siteCalc) return; window.__siteCalc = true;
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } } };
  const css = document.createElement('style');
  css.textContent = `
#scBtn:not(.inl){position:fixed;right:12px;bottom:12px;z-index:9000;font:800 15px/1 system-ui,Arial,sans-serif;padding:10px 14px;border-radius:12px;border:2px solid #1e40af;background:#fff;color:#1e40af;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.25)}
#scBtn.on:not(.inl){background:#1e40af;color:#fff}
#scBtn.inl.on{background:#1e40af!important;color:#fff!important;border-color:#1e40af!important}
#scBox{position:fixed;right:12px;bottom:62px;z-index:9000;width:236px;background:#1f2937;border-radius:14px;padding:10px;box-shadow:0 8px 28px rgba(0,0,0,.4);font:700 18px/1 system-ui,Arial,sans-serif;color:#fff;outline:none;touch-action:manipulation}
#scBox[hidden]{display:none}
#scHead{display:flex;align-items:center;gap:6px;margin:-2px 0 6px;font-size:12px;color:#9ca3af;cursor:move;user-select:none}
#scHead span{flex:1}
#scHead button{background:none;border:0;color:#9ca3af;font:700 16px system-ui;cursor:pointer;padding:0 4px}
#scLine{min-height:16px;font-size:13px;color:#9ca3af;text-align:right;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#scOut{background:#111827;border-radius:8px;padding:8px 10px;text-align:right;font-size:26px;min-height:32px;overflow-x:auto;white-space:nowrap;font-variant-numeric:tabular-nums}
#scKeys{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}
#scKeys button{height:42px;border:0;border-radius:9px;background:#374151;color:#fff;font:700 19px system-ui,Arial,sans-serif;cursor:pointer}
#scKeys button:active{filter:brightness(1.3)}
#scKeys .op{background:#2563eb}#scKeys .eq{background:#16a34a}#scKeys .cl{background:#b91c1c}#scKeys .fn{background:#4b5563;font-size:16px}#scKeys .pw{background:#7c3aed;font-size:17px}
@media (max-height:520px){#scBox{bottom:8px;right:150px;width:210px;padding:7px}#scHead{margin-bottom:3px}#scLine{display:none}#scOut{font-size:20px;padding:5px 8px;min-height:24px}#scKeys{gap:4px;margin-top:5px}#scKeys button{height:30px;font-size:16px}}
@media print{#scBtn,#scBox{display:none}}`;
  document.head.append(css);

  const btn = document.createElement('button');
  btn.id = 'scBtn'; btn.type = 'button'; btn.textContent = '🧮 Calculator'; btn.setAttribute('aria-pressed', 'false');
  btn.title = 'Open or close the calculator (you can use your own instead)';
  const box = document.createElement('div');
  box.id = 'scBox'; box.hidden = true; box.tabIndex = 0; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Calculator');
  const keys = ['x²', 'x³', 'xʸ', '√', 'C', '⌫', '±', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', 'Copy', '0', '.', '='];
  box.innerHTML = '<div id="scHead"><span>Calculator · drag to move</span><button type="button" aria-label="Close">✕</button></div>' +
    '<div id="scLine"></div><div id="scOut">0</div><div id="scKeys">' +
    keys.map(k => `<button type="button" data-k="${k}" class="${k === 'C' ? 'cl' : k === '=' ? 'eq' : '÷×−+'.includes(k) ? 'op' : k === '⌫' || k === '±' || k === 'Copy' ? 'fn' : ['x²', 'x³', 'xʸ', '√'].includes(k) ? 'pw' : ''}">${k}</button>`).join('') + '</div>';
  document.body.append(btn, box);
  // V3: put the button with the tool's own buttons (after Keypad, or after Hint) when the page has them
  function placeBtn() {
    const a = document.getElementById('kpToggle') || document.getElementById('hintBtn');
    if (!a || !a.parentNode) return false;
    if (btn.previousElementSibling !== a) a.after(btn);
    btn.className = (a.className || '') + ' inl' + (box.hidden ? '' : ' on');
    btn.classList.remove('hidden');
    return true;
  }
  if (!placeBtn()) {          // some tools build their buttons a moment later
    const mo = new MutationObserver(() => { if (placeBtn()) mo.disconnect(); });
    mo.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => mo.disconnect(), 8000);
  }
  const out = box.querySelector('#scOut'), line = box.querySelector('#scLine');

  let expr = '', justDone = false;
  const show = () => { out.textContent = expr || '0'; out.scrollLeft = out.scrollWidth; };
  const fmt = (v) => { if (!isFinite(v)) return 'Error'; const r = Math.round(v * 1e10) / 1e10; return String(r); };
  function evaluate(s) {
    // only digits, . and + - × ÷ ; × and ÷ before + and −
    const t = s.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
    if (!/^[-0-9.*/+^ ]+$/.test(t)) return NaN;
    const toks = t.match(/(\d*\.?\d+|\d+\.|[-+*/^])/g) || [];
    const nums = [], ops = []; let sign = 1, expectNum = true;
    for (const k of toks) {
      if (expectNum) { if (k === '-') { sign = -sign; continue; } if (k === '+') continue; const v = parseFloat(k); if (isNaN(v)) return NaN; nums.push(sign * v); sign = 1; expectNum = false; }
      else { ops.push(k); expectNum = true; }
    }
    if (expectNum && ops.length) ops.pop();
    for (let i = ops.length - 1; i >= 0; i--) if (ops[i] === '^') { nums.splice(i, 2, Math.pow(nums[i], nums[i + 1])); ops.splice(i, 1); }   // powers first, right to left
    const n2 = [nums[0]], o2 = [];
    for (let i = 0; i < ops.length; i++) {
      const o = ops[i], v = nums[i + 1];
      if (o === '*') n2[n2.length - 1] *= v; else if (o === '/') n2[n2.length - 1] /= v; else { o2.push(o); n2.push(v); }
    }
    let r = n2[0]; o2.forEach((o, i) => { r = o === '+' ? r + n2[i + 1] : r - n2[i + 1]; });
    return r;
  }
  let used = false;
  function press(k) {
    used = true;
    if (k === 'xʸ') k = '^';
    const isOp = '÷×−+^'.includes(k);
    if (k === 'x²' || k === 'x³' || k === '√') {          // act on the number on the screen now
      if (expr === 'Error') return;
      const m = expr.match(/(^|[÷×+^−])(−?)(\d*\.?\d+|\d+\.)$/) || (expr === '' ? ['0', '', '', '0'] : null);
      if (!m) return;
      const sign = m[2] ? -1 : 1, v = sign * parseFloat(m[3]), r = k === 'x²' ? v * v : k === 'x³' ? v * v * v : v < 0 ? NaN : Math.sqrt(v);
      const shown = (m[2] ? '(−' + m[3] + ')' : m[3]);
      line.textContent = k === '√' ? '√' + shown + ' = ' + (isNaN(r) ? 'Error' : fmt(r)) : shown + (k === 'x²' ? '²' : '³') + ' = ' + fmt(r);
      if (isNaN(r)) { expr = 'Error'; justDone = true; show(); return; }
      const keep = expr.slice(0, expr.length - (m[2].length + m[3].length));
      expr = keep + (r < 0 ? '−' + fmt(-r) : fmt(r));
      justDone = keep === ''; show(); return;
    }
    if (k === 'C') { expr = ''; line.textContent = ''; justDone = false; }
    else if (k === '⌫') { expr = justDone ? '' : expr.slice(0, -1); justDone = false; }
    else if (k === '=') {
      if (!expr) return;
      const v = evaluate(expr); line.textContent = expr + ' ='; expr = isNaN(v) ? 'Error' : fmt(v); justDone = true;
    } else if (k === 'Copy') {
      const t = out.textContent; try { navigator.clipboard.writeText(t); } catch (e) { }
      line.textContent = 'Copied ' + t; return;
    } else if (k === '±') {
      const m = expr.match(/(−?)(\d*\.?\d*)$/);
      if (m && m[2]) expr = expr.slice(0, expr.length - m[0].length) + (m[1] ? '' : '−') + m[2];
      justDone = false;
    } else {
      if (expr === 'Error') expr = '';
      if (justDone && !isOp) expr = '';
      justDone = false;
      if (isOp) { if (!expr && k !== '−') return; if ('÷×−+^'.includes(expr.slice(-1))) expr = expr.slice(0, -1); }
      if (k === '.') { const last = expr.split(/[÷×−+^]/).pop(); if (last.includes('.')) return; if (!last) expr += '0'; }
      expr += k;
    }
    show();
  }
  box.querySelector('#scKeys').addEventListener('click', (e) => { const k = e.target.closest('button'); if (k) { press(k.dataset.k); box.focus({ preventScroll: true }); } });
  box.addEventListener('keydown', (e) => {
    const map = { '^': 'xʸ', 'r': '√', 'R': '√', '*': '×', 'x': '×', 'X': '×', '/': '÷', '-': '−', '+': '+', 'Enter': '=', '=': '=', 'Backspace': '⌫', 'Escape': 'C', 'Delete': 'C', '.': '.', ',': '.' };
    const k = /^[0-9]$/.test(e.key) ? e.key : map[e.key];
    if (k) { e.preventDefault(); e.stopPropagation(); press(k); }
  });
  function setOpen(o) {
    box.hidden = !o; btn.classList.toggle('on', o); btn.setAttribute('aria-pressed', String(o)); store.set('siteCalcOpen', o ? '1' : '0');
    if (o && btn.classList.contains('inl') && !store.get('siteCalcPos')) {     // open beside the button, on screen
      const r = btn.getBoundingClientRect(), bw = box.offsetWidth, bh = box.offsetHeight;
      // the right-hand side, just above the buttons: keeps the answer boxes and Check button clear
      const ck = document.getElementById('check'), top = Math.min(r.top, ck ? ck.getBoundingClientRect().top : r.top);
      let x = innerWidth - bw - 16, y = top - bh - 12;
      y = Math.max(8, Math.min(innerHeight - bh - 8, y));
      Object.assign(box.style, { left: x + 'px', top: y + 'px', right: 'auto', bottom: 'auto' });
    }
    if (o) {
      const r = box.getBoundingClientRect();     // keep it on screen (a saved spot may be off a smaller screen)
      if (box.style.left && (r.right > innerWidth || r.bottom > innerHeight || r.left < 0 || r.top < 0)) Object.assign(box.style, { left: '', top: '', right: '12px', bottom: '62px' });
      box.focus({ preventScroll: true });
    }
  }
  btn.addEventListener('click', () => setOpen(box.hidden));
  box.querySelector('#scHead button').addEventListener('click', () => setOpen(false));
  // drag by the header
  const head = box.querySelector('#scHead');
  let drag = null;
  head.addEventListener('pointerdown', (e) => { if (e.target.tagName === 'BUTTON') return; const r = box.getBoundingClientRect(); drag = { dx: e.clientX - r.left, dy: e.clientY - r.top }; head.setPointerCapture(e.pointerId); });
  head.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const x = Math.max(0, Math.min(innerWidth - box.offsetWidth, e.clientX - drag.dx)), y = Math.max(0, Math.min(innerHeight - box.offsetHeight, e.clientY - drag.dy));
    Object.assign(box.style, { left: x + 'px', top: y + 'px', right: 'auto', bottom: 'auto' });
  });
  head.addEventListener('pointerup', () => { if (drag) store.set('siteCalcPos', box.style.left + ',' + box.style.top); drag = null; });
  const pos = (store.get('siteCalcPos') || '').split(',');
  if (pos.length === 2 && pos[0]) Object.assign(box.style, { left: pos[0], top: pos[1], right: 'auto', bottom: 'auto' });
  if (store.get('siteCalcOpen') === '1') setOpen(true);
  window.SITE_CALC = { press, evaluate, open: setOpen, get used() { return used; }, takeUsed() { const u = used; used = false; return u; } };   // for testing
})();
