# Dalal Street — Tabletop Edition (v5.10a PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What's Fixed in v5.10a (Simple/Complex Mode + Zero-Clutter Portrait, Landscape & Desktop/Tablet UI)
- **Simple vs. Complex Switch (`meta.js`, `ui.js`, `engine.js`):** Added a 1-tap **🎯 Simple / 🔥 Complex** toggle in `⚙️ Settings` (and quick pill in the Lobby header). **Simple** delivers pure classic tabletop gameplay without Personas, Ascension, Secret Mandates, Market Cycles, Slippage, Contagion, or 2% STT; **Complex** unlocks every `v5.10` mechanic while preserving your saved preferences across toggles.
- **Zero-Clutter Play Screen (`ui.js`, `styles.css`):** Replaced all 7 stacked full-width banners with **one single slim 28px `.play-intel-strip` chip bar** (`🌊 Cycle · 📰 Macro · 🎯 Mandate · 🔥 A4 · 📣 Flash`) that opens the **📡 Floor Intel Modal** on tap — giving the hexagon board 100% of its height back in Portrait, Phone Landscape, and Desktop/Tablet.
- **Zero-Scroll Lobby Across All 3 Viewports (`ui.js`, `styles.css`):** Collapsed Persona & Ascension into a 1-line button opening **`Persona & Ascension Modal`**, trimmed the Rules tab to **3 One-Tap Presets + 6 Core Toggles + Pop-Up Advanced Volatility Modal**, switched `.setup-sticky-dock` to non-overlapping normal flow, and upgraded **Tablet & Desktop (`>=820px`)** to a full 2-column Lobby dashboard.
- **Tabbed Endgame & 2-Column Desktop Dashboard (`ui.js`, `styles.css`):** Replaced the long Endgame scroll wall with a compact Winner Header, **3 clean tabs** (`Scorecard` · `Replay & Chronicle` · `Standings`) on mobile, a **2-column Endgame Dashboard** on Tablet/Desktop (`>=820px`), and a pinned bottom Rematch bar.
