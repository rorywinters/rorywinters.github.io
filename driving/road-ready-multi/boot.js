// ==========================================================
//  ROAD READY MULTIPLAYER - BOOT - B2 (Dec 4 2026: loads /assets/startsteps.js so the car's yellow START STEPS arrows
//  (seatbelt, brake + shift out of Park, registered by sim.js) show here too; Rory: "make it a script, that a little
//  yellow arrow will point to what needs to be pressed in the order that it needs to be pressed")  (B1: multi build 2)
//  Rory: "as good as the main sim, and it stays in step from now on".
//  So this page has no copy of the simulator. It loads the single-player page
//  ../road-ready/index.html, takes its styles and its controls (top bar,
//  SETTINGS, mirrors, wheel, pedals, dash, points chip, MISTAKES, cards,
//  SCENARIO menu), then loads the same sim.js / routemap.js / buildcheck.js
//  files it uses (with the same ?v= numbers), plus the multiplayer parts:
//  mpsim.js (hooks into sim.js through window.RR_MP) and multi.js (lobby).
//  Small changes for a drive together: title, LEAVE and HOME in the top bar,
//  no CLASS ghost cars, and the SCENARIO menu offers the drive in town (with
//  the others) or the country road / practice lot on your own.
// ==========================================================
window.RR_MP = { lobby: true, on: false, host: false };          // sim.js reads this when it loads (MP hooks on)
const MAIN = '../road-ready/';
const $ = (id) => document.getElementById(id);

function fail(why) {
  const s = $('lobStatus'); if (s) { s.textContent = "Road Ready didn't load (" + why + '). Check the connection and reload the page (Ctrl + F5).'; s.className = 'bad'; }
}
function addScript(src, defer) {
  return new Promise((res) => { const s = document.createElement('script'); s.src = src; if (defer) s.defer = true; s.onload = s.onerror = res; document.body.append(s); });
}
async function boot() {
  const r = await fetch(MAIN + 'index.html', { cache: 'no-cache' });
  if (!r.ok) throw new Error('page ' + r.status);
  const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
  // 1. its styles, before ours (ours win where they differ)
  const mine = $('mpStyle');
  doc.head.querySelectorAll('style').forEach(st => document.head.insertBefore(document.importNode(st, true), mine));
  // 2. its controls, under the lobby
  const lobby = $('lobby'), scripts = [];
  for (const node of [...doc.body.childNodes]) {
    if (node.nodeName === 'SCRIPT') { scripts.push(node); continue; }
    document.body.insertBefore(document.importNode(node, true), lobby);
  }
  adapt();
  // 3. its small page scripts (SETTINGS panel open / close ...), not its build number
  for (const s of scripts) if (!s.src && !s.type && !/RR_BUILD/.test(s.textContent)) { const n = document.createElement('script'); n.textContent = s.textContent; document.body.append(n); }
  // 4. the simulator (same file and version as the single-player page), then multiplayer
  const src = (re) => { const s = scripts.find(q => q.getAttribute('src') && re.test(q.getAttribute('src'))); return s ? s.getAttribute('src') : null; };
  addScript('/assets/startsteps.js?v=11');                         // B2: START STEPS arrows (hidden while the lobby is open)
  await import(MAIN + (src(/^sim\.js/) || 'sim.js'));
  await import('./mpsim.js?v=2');
  await import('./multi.js?v=2');
  const st = $('lobStatus'); if (st && /^Loading/.test(st.textContent)) st.textContent = '';
  if (src(/^routemap\.js/)) await addScript(MAIN + src(/^routemap\.js/));
  if (src(/^buildcheck\.js/)) addScript(MAIN + src(/^buildcheck\.js/));       // it checks THIS page's build.json
  addScript('/assets/tester.js?v=4');
}
function adapt() {
  const title = document.querySelector('#top .title'); if (title) title.textContent = 'ROAD READY · MULTI';
  const top = $('top');
  if (top) {
    const leave = document.createElement('a'); leave.href = './'; leave.className = 'mpTop mpLeave'; leave.id = 'mpLeave'; leave.textContent = 'LEAVE'; leave.title = 'Leave this drive and go back to the lobby';
    const home = document.createElement('a'); home.href = '/'; home.className = 'mpTop'; home.id = 'mpHome'; home.innerHTML = '&#8962; HOME'; home.title = 'Home page';
    top.append(leave, home);
  }
  // no CLASS ghost cars here: the other players are real cars
  const cb = $('classBtn'); if (cb) (cb.closest('.row') || cb).remove();
  const box = $('classBox'); if (box) box.remove();
  // SCENARIO: the drive in town with the others, or the country road / practice lot on your own
  const scen = $('scen');
  if (scen) {
    scen.querySelectorAll('[data-a="SCEN_CURB"], [data-a="SCEN1"], [data-a="SCEN2"]').forEach(b => b.remove());
    const s3 = scen.querySelector('[data-a="SCEN3"]');
    if (s3) {
      s3.innerHTML = '<b>Drive in town with the others</b><span>Back to your start spot at the traffic lights. The other players are real cars: take turns at four-way stops, the lights and the roundabouts. 8 intersections and back to the start.</span>';
      const note = document.createElement('p'); note.className = 'mpNote';
      note.textContent = 'On your own (the others keep driving in town; the first button above brings you back to them):';
      s3.after(note);
    }
  }
}
boot().catch(e => { console.error(e); fail(String(e && e.message || e).slice(0, 80)); });
