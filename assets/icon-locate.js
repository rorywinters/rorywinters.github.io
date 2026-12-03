// Click an icon in a lesson: a big picture of the interface opens with a flashing arrow
// pointing at where that icon is (Rory, Dec 3, 2026). Uses assets/<program>/icons.json:
// each icon's "shot" (screenshot) and "box" [x, y, w, h] in that screenshot's pixels.
(function () {
  if (window.__iconLocate) return; window.__iconLocate = 1;
  var css = document.createElement('style');
  css.textContent =
    'img.icon.locatable{cursor:zoom-in}' +
    '.iloc-back{position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:1000;display:flex;align-items:center;justify-content:center;padding:16px}' +
    '.iloc-box{background:#fff;border-radius:12px;padding:12px;max-width:96vw;max-height:94vh;display:flex;flex-direction:column;gap:8px}' +
    '.iloc-head{display:flex;align-items:center;gap:10px;font:600 16px system-ui,sans-serif}' +
    '.iloc-head img{height:32px;width:auto;border-radius:4px;background:#3d3d3d;padding:3px}' +
    '.iloc-head button{margin-left:auto;font:600 14px system-ui,sans-serif;padding:6px 12px;border-radius:8px;border:1px solid #ccc;background:#f2f4f8;cursor:pointer}' +
    '.iloc-where{font:14px system-ui,sans-serif;color:#444}' +
    '.iloc-pic{position:relative;overflow:auto;max-height:78vh}' +
    '.iloc-pic>img{display:block;max-width:100%;height:auto;image-rendering:auto}' +
    '.iloc-ring{position:absolute;border:4px solid #ffd400;border-radius:10px;box-shadow:0 0 0 3px rgba(0,0,0,.6);animation:iloc 0.8s ease-in-out infinite;pointer-events:none}' +
    '.iloc-arrow{position:absolute;width:0;height:0;pointer-events:none;animation:iloc 0.8s ease-in-out infinite}' +
    '.iloc-arrow svg{position:absolute;overflow:visible}' +
    '@keyframes iloc{0%,100%{opacity:1}50%{opacity:.15}}';
  document.head.appendChild(css);
  var cache = {};
  function folderOf(src) {
    var m = /\/assets\/([^/]+)\/(?:svg\/)?(icon-[^/?#]+)\.(png|svg)/.exec(src);
    return m ? { dir: '/assets/' + m[1] + '/', file: m[2] + '.png' } : null;
  }
  function load(dir) {
    if (!cache[dir]) cache[dir] = fetch(dir + 'icons.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; });
    return cache[dir];
  }
  function close(back) { if (back && back.parentNode) back.parentNode.removeChild(back); document.removeEventListener('keydown', onKey); }
  var current = null;
  function onKey(e) { if (e.key === 'Escape') close(current); }
  function open(icon, entry, dir) {
    var back = document.createElement('div'); back.className = 'iloc-back'; current = back;
    back.innerHTML = '<div class="iloc-box"><div class="iloc-head"><img alt=""><span></span><button type="button">Close ✕</button></div>' +
      '<div class="iloc-where"></div><div class="iloc-pic"><img alt=""></div></div>';
    back.querySelector('.iloc-head img').src = icon.src;
    back.querySelector('.iloc-head span').textContent = entry.name || '';
    back.querySelector('.iloc-where').textContent = (entry.where ? 'Where: ' + entry.where : '') + (entry.menu ? '  ·  ' + entry.menu : '');
    var pic = back.querySelector('.iloc-pic'), shot = pic.querySelector('img');
    shot.alt = 'Blender screen with ' + (entry.name || 'the icon') + ' marked';
    back.addEventListener('click', function (e) { if (e.target === back || e.target.closest('button')) close(back); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(back);
    shot.onload = function () {
      // Small screenshots are blown up so the marked button is easy to see.
      var want = Math.min(window.innerWidth * 0.9, 700);
      if (shot.naturalWidth < want) shot.style.width = Math.min(want, shot.naturalWidth * 6) + 'px';
      var k = shot.clientWidth / shot.naturalWidth, b = entry.box, pad = 6;
      var x = b[0] * k, y = b[1] * k, w = b[2] * k, h = b[3] * k;
      var ring = document.createElement('div'); ring.className = 'iloc-ring';
      ring.style.left = (x - pad) + 'px'; ring.style.top = (y - pad) + 'px';
      ring.style.width = (w + pad * 2) + 'px'; ring.style.height = (h + pad * 2) + 'px';
      pic.appendChild(ring);
      // Arrow comes from whichever side has the most room, pointing at the ring.
      var W = shot.clientWidth, H = shot.clientHeight, cx = x + w / 2, cy = y + h / 2, L = 70;
      var dirs = [[0, 1, cy], [0, -1, H - cy], [1, 0, cx], [-1, 0, W - cx]];
      dirs.sort(function (a, b2) { return b2[2] - a[2]; });
      var dx = dirs[0][0], dy = dirs[0][1];
      var tipX = cx - dx * (w / 2 + pad + 4), tipY = cy - dy * (h / 2 + pad + 4);
      var len = Math.min(L, Math.max(30, dirs[0][2] - 10));
      var sx = tipX - dx * len, sy = tipY - dy * len;
      var a = document.createElement('div'); a.className = 'iloc-arrow'; a.style.left = '0'; a.style.top = '0';
      var ang = Math.atan2(tipY - sy, tipX - sx), hl = 18;
      var p1 = [tipX - hl * Math.cos(ang - 0.5), tipY - hl * Math.sin(ang - 0.5)], p2 = [tipX - hl * Math.cos(ang + 0.5), tipY - hl * Math.sin(ang + 0.5)];
      a.innerHTML = '<svg width="1" height="1"><line x1="' + sx + '" y1="' + sy + '" x2="' + (tipX - 8 * Math.cos(ang)) + '" y2="' + (tipY - 8 * Math.sin(ang)) + '" stroke="#000" stroke-width="11" stroke-linecap="round"/>' +
        '<line x1="' + sx + '" y1="' + sy + '" x2="' + (tipX - 8 * Math.cos(ang)) + '" y2="' + (tipY - 8 * Math.sin(ang)) + '" stroke="#ffd400" stroke-width="6" stroke-linecap="round"/>' +
        '<polygon points="' + tipX + ',' + tipY + ' ' + p1.join(',') + ' ' + p2.join(',') + '" fill="#ffd400" stroke="#000" stroke-width="2"/></svg>';
      pic.appendChild(a);
      ring.scrollIntoView({ block: 'center', inline: 'center' });
    };
    shot.src = dir + entry.shot;
  }
  function mark() {
    Array.prototype.forEach.call(document.querySelectorAll('img.icon:not([data-iloc])'), function (img) {
      img.setAttribute('data-iloc', '1');
      var f = folderOf(img.getAttribute('src') || ''); if (!f) return;
      load(f.dir).then(function (list) {
        var entry = (list || []).filter(function (e) { return e.file === f.file && e.shot && e.box; })[0];
        if (!entry) return;
        img.classList.add('locatable'); img.title = 'Click to see where this is';
        img.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); open(img, entry, f.dir); });
      });
    });
  }
  mark();
  new MutationObserver(mark).observe(document.body, { childList: true, subtree: true });
})();
