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
  headstone: { n: 'A small headstone', silent: 1, talk: [{ when: () => true, lines: ['Here lies no one. Do not wake them.', 'The dirt in front of it is fresh, and shaped like you.'] }] },
  mural: { n: 'A faded mural', silent: 1, talk: [{ when: () => true, lines: ['A great blue heart hangs over a city of bone. Little lights rise out of the houses and into it, and little lights fall back down.', 'In the last panel the heart is gray. Someone is running away from it with something small in their arms.'] }] }
};
export const SHOPS = { cartographer: [
  { id: 'map', kind: 'key', price: 40, n: 'Map of the Forgotten Graveyard', d: 'Shows every room he has heard about.' },
  { id: 'collector', kind: 'charm', price: 90 }, { id: 'diggerHands', kind: 'bone', price: 75 }
], nettle: [
  { id: 'rootMap', kind: 'key', price: 60, n: 'Map of Hollowroot Forest', d: 'Shows every room she has sewn into it.' },
  { id: 'thornHands', kind: 'bone', price: 130 }
], barnaby: [
  { id: 'seaMap', kind: 'key', price: 80, n: 'Chart of the Sunken Kingdom', d: 'Shows every room he has fished in.' },
  { id: 'coralHands', kind: 'bone', price: 160 }
], mags: [
  { id: 'ashMap', kind: 'key', price: 100, n: 'Plan of the Ashen Depths', d: 'Shows every room that has not burned.' },
  { id: 'sootSkull', kind: 'bone', price: 200 }
], quill: [
  { id: 'frostMap', kind: 'key', price: 120, n: 'Floor Plan of the Reliquary', d: 'Shows every room that is on the inventory.' },
  { id: 'glassLegs', kind: 'bone', price: 240 }
], tithe: [
  { id: 'soulMap', kind: 'key', price: 140, n: 'Order of Service', d: 'Shows every room of the Soul Cathedral that is open to the public.' },
  { id: 'pilgrimLegs', kind: 'bone', price: 260 },
  { id: 'sight', kind: 'charm', price: 320 }
] };
export const INTRO = ['Under the earth there was a kingdom called Elarion, and at its center beat the Soulheart.', 'Every soul that left a body went home to it. Every soul came back. Nothing was ever lost.', 'Then, one night, the Soulheart stopped. The souls went out. The kingdom went quiet.', 'That was a long time ago. Nobody is left to wonder about it.', 'So nobody sees the small light that comes on, tonight, in a grave with no name.'];
