// ==========================================================
//  ROAD READY MULTIPLAYER - NETWORK - N1
//  A small pluggable network layer with two transports and the same shape:
//    'peer' : PeerJS (WebRTC data channels between the laptops). The free PeerJS
//             cloud broker (0.peerjs.com) only introduces the laptops to each
//             other; no sign-up, no account. The driving data then goes laptop to
//             laptop. Peer IDs come from the 4-digit code: the host is
//             'rr-wis-<code>-host'; joiners connect to it (star: the host relays).
//    'bc'   : BroadcastChannel (tabs of the same browser on one computer). For
//             testing, and the "Test on one computer" option. No network at all.
//  Both give:  t = makeTransport(kind)
//              await t.host(code, onConn)  -> rejects Error with .code 'in-use' | 'network'
//              conn = await t.join(code)   -> rejects Error with .code 'not-found' | 'network'
//              conn.send(obj), conn.onData(fn), conn.onClose(fn), conn.close(), conn.id
//              t.destroy()
// ==========================================================
export const PEERJS_URLS = [
  'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',
  'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js',
];
export const hostId = (code) => 'rr-wis-' + code + '-host';
const err = (code, detail) => { const e = new Error(code + (detail ? ': ' + detail : '')); e.code = code; e.detail = detail; return e; };

class Conn {
  constructor(id, sendFn, closeFn) { this.id = id; this._send = sendFn; this._close = closeFn; this._d = []; this._c = []; this.open = true; }
  send(obj) { if (this.open) { try { this._send(obj); } catch (e) { /* closed under us */ } } }
  onData(fn) { this._d.push(fn); }
  onClose(fn) { this._c.push(fn); }
  close() { if (!this.open) return; try { this._close(); } catch (e) { /* ignore */ } this._closed(); }
  _data(m) { if (this.open) this._d.forEach(f => f(m)); }
  _closed() { if (!this.open) return; this.open = false; this._c.forEach(f => f()); }
}

// ---------- BroadcastChannel: same browser, several tabs ----------
class BCTransport {
  constructor() { this.kind = 'bc'; this.me = 'p' + Math.random().toString(36).slice(2, 10); this.conns = new Map(); this.ch = null; }
  _mk(remote) {
    return new Conn(remote, d => this.ch.postMessage({ k: 'data', from: this.me, to: remote, d }), () => this.ch.postMessage({ k: 'close', from: this.me, to: remote }));
  }
  host(code, onConn) {
    return new Promise((res, rej) => {
      const ch = new BroadcastChannel('rr-wis-' + code);
      let taken = false;
      ch.onmessage = (e) => { const m = e.data; if (m && m.k === 'probe-ack' && m.to === this.me) taken = true; };
      ch.postMessage({ k: 'probe', from: this.me });           // is somebody already hosting this code?
      setTimeout(() => {
        if (taken) { ch.close(); return rej(err('in-use')); }
        this.ch = ch; this.me = 'host';
        ch.onmessage = (e) => {
          const m = e.data; if (!m) return;
          if (m.k === 'probe') return ch.postMessage({ k: 'probe-ack', to: m.from });
          if (m.to !== 'host') return;
          if (m.k === 'open') {
            const c = this._mk(m.from); this.conns.set(m.from, c);
            c.onClose(() => this.conns.delete(m.from));
            ch.postMessage({ k: 'accept', from: 'host', to: m.from });
            onConn(c);
          } else if (m.k === 'data') { const c = this.conns.get(m.from); if (c) c._data(m.d); }
          else if (m.k === 'close') { const c = this.conns.get(m.from); if (c) c._closed(); }
        };
        res();
      }, 400);
    });
  }
  join(code) {
    return new Promise((res, rej) => {
      const ch = new BroadcastChannel('rr-wis-' + code);
      this.ch = ch;
      let conn = null;
      const tm = setTimeout(() => { ch.close(); this.ch = null; rej(err('not-found')); }, 3000);
      ch.onmessage = (e) => {
        const m = e.data; if (!m || m.to !== this.me) return;
        if (m.k === 'accept' && !conn) { clearTimeout(tm); conn = this._mk('host'); this.conns.set('host', conn); res(conn); }
        else if (m.k === 'data' && conn) conn._data(m.d);
        else if (m.k === 'close' && conn) conn._closed();
      };
      ch.postMessage({ k: 'open', from: this.me, to: 'host' });
    });
  }
  destroy() {
    for (const c of [...this.conns.values()]) c.close();
    this.conns.clear();
    if (this.ch) { this.ch.close(); this.ch = null; }
  }
}

// ---------- PeerJS: WebRTC between laptops ----------
let peerLib = null;
export function loadPeerJS() {
  const lib = () => window.Peer || (window.peerjs && window.peerjs.Peer);
  if (lib()) return Promise.resolve(lib());
  if (peerLib) return peerLib;
  peerLib = new Promise((res, rej) => {
    let k = 0;
    const next = () => {
      if (k >= PEERJS_URLS.length) { peerLib = null; return rej(err('network', 'could not load PeerJS')); }
      const s = document.createElement('script');
      s.src = PEERJS_URLS[k++]; s.async = true;
      s.onload = () => (lib() ? res(lib()) : next());
      s.onerror = () => { s.remove(); next(); };
      document.head.append(s);
    };
    next();
  });
  return peerLib;
}
function wrapDC(dc) {
  const c = new Conn(dc.peer, d => { if (dc.open) dc.send(d); }, () => dc.close());
  dc.on('data', d => c._data(d));
  dc.on('close', () => c._closed());
  dc.on('error', () => c._closed());
  dc.on('iceStateChanged', s => { if (s === 'failed' || s === 'closed') c._closed(); });
  return c;
}
class PeerTransport {
  constructor() { this.kind = 'peer'; this.peer = null; this.conns = []; this.onError = null; }
  async host(code, onConn) {
    const Peer = await loadPeerJS();
    return new Promise((res, rej) => {
      const peer = new Peer(hostId(code), { debug: 1 });
      this.peer = peer;
      let open = false;
      const tm = setTimeout(() => { if (!open) { peer.destroy(); rej(err('network', 'no answer from the PeerJS server')); } }, 12000);
      peer.on('open', () => { open = true; clearTimeout(tm); res(); });
      peer.on('connection', dc => {
        dc.on('open', () => { const c = wrapDC(dc); this.conns.push(c); onConn(c); });
      });
      peer.on('error', e => {
        if (!open) { clearTimeout(tm); peer.destroy(); rej(err(e.type === 'unavailable-id' ? 'in-use' : 'network', e.type)); }
        else if (this.onError) this.onError(e);
      });
      // lost the broker: drivers already connected keep going; try to get back for new joiners
      peer.on('disconnected', () => { setTimeout(() => { try { if (!peer.destroyed) peer.reconnect(); } catch (e) { /* ignore */ } }, 2000); });
    });
  }
  async join(code) {
    const Peer = await loadPeerJS();
    return new Promise((res, rej) => {
      const peer = new Peer({ debug: 1 });
      this.peer = peer;
      let done = false;
      const end = (f, v) => { if (done) return; done = true; clearTimeout(tm); f(v); };
      const tm = setTimeout(() => { peer.destroy(); end(rej, err('network', 'timed out')); }, 15000);
      peer.on('open', () => {
        const dc = peer.connect(hostId(code), { reliable: true, serialization: 'json' });
        dc.on('open', () => { const c = wrapDC(dc); this.conns.push(c); end(res, c); });
        dc.on('error', e => { if (!done) { peer.destroy(); end(rej, err('network', String(e && e.type || e))); } });
      });
      peer.on('error', e => {
        if (done) { if (this.onError) this.onError(e); return; }
        peer.destroy();
        end(rej, err(e.type === 'peer-unavailable' ? 'not-found' : 'network', e.type));
      });
    });
  }
  destroy() {
    this.conns.forEach(c => c.close()); this.conns = [];
    if (this.peer) { try { this.peer.destroy(); } catch (e) { /* ignore */ } this.peer = null; }
  }
}

export function makeTransport(kind) { return kind === 'bc' ? new BCTransport() : new PeerTransport(); }
