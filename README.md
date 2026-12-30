# Dalal Street — Tabletop Edition (v5.9h PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What's Fixed in v5.9h (Reliable Cold-Start Splash + Dramatic Clash Pause)
- **Fixed Cold-Start Intro Not Playing on Mobile:**
  - **Decoupled from Reduced Motion:** Previously `Reduced Motion (Battery Saver)` silently skipped the cold-start intro while *Fresh Launch* bypassed it. Added a dedicated **`🎬 Launch Intro Video`** toggle in `⚙️ Settings` (default **ON**).
  - **Fixed Autoplay Abort Race:** On cold starts without a user gesture, `<video>` now stays cleanly **muted** instead of flipping `muted = false` mid-load (which triggered `NotAllowedError` / `AbortError` on Android Chrome). Added a non-skipping **`🔇 Tap for sound`** pill in the bottom-right corner while muted; *Fresh Launch* and *Replay Intro* play with audio immediately.
  - **Immediate Cache Warming & `ignoreSearch`:** Warmed `dalal-street-media-v1` immediately on boot and added `{ ignoreSearch: true }` matching in `sw.js`.
- **1.2s Dramatic Clash & Title Hold:** Using a 60Hz `requestAnimationFrame` watcher, the splash pauses cleanly at **`3.05s`** (sharpest bull-and-bear clash + crisp `DALAL STREET / TABLETOP EDITION` lockup right before the `3.42s` zoom dive) for **1.2 seconds** with a subtle breathing zoom pulse (`1.0 → 1.045`), then automatically resumes into the zoom-in and cross-fades smoothly into the Lobby at **`3.68s`**.
