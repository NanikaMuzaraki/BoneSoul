// ---------- ways between rooms, and waylights: what turns a row of rooms into a place worth exploring ----------
// Both are written here in one line each and added to the rooms they belong to when the game loads.
// WAYS: a climb between a room and the one under it (or a gap between two side by side) that starts barred. The lever stands on the far side,
// so the first walk is a journey and every later one has a choice. [id, upper or left room, lower or right room, column in the lower room, style, lever room, lever x, lever row]
//   styles: steps, ash (boards that fall away), twin (gold and violet, needs Soul Shift), chute (two walls to kick up between, needs Grave Cling), lift, swim, sink (from deep water into a dry room: no boards, you cannot drop through them under water), wind (rising air), bare (the room has its own way up), side
// LIGHTS: waylights. One stands in every room that would otherwise only be passed through, at the top of a climb. [room, column, row the climb starts from, style, row of the light if it stands on something that is already there]
import { ROOMS } from './rooms.js';
export const WAYS = [
  ['heights', 'hmhigh', 'canopy', 17, 'steps', 'hmhigh', 21],
  ['bough', 'skybough', 'antlers', 21, 'steps', 'skybough', 76],
  ['boughfoot', 'skybough', 'thornway', 4, 'steps'],
  ['nest', 'crown', 'nest', 6, 'side', 'nest', 3],
  ['bazaar', 'market', 'undermarket', 36, 'swim', 'undermarket', 44],
  ['keel', 'galleries', 'keeldrop', 23, 'steps', 'keeldrop', 27, 8],
  ['keelfoot', 'keeldrop', 'dlanding', 5, 'steps'],
  ['store', 'coldstore', 'cellar', 9, 'side', 'cellar', 9],
  ['flues', 'chimneys', 'cinderflue', 9, 'side'],
  ['fluefall', 'cinderflue', 'bellows', 54, 'ash', 'cinderflue', 78],
  ['counted', 'graves', 'store', 9, 'side', 'store', 16],
  ['unread', 'tower', 'underread', 26, 'side'],
  ['vigil', 'vigil', 'underread', 83, 'steps', 'underread', 77],
  ['candles', 'undercroft', 'toyroom', 9, 'side', 'toyroom', 19],
  ['evening', 'otrial', 'eveningloft', 23, 'twin', 'otrial', 17],
  ['dig', 'sealedhollow', 'qworks', 9, 'side', 'sealedhollow', 18],
  ['spoil', 'qcut', 'qslide', 43, 'steps', 'qslide', 51],
  ['deep', 'sdrop', 'sdeep', 8, 'ash', 'sdeep', 16],
  ['beacon', 'bbeacon', 'bshore', 41, 'bare', 'bbeacon', 46],
  ['longdrop', 'gridge', 'longdrop', 12, 'steps'],
  ['longfoot', 'longdrop', 'glanding', 6, 'steps', 'longdrop', 18],
  ['melt', 'hsummit', 'longmelt', 8, 'chute'],
  ['ice', 'hcloister', 'underice', 17, 'steps', 'underice', 10],
  ['watch', 'otrial', 'owatch', 32, 'steps', 'owatch', 36],
  ['shrinelift', 'olift', 'oshrine', 30, 'bare', 'oshrine', 20],
  ['vigillamp', 'wvigil', 'wlanding', 23, 'bare', 'wvigil', 18],
  ['choirfall', 'cbelfry', 'cchapel', 12, 'chute', 'cbelfry', 28],
  ['press', 'gpress', 'cbelfry', 8, 'lift', 'gpress', 63],
  ['loft', 'gloft', 'gboiler', 24, 'lift', 'gloft', 20],
  ['names', 'vnames', 'vstacks', 40, 'steps', 'vnames', 56],
  ['taper', 'hwwest', 'hwwell', 12, 'ash', 'hwwell', 18],
  ['wax', 'hwtrial', 'hwvault', 10, 'steps', 'hwvault', 16],
  ['tap', 'rdeast', 'rdtap', 12, 'steps', 'rdtap', 18],
  ['shelf', 'rfwest', 'rfshelf', 31, 'chute', 'rfshelf', 38],
  ['keep', 'bwtower', 'bwkeep', 33, 'chute', 'bwtower', 28],
  ['wrack', 'skwest', 'skrace', 9, 'bare', 'skwest', 74],
  ['ledger', 'ikeast', 'vnames', 14, 'twin', 'ikeast', 20],
  ['folio', 'ikshrine', 'iktrial', 20, 'steps', 'ikshrine', 18],
  ['belfryfall', 'stloft', 'strace', 13, 'steps', 'stloft', 41],
  ['crownbell', 'smbell', 'smeast', 39, 'twin', 'smbell', 14],
  ['tidefall', 'utfloor', 'utdrop', 26, 'sink', 'utdrop', 22]
];
export const LIGHTS = [
  ['shaft', 20, 0, '', 9], ['processional', 32, 13, 'chute'], ['dripcave', 20, 0, '', 9],
  ['sunkenstep', 11, 0, '', 9], ['qlift', 14, 43, 'steps'], ['qslide', 46, 0, '', 6],
  ['freeds', 30, 0, '', 11], ['fhollow', 10, 0, '', 13], ['fdeep', 70, 13, 'cap'],
  ['dsunk', 20, 0, '', 9], ['sflow', 55, 13, 'ash'], ['sdrop', 16, 56, 'ash'],
  ['gwind', 7, 13, 'wind'], ['gbridge', 35, 0, '', 10], ['hterrace', 40, 13, 'chute'],
  ['hcrevfoot', 25, 0, '', 15], ['hcloister', 38, 13, 'chute'], ['hspire', 10, 41, 'chute'],
  ['bdunes', 38, 13, 'steps'], ['blight', 16, 47, 'steps'], ['oclimb', 8, 0, '', 12],
  ['ostreet', 47, 13, 'steps'], ['ohook', 3, 13, 'steps'], ['wbridge', 54, 13, 'chute'],
  ['cnave', 3, 13, 'twin'], ['cwest', 30, 13, 'chute'], ['cshaft', 10, 64, 'steps'],
  ['gwest', 30, 13, 'lift'], ['gpress', 3, 13, 'lift'], ['gwshaft', 3, 64, 'steps'],
  ['gcrown', 17, 13, 'steps'], ['vwest', 30, 13, 'twin'], ['vshaft', 10, 64, 'steps'],
  ['hwbridge', 5, 13, 'steps'], ['hwdeep', 44, 13, 'steps'], ['rdlow', 11, 13, 'cap'],
  ['stdive', 15, 30, 'steps'], ['stnave', 30, 13, 'steps'], ['stlow', 64, 13, 'steps'],
  ['rfgarden', 34, 13, 'steps'], ['rfdeep', 9, 13, 'steps'], ['bwwall', 5, 13, 'steps'],
  ['skgap', 5, 13, 'steps'], ['skcave', 25, 13, 'steps'], ['ikshrine', 7, 13, 'steps'],
  ['iklift', 18, 0, '', 46], ['smwest', 27, 13, 'twin'], ['smhall', 32, 13, 'chute'],
  ['smstair', 3, 13, 'steps'], ['utfloor', 35, 13, 'steps'], ['utlow', 29, 13, 'steps']
];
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
    else if (style === 'lift') { B.shape.push(['P', c, 1, 4]); B.things.push(['mover', c, d - 1, { w: 3, up: d - 4, sp: 60 }]); }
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
  if (style === 'wind') S.push(['U', x + 1, F - 11, 4, 11]);
  S.push(['S', x + 6, F - up, 5, 1]); R.things.push(['waylight', x + 8, F - up - 1]);
}
