'use strict';
// ---------- floors, story, quests, achievements, shrines, events ----------
const FLOORS = [
  { n: 'Forgotten Graveyard', sub: 'The Outer Graves', biome: 'grave', rooms: 10, foes: ['zombie', 'warrior', 'archer', 'hound'], boss: 'gnaw', hp: 1.1, dmg: 1.2 },
  { n: 'Forgotten Graveyard', sub: "The Warden's Rest", biome: 'grave', rooms: 11, foes: ['zombie', 'warrior', 'archer', 'hound', 'ghost'], boss: 'warden', hp: 3, dmg: 2.7 },
  { n: 'Ancient Crypt', sub: 'The Upper Vaults', biome: 'crypt', rooms: 11, foes: ['warrior', 'spider', 'mage', 'guardian', 'ghost', 'archer'], boss: 'golemBoss', hp: 6.5, dmg: 5 },
  { n: 'Ancient Crypt', sub: 'The Hall of Oaths', biome: 'crypt', rooms: 12, foes: ['spider', 'mage', 'guardian', 'golem', 'knight', 'ghost'], boss: 'cursedKnight', hp: 11, dmg: 8.2 }
];
const INTRO = [
  'Long ago, a kingdom found the Eternal Soul, and tried to conquer death with it.',
  'It half worked. Its people became monsters. Its rulers became kings of nothing.',
  'Tonight, in a grave nobody remembers digging, something very small wakes up.',
  'It has no memories, no equipment, and barely enough bones to stand. But it can absorb souls.'
];
const MEMORIES = [
  { t: 'A lullaby', d: 'You remember being hummed to. The humming had an echo, like a throne room does.' },
  { t: 'The small coffin', d: 'It was built in a hurry, by a carpenter who was crying. There was gold leaf on the inside, where no one would see.' },
  { t: 'The procession', d: 'Soldiers walked beside you. The one in front would not turn around. His armor was new then.' },
  { t: 'The experiment', d: '"Smaller vessels hold the soul better," someone said. Someone else said your name, and left the room.' },
  { t: "The Warden's order", d: '"Nothing leaves this graveyard." You had always thought he was keeping monsters in. He was keeping the kingdom out.' },
  { t: 'The oath', d: 'A knight knelt and swore to guard the heir until death. Nobody told him death would not be the end of it.' },
  { t: 'The crown', d: 'It was far too big. It slid over your eyes and everyone laughed, even the king.' },
  { t: 'The Eternal Soul', d: 'They looked for it for a hundred years. They had already put it somewhere safe. It is glowing in your ribcage.' }
];
const KEEPER_LINES = [
  ['Oh. You are up. That is not supposed to happen.', 'Throw your skull at cracked walls. Trust an old man who has lost his own head twice.'],
  ['The Warden is just past here. Big sword. When the ground glows, do not be there.', 'He guards the gate. He has forgotten from whom.'],
  ['Watch the golem when it charges. It never learned to stop for walls.', 'Its plates shrug off blades. A good skull to the chest is another matter.'],
  ['The last knight kept his oath too well. Get behind his shield.', 'He will know you, I think. It will not stop him.']
];
const QUESTS = [
  { id: 'steps', n: 'First Steps', d: 'Defeat 5 enemies', k: 'kills', g: 5, rw: { bones: 15 } },
  { id: 'collector', n: 'Bone Collector', d: 'Collect 60 bone fragments', k: 'bones', g: 60, rw: { item: 1 } },
  { id: 'evolve', n: 'Evolution Begins', d: 'Reach Stage 2', k: 'stage', g: 2, rw: { cons: 'health', n: 2 } },
  { id: 'awakening', n: 'Soul Awakening', d: 'Absorb 100 souls', k: 'souls', g: 100, rw: { mutation: 1 } },
  { id: 'toss', n: 'Keep Your Head', d: 'Hit 30 enemies with Skull Toss', k: 'skullHits', g: 30, rw: { skull: 1 } },
  { id: 'warden', n: 'Graveyard Guardian', d: 'Defeat the Graveyard Warden', k: 'warden', g: 1, rw: { bones: 60 } },
  { id: 'elites', n: 'Bigger Bones', d: 'Defeat 4 elite enemies', k: 'elites', g: 4, rw: { item: 2 } },
  { id: 'oath', n: 'The Last Oath', d: 'Defeat the Cursed Knight', k: 'cursedKnight', g: 1, rw: { bones: 100 } }
];
const ACHS = [
  { id: 'first', n: 'Rattled', d: 'Defeat your first enemy', t: (s) => s.kills >= 1 }, { id: 'hundred', n: 'Bone Pile', d: 'Defeat 250 enemies in total', t: (s, S) => S.total.kills >= 250 },
  { id: 'walker', n: 'Standing Tall', d: 'Become a Bone Walker', t: s => s.stage >= 2 }, { id: 'apex', n: 'Apex Undead', d: 'Reach a final form', t: s => s.stage >= 5 },
  { id: 'allapex', n: 'Fourfold', d: 'Discover all four final forms', t: (s, S) => ['knight5', 'mage5', 'assassin5', 'berserker5'].every(f => S.forms[f]) },
  { id: 'warden', n: 'Gate Crasher', d: 'Defeat the Graveyard Warden', t: s => s.warden }, { id: 'golem', n: 'Rubble', d: 'Defeat the Ancient Bone Golem', t: s => s.golemBoss }, { id: 'knight', n: 'Oathbreaker', d: 'Defeat the Cursed Knight', t: s => s.cursedKnight },
  { id: 'legend', n: 'Museum Piece', d: 'Find a legendary item', t: s => s.legend }, { id: 'synergy', n: 'Chemistry', d: 'Trigger a mutation synergy', t: s => s.syn },
  { id: 'secret', n: 'Hollow Wall', d: 'Find a secret room', t: s => s.secret }, { id: 'memory', n: 'I Remember', d: 'Recover all memories', t: (s, S) => S.memories.length >= MEMORIES.length },
  { id: 'headless', n: 'Headless', d: 'Land 100 skull hits in one run', t: s => s.skullHits >= 100 }, { id: 'swift', n: 'Early Grave', d: 'Finish a run in under 25 minutes', t: s => s.won && s.time < 1500 }
];
const SHRINES = [
  { n: 'Shrine of the Fang', st: { dmgP: 15 }, d: '+15% attack until the next floor' }, { n: 'Shrine of the Shell', st: { res: 15 }, d: '15% damage reduction until the next floor' },
  { n: 'Shrine of the Wind', st: { spdP: 12, asP: 12 }, d: '+12% move and attack speed until the next floor' }, { n: 'Shrine of the Well', st: { soulP: 40, magP: 15 }, d: '+40% soul absorption and +15% ability power until the next floor' }
];
const EVENTS = [
  { id: 'bones', n: 'Bone Storm', d: 'Enemies drop twice the bones here' }, { id: 'souls', n: 'Soul Surge', d: 'Enemies release twice the souls here' }, { id: 'horde', n: 'Monster Migration', d: 'A large group is passing through' },
  { id: 'rare', n: 'Rare Creature', d: 'Something unusual is in here' }, { id: 'cursed', n: 'Cursed Ground', d: 'The ground erupts beneath you' }, { id: 'hunt', n: 'Predator Hunt', d: 'It has been following you' }
];
