// ---------- nothing stands in front of anything else. Small moves, made after every other table has had its say ----------
// [room, what, column, row, new column] A letter is a piece of the room's shape. Chests, caches and memories never move: saves know them by their column
import { ROOMS } from '../data/rooms.js';
import './platforms.js';
export const TIDY = [
  ['upper', 'lamp', 21, 12, 19], ['thornway', 'glow', 4, 12, 6], ['pocket', 'lamp', 21, 12, 20], ['hearth', 'brazier', 20, 12, 15], ['cellar', 'lever', 9, 12, 7],
  ['graves', 'mover', 47, 5, 46], ['cloister', 'candle', 11, 12, 10], ['cloister', 'candle', 24, 12, 25], ['crevasse', 'mover', 21, 19, 23], ['nave', 'candle', 24, 12, 23],
  ['candlehall', 'candle', 11, 12, 10], ['candlehall', 'candle', 17, 12, 16], ['candlehall', 'candle', 24, 12, 26], ['sealedhollow', 'glow', 5, 12, 7], ['hmwest', 'P', 10, 44, 9],
  ['hmlow', 'mover', 16, 13, 14], ['hmwell', 'lamp', 19, 29, 18], ['hmhigh', 'lamp', 9, 29, 5], ['hmhigh', 'lamp', 45, 29, 44], ['qmouth', 'npc', 6, 12, 5],
  ['qcut', 'mover', 38, 27, 40], ['qcut', 'lamp', 38, 29, 37], ['qcut', 'mover', 40, 27, 42], ['fdeep', 'cap', 101, 12, 105], ['dwharf', 'plaque', 37, 12, 38],
  ['dlanding', 'plaque', 6, 12, 9], ['seast', 'brazier', 2, 12, 5], ['bpier', 'lamp', 84, 12, 85], ['oshrine', 'plaque', 21, 12, 22], ['ohook', 'lamp', 4, 12, 6],
  ['cnave', 'lamp', 4, 12, 7], ['cbelfry', 'lamp', 36, 12, 37], ['gboiler', 'decor', 24, 12, 22], ['gloft', 'lever', 20, 12, 21], ['vcrown', 'lamp', 38, 12, 40],
  ['hwwest', 'lamp', 14, 12, 15], ['hwtrial', 'cap', 40, 12, 42], ['stloft', 'decor', 40, 12, 39], ['bwgate', 'lamp', 40, 10, 36], ['bwyard', 'lamp', 64, 12, 60],
  ['skgap', 'lamp', 5, 12, 4], ['skwest', 'lamp', 74, 12, 75], ['skcave', 'lamp', 40, 12, 41], ['ikeast', 'decor', 20, 12, 22], ['smbell', 'lever', 14, 12, 15],
  ['longdrop', 'lamp', 10, 41, 12], ['cloister', 'candle', 17, 12, 16], ['hmwell', 'lamp', 27, 29, 28], ['hmhigh', 'tomb', 12, 29, 12.4], ['wrow', 'lamp', 57, 12, 22],
  ['olift', 'P', 10, 69, 11],
  ['hub', 'lamp', 12, 12, 13], ['hub', 'mover', 9, 7, 10], ['ossuary', 'lamp', 42, 12, 43], ['nest', 'glow', 32, 12, 35], ['pocket', 'lamp', 20, 12, 16],
  ['hearth', 'brazier', 11, 12, 10], ['cellar', 'lever', 7, 12, 12], ['chimneys', 'brazier', 34, 12, 35], ['glowroot', 'glow', 37, 4, 38], ['mossheart', 'glow', 20, 10, 19],
  ['hmwell', 'lamp', 18, 29, 12], ['bpier', 'lamp', 85, 12, 86], ['vstacks', 'mover', 10, 9, 7], ['hwmarket', 'candle', 14, 10, 15], ['hwmarket', 'candle', 26, 10, 25],
  ['stloft', 'decor', 39, 12, 38], ['rfgarden', 'lamp', 38, 12, 39], ['smbell', 'lever', 15, 12, 16], ['hearth', 'brazier', 15, 12, 15.6], ['hearth', 'npc', 17, 12, 18],
];
for (const [id, k, x, y, nx] of TIDY) { const R = ROOMS[id]; if (k.length === 1) { const s = R.shape.find(s => s[0] === k && s[1] === x && s[2] === y); if (s) s[1] = nx; } else { const t = R.things.find(t => t[0] === k && t[1] === x && t[2] === y); if (t) { if (t[3] && t[3].to > 0) t[3].to += nx - x; t[1] = nx; } } }
