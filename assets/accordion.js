// Script 11 — accordion.js: one section open at a time, everywhere on the site (Rory, Dec 7, 2026:
// "in the tutorials, if you open one and then you open the other one below it, it automatically closes
// the one above it. Can you do that to the website as well?").
// Loaded on every page by version.js. When a student clicks a heading to open a <details> bar, any other
// open bar at the same level closes (bars inside another bar only close their own neighbours).
// Then, if the page shifted, the new bar's heading is brought back to the top of the screen.
// Left alone: screenshots (details.shot), anything marked data-keep-open, opens made by scripts
// (the flow chart boxes, #links), and lesson parts while "Open all parts" is on.
(function () {
  if (window.__siteAccordion) return; window.__siteAccordion = true;
  function skip(d) { return d.classList.contains('shot') || d.hasAttribute('data-keep-open'); }
  function scopeOf(d) { var p = d.parentElement; return (p && p.closest('details')) || null; }
  document.addEventListener('click', function (e) {
    var s = e.target.closest && e.target.closest('summary');
    var d = s && s.parentElement;
    if (!d || d.tagName !== 'DETAILS' || skip(d)) return;
    d._accUser = !d.open;               // true when this click is opening it
  }, true);
  document.addEventListener('toggle', function (e) {
    var d = e.target;
    if (!d || d.tagName !== 'DETAILS' || !d.open || !d._accUser) return;
    d._accUser = false;
    var scope = scopeOf(d), allOpen = document.body.classList.contains('all-open');
    Array.prototype.forEach.call((scope || document).querySelectorAll('details[open]'), function (o) {
      if (o === d || skip(o) || o.contains(d) || scopeOf(o) !== scope) return;
      if (allOpen && o.classList.contains('part') && d.classList.contains('part')) return;
      o.open = false;
    });
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      var top = d.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.4) d.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }); });
  }, true);
})();
