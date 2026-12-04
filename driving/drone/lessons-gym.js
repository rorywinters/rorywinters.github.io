// ==========================================================
//  DRONE READY - V1 (build dr-1) - LESSONS FOR THE GYM
//  Rory (Dec 4 2026): "hoops that the drones fly through". Easy to hard: arm / take off / hover / land, hover in a box,
//  yaw, forward / back / sideways, first hoop, hoop course, figure 8, bleachers run, timed FPV lap, free fly.
//  Each location brings its own lessons file (an outdoor field and a Canadian drone-rules section can come later).
//
//  A lesson:  { title, blurb, start: [x, z, yaw], pilot?: [x, y, z], altHold?, fpvOnly?, timer?, free?, noTouch?: [things],
//               setup(ctx) -> o   (build hoops, pads, markers; o is handed to steps)
//               steps(ctx, o) -> [ step ... ]   tick?(ctx, o, dt) }
//  A step:    { t, hint, check?() | gates?: [gate ...] | hold?: { sec, cond() }, onEnter?() }   (t / hint may be functions)
//  ctx gives: hoop(x, y, z, yaw, r, opts) · wp(x, y, z, r) · pad(x, z, r, colour) · zone(x0, y0, z0, x1, y1, z1)
//             pole(x, z, h, colour, thing) · arrowSign(x, y, z, yaw, text, colour)
//             D (the drone: x y z yaw armed landed flown) · onPad(pad) · inZone(zone) · facing(yaw, deg) · mistake(t, why)
//             msg(text, s) · words() (control words for the student's controls) · flags
//  Yaw: 0 = nose to the north (toward the bleachers), +90 deg = west, -90 deg = east, 180 = south (scoreboard).
// ==========================================================
const R90 = Math.PI / 2, N = 0, E = -R90, S = Math.PI, Wd = R90;

export function gymLessons() {
  return [
    // 1 -----------------------------------------------------------------------------------------------------
    { title: 'Arm, take off, hover, land', start: [0, 5, N], altHold: true,
      blurb: 'Switch the motors on (ARM), lift off, hover for 5 seconds, fly forward to the landing pad, land on it and DISARM. ALTITUDE HOLD is on to help you (the drone holds its height by itself).',
      setup: (c) => ({ home: c.pad(0, 5, 0.6, 0x16a34a), land: c.pad(0, 0.5, 0.75, 0xffd400) }),
      steps: (c, o) => [
        { t: () => 'ARM the drone: ' + c.words().arm, hint: 'Armed = the motors are on and the props spin slowly. Keep your hands off the sticks while you arm.', check: () => c.D.armed },
        { t: () => 'Take off: ' + c.words().up + ' until the drone is over 1 metre high', hint: 'ALTITUDE HOLD is on: let the throttle go back to the middle and the drone stays at that height.', check: () => c.D.y > 1.0 },
        { t: 'HOVER between 1 and 2 metres for 5 seconds', hint: () => 'Small moves only. If it drifts, nudge ' + c.words().right + ' the other way.', hold: { sec: 5, cond: () => c.D.y > 0.8 && c.D.y < 2.1 } },
        { t: () => 'Fly FORWARD to the yellow pad: ' + c.words().fwd, hint: 'The nose (orange props, white lights) points at the bleachers. Push forward gently, let go to stop.', check: () => c.near(o.land, 1.0) },
        { t: () => 'LAND on the yellow pad: ' + c.words().down, hint: 'Come down slowly. Stop over the pad first, then lower it.', check: () => c.D.landed && c.onPad(o.land) },
        { t: () => 'DISARM: ' + c.words().arm, hint: 'Always disarm after you land: the props stop.', check: () => !c.D.armed && c.D.landed },
      ] },
    // 2 -----------------------------------------------------------------------------------------------------
    { title: 'Hover in a box', start: [0, 5, N],
      blurb: 'Take off into the see-through box and stay inside it for 10 seconds, then land back on the green pad. Now there is NO altitude hold: you hold the height with the throttle.',
      setup: (c) => ({ home: c.pad(0, 5, 0.6, 0x16a34a), box: c.zone(-1, 1.0, 1.0, 1, 2.2, 3.0) }),
      steps: (c, o) => [
        { t: () => 'Arm and take off into the BOX (' + c.words().up + ')', hint: 'No altitude hold now: throttle in the middle = hover, a bit up = climb, a bit down = sink.', check: () => c.inZone(o.box) },
        { t: 'Stay INSIDE the box for 10 seconds', hint: 'The box turns red when you are outside it. Tiny corrections, then let go.', hold: { sec: 10, cond: () => c.inZone(o.box) } },
        { t: 'Land on the green pad and disarm', hint: 'Fly back (pull the pitch stick toward you), then come down slowly.', check: () => c.D.landed && c.onPad(o.home) && !c.D.armed },
      ],
      tick: (c, o) => { o.box.mesh.material.color.setHex(c.inZone(o.box) ? 0x3dff5a : 0xff5a3d); } },
    // 3 -----------------------------------------------------------------------------------------------------
    { title: 'Yaw on the spot', start: [0, 0, N],
      blurb: 'Hover over the centre circle and turn (YAW) to face each sign: the east basket, the scoreboard, the west basket, the bleachers. Stay over the circle while you turn.',
      setup: (c) => {
        c.arrowSign(16.85, 2.45, 0, E, 'EAST', 0xd62828); c.arrowSign(0, 3.2, 10.9, S, 'SOUTH', 0x1d4ed8);
        c.arrowSign(-16.9, 2.45, 0, Wd, 'WEST', 0xca8a04); c.arrowSign(0, 3.8, -10.9, N, 'NORTH', 0x15803d);
        return { home: c.pad(0, 0, 0.7, 0x16a34a) };
      },
      steps: (c, o) => {
        const face = (yaw, name, dir) => ({ t: () => 'YAW ' + dir + ' to face the ' + name + ' sign (' + (dir === 'RIGHT' ? c.words().yawR : c.words().yawL) + ')', hint: 'Yaw turns the nose without moving the drone. Hold the nose on the sign for 1 second.', hold: { sec: 1, cond: () => c.facing(yaw, 12) && c.D.y > 0.5 } });
        return [
          { t: () => 'Arm and take off to about 1.5 metres (' + c.words().up + ')', hint: 'Stay over the green pad in the centre circle.', check: () => c.D.y > 1.0 },
          face(E, 'red EAST', 'RIGHT'), face(S, 'blue SOUTH', 'RIGHT'), face(Wd, 'yellow WEST', 'RIGHT'), face(N, 'green NORTH', 'RIGHT'),
          face(Wd, 'yellow WEST', 'LEFT'), face(N, 'green NORTH', 'RIGHT'),
          { t: 'Land on the green pad and disarm', hint: 'Nose to the bleachers again: now the sticks work the "normal" way.', check: () => c.D.landed && c.onPad(o.home) && !c.D.armed },
        ];
      },
      tick: (c, o) => { if (c.D.y > 0.5 && !c.near(o.home, 1.8)) c.mistake('DRIFTED OFF THE SPOT', 'While you yaw, use the right stick to stay over the centre circle. Only the nose should turn.'); } },
    // 4 -----------------------------------------------------------------------------------------------------
    { title: 'Forward, back and sideways', start: [0, 5.5, N],
      blurb: 'Keep the nose pointed at the bleachers the whole time. Fly FORWARD, BACK, RIGHT and LEFT to the glowing markers with the right stick only. No yaw!',
      setup: (c) => ({ home: c.pad(0, 5.5, 0.6, 0x16a34a), a: c.wp(0, 1.4, 0, 0.8), b: c.wp(0, 1.4, 5.5, 0.8), r: c.wp(5, 1.4, 5.5, 0.8), l: c.wp(-5, 1.4, 5.5, 0.8), m: c.wp(0, 1.4, 5.5, 0.8) }),
      steps: (c, o) => [
        { t: () => 'Arm and take off (' + c.words().up + ')', check: () => c.D.y > 0.8 },
        { t: () => 'FORWARD to the marker (' + c.words().fwd + ')', hint: 'Push gently, then pull back a little to stop: a drone keeps sliding.', gates: [o.a] },
        { t: () => 'BACKWARD to the marker over the start (' + c.words().back + ')', hint: 'Backward = pull the right stick toward you. The nose still points at the bleachers.', gates: [o.b] },
        { t: () => 'Slide RIGHT to the marker (' + c.words().right + ')', hint: 'Sideways is ROLL: the drone leans and slides. Don\'t yaw (turn).', gates: [o.r] },
        { t: () => 'Slide LEFT all the way to the far marker (' + c.words().left + ')', gates: [o.l] },
        { t: 'Back to the middle marker, then land on the green pad and disarm', gates: [o.m] },
        { t: 'Land on the green pad and disarm', check: () => c.D.landed && c.onPad(o.home) && !c.D.armed },
      ],
      tick: (c) => { if (c.D.y > 0.5 && !c.facing(N, 35)) c.mistake('TURNED THE NOSE', 'In this lesson keep the nose on the bleachers: move with the RIGHT stick only (pitch and roll), not yaw.'); } },
    // 5 -----------------------------------------------------------------------------------------------------
    { title: 'Your first hoop', start: [0, 6, N],
      blurb: 'One big hoop straight ahead. Line up, fly through the middle of it, then land on the yellow pad on the other side.',
      setup: (c) => ({ h: c.hoop(0, 1.6, 0, N, 0.9), land: c.pad(0, -4.5, 0.8, 0xffd400) }),
      steps: (c, o) => [
        { t: () => 'Arm and take off to the height of the hoop (about 1.6 m)', hint: 'Check the ALT number: the middle of the hoop is 1.6 m up.', check: () => c.D.y > 1.0 },
        { t: 'Fly THROUGH the hoop', hint: 'Line up first, then go slowly. In LINE OF SIGHT it\'s hard to judge depth: try CHASE view (C).', gates: [o.h] },
        { t: 'Land on the yellow pad and disarm', hint: 'Slow down before the pad: the bleachers are behind it.', check: () => c.D.landed && c.onPad(o.land) && !c.D.armed },
      ] },
    // 6 -----------------------------------------------------------------------------------------------------
    { title: 'Hoop course', start: [0, 7.5, N],
      blurb: 'Seven hoops around the gym at different heights. Fly through them IN ORDER: the next one is green with a yellow arrow over it. Then land on the yellow pad.',
      setup: (c) => ({ hs: [c.hoop(0, 1.5, 2, N), c.hoop(7, 2.1, -3, E), c.hoop(10.8, 1.3, 3.2, S), c.hoop(4, 3.0, 7, Wd), c.hoop(-6, 1.1, 6, Wd), c.hoop(-11, 2.4, -1, N), c.hoop(-4, 1.8, -4.5, E)],
        land: c.pad(4, -4.5, 0.8, 0xffd400), home: c.pad(0, 7.5, 0.6, 0x16a34a) }),
      steps: (c, o) => [
        { t: 'Through every hoop in order', hint: 'Slow is smooth, smooth is fast. Look for the yellow arrow. Hit a hoop = −1.', gates: o.hs },
        { t: 'Land on the yellow pad and disarm', check: () => c.D.landed && c.onPad(o.land) && !c.D.armed },
      ] },
    // 7 -----------------------------------------------------------------------------------------------------
    { title: 'Figure 8', start: [-4, 0, E],
      blurb: 'A figure 8 around the two pylons: through the middle hoop, around the east pylon, back through the middle, around the west pylon. Two laps. Turn with yaw AND roll together (a coordinated turn).',
      setup: (c) => {
        c.pole(7, 0, 3.2, 0xff6a13, 'A PYLON'); c.pole(-7, 0, 3.2, 0xff6a13, 'A PYLON');
        const lap = () => [c.hoop(0, 1.6, 0, E, 0.8, { both: true }), c.wp(7, 1.6, -3.5, 1.0), c.hoop(10.5, 1.6, 0, S, 0.8), c.wp(7, 1.6, 3.5, 1.0),
          c.hoop(0, 1.6, 0, E, 0.8, { both: true, shared: true }), c.wp(-7, 1.6, -3.5, 1.0), c.hoop(-10.5, 1.6, 0, S, 0.8), c.wp(-7, 1.6, 3.5, 1.0)];
        const l1 = lap(), l2 = lap();
        return { gs: [...l1, ...l2, c.hoop(0, 1.6, 0, E, 0.8, { both: true, shared: true })], home: c.pad(-4, 0, 0.6, 0x16a34a) };
      },
      steps: (c, o) => [
        { t: 'Figure 8, two laps: follow the yellow arrow', hint: 'In a turn, push the yaw AND the roll the same way: the drone banks round like a bike. Keep a steady height.', gates: o.gs },
        { t: 'Land on the green pad and disarm', check: () => c.D.landed && c.onPad(o.home) && !c.D.armed },
      ] },
    // 8 -----------------------------------------------------------------------------------------------------
    { title: 'Bleachers run', start: [-14.5, -5.5, E], pilot: [0, 1.6, 3], noTouch: ['THE BLEACHERS', 'THE BLEACHER RAIL'],
      blurb: 'Fly along the bleachers through five hanging hoops (low, higher, over the top row, higher, low), then come back OVER the top of the bleachers. Don\'t touch the bleachers at all!',
      setup: (c) => ({ gs: [c.hoop(-8, 1.3, -7.6, E, 0.6, { hang: true }), c.hoop(-4, 1.95, -8.6, E, 0.6, { hang: true }), c.hoop(0, 3.0, -10.2, E, 0.6, { hang: true }),
        c.hoop(4, 1.95, -8.6, E, 0.6, { hang: true }), c.hoop(8, 1.3, -7.6, E, 0.6, { hang: true }), c.wp(14, 2.0, -5, 1.0), c.wp(6, 3.6, -9.5, 1.0), c.wp(-6, 3.6, -9.5, 1.0)],
        home: c.pad(-14.5, -5.5, 0.7, 0x16a34a) }),
      steps: (c, o) => [
        { t: 'Through the five bleacher hoops, then back over the top', hint: 'Each row is higher: climb a little before each hoop. After the last hoop, swing out past the end rail. Touching the bleachers = −1.', gates: o.gs },
        { t: 'Land on the green pad and disarm', check: () => c.D.landed && c.onPad(o.home) && !c.D.armed },
      ] },
    // 9 -----------------------------------------------------------------------------------------------------
    { title: 'Timed lap in FPV', start: [0, 8, N], fpvOnly: true, timer: 180,
      blurb: 'FPV only (first-person view, like wearing goggles). Eight hoops, then land on the green pad. 3 minutes. Your best time is saved.',
      setup: (c) => ({ hs: [c.hoop(0, 1.6, 3, N), c.hoop(6, 2.4, -4, E), c.hoop(11.5, 1.4, -4.5, S), c.hoop(11.5, 1.6, 5, S), c.hoop(5, 3.2, 8.3, Wd), c.hoop(-6, 1.2, 8, Wd), c.hoop(-12, 2.0, 2, N), c.hoop(-6, 2.6, -5, E)],
        home: c.pad(0, 8, 0.7, 0x16a34a) }),
      steps: (c, o) => [
        { t: 'Through all eight hoops', hint: 'The camera is tilted up a little: to fly level, the horizon line sits a bit low. Look for the yellow arrow.', count: true, gates: o.hs },
        { t: 'Land on the green pad and disarm', count: true, check: () => c.D.landed && c.onPad(o.home) && !c.D.armed },
      ] },
    // free --------------------------------------------------------------------------------------------------
    { title: 'Free fly', start: [0, 5, N], free: true,
      blurb: 'No goals and no points. All the course hoops are out. Try every view, every flight mode (ACRO in Settings is for experts) and fly anywhere in the gym.',
      setup: (c) => { [c.hoop(0, 1.5, 2, N), c.hoop(7, 2.1, -3, E), c.hoop(10.8, 1.3, 3.2, S), c.hoop(4, 3.0, 7, Wd), c.hoop(-6, 1.1, 6, Wd), c.hoop(-11, 2.4, -1, N), c.hoop(-4, 1.8, -4.5, E),
        c.hoop(-5, 1.95, -8.6, E, 0.6, { hang: true }), c.hoop(0, 3.0, -10.2, E, 0.6, { hang: true })].forEach(h => h.free = true); return { home: c.pad(0, 5, 0.6, 0x16a34a) }; },
      steps: () => [{ t: 'Free fly: go anywhere', hint: 'C = view, F = flight mode, G = VOCAB. Hoops light up green when you fly through them.', check: () => false }] },
  ];
}
