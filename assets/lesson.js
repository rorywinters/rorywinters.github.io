// Shared behaviour for lesson pages: one part open at a time, remembered checkpoint ticks, screenshots (plus brief.js and shots-toggle.js).
(function () {
  try { document.querySelectorAll('img[data-shot]').forEach(function (im) { var s = window.SHOTS && window.SHOTS[im.getAttribute('data-shot')]; if (s) im.src = s; }); } catch (e) {}
  var KEY = 'ticks-' + location.pathname;
  var parts = Array.prototype.slice.call(document.querySelectorAll('details.part'));
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.check input'));
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { saved = {}; }
  boxes.forEach(function (b, i) { b.checked = !!saved[i]; });
  function update() {
    parts.forEach(function (p) {
      var bx = p.querySelectorAll('.check input'), n = 0;
      for (var i = 0; i < bx.length; i++) { if (bx[i].checked) n++; }
      var tag = p.querySelector('summary .done');
      if (!tag || !bx.length) return;
      tag.textContent = n === bx.length ? 'Checkpoint done ✓' : n + ' of ' + bx.length + ' ticked';
      tag.className = 'done' + (n === bx.length ? ' all' : '');
    });
  }
  boxes.forEach(function (b, i) {
    b.addEventListener('change', function () {
      saved[i] = b.checked;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
      update();
    });
  });
  parts.forEach(function (p) {
    // Remember when a student clicks a part's heading, so only those opens scroll
    // (the brief and #links do their own scrolling).
    var sum = p.querySelector('summary');
    if (sum) sum.addEventListener('click', function () { p._userOpen = !p.open; });
    p.addEventListener('toggle', function () {
      if (p.open && !document.body.classList.contains('all-open')) {
        parts.forEach(function (o) { if (o !== p) o.open = false; });
      }
      // When a part above closes, the page shifts up and you land at the bottom of the
      // new part. Bring the new part's heading back to the top of the screen.
      if (p.open && p._userOpen) {
        p._userOpen = false;
        requestAnimationFrame(function () { requestAnimationFrame(function () {
          var top = p.getBoundingClientRect().top;
          if (top < 0 || top > window.innerHeight * 0.4) p.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }); });
      }
    });
  });
  function openFromHash() {
    var t = location.hash && document.querySelector(location.hash);
    if (t && t.classList.contains('part')) { document.body.classList.remove('all-open'); t.open = true; t.scrollIntoView(); }
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
  var oa = document.getElementById('openAll'), ca = document.getElementById('closeAll'), ct = document.getElementById('clearTicks');
  if (oa) oa.addEventListener('click', function () { document.body.classList.add('all-open'); parts.forEach(function (p) { p.removeAttribute('name'); p.open = true; }); });
  if (ca) ca.addEventListener('click', function () { document.body.classList.remove('all-open'); parts.forEach(function (p) { p.open = false; p.setAttribute('name', 'parts'); }); });
  if (ct) ct.addEventListener('click', function () { saved = {}; boxes.forEach(function (b) { b.checked = false; }); try { localStorage.removeItem(KEY); } catch (e) {} update(); });
  update();

  // Dec 10, 2026 (Rory: "as the skill or script instructs, if not one make one"): typed text in code style
  // (names, values, expressions like Ball.Y + 10) is click-to-copy too, so students paste it with Ctrl+V.
  // Runs after the colour-code block below, which turns colour codes into .hex first.
  setTimeout(function () {
    Array.prototype.forEach.call(document.querySelectorAll('code'), function (el) {
      if (el.closest('pre, .brief, label, a, .hex, .copy')) return;
      var s = el.textContent;
      if (!s.trim()) return;
      el.classList.add('copy'); el.title = 'Click to copy ' + s;
      el.addEventListener('click', function () {
        function done() { el.classList.add('copied'); clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('copied'); }, 1500); }
        if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(s).then(done, done); }
        else { var ta = document.createElement('textarea'); ta.value = s; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); done(); }
      });
    });
  }, 0);

  // Scratch colours (Dec 15, 2026, Rory: "I like the little square that it shows them what color it should be ... for Scratch,
  // hide the hexadecimal number. Because it creates a confusion"). Scratch has no box to type a hex code into, only three sliders.
  // On Scratch lessons every #RRGGBB in lesson.md shows as the colour square only, flow chart included. The slider numbers
  // (Color, Saturation, Brightness, 0 to 100) are worked out and added when the line or table doesn't already give them.
  var SCRATCH = /^\/scratch\//.test(location.pathname);
  function scratchHSB(hex) {
    var r = parseInt(hex.substr(1, 2), 16) / 255, g = parseInt(hex.substr(3, 2), 16) / 255, b = parseInt(hex.substr(5, 2), 16) / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = 0;
    if (d) h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [Math.round(h / 6 * 100), Math.round(mx ? d / mx * 100 : 0), Math.round(mx * 100)];
  }
  if (SCRATCH) {
    var tw = document.createTreeWalker(document.getElementById('lesson') || document.body, NodeFilter.SHOW_TEXT), tn, found = [];
    while ((tn = tw.nextNode())) if (/#[0-9A-Fa-f]{6}\b/.test(tn.nodeValue) && !tn.parentNode.closest('script, style, pre, textarea')) found.push(tn);
    var givenAt = found.map(function (n) {   // worked out before anything changes, so a line with several colours gets numbers for each
      var ctx = n.parentNode.closest('tr, li, p'), tbl = n.parentNode.closest('table');
      return (ctx && /Saturation/i.test(ctx.textContent)) || (tbl && tbl.rows[0] && /Saturation/i.test(tbl.rows[0].textContent));
    });
    found.forEach(function (n, k) {
      var brief = n.parentNode.closest('.brief'), given = givenAt[k];
      var f = document.createDocumentFragment(), last = 0, t = n.nodeValue;
      t.replace(/#[0-9A-Fa-f]{6}\b/g, function (hex, at) {
        f.appendChild(document.createTextNode(t.slice(last, at))); last = at + 7;
        var v = scratchHSB(hex), c = document.createElement('span');
        c.className = 'scol'; c.style.background = hex; c.setAttribute('role', 'img');
        c.title = 'Color ' + v[0] + ', Saturation ' + v[1] + ', Brightness ' + v[2]; c.setAttribute('aria-label', 'this colour: ' + c.title);
        f.appendChild(c);
        if (brief) { if (!/^\s*\(\d+, \d+, \d+\)/.test(t.slice(last))) f.appendChild(document.createTextNode(' (' + v.join(', ') + ')')); }
        else if (!given) { var w = document.createElement('span'); w.className = 'scolnum'; w.textContent = ' ' + c.title; f.appendChild(w); }
        return hex;
      });
      f.appendChild(document.createTextNode(t.slice(last))); n.parentNode.replaceChild(f, n);
    });
    var bk = document.querySelector('.brief .scol') && document.querySelector('.brief .key');
    if (bk) bk.appendChild(document.createTextNode(' Three numbers after a colour square, like (9, 70, 78), are the Color, Saturation and Brightness sliders.'));
  }

  // Colour codes (#RRGGBB in bold): click to copy, with a small colour chip.
  Array.prototype.forEach.call(document.querySelectorAll('b, strong, code'), function (el) {
    var s = el.textContent.trim();
    if (el.closest('.brief, label, a, .hex')) return;
    if (!/^#[0-9A-Fa-f]{6}$/.test(s)) {
      // Codes without # (Blender/Unreal Hex boxes) only count when the line or table is about hex colours.
      if (!/^[0-9A-Fa-f]{6}$/.test(s)) return;
      var ctx = el.closest('li, p, tr'), tbl = el.closest('table');
      var hexy = (ctx && /hex/i.test(ctx.textContent)) || (tbl && tbl.rows[0] && /hex/i.test(tbl.rows[0].textContent));
      // Dec 7, 2026 (Rory: "always list colors as a clickable Hex number"): a 6-digit code in backticks is always a colour code
      // when it has a letter A-F in it (or is 000000), even on a line that doesn't say Hex.
      if (!hexy && !(el.tagName === 'CODE' && ((/[A-F]/.test(s) && s === s.toUpperCase()) || (/\d/.test(s) && /[a-f]/i.test(s)) || s === '000000'))) return;   // not lowercase words like `facade`
    }
    el.classList.add('hex'); el.title = 'Click to copy ' + s;
    var chip = document.createElement('span'); chip.className = 'chip'; chip.style.background = s.charAt(0) === '#' ? s : '#' + s;
    el.insertBefore(chip, el.firstChild);
    el.addEventListener('click', function () {
      function done() { el.classList.add('copied'); clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('copied'); }, 1500); }
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(s).then(done, done); }
      else { var ta = document.createElement('textarea'); ta.value = s; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); done(); }
    });
  });

  // Code boxes: a Copy button on each, so students can copy the whole script.
  // GDScript (Godot) copies with Tabs for indents, the way Godot's editor wants them.
  Array.prototype.forEach.call(document.querySelectorAll('pre'), function (pre) {
    if (pre.closest('.brief') || pre.querySelector('.copybtn')) return;
    if (pre.getAttribute('data-lang') === 'scratch' || pre.closest('.sp-box')) return;   // Dec 17, 2026: the Scratch Code Hint has its own Copy button
    var code = pre.querySelector('code') || pre;
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'copybtn'; btn.textContent = 'Copy';
    btn.title = 'Copy this code';
    btn.addEventListener('click', function () {
      var s = code.textContent;
      if (pre.getAttribute('data-lang') === 'gdscript') s = s.replace(/^( {4})+/gm, function (m) { return new Array(m.length / 4 + 1).join('\t'); });
      function done() { btn.textContent = '✓ Copied'; btn.classList.add('copied'); clearTimeout(btn._t); btn._t = setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 1500); }
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(s).then(done, done); }
      else { var ta = document.createElement('textarea'); ta.value = s; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); done(); }
    });
    pre.classList.add('hascopy'); pre.insertBefore(btn, pre.firstChild);
  });

  // Clickable lesson brief + Back to the brief button live in brief.js (shared with pages that don't use this file).
  var bs = document.createElement('script');
  bs.src = (document.currentScript && document.currentScript.src || '').replace(/lesson\.js(\?.*)?$/, 'brief.js$1');
  if (bs.src) document.body.appendChild(bs);
  // Screenshots On/Off button lives in shots-toggle.js (also shared with Pong).
  var st = document.createElement('script');
  st.src = (document.currentScript && document.currentScript.src || '').replace(/lesson\.js(\?.*)?$/, 'shots-toggle.js$1');
  if (st.src) document.body.appendChild(st);
  // Click an icon to see where it is on the screen: icon-locate.js.
  var il = document.createElement('script');
  il.src = (document.currentScript && document.currentScript.src || '').replace(/lesson\.js(\?.*)?$/, 'icon-locate.js$1');
  if (il.src) document.body.appendChild(il);
})();

// tester mode panel (only on devices switched on with ?tester=on)
(function(){var s=document.createElement('script');s.src='/assets/tester.js?v=4';document.head.appendChild(s);})();
