// ---------- the City of Bone, rebuilt so that no room is just a long floor ----------
// Every line is one room. add: extra shapes, the same letters as in rooms.js. things: extra things.
// move: { thing column: new column } for enemies and lamps only. A chest or a memory is known by its column, so those must stay where they are.
// Whatever stood on the floor is lifted onto the new ground by itself.
import { ROOMS } from './rooms.js';
import './ways.js';
{ // everything stays inside this block, so its short names cannot clash with other files
const mound = (x, w, a = 3, b = 3) => [['S', x, 11, w, 2], ['S', x + a, 9, w - a - b, 2]]; // a low hill of two steps
const pit = (x, w) => [['E', x, 13, w, 2], ['K', x, 14, w]], pool = (x, w) => [['E', x, 13, w, 2], ['W', x, 13, w, 2]];
const rope = (x, y = 4, h = 8) => [['P', x, y, 4], ['R', x + 1, y, 2, h]];
const slide = (x, to, y = 12, sp = 44) => ['mover', x, y, { w: 3, to, sp }], lift = (x, up, y = 12) => ['mover', x, y, { w: 3, up, sp: 50 }], cap = x => ['cap', x, 12];
const CITY = {
  // the Ward of Hallows: stalls on steps, roofs over the lanes
  wmarket: { add: [['S', 21, 11, 12, 2], ['P', 35, 8, 11], ['S', 48, 11, 12, 2], ['S', 53, 9, 6, 2]] },
  wpoor: { add: [['S', 14, 11, 5, 2], ['S', 20, 8, 8, 1], ['P', 31, 6, 5], ['S', 55, 10, 4, 3], ...pit(62, 5), ['S', 70, 9, 6, 1]] },
  wvigil: { add: [['S', 24, 9, 4, 1], ['P', 30, 6, 6], ['S', 48, 10, 5, 3]] },
  wrow: { add: [['P', 27, 9, 5], ['P', 41, 6, 5], ['S', 54, 10, 4, 1]] },
  wupper: { add: [['S', 10, 11, 7, 2], ['S', 36, 10, 5, 3], ['P', 42, 7, 5]] },
  wbelfry: { add: [['S', 16, 28, 7, 2], ['S', 36, 27, 7, 3], ['S', 40, 24, 8, 1], ['P', 50, 21, 5]] },
  // the Choir of Hollow Bells: bell ropes over open pits
  cbells: { add: [...rope(13), ['P', 20, 7, 4], ['S', 31, 9, 8, 1], ['P', 46, 7, 4], ...rope(53)] },
  cchapel: { add: [['S', 26, 11, 12, 2], ['S', 44, 11, 13, 2], ['S', 48, 9, 6, 2], ['P', 36, 7, 5]] },
  cgallery: { add: [...mound(17, 12), ...pit(45, 15), ...rope(47), ...rope(54, 5, 7)] },
  cbelfry: { add: [...pit(44, 12), ...rope(48), ['S', 57, 10, 10, 3]], move: { 48: 52 } },
  cwest: { add: [['S', 47, 11, 6, 2], ['S', 54, 8, 7, 1], ['S', 61, 10, 4, 3]] },
  ceast: { add: [...pit(12, 9), ...rope(15), ['S', 39, 10, 9, 3]] },
  ccrown: { add: [['S', 41, 11, 14, 2], ['S', 49, 9, 6, 2]] },
  // the Gearwork Marrow: platforms that never stop
  gwtrial: { add: [['S', 9, 9, 6, 1], ['S', 55, 9, 6, 1], ['P', 32, 5, 6]], things: [slide(17, 29, 7), slide(50, 38, 7)] },
  gloft: { add: [...pit(42, 15), ['S', 30, 8, 7, 1], ['S', 47, 9, 4, 1]], things: [slide(42, 47), slide(54, 50)], move: { 52: 61 } },
  geast: { add: [...pit(33, 12), ['S', 53, 10, 5, 3], ['S', 60, 8, 8, 5]], things: [slide(33, 42)], move: { 40: 48 } },
  gboiler: { add: [...pit(38, 13), ['S', 55, 10, 7, 1], ['S', 39, 6, 5, 1]], things: [slide(38, 48), lift(52, 6)] },
  gforge: { add: [['S', 12, 11, 7, 2], ...pit(49, 9), ['S', 58, 10, 6, 3]], things: [slide(49, 55)], move: { 48: 44 } },
  gwest: { add: [...pit(45, 13), ['S', 50, 9, 3, 1]], things: [slide(45, 49), slide(55, 52)], move: { 50: 52 } },
  // the High Strongvaults: heavy steps and locked galleries
  vtrial: { add: [['S', 10, 11, 6, 2], ['S', 54, 11, 6, 2], ['S', 18, 8, 6, 1], ['S', 46, 8, 6, 1], ['S', 31, 6, 8, 1]] },
  veast: { add: [['S', 12, 10, 5, 3], ['S', 19, 7, 5, 1], ['S', 32, 11, 16, 2], ['S', 40, 8, 8, 3]] },
  vstacks: { add: [['S', 10, 10, 7, 1], ['S', 18, 7, 8, 1], ['S', 28, 10, 6, 3], ['S', 48, 9, 7, 1]], things: [['cache', 21, 6]] },
  vwest: { add: [...mound(43, 14, 4, 4)] },
  vledger: { add: [['S', 10, 11, 9, 2], ['S', 14, 9, 5, 2], ['S', 56, 10, 5, 3]] },
  vhall: { add: [['S', 10, 11, 7, 2], ['S', 22, 10, 4, 3], ['S', 45, 10, 4, 3], ['S', 52, 7, 7, 1]] },
  vnames: { add: [['S', 23, 11, 9, 2], ['S', 36, 9, 8, 1], ['S', 57, 10, 8, 3]] },
  // the Candle Hollows and the Rootdeep: caps to bounce on, shelves of root
  hwmarket: { add: [['S', 9, 11, 9, 2], ['S', 23, 11, 8, 2], ['P', 17, 8, 7], ['S', 47, 9, 8, 1]] },
  hwtrial: { add: [['S', 18, 7, 6, 1], ['S', 33, 7, 6, 1]], things: [cap(16), cap(40)] },
  hwwell: { add: [['S', 42, 7, 8, 1], ...pit(50, 6)], things: [cap(40)] },
  hwwest: { add: [['S', 15, 7, 7, 1], ['S', 39, 11, 9, 2]], things: [cap(13)] },
  rdtrial: { add: [['S', 17, 7, 6, 1], ['S', 37, 7, 6, 1], ['P', 27, 5, 6]], things: [cap(14), cap(45)] },
  rdgate: { add: [['S', 8, 11, 7, 2], ['S', 41, 7, 6, 1]], things: [cap(39)] },
  rdeast: { add: [['S', 23, 7, 6, 1], ['S', 34, 11, 6, 2]], things: [cap(21)] },
  rdwest: { add: [['S', 12, 11, 6, 2], ['S', 65, 7, 8, 1]], things: [cap(63)] },
  // the Drowned Steeples: broken spires to hop between
  sttrial: { add: [['S', 13, 10, 3, 3], ['S', 44, 10, 3, 3], ['S', 19, 7, 4, 1], ['S', 37, 7, 4, 1], ['P', 27, 5, 6]] },
  steast: { add: [['S', 8, 11, 5, 2], ['S', 15, 9, 4, 1]] },
  // the Glasscoral Reef, the Brineworks, the Shellwrack: the sea has got in
  rfmouth: { add: [...pool(14, 6), ...pool(37, 6), ['S', 47, 10, 6, 3]] },
  rftrial: { add: [...pool(9, 7), ...pool(44, 7), ['S', 20, 9, 5, 1], ['S', 35, 9, 5, 1], ['P', 26, 6, 8]] },
  rfvault: { add: [...pool(11, 6), ...pool(21, 9), ['S', 24, 12, 3, 3], ['S', 35, 10, 13, 3]] },
  rfshelf: { add: [...pool(47, 13), ['S', 51, 12, 5, 3], ['S', 52, 9, 4, 1]], move: { 46: 62 } },
  rfgarden: { add: [...pool(10, 13), ['S', 15, 12, 3, 3], ['S', 14, 8, 6, 1]] },
  bwtrial: { add: [['S', 9, 10, 5, 3], ['S', 46, 10, 5, 3], ['S', 17, 7, 5, 1], ['S', 38, 7, 5, 1]] },
  bwcell: { add: [['S', 13, 2, 2, 8], ['S', 21, 2, 2, 8], ['S', 30, 11, 18, 2], ['S', 37, 9, 11, 2]] },
  bwwest: { add: [...pool(10, 9), ['S', 41, 11, 14, 2], ['S', 44, 8, 7, 1]] },
  bwkeep: { add: [...pool(10, 7), ['S', 43, 11, 8, 2]] },
  bwgate: { add: [['S', 36, 11, 11, 2], ['S', 39, 8, 5, 1], ...pool(48, 5)] },
  sktrial: { add: [...pool(20, 6), ...pool(56, 6), ['S', 28, 9, 6, 1], ['S', 48, 9, 6, 1], ['P', 37, 6, 7]], move: { 20: 18, 60: 64 } },
  skrock: { add: [...pool30(18, 8), ['S', 44, 28, 10, 2], ['S', 48, 25, 6, 1]] },
  skshore: { add: [...pool(17, 6), ...pool(26, 5), ['S', 33, 10, 5, 3]] },
  skcave: { add: [...pool(47, 9), ['S', 50, 12, 3, 3], ['S', 64, 11, 9, 2], ['S', 67, 9, 4, 2]] },
  skwest: { add: [['S', 13, 11, 7, 2], ['S', 57, 10, 7, 1], ['P', 65, 7, 4]] },
  // the Inkwell and the Crown of the city: blocks that are only there in one of the two worlds
  iktrial: { add: [['Y', 28, 10, 4, 1, 0], ['Y', 39, 10, 4, 1, 1], ['S', 48, 9, 6, 1], ['S', 32, 6, 7, 1]] },
  ikpage: { add: [['S', 17, 11, 27, 2], ['S', 23, 9, 15, 2]] },
  ikwest: { add: [['Y', 13, 10, 4, 1, 1], ['Y', 19, 7, 4, 1, 0], ...pit(38, 9), ['Y', 39, 11, 3, 1, 0], ['Y', 43, 10, 3, 1, 1]] },
  ikbind: { add: [...pit(14, 10), ['Y', 15, 11, 3, 1, 0], ['Y', 20, 10, 3, 1, 1], ['S', 38, 10, 10, 3]] },
  ikupper: { add: [['S', 45, 11, 9, 2], ['S', 22, 10, 6, 1]] },
  smeast: { add: [['S', 13, 10, 4, 3], ['S', 20, 7, 6, 1], ['S', 49, 10, 5, 3]] },
  smwest: { add: [...pit(37, 8), ['Y', 39, 11, 4, 1, 1], ['S', 56, 11, 9, 2]] }
};
function pool30(x, w) { return [['E', x, 30, w, 2], ['W', x, 30, w, 2]]; } // the same pool in a tall room
for (const id in CITY) {
  const R = ROOMS[id], q = CITY[id], F = R.size[1] - 4; R.shape.push(...(q.add || [])); for (const t of R.things) if (q.move && q.move[t[1]] !== undefined && (t[0] === 'lamp' || t.length < 4)) t[1] = q.move[t[1]];
  for (const t of R.things) { if (t[2] !== F - 1 || t[0] === 'mover') continue; let y = F - 1; while ((q.add || []).some(([k, X, Y, w = 1, h = 1]) => k === 'S' && t[1] >= X && t[1] < X + w && y >= Y && y < Y + h)) y--; t[2] = y; }
  R.things.push(...(q.things || []));
}
}
