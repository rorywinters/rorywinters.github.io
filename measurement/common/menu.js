// ==========================================================
//  MEASUREMENT LAB - TOOL MENU - V1
//  One list of tools for every page, so the menus never drift apart.
//  Loaded at the end of each tool page: it fills the tool menu
//  (#toolNav or #instrument), selects this page's tool, and makes
//  choosing another tool open it. To add a tool, add one line here.
// ==========================================================
(function () {
  const TOOLS = [
    ['ruler', 'Ruler · Levels 1–2', ['ruler-9-10']],
    ['building-tape', 'Building tape · Levels 1–2', ['building-tape-9-10']],
    ['sewing-tape', 'Sewing tape · Levels 1–2', ['sewing-tape-9-10']],
    ['graduated-cylinder', 'Graduated cylinder · Levels 1–5', ['graduated-cylinder-9-10']],
    ['triple-beam-balance', 'Triple beam balance · Levels 1–2', []],
    ['spring-scale', 'Spring scale · Levels 1–3', []],
    ['thermometer', 'Thermometer · Levels 1–6', []],
    ['dial-thermometer', 'Dial thermometer · Levels 1–2', []],
    ['syringe', 'Syringe · Levels 1–3', []],
    ['measuring-cup', 'Measuring cup · Levels 1–4', []],
    ['micrometer', 'Micrometer · Levels 1–2', []],
    ['vernier-caliper', 'Vernier caliper · Levels 1–3', ['vernier-caliper-002', 'vernier-caliper-inch']],
  ];
  const sel = document.getElementById('toolNav') || document.getElementById('instrument');
  if (!sel) return;
  const parts = location.pathname.split('/').filter(Boolean), here = parts[parts.length - 1] === 'index.html' ? parts[parts.length - 2] : parts[parts.length - 1];
  sel.innerHTML = '';
  TOOLS.forEach(([f, t, also]) => {
    const o = document.createElement('option'); o.value = '../' + f + '/'; o.textContent = t;
    if (f === here || also.includes(here)) o.selected = true;
    sel.append(o);
  });
  sel.onchange = () => { location.href = sel.value; };
  sel.removeAttribute('onchange');
})();

// tester mode panel (only on devices switched on with ?tester=on)
(function(){var s=document.createElement('script');s.src='/assets/tester.js?v=4';document.head.appendChild(s);})();
