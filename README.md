# Dalal Street — Tabletop Edition (v5.9c PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What's New in v5.9c (Official Rebrand + 4s Video Launch Splash)
- **Official Rebrand → Dalal Street:** Updated title, `manifest.json`, Lobby header, share scorecards, Gazette PNG, and invite/challenge messages while preserving 100% of existing `localStorage` Career XP, Badges, Records, Mastery, and House Presets.
- **4-Second Bull vs. Bear Video Launch Splash (`assets/splash.mp4`):**
  - **Seamless Watermark Mask:** Pixel-calibrated feathered radial `#000000` mask locked to the exact `16:9` video stage hides the bottom-right sparkle across both Portrait and Landscape screens without re-encoding or losing audio.
  - **Smart Unmuted-First Audio:** Attempts playback with full AAC audio first, falling back cleanly to muted autoplay whenever mobile browser policies block unmuted cold starts.
  - **Once Per Session · No Tap-to-Skip:** Plays the full 4-second sequence once per app session (frame-0 skip on same-session reloads, instant skip under Reduced Motion) with a smooth `360ms` zoom-out cross-fade into the Lobby and an end-of-splash haptic pulse (when browser-permitted).
  - **Range-Request-Safe Offline Caching (`sw.js`):** Serves cached `splash.mp4` with HTTP `206 Partial Content` slices so offline video playback works smoothly on both Android Chrome and iOS Safari.
- **Also fixed:** Updated stale "24 Indian stocks" strings in Guided Tour & Invite copy to **30 Indian stocks**.
