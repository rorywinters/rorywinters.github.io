// ==========================================================
//  MATH LAB - TOOL MENU - V1
//  One list of tools for every page, so the menus never drift apart.
//  Loaded at the end of each tool page: it fills the tool menu
//  (#toolNav), selects this page's tool, and makes choosing another
//  tool open it (keeping Teach or Test mode). To add a tool, add one line here.
// ==========================================================
(function () {
  const TOOLS = [
    ['ten-frames', 'Ten frames · Levels 1–6'],
    ['base-ten', 'Base-ten blocks · Levels 1–5'],
    ['number-line', 'Number line jumps · Levels 1–5'],
    ['arrays', 'Arrays and area model · Levels 1–5'],
    ['fraction-pies', 'Fraction pies · Levels 1–5'],
    ['hundredths-grid', 'Hundredths grid · Levels 1–5'],
    ['integer-chips', 'Integer chips · Levels 1–4'],
    ['algebra-balance', 'Balance equations · Levels 1–4'],
    ['algebra-tiles', 'Algebra tiles · Levels 1–5'],
    ['coordinate-grid', 'Coordinate grid and slope · Levels 1–5'],
    ['angles', 'Angles and protractor · Levels 1–5'],
    ['clock', 'Clock · Levels 1–8'],
    ['cash-register', 'Cash register · Levels 1–6'],
  ];
  const sel = document.getElementById('toolNav');
  if (!sel) return;
  const parts = location.pathname.split('/').filter(Boolean), here = parts[parts.length - 1] === 'index.html' ? parts[parts.length - 2] : parts[parts.length - 1];
  sel.innerHTML = '';
  TOOLS.forEach(([f, t]) => {
    const o = document.createElement('option'); o.value = '../' + f + '/'; o.textContent = t;
    if (f === here) o.selected = true;
    sel.append(o);
  });
  sel.onchange = () => { const m = new URLSearchParams(location.search).get('mode'); location.href = sel.value + (m === 'teach' ? '?mode=teach' : ''); };
})();

// tester mode panel (only on devices switched on with ?tester=on)
(function(){var s=document.createElement("script");s.src="/assets/tester.js?v=4";document.head.appendChild(s);})();
