# Dalal Street — Tabletop Edition (v5.10b PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What's New in v5.10b (To My Veto + Pool-Scaled 3-Tier Boardroom + VP Half-Shield + Full Rulebook)
- **`⏩ My Veto` in Showdown (`ui.js`):** Fast-forwards past card-by-card flips and stocks where you hold no veto right (still running AI vetoes & settlements accurately), then pauses right at your next **Chairman, Director, VP, or Proxy** veto prompt—or goes straight to Gazette if none remain.
- **Pool-Scaled 3-Tier Governance (`engine.js`, `ui.js`):** Thresholds now scale to the Bank Share Pool (`2L`: `25K VP / 50K Dir / 100K Chair`; `5L`: `50K / 100K / 200K`; `10L`: `100K / 200K / 400K`, plus automatic scaling under Ascension A2 Tight Float and Promoter −20% Chair).
- **Hung Boards (`engine.js`, `ui.js`):** If 2+ players tie at the top Chairman threshold, the Chairman seat stays vacant (`🏛️ Hung Board`), Boardroom Power locks until someone buys `+1K`, and tied leaders drop to Board of Directors vetoes.
- **VP 50% Half-Shield (`engine.js`, `ui.js`):** Vice Presidents can trim 1 of their own cards in half at Showdown (`−₹20 → −₹10`, `−₹15 → −₹5`, `−₹10 → −₹5`, `−₹5 → ₹0`) with a dedicated amber `🛡️ HALF (VP)` stamp.
- **Updated 4-Tab Rulebook & Setup Tour (`ui.js`):** Added the **`🔥 Complex`** Rulebook tab documenting Simple vs. Complex Mode, all 4 Volatility Rules, 5 Broker Personas, 6 Secret Mandates, and the A1–A10 Ascension Ladder, and updated Walkthrough, Quick Rules, and the Setup Guided Tour.
