# Dalal Street — Tabletop Edition (v5.10 PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What's New in v5.10 (Volatility, Depth, Line-Graph Replay & Long-Term Career Overhaul)
- **15-Rank Career & Daily 3-Contract Bounties (`meta.js`, `ui.js`):** Expanded progression to **15 Ranks (`0 → 65,000 XP`)**, slowed match XP (`~80–220 XP`), converted Bounties to a date-seeded **Daily 3-Contract Board** (Pro+ · Top 2 finish), moved Prestige to Rank 15, and enforced **Pro+ / ≤₹10L** competitive rules on hardcore wealth/boardroom badges.
- **Fixed NIFTY 50 Index (`engine.js`):** Switched `SETTLE_NIFTY` to **Rupee-Weighted** aggregate movement plus direct Macro shocks, Market Cycle drag, and **FII Outflow Panic Drag** (`−5%` on 2+ crashes, `−8%` on 3+ crashes or bankruptcy).
- **Post-Round Breaking Wire & Closing Bell Chronicle (`engine.js`, `ui.js`):** Added a **📡 DALAL STREET BREAKING WIRE** headline banner to every Gazette modal and a 3-paragraph offline **📰 Closing Bell Chronicle** journalist recap at Endgame with 1-tap **📋 Copy**.
- **Line-Graph & All-Turns Replay (`engine.js`, `ui.js`):** Recorded per-turn net-worth snapshots (`turnSnapshots`) and added **📈 Line Graph | 📊 Bar Race** plus **Periods | All Turns** toggles inside `#race-replay-card` with smooth 60fps in-place SVG animation.
- **Toggleable Volatility Rules (`engine.js`, `ui.js`):** Added **🌊 Market Cycles** (Bull Run, FII Sell-Off, RBI Liquidity Squeeze, Retail Mania, Stagflation), **⚖️ Intraday Slippage** (`±₹5` per `50K` net flow), **🦠 Sector Contagion** (`−₹10` domino crashes / `+₹5` mega-rally halo), and **🧾 2% STT & Escalating Debt** (`10% → 15% → 25%` consecutive margin interest).
- **5 Unlockable Broker Personas, Secret Mandates & 10-Tier Ascension (`engine.js`, `meta.js`, `ui.js`):** Unlock *Promoter*, *Bear Cartel*, *Arbitrageur*, and *Tape Reader* with real trade-offs, chase a hidden **🎯 Secret Mandate** (`+₹4.5L–₹6L` bonus) every match, and climb the **🔥 10-Tier Ascension Ladder (`A1–A10`)** stacking Tight Float, Capital Calls, Hidden Debt Floor, Hostile AI Vetoes, Decoy Wire, and Idle-Cash Wealth Tax.
