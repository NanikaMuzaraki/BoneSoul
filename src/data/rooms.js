// ---------- the Forgotten Graveyard, room by room, placed by hand ----------
// at: where the room sits in the world, in tiles. Rooms that touch and have openings opposite each other are connected.
// Shapes are drawn in order, in tiles from the room's top left corner:
//   S solid  E erase  P thin platform (jump up through, hold down + jump to drop)  K spikes  B cracked wall  D door (needs an id)
// "sky: 1" leaves the roof open to the night. A standard room has a two tile roof, floor at row 13, and walls. "open" cuts exits into it: L and R at rows 9 to 12.
// things: [what, x, y, options], standing on the tile below row y.
export const ROOMS = {
  grave: {
    n: 'A Grave With No Name', sky: 1, at: [0, 17], size: [30, 17], open: 'R', biome: 'yard', map: 'S',
    shape: [['S', 2, 12, 6, 1], ['S', 14, 11, 4, 2], ['S', 22, 10, 3, 3]],
    things: [['start', 5, 11], ['headstone', 3, 11, { npc: 'headstone' }], ['tree', 10, 12], ['urn', 16, 10], ['hint', 9, 12, { t: 'move' }], ['hint', 19, 12, { t: 'jump' }], ['lamp', 27, 12]]
  },
  path: {
    n: 'The Broken Path', at: [30, 17], size: [60, 17], open: 'LR', biome: 'yard',
    shape: [['E', 17, 13, 4, 2], ['K', 17, 14, 4], ['S', 26, 11, 7, 2], ['P', 34, 8, 4], ['P', 28, 6, 4], ['S', 40, 10, 5, 3], ['E', 50, 13, 4, 2], ['K', 50, 14, 4]],
    things: [['urn', 5, 12], ['hint', 7, 12, { t: 'attack' }], ['crawler', 11, 12], ['lamp', 14, 12], ['crawler', 30, 10], ['chest', 30, 5, { give: ['charm', 'magnet'], id: 'magnet' }], ['shards', 35, 7], ['tree', 37, 12], ['crawler', 42, 9], ['urn', 41, 9], ['wisp', 47, 7], ['urn', 57, 12], ['lamp', 47, 12]]
  },
  hub: {
    n: "The Apprentice's Lantern", at: [90, 17], size: [30, 17], open: 'LR', biome: 'yard', map: 'A',
    shape: [['E', 4, 0, 5, 2], ['P', 9, 8, 3], ['P', 4, 4, 3], ['P', 7, 0, 2], ['E', 20, 13, 5, 4], ['P', 20, 13, 5], ['P', 20, 16, 3]],
    things: [['altar', 15, 12, { id: 'hub' }], ['npc', 11, 12, { npc: 'apprentice' }], ['lamp', 12, 12], ['lamp', 18, 12], ['hint', 22, 12, { t: 'drop' }], ['tree', 27, 12]]
  },
  rows: {
    n: 'Rows of the Unnamed', at: [120, 17], size: [60, 17], open: 'LR', biome: 'yard',
    shape: [['S', 9, 11, 8, 2], ['S', 13, 9, 4, 2], ['E', 21, 13, 11, 2], ['K', 21, 14, 11], ['P', 24, 11, 4], ['S', 32, 10, 4, 3], ['P', 28, 7, 3], ['P', 21, 5, 5], ['E', 43, 13, 4, 2], ['K', 43, 14, 4], ['S', 50, 11, 5, 2]],
    things: [['crawler', 6, 12], ['tree', 18, 12], ['wisp', 18, 6], ['urn', 14, 8], ['archer', 34, 9], ['cache', 22, 4, { n: 25, id: 'rows' }], ['crawler', 38, 12], ['wisp', 45, 7], ['archer', 52, 10], ['lamp', 40, 12], ['urn', 57, 12], ['lamp', 3, 12]]
  },
  gate: {
    n: 'The Yard Gate', sky: 1, at: [180, 17], size: [30, 17], open: 'LR', biome: 'yard', map: 'A',
    shape: [['E', 14, 13, 5, 4], ['P', 14, 13, 5], ['P', 15, 16, 3], ['D', 14, 13, 5, 1, 'hatch'], ['D', 26, 9, 1, 4, 'yardGate']],
    things: [['altar', 8, 12, { id: 'gate' }], ['lamp', 5, 12], ['gate', 26, 12, { door: 'yardGate', key: 'cryptKey' }], ['lamp', 22, 12], ['tree', 11, 12]]
  },
  arena: {
    n: "The Keeper's Yard", sky: 1, at: [210, 17], size: [40, 17], open: 'LR', biome: 'yard', map: 'B',
    shape: [['D', 1, 9, 1, 4, 'arenaL'], ['D', 38, 9, 1, 4, 'arenaR']],
    things: [['boss', 28, 12, { id: 'gravekeeper' }], ['tree', 6, 12], ['tree', 34, 12]]
  },
  threshold: {
    n: 'The Hollow Stair', sky: 1, at: [250, 17], size: [30, 17], open: 'L', biome: 'yard', map: 'X',
    shape: [['S', 9, 8, 8, 5], ['S', 17, 5, 11, 8]],
    things: [['hint', 6, 12, { t: 'leap' }], ['lamp', 4, 12], ['chest', 14, 7, { give: ['charm', 'fragile'], id: 'fragile' }], ['door', 24, 4], ['lamp', 21, 4]]
  },
  shaft: {
    n: 'The Well of Boards', at: [90, 34], size: [30, 17], open: 'LR', biome: 'crypt',
    shape: [['E', 20, 0, 5, 2], ['P', 22, 1, 3], ['P', 20, 4, 3], ['P', 22, 7, 3], ['P', 19, 10, 3]],
    things: [['crawler', 8, 12], ['urn', 5, 12], ['lamp', 14, 12], ['wisp', 11, 6], ['urn', 27, 12]]
  },
  ossuary: {
    n: 'The Ossuary', at: [30, 34], size: [60, 17], open: 'R', biome: 'crypt', map: 'N',
    shape: [['E', 0, 9, 2, 4], ['B', 0, 9, 2, 4, 'ossuary'], ['S', 20, 11, 5, 2], ['P', 27, 9, 4], ['P', 21, 7, 4], ['S', 44, 11, 3, 2]],
    things: [['npc', 38, 12, { npc: 'cartographer' }], ['lamp', 40, 12], ['guard', 14, 12], ['crawler', 30, 12], ['mural', 50, 12, { npc: 'mural' }], ['chest', 22, 6, { give: ['bone', 'soulSkull'], id: 'soulSkull' }], ['lamp', 8, 12], ['urn', 5, 12], ['urn', 45, 10], ['lamp', 55, 12]]
  },
  cell: {
    n: 'The Sealed Cell', at: [0, 34], size: [30, 17], open: 'R', biome: 'crypt', secret: 1,
    shape: [['S', 2, 11, 6, 2], ['S', 12, 11, 4, 2]],
    things: [['chest', 4, 10, { give: ['bone', 'ancientRibs'], id: 'ancientRibs' }], ['memory', 14, 10, { id: 'door' }], ['fragment', 20, 12, { id: 'cell' }], ['lamp', 9, 12], ['lamp', 24, 12]]
  },
  vaults: {
    n: 'The Keeper\'s Vaults', at: [120, 34], size: [60, 17], open: 'LR', biome: 'crypt',
    shape: [['S', 8, 11, 4, 2], ['E', 16, 13, 16, 2], ['K', 16, 14, 16], ['P', 34, 10, 3], ['P', 37, 7, 4], ['D', 43, 2, 1, 11, 'vault'], ['S', 50, 11, 4, 2]],
    things: [['crawler', 6, 12], ['mover', 16, 12, { to: 29, w: 3, sp: 44 }], ['wisp', 24, 5], ['lever', 39, 6, { door: 'vault' }], ['archer', 40, 12], ['lamp', 14, 12], ['guard', 48, 12], ['urn', 52, 10], ['lamp', 56, 12], ['urn', 33, 12]]
  },
  keyroom: {
    n: 'The Quiet Room', at: [180, 34], size: [30, 17], open: 'L', biome: 'crypt',
    shape: [['E', 14, 0, 5, 2], ['P', 14, 1, 3], ['P', 16, 4, 3], ['P', 14, 7, 3], ['P', 16, 10, 3], ['D', 1, 9, 1, 4, 'keyL']],
    things: [['pedestal', 22, 12, { id: 'key' }], ['ambush', 12, 12, { door: 'keyL', foes: [['guard', 9], ['archer', 26]], id: 'key' }], ['lever', 26, 12, { door: 'hatch' }], ['lamp', 6, 12], ['lamp', 20, 12]]
  },
  upper: {
    n: 'Above the Lantern', sky: 1, at: [90, 0], size: [30, 17], open: 'LR', biome: 'high', map: 'A',
    shape: [['E', 4, 13, 5, 4], ['P', 4, 13, 5], ['S', 13, 8, 6, 5]],
    things: [['altar', 24, 12, { id: 'upper' }], ['chest', 16, 7, { give: ['bone', 'swiftBones'], id: 'swiftBones' }], ['wisp', 11, 5], ['lamp', 21, 12], ['tree', 27, 12]]
  },
  bell: {
    n: 'The Bell Tower', sky: 1, at: [30, 0], size: [60, 17], open: 'R', biome: 'high',
    shape: [['E', 38, 13, 12, 2], ['K', 38, 14, 12], ['P', 43, 10, 3], ['S', 30, 9, 8, 4], ['S', 24, 12, 6, 1], ['E', 12, 13, 12, 2], ['K', 12, 14, 12], ['P', 20, 9, 2], ['P', 14, 7, 3], ['S', 2, 9, 9, 4]],
    things: [['archer', 33, 8], ['wisp', 46, 6], ['wisp', 24, 5], ['crawler', 54, 12], ['bell', 5, 8, { id: 'bell' }], ['memory', 8, 8, { id: 'bell' }], ['chest', 35, 8, { give: ['bone', 'hollowSpine'], id: 'hollowSpine' }], ['lamp', 52, 12], ['lamp', 9, 8], ['lamp', 27, 11]]
  },
  canopy: {
    n: 'The Highest Graves', sky: 1, at: [120, 0], size: [60, 17], open: 'L', biome: 'high',
    shape: [['S', 12, 8, 7, 5], ['E', 19, 13, 12, 2], ['K', 19, 14, 12], ['P', 24, 9, 2], ['S', 31, 9, 6, 4], ['S', 46, 8, 12, 5]],
    things: [['guard', 16, 7], ['wisp', 26, 5], ['guard', 41, 12, { elite: 1 }], ['chest', 53, 7, { give: ['bone', 'warriorArm'], id: 'warriorArm' }], ['memory', 34, 8, { id: 'hum' }], ['fragment', 56, 7, { id: 'canopy' }], ['chest', 49, 7, { give: ['weapon', 'spade'], id: 'spade' }], ['lamp', 8, 12], ['lamp', 44, 12], ['tree', 38, 12]]
  }
};
export const REGION = 'The Forgotten Graveyard';
export const HINTS = { move: ['{left} {right} to walk'], jump: ['{jump} to jump. Hold it to go higher'], attack: ['{attack} to strike. Hold it for a heavy blow', '{dodge} to tumble through danger'], drop: ['Hold {down} and press {jump} to drop through boards'], leap: ['Press {jump} again in midair'] };
