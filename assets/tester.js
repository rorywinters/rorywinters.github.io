// Tester mode for Rory: a "Ready to test" panel that only shows on devices where it was switched on.
// Turn on:  open any page with ?tester=on   (it stays on for that browser)
// Turn off: open any page with ?tester=off
// The list lives in /assets/testing.json. Nothing here is secret; it just keeps the panel out of students' way.
(function () {
  var KEY = 'rw-tester';
  try {
    var q = new URLSearchParams(location.search).get('tester');
    if (q === 'on') localStorage.setItem(KEY, '1');
    if (q === 'off') localStorage.removeItem(KEY);
    if (localStorage.getItem(KEY) !== '1') return;
  } catch (e) { return; }
  fetch('/assets/testing.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (items) {
    if (!items || !items.length) return;
    var seenKey = 'rw-tester-seen', seen = {};
    try { seen = JSON.parse(localStorage.getItem(seenKey) || '{}'); } catch (e) {}
    var fresh = items.filter(function (i) { return !seen[i.id]; }).length;
    var css = document.createElement('style');
    css.textContent = '#rwT{position:fixed;right:0;top:18%;z-index:9999;font:14px/1.35 system-ui,sans-serif}' +
      '#rwT>button{background:#ffd84a;color:#111;border:0;border-radius:10px 0 0 10px;padding:6px 7px;font-weight:800;box-shadow:0 2px 10px rgba(0,0,0,.45);cursor:pointer;opacity:.92}' +
      '#rwT .p{display:none;position:absolute;right:4px;top:40px;width:min(360px,calc(100vw - 20px));max-height:70vh;overflow:auto;background:#1f2328;color:#eee;border:3px solid #ffd84a;border-radius:12px;padding:10px 12px}' +
      '#rwT.open .p{display:block}#rwT h3{margin:0 0 6px;color:#ffd84a;font-size:15px}#rwT a{color:#8cc8ff;font-weight:700}' +
      '#rwT .i{padding:7px 0;border-top:1px solid #3a3f46}#rwT .i:first-of-type{border-top:0}#rwT .n{font-size:12px;color:#bbb}' +
      '#rwT .new{background:#e33;color:#fff;border-radius:6px;padding:0 5px;font-size:11px;margin-left:5px}#rwT .off{font-size:11px;color:#999;margin-top:8px}';
    document.head.appendChild(css);
    var box = document.createElement('div'); box.id = 'rwT';
    var html = '<button type="button" title="Ready to test">★' + (fresh ? ' ' + fresh : '') + '</button><div class="p"><h3>Ready for you to test</h3>';
    items.forEach(function (i) {
      html += '<div class="i"><a href="' + i.url + '">' + i.title + '</a>' + (seen[i.id] ? '' : '<span class="new">NEW</span>') +
        '<div class="n">' + (i.date ? i.date + ' · ' : '') + i.note + '</div></div>';
    });
    html += '<div class="off">Only shows on this device. Turn off: add ?tester=off to any page address.</div></div>';
    box.innerHTML = html;
    box.querySelector('button').addEventListener('click', function () {
      box.classList.toggle('open');
      items.forEach(function (i) { seen[i.id] = 1; });
      try { localStorage.setItem(seenKey, JSON.stringify(seen)); } catch (e) {}
    });
    document.body.appendChild(box);
  }).catch(function () {});
})();
