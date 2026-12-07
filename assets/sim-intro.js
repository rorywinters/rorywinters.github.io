// Script 10 - Simulator start card and company logo - V2 (Rory, Dec 6, 2026; V2 Dec 7: none on math and science pages).
// Loaded by credits-link.js (Script 7) on every simulator and Measurement Lab tool. The words come from
// assets/sim-intro-data.js, made by tools/sim_intro.py from the same table as the credits pages.
//
// 1. Start card (Rory: "a start page ... give credit to the people that we've basically taken their stuff from ... a short
//    description of what the simulator does ... the logo for the company ... as soon as you click anywhere, it goes to the
//    actual simulator"). Shown once per browser tab for each simulator, so changing lessons or courses doesn't show it again.
// 2. Company logo at the bottom (Rory: "on the bottom of basically all simulators, there should be the logo and the company
//    name, and when you tap the logo, it says what the company does"). On full-screen simulators it finds a clear spot along
//    the bottom (middle, then left, then right) so it never covers a control; if the bottom is full it sits small under the
//    v### badge. On pages that scroll it sits in the footer above the blue Credits button.
// No links to the WIS site (one-way rule, and each simulator stands alone).
(function () {
  if (window.__simIntro) return; window.__simIntro = true;

  var NAME = 'Winters Innovative Solutions';
  var ABOUT = NAME + ' is a prototyping company. We specialize in 3D printing, electronics and microcontrollers, ' +
    'and we also take on other projects, especially community-minded and innovative ideas.';
  var LOGO = '/assets/wis-logo-256.png';
  var Z = 2147483600;

  function el(tag, css, text) {
    var e = document.createElement(tag);
    if (css) e.setAttribute('style', css);
    if (text != null) e.textContent = text;
    return e;
  }
  function logoImg(px) {
    var i = el('img', 'width:' + px + 'px;height:' + px + 'px;display:block;flex:none;');
    i.src = LOGO; i.alt = NAME + ' logo'; i.draggable = false;
    return i;
  }

  // ---------------------------------------------------------------- styles
  var css = el('style');
  css.textContent =
    '#simIntro{position:fixed;inset:0;z-index:' + Z + ';background:rgba(8,16,30,.97);color:#e8eef6;overflow-y:auto;' +
      'font:15px/1.45 system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#simIntro .si-wrap{max-width:620px;margin:0 auto;padding:22px 18px 28px;display:flex;flex-direction:column;align-items:center;gap:14px;min-height:100%;box-sizing:border-box;justify-content:center}' +
    '#simIntro .si-co{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}' +
    '#simIntro .si-coname{font-weight:700;letter-spacing:.02em;color:#d9c48f;font-size:15px}' +
    '#simIntro .si-about{font-size:13px;color:#b8c4d3;max-width:430px}' +
    '#simIntro .si-main{text-align:center}' +
    '#simIntro h1{margin:0 0 6px;font:700 26px/1.15 system-ui,sans-serif;font-style:normal;color:#fff;letter-spacing:0;text-transform:none}' +
    '#simIntro .si-desc{margin:0;font-size:16px}' +
    '#simIntro .si-cred{width:100%;box-sizing:border-box;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:10px;padding:10px 14px;font-size:13px;color:#c9d4e2}' +
    '#simIntro .si-cred b{display:block;color:#fff;margin-bottom:4px;font-size:13px}' +
    '#simIntro .si-cred ul{margin:0;padding-left:18px}' +
    '#simIntro .si-cred .si-more{margin-top:6px;color:#9fb3c8}' +
    '#simIntro .si-go{font-weight:700;font-size:18px;color:#fff;background:#1f63c6;border:1px solid #7cc4ff;border-radius:999px;padding:10px 26px;animation:siPulse 1.6s ease-in-out infinite}' +
    '@keyframes siPulse{50%{transform:scale(1.05);box-shadow:0 0 18px rgba(124,196,255,.6)}}' +
    // phone held sideways: two columns so it fits without scrolling
    '@media (orientation:landscape) and (max-height:520px){' +
      '#simIntro .si-wrap{max-width:860px;flex-direction:row;flex-wrap:wrap;align-items:center;gap:10px 22px;padding:12px 16px}' +
      '#simIntro .si-co{flex:0 0 190px}#simIntro .si-co img{width:84px!important;height:84px!important}' +
      '#simIntro .si-right{flex:1 1 360px;display:flex;flex-direction:column;gap:8px;align-items:center}' +
      '#simIntro h1{font-size:21px!important}#simIntro .si-desc{font-size:14px}#simIntro .si-cred{padding:7px 12px;font-size:12px}' +
      '#simIntro .si-go{font-size:16px;padding:7px 22px}}' +
    '#simIntro .si-right{display:flex;flex-direction:column;gap:12px;align-items:center;width:100%}' +
    '#wisMark{display:flex;align-items:center;gap:6px;cursor:pointer;background:rgba(10,20,35,.72);color:#f2f5f9;' +
      'border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:3px 10px 3px 3px;font:600 12px/1.1 system-ui,sans-serif;' +
      'white-space:nowrap;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}' +
    '#wisMark.fixed{position:fixed;z-index:' + (Z - 10) + ';opacity:.85}' +
    '#wisMark.fixed:hover{opacity:1}' +
    '#wisMark.tiny{padding:2px;background:transparent;border:0}#wisMark.tiny span{display:none}' +
    '#wisMark.inbadge{display:inline-flex;vertical-align:middle;margin-right:5px;padding:0;background:transparent;border:0;pointer-events:auto}' +
    '#wisMark.inbadge img{width:18px!important;height:18px!important}#wisMark.inbadge span{display:none}' +
    '#wisMark.foot{display:inline-flex;margin:0 auto 12px;padding:4px 14px 4px 4px;font-size:14px;background:#0f1c2e}' +
    '#wisAbout{position:fixed;inset:0;z-index:' + (Z + 5) + ';background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '#wisAbout .wa-box{background:#0f1c2e;color:#e8eef6;border:1px solid #7cc4ff;border-radius:14px;max-width:420px;width:100%;' +
      'padding:18px 18px 14px;text-align:center;font:15px/1.45 system-ui,sans-serif;max-height:100%;overflow-y:auto;box-sizing:border-box}' +
    '#wisAbout h2{margin:8px 0 6px;font-size:19px;color:#d9c48f}#wisAbout p{margin:0 0 12px}' +
    '#wisAbout button{font:700 15px system-ui,sans-serif;color:#fff;background:#1f63c6;border:1px solid #7cc4ff;border-radius:999px;padding:8px 26px;cursor:pointer}';
  document.head.appendChild(css);

  // ---------------------------------------------------------------- which simulator is this?
  function findSim() {
    var list = window.SIM_INTRO || [], p = location.pathname;
    for (var i = 0; i < list.length; i++) if (new RegExp(list[i].f).test(p)) return list[i];
    return null;
  }

  // Keys and taps meant for the card must not also start the vehicle underneath it.
  function swallow(e) { e.stopPropagation(); e.stopImmediatePropagation(); if (e.type === 'keydown' || e.type === 'keyup') e.preventDefault(); }

  // ---------------------------------------------------------------- 1. start card
  function startCard(sim) {
    var key = 'simIntroSeen:' + sim.f;
    try { if (sessionStorage.getItem(key)) return; } catch (e) {}
    var what = sim.tool ? 'tool' : 'simulator';
    var o = el('div'); o.id = 'simIntro';
    o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', sim.name + ': tap anywhere to start');
    var w = el('div'); w.className = 'si-wrap';
    var co = el('div'); co.className = 'si-co';
    co.appendChild(logoImg(120));
    var cn = el('div', null, NAME); cn.className = 'si-coname'; co.appendChild(cn);
    var ab = el('div', null, ABOUT); ab.className = 'si-about'; co.appendChild(ab);
    var right = el('div'); right.className = 'si-right';
    var mn = el('div'); mn.className = 'si-main';
    mn.appendChild(el('h1', null, sim.name));
    var d = el('p', null, sim.desc); d.className = 'si-desc'; mn.appendChild(d);
    right.appendChild(mn);
    if (sim.credits && sim.credits.length) {
      var cr = el('div'); cr.className = 'si-cred';
      cr.appendChild(el('b', null, 'Thank you to'));
      var ul = el('ul');
      sim.credits.forEach(function (c) { ul.appendChild(el('li', null, c)); });
      cr.appendChild(ul);
      var more = el('div', null, 'Everything else in this ' + what + ' was written for it. Full credits and licences: tap the blue Credits button.');
      more.className = 'si-more'; cr.appendChild(more);
      right.appendChild(cr);
    }
    var go = el('div', null, 'Tap anywhere to start'); go.className = 'si-go';
    if (!matchMedia('(pointer:coarse)').matches) go.textContent = 'Click anywhere or press any key to start';
    right.appendChild(go);
    w.appendChild(co); w.appendChild(right); o.appendChild(w);

    var shownAt = Date.now();
    function close(e) {
      if (e) swallow(e);
      if (Date.now() - shownAt < 250) return;            // ignore a tap that was already on its way when the card appeared
      try { sessionStorage.setItem(key, '1'); } catch (er) {}
      window.removeEventListener('keydown', onKey, true);
      o.remove();
      setTimeout(function () { window.removeEventListener('keyup', swallowKey, true); }, 400);   // let the key that closed it come back up
    }
    function onKey(e) { swallow(e); if (e.key === 'Tab') return; close(); }
    function swallowKey(e) { swallow(e); }
    ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend'].forEach(function (t) {
      o.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true });
    });
    o.addEventListener('click', close);
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('keyup', swallowKey, true);
    document.body.appendChild(o);
  }

  // ---------------------------------------------------------------- 2. about box (tap the logo)
  function about(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    if (document.getElementById('wisAbout')) return;
    var o = el('div'); o.id = 'wisAbout'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'About ' + NAME);
    var b = el('div'); b.className = 'wa-box';
    var lg = logoImg(96); lg.style.margin = '0 auto'; b.appendChild(lg);
    b.appendChild(el('h2', null, NAME));
    b.appendChild(el('p', null, ABOUT));
    var x = el('button', null, 'Close'); x.type = 'button'; b.appendChild(x);
    o.appendChild(b);
    function shut(ev) { if (ev) swallow(ev); window.removeEventListener('keydown', key, true); o.remove(); }
    function key(ev) { swallow(ev); if (ev.key === 'Escape' || ev.key === 'Enter' || ev.key === ' ') shut(); }
    ['pointerdown', 'mousedown', 'touchstart', 'pointerup', 'mouseup', 'touchend'].forEach(function (t) {
      o.addEventListener(t, function (ev) { ev.stopPropagation(); }, { passive: true });
    });
    o.addEventListener('click', function (ev) { if (ev.target === o || ev.target === x) shut(ev); else ev.stopPropagation(); });
    window.addEventListener('keydown', key, true);
    document.body.appendChild(o);
    x.focus();
  }

  // ---------------------------------------------------------------- 3. the logo at the bottom
  function mark() {
    var m = el('div'); m.id = 'wisMark';
    m.setAttribute('role', 'button'); m.tabIndex = 0;
    m.title = 'About ' + NAME;
    m.appendChild(logoImg(26));
    m.appendChild(el('span', null, NAME));
    ['pointerdown', 'mousedown', 'touchstart'].forEach(function (t) {
      m.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true });
    });
    m.addEventListener('click', about);
    m.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') about(e); });
    return m;
  }

  // Is anything the student can see or tap sitting where the logo would go?
  // Checks every element on the page, including labels that let taps pass through (pointer-events:none), which the
  // browser's own point test can't see.
  function blocked(r) {
    var big = innerWidth * innerHeight * 0.6, pad = 3;
    var all = document.body.getElementsByTagName('*');
    for (var i = 0; i < all.length; i++) {
      var h = all[i];
      if (h.id === 'wisMark' || h.closest('#wisMark') || h.id === 'simIntro' || h.id === 'wisAbout') continue;
      var t = h.tagName;
      if (t === 'SCRIPT' || t === 'STYLE' || t === 'LINK' || t === 'META') continue;
      var b = h.getBoundingClientRect();
      if (!b.width || !b.height) continue;
      if (b.right < r.left - pad || b.left > r.right + pad || b.bottom < r.top - pad || b.top > r.bottom + pad) continue;
      if (b.width * b.height > big) continue;                 // the 3D view, full-screen layers and backgrounds
      if (h.checkVisibility && !h.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      var cs = getComputedStyle(h);
      var paints = /^(IMG|CANVAS|SVG|svg|VIDEO|BUTTON|INPUT|SELECT|TEXTAREA|A)$/.test(t) ||
        (cs.backgroundColor && !/rgba\(.*,\s*0\)$|transparent/.test(cs.backgroundColor)) ||
        cs.backgroundImage !== 'none' || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderBottomWidth) > 0;
      if (!paints) for (var c = h.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && c.nodeValue.trim()) { paints = true; break; }
      if (paints) return true;
    }
    return false;
  }

  function placeFixed(m) {
    if (m.parentNode !== document.body) document.body.appendChild(m);
    m.removeAttribute('style'); m.className = 'fixed';
    var spots = ['mid', 'left', 'right'];
    for (var pass = 0; pass < 2; pass++) {
      m.classList.toggle('tiny', pass === 1);
      for (var s = 0; s < spots.length; s++) {
        m.style.top = ''; m.style.bottom = '6px'; m.style.right = ''; m.style.transform = '';
        if (spots[s] === 'mid') { m.style.left = '50%'; m.style.transform = 'translateX(-50%)'; }
        else if (spots[s] === 'left') m.style.left = '6px';
        else { m.style.left = 'auto'; m.style.right = '6px'; }
        if (!blocked(m.getBoundingClientRect())) return;
      }
    }
    // the whole bottom is busy (most phones while driving): a small logo inside the v### · Credits badge at the top right,
    // which always has room kept for it, so it never covers a control
    var v = document.getElementById('site-version');
    if (!v) { m.style.top = '-200px'; return; }
    m.className = 'inbadge'; m.removeAttribute('style');
    if (m.parentNode !== v) v.insertBefore(m, v.firstChild);
  }

  function keepPlaced(m) {
    var foot = document.getElementById('site-credits-foot');
    if (foot && foot.parentNode) {                                      // a page that scrolls: sit above the Credits button
      if (m.parentNode !== foot) {
        m.className = 'foot'; m.removeAttribute('style');
        var wrap = document.getElementById('wisMarkRow') || el('div', 'text-align:center;');
        wrap.id = 'wisMarkRow'; wrap.appendChild(m);
        foot.insertBefore(wrap, foot.firstChild);
      }
      return;
    }
    var row = document.getElementById('wisMarkRow'); if (row) row.remove();
    if (document.getElementById('simIntro')) { if (m.parentNode) m.remove(); return; }   // wait until the start card is gone
    placeFixed(m);
  }

  function go() {
    var sim = findSim();
    if (sim) startCard(sim);
    var m = mark();
    setTimeout(function () { keepPlaced(m); }, 600);
    setInterval(function () { keepPlaced(m); }, 2500);
    window.addEventListener('resize', function () { setTimeout(function () { keepPlaced(m); }, 150); });
    document.addEventListener('click', function () { setTimeout(function () { keepPlaced(m); }, 300); }, true);
  }

  // Math and science pages skip the start card and the company logo (Rory, Dec 7, 2026: "a little self promoting"
  // for class work). Measurement Lab, Math Lab and math-dav only; vehicles, games and the other simulators keep both.
  var CLASS_ONLY = /^\/(measurement|math|math-dav)(\/|$)/;

  function boot() {
    if (CLASS_ONLY.test(location.pathname)) return;
    if (window.SIM_INTRO) return go();
    var s = document.createElement('script');
    s.src = '/assets/sim-intro-data.js?v=1';
    s.onload = go; s.onerror = go;
    document.head.appendChild(s);
  }
  if (document.body) boot(); else document.addEventListener('DOMContentLoaded', boot);
})();
