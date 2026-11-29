// Screenshots On/Off button for lesson pages.
// Hides the program screenshots (@figure pictures, "Show screenshot" boxes and step clips)
// so students can choose a shorter page. Icons, the brief, pixel-art grids (img/ folders),
// demo links, videos, colour chips and click-to-copy codes always stay.
// The choice is saved in localStorage ('lesson-shots') and shared by every lesson page.
// lesson.js loads this file; pages with their own script (Pong) load it themselves.
(function () {
  var KEY = 'lesson-shots', root = document.documentElement;
  function saved() { try { return localStorage.getItem(KEY) === 'off' ? 'off' : 'on'; } catch (e) { return 'on'; } }
  function apply(v) { root.classList.toggle('shots-off', v === 'off'); }
  apply(saved());
  if (document.querySelector('.shotsbtn')) return;

  // Pictures in a lesson's img/ folder are pixel-art grids and finished sprites students draw from: keep them.
  function isArt(im) { return /(^|\/)img\/|maze-plan/i.test(im.getAttribute('src') || ''); }
  function keep(el) { return el.closest('.keepshot, .brief, .demoplay, .demolink, .vidlink, .simlink, table, a, .hex, header, footer'); }
  function tag(el) {
    el.classList.add('lshot');
    // A box that only held this picture would leave an empty gap: hide it too.
    var par = el.parentElement;
    if (par && /^(P|DIV|CENTER)$/.test(par.tagName) && par.children.length === 1 && !par.textContent.trim() &&
        !par.matches('.body, .intro, .note, .wrap, #lesson')) par.classList.add('lshot');
  }
  var n = 0;
  Array.prototype.forEach.call(document.querySelectorAll('figure.fig'), function (f) {
    var im = f.querySelector('img');
    if (!im || f.querySelector('video, iframe') || isArt(im) || keep(f)) return;
    tag(f); n++;
  });
  Array.prototype.forEach.call(document.querySelectorAll('details.shot'), function (d) {
    // Pictures in the intro (texture files to download) and diagrams (.svg) are not screenshots: keep them.
    var im = d.querySelector('img');
    if (!im || d.querySelector('video, iframe') || keep(d) || d.closest('.intro') || isArt(im) || /\.svg(\?|$)/i.test(im.getAttribute('src') || '')) return;
    tag(d); n++;
  });
  // Step clips in hand-built pages: block pictures with an inline style (icons are inline, 1.6em high).
  Array.prototype.forEach.call(document.querySelectorAll('img[style]'), function (im) {
    if (im.closest('.lshot, figure, details.shot') || keep(im) || isArt(im)) return;
    if (im.classList.contains('icon') || im.classList.contains('ref')) return;
    if (!/display\s*:\s*block/i.test(im.getAttribute('style'))) return;
    tag(im); n++;
    // Text that followed the picture would run onto the line before it: keep a line break there.
    var nx = im.nextSibling;
    while (nx && nx.nodeType === 3 && !nx.textContent.trim()) nx = nx.nextSibling;
    if (nx && (nx.nodeType === 3 || !/^(OL|UL|P|DIV|TABLE|FIGURE|DETAILS|H\d|IMG)$/.test(nx.tagName))) {
      var br = document.createElement('span'); br.className = 'shotgap'; im.parentNode.insertBefore(br, im.nextSibling);
    }
  });
  if (!n) return;

  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'shotsbtn';
  function label() {
    var on = !root.classList.contains('shots-off');
    btn.textContent = 'Screenshots: ' + (on ? 'On' : 'Off');
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.title = on ? 'Hide the screenshots for a shorter page' : 'Show the screenshots again';
  }
  btn.addEventListener('click', function () {
    // Keep the text the student is reading in the same place on screen: remember the first line
    // of text at or below the top of the screen that has no screenshot inside it.
    var anchor = null, top = 0, list = document.querySelectorAll('h2, h3, h4, p, li, tr, label, summary, .note, figcaption');
    for (var i = 0; i < list.length; i++) {
      var el = list[i], r;
      if (el.closest('.lshot') || el.querySelector('.lshot') || !el.getClientRects().length) continue;
      r = el.getBoundingClientRect();
      if (r.top >= 0 && r.top < window.innerHeight) { anchor = el; top = r.top; break; }
    }
    var v = root.classList.contains('shots-off') ? 'on' : 'off';
    apply(v);
    try { localStorage.setItem(KEY, v); } catch (e) {}
    label();
    if (anchor) { var d = anchor.getBoundingClientRect().top - top; if (Math.abs(d) > 1) window.scrollBy(0, d); }
  });
  label();
  document.body.appendChild(btn);
  document.body.classList.add('has-shotsbtn');
})();
