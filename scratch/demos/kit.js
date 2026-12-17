// Demo kit: canvas scaling, keyboard + touch input, fixed-step loop, sprites, beeps (muted by default), best score.
var K = (function () {
  'use strict';
  var stage = document.getElementById('stage'), cv = document.getElementById('game'), ctx = cv.getContext('2d');
  var W = 640, H = 360, scale = 1, game = null, imgs = {}, muted = true, actx = null;
  var keys = {}, queue = [], pressed = {}, ptrs = new Map(), tapQ = [], taps = [];
  var KEYMAP = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up',
    ArrowDown: 'down', KeyS: 'down', Space: 'space', Enter: 'enter', NumpadEnter: 'enter' };

  function fit() {
    var fs = document.fullscreenElement === stage;
    var availW = fs ? innerWidth : stage.clientWidth;
    var availH = fs ? innerHeight : Math.max(200, innerHeight - (innerWidth < 700 || innerHeight < 500 ? 16 : 60));
    var s = Math.min(availW / W, availH / H);
    var cw = Math.floor(W * s), ch = Math.floor(H * s), dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.style.width = cw + 'px'; cv.style.height = ch + 'px';
    // Draw at screen resolution: pixel art stays sharp (no smoothing) and text stays smooth.
    cv.width = Math.max(W, Math.round(cw * dpr)); cv.height = Math.round(cv.width * H / W);
    scale = cv.width / W;
    var hint = document.getElementById('turn');
    if (hint) hint.hidden = !(W > H && innerWidth < 700 && innerHeight > innerWidth);
  }
  // Phones: after loading or turning the phone, nudge the page so the whole game is on the screen.
  var lastOrient = null;
  function showGame() {
    if (!matchMedia('(pointer: coarse)').matches) return;
    var o = innerWidth > innerHeight ? 'land' : 'port';
    if (o === lastOrient) return;
    lastOrient = o;
    setTimeout(function () {
      var r = cv.getBoundingClientRect(), d = r.bottom - innerHeight + 6;
      if (d > 0) scrollBy(0, Math.min(d, r.top - 4));
    }, 120);
  }
  addEventListener('resize', function () { fit(); showGame(); });
  document.addEventListener('fullscreenchange', fit);

  // Keyboard
  addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target && e.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA') return;
    var k = KEYMAP[e.code];
    if (e.code === 'KeyR') { e.preventDefault(); if (!e.repeat) restart(); return; }
    if (e.code === 'KeyM') { if (!e.repeat) toggleSound(); return; }
    if (!k) return;
    e.preventDefault();
    if (!keys[k]) queue.push(k);
    keys[k] = true;
  });
  addEventListener('keyup', function (e) { var k = KEYMAP[e.code]; if (k) keys[k] = false; });
  addEventListener('blur', function () { keys = {}; ptrs.clear(); });

  // Pointer (touch, mouse, pen) in game coordinates
  function toGame(e) {
    var r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  }
  cv.addEventListener('pointerdown', function (e) {
    e.preventDefault();
    try { cv.setPointerCapture(e.pointerId); } catch (err) {}
    var p = toGame(e); ptrs.set(e.pointerId, p); tapQ.push({ x: p.x, y: p.y });
    // On a phone the game may be partly off the screen: bring it into view.
    var r = cv.getBoundingClientRect();
    if (e.pointerType === 'touch' && (r.top < -4 || r.bottom > innerHeight + 4)) stage.scrollIntoView({ block: r.height > innerHeight ? 'start' : 'center', behavior: 'smooth' });
  });
  cv.addEventListener('pointermove', function (e) { if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, toGame(e)); });
  function up(e) { ptrs.delete(e.pointerId); }
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', up);
  cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });

  // Images
  function load(map) {
    return Promise.all(Object.keys(map).map(function (k) {
      return new Promise(function (res) {
        var im = new Image();
        im.onload = function () { imgs[k] = im; res(); };
        im.onerror = function () { console.warn('Missing picture: ' + map[k]); res(); };
        im.src = map[k];
      });
    }));
  }
  // Draw frame f of a sheet (frames in one row) centred on x, y at size w × h.
  function spr(name, f, fw, fh, x, y, w, h, o) {
    var im = imgs[name]; if (!im) return;
    o = o || {};
    ctx.save();
    ctx.translate(x, y);
    if (o.angle) ctx.rotate(o.angle);
    if (o.mirror) ctx.scale(-1, 1);
    if (o.alpha !== undefined) ctx.globalAlpha = o.alpha;
    ctx.drawImage(im, f * fw, 0, fw, fh, -w / 2, -h / 2, w, h);
    ctx.restore();
  }
  function text(s, x, y, size, colour, align, opts) {
    opts = opts || {};
    ctx.save();
    ctx.font = (opts.bold ? 'bold ' : '') + size + 'px Arial, Helvetica, sans-serif';
    ctx.fillStyle = colour || '#000';
    ctx.textAlign = align || 'left';
    ctx.textBaseline = opts.base || 'top';
    if (opts.alpha !== undefined) ctx.globalAlpha = opts.alpha;
    if (opts.shadow) { ctx.shadowColor = opts.shadow; ctx.shadowOffsetX = 2; ctx.shadowOffsetY = 2; }
    ctx.fillText(s, x, y);
    ctx.restore();
  }
  // A dim panel with lines of text, used for start / game over messages.
  function panel(lines, opts) {
    opts = opts || {};
    var lh = opts.lh || Math.round(H / 12), big = opts.big || Math.round(H / 9);
    var h = big * 1.4 + (lines.length - 1) * lh + 30, w = Math.min(W - 20, opts.w || W * 0.8);
    var x = (W - w) / 2, y = (opts.y !== undefined ? opts.y : (H - h) / 2);
    ctx.save();
    ctx.fillStyle = 'rgba(10,14,30,0.78)';
    roundRect(x, y, w, h, 14); ctx.fill();
    ctx.restore();
    text(lines[0], W / 2, y + 14, big, '#ffd84a', 'center', { bold: true });
    for (var i = 1; i < lines.length; i++) text(lines[i], W / 2, y + 18 + big * 1.25 + (i - 1) * lh, Math.round(lh * 0.72), '#fff', 'center');
  }
  function roundRect(x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  // Sound: tiny beeps, off until the Sound button (or M) turns them on.
  function beep(f1, f2, dur, type, vol, delay) {
    if (muted || !actx) return;
    var t = actx.currentTime + (delay || 0), o = actx.createOscillator(), g = actx.createGain();
    o.type = type || 'square';
    o.frequency.setValueAtTime(f1, t);
    if (f2 && f2 !== f1) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(vol || 0.05, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(actx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }
  var sfx = {
    coin: function () { beep(988, 988, 0.07, 'square', 0.04); beep(1319, 1319, 0.14, 'square', 0.04, 0.07); },
    jump: function () { beep(300, 700, 0.15, 'square', 0.035); },
    hurt: function () { beep(400, 90, 0.3, 'sawtooth', 0.05); },
    shoot: function () { beep(1200, 500, 0.06, 'square', 0.015); },
    boom: function () { beep(220, 40, 0.25, 'sawtooth', 0.05); },
    tick: function () { beep(660, 660, 0.04, 'triangle', 0.05); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { beep(f, f, 0.14, 'square', 0.04, i * 0.12); }); },
    flap: function () { beep(500, 900, 0.08, 'triangle', 0.06); },
    thud: function () { beep(150, 60, 0.12, 'triangle', 0.08); }
  };
  function toggleSound() {
    muted = !muted;
    if (!muted) {
      try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.resume) actx.resume(); } catch (err) { actx = null; }
      sfx.tick();
    }
    var b = document.getElementById('sound');
    if (b) { b.textContent = muted ? 'Sound: off' : 'Sound: on'; b.setAttribute('aria-pressed', muted ? 'false' : 'true'); }
  }

  // Best score kept by this browser .
  function best(key) { try { return parseFloat(localStorage.getItem('scratchdemo-' + key)) || 0; } catch (e) { return 0; } }
  function saveBest(key, v) { try { localStorage.setItem('scratchdemo-' + key, String(v)); } catch (e) {} }

  function restart() { if (game) { keys = {}; game.restart(); } }

  var last = 0, acc = 0, STEP = 1 / 60;
  function frame(t) {
    requestAnimationFrame(frame);
    var dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t; acc += dt;
    var n = 0;
    while (acc >= STEP && n < 6) {
      pressed = {}; queue.forEach(function (k) { pressed[k] = true; }); queue = [];
      taps = tapQ; tapQ = [];
      game.update(STEP);
      acc -= STEP; n++;
    }
    if (n === 6) acc = 0;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.imageSmoothingEnabled = false;
    game.draw(ctx);
  }

  function start(g) {
    game = g; W = g.w; H = g.h;
    fit();
    document.getElementById('restart').addEventListener('click', function () { restart(); cv.focus(); });
    document.getElementById('sound').addEventListener('click', toggleSound);
    var fb = document.getElementById('full');
    if (fb) {
      if (!document.fullscreenEnabled) fb.hidden = true;
      fb.addEventListener('click', function () {
        if (document.fullscreenElement) document.exitFullscreen(); else stage.requestFullscreen().catch(function () {});
      });
    }
    load(g.images).then(function () { (g.init || g.restart)(); window.demoReady = true; requestAnimationFrame(frame); showGame(); });
  }

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function overlap(a, b) { return a.x1 < b.x2 && a.x2 > b.x1 && a.y1 < b.y2 && a.y2 > b.y1; }
  function box(x, y, hw, hh) { return { x1: x - hw, y1: y - hh, x2: x + hw, y2: y + hh }; }
  function inBox(p, x, y, hw, hh) { return Math.abs(p.x - x) <= hw && Math.abs(p.y - y) <= hh; }

  return {
    start: start, spr: spr, text: text, panel: panel, sfx: sfx, best: best, saveBest: saveBest,
    rnd: rnd, clamp: clamp, overlap: overlap, box: box, inBox: inBox, img: function (n) { return imgs[n]; },
    down: function (k) { return !!keys[k]; }, hit: function (k) { return !!pressed[k]; },
    taps: function () { return taps; }, pointers: function () { return Array.from(ptrs.values()); },
    touching: function () { return ptrs.size > 0; },
    action: function () { return pressed.space || pressed.enter || pressed.up || taps.length > 0; },
    ctx: function () { return ctx; }, roundRect: roundRect
  };
})();
