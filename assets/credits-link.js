// Script 7 - Credits link (Rory, Dec 5, 2026).
// Rory: "I think we should be above board on everything."
// Puts a blue "Credits" button at the bottom middle of every page (version.js loads this file); on full-screen pages that
// don't scroll it stays small beside the v### badge at the top right.
// On a simulator or Measurement Lab tool it also says what outside code that simulator is built with,
// in the link's hover note, and the link jumps to that simulator's section of /credits/.
// It opens in a new tab, so the student stays inside the simulator (each simulator stands alone, CLAUDE.md rule 6).
// NEW SIMULATOR? Add it to SIMS below and to /credits/index.html, then run  python3 tools/credits_audit.py  (Script 8).
(function () {
  if (window.__creditsLink) return; window.__creditsLink = true;
  var T = 'three.js (MIT)', P = 'PeerJS (MIT)', Q = 'qrcode-generator (MIT)';
  // [path test, anchor on the credits page, outside code it uses]
  var SIMS = [
    [/^\/driving\/road-ready-multi\//, 'road-ready-multi', [T, P]],
    [/^\/driving\/road-ready-moto/, 'road-ready-moto', [T]],
    [/^\/driving\/road-ready/, 'road-ready', [T, P]],
    [/^\/driving\/motocross\//, 'motocross', [T, P, Q]],
    [/^\/driving\/(boat|drone|farm-loader|forklift|haul-truck|pallet-jack|rc-car)\//, null, [T]],
    [/^\/flight\//, 'flight', [T]],
    [/^\/golf\//, 'golf', [T]],
    [/^\/music\/whistle-carols\//, 'carol-trainer', []],
    [/^\/music\/carols\//, 'carol-trainer', []],
    [/^\/music\/trainer\//, 'carol-trainer', []],
    [/^\/nomad\/simulator\//, 'nomad', [T]],
    [/^\/robotics\/sumo\//, 'sumo', [T]],
    [/^\/measurement\/area-volume\//, 'area-volume', [T]],
    [/^\/measurement\/(?!common)[^/]+\//, 'measurement', []]
  ];
  function draw() {
    var badge = document.getElementById('site-version');
    if (!badge) return setTimeout(draw, 200);
    var path = location.pathname, anchor = '', libs = null;
    for (var i = 0; i < SIMS.length; i++) {
      var m = path.match(SIMS[i][0]);
      if (m) { anchor = SIMS[i][1] || ('driving-' + m[1]); libs = SIMS[i][2]; break; }
    }
    var a = document.createElement('a');
    a.id = 'site-credits';
    a.href = '/credits/' + (anchor ? '#' + anchor : '');
    a.target = '_blank'; a.rel = 'noopener';
    // Kept to one short word: a longer "Built with three.js (MIT)" pushed the badge down onto the speed panel
    // on Rory's phone-size test (Dec 5, 2026). The library names go in the hover note and on the credits page row.
    a.textContent = 'Credits';
    if (libs && libs.length) a.title = 'Built with ' + libs.join(', ') + '. Credits and licences open in a new tab.';
    else a.title = libs ? 'This tool uses no outside code. Credits and licences for the whole site open in a new tab.'
                        : 'Credits, licences and privacy for this site. Opens in a new tab.';
    // Dec 5, 2026 (Rory: "Move the credits to the bottom middle and make a blue color"): a blue Credits button centred at the
    // bottom of the page. Full-screen pages that don't scroll (most simulators) can't show anything below the screen, and a
    // fixed button at the bottom would sit on their controls, so there it stays small beside the v### badge, as before.
    var foot = document.createElement('div');
    foot.id = 'site-credits-foot';
    foot.setAttribute('style', 'text-align:center;margin:24px 0 18px;clear:both;');
    a.setAttribute('style', 'display:inline-block;font:700 20px/1.2 system-ui,sans-serif;color:#fff;background:#1f63c6;' +
      'border:1px solid #7cc4ff;border-radius:999px;padding:14px 32px;min-height:52px;box-sizing:border-box;text-decoration:none;');
    foot.appendChild(a);
    function place() {
      var de = document.documentElement, cs = getComputedStyle(document.body), cd = getComputedStyle(de);
      var lock = document.body.style.overflow === 'hidden';   // a pop-up window locking the page for a moment is not a full-screen page
      var scrolls = lock || (cs.overflowY !== 'hidden' && cd.overflowY !== 'hidden');
      if (scrolls) {
        if (a.parentNode !== foot) { var sep = badge.querySelector('.cr-sep'); if (sep) sep.remove(); foot.appendChild(a);
          a.setAttribute('style', 'display:inline-block;font:600 15px/1.2 system-ui,sans-serif;color:#fff;background:#1f63c6;border:1px solid #7cc4ff;border-radius:999px;padding:14px 32px;min-height:52px;box-sizing:border-box;text-decoration:none;'); }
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
