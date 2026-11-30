// ==========================================================
//  MEASUREMENT LAB / MATH LAB - QUESTION TABS - V2
//  V2: clicking a question keeps the page where it is, so the picture never jumps
//  partly off the top of the screen (focus or a taller answer row could scroll it).
//  Rory's ask: a row "QUESTIONS 1 2 3 … 10" above the task line, so a
//  student can see every question in the round and do them in any order.
//  Same look and behaviour as the area & volume page (V10/V11):
//   finished: green "n ✓" (1 point), yellow "n ½", red "n ✗";
//   started but not finished: dashed border; current: yellow ring.
//  Tap a question to go to it. A finished question opens read-only
//  ("Done: 1 point…"); it can't be marked again. Next goes to the next
//  unfinished question (wrapping round); the round ends only when all
//  are done. Works with the old "objectSel" drop-down: the drop-down is
//  kept (hidden, still works for tests) and the bar follows it: hidden
//  whenever the drop-down is hidden (Teach mode, vocabulary test).
//  Use: const QT = QTabs.attach({
//         items: () => array, cur: () => index, go: i => {},   // go defaults to the drop-down's change event
//         select: el,        // optional: the old drop-down (hidden, bar follows its hidden classes)
//         before: el, box: el,   // where the bar goes (before `before`), or an existing box
//         next: el,          // optional: the Next button (disabled when nothing is left)
//         feedback: el,      // optional: gets "Done: …" when a finished question is opened
//         answer: el,        // optional: read-only while a finished question is open
//         keypad: el,        // optional: keys do nothing on a finished question
//         reviewing: () => bool, ended: () => bool,   // no "Done" message during the results review / after the round
//         name: it => text, yours: it => text });
//       QT.paint(), QT.nextOpen() (-1 when all done), QT.el, QT.destroy()
//  Items are finished when it.done is true or it.state is not 'todo'.
// ==========================================================
(function () {
const css = `
.qtabs{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 8px;align-items:center}
.qtabs[hidden]{display:none!important}
.qtabs::before{content:'Questions';font-size:.75rem;color:var(--muted,#5a6b78);text-transform:uppercase;letter-spacing:.04em;margin-right:4px}
.qtabs button{min-width:36px;min-height:34px;padding:2px 8px;border-radius:8px;border:1px solid #b4c4d0;background:#fff;font:inherit;font-weight:700;cursor:pointer;color:#1b2a35}
.qtabs button.cur{outline:3px solid #f5b301;outline-offset:1px}
.qtabs button.ok{background:#dcfce7;border-color:#16a34a;color:#14532d}
.qtabs button.half{background:#fef9c3;border-color:#ca8a04;color:#713f12}
.qtabs button.no{background:#fee2e2;border-color:#dc2626;color:#7f1d1d}
.qtabs button.tried{border-style:dashed;border-width:2px}
.qtSel{position:absolute!important;width:1px!important;height:1px!important;min-width:0!important;min-height:0!important;overflow:hidden!important;clip:rect(0 0 0 0);clip-path:inset(50%);opacity:0;margin:0!important;padding:0!important;border:0!important}
@media (max-width:640px){.qtabs{gap:4px}.qtabs button{min-width:34px;padding:2px 6px}}`;
const st = document.createElement('style'); st.textContent = css; document.head.append(st);
const esc = s => String(s).replace(/<[^>]*>/g, '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isDone = it => !!it && (it.done === true || (it.state !== undefined && it.state !== 'todo'));
const started = it => !!it && !!(it.tries || it.hinted || it.shown || it.started);
const ptsTxt = p => p === 1 ? '1 point' : p === 0.5 ? '½ point' : '0 points';
const HIDE = /(^|\s)(hidden|vocabHidden|tmHidden)(\s|$)/;

function doneMsg(it, yours) {
  const how = it.hinted ? ' (hint used)' : it.shown ? ' (reading shown)' : it.points === 0.5 ? ' (second try)' : '';
  const y = yours ? ` Your answer: ${String(yours).replace('±', ' ± ')}.` : '';
  return `Done: ${ptsTxt(it.points || 0)}${how}.${y} The right answer is shown. This question can't be marked again.`;
}

function attach(o) {
  const sel = o.select || null;
  let box = o.box;
  if (!box) {
    box = document.createElement('div');
    const at = o.before || (sel && sel.parentElement && sel) || null;
    if (at && at.parentElement) at.parentElement.insertBefore(box, at); else document.body.append(box);
  }
  box.classList.add('qtabs'); box.setAttribute('role', 'group');
  if (!box.getAttribute('aria-label')) box.setAttribute('aria-label', 'Questions: pick any one');
  if (sel) { sel.classList.add('qtSel'); sel.setAttribute('aria-hidden', 'true'); sel.tabIndex = -1; }
  const items = () => (o.items && o.items()) || [];
  const curI = () => (o.cur ? o.cur() : 0);
  const go = o.go || (i => { if (!sel) return; sel.value = String(i); sel.dispatchEvent(new Event('change', { bubbles: true })); });
  function nextOpen() { const a = items(), n = a.length, c = curI(); for (let k = 1; k <= n; k++) { const i = (c + k) % n; if (!isDone(a[i])) return i; } return -1; }
  let lastHtml = '', lastCur = null, lastItems = null;
  function paint() {
    const a = items(), c = curI();
    box.hidden = !a.length || !!(sel && HIDE.test(sel.className)) || !!(o.hidden && o.hidden());
    const html = a.map((it, i) => {
      const d = isDone(it), p = it.points || 0;
      const cls = d ? (p === 1 ? 'ok' : p === 0.5 ? 'half' : 'no') : started(it) ? 'tried' : '';
      const stt = d ? (p === 1 ? 'right' : p === 0.5 ? 'right on the second try' : it.hinted ? 'done with a hint' : it.shown ? 'done with the reading shown' : 'not right') : started(it) ? 'started' : 'not done yet';
      const nm = o.name ? o.name(it) : (it.name || '');
      return `<button type="button" data-q="${i}" class="${cls}${i === c ? ' cur' : ''}" title="Question ${i + 1}${nm ? ': ' + esc(nm) : ''} (${stt})" aria-label="Question ${i + 1}, ${stt}"${i === c ? ' aria-current="true"' : ''}>${i + 1}${d ? (p === 1 ? ' ✓' : p === 0.5 ? ' ½' : ' ✗') : ''}</button>`;
    }).join('');
    if (html !== lastHtml) { const hadFocus = box.contains(document.activeElement); box.innerHTML = html; lastHtml = html;
      if (hadFocus) { const b = box.querySelector('.cur'); if (b) b.focus({ preventScroll: true }); } }
    const it = a[c], d = isDone(it);
    if (o.answer) o.answer.readOnly = d;
    if (o.next && d && nextOpen() < 0) o.next.disabled = true;   // nothing left to do: the round has ended (no second results banner)
    const moved = c !== lastCur || a !== lastItems; lastCur = c; lastItems = a;
    if (moved && d && o.feedback && !(o.reviewing && o.reviewing()) && !(o.ended && o.ended())) {
      o.feedback.textContent = doneMsg(it, o.yours ? o.yours(it) : it.lastRaw);
      o.feedback.className = it.points ? 'good' : 'bad';
    }
  }
  box.addEventListener('click', e => { const b = e.target.closest('button[data-q]'); if (!b || !box.contains(b)) return;
    const x0 = window.scrollX, y0 = window.scrollY;
    go(+b.dataset.q); paint();
    const keep = () => { if (Math.abs(window.scrollY - y0) > 1) window.scrollTo(x0, y0); };   // V2: the view stays put
    keep(); requestAnimationFrame(keep); setTimeout(keep, 80); });
  // repaint after anything that may change a question (Check, Hint, Next, Enter, a choice) without each page calling paint()
  let queued = false;
  const later = () => { if (queued) return; queued = true; setTimeout(() => { queued = false; paint(); }, 0); };
  const onKey = e => { if (e.key === 'Enter' || /^[1-5]$/.test(e.key)) later(); };
  document.addEventListener('click', later, true);
  document.addEventListener('keyup', onKey, true);
  const mo = sel ? new MutationObserver(() => { paint(); later(); }) : null;
  if (mo) mo.observe(sel, { childList: true, attributes: true, attributeFilter: ['class'] });
  if (o.keypad) o.keypad.addEventListener('click', e => { if (isDone(items()[curI()])) { e.stopPropagation(); e.preventDefault(); } }, true);
  paint();
  function destroy() { document.removeEventListener('click', later, true); document.removeEventListener('keyup', onKey, true); if (mo) mo.disconnect(); box.remove(); }
  return { el: box, paint, nextOpen, destroy, doneMsg: it => doneMsg(it, o.yours ? o.yours(it) : it.lastRaw) };
}

window.QTabs = { attach, isDone, doneMsg };
})();
