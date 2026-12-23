// Stockfish într-un worker: pagina nu se blochează niciodată cât timp gândește motorul.
export const LEVELS = [
  { elo: 400, name: "Începător", temp: 280, depth: 2, wild: .24 },
  { elo: 700, name: "Începător", temp: 185, depth: 2, wild: .13 },
  { elo: 1000, name: "Ușor", temp: 125, depth: 3, wild: .07 },
  { elo: 1200, name: "Ușor", temp: 85, depth: 4, wild: .035 },
  { elo: 1400, name: "Mediu", uci: 1400, ms: 250 },
  { elo: 1700, name: "Mediu", uci: 1700, ms: 300 },
  { elo: 2000, name: "Greu", uci: 2000, ms: 400 },
  { elo: 2300, name: "Greu", uci: 2300, ms: 500 },
  { elo: 2700, name: "Maestru", uci: 2700, ms: 700 },
  { elo: 3190, name: "Maxim", ms: 1200 },
];

/** Scor în sutimi de pion din perspectiva celui la mutare; matul devine un număr foarte mare. */
const toCp = (kind, v) => kind === "mate" ? Math.sign(v || -1) * (100000 - Math.abs(v) * 100) : v;

export class Engine {
  #w; #job = null; #queue = []; #boot;
  constructor() { this.#start(); }

  #start() {
    this.#w = new Worker(new URL("engine/stockfish-19-lite-single.js", import.meta.url));
    this.#boot = new Promise((ok, fail) => {
      this.#w.onerror = e => { e.preventDefault?.(); fail(new Error("Stockfish nu s-a încărcat")); this.#job?.fail(new Error("Stockfish s-a oprit")); this.#job = null; };
      this.#w.onmessage = e => {
        const s = String(e.data);
        if (s === "uciok") this.#w.postMessage("isready");
        else if (s === "readyok") ok();
        else this.#line(s);
      };
      this.#w.postMessage("uci");
    });
    this.#boot.catch(() => {});
  }
  get ready() { return this.#boot; }

  #line(s) {
    const j = this.#job;
    if (!j) return;
    if (s.startsWith("info ") && s.includes(" pv ")) {
      const m = /multipv (\d+) score (cp|mate) (-?\d+).* pv (\S+)/.exec(s);
      if (m && !/(upper|lower)bound/.test(s)) j.lines[m[1] - 1] = { cp: toCp(m[2], +m[3]), mate: m[2] === "mate" ? +m[3] : null, move: m[4] };
    } else if (s.startsWith("bestmove")) {
      this.#job = null;
      const best = s.split(" ")[1];
      j.done({ best: best === "(none)" ? null : best, lines: j.lines.filter(Boolean) });
      this.#next();
    }
  }
  #next() {
    if (this.#job || !this.#queue.length) return;
    const j = this.#job = this.#queue.shift();
    for (const c of j.cmds) this.#w.postMessage(c);
  }
  async #search(fen, { multipv = 1, uci = 0, go }) {
    await this.#boot;
    return new Promise((done, fail) => {
      this.#queue.push({ lines: [], done, fail, cmds: [
        `setoption name MultiPV value ${multipv}`,
        `setoption name UCI_LimitStrength value ${!!uci}`,
        ...(uci ? [`setoption name UCI_Elo value ${uci}`] : []),
        `position fen ${fen}`, `go ${go}`,
      ] });
      this.#next();
    });
  }
  /** Oprește căutarea curentă și golește coada (partidă nouă, mutare înapoi). */
  cancel() {
    for (const j of this.#queue.splice(0)) j.done({ best: null, lines: [] });
    if (this.#job) this.#w.postMessage("stop");
  }
  newGame() { this.cancel(); this.#boot.then(() => this.#w.postMessage("ucinewgame")).catch(() => {}); }

  /** Mutarea motorului pentru nivelul ales (index în LEVELS). */
  async play(fen, level, legal) {
    const L = LEVELS[level];
    if (!L.temp) return (await this.#search(fen, { uci: L.uci, go: `movetime ${L.ms}` })).best;
    // Sub 1320 Elo motorul nu are reglaj propriu: vede toate mutările și alege omenește, uneori greșit.
    const r = await this.#search(fen, { multipv: Math.min(legal.length, 256), go: `depth ${L.depth}` });
    if (!r.lines.length) return r.best;
    if (Math.random() < L.wild) return legal[Math.random() * legal.length | 0];
    const top = r.lines[0].cp, w = r.lines.map(l => Math.exp(-Math.min(top - l.cp, 5000) / L.temp));
    let x = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < w.length; i++) if ((x -= w[i]) <= 0) return r.lines[i].move;
    return r.best;
  }
  async analyse(fen, ms = 350) {
    const r = await this.#search(fen, { go: `movetime ${ms}` });
    return r.best ? { move: r.best, ...(r.lines[0] ?? { cp: 0, mate: null }) } : null;
  }
}
