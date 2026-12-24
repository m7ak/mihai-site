// Piesele mici din panou (și din tabla simplă): siluete Staunton, desenate pentru acest site.
const base = `<path d="M24 90c0-6 3-9 8-10h36c5 1 8 4 8 10z"/><path d="M31 80c1-5 5-7 9-8h20c4 1 8 3 9 8z"/>`;
const SHAPES = {
  p: `<path d="M39 73c4-8 6-15 6-24h10c0 9 2 16 6 24z"/><path d="M37 50c0-3 3-5 6-5h14c3 0 6 2 6 5z"/><circle cx="50" cy="33" r="13"/>`,
  r: `<path d="M36 73c3-10 4-20 4-31h20c0 11 1 21 4 31z"/><path d="M30 19h9v7h7v-7h8v7h7v-7h9v17l-6 7H36l-6-7z"/>`,
  n: `<path d="M34 73c-1-14 14-20 14-31-5 6-11 6-16 11-5 4-12-1-9-8 4-9 9-14 13-22l2-10 8 7c18 0 29 14 27 36-1 7-3 11-3 17z"/><circle class="e" cx="41" cy="33" r="2.600"/>`,
  b: `<path d="M39 73c5-7 6-13 6-20h10c0 7 1 13 6 20z"/><path d="M36 54c0-3 3-5 6-5h16c3 0 6 2 6 5z"/><path d="M50 16c11 8 16 16 13 25-2 6-5 8-7 8H44c-2 0-5-2-7-8-3-9 2-17 13-25z"/><circle cx="50" cy="13" r="4.500"/><path class="l" d="M57 26l-9 12"/>`,
  q: `<path d="M37 73c5-10 6-17 6-25h14c0 8 1 15 6 25z"/><path d="M34 49c0-3 3-5 6-5h20c3 0 6 2 6 5z"/><path d="M40 44c-2-8-5-14-9-19l9 4 4-8 6 7 6-7 4 8 9-4c-4 5-7 11-9 19z"/><circle cx="50" cy="15" r="4.500"/>`,
  k: `<path d="M37 73c5-10 6-17 6-25h14c0 8 1 15 6 25z"/><path d="M34 49c0-3 3-5 6-5h20c3 0 6 2 6 5z"/><path d="M40 44c-1-8-4-13-6-17 8-4 24-4 32 0-2 4-5 9-6 17z"/><path class="x" d="M50 23V7M43 13h14"/>`,
};
const STYLE = { w: ["#f0d6a2", "#c79a58", "#3b2212"], b: ["#8a4a31", "#4a2417", "#d8b78a"] };
const svg = (c, t) => {
  const [hi, lo, line] = STYLE[c];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="7 1 86 92"><defs><linearGradient id="b"><stop offset=".2" stop-color="${lo}"/><stop offset=".42" stop-color="${hi}"/><stop offset=".9" stop-color="${lo}"/></linearGradient></defs>
<style>*{stroke:${line};stroke-width:${c === "w" ? 2.6 : 2};stroke-linejoin:round;stroke-linecap:round;fill:url(#b)}.e{fill:${line};stroke:none}.l{fill:none;stroke-width:3.500}.x{fill:none;stroke:${line};stroke-width:7}</style>${SHAPES[t]}${base}${t === "k" ? `<path d="M50 23V7M43 13h14" style="fill:none;stroke:${hi};stroke-width:3"/>` : ""}</svg>`;
};
const cache = {};
export const pieceURL = (color, type) => cache[color + type] ??= "data:image/svg+xml," + encodeURIComponent(svg(color, type));
