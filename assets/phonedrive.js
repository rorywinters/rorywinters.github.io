// LESSON SITE - PHONE DRIVE CONTROLS - V9  (script #1, Dec 4 2026; V9: the 0 (zero) is kept when the student changes lessons, even when the page reloads, and is only asked for again when TURN TO STEER is switched on fresh, the phone goes from sideways to upright (or back), or a simulator starts its first lesson (PhoneDrive.resetZero()); body class pdZeroed. V8: on a sideways phone, TURN TO STEER comes on by itself at the first tap (unless the student turned it OFF), so the 0 arrow is step 1; the old ZERO hint is gone (START STEPS only). V7: the 0 arrow is now step 1 of /assets/startsteps.js (loaded here), shows whenever turn-to-steer is on and not yet zeroed, incl. when tilt turns itself back on. V6: flashing ZERO arrow hint. V5: TURN TO STEER DIRECTION per vehicle. V4: slider on the RIGHT by default, SLIDER SIDE setting. V3: tilt forward / back flipped, TILT GAS setting)
// =====================================================================================
// Rory (Dec 2 2026): "a throttle running up the side of the phone screen", "rotate the phone to turn left and
// right", and "I really like the 0 button for calibrating the phone position". Used by every vehicle in Driving.
//
// Load AFTER /assets/tilt.js:   <script src="/assets/tilt.js?v=1"></script><script src="/assets/phonedrive.js?v=2"></script>
//
//   PhoneDrive.init({ mode: 'twoway' | 'oneway', fwdLabel, revLabel, knob: [up, down, middle] words on the knob })
//       Builds (phones / tablets only, or ?pd=1 to test on a laptop):
//         - THROTTLE SLIDER down the RIGHT edge (V4 default; SLIDER SIDE setting moves it to the left). twoway: middle = stop, up = forward, down = reverse.
//           oneway: bottom = idle, up = more throttle. It SPRINGS BACK when you let go (like a deadman pedal).
//           A small buzz when you cross into the stop zone.
//         - TURN TO STEER button: hold the phone sideways like a steering wheel / handlebars and turn it.
//         - the "0" button (zero): the way you hold the phone right now becomes straight. Shown while turn-to-steer is on.
//       Body classes: pdSlider (slider showing), pdL / pdR (which edge: move that edge's controls over ~70-80px), pdTurn (turn-to-steer on).
//   PhoneDrive.throttle()  -> { held, v }   v: twoway -1..1 (+ forward), oneway 0..1. Shaped: fine control near stop.
//   PhoneDrive.steer()     -> null when turn-to-steer is off, else -1..1 (turn right = +). Full lock at 45 deg (setting).
//   PhoneDrive.sliderOn() / turnOn()
//   PhoneDrive.buildSettings(el)   adds THROTTLE SLIDER on/off and FULL LOCK 30 / 45 / 60 / 90 buttons into a settings panel.
//   PhoneDrive.zero()      same as pressing 0.
// Settings saved in localStorage 'lsPhoneDrive' (shared by every vehicle). Turn-to-steer ON is Tilt's own shared setting.
// Rotation: turning the phone that far can make it flip the screen. On Android, the first TURN TO STEER tap goes full
// screen and locks the screen sideways. iPhones can't do that from a web page: a note asks for Rotation Lock.
// =====================================================================================
(function () {
  'use strict';
  if (window.PhoneDrive) return;
  var KEY = 'lsPhoneDrive';
  var S = (function () { var s = {}; try { s = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {} return { slider: s.slider !== 'off' ? 'on' : 'off', lock: [30, 45, 60, 90].indexOf(s.lock) >= 0 ? s.lock : 45, fwd: s.fwd === 'std' ? 'std' : 'flip', side: s.side === 'left' ? 'left' : 'right', autoTurn: s.autoTurn !== false, flip: s.flip && typeof s.flip === 'object' ? s.flip : {} }; })();
  // V7 (Rory, Dec 4 2026): load the shared START STEPS arrows (0 first, then each vehicle's own steps)
  if (!window.StartSteps && !document.getElementById('ssScript')) { try { var ss = document.createElement('script'); ss.id = 'ssScript'; ss.src = '/assets/startsteps.js?v=10'; (document.head || document.documentElement).appendChild(ss); } catch (e) {} }
  var zeroed = false;                // V7: set only when the student taps 0 (not by the automatic zero when turn-to-steer comes on)
  // V9 (Rory, Dec 4 2026, changing lessons: "keep the phone calibration and the student's settings... only ask for 0 again
  // if phone steering is turned on fresh or the phone orientation changed a lot"). The zero is remembered for this tab
  // (sessionStorage), with which way the phone was held (sideways / upright), so a lesson that reloads the page keeps it.
  var ZKEY = 'lsPdZeroed';
  function orient() { return window.innerWidth >= window.innerHeight ? 'land' : 'port'; }
  function setZeroed(v) {
    zeroed = !!v;
    try { if (zeroed) sessionStorage.setItem(ZKEY, orient()); else sessionStorage.removeItem(ZKEY); } catch (e) {}
    if (document.body) document.body.classList.toggle('pdZeroed', zeroed && turnOn());
  }
  function savedZero() { try { return sessionStorage.getItem(ZKEY) === orient(); } catch (e) { return false; } }
  var lastOrient = null;
  function orientCheck() {             // sideways <-> upright is a big change: the old zero no longer fits
    var o = orient(); if (lastOrient && o !== lastOrient && zeroed) setZeroed(false);
    lastOrient = o; if (window.StartSteps) window.StartSteps.tick();
  }
  function needsZero() { return st.built && !!els.zero && turnOn() && !zeroed; }
  function regZero() {
    if (!window.StartSteps) return false;
    window.StartSteps.setZero({ id: 'zero', el: '#pdZero', need: needsZero,
      text: 'Hold your phone in a <b>comfortable position</b>, then tap <b>0</b> to zero (calibrate) it.' });
    return true;
  }
  var PAGE = location.pathname.replace(/index\.html$/, '');   // V5: TURN direction is saved per vehicle page
  // V3 (Rory, Dec 2 2026, dirt bike): "with the phone, intuitively, you lean forward to go faster and pull back to go slower.
  // I think it's opposite." So forward / back tilt is flipped by default on every vehicle (setting: TILT FORWARD).
  function applyFwd() { window.__tiltFwdSign = S.fwd === 'flip' ? -1 : 1; }
  applyFwd();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  var DZ = 0.1;                     // slider stop zone (fraction of half the track)
  var st = { v: 0, held: false, raw: 0, inZone: true, built: false, mode: 'twoway', opts: {} };
  var els = {};
  function T() { return window.Tilt || null; }
  function phone() { try { return matchMedia('(pointer: coarse)').matches || /[?&]pd=1\b/.test(location.search); } catch (e) { return false; } }
  function hap(n) { try { if (window.Haptics && window.Haptics.enabled()) window.Haptics.play(n); } catch (e) {} }
  function iPhone() { return !!(window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function'); }

  var CSS =
    '#pdSlider{position:fixed;left:8px;bottom:10px;width:64px;height:min(330px,calc(100vh - 96px));height:min(330px,calc(100dvh - 96px));z-index:6;touch-action:none;' +
    'border-radius:14px;background:rgba(22,25,30,.9);border:2px solid #555;box-shadow:0 2px 10px rgba(0,0,0,.5);user-select:none;-webkit-user-select:none}' +
    '#pdSlider .fill{position:absolute;left:6px;right:6px;border-radius:8px;opacity:.9}' +
    '#pdSlider .fill.f{background:linear-gradient(#5ee36b,#1a9a3a)}#pdSlider .fill.r{background:linear-gradient(#ff9a3d,#c2410c)}#pdSlider.brk .fill.r{background:linear-gradient(#e33,#8c1e1e)}' +
    '#pdSlider .mid{position:absolute;left:0;right:0;height:3px;background:#fff;opacity:.7}' +
    '#pdSlider .zone{position:absolute;left:4px;right:4px;border:1px dashed rgba(255,255,255,.35);border-radius:6px}' +
    '#pdSlider .knob{position:absolute;left:2px;right:2px;height:34px;margin-top:-17px;border-radius:10px;background:#e8edf3;border:2px solid #111;box-shadow:0 2px 6px #000;' +
    'display:flex;align-items:center;justify-content:center;font:900 11px system-ui,sans-serif;color:#111}' +
    '#pdSlider .lab{position:absolute;left:0;right:0;text-align:center;font:900 10px/1.1 system-ui,sans-serif;color:#cfd8e3;pointer-events:none;text-shadow:0 1px 2px #000}' +
    '#pdSlider.held{border-color:#ffd84a}' +
    '#pdTurnBtn,#pdZero{position:fixed;z-index:7;font:900 12px system-ui,sans-serif;color:#fff;border:2px solid #fff;border-radius:10px;cursor:pointer;touch-action:manipulation;box-shadow:0 2px 8px rgba(0,0,0,.5)}' +
    '#pdTurnBtn{left:80px;top:calc(50% - 22px);padding:6px 8px;background:rgba(40,44,50,.92);border-color:#888;line-height:1.1}' +
    '#pdTurnBtn.on{background:#2c6cb5;border-color:#fff}' +
    '#pdZero{left:80px;top:calc(50% + 24px);width:52px;height:52px;border-radius:50%;font-size:24px;background:#15803d;display:none}' +
    'body.pdTurn #pdZero{display:block}#pdZero:active{background:#ffd84a;color:#111}' +
    'body:not(.pdSlider) #pdTurnBtn,body:not(.pdSlider) #pdZero{left:8px}' +
    'body.pdR #pdSlider{left:auto;right:8px}body.pdR #pdTurnBtn,body.pdR #pdZero{left:8px}' +
    '#pdNote{position:fixed;left:50%;top:30%;transform:translateX(-50%);z-index:40;max-width:min(460px,90vw);background:rgba(14,24,40,.96);border:2px solid #ffd84a;color:#fff;' +
    'border-radius:12px;padding:10px 14px;font:700 14px/1.4 system-ui,sans-serif;text-align:center}' +
    '#pdNote button{margin-top:8px;font:800 14px system-ui,sans-serif;padding:7px 16px;border:0;border-radius:8px;background:#1a9a3a;color:#fff}' +
    '.pdSet{display:flex;flex-wrap:wrap;gap:6px}' +
    '#pdHint{position:fixed;z-index:8;display:none;align-items:center;gap:6px;pointer-events:none;transform:translateY(-50%);max-width:min(300px,calc(100vw - 150px))}' +
    '#pdHint.show{display:flex}' +
    '#pdHint .ar{font:900 40px/1 system-ui,sans-serif;color:#ffd84a;text-shadow:0 0 8px #000,0 0 3px #000;animation:pdBlink .7s steps(1) infinite,pdNudge .7s ease-in-out infinite alternate}' +
    '#pdHint .tx{background:rgba(14,24,40,.94);border:2px solid #ffd84a;color:#fff;border-radius:10px;padding:6px 10px;font:800 13px/1.3 system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.6)}' +
    '#pdHint .tx b{color:#5ee36b}' +
    '@keyframes pdBlink{50%{opacity:.15}}@keyframes pdNudge{from{margin-left:0}to{margin-left:-10px}}' +
    '#pdZero.pdPulse{animation:pdRing .7s ease-in-out infinite alternate}@keyframes pdRing{from{box-shadow:0 0 0 0 #ffd84a}to{box-shadow:0 0 0 8px rgba(255,216,74,.35)}}' +
    'body.vocabOn #pdHint{display:none!important}@media (orientation:portrait) and (max-width:700px){#pdHint{display:none!important}}' +
    '@media (max-height:520px){#pdSlider{width:56px;bottom:6px;height:calc(100vh - 84px);height:calc(100dvh - 84px)}#pdSlider .knob{height:28px;margin-top:-14px}' +
    '#pdTurnBtn,#pdZero{left:70px}#pdZero{width:44px;height:44px;font-size:20px}#pdTurnBtn{font-size:10px;padding:4px 6px}body.pdR #pdTurnBtn,body.pdR #pdZero{left:8px}}' +
    'body.vocabOn #pdSlider,body.vocabOn #pdTurnBtn,body.vocabOn #pdZero{display:none!important}' +
    '@media (orientation:portrait) and (max-width:700px){#pdSlider,#pdTurnBtn,#pdZero{display:none!important}}';

  function css() { if (document.getElementById('pdCss')) return; var s = document.createElement('style'); s.id = 'pdCss'; s.textContent = CSS; document.head.appendChild(s); }

  function shape(raw) {                   // fine control near the stop, faster toward the end
    var m = Math.abs(raw); if (m <= DZ) return 0;
    var x = (m - DZ) / (1 - DZ); return Math.sign(raw) * Math.pow(x, 1.6);
  }
  function setRaw(raw) {
    st.raw = raw; st.v = shape(raw);
    var zone = st.v === 0;
    if (zone && !st.inZone && st.held) hap('tap');
    st.inZone = zone; paint();
  }
  function paint() {
    var s = els.slider; if (!s) return;
    var two = st.mode === 'twoway';
    var pos = two ? 50 - st.raw * 50 : 100 - st.raw * 100;            // % from the top
    var pad = 4;                                                       // keep the knob inside
    var p = Math.max(pad, Math.min(100 - pad, pos));
    els.knob.style.top = p + '%';
    var base = two ? 50 : 100, a = Math.min(base, p), b = Math.max(base, p);
    els.fill.style.top = a + '%'; els.fill.style.height = (b - a) + '%';
    els.fill.className = 'fill ' + (st.raw < 0 ? 'r' : 'f');
    els.fill.style.display = st.v ? 'block' : 'none';
    var kn = st.opts.knob || (two ? ['FWD', 'REV', 'STOP'] : null);
    els.knob.textContent = st.v > 0 ? (kn ? kn[0] : Math.round(st.v * 100) + '%') : st.v < 0 ? kn[1] : (kn ? kn[2] : 'IDLE');
    s.classList.toggle('held', st.held);
  }

  function build(opts) {
    css(); st.opts = opts || {}; st.mode = st.opts.mode === 'oneway' ? 'oneway' : 'twoway';
    var two = st.mode === 'twoway';
    var s = document.createElement('div'); s.id = 'pdSlider'; s.title = two ? 'Throttle: slide up to go forward, down to back up. Let go to stop.' : 'Throttle: slide up for more. Let go and it springs back.';
    if (st.opts.brake) s.classList.add('brk');
    s.innerHTML = (two ? '<div class="zone" style="top:' + (50 - DZ * 50) + '%;height:' + (DZ * 100) + '%"></div><div class="mid" style="top:calc(50% - 1px)"></div>'
      : '<div class="zone" style="top:' + (100 - DZ * 100) + '%;height:' + (DZ * 100 - 1) + '%"></div>') +
      '<div class="fill f"></div>' +
      '<div class="lab" style="top:6px">' + (st.opts.fwdLabel || (two ? '▲ FWD' : '▲ GAS')) + '</div>' +
      (two ? '<div class="lab" style="bottom:6px">' + (st.opts.revLabel || 'REV ▼') + '</div>' : '') +
      '<div class="knob"></div>';
    document.body.appendChild(s);
    els.slider = s; els.knob = s.querySelector('.knob'); els.fill = s.querySelector('.fill');
    function at(e) { var r = s.getBoundingClientRect(); var f = (e.clientY - r.top) / r.height; f = Math.max(0, Math.min(1, f)); return two ? (0.5 - f) * 2 : 1 - f; }
    s.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); try { s.setPointerCapture(e.pointerId); } catch (x) {} st.held = true; setRaw(at(e)); });
    s.addEventListener('pointermove', function (e) { if (st.held) setRaw(at(e)); });
    var up = function () { if (!st.held) return; st.held = false; setRaw(0); };
    s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up); s.addEventListener('lostpointercapture', up);

    var tb = document.createElement('button'); tb.type = 'button'; tb.id = 'pdTurnBtn';
    tb.title = 'Turn to steer: hold the phone sideways like a steering wheel and turn it';
    document.body.appendChild(tb); els.turn = tb;
    var z = document.createElement('button'); z.type = 'button'; z.id = 'pdZero'; z.textContent = '0';
    z.title = 'Zero: the way you are holding the phone right now becomes straight';
    document.body.appendChild(z); els.zero = z;
    var h = document.createElement('div'); h.id = 'pdHint';
    h.innerHTML = '<span class="ar">◀</span><span class="tx">Hold your phone in a <b>comfortable position</b>, then tap <b>0</b> to zero it.</span>';
    document.body.appendChild(h); els.hint = h;
    tb.addEventListener('click', function () { toggleTurn(); tb.blur(); });
    z.addEventListener('click', function () { setZeroed(true); zero(); lockLandscape(); hideHint(); z.blur(); if (window.StartSteps) window.StartSteps.tick(); });
    window.addEventListener('resize', placeHint); window.addEventListener('orientationchange', function () { setTimeout(placeHint, 300); });
    var Tl = T();
    if (!regZero()) { var tries = 0, iv = setInterval(function () { if (regZero() || ++tries > 40) clearInterval(iv); }, 250); }
    lastOrient = orient();
    window.addEventListener('resize', function () { setTimeout(orientCheck, 250); });
    // V9: turned on fresh (the TURN TO STEER button) = zero again; turned back on by itself after a lesson reloaded the
    // page = keep the zero if it was made in this tab, holding the phone the same way
    if (Tl) { Tl.on('enabled', function () { setZeroed(!pendingZero && savedZero()); paintTurn(); }); Tl.on('disabled', function () { pendingZero = false; hideHint(); setZeroed(false); paintTurn(); }); Tl.on('settings', function () { paintTurn(); }); }
    else tb.hidden = true;
    // V8 (Rory, Dec 4 2026): "if you're in phone mode, the default should be using the phone as a control mechanism,
    // and the first thing would be to calibrate it". The first tap on a sideways phone turns TURN TO STEER on
    // (a tap is needed: phones only allow the motion sensor / full screen from a tap). Turning it OFF is remembered.
    var autoTap = function (e) {
      if (!S.autoTurn || turnOn() || pendingZero) return done();
      if (window.innerWidth < window.innerHeight) return;              // still upright: wait for a tap once it's sideways
      if (e && e.target && e.target.id === 'pdTurnBtn') return done();  // they're pressing the button themselves
      done(); toggleTurn();
    };
    var done = function () { document.removeEventListener('click', autoTap, true); document.removeEventListener('touchend', autoTap, true); };
    document.addEventListener('click', autoTap, true); document.addEventListener('touchend', autoTap, true);
    st.built = true; applySlider(); paint(); paintTurn();
    if (turnOn()) showHint();               // turn-to-steer was already on from last time: still ask them to zero
  }
  // V6 (Rory, Dec 2 2026): "a flashing arrow that says hold your phone in a comfortable position and then tap that to zero".
  // Shows whenever turn-to-steer comes on; goes away when 0 is tapped or turn-to-steer goes off.
  var hintTimer = null;
  function showHint() { return; /* V8: START STEPS draws the arrow instead */ els.hint.classList.add('show'); if (els.zero) els.zero.classList.add('pdPulse'); placeHint();
    if (!hintTimer) hintTimer = setInterval(placeHint, 400); }
  function hideHint() { if (!els.hint) return; els.hint.classList.remove('show'); if (els.zero) els.zero.classList.remove('pdPulse');
    if (hintTimer) { clearInterval(hintTimer); hintTimer = null; } }
  function placeHint() {
    var h = els.hint, z = els.zero; if (!h || !z || !h.classList.contains('show')) return;
    var r = z.getBoundingClientRect();
    if (!r.width) { h.style.visibility = 'hidden'; return; }
    h.style.visibility = ''; h.style.left = (r.right + 6) + 'px'; h.style.top = (r.top + r.height / 2) + 'px';
  }
  function applySlider() {
    var show = st.built && S.slider === 'on';
    if (els.slider) els.slider.hidden = !show;
    document.body.classList.toggle('pdSlider', show);
    document.body.classList.toggle('pdL', show && S.side === 'left'); document.body.classList.toggle('pdR', show && S.side === 'right');
    if (!show && st.held) { st.held = false; setRaw(0); }
  }
  function turnOn() { var Tl = T(); try { return !!(Tl && Tl.read().on); } catch (e) { return false; } }
  function paintTurn() {
    var on = turnOn(), Tl = T();
    document.body.classList.toggle('pdTurn', on);
    document.body.classList.toggle('pdZeroed', on && zeroed);    // V9: sims hide their other turning controls once this is on
    if (els.turn) { els.turn.classList.toggle('on', on); els.turn.innerHTML = on ? 'TURN TO<br>STEER: ON' : 'TURN TO<br>STEER'; }
  }
  var pendingZero = false;
  function toggleTurn() {
    var Tl = T(); if (!Tl) return;
    if (turnOn() || pendingZero) { S.autoTurn = false; save(); Tl.disable('off'); pendingZero = false; hideHint(); unlock(); paintTurn(); return; }
    S.autoTurn = true; save();
    lockLandscape();                        // inside the tap, so Android allows full screen
    pendingZero = true;
    var once = function () { Tl.off('enabled', once); if (pendingZero) { pendingZero = false; zero(); } paintTurn(); };
    Tl.on('enabled', once);
    Tl.enable().then(function (ok) {
      if (!ok) { Tl.off('enabled', once); pendingZero = false; note('Turn to steer needs the phone\'s motion sensor. ' + (iPhone() ? 'iPhone: tap Allow when it asks (close the page and open it again to be asked again).' : 'This device has no motion sensor, or it was turned off.')); paintTurn(); return; }
      showHint();
      if (iPhone()) note('<b>iPhone:</b> turn on <b>Rotation Lock</b> (swipe down from the top-right corner) so the screen doesn\'t flip while you steer.');
    });
  }
  function zero() { var Tl = T(); if (Tl && turnOn()) { Tl.calibrate(); hap('tap'); flash(); } }
  function flash() { var z = els.zero; if (!z) return; z.style.background = '#ffd84a'; z.style.color = '#111'; setTimeout(function () { z.style.background = ''; z.style.color = ''; }, 250); }
  function lockLandscape() {
    if (iPhone()) return;
    try {
      var el = document.documentElement;
      var go = function () { try { var o = screen.orientation; if (o && o.lock) o.lock(o.type && o.type.indexOf('landscape') === 0 ? o.type : 'landscape').catch(function () {}); } catch (e) {} };
      if (document.fullscreenElement) go();
      else if (el.requestFullscreen) el.requestFullscreen({ navigationUI: 'hide' }).then(go, function () {});
    } catch (e) {}
  }
  function unlock() { try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (e) {} }
  function note(html) {
    var n = document.getElementById('pdNote'); if (n) n.remove();
    n = document.createElement('div'); n.id = 'pdNote'; n.innerHTML = '<div>' + html + '</div><button type="button">OK</button>';
    document.body.appendChild(n); var b = n.querySelector('button');
    b.addEventListener('click', function () { n.remove(); });
    setTimeout(function () { if (n.parentNode) n.remove(); }, 9000);
  }

  // V5 (Rory, Dec 2 2026): "the leaning is now opposite for the dirt bike". A per-vehicle TURN setting; the dirt bike
  // starts SWAPPED (PhoneDrive.init({ turnSwap: true })).
  function flipped() { var f = S.flip[PAGE]; return f === undefined ? !!st.opts.turnSwap : !!f; }
  function steer() {
    var Tl = T(); if (!Tl) return null;
    var o; try { o = Tl.read(); } catch (e) { return null; }
    if (!o.on) return null;
    var d = o.deg.roll, dz = 3, m = Math.abs(d);
    if (m <= dz) return 0;
    return (flipped() ? -1 : 1) * Math.sign(d) * Math.min(1, (m - dz) / Math.max(5, S.lock - dz));
  }

  function buildSettings(el) {
    if (!el) return; css();
    var box = document.createElement('div'); box.className = 'pdSet';
    box.innerHTML = '<button type="button" class="pdSl"></button><button type="button" class="pdLk" title="How far you turn the phone for full steering"></button>' +
      '<button type="button" class="pdTs" title="Which way the vehicle turns when you turn the phone (saved for this vehicle)"></button>' +
      '<button type="button" class="pdSd" title="Which edge of the screen the throttle slider sits on"></button>' +
      '<button type="button" class="pdFw" title="Which way you tilt the phone (top edge) to speed up, when tilt gas / brake is used"></button>';
    el.appendChild(box);
    var sl = box.querySelector('.pdSl'), lk = box.querySelector('.pdLk'), fw = box.querySelector('.pdFw');
    var sd = box.querySelector('.pdSd'), ts = box.querySelector('.pdTs');
    ts.addEventListener('click', function () { S.flip[PAGE] = !flipped(); save(); p(); });
    sd.addEventListener('click', function () { S.side = S.side === 'right' ? 'left' : 'right'; save(); applySlider(); p(); });
    fw.addEventListener('click', function () { S.fwd = S.fwd === 'flip' ? 'std' : 'flip'; save(); applyFwd(); p(); });
    function p() { sl.textContent = 'THROTTLE SLIDER: ' + (S.slider === 'on' ? 'ON' : 'OFF'); sl.classList.toggle('on', S.slider === 'on');
      lk.textContent = 'TURN TO STEER, FULL LOCK AT: ' + S.lock + '°';
      ts.textContent = 'TURN TO STEER DIRECTION: ' + (flipped() ? 'SWAPPED' : 'NORMAL');
      sd.textContent = 'SLIDER SIDE: ' + (S.side === 'right' ? 'RIGHT' : 'LEFT');
      fw.textContent = 'TILT GAS: ' + (S.fwd === 'flip' ? 'LEAN FORWARD = FASTER' : 'LEAN BACK = FASTER'); }
    sl.addEventListener('click', function () { S.slider = S.slider === 'on' ? 'off' : 'on'; save(); applySlider(); p(); });
    lk.addEventListener('click', function () { var a = [30, 45, 60, 90]; S.lock = a[(a.indexOf(S.lock) + 1) % a.length]; save(); p(); });
    p();
  }

  window.PhoneDrive = {
    version: 1,
    init: function (opts) { if (st.built) return; if (!phone()) return; if (document.body) build(opts); else document.addEventListener('DOMContentLoaded', function () { build(opts); }); },
    throttle: function () { return { held: st.held && S.slider === 'on', v: S.slider === 'on' ? st.v : 0 }; },
    steer: steer, sliderOn: function () { return st.built && S.slider === 'on'; }, turnOn: turnOn,
    buildSettings: buildSettings, zero: zero,
    // V9: a simulator's FIRST lesson (the one that teaches the startup) starts from scratch, 0 included
    resetZero: function () { setZeroed(false); paintTurn(); if (window.StartSteps) window.StartSteps.tick(); },
    zeroed: function () { return zeroed && turnOn(); },
    _set: function (raw, held) { st.held = !!held; setRaw(raw); }      // tests
  };
})();
