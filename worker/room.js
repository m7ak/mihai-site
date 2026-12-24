import { Chess } from "../public/chess/chess-rules.js";
// O cameră din Mihai Library: cine e în sală, unde stă, ce se joacă la fiecare masă. Serverul are ultimul cuvânt la mutări și la ceas.
export const TABLES = 8, MAX = 8, LOOKS = 6;
export const TIMES = [[0, 0], [60, 0], [180, 2], [300, 0], [600, 0], [900, 10]];   // secunde, secunde în plus la mutare
const GRACE = 60e3, IDLE = 45 * 60e3, LAG = 250;
const int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b, num = (v, a, b) => typeof v === "number" && Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : 0;
/** Numele: litere, cifre, spații și câteva semne; fără caractere invizibile sau de control. */
export const cleanName = s => typeof s === "string" ? s.normalize("NFC").replace(/[^\p{L}\p{N} ._'!-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 16) : "";
const token = () => [...crypto.getRandomValues(new Uint8Array(18))].map(b => b.toString(16).padStart(2, "0")).join("");
const fresh = () => ({ seats: [0, 0], time: 3, color: 2, ready: [0, 0], g: null, last: -1 });

export class RoomCore {
  /** `send(conn, text)` și `drop(conn, cod, motiv)` vin de la gazdă; `now` se poate înlocui în teste. */
  constructor({ send, drop, now = Date.now }) { this.send = send; this.drop = drop; this.now = now; this.P = new Map(); this.T = Array.from({ length: TABLES }, fresh); this.props = {}; this.seq = 0; this.games = new Map(); this.dirty = false; this.empty = 0; }
  // ---------------------------------------------------------------- păstrare între opriri
  save() { this.dirty = false; return { v: 1, seq: this.seq, T: this.T, props: this.props, empty: this.empty, P: [...this.P.values()].map(({ conn, bucket, ...p }) => p) }; }
  restore(s) { if (s?.v !== 1) return; this.seq = s.seq; this.T = s.T; this.props = s.props; this.empty = s.empty; for (const p of s.P) this.P.set(p.id, { ...p, conn: null }); }
  attach(conn, id) { const p = this.P.get(id); if (!p) return false; p.conn = conn; p.gone = 0; return true; }
  chess(k) { let c = this.games.get(k); if (!c) { c = new Chess(); for (const m of this.T[k].g.moves) c.move(m); this.games.set(k, c); } return c; }
  // ---------------------------------------------------------------- trimiteri
  to(p, o) { if (p?.conn) this.send(p.conn, JSON.stringify(o)); }
  all(o, but) { const s = JSON.stringify(o); for (const p of this.P.values()) if (p.conn && p.id !== but) this.send(p.conn, s); }
  who = p => ({ i: p.id, n: p.name, l: p.look, a: p.pos, on: p.gone ? 0 : 1, s: p.seat, at: p.at });
  table(k) { const t = this.T[k], g = t.g, now = this.now(); return { t: "t", k, s: t.seats, time: t.time, color: t.color, ready: t.ready, g: g && { w: g.w, moves: g.moves, left: this.left(g, now), run: g.over || !g.since ? -1 : g.run, draw: g.draw, over: g.over } }; }
  left(g, now) { return g.left.map((ms, s) => g.since && !g.over && s === g.run ? Math.max(0, ms - (now - g.since)) : ms); }
  show(k) { this.dirty = true; this.all(this.table(k)); }
  // ---------------------------------------------------------------- intrare și ieșire
  hello(conn, m) {
    const back = typeof m.token === "string" && m.token.length === 36 && [...this.P.values()].find(p => p.token === m.token);
    if (!back && !m.create && !this.P.size) return this.refuse(conn, "gol");
    let p = back;
    if (p) { if (p.conn && p.conn !== conn) this.drop(p.conn, 4001, "altundeva"); }
    else {
      if (this.P.size >= MAX) { const old = [...this.P.values()].filter(q => q.gone && !this.playing(q)).sort((a, b) => a.gone - b.gone)[0]; if (!old) return this.refuse(conn, "plin"); this.remove(old); }
      p = { id: ++this.seq, token: token(), name: "", look: 0, pos: [0, 0, 0, 0, 0], seat: null, at: 0, gone: 0, seen: 0 }; this.P.set(p.id, p);
    }
    p.conn = conn; p.gone = 0; p.seen = this.now(); p.look = int(m.look, 0, LOOKS - 1) ? m.look : 0; this.empty = 0;
    let name = cleanName(m.name) || "Oaspete"; const same = n => [...this.P.values()].some(q => q !== p && q.name.toLowerCase() === n.toLowerCase()); if (same(name)) { let i = 2; while (same(`${name.slice(0, 13)} ${i}`)) i++; name = `${name.slice(0, 13)} ${i}`; } p.name = name;
    this.dirty = true;
    this.to(p, { t: "hi", i: p.id, token: p.token, p: [...this.P.values()].map(this.who), T: this.T.map((_, k) => this.table(k)), props: this.props });
    this.all({ t: "in", p: this.who(p) }, p.id); return p.id;
  }
  refuse(conn, why) { this.send(conn, JSON.stringify({ t: "no", why })); this.drop(conn, 4000, why); return 0; }
  gone(id, conn) { const p = this.P.get(id); if (!p || p.conn !== conn) return; p.conn = null; p.gone = this.now(); this.dirty = true; this.all({ t: "off", i: id }); if (![...this.P.values()].some(q => q.conn)) this.empty = this.now(); }
  playing(p) { const g = p.seat && this.T[p.seat[0]].g; return !!g && !g.over; }
  remove(p) { if (this.playing(p)) this.finish(p.seat[0], 1 - p.seat[1], "plecat"); this.free(p); this.P.delete(p.id); this.dirty = true; this.all({ t: "out", i: p.id }); }
  free(p) { if (!p.seat) return; const [k, s] = p.seat, t = this.T[k]; p.seat = null; p.at = 0; t.seats[s] = 0; t.ready = [0, 0]; if (!t.seats[1 - s]) { t.g = null; t.last = -1; this.games.delete(k); } this.show(k); }
  // ---------------------------------------------------------------- partida
  start(k) {
    const t = this.T[k], [sec] = TIMES[t.time]; t.last = t.color < 2 ? t.color : t.last < 0 ? crypto.getRandomValues(new Uint8Array(1))[0] & 1 : 1 - t.last;
    t.g = { w: t.last, moves: [], left: [sec * 1000, sec * 1000], since: 0, run: t.last, draw: -1, over: null }; t.ready = [0, 0]; this.games.set(k, new Chess()); this.show(k);
  }
  finish(k, win, why) { const t = this.T[k], g = t.g; if (!g || g.over) return; g.left = this.left(g, this.now()); g.since = 0; g.draw = -1; g.over = { win, why }; this.show(k); }
  move(p, m) {
    const k = p.seat?.[0], s = p.seat?.[1], t = this.T[k], g = t?.g, now = this.now(); if (!g || g.over || !p.at || g.run !== s || m.n !== g.moves.length || typeof m.m !== "string" || !/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(m.m)) return this.to(p, k === undefined ? { t: "p?" } : this.table(k));
    const [sec, inc] = TIMES[t.time], c = this.chess(k); if (this.flag(k, now)) return;
    try { c.move({ from: m.m.slice(0, 2), to: m.m.slice(2, 4), promotion: m.m[4] }); } catch { return this.to(p, this.table(k)); }
    // ceasul pornește după prima mutare a albului; drumul prin internet se iartă, dar numai puțin
    if (sec && g.since) { const spent = now - g.since, own = Number.isFinite(m.e) ? Math.max(0, m.e) : spent; g.left[s] += inc * 1000 - Math.max(spent - LAG, Math.min(spent, own)); }
    g.moves.push(m.m); g.run = 1 - s; g.since = sec ? now : 0; if (g.draw === 1 - s) g.draw = -1; this.dirty = true;
    this.all({ t: "mv", k, m: m.m, n: g.moves.length, left: g.left, run: g.since ? g.run : -1 });
    if (c.isGameOver()) this.finish(k, c.isCheckmate() ? s : -1, c.isCheckmate() ? "mat" : c.isStalemate() ? "pat" : c.isInsufficientMaterial() ? "piese" : c.isThreefoldRepetition() ? "repetare" : "50");
  }
  flag(k, now) { const g = this.T[k].g; if (!g || g.over || !g.since || now - g.since < g.left[g.run]) return false; const c = this.chess(k), foe = 1 - g.run, color = foe === g.w ? "w" : "b", alone = !c.board().flat().some(q => q && q.color === color && q.type !== "k"); g.left[g.run] = 0; g.since = 0; this.finish(k, alone ? -1 : foe, "timp"); return true; }
  // ---------------------------------------------------------------- mesaje
  message(id, text) {
    const p = this.P.get(id), now = this.now(); if (!p) return;
    const b = p.bucket ??= { n: 60, at: now }; b.n = Math.min(60, b.n + (now - b.at) * .03); b.at = now; if (--b.n < 0) return this.drop(p.conn, 4008, "prea des");
    let m; try { m = JSON.parse(text); } catch { return; } if (!m || typeof m !== "object") return; if (m.t !== "ping") p.seen = now;
    const [k, s] = p.seat ?? [-1, 0], t = this.T[k], g = t?.g;
    switch (m.t) {
      case "p": { const a = Array.isArray(m.a) ? m.a : []; p.pos = [num(a[0], -40, 40), num(a[1], -40, 40), num(a[2], -7, 7), num(a[3], -2, 2), int(a[4], 0, 7) ? a[4] : 0]; return this.all({ t: "p", i: id, a: p.pos }, id); }
      case "ping": return this.to(p, { t: "pong", c: num(m.c, 0, 1e15) });
      case "sit": { if (!int(m.k, 0, TABLES - 1) || !int(m.s, 0, 1)) return; const q = this.T[m.k];
        if (k === m.k && s === m.s) { p.at = 1; this.dirty = true; return this.all({ t: "at", i: id, s: p.seat, at: 1 }); }
        if (q.seats[m.s] || this.playing(p)) return this.to(p, { t: "at", i: id, s: p.seat, at: p.at });
        this.free(p); q.seats[m.s] = id; p.seat = [m.k, m.s]; p.at = 1; q.ready = [0, 0]; if (q.g?.over) { q.g = null; this.games.delete(m.k); } this.all({ t: "at", i: id, s: p.seat, at: 1 }); return this.show(m.k); }
      case "up": if (!p.seat) return; if (this.playing(p)) { p.at = 0; this.dirty = true; } else this.free(p); return this.all({ t: "at", i: id, s: p.seat, at: 0 });
      case "set": if (!t || g && !g.over || !int(m.time, 0, TIMES.length - 1) || !int(m.color, 0, 2)) return; if (t.time !== m.time || t.color !== m.color) { t.time = m.time; t.color = m.color; t.ready = [0, 0]; this.show(k); } return;
      case "ready": if (!t || !p.at || g && !g.over) return; t.ready[s] = m.v ? 1 : 0; if (t.ready[0] && t.ready[1]) this.start(k); else this.show(k); return;
      case "mv": return this.move(p, m);
      case "resign": if (g && !g.over) { if (g.moves.length < 2) this.finish(k, -1, "anulat"); else this.finish(k, 1 - s, "abandon"); } return;
      case "draw": if (!g || g.over || !g.moves.length) return; if (m.v) { if (g.draw === 1 - s) this.finish(k, -1, "acord"); else if (g.draw < 0) { g.draw = s; this.show(k); } } else if (g.draw >= 0) { g.draw = -1; this.show(k); } return;
      case "use": if (int(m.o, 0, 31) && int(m.v, 0, 99)) { if (m.f) return this.all({ t: "use", i: id, o: m.o, v: m.v, f: 1 }, id); this.props[m.o] = m.v; this.dirty = true; this.all({ t: "use", i: id, o: m.o, v: m.v }, id); } return;
      case "wave": return this.all({ t: "wave", i: id }, id);
      case "bye": { const c = p.conn; p.conn = null; this.remove(p); if (c) this.drop(c, 1000, "pa"); if (!this.P.size) this.empty = now; return; }
    }
  }
  /** Ce trebuie făcut acum; întoarce momentul următoarei verificări (0 = niciuna). Camera goală dispare după un sfert de oră. */
  tick() {
    const now = this.now(); let next = Infinity;
    this.T.forEach((t, k) => { if (!this.flag(k, now) && t.g?.since && !t.g.over) next = Math.min(next, t.g.since + t.g.left[t.g.run]); });
    for (const p of [...this.P.values()]) { if (p.gone) { if (now - p.gone >= GRACE) this.remove(p); else next = Math.min(next, p.gone + GRACE); } else if (now - p.seen >= IDLE && p.conn) { const c = p.conn; this.drop(c, 4002, "inactiv"); this.gone(p.id, c); next = Math.min(next, now + GRACE); } else next = Math.min(next, p.seen + IDLE); }
    return next === Infinity ? 0 : Math.max(now + 5, next + 5);
  }
  get dead() { return !this.P.size; }
}
