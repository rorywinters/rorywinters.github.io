// Script 7 - Credits link - V4 (Dec 6, 2026: loads Script 10, the simulator start card and company logo) - was V3 (Rory, Dec 5, 2026).
// Rory: "I think we should be above board on everything."
// Puts a blue "Credits" button at the bottom middle of every page (version.js loads this file); on full-screen pages that
// don't scroll it stays small beside the v### badge at the top right.
// V3 (Rory, Dec 5, 2026: "the credit should be very specific to the simulator that we're using ... self-contained simulator"):
// on a simulator or Measurement Lab tool the button opens THAT simulator's own credits page (<its folder>/credits/, made by
// tools/sim_credits.py, Script 9) in the SAME tab, so the student never leaves the simulator; its Back button returns.
// The hover note names the main outside code first. Every other page links to the site-wide /credits/ page.
// NEW SIMULATOR? Add it to SIMS below and to tools/sim_credits.py, then run  python3 tools/sim_credits.py  and
// python3 tools/credits_audit.py  (Script 8).
(function () {
  if (window.__creditsLink) return; window.__creditsLink = true;
  if (/\/credits\//.test(location.pathname)) return;          // a credits page needs no Credits button
  var T = 'three.js (MIT)', P = 'PeerJS (MIT)', Q = 'qrcode-generator (MIT)';
  // [path test, this simulator's credits page (a function of the match, or a string), main outside code it uses]
  var SIMS = [
    [/^\/driving\/road-ready-multi\//, '/driving/road-ready-multi/credits/', [T, P]],
    [/^\/driving\/road-ready-moto/, '/driving/road-ready-moto/credits/', [T]],
    [/^\/driving\/road-ready/, '/driving/road-ready/credits/', [T, P]],
    [/^\/driving\/motocross\//, '/driving/motocross/credits/', [T, P, Q]],
    [/^\/driving\/(boat|drone|farm-loader|forklift|haul-truck|pallet-jack|rc-car)\//, function (m) { return '/driving/' + m[1] + '/credits/'; }, [T]],
    [/^\/flight\//, '/flight/credits/', [T]],
    [/^\/golf\//, '/golf/credits/', [T]],
    [/^\/music\/(trainer|carols|whistle-carols|range)\//, '/music/trainer/credits/', []],   // Dec 6 2026: Find my range is part of the Music Trainer
    [/^\/nomad\/simulator\//, '/nomad/simulator/credits/', [T]],
    [/^\/robotics\/sumo\//, '/robotics/sumo/credits/', [T]],
    [/^\/measurement\/area-volume\//, '/measurement/area-volume/credits/', [T]],
    // a tool's grade versions share its page: ruler-8 and ruler-9-10 -> ruler, vernier-caliper-002 -> vernier-caliper
    [/^\/measurement\/(?!common\/)([^/]+)\//, function (m) { return '/measurement/' + m[1].replace(/-\d.*$/, '') + '/credits/'; }, []]
  ];
  // Script 10 (Dec 6, 2026): every simulator and tool also gets the start card and the company logo at the bottom.
  for (var k = 0; k < SIMS.length; k++) if (SIMS[k][0].test(location.pathname)) {
    var si = document.createElement('script'); si.src = '/assets/sim-intro.js?v=2'; si.defer = true;
    (document.head || document.documentElement).appendChild(si); break;
  }
  function draw() {
    var badge = document.getElementById('site-version');
    if (!badge) return setTimeout(draw, 200);
    var path = location.pathname, href = '/credits/', libs = null;
    for (var i = 0; i < SIMS.length; i++) {
      var m = path.match(SIMS[i][0]);
      if (m) { href = typeof SIMS[i][1] === 'function' ? SIMS[i][1](m) : SIMS[i][1]; libs = SIMS[i][2]; break; }
    }
    var a = document.createElement('a');
    a.id = 'site-credits';
    a.href = href;
    if (!libs) { a.target = '_blank'; a.rel = 'noopener'; }   // lesson pages: the site-wide list opens in a new tab, as before
    // Kept to one short word: a longer "Built with three.js (MIT)" pushed the badge down onto the speed panel
    // on Rory's phone-size test (Dec 5, 2026). The library names go in the hover note and on the credits page.
    a.textContent = 'Credits';
    var what = /^\/measurement\//.test(path) ? 'tool' : /^\/music\//.test(path) ? 'trainer' : 'simulator';
    if (libs && libs.length) a.title = 'Built with ' + libs.join(', ') + '. Tap for this ' + what + '\'s credits.';
    else a.title = libs ? 'Made from scratch for this site. Tap for this ' + what + '\'s credits.'
                        : 'Credits, licences and privacy for this site. Opens in a new tab.';
    // Dec 5, 2026 (Rory: "Move the credits to the bottom middle and make a blue color"): a blue Credits button centred at the
    // bottom of the page. Full-screen pages that don't scroll (most simulators) can't show anything below the screen, and a
    // fixed button at the bottom would sit on their controls, so there it stays small beside the v### badge, as before.
    var foot = document.createElement('div');
    foot.id = 'site-credits-foot';
    // Dec 6, 2026 (Rory: "The credits button is too big and it's too high, so drop it by, I don't know, 3 or 4 lines"):
    // smaller button, with about 4 more lines of space above it.
    foot.setAttribute('style', 'text-align:center;margin:120px 0 18px;clear:both;');
    a.setAttribute('style', 'display:inline-block;font:600 15px/1.2 system-ui,sans-serif;color:#fff;background:#1f63c6;' +
      'border:1px solid #7cc4ff;border-radius:999px;padding:8px 20px;min-height:36px;box-sizing:border-box;text-decoration:none;');
    foot.appendChild(a);
    function place() {
      var de = document.documentElement, cs = getComputedStyle(document.body), cd = getComputedStyle(de);
      var lock = document.body.style.overflow === 'hidden';   // a pop-up window locking the page for a moment is not a full-screen page
      var scrolls = lock || (cs.overflowY !== 'hidden' && cd.overflowY !== 'hidden');
      if (scrolls) {
        if (a.parentNode !== foot) { var sep = badge.querySelector('.cr-sep'); if (sep) sep.remove(); foot.appendChild(a);
          a.setAttribute('style', 'display:inline-block;font:600 15px/1.2 system-ui,sans-serif;color:#fff;background:#1f63c6;border:1px solid #7cc4ff;border-radius:999px;padding:8px 20px;min-height:36px;box-sizing:border-box;text-decoration:none;'); }
        if (document.body.lastElementChild !== foot) document.body.appendChild(foot);
      } else if (a.parentNode !== badge) {
        if (foot.parentNode) foot.remove();
        var sp = document.createElement('span'); sp.className = 'cr-sep'; sp.textContent = ' ·'; badge.appendChild(sp);
        a.setAttribute('style', 'pointer-events:auto;color:#1f63c6;font-weight:700;font-size:15px;text-decoration:underline;margin-left:6px;');
        badge.style.pointerEvents = 'none'; badge.appendChild(a);
      }
    }
    place(); setTimeout(place, 1000); setInterval(place, 2000);
  }
  if (document.body) draw(); else document.addEventListener('DOMContentLoaded', draw);
})();
