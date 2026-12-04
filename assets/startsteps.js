// LESSON SITE - START STEPS - V3  (script #2, Dec 4 2026; V3: the arrow stays lined up with its button when the note is pushed in from a screen edge; V2: buttons low on the screen get the note ABOVE them (▼), so it doesn't cover the speed box in the middle)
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
    '#rulesCard', '#checkCard', '#doneCard', '#mistCard', '#mlistCard', '#qCard', '#crashCard', '#rollCard'];

  var CSS =
    '#ssHint{position:fixed;z-index:28;display:none;align-items:center;gap:6px;pointer-events:none;max-width:min(320px,calc(100vw - 20px))}' +
    '#ssHint.show{display:flex}#ssHint.down{flex-direction:column}#ssHint.up{flex-direction:column-reverse}#ssHint.right{flex-direction:row-reverse}' +
    '#ssHint .ar{font:900 40px/1 system-ui,sans-serif;color:#ffd84a;text-shadow:0 0 8px #000,0 0 3px #000;animation:ssBlink .7s steps(1) infinite}' +
    '#ssHint .tx{background:rgba(14,24,40,.95);border:2px solid #ffd84a;color:#fff;border-radius:10px;padding:6px 10px;font:800 13px/1.3 system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.6)}' +
    '#ssHint .tx b{color:#5ee36b}#ssHint .tx small{display:block;color:#ffd84a;font-size:11px;font-weight:800;margin-bottom:2px}' +
    '@keyframes ssBlink{50%{opacity:.15}}' +
    '.ssPulse{animation:ssRing .7s ease-in-out infinite alternate!important}@keyframes ssRing{from{box-shadow:0 0 0 0 #ffd84a}to{box-shadow:0 0 0 8px rgba(255,216,74,.45)}}' +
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
  function blocked() {
    for (var i = 0; i < blockers.length; i++) { try { if (blockers[i]()) return true; } catch (e) {} }
    for (var j = 0; j < OVERLAYS.length; j++) {
      var list = document.querySelectorAll(OVERLAYS[j]);
      for (var k = 0; k < list.length; k++) if (visible(list[k])) return true;
    }
    return false;
  }
  function need(st) { try { return !!st.need(); } catch (e) { return false; } }
  function target(st) { var e = typeof st.el === 'function' ? st.el() : document.querySelector(st.el); return e || null; }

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
    var all = (zeroStep && zeroInRun ? [zeroStep] : []).concat(simSteps); idx = all.indexOf(cur);
    var el = target(cur);
    if (blocked() || !visible(el)) return hide();
    show(cur, el, idx + 1, all.length);
  }
  function hide() {
    if (!els) return; els.hint.classList.remove('show');
    if (els.target) { els.target.classList.remove('ssPulse'); els.target = null; } shownId = null;
  }
  function show(st, el, k, total) {
    var h = els.hint;
    if (shownId !== st.id) {
      els.tx.innerHTML = (total > 1 ? '<small>Step ' + k + ' of ' + total + '</small>' : '') + (typeof st.text === 'function' ? st.text() : st.text);
      shownId = st.id;
    }
    if (els.target !== el) { if (els.target) els.target.classList.remove('ssPulse'); el.classList.add('ssPulse'); els.target = el; }
    h.classList.add('show');
    var r = el.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    h.classList.remove('down', 'right', 'up'); h.style.transform = '';
    var hw = h.offsetWidth, hh = h.offsetHeight, x, y;
    if (r.top < H * 0.22) {                         // button in the top bar: arrow under it, pointing up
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
    (cfg.steps || []).forEach(function (s, i) { if (!s.id) s.id = 'sim' + simSteps.length + '_' + i; simSteps.push(s); });
    if (cfg.blocked) blockers.push(cfg.blocked);
    live = false; ready();
  }
  function ready() { if (document.body) build(); else document.addEventListener('DOMContentLoaded', build); }

  window.StartSteps = {
    version: 1,
    setZero: function (st) { zeroStep = st; st.id = st.id || 'zero'; ready(); },
    add: addCfg,
    rearm: function () { live = false; tick(); },
    state: function () { return { live: live, shown: shownId, steps: simSteps.map(function (s) { return s.id; }) }; },
    tick: tick
  };
  var q = window.StartStepsQ || [];
  window.StartStepsQ = { push: addCfg };
  q.forEach(addCfg);
})();
