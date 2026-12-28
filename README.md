# Stock Exchange — Tabletop Edition (v5.5 PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian **Zephyr Stock Exchange** board game.

## Files Included
- `index.html` — App shell with PWA manifest & iOS/Android icons
- `styles.css` — 3 table felt themes (*Heritage Emerald*, *Royal Burgundy Club*, *Midnight Dalal Dark AMOLED*) & animations
- `engine.js` — Serializable `GameEngine`, seeded Daily Market Mulberry32 PRNG, `AIController`, `SoundFX`, `Haptics`, and `Playback`
- `meta.js` — `StorageManager` (Auto-Save, Hall of Fame, Record Book, Trader Profile, Daily Market history), `AchievementEngine`, `QuipEngine`, `ShareCardBuilder`, `PWAManager`
- `ui.js` — Zero-scroll Precision Trade Slip, Resume Recap modal, Match Menu & Forfeit, Hall of Fame, Misclick Guard, Casual 1-Step Undo, and Dalal Street Gazette scorecard
- `manifest.json` & `sw.js` — Offline cache-first Service Worker & install metadata
- `icons/` — Vector SVG + `192x192`, `512x512`, and `maskable-512` PNG icons

## Deploy to GitHub Pages (2 Minutes)
1. Upload all files inside this folder to your repository root (or `/docs` folder).
2. In GitHub repo **Settings → Pages**, select **Deploy from a branch** (`main` → `/root`).
3. Open your `https://<username>.github.io/<repo>/` URL on Android Chrome or Desktop Edge/Chrome and tap **📲 Install App**.
4. On iOS Safari, tap **Share → Add to Home Screen** (or tap the in-app **📲 Install** guide).

## Updating Later
When pushing future changes (e.g., v6 Online Multiplayer), bump `CACHE_NAME` and `RUNTIME_CACHE` in `sw.js` (for example `stock-exchange-v5.5.1`) so installed phones automatically pick up the new version.
