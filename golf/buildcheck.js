// ==========================================================
//  GOLF - NEW BUILD CHECK - V1 (script #4, build golf-1, Dec 3 2026; copy of Boat Ready buildcheck.js)
//  Rory: "I had an idea about a golf simulator ... start with the simulator, and then we'll see what works."
//  V2: small badge at the left edge (not over the top bar or mirrors), gentle
//  flash, and the first tap asks to confirm (a second tap reloads).
//  Every 30 s the page asks build.json which build is live. If it is
//  newer than the one this page was loaded with (window.RR_BUILD), a
//  flashing "Test new build" button appears at the top of the screen.
//  Pressing it reloads the page with the new build. Nothing else changes,
//  so a student mid-round can finish first.
//  To release a new build: change "build" in build.json AND window.RR_BUILD
//  in index.html (same value), and bump golf.js?v= so the new code loads.
// ==========================================================
(function () {
  const mine = window.RR_BUILD || '';
  const css = document.createElement('style');
  css.textContent = '#rrNewBuild{position:fixed;left:8px;top:42%;z-index:20;font:800 15px/1.2 system-ui,Arial,sans-serif;max-width:150px;' +
    'padding:9px 12px;border-radius:10px;border:2px solid #fff;background:#16a34a;color:#fff;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.45);animation:rrFlash 1.4s infinite}' +
    '@keyframes rrFlash{0%,100%{background:#16a34a}50%{background:#f59e0b}}';
  document.head.append(css);
  let shown = false;
  function check() {
    fetch('build.json?t=' + Date.now(), { cache: 'no-store' }).then(r => r.json()).then(j => {
      if (!j || !j.build || j.build === mine || shown) return;
      shown = true;
      const b = document.createElement('button'); b.id = 'rrNewBuild'; b.type = 'button';
      b.textContent = '★ Test new build ★';
      b.title = j.note || 'A new version of the golf simulator is ready. Press to load it.';
      let armed = false;
      b.onclick = () => {
        if (!armed) { armed = true; b.textContent = 'Tap again to load it (your round restarts)'; setTimeout(() => { armed = false; b.textContent = '★ Test new build ★'; }, 4000); return; }
        location.href = location.pathname + '?build=' + encodeURIComponent(j.build);
      };
      document.body.append(b);
    }).catch(() => {});
  }
  setTimeout(check, 3000);
  setInterval(check, 30000);
})();
