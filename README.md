# Dalal Street — Tabletop Edition (v5.9q PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What's Fixed in v5.9q (Full Codebase Audit & Stability Release)
- **Fixed `Skip ⏩` / `To My Turn ⏩` Freeze (`ui.js`):** Extracted shared `_advanceTurnSync()` so `skipToMyTurn()` properly increments `turnIndex`/`turn`, prevents double-acting an AI during post-action wait (`_turnActionDone`), respects `frozenTurns`, `extraActions`, final-turn `triggerFlashNews()`, and `handleDispatchEvents()`, and transitions cleanly into Showdown or hands off to your next turn.
- **Fixed Portrait Play Layout & Banner Ordering (`styles.css`, `ui.js`):** Switched `.play-dock` to normal-flow `position: static` inside the `100dvh` portrait column, removed the `184px` artificial bottom buffer on `.play-left-col`, and tagged all optional banners (Macro, Flash News, Endless, Campaign, House Cup, Blind Bell, Coach) with `.play-banner` (`order: 3`) below `.play-ribbon` (`order: 1`) and `.play-callout` (`order: 2`).
- **Fixed 5 Missing CSS Utilities (`tailwind-static.css`):** Added `bg-[#C59B43]/85`, `border-[#F3D582]/70`, `hover:bg-[#E2C070]`, `p-0`, and `sm:p-4` (verified 0 missing static/dynamic CSS classes across the entire build).
- **Closed `NIFTY 50` (`isIndex`) Gaps (`engine.js`, `ui.js`, `meta.js`):** Prevented stock-only trumps/AI filters from targeting NIFTY, removed Director/Chairman shortcuts for NIFTY in Trade Slip & What-If preview, included NIFTY holdings in the Lobby Saved Match Banner Net Worth, and labeled NIFTY cleanly in Portfolio, Mastery, and Career Records.
- **Fixed PWA Update Reload Race (`meta.js`):** `PWAManager.applyUpdate()` now saves any live match, posts `SKIP_WAITING`, and waits for `controllerchange` (with a `1200ms` fallback reload).
- **Fixed Desktop `Escape` Pause Leak (`ui.js`):** Restores `Playback.paused` cleanly when dismissing the Match Menu or Forfeit confirmation via `Escape`.
