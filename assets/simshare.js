// LESSON SITE - SIMULATOR SHARE BUTTON - V2  (script #1, Dec 5 2026)
// =====================================================================================
// V2 (Rory, Dec 5 2026): "have a share button, and it basically opens up a QR code on the screen, and then
// somebody with another phone can just take a shot of it and get the app that way ... make sure all the
// simulators are independent ... QR code is very specific to that particular simulator".
//   SHARE opens a panel with a big QR code for THIS simulator's start screen only, the link itself,
//   📋 Copy link (paste into a text) and 📤 Send (the phone's own share menu: Messages, email ...).
//   The QR code is made on the phone itself (assets/qrcode/qrcode.js, MIT, a copy kept on this site),
//   so nothing is sent anywhere and it works with Save phone data on.
//   The link is always the simulator's own start address (from sitehome.js / <meta name="sim-root">),
//   never the WIS list or another simulator, so whoever scans it gets just this one simulator.
// V1 (Dec 2 2026): green SHARE button in the simulator's top bar, after Home / Lessons.
// Loaded by every simulator page, and by sitehome.js (V6) on any simulator page that forgot it.
// =====================================================================================
(function () {
  'use strict';
  if (window.__simShare) return; window.__simShare = true;
  function root() {
    var m = document.querySelector('meta[name="sim-root"]');
    return window.SIM_ROOT || (m && m.content) || location.pathname.replace(/index\.html$/, '');
  }
  function link() {                       // this simulator's start screen, nothing else
    var x = new URL(location.href), r = root(), keep = new URLSearchParams();
    var d = x.searchParams.get('do'); if (d && x.pathname.indexOf(r) === 0) keep.set('do', d);   // Music Trainer: same instrument
    var q = keep.toString();
    return x.origin + r + (q ? '?' + q : '');
  }
  function name() {
    var t = (document.title || 'Simulator').replace(/\s*[|·-]\s*(3D Game Design|Winters Innovative Solutions).*$/i, '').trim();
    return t || 'Simulator';
  }
  var css = document.createElement('style');
  css.textContent =
    '#simShareBtn{display:inline-flex;align-items:center;gap:4px;font:800 13px/1 system-ui,sans-serif;color:#fff;background:#15803d;border:1px solid #4ade80;' +
    'border-radius:8px;padding:6px 10px;cursor:pointer;white-space:nowrap;touch-action:manipulation;margin:0 4px}' +
    '#simShareBtn:active{background:#ffd84a;color:#111}' +
    '#simShareBtn svg{width:15px;height:15px}' +
    '#simShareBtn.float{position:fixed;left:10px;bottom:10px;z-index:9000;box-shadow:0 4px 14px rgba(0,0,0,.45);padding:9px 12px}' +
    '#simShareBack{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:10000}' +
    '#simSharePanel{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:10001;width:min(380px,92vw);max-height:92vh;overflow:auto;' +
    'background:#0e1828;color:#fff;border:2px solid #4ade80;border-radius:16px;padding:14px 16px;font:15px/1.4 system-ui,sans-serif;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.6)}' +
    '#simSharePanel h2{margin:0 30px 4px;font-size:19px}' +
    '#simSharePanel .qr{background:#fff;border-radius:12px;padding:10px;margin:8px auto;width:min(280px,70vw);line-height:0}' +
    '#simSharePanel .qr svg{width:100%;height:auto}' +
    '#simSharePanel .lnk{font-size:13px;color:#cfe3ff;word-break:break-all;user-select:all;background:#1a2940;border-radius:8px;padding:6px 8px;margin:6px 0}' +
    '#simSharePanel .row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:8px}' +
    '#simSharePanel button{min-height:44px;padding:8px 14px;border-radius:999px;border:1px solid #4ade80;background:#15803d;color:#fff;font:700 15px system-ui,sans-serif;cursor:pointer}' +
    '#simSharePanel button.lite{background:transparent;border-color:#5b6b85}' +
    '#simSharePanel .x{position:absolute;right:10px;top:10px;width:40px;min-height:40px;padding:0;border-radius:50%;background:transparent;border-color:#5b6b85}' +
    '#simSharePanel .ok{color:#4ade80;font-weight:700;min-height:1.4em}' +
    '@media (max-width:1000px){#simShareBtn{padding:5px 7px;font-size:12px}}' +
    '@media (max-height:520px){#simShareBtn .t{display:none}#simSharePanel .qr{width:min(200px,45vh)}}';
  document.head.appendChild(css);
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/></svg>';
  var qrLoad = null;
  function loadQR() {
    if (window.qrcode) return Promise.resolve(window.qrcode);
    if (!qrLoad) qrLoad = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = '/assets/qrcode/qrcode.js?v=1';
      s.onload = function () { window.qrcode ? res(window.qrcode) : rej(); }; s.onerror = function () { qrLoad = null; rej(); };
      document.head.appendChild(s);
    });
    return qrLoad;
  }
  function copyText(u, ok, bad) {
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(u).then(ok, bad); else bad();
  }
  function close() {
    var p = document.getElementById('simSharePanel'), b = document.getElementById('simShareBack');
    if (p) p.remove(); if (b) b.remove();
  }
  function open(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    try { this.blur(); } catch (x) {}
    close();
    var u = link(), t = name();
    var back = document.createElement('div'); back.id = 'simShareBack'; back.onclick = close;
    var p = document.createElement('div'); p.id = 'simSharePanel'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'true'); p.setAttribute('aria-label', 'Share ' + t);
    p.innerHTML = '<button type="button" class="x" aria-label="Close">✕</button><h2>Share ' + t.replace(/</g, '&lt;') + '</h2>' +
      '<div>Point another phone\'s camera at this code to open this simulator.</div>' +
      '<div class="qr" aria-label="QR code for ' + t.replace(/"/g, '') + '">…</div>' +
      '<div class="lnk"></div><div class="ok" aria-live="polite"></div>' +
      '<div class="row"><button type="button" class="cp">📋 Copy link</button>' + (navigator.share ? '<button type="button" class="sd lite">📤 Send…</button>' : '') + '</div>';
    p.querySelector('.lnk').textContent = u;
    document.body.appendChild(back); document.body.appendChild(p);
    var ok = p.querySelector('.ok');
    p.querySelector('.x').onclick = close;
    p.querySelector('.cp').onclick = function () {
      copyText(u, function () { ok.textContent = 'Link copied ✓ Paste it into a text or email.'; }, function () { ok.textContent = 'Press and hold the link above to copy it.'; });
    };
    var sd = p.querySelector('.sd');
    if (sd) sd.onclick = function () { navigator.share({ title: t, text: 'Try this simulator: ' + t, url: u }).catch(function () {}); };
    p.addEventListener('keydown', function (ev) { ev.stopPropagation(); if (ev.key === 'Escape') close(); });
    loadQR().then(function (qrcode) {
      var q = qrcode(0, 'M'); q.addData(u); q.make();
      var box = p.querySelector('.qr'); if (box) box.innerHTML = q.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
    }).catch(function () { var box = p.querySelector('.qr'); if (box) box.outerHTML = '<p>(The QR code couldn\'t load. Use Copy link instead.)</p>'; });
    setTimeout(function () { p.querySelector('.cp').focus(); }, 50);
  }
  function makeBtn() {
    var b = document.createElement('button'); b.type = 'button'; b.id = 'simShareBtn';
    b.title = 'Share this simulator: show a QR code another phone can scan, or copy the link'; b.setAttribute('aria-label', 'Share this simulator');
    b.innerHTML = ICON + '<span class="t">SHARE</span>';
    b.addEventListener('click', open);
    b.addEventListener('keydown', function (e) { e.stopPropagation(); });
    return b;
  }
  function place(final) {
    if (document.getElementById('simShareBtn')) return true;
    var top = document.getElementById('top') || document.querySelector('.top');
    var nav = document.querySelector('.siteNav');
    var b;
    if (top) {
      b = makeBtn();
      var home = top.querySelector('#homeBtn, a.home, .siteNav');
      if (home && home.parentNode === top) home.insertAdjacentElement('afterend', b);
      else { var title = top.querySelector('.title'); if (title && title.parentNode === top) title.insertAdjacentElement('afterend', b); else top.prepend(b); }
      return true;
    }
    if (nav) { b = makeBtn(); nav.appendChild(b); return true; }
    if (final) { b = makeBtn(); b.classList.add('float'); document.body.appendChild(b); return true; }
    return false;
  }
  function start() {
    // nav.js puts its Home / Back buttons in the top bar a moment after loading, so wait a little for it
    setTimeout(function () {
      if (place()) return;
      var mo = new MutationObserver(function () { if (place()) mo.disconnect(); });
      mo.observe(document.body, { childList: true, subtree: true });
      setTimeout(function () { mo.disconnect(); place(true); }, 5000);
    }, 1400);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.SimShare = { share: open, open: open, link: link };
})();
