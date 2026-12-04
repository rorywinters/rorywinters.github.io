// Site version badge (Rory, Dec 4, 2026): a small "v###" at the top right of every page,
// so he can tell which version of the site he is looking at.
// BUMP SITE_VERSION BY 1 ON EVERY PUSH (see CLAUDE.md rule 12).
window.SITE_VERSION = 76;
window.SITE_VERSION_DATE = 'Dec 4, 2026';
(function () {
  if (window.__siteVersionBadge) return; window.__siteVersionBadge = true;
  function draw() {
    var b = document.createElement('div');
    b.id = 'site-version';
    b.textContent = 'v' + String(window.SITE_VERSION).padStart(3, '0');
    b.title = 'Site version ' + b.textContent + ' (' + window.SITE_VERSION_DATE + ')';
    b.setAttribute('style', 'position:fixed;top:4px;right:6px;z-index:2147483000;font:13px/1.2 system-ui,sans-serif;' +
      'color:#777;background:rgba(255,255,255,.75);padding:1px 5px;border-radius:4px;pointer-events:none;');
    document.body.appendChild(b);
  }
  if (document.body) draw(); else document.addEventListener('DOMContentLoaded', draw);
})();
