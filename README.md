# Dalal Street — Tabletop Edition (v5.9s PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What's Fixed in v5.9s (Opaque Badge Toasts + Unblurred Showdown & Live Holder Impact)
- **Fixed Transparent Badge Unlock Toasts (`tailwind-static.css`, `styles.css`, `meta.js`, `index.html`):** Added the missing `.bg-[#1F150F]` utility plus a dedicated `.badge-toast` solid walnut-espresso card rule and raised `#toast-layer` to `z-[80]` so unlocked badges stay sharp and readable over every screen.
- **Unblurred Showdown & Visible Player Ribbon (`ui.js`, `styles.css`):** Removed `backdrop-blur-xs` and heavy `bg-black/82` from Showdown, raised `.play-header` and `.play-ribbon` (`z-index: 45`) above `.showdown-backdrop` (`z-index: 40`), docked Showdown below the ribbon in portrait and beside it in landscape, and bumped `renderPeekModal` to `z-[60]` so tapping any player card still opens Peek on top.
- **Live Holder Stakes & Impact Strip (`ui.js`, `styles.css`):** Added a real-time **Active Stakes** panel inside the Showdown card capturing pre-settlement holdings (`sd.holderSnap`) and calculating live `+₹ / −₹` swings per holder (including Chairman/Director/Proxy tags, Flash News, Circuit Breaker caps, Stop-Loss protection, Bankruptcy wipeout risk, Gold `%` moves, and Short Sell P&L).
