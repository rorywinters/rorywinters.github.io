// ==========================================================
//  LESSON SITE - HOME / BACK BUTTONS - V4
//  V4 (Rory, Dec 11, 2026: "keep the color pattern going on the top of the page as well"): Home is green and Back is blue,
//    the same colours as the Home / Previous / Next buttons at the end of every lesson (lesson-end.js). A Home button that
//    stays inside a simulator keeps its orange (sitehome.js, !important).
//  V3 (Rory, Dec 5 2026: "instead of Google Classroom, you could just have the button called link ... copy, and then
//    somebody could text it to their friend"): the Classroom link button is now 🔗 Link. It copies the link and says
//    where to paste it (a text, an email, or Google Classroom). On a simulator it copies only that simulator's own
//    start address (window.SIM_ROOT from sitehome.js), and it shows as an icon on phones instead of being hidden.
//  V2 (Rory: "copy link to put each item on Google Classroom as an assignment"):
//  - Tool pages (and any page without the lesson's own green teacher button)
//    get a "Classroom link" button beside Home / Back. It copies the link to
//    exactly what is on screen (level and shape included) and shows the
//    Classroom steps plus Google's Share to Classroom page.
//  - Section pages: every lesson / tool card gets a small link button in its
//    corner that copies that card's link.
//  Rory: "Add a home, back, to each page for navigation".
//  Two small buttons on every page:
//   ⌂ Home  -> the site's home page (rorywinters.github.io)
//   ← Back  -> the page you came from on this site; if you opened the
//              page straight from a link (Classroom, QR code), it goes up
//              one level instead (the lesson's section page).
//  Where they go: into the tool's top bar (Measurement Lab, Math Lab),
//  in front of the "Lessons › …" path on section and lesson pages, or a
//  slim strip at the top of the page for anything else.
//  Not on the home page (Back only there would be odd) and not inside the
//  Road Ready simulators (full-screen; they have their own menus).
// ==========================================================
(function () {
  if (window.__siteNav) return; window.__siteNav = true;
  // Dec 4, 2026: small v### site version badge, top right of every page (assets/version.js)
  if (!window.__siteVersionBadge) { const vs = document.createElement('script'); vs.src = '/assets/version.js?t=' + Date.now(); document.head.append(vs); }   // ?t= so the number is never a cached one
  // Dec 3, 2026: when the visit started on the WIS site, every link to this site's home page goes back to WIS (assets/sitehome.js)
  if (!window.__siteHome) { const sh = document.createElement('script'); sh.src = '/assets/sitehome.js?v=8'; document.head.append(sh); }
  const path = location.pathname.replace(/index\.html$/, '');
  if (/\/driving\/road-ready(-multi)?\/$/.test(path)) return;
  const HOME = path === '/' || path === '/wis/';   // home pages (Sisler and WIS): no Home / Back, but cards still get the Classroom link button
  let HOMEURL = '/';   // opened from the WIS site: Home goes back there for the rest of this visit
  try { if (document.referrer && new URL(document.referrer).origin === 'https://winters-innovative-solutions.github.io') sessionStorage.setItem('siteHome', 'https://winters-innovative-solutions.github.io/'); HOMEURL = sessionStorage.getItem('siteHome') || '/'; } catch (x) { }
  const css = document.createElement('style');
  css.textContent = `
.siteNav{display:inline-flex;gap:6px;align-items:center;margin-right:10px;vertical-align:middle}
.siteNav a{display:inline-flex;align-items:center;gap:4px;font:600 14px/1 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#1e3a5f;
  background:#eef3f8;border:1px solid #c8d4e0;border-radius:8px;padding:6px 10px;text-decoration:none;white-space:nowrap;min-height:32px;box-sizing:border-box}
.siteNav a:hover{background:#dde8f3}
.siteNav a.navHome{background:#2f8a2f;border-color:#2f8a2f;color:#fff}.siteNav a.navHome:hover{background:#25702a}
.siteNav a.navBack{background:#2f6fdb;border-color:#2f6fdb;color:#fff}.siteNav a.navBack:hover{background:#245bb8}
.siteNavStrip{padding:6px 12px;background:#fff;border-bottom:1px solid #dde3ea}
@media (max-width:600px){.siteNavStrip{padding-right:92px}.siteNavStrip .siteNav{flex-wrap:wrap}.siteNav a.gc .t{display:none}}
@media (max-width:440px){.siteNavStrip{padding-left:8px;padding-right:84px}.siteNavStrip .siteNav{flex-wrap:nowrap;gap:4px;margin-right:0}.siteNavStrip .siteNav>*{padding-left:7px!important;padding-right:7px!important}}   /* Dec 6 2026: Rory: the Link button had dropped to a second line on phones; keep one row */   /* Dec 5 2026: keep the v### badge clear of the buttons on phones */
.siteNav a.gc{background:#e6f4ea;border-color:#9fd3aa;color:#14632b}
@media (max-width:1000px){.top .siteNav a.gc .t{display:none}}   /* Dec 4 2026: simulator top bars on phones are too full; the teacher's Classroom link stays on laptops */
.gcBox{position:fixed;z-index:9500;max-width:min(560px,calc(100vw - 20px));background:#f6fbf7;border:1px solid #9fd3aa;border-radius:10px;padding:10px 12px;box-shadow:0 8px 28px rgba(0,0,0,.25);font:14px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#1b2a35}
.gcBox input{width:100%;box-sizing:border-box;font:inherit;padding:6px 8px;border:1px solid #bbb;border-radius:6px;margin:6px 0;background:#fff}
.gcBox .row{display:flex;gap:8px;flex-wrap:wrap}.gcBox .row a,.gcBox .row button{font:inherit;padding:6px 12px;border-radius:8px;border:1px solid #bbb;background:#fff;color:#222;cursor:pointer;text-decoration:none}
.gcBox .ok{color:#1e7a34;font-weight:700}
.gcCard{position:absolute;top:6px;right:6px;width:30px;height:30px;border-radius:8px;border:1px solid #9fd3aa;background:#e6f4ea;color:#14632b;font-size:15px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;z-index:2}
.gcCard:hover{background:#d2ecda}
@media print{.siteNav,.siteNavStrip{display:none}}`;
  document.head.append(css);
  const up = () => { const p = path.replace(/[^/]+\/$/, ''); return p || '/'; };
  function make() {
    const n = document.createElement('span'); n.className = 'siteNav'; n.setAttribute('role', 'navigation'); n.setAttribute('aria-label', 'Site');
    n.innerHTML = '<a class="navHome" href="' + HOMEURL + '" title="Home page">⌂ Home</a><a class="navBack" href="' + up() + '" title="Back">← Back</a>';
    n.lastChild.addEventListener('click', (e) => {
      let same = false; try { same = document.referrer && new URL(document.referrer).origin === location.origin && new URL(document.referrer).pathname !== location.pathname; } catch (x) { }
      if (same && history.length > 1) { e.preventDefault(); history.back(); }
    });
    return n;
  }
  // ---------- V2: Google Classroom links ----------
  const clean = (u) => { const x = new URL(u, location.href); ['tester', 'build', 'v', 'nv'].forEach(k => x.searchParams.delete(k)); return x.origin + x.pathname.replace(/index\.html$/, '') + x.search.replace(/%2B/g, '+') + (x.hash || ''); };
  let gcBox = null;
  function shareBox(url, anchor, choices) {
    if (!gcBox) {
      gcBox = document.createElement('div'); gcBox.className = 'gcBox'; gcBox.hidden = true;
      gcBox.innerHTML = '<p style="margin:0"><span class="ok"></span> Paste it into a text or an email to share it. For Google Classroom: <b>Classwork › Create › Assignment</b> (or Material), then <b>Add › Link</b> and paste.</p>' +
        '<div class="ch row" style="margin:6px 0 0"></div><input type="text" readonly aria-label="Link"><div class="row"><button type="button" class="again">Copy again</button><a target="_blank" rel="noreferrer" class="gs">Open Share to Classroom</a><button type="button" class="x">Close</button></div>';
      document.body.append(gcBox);
      gcBox.querySelector('.x').onclick = () => { gcBox.hidden = true; };
      gcBox.querySelector('.again').onclick = () => copy(gcBox.querySelector('input').value);
      document.addEventListener('pointerdown', (e) => { if (!gcBox.hidden && !gcBox.contains(e.target) && !e.target.closest('.gc,.gcCard')) gcBox.hidden = true; });
    }
    const ch = gcBox.querySelector('.ch'); ch.innerHTML = '';
    if (choices && choices.length > 1) {      // a card with several levels: one button per level
      choices.forEach(([lbl, u], i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = lbl; if (!i) b.style.fontWeight = '700';
        b.onclick = () => { ch.querySelectorAll('button').forEach(x => x.style.fontWeight = ''); b.style.fontWeight = '700'; gcBox.querySelector('input').value = u; gcBox.querySelector('.gs').href = 'https://classroom.google.com/share?url=' + encodeURIComponent(u); copy(u); };
        ch.append(b); });
    }
    gcBox.querySelector('input').value = url;
    gcBox.querySelector('.gs').href = 'https://classroom.google.com/share?url=' + encodeURIComponent(url);
    gcBox.hidden = false;
    const r = anchor.getBoundingClientRect(), w = gcBox.offsetWidth;
    gcBox.style.left = Math.max(10, Math.min(innerWidth - w - 10, r.left)) + 'px';
    gcBox.style.top = Math.min(innerHeight - gcBox.offsetHeight - 10, r.bottom + 6) + 'px';
    copy(url);
  }
  function copy(url) {
    const ok = gcBox.querySelector('.ok'), inp = gcBox.querySelector('input');
    const done = (g) => { ok.textContent = g ? 'Link copied ✓' : 'Select the link below and copy it.'; };
    inp.select();
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(() => done(true), () => done(false));
    else { let g = false; try { g = document.execCommand('copy'); } catch (e) { } done(g); }
  }
  function cardButtons() {
    document.querySelectorAll('a.card[href], a.tcard[href], .tcard:not(.soon)').forEach(c => {
      if (c.querySelector('.gcCard')) return;
      const link = c.matches('a[href]') ? c.getAttribute('href') : (c.querySelector('a[href]') || {}).getAttribute ? c.querySelector('a[href]').getAttribute('href') : null;
      if (!link) return;
      if (getComputedStyle(c).position === 'static') c.style.position = 'relative';
      const b = document.createElement('button'); b.type = 'button'; b.className = 'gcCard'; b.textContent = '🔗';
      b.title = 'Copy this link (text it, email it, or put it in Google Classroom)'; b.setAttribute('aria-label', b.title);
      const all = c.matches('a[href]') ? [] : [...c.querySelectorAll('a[href]')].map(a => [a.textContent.trim(), clean(a.getAttribute('href'))]);
      b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); shareBox(clean(link), b, all); });
      c.append(b);
    });
  }
  function watchCards() {        // section pages fill and change their lesson lists after loading (groups, # links)
    let t = 0; const mo = new MutationObserver(() => { clearTimeout(t); t = setTimeout(cardButtons, 120); });
    mo.observe(document.body, { childList: true, subtree: true });
  }
  function addShare(n) {
    setTimeout(() => {
      if (document.querySelector('.sharebtn')) return;         // lesson pages already have the green teacher button
      const a = document.createElement('a'); a.href = '#'; a.className = 'gc'; a.innerHTML = '🔗<span class="t"> Link</span>';
      a.title = 'Copy the link to this page, to text it to a friend, email it, or put it in Google Classroom'; a.setAttribute('aria-label', 'Copy link');
      a.addEventListener('click', (e) => { e.preventDefault(); shareBox(window.SimShare && window.SIM_ROOT ? window.SimShare.link() : clean(location.href), a); });
      n.append(a);
    }, 1200);
    cardButtons(); watchCards();
  }
  function place() {
    if (document.querySelector('.siteNav')) return true;
    const top = document.querySelector('.top');
    if (top) { const n = make(); top.prepend(n); addShare(n); return true; }
    const crumb = document.querySelector('.crumb');
    if (crumb) { const n = make(); crumb.prepend(n); addShare(n); return true; }
    return false;
  }
  function start() {
    if (HOME) { cardButtons(); watchCards(); return; }
    if (place()) return;
    const mo = new MutationObserver(() => { if (place()) mo.disconnect(); });     // lesson pages build their path a moment later
    mo.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => { mo.disconnect(); if (!document.querySelector('.siteNav')) { const s = document.createElement('div'); s.className = 'siteNavStrip'; const n = make(); s.append(n); document.body.prepend(s); addShare(n); } }, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
