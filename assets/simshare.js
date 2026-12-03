// LESSON SITE - SIMULATOR SHARE BUTTON - V1  (script #1, Dec 2 2026)
// =====================================================================================
// Rory (Dec 2 2026): "can you have [tap to share] for each of the simulators so I can tap to share a simulator?"
// Adds a green SHARE button to the simulator's top bar, right after its Home / Lessons button.
//   Phone / tablet: opens the phone's own share menu (Messages, WhatsApp, email ...).
//   Computer (or no share menu): copies the link and says "Link copied".
// The link is the simulator's clean address (no test / build bits), so it opens straight in the simulator.
// Load on any simulator page:   <script src="/assets/simshare.js?v=1" defer></script>
// =====================================================================================
(function () {
  'use strict';
  if (window.__simShare) return; window.__simShare = true;
  function link() {
    var x = new URL(location.href);
    ['tester', 'build', 'v', 'nv', 'pd'].forEach(function (k) { x.searchParams.delete(k); });
    return x.origin + x.pathname.replace(/index\.html$/, '') + x.search;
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
    '#simShareToast{position:fixed;left:50%;top:56px;transform:translateX(-50%);z-index:9999;background:rgba(14,24,40,.96);border:2px solid #4ade80;color:#fff;' +
    'border-radius:10px;padding:8px 14px;font:700 14px/1.35 system-ui,sans-serif;text-align:center;max-width:min(460px,90vw);word-break:break-all}' +
    '@media (max-width:1000px){#simShareBtn{padding:5px 7px;font-size:12px}}' +
    '@media (max-height:520px){#simShareBtn .t{display:none}}';
  document.head.appendChild(css);
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 11v9h14v-9"/></svg>';
  function toast(html) {
    var n = document.getElementById('simShareToast'); if (n) n.remove();
    n = document.createElement('div'); n.id = 'simShareToast'; n.innerHTML = html; document.body.appendChild(n);
    setTimeout(function () { if (n.parentNode) n.remove(); }, 3500);
  }
  function copy(u) {
    var ok = function () { toast('Link copied ✓<br><span style="font-weight:500;font-size:12px">' + u + '</span>'); };
    var bad = function () { toast('Copy this link:<br><span style="font-weight:500;font-size:12px;user-select:all">' + u + '</span>'); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(u).then(ok, bad); else bad();
  }
  function share(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    var u = link(), t = name();
    if (navigator.share) {
      navigator.share({ title: t, text: 'Try this simulator: ' + t, url: u }).catch(function (err) { if (!err || err.name !== 'AbortError') copy(u); });
    } else copy(u);
    try { this.blur(); } catch (x) {}
  }
  function place() {
    if (document.getElementById('simShareBtn')) return true;
    var top = document.getElementById('top') || document.querySelector('.top');
    if (!top) return false;
    var b = document.createElement('button'); b.type = 'button'; b.id = 'simShareBtn';
    b.title = 'Share this simulator: send the link by text, email or any app'; b.setAttribute('aria-label', 'Share this simulator');
    b.innerHTML = ICON + '<span class="t">SHARE</span>';
    b.addEventListener('click', share);
    b.addEventListener('keydown', function (e) { e.stopPropagation(); });
    var home = top.querySelector('#homeBtn, a.home, .siteNav');
    if (home && home.parentNode === top) home.insertAdjacentElement('afterend', b);
    else { var title = top.querySelector('.title'); if (title && title.parentNode === top) title.insertAdjacentElement('afterend', b); else top.prepend(b); }
    return true;
  }
  function start() {
    // nav.js puts its Home / Back buttons in the top bar a moment after loading, so wait a little for it
    setTimeout(function () {
      if (place()) return;
      var mo = new MutationObserver(function () { if (place()) mo.disconnect(); });
      mo.observe(document.body, { childList: true, subtree: true });
      setTimeout(function () { mo.disconnect(); }, 20000);
    }, 1400);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.SimShare = { share: share, link: link };
})();
