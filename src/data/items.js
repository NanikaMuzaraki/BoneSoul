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
  vesper: { n: 'Vesper Blade', dmg: 8, rate: .32, reach: 34, d: 'It was carried in front of the king at evening. Evening lasted a long time.' },
  needle: { n: 'Bone Needle', dmg: 3, rate: .15, reach: 20, d: 'A tailor\'s needle as long as your arm. It never stops, so neither do you.' },
  pike: { n: 'Grave Pike', dmg: 6, rate: .4, reach: 45, d: 'It kept people away from the king for six hundred years. It still keeps them away.' },
  maul: { n: 'Tomb Maul', dmg: 18, rate: .85, reach: 30, d: 'Made for closing tombs. One swing, and things stay closed.' },
  sling: { n: 'Rib Sling', dmg: 4, rate: .36, reach: 18, throw: 1, d: 'Every swing also throws a sharp little bone. Up close it is only a stick.' },
  flail: { n: 'Lantern Flail', dmg: 7, rate: .44, reach: 27, both: 1, d: 'A lantern on a chain. It swings all the way round, and hits what is behind you too.' }
};
// relics: always working once found, no notch needed. fx: a special effect, looked up with holds() in systems/progress.js
export const RELICS = {
  tooth: { n: "Gravedigger's Tooth", st: { dmg: 1 }, icon: 'bone', d: 'It bit through four hundred years of roots. Your strikes bite a little harder.' },
  seed: { n: 'Hollow Seed', st: { hp: 1 }, icon: 'leaf', d: 'Something is still growing inside it.' },
  feather: { n: 'Crow Feather', st: { spd: 6 }, icon: 'shade', d: 'It still remembers the wind.' },
  lens: { n: "Cartographer's Lens", st: { reach: 10 }, icon: 'iron', d: 'Everything looks a little closer through it, including the things you hit.' },
  drop: { n: 'Drop of the Old Sea', st: { gain: 15 }, icon: 'frost', d: 'It will not dry. It hums when you strike.' },
  chime: { n: 'Glass Chime', fx: 'dust', icon: 'spirit', d: 'It rings when something falls. Fallen things leave twice as much Grave Dust.' },
  heart: { n: 'Ember Heart', st: { burst: 25 }, icon: 'dragon', d: 'Still warm. Soul Burst hits a quarter harder.' },
  nail: { n: 'Coffin Nail', st: { charge: 20 }, icon: 'soot', d: 'It held a lid down for a long time. Heavy blows gather faster.' },
  glass: { n: 'Sand of the First Night', st: { asp: 8 }, icon: 'gold', d: 'An hourglass that has never finished. You strike a little faster.' },
  candle: { n: 'Stub of the Last Candle', st: { soul: 15 }, icon: 'flesh', d: 'It burned for the whole kingdom. It can hold a little more Soul Energy.' },
  halo: { n: 'Cracked Halo', st: { hp: 1 }, icon: 'gold', d: 'Somebody very good wore it. It has not decided about you yet.' },
  purse: { n: "The King's Purse", fx: 'greed', icon: 'blood', d: 'Empty, and hungry. Fallen things leave a quarter more Bone Shards.' }
};
// trinkets: small lost things for the Collector, who pays shards for them. Each player sells their own copy
export const TRINKETS = {
  button: { n: 'Gold Button', price: 60, icon: 'gold', d: 'From a coat that went to a very good party.' },
  doll: { n: 'Straw Doll', price: 80, icon: 'wood', d: 'Somebody made it a face, and then a smile.' },
  mitten: { n: 'Lost Mitten', price: 100, icon: 'blood', d: 'Only the left one. The right one is still looking.' },
  comb: { n: 'Coral Comb', price: 120, icon: 'flesh', d: 'It has combed hair, and seaweed, and once a very patient fish.' },
  gear: { n: 'Little Gear', price: 130, icon: 'iron', d: 'It turned something important. Nothing important turns any more.' },
  marble: { n: 'Blue Marble', price: 140, icon: 'frost', d: 'It has a whole sky inside it, folded very small.' },
  beads: { n: 'Prayer Beads', price: 160, icon: 'curse', d: 'Worn smooth by somebody who asked for the same thing every evening.' },
  spoon: { n: 'Silver Spoon', price: 180, icon: 'iron', d: 'It has a crown on the handle. Somebody important ate soup.' }
};
// materials: Grave Dust from everything you put down, Soul Embers from elites, bosses and the Bone Smith. Spent on weapon upgrades
export const MATS = { dust: { n: 'Grave Dust', d: 'Left behind by everything you put down. The Bone Smith works it into an edge.' }, ember: { n: 'Soul Ember', d: 'A spark of something strong. Elites and guardians leave them, and the Bone Smith makes them from dust.' } };
export const UPGRADES = [{ shards: 40, dust: 6, ember: 0 }, { shards: 90, dust: 12, ember: 1 }, { shards: 160, dust: 20, ember: 3 }]; // to +1, +2 and +3
export const DUST_PER_EMBER = 30;
export const sharper = (w, lv) => WEAPONS[w].dmg + (lv ? Math.max(lv, Math.round(WEAPONS[w].dmg * .15 * lv)) : 0); // damage of a weapon at an upgrade level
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
  shift: { n: 'Soul Shift', key: 'shift', d: 'Step into the other world, and back. Gold things are real in this one, and violet things in that one. It works in midair, and costs nothing.' },
  lung: { n: 'Tide Lung', key: 'down', d: 'Breathe the deep water. Dark water no longer floats you back up, and holding down dives.' },
  hook: { n: 'Lantern Hook', key: 'jump', d: 'Hold jump in the air near a hanging lantern to catch it. Lean to swing, and let go to fly.' },
  gale: { n: 'Gale Cloak', key: 'jump', d: 'Hold jump while you fall to glide. In rising air, the cloak carries you up.' },
  ember: { n: 'Ember Stride', key: '', d: 'Your bones remember the forge. Cooling slag holds you up, and does not burn.' }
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
// ---------- the world expansion: the Mossmere Grottos (step 1) ----------
Object.assign(KEYITEMS, {
  mossMap: { n: 'Map of the Mossmere Grottos', d: 'Linnet drew it on bark, so it bends but never tears. Your Quill fills in where you have walked.' },
  inkQuill: { n: "Surveyor's Quill", d: 'It writes by itself. Rest at an altar and it sketches the rooms you have walked onto every map you own.' }
});
Object.assign(RELICS, {
  lichen: { n: 'Lichen Locket', st: { gain: 10 }, icon: 'leaf', d: 'Something green is growing inside it, very slowly, out of your Soul.' },
  mossglass: { n: 'Mossglass Bead', st: { asp: 6 }, icon: 'spirit', d: 'Green glass with a bubble in it. The bubble moves when you swing, a little ahead of you.' },
  grotlamp: { n: 'Grotto Lantern', st: { reach: 6 }, icon: 'gold', d: 'Hob wove it from Grotto Moss. It hangs off your hip and lights the far end of every swing.' }
});
Object.assign(TRINKETS, { thimble: { n: 'Brass Thimble', price: 90, icon: 'gold', d: 'Somebody sewed with it for a very long time. There is a tooth mark on it.' } });
Object.assign(MATS, { moss: { n: 'Grotto Moss', d: 'It glows faintly and smells of rain. Everything in the Mossmere Grottos is covered in it. Hob weaves it, and Mister Penny buys it.' } });
Object.assign(FOES, {
  mossback: { n: 'Mossback', heavy: 1, hp: 46, w: 45, h: 33, big: 1.5, shards: 14, d: 'A shell the size of a cart, with something small and soft living under it. The lamp on its head is how it sees.', tip: 'The shell stops every hit from the front and from above. Get behind it, or hit the glowing bulb with a thrown bone to knock it over.' }
});
Object.assign(MEMORIES, { surveyor: { t: 'The city above', d: 'A drawing on the wall of a well: a city of bone stacked to the sky, and little lamps going up into it, one at a time, carried by people with long poles.' } });
export const MOSS_RECIPE = { shards: 120, moss: 10, relic: 'grotlamp' }; // Hob weaves the Grotto Lantern
export const MOSS_PRICE = 3; // Mister Penny pays this for each Grotto Moss
// ---------- the world expansion, phase 1: Hallowmere, the Marrow Quarry and Sallowfen ----------
Object.assign(KEYITEMS, {
  ossgateMap: { n: 'Map of the Ossein Gate', d: 'Printed on stiff card by a brass machine. Every room is labelled in the same tidy hand: PERMITTED, NOT PERMITTED, NOT PERMITTED.' },
  quarryMap: { n: 'Map of the Marrow Quarry', d: 'Drawn on a flat piece of bone, with every ledge marked twice, because Linnet fell off one.' },
  coastMaps: { n: 'The harbour chart bundle', d: 'Six charts tied with tarred string: the bay, the steeples, the reef, the fort, the isles and the deep. Ottoline would not split the bundle.' },
  hoarMap: { n: 'Map of the Hoarfrost Terraces', d: 'Drawn on frosted glass with a fingernail. It melts a little if you hold it too long.' },
  galeMap: { n: 'Map of the Galestep Heights', d: 'Drawn on a kite that crashed. The updraft is marked with an arrow and the words: HOLD ON TO SOMETHING.' },
  slagMap: { n: 'Map of the Slagfall Pits', d: 'The paper is scorched along one edge. The slag is marked in red, and the words: ONLY WITH THE RIGHT FEET.' },
  docksMap: { n: 'Map of the Tidewrack Docks', d: 'Drawn in grease pencil on a sailcloth. The deep water is shaded black, with a note: Linnet does not go in there.' },
  fenMap: { n: 'Map of Sallowfen', d: 'The ink ran where the paper got wet, so the bog looks a little bigger than it is. Not much bigger.' },
  pinChests: { n: "Linnet's Chest Pins", d: 'Little brass pins for your maps. Every chest you have not opened yet gets one, on the maps you own.' }
});
Object.assign(RELICS, {
  ledger: { n: 'Leaf of the Ledger', st: { soul: 10 }, icon: 'spirit', d: 'A page from the list of everyone waiting in Hallowmere. Near the bottom, one line has been left blank.' },
  chisel: { n: "Stonecutter's Chisel", st: { dmg: 1 }, icon: 'iron', d: 'It cut the city above out of the bones of something enormous. It has not lost its edge, or its appetite.' },
  fossil: { n: 'Fossil Heart', st: { hp: 1 }, icon: 'bone', d: 'Stone now, all the way through. Hold it long enough and it beats once.' },
  plumb: { n: "Mason's Plumb", st: { reach: 8 }, icon: 'gold', d: 'A weight on a string. Everything hangs straight from it, including your swing.' },
  mortar: { n: 'Pot of Bone Mortar', st: { charge: 15 }, icon: 'old', d: 'It sets hard in a breath. So do your heavy blows.' },
  willowisp: { n: 'Wisp in a Bottle', st: { soul: 10 }, icon: 'frost', d: 'A small light that got lost in the fog, and decided you were a better place to be lost in.' },
  sallowring: { n: 'Sallow Ring', st: { spd: 5 }, icon: 'leaf', d: 'Woven from willow that never stops moving. Neither do you, now.' },
  mourncloth: { n: 'Mourning Veil', st: { gain: 12 }, icon: 'curse', d: 'Hesper wore it for four hundred years. It is used to catching what falls.' },
  reedpipe: { n: 'Reed Pipe', st: { burst: 20 }, icon: 'wood', d: 'One long low note. Soul Burst carries it a little further.' },
  netknot: { n: "Sailor's Knot", st: { asp: 6 }, icon: 'wood', d: 'A knot that ties itself faster than you can think of it. Your hands have started doing the same.' },
  cinderbrand: { n: 'Cinder Brand', st: { dmg: 1 }, icon: 'soot', d: 'A smith marked every blade they were proud of with this. Now it marks you.' },
  kilnheart: { n: 'Heart of the Kiln', st: { hp: 1 }, icon: 'dragon', d: 'It still glows when you hold it. It glows a little brighter when you are hurt, as if it is trying.' },
  galefeather: { n: 'Gale Feather', st: { spd: 6 }, icon: 'spirit', d: 'From a bird that lived up where the wind starts. It still wants to go somewhere fast.' },
  eyrieband: { n: 'Eyrie Band', st: { reach: 10 }, icon: 'gold', d: 'A ring of beaten brass the kite flyers wore, to tell their strings apart. Yours reaches a little further now.' },
  frostpearl: { n: 'Font Pearl', st: { soul: 12 }, icon: 'frost', d: 'It formed at the bottom of a frozen font, out of prayers nobody finished.' },
  rimecrown: { n: 'Rime Circlet', st: { gain: 15 }, icon: 'frost', d: 'Worn by whoever reached the summit first each winter. Nobody has worn it for a long time.' },
  saltcharm: { n: 'Salt Charm', st: { asp: 8 }, icon: 'frost', d: 'A knot of salt that never dissolves, tied by a sailor for luck. The sailor did not need it in the end.' },
  lampwick: { n: 'Drowned Wick', st: { charge: 12 }, icon: 'spirit', d: 'A lamp wick from the bottom of the wreck. Wet through, and it still lights the moment you hold it.' },
  wardenring: { n: 'Warden\'s Ring', st: { hp: 1 }, icon: 'gold', d: 'Worn by the keeper of the Ossein Gate. It made him feel very sure of himself. Now it does the same for you.' },
  polelamp: { n: 'Pole Lamp', st: { reach: 8 }, icon: 'gold', d: 'The little lamp from the end of a Lamplighter\'s pole. Your weapon seems to reach a touch further in its light.' },
  roadboots: { n: 'Road Boots', st: { spd: 5 }, icon: 'iron', d: 'Hobnailed, and broken in by somebody else. Wendel swears they walk on their own if you let them.' },
  tallycharm: { n: 'Tally Charm', st: { gain: 10 }, icon: 'gold', d: 'A string of knots, one for every sale Wendel ever made. It keeps count of the soul you gather too.' },
  tarcord: { n: 'Tarred Cord', st: { reach: 6 }, icon: 'iron', d: 'Rope from Moll\'s boathouse, tarred so often it is half stone. Wrapped round a handle, it lends a little reach.' },
  saltjar: { n: 'Salt Jar', st: { soul: 10 }, icon: 'spirit', d: 'Moll keeps a pinch of the old sea in it. It holds a little more soul than it should.' },
  beaconglass: { n: 'Beacon Glass', st: { reach: 6 }, icon: 'gold', d: 'A piece of the lighthouse lens, ground down by Tamsin. Everything looks a little closer through it.' },
  blackpearl: { n: 'Black Basin Pearl', st: { soul: 15 }, icon: 'shade', d: 'It grew around a soul that sank to the bottom of the harbour. The soul is still in there, and does not mind sharing.' }
});
Object.assign(TRINKETS, {
  pail: { n: 'Tin Lunch Pail', price: 110, icon: 'iron', d: 'A quarry worker never came back for lunch. The lunch did not wait either.' },
  whistlereed: { n: 'Reed Whistle', price: 100, icon: 'wood', d: 'It plays one note, and the frogs answer. There are no frogs any more. It still plays.' },
  shellcomb: { n: 'Shell Comb', price: 120, icon: 'old', d: 'Carved from one big shell. Nobody on the cliffs had any hair. They combed anyway.' },
  windchime: { n: 'Wind Chime', price: 140, icon: 'gold', d: 'Six bone tubes on a string. It rings in wind that is not there. Mister Penny says that is the point.' },
  tongs: { n: "Smith's Tongs", price: 130, icon: 'iron', d: 'Long enough to reach into a furnace. Mister Penny wants them for reasons he will not explain.' },
  bottle: { n: 'Message in a Bottle', price: 120, icon: 'frost', d: 'The cork is sealed with wax. Mister Penny says the message is worth more unread.' }
});
Object.assign(FOES, {
  warder: { n: 'Gate Warder', hp: 32, w: 12, h: 25, shards: 9, d: 'It kept the Ossein Gate for the Lamplighters, and it still asks every soul for a name. Nobody has the right one.', tip: 'It lifts the pole high before it sweeps, and the sweep reaches over its head. Tumble through, or strike from behind.' },
  linkboy: { n: 'Linkboy', hp: 14, w: 10, h: 15, shards: 6, d: 'A boy who carried a torch ahead of the Lamplighters so they never had to see the dark. It keeps its distance, and its torch.', tip: 'It backs away and throws sparks in an arc. Close the gap between throws.' },
  cantor: { n: 'Cantor', hp: 26, w: 12, h: 23, shards: 8, d: 'It sang the names of souls as they were rung home. It sings them still, very slowly, and they hurt.', tip: 'Its notes drift slowly and bob. Weave between them, then strike while it draws breath.' },
  bellwraith: { n: 'Bell Wraith', hp: 22, w: 14, h: 18, fly: 1, shards: 8, d: 'A small bell that rang for so long it forgot how to stop. The ringing shakes anything nearby apart.', tip: 'It shivers before it rings. Back away from the ring, and hit it when it goes quiet.' },
  cogwheel: { n: 'Cogwheel', heavy: 1, hp: 34, w: 16, h: 16, shards: 9, d: 'A gear from the machine that kept the Heart beating. It came loose, and it has been rolling ever since.', tip: 'It braces before it rushes. Jump over it as it comes, and hit it while it spins down.' },
  tinker: { n: 'Tinker', hp: 16, w: 12, h: 12, fly: 1, shards: 7, d: 'A brass bird that fixed the Gearwork. With nothing left to fix, it drops its bolts on whoever is underneath.', tip: 'It stops right over you before it drops a bolt. Keep moving.' },
  vaultkeeper: { n: 'Vaultkeeper', heavy: 1, hp: 52, w: 22, h: 30, big: 1.3, shards: 15, d: 'It keeps the names the Lamplighters took. It has never once opened a vault to give one back.', tip: 'When it raises both fists, the floor is about to shake both ways. Jump the waves.' },
  pickwight: { n: 'Pickwight', hp: 24, w: 12, h: 21, shards: 7, d: 'A quarry worker who kept working after everything else stopped. It throws its pick at anything that interrupts.', tip: 'Far away it throws, close by it swings. It always winds up first. Step in after the throw.' },
  dockhand: { n: 'Dockhand', hp: 22, w: 12, h: 21, shards: 7, d: 'Still waiting for a ship that sank with the harbour. It hooks anything that comes too close to the water.', tip: 'It draws the hook back first, then thrusts low. Jump over the hook and strike.' },
  bargeman: { n: 'Bargeman', heavy: 1, hp: 44, w: 24, h: 30, big: 1.3, shards: 14, d: 'He towed the barges up the canal until the canal was under the sea. He still has the anchor.', tip: 'When he heaves the anchor up, get ready to jump. The slam runs along the floor both ways.' },
  slagling: { n: 'Slagling', hp: 18, w: 14, h: 12, fly: 1, shards: 6, d: 'A lump of slag that cooled with something inside it. It is still warm, and so is its temper.', tip: 'It only comes up to spit. Hit it while it is up, or wait for the glob to land.' },
  cinderhulk: { n: 'Cinderhulk', heavy: 1, hp: 48, w: 30, h: 22, big: 1.3, shards: 14, d: 'A furnace the smiths forgot to put out. It walked off on its own, looking for something to melt.', tip: 'When it lowers its head, step aside and let it hit the wall. Watch for the embers that fall after.' },
  kite: { n: 'Bone Kite', hp: 14, w: 14, h: 12, soft: 1, fly: 1, shards: 6, d: 'Somebody flew it from the heights a long time ago and let go of the string. It never came down.', tip: 'It hangs still to line you up before it dives. Step aside, and strike it while it climbs back.' },
  gustwarden: { n: 'Gustwarden', hp: 34, w: 14, h: 24, fly: 1, shards: 12, d: 'An empty hood that keeps the wind on the heights. It does not like visitors, and it has a lot of wind.', tip: 'It gathers before it throws. The rings come three at a time: high, middle and low. Find the gap.' },
  skater: { n: 'Rime Skater', hp: 24, w: 12, h: 20, shards: 8, d: 'The monks of the terraces skated to their prayers when the paths froze. Some never stopped.', tip: 'It crouches before it rams, and it cannot turn while ramming. Jump it, then strike its back.' },
  bogmaw: { n: 'Bogmaw', hp: 26, w: 22, h: 13, shards: 7, d: 'A mouth that lives at the bottom of the bog, and comes up for whatever casts a shadow on the water.', tip: 'Bubbles mean it is coming. Step back, and strike it while it lies on the surface.' }
});
Object.assign(MEMORIES, {
  bay: { t: 'The lamp carriers', d: 'A line of lamps going down the harbour wall, one carrier to the next. At the end, the last carrier holds the lamp out over the water, and lets go.' },
  hoar: { t: 'The terraces in winter', d: 'Monks on skates, gliding between the frozen gardens with lanterns. One of them stops, looks up at the city, and keeps skating.' },
  kites: { t: 'The kite flyers', d: 'Children on the heights with kites, the strings running up into the clouds. They are trying to reach the city. One string goes slack, and nobody says anything.' },
  pour: { t: 'The pour', d: 'The forges above, at full heat. Every evening the smiths tipped what they could not use over the edge, and it fell, glowing, for a long time.' },
  poles: { t: 'The poles', d: 'A long line of Lamplighters coming down the great stair, each with a soul hanging from a hook at the end of a pole, glowing like a lantern. Nobody is smiling, and nobody is in a hurry.' },
  harbour: { t: 'The last ship', d: 'A ship full of lanterns, leaving the harbour for the open sea. Everyone on the wharf is waving. The water is already up to their knees.' },
  queue: { t: 'The line', d: 'A long line of lights on a long stair, all the way up into the dark. You are near the back. Someone ahead turns round and waves.' }
});
Object.assign(QUESTS, { hallow: { n: 'The city of the dead', steps: ['Hallowmere is nearly empty. Old Sorrel thinks people lost out in the wilds would come home, if someone found them.', 'One tomb in Hallowmere is lit again.', 'Two tombs in Hallowmere are lit again.', 'Three tombs in Hallowmere are lit again. Old Sorrel is counting.', 'Four tombs in Hallowmere are lit again, and the lamp keeper keeps the street bright.'] } });

// ---------- the city of bone, phase 3: the Lamplighters' Ward, the Choir of Hollow Bells, the Gearwork Marrow and the High Strongvaults ----------
Object.assign(KEYITEMS, {
  wardMap: { n: "Map of the Lamplighters' Ward", d: 'Every street of the Ward. The good houses are inked in gold and the rest are in pencil.' },
  choirMap: { n: 'Map of the Choir of Hollow Bells', d: 'Printed on a hymn sheet. The rooms sit where the notes should be.' },
  gearMap: { n: 'Map of the Gearwork Marrow', d: 'A diagram of the machine, with arrows. Most of the arrows go round in circles.' },
  vaultMap: { n: 'Map of the High Strongvaults', d: 'Every room is stamped NOT FOR THE PUBLIC, twice, in red.' }
});
Object.assign(RELICS, {
  wickcharm: { n: 'Wick Charm', st: { soul: 10 }, icon: 'gold', d: 'A twist of old wick, knotted for luck. Lamplighters tied one to every pole. It still smells of smoke and patience.' },
  canalcoin: { n: 'Canal Coin', st: { gain: 10 }, icon: 'iron', d: 'Thrown into the canal for a wish, back when it had water. The wish was probably for more coins.' },
  lampseal: { n: "Lamplighter's Seal", st: { dmg: 1 }, icon: 'gold', d: 'A heavy ring with a lamp cut into it. Whoever wore it was allowed to say no to souls. You hit a little harder with it on.' },
  clapper: { n: 'Bell Clapper', st: { burst: 10 }, icon: 'iron', d: 'The tongue of a bell that rang a soul home every hour for a thousand years. It has a lot of ringing left in it.' },
  hushcloth: { n: 'Hush Cloth', st: { soul: 10 }, icon: 'shade', d: 'Wrapped round a bell to keep it quiet at night. Souls gather a little more readily in the quiet.' },
  oilcan: { n: 'Oil Can', st: { spd: 5 }, icon: 'iron', d: 'A long thin spout and one drop left. Your joints have never moved so smoothly.' },
  cogcharm: { n: 'Cog Charm', st: { charge: 12 }, icon: 'iron', d: 'A small gear on a string. It turns by itself when you hold a strike, as if it wants to help.' },
  ledgerweight: { n: 'Ledger Weight', st: { dmg: 1 }, icon: 'old', d: 'A lead weight that held the great ledger open at the right page. It is heavier than it looks, and so are you.' },
  namestone: { n: 'Name Stone', st: { hp: 1 }, icon: 'spirit', d: 'A smooth stone with a name on it, warm to the touch. It is not your name. You keep it anyway, for whoever it was.' },
  provostseal: { n: "Provost's Seal", st: { reach: 6 }, icon: 'gold', d: 'The seal that stamped every taken name. Holding it, your arm feels longer, as arms do when they are used to reaching for things that are not theirs.' },
  warmbrick: { n: 'Warm Brick', st: { hp: 1 }, icon: 'soot', d: 'Mother Tallow keeps these in the oven and lends them to guests for their beds. This one never comes back. She knows.' },
  chimecharm: { n: 'Chime Charm', st: { burst: 10 }, icon: 'spirit', d: 'Three tiny bells on a ring. Brother Tollan tuned them himself. They ring true, which he says is rarer than it sounds.' },
  springcoil: { n: 'Spring Coil', st: { spd: 5 }, icon: 'iron', d: 'Fennick wound it too tight on purpose. It puts a little bounce in your step.' },
  inkpot: { n: 'Inkpot', st: { gain: 10 }, icon: 'shade', d: 'Iva says the ink was used to write down taken names. She says it is only fair that it should give something back.' }
});
Object.assign(MEMORIES, {
  market: { t: 'Market day', d: 'The Ward on a market morning. Lamps hung from every stall, and souls stopped to warm their hands before the long climb up. Nobody was in a hurry. There was time, then.' },
  hallofpoles: { t: 'The vow', d: 'A row of new Lamplighters kneeling in a long hall, each handed a pole with a hook at the end. A voice: "Carry every soul. Drop none. Judge none." Somebody later crossed out the last two words.' },
  bells: { t: 'Rung home', d: 'A bell rang once for every soul carried up to the Heart. On busy nights the whole Choir rang without stopping, and the city could not sleep, and did not mind.' },
  gears: { t: 'The beat', d: 'Deep in the Marrow, a great wheel turned once for every beat of the Heart. A small brass bird sat on the axle and listened, in case it ever missed one.' },
  vaultnames: { t: 'The taken names', d: 'A clerk at a long desk, writing down a name, then folding the paper and posting it into a slot in the wall. The soul who owned the name stood very still, and then forgot why it had come.' }
});
Object.assign(QUESTS, { ward: { n: 'Empty houses on Wickstreet', steps: ['Mother Tallow says three houses on Wickstreet have stood empty since the Heart stopped. Their people went up into the city and never came down.', 'One house on Wickstreet is lit again.', 'Two houses on Wickstreet are lit again.', 'All three houses on Wickstreet are lit again. Mother Tallow has run out of soup bowls.'] } });

// ---------- phase 4: the Lantern Hollows, the Rootdeep, and the far coast (the Drowned Steeples, the Glasscoral Reef, Fort Brinewall and the Shellwrack Isles) ----------
Object.assign(KEYITEMS, {
  hollowsMap: { n: 'Map of the Lantern Hollows', d: 'Drawn in candle soot on a scrap of lampshade. The dark rooms are left blank, which is most of them.' },
  rootdeepMap: { n: 'Map of the Rootdeep', d: 'Scratched onto a flat root with a thumbnail. The roots on the map have grown a little since it was drawn.' }
});
Object.assign(RELICS, {
  wickstub: { n: 'Wick Stub', st: { soul: 10 }, icon: 'gold', d: 'The end of a candle that burned for a soul nobody came to collect. It gives what it has left to you.' },
  hollowglass: { n: 'Hollow Glass', st: { reach: 6 }, icon: 'frost', d: 'A lens from a lantern that hung in the Hollows. Look through it and everything seems one step nearer.' },
  taproot: { n: 'Taproot', st: { hp: 1 }, icon: 'leaf', d: 'The deepest root of the city of bone. It holds you up the way it holds up everything else.' },
  rootring: { n: 'Root Ring', st: { spd: 5 }, icon: 'wood', d: 'A thin root that grew into a perfect ring. It is always reaching for somewhere, and so are your feet.' },
  grubsilk: { n: 'Grub Silk', st: { charge: 12 }, icon: 'old', d: 'Spun by a burrower before it went to sleep. It tightens when you hold a blow, and lets go all at once.' },
  weathervane: { n: 'Drowned Weathervane', st: { spd: 5 }, icon: 'iron', d: 'It still turns, under the water, to point at a wind that has not blown for a thousand years.' },
  drownedbell: { n: 'Drowned Bell', st: { burst: 12 }, icon: 'gold', d: 'Rung once under the sea, the sound took a hundred years to reach the shore. Soul Burst carries a little of it.' },
  tidemark: { n: 'Tidemark Stone', st: { gain: 10 }, icon: 'rock', d: 'A stone from the steeple wall, ringed with every height the sea has reached. It keeps count of what you gather.' },
  coralknife: { n: 'Coral Knife', st: { dmg: 1 }, icon: 'blood', d: 'Grown, not made. The reef sharpened it slowly, for its own reasons.' },
  glasspearl: { n: 'Glass Pearl', st: { soul: 12 }, icon: 'frost', d: 'The reef makes pearls out of whatever falls into it. This one was a soul, once, and it is still bright.' },
  brightscale: { n: 'Bright Scale', st: { asp: 8 }, icon: 'spirit', d: 'A scale from a fish that swam faster than its own light. Your hands have begun to do the same.' },
  brinemedal: { n: 'Brinewall Medal', st: { hp: 1 }, icon: 'gold', d: 'Given to every soldier who held the wall for a hundred years. Captain Hask has eleven of them.' },
  gunnerscord: { n: "Gunner's Cord", st: { reach: 8 }, icon: 'iron', d: 'A long cord from the fort guns, stiff with salt. Wrapped round a handle, it lends it reach.' },
  spiralshell: { n: 'Spiral Shell', st: { soul: 12 }, icon: 'old', d: 'Hold it to your skull and you hear the sea. Hold it longer and you hear someone in it, humming.' },
  wrackcharm: { n: 'Wrack Charm', st: { gain: 12 }, icon: 'wood', d: 'Knotted from wreck rope by somebody waiting for a ship. The ship never came. The charm still gathers.' },
  tideglass: { n: 'Tide Glass', st: { charge: 12 }, icon: 'frost', d: 'An hourglass full of sea water instead of sand. Time pours through it slowly, and then all at once.' }
});
Object.assign(FOES, {
  wickling: { n: 'Wickling', like: 'fuse', hp: 14, w: 11, h: 15, shards: 6, d: 'A candle lit for a lost soul, that went looking for the soul itself. It found you instead.', tip: 'When its flame jumps up, run, or knock it away.' },
  burrower: { n: 'Burrower', like: 'crab', heavy: 1, hp: 34, w: 20, h: 13, shards: 8, d: 'A grub that eats the roots of the city, very slowly. The city has noticed, and does not mind.', tip: 'It rears up before it charges. Jump it, then strike its back.' },
  bellfish: { n: 'Bellfish', like: 'eel', hp: 20, w: 16, h: 10, soft: 1, fly: 1, shards: 7, d: 'A fish that swam into a drowned bell and never swam out. It rings when it is cross.', tip: 'It rings, then darts in a straight line. Step out of the way.' },
  glassjelly: { n: 'Glass Jelly', like: 'jelly', hp: 24, w: 14, h: 14, soft: 1, fly: 1, shards: 8, d: 'The reef grows glass. The glass learned to swim.', tip: 'It shimmers before it shocks. Hit it, then back away.' },
  brineguard: { n: 'Brinewall Guard', like: 'guard', heavy: 1, hp: 36, w: 13, h: 24, shards: 10, d: 'It held the wall against the sea for a thousand years. The sea won. Nobody has told it.', tip: 'The shield stops hits from the front. Strike after it swings.' },
  hermit: { n: 'Shell Hermit', like: 'crab', heavy: 1, hp: 40, w: 20, h: 15, shards: 10, d: 'A skeleton that crawled into a shell to wait out a storm. The storm ended. It liked the shell.', tip: 'The shell stops hits from above. Let it rush past, then strike.' }
});
Object.assign(MEMORIES, {
  wicks: { t: 'A light in the window', d: 'A long hall of candles, one for every soul that had not come home yet. A small skeleton lit a new one every night, and never let any go out.' },
  roots: { t: 'The first bone', d: 'Before the city, a single bone in the dark, very large, half buried. Roots grew around it, then more bones, and then, slowly, a city.' },
  steeples: { t: 'The last service', d: 'A church full of souls, singing, while the water came in under the door. Nobody stopped. The bells rang on after the singing did.' },
  reef: { t: 'Glass gardens', d: 'Divers with lanterns drifting over the reef, picking glass flowers for the city. One holds a flower up to the light, and it is full of tiny moving colours.' },
  fort: { t: 'Hold the wall', d: 'A line of soldiers on a sea wall, shields up, as a grey wave the size of a mountain comes in. The captain does not tell them to run. Nobody runs.' },
  isles: { t: 'The wreckers\' fire', d: 'A fire on a little island, lit to bring ships home. A ship sees it, and turns, and comes in safely. The fire keeper waves until it is gone.' }
});

// ---------- phase 5: the Inkwell Galleries, the Summit Crown, the Undertow, the hidden bosses and the last endings ----------
Object.assign(ABILITIES, {
  truesight: { n: 'Truesight Bell', key: 'use', d: 'A small bell that rings true. Ring it where the stone sounds hollow, and hidden walls stop pretending. Some things that sleep will hear it too.' }
});
Object.assign(KEYITEMS, {
  inkMap: { n: 'Map of the Inkwell Galleries', d: 'Copied out by hand from a map that was itself copied out by hand. Somewhere along the way a whole room was left out. It has been added in the margin.' },
  ordealMap: { n: "Map of the Bonecarver's Ordeal", d: 'Seven rooms, cut into a flat piece of bone. The carver has scratched a small face beside each one. None of them are smiling.' },
  crownMap: { n: 'Map of the Summit Crown', d: 'Gold leaf on black paper. At the very top, a small lamp is drawn, and under it: THE LAST ONE.' }
});
Object.assign(RELICS, {
  quillpen: { n: "Archivist's Quill", st: { reach: 6 }, icon: 'shade', d: 'It wrote down a hundred thousand lives. Your arm seems to reach a little further, as if it has more to write.' },
  blotter: { n: 'Ink Blotter', st: { gain: 12 }, icon: 'shade', d: 'It soaked up every mistake in the Galleries for a thousand years. It soaks up soul just as well.' },
  gildleaf: { n: 'Gold Leaf', st: { soul: 12 }, icon: 'gold', d: 'Peeled from the summit walls. It is thinner than a thought, and it holds a surprising amount.' },
  aurelring: { n: "Lamplighter's Signet", st: { dmg: 1 }, icon: 'gold', d: 'Every Lamplighter had one. This one was never worn. Its owner refused the pole.' },
  tidebell: { n: 'Tide Bell', st: { burst: 12 }, icon: 'frost', d: 'It rings by itself when the tide turns. Down here, the tide is always turning.' },
  drownedlamp: { n: 'Drowned Lamp', st: { hp: 1 }, icon: 'spirit', d: 'A lamp carrier held it up until the very last moment. It is still held up, a little, by something.' },
  rootheart: { n: 'Heart of the Root Mother', st: { hp: 1 }, icon: 'leaf', d: 'It beats very slowly, once a day. It is in no hurry. It has never been in a hurry.' },
  ninthwick: { n: 'The Ninth Wick', st: { soul: 15 }, icon: 'gold', d: 'The last lamp of the Lamplighters, kept burning for nine hundred years by one who would not let it go out.' },
  provostchain: { n: "Provost's Chain", st: { charge: 15 }, icon: 'gold', d: 'The chain of office. It is very heavy. The Provost wore it every day, and never once complained, out loud.' },
  truename: { n: 'Your Name', st: { gain: 15 }, icon: 'bone', d: 'A short name. It fits.' }
});
Object.assign(FOES, {
  inkblot: { n: 'Inkblot', like: 'jelly', hp: 24, w: 14, h: 14, soft: 1, fly: 1, shards: 8, d: 'A drop of ink that fell on the wrong page and blotted out a life. It has been looking for another ever since.', tip: 'It trembles before it splashes. Hit it, then step away.' },
  scrivener: { n: 'Scrivener', like: 'acolyte', hp: 26, w: 12, h: 22, fly: 1, shards: 9, d: 'A clerk who copied the record. It floats a little above the floor, the way clerks do when nobody is watching.', tip: 'It points before it throws three nibs. Close in while it writes.' },
  aureate: { n: 'Aureate', like: 'warder', hp: 38, w: 12, h: 26, shards: 11, d: 'A Lamplighter of the summit, all gold and no face. It still asks for your name, and it still does not like the answer.', tip: 'It swings its pole wide. Step in after.' },
  drownling: { n: 'Drownling', like: 'eel', hp: 24, w: 16, h: 9, soft: 1, fly: 1, shards: 8, d: 'A soul that fell from the city and sank. It is not angry. It only wants to hold on to someone.', tip: 'It lines up, then darts. Move off its line.' },
  mother: { n: 'The Root Mother', hp: 1100, w: 40, h: 40, shards: 700, boss: 1, d: 'Everything in the Rootdeep grew from her. She has been asleep since the Heart stopped, and she does not like being woken.', tip: 'Roots come up where you stand. Keep moving, and hit her when she lifts her head to breathe.' },
  ninth: { n: 'The Ninth Lamplighter', hp: 1200, w: 26, h: 52, shards: 760, boss: 1, d: 'There were eight lamps for the eight districts, and one more that nobody spoke of. Its keeper never put it down.', tip: 'The lantern swings wide and the fire follows it. When the keeper fades, look behind you.' },
  provost: { n: 'Provost Aurel', hp: 1300, w: 28, h: 54, shards: 850, boss: 1, d: 'The last Lamplighter, and the one who decided. He kept the light for the city, and told himself it was the same as keeping it for everyone.', tip: 'Gold falls in lines. Stand between them. When he raises the crown, get away from the middle.' },
  nameless: { n: 'The Nameless', hp: 1500, w: 22, h: 44, shards: 1000, boss: 1, d: 'The soul King Oswin hid, in a grave with no name. It has had a very long time to forget who it was. It looks a lot like you.', tip: 'It fights the way every boss fought. You have seen all of it before.' }
});
Object.assign(MEMORIES, {
  record: { t: 'The record', d: 'A great book on a lectern, and a clerk turning the pages. On one page there is a small drawing of a skeleton, and a line through the name. The line is very neat.' },
  lastlamp: { t: 'The last lamp', d: 'A Lamplighter at the top of the city, holding up a lamp in the wind. Down below, a long line of small lights waits on the stair. The Lamplighter does not lower the lamp.' },
  longtide: { t: 'The long tide', d: 'Souls falling from the city like snow, down into the sea. The sea takes them gently. Far below, they are still holding hands.' }
});
