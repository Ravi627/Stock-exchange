# Dalal Street — Tabletop Edition (v5.9k PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What Changed in v5.9k (Minimal Tap-to-Enter Icon + 6s Native 1.0× Intro)
- **Minimal Tap-to-Enter Screen:** Replaced the video freeze-frame poster with the **Dalal Street app icon** (`icons/icon-512.png`) and a single **`TAP TO ENTER`** button on pure `#000000` — removed `"Full Audio & Haptics"`, extra labels, and `assets/splash-poster.jpg`.
- **6-Second Intro Video at Pure `1.0×` Speed (Option A):** Switched `assets/splash.mp4` to the 6-second clash animation (`Bull_and_bear_collision_animation_66125752.mp4`, ~4.48 MB) and removed all `0.5×` `playbackRate` switching so audio plays natively without pitch-stretching hiccups.
- **Smooth Audio & Visual Fade-Out (`4.90s → 5.50s`):** Holds cleanly through the natural gong decay while **`DALAL STREET / TABLETOP EDITION`** stays razor sharp, then smoothly cosine-ramps `vid.volume` from `0.85 → 0` over `600ms` in sync with a subtle CSS zoom-in (`scale: 1 → 1.07`) and opacity fade into the Lobby right before the `5.83s` hard black cut.
- **Auto-Refreshes Old Cached 4s Video:** `warmSplashCache()` detects the old `3,645,413`-byte 4s file in `dalal-street-media-v1` and replaces it automatically with the new 6s file while online.
