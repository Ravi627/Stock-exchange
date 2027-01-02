# Dalal Street — Tabletop Edition (v5.11a PWA)

Offline-ready, installable Progressive Web App inspired by the classic Indian Dalal Street stock market board game.

## What's New in v5.11a (5×5 Zero-Overlap Wild Card Overhaul — 25 Wilds + 7 Classics = 32 Cards)
- **Retired 4 Redundant Wild Cards (Auto-Migrated):** Removed `Delisting Squeeze`, `Dividend Payout`, `IPO Allotment`, and `Merger Swap` (auto-migrating any saved preferences via `sanitizeWildIds()`).
- **Added 11 Unique New Wild Cards Across 5 Clean Categories (5 Cards per Category):**
  - **⚔️ Sabotage & Raids (5):** `Hostile Block Deal`, `IT / ED Raid`, `Promoter Freeze`, **`🚨 SEBI ASM Lock`** (blocks buys on 1 stock), **`🧲 Pledge Invocation`** (forces ₹1L debt call or ₹40K penalty).
  - **🛡️ Defense & Veto (5):** `SEBI Circuit Breaker`, `Stop-Loss Order`, `Proxy Vote`, **`🧪 Poison Pill`** (2-rnd counter-trap that reflects hostile cards), **`🏛️ Golden Share`** (+1 Showdown veto tier & hostile block immunity).
  - **⚡ Execution & Tempo (5):** `Double Action`, `Dark Pool Trade`, `Tender Buyback`, **`🪞 Copycat Order`** (mirrors last tape trade at original price, bypassing Slippage), **`🏷️ OFS Floor Discount`** (buy 25K @ −15% when Bank holds ≥40% float).
  - **📊 Corporate & Market (5):** `Stock Split (2:1)`, `QIP / Anchor Buy`, `Short Sell Ticket`, **`📐 Reverse Split (1:2)`** (halves shares & doubles price, stripping rivals of boardroom seats), **`🔄 Sector Rotation`** (−₹10 top stock → +₹10 lowest peer in same sector).
  - **🕵️ Intel & Mind Games (5):** `Insider Peek`, `Rumor Mill`, **`📢 Whistleblower Leak`** (exposes rival's biggest card + rumor to the Floor Tape), **`🎭 Fake Order Bluff`** (ghost 30K tape order), **`🔁 Grey Market Snipe`** (peek 3 spare-deck cards & swap 1).
- **Categorized Wild Deck Picker & 32-Card Rulebook (`ui.js`, `meta.js`):** Grouped both the **⚡ Edit Wild Deck** modal and **📖 Rulebook → 🃏 32 Cards** tab into 5 color-coded categories, added **⚖️ Balanced** & **🕵️ Mind Games** presets, and upgraded **🎲 Random** to draft 1 card per category first.
