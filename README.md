# Dalal Street — Tabletop Edition (v5.9j PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What Changed in v5.9j (Tap-to-Enter Poster as the Sole Launch Flow)
- **Single Unified Launch Flow:** Removed the 3-way `Launch Intro Mode` picker from `⚙️ Settings` and removed the muted fallback `Tap for sound` pill. Every fresh launch opens directly onto the watermark-free **`▶ TAP TO ENTER`** clash poster so a single genuine tap starts the `4s` intro video with full audio and haptics from frame 1.
- **Frame-0 Poster Ready:** Made `#splash-tap-gate` visible by default in `index.html` (auto-hidden only on `PWAManager.applyUpdate()` reloads via `ds_skip_splash_once`), raised poster vibrancy (`opacity: 0.94`), added a subtle brass CTA pulse (respects Reduced Motion), and positioned the CTA pill cleanly in landscape (`max-height: 560px`) so it doesn't crowd the title.
- **Direct Playback From User Taps:** `▶ TAP TO ENTER`, **🎬 Replay Intro**, and **▶ Fresh Launch (Play Intro)** launch the unmuted `0.5×` slow-mo clash-hold intro directly without prompting twice.
- **Keyboard Support on Desktop:** Pressing `Space` or `Enter` on the Tap-to-Enter screen launches the intro cleanly.
