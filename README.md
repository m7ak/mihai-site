# Mak Street Trading

![Mak Street Trading](docs/promo.png)

**Paper trading on the real market.** Start with $1,000 in virtual cash and trade crypto, memecoins and US stocks on live, real prices, with zero risk.

**Live demo:** https://mihai.lol/trading · Made by **Mak**

## Features

- **Real market data.** Live crypto from Binance over WebSocket, DEX memecoins via DexScreener and GeckoTerminal, and NYSE/NASDAQ stocks via Twelve Data (free API key).
- **Trading terminal.** Long and short, up to 20x leverage with liquidation prices, Market, Limit and Stop orders, stop-loss and take-profit, and partial closes.
- **Meme Radar.** Trending, newly boosted and newly listed tokens from DexScreener, with chain filters, sortable columns and a risk score based on liquidity, age, FDV, sell pressure and socials.
- **DEX-style memecoin trading.** Spot buy and sell with a 0.3% fee and price impact calculated from the pool's real liquidity.
- **Charts.** Real candles from 1m to 1D, SMA 20, EMA 50, Bollinger Bands, RSI 14, volume, plus a live order book and trade feed.
- **PnL cards.** Turn any closed trade, or an open position, into a shareable card showing the entry, the exit, your profit in % and $, how long you held it and your username. Use the built-in skyline background or upload your own photo or video, then download it as a Full HD PNG or as a Full HD MP4 video (H.264 + AAC) that keeps the whole clip and its sound.
- **Portfolio.** Live P&L, trade history, win rate, profit factor, max drawdown, equity curve and CSV export.
- **Extras.** Price alerts with sound, the Fear & Greed index, total crypto market cap, top 24h gainers and losers, a money-rain animation on profitable trades, and an animated opening-bell intro.
- **Academy.** 9 short lessons for beginners: long vs short, order types, leverage, memecoins and DEXs, order books, risk management, candles and indicators.
- **Two languages.** The interface defaults to Romanian; switch to English with the **EN** button in the header.

## PnL cards

![PnL card](docs/pnl-card.gif)

Every time you close a trade, the notification offers a **Make PnL card** button. You can also open one from any row in **History**, or from an open position.

1. Enter your username. It's remembered for next time.
2. Keep the default background or upload any photo or video.
3. Click **Download image (PNG)**, or **Download video (MP4)** to export a 1920×1080 MP4 of the card with your whole video playing behind it, sound included (up to 3 minutes). MP4 export uses WebCodecs: Chrome, Edge, Safari 17+ or Firefox 130+.

Everything is rendered in your browser; nothing is uploaded anywhere.

## Run it locally

It's a static site with no build step and no dependencies. Open `public/trading/index.html` in a browser, or serve the `public/` folder:

```bash
npx serve public
```

## Project structure

```
public/
  index.html          mihai.lol landing page
  trading/index.html  Mak Street Trading (the whole simulator in a single file)
  404.html
docs/promo.png        the image above
wrangler.jsonc        Cloudflare Worker with static assets (auto-deploys on push to main)
```

Your account data lives in your browser's `localStorage`. Nothing is sent to a server.

## Data sources

[Binance](https://www.binance.com) · [DexScreener](https://dexscreener.com) · [GeckoTerminal](https://www.geckoterminal.com) · [Twelve Data](https://twelvedata.com) · [Alternative.me Fear & Greed](https://alternative.me/crypto/fear-and-greed-index/) · [CoinGecko](https://www.coingecko.com). Charts are drawn with [Lightweight Charts](https://github.com/tradingview/lightweight-charts) by TradingView.

This is an educational simulator, not financial advice.

## License

[MIT](LICENSE) © Mak
