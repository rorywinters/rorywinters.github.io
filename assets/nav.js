// ==========================================================
//  LESSON SITE - HOME / BACK BUTTONS - V1
//  Rory: "Add a home, back, to each page for navigation".
//  Two small buttons on every page:
//   ⌂ Home  -> the site's home page (rorywinters.github.io)
//   ← Back  -> the page you came from on this site; if you opened the
//              page straight from a link (Classroom, QR code), it goes up
//              one level instead (the lesson's section page).
//  Where they go: into the tool's top bar (Measurement Lab, Math Lab),
//  in front of the "Lessons › …" path on section and lesson pages, or a
//  slim strip at the top of the page for anything else.
//  Not on the home page (Back only there would be odd) and not inside the
//  Road Ready simulators (full-screen; they have their own menus).
// ==========================================================
(function () {
  if (window.__siteNav) return; window.__siteNav = true;
  const path = location.pathname.replace(/index\.html$/, '');
  if (path === '/' || /\/driving\/road-ready(-multi)?\/$/.test(path)) return;
  const css = document.createElement('style');
  css.textContent = `
.siteNav{display:inline-flex;gap:6px;align-items:center;margin-right:10px;vertical-align:middle}
.siteNav a{display:inline-flex;align-items:center;gap:4px;font:600 14px/1 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#1e3a5f;
  background:#eef3f8;border:1px solid #c8d4e0;border-radius:8px;padding:6px 10px;text-decoration:none;white-space:nowrap;min-height:32px;box-sizing:border-box}
.siteNav a:hover{background:#dde8f3}
.siteNavStrip{padding:6px 12px;background:#fff;border-bottom:1px solid #dde3ea}
@media print{.siteNav,.siteNavStrip{display:none}}`;
  document.head.append(css);
  const up = () => { const p = path.replace(/[^/]+\/$/, ''); return p || '/'; };
  function make() {
    const n = document.createElement('span'); n.className = 'siteNav'; n.setAttribute('role', 'navigation'); n.setAttribute('aria-label', 'Site');
    n.innerHTML = '<a href="/" title="Home page">⌂ Home</a><a href="' + up() + '" title="Back">← Back</a>';
    n.lastChild.addEventListener('click', (e) => {
      let same = false; try { same = document.referrer && new URL(document.referrer).origin === location.origin && new URL(document.referrer).pathname !== location.pathname; } catch (x) { }
      if (same && history.length > 1) { e.preventDefault(); history.back(); }
    });
    return n;
  }
  function place() {
    if (document.querySelector('.siteNav')) return true;
    const top = document.querySelector('.top');
    if (top) { top.prepend(make()); return true; }
    const crumb = document.querySelector('.crumb');
    if (crumb) { crumb.prepend(make()); return true; }
    return false;
  }
  function start() {
    if (place()) return;
    const mo = new MutationObserver(() => { if (place()) mo.disconnect(); });     // lesson pages build their path a moment later
    mo.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => { mo.disconnect(); if (!document.querySelector('.siteNav')) { const s = document.createElement('div'); s.className = 'siteNavStrip'; s.append(make()); document.body.prepend(s); } }, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
