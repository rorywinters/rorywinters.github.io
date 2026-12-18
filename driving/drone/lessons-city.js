// ==========================================================
//  DRONE READY - dr-8 - LESSONS FOR THE CITY
//  Rory (Dec 18 2026): "make a bigger city block of big building to explore and hidden treasure ... a futuristic city
//  with a lot of flying cars that he has to dodge, start small and then build bigger. New York could be a theme."
//  Easy to hard: first flight between the towers, the treasure hunt, one sky lane, two-way traffic, three traffic levels,
//  then the rush hour chase (follow a runaway delivery drone through all of it). Plus free fly in the city.
//  The city is big, so these lessons fly at NORMAL speed at least (minSpeed), in CHASE view.
//  Same lesson format as lessons-gym.js; ctx also gives THREE, add(obj), crash(what, why), gi(), setStart(x, z, yaw),
//  chime(), refresh() (redraw the goal box) and anim(ctx, o, dt) runs every frame, even after a crash.
// ==========================================================
import { TREASURE, HELIPAD, makeTraffic, makeChest, makeRunaway } from './world-city.js?v=1';

const R90 = Math.PI / 2, N = 0, E = -R90, S = Math.PI, Wd = R90;
const CAR_WHY = 'Watch which way the cars come from, wait for a gap, then go right behind one. Never stop inside a sky lane.';

// shared: the flying cars, their crashes and the close calls
function traffic(c, lanes) {
  const g = new c.THREE.Group(); c.add(g);
  return { tr: makeTraffic(c.THREE, g, lanes), close: 0 };
}
function trafficFrame(c, t, dt) {
  t.tr.update(dt); t.close = Math.max(0, t.close - dt);
  const D = c.D; if (D.crashed || D.landed) return;
  if (t.tr.hit(D.x, D.y, D.z, 0.2)) { c.crash('A FLYING CAR', CAR_WHY); return; }
  if (t.close <= 0 && t.tr.nearest(D.x, D.y, D.z) < 3.2) { t.close = 2.5; c.msg('WHOOSH! That was close.', 1.0); c.beep(180, 0, 0.25, 0.05); }
}
const lane = (ax, a, y, dir, speed, gap, seed, from, to) => ({ ax, a, y, dir, speed, gap, seed, from: from ?? (ax === 'x' ? -132 : -590), to: to ?? (ax === 'x' ? 132 : -370) });
const onHeli = (c) => c.D.landed && Math.hypot(c.D.x - HELIPAD.x, c.D.z - HELIPAD.z) < 3.6 && c.D.y > HELIPAD.y - 1 && !c.D.armed;
const sky = (c, x, y, z, yaw, r = 2.2) => c.hoop(x, y, z, yaw, r, { float: true, both: true });

export function cityLessons() {
  return [
    // ---------------------------------------------------------------------------------------------------------
    { title: 'City: first flight between the towers', start: [0, -404, N], pilot: [5, 1.6, -400], view: 'chase', minSpeed: 'normal',
      blurb: 'Welcome to the city! Fly north up 8 AV through four big sky hoops, climbing as you go, then land on the HELIPAD on a rooftop 45 m up. No traffic yet. The city lessons fly at NORMAL speed (or faster if you set it).',
      setup: (c) => ({ hs: [sky(c, 0, 12, -428, N, 2.5), sky(c, 0, 22, -460, N, 2.5), sky(c, 0, 32, -490, N, 2.5), sky(c, 0, 44, -520, N, 2.5)], home: c.pad(0, -404, 0.8, 0x16a34a) }),
      steps: (c, o) => [
        { t: () => 'Arm and take off (' + c.words().up + ')', hint: 'You are on 8 AV at W 42 ST. The tall buildings make it feel small down here: climb!', check: () => c.D.y > 3 },
        { t: 'Fly up 8 AV through the four sky hoops, climbing as you go', hint: 'Follow the yellow arrow. Each hoop is higher than the one before. Billboards stick out at the bright crossroads: stay in the middle.', gates: o.hs },
        { t: 'Land on the ROOFTOP HELIPAD (to your right, 45 m up) and disarm', hint: 'Fly over the yellow ring first, stop, then come straight down slowly onto the H.', check: () => onHeli(c) },
      ] },
    // ---------------------------------------------------------------------------------------------------------
    { title: 'City: treasure hunt', start: [0, -404, N], pilot: [5, 1.6, -400], view: 'chase', minSpeed: 'normal',
      blurb: 'Ten treasure chests are hidden round the city: up high, down low, inside buildings and in tight spots. Fly close to a chest to collect it. The goal box gives you a clue for the next one. Find all ten! Your best time is saved.',
      setup: (c) => {
        let ever = []; try { ever = JSON.parse(localStorage.getItem('droneReadyTreasure') || '[]'); } catch (e) { }
        const chests = TREASURE.map(t => { const m = makeChest(c.THREE); m.position.set(t.x, t.y, t.z); c.add(m); return Object.assign({ m, got: false }, t); });
        return { chests, n: 0, ever, home: c.pad(0, -404, 0.8, 0x16a34a) };
      },
      steps: (c, o) => [
        { t: () => 'Find the hidden treasure: ' + o.n + ' of 10' + (o.ever.length ? '  (found ever: ' + o.ever.length + ')' : ''),
          hint: () => { const nx = o.chests.find(t => !t.got); return nx ? 'Clue: ' + nx.clue + ' (G = VOCAB shows the names of the places.)' : ''; },
          check: () => o.n >= 10 },
        { t: 'All ten found! Fly back to 8 AV and W 42 ST and land on the green pad', check: () => c.D.landed && c.onPad(o.home) && !c.D.armed },
      ],
      anim: (c, o, dt) => {
        for (const t of o.chests) {
          if (t.got) continue;
          t.m.rotation.y += dt * 1.2; t.m.userData.sp.material.opacity = 0.55 + 0.3 * Math.sin(performance.now() / 250);
          if (!c.D.crashed && Math.hypot(c.D.x - t.x, c.D.y - t.y, c.D.z - t.z) < 1.4) {
            t.got = true; t.m.visible = false; o.n++; c.chime();
            if (!o.ever.includes(t.id)) { o.ever.push(t.id); try { localStorage.setItem('droneReadyTreasure', JSON.stringify(o.ever)); } catch (e) { } }
            c.msg('TREASURE! ' + o.n + ' of 10', 2); c.refresh();
          }
        }
      } },
    // ---------------------------------------------------------------------------------------------------------
    { title: 'City: cross a sky lane', start: [-4, -410, N], pilot: [-8, 1.6, -404], view: 'chase', minSpeed: 'normal',
      blurb: 'Flying cars! One sky lane runs up the middle of 8 AV at 20 m, slow cars, big gaps. Cross the lane three times through the hoops on each side. Wait for a car to pass, then go right behind it.',
      setup: (c) => Object.assign(traffic(c, [lane('z', 0, 20, -1, 5, 32, 11)]), {
        gs: [sky(c, -4.5, 20, -438, E, 1.8), sky(c, 4.5, 20, -438, E, 1.8), sky(c, 4.5, 20, -466, Wd, 1.8), sky(c, -4.5, 20, -466, Wd, 1.8), sky(c, -4.5, 20, -480, E, 1.8), sky(c, 4.5, 20, -480, E, 1.8)],
        home: c.pad(-4, -410, 0.8, 0x16a34a) }),
      steps: (c, o) => [
        { t: () => 'Arm and climb to 20 m on the WEST side of the lane (' + c.words().up + ')', hint: 'Stay on this side: if you climb into the middle of the avenue you will be IN the lane. The cars all fly north.', check: () => c.D.y > 17 && c.D.x < -2.5 },
        { t: 'Cross the sky lane through the hoops: west, east, back west and east again', hint: 'Stop in front of the hoop. Look south: when a car has just gone past, go. Cars come from behind you (the south).', gates: o.gs },
        { t: 'Come back down outside the lane and land on the green pad', hint: 'Go down on the west side, not through the lane.', check: () => c.D.landed && c.onPad(o.home) && !c.D.armed },
      ],
      anim: (c, o, dt) => trafficFrame(c, o, dt) },
    // ---------------------------------------------------------------------------------------------------------
    { title: 'City: two-way traffic', start: [28, -462, N], pilot: [22, 1.6, -460], view: 'chase', minSpeed: 'normal',
      blurb: 'Two sky lanes on 7 AV at 24 m: one going south, one going north, faster cars. Cross both lanes four times. Look BOTH ways, like crossing a street: the near lane first, then the far lane.',
      setup: (c) => Object.assign(traffic(c, [lane('z', 30, 24, 1, 7, 26, 21), lane('z', 34, 24, -1, 7, 26, 22)]), {
        gs: [sky(c, 26.5, 24, -468, E, 1.6), sky(c, 37.5, 24, -468, E, 1.6), sky(c, 37.5, 24, -480, Wd, 1.6), sky(c, 26.5, 24, -480, Wd, 1.6),
          sky(c, 26.5, 24, -492, E, 1.6), sky(c, 37.5, 24, -492, E, 1.6), sky(c, 37.5, 24, -505, Wd, 1.6), sky(c, 26.5, 24, -505, Wd, 1.6)],
        home: c.pad(28, -462, 0.8, 0x16a34a) }),
      steps: (c, o) => [
        { t: () => 'Arm and climb to 24 m on the WEST side of the avenue (' + c.words().up + ')', hint: 'The two lanes are in the middle of 7 AV. Stay near the buildings on the west side while you climb.', check: () => c.D.y > 21 && c.D.x < 28.5 },
        { t: 'Cross both lanes, four times, through the hoops', hint: 'The near lane (west) flies SOUTH, the far lane (east) flies NORTH. You can wait in the gap between the two lanes, but only for a moment.', gates: o.gs },
        { t: 'Land back on the green pad', hint: 'Come down on the west side, outside the lanes.', check: () => c.D.landed && c.onPad(o.home) && !c.D.armed },
      ],
      anim: (c, o, dt) => trafficFrame(c, o, dt) },
    // ---------------------------------------------------------------------------------------------------------
    { title: 'City: up through the traffic levels', start: [-40, -462, N], pilot: [-46, 1.6, -460], view: 'chase', minSpeed: 'normal',
      blurb: 'Three sky lanes are stacked over W 44 ST at 16 m, 22 m and 28 m, each going a different way and faster than the last. Climb straight UP through all three to the top of the glass shaft, then come back DOWN through them.',
      setup: (c) => {
        const o = traffic(c, [lane('x', -465, 16, 1, 6, 24, 31), lane('x', -465, 22, -1, 7, 24, 32), lane('x', -465, 28, 1, 8.5, 24, 33)]);
        const shaft = new c.THREE.Mesh(new c.THREE.CylinderGeometry(2.4, 2.4, 40, 24, 1, true), new c.THREE.MeshBasicMaterial({ color: 0x3df0ff, transparent: true, opacity: 0.1, depthWrite: false, side: c.THREE.DoubleSide }));
        shaft.position.set(-40, 20, -465); c.add(shaft);
        return Object.assign(o, { below: c.wp(-40, 10, -465, 2.2), home: c.pad(-40, -462, 0.8, 0x16a34a), spot: { x: -40, z: -465 } });
      },
      steps: (c, o) => [
        { t: () => 'Arm and climb to the marker BELOW the traffic (10 m) (' + c.words().up + ')', hint: 'Move over to the middle of the street first (the glass shaft), then climb.', gates: [o.below] },
        { t: 'Climb UP through all three levels to above 34 m. Stay inside the glass shaft', hint: 'Watch the lane just above you. When a car has passed, climb fast to the next gap. Hold Shift (or push the stick further) for more.', check: () => c.D.y > 34 && c.near(o.spot, 3) },
        { t: 'Now come back DOWN through the traffic to below 10 m', hint: 'Look down (CHASE view, or press C). Same idea: wait for the gap, then go.', check: () => c.D.y < 10 && c.near(o.spot, 3) },
        { t: 'Land on the green pad', check: () => c.D.landed && c.onPad(o.home) && !c.D.armed },
      ],
      tick: (c, o) => { const st = c.step(); if ((st === 1 || st === 2) && c.D.y > 12 && c.D.y < 32 && !c.near(o.spot, 4)) c.mistake('LEFT THE GLASS SHAFT', 'Go straight up and down here: drifting along the street puts you in a lane for longer.'); },
      anim: (c, o, dt) => trafficFrame(c, o, dt) },
    // ---------------------------------------------------------------------------------------------------------
    { title: 'City: rush hour chase', start: [0, -404, N], pilot: [5, 1.6, -400], view: 'chase', minSpeed: 'normal', timer: 360,
      blurb: 'RUSH HOUR. A delivery drone has broken loose! Chase it through the city: between the busy sky lanes, low over the park pond, through the SKY LOBBY, along W 43 ST and up to the helipad. It waits for you one hoop ahead. Don\'t lose it, and don\'t hit a car. 6 minutes.',
      setup: (c) => {
        const o = traffic(c, [
          lane('z', -2, 22, 1, 9, 28, 41), lane('z', 2, 22, -1, 9.5, 28, 42), lane('z', -2, 34, 1, 10.5, 30, 43), lane('z', 2, 34, -1, 11, 30, 44),
          lane('z', -66, 22, 1, 9, 30, 45), lane('z', -62, 22, -1, 9, 30, 46),
          lane('x', -467, 16, 1, 9, 30, 47), lane('x', -463, 16, -1, 9.5, 30, 48), lane('x', -467, 28, -1, 10, 30, 49), lane('x', -463, 28, 1, 10.5, 30, 50),
          lane('x', -437, 28, 1, 10, 30, 51), lane('x', -433, 28, -1, 10, 30, 52)]);
        const pts = [[0, 14, -430, N], [0, 22, -450, N], [0, 22, -478, N], [-14, 12, -495, Wd], [-32, 5, -495, Wd], [-50, 10, -478, Wd], [-64, 22, -470, S], [-64, 22, -452, S],
          [-73, 27, -450, Wd], [-87, 27, -450, Wd], [-92, 28, -437, S], [-60, 28, -435, E], [-20, 28, -435, E], [0, 40, -435, E], [0, 46, -500, N], [4, 48, -534, E]];
        o.gs = pts.map(p => sky(c, p[0], p[1], p[2], p[3], 2.2));
        o.path = pts.map(p => [p[0], p[1], p[2]]).concat([[HELIPAD.x, HELIPAD.y + 3, HELIPAD.z]]);
        o.cps = { 8: [-64, -465, S], 12: [-32, -435, E], 14: [0, -465, N] };     // where the drone restarts after a crash, once you are past that hoop
        o.run = makeRunaway(c.THREE); o.run.position.set(0, 3, -412); c.add(o.run); o.lostAt = -1;
        o.home = c.pad(0, -404, 0.8, 0x16a34a);
        return o;
      },
      steps: (c, o) => [
        { t: () => 'Arm and take off: the runaway drone is just ahead (' + c.words().up + ')', hint: 'The orange drone with a box under it. It flies off as soon as you are up.', check: () => c.D.y > 3 },
        { t: 'Chase the runaway through every sky hoop', count: true, hint: 'It waits one hoop ahead. Between the lanes on 8 AV the cars pass on BOTH sides: stay dead centre. At the crossings, cars cut across in front: look first.', gates: o.gs },
        { t: 'It has stopped on the HELIPAD. Land next to it and disarm', count: true, hint: 'Slow right down over the roof, then come straight down onto the H.', check: () => onHeli(c) },
      ],
      tick: (c, o) => {
        const gi = c.step() === 1 ? c.gi() : c.step() >= 2 ? o.gs.length : -1;
        for (const k in o.cps) if (gi >= +k) { const p = o.cps[k]; c.setStart(p[0], p[1], p[2]); }
        const r = o.run.position, far = Math.hypot(c.D.x - r.x, c.D.y - r.y, c.D.z - r.z);
        if (gi >= 0 && far > 45 && o.lostAt !== gi && !c.D.crashed) { o.lostAt = gi; c.mistake('LOST THE RUNAWAY DRONE', 'Keep it in sight: it waits one hoop ahead, so keep moving.'); }
      },
      anim: (c, o, dt) => {
        trafficFrame(c, o, dt);
        const st = c.step(), gi = st === 0 ? -1 : st === 1 ? c.gi() : o.path.length - 1;
        const tgt = o.path[Math.min(o.path.length - 1, gi + 1)], r = o.run.position;
        if (gi >= 0 || c.D.y > 3) {
          const dx = tgt[0] - r.x, dy = tgt[1] - r.y, dz = tgt[2] - r.z, d = Math.hypot(dx, dy, dz), sp = Math.min(d, 7.5 * dt);
          if (d > 0.01) { r.x += dx / d * sp; r.y += dy / d * sp; r.z += dz / d * sp; o.run.rotation.y = Math.atan2(-dx, -dz); }
        }
        o.run.position.y += Math.sin(performance.now() / 300) * 0.004;
        o.run.userData.blink.visible = Math.floor(performance.now() / 300) % 2 === 0;
      } },
  ];
}

// free fly in the city (goes at the end of the lesson list, after the other free flys)
export function cityFreeFly() {
  return { title: 'Free fly: the city', start: [0, -404, N], free: true, pilot: [5, 1.6, -400], view: 'chase', minSpeed: 'normal',
    blurb: 'No goals and no points. Explore the city: the SPIRE TOWER, the building site and its crane, the SKY LOBBY, the LIGHT WELL, the park, the elevated train and the bright crossroads. Some flying cars are about (8 AV at 22 m and 34 m, W 44 ST at 16 m and 28 m). G = VOCAB shows the names of the places.',
    setup: (c) => Object.assign(traffic(c, [lane('z', -2, 22, 1, 7, 34, 61), lane('z', 2, 22, -1, 7, 34, 62), lane('z', -2, 34, 1, 8, 40, 63), lane('z', 2, 34, -1, 8, 40, 64),
      lane('x', -467, 16, 1, 7, 36, 65), lane('x', -463, 28, -1, 8, 36, 66)]), { home: c.pad(0, -404, 0.8, 0x16a34a) }),
    steps: () => [{ t: 'Free fly the city: go anywhere', hint: 'C = view, G = VOCAB (names of places). The city ceiling is 160 m. Cars in the sky lanes can still knock you down!', check: () => false }],
    anim: (c, o, dt) => trafficFrame(c, o, dt) };
}
