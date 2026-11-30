// ==========================================================
//  MEASUREMENT LAB - RESULTS BANNER + REVIEW - V2
//  V2: optional wording for rounds that are not readings (vocabulary test):
//  itemWord ('question'), perfect (all-right text), why(it), note.
//  At the end of a round (Practice or Test) a big banner shows the
//  score, the percentage and how it was earned, with buttons:
//  "Review the ones I missed", "Take the test again" (or "New round"),
//  plus anything else the page adds (certificate, next level).
//  Review steps through every object that scored less than 1 point.
//  For each one it shows the student's answer and the right answer, and
//  the tool shows the reading on the device (highlighted lines, zoomed to
//  where it is read; tools that can also mark where the student's answer
//  would be on the device do that too). Reviewing never changes the score.
//  Use: MLabResults({ summary, items, title, again, againLabel,
//         right(it) -> "19 mL", unit(it) -> "mL",
//         open(i) -> show object i (finished state, reading shown),
//         show() -> zoom to the reading, onReview(on) -> optional })
// ==========================================================
(function () {
const css = `
.resBanner{border:3px solid #5b4b9a;border-radius:16px;background:linear-gradient(180deg,#f6f3fe,#fff);padding:14px 16px;margin:8px 0;box-shadow:0 6px 24px rgba(59,45,122,.18)}
.resBanner.good{border-color:#16a34a;background:linear-gradient(180deg,#ecfdf3,#fff)}
.resBanner .rT{font-size:1.15rem;font-weight:700;color:#3b2d7a;margin:0}
.resBanner.good .rT{color:#14532d}
.resBanner .rBig{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;margin:4px 0 2px}
.resBanner .rScore{font-size:3.2rem;font-weight:800;line-height:1.05;color:#1b2a35}
.resBanner .rPct{font-size:1.6rem;font-weight:700;color:#5b4b9a}
.resBanner.good .rPct{color:#15803d}
.resBanner .rLine{color:#334;font-size:.98rem;margin:2px 0 8px}
.resBanner .rBtns{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.resBanner button{font-size:1rem;min-height:42px;padding:6px 14px}
.resBanner .rRev{background:#c2410c;border-color:#9a3412;color:#fff;font-weight:700}
.resBanner .rRev:hover{background:#9a3412}
#resReview{border:3px solid #c2410c;border-radius:14px;background:#fff7ed;padding:10px 12px;margin:0 0 8px}
#resReview .rvT{font-weight:700;color:#9a3412;font-size:1.05rem}
#resReview .rvA{display:flex;flex-wrap:wrap;gap:10px 22px;margin:6px 0;font-size:1.05rem}
#resReview .yours{color:#b91c1c;font-weight:700}
#resReview .right{color:#15803d;font-weight:800}
#resReview .rvB{display:flex;flex-wrap:wrap;gap:8px}
#resReview .rvNote{font-size:.85rem;color:#7c2d12;margin-top:4px}
@media (max-width:640px){.resBanner .rScore{font-size:2.4rem}.resBanner .rPct{font-size:1.25rem}}`;
const st = document.createElement('style'); st.textContent = css; document.head.append(st);
const pts = n => (Math.round(n * 2) / 2).toString().replace('.5', '½').replace(/^0½$/, '½');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

window.MLabResults = function (o) {
  const items = o.items, el = o.summary;
  const score = items.reduce((a, it) => a + (it.points || 0), 0), total = items.length;
  const first = items.filter(it => it.points === 1).length, half = items.filter(it => it.points === 0.5).length;
  const helped = items.filter(it => it.hinted || it.shown).length, wrong = items.filter(it => !it.points && !it.hinted && !it.shown).length;
  const missed = items.map((it, i) => i).filter(i => (items[i].points || 0) < 1);
  const pct = Math.round(score / total * 100);
  const bits = [`${first} right first try`];
  if (half) bits.push(`${half} on the second try (½ each)`);
  if (wrong) bits.push(`${wrong} wrong`);
  if (helped) bits.push(`${helped} with a hint or Show reading (0 each)`);
  el.innerHTML = `<div class="resBanner${pct >= 80 ? ' good' : ''}" role="status">
    <p class="rT">${esc(o.title)} complete</p>
    <div class="rBig"><span class="rScore">${pts(score)} / ${total}</span><span class="rPct">${pct}%</span></div>
    <p class="rLine">${bits.join(' · ')}.</p>
    <div class="rBtns">${missed.length ? `<button type="button" class="rRev">Review the ${missed.length === 1 ? 'one' : missed.length} I missed</button>` : `<b style="color:#15803d">${esc(o.perfect || 'Every object right on the first try!')}</b>`}
      <button type="button" class="primary rAgain">${esc(o.againLabel || 'New round (new sizes)')}</button></div>
  </div>`;
  el.classList.remove('hidden');
  const box = el.querySelector('.resBanner'), btns = el.querySelector('.rBtns');
  el.querySelector('.rAgain').onclick = () => { stop(); o.again(); };
  // buttons the page adds to the summary later (certificate, next level) go into the banner's row
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1 && n !== box && !box.contains(n)) btns.append(n); }))).observe(el, { childList: true });
  if (missed.length) el.querySelector('.rRev').onclick = () => review(0);
  setTimeout(() => { try { box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {} }, 30);

  // ---------- review ----------
  let bar = null, k = 0;
  function stop() { if (bar) { bar.remove(); bar = null; } if (o.onReview) o.onReview(false); }
  function review(j) {
    k = j; const i = missed[k], it = items[i];
    if (o.onReview) o.onReview(true, it);
    o.open(i);
    if (!bar) { bar = document.createElement('div'); bar.id = 'resReview'; const card = el.closest('.card') || el.parentElement; card.prepend(bar); }
    const why = o.why ? o.why(it) : it.hinted ? 'You used a hint (0 points).' : it.shown ? 'Show reading was on (0 points).' : it.points === 0.5 ? 'Right on the second try (½ point).' : 'Not right after two tries (0 points).';
    const ans = it.wrongRaw || it.lastRaw, yours = ans ? `${esc(String(ans).replace('±', ' ± '))} ${esc(o.unit(it) || '')}` : '—';
    bar.innerHTML = `<div class="rvT">Review ${k + 1} of ${missed.length}: ${esc(o.itemWord || 'object')} ${i + 1}, ${esc(it.name)}</div>
      <div class="rvA"><span>Your answer: <span class="yours">${yours}</span></span><span>Right answer: <span class="right">${esc(o.right(it))}</span></span></div>
      <div class="rvNote">${why} Reviewing does not change your score. ${o.note ? o.note : o.marks ? 'On the tool the right reading is highlighted, and the <b style="color:#b91c1c">red dashed line</b> shows where your answer would be.' : 'The tool shows where the right reading is.'}</div>
      <div class="rvB"><button type="button" class="rvP"${k ? '' : ' disabled'}>◀ Previous</button><button type="button" class="rvN"${k < missed.length - 1 ? '' : ' disabled'}>Next ▶</button>
      <button type="button" class="rvS">Show me on the tool</button><button type="button" class="primary rvX">Back to my score</button></div>`;
    bar.querySelector('.rvP').onclick = () => review(k - 1);
    bar.querySelector('.rvN').onclick = () => review(k + 1);
    bar.querySelector('.rvS').onclick = () => o.show();
    bar.querySelector('.rvX').onclick = () => { stop(); box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
    setTimeout(() => { o.show(); try { (el.closest('main') || document.body).querySelector('.stagewrap, svg')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }, 30);
  }
  return { review, stop };
};
})();
