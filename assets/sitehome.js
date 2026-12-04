// ==========================================================
//  SITE HOME LINKS - V3 (Dec 4, 2026: simulator pages' Home goes to the Simulators list) - V2 (Dec 3, 2026) - also loads the GoatCounter visit counter
//  Rory: "I'll start off in my GitHub and then all of a sudden be in the
//  school GitHub."
//  If this visit started on the Winters Innovative Solutions site, every
//  link on this page that goes to the 3D Game Design home page
//  (rorywinters.github.io/) — the "Lessons" breadcrumb, ⌂ Home buttons,
//  ← Back on a section page, simulator menus — goes back to the WIS site
//  instead. Visitors who came from anywhere else (students, Classroom,
//  QR codes) see no change, so the school site still never shows WIS.
//  Loaded by nav.js, and directly by full-screen simulators that skip nav.js.
// ==========================================================
(function () {
  if (window.__siteHome) return; window.__siteHome = true;
  // VISIT COUNTER (Dec 3, 2026): GoatCounter account "winters" counts both sites in one dashboard.
  // No cookies and no personal info. Each page is recorded with its site in front, e.g. rorywinters.github.io/golf/
  if (!window.__gcLoaded && location.hostname.endsWith('github.io')) {
    window.__gcLoaded = true;
    window.goatcounter = { path: function (p) { return location.host + p; } };
    const gc = document.createElement('script'); gc.async = true;
    gc.dataset.goatcounter = 'https://winters.goatcounter.com/count';
    gc.src = 'https://gc.zgo.at/count.js'; document.head.append(gc);
  }
  const WIS = 'https://winters-innovative-solutions.github.io/';
  let home = null;
  try {
    if (document.referrer && new URL(document.referrer).origin === new URL(WIS).origin) sessionStorage.setItem('siteHome', WIS);
    home = sessionStorage.getItem('siteHome');
  } catch (x) { }
  // V3 (Rory, Dec 4 2026: "the home button goes to the 3D game thing... make 2 versions of the home buttons so that one
  // goes to the simulator page and one goes to the 3D games"): two kinds of Home.
  //   Simulators and tools (Driving vehicles, Sky Ready, golf, robot sumo, Nomad CNC, Measurement Lab) -> the Simulators list
  //   Everything else (lessons) -> the 3D Game Design home page, as before
  const SIM = /^\/(driving|flight|golf|measurement|robotics\/sumo|nomad\/simulator)(\/|$)/.test(location.pathname);
  if (SIM) home = WIS + '#simulators';
  if (!home) return;
  const isSchoolHome = (a) => {
    try { const u = new URL(a.getAttribute('href'), location.href); return u.origin === location.origin && (u.pathname === '/' || u.pathname === '/index.html'); }
    catch (x) { return false; }
  };
  const fix = (root) => {
    if (root.nodeType !== 1) return;
    const list = root.matches && root.matches('a[href]') ? [root] : [];
    root.querySelectorAll && list.push(...root.querySelectorAll('a[href]'));
    list.forEach((a) => { if (isSchoolHome(a)) { a.href = home; a.removeAttribute('target'); } });
  };
  // links made later by scripts (breadcrumbs, simulator menus)
  new MutationObserver((ms) => ms.forEach((m) => {
    if (m.type === 'attributes') fix(m.target); else m.addedNodes.forEach(fix);
  })).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
  // safety net: a click that still points at the school home page
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (a && isSchoolHome(a)) { e.preventDefault(); location.href = home; }
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => fix(document.documentElement));
  else fix(document.documentElement);
})();
