# Stock Exchange — Tabletop Edition (v5.6c PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian **Zephyr Stock Exchange** board game.

## What's New in v5.6c (Bridge Mode & Cross-Platform Haptics)
- **Bridge Mode (`sw.js` `v5.6.2` + `version.json`):** The URL acts as a first-time installer/bridge. After install, every launch opens instantly from local cache (zero gameplay network requests) and performs a single ~60-byte `version.json` check on launch to detect new deploys immediately.
- **Version-Stamped Assets (`?v=5.6.2`) + `_headers`:** Eliminates stale Cloudflare edge caching on JS/CSS updates.
- **Manual 🔄 Check Update Button:** Available in both the Setup Lobby and Match Menu.
- **3-Layer Cross-Platform Haptics:**
  1. Stronger native Android vibration (`30ms` tap, `45ms` trade, punchier Chairman/Veto/Bankruptcy bursts).
  2. Dual iOS Taptic Engine fallback (hidden `switch` trigger for iOS 17.4–26.4 + transparent direct-tap native `switch` overlay on key non-scrolling action buttons for iOS 26.5+).
  3. Universal tactile micro-physics (crisp press bounce + screen micro-shake on Bankruptcy, Margin Calls, Vetoes, and Errors).
- **Match Menu Diagnostic (`📳 Test Haptics`):** Reports live browser vibration support and return status.

## Deploy to Cloudflare Pages
1. Unzip `stock-exchange-v5.6c-pwa.zip` and replace all files in your GitHub repository root (keep `_headers`, `version.json`, and `icons/` in root).
2. Wait ~30 seconds for Cloudflare Pages to finish deploying.
