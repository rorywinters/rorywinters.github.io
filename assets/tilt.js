// LESSON SITE - TILT CONTROLS - V2 (V2: window.__tiltFwdSign = -1 flips fwd; set by /assets/phonedrive.js)
// =====================================================================================
// README for the other simulator teams (Road Ready car, motorcycle, flight sim)
// -------------------------------------------------------------------------------------
// Load it:   <script src="/assets/tilt.js?v=1"></script>        (classic script)
//       or:  import '/assets/tilt.js?v=1';  const Tilt = window.Tilt;   (from an ES module)
//
// What it gives you (all angles in degrees, all outputs smoothed):
//   Tilt.available()        true on a phone/tablet that has a tilt sensor API (false on laptops)
//   Tilt.enable()           -> Promise<boolean>. CALL IT FROM A TAP (iPhone asks for permission).
//   Tilt.disable()
//   Tilt.isOn()             true while it is on and receiving sensor data
//   Tilt.read()             { on, steer, fwd, roll, pitch, deg: { pitch, roll }, raw: { pitch, roll } }
//                             steer -1..1  (tilt left = -1, tilt right = +1)
//                             fwd   -1..1  (tilt FORWARD, top edge away from you = +1; tilt back = -1)
//                             roll / pitch  the SAME values as steer / fwd (names for the flight sim)
//                             deg   degrees away from neutral (smoothed, before the dead zone); raw = screen angles
//                           Everything is 0 while it is off: check .on before you let tilt override touch input.
//   Tilt.calibrate()        the way the phone is held right now becomes neutral (saved)
//   Tilt.setPose(name)      'flat' (on a table) | 'upright' (like a steering wheel) | 'toward45' (default)
//                           (clears any CALIBRATE)
//   Tilt.set({ deadZone, sensitivity, smoothing })   deadZone deg (default 4), sensitivity 1..10 (default 5:
//                           full output at about 31 deg), smoothing seconds (default 0.12 low-pass)
//   Tilt.settings()         a copy of the saved settings
//   Tilt.on(evt, fn) / Tilt.off(evt, fn)
//                           'enabled', 'disabled' (detail: reason), 'change' (every sensor reading: read()),
//                           'settings' (pose / sensitivity / calibration changed)
//   Tilt.mountIndicator(parentEl?, opts?)  a small ring with a dot that shows what the phone thinks
//                           (dot right = steer right, dot up = forward). Shown only while tilt is on.
//   Tilt.buildPanel(el)     fills el with the standard controls: Tilt switch, neutral pose, CALIBRATE,
//                           sensitivity. Road Ready and the flight sim can both use it.
//
// Landscape both ways is handled: beta / gamma are turned into a gravity vector and rotated by the screen
// angle, so steer/fwd are always relative to the SCREEN the student is looking at.
// Laptops: available() is false (no coarse pointer), and if a page turns it on and no reading arrives
// within 1.5 s it turns itself off ('disabled', reason 'no-sensor').
// Flight sim: stick pitch = Tilt.read().fwd (= .pitch, forward = nose down), stick roll = .steer (= .roll).
//   It must call Tilt.enable() from a tap (or use Tilt.buildPanel) unless the student already turned tilt on in
//   another simulator on this phone (the ON setting is shared and Android turns it back on by itself).
// Motorcycle: Road Ready's tiltdrive.js puts the same values on P.tilt = { on, steer, fwd, gas, brake }.
//   moto/ui.js reads Tilt.read() itself: use it only when .on is true (otherwise it is all zeros).
// Settings are saved in localStorage 'lsTilt' (shared by every simulator on the site).
// =====================================================================================
(function () {
  'use strict';
  if (window.Tilt) return;
  var KEY = 'lsTilt';
  var POSES = { flat: { pitch: 0, label: 'Flat (table)' }, upright: { pitch: 90, label: 'Upright (like a steering wheel)' },
    toward45: { pitch: 45, label: 'Tilted toward you, about 45°' } };
  var DEF = { on: false, pose: 'toward45', sensitivity: 5, deadZone: 4, smoothing: 0.12, calib: null };
  var S = load();
  var listeners = {};
  var state = { on: false, listening: false, got: false, rawPitch: 0, rawRoll: 0, sp: 0, sr: 0, t: 0, first: true, timer: 0 };
  var indicators = [];

  function load() {
    var s = {}; try { s = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
    var o = {}; for (var k in DEF) o[k] = s[k] !== undefined ? s[k] : DEF[k];
    if (!POSES[o.pose]) o.pose = DEF.pose;
    return o;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function emit(evt, detail) { (listeners[evt] || []).slice().forEach(function (fn) { try { fn(detail); } catch (e) { console.error(e); } }); }
  function on(evt, fn) { (listeners[evt] = listeners[evt] || []).push(fn); }
  function off(evt, fn) { var l = listeners[evt]; if (l) { var i = l.indexOf(fn); if (i >= 0) l.splice(i, 1); } }

  function coarse() { try { return matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } }
  function available() { return typeof window.DeviceOrientationEvent !== 'undefined' && coarse(); }
  function screenAngle() {
    if (typeof window.__tiltScreenAngle === 'number') return window.__tiltScreenAngle;   // tests only
    var a = screen.orientation && typeof screen.orientation.angle === 'number' ? screen.orientation.angle
      : typeof window.orientation === 'number' ? window.orientation : 0;
    return ((a % 360) + 360) % 360;
  }
  function wrap(d) { while (d > 180) d -= 360; while (d < -180) d += 360; return d; }
  var R = Math.PI / 180;

  // beta/gamma -> 'up' vector in device frame -> rotate into screen frame -> pitch (screen y-z plane) and roll
  function anglesFrom(beta, gamma) {
    var b = beta * R, g = gamma * R;
    var ux = -Math.sin(g) * Math.cos(b), uy = Math.sin(b), uz = Math.cos(g) * Math.cos(b);
    var th = screenAngle() * R, c = Math.cos(th), s = Math.sin(th);
    var sx = ux * c + uy * s, sy = -ux * s + uy * c;
    var pitch = Math.atan2(sy, uz) / R;                     // 0 = flat, 90 = upright facing you
    var roll = Math.atan2(-sx, Math.hypot(sy, uz)) / R;     // + = right side down
    return { pitch: pitch, roll: roll };
  }
  function neutral() { return S.calib ? S.calib : { pitch: POSES[S.pose].pitch, roll: 0 }; }

  function onOrient(e) {
    if (e.beta == null || e.gamma == null) return;
    var a = anglesFrom(e.beta, e.gamma), n = neutral();
    state.rawPitch = a.pitch; state.rawRoll = a.roll;
    var p = wrap(n.pitch - a.pitch), r = wrap(a.roll - n.roll);   // p > 0: tilted forward from neutral
    var t = performance.now() / 1000, dt = state.first ? 1 : Math.max(0, t - state.t);
    var k = S.smoothing > 0 ? 1 - Math.exp(-dt / S.smoothing) : 1;
    state.sp = state.first ? p : state.sp + (p - state.sp) * k;
    state.sr = state.first ? r : state.sr + (r - state.sr) * k;
    state.t = t; state.first = false;
    if (!state.got) { state.got = true; clearTimeout(state.timer); if (state.on) emit('enabled', read()); }
    var out = read(); drawIndicators(out); emit('change', out);
  }
  function shape(d) {
    var full = 45 - 3.5 * (Math.max(1, Math.min(10, S.sensitivity)) - 1), dz = Math.max(0, S.deadZone), m = Math.abs(d);
    if (m <= dz) return 0;
    return Math.sign(d) * Math.min(1, (m - dz) / Math.max(1, full - dz));
  }
  function read() {
    var on = state.on && state.got;
    var st = on ? shape(state.sr) : 0, fw = on ? shape(state.sp) * (window.__tiltFwdSign === -1 ? -1 : 1) : 0;   // V2: phonedrive.js can flip forward / back (Rory, Dec 2 2026)
    return { on: on, steer: st, fwd: fw, roll: st, pitch: fw,              // roll / pitch = the same -1..1 (flight sim names)
      deg: { pitch: state.sp, roll: state.sr }, raw: { pitch: state.rawPitch, roll: state.rawRoll } };
  }

  function listen() { if (!state.listening) { window.addEventListener('deviceorientation', onOrient); state.listening = true; } }
  function enable() {
    if (!available()) { emit('disabled', 'no-sensor'); return Promise.resolve(false); }
    var ask = window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function'
      ? DeviceOrientationEvent.requestPermission() : Promise.resolve('granted');
    return Promise.resolve(ask).then(function (r) {
      if (r !== 'granted') { disable('denied'); return false; }
      state.on = true; state.got = false; state.first = true; S.on = true; save(); listen();
      clearTimeout(state.timer);
      state.timer = setTimeout(function () { if (state.on && !state.got) disable('no-sensor'); }, 1500);
      drawIndicators(read());
      return true;
    }, function () { disable('denied'); return false; });
  }
  function disable(reason) {
    state.on = false; state.got = false; clearTimeout(state.timer);
    S.on = false; save();
    if (state.listening) { window.removeEventListener('deviceorientation', onOrient); state.listening = false; }
    drawIndicators(read()); emit('disabled', reason || 'off');
  }
  function rebase() {                       // new neutral: jump straight to the new reading (no smoothing lag)
    var n = neutral(); state.sp = wrap(n.pitch - state.rawPitch); state.sr = wrap(state.rawRoll - n.roll);
    drawIndicators(read()); emit('settings', settings());
  }
  function calibrate() { S.calib = { pitch: state.rawPitch, roll: state.rawRoll }; save(); rebase(); return S.calib; }
  function setPose(name) { if (POSES[name]) { S.pose = name; S.calib = null; save(); rebase(); } }
  function set(o) { for (var k in o) if (k in DEF && k !== 'on') S[k] = o[k]; save(); emit('settings', settings()); }
  function settings() { return JSON.parse(JSON.stringify(S)); }

  // ---------- the indicator: a ring with a dot ----------
  var CSS = '.tiltInd{position:fixed;left:40px;top:150px;width:62px;height:62px;z-index:4;pointer-events:none;display:none}' +
    '.tiltInd.on{display:block}.tiltInd .ring{position:absolute;inset:0;border-radius:50%;border:3px solid rgba(255,255,255,.75);' +
    'background:radial-gradient(circle,rgba(0,0,0,.25) 0 22%,rgba(20,24,30,.55) 23%);box-shadow:0 1px 6px rgba(0,0,0,.6)}' +
    '.tiltInd .dz{position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;border:1px dashed rgba(255,255,255,.6)}' +
    '.tiltInd .dot{position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#ffd84a;box-shadow:0 0 6px #000}' +
    '.tiltInd .dot.go{background:#3ddc6a}.tiltInd .dot.stop{background:#ff5a4a}' +
    '.tiltInd .lb{position:absolute;left:-10px;right:-10px;top:64px;text-align:center;font:800 10px/1.1 system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px #000}' +
    '.tiltPanel{display:flex;flex-direction:column;gap:6px}.tiltPanel .tRow{display:flex;flex-wrap:wrap;gap:6px;align-items:center}' +
    '.tiltPanel input[type=range]{flex:1;min-width:120px}.tiltPanel .tNote{font-size:12px;color:#cfd8e3;font-weight:600}';
  function css() { if (document.getElementById('tiltCss')) return; var s = document.createElement('style'); s.id = 'tiltCss'; s.textContent = CSS; document.head.appendChild(s); }
  function mountIndicator(parent, opts) {
    css(); opts = opts || {};
    var el = document.createElement('div'); el.className = 'tiltInd'; el.id = opts.id || 'tiltInd';
    el.innerHTML = '<div class="ring"></div><div class="dz"></div><div class="dot"></div><div class="lb"></div>';
    if (opts.style) for (var k in opts.style) el.style[k] = opts.style[k];
    (parent || document.body).appendChild(el);
    var ind = { el: el, dot: el.querySelector('.dot'), lb: el.querySelector('.lb'), label: opts.label || null };
    indicators.push(ind); drawIndicators(read()); return el;
  }
  function drawIndicators(o) {
    indicators.forEach(function (ind) {
      var show = state.on; ind.el.classList.toggle('on', show); if (!show) return;
      var r = 24; ind.dot.style.transform = 'translate(' + (o.steer * r).toFixed(1) + 'px,' + (-o.fwd * r).toFixed(1) + 'px)';
      ind.dot.classList.toggle('go', o.fwd > 0.02); ind.dot.classList.toggle('stop', o.fwd < -0.02);
      ind.lb.textContent = !state.got ? 'waiting...' : ind.label ? ind.label(o) : (o.fwd > 0.02 ? 'FWD ' + Math.round(o.fwd * 100) + '%' : o.fwd < -0.02 ? 'BACK ' + Math.round(-o.fwd * 100) + '%' : 'TILT');
    });
  }

  // ---------- the standard settings controls ----------
  function buildPanel(el, opts) {
    css(); opts = opts || {};
    el.classList.add('tiltPanel');
    var poseOpts = Object.keys(POSES).map(function (k) { return '<option value="' + k + '">Neutral: ' + POSES[k].label + '</option>'; }).join('');
    el.innerHTML = '<div class="tRow"><button type="button" class="tSw" id="tiltSw" aria-pressed="false">' + (opts.title || 'TILT TO DRIVE') + ': OFF</button>' +
      '<button type="button" id="tiltCal" title="Hold the phone the way you want to drive, then tap: that becomes neutral">CALIBRATE</button></div>' +
      '<label>Pose <select id="tiltPose">' + poseOpts + '</select></label>' +
      '<label>Sensitivity <input type="range" id="tiltSens" min="1" max="10" step="1"> <span id="tiltSensV"></span></label>' +
      '<div class="tNote" id="tiltNote"></div>';
    var sw = el.querySelector('#tiltSw'), cal = el.querySelector('#tiltCal'), pose = el.querySelector('#tiltPose'),
      sens = el.querySelector('#tiltSens'), sv = el.querySelector('#tiltSensV'), note = el.querySelector('#tiltNote');
    var name = opts.title || 'TILT TO DRIVE';
    function paint(msg) {
      sw.textContent = name + ': ' + (state.on ? 'ON' : 'OFF'); sw.classList.toggle('on', state.on); sw.setAttribute('aria-pressed', state.on ? 'true' : 'false');
      pose.value = S.pose; sens.value = S.sensitivity; sv.textContent = S.sensitivity;
      cal.disabled = !state.on;
      note.textContent = msg || (S.calib ? 'Calibrated: your own neutral (pick a pose to go back to a preset).' : opts.help || 'Tilt forward = go, tilt back = brake, tilt left / right = steer.');
    }
    sw.addEventListener('click', function () { if (state.on) disable('off'); else enable().then(function (ok) { paint(ok ? 'Hold the phone at neutral and tap CALIBRATE.' : 'Tilt is not available here (no tilt sensor, or permission was refused).'); }); paint(); sw.blur(); });
    cal.addEventListener('click', function () { calibrate(); paint('Calibrated. This is your new neutral.'); cal.blur(); });
    pose.addEventListener('change', function () { setPose(pose.value); paint(); pose.blur(); });
    sens.addEventListener('input', function () { set({ sensitivity: +sens.value }); paint(); });
    on('enabled', function () { paint(); }); on('disabled', function (r) { paint(r === 'no-sensor' ? 'No tilt sensor found: tilt is off.' : r === 'denied' ? 'Permission refused: tilt is off.' : ''); });
    paint(); return el;
  }

  // remembered ON: Android turns back on by itself; iPhone needs a tap first (permission)
  function resume() {
    if (!S.on || !available()) return;
    if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function') {
      var once = function () { window.removeEventListener('pointerdown', once, true); enable(); };
      window.addEventListener('pointerdown', once, true);
    } else enable();
  }

  window.Tilt = { version: 1, POSES: POSES, available: available, enable: enable, disable: disable, isOn: function () { return state.on && state.got; },
    read: read, calibrate: calibrate, setPose: setPose, set: set, settings: settings, on: on, off: off,
    mountIndicator: mountIndicator, buildPanel: buildPanel, _anglesFrom: anglesFrom };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', resume); else resume();
})();
