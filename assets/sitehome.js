// ==========================================================
//  SITE HOME LINKS - V8 (Dec 6, 2026: Rory: "we want the simulators to be absolutely self contained": a Home button that stays inside a simulator, or inside a WIS-only section like Nomad or Fusion, is coloured orange (class siteHomeIn); on WIS-only section pages, Home and "Lessons" go to that section's own start page instead of the 3D Game Design page; the Nomad "How to use it" page counts as part of the Nomad simulator) - V7 (Dec 6, 2026: Find my range /music/range/ counts as part of the Music Trainer) - V6 (Dec 5, 2026: every simulator page gets the SHARE / QR button (simshare.js V2) and tells it its own start address, window.SIM_ROOT) - V5 (Dec 5, 2026: a page can also mark itself as a simulator with <meta name="sim-root" content="/its/folder/">, so a cached copy of this file can never leave a new simulator out) - V4 (Dec 4, 2026: each simulator stands alone; every way out goes to its own start screen) - V3 - V2 (Dec 3, 2026) - also loads the GoatCounter visit counter
//  Rory: "I'll start off in my GitHub and then all of a sudden be in the
//  school GitHub."
//  If this visit started on the Winters Innovative Solutions site, every
//  link on this page that goes to the 3D Game Design home page
//  (rorywinters.github.io/) — the "Lessons" breadcrumb, ⌂ Home buttons,
//  ← Back on a section page, simulator menus — goes back to the WIS site
//  instead. Visitors who came from anywhere else (students, Classroom,
//  QR codes) see no change, so the school site still never shows WIS.
//  Loaded by nav.js, and directly by full-screen simulators that skip nav.js.
// ==========================================================
(function () {
  if (window.__siteHome) return; window.__siteHome = true;
  // VISIT COUNTER (Dec 3, 2026): GoatCounter account "winters" counts both sites in one dashboard.
  // No cookies and no personal info. Each page is recorded with its site in front, e.g. rorywinters.github.io/golf/
  if (!window.__gcLoaded && location.hostname.endsWith('github.io')) {
    window.__gcLoaded = true;
    window.goatcounter = { path: function (p) { return location.host + p; } };
    const gc = document.createElement('script'); gc.async = true;
    gc.dataset.goatcounter = 'https://winters.goatcounter.com/count';
    gc.src = 'https://gc.zgo.at/count.js'; document.head.append(gc);
  }
  const WIS = 'https://winters-innovative-solutions.github.io/';
  // V8: an orange Home button means "back to the start of THIS simulator / section", not the 3D Game Design page
  if (!document.getElementById('siteHomeInCss')) {
    const c = document.createElement('style'); c.id = 'siteHomeInCss';
    c.textContent = 'a.siteHomeIn,.siteNav a.siteHomeIn{background:#ea580c!important;border-color:#c2410c!important;color:#fff!important}a.siteHomeIn:hover{background:#c2410c!important}';
    (document.head || document.documentElement).append(c);
  }
  const markHome = (a, root, what) => {
    if (!/Home/i.test(a.textContent)) return;
    let u; try { u = new URL(a.getAttribute('href'), location.href); } catch (x) { return; }
    if (u.origin === location.origin && u.pathname === root) { a.classList.add('siteHomeIn'); a.title = 'Back to the start of this ' + what; }
  };
  let home = null;
  try {
    if (document.referrer && new URL(document.referrer).origin === new URL(WIS).origin) sessionStorage.setItem('siteHome', WIS);
    home = sessionStorage.getItem('siteHome');
  } catch (x) { }
  // V4 (Rory, Dec 4 2026: "I want the simulators to be independent. So if I was to text it to somebody, they would only get one
  // simulator. They wouldn't get them all... let's have the simulators independent, and then you can just close them"):
  // on a simulator page, every link that would leave THAT simulator (Home, Back, "Lessons", the Driving or Measurement
  // section page, another simulator, the WIS simulators list) goes to the simulator's own start screen instead.
  // Links inside the same simulator (its lessons page, ?lesson= links, the car's course pages, a tool's grade versions)
  // and outside websites (YouTube etc.) are left alone. Section pages (/driving/, /measurement/) are not simulators.
  // (V3, earlier today, sent simulator Home buttons to the WIS Simulators list. Replaced by this.)
  const simOf = (path) => {      // -> { key, root } for a simulator page, or null
    let m;
    const sr = document.querySelector('meta[name="sim-root"]'), r0 = sr && sr.content;   // V5: the page says it is a simulator
    if (r0 && path.startsWith(r0)) return { key: r0, root: r0 };
    if ((m = path.match(/^\/driving\/([^/]+)\//))) {
      const x = m[1];
      if (/^road-ready-moto/.test(x)) return { key: 'moto', root: '/driving/road-ready-moto/' };
      if (/^road-ready/.test(x)) return { key: 'car', root: '/driving/road-ready/' };
      return { key: x, root: '/driving/' + x + '/' };
    }
    if ((m = path.match(/^\/measurement\/([^/]+)\//)) && m[1] !== 'common') {
      const base = m[1].replace(/-\d.*$/, '');   // building-tape-9-10 is the same tool as building-tape
      return { key: 'm:' + base, root: '/measurement/' + m[1] + '/' };
    }
    if (path.startsWith('/nomad/groove-block-simulator/')) return { key: '/nomad/simulator/', root: '/nomad/simulator/' };   // V8: "How to use it" is part of the Nomad simulator
    if (path.startsWith('/music/range/')) return { key: '/music/trainer/', root: '/music/trainer/' };   // Dec 6 2026 (Rory): Find my range is part of the Music Trainer
    for (const r of ['/flight/', '/golf/', '/robotics/sumo/', '/nomad/simulator/', '/music/whistle-carols/', '/music/carols/', '/music/trainer/']) if (path.startsWith(r)) return { key: r, root: r };
    return null;
  };
  const SIM = simOf(location.pathname);
  if (SIM) {
    window.SIM_ROOT = SIM.root;                                                // V6: the only address the Share QR code and Link button may give out
    if (!window.__simShare && !document.querySelector('script[src*="simshare.js"]')) { const ss = document.createElement('script'); ss.src = '/assets/simshare.js?v=2'; ss.defer = true; document.head.append(ss); }
    const leaves = (a) => {
      let u; try { u = new URL(a.getAttribute('href'), location.href); } catch (x) { return false; }
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return false;
      if (u.origin === new URL(WIS).origin) return true;                       // the WIS page (simulators list)
      if (u.origin !== location.origin) return false;                          // YouTube and other outside sites: fine
      if (/^\/assets\//.test(u.pathname)) return false;
      if (/^\/credits\//.test(u.pathname)) return false;                      // Dec 5, 2026: the Credits page opens in its own tab
      const t = simOf(u.pathname);
      return !t || t.key !== SIM.key;                                          // another page of this site that isn't this simulator
    };
    const fixSim = (root) => {
      if (root.nodeType !== 1) return;
      const list = root.matches && root.matches('a[href]') ? [root] : [];
      root.querySelectorAll && list.push(...root.querySelectorAll('a[href]'));
      list.forEach((a) => { if (leaves(a)) { a.setAttribute('href', SIM.root); a.removeAttribute('target'); } markHome(a, SIM.root, 'simulator'); });
    };
    new MutationObserver((ms) => ms.forEach((m) => {
      if (m.type === 'attributes') fixSim(m.target); else m.addedNodes.forEach(fixSim);
    })).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
    document.addEventListener('click', (e) => {                              // safety net, and Back's history.back() from nav.js
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      if (leaves(a)) { e.preventDefault(); e.stopImmediatePropagation(); location.href = SIM.root; return; }
      if (/Back/.test(a.textContent) && a.closest('.siteNav')) {               // Back must not walk out to another simulator or the list
        let ok = false; try { const r = new URL(document.referrer); const t = r.origin === location.origin && simOf(r.pathname); ok = !!t && t.key === SIM.key; } catch (x) { }
        if (!ok) { e.preventDefault(); e.stopImmediatePropagation(); location.href = SIM.root; }
      }
    }, true);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => fixSim(document.documentElement));
    else fixSim(document.documentElement);
    return;
  }
  // V8: WIS-only sections stand alone too. Visitors who didn't come from the WIS site never land on the 3D Game Design
  // page from them: Home and "Lessons" go to the section's own start page.
  const SECT = ['/nomad/', '/fusion/', '/robotics/', '/measurement/', '/driving/', '/math/', '/math-dav/', '/music/'].find(r => location.pathname.startsWith(r));
  if (SECT && !home) {
    const toSect = (root) => {
      if (root.nodeType !== 1) return;
      const list = root.matches && root.matches('a[href]') ? [root] : [];
      root.querySelectorAll && list.push(...root.querySelectorAll('a[href]'));
      list.forEach((a) => {
        let u; try { u = new URL(a.getAttribute('href'), location.href); } catch (x) { return; }
        if (u.origin === location.origin && (u.pathname === '/' || u.pathname === '/index.html')) { a.setAttribute('href', SECT); a.removeAttribute('target'); }
        markHome(a, SECT, 'section');
      });
    };
    new MutationObserver((ms) => ms.forEach((m) => {
      if (m.type === 'attributes') toSect(m.target); else m.addedNodes.forEach(toSect);
    })).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => toSect(document.documentElement));
    else toSect(document.documentElement);
    return;
  }
  if (!home) return;
  const isSchoolHome = (a) => {
    try { const u = new URL(a.getAttribute('href'), location.href); return u.origin === location.origin && (u.pathname === '/' || u.pathname === '/index.html'); }
    catch (x) { return false; }
  };
  const fix = (root) => {
    if (root.nodeType !== 1) return;
    const list = root.matches && root.matches('a[href]') ? [root] : [];
    root.querySelectorAll && list.push(...root.querySelectorAll('a[href]'));
    list.forEach((a) => { if (isSchoolHome(a)) { a.href = home; a.removeAttribute('target'); } });
  };
  // links made later by scripts (breadcrumbs, simulator menus)
  new MutationObserver((ms) => ms.forEach((m) => {
    if (m.type === 'attributes') fix(m.target); else m.addedNodes.forEach(fix);
  })).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
  // safety net: a click that still points at the school home page
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (a && isSchoolHome(a)) { e.preventDefault(); location.href = home; }
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => fix(document.documentElement));
  else fix(document.documentElement);
})();
