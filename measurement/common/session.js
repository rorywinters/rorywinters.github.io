// ==========================================================
//  MEASUREMENT LAB - SESSION LOG + CERTIFICATE - V3
//  V5: rounds are named Practice or with the test's name (testmode.js).
//  V4: objects done with Show reading on count as hint objects (0 points).
//  V3: the student chooses to include or leave out rounds where hints
//  were used ("Include rounds where I used hints"). The certificate says
//  which choice was made, so a teacher can tell.
//  V2: each round records how many hints were used.
//  Every finished round (10 objects) on any Measurement Lab tool
//  is logged in this browser. "My work" in the top bar lists them;
//  "Make certificate" draws a PNG the student can download and
//  hand in on Google Classroom. Nothing is sent anywhere.
//  A session starts fresh after 8 hours with no activity, or when
//  the student presses "Start a new session".
// ==========================================================
(function () {
const KEY = 'mlab-session-v1', NAME_KEY = 'mlab-name', HINT_KEY = 'mlab-cert-hints', IDLE_MS = 8 * 3600 * 1000;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} },
};
let mem = null;   // fallback if the browser blocks storage
function load() {
  let s = mem;
  try { const raw = store.get(KEY); if (raw) s = JSON.parse(raw); } catch (e) {}
  if (!s || !Array.isArray(s.rounds) || Date.now() - (s.last || 0) > IDLE_MS) s = { start: Date.now(), last: Date.now(), rounds: [] };
  return s;
}
function save(s) { s.last = Date.now(); mem = s; store.set(KEY, JSON.stringify(s)); }
function toolName() {
  const sel = document.getElementById('toolNav') || document.getElementById('instrument');
  const o = sel && sel.options[sel.selectedIndex];
  if (window.MLabToolSuffix && o) return o.textContent.replace(/\s*·\s*Levels.*$/, '').trim() + ' · ' + window.MLabToolSuffix;   // tools with levels name the level
  return o ? o.textContent.trim() : document.title.replace(/^Measurement Lab\s*[—-]\s*/, '');
}
// V5: Practice / Test (testmode.js) names the round: "… · Practice" or "… · CM test"
const roundName = () => toolName() + (window.MLabRoundTag ? ' · ' + window.MLabRoundTag : '');
const fmtTime = t => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
const fmtDate = t => new Date(t).toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
const pts = n => (Math.round(n * 2) / 2).toString().replace('.5', '½').replace(/^0½$/, '½');

// ---------- styles ----------
const css = document.createElement('style');
css.textContent = `
#mlWorkBtn{border:1px solid #6b5bb0;background:#efeafd;color:#3b2d7a;font-weight:700;border-radius:8px;padding:5px 10px;min-height:36px;cursor:pointer;font:inherit;font-weight:700}
#mlWorkBtn:hover{background:#e2dafb}
.ml-finish{background:#5b4b9a!important;border-color:#5b4b9a!important;color:#fff!important;font-weight:700;margin-left:6px}
#mlDlg{position:fixed;inset:0;background:rgba(20,35,47,.45);display:flex;align-items:flex-start;justify-content:center;z-index:50;padding:16px;overflow:auto}
#mlDlg .box{background:#fff;border-radius:12px;max-width:640px;width:100%;padding:14px 16px;box-shadow:0 10px 40px rgba(0,0,0,.25);font-size:.95rem}
#mlDlg h2{margin:0 0 6px;font-size:1.15rem}
#mlDlg table{border-collapse:collapse;width:100%;margin:8px 0}
#mlDlg th,#mlDlg td{text-align:left;padding:4px 6px;border-bottom:1px solid #e3e9ee;font-size:.88rem}
#mlDlg input{font:inherit;padding:6px 8px;border:1px solid #9fb2c0;border-radius:8px;width:100%;max-width:320px}
#mlDlg .row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:center}
#mlDlg button{font:inherit;border:1px solid #b4c4d0;background:#fff;border-radius:8px;padding:6px 12px;min-height:36px;cursor:pointer}
#mlDlg button.go{background:#5b4b9a;border-color:#5b4b9a;color:#fff;font-weight:700}
#mlDlg img{width:100%;border:1px solid #d3dde5;border-radius:8px;margin-top:10px}
#mlDlg .note{color:#5a6b78;font-size:.85rem}
#mlDlg label.chk{display:flex;gap:8px;align-items:flex-start;margin-top:10px;cursor:pointer}
#mlDlg label.chk input{width:22px;height:22px;min-width:22px;margin:1px 0 0;padding:0}
`;
document.head.append(css);

// ---------- "My work" button in the top bar ----------
function addTopButton() {
  const top = document.querySelector('.top'); if (!top || document.getElementById('mlWorkBtn')) return;
  const b = document.createElement('button'); b.id = 'mlWorkBtn'; b.type = 'button';
  b.onclick = openDialog;
  const score = document.getElementById('scoreChip');
  score ? top.insertBefore(b, score) : top.append(b);
  updateTop();
}
function updateTop() {
  const b = document.getElementById('mlWorkBtn'); if (!b) return;
  const n = load().rounds.length;
  b.textContent = n ? `My work (${n})` : 'My work';
  b.title = 'See the rounds you finished and make a certificate';
}

// ---------- record a finished round ----------
function roundDone(items, summaryEl) {
  if (!items.__mlLogged) {
    items.__mlLogged = true;
    const s = load();
    s.rounds.push({ tool: roundName(), test: /test/i.test(window.MLabRoundTag || ''), score: items.reduce((a, it) => a + (it.points || 0), 0), total: items.length,
      first: items.filter(it => it.points === 1).length, hints: items.filter(it => it.hinted || it.shown).length, time: Date.now(), calc: !!(window.SITE_CALC && window.SITE_CALC.takeUsed()) });   // calculator: noted, not marked down
    save(s); updateTop();
  }
  if (summaryEl && !summaryEl.querySelector('.ml-finish')) {
    const b = document.createElement('button'); b.className = 'ml-finish'; b.type = 'button';
    b.textContent = 'Finish & make certificate'; b.onclick = openDialog; summaryEl.append(b);
  }
}

// ---------- dialog ----------
function openDialog() {
  closeDialog();
  const s = load(), name = store.get(NAME_KEY) || '';
  const d = document.createElement('div'); d.id = 'mlDlg';
  const rows = s.rounds.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.tool)}</td><td><b>${pts(r.score)} / ${r.total}</b></td><td>${r.first} / ${r.total}</td><td>${r.hints || 0}</td><td>${r.calc ? 'Yes' : '—'}</td><td>${fmtTime(r.time)}</td></tr>`).join('');
  d.innerHTML = `<div class="box" role="dialog" aria-modal="true" aria-labelledby="mlDlgT">
    <h2 id="mlDlgT">My work this session</h2>
    ${s.rounds.length ? `<table><tr><th>#</th><th>Tool</th><th>Score</th><th>Right first try</th><th>Hints</th><th>Calculator</th><th>Finished</th></tr>${rows}</table>`
      : `<p>No rounds finished yet. Finish a round of 10 objects and it will show up here.</p>`}
    <p class="note">Saved in this browser only. It starts fresh after 8 hours, or when you start a new session.</p>
    <label for="mlName"><b>Your name</b> (goes on the certificate)</label><br>
    <input id="mlName" value="${esc(name)}" maxlength="40" autocomplete="name">
    <label class="chk" for="mlHints"><input type="checkbox" id="mlHints" ${store.get(HINT_KEY) === 'out' ? '' : 'checked'}>
      <span><b>Include rounds where I used hints</b><br><span class="note">Ticked: every round goes on the certificate, and hint objects count as 0. Not ticked: only rounds with no hints go on it. The certificate says which you chose.</span></span></label>
    <div class="row">
      <button class="go" id="mlMake" ${s.rounds.length ? '' : 'disabled'}>Make certificate (PNG)</button>
      <button id="mlClose">Keep working</button>
      <button id="mlNew">Start a new session</button>
    </div>
    <div id="mlOut"></div>
  </div>`;
  document.body.append(d);
  d.addEventListener('click', e => { if (e.target === d) closeDialog(); });
  document.addEventListener('keydown', escKey);
  d.querySelector('#mlClose').onclick = closeDialog;
  d.querySelector('#mlNew').onclick = () => {
    if (!confirmNew.armed) { confirmNew.armed = true; d.querySelector('#mlNew').textContent = 'Press again to clear your list'; return; }
    confirmNew.armed = false; store.del(KEY); mem = null; updateTop(); openDialog();
  };
  d.querySelector('#mlMake').onclick = () => {
    const nm = d.querySelector('#mlName').value.trim();
    if (!nm) { d.querySelector('#mlName').focus(); d.querySelector('#mlOut').innerHTML = '<p class="note" style="color:#a2421a"><b>Type your name first.</b></p>'; return; }
    store.set(NAME_KEY, nm);
    const incl = d.querySelector('#mlHints').checked; store.set(HINT_KEY, incl ? 'in' : 'out');
    makePNG(nm, load(), d.querySelector('#mlOut'), incl);
  };
  setTimeout(() => d.querySelector(s.rounds.length && !name ? '#mlName' : '#mlMake')?.focus(), 30);
}
function confirmNew() {}
function escKey(e) { if (e.key === 'Escape') closeDialog(); }
function closeDialog() { const d = document.getElementById('mlDlg'); if (d) d.remove(); document.removeEventListener('keydown', escKey); confirmNew.armed = false; }
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- certificate picture ----------
function makePNG(name, s, out, incl = true) {
  const all = s.rounds.map((r, i) => Object.assign({ num: i + 1 }, r));
  const hinted = all.filter(r => r.hints).length, rounds = incl ? all : all.filter(r => !r.hints);
  if (!rounds.length) { out.innerHTML = '<p class="note" style="color:#a2421a"><b>Every round so far used hints.</b> Tick "Include rounds where I used hints", or finish a round with no hints first.</p>'; return; }
  const W = 1600, rowH = 52, n = rounds.length, H = 730 + n * rowH;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), F = 'Arial, Helvetica, sans-serif';
  // background and border
  g.fillStyle = '#fffdf6'; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#5b4b9a'; g.lineWidth = 14; g.strokeRect(22, 22, W - 44, H - 44);
  g.strokeStyle = '#c9bff0'; g.lineWidth = 3; g.strokeRect(44, 44, W - 88, H - 88);
  // ruler strip along the top
  g.fillStyle = '#fde68a'; g.fillRect(80, 76, W - 160, 34);
  g.strokeStyle = '#1b2a35'; g.lineWidth = 2;
  for (let x = 80, i = 0; x <= W - 80; x += 12, i++) { const L = i % 10 === 0 ? 30 : i % 5 === 0 ? 20 : 12; g.beginPath(); g.moveTo(x, 76); g.lineTo(x, 76 + L); g.stroke(); }
  // title
  g.textAlign = 'center'; g.fillStyle = '#3b2d7a';
  g.font = `bold 58px ${F}`; g.fillText('Measurement Lab', W / 2, 190);
  g.fillStyle = '#5a6b78'; g.font = `28px ${F}`; g.fillText('Certificate of practice', W / 2, 236);
  g.fillStyle = '#14232f'; g.font = `bold 54px ${F}`; g.fillText(name, W / 2, 318);
  g.fillStyle = '#5a6b78'; g.font = `26px ${F}`;
  const start = rounds[0].time, end = rounds[n - 1].time;
  g.fillText(`${fmtDate(end)} · ${fmtTime(start)} to ${fmtTime(end)}`, W / 2, 362);
  // table
  const cols = [110, 200, 860, 1040, 1200, 1340], y0 = 420;
  g.textAlign = 'left'; g.font = `bold 26px ${F}`; g.fillStyle = '#3b2d7a';
  ['#', 'Tool', 'Score', 'First try', 'Hints', 'Calculator'].forEach((h, i) => g.fillText(h, cols[i], y0));
  g.strokeStyle = '#5b4b9a'; g.lineWidth = 2; g.beginPath(); g.moveTo(100, y0 + 14); g.lineTo(W - 100, y0 + 14); g.stroke();
  g.font = `26px ${F}`;
  let tot = 0, totMax = 0, totFirst = 0, clean = all.length - hinted;
  rounds.forEach((r, i) => {
    const y = y0 + 14 + (i + 1) * rowH - 14;
    if (i % 2 === 0) { g.fillStyle = '#f3f0fc'; g.fillRect(100, y - 36, W - 200, rowH); }
    g.fillStyle = '#14232f';
    g.fillText(String(r.num), cols[0], y); g.fillText(fit(g, r.tool, cols[2] - cols[1] - 20), cols[1], y);
    g.font = `bold 26px ${F}`; g.fillText(`${pts(r.score)} / ${r.total}`, cols[2], y); g.font = `26px ${F}`;
    g.fillText(`${r.first} / ${r.total}`, cols[3], y);
    g.fillText(String(r.hints || 0), cols[4], y);
    g.fillText(r.calc ? 'Used' : '\u2014', cols[5], y);
    tot += r.score; totMax += r.total; totFirst += r.first;
  });
  const yS = y0 + 14 + n * rowH + 56;
  g.textAlign = 'center'; g.fillStyle = '#14232f'; g.font = `bold 30px ${F}`;
  g.fillText(`${n} round${n === 1 ? '' : 's'} shown · ${totMax} objects measured · total score ${pts(tot)} / ${totMax}`, W / 2, yS);
  // the student's choice about hint rounds, in its own coloured box so a teacher can see it
  const choice = incl ? `Rounds where hints were used: INCLUDED (${hinted} of ${all.length} round${all.length === 1 ? '' : 's'} used hints)`
    : `Rounds where hints were used: LEFT OUT by the student (${hinted} round${hinted === 1 ? '' : 's'} not shown)`;
  g.font = `bold 24px ${F}`; const cw = g.measureText(choice).width + 40;
  g.fillStyle = incl ? '#eef6ff' : '#fff4e5'; g.fillRect(W / 2 - cw / 2, yS + 18, cw, 40);
  g.strokeStyle = incl ? '#1f5fa8' : '#b45309'; g.lineWidth = 2; g.strokeRect(W / 2 - cw / 2, yS + 18, cw, 40);
  g.fillStyle = incl ? '#1f4f8a' : '#8a3d06'; g.fillText(choice, W / 2, yS + 46);
  g.fillStyle = '#5a6b78'; g.font = `22px ${F}`;
  g.fillText(`Rounds with no hints: ${clean} of ${all.length} this session  ·  Score: 1 point first try, ½ point second try, 0 with a hint or Show reading.`, W / 2, yS + 92);
  { const nc = rounds.filter(r => r.calc).length;   // calculator: allowed, just noted for the teacher
    g.fillText(nc ? `Calculator used in ${nc} of ${rounds.length} round${rounds.length === 1 ? '' : 's'} shown (marked "Used" above).` : 'No calculator used in the rounds shown.', W / 2, yS + 128); }
  g.fillText('rorywinters.github.io/measurement · Winters Innovative Solutions', W / 2, H - 70);
  // show + download
  c.toBlob(blob => {
    const url = URL.createObjectURL(blob), file = `Measurement-Lab-${name.replace(/[^\w-]+/g, '-')}-${localDay(end)}${incl ? '' : '-no-hint-rounds'}.png`;
    out.innerHTML = `<div class="row"><a class="dl" href="${url}" download="${esc(file)}"><button class="go" type="button">Download certificate</button></a>
      <span class="note">Then hand it in on Google Classroom: open the assignment, choose <b>Add or create</b> → <b>File</b>, and pick this picture.</span></div>
      <img alt="Certificate for ${esc(name)}" src="${url}">`;
  }, 'image/png');
}
function localDay(t) { const d = new Date(t), z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; }
function fit(g, t, w) { if (g.measureText(t).width <= w) return t; while (t.length > 3 && g.measureText(t + '…').width > w) t = t.slice(0, -1); return t + '…'; }

window.MLabSession = { roundDone, open: openDialog };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addTopButton); else addTopButton();
})();
