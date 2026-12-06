// MUSIC TRAINER - MY OWN SONGS - V2 (Script MS-1, Dec 5 2026; V2: each message is its own text piece so i18n.js can translate it whole)
// Rory: let people add songs from music books they have bought, kept to themselves and never shared.
// "Let's say that they had an AI analyze a piece of sheet music and put it in a CSV file, could the app handle that?" -> yes.
//
// How it works
//  - Songs are saved ONLY in this browser on this device (localStorage 'mt-mysongs'). Nothing is uploaded, and there is
//    no share button. (Canada's private-copy rule: own legal copy, not given away, private use only.)
//  - Ways in: paste or open a CSV (note,beats,lyric), or tap notes in on the piano (the tap-in editor writes the same CSV
//    rows), or type rows by hand (Advanced). A ready-made prompt can be copied for an AI that reads sheet music.
//  - Check shows every row it couldn't read (with the row number), draws the melody, and plays it back so it can be
//    compared with the book before saving.
//  - Saved songs join the song list with a ⭐ My song label and work in every mode, like the built-in songs.
// Load order: after /music/songs.js and before the trainer's own script (so saved songs are in the list from the start).
(function () {
  'use strict';
  const KEY = 'mt-mysongs', MAX = 200;
  const SB = window.SongBook;
  if (!SB) return;

  // ---------- storage ----------
  function load() { try { const a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a.filter(ok) : []; } catch (e) { return []; } }
  function store(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); return true; } catch (e) { return false; } }
  function ok(s) { try { return s && typeof s.s === 'string' && SB.parse(Object.assign({}, s)).length > 0; } catch (e) { return false; } }
  const clean = t => String(t == null ? '' : t).replace(/[<>&"`\\]/g, '').replace(/[\u0000-\u001f]/g, ' ').trim();
  const asSong = r => ({ g: 'mine', n: clean(r.n).slice(0, 80) || 'My song', by: '⭐ My song · saved on this device only', bpm: r.bpm, s: r.s, l: r.l || undefined, csv: r.csv, id: r.id });

  // put saved songs at the END of the shared song list, so the built-in songs keep their numbers
  function sync() {
    const L = SB.SONGS;
    for (let i = L.length - 1; i >= 0; i--) if (L[i].g === 'mine') L.splice(i, 1);
    load().forEach(r => L.push(asSong(r)));
  }
  sync();

  // ---------- CSV reading ----------
  const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function splitRow(line, sep) {   // handles "quoted, fields"
    const out = []; let cur = '', q = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (q) { if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
      else if (c === '"') q = true; else if (c === sep) { out.push(cur); cur = ''; } else cur += c;
    }
    out.push(cur); return out.map(x => x.trim());
  }
  function readNote(t) {
    t = t.replace(/♯/g, '#').replace(/♭/g, 'b').replace(/\s+/g, '');
    if (/^(r|rest|-)$/i.test(t)) return { rest: true };
    const m = t.match(/^([A-Ga-g])(#{1,2}|b{1,2}|x)?(-?\d)$/);
    if (!m) return null;
    const L = m[1].toUpperCase(), acc = m[2] || '', oct = +m[3];
    const sh = acc === '#' ? 1 : acc === '##' || acc === 'x' ? 2 : acc === 'b' ? -1 : acc === 'bb' ? -2 : 0;
    const midi = 12 * (oct + 1) + PC[L] + sh;
    // write it back in the song book's own spelling (one sharp or flat at most)
    const N = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
    const pc = ((midi % 12) + 12) % 12, o = Math.floor(midi / 12) - 1;
    return { midi, name: N[pc] + o, oct: o };
  }
  function readBeats(t) {
    t = t.replace(/\s+/g, '');
    let v = NaN, m;
    if ((m = t.match(/^(\d+)\/(\d+)$/))) v = +m[1] / +m[2];
    else if (/^\d*\.?\d+$/.test(t)) v = parseFloat(t);
    return v > 0.05 && v <= 16 ? Math.round(v * 1000) / 1000 : null;
  }
  // parse(text) -> {title, bpm, rows:[{row, note, beats, lyric}], errors:[{row, text, why}], warn:[]}
  function parse(text) {
    const lines = String(text || '').replace(/^﻿/, '').split(/\r?\n/);
    const first = lines.find(l => l.trim() && !/^\s*#/.test(l)) || '';
    const sep = first.includes('\t') ? '\t' : (!first.includes(',') && first.includes(';')) ? ';' : ',';
    const res = { title: '', bpm: 0, rows: [], errors: [], warn: [] };
    lines.forEach((raw, i) => {
      const row = i + 1, line = raw.trim();
      if (!line || line.startsWith('#') || /^```/.test(line)) return;
      const f = splitRow(line, sep), k = (f[0] || '').toLowerCase();
      if (k === 'title' || k === 'name') { res.title = clean(f.slice(1).join(' ')); return; }
      if (k === 'tempo' || k === 'bpm') { const b = parseFloat(f[1]); if (b >= 30 && b <= 240) res.bpm = Math.round(b); else res.errors.push({ row, text: line, why: 'tempo should be a number from 30 to 240' }); return; }
      if (k === 'note' || k === 'pitch') return;   // header row
      const n = readNote(f[0] || '');
      if (!n) { res.errors.push({ row, text: line, why: `"${clean(f[0])}" isn't a note. Use a letter, an optional # or b, then the octave (middle C = C4), or R for a rest` }); return; }
      const b = readBeats(f[1] || '');
      if (b == null) { res.errors.push({ row, text: line, why: `"${clean(f[1])}" isn't a length. Quarter = 1, half = 2, eighth = 0.5, dotted quarter = 1.5` }); return; }
      if (!n.rest && (n.oct < 1 || n.oct > 7)) { res.errors.push({ row, text: line, why: `octave ${n.oct} is outside what the app can play (1 to 7)` }); return; }
      res.rows.push({ row, note: n, beats: b, lyric: n.rest ? '' : clean(f.slice(2).join(sep === ',' ? ', ' : ' ')) });
    });
    const ns = res.rows.filter(r => !r.note.rest);
    if (ns.length) {
      const lo = Math.min(...ns.map(r => r.note.midi)), hi = Math.max(...ns.map(r => r.note.midi));
      if (hi - lo > 24) res.warn.push('This tune covers more than two octaves. Check for a note written in the wrong octave.');
      for (let i = 1; i < ns.length; i++) if (Math.abs(ns[i].note.midi - ns[i - 1].note.midi) > 12) { res.warn.push(`Row ${ns[i].row} jumps more than an octave from the note before it. That's often a wrong octave number.`); break; }
    }
    return res;
  }
  // rows -> the song book's own format
  function toSong(p, title, bpm) {
    const s = [], l = []; let anyLyric = false, last = '';
    p.rows.forEach(r => {
      s.push((r.note.rest ? 'R' : r.note.name) + ':' + r.beats);
      if (r.note.rest) return;
      let w = r.lyric.replace(/\s+/g, '‿');   // a lyric with a space ("to say") stays on one note
      if (w) anyLyric = true;
      if (!w) w = '_';                          // no word on this note: carry the last one on
      l.push(w); last = w;
    });
    return { n: title || p.title || 'My song', bpm: bpm || p.bpm || 100, s: s.join(' '), l: anyLyric ? l.join(' ') : '' };
  }
  function toCSV(song) {
    const out = ['title,' + song.n.replace(/,/g, ' '), 'tempo,' + song.bpm, 'note,beats,lyric'];
    const L = song.l ? song.l.trim().split(/\s+/) : []; let k = 0;
    song.s.trim().split(/\s+/).forEach(t => {
      const [nm, b] = t.split(':');
      if (nm === 'R') { out.push('R,' + b + ','); return; }
      let w = L[k++] || ''; if (w.includes(',') || w.includes('"')) w = '"' + w.replace(/"/g, '""') + '"';
      out.push(nm + ',' + b + ',' + w.replace(/‿/g, ' '));
    });
    return out.join('\n');
  }

  const AI_PROMPT = 'Read the melody (the top line only) of the sheet music in my photo and write it as CSV with exactly three columns: note,beats,lyric\n' +
    'Rules:\n' +
    '- First two lines: title,<song title> and tempo,<beats per minute> (use 100 if none is marked). Then the header line note,beats,lyric.\n' +
    '- One row per note or rest, in the order they are played. Follow repeats as written. Verse 1 words only.\n' +
    '- note: letter, then # or b if needed, then the octave number, with middle C = C4 (examples: C4, F#4, Bb3, E5). Apply the key signature and every accidental to each note. Use R for a rest.\n' +
    '- beats: quarter note = 1, half = 2, whole = 4, eighth = 0.5, sixteenth = 0.25, dotted quarter = 1.5, dotted half = 3, dotted eighth = 0.75, triplet eighth = 0.333. Tied notes: one row with the beats added together.\n' +
    '- lyric: the syllable sung on that note. End it with - if the word carries on to the next note (Jin-). Use _ when the same syllable is held over to another note. Leave it blank for rests.\n' +
    'Output only the CSV in one code block, with nothing else.';

  // ---------- sound (own tiny player, so it doesn't disturb the trainer) ----------
  let AC = null, playing = null;
  function ac() { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; }
  function tone(midi, t0, dur) {
    const a = ac(), o = a.createOscillator(), g = a.createGain();
    o.type = 'triangle'; o.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.25, t0 + 0.02);
    g.gain.setValueAtTime(0.25, t0 + Math.max(0.03, dur * 0.85)); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + dur + 0.02); return o;
  }

  // ---------- page ----------
  const $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CSS = `
#msOpenRow{margin:0 0 8px}
#msBox{position:fixed;inset:0;z-index:100000;background:rgba(5,15,10,.78);overflow:auto;padding:12px}
#msBox[hidden]{display:none}
#msIn{max-width:980px;margin:0 auto;background:var(--bg);border:2px solid var(--gold);border-radius:16px;padding:14px 16px 18px;position:relative}
#msIn h3{margin:4px 40px 6px 0;font-size:22px}
#msIn h4{margin:16px 0 6px;font-size:17px;color:var(--gold)}
#msIn .msX{position:absolute;top:10px;right:10px;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:var(--panel);color:var(--ink);font-size:20px;cursor:pointer}
#msIn .note{background:rgba(124,196,255,.12);border:1px solid var(--blue);border-radius:10px;padding:8px 12px;font-size:14px;margin:6px 0}
#msIn label{display:block;font-size:14px;color:var(--dim);margin:6px 0 2px}
#msIn input[type=text],#msIn input[type=number],#msIn textarea{width:100%;box-sizing:border-box;background:#0b1f16;color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:8px 10px;font:inherit}
#msIn textarea{min-height:170px;font-family:ui-monospace,Consolas,monospace;font-size:14px;line-height:1.4}
#msIn .msRow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}
#msIn .btn.blue{background:#1d4f7a;border-color:var(--blue)} #msIn .btn.green{background:#1f6b43;border-color:var(--green)}
#msIn .btn.purple{background:#4b2f73;border-color:#b48cff} #msIn .btn.orange{background:#7a4512;border-color:var(--orange)}
#msIn .btn.red{background:#7a1f22;border-color:var(--red)}
#msIn details{border:1px solid var(--line);border-radius:12px;padding:6px 12px;margin:10px 0;background:var(--panel)}
#msIn summary{cursor:pointer;font-weight:700;min-height:36px;display:flex;align-items:center}
#msProbs{margin:6px 0}#msProbs .bad{color:#ffb3b5}#msProbs .warn{color:var(--orange)}#msProbs .good{color:var(--green);font-weight:700}
#msProbs button{background:none;border:0;color:var(--blue);text-decoration:underline;cursor:pointer;font:inherit;padding:0}
#msRoll{width:100%;overflow-x:auto;background:#0b1f16;border:1px solid var(--line);border-radius:10px;margin:6px 0}
#msRoll canvas{display:block}
#msKeys{position:relative;height:150px;margin:6px 0;user-select:none;touch-action:manipulation}
#msKeys button{position:absolute;top:0;border:1px solid #333;cursor:pointer;padding:0 0 6px;display:flex;align-items:flex-end;justify-content:center;font-size:12px}
#msKeys .w{height:150px;background:#f7f3e8;color:#333;border-radius:0 0 6px 6px;z-index:1}
#msKeys .k{height:92px;background:#1a1a1a;color:#ddd;border-radius:0 0 4px 4px;z-index:2}
#msKeys button.hit{background:var(--gold)!important;color:#1b1400}
#msLen .seg button{min-width:52px}
#msMine li{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)}
#msMine li b{flex:1 1 180px}
@media (max-width:600px){#msKeys{height:120px}#msKeys .w{height:120px}#msKeys .k{height:74px}}
`;
  const HTML = `
<div id="msIn" role="dialog" aria-modal="true" aria-labelledby="msH">
 <button class="msX" id="msClose" aria-label="Close">✕</button>
 <h3 id="msH">➕ Add my own song</h3>
 <div class="note">🔒 <b>Your songs stay on this device.</b> They're saved in this browser only, never uploaded, and there's no way to share them, so a song from a music book you own stays your own private copy. Clearing the browser's data deletes them, so use <b>💾 Save a copy</b> to keep a backup file.</div>

 <label for="msTitle">Song name</label><input type="text" id="msTitle" maxlength="80" placeholder="e.g. My favourite carol">
 <div class="msRow"><label for="msBpm" style="margin:0">Tempo (beats per minute)</label><input type="number" id="msBpm" min="30" max="240" value="100" style="width:90px"></div>

 <h4>1. Put the notes in</h4>
 <p class="lead" style="font-size:14px;margin:0 0 4px">Paste a CSV (one row per note: <b>note, beats, lyric</b>), open a CSV file, or tap the notes in on the piano below. Both fill the same box.</p>
 <div class="msRow">
  <button class="btn blue" id="msFileB">📂 Open a CSV file</button><input type="file" id="msFile" accept=".csv,.txt,text/csv,text/plain" hidden>
  <button class="btn purple" id="msAiB">🤖 Copy the prompt for an AI</button>
  <button class="btn orange" id="msEx">📄 Show an example</button>
 </div>
 <details id="msAiD"><summary>🤖 Using an AI to read your sheet music</summary>
  <p style="font-size:14px">Take a clear photo of one song from your book. Give it to an AI (ChatGPT, Claude, Gemini…) with the prompt below, then paste its answer into the box. <b>AI can misread music</b>, so press <b>✔ Check</b> and <b>▶ Play it</b> and compare with the book before saving.</p>
  <textarea id="msAiT" readonly style="min-height:150px"></textarea>
 </details>
 <label for="msCsv">The notes (CSV)</label>
 <textarea id="msCsv" spellcheck="false" placeholder="note,beats,lyric&#10;E4,1,Jin-&#10;E4,1,gle&#10;E4,2,bells"></textarea>
 <details><summary>ℹ How to write a row</summary>
  <p style="font-size:14px;margin:4px 0"><b>note</b>: letter, then <b>#</b> or <b>b</b> if needed, then the octave number. Middle C is <b>C4</b> (so F#4, Bb3, E5). <b>R</b> is a rest.<br>
  <b>beats</b>: quarter = <b>1</b>, half = <b>2</b>, whole = <b>4</b>, eighth = <b>0.5</b>, sixteenth = <b>0.25</b>, dotted quarter = <b>1.5</b>, dotted half = <b>3</b>.<br>
  <b>lyric</b>: one syllable. End it with <b>-</b> when the word carries on (<b>Jin-</b>). Use <b>_</b> when the same syllable is held over another note. Leave it blank for rests or songs with no words.<br>
  Optional lines at the top: <b>title,My song</b> and <b>tempo,100</b>. A <b>note,beats,lyric</b> header line is fine too.</p>
 </details>

 <details id="msTapD" open><summary>🎹 Tap the notes in</summary>
  <p style="font-size:14px;margin:4px 0">Pick the length, type the word for the next note if it has one, then tap a key. Each tap adds one row to the box and plays the note.</p>
  <div class="msRow" id="msLen"><span class="lbl">Length</span><div class="seg" role="group" aria-label="Note length" id="msLenSeg">
   <button data-b="4" aria-pressed="false">Whole 4</button><button data-b="2" aria-pressed="false">Half 2</button><button data-b="1" aria-pressed="true">Quarter 1</button><button data-b="0.5" aria-pressed="false">Eighth ½</button><button data-b="0.25" aria-pressed="false">16th ¼</button></div>
   <button class="btn" id="msDot" aria-pressed="false">· Dotted (×1.5)</button></div>
  <div class="msRow"><label for="msWord" style="margin:0">Word for the next note</label><input type="text" id="msWord" maxlength="30" placeholder="e.g. Jin-" style="max-width:220px"></div>
  <div class="msRow"><button class="btn" id="msOctDn" aria-label="Lower octave">◀ Lower</button><b id="msOctT"></b><button class="btn" id="msOctUp" aria-label="Higher octave">Higher ▶</button></div>
  <div id="msKeys"></div>
  <div class="msRow"><button class="btn" id="msRest">𝄽 Add a rest</button><button class="btn orange" id="msUndo">↶ Undo last row</button><button class="btn red" id="msClear">🗑 Clear the box</button></div>
 </details>

 <h4>2. Check it against the book</h4>
 <div class="msRow"><button class="btn big" id="msCheck">✔ Check</button><button class="btn green" id="msPlay">▶ Play it</button></div>
 <div id="msProbs" aria-live="polite"></div>
 <div id="msRoll" hidden><canvas id="msCan" height="200"></canvas></div>

 <h4>3. Save</h4>
 <div class="msRow"><button class="btn big" id="msSave">💾 Save to my songs</button><span id="msSaveMsg" class="lead" style="margin:0"></span></div>

 <h4>⭐ My songs on this device</h4>
 <ul id="msMine" style="list-style:none;padding:0;margin:0"></ul>
</div>`;

  const EXAMPLE = 'title,Twinkle practice\ntempo,100\nnote,beats,lyric\nC4,1,Twin-\nC4,1,kle\nG4,1,twin-\nG4,1,kle\nA4,1,lit-\nA4,1,tle\nG4,2,star\nR,1,\nF4,1,How\nF4,1,I\nE4,1,won-\nE4,1,der\nD4,1,what\nD4,1,you\nC4,2,are';

  let oct = 4, editId = null, lastParse = null;
  function beatsNow() { const b = +((document.querySelector('#msLenSeg [aria-pressed=true]') || {}).dataset || {}).b || 1; return $('msDot').getAttribute('aria-pressed') === 'true' ? b * 1.5 : b; }
  function addRow(t) { const ta = $('msCsv'); let v = ta.value.replace(/\s+$/, ''); if (!v) v = 'note,beats,lyric'; ta.value = v + '\n' + t; ta.scrollTop = ta.scrollHeight; }

  function buildKeys() {
    const box = $('msKeys'), W = ['C', 'D', 'E', 'F', 'G', 'A', 'B'], BK = { C: 'C#', D: 'Eb', F: 'F#', G: 'G#', A: 'Bb' };
    const nW = 14, ww = 100 / nW; let h = '';
    for (let o = 0; o < 2; o++) W.forEach((L, i) => {
      const k = o * 7 + i, octv = oct + o;
      h += `<button type="button" class="w" data-n="${L}${octv}" style="left:${k * ww}%;width:${ww}%">${L}${octv}</button>`;
      if (BK[L]) h += `<button type="button" class="k" data-n="${BK[L]}${octv}" style="left:${(k + 1) * ww - ww * 0.3}%;width:${ww * 0.6}%" aria-label="${BK[L]}${octv}"></button>`;
    });
    box.innerHTML = h; $('msOctT').textContent = `C${oct} to B${oct + 1}`;
  }

  function draw(p) {
    const wrap = $('msRoll'), can = $('msCan');
    const rows = p.rows; if (!rows.length) { wrap.hidden = true; return; }
    wrap.hidden = false;
    const ns = rows.filter(r => !r.note.rest), lo = Math.min(...ns.map(r => r.note.midi)) - 2, hi = Math.max(...ns.map(r => r.note.midi)) + 2;
    const PX = 46, H = 200, top = 8, bot = 40, total = rows.reduce((a, r) => a + r.beats, 0);
    const cw = Math.max(wrap.clientWidth - 2, Math.ceil(total * PX) + 60);
    const dpr = window.devicePixelRatio || 1; can.width = cw * dpr; can.height = H * dpr; can.style.width = cw + 'px'; can.style.height = H + 'px';
    const g = can.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, cw, H);
    const y = m => top + (hi - m) / (hi - lo) * (H - top - bot);
    g.strokeStyle = 'rgba(255,255,255,.08)';
    for (let m = lo; m <= hi; m++) if (m % 12 === 0) { g.beginPath(); g.moveTo(0, y(m)); g.lineTo(cw, y(m)); g.stroke(); g.fillStyle = 'rgba(255,255,255,.35)'; g.font = '11px system-ui'; g.fillText('C' + (m / 12 - 1), 2, y(m) - 2); }
    let b = 0; can._hits = [];
    rows.forEach((r, i) => {
      const x = 30 + b * PX, w = Math.max(6, r.beats * PX - 3);
      if (!r.note.rest) {
        const yy = y(r.note.midi);
        g.fillStyle = i === draw.cur ? '#f2c14e' : '#7cc4ff'; g.fillRect(x, yy - 6, w, 12);
        g.fillStyle = '#0b1f16'; g.font = 'bold 10px system-ui'; if (w > 24) g.fillText(r.note.name, x + 3, yy + 4);
        if (r.lyric) { g.fillStyle = '#f4efe2'; g.font = '13px system-ui'; g.fillText(r.lyric, x, H - 22); }
      } else { g.fillStyle = 'rgba(255,255,255,.25)'; g.font = '13px system-ui'; g.fillText('𝄽', x + 2, H / 2); }
      g.fillStyle = 'rgba(255,255,255,.3)'; g.font = '10px system-ui'; g.fillText(window.MTL ? MTL.T('row ' + r.row) : 'row ' + r.row, x, H - 6);
      can._hits.push({ x, w, row: r.row }); b += r.beats;
    });
  }

  function showProbs(p) {
    const out = [];
    p.errors.forEach(e => out.push(`<div class="bad">❌ <button data-row="${e.row}">Row ${e.row}</button>: <span>${esc(e.why)}.</span> <small>(${esc(e.text)})</small></div>`));
    p.warn.forEach(w => out.push(`<div class="warn">⚠ ${esc(w)}</div>`));
    const n = p.rows.filter(r => !r.note.rest).length;
    if (!p.errors.length && n >= 2) out.push(`<div class="good">✔ ${n} notes read. Press ▶ Play it and follow along in your book.</div>`);
    if (n < 2) out.push(`<div class="bad">Add at least two notes.</div>`);
    if (p.errors.length) out.push(`<div class="warn">Rows with ❌ are left out until they're fixed. Tap a row number to jump to it in the box.</div>`);
    $('msProbs').innerHTML = out.join('');
  }

  function check() {
    const p = parse($('msCsv').value); lastParse = p;
    if (p.title && !$('msTitle').value.trim()) $('msTitle').value = p.title;
    if (p.bpm) $('msBpm').value = p.bpm;
    draw.cur = -1; draw(p); showProbs(p); return p;
  }

  function goRow(row) {   // select that line in the box
    const ta = $('msCsv'), lines = ta.value.split('\n'); let a = 0;
    for (let i = 0; i < row - 1 && i < lines.length; i++) a += lines[i].length + 1;
    ta.focus(); ta.setSelectionRange(a, a + (lines[row - 1] || '').length);
    const lh = parseFloat(getComputedStyle(ta).lineHeight) || 20; ta.scrollTop = Math.max(0, (row - 3) * lh);
  }

  function stop() { if (playing) { playing.oscs.forEach(o => { try { o.stop(); } catch (e) {} }); clearTimeout(playing.tm); playing = null; } $('msPlay').textContent = '▶ Play it'; draw.cur = -1; if (lastParse) draw(lastParse); }
  function play() {
    if (playing) { stop(); return; }
    const p = check(); if (!p.rows.length) return;
    const spb = 60 / (+$('msBpm').value || 100), a = ac(), t0 = a.currentTime + 0.15; let b = 0; const oscs = [], marks = [];
    p.rows.forEach((r, i) => { if (!r.note.rest) oscs.push(tone(r.note.midi, t0 + b * spb, Math.max(0.08, r.beats * spb * 0.95))); marks.push([b * spb, i]); b += r.beats; });
    playing = { oscs };
    $('msPlay').textContent = '■ Stop';
    const t00 = performance.now() + 150;
    const step = () => {
      if (!playing) return;
      const t = (performance.now() - t00) / 1000; let cur = -1; marks.forEach(([s, i]) => { if (t >= s) cur = i; });
      if (cur !== draw.cur) {
        draw.cur = cur; draw(p);
        const h = $('msCan')._hits[cur], wr = $('msRoll'); if (h && (h.x < wr.scrollLeft || h.x > wr.scrollLeft + wr.clientWidth - 60)) wr.scrollLeft = h.x - 40;
      }
      if (t > b * spb + 0.3) { stop(); return; }
      playing.tm = setTimeout(step, 60);
    };
    step();
  }

  function listMine() {
    const a = load();
    $('msMine').innerHTML = a.length ? a.map(r => `<li><b>${esc(r.n)}</b><button class="btn" data-ed="${r.id}">✏ Edit</button><button class="btn blue" data-dl="${r.id}">💾 Save a copy</button><button class="btn red" data-del="${r.id}">🗑 Delete</button></li>`).join('')
      : '<li class="lead">No songs yet.</li>';
  }

  function save() {
    const p = check();
    const n = p.rows.filter(r => !r.note.rest).length;
    if (n < 2) { $('msSaveMsg').textContent = 'Add at least two notes first.'; return; }
    if (p.errors.length) { $('msSaveMsg').textContent = `Fix the ${p.errors.length} row${p.errors.length > 1 ? 's' : ''} marked ❌ first.`; return; }
    const title = clean($('msTitle').value) || p.title || 'My song', bpm = Math.min(240, Math.max(30, Math.round(+$('msBpm').value || 100)));
    const song = toSong(p, title, bpm);
    const a = load();
    if (!editId && a.length >= MAX) { $('msSaveMsg').textContent = `This device already holds ${MAX} songs. Delete one first.`; return; }
    const rec = { id: editId || ('s' + Date.now().toString(36)), n: song.n, bpm: song.bpm, s: song.s, l: song.l, csv: $('msCsv').value.slice(0, 60000) };
    const i = a.findIndex(r => r.id === rec.id); if (i >= 0) a[i] = rec; else a.push(rec);
    if (!store(a)) { $('msSaveMsg').textContent = '⚠ This browser would not save it (private browsing, or storage full).'; return; }
    editId = rec.id; sync(); refreshList();
    $('msSaveMsg').innerHTML = `✔ Saved. <b>${esc(rec.n)}</b> is now in the song list with a ⭐.`;
    listMine();
  }

  function refreshList() { try { if (typeof window.buildLists === 'function') window.buildLists(); } catch (e) {} }

  function download(r) {
    const text = r.csv && parse(r.csv).rows.length ? r.csv : toCSV(asSong(r));
    const blob = new Blob([text], { type: 'text/csv' }), u = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = u; a.download = (r.n.replace(/[^\w\- ]+/g, '').trim() || 'my-song') + '.csv'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000);
  }

  function open(id) {
    $('msBox').hidden = false; document.body.style.overflow = 'hidden';
    if (id) {
      const r = load().find(x => x.id === id); if (r) { editId = id; $('msTitle').value = r.n; $('msBpm').value = r.bpm; $('msCsv').value = r.csv || toCSV(asSong(r)); check(); }
    }
    listMine(); setTimeout(() => $('msClose').focus(), 50);
  }
  function close() { stop(); $('msBox').hidden = true; document.body.style.overflow = ''; $('msOpen').focus(); }
  function reset() { editId = null; $('msTitle').value = ''; $('msBpm').value = 100; $('msCsv').value = ''; $('msProbs').innerHTML = ''; $('msRoll').hidden = true; $('msSaveMsg').textContent = ''; }

  function init() {
    if ($('msBox') || !$('songsHead')) return;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const row = document.createElement('div'); row.className = 'row songOnly'; row.id = 'msOpenRow';
    row.innerHTML = '<button class="btn" id="msOpen" style="background:#4b2f73;border-color:#b48cff">➕ Add my own song</button><span class="lead" style="margin:0;font-size:14px">From your own music book or a CSV. Stays on this device.</span>';
    $('songsHead').insertAdjacentElement('afterend', row);
    const box = document.createElement('div'); box.id = 'msBox'; box.hidden = true; box.innerHTML = HTML; document.body.appendChild(box);
    $('msAiT').value = AI_PROMPT; buildKeys();

    $('msOpen').onclick = () => { reset(); open(); };
    $('msClose').onclick = close;
    box.addEventListener('click', e => { if (e.target === box) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) close(); });
    $('msFileB').onclick = () => $('msFile').click();
    $('msFile').onchange = () => { const f = $('msFile').files[0]; if (!f) return; if (f.size > 500000) { $('msProbs').innerHTML = '<div class="bad">That file is too big for one song.</div>'; return; } const rd = new FileReader(); rd.onload = () => { $('msCsv').value = String(rd.result); if (!$('msTitle').value.trim()) $('msTitle').value = clean(f.name.replace(/\.[^.]+$/, '')); check(); }; rd.readAsText(f); $('msFile').value = ''; };
    $('msAiB').onclick = () => {
      $('msAiD').open = true; const t = $('msAiT');
      const done = okk => { $('msAiB').textContent = okk ? '✔ Copied: paste it into your AI' : '🤖 Select the prompt below and copy it'; setTimeout(() => $('msAiB').textContent = '🤖 Copy the prompt for an AI', 4000); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(AI_PROMPT).then(() => done(true), () => { t.select(); done(false); });
      else { t.select(); try { done(document.execCommand('copy')); } catch (e) { done(false); } }
    };
    $('msEx').onclick = () => { if ($('msCsv').value.trim() && !/Twinkle practice/.test($('msCsv').value)) { if ($('msEx').dataset.sure !== '1') { $('msEx').dataset.sure = '1'; $('msEx').textContent = '📄 Tap again: this replaces the box'; setTimeout(() => { $('msEx').dataset.sure = ''; $('msEx').textContent = '📄 Show an example'; }, 3500); return; } } $('msEx').dataset.sure = ''; $('msEx').textContent = '📄 Show an example'; $('msCsv').value = EXAMPLE; $('msTitle').value = ''; check(); };
    $('msLenSeg').onclick = e => { const b = e.target.closest('button[data-b]'); if (!b) return; document.querySelectorAll('#msLenSeg button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
    $('msDot').onclick = () => { const on = $('msDot').getAttribute('aria-pressed') !== 'true'; $('msDot').setAttribute('aria-pressed', on); $('msDot').classList.toggle('on', on); };
    $('msOctDn').onclick = () => { oct = Math.max(2, oct - 1); buildKeys(); };
    $('msOctUp').onclick = () => { oct = Math.min(5, oct + 1); buildKeys(); };
    $('msKeys').addEventListener('click', e => {
      const k = e.target.closest('button[data-n]'); if (!k) return;
      const n = readNote(k.dataset.n), b = beatsNow(); let w = clean($('msWord').value); if (w.includes(',')) w = '"' + w + '"';
      tone(n.midi, ac().currentTime + 0.01, Math.min(1.2, b * 0.6)); addRow(`${n.name},${b},${w}`); $('msWord').value = '';
      k.classList.add('hit'); setTimeout(() => k.classList.remove('hit'), 180); check();
    });
    $('msRest').onclick = () => { addRow(`R,${beatsNow()},`); check(); };
    $('msUndo').onclick = () => { const ta = $('msCsv'), L = ta.value.replace(/\s+$/, '').split('\n'); if (L.length && !/^note,/i.test(L[L.length - 1])) L.pop(); ta.value = L.join('\n'); check(); };
    $('msClear').onclick = () => { const b = $('msClear'); if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = '🗑 Tap again to clear'; setTimeout(() => { b.dataset.sure = ''; b.textContent = '🗑 Clear the box'; }, 3500); return; } b.dataset.sure = ''; b.textContent = '🗑 Clear the box'; $('msCsv').value = ''; check(); };
    $('msCheck').onclick = check;
    $('msPlay').onclick = play;
    $('msSave').onclick = save;
    $('msProbs').onclick = e => { const b = e.target.closest('button[data-row]'); if (b) goRow(+b.dataset.row); };
    $('msCan').addEventListener('click', e => { const r = $('msCan').getBoundingClientRect(), x = e.clientX - r.left, h = ($('msCan')._hits || []).find(h => x >= h.x && x <= h.x + h.w); if (h) goRow(h.row); });
    $('msMine').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.ed) { reset(); open(b.dataset.ed); $('msIn').scrollIntoView(); }
      else if (b.dataset.dl) { const r = load().find(x => x.id === b.dataset.dl); if (r) download(r); }
      else if (b.dataset.del) {
        if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = '🗑 Tap again to delete'; setTimeout(() => { if (b.isConnected) { b.dataset.sure = ''; b.textContent = '🗑 Delete'; } }, 3500); return; }
        store(load().filter(x => x.id !== b.dataset.del)); if (editId === b.dataset.del) editId = null; sync(); refreshList(); listMine();
      }
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.MySongs = { parse, toSong, toCSV, load, sync, AI_PROMPT };
})();
