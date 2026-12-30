# Dalal Street — Tabletop Edition (v5.9d PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What's New in v5.9d
- **Always-On Fresh-Start Video Splash:** Replaced the `sessionStorage` cold-launch gate (which Android Chrome WebAPKs can retain across swipe-away/Close All) with a strict one-shot update-reload flag (`ds_skip_splash_once`). Every fresh start now plays the 4-second Bull vs. Bear intro (with masked watermark & unmuted-first audio), skipping only during *Apply Update* reloads or Reduced Motion.
- **Persistent Media Cache (`dalal-street-media-v1`):** Keeps `assets/splash.mp4` cached across future app version updates so phones don't re-download the video every patch.
- **True Zero-Scroll `⚙️ Rules` Tab + Pop-Up House Presets:** Tightened the 2×5 switch grid, compressed Volatility into a single row, and moved **⭐ House Presets** into its own pop-up modal (`renderHousePresetsModal()`) so saving up to 12 presets adds **zero** height to the Rules tab (and House Presets now save/restore all `v5.9` toggles too).
- **⏻ Force-Exit Button (End Session & Close App):** Available in the Lobby header, `⚙️ Settings`, and `☰ Match Menu`. Auto-saves any live match, clears `sessionStorage`, releases Wake Lock, attempts `window.close()`, and displays a clean **Session Ended** curtain with a **▶ Fresh Launch (Play Intro)** button if the browser/OS blocks programmatic closing.
