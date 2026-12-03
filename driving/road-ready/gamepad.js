// ==========================================================
//  ROAD READY - GAME CONTROLLER - V1 (car build 46 / moto build 43, Dec 3 2026)
//  Rory: "if you plug a normal USB game controller into your computer, it will take over a lot of controls",
//  "a settings thing so you can configure it for what type of control, but it would probably self-recognize".
//  Same approach as the other vehicles in driving/ (forklift, haul truck, boat) and Sky Ready (flight/sim.js f7):
//  the browser Gamepad API, auto-detected (USB or Bluetooth; Chrome / Edge / Firefox, Chrome on Android).
//  It plugs into sim.js through the tilt hook it already has (window.RR_TILT.step), so the car AND the motorcycle
//  (road-ready-moto/boot.js loads this file too) get it with no change to sim.js:
//    left stick = steering wheel (motorcycle: lean)   RT = gas / throttle   LT = brake (motorcycle: both brakes)
//    LB / RB = left / right signal                    A = seatbelt (motorcycle: helmet)     B = brake (hold)
//    X = headlights                                   Y = rear-view mirror (motorcycle: KICKSTAND)
//    D-pad up / down = shift gear up / down (P R N D ...)    D-pad left / right = look left / right (2 quick = shoulder check)
//    right stick: left / right = look, down = look behind, up = look ahead / rear-view mirror
//    press the left stick = clutch (hold; manual)     press the right stick = wipers (motorcycle: chase cam)
//    View (two squares) = MISTAKES list               Menu (three lines) = SETTINGS
//    motorcycle: B + LT held while stopped = PUSH BACK (like S + Space)
//  On a menu / card: D-pad picks a button, A presses it, B or Menu closes.
//  Like Sky Ready f7, every stick and trigger is IGNORED until it has really moved away from the value it showed
//  when the controller was first seen (some Bluetooth pads report a trigger as 0, -1 or 1 until it is first
//  pressed), so plugging in a controller never presses the gas. Dead zones on everything.
//  SETTINGS > Game controller: type (Auto / Gamepad / Steering wheel / Off), axes for a wheel, RE-CENTRE, live test.
//  When a controller is connected the key letters on the screen buttons change to the controller's buttons.
// ==========================================================
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var MOTO = !!(window.RR_VEHICLE && window.RR_VEHICLE.kind === 'moto');
  var SKEY = 'rr-pad';
  var SET = { type: 'auto', steer: 'auto', gas: 'auto', brake: 'auto' };
  try { Object.assign(SET, JSON.parse(localStorage.getItem(SKEY) || '{}')); } catch (e) {}
  var save = function () { try { localStorage.setItem(SKEY, JSON.stringify(SET)); } catch (e) {} };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var DZ = function (v, z) { z = z === undefined ? 0.15 : z; return Math.abs(v) < z ? 0 : (v - Math.sign(v) * z) / (1 - z); };
  var PAD = { on: false, id: '', kind: '', prev: [], steer: 0, gas: 0, brake: 0, active: false, steerT: -99, look: 0, wasOn: false };
  var CAL = { key: '', ax: [], bt: [] };
  window.RR_PAD = PAD;

  function getPad() { var ps = navigator.getGamepads ? navigator.getGamepads() : []; for (var i = 0; i < (ps || []).length; i++) { var g = ps[i]; if (g && g.connected) return g; } return null; }
  function padName(id) { var n = String(id || '').replace(/\(.*?\)/g, '').replace(/\s+/g, ' ').trim(); return /xbox|xinput|045e/i.test(id) ? 'Xbox controller' : /054c|dualshock|dualsense|playstation/i.test(id) ? 'PlayStation controller' : (n || 'Game controller'); }
  function padKind(gp) {
    if (SET.type === 'gamepad' || SET.type === 'wheel') return SET.type;
    if (gp.mapping === 'standard') return 'gamepad';
    return /wheel|g29|g920|g923|g27|driving force|racing|t150|t300|tmx|fanatec|momo/i.test(gp.id) ? 'wheel' : 'gamepad';
  }
  var ROAD = function () { return window.ROAD || null; };
  var P = function () { var r = ROAD(); return r && r.P; };
  function act(a) { var r = ROAD(); if (r && r.act) r.act(a); }

  // ---- calibration: the resting value of every axis and button, and whether it has really moved yet
  function cal(gp, dt) {
    var ax = gp.axes || [], b = gp.buttons || [], key = gp.index + '|' + gp.id + '|' + ax.length + '|' + b.length, nonStd = gp.mapping !== 'standard';
    if (CAL.key !== key) { CAL.key = key; CAL.ax = []; CAL.bt = []; }
    for (var i = 0; i < ax.length; i++) {
      var v = +ax[i] || 0, c = CAL.ax[i];
      if (!c) c = CAL.ax[i] = { rest: v, moved: false, last: v, still: 0 };
      c.still = Math.abs(v - c.last) < 0.01 ? c.still + dt : 0; c.last = v;
      if (!c.moved) { if (Math.abs(v - c.rest) > 0.3) c.moved = true; else c.rest = v; }
      else if (nonStd && c.still > 1.5 && Math.abs(v - c.rest) > 0.3 && Math.abs(v) > 0.9) { c.rest = v; c.moved = false; c.pinned = true; }   // stuck at one end: a pedal / trigger resting there
      if (c.pinned && Math.abs(v) < 0.15) { c.rest = v; c.pinned = false; }
    }
    for (var j = 0; j < b.length; j++) {
      var x = b[j], bv = x ? (typeof x === 'object' ? (+x.value || (x.pressed ? 1 : 0)) : +x) : 0, d = CAL.bt[j];
      if (!d) d = CAL.bt[j] = { rest: bv, moved: false };
      if (!d.moved) { if (Math.abs(bv - d.rest) > 0.2) d.moved = true; else d.rest = bv; }
    }
  }
  function axV(gp, i, dz) { var c = CAL.ax[i]; if (i < 0 || !c || !c.moved || i >= gp.axes.length || Math.abs(c.rest) > 0.5) return 0; return DZ(clamp(gp.axes[i] - c.rest, -1, 1), dz); }
  function trigAx(gp, i) { var c = CAL.ax[i]; if (i < 0 || !c || !c.moved || i >= gp.axes.length) return 0; var v = Math.abs(gp.axes[i] - c.rest) / 2; return v < 0.06 ? 0 : clamp((v - 0.06) / 0.94, 0, 1); }
  function btV(gp, i) { var c = CAL.bt[i], x = gp.buttons[i]; if (!c || !c.moved || !x) return 0; var v = typeof x === 'object' ? (+x.value || (x.pressed ? 1 : 0)) : +x; return v < 0.08 ? 0 : (v - 0.08) / 0.92; }
  function down(gp, i) { var c = CAL.bt[i], x = gp.buttons[i]; if (!c || !c.moved || !x) return false; return typeof x === 'object' ? (!!x.pressed || x.value > 0.5) : x > 0.5; }
  function axesMap() {      // not-standard: which axes are sticks (rest near 0) and which are pedals / triggers (rest near an end)
    var sticks = [], trig = [];
    CAL.ax.forEach(function (c, i) { if (Math.abs(c.rest) > 1.05) return; if (Math.abs(c.rest) > 0.5) trig.push(i); else sticks.push(i); });
    return { sx: SET.steer !== 'auto' ? +SET.steer : (sticks[0] !== undefined ? sticks[0] : 0), rx: sticks[2] !== undefined ? sticks[2] : -1, ry: sticks[3] !== undefined ? sticks[3] : -1,
      gas: SET.gas !== 'auto' ? +SET.gas : (trig[0] !== undefined ? trig[0] : -1), brake: SET.brake !== 'auto' ? +SET.brake : (trig[1] !== undefined ? trig[1] : -1) };
  }

  // ---- a menu or card is open: D-pad picks a button, A presses it, B / Menu closes
  function openCard() {
    var ov = document.querySelectorAll('.over'); for (var i = 0; i < ov.length; i++) if (!ov[i].hidden && getComputedStyle(ov[i]).display !== 'none') return ov[i];
    var sp = $('setPanel'); if (sp && !sp.hidden) return sp;
    return null;
  }
  function closeCard(el) {
    if (el.id === 'setPanel') { var sb = $('setBtn'); if (sb) sb.click(); return; }
    var c = el.querySelector('#scenClose, #mlistClose'); if (c) { c.click(); return; }
    if (el.id === 'scen' || el.id === 'mlist') el.hidden = true;
  }
  function cardNav(el, edge) {
    var bs = [].slice.call(el.querySelectorAll('button, select')).filter(function (b) { return b.offsetParent !== null && !b.disabled; });
    var i = bs.indexOf(document.activeElement);
    var move = function (d) { if (!bs.length) return; var n = i < 0 ? 0 : (i + d + bs.length) % bs.length; bs[n].focus(); };
    edge(12, function () { move(-1); }); edge(14, function () { move(-1); }); edge(13, function () { move(1); }); edge(15, function () { move(1); });
    edge(0, function () { var f = i >= 0 ? bs[i] : bs[0]; if (f && f.tagName === 'BUTTON') f.click(); });
    edge(1, function () { closeCard(el); }); edge(9, function () { closeCard(el); });
  }

  // ---- every frame
  var lastT = performance.now(), rsPrev = { x: 0, y: 0 };
  function poll() {
    var t = performance.now(), dt = Math.min(0.1, (t - lastT) / 1000); lastT = t;
    var gp = getPad(); PAD.on = !!gp && SET.type !== 'off';
    if (PAD.on !== PAD.wasOn) { PAD.wasOn = PAD.on; hints(); }
    if (!PAD.on) { PAD.active = false; PAD.gas = PAD.brake = PAD.steer = 0; requestAnimationFrame(poll); return; }
    cal(gp, dt);
    PAD.id = gp.id; var kind = PAD.kind = padKind(gp), b = gp.buttons || [];
    var dn = function (i) { return down(gp, i); }, edge = function (i, fn) { if (dn(i) && !PAD.prev[i]) fn(); };
    var steer = 0, gas = 0, brake = 0, rx = 0, ry = 0;
    if (kind === 'wheel') { var mw = axesMap(); steer = axV(gp, mw.sx, 0.02); gas = trigAx(gp, mw.gas); brake = trigAx(gp, mw.brake); }
    else if (gp.mapping === 'standard') { steer = axV(gp, 0, 0.12); gas = btV(gp, 7); brake = btV(gp, 6); rx = axV(gp, 2, 0.5); ry = axV(gp, 3, 0.5); }
    else { var m = axesMap(); steer = axV(gp, m.sx, 0.12); gas = trigAx(gp, m.gas); brake = trigAx(gp, m.brake); rx = axV(gp, m.rx, 0.5); ry = axV(gp, m.ry, 0.5); }
    if (dn(1)) brake = 1;                                   // B = brake
    PAD.steer = steer; PAD.gas = gas; PAD.brake = brake;
    if (steer) PAD.steerT = t;
    // the start overview (routemap.js) and the GOAL card close on the first key or tap: the first button / pedal does the same
    var anyBtn = b.some(function (x, i) { return dn(i) && !PAD.prev[i]; }), anyIn = anyBtn || steer || gas > 0.02 || brake > 0.02;
    var ov = $('rrOv'), goal = $('goal');
    if (anyIn && goal && !goal.hidden) goal.hidden = true;
    if (anyIn && ov && !ov.hidden) { ov.click(); PAD.prev = b.map(function (x, i) { return dn(i); }); requestAnimationFrame(poll); return; }
    var card = openCard();
    var p = P();
    if (card) cardNav(card, edge);
    else if (p) {
      var any = gas > 0.02 || brake > 0.02 || steer;
      if (any && ROAD() && !ROAD().started) ROAD().start();
      edge(0, function () { act('BELT'); });
      edge(2, function () { act('LIGHTS'); });
      edge(3, function () { if (MOTO) { var r = ROAD(); if (r && r.start) r.start(); if (r && r.shift) r.shift('P'); } else act('MIR_rear'); });
      edge(4, function () { act('SIGL'); }); edge(5, function () { act('SIGR'); });
      edge(12, function () { act('G_UP'); }); edge(13, function () { act('G_DOWN'); });
      edge(14, function () { act('LOOKL'); }); edge(15, function () { act('LOOKR'); });
      edge(11, function () { act(MOTO ? 'CHASE' : 'WIPER'); });
      edge(8, function () { var mb = $('mistBtn'); if (mb) mb.click(); });
      edge(9, function () { var sb = $('setBtn'); if (sb) sb.click(); });
      // right stick flicks: look (one flick = one tap of the LOOK button)
      if (rx < -0.6 && rsPrev.x >= -0.6) act('LOOKL'); if (rx > 0.6 && rsPrev.x <= 0.6) act('LOOKR');
      if (ry > 0.6 && rsPrev.y <= 0.6) act('SHOULDER'); if (ry < -0.6 && rsPrev.y >= -0.6) act('LOOKC');
      // clutch (hold), motorcycle push back (B + LT)
      var r2 = ROAD(); if (r2 && 'keyClutch' in r2) { var cl = dn(10); if (cl !== !!PAD.clutch) { PAD.clutch = cl; r2.keyClutch = cl; } }
      if (MOTO) { var pb = dn(1) && btV(gp, 6) > 0.5; if (pb !== !!PAD.push) { PAD.push = pb; p.pushBack = pb; } }
    }
    rsPrev = { x: rx, y: ry };
    PAD.active = !!(steer || gas > 0.02 || brake > 0.02 || rx || ry || b.some(function (x, i) { return dn(i); }));
    PAD.prev = b.map(function (x, i) { return dn(i); });
    var sp = $('setPanel'); if (sp && !sp.hidden) testView(gp);
    requestAnimationFrame(poll);
  }

  // ---- into sim.js through the tilt hook (car: wheel / gas / brake; motorcycle: P.tilt.steer = lean, sGas / sBrake)
  var T0 = window.RR_TILT || { step: function () { return { on: false, wheel: 0, gas: 0, brake: 0, sGas: 0, sBrake: 0 }; }, wantsStart: function () { return false; } };
  var origStep = T0.step, origWants = T0.wantsStart;
  window.RR_TILT = Object.assign({}, T0, {
    step: function (Pl, dt, ctx) {
      var out = origStep.call(T0, Pl, dt, ctx) || { on: false, wheel: 0, gas: 0, brake: 0, sGas: 0, sBrake: 0 };
      if (!PAD.on || openCard()) return out;
      var steering = !!PAD.steer || performance.now() - PAD.steerT < 800;      // the stick steers while you use it (and just after you let go)
      var s = PAD.kind === 'wheel' ? PAD.steer : Math.sign(PAD.steer) * Math.pow(Math.abs(PAD.steer), 1.4);
      out.sGas = Math.max(out.sGas || 0, PAD.gas); out.sBrake = Math.max(out.sBrake || 0, PAD.brake);
      if (steering) { out.on = true; out.wheel = s * 450; out.gas = 0; out.brake = 0; }
      if (!window.Tilt && !steering && PAD.gas <= 0.02 && PAD.brake <= 0.02) Pl.tilt = null;   // no tilt module: nothing left over
      if (steering || PAD.gas > 0.02 || PAD.brake > 0.02) Pl.tilt = { on: steering, steer: steering ? s : 0, fwd: PAD.gas - PAD.brake, gas: 0, brake: 0, sGas: out.sGas, sBrake: out.sBrake };
      return out;
    },
    wantsStart: function () { return (origWants ? origWants.call(T0) : false) || (PAD.on && (PAD.gas > 0.05 || PAD.brake > 0.05 || !!PAD.steer)); },
  });

  // ---- on-screen hints: the key letters on the screen buttons become the controller's buttons
  var PADKEY = MOTO
    ? { K: 'A', H: 'X', C: 'L3', E: 'RB', Q: 'LB', S: 'LT', W: 'RT', G: 'D▲', F: 'LT', P: 'Y', A: 'L◀', D: 'L▶', 'S+Spc': 'B+LT', '←': 'D◀', '→': 'D▶', '↑': 'R▲', T: 'R3' }
    : { K: 'A', H: 'X', J: '', C: 'L3', E: 'RB', Q: 'LB', S: 'LT', W: 'RT', G: 'D▼', F: 'R3', '←': 'D◀', '→': 'D▶', '↑': 'R▲' };
  function hints() {
    document.body.classList.toggle('rrPad', PAD.on);
    var ks = document.querySelectorAll('#controls kbd, #top kbd, .top kbd, #shifter kbd, #stalk kbd, #wstalk kbd, button kbd, #gas kbd');
    for (var i = 0; i < ks.length; i++) {
      var k = ks[i]; if (k.closest('#setPanel')) continue;
      if (k.dataset.key === undefined) k.dataset.key = k.textContent;
      var pk = PADKEY[k.dataset.key];
      k.textContent = PAD.on && pk ? pk : k.dataset.key;
      k.classList.toggle('padk', PAD.on && !!pk);
    }
    var ti = $('padChip'); if (ti) ti.hidden = !PAD.on;
    if (PAD.on) toast('Controller connected: ' + padName(PAD.id) + '. Left stick ' + (MOTO ? 'leans' : 'steers') + ', RT ' + (MOTO ? 'throttle' : 'gas') + ', LT brake. Menu = SETTINGS (button list there).', 5);
    else if (PAD.id) toast('Controller disconnected. Keyboard and screen controls are back.', 3);
  }
  var toastT = 0;
  function toast(text, sec) {
    var el = $('padToast'); if (!el) return;
    el.textContent = text; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { el.hidden = true; }, (sec || 3) * 1000);
  }

  // ---- SETTINGS > Game controller
  var MAP_TXT = MOTO
    ? '<b>Xbox / PlayStation:</b> left stick = lean · RT = throttle · LT = both brakes · B = brake (hold; B + LT while stopped = PUSH BACK) · LB / RB = left / right signal · A = helmet · X = headlight · Y = KICKSTAND · D-pad up / down = shift gear · D-pad left / right = look left / right (2 quick = head check) · right stick = look · press the left stick = clutch (manual) · press the right stick = chase cam · View = mistakes · Menu = SETTINGS.'
    : '<b>Xbox / PlayStation:</b> left stick = steering wheel · RT = gas · LT = brake · B = brake (hold) · LB / RB = left / right signal · A = seatbelt · X = headlights · Y = rear-view mirror · D-pad up / down = shift gear (P R N D) · D-pad left / right = look left / right (2 quick = shoulder check) · right stick: left / right = look, down = look behind, up = ahead · press the left stick = clutch (manual) · press the right stick = wipers · View = mistakes · Menu = SETTINGS.';
  function axisOpts(sel) { var h = '<option value="auto">Auto</option>'; for (var i = 0; i < 8; i++) h += '<option value="' + i + '"' + (String(sel) === String(i) ? ' selected' : '') + '>axis ' + i + '</option>'; return h; }
  function buildUI() {
    var sp = $('setPanel'); if (!sp || $('padSet')) return;
    var d = document.createElement('div'); d.id = 'padSet';
    d.style.cssText = 'border-top:1px solid #3a4b63;padding-top:6px;display:flex;flex-direction:column;gap:6px;white-space:normal';
    d.innerHTML = '<b>Game controller (USB or Bluetooth)</b>' +
      '<label>Type <select id="padType"><option value="auto">Auto (recognise it)</option><option value="gamepad">Xbox / PlayStation / gamepad</option><option value="wheel">Steering wheel and pedals</option><option value="off">Off (ignore controllers)</option></select></label>' +
      '<label>Wheel: steering axis <select id="padSteerAx">' + axisOpts(SET.steer) + '</select></label>' +
      '<label>Wheel: gas pedal axis <select id="padGasAx">' + axisOpts(SET.gas) + '</select></label>' +
      '<label>Wheel: brake pedal axis <select id="padBrakeAx">' + axisOpts(SET.brake) + '</select></label>' +
      '<div><button id="padRecentre" type="button">RE-CENTRE THE CONTROLLER</button> <small>(let go of the sticks, triggers and pedals first)</small></div>' +
      '<div id="padTest" style="font-size:12px;line-height:1.5;background:rgba(0,0,0,.3);border-radius:8px;padding:6px 8px">No controller yet. Plug it in (or pair it by Bluetooth), then press any button on it.</div>' +
      '<div style="font-size:12px;color:#cfe0f4">' + MAP_TXT + ' On a menu: D-pad picks a button, A presses it, B closes. A stick, trigger or pedal is ignored until you first move it, so connecting a controller never presses the gas.</div>';
    var help = sp.querySelector('.help'); if (help) sp.insertBefore(d, help); else sp.appendChild(d);
    $('padType').value = SET.type;
    var wire = function (id, k) { $(id).addEventListener('change', function (e) { SET[k] = e.target.value; save(); CAL.key = ''; e.target.blur(); }); };
    wire('padType', 'type'); wire('padSteerAx', 'steer'); wire('padGasAx', 'gas'); wire('padBrakeAx', 'brake');
    $('padRecentre').addEventListener('click', function (e) { CAL.key = ''; toast('Controller re-centred.', 2); e.target.blur(); });
    var ui = document.createElement('div'); ui.id = 'padToast'; ui.hidden = true;
    ui.style.cssText = 'position:fixed;left:50%;top:52px;transform:translateX(-50%);z-index:30;max-width:min(640px,calc(100vw - 24px));background:rgba(14,32,58,.95);border:2px solid #3d79c4;border-radius:10px;padding:6px 12px;font:700 13px/1.35 system-ui,sans-serif;color:#fff;pointer-events:none;text-align:center';
    document.body.appendChild(ui);
    var st = document.createElement('style');
    st.textContent = 'body.rrPad kbd.padk{background:#16a34a;border-color:#7ee2a0;color:#fff}#padToast[hidden]{display:none}';
    document.head.appendChild(st);
  }
  function testView(gp) {
    var el = $('padTest'); if (!el) return;
    var ax = (gp.axes || []).map(function (v, i) { var c = CAL.ax[i] || {}; return '<span>axis ' + i + ': <b>' + (+v).toFixed(2) + '</b>' + (c.moved ? '' : ' <i>(not moved yet)</i>') + '</span>'; }).join(' · ');
    var bt = (gp.buttons || []).map(function (x, i) { return x && x.pressed ? i : null; }).filter(function (x) { return x !== null; });
    el.innerHTML = '<b>' + padName(gp.id) + '</b> · ' + (PAD.kind === 'wheel' ? 'steering wheel' : 'gamepad') + (gp.mapping === 'standard' ? ' · standard layout' : ' · not a standard layout') +
      '<br>' + (MOTO ? 'Lean' : 'Steer') + ' <b>' + PAD.steer.toFixed(2) + '</b> · gas <b>' + Math.round(PAD.gas * 100) + '%</b> · brake <b>' + Math.round(PAD.brake * 100) + '%</b>' +
      '<br>Buttons pressed: <b>' + (bt.length ? bt.join(', ') : 'none') + '</b><br><small>' + ax + '</small>';
  }
  addEventListener('gamepadconnected', function () { CAL.key = ''; });
  addEventListener('gamepaddisconnected', function () { CAL.key = ''; });
  function go() { buildUI(); requestAnimationFrame(poll); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
