# Wall Street Trading · mihai.lol

![Wall Street Trading](docs/promo.png)

**Paper trading pe piața reală.** Pornești cu $1.000 virtuali și tranzacționezi crypto, memecoins și acțiuni americane pe prețuri reale, fără niciun risc.

**Live:** https://mihai.lol/trading · Made by **Mak**

🇬🇧 *English below.*

## Ce poate face

- **Prețuri reale.** Crypto live de la Binance (WebSocket), memecoins de pe DEX-uri prin DexScreener și GeckoTerminal, acțiuni NYSE/NASDAQ prin Twelve Data (cheie gratuită).
- **Terminal de trading.** Long și short, levier până la 20x cu preț de lichidare, ordine Market, Limit și Stop, Stop-loss și Take-profit, închidere parțială.
- **Meme Radar.** Monede trending, boost-uri noi și profile noi de pe DexScreener, filtre pe blockchain, sortare și un scor de risc (lichiditate, vârstă, FDV, presiune de vânzare, socials).
- **Memecoins ca pe un DEX real.** Cumperi și vinzi spot, cu comision de 0,3% și impact de preț calculat din lichiditatea reală a pool-ului.
- **Grafice.** Lumânări reale pe 1m–1D, SMA 20, EMA 50, Bollinger, RSI 14, volum, order book și tranzacții live.
- **Portofoliu.** P&L live, istoric, rată de câștig, profit factor, drawdown maxim, graficul contului și export CSV.
- **Extra.** Alerte de preț cu sunet, Fear & Greed, capitalizarea pieței crypto, top câștigători și pierzători 24h, ploaie de bani la profit, intro cinematic cu clopoțel.
- **Academie.** 9 lecții pentru începători.
- **Limbi.** Română implicit, iar engleza se pornește din butonul **EN** din header.

## Cum rulezi local

Site-ul e static: fără build, fără dependențe. Deschide `public/trading/index.html` în browser, sau servește folderul `public/`:

```bash
npx serve public
```

## Structură

```
public/
  index.html          pagina principală mihai.lol
  trading/index.html  Wall Street Trading (tot simulatorul într-un singur fișier)
  404.html
wrangler.jsonc        Cloudflare Worker cu static assets (deploy automat la push pe main)
```

Datele contului stau în `localStorage`, în browserul tău. Nimic nu pleacă pe vreun server.

---

## English

**Paper trading on the real market.** Start with $1,000 in virtual cash and trade crypto, memecoins and US stocks on real prices, with zero risk.

- **Real prices:** live crypto from Binance, DEX memecoins via DexScreener and GeckoTerminal, NYSE/NASDAQ stocks via Twelve Data (free key).
- **Trading terminal:** long and short, up to 20x leverage with liquidation, Market, Limit and Stop orders, stop-loss and take-profit, partial closes.
- **Meme Radar:** trending, boosted and new tokens from DexScreener, with chain filters and a risk score.
- **DEX-style memecoin trading:** spot buy and sell with a 0.3% fee and price impact calculated from real pool liquidity.
- **Charts:** real candles, SMA, EMA, Bollinger, RSI, volume, live order book and trades.
- **Portfolio:** live P&L, history, win rate, profit factor, max drawdown, equity curve and CSV export.
- **Academy:** 9 beginner lessons. The UI is in Romanian by default; switch to English with the **EN** button.

Educational simulator, not financial advice.

## Licență / License

[MIT](LICENSE) © Mak
