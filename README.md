# Stock Exchange — Tabletop Edition (v5.6a PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian **Zephyr Stock Exchange** board game.

## What's New in v5.6a (Batch 1)
- **Hybrid Tables & Seat Roster:** Mix Humans and AI Bots freely across 2–8 seats (*Solo AI*, *Pass & Play*, or *Hybrid*).
- **Custom Human Avatars & Mixed AI Difficulty:** Tap any human avatar to cycle 12 icons (persisted locally), and set each AI seat independently to *Casual*, *Pro*, or *Big Bull*.
- **Privacy Curtain Brief:** Multi-human floors show active Macro Headlines plus up to 4 rival moves made *"Since Your Last Turn"* before revealing hands.
- **Per-Match Expansion Switches:** Toggle **🥇 Gold Bullion** (`₹100` base, `±15%–25%` volatility, unlimited supply, `₹25` floor), **📰 Macro Market Headlines** (10 RBI/SEBI/Budget/Global events), and **🏦 Margin Loans** (borrow up to 50% equity, 10% round interest, Margin Call forced liquidation).
- **4 Challenge Scenarios:** One-tap presets for *1992 Bull Run*, *2008 Crash Survival*, *Penny Millionaire*, and *5-Round Blitz*.
- **Cloudflare Pages `_headers` + `sw.js` (`v5.6.0`):** Prevents edge caching of `sw.js` so installed phones pick up future updates automatically.

## Deploy to GitHub Pages / Cloudflare Pages
1. Replace all files in your repository root with the contents of this archive (keep `icons/` folder and `_headers` in root).
2. Commit & push to `main` — Cloudflare Pages will deploy automatically.
3. Open your site once while online; `sw.js` (`stock-exchange-v5.6.0`) updates your installed PWA automatically.
