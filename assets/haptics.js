// LESSON SITE - VIBRATION (HAPTICS) - V1
// =====================================================================================
// README for the other simulator teams (Road Ready car, motorcycle, flight sim)
// -------------------------------------------------------------------------------------
// Load it:   <script src="/assets/haptics.js?v=1"></script>     (classic script)
//       or:  import '/assets/haptics.js?v=1';  const Haptics = window.Haptics;
//
//   Haptics.play(name)      one of: 'tap' (button, seatbelt click), 'tick' (turn signal), 'mistake' (short),
//                           'bump' (curb, pothole), 'crash' (long), 'stallShake' (engine stalls), 'rumble' (one beat);
//                           flight sim names: 'stall' (stall warning), 'thump' (touchdown), 'jolt' (hard landing).
//                           Unknown names do nothing.
//   Haptics.rumble(on, name?)  start / stop a repeating rumble while on gravel or a rumble strip.
//                           name 'rumble' (default, light) or 'rumbleHard'. Call it every frame if you like:
//                           it only starts / stops when the value changes.
//   Haptics.stop()          stop everything now
//   Haptics.supported()     navigator.vibrate exists (false on iPhone Safari: every call silently does nothing)
//   Haptics.enabled() / Haptics.setEnabled(bool)   the remembered on/off (localStorage 'lsHaptics'):
//                           ON by default on phones, OFF on laptops
//   Haptics.option(name, bool?)   extra remembered switches, e.g. Haptics.option('signalTick') (off by default)
//   Haptics.PATTERNS        the patterns (ms on, ms off, ...), so a page can add its own: Haptics.PATTERNS.myOne = [20]
//   Haptics.on('play', fn)  fn(name) after each pattern is sent (tests and debugging)
// Chrome only vibrates after the page has had a tap, so the first buzz needs one touch first; that's normal.
// =====================================================================================
(function () {
  'use strict';
  if (window.Haptics) return;
  var KEY = 'lsHaptics';
  var PATTERNS = {
    tap: [12], tick: [6], mistake: [70], bump: [90, 40, 60], crash: [300, 80, 450],
    stallShake: [30, 30, 30, 30, 30, 30, 60],
    rumble: [16, 70], rumbleHard: [28, 45],
    stall: [40, 60, 40], thump: [35], jolt: [120, 40, 160]      // flight sim names (stall warning, firm touchdown, hard landing)
  };
  var MIN_GAP = { tap: 40, tick: 80, mistake: 250, bump: 250, crash: 600, stallShake: 600, stall: 300, thump: 150, jolt: 500 };
  function coarse() { try { return matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } }
  function supported() { return typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function'; }
  var S = {}; try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  if (typeof S.on !== 'boolean') S.on = coarse() && supported();
  if (!S.opt) S.opt = { signalTick: false };
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  var listeners = {}, last = {}, rum = { name: null, timer: 0, busyUntil: 0 };
  function emit(e, d) { (listeners[e] || []).forEach(function (f) { try { f(d); } catch (x) {} }); }
  function buzz(p) { try { return navigator.vibrate(p); } catch (e) { return false; } }
  function play(name) {
    var p = PATTERNS[name]; if (!p || !S.on || !supported()) return false;
    var t = Date.now(); if (t - (last[name] || 0) < (MIN_GAP[name] || 0)) return false;
    last[name] = t;
    var len = p.reduce(function (a, b) { return a + b; }, 0); rum.busyUntil = t + len;   // the rumble waits for this one
    buzz(p); emit('play', name); return true;
  }
  function rumble(onOff, name) {
    name = name || 'rumble';
    var want = onOff && S.on && supported() ? name : null;
    if (want === rum.name) return;
    clearInterval(rum.timer); rum.timer = 0; rum.name = want;
    if (!want) return;
    var p = PATTERNS[want], len = p.reduce(function (a, b) { return a + b; }, 0);
    var beat = function () { if (Date.now() >= rum.busyUntil) { buzz(p); emit('play', want); } };
    beat(); rum.timer = setInterval(beat, len);
  }
  function stop() { rumble(false); if (supported()) buzz(0); }
  function setEnabled(b) { S.on = !!b; save(); if (!S.on) stop(); else play('tap'); emit('settings', S.on); }
  function option(n, v) { if (v !== undefined) { S.opt[n] = !!v; save(); emit('settings', S.on); } return !!S.opt[n]; }
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); });
  window.Haptics = { version: 1, PATTERNS: PATTERNS, play: play, rumble: rumble, stop: stop, supported: supported,
    enabled: function () { return S.on; }, setEnabled: setEnabled, option: option,
    on: function (e, f) { (listeners[e] = listeners[e] || []).push(f); },
    off: function (e, f) { var l = listeners[e]; if (l && l.indexOf(f) >= 0) l.splice(l.indexOf(f), 1); } };
})();
