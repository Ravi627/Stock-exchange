# Dalal Street — Tabletop Edition (v5.9l PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What's Fixed in v5.9l (Replaced Visible Black Circle Mask with Live Canvas Inpainting)
- **Removed `.splash-wm-mask` Black Circle Completely:** The old `#000000` radial mask worked only on pure black frames of the 4s clip — on the 6s clip it punched a visible black hole over bright smoke, golden shockwaves (`3.0s`), red/green sparks (`3.5s–4.0s`), and green glow (`5.75s`).
- **Frame-Locked Live Inpainting (`<canvas id="splash-canvas">`):** Replaces the black circle with an exact `52×52` onion-peel + 18-pass Gauss-Seidel harmonic inpaint strictly over the `1,102` pixels of the 4-pointed star (`x=1134..1186, y=574..626`), using zero-allocation typed arrays via `requestVideoFrameCallback` (with `requestAnimationFrame` fallback). Audio stays 100% native `1.0×` through `<video>` with the `4.90s → 5.50s` smooth cosine fade-out.
