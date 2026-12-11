// Lesson end buttons: Previous Lesson, Home (in the middle) and Next Lesson at the bottom of every lesson.
// Rory (Dec 11, 2026, later): "make them smaller" - and the top row (nav.js) now uses the same colours: Home green, Back blue.
// Rory (Dec 11, 2026): "Can you have the home in the middle? And then a button for previous lesson."
// Previous = the number before in the same series; on the first lesson it is "All <program> lessons".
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
    var next = null, prev = null;
    if (cur && prog) {
      var n = cur.programs[prog];
      all.forEach(function (l) {
        var m = l.programs && l.programs[prog];
        if (m !== undefined && m > n && (!next || m < next.programs[prog])) next = l;
        if (m !== undefined && m < n && (!prev || m > prev.programs[prog])) prev = l;
      });
    }
    var folder = (prog || '').toLowerCase().replace(/\s+/g, '').replace('unrealengine', 'unreal');
    var nav = document.createElement('nav'); nav.className = 'lessonend';
    // Three spots: Previous on the left, Home in the middle, Next on the right (they stack on a narrow phone).
    nav.style.cssText = 'display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:center;margin:28px 0 12px;padding-top:16px;border-top:2px solid #d9dee7';
    var btn = 'display:inline-block;padding:7px 14px;border-radius:8px;font-weight:700;font-size:15px;text-decoration:none;';
    var blue = 'background:#2f6fdb;color:#fff;border:2px solid #2f6fdb;min-width:170px;text-align:center;box-sizing:border-box';
    // Dec 11, 2026 (Rory): same size on both sides, no lesson name (it shows on hover), bigger arrows.
    var arL = '<span style="font-size:21px;line-height:0;vertical-align:-2px;margin-right:6px">←</span>';
    var arR = '<span style="font-size:21px;line-height:0;vertical-align:-2px;margin-left:6px">→</span>';
    var left = '', right = '';
    if (prev) left = '<a class="lessonprev" href="' + base + prev.path + '" style="' + btn + blue + '" title="' + String(prev.title).replace(/"/g, '&quot;') + '">' + arL + 'Previous Lesson</a>';
    else if (folder) left = '<a class="lessonprev" href="' + base + folder + '/" style="' + btn + blue + '" title="All ' + esc(prog) + ' lessons">' + arL + 'All Lessons</a>';
    if (next) right = '<a class="lessonnext" href="' + base + next.path + '" style="' + btn + blue + '" title="' + String(next.title).replace(/"/g, '&quot;') + '">Next Lesson' + arR + '</a>';
    else if (folder) right = '<a class="lessonnext" href="' + base + folder + '/" style="' + btn + blue + '" title="All ' + esc(prog) + ' lessons">All Lessons' + arR + '</a>';
    var h = '<div style="justify-self:start">' + left + '</div>' +
      '<div style="justify-self:center"><a href="' + home + '" style="' + btn + 'background:#2f8a2f;color:#fff;border:2px solid #2f8a2f;min-width:100px;text-align:center;box-sizing:border-box"><span style="font-size:18px;line-height:0;vertical-align:-2px;margin-right:5px">⌂</span>Home</a></div>' +
      '<div style="justify-self:end;text-align:right">' + right + '</div>';
    if (!document.getElementById('lessonend-css')) {
      var st = document.createElement('style'); st.id = 'lessonend-css';
      st.textContent = '@media (max-width:640px){nav.lessonend{grid-template-columns:1fr !important}nav.lessonend>div{justify-self:stretch !important;text-align:center !important}nav.lessonend a{display:block !important}}';
      document.head.appendChild(st);
    }
    nav.innerHTML = h;
    var foot = document.querySelector('#lesson footer, main footer, body > footer, footer');
    if (foot && foot.parentNode) foot.parentNode.insertBefore(nav, foot); else document.body.appendChild(nav);
  });
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
})();
