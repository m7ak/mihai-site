# mihai.lol

Site static servit de un Cloudflare Worker (static assets). Fiecare push în `main` face deploy automat (`npx wrangler deploy`).

- `public/` — fișierele site-ului
  - `/` — pagina principală
  - `/trading/` — Wall Street Trading, simulator de paper trading pe prețuri reale
  - `404.html` — pagina de eroare
- `wrangler.jsonc` — configurația Worker-ului
