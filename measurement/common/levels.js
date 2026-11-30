// ==========================================================
//  MEASUREMENT LAB - LEVEL NUMBERS - V1
//  Level numbers match the Manitoba grade the content belongs to
//  (Level 10 = Grade 10 content), so teachers can tell at a glance.
//  Students only ever see "Level 10"; the word "grade" is never shown.
//  When a tool has two or three levels in the same grade, the later
//  ones get a "+" ("10", "10+", "10++").
//  Each tool keeps its own internal level 1, 2, 3 ...; this file turns
//  that into the label students see and the ?level= value in links.
//  ?level= accepts the new labels (?level=10, ?level=10plus or
//  ?level=10p for 10+) and the OLD numbers 1–6, so old links still work.
//  Tools split over two or three pages (ruler, tapes, vernier caliper)
//  send a ?level= link to the right page.
// ==========================================================
(function () {
  const L = {
    'ruler': ['7', '8', '9'],
    'building-tape': ['10', '10+'],
    'sewing-tape': ['7', '10'],
    'graduated-cylinder': ['7', '8', '9', '10', '10+'],
    'triple-beam-balance': ['7', '9'],
    'spring-scale': ['7', '8', '9'],
    'thermometer': ['7', '8', '9', '10', '10+', '10++'],
    'dial-thermometer': ['7', '10'],
    'syringe': ['7', '9', '10'],
    'measuring-cup': ['7', '10', '10+', '10++'],
    'micrometer': ['10', '10+'],
    'vernier-caliper': ['9', '10', '10+'],
    'digital-scale': ['7', '9', '10'],
    'combination-square': ['7', '10', '10+'],
    'speed-square': ['10', '10+'],
    'multimeter': ['9', '10', '10+'],
    'area-volume': ['10', '10+', '10++'],
  };
  // pages that hold one level of a split tool: folder -> [tool, internal level]
  const PAGES = {
    'ruler': ['ruler', 1], 'ruler-8': ['ruler', 2], 'ruler-9-10': ['ruler', 3],
    'building-tape': ['building-tape', 1], 'building-tape-9-10': ['building-tape', 2],
    'sewing-tape': ['sewing-tape', 1], 'sewing-tape-9-10': ['sewing-tape', 2],
    'vernier-caliper': ['vernier-caliper', 1], 'vernier-caliper-002': ['vernier-caliper', 2], 'vernier-caliper-inch': ['vernier-caliper', 3],
  };
  const SPLIT = {
    'ruler': ['ruler', 'ruler-8', 'ruler-9-10'], 'building-tape': ['building-tape', 'building-tape-9-10'], 'sewing-tape': ['sewing-tape', 'sewing-tape-9-10'],
    'vernier-caliper': ['vernier-caliper', 'vernier-caliper-002', 'vernier-caliper-inch'],
  };
  const parts = location.pathname.split('/').filter(Boolean);
  const folder = parts[parts.length - 1] === 'index.html' ? parts[parts.length - 2] : parts[parts.length - 1];
  const tool = PAGES[folder] ? PAGES[folder][0] : folder;
  const labels = L[tool] || [];

  const label = (i, t) => (L[t || tool] || [])[i - 1] || String(i);
  const param = (i, t) => label(i, t).replace(/\+/g, 'p');          // "10+" -> "10p" (a + in a link means a space)
  // the raw ?level= value, read without URLSearchParams so a typed "+" survives
  function raw() {
    const m = location.search.match(/[?&]level=([^&#]*)/i); if (!m) return null;
    let v = m[1].replace(/%2B/ig, '+'); try { v = decodeURIComponent(v); } catch (e) {}
    return v.trim().toLowerCase().replace(/plus/g, '+').replace(/p/g, '+').replace(/\s/g, '+');
  }
  // internal level (1, 2, 3 ...) from ?level=, or def when there is none
  function index(t, def) {
    const ls = L[t || tool] || [], v = raw();
    if (v === null || v === '') return def || 1;
    const k = ls.indexOf(v); if (k >= 0) return k + 1;
    if (/^\d+$/.test(v) && +v >= 1 && +v <= 6) return Math.min(+v, ls.length || +v);   // old link: ?level=1 ... 6
    const n = parseInt(v, 10), near = ls.map((x, i) => [parseInt(x, 10), i]).filter(([g]) => g === n);
    if (near.length) return near[0][1] + 1;   // e.g. ?level=10+++ -> the first Level 10
    return def || 1;
  }
  const query = (i, t) => '?level=' + param(i, t);
  const range = t => { const ls = L[t || tool] || []; return ls.length > 1 ? ls[0] + '–' + ls[ls.length - 1] : ls[0] || ''; };
  // link to a level of any tool, from a tool page (../tool/...) or from measurement/ (tool/...)
  function href(t, i, fromHome) {
    const pre = fromHome ? '' : '../', s = SPLIT[t];
    if (s) return pre + s[i - 1] + '/';
    return pre + t + '/' + (i > 1 ? query(i, t) : '');
  }
  // split tools: ?level= that belongs to another page goes there
  if (SPLIT[tool] && raw() !== null) {
    const want = index(tool, PAGES[folder][1]);
    if (want !== PAGES[folder][1]) location.replace('../' + SPLIT[tool][want - 1] + '/');
  }
  // label the level buttons and the level chip on this page
  function paint(cur) {
    document.querySelectorAll('[data-level]').forEach(b => { b.textContent = label(+b.dataset.level); if (cur) b.setAttribute('aria-pressed', String(+b.dataset.level === cur)); });
    const chip = document.getElementById('gradeChip'); if (chip && cur) chip.textContent = 'Level ' + label(cur);
  }
  window.MLabLevels = { L, tool, label, param, index, query, range, href, paint, here: PAGES[folder] ? PAGES[folder][1] : null };
  if (PAGES[folder]) {   // split tools: paint as soon as the page is there
    const go = () => paint(PAGES[folder][1]);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  }
})();
