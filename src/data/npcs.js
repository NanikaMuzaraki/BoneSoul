// ---------- who lives here and what they say. A line list is picked by the first entry whose "when" is true ----------
import { flag } from '../core/state.js';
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
    n: 'The Cartographer', role: 'Sells maps and odds and ends', shop: 1, talk: [
      { when: () => flag('met.cartographer'), lines: ['Still walking? Good. Still buying?'] },
      { when: () => true, lines: ['Shh. I am measuring this room. It is one room wide.', 'I draw maps of places I am too frightened to visit. You walk, I draw, everybody is happy.'] }]
  },
  headstone: { n: 'A small headstone', silent: 1, talk: [{ when: () => true, lines: ['Here lies no one. Do not wake them.', 'The dirt in front of it is fresh, and shaped like you.'] }] },
  mural: { n: 'A faded mural', silent: 1, talk: [{ when: () => true, lines: ['A great blue heart hangs over a city of bone. Little lights rise out of the houses and into it, and little lights fall back down.', 'In the last panel the heart is gray. Someone is running away from it with something small in their arms.'] }] }
};
export const SHOP = [
  { id: 'map', kind: 'key', price: 40, n: 'Map of the Forgotten Graveyard', d: 'Shows every room he has heard about.' },
  { id: 'collector', kind: 'charm', price: 90 }, { id: 'diggerHands', kind: 'bone', price: 75 }
];
export const INTRO = ['Under the earth there was a kingdom called Elarion, and at its center beat the Soulheart.', 'Every soul that left a body went home to it. Every soul came back. Nothing was ever lost.', 'Then, one night, the Soulheart stopped. The souls went out. The kingdom went quiet.', 'That was a long time ago. Nobody is left to wonder about it.', 'So nobody sees the small light that comes on, tonight, in a grave with no name.'];
