# mihai.lol

Pagina mea cu proiecte: https://mihai.lol

```
public/
  index.html   pagina principală
  tenis/       Swing Court, jocul de tenis cu webcamul (versiunea construită)
  chess/       Chess, șah cu Stockfish pe 10 niveluri
  404.html
wrangler.jsonc Cloudflare Worker cu fișiere statice (se publică la fiecare push pe main)
```

Site static, fără pas de build. Local: `npx serve public`.

## Cod folosit

- [Stockfish.js 19.0.2](https://github.com/nmrugg/stockfish.js/tree/v19.0.2) (varianta lite, un singur fir), GPL-3.0, nemodificat: `public/chess/engine/`
- [chess.js 1.4.0](https://github.com/jhlywa/chess.js), BSD-2-Clause: `public/chess/chess-rules.js`
