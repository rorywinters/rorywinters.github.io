// Script MT-FB-1 — Music Trainer end-of-song feedback, note stats and My songs (Dec 5, 2026)
// Rory, Dec 5 2026: in Simple view the end of a song shows the score as a percent and "You hit 41 out of 50 notes",
// one line that turns into a celebration when you hit a note you usually miss, one row of buttons
// (Whole down, Half down, Sing again, Half up, Whole up; the key change is saved for that song),
// Back to my key / Original key, Next song (named) and Choose a song, and a closed "More details"
// drop-down with a green/yellow/red bar for every note you have sung (hits out of tries and percent)
// and the notes you hit and miss most often. "My songs" lists every song's best, last and today's best.
// Uses the main page's S, $, nm, tgt, SONGS, shiftKey, octMove, start, openSong, nextSong, nextLabel,
// showList, sumOpen, sumClose, getRange, getHist, LV (all defined in index.html before this file).
// The main page keeps its code inside a { } block, so it hands its block values over: MTFeedback({S,$,nm,tgt,SONGS}).
window.MTFeedback = function (M) {
  const { S, $, nm, tgt, SONGS } = M;
  const FB = {};
  const NK = () => 'mt-notes|' + S.inst;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function load() { try { return JSON.parse(localStorage.getItem(NK())) || {} } catch (e) { return {} } }
  const tricky = x => x && x.t >= 4 && x.h / x.t < 0.5;   // tried at least 4 times, hit less than half

  // Record this run's notes (by sung pitch) and return a tricky note that was hit this time, if any.
  FB.rec = function () {
    const st = load(), cel = [], seen = {};
    S.notes.forEach(n => {
      const k = nm(tgt(n)), x = st[k] || { h: 0, t: 0 }, hit = n.res == 1;
      if (hit && tricky(x) && !seen[k]) { cel.push({ k, r: x.h / x.t }); seen[k] = 1 }
      x.t++; if (hit) x.h++; st[k] = x;
    });
    try { localStorage.setItem(NK(), JSON.stringify(st)) } catch (e) { }
    cel.sort((a, b) => a.r - b.r);
    return cel.length ? cel[0].k : null;
  };

  const mid = () => { const m = S.notes.map(n => n.m); return (Math.min(...m) + Math.max(...m)) / 2 };
  function keyNow() {
    const k = S.shift - (S.fitShift || 0), o = S.octUser;
    const t = k + 12 * o; if (!t) return 'in your key';
    const a = Math.abs(t), orig = S.shift == 0 && (S.fitShift || 0) != 0;
    return `${a} half step${a > 1 ? 's' : ''} ${t > 0 ? 'higher' : 'lower'}${orig ? ' (the original key)' : ''}`;
  }
  function toMyKey() {
    while (S.octUser) { const u = S.octUser; octMove(-Math.sign(u)); if (S.octUser == u) break }
    let g = 30; while (S.shift != (S.fitShift || 0) && g--) shiftKey(Math.sign((S.fitShift || 0) - S.shift));
  }
  function toOriginal() {
    let g = 30; while (S.shift != 0 && g--) shiftKey(-Math.sign(S.shift));
    const R = getRange(); if (!R) return;
    let best = 0, bd = 1e9;   // same key as written, in the octave nearest your middle note
    for (let u = -2; u <= 2; u++) { const d = Math.abs(mid() + S.octAuto + 12 * u - R.mid); if (d < bd) { bd = d; best = u } }
    while (S.octUser != best) { const u = S.octUser; octMove(Math.sign(best - u)); if (S.octUser == u) break }
  }
  const go = f => () => { f(); sumClose(); start() };

  function barsHTML() {
    const st = load(), ks = Object.keys(st).filter(k => st[k].t > 0);
    if (!ks.length) return '<p class="fbDim">Sing a few songs and your notes will show here.</p>';
    const mi = k => { const m = /^([A-G]#?)(-?\d+)$/.exec(k); return m ? 'C C#D D#E F F#G G#A A#B '.indexOf(m[1].padEnd(2)) / 2 + 12 * (+m[2] + 1) : 0 };
    ks.sort((a, b) => mi(b) - mi(a));
    const pc = k => Math.round(100 * st[k].h / st[k].t);
    const enough = ks.filter(k => st[k].t >= 3);
    const top = enough.slice().sort((a, b) => pc(b) - pc(a) || st[b].t - st[a].t).slice(0, 3);
    const low = enough.slice().sort((a, b) => pc(a) - pc(b) || st[b].t - st[a].t).filter(k => pc(k) < 75).slice(0, 3);
    const col = v => v >= 75 ? '#5fd38d' : v >= 50 ? '#f2c14e' : '#e0464b';
    return `<div class="fbTwo"><div class="fbHit"><small>Hit most often</small><br>${top.join(', ') || '…'}</div>` +
      `<div class="fbMiss"><small>Missed most often</small><br>${low.join(', ') || 'None yet 🎉'}</div></div>` +
      ks.map(k => { const v = pc(k); return `<div class="fbBar"><span class="fbN">${k}</span><span class="fbT"><i style="width:${v}%;background:${col(v)}"></i></span><span class="fbV">${st[k].h} out of ${st[k].t} · ${v}%</span></div>` }).join('') +
      '<p class="fbDim">Green: strong. Yellow: getting there. Red: tricky. Built up over all your songs.</p>';
  }

  // The Simple view end-of-song window.
  FB.show = function (o) {
    const { pct, h, N, brk, celeb } = o;
    const last = o.last; let line;
    if (celeb) line = `<div class="fbLine fbCel">🎉 You hit <b>${celeb}</b> cleanly. You're getting comfortable with that note.</div>`;
    else {
      let t;
      if (!last) t = 'First time singing this one. Nice start!';
      else { const lh = last.h != null && last.n == N ? last.h : Math.round(last.p * N / 100), d = h - lh;
        t = d > 0 ? `${d} more note${d > 1 ? 's' : ''} than last time. Keep it up!` : d < 0 ? `${-d} fewer note${d < -1 ? 's' : ''} than last time. Have another go.` : 'Same as last time.' }
      line = `<div class="fbLine">${t}</div>`;
    }
    const moved = S.shift != (S.fitShift || 0) || S.octUser != 0, isOrig = S.shift == 0 && (S.fitShift || 0) != 0;
    $('summary').innerHTML = `<button class="sX" id="sClose" aria-label="Close">✕</button><h3>🎵 ${esc(SONGS[S.song].n)}</h3>${brk || ''}` +
      `<div class="fbScore"><b>${pct}%</b><span>You hit ${h} out of ${N} notes</span></div>${line}` +
      `<p class="fbCap">Sing again <span>· ${keyNow()}</span></p>` +
      `<div class="fbRow"><button class="fbSm fbW" id="fbW-">Whole<br>down</button><button class="fbSm fbH" id="fbH-">Half<br>down</button>` +
      `<button class="fbGo" id="sAgain">▶ Sing again</button><button class="fbSm fbH" id="fbH+">Half<br>up</button><button class="fbSm fbW" id="fbW+">Whole<br>up</button></div>` +
      `<p class="fbLinks">${moved ? '<a href="#" id="fbMine">Back to my key</a>' : ''}${moved && !isOrig && (S.fitShift || 0) ? ' · ' : ''}${!isOrig && (S.fitShift || 0) ? '<a href="#" id="fbOrig">Original key</a>' : ''}</p>` +
      `<div class="fbRow2"><button class="btn" id="sNext">${esc(nextLabel())}</button><button class="btn" id="sPick">☰ Choose a song</button></div>` +
      `<details class="fbMore"><summary>📊 More details</summary>${barsHTML()}<p style="text-align:center;margin:10px 0 2px"><button class="btn" id="fbMy">🏆 My songs</button></p></details>`;
    sumOpen();
    $('sClose').onclick = sumClose; $('sAgain').onclick = go(() => { });
    [['fbW-', -2], ['fbH-', -1], ['fbH+', 1], ['fbW+', 2]].forEach(([id, d]) => $(id).onclick = go(() => { for (let i = 0; i < Math.abs(d); i++) shiftKey(Math.sign(d)) }));
    if ($('fbMine')) $('fbMine').onclick = e => { e.preventDefault(); go(toMyKey)() };
    if ($('fbOrig')) $('fbOrig').onclick = e => { e.preventDefault(); go(toOriginal)() };
    $('sNext').onclick = () => { sumClose(); openSong(nextSong()) };
    $('sPick').onclick = () => { sumClose(); showList() };
    $('fbMy').onclick = () => { sumClose(); FB.mySongs() };
  };

  // My songs: best, last, today's best and times sung for every song with this voice or instrument.
  FB.mySongs = function () {
    const pre = 'ct-hist|' + S.inst + '|', by = {}, day = new Date().toDateString();
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i); if (!k || k.indexOf(pre) != 0) continue;
      const name = k.slice(pre.length).split('|')[0]; let h = []; try { h = JSON.parse(localStorage.getItem(k)) || [] } catch (e) { }
      const b = by[name] = by[name] || { r: [] }; b.r = b.r.concat(h);
    }
    const rows = Object.keys(by).map(n => { const r = by[n].r.sort((a, b) => a.t - b.t), ps = r.map(x => x.p), td = r.filter(x => new Date(x.t).toDateString() == day).map(x => x.p);
      return { n, best: Math.max(...ps), last: ps.at(-1), today: td.length ? Math.max(...td) : null, times: ps.length, t: r.at(-1).t } }).sort((a, b) => b.t - a.t);
    const cell = v => v == null ? '–' : v + '%';
    $('summary').innerHTML = `<button class="sX" id="sClose" aria-label="Close">✕</button><h3>🏆 My songs</h3>` +
      (rows.length ? `<table class="fbTab"><tr><th>Song</th><th>Best</th><th>Last</th><th>Today's best</th><th>Times</th></tr>` +
        rows.map(r => `<tr><td><a href="#" data-n="${esc(r.n)}">${esc(r.n)}</a></td><td><b>${cell(r.best)}</b></td><td>${cell(r.last)}</td><td>${cell(r.today)}</td><td>${r.times}</td></tr>`).join('') + '</table>' +
        '<p class="fbDim">Kept on this device. Tap a song to sing it.</p>'
        : '<p class="fbDim">No songs yet. Sing one and it shows up here.</p>') +
      `<div class="fbRow2"><button class="btn" id="sPick">☰ Choose a song</button></div>`;
    sumOpen();
    $('sClose').onclick = sumClose; $('sPick').onclick = () => { sumClose(); showList() };
    $('summary').querySelectorAll('a[data-n]').forEach(a => a.onclick = e => { e.preventDefault(); const i = SONGS.findIndex(s => s.n == a.dataset.n); sumClose(); if (i >= 0) openSong(i) });
  };

  // A My songs button above the song list.
  function addListButton() {
    const L = $('songLists'); if (!L || $('fbMyList')) return;
    const p = document.createElement('p'); p.style.cssText = 'text-align:center;margin:8px 0';
    p.innerHTML = '<button class="btn" id="fbMyList" style="background:#c9962b;border-color:#fff3c4;color:#1b1400;font-weight:700">🏆 My songs</button>';
    L.parentNode.insertBefore(p, L); $('fbMyList').onclick = FB.mySongs;
  }
  addListButton();
  return FB;
};
