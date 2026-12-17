// Script 26 — Scratch blocks beside their pseudocode, row by row (V1, Rory, Dec 11, 2026:
// "put that to the right of every code block ... line it up better ... make that a script for the scratch lessons").
//
// HOW TO USE IN A lesson.md: write the program as pseudocode in a ```scratch fence, 4 spaces per level:
//
//   ```scratch
//   when green flag clicked
//   go to x: 0 y: 0
//   forever
//       if <key (right arrow) pressed?> then
//           change x by 5
//   ```
//
// A blank line starts a new script (several scripts can share one Code Hint).
// The page shows the pseudocode on the LEFT, labelled Code Hint, with each Scratch block drawn on the right on the same row
// (Rory, Dec 11, 2026: "add the pseudocode to the left of the blockcode line for line ... labelled Code Hint").
// C-blocks (forever, repeat, repeat until, if, if/else) get their orange arms and bottom ends drawn automatically.
// It starts closed behind a 💡 Code Hint button; one click opens it. Hovering a row lights up both sides. "Copy" copies the Code Hint words. md-lesson.js loads this file
// when a lesson has a ```scratch fence.
(function () {
  if (window.__scratchPseudo) return; window.__scratchPseudo = true;
  var C = { ev: '#FFBF00', ct: '#FFAB19', mo: '#4C97FF', lo: '#9966FF', so: '#CF63CF', se: '#5CB1D6', op: '#59C059', va: '#FF8C1A', my: '#FF6680', pen: '#0FBD8C' };
  var EDGE = { ev: '#CC9900', ct: '#CF8B17', mo: '#3373CC', lo: '#774DCB', so: '#BD42BD', se: '#2E8EB8', op: '#389438', va: '#DB6E00', my: '#FF4D6A', pen: '#0B8E69' };

  var css = document.createElement('style');
  css.textContent =
    '.sp-hint{margin:10px 0 14px}.sp-hint>summary{display:inline-block;cursor:pointer;list-style:none;background:#efe5ff;border:1px solid #9a6be0;color:#4b2490;font-weight:600;font-size:14px;border-radius:8px;padding:4px 12px;user-select:none}' +
    '.sp-hint>summary::-webkit-details-marker{display:none}.sp-hint>summary:hover{background:#e0cfff}.sp-hint[open]>summary{background:#e0cfff}' +
    '.sp-box{margin:8px 0 4px;background:#fff;border:1px solid var(--line,#d9dee7);border-radius:10px;overflow:hidden}' +
    '.sp-box{--spR:minmax(0,1.15fr)}.sp-head{display:grid;grid-template-columns:var(--spR) minmax(0,1fr);font-size:13px;color:var(--quiet,#5b6475);background:#eef1f5;border-bottom:1px solid var(--line,#d9dee7)}' +
    '.sp-head span{padding:6px 12px}.sp-head span+span{border-left:1px solid var(--line,#d9dee7)}.sp-head span:first-child{font-weight:400;color:var(--quiet,#5b6475)}.sp-head span:last-child{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:600;color:#1d2330}' +
    '.sp-copy{font:12px system-ui,sans-serif;border:1px solid #b9c2d0;background:#fff;border-radius:6px;padding:2px 8px;cursor:pointer;color:#1d2330}' +
    '.sp-copy.ok{background:#e3f6e8;border-color:#2f8a2f;color:#1d5e1d}' +
    '.sp-scroll{overflow-x:auto}.sp-rows{min-width:600px}' +
    '.sp-row{display:grid;grid-template-columns:var(--spR) minmax(0,1fr);min-height:40px;border-bottom:1px solid #eceff3}' +
    '.sp-gap{height:14px;background:#fff;border-bottom:1px solid #eceff3}' +
    '.sp-row:last-child{border-bottom:0}.sp-row.cap{min-height:16px}' +
    '.sp-l{display:flex;align-items:stretch;padding:0 10px;background:#f9f9f9;overflow:hidden}' +
    '.sp-row:hover .sp-l{background:#e3eefc}.sp-row:hover .sp-r{background:#eef4fe}' +
    '.sp-bar{width:14px;flex:none;background:#FFAB19}' +
    '.sp-blk{align-self:center;color:#fff;font:500 13px/1 "Helvetica Neue",Helvetica,Arial,sans-serif;padding:7px 10px;border-radius:5px;white-space:nowrap;display:flex;gap:5px;align-items:center;border:1px solid rgba(0,0,0,.15)}' +
    '.sp-blk.hat{border-radius:16px 16px 5px 5px;padding-top:10px}' +
    '.sp-row.cap .sp-blk{padding:0;height:11px;width:80px;border-radius:0 0 5px 5px;border-top:0}' +
    '.sp-row.else .sp-blk{padding:5px 10px}' +
    '.sp-in{background:#fff;color:#575e75;border-radius:10px;padding:3px 8px;font-size:12px;border:1px solid rgba(0,0,0,.12)}' +
    '.sp-dd{border-radius:10px;padding:3px 8px;font-size:12px;color:#fff;border:1px solid rgba(0,0,0,.18)}' +
    '.sp-rep{border-radius:10px;padding:3px 8px;font-size:12px;color:#fff;border:1px solid rgba(0,0,0,.18);display:inline-flex;gap:4px;align-items:center}' +
    '.sp-bool{padding:3px 9px;display:inline-flex;gap:4px;align-items:center;color:#fff;clip-path:polygon(9px 0,calc(100% - 9px) 0,100% 50%,calc(100% - 9px) 100%,9px 100%,0 50%)}' +
    '.sp-flag{color:#4CBF56;font-size:16px;text-shadow:0 0 1px #2a7a30}' +
    '.sp-r{font:13px/1.4 ui-monospace,Consolas,"Courier New",monospace;white-space:pre-wrap;overflow-wrap:anywhere;padding:6px 12px;display:flex;align-items:center;color:#1d2330;border-left:1px solid #eceff3;overflow:hidden}' +
    // V4 (Rory, Dec 12, 2026): his own screenshot of the code on the LEFT, the Code Hint words on the RIGHT
    '.sp-shot{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(260px,1fr);align-items:start}.sp-shot .sp-img{padding:10px;background:#f9f9f9;border-right:1px solid var(--line,#d9dee7)}' +
    '.sp-shot .sp-img img{display:block;max-width:100%;height:auto;cursor:zoom-in;border-radius:4px}.sp-shot pre{margin:0;padding:10px 14px;font:13px/1.55 ui-monospace,Consolas,"Courier New",monospace;white-space:pre-wrap;overflow-wrap:anywhere;background:#fff;color:#1d2330}' +
    '.sp-shot .sp-cap{font-size:12px;color:#5b6475;margin-top:6px}@media (max-width:640px){.sp-shot{grid-template-columns:1fr}.sp-shot .sp-img{border-right:0;border-bottom:1px solid var(--line,#d9dee7)}}' +
    '.sp-note{font-size:12.5px;color:var(--quiet,#5b6475);padding:6px 12px;border-top:1px solid var(--line,#d9dee7);background:#fafbfc}';
  document.head.appendChild(css);

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  // Which category a stack block belongs to, from its words.
  function category(t) {
    var s = t.toLowerCase();
    if (/^when\b/.test(s)) return 'ev';
    if (/^(broadcast)\b/.test(s)) return 'ev';
    if (/^define\b/.test(s)) return 'my';
    if (/^(forever|repeat|if|else|wait|stop|create clone|delete this clone)\b/.test(s)) return 'ct';
    if (/^go to \(?(front|back)\)? layer\b/.test(s)) return 'lo';   // V2: go to (front) layer is Looks, not Motion
    if (/^(move|turn|go to|glide|point|if on edge|set rotation style)\b/.test(s)) return 'mo';
    if (/^(change|set) [xy]\b/.test(s)) return 'mo';
    if (/^(say|think|switch costume|switch backdrop|next costume|next backdrop|show|hide|go to front|go to back|go forward|go backward|clear graphic)\b/.test(s)) return 'lo';
    if (/^(change|set) (size|\w+ effect|color effect|ghost effect|brightness effect)/.test(s)) return 'lo';
    if (/^(change|set) .*effect\b/.test(s)) return 'lo';
    if (/^(play sound|start sound|stop all sounds)\b/.test(s)) return 'so';
    if (/^(change|set) (volume|pitch)/.test(s)) return 'so';
    if (/^(ask|reset timer|set drag mode)\b/.test(s)) return 'se';
    if (/^(pen down|pen up|erase all|stamp|set pen|change pen)\b/.test(s)) return 'pen';
    if (/^(show variable|hide variable|add .* to|delete .* of|insert|replace item)\b/.test(s)) return 'va';
    if (/^(change|set) .+ (by|to)\b/.test(s)) return 'va';
    return 'my';
  }

  // Round reporters and their colours.
  var REP = [
    [/^(x position|y position|direction)$/i, 'mo'],
    [/^(costume (number|name)|backdrop (number|name)|size)$/i, 'lo'],
    [/^(volume)$/i, 'so'],
    [/^(timer|answer|mouse x|mouse y|loudness|username|current .*|days since 2000|distance to .*)$/i, 'se'],
    [/^\[.*\] of \(.*\)$/i, 'se'],                       // V2: ([y position] of (Crate)) is a Sensing block
    [/^\(.*\)\s*[-+*\/]\s*\(.*\)$/, 'op'],                // V2: ((80) - ((y position) / (3))) maths reporters
    [/^(pick random .*|join .*|letter .*|length of .*|.* mod .*|round .*|.* of .*)$/i, 'op']
  ];

  // Turn the inside of a line into block pieces: <booleans>, (reporters / dropdowns), bare numbers.
  function pieces(text, cat) {
    var out = '', i = 0;
    while (i < text.length) {
      var ch = text[i];
      if (ch === '<' || ch === '(') {
        var close = ch === '<' ? '>' : ')', depth = 0, j = i;
        for (; j < text.length; j++) {
          // " < " and " > " with spaces round them are less-than / greater-than, not brackets
          if ((text[j] === '<' || text[j] === '>') && j > i && text[j - 1] === ' ' && text[j + 1] === ' ') continue;
          if (text[j] === '<' || text[j] === '(') depth++;
          else if (text[j] === '>' || text[j] === ')') { depth--; if (depth === 0) break; }
        }
        // a lone < or > used as "less than"/"greater than" (inside a boolean) is an operator, not a bracket
        if (j >= text.length || (ch === '<' && /^<\s/.test(text.slice(i)))) { out += esc(ch); i++; continue; }
        var inner = text.slice(i + 1, j).trim();
        out += ch === '<' ? bool(inner) : round(inner, cat, text.slice(0, i));
        i = j + 1; continue;
      }
      var num = text.slice(i).match(/^(-?\d+(\.\d+)?)(?=\s|$)/);
      if (num && (i === 0 || /\s/.test(text[i - 1]))) { out += '<span class="sp-in">' + num[1] + '</span>'; i += num[1].length; continue; }
      // V2 (Dec 12, 2026): [menu choice] inside a reporter, e.g. ([y position] of (Crate)), is a dropdown
      if (ch === '[') { var e = text.indexOf(']', i); if (e > i) { out += '<span class="sp-dd" style="background:' + C[cat] + ';filter:brightness(.92)">' + esc(text.slice(i + 1, e)) + ' ▾</span>'; i = e + 1; continue; } }
      if (ch === '\u0001') { out += '<span class="sp-flag">⚑</span>'; i++; continue; }
      out += esc(ch); i++;
    }
    return out;
  }
  function round(inner, cat, before) {
    // typed text (say / think / ask / join ...) is a white box, not a menu
    var typed = /(say|think|ask|join|answer)\s*$/i.test(before || '') || /^".*"$/.test(inner);
    if (typed) inner = inner.replace(/^"|"$/g, '');
    if (typed || /^-?\d+(\.\d+)?$/.test(inner) || inner === '') return '<span class="sp-in">' + esc(inner) + '</span>';
    for (var k = 0; k < REP.length; k++) if (REP[k][0].test(inner)) {
      var c = REP[k][1];
      return '<span class="sp-rep" style="background:' + C[c] + ';border-color:' + EDGE[c] + '">' + pieces(inner, c) + '</span>';
    }
    // a word choice from a menu (right arrow, Sprite1, mouse-pointer...): a dropdown in the block's own colour
    return '<span class="sp-dd" style="background:' + C[cat] + ';filter:brightness(.92)">' + esc(inner) + ' ▾</span>';
  }
  function bool(inner) {
    var c = /^(key|touching|mouse down|.*pressed\?|.* contains)/i.test(inner) ? 'se' : 'op';
    if (/^(touching|key)\b/i.test(inner) || /pressed\?$/.test(inner)) c = 'se';
    if (/\b(and|or|not)\b/.test(inner) || /\s[<>=]\s/.test(inner)) c = 'op';
    if (/^key\b/i.test(inner)) c = 'se';
    return '<span class="sp-bool" style="background:' + C[c] + '">' + pieces(inner, c) + '</span>';
  }

  function isC(t) { return /^(forever|repeat\b|if\b)/i.test(t); }

  function build(src) {
    var lines = src.replace(/\t/g, '    ').split('\n');
    var rows = [], stack = [];
    lines.forEach(function (raw) {
      // a blank line starts a new script: close any open C-blocks, then leave a small gap
      if (raw.trim() === '') { while (stack.length) rows.push({ d: stack.pop().d, cap: true }); if (rows.length && !rows[rows.length - 1].gap) rows.push({ gap: true }); return; }
      var d = Math.floor(raw.match(/^ */)[0].length / 4), t = raw.trim(), isElse = /^else$/i.test(t);
      while (stack.length && stack[stack.length - 1].d >= d) {
        var top = stack[stack.length - 1];
        if (isElse && top.d === d && top.isIf) break;
        stack.pop(); rows.push({ d: top.d, cap: true });
      }
      if (isElse) { rows.push({ d: d, t: t, raw: raw, cat: 'ct', els: true }); return; }
      rows.push({ d: d, t: t, raw: raw, cat: category(t), hat: /^when\b/i.test(t) || /^define\b/i.test(t) });
      if (isC(t)) stack.push({ d: d, isIf: /^if\b/i.test(t) });
    });
    while (stack.length) rows.push({ d: stack.pop().d, cap: true });
    return rows;
  }

  function label(r) {
    var t = r.t.replace(/^when green flag clicked$/i, 'when \u0001 clicked').replace(/\bthen$/, 'then');
    return pieces(t, r.cat);
  }

  function render(pre) {
    var codeEl = pre.querySelector('code') || pre, src = codeEl.textContent.replace(/\s+$/, '');
    // V4: a first line "@shot path/to/picture.png" uses Rory's own screenshot of the finished code (left) beside the words (right)
    var shot = src.match(/^@shot\s+(\S+)\s*\n/);
    if (shot) { src = src.slice(shot[0].length).replace(/^\n+/, ''); return renderShot(pre, shot[1], src); }
    var rows = build(src);
    var box = document.createElement('div'); box.className = 'sp-box';
    var scroll = document.createElement('div'); scroll.className = 'sp-scroll';
    var list = document.createElement('div'); list.className = 'sp-rows';
    list.innerHTML = '<div class="sp-head"><span>🧩 Blocks</span><span>💡 Code Hint<button type="button" class="sp-copy">Copy</button></span></div>';
    rows.forEach(function (r) {
      if (r.gap) { var g = document.createElement('div'); g.className = 'sp-gap'; list.appendChild(g); return; }
      var row = document.createElement('div'); row.className = 'sp-row' + (r.cap ? ' cap' : '') + (r.els ? ' else' : '');
      var l = document.createElement('div'); l.className = 'sp-l';
      for (var n = 0; n < r.d; n++) { var b = document.createElement('span'); b.className = 'sp-bar'; l.appendChild(b); }
      var blk = document.createElement('span'); blk.className = 'sp-blk' + (r.hat ? ' hat' : '');
      var cat = r.cap || r.els ? 'ct' : r.cat;
      blk.style.background = C[cat]; blk.style.borderColor = EDGE[cat];
      if (!r.cap) blk.innerHTML = r.els ? 'else' : label(r);
      l.appendChild(blk);
      var rt = document.createElement('div'); rt.className = 'sp-r'; rt.textContent = r.cap ? '' : r.raw.trim();
      if (r.d) rt.style.paddingLeft = 'calc(12px + ' + (r.d * 4) + 'ch)';   // V3: indent as padding, so a long line wraps under itself
      row.appendChild(l); row.appendChild(rt); list.appendChild(row);
    });
    scroll.appendChild(list); box.appendChild(scroll);
    var note = document.createElement('div'); note.className = 'sp-note';
    var hasC = rows.some(function (r) { return r.cap; });
    note.textContent = 'Code Hint: each line of words matches the block beside it.' + (hasC ? ' Indented lines sit inside the block above them. The thin orange rows are the bottom ends of the C-shaped blocks.' : '');
    box.appendChild(note);
    var btn = box.querySelector('.sp-copy');
    btn.addEventListener('click', function () {
      var done = function () { btn.textContent = 'Copied ✓'; btn.classList.add('ok'); setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('ok'); }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(src).then(done, function () {}); else done();
    });
    // Starts as a closed "💡 Code Hint" button (Rory, Dec 11, 2026: "be a collapsed button to start").
    var hint = document.createElement('details'); hint.className = 'sp-hint';
    hint.innerHTML = '<summary>💡 Code Hint</summary>';
    hint.appendChild(box);
    pre.parentNode.replaceChild(hint, pre);
    // V3 (Rory, Dec 12, 2026, screenshot of a cut-off "or" line): when a block is wider than its column,
    // widen the block column to fit and let the whole table scroll sideways, so nothing is cut off.
    function fit() {
      if (!hint.open) return;
      box.style.removeProperty('--spR'); list.style.minWidth = '';
      var need = 0;
      Array.prototype.forEach.call(list.querySelectorAll('.sp-l'), function (c) {
        var w = 20; Array.prototype.forEach.call(c.children, function (k) { w += k.getBoundingClientRect().width; });
        if (w > need) need = w;
      });
      var have = list.querySelector('.sp-l').getBoundingClientRect().width;
      if (need > have + 1) { box.style.setProperty('--spR', Math.ceil(need) + 'px'); list.style.minWidth = Math.ceil(need + 280) + 'px'; }
    }
    hint.addEventListener('toggle', fit); window.addEventListener('resize', fit);
  }

  function copyBtn(btn, src) {
    btn.addEventListener('click', function () {
      var done = function () { btn.textContent = 'Copied ✓'; btn.classList.add('ok'); setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('ok'); }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(src).then(done, function () {}); else done();
    });
  }
  function renderShot(pre, img, src) {
    var box = document.createElement('div'); box.className = 'sp-box';
    box.innerHTML = '<div class="sp-head" style="grid-template-columns:minmax(0,1.2fr) minmax(260px,1fr)"><span>🧩 Your blocks should look like this</span><span>💡 Code Hint<button type="button" class="sp-copy">Copy</button></span></div>' +
      '<div class="sp-shot"><div class="sp-img"><img alt="Screenshot of the finished code" loading="lazy"><div class="sp-cap">Click the picture to see it bigger.</div></div><pre></pre></div>' +
      '<div class="sp-note">Code Hint: each line of words is one block in the picture, top to bottom. Indented lines sit inside the block above them.</div>';
    var im = box.querySelector('img'); im.src = img;
    im.addEventListener('click', function () { window.open(im.src, '_blank'); });
    box.querySelector('pre').textContent = src;
    copyBtn(box.querySelector('.sp-copy'), src);
    var hint = document.createElement('details'); hint.className = 'sp-hint';
    hint.innerHTML = '<summary>💡 Code Hint</summary>'; hint.appendChild(box);
    pre.parentNode.replaceChild(hint, pre);
  }

  function run() { Array.prototype.forEach.call(document.querySelectorAll('pre[data-lang="scratch"]'), render); }
  window.ScratchPseudo = { run: run, build: build };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
