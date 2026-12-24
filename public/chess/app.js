import { Chess } from "./chess-rules.js";
import { pieceURL } from "./pieces.js";
import { Engine, LEVELS } from "./engine.js";

const $ = id => document.getElementById(id);
const FILES = "abcdefgh", KEY = "mihai-chess-v1";
const NAMES = { q: "Damă", r: "Turn", b: "Nebun", n: "Cal" }, VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9 };
const wait = ms => new Promise(r => setTimeout(r, ms));

const prefs = { level: 3, color: "w", top: false, sound: true, eval: false };
let game = new Chess(), me = "w", level = 3, view = 0, flipped = false, active = false, result = null;
let turn = 0;           // crește la fiecare partidă / mutare înapoi: răspunsurile vechi ale motorului se aruncă
let sel = null, hint = null, cur = null, drag = null, thinking = false;
const engine = new Engine(), board = $("board");
let S = null, ready = false, landing = false, anim = Promise.resolve();   // S = masa 3D; null = tabla simplă, pentru dispozitive fără WebGL

// ---------------------------------------------------------------- tabla
const squares = {}, sprites = new Map();   // pătrat -> { el, code }
for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
  const el = document.createElement("div"), name = FILES[f] + (8 - r);
  el.className = "sq " + ((r + f) % 2 ? "d" : "l");
  el.innerHTML = "<i></i>"; el.dataset.s = name;
  board.append(squares[name] = el);
}
const xy = s => { const f = FILES.indexOf(s[0]), r = 8 - s[1]; return flipped ? [7 - f, 7 - r] : [f, r]; };
const at = (px, py, ground) => {
  if (S) return ground ? S.target(px, py) : S.pick(px, py);
  const b = board.getBoundingClientRect(), x = Math.floor((px - b.left) / b.width * 8), y = Math.floor((py - b.top) / b.height * 8);
  return x < 0 || y < 0 || x > 7 || y > 7 ? null : flipped ? FILES[7 - x] + (y + 1) : FILES[x] + (8 - y);
};
const place = (el, s) => { const [x, y] = xy(s); el.style.transform = `translate(${x * 100}%,${y * 100}%)`; };

function layout() {
  for (const [s, el] of Object.entries(squares)) {
    const [x, y] = xy(s);
    el.style.left = x * 12.5 + "%"; el.style.top = y * 12.5 + "%";
    el.querySelectorAll("em").forEach(e => e.remove());
    if (x === 0) el.insertAdjacentHTML("beforeend", `<em class="r">${s[1]}</em>`);
    if (y === 7) el.insertAdjacentHTML("beforeend", `<em class="f">${s[0]}</em>`);
  }
  $("eval").classList.toggle("flip", flipped);
}

// ---------------------------------------------------------------- poziția afișată
const hist = () => game.history({ verbose: true });
const live = () => view === game.history().length;
function shown() {
  const h = hist();
  return new Chess(view === h.length ? game.fen() : view === 0 ? h[0].before : h[view - 1].after);
}

/** Aduce piesele la poziția `pos`; cele mutate alunecă, restul rămân pe loc. */
function setPieces(pos, instant) {
  if (S) {
    if (S.busy || S.held) return;   // o mână mută acum; poziția se verifică la sfârșit
    const want = new Map(), took = { w: [], b: [] };
    for (const row of pos.board()) for (const p of row) if (p) want.set(p.square, p.color + p.type);
    for (const m of hist().slice(0, view)) if (m.captured) took[m.color].push((m.color === "w" ? "b" : "w") + m.captured);
    S.setSide(flipped); S.setPieces(want, instant); S.setTaken(took[me], took[me === "w" ? "b" : "w"]);
    return;
  }
  if (drag && pos.get(drag.s)?.color !== me) letGo();
  const want = new Map();
  for (const row of pos.board()) for (const p of row) if (p) want.set(p.square, p.color + p.type);
  const free = [];
  for (const [s, p] of [...sprites]) if (want.get(s) !== p.code) { sprites.delete(s); free.push({ s, ...p }); }
  for (const [s, code] of want) {
    if (sprites.has(s)) continue;
    const near = free.filter(p => p.code === code).sort((a, b) => dist(a.s, s) - dist(b.s, s))[0];
    let el;
    if (near) { free.splice(free.indexOf(near), 1); el = near.el; }
    else {
      const pawn = free.find(p => p.code === code[0] + "p" && "18".includes(s[1]) && Math.abs(p.s[1] - s[1]) === 1);   // promovare
      el = document.createElement("img"); el.className = "pc now"; el.alt = ""; el.draggable = false; el.src = pieceURL(code[0], code[1]);
      place(el, pawn ? pawn.s : s); board.append(el); el.offsetWidth; el.classList.remove("now");
    }
    el.classList.toggle("now", !!instant);
    place(el, s); sprites.set(s, { el, code });
  }
  for (const p of free) p.el.remove();
  if (instant) requestAnimationFrame(() => { for (const p of sprites.values()) p.el.classList.remove("now"); });
}
const dist = (a, b) => Math.max(Math.abs(a.charCodeAt(0) - b.charCodeAt(0)), Math.abs(a[1] - b[1]));

function paint(instant) {
  if (!ready) return;
  const pos = shown(), h = hist(), last = h[view - 1];
  setPieces(pos, instant);
  const moves = sel && live() ? game.moves({ square: sel, verbose: true }) : [];
  const king = pos.inCheck() && pos.findPiece({ type: "k", color: pos.turn() })[0];
  const signs = {};
  for (const [s, el] of Object.entries(squares)) {
    const m = moves.find(x => x.to === s);
    const g = signs[s] = { last: !!last && (last.from === s || last.to === s), sel: sel === s, to: !!m && !m.captured, cap: !!m?.captured, check: king === s,
      hint: !!hint && live() && (hint.from === s || hint.to === s), cur: cur === s, over: drag?.moved && drag.over === s };
    if (!S) for (const k in g) el.classList.toggle(k, !!g[k]);
  }
  S?.mark(signs);
  players(pos); moveList(h); buttons();
}

function players(pos) {
  const left = { w: {}, b: {} }, start = { p: 8, n: 2, b: 2, r: 2, q: 1 };
  let diff = 0;
  for (const row of pos.board()) for (const p of row) if (p && p.type !== "k") { left[p.color][p.type] = (left[p.color][p.type] || 0) + 1; diff += VALUE[p.type] * (p.color === "w" ? 1 : -1); }
  const bar = color => {
    const mine = color === me, foe = color === "w" ? "b" : "w", plus = color === "w" ? diff : -diff;
    let took = "";
    for (const t of "pnbrq") for (let i = 0; i < start[t] - (left[foe][t] || 0); i++) took += `<img alt="" src="${pieceURL(foe, t)}"${i ? "" : ' class="gap"'}>`;
    return `<img class="face" alt="" src="${pieceURL(color, mine ? "p" : "k")}"><div><b>${mine ? "Tu" : `Stockfish, nivel ${level + 1}`}</b><div class="took">${took}${plus > 0 ? `<span>+${plus}</span>` : ""}</div></div>` +
      (!mine && thinking ? '<div class="think">Gândește</div>' : "");
  };
  $("p-top").innerHTML = bar(flipped ? "w" : "b"); $("p-bot").innerHTML = bar(flipped ? "b" : "w");
}

let listed = "";
function moveList(h) {
  const key = h.map(m => m.san).join(" ");
  if (key !== listed) {
    listed = key;
    // notația românească: R rege, D damă, T turn, N nebun, C cal
    const ro = san => san.replace(/[KQRBN]/g, c => ({ K: "R", Q: "D", R: "T", B: "N", N: "C" })[c]);
    let out = "";
    const off = h[0]?.color === "b" ? 1 : 0, no = h[0] ? +h[0].before.split(" ")[5] : 1;   // o poziție din carte poate începe cu negrul
    for (let i = -off, k = no; i < h.length; i += 2, k++) out += `<li><span>${k}.</span>${i < 0 ? "<span></span>" : ""}` + [i, i + 1].map(k => h[k] ? `<button data-i="${k + 1}">${ro(h[k].san)}</button>` : "").join("") + "</li>";
    $("moves").innerHTML = out;
  }
  $("moves").querySelector(".at")?.classList.remove("at");
  const b = $("moves").querySelector(`[data-i="${view}"]`), box = $("moves");
  if (b) { b.classList.add("at"); const y = b.offsetTop - box.offsetTop; if (y < box.scrollTop || y > box.scrollTop + box.clientHeight - 34) box.scrollTop = y - box.clientHeight / 2; }
}

function buttons() {
  const n = game.history().length, mine = active && !landing && !result && game.turn() === me && live();
  $("undo").disabled = !active || n < (hist()[0]?.color === me ? 1 : 2);
  $("hint").disabled = !mine; $("resign").disabled = !active || !!result;
  for (const b of document.querySelectorAll(".nav button")) b.disabled = "first prev".includes(b.dataset.n) ? view === 0 : view === n;
  $("status").textContent = result ? result.title : !live() ? "Revezi partida" : game.turn() !== me || landing ? "Mută Stockfish" : game.inCheck() ? "Ești în șah" : "E rândul tău";
}

// ---------------------------------------------------------------- mutări
const legal = (from, to) => canMove(from) && game.moves({ square: from, verbose: true }).some(m => m.to === to);
const canMove = s => ready && !S?.film && !landing && active && !result && live() && game.turn() === me && game.get(s)?.color === me;

async function tryMove(from, to, dropped) {
  const opts = game.moves({ square: from, verbose: true }).filter(m => m.to === to);
  const id = turn;
  let promotion;
  if (opts[0].promotion) { promotion = await choose(); if (id !== turn) return; if (!promotion) { sel = null; S?.letGo(true); paint(!S); return; } }
  commit({ from, to, promotion }, dropped);
  reply();
}
function commit(m, dropped) {
  const n = game.history().length;
  if (S && view !== n) { halt(); view = n; setPieces(shown()); }
  const done = game.move(m), id = turn, mine = done.color === me;
  sel = hint = null; view = n + 1; save(); score();
  if (!S) { paint(dropped); sound(done); finish(); return; }
  if (dropped) S.letGo(false);
  landing = !mine;
  S.onPlace = (o, cap, vol = 1) => { knock(vol, cap); if (landing) { landing = false; paint(); } if (vol === 1 && /[+#]/.test(done.san)) checkSound(); };
  anim = S.play(done, mine, { held: !!dropped }).then(() => { if (id === turn) { landing = false; paint(); } });
  if (mine) paint();
  finish();
}
/** Oprește mâinile și aduce scena la zi (mutare înapoi, partidă nouă, răsfoit). */
function halt() { landing = false; S?.halt(); }
function choose() {
  const d = $("promo");
  d.innerHTML = "qnrb".split("").map(t => `<button value="${t}" aria-label="${NAMES[t]}"><img alt="" src="${pieceURL(me, t)}"></button>`).join("");
  d.returnValue = ""; d.showModal();
  return new Promise(ok => { d.onclick = e => { const b = e.target.closest("button"); if (b) d.close(b.value); else if (e.target === d) d.close(""); }; d.onclose = () => ok(d.returnValue); });
}
async function reply() {
  if (!active || result || game.turn() === me) return;
  const id = turn;
  thinking = true; paint();
  try {
    const [m] = await Promise.all([engine.play(game.fen(), level, game.moves({ verbose: true }).map(m => m.lan)), wait(450), anim]);
    if (id !== turn) return;
    thinking = false;
    if (m) commit({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
  } catch (e) {
    if (id !== turn) return;
    thinking = false; paint(); toast("Stockfish nu s-a încărcat. Verifică internetul și reîncarcă pagina.");
    console.error(e);
  }
}
function toast(text) {
  $("table").querySelector(".toast")?.remove();
  $("table").insertAdjacentHTML("beforeend", `<div class="toast" role="alert">${text}</div>`);
}

function finish() {
  if (!game.isGameOver()) return;
  if (game.isCheckmate()) { const won = game.turn() !== me; end(won ? "Ai câștigat" : "Ai pierdut", `Șah mat în ${(n => n === 1 ? "o mutare" : n + (n % 100 > 19 || n % 100 === 0 ? " de mutări" : " mutări"))(Math.ceil(game.history().length / 2))}, nivelul ${level + 1}.`, won ? 1 : -1); }
  else end("Remiză", game.isStalemate() ? "Pat: nu mai există nicio mutare legală." : game.isInsufficientMaterial() ? "Nu mai sunt destule piese pentru mat." : game.isThreefoldRepetition() ? "Aceeași poziție a apărut de trei ori." : "50 de mutări fără captură sau mutare de pion.", 0);
}
function end(title, text, score) {
  result = { title, text, score }; thinking = false; engine.cancel(); save(); paint();
  $("ov-t").textContent = title; $("ov-s").textContent = text;
  const id = turn;
  anim.then(() => setTimeout(() => { if (id === turn && result && !$("over").open) $("over").showModal(); tune(score); }, 650));
}

function begin() {
  turn++; if (drag) letGo(); halt(); engine.newGame();
  level = prefs.level; me = prefs.color === "r" ? (Math.random() < .5 ? "w" : "b") : prefs.color;
  game = new Chess(); result = null; sel = hint = cur = null; view = 0; active = true; thinking = false; flipped = me === "b";
  $("table").querySelector(".toast")?.remove();
  screen(true); layout(); paint(true); save(); score(); reply();
}
function screen(playing) { $("setup").hidden = playing; $("play").hidden = !playing; }
function undo() {
  turn++; if (drag) letGo(); halt(); engine.cancel(); thinking = false; result = null; hint = sel = null;
  game.undo(); if (game.turn() !== me) game.undo();
  view = game.history().length; paint(); save(); score(); reply();
}

// ---------------------------------------------------------------- cine stă mai bine + indiciu
async function score() {
  if (!prefs.eval || !active) return;
  const fen = shown().fen(), id = turn, v = view, side = fen.split(" ")[1] === "w" ? 1 : -1, el = $("eval");
  let cp, mate = null, pos = new Chess(fen);
  if (pos.isCheckmate()) { cp = -side * 1e5; mate = 0; }
  else if (pos.isGameOver()) cp = 0;
  else { const a = await engine.analyse(fen, 200).catch(() => null); if (!a || id !== turn || v !== view) return; cp = a.cp * side; mate = a.mate; }
  el.firstElementChild.style.width = Math.max(3, Math.min(97, 100 / (1 + Math.exp(-cp / 260)))) + "%";
  el.classList.toggle("neg", cp < 0);
  el.lastElementChild.textContent = mate === null ? Math.abs(cp / 100).toFixed(1) : mate ? "M" + Math.abs(mate) : "";
}
$("hint").onclick = async () => {
  const id = turn, n = game.history().length; $("hint").disabled = true;
  const a = await engine.analyse(game.fen(), 500).catch(() => null);
  if (a && id === turn && n === game.history().length) { hint = { from: a.move.slice(0, 2), to: a.move.slice(2, 4) }; paint(); }
};

// ---------------------------------------------------------------- mouse, deget, tastatură
board.addEventListener("pointerdown", e => {
  if (e.button) return;
  const s = at(e.clientX, e.clientY); if (!s) return;
  cur = null;
  if (canMove(s)) {
    const again = sel === s; sel = s; paint();
    drag = { s, el: sprites.get(s)?.el, again, x: e.clientX, y: e.clientY, moved: false };
    board.setPointerCapture(e.pointerId);
  } else if (sel && legal(sel, s)) tryMove(sel, s);
  else if (sel) { sel = null; paint(); }
  if (S) board.focus({ preventScroll: true });
});
board.addEventListener("pointermove", e => {
  if (!drag) { if (e.pointerType !== "mouse") return; const s = at(e.clientX, e.clientY); board.style.cursor = s && (canMove(s) ? "grab" : sel && legal(sel, s) ? "pointer" : ""); return; }
  if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 5) return;
  if (!drag.moved) { drag.moved = true; board.style.cursor = "grabbing"; S ? S.grab(drag.s, drag.x, drag.y) : drag.el.classList.add("drag"); }
  if (S) S.dragTo(e.clientX, e.clientY);
  else { const b = board.getBoundingClientRect(), q = b.width / 8; drag.el.style.transform = `translate(${e.clientX - b.left - q / 2}px,${e.clientY - b.top - q / 2}px)`; }
  const s = at(e.clientX, e.clientY, true);
  if (s !== drag.over) { drag.over = s; paint(); }
});
function letGo() { const d = drag; drag = null; board.style.cursor = ""; if (S) { if (d.moved) S.letGo(true); } else { d.el.classList.remove("drag"); place(d.el, d.s); } }
const drop = e => {
  if (!drag) return;
  const d = drag, to = e.type === "pointerup" ? at(e.clientX, e.clientY, drag.moved) : null; drag = null; board.style.cursor = "";
  if (!d.moved) { if (d.again) { sel = null; paint(); } return; }
  if (S) { if (to && legal(d.s, to)) tryMove(d.s, to, true); else { S.letGo(true); paint(); } return; }
  // piesa se întoarce la locul ei din poziția curentă, chiar dacă poziția s-a schimbat între timp
  const back = () => { d.el.classList.remove("drag"); for (const [s, p] of sprites) if (p.el === d.el) place(p.el, s); };
  if (!to || !legal(d.s, to)) return back();
  d.el.classList.replace("drag", "now"); place(d.el, to);
  tryMove(d.s, to, true).then(() => { d.el.classList.remove("now"); back(); });
};
board.addEventListener("pointerup", drop); board.addEventListener("pointercancel", drop);

const go = v => { if (drag) letGo(); halt(); view = Math.max(0, Math.min(game.history().length, v)); sel = null; paint(); score(); };
const NAV = { first: () => go(0), prev: () => go(view - 1), next: () => go(view + 1), last: () => go(1e9) };
document.querySelector(".nav").onclick = e => NAV[e.target.closest("button")?.dataset.n]?.();
$("moves").onclick = e => { const b = e.target.closest("button"); if (b) go(+b.dataset.i); };
addEventListener("keydown", e => {
  if (document.querySelector("dialog[open]") || S?.walk?.active || e.ctrlKey || e.metaKey || e.altKey) return;
  const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (document.activeElement === board && board.matches(":focus-visible")) {
    if (step) {
      e.preventDefault();
      const [x, y] = cur ? xy(cur) : [4, 7], nx = cur ? Math.max(0, Math.min(7, x + step[0])) : x, ny = cur ? Math.max(0, Math.min(7, y + step[1])) : y;
      cur = flipped ? FILES[7 - nx] + (ny + 1) : FILES[nx] + (8 - ny); paint();
    } else if ((e.key === "Enter" || e.key === " ") && cur) {
      e.preventDefault();
      if (canMove(cur)) { sel = sel === cur ? null : cur; paint(); }
      else if (sel && legal(sel, cur)) tryMove(sel, cur);
      else { sel = null; paint(); }
    } else if (e.key === "Escape") { sel = null; paint(); }
  } else if (active && !S?.walk?.active && $("reader").hidden && !e.target.closest("[role=radiogroup]")) {
    const k = { ArrowLeft: "prev", ArrowRight: "next", ArrowUp: "first", ArrowDown: "last" }[e.key];
    if (k) { e.preventDefault(); NAV[k](); }
  }
});

// ---------------------------------------------------------------- sunete (generate, fără fișiere)
let ac;
function note(f, t, len, vol, type = "sine") {
  const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
}
function audio() { if (!prefs.sound) return false; try { ac ??= new AudioContext(); if (ac.state === "suspended") ac.resume(); return true; } catch { return false; } }
let hiss;
/** Lemn pus pe lemn: o lovitură scurtă, cu pâslă dedesubt, puțin diferită de fiecare dată. */
function knock(vol = 1, cap) {
  if (!audio()) return;
  if (!hiss) { hiss = ac.createBuffer(1, ac.sampleRate * .2, ac.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const t = ac.currentTime + .004, r = .92 + Math.random() * .16, out = ac.createGain(); out.gain.value = vol * (cap ? .95 : .8); out.connect(ac.destination);
  const body = (f, len, v) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(f * r * 1.25, t); o.frequency.exponentialRampToValueAtTime(f * r, t + .02); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .002); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + .02); };
  body(178, .11, .42); body(431, .055, .22); body(1120, .024, .10);
  const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = hiss; f.type = "bandpass"; f.frequency.value = 1900 * r; f.Q.value = .8; g.gain.setValueAtTime(.34, t); g.gain.exponentialRampToValueAtTime(.0001, t + .028); n.connect(f).connect(g).connect(out); n.start(t, Math.random() * .1, .06);
}
function checkSound() { if (!audio()) return; const t = ac.currentTime + .09; note(660, t, .28, .10, "triangle"); note(880, t + .07, .34, .08, "triangle"); }
function sound(m) { knock(1, m.captured); if (/[+#]/.test(m.san)) checkSound(); }
function tune(s) { if (!audio()) return; const t = ac.currentTime; (s > 0 ? [523, 659, 784, 1047] : s < 0 ? [392, 330, 262] : [440, 440]).forEach((f, i) => note(f, t + i * .13, .5, .13, "triangle")); }

// ---------------------------------------------------------------- setări și salvare
function save() {
  try { localStorage.setItem(KEY, JSON.stringify({ prefs, game: active ? { pgn: game.pgn(), me, level, flipped, result } : null })); } catch { /* mod privat */ }
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (!s) return;
    Object.assign(prefs, s.prefs); if (!LEVELS[prefs.level]) prefs.level = 3;
    if (s.game && LEVELS[s.game.level]) { game.loadPgn(s.game.pgn); ({ me, level, flipped, result } = s.game); active = true; view = game.history().length; }
  } catch (e) { console.warn(e); game = new Chess(); active = false; }
}
function radios(box, attr, value, pick) {
  const all = [...$(box).querySelectorAll("button")];
  const mark = v => all.forEach(b => { const on = b.dataset[attr] === String(v); b.setAttribute("aria-checked", on); b.tabIndex = on ? 0 : -1; });
  const choose = b => { mark(b.dataset[attr]); pick(b.dataset[attr]); save(); };
  $(box).onclick = e => { const b = e.target.closest("button"); if (b) choose(b); };
  $(box).onkeydown = e => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
    e.preventDefault(); const b = all[(all.indexOf(document.activeElement) + d + all.length) % all.length]; b.focus(); choose(b);
  };
  mark(value);
}
const info = () => { const L = LEVELS[prefs.level]; $("lv-info").innerHTML = `<b>${L.name}</b><span>${prefs.level === 9 ? "putere maximă" : `cam ${L.elo} Elo`}</span>`; };
const evalBar = on => { prefs.eval = on; $("eval").hidden = !on; $("ev").setAttribute("aria-pressed", on); score(); };

load();
$("levels").innerHTML = LEVELS.map((L, i) => `<button role="radio" data-l="${i}" aria-label="Nivelul ${i + 1}, ${L.name}">${i + 1}</button>`).join("");
const [cw, mw, mb, cb] = $("colors").querySelectorAll("img"); cw.src = mw.src = pieceURL("w", "k"); cb.src = mb.src = pieceURL("b", "k");
radios("levels", "l", prefs.level, v => { prefs.level = +v; if (!active) level = +v; info(); if (!active) paint(); });
radios("colors", "c", prefs.color, v => { prefs.color = v; if (!active && ready && v !== "r") { me = v; flipped = v === "b"; layout(); paint(true); } });
if (!active) { level = prefs.level; if (prefs.color === "b") { me = "b"; flipped = true; } }
info(); screen(active);
$("snd").setAttribute("aria-pressed", prefs.sound);
$("start").onclick = begin;
const setup = () => { turn++; if (drag) letGo(); halt(); engine.cancel(); active = false; thinking = false; result = null; sel = hint = null; game = new Chess(); view = 0; level = prefs.level; if (prefs.color !== "r") { me = prefs.color; flipped = me === "b"; } layout(); screen(false); paint(true); save(); };
$("again").onclick = setup;
$("ov-again").onclick = () => { $("over").close(); begin(); };
$("ov-view").onclick = () => $("over").close();
$("undo").onclick = undo;
let sure = 0;
$("resign").onclick = () => {
  if (!sure) { $("resign").textContent = "Sigur?"; sure = setTimeout(() => { sure = 0; $("resign").textContent = "Abandonează"; }, 2500); return; }
  clearTimeout(sure); sure = 0; $("resign").textContent = "Abandonează"; turn++; if (drag) letGo(); end("Ai pierdut", "Ai abandonat partida.", -1);
};
const camera = instant => { $("cam").setAttribute("aria-pressed", prefs.top); S?.look(prefs.top, instant); };
$("cam").onclick = () => { prefs.top = !prefs.top; camera(); save(); };
$("ev").onclick = () => { evalBar(!prefs.eval); save(); };
$("snd").onclick = () => { prefs.sound = !prefs.sound; $("snd").setAttribute("aria-pressed", prefs.sound); save(); };

// ---------------------------------------------------------------- masa 3D
const wide = matchMedia("(min-width:861px)");
let lib = null, music = null, play3 = null;   // lib = scena, cărțile și muzica, toate într-un singur fișier
/** Sunetele bibliotecii; „knock” e piesa pusă pe tablă. */
const sfx = (name, o = {}) => name === "knock" ? knock(o.vol ?? .7, o.cap) : audio() && play3?.(name, o);
try { lib = await import("./scene.js"); play3 = lib.sounds(() => audio() ? ac : null); music = lib.makeMusic(); } catch (e) { console.warn(e); }
async function openTable() {
  const canvas = $("scene"), bar = $("bar");
  try {
    if (new URLSearchParams(location.search).has("2d")) throw Error("tabla simplă");
    const { createScene } = lib, mobile = matchMedia("(pointer:coarse)").matches && Math.min(screen_.width, screen_.height) < 900;
    const s = await createScene(canvas, { mobile, Chess, pieceURL, sfx, music, onProgress: k => bar.style.transform = `scaleX(${k})` });
    const fit = () => { const w = $("table").clientWidth, h = $("table").clientHeight; if (w && h) s.resize(w, h, wide.matches ? $("panel").offsetWidth + 24 : 0, 0); };
    fit(); new ResizeObserver(fit).observe($("table")); wide.addEventListener("change", fit);
    canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); location.reload(); });
    // dacă placa video nu ține pasul, scade doar rezoluția internă
    let bad = -5; setInterval(() => { if (document.hidden || s.film) return bad = -2; bad = s.load > 23 ? bad + 1 : 0; if (bad >= 3 && s.scale > .5) { bad = -2; s.quality(s.scale * .8); } }, 1000);
    S = s;
  } catch (e) { console.warn("Tabla 3D nu a pornit:", e); document.body.classList.add("flat"); }
}
const screen_ = window.screen;
await openTable();
// pentru teste din consolă
window.__chess = { get scene() { return S; }, get landing() { return landing; }, get anim() { return anim; }, get game() { return game; }, get state() { return { me, level, view, active, result, thinking, flipped }; }, load(fen, color = "w") { turn++; if (drag) letGo(); halt(); engine.cancel(); game = new Chess(fen); me = color; flipped = color === "b"; result = null; active = true; view = 0; sel = hint = null; thinking = false; screen(true); layout(); paint(true); reply(); }, engine };
ready = true;
layout(); paint(true); camera(true); evalBar(prefs.eval); S?.tune(); S?.start();
document.body.classList.add("on");
// zborul de la început; se poate sări oricând, iar cine a cerut mai puțină mișcare îl vede fără înclinări
if (S?.canFilm) {
  const skip = () => S.skip(), key = e => { if (["Escape", "Enter", " "].includes(e.key)) { e.preventDefault(); skip(); } };
  document.body.classList.add("film"); $("skip").hidden = false; $("skip").onclick = skip; $("table").addEventListener("pointerdown", skip); addEventListener("keydown", key);
  await S.intro(matchMedia("(prefers-reduced-motion:reduce)").matches);
  document.body.classList.remove("film"); $("skip").hidden = true; $("table").removeEventListener("pointerdown", skip); removeEventListener("keydown", key);
}
$("panel").inert = false;

// ---------------------------------------------------------------- biblioteca: te ridici, umbli, citești
/** O poziție din carte ajunge pe tabla ta, cu Stockfish de partea cealaltă. */
function fromBook(fen, color) {
  turn++; if (drag) letGo(); halt(); engine.newGame(); game = new Chess(fen); me = color; flipped = color === "b"; level = prefs.level; result = null; active = true; view = 0; sel = hint = cur = null; thinking = false;
  screen(true); layout(); paint(true); save(); score(); reply();
}
const W = S?.walk, hud = $("hud"), btn = $("stand"), tune3 = () => { audio(); if (W?.active) W.tune(); else { sfx("click"); music?.toggle(); } };
if (music) { music.near(.55); music.onchange = () => { $("mus").setAttribute("aria-pressed", music.on); hud.querySelector("[data-w=music] span").textContent = music.on ? music.title : "Pornește muzica"; }; music.onchange(); } else $("mus").hidden = true;
$("mus").onclick = tune3;
if (W) {
  const fine = matchMedia("(pointer:fine)").matches, HELP = { walk: fine ? "<b>W A S D</b> mergi, <b>Shift</b> mai repede, <b>mouse</b> privești<br><b>Click</b> sau <b>E</b> folosești ce ai în față, <b>click dreapta</b> apropii privirea<br><b>M</b> muzica, <b>Esc</b> eliberează mouse-ul" : "Trage în stânga ca să mergi, în dreapta ca să privești. Atinge un obiect ca să îl folosești.", hold: "<b>Click</b> deschide cartea, <b>Q</b> o pune la loc<br>Te poți așeza cu ea pe un fotoliu", sit: "<b>W A S D</b> te ridici, <b>mouse</b> privești în jur", read: "", watch: "<b>Click</b> te întorci", move: "" };
  let tip = 0;
  W.calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  W.ui = {
    say(o) { hud.classList.toggle("near", !!o); if (!o) return; const w = $("what"); w.textContent = o.t; if (o.s) { const s = document.createElement("small"); s.textContent = o.s; w.append(s); } },
    mode(m, holding) { const on = m !== "off"; hud.hidden = !on; hud.dataset.m = m; document.body.classList.toggle("walk", on); $("panel").inert = on; $("help").innerHTML = HELP[holding && (m === "walk" || m === "sit") ? "hold" : m] ?? ""; },
  };
  W.onplay = async (fen, color) => { await W.leave(); if (!W.active) fromBook(fen, color); };
  btn.hidden = false; btn.lastElementChild.textContent = "Ridică-te de la masă";
  btn.onclick = async () => { if (S.film || W.active) return; if (drag) letGo(); sel = null; await anim; paint(); audio(); if (document.activeElement !== document.body) document.activeElement.blur(); W.stand(); };
  hud.onclick = e => { const w = e.target.closest("button")?.dataset.w; e.target.closest("button")?.blur(); if (w === "music") tune3(); else if (w === "leave") W.leave(); else if (w) W[w](); };
} else if (lib) {
  const R = lib.flatReader($("reader"), { Chess, pieceURL, sfx, onplay: fromBook });
  btn.hidden = false; btn.lastElementChild.textContent = "Cărțile de șah"; btn.onclick = () => R.open();
}
if (active) reply();
