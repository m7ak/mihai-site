import { Chess } from "./chess-rules.js";
import { pieceURL } from "./pieces.js";
import { Engine, LEVELS } from "./engine.js";
import { Net, newCode, readCode } from "./net.js";

const $ = id => document.getElementById(id);
const FILES = "abcdefgh", KEY = "mihai-chess-v1";
const NAMES = { q: "Damă", r: "Turn", b: "Nebun", n: "Cal" }, VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9 };
const wait = ms => new Promise(r => setTimeout(r, ms));

const TIMES = [[0, 0, "Fără"], [60, 0, "1 min"], [180, 2, "3 + 2"], [300, 0, "5 min"], [600, 0, "10 min"], [900, 10, "15 + 10"]];
const prefs = { level: 3, color: "w", top: false, sound: true, eval: false, time: 0, name: "", look: 0 };
let on = null;          // camera cu oameni adevărați; null = joci cu Stockfish
const away = () => !!S?.walk?.active && !S.walk.table;   // te plimbi prin sală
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

// ---------------------------------------------------------------- ceasul: timpul rămas trece la celălalt chiar în clipa mutării
const clk = { on: false, left: { w: 0, b: 0 }, inc: 0, run: null, at: 0, hold: false }, other = c => c === "w" ? "b" : "w";
const rest = c => Math.max(0, clk.left[c] - (clk.run === c && !clk.hold ? performance.now() - clk.at : 0));
const clockText = ms => lib?.clockText(ms) ?? "";
function clkSet(i) { const [sec, inc] = TIMES[i] ?? TIMES[0]; Object.assign(clk, { on: sec > 0, left: { w: sec * 1000, b: sec * 1000 }, inc: inc * 1000, run: null, hold: false }); lever(); }
function clkMove(c) { if (!clk.on) return; if (clk.run) clk.left[c] = rest(c) + clk.inc; clk.run = other(c); clk.at = performance.now(); }
function clkStop() { if (clk.run) { clk.left[clk.run] = rest(clk.run); clk.run = null; } }
/** Ceasul de pe masă apare doar la partidele pe timp; capătul celui care așteaptă e apăsat. */
function lever() { if (!S) return; S.setClock(clk.on); if (clk.on) { S.clock.press(game.turn() === me ? -1 : 1, true); clkShow(); } }
function clkShow() {
  if (!clk.on) return; const mine = rest(me), his = rest(other(me)); if (S?.clock.show(mine, his, !clk.run ? 0 : clk.run === me ? 1 : -1, me === "w")) S.wake(.05);
  for (const el of document.querySelectorAll(".time")) { const c = el.dataset.c, ms = rest(c), t = clockText(ms); if (el.textContent !== t) el.textContent = t; el.classList.toggle("run", clk.run === c); el.classList.toggle("low", ms < 20000); }
  if (on || !active || result || !clk.run || mine > 0 && his > 0) return;
  const lost = mine <= 0, win = lost ? other(me) : me, alone = !game.board().flat().some(p => p && p.color === win && p.type !== "k"); turn++; if (drag) letGo();
  alone ? end("Remiză", "Timpul a expirat, dar celălalt nu mai are cu ce să dea mat.", 0) : lost ? end("Ai pierdut", "Ți-a expirat timpul.", -1) : end("Ai câștigat", "Stockfish a rămas fără timp.", 1);
}
setInterval(clkShow, 50);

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
    return `<img class="face" alt="" src="${pieceURL(color, mine ? "p" : "k")}"><div class="who"><b>${esc(mine ? on ? on.name : "Tu" : on ? foeName() : `Stockfish, nivel ${level + 1}`)}</b><div class="took">${took}${plus > 0 ? `<span>+${plus}</span>` : ""}</div></div>` +
      (on && !mine && foeNote() ? `<div class="think">${foeNote()}</div>` : !mine && thinking && !clk.on ? '<div class="think">Gândește</div>' : "") + (clk.on ? `<div class="time" data-c="${color}">${clockText(rest(color))}</div>` : "");
  };
  $("p-top").innerHTML = bar(flipped ? "w" : "b"); $("p-bot").innerHTML = bar(flipped ? "b" : "w"); clkShow();
}
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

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
  $("undo").disabled = clk.on && !!clk.run || !active || n < (hist()[0]?.color === me ? 1 : 2);
  $("hint").disabled = !mine; $("resign").disabled = !active || !!result;
  for (const b of document.querySelectorAll(".nav button")) b.disabled = "first prev".includes(b.dataset.n) ? view === 0 : view === n;
  $("undo").hidden = $("hint").hidden = !!on; $("draw").hidden = !on; $("again").hidden = !!on && !result; $("again").textContent = on ? on.T[on.k]?.ready[on.s] ? `Îl aștept pe ${foeName()}` : "Revanșă" : "Partidă nouă"; $("retime").hidden = !on || !result;
  if (on) { const g = on.T[on.k]?.g, d = g?.draw ?? -1; $("draw").textContent = d === 1 - on.s ? "Acceptă remiza" : d === on.s ? "Remiză propusă" : "Propune remiză"; $("draw").disabled = !active || !!result || d === on.s || !n; $("draw").classList.toggle("ask", d === 1 - on.s && !result); if (d === 1 - on.s && !result) { $("status").textContent = `${foeName()} propune remiză`; return; } }
  document.title = (on && active && !result && game.turn() === me ? "● " : "") + "Chess | Mihai Library";
  $("status").textContent = result ? result.title : !live() ? "Revezi partida" : game.turn() !== me || landing && !on ? on ? `Mută ${foeName()}` : "Mută Stockfish" : game.inCheck() ? "Ești în șah" : "E rândul tău";
}

// ---------------------------------------------------------------- mutări
const legal = (from, to) => canMove(from) && game.moves({ square: from, verbose: true }).some(m => m.to === to);
const canMove = s => ready && (!S?.film || S.walk?.table) && !S?.walk?.busy && (on ? on.net.live : !landing) && active && !result && live() && game.turn() === me && game.get(s)?.color === me;

async function tryMove(from, to, dropped) {
  const opts = game.moves({ square: from, verbose: true }).filter(m => m.to === to);
  const id = turn;
  let promotion;
  if (opts[0].promotion) { promotion = await choose(); if (id !== turn) return; if (!promotion) { sel = null; S?.letGo(true); paint(!S); return; } }
  commit({ from, to, promotion }, dropped);
  reply();
}
function commit(m, dropped, fromServer) {
  const n = game.history().length;
  if (S && view !== n) { halt(); view = n; setPieces(shown()); }
  const spent = clk.run ? performance.now() - clk.at : 0, done = game.move(m), id = turn, mine = done.color === me; clkMove(done.color);
  if (on && mine) { if (!fromServer) on.net.send({ t: "mv", m: done.from + done.to + (done.promotion ?? ""), n, e: Math.round(spent) }); on.hall?.move(on.k); }
  sel = hint = null; view = n + 1; save(); score();
  if (!S) { paint(dropped); sound(done); finish(); return; }
  if (dropped) S.letGo(false);
  landing = !mine;
  const play = () => { S.onPlace = (o, cap, vol = 1) => { knock(vol, cap); if (landing) { landing = false; paint(); } if (vol === 1 && /[+#]/.test(done.san)) checkSound(); }; return S.play(done, mine, { held: !!dropped, fast: !!on || clk.on }); };
  // la partidele rapide poți muta cât mâna celuilalt încă se mișcă: ea se grăbește, mutarea ta e deja trimisă
  if (S.busy) { S.hurry(); anim = anim.then(() => id === turn ? play() : 0); } else anim = play();
  anim = anim.then(() => { if (id === turn && !S.busy) { landing = false; paint(); } });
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
  if (on || !active || result || game.turn() === me) return;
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
  if (on || !game.isGameOver()) return;   // online, sfârșitul îl spune serverul
  if (game.isCheckmate()) { const won = game.turn() !== me; end(won ? "Ai câștigat" : "Ai pierdut", `Șah mat în ${(n => n === 1 ? "o mutare" : n + (n % 100 > 19 || n % 100 === 0 ? " de mutări" : " mutări"))(Math.ceil(game.history().length / 2))}, nivelul ${level + 1}.`, won ? 1 : -1); }
  else end("Remiză", game.isStalemate() ? "Pat: nu mai există nicio mutare legală." : game.isInsufficientMaterial() ? "Nu mai sunt destule piese pentru mat." : game.isThreefoldRepetition() ? "Aceeași poziție a apărut de trei ori." : "50 de mutări fără captură sau mutare de pion.", 0);
}
function end(title, text, score) {
  clkStop(); result = { title, text, score }; thinking = false; engine.cancel(); save(); paint();
  $("ov-again").textContent = on ? "Revanșă" : "Joacă din nou"; $("ov-t").textContent = title; $("ov-s").textContent = text;
  const id = turn;
  anim.then(() => setTimeout(() => { if (id === turn && result && !$("over").open) $("over").showModal(); tune(score); }, 650));
}

function begin() {
  turn++; if (drag) letGo(); halt(); engine.newGame();
  level = prefs.level; me = prefs.color === "r" ? (Math.random() < .5 ? "w" : "b") : prefs.color;
  game = new Chess(); result = null; sel = hint = cur = null; view = 0; active = true; thinking = false; flipped = me === "b"; clkSet(prefs.time);
  $("table").querySelector(".toast")?.remove();
  screen(true); layout(); paint(true); save(); score(); reply();
}
function screen(playing) { const lobby = !!on && (on.lobby || !playing); $("setup").hidden = !!on || playing; $("play").hidden = lobby || !playing; $("lobby").hidden = !lobby || on.k === null; $("tables").hidden = !lobby || on.k !== null; $("room").hidden = !on; if (S && !S.walk) $("stand").lastElementChild.textContent = canRise() ? "Ridică-te de la masă" : "Cărțile de șah"; }
const canRise = () => !!on && on.k !== null && !(active && !result);   // pe telefon, cât joci, butonul rămâne al cărților
function undo() {
  turn++; if (drag) letGo(); halt(); engine.cancel(); thinking = false; result = null; hint = sel = null;
  game.undo(); if (game.turn() !== me) game.undo();
  view = game.history().length; paint(); save(); score(); reply();
}

// ---------------------------------------------------------------- cine stă mai bine + indiciu
async function score() {
  const fair = !on || !!result; $("eval").hidden = !prefs.eval || !fair; $("ev").hidden = !fair;   // într-o partidă cu un prieten calculatorul tace până la final
  if (!prefs.eval || !active || !fair) return;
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
  if (document.querySelector("dialog[open]") || away() || e.ctrlKey || e.metaKey || e.altKey) return;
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
  } else if (active && !away() && $("reader").hidden && !e.target.closest("[role=radiogroup]")) {
    const k = { ArrowLeft: "prev", ArrowRight: "next", ArrowUp: "first", ArrowDown: "last" }[e.key];
    if (k) { e.preventDefault(); NAV[k](); }
  }
});

// ---------------------------------------------------------------- sunete (generate, fără fișiere)
let ac;
function audio() { if (!prefs.sound) return false; try { ac ??= new AudioContext(); if (ac.state === "suspended") ac.resume(); return true; } catch { return false; } }
/** Piesa pusă pe tablă; toate sunetele vin din scene.js, încete și calde. */
function knock(vol = 1, cap) { sfx(cap ? "take" : "knock", { vol }); }
function checkSound() { sfx("check", { at: .12 }); }
function sound(m) { knock(1, m.captured); if (/[+#]/.test(m.san)) checkSound(); }
function tune(s) { sfx(s > 0 ? "win" : s < 0 ? "lose" : "draw"); }

// ---------------------------------------------------------------- setări și salvare
let kept = null;   // partida cu Stockfish rămâne păstrată cât ești cu prietenii
function save() {
  const mineNow = () => active ? { pgn: game.pgn(), me, level, flipped, result, clk: clk.on ? { left: { w: rest("w"), b: rest("b") }, inc: clk.inc, run: clk.run } : null } : null;
  if (!on) kept = mineNow();
  try { localStorage.setItem(KEY, JSON.stringify({ prefs, game: kept })); } catch { /* mod privat */ }
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (!s) return;
    Object.assign(prefs, s.prefs); if (!LEVELS[prefs.level]) prefs.level = 3;
    if (s.game && LEVELS[s.game.level]) { game.loadPgn(s.game.pgn); ({ me, level, flipped, result } = s.game); active = true; view = game.history().length; kept = s.game; if (s.game.clk) Object.assign(clk, s.game.clk, { on: true, at: performance.now(), hold: true }); }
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
  mark(value); return mark;
}
const timeButtons = box => { $(box).innerHTML = TIMES.map(([, , t], i) => `<button role="radio" data-t="${i}">${t}</button>`).join(""); };
const info = () => { const L = LEVELS[prefs.level]; $("lv-info").innerHTML = `<b>${L.name}</b><span>${prefs.level === 9 ? "putere maximă" : `cam ${L.elo} Elo`}</span>`; };
const evalBar = v => { prefs.eval = v; $("ev").setAttribute("aria-pressed", v); score(); };

load();
$("levels").innerHTML = LEVELS.map((L, i) => `<button role="radio" data-l="${i}" aria-label="Nivelul ${i + 1}, ${L.name}">${i + 1}</button>`).join("");
const [cw, mw, mb, cb] = $("colors").querySelectorAll("img"); cw.src = mw.src = pieceURL("w", "k"); cb.src = mb.src = pieceURL("b", "k");
radios("levels", "l", prefs.level, v => { prefs.level = +v; if (!active) level = +v; info(); if (!active) paint(); });
radios("colors", "c", prefs.color, v => { prefs.color = v; if (!active && ready && v !== "r") { me = v; flipped = v === "b"; layout(); paint(true); } });
timeButtons("time"); timeButtons("l-time"); radios("time", "t", prefs.time, v => prefs.time = +v);
if (!active) { level = prefs.level; if (prefs.color === "b") { me = "b"; flipped = true; } }
info(); screen(active);
$("snd").setAttribute("aria-pressed", prefs.sound);
$("start").onclick = begin;
const setup = () => { clkSet(0); turn++; if (drag) letGo(); halt(); engine.cancel(); active = false; thinking = false; result = null; sel = hint = null; game = new Chess(); view = 0; level = prefs.level; if (prefs.color !== "r") { me = prefs.color; flipped = me === "b"; } layout(); screen(false); paint(true); save(); };
$("again").onclick = () => on ? rematch() : setup();
$("ov-again").onclick = () => { $("over").close(); on ? rematch() : begin(); };
$("ov-view").onclick = () => $("over").close();
$("undo").onclick = undo;
let sure = 0;
$("resign").onclick = () => {
  if (!sure) { $("resign").textContent = "Sigur?"; sure = setTimeout(() => { sure = 0; $("resign").textContent = "Abandonează"; }, 2500); return; }
  clearTimeout(sure); sure = 0; $("resign").textContent = "Abandonează"; if (on) return on.net.send({ t: "resign" }); turn++; if (drag) letGo(); end("Ai pierdut", "Ai abandonat partida.", -1);
};
const camera = instant => { $("cam").setAttribute("aria-pressed", prefs.top); S?.look(prefs.top, instant); };
$("cam").onclick = () => { prefs.top = !prefs.top; camera(); save(); };
$("ev").onclick = () => { evalBar(!prefs.eval); save(); };
$("snd").onclick = () => { prefs.sound = !prefs.sound; $("snd").setAttribute("aria-pressed", prefs.sound); save(); };

// ---------------------------------------------------------------- masa 3D
const wide = matchMedia("(min-width:861px)");
let lib = null, music = null, play3 = null;   // lib = scena, cărțile și muzica, toate într-un singur fișier
/** Sunetele bibliotecii; „knock” e piesa pusă pe tablă. */
const sfx = (name, o = {}) => audio() && play3?.(name === "knock" && o.cap ? "take" : name, o);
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
    let bad = -5; setInterval(() => { if (document.hidden || s.film && !s.walk?.table) return bad = -2; bad = s.load > 23 ? bad + 1 : 0; if (bad >= 3 && s.scale > .5) { bad = -2; s.quality(s.scale * .8); } }, 1000);
    await s.warm(); S = s;
  } catch (e) { console.warn("Tabla 3D nu a pornit:", e); document.body.classList.add("flat"); }
}
const screen_ = window.screen;
await openTable();
// pentru teste din consolă
window.__chess = { drop() { on?.net.ws.close(); }, get scene() { return S; }, get landing() { return landing; }, get anim() { return anim; }, get game() { return game; }, get state() { return { me, level, view, active, result, thinking, flipped }; }, load(fen, color = "w") { turn++; if (drag) letGo(); halt(); engine.cancel(); game = new Chess(fen); me = color; flipped = color === "b"; result = null; active = true; view = 0; sel = hint = null; thinking = false; screen(true); layout(); paint(true); reply(); }, engine };
ready = true;
/** Rezoluția potrivită plăcii video se măsoară o dată și se ține minte pentru aceeași fereastră. */
function tuneOnce() { if (!S) return; const KEY2 = "mihai-chess-rez", id = [innerWidth, innerHeight, devicePixelRatio].join(); let k; try { const o = JSON.parse(localStorage.getItem(KEY2)); if (o?.id === id) k = o.s; } catch { /* mod privat */ } const { s } = S.tune(k); if (!k) try { localStorage.setItem(KEY2, JSON.stringify({ id, s })); } catch { /* mod privat */ } }
if (kept?.clk) lever(); layout(); paint(true); camera(true); evalBar(prefs.eval); tuneOnce(); S?.start();
// zborul prin bibliotecă se vede la prima vizită a zilei; în rest intri direct la masă
const SEEN = "mihai-chess-zbor"; let fly = !!S && !S.mobile; try { fly &&= !(Date.now() - localStorage.getItem(SEEN) < 12 * 3600e3); } catch { /* mod privat */ }
if (!fly) { document.body.classList.add("on"); $("panel").inert = false; clk.hold = false; clk.at = performance.now(); reply(); }
if (S) await (fly ? S.lit : new Promise(r => setTimeout(r, 150)));
await S?.gather().catch(e => console.warn("Sala nu a pornit:", e));
document.body.classList.add("on");
// zborul de la început; se poate sări oricând, iar cine a cerut mai puțină mișcare îl vede fără înclinări
if (fly && S.walk) {
  try { localStorage.setItem(SEEN, Date.now()); } catch { /* mod privat */ }
  const skip = () => S.skip(), key = e => { if (["Escape", "Enter", " "].includes(e.key)) { e.preventDefault(); skip(); } };
  document.body.classList.add("film"); $("skip").hidden = false; $("skip").onclick = skip; $("table").addEventListener("pointerdown", skip); addEventListener("keydown", key);
  await S.intro(matchMedia("(prefers-reduced-motion:reduce)").matches);
  document.body.classList.remove("film"); $("skip").hidden = true; $("table").removeEventListener("pointerdown", skip); removeEventListener("keydown", key);
}
if (fly) { clk.hold = false; clk.at = performance.now(); $("panel").inert = false; }

// ---------------------------------------------------------------- biblioteca: te ridici, umbli, citești
/** O poziție din carte ajunge pe tabla ta, cu Stockfish de partea cealaltă. */
function fromBook(fen, color) {
  clkSet(0); turn++; if (drag) letGo(); halt(); engine.newGame(); game = new Chess(fen); me = color; flipped = color === "b"; level = prefs.level; result = null; active = true; view = 0; sel = hint = cur = null; thinking = false;
  screen(true); layout(); paint(true); save(); score(); reply();
}
const W = S?.walk, hud = $("hud"), btn = $("stand"), tune3 = () => { audio(); if (W?.active) W.tune(); else { sfx("click"); music?.toggle(); } };
if (music) { music.near(.55); music.onchange = () => { $("mus").setAttribute("aria-pressed", music.on); hud.querySelector("[data-w=music] span").textContent = music.on ? music.title : "Pornește muzica"; }; music.onchange(); } else $("mus").hidden = true;
$("mus").onclick = tune3;
if (W) {
  const fine = matchMedia("(pointer:fine)").matches, HELP = { walk: fine ? "<b>W A S D</b> mergi, <b>Shift</b> mai repede, <b>mouse</b> privești<br><b>Click</b> sau <b>E</b> folosești ce ai în față, <b>click dreapta</b> apropii privirea<br><b>M</b> muzica, <b>F</b> face cu mâna, <b>Esc</b> eliberează mouse-ul" : "Trage în stânga ca să mergi, în dreapta ca să privești. Atinge un obiect ca să îl folosești.", hold: "<b>Click</b> deschide cartea, <b>Q</b> o pune la loc<br>Te poți așeza cu ea pe un fotoliu", sit: "<b>W A S D</b> te ridici, <b>mouse</b> privești în jur", read: "", watch: "<b>Click</b> te întorci", move: "" };
  let tip = 0;
  W.calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  W.ui = {
    say(o) { hud.classList.toggle("near", !!o); if (!o) return; const w = $("what"); w.textContent = o.t; if (o.s) { const s = document.createElement("small"); s.textContent = o.s; w.append(s); } },
    mode(m, holding) { const far = m !== "off" && m !== "table"; hud.hidden = !far; hud.dataset.m = m; document.body.classList.toggle("walk", far); $("panel").inert = far; hold(far); note(); $("help").innerHTML = HELP[holding && (m === "walk" || m === "sit") ? "hold" : m] ?? ""; },
  };
  W.onplay = async (fen, color) => { if (on) return say("Pozițiile din carte se joacă la masa cu Stockfish. Ieși întâi din cameră."); await W.leave(); if (!W.active) fromBook(fen, color); };
  btn.hidden = false; btn.lastElementChild.textContent = "Ridică-te de la masă";
  btn.onclick = async () => { if (on ? !W.table || W.busy : S.film || W.active) return; if (drag) letGo(); sel = null; if (!on) await anim; paint(); audio(); if (document.activeElement !== document.body) document.activeElement.blur(); if (on) standUp(); else W.stand(); };
  hud.onclick = e => { const w = e.target.closest("button")?.dataset.w; e.target.closest("button")?.blur(); if (w === "music") tune3(); else if (w === "leave") on ? quit() : W.leave(); else if (w === "copy") copy(e.target.closest("button")); else if (w) W[w](); };
} else if (lib) {
  const R = lib.flatReader($("reader"), { Chess, pieceURL, sfx, onplay: fromBook });
  btn.hidden = false; btn.lastElementChild.textContent = "Cărțile de șah"; btn.onclick = () => canRise() ? standUp() : R.open();
}
if (fly && active) reply();

// ---------------------------------------------------------------- cu un prieten: camera, mesele, partida
/** Cât te plimbi, ceasul partidei cu Stockfish stă; într-o cameră merge mai departe. */
function hold(v) { if (on || !clk.on || clk.hold === v) return; if (v) { clk.left[clk.run ?? "w"] = rest(clk.run ?? "w"); clk.hold = true; } else { clk.hold = false; clk.at = performance.now(); } }
let sayT = 0; const say = text => { toast(esc(text)); clearTimeout(sayT); sayT = setTimeout(() => $("table").querySelector(".toast")?.remove(), 4200); };
const nameOf = i => on?.P.get(i)?.n ?? "", foeId = () => on?.T[on.k]?.s[1 - on.s] || 0, foeName = () => nameOf(foeId()) || on?.last || "Adversarul";
const foeNote = () => { const p = on?.P.get(foeId()); return !p ? "" : !p.on ? "S-a deconectat" : !p.at && active && !result ? "S-a ridicat" : ""; };
const WHY = { mat: () => `Șah mat în ${Math.ceil(game.history().length / 2)} mutări.`, pat: () => "Pat: nu mai există nicio mutare legală.", piese: () => "Nu mai sunt destule piese pentru mat.", repetare: () => "Aceeași poziție a apărut de trei ori.", 50: () => "50 de mutări fără captură sau mutare de pion.", acord: () => "V-ați înțeles la remiză.", anulat: () => "Partida s-a oprit înainte să înceapă cu adevărat.",
  timp: w => w < 0 ? "Timpul a expirat, dar nu mai erau destule piese pentru mat." : w === on.s ? `${foeName()} a rămas fără timp.` : "Ai rămas fără timp.", abandon: w => w === on.s ? `${foeName()} a abandonat.` : "Ai abandonat partida.", plecat: w => w === on.s ? `${foeName()} a plecat din cameră.` : "Ai plecat din cameră." };
function rematch() { on.net.send({ t: "ready", v: on.T[on.k].ready[on.s] ? 0 : 1 }); }
/** Mesajul de sus, cât umbli prin sală: ai o partidă care te așteaptă. */
function note() { const t = on && on.T[on.k], g = t?.g, el = $("note"); const s = !on ? "" : !on.net.live ? "Refac legătura" : on.k !== null && !on.seated && g && !g.over ? game.turn() === me ? `E rândul tău la masă${clk.on ? ", ai " + clockText(rest(me)) : ""}` : `Mută ${foeName()}` : ""; if (el.textContent !== s) el.textContent = s; el.hidden = !s; }
setInterval(note, 250);

const stOf = k => { const t = on.T[k]; return !t.g ? null : { get game() { return on.T[k].game; }, w: t.g.w, timed: TIMES[t.time][0] > 0, left: () => { const q = on?.T[k], g = q?.g; return g ? g.left.map((ms, s) => s === g.run && !g.over ? Math.max(0, ms - (performance.now() - q.when)) : ms) : [0, 0]; }, get run() { const g = on?.T[k]?.g; return g && !g.over ? g.run : -1; } }; };
function tableIn(m) {
  const k = m.k, old = on.T[k], g = m.g, len = old?.game?.history().length, same = !!g && !!old?.g && old.g.w === g.w && len === g.moves.length && !(old.g.over && !g.over) && g.moves.at(-1) === old.g.moves.at(-1); let G = null;
  if (g) { if (same) G = old.game; else { G = new Chess(); for (const q of g.moves) G.move(q); } }
  on.T[k] = { ...m, game: G, when: performance.now() }; if (!same && (g || old?.g || !old)) on.hall?.table(k, stOf(k)); if (k === on.k) mySide(!same); tablesUI();
}
function clkFrom(t) { const g = t.g; if (!TIMES[t.time][0]) return void (clk.on = false); const w = g ? g.w : on.s, l = g ? g.left : [0, 0].fill(TIMES[t.time][0] * 1000); Object.assign(clk, { on: true, inc: TIMES[t.time][1] * 1000, left: { w: l[w], b: l[1 - w] }, run: g && !g.over && g.run >= 0 ? g.run === w ? "w" : "b" : null, at: t.when, hold: false }); }
/** Starea mesei mele de la server ajunge pe tablă și în panou. */
function mySide(rebuilt) {
  const t = on.T[on.k], g = t?.g; if (!t) return; if (foeId()) on.last = nameOf(foeId());
  if (g) {
    if (rebuilt || game !== t.game) { turn++; if (drag) letGo(); halt(); game = t.game; me = g.w === on.s ? "w" : "b"; flipped = me === "b"; result = null; active = true; view = game.history().length; sel = hint = cur = null; thinking = false; on.lobby = false; if ($("over").open) $("over").close(); clkFrom(t); layout(); lever(); if (on.seated && !view) sfx("click"); }
    else if (g.over || !clk.on) clkFrom(t);
    if (g.over && !result) { const w = g.over.win; end(w < 0 ? g.over.why === "anulat" ? "Partidă anulată" : "Remiză" : w === on.s ? "Ai câștigat" : "Ai pierdut", WHY[g.over.why]?.(w) ?? "", w < 0 ? 0 : w === on.s ? 1 : -1); }
  } else { if (active || rebuilt || result) { turn++; if (drag) letGo(); halt(); } game = new Chess(); active = false; result = null; view = 0; sel = hint = null; on.lobby = true; me = t.color === 1 - on.s ? "b" : "w"; flipped = me === "b"; clkFrom(t); layout(); lever(); }
  screen(active); lobbyUI(); paint(rebuilt); score();
}
function lobbyUI() {
  if (!on || on.k === null) return; const t = on.T[on.k], p = on.P.get(foeId()), mineReady = !!t.ready[on.s];
  $("l-foe").textContent = p ? t.ready[1 - on.s] ? `${p.n} e gata` : `${p.n} stă în fața ta` : "Locul din față e liber. Trimite linkul unui prieten."; markTime(t.time); markSide(t.color === 2 ? "r" : t.color === on.s ? "w" : "b");
  $("rdy").textContent = mineReady ? p ? `Îl aștept pe ${p.n}` : "Aștept un adversar" : "Sunt gata"; $("rdy").classList.toggle("wait", mineReady); $("rdy").setAttribute("aria-pressed", mineReady);
}
/** Pe telefon nu te plimbi: alegi masa dintr-o listă. */
function tablesUI() { if (!on || on.hall) return; $("t-list").replaceChildren(...on.T.map((t, k) => { const b = document.createElement("button"), n = t.s.map(nameOf).filter(Boolean), s = document.createElement("span"); b.textContent = `Masa ${k + 1}`; s.textContent = n.length ? n.join(" și ") : "liberă"; b.append(s); b.disabled = t.s[0] && t.s[1]; b.onclick = () => sit(k, t.s[0] ? 1 : 0); return b; })); }
const send = (t, o) => on?.net.send({ t, ...o }); let markTime, markSide;
{ const set = o => { const t = on?.T[on.k]; if (t) send("set", { time: t.time, color: t.color, ...o }); }; markTime = radios("l-time", "t", 3, v => set({ time: +v })); markSide = radios("l-side", "c", "r", v => set({ color: v === "r" ? 2 : v === "w" ? on.s : 1 - on.s })); }
$("rdy").onclick = rematch; $("retime").onclick = () => { on.lobby = true; screen(true); lobbyUI(); };
$("draw").onclick = () => send("draw", { v: 1 });

function sit(k, s) { if (on.asked) return; on.asked = true; setTimeout(() => { if (on) on.asked = false; }, 1500); send("sit", { k, s }); }
async function sitDown([k, s]) { if (!on || on.seated) return; Object.assign(on, { k, s, seated: true, asked: false }); mySide(true); const o = on; if (o.hall) await W.join(k, s); if (on === o) { screen(active); paint(); if (o.up) standUp(); } }
/** Tablă goală, fără partidă pe ea. */
function clear() { turn++; if (drag) letGo(); halt(); game = new Chess(); active = false; result = null; view = 0; sel = hint = null; if (!on.hall) { me = "w"; flipped = false; clk.on = false; layout(); lever(); paint(true); } }
async function standUp() { if (!on?.seated) return; const o = on; o.up = false; if (o.hall && W.busy) { o.up = true; return; } o.seated = false; send("up"); if (!(active && !result)) { o.k = null; o.lobby = true; clear(); } if ($("over").open) $("over").close(); if (o.hall) await W.stand(); if (on === o) { screen(active); note(); } }
const person = p => ({ id: p.i, name: p.n, look: p.l, pos: p.a, seat: p.s, at: p.at });
function message(m) {
  if (m.t === "hi") return hi(m); if (!on) return; const p = on.P.get(m.i);
  if (m.t === "in") { on.P.set(m.p.i, m.p); on.hall?.in(person(m.p)); on.hall?.faint(m.p.i, false); if (!p) say(`${m.p.n} a intrat`); lobbyUI(); tablesUI(); paint(); }
  else if (m.t === "off") { if (p) p.on = 0; on.hall?.faint(m.i, true); paint(); }
  else if (m.t === "out") { if (p) say(`${p.n} a plecat`); on.P.delete(m.i); on.hall?.out(m.i); lobbyUI(); tablesUI(); paint(); }
  else if (m.t === "p") on.hall?.pos(m.i, m.a);
  else if (m.t === "wave") on.hall?.wave(m.i);
  else if (m.t === "use") W?.prop(m.o, m.v);
  else if (m.t === "at") { if (p) { p.s = m.s; p.at = m.at; } if (m.i === on.id) { on.asked = false; if (m.at && m.s) { const t = on.T[m.s[0]]; if (!on.seated && t.g?.over) tableIn({ ...t, g: null }); sitDown(m.s); } } else { on.hall?.seat(m.i, m.s, m.at); lobbyUI(); paint(); } }
  else if (m.t === "t") tableIn(m);
  else if (m.t === "mv") {
    const t = on.T[m.k], g = t.g; if (!g) return; const n = t.game.history().length; g.moves.push(m.m); g.left = m.left; g.run = m.run; g.draw = g.draw === (m.n + g.w + 1) % 2 ? g.draw : -1; t.when = performance.now();
    if (n < m.n) { const q = { from: m.m.slice(0, 2), to: m.m.slice(2, 4), promotion: m.m[4] }; if (m.k === on.k && on.seated) commit(q, false, true); else { const d = t.game.move(q); if (m.k === on.k) { view = m.n; paint(); } on.hall?.move(m.k, d); if (on.hall) sfx("knock", { vol: .25 }); } }
    if (m.k === on.k) { clkFrom(t); buttons(); }
  }
}
/** Prima intrare sau revenirea după o pană de internet: camera întreagă, dintr-o dată. */
function hi(m) {
  const self = m.p.find(p => p.i === m.i); if (on.id && on.id !== m.i) on.hall?.out(m.i); on.id = m.i; on.name = self.n; const put = () => {
    for (const id of [...on.P.keys()]) if (!m.p.some(p => p.i === id)) on.hall?.out(id); on.P = new Map(m.p.map(p => [p.i, p])); for (const p of m.p) if (p.i !== m.i) { on.hall?.in(person(p)); on.hall?.faint(p.i, !p.on); }
    if (self.s) { on.k = self.s[0]; on.s = self.s[1]; } else if (!on.seated) on.k = null; for (const t of m.T) tableIn(t); for (const [o, v] of Object.entries(m.props)) W?.prop(+o, v); };
  if (on.inside) { put(); note(); if (on.seated && !self.s) { on.seated = false; on.k = null; W?.stand(); screen(false); } else if (on.seated) send("sit", { k: on.k, s: on.s }); return; }
  on.inside = true; $("join").close(); history.replaceState(null, "", "#" + on.code); $("code").textContent = on.code; hud.querySelector("[data-w=copy]").hidden = false; hud.querySelector("[data-w=leave]").textContent = "Ieși din cameră";
  save(); turn++; engine.cancel(); if (drag) letGo(); halt(); thinking = false; clkStop(); on.lobby = true; const go = W ? W.enter(m.i, () => { on.hall = S.hall; S.hall.tags = $("tags"); put(); }) : (clear(), Promise.resolve(put()));
  screen(false); go.then(() => { if (!on) return; if (!W) send("p", { a: [(m.i % 5) - 2, 5.6, 0, 0, 0] }); if (self.s && self.at) sitDown(self.s); else if (!m.T.some(t => t.g) && m.p.length === 1) say("Camera e deschisă. Trimite-i linkul prietenului tău."); });
  on.beat = setInterval(() => { if (!W || W.table || !on?.net.live || W.mode === "move" && !on.last_) return; const a = W.where, k = a.join(); if (k !== on.last_) { on.last_ = k; send("p", { a }); } }, 100);
}
async function quit(text) {
  if (!on) return; const o = on; if (!o.net.closed) o.net.leave(); clearInterval(o.beat); if (!o.inside) { on = null; joinError(text); return; } if ($("over").open) $("over").close();
  const back = () => { on = null; turn++; if (drag) letGo(); halt(); game = new Chess(); active = false; result = null; view = 0; me = "w"; flipped = false; clkSet(0); sel = hint = null; if (kept) { game.loadPgn(kept.pgn); ({ me, level, flipped, result } = kept); active = true; view = game.history().length; if (kept.clk) Object.assign(clk, kept.clk, { on: true, at: performance.now(), hold: true }); } else if (prefs.color === "b") { me = "b"; flipped = true; } lever(); layout(); screen(active); paint(true); score(); };
  history.replaceState(null, "", location.pathname); hud.querySelector("[data-w=copy]").hidden = true; hud.querySelector("[data-w=leave]").textContent = "Înapoi la masă"; $("tags").replaceChildren(); if (W) await W.exit(back); else back(); hold(true); hold(false); note(); if (text) say(text); reply(); save();
}
$("quit").onclick = () => quit();
async function copy(b) { const link = location.origin + location.pathname + "#" + on.code, el = b.querySelector("span") ?? b, t = el.dataset.t ??= el.textContent; try { await navigator.clipboard.writeText(link); el.textContent = "Link copiat"; } catch { el.textContent = on.code; } setTimeout(() => el.textContent = t, 1800); }
$("copy").onclick = () => copy($("copy"));
if (W) W.ui = { use: (o, v, f) => send("use", { o, v, f: f ? 1 : 0 }), sit, wave: () => { send("wave"); say("Faci cu mâna"); }, out: () => quit(),
  seat(k, s) { const t = on?.T[k]; if (!t) return null; const names = t.s.map(nameOf).filter(Boolean), g = t.g; return { mine: t.s[s] === on.id, who: t.s[s] ? nameOf(t.s[s]) : "", line: names.length ? `${names.join(" și ")}${g && !g.over ? ", partidă în curs" : ""}` : "" }; } };

// ---------------------------------------------------------------- fereastra de intrare
const joinError = t => { $("j-err").textContent = t ?? ""; $("j-new").disabled = $("j-go").disabled = false; }, looks = $("looks");
looks.innerHTML = [0, 1, 2, 3, 4, 5].map(i => `<button type="button" role="radio" data-k="${i}" aria-label="Personajul ${i + 1}"><img alt="" src="3d/look${i}.webp?v=b6260c83" width="120" height="132"></button>`).join(""); radios("looks", "k", prefs.look, v => prefs.look = +v);
function openJoin(code) { $("j-name").value = prefs.name; $("j-code").value = code ?? ""; $("join").classList.toggle("link", !!code); joinError(); $("join").showModal(); if (!prefs.name) $("j-name").focus(); }
function enter(code, create) {
  const name = $("j-name").value.trim(); if (!name) { joinError("Scrie-ți numele, ca să știe prietenii cine ești."); return $("j-name").focus(); } if (!code) { joinError("Codul are 6 litere sau cifre. Îl vezi la prietenul tău, sus în cameră."); return $("j-code").focus(); }
  prefs.name = name.slice(0, 16); save(); joinError("Se deschide camera"); $("j-new").disabled = $("j-go").disabled = true; audio();
  on = { code, k: null, s: 0, P: new Map(), T: [], seated: false, lobby: true, name }; on.net = new Net(code, { name, look: prefs.look, create }, { message, down: () => { note(); buttons(); }, end: text => quit(text) });
}
$("friend").onclick = () => { if (S?.film || W?.active) return; openJoin(); };
$("j-new").onclick = () => enter(newCode(), true); $("j-form").onsubmit = e => { e.preventDefault(); const c = readCode($("j-code").value); $("j-code").value ? enter(c) : enter(newCode(), true); }; $("j-go").onclick = () => enter(readCode($("j-code").value));
$("j-x").onclick = () => $("join").close();
{ const c = readCode(location.hash); if (c) openJoin(c); }
addEventListener("hashchange", () => { const c = readCode(location.hash); if (c && !on && !S?.film && !W?.active && !$("join").open) openJoin(c); });
