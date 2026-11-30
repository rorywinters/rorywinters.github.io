// ==========================================================
//  ROAD READY - NEW BUILD CHECK - V1
//  Every 30 s the page asks build.json which build is live. If it is
//  newer than the one this page was loaded with (window.RR_BUILD), a
//  flashing "Test new build" button appears at the top of the screen.
//  Pressing it reloads the page with the new build. Nothing else changes,
//  so a student mid-drive can finish first.
//  To release a new build: change "build" in build.json AND window.RR_BUILD
//  in index.html (same value), and bump sim.js?v= so the new code loads.
// ==========================================================
(function () {
  const mine = window.RR_BUILD || '';
  const css = document.createElement('style');
  css.textContent = '#rrNewBuild{position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:9999;font:800 18px/1.2 system-ui,Arial,sans-serif;' +
    'padding:12px 22px;border-radius:12px;border:3px solid #fff;background:#16a34a;color:#fff;cursor:pointer;box-shadow:0 4px 18px rgba(0,0,0,.5);animation:rrFlash 1s infinite}' +
    '@keyframes rrFlash{0%,100%{background:#16a34a;transform:translateX(-50%) scale(1)}50%{background:#f59e0b;transform:translateX(-50%) scale(1.06)}}';
  document.head.append(css);
  let shown = false;
  function check() {
    fetch('build.json?t=' + Date.now(), { cache: 'no-store' }).then(r => r.json()).then(j => {
      if (!j || !j.build || j.build === mine || shown) return;
      shown = true;
      const b = document.createElement('button'); b.id = 'rrNewBuild'; b.type = 'button';
      b.textContent = '★ Test new build ★';
      b.title = j.note || 'A new version of Road Ready is ready. Press to load it.';
      b.onclick = () => { location.href = location.pathname + '?build=' + encodeURIComponent(j.build); };
      document.body.append(b);
    }).catch(() => {});
  }
  setTimeout(check, 3000);
  setInterval(check, 30000);
})();
