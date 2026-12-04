// ==========================================================
//  ROAD READY MOTORCYCLE - BOOT - V9 (moto build 45, Dec 4 2026; M1 = moto build 1)
//  V9: /assets/phonedrive.js?v=10; moto/ui.js v6 (phone clean-up, shorter mirrors, LOOK pad + swipe, KILL / START,
//  start-step arrows) and moto/physics.js v7 (engine, quicker steering). Rory: "it doesn't handle very nimbly".
//  Like the multiplayer page, this page has no copy of the simulator. It loads
//  the car page ../road-ready/index.html (styles, top bar, SETTINGS, mirrors,
//  controls, cards, SCENARIO menu) and turns the controls into a motorcycle's
//  (moto/ui.js), then loads the motorcycle parts, which fill in
//  window.RR_VEHICLE, and then the SAME sim.js / routemap.js the car uses.
//  sim.js sees window.RR_VEHICLE and lets the motorcycle do its physics,
//  rider view, controls and extra rules ('build 36 (moto)' hooks in sim.js).
//   moto/physics.js  bars at low speed, lean at speed, counter-steer, brakes, grip, falls, gears
//   moto/view.js     rider view (bars, gloves, cluster, two mirrors), roll, chase cam, 3D bike
//   moto/ui.js       HELMET, THROTTLE, FRONT / REAR BRAKE, LEAN pad, CLUTCH, gear lever, keys
//   moto/rules.js    helmet, headlight, lane position, head checks, signals, no lane splitting,
//                    following distance, braking in a curve, gravel corners, railway tracks
//   moto/drills.js   practice-lot cone drills: slow ride, figure 8, swerve, quick stop
//  moto build 43 (Dec 3 2026): ../road-ready/gamepad.js = game controller (left stick lean, RT throttle, LT brakes)
// ==========================================================
window.RR_VEHICLE = { kind: 'moto', mirrors: 'two', manualSignals: true };   // sim.js reads this when it loads
const MAIN = '../road-ready/';
const $ = (id) => document.getElementById(id);
function fail(why) { const s = $('motoLoad'); if (s) { s.textContent = "Road Ready Motorcycle didn't load (" + why + '). Check the connection and reload the page (Ctrl + F5).'; s.style.color = '#ff7a6a'; } }
function addScript(src, defer) { return new Promise((res) => { const s = document.createElement('script'); s.src = src; if (defer) s.defer = true; s.onload = s.onerror = res; document.body.append(s); }); }
async function boot() {
  const r = await fetch(MAIN + 'index.html', { cache: 'no-cache' });
  if (!r.ok) throw new Error('page ' + r.status);
  const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
  const mine = $('motoPageStyle');
  doc.head.querySelectorAll('style').forEach(st => document.head.insertBefore(document.importNode(st, true), mine));
  const load = $('motoLoad'), scripts = [];
  for (const node of [...doc.body.childNodes]) {
    if (node.nodeName === 'SCRIPT') { scripts.push(node); continue; }
    document.body.insertBefore(document.importNode(node, true), load);
  }
  const V = window.RR_VEHICLE;
  const src = (re) => { const s = scripts.find(q => q.getAttribute('src') && re.test(q.getAttribute('src'))); return s ? s.getAttribute('src') : null; };
  const ui = await import('./moto/ui.js?v=6');
  ui.adapt();
  for (const s of scripts) if (!s.src && !s.type && !/RR_BUILD/.test(s.textContent)) { const n = document.createElement('script'); n.textContent = s.textContent; document.body.append(n); }
  // build 36: Road Ready's tilt + vibration (build 35): shared modules and the Road Ready glue (SETTINGS > TILT TO DRIVE)
  await addScript('/assets/tilt.js?v=2'); await addScript('/assets/haptics.js?v=1'); await addScript('/assets/phonedrive.js?v=10');   // build pd: THROTTLE SLIDER + TURN TO STEER + 0
  await addScript(MAIN + (src(/^tiltdrive\.js/) || 'tiltdrive.js?v=1'));
  await addScript(MAIN + (src(/^gamepad\.js/) || 'gamepad.js?v=1'));        // moto build 43: game controller (USB or Bluetooth), same file as the car
  const phys = await import('./moto/physics.js?v=7');
  await import('./moto/view.js?v=3');
  await import('./moto/rules.js?v=3');
  await import('./moto/drills.js?v=3');
  V.onReset = (P) => { phys.onReset(P); P.hlWarned = false; P.shLT = P.shRT = -99; if (V.onRulesReset) V.onRulesReset(); };
  V.ready = (sim) => { V.readyRules(sim); ui.wire(); };
  const simSrc = src(/^sim\.js/) || 'sim.js?v=0';
  await import(MAIN + simSrc + (simSrc.includes('?') ? '&' : '?') + 'moto=36');      // its own cache key: a cached older sim.js (without the build 35 hooks) is never used here
  if (load) load.remove();
  if (src(/^routemap\.js/)) await addScript(MAIN + src(/^routemap\.js/));
  addScript(MAIN + (src(/^buildcheck\.js/) || 'buildcheck.js'));       // it checks THIS page's build.json
  addScript('/assets/tester.js?v=4');
  // MOTO-ALL: every course opens on the bike with the same link as the car (?course=practice, curb, lot, lotback, stops, narrow, oneway,
  // garage, highway, cloverleaf, citylights, readlights, country, parking, challenge ...): sim.js reads this page's own ?course=.
  // Parallel parking is a car course: a rider backs in to the curb at an angle, which the parallel course doesn't check yet.
  if ((new URLSearchParams(location.search).get('course') || '').toLowerCase() === 'parallel' && V.sim) {
    V.sim.msg('Parallel parking is a CAR course. On a motorcycle you back in to the curb at an angle (not built yet). You can still try the street.', 8);
  }
}
boot().catch(e => { console.error(e); fail(String(e && e.message || e).slice(0, 80)); });
