// ---------- the Bonecarver's Ordeal: seven rooms past the end of everything, for whoever wants to find out ----------
// trial: 1 changes three rules in a room. The wheels and the spikes take no health, they only send you back. You wake at the last carved mark you
// touched, not at the last ground you stood on. And the slow falls (Gale Cloak, Drifting) do nothing, so the course is the same for everybody.
// A wheel is a mover: ['mover', x, y, { kind: 'saw', r, dx, dy, orb, T, ph }]. x, y: the tile it turns in. r: its size in pixels. dx, dy: how many tiles it
// travels each way. orb: tiles from the middle if it goes in a circle (T below zero turns the other way). T: seconds for one round. ph: where in the round it starts
import { ROOMS } from './rooms.js';
const saw = (x, y, o) => ['mover', x, y, { kind: 'saw', w: 0, r: 13, T: 3, ph: 0, ...o }], mark = (x, y, id) => ['mark', x, y, { id }], pit = (x, w) => [['E', x, 13, w, 2], ['K', x, 14, w]];
const room = (n, at, size, open, shape, things, more) => ({ n, region: 'ordeal', act: 3, trial: 1, at, size, open, biome: 'citadel', shape, things, ...more });
Object.assign(ROOMS, {
  otgate: room("The Carver's Door", [1820, -611], [40, 17], 'LR', [['S', 18, 11, 6, 2]],
    [['lamp', 37, 12], ['plaque', 31, 12, { npc: 'ordealnote' }], ['altar', 21, 10, { id: 'ordeal' }], ['lamp', 27, 12], ['chest', 14, 12, { give: ['key', 'ordealMap'], id: 'ordealMap' }], ['lamp', 5, 12]], { trial: 0 }),
  otlathe: room('The Lathes', [1750, -611], [70, 17], 'LR',
    [...pit(44, 16), ['S', 54, 11, 2, 4], ['S', 49, 10, 2, 5], ...pit(22, 18), ['S', 35, 11, 2, 4], ['S', 25, 10, 2, 5], ['S', 6, 2, 10, 6], ['F', 6, 8, 10]],
    [mark(64, 12, 'a'), saw(57, 9, { dy: 3, T: 2.6 }), saw(52, 8, { dy: 3, T: 2.6, ph: .5 }), saw(46, 8, { dy: 3.5, T: 2.8, ph: .2 }), mark(42, 12, 'b'), saw(38, 9, { dy: 3, T: 2.4 }), saw(30.5, 8, { orb: 3, T: 3.2, r: 15 }), saw(23, 8, { dy: 2.5, T: 2.6, ph: .4 }), mark(19, 12, 'c'), saw(10.5, 12, { dx: 5, T: 4.4, r: 11 }), mark(3, 12, 'd')]),
  otwell: room('The Throat of Wheels', [1720, -650], [30, 56], 'R',
    [['E', 28, 9, 2, 4], ['S', 2, 2, 5, 50], ['S', 23, 13, 5, 35], ['S', 13, 20, 3, 28], ['S', 16, 34, 2, 1], ['S', 11, 34, 2, 1], ['S', 23, 2, 5, 5], ['F', 23, 7, 5]],
    [mark(25, 51, 'a'), saw(22.5, 41, { dy: 4, T: 3.4 }), saw(15.7, 41, { dy: 4, T: 3.4, ph: .5 }), saw(6.5, 41, { dy: 4, T: 3 }), saw(12.4, 41, { dy: 4, T: 3, ph: .5 }), mark(17, 33, 'b'), mark(11, 33, 'c'), saw(19.5, 26, { orb: 2, T: 2.8, r: 11 }), saw(9.5, 26, { orb: 2, T: -2.8, r: 11 }), mark(14, 19, 'd'), saw(19, 15, { dx: 2.5, T: 2.6, r: 15 }), mark(25, 12, 'e')]),
  otlantern: room('The Walk of Hooks', [1750, -650], [80, 17], 'LR',
    [...pit(8, 27), ...pit(41, 27), ['S', 53, 11, 2, 4]],
    [mark(5, 12, 'a'), ['hook', 12, 7], ['hook', 19, 7], ['hook', 26, 7], saw(15.5, 7, { dy: 4, T: 3.2 }), saw(22.5, 7, { dy: 4, T: 3.2, ph: .5 }), saw(30, 9, { orb: 2, T: 2.8, r: 11 }), mark(37, 12, 'b'), ['hook', 45, 7], saw(49, 8, { dy: 3.5, T: 2.8 }), mark(53, 10, 'c'), saw(56.5, 6, { dy: 3, T: 2.6, ph: .3 }), ['hook', 58, 7], ['hook', 64, 6], saw(61, 9, { dx: 2, T: 2.2, r: 11 }), mark(70, 12, 'd')]),
  ottwin: room('Two Minds', [1830, -650], [70, 17], 'LR',
    [...pit(8, 25), ['Y', 11, 11, 3, 1], ['Y', 17, 10, 3, 1, 'v'], ['Y', 23, 9, 3, 1], ['Y', 29, 11, 2, 1, 'v'], ...pit(38, 25), ['Y', 41, 10, 3, 1, 'v'], ['Y', 47, 2, 1, 11], ['Y', 49, 11, 3, 1], ['Y', 54, 2, 1, 11, 'v'], ['Y', 57, 10, 3, 1, 'v']],
    [mark(5, 12, 'a'), saw(15, 7, { dy: 4, T: 2.8 }), saw(21, 7, { dy: 4, T: 2.8, ph: .5 }), saw(27, 8, { orb: 2, T: 2.6, r: 11 }), mark(35, 12, 'b'), saw(45, 7, { dy: 3.5, T: 2.6 }), saw(52.5, 6, { dy: 3, T: 2.4, r: 11 }), saw(61.5, 8, { dy: 3.5, T: 2.6, ph: .5 }), mark(66, 12, 'c')]),
  otlast: room('The Perfect Cut', [1900, -650], [90, 17], 'LR',
    [...pit(8, 23), ...pit(38, 21), ['Y', 47, 11, 3, 1], ['S', 52, 8, 2, 7], ['S', 66, 2, 17, 6], ['F', 66, 8, 17]],
    [mark(5, 12, 'a'), ...[11, 15, 19, 23, 27].map((x, i) => saw(x, 11, { dy: .8, T: 2.2, ph: i % 2 * .5, r: 12 })), mark(34, 12, 'b'), ['hook', 42, 7], saw(45.5, 8, { dy: 3.5, T: 2.6 }), saw(53, 4, { dy: 1.5, T: 2.6, r: 9, ph: .5 }), saw(56.5, 8, { orb: 2.5, T: 2.8 }), mark(62, 12, 'c'), saw(70, 12, { dx: 4, T: 3.8, r: 11 }), saw(79, 12, { dx: 4, T: 3.8, r: 11, ph: .5 }), mark(86, 12, 'd')]),
  otrest: room("The Bonecarver's Rest", [1990, -650], [30, 17], 'L', [['S', 13, 11, 6, 2]],
    [['lamp', 5, 12], ['plaque', 9, 12, { npc: 'ordealend' }], ['chest', 16, 10, { give: ['wear', 'back.wheel'], id: 'ordeal' }], ['cache', 21, 12, { n: 200, id: 'ordeal' }], ['lamp', 23, 12], ['entry', 26, 12, { to: 'otgate', at: [10, 12], out: 1 }]], { trial: 0 })
});
ROOMS.smstair.open = 'LR';
