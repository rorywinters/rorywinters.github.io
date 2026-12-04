// ROAD READY - TILT TO DRIVE + VIBRATION (build 47, Dec 4 2026: the car's start steps moved to sim.js; build tilt; build pd: phone THROTTLE SLIDER + TURN TO STEER + 0, Dec 2 2026)
// Glue between sim.js and the shared site modules /assets/tilt.js and /assets/haptics.js.
// sim.js calls (lines marked 'build tilt'):
//   RR_TILT.step(P, dt, { gravel, auto, moto })  every sim step -> { on, wheel, gas 0..1, brake 0..1 }
//       it also puts P.tilt = { on, steer -1..1, fwd -1..1, gas, brake } on the player, so the MOTORCYCLE
//       (VEH.step) can use P.tilt.steer as its lean input and P.tilt.gas / P.tilt.brake for throttle / brake.
//   RR_TILT.wantsStart()                          true when a tilt forward / back should start the drive
//   RR_HAPTIC.mistake(title, testMode)            every counted mistake -> crash / bump / mistake buzz
// Car mapping: tilt left / right = the steering wheel (tilt wins over the touch wheel while it's on),
// tilt forward = gas (proportional), tilt back = brake (proportional; a strong tilt back = firm brake),
// near neutral = coast (an automatic holds itself still below about 5 km/h, like auto-hold).
(function () {
  'use strict';
  var T = window.Tilt, H = window.Haptics;
  if (!T || !H) return;
  var coarse = false; try { coarse = matchMedia('(pointer: coarse)').matches; } catch (e) {}
  var lastStep = 0, prev = { belt: null, stalled: false, signal: 0, blinkOn: false }, blinkT = 0;

  function step(P, dt, ctx) {
    ctx = ctx || {}; lastStep = performance.now();
    var r = T.read(), out = { on: false, wheel: 0, gas: 0, brake: 0, sGas: 0, sBrake: 0 };
    // build pd (Rory, Dec 2 2026): /assets/phonedrive.js. THROTTLE SLIDER (left edge): up = gas, down = brake, springs
    // back to coast. TURN TO STEER: hold the phone like a steering wheel / handlebars; 0 = straight; full lock = setting.
    var PD = window.PhoneDrive, sl = PD && PD.sliderOn() ? PD.throttle().v : 0, ps = PD && r.on ? PD.steer() : null;
    out.sGas = Math.max(0, sl); out.sBrake = Math.max(0, -sl);
    if (r.on) {
      var s = ps !== null ? ps : r.steer, f = r.fwd;
      out.on = true;
      out.wheel = Math.sign(s) * Math.pow(Math.abs(s), 1.4) * 450;           // finer near the centre, full lock at full tilt
      if (f > 0) out.gas = f;
      else if (f < 0) out.brake = Math.min(1, -f * 1.15);                     // strong tilt back = firm brake
      else if (ctx.auto && Math.abs(P.v) < 1.5 && !out.sGas) out.brake = 0.35;  // neutral, nearly stopped: hold still (automatic only)
    }
    P.tilt = { on: out.on, steer: out.on ? s : 0, fwd: out.on ? r.fwd : 0, gas: out.gas, brake: out.brake, sGas: out.sGas, sBrake: out.sBrake };
    // ---- vibration watchers ----
    if (P.belt && prev.belt === false) H.play('tap');                         // seatbelt click
    prev.belt = !!P.belt;
    if (P.stalled && !prev.stalled) H.play('stallShake');
    prev.stalled = !!P.stalled;
    H.rumble(!!ctx.gravel && Math.abs(P.v) > 1, Math.abs(P.v) > 14 ? 'rumbleHard' : 'rumble');   // gravel
    if (P.signal && H.option('signalTick')) {                                 // optional tick with the blinker (off by default)
      blinkT += dt; var onNow = Math.floor(blinkT * 2.5) % 2 === 0;
      if (onNow && !prev.blinkOn) H.play('tick'); prev.blinkOn = onNow;
    } else { blinkT = 0; prev.blinkOn = false; }
    return out;
  }
  function wantsStart() { var r = T.read(); return r.on && Math.abs(r.fwd) > 0.25; }
  // the rumble stops when the sim stops stepping (paused, menu open, drive over)
  setInterval(function () { if (performance.now() - lastStep > 300) H.rumble(false); }, 250);

  function mistake(title, testMode) {
    var t = String(title || '').toUpperCase();
    if (/CRASH|HIT A PERSON|YOU HIT|DEER|COW|ANIMAL/.test(t)) return H.play('crash');
    if (/CURB|ISLAND|SHOULDER|DITCH|OFF THE ROAD/.test(t)) return H.play('bump');
    if (!testMode) return H.play('mistake');                                 // TEST mode shows nothing until the finish card
    return false;
  }

  // ---- SETTINGS: Tilt to drive (phones only) and Vibration ----
  function buildUI() {
    var panel = document.getElementById('setPanel');
    if (!panel || document.getElementById('tiltBox')) return;
    var showTilt = T.available(), showVib = coarse;
    if (!showTilt && !showVib) return;                                        // laptop: nothing to show
    var css = document.createElement('style');
    css.textContent = '#tiltBox{display:flex;flex-direction:column;gap:6px;background:#1d2530;border:1px solid #3a4b63;border-radius:8px;padding:7px 8px}' +
      '#tiltBox .tRow{display:flex;flex-wrap:wrap;gap:6px;align-items:center}#tiltBox select{max-width:72%}';
    document.head.appendChild(css);
    var box = document.createElement('div'); box.id = 'tiltBox';
    if (showTilt) {
      var tp = document.createElement('div'); tp.id = 'tiltPanel'; box.appendChild(tp);
      T.buildPanel(tp, { title: 'TILT TO DRIVE', help: 'Tilt forward = gas, tilt back = brake (more tilt = harder), tilt left / right = steer. The buttons still work.' });
    }
    if (showVib) {
      var vr = document.createElement('div'); vr.className = 'tRow';
      vr.innerHTML = '<button type="button" id="vibBtn"></button><button type="button" id="tickBtn" title="A tiny tick with each blink of the turn signal"></button>';
      box.appendChild(vr);
      var vb = vr.querySelector('#vibBtn'), tb = vr.querySelector('#tickBtn');
      var paint = function () {
        if (!H.supported()) { vb.textContent = 'VIBRATION: not on this phone'; vb.disabled = true; tb.hidden = true; return; }
        vb.textContent = 'VIBRATION: ' + (H.enabled() ? 'ON' : 'OFF'); vb.classList.toggle('on', H.enabled());
        tb.textContent = 'SIGNAL TICK: ' + (H.option('signalTick') ? 'ON' : 'OFF'); tb.classList.toggle('on', H.option('signalTick')); tb.disabled = !H.enabled();
      };
      vb.addEventListener('click', function () { H.setEnabled(!H.enabled()); paint(); vb.blur(); });
      tb.addEventListener('click', function () { H.option('signalTick', !H.option('signalTick')); if (H.option('signalTick')) H.play('tick'); paint(); tb.blur(); });
      paint();
    }
    var PD = window.PhoneDrive;
    if (PD) { PD.init({ mode: 'twoway', fwdLabel: '▲ GAS', revLabel: 'BRAKE ▼', knob: ['GAS', 'BRAKE', 'COAST'], brake: true, turnSwap: true }); PD.buildSettings(box); }
    // Dec 4 2026 (Rory): flashing yellow START STEPS arrows (/assets/startsteps.js): 0 first, then the seatbelt / helmet.
    // build 47: the CAR's steps (seatbelt, brake + shift) moved into sim.js; only the motorcycle registers here (unchanged).
    if (window.RR_VEHICLE && window.RR_VEHICLE.kind === 'moto') (window.StartStepsQ = window.StartStepsQ || []).push({ steps: [
      { id: 'belt', el: '#beltBtn', need: function () { var R = window.ROAD; return !!(R && R.P && !R.P.belt); },
        text: function () { return window.RR_VEHICLE && window.RR_VEHICLE.kind === 'moto' ? 'Put your <b>HELMET</b> on and fasten it first.' : 'Buckle your <b>SEATBELT</b> first.'; } }] });
    var help = panel.querySelector('.help');
    panel.insertBefore(box, help || null);
    if (showTilt) T.mountIndicator(document.body, { id: 'tiltInd', label: function (o) {
      return o.fwd > 0.02 ? 'GAS ' + Math.round(o.fwd * 100) + '%' : o.fwd < -0.02 ? 'BRAKE ' + Math.round(Math.min(1, -o.fwd * 1.15) * 100) + '%' : 'COAST'; } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildUI); else buildUI();

  window.RR_TILT = { step: step, wantsStart: wantsStart };
  window.RR_HAPTIC = { mistake: mistake };
})();
