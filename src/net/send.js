// ---------- moving a journey straight to another computer ----------
// Both computers type the same short code. The one sending gives the save to the first computer that turns up, that one checks it,
// keeps it and says so, and then both leave. It uses the same meeting servers as playing together, in a room of its own.
import { TRYSTERO, NET_V, randomId, cleanCode } from './net.js';
const SEND_APP = 'bonesoul-adventure-send-1', SEND_WAIT = 180000;
export const Send = {
  room: null, visit: 0, code: '',
  stop() { this.visit++; clearTimeout(this.timer); const r = this.room; this.room = null; this.code = ''; if (r) Promise.resolve(r.leave()).catch(() => { }); },
  // the computer that has the save. on: say(text, bad), done()
  give(text, on) { const code = randomId(6); this.open(code, on, (r, v, say) => { const out = r.makeAction('save'), back = r.makeAction('kept'); let sent = '';
    r.onPeerJoin(({ peerId }) => { if (sent || v !== this.visit) return; sent = peerId; say('Sending'); Promise.resolve(out.send({ v: NET_V, t: text }, { target: peerId })).catch(() => { sent = ''; }); }, { replay: true });
    back.onMessage((d, c) => { if (v !== this.visit || c.peerId !== sent) return; if (d && d.ok) { this.stop(); on.done(); } else { this.stop(); on.say(d && d.why === 'version' ? 'The other computer has a different version of the game. Refresh the page on both and try again.' : 'The other computer could not read it. Try again.', true); } });
  }); return code; },
  // the computer that wants it. keep(text) stores it and throws if it is not a journey. on: say(text, bad), done()
  take(code, keep, on) { code = cleanCode(code).replace(/-/g, ''); if (code.length !== 6) { on.say('The code has six letters and numbers.', true); return; } this.open(code, on, (r, v, say) => { const into = r.makeAction('save'), back = r.makeAction('kept'); let got = false;
    r.onPeerJoin(() => { if (!got && v === this.visit) say('Found it. Receiving'); }, { replay: true });
    into.onMessage((d, c) => { if (got || v !== this.visit) return; got = true; let ok = false, why = ''; if (!d || d.v !== NET_V) why = 'version'; else try { keep(String(d.t)); ok = true; } catch (e) { why = 'bad'; }
      Promise.resolve(back.send({ ok, why }, { target: c.peerId })).catch(() => { }).finally(() => { if (v === this.visit) this.stop(); });
      if (ok) on.done(); else on.say(why === 'version' ? 'The other computer has a different version of the game. Refresh the page on both and try again.' : 'What arrived is not a Bonesoul journey.', true); });
  }); },
  async open(code, on, wire) {
    this.stop(); const v = this.visit, say = (t, bad) => { if (v === this.visit) on.say(t, bad); }; this.code = code; say('Connecting');
    this.timer = setTimeout(() => { if (v !== this.visit) return; this.stop(); on.say('Nobody turned up within three minutes. Try again.', true); }, SEND_WAIT);
    try { const { joinRoom } = await import(TRYSTERO); if (v !== this.visit) return; const r = this.room = joinRoom({ appId: SEND_APP, identity: 'none', maxUsers: 2 }, code); r.onError(e => { if (e.code === 'peer-connect-failed') say('The other computer was found, but one of the networks blocks direct connections.', true); });
      wire(r, v, say); say(on.wait || 'Waiting for the other computer'); }
    catch (e) { if (v !== this.visit) return; this.stop(); on.say(navigator.onLine === false ? 'You are offline. Sending needs the internet.' : 'Could not connect. Check your connection and try again.', true); }
  }
};
addEventListener('pagehide', () => Send.stop());
