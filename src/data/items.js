// ---------- what the skeleton can be made of. Stats are added together in systems/progress.js ----------
export const SLOTS = { skull: 'Skull', arms: 'Arms', ribs: 'Ribs', spine: 'Spine', hands: 'Hands', legs: 'Legs' };
export const STATS = { hp: 'health', soul: 'Soul Energy', dmg: 'attack damage', spd: '% move speed', asp: '% attack speed', gain: '% Soul from hits', burst: '% Soul Burst damage', reach: '% reach', charge: '% faster charge', frail: 'extra damage taken' };
export const BONES = {
  soulSkull: { n: 'Lost Soul Skull', slot: 'skull', r: 1, st: { soul: 33, gain: -10 }, ramp: 'frost', look: 'rune', d: 'Someone else kept their thoughts in here. There is still room.' },
  warriorArm: { n: "Warrior's Arm", slot: 'arms', r: 2, st: { dmg: 2, asp: -12 }, ramp: 'iron', d: 'Heavier than your whole body. It remembers how to win.' },
  ancientRibs: { n: 'Ancient Ribcage', slot: 'ribs', r: 2, st: { hp: 2, spd: -6 }, ramp: 'gold', d: 'Built to hold a much larger heart.' },
  hollowSpine: { n: 'Hollow Spine', slot: 'spine', r: 2, st: { burst: 60, hp: -1 }, ramp: 'spirit', d: 'Wind goes through it. So does soul, much too fast.' },
  diggerHands: { n: "Digger's Hands", slot: 'hands', r: 1, st: { reach: 18, charge: 25 }, ramp: 'old', d: 'Broad, patient hands. They buried most of the people you have met.' },
  swiftBones: { n: 'Swift Bones', slot: 'legs', r: 2, st: { spd: 14, dmg: -1 }, ramp: 'leaf', d: 'From something that was very good at leaving.' }
};
export const WEAPONS = {
  femur: { n: 'Old Femur', dmg: 5, rate: .3, reach: 23, d: 'The first thing you found. Possibly your own.' },
  spade: { n: 'Burial Spade', dmg: 8, rate: .46, reach: 28, d: 'Slow and wide. The edge has been sharpened by four hundred years of dirt.' }
};
export const CHARMS = {
  magnet: { n: 'Bone Magnet', cost: 1, d: 'Bone Shards fly to you from far away.', icon: 'gold' },
  collector: { n: 'Soul Collector', cost: 2, st: { gain: 45 }, d: 'Gain 45% more Soul Energy from hits.', icon: 'spirit' },
  fragile: { n: 'Fragile Heart', cost: 1, st: { hp: 3, frail: 1 }, d: 'Three more health, but every hit takes one more.', icon: 'blood' },
  breath: { n: 'Last Breath', cost: 2, d: 'Survive one deadly hit. Resting at an altar brings it back.', icon: 'frost' }
};
export const NOTCHES = 3;
export const ABILITIES = {
  tumble: { n: 'Tumble', key: 'dodge', d: 'Roll along the ground. Nothing can touch you while you are a ball.' },
  mend: { n: 'Mend', key: 'mend', d: 'Hold still and spend 33 Soul Energy to restore one health.' },
  burst: { n: 'Soul Burst', key: 'special', d: 'Spend 33 Soul Energy to blast everything close to you. It breaks shields.' },
  leap: { n: 'Soul Leap', key: 'jump', d: 'Jump once more in midair. Ledges that were out of reach are not any more.' }
};
export const MEMORIES = {
  hum: { t: 'A lullaby', d: 'Someone hummed while they put you together. They were not good at it. They did it every night.' },
  door: { t: 'The last door', d: 'A key turned from the outside. A voice said: "If the Heart stops, this one must not." Then footsteps, running.' },
  bell: { t: 'The bell', d: 'It rang once for every soul that came home. On the last day it rang, and rang, and then nobody came.' }
};
export const KEYITEMS = { cryptKey: { n: 'Yard Key', d: 'Opens the big gate of the Keeper\'s Yard.' }, bell: { n: 'Small Brass Bell', d: "It has a name scratched inside: Tam. The Gravekeeper's Apprentice was looking for this." }, map: { n: 'Map of the Forgotten Graveyard', d: 'Drawn by the Cartographer, who has not visited any of it.' } };
export const FOES = {
  crawler: { n: 'Bone Crawler', hp: 14, w: 16, h: 11, shards: 3, d: 'Leftovers that learned to walk. It turns around at ledges, and rushes anything in front of it.', tip: 'Jump over the rush and strike from behind.' },
  wisp: { n: 'Lost Wisp', hp: 9, w: 12, h: 13, shards: 3, d: 'A soul that never found its way back to the Soulheart. It shivers before it dives.', tip: 'Wait for the shiver, step aside.' },
  archer: { n: 'Grave Archer', hp: 13, w: 10, h: 20, shards: 5, d: 'Told to shoot at anything that moves. The order was never taken back.', tip: 'The line on the ground shows the shot before it comes.' },
  guard: { n: 'Hollow Guard', hp: 34, w: 13, h: 24, shards: 9, d: 'There is nobody in the armor. It is still very good at its job.', tip: 'The shield stops hits from the front. Strike after its swing, from above, from behind, or with Soul Burst.' },
  gravekeeper: { n: 'The Gravekeeper', hp: 380, w: 26, h: 44, shards: 120, boss: 1, d: 'He buried a kingdom by himself and then stood in front of the door, so that nothing would dig it up again.', tip: 'Jump the waves. When the ground moves, keep walking.' }
};
export const QUESTS = {
  gate: { n: 'The way out', steps: ['Look around. Somebody has a lantern.', 'The big gate to the east is locked. The key is somewhere in the crypts below.', 'Open the gate and face the Gravekeeper.', 'Use Soul Leap to climb out of the graveyard.', 'You reached the door to Hollowroot Forest.'], main: 1 },
  bell: { n: "The apprentice's bell", steps: ['Find the brass bell in the old bell tower, high above the graveyard to the west.', "Bring the bell back to the Gravekeeper's Apprentice.", 'The bell is home.'] }
};
