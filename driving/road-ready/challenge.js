// ==========================================================
//  ROAD READY - ROAD READY CHALLENGE - V1 (build challenge, build 31)
//  Rory: "a final lesson where they go through a longer challenge once they've
//  got the skills. It involves most of them, if not all, depending on the time
//  period they select: 5 minutes would only do so many; longer incorporates more."
//  ?course=challenge (or SCENARIO -> 10 · Road Ready Challenge) opens a card:
//   * pick a length: 5, 10, 15 or 20 minutes (3, 5, 7 or all the segments)
//   * pick the DIFFICULTY (Learner | Standard | Road test) and PRACTICE | TEST
//  The challenge then strings short SKILL SEGMENTS together, reusing the
//  normal courses (no new driving rules here):
//   start  : pull away from the curb · leave a parking lot (forward or back out)
//   town   : four-way stops · traffic lights (often a left turn) · roundabout · school zone
//   (highway, only if a highway course exists: window.startHighway)
//   country: the country road (sim.js crFinish() ends the segment)
//   narrow : the narrow residential streets (narrowstreets.js, if it is there)
//   lot    : a parking skill in the practice lot (forward in, reverse in, or angle) · parallel parking on the street (one round + pull out)
//  Between segments a "Next:" card and a short fade (no driving between areas).
//  Town segments start 65 m before the intersection they practise, with a short
//  GPS plan through it. A progress bar shows "Segment 3 of 6".
//  Mistakes use the normal points system; MISTAKES is kept across segments, so
//  the Road test PASS / FAIL rules apply to the whole challenge. The finish card
//  shows each segment's time and mistakes, the total time, and the full list.
//  A segment that can't run (missing course, error) is skipped and marked so.
//  sim.js hooks are all marked 'build challenge'. window.RR_CHALLENGE = this (tests).
// ==========================================================
export function makeChallenge(api) {
  const P = api.P;
  const $ = (id) => document.getElementById(id);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mmss = (t) => { t = Math.max(0, Math.round(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const LENGTHS = { 5: 3, 10: 5, 15: 7, 20: 99 };          // minutes -> how many segments (20 = all of them)
  const GROUP_ORDER = { start: 0, town: 1, narrow: 2, highway: 3, country: 4, lot: 5 };
  const CH = { on: false, running: false, keep: false, between: false, len: 10, segs: [], k: -1, total: 0 };

  // ---------- where a town segment starts: 65 m before intersection n, coming from side a ----------
  function placeAt(n, a, D = 65) {
    const d = api.DIRS[a], r = api.right(d);
    Object.assign(P, { x: n.x - d[0] * D + r[0] * api.LANE, z: n.z - d[1] * D + r[1] * api.LANE, h: Math.atan2(d[0], d[1]),
      lot: false, lotFwd: false, backedOut: true, curb: false, node: null, s: 999 });
  }
  function setPlan(steps) {
    Object.assign(P, { plan: steps, planK: 0, homeLeg: false, rbWant: [], rbVis: new Set(), rbLeft: [], visSig: true });   // the MAP shows no other must-visit places
  }
  const prevOf = (n, a) => { const d = api.DIRS[a]; return api.nodeAt(n.i - d[0], n.j - d[1]); };
  const exitsOf = (n, a, ok = () => true) => ['S', 'L', 'R'].filter(t => { const m = api.exitNode(n, api.exitDir(api.DIRS[a], t)); return m && ok(m); });
  const plain = (m) => !m.sig && !m.round;
  function trimPlan(k) { if (P.plan && P.plan.length > k) P.plan = P.plan.slice(0, k); Object.assign(P, { rbLeft: [], visSig: true }); }

  // ---------- the pool of segments ----------
  const POOL = [
    { id: 'curb', group: 'start', name: 'Pull away from the curb', mins: 1.5,
      setup: () => { api.SCENARIO = 'curb'; keepReset(); },
      after: () => trimPlan(1),
      done: () => P.curbOut && P.stops >= 1,
      goal: 'Pull away from the curb: seatbelt, rear-view mirror, signal left, shoulder check, wait for a safe gap, pull out. Then stop at the stop sign and take the turn the GPS shows.' },
    { id: 'lot', group: 'start', name: 'Leave a parking lot', mins: 2,
      init: (s) => { s.back = Math.random() < 0.5; s.name = s.back ? 'Back out of a parking spot' : 'Pull forward out of a parking spot'; },
      setup: (s) => { api.SCENARIO = s.back ? 'lotback' : 'lot'; keepReset(); },
      after: () => trimPlan(1),
      done: () => !P.lot && P.stops >= 1,
      goal: 'Leave the parking lot: drive slowly, stop before the sidewalk, look both ways, signal, and merge into a safe gap. Then take the first turn the GPS shows.',
      goalBack: 'Back out of your spot: rear-view mirror (M) and a shoulder check (&darr;) first, keep looking back while you reverse. Then stop before the sidewalk, look both ways, signal, merge into a gap and take the first turn the GPS shows.' },
    { id: 'stops', group: 'town', name: 'Four-way stops', mins: 1.5,
      init: (s) => {
        for (let tries = 0; tries < 300; tries++) {
          const n = pick(api.NODES.filter(plain)), a = Math.floor(Math.random() * 4);
          if (!prevOf(n, a)) continue;
          const t1s = exitsOf(n, a, plain); if (!t1s.length) continue;
          const t1 = pick(t1s), e = api.exitDir(api.DIRS[a], t1), n2 = api.exitNode(n, e), a2 = api.dirIndex(e);
          const t2s = exitsOf(n2, a2); if (!t2s.length) continue;
          s.at = [n, a]; s.steps = [{ n, a, t: t1 }, { n: n2, a: a2, t: pick(t2s) }]; return;
        }
        s.cant = 'no route found';
      },
      setup: () => { api.SCENARIO = 'stops'; keepReset(); },
      after: (s) => { placeAt(s.at[0], s.at[1]); setPlan(s.steps.slice()); },
      done: (s) => P.stops >= s.steps.length,
      goal: 'Two four-way stops: stop at 0 behind the white line, look left and right, take your turn (first to stop goes first; a tie: the car on the right), and signal your turns.' },
    { id: 'lights', group: 'town', name: 'Traffic lights', mins: 1,
      init: (s) => {
        const n = api.SIG_NODE, a = pick([0, 1, 2, 3].filter(a => prevOf(n, a)));
        s.at = [n, a]; s.steps = [{ n, a, t: pick(['L', 'L', 'S', 'R']) }];
      },
      setup: () => { api.SCENARIO = 'stops'; keepReset(); },
      after: (s) => { placeAt(s.at[0], s.at[1]); setPlan(s.steps.slice()); },
      done: (s) => P.stops >= s.steps.length,
      goal: 'The traffic lights: stop on red (and on amber if you safely can), turn right on red only after a full stop. Turning left on green: wait for oncoming cars and people walking, then turn.' },
    { id: 'roundabout', group: 'town', name: 'Roundabout', mins: 1,
      init: (s) => {
        const opts = [];
        for (const n of api.RB_NODES) for (const a of [0, 1, 2, 3]) if (prevOf(n, a) && exitsOf(n, a).length) opts.push([n, a]);
        if (!opts.length) { s.cant = 'no roundabout'; return; }
        const [n, a] = pick(opts);
        s.at = [n, a]; s.steps = [{ n, a, t: pick(exitsOf(n, a)) }];
      },
      setup: () => { api.SCENARIO = 'stops'; keepReset(); },
      after: (s) => { placeAt(s.at[0], s.at[1]); setPlan(s.steps.slice()); },
      done: (s) => P.stops >= s.steps.length,
      goal: 'The roundabout: slow to 30 km/h, look left, yield to cars already going round, go counter-clockwise without stopping, and signal right before your exit.' },
    { id: 'school', group: 'town', name: 'School zone', mins: 1.5,
      setup: () => { api.SCENARIO = 'stops'; keepReset(); },
      after: (s) => {          // the school is placed by reset(): drive the school block, then one more intersection
        const sc = api.school; if (!sc || !sc.n0) throw new Error('no school');
        const ways = [[sc.n0, sc.n1], [sc.n1, sc.n0]].map(([f, t]) => ({ f, t, e: [Math.sign(t.i - f.i), Math.sign(t.j - f.j)] }))
          .map(w => Object.assign(w, { a: api.dirIndex(w.e) })).filter(w => w.a >= 0);
        const good = ways.filter(w => prevOf(w.f, w.a));
        const w = pick(good.length ? good : ways);
        const t2s = exitsOf(w.t, w.a); if (!t2s.length) throw new Error('school: dead end');
        s.steps = [{ n: w.f, a: w.a, t: 'S' }, { n: w.t, a: w.a, t: pick(t2s) }];
        placeAt(w.f, w.a, prevOf(w.f, w.a) ? 65 : 55); setPlan(s.steps.slice());
      },
      done: (s) => s.steps && P.stops >= s.steps.length,
      goal: 'The school zone: go straight through the next intersection into the school block. Slow to 30 km/h at the SCHOOL ZONE sign and stay at 30 or less until the END SCHOOL ZONE sign. Watch for children. Then take the turn the GPS shows.' },
    { id: 'narrow', group: 'narrow', name: 'Narrow streets', mins: 4,
      available: () => typeof window.startNarrowStreets === 'function',     // narrowstreets.js (build 30)
      setup: () => { CH.keep = true; try { window.startNarrowStreets(); } finally { CH.keep = false; } },
      done: () => !!(window.RR_NARROW && window.RR_NARROW.active) && P.done,
      goal: null },                             // the narrow streets' own GOAL text
    { id: 'highway', group: 'highway', name: 'Highway', mins: 2.5,
      available: () => typeof window.startHighway === 'function',       // only once a highway course exists
      setup: () => { CH.keep = true; try { window.startHighway(); } finally { CH.keep = false; } },
      done: () => P.done,
      goal: 'The highway: merge, keep right, pass only where it is safe and legal.' },
    { id: 'country', group: 'country', name: 'Country road', mins: 3,
      setup: () => { api.SCENARIO = 'country'; keepReset(); },
      done: () => false,                        // ended by sim.js crFinish() -> CH.finishHook()
      goal: null },                             // keeps the country road's own GOAL text
    { id: 'parking', group: 'lot', name: 'Parking skill', mins: 2.5,
      init: (s) => { s.drill = pick(['a', 'b', 'c']); s.name = 'Parking: ' + ({ a: 'forward into a stall', b: 'reverse into a stall', c: 'angle parking' })[s.drill]; },
      setup: (s) => { CH.keep = true; try { api.startPracticeLot('park', s.drill); } finally { CH.keep = false; } },
      done: () => api.PRACTICE.active && P.done,
      goal: null },                             // the practice lot's steps on the dash
    { id: 'parallel', group: 'lot', name: 'Parallel parking on the street', mins: 3,
      available: () => typeof window.startParallel === 'function' && !(window.RR_VEHICLE && window.RR_VEHICLE.kind === 'moto'),   // parallel.js (build 29); MOTO-ALL: parallel parking is car only
      setup: () => { CH.keep = true; try { window.startParallel(api.level, 'big'); } finally { CH.keep = false; } },   // one round, then pull out
      done: () => { const A = window.RR_PARA; return !!(A && A.active && P.done && A.plan && A.results && A.results.length >= A.plan.length); },
      goal: null },                             // the parallel parking course's own GOAL text
  ];
  const available = () => POOL.filter(p => !p.available || p.available());

  function keepReset() { CH.keep = true; try { api.reset(); } finally { CH.keep = false; } }

  // ---------- build the list of segments for a length ----------
  function build(len) {
    const av = available(), N = LENGTHS[len] || 5;
    let chosen;
    if (N >= av.length) chosen = av.slice();
    else {
      const starts = shuffle(av.filter(p => p.group === 'start')), rest = shuffle(av.filter(p => p.group !== 'start'));
      chosen = (starts.length ? [starts[0]] : []).concat(rest).slice(0, N);
    }
    const town = shuffle(chosen.filter(p => p.group === 'town'));      // town segments in a random order
    chosen.sort((p, q) => (GROUP_ORDER[p.group] - GROUP_ORDER[q.group]) || (p.group === 'town' ? town.indexOf(p) - town.indexOf(q) : POOL.indexOf(p) - POOL.indexOf(q)));
    return chosen.map(def => { const s = { def, id: def.id, name: def.name, status: 'waiting', time: 0, m0: 0, m1: 0 }; try { if (def.init) def.init(s); } catch (e) { s.cant = String(e && e.message || e); } return s; });
  }

  // ---------- DOM: chooser card, next card, progress bar, fade ----------
  const css = document.createElement('style');
  css.textContent = [
    '#chCard,#chNext{z-index:9;background:rgba(0,0,0,.45)}',
    '#chCard[hidden],#chNext[hidden],#chProg[hidden],#chBreak[hidden]{display:none}',
    '#chCard .card,#chNext .card{border:3px solid #ffc65e;text-align:center}',
    '#chCard h2,#chNext h2{color:#ffc65e;margin:0 0 6px}',
    '#chCard p,#chNext p{margin:6px 0;font-size:15px}',
    '#chCard .lens{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:10px 0}',
    '#chCard .lens button{font-size:16px;padding:10px 14px;background:#3b4048;min-width:96px;line-height:1.15}',
    '#chCard .lens button small{display:block;font-size:11px;font-weight:600;color:#cfd6df}',
    '#chCard .lens button.on{background:#1a9a3a;outline:3px solid #b8ffc6}',
    '#chCard .opts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;align-items:center;margin:8px 0;font-size:14px}',
    '#chCard select{font-size:15px;padding:6px;border-radius:6px}',
    '#chCard .opts button{font-size:14px;padding:7px 12px;background:#4b4f55}',
    '#chCard .go,#chNext .go{font-size:20px;padding:12px 34px;background:#1a9a3a;margin-top:6px}',
    '#chCard .alt{background:#4b4f55;font-size:14px;padding:8px 14px;margin-left:8px}',
    '#chCard .list{font-size:12.5px;color:#cfd6df;margin:4px 0 0}',
    '#chProg{position:fixed;top:46px;left:50%;transform:translateX(-50%);z-index:3;background:rgba(20,22,26,.88);border:2px solid #ffc65e;border-radius:8px;',
    '  padding:4px 10px 6px;color:#fff;font:700 13px/1.2 system-ui,Arial,sans-serif;text-align:center;min-width:220px;pointer-events:none}',
    '#chProg i{display:block;height:6px;background:#3b4048;border-radius:3px;margin-top:4px;overflow:hidden}',
    '#chProg i b{display:block;height:100%;background:#ffc65e;width:0;transition:width .4s}',
    '#chFade{position:fixed;inset:0;background:#000;z-index:10;opacity:0;pointer-events:none;transition:opacity .45s}',
    '#chFade.on{opacity:1;pointer-events:auto}',
    '#chBreak{width:100%;border-collapse:collapse;margin:8px 0;font-size:13px;text-align:left}',
    '#chBreak th,#chBreak td{padding:4px 6px;border-bottom:1px solid #444}',
    '#chBreak td.n{text-align:center;font-variant-numeric:tabular-nums}',
    '#chBreak td.bad{color:#ff8a8a;font-weight:800}#chBreak td.ok{color:#4dff66;font-weight:800}',
    '#chBreak small{color:#bbb}',
    '@media (max-height:520px){#chProg{top:40px;font-size:11px;padding:2px 8px 4px}#chCard p{font-size:13px;margin:3px 0}#chCard .lens{margin:4px 0}#chCard .lens button{padding:6px 10px;min-width:80px;font-size:14px}#chCard .list{display:none}#chCard h2{font-size:19px;margin:0 0 2px}#chCard .card{padding:10px 16px}#chCard .go{padding:8px 28px;font-size:18px}}',
  ].join('\n');
  document.head.appendChild(css);
  const card = document.createElement('div'); card.className = 'over'; card.id = 'chCard'; card.hidden = true;
  card.innerHTML = '<div class="card"><h2>Road Ready Challenge</h2>' +
    '<p>One longer drive made of skill segments: pulling out, four-way stops, traffic lights, roundabouts, a school zone, narrow streets, the country road and parking. Longer drives use more of them.</p>' +
    '<p><b>1. How long?</b></p><div class="lens"></div>' +
    '<p><b>2. Difficulty and mode</b></p><div class="opts"><select id="chLevel" aria-label="Difficulty"></select><button id="chMode" type="button"></button></div>' +
    '<p class="list" id="chList"></p>' +
    '<div><button class="go" id="chGo" type="button">START</button><button class="alt" id="chClose" type="button">Close</button></div></div>';
  document.body.appendChild(card);
  const next = document.createElement('div'); next.className = 'over'; next.id = 'chNext'; next.hidden = true;
  next.innerHTML = '<div class="card"><h2 id="chNextH"></h2><p id="chNextDone"></p><p id="chNextTxt"></p><button class="go" id="chNextGo" type="button">GO</button></div>';
  document.body.appendChild(next);
  const prog = document.createElement('div'); prog.id = 'chProg'; prog.hidden = true; prog.innerHTML = '<span></span><i><b></b></i>';
  document.body.appendChild(prog);
  const fade = document.createElement('div'); fade.id = 'chFade'; document.body.appendChild(fade);
  // keys and taps on these cards never reach the car
  for (const el of [card, next]) ['pointerdown', 'pointerup', 'touchstart'].forEach(t => el.addEventListener(t, (e) => e.stopPropagation()));
  window.addEventListener('keydown', (e) => {
    if (card.hidden && next.hidden) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    e.stopImmediatePropagation();
    if (!next.hidden && (e.code === 'Enter' || e.code === 'Space')) { e.preventDefault(); goNext(); }
  }, true);

  const lensEl = card.querySelector('.lens');
  for (const m of [5, 10, 15, 20]) {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.len = m;
    b.addEventListener('click', () => { CH.len = m; showLens(); b.blur(); });
    lensEl.appendChild(b);
  }
  function showLens() {
    const av = available().length;
    lensEl.querySelectorAll('button').forEach(b => {
      const m = +b.dataset.len, n = Math.min(LENGTHS[m], av);
      b.innerHTML = m + ' min<small>' + (n >= av ? 'all ' : '') + n + ' segments</small>';
      b.classList.toggle('on', m === CH.len);
    });
    const names = available().map(p => p.name.toLowerCase());
    $('chList').textContent = 'Segments: ' + names.join(' · ') + '. A short drive picks a start (curb or parking lot) and a few of the others at random.';
  }
  const lvSel = $('chLevel');
  for (const [k, v] of Object.entries(api.LEVELS)) { const o = document.createElement('option'); o.value = k; o.textContent = 'Difficulty: ' + v; lvSel.appendChild(o); }
  lvSel.addEventListener('change', () => { api.setLevel(lvSel.value); P.done = true; lvSel.blur(); });
  function showMode() { $('chMode').textContent = api.rrTestMode() ? 'MODE: TEST' : 'MODE: PRACTICE'; }
  $('chMode').addEventListener('click', () => { const mb = $('modeBtn'); if (mb) mb.click(); showMode(); $('chMode').blur(); });
  $('chGo').addEventListener('click', () => begin(CH.len));
  $('chClose').addEventListener('click', () => { stop(); api.SCENARIO = 'lot'; api.reset(); });
  $('chNextGo').addEventListener('click', () => goNext());

  function showProg() {
    const s = CH.segs[CH.k]; if (!s) { prog.hidden = true; return; }
    prog.querySelector('span').textContent = 'Challenge · Segment ' + (CH.k + 1) + ' of ' + CH.segs.length + ' · ' + s.name;
    prog.querySelector('b').style.width = Math.round(CH.k / CH.segs.length * 100) + '%';
    prog.hidden = false;
  }

  // ---------- open / begin / segments ----------
  function open() {
    if (api.mp && api.mp()) { api.msg('The Road Ready Challenge is for one player', 3); return; }
    const sc = $('scen'); if (sc) sc.hidden = true;
    stop(true);
    CH.on = true;
    api.SCENARIO = 'stops'; api.reset();          // the town behind the card
    P.done = true;                                // nothing drives while the card is open
    lvSel.value = api.level; showMode(); showLens();
    card.hidden = false;
  }
  function begin(len) {
    CH.len = LENGTHS[len] ? len : 10;
    CH.segs = build(CH.len); CH.k = -1; CH.total = 0; CH.carWas = null; CH.running = true; CH.between = false;
    card.hidden = true;
    api.clearMistakes();
    startSeg(0);
  }
  function startSeg(k) {
    while (k < CH.segs.length) {
      const s = CH.segs[k];
      CH.k = k; CH.cur = s; CH.between = false;
      s.m0 = api.MISTAKES.length;
      if (!s.cant) {
        try { s.status = 'running'; s.def.setup(s); showProg(); return; }
        catch (e) { console.warn('challenge: segment skipped', s.id, e); s.cant = String(e && e.message || e); }
      }
      s.status = 'skipped'; s.time = 0; s.m1 = api.MISTAKES.length;
      k++;
    }
    finishAll();
  }
  // from sim.js reset() (just before the first safe spot is saved): put the car where this segment starts
  function afterReset() {
    if (!CH.running || CH.between || !CH.cur || !CH.keep) return;
    const s = CH.cur, d = s.def;
    if (d.after) d.after(s);
    if (CH.k > 0 && CH.carWas) { if (CH.carWas.belt) P.belt = true; if (CH.carWas.lights && !P.lights) { P.lights = true; if (api.applySky) api.applySky(); } }
    const g = $('goalText');
    if (g) {
      const head = '<b style="color:#ffc65e">CHALLENGE · SEGMENT ' + (CH.k + 1) + ' OF ' + CH.segs.length + ': ' + esc(s.name.toUpperCase()) + '</b><br>';
      const body = d.id === 'lot' && s.back ? d.goalBack : d.goal;
      g.innerHTML = head + (body ? body : g.innerHTML);
    }
  }
  function tick() {
    if (!CH.running || CH.between || !CH.cur) return;
    const s = CH.cur;
    if (s.status === 'running' && s.def.done(s)) segDone();
  }
  // from sim.js finish() / crFinish(): true = the challenge took it (no normal finish card)
  function finishHook() {
    if (!CH.running) return false;
    if (!CH.between) segDone();
    return true;
  }
  function segDone(skipped) {
    const s = CH.cur; if (!s || CH.between) return;
    s.time = P.t; s.m1 = api.MISTAKES.length; s.status = skipped ? 'skipped' : 'done';
    CH.carWas = { belt: !!P.belt, lights: !!P.lights };       // the next segment: still buckled up, lights as they were
    CH.total += s.time;
    P.done = true; CH.between = true;
    for (const id of ['plCard', 'ppCard']) { const c = $(id); if (c) c.hidden = true; }     // the practice lot's / parallel parking's own card
    const dn = $('done'); if (dn) dn.hidden = true;
    const ov = $('rrOv'); if (ov) ov.hidden = true;            // the route overview (routemap.js), if it is still open
    if (CH.k + 1 >= CH.segs.length) return finishAll();
    const nx = CH.segs.slice(CH.k + 1).find(q => !q.cant) || CH.segs[CH.k + 1];
    const m = s.m1 - s.m0;
    $('chNextH').textContent = 'Segment ' + (CH.k + 1) + ' of ' + CH.segs.length + (skipped ? ' skipped' : ' done');
    $('chNextDone').innerHTML = esc(s.name) + ' · ' + mmss(s.time) + ' · ' + (m ? '<span style="color:#ff8a8a">' + m + (m === 1 ? ' mistake' : ' mistakes') + '</span>' : '<span style="color:#4dff66">no mistakes</span>');
    $('chNextTxt').innerHTML = 'Next: <b>' + esc(nx.name) + '</b> (segment ' + (CH.segs.indexOf(nx) + 1) + ' of ' + CH.segs.length + ')';
    prog.querySelector('b').style.width = Math.round((CH.k + 1) / CH.segs.length * 100) + '%';
    api.beep(660, 0, 0.12, 0.08, 'sine');
    next.hidden = false;
  }
  let fading = false;
  function goNext() {
    if (next.hidden || fading) return;
    next.hidden = true; fading = true;
    fade.classList.add('on');
    setTimeout(() => {
      try { startSeg(CH.k + 1); } finally {
        setTimeout(() => { fade.classList.remove('on'); fading = false; }, 120);
      }
    }, window.ROAD_FAST ? 30 : 480);
  }
  function finishAll() {
    CH.running = false; CH.between = true; CH.cur = null;
    P.done = true;
    prog.querySelector('b').style.width = '100%';
    const done = CH.segs.filter(s => s.status === 'done'), M = api.MISTAKES;
    const h2 = document.querySelector('#done h2'); if (h2) { if (!CH.h2) CH.h2 = h2.textContent; h2.textContent = 'Challenge complete!'; }
    $('doneText').textContent = 'Road Ready Challenge · ' + CH.len + ' minutes · ' + done.length + ' of ' + CH.segs.length + ' segments · total time ' + mmss(CH.total) + '.';
    let tb = $('chBreak'); if (!tb) { tb = document.createElement('table'); tb.id = 'chBreak'; $('doneScore').before(tb); }
    tb.innerHTML = '<tr><th>Segment</th><th>Time</th><th>Mistakes</th></tr>' + CH.segs.map((s, i) => {
      const ms = M.slice(s.m0, s.m1), n = ms.length;
      const titles = ms.map(m => m.title.charAt(0) + m.title.slice(1).toLowerCase());
      if (s.status !== 'done') return '<tr><td>' + (i + 1) + '. ' + esc(s.name) + '<br><small>skipped (not available yet)</small></td><td class="n">–</td><td class="n">–</td></tr>';
      return '<tr><td>' + (i + 1) + '. ' + esc(s.name) + (n ? '<br><small>' + esc(titles.join(' · ')) + '</small>' : '') + '</td><td class="n">' + mmss(s.time) + '</td><td class="n ' + (n ? 'bad' : 'ok') + '">' + n + '</td></tr>';
    }).join('') + '<tr><th>Total</th><th>' + mmss(CH.total) + '</th><th>' + M.length + '</th></tr>';
    tb.hidden = false;
    const n = M.length;
    $('doneScore').textContent = n ? 'Finished with ' + n + (n === 1 ? ' mistake' : ' mistakes') + ' (−' + M.reduce((s, m) => s + (m.cost || 1), 0) + ' points). Practise the segments with red numbers.' : 'Finished with no mistakes (0 points). Road ready!';
    $('doneScore').classList.toggle('neg', n > 0);
    api.fillList($('doneList')); $('doneList').hidden = !n;
    api.levelCard();
    const w = $('warn'); if (w) w.hidden = true;
    $('done').hidden = false;
    api.beep(660, 0, 0.15, 0.1, 'sine'); api.beep(880, 0.16, 0.25, 0.1, 'sine'); api.beep(1100, 0.32, 0.3, 0.1, 'sine');
  }
  // leave the challenge (another scenario picked, or Close): the normal finish card comes back
  function stop(quiet) {
    CH.on = false; CH.running = false; CH.between = false; CH.cur = null; CH.segs = []; CH.k = -1;
    card.hidden = true; next.hidden = true; prog.hidden = true; fade.classList.remove('on'); fading = false;
    const tb = $('chBreak'); if (tb) tb.hidden = true;
    const h2 = document.querySelector('#done h2'); if (h2 && CH.h2) h2.textContent = CH.h2;
  }
  // RESET / RESTART / DRIVE AGAIN during the challenge: back to the length card
  function restart() { open(); }
  // any other SCENARIO menu choice leaves the challenge (capture: before the button's own handler)
  document.querySelectorAll('#scen [data-a], #scen [data-pl], #scen [data-pp], #scen [data-ppl], #scen [data-ppr], #scen [data-ns]').forEach(b => {
    if (b.dataset.a === 'SCEN_CHAL') return;
    b.addEventListener('click', () => { if (CH.on) stop(); }, true);
  });

  Object.assign(CH, { POOL, LENGTHS, build, open, begin, afterReset, tick, finishHook, restart, stop, available,
    skip: () => segDone(), next: () => goNext(), _start: (k) => startSeg(k) });
  Object.defineProperty(CH, 'cards', { get: () => ({ chooser: !card.hidden, next: !next.hidden, fading }) });   // for tests
  window.RR_CHALLENGE = CH;
  return CH;
}
