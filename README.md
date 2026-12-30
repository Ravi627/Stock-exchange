# Dalal Street — Tabletop Edition (v5.9i PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What's Fixed in v5.9i (Zero-Scroll Phone Landscape + Smooth 0.5× Slow-Mo Splash + Orientation Reliability)
- **Zero-Scroll Landscape Lobby (`Floor`, `Rules`, `Stocks`, `Settings`):** On phone landscape (`max-height: 560px`), the Lobby converts into a full 2-column dashboard (Title, Level Shield, Hub, and Play Dock on the left; 3-Tab `Floor` / `Rules` / `Stocks` pane on the right with a **3-column stock grid**), and **⚙️ Settings** becomes a compact **2-column modal**—zero vertical scrolling across the whole lobby.
- **Zero-Scroll Landscape Play Screen & Compact Cards:** Collapsed the top header into a **single slim row**, tightened player mats & callout banner, and sized **playing cards (`94px → 66px`)**, **banknotes (`64px → 48px`)**, and **share certs** specifically for short phone landscape screens so the hand row never triggers vertical scroll.
- **Fixed Orientation Lock Race + Tilt Refresh:** Added a `220ms` fullscreen settle delay (with 1 automatic retry) before `screen.orientation.lock('landscape')`, synced `landscapeLocked` via `fullscreenchange` & `screen.orientation` events, and added an `orientationchange` layout nudge.
- **Smooth `0.5×` Slow-Motion Splash Hold (No Frozen Audio!):** Replaced `vid.pause()` with pitch-preserved `playbackRate = 0.5` across `2.55s → 3.38s` so embers, golden lens flare, and bell ring-out stay smoothly alive for ~1.66s instead of freezing or cutting audio dead.
- **3-Way `Launch Intro Mode` (`Auto 0.5×` / `Tap Start` / `Off`):** Added a watermark-free **`▶ TAP TO ENTER`** mode (using `assets/splash-poster.jpg`) for guaranteed unmuted audio + haptics on your very first genuine tap.
