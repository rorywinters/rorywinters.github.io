// Lesson end buttons: Home and Next Lesson at the bottom of every lesson.
// Rory (Dec 1, 2026): "At the end of every lesson there should be a Home, Next Lesson button."
// Next Lesson = the next number in the same program's series in lessons.json (the master list).
// After the last lesson in a series it becomes "All <program> lessons" (the section page).
// Home goes to the site home, or back to the WIS site when the visitor came from there (same as nav.js).
// Works on lesson.md pages (md-lesson.js loads it and sets body data-program) and on hand-built
// HTML lesson pages (add <script src="/assets/lesson-end.js" defer></script>).
(function () {
  if (document.querySelector('.lessonend')) return;
  var me = document.currentScript, base = (me && me.src ? me.src.replace(/assets\/lesson-end\.js.*$/, '') : '/');
  var home = '/';
  try { home = sessionStorage.getItem('siteHome') || '/'; } catch (e) {}
  var here = location.pathname.replace(/index\.html$/, '');
  if (!/\/$/.test(here)) here += '/';
  fetch(base + 'lessons.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).catch(function () { return []; }).then(function (all) {
    var cur = null;
    all.forEach(function (l) { if (here.slice(-l.path.length) === l.path) cur = l; });
    var prog = document.body.getAttribute('data-program');
    if (cur && cur.programs && (!prog || cur.programs[prog] === undefined)) prog = Object.keys(cur.programs)[0];
    var next = null;
    if (cur && prog) {
      var n = cur.programs[prog];
      all.forEach(function (l) {
        var m = l.programs && l.programs[prog];
        if (m !== undefined && m > n && (!next || m < next.programs[prog])) next = l;
      });
    }
    var folder = (prog || '').toLowerCase().replace(/\s+/g, '').replace('unrealengine', 'unreal');
    var nav = document.createElement('nav'); nav.className = 'lessonend';
    nav.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;margin:28px 0 12px;padding-top:16px;border-top:2px solid #d9dee7';
    var btn = 'display:inline-block;padding:12px 20px;border-radius:10px;font-weight:700;font-size:17px;text-decoration:none;';
    var h = '<a href="' + home + '" style="' + btn + 'background:#fff;color:#1d2330;border:2px solid #8a93a6">⌂ Home</a>';
    if (next) h += '<a href="' + base + next.path + '" style="' + btn + 'background:#2f6fdb;color:#fff;border:2px solid #2f6fdb" title="' + String(next.title).replace(/"/g, '&quot;') + '">Next Lesson: ' + esc(next.title) + ' →</a>';
    else if (folder) h += '<a href="' + base + folder + '/" style="' + btn + 'background:#2f6fdb;color:#fff;border:2px solid #2f6fdb">All ' + esc(prog) + ' lessons →</a>';
    nav.innerHTML = h;
    var foot = document.querySelector('#lesson footer, main footer, body > footer, footer');
    if (foot && foot.parentNode) foot.parentNode.insertBefore(nav, foot); else document.body.appendChild(nav);
  });
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
})();
