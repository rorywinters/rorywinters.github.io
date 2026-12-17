// Builds a lesson page from lesson.md (same folder).
// Format: front matter (title, program, lesson, video, blurb), intro text,
// a ```brief block, then "## " sections that become open/close parts.
(function () {
  var root = document.getElementById('lesson');
  // Screenshots On/Off (shots-toggle.js): apply the saved choice before the lesson is drawn, so pictures don't flash.
  try { if (localStorage.getItem('lesson-shots') === 'off') document.documentElement.classList.add('shots-off'); } catch (e) {}
  function isArt(src) { return /(^|\/)img\/|maze-plan/i.test(src); }
  var base = document.currentScript.src.replace(/assets\/md-lesson\.js.*$/, '');

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function inline(s) {
    s = esc(s);
    s = s.replace(/&lt;br&gt;/g, '<br>');   // Dec 10, 2026: <br> breaks a table cell into lines (one event action per line)
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>');
    s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img class="icon" src="$2" alt="$1">');
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, t, u) {
      var ext = /^https?:/.test(u);
      // Local picture or project files download when clicked, saved under the link text if it is a file name.
      var dl = !ext && /\.(png|jpe?g|gif|c3p|py|obj|blend)$/i.test(u) ? ' download' + (/^[\w.-]+\.\w+$/.test(t) ? '="' + t + '"' : '') : '';
      return '<a href="' + u + '"' + (ext ? ' target="_blank" rel="noreferrer"' : '') + dl + '>' + t + '</a>';
    });
    return s;
  }
  function ytEmbed(u) {
    var m = u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{6,})/);
    var l = u.match(/list=([\w-]+)/);
    // Dec 5, 2026: youtube-nocookie.com is YouTube's privacy-enhanced player (no tracking cookies until the student presses play).
    if (m) return 'https://www.youtube-nocookie.com/embed/' + m[1];
    if (l) return 'https://www.youtube-nocookie.com/embed/videoseries?list=' + l[1];
    return u;
  }

  function parseFront(text) {
    var meta = {}, body = text;
    var m = text.match(/^---\n([\s\S]*?)\n---\n?/);
    if (m) {
      m[1].split('\n').forEach(function (l) { var i = l.indexOf(':'); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim(); });
      body = text.slice(m[0].length);
    }
    return { meta: meta, body: body };
  }

  function renderBrief(lines, partColours) {
    var html = '<div class="flow">', band = -1, open = false;
    lines.forEach(function (l) {
      l = l.trim(); if (!l) return;
      if (/^(Part|Bonus|Extra)\b/i.test(l)) {
        if (open) html += '</div></div><div class="down">↓</div>';
        band++; open = true;
        var c = partColours[band] || ('var(--p' + (band % 7 + 1) + ')');
        html += '<div class="band" style="--c:' + c + '"><h4><a href="#part' + (band + 1) + '">' + inline(l) + '</a></h4><div class="bubbles">';
      } else {
        var bits = l.split('|').map(function (s) { return s.trim(); });
        var bc = (bits[0].match(/^(\d+[A-Z])\b/) || [])[1];
        html += '<div class="bubble"' + (bc ? ' data-sub="sub-' + bc.toLowerCase() + '"' : '') + '><b>' + inline(bits[0]) + '</b>' + bits.slice(1).map(inline).join('<br>') + '</div>';
      }
    });
    if (open) html += '</div></div>';
    return html + '</div>';
  }

  // Script 24 — folded subsections (Rory, Dec 10, 2026: "Part 6 is really long, lets create subsections and start with them
  // collapsed ... 6A, 6B, 6C"; then "The sections are great. Make it a script for the whole site").
  // Every part with 2+ coded subsections ("### 6A · ...") shows each subsection as its own closed bar, on every lesson.
  // Text before the first subsection, and the part's last checkpoint list with anything after it, stay outside the bars.
  function partBody(lines) {
    var heads = [], filled = 0;
    lines.forEach(function (l, k) { if (l.trim()) filled++; if (/^### \d+[A-Z]\b/.test(l)) heads.push(k); });
    if (heads.length < 2) return blocks(lines);
    var last = heads[heads.length - 1], end = lines.length, k = lines.length - 1;
    while (k > last && !/^\s*- \[ \]/.test(lines[k])) k--;
    if (k > last) { while (k > last && /^\s*- \[ \]/.test(lines[k - 1])) k--; end = k; }
    var html = blocks(lines.slice(0, heads[0]));
    heads.forEach(function (h, j) {
      var stop = j + 1 < heads.length ? heads[j + 1] : end, title = lines[h].slice(4), code = (title.match(/^(\d+[A-Z])\b/) || [])[1] || '';
      html += '<details class="subpart" id="sub-' + code.toLowerCase() + '"><summary><h3>' + inline(title) + '</h3></summary><div class="subbody">' + blocks(lines.slice(h + 1, stop)) + '</div></details>';
    });
    return html + blocks(lines.slice(end));
  }

  function blocks(lines) {
    // Render a run of body lines (inside a part or the intro) to HTML.
    var out = '', i = 0, para = [];
    function flush() {
      if (!para.length) return;
      var t = para.join(' '), ser = t.match(/^\*\*(The [^*]*series):\*\*\s*([\s\S]*)$/i);
      // Series list of every lesson: folded away, click to open (Rory, Dec 3, 2026).
      if (ser) out += '<details class="series"><summary>Show all lessons in ' + esc(ser[1].replace(/^The /, 'the ')) + '</summary><p>' + inline(ser[2]) + '</p></details>';
      else out += '<p>' + inline(t) + '</p>';
      para = [];
    }
    while (i < lines.length) {
      var l = lines[i];
      if (!l.trim()) { flush(); i++; continue; }
      // ```panel: values laid out like the program's own panel, X over Y over Z, value on the right (Rory, Dec 3, 2026).
      if (/^```panel/.test(l)) {
        flush(); i++; var grp = '', html = '';
        while (i < lines.length && !/^```/.test(lines[i])) {
          var pl = lines[i].trim(); i++;
          if (!pl) continue;
          var kv = pl.split('|');
          if (kv.length < 2) { if (grp) html += grp + '</div>'; grp = '<div class="bgrp"><div class="bt">' + inline(pl) + '</div>'; continue; }
          var val = kv[1].trim(), m = val.match(/^(-?[\d.]+)\s*(.*)$/);
          grp += '<div class="brow"><span class="bk">' + inline(kv[0].trim()) + '</span><span class="bv"' + (m ? ' data-copy="' + esc(m[1]) + '" title="Click to copy ' + esc(m[1]) + '"' : '') + '>' + (m ? esc(m[1]) + (m[2] ? ' ' + esc(m[2]) : '') : inline(val)) + '</span></div>';
        }
        if (grp) html += grp + '</div>';
        out += '<div class="bpanel">' + html + '</div>'; i++; continue;
      }
      if (/^```/.test(l)) {
        flush(); var code = [], lang = l.replace(/^```/, '').trim().replace(/[^\w-]/g, ''); i++;
        while (i < lines.length && !/^```/.test(lines[i])) { code.push(esc(lines[i])); i++; }
        out += '<pre' + (lang ? ' data-lang="' + lang + '"' : '') + '><code>' + code.join('\n') + '</code></pre>'; i++; continue;
      }
      // @fold Title ... @endfold: a click-to-open bar inside a part; @fold+ starts open (Rory, Dec 9, 2026: values in pairs, closed to start, first one open, named on the button).
      var fo = l.match(/^@fold(\+?)\s+(.*)$/);
      if (fo) {
        flush(); var inner = []; i++;
        while (i < lines.length && !/^@endfold\s*$/.test(lines[i])) { inner.push(lines[i]); i++; }
        i++;
        out += '<details class="fold pairfold"' + (fo[1] === '+' ? ' open' : '') + '><summary>' + inline(fo[2]) + '</summary><div class="foldbody">' + blocks(inner) + '</div></details>';
        continue;
      }
      if (/^#### /.test(l)) { flush(); out += '<h4>' + inline(l.slice(5)) + '</h4>'; i++; continue; }
      if (/^### /.test(l)) { flush(); out += '<h3>' + inline(l.slice(4)) + '</h3>'; i++; continue; }
      if (/^\|/.test(l)) {
        flush(); var rows = [];
        while (i < lines.length && /^\|/.test(lines[i])) { rows.push(lines[i]); i++; }
        out += '<table>';
        rows.forEach(function (r, ri) {
          if (/^\|\s*:?-{3,}/.test(r)) return;
          var cells = r.replace(/^\||\|\s*$/g, '').split('|');
          var tag = ri === 0 ? 'th' : 'td';
          out += '<tr>' + cells.map(function (c) { return '<' + tag + '>' + inline(c.trim()) + '</' + tag + '>'; }).join('') + '</tr>';
        });
        out += '</table>'; continue;
      }
      if (/^>/.test(l)) {
        flush(); var q = [];
        while (i < lines.length && /^>/.test(lines[i])) { q.push(lines[i].replace(/^>\s?/, '')); i++; }
        var t = q.join('\n');
        // A red Safety box (Rory, Dec 14, 2026): a note starting **Safety shows red.
        var cls = /^\*\*Safety/i.test(t) ? 'note danger' : /^\*\*Pick the right one/i.test(t) ? 'note pick' : /^\*\*(What changed|Test tip|Looks small)/i.test(t) ? 'note what' : 'note';
        out += '<div class="' + cls + '">' + blocks(q) + '</div>'; continue;
      }
      if (/^- \[[ x]\]/.test(l)) {
        flush(); var items = [];
        while (i < lines.length && /^- \[[ x]\]/.test(lines[i])) { items.push(lines[i].replace(/^- \[[ x]\]\s*/, '')); i++; }
        out += '<div class="check"><strong>Checkpoint</strong>' + items.map(function (s) { return '<label><input type="checkbox"> ' + inline(s) + '</label>'; }).join('') + '</div>';
        continue;
      }
      if (/^\s*(\d+\.|-)\s+/.test(l)) {
        flush(); var res = list(lines, i, l.match(/^\s*/)[0].length); out += res.html; i = res.i; continue;
      }
      var img = l.match(/^!\[([^\]]*)\]\(([^)]+)\)\s*$/);
      if (img) { flush(); var il = shotLabel(img[1]); out += shotOpen(il.l, img[2]) + '<img src="' + img[2] + '" alt="' + esc(il.a) + '" loading="lazy"></details>'; i++; continue; }
      // @figure+ marks a picture that always shows (a "what you'll make" picture), even with Screenshots Off
      var fig = l.match(/^@figure(\+?)\s+(\S+)(?:\s+(.*))?$/);
      if (fig) { var keepPic = fig[1] === '+'; fig = [fig[0], fig[2], fig[3]]; }
      // Screenshots start collapsed behind a Show screenshot button (Rory, Dec 4, 2026). Only @figure+ pictures, videos and drawn art (img/ folders) still show open.
      if (fig && !keepPic && !/\.(mp4|webm)$/i.test(fig[1]) && !isArt(fig[1])) { flush(); var fl = shotLabel(fig[2]); fig[2] = fl.a; out += shotOpen(fl.l, fig[1]) + '<img src="' + fig[1] + '" alt="' + esc(fig[2] || '') + '" loading="lazy">' + (fig[2] ? '<p class="cap">' + inline(fig[2]) + '</p>' : '') + '</details>'; i++; continue; }
      if (fig) { flush(); var isVid = /\.(mp4|webm)$/i.test(fig[1]); out += '<figure class="fig' + (isVid || isArt(fig[1]) ? '' : (keepPic ? ' keepshot' : ' lshot')) + '">' + (isVid ? '<video src="' + fig[1] + '" controls muted loop playsinline preload="metadata"></video>' : '<img src="' + fig[1] + '" alt="' + esc(fig[2] || '') + '" loading="lazy">') + (fig[2] ? '<figcaption>' + inline(fig[2]) + '</figcaption>' : '') + '</figure>'; i++; continue; }
      var vid = l.match(/^@video\s+(\S+)(?:\s+(.*))?$/);
      if (vid) { flush(); out += '<details class="shot' + ' vidshot' + '"><summary>▶ ' + esc(vid[2] || 'Show video') + '</summary><div class="video"><iframe src="' + ytEmbed(vid[1]) + '" allowfullscreen loading="lazy"></iframe></div></details>'; i++; continue; }
      para.push(l.trim()); i++;
    }
    flush(); return out;
  }

  // Dec 17, 2026 (Rory: "We could label it Sky and the other more clearly labelled"): a short label before " | " in the picture's
  // words goes on its button: "![Sky | The sky drawn](sky.png)" makes a "Sky" button. See autoLabel for pictures with no label.
  // Dec 17, 2026 (Rory): other screenshots are "Screen Hint: detail" in blue; Image Hint is yellow, Code Hint purple, never grey. The whole site, Blender 5.2 too.
  // With no label written in the lesson, the button takes its words from the picture's file name, so every picture on the site has one:
  // "fusion-parallel-heights-tab.png" -> "Parallel heights tab".
  function autoLabel(src) {
    var f = (src || '').split('/').pop().replace(/\?.*$/, '').replace(/\.\w+$/, '').replace(/[-_]+/g, ' ').trim();
    f = f.replace(/^(\w+) big$/i, 'Finished $1').replace(/^icon\s+(.+)$/i, '$1 button').replace(/ tooltip$/i, ' button').replace(/^(fusion|pong|cm|graph|n panel)\s+(?=\S)/i, '').replace(/\b(where|in view editor|full window|page|window) ?$/i, function (m) { return /window|page/i.test(m) ? m : ''; });
    var w = f.split(/\s+/).slice(0, 4); while (w.length > 1 && /^(and|of|on|in|to|the|with|from|as|at|is)$/i.test(w[w.length - 1])) w.pop();
    f = w.join(' ').replace(/\b(2d|3d|fbx|gpu|cpu|nc|hsv|svg|ui|png|uv|id|x|y|z)\b/gi, function (m) { return m.toUpperCase(); });
    return f ? f.charAt(0).toUpperCase() + f.slice(1) : '';
  }
  function shotOpen(label, src) { label = label || autoLabel(src); return '<details class="shot screen"><summary>Screen Hint' + (label ? ': ' + esc(label) : '') + '</summary>'; }
  function shotLabel(alt) { var k = (alt || '').indexOf(' | '); return k > 0 ? { l: alt.slice(0, k).trim(), a: alt.slice(k + 3).trim() } : { l: '', a: alt || '' }; }

  function list(lines, i, indent) {
    var ordered = /^\s*\d+\./.test(lines[i]), first = parseInt(lines[i], 10), html = ordered ? (first > 1 ? '<ol start="' + first + '">' : '<ol>') : '<ul>';
    while (i < lines.length) {
      var l = lines[i], m = l.match(/^(\s*)(\d+\.|-)\s+(.*)$/);
      if (!m) {
        if (l.trim() && l.match(/^\s*/)[0].length > indent) {
          // Dec 10, 2026 (Rory: "add graphics to help select flow ... have the hint closed and it opens with a Left Click ... labelled Hint"):
          // "   @hint ![Caption 1](a.png) > ![Caption 2](b.png)" under a step makes one closed Image Hint button (renamed from Hint, Rory, Dec 17, 2026) holding the pick-by-pick pictures, numbered, with arrows between.
          if (/^@hint\s/.test(l.trim())) { var hp = [], hlab = '', hre = /!\[([^\]]*)\]\(([^)]+)\)/g, hm;
            while ((hm = hre.exec(l)) !== null) { var hl = shotLabel(hm[1]); if (!hp.length) hlab = hl.l || autoLabel(hm[2]); hm[1] = hl.a; hp.push('<figure class="hstep"><img src="' + hm[2] + '" alt="' + esc(hm[1]) + '" loading="lazy"><figcaption><b>' + (hp.length + 1) + '</b> ' + inline(hm[1]) + '</figcaption></figure>'); }
            html = html.replace(/<\/li>$/, '') + '<details class="shot hint"><summary>Image Hint' + (hlab ? ': ' + esc(hlab) : '') + '</summary><div class="hflow">' + hp.join('<span class="harrow" aria-hidden="true">➜</span>') + '</div></details></li>'; i++; continue; }
          // A screenshot indented under a step sits right inside that step, as a small button (Rory, Dec 4, 2026).
          var sim = l.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/) || l.trim().match(/^@figure\s+(\S+)\s*(.*)$/);
          if (sim) { var ssrc = /^!/.test(l.trim()) ? sim[2] : sim[1], salt = /^!/.test(l.trim()) ? sim[1] : sim[2], slab = shotLabel(salt); salt = slab.a;
            html = html.replace(/<\/li>$/, '') + shotOpen(slab.l, ssrc) + '<img src="' + ssrc + '" alt="' + esc(salt) + '" loading="lazy">' + (/^@/.test(l.trim()) && salt ? '<p class="cap">' + inline(salt) + '</p>' : '') + '</details></li>'; i++; continue; }
          html = html.replace(/<\/li>$/, '') + ' ' + inline(l.trim()) + '</li>'; i++; continue; }
        break;
      }
      var ind = m[1].length;
      if (ind < indent) break;
      if (ind > indent) { var sub = list(lines, i, ind); html = html.replace(/<\/li>$/, '') + sub.html + '</li>'; i = sub.i; continue; }
      if (/^\[[ x]\]/.test(m[3])) break;
      html += '<li>' + inline(m[3]) + '</li>'; i++;
    }
    return { html: html + (ordered ? '</ol>' : '</ul>'), i: i };
  }

  // MOTO-ALL: Road Ready courses ride on the motorcycle too. A link to the car simulator (../road-ready/?course=...) gets a
  // matching 'Ride it on the motorcycle' link (../road-ready-moto/?course=..., the same query). Parallel parking is car only;
  // 'moto: no' in a lesson's front matter turns the motorcycle buttons off for that lesson.
  function motoHref(href) {
    var m = /^(.*?(?:^|\/))road-ready\/(index\.html)?(\?[^#]*)?$/.exec(href || '');
    if (!m || /[?&]course=parallel\b/.test(m[3] || '')) return null;
    return m[1] + 'road-ready-moto/' + (m[3] || '');
  }
  var MOTO_BTN = 'background:#b45309;box-shadow:0 3px 0 #7c3a06';

  // Approval code: status: approved in the front matter = tried in class and bugs worked through.
  function statusBadge(st) {
    return st === 'approved' ? '<span class="status ok">✓ Tested and approved</span>' : '<span class="status wait">◷ Waiting for approval</span>';
  }

  // lessons.json is the master list: it sets each lesson's number and approval status.
  var listing = fetch(base + 'lessons.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).catch(function () { return []; });

  Promise.all([fetch('lesson.md', { cache: 'no-cache' }).then(function (r) { return r.text(); }), listing]).then(function (res) {
    var text = res[0], all = res[1] || [];
    var fm = parseFront(text.replace(/\r/g, '')), meta = fm.meta, lines = fm.body.split('\n');
    var here = location.pathname.replace(/index\.html$/, '');
    all.forEach(function (l) {
      if (here.slice(-l.path.length) === l.path) {
        if (l.programs && l.programs[meta.program] !== undefined) meta.lesson = String(l.programs[meta.program]);
        if (l.status) meta.status = l.status;
      }
    });
    // Programs whose groups number their own lessons from 0 (Rory, Dec 3, 2026).
    var GROUPNUMS = ['Blender 5.3'];
    if (GROUPNUMS.indexOf(meta.program) >= 0) all.forEach(function (l) {
      if (here.slice(-l.path.length) !== l.path || !l.categories || !l.categories[meta.program]) return;
      var cat = l.categories[meta.program];
      var sib = all.filter(function (o) { return o.programs && o.programs[meta.program] !== undefined && o.categories && o.categories[meta.program] === cat; })
        .sort(function (a, b) { return a.programs[meta.program] - b.programs[meta.program]; });
      meta.lesson = String(sib.indexOf(l)); meta.group = cat;
    });
    document.title = (meta.lesson !== undefined ? meta.program + (meta.group ? ' ' + meta.group : '') + ' Lesson ' + meta.lesson + ' · ' : '') + meta.title + (/^\/(nomad|fusion|robotics|measurement|driving|flight|golf|math|math-dav|music|wis)\//.test(location.pathname) ? ' · Winters Innovative Solutions' : ' · 3D Game Design');
    var folder = (meta.program || '').toLowerCase().replace(/\s+/g, '').replace('unrealengine', 'unreal').replace('construct3', 'construct3');
    var html = '<header><div class="crumb"><a href="' + base + '">Lessons</a> › <a href="' + base + folder + '/">' + esc(meta.program || '') + '</a></div>' +
      '<div class="lessonnum">' + esc(meta.program || '') + (meta.group ? ' · ' + esc(meta.group) : '') + ' · Lesson ' + esc(meta.lesson || '') + ' ' + statusBadge(meta.status) + '</div><h1>' + inline(meta.title || '') + '</h1>' +
      (meta.blurb ? '<p class="sub">' + inline(meta.blurb) + '</p>' : '') + '</header>';
    if (meta.simulator) html += '<p class="simlink"><a href="' + meta.simulator + '">Simulator</a></p>';
    var noMoto = /^(no|false|car only)$/i.test(String(meta.moto || '').trim());
    var motoSim = noMoto ? null : motoHref(meta.simulator);      // MOTO-ALL: the same course on the motorcycle, under the car button
    if (motoSim) html += '<p class="simlink motolink"><a href="' + motoSim + '" style="' + MOTO_BTN + '">Ride it on the motorcycle</a></p>';
    if (meta.video) html += '<p class="vidlink"><a href="' + meta.video + '" target="_blank" rel="noreferrer">▶ Watch the video for this lesson</a></p>';
    // demo: link to a playable finished game (big button); demolink: the same as a small line.
    if (meta.demo) html += '<a class="demoplay" href="' + meta.demo + '" style="display:flex;align-items:center;gap:14px;margin:12px 0 16px;padding:12px 16px;border-radius:12px;background:#7a4fd6;color:#fff;text-decoration:none;box-shadow:0 3px 0 #5232a0;flex-wrap:wrap">' +
      (meta.demothumb ? '<img src="' + meta.demothumb + '" alt="" style="width:128px;max-width:40%;border-radius:8px;border:2px solid rgba(255,255,255,.6);image-rendering:pixelated">' : '') +
      '<span style="flex:1 1 200px"><b style="display:block;font-size:22px;letter-spacing:.02em">▶ Play the finished game</b><span style="font-size:15px;opacity:.95">' + (meta.demotext ? inline(meta.demotext) : 'Try the game you will build, on a laptop or a phone. It is a demo made with plain JavaScript; your version is made in Construct 3.') + '</span></span></a>';
    if (meta.demolink) html += '<p class="demolink" style="margin:8px 0 14px"><a href="' + meta.demolink + '" style="display:inline-block;padding:6px 12px;border-radius:8px;background:#7a4fd6;color:#fff;text-decoration:none;font-size:14px">▶ Play the finished game</a> <span style="color:#5b6475;font-size:14px">the game these lessons build</span></p>';

    // Split: intro (before first ## or ```brief), brief, parts.
    var intro = [], brief = null, parts = [], cur = null, i = 0;
    while (i < lines.length) {
      var l = lines[i];
      if (/^```brief/.test(l)) { brief = []; i++; while (i < lines.length && !/^```/.test(lines[i])) { brief.push(lines[i]); i++; } i++; continue; }
      if (/^## /.test(l)) { cur = { title: l.slice(3), lines: [] }; parts.push(cur); i++; continue; }
      (cur ? cur.lines : intro).push(l); i++;
    }
    // Every lesson's first page folds: Lesson details (each ### item its own bar) and Lesson Flow Chart start closed (Rory, Dec 3, 2026).
    // Now the default for every lesson.md (Rory, Dec 4, 2026), so no lesson can miss it. Only "foldintro: no" turns it off.
    var foldIntro = !/^(no|false)$/i.test(String(meta.foldintro || '').trim());
    if (intro.join('').trim() && foldIntro) {
      var lead = [], folds = [], fcur = null;
      intro.forEach(function (l) {
        if (/^### /.test(l)) { fcur = { title: l.slice(4), lines: [] }; folds.push(fcur); }
        else (fcur ? fcur.lines : lead).push(l);
      });
      // The whole first page sits in one "Lesson details" bar, like the Lesson brief (Rory, Dec 3, 2026).
      html += '<section class="intro"><details class="fold lessondetails"><summary>Lesson details</summary><div class="foldbody">' + blocks(lead) + folds.map(function (fo) {
        return '<details class="fold"><summary>' + inline(fo.title) + '</summary><div class="foldbody">' + blocks(fo.lines) + '</div></details>';
      }).join('') + '</div></details></section>';
    } else if (intro.join('').trim()) html += '<section class="intro">' + blocks(intro) + '</section>';
    var colours = parts.map(function (p, n) { return 'var(--p' + (n % 7 + 1) + ')'; });
    var partNums = [];
    parts.forEach(function (p, n) { if (/^(Part|Bonus|Extra)\b/i.test(p.title)) partNums.push(n); });
    if (brief) {
      var bIn = '<p>If you already know ' + esc(meta.program || 'the software') + ', follow the chart and you can finish from it alone. Click any box to jump to its full steps; the Back to the flow chart button brings you back here.</p>' +
        renderBrief(brief, partNums.map(function (n) { return colours[n]; })) +
        '<p class="key">Each colour is one part. Codes like 2B mean Part 2, section B. Underlined words are links.' + (meta.briefkey ? ' ' + inline(meta.briefkey) : '') + '</p>';
      // "Lesson Flow Chart" (was Lesson brief, renamed by Rory Dec 3, 2026). foldintro also folds it behind its own bar (Rory, Dec 3, 2026).
      html += foldIntro ? '<section class="brief"><details class="fold"><summary>Lesson Flow Chart</summary><div class="foldbody">' + bIn + '</div></details></section>'
        : '<section class="brief"><h2>Lesson Flow Chart</h2>' + bIn + '</section>';
    }
    html += '<div class="controls"><button type="button" id="openAll">Open all parts</button><button type="button" id="closeAll">Close all parts</button><button type="button" id="clearTicks">Clear my ticks</button></div>';
    // Video chapters: students get clickable times that jump to that part of the video (Rory, Dec 8, 2026).
    // The plain list for the YouTube description stays one click away under a small copy button.
    // Blender 5.2 (/blender/) keeps its old box (rule 11).
    function vtSecs(t) { return t.split(':').reduce(function (a, b) { return a * 60 + (+b); }, 0); }
    function vtLink(sec) { return meta.video + (meta.video.indexOf('?') < 0 ? '?' : '&') + 't=' + sec; }
    function chaptersBody(lines) {
      var rows = [], rest = [], inCode = false;
      lines.forEach(function (l) {
        if (/^```/.test(l)) { inCode = !inCode; return; }
        var m = inCode && l.match(/^\s*((?:\d+:)?\d+:\d\d)\s+(.+)$/);
        if (m) rows.push({ t: m[1], name: m[2] });
        else if (!inCode && !/^Copy this list into the YouTube/i.test(l)) rest.push(l);
      });
      if (!rows.length) return null;
      var plain = rows.map(function (r) { return r.t + ' ' + r.name; }).join('\n');
      return '<p>Click a time to jump to that part of the video. It opens on YouTube.</p><ul class="chapters">' + rows.map(function (r) {
        return '<li><a href="' + vtLink(vtSecs(r.t)) + '" target="_blank" rel="noreferrer"><b>▶ ' + esc(r.t) + '</b></a> ' + esc(r.name) + '</li>';
      }).join('') + '</ul>' +
        '<p class="ytcopy"><button type="button" class="ytcopybtn" data-list="' + esc(plain).replace(/\n/g, '&#10;') + '">Copy chapter list for YouTube</button></p>' + blocks(rest);
    }
    var keepOldChapters = /^\/blender\//.test(location.pathname);
    var pIndex = 0;
    parts.forEach(function (p, n) {
      if (meta.video && !keepOldChapters && /^Video chapters\s*$/i.test(p.title)) {
        var cb = chaptersBody(p.lines);
        if (cb) { html += '<details class="part" id="sec' + n + '" name="parts" style="--c:' + colours[n] + '"><summary><h2>Jump to a part of the video</h2><span class="done"></span></summary><div class="body">' + cb + '</div></details>'; return; }
      }
      var isPart = /^(Part|Bonus|Extra)\b/i.test(p.title);
      var id = isPart ? 'part' + (++pIndex) : 'sec' + n;
      html += '<details class="part" id="' + id + '" name="parts" style="--c:' + colours[n] + '"><summary><h2>' + inline(p.title) + '</h2><span class="done"></span></summary><div class="body">' + partBody(p.lines) + '</div></details>';
    });
    html += '<footer>Winters Innovative Solutions · <a href="https://www.youtube.com/@winters.innovative.solutions" target="_blank" rel="noreferrer">YouTube channel</a></footer>';
    root.innerHTML = html;
    Array.prototype.forEach.call(root.querySelectorAll('.ytcopybtn'), function (b) {
      b.addEventListener('click', function () {
        var t = b.getAttribute('data-list');
        function done() { b.textContent = '✓ Copied'; setTimeout(function () { b.textContent = 'Copy chapter list for YouTube'; }, 1500); }
        if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, done); else done();
      });
    });
    // A flow chart bubble whose code has a folded subsection (6C) opens that part and subsection (Dec 10, 2026).
    Array.prototype.forEach.call(root.querySelectorAll('.bubble[data-sub]'), function (b) {
      var s = document.getElementById(b.getAttribute('data-sub')); if (!s) return;
      b.classList.add('subjump'); b.title = 'Open ' + b.querySelector('b').textContent;
      b.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;
        var part = s.closest('details.part'); if (part) part.open = true; s.open = true;
        setTimeout(function () { s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
      });
    });
    // Screenshot buttons that follow each other share one row (Rory, Dec 4, 2026).
    // Dec 10, 2026 (Rory: "it can be on the same line as the instruction"): Hint buttons stay inline at the end of their step, not in a row.
    Array.prototype.forEach.call(root.querySelectorAll('details.shot:not(.hint)'), function (d) {
      if (d.parentNode.classList.contains('shotrow')) return;
      var row = document.createElement('div'); row.className = 'shotrow';
      d.parentNode.insertBefore(row, d);
      var n = d;
      while (n && n.nodeType === 1 && n.matches('details.shot:not(.hint)')) { var next = n.nextSibling; while (next && next.nodeType === 3 && !next.textContent.trim()) next = next.nextSibling; row.appendChild(n); n = next; }
    });
    Array.prototype.forEach.call(root.querySelectorAll('.bv[data-copy]'), function (v) {
      v.addEventListener('click', function () {
        var t = v.getAttribute('data-copy');
        function done() { v.classList.add('copied'); clearTimeout(v._t); v._t = setTimeout(function () { v.classList.remove('copied'); }, 1200); }
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(done, done);
        else { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); done(); }
      });
    });
    // MOTO-ALL: every link in the lesson text that opens the car simulator gets a small motorcycle link right after it
    if (!noMoto) Array.prototype.forEach.call(root.querySelectorAll('.intro a[href], .part a[href], .brief a[href]'), function (a) {
      var mh = motoHref(a.getAttribute('href'));
      if (!mh || (a.nextElementSibling && a.nextElementSibling.classList.contains('motoinline'))) return;
      var b = document.createElement('a'); b.href = mh; b.className = 'motoinline'; b.textContent = 'Ride it on the motorcycle';
      b.style.cssText = 'display:inline-block;margin:2px 0 2px 6px;padding:1px 8px;border-radius:8px;background:#b45309;color:#fff;text-decoration:none;font-size:.85em;font-weight:700;white-space:nowrap';
      a.parentNode.insertBefore(b, a.nextSibling);
    });
    var s = document.createElement('script'); s.src = base + 'assets/lesson.js?v=20261217a'; document.body.appendChild(s);
    document.body.setAttribute('data-program', meta.program || '');
    var le = document.createElement('script'); le.src = base + 'assets/lesson-end.js?v=20261211d'; document.body.appendChild(le);
    // Navigate cheat sheets for every program that has one (Script 5, assets/cheatsheet.js decides where the buttons go).
    var cs = document.createElement('script'); cs.src = base + 'assets/cheatsheet.js?v=20261215a'; document.body.appendChild(cs);
    // Script 26: Scratch Code Hint (pseudocode on the left, blocks drawn on the right, line for line) for every ```scratch fence.
    if (root.querySelector('pre[data-lang="scratch"]')) { var sp = document.createElement('script'); sp.src = base + 'assets/scratch-pseudo.js?v=20261217a'; document.body.appendChild(sp); }
  }).catch(function () { root.innerHTML = '<p>Sorry, this lesson could not be loaded.</p>'; });
})();

// Click a screenshot to see it full screen (Rory, Dec 4, 2026). Click again, or press Esc, to close.
(function () {
  if (window.__shotZoom) return; window.__shotZoom = true;
  var css = document.createElement('style');
  css.textContent = 'details.shot img, figure.fig img { cursor: zoom-in; }' +
    '.shotzoom { position: fixed; inset: 0; z-index: 2147482000; background: rgba(10,12,16,.92); display: flex; align-items: center; justify-content: center; cursor: zoom-out; padding: 2vh 2vw; box-sizing: border-box; }' +
    '.shotzoom img { max-width: 96vw; max-height: 96vh; width: auto; height: auto; object-fit: contain; border-radius: 6px; box-shadow: 0 8px 40px rgba(0,0,0,.6); background: #fff; }' +
    '.shotzoom img.small { min-width: min(90vw, 1200px); }' +
    '.shotzoom span { position: fixed; top: 10px; right: 14px; color: #fff; font: 600 15px system-ui, sans-serif; background: rgba(0,0,0,.5); padding: 6px 12px; border-radius: 8px; }';
  document.head.appendChild(css);
  function close() { var z = document.querySelector('.shotzoom'); if (z) z.remove(); document.removeEventListener('keydown', onKey); }
  function onKey(e) { if (e.key === 'Escape') close(); }
  document.addEventListener('click', function (e) {
    var im = e.target.closest && e.target.closest('details.shot img, figure.fig img');
    if (!im) return;
    e.preventDefault();
    var z = document.createElement('div'); z.className = 'shotzoom';
    var big = document.createElement('img'); big.src = im.currentSrc || im.src; big.alt = im.alt || '';
    // Small screenshots are blown up to fill most of the screen, so the details are easy to see.
    if (im.naturalWidth && im.naturalWidth < window.innerWidth * 0.6) big.className = 'small';
    z.appendChild(big);
    var t = document.createElement('span'); t.textContent = 'Close ✕ (click or Esc)'; z.appendChild(t);
    z.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    document.body.appendChild(z);
  });
})();
