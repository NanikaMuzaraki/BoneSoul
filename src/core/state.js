// ---------- shared game state. Everything that must survive a refresh lives in G.save ----------
export const VW = 480, VH = 270, TS = 16, TICK = 1 / 60;
export const G = {
  mode: 'menu', // menu, play
  save: null, slot: 0, P: null, room: null, foes: [], shots: [], picks: [], props: [], movers: [], later: [], boss: null, near: null,
  time: 0, stop: 0, slow: 0, shake: 0, fade: 1, white: 0, red: 0, focus: null, cam: { x: 0, y: 0, px: 0, py: 0 }, zoom: 1, vw: VW, vh: VH, look: 0, paused: false, frozen: 0, sim: false, co: null // co: net/coop.js while playing together
};
export const DEFAULT_SET = { master: .8, music: .6, sfx: .8, shake: 1, flashes: true, hud: true, scale: 1, assist: false, cam: 2, respawn: 2, mapSync: false, rumble: 1, touch: 0, tsize: 1, tstick: 1, talpha: 1, tlay: {}, keys: {}, pad: {} }; // cam: 1 close, 2 pulls back in big rooms, 3 pulls back further. respawn: 1 or 2 minutes before a beaten enemy can come back, 0 only when you rest. touch: buttons on the screen, 0 when the main pointer is a finger, 1 never, 2 always
export const SET = structuredClone(DEFAULT_SET);
export const later = (t, fn) => G.later.push({ t, fn });
// world flags: chests opened, walls broken, doors unlocked, people met
export const flag = k => !!G.save.flags[k];
export const setFlag = (k, v = 1) => { G.save.flags[k] = v; };
