// Script 7 - Credits link (Rory, Dec 5, 2026).
// Rory: "I think we should be above board on everything."
// Puts a small "Credits" link beside the v### badge at the top right of every page (version.js loads this file).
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
    a.setAttribute('style', 'pointer-events:auto;color:#777;text-decoration:underline;margin-left:6px;');
    badge.style.pointerEvents = 'none';
    badge.appendChild(document.createTextNode(' ·'));
    badge.appendChild(a);
  }
  if (document.body) draw(); else document.addEventListener('DOMContentLoaded', draw);
})();
