// ---------- the Forgotten Graveyard, room by room, placed by hand ----------
// at: where the room sits in the world, in tiles. Rooms that touch and have openings opposite each other are connected.
// Shapes are drawn in order, in tiles from the room's top left corner:
//   W water: swim in it by pressing jump. It is drawn over the shapes and blocks nothing
//   L lava: hurts like spikes. Give it two rows, level with the floor   A ash boards: a thin platform that falls away under you and comes back
//   C slab of black glass: only Soul Breaker opens it (needs an id). What was drawn there before it is what appears when it breaks
//   I ice wall: only Abyssal Breath melts it (needs an id)   G glazed floor: slippery, give x, the row of the floor, and the width
//   N wind over an area, with 1 (east) or -1 (west) after the size
//   Y blocks of one world, with 0 (gold, solid for the living) or 1 (violet, solid after a Soul Shift) after the size. Keep them away from the room's openings, and leave a tile of air between a gold wall and a violet one
//   V veil: only a Phantom Dash gets through. Keep it one or two tiles wide, with room to land on both sides
//   S solid  E erase  P thin platform (jump up through, hold down + jump to drop)  K spikes  B cracked wall  D door (needs an id)
// "sky: 1" leaves the roof open to the night. Every room has a two tile roof, a floor four tiles thick (row 13 in a standard room), and walls. "open" cuts exits into it: L and R, four tiles high, at floor level.
// region: which map the room is drawn on. Without it, the graveyard.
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
    shape: [['S', 9, 8, 8, 5], ['S', 17, 5, 11, 8], ['E', 28, 1, 2, 4], ['D', 28, 1, 1, 4, 'forest']],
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
    shape: [['E', 14, 0, 5, 2], ['P', 14, 1, 3], ['P', 16, 4, 3], ['P', 14, 7, 3], ['P', 16, 10, 3], ['D', 1, 9, 1, 4, 'keyL'], ['E', 28, 9, 2, 4], ['V', 28, 9, 1, 4]],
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
    shape: [['S', 12, 8, 7, 5], ['E', 19, 13, 12, 2], ['K', 19, 14, 12], ['P', 24, 9, 2], ['S', 31, 9, 6, 4], ['S', 46, 8, 12, 5], ['E', 58, 4, 2, 4], ['V', 58, 4, 1, 4]],
    things: [['guard', 16, 7], ['wisp', 26, 5], ['guard', 41, 12, { elite: 1 }], ['chest', 53, 7, { give: ['bone', 'warriorArm'], id: 'warriorArm' }], ['memory', 34, 8, { id: 'hum' }], ['fragment', 56, 7, { id: 'canopy' }], ['chest', 49, 7, { give: ['weapon', 'spade'], id: 'spade' }], ['lamp', 8, 12], ['lamp', 44, 12], ['tree', 38, 12]]
  },
  loft: {
    n: 'The Loft of Lost Kites', sky: 1, at: [180, 0], size: [30, 17], biome: 'high', secret: 1,
    shape: [['E', 0, 4, 2, 4], ['S', 0, 8, 9, 5], ['P', 11, 10, 3], ['S', 21, 10, 5, 3]],
    things: [['lamp', 5, 7], ['cache', 16, 12, { n: 40, id: 'loft' }], ['fragment', 23, 9, { id: 'loft' }], ['tree', 18, 12]]
  },
  drywell: {
    n: 'The Dry Well', at: [210, 34], size: [30, 17], open: 'L', biome: 'crypt', secret: 1,
    shape: [['S', 10, 11, 5, 2], ['S', 20, 10, 4, 3]],
    things: [['wisp', 13, 6], ['cache', 12, 10, { n: 60, id: 'well' }], ['memory', 22, 9, { id: 'well' }], ['lamp', 6, 12], ['lamp', 26, 12]]
  },
  // ---- Hollowroot Forest ----
  rootgate: {
    n: 'The Green Threshold', region: 'forest', at: [280, 9], size: [30, 17], open: 'LR', biome: 'grove', map: 'A',
    shape: [['S', 19, 11, 5, 2]],
    things: [['altar', 11, 12, { id: 'rootgate' }], ['glow', 6, 12], ['glow', 16, 12], ['tree', 14, 12], ['urn', 21, 10], ['glow', 26, 12]]
  },
  caps: {
    n: 'The Canyon of Caps', region: 'forest', at: [310, -8], size: [30, 34], open: 'LR', biome: 'grove',
    shape: [['E', 28, 9, 2, 4], ['E', 12, 0, 5, 2], ['P', 3, 26, 4], ['S', 12, 24, 6, 1], ['P', 20, 21, 4], ['S', 11, 18, 6, 1], ['P', 4, 16, 4], ['P', 13, 14, 4], ['S', 21, 13, 9, 2], ['P', 5, 10, 4], ['P', 12, 7, 4], ['P', 6, 4, 3], ['P', 12, 3, 5]],
    things: [['cap', 8, 29], ['cap', 23, 29], ['cap', 13, 17], ['sporeling', 15, 23], ['sporeling', 18, 29], ['moth', 17, 9], ['shards', 5, 15], ['glow', 4, 29], ['glow', 26, 29], ['glow', 16, 23], ['glow', 25, 12], ['shards', 7, 3]]
  },
  beds: {
    n: 'The Poison Beds', region: 'forest', at: [340, 9], size: [60, 17], open: 'LR', biome: 'grove',
    shape: [['E', 12, 13, 6, 2], ['K', 12, 14, 6], ['S', 22, 11, 6, 2], ['E', 30, 13, 9, 2], ['K', 30, 14, 9], ['P', 33, 10, 3], ['P', 37, 7, 3], ['S', 44, 11, 5, 2]],
    things: [['sporeling', 7, 12], ['puffer', 20, 12], ['puffer', 25, 10], ['snapper', 46, 10], ['moth', 34, 5], ['cache', 38, 6, { n: 30, id: 'beds' }], ['puffer', 42, 12], ['sporeling', 53, 12], ['glow', 4, 12], ['glow', 28, 12], ['glow', 41, 12], ['urn', 57, 12], ['tree', 50, 12]]
  },
  town: {
    n: 'Lanternroot', region: 'forest', at: [400, 9], size: [30, 17], open: 'LR', biome: 'grove', map: 'A',
    shape: [['E', 4, 13, 5, 4], ['P', 4, 13, 5], ['P', 4, 16, 3], ['E', 20, 0, 5, 2], ['P', 20, 1, 2], ['P', 21, 4, 4], ['P', 16, 7, 4], ['P', 21, 10, 3], ['V', 28, 9, 1, 4]],
    things: [['altar', 12, 12, { id: 'town' }], ['npc', 16, 12, { npc: 'wick' }], ['npc', 22, 12, { npc: 'nettle' }], ['lamp', 10, 12], ['lamp', 18, 12], ['glow', 2, 12], ['hint', 25, 12, { t: 'dash' }], ['lamp', 25, 12]]
  },
  underroot: {
    n: 'The Underroot', region: 'forest', at: [400, 26], size: [30, 34], open: 'L', biome: 'grove',
    shape: [['E', 4, 0, 5, 2], ['P', 6, 3, 3], ['S', 11, 5, 6, 1], ['P', 19, 8, 4], ['S', 10, 11, 6, 1], ['P', 3, 14, 4], ['S', 10, 17, 7, 1], ['P', 20, 20, 4], ['S', 10, 23, 7, 1], ['P', 4, 26, 4], ['V', 1, 26, 1, 4]],
    things: [['glow', 12, 4], ['snapper', 13, 10], ['cache', 4, 13, { n: 25, id: 'under' }], ['sporeling', 14, 16], ['moth', 22, 14], ['puffer', 13, 22], ['snapper', 20, 29], ['jar', 25, 29, { id: 'jar' }], ['glow', 16, 22], ['glow', 27, 29], ['glow', 8, 29], ['cap', 17, 29]]
  },
  burrow: {
    n: 'The Burrow of Small Lights', region: 'forest', at: [370, 43], size: [30, 17], open: 'R', biome: 'grove', secret: 1,
    shape: [['S', 5, 11, 6, 2], ['S', 16, 11, 4, 2]],
    things: [['chest', 7, 10, { give: ['weapon', 'sickle'], id: 'sickle' }], ['fragment', 18, 10, { id: 'burrow' }], ['memory', 13, 12, { id: 'seed' }], ['glow', 3, 12], ['glow', 12, 12], ['glow', 24, 12]]
  },
  crown: {
    n: 'The Crown of the Caps', region: 'forest', sky: 1, at: [310, -25], size: [30, 17], biome: 'grove',
    shape: [['E', 12, 13, 5, 4], ['P', 12, 13, 5], ['P', 13, 16, 3], ['S', 3, 10, 6, 3], ['S', 20, 10, 8, 3]],
    things: [['chest', 24, 9, { give: ['charm', 'drift'], id: 'drift' }], ['cache', 5, 9, { n: 35, id: 'crown' }], ['moth', 15, 5], ['glow', 10, 12], ['glow', 21, 9], ['tree', 26, 9]]
  },
  boughs: {
    n: 'The High Boughs', region: 'forest', sky: 1, at: [340, -8], size: [60, 17], open: 'LR', biome: 'grove',
    shape: [['E', 9, 13, 11, 2], ['K', 9, 14, 11], ['P', 13, 11, 4], ['S', 23, 10, 5, 3], ['E', 29, 13, 14, 2], ['K', 29, 14, 14], ['P', 34, 8, 4], ['S', 44, 11, 6, 2], ['E', 50, 0, 4, 2], ['S', 48, 2, 2, 6], ['S', 54, 2, 2, 6]],
    things: [['moth', 15, 5], ['cap', 21, 12], ['snapper', 25, 9], ['mover', 29, 12, { to: 40, w: 3, sp: 40 }], ['chest', 36, 7, { give: ['bone', 'mothSpine'], id: 'mothSpine' }], ['moth', 39, 5], ['puffer', 47, 10], ['sporeling', 53, 12], ['glow', 5, 12], ['glow', 43, 12], ['glow', 56, 12]]
  },
  loom: {
    n: 'The Loom', region: 'forest', at: [400, -8], size: [30, 17], open: 'L', biome: 'grove',
    shape: [['D', 1, 9, 1, 4, 'loomL'], ['E', 20, 13, 5, 4], ['P', 20, 13, 5], ['P', 21, 16, 3], ['D', 20, 13, 5, 1, 'loomHatch']],
    things: [['ambush', 8, 12, { door: 'loomL', foes: [['sporeling', 5], ['moth', 18], ['snapper', 12]], id: 'loom' }], ['loom', 15, 12], ['memory', 18, 12, { id: 'loom' }], ['lever', 27, 12, { door: 'loomHatch' }], ['glow', 4, 12], ['glow', 25, 12]]
  },
  thornway: {
    n: 'The Thornway', region: 'forest', at: [430, 9], size: [60, 17], open: 'LR', biome: 'grove',
    shape: [['E', 8, 13, 10, 2], ['K', 8, 14, 10], ['S', 21, 11, 4, 2], ['E', 27, 13, 9, 2], ['K', 27, 14, 9], ['S', 39, 2, 2, 7], ['V', 39, 9, 2, 4], ['E', 45, 13, 10, 2], ['K', 45, 14, 10], ['P', 49, 10, 2]],
    things: [['moth', 13, 6], ['snapper', 23, 10], ['moth', 32, 5], ['sporeling', 43, 12], ['glow', 4, 12], ['glow', 19, 12], ['glow', 37, 12], ['shards', 50, 9], ['glow', 57, 12]]
  },
  antlers: {
    n: 'Where the Antlers Fell', region: 'forest', at: [490, 9], size: [30, 17], open: 'LR', biome: 'grove', map: 'A',
    shape: [],
    things: [['altar', 13, 12, { id: 'antlers' }], ['glow', 7, 12], ['glow', 19, 12], ['tree', 10, 12], ['tree', 22, 12], ['urn', 25, 12], ['urn', 4, 12]]
  },
  court: {
    n: "Old Briar's Court", region: 'forest', sky: 1, at: [520, 9], size: [40, 17], open: 'LR', biome: 'grove', map: 'B',
    shape: [['D', 1, 9, 1, 4, 'briarL'], ['D', 38, 9, 1, 4, 'briarR']],
    things: [['boss', 28, 12, { id: 'briar' }], ['tree', 7, 12], ['tree', 33, 12]]
  },
  stair: {
    n: 'The Drowned Stair', region: 'forest', at: [560, 9], size: [30, 17], open: 'L', biome: 'grove', map: 'X',
    shape: [['S', 14, 11, 14, 2], ['E', 28, 7, 2, 4], ['D', 28, 7, 1, 4, 'sunken']],
    things: [['glow', 5, 12], ['cache', 9, 12, { n: 50, id: 'stair' }], ['glow', 16, 10], ['door', 22, 10, { id: 'sunken' }]]
  },
  nest: {
    n: 'The Nest Above Everything', region: 'forest', sky: 1, at: [340, -25], size: [60, 17], biome: 'grove', secret: 1,
    shape: [['E', 50, 13, 4, 4], ['P', 50, 13, 4], ['S', 36, 11, 8, 2], ['E', 18, 13, 12, 2], ['K', 18, 14, 12], ['P', 23, 10, 3], ['S', 5, 9, 9, 4]],
    things: [['moth', 40, 5], ['moth', 24, 4], ['snapper', 39, 10], ['chest', 8, 8, { give: ['charm', 'echo'], id: 'echo' }], ['memory', 12, 8, { id: 'nest' }], ['cache', 33, 12, { n: 60, id: 'nest' }], ['glow', 47, 12], ['glow', 32, 12], ['glow', 6, 8], ['tree', 57, 12]]
  },
  // ---- the Sunken Kingdom. The sea stands at world row 30 everywhere ----
  landing: {
    n: 'The Flooded Gate', region: 'sea', at: [590, 7], size: [30, 17], open: 'LR', biome: 'sea', map: 'A',
    shape: [['S', 19, 11, 4, 2]],
    things: [['altar', 12, 12, { id: 'landing' }], ['orb', 6, 12], ['orb', 17, 12], ['urn', 20, 10], ['urn', 22, 10], ['orb', 26, 12]]
  },
  plunge: {
    n: 'The Long Plunge', region: 'sea', at: [620, 7], size: [30, 34], open: 'R', biome: 'sea',
    shape: [['E', 0, 9, 2, 4], ['S', 0, 13, 9, 2], ['P', 13, 11, 4], ['S', 20, 9, 8, 1], ['S', 12, 17, 6, 1], ['S', 21, 20, 7, 1], ['S', 2, 20, 6, 1], ['S', 9, 25, 5, 1], ['E', 0, 26, 2, 4], ['V', 1, 26, 1, 4], ['E', 12, 30, 5, 4], ['W', 0, 23, 30, 11]],
    things: [['hint', 14, 16, { t: 'swim' }], ['cache', 25, 8, { n: 40, id: 'plunge' }], ['orb', 6, 12], ['orb', 14, 16], ['orb', 25, 19], ['orb', 4, 19], ['orb', 24, 29], ['orb', 5, 29], ['jelly', 20, 15], ['eel', 20, 26]]
  },
  sunvault: {
    n: 'The Drowned Treasury', region: 'sea', at: [590, 24], size: [30, 17], open: 'R', biome: 'sea', secret: 1,
    shape: [['S', 5, 10, 6, 3], ['S', 16, 8, 5, 1], ['W', 0, 6, 30, 7]],
    things: [['chest', 8, 9, { give: ['bone', 'pearlRibs'], id: 'pearlRibs' }], ['fragment', 18, 7, { id: 'vault' }], ['cache', 3, 12, { n: 70, id: 'vault' }], ['orb', 13, 12], ['orb', 24, 12], ['jelly', 22, 9]]
  },
  cistern: {
    n: 'The Cistern', region: 'sea', at: [620, 41], size: [30, 17], open: 'R', biome: 'sea',
    shape: [['E', 12, 0, 5, 2], ['S', 4, 9, 6, 1], ['S', 20, 8, 5, 1], ['W', 0, 0, 30, 17]],
    things: [['fragment', 6, 8, { id: 'cistern' }], ['eel', 18, 11], ['orb', 9, 12], ['orb', 22, 7], ['orb', 26, 12], ['urn', 4, 12]]
  },
  undermarket: {
    n: 'The Undermarket', region: 'sea', at: [650, 41], size: [60, 17], open: 'L', biome: 'sea',
    shape: [['S', 10, 9, 7, 1], ['S', 23, 7, 3, 6], ['S', 34, 8, 7, 1], ['K', 28, 12, 6], ['S', 46, 6, 2, 7], ['S', 46, 2, 2, 1], ['W', 0, 0, 60, 17]],
    things: [['jelly', 20, 6], ['crab', 40, 12], ['eel', 30, 9], ['jelly', 43, 6], ['eel', 53, 9], ['pearl', 55, 12, { id: 'pearl' }], ['chest', 37, 7, { give: ['weapon', 'anchor'], id: 'anchor' }], ['memory', 13, 8, { id: 'tide' }], ['orb', 6, 12], ['orb', 19, 12], ['orb', 42, 12], ['orb', 51, 12]]
  },
  market: {
    n: 'The Drowned Market', region: 'sea', at: [650, 24], size: [60, 17], open: 'L', biome: 'sea',
    shape: [['E', 58, 2, 2, 4], ['S', 53, 6, 7, 7], ['S', 10, 9, 6, 1], ['S', 20, 10, 4, 3], ['S', 28, 6, 7, 1], ['K', 25, 12, 8], ['S', 41, 9, 3, 4], ['W', 0, 6, 53, 7]],
    things: [['eel', 17, 10], ['jelly', 26, 8], ['crab', 48, 12], ['eel', 38, 9], ['chest', 31, 5, { give: ['bone', 'finLegs'], id: 'finLegs' }], ['orb', 6, 12], ['orb', 13, 8], ['orb', 22, 9], ['orb', 36, 12], ['orb', 46, 12], ['orb', 56, 5]]
  },
  pocket: {
    n: 'The Air Pocket', region: 'sea', at: [710, 17], size: [30, 17], open: 'LR', biome: 'sea', map: 'A',
    shape: [['E', 4, 0, 5, 2], ['P', 5, 1, 2], ['P', 5, 4, 4], ['P', 10, 7, 4], ['P', 5, 10, 3]],
    things: [['altar', 13, 12, { id: 'pocket' }], ['npc', 18, 12, { npc: 'odile' }], ['npc', 24, 12, { npc: 'barnaby' }], ['orb', 2, 12], ['lamp', 10, 12], ['lamp', 21, 12], ['orb', 27, 12]]
  },
  galleries: {
    n: 'The Leaning Galleries', region: 'sea', at: [740, 17], size: [60, 17], open: 'LR', biome: 'sea',
    shape: [['E', 9, 13, 12, 3], ['W', 9, 13, 12, 3], ['S', 25, 10, 7, 3], ['E', 36, 13, 14, 3], ['W', 36, 13, 14, 3], ['K', 41, 15, 4], ['P', 41, 9, 4]],
    things: [['jelly', 15, 8], ['crab', 28, 9], ['eel', 38, 9], ['cache', 43, 8, { n: 45, id: 'gal' }], ['crab', 54, 12], ['orb', 5, 12], ['orb', 23, 12], ['orb', 34, 12], ['orb', 51, 12], ['urn', 57, 12]]
  },
  choirhall: {
    n: 'The Drowned Choir', region: 'sea', at: [800, 17], size: [30, 17], open: 'L', biome: 'sea',
    shape: [['D', 1, 9, 1, 4, 'choirL'], ['S', 24, 6, 4, 7]],
    things: [['ambush', 7, 12, { door: 'choirL', foes: [['eel', 18], ['crab', 11], ['jelly', 21]], id: 'choir' }], ['choir', 15, 12], ['hint', 21, 12, { t: 'cling' }], ['memory', 26, 5, { id: 'choir' }], ['orb', 4, 12], ['orb', 10, 12], ['orb', 20, 12]]
  },
  belfry: {
    n: 'The Belfry', region: 'sea', at: [710, -17], size: [30, 34], biome: 'sea',
    shape: [['E', 4, 30, 5, 4], ['P', 4, 30, 5], ['P', 5, 33, 3], ['S', 12, 20, 18, 2], ['S', 10, 18, 2, 9], ['S', 22, 13, 8, 2], ['E', 28, 9, 2, 4], ['S', 15, 5, 2, 9], ['S', 2, 9, 5, 1]],
    things: [['jelly', 18, 26], ['crab', 20, 29], ['jelly', 25, 17], ['eel', 9, 14], ['cache', 4, 8, { n: 80, id: 'belfry' }], ['orb', 12, 29], ['orb', 26, 29], ['orb', 14, 19], ['orb', 26, 19], ['orb', 25, 12]]
  },
  causeway: {
    n: 'The Broken Aqueduct', region: 'sea', at: [740, -17], size: [60, 17], open: 'LR', biome: 'sea',
    shape: [['E', 7, 13, 15, 2], ['K', 7, 14, 15], ['S', 13, 4, 2, 7], ['S', 34, 5, 3, 8], ['E', 41, 13, 12, 2], ['K', 41, 14, 12], ['S', 46, 11, 2, 2]],
    things: [['eel', 18, 7], ['crab', 28, 12], ['jelly', 31, 6], ['jelly', 44, 7], ['shards', 35, 4], ['orb', 4, 12], ['orb', 25, 12], ['orb', 39, 12], ['orb', 56, 12]]
  },
  ropes: {
    n: 'Where the Ropes Hang', region: 'sea', at: [800, -17], size: [30, 17], open: 'LR', biome: 'sea', map: 'A',
    shape: [],
    things: [['altar', 14, 12, { id: 'ropes' }], ['orb', 8, 12], ['orb', 20, 12], ['urn', 5, 12], ['urn', 24, 12]]
  },
  bellhall: {
    n: 'The Bell That Would Not Stop', region: 'sea', at: [830, -17], size: [40, 17], open: 'LR', biome: 'sea', map: 'B', tide: 1,
    shape: [['D', 1, 9, 1, 4, 'ringL'], ['D', 38, 9, 1, 4, 'ringR']],
    things: [['boss', 28, 12, { id: 'ringer' }], ['orb', 4, 12], ['orb', 35, 12]]
  },
  warmdoor: {
    n: 'The Warm Door', region: 'sea', at: [870, -17], size: [30, 17], open: 'L', biome: 'sea', map: 'X',
    shape: [['S', 14, 11, 14, 2], ['E', 28, 7, 2, 4], ['D', 28, 7, 1, 4, 'ash']],
    things: [['orb', 5, 12], ['cache', 9, 12, { n: 60, id: 'warm' }], ['lamp', 17, 10], ['door', 22, 10, { id: 'ash' }], ['lamp', 26, 10]]
  },
  // ---- the Ashen Depths ----
  kilngate: {
    n: 'The Open Kiln', region: 'ash', at: [900, -19], size: [30, 17], open: 'LR', biome: 'ash', map: 'A',
    shape: [['S', 18, 11, 5, 2]],
    things: [['altar', 10, 12, { id: 'kilngate' }], ['brazier', 5, 12], ['brazier', 15, 12], ['urn', 19, 10], ['urn', 21, 10], ['brazier', 26, 12]]
  },
  slag: {
    n: 'The Slag Road', region: 'ash', at: [930, -19], size: [60, 17], open: 'LR', biome: 'ash',
    shape: [['L', 9, 13, 6, 2], ['S', 19, 11, 5, 2], ['L', 27, 13, 11, 2], ['P', 31, 10, 3], ['S', 42, 10, 4, 3], ['L', 46, 13, 4, 2], ['E', 52, 0, 4, 2], ['S', 50, 2, 2, 6], ['S', 56, 2, 2, 6]],
    things: [['fuse', 17, 12], ['hound', 22, 10], ['vent', 25, 12], ['shards', 32, 9], ['hound', 40, 12], ['fuse', 44, 9], ['brazier', 4, 12], ['brazier', 18, 12], ['brazier', 39, 12], ['brazier', 57, 12]]
  },
  hearth: {
    n: 'The Last Hearth', region: 'ash', at: [990, -19], size: [30, 17], open: 'LR', biome: 'ash', map: 'A',
    shape: [['E', 4, 13, 5, 4], ['P', 4, 13, 5], ['P', 5, 16, 3], ['C', 4, 13, 5, 1, 'cold']],
    things: [['altar', 13, 12, { id: 'hearth' }], ['npc', 17, 12, { npc: 'bram' }], ['npc', 23, 12, { npc: 'mags' }], ['brazier', 11, 12], ['brazier', 20, 12], ['hint', 6, 12, { t: 'slam' }], ['brazier', 27, 12]]
  },
  coldstore: {
    n: 'The Cold Store', region: 'ash', at: [990, -2], size: [30, 17], biome: 'ash', secret: 1,
    shape: [['E', 4, 0, 5, 2], ['P', 4, 3, 5], ['P', 10, 6, 4], ['P', 4, 9, 4], ['S', 16, 11, 5, 2]],
    things: [['chest', 18, 10, { give: ['weapon', 'poker'], id: 'poker' }], ['whistle', 25, 12, { id: 'whistle' }], ['fuse', 13, 12], ['hound', 22, 12], ['brazier', 9, 12], ['brazier', 27, 12], ['urn', 3, 12]]
  },
  bellows: {
    n: 'The Bellows', region: 'ash', at: [1020, -19], size: [60, 17], open: 'LR', biome: 'ash',
    shape: [['L', 8, 13, 14, 2], ['A', 11, 10, 3], ['A', 16, 8, 3], ['L', 31, 13, 15, 2], ['A', 33, 10, 3], ['A', 38, 7, 3], ['A', 42, 10, 3], ['E', 50, 13, 4, 4], ['P', 50, 13, 4], ['P', 51, 16, 2], ['C', 50, 13, 4, 1, 'cellar']],
    things: [['kiln', 27, 12], ['cache', 39, 6, { n: 50, id: 'bellows' }], ['hound', 48, 12], ['vent', 29, 12], ['brazier', 4, 12], ['brazier', 24, 12], ['brazier', 56, 12], ['urn', 6, 12]]
  },
  cellar: {
    n: 'The Slag Cellar', region: 'ash', at: [1020, -2], size: [60, 17], biome: 'ash', secret: 1,
    shape: [['E', 50, 0, 4, 2], ['P', 50, 3, 4], ['P', 45, 6, 4], ['P', 50, 9, 4], ['L', 34, 13, 10, 2], ['A', 37, 10, 3], ['S', 28, 11, 4, 2], ['L', 14, 13, 12, 2], ['A', 18, 10, 3]],
    things: [['fuse', 46, 12], ['kiln', 30, 10], ['fuse', 11, 12], ['chest', 5, 12, { give: ['bone', 'emberHands'], id: 'emberHands' }], ['cache', 8, 12, { n: 70, id: 'cellar' }], ['brazier', 3, 12], ['brazier', 27, 12], ['brazier', 55, 12]]
  },
  anvil: {
    n: 'The Silent Anvil', region: 'ash', at: [1080, -19], size: [30, 17], open: 'L', biome: 'ash',
    shape: [['D', 1, 9, 1, 4, 'anvilL'], ['E', 20, 13, 5, 4], ['P', 20, 13, 5], ['P', 21, 16, 3], ['C', 20, 13, 5, 1, 'flue']],
    things: [['ambush', 7, 12, { door: 'anvilL', foes: [['hound', 12], ['kiln', 24], ['fuse', 18]], id: 'anvil' }], ['anvil', 14, 12], ['hint', 22, 12, { t: 'slam' }], ['memory', 27, 12, { id: 'anvil' }], ['brazier', 4, 12], ['brazier', 18, 12]]
  },
  flue: {
    n: 'The Long Flue', region: 'ash', at: [1080, -2], size: [30, 34], open: 'R', biome: 'ash',
    shape: [['E', 20, 0, 5, 2], ['P', 20, 3, 5], ['P', 14, 6, 4], ['S', 2, 9, 26, 2], ['E', 5, 9, 4, 2], ['C', 5, 9, 4, 2, 'flueA'], ['P', 5, 13, 4], ['S', 12, 15, 8, 1], ['P', 8, 18, 3], ['S', 2, 21, 26, 2], ['E', 22, 21, 4, 2], ['C', 22, 21, 4, 2, 'flueB'], ['P', 22, 25, 4], ['P', 15, 28, 4], ['E', 0, 26, 2, 4], ['V', 1, 26, 1, 4]],
    things: [['hound', 15, 8], ['vent', 11, 8], ['fuse', 16, 14], ['kiln', 8, 20], ['vent', 18, 20], ['hound', 10, 29], ['cache', 4, 20, { n: 45, id: 'flue' }], ['brazier', 25, 8], ['brazier', 3, 8], ['brazier', 13, 14], ['brazier', 14, 20], ['brazier', 26, 29], ['brazier', 5, 29]]
  },
  library: {
    n: 'The Burned Library', region: 'ash', at: [1050, 15], size: [30, 17], open: 'R', biome: 'ash', secret: 1,
    shape: [['S', 4, 10, 6, 3], ['S', 14, 11, 5, 2]],
    things: [['chest', 6, 9, { give: ['charm', 'cinder'], id: 'cinder' }], ['memory', 16, 10, { id: 'ledger' }], ['fragment', 12, 12, { id: 'library' }], ['brazier', 9, 9], ['brazier', 22, 12]]
  },
  crucible: {
    n: 'The Crucible', region: 'ash', at: [1110, 15], size: [60, 17], open: 'LR', biome: 'ash',
    shape: [['L', 8, 13, 9, 2], ['A', 11, 10, 3], ['S', 17, 11, 4, 2], ['L', 25, 13, 14, 2], ['S', 43, 10, 5, 3], ['L', 48, 13, 6, 2]],
    things: [['fuse', 6, 12], ['vent', 19, 10], ['hound', 23, 12], ['mover', 25, 12, { to: 36, w: 3, sp: 42 }], ['shards', 32, 8], ['kiln', 45, 9], ['fuse', 41, 12], ['hound', 56, 12], ['brazier', 4, 12], ['brazier', 22, 12], ['brazier', 40, 12], ['brazier', 57, 12]]
  },
  quench: {
    n: 'The Quenching Pool', region: 'ash', at: [1170, 15], size: [30, 17], open: 'LR', biome: 'ash', map: 'A',
    shape: [['E', 18, 13, 6, 3], ['W', 18, 13, 6, 3]],
    things: [['altar', 11, 12, { id: 'quench' }], ['brazier', 6, 12], ['brazier', 15, 12], ['urn', 4, 12], ['urn', 26, 12]]
  },
  forge: {
    n: 'The Fire He Kept', region: 'ash', at: [1200, 15], size: [40, 17], open: 'LR', biome: 'ash', map: 'B',
    shape: [['D', 1, 9, 1, 4, 'smithL'], ['D', 38, 9, 1, 4, 'smithR']],
    things: [['boss', 28, 12, { id: 'smith' }], ['brazier', 5, 12], ['brazier', 34, 12]]
  },
  coldgate: {
    n: 'The Frosted Door', region: 'ash', at: [1240, 15], size: [30, 17], open: 'L', biome: 'ash', map: 'X',
    shape: [['S', 14, 11, 14, 2], ['E', 28, 7, 2, 4], ['D', 28, 7, 1, 4, 'frost']],
    things: [['brazier', 5, 12], ['cache', 9, 12, { n: 70, id: 'cold' }], ['orb', 17, 10], ['door', 22, 10, { id: 'frost' }], ['orb', 26, 10]]
  },
  chimneys: {
    n: 'The Chimney Tops', region: 'ash', sky: 1, at: [930, -36], size: [60, 17], biome: 'ash', secret: 1,
    shape: [['E', 52, 13, 4, 4], ['P', 52, 13, 4], ['S', 36, 10, 6, 3], ['L', 18, 13, 14, 2], ['A', 27, 10, 3], ['A', 21, 8, 3], ['S', 5, 9, 9, 4]],
    things: [['hound', 46, 12], ['fuse', 39, 9], ['chest', 8, 8, { give: ['bone', 'chainSpine'], id: 'chainSpine' }], ['fragment', 11, 8, { id: 'chimneys' }], ['memory', 33, 12, { id: 'chimney' }], ['cache', 3, 12, { n: 60, id: 'chimneys' }], ['brazier', 49, 12], ['brazier', 34, 12], ['brazier', 6, 8]]
  },
  // ---- the Frozen Reliquary ----
  rimegate: {
    n: 'The Frosted Steps', region: 'frost', at: [1270, 13], size: [30, 17], open: 'LR', biome: 'frost', map: 'A',
    shape: [['S', 18, 11, 6, 2], ['G', 18, 11, 6]],
    things: [['altar', 10, 12, { id: 'rimegate' }], ['candle', 5, 12], ['candle', 15, 12], ['urn', 21, 10], ['candle', 27, 12]]
  },
  processional: {
    n: 'The Processional', region: 'frost', at: [1300, 13], size: [60, 17], open: 'LR', biome: 'frost',
    shape: [['G', 6, 13, 14], ['E', 20, 13, 5, 2], ['K', 20, 14, 5], ['S', 26, 11, 6, 2], ['G', 26, 11, 6], ['G', 32, 13, 11], ['E', 43, 13, 4, 2], ['K', 43, 14, 4], ['E', 52, 13, 4, 4], ['P', 52, 13, 4], ['P', 53, 16, 2], ['C', 52, 13, 4, 1, 'graves']],
    things: [['icicle', 11, 2], ['icicle', 15, 2], ['owl', 22, 6], ['acolyte', 29, 8], ['icicle', 35, 2], ['icicle', 39, 2], ['owl', 45, 6], ['hint', 53, 12, { t: 'slam' }], ['candle', 4, 12], ['candle', 18, 12], ['candle', 34, 12], ['candle', 49, 12], ['candle', 57, 12]]
  },
  graves: {
    n: 'The Quiet Graves', region: 'frost', at: [1300, 30], size: [60, 17], biome: 'frost', secret: 1,
    shape: [['E', 52, 0, 4, 2], ['P', 52, 3, 4], ['P', 47, 6, 4], ['P', 52, 9, 4], ['G', 33, 13, 12], ['E', 23, 13, 8, 2], ['K', 23, 14, 8], ['S', 14, 2, 2, 7], ['I', 14, 9, 2, 4, 'crypt']],
    things: [['acolyte', 40, 9], ['icicle', 36, 2], ['locket', 20, 12, { id: 'locket' }], ['mimic', 33, 12], ['chest', 5, 12, { give: ['bone', 'prayerSpine'], id: 'prayerSpine' }], ['memory', 9, 12, { id: 'window' }], ['headstone', 18, 12], ['headstone', 46, 12], ['candle', 3, 12], ['candle', 12, 12], ['candle', 21, 12], ['candle', 44, 12], ['candle', 57, 12]]
  },
  cloister: {
    n: 'The Cloister of Candles', region: 'frost', at: [1360, 13], size: [30, 17], open: 'LR', biome: 'frost', map: 'A',
    shape: [],
    things: [['altar', 13, 12, { id: 'cloister' }], ['npc', 8, 12, { npc: 'pell' }], ['npc', 20, 12, { npc: 'quill' }], ['candle', 5, 12], ['candle', 11, 12], ['candle', 17, 12], ['candle', 24, 12]]
  },
  crevasse: {
    n: 'The Blue Crevasse', region: 'frost', at: [1390, 13], size: [30, 34], open: 'R', biome: 'frost',
    shape: [['E', 0, 9, 2, 4], ['S', 0, 13, 9, 2], ['P', 13, 11, 4], ['S', 21, 13, 9, 2], ['E', 28, 9, 2, 4], ['I', 26, 9, 2, 4, 'nave'], ['P', 18, 16, 3], ['S', 11, 18, 6, 1], ['G', 11, 18, 6], ['P', 21, 20, 4], ['S', 3, 22, 7, 1], ['P', 12, 25, 4], ['E', 0, 26, 2, 4], ['I', 0, 26, 2, 4, 'store']],
    things: [['owl', 15, 8], ['acolyte', 6, 18], ['owl', 24, 24], ['hint', 24, 12, { t: 'breath' }], ['shards', 14, 10], ['candle', 5, 12], ['candle', 23, 12], ['candle', 14, 17], ['candle', 5, 21], ['candle', 8, 29], ['candle', 25, 29]]
  },
  store: {
    n: 'The Room Nobody Counted', region: 'frost', at: [1360, 30], size: [30, 17], open: 'R', biome: 'frost', secret: 1,
    shape: [['S', 5, 11, 6, 2], ['G', 12, 13, 12]],
    things: [['chest', 7, 10, { give: ['charm', 'lungs'], id: 'lungs' }], ['fragment', 14, 12, { id: 'store' }], ['cache', 4, 12, { n: 80, id: 'store' }], ['icicle', 18, 2], ['candle', 10, 10], ['candle', 25, 12]]
  },
  font: {
    n: 'The Mouth of the Abyss', region: 'frost', at: [1420, 30], size: [30, 17], open: 'L', biome: 'frost',
    shape: [['D', 1, 9, 1, 4, 'fontL']],
    things: [['ambush', 7, 12, { door: 'fontL', foes: [['acolyte', 21], ['owl', 13], ['mimic', 25]], id: 'font' }], ['font', 15, 12], ['memory', 27, 12, { id: 'font' }], ['candle', 4, 12], ['candle', 20, 12]]
  },
  nave: {
    n: 'The Long Nave', region: 'frost', at: [1420, 13], size: [60, 17], open: 'LR', biome: 'frost',
    shape: [['N', 9, 2, 42, 11, -1], ['E', 13, 13, 9, 2], ['K', 13, 14, 9], ['P', 16, 10, 3], ['S', 25, 11, 6, 2], ['G', 25, 11, 6], ['E', 35, 13, 11, 2], ['K', 35, 14, 11], ['P', 39, 9, 4], ['G', 47, 13, 9]],
    things: [['owl', 19, 6], ['acolyte', 28, 7], ['mimic', 33, 12], ['cache', 41, 8, { n: 55, id: 'nave' }], ['acolyte', 50, 8], ['candle', 4, 12], ['candle', 11, 12], ['candle', 24, 12], ['candle', 34, 12], ['candle', 57, 12]]
  },
  tower: {
    n: 'The Tower Without Bells', region: 'frost', at: [1480, -4], size: [30, 34], open: 'L', biome: 'frost',
    shape: [['E', 28, 9, 2, 4], ['E', 12, 0, 5, 2], ['P', 12, 3, 5], ['P', 10, 8, 4], ['P', 4, 11, 4], ['S', 20, 13, 10, 2], ['S', 10, 14, 6, 1], ['P', 3, 16, 4], ['S', 10, 19, 8, 1], ['G', 10, 19, 8], ['P', 22, 21, 4], ['S', 13, 24, 7, 1], ['G', 13, 24, 7], ['P', 6, 27, 4]],
    things: [['acolyte', 23, 26], ['owl', 8, 21], ['mimic', 15, 18], ['owl', 20, 8], ['shards', 5, 10], ['candle', 4, 29], ['candle', 25, 29], ['candle', 16, 23], ['candle', 12, 13], ['candle', 25, 12]]
  },
  rookery: {
    n: 'The Rookery', region: 'frost', sky: 1, at: [1480, -21], size: [30, 17], biome: 'frost', secret: 1,
    shape: [['E', 12, 13, 5, 4], ['P', 12, 13, 5], ['P', 13, 16, 3], ['S', 3, 10, 6, 3], ['S', 21, 9, 6, 4], ['N', 2, 2, 26, 11, 1]],
    things: [['owl', 10, 5], ['owl', 19, 4], ['chest', 24, 8, { give: ['weapon', 'icicle'], id: 'icicle' }], ['fragment', 5, 9, { id: 'rookery' }], ['candle', 10, 12], ['candle', 19, 12]]
  },
  names: {
    n: 'The Hall of Names', region: 'frost', at: [1510, -4], size: [60, 17], open: 'LR', biome: 'frost',
    shape: [['S', 9, 10, 5, 3], ['G', 15, 13, 13], ['S', 29, 2, 2, 7], ['I', 29, 9, 2, 4, 'names'], ['P', 36, 9, 4], ['E', 42, 13, 8, 2], ['K', 42, 14, 8]],
    things: [['mimic', 11, 9], ['icicle', 18, 2], ['icicle', 22, 2], ['acolyte', 25, 8], ['chest', 38, 8, { give: ['bone', 'veilSkull'], id: 'veilSkull' }], ['mimic', 34, 12], ['owl', 46, 6], ['acolyte', 53, 8], ['memory', 32, 12, { id: 'names' }], ['candle', 4, 12], ['candle', 27, 12], ['candle', 40, 12], ['candle', 57, 12]]
  },
  vigil: {
    n: 'The Vigil', region: 'frost', at: [1570, -4], size: [30, 17], open: 'LR', biome: 'frost', map: 'A',
    shape: [],
    things: [['altar', 14, 12, { id: 'vigil' }], ['candle', 7, 12], ['candle', 10, 12], ['candle', 18, 12], ['candle', 21, 12], ['urn', 4, 12], ['urn', 25, 12]]
  },
  lectern: {
    n: 'The Unfinished Page', region: 'frost', at: [1600, -4], size: [40, 17], open: 'LR', biome: 'frost', map: 'B', rime: 1,
    shape: [['D', 1, 9, 1, 4, 'abbessL'], ['D', 38, 9, 1, 4, 'abbessR']],
    things: [['boss', 28, 12, { id: 'abbess' }], ['candle', 5, 12], ['candle', 34, 12]]
  },
  threshing: {
    n: 'Before the Cathedral', region: 'frost', at: [1640, -4], size: [30, 17], open: 'L', biome: 'frost', map: 'X',
    shape: [['S', 14, 11, 14, 2], ['E', 28, 7, 2, 4], ['D', 28, 7, 1, 4, 'cathedral']],
    things: [['candle', 5, 12], ['cache', 9, 12, { n: 90, id: 'cathedral' }], ['candle', 17, 10], ['door', 22, 10, { id: 'cathedral' }], ['candle', 26, 10]]
  },
  // ---- the Soul Cathedral ----
  vestibule: {
    n: 'The Open Doors', region: 'soul', at: [1670, -6], size: [30, 17], open: 'LR', biome: 'soul', map: 'A',
    shape: [['S', 18, 11, 6, 2]],
    things: [['altar', 10, 12, { id: 'vestibule' }], ['candle', 5, 12], ['candle', 15, 12], ['urn', 20, 10], ['urn', 22, 10], ['candle', 26, 12]]
  },
  colonnade: {
    n: 'The Processional of Souls', region: 'soul', at: [1700, -6], size: [60, 17], open: 'LR', biome: 'soul',
    shape: [['E', 13, 13, 6, 2], ['K', 13, 14, 6], ['S', 25, 11, 6, 2], ['Y', 26, 8, 4, 1, 1], ['P', 35, 10, 4], ['S', 40, 7, 8, 1], ['Y', 40, 2, 1, 5, 0], ['Y', 47, 2, 1, 5, 0], ['E', 52, 13, 4, 4], ['P', 52, 13, 4], ['P', 53, 16, 2], ['C', 52, 13, 4, 1, 'under']],
    things: [['censer', 16, 7], ['warden', 28, 10], ['chorister', 38, 6], ['censer', 50, 7], ['chest', 44, 6, { give: ['bone', 'glassRibs'], id: 'glassRibs' }], ['hint', 53, 12, { t: 'slam' }], ['candle', 5, 12], ['candle', 11, 12], ['candle', 22, 12], ['candle', 34, 12], ['candle', 57, 12]]
  },
  undercroft: {
    n: 'Where the Candles Are Kept', region: 'soul', at: [1700, 11], size: [60, 17], biome: 'soul', secret: 1,
    shape: [['E', 52, 0, 4, 2], ['P', 52, 3, 4], ['P', 47, 6, 4], ['P', 52, 9, 4], ['S', 30, 2, 2, 7], ['Y', 30, 9, 2, 4, 0], ['E', 14, 13, 10, 2], ['K', 14, 14, 10], ['Y', 17, 12, 4, 1, 1]],
    things: [['warden', 42, 12], ['chorister', 19, 7], ['chest', 5, 12, { give: ['bone', 'goldHands'], id: 'goldHands' }], ['memory', 9, 12, { id: 'promise' }], ['cache', 27, 12, { n: 90, id: 'under' }], ['candle', 3, 12], ['candle', 12, 12], ['candle', 35, 12], ['candle', 38, 12], ['candle', 46, 12], ['candle', 57, 12]]
  },
  candlehall: {
    n: 'The Last Candle', region: 'soul', at: [1760, -6], size: [30, 17], open: 'LR', biome: 'soul', map: 'A',
    shape: [],
    things: [['altar', 13, 12, { id: 'candlehall' }], ['npc', 8, 12, { npc: 'oriel' }], ['npc', 20, 12, { npc: 'tithe' }], ['candle', 5, 12], ['candle', 11, 12], ['candle', 17, 12], ['candle', 24, 12]]
  },
  crossing: {
    n: 'The Crossing', region: 'soul', at: [1790, -6], size: [30, 34], open: 'R', biome: 'soul',
    shape: [['E', 0, 9, 2, 4], ['S', 0, 13, 9, 2], ['P', 13, 11, 4], ['S', 21, 13, 9, 2], ['E', 28, 9, 2, 4], ['S', 25, 2, 2, 7], ['Y', 25, 9, 2, 4, 0], ['P', 18, 16, 3], ['S', 11, 18, 6, 1], ['P', 21, 20, 4], ['S', 3, 22, 7, 1], ['P', 12, 25, 4], ['E', 0, 26, 2, 4], ['S', 2, 22, 1, 1], ['Y', 3, 23, 2, 7, 0]],
    things: [['censer', 15, 8], ['warden', 13, 17], ['chorister', 24, 24], ['hint', 23, 12, { t: 'shift' }], ['shards', 14, 10], ['candle', 5, 12], ['candle', 22, 12], ['candle', 7, 21], ['candle', 8, 29], ['candle', 25, 29]]
  },
  toyroom: {
    n: 'A Very Small Room', region: 'soul', at: [1760, 11], size: [30, 17], open: 'R', biome: 'soul', secret: 1,
    shape: [['S', 5, 11, 6, 2]],
    things: [['toyCrown', 8, 10, { id: 'toyCrown' }], ['fragment', 13, 12, { id: 'toyroom' }], ['memory', 17, 12, { id: 'crown' }], ['cache', 4, 12, { n: 60, id: 'toyroom' }], ['candle', 10, 10], ['candle', 22, 12]]
  },
  mirror: {
    n: 'The Mirror', region: 'soul', at: [1820, 11], size: [30, 17], open: 'L', biome: 'soul',
    shape: [['D', 1, 9, 1, 4, 'mirrorL']],
    things: [['ambush', 7, 12, { door: 'mirrorL', foes: [['warden', 21], ['censer', 13], ['acolyte', 25]], id: 'mirror' }], ['mirror', 15, 12], ['hint', 21, 12, { t: 'shift' }], ['memory', 27, 12, { id: 'mirror' }], ['candle', 4, 12], ['candle', 10, 12], ['candle', 20, 12]]
  },
  twinnave: {
    n: 'The Nave of Both', region: 'soul', at: [1820, -6], size: [60, 17], open: 'LR', biome: 'soul',
    shape: [['E', 9, 13, 21, 2], ['K', 9, 14, 21], ['Y', 11, 12, 4, 1, 0], ['Y', 18, 11, 4, 1, 1], ['Y', 25, 11, 3, 1, 0], ['E', 36, 13, 14, 2], ['K', 36, 14, 14], ['Y', 38, 11, 3, 1, 1], ['Y', 44, 11, 3, 1, 0], ['S', 51, 2, 3, 7], ['Y', 51, 9, 1, 4, 0], ['Y', 53, 9, 1, 4, 1]],
    things: [['censer', 21, 5], ['warden', 33, 12], ['chorister', 42, 6], ['cache', 31, 12, { n: 60, id: 'twinnave' }], ['candle', 5, 12], ['candle', 34, 12], ['candle', 57, 12]]
  },
  ascent: {
    n: 'The Stair That Is Not There', region: 'soul', at: [1880, -23], size: [30, 34], open: 'L', biome: 'soul',
    shape: [['E', 28, 9, 2, 4], ['E', 12, 0, 5, 2], ['P', 12, 3, 5], ['P', 8, 7, 4], ['S', 20, 13, 10, 2], ['Y', 5, 26, 5, 1, 0], ['Y', 13, 23, 5, 1, 1], ['Y', 20, 20, 5, 1, 0], ['S', 11, 17, 6, 1], ['Y', 3, 14, 5, 1, 1], ['Y', 11, 11, 5, 1, 0]],
    things: [['warden', 20, 29], ['chorister', 18, 19], ['censer', 8, 20], ['censer', 18, 7], ['shards', 9, 6], ['candle', 5, 29], ['candle', 25, 29], ['candle', 13, 16], ['candle', 25, 12]]
  },
  eveningloft: {
    n: 'Above the Evening', region: 'soul', sky: 1, at: [1880, -40], size: [30, 17], biome: 'soul', secret: 1,
    shape: [['E', 12, 13, 5, 4], ['P', 12, 13, 5], ['P', 13, 16, 3], ['Y', 6, 10, 4, 1, 0], ['S', 2, 7, 4, 1], ['Y', 19, 10, 4, 1, 1], ['S', 24, 7, 4, 1]],
    things: [['chorister', 14, 6], ['chest', 26, 6, { give: ['weapon', 'vesper'], id: 'vesper' }], ['fragment', 3, 6, { id: 'loft' }], ['candle', 9, 12], ['candle', 20, 12]]
  },
  gallery: {
    n: 'The Gallery of Kings', region: 'soul', at: [1910, -23], size: [60, 17], open: 'LR', biome: 'soul',
    shape: [['S', 10, 2, 2, 7], ['Y', 10, 9, 2, 4, 0], ['S', 22, 2, 2, 7], ['Y', 22, 9, 2, 4, 1], ['E', 28, 13, 10, 2], ['K', 28, 14, 10], ['Y', 31, 11, 4, 1, 1], ['S', 43, 2, 3, 7], ['Y', 43, 9, 1, 4, 1], ['Y', 45, 9, 1, 4, 0]],
    things: [['warden', 17, 12], ['censer', 33, 5], ['chorister', 40, 7], ['warden', 51, 12], ['cache', 41, 12, { n: 70, id: 'gallery' }], ['candle', 6, 12], ['candle', 14, 12], ['candle', 26, 12], ['candle', 48, 12], ['candle', 56, 12]]
  },
  lastaltar: {
    n: 'Outside His Door', region: 'soul', at: [1970, -23], size: [30, 17], open: 'LR', biome: 'soul', map: 'A',
    shape: [],
    things: [['altar', 14, 12, { id: 'lastaltar' }], ['candle', 7, 12], ['candle', 10, 12], ['candle', 18, 12], ['candle', 21, 12], ['urn', 4, 12], ['urn', 25, 12]]
  },
  throne: {
    n: 'The Throne of Elarion', region: 'soul', at: [2000, -23], size: [40, 17], open: 'LR', biome: 'soul', map: 'B',
    shape: [['D', 1, 9, 1, 4, 'kingL'], ['D', 38, 9, 1, 4, 'kingR']],
    things: [['boss', 28, 12, { id: 'king' }], ['candle', 5, 12], ['candle', 34, 12]]
  },
  heartroom: {
    n: 'The Soulheart', region: 'soul', at: [2040, -23], size: [30, 17], open: 'L', biome: 'soul', map: 'X',
    shape: [['S', 11, 12, 12, 1]],
    things: [['soulheart', 17, 11, { id: 'heart' }], ['candle', 5, 12], ['candle', 9, 12], ['candle', 25, 12]]
  }
};
export const REGIONS = { yard: 'The Forgotten Graveyard', forest: 'Hollowroot Forest', sea: 'The Sunken Kingdom', ash: 'The Ashen Depths', frost: 'The Frozen Reliquary', soul: 'The Soul Cathedral' };
export const HINTS = { move: ['{left} {right} to walk'], jump: ['{jump} to jump. Hold it to go higher'], attack: ['{attack} to strike. Hold it for a heavy blow', '{dodge} to tumble through danger'], drop: ['Hold {down} and press {jump} to drop through boards'], leap: ['Press {jump} again in midair'], dash: ['Press {dodge} in midair to dash through the veil'], swim: ['Press {jump} in water to swim up'], cling: ['Press toward a wall in midair to hold on', '{jump} to push away from it and climb'], slam: ['In midair, hold {down} and press {special} to break the glass below'], breath: ['Hold {up} and press {special} to breathe on the ice'], shift: ['Press {shift} to step into the other world', 'Gold is solid here, violet is solid there'] };
