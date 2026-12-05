// ==========================================================
//  LESSON SITE - NEW VERSION CHECK - V2 (Dec 5, 2026: skipped when the visitor switched on Save phone data)
//  Rory: "have the message for test new build on all lessons".
//  The same flashing badge as Road Ready, on every page of the site.
//  How it works (no build numbers to keep up to date):
//  - When the page opens, it remembers the version stamp (ETag or
//    Last-Modified from GitHub Pages) of the page itself, its lesson.md
//    (lessons made from markdown) and the site's own scripts and styles.
//  - Every 60 s it asks again (HEAD request, no download). If any of
//    them changed, a small flashing "Test new version" badge appears at
//    the left edge. Tap once to confirm, tap again to reload.
//  - Road Ready pages have their own build check, so this skips them.
//  - Quiet if offline or if the server gives no stamp.
// ==========================================================
(function () {
  if (window.RR_BUILD || window.__newVersionCheck) return;          // Road Ready has its own badge
  window.__newVersionCheck = true;
  const here = location.origin;
  const files = new Set([location.pathname]);
  if (document.querySelector('script[src*="md-lesson.js"]')) files.add(new URL('lesson.md', location.href).pathname);
  document.querySelectorAll('script[src],link[rel="stylesheet"][href]').forEach(el => {
    try {
      const u = new URL(el.getAttribute('src') || el.getAttribute('href'), location.href);
      if (u.origin === here && !/three|newversion/.test(u.pathname)) files.add(u.pathname);
    } catch (e) { /* skip */ }
  });
  const stamp = (r) => r.ok ? (r.headers.get('etag') || r.headers.get('last-modified') || '') : '';
  const first = {};
  let shown = false;
  function ask(p) { return fetch(p + '?nv=' + Date.now(), { method: 'HEAD', cache: 'no-store' }).then(stamp).catch(() => ''); }
  function show() {
    if (shown) return; shown = true;
    const css = document.createElement('style');
    css.textContent = '#siteNewVer{position:fixed;left:8px;top:42%;z-index:9999;font:800 15px/1.2 system-ui,Arial,sans-serif;max-width:160px;' +
      'padding:9px 12px;border-radius:10px;border:2px solid #fff;background:#16a34a;color:#fff;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.45);animation:siteNvF 1.4s infinite}' +
      '@keyframes siteNvF{0%,100%{background:#16a34a}50%{background:#f59e0b}}@media print{#siteNewVer{display:none}}';
    document.head.append(css);
    const b = document.createElement('button'); b.id = 'siteNewVer'; b.type = 'button';
    b.textContent = '★ Test new version ★';
    b.title = 'This page was updated. Press to load the new version.';
    let armed = false;
    b.onclick = () => {
      if (!armed) { armed = true; b.textContent = 'Tap again to load it (the page reloads)'; setTimeout(() => { armed = false; b.textContent = '★ Test new version ★'; }, 4000); return; }
      const u = new URL(location.href); u.searchParams.set('v', Date.now()); location.href = u.toString();
    };
    document.body.append(b);
  }
  function start() { files.forEach(p => ask(p).then(s => { first[p] = s; })); }
  function check() {
    if (shown || document.hidden) return;
    try { if (localStorage.getItem('dataSaver') === '1') return; } catch (e) { }   // V2 (Dec 5, 2026): Save phone data switch (Music Trainer settings)
    files.forEach(p => ask(p).then(s => { if (s && first[p] && s !== first[p]) show(); if (s && !first[p]) first[p] = s; }));
  }
  setTimeout(start, 1500);
  setInterval(check, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
})();
