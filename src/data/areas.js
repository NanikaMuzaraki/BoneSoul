// ---------- the 28 area maps, in three tiers. Each room's "region" names the area it is drawn on ----------
// nos: the numbers of the area's mapped rooms. box: where in the world (in tiles, x0 y0 x1 y1) its rooms may sit, so no two areas overlap.
// act: the act in which the area opens. map: the key item that unlocks its map. sketch: rooms appear on that map only once a Quill has drawn them.
// built: rooms exist. The others are planned and keep their space free.
export const TIERS = { 1: 'Lower Outer Wilds', 2: 'Upper Citadel Stack', 3: 'Coastal Archipelago' };
export const AREAS = [
  // the first six regions, the base of the lower tier. Their maps work as they always have
  { id: 'yard', n: 'The Forgotten Graveyard', tier: 1, act: 1, nos: [1, 17], map: 'map', src: 'The Cartographer, in the Ossuary', built: 1, town: 'Hallowmere, the city of the dead, is drawn on this map. Its rooms are extra to the 320' },
  { id: 'forest', n: 'Hollowroot Forest', tier: 1, act: 1, nos: [18, 31], map: 'rootMap', src: 'Nettle, in the village', built: 1 },
  { id: 'sea', n: 'The Sunken Kingdom', tier: 1, act: 1, nos: [32, 45], map: 'seaMap', src: 'Barnaby, in the pocket town', built: 1 },
  { id: 'ash', n: 'The Ashen Depths', tier: 1, act: 1, nos: [46, 59], map: 'ashMap', src: 'Mags, at the hearth', built: 1 },
  { id: 'frost', n: 'The Frozen Reliquary', tier: 1, act: 1, nos: [60, 73], map: 'frostMap', src: 'Quill, in the cloister', built: 1 },
  { id: 'soul', n: 'The Soul Cathedral', tier: 1, act: 1, nos: [74, 87], map: 'soulMap', src: 'The Tithe Box, in the candle hall', built: 1 },
  // the outer wilds, wrapped around the first six
  { id: 'moss', n: 'The Mossmere Grottos', tier: 1, act: 1, nos: [88, 98], box: [0, 51, 280, 133], map: 'mossMap', src: 'Linnet, the Wandering Surveyor', chests: 3, sketch: 1, built: 1 },
  { id: 'quarry', n: 'The Marrow Quarry', tier: 1, act: 1, nos: [99, 109], box: [280, 60, 590, 135], map: 'quarryMap', src: 'Linnet, the Wandering Surveyor', chests: 3, sketch: 1, built: 1 },
  { id: 'docks', n: 'The Tidewrack Docks', tier: 1, act: 1, nos: [110, 119], box: [580, 58, 900, 135], map: 'docksMap', src: 'Linnet, the Wandering Surveyor', chests: 3, sketch: 1, built: 1 },
  { id: 'gale', n: 'The Galestep Heights', tier: 1, act: 1, nos: [120, 129], box: [280, -115, 590, -25], map: 'galeMap', src: 'Linnet, the Wandering Surveyor', chests: 3, sketch: 1, built: 1 },
  { id: 'fen', n: 'Sallowfen', tier: 1, act: 1, nos: [130, 140], box: [-340, 0, 0, 95], map: 'fenMap', src: 'Linnet, the Wandering Surveyor', chests: 3, sketch: 1, built: 1 },
  { id: 'slag', n: 'The Slagfall Pits', tier: 1, act: 1, nos: [141, 151], box: [900, 32, 1270, 115], map: 'slagMap', src: 'Linnet, the Wandering Surveyor', chests: 3, sketch: 1, built: 1 },
  { id: 'hoar', n: 'The Hoarfrost Terraces', tier: 1, act: 1, nos: [152, 161], box: [1270, 47, 1670, 120], map: 'hoarMap', src: 'Linnet, the Wandering Surveyor', chests: 2, sketch: 1, built: 1 },
  { id: 'hollows', n: 'The Lantern Hollows', tier: 1, act: 2, nos: [162, 171], box: [1670, 28, 2070, 105], map: 'hollowsMap', src: 'Found in a chest behind a hidden passage', chests: 3, sketch: 1, built: 1 },
  { id: 'rootdeep', n: 'The Rootdeep', tier: 1, act: 2, nos: [172, 182], box: [0, 140, 900, 215], foot: [420, 124, 450, 157], map: 'rootdeepMap', src: 'Found in a chest behind a hidden passage', chests: 4, sketch: 1, built: 1 },
  // the city of bone, stacked above the Soul Cathedral. It opens once the King is laid to rest
  { id: 'ossgate', n: 'The Ossein Gate', tier: 2, act: 2, nos: [183, 194], box: [1670, -130, 2070, -40], foot: [1910, -40, 2070, -23], map: 'ossgateMap', src: 'A map kiosk inside the gate', chests: 2, sketch: 1, built: 1 }, // foot: the strip below the box where the gate sits on Outside His Door, clear of Above the Evening
  { id: 'ward', n: "The Lamplighters' Ward", tier: 2, act: 2, nos: [195, 206], box: [1580, -220, 2160, -130], map: 'wardMap', src: 'A map kiosk in the market', chests: 3, sketch: 1, built: 1 },
  { id: 'bellchoir', n: 'The Choir of Hollow Bells', tier: 2, act: 2, nos: [207, 217], box: [1670, -305, 2070, -220], map: 'choirMap', src: 'A map kiosk by the lift', chests: 2, sketch: 1, built: 1 },
  { id: 'gearwork', n: 'The Gearwork Marrow', tier: 2, act: 2, nos: [218, 228], box: [1670, -390, 2070, -305], map: 'gearMap', src: 'A map kiosk by the lift', chests: 2, sketch: 1, built: 1 },
  { id: 'strongvault', n: 'The High Strongvaults', tier: 2, act: 2, nos: [229, 239], box: [1670, -475, 2070, -390], map: 'vaultMap', src: 'A map kiosk by the lift', chests: 3, sketch: 1, built: 1 },
  { id: 'inkwell', n: 'The Inkwell Galleries', tier: 2, act: 2, nos: [240, 250], box: [1670, -560, 2070, -475], map: 'inkMap', src: 'Found behind a hidden passage', chests: 3, sketch: 1, built: 1 },
  { id: 'crown', n: 'The Summit Crown', tier: 2, act: 3, nos: [251, 260], box: [1750, -611, 1990, -560], map: 'crownMap', src: 'A map kiosk at the last lift', chests: 2, sketch: 1, built: 1 },
  { id: 'ordeal', n: "The Bonecarver's Ordeal", tier: 2, act: 3, nos: [321, 327], box: [1720, -660, 2030, -611], foot: [1720, -611, 1860, -594], map: 'ordealMap', src: "In a chest behind the Carver's Door", chests: 2, sketch: 1, built: 1 }, // the hard one. Its rooms are in ordeal.js
  // the coast, out past Sallowfen to the west
  { id: 'bay', n: 'Saltlantern Bay', tier: 3, act: 1, nos: [261, 271], box: [-710, 0, -340, 75], map: 'coastMaps', src: 'The harbour chart bundle, sold at the bay', chests: 3, sketch: 1, built: 1 },
  { id: 'steeples', n: 'The Drowned Steeples', tier: 3, act: 2, nos: [272, 281], box: [-710, 75, -340, 160], map: 'coastMaps', src: 'The harbour chart bundle', chests: 3, sketch: 1, built: 1 },
  { id: 'reef', n: 'The Glasscoral Reef', tier: 3, act: 2, nos: [282, 291], box: [-1080, 30, -710, 115], map: 'coastMaps', src: 'The harbour chart bundle', chests: 3, sketch: 1, built: 1 },
  { id: 'brine', n: 'Fort Brinewall', tier: 3, act: 2, nos: [292, 301], box: [-1080, -65, -710, 30], map: 'coastMaps', src: 'The harbour chart bundle', chests: 3, sketch: 1, built: 1 },
  { id: 'shellwrack', n: 'The Shellwrack Isles', tier: 3, act: 2, nos: [302, 310], box: [-1450, -25, -1080, 75], map: 'coastMaps', src: 'The harbour chart bundle', chests: 2, sketch: 1, built: 1 },
  { id: 'undertow', n: 'The Undertow', tier: 3, act: 3, nos: [311, 320], box: [-1080, 115, -710, 270], foot: [-810, 85, -780, 132], map: 'coastMaps', src: 'The harbour chart bundle', chests: 2, sketch: 1, built: 1 }
];
export const AREA = Object.fromEntries(AREAS.map(a => [a.id, a]));
export const areaOf = R => AREA[R.region || 'yard'];
export const onMap = R => R.showOnMap !== false;
