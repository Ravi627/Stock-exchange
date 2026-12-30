# Dalal Street — Tabletop Edition (v5.9f PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What's Fixed in v5.9f
- **Eliminated Android Missing-Glyph `[X]` Box:** Replaced Unicode `⏻` with a crisp inline SVG power icon across the Exit Screen, Lobby header, Settings, and Match Menu.
- **Hard-Hidden `#exit-screen`:** Added `hidden style="display:none"` directly in `index.html` and explicit show/hide toggling in `exitApp()` / `freshRelaunch()` so the Session Ended curtain can never leak onto the Lobby even during partial deploys or slow CSS loads.
- **Fixed Android `Lock Landscape` Toggle:** Enters fullscreen mode (`requestFullscreen()`) before calling `screen.orientation.lock('landscape')` (required by Chrome Android) and cleanly unlocks/exits fullscreen when toggled off.
- **Hardened Mobile Video Splash + Replay Button:** Added `🎬 Replay Intro` inside `⚙️ Settings` (runs inside a user tap so sound + haptics play reliably) and tightened video frame reveal (`onplaying` + `ontimeupdate`) so the video never stays stuck invisible.
