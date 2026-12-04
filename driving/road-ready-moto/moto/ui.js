// ==========================================================
//  ROAD READY MOTORCYCLE - CONTROLS AND SCREEN - V6 (moto build 45, Dec 4 2026)
//  V6 (Rory, Dec 4 2026, on his phone):
//   * "Once you decide that you're on your phone and you can steer it that way, then you should get rid of all the
//     things that are not necessary": once turn-to-steer is on and zeroed, the THROTTLE (slider and lever), the 0 button,
//     TURN TO STEER and the LEAN pad are hidden (body.motoPhone), engine on or off. SETTINGS > RE-ZERO PHONE stays.
//   * "The mirrors are a little bit too tall": shorter mirrors (same width, both sides the same).
//   * "there's no way to shoulder check ... a finger motion on the screen ... a little thing on the left-hand side":
//     phones get a bigger LOOK pad on the left (◀ LOOK / LOOK ▶) and a finger swipe left / right on the open road.
//     1 tap or swipe = quick glance, 2 = shoulder check, and the head comes back by itself.
//   * START STEPS arrows (/assets/startsteps.js): 0, HELMET, KILL switch to RUN, START, HEADLIGHT, in that order.
//     Every lesson starts with the bike shut down (moto/physics.js V8); the phone zero is kept between lessons.
//  boot.js copies the car page's top bar, SETTINGS, mirrors, controls and cards,
//  then adapt() turns them into a motorcycle's (before sim.js loads, so sim.js
//  wires the new buttons with data-a the same way):
//   * HELMET (K) instead of SEATBELT, a red HELMET light on the dash
//   * THROTTLE slider (was GAS), FRONT BRAKE (F) and REAR BRAKE (V) buttons
//   * LEAN pad: drag the handlebars left / right (or tilt the phone, SETTINGS)
//   * CLUTCH (C) and a gear lever 1-N-2-3-4-5 (or AUTOMATIC)
//   * two symmetrical mirrors, no rear-view mirror, no wipers, no cruise
//   * VISOR (Y) wipes rain off the visor; CHASE CAM (T); HORIZON tilts / level
//   LOOK taps: 45 deg steps, twice = head (shoulder) check; build 37: the head comes back to the front by itself.
// ==========================================================
const V = window.RR_VEHICLE;
const $ = (id) => document.getElementById(id);
function coarse() { try { return matchMedia('(pointer: coarse)').matches || /[?&]pd=1\b/.test(location.search); } catch (e) { return false; } }   // V6: phone / tablet

const CSS = `
  /* moto: two mirrors on stalks from the bar ends (build 38: rectangular, so the picture fills the frame; view.js places them on the stalks); no rear-view mirror */
  #mirrorRear { display: none !important; }
  #mirrorLeft, #mirrorRight { border: 6px solid #17181a !important; border-radius: 7px !important; }
  /* V6 (Rory: "The mirrors are a little bit too tall"): about 2/3 the height they were (9vw / 8.5vw), same width */
  #mirrorLeft.ahead, #mirrorRight.ahead { top: 40% !important; width: 15vw !important; height: 6vw !important; max-width: 210px !important; max-height: 84px !important; }
  #mirrorLeft.ahead { left: 2% !important; } #mirrorRight.ahead { right: 2% !important; }
  @media (max-height: 520px) { #mirrorLeft.ahead, #mirrorRight.ahead { top: 19% !important; height: 5.6vw !important; } }
  /* V6: the engine: KILL switch (OFF / RUN) and START, on the right grip side */
  #motoEng { position: absolute; left: calc(var(--cx) + 250px); bottom: 136px; display: flex; gap: 6px; z-index: 3; }
  #motoEng button { width: 66px; height: 48px; padding: 2px; font-size: 12px; line-height: 1.1; background: rgba(40,44,50,.9); }
  #killBtn { background: rgba(150,25,25,.92) !important; } #killBtn.on { background: rgba(21,128,61,.92) !important; }
  #startBtn.on { background: rgba(21,128,61,.92) !important; }
  @media (max-width: 1000px) { #motoEng { left: calc(var(--cx) + 112px); bottom: 74px; } #motoEng button { width: 54px; height: 44px; font-size: 10px; } }
  /* V6 phones (sideways): a bigger LOOK pad on the left: ◀ LOOK / LOOK ▶ (AHEAD isn't needed: the head comes back by itself) */
  @media (pointer: coarse) and (orientation: landscape) {
    #leftPad { grid-template-columns: 1fr 1fr !important; width: 156px !important; gap: 5px !important; bottom: 8px !important; }
    #leftPad #lookC { display: none !important; }
    #leftPad #lookL, #leftPad #lookR { height: 58px; font-size: 14px !important; font-weight: 900; padding: 2px !important; background: rgba(44,108,181,.85); }
    #leftPad #lookL.on, #leftPad #lookR.on { background: #ffd84a; color: #111; }
    #leftPad #clutchBtn { grid-column: span 2 !important; }
    #lookHelp { display: block !important; }
    #pushBtn, #standBtn { left: calc(var(--cx) - 262px) !important; }
    #sigStalk { left: calc(var(--cx) - 196px) !important; }     /* clear of KICKSTAND */
  }
  #lookHelp { display: none; grid-column: 1 / -1; order: -1; font: 800 10px/1.2 system-ui, sans-serif; color: #e8eef6; text-shadow: 0 1px 2px #000; text-align: center; pointer-events: none; }
  /* V6: phone steering on and zeroed: hide what isn't needed (stays hidden with the engine off too, and between lessons) */
  body.motoPhone #pdSlider, body.motoPhone #gas, body.motoPhone #pdZero, body.motoPhone #pdTurnBtn, body.motoPhone #leanPad { display: none !important; }
  body.motoPhone.motoMove.motoRun #motoEng { display: none !important; }
  #wiperStalk, #wheelWrap, #cruiseBtn, #classBtn, #classBox, .motoHide { display: none !important; }
  /* LEAN pad: the handlebars, centred under the view */
  #leanPad { position: absolute; left: var(--cx); bottom: 86px; width: 300px; height: 74px; transform: translateX(-50%); touch-action: none; cursor: ew-resize;
    background: rgba(25,27,30,.55); border: 2px solid #4b4f55; border-radius: 37px; }
  #leanPad svg { position: absolute; inset: 0; width: 100%; height: 100%; transition: transform .05s; }
  #leanPad .lbl { position: absolute; left: 0; right: 0; bottom: -17px; text-align: center; font-size: 11px; font-weight: 800; color: #ccc; text-shadow: 0 1px 2px #000; pointer-events: none; }
  #leanPad .dot { position: absolute; top: 50%; left: 50%; width: 30px; height: 30px; margin: -15px 0 0 -15px; border-radius: 50%; background: #ffd84a; box-shadow: 0 0 8px #000; pointer-events: none; }
  #leanRead { position: absolute; left: var(--cx); bottom: 166px; transform: translateX(-50%); font: 800 12px system-ui, sans-serif; color: #e8eef6; text-shadow: 0 1px 3px #000; pointer-events: none; white-space: nowrap; }
  #leanRead b { color: #ffd84a; } #leanRead .cs { color: #7fe08a; }
  #brakeBtn { left: calc(var(--cx) - 238px) !important; width: 96px !important; height: 70px !important; font-size: 14px !important; }
  #rearBtn { position: absolute; left: calc(var(--cx) - 132px); bottom: 6px; width: 84px; height: 70px; background: #7a3a12; font-size: 13px; z-index: 2; }
  #rearBtn.on { background: #e8792c; }
  #gas { left: calc(var(--cx) + 60px) !important; height: 76px !important; width: 110px !important; }
  #gas span { top: 4px !important; }
  #shifter { flex-direction: column; }
  #shifter button[data-mg] { width: 40px; padding: 2px 0; font-size: 14px; background: transparent; color: #888; }
  #shifter button[data-mg].on { background: #e8e8e8; color: #111; }
  #shifter button[data-mg][hidden] { display: none; }
  #dashN { font-size: 11px; font-weight: 800; color: #4a5568; } #dashN.lit { color: #3dff5a; text-shadow: 0 0 6px #3dff5a; }
  #motoFoot { position: fixed; left: 50%; bottom: 196px; transform: translateX(-50%); font: 800 12px system-ui, sans-serif; color: #ffd84a; background: rgba(20,22,26,.8); padding: 3px 8px; border-radius: 6px; pointer-events: none; z-index: 3; }
  #motoFoot[hidden] { display: none; }
  /* build 38 (Rory): the dash box is for the GPS (now / Then / After that) and the speed limit; speed, gear and the warning lamps are on the bike's own cluster */
  #dashPanel { display: flex !important; flex-direction: row; align-items: flex-start; gap: 6px; }
  #dashRow { order: 2; margin: 0 !important; flex: none; }
  #dashRow > :not(#limitBox), #dashLamps { display: none !important; }
  #gps { order: 1; flex: 1; min-width: 0; }
  #gpsText { font-size: 13px; }
  /* build 38: PUSH BACK (no reverse on a motorcycle): hold it, or hold S + Space */
  #pushBtn { position: absolute; left: calc(var(--cx) - 330px); bottom: 6px; width: 84px; height: 56px; background: #3d4656; font-size: 12px; z-index: 2; }
  #pushBtn.on { background: #8fa3c4; color: #111; }
  /* MOTO-ALL: KICKSTAND (P) above PUSH BACK: neutral + kickstand = parked (no Park on a bike) */
  #standBtn { position: absolute; left: calc(var(--cx) - 330px); bottom: 68px; width: 84px; height: 40px; background: #3d4656; font-size: 11px; z-index: 2; }
  #standBtn.on { background: #3dff5a; color: #111; }
  #motoPush { position: fixed; left: 50%; bottom: 222px; transform: translateX(-50%); font: 800 13px system-ui, sans-serif; color: #9fe0ff; background: rgba(20,22,26,.85); padding: 3px 10px; border-radius: 6px; pointer-events: none; z-index: 3; }
  #motoPush[hidden] { display: none; }
  @media (max-width: 1000px) {
    #pushBtn { left: calc(var(--cx) - 258px); width: 64px; height: 50px; font-size: 10px; }
    #standBtn { left: calc(var(--cx) - 258px); bottom: 60px; width: 64px; height: 34px; font-size: 9px; }   /* MOTO-ALL */
    #leanPad { width: 210px; height: 60px; bottom: 82px; } #leanRead { bottom: 150px; font-size: 10px; }
    #brakeBtn { left: calc(var(--cx) - 190px) !important; width: 74px !important; height: 60px !important; font-size: 11px !important; }
    #rearBtn { left: calc(var(--cx) - 110px); width: 66px; height: 60px; font-size: 11px; }
    #gas { left: calc(var(--cx) + 40px) !important; width: 84px !important; height: 66px !important; }
  }
  @media (max-height: 520px) { #leanPad { bottom: 74px; } #leanRead { bottom: 140px; } #motoFoot { bottom: 160px; } #motoPush { bottom: 182px; } }
`;

// ---------- before sim.js loads: change the copied car controls ----------
export function adapt() {
  const st = document.createElement('style'); st.id = 'motoStyle'; st.textContent = CSS; document.head.append(st);
  document.title = 'Road Ready Motorcycle (draft) · Winters Innovative Solutions';
  const title = document.querySelector('#top .title'); if (title) title.textContent = 'ROAD READY · MOTORCYCLE';
  const belt = $('beltBtn'); if (belt) { belt.innerHTML = 'HELMET <kbd>K</kbd>'; belt.title = 'Helmet: put it on and fasten it before you ride (key K)'; }
  const db = $('dashBelt'); if (db) { db.innerHTML = '&#9888; HELMET'; db.title = 'Helmet not on'; }
  const lamps = $('dashLamps'); if (lamps) { const n = document.createElement('div'); n.id = 'dashN'; n.textContent = 'N'; n.title = 'Neutral'; lamps.append(n); }
  const cb = $('classBtn'); if (cb) (cb.closest('.row') || cb).remove();
  const box = $('classBox'); if (box) box.remove();
  // SETTINGS: no car size / seat / see-through (kept hidden: sim.js wires them), motorcycle options instead
  for (const id of ['carSize', 'seatSel', 'hoodSel']) { const e = $(id); if (e) (e.closest('label') || e).classList.add('motoHide'); }
  const panel = $('setPanel');
  if (panel) {
    const row = document.createElement('div'); row.className = 'row';
    row.innerHTML = '<button data-a="CHASE" id="chaseBtn" title="Chase cam: see the bike and rider from behind (key T). Good for learning how leaning works.">CHASE CAM <kbd>T</kbd></button>' +
      '<button data-a="HORIZON" id="horizonBtn" title="Horizon: tilts with the lean (like riding) or stays level">HORIZON: TILTS</button>' +
      '<button data-a="TILT" id="tiltBtn" title="Phones: tilt left / right to lean, forward for throttle, back to brake. Hold the phone the way you like, then tap to set that as level. Touching the LEAN pad or THROTTLE wins while your finger is down.">TILT CONTROL: OFF</button>';
    panel.insertBefore(row, panel.querySelector('.lvlRow'));
    const tb = $('transBtn'); if (tb) tb.title = 'Automatic (no clutch, like a scooter) or manual (clutch and a 5-speed gear lever: 1-N-2-3-4-5). Stop first.';
    const hold = $('holdBtn'); if (hold) hold.title = 'Let go of the throttle above 15 km/h and the bike keeps its speed until you brake (easier on a keyboard)';
    const help = panel.querySelector('.help');
    if (help) help.innerHTML = '<b>Points:</b> each mistake costs 1 point and you keep riding (MISTAKES shows the list). At &minus;100 the ride starts over.<br>' +
      '<b>Steering:</b> below about 20 km/h you turn the handlebars; above it you <b>lean</b>. To lean right, the bike first steers a little left (counter-steering): the handlebars on the screen show it.<br>' +
      '<span class="keys"><b>Keys:</b> A / D lean (or turn the bars when slow) &middot; W throttle &middot; S or Space both brakes &middot; hold S + Space push the bike back (no reverse) &middot; F front brake &middot; V rear brake &middot; C clutch &middot; 1&ndash;5 and N gears (hold C), Page Up / Down &middot; &larr; &rarr; LOOK: a tap = mirror glance, two quick taps = head check (the head comes back by itself) &middot; &uarr; look ahead &middot; &darr; look behind &middot; Z / X mirrors &middot; Q / E signals (they switch off after a turn; tap again to cancel after a lane change) &middot; K helmet &middot; I kill switch (RUN / OFF) &middot; O START &middot; H headlight &middot; B high / low beam &middot; Y wipe the visor &middot; T chase cam</span>';
  }
  // mirrors: tap Z / X; no rear-view mirror
  const mr = $('mirrorRear'); if (mr) mr.title = '';
  // controls
  const brake = $('brakeBtn'); if (brake) { brake.innerHTML = 'FRONT<br>BRAKE <kbd>F</kbd>'; brake.title = 'Front brake: about 70 % of your stopping (hold, or F). S or Space = both brakes.'; }
  const rear = document.createElement('button'); rear.id = 'rearBtn'; rear.innerHTML = 'REAR<br>BRAKE <kbd>V</kbd>'; rear.title = 'Rear brake (foot pedal): hold, or V';
  const gas = $('gas'); if (gas) { gas.title = 'Throttle: slide up (or hold W). It springs back when you let go.'; const sp = gas.querySelector('span'); if (sp) sp.innerHTML = 'THROTTLE <kbd>W</kbd>'; }
  const controls = $('controls');
  if (controls) {
    controls.insertBefore(rear, brake ? brake.nextSibling : null);
    const pad = document.createElement('div'); pad.id = 'leanPad'; pad.title = 'Drag left or right: turn the handlebars when slow, lean when faster (or A / D)';
    pad.innerHTML = '<svg viewBox="-150 -37 300 74" preserveAspectRatio="none"><g id="leanBars"><rect x="-118" y="-5" width="236" height="10" rx="5" fill="#2a2c30"/>' +
      '<rect x="-140" y="-10" width="40" height="20" rx="8" fill="#111"/><rect x="100" y="-10" width="40" height="20" rx="8" fill="#111"/><rect x="-22" y="-16" width="44" height="26" rx="5" fill="#15171a" stroke="#3a3f46"/></g></svg>' +
      '<div class="dot" id="leanDot"></div><div class="lbl">LEAN / BARS <kbd>A</kbd> <kbd>D</kbd></div>';
    controls.append(pad);
    const rd = document.createElement('div'); rd.id = 'leanRead'; controls.append(rd);
  }
  if (controls) { const pb = document.createElement('button'); pb.id = 'pushBtn'; pb.type = 'button'; pb.innerHTML = 'PUSH<br>BACK <kbd>S+Spc</kbd>'; pb.title = 'No reverse on a motorcycle: hold to push (paddle) the bike backwards with your feet at walking pace. Keys: hold S and Space together. The bars still steer.'; controls.append(pb);
    const kb = document.createElement('button'); kb.id = 'standBtn'; kb.type = 'button'; kb.innerHTML = 'KICKSTAND <kbd>P</kbd>'; kb.title = 'No Park on a motorcycle: stopped, shift to N and put the kickstand down (key P) = parked. Tap again (or select a gear) to put it up.'; controls.append(kb); }   // MOTO-ALL
  // V6: the engine: KILL switch and START (right grip). Every lesson starts with them OFF.
  if (controls) { const eg = document.createElement('div'); eg.id = 'motoEng';
    eg.innerHTML = '<button type="button" id="killBtn" title="Kill switch (right grip): RUN lets the engine start and run, OFF stops it (key I)">KILL:<br>OFF <kbd>I</kbd></button>' +
      '<button type="button" id="startBtn" title="Start button (right grip): starts the engine when the kill switch is on RUN (key O)">START <kbd>O</kbd></button>';
    controls.append(eg); }
  const lL = $('lookL'), lR = $('lookR'), lp = $('leftPad');
  if (lp && coarse()) {      // V6 phones: arrows on the LOOK buttons, and a one-line how-to above them
    if (lL) lL.innerHTML = '&#9664; LOOK'; if (lR) lR.innerHTML = 'LOOK &#9654;';
    const h = document.createElement('div'); h.id = 'lookHelp'; h.innerHTML = '1 tap = glance &middot; 2 taps = shoulder check<br>or swipe the road &#8592; &#8594;'; lp.prepend(h);
  }
  const push = document.createElement('div'); push.id = 'motoPush'; push.hidden = true; push.textContent = '⇩ Pushing back'; document.body.append(push);
  const foot = document.createElement('div'); foot.id = 'motoFoot'; foot.hidden = true; foot.textContent = 'FOOT DOWN'; document.body.append(foot);
  const cl = $('clutchBtn'); if (cl) cl.title = 'Clutch (hold, or C): pull it to shift gears and to stop without stalling';
  // the gear lever: 5 4 3 2 N 1 (top to bottom), like the click order 1-N-2-3-4-5
  const sh = $('shifter');
  if (sh) {
    sh.title = 'Gear lever: manual 1-N-2-3-4-5 (hold the CLUTCH, then tap a gear; keys 1-5 and N), automatic D / N';
    sh.innerHTML = '<span id="shiftHint">hold <kbd>C</kbd><br>+ tap</span>' + ['5', '4', '3', '2', 'N', '1', 'D'].map(g => '<button data-mg="' + g + '">' + g + '</button>').join('');
  }
  // signal stalk is the switch on the left grip: build 37, it cancels itself after a turn (not after a lane change)
  const sig = $('sigStalk'); if (sig) { sig.title = 'Turn signal (left grip): top = right, bottom = left. It switches off by itself after a turn; after a lane change, tap again to cancel (Q / E)'; const sm = sig.querySelector('small'); if (sm) sm.textContent = 'SIGNAL'; }
  // goal card and SCENARIO menu
  const goal = $('goal'); const small = goal && goal.querySelector('small');
  if (small) small.innerHTML = 'Start-up: HELMET (K), KILL switch to RUN (I), START (O), HEADLIGHT (H). The yellow arrows show the order. Tap a mirror to check it (Z left, X right). LOOK LEFT / LOOK RIGHT once for that mirror, twice for a head check: do one before every turn.<br>' +
    'Slide THROTTLE up to go, hold FRONT and REAR BRAKE to stop. Drag the LEAN pad (or A / D): slow = handlebars, faster = lean.<br>Each mistake costs 1 point and you keep riding.';
  const scen = $('scen');
  if (scen) {
    scen.querySelectorAll('[data-a="SCEN2"], [data-a="SCEN_CHAL"], [data-pl="park"], .plRow, .plLinks').forEach(b => b.remove());
    const t = (sel, html) => { const b = scen.querySelector(sel); if (b) b.innerHTML = html; };
    t('[data-a="SCEN_CURB"]', '<b>1 &middot; Pull away from the curb, then intersections</b><span>Parked at the curb, engine off. Helmet, kill switch, START, headlight, mirror, head check over your left shoulder, signal, then a safe gap. Then 8 intersections and back to the start.</span>');
    t('[data-a="SCEN1"]', '<b>2 &middot; Ride out of a parking lot, then intersections</b><span>Ride out of a stall, stop before the sidewalk, look both ways, merge into traffic, then 8 intersections: four-way stops (gravel on some corners), a traffic light and roundabouts.</span>');
    t('[data-a="SCEN3"]', '<b>3 &middot; Intersections only</b><span>Start on the street. Head check before every turn, cancel your signal after it, ride in the left part of your lane. There is a railway crossing on the north street.</span>');
    t('[data-a="SCEN4"]', '<b>4 &middot; Country road: hills, a railway crossing, gravel</b><span>80 km/h highway over hills, a railway track that crosses at an angle, then a 60 km/h gravel road: less grip, so less lean and gentler brakes.</span>');
    const pl = scen.querySelector('[data-pl="drive"]');
    if (pl) { pl.removeAttribute('data-pl'); pl.dataset.motoDrill = '1'; pl.innerHTML = '<b>5 &middot; Practice lot: motorcycle cone drills</b><span>No cars. Slow ride, a slow figure 8 with the handlebars, a swerve round a wall of cones (counter-steer) and a quick stop with both brakes. Limit 35 km/h.</span>'; }
    scen.querySelectorAll('.item.soon').forEach(b => b.remove());
    const ns = scen.querySelector('[data-ns]'); if (ns) { const sp = ns.querySelector('span'); if (sp) sp.textContent = 'An older Winnipeg neighbourhood with cars parked along one side or both, so only one vehicle fits. Meet oncoming cars, children between cars, a door opening. Ride well away from the parked cars (door zone).'; }
    let k = 0; scen.querySelectorAll('.item b').forEach(b => { b.innerHTML = b.innerHTML.replace(/^\d+ &middot; |^\d+ \u00b7 /, () => (++k) + ' &middot; '); });   // number the motorcycle courses 1, 2, 3 ...
    const pNote = [...scen.querySelectorAll('p')].find(p => /highway crosses/.test(p.textContent)); if (pNote) pNote.remove();
  }
  const rot = $('rotate'); if (rot) { const h = rot.querySelector('h2'); if (h) h.textContent = 'Turn your phone sideways to ride'; const p = rot.querySelector('p'); if (p) p.textContent = 'Road Ready Motorcycle needs the wide view. Sideways, both mirrors, the handlebars, brakes, throttle, gear lever and dash all fit on the screen.'; }
  const home = $('homeBtn'); if (home) home.href = '../';
  const dh = document.querySelector('#done h2'); if (dh) dh.textContent = 'Ride complete!';
  document.querySelectorAll('#done [data-a="RESET"]').forEach(b => { b.textContent = 'RIDE AGAIN'; });
}

// ---------- after sim.js loads ----------
// ---------- TILT (phones): tilt left / right = LEAN, tilt forward = throttle, tilt back = brakes ----------
// Road Ready build 35 (build tilt): /assets/tilt.js + ../road-ready/tiltdrive.js (SETTINGS > TILT TO DRIVE, calibrated
// neutral pose). Tilt.read() is used only while its .on is true. If tilt.js is missing (old cache), a small fallback
// reads deviceorientation itself, behind the TILT CONTROL button (neutral = how you hold it when you turn it on).
// Touching the LEAN pad wins over the tilt lean while your finger is down.
let tilt = false, tiltBase = null;
const tiltState = { steer: 0, fwd: 0, live: false };
export function tiltInput() {
  if (window.Tilt && typeof window.Tilt.read === 'function') {
    try { const t = window.Tilt.read(); return t && t.on ? { steer: +t.steer || 0, fwd: +t.fwd || 0 } : null; } catch (e) { return null; }
  }
  return tilt && tiltState.live ? { steer: tiltState.steer, fwd: tiltState.fwd } : null;
}
// ---------- haptics: a slide, a front-wheel lock, a fall, gravel rumble ----------
// Uses the shared /assets/haptics.js when it is on the page (window.Haptics.play(name)); otherwise navigator.vibrate.
const BUZZ = { slide: [40, 30, 40], lock: [140], fall: [300, 80, 300], gravel: [12] };
let lastBuzz = {};
export function haptic(kind) {
  const H = window.Haptics, now = performance.now();
  if (kind === 'gravel') { lastBuzz.gravel = now; if (H && H.rumble) H.rumble(true, 'rumble'); return; }
  if (now - (lastBuzz[kind] || 0) < 600) return; lastBuzz[kind] = now;
  try {
    if (H && typeof H.play === 'function') { if (H.PATTERNS && !H.PATTERNS['moto_' + kind]) H.PATTERNS['moto_' + kind] = BUZZ[kind]; return H.play('moto_' + kind); }
    if (navigator.vibrate) navigator.vibrate(BUZZ[kind]);
  } catch (e) { /* no vibration here */ }
}
// the gravel rumble stops a moment after you leave the gravel (tiltdrive.js only rumbles on the country gravel)
setInterval(() => { if (lastBuzz.gravel && performance.now() - lastBuzz.gravel > 300) { lastBuzz.gravel = 0; const H = window.Haptics; if (H && H.rumble) H.rumble(false); } }, 250);

// ---------- after sim.js loads ----------
export function wire() {
  const sim = V.sim, P = sim.P;
  const pushKeys = { KeyS: false, Space: false }; let pushHeld = false;
  // keys: F front brake, V rear brake, Y visor, T chase cam, 5 = fifth gear (sim.js never sees these)
  const down = (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (!$('scen').hidden || !$('mlist').hidden) return;
    const c = e.code;
    if (c === 'KeyS' || c === 'Space') { pushKeys[c] = true; P.pushBack = !!(pushKeys.KeyS && pushKeys.Space) || pushHeld; }   // build 38: S + Space = push back (sim.js still sees the brakes)
    if (c === 'KeyF' || c === 'KeyV') { e.preventDefault(); e.stopPropagation(); sim.start(); if (c === 'KeyF') P.fKey = true; else P.rKey = true; return; }
    if (e.repeat) { if (c === 'KeyT' && $('gaBtn') && !$('gaBtn').hidden) return; if (['KeyY', 'KeyT', 'Digit5', 'Numpad5', 'KeyM', 'KeyJ', 'KeyI', 'KeyO'].includes(c)) e.stopPropagation(); return; }
    if (c === 'KeyY') { e.stopPropagation(); sim.act('VISOR'); }
    else if (c === 'KeyT') { const ga = $('gaBtn'); if (ga && !ga.hidden) return; e.stopPropagation(); sim.act('CHASE'); }   // MOTO-ALL: at a parking-garage gate T = TAKE TICKET / PAY (as in the car)
    else if (c === 'Digit5' || c === 'Numpad5') { e.stopPropagation(); sim.start(); V.shift('5'); }
    else if (c === 'KeyI') { e.stopPropagation(); act('KILL'); }        // V6: kill switch
    else if (c === 'KeyO') { e.stopPropagation(); act('START'); }       // V6: START
  };
  const up = (e) => { if (e.code === 'KeyF') P.fKey = false; if (e.code === 'KeyV') P.rKey = false; if (e.code === 'KeyS' || e.code === 'Space') { pushKeys[e.code] = false; P.pushBack = pushHeld; } };
  window.addEventListener('keydown', down, true); window.addEventListener('keyup', up, true);
  window.addEventListener('blur', () => { P.fKey = P.rKey = false; P.leanIn = null; pushKeys.KeyS = pushKeys.Space = false; pushHeld = false; P.pushBack = false; });
  // build 38: PUSH BACK button (hold)
  const pb = $('pushBtn');
  if (pb) {
    pb.addEventListener('pointerdown', e => { sim.start(); pb.setPointerCapture(e.pointerId); pushHeld = true; P.pushBack = true; });
    const pbUp = () => { pushHeld = false; P.pushBack = !!(pushKeys.KeyS && pushKeys.Space); }; pb.addEventListener('pointerup', pbUp); pb.addEventListener('pointercancel', pbUp);
  }
  // V6: KILL switch and START buttons
  const kbt = $('killBtn'), sbt = $('startBtn');
  if (kbt) kbt.addEventListener('click', () => { act('KILL'); kbt.blur(); });
  if (sbt) sbt.addEventListener('click', () => { act('START'); sbt.blur(); });
  wirePhone(sim, P);
  const kbw = $('standBtn'); if (kbw) kbw.addEventListener('click', () => { sim.start(); V.shift('P'); kbw.blur(); });   // MOTO-ALL: kickstand
  // REAR BRAKE button (hold)
  const rb = $('rearBtn');
  rb.addEventListener('pointerdown', e => { sim.start(); rb.setPointerCapture(e.pointerId); P.rBrake = true; });
  const rbUp = () => { P.rBrake = false; }; rb.addEventListener('pointerup', rbUp); rb.addEventListener('pointercancel', rbUp);
  // LEAN pad: drag left / right; springs back to the middle when you let go
  const pad = $('leanPad'); let pid = null;
  const at = (e) => { const r = pad.getBoundingClientRect(); return Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2.4)); };
  pad.addEventListener('pointerdown', e => { sim.start(); pad.setPointerCapture(e.pointerId); pid = e.pointerId; P.leanIn = at(e); P.padDown = true; });
  pad.addEventListener('pointermove', e => { if (pid === e.pointerId) P.leanIn = at(e); });
  const padUp = (e) => { if (pid === e.pointerId) { pid = null; P.leanIn = null; P.padDown = false; } };
  pad.addEventListener('pointerup', padUp); pad.addEventListener('pointercancel', padUp);
  // gear lever
  document.querySelectorAll('#shifter [data-mg]').forEach(b => b.addEventListener('pointerdown', () => { sim.start(); V.shift(b.dataset.mg); }));
  // tilt to lean (phones)
  window.addEventListener('deviceorientation', (e) => {
    if (!tilt || e.gamma === null) return;
    const ang = (screen.orientation && screen.orientation.angle) || window.orientation || 0;
    const roll = Math.abs(ang) === 90 ? (ang === 90 ? e.beta : -e.beta) : e.gamma;
    const pitch = Math.abs(ang) === 90 ? (ang === 90 ? -e.gamma : e.gamma) : e.beta;   // (fallback only: tilt.js does this when it is loaded)
    if (tiltBase === null) tiltBase = { roll, pitch };
    tiltState.steer = Math.max(-1, Math.min(1, (roll - tiltBase.roll) / 25));
    const f = (tiltBase.pitch - pitch) / 20;                                  // tip the top of the phone away = throttle
    tiltState.fwd = Math.max(-1, Math.min(1, Math.abs(f) < 0.12 ? 0 : f));   // a small dead zone round the neutral pose
    tiltState.live = true;
  });
  // the goal text and GPS lines the car page writes: motorcycle words
  const fix = (t) => t.replace(/SEATBELT \(K\)/g, 'HELMET (K)').replace(/Seatbelt/g, 'Helmet').replace(/seatbelt/g, 'helmet').replace(/rear-view mirror \(M\)/g, 'left mirror (Z)')
    .replace(/the rear-view mirror/g, 'your mirrors').replace(/Pull forward out of your parking spot/g, 'Ride out of your parking spot').replace(/the car ahead/g, 'the parked car ahead');
  const fixAll = (t) => motoWords(fix(t));   // MOTO-ALL: Park / Reverse in motorcycle words too
  const gt = $('goalText');
  gt.innerHTML = fixAll(gt.innerHTML);
  new MutationObserver(() => { const n = fixAll(gt.innerHTML); if (n !== gt.innerHTML) gt.innerHTML = n; }).observe(gt, { childList: true, characterData: true, subtree: true });
  // MOTO-ALL: the GPS lines the course modules write each frame (Park, Reverse steps) in motorcycle words
  for (const id of ['gpsText', 'gpsNext', 'gpsThen']) {
    const el = $(id); if (!el) continue;
    new MutationObserver(() => { const n = motoWords(el.textContent); if (n !== el.textContent) el.textContent = n; }).observe(el, { childList: true, characterData: true, subtree: true });
  }
  updTiltBtn();
  if (window.Tilt) { const tb = $('tiltBtn'); if (tb) tb.remove(); }       // the shared SETTINGS > TILT panel (tiltdrive.js) is used instead
  const tp = $('tiltPanel');
  if (tp) { const w = document.createTreeWalker(tp, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) n.nodeValue = n.nodeValue.replace('TILT TO DRIVE', 'TILT TO RIDE').replace(/tilt left \/ right = steer/i, 'tilt left / right = LEAN'); }
  // motorcycle cone drills button
  document.querySelectorAll('[data-moto-drill]').forEach(b => b.addEventListener('click', () => { $('scen').hidden = true; sim.startPracticeLot('drive'); b.blur(); }));
}
// ---------- V6 phones: hide what isn't needed once the phone steers, swipe to look, RE-ZERO, START STEPS ----------
let zeroedOnce = false;          // the student tapped 0 (kept for every lesson on this page; only the first lesson asks)
function phoneSteering() { const PD = window.PhoneDrive; return !!(coarse() && PD && PD.turnOn && PD.turnOn() && zeroedOnce); }
function wirePhone(sim, P) {
  // the 0 button (phonedrive.js) zeroes the phone; turning turn-to-steer off and on again asks for 0 again (like phonedrive.js)
  document.addEventListener('click', (e) => { if (e.target && e.target.id === 'pdZero') zeroedOnce = true; }, true);
  if (window.Tilt && window.Tilt.on) window.Tilt.on('enabled', () => { zeroedOnce = false; });
  // SETTINGS > RE-ZERO PHONE (the 0 button is hidden once you ride with the phone)
  const box = $('tiltBox') || $('setPanel');
  if (box && coarse() && window.PhoneDrive) {
    const b = document.createElement('button'); b.type = 'button'; b.id = 'motoReZero'; b.textContent = 'RE-ZERO PHONE (0)';
    b.title = 'Hold the phone the way you like to ride, then tap: that becomes straight up / no throttle';
    b.addEventListener('click', () => { const PD = window.PhoneDrive; if (PD.turnOn()) { PD.zero(); zeroedOnce = true; sim.msg('Phone zeroed: the way you hold it now is straight up', 2); } else sim.msg('Turn on TURN TO STEER first', 2); b.blur(); });
    const row = box.querySelector('.pdSet'); (row || box).append(b);
  }
  // swipe left / right on the open road (the 3D view) = LOOK that way. Rory: "You could have a finger motion on the screen".
  // Only a touch that STARTS on the road picture counts, so the buttons, pads and slider never see it.
  const view = $('view'); let sw = null;
  if (view) {
    view.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') return; sw = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), done: false }; });
    view.addEventListener('pointermove', (e) => {
      if (!sw || sw.id !== e.pointerId || sw.done) return;
      const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > 1.4 * Math.abs(dy) && performance.now() - sw.t < 700) { sw.done = true; sim.act(dx < 0 ? 'LOOKL' : 'LOOKR'); }
    });
    const end = (e) => { if (sw && sw.id === e.pointerId) sw = null; };
    view.addEventListener('pointerup', end); view.addEventListener('pointercancel', end);
    view.style.touchAction = 'none';
  }
  // START STEPS (yellow arrows): 0 (phonedrive.js), HELMET, KILL to RUN, START, HEADLIGHT
  const steps = [];
  const q = window.StartStepsQ, have = (id) => (window.StartSteps && window.StartSteps.state ? window.StartSteps.state().steps.includes(id) :
    Array.isArray(q) && q.some(c => (c.steps || []).some(st => st.id === id)));
  if (!have('belt')) steps.push({ id: 'belt', el: '#beltBtn', need: () => !P.belt, text: 'Put your <b>HELMET</b> on and fasten it first.', key: 'Press <kbd>K</kbd>: put your <b>HELMET</b> on.' });
  steps.push({ id: 'motoKill', el: '#killBtn', need: () => P.kill !== 'run', text: 'Flip the <b>KILL</b> switch to <b>RUN</b>.', key: 'Press <kbd>I</kbd>: <b>KILL</b> switch to <b>RUN</b>.' },
    { id: 'motoStart', el: '#startBtn', need: () => !P.engine, text: 'Tap <b>START</b> to start the engine.', key: 'Press <kbd>O</kbd> to <b>START</b> the engine.' },
    { id: 'motoLights', el: '#lightsBtn', need: () => !P.lights, text: 'Turn on your <b>HEADLIGHT</b>. A motorcycle’s headlight is on whenever you ride.', key: 'Press <kbd>H</kbd>: <b>HEADLIGHT</b> on (always on when you ride).' });
  const shown = (id) => { const e = $(id); return !!(e && !e.hidden && getComputedStyle(e).display !== 'none'); };
  (window.StartStepsQ = window.StartStepsQ || []).push({ steps, blocked: () => shown('rrOv') || shown('scen') || shown('mlist') || shown('done') || !!P.done || !!P.failed });
}

function updTiltBtn() { const b = $('tiltBtn'); if (b) { b.textContent = 'TILT CONTROL: ' + (tilt ? 'ON' : 'OFF'); b.classList.toggle('on', tilt); } }

// ---------- build 37 (Rory): the head comes back to the front ON ITS OWN after a look ----------
// sim.js still turns the head (act LOOKL / LOOKR / SHOULDER -> setLook -> P.lookDeg, eased into P.yaw in stepPlayer).
// One tap = 45 deg glance at that mirror, back after TUNE.HEAD_GLANCE_S; two quick taps = 90 deg shoulder check,
// held TUNE.HEAD_CHECK_S after the last tap, then back. Called from moto/physics.js step() every frame.
V.headStep = (P, dt) => {
  const sim = V.sim, T = V.TUNE || {};
  const want = (P.lookDeg || 0) * Math.PI / 180;          // build 39: turn the head faster (sim.js eases P.yaw too, after this)
  P.yaw += (want - (P.yaw || 0)) * Math.min(1, dt * (T.HEAD_TURN ?? 0));
  if (!P.lookDeg) { P.lookT = null; return; }
  if (P.lookT === null || P.lookT === undefined) P.lookT = sim.now;     // looked some other way (e.g. a touch button): time it from now
  const hold = Math.abs(P.lookDeg) >= 90 ? (T.HEAD_CHECK_S ?? 1.2) : (T.HEAD_GLANCE_S ?? 0.8);
  if (sim.now - P.lookT >= hold) { sim.setLook(0); P.lookT = null; }
};

// MOTO-ALL: course steps written for a car (Park, Reverse) in motorcycle words
function motoWords(t) {
  return t.replace(/[Ss]hift into P \(Park\)/g, 'Shift to N and put the kickstand down (P)').replace(/shift into N \(Neutral\)/g, 'shift to N and put the kickstand down (P)')
    .replace(/[Ss]hift into R\. /g, 'Push the bike back (hold S + Space). ').replace(/[Ss]hift into R\b/g, 'push back (S + Space)')
    .replace(/, in Park\b/g, ', in neutral on the kickstand').replace(/\bin Park\b/g, 'in neutral on the kickstand').replace(/\bthen Park\b/g, 'then neutral + kickstand');
}
// ---------- controls sim.js would treat as a car's ----------
export function act(a) {
  const sim = V.sim, P = sim.P;
  // V6: KILL switch (OFF / RUN) and START. The engine only starts with the kill switch on RUN; OFF stops it.
  if (a === 'KILL') {
    sim.start(); P.kill = P.kill === 'run' ? 'off' : 'run';
    if (P.kill === 'off' && P.engine) { P.engine = false; if (window.StartSteps) window.StartSteps.rearm(); }
    sim.msg(P.kill === 'run' ? 'Kill switch: RUN. Now press START.' : 'Kill switch: OFF (engine stopped)', 1.5); return true;
  }
  if (a === 'START') {
    sim.start();
    if (P.engine) { sim.msg('The engine is already running', 1.2); return true; }
    if (P.kill !== 'run') { sim.beep(140, 0, 0.25, 0.12, 'sawtooth'); sim.msg('Flip the KILL switch to RUN first (I)', 2); return true; }
    if (P.trans === 'manual' && P.gear !== 'N' && !(P.clutch || sim.keyClutch)) { sim.msg('Shift to N, or hold the clutch (C), to start in gear', 2); return true; }
    P.engine = true; P.stalled = false; sim.beep(60, 0, 0.5, 0.15, 'sawtooth'); if (V.haptic) V.haptic('slide');
    sim.msg('Engine running', 1.2); return true;
  }
  if (a === 'BELT') { sim.start(); P.belt = !P.belt; sim.msg(P.belt ? 'Helmet on and fastened' : 'Helmet off', 1.2); return true; }
  if (a === 'WIPER' || a === 'HOOD') return true;
  if (a === 'MIR_rear') { sim.msg('No rear-view mirror on a motorcycle: use both side mirrors (Z / X) and head checks', 2.5); return true; }
  if (a === 'MIR_left' || a === 'MIR_right') { P.rearT = sim.now; P.chkRear = true; return false; }   // a side mirror counts as 'checked your mirror' (curb start)
  if (a === 'CRUISE') { sim.msg('No cruise control on this bike', 1.5); return true; }
  if (a === 'LOOKC' && !P.lookDeg) { sim.msg('Looking ahead', 0.8); return true; }
  if ((a === 'LOOKL' || a === 'LOOKR') && !P.lookDeg) {      // build 39: two quick taps = shoulder check, even when the glance already came back
    const dir = a === 'LOOKL' ? 1 : -1, L = P.lastLook;
    if (L && L.dir === dir && sim.now - L.t < ((V.TUNE && V.TUNE.HEAD_DOUBLE_S) ?? 0.6)) {
      P.lastLook = null; sim.setLook(90 * dir); P.lookT = sim.now; sim.msg((dir > 0 ? 'Left' : 'Right') + ' shoulder check', 1.2); return true;
    }
    P.lastLook = { dir, t: sim.now };
  }
  if (a === 'LOOKL' || a === 'LOOKR') { const d = (P.lookDeg || 0) + (a === 'LOOKL' ? 45 : -45); if (Math.abs(d) === 45) { P.rearT = sim.now; P.chkRear = true; } P.lookT = sim.now; return false; }   // build 37: lookT starts the auto-return timer
  if (a === 'SHOULDER') { P.lookT = sim.now; return false; }
  if (a === 'TRANS') {
    if (Math.abs(P.v) > 0.1) { sim.msg('Stop the bike first', 2); return true; }
    P.trans = P.trans === 'manual' ? 'auto' : 'manual'; P.gear = P.trans === 'manual' ? 'N' : 'D'; P.stalled = false;
    sim.msg(P.trans === 'manual' ? 'Manual: clutch (C) and gear lever 1-N-2-3-4-5' : 'Automatic: just throttle and brakes', 2); return true;
  }
  if (a === 'VISOR') { sim.drops = []; sim.msg('Visor wiped', 0.8); return true; }
  if (a === 'CHASE') { const on = V.setChase(); const b = $('chaseBtn'); if (b) b.classList.toggle('on', on); sim.msg(on ? 'Chase cam (T to go back to the rider view)' : 'Rider view', 1.2); return true; }
  if (a === 'HORIZON') { const lv = V.setLevel(); const b = $('horizonBtn'); if (b) b.textContent = 'HORIZON: ' + (lv ? 'LEVEL' : 'TILTS'); return true; }
  if (a === 'TILT') { tilt = !tilt; tiltBase = null; tiltState.live = false; if (!tilt) P.leanIn = null; updTiltBtn();
    if (tilt && typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) DeviceOrientationEvent.requestPermission().catch(() => {});
    sim.msg(tilt ? 'Tilt control on: hold the phone how you like now (that is level). Left / right = lean, forward = throttle, back = brakes.' : 'Tilt control off', 3); return true; }
  return false;
}

// ---------- every frame, after sim.js hud() ----------
export function hud() {
  const sim = V.sim, P = sim.P, DEG = Math.PI / 180;
  $('gearShow').textContent = P.stalled ? 'STALL' : P.stand ? 'N + STAND' : P.trans === 'manual' ? P.gear : P.gear === 'N' ? 'N' : 'D' + (P.autoG || 1);
  const kbs = $('standBtn'); if (kbs) kbs.classList.toggle('on', !!P.stand);   // MOTO-ALL
  // V6: engine buttons and the phone classes
  const kb = $('killBtn'); if (kb) { const run = P.kill === 'run'; if (kb.classList.contains('on') !== run || !kb.dataset.p) { kb.dataset.p = 1; kb.classList.toggle('on', run); kb.innerHTML = 'KILL:<br>' + (run ? 'RUN' : 'OFF') + ' <kbd>I</kbd>'; } }
  const sb = $('startBtn'); if (sb) sb.classList.toggle('on', !!P.engine);
  const bd = document.body; bd.classList.toggle('motoPhone', phoneSteering()); bd.classList.toggle('motoRun', !!P.engine); bd.classList.toggle('motoMove', Math.abs(P.v || 0) > 1.5);
  const man = P.trans === 'manual';
  document.querySelectorAll('#shifter [data-mg]').forEach(b => { const g = b.dataset.mg; b.hidden = man ? g === 'D' : !(g === 'D' || g === 'N'); b.classList.toggle('on', g === P.gear); });
  const sh = $('shiftHint'); if (sh) sh.hidden = !man;
  $('dashN').classList.toggle('lit', man && P.gear === 'N');
  $('rearBtn').classList.toggle('on', !!(P.rBrake || P.rKey || sim.keyBrake));
  $('brakeBtn').classList.toggle('on', !!(P.brake || P.fKey || sim.keyBrake));
  $('transBtn').textContent = man ? 'MANUAL (CLUTCH)' : 'AUTOMATIC';
  // lean pad: the bars turn with the handlebar angle; the dot shows your input; a line shows lean, radius and counter-steer
  const bars = $('leanBars'); if (bars) bars.setAttribute('transform', 'rotate(' + (-(P.bar || 0) / DEG * 0.9).toFixed(1) + ')');
  const dot = $('leanDot'); if (dot) dot.style.transform = 'translateX(' + ((P.steerK || 0) * 120).toFixed(0) + 'px)';
  const kmh = Math.abs(P.v) * 3.6;
  const mode = kmh < 15 ? 'BARS' : kmh < 25 ? 'BARS + LEAN' : 'LEAN';
  $('leanRead').innerHTML = mode + ' &middot; lean <b>' + Math.round(Math.abs(P.lean || 0) / DEG) + '&deg;' + (Math.abs(P.lean) > 1 * DEG ? (P.lean > 0 ? ' R' : ' L') : '') + '</b> &middot; bars ' + Math.round((P.bar || 0) / DEG) + '&deg;' +
    (P.counter ? ' <span class="cs">counter-steer</span>' : '') + (P.surf && P.surf !== 'pavement' ? ' &middot; <b>' + P.surf.toUpperCase() + '</b>' : '') + (P.skid ? ' &middot; <b>' + P.skid.toUpperCase() + ' WHEEL SKIDDING</b>' : '');
  $('motoFoot').hidden = !P.footDown || !!P.pushing;
  $('motoPush').hidden = !P.pushing; const pbt = $('pushBtn'); if (pbt) pbt.classList.toggle('on', !!P.pushing);
  // the GPS line at the curb
  const gtx = $('gpsText'); if (gtx && /Seatbelt/.test(gtx.textContent)) gtx.textContent = 'Helmet, headlight, mirror, head check, signal left, then ride away when it’s clear';
  const mg = $('msg'); if (mg && /wipers \(F\)/.test(mg.textContent)) mg.textContent = 'It is raining: rain collects on your visor. Wipe it (VISOR, or Y). Wet roads have less grip.';
  // wipers never sweep on a bike
  P.wiper = 0;
}
Object.assign(V, { act, hud, adaptUI: adapt, wireUI: wire, tiltInput, haptic });
