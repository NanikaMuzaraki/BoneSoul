// ---------- ways between rooms, and waylights: what turns a row of rooms into a place worth exploring ----------
// Both are written here in one line each and added to the rooms they belong to when the game loads.
// WAYS: a climb between a room and the one under it (or a gap between two side by side) that starts barred. The lever stands on the far side,
// so the first walk is a journey and every later one has a choice. [id, upper or left room, lower or right room, column in the lower room, style, lever room, lever x, lever row]
//   styles: steps, rope (hold up to climb), ledge (rock on alternate sides), cap (a mushroom to bounce on), glide (platforms that slide), ash (boards that fall away), twin (gold and violet, needs Soul Shift), chute (two walls to kick up between, needs Grave Cling), lift, swim, sink (from deep water into a dry room: no boards, you cannot drop through them under water), wind (rising air), bare (the room has its own way up), side
// LIGHTS: waylights. One stands in every room that would otherwise only be passed through, at the top of a climb. [room, column, row the climb starts from, style, row of the light if it stands on something that is already there]
import { ROOMS } from './rooms.js';
export const WAYS = [
  ['heights', 'hmhigh', 'canopy', 17, 'steps', 'hmhigh', 21],
  ['bough', 'skybough', 'antlers', 21, 'rope', 'skybough', 76],
  ['boughfoot', 'skybough', 'thornway', 3, 'cap'],
  ['nest', 'crown', 'nest', 6, 'side', 'nest', 3],
  ['bazaar', 'market', 'undermarket', 36, 'swim', 'undermarket', 44],
  ['keel', 'galleries', 'keeldrop', 23, 'steps', 'keeldrop', 27, 8],
  ['keelfoot', 'keeldrop', 'dlanding', 5, 'steps'],
  ['store', 'coldstore', 'cellar', 9, 'side', 'cellar', 9],
  ['flues', 'chimneys', 'cinderflue', 9, 'side'],
  ['fluefall', 'cinderflue', 'bellows', 54, 'ash', 'cinderflue', 78],
  ['counted', 'graves', 'store', 9, 'side', 'store', 16],
  ['unread', 'tower', 'underread', 26, 'side'],
  ['vigil', 'vigil', 'underread', 83, 'ledge', 'underread', 77],
  ['candles', 'undercroft', 'toyroom', 9, 'side', 'toyroom', 19],
  ['evening', 'otrial', 'eveningloft', 23, 'twin', 'otrial', 17],
  ['dig', 'sealedhollow', 'qworks', 9, 'side', 'sealedhollow', 18],
  ['spoil', 'qcut', 'qslide', 43, 'rope', 'qslide', 51],
  ['deep', 'sdrop', 'sdeep', 8, 'ash', 'sdeep', 16],
  ['beacon', 'bbeacon', 'bshore', 41, 'bare', 'bbeacon', 46],
  ['longdrop', 'gridge', 'longdrop', 12, 'steps'],
  ['longfoot', 'longdrop', 'glanding', 6, 'steps', 'longdrop', 18],
  ['melt', 'hsummit', 'longmelt', 8, 'chute'],
  ['ice', 'hcloister', 'underice', 17, 'rope', 'underice', 10],
  ['watch', 'otrial', 'owatch', 32, 'steps', 'owatch', 36],
  ['shrinelift', 'olift', 'oshrine', 30, 'bare', 'oshrine', 20],
  ['vigillamp', 'wvigil', 'wlanding', 23, 'bare', 'wvigil', 18],
  ['choirfall', 'cbelfry', 'cchapel', 12, 'chute', 'cbelfry', 28],
  ['press', 'gpress', 'cbelfry', 8, 'lift', 'gpress', 63],
  ['loft', 'gloft', 'gboiler', 24, 'lift', 'gloft', 20],
  ['names', 'vnames', 'vstacks', 40, 'lift', 'vnames', 56],
  ['taper', 'hwwest', 'hwwell', 12, 'ash', 'hwwell', 18],
  ['wax', 'hwtrial', 'hwvault', 10, 'ledge', 'hwvault', 16],
  ['tap', 'rdeast', 'rdtap', 12, 'cap', 'rdtap', 18],
  ['shelf', 'rfwest', 'rfshelf', 31, 'chute', 'rfshelf', 38],
  ['keep', 'bwtower', 'bwkeep', 33, 'chute', 'bwtower', 28],
  ['wrack', 'skwest', 'skrace', 9, 'bare', 'skwest', 74],
  ['ledger', 'ikeast', 'vnames', 14, 'twin', 'ikeast', 20],
  ['folio', 'ikshrine', 'iktrial', 20, 'rope', 'ikshrine', 18],
  ['belfryfall', 'stloft', 'strace', 13, 'rope', 'stloft', 41],
  ['crownbell', 'smbell', 'smeast', 39, 'twin', 'smbell', 14],
  ['tidefall', 'utfloor', 'utdrop', 26, 'sink', 'utdrop', 22]
];
export const LIGHTS = [
  ['shaft', 20, 0, '', 9], ['processional', 32, 13, 'chute'], ['dripcave', 20, 0, '', 9],
  ['sunkenstep', 11, 0, '', 9], ['qlift', 14, 43, 'rope'], ['qslide', 46, 0, '', 6],
  ['freeds', 30, 0, '', 11], ['fhollow', 10, 0, '', 13], ['fdeep', 70, 13, 'cap'],
  ['dsunk', 20, 0, '', 9], ['sflow', 55, 13, 'ash'], ['sdrop', 18, 56, 'ash'],
  ['gwind', 7, 13, 'wind'], ['gbridge', 35, 0, '', 10], ['hterrace', 40, 13, 'chute'],
  ['hcrevfoot', 25, 0, '', 15], ['hcloister', 38, 13, 'chute'], ['hspire', 10, 41, 'chute'],
  ['bdunes', 38, 13, 'rope'], ['blight', 16, 47, 'rope'], ['oclimb', 8, 0, '', 12],
  ['ostreet', 47, 13, 'ledge'], ['ohook', 3, 13, 'ledge'], ['wbridge', 54, 13, 'chute'],
  ['cnave', 3, 13, 'twin'], ['cwest', 30, 13, 'chute'], ['cshaft', 10, 64, 'rope'],
  ['gwest', 30, 13, 'lift'], ['gpress', 3, 13, 'lift'], ['gwshaft', 3, 64, 'rope'],
  ['gcrown', 17, 13, 'ledge'], ['vwest', 30, 13, 'twin'], ['vshaft', 14, 64, 'ledge'],
  ['hwbridge', 5, 13, 'rope'], ['hwdeep', 44, 13, 'ledge'], ['rdlow', 11, 13, 'cap'],
  ['stdive', 15, 30, 'rope'], ['stnave', 30, 13, 'steps'], ['stlow', 64, 13, 'rope'],
  ['rfgarden', 34, 13, 'rope'], ['rfdeep', 9, 13, 'ledge'], ['bwwall', 5, 13, 'rope'],
  ['skgap', 5, 13, 'ledge'], ['skcave', 25, 13, 'rope'], ['ikshrine', 7, 13, 'rope'],
  ['iklift', 21, 0, '', 46], ['smwest', 27, 13, 'twin'], ['smhall', 32, 13, 'chute'],
  ['smstair', 3, 13, 'ledge'], ['utfloor', 35, 13, 'steps'], ['utlow', 29, 13, 'ledge']
];
// CLIMBS: tall stacks of boards that some rooms were first drawn with, and what stands there instead. [room, column, first row, last row, style]
// The board on the first row stays, to stand on. "swim" only takes the boards away: the room is under water
export const CLIMBS = [
  ['nest', 40, 0, 10, 'rope'], ['lastaltar', 22, 1, 11, 'twin'], ['sealedhollow', 12, 1, 11, 'cap'], ['qsump', 35, 0, 10, 'rope'], ['qworks', 30, 1, 11, 'lift'],
  ['fdeep', 100, 0, 10, 'cap'], ['dwharf', 70, 1, 11, 'rope'], ['dhull', 40, 14, 28, 'rope'], ['sflow', 30, 1, 11, 'glide'], ['sshrine', 10, 0, 12, 'ledge'], ['gtrial', 14, 1, 11, 'rope'],
  ['hcrevfoot', 14, 0, 22, 'rope'], ['hlanding', 6, 0, 12, 'ledge'], ['bdunes', 50, 0, 12, 'rope'], ['otoll', 34, 1, 11, 'lift'], ['oclimb', 10, 15, 27, 'rope'], ['wrow', 22, 1, 11, 'ledge'],
  ['cwest', 24, 1, 11, 'rope'], ['cshaft', 12, 1, 11, 'rope'], ['geast', 22, 1, 11, 'lift'], ['gwshaft', 14, 1, 11, 'lift'], ['vwest', 24, 1, 11, 'glide'], ['vcrown', 40, 1, 11, 'ledge'],
  ['hwentry', 14, 1, 11, 'rope'], ['hwdeep', 40, 1, 11, 'ledge'], ['rdshaft', 14, 1, 27, 'rope'], ['rdlow', 40, 1, 11, 'cap'], ['stlow', 60, 1, 11, 'rope'], ['rfclimb', 18, 1, 33, 'rope'], ['rfdeep', 30, 1, 11, 'swim'],
  ['bwyard', 64, 1, 11, 'glide'], ['sklow', 40, 1, 11, 'ledge'], ['ikeast', 40, 1, 11, 'lift'], ['ikupper', 10, 1, 11, 'glide'], ['smwest', 50, 1, 11, 'twin'], ['smrace', 30, 1, 11, 'ledge'], ['utfloor', 60, 1, 11, 'swim'], ['utlow', 20, 1, 11, 'swim'],
  ['hmhigh', 38, 20, 28, 'rope'], ['hmlow', 47, 20, 28, 'rope'], ['keeldrop', 10, 14, 35, 'rope'], ['dshrine', 14, 0, 12, 'glide']
];
// one climb, from the board on row top down to the ground on row d. x: the left column of a gap four tiles wide
function climb(R, x, top, d, style) {
  const S = R.shape, T = R.things;
  if (style === 'rope') { S.push(['R', x + 1, top, 2, d - top]); T.push(['hint', x + 2, d - 1, { t: 'rope', not: 'seen.rope' }]); }
  else if (style === 'lift') T.push(['mover', x, d - 1, { w: 3, up: d - top - 3, sp: 60 }]);
  else if (style === 'cap') { T.push(['cap', x + 1, d - 1]); S.push(['P', x + 3, d - 7, 4]); for (let y = d - 10, i = 0; y > top + 1; y -= 3, i++) S.push(['P', i % 2 ? x + 3 : x - 2, y, 3]); }
  else if (style === 'glide') for (let y = d - 3, i = 0; y > top + 1; y -= 3, i++) { if (i % 2) S.push(['P', x + 3, y, 3]); else T.push(['mover', x - 3, y - 1, { w: 3, to: x + 3, sp: 38 }]); }
  else if (style === 'ledge') for (let y = d - 3, i = 0; y > top + 1; y -= 3, i++) S.push(['S', i % 2 ? x + 4 : x - 3, y, 3 - (i === 1 ? 1 : 0), 1]);
  else if (style === 'twin') for (let y = d - 3, i = 0; y > top + 1; y -= 3, i++) S.push(y - 3 > top + 1 ? ['Y', i % 2 ? x - 3 : x + 3, y, 3, 1, i % 2] : ['P', x, y, 3]);
}
for (const [id, x, a, b, style] of CLIMBS) {
  const R = ROOMS[id]; R.shape = R.shape.filter(([k, X, Y, w]) => !(k === 'P' && w <= 4 && X >= x - 5 && X <= x + 5 && Y > a && Y <= b)); const F = R.size[1] - 4; climb(R, x, a, F > b && F - b < 4 ? F : b + 2, style); // the floor, or the shelf the stack stood on
}
// REDRAWN: long zigzags of one board, rebuilt by hand. off: the boards taken away [column, row]. add: shapes. things: what moves
const REDRAWN = {
  hmwest: { off: [[9, 45], [4, 43], [9, 41], [4, 39], [9, 37], [4, 35]], add: [['P', 10, 44, 4], ['S', 2, 42, 7, 1], ['P', 3, 35, 4], ['R', 4, 35, 2, 7]] },
  hmlow: { off: [[9, 28], [4, 26], [9, 24], [4, 22], [9, 20]], add: [['P', 9, 27, 4], ['S', 2, 24, 6, 1], ['P', 9, 21, 4]] },
  hmhigh: { off: [[5, 28], [2, 26], [5, 24], [2, 22], [6, 20]], things: [['mover', 6, 29, { w: 3, up: 9, sp: 50 }]] },
  hmstair: { off: [[19, 28], [23, 26], [19, 24], [23, 22], [19, 20], [23, 18]], add: [['P', 19, 22, 4], ['R', 20, 22, 2, 8], ['P', 24, 19, 4]] },
  hmgale: { off: [[18, 26], [24, 24], [36, 20], [42, 18]], add: [['S', 24, 24, 5, 1], ['S', 42, 18, 4, 1]], things: [['mover', 17, 25, { w: 3, to: 21, sp: 34 }], ['mover', 35, 19, { w: 3, to: 39, sp: 34 }]] },
  bcliff: { off: [[36, 26], [30, 24], [18, 20], [12, 18]], add: [['S', 30, 24, 4, 1], ['S', 12, 18, 4, 1]], things: [['mover', 35, 25, { w: 3, to: 39, sp: 34 }], ['mover', 17, 19, { w: 3, to: 21, sp: 34 }]] },
  fmere: { off: [[38, 24]], things: [['mover', 36, 23, { w: 3, to: 41, sp: 34 }]] },
  fbog: { off: [[54, 26], [48, 28], [48, 24], [54, 22], [48, 16], [54, 14], [48, 12], [54, 10], [54, 6], [48, 4]], add: [['R', 49, 20, 2, 10], ['P', 53, 8, 5], ['R', 55, 8, 2, 8], ['P', 54, 5, 4]] },
  fhollow: { off: [[17, 26], [13, 28], [13, 24], [17, 22], [13, 20], [17, 18]], add: [['P', 13, 22, 4], ['R', 14, 22, 2, 8], ['P', 17, 19, 4]] },
  qdeep: { off: [[9, 24], [13, 22], [17, 20]], add: [['P', 14, 20, 4], ['R', 15, 20, 2, 6]] }
};
for (const id in REDRAWN) { const R = ROOMS[id], q = REDRAWN[id]; R.shape = R.shape.filter(s => !(s[0] === 'P' && q.off.some(o => o[0] === s[1] && o[1] === s[2]))); R.shape.push(...(q.add || [])); R.things.push(...(q.things || [])); }
export const wayName = id => { const w = WAYS.find(q => 'way.' + q[0] === id); return w && [ROOMS[w[1]].n, ROOMS[w[2]].n]; };
const floorOf = R => R.size[1] - 4;
for (const [id, a, b, c, style, room, lx, ly] of WAYS) {
  const A = ROOMS[a], B = ROOMS[b], key = 'way.' + id, bar = !!room;
  if (style === 'side') { // c: the row, in the left room, where the gap starts. Four tiles high
    const y = c + A.at[1] - B.at[1], W = A.size[0]; A.shape.push(['E', W - 2, c, 2, 4]); B.shape.push(['E', 0, y, 2, 4]); if (bar) { A.shape.push(['D', W - 2, c, 1, 4, key]); B.shape.push(['D', 1, y, 1, 4, key]); }
  } else {
    const x = c + B.at[0] - A.at[0], F = floorOf(A); let d = floorOf(B); // d: the first ground under the gap
    for (const [k, X, Y, w = 1] of B.shape) if ((k === 'S' || k === 'P') && Y > 4 && Y < d && X < c + 4 && X + w > c) d = Y;
    const wet = style === 'swim' || style === 'sink'; A.shape.push(['E', x, F, 4, 4]); if (!wet) A.shape.push(['P', x, F, 4], ['P', x, F + 2, 4]); else A.shape.push(['W', x, F, 4, 4, ...(style === 'sink' ? ['deep'] : [])]); B.shape.push(['E', c, 0, 4, 2]);
    if (bar) { A.shape.push(['D', x, F, 4, 1, key]); B.shape.push(['D', c, 0, 4, 1, key]); }
    if (style === 'swim') B.shape.push(['W', c, 0, 4, 2]);
    else if (style === 'chute') B.shape.push(['S', c - 1, 2, 1, d - 6], ['S', c + 4, 2, 1, d - 6], ['P', c, 1, 4]);
    else if (['lift', 'rope', 'cap', 'ledge', 'glide'].includes(style)) { B.shape.push(['P', c, 1, 4]); climb(B, c, 1, d, style); }
    else if (style !== 'wind') { const k = style === 'ash' ? 'A' : 'P'; B.shape.push(['P', c, 1, 4]); // 1, 4, 7 and 10 from the top: three tiles apart, one jump each
      if (style === 'twin') { for (let y = 7, i = 0; y < d - 1; y += 3, i++) B.shape.push(['Y', i % 2 ? c - 3 : c + 3, y, 3, 1, i % 2]); B.shape.push(['P', c, 4, 3]); }
      else for (let y = 4, i = 0; y < d - 1; y += 3, i++) B.shape.push([k, i % 2 ? c + 2 : c - 1, y, 3]); }
  }
  if (bar) { const R = ROOMS[room]; R.things.push(['lever', lx, ly ?? floorOf(R) - 1, { door: key }]); }
}
for (const [id, x, F, style, top] of LIGHTS) {
  const R = ROOMS[id]; if (top !== undefined) { R.things.push(['waylight', x, top]); continue; }
  const S = R.shape, up = style === 'cap' ? 7 : 9;
  if (style === 'steps' || style === 'ash') { const k = style === 'ash' ? 'A' : 'P'; S.push([k, x, F - 3, 3], [k, x + 3, F - 6, 3]); }
  if (style === 'twin') S.push(['Y', x, F - 3, 3, 1, 0], ['Y', x + 3, F - 6, 2, 1, 1]);
  if (style === 'chute') S.push(['S', x + 1, F - 10, 1, 7], ['S', x + 6, F - 8, 1, 5]);
  if (style === 'lift') R.things.push(['mover', x + 2, F - 1, { w: 3, up: 8, sp: 55 }]);
  if (style === 'cap') R.things.push(['cap', x + 3, F - 1]);
  if (style === 'rope') { S.push(['P', x + 3, F - 9, 3], ['R', x + 3, F - 9, 2, 9]); R.things.push(['hint', x + 4, F - 1, { t: 'rope', not: 'seen.rope' }]); }
  if (style === 'ledge') S.push(['S', x, F - 3, 3, 1], ['S', x + 2, F - 6, 2, 1]);
  if (style === 'wind') S.push(['U', x + 1, F - 11, 4, 11]);
  S.push(['S', x + 6, F - up, 5, 1]); R.things.push(['waylight', x + 8, F - up - 1]);
}
