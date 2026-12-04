// ==========================================================
//  SITE HOME LINKS - V1 (Dec 3, 2026)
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
  const WIS = 'https://winters-innovative-solutions.github.io/';
  let home = null;
  try {
    if (document.referrer && new URL(document.referrer).origin === new URL(WIS).origin) sessionStorage.setItem('siteHome', WIS);
    home = sessionStorage.getItem('siteHome');
  } catch (x) { }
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
