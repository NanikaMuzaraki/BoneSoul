// ---------- the Forgotten Graveyard, room by room, placed by hand ----------
// at: where the room sits in the world, in tiles. Rooms that touch and have openings opposite each other are connected.
// Shapes are drawn in order, in tiles from the room's top left corner:
//   W water: swim in it by pressing jump. It is drawn over the shapes and blocks nothing
//   F fangs: spikes that hang from the row above and hurt a head that jumps too high. Four tiles of air under them fit a short hop, not a full jump
//   L lava: hurts like spikes. Give it two rows, level with the floor   A ash boards: a thin platform that falls away under you and comes back
//   C slab of black glass: only Soul Breaker opens it (needs an id). What was drawn there before it is what appears when it breaks
//   I ice wall: only Abyssal Breath melts it (needs an id)   G glazed floor: slippery, give x, the row of the floor, and the width
//   N wind over an area, with 1 (east) or -1 (west) after the size
//   Y blocks of one world, with 0 (gold, solid for the living) or 1 (violet, solid after a Soul Shift) after the size. Keep them away from the room's openings, and leave a tile of air between a gold wall and a violet one
//   R rope to climb (a vine, a chain, whatever the area has): two tiles wide, with a board on its first row to step onto
//   V veil: only a Phantom Dash gets through. Keep it one or two tiles wide, with room to land on both sides
//   S solid  E erase  P thin platform (jump up through, hold down + jump to drop)  K spikes  B cracked wall  D door (needs an id)
// "sky: 1" leaves the roof open to the night. Every room has a two tile roof, a floor four tiles thick (row 13 in a standard room), and walls. "open" cuts exits into it: L and R, four tiles high, at floor level.
// region: which map the room is drawn on. Without it, the graveyard.
// kind: 1  a room to learn in: spikes never take the last heart
// arc: a trail of small lights in the shape of a jump, with w in tiles and h in pixels (about 5 and 56 for a full jump, 3.2 and 34 for a short hop)
// hint with "after": only shows once the player has fallen that many times in the room
// things: [what, x, y, options], standing on the tile below row y.
export const ROOMS = {
  grave: { // the first lesson, without a word about it: a step, a gap that forgives, the same gap with spikes, then two higher walls
    n: 'A Grave With No Name', sky: 1, kind: 1, at: [-30, 17], size: [60, 17], open: 'R', biome: 'yard', map: 'S',
    shape: [['S', 2, 12, 6, 1], ['S', 14, 12, 3, 1], ['E', 22, 13, 4, 2], ['E', 31, 13, 4, 2], ['K', 31, 14, 4], ['S', 44, 11, 4, 2], ['S', 52, 10, 3, 3], ['E', 52, 0, 3, 2]],
    things: [['start', 5, 11], ['headstone', 3, 11, { npc: 'headstone' }], ['hint', 6, 12, { t: 'move' }], ['tree', 10, 12], ['hint', 14, 12, { t: 'jump' }], ['arc', 21.5, 12, { w: 5, h: 56 }], ['arc', 30.5, 12, { w: 5, h: 56 }], ['hint', 32, 12, { t: 'hold', after: 1 }], ['lamp', 28, 12], ['tree', 38, 12], ['gravebell', 42, 12], ['urn', 46, 10], ['hint', 51, 12, { t: 'hold' }], ['lamp', 57, 12]]
  },
  path: {
    n: 'The Broken Path', at: [30, 17], size: [60, 17], open: 'LR', biome: 'yard',
    shape: [['E', 17, 13, 4, 2], ['K', 17, 14, 4], ['S', 26, 11, 7, 2], ['P', 34, 8, 4], ['P', 28, 6, 4], ['S', 40, 10, 5, 3], ['S', 48, 2, 6, 6], ['F', 48, 8, 6], ['E', 50, 13, 2, 2], ['K', 50, 14, 2]],
    things: [['arc', 16.5, 12, { w: 5, h: 56 }], ['arc', 49.4, 12, { w: 3.2, h: 34 }], ['hint', 18, 12, { t: 'hold', after: 2 }], ['hint', 50, 12, { t: 'tap', after: 1 }], ['urn', 5, 12], ['hint', 7, 12, { t: 'attack' }], ['crawler', 11, 12], ['lamp', 14, 12], ['crawler', 30, 10], ['chest', 30, 5, { give: ['charm', 'magnet'], id: 'magnet' }], ['chest', 35, 7, { give: ['relic', 'tooth'], id: 'rtooth' }], ['tree', 37, 12], ['crawler', 42, 9], ['urn', 41, 9], ['wisp', 37, 4], ['urn', 57, 12], ['lamp', 46, 12]]
  },
  hub: {
    n: "The Apprentice's Lantern", at: [90, 17], size: [30, 17], open: 'LR', biome: 'yard', map: 'A',
    shape: [['E', 4, 0, 5, 2], ['P', 9, 8, 3], ['P', 10, 4, 3], ['P', 7, 0, 2], ['E', 20, 13, 5, 4], ['P', 20, 13, 5], ['P', 20, 16, 3]],
    things: [['altar', 15, 12, { id: 'hub' }], ['npc', 11, 12, { npc: 'apprentice' }], ['npc', 20, 12, { npc: 'maelis' }], ['lamp', 12, 12], ['lamp', 18, 12], ['hint', 22, 12, { t: 'drop' }], ['tree', 27, 12], ['entry', 5, 12, { to: 'ihforge', at: [6, 12], sign: 'anvil', n: "Hob's Forge" }], ['entry', 24, 12, { to: 'ihcurio', at: [6, 12], sign: 'coin', n: "Penny's Curios" }]]
  },
  rows: {
    n: 'Rows of the Unnamed', at: [120, 17], size: [60, 17], open: 'LR', biome: 'yard',
    shape: [['S', 9, 11, 8, 2], ['S', 13, 9, 4, 2], ['E', 21, 13, 11, 2], ['K', 21, 14, 11], ['P', 24, 11, 4], ['S', 32, 10, 4, 3], ['P', 28, 7, 3], ['P', 21, 5, 5], ['E', 43, 13, 4, 2], ['K', 43, 14, 4], ['S', 50, 11, 5, 2]],
    things: [['crawler', 6, 12], ['tree', 18, 12], ['wisp', 18, 6], ['urn', 14, 8], ['archer', 34, 9], ['cache', 22, 4, { n: 25, id: 'rows' }], ['crawler', 38, 12], ['wisp', 45, 7], ['archer', 52, 10], ['lamp', 40, 12], ['urn', 57, 12], ['lamp', 3, 12], ['chest', 24, 4, { give: ['weapon', 'needle'], id: 'wneedle' }]]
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
    shape: [['E', 20, 0, 5, 2], ['P', 22, 1, 3], ['P', 20, 4, 3], ['P', 22, 7, 3], ['P', 19, 10, 3], ['E', 9, 13, 4, 4], ['P', 9, 13, 4], ['P', 9, 15, 4]],
    things: [['crawler', 8, 12], ['urn', 5, 12], ['lamp', 14, 12], ['wisp', 11, 6], ['urn', 27, 12]]
  },
  ossuary: {
    n: 'The Ossuary', at: [30, 34], size: [60, 17], open: 'R', biome: 'crypt', map: 'N',
    shape: [['E', 0, 9, 2, 4], ['B', 0, 9, 2, 4, 'ossuary'], ['S', 20, 11, 5, 2], ['P', 27, 9, 4], ['P', 21, 7, 4], ['S', 44, 11, 3, 2]],
    things: [['entry', 38, 12, { to: 'ihmaps', at: [6, 12], sign: 'map', n: "The Map Room" }], ['lamp', 42, 12], ['guard', 14, 12], ['crawler', 30, 12], ['mural', 50, 12, { npc: 'mural' }], ['chest', 22, 6, { give: ['bone', 'soulSkull'], id: 'soulSkull' }], ['lamp', 8, 12], ['urn', 5, 12], ['urn', 45, 10], ['lamp', 55, 12]]
  },
  cell: {
    n: 'The Sealed Cell', at: [0, 34], size: [30, 17], open: 'LR', biome: 'crypt', secret: 1,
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
    shape: [['E', 4, 13, 5, 4], ['P', 4, 13, 5], ['S', 13, 8, 6, 5], ['P', 9, 10, 3], ['P', 20, 10, 3], ['P', 13, 6, 3], ['P', 13, 4, 3], ['P', 13, 2, 3], ['E', 13, 0, 3, 2], ['P', 13, 0, 3]],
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
    things: [['lamp', 5, 7], ['cache', 16, 12, { n: 40, id: 'loft' }], ['fragment', 23, 9, { id: 'loft' }], ['tree', 18, 12], ['chest', 18, 12, { give: ['trinket', 'button'], id: 'tbutton' }]]
  },
  drywell: {
    n: 'The Dry Well', at: [210, 34], size: [30, 17], open: 'L', biome: 'crypt', secret: 1,
    shape: [['S', 10, 11, 5, 2], ['S', 20, 10, 4, 3]],
    things: [['wisp', 13, 6], ['cache', 12, 10, { n: 60, id: 'well' }], ['memory', 22, 9, { id: 'well' }], ['lamp', 6, 12], ['lamp', 26, 12], ['chest', 14, 10, { give: ['relic', 'seed'], id: 'rseed' }]]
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
    things: [['cap', 8, 29], ['cap', 23, 29], ['cap', 13, 17], ['sporeling', 15, 23], ['sporeling', 18, 29], ['moth', 17, 9], ['chest', 5, 15, { give: ['trinket', 'doll'], id: 'tdoll' }], ['glow', 4, 29], ['glow', 26, 29], ['glow', 16, 23], ['glow', 25, 12], ['chest', 7, 3, { give: ['relic', 'feather'], id: 'rfeather' }]]
  },
  beds: {
    n: 'The Poison Beds', region: 'forest', at: [340, 9], size: [60, 17], open: 'LR', biome: 'grove',
    shape: [['E', 12, 13, 6, 2], ['K', 12, 14, 6], ['S', 22, 11, 6, 2], ['E', 30, 13, 9, 2], ['K', 30, 14, 9], ['P', 33, 10, 3], ['P', 37, 7, 3], ['S', 44, 11, 5, 2], ['S', 50, 2, 6, 6], ['F', 50, 8, 6], ['E', 52, 13, 2, 2], ['K', 52, 14, 2]],
    things: [['sporeling', 7, 12], ['puffer', 20, 12], ['puffer', 25, 10], ['snapper', 46, 10], ['moth', 34, 5], ['cache', 38, 6, { n: 30, id: 'beds' }], ['puffer', 42, 12], ['sporeling', 29, 12], ['glow', 4, 12], ['glow', 28, 12], ['glow', 41, 12], ['urn', 57, 12], ['tree', 10, 12]]
  },
  town: {
    n: 'Lanternroot', region: 'forest', at: [400, 9], size: [30, 17], open: 'LR', biome: 'grove', map: 'A',
    shape: [['E', 4, 13, 5, 4], ['P', 4, 13, 5], ['P', 4, 16, 3], ['E', 20, 0, 5, 2], ['P', 20, 1, 2], ['P', 17, 4, 3], ['P', 16, 7, 4], ['P', 17, 10, 3], ['V', 28, 9, 1, 4]],
    things: [['altar', 12, 12, { id: 'town' }], ['npc', 16, 12, { npc: 'wick' }], ['entry', 24, 12, { to: 'ihnettle', at: [6, 12], sign: 'needle', n: "Nettle's Sewing Room" }], ['lamp', 10, 12], ['lamp', 14, 12], ['glow', 2, 12], ['hint', 26, 12, { t: 'dash' }]]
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
    things: [['moth', 13, 6], ['snapper', 23, 10], ['moth', 32, 5], ['sporeling', 43, 12], ['glow', 4, 12], ['glow', 19, 12], ['glow', 37, 12], ['chest', 50, 9, { give: ['weapon', 'pike'], id: 'wpike' }], ['glow', 57, 12]]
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
    things: [['glow', 5, 12], ['cache', 9, 12, { n: 50, id: 'stair' }], ['glow', 16, 10], ['door', 22, 10, { id: 'sunken' }], ['chest', 11, 12, { give: ['trinket', 'mitten'], id: 'tmitten' }]]
  },
  nest: {
    n: 'The Nest Above Everything', region: 'forest', sky: 1, at: [340, -25], size: [60, 17], biome: 'grove', secret: 1,
    shape: [['E', 50, 13, 4, 4], ['P', 50, 13, 4], ['S', 36, 11, 8, 2], ['E', 40, 0, 4, 2], ['P', 40, 0, 4], ['P', 40, 2, 4], ['P', 40, 4, 4], ['P', 40, 6, 4], ['P', 40, 8, 4], ['P', 40, 10, 4], ['E', 18, 13, 12, 2], ['K', 18, 14, 12], ['P', 23, 10, 3], ['S', 5, 9, 9, 4]],
    things: [['moth', 40, 5], ['moth', 24, 4], ['snapper', 39, 10], ['chest', 8, 8, { give: ['charm', 'echo'], id: 'echo' }], ['memory', 12, 8, { id: 'nest' }], ['cache', 33, 12, { n: 60, id: 'nest' }], ['glow', 47, 12], ['glow', 32, 12], ['glow', 6, 8], ['tree', 57, 12], ['chest', 30, 12, { give: ['relic', 'lens'], id: 'rlens' }]]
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
    things: [['chest', 8, 9, { give: ['bone', 'pearlRibs'], id: 'pearlRibs' }], ['fragment', 18, 7, { id: 'vault' }], ['cache', 3, 12, { n: 70, id: 'vault' }], ['orb', 13, 12], ['orb', 24, 12], ['jelly', 22, 9], ['chest', 6, 9, { give: ['relic', 'drop'], id: 'rdrop' }]]
  },
  cistern: {
    n: 'The Cistern', region: 'sea', at: [620, 41], size: [30, 17], open: 'R', biome: 'sea',
    shape: [['E', 12, 0, 5, 2], ['S', 4, 9, 6, 1], ['S', 20, 8, 5, 1], ['W', 0, 0, 30, 17]],
    things: [['fragment', 6, 8, { id: 'cistern' }], ['eel', 18, 11], ['orb', 9, 12], ['orb', 22, 7], ['orb', 26, 12], ['urn', 4, 12]]
  },
  undermarket: {
    n: 'The Undermarket', region: 'sea', at: [650, 41], size: [60, 17], open: 'L', biome: 'sea',
    shape: [['S', 10, 9, 7, 1], ['S', 23, 7, 3, 6], ['S', 34, 8, 7, 1], ['K', 28, 12, 6], ['S', 46, 6, 2, 7], ['S', 46, 2, 2, 1], ['E', 50, 13, 4, 4], ['W', 0, 0, 60, 17]],
    things: [['jelly', 20, 6], ['crab', 40, 12], ['eel', 30, 9], ['jelly', 43, 6], ['eel', 53, 9], ['pearl', 55, 12, { id: 'pearl' }], ['chest', 37, 7, { give: ['weapon', 'anchor'], id: 'anchor' }], ['memory', 13, 8, { id: 'tide' }], ['orb', 6, 12], ['orb', 19, 12], ['orb', 42, 12], ['orb', 48, 12]]
  },
  market: {
    n: 'The Drowned Market', region: 'sea', at: [650, 24], size: [60, 17], open: 'L', biome: 'sea',
    shape: [['E', 58, 2, 2, 4], ['S', 53, 6, 7, 7], ['S', 10, 9, 6, 1], ['S', 20, 10, 4, 3], ['S', 28, 6, 7, 1], ['K', 25, 12, 8], ['S', 41, 9, 3, 4], ['W', 0, 6, 53, 7]],
    things: [['eel', 17, 10], ['jelly', 26, 8], ['crab', 48, 12], ['eel', 38, 9], ['chest', 31, 5, { give: ['bone', 'finLegs'], id: 'finLegs' }], ['orb', 6, 12], ['orb', 13, 8], ['orb', 22, 9], ['orb', 36, 12], ['orb', 46, 12], ['orb', 56, 5]]
  },
  pocket: {
    n: 'The Air Pocket', region: 'sea', at: [710, 17], size: [30, 17], open: 'LR', biome: 'sea', map: 'A',
    shape: [['E', 4, 0, 5, 2], ['P', 5, 1, 2], ['P', 5, 4, 4], ['P', 10, 7, 4], ['P', 5, 10, 3]],
    things: [['altar', 13, 12, { id: 'pocket' }], ['npc', 18, 12, { npc: 'odile' }], ['entry', 24, 12, { to: 'ihbarnaby', at: [6, 12], sign: 'bottle', n: "Barnaby's Bubble" }], ['orb', 2, 12], ['lamp', 10, 12], ['lamp', 21, 12], ['orb', 27, 12]]
  },
  galleries: {
    n: 'The Leaning Galleries', region: 'sea', at: [740, 17], size: [60, 17], open: 'LR', biome: 'sea',
    shape: [['E', 9, 13, 12, 3], ['W', 9, 13, 12, 3], ['S', 25, 10, 7, 3], ['E', 36, 13, 14, 3], ['W', 36, 13, 14, 3], ['K', 41, 15, 4], ['P', 41, 9, 4], ['S', 50, 2, 6, 6], ['F', 50, 8, 6], ['E', 52, 13, 2, 2], ['K', 52, 14, 2]],
    things: [['jelly', 15, 8], ['crab', 28, 9], ['eel', 38, 9], ['cache', 43, 8, { n: 45, id: 'gal' }], ['crab', 32, 12], ['orb', 5, 12], ['orb', 23, 12], ['orb', 34, 12], ['orb', 48, 15], ['urn', 33, 12]]
  },
  choirhall: {
    n: 'The Drowned Choir', region: 'sea', at: [800, 17], size: [30, 17], open: 'L', biome: 'sea',
    shape: [['D', 1, 9, 1, 4, 'choirL'], ['S', 24, 6, 4, 7]],
    things: [['ambush', 7, 12, { door: 'choirL', foes: [['eel', 18], ['crab', 11], ['jelly', 21]], id: 'choir' }], ['choir', 15, 12], ['hint', 21, 12, { t: 'cling' }], ['memory', 26, 5, { id: 'choir' }], ['orb', 4, 12], ['orb', 10, 12], ['orb', 20, 12]]
  },
  belfry: {
    n: 'The Belfry', region: 'sea', at: [710, -17], size: [30, 34], biome: 'sea',
    shape: [['E', 4, 30, 5, 4], ['P', 4, 30, 5], ['P', 5, 33, 3], ['S', 12, 20, 18, 2], ['S', 10, 18, 2, 9], ['S', 22, 13, 8, 2], ['E', 28, 9, 2, 4], ['S', 15, 5, 2, 9], ['S', 2, 9, 5, 1]],
    things: [['jelly', 18, 26], ['crab', 20, 29], ['jelly', 25, 17], ['eel', 9, 14], ['cache', 4, 8, { n: 80, id: 'belfry' }], ['orb', 12, 29], ['orb', 26, 29], ['orb', 14, 19], ['orb', 26, 19], ['orb', 25, 12], ['chest', 6, 8, { give: ['relic', 'chime'], id: 'rchime' }]]
  },
  causeway: {
    n: 'The Broken Aqueduct', region: 'sea', at: [740, -17], size: [60, 17], open: 'LR', biome: 'sea',
    shape: [['E', 7, 13, 15, 2], ['K', 7, 14, 15], ['S', 13, 4, 2, 7], ['S', 34, 5, 3, 8], ['E', 41, 13, 12, 2], ['K', 41, 14, 12], ['S', 46, 11, 2, 2]],
    things: [['eel', 18, 7], ['crab', 28, 12], ['jelly', 31, 6], ['jelly', 44, 7], ['chest', 35, 4, { give: ['trinket', 'comb'], id: 'tcomb' }], ['orb', 4, 12], ['orb', 25, 12], ['orb', 39, 12], ['orb', 56, 12]]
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
    things: [['fuse', 17, 12], ['hound', 22, 10], ['vent', 25, 12], ['chest', 32, 9, { give: ['trinket', 'gear'], id: 'tgear' }], ['hound', 40, 12], ['fuse', 44, 9], ['brazier', 4, 12], ['brazier', 18, 12], ['brazier', 39, 12], ['brazier', 57, 12]]
  },
  hearth: {
    n: 'The Last Hearth', region: 'ash', at: [990, -19], size: [30, 17], open: 'LR', biome: 'ash', map: 'A',
    shape: [['E', 4, 13, 5, 4], ['P', 4, 13, 5], ['P', 5, 16, 3], ['C', 4, 13, 5, 1, 'cold']],
    things: [['altar', 13, 12, { id: 'hearth' }], ['npc', 17, 12, { npc: 'bram' }], ['entry', 23, 12, { to: 'ihmags', at: [6, 12], sign: 'cup', n: "Mags's Larder" }], ['brazier', 11, 12], ['brazier', 20, 12], ['hint', 6, 12, { t: 'slam' }], ['brazier', 27, 12]]
  },
  coldstore: {
    n: 'The Cold Store', region: 'ash', at: [990, -2], size: [30, 17], biome: 'ash', secret: 1,
    shape: [['E', 4, 0, 5, 2], ['P', 4, 3, 5], ['P', 10, 6, 4], ['P', 4, 9, 4], ['S', 16, 11, 5, 2]],
    things: [['chest', 18, 10, { give: ['weapon', 'poker'], id: 'poker' }], ['whistle', 25, 12, { id: 'whistle' }], ['fuse', 13, 12], ['hound', 22, 12], ['brazier', 9, 12], ['brazier', 27, 12], ['urn', 3, 12]]
  },
  bellows: {
    n: 'The Bellows', region: 'ash', at: [1020, -19], size: [60, 17], open: 'LR', biome: 'ash',
    shape: [['L', 8, 13, 14, 2], ['A', 11, 10, 3], ['A', 16, 8, 3], ['L', 31, 13, 15, 2], ['A', 33, 10, 3], ['A', 38, 7, 3], ['A', 42, 10, 3], ['E', 50, 13, 4, 4], ['P', 50, 13, 4], ['P', 51, 16, 2], ['C', 50, 13, 4, 1, 'cellar'], ['S', 24, 2, 6, 6], ['F', 24, 8, 6], ['L', 26, 13, 2, 2]],
    things: [['kiln', 44, 12], ['cache', 39, 6, { n: 50, id: 'bellows' }], ['hound', 48, 12], ['vent', 44, 12], ['brazier', 4, 12], ['brazier', 23, 12], ['brazier', 56, 12], ['urn', 6, 12]]
  },
  cellar: {
    n: 'The Slag Cellar', region: 'ash', at: [1020, -2], size: [60, 17], biome: 'ash', secret: 1,
    shape: [['E', 50, 0, 4, 2], ['P', 50, 3, 4], ['P', 45, 6, 4], ['P', 50, 9, 4], ['L', 34, 13, 10, 2], ['A', 37, 10, 3], ['S', 28, 11, 4, 2], ['L', 14, 13, 12, 2], ['A', 18, 10, 3]],
    things: [['fuse', 46, 12], ['kiln', 30, 10], ['fuse', 11, 12], ['chest', 5, 12, { give: ['bone', 'emberHands'], id: 'emberHands' }], ['cache', 8, 12, { n: 70, id: 'cellar' }], ['brazier', 3, 12], ['brazier', 27, 12], ['brazier', 55, 12], ['chest', 10, 12, { give: ['relic', 'heart'], id: 'rheart' }]]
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
    things: [['fuse', 6, 12], ['vent', 19, 10], ['hound', 23, 12], ['mover', 25, 12, { to: 36, w: 3, sp: 42 }], ['shards', 32, 8], ['chest', 46, 9, { give: ['weapon', 'maul'], id: 'wmaul' }], ['kiln', 45, 9], ['fuse', 41, 12], ['hound', 56, 12], ['brazier', 4, 12], ['brazier', 22, 12], ['brazier', 40, 12], ['brazier', 57, 12]]
  },
  quench: {
    n: 'The Quenching Pool', region: 'ash', at: [1170, 15], size: [30, 17], open: 'LR', biome: 'ash', map: 'A',
    shape: [['E', 18, 13, 6, 4], ['W', 18, 13, 6, 4]],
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
    things: [['hound', 46, 12], ['fuse', 39, 9], ['chest', 8, 8, { give: ['bone', 'chainSpine'], id: 'chainSpine' }], ['fragment', 11, 8, { id: 'chimneys' }], ['memory', 33, 12, { id: 'chimney' }], ['cache', 3, 12, { n: 60, id: 'chimneys' }], ['brazier', 49, 12], ['brazier', 34, 12], ['brazier', 6, 8], ['chest', 13, 8, { give: ['relic', 'nail'], id: 'rnail' }]]
  },
  // ---- the Frozen Reliquary ----
  rimegate: {
    n: 'The Frosted Steps', region: 'frost', at: [1270, 13], size: [30, 17], open: 'LR', biome: 'frost', map: 'A',
    shape: [['S', 18, 11, 6, 2], ['G', 18, 11, 6]],
    things: [['altar', 10, 12, { id: 'rimegate' }], ['candle', 5, 12], ['candle', 15, 12], ['urn', 21, 10], ['candle', 27, 12]]
  },
  processional: {
    n: 'The Processional', region: 'frost', at: [1300, 13], size: [60, 17], open: 'LR', biome: 'frost',
    shape: [['G', 6, 13, 14], ['E', 20, 13, 5, 2], ['K', 20, 14, 5], ['S', 26, 11, 6, 2], ['G', 26, 11, 6], ['G', 32, 13, 11], ['E', 43, 13, 4, 2], ['K', 43, 14, 4], ['E', 52, 13, 4, 4], ['P', 52, 13, 4], ['P', 53, 16, 2], ['C', 52, 13, 4, 1, 'graves'], ['E', 8, 13, 2, 2], ['K', 8, 14, 2], ['E', 13, 13, 2, 2], ['K', 13, 14, 2]],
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
    things: [['altar', 13, 12, { id: 'cloister' }], ['npc', 8, 12, { npc: 'pell' }], ['entry', 20, 12, { to: 'ihquill', at: [6, 12], sign: 'quill', n: "Quill's Scriptorium" }], ['candle', 5, 12], ['candle', 11, 12], ['candle', 17, 12], ['candle', 24, 12]]
  },
  crevasse: {
    n: 'The Blue Crevasse', region: 'frost', at: [1390, 13], size: [30, 34], open: 'R', biome: 'frost',
    shape: [['E', 0, 9, 2, 4], ['S', 0, 13, 9, 2], ['P', 13, 11, 4], ['S', 21, 13, 9, 2], ['E', 28, 9, 2, 4], ['I', 26, 9, 2, 4, 'nave'], ['P', 18, 16, 3], ['S', 11, 18, 6, 1], ['G', 11, 18, 6], ['P', 21, 20, 4], ['S', 3, 22, 7, 1], ['P', 12, 25, 4], ['E', 0, 26, 2, 4], ['I', 0, 26, 2, 4, 'store'], ['E', 14, 30, 4, 4], ['P', 14, 30, 4], ['P', 14, 32, 4]],
    things: [['owl', 15, 8], ['acolyte', 6, 18], ['owl', 24, 24], ['hint', 24, 12, { t: 'breath' }], ['chest', 14, 10, { give: ['trinket', 'marble'], id: 'tmarble' }], ['candle', 5, 12], ['candle', 23, 12], ['candle', 14, 17], ['candle', 5, 21], ['candle', 8, 29], ['candle', 25, 29]]
  },
  store: {
    n: 'The Room Nobody Counted', region: 'frost', at: [1360, 30], size: [30, 17], open: 'R', biome: 'frost', secret: 1,
    shape: [['S', 5, 11, 6, 2], ['G', 12, 13, 12]],
    things: [['chest', 7, 10, { give: ['charm', 'lungs'], id: 'lungs' }], ['fragment', 14, 12, { id: 'store' }], ['cache', 4, 12, { n: 80, id: 'store' }], ['icicle', 18, 2], ['candle', 10, 10], ['candle', 25, 12], ['chest', 2, 12, { give: ['relic', 'glass'], id: 'rglass' }]]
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
    things: [['acolyte', 23, 26], ['owl', 8, 21], ['mimic', 15, 18], ['owl', 20, 8], ['chest', 5, 10, { give: ['relic', 'candle'], id: 'rcandle' }], ['candle', 4, 29], ['candle', 25, 29], ['candle', 16, 23], ['candle', 12, 13], ['candle', 25, 12]]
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
    shape: [['E', 13, 13, 6, 2], ['K', 13, 14, 6], ['S', 25, 11, 6, 2], ['Y', 26, 8, 4, 1, 1], ['P', 35, 10, 4], ['S', 40, 7, 8, 1], ['Y', 40, 2, 1, 5, 0], ['Y', 47, 2, 1, 5, 0], ['E', 52, 13, 4, 4], ['P', 52, 13, 4], ['P', 53, 16, 2], ['C', 52, 13, 4, 1, 'under'], ['F', 42, 8, 4], ['E', 43, 13, 2, 2], ['K', 43, 14, 2]],
    things: [['censer', 16, 7], ['warden', 28, 10], ['chorister', 38, 6], ['censer', 50, 7], ['chest', 44, 6, { give: ['bone', 'glassRibs'], id: 'glassRibs' }], ['hint', 53, 12, { t: 'slam' }], ['candle', 5, 12], ['candle', 11, 12], ['candle', 22, 12], ['candle', 34, 12], ['candle', 57, 12]]
  },
  undercroft: {
    n: 'Where the Candles Are Kept', region: 'soul', at: [1700, 11], size: [60, 17], biome: 'soul', secret: 1,
    shape: [['E', 52, 0, 4, 2], ['P', 52, 3, 4], ['P', 47, 6, 4], ['P', 52, 9, 4], ['S', 30, 2, 2, 7], ['Y', 30, 9, 2, 4, 0], ['E', 14, 13, 10, 2], ['K', 14, 14, 10], ['Y', 17, 12, 4, 1, 1]],
    things: [['warden', 42, 12], ['chorister', 19, 7], ['chest', 5, 12, { give: ['bone', 'goldHands'], id: 'goldHands' }], ['memory', 9, 12, { id: 'promise' }], ['cache', 27, 12, { n: 90, id: 'under' }], ['candle', 3, 12], ['candle', 12, 12], ['candle', 35, 12], ['candle', 38, 12], ['candle', 46, 12], ['candle', 57, 12], ['chest', 24, 12, { give: ['relic', 'halo'], id: 'rhalo' }]]
  },
  candlehall: {
    n: 'The Last Candle', region: 'soul', at: [1760, -6], size: [30, 17], open: 'LR', biome: 'soul', map: 'A',
    shape: [],
    things: [['altar', 13, 12, { id: 'candlehall' }], ['npc', 8, 12, { npc: 'oriel' }], ['candle', 5, 12], ['candle', 11, 12], ['candle', 17, 12], ['candle', 24, 12], ['entry', 21, 12, { to: 'ihvestry', at: [6, 12], sign: 'box', n: "The Vestry" }]]
  },
  crossing: {
    n: 'The Crossing', region: 'soul', at: [1790, -6], size: [30, 34], open: 'R', biome: 'soul',
    shape: [['E', 0, 9, 2, 4], ['S', 0, 13, 9, 2], ['P', 13, 11, 4], ['S', 21, 13, 9, 2], ['E', 28, 9, 2, 4], ['S', 25, 2, 2, 7], ['Y', 25, 9, 2, 4, 0], ['P', 18, 16, 3], ['S', 11, 18, 6, 1], ['P', 21, 20, 4], ['S', 3, 22, 7, 1], ['P', 12, 25, 4], ['E', 0, 26, 2, 4], ['S', 2, 22, 1, 1], ['Y', 3, 23, 2, 7, 0]],
    things: [['censer', 15, 8], ['warden', 13, 17], ['chorister', 24, 24], ['hint', 23, 12, { t: 'shift' }], ['chest', 14, 10, { give: ['trinket', 'beads'], id: 'tbeads' }], ['candle', 5, 12], ['candle', 22, 12], ['candle', 7, 21], ['candle', 8, 29], ['candle', 25, 29]]
  },
  toyroom: {
    n: 'A Very Small Room', region: 'soul', at: [1760, 11], size: [30, 17], open: 'R', biome: 'soul', secret: 1,
    shape: [['S', 5, 11, 6, 2], ['E', 24, 13, 4, 4], ['P', 24, 14, 4], ['D', 24, 15, 4, 1, 'act2hollows'], ['P', 24, 16, 4], ['C', 24, 13, 4, 1, 'hollowglass']], // black glass over the way down to the Lantern Hollows
    things: [['toyCrown', 8, 10, { id: 'toyCrown' }], ['fragment', 13, 12, { id: 'toyroom' }], ['memory', 17, 12, { id: 'crown' }], ['cache', 4, 12, { n: 60, id: 'toyroom' }], ['candle', 10, 10], ['candle', 22, 12], ['chest', 15, 12, { give: ['relic', 'purse'], id: 'rpurse' }]]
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
    things: [['warden', 20, 29], ['chorister', 18, 19], ['censer', 8, 20], ['censer', 18, 7], ['chest', 9, 6, { give: ['trinket', 'spoon'], id: 'tspoon' }], ['candle', 5, 29], ['candle', 25, 29], ['candle', 13, 16], ['candle', 25, 12]]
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
    shape: [['E', 22, 0, 4, 2], ['D', 22, 0, 4, 1, 'act2ossein'], ['P', 22, 1, 4], ['P', 22, 3, 4], ['P', 22, 5, 4], ['P', 22, 7, 4], ['P', 22, 9, 4], ['P', 22, 11, 4]], // the hatch up to the city, shut until Act Two
    things: [['altar', 14, 12, { id: 'lastaltar' }], ['candle', 7, 12], ['candle', 10, 12], ['candle', 18, 12], ['candle', 20, 12], ['urn', 4, 12], ['urn', 27, 12]]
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
// ---------- the world expansion. Tier 1, the outer wilds: the Mossmere Grottos (rooms 88 to 98), under the Well of Boards ----------
// act: the room exists only from that act on. showOnMap: false keeps a room off every map (boss arenas, inner rooms).
// A mover with "up" is a lift. Door ids starting act2 or act3 open in that act. A target opens its door when something thrown hits it.
Object.assign(ROOMS, {
  mosswell: {
    n: 'The Mossy Well', region: 'moss', at: [88, 51], size: [44, 56], open: 'LR', biome: 'moss',
    shape: [['E', 11, 0, 4, 2], ['P', 11, 0, 4], ['P', 11, 2, 4], ['S', 2, 8, 6, 2], ['S', 30, 12, 12, 2], ['P', 22, 15, 4], ['S', 16, 24, 26, 2], ['E', 42, 20, 2, 4], ['S', 2, 32, 7, 2], ['S', 30, 36, 12, 2], ['P', 22, 40, 4], ['S', 2, 44, 6, 2], ['E', 22, 52, 4, 4], ['P', 22, 52, 4], ['P', 22, 54, 4], ['S', 34, 50, 4, 2]],
    things: [['mover', 11, 51, { w: 3, up: 48, sp: 90 }], ['glow', 5, 7], ['glow', 36, 11], ['moth', 30, 18], ['glow', 26, 23], ['sporeling', 30, 23], ['memory', 5, 31, { id: 'surveyor' }], ['glow', 4, 31], ['moth', 34, 30], ['crawler', 36, 35], ['glow', 38, 35], ['glow', 5, 43], ['crawler', 30, 51], ['glow', 18, 51], ['hint', 16, 51, { t: 'drop' }], ['glow', 40, 51]]
  },
  dripcave: {
    n: 'The Dripping Gallery', region: 'moss', at: [58, 90], size: [30, 17], open: 'LR', biome: 'moss',
    shape: [['S', 8, 11, 4, 2], ['E', 15, 13, 3, 2], ['K', 15, 14, 3], ['P', 19, 10, 4], ['S', 24, 11, 3, 2]],
    things: [['glow', 4, 12], ['sporeling', 10, 10], ['moth', 18, 6], ['crawler', 22, 12], ['glow', 25, 10], ['urn', 27, 12]]
  },
  sporeden: {
    n: 'The Spore Den', region: 'moss', at: [28, 90], size: [30, 17], open: 'R', biome: 'moss',
    shape: [['E', 3, 13, 4, 4], ['S', 16, 11, 4, 2], ['S', 11, 9, 4, 4], ['P', 22, 9, 3]],
    things: [['glow', 9, 12], ['snapper', 21, 12], ['sporeling', 25, 12], ['chest', 12, 8, { give: ['relic', 'lichen'], id: 'rlichen' }], ['glow', 14, 8], ['moth', 6, 6]]
  },
  rootbridge: {
    n: 'The Rootbridge Hall', region: 'moss', at: [0, 107], size: [92, 26], open: 'R', biome: 'moss',
    shape: [['E', 31, 0, 4, 2], ['E', 20, 22, 52, 2], ['K', 20, 23, 52], ['S', 10, 20, 4, 2], ['S', 14, 18, 4, 4], ['S', 18, 17, 11, 1], ['S', 31, 17, 14, 1], ['S', 47, 17, 13, 1], ['S', 62, 17, 10, 1], ['S', 72, 18, 4, 4], ['S', 76, 20, 4, 2], ['P', 36, 13, 5], ['P', 52, 14, 4]],
    things: [['glow', 5, 21], ['glow', 23, 16], ['mossback', 38, 16], ['moth', 44, 9], ['glow', 53, 16], ['mossback', 54, 16], ['moth', 64, 10], ['glow', 67, 16], ['cache', 38, 12, { n: 30, id: 'bridge' }], ['glow', 84, 21], ['crawler', 84, 21], ['hint', 14, 17, { t: 'jump' }]]
  },
  sunkenstep: {
    n: 'The Sunken Step', region: 'moss', at: [92, 107], size: [30, 26], open: 'L', biome: 'moss',
    shape: [['E', 18, 0, 4, 2], ['P', 18, 0, 4], ['S', 6, 15, 5, 2], ['P', 10, 10, 3], ['S', 24, 18, 4, 4]],
    things: [['mover', 18, 21, { w: 3, up: 20, sp: 80 }], ['glow', 8, 14], ['moth', 9, 7], ['sporeling', 25, 17], ['glow', 4, 21], ['urn', 13, 21]]
  },
  glowroot: {
    n: 'The Glowroot Tunnels', region: 'moss', at: [132, 62], size: [60, 17], open: 'LR', biome: 'moss',
    shape: [['S', 9, 11, 5, 2], ['P', 16, 9, 3], ['E', 22, 13, 3, 2], ['K', 22, 14, 3], ['S', 27, 11, 6, 2], ['P', 30, 7, 4], ['S', 34, 5, 6, 1], ['S', 42, 11, 4, 2], ['B', 58, 9, 2, 4, 'mothwall'], ['S', 34, 6, 6, 2], ['F', 34, 8, 6], ['E', 36, 13, 2, 2], ['K', 36, 14, 2]],
    things: [['glow', 5, 12], ['sporeling', 11, 10], ['moth', 20, 6], ['crawler', 29, 10], ['cache', 36, 4, { n: 35, id: 'glowroot' }], ['glow', 37, 4], ['snapper', 44, 10], ['moth', 50, 6], ['glow', 53, 12], ['urn', 56, 12]]
  },
  mothloft: {
    n: 'The Moth Loft', region: 'moss', at: [192, 62], size: [30, 17], open: 'L', biome: 'moss', secret: 1,
    shape: [['P', 14, 10, 3], ['S', 20, 8, 8, 5]],
    things: [['glow', 6, 12], ['mural', 10, 12, { npc: 'rootmural' }], ['moth', 16, 5], ['chest', 23, 7, { give: ['trinket', 'thimble'], id: 'tthimble' }], ['glow', 25, 7]]
  },
  lanternpool: {
    n: 'The Lantern Pool', region: 'moss', at: [132, 90], size: [30, 17], open: 'LR', biome: 'moss',
    shape: [['S', 6, 11, 2, 2], ['S', 24, 11, 2, 2]],
    things: [['altar', 15, 12, { id: 'mosspool' }], ['npc', 9, 12, { npc: 'surveyor' }], ['lamp', 12, 12], ['lamp', 19, 12], ['glow', 7, 10], ['glow', 24, 10], ['glow', 22, 12]]
  },
  shellroad: {
    n: 'The Shell Road', region: 'moss', at: [162, 90], size: [60, 17], open: 'LR', biome: 'moss',
    shape: [['S', 14, 11, 6, 2], ['E', 24, 13, 3, 2], ['K', 24, 14, 3], ['P', 40, 11, 3], ['P', 44, 9, 3], ['S', 48, 8, 10, 1], ['D', 47, 4, 1, 4, 'mossTgt'], ['S', 47, 3, 11, 1]],
    things: [['glow', 6, 12], ['mossback', 10, 12], ['glow', 17, 10], ['mossback', 34, 12], ['crawler', 30, 12], ['target', 31, 3, { door: 'mossTgt' }], ['cache', 53, 7, { n: 45, id: 'shellroad' }], ['glow', 55, 7], ['moth', 42, 5], ['glow', 38, 12], ['hint', 28, 12, { t: 'attack' }]]
  },
  mossden: {
    n: "Old Mossback's Den", region: 'moss', at: [222, 90], size: [30, 17], open: 'LR', biome: 'moss', showOnMap: false,
    shape: [['D', 1, 9, 1, 4, 'mossL'], ['D', 28, 9, 1, 4, 'mossL']],
    things: [['ambush', 6, 12, { door: 'mossL', free: 1, foes: [['mossback', 20, 1], ['crawler', 10], ['crawler', 25]] }], ['glow', 4, 12], ['glow', 15, 12], ['glow', 26, 12]]
  },
  mossheart: {
    n: 'The Heart of the Moss', region: 'moss', at: [252, 90], size: [28, 17], open: 'LR', biome: 'moss',
    shape: [['E', 12, 13, 4, 4], ['P', 12, 14, 4], ['P', 12, 16, 4], ['D', 12, 13, 4, 1, 'act2moss'], ['S', 19, 11, 4, 2]],
    things: [['altar', 6, 12, { id: 'mossheart' }], ['lamp', 4, 12], ['glow', 18, 12], ['glow', 20, 10], ['urn', 21, 10], ['lamp', 25, 12]]
  },
  sealedhollow: {
    n: 'The Sealed Hollow', region: 'moss', at: [252, 107], size: [28, 17], open: '', biome: 'moss', act: 2,
    shape: [['E', 12, 0, 4, 2], ['P', 12, 1, 4], ['P', 9, 3, 3], ['P', 12, 5, 4], ['P', 9, 7, 3], ['P', 12, 9, 4], ['P', 9, 11, 3]],
    things: [['glow', 5, 12], ['chest', 21, 12, { give: ['relic', 'mossglass'], id: 'rmossglass' }], ['glow', 23, 12], ['mural', 4, 12, { npc: 'sealmural' }]]
  },
  // ---------- Hallowmere, the city of the dead (phase 1). It sits on top of the graveyard and is drawn on the graveyard map ----------
  // It starts empty. Tombs with { home } light up, and their people appear, once they are found out in the wilds (HOMES in npcs.js)
  hmwest: {
    n: "The Mourners' Gate", at: [0, -34], size: [30, 51], open: 'L', biome: 'city', sky: 1, town: 'Hallowmere',
    shape: [['E', 28, 26, 2, 4], ['S', 18, 30, 12, 2], ['E', 22, 47, 3, 4], ['P', 9, 45, 4], ['P', 4, 43, 4], ['P', 9, 41, 4], ['P', 4, 39, 4], ['P', 9, 37, 4], ['P', 4, 35, 4], ['P', 9, 33, 4], ['P', 13, 31, 4]],
    things: [['plaque', 22, 29, { npc: 'hmsign' }], ['lamp', 27, 29], ['lamp', 19, 29], ['tomb', 17, 46], ['lamp', 2, 46], ['lamp', 26, 46], ['hint', 23, 46, { t: 'drop' }]]
  },
  hmlow: {
    n: 'Hallowmere, the Low Street', at: [30, -34], size: [60, 34], open: 'LR', biome: 'city', sky: 1, town: 'Hallowmere',
    shape: [['S', 14, 18, 30, 2], ['P', 9, 28, 4], ['P', 4, 26, 4], ['P', 9, 24, 4], ['P', 4, 22, 4], ['P', 9, 20, 4], ['P', 47, 20, 4], ['P', 51, 22, 4], ['P', 47, 24, 4], ['P', 51, 26, 4], ['P', 47, 28, 4],
      ['P', 16, 14, 3], ['P', 14, 10, 3], ['S', 2, 6, 11, 2], ['B', 7, 2, 2, 4, 'hmsecret'], ['P', 3, 4, 3], ['P', 3, 2, 3], ['E', 3, 0, 3, 2], ['P', 3, 0, 3]],
    things: [['tomb', 20, 29, { home: 'mourner', to: 'ihhesper', at: [6, 12] }], ['tomb', 31, 29], ['tomb', 40, 29], ['tomb', 21, 17], ['tomb', 36, 17],
      ['lamp', 3, 29], ['lamp', 15, 29], ['lamp', 28, 17], ['lamp', 45, 29], ['lamp', 56, 29], ['lamp', 11, 5]]
  },
  hmwell: {
    n: 'The Well Square', at: [90, -34], size: [30, 34], open: 'LR', biome: 'city', sky: 1, town: 'Hallowmere',
    shape: [['E', 13, 30, 3, 4], ['P', 13, 30, 3], ['P', 13, 32, 3]],
    things: [['altar', 5, 29, { id: 'hallow' }], ['npc', 9, 29, { npc: 'sorrel' }], ['well', 14, 29], ['remember', 17, 29], ['lamp', 19, 29], ['tomb', 23, 29], ['lamp', 27, 29]]
  },
  hmhigh: {
    n: 'Hallowmere, the High Street', at: [120, -34], size: [60, 34], open: 'LR', biome: 'city', sky: 1, town: 'Hallowmere',
    shape: [['S', 10, 18, 26, 2], ['P', 5, 28, 3], ['P', 2, 26, 3], ['P', 5, 24, 3], ['P', 2, 22, 3], ['P', 6, 20, 3], ['P', 38, 20, 3], ['P', 41, 22, 3], ['P', 38, 24, 3], ['P', 41, 26, 3], ['P', 38, 28, 3]],
    things: [['tomb', 12, 29, { home: 'keeper', to: 'ihtamsin', at: [6, 12] }], ['tomb', 26, 29, { home: 'mason', to: 'ihbrindle', at: [6, 12] }], ['tomb', 49, 29, { home: 'surveyor', to: 'ihlinnet', at: [6, 12] }],
      ['tomb', 16, 17], ['tomb', 30, 17], ['plaque', 57, 29, { npc: 'stairbar', not: 'door.stairDoor' }], ['lamp', 9, 29], ['lamp', 22, 17], ['lamp', 36, 29], ['lamp', 45, 29]]
  },
  hmstair: {
    n: 'The Lantern Stair', at: [180, -34], size: [30, 34], open: 'L', biome: 'city', town: 'Hallowmere',
    shape: [['D', 2, 26, 1, 4, 'stairDoor'], ['E', 28, 8, 2, 4], ['D', 27, 8, 1, 4, 'galeGate'], ['S', 26, 12, 2, 2], ['P', 19, 28, 3], ['P', 23, 26, 3], ['P', 19, 24, 3], ['P', 23, 22, 3], ['P', 19, 20, 3], ['P', 23, 18, 3], ['P', 19, 16, 3], ['P', 23, 14, 3]],
    things: [['lever', 6, 29, { door: 'stairDoor' }], ['stair', 13, 29, { id: 'hm' }], ['lamp', 4, 29], ['lamp', 26, 29], ['lever', 26, 11, { door: 'galeGate' }], ['plaque', 24, 13, { npc: 'galenote' }]]
  },
  hmnames: {
    n: 'The Hall of Names', at: [30, -51], size: [30, 17], biome: 'city', secret: 1, town: 'Hallowmere',
    shape: [['E', 3, 13, 3, 4], ['P', 3, 13, 3], ['P', 3, 15, 3]],
    things: [['mural', 13, 12, { npc: 'queuemural' }], ['memory', 8, 12, { id: 'queue' }], ['chest', 22, 12, { give: ['relic', 'ledger'], id: 'rledger' }], ['lamp', 17, 12], ['lamp', 27, 12]]
  },
  // ---------- the Marrow Quarry (rooms 99 to 109), east of the Heart of the Moss. Its far end is the bottom of the Lantern Stair ----------
  qmouth: {
    n: 'The Quarry Mouth', region: 'quarry', at: [280, 90], size: [40, 17], open: 'LR', biome: 'quarry',
    shape: [['S', 14, 11, 5, 2], ['E', 30, 13, 3, 4], ['P', 30, 14, 3], ['P', 30, 16, 3]],
    things: [['npc', 6, 12, { npc: 'surveyor' }], ['lamp', 3, 12], ['lamp', 25, 12], ['crawler', 22, 12], ['urn', 16, 10], ['hint', 31, 12, { t: 'drop' }], ['entry', 10, 12, { to: 'ihwendel', at: [6, 12], sign: 'boot', n: "Wendel's Hut" }]]
  },
  qcut: {
    n: 'The Cutting Floor', region: 'quarry', at: [320, 73], size: [60, 34], open: 'LR', biome: 'quarry',
    shape: [['E', 22, 30, 14, 2], ['K', 22, 31, 14], ['S', 40, 22, 18, 2], ['S', 46, 14, 12, 2], ['P', 38, 28, 3], ['P', 35, 26, 3], ['P', 37, 24, 3], ['P', 43, 20, 3], ['P', 40, 18, 3], ['P', 43, 16, 3]],
    things: [['mover', 20, 29, { w: 3, to: 33, sp: 55 }], ['crawler', 8, 29], ['pickwight', 14, 29], ['pickwight', 52, 21], ['wisp', 29, 22], ['chest', 54, 13, { give: ['relic', 'chisel'], id: 'rchisel' }], ['lamp', 3, 29], ['lamp', 38, 29], ['urn', 50, 29], ['lamp', 56, 21]]
  },
  qlift: {
    n: 'The Hoist', region: 'quarry', at: [380, 60], size: [30, 47], open: 'LR', biome: 'quarry',
    shape: [['E', 28, 9, 2, 4], ['S', 16, 13, 14, 2]],
    things: [['mover', 12, 42, { w: 4, up: 30, sp: 80 }], ['lamp', 3, 42], ['lamp', 24, 42], ['wisp', 21, 30], ['pickwight', 21, 42], ['urn', 25, 12], ['lamp', 19, 12]]
  },
  qridge: {
    n: 'The Rib Ridge', region: 'quarry', at: [410, 60], size: [60, 17], open: 'LR', biome: 'quarry',
    shape: [['S', 8, 11, 4, 2], ['E', 20, 13, 3, 4], ['P', 26, 9, 4], ['S', 36, 11, 6, 2], ['P', 44, 9, 4]],
    things: [['pickwight', 14, 12], ['archer', 39, 10], ['crawler', 52, 12], ['cache', 45, 8, { n: 25, id: 'ridge' }], ['lamp', 3, 12], ['lamp', 56, 12], ['urn', 30, 12]]
  },
  qstair: {
    n: 'The Quarry Stair', region: 'quarry', at: [470, 60], size: [30, 17], open: 'L', biome: 'quarry',
    shape: [],
    things: [['altar', 6, 12, { id: 'quarry' }], ['stair', 18, 12, { id: 'quarry' }], ['lamp', 3, 12], ['lamp', 25, 12]]
  },
  qdeep: {
    n: 'The Deep Cut', region: 'quarry', at: [410, 77], size: [40, 30], open: 'LR', biome: 'quarry',
    shape: [['E', 20, 0, 3, 2], ['E', 5, 26, 3, 4], ['P', 5, 26, 3], ['P', 5, 28, 3], ['B', 34, 22, 2, 4, 'brindle'], ['P', 9, 24, 4], ['P', 13, 22, 4], ['P', 17, 20, 4], ['P', 21, 18, 4]],
    things: [['pickwight', 14, 25], ['guard', 26, 25], ['lamp', 3, 25], ['lamp', 30, 25], ['cache', 22, 17, { n: 30, id: 'deep' }], ['plaque', 32, 25, { npc: 'rubblenote', not: 'freed.mason' }], ['hint', 6, 25, { t: 'drop' }]]
  },
  qbrindle: {
    n: "Brindle's Rockfall", region: 'quarry', at: [450, 90], size: [30, 17], open: 'L', biome: 'quarry',
    shape: [['S', 18, 11, 8, 2], ['S', 20, 9, 4, 2]],
    things: [['npc', 10, 12, { npc: 'mason', not: 'freed.mason' }], ['lamp', 5, 12], ['urn', 14, 12], ['urn', 21, 8]]
  },
  qsump: {
    n: 'The Flooded Sump', region: 'quarry', at: [380, 107], size: [70, 17], open: 'LR', biome: 'quarry',
    shape: [['S', 4, 9, 2, 4], ['S', 2, 11, 2, 2], ['S', 30, 9, 2, 4], ['S', 32, 11, 2, 2], ['E', 6, 13, 24, 2], ['W', 6, 9, 24, 6], ['S', 34, 12, 5, 1], ['P', 35, 10, 3], ['P', 35, 8, 3], ['P', 35, 6, 3], ['P', 35, 4, 3], ['P', 35, 2, 3], ['E', 35, 0, 3, 2], ['P', 35, 0, 3], ['B', 66, 9, 2, 4, 'chapelWall'], ['E', 54, 13, 4, 4], ['P', 54, 14, 4], ['D', 54, 15, 4, 1, 'act2root'], ['P', 54, 16, 4], ['C', 54, 13, 4, 1, 'rootglass']], // black glass over the Root Shaft, down to the Rootdeep,
    things: [['chest', 18, 14, { give: ['trinket', 'pail'], id: 'tpail' }], ['eel', 15, 11], ['pickwight', 50, 12], ['crawler', 60, 12], ['lamp', 41, 12], ['lamp', 63, 12], ['urn', 45, 12], ['lamp', 3, 10]]
  },
  qchapel: {
    n: 'The Fossil Chapel', region: 'quarry', at: [450, 107], size: [30, 17], open: 'L', biome: 'quarry', secret: 1,
    shape: [],
    things: [['mural', 12, 12, { npc: 'skullmural' }], ['chest', 21, 12, { give: ['relic', 'fossil'], id: 'rfossil' }], ['lamp', 5, 12], ['lamp', 26, 12]]
  },
  qslide: {
    n: 'The Spoil Slide', region: 'quarry', at: [320, 107], size: [60, 17], open: 'LR', biome: 'quarry',
    shape: [['S', 10, 11, 6, 2], ['S', 16, 9, 4, 4], ['S', 28, 12, 8, 1], ['E', 38, 13, 3, 2], ['K', 38, 14, 3], ['S', 46, 11, 4, 2], ['P', 46, 7, 3]],
    things: [['crawler', 6, 12], ['pickwight', 24, 12], ['pickwight', 53, 12], ['lamp', 3, 12], ['lamp', 57, 12], ['urn', 31, 11]]
  },
  qworks: {
    n: "The Foreman's Works", region: 'quarry', at: [280, 107], size: [40, 17], open: 'R', biome: 'quarry',
    shape: [['E', 30, 0, 3, 2], ['P', 30, 1, 3], ['D', 30, 2, 3, 1, 'works'], ['P', 30, 3, 3], ['P', 30, 5, 3], ['P', 30, 7, 3], ['P', 30, 9, 3], ['P', 30, 11, 3], ['D', 37, 9, 1, 4, 'works']],
    things: [['ambush', 26, 12, { door: 'works', left: 1, free: 1, foes: [['pickwight', 8], ['pickwight', 18], ['crawler', 13]] }], ['cache', 5, 12, { n: 40, id: 'works' }], ['lamp', 3, 12], ['lamp', 35, 12], ['lamp', 20, 12]]
  },
  // ---------- Sallowfen (rooms 130 to 140), west of Hallowmere: fog, reeds and willows over a bog ----------
  fgate: {
    n: 'The Sallow Gate', region: 'fen', at: [-40, 0], size: [40, 17], open: 'LR', biome: 'fen',
    shape: [['P', 14, 11, 4], ['S', 24, 11, 4, 2]],
    things: [['npc', 8, 12, { npc: 'surveyor' }], ['plaque', 31, 12, { npc: 'fennote' }], ['lamp', 4, 12], ['lamp', 20, 12], ['lamp', 36, 12], ['wisp', 26, 6]]
  },
  freeds: {
    n: 'The Reedwalk', region: 'fen', at: [-100, 0], size: [60, 17], open: 'LR', biome: 'fen',
    shape: [['E', 8, 13, 44, 3], ['W', 8, 13, 44, 3], ['P', 8, 12, 8], ['P', 19, 12, 6], ['P', 28, 12, 6], ['P', 37, 12, 6], ['P', 46, 12, 6], ['E', 54, 13, 3, 4], ['P', 54, 13, 3], ['P', 54, 15, 3]],
    things: [['bogmaw', 17, 15], ['bogmaw', 35, 15], ['wisp', 24, 6], ['wisp', 44, 5], ['lamp', 4, 12], ['lamp', 58, 12], ['hint', 55, 12, { t: 'drop' }]]
  },
  fferry: {
    n: 'The Drowned Ferry', region: 'fen', at: [-130, 0], size: [30, 17], open: 'LR', biome: 'fen',
    shape: [['E', 20, 13, 3, 4]],
    things: [['altar', 8, 12, { id: 'fen' }], ['lamp', 4, 12], ['lamp', 26, 12], ['hint', 21, 12, { t: 'drop' }]]
  },
  fwisp: {
    n: 'The Wisp Hollow', region: 'fen', at: [-190, 0], size: [60, 17], open: 'R', biome: 'fen',
    shape: [['E', 5, 13, 3, 4], ['P', 14, 11, 4], ['P', 20, 9, 4], ['S', 30, 11, 5, 2], ['P', 37, 9, 4], ['P', 43, 7, 4]],
    things: [['chest', 45, 6, { give: ['relic', 'willowisp'], id: 'rwisp' }], ['wisp', 20, 5], ['wisp', 34, 6], ['crawler', 26, 12], ['lamp', 54, 12], ['lamp', 12, 12], ['hint', 6, 12, { t: 'drop' }]]
  },
  fmere: {
    n: 'The Sallow Mere', region: 'fen', at: [-160, 17], size: [60, 34], open: 'LR', biome: 'fen',
    shape: [['E', 50, 0, 3, 2], ['E', 12, 30, 36, 3], ['W', 12, 30, 36, 3], ['P', 50, 28, 4], ['P', 44, 26, 4], ['P', 38, 24, 4], ['P', 32, 22, 4], ['P', 26, 20, 4]],
    things: [['bogmaw', 22, 32], ['bogmaw', 38, 32], ['wisp', 30, 12], ['lamp', 4, 29], ['lamp', 56, 29], ['cache', 27, 19, { n: 30, id: 'mere' }]]
  },
  fbog: {
    n: 'The Sallow Climb', region: 'fen', at: [-100, 17], size: [60, 34], open: 'LR', biome: 'fen',
    shape: [['E', 54, 0, 3, 2], ['P', 54, 0, 3], ['P', 54, 2, 3], ['P', 48, 4, 4], ['P', 54, 6, 4], ['P', 48, 8, 4], ['P', 54, 10, 4], ['P', 48, 12, 4], ['P', 54, 14, 4], ['P', 48, 16, 4], ['P', 54, 18, 4], ['P', 48, 20, 4], ['P', 54, 22, 4], ['P', 48, 24, 4], ['P', 54, 26, 4], ['P', 48, 28, 4],
      ['P', 42, 10, 4], ['E', 10, 30, 16, 3], ['W', 10, 30, 16, 3]],
    things: [['chest', 43, 9, { give: ['trinket', 'whistlereed'], id: 'twhistle' }], ['bogmaw', 18, 32], ['wisp', 30, 14], ['wisp', 50, 6], ['crawler', 36, 29], ['lamp', 4, 29], ['lamp', 44, 29]]
  },
  fculvert: {
    n: 'The Old Culvert', region: 'fen', at: [-40, 34], size: [40, 17], open: 'LR', biome: 'fen',
    shape: [['D', 37, 9, 1, 4, 'culvert']],
    things: [['lever', 33, 12, { door: 'culvert' }], ['plaque', 28, 12, { npc: 'culvertnote' }], ['crawler', 15, 12], ['lamp', 4, 12], ['lamp', 22, 12]]
  },
  fhollow: {
    n: 'The Hollow Willows', region: 'fen', at: [-250, 17], size: [90, 34], open: 'R', biome: 'fen',
    shape: [['E', 65, 0, 3, 2], ['E', 10, 30, 3, 4], ['P', 10, 30, 3], ['P', 10, 32, 3], ['E', 0, 10, 2, 4], ['B', 2, 10, 2, 4, 'bowerWall'], ['S', 2, 14, 10, 2],
      ['P', 13, 28, 3], ['P', 17, 26, 3], ['P', 13, 24, 3], ['P', 17, 22, 3], ['P', 13, 20, 3], ['P', 17, 18, 3], ['P', 13, 16, 3],
      ['P', 30, 26, 5], ['P', 40, 23, 5], ['P', 52, 26, 5], ['S', 60, 28, 6, 2], ['E', 70, 30, 12, 3], ['W', 70, 30, 12, 3]],
    things: [['crawler', 25, 29], ['wisp', 45, 14], ['wisp', 72, 12], ['moth', 55, 14], ['bogmaw', 75, 32], ['lamp', 22, 29], ['lamp', 50, 29], ['lamp', 86, 29], ['lamp', 6, 13], ['hint', 11, 29, { t: 'drop' }]]
  },
  fbower: {
    n: "The Weeper's Bower", region: 'fen', at: [-280, 18], size: [30, 17], open: 'R', biome: 'fen', secret: 1,
    shape: [['S', 6, 11, 8, 2]],
    things: [['chest', 9, 10, { give: ['relic', 'sallowring'], id: 'rsallow' }], ['lamp', 4, 12], ['lamp', 20, 12], ['glow', 16, 12]]
  },
  fdeep: {
    n: 'The Lantern Road', region: 'fen', at: [-340, 51], size: [150, 17], open: 'LR', biome: 'fen',
    shape: [['E', 100, 0, 3, 2], ['P', 100, 0, 3], ['P', 100, 2, 3], ['P', 100, 4, 3], ['P', 100, 6, 3], ['P', 100, 8, 3], ['P', 100, 10, 3], ['S', 99, 12, 5, 1], ['E', 114, 13, 3, 2], ['K', 114, 14, 3], ['E', 128, 13, 3, 2], ['K', 128, 14, 3]],
    things: [['crawler', 120, 12], ['wisp', 132, 6], ['moth', 140, 7], ['lamp', 96, 12], ['lamp', 110, 12], ['lamp', 123, 12], ['lamp', 136, 12], ['lamp', 146, 12], ['lamp', 10, 12], ['lamp', 40, 12], ['lamp', 70, 12], ['wisp', 50, 6], ['crawler', 60, 12]]
  },
  fisle: {
    n: "Hesper's Isle", region: 'fen', at: [-190, 51], size: [40, 17], open: 'L', biome: 'fen',
    shape: [['E', 4, 13, 32, 2], ['W', 4, 13, 32, 2], ['S', 12, 13, 2, 2], ['S', 15, 11, 10, 4], ['S', 26, 13, 2, 2]],
    things: [['npc', 20, 10, { npc: 'mourner', not: 'freed.mourner' }], ['lamp', 17, 10], ['lamp', 23, 10], ['bogmaw', 8, 14], ['bogmaw', 30, 14], ['lamp', 2, 12]]
  },
  // ---------- the Tidewrack Docks, under the Sunken Kingdom: the harbour that sank with it ----------
  dsluice: {
    n: 'The Sluice Gate', region: 'docks', at: [690, 58], size: [30, 17], biome: 'docks',
    shape: [['E', 10, 0, 4, 2], ['S', 4, 8, 4, 1], ['S', 22, 6, 5, 1], ['E', 20, 13, 4, 4], ['P', 20, 16, 4], ['P', 20, 14, 4], ['W', 0, 0, 30, 14]],
    things: [['jelly', 15, 6], ['eel', 8, 11], ['orb', 5, 7], ['orb', 24, 5], ['plaque', 26, 12, { npc: 'sluicenote' }]]
  },
  dwharf: {
    n: 'The Long Wharf', region: 'docks', at: [640, 75], size: [80, 17], open: 'LR', biome: 'docks',
    shape: [['E', 70, 0, 4, 2], ['P', 70, 11, 4], ['P', 70, 9, 4], ['P', 70, 7, 4], ['P', 70, 5, 4], ['P', 70, 3, 4], ['P', 70, 1, 4], ['E', 12, 13, 8, 2], ['W', 12, 13, 8, 2], ['E', 40, 13, 10, 4], ['W', 40, 13, 10, 4, 'deep'], ['E', 56, 13, 6, 2], ['W', 56, 13, 6, 2], ['P', 24, 10, 5], ['P', 20, 8, 4], ['P', 25, 6, 4]],
    things: [['dockhand', 8, 12], ['dockhand', 34, 12], ['crab', 65, 12], ['jelly', 45, 9], ['cache', 26, 5, { n: 30, id: 'crane' }], ['lamp', 4, 12], ['lamp', 22, 12], ['lamp', 53, 12], ['lamp', 67, 12], ['urn', 76, 12], ['plaque', 37, 12, { npc: 'wharfnote' }], ['orb', 16, 14], ['orb', 59, 14], ['entry', 33, 12, { to: 'ihmoll', at: [6, 12], sign: 'rope', n: "Moll's Boathouse" }]]
  },
  dnets: {
    n: 'The Net Lofts', region: 'docks', at: [610, 75], size: [30, 17], open: 'R', biome: 'docks',
    shape: [['B', 0, 4, 2, 3, 'smuggle'], ['P', 22, 11, 4], ['P', 15, 9, 4], ['P', 8, 7, 4], ['P', 2, 7, 3], ['P', 15, 5, 4]],
    things: [['chest', 16, 4, { give: ['trinket', 'bottle'], id: 'tbottle' }], ['dockhand', 20, 12], ['lamp', 5, 12], ['lamp', 26, 12], ['urn', 12, 12], ['orb', 10, 6]]
  },
  dsmuggle: {
    n: "The Smugglers' Nook", region: 'docks', at: [580, 75], size: [30, 17], biome: 'docks', secret: 1,
    shape: [['E', 28, 4, 2, 3], ['S', 2, 7, 26, 6]],
    things: [['chest', 9, 6, { give: ['relic', 'netknot'], id: 'rknot' }], ['lamp', 4, 6], ['lamp', 22, 6], ['plaque', 15, 6, { npc: 'smugglenote' }]]
  },
  dlanding: {
    n: 'Tidewrack Landing', region: 'docks', at: [720, 75], size: [30, 17], open: 'LR', biome: 'docks',
    shape: [['P', 4, 9, 4]],
    things: [['altar', 15, 12, { id: 'docks' }], ['npc', 22, 12, { npc: 'surveyor' }], ['lamp', 11, 12], ['lamp', 19, 12], ['plaque', 6, 12, { npc: 'docknote' }]]
  },
  dhull: {
    n: 'The Capsized Hull', region: 'docks', at: [750, 75], size: [60, 34], biome: 'docks',
    shape: [['E', 0, 9, 2, 4], ['E', 58, 9, 2, 4], ['S', 2, 13, 38, 1], ['S', 44, 13, 14, 1], ['S', 18, 11, 6, 2], ['S', 31, 11, 4, 2], ['P', 24, 8, 4], ['P', 46, 9, 4],
      ['P', 40, 28, 4], ['P', 40, 26, 4], ['P', 40, 24, 4], ['P', 40, 22, 4], ['P', 40, 20, 4], ['P', 40, 18, 4], ['P', 40, 16, 4], ['P', 40, 14, 4], ['D', 40, 13, 4, 1, 'hull'],
      ['E', 14, 30, 4, 4], ['P', 14, 30, 4], ['P', 14, 32, 4], ['D', 14, 30, 4, 1, 'hull'], ['E', 47, 30, 9, 2], ['W', 47, 30, 9, 2], ['S', 24, 18, 6, 1], ['S', 6, 22, 5, 1]],
    things: [['ambush', 34, 29, { door: 'hull', left: 1, free: 1, id: 'hull', foes: [['bargeman', 22, 1], ['dockhand', 8], ['dockhand', 30]] }], ['lamp', 6, 12], ['lamp', 52, 12], ['lamp', 4, 29], ['lamp', 30, 29], ['orb', 25, 7], ['orb', 47, 8], ['urn', 54, 12], ['plaque', 21, 29, { npc: 'hullnote' }]]
  },
  dshrine: {
    n: 'The Shrine of the Tide Lung', region: 'docks', at: [750, 109], size: [30, 17], open: 'L', biome: 'docks',
    shape: [['E', 14, 0, 4, 2], ['P', 14, 0, 4], ['P', 14, 2, 4], ['P', 14, 4, 4], ['P', 14, 6, 4], ['P', 14, 8, 4], ['P', 14, 10, 4], ['P', 14, 12, 4], ['S', 10, 8, 2, 5], ['E', 2, 13, 8, 3], ['W', 0, 8, 10, 8, 'deep']],
    things: [['shrine', 23, 12, { skill: 'lung' }], ['memory', 27, 12, { id: 'harbour' }], ['lamp', 20, 12]]
  },
  dsunk: {
    n: 'The Drowned Pier', region: 'docks', at: [720, 109], size: [30, 17], open: 'LR', biome: 'docks',
    shape: [['S', 8, 4, 5, 3], ['S', 19, 10, 4, 3], ['W', 0, 3, 30, 14, 'deep']],
    things: [['eel', 14, 8], ['jelly', 24, 6], ['orb', 10, 3], ['orb', 26, 12]]
  },
  dbasin: {
    n: 'The Black Basin', region: 'docks', at: [640, 92], size: [80, 34], open: 'R', biome: 'docks',
    shape: [['E', 40, 0, 10, 2], ['S', 10, 14, 12, 3], ['S', 30, 20, 8, 10], ['S', 56, 8, 10, 3], ['K', 46, 29, 6], ['S', 62, 22, 6, 2], ['W', 0, 0, 80, 30, 'deep']],
    things: [['chest', 20, 29, { give: ['relic', 'blackpearl'], id: 'rpearl' }], ['eel', 25, 10], ['eel', 60, 18], ['jelly', 15, 24], ['jelly', 70, 6], ['orb', 14, 13], ['orb', 33, 19], ['orb', 66, 21]]
  },
  deast: {
    n: 'The Breakwater', region: 'docks', at: [810, 75], size: [90, 17], open: 'LR', biome: 'docks',
    shape: [['E', 30, 13, 6, 2], ['W', 30, 13, 6, 2], ['E', 74, 13, 5, 2], ['W', 74, 13, 5, 2], ['P', 56, 10, 5], ['P', 62, 8, 4], ['P', 57, 6, 4], ['E', 10, 13, 2, 2], ['K', 10, 14, 2], ['E', 14, 13, 2, 2], ['K', 14, 14, 2]],
    things: [['dockhand', 20, 12], ['bargeman', 48, 12], ['crab', 84, 12], ['jelly', 40, 8], ['cache', 58, 5, { n: 45, id: 'breakwater' }], ['lamp', 6, 12], ['lamp', 26, 12], ['lamp', 66, 12], ['urn', 86, 12]]
  },
  // ---------- the Slagfall Pits, under the Ashen Depths: where the forges poured what they did not want ----------
  sgate: {
    n: 'The Slag Gate', region: 'slag', at: [900, 75], size: [40, 17], open: 'LR', biome: 'slag',
    shape: [['Q', 16, 13, 3, 2], ['S', 26, 11, 4, 2]],
    things: [['slagling', 17, 12], ['hound', 33, 12], ['brazier', 4, 12], ['brazier', 36, 12], ['plaque', 8, 12, { npc: 'slagnote' }]]
  },
  sflow: {
    n: 'The Cooling Run', region: 'slag', at: [940, 75], size: [70, 17], open: 'LR', biome: 'slag',
    shape: [['Q', 8, 13, 3, 2], ['Q', 16, 13, 8, 2], ['A', 19, 11, 2], ['E', 30, 0, 4, 2], ['P', 30, 11, 4], ['P', 30, 9, 4], ['P', 30, 7, 4], ['P', 30, 5, 4], ['P', 30, 3, 4], ['P', 30, 1, 4], ['Q', 40, 13, 10, 2], ['P', 42, 11, 2], ['P', 46, 11, 2], ['Q', 56, 13, 3, 2]],
    things: [['slagling', 22, 12], ['slagling', 44, 12], ['fuse', 26, 12], ['hound', 53, 12], ['brazier', 4, 12], ['brazier', 36, 12], ['brazier', 64, 12], ['vent', 13, 12]]
  },
  sbellows: {
    n: 'The Bellows', region: 'slag', at: [940, 58], size: [40, 17], biome: 'slag',
    shape: [['E', 30, 13, 4, 4], ['P', 30, 16, 4], ['P', 30, 14, 4], ['P', 30, 13, 4], ['S', 12, 10, 6, 3], ['P', 4, 9, 4]],
    things: [['chest', 5, 8, { give: ['trinket', 'tongs'], id: 'ttongs' }], ['kiln', 22, 12], ['vent', 15, 9], ['brazier', 26, 12], ['brazier', 36, 12]]
  },
  shearth: {
    n: 'Slagfall Landing', region: 'slag', at: [1010, 75], size: [30, 17], open: 'LR', biome: 'slag',
    shape: [['P', 4, 9, 4]],
    things: [['altar', 15, 12, { id: 'slag' }], ['npc', 22, 12, { npc: 'surveyor' }], ['brazier', 11, 12], ['brazier', 19, 12], ['plaque', 6, 12, { npc: 'hearthnote' }]]
  },
  scrust: {
    n: 'The Crust Fields', region: 'slag', at: [1040, 75], size: [70, 17], open: 'LR', biome: 'slag',
    shape: [['Q', 6, 13, 57, 2], ['S', 9, 12, 3, 1], ['S', 15, 12, 3, 1], ['S', 21, 12, 3, 1], ['A', 27, 12, 3], ['S', 33, 12, 3, 1], ['S', 39, 12, 3, 1], ['A', 45, 12, 3], ['S', 51, 12, 3, 1], ['S', 57, 12, 3, 1], ['P', 30, 10, 3]],
    things: [['slagling', 19, 12], ['slagling', 43, 12], ['cache', 31, 9, { n: 40, id: 'crust' }], ['brazier', 3, 12], ['brazier', 66, 12]]
  },
  strial: {
    n: 'The Furnace Hall', region: 'slag', at: [1110, 75], size: [60, 17], open: 'LR', biome: 'slag',
    shape: [['D', 4, 9, 1, 4, 'furnace'], ['D', 55, 9, 1, 4, 'furnace'], ['E', 40, 13, 4, 4], ['P', 40, 13, 4], ['P', 40, 15, 4], ['D', 40, 13, 4, 1, 'furnace']],
    things: [['ambush', 30, 12, { door: 'furnace', span: 9, free: 1, id: 'furnace', foes: [['cinderhulk', 24, 1], ['hound', 14], ['hound', 46]] }], ['brazier', 8, 12], ['brazier', 21, 12], ['brazier', 38, 12], ['brazier', 51, 12], ['plaque', 34, 12, { npc: 'furnacenote' }]]
  },
  sdrop: {
    n: 'The Quench Drop', region: 'slag', at: [1170, 32], size: [30, 60], biome: 'slag',
    shape: [['E', 18, 0, 6, 2], ['P', 18, 1, 6], ['P', 18, 3, 6], ['E', 0, 52, 2, 4], ['E', 28, 52, 2, 4], ['S', 2, 20, 6, 1], ['S', 22, 34, 6, 1], ['S', 2, 44, 5, 1]],
    things: [['mover', 14, 55, { w: 3, up: 51, sp: 90 }], ['vent', 4, 19], ['brazier', 24, 33], ['brazier', 4, 43], ['brazier', 6, 55], ['brazier', 24, 55]]
  },
  seast: {
    n: 'The Glowing Road', region: 'slag', at: [1200, 75], size: [70, 17], open: 'LR', biome: 'slag',
    shape: [['Q', 4, 13, 62, 2], ['S', 28, 9, 3, 1], ['S', 48, 10, 3, 1]],
    things: [['slagling', 20, 12], ['slagling', 40, 12], ['slagling', 58, 12], ['brazier', 2, 12], ['brazier', 67, 12], ['plaque', 3, 12, { npc: 'roadnote' }]]
  },
  sshrine: {
    n: 'The Shrine of Ember Stride', region: 'slag', at: [1140, 92], size: [30, 17], open: 'R', biome: 'slag',
    shape: [['B', 0, 9, 2, 4, 'cinder'], ['E', 10, 0, 4, 2], ['P', 10, 0, 4], ['P', 10, 2, 4], ['P', 10, 4, 4], ['P', 10, 6, 4], ['P', 10, 8, 4], ['P', 10, 10, 4], ['P', 10, 12, 4]],
    things: [['shrine', 21, 12, { skill: 'ember' }], ['memory', 26, 12, { id: 'pour' }], ['brazier', 17, 12], ['brazier', 4, 12]]
  },
  sdeep: {
    n: 'The Slag Sea', region: 'slag', at: [1170, 92], size: [100, 17], open: 'L', biome: 'slag',
    shape: [['Q', 4, 13, 88, 2], ['S', 20, 9, 3, 4], ['S', 45, 7, 4, 6], ['S', 70, 10, 3, 3]],
    things: [['chest', 95, 12, { give: ['relic', 'kilnheart'], id: 'rkiln' }], ['slagling', 32, 12], ['slagling', 58, 12], ['slagling', 82, 12], ['brazier', 2, 12], ['brazier', 93, 12]]
  },
  ssecret: {
    n: 'The Cinder Cellar', region: 'slag', at: [1110, 92], size: [30, 17], open: 'R', biome: 'slag', secret: 1,
    shape: [['S', 4, 11, 6, 2]],
    things: [['chest', 6, 10, { give: ['relic', 'cinderbrand'], id: 'rbrand' }], ['brazier', 14, 12], ['plaque', 20, 12, { npc: 'cellarnote' }]]
  },
  hmgale: {
    n: 'The Windward Walk', at: [210, -52], size: [70, 34], biome: 'city', town: 'Hallowmere', sky: 1,
    shape: [['E', 0, 26, 2, 4], ['E', 68, 9, 2, 4], ['P', 12, 28, 4], ['P', 18, 26, 4], ['P', 24, 24, 4], ['P', 30, 22, 4], ['P', 36, 20, 4], ['P', 42, 18, 4], ['P', 48, 16, 4], ['P', 54, 14, 4], ['S', 58, 13, 10, 1]],
    things: [['lamp', 6, 29], ['lamp', 28, 29], ['lamp', 62, 12], ['plaque', 40, 29, { npc: 'windnote' }], ['orb', 33, 21], ['orb', 51, 15]]
  },
  // ---------- the Galestep Heights, above the forest: cliffs where the wind starts ----------
  gwind: {
    n: 'The Windward Gate', region: 'gale', at: [280, -52], size: [60, 17], open: 'LR', biome: 'gale', sky: 1,
    shape: [['S', 18, 11, 6, 2], ['P', 30, 9, 5], ['S', 40, 11, 4, 2], ['N', 2, 3, 56, 10, 1]],
    things: [['kite', 28, 5], ['kite', 48, 6], ['lamp', 6, 12], ['lamp', 52, 12], ['orb', 32, 8]]
  },
  gcliff: {
    n: 'The Cliff Path', region: 'gale', at: [340, -52], size: [60, 27], biome: 'gale', sky: 1,
    shape: [['E', 0, 9, 2, 4], ['E', 58, 9, 2, 4], ['S', 2, 13, 24, 1], ['S', 44, 13, 14, 1], ['P', 33, 21, 4], ['P', 39, 19, 4], ['P', 33, 17, 4], ['P', 39, 15, 4], ['P', 27, 15, 3], ['E', 40, 23, 4, 4], ['P', 40, 23, 4], ['P', 40, 25, 4]],
    things: [['kite', 20, 6], ['kite', 50, 18], ['gustwarden', 12, 12], ['cache', 6, 22, { n: 35, id: 'cliff' }], ['lamp', 22, 12], ['lamp', 47, 12], ['lamp', 30, 22]]
  },
  glanding: {
    n: 'Galestep Landing', region: 'gale', at: [400, -52], size: [30, 17], open: 'LR', biome: 'gale', sky: 1,
    shape: [['P', 4, 9, 4]],
    things: [['altar', 15, 12, { id: 'gale' }], ['npc', 22, 12, { npc: 'surveyor' }], ['lamp', 11, 12], ['lamp', 19, 12], ['plaque', 6, 12, { npc: 'galeland' }]]
  },
  gbridge: {
    n: 'The Rope Bridge', region: 'gale', at: [430, -52], size: [70, 17], open: 'LR', biome: 'gale', sky: 1,
    shape: [['E', 10, 13, 50, 2], ['K', 10, 14, 50], ['P', 10, 11, 8], ['P', 21, 11, 7], ['P', 31, 11, 6], ['P', 40, 11, 8], ['P', 51, 11, 9], ['N', 10, 2, 50, 9, -1]],
    things: [['kite', 25, 5], ['kite', 46, 5], ['lamp', 5, 12], ['lamp', 64, 12], ['orb', 19, 9], ['orb', 38, 9]]
  },
  gtrial: {
    n: 'The Eyrie', region: 'gale', at: [500, -52], size: [60, 17], open: 'LR', biome: 'gale', sky: 1,
    shape: [['D', 4, 9, 1, 4, 'eyrie'], ['D', 55, 9, 1, 4, 'eyrie'], ['E', 14, 0, 4, 2], ['P', 14, 11, 4], ['P', 14, 9, 4], ['P', 14, 7, 4], ['P', 14, 5, 4], ['P', 14, 3, 4], ['P', 14, 1, 4], ['D', 14, 1, 4, 1, 'eyrie']],
    things: [['ambush', 32, 12, { door: 'eyrie', span: 9, free: 1, id: 'eyrie', foes: [['gustwarden', 34, 1], ['kite', 22], ['kite', 46]] }], ['lamp', 8, 12], ['lamp', 26, 12], ['lamp', 40, 12], ['lamp', 51, 12]]
  },
  gshrine: {
    n: 'The Shrine of the Gale Cloak', region: 'gale', at: [500, -69], size: [30, 17], biome: 'gale', sky: 1,
    shape: [['E', 14, 13, 4, 4], ['P', 14, 16, 4], ['P', 14, 14, 4], ['P', 14, 13, 4]],
    things: [['shrine', 22, 12, { skill: 'gale' }], ['memory', 26, 12, { id: 'kites' }], ['lamp', 6, 12], ['lamp', 19, 12]]
  },
  gshaft: {
    n: 'The Updraft', region: 'gale', at: [560, -115], size: [30, 80], open: 'L', biome: 'gale', sky: 1,
    shape: [['E', 0, 9, 2, 4], ['S', 2, 13, 8, 1], ['I', 2, 14, 2, 58, 'shaftL'], ['I', 26, 2, 2, 70, 'shaftR'], ['U', 10, 8, 12, 68], ['S', 22, 40, 6, 1], ['S', 2, 58, 5, 1]],
    things: [['chest', 24, 39, { give: ['relic', 'galefeather'], id: 'rfeather' }], ['kite', 15, 30], ['kite', 15, 55], ['lamp', 4, 75], ['lamp', 26, 75], ['lamp', 4, 12]]
  },
  gpeak: {
    n: 'The Windless Peak', region: 'gale', at: [470, -115], size: [90, 17], open: 'LR', biome: 'gale', sky: 1,
    shape: [['E', 14, 13, 6, 2], ['K', 14, 14, 6], ['E', 34, 13, 6, 2], ['K', 34, 14, 6], ['E', 56, 13, 6, 2], ['K', 56, 14, 6], ['E', 65, 13, 2, 2], ['K', 65, 14, 2], ['E', 69, 13, 2, 2], ['K', 69, 14, 2]],
    things: [['gustwarden', 48, 12], ['kite', 26, 6], ['kite', 68, 6], ['cache', 80, 12, { n: 50, id: 'peak' }], ['lamp', 6, 12], ['lamp', 28, 12], ['lamp', 74, 12]]
  },
  gridge: {
    n: 'The High Ridge', region: 'gale', at: [380, -115], size: [90, 17], open: 'R', biome: 'gale', sky: 1,
    shape: [['B', 0, 9, 2, 4, 'roost'], ['E', 20, 13, 40, 2], ['K', 20, 14, 40], ['S', 28, 11, 3, 4], ['S', 49, 11, 3, 4], ['U', 20, 3, 4, 11], ['U', 38, 3, 8, 11], ['U', 56, 3, 4, 11]],
    things: [['chest', 8, 12, { give: ['trinket', 'windchime'], id: 'tchime' }], ['kite', 46, 5], ['lamp', 4, 12], ['lamp', 64, 12], ['lamp', 84, 12]]
  },
  groost: {
    n: 'The Kite Roost', region: 'gale', at: [350, -115], size: [30, 17], open: 'R', biome: 'gale', secret: 1, sky: 1,
    shape: [['S', 4, 11, 6, 2]],
    things: [['chest', 6, 10, { give: ['relic', 'eyrieband'], id: 'rband' }], ['lamp', 14, 12], ['plaque', 20, 12, { npc: 'roostnote' }]]
  },
  // ---------- the Hoarfrost Terraces, under the Frozen Reliquary: its gardens, frozen in the middle of a prayer ----------
  hgate: {
    n: 'The Frost Gate', region: 'hoar', at: [1270, 75], size: [40, 17], open: 'LR', biome: 'frost',
    shape: [['G', 8, 13, 24]],
    things: [['skater', 20, 12], ['candle', 4, 12], ['candle', 32, 12], ['plaque', 36, 12, { npc: 'hoarnote' }]]
  },
  hterrace: {
    n: 'The Terraced Gardens', region: 'hoar', at: [1310, 75], size: [80, 17], open: 'LR', biome: 'frost',
    shape: [['S', 10, 11, 10, 2], ['S', 20, 9, 10, 4], ['S', 30, 11, 10, 2], ['G', 20, 9, 10], ['G', 44, 13, 30], ['N', 42, 2, 36, 11, -1]],
    things: [['skater', 55, 12], ['owl', 35, 4], ['acolyte', 66, 8], ['icicle', 48, 2], ['icicle', 60, 2], ['candle', 4, 12], ['candle', 42, 12], ['candle', 76, 12]]
  },
  hcrevfoot: {
    n: 'Under the Crevasse', region: 'hoar', at: [1390, 47], size: [30, 28], biome: 'frost',
    shape: [['E', 14, 0, 4, 2], ['P', 14, 0, 4], ['P', 14, 2, 4], ['P', 14, 4, 4], ['P', 14, 6, 4], ['P', 14, 8, 4], ['P', 14, 10, 4], ['P', 14, 12, 4], ['P', 14, 14, 4], ['P', 14, 16, 4], ['P', 14, 18, 4], ['P', 14, 20, 4], ['P', 14, 22, 4], ['S', 21, 16, 6, 1], ['E', 6, 24, 4, 4], ['P', 6, 24, 4], ['P', 6, 26, 4]],
    things: [['owl', 23, 10], ['icicle', 8, 2], ['candle', 3, 23], ['candle', 25, 23], ['candle', 23, 15]]
  },
  hlanding: {
    n: 'Hoarfrost Landing', region: 'hoar', at: [1390, 75], size: [30, 17], open: 'LR', biome: 'frost',
    shape: [['E', 6, 0, 4, 2], ['P', 6, 0, 4], ['P', 6, 2, 4], ['P', 6, 4, 4], ['P', 6, 6, 4], ['P', 6, 8, 4], ['P', 6, 10, 4], ['P', 6, 12, 4]],
    things: [['altar', 16, 12, { id: 'hoar' }], ['npc', 23, 12, { npc: 'surveyor' }], ['candle', 12, 12], ['candle', 20, 12], ['plaque', 3, 12, { npc: 'hoarland' }]]
  },
  hcloister: {
    n: 'The Frozen Cloister', region: 'hoar', at: [1420, 75], size: [70, 17], open: 'LR', biome: 'frost',
    shape: [['E', 30, 13, 8, 4], ['W', 30, 13, 8, 4, 'deep'], ['S', 12, 10, 6, 1], ['S', 50, 10, 6, 1]],
    things: [['acolyte', 15, 7], ['acolyte', 55, 7], ['icicle', 22, 2], ['icicle', 46, 2], ['mimic', 62, 12], ['candle', 4, 12], ['candle', 26, 12], ['candle', 44, 12], ['candle', 66, 12]]
  },
  hpool: {
    n: 'The Sunken Font', region: 'hoar', at: [1420, 92], size: [40, 28], biome: 'frost',
    shape: [['E', 30, 0, 8, 2], ['S', 12, 10, 4, 6], ['B', 0, 20, 2, 4, 'snowbound'], ['W', 0, 0, 40, 24, 'deep']],
    things: [['chest', 22, 23, { give: ['relic', 'frostpearl'], id: 'rfont' }], ['eel', 22, 12], ['jelly', 8, 6], ['orb', 13, 9]]
  },
  hsecret: {
    n: 'The Snowbound Chapel', region: 'hoar', at: [1390, 103], size: [30, 17], open: 'R', biome: 'frost', secret: 1,
    shape: [['S', 4, 11, 5, 2]],
    things: [['memory', 6, 10, { id: 'hoar' }], ['cache', 18, 12, { n: 60, id: 'snowbound' }], ['candle', 12, 12], ['plaque', 22, 12, { npc: 'snownote' }]]
  },
  hbell: {
    n: 'The Bell Garden', region: 'hoar', at: [1490, 75], size: [60, 17], open: 'LR', biome: 'frost',
    shape: [['G', 10, 13, 40], ['S', 24, 11, 4, 2], ['P', 36, 9, 5]],
    things: [['skater', 30, 12], ['owl', 44, 5], ['headstone', 16, 12], ['headstone', 42, 12], ['candle', 4, 12], ['candle', 54, 12], ['orb', 38, 8]]
  },
  hspire: {
    n: 'The Rime Spire', region: 'hoar', at: [1550, 47], size: [30, 45], open: 'L', biome: 'frost',
    shape: [['E', 28, 9, 2, 4], ['S', 20, 13, 8, 1], ['I', 2, 8, 2, 29, 'spireL'], ['I', 26, 14, 2, 27, 'spireR'], ['U', 10, 6, 10, 35]],
    things: [['owl', 15, 20], ['candle', 5, 40], ['candle', 23, 40], ['candle', 23, 12]]
  },
  hsummit: {
    n: 'The Frozen Summit', region: 'hoar', at: [1580, 47], size: [90, 17], open: 'L', biome: 'frost',
    shape: [['E', 18, 13, 6, 2], ['K', 18, 14, 6], ['E', 40, 13, 6, 2], ['K', 40, 14, 6], ['G', 50, 13, 24], ['N', 46, 2, 40, 11, -1]],
    things: [['chest', 82, 12, { give: ['relic', 'rimecrown'], id: 'rcirclet' }], ['gustwarden', 60, 12], ['kite', 30, 5], ['candle', 6, 12], ['candle', 34, 12], ['candle', 78, 12]]
  },
  // ---------- Saltlantern Bay, out past Sallowfen: a harbour town of drowned lamp carriers ----------
  bshore: {
    n: 'The Salt Road', region: 'bay', at: [-400, 51], size: [60, 17], open: 'LR', biome: 'bay', sky: 1,
    shape: [['E', 20, 13, 6, 2], ['W', 20, 13, 6, 2], ['S', 40, 11, 4, 2]],
    things: [['crab', 30, 12], ['crab', 50, 12], ['lamp', 6, 12], ['lamp', 36, 12], ['lamp', 56, 12], ['plaque', 10, 12, { npc: 'baynote' }]]
  },
  bbeacon: {
    n: 'The Beacon Steps', region: 'bay', at: [-400, 17], size: [60, 34], open: 'L', biome: 'bay', sky: 1,
    shape: [['P', 20, 28, 4], ['P', 26, 26, 4], ['P', 32, 24, 4], ['P', 38, 22, 5]],
    things: [['cache', 40, 21, { n: 50, id: 'beacon' }], ['plaque', 12, 29, { npc: 'beaconnote' }], ['kite', 30, 14], ['lamp', 6, 29], ['lamp', 54, 29]]
  },
  bdunes: {
    n: 'The Lantern Dunes', region: 'bay', at: [-480, 51], size: [80, 17], open: 'LR', biome: 'bay', sky: 1,
    shape: [['E', 50, 0, 4, 2], ['P', 50, 0, 4], ['P', 50, 2, 4], ['P', 50, 4, 4], ['P', 50, 6, 4], ['P', 50, 8, 4], ['P', 50, 10, 4], ['P', 50, 12, 4], ['S', 12, 11, 10, 2], ['S', 30, 12, 8, 1], ['E', 58, 13, 4, 2], ['K', 58, 14, 4]],
    things: [['crab', 66, 12], ['dockhand', 26, 12], ['kite', 40, 5], ['lamp', 4, 12], ['lamp', 44, 12], ['lamp', 74, 12]]
  },
  bcliff: {
    n: 'The Gull Cliffs', region: 'bay', at: [-480, 17], size: [80, 34], open: 'R', biome: 'bay', sky: 1,
    shape: [['E', 50, 30, 4, 4], ['P', 50, 30, 4], ['P', 50, 32, 4], ['P', 42, 28, 4], ['P', 36, 26, 4], ['P', 30, 24, 4], ['P', 24, 22, 4], ['P', 18, 20, 4], ['P', 12, 18, 4], ['P', 6, 16, 4]],
    things: [['chest', 7, 15, { give: ['trinket', 'shellcomb'], id: 'tcomb' }], ['kite', 30, 10], ['kite', 60, 14], ['lamp', 60, 29], ['lamp', 72, 29]]
  },
  bharbour: {
    n: 'Saltlantern Harbour', region: 'bay', at: [-560, 34], size: [80, 34], open: 'LR', biome: 'bay', sky: 1,
    shape: [['S', 8, 22, 12, 1], ['P', 14, 26, 4], ['S', 60, 22, 12, 1], ['P', 62, 26, 4], ['E', 26, 30, 8, 2], ['W', 26, 30, 8, 2]],
    things: [['altar', 42, 29, { id: 'bay' }], ['entry', 50, 29, { to: 'ihchart', at: [6, 12], sign: 'map', n: 'The Chart House' }], ['plaque', 20, 29, { npc: 'lampnote' }], ['plaque', 66, 21, { npc: 'lampnote' }], ['lamp', 4, 29], ['lamp', 38, 29], ['lamp', 56, 29], ['lamp', 76, 29], ['lamp', 12, 21], ['urn', 70, 29]]
  },
  blight: {
    n: 'The Lighthouse', region: 'bay', at: [-590, 17], size: [30, 51], open: 'LR', biome: 'bay',
    shape: [['E', 14, 0, 3, 2], ['P', 14, 1, 3], ['E', 0, 26, 2, 4], ['S', 2, 30, 11, 1]],
    things: [['mover', 14, 46, { w: 3, up: 44, sp: 80 }], ['lamp', 4, 46], ['lamp', 25, 46], ['lamp', 5, 29], ['orb', 11, 29]]
  },
  blamp: {
    n: 'The Lamp Room', region: 'bay', at: [-590, 0], size: [30, 17], biome: 'bay',
    shape: [['E', 14, 13, 3, 4], ['P', 14, 16, 3], ['P', 14, 14, 3], ['P', 14, 13, 3], ['E', 0, 9, 2, 4]],
    things: [['npc', 22, 12, { npc: 'keeper', not: 'freed.keeper' }], ['lamp', 26, 12], ['lamp', 8, 12]]
  },
  bstrand: {
    n: 'The Glass Strand', region: 'bay', at: [-680, 0], size: [90, 17], open: 'R', biome: 'bay', sky: 1,
    shape: [['E', 20, 13, 3, 2], ['K', 20, 14, 3], ['E', 50, 13, 3, 2], ['K', 50, 14, 3]],
    things: [['memory', 10, 12, { id: 'bay' }], ['kite', 30, 5], ['kite', 62, 5], ['cache', 40, 12, { n: 40, id: 'strand' }], ['lamp', 6, 12], ['lamp', 34, 12], ['lamp', 80, 12]]
  },
  bpier: {
    n: 'The Long Pier', region: 'bay', at: [-680, 34], size: [90, 17], open: 'R', biome: 'bay', sky: 1,
    shape: [['E', 10, 13, 70, 2], ['W', 10, 13, 70, 2], ['P', 12, 11, 12], ['P', 27, 11, 12], ['P', 42, 11, 12], ['P', 57, 11, 12]],
    things: [['dockhand', 18, 10], ['dockhand', 50, 10], ['eel', 40, 13], ['cache', 84, 12, { n: 40, id: 'pier' }], ['lamp', 5, 12], ['lamp', 34, 10], ['lamp', 84, 12]]
  },
  bwreck: {
    n: 'The Wreck Shallows', region: 'bay', at: [-680, 51], size: [90, 24], biome: 'bay',
    shape: [['E', 88, 9, 2, 4], ['B', 0, 9, 2, 4, 'brine'], ['S', 2, 13, 30, 7], ['S', 60, 13, 28, 7], ['W', 32, 13, 28, 7, 'deep'], ['E', 36, 20, 6, 4], ['W', 36, 20, 6, 4, 'deep'], ['D', 36, 22, 6, 1, 'act2steeples']], // a hole in the bottom of the shallows, down to the Drowned Steeples,
    things: [['chest', 45, 19, { give: ['relic', 'lampwick'], id: 'rwick' }], ['eel', 45, 16], ['dockhand', 70, 12], ['dockhand', 15, 12], ['lamp', 6, 12], ['lamp', 82, 12]]
  },
  bcave: {
    n: 'The Sea Cave', region: 'bay', at: [-710, 51], size: [30, 17], open: 'R', biome: 'bay', secret: 1,
    shape: [['S', 4, 11, 6, 2], ['E', 0, 9, 2, 4], ['D', 0, 9, 1, 4, 'act2reef']], // the back of the cave opens onto the Glasscoral Reef
    things: [['chest', 6, 10, { give: ['relic', 'saltcharm'], id: 'rsalt' }], ['plaque', 18, 12, { npc: 'cavenote' }], ['lamp', 14, 12]]
  }
});
// ---------- the city of bone, Act Two. The Ossein Gate (rooms 183 to 194): up through the hatch above the King's door ----------
Object.assign(ROOMS, {
  ogate: {
    n: 'The Ossein Gate', region: 'ossgate', act: 2, at: [1960, -40], size: [40, 17], open: 'LR', biome: 'citadel',
    shape: [['E', 32, 13, 4, 4], ['P', 32, 14, 4], ['P', 32, 16, 4], ['S', 6, 11, 5, 2]],
    things: [['altar', 8, 10, { id: 'ossgate' }], ['npc', 15, 12, { npc: 'kioskO' }], ['plaque', 21, 12, { npc: 'ossnote' }], ['lamp', 4, 12], ['lamp', 26, 12], ['lamp', 38, 12]]
  },
  owatch: {
    n: 'The Watch Walk', region: 'ossgate', act: 2, at: [1910, -40], size: [50, 17], open: 'R', biome: 'citadel',
    shape: [['S', 4, 10, 9, 1], ['S', 18, 11, 4, 2], ['S', 30, 9, 5, 1]],
    things: [['chest', 7, 9, { give: ['relic', 'wardenring'], id: 'rwarden' }], ['warder', 26, 12], ['linkboy', 41, 12], ['lamp', 15, 12], ['lamp', 28, 12], ['lamp', 47, 12], ['urn', 44, 12]]
  },
  otoll: {
    n: 'The Toll Road', region: 'ossgate', act: 2, at: [2000, -40], size: [40, 17], open: 'L', biome: 'citadel',
    shape: [['E', 34, 0, 4, 2], ['P', 34, 1, 4], ['P', 34, 3, 4], ['P', 34, 5, 4], ['P', 34, 7, 4], ['P', 34, 9, 4], ['P', 34, 11, 4]],
    things: [['warder', 14, 12], ['linkboy', 27, 12], ['plaque', 21, 12, { npc: 'tollnote' }], ['lamp', 4, 12], ['lamp', 18, 12], ['lamp', 31, 12]]
  },
  oclimb: {
    n: 'The Pole Stair', region: 'ossgate', act: 2, at: [2030, -74], size: [30, 34], open: 'L', biome: 'citadel',
    shape: [['E', 4, 30, 4, 4], ['P', 4, 31, 4], ['P', 4, 33, 4], ['E', 0, 9, 2, 4], ['S', 0, 13, 10, 2],
      ['P', 10, 27, 4], ['P', 10, 25, 4], ['P', 10, 23, 4], ['P', 10, 21, 4], ['P', 10, 19, 4], ['P', 10, 17, 4], ['P', 10, 15, 4], ['S', 20, 20, 6, 1]],
    things: [['linkboy', 22, 29], ['linkboy', 22, 19], ['lamp', 26, 29], ['lamp', 4, 12], ['lamp', 17, 29]]
  },
  oyard: {
    n: 'The Lantern Yard', region: 'ossgate', act: 2, at: [1960, -57], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [['S', 30, 4, 7, 2], ['S', 12, 11, 4, 2], ['S', 50, 10, 5, 1], ['S', 31, 6, 6, 2], ['F', 31, 8, 6], ['E', 33, 13, 2, 2], ['K', 33, 14, 2]],
    things: [['warder', 20, 12], ['warder', 58, 12], ['linkboy', 44, 12], ['hook', 24, 6], ['hook', 42, 6], ['cache', 33, 3, { n: 60, id: 'yardcache' }], ['lamp', 6, 12], ['lamp', 28, 12], ['lamp', 39, 12], ['lamp', 64, 12]]
  },
  otrial: {
    n: 'The Proving Ground', region: 'ossgate', act: 2, at: [1890, -57], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [['D', 1, 9, 1, 4, 'proving'], ['D', 68, 9, 1, 4, 'proving'], ['S', 20, 10, 5, 1], ['S', 45, 10, 5, 1]],
    things: [['ambush', 35, 12, { door: 'proving', span: 10, free: 1, id: 'proving', foes: [['warder', 30, 1], ['linkboy', 24], ['linkboy', 46]] }], ['plaque', 10, 12, { npc: 'provingnote' }], ['lamp', 4, 12], ['lamp', 30, 12], ['lamp', 40, 12], ['lamp', 66, 12]]
  },
  oshrine: {
    n: 'The Shrine of the Lantern Hook', region: 'ossgate', act: 2, at: [1850, -57], size: [40, 17], open: 'R', biome: 'citadel',
    shape: [['S', 5, 6, 6, 2], ['S', 27, 11, 7, 2]],
    things: [['shrine', 30, 10, { skill: 'hook' }], ['memory', 37, 12, { id: 'poles' }], ['hook', 16, 6], ['cache', 7, 5, { n: 40, id: 'shrinecache' }], ['plaque', 21, 12, { npc: 'hooknote' }], ['lamp', 3, 12], ['lamp', 24, 12]]
  },
  ostreet: {
    n: 'The Street of Poles', region: 'ossgate', act: 2, at: [1960, -74], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [['S', 13, 10, 5, 1], ['S', 28, 8, 5, 1], ['S', 42, 10, 5, 1], ['E', 22, 13, 3, 2], ['K', 22, 14, 3]],
    things: [['warder', 34, 12], ['linkboy', 52, 12], ['linkboy', 15, 9], ['lamp', 6, 12], ['lamp', 27, 12], ['lamp', 40, 12], ['lamp', 60, 12], ['urn', 64, 12]]
  },
  opost: {
    n: 'The Post House', region: 'ossgate', act: 2, at: [1900, -74], size: [60, 17], open: 'LR', biome: 'citadel',
    shape: [['S', 10, 10, 8, 1], ['S', 36, 9, 6, 1], ['S', 49, 2, 6, 6], ['F', 49, 8, 6], ['E', 51, 13, 2, 2], ['K', 51, 14, 2]],
    things: [['plaque', 30, 12, { npc: 'postnote' }], ['linkboy', 20, 12], ['warder', 46, 12], ['cache', 38, 8, { n: 50, id: 'postcache' }], ['lamp', 4, 12], ['lamp', 26, 12], ['lamp', 56, 12]]
  },
  olift: {
    n: 'The Great Lift', region: 'ossgate', act: 2, at: [1870, -130], size: [30, 73], open: 'R', biome: 'citadel',
    shape: [['E', 12, 0, 4, 2], ['P', 12, 1, 4], ['P', 12, 3, 4], ['P', 12, 5, 4], ['E', 28, 31, 2, 4], ['S', 12, 35, 18, 1]], // the top opens into the Lamplighters' Landing
    things: [['mover', 6, 68, { w: 5, up: 62, sp: 80 }], ['plaque', 20, 68, { npc: 'liftnote' }], ['lamp', 24, 68], ['lamp', 20, 34], ['linkboy', 25, 34]]
  },
  ohook: {
    n: 'The Hanging Walk', region: 'ossgate', act: 2, at: [1900, -108], size: [90, 17], open: 'L', biome: 'citadel',
    shape: [['E', 12, 13, 20, 2], ['K', 12, 14, 20], ['E', 35, 13, 21, 2], ['K', 35, 14, 21], ['E', 59, 13, 19, 2], ['K', 59, 14, 19], ['B', 88, 9, 2, 4, 'lamproom']], // three spike runs, too long to jump or glide, with a pillar to rest on between
    things: [['hook', 16, 7], ['hook', 25, 7], ['hook', 40, 7], ['hook', 49, 7], ['hook', 63, 7], ['hook', 72, 7], ['lamp', 33, 12], ['lamp', 57, 12], ['lamp', 4, 12], ['lamp', 82, 12]]
  },
  osecret: {
    n: 'The Lamp Room', region: 'ossgate', act: 2, at: [1990, -108], size: [30, 17], open: 'L', biome: 'citadel', secret: 1,
    shape: [['S', 12, 11, 6, 2]],
    things: [['chest', 15, 10, { give: ['relic', 'polelamp'], id: 'rpolelamp' }], ['lamp', 6, 12], ['lamp', 24, 12], ['candle', 10, 12], ['candle', 20, 12]]
  }
});
// ---------- the city of bone, Act Two: the Lamplighters' Ward (195 to 206), the Choir of Hollow Bells (207 to 217), the Gearwork Marrow (218 to 228) and the High Strongvaults (229 to 239) ----------
Object.assign(ROOMS, {
  wlanding: {
    n: "The Lamplighters' Landing", region: 'ward', act: 2, at: [1860, -147], size: [40, 17], open: 'LR', biome: 'citadel',
    shape: [["E", 22, 13, 4, 4], ["P", 22, 14, 4], ["P", 22, 16, 4], ["S", 4, 11, 6, 2]],
    things: [["altar", 6, 10, {"id": "ward"}], ["npc", 14, 12, {"npc": "kioskW"}], ["plaque", 31, 12, {"npc": "wardnote"}], ["lamp", 11, 12], ["lamp", 19, 12], ["lamp", 36, 12]]
  },
  wmarket: {
    n: "The Lantern Market", region: 'ward', act: 2, at: [1900, -147], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [],
    things: [["entry", 14, 12, {"to": "ihtallow", "at": [6, 12], "sign": "cup", "n": "The Snuffed Wick"}], ["npc", 40, 12, {"npc": "crier"}], ["remember", 10, 12], ["decor", 24, 12, {"d": "counter"}], ["decor", 30, 12, {"d": "barrel"}], ["decor", 50, 12, {"d": "table"}], ["decor", 56, 12, {"d": "barrel"}], ["lamp", 6, 12], ["lamp", 20, 12], ["lamp", 34, 12], ["lamp", 46, 12], ["lamp", 62, 12]]
  },
  wrow: {
    n: "Wickstreet", region: 'ward', act: 2, at: [1970, -147], size: [60, 17], open: 'LR', biome: 'citadel',
    shape: [["E", 22, 0, 4, 2], ["P", 22, 1, 4], ["P", 22, 3, 4], ["P", 22, 5, 4], ["P", 22, 7, 4], ["P", 22, 9, 4], ["P", 22, 11, 4]],
    things: [["entry", 8, 12, {"to": "ihtollan", "at": [6, 12], "sign": "cup", "n": "Tollan's", "home": "tollan"}], ["entry", 36, 12, {"to": "ihfennick", "at": [6, 12], "sign": "anvil", "n": "Fennick's", "home": "fennick"}], ["entry", 50, 12, {"to": "ihiva", "at": [6, 12], "sign": "quill", "n": "Iva's", "home": "iva"}], ["plaque", 29, 12, {"npc": "rownote"}], ["lamp", 3, 12], ["lamp", 16, 12], ["lamp", 43, 12], ["lamp", 57, 12]]
  },
  wbridge: {
    n: "The Broken Span", region: 'ward', act: 2, at: [2030, -147], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [["E", 14, 13, 40, 2], ["K", 14, 14, 40], ["S", 18, 10, 4, 1], ["S", 26, 10, 4, 1], ["S", 34, 10, 4, 1], ["S", 42, 10, 4, 1], ["S", 50, 10, 4, 1]],
    things: [["warder", 8, 12], ["linkboy", 62, 12], ["lamp", 4, 12], ["lamp", 57, 12], ["lamp", 66, 12]]
  },
  wbelfry: {
    n: "The Empty Belfry", region: 'ward', act: 2, at: [2100, -164], size: [60, 34], open: 'L', biome: 'citadel',
    shape: [["U", 30, 6, 4, 24], ["S", 36, 8, 20, 1], ["S", 6, 22, 8, 1]],
    things: [["warder", 20, 29], ["plaque", 12, 29, {"npc": "belfrynote"}], ["chest", 46, 7, {"give": ["relic", "wickcharm"], "id": "rwick"}], ["memory", 52, 7, {"id": "market"}], ["citylamp", 40, 7, {"id": "w2"}], ["cache", 9, 21, {"n": 40, "id": "belfrycache"}], ["lamp", 4, 29], ["lamp", 24, 29], ["lamp", 50, 29]]
  },
  wwest: {
    n: "Ash Lane", region: 'ward', act: 2, at: [1800, -147], size: [60, 17], open: 'LR', biome: 'citadel',
    shape: [["S", 14, 9, 5, 1], ['S', 33, 2, 6, 6], ['F', 33, 8, 6], ['E', 35, 13, 2, 2], ['K', 35, 14, 2]],
    things: [["warder", 30, 12], ["linkboy", 48, 12], ["cache", 16, 8, {"n": 40, "id": "lanecache"}], ["lamp", 6, 12], ["lamp", 24, 12], ["lamp", 40, 12], ["lamp", 55, 12]]
  },
  wcanal: {
    n: "The Dry Canal", region: 'ward', act: 2, at: [1720, -147], size: [80, 17], open: 'LR', biome: 'citadel',
    shape: [["E", 10, 13, 60, 2]],
    things: [["linkboy", 30, 14], ["linkboy", 56, 14], ["warder", 20, 14], ["chest", 44, 14, {"give": ["relic", "canalcoin"], "id": "rcanal"}], ["urn", 64, 14], ["lamp", 4, 12], ["lamp", 76, 12]]
  },
  wpoor: {
    n: "The Wick Lanes", region: 'ward', act: 2, at: [1640, -147], size: [80, 17], open: 'R', biome: 'citadel',
    shape: [["B", 0, 9, 2, 4, "wicklanes"], ["S", 44, 10, 6, 1]],
    things: [["warder", 30, 12], ["linkboy", 52, 12], ["linkboy", 68, 12], ["plaque", 20, 12, {"npc": "poornote"}], ["urn", 12, 12], ["lamp", 8, 12], ["lamp", 38, 12], ["lamp", 60, 12], ["lamp", 75, 12]]
  },
  wsecret: {
    n: "The Polemakers' Cellar", region: 'ward', act: 2, at: [1600, -147], size: [40, 17], open: 'R', biome: 'citadel', secret: 1,
    shape: [],
    things: [["chest", 22, 12, {"give": ["relic", "lampseal"], "id": "rlampseal"}], ["citylamp", 12, 12, {"id": "w1"}], ["candle", 28, 12], ["candle", 33, 12], ["lamp", 5, 12]]
  },
  wtower: {
    n: "The Choir Lift", region: 'ward', act: 2, at: [1990, -220], size: [30, 73], open: 'L', biome: 'citadel',
    shape: [["E", 2, 0, 4, 2], ["P", 2, 1, 4], ["P", 2, 3, 4], ["P", 2, 5, 4], ["E", 2, 69, 4, 4], ["P", 2, 70, 4], ["P", 2, 72, 4]],
    things: [["mover", 8, 68, {"w": 5, "up": 62, "sp": 80}], ["plaque", 18, 68, {"npc": "towernote"}], ["linkboy", 24, 68], ["lamp", 22, 68]]
  },
  wupper: {
    n: "The Lamplighters' Houses", region: 'ward', act: 2, at: [1930, -164], size: [60, 17], open: 'LR', biome: 'citadel',
    shape: [["S", 26, 9, 6, 1], ['E', 46, 13, 2, 2], ['K', 46, 14, 2], ['E', 50, 13, 2, 2], ['K', 50, 14, 2]],
    things: [["warder", 18, 12], ["linkboy", 42, 12], ["cache", 28, 8, {"n": 50, "id": "housecache"}], ["lamp", 6, 12], ["lamp", 34, 12], ["lamp", 54, 12]]
  },
  wvigil: {
    n: "The Hall of Poles", region: 'ward', act: 2, at: [1870, -164], size: [60, 17], open: 'R', biome: 'citadel',
    shape: [["D", 58, 9, 1, 4, "proving"], ["S", 6, 11, 6, 2]],
    things: [["ambush", 30, 12, {"door": "proving", "span": 10, "free": 1, "id": "wardtrial", "foes": [["warder", 26, 1], ["warder", 36], ["linkboy", 44]]}], ["memory", 8, 10, {"id": "hallofpoles"}], ["lamp", 4, 12], ["lamp", 20, 12], ["lamp", 40, 12], ["lamp", 54, 12]]
  },
  clift: {
    n: "The Choir Landing", region: 'bellchoir', act: 2, at: [1980, -237], size: [40, 17], open: 'LR', biome: 'citadel',
    shape: [["E", 12, 13, 4, 4], ["P", 12, 14, 4], ["P", 12, 16, 4], ["S", 26, 11, 6, 2]],
    things: [["altar", 28, 10, {"id": "choir"}], ["npc", 20, 12, {"npc": "kioskC"}], ["plaque", 6, 12, {"npc": "choirnote"}], ["lamp", 3, 12], ["lamp", 9, 12], ["lamp", 36, 12]]
  },
  ceast: {
    n: "The Quiet Stair", region: 'bellchoir', act: 2, at: [2020, -237], size: [50, 17], open: 'L', biome: 'citadel',
    shape: [["S", 30, 10, 6, 1]],
    things: [["cantor", 24, 12], ["bellwraith", 36, 6], ["chest", 44, 12, {"give": ["relic", "clapper"], "id": "rclapper"}], ["lamp", 8, 12], ["lamp", 40, 12]]
  },
  cnave: {
    n: "The Long Nave", region: 'bellchoir', act: 2, at: [1910, -237], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [["E", 12, 13, 20, 2], ["K", 12, 14, 20], ["E", 36, 13, 21, 2], ["K", 36, 14, 21]],
    things: [["hook", 16, 7], ["hook", 22, 7], ["hook", 27, 7], ["hook", 40, 7], ["hook", 46, 7], ["hook", 52, 7], ["lamp", 4, 12], ["lamp", 33, 12], ["lamp", 64, 12]]
  },
  cbells: {
    n: "The Ringing Hall", region: 'bellchoir', act: 2, at: [1840, -237], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [["D", 1, 9, 1, 4, "proving"], ["D", 68, 9, 1, 4, "proving"]],
    things: [["ambush", 35, 12, {"door": "proving", "span": 10, "free": 1, "id": "choirtrial", "foes": [["cantor", 30, 1], ["bellwraith", 24], ["bellwraith", 46]]}], ["plaque", 10, 12, {"npc": "bellnote"}], ["lamp", 4, 12], ["lamp", 28, 12], ["lamp", 42, 12], ["lamp", 66, 12]]
  },
  cwest: {
    n: "The Bellrope Walk", region: 'bellchoir', act: 2, at: [1770, -237], size: [70, 17], open: 'R', biome: 'citadel',
    shape: [["B", 0, 9, 2, 4, "choirwall"], ["E", 24, 0, 4, 2], ["P", 24, 1, 4], ["P", 24, 3, 4], ["P", 24, 5, 4], ["P", 24, 7, 4], ["P", 24, 9, 4], ["P", 24, 11, 4]],
    things: [["cantor", 44, 12], ["linkboy", 58, 12], ["urn", 6, 12], ["lamp", 12, 12], ["lamp", 34, 12], ["lamp", 52, 12], ["lamp", 66, 12]]
  },
  csecret: {
    n: "The Hush Room", region: 'bellchoir', act: 2, at: [1730, -237], size: [40, 17], open: 'R', biome: 'citadel', secret: 1,
    shape: [],
    things: [["chest", 22, 12, {"give": ["relic", "hushcloth"], "id": "rhush"}], ["citylamp", 12, 12, {"id": "c1"}], ["candle", 28, 12], ["candle", 33, 12], ["lamp", 5, 12]]
  },
  cshaft: {
    n: "The Bell Shaft", region: 'bellchoir', act: 2, at: [1790, -305], size: [30, 68], biome: 'citadel',
    shape: [["E", 4, 64, 4, 4], ["P", 4, 65, 4], ["P", 4, 67, 4], ["E", 28, 26, 2, 4], ["S", 12, 30, 18, 1], ["E", 28, 9, 2, 4], ["S", 12, 13, 18, 1], ["E", 12, 0, 4, 2], ["P", 12, 1, 4], ["P", 12, 3, 4], ["P", 12, 5, 4], ["P", 12, 7, 4], ["P", 12, 9, 4], ["P", 12, 11, 4]],
    things: [["mover", 8, 63, {"w": 4, "up": 56, "sp": 80}], ["bellwraith", 22, 46], ["lamp", 22, 63], ["lamp", 24, 29]]
  },
  cgallery: {
    n: "The Gallery of Names", region: 'bellchoir', act: 2, at: [1820, -288], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [["S", 34, 9, 6, 1]],
    things: [["cantor", 26, 12], ["bellwraith", 50, 6], ["cache", 36, 8, {"n": 50, "id": "gallerycache"}], ["lamp", 8, 12], ["lamp", 42, 12], ["lamp", 64, 12]]
  },
  cchapel: {
    n: "The Bellringers' Chapel", region: 'bellchoir', act: 2, at: [1890, -288], size: [60, 17], open: 'L', biome: 'citadel',
    shape: [],
    things: [["npc", 50, 12, {"npc": "tollan", "not": "freed.tollan"}], ["cantor", 22, 12], ["plaque", 40, 12, {"npc": "chapelnote"}], ["decor", 32, 12, {"d": "bed"}], ["lamp", 6, 12], ["lamp", 30, 12], ["lamp", 56, 12]]
  },
  ccrown: {
    n: "The Bell Loft", region: 'bellchoir', act: 2, at: [1820, -305], size: [60, 17], open: 'LR', biome: 'citadel',
    shape: [["E", 14, 13, 20, 2], ["K", 14, 14, 20]],
    things: [["hook", 18, 7], ["hook", 24, 7], ["hook", 29, 7], ["memory", 52, 12, {"id": "bells"}], ["citylamp", 44, 12, {"id": "c2"}], ["lamp", 5, 12], ["lamp", 38, 12], ["lamp", 57, 12]]
  },
  cbelfry: {
    n: "The High Belfry", region: 'bellchoir', act: 2, at: [1880, -305], size: [70, 17], open: 'L', biome: 'citadel',
    shape: [["S", 30, 9, 6, 1]],
    things: [["bellwraith", 24, 6], ["bellwraith", 48, 6], ["cantor", 40, 12], ["cache", 62, 12, {"n": 60, "id": "belfrycache2"}], ["lamp", 6, 12], ["lamp", 36, 12], ["lamp", 66, 12]]
  },
  glift: {
    n: "The Gearwork Landing", region: 'gearwork', act: 2, at: [1790, -322], size: [40, 17], open: 'LR', biome: 'citadel',
    shape: [["E", 12, 13, 4, 4], ["P", 12, 14, 4], ["P", 12, 16, 4], ["S", 26, 11, 6, 2]],
    things: [["altar", 28, 10, {"id": "gear"}], ["npc", 20, 12, {"npc": "kioskG"}], ["plaque", 6, 12, {"npc": "gearnote"}], ["lamp", 3, 12], ["lamp", 9, 12], ["lamp", 36, 12]]
  },
  gwest: {
    n: "The Drive Shafts", region: 'gearwork', act: 2, at: [1720, -322], size: [70, 17], open: 'R', biome: 'citadel',
    shape: [["B", 0, 9, 2, 4, "gearwall"], ["S", 20, 10, 6, 1]],
    things: [["cogwheel", 34, 12], ["tinker", 50, 6], ["urn", 8, 12], ["lamp", 14, 12], ["lamp", 40, 12], ["lamp", 64, 12]]
  },
  gsecret: {
    n: "The Oil Store", region: 'gearwork', act: 2, at: [1680, -322], size: [40, 17], open: 'R', biome: 'citadel', secret: 1,
    shape: [],
    things: [["chest", 22, 12, {"give": ["relic", "oilcan"], "id": "roilcan"}], ["citylamp", 12, 12, {"id": "g1"}], ["decor", 30, 12, {"d": "barrel"}], ["decor", 34, 12, {"d": "barrel"}], ["lamp", 5, 12]]
  },
  gpress: {
    n: "The Gear Pit", region: 'gearwork', act: 2, at: [1830, -322], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [["E", 12, 13, 20, 2], ["K", 12, 14, 20], ["E", 36, 13, 21, 2], ["K", 36, 14, 21]],
    things: [["hook", 16, 7], ["hook", 22, 7], ["hook", 27, 7], ["hook", 40, 7], ["hook", 46, 7], ["hook", 52, 7], ["tinker", 60, 5], ["lamp", 4, 12], ["lamp", 33, 12], ["lamp", 64, 12]]
  },
  gwtrial: {
    n: "The Winding Room", region: 'gearwork', act: 2, at: [1900, -322], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [["D", 1, 9, 1, 4, "proving"], ["D", 68, 9, 1, 4, "proving"]],
    things: [["ambush", 35, 12, {"door": "proving", "span": 10, "free": 1, "id": "geartrial", "foes": [["cogwheel", 30, 1], ["tinker", 24], ["tinker", 46]]}], ["plaque", 10, 12, {"npc": "boilernote"}], ["lamp", 4, 12], ["lamp", 28, 12], ["lamp", 42, 12], ["lamp", 66, 12]]
  },
  geast: {
    n: "The Escapement", region: 'gearwork', act: 2, at: [1970, -322], size: [70, 17], open: 'L', biome: 'citadel',
    shape: [["E", 22, 0, 4, 2], ["P", 22, 1, 4], ["P", 22, 3, 4], ["P", 22, 5, 4], ["P", 22, 7, 4], ["P", 22, 9, 4], ["P", 22, 11, 4]],
    things: [["cogwheel", 40, 12], ["tinker", 54, 6], ["chest", 64, 12, {"give": ["relic", "cogcharm"], "id": "rcog"}], ["lamp", 6, 12], ["lamp", 30, 12], ["lamp", 50, 12]]
  },
  gwshaft: {
    n: "The Mainspring", region: 'gearwork', act: 2, at: [1980, -390], size: [30, 68], biome: 'citadel',
    shape: [["E", 12, 64, 4, 4], ["P", 12, 65, 4], ["P", 12, 67, 4], ["E", 0, 26, 2, 4], ["S", 0, 30, 18, 1], ["E", 0, 9, 2, 4], ["S", 0, 13, 18, 1], ["E", 14, 0, 4, 2], ["P", 14, 1, 4], ["P", 14, 3, 4], ["P", 14, 5, 4], ["P", 14, 7, 4], ["P", 14, 9, 4], ["P", 14, 11, 4]],
    things: [["mover", 20, 63, {"w": 4, "up": 56, "sp": 80}], ["tinker", 8, 46], ["lamp", 26, 63], ["lamp", 6, 29]]
  },
  gforge: {
    n: "The Gear Forge", region: 'gearwork', act: 2, at: [1910, -373], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [["S", 30, 9, 6, 1]],
    things: [["cogwheel", 26, 12], ["warder", 48, 12], ["cache", 32, 8, {"n": 50, "id": "forgecache"}], ["decor", 60, 12, {"d": "forge"}], ["lamp", 6, 12], ["lamp", 40, 12], ["lamp", 66, 12]]
  },
  gboiler: {
    n: "The Boiler Room", region: 'gearwork', act: 2, at: [1840, -373], size: [70, 17], open: 'R', biome: 'citadel',
    shape: [],
    things: [["npc", 16, 12, {"npc": "fennick", "not": "freed.fennick"}], ["tinker", 46, 6], ["cogwheel", 56, 12], ["decor", 24, 12, {"d": "anvil"}], ["lamp", 6, 12], ["lamp", 34, 12], ["lamp", 66, 12]]
  },
  gcrown: {
    n: "The Great Wheel", region: 'gearwork', act: 2, at: [1920, -390], size: [60, 17], open: 'LR', biome: 'citadel',
    shape: [["E", 26, 13, 20, 2], ["K", 26, 14, 20]],
    things: [["hook", 30, 7], ["hook", 36, 7], ["hook", 41, 7], ["tinker", 12, 5], ["lamp", 4, 12], ["lamp", 22, 12], ["lamp", 52, 12]]
  },
  gloft: {
    n: "The Governor", region: 'gearwork', act: 2, at: [1850, -390], size: [70, 17], open: 'R', biome: 'citadel',
    shape: [],
    things: [["memory", 20, 12, {"id": "gears"}], ["citylamp", 10, 12, {"id": "g2"}], ["cache", 40, 12, {"n": 60, "id": "loftcache"}], ["cogwheel", 52, 12], ["lamp", 4, 12], ["lamp", 30, 12], ["lamp", 64, 12]]
  },
  vlift: {
    n: "The Vault Landing", region: 'strongvault', act: 2, at: [1980, -407], size: [40, 17], open: 'LR', biome: 'citadel',
    shape: [["E", 14, 13, 4, 4], ["P", 14, 14, 4], ["P", 14, 16, 4], ["S", 26, 11, 6, 2]],
    things: [["altar", 28, 10, {"id": "vault"}], ["npc", 8, 12, {"npc": "kioskV"}], ["plaque", 22, 12, {"npc": "vaultnote"}], ["lamp", 3, 12], ["lamp", 36, 12]]
  },
  veast: {
    n: "The Deposit Hall", region: 'strongvault', act: 2, at: [2020, -407], size: [50, 17], open: 'L', biome: 'citadel',
    shape: [],
    things: [["vaultkeeper", 28, 12], ["chest", 44, 12, {"give": ["relic", "ledgerweight"], "id": "rledger"}], ["lamp", 8, 12], ["lamp", 38, 12]]
  },
  vhall: {
    n: "The Hall of Ledgers", region: 'strongvault', act: 2, at: [1910, -407], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [["S", 32, 9, 6, 1]],
    things: [["warder", 20, 12], ["tinker", 40, 6], ["warder", 56, 12], ["cache", 34, 8, {"n": 50, "id": "ledgercache"}], ["lamp", 6, 12], ["lamp", 28, 12], ["lamp", 46, 12], ["lamp", 66, 12]]
  },
  vtrial: {
    n: "The Counting Room", region: 'strongvault', act: 2, at: [1840, -407], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [["D", 1, 9, 1, 4, "proving"], ["D", 68, 9, 1, 4, "proving"]],
    things: [["ambush", 35, 12, {"door": "proving", "span": 10, "free": 1, "id": "vaulttrial", "foes": [["vaultkeeper", 35, 1], ["warder", 24], ["warder", 46]]}], ["lamp", 4, 12], ["lamp", 28, 12], ["lamp", 42, 12], ["lamp", 66, 12]]
  },
  vwest: {
    n: "The Name Slots", region: 'strongvault', act: 2, at: [1770, -407], size: [70, 17], open: 'R', biome: 'citadel',
    shape: [["B", 0, 9, 2, 4, "vaultwall"], ["E", 24, 0, 4, 2], ["P", 24, 1, 4], ["P", 24, 3, 4], ["P", 24, 5, 4], ["P", 24, 7, 4], ["P", 24, 9, 4], ["P", 24, 11, 4]],
    things: [["vaultkeeper", 46, 12], ["urn", 6, 12], ["lamp", 12, 12], ["lamp", 34, 12], ["lamp", 60, 12]]
  },
  vsecret: {
    n: "The Unclaimed Vault", region: 'strongvault', act: 2, at: [1730, -407], size: [40, 17], open: 'R', biome: 'citadel', secret: 1,
    shape: [],
    things: [["chest", 22, 12, {"give": ["relic", "namestone"], "id": "rnamestone"}], ["citylamp", 12, 12, {"id": "v1"}], ["candle", 28, 12], ["candle", 33, 12], ["lamp", 5, 12]]
  },
  vshaft: {
    n: "The Vault Shaft", region: 'strongvault', act: 2, at: [1790, -475], size: [30, 68], biome: 'citadel',
    shape: [["E", 4, 64, 4, 4], ["P", 4, 65, 4], ["P", 4, 67, 4], ["E", 28, 26, 2, 4], ["S", 12, 30, 18, 1], ["E", 28, 9, 2, 4], ["S", 12, 13, 18, 1]],
    things: [["mover", 8, 63, {"w": 4, "up": 56, "sp": 80}], ["tinker", 22, 46], ["lamp", 22, 63], ["lamp", 24, 29]]
  },
  vledger: {
    n: "The Long Ledger", region: 'strongvault', act: 2, at: [1820, -458], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [["S", 34, 9, 6, 1], ['E', 45, 13, 2, 2], ['K', 45, 14, 2], ['E', 49, 13, 2, 2], ['K', 49, 14, 2]],
    things: [["warder", 26, 12], ["vaultkeeper", 54, 12], ["cache", 36, 8, {"n": 60, "id": "longcache"}], ["lamp", 8, 12], ["lamp", 42, 12], ["lamp", 64, 12]]
  },
  vstacks: {
    n: "The Stacks", region: 'strongvault', act: 2, at: [1890, -458], size: [60, 17], open: 'L', biome: 'citadel',
    shape: [],
    things: [["npc", 48, 12, {"npc": "iva", "not": "freed.iva"}], ["tinker", 24, 6], ["plaque", 36, 12, {"npc": "stacksnote"}], ["decor", 14, 12, {"d": "shelf"}], ["decor", 20, 12, {"d": "shelf"}], ["lamp", 6, 12], ["lamp", 30, 12], ["lamp", 56, 12]]
  },
  vcrown: {
    n: "The Provost's Gallery", region: 'strongvault', act: 2, at: [1820, -475], size: [60, 17], open: 'LR', biome: 'citadel',
    shape: [["E", 14, 13, 20, 2], ["K", 14, 14, 20], ["P", 40, 1, 4], ["P", 40, 3, 4], ["P", 40, 5, 4], ["P", 40, 7, 4], ["P", 40, 9, 4], ["P", 40, 11, 4], ["B", 40, 0, 4, 1, "inkhatch"]], // a cracked hatch up to the Inkwell Galleries
    things: [["hook", 18, 7], ["hook", 24, 7], ["hook", 29, 7], ["memory", 52, 12, {"id": "vaultnames"}], ["citylamp", 44, 12, {"id": "v2"}], ["lamp", 5, 12], ["lamp", 38, 12], ["lamp", 57, 12]]
  },
  vnames: {
    n: "The Vault of Names", region: 'strongvault', act: 2, at: [1880, -475], size: [70, 17], open: 'L', biome: 'citadel',
    shape: [["E", 68, 9, 2, 4], ["D", 68, 9, 1, 4, "ninthdoor"]], // the great sealed door: the eight city lamps open it
    things: [["plaque", 40, 12, {"npc": "eightnote"}], ["vaultkeeper", 26, 12], ["chest", 62, 12, {"give": ["relic", "provostseal"], "id": "rprovost"}], ["lamp", 6, 12], ["lamp", 34, 12], ["lamp", 48, 12], ["lamp", 66, 12]]
  },
  ihtallow: {
    n: "The Snuffed Wick", region: 'yard', at: [2300, 440], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [["entry", 4, 12, {"to": "wmarket", "at": [14, 12], "out": 1}], ["npc", 14, 12, {"npc": "tallow"}], ["decor", 19, 12, {"d": "counter"}], ["decor", 24, 12, {"d": "table"}], ["decor", 15, 12, {"d": "rug", "on": "#7a3a2a"}], ["decor", 27, 12, {"d": "barrel"}], ["lamp", 9, 12]]
  },
  ihtollan: {
    n: "Tollan's House", region: 'yard', at: [2332, 440], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [["entry", 4, 12, {"to": "wrow", "at": [8, 12], "out": 1}], ["npc", 14, 12, {"npc": "tollan", "home": "tollan"}], ["decor", 19, 12, {"d": "shelf"}], ["decor", 24, 12, {"d": "bed", "on": "#8a8fa0"}], ["decor", 15, 12, {"d": "window"}], ["lamp", 9, 12]]
  },
  ihfennick: {
    n: "Fennick's House", region: 'yard', at: [2364, 440], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [["entry", 4, 12, {"to": "wrow", "at": [36, 12], "out": 1}], ["npc", 14, 12, {"npc": "fennick", "home": "fennick"}], ["decor", 19, 12, {"d": "anvil"}], ["decor", 24, 12, {"d": "forge"}], ["decor", 15, 12, {"d": "rug", "on": "#5a3d24"}], ["lamp", 9, 12]]
  },
  ihiva: {
    n: "Iva's House", region: 'yard', at: [2396, 440], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [["entry", 4, 12, {"to": "wrow", "at": [50, 12], "out": 1}], ["npc", 14, 12, {"npc": "iva", "home": "iva"}], ["decor", 19, 12, {"d": "shelf"}], ["decor", 24, 12, {"d": "table"}], ["decor", 15, 12, {"d": "maps"}], ["lamp", 9, 12]]
  }
});
// ---------- inside: the small rooms where people live and trade, through a door in the street. Off every map ----------
Object.assign(ROOMS, {
  ihforge: {
    n: "Hob's Forge", region: 'yard', at: [2300, 400], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [['entry', 4, 12, { to: 'hub', at: [5, 12], out: 1 }], ['decor', 21, 12, { d: 'forge' }], ['decor', 15, 12, { d: 'anvil' }], ['npc', 11, 12, { npc: 'smith' }], ['decor', 26, 12, { d: 'barrel' }], ['decor', 9, 12, { d: 'window' }]]
  },
  ihcurio: {
    n: "Penny's Curios", region: 'yard', at: [2332, 400], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [['entry', 4, 12, { to: 'hub', at: [24, 12], out: 1 }], ['decor', 11, 12, { d: 'shelf' }], ['decor', 23, 12, { d: 'shelf' }], ['npc', 17, 12, { npc: 'collector' }], ['decor', 17, 12, { d: 'rug', on: '#3a4a6b' }], ['candle', 26, 12]]
  },
  ihmaps: {
    n: "The Map Room", region: 'yard', at: [2364, 400], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [['entry', 4, 12, { to: 'ossuary', at: [38, 12], out: 1 }], ['decor', 16, 12, { d: 'maps' }], ['decor', 21, 12, { d: 'table' }], ['npc', 12, 12, { npc: 'cartographer' }], ['decor', 25, 12, { d: 'shelf' }], ['lamp', 8, 12]]
  },
  ihnettle: {
    n: "Nettle's Sewing Room", region: 'forest', at: [2396, 400], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [['entry', 4, 12, { to: 'town', at: [24, 12], out: 1 }], ['npc', 12, 12, { npc: 'nettle' }], ['decor', 16, 12, { d: 'table', on: '#c9a36a' }], ['npc', 22, 12, { npc: 'collector' }], ['decor', 25, 12, { d: 'shelf' }], ['decor', 9, 12, { d: 'window' }], ['decor', 17, 12, { d: 'rug', on: '#4f6b3a' }], ['lamp', 19, 12]]
  },
  ihbarnaby: {
    n: "Barnaby's Bubble", region: 'sea', at: [2428, 400], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [['entry', 4, 12, { to: 'pocket', at: [24, 12], out: 1 }], ['npc', 12, 12, { npc: 'barnaby' }], ['decor', 16, 12, { d: 'barrel' }], ['npc', 22, 12, { npc: 'collector' }], ['decor', 25, 12, { d: 'shelf' }], ['orb', 9, 12], ['orb', 19, 12]]
  },
  ihmags: {
    n: "Mags's Larder", region: 'ash', at: [2460, 400], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [['entry', 4, 12, { to: 'hearth', at: [23, 12], out: 1 }], ['npc', 12, 12, { npc: 'mags' }], ['decor', 16, 12, { d: 'table', on: '#a5b4c4' }], ['npc', 22, 12, { npc: 'collector' }], ['decor', 25, 12, { d: 'barrel' }], ['brazier', 9, 12], ['decor', 19, 12, { d: 'shelf' }]]
  },
  ihquill: {
    n: "Quill's Scriptorium", region: 'frost', at: [2492, 400], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [['entry', 4, 12, { to: 'cloister', at: [20, 12], out: 1 }], ['npc', 12, 12, { npc: 'quill' }], ['decor', 16, 12, { d: 'table' }], ['npc', 22, 12, { npc: 'collector' }], ['decor', 25, 12, { d: 'shelf' }], ['decor', 9, 12, { d: 'shelf' }], ['candle', 19, 12]]
  },
  ihvestry: {
    n: "The Vestry", region: 'soul', at: [2524, 400], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [['entry', 4, 12, { to: 'candlehall', at: [21, 12], out: 1 }], ['npc', 13, 12, { npc: 'tithe' }], ['npc', 22, 12, { npc: 'collector' }], ['decor', 25, 12, { d: 'shelf' }], ['candle', 9, 12], ['candle', 17, 12], ['decor', 17, 12, { d: 'rug', on: '#4b2a69' }]]
  },
  ihbrindle: {
    n: "Brindle's Tomb", region: 'yard', at: [2556, 400], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [['entry', 4, 12, { to: 'hmhigh', at: [26, 29], out: 1 }], ['npc', 13, 12, { npc: 'mason', home: 'mason' }], ['decor', 18, 12, { d: 'anvil' }], ['decor', 24, 12, { d: 'bed', on: '#8a7d6a' }], ['decor', 9, 12, { d: 'window' }], ['lamp', 21, 12]]
  },
  ihhesper: {
    n: "Hesper's Tomb", region: 'yard', at: [2588, 400], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [['entry', 4, 12, { to: 'hmlow', at: [20, 29], out: 1 }], ['npc', 13, 12, { npc: 'mourner', home: 'mourner' }], ['decor', 18, 12, { d: 'table', on: '#9a8766' }], ['decor', 24, 12, { d: 'bed', on: '#5a3a6b' }], ['decor', 16, 12, { d: 'rug', on: '#4a5a3a' }], ['candle', 21, 12]]
  },
  ihtamsin: {
    n: "Tamsin's Tomb", region: 'yard', at: [2620, 400], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [['entry', 4, 12, { to: 'hmhigh', at: [12, 29], out: 1 }], ['npc', 13, 12, { npc: 'keeper', home: 'keeper' }], ['decor', 18, 12, { d: 'table', on: '#91cde2' }], ['decor', 24, 12, { d: 'bed', on: '#3a5a6b' }], ['decor', 9, 12, { d: 'window' }], ['lamp', 21, 12], ['orb', 16, 12]]
  },
  ihlinnet: {
    n: "Linnet's Tomb", region: 'yard', at: [2652, 400], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [['entry', 4, 12, { to: 'hmhigh', at: [49, 29], out: 1 }], ['npc', 13, 12, { npc: 'surveyor', home: 'surveyor' }], ['decor', 18, 12, { d: 'maps' }], ['decor', 19, 12, { d: 'table' }], ['decor', 24, 12, { d: 'bed', on: '#6b5a3a' }], ['lamp', 9, 12]]
  },
  ihchart: {
    n: "The Chart House", region: 'bay', at: [-550, 7], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [['entry', 4, 12, { to: 'bharbour', at: [50, 29], out: 1 }], ['npc', 13, 12, { npc: 'chartist' }], ['decor', 18, 12, { d: 'maps' }], ['decor', 19, 12, { d: 'table' }], ['decor', 25, 12, { d: 'shelf' }], ['decor', 9, 12, { d: 'window' }], ['lamp', 22, 12]]
  },
  ihwendel: {
    n: "Wendel's Hut", region: 'quarry', at: [490, 118], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [['entry', 4, 12, { to: 'qmouth', at: [10, 12], out: 1 }], ['npc', 14, 12, { npc: 'wendel' }], ['decor', 19, 12, { d: 'barrel' }], ['decor', 24, 12, { d: 'shelf' }], ['lamp', 9, 12], ['decor', 15, 12, { d: 'rug', on: '#6b4a30' }]]
  },
  ihmoll: {
    n: "Moll's Boathouse", region: 'docks', at: [590, 118], size: [30, 17], biome: 'inside', showOnMap: false,
    shape: [],
    things: [['entry', 4, 12, { to: 'dwharf', at: [33, 12], out: 1 }], ['npc', 14, 12, { npc: 'moll' }], ['decor', 19, 12, { d: 'barrel' }], ['decor', 22, 12, { d: 'barrel' }], ['decor', 25, 12, { d: 'shelf' }], ['lamp', 9, 12]]
  },
});
// ---------- phase 4: the Lantern Hollows (162 to 171), the Rootdeep (172 to 182), the Drowned Steeples (272 to 281), the Glasscoral Reef (282 to 291), Fort Brinewall (292 to 301) and the Shellwrack Isles (302 to 310) ----------
Object.assign(ROOMS, {
  hwentry: {
    n: "The Wick Stair", region: 'hollows', act: 2, at: [1770, 28], size: [40, 17], open: 'LR', biome: 'crypt',
    shape: [["E", 14, 0, 4, 2], ["P", 14, 1, 4], ["P", 14, 3, 4], ["P", 14, 5, 4], ["P", 14, 7, 4], ["P", 14, 9, 4], ["P", 14, 11, 4], ["S", 26, 11, 6, 2]],
    things: [["altar", 28, 10, {"id": "hollows"}], ["plaque", 6, 12, {"npc": "hollowsnote"}], ["candle", 22, 12], ["lamp", 4, 12], ["lamp", 36, 12]]
  },
  hwwest: {
    n: "The Taper Hall", region: 'hollows', act: 2, at: [1710, 28], size: [60, 17], open: 'R', biome: 'crypt',
    shape: [["B", 0, 9, 2, 4, "hollowswall"], ["S", 30, 10, 5, 1]],
    things: [["wickling", 20, 12], ["wickling", 44, 12], ["moth", 36, 6], ["cache", 32, 9, {"n": 40, "id": "tapercache"}], ["urn", 8, 12], ["lamp", 14, 12], ["lamp", 50, 12]]
  },
  hwsecret: {
    n: "The Wax Cellar", region: 'hollows', act: 2, at: [1670, 28], size: [40, 17], open: 'R', biome: 'crypt', secret: 1,
    shape: [],
    things: [["chest", 14, 12, {"give": ["key", "hollowsMap"], "id": "hollowsmap"}], ["chest", 24, 12, {"give": ["relic", "wickstub"], "id": "rwickstub"}], ["candle", 30, 12], ["candle", 33, 12], ["lamp", 6, 12]]
  },
  hwmarket: {
    n: "Candle Row", region: 'hollows', act: 2, at: [1810, 28], size: [60, 17], open: 'LR', biome: 'crypt',
    shape: [["E", 40, 13, 4, 4], ["P", 40, 14, 4], ["P", 40, 16, 4]],
    things: [["npc", 20, 12, {"npc": "joss"}], ["decor", 12, 12, {"d": "table"}], ["decor", 28, 12, {"d": "shelf"}], ["candle", 14, 12], ["candle", 26, 12], ["wickling", 52, 12], ["lamp", 6, 12], ["lamp", 34, 12], ["lamp", 56, 12]]
  },
  hwbridge: {
    n: "The Lantern Drop", region: 'hollows', act: 2, at: [1870, 28], size: [70, 17], open: 'LR', biome: 'crypt',
    shape: [["E", 14, 13, 20, 2], ["K", 14, 14, 20], ["E", 40, 13, 21, 2], ["K", 40, 14, 21]],
    things: [["hook", 18, 7], ["hook", 24, 7], ["hook", 29, 7], ["hook", 44, 7], ["hook", 50, 7], ["hook", 56, 7], ["lamp", 5, 12], ["lamp", 37, 12], ["lamp", 65, 12]]
  },
  hwtrial: {
    n: "The Hall of Wicks", region: 'hollows', act: 2, at: [1940, 28], size: [60, 17], open: 'L', biome: 'crypt',
    shape: [["D", 1, 9, 1, 4, "proving"], ["S", 48, 11, 6, 2]],
    things: [["ambush", 30, 12, {"door": "proving", "span": 10, "free": 1, "id": "hollowstrial", "foes": [["wickling", 26, 1], ["wickling", 34], ["moth", 30]]}], ["memory", 50, 10, {"id": "wicks"}], ["chest", 40, 12, {"give": ["relic", "hollowglass"], "id": "rhollowglass"}], ["lamp", 6, 12], ["lamp", 20, 12], ["lamp", 56, 12]]
  },
  hwwell: {
    n: "The Guttered Well", region: 'hollows', act: 2, at: [1750, 45], size: [60, 17], open: 'R', biome: 'crypt',
    shape: [["S", 20, 10, 5, 1]],
    things: [["wickling", 34, 12], ["wisp", 26, 6], ["cache", 22, 9, {"n": 50, "id": "wellcache"}], ["candle", 8, 12], ["candle", 12, 12], ["lamp", 4, 12], ["lamp", 46, 12]]
  },
  hwdeep: {
    n: "The Guttered Halls", region: 'hollows', act: 2, at: [1810, 45], size: [60, 17], open: 'LR', biome: 'crypt',
    shape: [["E", 40, 0, 4, 2], ["P", 40, 1, 4], ["P", 40, 3, 4], ["P", 40, 5, 4], ["P", 40, 7, 4], ["P", 40, 9, 4], ["P", 40, 11, 4], ["S", 14, 10, 6, 1], ['S', 33, 2, 6, 6], ['F', 33, 8, 6], ['E', 35, 13, 2, 2], ['K', 35, 14, 2]],
    things: [["wickling", 22, 12], ["moth", 30, 6], ["wickling", 52, 12], ["lamp", 6, 12], ["lamp", 30, 12], ["lamp", 56, 12]]
  },
  hwrace: {
    n: "The Runner's Gallery", region: 'hollows', act: 2, at: [1870, 45], size: [70, 17], open: 'LR', biome: 'crypt',
    shape: [["S", 14, 11, 3, 2], ["S", 24, 10, 5, 1], ["E", 36, 13, 3, 2], ["K", 36, 14, 3], ["S", 46, 9, 4, 1], ["S", 54, 11, 3, 2]],
    things: [["racestart", 5, 12, {"id": "hollows", "par": 12, "n": "The Runner's Gallery"}], ["racegoal", 65, 12, {"id": "hollows"}], ["plaque", 9, 12, {"npc": "racenote"}], ["lamp", 20, 12], ["lamp", 42, 12], ["lamp", 60, 12]]
  },
  hwvault: {
    n: "The Candle Vault", region: 'hollows', act: 2, at: [1940, 45], size: [40, 17], open: 'L', biome: 'crypt',
    shape: [],
    things: [["wickling", 22, 12], ["cache", 32, 12, {"n": 60, "id": "vaultcache2"}], ["candle", 14, 12], ["candle", 18, 12], ["candle", 26, 12], ["lamp", 6, 12], ["lamp", 36, 12]]
  },
  rdshaft: {
    n: "The Root Shaft", region: 'rootdeep', act: 2, at: [420, 124], size: [30, 33], open: 'R', biome: 'grove',
    shape: [["E", 14, 0, 4, 2], ["P", 14, 1, 4], ["P", 14, 3, 4], ["P", 14, 5, 4], ["P", 14, 7, 4], ["P", 14, 9, 4], ["P", 14, 11, 4], ["P", 14, 13, 4], ["P", 14, 15, 4], ["P", 14, 17, 4], ["P", 14, 19, 4], ["P", 14, 21, 4], ["P", 14, 23, 4], ["P", 14, 25, 4], ["P", 14, 27, 4]],
    things: [["plaque", 22, 28, {"npc": "rootnote"}], ["lamp", 6, 28]]
  },
  rdgate: {
    n: "The Root Gate", region: 'rootdeep', act: 2, at: [450, 140], size: [50, 17], open: 'LR', biome: 'grove',
    shape: [["S", 30, 11, 6, 2]],
    things: [["altar", 32, 10, {"id": "rootdeep"}], ["npc", 18, 12, {"npc": "burl"}], ["decor", 10, 12, {"d": "barrel"}], ["lamp", 4, 12], ["lamp", 26, 12], ["lamp", 44, 12]]
  },
  rdhall: {
    n: "The Hall of Roots", region: 'rootdeep', act: 2, at: [500, 140], size: [70, 17], open: 'LR', biome: 'grove',
    shape: [["E", 20, 13, 4, 4], ["P", 20, 14, 4], ["P", 20, 16, 4], ["S", 40, 10, 6, 1], ['E', 12, 13, 4, 2], ['K', 12, 14, 4]],
    things: [["burrower", 34, 12], ["burrower", 58, 12], ["sporeling", 48, 12], ["cache", 42, 9, {"n": 50, "id": "rootcache"}], ["lamp", 6, 12], ["lamp", 30, 12], ["lamp", 64, 12]]
  },
  rdtrial: {
    n: "The Gnawed Hollow", region: 'rootdeep', act: 2, at: [570, 140], size: [60, 17], open: 'LR', biome: 'grove',
    shape: [["D", 1, 9, 1, 4, "proving"], ["D", 58, 9, 1, 4, "proving"]],
    things: [["ambush", 30, 12, {"door": "proving", "span": 10, "free": 1, "id": "roottrial", "foes": [["burrower", 26, 1], ["burrower", 36], ["snapper", 30]]}], ["lamp", 6, 12], ["lamp", 30, 12], ["lamp", 54, 12]]
  },
  rdeast: {
    n: "The Taproot Stair", region: 'rootdeep', act: 2, at: [630, 140], size: [60, 17], open: 'L', biome: 'grove',
    shape: [["S", 44, 11, 8, 2]],
    things: [["burrower", 26, 12], ["memory", 46, 10, {"id": "roots"}], ["chest", 50, 10, {"give": ["relic", "taproot"], "id": "rtaproot"}], ["lamp", 6, 12], ["lamp", 36, 12]]
  },
  rdwest: {
    n: "The Old Bone", region: 'rootdeep', act: 2, at: [400, 157], size: [80, 17], open: 'LR', biome: 'grove',
    shape: [["B", 0, 9, 2, 4, "rootwall"], ["S", 30, 10, 8, 1], ['S', 46, 2, 6, 6], ['F', 46, 8, 6], ['E', 48, 13, 2, 2], ['K', 48, 14, 2], ['E', 54, 13, 4, 2], ['K', 54, 14, 4]],
    things: [["burrower", 22, 12], ["burrower", 60, 12], ["crawler", 44, 12], ["cache", 33, 9, {"n": 50, "id": "oldbonecache"}], ["lamp", 8, 12], ["lamp", 40, 12], ["lamp", 74, 12]]
  },
  rdsecret: {
    n: "The Rootwarden's Store", region: 'rootdeep', act: 2, at: [360, 157], size: [40, 17], open: 'R', biome: 'grove', secret: 1,
    shape: [["H", 0, 9, 2, 4, "motherwall"]],
    things: [["truebell", 4, 12, {"wall": "motherwall"}], ["chest", 14, 12, {"give": ["key", "rootdeepMap"], "id": "rootdeepmap"}], ["chest", 24, 12, {"give": ["relic", "rootring"], "id": "rrootring"}], ["decor", 32, 12, {"d": "barrel"}], ["lamp", 6, 12]]
  },
  rdlow: {
    n: "The Grub Tunnels", region: 'rootdeep', act: 2, at: [480, 157], size: [80, 17], open: 'LR', biome: 'grove',
    shape: [["E", 40, 0, 4, 2], ["P", 40, 1, 4], ["P", 40, 3, 4], ["P", 40, 5, 4], ["P", 40, 7, 4], ["P", 40, 9, 4], ["P", 40, 11, 4], ["E", 20, 13, 4, 4], ["P", 20, 14, 4], ["P", 20, 16, 4], ["S", 56, 10, 6, 1]],
    things: [["burrower", 30, 12], ["burrower", 66, 12], ["sporeling", 52, 12], ["lamp", 10, 12], ["lamp", 34, 12], ["lamp", 74, 12]]
  },
  rdrace: {
    n: "The Root Run", region: 'rootdeep', act: 2, at: [560, 157], size: [70, 17], open: 'LR', biome: 'grove',
    shape: [["S", 14, 11, 3, 2], ["S", 24, 10, 5, 1], ["E", 36, 13, 3, 2], ["K", 36, 14, 3], ["S", 46, 9, 4, 1], ["S", 54, 11, 3, 2]],
    things: [["racestart", 5, 12, {"id": "rootdeep", "par": 12, "n": "The Root Run"}], ["racegoal", 65, 12, {"id": "rootdeep"}], ["plaque", 9, 12, {"npc": "racenote"}], ["lamp", 20, 12], ["lamp", 42, 12], ["lamp", 60, 12]]
  },
  rdtap: {
    n: "The Taproot", region: 'rootdeep', act: 2, at: [630, 157], size: [50, 17], open: 'L', biome: 'grove',
    shape: [["S", 30, 10, 6, 1]],
    things: [["burrower", 22, 12], ["cache", 32, 9, {"n": 60, "id": "tapcache"}], ["chest", 42, 12, {"give": ["relic", "grubsilk"], "id": "rgrubsilk"}], ["lamp", 6, 12], ["lamp", 46, 12]]
  },
  rdpool: {
    n: "The Sap Pool", region: 'rootdeep', act: 2, at: [480, 174], size: [60, 24], biome: 'grove',
    shape: [["E", 20, 0, 4, 2], ["W", 2, 0, 56, 20, "deep"]],
    things: [["eel", 30, 14], ["eel", 44, 12], ["cache", 50, 19, {"n": 70, "id": "sapcache"}], ["lamp", 6, 19]]
  },
  stdive: {
    n: "The Sunken Nave", region: 'steeples', act: 2, at: [-660, 75], size: [40, 34], open: 'R', biome: 'sea',
    shape: [["E", 16, 0, 6, 2], ["W", 2, 0, 38, 30, "deep"]],
    things: [["bellfish", 20, 14], ["bellfish", 28, 24], ["lamp", 8, 29]]
  },
  stnave: {
    n: "The Bell Aisle", region: 'steeples', act: 2, at: [-620, 92], size: [70, 17], open: 'LR', biome: 'sea',
    shape: [["W", 0, 9, 70, 4]],
    things: [["bellfish", 24, 10], ["bellfish", 48, 10], ["dockhand", 60, 12], ["lamp", 6, 12], ["lamp", 36, 12], ["lamp", 64, 12]]
  },
  stloft: {
    n: "The Dry Loft", region: 'steeples', act: 2, at: [-550, 92], size: [50, 17], open: 'LR', biome: 'sea',
    shape: [["S", 6, 11, 6, 2]],
    things: [["altar", 8, 10, {"id": "steeples"}], ["npc", 30, 12, {"npc": "maren"}], ["plaque", 20, 12, {"npc": "steeplenote"}], ["decor", 40, 12, {"d": "shelf"}], ["lamp", 4, 12], ["lamp", 26, 12], ["lamp", 44, 12]]
  },
  sttrial: {
    n: "The Drowned Choir", region: 'steeples', act: 2, at: [-500, 92], size: [60, 17], open: 'LR', biome: 'sea',
    shape: [["D", 1, 9, 1, 4, "proving"], ["D", 58, 9, 1, 4, "proving"]],
    things: [["ambush", 30, 12, {"door": "proving", "span": 10, "free": 1, "id": "steepletrial", "foes": [["bellfish", 26, 1], ["bellfish", 34], ["dockhand", 30]]}], ["lamp", 6, 12], ["lamp", 30, 12], ["lamp", 54, 12]]
  },
  steast: {
    n: "The Bellwater Walk", region: 'steeples', act: 2, at: [-440, 92], size: [70, 17], open: 'L', biome: 'sea',
    shape: [["E", 50, 13, 4, 4], ["P", 50, 14, 4], ["P", 50, 16, 4], ["S", 24, 10, 6, 1]],
    things: [["bellfish", 30, 8], ["dockhand", 40, 12], ["cache", 26, 9, {"n": 50, "id": "bellcache"}], ["lamp", 6, 12], ["lamp", 36, 12], ["lamp", 64, 12]]
  },
  stlow: {
    n: "The Undercroft Pools", region: 'steeples', act: 2, at: [-450, 109], size: [80, 17], open: 'LR', biome: 'sea',
    shape: [['S', 38, 11, 2, 2], ['S', 54, 11, 2, 2], ["E", 60, 0, 4, 2], ["P", 60, 1, 4], ["P", 60, 3, 4], ["P", 60, 5, 4], ["P", 60, 7, 4], ["P", 60, 9, 4], ["P", 60, 11, 4], ["E", 30, 13, 4, 4], ["P", 30, 14, 4], ["P", 30, 16, 4], ["E", 40, 13, 14, 2], ["W", 40, 11, 14, 4], ['S', 11, 2, 6, 6], ['F', 11, 8, 6], ['E', 13, 13, 2, 2], ['K', 13, 14, 2]],
    things: [["bellfish", 46, 12], ["dockhand", 20, 12], ["dockhand", 70, 12], ["lamp", 8, 12], ["lamp", 36, 12], ["lamp", 74, 12]]
  },
  strace: {
    n: "The Steeple Run", region: 'steeples', act: 2, at: [-530, 109], size: [80, 17], open: 'R', biome: 'sea',
    shape: [["S", 14, 11, 3, 2], ["S", 24, 10, 5, 1], ["E", 36, 13, 3, 2], ["K", 36, 14, 3], ["S", 46, 9, 4, 1], ["S", 64, 11, 3, 2], ["B", 0, 9, 2, 4, "steeplewall"]],
    things: [["racestart", 5, 12, {"id": "steeples", "par": 14, "n": "The Steeple Run"}], ["racegoal", 75, 12, {"id": "steeples"}], ["plaque", 9, 12, {"npc": "racenote"}], ["lamp", 20, 12], ["lamp", 42, 12], ["lamp", 70, 12]]
  },
  stsecret: {
    n: "The Bellmaker's Cupboard", region: 'steeples', act: 2, at: [-570, 109], size: [40, 17], open: 'R', biome: 'sea', secret: 1,
    shape: [],
    things: [["chest", 20, 12, {"give": ["relic", "drownedbell"], "id": "rdrownedbell"}], ["candle", 28, 12], ["decor", 12, 12, {"d": "anvil"}], ["lamp", 6, 12]]
  },
  stbell: {
    n: "The Bell Pit", region: 'steeples', act: 2, at: [-370, 109], size: [30, 17], open: 'L', biome: 'sea',
    shape: [],
    things: [["chest", 20, 12, {"give": ["relic", "weathervane"], "id": "rweathervane"}], ["lamp", 8, 12]]
  },
  stcrypt: {
    n: "The Flooded Crypt", region: 'steeples', act: 2, at: [-450, 126], size: [60, 24], biome: 'sea',
    shape: [["E", 30, 0, 4, 2], ["W", 2, 0, 56, 20, "deep"], ["S", 40, 16, 10, 1]],
    things: [["bellfish", 22, 14], ["memory", 44, 15, {"id": "steeples"}], ["chest", 12, 19, {"give": ["relic", "tidemark"], "id": "rtidemark"}], ["lamp", 50, 19]]
  },
  rfmouth: {
    n: "The Reef Mouth", region: 'reef', act: 2, at: [-770, 51], size: [60, 17], open: 'LR', biome: 'bay',
    shape: [["S", 6, 11, 6, 2]],
    things: [["altar", 8, 10, {"id": "reef"}], ["npc", 30, 12, {"npc": "corra"}], ["plaque", 44, 12, {"npc": "reefnote"}], ["decor", 22, 12, {"d": "table"}], ["lamp", 4, 12], ["lamp", 36, 12], ["lamp", 54, 12]]
  },
  rfgarden: {
    n: "The Glass Gardens", region: 'reef', act: 2, at: [-840, 51], size: [70, 17], open: 'LR', biome: 'bay',
    shape: [['S', 42, 9, 2, 4], ['S', 40, 11, 2, 2], ['S', 64, 9, 2, 4], ['S', 66, 11, 2, 2], ["E", 30, 13, 4, 4], ["P", 30, 14, 4], ["P", 30, 16, 4], ["W", 44, 9, 20, 4]],
    things: [["glassjelly", 20, 8], ["glassjelly", 52, 8], ["crab", 58, 12], ["lamp", 6, 12], ["lamp", 38, 12], ["lamp", 66, 10]]
  },
  rftrial: {
    n: "The Shimmering Hall", region: 'reef', act: 2, at: [-900, 51], size: [60, 17], open: 'LR', biome: 'bay',
    shape: [["D", 1, 9, 1, 4, "proving"], ["D", 58, 9, 1, 4, "proving"]],
    things: [["ambush", 30, 12, {"door": "proving", "span": 10, "free": 1, "id": "reeftrial", "foes": [["glassjelly", 26, 1], ["glassjelly", 34], ["crab", 30]]}], ["lamp", 6, 12], ["lamp", 30, 12], ["lamp", 54, 12]]
  },
  rfwest: {
    n: "The Coral Steps", region: 'reef', act: 2, at: [-960, 51], size: [60, 17], open: 'LR', biome: 'bay',
    shape: [["S", 20, 10, 6, 1], ["S", 28, 8, 6, 1], ['E', 37, 13, 2, 2], ['K', 37, 14, 2], ['E', 41, 13, 2, 2], ['K', 41, 14, 2]],
    things: [["glassjelly", 44, 6], ["crab", 48, 12], ["cache", 30, 7, {"n": 50, "id": "coralcache"}], ["lamp", 6, 12], ["lamp", 30, 12], ["lamp", 54, 12]]
  },
  rfclimb: {
    n: "The Coral Chimney", region: 'reef', act: 2, at: [-1000, 30], size: [40, 38], open: 'R', biome: 'bay',
    shape: [["E", 18, 0, 4, 2], ["P", 18, 1, 4], ["P", 18, 3, 4], ["P", 18, 5, 4], ["P", 18, 7, 4], ["P", 18, 9, 4], ["P", 18, 11, 4], ["P", 18, 13, 4], ["P", 18, 15, 4], ["P", 18, 17, 4], ["P", 18, 19, 4], ["P", 18, 21, 4], ["P", 18, 23, 4], ["P", 18, 25, 4], ["P", 18, 27, 4], ["P", 18, 29, 4], ["P", 18, 31, 4], ["P", 18, 33, 4], ["B", 0, 30, 2, 4, "reefwall"]],
    things: [["glassjelly", 10, 20], ["plaque", 30, 33, {"npc": "reefnote"}], ["lamp", 8, 33]]
  },
  rfsecret: {
    n: "The Glassblower's Kiln", region: 'reef', act: 2, at: [-1040, 51], size: [40, 17], open: 'R', biome: 'bay', secret: 1,
    shape: [],
    things: [["chest", 20, 12, {"give": ["relic", "glasspearl"], "id": "rglasspearl"}], ["decor", 12, 12, {"d": "forge"}], ["lamp", 6, 12], ["lamp", 30, 12]]
  },
  rfdeep: {
    n: "The Drowned Garden", region: 'reef', act: 2, at: [-840, 68], size: [70, 17], open: 'LR', biome: 'bay',
    shape: [["E", 30, 0, 4, 2], ["P", 30, 1, 4], ["P", 30, 3, 4], ["P", 30, 5, 4], ["P", 30, 7, 4], ["P", 30, 9, 4], ["P", 30, 11, 4], ["W", 0, 2, 70, 11, "deep"], ["E", 44, 13, 4, 4], ["W", 44, 13, 4, 4, "deep"], ["D", 44, 15, 4, 1, "act3deep"]],
    things: [["glassjelly", 20, 8], ["glassjelly", 50, 8], ["eel", 36, 10], ["lamp", 6, 12], ["lamp", 64, 12]]
  },
  rfrace: {
    n: "The Current Run", region: 'reef', act: 2, at: [-910, 68], size: [70, 17], open: 'LR', biome: 'bay',
    shape: [["S", 14, 11, 3, 2], ["S", 24, 10, 5, 1], ["E", 36, 13, 3, 2], ["K", 36, 14, 3], ["S", 46, 9, 4, 1], ["S", 54, 11, 3, 2]],
    things: [["racestart", 5, 12, {"id": "reef", "par": 12, "n": "The Current Run"}], ["racegoal", 65, 12, {"id": "reef"}], ["plaque", 9, 12, {"npc": "racenote"}], ["lamp", 20, 12], ["lamp", 42, 12], ["lamp", 60, 12]]
  },
  rfshelf: {
    n: "The Pearl Shelf", region: 'reef', act: 2, at: [-980, 68], size: [70, 17], open: 'R', biome: 'bay',
    shape: [["S", 10, 11, 8, 2]],
    things: [["memory", 13, 10, {"id": "reef"}], ["chest", 30, 12, {"give": ["relic", "coralknife"], "id": "rcoralknife"}], ["crab", 46, 12], ["lamp", 6, 12], ["lamp", 40, 12], ["lamp", 64, 12]]
  },
  rfvault: {
    n: "The Light Vault", region: 'reef', act: 2, at: [-770, 68], size: [50, 17], open: 'L', biome: 'bay',
    shape: [],
    things: [["glassjelly", 26, 8], ["chest", 40, 12, {"give": ["relic", "brightscale"], "id": "rbrightscale"}], ["cache", 18, 12, {"n": 60, "id": "lightcache"}], ["lamp", 8, 12], ["lamp", 32, 12]]
  },
  bwgate: {
    n: "The Landward Gate", region: 'brine', act: 2, at: [-1010, 13], size: [60, 17], open: 'LR', biome: 'docks',
    shape: [["E", 28, 13, 4, 4], ["P", 28, 14, 4], ["P", 28, 16, 4], ["S", 6, 11, 6, 2]],
    things: [["altar", 8, 10, {"id": "brine"}], ["plaque", 20, 12, {"npc": "fortnote"}], ["brineguard", 44, 12], ["lamp", 4, 12], ["lamp", 40, 12], ["lamp", 54, 12]]
  },
  bwyard: {
    n: "The Parade Ground", region: 'brine', act: 2, at: [-950, 13], size: [70, 17], open: 'LR', biome: 'docks',
    shape: [["E", 64, 0, 4, 2], ["P", 64, 1, 4], ["P", 64, 3, 4], ["P", 64, 5, 4], ["P", 64, 7, 4], ["P", 64, 9, 4], ["P", 64, 11, 4], ["S", 20, 10, 6, 1], ['S', 37, 2, 6, 6], ['F', 37, 8, 6], ['E', 39, 13, 2, 2], ['K', 39, 14, 2], ['E', 47, 13, 4, 2], ['K', 47, 14, 4]],
    things: [["brineguard", 30, 12], ["brineguard", 56, 12], ["dockhand", 14, 12], ["cache", 22, 9, {"n": 50, "id": "paradecache"}], ["lamp", 6, 12], ["lamp", 34, 12], ["lamp", 64, 12]]
  },
  bwtrial: {
    n: "The Breach", region: 'brine', act: 2, at: [-880, 13], size: [60, 17], open: 'LR', biome: 'docks',
    shape: [["D", 1, 9, 1, 4, "proving"], ["D", 58, 9, 1, 4, "proving"]],
    things: [["ambush", 30, 12, {"door": "proving", "span": 10, "free": 1, "id": "fortrial", "foes": [["brineguard", 26, 1], ["brineguard", 34], ["dockhand", 30]]}], ["lamp", 6, 12], ["lamp", 30, 12], ["lamp", 54, 12]]
  },
  bwkeep: {
    n: "The Captain's Hall", region: 'brine', act: 2, at: [-820, 13], size: [60, 17], open: 'LR', biome: 'docks',
    shape: [],
    things: [["npc", 30, 12, {"npc": "hask"}], ["decor", 20, 12, {"d": "table"}], ["decor", 40, 12, {"d": "maps"}], ["decor", 46, 12, {"d": "barrel"}], ["lamp", 6, 12], ["lamp", 26, 12], ["lamp", 54, 12]]
  },
  bwcell: {
    n: "The Brig", region: 'brine', act: 2, at: [-760, 13], size: [50, 17], open: 'L', biome: 'docks',
    shape: [],
    things: [["brineguard", 24, 12], ["chest", 40, 12, {"give": ["relic", "brinemedal"], "id": "rbrinemedal"}], ["lamp", 6, 12], ["lamp", 32, 12]]
  },
  bwwest: {
    n: "The Sea Gate", region: 'brine', act: 2, at: [-1080, 13], size: [70, 17], open: 'LR', biome: 'docks',
    shape: [["S", 30, 10, 6, 1]],
    things: [["brineguard", 24, 12], ["dockhand", 50, 12], ["plaque", 62, 12, {"npc": "islenote"}], ["lamp", 6, 12], ["lamp", 40, 12], ["lamp", 66, 12]]
  },
  bwwall: {
    n: "The Battlements", region: 'brine', act: 2, at: [-950, -4], size: [70, 17], open: 'R', biome: 'docks',
    shape: [["E", 14, 13, 20, 2], ["K", 14, 14, 20], ["E", 40, 13, 21, 2], ["K", 40, 14, 21], ["E", 64, 13, 4, 4], ["P", 64, 14, 4], ["P", 64, 16, 4], ["B", 0, 9, 2, 4, "fortwall"]],
    things: [["hook", 18, 7], ["hook", 24, 7], ["hook", 29, 7], ["hook", 44, 7], ["hook", 50, 7], ["hook", 56, 7], ["lamp", 5, 12], ["lamp", 37, 12]]
  },
  bwrace: {
    n: "The Rampart Run", region: 'brine', act: 2, at: [-880, -4], size: [70, 17], open: 'LR', biome: 'docks',
    shape: [["S", 14, 11, 3, 2], ["S", 24, 10, 5, 1], ["E", 36, 13, 3, 2], ["K", 36, 14, 3], ["S", 46, 9, 4, 1], ["S", 54, 11, 3, 2]],
    things: [["racestart", 5, 12, {"id": "brine", "par": 12, "n": "The Rampart Run"}], ["racegoal", 65, 12, {"id": "brine"}], ["plaque", 9, 12, {"npc": "racenote"}], ["lamp", 20, 12], ["lamp", 42, 12], ["lamp", 60, 12]]
  },
  bwtower: {
    n: "The Signal Tower", region: 'brine', act: 2, at: [-810, -4], size: [60, 17], open: 'L', biome: 'docks',
    shape: [["S", 40, 11, 8, 2]],
    things: [["memory", 43, 10, {"id": "fort"}], ["chest", 30, 12, {"give": ["relic", "gunnerscord"], "id": "rgunnerscord"}], ["brineguard", 20, 12], ["lamp", 6, 12], ["lamp", 54, 12]]
  },
  bwsecret: {
    n: "The Powder Room", region: 'brine', act: 2, at: [-1020, -4], size: [70, 17], open: 'R', biome: 'docks', secret: 1,
    shape: [],
    things: [["chest", 36, 12, {"give": ["relic", "tideglass"], "id": "rtideglass"}], ["decor", 20, 12, {"d": "barrel"}], ["decor", 24, 12, {"d": "barrel"}], ["decor", 48, 12, {"d": "barrel"}], ["cache", 58, 12, {"n": 70, "id": "powdercache"}], ["lamp", 8, 12], ["lamp", 64, 12]]
  },
  skshore: {
    n: "The Wrack Shore", region: 'shellwrack', act: 2, at: [-1150, 13], size: [70, 17], open: 'LR', biome: 'bay',
    shape: [["E", 40, 13, 4, 4], ["P", 40, 14, 4], ["P", 40, 16, 4], ["S", 50, 11, 6, 2]],
    things: [["altar", 52, 10, {"id": "shellwrack"}], ["npc", 24, 12, {"npc": "wren"}], ["decor", 14, 12, {"d": "barrel"}], ["lamp", 6, 12], ["lamp", 32, 12], ["lamp", 64, 12]]
  },
  skgap: {
    n: "The Narrows", region: 'shellwrack', act: 2, at: [-1230, 13], size: [80, 17], open: 'LR', biome: 'bay',
    shape: [["E", 14, 13, 20, 2], ["K", 14, 14, 20], ["E", 42, 13, 22, 2], ["K", 42, 14, 22]],
    things: [["hook", 18, 7], ["hook", 24, 7], ["hook", 29, 7], ["hook", 46, 7], ["hook", 53, 7], ["hook", 59, 7], ["hermit", 70, 12], ["lamp", 5, 12], ["lamp", 38, 12], ["lamp", 74, 12]]
  },
  skrock: {
    n: "The Fire Rock", region: 'shellwrack', act: 2, at: [-1290, -4], size: [60, 34], open: 'LR', biome: 'bay',
    shape: [["U", 28, 6, 4, 24], ["S", 34, 8, 20, 1], ["S", 6, 22, 8, 1]],
    things: [["hermit", 16, 29], ["chest", 46, 7, {"give": ["relic", "spiralshell"], "id": "rspiralshell"}], ["memory", 52, 7, {"id": "isles"}], ["cache", 9, 21, {"n": 60, "id": "rockcache"}], ["lamp", 4, 29], ["lamp", 40, 29]]
  },
  skwest: {
    n: "The Bone Reef", region: 'shellwrack', act: 2, at: [-1370, 13], size: [80, 17], open: 'LR', biome: 'bay',
    shape: [["S", 30, 10, 8, 1], ['E', 44, 13, 2, 2], ['K', 44, 14, 2], ['E', 48, 13, 2, 2], ['K', 48, 14, 2], ['E', 53, 13, 4, 2], ['K', 53, 14, 4]],
    things: [["hermit", 22, 12], ["hermit", 60, 12], ["glassjelly", 44, 6], ["cache", 33, 9, {"n": 60, "id": "bonereefcache"}], ["lamp", 8, 12], ["lamp", 40, 12], ["lamp", 74, 12]]
  },
  sktrial: {
    n: "The Shell Ring", region: 'shellwrack', act: 2, at: [-1450, 13], size: [80, 17], open: 'R', biome: 'bay',
    shape: [["D", 78, 9, 1, 4, "proving"], ["S", 6, 11, 8, 2]],
    things: [["ambush", 40, 12, {"door": "proving", "span": 10, "free": 1, "id": "isletrial", "foes": [["hermit", 36, 1], ["hermit", 46], ["glassjelly", 40]]}], ["chest", 10, 10, {"give": ["relic", "wrackcharm"], "id": "rwrackcharm"}], ["lamp", 20, 12], ["lamp", 60, 12], ["lamp", 74, 12]]
  },
  sklow: {
    n: "The Tide Caves", region: 'shellwrack', act: 2, at: [-1150, 30], size: [70, 17], open: 'L', biome: 'bay',
    shape: [['S', 8, 9, 2, 4], ['S', 6, 11, 2, 2], ['S', 30, 9, 2, 4], ['S', 32, 11, 2, 2], ["E", 40, 0, 4, 2], ["P", 40, 1, 4], ["P", 40, 3, 4], ["P", 40, 5, 4], ["P", 40, 7, 4], ["P", 40, 9, 4], ["P", 40, 11, 4], ["W", 10, 9, 20, 4]],
    things: [["hermit", 36, 12], ["bellfish", 18, 10], ["cache", 60, 12, {"n": 50, "id": "tidecache"}], ["lamp", 4, 12], ["lamp", 50, 12]]
  },
  skcave: {
    n: "The Hermit Holes", region: 'shellwrack', act: 2, at: [-1230, 30], size: [80, 17], open: 'LR', biome: 'bay',
    shape: [["S", 36, 10, 6, 1]],
    things: [["hermit", 20, 12], ["hermit", 60, 12], ["crab", 44, 12], ["lamp", 8, 12], ["lamp", 40, 12], ["lamp", 74, 12]]
  },
  skrace: {
    n: "The Wrecker's Run", region: 'shellwrack', act: 2, at: [-1310, 30], size: [80, 17], open: 'R', biome: 'bay',
    shape: [["S", 14, 11, 3, 2], ["S", 24, 10, 5, 1], ["E", 36, 13, 3, 2], ["K", 36, 14, 3], ["S", 46, 9, 4, 1], ["S", 64, 11, 3, 2], ["B", 0, 9, 2, 4, "wrackwall"]],
    things: [["racestart", 5, 12, {"id": "shellwrack", "par": 14, "n": "The Wrecker's Run"}], ["racegoal", 75, 12, {"id": "shellwrack"}], ["plaque", 9, 12, {"npc": "racenote"}], ["lamp", 20, 12], ["lamp", 42, 12], ["lamp", 70, 12]]
  },
  sksecret: {
    n: "Old Wren's Hoard", region: 'shellwrack', act: 2, at: [-1350, 30], size: [40, 17], open: 'R', biome: 'bay', secret: 1,
    shape: [],
    things: [["cache", 14, 12, {"n": 120, "id": "hoardcache"}], ["decor", 22, 12, {"d": "barrel"}], ["decor", 28, 12, {"d": "shelf"}], ["lamp", 6, 12], ["lamp", 34, 12]]
  }
});
// ---------- phase 5: the Inkwell Galleries (240 to 250), the Summit Crown (251 to 260), the Undertow (311 to 320), and the rooms of the hidden bosses ----------
Object.assign(ROOMS, {
  ikentry: {
    n: "The Reading Room", region: 'inkwell', act: 2, at: [1840, -492], size: [40, 17], open: 'LR', biome: 'citadel',
    shape: [["E", 20, 13, 4, 4], ["P", 20, 14, 4], ["P", 20, 16, 4], ["S", 28, 11, 6, 2]],
    things: [["altar", 30, 10, {"id": "inkwell"}], ["plaque", 6, 12, {"npc": "inknote"}], ["decor", 12, 12, {"d": "shelf"}], ["candle", 36, 12], ["lamp", 16, 12]]
  },
  ikwest: {
    n: "The Long Stacks", region: 'inkwell', act: 2, at: [1780, -492], size: [60, 17], open: 'R', biome: 'citadel',
    shape: [["B", 0, 9, 2, 4, "inkwall"], ["S", 30, 10, 6, 1]],
    things: [["inkblot", 20, 8], ["scrivener", 44, 8], ["decor", 10, 12, {"d": "shelf"}], ["decor", 52, 12, {"d": "shelf"}], ["cache", 32, 9, {"n": 50, "id": "stackcache"}], ["lamp", 6, 12], ["lamp", 26, 12], ["lamp", 56, 12]]
  },
  iksecret: {
    n: "The Restricted Shelf", region: 'inkwell', act: 2, at: [1740, -492], size: [40, 17], open: 'R', biome: 'citadel', secret: 1,
    shape: [],
    things: [["chest", 14, 12, {"give": ["key", "inkMap"], "id": "inkmap"}], ["chest", 24, 12, {"give": ["relic", "quillpen"], "id": "rquillpen"}], ["decor", 32, 12, {"d": "shelf"}], ["lamp", 6, 12]]
  },
  ikeast: {
    n: "The Index", region: 'inkwell', act: 2, at: [1880, -492], size: [60, 17], open: 'LR', biome: 'citadel',
    shape: [["E", 40, 0, 4, 2], ["P", 40, 1, 4], ["P", 40, 3, 4], ["P", 40, 5, 4], ["P", 40, 7, 4], ["P", 40, 9, 4], ["P", 40, 11, 4], ['S', 45, 2, 6, 6], ['F', 45, 8, 6], ['E', 47, 13, 2, 2], ['K', 47, 14, 2]],
    things: [["npc", 12, 12, {"npc": "odo"}], ["decor", 20, 12, {"d": "table"}], ["inkblot", 30, 8], ["scrivener", 52, 8], ["lamp", 6, 12], ["lamp", 26, 12], ["lamp", 56, 12]]
  },
  iktrial: {
    n: "The Copying Hall", region: 'inkwell', act: 2, at: [1940, -492], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [["D", 1, 9, 1, 4, "proving"], ["D", 68, 9, 1, 4, "proving"]],
    things: [["ambush", 35, 12, {"door": "proving", "span": 10, "free": 1, "id": "inktrial", "foes": [["scrivener", 32, 1], ["inkblot", 40], ["cantor", 36]]}], ["lamp", 6, 12], ["lamp", 35, 12], ["lamp", 64, 12]]
  },
  ikbind: {
    n: "The Bindery", region: 'inkwell', act: 2, at: [2010, -492], size: [50, 17], open: 'L', biome: 'citadel',
    shape: [["S", 30, 10, 6, 1]],
    things: [["chest", 42, 12, {"give": ["relic", "blotter"], "id": "rblotter"}], ["cache", 32, 9, {"n": 60, "id": "bindcache"}], ["inkblot", 20, 8], ["decor", 12, 12, {"d": "table"}], ["lamp", 6, 12], ["lamp", 46, 12]]
  },
  ikupper: {
    n: "The Gallery of Faces", region: 'inkwell', act: 2, at: [1880, -509], size: [60, 17], open: 'R', biome: 'citadel',
    shape: [["E", 40, 13, 4, 4], ["P", 40, 14, 4], ["P", 40, 16, 4], ["E", 10, 0, 4, 2], ["P", 10, 1, 4], ["P", 10, 3, 4], ["P", 10, 5, 4], ["P", 10, 7, 4], ["P", 10, 9, 4], ["P", 10, 11, 4], ["H", 0, 9, 2, 4, "pagewall"]],
    things: [["truebell", 4, 12, {"wall": "pagewall"}], ["inkblot", 28, 8], ["scrivener", 50, 8], ["lamp", 20, 12], ["lamp", 34, 12], ["lamp", 56, 12]]
  },
  ikshrine: {
    n: "The Bell Alcove", region: 'inkwell', act: 2, at: [1940, -509], size: [50, 17], open: 'L', biome: 'citadel',
    shape: [["S", 28, 11, 8, 2]],
    things: [["shrine", 32, 10, {"skill": "truesight"}], ["scrivener", 18, 8], ["lamp", 6, 12], ["lamp", 44, 12]]
  },
  ikpage: {
    n: "Your Page", region: 'inkwell', act: 2, at: [1820, -509], size: [60, 17], open: 'LR', biome: 'citadel',
    shape: [],
    things: [["yourpage", 30, 12], ["candle", 24, 12], ["candle", 36, 12], ["lamp", 6, 12], ["lamp", 54, 12]]
  },
  ikarchive: {
    n: "The Margin Run", region: 'inkwell', act: 2, at: [1750, -509], size: [70, 17], open: 'R', biome: 'citadel',
    shape: [["S", 14, 11, 3, 2], ["S", 24, 10, 5, 1], ["E", 36, 13, 3, 2], ["K", 36, 14, 3], ["S", 46, 9, 4, 1], ["S", 54, 11, 3, 2]],
    things: [["racestart", 5, 12, {"id": "inkwell", "par": 12, "n": "The Margin Run"}], ["racegoal", 65, 12, {"id": "inkwell"}], ["plaque", 9, 12, {"npc": "racenote"}], ["lamp", 20, 12], ["lamp", 42, 12], ["lamp", 60, 12]]
  },
  iklift: {
    n: "The Last Lift", region: 'inkwell', act: 2, at: [1880, -560], size: [30, 51], biome: 'citadel',
    shape: [["E", 10, 47, 4, 4], ["P", 10, 48, 4], ["P", 10, 50, 4], ["E", 10, 0, 4, 2], ["D", 10, 0, 4, 1, "act3summit"], ["P", 10, 1, 4], ["P", 10, 3, 4], ["P", 10, 5, 4]],
    things: [["mover", 16, 46, {"w": 4, "up": 40, "sp": 70}], ["scrivener", 22, 24], ["lamp", 24, 46]]
  },
  smlift: {
    n: "The Last Landing", region: 'crown', act: 3, at: [1870, -577], size: [40, 17], open: 'LR', biome: 'citadel',
    shape: [["E", 20, 13, 4, 4], ["P", 20, 14, 4], ["P", 20, 16, 4], ["S", 30, 11, 6, 2]],
    things: [["altar", 32, 10, {"id": "crown"}], ["npc", 8, 12, {"npc": "kioskS"}], ["plaque", 14, 12, {"npc": "summitnote"}], ["lamp", 4, 12], ["lamp", 26, 12]]
  },
  smwest: {
    n: "The Gilded Walk", region: 'crown', act: 3, at: [1800, -577], size: [70, 17], open: 'R', biome: 'citadel',
    shape: [["E", 50, 0, 4, 2], ["P", 50, 1, 4], ["P", 50, 3, 4], ["P", 50, 5, 4], ["P", 50, 7, 4], ["P", 50, 9, 4], ["P", 50, 11, 4], ["B", 0, 9, 2, 4, "summitwall"]],
    things: [["aureate", 24, 12], ["bellwraith", 38, 6], ["aureate", 60, 12], ["lamp", 8, 12], ["lamp", 32, 12], ["lamp", 64, 12]]
  },
  smsecret: {
    n: "The Gilder's Room", region: 'crown', act: 3, at: [1760, -577], size: [40, 17], open: 'R', biome: 'citadel', secret: 1,
    shape: [],
    things: [["chest", 20, 12, {"give": ["relic", "gildleaf"], "id": "rgildleaf"}], ["cache", 30, 12, {"n": 80, "id": "gildcache"}], ["lamp", 6, 12]]
  },
  smeast: {
    n: "The Lantern Terrace", region: 'crown', act: 3, at: [1910, -577], size: [70, 17], open: 'L', biome: 'citadel',
    shape: [["D", 1, 9, 1, 4, "proving"], ["S", 58, 11, 8, 2]],
    things: [["ambush", 35, 12, {"door": "proving", "span": 10, "free": 1, "id": "summittrial", "foes": [["aureate", 32, 1], ["aureate", 40], ["bellwraith", 36]]}], ["chest", 62, 10, {"give": ["relic", "aurelring"], "id": "raurelring"}], ["lamp", 6, 12], ["lamp", 30, 12], ["lamp", 50, 12]]
  },
  smhall: {
    n: "The Hall of Lamps", region: 'crown', act: 3, at: [1800, -594], size: [70, 17], open: 'R', biome: 'citadel',
    shape: [["E", 12, 13, 20, 2], ["K", 12, 14, 20], ["E", 50, 13, 4, 4], ["P", 50, 14, 4], ["P", 50, 16, 4]],
    things: [["hook", 16, 7], ["hook", 22, 7], ["hook", 27, 7], ["aureate", 60, 12], ["lamp", 5, 12], ["lamp", 40, 12], ["lamp", 64, 12]]
  },
  smrace: {
    n: "The Summit Run", region: 'crown', act: 3, at: [1870, -594], size: [70, 17], open: 'LR', biome: 'citadel',
    shape: [["S", 14, 11, 3, 2], ["S", 24, 10, 5, 1], ["E", 36, 13, 3, 2], ["K", 36, 14, 3], ["S", 46, 9, 4, 1], ["S", 54, 11, 3, 2], ["E", 30, 0, 4, 2], ["P", 30, 1, 4], ["P", 30, 3, 4], ["P", 30, 5, 4], ["P", 30, 7, 4], ["P", 30, 9, 4], ["P", 30, 11, 4]],
    things: [["racestart", 5, 12, {"id": "summit", "par": 12, "n": "The Summit Run"}], ["racegoal", 65, 12, {"id": "summit"}], ["plaque", 9, 12, {"npc": "racenote"}], ["lamp", 20, 12], ["lamp", 42, 12], ["lamp", 60, 12]]
  },
  smbell: {
    n: "The Last Watch", region: 'crown', act: 3, at: [1940, -594], size: [40, 17], open: 'L', biome: 'citadel',
    shape: [["S", 28, 11, 8, 2]],
    things: [["npc", 14, 12, {"npc": "sable"}], ["memory", 32, 10, {"id": "lastlamp"}], ["lamp", 6, 12], ["lamp", 22, 12]]
  },
  smstair: {
    n: "The Gold Stair", region: 'crown', act: 3, at: [1860, -611], size: [60, 17], open: 'R', biome: 'citadel',
    shape: [["E", 40, 13, 4, 4], ["P", 40, 14, 4], ["P", 40, 16, 4], ["S", 14, 10, 6, 1]],
    things: [["aureate", 24, 12], ["aureate", 50, 12], ["bellwraith", 32, 6], ["lamp", 6, 12], ["lamp", 30, 12], ["lamp", 56, 12]]
  },
  smthrone: {
    n: "The Crown Room", region: 'crown', act: 3, at: [1920, -611], size: [40, 17], open: 'LR', biome: 'citadel', map: 'B',
    shape: [["D", 1, 9, 1, 4, "provostL"], ["D", 38, 9, 1, 4, "provostR"]],
    things: [["boss", 28, 12, {"id": "provost"}], ["candle", 5, 12], ["candle", 34, 12]]
  },
  smcrown: {
    n: "The Last Lamp", region: 'crown', act: 3, at: [1960, -611], size: [30, 17], open: 'L', biome: 'citadel',
    shape: [],
    things: [["lastcrown", 18, 12], ["lamp", 6, 12], ["lamp", 26, 12]]
  },
  utshaft: {
    n: "The Long Fall", region: 'undertow', act: 3, at: [-810, 85], size: [30, 47], open: 'R', biome: 'sea',
    shape: [["E", 14, 0, 4, 2], ["W", 2, 0, 28, 43, "deep"]],
    things: [["drownling", 14, 20], ["plaque", 20, 42, {"npc": "undernote"}], ["lamp", 6, 42]]
  },
  utgate: {
    n: "The Drowned Steps", region: 'undertow', act: 3, at: [-780, 115], size: [60, 17], open: 'L', biome: 'sea',
    shape: [["E", 40, 13, 4, 4], ["P", 40, 14, 4], ["P", 40, 16, 4], ["W", 0, 2, 58, 11, "deep"], ["S", 46, 11, 6, 2]],
    things: [["altar", 48, 10, {"id": "undertow"}], ["npc", 26, 12, {"npc": "merrow"}], ["lamp", 8, 12], ["lamp", 34, 12]]
  },
  utfloor: {
    n: "The Sunken Road", region: 'undertow', act: 3, at: [-800, 132], size: [80, 17], open: 'L', biome: 'sea',
    shape: [["E", 60, 0, 4, 2], ["P", 60, 1, 4], ["P", 60, 3, 4], ["P", 60, 5, 4], ["P", 60, 7, 4], ["P", 60, 9, 4], ["P", 60, 11, 4], ["W", 0, 2, 78, 11, "deep"]],
    things: [["drownling", 30, 10], ["bellfish", 48, 10], ["drownling", 70, 8], ["lamp", 8, 12], ["lamp", 40, 12]]
  },
  uttrial: {
    n: "The Drowning Hall", region: 'undertow', act: 3, at: [-880, 132], size: [80, 17], open: 'LR', biome: 'sea',
    shape: [["D", 1, 9, 1, 4, "proving"], ["D", 78, 9, 1, 4, "proving"], ["W", 0, 2, 80, 11, "deep"]],
    things: [["ambush", 40, 12, {"door": "proving", "span": 10, "free": 1, "id": "tidetrial", "foes": [["drownling", 36, 1], ["drownling", 44], ["bellfish", 40]]}], ["lamp", 8, 12], ["lamp", 40, 12], ["lamp", 72, 12]]
  },
  utwest: {
    n: "The Low Arch", region: 'undertow', act: 3, at: [-960, 132], size: [80, 17], open: 'R', biome: 'sea',
    shape: [["E", 20, 13, 4, 4], ["P", 20, 14, 4], ["P", 20, 16, 4], ["W", 2, 2, 78, 11, "deep"], ["S", 56, 11, 8, 2]],
    things: [["chest", 60, 10, {"give": ["relic", "tidebell"], "id": "rtidebell"}], ["glassjelly", 40, 8], ["cache", 72, 12, {"n": 70, "id": "archcache"}], ["lamp", 8, 12], ["lamp", 46, 12]]
  },
  utlow: {
    n: "The Pull", region: 'undertow', act: 3, at: [-960, 149], size: [80, 17], open: 'R', biome: 'sea',
    shape: [["E", 20, 0, 4, 2], ["P", 20, 1, 4], ["P", 20, 3, 4], ["P", 20, 5, 4], ["P", 20, 7, 4], ["P", 20, 9, 4], ["P", 20, 11, 4], ["W", 2, 2, 78, 11, "deep"], ["B", 0, 9, 2, 4, "tidewall"]],
    things: [["glassjelly", 40, 8], ["drownling", 60, 10], ["hermit", 50, 12], ["lamp", 8, 12], ["lamp", 70, 12]]
  },
  utsecret: {
    n: "The Last Lamp Carrier", region: 'undertow', act: 3, at: [-1000, 149], size: [40, 17], open: 'R', biome: 'sea', secret: 1,
    shape: [["W", 2, 2, 38, 11, "deep"]],
    things: [["chest", 20, 12, {"give": ["relic", "drownedlamp"], "id": "rdrownedlamp"}], ["lamp", 8, 12], ["lamp", 30, 12]]
  },
  utrace: {
    n: "The Air Pocket", region: 'undertow', act: 3, at: [-880, 149], size: [80, 17], open: 'LR', biome: 'sea',
    shape: [["S", 14, 11, 3, 2], ["S", 24, 10, 5, 1], ["E", 36, 13, 3, 2], ["K", 36, 14, 3], ["S", 46, 9, 4, 1], ["S", 64, 11, 3, 2]],
    things: [["racestart", 5, 12, {"id": "undertow", "par": 14, "n": "The Air Pocket Run"}], ["racegoal", 75, 12, {"id": "undertow"}], ["plaque", 9, 12, {"npc": "racenote"}], ["lamp", 20, 12], ["lamp", 42, 12], ["lamp", 70, 12]]
  },
  utdrop: {
    n: "The Edge of the Deep", region: 'undertow', act: 3, at: [-800, 149], size: [60, 17], open: 'L', biome: 'sea',
    shape: [["E", 30, 13, 4, 4], ["P", 30, 14, 4], ["P", 30, 16, 4], ["W", 0, 2, 58, 11, "deep"], ["S", 44, 11, 8, 2]],
    things: [["memory", 48, 10, {"id": "longtide"}], ["drownling", 20, 10], ["lamp", 8, 12], ["lamp", 40, 12]]
  },
  utbottom: {
    n: "The Bottom of the Sea", region: 'undertow', act: 3, at: [-820, 166], size: [60, 24], biome: 'sea',
    shape: [["E", 50, 0, 4, 2], ["W", 2, 0, 56, 20, "deep"]],
    things: [["tidegate", 30, 19], ["drownling", 14, 12], ["lamp", 8, 19], ["lamp", 44, 19]]
  },
  motherden: {
    n: "The Mother Root", region: 'rootdeep', act: 2, at: [320, 157], size: [40, 17], open: 'R', biome: 'grove', map: 'B', showOnMap: false,
    shape: [["D", 38, 9, 1, 4, "motherL"]],
    things: [["boss", 14, 12, {"id": "mother"}], ["truebell", 30, 12, {"wake": "mother"}]]
  },
  ninthvault: {
    n: "The Ninth Vault", region: 'strongvault', act: 2, at: [1950, -475], size: [40, 17], open: 'L', biome: 'citadel', map: 'B', showOnMap: false,
    shape: [["D", 1, 9, 1, 4, "ninthL"]],
    things: [["boss", 28, 12, {"id": "ninth"}], ["candle", 5, 12], ["candle", 34, 12]]
  },
  namegrave: {
    n: "Under the Grave", region: 'yard', at: [2300, 360], size: [40, 17], biome: 'soul', showOnMap: false,
    shape: [],
    things: [["boss", 28, 12, {"id": "nameless"}], ["nameend", 10, 12], ["entry", 4, 12, {"to": "grave", "at": [12, 12], "out": 1}]]
  }
});
// ---------- side roads through the first regions and the outer wilds. Each one leaves the main road, does something of its own, and comes back to it further on ----------
Object.assign(ROOMS, {
  skybough: { // over the Thornway: bounce from cap to cap through the tops of the trees. High road: the crown. Low road: quicker, over thorns
    n: 'The Road of Boughs', region: 'forest', at: [430, -8], size: [90, 17], biome: 'grove',
    shape: [['S', 15, 2, 2, 7], ['V', 15, 9, 2, 4], ['E', 22, 13, 14, 2], ['K', 22, 14, 14], ['S', 27, 13, 3, 2], ['P', 33, 7, 5], ['P', 42, 5, 4], ['S', 49, 5, 7, 1], ['S', 40, 11, 5, 2], ['E', 50, 13, 16, 2], ['K', 50, 14, 16], ['S', 56, 13, 3, 2], ['P', 62, 7, 4], ['S', 69, 9, 4, 4]],
    things: [['glow', 11, 12], ['cap', 28, 12], ['cap', 57, 12], ['moth', 38, 9], ['moth', 47, 8], ['chest', 53, 4, { give: ['wear', 'hat.leafcrown'], id: 'leafcrown' }], ['glow', 50, 4], ['cache', 64, 6, { n: 40, id: 'bough' }], ['snapper', 42, 10], ['glow', 38, 12], ['glow', 71, 8], ['hint', 13, 12, { t: 'dash' }], ['glow', 86, 12]]
  },
  keeldrop: { // under the galleries: the keel of a ship as long as a street. A dry stair down one side, and a drowned hold down the other
    n: 'The Long Keel', region: 'sea', at: [720, 34], size: [60, 41], biome: 'sea',
    shape: [['S', 14, 14, 2, 23], ['S', 20, 9, 12, 1], ['P', 17, 12, 3], ['W', 16, 17, 42, 20], ['S', 24, 22, 8, 1], ['S', 40, 19, 3, 12], ['S', 48, 27, 8, 1], ['S', 28, 30, 7, 1], ['S', 2, 14, 5, 1], ['P', 10, 17, 4], ['P', 5, 20, 4], ['P', 10, 23, 4], ['P', 5, 26, 4], ['P', 10, 29, 4], ['P', 5, 32, 4], ['P', 9, 35, 3], ['P', 7, 11, 3], ['P', 10, 14, 4]],
    things: [['orb', 22, 8], ['orb', 4, 13], ['jelly', 28, 26], ['eel', 36, 20], ['eel', 50, 23], ['jelly', 46, 32], ['orb', 52, 26], ['cache', 31, 29, { n: 60, id: 'keel' }], ['chest', 53, 36, { give: ['wear', 'hat.barnacle'], id: 'barnacle' }], ['orb', 56, 36], ['orb', 30, 21], ['orb', 11, 36]]
  },
  cinderflue: { // over the hearth and the bellows: the smoke went this way. Everything underfoot is ash
    n: 'The Cinder Flues', region: 'ash', at: [990, -36], size: [90, 17], biome: 'ash',
    shape: [['L', 10, 13, 18, 2], ['A', 12, 11, 3], ['A', 17, 9, 3], ['A', 22, 10, 3], ['S', 32, 10, 5, 3], ['L', 41, 13, 25, 2], ['A', 43, 10, 3], ['A', 48, 8, 3], ['A', 53, 6, 3], ['S', 58, 4, 5, 1], ['A', 54, 11, 3], ['A', 59, 10, 3], ['P', 70, 10, 3]],
    things: [['brazier', 5, 12], ['vent', 30, 12], ['fuse', 34, 9], ['brazier', 39, 12], ['chest', 61, 3, { give: ['wear', 'hat.chimneypot'], id: 'chimneypot' }], ['hound', 71, 12], ['cache', 71, 9, { n: 50, id: 'flues' }], ['brazier', 68, 12], ['brazier', 84, 12]]
  },
  underread: { // under the hall of names: the ones nobody came to read
    n: 'The Names Nobody Read', region: 'frost', at: [1510, 13], size: [90, 17], biome: 'frost',
    shape: [['S', 14, 2, 2, 7], ['I', 14, 9, 2, 4, 'unread'], ['G', 18, 13, 12], ['E', 30, 13, 5, 2], ['K', 30, 14, 5], ['G', 35, 13, 10], ['S', 45, 10, 4, 3], ['E', 49, 13, 8, 2], ['K', 49, 14, 8], ['P', 52, 9, 3], ['P', 47, 6, 3], ['S', 37, 5, 8, 1], ['S', 60, 2, 2, 6], ['F', 60, 8, 2]],
    things: [['headstone', 6, 12], ['headstone', 10, 12], ['hint', 12, 12, { t: 'breath' }], ['icicle', 24, 2], ['acolyte', 26, 9], ['icicle', 40, 6], ['candle', 46, 9], ['headstone', 40, 4], ['chest', 43, 4, { give: ['wear', 'eye.frostfire'], id: 'frostfire' }], ['candle', 38, 4], ['mimic', 67, 12], ['headstone', 70, 12], ['headstone', 73, 12], ['candle', 64, 12], ['cache', 72, 12, { n: 60, id: 'unread' }]]
  },
  longdrop: { // from the High Ridge to the landing: fall past the ledges, or let the wind carry you back up
    n: 'The Long Breath', region: 'gale', at: [380, -98], size: [40, 46], biome: 'gale',
    shape: [['U', 22, 5, 9, 37], ['P', 9, 7, 3], ['P', 15, 9, 3], ['P', 9, 12, 3], ['S', 2, 15, 7, 1], ['P', 13, 18, 4], ['P', 6, 21, 4], ['P', 13, 24, 4], ['S', 2, 27, 6, 1], ['P', 13, 30, 4], ['P', 7, 33, 4], ['P', 13, 36, 4], ['P', 8, 39, 4], ['S', 34, 12, 4, 1], ['S', 34, 26, 4, 1]],
    things: [['lamp', 4, 14], ['kite', 20, 20], ['kite', 30, 32], ['chest', 36, 11, { give: ['wear', 'back.kitetail'], id: 'kitetail' }], ['cache', 36, 25, { n: 50, id: 'longdrop' }], ['lamp', 4, 26], ['lamp', 10, 41], ['lamp', 34, 41]]
  },
  longmelt: { // under the summit: the only warm thing in the terraces ran down here once
    n: 'The Long Melt', region: 'hoar', at: [1580, 64], size: [30, 45], open: 'L', biome: 'frost',
    shape: [['S', 5, 12, 8, 1], ['P', 16, 15, 4], ['S', 21, 18, 7, 1], ['G', 21, 18, 7], ['P', 15, 21, 4], ['S', 2, 24, 9, 1], ['G', 2, 24, 9], ['P', 13, 27, 4], ['S', 19, 30, 9, 1], ['P', 13, 33, 4], ['P', 7, 36, 4], ['P', 13, 38, 4]],
    things: [['candle', 11, 11], ['icicle', 24, 2], ['owl', 14, 18], ['cache', 26, 17, { n: 40, id: 'melt' }], ['candle', 4, 23], ['skater', 24, 29], ['candle', 26, 29], ['candle', 26, 40]]
  },
  underice: { // under the bell garden: the font froze from the top down, and this is what was below it
    n: 'Under the Ice', region: 'hoar', at: [1460, 92], size: [120, 17], open: 'R', biome: 'frost',
    shape: [['G', 26, 13, 14], ['E', 40, 13, 5, 2], ['K', 40, 14, 5], ['G', 45, 13, 11], ['S', 56, 11, 5, 2], ['E', 61, 13, 14, 3], ['W', 61, 13, 14, 3], ['P', 64, 10, 3], ['P', 69, 7, 3], ['S', 59, 5, 7, 1], ['S', 75, 10, 4, 3], ['G', 79, 13, 14], ['E', 93, 13, 5, 2], ['K', 93, 14, 5], ['S', 84, 2, 5, 6], ['F', 84, 8, 5]],
    things: [['candle', 5, 12], ['skater', 32, 12], ['icicle', 42, 2], ['acolyte', 50, 8], ['chest', 61, 4, { give: ['wear', 'hat.icicles'], id: 'icicles' }], ['candle', 63, 4], ['candle', 58, 10], ['skater', 82, 12], ['icicle', 95, 2], ['candle', 102, 12], ['mimic', 108, 12], ['cache', 113, 12, { n: 50, id: 'underice' }]]
  }
});
export const REGIONS = { yard: 'The Forgotten Graveyard', forest: 'Hollowroot Forest', sea: 'The Sunken Kingdom', ash: 'The Ashen Depths', frost: 'The Frozen Reliquary', soul: 'The Soul Cathedral' };
export const HINTS = { move: ['{left} {right} to walk'], jump: ['{jump} to jump'], hold: ['Hold {jump} to jump higher and further'], tap: ['Tap {jump} for a short hop'], attack: ['{attack} to strike. Hold it for a heavy blow', '{dodge} to tumble through danger'], drop: ['Hold {down} and press {jump} to drop through boards'], leap: ['Press {jump} again in midair'], rope: ['Hold {up} to climb', '{jump} to leap off'], dash: ['Press {dodge} in midair to dash through the veil'], swim: ['Press {jump} in water to swim up'], cling: ['Press toward a wall in midair to hold on', '{jump} to push away from it and climb'], slam: ['In midair, hold {down} and press {special} to break the glass below'], breath: ['Hold {up} and press {special} to breathe on the ice'], shift: ['Press {shift} to step into the other world', 'Gold is solid here, violet is solid there'] };
