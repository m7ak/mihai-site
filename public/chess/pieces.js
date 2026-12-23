// Set de piese de Crăciun, desenat pentru acest site.
// Alb: echipa Moșului (roșu, blană albă). Negru: echipa elfilor (verde, auriu).
const base = `<path d="M23 89c0-7 4-11 11-11h32c7 0 11 4 11 11z"/>`;
const star = (x, y, r) => {
  let d = "";
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; d += (i ? "L" : "M") + (x + Math.cos(a) * q).toFixed(1) + " " + (y + Math.sin(a) * q).toFixed(1); }
  return `<path class="g" d="${d}z"/>`;
};
const ball = (x, y, r, c) => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
const SHAPES = {
  p: `${base}<path d="M36 78c1-12 8-17 9-27h10c1 10 8 15 9 27z"/><circle cx="50" cy="41" r="13"/>
     <path class="a" d="M37 34c1-14 14-22 26-16 7 4 9 10 8 16-4-5-7-5-8-1z"/><rect class="f" x="34.500" y="31" width="31" height="7.500" rx="3.700"/><circle class="f" cx="71" cy="36" r="4.600"/>
     <path class="a" d="M37 53h26l-2 7H39z"/>`,
  r: `${base}<path d="M34 78l3-34h26l3 34z"/><path d="M29 46V25h42v21l-6 4H35z"/>
     <path class="f" d="M27 29v-5c0-4 2-6 5-6h5c3 0 4 2 4 5v3h5v-3c0-3 1-5 4-5s4 2 4 5v3h5v-3c0-3 1-5 4-5h5c3 0 5 2 5 6v5c0 3-4 3-4 0-1 4-6 4-6 0-2 3-6 3-7 0-2 4-7 4-8 0-1 3-6 3-7 0-2 4-6 3-7 0-1 3-5 3-6 0-1 3-5 3-5 0z"/>
     <path class="g" d="M44 78V65c0-8 12-8 12 0v13z"/><path class="l" d="M50 59v19M44 69h12"/>`,
  n: `<g class="h"><path d="M49 25c-1-9-6-13-13-15M43 15c-1-5-3-7-6-9M62 25c2-9 8-12 15-13M68 17c0-5 2-8 5-10"/></g>
     ${base}<path d="M36 78c0-13 12-18 11-27-5 4-11 5-16 9-5 3-11-1-9-7 4-8 8-13 11-20 3-8 11-13 21-12 15 2 22 21 19 57z"/><path d="M50 26l3-12 8 13z"/>
     <path class="a" d="M46 58c8 5 18 5 27 0l0 9c-10 5-23 5-31 0z"/><circle class="e" cx="42" cy="38" r="3"/><circle class="n" cx="24" cy="54" r="5.500"/>`,
  b: `${base}<path d="M37 78c2-8 7-11 7-18h12c0 7 5 10 7 18z"/><path d="M50 17c14 9 20 22 15 34-3 8-27 8-30 0-5-12 1-25 15-34z"/>
     <path class="s" d="M57 27L45 43"/><path class="a" d="M33 53c10 5 24 5 34 0v8c-10 5-24 5-34 0z"/>${ball(50, 15, 5.5, "g")}`,
  q: `${base}<path d="M33 78l-2-20h38l-2 20z"/><path d="M29 60L20 30l16 14 4-24 10 22 10-22 4 24 16-14-9 30c-9 5-33 5-42 0z"/>
     <path class="a" d="M31 63c11 5 27 5 38 0l-1 8c-10 4-26 4-36 0z"/>
     ${ball(20, 28, 5, "c1")}${ball(40, 18, 5, "g")}${ball(60, 18, 5, "g")}${ball(80, 28, 5, "c1")}${ball(50, 53, 4, "g")}`,
  k: `${base}<path d="M33 78l1-16h32l1 16z"/><path d="M50 37c-6-13-28-13-29 3-1 11 9 17 12 25h34c3-8 13-14 12-25-1-16-23-16-29-3z"/><path class="l" d="M50 37v24"/>
     <rect class="f" x="30" y="60" width="40" height="9" rx="4.500"/>${star(50, 19, 13)}<path class="l" d="M31 41c1-5 9-6 13 1M69 41c-1-5-9-6-13 1"/>`,
};
const STYLE = {
  w: { body: "#fff", low: "#d9e4f2", line: "#27304a", a: "#d8293b", f: "#fff", g: "#ffc83d", c1: "#d8293b", n: "#e8293b", h: "#8a5a34", l: "#27304a" },
  b: { body: "#46516e", low: "#252d45", line: "#0e1322", a: "#1fa35c", f: "#eef4fb", g: "#ffc83d", c1: "#1fa35c", n: "#ff4b5c", h: "#c79a6b", l: "#a9b6d6" },
};
const svg = (c, t) => {
  const s = STYLE[c];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="7 3 86 90"><defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="${s.body}"/><stop offset="1" stop-color="${s.low}"/></linearGradient></defs>
<style>*{stroke:${s.line};stroke-width:3.2;stroke-linejoin:round;stroke-linecap:round;fill:url(#b)}.a{fill:${s.a}}.f{fill:${s.f}}.g{fill:${s.g}}.c1{fill:${s.c1}}.n{fill:${s.n}}.e{fill:${c === "w" ? s.line : "#fff"};stroke:none}.l,.s{fill:none;stroke:${s.l}}.s{stroke-width:4}.h path{fill:none;stroke:${s.h};stroke-width:4.500}</style>${SHAPES[t]}</svg>`;
};
const cache = {};
export const pieceURL = (color, type) => cache[color + type] ??= "data:image/svg+xml," + encodeURIComponent(svg(color, type));
