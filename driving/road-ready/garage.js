// ==========================================================
//  ROAD READY - PARKING GARAGE - V1 (v2: signs clear of walls; v3: three-line look-ahead GPS)
//  A multi-level PARKADE far west of the town (x about -4000; its map area is the box
//  x -4400..-3600, z -400..400 - the rrY hook in sim.js tests exactly that box; out of sight of the
//  town, the practice lot (z 470..665) and the country road (x > 3000)).
//  Opens with ?course=garage (optional &level=learner|standard|roadtest), from the
//  SCENARIO menu ('Parking garage'), or startGarage(level). Everything is in this
//  file; sim.js only has small hooks marked 'GARAGE' (see HOOKS.md).
//
//  THE BUILDING (local metres: u = x - GX east, w = z - GZ south, y up)
//   * 4 floors: Level 1 (street level), Level 2, Level 3 and the ROOF (Level 4).
//     Floor to floor 3.0 m, 2.1 m clearance posted at the entrance.
//   * One-way aisles going round each floor (clockwise on the map): north aisle
//     EAST, east end SOUTH, south aisle WEST, west end NORTH. Arrows on the floor,
//     ONE WAY / DO NOT ENTER signs.
//   * Three two-way straight RAMPS in two ramp bays (north = up): ramp 1 (Level 1
//     to 2) and ramp 3 (Level 3 to the roof) in the west bay, ramp 2 (Level 2 to 3)
//     in the east bay. Keep right: UP lane on the east side, DOWN lane on the west.
//     Every turn onto or off a ramp is a right turn. The car and the AI cars
//     follow the ramp height (yAt(), used by sim.js rrY()).
//   * 90 degree stalls along the outer walls, 60 degree angled stalls on the
//     middle rows (one-way: park forward in), concrete columns (level numbers on
//     them), beams, ceiling lights, a pedestrian walkway with the elevator lobby
//     in the middle and crosswalks, stop signs and convex mirrors where a ramp
//     comes out at a blind corner, 10 km/h signs.
//   * Entrance and exit from a street on the east side: TAKE TICKET gate going in,
//     PAY / INSERT TICKET gate going out (button or T key), stop before the sidewalk.
//   * It is darker under the roof (the sky light is turned down; ceiling lights).
//     NIGHT and RAIN only change the roof and the street (no rain under the roof).
//  LIFE: parked cars (one instanced mesh: light for phones), cars circling the
//  aisles looking for a spot, a car going up and a car coming down the ramps,
//  cars backing out of stalls (white reverse lights first), people walking
//  between the elevator lobby and their cars. They all wait for you.
//  THE TASK (random each drive; GPS-style steps on the dash):
//   leg 1: enter, take a ticket, drive up to the level the GPS gives (or 'find
//          any open stall'), park FORWARD or REVERSE in. Parked = stopped, all of
//          the car inside the lines, within 10 degrees of straight, in Park
//          (manual: Neutral) - the same test as practicelot.js.
//   leg 2: back out (mirror + shoulder checks first), drive down the ramps to
//          Level 1, pay at the exit gate, stop before the sidewalk, turn onto the
//          street. Then the done card (time and mistakes).
//  LEVELS: Learner (green target stall and arrow, more speed leeway, one shoulder
//  check), Standard, Road test (no help, tighter speed, keep looking back while
//  reversing). PRACTICE / TEST mode (sim.js) works as everywhere else.
//  MISTAKES (each -1 through sim.js mistake(); a crash puts the car back):
//   speeding over 10 km/h; wrong way on a one-way aisle; wrong lane / into the
//   oncoming lane on a ramp; not stopping at a stop sign; hitting a wall, curb,
//   column, parked car, car or person; not yielding to a person walking or to a
//   car backing out; backing up without mirror and shoulder checks; parked over
//   the line; not stopping at a gate arm; not stopping before the sidewalk; no
//   signal turning in or out; no headlights at night outside.
//
//  SOURCES (MPI Driver's Handbook, https://apps.mpi.mb.ca/comms/drivershandbook/,
//  written from knowledge - no web access while building this; check against the
//  current handbook):
//   - Parking pointers / angle parking / reverse angle parking pages (the same
//     steps practicelot.js uses): park inside the lines, straight, in Park.
//   - Backing up: check mirrors, shoulder check both ways, look back over your
//     shoulder while you reverse, back slowly. CHECK: wording of the handbook's
//     'backing' section.
//   - Stop signs: a full stop at the stop line, then look and go when safe.
//   - Pedestrians: yield to people walking. In a parking lot or parkade people
//     walk between cars, so drive slowly and expect them anywhere.
//   - Leaving a driveway, lane or parking lot: stop before the sidewalk and yield
//     to people on it. CHECK: handbook section on driveways / crossing sidewalks.
//   - Signals: signal before you turn (into and out of the parkade).
//   - Keep right on a two-way road (two-way ramps here).
//   - Headlights: required at night (CHECK: the exact handbook times). Inside a
//     lit parkade they are NOT counted as a mistake here, only a tip. CHECK.
//   - 10 km/h, one-way aisles, the gate arm and the 2.1 m clearance are the
//     parkade owner's posted rules, not handbook rules. CHECK: Rory may want a
//     different limit (many Winnipeg parkades post 10 or 15 km/h).
//  sim.js calls makeGarage(api) once; then GA.step(dt) every sim step while
//  GA.active, GA.hud() after hud(), GA.reset() / GA.stop() from reset(), and
//  window.RR_GARAGE.y(x, z) from rrY() for the road height.
//  Units: metres, seconds. x = east, z = south, y = up (same as sim.js).
// ==========================================================
import * as THREE from 'three';

export function makeGarage(api) {
  const { scene, P } = api;
  const $ = (id) => document.getElementById(id);
  const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const deg = (r) => r * 180 / Math.PI;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const clock = (t) => { t = Math.max(0, Math.round(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };

  // ---------- layout ----------
  const GX = -4000, GZ = 0;                     // centre of the building (world)
  const H = 3.0, SLAB = 0.25, NL = 4;           // floor to floor, slab thickness, floors (0 = Level 1 ... 3 = roof)
  const BX = 40, BW = 22, WALL_IN = 21.65;      // building half sizes; inside face of the long walls
  const END = 34;                               // end aisles |u| 34..40
  const A0 = 10, A1 = 16;                       // aisles |w| 10..16 (north aisle eastbound, south aisle westbound)
  const WALKW = 4.4, RW = 10;                   // walkway |w| < 4.4, ramps run w -10..10
  const BAYS = [{ u0: -26, u1: -18 }, { u0: 18, u1: 26 }];
  BAYS.forEach(b => { b.uc = (b.u0 + b.u1) / 2; });
  const RAMPS = [{ bay: 0, lo: 0 }, { bay: 1, lo: 1 }, { bay: 0, lo: 2 }];
  const ST = { u0: 53, u1: 65, uc: 59 };        // the street (east of the building), two-way
  const SIDEW = [50, 53];                       // sidewalk along the street (west side)
  const LANE_IN = [10, 16], LANE_OUT = [-16, -10];
  const GATE_IN = { u: 46.0, lane: LANE_IN, dir: -1, label: 'TAKE TICKET', open: 0, want: false, passed: false };
  const GATE_OUT = { u: 45.0, lane: LANE_OUT, dir: 1, label: 'PAY / INSERT TICKET', open: 0, want: false, passed: false };
  const WALK_STOP_U = 49.7;                     // the stop line before the sidewalk (exit lane)
  const LIMIT = 10, ST_LIMIT = 50;
  const LV_NAME = ['Level 1', 'Level 2', 'Level 3', 'the Roof (Level 4)'], LV_SHORT = ['1', '2', '3', 'ROOF'];
  const LV_COL = ['#2c6cb5', '#2e9e4f', '#e07b1a', '#8e44ad'];
  const LEVELS = {
    learner: { name: 'Learner', tol: 4, hold: 2.0, bothShoulders: false, lookBack: false, help: true },
    standard: { name: 'Standard', tol: 3, hold: 1.5, bothShoulders: true, lookBack: false, help: false },
    roadtest: { name: 'Road test', tol: 2, hold: 1.0, bothShoulders: true, lookBack: true, help: false },
  };
  const SW = 2.75, LINE_HW = 0.06, ALIGN = 10;
  const ANG = 60 * Math.PI / 180, ALEN = (A0 - WALKW) / Math.sin(ANG), ASTEP = SW / Math.sin(ANG);

  // ramp height: linear in the middle with gentle transitions at both ends (RA of the length each)
  const RA = 0.15, RK = 1 / (1 - RA);
  function prof(t) {
    t = clamp(t, 0, 1);
    if (t < RA) return RK * t * t / (2 * RA);
    if (t > 1 - RA) return 1 - RK * (1 - t) * (1 - t) / (2 * RA);
    return RK * (t - RA / 2);
  }
  const rampY = (R, w) => (R.lo + prof((RW - w) / (2 * RW))) * H;     // every ramp rises going NORTH (w down)
  const bayOf = (u) => BAYS.findIndex(b => u >= b.u0 && u <= b.u1);
  // the end of a bay that is open on floor L: 'S' (a ramp starts here), 'N' (a ramp arrives here) or null
  function openEnd(b, L) {
    for (const R of RAMPS) if (R.bay === b) { if (R.lo === L) return 'S'; if (R.lo + 1 === L) return 'N'; }
    return null;
  }
  const rampFor = (b, L) => RAMPS.findIndex(R => R.bay === b && (R.lo === L || R.lo + 1 === L));

  // ---------- state ----------
  const G = {
    active: false, level: 'standard', lvl: 0, ramp: -1, covered: false, phase: 'street_in', leg: 1,
    task: null, safe: [], graceT: 0, flags: {}, stopsSt: [], walkers: [], cars: [], backer: null, backerCool: 0,
    mirT: -99, shL: -99, shR: -99, reversing: false, fwdSince: 99, lastRevT: -99, revBlind: 0,
    overT: 0, wrongD: 0, darkT: 0, prevGear: 'P', lvlSeen: -1, tipLights: false, sigIn: false, finished: false,
  };
  const GA = { G, RAMPS, BAYS, H, GX, GZ, get active() { return G.active; }, get covered() { return G.covered; } };

  // ---------- materials ----------
  const M = (c, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.9, side: THREE.DoubleSide }, extra));
  const MT = {
    floor: M(0x76787c), conc: M(0xa6a39b), col: M(0xb7b3aa), ceil: M(0x9a978f, { emissive: 0x2a2a28 }), beam: M(0x8c8981, { emissive: 0x1c1c1a }),
    asph: M(0x3d3f44), walk: M(0xb9b7ae), curb: M(0xd6d3c8), grass: M(0x5f8f45), white: M(0xeeeeee), yellow: M(0xf2c230),
    post: M(0x8a8f96, { metalness: 0.4 }), dark: M(0x2a2c30), glass: M(0x1d2a38, { roughness: 0.2 }), bldg: M(0xb8a58c), bldg2: M(0x8e9aa6),
    mirror: M(0xdfe8f0, { roughness: 0.08, metalness: 0.85 }), orange: M(0xff8a1a), black: M(0x151515),
    lamp: new THREE.MeshBasicMaterial({ color: 0xfff4d6, side: THREE.DoubleSide }),
    lvl: LV_COL.map(c => M(new THREE.Color(c).getHex(), { roughness: 0.7 })),
  };
  const root = new THREE.Group(); root.name = 'garage'; root.position.set(GX, 0, GZ); scene.add(root);

  // ---------- merged geometry (one mesh per material: light for phones) ----------
  const GEO = new Map();
  const push = (m, ...v) => { if (!GEO.has(m)) GEO.set(m, []); const a = GEO.get(m); for (const p of v) a.push(p[0], p[1], p[2]); };
  const tri = (m, a, b, c) => push(m, a, b, c);
  const quad = (m, a, b, c, d) => push(m, a, b, c, a, c, d);
  function boxA(m, x0, x1, y0, y1, z0, z1) {
    if (x0 > x1) [x0, x1] = [x1, x0]; if (z0 > z1) [z0, z1] = [z1, z0];
    quad(m, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]);
    quad(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);
    quad(m, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]);
    quad(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
    quad(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
    quad(m, [x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]);
  }
  const flatQ = (m, pts, y) => quad(m, ...pts.map(([u, w]) => [u, y, w]));
  function strip(m, a, b, hw, y) {           // a painted strip from a to b (local [u, w]), half width hw
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1, nx = -dz / L * hw, nz = dx / L * hw;
    flatQ(m, [[a[0] - nx, a[1] - nz], [a[0] + nx, a[1] + nz], [b[0] + nx, b[1] + nz], [b[0] - nx, b[1] - nz]], y);
  }
  function arrowPaint(m, u, w, dir, yFn, len = 3.2) {   // a floor arrow pointing along dir ([du, dw], unit); yFn(u, w) = paint height
    const r = [-dir[1], dir[0]], P2 = (a, b) => [u + dir[0] * a + r[0] * b, w + dir[1] * a + r[1] * b], V3 = ([a, b]) => [a, yFn(a, b), b];
    quad(m, ...[P2(-len / 2, -0.16), P2(-len / 2, 0.16), P2(len / 2 - 0.9, 0.16), P2(len / 2 - 0.9, -0.16)].map(V3));
    tri(m, ...[P2(len / 2, 0), P2(len / 2 - 1.0, 0.55), P2(len / 2 - 1.0, -0.55)].map(V3));
  }
  function disc(m, cx, cy, cz, yaw, r, n = 12) {      // a vertical disc facing yaw (convex mirrors)
    const ax = Math.cos(yaw), az = -Math.sin(yaw);
    for (let k = 0; k < n; k++) {
      const a0 = k / n * Math.PI * 2, a1 = (k + 1) / n * Math.PI * 2;
      tri(m, [cx, cy, cz], [cx + ax * r * Math.cos(a0), cy + r * Math.sin(a0), cz + az * r * Math.cos(a0)], [cx + ax * r * Math.cos(a1), cy + r * Math.sin(a1), cz + az * r * Math.cos(a1)]);
    }
  }
  function buildGeo(parent = root) {
    for (const [m, arr] of GEO) {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); g.computeVertexNormals();
      parent.add(new THREE.Mesh(g, m));
    }
    GEO.clear();
  }
  // textured planes (signs), merged per texture
  const TGEO = new Map();
  function canvasTex(w, h, draw) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  function plane(tex, cx, cy, cz, yaw, w, h, back = true) {   // facing direction yaw (normal = (sin yaw, cos yaw)); plate behind it
    if (!TGEO.has(tex)) TGEO.set(tex, { pos: [], uv: [] });
    const T = TGEO.get(tex), rx = Math.cos(yaw) * w / 2, rz = -Math.sin(yaw) * w / 2, nx = Math.sin(yaw) * 0.012, nz = Math.cos(yaw) * 0.012;
    const v = [[cx - rx + nx, cy - h / 2, cz - rz + nz, 0, 0], [cx + rx + nx, cy - h / 2, cz + rz + nz, 1, 0], [cx + rx + nx, cy + h / 2, cz + rz + nz, 1, 1], [cx - rx + nx, cy + h / 2, cz - rz + nz, 0, 1]];
    for (const i of [0, 1, 2, 0, 2, 3]) { T.pos.push(v[i][0], v[i][1], v[i][2]); T.uv.push(v[i][3], v[i][4]); }
    if (back) {                                     // a thin grey plate behind (so the back of a sign is not mirror writing)
      const bx = -nx * 2, bz = -nz * 2, a = [cx - rx + bx, cz - rz + bz], b = [cx + rx + bx, cz + rz + bz];
      quad(MT.post, [a[0], cy - h / 2, a[1]], [b[0], cy - h / 2, b[1]], [b[0], cy + h / 2, b[1]], [a[0], cy + h / 2, a[1]]);
    }
  }
  function buildTex(parent = root) {
    for (const [tex, T] of TGEO) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(T.pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T.uv, 2));
      parent.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide })));
    }
    TGEO.clear();
  }

  // ---------- sign textures ----------
  const oct = (g, cx, cy, r) => { g.beginPath(); for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4; g.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } g.closePath(); };
  const TX = {
    stop: canvasTex(256, 256, (g, w) => { g.fillStyle = '#fff'; oct(g, w / 2, w / 2, 124); g.fill(); g.fillStyle = '#c8102e'; oct(g, w / 2, w / 2, 114); g.fill();
      g.fillStyle = '#fff'; g.font = 'bold 78px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STOP', w / 2, w / 2 + 4); }),
    max10: canvasTex(192, 256, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12);
      g.fillStyle = '#111'; g.textAlign = 'center'; g.font = 'bold 30px Arial'; g.fillText('MAXIMUM', w / 2, 52); g.font = 'bold 110px Arial'; g.fillText('10', w / 2, 170); g.font = 'bold 30px Arial'; g.fillText('km/h', w / 2, 220); }),
    oneWay: canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#111'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(6, 6, w - 12, h - 12); g.fillStyle = '#111';
      g.beginPath(); g.moveTo(w / 2, 14); g.lineTo(w / 2 + 34, 52); g.lineTo(w / 2 + 12, 52); g.lineTo(w / 2 + 12, 76); g.lineTo(w / 2 - 12, 76); g.lineTo(w / 2 - 12, 52); g.lineTo(w / 2 - 34, 52); g.closePath(); g.fill();
      g.font = 'bold 34px Arial'; g.textAlign = 'center'; g.fillText('ONE WAY', w / 2, 112); }),
    noEntry: canvasTex(256, 256, (g, w) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(w / 2, w / 2, 124, 0, 7); g.fill(); g.fillStyle = '#c8102e'; g.beginPath(); g.arc(w / 2, w / 2, 116, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.fillRect(36, w / 2 - 22, w - 72, 44); g.font = 'bold 26px Arial'; g.textAlign = 'center'; g.fillText('DO NOT', w / 2, 86); g.fillText('ENTER', w / 2, 190); }),
    up: (L) => canvasTex(512, 128, (g, w, h) => { g.fillStyle = '#1d6b35'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(5, 5, w - 10, h - 10);
      g.fillStyle = '#fff'; g.font = 'bold 50px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('↑ UP to ' + (L === 3 ? 'ROOF' : 'LEVEL ' + (L + 1)), w / 2, h / 2 + 2); }),
    down: canvasTex(512, 128, (g, w, h) => { g.fillStyle = '#1f4e79'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(5, 5, w - 10, h - 10);
      g.fillStyle = '#fff'; g.font = 'bold 50px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('↓ DOWN · EXIT', w / 2, h / 2 + 2); }),
    exit: canvasTex(512, 128, (g, w, h) => { g.fillStyle = '#1f4e79'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(5, 5, w - 10, h - 10);
      g.fillStyle = '#fff'; g.font = 'bold 54px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EXIT →', w / 2, h / 2 + 2); }),
    lvl: [0, 1, 2, 3].map(L => canvasTex(128, 192, (g, w, h) => { g.fillStyle = LV_COL[L]; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = 'bold 26px Arial'; g.fillText('LEVEL', w / 2, 30); g.font = 'bold ' + (L === 3 ? 44 : 110) + 'px Arial'; g.fillText(L === 3 ? 'ROOF' : String(L + 1), w / 2, 118); })),
    banner: [0, 1, 2, 3].map(L => canvasTex(512, 128, (g, w, h) => { g.fillStyle = LV_COL[L]; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 64px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(L === 3 ? 'ROOF · LEVEL 4' : 'LEVEL ' + (L + 1), w / 2, h / 2 + 3); })),
    clear: canvasTex(512, 96, (g, w, h) => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? '#111' : '#f5c400'; g.beginPath(); g.moveTo(k * 40 - 30, h); g.lineTo(k * 40 + 10, 0); g.lineTo(k * 40 + 40, 0); g.lineTo(k * 40, h); g.fill(); }
      g.fillStyle = '#f5c400'; g.fillRect(110, 14, 292, 68); g.fillStyle = '#111'; g.font = 'bold 44px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CLEARANCE 2.1 m', w / 2, h / 2 + 2); }),
    parkade: canvasTex(512, 160, (g, w, h) => { g.fillStyle = '#1f4e79'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(14, 14, 132, 132); g.fillStyle = '#1f4e79';
      g.font = 'bold 120px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', 80, 86); g.fillStyle = '#fff'; g.font = 'bold 62px Arial'; g.fillText('PARKADE', 330, 62);
      g.font = 'bold 30px Arial'; g.fillText('PUBLIC PARKING · 10 km/h', 330, 120); }),
    inn: canvasTex(256, 96, (g, w, h) => { g.fillStyle = '#1d6b35'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 46px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('← ENTER', w / 2, h / 2 + 2); }),
    lights: canvasTex(384, 128, (g, w, h) => { g.fillStyle = '#f5c400'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 6; g.strokeRect(5, 5, w - 10, h - 10); g.fillStyle = '#111';
      g.font = 'bold 36px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TURN ON', w / 2, 44); g.fillText('HEADLIGHTS', w / 2, 88); }),
    elev: canvasTex(384, 96, (g, w, h) => { g.fillStyle = '#20303f'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 40px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ELEVATOR · STAIRS', w / 2, h / 2 + 2); }),
    door: canvasTex(128, 192, (g, w, h) => { g.fillStyle = '#c0c6cc'; g.fillRect(0, 0, w, h); g.fillStyle = '#8b939b'; g.fillRect(8, 8, w / 2 - 10, h - 8); g.fillRect(w / 2 + 2, 8, w / 2 - 10, h - 8); g.fillStyle = '#333'; g.fillRect(w / 2 - 1, 8, 2, h - 8); }),
    ticket: canvasTex(128, 192, (g, w, h) => { g.fillStyle = '#1f4e79'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 26px Arial'; g.textAlign = 'center'; g.fillText('TICKET', w / 2, 40);
      g.fillStyle = '#4dff66'; g.fillRect(34, 70, 60, 34); g.fillStyle = '#111'; g.fillRect(30, 130, 68, 10); }),
    pay: canvasTex(128, 192, (g, w, h) => { g.fillStyle = '#7a1f1f'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 30px Arial'; g.textAlign = 'center'; g.fillText('PAY', w / 2, 40);
      g.fillStyle = '#9fd0ff'; g.fillRect(24, 62, 80, 44); g.fillStyle = '#111'; g.fillRect(30, 130, 68, 10); }),
    yieldPed: canvasTex(256, 256, (g, w) => { g.fillStyle = '#f5c400'; g.beginPath(); g.moveTo(w / 2, 6); g.lineTo(w - 6, w / 2); g.lineTo(w / 2, w - 6); g.lineTo(6, w / 2); g.closePath(); g.fill();
      g.fillStyle = '#111'; g.font = 'bold 28px Arial'; g.textAlign = 'center'; g.fillText('YIELD TO', w / 2, 112); g.fillText('PEOPLE', w / 2, 146); g.fillText('WALKING', w / 2, 180); }),
  };
  const TX_UP = [0, 1, 2].map(L => TX.up(L + 1));

  // ==========================================================
  // ---------- BUILD 1: the street, the driveways and the land round it ----------
  // ==========================================================
  {
    const grass = new THREE.Mesh(new THREE.PlaneGeometry(700, 700), MT.grass);
    grass.rotation.x = -Math.PI / 2; grass.position.set(20, -0.03, 0); root.add(grass);
    boxA(MT.asph, ST.u0, ST.u1, -0.03, 0.0, -340, 340);                                         // the street
    for (let w = -330; w < 330; w += 9) strip(MT.yellow, [ST.uc, w], [ST.uc, w + 3], 0.07, 0.012);   // dashed centre line
    const cuts = [[-340, LANE_OUT[0]], [LANE_OUT[1], LANE_IN[0]], [LANE_IN[1], 340]];
    for (const [w0, w1] of cuts) boxA(MT.walk, SIDEW[0], SIDEW[1], 0, 0.15, w0, w1);          // sidewalk, dropped where the driveways cross
    boxA(MT.walk, ST.u1, ST.u1 + 3, 0, 0.15, -340, 340);
    for (const L of [LANE_OUT, LANE_IN]) { boxA(MT.walk, SIDEW[0], SIDEW[1], -0.01, 0.02, L[0], L[1]); boxA(MT.asph, BX, SIDEW[0], -0.02, 0.005, L[0], L[1]); }
    boxA(MT.curb, BX, SIDEW[0], 0, 0.16, LANE_OUT[1], LANE_IN[0]);                               // island between the two driveways
    boxA(MT.grass, BX + 0.3, SIDEW[0] - 0.3, 0.16, 0.18, LANE_OUT[1] + 0.3, LANE_IN[0] - 0.3);
    boxA(MT.curb, 44, SIDEW[0], 0, 0.16, LANE_IN[1], LANE_IN[1] + 1.6);                          // ticket machine island (driver's side going in)
    boxA(MT.curb, BX, 46.5, 0, 0.16, LANE_OUT[0] - 1.6, LANE_OUT[0]);                              // pay machine island (driver's side going out)
    strip(MT.white, [WALK_STOP_U, LANE_OUT[0] + 0.3], [WALK_STOP_U, LANE_OUT[1] - 0.3], 0.25, 0.02);   // stop line before the sidewalk
    arrowPaint(MT.white, 42.5, -13, [1, 0], () => 0.02); arrowPaint(MT.white, 48.5, 13, [-1, 0], () => 0.02);
    for (const [u0, u1, w0, w1, h, m] of [[72, 96, -70, -30, 12, MT.bldg], [72, 92, -18, 20, 7, MT.bldg2], [72, 100, 34, 80, 16, MT.bldg], [-20, 30, -95, -60, 9, MT.bldg2], [-30, 35, 58, 96, 6, MT.bldg]])
      boxA(m, u0, u1, 0, h, w0, w1);
    // PARKADE pylon sign on the island, facing the street
    boxA(MT.post, 47.9, 48.1, 0, 3.6, -2.6, -2.4); boxA(MT.post, 47.9, 48.1, 0, 3.6, 2.4, 2.6);
    plane(TX.parkade, 48.1, 3.4, 0, Math.PI / 2, 5.6, 1.75);
    plane(TX.inn, 48.1, 2.05, 0, Math.PI / 2, 2.2, 0.8);
    // clearance bar over the entrance driveway (a 'headache bar' hung at 2.1 m)
    boxA(MT.post, 49.4, 49.6, 0, 2.9, 9.55, 9.75); boxA(MT.post, 49.4, 49.6, 0, 2.9, 16.25, 16.45);
    boxA(MT.post, 49.4, 49.6, 2.75, 2.9, 9.55, 16.45);
    plane(TX.clear, 49.62, 2.28, 13, Math.PI / 2, 6.0, 0.36);
    // 10 km/h sign on the ticket island; DO NOT ENTER at the exit driveway (facing the street)
    boxA(MT.post, 49.0, 49.08, 0, 2.3, 16.9, 16.98); plane(TX.max10, 49.1, 2.2, 16.94, Math.PI / 2, 0.6, 0.8);
    boxA(MT.post, 51.6, 51.68, 0, 2.3, -9.35, -9.27); plane(TX.noEntry, 51.7, 2.2, -9.31, Math.PI / 2, 0.75, 0.75);
    boxA(MT.post, 51.6, 51.68, 0, 2.3, 9.27, 9.35); plane(TX.lights, 51.7, 2.2, 9.31, Math.PI / 2, 1.2, 0.4);
    plane(TX.exit, BX - 0.4, 2.45, -13, -Math.PI / 2, 1.6, 0.4);                                       // inside, over the exit
    plane(TX.noEntry, BX - 0.3, 2.35, 9.3, -Math.PI / 2, 0.6, 0.6);                                    // inside, beside the entrance: cars going out the wrong way
  }

  // ==========================================================
  // ---------- BUILD 2: floors, ramps, walls, columns, beams ----------
  // ==========================================================
  const COL_U = []; for (let k = 0; k <= 8; k++) COL_U.push(-33 + 8.25 * k);       // column lines (every 3 stalls)
  const COLS = [];                                                                   // columns you can hit: { L, u, w }
  function slab(L, u0, u1, w0, w1) {
    const y = L * H, yb = y - SLAB;
    quad(MT.floor, [u0, y, w0], [u1, y, w0], [u1, y, w1], [u0, y, w1]);
    if (L > 0) {
      quad(MT.ceil, [u0, yb, w0], [u1, yb, w0], [u1, yb, w1], [u0, yb, w1]);
      quad(MT.conc, [u0, yb, w0], [u1, yb, w0], [u1, y, w0], [u0, y, w0]); quad(MT.conc, [u0, yb, w1], [u1, yb, w1], [u1, y, w1], [u0, y, w1]);
      quad(MT.conc, [u0, yb, w0], [u0, yb, w1], [u0, y, w1], [u0, y, w0]); quad(MT.conc, [u1, yb, w0], [u1, yb, w1], [u1, y, w1], [u1, y, w0]);
    }
  }
  for (let L = 0; L < NL; L++) {
    const us = [-BX, BAYS[0].u0, BAYS[0].u1, BAYS[1].u0, BAYS[1].u1, BX];
    for (let i = 0; i < us.length - 1; i++) {
      const u0 = us[i], u1 = us[i + 1], b = bayOf((u0 + u1) / 2);
      if (b >= 0 && openEnd(b, L)) { slab(L, u0, u1, -BW, -RW); slab(L, u0, u1, RW, BW); } else slab(L, u0, u1, -BW, BW);
    }
  }
  // ramps: surface, underside, double yellow line, lane arrows, wall lights
  RAMPS.forEach((R) => {
    const b = BAYS[R.bay], ua = b.u0 + 0.4, ub = b.u1 - 0.4;
    for (let w = -RW; w < RW - 0.01; w += 0.5) {
      const ya = rampY(R, w), yb = rampY(R, w + 0.5);
      quad(MT.floor, [ua, ya, w], [ub, ya, w], [ub, yb, w + 0.5], [ua, yb, w + 0.5]);
      quad(MT.ceil, [ua, ya - SLAB, w], [ub, ya - SLAB, w], [ub, yb - SLAB, w + 0.5], [ua, yb - SLAB, w + 0.5]);
      for (const du of [-0.13, 0.13]) quad(MT.yellow, [b.uc + du - 0.05, ya + 0.015, w], [b.uc + du + 0.05, ya + 0.015, w], [b.uc + du + 0.05, yb + 0.015, w + 0.5], [b.uc + du - 0.05, yb + 0.015, w + 0.5]);
    }
    for (const w of [-4.5, 4.5]) {
      arrowPaint(MT.white, b.uc + 1.8, w, [0, -1], (u, ww) => rampY(R, ww) + 0.02);    // UP lane: north
      arrowPaint(MT.white, b.uc - 1.8, -w, [0, 1], (u, ww) => rampY(R, ww) + 0.02);    // DOWN lane: south
    }
    for (let w = -7; w <= 7; w += 7) for (const [u, s] of [[b.u0 + 0.4, 1], [b.u1 - 0.4, -1]]) {
      const y = rampY(R, w) + 2.1; boxA(MT.lamp, u, u + s * 0.08, y, y + 0.12, w - 0.6, w + 0.6);
    }
  });
  // ramp bay walls: full height along both sides (a ramp 'shaft'); end walls where a floor has no ramp opening
  BAYS.forEach((b, bi) => {
    const top = openEnd(bi, NL - 1) ? (NL - 1) * H + 1.05 : (NL - 1) * H;
    boxA(MT.conc, b.u0, b.u0 + 0.4, 0, top, -RW, RW); boxA(MT.conc, b.u1 - 0.4, b.u1, 0, top, -RW, RW);
    for (let L = 0; L < NL; L++) {
      const e = openEnd(bi, L), y0 = L * H, y1 = L === NL - 1 ? y0 + 1.05 : (L + 1) * H - SLAB;
      if (e) {
        if (e === 'S') boxA(MT.conc, b.u0, b.u1, y0, y1, -RW, -RW + 0.3); else boxA(MT.conc, b.u0, b.u1, y0, y1, RW - 0.3, RW);
      } else if (L === 0) { boxA(MT.conc, b.u0, b.u1, 0, H - SLAB, -RW, -RW + 0.3); boxA(MT.conc, b.u0, b.u1, 0, H - SLAB, RW - 0.3, RW); }
      else if (L === NL - 1) { boxA(MT.curb, b.u0 + 0.4, b.u1 - 0.4, y0, y0 + 0.45, -RW, RW); boxA(MT.grass, b.u0 + 0.6, b.u1 - 0.6, y0 + 0.45, y0 + 0.47, -RW + 0.2, RW - 0.2); }
    }
  });
  // outside walls (parapets), perimeter columns, inside columns with level numbers, beams, lights
  for (let L = 0; L < NL; L++) {
    const y0 = L * H, yc = (L + 1) * H - SLAB, top = L === NL - 1;
    boxA(MT.conc, -BX, BX, y0, y0 + 1.05, -BW, -WALL_IN); boxA(MT.conc, -BX, BX, y0, y0 + 1.05, WALL_IN, BW);
    boxA(MT.conc, -BX, -BX + 0.35, y0, y0 + 1.05, -BW, BW);
    if (L === 0) for (const [w0, w1] of [[-BW, LANE_OUT[0]], [LANE_OUT[1], LANE_IN[0]], [LANE_IN[1], BW]]) boxA(MT.conc, BX - 0.35, BX, 0, 1.05, w0, w1);
    else boxA(MT.conc, BX - 0.35, BX, y0, y0 + 1.05, -BW, BW);
    if (top) {      // the roof: light poles on the walkway, no ceiling
      for (const u of [-30, -10, 10, 30]) { boxA(MT.post, u - 0.08, u + 0.08, y0 + 0.15, y0 + 6.2, -0.08, 0.08); boxA(MT.lamp, u - 0.6, u + 0.6, y0 + 6.0, y0 + 6.15, -0.25, 0.25); }
      continue;
    }
    for (const u of COL_U) {
      for (const s of [-1, 1]) boxA(MT.col, u - 0.25, u + 0.25, y0 + 1.05, yc, s * (BW - 0.5), s * BW);
      for (const s of [-1, 1]) {
        COLS.push({ L, u, w: s * 16.25 });
        boxA(MT.col, u - 0.225, u + 0.225, y0, yc, s * 16.025, s * 16.475);
        plane(TX.lvl[L], u, y0 + 1.5, s * 16.025, s < 0 ? 0 : Math.PI, 0.4, 0.6, false);              // level number facing the aisle
        plane(TX.lvl[L], u, y0 + 1.5, s * 16.475, s < 0 ? Math.PI : 0, 0.4, 0.6, false);              // and the stall
        boxA(MT.lvl[L], u - 0.23, u + 0.23, y0 + 0.05, y0 + 0.35, s * 16.02, s * 16.48);              // coloured foot (easier to see low down)
        if (bayOf(u) < 0 && Math.abs(u) > 3.5) boxA(MT.col, u - 0.225, u + 0.225, y0 + 0.15, yc, s * 3.8, s * 4.25);   // walkway columns
      }
    }
    for (const w of [-16.25, -4.6, 4.6, 16.25]) for (const s of [-1, 1]) boxA(MT.col, s * (BX - 0.5), s * BX, y0 + 1.05, yc, w - 0.25, w + 0.25);
    // beams under the floor above (not over the ramp holes)
    for (const u of COL_U) {
      const b = bayOf(u), hole = b >= 0 && openEnd(b, L + 1), yb = yc - 0.45;
      if (hole) { boxA(MT.beam, u - 0.2, u + 0.2, yb, yc, -BW, -RW); boxA(MT.beam, u - 0.2, u + 0.2, yb, yc, RW, BW); }
      else boxA(MT.beam, u - 0.2, u + 0.2, yb, yc, -BW, BW);
    }
    // ceiling lights over the aisles and the stall rows
    const lamp = (u, w, along) => along === 'u' ? boxA(MT.lamp, u - 0.7, u + 0.7, yc - 0.1, yc - 0.03, w - 0.12, w + 0.12) : boxA(MT.lamp, u - 0.12, u + 0.12, yc - 0.1, yc - 0.03, w - 0.7, w + 0.7);
    for (let u = -36; u <= 36; u += 6) { lamp(u + 1.5, -13, 'u'); lamp(u + 1.5, 13, 'u'); }
    for (const w of [-18, -6, 6, 18]) for (const s of [-1, 1]) lamp(s * 37, w, 'w');
    for (const u of [-30, -12, -4, 4, 12, 30]) for (const w of [-19, -7.2, 7.2, 19]) if (bayOf(u) < 0) lamp(u, w, 'u');
  }
  // walkway (raised), the walkway out to each aisle, the elevator / stair lobby
  for (let L = 0; L < NL; L++) {
    const y = L * H;
    for (const [u0, u1] of [[-END, BAYS[0].u0], [BAYS[0].u1, BAYS[1].u0], [BAYS[1].u1, END]]) {
      boxA(MT.walk, u0, u1, y, y + 0.15, -WALKW, WALKW);
      for (const s of [-1, 1]) strip(MT.yellow, [u0, s * (WALKW - 0.08)], [u1, s * (WALKW - 0.08)], 0.06, y + 0.155);
    }
    for (const s of [-1, 1]) {
      boxA(MT.walk, -2, 2, y, y + 0.15, s * WALKW, s * A0);
      for (const u of [-1.92, 1.92]) strip(MT.yellow, [u, s * WALKW], [u, s * A0], 0.06, y + 0.155);
      strip(MT.yellow, [-2, s * (A0 - 0.08)], [2, s * (A0 - 0.08)], 0.06, y + 0.155);
      for (let w = A0 + 0.5; w < A1 - 0.2; w += 1.0) flatQ(MT.white, [[-1.5, s * w - 0.25], [1.5, s * w - 0.25], [1.5, s * w + 0.25], [-1.5, s * w + 0.25]], y + 0.015);   // crosswalk
      // yield-to-people sign at the walkway corner, facing the cars coming along this aisle
      const fu = s < 0 ? -2.3 : 2.3, yaw = s < 0 ? -Math.PI / 2 : Math.PI / 2;
      boxA(MT.post, fu - 0.04, fu + 0.04, y + 0.15, y + 1.7, s * (A0 - 0.3) - 0.04, s * (A0 - 0.3) + 0.04);
      plane(TX.yieldPed, fu + (s < 0 ? -0.05 : 0.05), y + 1.75, s * (A0 - 0.3), yaw, 0.65, 0.65);
    }
  }
  boxA(MT.conc, -3, 3, 0, (NL - 1) * H + 3.2, -2.5, 2.5);
  for (let L = 0; L < NL; L++) for (const s of [-1, 1]) {
    plane(TX.door, 0, L * H + 1.25, s * 2.5, s < 0 ? Math.PI : 0, 1.6, 2.2, false);
    plane(TX.elev, 0, L * H + 2.5, s * 2.5, s < 0 ? Math.PI : 0, 2.4, 0.6, false);
  }
  // stall rows: wheel stops at the back of the 90 degree stalls
  for (let L = 0; L < NL; L++) for (let k = 0; k < 24; k++) for (const s of [-1, 1]) {
    const u = -33 + SW * (k + 0.5); boxA(MT.curb, u - 0.9, u + 0.9, L * H, L * H + 0.12, s * 20.75, s * 20.95);
  }

  // ---------- stalls (local shapes, the same on every floor) ----------
  const LINES = [], SHAPES = [];
  const addLine = (a, b) => { LINES.push({ a, b, mx: (a[0] + b[0]) / 2, mz: (a[1] + b[1]) / 2, len: Math.hypot(b[0] - a[0], b[1] - a[1]) }); return LINES.length - 1; };
  const BACK = 21.5;
  for (const s of [-1, 1]) {            // 90 degree rows along the long walls (north row: forward in = facing north)
    const first = LINES.length;
    for (let k = 0; k <= 24; k++) addLine([-33 + SW * k, s * A1], [-33 + SW * k, s * BACK]);
    for (let k = 0; k < 24; k++) {
      const ua = -33 + SW * k, ub = ua + SW;
      SHAPES.push({ poly: [[ua, s * A1], [ub, s * A1], [ub, s * BACK], [ua, s * BACK]], into: [0, s], c: [(ua + ub) / 2, s * (A1 + BACK) / 2], lines: [first + k, first + k + 1], kind: 'perp', side: s });
    }
  }
  const SEGS = [[-END, BAYS[0].u0], [BAYS[0].u1, -2], [2, BAYS[1].u0], [BAYS[1].u1, END]];
  for (const s of [-1, 1]) {            // 60 degree rows on the middle block (north aisle goes east, south aisle goes west)
    const into = s < 0 ? [Math.cos(ANG), Math.sin(ANG)] : [-Math.cos(ANG), -Math.sin(ANG)], e = [into[0] * ALEN, into[1] * ALEN], wE = s * A0;
    for (const [a, b] of SEGS) {
      const K = Math.floor((b - a - Math.abs(e[0])) / ASTEP + 1e-6), us = [];
      for (let k = 0; k <= K; k++) us.push(s < 0 ? a + ASTEP * k : b - ASTEP * k);
      const first = LINES.length;
      for (const u of us) addLine([u, wE], [u + e[0], wE + e[1]]);
      for (let k = 0; k < us.length - 1; k++) {
        const ua = us[k], ub = us[k + 1], poly = [[ua, wE], [ub, wE], [ub + e[0], wE + e[1]], [ua + e[0], wE + e[1]]];
        SHAPES.push({ poly, into, c: [(ua + ub) / 2 + e[0] / 2, wE + e[1] / 2], lines: [first + k, first + k + 1], kind: 'angle', side: s });
      }
    }
  }
  const STALLS = [];
  for (let L = 0; L < NL; L++) SHAPES.forEach((sh, i) => STALLS.push(Object.assign({}, sh, { L, id: (L + 1) + '-' + i, occ: false, rev: false, idx: STALLS.length })));
  for (let L = 0; L < NL; L++) for (const Ln of LINES) strip(MT.white, Ln.a, Ln.b, LINE_HW, L * H + 0.015);
  // floor arrows along the one-way aisles, and stop lines
  for (let L = 0; L < NL; L++) {
    const y = L * H + 0.016;
    for (const u of [-30, -10, 8, 30]) arrowPaint(MT.white, u, -13, [1, 0], () => y);
    for (const u of [30, 10, -8, -30]) arrowPaint(MT.white, u, 13, [-1, 0], () => y);
    for (const w of [6, -6]) { arrowPaint(MT.white, -37, w, [0, -1], () => y); arrowPaint(MT.white, 37, -w, [0, 1], () => y); }
  }

  // ---------- stop signs, blind corners, convex mirrors, one-way signs, ramp signs ----------
  // STOPS: where a driver must stop. axis 'w': the line is w = at, travel dir (+1 south / -1 north); lat = [u0, u1]
  const STOPS = [];
  RAMPS.forEach((R, ri) => {
    const b = BAYS[R.bay];
    STOPS.push({ L: R.lo + 1, axis: 'w', at: -RW, dir: -1, lat: [b.uc, b.u1 - 0.4], ri, what: 'top of the ramp' });     // coming UP, out onto the north aisle
    STOPS.push({ L: R.lo, axis: 'w', at: RW, dir: 1, lat: [b.u0 + 0.4, b.uc], ri, what: 'bottom of the ramp' });        // coming DOWN, out onto the south aisle
  });
  STOPS.push({ L: 0, axis: 'w', at: 9.6, dir: 1, lat: [END, BX - 0.35], what: 'corner by the entrance' });
  // V2 (Rory): every sign stands clear of walls and columns and faces the driver who must obey it.
  for (const st of STOPS) {
    const y = st.L * H, yaw = st.dir < 0 ? 0 : Math.PI, lineW = st.at - st.dir * 0.25;
    strip(MT.white, [st.lat[0] + 0.1, lineW], [st.lat[1] - 0.1, lineW], 0.22, y + 0.02);
    if (st.ri !== undefined) {
      // ramp exits: the sign hangs on a bracket from the shaft wall on the driver's right, just before the line,
      // its edge 5 cm in from the wall face, its bottom 1.8 m above the ramp (cars pass under it)
      const R = RAMPS[st.ri], b = BAYS[R.bay], sw = st.at - st.dir * 0.7, yr = rampY(R, sw);
      const face = st.dir < 0 ? b.u1 - 0.4 : b.u0 + 0.4, su = face + (st.dir < 0 ? -0.36 : 0.36);
      boxA(MT.post, Math.min(face, su), Math.max(face, su), yr + 2.38, yr + 2.43, sw - 0.025, sw + 0.025);      // bracket from the wall
      boxA(MT.post, su - 0.02, su + 0.02, yr + 2.1, yr + 2.43, sw + st.dir * 0.03 - 0.02, sw + st.dir * 0.03 + 0.02);
      plane(TX.stop, su, yr + 2.08, sw - st.dir * 0.01, yaw, 0.56, 0.56);
    } else {
      const su = st.lat[0] - 0.45, sw = lineW - st.dir * 0.2;       // ground corner: on a post on the driver's right, clear of the stalls
      boxA(MT.post, su - 0.04, su + 0.04, y, y + 1.7, sw - 0.04, sw + 0.04);
      plane(TX.stop, su, y + 1.95, sw - st.dir * 0.06, yaw, 0.6, 0.6);
    }
    // a convex mirror on a post at the far wall of the aisle, so you can see round the blind corner
    const mw = st.dir < 0 ? -WALL_IN + 0.08 : WALL_IN - 0.08, mu = (st.lat[0] + st.lat[1]) / 2, pw = st.dir < 0 ? -WALL_IN - 0.05 : WALL_IN + 0.05;
    boxA(MT.post, mu - 0.04, mu + 0.04, y + 1.0, y + 2.1, pw - 0.04, pw + 0.04);
    disc(MT.orange, mu, y + 2.15, mw + (st.dir < 0 ? 0.01 : -0.01), yaw, 0.42);
    disc(MT.mirror, mu, y + 2.15, mw + (st.dir < 0 ? 0.04 : -0.04), yaw, 0.36);
  }
  for (let L = 0; L < NL; L++) {
    const y = L * H, top = L === NL - 1;
    // corner mirrors (every floor), facing into the building at 45 degrees
    for (const [su, sw] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const yaw = Math.atan2(-su, -sw), cu = su * (BX - 0.6), cw = sw * (WALL_IN - 0.25);
      boxA(MT.post, cu + su * 0.3 - 0.04, cu + su * 0.3 + 0.04, y + 1.0, y + 2.1, cw + sw * 0.3 - 0.04, cw + sw * 0.3 + 0.04);   // post on the parapet corner
      disc(MT.orange, cu, y + 2.15, cw, yaw, 0.42); disc(MT.mirror, cu - su * 0.03, y + 2.15, cw - sw * 0.03, yaw, 0.36);
    }
    // one-way and do-not-enter signs hung over the aisles (between beams)
    const hy = y + (top ? 1.9 : 2.4), hang = (tex, u, w, yaw, ww, hh) => { if (!top) boxA(MT.post, u - 0.02, u + 0.02, hy + hh / 2, (L + 1) * H - SLAB, w - 0.02, w + 0.02); else boxA(MT.post, u - 0.04, u + 0.04, y, hy, w - 0.04, w + 0.04); plane(tex, u, hy, w, yaw, ww, hh); };
    hang(TX.oneWay, -30.5, -14.6, -Math.PI / 2, 0.8, 0.4); hang(TX.noEntry, 31.5, -14.6, Math.PI / 2, 0.5, 0.5);
    hang(TX.oneWay, 30.5, 14.6, Math.PI / 2, 0.8, 0.4); hang(TX.noEntry, -31.5, 14.6, -Math.PI / 2, 0.5, 0.5);
    hang(TX.oneWay, -38.5, 7.5, 0, 0.8, 0.4); hang(TX.noEntry, -38.5, -7.5, Math.PI, 0.5, 0.5);
    hang(TX.oneWay, 38.5, -7.5, Math.PI, 0.8, 0.4); if (L > 0) hang(TX.noEntry, 38.5, 7.5, 0, 0.5, 0.5);
    // ramp signs: UP at the start of each up lane, DOWN / EXIT at the start of each down lane, a level banner where you arrive
    RAMPS.forEach((R, ri) => {
      const b = BAYS[R.bay];
      if (R.lo === L) { hang(TX_UP[ri], b.uc + 4.2, 14.9, Math.PI / 2, 1.6, 0.4); }
      const banner = (u, s) => {          // a level banner on two posts standing on the parapet, facing into the building
        const w = s * (WALL_IN - 0.03), by = y + (top ? 1.45 : 1.75);
        for (const du of [-1.0, 1.0]) boxA(MT.post, u + du - 0.03, u + du + 0.03, y + 1.0, by, w + s * 0.08 - 0.03, w + s * 0.08 + 0.03);
        plane(TX.banner[L], u, by, w - s * 0.02, s < 0 ? 0 : Math.PI, 2.4, 0.6);
      };
      if (R.lo + 1 === L) { hang(TX.down, b.uc - 4.2, -14.9, -Math.PI / 2, 1.6, 0.4); banner(b.uc + 1.8, -1); }
      if (R.lo === L) banner(b.uc - 1.8, 1);
    });
    if (L === 0) hang(TX.exit, 26, -14.9, -Math.PI / 2, 1.6, 0.4);
    // 10 km/h on the wall where you arrive on each floor
    for (const s of [-1, 1]) {          // 10 km/h on a post at each end wall, facing the cars driving toward it (clear of the entrance and exit)
      const u = s * (BX - 0.4), w = -s * 18.5;
      boxA(MT.post, u + s * 0.08 - 0.03, u + s * 0.08 + 0.03, y + 1.05, y + 1.75, w - 0.03, w + 0.03);
      plane(TX.max10, u - s * 0.05, y + 1.75, w, s < 0 ? Math.PI / 2 : -Math.PI / 2, 0.45, 0.6);
    }
  }
  buildGeo(); buildTex();

  // ---------- gate arms and machines ----------
  const armTex = canvasTex(512, 16, (g, w, h) => { for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#c8102e' : '#ffffff'; g.fillRect(k * 64, 0, 64, h); } });
  const armMat = new THREE.MeshStandardMaterial({ map: armTex, roughness: 0.6, side: THREE.DoubleSide });
  for (const [gt, pw] of [[GATE_IN, 16.35], [GATE_OUT, -16.35]]) {
    const piv = new THREE.Group(); piv.position.set(gt.u, 0.98, pw); root.add(piv);
    const len = 6.1, s = pw > 0 ? -1 : 1;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, len), armMat); arm.position.z = s * len / 2; piv.add(arm);
    gt.piv = piv; gt.s = s;
    boxA(MT.yellow, gt.u - 0.25, gt.u + 0.25, 0.16, 1.1, pw - 0.25 * s - 0.2, pw - 0.25 * s + 0.2);
  }
  boxA(MT.dark, 48.25, 48.95, 0.16, 1.45, 16.3, 16.9); plane(TX.ticket, 48.6, 1.05, 16.29, Math.PI, 0.55, 0.85, false);
  boxA(MT.dark, 42.05, 42.75, 0.16, 1.45, -16.9, -16.3); plane(TX.pay, 42.4, 1.05, -16.29, 0, 0.55, 0.85, false);
  buildGeo(); buildTex();

  // ---------- parked cars: two instanced meshes for every stall (light for phones) ----------
  function mergeBoxes(list) {
    const pos = [];
    for (const [w, h, d, x, y, z] of list) { const g = new THREE.BoxGeometry(w, h, d).toNonIndexed(); g.translate(x, y, z); pos.push(...g.attributes.position.array); g.dispose(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
  }
  const bodyGeo = mergeBoxes([[1.8, 0.62, 4.4, 0, 0.62, 0], [1.6, 0.08, 2.0, 0, 1.43, -0.2]]);
  const darkGeo = mergeBoxes([[1.62, 0.46, 2.1, 0, 1.17, -0.2], [0.25, 0.62, 0.62, 0.78, 0.31, 1.35], [0.25, 0.62, 0.62, -0.78, 0.31, 1.35], [0.25, 0.62, 0.62, 0.78, 0.31, -1.35], [0.25, 0.62, 0.62, -0.78, 0.31, -1.35]]);
  const PCOLS = [0xc0392b, 0x2c3e50, 0xecf0f1, 0x7f8c8d, 0x1f4e79, 0x16a085, 0x8e44ad, 0xd35400, 0x111111, 0xbdc3c7, 0x6d4c41, 0x274472];
  const parkBody = new THREE.InstancedMesh(bodyGeo, M(0xffffff, { roughness: 0.45, metalness: 0.25 }), STALLS.length);
  const parkDark = new THREE.InstancedMesh(darkGeo, M(0x1d2a38, { roughness: 0.3 }), STALLS.length);
  for (const im of [parkBody, parkDark]) { im.frustumCulled = false; root.add(im); }
  const tmpO = new THREE.Object3D(), tmpC = new THREE.Color();
  function setParked(st, on) {
    st.occ = on;
    if (on) {
      const f = st.rev ? -1 : 1;
      tmpO.position.set(st.c[0], st.L * H, st.c[1]); tmpO.rotation.set(0, Math.atan2(st.into[0] * f, st.into[1] * f), 0); tmpO.scale.set(1, 1, 1);
    } else { tmpO.position.set(0, -50, 0); tmpO.scale.set(0.001, 0.001, 0.001); }
    tmpO.updateMatrix(); parkBody.setMatrixAt(st.idx, tmpO.matrix); parkDark.setMatrixAt(st.idx, tmpO.matrix);
    parkBody.instanceMatrix.needsUpdate = true; parkDark.instanceMatrix.needsUpdate = true;
  }
  function parkedFrame(st) { const f = st.rev ? -1 : 1; return obb(st.c[0], st.c[1], Math.atan2(st.into[0] * f, st.into[1] * f), 2.25, 0.93); }

  // ---------- markers (Learner: green target stall and a floating arrow) ----------
  const greenM = new THREE.MeshBasicMaterial({ color: 0x3dff6a, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide });
  let targetFill = null;
  function showTarget(st) {
    if (targetFill) { root.remove(targetFill); targetFill.geometry.dispose(); targetFill = null; }
    if (!st) return;
    const sh = new THREE.Shape(st.poly.map(([u, w]) => new THREE.Vector2(u, -w)));
    targetFill = new THREE.Mesh(new THREE.ShapeGeometry(sh), greenM); targetFill.rotation.x = -Math.PI / 2; targetFill.position.y = st.L * H + 0.03; root.add(targetFill);
  }
  const floatArrow = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.7, 4), new THREE.MeshBasicMaterial({ color: 0x3dff6a }));
  floatArrow.rotation.x = Math.PI; floatArrow.visible = false; root.add(floatArrow);

  // ==========================================================
  // ---------- geometry helpers (car frames, overlaps) ----------
  // ==========================================================
  function obb(u, w, h, hl, hw) {
    const f = [Math.sin(h), Math.cos(h)], s = [Math.cos(h), -Math.sin(h)];
    return { c: [u, w], f, s, hl, hw, corners: [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => [u + f[0] * hl * a + s[0] * hw * b, w + f[1] * hl * a + s[1] * hw * b]) };
  }
  const myFrame = () => obb(P.x - GX, P.z - GZ, P.h, api.carHalf, api.carHW);
  function rectDist(cf, u, w) {
    const dx = u - cf.c[0], dz = w - cf.c[1], l = dx * cf.f[0] + dz * cf.f[1], t = dx * cf.s[0] + dz * cf.s[1];
    return Math.hypot(Math.max(0, Math.abs(l) - cf.hl), Math.max(0, Math.abs(t) - cf.hw));
  }
  function overlap(a, b) {
    if (Math.hypot(a.c[0] - b.c[0], a.c[1] - b.c[1]) > a.hl + b.hl + 1) return false;
    for (const ax of [a.f, a.s, b.f, b.s]) {
      const pa = a.corners.map(c => c[0] * ax[0] + c[1] * ax[1]), pb = b.corners.map(c => c[0] * ax[0] + c[1] * ax[1]);
      if (Math.max(...pa) < Math.min(...pb) || Math.max(...pb) < Math.min(...pa)) return false;
    }
    return true;
  }
  function insidePoly(poly, x, z, margin) {
    let sgn = 0;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length], ex = b[0] - a[0], ez = b[1] - a[1], len = Math.hypot(ex, ez);
      const cr = (ex * (z - a[1]) - ez * (x - a[0])) / len;
      if (!sgn) sgn = Math.sign(cr) || 1;
      if (cr * sgn < margin) return false;
    }
    return true;
  }
  function lineTouch(cf, Ln) {
    if (Math.hypot(Ln.mx - cf.c[0], Ln.mz - cf.c[1]) > Ln.len / 2 + cf.hl + 1) return false;
    const n = Math.ceil(Ln.len / 0.15);
    for (let i = 0; i <= n; i++) {
      const x = Ln.a[0] + (Ln.b[0] - Ln.a[0]) * i / n, z = Ln.a[1] + (Ln.b[1] - Ln.a[1]) * i / n;
      const dx = x - cf.c[0], dz = z - cf.c[1], l = dx * cf.f[0] + dz * cf.f[1], t = dx * cf.s[0] + dz * cf.s[1];
      if (Math.abs(l) < cf.hl + LINE_HW && Math.abs(t) < cf.hw + LINE_HW) return true;
    }
    return false;
  }
  const mod = (a, n) => ((a % n) + n) % n;

  // ==========================================================
  // ---------- where you are: floor or ramp, road height ----------
  // ==========================================================
  function yAt(u, w) {
    if (G.ramp >= 0) return rampY(RAMPS[G.ramp], w);
    const L = G.lvl, b = Math.abs(w) < RW ? bayOf(u) : -1;
    if (b >= 0) { const e = openEnd(b, L); if (e && (e === 'S' ? w > 0 : w < 0)) return rampY(RAMPS[rampFor(b, L)], w); }
    return L * H;
  }
  function updateCtx(u, w) {
    if (G.ramp >= 0) {
      const R = RAMPS[G.ramp], b = BAYS[R.bay];
      if (!(Math.abs(w) < RW && u >= b.u0 && u <= b.u1)) { G.lvl = w > 0 ? R.lo : R.lo + 1; G.ramp = -1; G.flags.cut = false; }
    } else if (Math.abs(w) < RW) {
      const b = bayOf(u); if (b >= 0 && openEnd(b, G.lvl)) { G.ramp = rampFor(b, G.lvl); G.flags.cut = false; }
    }
  }
  // what is at (u, w) on floor L: null = you can drive there, 'wall', 'curb'
  function floorBlock(u, w, L) {
    if (u > BX || u < -BX || w < -BW || w > BW) {
      if (L > 0) return 'wall';
      const inLane = (w >= LANE_OUT[0] && w <= LANE_OUT[1]) || (w >= LANE_IN[0] && w <= LANE_IN[1]);
      if (u > BX && u <= ST.u0 && inLane) return null;
      if (u > ST.u0 && u < ST.u1 && Math.abs(w) < 330) return null;
      return 'curb';
    }
    const opening = L === 0 && u > BX - 0.6 && ((w >= LANE_OUT[0] && w <= LANE_OUT[1]) || (w >= LANE_IN[0] && w <= LANE_IN[1]));
    if (!opening && (Math.abs(u) > BX - 0.35 || Math.abs(w) > WALL_IN)) return 'wall';
    if (Math.abs(w) < RW && Math.abs(u) < END) {
      const b = bayOf(u);
      if (b >= 0) {
        const e = openEnd(b, L), B2 = BAYS[b];
        if (!e) return L === NL - 1 ? 'curb' : 'wall';
        if (u < B2.u0 + 0.4 || u > B2.u1 - 0.4) return 'wall';
        if (e === 'S' ? w < 3 : w > -3) return 'wall';
        return null;
      }
      if (Math.abs(w) < WALKW || Math.abs(u) < 2) return 'curb';
    }
    return null;
  }
  function blockAt(u, w) {
    if (G.ramp >= 0) {
      const R = RAMPS[G.ramp], b = BAYS[R.bay];
      if (Math.abs(w) <= RW) return (u < b.u0 + 0.4 || u > b.u1 - 0.4) ? 'wall' : null;
      return floorBlock(u, w, w > 0 ? R.lo : R.lo + 1);
    }
    return floorBlock(u, w, G.lvl);
  }
  const curY = () => yAt(P.x - GX, P.z - GZ);
  const curLvl = () => G.ramp >= 0 ? RAMPS[G.ramp].lo + (curY() - RAMPS[G.ramp].lo * H > H / 2 ? 1 : 0) : G.lvl;

  // ==========================================================
  // ---------- AI paths: the loop round each floor, and the ramps ----------
  // ==========================================================
  function linePts(out, a, b, step = 1) { const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)); for (let q = 1; q <= n; q++) out.push([a[0] + (b[0] - a[0]) * q / n, a[1] + (b[1] - a[1]) * q / n]); }
  function bezPts(out, a, c, b, n = 8) { for (let q = 1; q <= n; q++) { const t = q / n, k0 = (1 - t) * (1 - t), k1 = 2 * t * (1 - t), k2 = t * t; out.push([k0 * a[0] + k1 * c[0] + k2 * b[0], k0 * a[1] + k1 * c[1] + k2 * b[1]]); } }
  function mkPath(pts, yFn) {
    const P3 = pts.map(([u, w]) => [u, w, yFn ? yFn(u, w) : 0]), cum = [0];
    for (let k = 1; k < P3.length; k++) cum.push(cum[k - 1] + Math.hypot(P3[k][0] - P3[k - 1][0], P3[k][1] - P3[k - 1][1]));
    return { pts: P3, cum, len: cum[cum.length - 1] };
  }
  function pathAt(p, s) {
    s = clamp(s, 0, p.len);
    let lo = 0, hi = p.cum.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (p.cum[m] <= s) lo = m; else hi = m; }
    const a = p.pts[lo], b = p.pts[hi], seg = (p.cum[hi] - p.cum[lo]) || 1, t = (s - p.cum[lo]) / seg;
    const du = b[0] - a[0], dw = b[1] - a[1];
    return { u: a[0] + du * t, w: a[1] + dw * t, y: a[2] + (b[2] - a[2]) * t, h: Math.atan2(du, dw), pitch: Math.atan2(b[2] - a[2], seg) };
  }
  const LOOP = (() => {
    const p = [[-32, -13]];
    linePts(p, [-32, -13], [32, -13]); bezPts(p, [32, -13], [37, -13], [37, -8]);
    linePts(p, [37, -8], [37, 8]); bezPts(p, [37, 8], [37, 13], [32, 13]);
    linePts(p, [32, 13], [-32, 13]); bezPts(p, [-32, 13], [-37, 13], [-37, 8]);
    linePts(p, [-37, 8], [-37, -8]); bezPts(p, [-37, -8], [-37, -13], [-32, -13]);
    return mkPath(p);
  })();
  function loopProject(u, w) {
    let best = 0, bd = 1e9;
    for (let k = 0; k < LOOP.pts.length; k++) { const d = Math.hypot(LOOP.pts[k][0] - u, LOOP.pts[k][1] - w); if (d < bd) { bd = d; best = k; } }
    return LOOP.cum[best];
  }
  const loopAt = (s) => pathAt(LOOP, mod(s, LOOP.len));
  const CORNER_S = [[37, -13], [37, 13], [-37, 13], [-37, -13]].map(([u, w]) => loopProject(u + (u > 0 ? -1.5 : 1.5), w + (w > 0 ? -1.5 : 1.5)));
  // a ramp trip: from the loop on one floor, along the ramp, back onto the loop on the next floor
  function rampPath(ri, up) {
    const R = RAMPS[ri], b = BAYS[R.bay], pts = [];
    if (up) { const lu = b.uc + 1.8; pts.push([lu + 8, 13]); linePts(pts, [lu + 8, 13], [lu + 6, 13]); bezPts(pts, [lu + 6, 13], [lu, 13], [lu, 7], 10); linePts(pts, [lu, 7], [lu, -7], 0.5); bezPts(pts, [lu, -7], [lu, -13], [lu + 6, -13], 10); linePts(pts, [lu + 6, -13], [lu + 8, -13]); }
    else { const lu = b.uc - 1.8; pts.push([lu - 8, -13]); linePts(pts, [lu - 8, -13], [lu - 6, -13]); bezPts(pts, [lu - 6, -13], [lu, -13], [lu, -7], 10); linePts(pts, [lu, -7], [lu, 7], 0.5); bezPts(pts, [lu, 7], [lu, 13], [lu - 6, 13], 10); linePts(pts, [lu - 6, 13], [lu - 8, 13]); }
    const p = mkPath(pts, (u, w) => Math.abs(w) <= RW ? rampY(R, w) : (w > 0 ? R.lo : R.lo + 1) * H);
    p.ri = ri; p.up = up; p.from = up ? R.lo : R.lo + 1; p.to = up ? R.lo + 1 : R.lo;
    p.sIn = loopProject(pts[0][0], pts[0][1]); p.sOut = loopProject(pts[pts.length - 1][0], pts[pts.length - 1][1]);
    p.stop = p.cum[p.pts.findIndex(q => up ? q[1] <= -RW + 0.6 : q[1] >= RW - 0.6)];
    p.mouth = up ? [b.uc + 1.8, A0] : [b.uc - 1.8, -A0];
    return p;
  }
  const UPP = RAMPS.map((R, i) => rampPath(i, true)), DNP = RAMPS.map((R, i) => rampPath(i, false));
  const LOOP_STOPS = [[], [], [], []]; LOOP_STOPS[0].push(loopProject(37, 9.0));

  // ==========================================================
  // ---------- traffic: circling cars, ramp cars, cars backing out, people walking ----------
  // ==========================================================
  const revMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }), revOff = new THREE.MeshBasicMaterial({ color: 0x4a4a4a, side: THREE.DoubleSide });
  function newCar(col) {
    const mesh = api.carMesh(col);
    const L = mesh.userData.style === 'hatchback' ? 4.0 : 4.4, rev = [];
    for (const x of [-0.32, 0.32]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.04), revOff); b.position.set(x, 0.72, -L / 2 - 0.01); mesh.add(b); rev.push(b); }
    mesh.userData.rev = rev; mesh.rotation.order = 'YXZ';
    return mesh;
  }
  function setLights(c, brake, reverse) {
    const u = c.mesh.userData;
    if (u.tails) u.tails.forEach(o => { o.material = brake ? api.MAT.tailOn : api.MAT.tail; });
    if (u.rev) u.rev.forEach(o => { o.material = reverse ? revMat : revOff; });
  }
  function placeCar(c, q) {
    c.u = q.u; c.w = q.w; c.y = q.y; c.h = q.h;
    c.mesh.position.set(GX + q.u, q.y, GZ + q.w); c.mesh.rotation.y = q.h; c.mesh.rotation.x = -(q.pitch || 0);
  }
  function carPose(c) { return c.mode === 'loop' ? Object.assign(loopAt(c.s), { y: c.L * H, pitch: 0 }) : pathAt(c.path, c.s); }
  function addAI(L, s, vmax, plan) {
    const c = { mesh: newCar(pick(PCOLS)), mode: 'loop', L, s: mod(s, LOOP.len), v: 0, vmax, plan: plan || [], hold: 0, path: null, browseT: rnd(6, 14) };
    placeCar(c, carPose(c)); G.cars.push(c); return c;
  }
  function aiBlocked(c, q) {
    const f = [Math.sin(q.h), Math.cos(q.h)], pcf = myFrame(), py = curY(), pl = curLvl();
    for (const d of [2.8, 4.6, 6.4]) {
      const pu = q.u + f[0] * d, pw = q.w + f[1] * d;
      if (Math.abs(py - q.y) < 1.4 && rectDist(pcf, pu, pw) < 1.3) return 'you';
      for (const wk of G.walkers) if (wk.L === pl && Math.abs(wk.L * H - q.y) < 1.4 && Math.hypot(wk.u - pu, wk.w - pw) < 1.4) return 'person';
      for (const o of G.cars) if (o !== c && Math.abs(o.y - q.y) < 1.4 && Math.hypot(o.u - pu, o.w - pw) < 2.4 && (o.u - q.u) * f[0] + (o.w - q.w) * f[1] > 0) return 'car';
      const bk = G.backer; if (bk && Math.abs(bk.L * H - q.y) < 1.4 && Math.hypot(bk.u - pu, bk.w - pw) < 3.6) return 'backer';
    }
    return null;
  }
  function stepCars(dt) {
    const pl = curLvl();
    for (const c of G.cars) {
      const q = carPose(c);
      let want = c.vmax;
      if (c.hold > 0) { c.hold -= dt; want = 0; }
      else if (aiBlocked(c, q)) want = 0;
      else if (c.mode === 'loop' && !c.plan.length && (c.browseT -= dt) <= 0) { c.browseT = rnd(10, 20); c.hold = rnd(1, 2.2); }   // looking for a spot: a short pause
      c.v = want > c.v ? Math.min(want, c.v + 1.4 * dt) : Math.max(want, c.v - 4.5 * dt);
      const ds = c.v * dt;
      if (c.mode === 'loop') {
        const old = c.s;
        for (const sp of LOOP_STOPS[c.L]) { const d = mod(sp - old, LOOP.len); if (d > 0 && d <= ds) c.hold = 1.4; }
        if (c.plan.length && mod(c.plan[0].sIn - old, LOOP.len) <= ds) { const p = c.plan.shift(); c.mode = 'path'; c.path = p; c.s = ds - mod(p.sIn - old, LOOP.len); }
        else c.s = mod(old + ds, LOOP.len);
      } else {
        const old = c.s; c.s += ds;
        if (c.path.stop > old && c.path.stop <= c.s) c.hold = 1.4;
        if (c.s >= c.path.len) { c.mode = 'loop'; c.L = c.path.to; c.s = mod(c.path.sOut + (c.s - c.path.len), LOOP.len); c.path = null; }
      }
      placeCar(c, carPose(c));
      setLights(c, c.v < want - 0.05 || c.v < 0.05, false);
      c.mesh.visible = Math.abs(c.y / H - pl) <= 1.2;
    }
  }
  // a parked car backs out of its stall ahead of you (white reverse lights first), then drives off
  function tryBacker(pu, pw) {
    if (G.backer || G.noSpawn || api.now < G.backerCool || G.ramp >= 0 || Math.abs(P.v) < 0.5) return;
    const s = Math.sign(pw); if (Math.abs(pw) < A0 || Math.abs(pw) > A1) return;
    const flow = s < 0 ? 1 : -1;
    const cand = STALLS.filter(st => st.L === G.lvl && st.occ && !st.rev && st.kind === 'perp' && st.side === s && st !== (G.task && G.task.stall) &&
      (st.c[0] - pu) * flow > 13 && (st.c[0] - pu) * flow < 28 && !G.walkers.some(wk => wk.st === st));
    G.backerCool = api.now + 3;
    if (!cand.length || Math.random() > 0.5) return;
    const st = pick(cand), mesh = newCar(PCOLS[st.idx % PCOLS.length]);
    setParked(st, false);
    const a = [st.c[0], st.c[1]], ctrl = [st.c[0], s * 13], e = [st.c[0] - flow * 3.6, s * 13];
    G.backer = { st, mesh, L: st.L, a, ctrl, e, t: 0, state: 'warn', T: 1.8, u: a[0], w: a[1], h: Math.atan2(st.into[0], st.into[1]), counted: false, flow };
    const bk = G.backer; mesh.position.set(GX + a[0], st.L * H, GZ + a[1]); mesh.rotation.y = bk.h;
    setLights({ mesh }, true, true);
    if (LEVELS[G.level].help) api.msg('White reverse lights ahead: a car is about to back out. Slow down and let it out.', 4);
  }
  const bzAt = (bk, t) => { const k0 = (1 - t) * (1 - t), k1 = 2 * t * (1 - t), k2 = t * t; return [k0 * bk.a[0] + k1 * bk.ctrl[0] + k2 * bk.e[0], k0 * bk.a[1] + k1 * bk.ctrl[1] + k2 * bk.e[1]]; };
  function backerZone(bk) {          // where the backing car is about to go (its rear sweeps through these points)
    const pts = [];
    for (let t = bk.t; t <= 1.001; t += 0.1) { const p = bzAt(bk, t), p2 = bzAt(bk, Math.min(1, t + 0.05)), m = [p2[0] - p[0], p2[1] - p[1]], ml = Math.hypot(m[0], m[1]) || 1; pts.push([p[0] + m[0] / ml * 2.2, p[1] + m[1] / ml * 2.2]); }
    return pts;
  }
  function stepBacker(dt, cf) {
    const bk = G.backer; if (!bk) return;
    const inZone = !!(G.lvl === bk.L && G.ramp < 0 && backerZone(bk).some(p => rectDist(cf, p[0], p[1]) < 1.0));
    if (bk.state === 'warn') { if ((bk.T -= dt) <= 0 && !inZone) bk.state = 'back'; }
    else if (bk.state === 'back') {
      if (inZone && Math.abs(P.v) > 0.6 && !bk.counted) {
        bk.counted = true;
        api.mistake("DIDN'T YIELD TO A CAR BACKING OUT", 'White reverse lights mean a car is backing out of its stall. Stop and let it back out, or give it lots of room.');
      }
      if (!inZone) bk.t = Math.min(1, bk.t + dt * 1.1 / 4.6);
      const p = bzAt(bk, bk.t), p2 = bzAt(bk, Math.min(1, bk.t + 0.02)), p1 = bzAt(bk, Math.max(0, bk.t - 0.02));
      bk.u = p[0]; bk.w = p[1]; bk.h = Math.atan2(-(p2[0] - p1[0]), -(p2[1] - p1[1]));
      bk.mesh.position.set(GX + bk.u, bk.L * H, GZ + bk.w); bk.mesh.rotation.y = bk.h;
      if (bk.t >= 1) { bk.state = 'pause'; bk.T = 0.9; setLights({ mesh: bk.mesh }, true, false); }
    } else if (bk.state === 'pause' && (bk.T -= dt) <= 0) {
      const c = { mesh: bk.mesh, mode: 'loop', L: bk.L, s: loopProject(bk.u, bk.w), v: 0, vmax: 2.2, plan: [], hold: 0, path: null, browseT: 99 };
      G.cars.push(c); G.backer = null; G.backerCool = api.now + 22;
    }
  }
  // people walking between the lobby and their cars
  function walkRoute(st, toCar) {
    const s = st.side, lu = st.poly[0][0] + 0.05, pts = [[0, s * 2.7], [0, s * (A0 - 0.3)], [0, s * (A1 - 0.45)], [lu, s * (A1 - 0.45)], [lu, s * (A1 + 1.6)]];
    return toCar ? pts : pts.reverse();
  }
  const raised = (u, w) => (Math.abs(u) < 2 && Math.abs(w) < A0) || (Math.abs(w) < WALKW && Math.abs(u) < END);
  function spawnWalker() {
    const L = G.lvl, toCar = Math.random() < 0.55;
    const cand = STALLS.filter(st => st.L === L && st.kind === 'perp' && st.occ && !st.rev && !(G.backer && G.backer.st === st));
    if (!cand.length) return;
    const pu = P.x - GX, pw = P.z - GZ;
    for (let tries = 0; tries < 8; tries++) {
      const st = pick(cand), pts = walkRoute(st, toCar), p0 = pts[0];
      if (Math.hypot(p0[0] - pu, p0[1] - pw) < 16) continue;
      const wk = { mesh: api.pedMesh(), L, pts, k: 1, u: p0[0], w: p0[1], speed: rnd(1.05, 1.35), warned: false, st, t: 0 };
      G.walkers.push(wk); placeWalker(wk); return;
    }
  }
  function placeWalker(wk) {
    wk.mesh.position.set(GX + wk.u, wk.L * H + (raised(wk.u, wk.w) ? 0.15 : 0), GZ + wk.w);
    const t = wk.pts[Math.min(wk.k, wk.pts.length - 1)]; wk.mesh.rotation.y = Math.atan2(t[0] - wk.u, t[1] - wk.w);
  }
  function stepWalkers(dt, cf) {
    const pl = curLvl(), py = curY();
    for (const wk of G.walkers) {
      wk.t += dt;
      const t = wk.pts[wk.k]; if (!t) { wk.gone = true; continue; }
      const dx = t[0] - wk.u, dz = t[1] - wk.w, d = Math.hypot(dx, dz), st = Math.min(d, wk.speed * dt);
      const nu = wk.u + dx / (d || 1) * 1.2, nw = wk.w + dz / (d || 1) * 1.2;
      const carNear = Math.abs(py - wk.L * H) < 1.5 && Math.abs(P.v) > 0.3 && rectDist(cf, nu, nw) < 1.6;
      const aiNear = G.cars.some(c => Math.abs(c.y - wk.L * H) < 1.4 && c.v > 0.3 && Math.hypot(c.u - nu, c.w - nw) < 3.2) || (G.backer && G.backer.L === wk.L && Math.hypot(G.backer.u - nu, G.backer.w - nw) < 3.5);
      if (!carNear && !aiNear) { wk.u += dx / (d || 1) * st; wk.w += dz / (d || 1) * st; wk.mesh.children.forEach((o, k) => { if (k < 2) o.rotation.x = 0.15 * Math.sin(wk.t * 7 + k * Math.PI); }); }
      if (d < 0.05) wk.k++;
      placeWalker(wk);
      void pl;
    }
    G.walkers = G.walkers.filter(wk => { if (wk.gone || wk.L !== curLvl()) { api.removeMesh(wk.mesh); return false; } return true; });
  }
  function clearTraffic() {
    for (const c of G.cars) api.removeMesh(c.mesh);
    for (const wk of G.walkers) api.removeMesh(wk.mesh);
    if (G.backer) { api.removeMesh(G.backer.mesh); G.backer = null; }
    G.cars = []; G.walkers = [];
  }

  // ==========================================================
  // ---------- UI: the gate button, the level buttons in the SCENARIO menu ----------
  // ==========================================================
  const css = document.createElement('style');
  css.textContent = '#gaBtn{position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:7;font:800 18px/1.1 system-ui,Arial,sans-serif;padding:12px 20px;border-radius:12px;' +
    'background:#2c6cb5;color:#fff;border:3px solid #9fd0ff;box-shadow:0 4px 16px rgba(0,0,0,.5);cursor:pointer}#gaBtn[hidden]{display:none}#gaBtn kbd{font-size:13px;opacity:.85}' +
    '#scen .gaRow{display:flex;gap:6px;flex-wrap:wrap;margin:-2px 0 6px}#scen .gaRow button{flex:1;font-size:13px;padding:7px 4px;background:#5a4a80}#scen .gaRow button.on{outline:3px solid #ffd84a}';
  document.head.appendChild(css);
  const btn = document.createElement('button'); btn.id = 'gaBtn'; btn.type = 'button'; btn.hidden = true; document.body.appendChild(btn);
  let btnGate = null;
  function press() {
    if (!btnGate || btnGate.want) return false;
    const g = btnGate; g.want = true; btn.hidden = true;
    api.beep(1200, 0, 0.08, 0.08, 'square'); api.beep(900, 0.1, 0.08, 0.08, 'square');
    api.msg(g === GATE_IN ? 'Ticket taken. Keep it: you pay with it on the way out.' : 'Paid. Thank you! Wait for the arm to go all the way up.', 3);
    if (g === GATE_IN) G.flags.ticket = true; else G.flags.paid = true;
    return true;
  }
  btn.addEventListener('click', (e) => { press(); e.currentTarget.blur(); });
  window.addEventListener('keydown', (e) => {
    if (!G.active || e.code !== 'KeyT' || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (press()) e.preventDefault();
  });
  function markLevelBtns() { document.querySelectorAll('[data-garage]').forEach(b => b.classList.toggle('on', b.closest('.gaRow') && b.dataset.garage === G.level)); }
  document.querySelectorAll('[data-garage]').forEach(b => b.addEventListener('click', () => { api.start(b.dataset.garage || G.level); b.blur(); }));
  try { const s = localStorage.getItem('rrGarageLevel'); if (LEVELS[s]) G.level = s; } catch (e) { /* private mode */ }
  markLevelBtns();

  // ==========================================================
  // ---------- reset / stop / choose ----------
  // ==========================================================
  GA.choose = (level) => {
    const q = (level || '').toLowerCase().replace(/[^a-z]/g, '');
    const k = q === 'roadtest' || q === 'test' ? 'roadtest' : q === 'learner' ? 'learner' : q === 'standard' ? 'standard' : null;
    if (k) { G.level = k; try { localStorage.setItem('rrGarageLevel', k); } catch (e) { /* private mode */ } }
    markLevelBtns();
  };
  function newTask() {
    const LV = LEVELS[G.level];
    const any = G.level !== 'learner' && Math.random() < 0.2;
    const L = G.level === 'learner' ? pick([1, 2]) : pick([1, 2, 3]);
    const rev = G.level !== 'learner' && Math.random() < 0.45;
    return { L, any, rev, stall: null, help: LV.help };
  }
  function fillStalls(task) {
    for (const st of STALLS) { st.rev = Math.random() < 0.12; setParked(st, Math.random() < [0.78, 0.7, 0.62, 0.4][st.L]); }
    // make sure the floor you are sent to has free stalls of the right kind (and none right at the ramp mouths)
    for (let L = 1; L < NL; L++) {
      const perp = STALLS.filter(st => st.L === L && st.kind === 'perp'), ang = STALLS.filter(st => st.L === L && st.kind === 'angle');
      const needP = (L === task.L || task.any) ? 6 : 2, needA = (L === task.L || task.any) ? 3 : 1;
      for (const [list, need] of [[perp, needP], [ang, needA]]) {
        let free = list.filter(st => !st.occ).length;
        while (free < need) { const st = pick(list.filter(q => q.occ)); setParked(st, false); free++; }
      }
    }
    if (task.help) {             // Learner: one green stall on the floor you are sent to
      const ok = STALLS.filter(st => st.L === task.L && !st.occ && (task.rev ? st.kind === 'perp' : st.kind === 'angle'));
      task.stall = ok.length ? pick(ok) : pick(STALLS.filter(st => st.L === task.L && !st.occ));
    }
  }
  GA.reset = () => {        // sim.js reset() when SCENARIO === 'garage' (town traffic already cleared)
    G.active = true; root.visible = true;
    clearTraffic();
    G.task = newTask(); fillStalls(G.task);
    Object.assign(G, { lvl: 0, ramp: -1, phase: 'street_in', leg: 1, flags: {}, graceT: 0, mirT: -99, shL: -99, shR: -99, reversing: false, fwdSince: 99, lastRevT: -99, revBlind: 0,
      overT: 0, wrongD: 0, wrongSideT: 0, laneT: 0, darkT: 0, prevParked: true, parkPending: false, lvlSeen: 0, tipLights: false, finished: false, backerCool: 0, walkT: 3, parkedFwd: true, parkStall: null, sideStop: false, noSpawn: false });
    for (const g of [GATE_IN, GATE_OUT]) { g.open = 0; g.want = false; g.passed = false; g.piv.rotation.x = 0; }
    for (const st of STOPS) { st.stopped = false; st.prev = -99; }
    Object.assign(P, { x: GX + 56, z: GZ - 62, h: 0, v: 0, wheel: 0, lot: false });
    G.safe = [{ t: api.now, x: P.x, z: P.z, h: P.h, lvl: 0, ramp: -1 }];
    // traffic: a car circling each floor, one more looking for a spot on your floor, one going up, one coming down
    const used = [];
    const freeS = () => { for (let k = 0; k < 20; k++) { const s = rnd(0, LOOP.len); if (used.every(q => Math.abs(mod(q - s + LOOP.len / 2, LOOP.len) - LOOP.len / 2) > 25)) { used.push(s); return s; } } return rnd(0, LOOP.len); };
    for (let L = 0; L < NL; L++) addAI(L, freeS(), rnd(2.0, 2.6));
    addAI(G.task.L, freeS(), 1.6);
    addAI(0, loopProject(-10, 13), 2.4, [UPP[0], UPP[1], UPP[2]]);
    addAI(NL - 1, loopProject(-36, 0), 2.4, [DNP[2], DNP[1], DNP[0]]);
    showTarget(G.task.stall);
    floatArrow.visible = !!G.task.help;
    const LV = LEVELS[G.level], T = G.task;
    $('goalText').innerHTML = 'PARKING GARAGE (' + LV.name + '): enter through the gate (take a ticket), ' + (T.any ? 'find <b style="letter-spacing:0">any open stall</b>' : 'drive up to <b style="letter-spacing:0">' + LV_NAME[T.L] + '</b>') +
      ' and park <b style="letter-spacing:0">' + (T.rev ? 'REVERSE in' : 'FORWARD in') + '</b>. Then back out, drive down and leave by the exit gate (pay).' +
      '<small>10 km/h. The aisles are one-way: follow the arrows on the floor. Keep right on the ramps and stop at the STOP signs. Yield to people walking and to cars backing out (white reverse lights). Before you back up: mirror (M) and shoulder checks (LOOK twice each way). Gates: the button on the screen or the T key.' +
      (T.help ? ' Learner: the green stall is a good one to use.' : '') + '</small>';
    btn.hidden = true; btnGate = null;
  };
  GA.stop = () => {
    if (!G.active && !root.visible) return;
    G.active = false; root.visible = false; clearTraffic(); showTarget(null); floatArrow.visible = false; btn.hidden = true;
    if (G.dimmed) { G.dimmed = false; api.applySky(); }
  };
  root.visible = false;

  // ==========================================================
  // ---------- every sim step ----------
  // ==========================================================
  function putBack() {
    const now = api.now;
    let pose = null;
    for (let k = G.safe.length - 1; k >= 0; k--) if (G.safe[k].t <= now - 1.0) { pose = G.safe[k]; break; }
    if (!pose) pose = G.safe[0];
    G.safe = G.safe.filter(s => s.t <= pose.t);
    Object.assign(P, { x: pose.x, z: pose.z, h: pose.h, v: 0, wheel: 0, hold: 0, wasGas: false });
    G.lvl = pose.lvl; G.ramp = pose.ramp; G.graceT = now + 2; G.overT = 0; G.wrongD = 0;
    const cf = myFrame();
    for (const c of G.cars) if (Math.abs(c.y - curY()) < 1.4 && overlap(cf, obb(c.u, c.w, c.h, 2.3, 0.95))) { if (c.mode === 'loop') c.s = mod(c.s + 9, LOOP.len); else c.s = Math.min(c.path.len, c.s + 9); placeCar(c, carPose(c)); }
    for (const wk of G.walkers) if (rectDist(cf, wk.u, wk.w) < 1.2) wk.gone = true;
    const bk = G.backer;      // a car backing out that is in the way goes back into its stall (it waits for you)
    if (bk && (overlap(cf, obb(bk.u, bk.w, bk.h, 2.4, 1.0)) || overlap(cf, parkedFrame(bk.st)))) { api.removeMesh(bk.mesh); setParked(bk.st, true); G.backer = null; G.backerCool = now + 15; }
  }
  const HIT = {
    wall: ['HIT A WALL', 'Go slowly and watch the corners of your car. In a parkade the walls and ramps are close.'],
    curb: ['HIT THE CURB', 'Stay off the raised walkway and the curbs. They are for people walking.'],
    road: ['HIT THE CURB', 'Your car left the road. Steer to stay in your lane.'],
    column: ['HIT A COLUMN', 'Concrete columns stand at the front of the stalls. Turn in slowly, and check the corners of your car (use the mirrors).'],
    parked: ['HIT A PARKED CAR', 'Leave room beside parked cars. Go slowly and check both front corners and your mirrors as you turn in or back out.'],
    car: ['CRASH', 'You hit another car. In a parkade, cars come out from behind columns and parked cars: go slowly and be ready to stop.'],
    person: ['YOU HIT A PERSON', 'People walk between parked cars and across the aisles. Drive at a walking pace and stop for them.'],
    gate: ["DIDN'T STOP AT THE GATE", 'Stop at the gate arm, use the machine, and wait until the arm is all the way up before you drive through.'],
  };
  function wallHit(cf) {
    const pts = cf.corners.slice();
    for (const t of [-0.5, 0, 0.5]) for (const b of [-1, 1]) pts.push([cf.c[0] + cf.f[0] * cf.hl * t + cf.s[0] * cf.hw * b, cf.c[1] + cf.f[1] * cf.hl * t + cf.s[1] * cf.hw * b]);
    for (const [u, w] of pts) { const k = blockAt(u, w); if (k) return k === 'curb' && (u > BX || Math.abs(w) > BW) ? 'road' : k; }
    return null;
  }
  function gateHit(cf) {
    if (G.ramp >= 0 || G.lvl !== 0) return null;
    for (const g of [GATE_IN, GATE_OUT]) {
      if (g.open > 0.8 || Math.abs(cf.c[0] - g.u) > 4) continue;
      for (let w = g.lane[0]; w <= g.lane[1] + 0.01; w += 0.3) if (rectDist(cf, g.u, w) < 0.06) return g;
    }
    return null;
  }
  function collide(cf) {
    const k = wallHit(cf); if (k) return HIT[k];
    if (gateHit(cf)) return HIT.gate;
    if (api.now < G.graceT) return null;
    const lvl = G.ramp >= 0 ? -1 : G.lvl, py = curY();
    if (lvl >= 0) {
      for (const c of COLS) if (c.L === lvl && Math.abs(c.u - cf.c[0]) < 4 && Math.abs(c.w - cf.c[1]) < 4 && rectDist(cf, c.u, c.w) < 0.24) return HIT.column;
      for (const st of STALLS) if (st.occ && st.L === lvl && Math.abs(st.c[0] - cf.c[0]) < 7 && Math.abs(st.c[1] - cf.c[1]) < 7 && overlap(cf, parkedFrame(st))) return HIT.parked;
    }
    for (const c of G.cars) if (Math.abs(c.y - py) < 1.4 && overlap(cf, obb(c.u, c.w, c.h, 2.15, 0.88))) return HIT.car;
    const bk = G.backer; if (bk && bk.L === lvl && overlap(cf, obb(bk.u, bk.w, bk.h, 2.15, 0.88))) return HIT.car;
    if (Math.abs(P.v) > 0.3) for (const wk of G.walkers) if (wk.L === lvl && rectDist(cf, wk.u, wk.w) < 0.3) return HIT.person;
    return null;
  }
  function saveSafe(cf) {
    const now = api.now;
    if (G.safe.length && now - G.safe[G.safe.length - 1].t < 0.5) return;
    if (now < G.graceT || wallHit(cf) || gateHit(cf)) return;
    G.safe.push({ t: now, x: P.x, z: P.z, h: P.h, lvl: G.lvl, ramp: G.ramp });
    if (G.safe.length > 14) G.safe.shift();
  }
  function trackLooks() {
    const now = api.now, d = P.lookDeg || 0;
    if (d >= 90) G.shL = now; if (d <= -90) G.shR = now;
    if (P.chkRear || P.chkL || P.chkR) { G.mirT = now; P.chkRear = false; P.chkL = false; P.chkR = false; }
  }
  const FLOWS = [   // one-way zones: [u0, u1, w0, w1, flow]
    [-END, END, -A1, -A0, [1, 0]], [-END, END, A0, A1, [-1, 0]], [-BX, -END, -A0, A0, [0, -1]], [END, BX, -A0, A0, [0, 1]],
    [BX, ST.u0, LANE_OUT[0], LANE_OUT[1], [1, 0]], [BX, ST.u0, LANE_IN[0], LANE_IN[1], [-1, 0]],
  ];
  function rules(dt, cf) {
    const now = api.now, LV = LEVELS[G.level], pu = cf.c[0], pw = cf.c[1], f = cf.f, kmh = Math.round(Math.abs(P.v) * 3.6);
    // speed
    const onStreet = pu > ST.u0 + 0.5, lim = onStreet ? ST_LIMIT : LIMIT;
    if (kmh > lim + LV.tol) { G.overT += dt; if (G.overT > LV.hold) { G.overT = 0; api.mistake('SPEEDING', lim === LIMIT ? 'The limit in the parkade is 10 km/h. People walk out from between parked cars and cars back out of stalls.' : 'The limit on this street is 50 km/h.'); } }
    else G.overT = 0;
    // one-way aisles (forward only; backing out of a stall is fine)
    if (G.ramp < 0 && P.v > 0.5) {
      const z = FLOWS.find(([u0, u1, w0, w1]) => pu >= u0 && pu <= u1 && pw >= w0 && pw <= w1);
      if (z && f[0] * z[4][0] + f[1] * z[4][1] < -0.7) { G.wrongD += P.v * dt; if (G.wrongD > 3) { G.wrongD = 0; api.mistake('WRONG WAY ON A ONE-WAY AISLE', 'Follow the arrows on the floor. The aisles here are one-way, so other drivers only look for cars coming from one direction.'); } }
      else G.wrongD = Math.max(0, G.wrongD - dt);
    }
    // the street: keep right
    if (onStreet && Math.abs(P.v) > 1 && Math.abs(f[1]) > 0.7 && (f[1] > 0 ? pu > ST.uc + 0.3 : pu < ST.uc - 0.3)) {
      if ((G.wrongSideT += dt) > 1) { G.wrongSideT = 0; api.mistake('WRONG SIDE OF THE ROAD', 'In Canada you drive on the right side of the street.'); }
    } else G.wrongSideT = 0;
    // ramps: keep right of the yellow line
    if (G.ramp >= 0 && Math.abs(P.v) > 0.5) {
      const b = BAYS[RAMPS[G.ramp].bay], md = [f[0] * Math.sign(P.v), f[1] * Math.sign(P.v)];
      const goingUp = md[1] < -0.5, goingDown = md[1] > 0.5;
      if ((goingUp || goingDown) && Math.abs(pw) < RW - 1.5) {
        const wrong = goingUp ? pu < b.uc - 0.1 : pu > b.uc + 0.1;
        if (wrong) { if ((G.laneT += dt) > 0.8) { G.laneT = 0; G.flags.cut = true; api.mistake('WRONG LANE ON THE RAMP', 'Keep right on a two-way ramp. Cars come the other way in the left lane, often round a blind corner.'); } }
        else G.laneT = 0;
      }
    } else G.laneT = 0;
    if (Math.abs(P.v) > 0.5 && !G.flags.cut) {            // any corner over the yellow line inside a ramp (also on the turn on or off)
      const md1 = f[1] * Math.sign(P.v);
      for (const [u, w] of cf.corners) {
        if (Math.abs(w) > RW - 0.3) continue;
        const b = bayOf(u); if (b < 0) continue;
        const B2 = BAYS[b];
        if ((md1 < -0.3 && u < B2.uc - 0.35 && pu > B2.uc) || (md1 > 0.3 && u > B2.uc + 0.35 && pu < B2.uc)) {
          G.flags.cut = true;
          api.mistake('INTO THE ONCOMING RAMP LANE', "Part of your car crossed the yellow line. Turn wide enough at the top and bottom of a ramp to stay in your own lane, and don't cut the corner.");
          break;
        }
      }
    }
    // stop signs (full stop with the front of the car before the line)
    const py = curY(), fu = pu + f[0] * cf.hl, fw = pw + f[1] * cf.hl;
    for (const st of STOPS) {
      if (Math.abs(py - st.L * H) > 1.7) { st.stopped = false; st.prev = -99; continue; }
      const along = (fw - st.at) * st.dir, latOk = pu > st.lat[0] - 0.8 && pu < st.lat[1] + 0.8, headOk = f[1] * st.dir > 0.5;
      if (latOk && headOk && along > -7 && along <= 0.35 && Math.abs(P.v) < 0.08) st.stopped = true;
      if (latOk && headOk && st.prev <= 0.35 && along > 0.35 && P.v > 0.2) {
        if (!st.stopped) api.mistake("DIDN'T STOP AT THE STOP SIGN", 'Come to a full stop before the line at the ' + st.what + ', then look both ways. At a blind corner you cannot see cars or people coming until you stop and look.');
        st.stopped = false;
      }
      if (!latOk || along < -9) st.stopped = false;
      st.prev = latOk && headOk ? along : -99;
    }
    // the sidewalk on the way out: stop before it
    if (G.leg === 2 && G.lvl === 0 && G.ramp < 0 && pw > LANE_OUT[0] - 0.5 && pw < LANE_OUT[1] + 0.5 && f[0] > 0.5) {
      const along = fu - WALK_STOP_U;
      if (along > -5 && along <= 0.3 && Math.abs(P.v) < 0.08) G.sideStop = true;
      if ((G.sidePrev ?? -99) <= 0.3 && along > 0.3 && P.v > 0.2 && !G.sideStop) api.mistake("DIDN'T STOP BEFORE THE SIDEWALK", 'When you drive out of a parkade or parking lot, stop before the sidewalk and let people on it go first. Then pull up and look for a gap.');
      G.sidePrev = along;
    }
    // backing up: mirror and shoulder checks first; (road test) keep looking back
    const revNow = P.v < -0.25;
    if (revNow && !G.reversing) {
      G.reversing = true; G.revBlind = 0; G.revCounted = false;
      if (G.fwdSince > 3 || now - G.lastRevT > 20 || G.revNeed) {
        const t0 = now - 15, mir = G.mirT > t0, l = G.shL > t0, r = G.shR > t0, sh = LV.bothShoulders ? l && r : l || r;
        if (!mir || !sh) api.mistake('BACKED UP WITHOUT CHECKING', 'Before you back up: ' + (!mir ? 'check your mirrors (tap a mirror or M)' : '') + (!mir && !sh ? ' and ' : '') +
          (!sh ? (LV.bothShoulders ? 'shoulder check both ways (LOOK LEFT twice and LOOK RIGHT twice)' : 'do a shoulder check (LOOK twice)') : '') + '. Then back up slowly and keep looking back.');
        G.revNeed = false;
      }
      G.fwdSince = 0; G.lastRevT = now;
    }
    if (P.v >= 0) { G.reversing = false; if (P.v > 0) G.fwdSince += P.v * dt; }
    if (G.reversing && LV.lookBack && Math.abs(P.lookDeg || 0) < 90) {
      G.revBlind += Math.abs(P.v) * dt;
      if (G.revBlind > 2.5 && !G.revCounted) { G.revCounted = true; api.mistake('NOT LOOKING BACK WHILE REVERSING', 'Keep looking back over your shoulder the whole time you back up (LOOK twice, or the down arrow). Glance at your mirrors too.'); }
    }
    // headlights: needed at night outside; a tip under the roof (CHECK: Rory may want it counted)
    if (api.night && !G.covered && !P.lights && Math.abs(P.v) > 1) { if ((G.darkT += dt) > 4) { G.darkT = 0; api.mistake('NO HEADLIGHTS', 'At night, turn your headlights on before you drive.'); } }
    else G.darkT = 0;
    if (G.covered && !P.lights && !G.tipLights && Math.abs(P.v) > 0.5) { G.tipLights = true; api.msg('Tip: turn on your headlights (H) in the parkade. It is darker in here, and people see you sooner.', 4.5); }
    // people walking: yield to them (counted once for each person)
    if (Math.abs(P.v) > 0.8 && G.ramp < 0) {
      const md = [f[0] * Math.sign(P.v), f[1] * Math.sign(P.v)];
      for (const wk of G.walkers) {
        if (wk.warned || wk.L !== G.lvl || raised(wk.u, wk.w) || Math.abs(wk.w) > A1 + 0.2) continue;
        const dx = wk.u - pu, dz = wk.w - pw, ahead = dx * md[0] + dz * md[1] - cf.hl, lat = Math.abs(dx * md[1] - dz * md[0]);
        if (ahead > 0 && ahead < 4.5 && lat < 1.9) { wk.warned = true; api.mistake("DIDN'T YIELD TO A PERSON WALKING", 'People walking in a parkade go first. Stop and let them cross, at the crosswalk or between parked cars.'); }
      }
    }
    // signals turning in and out
    if (G.leg === 1 && !G.flags.sigIn && pu < ST.u0 - 0.3 && pu > BX && pw > LANE_IN[0] && pw < LANE_IN[1]) {
      G.flags.sigIn = true;
      if (P.signal <= 0 && !G.flags.sigSeenIn) api.mistake('NO RIGHT SIGNAL', 'Signal before you turn into the parkade, so the drivers behind you know why you are slowing down.');
    }
    if (G.leg === 1 && !G.flags.sigIn && P.signal > 0 && onStreet) G.flags.sigSeenIn = true;
    if (G.leg === 2 && pu > BX && pu < ST.u0 && P.signal) G.flags.sigOut = true;
    if (G.leg === 2 && !G.flags.sigOutChecked && pu > ST.u0 + 0.5) { G.flags.sigOutChecked = true; if (!G.flags.sigOut && !P.signal) api.mistake('NO SIGNAL', 'Signal before you turn out onto the street.'); }
    if (P.signal && ((pu < BX && pu > END && Math.abs(f[0]) > 0.97) || (onStreet && Math.abs(f[1]) > 0.97 && Math.abs(pw + 13) > 6))) P.signal = 0;   // the signal cancels after the turn
  }
  // the two gate arms; returns the gate you are stopped at (for the button)
  function gates(dt, cf) {
    let at = null;
    const pu = cf.c[0], pw = cf.c[1];
    for (const g of [GATE_IN, GATE_OUT]) {
      g.open = g.want ? Math.min(1, g.open + dt / 1.3) : Math.max(0, g.open - dt / 1.6);
      g.piv.rotation.x = -g.s * g.open * 1.45;
      const inLane = G.lvl === 0 && G.ramp < 0 && pw > g.lane[0] - 0.3 && pw < g.lane[1] + 0.3;
      const front = pu + cf.f[0] * cf.hl, rear = pu - cf.f[0] * cf.hl, gap = (front - g.u) * -g.dir;
      if (inLane && cf.f[0] * g.dir > 0.7 && gap > -0.2 && gap < 3.6 && Math.abs(P.v) < 0.08 && !g.want && (g === GATE_IN || G.leg === 2)) at = g;
      if (g.want && inLane && (rear - g.u) * g.dir > 1.0) { g.want = false; g.passed = true; }
      if (g.want && (!inLane || gap > 9)) g.want = g.open < 1 || !(gap > 9) ? g.want : false;
      if (g.want && gap > 12) g.want = false;
    }
    btnGate = at;
    if (at) { const k = at === GATE_IN ? 'TAKE TICKET' : 'PAY / INSERT TICKET'; if (btn.textContent.indexOf(k) < 0) btn.innerHTML = k + ' <kbd>T</kbd>'; }
    btn.hidden = !at;
  }
  // the parking test (the same idea as practicelot.js): stopped, all four corners inside, not on a line, within 10 degrees, in Park
  function stallMetrics(st, cf) {
    const inN = cf.corners.filter(([x, z]) => insidePoly(st.poly, x, z, LINE_HW)).length;
    const fwd = cf.f[0] * st.into[0] + cf.f[1] * st.into[1] > 0, want = fwd ? st.into : [-st.into[0], -st.into[1]];
    const ang = Math.abs(deg(wrapA(Math.atan2(cf.f[0], cf.f[1]) - Math.atan2(want[0], want[1]))));
    const onLine = st.lines.some(i => lineTouch(cf, LINES[i]));
    return { inN, fwd, ang, onLine, aligned: ang <= ALIGN, inside: inN === 4 && !onLine };
  }
  function stallHere(cf) {
    if (G.ramp >= 0) return null;
    let best = null;
    for (const st of STALLS) {
      if (st.L !== G.lvl || st.occ || Math.hypot(st.c[0] - cf.c[0], st.c[1] - cf.c[1]) > 4.5) continue;
      const m = stallMetrics(st, cf);
      if (m.inN && (!best || m.inN > best.m.inN)) best = { st, m };
    }
    return best;
  }
  function onParked(cf) {
    const T = G.task, here = stallHere(cf);
    if (!here) { api.msg('Park inside a stall: between the white lines.', 3); return; }
    const { st, m } = here;
    if (!m.inside) {
      api.mistake('PARKED OVER THE LINE', 'Park in the middle of the stall with all of the car inside the lines, so the cars beside you have room and people can open their doors.');
      api.msg(m.inN < 4 ? 'Part of your car is outside the stall.' : 'Your car is on a line of the stall.', 3.5); return;
    }
    if (!m.aligned) { api.msg('The car is crooked (' + Math.round(m.ang) + '°). Straighten it to within ' + ALIGN + '°, then shift into P again.', 4); return; }
    if (!T.any && G.lvl !== T.L) { api.msg('This is ' + LV_NAME[G.lvl] + '. The GPS says to park on ' + LV_NAME[T.L] + '.', 4); return; }
    if (st.kind === 'angle' && !m.fwd) { api.msg('Angled stalls are for parking FORWARD in: you leave them going the one-way direction.', 4); return; }
    if (T.rev && m.fwd) { api.msg('This drive asks you to REVERSE into the stall (a 90° stall along the outer wall). Pull out and try again.', 4.5); return; }
    if (!T.rev && !m.fwd) { api.msg('Park FORWARD into the stall this time.', 3.5); return; }
    // parked!
    G.leg = 2; G.phase = 'out'; G.parkStall = st; G.parkedFwd = m.fwd; G.parkT = P.t; G.revNeed = true; G.parkedLvl = G.lvl; G.parkAng = m.ang;
    showTarget(null);
    api.beep(660, 0, 0.15, 0.1, 'sine'); api.beep(880, 0.16, 0.25, 0.1, 'sine');
    api.msg('Parked! ' + clock(P.t) + ', ' + Math.round(m.ang) + '° off straight. Now leave: ' + (m.fwd ? 'back out safely' : 'pull out') + ' and follow the EXIT signs down.', 5);
  }
  function task(dt, cf) {
    const pu = cf.c[0], pw = cf.c[1];
    if (G.phase === 'street_in' && pu < ST.u0 && pw > LANE_IN[0] - 1 && pw < LANE_IN[1] + 1) G.phase = 'gate_in';
    if (G.phase === 'gate_in' && GATE_IN.passed) G.phase = G.task.any ? 'find' : 'up';
    if (G.phase === 'up' && G.ramp < 0 && G.lvl === G.task.L) G.phase = 'find';
    // parking: when you shift into Park (manual: Neutral) and the car is stopped
    const parkedGear = (window.RR_VEHICLE && window.RR_VEHICLE.kind === 'moto') ? (P.gear === 'N' && !!P.stand) : P.trans === 'manual' ? P.gear === 'N' : P.gear === 'P';   // MOTO-ALL: neutral + kickstand (P) on a motorcycle
    if (parkedGear && !G.prevParked) G.parkPending = true;
    if (!parkedGear) G.parkPending = false;
    G.prevParked = parkedGear;
    if (G.parkPending && Math.abs(P.v) < 0.05 && G.leg === 1 && (G.phase === 'find' || G.phase === 'up') && pu < BX) { G.parkPending = false; onParked(cf); }
    if (G.phase === 'out' && G.parkStall) {
      const st = G.parkStall, inN = cf.corners.filter(([x, z]) => insidePoly(st.poly, x, z, -0.3)).length;
      if (inN === 0) G.phase = 'down';
    }
    if (G.phase === 'down' && G.lvl === 0 && G.ramp < 0 && pu > END - 2 && pw < 0) G.phase = 'gate_out';
    if (G.phase === 'gate_out' && GATE_OUT.passed) G.phase = 'sidewalk';
    if (G.phase === 'sidewalk' && pu > ST.u0 + 0.5) G.phase = 'street_out';
    if (G.phase === 'street_out' && pu > ST.u0 && pu < ST.u1 && Math.abs(pw + 13) > 10 && Math.abs(cf.f[1]) > 0.8) finishDrive();
  }
  function finishDrive() {
    if (G.finished) return;
    G.finished = true; P.done = true; btn.hidden = true;
    const n = api.MISTAKES.length, T = G.task;
    $('doneText').textContent = 'Parking garage (' + LEVELS[G.level].name + '): in through the gate, parked ' + (G.parkedFwd ? 'forward' : 'reverse') + ' in on ' + LV_NAME[G.parkedLvl ?? T.L] +
      (T.any ? ' (any open stall)' : '') + ' at ' + clock(G.parkT || 0) + ', then down the ramps and out through the exit. Time ' + clock(P.t) + '.';
    $('doneScore').textContent = n ? 'Finished with ' + n + (n === 1 ? ' mistake' : ' mistakes') + ' (−' + n + (n === 1 ? ' point' : ' points') + ')' : 'Finished with no mistakes (0 points). No rules broken!';
    $('doneScore').classList.toggle('neg', n > 0);
    const ol = $('doneList'); ol.innerHTML = '';
    api.MISTAKES.forEach((m, k) => {
      const li = document.createElement('li'), head = document.createElement('div'), t = document.createElement('span'), b = document.createElement('b'), w = document.createElement('span');
      t.className = 'mt'; t.textContent = (k + 1) + '. ' + clock(m.t); b.textContent = m.title; w.className = 'mw'; w.textContent = m.where;
      head.append(t, ' ', b, ' ', w); const p = document.createElement('div'); p.className = 'my'; p.textContent = m.why; li.append(head, p); ol.appendChild(li);
    });
    ol.hidden = !n;
    $('warn').hidden = true; $('mlist').hidden = true; $('done').hidden = false;
    api.beep(660, 0, 0.15, 0.1, 'sine'); api.beep(880, 0.16, 0.25, 0.1, 'sine');
  }
  GA.step = (dt) => {
    if (!G.active || P.failed || P.done) return;
    const cf0 = myFrame();
    stepCars(dt); stepBacker(dt, cf0); stepWalkers(dt, cf0);
    trackLooks();
    updateCtx(P.x - GX, P.z - GZ);
    const inside = Math.abs(P.x - GX) < BX && Math.abs(P.z - GZ) < BW;
    G.covered = inside && (G.ramp >= 0 ? RAMPS[G.ramp].lo < NL - 2 : G.lvl < NL - 1);
    if (G.ramp < 0 && G.lvl !== G.lvlSeen) { G.lvlSeen = G.lvl; api.msg(G.lvl === NL - 1 ? 'ROOF (Level 4)' : 'LEVEL ' + (G.lvl + 1), 1.8); }
    const cf = myFrame();
    const hit = collide(cf);
    if (hit) { api.mistake(hit[0], hit[1]); return putBack(); }
    saveSafe(cf);
    rules(dt, cf);
    gates(dt, cf);
    if (G.ramp < 0 && G.lvl > 0 || inside) tryBacker(cf.c[0], cf.c[1]);
    if ((G.walkT -= dt) <= 0) { G.walkT = rnd(3, 7); if (inside && G.ramp < 0 && G.walkers.length < 3 && !G.noSpawn) spawnWalker(); }
    task(dt, cf);
  };

  // ==========================================================
  // ---------- HUD: GPS steps on the dash, the limit, the darker inside ----------
  // ==========================================================
  const ARR = ['↑', '↖', '←', '↙', '↓', '↘', '→', '↗'];
  function arrowTo(u, w) {
    const rel = wrapA(Math.atan2(u - (P.x - GX), w - (P.z - GZ)) - P.h);
    return ARR[((Math.round(rel / (Math.PI / 4)) % 8) + 8) % 8];
  }
  // V3 GPS (Rory: 'too little, too late'): three lines like a real GPS. NOW (big) = the next thing to do, with the
  // distance to it, shown as soon as the step before is done; NEXT (small) = 'Then: ...'; THEN = 'After that: ...'.
  // The next point to drive to along the one-way loop to reach loop position sT (then the point 'goal').
  function viaLoop(pu, pw, sT, goal) {
    const sp = loopProject(pu, pw), d = mod(sT - sp, LOOP.len), tail = Math.hypot(goal[0] - loopAt(sT).u, goal[1] - loopAt(sT).w);
    let wp = goal, dc = d + tail, corner = false;
    for (const cs of CORNER_S) { const k = mod(cs - sp, LOOP.len); if (k > 3 && k < d && k < dc) { dc = k; const q = loopAt(cs); wp = [q.u, q.w]; corner = true; } }
    return { wp, dist: d + tail, dc, corner };
  }
  const inM = (d) => d == null ? '' : d < 6 ? 'Now: ' : 'In ' + Math.max(5, Math.round(d / 5) * 5) + ' m: ';
  const lvName = (L) => L === NL - 1 ? 'the Roof' : 'Level ' + (L + 1);
  // what to say after you reach floor L going UP (or after parking) - used for the small lines
  function afterArrive(L) {
    const T = G.task;
    if (T.any || L === T.L) return 'turn right and find an open stall on ' + lvName(L) + ': park ' + (T.rev ? 'REVERSE in (90° stall, outer wall)' : 'FORWARD in');
    return L < T.L ? 'turn right and follow the arrows to the next UP ramp' : 'follow DOWN · EXIT back down to ' + lvName(T.L);
  }
  function afterDown(L) { return L === 0 ? 'turn right and follow the EXIT signs to the exit gate' : 'turn right and follow the arrows to the next DOWN ramp'; }
  function gps() {
    const pu = P.x - GX, pw = P.z - GZ, T = G.task, L = G.lvl, ph = G.phase, man = P.trans === 'manual';
    const firstUp = 'drive up the ramp to ' + lvName(Math.min(T.L, 1)) + ' (keep right, STOP at the top)';
    const R0 = (wp, now, next, then, dist) => ({ wp, now, next: next ? 'Then: ' + next : '', then: then ? 'After that: ' + then : '', dist });
    if (ph === 'street_in') { const d = Math.max(0, pw < 13 ? 13 - pw : 0); return R0([ST.u0 - 2, 13], inM(d) + 'signal RIGHT and turn right into the PARKADE entrance', 'stop at the gate arm and take a ticket (T)', 'follow the arrows to the UP ramp', d); }
    if (ph === 'gate_in') {
      const up = UPP[0], v = viaLoop(Math.min(pu, 34), 13, up.sIn, up.mouth);
      if (GATE_IN.want || GATE_IN.open > 0.9) return R0([BX - 2, 13], 'The arm is up: drive in slowly (10 km/h)', 'in ' + Math.round(v.dist + Math.max(0, pu - 34)) + ' m the UP ramp is on your right', firstUp, null);
      const d = Math.max(0, pu - api.carHalf - GATE_IN.u);
      return R0([GATE_IN.u, 13], btnGate === GATE_IN ? 'Press TAKE TICKET (T) on the screen' : inM(d) + 'stop at the gate arm, then press TAKE TICKET (T)', 'drive in, the UP ramp is on your right', firstUp, d);
    }
    if (ph === 'gate_out') {
      if (GATE_OUT.want || GATE_OUT.open > 0.9) return R0([ST.u0, -13], 'The arm is up: drive out slowly', 'STOP before the sidewalk', 'signal and turn onto the street', null);
      const d = Math.max(0, GATE_OUT.u - pu - api.carHalf);
      return R0([GATE_OUT.u, -13], btnGate === GATE_OUT ? 'Press PAY / INSERT TICKET (T) on the screen' : inM(d) + 'stop at the exit gate, then press PAY / INSERT TICKET (T)', 'STOP before the sidewalk', 'signal and turn onto the street', d);
    }
    if (ph === 'sidewalk') { const d = Math.max(0, WALK_STOP_U - pu - api.carHalf); return G.sideStop ? R0([ST.u0 + 2, -13], 'Signal and turn onto the street when it is clear', 'keep right and drive away', '', null) : R0([ST.u0 + 2, -13], inM(d) + 'STOP before the sidewalk (white line)', 'signal and turn onto the street when it is clear', 'keep right and drive away', d); }
    if (ph === 'street_out') return R0([ST.uc + (Math.cos(P.h) > 0 ? -3 : 3), pw + (Math.cos(P.h) >= 0 ? 20 : -20)], 'Drive away along the street. Keep right', '', '', null);
    if (ph === 'out') {
      const dn = L > 0 ? DNP[RAMPS.findIndex(q => q.lo + 1 === L)] : null, v = dn ? viaLoop(pu, pw, dn.sIn, dn.mouth) : null;
      return R0(null, G.parkedFwd ? 'Back out: mirror (M), shoulder check both ways (LOOK twice each way), then R and back out slowly' : 'Pull forward out of the stall slowly. Watch for people walking',
        dn ? 'follow the arrows to the DOWN · EXIT ramp (about ' + Math.round(v.dist) + ' m)' : 'follow the EXIT signs to the exit gate', dn ? 'keep right down to ' + lvName(L - 1) + ', STOP at the bottom' : 'stop at the gate and pay', null);
    }
    if (G.ramp >= 0) {
      const R = RAMPS[G.ramp], b = BAYS[R.bay], up = Math.cos(P.h) < 0, d = up ? Math.max(0, (pw - api.carHalf) - (-RW)) : Math.max(0, RW - (pw + api.carHalf));
      if (up) return R0([b.uc + 1.8, -RW - 3], 'Keep right up the ramp to ' + lvName(R.lo + 1) + '. ' + inM(d) + 'STOP at the top', 'look both ways, then ' + afterArrive(R.lo + 1), R.lo + 1 === T.L || T.any ? 'stop inside the lines, then shift into ' + (man ? 'N' : 'P') : 'keep right up the next ramp', d);
      return R0([b.uc - 1.8, RW + 3], 'Keep right down the ramp to ' + lvName(R.lo) + '. ' + inM(d) + 'STOP at the bottom', 'look both ways, then ' + afterDown(R.lo), R.lo === 0 ? 'stop at the exit gate and pay' : 'keep right down the next ramp', d);
    }
    const goingUp = ph === 'up' || (ph === 'find' && !T.any && L < T.L), goingDown = ph === 'down' || (ph === 'find' && !T.any && L > T.L);
    if (goingUp || goingDown) {
      let p, v, what, after, after2;
      if (goingUp) { p = UPP[RAMPS.findIndex(q => q.lo === L)]; v = viaLoop(pu, pw, p.sIn, p.mouth); what = 'take the UP ramp on your right'; after = 'keep right up to ' + lvName(L + 1) + ', STOP at the top'; after2 = afterArrive(L + 1); }
      else if (L > 0) { p = DNP[RAMPS.findIndex(q => q.lo + 1 === L)]; v = viaLoop(pu, pw, p.sIn, p.mouth); what = 'take the DOWN · EXIT ramp on your right'; after = 'keep right down to ' + lvName(L - 1) + ', STOP at the bottom'; after2 = afterDown(L - 1); }
      else { v = viaLoop(pu, pw, loopProject(30, -13), [GATE_OUT.u, -13]); what = 'stop at the exit gate (straight ahead at the end of this aisle)'; after = 'press PAY / INSERT TICKET (T)'; after2 = 'STOP before the sidewalk'; }
      if (v.corner) return R0(v.wp, inM(v.dc) + 'turn right, follow the arrows', 'in ' + Math.round(v.dist) + ' m ' + what, after, v.dc);
      return R0(v.wp, inM(v.dist) + what, after, after2, v.dist);
    }
    // find a stall
    const cf = myFrame(), here = stallHere(cf), how = T.rev ? 'REVERSE in (a 90° stall along the outer wall)' : 'FORWARD in';
    const leave = 'shift into ' + (man ? 'N (Neutral)' : 'P (Park)') + ', then back out and follow the EXIT signs down';
    if (here && here.m.inN >= 2) return R0(here.st.c, (T.rev ? 'Back in slowly. ' : '') + 'Stop straight, inside the lines', 'shift into ' + (man ? 'N (Neutral)' : 'P (Park)'), 'back out and follow the EXIT signs down', null);
    if (T.stall) { const d = Math.hypot(T.stall.c[0] - pu, T.stall.c[1] - pw); return R0(T.stall.c, inM(d) + 'park in the green stall: ' + how, 'stop straight, inside the lines', leave, d); }
    const q = loopAt(loopProject(pu, pw) + 8);
    return R0([q.u, q.w], (T.any ? 'Find ANY open stall' : lvName(L) + ': find an open stall') + ' and park ' + how, 'stop straight, inside the lines', leave, null);
  }
  function gpsLine(id, beforeId) {        // a small line under the big GPS text (only if sim.js has not made one)
    let el = document.getElementById(id);
    if (!el) { const g = document.getElementById('gps'); if (!g) return null; el = document.createElement('div'); el.id = id;
      el.style.cssText = 'order:2;width:100%;font-size:9.5px;line-height:1.1;color:#b9cbe2;font-weight:600';
      const ref = document.getElementById(beforeId); g.insertBefore(el, ref && ref.parentNode === g ? ref : null); }
    return el;
  }
  function gpsShow(g, arrow) {
    const o = { now: g.now, next: g.next, then: g.then, dist: g.dist == null ? null : Math.round(g.dist), arrow };
    if (typeof window.RR_GPS_SET === 'function') { window.RR_GPS_SET(o); return; }
    $('gpsArrow').textContent = arrow; $('gpsText').textContent = g.now;
    $('gpsDist').textContent = g.dist != null ? Math.round(g.dist) + ' m' : '';
    const n = gpsLine('gpsNext', 'gpsThen'), t = gpsLine('gpsThen', 'gpsCount');
    if (n && n.textContent !== g.next) n.textContent = g.next;
    if (t && t.textContent !== g.then) t.textContent = g.then;
  }
  GA.hud = () => {
    if (!G.active) return;
    const pu = P.x - GX, pw = P.z - GZ, onStreet = pu > ST.u0 + 0.5;
    $('limit').textContent = onStreet ? ST_LIMIT : LIMIT;
    $('limitBox').classList.remove('school'); $('limitBox').classList.remove('advis');
    const g = gps();
    gpsShow(g, g.wp ? (Math.hypot(g.wp[0] - pu, g.wp[1] - pw) < 3 && G.phase === 'find' ? 'P' : arrowTo(g.wp[0], g.wp[1])) : (G.phase === 'out' ? '\u2193' : '\u2191'));
    $('gpsBar').style.width = '0%';
    const where = G.ramp >= 0 ? 'Ramp ' + LV_SHORT[RAMPS[G.ramp].lo] + '↔' + LV_SHORT[RAMPS[G.ramp].lo + 1] : Math.abs(pu) < BX && Math.abs(pw) < BW ? (G.lvl === NL - 1 ? 'Roof' : 'Level ' + (G.lvl + 1)) : 'Outside';
    $('gpsCount').textContent = 'Parkade · ' + where + ' · ' + (G.task.any ? 'any stall' : 'park on ' + (G.task.L === NL - 1 ? 'Roof' : 'Level ' + (G.task.L + 1))) + ' · ' + clock(P.t);
    const vis = document.querySelector('#rrOv .visit');            // routemap.js start overview: its town line does not fit here
    if (vis && vis.textContent.indexOf('intersections') >= 0) vis.textContent = 'Every floor has the same layout: one-way aisles (yellow arrows) and two ramp bays. Follow the GPS on the dash.';
    // Learner: a green arrow over where to go next
    if (G.task.help && g.wp && !P.done) { floatArrow.visible = true; floatArrow.position.set(g.wp[0], G.lvl * H + 2.0 + Math.sin(api.now * 3) * 0.12, g.wp[1]); if (G.ramp >= 0) floatArrow.position.y = yAt(g.wp[0], g.wp[1]) + 2.0; }
    else floatArrow.visible = false;
    // darker under the roof: turn the sky light down, the ceiling lights do the rest; headlights help
    if (G.covered) {
      G.dimmed = true;
      api.hemi.intensity = api.night ? 0.6 : 0.85; api.sun.intensity = api.night ? 0.0 : 0.3;
      if (P.lights) Object.assign(api.headlight, { intensity: api.night ? 260 : 45, distance: 45, angle: 0.62, penumbra: 0.55 });
    } else if (G.dimmed) { G.dimmed = false; api.applySky(); }
  };
  GA.where = () => {
    const pu = P.x - GX, pw = P.z - GZ;
    if (G.ramp >= 0) return 'Parkade ramp (' + LV_NAME[RAMPS[G.ramp].lo] + ' to ' + LV_NAME[RAMPS[G.ramp].lo + 1] + ')';
    if (pu > ST.u0) return 'Street outside the parkade';
    if (pu > BX) return pw < 0 ? 'Parkade exit' : 'Parkade entrance';
    return 'Parkade, ' + LV_NAME[G.lvl];
  };

  // ==========================================================
  // ---------- MAP (routemap.js draws this instead of the town while you are in the parkade) ----------
  // ==========================================================
  function drawMap(g, side) {
    const u0 = -46, u1 = 70, w0 = -30, w1 = 30, k = side * 0.92 / (u1 - u0), ox = side * 0.04, oz = side / 2 - (w1 + w0) / 2 * k;
    const X = (u) => ox + (u - u0) * k, Z = (w) => oz + w * k, R = (a, b, c, d, col) => { g.fillStyle = col; g.fillRect(X(a), Z(c), (b - a) * k, (d - c) * k); };
    g.fillStyle = '#26402a'; g.fillRect(0, 0, side, side);
    R(ST.u0, ST.u1, w0 - 50, w1 + 50, '#3d3f44'); R(BX, ST.u0, LANE_IN[0], LANE_IN[1], '#55585e'); R(BX, ST.u0, LANE_OUT[0], LANE_OUT[1], '#55585e');
    R(-BX, BX, -BW, BW, '#77797e');
    R(-END, END, -A0, A0, '#8d8f93'); R(-END, END, -WALKW, WALKW, '#c9c4b5'); R(-2, 2, -A0, A0, '#c9c4b5'); R(-3, 3, -2.5, 2.5, '#5a6470');
    R(-33, 33, -BW, -A1, '#8d8f93'); R(-33, 33, A1, BW, '#8d8f93');
    const lvl = G.ramp >= 0 ? -1 : G.lvl;
    BAYS.forEach((b, bi) => {
      const e = lvl >= 0 ? openEnd(bi, lvl) : 'S';
      R(b.u0, b.u1, -RW, RW, e ? '#2f6b45' : '#4a4d52');
      g.fillStyle = '#fff'; g.font = '800 ' + Math.round(side * 0.024) + 'px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      const txt = RAMPS.filter(R2 => R2.bay === bi).map(R2 => LV_SHORT[R2.lo] + '→' + LV_SHORT[R2.lo + 1]).join(' / ');
      g.fillText('RAMP', X(b.uc), Z(-2)); g.fillText(txt, X(b.uc), Z(2.5));
    });
    // one-way arrows
    g.strokeStyle = '#ffd84a'; g.lineWidth = Math.max(2, side * 0.006);
    const arr = (a, b) => { g.beginPath(); g.moveTo(X(a[0]), Z(a[1])); g.lineTo(X(b[0]), Z(b[1])); g.stroke(); const an = Math.atan2(Z(b[1]) - Z(a[1]), X(b[0]) - X(a[0])), s = side * 0.018;
      g.beginPath(); g.moveTo(X(b[0]), Z(b[1])); g.lineTo(X(b[0]) - s * Math.cos(an - 0.5), Z(b[1]) - s * Math.sin(an - 0.5)); g.moveTo(X(b[0]), Z(b[1])); g.lineTo(X(b[0]) - s * Math.cos(an + 0.5), Z(b[1]) - s * Math.sin(an + 0.5)); g.stroke(); };
    arr([-30, -13], [-10, -13]); arr([10, -13], [30, -13]); arr([30, 13], [10, 13]); arr([-10, 13], [-30, 13]); arr([-37, 8], [-37, -8]); arr([37, -8], [37, 8]);
    arr([ST.u0 - 1, 13], [BX + 1, 13]); arr([BX + 1, -13], [ST.u0 - 1, -13]);
    g.fillStyle = '#fff'; g.font = '800 ' + Math.round(side * 0.028) + 'px system-ui,sans-serif'; g.textAlign = 'center';
    g.fillText('IN', X(46), Z(19.5)); g.fillText('OUT', X(46), Z(-19.5)); g.fillText('STREET', X(ST.uc), Z(-24));
    if (G.task && G.task.stall && G.task.stall.L === lvl) { g.fillStyle = '#3dff6a'; const p = G.task.stall.poly; g.beginPath(); p.forEach(([a, b], i) => i ? g.lineTo(X(a), Z(b)) : g.moveTo(X(a), Z(b))); g.closePath(); g.fill(); }
    // you
    const pu = P.x - GX, pw = P.z - GZ, px = X(pu), pz = Z(pw), fx = Math.sin(P.h), fz = Math.cos(P.h), sz = side * 0.025;
    g.fillStyle = '#4da3ff'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath();
    g.moveTo(px + fx * sz, pz + fz * sz); g.lineTo(px - fx * sz * 0.7 - fz * sz * 0.6, pz - fz * sz * 0.7 + fx * sz * 0.6); g.lineTo(px - fx * sz * 0.7 + fz * sz * 0.6, pz - fz * sz * 0.7 - fx * sz * 0.6); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#ffe27a'; g.font = '800 ' + Math.round(side * 0.032) + 'px system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top';
    const T = G.task || {};
    g.fillText('PARKADE · you: ' + (G.ramp >= 0 ? 'on a ramp' : LV_NAME[G.lvl]) + ' · ' + (T.any ? 'park on any floor' : 'park on ' + LV_NAME[T.L || 1]), side * 0.03, side * 0.03);
    g.fillStyle = '#cfd8e3'; g.font = '700 ' + Math.round(side * 0.024) + 'px system-ui,sans-serif';
    g.fillText('Every floor has the same layout. Up ramps: keep right. N ↑', side * 0.03, side * 0.92);
    return true;
  }
  const prevMap = window.RR_COUNTRY_MAP;
  window.RR_COUNTRY_MAP = function (g, side, ov) { if (G.active) return drawMap(g, side, ov); return prevMap ? prevMap(g, side, ov) : false; };

  // ==========================================================
  // ---------- test helpers ----------
  // ==========================================================
  Object.assign(GA, {
    y: (x, z) => yAt(x - GX, z - GZ), yAt, LOOP, UPP, DNP, STALLS, STOPS, COLS, GATE_IN, GATE_OUT, LEVELS, press, blockAt, floorBlock, stallMetrics: (st) => stallMetrics(st, myFrame()),
    rampY, openEnd, gps, myFrame, ST, LANE_IN, LANE_OUT, WALK_STOP_U, loopProject, loopAt, get G() { return G; },
    teleport(L, u, w, hDeg) {       // put the car at (u, w) on floor L (or on the ramp there), heading hDeg (0 = south, 90 = east, 180 = north)
      Object.assign(P, { x: GX + u, z: GZ + w, h: hDeg * Math.PI / 180, v: 0, wheel: 0 });
      G.lvl = L; G.ramp = -1;
      if (Math.abs(w) < RW) { const b = bayOf(u); if (b >= 0 && openEnd(b, L)) G.ramp = rampFor(b, L); }
      G.safe = [{ t: api.now - 2, x: P.x, z: P.z, h: P.h, lvl: G.lvl, ramp: G.ramp }]; G.graceT = api.now + 0.5;
    },
    setTask(t) { Object.assign(G.task, t); if ('stall' in t) showTarget(t.stall); },
    clearTraffic() { clearTraffic(); G.noSpawn = true; },   // tests: no cars, no people, no new ones
  });
  window.RR_GARAGE = GA;
  return GA;
}
