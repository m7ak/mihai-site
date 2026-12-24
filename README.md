# mihai.lol

Mihai Library, raftul meu cu proiecte: https://mihai.lol

```
public/
  index.html   raftul de bibliotecă, fiecare carte deschide un joc
  tenis/       Swing Court, jocul de tenis cu webcamul (versiunea construită)
  chess/       Chess, șah 3D cu Stockfish pe 10 niveluri (`scene.js` e construit, `3d/` ține modelele, `muzica/` piesele de jazz)
  home.js      codul paginii principale
  _headers     antetele de securitate (CSP, HSTS etc.), valabile pentru tot site-ul
  404.html
wrangler.jsonc Cloudflare Worker cu fișiere statice (se publică la fiecare push pe main)
```

Site static, fără pas de build. Local: `npx serve public`.

Tot ce e în `public/` ajunge în browserul oricui, deci nu se pun aici chei API, parole sau alte secrete.

## Cod folosit

- [Stockfish.js 19.0.2](https://github.com/nmrugg/stockfish.js/tree/v19.0.2) (varianta lite, un singur fir), GPL-3.0, nemodificat: `public/chess/engine/`
- [chess.js 1.4.0](https://github.com/jhlywa/chess.js), BSD-2-Clause: `public/chess/chess-rules.js`
- [three.js r171](https://threejs.org), MIT: inclus în `public/chess/scene.js`
- Modele și texturi din `public/chess/3d/`, toate CC0: [Poly Haven](https://polyhaven.com) (piese, cărți, ceas, lemn, piele, stofă) și [MakeHuman](http://www.makehumancommunity.org) (oameni, haine, păr, pantofi)
