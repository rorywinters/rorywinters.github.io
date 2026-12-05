// BALE READY - DECLUTTER - V1 (build bl10, Dec 4 2026)
// Rory (Dec 4 2026): "I love all the different views and the fact that you can zoom in and stuff like that. We should take
// a look at what we can get rid of off the screen so that it's not cluttering up the screen and you can have a better view."
// Rory (Dec 4 2026, phone): "the loader controller probably should be twice as big because my finger, and maybe a little bit
// higher because my finger keeps messing around with things ... And then return to centre would, of course, stop it from moving."
//
// Layout only (the physics and lessons stay in sim.js). Everything here works by adding body classes; the CSS is in index.html
// under "bl10 DECLUTTER" and only applies while body.dc is set, so if this file fails to load the old layout is still there.
//  - Top bar: WALK-AROUND, KEYS, RESET and SETTINGS move into a ⋯ MORE menu. LESSON, VIEW, BIRD, VOCAB stay. MISTAKES (0) hides until there is one.
//  - CLEAN VIEW button (key F): once the tractor is live (start-step arrows done) it hides the lesson box, dash, gauge, bale readout,
//    bird's-eye picture, points and LESSON / VOCAB / BIRD. Steering, throttle, joystick, clamp, belt / park / shuttle, Home, Share,
//    version, VIEW, the warnings, mistake tips and the start-step arrows stay. A gauge that pulses (a step needs level tines) still shows.
//  - Lesson box: full until the tractor is live and for 8 s after each new step, then one line. Tap it to open / close.
//  - Dash: a thin strip (speed, shuttle, belt / park only when they need fixing, tines, clamp when the loader is in use,
//    stability only when it is not OK). Tap it for the full dash.
//  - GRAPPLE ANGLE: the big gauge only while the loader is moving, near / holding a bale, or a step needs it; otherwise a small badge
//    (tap it to keep the big gauge).
//  - Bale distance readout: hidden while it only says "none ahead".
//  - Phone: loader joystick about twice as big and higher up, CLAMP set apart from it; the steering pad hides once TURN TO STEER is
//    zeroed (CLAUDE.md rule 20) except in the walk-around.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var B = document.body, KEY = 'baleReadyClean';
  B.classList.add('dc', 'dcDashC');

  // ---------- ⋯ MORE menu ----------
  var top = $('top');
  var more = document.createElement('button'); more.id = 'dcMoreBtn'; more.type = 'button'; more.title = 'More: walk-around, keys, reset, settings';
  more.innerHTML = '&#8943;<span class="lbl2"> MORE</span>';
  var clean = document.createElement('button'); clean.id = 'cleanBtn'; clean.type = 'button';
  clean.title = 'CLEAN VIEW: hide everything but the controls you need, for the biggest view (F)';
  top.insertBefore(clean, $('walkBtn')); top.insertBefore(more, $('walkBtn'));
  var panel = document.createElement('div'); panel.id = 'dcMore'; panel.hidden = true;
  ['walkBtn', 'keysBtn', 'resetBtn', 'setBtn'].forEach(function (id) { var b = $(id); if (b) panel.appendChild(b); });
  B.appendChild(panel);
  function placeMenu() { var r = more.getBoundingClientRect(); panel.style.top = Math.round(r.bottom + 4) + 'px'; panel.style.left = Math.round(Math.max(6, Math.min(innerWidth - panel.offsetWidth - 6, r.left))) + 'px'; }
  more.addEventListener('click', function (e) { e.stopPropagation(); panel.hidden = !panel.hidden; more.classList.toggle('on', !panel.hidden); if (!panel.hidden) placeMenu(); });
  panel.addEventListener('click', function () { setTimeout(function () { panel.hidden = true; more.classList.remove('on'); }, 0); });
  document.addEventListener('pointerdown', function (e) { if (!panel.hidden && !panel.contains(e.target) && e.target !== more && !more.contains(e.target)) { panel.hidden = true; more.classList.remove('on'); } });

  // ---------- CLEAN VIEW ----------
  var cleanOn = false; try { cleanOn = localStorage.getItem(KEY) === '1'; } catch (e) {}
  function paintClean() {
    B.classList.toggle('dcClean', cleanOn); clean.classList.toggle('on', cleanOn);
    clean.innerHTML = '<span class="long">CLEAN VIEW</span><span class="short">CLEAN</span> <b class="vs">' + (cleanOn ? 'ON' : 'OFF') + '</b><kbd>F</kbd>';
  }
  function toggleClean() {
    cleanOn = !cleanOn; paintClean(); try { localStorage.setItem(KEY, cleanOn ? '1' : '0'); } catch (e) {}
    var tch = B.classList.contains('touch');
    flash(cleanOn ? 'CLEAN VIEW ON: ' + (tch ? 'tap CLEAN' : 'press F (or CLEAN VIEW)') + ' to bring the boxes back' : 'CLEAN VIEW OFF');
  }
  clean.addEventListener('click', function (e) { e.stopPropagation(); toggleClean(); try { clean.blur(); } catch (x) {} });
  addEventListener('keydown', function (e) {
    if (e.code !== 'KeyF' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    toggleClean();
  });
  var flashT = 0;
  function flash(t) { var m = $('msg'); if (!m) return; m.textContent = t; m.hidden = false; clearTimeout(flashT); flashT = setTimeout(function () { m.hidden = true; }, 1800); }
  paintClean();

  // ---------- dash rows (tagged once; sim.js rewrites only the spans' text / class) ----------
  var dash = $('dash'), rows = dash ? [].slice.call(dash.children) : [];
  ['r0', 'r1', 'r2', 'r3', 'r4', 'rT', 'r6', 'r7'].forEach(function (c, i) { if (rows[i]) rows[i].classList.add(c); });
  var dashOpen = false;
  if (dash) dash.addEventListener('click', function () { dashOpen = !dashOpen; B.classList.toggle('dcDashC', !dashOpen); });

  // ---------- lesson box: one line, tap to open ----------
  var goal = $('goal'), goalPin = null, goalSeen = '', goalT = 0;
  if (goal) {
    goal.title = 'Tap to show / hide the hint';
    goal.addEventListener('click', function () { var open = B.classList.contains('dcGoalOpen'); goalPin = !open; });
  }

  // ---------- angle badge ----------
  var ag = $('angGauge'), badge = document.createElement('span'); badge.id = 'dcAng';
  if (ag) { ag.appendChild(badge); ag.addEventListener('click', function () { agPin = !agPin; }); }
  var agPin = false;

  // ---------- the tick ----------
  var last = null, moveT = -99;
  function now() { return performance.now() / 1000; }
  function tick() {
    var L = window.LOADER, s = null; try { s = L && L.state ? L.state() : null; } catch (e) {}
    var t = now();
    var SS = window.StartSteps, live = true;
    try { if (SS && SS.state) live = SS.state().live; } catch (e) {}
    B.classList.toggle('dcLive', !!(live && s && s.on && !s.done));
    // loader in use?
    if (s && last && (Math.abs(s.tine - last.tine) > 0.004 || Math.abs(s.curl - last.curl) > 0.15)) moveT = t;
    var br = $('brD'), brTxt = br ? br.textContent : '', near = !!brTxt && !/none/i.test(brTxt);
    var tgt = $('dTgt'), hasTgt = !!(tgt && tgt.textContent.trim());
    var pulse = !!(ag && ag.classList.contains('pulse'));
    var use = !!s && (t - moveT < 4 || !!s.bale || near || hasTgt || pulse);
    B.classList.toggle('dcUse', use);
    B.classList.toggle('dcAngSmall', !(use || agPin));
    B.classList.toggle('dcPulse', pulse);
    B.classList.toggle('dcTgt', hasTgt);
    B.classList.toggle('dcNoBale', !near);
    if (s) {
      var a = s.curl, cls = ag ? (ag.classList.contains('g') ? 'g' : ag.classList.contains('y') ? 'y' : 'r') : 'g';
      badge.textContent = '∠ ' + (a > 0.5 ? '+' : a < -0.5 ? '−' : '') + Math.round(Math.abs(a)) + '°';
      badge.className = cls;
    }
    // dash: belt / park only when they need fixing, stability only when not OK
    var bt = $('dBelt'), pk = $('dPark'), sb = $('dStab');
    if (rows[1]) { rows[1].dataset.b = bt && /bad/.test(bt.className) ? '1' : '0'; rows[1].dataset.p = pk && /warn/.test(pk.className) ? '1' : '0'; }
    B.classList.toggle('dcStabBad', !!(sb && !/\bok\b/.test(sb.className)));
    // lesson box: open before the tractor is live, for 8 s after each new step, or when the student taps it open
    var gt = $('goalText') ? $('goalText').textContent + '|' + ($('goalStep') ? $('goalStep').textContent : '') : '';
    if (gt !== goalSeen) { goalSeen = gt; goalT = t; goalPin = null; }
    var open = goalPin !== null ? goalPin : (!live || t - goalT < 8);
    B.classList.toggle('dcGoalOpen', open);
    // MISTAKES (0) hides until there is one
    var mb = $('mistBtn'); if (mb) mb.classList.toggle('dcZero', /\(0\)/.test(mb.textContent));
    // the top bar stops where the score starts (no box under the score)
    var sc = $('score'); if (sc && top) { var r = sc.getBoundingClientRect(); if (r.width) top.style.right = Math.max(8, Math.round(innerWidth - r.left + 6)) + 'px'; }
    if (!panel.hidden) placeMenu();
    last = s;
  }
  setInterval(tick, 200); tick();
  window.Declutter = { version: 1, clean: function (v) { if (v === undefined) return cleanOn; if (!!v !== cleanOn) toggleClean(); return cleanOn; }, tick: tick };
})();
