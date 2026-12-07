// LESSON SITE - START STEPS - V10  (script #2, Dec 7 2026; V10: a config with noOverlays: true is not hidden by the page's own always-open .card boxes (Measurement Lab training); V9: a button scrolled out of sight (page or a scrolling panel, e.g. the CNC panel on a phone) gets a flashing note at that edge: "Scroll down ▼", so students see the hint and learn to scroll; V8: a step with count: false (a fix-up step like RESET after a broken tool) is left out of the "Step k of N" numbering; V7: arrowOnly: true shows just the flashing arrow (for a target that already says what to do); V6: a step with next: true shows a Next › button in its note, so a student happy with the setting as it is can move on without changing it; V5: a wide target (full-width menu) gets its note under or over it instead of beside it, so the note never covers what it points at; at: 'below' / 'above' also allowed; V4 Dec 4 2026: V4: a step may name its KEY (laptops: shown when its button isn't on screen), a step may point into a card (over: true), the steps work on any simulator page (load this file directly if the page has no phonedrive.js); V3: the arrow stays lined up with its button when the note is pushed in from a screen edge; V2: buttons low on the screen get the note ABOVE them (▼), so it doesn't cover the speed box in the middle)
// =====================================================================================
// Rory (Dec 4 2026, motocross): "There's no yellow arrow pointing to the 0 button with a note telling the person to
// calibrate their phone. It's obvious to me, but not to somebody that's not me. As soon as they touch that, it goes
// away... You could also have yellow arrows going to each of the other things that need to happen before the bike is
// live (kill switch, then the start button). A sequence of orders... once it's going, you could just not have them."
//
// One flashing yellow arrow + note at a time, pointing at the next thing to do before the vehicle is live.
// Loaded automatically by /assets/phonedrive.js (every Driving vehicle). /assets/phonedrive.js adds the "0" step itself.
//
// A simulator adds its own steps (works before or after this file loads):
//   (window.StartStepsQ = window.StartStepsQ || []).push({ steps: [
//      { id: 'kill',  el: '#killT',  text: 'Flip the <b>KILL</b> switch to <b>RUN</b>.', need: () => P.kill !== 'run' },
//      { id: 'start', el: '#startT', text: 'Tap <b>START</b> to start the engine.',     need: () => !P.engine } ],
//      blocked: () => false });     // optional: true while a menu / card of yours is open
//
// V4 (Rory, Dec 4 2026): "I think the yellow arrow is a good thing for anything that needs to be done before you start
// seeing something happening... make it a script, that a little yellow arrow will point to what needs to be pressed in
// the order that it needs to be pressed for the simulators to start."  Every simulator registers its steps here.
// Extra step fields (all optional, older steps work as before):
//   key:  'Press <b>K</b>: kill switch to <b>RUN</b>.'  (text or function) shown as a note at the top of the screen
//         when the step's button isn't on screen and the device has a mouse / keyboard (laptops). No arrow.
//   keyEl: '#eng'  (optional) something always on screen on a laptop (a dash light...) for the key note's arrow to point at.
//   at: 'left' | 'right'  put the note beside the button (for a column of buttons like a gear shifter)
//   over: true   the button sits inside one of the sim's own cards (e.g. a checklist card): don't hide behind cards.
// Pages without /assets/phonedrive.js load it directly:  <script src="/assets/startsteps.js?v=4"></script>
//
// Rules:
//  - Steps run in order (the "0" step is always first). The arrow points at the FIRST step still needed.
//  - If that step's button isn't on screen (laptop with no phone buttons, portrait phone...), no arrow shows.
//  - Once every step is done at the same time, the vehicle is live and the arrows stop.
//    They come back only if the FIRST vehicle step is needed again (e.g. kill switch OFF, seatbelt off, engine off),
//    or if the "0" step is needed again (turn-to-steer switched back on).
//  - Nothing shows while a card, menu, settings panel or the "turn your phone sideways" screen is open.
// =====================================================================================
(function () {
  'use strict';
  if (window.StartSteps) return;
  var zeroStep = null, simSteps = [], blockers = [], live = false, zeroInRun = false, timer = null, els = null, shownId = null;
  var OVERLAYS = ['.over', '.card', '#startMenu', '#menu', '#doneMenu', '#pauseCard', '#setPanel', '#rotate', '#pdNote', '#startCard',
    '#rulesCard', '#checkCard', '#doneCard', '#mistCard', '#mlistCard', '#qCard', '#crashCard', '#rollCard',
    '#rrOv', '#scen', '#mlist', '#fail', '#done'];   // V4: Road Ready's route overview and cards

  var CSS =
    '#ssHint{position:fixed;z-index:28;display:none;align-items:center;gap:6px;pointer-events:none;max-width:min(320px,calc(100vw - 20px))}' +
    '#ssHint.show{display:flex}#ssHint.down{flex-direction:column}#ssHint.up{flex-direction:column-reverse}#ssHint.right{flex-direction:row-reverse}' +
    '#ssHint .ar{font:900 40px/1 system-ui,sans-serif;color:#ffd84a;text-shadow:0 0 8px #000,0 0 3px #000;animation:ssBlink .7s steps(1) infinite}' +
    '#ssHint .tx{background:rgba(14,24,40,.95);border:2px solid #ffd84a;color:#fff;border-radius:10px;padding:6px 10px;font:800 13px/1.3 system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.6)}' +
    '#ssHint.key{left:50%!important;top:26%!important;transform:translateX(-50%)}#ssHint.key .ar{font-size:26px}#ssHint.over{z-index:200}' +
    '#ssHint .tx b{color:#5ee36b}#ssHint .tx kbd{display:inline-block;min-width:18px;padding:0 5px;border:1px solid #ffd84a;border-radius:4px;background:#22314a;color:#ffd84a;font:800 12px/1.5 system-ui,sans-serif;text-align:center}#ssHint .tx small{display:block;color:#ffd84a;font-size:11px;font-weight:800;margin-bottom:2px}' +
    '@keyframes ssBlink{50%{opacity:.15}}' +
    '#ssHint.ao .tx{display:none}#ssHint.ao .ar{font-size:48px}' +
    '#ssHint .ssNext{pointer-events:auto;min-height:36px;padding:4px 16px;border-radius:999px;border:2px solid #ffd84a;background:#ffd84a;color:#111;font:800 14px system-ui,sans-serif;cursor:pointer}' +
    '.ssPulse{animation:ssRing .7s ease-in-out infinite alternate!important}@keyframes ssRing{from{box-shadow:0 0 0 0 #ffd84a}to{box-shadow:0 0 0 8px rgba(255,216,74,.45)}}' +
    '#ssHint.scroll .tx{border-style:dashed}#ssHint.scroll .ar{font-size:44px}' +
    'body.vocabOn #ssHint{display:none!important}';

  function build() {
    if (els) return;
    var s = document.createElement('style'); s.id = 'ssCss'; s.textContent = CSS; document.head.appendChild(s);
    var h = document.createElement('div'); h.id = 'ssHint';
    h.innerHTML = '<span class="ar">◀</span><span class="tx"></span>';
    document.body.appendChild(h);
    els = { hint: h, ar: h.querySelector('.ar'), tx: h.querySelector('.tx'), target: null };
    timer = setInterval(tick, 250);
    window.addEventListener('resize', tick);
  }
  function visible(el) {
    if (!el || el.hidden) return false;
    var cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false;
    var r = el.getBoundingClientRect(); return r.width > 2 && r.height > 2 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
  }
  // V9 (Rory, Dec 7 2026, CNC tutorial on his phone: "one of the yellow arrows was off the screen, so then there was nothing
  // showing ... have the arrow showing on the screen and then pointing that you have to go down to activate a button").
  // Which way the student has to scroll to reach a button that is drawn but out of sight: 'down' | 'up' | 'right' | 'left'
  // (null = in sight, or not drawn at all). Checks the screen and every scrolling box around the button.
  function offDir(el) {
    if (!el || el.hidden) return null;
    var cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return null;
    var r = el.getBoundingClientRect(); if (r.width <= 2 || r.height <= 2) return null;
    var box = { top: 0, bottom: innerHeight, left: 0, right: innerWidth }, clip = null;
    for (var a = el.parentElement; a && a !== document.body && a !== document.documentElement; a = a.parentElement) {
      var ac = getComputedStyle(a);
      if (ac.display === 'none') return null;
      if (/(auto|scroll|hidden)/.test(ac.overflowY + ac.overflowX)) { var ar = a.getBoundingClientRect();
        box = { top: Math.max(box.top, ar.top), bottom: Math.min(box.bottom, ar.bottom), left: Math.max(box.left, ar.left), right: Math.min(box.right, ar.right) }; clip = clip || a; }
    }
    var d = r.top + r.height / 2 > box.bottom - 2 ? 'down' : r.top + r.height / 2 < box.top + 2 ? 'up' :
            r.left + r.width / 2 > box.right - 2 ? 'right' : r.left + r.width / 2 < box.left + 2 ? 'left' : null;
    if (d) { box.top = Math.max(box.top, 0); box.bottom = Math.min(box.bottom, innerHeight); box.left = Math.max(box.left, 0); box.right = Math.min(box.right, innerWidth); }
    return d ? { dir: d, box: box } : null;
  }
  function blocked(st) {
    for (var i = 0; i < blockers.length; i++) { try { if (blockers[i]()) return true; } catch (e) {} }
    if (st && (st.over || st.noOv)) return false;   // V4: this step's button is inside a card; V10: noOverlays config
    for (var j = 0; j < OVERLAYS.length; j++) {
      var list = document.querySelectorAll(OVERLAYS[j]);
      for (var k = 0; k < list.length; k++) if (visible(list[k])) return true;
    }
    return false;
  }
  function need(st) { if (st.skipped) return false; try { return !!st.need(); } catch (e) { return false; } }
  function target(st) { if (!st.el) return null; var e = typeof st.el === 'function' ? st.el() : document.querySelector(st.el); return e || null; }
  var brought = {};
  function bring(st, el) {                  // V4: a button inside a card that is scrolled out of sight: scroll it in, once per step
    if (!st.over || !el || brought[st.id] === el) return;
    var r = el.getBoundingClientRect(); if (r.width < 2 || (r.top >= 0 && r.bottom <= innerHeight)) return;
    brought[st.id] = el; try { el.scrollIntoView({ block: 'nearest' }); } catch (e) {}
  }
  function keyOK() { try { return matchMedia('(any-pointer: fine)').matches || !matchMedia('(pointer: coarse)').matches; } catch (e) { return true; } }

  function tick() {
    if (!els) return;
    var zNeed = zeroStep && need(zeroStep); if (zNeed) zeroInRun = true;
    // re-arm: the first vehicle step is needed again (kill switch off, belt off, engine off ...)
    if (live && simSteps.length && need(simSteps[0])) live = false;
    var list = (zNeed ? [zeroStep] : []).concat(live ? [] : simSteps);
    var cur = null, n = 0, idx = 0;
    for (var i = 0; i < list.length; i++) if (need(list[i])) { n++; if (!cur) { cur = list[i]; } }
    if (!cur) { if (simSteps.length) live = true; zeroInRun = false; return hide(); }
    // number the step among all the steps in this run (done ones included) so students see their progress
    var all = (zeroStep && zeroInRun ? [zeroStep] : []).concat(simSteps.filter(function (o) { return o.count !== false || o === cur; })); idx = all.indexOf(cur);
    var el = target(cur);
    if (blocked(cur)) {                     // V4: a card is open: a later step that points INTO the card can still show
      for (var j = 0; j < list.length; j++) {
        var o = list[j]; if (!o.over || !need(o)) continue;
        var oe = target(o); bring(o, oe); if (!blocked(o) && visible(oe)) return show(o, oe, all.indexOf(o) + 1, all.length);
      }
      return hide();
    }
    bring(cur, el);
    var off = !visible(el) && offDir(el);
    if (off) return showScroll(cur, el, off, idx + 1, all.length);
    if (!visible(el)) {                     // V4: laptop, button not on screen: name the key
      if (!cur.key || !keyOK()) return hide();
      var ke = cur.keyEl ? target({ el: cur.keyEl }) : null;
      return visible(ke) ? show(cur, ke, idx + 1, all.length, true) : showKey(cur, idx + 1, all.length);
    }
    show(cur, el, idx + 1, all.length);
  }
  function hide() {
    if (!els) return; els.hint.classList.remove('show');
    if (els.target) { els.target.classList.remove('ssPulse'); els.target = null; } shownId = null;
  }
  function txt(v) { return typeof v === 'function' ? v() : v; }
  function showKey(st, k, total) {          // V4: no button to point at: a note at the top naming the key
    var h = els.hint, id = st.id + '#key'; h.classList.remove('scroll');
    if (els.target) { els.target.classList.remove('ssPulse'); els.target = null; }
    if (shownId !== id) { els.tx.innerHTML = (total > 1 ? '<small>Step ' + k + ' of ' + total + '</small>' : '') + txt(st.key); shownId = id; }
    h.classList.remove('down', 'right', 'up'); h.classList.add('key', 'show'); h.classList.toggle('over', !!st.over);
    els.ar.textContent = '⌨'; els.ar.style.transform = ''; h.style.left = ''; h.style.top = '';
  }
  function showScroll(st, el, off, k, total) {   // V9: the button is there but scrolled out of sight
    var h = els.hint, id = st.id + '#scroll' + off.dir, B = off.box;
    var words = { down: 'Scroll down ▼', up: 'Scroll up ▲', right: 'Scroll right ▶', left: 'Scroll left ◀' }[off.dir];
    if (els.target !== el) { if (els.target) els.target.classList.remove('ssPulse'); el.classList.add('ssPulse'); els.target = el; }
    if (shownId !== id) { els.tx.innerHTML = (total > 1 ? '<small>Step ' + k + ' of ' + total + '</small>' : '') + '<b>' + words + '</b> to find the next button.<br>' + txt(st.text); shownId = id; }
    h.classList.remove('key', 'down', 'up', 'right', 'ao'); h.classList.add('show', 'scroll'); h.classList.toggle('over', !!st.over);
    h.style.transform = ''; els.ar.style.transform = '';
    var hw, hh, x, y, W = innerWidth, H = innerHeight;
    if (off.dir === 'down') { h.classList.add('up'); els.ar.textContent = '▼'; hw = h.offsetWidth; hh = h.offsetHeight; x = (B.left + B.right) / 2 - hw / 2; y = B.bottom - hh - 6; }
    else if (off.dir === 'up') { h.classList.add('down'); els.ar.textContent = '▲'; hw = h.offsetWidth; hh = h.offsetHeight; x = (B.left + B.right) / 2 - hw / 2; y = B.top + 6; }
    else if (off.dir === 'right') { h.classList.add('right'); els.ar.textContent = '▶'; hw = h.offsetWidth; hh = h.offsetHeight; x = B.right - hw - 6; y = (B.top + B.bottom) / 2 - hh / 2; }
    else { els.ar.textContent = '◀'; hw = h.offsetWidth; hh = h.offsetHeight; x = B.left + 6; y = (B.top + B.bottom) / 2 - hh / 2; }
    x = Math.max(6, Math.min(W - hw - 6, x)); y = Math.max(40, Math.min(H - hh - 6, y));
    h.style.left = x + 'px'; h.style.top = y + 'px';
  }
  function show(st, el, k, total, keyMode) {
    var h = els.hint, id = st.id + (keyMode ? '#keyEl' : '');
    h.classList.remove('key', 'scroll'); h.classList.toggle('over', !!st.over); h.classList.toggle('ao', !!st.arrowOnly);
    if (shownId !== id) {
      els.tx.innerHTML = (total > 1 ? '<small>Step ' + k + ' of ' + total + '</small>' : '') + txt(keyMode ? st.key : st.text) +
        (st.next ? '<div style="text-align:right;margin-top:6px"><button type="button" class="ssNext">Next ›</button></div>' : '');
      var nb = els.tx.querySelector('.ssNext');      // V6: keep the setting as it is and go to the next step
      if (nb) nb.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); st.skipped = true; shownId = null; tick(); });
      shownId = id;
    }
    if (els.target !== el) { if (els.target) els.target.classList.remove('ssPulse'); el.classList.add('ssPulse'); els.target = el; }
    h.classList.add('show');
    var r = el.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    h.classList.remove('down', 'right', 'up'); h.style.transform = '';
    var hw = h.offsetWidth, hh = h.offsetHeight, x, y;
    var at = st.at || '';                           // V4: a step can choose: at: 'left' (note to the left, ▶) or 'right' (◀)
    if (at === 'left') {
      h.classList.add('right'); els.ar.textContent = '▶'; hw = h.offsetWidth; x = r.left - 6 - hw; y = r.top + r.height / 2 - hh / 2;
      // V7 (Dec 6, 2026, CNC sim): leftOf = a selector: sit left of that whole box (a side panel), not over its other buttons
      var lo = st.leftOf && document.querySelector(st.leftOf); if (lo) x = lo.getBoundingClientRect().left - 6 - hw;
    } else if (at === 'right') {
      els.ar.textContent = '◀'; x = r.right + 6; y = r.top + r.height / 2 - hh / 2;
    } else if (at === 'below' || (!at && r.width > W * 0.45 && r.top >= H * 0.22 && r.bottom + 4 + hh < H - 6)) {   // V5: wide box (a full-width menu): note UNDER it so it doesn't cover it
      h.classList.add('down'); els.ar.textContent = '▲';
      hw = h.offsetWidth; hh = h.offsetHeight;
      x = r.left + r.width / 2 - hw / 2; y = r.bottom + 4;
    } else if (at === 'above' || (!at && r.width > W * 0.45 && r.top - 4 - hh > 40)) {
      h.classList.add('up'); els.ar.textContent = '▼';
      hw = h.offsetWidth; hh = h.offsetHeight;
      x = r.left + r.width / 2 - hw / 2; y = r.top - 4 - hh;
    } else if (r.top < H * 0.22) {                         // button in the top bar: arrow under it, pointing up
      h.classList.add('down'); els.ar.textContent = '▲';
      hw = h.offsetWidth; hh = h.offsetHeight;
      x = r.left + r.width / 2 - hw / 2; y = r.bottom + 4;
    } else if (r.top > H * 0.45) {                  // low on the screen (phone buttons): note above it, arrow pointing down
      h.classList.add('up'); els.ar.textContent = '▼';
      hw = h.offsetWidth; hh = h.offsetHeight;
      x = r.left + r.width / 2 - hw / 2; y = r.top - 4 - hh;
    } else if (r.left + r.width / 2 < W / 2) {       // left half: arrow to the right of it, pointing left
      els.ar.textContent = '◀'; x = r.right + 6; y = r.top + r.height / 2 - hh / 2;
    } else {                                        // right half: arrow to the left of it, pointing right
      h.classList.add('right'); els.ar.textContent = '▶'; hw = h.offsetWidth; x = r.left - 6 - hw; y = r.top + r.height / 2 - hh / 2;
    }
    x = Math.max(6, Math.min(W - hw - 6, x)); y = Math.max(40, Math.min(H - hh - 6, y));
    h.style.left = x + 'px'; h.style.top = y + 'px';
    // V3 (Rory, Dec 4 2026: "the kill switch is highlighted, but the arrow is pointing to the start button"):
    // when the note is pushed in from a screen edge, slide the ARROW back so it stays right over / beside its button
    var ah = els.ar.offsetWidth, av = els.ar.offsetHeight, dx = 0, dy = 0;
    if (h.classList.contains('down') || h.classList.contains('up')) {
      dx = (r.left + r.width / 2) - (x + hw / 2); dx = Math.max(-(hw - ah) / 2, Math.min((hw - ah) / 2, dx));
    } else {
      dy = (r.top + r.height / 2) - (y + hh / 2); dy = Math.max(-(hh - av) / 2, Math.min((hh - av) / 2, dy));
    }
    els.ar.style.transform = (dx || dy) ? 'translate(' + Math.round(dx) + 'px,' + Math.round(dy) + 'px)' : '';
  }

  function addCfg(cfg) {
    if (!cfg) return;
    (cfg.steps || []).forEach(function (s, i) { if (!s.id) s.id = 'sim' + simSteps.length + '_' + i; if (cfg.noOverlays) s.noOv = true; simSteps.push(s); });
    if (cfg.blocked) blockers.push(cfg.blocked);
    live = false; ready();
  }
  function ready() { if (document.body) build(); else document.addEventListener('DOMContentLoaded', build); }

  window.StartSteps = {
    version: 10,
    setZero: function (st) { zeroStep = st; st.id = st.id || 'zero'; ready(); },
    add: addCfg,
    rearm: function () { live = false; tick(); },
    state: function () { return { live: live, shown: shownId, steps: simSteps.map(function (s) { return s.id; }) }; },
    // V4 for tests: where the arrow / note is now ({ id, key, x, y, target } or null)
    where: function () { if (!els || !els.hint.classList.contains('show')) return null; var r = els.hint.getBoundingClientRect(), a = els.ar.getBoundingClientRect();
      return { id: shownId, key: els.hint.classList.contains('key'), x: a.left + a.width / 2, y: a.top + a.height / 2, box: [r.left, r.top, r.right, r.bottom], target: els.target ? (els.target.id || els.target.textContent.trim().slice(0, 30)) : null }; },
    tick: tick
  };
  var q = window.StartStepsQ || [];
  window.StartStepsQ = { push: addCfg };
  q.forEach(addCfg);
})();
