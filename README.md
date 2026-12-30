# Dalal Street — Tabletop Edition (v5.9r PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What's Fixed in v5.9r (Smooth 60fps In-Place Net-Worth Race Replay)
- **Zero Full-Page Refreshes:** Replaced the `setInterval` + `UI.render()` loop (which rebuilt the whole Endgame screen every tick, flashed `animate-fade-in`, and reset scroll position) with in-place DOM updates (`UI.updateRaceDOM()`) inside `#race-replay-card`.
- **Smooth 60fps Bar-Chart Race & Sliding Overtakes:** Uses `requestAnimationFrame` interpolation (~`2.1s` per period at `1×`, with an eased glide + settle beat at every period milestone) and GPU-accelerated `transform: translateY(...)` rank transitions so players physically slide past each other on overtakes while net worths tick up live.
- **Speed Controls, Period Stepping & Deltas:** Added **`0.5×` / `1×` / `2×`** speed pills, **`◀` / `▶`** period step buttons, fine-grained real-time scrubbing without destroying the slider under your finger, and live per-period **`+₹ / −₹`** gain/loss pills.
