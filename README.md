# mihai.lol

Pagina mea cu proiecte: https://mihai.lol

```
public/
  index.html   pagina principală
  tenis/       Swing Court, jocul de tenis cu webcamul (versiunea construită)
  chess/       Chess, șah 3D cu Stockfish pe 10 niveluri (`scene.js` e construit, `3d/` ține modelele)
  404.html
wrangler.jsonc Cloudflare Worker cu fișiere statice (se publică la fiecare push pe main)
```

Site static, fără pas de build. Local: `npx serve public`.

## Cod folosit

- [Stockfish.js 19.0.2](https://github.com/nmrugg/stockfish.js/tree/v19.0.2) (varianta lite, un singur fir), GPL-3.0, nemodificat: `public/chess/engine/`
- [chess.js 1.4.0](https://github.com/jhlywa/chess.js), BSD-2-Clause: `public/chess/chess-rules.js`
- [three.js r171](https://threejs.org), MIT: inclus în `public/chess/scene.js`
- Modele și texturi din `public/chess/3d/`, toate CC0: [Poly Haven](https://polyhaven.com) (piese, cărți, ceas, sfeșnic, lemn, piele, stofă) și [MakeHuman](http://www.makehumancommunity.org) (corp, mâini, pulover)
