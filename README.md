# Dalal Street — Tabletop Edition (v5.9g PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What's Fixed in v5.9g (Mobile Exit, Fresh Start & Splash Reliability)
- **Identical Session-Ended Screen on Mobile & Desktop:** Removed the automatic `120ms` `window.close()` timer in `exitApp()` so pressing **Exit** on mobile shows the exact **Session Ended** card (*"Your match & career progress are safely saved. You can close or swipe away this window from Recents now."*), with **▶ Fresh Launch (Play Intro)**, **↩ Resume Saved Match** (when a save exists), and an optional **✕ Close Window** button. *(No web app can programmatically remove itself from Android Recents.)*
- **No More Forced "Previously on Dalal Street…" Popup on Open:** Fresh launches now open cleanly onto the **Lobby** instead of hijacking straight into the Recap card. Saved matches stay in the gold **`SAVED MATCH READY · ▶ RESUME`** banner at the top.
- **Hardened Mobile Video Splash:** Added `autoplay muted playsinline` on `<video>`, guarded `currentTime = 0` behind `readyState >= 1`, warmed `dalal-street-media-v1` at `500ms` instead of `4500ms`, kept `src` attached across dismissals, extended buffering timeout (`7.5s`), added a `pageshow` (`event.persisted`) bfcache replay hook, and clearly labeled **Reduced Motion (Skips Auto-Intro)** in Settings.
