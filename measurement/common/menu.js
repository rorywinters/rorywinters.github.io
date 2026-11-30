// ==========================================================
//  MEASUREMENT LAB - TOOL MENU - V2
//  V2: level numbers come from levels.js (Level 7 = Grade 7 content);
//  last entry opens the Shops and trades tab on the Measurement page.
//  One list of tools for every page, so the menus never drift apart.
//  Loaded at the end of each tool page: it fills the tool menu
//  (#toolNav or #instrument), selects this page's tool, and makes
//  choosing another tool open it. To add a tool, add one line here.
// ==========================================================
(function () {
  const TOOLS = [
    ['ruler', 'Ruler · Levels 7–9', ['ruler-8', 'ruler-9-10']],
    ['building-tape', 'Building tape · Levels 10–10+', ['building-tape-9-10']],
    ['sewing-tape', 'Sewing tape · Levels 7–10', ['sewing-tape-9-10']],
    ['graduated-cylinder', 'Graduated cylinder · Levels 7–10+', ['graduated-cylinder-9-10']],
    ['triple-beam-balance', 'Triple beam balance · Levels 7–9', []],
    ['spring-scale', 'Spring scale · Levels 7–9', []],
    ['thermometer', 'Thermometer · Levels 7–10++', []],
    ['dial-thermometer', 'Dial thermometer · Levels 7–10', []],
    ['syringe', 'Syringe · Levels 7–10', []],
    ['measuring-cup', 'Measuring cup · Levels 7–10++', []],
    ['micrometer', 'Micrometer · Levels 10–10+', []],
    ['vernier-caliper', 'Vernier caliper · Levels 9–10+', ['vernier-caliper-002', 'vernier-caliper-inch']],
    ['digital-scale', 'Digital scale · Levels 7–10', []],
    ['combination-square', 'Combination square · Levels 7–10+', []],
    ['speed-square', 'Speed square · Levels 10–10+', []],
    ['multimeter', 'Analog multimeter · Levels 9–10+', []],
  ];
  const sel = document.getElementById('toolNav') || document.getElementById('instrument');
  if (!sel) return;
  const parts = location.pathname.split('/').filter(Boolean), here = parts[parts.length - 1] === 'index.html' ? parts[parts.length - 2] : parts[parts.length - 1];
  sel.innerHTML = '';
  const ML = window.MLabLevels;
  TOOLS.forEach(([f, t, also]) => {
    const o = document.createElement('option'); o.value = '../' + f + '/';
    o.textContent = ML && ML.L[f] ? t.replace(/Levels .*$/, 'Levels ' + ML.range(f)) : t;
    if (f === here || also.includes(here)) o.selected = true;
    sel.append(o);
  });
  const tr = document.createElement('option'); tr.value = '../#trades'; tr.textContent = 'Tools by shop or trade…'; sel.append(tr);
  sel.onchange = () => { location.href = sel.value; };
  sel.removeAttribute('onchange');
})();

// tester mode panel (only on devices switched on with ?tester=on)
(function(){var s=document.createElement('script');s.src='/assets/tester.js?v=4';document.head.appendChild(s);})();
