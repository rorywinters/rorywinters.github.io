// MUSIC TRAINER - MY OWN SONGS - V3 (Script MS-1, Dec 6 2026; V3: 'Add a song' card at the BOTTOM of the song list (shows in Simple view too),
//   four ways in: Tap it on the piano / Play or sing it into the mic (guitar too) / From a sound file (MP3) / From sheet music (CSV, AI);
//   length buttons under the keys, computer keys A-K play the piano, tap a note bar to fix its length or pitch;
//   V3: 📲 Send to my other device: the song packed into a link + QR code (no server), with a share notice;
//   V2: each message is its own text piece so i18n.js can translate it whole)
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

  // ---------- V3: note detector (YIN), used by the MP3 import and the mic ----------
  // returns a MIDI number (with fraction) or null when there's no clear single note
  function yin(x, off, W, sr, fmin, fmax) {
    const tMax = Math.min(Math.floor(sr / fmin), x.length - off - W - 1), tMin = Math.max(2, Math.floor(sr / fmax));
    if (tMax <= tMin) return null;
    const d = new Float32Array(tMax + 1); let run = 0, best = -1;
    for (let t = 1; t <= tMax; t++) {
      let sum = 0; for (let j = 0; j < W; j++) { const v = x[off + j] - x[off + j + t]; sum += v * v; }
      run += sum; d[t] = run ? sum * t / run : 1;
      if (t >= tMin && best < 0 && d[t] < 0.15) { while (t + 1 <= tMax) { let s2 = 0; for (let j = 0; j < W; j++) { const v = x[off + j] - x[off + j + t + 1]; s2 += v * v; } run += s2; const nx = run ? s2 * (t + 1) / run : 1; if (nx < d[t]) { t++; d[t] = nx; } else break; } best = t; break; }
    }
    if (best < 0) return null;
    const a = d[best - 1] || d[best], b = d[best], c = best + 1 <= tMax && d[best + 1] ? d[best + 1] : b;
    const den = a - 2 * b + c, tt = den ? best + 0.5 * (a - c) / den : best;
    const f = sr / tt; if (!(f > fmin && f < fmax)) return null;
    return 69 + 12 * Math.log2(f / 440);
  }
  const rms = (x, off, W) => { let s = 0; for (let j = 0; j < W; j++) s += x[off + j] * x[off + j]; return Math.sqrt(s / W); };
  const N12 = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  const mName = m => N12[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
  const q = (v, step) => Math.max(step, Math.round(v / step) * step);

  // sound file -> CSV rows. opts: {start, len, bpm, onProg}
  async function fileToRows(file, opts) {
    const buf = await file.arrayBuffer();
    const dec = await new Promise((res, rej) => { try { const pr = ac().decodeAudioData(buf, res, rej); if (pr && pr.then) pr.then(res, rej); } catch (e) { rej(e); } });
    const SR = 11025, st = Math.max(0, Math.min(opts.start || 0, dec.duration - 1)), len = Math.min(opts.len || 60, 180, dec.duration - st);
    const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const oc = new OC(1, Math.ceil(len * SR), SR), src = oc.createBufferSource(); src.buffer = dec;
    const lp = oc.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
    src.connect(lp).connect(oc.destination); src.start(0, st, len);
    const x = (await oc.startRendering()).getChannelData(0);
    const W = 512, HOP = 220, FMIN = 38, FMAX = 2400, PAD = Math.ceil(SR / FMIN) + 2;
    const nF = Math.max(0, Math.floor((x.length - W - PAD) / HOP)), loud = new Float32Array(nF); let peak = 0;
    for (let i = 0; i < nF; i++) { loud[i] = rms(x, i * HOP, W); if (loud[i] > peak) peak = loud[i]; }
    const gate = Math.max(0.004, peak * 0.1), pm = new Array(nF).fill(null); let nLoud = 0, nVoiced = 0;
    for (let i = 0; i < nF; i++) {
      if (loud[i] >= gate) { nLoud++; const m = yin(x, i * HOP, W, SR, FMIN, FMAX); if (m != null) { pm[i] = m; nVoiced++; } }
      if (i % 200 === 0) { opts.onProg && opts.onProg(i / nF); await new Promise(r => setTimeout(r, 0)); }
    }
    // smooth (median of 5), round to the nearest note, then group into runs
    const r = pm.map((v, i) => { if (v == null) return null; const w = []; for (let k = i - 2; k <= i + 2; k++) if (pm[k] != null) w.push(pm[k]); w.sort((a, b) => a - b); return Math.round(w[w.length >> 1]); });
    let runs = []; r.forEach(v => { const L = runs[runs.length - 1]; if (L && L.m === v) L.n++; else runs.push({ m: v, n: 1 }); });
    const MINF = 4;   // 80 ms: shorter blips join the note before them
    for (let pass = 0; pass < 2; pass++) {
      const out = []; runs.forEach(u => { const L = out[out.length - 1]; if (L && (u.n < MINF || L.m === u.m)) L.n += u.n; else out.push(u); }); runs = out;
    }
    const spb = 60 / (opts.bpm || 100), fs = HOP / SR, rows = [];
    while (runs.length && runs[0].m == null) runs.shift();
    while (runs.length && runs[runs.length - 1].m == null) runs.pop();
    runs.forEach(u => {
      const beats = u.n * fs / spb;
      if (u.m == null) { if (beats >= 0.5) rows.push('R,' + q(beats, 0.5) + ','); else if (rows.length) { const p = rows[rows.length - 1].split(','); p[1] = q(+p[1] + beats, 0.25); rows[rows.length - 1] = p.join(','); } return; }
      if (u.m < 24 || u.m > 107) return;
      rows.push(mName(u.m) + ',' + q(beats, 0.25) + ',');
    });
    return { rows: rows.slice(0, 800), cut: rows.length > 800, mixed: nLoud > 20 && nVoiced / nLoud < 0.45, secs: len };
  }

  // ---------- V3: play or sing it in (microphone, guitar too) ----------
  const MIC = { on: false };
  async function micStart(onNote, onLevel) {
    const a = ac();
    MIC.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    MIC.src = a.createMediaStreamSource(MIC.stream); MIC.an = a.createAnalyser(); MIC.an.fftSize = 4096; MIC.src.connect(MIC.an);
    const raw = new Float32Array(MIC.an.fftSize), dsF = Math.max(1, Math.round(a.sampleRate / 12000)), SR = a.sampleRate / dsF;
    const x = new Float32Array(Math.floor(raw.length / dsF));
    let cand = null, candN = 0, cur = null, curPeak = 0, low = 1, quiet = 0;
    MIC.on = true;
    MIC.tm = setInterval(() => {
      MIC.an.getFloatTimeDomainData(raw);
      for (let i = 0; i < x.length; i++) { let s = 0; for (let k = 0; k < dsF; k++) s += raw[i * dsF + k]; x[i] = s / dsF; }
      const W = 512, lv = rms(x, x.length - W - Math.ceil(SR / 38) - 2, W); onLevel && onLevel(lv);
      if (lv < 0.008) { if (++quiet > 3) { cur = null; cand = null; } low = Math.min(low, lv); return; }
      quiet = 0;
      const mm = yin(x, x.length - W - Math.ceil(SR / 38) - 2, W, SR, 38, 2400);
      if (mm == null) return;
      const m = Math.round(mm);
      const replucked = cur === m && lv > Math.max(low * 2.2, curPeak * 0.6) && low < curPeak * 0.45;   // same note picked again
      if (m !== cand) { cand = m; candN = 1; } else candN++;
      if (candN >= 3 && (m !== cur || replucked)) { cur = m; curPeak = lv; low = lv; if (m >= 24 && m <= 107) onNote(m); }
      else if (m === cur) { curPeak = Math.max(curPeak, lv); low = Math.min(low, lv); }
    }, 30);
  }
  function micStop() { MIC.on = false; clearInterval(MIC.tm); try { MIC.src && MIC.src.disconnect(); } catch (e) {} if (MIC.stream) MIC.stream.getTracks().forEach(t => t.stop()); MIC.stream = null; }

  // ---------- V3: send a song to my other device (Rory: "communicating your saved songs between your phone and your computer") ----------
  // The song travels inside the link itself (#addsong=...), so nothing is stored on any server.
  const b64u = u8 => { let t = ''; u8.forEach(c => t += String.fromCharCode(c)); return btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64u = t => { t = t.replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; const b = atob(t), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
  async function pipe(u8, S) { const st = new Blob([u8]).stream().pipeThrough(S); return new Uint8Array(await new Response(st).arrayBuffer()); }
  async function packSong(r) {
    const raw = new TextEncoder().encode(JSON.stringify({ n: r.n, bpm: r.bpm, csv: r.csv || toCSV(asSong(r)) }));
    if (window.CompressionStream) { try { return 'z' + b64u(await pipe(raw, new CompressionStream('deflate-raw'))); } catch (e) {} }
    return 'p' + b64u(raw);
  }
  async function unpackSong(t) {
    let u = unb64u(t.slice(1));
    if (t[0] === 'z') u = await pipe(u, new DecompressionStream('deflate-raw'));
    const o = JSON.parse(new TextDecoder().decode(u));
    return { n: clean(o.n).slice(0, 80), bpm: Math.min(240, Math.max(30, +o.bpm || 100)), csv: String(o.csv || '').slice(0, 60000) };
  }
  const sendURL = code => location.origin + '/music/trainer/#addsong=' + code;
  function loadQR() {
    if (window.qrcode) return Promise.resolve(window.qrcode);
    return new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = '/assets/qrcode/qrcode.js'; sc.onload = () => window.qrcode ? res(window.qrcode) : rej(); sc.onerror = rej; document.head.appendChild(sc); });
  }
  async function showSend(r) {
    const box = $('msSend'); box.hidden = false;
    $('msSendT').textContent = `📲 Send "${r.n}" to my other device`;
    $('msQR').innerHTML = ''; $('msSendMsg').textContent = '';
    const url = sendURL(await packSong(r)); $('msSendCopy').dataset.url = url;
    if (url.length > 2900) { $('msQR').innerHTML = '<p class="lead">This song is too long for a QR code. Use 🔗 Copy the link, or 💾 Save a copy and open the file on the other device.</p>'; }
    else { try { const qr = await loadQR(), qq = qr(0, 'L'); qq.addData(url); qq.make(); $('msQR').innerHTML = qq.createSvgTag({ cellSize: 4, margin: 3, scalable: true }); } catch (e) { $('msQR').innerHTML = '<p class="lead">The QR code could not be made. Use 🔗 Copy the link instead.</p>'; } }
    box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  // arriving from a send link: open the song ready to check and save
  async function receive() {
    const m = location.hash.match(/addsong=([A-Za-z0-9_-]+)/); if (!m) return;
    try {
      const r = await unpackSong(m[1]);
      history.replaceState(null, '', location.pathname + location.search);
      reset(); open(null, 'csv'); $('msTitle').value = r.n; $('msBpm').value = r.bpm; $('msCsv').value = r.csv; check();
      $('msSaveMsg').innerHTML = '📲 <b>A song was sent to this device.</b> Press ▶ Play it to check it, then 💾 Save to my songs.';
      $('msSave').scrollIntoView({ block: 'center' });
    } catch (e) { /* a broken link just opens the trainer as normal */ }
  }

  // ---------- page ----------
  const $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CSS = `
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
#msIn .msWays{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin:6px 0 10px}
#msIn .msWays button{min-height:52px;border-radius:12px;border:2px solid var(--line);background:var(--panel);color:var(--ink);font:inherit;font-size:16px;font-weight:700;cursor:pointer}
#msIn .msWays button[aria-pressed=true]{border-color:var(--gold);background:#3a2f12}
#msIn .msWarn{background:rgba(255,160,60,.13);border:1px solid var(--orange);border-radius:10px;padding:8px 12px;font-size:14px;margin:6px 0}
#msIn .msLv{display:inline-block;width:120px;height:12px;border:1px solid var(--line);border-radius:6px;overflow:hidden;background:#0b1f16}
#msIn .msLv i{display:block;height:100%;width:0;background:var(--green)}
#msIn .msBig{font-size:26px;color:var(--gold);min-width:60px}
#msIn kbd{background:#0b1f16;border:1px solid var(--line);border-radius:4px;padding:0 4px;font-size:13px}
#msSend{background:rgba(124,196,255,.10);border:2px solid var(--blue);border-radius:12px;padding:8px 12px;margin:10px 0}
#msQR svg{width:240px;height:240px;background:#fff;border-radius:8px;display:block;margin:6px 0}
#msEdit{background:rgba(242,193,78,.12);border:2px solid var(--gold);border-radius:12px;padding:8px 12px;margin:8px 0}
#msCard{margin:18px 0 8px;padding:12px 14px;border:2px dashed #b48cff;border-radius:14px;background:rgba(75,47,115,.25)}
#msCard h3{margin:0 0 4px;font-size:20px}
#msCard .msWays{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin:8px 0 4px}
#msCard .msWays button{min-height:52px;border-radius:12px;border:2px solid #b48cff;background:#4b2f73;color:#fff;font:inherit;font-size:16px;font-weight:700;cursor:pointer}
@media (max-width:600px){#msKeys{height:120px}#msKeys .w{height:120px}#msKeys .k{height:74px}}
`;
  const HTML = `
<div id="msIn" role="dialog" aria-modal="true" aria-labelledby="msH">
 <button class="msX" id="msClose" aria-label="Close">✕</button>
 <h3 id="msH">➕ Add a song</h3>
 <div class="note">🔒 <b>Your songs stay on this device.</b> They're saved in this browser only, never uploaded, and there's no way to share them. Clearing the browser's data deletes them, so use <b>💾 Save a copy</b> to keep a backup file.</div>
 <div class="msWarn">⚖ <b>Keep copies to yourself.</b> A song copied from a book or recording you own is for your own private use only. <b>Don't give the song or its backup file to anyone else</b>, even a friend who wants to practise it, unless the song is public domain (very old, like the built-in carols) or you wrote it yourself. Sharing someone else's song can break copyright law.</div>

 <label for="msTitle">Song name</label><input type="text" id="msTitle" maxlength="80" placeholder="e.g. My favourite carol">
 <div class="msRow"><label for="msBpm" style="margin:0">Tempo (beats per minute)</label><input type="number" id="msBpm" min="30" max="240" value="100" style="width:90px"></div>

 <h4>1. Put the notes in</h4>
 <div class="msWays" role="group" aria-label="How to put the notes in">
  <button data-way="tap" aria-pressed="true">🎹 Tap it on the piano</button>
  <button data-way="mic" aria-pressed="false">🎸 Play or sing it in</button>
  <button data-way="file" aria-pressed="false">🎧 From a sound file (MP3)</button>
  <button data-way="csv" aria-pressed="false">📄 From sheet music</button>
 </div>

 <div class="msWay" data-way="tap">
  <p class="lead" style="font-size:14px;margin:4px 0">Pick the length under the keys, then tap a key. Each tap adds one note and plays it. On a computer, the keys <kbd>A S D F G H J K</kbd> play the white notes and <kbd>W E T Y U</kbd> the black ones.</p>
  <div class="msRow"><label for="msWord" style="margin:0">Word for the next note</label><input type="text" id="msWord" maxlength="30" placeholder="e.g. Jin-" style="max-width:220px"></div>
 </div>

 <div class="msWay" data-way="mic" hidden>
  <p class="lead" style="font-size:14px;margin:4px 0">Play one note at a time on your guitar, keyboard or any instrument, or sing or whistle it. Each new note you play is written down. <b>Play slowly and let each note ring.</b> The lengths start as the one picked under the keys; fix them afterwards by tapping a note bar.</p>
  <div class="msWarn">⚠ <b>One note at a time.</b> Chords, strumming and background noise confuse it. A quiet room works best.</div>
  <div class="msWarn">⚠ <b>Bass guitar and very low notes:</b> phone, tablet and laptop microphones hear low notes poorly, so the device's microphone may miss notes or write them an octave too high. A plug-in microphone, or playing the notes an octave higher, helps. Always check with <b>▶ Play it</b>.</div>
  <div class="msRow"><button class="btn big" id="msMicB">🎤 Start listening</button><span id="msMicLv" class="msLv"><i></i></span><b id="msMicNote" class="msBig"></b></div>
 </div>

 <div class="msWay" data-way="file" hidden>
  <div class="msWarn">⚠ <b>Works best on one clear voice or instrument</b>: you singing, humming or whistling, or one solo instrument with no backing music. <b>A full song</b> (a band, drums, several singers) <b>usually comes out as a jumble of wrong notes</b>. The app can't pull one melody out of a whole mix. Note lengths are a best guess too, so always press <b>▶ Play it</b> and fix notes before saving. Use recordings you made or have the right to use. The file is read on this device and never uploaded.</div>
  <p class="lead" style="font-size:14px;margin:4px 0">Set the tempo above first if you know it (the note lengths are worked out from it).</p>
  <div class="msRow"><label for="msFrom" style="margin:0">Start at (seconds)</label><input type="number" id="msFrom" min="0" value="0" style="width:80px"><label for="msLong" style="margin:0">How long (seconds, up to 180)</label><input type="number" id="msLong" min="2" max="180" value="60" style="width:80px"></div>
  <div class="msRow"><button class="btn big blue" id="msAudB">📂 Pick a sound file</button><input type="file" id="msAud" accept="audio/*,.mp3,.wav,.m4a,.ogg" hidden><span id="msAudMsg" class="lead" style="margin:0"></span></div>
 </div>

 <div class="msWay" data-way="csv" hidden>
  <p class="lead" style="font-size:14px;margin:0 0 4px">Paste a CSV (one row per note: <b>note, beats, lyric</b>), open a CSV file, or have an AI read a photo of the music.</p>
  <div class="msRow">
   <button class="btn blue" id="msFileB">📂 Open a CSV file</button><input type="file" id="msFile" accept=".csv,.txt,text/csv,text/plain" hidden>
   <button class="btn purple" id="msAiB">🤖 Copy the prompt for an AI</button>
   <button class="btn orange" id="msEx">📄 Show an example</button>
  </div>
  <details id="msAiD"><summary>🤖 Using an AI to read your sheet music</summary>
   <p style="font-size:14px">Take a clear photo of one song from your book. Give it to an AI (ChatGPT, Claude, Gemini…) with the prompt below, then paste its answer into the box. <b>AI can misread music</b>, so press <b>✔ Check</b> and <b>▶ Play it</b> and compare with the book before saving.</p>
   <textarea id="msAiT" readonly style="min-height:150px"></textarea>
  </details>
 </div>

 <div id="msPiano">
  <div class="msRow"><button class="btn" id="msOctDn" aria-label="Lower octave">◀ Lower</button><b id="msOctT"></b><button class="btn" id="msOctUp" aria-label="Higher octave">Higher ▶</button></div>
  <div id="msKeys"></div>
  <div class="msRow" id="msLen"><span class="lbl" id="msLenL">Length</span><div class="seg" role="group" aria-label="Note length" id="msLenSeg">
   <button data-b="4" aria-pressed="false">Whole (4)</button><button data-b="2" aria-pressed="false">Half (2)</button><button data-b="1" aria-pressed="true">♩ Quarter (1)</button><button data-b="0.5" aria-pressed="false">♪ Eighth (½)</button><button data-b="0.25" aria-pressed="false">16th (¼)</button></div>
   <button class="btn" id="msDot" aria-pressed="false">· Dotted (×1.5)</button></div>
  <div class="msRow"><button class="btn" id="msRest">𝄽 Add a rest</button><button class="btn orange" id="msUndo">↶ Undo last note</button><button class="btn red" id="msClear">🗑 Clear all</button></div>
 </div>

 <div id="msEdit" hidden>
  <b id="msEditT"></b>
  <div class="msRow"><button class="btn" id="msPrev">◀ Note before</button><button class="btn" id="msNext">Note after ▶</button><button class="btn" id="msDn">▼ Lower</button><button class="btn" id="msUp">▲ Higher</button><button class="btn red" id="msDel">🗑 Remove this note</button><button class="btn green" id="msDone">✔ Done fixing</button></div>
 </div>
 <div id="msRoll" hidden><canvas id="msCan" height="200"></canvas></div>
 <p class="lead" id="msRollTip" style="font-size:13px;margin:0" hidden>✏ Wrong length or wrong note? Tap its bar to fix it.</p>

 <details id="msRowsD"><summary>📄 The notes as text (CSV)</summary>
  <textarea id="msCsv" spellcheck="false" placeholder="note,beats,lyric&#10;E4,1,Jin-&#10;E4,1,gle&#10;E4,2,bells"></textarea>
  <p style="font-size:14px;margin:4px 0"><b>note</b>: letter, then <b>#</b> or <b>b</b> if needed, then the octave number. Middle C is <b>C4</b> (so F#4, Bb3, E5). <b>R</b> is a rest.<br>
  <b>beats</b>: quarter = <b>1</b>, half = <b>2</b>, whole = <b>4</b>, eighth = <b>0.5</b>, sixteenth = <b>0.25</b>, dotted quarter = <b>1.5</b>, dotted half = <b>3</b>.<br>
  <b>lyric</b>: one syllable. End it with <b>-</b> when the word carries on (<b>Jin-</b>). Use <b>_</b> when the same syllable is held over another note. Leave it blank for rests or songs with no words.<br>
  Optional lines at the top: <b>title,My song</b> and <b>tempo,100</b>.</p>
 </details>

 <h4>2. Check it</h4>
 <div class="msRow"><button class="btn big" id="msCheck">✔ Check</button><button class="btn green" id="msPlay">▶ Play it</button></div>
 <div id="msProbs" aria-live="polite"></div>

 <h4>3. Save</h4>
 <div class="msRow"><button class="btn big" id="msSave">💾 Save to my songs</button><span id="msSaveMsg" class="lead" style="margin:0"></span></div>

 <h4>⭐ My songs on this device</h4>
 <ul id="msMine" style="list-style:none;padding:0;margin:0"></ul>
 <div id="msSend" hidden>
  <b id="msSendT"></b>
  <div class="msWarn">⚖ <b>Only share songs you wrote or that are in the public domain.</b> This is for moving your own copy between your own phone, tablet and computer. Sending someone else's song to another person can break copyright law, even if you own the book.</div>
  <p class="lead" style="font-size:14px;margin:4px 0">Scan this with the camera on your other device, or copy the link and open it there. The song travels inside the link itself; it isn't stored anywhere online.</p>
  <div id="msQR"></div>
  <div class="msRow"><button class="btn blue" id="msSendCopy">🔗 Copy the link</button><button class="btn" id="msSendX">✕ Close</button><span id="msSendMsg" class="lead" style="margin:0"></span></div>
 </div>
</div>`;

  const EXAMPLE = 'title,Twinkle practice\ntempo,100\nnote,beats,lyric\nC4,1,Twin-\nC4,1,kle\nG4,1,twin-\nG4,1,kle\nA4,1,lit-\nA4,1,tle\nG4,2,star\nR,1,\nF4,1,How\nF4,1,I\nE4,1,won-\nE4,1,der\nD4,1,what\nD4,1,you\nC4,2,are';

  let oct = 4, editId = null, lastParse = null;
  function beatsNow() { const b = +((document.querySelector('#msLenSeg [aria-pressed=true]') || {}).dataset || {}).b || 1; return $('msDot').getAttribute('aria-pressed') === 'true' ? b * 1.5 : b; }
  function addRow(t) { const ta = $('msCsv'); let v = ta.value.replace(/\s+$/, ''); if (!v) v = 'note,beats,lyric'; ta.value = v + '\n' + t; ta.scrollTop = ta.scrollHeight; }

  // ---------- V3: fix one note (Rory: "a backup button in case ... it was a full note, but it was supposed to be a quarter note") ----------
  let sel = null;   // the line number (row) being fixed
  const LENS = { 4: 'whole', 2: 'half', 1: 'quarter', 0.5: 'eighth', 0.25: 'sixteenth', 6: 'dotted whole', 3: 'dotted half', 1.5: 'dotted quarter', 0.75: 'dotted eighth', 0.375: 'dotted sixteenth' };
  const lines = () => $('msCsv').value.split('\n');
  function setLine(row, f) {   // f: [note, beats, lyric...]
    const L = lines(); let w = f.slice(2).join(', ');
    if (w.includes(',') || w.includes('"')) w = '"' + w.replace(/"/g, '""') + '"';
    L[row - 1] = f[0] + ',' + f[1] + ',' + w; $('msCsv').value = L.join('\n');
  }
  const fieldsOf = row => splitRow(lines()[row - 1] || '', ',');
  function select(row) {
    sel = row; const p = check(); const r = p.rows.find(x => x.row === row);
    if (!r) { unselect(); return; }
    $('msEdit').hidden = false; $('msLenL').textContent = 'Change its length';
    const nm = r.note.rest ? 'a rest' : r.note.name, ln = LENS[r.beats] || r.beats + ' beats';
    $('msEditT').textContent = `✏ Fixing note ${p.rows.indexOf(r) + 1}: ${nm}, ${ln}. Tap a length to change it, or tap a key to change the note.`;
    const base = [4, 2, 1, 0.5, 0.25].find(b => b === r.beats) || [4, 2, 1, 0.5, 0.25].find(b => b * 1.5 === r.beats);
    document.querySelectorAll('#msLenSeg button').forEach(x => x.setAttribute('aria-pressed', +x.dataset.b === base));
    $('msDot').setAttribute('aria-pressed', !!base && base * 1.5 === r.beats);
    const h = ($('msCan')._hits || []).find(h => h.row === row), wr = $('msRoll'); if (h && (h.x < wr.scrollLeft || h.x > wr.scrollLeft + wr.clientWidth - 60)) wr.scrollLeft = h.x - 40;
  }
  function unselect() { sel = null; $('msEdit').hidden = true; $('msLenL').textContent = 'Length'; if (lastParse) draw(lastParse); }
  function selLen() { if (sel == null) return; const f = fieldsOf(sel); f[1] = String(beatsNow()); setLine(sel, f); select(sel); }
  function selPitch(n) { if (sel == null) return; const f = fieldsOf(sel); f[0] = n.name; setLine(sel, f); tone(n.midi, ac().currentTime + 0.01, 0.4); select(sel); }
  function selMove(d) { if (sel == null || !lastParse) return; const R = lastParse.rows, i = R.findIndex(r => r.row === sel), j = i + d; if (R[j]) select(R[j].row); }
  function selStep(d) { if (sel == null) return; const n = readNote(fieldsOf(sel)[0] || ''); if (!n || n.rest) return; const m = n.midi + d; if (m < 24 || m > 107) return; selPitch({ midi: m, name: mName(m) }); }
  function selDel() { if (sel == null) return; const R = (lastParse || { rows: [] }).rows, i = R.findIndex(r => r.row === sel), L = lines(); L.splice(sel - 1, 1); $('msCsv').value = L.join('\n'); const p = check(); const nx = p.rows[Math.min(i, p.rows.length - 1)]; if (nx) select(nx.row); else unselect(); }

  // one key pressed (screen piano, computer keys or the mic)
  function keyNote(n, keyEl) {
    if (sel != null) { selPitch(n); return; }
    const b = beatsNow(); let w = clean($('msWord').value); if (w.includes(',')) w = '"' + w + '"';
    if (keyEl !== 'mic') tone(n.midi, ac().currentTime + 0.01, Math.min(1.2, b * 0.6));
    addRow(`${n.name},${b},${w}`); $('msWord').value = '';
    if (keyEl && keyEl.classList) { keyEl.classList.add('hit'); setTimeout(() => keyEl.classList.remove('hit'), 180); }
    check(); const wr = $('msRoll'); wr.scrollLeft = wr.scrollWidth;
  }
  const PCKEYS = { a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11, k: 12 };

  function setWay(w) {
    document.querySelectorAll('#msIn .msWays button').forEach(b => b.setAttribute('aria-pressed', b.dataset.way === w));
    document.querySelectorAll('#msIn .msWay').forEach(d => d.hidden = d.dataset.way !== w);
    $('msPiano').hidden = w === 'csv' || w === 'file';
    $('msRowsD').open = w === 'csv';
    if (w !== 'mic' && MIC.on) micOff();
  }
  function micOff() { micStop(); $('msMicB').textContent = '🎤 Start listening'; $('msMicNote').textContent = ''; $('msMicLv').firstChild.style.width = '0'; }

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
    const ns = rows.filter(r => !r.note.rest), lo = ns.length ? Math.min(...ns.map(r => r.note.midi)) - 2 : 58, hi = ns.length ? Math.max(...ns.map(r => r.note.midi)) + 2 : 66;
    $('msRollTip').hidden = false;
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
        g.fillStyle = i === draw.cur ? '#f2c14e' : r.row === sel ? '#ff9f43' : '#7cc4ff'; g.fillRect(x, yy - 6, w, 12);
        if (r.row === sel) { g.strokeStyle = '#fff'; g.lineWidth = 2; g.strokeRect(x - 2, yy - 8, w + 4, 16); g.lineWidth = 1; }
        g.fillStyle = '#0b1f16'; g.font = 'bold 10px system-ui'; if (w > 24) g.fillText(r.note.name, x + 3, yy + 4);
        if (r.lyric) { g.fillStyle = '#f4efe2'; g.font = '13px system-ui'; g.fillText(r.lyric, x, H - 22); }
      } else { g.fillStyle = r.row === sel ? '#ff9f43' : 'rgba(255,255,255,.25)'; g.font = '13px system-ui'; g.fillText('𝄽', x + 2, H / 2); }
      g.fillStyle = 'rgba(255,255,255,.3)'; g.font = '10px system-ui'; g.fillText(String(i + 1), x, H - 6);
      can._hits.push({ x, w, row: r.row, i }); b += r.beats;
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
    $('msMine').innerHTML = a.length ? a.map(r => `<li><b>${esc(r.n)}</b><button class="btn" data-ed="${r.id}">✏ Edit</button><button class="btn blue" data-dl="${r.id}">💾 Save a copy</button><button class="btn" data-send="${r.id}">📲 Send to my other device</button><button class="btn red" data-del="${r.id}">🗑 Delete</button></li>`).join('')
      : '<li class="lead">No songs yet.</li>';
    $('msMine').insertAdjacentHTML('beforeend', a.length ? '<li class="lead" style="font-size:13px;border:0">💾 Save a copy is a backup for you only. 📲 Send is for your own devices. Only share songs you wrote or that are in the public domain.</li>' : '');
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

  function open(id, way) {
    if (way) setWay(way);
    $('msBox').hidden = false; document.body.style.overflow = 'hidden';
    if (id) {
      const r = load().find(x => x.id === id); if (r) { editId = id; $('msTitle').value = r.n; $('msBpm').value = r.bpm; $('msCsv').value = r.csv || toCSV(asSong(r)); setWay('tap'); check(); }
    }
    listMine(); setTimeout(() => $('msClose').focus(), 50);
  }
  function close() { stop(); if (MIC.on) micOff(); unselect(); $('msBox').hidden = true; document.body.style.overflow = ''; ($('msOpen') || document.body).focus(); }
  function reset() { editId = null; $('msTitle').value = ''; $('msBpm').value = 100; $('msCsv').value = ''; $('msProbs').innerHTML = ''; $('msRoll').hidden = true; $('msRollTip').hidden = true; $('msSaveMsg').textContent = ''; $('msAudMsg').textContent = ''; $('msSend').hidden = true; sel = null; $('msEdit').hidden = true; }

  function init() {
    if ($('msBox') || !$('songsHead')) return;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    // V3: the "Add a song" card sits at the BOTTOM of the song list (Rory: "if you scroll down to the bottom, there's ... different ways of adding songs")
    const row = document.createElement('div'); row.className = 'songOnly'; row.id = 'msCard';
    row.innerHTML = '<h3>➕ Add a song</h3><p class="lead" style="margin:0;font-size:14px">Put in a song of your own. It stays on this device and is never shared.</p>' +
      '<div class="msWays"><button data-open="tap" id="msOpen">🎹 Tap it on the piano</button><button data-open="mic">🎸 Play or sing it in</button><button data-open="file">🎧 From a sound file (MP3)</button><button data-open="csv">📄 From sheet music</button></div>';
    ($('songLists') || $('songsHead')).insertAdjacentElement('afterend', row);
    const box = document.createElement('div'); box.id = 'msBox'; box.hidden = true; box.innerHTML = HTML; document.body.appendChild(box);
    $('msAiT').value = AI_PROMPT; buildKeys();

    row.onclick = e => { const b = e.target.closest('button[data-open]'); if (b) { reset(); open(null, b.dataset.open); } };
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
    $('msLenSeg').onclick = e => { const b = e.target.closest('button[data-b]'); if (!b) return; document.querySelectorAll('#msLenSeg button').forEach(x => x.setAttribute('aria-pressed', x === b)); selLen(); };
    $('msDot').onclick = () => { const on = $('msDot').getAttribute('aria-pressed') !== 'true'; $('msDot').setAttribute('aria-pressed', on); $('msDot').classList.toggle('on', on); selLen(); };
    $('msOctDn').onclick = () => { oct = Math.max(2, oct - 1); buildKeys(); };
    $('msOctUp').onclick = () => { oct = Math.min(5, oct + 1); buildKeys(); };
    $('msKeys').addEventListener('click', e => { const k = e.target.closest('button[data-n]'); if (k) keyNote(readNote(k.dataset.n), k); });
    document.addEventListener('keydown', e => {   // computer keys A-K play the piano
      if (box.hidden || $('msPiano').hidden || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (e.target.closest && e.target.closest('input,textarea,select')) return;
      const st = PCKEYS[e.key.toLowerCase()]; if (st == null) return;
      e.preventDefault(); const m = 12 * (oct + 1) + st, el = document.querySelector(`#msKeys [data-n="${mName(m)}"]`);
      keyNote({ midi: m, name: mName(m) }, el);
    });
    document.querySelectorAll('#msIn .msWays button').forEach(b => b.onclick = () => setWay(b.dataset.way));
    $('msPrev').onclick = () => selMove(-1); $('msNext').onclick = () => selMove(1);
    $('msUp').onclick = () => selStep(1); $('msDn').onclick = () => selStep(-1);
    $('msDel').onclick = selDel; $('msDone').onclick = unselect;
    $('msMicB').onclick = async () => {
      if (MIC.on) { micOff(); return; }
      try {
        unselect();
        await micStart(m => { $('msMicNote').textContent = mName(m); keyNote({ midi: m, name: mName(m) }, 'mic'); },
          lv => { $('msMicLv').firstChild.style.width = Math.min(100, lv * 600) + '%'; });
        $('msMicB').textContent = '■ Stop listening';
      } catch (er) { micOff(); $('msMicNote').textContent = ''; $('msProbs').innerHTML = '<div class="bad">The microphone could not be turned on. Allow the microphone for this page and try again.</div>'; }
    };
    $('msAudB').onclick = () => $('msAud').click();
    $('msAud').onchange = async () => {
      const f = $('msAud').files[0]; $('msAud').value = ''; if (!f) return;
      if (f.size > 60e6) { $('msAudMsg').textContent = 'That file is too big (over 60 MB).'; return; }
      $('msAudB').disabled = true; $('msAudMsg').textContent = 'Listening to the file… 0%';
      try {
        const res = await fileToRows(f, { start: +$('msFrom').value || 0, len: +$('msLong').value || 60, bpm: +$('msBpm').value || 100, onProg: v => $('msAudMsg').textContent = `Listening to the file… ${Math.round(v * 100)}%` });
        if (!res.rows.length) { $('msAudMsg').textContent = 'No clear notes were found in that part of the file.'; return; }
        $('msCsv').value = 'note,beats,lyric\n' + res.rows.join('\n');
        if (!$('msTitle').value.trim()) $('msTitle').value = clean(f.name.replace(/\.[^.]+$/, ''));
        unselect(); check();
        let msg = `✔ ${res.rows.length} notes and rests found in ${Math.round(res.secs)} seconds. Press ▶ Play it and compare.`;
        if (res.cut) msg += ' Only the first 800 were kept.';
        $('msAudMsg').textContent = msg;
        if (res.mixed) $('msProbs').insertAdjacentHTML('afterbegin', '<div class="warn">⚠ Much of this file didn\'t sound like one clear note. It may be a full song with backing music, so these notes are probably not right.</div>');
      } catch (er) { $('msAudMsg').textContent = 'This browser could not read that sound file. Try an MP3 or WAV.'; }
      finally { $('msAudB').disabled = false; }
    };
    $('msRest').onclick = () => { if (sel != null) { const f = fieldsOf(sel); f[0] = 'R'; f.length = 2; setLine(sel, f); select(sel); return; } addRow(`R,${beatsNow()},`); check(); };
    $('msUndo').onclick = () => { const ta = $('msCsv'), L = ta.value.replace(/\s+$/, '').split('\n'); if (L.length && !/^note,/i.test(L[L.length - 1])) L.pop(); ta.value = L.join('\n'); unselect(); check(); };
    $('msClear').onclick = () => { const b = $('msClear'); if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = '🗑 Tap again to clear'; setTimeout(() => { b.dataset.sure = ''; b.textContent = '🗑 Clear all'; }, 3500); return; } b.dataset.sure = ''; b.textContent = '🗑 Clear all'; $('msCsv').value = ''; unselect(); check(); };
    $('msCsv').addEventListener('input', () => { if (sel != null) unselect(); });
    $('msSendX').onclick = () => $('msSend').hidden = true;
    $('msSendCopy').onclick = () => { const u = $('msSendCopy').dataset.url || ''; const ok = () => $('msSendMsg').textContent = '✔ Link copied. Open it on your other device.';
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(ok, () => { $('msSendMsg').textContent = u; }); else $('msSendMsg').textContent = u; };
    window.addEventListener('hashchange', receive); setTimeout(receive, 400);
    $('msCheck').onclick = check;
    $('msPlay').onclick = play;
    $('msSave').onclick = save;
    $('msProbs').onclick = e => { const b = e.target.closest('button[data-row]'); if (b) goRow(+b.dataset.row); };
    $('msCan').addEventListener('click', e => { const r = $('msCan').getBoundingClientRect(), x = e.clientX - r.left, h = ($('msCan')._hits || []).find(h => x >= h.x && x <= h.x + h.w); if (h) { if (sel === h.row) unselect(); else select(h.row); } });
    $('msMine').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.ed) { reset(); open(b.dataset.ed); $('msIn').scrollIntoView(); }
      else if (b.dataset.dl) { const r = load().find(x => x.id === b.dataset.dl); if (r) download(r); }
      else if (b.dataset.send) { const r = load().find(x => x.id === b.dataset.send); if (r) showSend(r); }
      else if (b.dataset.del) {
        if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = '🗑 Tap again to delete'; setTimeout(() => { if (b.isConnected) { b.dataset.sure = ''; b.textContent = '🗑 Delete'; } }, 3500); return; }
        store(load().filter(x => x.id !== b.dataset.del)); if (editId === b.dataset.del) editId = null; sync(); refreshList(); listMine();
      }
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.MySongs = { parse, toSong, toCSV, load, sync, AI_PROMPT, open: (way) => { reset(); open(null, way || 'tap'); }, fileToRows };
})();
