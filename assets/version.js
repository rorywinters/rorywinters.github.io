// Site version badge (Rory, Dec 4, 2026): a small "v###" at the top right of every page,
// so he can tell which version of the site he is looking at.
// BUMP SITE_VERSION BY 1 ON EVERY PUSH (see CLAUDE.md rule 12).
window.SITE_VERSION = 535;
window.SITE_VERSION_DATE = 'Dec 15, 2026';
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
    // Dec 4, 2026 (Rory: "the version number and one of the buttons conflicts in the top right, so you're going to have to
    // shuffle things over a little bit"): a full-screen top bar that runs under the badge is nudged left to make room.
    roomCheck(); setTimeout(roomCheck, 800); setTimeout(roomCheck, 1500); setTimeout(roomCheck, 2500); setInterval(roomCheck, 4000);
    window.addEventListener('resize', function () { setTimeout(roomCheck, 100); });
  }
  function fixedBox(el) {          // nearest fixed / sticky box holding this element (not a full-screen layer like the 3D view)
    for (var e = el; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
      var p = getComputedStyle(e).position;
      if (p === 'fixed' || p === 'sticky') return e.getBoundingClientRect().height < innerHeight * 0.3 ? e : null;
    }
    return null;
  }
  function roomCheck() {
    var b = document.getElementById('site-version'); if (!b) return;
    var r = b.getBoundingClientRect(), y = r.top + r.height / 2, done = [];
    [r.left + 1, r.left + r.width / 2, r.right - 1].forEach(function (x) {
      (document.elementsFromPoint ? document.elementsFromPoint(x, y) : []).forEach(function (el) {
        if (el === b || !el.closest('a,button,select,input,span,b,label,[id]')) return;
        var box = fixedBox(el); if (!box || done.indexOf(box) >= 0 || box.contains(b)) return;
        done.push(box);
        if (box.dataset.vroom) {      // already made room once and something is STILL under the badge (the bar is wider than the screen):
          b.style.top = Math.round(box.getBoundingClientRect().bottom + 2) + 'px';   // Dec 4 2026 (boat on Rory's phone): drop the badge just under the bar
          return;
        }
        box.dataset.vroom = '1'; setTimeout(roomCheck, 60);   // look again right away: if it still doesn't fit, the badge drops under the bar
        var need = Math.ceil(innerWidth - r.left + 6), br = box.getBoundingClientRect();
        if (innerWidth - br.right >= need) return;
        var cs = getComputedStyle(box);
        if (br.width > innerWidth * 0.5) box.style.paddingRight = (parseFloat(cs.paddingRight) + need - (innerWidth - br.right)) + 'px';   // a bar across the top
        else box.style.right = (parseFloat(cs.right) || 0) + need - (innerWidth - br.right) + 'px';                                        // a small box in the corner
      });
    });
  }
  if (document.body) draw(); else document.addEventListener('DOMContentLoaded', draw);
  // Dec 5, 2026: the Credits link beside the badge (Script 7, assets/credits-link.js)
  var cl = document.createElement('script'); cl.src = '/assets/credits-link.js?v=6'; cl.defer = true;
  (document.head || document.documentElement).appendChild(cl);
  // Dec 7, 2026: one bar open at a time on every page (Script 11, assets/accordion.js)
  var ac = document.createElement('script'); ac.src = '/assets/accordion.js?v=1'; ac.defer = true;
  (document.head || document.documentElement).appendChild(ac);
})();
