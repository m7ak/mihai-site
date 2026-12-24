// Legătura cu o cameră: un WebSocket care se reface singur dacă pică internetul o clipă.
const FATAL = { 4000: 1, 4001: "Camera e deschisă în altă fereastră.", 4002: "Ai stat prea mult nemișcat, așa că ai ieșit din cameră.", 4008: "Legătura a fost oprită." };
const letters = "abcdefghjkmnpqrstuvwxyz23456789";
export const newCode = () => { const l = letters, o = []; while (o.length < 6) { const v = crypto.getRandomValues(new Uint8Array(1))[0]; if (v < 248) o.push(l[v % 31]); } return o.join(""); };
/** Din ce scrie omul (cod sau link întreg) rămâne codul. */
export const readCode = s => /(?:^|#|\/)([a-hj-km-np-z2-9]{6})$/.exec(String(s).trim().toLowerCase().replace(/\s/g, ""))?.[1] ?? null;
export class Net {
  constructor(code, hello, { message, down, end }) { Object.assign(this, { code, hello, message, down, end }); this.key = "mihai-room-" + code; this.tries = 0; this.open(); }
  get token() { try { return sessionStorage.getItem(this.key) || undefined; } catch { return undefined; } }
  set token(v) { try { sessionStorage.setItem(this.key, v); } catch { /* mod privat */ } }
  open() {
    const ws = this.ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws/${this.code}`), slow = setTimeout(() => ws.close(), 8000);
    ws.onopen = () => ws.send(JSON.stringify({ t: "hello", ...this.hello, token: this.token }));
    ws.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch { return; } if (ws !== this.ws) return; if (m.t === "hi") { clearTimeout(slow); this.token = m.token; this.live = true; this.tries = 0; this.since = 0; this.hello.create = undefined; } if (m.t === "no") this.why = m.why; this.message(m); };
    ws.onclose = e => { clearTimeout(slow); if (ws !== this.ws || this.closed) return; const was = this.live; this.live = false; this.since ||= performance.now();
      if (FATAL[e.code] || this.why) return this.stop(this.why === "gol" ? "Camera asta nu mai există. Verifică codul sau deschide una nouă." : this.why === "plin" ? "Camera e plină: încap 8 oameni." : FATAL[e.code]);
      if (!this.token && this.tries >= 1 || performance.now() - this.since > 55e3) return this.stop("Nu pot ajunge la cameră. Verifică internetul și încearcă din nou.");
      if (was) this.down(); this.timer = setTimeout(() => this.open(), Math.min(4000, 350 * 2 ** this.tries++)); };
  }
  send(o) { if (this.live && this.ws.readyState === 1) this.ws.send(JSON.stringify(o)); }
  stop(text) { this.closed = true; this.live = false; clearTimeout(this.timer); this.end(text); }
  leave() { this.send({ t: "bye" }); this.closed = true; this.live = false; clearTimeout(this.timer); try { sessionStorage.removeItem(this.key); } catch { /* mod privat */ } const ws = this.ws; setTimeout(() => ws.close(), 300); }
}
