// ---------- what the skeleton can be made of. Stats are added together in systems/progress.js ----------
export const SLOTS = { skull: 'Skull', arms: 'Arms', ribs: 'Ribs', spine: 'Spine', hands: 'Hands', legs: 'Legs' };
export const STATS = { hp: 'health', soul: 'Soul Energy', dmg: 'attack damage', spd: '% move speed', asp: '% attack speed', gain: '% Soul from hits', burst: '% Soul Burst damage', reach: '% reach', charge: '% faster charge', frail: 'extra damage taken' };
export const BONES = {
  soulSkull: { n: 'Lost Soul Skull', slot: 'skull', r: 1, st: { soul: 33, gain: -10 }, ramp: 'frost', look: 'rune', d: 'Someone else kept their thoughts in here. There is still room.' },
  warriorArm: { n: "Warrior's Arm", slot: 'arms', r: 2, st: { dmg: 2, asp: -12 }, ramp: 'iron', d: 'Heavier than your whole body. It remembers how to win.' },
  ancientRibs: { n: 'Ancient Ribcage', slot: 'ribs', r: 2, st: { hp: 2, spd: -6 }, ramp: 'gold', d: 'Built to hold a much larger heart.' },
  hollowSpine: { n: 'Hollow Spine', slot: 'spine', r: 2, st: { burst: 60, hp: -1 }, ramp: 'spirit', d: 'Wind goes through it. So does soul, much too fast.' },
  diggerHands: { n: "Digger's Hands", slot: 'hands', r: 1, st: { reach: 18, charge: 25 }, ramp: 'old', d: 'Broad, patient hands. They buried most of the people you have met.' },
  swiftBones: { n: 'Swift Bones', slot: 'legs', r: 2, st: { spd: 14, dmg: -1 }, ramp: 'leaf', d: 'From something that was very good at leaving.' },
  mothSpine: { n: 'Moth-Eaten Spine', slot: 'spine', r: 2, st: { gain: 30, spd: 5, hp: -1 }, ramp: 'curse', d: 'Mostly holes. Light gets in, and stays.' },
  thornHands: { n: 'Thorn Hands', slot: 'hands', r: 2, st: { dmg: 1, asp: 8, frail: 1 }, ramp: 'leaf', d: 'They hold on to everything they touch, whether you want it or not.' },
  antlerSkull: { n: 'Antlered Skull', slot: 'skull', r: 3, st: { dmg: 2, soul: 33, spd: -4 }, ramp: 'old', look: 'horn', d: 'He wore it so the birds would have somewhere to sit.' },
  finLegs: { n: 'Finned Shins', slot: 'legs', r: 2, st: { spd: 7, gain: 10 }, ramp: 'frost', d: 'From something that had just started to change its mind about walking.' },
  pearlRibs: { n: 'Pearl Ribs', slot: 'ribs', r: 3, st: { hp: 1, soul: 33 }, ramp: 'iron', d: 'Layer over layer, around something that once hurt.' },
  coralHands: { n: 'Coral Hands', slot: 'hands', r: 2, st: { asp: 14, reach: -8 }, ramp: 'blood', d: 'Still growing. Slowly. Do not think about it.' },
  anchorArm: { n: "Bellringer's Arm", slot: 'arms', r: 3, st: { dmg: 3, charge: 20, spd: -5 }, ramp: 'spirit', d: 'It pulled a rope for four hundred years. It would like to rest. It will do this instead.' },
  chainSpine: { n: 'Chain Spine', slot: 'spine', r: 2, st: { reach: 14, charge: 15, spd: -3 }, ramp: 'iron', d: 'Every link was a promise to come back up.' },
  emberHands: { n: 'Ember Hands', slot: 'hands', r: 2, st: { dmg: 2, hp: -1 }, ramp: 'dragon', d: 'Still warm. Somebody was holding on when the fire came.' },
  sootSkull: { n: 'Soot-Black Skull', slot: 'skull', r: 2, st: { burst: 45, asp: 6, hp: -1 }, ramp: 'soot', d: 'It smells of chimneys, and thinks in smoke.' },
  smithRibs: { n: "Smith's Ribcage", slot: 'ribs', r: 3, st: { hp: 2, dmg: 1, gain: -10 }, ramp: 'dragon', d: 'He kept the fire in here at the end, because there was nowhere else left to keep it.' },
  veilSkull: { n: 'Veiled Skull', slot: 'skull', r: 2, st: { hp: 1, soul: 33, spd: -4 }, ramp: 'frost', d: 'It took a vow of silence, and is very proud of telling people so.' },
  prayerSpine: { n: 'Prayer-Bead Spine', slot: 'spine', r: 2, st: { hp: 1, gain: 20, asp: -8 }, ramp: 'gold', d: 'Each bead was worn smooth by someone asking for the same thing.' },
  glassLegs: { n: 'Glass Shins', slot: 'legs', r: 2, st: { spd: 18, frail: 1 }, ramp: 'iron', d: 'Very light. Very fast. Please do not drop them.' },
  saintArm: { n: "Abbess's Arm", slot: 'arms', r: 3, st: { dmg: 2, burst: 30, asp: 6 }, ramp: 'gold', d: 'It wrote down every name in the kingdom. There is a space left at the bottom of the page.' },
  glassRibs: { n: 'Window-Glass Ribs', slot: 'ribs', r: 2, st: { soul: 50, gain: 15, hp: -1 }, ramp: 'spirit', d: 'Somebody painted a saint across them. The saint is missing a face.' },
  goldHands: { n: 'Gilded Hands', slot: 'hands', r: 2, st: { dmg: 1, charge: 35, asp: -5 }, ramp: 'gold', d: 'Made for a statue that was only ever meant to point.' },
  pilgrimLegs: { n: "Pilgrim's Legs", slot: 'legs', r: 2, st: { hp: 1, spd: 8 }, ramp: 'old', d: 'They walked here from very far away, and got as far as the shop.' },
  kingSkull: { n: "The King's Skull", slot: 'skull', r: 3, st: { hp: 1, dmg: 2, soul: 33 }, ramp: 'gold', d: 'The crown does not come off. He never asked anyone to call him anything but Father.' }
};
export const WEAPONS = {
  femur: { n: 'Old Femur', dmg: 5, rate: .3, reach: 23, d: 'The first thing you found. Possibly your own.' },
  spade: { n: 'Burial Spade', dmg: 8, rate: .46, reach: 28, d: 'Slow and wide. The edge has been sharpened by four hundred years of dirt.' },
  sickle: { n: 'Moss Sickle', dmg: 4, rate: .2, reach: 21, d: 'Quick and quiet. It was made for herbs, and it is sorry.' },
  anchor: { n: 'Rusted Anchor', dmg: 12, rate: .62, reach: 31, d: 'It was made to stop a ship. It will also stop other things.' },
  poker: { n: 'Fire Poker', dmg: 6, rate: .3, reach: 33, d: 'For moving things you would rather not stand next to.' },
  icicle: { n: 'Long Icicle', dmg: 5, rate: .22, reach: 28, d: 'It has not melted in four hundred years. It would be rude to start now.' },
  vesper: { n: 'Vesper Blade', dmg: 8, rate: .32, reach: 34, d: 'It was carried in front of the king at evening. Evening lasted a long time.' }
};
export const CHARMS = {
  magnet: { n: 'Bone Magnet', cost: 1, d: 'Bone Shards fly to you from far away.', icon: 'gold' },
  collector: { n: 'Soul Collector', cost: 2, st: { gain: 45 }, d: 'Gain 45% more Soul Energy from hits.', icon: 'spirit' },
  fragile: { n: 'Fragile Heart', cost: 1, st: { hp: 3, frail: 1 }, d: 'Three more health, but every hit takes one more.', icon: 'blood' },
  breath: { n: 'Last Breath', cost: 2, d: 'Survive one deadly hit. Resting at an altar brings it back.', icon: 'frost' },
  drift: { n: 'Moth Wing', cost: 1, d: 'Hold jump while falling to drift down slowly.', icon: 'curse' },
  sap: { n: 'Sap Locket', cost: 1, d: 'Mending takes a third less time.', icon: 'gold' },
  tide: { n: 'Tide Charm', cost: 1, d: 'Swim faster and stronger.', icon: 'frost' },
  echo: { n: 'Echo Bell', cost: 2, d: 'Soul Burst costs a third less Soul Energy.', icon: 'spirit' },
  coal: { n: 'Warm Coal', cost: 1, d: 'Soul Energy slowly returns while you stand still, up to one mend.', icon: 'dragon' },
  cinder: { n: 'Cinder Cloak', cost: 2, d: 'Soul Breaker hits harder, and much wider.', icon: 'dragon' },
  skate: { n: 'Iron Cleats', cost: 1, d: 'Ice does not make you slip, and the wind has less to hold on to.', icon: 'iron' },
  lungs: { n: 'Borrowed Lungs', cost: 1, d: 'Abyssal Breath reaches much further, for half the Soul Energy.', icon: 'curse' },
  twin: { n: 'Two-Sided Coin', cost: 1, d: 'For a moment after a Soul Shift, nothing can hurt you.', icon: 'gold' },
  sight: { n: 'Second Sight', cost: 2, d: 'Your strikes also reach the other world, for half the damage.', icon: 'curse' }
};
export const NOTCHES = 3;
export const ABILITIES = {
  tumble: { n: 'Tumble', key: 'dodge', d: 'Roll along the ground. Nothing can touch you while you are a ball.' },
  mend: { n: 'Mend', key: 'mend', d: 'Hold still and spend 33 Soul Energy to restore one health.' },
  burst: { n: 'Soul Burst', key: 'special', d: 'Spend 33 Soul Energy to blast everything close to you. It breaks shields.' },
  leap: { n: 'Soul Leap', key: 'jump', d: 'Jump once more in midair. Ledges that were out of reach are not any more.' },
  dash: { n: 'Phantom Dash', key: 'dodge', d: 'In midair, become a thought for a moment. Nothing can touch you, and pale veils let you through.' },
  cling: { n: 'Grave Cling', key: 'jump', d: 'Press toward a wall in midair to hold on. Jump to push away from it, again and again, all the way up.' },
  breaker: { n: 'Soul Breaker', key: 'special', d: 'In midair, fall like a stone. Nothing can touch you on the way down, and black glass breaks where you land.' },
  breath: { n: 'Abyssal Breath', key: 'special', d: 'Look up, and breathe out what is under the world. Ice melts in front of it. With 16 Soul Energy it goes far, and hurts what it passes through.' },
  shift: { n: 'Soul Shift', key: 'shift', d: 'Step into the other world, and back. Gold things are real in this one, and violet things in that one. It works in midair, and costs nothing.' }
};
export const MEMORIES = {
  hum: { t: 'A lullaby', d: 'Someone hummed while they put you together. They were not good at it. They did it every night.' },
  door: { t: 'The last door', d: 'A key turned from the outside. A voice said: "If the Heart stops, this one must not." Then footsteps, running.' },
  bell: { t: 'The bell', d: 'It rang once for every soul that came home. On the last day it rang, and rang, and then nobody came.' },
  loom: { t: 'The loom', d: 'A woman wove by a green window. "If I leave the thread loose here," she said, "you can get out, even if I cannot."' },
  seed: { t: 'A planted thing', d: 'Two hands pressed a seed into the dirt, then a small bone beside it. "One of you will come up," a voice said.' },
  well: { t: 'The dry well', d: 'Someone threw in a coin and wished the Heart would stop hurting. It did stop. That was not what they meant.' },
  tide: { t: 'High water', d: 'Someone carried you down a flooded stair on their shoulders. "Hold on to my skull," they said, "and tell me if you see a light."' },
  choir: { t: 'The choir', d: 'Forty voices held one note against the sea. One by one they had to breathe.' },
  nest: { t: 'A high place', d: 'From up here you could see all of it at once. "That is everything I am leaving you," the voice said. "I am sorry it is so dark."' },
  anvil: { t: 'The anvil', d: 'A hammer fell nine times. On the ninth, the thing on the anvil opened its eyes. "Careful," a voice said. "That one is only small."' },
  ledger: { t: 'The ledger', d: 'A page of sums. So many souls, so much heat. Someone had crossed out the last line and written: "No more. Let them be cold."' },
  chimney: { t: 'The highest chimney', d: 'Two people sat on the edge with their feet in the smoke. One said, "When it stops, take the child and do not look back." The other one looked back.' },
  font: { t: 'The dark water', d: '"It has no lungs," a voice said. "Then it cannot be frightened of drowning," said another. Something very large, very far below, agreed.' },
  names: { t: 'The last page', d: 'A quill scratched for a long time. Then: "And what shall I put for this one?" Nobody answered. The line was left empty.' },
  window: { t: 'The window', d: 'Someone held you up to colored glass. "That is the Soulheart," they said. "That is where you were supposed to go. I am so sorry. I could not do it."' },
  mirror: { t: 'The mirror', d: 'Two faces looked out of the glass, a large one and a very small one. "There," said the large one. "Now there are two of you. If they come for one, be the other."' },
  promise: { t: 'The promise', d: '"Every soul comes home," the crowd said together, as they did every evening. One voice did not say it. It was the voice you know.' },
  crown: { t: 'The crown', d: 'He took off something heavy and gold and put it on your head. It fell down around your neck. He laughed until he had to sit down. He did not stop looking at you.' }
};
export const KEYITEMS = { cryptKey: { n: 'Yard Key', d: 'Opens the big gate of the Keeper\'s Yard.' }, bell: { n: 'Small Brass Bell', d: "It has a name scratched inside: Tam. The Gravekeeper's Apprentice was looking for this." }, map: { n: 'Map of the Forgotten Graveyard', d: 'Drawn by the Cartographer, who has not visited any of it.' }, jar: { n: 'Firefly Jar', d: 'Warm to hold. Old Wick lost it somewhere under the village.' }, rootMap: { n: 'Map of Hollowroot Forest', d: 'Stitched, not drawn. Nettle says paper rots here.' }, pearl: { n: 'The Lamp Pearl', d: 'It gives light under water. Sister Odile has been looking for it since the lights went out.' }, seaMap: { n: 'Chart of the Sunken Kingdom', d: 'A sea chart. The streets were added later, by someone who was upset.' }, whistle: { n: 'Tin Whistle', d: 'Bram blew it at the end of every shift. It is full of ash.' }, ashMap: { n: 'Plan of the Ashen Depths', d: 'Burned at the edges. The edges were not important, Mags says.' }, locket: { n: 'Frozen Locket', d: 'There is a name inside, under the ice. Sexton Pell would know whose.' }, frostMap: { n: 'Floor Plan of the Reliquary', d: 'Quill drew it for the fire inspector. The inspector never came back out.' }, toyCrown: { n: 'Paper Crown', d: 'Gold paint on folded paper, made for a very small head. Oriel folded it.' }, soulMap: { n: 'Order of Service', d: 'It shows where everybody was meant to stand on the last evening.' } };
export const FOES = {
  crawler: { n: 'Bone Crawler', hp: 14, w: 16, h: 11, shards: 3, d: 'Leftovers that learned to walk. It turns around at ledges, and rushes anything in front of it.', tip: 'Jump over the rush and strike from behind.' },
  wisp: { n: 'Lost Wisp', soft: 1, fly: 1, hp: 9, w: 12, h: 13, shards: 3, d: 'A soul that never found its way back to the Soulheart. It shivers before it dives.', tip: 'Wait for the shiver, step aside.' },
  archer: { n: 'Grave Archer', hp: 13, w: 10, h: 20, shards: 5, d: 'Told to shoot at anything that moves. The order was never taken back.', tip: 'The line on the ground shows the shot before it comes.' },
  guard: { n: 'Hollow Guard', heavy: 1, hp: 34, w: 13, h: 24, shards: 9, d: 'There is nobody in the armor. It is still very good at its job.', tip: 'The shield stops hits from the front. Strike after its swing, from above, from behind, or with Soul Burst.' },
  sporeling: { n: 'Sporeling', hp: 20, w: 14, h: 15, shards: 5, d: 'A mushroom that found some legs. It does not know what they were for before.', tip: 'It swells before it jumps. Strike the spores apart, or wait until they settle.' },
  snapper: { n: 'Root Snapper', hp: 28, w: 14, h: 18, heavy: 1, shards: 7, d: 'It has been hungry since before there was a kingdom, and it has never once moved.', tip: 'It cannot reach far. Step in, step out, and strike while it is stretched.' },
  moth: { n: 'Grave Moth', hp: 15, w: 14, h: 12, soft: 1, fly: 1, shards: 6, d: 'It eats old cloth, old thread, and the last of old souls.', tip: 'Never stand still beneath it. After it sheds, it flies low.' },
  jelly: { n: 'Drowned Lantern', hp: 22, w: 14, h: 14, soft: 1, fly: 1, shards: 7, d: 'The street lamps got lonely, and learned to follow people home.', tip: 'It flickers before it flashes. Hit it and back away.' },
  crab: { n: 'Coffin Crab', hp: 38, w: 20, h: 15, heavy: 1, shards: 9, d: 'It lives in a coffin. The previous owner did not mind.', tip: 'The lid stops hits from above. Let it rush past, then strike.' },
  eel: { n: 'Grave Eel', hp: 20, w: 18, h: 8, soft: 1, fly: 1, shards: 7, d: 'All spine. It swims through air and water, and cannot tell which is which.', tip: 'It lines up with you, then darts in a straight line.' },
  hound: { n: 'Ash Hound', hp: 32, w: 18, h: 13, shards: 9, d: 'It guarded the coal. There is no coal left. It has not been told.', tip: 'It crouches before it leaps. Walk under it, and strike as it lands.' },
  kiln: { n: 'Walking Kiln', hp: 54, w: 18, h: 24, heavy: 1, shards: 12, d: 'An oven that was left on. It got up to look for someone to turn it off.', tip: 'Its coals fly in an arc. Stay close, but back off when the door opens.' },
  fuse: { n: 'Little Fuse', hp: 14, w: 11, h: 13, shards: 6, d: 'It only wants a hug. It has only ever had one.', tip: 'When it starts to glow, run, or knock it away.' },
  acolyte: { n: 'Rime Acolyte', hp: 36, w: 12, h: 22, fly: 1, shards: 12, d: 'Still at prayer. The candles went out, so it uses you.', tip: 'It points before it throws. Its three shards leave gaps between them.' },
  owl: { n: 'Glass Owl', hp: 26, w: 16, h: 14, soft: 1, fly: 1, shards: 10, d: 'It watched over the abbey at night. It has been night for a long time.', tip: 'It swoops down and up again. Strike when it hangs still.' },
  mimic: { n: 'Hungry Casket', hp: 60, w: 20, h: 16, heavy: 1, shards: 26, d: 'It held the bones of a saint. It misses them. It would like some more.', tip: 'A real chest does not blink.' },
  chorister: { n: 'Unsung Voice', hp: 34, w: 12, h: 18, soft: 1, fly: 1, realm: 1, shards: 14, d: 'It was left out of the choir. It has been practicing where nobody can hear.', tip: 'It lives in the other world. Shift to reach it. Its notes hurt in both.' },
  censer: { n: 'Swinging Censer', hp: 44, w: 14, h: 18, heavy: 1, fly: 1, shards: 14, d: 'It still walks the evening round, without anyone to carry it.', tip: 'Gold embers burn here. Violet embers burn there. Be in the other place.' },
  warden: { n: 'Two-Hearted Warden', hp: 80, w: 18, h: 30, heavy: 1, realm: 0, shards: 24, d: 'He was told to guard both sides of the door. He took it very seriously.', tip: 'He changes worlds after every charge. Follow him, or wait for him.' },
  gravekeeper: { n: 'The Gravekeeper', hp: 380, w: 26, h: 44, shards: 120, boss: 1, d: 'He buried a kingdom by himself and then stood in front of the door, so that nothing would dig it up again.', tip: 'Jump the waves. When the ground moves, keep walking.' },
  briar: { n: 'Old Briar', hp: 520, w: 28, h: 44, shards: 180, boss: 1, d: 'He kept the forest until the forest kept him. There is still a little of him left, and it is very tired.', tip: 'Let him charge into the wall. Leap over the pale wind, or dash through it.' },
  ringer: { n: 'The Drowned Bellringer', hp: 640, w: 30, h: 46, shards: 240, boss: 1, d: 'He was told to ring until everybody was safe. Nobody came back to tell him to stop.', tip: 'The anchor always comes back. When the water rises, swim over it.' },
  smith: { n: 'Orrun, the Last Smith', hp: 760, w: 32, h: 46, shards: 300, boss: 1, d: 'He was told to keep the fire burning. He ran out of coal, and then out of furniture, and then out of everything else.', tip: 'Do not stand in front of him when he breathes in. Fire comes up between the cracks, never everywhere.' },
  abbess: { n: 'The Abbess of Names', hp: 880, w: 26, h: 48, shards: 380, boss: 1, d: 'She wrote down everyone who died, so that somebody would remember. When there was nobody left to write down, she began again from the top.', tip: 'When she fades, she is behind you. When the floor freezes, do not run. Jump.' },
  king: { n: 'King Oswin', hp: 1000, w: 26, h: 50, shards: 600, boss: 1, d: 'One soul was missing on the last evening. He knew which one. He had hidden it himself, in a grave with no name, and he has stood in front of the Heart ever since, so that it could never ask.', tip: 'Gold light only burns the living. Violet light only burns souls. Never be what the light is.' }
};
export const QUESTS = {
  gate: { n: 'The way out', steps: ['Look around. Somebody has a lantern.', 'The big gate to the east is locked. The key is somewhere in the crypts below.', 'Open the gate and face the Gravekeeper.', 'Use Soul Leap to climb out of the graveyard.', 'You reached the door to Hollowroot Forest.'], main: 1 },
  bell: { n: "The apprentice's bell", steps: ['Find the brass bell in the old bell tower, high above the graveyard to the west.', "Bring the bell back to the Gravekeeper's Apprentice.", 'The bell is home.'] },
  forest: { n: 'Under the green', steps: ['Find someone who lives in the forest.', 'A pale veil closes the road east of Lanternroot. The old loom, high above the village, may know the way through.', 'Dash through the veil, and cross the Thornway.', 'Old Briar is at rest. See what he was guarding.', 'You reached the drowned stair.'], main: 1 },
  jar: { n: 'A little light', steps: ['Find the Firefly Jar in the Underroot, below Lanternroot.', 'Bring the jar back to Old Wick.', 'Lanternroot has its light back.'] },
  sea: { n: 'What the water kept', steps: ['Find someone who still lives in the Sunken Kingdom.', 'The only way up is the old belfry, and it has no stairs left. The Drowned Choir, east of the Air Pocket, may teach you to climb.', 'Climb the belfry above the Air Pocket.', 'The bell is quiet. See what lies beyond it.', 'You reached a door that is warm to the touch.'], main: 1 },
  pearl: { n: 'Light under water', steps: ['Find the Lamp Pearl in the Undermarket, at the bottom of the Long Plunge.', 'Bring the pearl back to Sister Odile.', 'There is light in the Air Pocket again.'] },
  ash: { n: 'What the fire kept', steps: ['Find someone who still lives in the Ashen Depths.', 'The way down is sealed with black glass. The Silent Anvil, east of the Last Hearth, may teach you to break it.', 'Break the glass beneath the anvil, and follow the Long Flue down.', 'The forge is going out. See what lies beyond it.', 'You reached a door covered in frost.'], main: 1 },
  whistle: { n: 'End of the shift', steps: ["Find Bram's Tin Whistle in the Cold Store, under the black glass in the Last Hearth.", 'Bring the whistle back to Bram.', 'The shift is over.'] },
  frost: { n: 'What the cold kept', steps: ['Find someone who still lives in the Frozen Reliquary.', 'Ice as thick as a door closes the nave. The dark water at the bottom of the Blue Crevasse, east of the cloister, may help.', 'Melt the ice at the top of the crevasse, and cross the Long Nave.', 'The pages have stopped turning. See what lies beyond.', 'You reached the doors of the Soul Cathedral.'], main: 1 },
  locket: { n: 'One name', steps: ['Find the Frozen Locket in the Quiet Graves, under the black glass in the Processional.', 'Bring the locket back to Sexton Pell.', 'The grave has a name again.'] },
  soul: { n: 'One short', steps: ['Find someone who still keeps the evening in the Soul Cathedral.', 'Oriel spoke of a mirror at the bottom of the Crossing, east of the choir. It shows the other side of things.', 'Pass the golden wall at the top of the Crossing. The way to the throne goes through both worlds.', 'The king has let go. The Heart is behind his throne.', 'You came home. The Soulheart is beating.'], main: 1 },
  toy: { n: 'Something folded', steps: ['Find the Paper Crown. It is behind a golden wall at the bottom of the Crossing.', 'Bring the crown back to Oriel.', 'Oriel remembers who it was for.'] }
};
