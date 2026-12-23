// ---------- who lives here and what they say. A line list is picked by the first entry whose "when" is true ----------
import { G, flag } from '../core/state.js';
const beat = () => flag('boss.gravekeeper');
export const NPCS = {
  apprentice: {
    n: "The Gravekeeper's Apprentice", role: 'Knows the graveyard', talk: [
      { when: () => flag('q.bell.done'), lines: ['Listen. No, listen. Hear that? I rang it. Nobody came.', 'It is still nice to have it back.'] },
      { when: () => flag('key.bell'), lines: ['Is that... where did you... It has my name in it. Look. Tam. That is me.', 'He told me to throw it away. He said it was cruel to ring for people who were not coming.', 'Take this. It kept me going when he stopped talking.'], then: 'giveBell' },
      { when: beat, lines: ['You are back. Then he is...', 'He was kind once. He carried me here on his back. I think he only forgot which side of the gate he was guarding.', 'With legs like that you could reach the old bell tower, up through the hole in my ceiling and west. I left something there.'], then: 'askBell' },
      { when: () => flag('key.cryptKey'), lines: ['That is his key. Then you know where it goes. The gate, all the way east.', 'Watch his shovel. When he digs, do not stand still.'] },
      { when: () => flag('met.apprentice'), lines: ['The gate is east. The key is down, through the hole in the floor. Hold down and jump, and the boards let you through.', 'Rest at the altar before you go. It remembers you, so you do not have to.'] },
      { when: () => true, lines: ['Oh! You are up. You are... you are very small.', 'Nobody has got up in four hundred years. The Heart stopped, and the souls went out like candles. But you have one. It is glowing through your ribs.', 'If you want out, there is a gate to the east. My master locked it. He keeps the key in the crypts, below that hole.', 'He will not let you pass. I am sorry. He does not let anything pass.'], then: 'gateQuest' }]
  },
  cartographer: {
    n: 'The Cartographer', role: 'Sells maps and odds and ends', shop: 1, wares: "The Cartographer's things", talk: [
      { when: () => flag('met.cartographer'), lines: ['Still walking? Good. Still buying?'] },
      { when: () => true, lines: ['Shh. I am measuring this room. It is one room wide.', 'I draw maps of places I am too frightened to visit. You walk, I draw, everybody is happy.'] }]
  },
  surveyor: {
    n: 'Linnet, the Wandering Surveyor', role: 'Sells maps of the outer wilds', shop: 1, wares: "Linnet's maps", talk: [
      { when: () => G.save.keys.includes('mossMap') && G.save.keys.includes('inkQuill'), lines: ['Map and Quill. Now you are a surveyor too. Rest often. The Quill only writes when you sit still.', 'When I have walked the next place, I will be there before you. I always am. It is the only thing I am fast at.'] },
      { when: () => flag('met.surveyor'), lines: ['The map shows the shape of the place. The Quill shows where you have been. You want both. Everybody wants both.'] },
      { when: () => true, lines: ['Oh! A walker. Careful, that ledge is on my map and I would hate to cross it out.', 'I am Linnet. I walk the wild places around the old kingdom and draw them, a room at a time.', 'Buy a map of this place and it shows you its shape. But a map does not know where you have been. For that you need a Quill: rest at an altar and it sketches every room you walked.', 'There is a city above all this, you know. Stacked up and up. I drew the bottom of it once. Then the gate shut.'] }]
  },
  smith: {
    n: 'Hob, the Bone Smith', role: 'Sharpens weapons', smith: 1, talk: [
      { when: () => flag('met.smith'), lines: ['Back again. Show me what you are hitting things with.'] },
      { when: () => true, lines: ['Mind the floor. That pile is somebody. Come in, come in.', 'I sharpened swords for the king\'s guard. Then the guard stopped needing swords, so now I sharpen whatever comes through the door.', 'Bring me Grave Dust from the things you put down, and a Soul Ember now and then, and I will put an edge on that weapon it has no right to have.'] }]
  },
  collector: {
    n: 'Mister Penny, the Collector', role: 'Buys small lost things', collector: 1, talk: [
      { when: () => flag('met.collector'), lines: ['Anything shiny? Anything small? Anything that was loved once, and is now in your pocket?'] },
      { when: () => true, lines: ['Oh! A customer. I am always a little ahead of everybody. It is the only way to get the good things.', 'I collect small lost things. Buttons. Spoons. Marbles. Nobody misses them until they see them in my case.', 'Find one and bring it to me, and I will pay you in shards. I keep a stall wherever there is an altar.'] }]
  },
  wick: {
    n: 'Old Wick', role: 'Keeps the lanterns of Lanternroot', talk: [
      { when: () => flag('q.jar.done') && flag('boss.briar'), lines: ['The wind has changed. It used to sound like him.', 'Thank you. I think he would say it too, if he had been any good at saying things.'] },
      { when: () => flag('q.jar.done'), lines: ['See them? I counted. All eleven came home.', 'Follow the light if you get lost. That is all I have ever been able to tell anyone.'] },
      { when: () => flag('key.jar'), lines: ['Oh, you found them! Hello, hello. Yes, I missed you as well.', 'Here. This is sap from the first tree. It mends things faster than time does.'], then: 'giveJar' },
      { when: () => flag('met.wick') && !(G.save.quests.jar >= 0), lines: ['If you go down through the boards, look for my jar. The fireflies are in it. They will be frightened.'], then: 'askJar' },
      { when: () => flag('met.wick'), lines: ['Down through the boards, right at the bottom. A jar with a light in it.', 'The veil is to the east. The loom is up, through the high boughs. From the Canyon of Caps, let the mushrooms throw you.'] },
      { when: () => true, lines: ['A visitor. On two legs! We had one with six, once.', 'This is Lanternroot. It was bigger before the dark. There was a road east, but someone wove a veil across it, to keep Old Briar in.', 'She had a loom, high above us. If you want to pass what she made, ask it. The way up begins at the Canyon of Caps.'], then: 'forestQuest' }]
  },
  nettle: {
    n: 'Nettle', role: 'Sews and sells', shop: 1, wares: "Nettle's basket", talk: [
      { when: () => flag('met.nettle'), lines: ['Touch it, and you have bought it. That is how touching works.'] },
      { when: () => true, lines: ['Stand still. No, you are the right size. Everybody else is so tall.', 'I sew. I also sell what I find in pockets before I sew them shut.'] }]
  },
  odile: {
    n: 'Sister Odile', role: 'Last of the choir', talk: [
      { when: () => flag('boss.ringer'), lines: ['Listen. Do you hear it? No. Neither do I.', 'He can rest. Oh, he can finally rest. Thank you, little one.'] },
      { when: () => flag('q.pearl.done'), lines: ['I had forgotten what color the walls are. They are a terrible color. I am so happy.'] },
      { when: () => flag('key.pearl'), lines: ['That light. Hold it up. Yes. Yes, that is ours.', 'Take this. The choir wore them, so that the sea would let us sing.'], then: 'givePearl' },
      { when: () => flag('met.odile') && !(G.save.quests.pearl >= 0), lines: ['We had a pearl that shone under water. It rolled away when the market fell. It will be at the very bottom, if it is anywhere.'], then: 'askPearl' },
      { when: () => flag('met.odile'), lines: ['The choir is to the east. Sing what is left of the song, and the walls will hold you.', 'The belfry is right above us. He is still up there. You can hear him when the water is quiet.'] },
      { when: () => true, lines: ['Do not be afraid. You cannot drown. You have nothing to drown with.', 'The sea came in one night, all at once. The Bellringer went up to warn everybody. He is still warning us.', 'If you want to leave, you have to pass him. The stairs are gone. But in the choir hall we once learned to stand on walls.'], then: 'seaQuest' }]
  },
  barnaby: {
    n: 'Barnaby', role: 'Sells what floats past', shop: 1, wares: "Barnaby's nets", talk: [
      { when: () => flag('met.barnaby'), lines: ['Everything comes to me in the end. I just have to sit here.'] },
      { when: () => true, lines: ['Customer! Careful, the floor is wet. Everything is wet.', 'I was a fisherman. Then the sea came to me. Saved me the walk.'] }]
  },
  bram: {
    n: 'Bram', role: 'Stoker of the Last Hearth', talk: [
      { when: () => flag('boss.smith'), lines: ['It is getting colder. Do you feel it? He finally put it down.', 'I thought I would be frightened. I am only tired. It is a good kind of tired.'] },
      { when: () => flag('q.whistle.done'), lines: ['I blew it this morning. Nobody went home. There is nobody to go home. But it was the end of the shift, and now it is written down somewhere.'] },
      { when: () => flag('key.whistle'), lines: ['Is that... give it here. Ha. Full of ash. Listen. No, wait. There.', 'That is it. That is the end of the shift. Four hundred years of overtime.', 'Take this. I kept it in my pocket the whole time, so I would not have to feel how cold it was getting.'], then: 'giveWhistle' },
      { when: () => flag('met.bram') && !(G.save.quests.whistle >= 0), lines: ['I had a whistle, for the end of the shift. It is in the store, right under this floor. Under that glass. So the shift never ended, you see.'], then: 'askWhistle' },
      { when: () => flag('met.bram'), lines: ['The anvil is east, past the bellows. Do not stand on the gray boards for long. They are only ash that has not noticed.', 'Glass breaks if you hit it from high enough. That goes for most things.'] },
      { when: () => true, lines: ['Shut the door, you are letting the heat out. Oh. You came through the door.', 'This is where the kingdom kept warm. Orrun ran the forge. When the Heart stopped he said he would keep the fire going until it started again.', 'He sealed the way down, so that nobody could stop him. Black glass, as thick as a coffin. There is an anvil to the east that knows how to break it.'], then: 'ashQuest' }]
  },
  mags: {
    n: 'Mags', role: 'Sells what did not burn', shop: 1, wares: "Mags' tray", talk: [
      { when: () => flag('met.mags'), lines: ['Everything here survived a fire. That is more than most shops can say.'] },
      { when: () => true, lines: ['Browse with your eyes. Some of it is still hot.', 'I go round after the fires, and pick up what is left. There is always something left. You, for example.'] }]
  },
  pell: {
    n: 'Sexton Pell', role: 'Looks after the graves', talk: [
      { when: () => flag('boss.abbess'), lines: ['She has stopped writing. I went and looked. She had fallen asleep on the page.', 'I put a blanket on her. I know. But I did.'] },
      { when: () => flag('q.locket.done'), lines: ['I say good morning to her now. By name. It makes the whole row look warmer.'] },
      { when: () => flag('key.locket'), lines: ['You found it. Give me your hands, mine are too stiff. There. The ice is coming off.', 'Edda. Her name was Edda. I have been calling her "third from the left" for four hundred years.', 'Take my cleats. I am not going anywhere. I have introductions to make.'], then: 'giveLocket' },
      { when: () => flag('met.pell') && !(G.save.quests.locket >= 0), lines: ['There is a grave below with no name on it. There was a locket. It is still down there, under the black glass in the Processional, and I cannot break glass. Look at me.'], then: 'askLocket' },
      { when: () => flag('met.pell'), lines: ['East, and down. The water at the bottom is black, and it breathes. Breathe back.', 'Mind the caskets. We lost a verger that way.'] },
      { when: () => true, lines: ['Hush. They are sleeping. Well. They are dead. It is the same to a sexton.', 'This is where the kingdom kept its saints, and its lists. The Abbess is still up there with the lists. She will want to know your name. You do not have one, do you?', 'The nave is frozen shut. Heat does nothing to it, it is not that sort of cold. But there is something at the bottom of the crevasse that is colder.'], then: 'frostQuest' }]
  },
  quill: {
    n: 'Quill', role: 'Sells what was written off', shop: 1, wares: "Quill's inventory", talk: [
      { when: () => flag('met.quill'), lines: ['Item: one skeleton, small. Item: browsing. Noted.'] },
      { when: () => true, lines: ['One moment. I am counting. If I stop I have to start again.', 'I keep the inventory. Everything here belongs to a saint. The saints have not complained about the prices.'] }]
  },
  oriel: {
    n: 'Oriel', role: 'Lights the last candle', talk: [
      { when: () => flag('end.soul'), lines: ['Do you hear it? I had forgotten that it was a sound. I thought it was just what quiet was like.', 'I am going to let this candle burn down now. No, do not look like that. It is evening. That is what they are for.'] },
      { when: () => flag('boss.king'), lines: ['He put his sword down. I heard it from here.', 'Go on. It is only a room. It will not hurt. It never took anybody, you know. It only wanted to know that you got home.'] },
      { when: () => flag('q.toy.done'), lines: ['He would not let the tailor make it. He said a small king needs a crown that folds.', 'He is not wicked. I want you to know that before you go up there.'] },
      { when: () => flag('key.toyCrown'), lines: ['Oh. Oh, look at it. I folded that. He asked me to, for the... for a very small prince, who had been ill all winter.', 'You have his way of standing. I did not want to say.', 'Take this coin. It has two sides, and nobody can hit both.'], then: 'giveToy' },
      { when: () => flag('met.oriel') && !(G.save.quests.toy >= 0), lines: ['If you find a paper crown down there, bring it to me. It is behind a golden wall, at the bottom of the Crossing. I would like to know if it was all real.'], then: 'askToy' },
      { when: () => flag('met.oriel'), lines: ['East, and down. There is a mirror. Look at the other one in the glass, and then be them.', 'The gold is only gold on this side.'] },
      { when: () => true, lines: ['You are late. That is all right. Everybody is late. I kept one candle.', 'The Heart did not break. People say it broke. It is waiting. Every evening it counts the souls that came home, and it does not beat again until they are all there.', 'It has been counting for four hundred years. It is always one short.', 'The king stands in front of it and lets nobody by. You will want the mirror first. East, and down.'], then: 'soulQuest' }]
  },
  tithe: {
    n: 'The Tithe Box', role: 'Accepts donations', shop: 1, wares: 'Gifts in return for giving', talk: [
      { when: () => flag('met.tithe'), lines: ['CLINK. Thank you. That was not you. That was the last one. I am still enjoying it.'] },
      { when: () => true, lines: ['Hello. I am a box. People put shards in me and felt better.', 'Nobody has felt better in four hundred years. Would you like to?'] }]
  },
  rootmural: { n: 'Roots carved in stone', silent: 1, talk: [{ when: () => true, lines: ['A carving of a great root with a sleeping face in it, deep under a field of moss.', 'Underneath, scratched by someone in a hurry: SHE IS NOT DEAD. SHE IS NOT ASLEEP EITHER. DO NOT RING ANYTHING NEAR HER.'] }] },
  sealmural: { n: 'A sealed door, from the inside', silent: 1, talk: [{ when: () => true, lines: ['Scratches cover this side of the stone: a count of days, in groups of five, until the groups stop.', 'At the very bottom: The King has gone quiet. The seal will lift. Tell the Lamplighters I kept the moss alive.'] }] },
  headstone: { n: 'A small headstone', silent: 1, talk: [{ when: () => true, lines: ['Here lies no one. Do not wake them.', 'The dirt in front of it is fresh, and shaped like you.'] }] },
  mural: { n: 'A faded mural', silent: 1, talk: [{ when: () => true, lines: ['A great blue heart hangs over a city of bone. Little lights rise out of the houses and into it, and little lights fall back down.', 'In the last panel the heart is gray. Someone is running away from it with something small in their arms.'] }] }
};
export const SHOPS = { surveyor: [
  { id: 'mossMap', kind: 'key', price: 50, n: 'Map of the Mossmere Grottos', d: 'The shape of every room down here that is not hidden.' },
  { id: 'inkQuill', kind: 'key', price: 40, n: "Surveyor's Quill", d: 'Once bought, it draws on every map you own, here and everywhere else.' }
], cartographer: [
  { id: 'map', kind: 'key', price: 40, n: 'Map of the Forgotten Graveyard', d: 'Shows every room he has heard about.' },
  { id: 'collector', kind: 'charm', price: 140 }, { id: 'diggerHands', kind: 'bone', price: 120 }
], nettle: [
  { id: 'rootMap', kind: 'key', price: 60, n: 'Map of Hollowroot Forest', d: 'Shows every room she has sewn into it.' },
  { id: 'thornHands', kind: 'bone', price: 210 }
], barnaby: [
  { id: 'seaMap', kind: 'key', price: 80, n: 'Chart of the Sunken Kingdom', d: 'Shows every room he has fished in.' },
  { id: 'coralHands', kind: 'bone', price: 260 }
], mags: [
  { id: 'ashMap', kind: 'key', price: 100, n: 'Plan of the Ashen Depths', d: 'Shows every room that has not burned.' },
  { id: 'sootSkull', kind: 'bone', price: 320 }
], quill: [
  { id: 'frostMap', kind: 'key', price: 120, n: 'Floor Plan of the Reliquary', d: 'Shows every room that is on the inventory.' },
  { id: 'glassLegs', kind: 'bone', price: 380 }
], tithe: [
  { id: 'soulMap', kind: 'key', price: 140, n: 'Order of Service', d: 'Shows every room of the Soul Cathedral that is open to the public.' },
  { id: 'pilgrimLegs', kind: 'bone', price: 420 },
  { id: 'sight', kind: 'charm', price: 510 }
] };
export const INTRO = ['Under the earth there was a kingdom called Elarion, and at its center beat the Soulheart.', 'Every soul that left a body went home to it. Every soul came back. Nothing was ever lost.', 'Then, one night, the Soulheart stopped. The souls went out. The kingdom went quiet.', 'That was a long time ago. Nobody is left to wonder about it.', 'So nobody sees the small light that comes on, tonight, in a grave with no name.'];
// ---------- the world expansion, phase 1: the people of Hallowmere, the Marrow Quarry and Sallowfen ----------
// HOMES: who lives in Hallowmere once found. A thing with { home: 'x' } only appears once HOMES.x() is true, and a tomb with { home: 'x' } lights up
export const HOMES = { surveyor: () => flag('met.surveyor'), mason: () => flag('freed.mason'), mourner: () => flag('freed.mourner'), keeper: () => flag('freed.keeper') };
export const homesLit = () => ['surveyor', 'mason', 'mourner', 'keeper'].filter(k => HOMES[k]()).length; // Hallowmere's tombs only: the Ward's houses count separately
Object.assign(NPCS, {
  sorrel: {
    n: 'Old Sorrel, the Last in Line', role: 'Waits by the well', talk: [
      { when: () => homesLit() >= 4, lines: ['Four lights. Four! And one of them is a lamp keeper, so now the street lights itself at night.', 'I think I will sit down. I have earned it. Well. You earned it. I will sit down anyway.'] },
      { when: () => homesLit() >= 3, lines: ['Listen to it. Somebody is arguing about the price of rope. Somebody is singing, badly. I had forgotten a street could sound like that.', 'Do not let me keep you. I have been standing in this spot so long that I would only fall over without it.'] },
      { when: () => homesLit() === 2, lines: ['Two lights on the street. I keep counting them in case one goes out.', 'There were hundreds of us once. Well. Two is how hundreds starts.'] },
      { when: () => homesLit() === 1, lines: ['Did you see? A light on the street. A real one, with somebody behind it.', 'Find the others, if they are out there. Tell them the city still has room. It has nothing but room.'] },
      { when: () => flag('met.sorrel'), lines: ['People got lost on the way here. In the fog to the west, in the old quarry, all over. Some of them may still be walking.', 'If you find anyone, tell them Hallowmere. Tell them the line is gone, and they can just come in.'] },
      { when: () => true, lines: ['Oh. Somebody new. Are you in the line? There is no line any more. I am still in it, out of habit.', 'This is Hallowmere. Every soul came here to wait its turn. The Lamplighters came down the great stair with their poles, and carried us up to the Heart, one at a time.', 'Then the lamps stopped coming down. People gave up and wandered off into the wilds, and the tombs went dark one by one.', 'Rest here if you like. The well goes down to the old graveyard. And the stair station at the end of the street is barred from the inside. Nobody has come up it in a long time.'], then: 'hallowQuest' }]
  },
  mason: {
    n: 'Brindle, the Stonecutter', role: 'Cuts and sells', shop: 1, wares: "Brindle's stall", talk: [
      { when: () => G.room && G.room.d.region === 'quarry' && flag('freed.mason'), lines: ['Go on, I know the way. I cut half the steps between here and the city. I can walk them.'] },
      { when: () => G.room && G.room.d.region === 'quarry', lines: ['Light! Is that light? Mind the rubble, it is mostly my ceiling.', 'I was cutting the last block for the city above when the hill came down. I have been sitting here ever since, being polite to the dark.', 'You broke through. Well. Then I can go home. Hallowmere, is it still there? Is there still a street?', 'Good. I will find an empty tomb and put a counter in it. Come and see me. I will have things to sell, once I have things.'], then: 'free:mason' },
      { when: () => flag('met.mason'), lines: ['Good stone, this tomb. Somebody cut it well. Me, probably.'] },
      { when: () => true, lines: ['You found me a home. Now let me find you something heavy.'] }]
  },
  chartist: {
    n: 'Ottoline, the Chart Seller', role: 'Sells the harbour charts', shop: 1, wares: "Ottoline's charts", talk: [
      { when: () => flag('met.chartist'), lines: ['Charts! Every coast, every reef, every wreck worth the name. Some of them are even still there.'] },
      { when: () => true, lines: ['A customer! On foot! Nobody comes on foot. Nobody comes at all, mostly.', 'These are the harbour charts: the bay, the steeples, the reef, the fort, the isles, and the deep water under all of it. One bundle. I will not split it, so do not ask.', 'The lamp keeper used to buy one every year, to see if the sea had moved. She went up the lighthouse to fix the lamp, and the lamp has not come on since.'] }]
  },
  keeper: {
    n: 'Tamsin, the Lamp Keeper', role: 'Grinds lenses', shop: 1, wares: "Tamsin's lenses", talk: [
      { when: () => G.room && G.room.d.region === 'bay' && flag('freed.keeper'), lines: ['Go on. I will be right behind you, as soon as I find the stairs. There used to be stairs.'] },
      { when: () => G.room && G.room.d.region === 'bay', lines: ['Mind the lens. Mind it! Oh. You are a skeleton. Never mind the lens, then. It is broken anyway.', 'I came up to light the lamp for the last ship. The hoist jammed, and I have been up here ever since, polishing.', 'Hallowmere? There are people in Hallowmere again? Then somebody ought to keep a light there. I will go.'], then: 'free:keeper' },
      { when: () => flag('met.keeper'), lines: ['A tomb with a window. I can see the whole street from here. It is not the sea, but it moves.'] },
      { when: () => true, lines: ['You found me a city with no light in it. That is the best kind. Plenty of work.'] }]
  },
  mourner: {
    n: 'Hesper, the Reed Mourner', role: 'Weaves and sells', shop: 1, wares: "Hesper's basket", talk: [
      { when: () => G.room && G.room.d.region === 'fen' && flag('freed.mourner'), lines: ['Go ahead. I will follow the lanterns, now that I know they lead somewhere.'] },
      { when: () => G.room && G.room.d.region === 'fen', lines: ['Who is there? Oh. Oh, you are only small. Forgive me. The things in the water are not small.', 'I came out here to mourn someone, a long time ago. The fog came in while I was crying, and when it lifted, I could not find the road.', 'The city? Hallowmere? It is that way? Then I have been walking in circles for four hundred years, very carefully.', 'I will go now, before the fog comes back. Find me there. I weave, when my hands are not shaking.'], then: 'free:mourner' },
      { when: () => flag('met.mourner'), lines: ['The reeds here are dry and they do not bend. I am learning to like them.'] },
      { when: () => true, lines: ['A roof. I had forgotten about roofs. Come in out of the fog, even if there is no fog.'] }]
  },
  hmsign: { n: 'A stone over the gate', silent: 1, talk: [{ when: () => true, lines: ['Carved over the gate, in letters worn almost flat: HALLOWMERE. WAIT YOUR TURN. YOU WILL BE CARRIED.', 'Somebody has scratched underneath: when?'] }] },
  stairbar: { n: 'The doors of the Lantern Stair', silent: 1, talk: [{ when: () => true, lines: ['Heavy doors, barred from the inside. Through the crack you can see a great rope, and a cage, and nothing moving.', 'Whatever opens them is on the other side.'] }] },
  galenote: { n: 'A gate in the high wall', silent: 1, talk: [{ when: () => !flag('door.galeGate'), lines: ['Wind howls through the bars, cold and thin, from somewhere very high up.', 'A plate on the gate reads: TO THE GALESTEP. There is a lever beside it, stiff with rust.'] }, { when: () => true, lines: ['The gate to the Galestep stands open. The wind smells of snow and rope.'] }] },
  queuemural: { n: 'Names, on every wall', silent: 1, talk: [{ when: () => true, lines: ['Thousands of names are cut into the stone, floor to ceiling, in the order they arrived. Most have a small lamp carved beside them: carried.', 'The last few hundred have no lamp. The very last line is empty, as if someone was meant to come back and fill it in.'] }] },
  skullmural: { n: 'A chapel inside a skull', silent: 1, talk: [{ when: () => true, lines: ['The whole room is the inside of one enormous skull. Somebody carved an altar into the jaw.', 'Scratched beside it: WE CUT THE CITY OUT OF HIM, BLOCK BY BLOCK, AND CARRIED IT UP. HE NEVER COMPLAINED. SAY THANK YOU.'] }] },
  rubblenote: { n: 'A wall of rubble', silent: 1, talk: [{ when: () => true, lines: ['Fallen rock fills the passage to the ceiling. Fresh dust trickles from a crack.', 'From somewhere behind it comes a slow tapping, three knocks, then a pause, then three more. It sounds patient.'] }] },
  culvertnote: { n: 'A grate in the culvert', silent: 1, talk: [{ when: () => true, lines: ['The culvert runs east under the hill. Through the bars you can see old stone, and old graves.', 'The lever beside it is stiff, but it has been oiled, once, by someone planning to come back.'] }] },
  sluicenote: { n: 'A sluice wheel', silent: 1, talk: [{ when: () => true, lines: ['A great iron wheel, rusted open. The sea came in through here and never left.', 'Scratched on the wheel: DOCKS BELOW. MIND THE BLACK WATER.'] }] },
  wharfnote: { n: 'A harbour board', silent: 1, talk: [{ when: () => true, lines: ['Ship names, chalked up and rubbed out. The last one still says: LAMPLIGHT, LEAVING ON THE TIDE.', 'Under it, in a different hand: The black water does not let you sink. Not without lungs for it.'] }] },
  smugglenote: { n: 'A tally on the wall', silent: 1, talk: [{ when: () => true, lines: ['Rows of little lines, four and a slash, four and a slash. Somebody counted lanterns going out to sea.', 'At the end: We kept one back. They will never miss one.'] }] },
  docknote: { n: 'A harbour master’s sign', silent: 1, talk: [{ when: () => true, lines: ['TIDEWRACK LANDING. All souls bound for the city keep to the boards.', 'Somebody has added in chalk: The city is not sending ships any more.'] }] },
  hullnote: { n: 'A cargo label', silent: 1, talk: [{ when: () => true, lines: ['A crate, broken open. The label reads: LUNGS OF THE TIDE, FOR THE KEEPER OF THE SHRINE. HANDLE WITH CARE.', 'The bargeman who was supposed to deliver it is still down here. He is still guarding it.'] }] },
  slagnote: { n: 'A warning post', silent: 1, talk: [{ when: () => true, lines: ['An iron post, half melted. The sign on it reads: SLAGFALL. THE CRUST WILL NOT HOLD YOU.', 'Underneath, scratched in later: It held the smith who made the shrine.'] }] },
  hearthnote: { n: 'A forge tally', silent: 1, talk: [{ when: () => true, lines: ['A board of pours: how much slag went over the edge, night after night.', 'The last line is not a number. It says: Somebody walked across it. On purpose.'] }] },
  furnacenote: { n: 'A brass plate', silent: 1, talk: [{ when: () => true, lines: ['THE FURNACE HALL. Below lies the shrine of the Ember Stride, for those the furnace allows.', 'The furnace is still here. It does not allow many.'] }] },
  roadnote: { n: 'A cart sign', silent: 1, talk: [{ when: () => true, lines: ['TO THE HOARFROST TERRACES, BY THE GLOWING ROAD.', 'The road is slag from end to end. The carts that tried it are still out there, a little shorter now.'] }] },
  cellarnote: { n: 'A note in a tin', silent: 1, talk: [{ when: () => true, lines: ['If you are reading this, you broke my wall. Fair enough.', 'Take the brand. I made it to mark the best thing I ever forged. I never forged it.'] }] },
  windnote: { n: 'A wind vane', silent: 1, talk: [{ when: () => true, lines: ['An iron vane, spinning so fast it hums.', 'Carved on the post: THE GALESTEP. KEEP LOW. KEEP HOLD. KEEP YOUR HAT.'] }] },
  galeland: { n: 'A kite flyers’ board', silent: 1, talk: [{ when: () => true, lines: ['Names, and how high each kite went. The highest says: ALL THE WAY. NEVER CAME DOWN.', 'At the bottom, newer: The keeper of the shrine is up in the Eyrie. It does not want to give the cloak away.'] }] },
  roostnote: { n: 'A child’s drawing', silent: 1, talk: [{ when: () => true, lines: ['A kite, drawn on the wall in soot. A long string, and at the end of it, a city in the clouds.', 'Under it, very small: I let go on purpose. Somebody had to reach it.'] }] },
  kioskO: { n: 'A map kiosk', role: 'Sells the map of the Ossein Gate', shop: 1, wares: 'the maps', talk: [{ when: () => true, lines: ['A brass box on a post, with a slot for shards and a slot for maps. A card reads: MAPS OF THE GATE, ISSUED TO THE PERMITTED.', 'Underneath, scratched in: it does not check.'] }] },
  ossnote: { n: 'A brass plate by the gate', silent: 1, talk: [{ when: () => true, lines: ['THE OSSEIN GATE. Souls admitted by appointment. Lamplighters only beyond this point.', 'Somebody has added, in chalk: there are no appointments. there are no lamplighters. go on up.'] }] },
  tollnote: { n: 'A toll board', silent: 1, talk: [{ when: () => true, lines: ['TOLLS. One name, to pass. Two names, to pass with luggage. The names will be kept safe in the High Strongvaults.', 'Nobody ever got the names back. The board does not say so. The board never says so.'] }] },
  provingnote: { n: 'A carved lintel', silent: 1, talk: [{ when: () => true, lines: ['THE PROVING GROUND. A Lamplighter must carry a soul up the whole stair without once letting it touch the ground.', 'Those who could not were given a broom.'] }] },
  hooknote: { n: 'A pole rack', silent: 1, talk: [{ when: () => true, lines: ['A rack of long poles, each with a hook at the end, and a lantern hung on every hook.', 'A note tucked between them: hold on, lean, and let go at the top. Trust the swing. It knows the way.'] }] },
  postnote: { n: 'A sorting board', silent: 1, talk: [{ when: () => true, lines: ['Pigeonholes, hundreds of them, each with a name. A soul\'s letters were kept here until the soul was carried up to collect them.', 'They are all still full.'] }] },
  liftnote: { n: 'A lift bell', silent: 1, talk: [{ when: () => true, lines: ['RING FOR THE WARD. The rope is gone. The lift goes up and down on its own now, out of habit.'] }] },
  hoarnote: { n: 'A frozen signpost', silent: 1, talk: [{ when: () => true, lines: ['THE HOARFROST TERRACES. Gardens of the Reliquary. Skates may be borrowed from the cloister.', 'Nobody has returned the skates. Nobody has returned.'] }] },
  hoarland: { n: 'A prayer board', silent: 1, talk: [{ when: () => true, lines: ['Names of those who reached the summit, scratched into the ice. The last one is very faint.', 'Under it: The font under the cloister is deep and black. Only the drowned can pray down there.'] }] },
  snownote: { n: 'A note in the snow', silent: 1, talk: [{ when: () => true, lines: ['Written with a finger, a long time ago, and frozen before it could fade.', 'We hid the chapel so the skaters could not find it. We could not find it either.'] }] },
  baynote: { n: 'A salt-crusted sign', silent: 1, talk: [{ when: () => true, lines: ['SALTLANTERN BAY. Lamp carriers, keep your wicks dry.', 'The paint has run in long white streaks, as if the sign has been crying salt.'] }] },
  lampnote: { n: 'A drowned lamp carrier', silent: 1, talk: [{ when: () => true, lines: ['A skeleton sits on the harbour wall with a pole across its knees and an empty lamp on the end.', 'It is waiting for the light to be passed down from the city. Everyone here is. It has not come for a long time.'] }] },
  beaconnote: { n: 'A beacon log', silent: 1, talk: [{ when: () => true, lines: ['A log of every night the beacon was lit. Thousands of nights, one after another.', 'Then a gap, and in big letters: LAMP OUT. KEEPER WENT UP. HOIST JAMMED. SOMEBODY PLEASE.'] }] },
  cavenote: { n: 'A carving on the cave wall', silent: 1, talk: [{ when: () => true, lines: ['A ship, carved over and over, sailing out past the reef.', 'The newest carving shows it coming back. The sea floor under it is full of lights.'] }] },
  fennote: { n: 'A ferry post', silent: 1, talk: [{ when: () => true, lines: ['A post with a bell for the ferry. The rope has rotted through.', 'Painted on the post, very faded: TO HALLOWMERE, EAST. KEEP TO THE LANTERNS.'] }] }
});
SHOPS.surveyor.push(
  { id: 'quarryMap', kind: 'key', price: 60, n: 'Map of the Marrow Quarry', d: 'Every cut, every ledge, every place a ledge used to be.' },
  { id: 'fenMap', kind: 'key', price: 60, n: 'Map of Sallowfen', d: 'The bog, the reeds, and the lantern road through them.' },
  { id: 'hoarMap', kind: 'key', price: 70, n: 'Map of the Hoarfrost Terraces', d: 'The frozen gardens under the Reliquary.' },
  { id: 'galeMap', kind: 'key', price: 70, n: 'Map of the Galestep Heights', d: 'The cliffs above the forest, and the long way up.' },
  { id: 'slagMap', kind: 'key', price: 70, n: 'Map of the Slagfall Pits', d: 'The pits under the Ashen Depths, and the slag in them.' },
  { id: 'docksMap', kind: 'key', price: 70, n: 'Map of the Tidewrack Docks', d: 'The harbour under the Sunken Kingdom, and its black water.' },
  { id: 'pinChests', kind: 'key', price: 30, n: "Linnet's Chest Pins", d: 'Pins every chest you have not opened on the maps you own.' });
Object.assign(SHOPS, {
  mason: [{ id: 'plumb', kind: 'relic', price: 420 }, { id: 'mortar', kind: 'relic', price: 350 }],
  mourner: [{ id: 'mourncloth', kind: 'relic', price: 380 }, { id: 'reedpipe', kind: 'relic', price: 450 }],
  chartist: [{ id: 'coastMaps', kind: 'key', price: 150, n: 'The harbour chart bundle', d: 'Every map of the coast, in one bundle.' }],
  keeper: [{ id: 'beaconglass', kind: 'relic', price: 420 }],
  kioskO: [{ id: 'ossgateMap', kind: 'key', price: 80, n: 'Map of the Ossein Gate', d: 'Every room inside the gate, printed on stiff card.' }],
  wendel: [{ id: 'roadboots', kind: 'relic', price: 320 }, { id: 'tallycharm', kind: 'relic', price: 350 }],
  moll: [{ id: 'tarcord', kind: 'relic', price: 320 }, { id: 'saltjar', kind: 'relic', price: 290 }]
});
Object.assign(NPCS, {
  wendel: { n: 'Wendel, the Pedlar', role: 'Sells for the road', shop: 1, wares: 'the pack', talk: [
    { when: () => flag('met.wendel'), lines: ['Still on your feet? Good. Feet are my whole business.'] },
    { when: () => true, lines: ['Shut the door, the quarry gets in. It gets in anyway. It is a very determined quarry.', 'I am Wendel. I walk the roads and sell what the road needs. Right now the road needs me to sit down.', 'Have a look in the pack. Everything in it has been somewhere.'] }] },
  moll: { n: 'Old Moll', role: 'Mends boats that will not sail', shop: 1, wares: 'the boathouse shelves', talk: [
    { when: () => flag('met.moll'), lines: ['Tide is out. It has been out for four hundred years. I keep checking.'] },
    { when: () => true, lines: ['Wipe your feet. On what, I do not know. There is no floor left that is not wet.', 'I mended the boats for the whole wharf. Then the wharf went under, and the boats went with it, and here I am with all this rope.', 'Buy something. It makes the place feel less like a shipwreck.'] }] }
});
// ---------- who they were: asked for after any talk, with "Who are you?" ----------
const STORIES = {
  apprentice: ['My name is Tam. I came here as a baby, on the Gravekeeper\'s back, the year the fever went through the lower town.', 'He taught me to read the stones, and to ring the bell whenever a soul came home. I rang it every day for a while.', 'Then nobody came, and he stopped letting me ring it, and he stopped talking to me, and then he stopped talking at all.', 'I stayed because somebody has to know whose grave is whose. I know all of them. Except yours.'],
  cartographer: ['I was a clerk in the land office. I drew the boundaries of other people\'s fields, very neatly, and never once stood in one.', 'When the Heart stopped, the clerks ran. I hid under my desk with my pens, and when I came out, everything was unmapped again.', 'So I started over, from this room outward. I have got as far as the door.', 'You walk, I draw. It is the best arrangement I have ever had.'],
  surveyor: ['I was born on the great stair, between Hallowmere and the city. My mother was carrying lamps up and stopped to have me.', 'The Lamplighters said a child born on the stair belonged to neither place. So I belonged to the roads.', 'I have walked every one of them since. Some of them twice, when I forgot to draw them.', 'One day I will draw the city above. I have been to its gate. It looked back at me.'],
  smith: ['I forged for the King\'s guard for forty years. Spears, mostly. A guard likes a spear. It keeps the conversation at a distance.', 'When the Heart stopped, the guard went up to the throne room to stand by the King, and they are standing there still.', 'I came down to the lantern because somebody had to keep a fire going, and the graveyard is very cold.', 'I named the forge after my wife. Well. I named it Hob\'s. But I think of her when I light it.'],
  collector: ['I am always a little ahead of everybody. I was ahead of the Heart stopping, even. I had my stall packed the night before.', 'I do not know how I knew. I just looked at my buttons and they looked worried.', 'Now I go round all the towns at once. Do not ask how. A collector does not explain his methods.', 'Every small thing in my case was somebody\'s favourite once. I keep them so that someone still has.'],
  wick: ['I lit the lanterns of Lanternroot for sixty years. Every evening, every lantern, all the way up to the high boughs.', 'Briar was my friend. She wove the canopy so the light would not escape into the dark. Then the dark got in anyway, and it got into her.', 'The fireflies were hers. I kept them in a jar for her when she went strange, so they would have somewhere to come home to.', 'I am too old to climb to the boughs now. But the lanterns down here, I can still reach.'],
  nettle: ['I was the smallest tailor in the forest. I made clothes for mice and moths, mostly. They paid in thread.', 'When the people came to Lanternroot, running from the dark, they came with holes in everything.', 'So I sewed. Coats, sacks, sails, a dog once. Whatever fell out of their pockets while I sewed, I kept, as a fee.', 'Most of what I sell is from that winter. Mind the pins. I never find all of them.'],
  odile: ['I sang alto in the sea choir. We sang under the water, in the hall with the high windows, for the drowned who could not hear the bells.', 'The night the sea came in, the Bellringer climbed the belfry to warn us. We were halfway through a hymn. We finished it.', 'The others went out with the tide, one by one. I stayed in the pocket of air because somebody had to keep the last note.', 'I do not sing it often. It is the only one I have left.'],
  barnaby: ['I fished the bay my whole life. My father fished it, and his mother, and her father. We were very good at fish.', 'Then the sea came up over the kingdom in one night, and suddenly everything was the bay.', 'I found this pocket of air and sat in it. Things float past. I pick them up. Some of them are fish. Most are not.', 'It is the best catch I have ever had, and I did not even need a boat.'],
  bram: ['I stoked the hearth fires for the forge under Orrun. Thirty years of shovelling coal into the mouth of the mountain.', 'Orrun was my master and my friend. When the Heart stopped, he swore to keep the fires lit until it beat again.', 'He sealed the way down so no one could make him stop. I stayed on this side, with the bellows, and kept him company through the wall.', 'I could hear him hammering, every night. That was how I knew he was still all right.'],
  mags: ['I ran the inn on the forge road. Hot soup, hard beds, very good bread. Ask anyone. Well. Ask anyone who is still around.', 'The fire came up through the floor the year the Heart stopped. The inn went, the road went, the bread went.', 'So I walk round after every fire with a sack and see what did not burn. Pans, mostly. Pans are very brave.', 'One day I will open the inn again. I have saved all the pans.'],
  pell: ['I kept the graves of the Frozen Reliquary, the saints and the ordinary dead, side by side, the way it should be.', 'The Abbess kept the lists of names. I kept the stones. We argued about spelling for two hundred years.', 'When the cold came, the names on the stones froze over, and I could not read them any more. I said good morning to them anyway.', 'A sexton does not need to know who you were. He only needs to know that you were somebody.'],
  quill: ['I was the Reliquary\'s inventory clerk. Every candle, every relic, every spoon a saint ever touched. Item, item, item.', 'When the cold came, everybody left, and nobody signed anything out. That is very bad for an inventory.', 'So I am selling it. Officially, I am writing it off. Unofficially, I need the shards.', 'Do not tell the saints. They are very particular about paperwork.'],
  oriel: ['I was the nurse to the royal house. I folded the prince\'s paper crown when he was ill, so he could wear it in bed.', 'He did not get better. The King went up to the Heart every night after that, and stood there, and would not come down.', 'When the Heart stopped, I lit this candle and said I would keep it lit until someone came home. I am very stubborn about candles.', 'You have his way of standing, you know. I am not saying anything. I am only saying that.'],
  tithe: ['I was carved from the first beam of the cathedral roof, so that people would have somewhere to put their gratitude.', 'They put shards in me, and coins, and once a tooth. Then they went up the aisle feeling lighter.', 'When the Heart stopped, nobody came up the aisle. I have been full of the same shards for four hundred years.', 'If you put one in, I will feel better. I believe that is how it was always supposed to work.'],
  sorrel: ['I was the first soul in the line, the morning the line started. The Lamplighters looked at me and said: not yet.', 'So I waited. Then I was the second, then the tenth, then I gave up counting and just kept my place.', 'When the lamps stopped coming down, the others drifted off into the wilds, and I was the last in line by being the only one left.', 'I keep the well. Somebody should. It is the only thing in Hallowmere that still has water in it.'],
  mason: ['I cut stone for the Lamplighters. Every step of the great stair between Hallowmere and the city, I cut half of them.', 'They paid well, and they never once said thank you. Lamplighters do not thank stone. They walk on it.', 'I was cutting the last block, for the top step, when the hill came down. I sat in the dark and talked to the rubble until you came.', 'I left that block in the quarry. Let them finish their own stair.'],
  chartist: ['I drew the harbour charts for every ship that sailed from the bay. Every reef, every wreck, every rock with a rude name.', 'When the sea came up, all my charts were wrong overnight. I drew them all again. Then it moved again.', 'Now I draw them every year, to see what the sea has done. It does not tell anybody. It just does it.', 'Tamsin bought one every year. She liked to know where the ships would not be.'],
  keeper: ['I kept the lighthouse at Saltlantern. Every night, the lamp. Every morning, the lens. For fifty years, not one ship on the rocks.', 'The last ship came in the night the sea rose. I went up to light the lamp, and the hoist jammed behind me.', 'I polished that lens for four hundred years. It was the only thing I could do, so I did it very well.', 'Hallowmere has a light now. That is what I am for.'],
  mourner: ['I came to the fen to mourn my sister. She drowned there as a girl, and every year I brought her reeds.', 'The year the Heart stopped, the fog came while I was weeping, and when it lifted, the road was gone.', 'I wove reeds to pass the time. Baskets, mats, a very small boat that sank. I wove her a whole house, out on the water.', 'I hope she liked it. I hope she knows I was there the whole time.'],
  wendel: ['I am a pedlar. My father was a pedlar, and his father sold the road to the first king. Well. He sold him a map of it.', 'When the Heart stopped, the roads emptied. I kept walking them anyway. A road with nobody on it still needs a pedlar.', 'I found this hut in the quarry and stopped for one night. That was some time ago. The quarry is very comfortable, once you stop expecting it to be.', 'Everything in my pack came from somewhere far away. Some of it came from right here, but it went somewhere first.'],
  moll: ['I mended boats on the Tidewrack wharf. Hulls, sails, oars, the occasional captain.', 'When the sea came up, the boats sank at their moorings, one by one, like ducks going to sleep.', 'I stayed in the boathouse because the boathouse floats. Mostly. I keep it afloat with tar and stubbornness.', 'If a boat ever needs mending again, I will be right here. I have kept all the rope.'] };
for (const k in STORIES) NPCS[k].story = STORIES[k];
// Maelis dances in Hallowmere's square. Talk only. In the fiction she is why the Wardrobe has a Body section: the soul round your bones can remember a shape
NPCS.maelis = {
  n: 'Maelis, the Dancer', role: 'Dances in the square', talk: [
    { when: () => flag('met.maelis'), lines: ['Still here? Good. A square with nobody watching is only a floor.', 'If your soul has remembered a shape, come and show me. I always notice.'] },
    { when: () => true, lines: ['Oh! A little one. Do not stop on my account. The music is all in my head anyway.', 'I danced at every festival in this square. When the lights went out I kept going. If I stopped, it would be very still here, and I do not like still.', 'Your bones are lovely, by the way. But your soul is shy. It remembers more than your bones do: long hair, a gown, a ribbon. Let it show. Look in your wardrobe.'] }],
  story: ['I was the dancer at the lantern festivals, up on the boards by the fountain. Little skeletons used to copy me from the back of the crowd.', 'I am mostly bones now, like everyone. But when I dance, my soul remembers the gown, and the gown remembers me.', 'People think a soul is only a light. It is not. It is the shape you wanted to be, kept warm.', 'So I keep dancing. Somebody has to remind this place what it looked like when it was happy.']
};
// ---------- the city of bone, phase 3: people, kiosks and signs ----------
Object.assign(NPCS, {
  kioskW: { n: 'A map kiosk', role: "Sells the map of the Lamplighters' Ward", shop: 1, wares: 'the maps', talk: [{ when: () => true, lines: ['A brass kiosk, polished by a thousand hands. A card reads: MAPS OF THE WARD. GOLD FOR THE GOOD STREETS, PENCIL FOR THE REST.'] }] },
  kioskC: { n: 'A map kiosk', role: 'Sells the map of the Choir', shop: 1, wares: 'the maps', talk: [{ when: () => true, lines: ['A kiosk shaped like a little bell tower. MAPS OF THE CHOIR. PLEASE DO NOT RING THE KIOSK.', 'Somebody has rung the kiosk. It is slightly dented.'] }] },
  kioskG: { n: 'A map kiosk', role: 'Sells the map of the Gearwork', shop: 1, wares: 'the maps', talk: [{ when: () => true, lines: ['A kiosk full of ticking. MAPS OF THE MARROW. THE MACHINE IS PERFECTLY SAFE.', 'The word PERFECTLY has been scratched out.'] }] },
  kioskV: { n: 'A map kiosk', role: 'Sells the map of the Strongvaults', shop: 1, wares: 'the maps', talk: [{ when: () => true, lines: ['A kiosk with three locks and no keyhole. MAPS OF THE STRONGVAULTS. ISSUED ON REQUEST. REQUESTS ARE NOT ACCEPTED.', 'The slot takes shards anyway.'] }] },
  wardnote: { n: 'A painted sign', silent: 1, talk: [{ when: () => true, lines: ["THE LAMPLIGHTERS' WARD. Market every morning. Lamps lit at dusk by order of the Provost.", 'It has been dusk for a very long time.'] }] },
  rownote: { n: 'A street sign', silent: 1, talk: [{ when: () => true, lines: ["WICKSTREET. Homes of the Lamplighters' families. Quiet after the last bell, please.", 'Three doors along the street are boarded up from the inside.'] }] },
  belfrynote: { n: 'A notice on the belfry door', silent: 1, talk: [{ when: () => true, lines: ['THE BELFRY IS CLOSED. The bell has gone up to the Choir to be retuned.', 'The bell never came back. The wind comes up through the floor instead, and it is very strong.'] }] },
  poornote: { n: 'A scrawled board', silent: 1, talk: [{ when: () => true, lines: ["THE WICK LANES. Where the Lamplighters' poles were made, by people who were never invited to the market.", 'Underneath, smaller: we built the city too.'] }] },
  towernote: { n: 'A brass plate', silent: 1, talk: [{ when: () => true, lines: ['THE CHOIR LIFT. For Lamplighters and their souls only.', 'It does not check.'] }] },
  choirnote: { n: 'A hymn board', silent: 1, talk: [{ when: () => true, lines: ['THE CHOIR OF HOLLOW BELLS. One bell for every soul rung home. Please keep your voice down. The bells are listening.'] }] },
  bellnote: { n: 'A carved lintel', silent: 1, talk: [{ when: () => true, lines: ['THE RINGING HALL. Cantors sang every name as its bell was rung, so that no soul went home unannounced.', 'The cantors are still singing. They ran out of names long ago, so they are making them up.'] }] },
  chapelnote: { n: 'A small plaque', silent: 1, talk: [{ when: () => true, lines: ["THE BELLRINGERS' CHAPEL. Rest your arms here between souls.", 'Somebody has been resting here for a very long time.'] }] },
  gearnote: { n: 'A warning plate', silent: 1, talk: [{ when: () => true, lines: ['THE GEARWORK MARROW. The machine that keeps the Heart beating. DO NOT TOUCH. DO NOT LISTEN TOO CLOSELY.', 'It is not beating now. It is only ticking, very fast, like something that has lost count.'] }] },
  boilernote: { n: 'A pressure gauge', silent: 1, talk: [{ when: () => true, lines: ['The needle is in the red. A label underneath says the red is fine.', 'A second label says the first label is lying.'] }] },
  vaultnote: { n: 'A brass plate', silent: 1, talk: [{ when: () => true, lines: ['THE HIGH STRONGVAULTS. Every name taken at the Gate is kept here, safe, for ever.', 'For ever is underlined three times.'] }] },
  stacksnote: { n: 'A ledger on a lectern', silent: 1, talk: [{ when: () => true, lines: ['Pages and pages of names, each with a line through it.', 'The last page is blank except for one word at the top: MORE.'] }] },
  eightnote: { n: 'A great sealed door', silent: 1, talk: [{ when: () => flag('lamps.all'), lines: ['All eight brackets around the door are warm now. The big one in the middle is still dark.', 'Something behind the door is awake. It is waiting for a reason to open it.'] }, { when: () => true, lines: ['A round door with eight empty lamp brackets around it, and a ninth in the middle, much bigger.', 'Carved underneath: WHEN EIGHT BURN IN THE CITY, THE NINTH COMES DOWN TO COUNT THEM.'] }] },
  tallow: {
    n: 'Mother Tallow', role: 'Keeps the Snuffed Wick, an inn', shop: 1, wares: "Mother Tallow's larder", talk: [
      { when: () => wardLit() >= 3, lines: ['All three houses lit. Listen to them. Tollan is tuning something, Fennick is hitting something, and Iva is telling them both to be quiet.', 'Sit down. Eat something. You look as if you have not eaten in a thousand years. Well. None of us have.'] },
      { when: () => flag('met.tallow'), lines: ['Still looking? The Choir is up the tower lift at the end of Wickstreet. The Gearwork is above that, and the Strongvaults above that. Mind the lanterns. They swing.'], then: 'wardQuest' },
      { when: () => true, lines: ['A guest! Come in, come in, mind the step. The step is new. Well. It is nine hundred years old. That is new, for the Ward.', 'I keep the Snuffed Wick. Soup, a bed, a warm brick. The Lamplighters used to stop here on the way up.', 'Three houses on Wickstreet have been dark since the Heart stopped. Their people went up into the city to see what was wrong, and they never came down.', 'If you are going up anyway, look for them. Tell them the soup is still on.'], then: 'wardQuest' }]
  },
  crier: {
    n: 'Ossian, the Crier', role: 'Calls the news, such as it is', talk: [
      { when: () => flag('lamps.all'), lines: ['Hear ye! Eight lamps burn in the city! The Strongvaults are humming! Nobody knows why! That is the news!'] },
      { when: () => flag('met.crier'), lines: ['Hear ye! Nothing has happened! Again! I will let you know the moment something does.'] },
      { when: () => true, lines: ['HEAR YE! A stranger in the Ward! Skeleton, small, armed, looking about! That is the news!', 'Sorry. Habit. I have called the news in this market for nine hundred years, and for the last few hundred there has not been any.', 'The Lamplighters went up to the Summit when the Heart stopped. They took the last lamps with them, and left us the dark, and a great deal of time.', 'Some say eight lamps still burn somewhere in the city, forgotten. Some say that if you lit them all, someone would come down to see who did it. I say that would be news.'] }]
  },
  tollan: {
    n: 'Brother Tollan, the Bellringer', role: 'Tunes and sells bells', shop: 1, wares: "Tollan's bells", talk: [
      { when: () => G.room && G.room.d.region === 'bellchoir' && flag('freed.tollan'), lines: ['Go on, I will follow. I know these stairs by their notes.'] },
      { when: () => G.room && G.room.d.region === 'bellchoir', lines: ['Shh. Shh! Do you hear it? No? Good. That is the first quiet I have had in two hundred years.', 'I came up to ring the souls home. Then there were no more souls, and the bells would not stop. I have been holding the last one still with both hands.', 'The hall is quiet now. Then I can go down. Is the Snuffed Wick still open? Is Mother Tallow still making that soup?', 'Then I am going home. Come and find me on Wickstreet. I will have bells to sell, small ones, that know when to stop.'], then: 'ward:tollan' },
      { when: () => true, lines: ['A small bell for you? They ring true. Most bells lie a little. These do not.'] }]
  },
  fennick: {
    n: 'Fennick, the Tinker', role: 'Mends and sells', shop: 1, wares: "Fennick's bench", talk: [
      { when: () => G.room && G.room.d.region === 'gearwork' && flag('freed.fennick'), lines: ['Go on ahead. I will catch you up. I just need to tighten one more thing. Then one more.'] },
      { when: () => G.room && G.room.d.region === 'gearwork', lines: ['Hand me that. No, the other one. No. Oh, you are not my apprentice. My apprentice is a brass bird, and it left.', 'I came up to fix the great wheel when it started to slip. I have been fixing it ever since. It is fixed now. It is fixed every hour. It slips every hour.', 'It is never going to hold, is it. Not without a Heart to drive it. Well. Then I will go down and fix something that wants fixing.', 'Wickstreet, the house with the crooked chimney. I made the chimney crooked on purpose. Come and see me.'], then: 'ward:fennick' },
      { when: () => true, lines: ['Springs, coils, a can of oil with one drop left. All of it works. I made sure.'] }]
  },
  iva: {
    n: 'Iva, the Clerk', role: 'Keeps honest books', shop: 1, wares: "Iva's desk", talk: [
      { when: () => G.room && G.room.d.region === 'strongvault' && flag('freed.iva'), lines: ['Go on. I need to finish this page. I always finish the page.'] },
      { when: () => G.room && G.room.d.region === 'strongvault', lines: ['Name? Oh. You do not have one. Neither do I, now. I wrote mine down by mistake and posted it into the wall.', 'I was a clerk here. I wrote down every name the Gate took, and posted them into the vaults, and never asked where they went.', 'Then the Heart stopped, and nobody came to collect them, and I started to read them. There are so many. Every one of them was somebody.', 'I cannot stay here with them. I will go down to the Ward and keep honest books for once. Come and see me on Wickstreet.'], then: 'ward:iva' },
      { when: () => true, lines: ['I keep the books for the whole street now. Every shard accounted for. It is very satisfying.'] }]
  }
});
Object.assign(SHOPS, {
  kioskW: [{ id: 'wardMap', kind: 'key', price: 90, n: "Map of the Lamplighters' Ward", d: 'Every street of the Ward.' }],
  kioskC: [{ id: 'choirMap', kind: 'key', price: 100, n: 'Map of the Choir of Hollow Bells', d: 'Every room of the Choir, printed on a hymn sheet.' }],
  kioskG: [{ id: 'gearMap', kind: 'key', price: 110, n: 'Map of the Gearwork Marrow', d: 'A diagram of the whole machine.' }],
  kioskV: [{ id: 'vaultMap', kind: 'key', price: 120, n: 'Map of the High Strongvaults', d: 'Every vault, stamped twice.' }],
  tallow: [{ id: 'warmbrick', kind: 'relic', price: 380 }],
  tollan: [{ id: 'chimecharm', kind: 'relic', price: 450 }],
  fennick: [{ id: 'springcoil', kind: 'relic', price: 420 }],
  iva: [{ id: 'inkpot', kind: 'relic', price: 420 }]
});
Object.assign(HOMES, { tollan: () => flag('freed.tollan'), fennick: () => flag('freed.fennick'), iva: () => flag('freed.iva') });
export const wardLit = () => ['tollan', 'fennick', 'iva'].filter(k => flag('freed.' + k)).length; // the three houses on Wickstreet
const CITYSTORIES = {
  tallow: ['I was a baker in the Ward when it still had flour. When the Lamplighters began taking names at the Gate, I started feeding the souls who were sent back down, so they would not go hungry on the way.', "The Provost said it was not my business. I said soup is everybody's business. He let me be, because the Lamplighters liked the soup too."],
  crier: ["I was the Provost's crier. I called out every new law, every name struck off, every soul turned away. I called it all in the same cheerful voice.", "One day I called out my own sister's name, struck off. I kept smiling. I have been trying to stop smiling for nine hundred years."],
  tollan: ['I joined the Choir as a boy, to ring bells. Nobody told me the bells were for souls. I thought they were for weddings.', 'I rang a bell for every soul carried up. Then the Lamplighters began to carry fewer and fewer, and they told us to ring anyway, so the city would not notice.', 'I noticed. I am a bellringer. I notice when something rings false.'],
  fennick: ['I was the hundredth tinker in the Marrow, and the last. The others went home when the wheel began to slip. I stayed, because somebody had to.', 'The brass birds were mine. I built them to help, and to keep me company. When the Heart stopped they kept working anyway. I never taught them how to stop.'],
  iva: ['I was a clerk of the Strongvaults for four hundred years. I had the neatest hand in the city. The Provost said so.', 'I never asked why the names were taken. A clerk writes things down. That is all a clerk does.', 'I have been asking ever since.'] };
for (const k in CITYSTORIES) NPCS[k].story = CITYSTORIES[k];
// ---------- the world notices: things people say once, when something has changed (checked before their usual lines) ----------
const rxWields = w => G.save.equipment.weapon === w, rxWearsBone = b => Object.entries(G.save.equipment).some(([k, v]) => k !== 'weapon' && v === b), rxBeat = b => flag('boss.' + b), rxOwns = r => G.save.relics.includes(r);
export const REACT = {
  smith: [
    { id: 'maul', when: () => rxWields('maul'), lines: ['Is that a Tomb Maul? Let me see. Heavy. Honest. Slow as a funeral. I like it.', 'Hit things with the flat part. The flat part is the whole of it.'] },
    { id: 'needle', when: () => rxWields('needle'), lines: ['A Bone Needle. Quick little thing. Most people break those in a week. You have not. Interesting.'] },
    { id: 'pike', when: () => rxWields('pike'), lines: ['A Grave Pike! Keep them at the end of it. That is the whole trick of a pike. The other end is for you.'] },
    { id: 'three', when: () => (G.save.wlv[G.save.equipment.weapon] || 0) >= 3, lines: ['Plus three. That is as sharp as I can make anything. You could shave a ghost with that.'] },
    { id: 'king', when: () => rxBeat('king'), lines: ['They say the King is down. I sharpened his sword once, when he was young. He said thank you. Kings do not usually say thank you.'] }],
  sorrel: [
    { id: 'king', when: () => rxBeat('king'), lines: ['The Heart beats again. I felt it in the well water. A little warmer, every morning.', 'Do not let me keep you. I suspect the world is not finished with you yet.'] },
    { id: 'city', when: () => !!G.save.rooms.wlanding, lines: ['You have been up in the city? The Lamplighters\' city? And it is still standing?', 'My mother used to say the lamps up there could be seen from the graveyard. I never saw them. I always looked.'] },
    { id: 'lamps', when: () => flag('lamps.all'), lines: ['Look up. No, higher. There. Eight little lights, above the cathedral, where there were none.', 'Did you do that? Of course you did.'] }],
  apprentice: [
    { id: 'king', when: () => rxBeat('king'), lines: ['You stopped the King! Tam would have written a song about it. A bad one. I miss him.'] }],
  cartographer: [
    { id: 'maps', when: () => G.save.unlockedAreaMaps.length >= 10, lines: ['Ten maps! Ten! You are a better customer than the whole of the old kingdom put together.', 'Mind you, most of the old kingdom could not read.'] }],
  surveyor: [
    { id: 'city', when: () => !!G.save.rooms.ogate, lines: ['You went through the Ossein Gate. I have wanted to map that city all my life. Is it tall? Tell me it is tall.', 'Never mind. Do not tell me. I want to see it myself.'] }],
  collector: [
    { id: 'relics', when: () => G.save.relics.length >= 30, lines: ['Thirty relics. You know, I have never once been offered a relic. People keep them. I would keep them too.', 'I only buy trinkets. Small sad things. Do not take it personally.'] },
    { id: 'sold', when: () => G.save.sold.length >= 5, lines: ['Five trinkets sold to me now. My stall has never been so cluttered. I am very happy.'] }],
  tallow: [
    { id: 'brick', when: () => rxOwns('warmbrick'), lines: ['Is that one of my warm bricks? Keep it, keep it. Nobody ever brings them back. I just like to know where they go.'] },
    { id: 'lamps', when: () => flag('lamps.all'), lines: ['The whole Ward came out into the street last night to look at the lamps. Even Ossian was quiet. For nearly a minute.'] }],
  crier: [
    { id: 'poles', when: () => flag('got.wvigil.ambush.wardtrial'), lines: ['HEAR YE! The Hall of Poles has been won, by a skeleton, small! First news in four hundred years! I may weep!'] },
    { id: 'vault', when: () => flag('got.vtrial.ambush.vaulttrial'), lines: ['HEAR YE! The Counting Room in the Strongvaults has been cleared! The Vaultkeeper has stopped counting! It never stopped before!'] }],
  tollan: [
    { id: 'clapper', when: () => rxOwns('clapper'), lines: ['You have a clapper. From the Quiet Stair? That was old Hollin\'s bell. It rang a soul home every hour for a thousand years.', 'Keep it. It deserves to rest somewhere it is not expected to ring.'] }],
  fennick: [
    { id: 'oil', when: () => rxOwns('oilcan'), lines: ['My oil can! The one with one drop in it! I was saving that drop.', 'No, keep it. You move like a well-oiled thing now. I am proud of you, and of the drop.'] }],
  iva: [
    { id: 'seal', when: () => rxOwns('provostseal'), lines: ['The Provost\'s seal. He stamped every taken name with that. You should break it.', 'You should keep it, actually. So that nobody else can ever use it again.'] },
    { id: 'lamps', when: () => flag('lamps.all'), lines: ['The sealed door in the Vault of Names. All eight brackets are warm now. I can feel it from here.', 'Whatever is behind it kept the names. I wrote them down for it. Be careful.'] }],
  mason: [
    { id: 'crown', when: () => rxWearsBone('kingSkull'), lines: ['That skull. You are wearing the King\'s skull. I cut the stone for his crypt, you know. He never used it.', 'Well. Suits you better than it suited him.'] }],
  keeper: [
    { id: 'lamps', when: () => flag('lamps.all'), lines: ['The city\'s eight lamps are lit. I can see them from the top of the lighthouse, if I squint. And I always squint.'] }],
  mourner: [
    { id: 'abbess', when: () => rxBeat('abbess'), lines: ['The Abbess of Names is gone. She remembered everyone. Now somebody will have to remember her.', 'I will. I am good at that.'] }]
};
// ---------- phase 4: the people of the Lantern Hollows, the Rootdeep and the far coast ----------
Object.assign(NPCS, {
  joss: { n: 'Joss, the Wickmaker', role: 'Lights candles for the lost', talk: [
    { when: () => flag('met.joss'), lines: ['Every candle here is for somebody who has not come home. I light a new one each night. I have not run out of names yet.'] },
    { when: () => true, lines: ['Oh! Mind the candles. No, that one. And that one. Mind all of them, really.', 'I make the wicks for the Hollows. When a soul goes missing, somebody brings me its name, and I light a candle so it can find its way back.', 'Nobody has brought me a name in a long time. So I light the old ones again. They might still be on their way.'] }] },
  burl: { n: 'Burl, the Rootwarden', role: 'Tends the roots of the city', talk: [
    { when: () => flag('met.burl'), lines: ['Listen. Can you hear them? The roots are growing. Very slowly. They are always growing towards something.'] },
    { when: () => true, lines: ['Careful where you step. That root is three thousand years old. So is that one. They are all very old, and very tired.', 'The whole city of bone stands on these roots. When the Heart beat, they drank from it. Now they drink from the dark.', 'I keep them company. Somebody should. They hold everything up, and nobody ever comes down to say thank you.'] }] },
  maren: { n: 'Maren, the Bell Diver', role: 'Dives for drowned bells', talk: [
    { when: () => flag('met.maren'), lines: ['Seven bells still down there. I can hear them when the tide turns. I will have them all up one day. Every one.'] },
    { when: () => true, lines: ['You came through the water? Good. Most people do not like the water. I like it better than the air. It is quieter.', 'There were eleven steeples here, before the sea came up. Every one had a bell. I have brought up four.', 'The Choir in the city rings souls home. Down here, the drowned bells ring for the souls the sea took. Somebody has to bring them up, so they can be heard.'] }] },
  corra: { n: 'Corra, the Glassblower', role: 'Blows glass from coral', talk: [
    { when: () => flag('met.corra'), lines: ['Hold this up to the light. See the colours? Every one is a different sea. The reef remembers all of them.'] },
    { when: () => true, lines: ['Stand still. No, stiller. There. The light is just right on your skull. You would make a good vase.', 'The reef grows glass, if you are patient. I break off a little and blow it into lamps for the city. Well. I did. Nobody comes for lamps now.', 'I keep making them anyway. Somebody will need a light again one day. I would like it to be a pretty one.'] }] },
  hask: { n: 'Captain Hask', role: 'Holds Fort Brinewall', talk: [
    { when: () => flag('met.hask'), lines: ['Still holding. The wall is still holding. Eleven medals say it will hold another hundred years.'] },
    { when: () => true, lines: ['HALT. State your business. Ah. A skeleton. Carry on, then, but stay off the battlements.', 'I am the captain of Fort Brinewall. The garrison is around somewhere. They still guard the walls, even if they have forgotten who they are guarding them from.', 'The sea came over the wall a thousand years ago. I never gave the order to leave. Nobody ever told me I was allowed to.'] }] },
  wren: { n: 'Old Wren, the Wrecker', role: 'Lives off what the sea brings', talk: [
    { when: () => flag('met.wren'), lines: ['Anything new washed up? No? The sea is being stingy. It will make up for it. It always does.'] },
    { when: () => true, lines: ['Ho! A visitor! Nothing comes to the Isles but wrecks and weather. You are neither, I hope.', 'I keep a fire on the highest rock, so ships can find their way in. Then I take what they leave behind. That is fair, I think. I keep them safe, and they keep me fed.', 'There have been no ships for a very long time. I keep the fire lit. You never know.'] }] },
  hollowsnote: { n: 'A wax-covered sign', silent: 1, talk: [{ when: () => true, lines: ['THE LANTERN HOLLOWS. Keep a light burning for the lost.', 'Under it, scratched in smaller letters: and mind the ones that walk.'] }] },
  rootnote: { n: 'A sign grown into the root', silent: 1, talk: [{ when: () => true, lines: ['THE ROOTDEEP. Below the quarry, below everything. Do not cut the roots.', 'Someone has added: they cut back.'] }] },
  steeplenote: { n: 'A barnacled board', silent: 1, talk: [{ when: () => true, lines: ['THE PARISH OF ELEVEN BELLS. Services at dawn and dusk.', 'The water has reached the line that says dusk.'] }] },
  reefnote: { n: 'A sign of coloured glass', silent: 1, talk: [{ when: () => true, lines: ['THE GLASSCORAL REEF. Glass flowers may be picked by permit only.', 'The permit office is under forty feet of water.'] }] },
  fortnote: { n: 'A painted order', silent: 1, talk: [{ when: () => true, lines: ['FORT BRINEWALL. By order of the Captain: the wall will be held.', 'Nobody has signed the order to stop.'] }] },
  islenote: { n: 'A driftwood marker', silent: 1, talk: [{ when: () => true, lines: ['THE SHELLWRACK ISLES. Wreckers welcome. Ships, less so.', 'There is a small fire painted at the bottom, very carefully.'] }] },
  racenote: { n: 'A worn shrine stone', silent: 1, talk: [{ when: () => true, lines: ['A runner is carved on the stone, mid-stride. Under it: OUTRUN YOUR OWN SHADOW.', 'Ring the shrine bell, and run to the far stone before the bell stops.'] }] }
});
Object.assign(CITYSTORIES, {
  joss: ['I lost my brother in the Hollows when we were small, before we were bones. Somebody lit a candle for him in a window, and he found his way home.', 'I have been lighting candles ever since. When the Heart stopped, the souls stopped coming home. I did not stop lighting the candles.'],
  burl: ['I was a gardener in the city above. I grew bone roses, which are like roses but more patient.', 'When the Heart stopped, the roots started to dry. I came down to water them with my own soul, a drop at a time. There is a lot of soul left in me. There are a lot of roots.'],
  maren: ['I was a sexton in the parish of eleven bells. My job was to ring them, every dawn and dusk, for a thousand years.', 'When the sea came, I was up the tallest steeple. I rang until the water reached my bell. Then I learned to swim.'],
  corra: ['I made the lamps the Lamplighters carried. Every lamp on every pole, from the reef glass.', 'When I learned what the lamps were used for, I stopped. They found another glassblower. I have been making lamps for nobody ever since, to make up for it.'],
  hask: ['I was given the fort because nobody else wanted it. It was a quiet post, they said. The sea has not attacked a wall in a thousand years, they said.', 'It had been saving up.'],
  wren: ['I was a lighthouse keeper on the bay, before Tamsin. I lost the light one stormy night, and a ship went down. I was sent out to the Isles after that.', 'I keep a fire now. It is not as bright as the lighthouse. It does not need to be. It only needs to be lit.']
});
for (const k of ['joss', 'burl', 'maren', 'corra', 'hask', 'wren']) NPCS[k].story = CITYSTORIES[k];
Object.assign(REACT, {
  hask: [{ id: 'medal', when: () => rxOwns('brinemedal'), lines: ['That is a Brinewall Medal. You found one of mine. I must have dropped it in the last flood.', 'Keep it. You have earned it, getting this far. Do not tell the garrison.'] }],
  maren: [{ id: 'bell', when: () => rxOwns('drownedbell'), lines: ['You brought one up! A drowned bell! That makes five.', 'Ring it now and then. It has been quiet for a very long time.'] }]
});
// ---------- phase 5: the Inkwell Galleries, the Summit Crown and the Undertow ----------
Object.assign(NPCS, {
  odo: { n: 'Odo, the Archivist', role: 'Keeps the record', talk: [
    { when: () => flag('act.3'), lines: ['You read your page. I know. The ink moved. It has not moved in nine hundred years.', 'Go up, or go down. The Provost is at the top of the city, and the drowned are at the bottom of the sea. I cannot tell you which. I only write things down.'] },
    { when: () => flag('met.odo'), lines: ['Every soul has a page here. Yours is somewhere past the bell alcove, behind a wall that is only pretending to be a wall.'] },
    { when: () => true, lines: ['Quiet, please. This is a library. Well. It is a record. A library you are allowed to leave.', 'Every soul who ever lived in Elarion has a page in the Galleries. Who they were, what they did, and whether they were let in.', 'There is a bell in the alcove past the gallery of faces. It shows what is hidden. I would ring it, but I am frightened of what I would find.'] }] },
  sable: { n: 'Sable, the Lamplighter', role: 'Refused the pole', talk: [
    { when: () => flag('boss.provost'), lines: ['He is gone, then. The crown is on the floor where he dropped it. Somebody will have to decide what to do with it.', 'I would not. But I am not you.'] },
    { when: () => flag('met.sable'), lines: ['The Provost is in the Crown Room, past the stair. He knows you are coming. He has known for a long time.'] },
    { when: () => true, lines: ['You climbed all the way up here? Then you have seen the city. All of it. And the line on the stair.', 'I was meant to be a Lamplighter. They gave me a pole and a ring and told me which souls to carry. I gave the pole back.', 'I have been sitting at the top of the city ever since, being disapproved of. It is very restful.'] }] },
  merrow: { n: 'Merrow, the Drowned Carrier', role: 'Waits at the bottom of the sea', talk: [
    { when: () => flag('met.merrow'), lines: ['They are all down here. Every soul that fell. They are not cold, and they are not frightened. They are only waiting for somebody to say they can go.'] },
    { when: () => true, lines: ['Oh. A dry one. Well, damp one. How did you get all the way down here?', 'I carried lamps on the harbour wall. When the city stopped taking souls, they fell, and we tried to catch them. We could not catch them all. Then we could not catch any.', 'At the very bottom there is a place where the tide goes out and never comes back. If somebody opened it, everyone down here could go home. Everyone. The city too.'] }] },
  kioskS: { n: 'A map kiosk', role: 'Sells the map of the Summit Crown', shop: 1, wares: 'the maps', talk: [{ when: () => true, lines: ['A gold kiosk at the top of the world. The card says: MAPS OF THE SUMMIT. FOR LAMPLIGHTERS ONLY. Somebody has crossed out the last two words.'] }] },
  inknote: { n: 'A brass plate', silent: 1, talk: [{ when: () => true, lines: ['THE INKWELL GALLERIES. Every soul, recorded. Every record, kept.', 'Under it, very small: Every mistake, kept too.'] }] },
  ordealnote: { n: 'Words cut into the wall', silent: 1, talk: [{ when: () => true, lines: ["THE BONECARVER'S ORDEAL. I cut the best bones in this city on wheels like these. They never once hurt a soul who moved well.", 'They will not kill you. They will only send you back to the last carved face you touched. Leap, dash, climb, hook, and change worlds. No cloak will hold you up in here.', 'Strike down on a wheel, if you dare. It throws you up again.'] }] },
  ordealend: { n: 'A last line, cut small', silent: 1, talk: [{ when: () => true, lines: ['You moved well.', 'I had only ever made one more of these, and nobody came to wear it. It is in the chest.'] }] },
  summitnote: { n: 'A gilded sign', silent: 1, talk: [{ when: () => true, lines: ['THE SUMMIT CROWN. Seat of the Provost. Souls past this point by invitation.', 'Nobody has been invited for nine hundred years.'] }] },
  undernote: { n: 'A sunken stone', silent: 1, talk: [{ when: () => true, lines: ['Letters cut deep, so the sea could not wear them away: HERE THE LOST WAIT.', 'Someone has scratched underneath: not for much longer.'] }] },
  gravenote: { n: 'The grave', silent: 1, talk: [{ when: () => true, lines: ['A grave with no name. You woke up in it.', 'If you listen very closely, it sounds hollow.'] }] }
});
Object.assign(SHOPS, { kioskS: [{ id: 'crownMap', kind: 'key', price: 120, n: 'Map of the Summit Crown', d: 'Every room at the top of the city.' }] });
Object.assign(CITYSTORIES, {
  odo: ['I was the hundredth archivist of the Galleries. The other ninety-nine are in the record. I have written my own page twice, and torn it out twice.', 'I wrote the line through your name. It was a very neat line. I have been sorry about it for nine hundred years.'],
  sable: ['I was the ninth child of a Lamplighter, and so I was meant to be one. I learned the vow, and the pole, and how to say no to souls.', 'On the day I was meant to say it, I looked at the soul in front of me, and I could not. So I said yes, and handed back the pole, and climbed up here to wait for somebody to say yes back.'],
  merrow: ['I carried lamps on the harbour wall, one carrier to the next, all the way out to sea. I was near the end of the line.', 'When the water came, I held my lamp up as high as I could, for as long as I could. I am still holding it. My arm is very tired.']
});
for (const k of ['odo', 'sable', 'merrow']) NPCS[k].story = CITYSTORIES[k];
// what people say as the last of the story unfolds: hints towards the Galleries and the hidden bosses, and what they make of it afterwards
for (const [k, L] of Object.entries({
  iva: [
    { id: 'hatch', when: () => flag('boss.king') && !G.save.rooms.ikentry, lines: ['There is a hatch in the ceiling of the Provost\'s Gallery. It was already cracked the day I left the Vaults.', 'Above it are the Galleries, where the record is kept. Every soul has a page up there. I wrote a great many of them.'] },
    { id: 'provost', when: () => rxBeat('provost'), lines: ['The Provost is gone? Then nobody is taking names any more.', 'I do not know what to do with my hands.'] }],
  burl: [
    { id: 'wall', when: () => G.save.abilities.includes('truesight') && !rxBeat('mother'), lines: ['You carry a bell that shows what is hidden? Then ring it in the secret room down here. One of its walls is not a wall.', 'Something sleeps behind it. Every root in the deep grows towards her.'] },
    { id: 'mother', when: () => rxBeat('mother'), lines: ['She is quiet again. Not asleep. Quiet.', 'The roots have stopped reaching. I think they found what they were reaching for.'] }],
  tallow: [{ id: 'ninth', when: () => rxBeat('ninth'), lines: ['The ninth lamp. My mother told me about it when I was small, to frighten me. A Lamplighter who would not put down the light, not even to sleep.', 'I am glad it can rest. I am glad it was you.'] }],
  sable: [{ id: 'ninth', when: () => rxBeat('ninth'), lines: ['The Ninth Lamplighter. They kept the lamp nobody spoke of, so the Provost would always have one more light than anyone else.', 'I was the ninth child. That pole was meant for me. Thank you for putting it down.'] }],
  crier: [{ id: 'provost', when: () => rxBeat('provost'), lines: ['HEAR YE! The Provost has been... ahem. The Provost is no longer in office! By order of nobody at all!', 'I do not know who to report this to. How wonderful.'] }],
  sorrel: [
    { id: 'act3', when: () => flag('act.3'), lines: ['The line on the stair moved this morning. Only one step.', 'Nobody in it can remember the last time it moved at all.'] },
    { id: 'name', when: () => rxBeat('nameless'), lines: ['You look different. Not taller. More finished. Did you find your name?', 'Do not tell me. Some things a soul should keep.'] }],
  surveyor: [{ id: 'act3', when: () => flag('act.3'), lines: ['The top of the city and the bottom of the sea, both open at once?', 'I will need more paper. A great deal more paper.'] }],
  joss: [{ id: 'name', when: () => rxBeat('nameless'), lines: ['One of my candles went out by itself this morning. Not blown out. Finished.', 'I think somebody came home.'] }],
  odo: [
    { id: 'blank', when: () => flag('act.3') && !rxBeat('nameless'), lines: ['There is one page in the Galleries with nothing on it at all. No name, no line. Only a little drawing of a grave. The grave you woke in.', 'If you go back to it with the bell, go alone, and bring everything you remember. All of it.'] },
    { id: 'name', when: () => rxBeat('nameless'), lines: ['I rubbed out the line. It was much harder than writing it.', 'Good lines are always hard to rub out. That is how you know they were good.'] }]
})) (REACT[k] ||= []).push(...L);
