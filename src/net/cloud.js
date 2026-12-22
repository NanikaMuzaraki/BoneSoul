// ---------- cloud saves: a username and a password, no email ----------
// Firebase project "bonesouls", spoken to directly with fetch, so nothing extra is downloaded. Firebase sign-in needs an email
// address, so the username becomes a made-up one (name@bonesouls.firebaseapp.com) that never receives mail. Each player can only read
// and write players/<their id>/slots/<0, 1, 2 or coop>: the database rules check that (they are copied in README.md).
// The web config below is public by design: it names the project, and the rules do the protecting.
import { G } from '../core/state.js';
import { loadSlot, exportSlot, importSlot, unpack } from '../systems/save.js';
const FB = { key: 'AIzaSyCF-EhgPLMqfdh0qQJ28RZOE7wRHJpWS04', project: 'bonesouls', domain: 'bonesouls.firebaseapp.com' };
const CKEY = 'bonesoul.adventure.cloud', CLOUD_V = 1, CLOUD_MAX = 900000, AUTH = 'https://identitytoolkit.googleapis.com/v1/accounts:';
const FSDB = `https://firestore.googleapis.com/v1/projects/${FB.project}/databases/(default)/documents/players/`;
export const CLOUD_SLOTS = ['0', '1', '2', 'coop'];
export const cloudName = n => String(n || '').trim().toLowerCase(), nameOk = n => /^[a-z0-9_-]{3,20}$/.test(n);
const slotOf = id => id === 'coop' ? 'coop' : +id;
const WHY = {
  EMAIL_EXISTS: 'That username is taken. Choose another one, or sign in if it is yours.',
  INVALID_LOGIN_CREDENTIALS: 'Wrong username or password.', EMAIL_NOT_FOUND: 'Wrong username or password.', INVALID_PASSWORD: 'Wrong username or password.',
  USER_DISABLED: 'This account has been switched off.', TOO_MANY_ATTEMPTS_TRY_LATER: 'Too many tries. Wait a few minutes, then try again.',
  WEAK_PASSWORD: 'Use a longer password.', OPERATION_NOT_ALLOWED: 'Cloud saves are switched off at the moment.',
  CREDENTIAL_TOO_OLD_LOGIN_AGAIN: 'Sign in again, then try once more.', PERMISSION_DENIED: 'The cloud refused that. Sign out, sign in again and try once more.',
  RESOURCE_EXHAUSTED: 'The cloud is too busy today. Try again tomorrow.', QUOTA_EXCEEDED: 'The cloud is too busy today. Try again tomorrow.'
};
const fail = (t, code = '') => { const e = new Error(t); e.cloud = true; e.code = code; throw e; };
const post = b => ({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
async function call(url, opt) {
  let r; try { r = await fetch(url, opt); } catch (e) { fail(navigator.onLine === false ? 'You are offline. Cloud saves need the internet.' : 'Could not reach the cloud. Check your connection and try again.', 'NET'); }
  let d = null; try { d = await r.json(); } catch (e) { /* an empty answer */ }
  if (r.ok) return d || {};
  const m = String(d && d.error && d.error.message || ''), code = (m.match(/^[A-Z_]+(?=$|[\s:])/) || [d && d.error && d.error.status || String(r.status)])[0];
  fail(WHY[code] || `The cloud could not do that (${code}). Try again later.`, code);
}
export const Cloud = {
  name: '', uid: '', refresh: '', token: '', until: 0, known: {},
  get on() { return !!this.uid; },
  load() { try { const d = JSON.parse(localStorage.getItem(CKEY)); if (d && typeof d.uid === 'string' && typeof d.refresh === 'string' && nameOk(d.name)) Object.assign(this, { name: d.name, uid: d.uid, refresh: d.refresh, known: d.known && typeof d.known === 'object' ? d.known : {} }); } catch (e) { } },
  keep() { try { if (this.uid) localStorage.setItem(CKEY, JSON.stringify({ name: this.name, uid: this.uid, refresh: this.refresh, known: this.known })); else localStorage.removeItem(CKEY); } catch (e) { } },
  // make = true creates the account. Throws with a sentence a player can read
  async enter(name, pass, make) {
    name = cloudName(name); pass = String(pass || ''); if (!nameOk(name)) fail('A username has 3 to 20 letters, numbers, - or _.'); if (pass.length < 8) fail('A password has at least 8 characters.');
    const d = await call(AUTH + (make ? 'signUp' : 'signInWithPassword') + '?key=' + FB.key, post({ email: `${name}@${FB.domain}`, password: pass, returnSecureToken: true }));
    if (d.localId !== this.uid) this.known = {}; Object.assign(this, { name, uid: d.localId, refresh: d.refreshToken, token: d.idToken, until: Date.now() + (+d.expiresIn - 60) * 1000 }); this.keep();
  },
  out() { Object.assign(this, { name: '', uid: '', refresh: '', token: '', until: 0, known: {} }); this.keep(); },
  async auth() { // a fresh sign-in token; they last an hour
    if (!this.uid) fail('Sign in first.'); if (this.token && Date.now() < this.until) return this.token;
    let d; try { d = await call('https://securetoken.googleapis.com/v1/token?key=' + FB.key, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(this.refresh) }); }
    catch (e) { if (e.code !== 'NET') { this.out(); fail('You were signed out. Sign in again.', 'OUT'); } throw e; }
    Object.assign(this, { token: d.id_token, refresh: d.refresh_token, until: Date.now() + (+d.expires_in - 60) * 1000 }); this.keep(); return this.token;
  },
  async db(path, method = 'GET', body) { const t = await this.auth(); return call(FSDB + this.uid + '/slots' + path, { method, headers: { Authorization: 'Bearer ' + t, ...(body ? { 'Content-Type': 'application/json' } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}) }); },
  // what the cloud holds: { '0': { text, at, save }, ... }. A copy that cannot be read is left out
  async list() {
    const d = await this.db('?pageSize=10'), L = {};
    for (const doc of d.documents || []) { const id = String(doc.name).split('/').pop(), f = doc.fields || {}; if (!CLOUD_SLOTS.includes(id) || !f.save || typeof f.save.stringValue !== 'string') continue; try { L[id] = { text: f.save.stringValue, at: +(f.at && f.at.integerValue) || 0, save: unpack(f.save.stringValue) }; } catch (e) { } }
    return L;
  },
  async up(id) {
    id = String(id); const s = loadSlot(slotOf(id)).save, text = s && exportSlot(slotOf(id)); if (!text) fail('This journey cannot be read.'); if (text.length >= CLOUD_MAX) fail('This journey is too big for the cloud.');
    await this.db('/' + id, 'PATCH', { fields: { save: { stringValue: text }, at: { integerValue: String(Math.round(s.at)) }, v: { integerValue: String(CLOUD_V) } } }); this.known[id] = Math.round(s.at); this.keep();
  },
  down(id, copy) { id = String(id); importSlot(slotOf(id), copy.text); this.known[id] = copy.at; this.keep(); }, // the journey it replaces is kept as the backup
  async remove(pass) { // asks for the password again, then deletes every cloud copy and the account
    await this.enter(this.name, pass, false); const L = await this.db('?pageSize=10');
    for (const doc of L.documents || []) { const id = String(doc.name).split('/').pop(); if (CLOUD_SLOTS.includes(id)) await this.db('/' + id, 'DELETE'); }
    await call(AUTH + 'delete?key=' + FB.key, post({ idToken: await this.auth() })); this.out();
  },
  // after resting at an altar. Uploads only when the cloud has no copy of this slot, or holds the copy this computer last sent or
  // fetched, so a journey played further on another computer is never overwritten. Returns a line to show, or ''
  async rested() {
    if (!this.on || G.co || G.sim || !Number.isInteger(G.slot)) return ''; const id = String(G.slot);
    try { const L = await this.list(), c = L[id]; if (c && c.at !== this.known[id] && c.at !== Math.round(G.save.at)) return 'The cloud has a different copy of this journey, so it was not uploaded. Choose in Load game, Cloud saves.'; await this.up(id); return 'Saved in the cloud too'; }
    catch (e) { return e.code === 'NET' ? '' : e.cloud ? e.message : ''; }
  }
};
Cloud.load();
