// ==========================================================
//  MOTOCROSS - DEMO - V3 (Dec 8 2026: Short sized to a 9:16 centre column so OBS can crop a wide screen, QR only) - V1 (mx-42, Rory, Dec 7 2026)
//  "click the demo button and then you're going to be on and then I can just talk over it."
//  A self-playing demo for YouTube / OBS: a title card, a hard free ride on the 450,
//  then a quick look at every lesson (1-14), then an end card.
//  The autopilot (mx.js AUTO) rides. Lessons 10-14 are on other tracks, so the page
//  reloads between them (?track=...&demo=N) and a black title card covers the reload.
//  Stop any time: Esc, or the small STOP button that shows when the mouse moves.
// ==========================================================
const KEY = 'mx-demo', MKEY = 'mx-demo-mode';
const SITE_URL = 'https://rorywinters.github.io/driving/motocross/';
let SHORT_MODE = false; try { SHORT_MODE = sessionStorage.getItem(MKEY) === 'short'; } catch (e) { }
const T = (sec) => SHORT_MODE ? sec * 0.6 : sec;   // the Short is quicker
const LOAD_MS_LONG = 1700, LOAD_MS_SHORT = 1100;
const loadMs = () => SHORT_MODE ? LOAD_MS_SHORT : LOAD_MS_LONG;                       // black title card between parts

// track, lesson, bike, seconds on screen, sim seconds skipped before showing (to get to the action)
const PARTS = [
  { kind: 'intro' },
  { kind: 'free', track: 'main' },
  { track: 'main', id: 'ride', bike: '250', secs: 11, pre: 0, startup: true },
  { track: 'main', id: 'weave', bike: '250', secs: 9, pre: 4 },
  { track: 'main', id: 'circle', bike: '250', secs: 9, pre: 4, gauge: true },
  { track: 'main', id: 'berm', bike: '250', secs: 10, pre: 3.5 },
  { track: 'main', id: 'flat', bike: '250', secs: 10, pre: 3 },
  { track: 'main', id: 'whoops', bike: '250', secs: 10, pre: 1 },
  { track: 'main', id: 'jump', bike: '250', secs: 9, pre: 8.5 },
  { track: 'main', id: 'clear', bike: '450', secs: 9, pre: 7, jb: 1.45 },
  { track: 'main', id: 'lap', bike: '450', secs: 11, pre: 2.4, bo: 1.3, jb: 1.45 },
  { track: 'jumps', id: 'line', bike: '450', secs: 12, pre: 2, bo: 1.3, jb: 1.45 },
  { track: 'oval', id: 'oval', bike: '450', secs: 11, pre: 3 },
  { track: 'whoops', id: 'whoopline', bike: '250', secs: 10, pre: 3 },
  { track: 'rollers', id: 'rollerline', bike: '250', secs: 10, pre: 3 },
  { track: 'berms', id: 'bermoval', bike: '450', secs: 11, pre: 3 },
  { kind: 'end' },
];
const TOTAL_LESSONS = 14;

const $ = (id) => document.getElementById(id);
const wait = (ms) => new Promise(r => setTimeout(r, ms));
let stopped = false, running = false;

// ---------- look ----------
const css = document.createElement('style');
css.textContent = `
body.mxDemo #top, body.mxDemo #tip, body.mxDemo #minus, body.mxDemo #warn, body.mxDemo #goal, body.mxDemo #keyGuide,
body.mxDemo #touch, body.mxDemo #ssHint, body.mxDemo #site-version, body.mxDemo #site-credits, body.mxDemo #site-credits-foot,
body.mxDemo #wisMarkRow, body.mxDemo #wisMark, body.mxDemo #rrNewBuild, body.mxDemo #rwT, body.mxDemo #siteNewVer,
body.mxDemo #simShareBtn, body.mxDemo #simIntro, body.mxDemo #pdHint, body.mxDemo #pdZero, body.mxDemo #pdTurnBtn, body.mxDemo #pdNote,
body.mxDemo #tiltIndMx, body.mxDemo #buildTag, body.mxDemoFree #lim, body.mxDemo .card, body.mxDemo #rotate, body.mxDemo #lapChip, body.mxDemo #setPanel { display: none !important; }
body.mxDemo .ssPulse { animation: none !important; outline: none !important; box-shadow: none !important; }
#dmBanner { position: fixed; left: 0; right: 0; top: 0; z-index: 60; display: none; align-items: center; gap: 14px; padding: 8px 18px;
  background: linear-gradient(90deg, rgba(20,12,40,.92), rgba(40,24,80,.82) 60%, rgba(20,12,40,0)); color: #fff;
  font: 800 22px/1.1 system-ui, Arial, sans-serif; letter-spacing: .5px; pointer-events: none; }
#dmBanner img { width: 44px; height: 44px; border-radius: 8px; }
#dmBanner small { display: block; font: 700 14px/1.2 system-ui, Arial, sans-serif; color: #ffd400; letter-spacing: 2px; }
body.mxDemo #dmBanner { display: flex; }
#dmCap { position: fixed; left: 24px; bottom: 26px; z-index: 60; max-width: min(640px, calc(100vw - 48px)); display: none;
  background: rgba(20,12,40,.88); border-left: 6px solid #ffd400; border-radius: 6px; padding: 10px 16px; color: #fff;
  font: 800 24px/1.15 system-ui, Arial, sans-serif; pointer-events: none; transition: opacity .4s, transform .4s; }
#dmCap small { display: block; font: 700 14px/1.3 system-ui, Arial, sans-serif; color: #ffd400; letter-spacing: 2px; margin-bottom: 3px; }
#dmCap span { display: block; font: 600 16px/1.3 system-ui, Arial, sans-serif; color: #e3dcf7; margin-top: 4px; }
#dmCap.hide { opacity: 0; transform: translateX(-20px); }
body.mxDemo #dmCap { display: block; }
#dmCard { position: fixed; inset: 0; z-index: 70; display: none; flex-direction: column; align-items: center; justify-content: center; gap: 12px;
  background: radial-gradient(circle at 50% 40%, #2a1858, #0b0716 70%); color: #fff; text-align: center; padding: 24px;
  font: 800 54px/1.05 system-ui, Arial, sans-serif; transition: opacity .5s; }
#dmCard.on { display: flex; }
#dmCard.fade { opacity: 0; }
#dmCard img { width: 120px; height: 120px; border-radius: 18px; }
#dmCard .k { font-size: 20px; letter-spacing: 5px; color: #ffd400; }
#dmCard .s { font: 600 24px/1.3 system-ui, Arial, sans-serif; color: #e3dcf7; max-width: 900px; }
#dmCard .u { font: 700 20px/1.3 system-ui, Arial, sans-serif; color: #9fd0ff; }
#dmStop { position: fixed; right: 12px; top: 64px; z-index: 80; display: none; padding: 6px 12px; border-radius: 8px; border: 2px solid #fff;
  background: rgba(200,30,30,.85); color: #fff; font: 800 14px system-ui, Arial, sans-serif; cursor: pointer; }
#dmStop.show { display: block; }
#dmCard .qr { background: #fff; padding: 10px; border-radius: 12px; line-height: 0; }
#dmCard .qr svg { display: block; }
#dmShare { padding: 12px 22px; border-radius: 12px; border: 3px solid #fff; background: #2060ff; color: #fff; font: 900 22px system-ui, Arial, sans-serif; cursor: pointer; }
#dmBot { display: none; }
/* ---- SHORT (vertical 9:16): banner band on top, the riding in the middle, QR band at the bottom ----
   V2 (Dec 8 2026): sizes use --u (1% of a 9:16 frame's width), so a wide window no longer makes the text huge. */
body.mxShort { --u: min(1vw, 0.5625vh); --fw: min(100vw, 56.25vh); --fx: calc((100vw - var(--fw)) / 2); }
/* V3: in a wide window (OBS cropping a 9:16 slice out of a full screen), keep every overlay inside the centre 9:16 column */
body.mxShort #dmBanner, body.mxShort.mxDemo #dmBot { left: var(--fx) !important; right: var(--fx) !important; }
body.mxShort #dmCard .s { max-width: calc(var(--fw) - 32px); }
body.mxShort #dmBanner { height: 15vh; flex-direction: column; justify-content: center; text-align: center; gap: 6px; padding: 0 12px;
  background: linear-gradient(#140c28, #281850); font-size: calc(4.6 * var(--u)); }
body.mxShort #dmBanner img { width: 7vh; height: 7vh; }
body.mxShort #dmBanner small { font-size: calc(2.6 * var(--u)); }
body.mxShort #dmCap { left: 50%; bottom: auto; top: calc(15vh + 12px); transform: translateX(-50%); width: calc(var(--fw) - 32px); max-width: none; text-align: center;
  border-left: 0; border-top: 5px solid #ffd400; font-size: calc(4.6 * var(--u)); }
body.mxShort #dmCap.hide { transform: translate(-50%, -12px); }
body.mxShort #dmCap small { font-size: calc(2.8 * var(--u)); } body.mxShort #dmCap span { font-size: calc(3.2 * var(--u)); }
body.mxShort.mxDemo #dmBot { display: flex; position: fixed; left: 0; right: 0; bottom: 0; height: 12vh; z-index: 60; align-items: center; justify-content: center; gap: calc(4 * var(--u));
  background: linear-gradient(#281850, #140c28); color: #fff; font: 800 calc(4.2 * var(--u))/1.15 system-ui, Arial, sans-serif; pointer-events: none; padding: 0 16px; }
#dmBot .qr { background: #fff; padding: 1vh; border-radius: 10px; line-height: 0; }
#dmBot small { display: block; font: 700 calc(3 * var(--u))/1.3 system-ui, Arial, sans-serif; color: #9fd0ff; margin-top: 4px; }
body.mxShort #hud { bottom: calc(12vh + 10px) !important; }
body.mxShort #dmCard { font-size: calc(8 * var(--u)); } body.mxShort #dmCard .k { font-size: calc(3.4 * var(--u)); } body.mxShort #dmCard .s { font-size: calc(4.2 * var(--u)); } body.mxShort #dmCard .u { font-size: calc(3.4 * var(--u)); }
body.mxShort #dmCard img { width: calc(22 * var(--u)); height: calc(22 * var(--u)); }
#dmBtnTopS { background: #ff6a00 !important; color: #fff !important; border-color: #ff6a00 !important; font-weight: 900; }
#dmBtnTop { background: #ffd400 !important; color: #1a1030 !important; border-color: #ffd400 !important; font-weight: 900; }
`;
document.head.append(css);

const LOGO = '/assets/wis-logo-256.png';
const banner = document.createElement('div'); banner.id = 'dmBanner';
banner.innerHTML = `<img src="${LOGO}" alt=""><div>WINTERS INNOVATIVE SOLUTIONS<small>MOTOCROSS SIMULATOR</small></div>`;
const cap = document.createElement('div'); cap.id = 'dmCap'; cap.className = 'hide';
const card = document.createElement('div'); card.id = 'dmCard';
const bot = document.createElement('div'); bot.id = 'dmBot';
const stopB = document.createElement('button'); stopB.id = 'dmStop'; stopB.type = 'button'; stopB.textContent = '■ STOP DEMO';
document.body.append(banner, cap, card, bot, stopB);

// QR code (the site's own copy of qrcode-generator, MIT: /assets/qrcode/qrcode.js)
function qrSvg(px) {
  if (!window.qrcode) return '';
  const q = window.qrcode(0, 'M'); q.addData(SITE_URL); q.make();
  const n = q.getModuleCount(), c = px / n; let d = '';
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) d += `M${(k * c).toFixed(2)} ${(r * c).toFixed(2)}h${c.toFixed(2)}v${c.toFixed(2)}h-${c.toFixed(2)}z`;
  return `<div class="qr"><svg width="${px}" height="${px}" viewBox="0 0 ${px} ${px}" shape-rendering="crispEdges"><path d="${d}" fill="#000"/></svg></div>`;
}
// V2 (Rory, Dec 8 2026): just the QR code, no "Scan to ride it" words: everyone knows what a QR code is for.
function fillBot() { const h = Math.round(innerHeight * 0.09); bot.innerHTML = qrSvg(h); }
(function loadQr() { if (window.qrcode) return; const sc = document.createElement('script'); sc.src = '/assets/qrcode/qrcode.js'; document.head.append(sc); })();
function share() {
  const b = $('simShareBtn');
  if (b) { b.style.setProperty('display', 'block', 'important'); b.click(); return; }
  if (navigator.share) navigator.share({ title: 'Motocross Simulator', url: SITE_URL }).catch(() => { });
  else { try { navigator.clipboard.writeText(SITE_URL); } catch (e) { } }
}

function showCard(html) { const pre = $('dmPre'); if (pre) pre.remove(); card.innerHTML = html; card.classList.remove('fade'); card.classList.add('on'); }
async function hideCard() { card.classList.add('fade'); await wait(500); card.classList.remove('on', 'fade'); }
function caption(kicker, title, sub) { cap.innerHTML = `<small>${kicker}</small>${title}${sub ? '<span>' + sub + '</span>' : ''}`; cap.classList.remove('hide'); }
function noCaption() { cap.classList.add('hide'); }
const lessonCard = (n, name, short) => `<div class="k">LESSON ${n} OF ${TOTAL_LESSONS}</div><div>${name}</div><div class="s">${short}</div>`;

// ---------- helpers on the sim ----------
const MX = () => window.MX;
function setBike(b) { const m = MX(); if (m.SET.bike !== b) { m.SET.bike = b; m.applyBike(); } }
function setBoost(p) { const A = MX().AUTO; A.boost = p.bo || 0; A.jumpBoost = p.jb || 0; }
function lessonInfo(id) { const el = document.querySelector('#lessonSel option[value="' + id + '"]'); return el ? el.textContent : id; }
// Seconds of real time, but stop early if the demo is stopped or the lesson ends (keeps the done card away)
async function ride(secs) {
  const t0 = performance.now();
  while (!stopped && performance.now() - t0 < secs * 1000) {
    const m = MX(); if (m.L.done) { m.L.done = false; }
    if (!$('doneCard').hidden) $('doneCard').hidden = true;
    await wait(100);
  }
}

// ---------- the parts ----------
async function intro() {
  showCard(`<img src="${LOGO}" alt=""><div class="k">WINTERS INNOVATIVE SOLUTIONS</div><div>MOTOCROSS SIMULATOR</div>
    <div class="s">Learn to ride a dirt bike by leaning: 14 lessons, from starting the engine to clearing a tabletop</div>`);
  // put a bike on the track behind the card so the free ride starts moving
  await wait(SHORT_MODE ? 2800 : 4200);
}
async function freeRide() {
  const m = MX();
  document.body.classList.add('mxDemoFree');
  setBike('450'); m.SET.diff = 'rider'; m.setCam('chase');
  m.start('free'); m.auto(true); setBoost({ bo: 1.8, jb: 1.45 });
  m.advance(4);                                       // already rolling when the card lifts
  if (card.classList.contains('on')) await hideCard();
  caption('FREE RIDE · 450 cc', 'Ride the whole track', 'Berms, flat turns, rollers, whoops and the tabletop');
  await ride(T(14)); if (stopped) return;
  noCaption(); await ride(1);
  m.setCam('rider'); caption('RIDER VIEW', 'See it through the helmet', 'Press C to switch views');
  await ride(T(9)); if (stopped) return;
  m.setCam('chase'); noCaption(); await ride(1);
  m.vocab(true); caption('VOCAB', 'Learn the names of the parts', 'Press B to label the bike and the track');
  await ride(T(8)); m.vocab(false); if (stopped) return;
  caption('PHONE, KEYBOARD OR GAME CONTROLLER', 'Ride it your way', 'Tilt your phone to lean, or plug in an Xbox or PlayStation controller');
  await ride(T(8)); noCaption();
  document.body.classList.remove('mxDemoFree');
}
async function lesson(p, i) {
  const m = MX();
  const label = lessonInfo(p.id);                      // e.g. "4. Berms: carry speed"
  const mm = label.match(/^\s*(\d+)[.)]?\s*(.*)$/); const n = mm ? mm[1] : String(i); const name = mm ? mm[2] : label;
  const short = (p.short || SHORT[p.id] || '');
  showCard(lessonCard(n, name, short));
  setBike(p.bike || '250'); m.SET.diff = 'learner'; m.SET.mode = 'practice'; m.setCam('chase');
  m.SET.gauge = p.gauge ? 'on' : 'off';
  m.start(p.id);
  if (p.startup) {                                     // Lesson 1: show the start-up slowly (kill switch, START)
    m.auto(false); await wait(loadMs()); await hideCard();
    caption('LESSON ' + n + ' OF ' + TOTAL_LESSONS, name, 'Kill switch to RUN, then START');
    await wait(1200); m.toggleKill(); await wait(1300); m.startEngine(); await wait(600);
    m.auto(true); setBoost(p);
    await ride(T(p.secs) - 3); noCaption(); return;
  }
  m.auto(true); setBoost(p);
  if (p.pre) m.advance(p.pre);
  await wait(loadMs()); if (stopped) return;
  await hideCard();
  caption('LESSON ' + n + ' OF ' + TOTAL_LESSONS, name, short);
  await ride(T(p.secs)); noCaption();
}
async function end() {
  MX().auto(false);
  showCard(`<img src="${LOGO}" alt=""><div class="k">WINTERS INNOVATIVE SOLUTIONS</div><div>MOTOCROSS SIMULATOR</div>
    <div class="s">Free in your browser: computer, phone or tablet</div>${qrSvg(SHORT_MODE ? 300 : 220)}<div class="u">rorywinters.github.io/driving/motocross</div>
    <div class="row"><button type="button" id="dmShare">📤 SHARE THIS SIMULATOR</button></div>
    <div class="k" style="margin-top:10px">GOOD LUCK, HAVE FUN</div>`);
  const sh = $('dmShare'); if (sh) sh.onclick = share;
  setTimeout(() => { if (!stopped && card.classList.contains('on')) share(); }, 2500);   // Rory, Dec 7 2026: the share panel comes up by itself at the end
  try { sessionStorage.removeItem(KEY); } catch (e) { }
}
const SHORT = {};

// ---------- run ----------
function trackNow() { return MX().TRACK || 'main'; }
async function run(from, mode) {
  if (running && !stopped) return;
  while (running) await wait(50);                       // a stopped run is still winding down: let it finish first
  running = true; stopped = false;
  try { await runParts(from, mode); } finally { running = false; }
}
async function runParts(from, mode) {
  if (mode) { SHORT_MODE = mode === 'short'; try { sessionStorage.setItem(MKEY, mode); } catch (e) { } }
  document.body.classList.toggle('mxShort', SHORT_MODE);
  document.body.classList.add('mxDemo');
  if (SHORT_MODE) { fillBot(); addEventListener('resize', fillBot); }
  try { MX().startAudio(); } catch (e) { }
  MX().setTut(false);
  for (let i = from; i < PARTS.length && !stopped; i++) {
    const p = PARTS[i];
    try { sessionStorage.setItem(KEY, String(i)); } catch (e) { }
    if (p.track && p.track !== trackNow()) {           // another track: reload the page on it, behind a black card
      const next = p.kind === 'free' ? '' : lessonInfo(p.id);
      showCard(p.id ? (() => { const mm = next.match(/^\s*(\d+)[.)]?\s*(.*)$/); return lessonCard(mm ? mm[1] : '', mm ? mm[2] : next, SHORT[p.id] || ''); })() : '');
      const u = new URLSearchParams(); if (p.track !== 'main') u.set('track', p.track); u.set('demo', String(i));
      location.search = u.toString(); return;
    }
    if (p.kind === 'intro') await intro();
    else if (p.kind === 'free') await freeRide();
    else if (p.kind === 'end') { await end(); break; }
    else await lesson(p, i - 1);
  }
}
function stop() {
  stopped = true;
  try { sessionStorage.removeItem(KEY); } catch (e) { }
  const m = MX(); m.auto(false); m.AUTO.boost = 0; m.AUTO.jumpBoost = 0; m.vocab(false);
  document.body.classList.remove('mxDemo', 'mxDemoFree', 'mxShort'); card.classList.remove('on'); noCaption(); stopB.classList.remove('show');
  const u = new URLSearchParams(location.search); if (u.has('demo')) { u.delete('demo'); history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : '')); }
  $('startCard').hidden = false;
}
addEventListener('keydown', (e) => { if (e.code === 'Escape' && document.body.classList.contains('mxDemo')) { e.stopImmediatePropagation(); stop(); } }, true);
stopB.onclick = stop;
let mvT = 0;
addEventListener('mousemove', () => { if (!document.body.classList.contains('mxDemo')) return; stopB.classList.add('show'); clearTimeout(mvT); mvT = setTimeout(() => stopB.classList.remove('show'), 2000); });

// ---------- DEMO buttons ----------
function addButtons() {
  const top = $('top'), full = $('fullBtn');
  if (top && !$('dmBtnTop')) { const b = document.createElement('button'); b.id = 'dmBtnTop'; b.type = 'button'; b.textContent = '▶ DEMO'; b.title = 'Self-playing demo for videos (Esc stops it)'; b.onclick = () => run(0, 'long'); top.insertBefore(b, full || null);
    const bs = document.createElement('button'); bs.id = 'dmBtnTopS'; bs.type = 'button'; bs.textContent = '▶ SHORT'; bs.title = 'Vertical demo for YouTube Shorts: make the window tall and narrow first (Esc stops it)'; bs.onclick = () => run(0, 'short'); top.insertBefore(bs, full || null); }
  for (const [boxSel, id] of [['#startCard .box', 'dmBtnStart'], ['#tutCard .box', 'dmBtnTut']]) {
    const box = document.querySelector(boxSel); if (!box || $(id)) continue;
    const row = document.createElement('div'); row.className = 'row'; row.style.justifyContent = 'center';
    const b = document.createElement('button'); b.id = id; b.type = 'button'; b.textContent = '▶ DEMO (plays by itself, for videos)'; b.onclick = () => run(0, 'long');
    const bs = document.createElement('button'); bs.id = id + 'S'; bs.type = 'button'; bs.textContent = '▶ SHORT DEMO (vertical, for YouTube Shorts)'; bs.onclick = () => run(0, 'short');
    row.append(b, bs); box.append(row);
  }
}

// wait for mx.js
(function boot() {
  if (!window.MX || !document.querySelector('#lessonSel option')) { setTimeout(boot, 50); return; }
  addButtons();
  // lesson "short" lines from the lesson menu buttons (mx.js shows them there)
  for (const b of document.querySelectorAll('#lessonBtns button')) { const id = b.dataset.id || b.value; const sm = b.querySelector('small'); if (id && sm) SHORT[id] = sm.textContent; }
  const q = new URLSearchParams(location.search);
  let resume = null; try { resume = sessionStorage.getItem(KEY); } catch (e) { }
  if (q.has('demo') && resume !== null) run(+q.get('demo'));
  else if (q.has('demo')) { const pre = $('dmPre'); if (pre) pre.remove(); const u = new URLSearchParams(location.search); u.delete('demo'); history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : '')); }
})();
window.MXDEMO = { run, stop, PARTS };
