// ==========================================================
//  GOLF - COURSES (HOLE DATA) - V1  (script #2, build golf-1, Dec 3 2026)
//  Rory: "I had an idea about a golf simulator ... start with the simulator, and then
//  we'll see what works and if you can pick that course out or not."
//
//  Every hole is plain data, so a real course can be dropped in later.
//  Units: YARDS. Each hole has its own flat map:
//     x = yards to the RIGHT of the tee (negative = left)
//     y = yards FORWARD from the tee toward the green
//  Hole fields:
//     name, par, tee:[x,y], pin:[x,y]
//     green:  { c:[x,y], rx, ry, rot (deg), slope:[sx,sy] }   slope = fall per yard (0.015 = 1.5 %), pointing DOWNHILL
//     fairways: [ polygon, ... ]            polygon = [[x,y], ...]   (ribbon() makes one from a centre line)
//     bunkers:  [ shape, ... ]              shape = { c:[x,y], rx, ry, rot } or { pts:[[x,y],...] }
//     water:    [ shape, ... ]              ponds and creeks (penalty areas, yellow/red stakes)
//     trees:    [ [x,y,kind,height], ... ]  kind 'aspen' | 'oak' | 'spruce'   (bluff() makes a clump)
//     bounds:   polygon                     inside = in bounds; outside = OUT OF BOUNDS (white stakes)
//     aim:      [[x,y], ...]                optional aiming points (doglegs) before the green
//     note:     short text shown on the hole card
// ==========================================================

// ---------- helpers that make shapes from a few numbers ----------
function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// A strip of given width along a centre line, with round ends (fairways, creeks).
export function ribbon(line, width) {
  const h = width / 2, L = [], R = [];
  for (let i = 0; i < line.length; i++) {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    L.push([line[i][0] - dy * h, line[i][1] + dx * h]);
    R.push([line[i][0] + dy * h, line[i][1] - dx * h]);
  }
  const cap = (p, q, c) => { // half circle from p to q around c
    const a0 = Math.atan2(p[1] - c[1], p[0] - c[0]); const out = [];
    for (let k = 1; k < 8; k++) { const a = a0 - Math.PI * k / 8; out.push([c[0] + Math.cos(a) * h, c[1] + Math.sin(a) * h]); }
    return out;
  };
  const end = line[line.length - 1], start = line[0];
  return [...L, ...cap(L[L.length - 1], R[R.length - 1], end), ...R.reverse(), ...cap(R[R.length - 1], L[0], start)];
}

// A clump ("bluff") of trees around a centre. Prairie parkland: aspen bluffs and bur oak.
export function bluff(cx, cy, rx, ry, n, kind, seed) {
  const r = rng(seed || (cx * 31 + cy * 17 + n)); const out = [];
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r());
    const k = kind === 'mix' ? (r() < 0.6 ? 'aspen' : 'oak') : kind;
    const h = k === 'oak' ? 11 + r() * 5 : k === 'spruce' ? 14 + r() * 6 : 13 + r() * 6;
    out.push([cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, k, h]);
  }
  return out;
}

// A line of trees (tree-lined fairways).
function treeLine(pts, spacing, jitter, kind, seed) {
  const r = rng(seed); const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1]; const d = Math.hypot(bx - ax, by - ay); const n = Math.max(1, Math.round(d / spacing));
    for (let k = 0; k < n; k++) {
      const t = k / n; const kk = kind === 'mix' ? (r() < 0.55 ? 'aspen' : 'oak') : kind;
      out.push([ax + (bx - ax) * t + (r() - 0.5) * jitter, ay + (by - ay) * t + (r() - 0.5) * jitter, kk, kk === 'oak' ? 11 + r() * 5 : 13 + r() * 6]);
    }
  }
  return out;
}

const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

// ---------- PRACTICE COURSE: 3 holes, Manitoba prairie parkland ----------
const practice = {
  id: 'practice',
  name: 'Aspen Creek Practice Course',
  short: 'Practice Course (3 holes)',
  about: 'Three made-up holes in Manitoba prairie parkland style: flat, aspen bluffs, bur oaks, a pond and a creek.',
  holes: [
    {
      name: 'Aspen Bluff', par: 4,
      note: 'A gentle par 4. Aspen bluffs on both sides, a fairway bunker on the left and a pond left of the green.',
      tee: [0, 0], pin: [16, 367],
      fairways: [ribbon([[0, 30], [0, 150], [7, 250], [14, 330]], 40)],
      green: { c: [17, 365], rx: 16, ry: 20, rot: 0, slope: [-0.012, -0.007] },
      bunkers: [{ c: [-24, 238], rx: 10, ry: 6, rot: 10 }, { c: [37, 360], rx: 6, ry: 10, rot: -5 }, { c: [6, 389], rx: 9, ry: 4, rot: 0 }],
      water: [{ c: [-30, 338], rx: 16, ry: 26, rot: 8 }],
      trees: [...bluff(-58, 90, 10, 45, 18, 'aspen', 11), ...bluff(-56, 200, 12, 40, 16, 'mix', 12),
              ...bluff(60, 120, 10, 60, 22, 'aspen', 13), ...bluff(62, 270, 10, 50, 16, 'mix', 14),
              ...bluff(20, 418, 40, 10, 16, 'oak', 15), ...bluff(-60, 300, 8, 25, 8, 'oak', 16)],
      bounds: [[-80, -20], [82, -20], [82, 435], [-80, 435]],
      aim: []
    },
    {
      name: 'Creek Crossing', par: 3,
      note: 'A short par 3 over a creek. Bunkers front-left and right. The green tilts toward you (back to front).',
      tee: [0, 0], pin: [3, 158],
      fairways: [ribbon([[0, 104], [3, 138]], 26)],
      green: { c: [4, 156], rx: 15, ry: 13, rot: 0, slope: [0.006, -0.016] },
      bunkers: [{ c: [-14, 139], rx: 7, ry: 4, rot: 20 }, { c: [24, 160], rx: 5, ry: 9, rot: 0 }],
      water: [{ pts: ribbon([[-90, 84], [-40, 92], [0, 86], [40, 80], [90, 90]], 9) }],
      trees: [...bluff(-45, 40, 10, 25, 12, 'oak', 21), ...bluff(45, 50, 10, 25, 12, 'aspen', 22),
              ...bluff(0, 192, 40, 8, 14, 'mix', 23), ...bluff(-50, 150, 8, 22, 9, 'aspen', 24), ...bluff(52, 140, 8, 22, 9, 'oak', 25)],
      bounds: [[-75, -20], [75, -20], [75, 205], [-75, 205]],
      aim: []
    },
    {
      name: 'Oak Ridge', par: 5,
      note: 'A long par 5 that bends LEFT (dogleg left). Out of bounds on the right (fence). A creek crosses before the green. Big oaks fill the corner.',
      tee: [0, 0], pin: [-126, 503],
      fairways: [ribbon([[0, 30], [0, 235], [-22, 300], [-62, 352]], 42), ribbon([[-78, 372], [-110, 470]], 36)],
      green: { c: [-126, 500], rx: 17, ry: 15, rot: -20, slope: [0.011, 0.007] },
      bunkers: [{ c: [30, 252], rx: 8, ry: 12, rot: 0 }, { c: [-108, 480], rx: 8, ry: 4, rot: -30 }, { c: [-146, 510], rx: 5, ry: 8, rot: 0 }],
      water: [{ pts: ribbon([[62, 318], [10, 330], [-40, 356], [-100, 366], [-190, 360]], 9) }],
      trees: [...bluff(-58, 190, 14, 40, 26, 'oak', 31), ...bluff(-95, 285, 22, 32, 24, 'oak', 32),
              ...bluff(-34, 60, 8, 40, 14, 'aspen', 33), ...treeLine([[44, 20], [44, 240]], 12, 6, 'aspen', 34),
              ...bluff(-140, 560, 40, 8, 14, 'mix', 35), ...bluff(-30, 450, 14, 40, 18, 'aspen', 36),
              ...bluff(-180, 440, 8, 40, 12, 'mix', 37)],
      bounds: [[-60, -20], [58, -20], [58, 320], [-10, 575], [-195, 575], [-195, 330], [-60, 230]],
      aim: [[-2, 245]]
    }
  ]
};

// ---------- "Inspired by Bel Acres" front nine ----------
// Par and yards (white tees) come from the Bel Acres Golf & Country Club scorecard (Rosser/Stonewall area,
// north of Winnipeg). Travel Manitoba describes it as a "traditional, tree lined layout". We have NO hole maps,
// so the bends, bunkers and water below are made up. NOT an exact map.
function makeHole(no, par, yards, bend, pond, seed) {
  const r = rng(seed);
  const len = yards;
  // centre line: straight, or bending left/right after the drive zone
  const turn = bend * (par === 3 ? 0 : Math.min(60, len * 0.14));
  const bendAt = par === 5 ? 250 : 230;
  const cx = y => (y <= bendAt ? 0 : turn * Math.min(1, (y - bendAt) / Math.max(40, len - bendAt)));
  const gy = len - 5, gx = cx(gy);
  const line = []; const y0 = par === 3 ? Math.max(20, len - 45) : 30;
  for (let y = y0; y <= gy - 25; y += 40) line.push([cx(y), y]);
  line.push([cx(gy - 22), gy - 22]);
  const width = par === 3 ? 24 : 38;
  const fairways = line.length > 1 ? [ribbon(line, width)] : [];
  const slope = [(r() - 0.5) * 0.024, -0.004 - r() * 0.012];
  const green = { c: [gx, gy], rx: 13 + r() * 5, ry: 14 + r() * 5, rot: (r() - 0.5) * 30, slope };
  const pin = [gx + (r() - 0.5) * 10, gy + (r() - 0.5) * 10];
  const bunkers = [{ c: [gx + (r() < 0.5 ? -1 : 1) * (green.rx + 6), gy - 4], rx: 6, ry: 8, rot: 0 }];
  if (par > 3) bunkers.push({ c: [cx(235) + (bend >= 0 ? -1 : 1) * (width / 2 + 8), 235], rx: 9, ry: 6, rot: 15 });
  if (par === 3) bunkers.push({ c: [gx - 8, gy - green.ry - 4], rx: 8, ry: 4, rot: 10 });
  const water = [];
  if (pond) water.push({ c: [gx + pond * (green.rx + 20), gy - 30], rx: 14, ry: 24, rot: 10 });
  // tree lines down both sides, following the bend
  const side = s => { const pts = []; for (let y = 10; y <= gy + 20; y += 30) pts.push([cx(y) + s * (width / 2 + 22), y]); return pts; };
  const trees = [...treeLine(side(-1), 11, 8, 'mix', seed + 1), ...treeLine(side(1), 11, 8, 'mix', seed + 2),
                 ...treeLine(side(-1).map(p => [p[0] - 14, p[1] + 5]), 15, 10, 'mix', seed + 3),
                 ...treeLine(side(1).map(p => [p[0] + 14, p[1] + 5]), 15, 10, 'mix', seed + 4),
                 ...bluff(gx, gy + 38, 35, 8, 12, 'mix', seed + 5)];
  const minX = Math.min(0, turn) - width / 2 - 55, maxX = Math.max(0, turn) + width / 2 + 55;
  const bounds = [[minX, -20], [maxX, -20], [maxX, gy + 50], [minX, gy + 50]];
  const aim = bend && par > 3 ? [[0, bendAt]] : [];
  const dir = bend < 0 ? 'bends left (dogleg left)' : bend > 0 ? 'bends right (dogleg right)' : 'is fairly straight';
  return { name: 'Hole ' + no, par, yards, tee: [0, 0], pin, fairways, green, bunkers, water, trees, bounds, aim,
    note: `Scorecard: par ${par}, ${yards} yards (white tees). Tree-lined. In this draft the hole ${dir}${pond ? ', with a pond near the green' : ''} (made up).` };
}
const belAcres = {
  id: 'belacres9',
  name: 'Inspired by Bel Acres (front nine)',
  short: 'Inspired by Bel Acres: front 9 (not an exact map)',
  about: 'Par and yardage for holes 1 to 9 from the Bel Acres Golf & Country Club scorecard (white tees, par 36). The course is described as tree-lined; the shape of each hole here is made up. Not an exact map.',
  holes: [
    makeHole(1, 5, 505, 1, 0, 101), makeHole(2, 4, 384, -1, 0, 102), makeHole(3, 3, 125, 0, -1, 103),
    makeHole(4, 5, 480, -1, 1, 104), makeHole(5, 4, 394, 0, 0, 105), makeHole(6, 3, 183, 0, 1, 106),
    makeHole(7, 4, 426, 1, 0, 107), makeHole(8, 4, 365, -1, -1, 108), makeHole(9, 4, 380, 0, 0, 109)
  ]
};

// ---------- BREEZY BEND (from the club's hole guides Rory sent, Dec 3 2026) ----------
// Facts only: par, white-tee yardage, which way each hole bends, and where the bunkers, water and trees are
// (fromTee in yards, side x in yards: - = left, + = right). The shapes are drawn simply here, not traced.
function guideHole(o) {
  const r = rng(o.seed), len = o.yards, par = o.par;
  const bendAt = o.bendAt || len * 0.55, turn = o.bend || 0;
  const cx = y => (y <= bendAt ? 0 : turn * Math.min(1, (y - bendAt) / Math.max(40, len - bendAt)));
  const gy = len - 5, gx = cx(gy) + (o.greenX || 0);
  const width = o.width || (par === 3 ? 24 : 36);
  const line = []; const y0 = par === 3 ? Math.max(20, len - 45) : 30;
  for (let y = y0; y <= gy - 25; y += 30) line.push([cx(y), y]);
  line.push([cx(gy - 22), gy - 22]);
  const fairways = line.length > 1 ? [ribbon(line, width)] : [];
  const green = { c: [gx, gy], rx: o.grx || 14, ry: o.gry || 16, rot: o.grot || 0, slope: [(r() - 0.5) * 0.024, -0.004 - r() * 0.012] };
  const pin = [gx + (r() - 0.5) * 8, gy + (r() - 0.5) * 8];
  const bunkers = (o.bunkers || []).map(([y, x, rx, ry]) => ({ c: [cx(y) + x, y], rx: rx || 8, ry: ry || 6, rot: (r() - 0.5) * 30 }));
  const GB = { L: [-1, 0], R: [1, 0], FL: [-0.7, -0.8], FR: [0.7, -0.8], B: [0, 1] };
  for (const k of o.greenBunkers || []) { const [sx, sy] = GB[k]; bunkers.push({ c: [gx + sx * (green.rx + 5), gy + sy * (green.ry + 4)], rx: 5, ry: 7, rot: sx * 20 }); }
  const water = (o.water || []).map(([y, x, rx, ry]) => ({ c: [cx(y) + x, y], rx, ry, rot: 10 }));
  const side = (sg, off) => { const pts = []; for (let y = 10; y <= gy + 20; y += 30) pts.push([cx(y) + sg * (width / 2 + off), y]); return pts; };
  const tl = o.trees || 'both', trees = [];
  if (tl !== 'R') trees.push(...treeLine(side(-1, 18), 9, 6, 'mix', o.seed + 1), ...treeLine(side(-1, 30), 12, 8, 'mix', o.seed + 3));
  if (tl !== 'L') trees.push(...treeLine(side(1, 18), tl === 'both' ? 9 : 22, 6, 'mix', o.seed + 2), ...treeLine(side(1, 30), 14, 8, 'mix', o.seed + 4));
  trees.push(...bluff(gx, gy + 32, 30, 7, 10, 'mix', o.seed + 5));
  const minX = Math.min(0, turn) - width / 2 - 55, maxX = Math.max(0, turn) + width / 2 + 55;
  return { name: 'Hole ' + o.no, par, yards: len, tee: [0, 0], pin, fairways, green, bunkers, water, trees,
    bounds: [[minX, -20], [maxX, -20], [maxX, gy + 50], [minX, gy + 50]], aim: turn && par > 3 ? [[0, bendAt]] : [],
    note: `Par ${par}, ${len} yards (white tees). ${o.note}` };
}
const breezyBend = {
  id: 'breezy8',
  name: 'Inspired by Breezy Bend (18 holes)',
  short: 'Inspired by Breezy Bend: 18 holes (not an exact map)',
  // golf-13: where each tee is (yards: x = east, y = north of the hole 1 tee) and which way the hole points (degrees, 0 = north).
  // The course is a long north-south strip with the clubhouse at the north end (Roblin Blvd), so the holes run north and south
  // side by side. The exact order of the corridors is a best guess until Rory confirms it.
  route: [[0, 0, 180], [60, -370, 180], [120, -880, 0], [180, -560, 180], [120, -1070, 270], [-60, -1050, 0], [-120, -720, 0], [-120, -590, 0], [-180, -190, 0],
          [-240, 130, 180], [-300, -230, 180], [-360, -730, 0],
          [-420, -340, 180], [-480, -490, 180], [-540, -830, 0], [-540, -350, 0], [-600, -160, 0], [-560, 220, 90]],
  about: 'Par, white-tee yardage, bends, bunkers and water from the Breezy Bend hole guides. White tees, par 72. Shapes drawn simply here: not an exact map.',
  holes: [
    guideHole({ no: 1, par: 4, yards: 354, seed: 201, trees: 'both', greenBunkers: ['FL', 'FR'],
      note: 'Straight. Thick trees all down the left; open on the right. Two bunkers guard the front of the green.' }),
    guideHole({ no: 2, par: 5, yards: 506, seed: 202, bend: -10, bendAt: 380, bunkers: [[254, -24, 9, 6], [436, -20, 7, 5]], water: [[224, 34, 12, 20]], greenBunkers: ['R'],
      note: 'Long and narrow, drifting left at the end. Pond on the right in the drive zone, bunkers on the left at about 250 and 435 yards.' }),
    guideHole({ no: 3, par: 4, yards: 331, seed: 203, greenX: -4, bunkers: [[206, -20, 7, 5], [231, 20, 9, 6]], greenBunkers: ['R', 'FR'],
      note: 'Straight. A bunker left at about 205 yards and one right at about 230. Two bunkers on the right of the green.' }),
    guideHole({ no: 4, par: 5, yards: 494, seed: 204, bend: -12, bendAt: 330, trees: 'both', bunkers: [[244, 22, 9, 6], [416, -8, 10, 5]], greenBunkers: ['FL'],
      note: 'Long, gently curving left. Bunker right at about 245 yards, a cross bunker about 80 yards short of the green, and one front left of the green.' }),
    guideHole({ no: 5, par: 3, yards: 158, seed: 205, trees: 'R', grx: 15, gry: 20, greenBunkers: ['L'],
      note: 'Par 3 to a big green with a bunker on its left. Trees down the right.' }),
    guideHole({ no: 6, par: 4, yards: 327, seed: 206, bend: 18, bendAt: 220, bunkers: [[207, -20, 8, 6], [177, 16, 10, 6]], greenBunkers: ['R'],
      note: 'Bends right near the green. Bunkers both sides of the fairway at about 175 to 210 yards; one right of the green.' }),
    guideHole({ no: 7, par: 3, yards: 114, seed: 207, water: [[70, -22, 16, 20]], greenBunkers: ['R'],
      note: 'Short par 3 over the corner of a pond on the left. Bunker right of the green.' }),
    guideHole({ no: 8, par: 4, yards: 394, seed: 208, bend: -10, bendAt: 260, width: 30, greenBunkers: ['R'],
      note: 'Narrow and tree-lined, easing left at the end. Bunker right of the green. (Par 5 from the red tees.)' }),
    guideHole({ no: 9, par: 4, yards: 329, seed: 209, width: 30, greenBunkers: ['FL', 'FR'],
      note: 'Straight finishing hole. Scattered trees and long grass left and right; two bunkers either side of the front of the green.' }),
    guideHole({ no: 10, par: 4, yards: 348, seed: 210, bend: 14, bendAt: 230, bunkers: [[228, 16, 5, 4]], greenBunkers: ['L', 'R'],
      note: 'Swings right toward the green. Wide open grass on the left off the tee, a small bunker right at about 230 yards, bunkers both sides of the green.' }),
    guideHole({ no: 11, par: 5, yards: 488, seed: 211, bend: 4, width: 30, bunkers: [[413, -16, 5, 4]], greenBunkers: ['FR'],
      note: 'Long, narrow and lined with trees on both sides. A bunker left about 75 yards short of the green and one front right of it.' }),
    guideHole({ no: 12, par: 4, yards: 385, seed: 212, bend: -12, bendAt: 290, water: [[372, -30, 14, 14], [285, 24, 6, 10]], greenBunkers: ['R'],
      note: 'Straight, then the green tucks left behind a pond. A small pond on the right about 100 yards short of the green, and a bunker right of the green.' }),
    guideHole({ no: 13, par: 3, yards: 136, seed: 213, greenX: -4, water: [[120, 30, 14, 22]], greenBunkers: ['B'],
      note: 'Short par 3 with a pond along the right of the green and a bunker behind its left side.' }),
    guideHole({ no: 14, par: 4, yards: 334, seed: 214, bend: -34, bendAt: 200, water: [[190, -38, 12, 40]], bunkers: [[220, -16, 6, 5]], greenBunkers: ['R'],
      note: 'Dogleg left around a long pond. A bunker sits at the corner by the water, about 105 to 130 yards from the green. Bunker right of the green.' }),
    guideHole({ no: 15, par: 5, yards: 453, seed: 215, water: [[90, -30, 10, 60]], bunkers: [[323, 18, 7, 5]], greenBunkers: ['FL', 'R'],
      note: 'Long and straight. A creek runs up the left off the tee, a bunker right about 130 yards short of the green, two bunkers by the green.' }),
    guideHole({ no: 16, par: 3, yards: 179, seed: 216, trees: 'both', greenBunkers: ['FL', 'FR'],
      note: 'Par 3 over long grass to a green with a bunker on each side of the front.' }),
    guideHole({ no: 17, par: 4, yards: 361, seed: 217, bend: -6, width: 30, bunkers: [[251, -12, 6, 5]], greenBunkers: ['R'],
      note: 'Narrow and tree-lined with a gentle bend. A bunker left about 110 yards short of the green, another right of the green.' }),
    guideHole({ no: 18, par: 4, yards: 449, seed: 218, bunkers: [], water: [[285, -28, 13, 34]], greenBunkers: ['FL'],
      note: 'Long finishing par 4 (par 5 from the red tees). A pond on the left from about 130 to 200 yards short of the green; bunker front left of the green.' })
  ]
};

// ---------- DRIVING RANGE ----------
const range = {
  id: 'range', mode: 'range', name: 'Driving Range', short: 'Driving Range',
  about: 'Hit as many balls as you like. Flags every 50 yards. Each shot shows carry (in the air) and total (with roll).',
  holes: [{
    name: 'Driving Range', par: 0, note: 'Try every club and learn how far each one goes.',
    tee: [0, 0], pin: [0, 150],
    fairways: [rect(-60, 10, 60, 300)],
    green: { c: [0, 150], rx: 9, ry: 9, rot: 0, slope: [0, 0] },
    targets: [[-15, 50], [12, 100], [0, 150], [-18, 200], [15, 250]],
    bunkers: [{ c: [26, 160], rx: 6, ry: 4, rot: 0 }, { c: [-25, 205], rx: 6, ry: 4, rot: 0 }],
    water: [], trees: [...treeLine([[-90, 0], [-90, 330], [90, 330], [90, 0]], 10, 6, 'mix', 51)],
    bounds: [[-85, -20], [85, -20], [85, 325], [-85, 325]], aim: []
  }]
};

// ---------- PUTTING GREEN ----------
const putting = {
  id: 'putting', mode: 'putt', name: 'Putting Green', short: 'Putting Green',
  about: 'Practise reading the slope and judging speed. A new spot each time you hole out.',
  holes: [{
    name: 'Putting Green', par: 0, note: 'The arrows show which way the green slopes (downhill).',
    tee: [0, 0], pin: [0, 8],
    fairways: [], green: { c: [0, 6], rx: 22, ry: 18, rot: 0, slope: [0.014, -0.008] },
    bunkers: [], water: [], trees: [...bluff(0, 45, 40, 8, 14, 'mix', 61), ...bluff(-45, 10, 8, 30, 10, 'aspen', 62)],
    bounds: [[-60, -30], [60, -30], [60, 60], [-60, 60]], aim: []
  }]
};

// ---------- PITCH AND PUTT (golf-19, Dec 7 2026) ----------
// Rory: "Do you want to do pitch and putt?" Six short par 3s (60 to 115 yards): a wedge onto the green, then putt.
const pitchPutt = {
  id: 'pitchputt',
  name: 'Pitch and Putt (6 short holes)',
  short: 'Pitch and Putt',
  about: 'Six short par 3s, 60 to 115 yards. One wedge shot onto the green, then putt it in.',
  holes: [[1, 65, 0, 701], [2, 90, 0, 702], [3, 75, 1, 703], [4, 110, 0, 704], [5, 60, -1, 705], [6, 100, 0, 706]].map(([no, yd, pond, seed]) => {
    const h = makeHole(no, 3, yd, 0, pond, seed);
    h.note = `Par 3, ${yd} yards. Pick a wedge (or a short iron), land it on the green, then putt.` + (pond ? ' Watch the pond beside the green.' : '');
    return h;
  })
};

// ---------- BASIC TRAINING (golf-19, Dec 7 2026) ----------
// Rory: "Do you want to have basic training?" One easy, open par 3. Yellow arrows show what to press first
// (club, then swing), and every golf tip shows again from the start.
const training = {
  id: 'training', training: true,
  name: 'Basic Training',
  short: 'Basic Training',
  about: 'Start here. One easy hole. Yellow arrows show you what to press, and tips explain each step.',
  holes: [(() => { const h = makeHole(1, 3, 95, 0, 0, 801); h.name = 'Training Hole'; h.bunkers = []; h.note = 'An easy 95-yard par 3 with no bunkers or water. Follow the yellow arrows: pick a club, then swing. On the green, putt it in.'; return h; })()]
};

// New courses go at the END of this list: the game keys wind and course layout by position.
export const COURSES = [practice, belAcres, breezyBend, range, putting, pitchPutt, training];
