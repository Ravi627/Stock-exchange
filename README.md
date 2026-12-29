# Stock Exchange — Tabletop Edition (v5.6d PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian **Zephyr Stock Exchange** board game.

## What's Fixed in v5.6d (Cloudflare Reload Fix + On-Page Install Button)
- **Fixed Reload “Site Not Reachable” Bug on Cloudflare Pages:** Cloudflare Pages Pretty URLs returns a `308` redirect for `/index.html`, which Chrome rejects when served from a Service Worker cache during navigation. `sw.js` (`v5.6.3`) now caches the canonical root `'./'`, strips any `redirected` flag via `cleanResponse()`, and `manifest.json` uses `"start_url": "./"` and `"id": "./"`.
- **Reliable PWA Installability + Always-Visible On-Page Install Button:** Added a dismissible **📲 Install Stock Exchange App** banner directly on the Setup Lobby (plus the top-bar Install chip). Triggers Chrome's native 1-tap install dialog immediately when available, or opens a tailored 3-step guide for Chrome, Samsung Internet, or iOS Safari.
