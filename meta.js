/**************************************************************************
 * DALAL STREET — TABLETOP EDITION (v5.11a PWA)
 * meta.js — Themes, StorageManager (Auto-Save, Hall of Fame, Records,
 *           Profile, Daily Market), Achievements, AI Quips,
 *           ShareCardBuilder & PWAManager
 **************************************************************************/

// ========================================================================
// 1. TABLE FELT THEMES
// ========================================================================
const THEMES = {
  emerald: {
    id: 'emerald', name: 'Heritage Emerald', short: 'Emerald',
    swatch: '#12372A', accent: '#C59B43', themeColor: '#261912', unlockRank: 1
  },
  burgundy: {
    id: 'burgundy', name: 'Royal Burgundy Club', short: 'Burgundy',
    swatch: '#471423', accent: '#D4AF5A', themeColor: '#220F11', unlockRank: 1
  },
  amoled: {
    id: 'amoled', name: 'Midnight Dalal Dark', short: 'AMOLED',
    swatch: '#000000', accent: '#F3D582', themeColor: '#05070A', unlockRank: 1
  },
  navy: {
    id: 'navy', name: 'Royal Navy Exchange', short: 'Navy',
    swatch: '#163661', accent: '#D4AF5A', themeColor: '#0B192C', unlockRank: 3
  },
  sepia: {
    id: 'sepia', name: 'Vintage Sepia Ledger', short: 'Sepia',
    swatch: '#543D28', accent: '#C9963B', themeColor: '#21150C', unlockRank: 6
  },
  goldblack: {
    id: 'goldblack', name: 'Gold Bullion Black', short: 'Bullion',
    swatch: '#292112', accent: '#FFE28A', themeColor: '#0F0C07', unlockRank: 9
  }
};

// ========================================================================
// 1B. v5.8 BROKER CAREER RANKS (10 TIERS), 8-STAGE CAMPAIGN & BOUNTIES
// ========================================================================
const CAREER_RANKS = [
  { rank: 1,  xp: 0,     icon: '🪪', title: 'Sub-Broker',          unlockTheme: null,        unlockLabel: null },
  { rank: 2,  xp: 450,   icon: '📋', title: 'Floor Clerk',         unlockTheme: null,        unlockLabel: '🎭 +6 VIP Avatars' },
  { rank: 3,  xp: 1200,  icon: '🔔', title: 'Ring Trader',         unlockTheme: 'navy',      unlockLabel: '🎨 Royal Navy + 🏛️ Promoter' },
  { rank: 4,  xp: 2300,  icon: '📊', title: 'Jobber',              unlockTheme: null,        unlockLabel: '⚡ 7th Wild Card Slot' },
  { rank: 5,  xp: 3800,  icon: '⚡', title: 'Arbitrageur',         unlockTheme: null,        unlockLabel: '💰 ₹25L / ₹50L Cash' },
  { rank: 6,  xp: 5800,  icon: '🏦', title: 'Market Maker',        unlockTheme: 'sepia',     unlockLabel: '🎨 Sepia + 🐻 Bear Cartel' },
  { rank: 7,  xp: 8500,  icon: '💼', title: 'Block Dealer',        unlockTheme: null,        unlockLabel: '🎚️ Volatility Slider' },
  { rank: 8,  xp: 12000, icon: '🦈', title: 'Syndicate Boss',      unlockTheme: null,        unlockLabel: '🤖 Manual Bot Picker' },
  { rank: 9,  xp: 16500, icon: '👑', title: 'Dalal St. Legend',    unlockTheme: 'goldblack', unlockLabel: '🎨 Gold Felt + ⚡ Arbitrageur' },
  { rank: 10, xp: 22000, icon: '🏛️', title: 'Dalal Street Mogul',  unlockTheme: null,        unlockLabel: '👑 Golden Mogul Seal' },
  { rank: 11, xp: 28500, icon: '⚖️', title: 'Exchange Governor',   unlockTheme: null,        unlockLabel: '🔥 Governor Seal' },
  { rank: 12, xp: 36000, icon: '👁️', title: 'Market Architect',    unlockTheme: null,        unlockLabel: '👁️ Tape Reader Persona' },
  { rank: 13, xp: 44500, icon: '🥇', title: 'Bullion Sovereign',   unlockTheme: null,        unlockLabel: '🥇 Sovereign Crest' },
  { rank: 14, xp: 54000, icon: '🌋', title: 'Bourse Titan',        unlockTheme: null,        unlockLabel: '🌋 Titan Crest' },
  { rank: 15, xp: 65000, icon: '🌟', title: 'Immortal Operator',   unlockTheme: null,        unlockLabel: '🌟 Prestige Unlocked' }
];

const CAMPAIGN_STAGES = [
  {
    id: 1, icon: '🏛️', title: 'Dalal Street Debut', boss: 'Floor Warmup', xpReward: 150,
    summary: '6 Classic Stocks · 4P · Casual AI · 6 Rnds · ₹5L',
    config: {
      mode: 'ai', playerCount: 4, difficulty: 'casual', totalPeriods: 6, turnsPerRound: 3,
      startingCash: 500000, poolMode: 'classic', activeCompanyIds: [...COMPANY_PRESETS.classic6],
      wildPackEnabled: false, enabledWilds: [], goldEnabled: false, macroEnabled: false, marginEnabled: false,
      volatilityMult: 1.0, bearTilt: false, bullTilt: false, endlessMode: false
    }
  },
  {
    id: 2, icon: '📰', title: 'Ring Road Rally', boss: 'Macro Waves', xpReward: 200,
    summary: 'Balanced 8 · 5P · Dalal St. Pro · 8 Rnds · Macro ON',
    config: {
      mode: 'ai', playerCount: 5, difficulty: 'pro', totalPeriods: 8, turnsPerRound: 3,
      startingCash: 500000, poolMode: 'deep', activeCompanyIds: [...COMPANY_PRESETS.balanced8],
      wildPackEnabled: true, enabledWilds: [...WILD_DECK_PRESETS.classic6.ids], goldEnabled: false, macroEnabled: true, marginEnabled: false,
      volatilityMult: 1.0, bearTilt: false, bullTilt: false, endlessMode: false
    }
  },
  {
    id: 3, icon: '🥇', title: 'Safe-Haven Hedge', boss: 'Bullion & Macro', xpReward: 250,
    summary: 'Balanced 8 · 5P · Dalal St. Pro · 8 Rnds · Gold + Macro',
    config: {
      mode: 'ai', playerCount: 5, difficulty: 'pro', totalPeriods: 8, turnsPerRound: 3,
      startingCash: 500000, poolMode: 'deep', activeCompanyIds: [...COMPANY_PRESETS.balanced8],
      wildPackEnabled: true, enabledWilds: [...WILD_DECK_PRESETS.tactical6.ids], goldEnabled: true, macroEnabled: true, marginEnabled: false,
      volatilityMult: 1.0, bearTilt: false, bullTilt: false, endlessMode: false
    }
  },
  {
    id: 4, icon: '🪙', title: 'Penny Stock Hustle', boss: '₹1L Micro-Cap Climb', xpReward: 300,
    summary: 'Penny 8 · 6P · Dalal St. Pro · 10 Rnds · ₹1L + Margin',
    config: {
      mode: 'ai', playerCount: 6, difficulty: 'pro', totalPeriods: 10, turnsPerRound: 3,
      startingCash: 100000, poolMode: 'deep', activeCompanyIds: [...COMPANY_PRESETS.penny8],
      wildPackEnabled: true, enabledWilds: [...WILD_DECK_PRESETS.classic6.ids], goldEnabled: false, macroEnabled: false, marginEnabled: true,
      volatilityMult: 1.0, bearTilt: false, bullTilt: false, endlessMode: false
    }
  },
  {
    id: 5, icon: '⚡', title: 'Wild Card Warfare', boss: 'Big Bull Chaos', xpReward: 375,
    summary: 'Tech & Digital 8 · 6P · Big Bull 🔥 · 8 Rnds · Chaos 6',
    config: {
      mode: 'ai', playerCount: 6, difficulty: 'bigbull', totalPeriods: 8, turnsPerRound: 3,
      startingCash: 500000, poolMode: 'deep', activeCompanyIds: [...COMPANY_PRESETS.tech8],
      wildPackEnabled: true, enabledWilds: [...WILD_DECK_PRESETS.chaos6.ids], goldEnabled: false, macroEnabled: true, marginEnabled: false,
      volatilityMult: 1.25, bearTilt: false, bullTilt: false, endlessMode: false
    }
  },
  {
    id: 6, icon: '📉', title: '2008 Bear Survival', boss: 'Market Meltdown', xpReward: 450,
    summary: 'Balanced 8 · 6P · Big Bull 🔥 · Bear Deck · Gold+Macro+Margin',
    config: {
      mode: 'ai', playerCount: 6, difficulty: 'bigbull', totalPeriods: 8, turnsPerRound: 3,
      startingCash: 500000, poolMode: 'deep', activeCompanyIds: [...COMPANY_PRESETS.balanced8],
      wildPackEnabled: true, enabledWilds: [...WILD_DECK_PRESETS.tactical6.ids], goldEnabled: true, macroEnabled: true, marginEnabled: true,
      volatilityMult: 1.0, bearTilt: true, bullTilt: false, endlessMode: false
    }
  },
  {
    id: 7, icon: '🦈', title: 'Syndicate Takeover', boss: 'Syndicate Boardroom', xpReward: 550,
    summary: 'Banking & Infra 8 · 6P · 🦈 Syndicate · 10 Rnds · ₹3L',
    config: {
      mode: 'ai', playerCount: 6, difficulty: 'syndicate', totalPeriods: 10, turnsPerRound: 3,
      startingCash: 300000, poolMode: 'deep', activeCompanyIds: [...COMPANY_PRESETS.bankInfra8],
      wildPackEnabled: true, enabledWilds: [...WILD_DECK_PRESETS.boardroom6.ids], goldEnabled: false, macroEnabled: true, marginEnabled: true,
      volatilityMult: 1.0, bearTilt: false, bullTilt: false, endlessMode: false
    }
  },
  {
    id: 8, icon: '👁️', title: 'The Operator’s Gauntlet', boss: 'Dalal God Final Boss', xpReward: 750,
    summary: 'Balanced 8 · 6P · 👁️ Dalal God · 10 Rnds · ₹1L · Full Expansions',
    config: {
      mode: 'ai', playerCount: 6, difficulty: 'dalalgod', totalPeriods: 10, turnsPerRound: 3,
      startingCash: 100000, poolMode: 'deep', activeCompanyIds: [...COMPANY_PRESETS.balanced8],
      wildPackEnabled: true, enabledWilds: [...WILD_DECK_PRESETS.chaos6.ids], goldEnabled: true, macroEnabled: true, marginEnabled: true,
      volatilityMult: 1.25, bearTilt: false, bullTilt: false, endlessMode: false
    }
  }
];

const BOUNTY_DEFS = [
  {
    id: 'DIAMOND_HANDS', icon: '💎', title: 'Diamond Hands', xp: 120,
    desc: 'Finish a match without selling any shares.',
    check: (s, won, human) => !(s.matchMetrics?.humanSoldAnyShares)
  },
  {
    id: 'SMALL_CAP_HUSTLER', icon: '🚀', title: 'Small-Cap Hustler', xp: 150,
    desc: 'Win a match holding only Small-Cap stocks at Endgame.',
    check: (s, won, human) => {
      if (!won) return false;
      const held = s.activeCompanyIds.filter(cid => (human.positions[cid]?.shares || 0) > 0);
      return held.length > 0 && held.every(cid => s.companies[cid].tier === 'small');
    }
  },
  {
    id: 'SPLIT_MASTER', icon: '✂️', title: 'Split Master', xp: 140,
    desc: 'Trigger a 2:1 Stock Split and finish #1.',
    check: (s, won) => won && !!(s.matchMetrics?.humanTriggeredSplit)
  },
  {
    id: 'BOARDROOM_BOSS', icon: '👑', title: 'Boardroom Boss', xp: 130,
    desc: 'Hold 2 or more Chairman seats simultaneously.',
    check: (s) => (s.matchMetrics?.maxSimultaneousChairmanships || 0) >= 2
  },
  {
    id: 'CASH_CUSHION', icon: '💵', title: 'Cash Cushion', xp: 110,
    desc: 'Win a match with ₹3,00,000+ cash on hand.',
    check: (s, won, human) => won && human.cash >= 300000
  },
  {
    id: 'BULLION_BARON', icon: '🥇', title: 'Bullion Baron', xp: 130,
    desc: 'Finish a match holding ₹2,00,000+ in Gold Bullion.',
    check: (s, won, human) => {
      if (!s.config.goldEnabled || !s.companies.GOLD) return false;
      return (human.positions.GOLD?.shares || 0) * s.companies.GOLD.price >= 200000;
    }
  },
  {
    id: 'VETO_SNIPER', icon: '⚖️', title: 'Veto Sniper', xp: 120,
    desc: 'Execute at least 1 Showdown Veto and win.',
    check: (s, won) => won && (s.matchMetrics?.humanVetoesCount || 0) >= 1
  },
  {
    id: 'HIGH_ROLLER', icon: '🏛️', title: 'High Roller', xp: 140,
    desc: 'Cross ₹25,00,000 Net Worth in a single match.',
    check: (s, won, human, nw) => nw >= 2500000
  },
  {
    id: 'COMEBACK_KID', icon: '🔥', title: 'Comeback Kid', xp: 150,
    desc: 'Win a match after dipping below your starting cash.',
    check: (s, won) => won && !!(s.matchMetrics?.dippedBelowStart)
  },
  {
    id: 'BIG_BULL_HUNTER', icon: '🐂', title: 'Big Bull Hunter', xp: 160,
    desc: 'Win a Solo match on Big Bull difficulty or higher.',
    check: (s, won) => won && s.config.mode === 'ai' && (DIFFICULTY_META[s.config.difficulty]?.rank || 1) >= 3
  }
];
const BOUNTY_MAP = Object.fromEntries(BOUNTY_DEFS.map(b => [b.id, b]));

const ThemeManager = {
  current: 'emerald',
  apply(themeId) {
    const t = THEMES[themeId] || THEMES.emerald;
    this.current = t.id;
    document.documentElement.setAttribute('data-theme', t.id);
    const meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', t.themeColor);
  }
};

const CARD_RULEBOOK_META = {
  // 7 Classic Base Trumps
  RIGHTS_ISSUE:       { timing: 'Any Turn',      tip: 'Check Rival Holdings first — only pop when you own the biggest stack!' },
  SHARE_SUSPENDED:    { timing: 'Turn 2–3',      tip: 'Freeze a stock when your hand holds heavy Bear cards on your biggest holding.' },
  LOAN_MATURED:       { timing: 'Turn 1',        tip: 'Play on Turn 1 so you can deploy the extra ₹1L immediately into a surging stock.' },
  CURRENCY_PLUS:      { timing: 'Cash-Heavy',    tip: 'Play BEFORE buying shares — it pays +10% of your current liquid cash pile.' },
  CURRENCY_MINUS:     { timing: 'Turn 3',        tip: 'Target whoever is hoarding cash for a late-turn Chairman snipe (watch for Poison Pill!).' },
  DEBENTURE:          { timing: 'Vault (Any)',   tip: 'Vault early when playing risky ₹20–₹30 Small-Caps to insure against ₹0 bankruptcy.' },
  OPTION_CONTRACT:    { timing: 'Vault (3 Rnd)', tip: 'Lock a cheap stock today to buy 25K later, OR lock a peak price to sell ALL if it crashes.' },

  // ⚔️ Sabotage & Raids (5)
  HOSTILE_BLOCK:      { timing: 'Turn 2–3',      tip: 'Steals up to 20K directly from the Chairman even if the Bank share pool is empty.' },
  IT_RAID:            { timing: 'Mid–Late Game', tip: 'Save for later rounds when #1 has a huge Net Worth — 5% tax hits hardest near the finish.' },
  PROMOTER_FREEZE:    { timing: 'Turn 2',        tip: 'Freeze a cash-rich rival right before Turn 3 so they can’t spend their stack or dump losers.' },
  SEBI_ASM_LOCK:      { timing: 'Turn 1–2',      tip: 'Lock a hot stock right after you buy in — blocks rivals from buying VP/Director/Chairman seats!' },
  PLEDGE_INVOCATION:  { timing: 'Any Turn',      tip: 'Crush leveraged rivals by forcing ₹1L instant Margin debt repayment (or ₹40K collateral penalty).' },

  // 🛡️ Defense & Veto (5)
  CIRCUIT_BREAKER:    { timing: 'Turn 2–3',      tip: 'Use defensively to survive a −₹40 crash, or offensively to cap a rival’s +₹45 rally.' },
  STOP_LOSS:          { timing: 'Vault (3 Rnd)', tip: 'Put on your biggest volatile stock — if it drops ₹15+, you auto-exit at Opening Price!' },
  PROXY_VOTE:         { timing: 'Turn 1–3',      tip: 'Cheap way to cancel a −₹25 card at Showdown without spending lakhs on a boardroom seat.' },
  POISON_PILL:        { timing: 'Vault (2 Rnd)', tip: 'Vault when leading #1 — bounces the next Freeze, Hostile Block, Pledge, or −10% back onto them!' },
  GOLDEN_SHARE:       { timing: 'Turn 2–3',      tip: 'Turn a Director seat into full Chairman veto power for 1 period while blocking hostile share steals.' },

  // ⚡ Execution & Tempo (5)
  DOUBLE_ACTION:      { timing: 'Any Turn',      tip: 'Sell a dying stock and immediately buy a surging stock in one turn before rivals react.' },
  DARK_POOL:          { timing: 'Turn 1–2',      tip: 'Hide a massive 25K buy or dump from the Floor Tape so AI bots and rivals can’t copy you.' },
  TENDER_BUYBACK:     { timing: 'Turn 2–3',      tip: 'Exit up to 20K shares at +25% premium right before a Bear Showdown wipes out the stock.' },
  COPYCAT_ORDER:      { timing: 'After Rival',   tip: 'Shadow a big rival buy at their exact execution price — skips any Intraday Slippage that followed!' },
  OFS_DISCOUNT:       { timing: 'Early–Mid',     tip: 'Target high-price stocks with ≥40% Bank float left to grab 25K shares at a flat −15% discount.' },

  // 📊 Corporate & Market (5)
  STOCK_SPLIT:        { timing: 'Any Turn',      tip: 'Doubles everyone’s shares — instant shortcut to jump from Director to Chairman!' },
  QIP_ANCHOR:         { timing: 'After Buying',  tip: 'Buy first, then pop QIP to instantly raise the stock +₹10 and starve rivals of Bank shares.' },
  SHORT_SELL:         { timing: 'Turn 2–3',      tip: 'Best paired with Bear cards in your hand — auto-settles at Showdown for huge cash swings.' },
  REVERSE_SPLIT:      { timing: 'Turn 2–3',      tip: 'Halves everyone’s share counts & doubles price — instantly strips rivals of VP/Dir/Chair seats!' },
  SECTOR_ROTATION:    { timing: 'Any Turn',      tip: 'Own the cheap stock in a 2-stock sector? Pop Rotation to pull ₹10 from the rival leader onto yours!' },

  // 🕵️ Intel & Mind Games (5)
  INSIDER_PEEK:       { timing: 'Turn 1–2',      tip: 'Peek the leader’s hand early (and verify a Hot Rumor!) so you can trade ahead of their bombs.' },
  RUMOR_MILL:         { timing: 'Turn 1–2',      tip: 'Play when your hand is full of Bear cards to swap them directly onto the Net Worth leader.' },
  WHISTLEBLOWER_LEAK: { timing: 'Turn 1–2',      tip: 'Expose the #1 rival’s biggest secret card to the entire Floor Tape so everyone trades against them.' },
  FAKE_ORDER_BLUFF:   { timing: 'Turn 1–2',      tip: 'Print a ghost 30K BUY on a stock you hold Bear cards for — bait bots into buying into your crash!' },
  GREY_MARKET_SNIPE:  { timing: 'Turn 1',        tip: 'Dump a useless Bear card and snipe a hidden Bull or Trump card straight from the spare deck.' }
};

// ========================================================================
// 2. DALAL STREET ACHIEVEMENTS / BADGES
// ========================================================================
const ACHIEVEMENT_CATEGORIES = [
  { id: 'all',       label: 'All (36)' },
  { id: 'wealth',    label: '💰 Wealth' },
  { id: 'boardroom', label: '👑 Boardroom' },
  { id: 'risk',      label: '🔥 Risk' },
  { id: 'wilds',     label: '⚡ Wilds & Scale' },
  { id: 'career',    label: '🏆 Mastery' }
];

const ACHIEVEMENT_DEFS = [
  // --- WEALTH & EMPIRE (6) ---
  { id: 'CROREPATI_CLUB',   cat: 'wealth',    icon: '💰', title: 'Crorepati Club',    desc: 'Cross ₹1.00 Cr Net Worth on the trading floor.' },
  { id: 'MULTI_CROREPATI',  cat: 'wealth',    icon: '🏛️', title: 'Multi-Crorepati',   desc: 'Cross ₹2.50 Cr Net Worth in a single match.' },
  { id: 'TEN_BAGGER',       cat: 'wealth',    icon: '🚀', title: '10-Bagger',         desc: 'Hit +900% or higher return on a single stock.' },
  { id: 'PENNY_TO_PALACE',  cat: 'wealth',    icon: '🪙', title: 'Penny to Palace',   desc: 'Win a match starting with only ₹1,00,000 cash.' },
  { id: 'DEBT_FREE_TYCOON', cat: 'wealth',    icon: '🧾', title: 'Debt-Free Tycoon',  desc: 'Win a Margin-ON match without borrowing a single Rupee.' },
  { id: 'CASH_IS_KING',     cat: 'wealth',    icon: '💵', title: 'Cash is King',      desc: 'Finish #1 holding 40%+ of your final Net Worth in cash.' },

  // --- BOARDROOM WARFARE (6) ---
  { id: 'HOSTILE_TAKEOVER', cat: 'boardroom', icon: '⚔️', title: 'Hostile Takeover',  desc: 'Seize a Chairman seat directly from a rival trader.' },
  { id: 'VETO_ASSASSIN',    cat: 'boardroom', icon: '⚖️', title: 'Veto Assassin',     desc: 'Use your Director or Chairman seat to veto a Showdown card.' },
  { id: 'MONOPOLY',         cat: 'boardroom', icon: '👑', title: 'Monopoly',          desc: 'Hold 3 or more Chairman seats simultaneously.' },
  { id: 'BOARDROOM_SWEEP',  cat: 'boardroom', icon: '🏢', title: 'Boardroom Sweep',   desc: 'Hold Chairman in 5+ different companies in one match.' },
  { id: 'GAVEL_GOD',        cat: 'boardroom', icon: '🔨', title: 'Gavel God',         desc: 'Execute 5 or more Showdown vetoes in a single match.' },
  { id: 'TAX_COLLECTOR',    cat: 'boardroom', icon: '💸', title: 'Tax Collector',     desc: 'Drain ₹2,00,000+ from rivals via Currency -10% in 1 match.' },

  // --- RISK & SURVIVAL (6) ---
  { id: 'PHOENIX',          cat: 'risk',      icon: '🔥', title: 'Phoenix',           desc: 'Claim a Debenture after bankruptcy, or win after dipping below starting cash.' },
  { id: 'THE_BIG_SHORT',    cat: 'risk',      icon: '📉', title: 'The Big Short',     desc: 'Bank ₹1,00,000+ profit from a single Short Sell Ticket.' },
  { id: 'CRASH_SURVIVOR',   cat: 'risk',      icon: '🛡️', title: 'Crash Survivor',    desc: 'Win the 2008 Crash Survival scenario.' },
  { id: 'GOLD_BUG',         cat: 'risk',      icon: '🥇', title: 'Gold Bug',          desc: 'Make ₹5,00,000+ profit from Gold Bullion in a single match.' },
  { id: 'MARGIN_MASTER',    cat: 'risk',      icon: '🏦', title: 'Margin Master',     desc: 'Borrow ₹2L+ on Margin and finish #1 with zero Margin Calls.' },
  { id: 'ZERO_TO_HERO',     cat: 'risk',      icon: '⚡', title: 'Zero to Hero',      desc: 'Win a match after sitting in last place in Period 5 or later.' },

  // --- WILDS & SCALE (8 NEW in v5.8c) ---
  { id: 'MARATHON_RUNNER',  cat: 'wilds',     icon: '🏃', title: 'Marathon Runner',   desc: 'Win an extended match of 15 or more rounds.' },
  { id: 'WHALE_FLOOR',      cat: 'wilds',     icon: '🐳', title: 'Whale Floor',       desc: 'Win a high-roller match starting with ₹25L or ₹50L cash.' },
  { id: 'ENDLESS_SURVIVOR', cat: 'wilds',     icon: '♾️', title: 'Endless Survivor',  desc: 'Survive to Period 15 or higher in Endless Mode.' },
  { id: 'ENDLESS_LEGEND',   cat: 'wilds',     icon: '👑', title: 'Endless Legend',    desc: 'Cross the ₹5.00 Cr target to win Endless Mode.' },
  { id: 'FLASH_TRADER',     cat: 'wilds',     icon: '⚡', title: 'Flash Trader',      desc: 'Play Double Action (Flash Order) and win the match.' },
  { id: 'GHOST_OPERATOR',   cat: 'wilds',     icon: '🕵️', title: 'Ghost Operator',    desc: 'Execute a stealth Dark Pool Trade and win the match.' },
  { id: 'STOP_LOSS_SAVIOR', cat: 'wilds',     icon: '🛡️', title: 'Stop-Loss Savior',  desc: 'Have a vaulted Stop-Loss Order auto-save your stack.' },
  { id: 'RAID_SURVIVOR',    cat: 'wilds',     icon: '💸', title: 'Raid Survivor',     desc: 'Get hit by an IT / ED Raid and still finish #1.' },

  // --- CAREER MASTERY (10 = 6 + 4 NEW in v5.8c) ---
  { id: 'BIG_BULL',         cat: 'career',    icon: '🐂', title: 'Big Bull Slayer',   desc: 'Win a complete Solo match on Big Bull difficulty or higher.' },
  { id: 'SYNDICATE_SLAYER', cat: 'career',    icon: '🦈', title: 'Syndicate Slayer',  desc: 'Win a complete Solo match on Syndicate difficulty or higher.' },
  { id: 'OPERATOR_SLAYER',  cat: 'career',    icon: '👁️', title: 'Operator Slayer',   desc: 'Defeat Dalal God (The Operator) in a complete Solo match.' },
  { id: 'HAT_TRICK',        cat: 'career',    icon: '🎯', title: 'Hat-Trick',         desc: 'Achieve a 3-game Solo win streak.' },
  { id: 'UNSTOPPABLE',      cat: 'career',    icon: '🌋', title: 'Unstoppable',       desc: 'Achieve a 5-game Solo win streak.' },
  { id: 'DALAL_VETERAN',    cat: 'career',    icon: '🎖️', title: 'Dalal St. Veteran', desc: 'Complete 25 matches across your career.' },
  { id: 'FIRST_BLOOD',      cat: 'career',    icon: '⚔️', title: 'First Blood',       desc: 'Clear Stage 1 of the Dalal Street Campaign.' },
  { id: 'HALFWAY_MOGUL',    cat: 'career',    icon: '🏅', title: 'Halfway Mogul',     desc: 'Clear 4 stages of the Dalal Street Campaign.' },
  { id: 'CAMPAIGN_CONQUEROR',cat:'career',    icon: '🏆', title: 'Campaign Conqueror',desc: 'Clear all 8 stages of the Dalal Street Campaign.' },
  { id: 'BOUNTY_HUNTER',    cat: 'career',    icon: '🎯', title: 'Bounty Hunter',     desc: 'Complete 10 Match Bounties across your career.' }
];

const ACHIEVEMENT_MAP = Object.fromEntries(ACHIEVEMENT_DEFS.map(a => [a.id, a]));

// ========================================================================
// 3. CONTEXTUAL AI QUIPS (SHORT 1-LINE SPEECH BUBBLES)
// ========================================================================
const QuipEngine = {
  pack: 'classic', // 'classic' | 'hinglish' | 'off'
  lines: {
    currency_minus: [
      'Oi! Hands off my cash stack — payback next round!',
      '10% gone?! Bold move, let’s see how your stocks hold up.',
      'Taxed on the floor! I’m remembering that one.',
      'Enjoy the petty cash hit — I’ll take your Chairman seat instead.'
    ],
    lost_chairman: [
      'Enjoy the corner office while it lasts…',
      'Boardroom coup?! That chair is coming right back to me.',
      'You outbid me by a lot? Clever… very clever.',
      'Keep the gavel warm — next period I’m loading up!'
    ],
    veto: [
      'Boardroom says NO. Motion denied!',
      'Not on my watch — that card goes straight to the shredder.',
      'Power of the gavel! Try crashing my stock next round.',
      'Vetoed! That’s why you pay for 100K shares.'
    ],
    hostile_block: [
      'Hostile block deal?! Call my broker immediately!',
      'Forced off my own shares? Brutal Dalal Street play!',
      'You raided my stack — gloves are officially off!'
    ],
    bankruptcy: [
      'Total wipeout! Glad I wasn’t holding that bag!',
      'Zero rupees! Dalal Street shows no mercy today.',
      'That ticker just went off a cliff!'
    ],
    big_round: [
      'Dalal Street bows to the Big Bull!',
      'Printing Lakhs while everyone else is guessing!',
      'Did you see that settlement? Pure textbook tape-reading.'
    ],
    margin_call: [
      'Margin call?! The Bank just liquidated their stack!',
      'Too much leverage on Dalal Street — ouch!',
      'Never bet borrowed Lakhs against a bear wave!'
    ]
  },

  hinglishLines: {
    currency_minus: [
      'Arre 10% udda diya?! Next round hisaab barabar hoga bhai!',
      'Cash pe attack? Risk hai toh ishq hai, dekh lena!',
      'Chillar le gaya tu — main tera Chairman seat uthaunga!',
      'Rokda kam kiya, par game abhi baaki hai boss!'
    ],
    lost_chairman: [
      'Chairman ki kursi itni sasti nahi milti — wapas lunga!',
      'Boardroom mein entry maari hai? Dekhte hain kitni der tikte ho!',
      'Bade operator ban rahe ho? Agle round mein game paltega!',
      'Kursi garam rakhna bhai, aa raha hoon main!'
    ],
    veto: [
      'VETO! Chairman bolta hai toh market sunta hai!',
      'Ye card gaya kachre mein — operator game chalu!',
      'Aise kaise girne doon apna stock? Motion rejected bhai!',
      '100K shares ka power dekha? Seedha Veto!'
    ],
    hostile_block: [
      'Hostile Block Deal?! Seedha mere shares pe daaka daal diya!',
      'Broker ko phone laga — yeh toh khullam-khulla takeover hai!',
      'Aisa mat kar yaar, ab toh personal ho gaya!'
    ],
    bankruptcy: [
      'Paisa double scheme fail — seedha ZERO ho gaya bhai!',
      'Khatam, tata, bye-bye! Stock doob gaya!',
      'Acha hua maine pehle hi bech diya — full wipeout!'
    ],
    big_round: [
      'Risk hai toh ishq hai — Lakhs chhap gaye bhai!',
      'Lala, Dalal Street ka asli Big Bull kaun hai dikh gaya!',
      'Upper circuit pe upper circuit — full paisa vasool!'
    ],
    margin_call: [
      'Udhaar ka paisa bhaari pad gaya — Margin Call lag gaya!',
      'Bank wale ghar aa gaye recovery karne — ouch!',
      'Leverage mein khelna har kisi ke bas ki baat nahi boss!'
    ]
  },

  lastShownAt: 0,
  dismissTimer: null,

  pick(category, seedOffset = 0) {
    if (this.pack === 'off') return '';
    const bank = this.pack === 'hinglish' ? this.hinglishLines : this.lines;
    const arr = bank[category] || this.lines[category];
    if (!arr || arr.length === 0) return '';
    const idx = Math.abs(Math.floor((Date.now() / 137 + seedOffset) % arr.length));
    return arr[idx];
  },

  show(player, category, customText = null) {
    if (!player || this.pack === 'off') return;
    const now = Date.now();
    if (now - this.lastShownAt < 900 && category !== 'veto') return;
    this.lastShownAt = now;

    const text = customText || this.pick(category, player.idx);
    if (!text) return;

    const layer = document.getElementById('quip-layer');
    if (!layer) return;

    if (this.dismissTimer) clearTimeout(this.dismissTimer);
    layer.innerHTML = `
      <div class="relative left-1/2 animate-quip pointer-events-none">
        <div class="mx-auto max-w-[355px] rounded-2xl bg-[#FAF6EC] text-[#1C1917] border-2 border-[#C59B43] shadow-2xl px-3 py-2 flex items-center gap-2">
          <span class="text-lg shrink-0">${player.icon}</span>
          <div class="min-w-0 leading-snug">
            <div class="text-[9px] uppercase tracking-wider font-extrabold text-[#9A6E1C]">${player.name} · ${player.aiTag}</div>
            <div class="text-[11px] font-bold text-[#1C1917]">“${text}”</div>
          </div>
        </div>
      </div>
    `;
    this.dismissTimer = setTimeout(() => {
      if (layer) layer.innerHTML = '';
    }, 3450);
  }
};

// ========================================================================
// 4. StorageManager — AUTO-SAVE, HALL OF FAME, RECORDS, PROFILE & DAILY
// ========================================================================
const StorageManager = {
  SAVE_KEY:         'se_v55_active_save',
  STATS_KEY:        'se_v55_career_stats',
  SETTINGS_KEY:     'se_v55_settings',
  HOF_KEY:          'se_v55_hall_of_fame',
  RECORDS_KEY:      'se_v55_records',
  ACHIEVEMENTS_KEY: 'se_v55_achievements',
  DAILY_KEY:        'se_v55_daily_results',
  PRESETS_KEY:      'se_v56_house_presets',
  PROGRESSION_KEY:  'se_v58_progression',
  SETUP_PREFS_KEY:  'se_v58b_setup_prefs',
  AI_PROFILE_KEY:   'se_v58c_ai_profile',
  MASTERY_KEY:      'se_v58c_mastery',
  HOUSE_CUP_KEY:    'se_v58c_house_cup',

  // --- Settings (Theme, Haptics, Sound, Custom Player Names & Avatars) ---
  loadSettings() {
    const defaultNames = ['You', 'Player 2', 'Player 3', 'Player 4', 'Player 5', 'Player 6', 'Player 7', 'Player 8'];
    const defaultAvatars = ['🎩', '🦁', '🚀', '💎', '👑', '🦊', '⚡', '🎯'];
    const defaults = { theme: 'emerald', haptics: true, sound: true, soundPack: 'classic', quipPack: 'classic', wakeLock: true, textSize: 'md', reducedMotion: false, wedgeMarkers: true, experienceMode: 'complex', playerNames: defaultNames, playerAvatars: defaultAvatars };
    try {
      const raw = localStorage.getItem(this.SETTINGS_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      const names = Array.isArray(parsed.playerNames)
        ? defaultNames.map((d, i) => (typeof parsed.playerNames[i] === 'string' && parsed.playerNames[i].trim() ? parsed.playerNames[i] : d))
        : defaultNames;
      const avatars = Array.isArray(parsed.playerAvatars)
        ? defaultAvatars.map((d, i) => (typeof parsed.playerAvatars[i] === 'string' && parsed.playerAvatars[i].trim() ? parsed.playerAvatars[i] : d))
        : defaultAvatars;
      return { ...defaults, ...parsed, playerNames: names, playerAvatars: avatars };
    } catch (e) {
      return defaults;
    }
  },

  saveSettings(partial) {
    const merged = { ...this.loadSettings(), ...partial };
    try { localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(merged)); } catch (e) {}
    return merged;
  },

  // --- Active Match Auto-Save (Backward Compatible with Batch 1) ---
  saveActive(meta = {}) {
    if (!engine.state) return false;
    try {
      const safePhase = meta.phase || (UI.phase === 'showdown' ? 'showdown' : UI.phase === 'gazette' ? 'gazette' : 'trading');
      const envelope = {
        version: '5.11a',
        savedAt: Date.now(),
        screen: 'play',
        phase: safePhase,
        speed: UI.speed,
        callout: UI.callout,
        gazette: safePhase === 'gazette' ? UI.gazette : null,
        engineState: JSON.parse(engine.serialize())
      };
      localStorage.setItem(this.SAVE_KEY, JSON.stringify(envelope));
      return true;
    } catch (e) {
      console.warn('Auto-save failed:', e);
      return false;
    }
  },

  loadActive() {
    try {
      const raw = localStorage.getItem(this.SAVE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return this.validateEnvelope(parsed) ? parsed : null;
    } catch (e) {
      return null;
    }
  },

  clearActive() {
    try { localStorage.removeItem(this.SAVE_KEY); } catch (e) {}
  },

  validateEnvelope(obj) {
    if (!obj || typeof obj !== 'object') return false;
    const st = obj.engineState || obj;
    if (!st || !Array.isArray(st.activeCompanyIds) || !st.companies || !Array.isArray(st.players)) return false;
    if (st.activeCompanyIds.length !== 6 && st.activeCompanyIds.length !== 8) return false;
    if (st.players.length < 2 || st.players.length > 8) return false;
    if (!st.config || typeof st.period !== 'number') return false;
    return true;
  },

  normalizeImport(parsed) {
    if (!this.validateEnvelope(parsed)) return null;
    if (parsed.engineState) return parsed;
    return {
      version: '5.5',
      savedAt: Date.now(),
      screen: 'play',
      phase: parsed.turn > 3 ? 'showdown' : 'trading',
      speed: 1,
      callout: { text: `Imported Period ${parsed.period} save.`, tone: 'brass' },
      gazette: null,
      engineState: parsed
    };
  },

  exportActiveJSON() {
    this.saveActive();
    const raw = localStorage.getItem(this.SAVE_KEY);
    if (!raw) return false;
    const s = engine.state;
    const fname = `stock_exchange_P${s.period}_T${Math.min(s.turn, 3)}.json`;
    const blob = new Blob([raw], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return fname;
  },

  // --- v5.8b: Setup Toggle & Match Preferences Retention ---
  loadSetupPrefs() {
    try {
      const raw = localStorage.getItem(this.SETUP_PREFS_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  },

  saveSetupPrefs(setupObj) {
    if (!setupObj) return;
    try {
      const snap = {
        mode: setupObj.mode,
        scenarioId: setupObj.scenarioId,
        playerCount: setupObj.playerCount,
        difficulty: setupObj.difficulty,
        totalPeriods: setupObj.totalPeriods,
        turnsPerRound: setupObj.turnsPerRound,
        startingCash: setupObj.startingCash,
        poolMode: setupObj.poolMode,
        preset: setupObj.preset,
        selectedCompanies: [...(setupObj.selectedCompanies || [])],
        wildPackEnabled: !!setupObj.wildPackEnabled,
        enabledWilds: [...(setupObj.enabledWilds || [])],
        goldEnabled: !!setupObj.goldEnabled,
        niftyEnabled: !!setupObj.niftyEnabled,
        sectorSynergyEnabled: setupObj.sectorSynergyEnabled !== false,
        chairmanPowerEnabled: setupObj.chairmanPowerEnabled !== false,
        macroEnabled: !!setupObj.macroEnabled,
        marginEnabled: !!setupObj.marginEnabled,
        coachEnabled: !!setupObj.coachEnabled,
        endlessMode: !!setupObj.endlessMode,
        flashNewsEnabled: !!setupObj.flashNewsEnabled,
        blindClosingBell: !!setupObj.blindClosingBell,
        volatilityMult: setupObj.volatilityMult || 1.0,
        seatBots: [...(setupObj.seatBots || [])],
        bearTilt: !!setupObj.bearTilt,
        bullTilt: !!setupObj.bullTilt,
        seatTypes: [...(setupObj.seatTypes || [])],
        seatDiffs: [...(setupObj.seatDiffs || [])]
      };
      localStorage.setItem(this.SETUP_PREFS_KEY, JSON.stringify(snap));
    } catch (e) {}
  },

  // --- Career Stats & Personal Trader Profile ---
  loadStats() {
    const defaults = {
      gamesPlayed: 0,
      wins: 0,
      forfeits: 0,
      currentStreak: 0,
      bestStreak: 0,
      bestNetWorth: 0,
      lastPlayedAt: null,
      stockPnL: {},     // { [companyId]: cumulative ₹ PnL }
      rivalLosses: {},  // { [aiName]: count of matches finished ahead of you }
      rivalH2H: {}      // { [aiName]: { wins: 0, losses: 0 } }
    };
    try {
      const raw = localStorage.getItem(this.STATS_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      const rLosses = parsed.rivalLosses || {};
      const rH2H = parsed.rivalH2H ? { ...parsed.rivalH2H } : {};
      Object.entries(rLosses).forEach(([name, cnt]) => {
        if (!rH2H[name]) rH2H[name] = { wins: 0, losses: cnt };
      });
      return {
        ...defaults,
        ...parsed,
        stockPnL: parsed.stockPnL || {},
        rivalLosses: rLosses,
        rivalH2H: rH2H
      };
    } catch (e) {
      return defaults;
    }
  },

  recordMatchOutcome({ outcome, netWorth = 0, stockPnLMap = {}, beatingRivals = [], beatenRivals = [], isSolo = true }) {
    const stats = this.loadStats();
    stats.gamesPlayed += 1;
    stats.lastPlayedAt = Date.now();
    if (outcome === 'win') {
      stats.wins += 1;
      if (isSolo) {
        stats.currentStreak += 1;
        if (stats.currentStreak > stats.bestStreak) stats.bestStreak = stats.currentStreak;
      }
    } else if (outcome === 'forfeit') {
      stats.forfeits += 1;
      if (isSolo) stats.currentStreak = 0;
    } else {
      if (isSolo) stats.currentStreak = 0;
    }
    if (netWorth > stats.bestNetWorth) stats.bestNetWorth = netWorth;

    Object.entries(stockPnLMap || {}).forEach(([cid, pnl]) => {
      stats.stockPnL[cid] = (stats.stockPnL[cid] || 0) + Math.round(pnl);
    });
    (beatingRivals || []).forEach(rName => {
      stats.rivalLosses[rName] = (stats.rivalLosses[rName] || 0) + 1;
      if (!stats.rivalH2H[rName]) stats.rivalH2H[rName] = { wins: 0, losses: 0 };
      stats.rivalH2H[rName].losses += 1;
    });
    (beatenRivals || []).forEach(rName => {
      if (!stats.rivalH2H[rName]) stats.rivalH2H[rName] = { wins: 0, losses: 0 };
      stats.rivalH2H[rName].wins += 1;
    });

    try { localStorage.setItem(this.STATS_KEY, JSON.stringify(stats)); } catch (e) {}

    // Also update longest win streak in Record Book
    const recs = this.loadRecords();
    if (stats.bestStreak > (recs.longestWinStreak.value || 0)) {
      recs.longestWinStreak = { value: stats.bestStreak, date: Date.now() };
      this.saveRecords(recs);
    }
    return stats;
  },

  getProfileHighlights() {
    const stats = this.loadStats();
    const winRate = stats.gamesPlayed > 0 ? Math.round((stats.wins / stats.gamesPlayed) * 100) : 0;

    const stockEntries = Object.entries(stats.stockPnL || {});
    let luckiestStock = null;
    let nemesisStock = null;
    if (stockEntries.length > 0) {
      const sorted = [...stockEntries].sort((a, b) => b[1] - a[1]);
      const labelOf = id => (id === 'GOLD' ? 'Gold Bullion' : id === 'NIFTY' ? 'NIFTY 50' : (COMPANY_MAP[id]?.name || id));
      if (sorted[0][1] > 0) luckiestStock = { id: sorted[0][0], name: labelOf(sorted[0][0]), pnl: sorted[0][1] };
      const worst = sorted[sorted.length - 1];
      if (worst[1] < 0) nemesisStock = { id: worst[0], name: labelOf(worst[0]), pnl: worst[1] };
    }

    const rivalEntries = Object.entries(stats.rivalLosses || {}).sort((a, b) => b[1] - a[1]);
    let nemesisRival = null;
    if (rivalEntries.length > 0 && rivalEntries[0][1] > 0) {
      const rProf = AI_PROFILES.find(a => a.name === rivalEntries[0][0]);
      nemesisRival = { name: rivalEntries[0][0], icon: rProf?.icon || '🤖', losses: rivalEntries[0][1] };
    }

    const rivalH2HList = AI_PROFILES.map(ap => {
      const rec = stats.rivalH2H[ap.name] || { wins: 0, losses: 0 };
      const total = rec.wins + rec.losses;
      return {
        name: ap.name,
        icon: ap.icon,
        tag: ap.tag,
        wins: rec.wins,
        losses: rec.losses,
        total,
        winPct: total > 0 ? Math.round((rec.wins / total) * 100) : null
      };
    });

    return { stats, winRate, luckiestStock, nemesisStock, nemesisRival, rivalH2HList };
  },

  // --- Hall of Fame Leaderboard (Filterable Top 10) ---
  loadHallOfFame() {
    try {
      const raw = localStorage.getItem(this.HOF_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  },

  addHallOfFameEntry(entry) {
    const list = this.loadHallOfFame();
    list.push({
      id: `hof_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      date: Date.now(),
      ...entry
    });
    // Sort highest Net Worth first, keep top 80 across all filter buckets
    list.sort((a, b) => (b.netWorth - a.netWorth) || (b.roiPct - a.roiPct));
    const trimmed = list.slice(0, 80);
    try { localStorage.setItem(this.HOF_KEY, JSON.stringify(trimmed)); } catch (e) {}
    return trimmed;
  },

  getFilteredLeaderboard(filters = {}) {
    const { difficulty = 'all', boardSize = 'all', rounds = 'all', wilds = 'all' } = filters;
    return this.loadHallOfFame()
      .filter(e => {
        if (difficulty !== 'all' && e.difficulty !== difficulty) return false;
        if (boardSize !== 'all' && Number(e.boardSize) !== Number(boardSize)) return false;
        if (rounds !== 'all' && Number(e.rounds) !== Number(rounds)) return false;
        if (wilds !== 'all') {
          const want = wilds === 'on';
          if (Boolean(e.wilds) !== want) return false;
        }
        return true;
      })
      .sort((a, b) => (b.netWorth - a.netWorth) || (b.roiPct - a.roiPct))
      .slice(0, 10);
  },

  // --- Single-Game Record Book ---
  loadRecords() {
    const defaults = {
      biggestWindfall:    { value: 0, period: null, date: null },
      bestMultiBagger:    { value: 0, companyName: '', date: null },
      mostChairmanSeats:  { value: 0, date: null },
      longestWinStreak:   { value: 0, date: null },
      highestNetWorth:    { value: 0, roiPct: 0, difficulty: '', date: null },
      highestRoi:         { value: 0, netWorth: 0, difficulty: '', date: null },
      mostVetoesInMatch:  { value: 0, date: null },
      biggestShortProfit: { value: 0, date: null },
      biggestGoldProfit:  { value: 0, date: null },
      fastestCrorepati:   { period: null, date: null },
      biggestComeback:    { fromRank: 0, playerCount: 0, date: null },
      highestBlitzScore:  { value: 0, roiPct: 0, date: null }
    };
    try {
      const raw = localStorage.getItem(this.RECORDS_KEY);
      return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
    } catch (e) {
      return defaults;
    }
  },

  saveRecords(recs) {
    try { localStorage.setItem(this.RECORDS_KEY, JSON.stringify(recs)); } catch (e) {}
  },

  updateRecordsFromMatch(state, netWorth, roiPct, won = false) {
    const recs = this.loadRecords();
    const m = state.matchMetrics || {};
    const now = Date.now();
    const broken = [];

    if (m.bestRoundWindfall && m.bestRoundWindfall.gain > (recs.biggestWindfall.value || 0)) {
      recs.biggestWindfall = { value: Math.round(m.bestRoundWindfall.gain), period: m.bestRoundWindfall.period, date: now };
      broken.push('Biggest Round Windfall');
    }
    if (m.bestMultiBagger && m.bestMultiBagger.pct > (recs.bestMultiBagger.value || 0)) {
      recs.bestMultiBagger = { value: Math.round(m.bestMultiBagger.pct), companyName: m.bestMultiBagger.companyName, date: now };
      broken.push('Best Multi-Bagger %');
    }
    if ((m.maxSimultaneousChairmanships || 0) > (recs.mostChairmanSeats.value || 0)) {
      recs.mostChairmanSeats = { value: m.maxSimultaneousChairmanships, date: now };
      broken.push('Most Chairman Seats');
    }
    if (netWorth > (recs.highestNetWorth.value || 0)) {
      recs.highestNetWorth = { value: Math.round(netWorth), roiPct: Number(roiPct.toFixed(1)), difficulty: state.config.difficulty, date: now };
      broken.push('Highest Net Worth');
    }
    if (roiPct > (recs.highestRoi.value || 0)) {
      recs.highestRoi = { value: Number(roiPct.toFixed(1)), netWorth: Math.round(netWorth), difficulty: state.config.difficulty, date: now };
      broken.push('Highest Match ROI %');
    }
    const vetoes = m.humanVetoesCount || (state.stats?.vetoesUsed?.[0] || 0);
    if (vetoes > (recs.mostVetoesInMatch.value || 0)) {
      recs.mostVetoesInMatch = { value: vetoes, date: now };
      broken.push('Most Vetoes in 1 Match');
    }
    if ((m.bigShortProfit || 0) > (recs.biggestShortProfit.value || 0)) {
      recs.biggestShortProfit = { value: Math.round(m.bigShortProfit), date: now };
      broken.push('Biggest Short Profit');
    }
    const human = state.players[0];
    if (human && state.config.goldEnabled && state.companies.GOLD) {
      const pnlMap = engine.getPlayerStockPnLMap(human);
      const goldPnl = pnlMap.GOLD || 0;
      if (goldPnl > (recs.biggestGoldProfit.value || 0)) {
        recs.biggestGoldProfit = { value: Math.round(goldPnl), date: now };
        broken.push('Biggest Gold Profit');
      }
    }
    if (m.fastestCrorepatiPeriod && (!recs.fastestCrorepati.period || m.fastestCrorepatiPeriod < recs.fastestCrorepati.period)) {
      recs.fastestCrorepati = { period: m.fastestCrorepatiPeriod, date: now };
      broken.push('Fastest Crorepati');
    }
    if (won && (m.lowestMidGameRank || 1) >= 3 && m.lowestMidGameRank > (recs.biggestComeback.fromRank || 0)) {
      recs.biggestComeback = { fromRank: m.lowestMidGameRank, playerCount: state.players.length, date: now };
      broken.push('Biggest Comeback');
    }
    if ((state.config.scenarioId === 'blitz5' || state.config.totalPeriods === 5) && netWorth > (recs.highestBlitzScore.value || 0)) {
      recs.highestBlitzScore = { value: Math.round(netWorth), roiPct: Number(roiPct.toFixed(1)), date: now };
      broken.push('Highest 5-Rnd Blitz');
    }

    this.saveRecords(recs);
    return broken;
  },

  // --- Achievements ---
  loadAchievements() {
    try {
      const raw = localStorage.getItem(this.ACHIEVEMENTS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  },

  unlockAchievement(id) {
    if (!ACHIEVEMENT_MAP[id]) return false;
    const map = this.loadAchievements();
    if (map[id]) return false;
    map[id] = { unlockedAt: Date.now() };
    try { localStorage.setItem(this.ACHIEVEMENTS_KEY, JSON.stringify(map)); } catch (e) {}
    return true;
  },

  // --- Daily Market Results ---
  loadDailyResults() {
    try {
      const raw = localStorage.getItem(this.DAILY_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  },

  getDailyResult(dateKey = getLocalDateKey()) {
    return this.loadDailyResults()[dateKey] || null;
  },

  recordDailyResult(dateKey, { netWorth, roiPct, rank, won }) {
    const all = this.loadDailyResults();
    const prev = all[dateKey] || { bestNetWorth: 0, bestRoi: -999, bestRank: 99, attempts: 0, won: false };
    all[dateKey] = {
      bestNetWorth: Math.max(prev.bestNetWorth, Math.round(netWorth)),
      bestRoi: Math.max(prev.bestRoi, Number(roiPct.toFixed(1))),
      bestRank: Math.min(prev.bestRank, rank),
      attempts: prev.attempts + 1,
      won: prev.won || !!won,
      lastPlayedAt: Date.now()
    };
    try { localStorage.setItem(this.DAILY_KEY, JSON.stringify(all)); } catch (e) {}
    return all[dateKey];
  },
  // --- v5.6b: Custom House Rules Presets ---
  loadHousePresets() {
    try {
      const raw = localStorage.getItem(this.PRESETS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  },

  saveHousePreset(name, setup) {
    const clean = String(name || '').trim().slice(0, 24);
    if (!clean) return null;
    const list = this.loadHousePresets();
    const snap = {
      id: `hr_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      name: clean,
      savedAt: Date.now(),
      config: {
        mode: setup.mode,
        playerCount: setup.playerCount,
        difficulty: setup.difficulty,
        totalPeriods: setup.totalPeriods,
        turnsPerRound: setup.turnsPerRound || 3,
        startingCash: setup.startingCash,
        poolMode: setup.poolMode,
        preset: setup.preset,
        selectedCompanies: [...setup.selectedCompanies],
        wildPackEnabled: !!setup.wildPackEnabled,
        enabledWilds: [...setup.enabledWilds],
        goldEnabled: !!setup.goldEnabled,
        niftyEnabled: !!setup.niftyEnabled,
        sectorSynergyEnabled: setup.sectorSynergyEnabled !== false,
        chairmanPowerEnabled: setup.chairmanPowerEnabled !== false,
        macroEnabled: !!setup.macroEnabled,
        marginEnabled: !!setup.marginEnabled,
        coachEnabled: !!setup.coachEnabled,
        flashNewsEnabled: !!setup.flashNewsEnabled,
        blindClosingBell: !!setup.blindClosingBell,
        endlessMode: !!setup.endlessMode,
        volatilityMult: setup.volatilityMult || 1.0,
        bearTilt: !!setup.bearTilt,
        seatTypes: [...setup.seatTypes],
        seatDiffs: [...setup.seatDiffs],
        seatBots: Array.isArray(setup.seatBots) ? [...setup.seatBots] : null
      }
    };
    const filtered = list.filter(p => p.name.toLowerCase() !== clean.toLowerCase());
    filtered.unshift(snap);
    const trimmed = filtered.slice(0, 12);
    try { localStorage.setItem(this.PRESETS_KEY, JSON.stringify(trimmed)); } catch (e) {}
    return snap;
  },

  deleteHousePreset(id) {
    const list = this.loadHousePresets().filter(p => p.id !== id);
    try { localStorage.setItem(this.PRESETS_KEY, JSON.stringify(list)); } catch (e) {}
    return list;
  },

  // --- v5.8: Career XP, 10-Tier Rank, 8-Stage Campaign & Rotating Bounties ---
  loadProgression() {
    const defaultBounties = ['DIAMOND_HANDS', 'BOARDROOM_BOSS', 'CASH_CUSHION'];
    const defaults = {
      xp: 0,
      prestige: 0,
      everMaxRank: false,
      campaignCleared: [],
      activeBounties: defaultBounties,
      bountyDate: getLocalDateKey(),
      bountiesClearedToday: [],
      bountiesCompleted: 0,
      maxAscensionCleared: 0,
      endlessBestPeriod: 0,
      endlessBestNetWorth: 0
    };
    const todayKey = getLocalDateKey();
    const pickDailyBounties = () => {
      const rng = createLocalRng(`BOUNTIES-${todayKey}`);
      return seededShuffle(BOUNTY_DEFS.map(b => b.id), rng).slice(0, 3);
    };
    defaults.activeBounties = pickDailyBounties();
    try {
      const raw = localStorage.getItem(this.PROGRESSION_KEY);
      if (!raw) return defaults;
      const p = JSON.parse(raw);
      const sameDay = p.bountyDate === todayKey;
      let act = sameDay && Array.isArray(p.activeBounties) && p.activeBounties.length === 3
        ? p.activeBounties.filter(id => BOUNTY_MAP[id])
        : pickDailyBounties();
      while (act.length < 3) {
        const next = BOUNTY_DEFS.find(b => !act.includes(b.id));
        if (next) act.push(next.id); else break;
      }
      return {
        ...defaults,
        ...p,
        campaignCleared: Array.isArray(p.campaignCleared) ? p.campaignCleared : [],
        activeBounties: act,
        bountyDate: todayKey,
        bountiesClearedToday: sameDay && Array.isArray(p.bountiesClearedToday) ? p.bountiesClearedToday : [],
        maxAscensionCleared: Number(p.maxAscensionCleared) || 0
      };
    } catch (e) {
      return defaults;
    }
  },

  saveProgression(prog) {
    try { localStorage.setItem(this.PROGRESSION_KEY, JSON.stringify(prog)); } catch (e) {}
  },

  getCareerRankInfo(xp = null) {
    const totalXp = xp !== null ? xp : this.loadProgression().xp;
    let cur = CAREER_RANKS[0];
    let next = CAREER_RANKS[1] || null;
    for (let i = 0; i < CAREER_RANKS.length; i++) {
      if (totalXp >= CAREER_RANKS[i].xp) {
        cur = CAREER_RANKS[i];
        next = CAREER_RANKS[i + 1] || null;
      }
    }
    const span = next ? Math.max(1, next.xp - cur.xp) : 1;
    const pct = next ? Math.min(100, Math.round(((totalXp - cur.xp) / span) * 100)) : 100;
    return { xp: totalXp, current: cur, next, pct };
  },

  isThemeUnlocked(themeId) {
    const th = THEMES[themeId];
    if (!th) return false;
    const req = th.unlockRank || 1;
    if (req <= 1) return true;
    const prog = this.loadProgression();
    if (prog.everMaxRank || (prog.prestige || 0) > 0) return true;
    return this.getCareerRankInfo(prog.xp).current.rank >= req;
  },

  triggerPrestige() {
    const prog = this.loadProgression();
    const info = this.getCareerRankInfo(prog.xp);
    if (info.current.rank < 15) return null;
    prog.prestige = (prog.prestige || 0) + 1;
    prog.everMaxRank = true;
    prog.xp = 0;
    this.saveProgression(prog);
    return prog;
  },

  awardMatchProgression(state, { won, rank, roiPct, nw, awardsCount = 0 }) {
    const prog = this.loadProgression();
    const beforeRank = this.getCareerRankInfo(prog.xp).current.rank;
    const human = state.players[0];

    const dRank = DIFFICULTY_META[state.config.difficulty]?.rank || 2;
    const diffMult = [0.65, 0.65, 1.0, 1.25, 1.5, 1.85][dRank] || 1.0;
    const ascBonusMult = 1 + ((state.config.ascensionLevel || 0) * 0.08);
    let baseXp = 25 + (won ? 50 : rank === 2 ? 25 : 10) + Math.min(35, Math.max(0, Math.round(roiPct * 0.12))) + (awardsCount * 8);
    let earnedXp = Math.round(baseXp * diffMult * ascBonusMult);

    const clearedToday = new Set(Array.isArray(prog.bountiesClearedToday) ? prog.bountiesClearedToday : []);
    const completedBounties = [];
    const bountyEligible = (state.config.mode !== 'ai' || dRank >= 2) && rank <= 2;
    (prog.activeBounties || []).forEach(bid => {
      const def = BOUNTY_MAP[bid];
      if (def && !clearedToday.has(bid) && bountyEligible && def.check(state, won, human, nw)) {
        const dailyXp = Math.round(def.xp * 0.65);
        completedBounties.push({ ...def, xp: dailyXp });
        earnedXp += dailyXp;
        clearedToday.add(bid);
        prog.bountiesCompleted = (prog.bountiesCompleted || 0) + 1;
      }
    });
    prog.bountiesClearedToday = [...clearedToday];

    let ascensionUnlocked = null;
    const curAsc = Number(state.config.ascensionLevel) || 0;
    const compEligible = (state.config.mode === 'ai' && dRank >= 2 && (state.config.startingCash || 500000) <= 1000000);
    if (won && compEligible && curAsc >= (prog.maxAscensionCleared || 0) && curAsc < 10) {
      prog.maxAscensionCleared = curAsc + 1;
      ascensionUnlocked = prog.maxAscensionCleared;
      earnedXp += 200;
    }

    let campaignClearedStage = null;
    if (won && state.config.campaignStageId) {
      const stId = Number(state.config.campaignStageId);
      const stDef = CAMPAIGN_STAGES.find(st => st.id === stId);
      if (stDef) {
        const firstClear = !prog.campaignCleared.includes(stId);
        if (firstClear) {
          prog.campaignCleared.push(stId);
          prog.campaignCleared.sort((a, b) => a - b);
          earnedXp += stDef.xpReward;
        }
        campaignClearedStage = { ...stDef, firstClear };
      }
    }

    if (state.config.endlessMode) {
      if (state.period > (prog.endlessBestPeriod || 0)) prog.endlessBestPeriod = state.period;
      if (nw > (prog.endlessBestNetWorth || 0)) prog.endlessBestNetWorth = Math.round(nw);
    }

    prog.xp += earnedXp;
    this.saveProgression(prog);

    const afterInfo = this.getCareerRankInfo(prog.xp);
    const leveledUp = afterInfo.current.rank > beforeRank;
    const newlyUnlockedThemes = [];
    if (leveledUp) {
      CAREER_RANKS.forEach(r => {
        if (r.rank > beforeRank && r.rank <= afterInfo.current.rank && r.unlockTheme && THEMES[r.unlockTheme]) {
          newlyUnlockedThemes.push(THEMES[r.unlockTheme]);
        }
      });
    }

    return {
      earnedXp,
      totalXp: prog.xp,
      beforeRank,
      afterRank: afterInfo.current.rank,
      rankObj: afterInfo.current,
      leveledUp,
      newlyUnlockedThemes,
      completedBounties,
      campaignClearedStage,
      ascensionUnlocked
    };
  },

  // --- v5.8c/v5.9: Rank Feature Unlocks Helper (Preserved across Prestige!) ---
  getMaxWildSlots() {
    return this.isRankUnlocked(4) ? 7 : 6;
  },
  isRankUnlocked(reqRank) {
    const prog = this.loadProgression();
    if (prog.everMaxRank || (prog.prestige || 0) > 0) return true;
    return this.getCareerRankInfo(prog.xp).current.rank >= reqRank;
  },

  // --- v5.8c: Adaptive Boss AI Behavior Profile (Operator's Dossier) ---
  loadAdaptiveProfile() {
    const defaults = {
      samples: 0,
      timingScore: 0.5,      // 0 = Late T3 waiter, 1 = Early T1 deployer
      cashHoarding: 0.35,    // Avg cash ratio entering late turns
      boardroomDrive: 0.35,  // Frequency pushing 50K/100K seats
      riskAppetite: 0.35,    // Margin / volatile risk usage
      tapeHonesty: 0.65,     // 0 = Frequent bluffer, 1 = Honest Bull buyer
      tierBias: { small: 0.33, mid: 0.34, blue: 0.33 }
    };
    try {
      const raw = localStorage.getItem(this.AI_PROFILE_KEY);
      if (!raw) return defaults;
      const p = JSON.parse(raw);
      return { ...defaults, ...p, tierBias: { ...defaults.tierBias, ...(p.tierBias || {}) } };
    } catch (e) {
      return defaults;
    }
  },

  resetAdaptiveProfile() {
    try { localStorage.removeItem(this.AI_PROFILE_KEY); } catch (e) {}
  },

  updateAdaptiveProfileFromMatch(state) {
    if (!state || !state.liveBehavior || state.liveBehavior.rounds <= 0) return null;
    const lb = state.liveBehavior;
    const prof = this.loadAdaptiveProfile();
    const alpha = prof.samples === 0 ? 1.0 : 0.42; // Fast recency EMA so pivots register within 2-3 games

    const r = Math.max(1, lb.rounds);
    const mTiming = Math.min(1, lb.t1SpendSum / r);
    const mCash = Math.min(1, lb.t3CashRatioSum / r);
    const mBoard = Math.min(1, lb.chairPushCount / r);
    const mRisk = Math.min(1, (lb.marginUseRounds / r) + (state.config.volatilityMult > 1 ? 0.25 : 0));
    const mHon = lb.honestTotal >= 2 ? (lb.honestHits / lb.honestTotal) : prof.tapeHonesty;

    const blend = (oldV, newV) => Number((oldV * (1 - alpha) + newV * alpha).toFixed(3));
    prof.samples += 1;
    prof.timingScore = blend(prof.timingScore, mTiming);
    prof.cashHoarding = blend(prof.cashHoarding, mCash);
    prof.boardroomDrive = blend(prof.boardroomDrive, mBoard);
    prof.riskAppetite = blend(prof.riskAppetite, mRisk);
    prof.tapeHonesty = blend(prof.tapeHonesty, mHon);

    const tTot = (lb.tierShares.small || 0) + (lb.tierShares.mid || 0) + (lb.tierShares.blue || 0);
    if (tTot > 0) {
      prof.tierBias.small = blend(prof.tierBias.small, lb.tierShares.small / tTot);
      prof.tierBias.mid   = blend(prof.tierBias.mid,   lb.tierShares.mid   / tTot);
      prof.tierBias.blue  = blend(prof.tierBias.blue,  lb.tierShares.blue  / tTot);
    }

    try { localStorage.setItem(this.AI_PROFILE_KEY, JSON.stringify(prof)); } catch (e) {}
    return prof;
  },

  getOperatorDossierSummary() {
    const p = this.loadAdaptiveProfile();
    const favTier = Object.entries(p.tierBias).sort((a, b) => b[1] - a[1])[0]?.[0] || 'mid';
    const tierLabel = favTier === 'small' ? 'Small-Cap' : favTier === 'blue' ? 'Blue-Chip' : 'Mid-Cap';
    const tags = [];
    if (p.boardroomDrive >= 0.45) tags.push('Chairman Rusher');
    if (p.cashHoarding >= 0.42) tags.push('Cash Hoarder');
    else if (p.timingScore >= 0.55) tags.push('Turn-1 Aggressor');
    if (p.tapeHonesty >= 0.68) tags.push(`${Math.round(p.tapeHonesty * 100)}% Honest Tape`);
    else if (p.tapeHonesty <= 0.45) tags.push('Tape Bluffer');
    if (p.riskAppetite >= 0.5) tags.push('High-Leverage');
    if (tags.length === 0) tags.push('Balanced Floor Trader');
    return {
      profile: p,
      favTierLabel: tierLabel,
      headline: p.samples === 0 ? 'No scouting data yet — finish a match to build your dossier.' : `${tierLabel} Focus · ${tags.join(' · ')}`,
      shortRead: `${tags.slice(0, 2).join(' & ')} (${tierLabel})`
    };
  },

  // --- v5.8c: Card & Stock Mastery Ledger ---
  loadMastery() {
    const defaults = { stocks: {}, cards: {} };
    try {
      const raw = localStorage.getItem(this.MASTERY_KEY);
      if (!raw) return defaults;
      const p = JSON.parse(raw);
      return { stocks: p.stocks || {}, cards: p.cards || {} };
    } catch (e) {
      return defaults;
    }
  },

  recordMasteryFromMatch(state) {
    if (!state) return;
    const m = this.loadMastery();
    const human = state.players[0];
    if (human) {
      const pnlMap = engine.getPlayerStockPnLMap(human);
      Object.entries(pnlMap).forEach(([cid, pnl]) => {
        if (!m.stocks[cid]) m.stocks[cid] = { pnl: 0, chairs: 0, bankruptcies: 0, matches: 0 };
        m.stocks[cid].pnl += Math.round(pnl);
        m.stocks[cid].matches += 1;
      });
    }
    Object.entries(state.stats?.stockChairs || {}).forEach(([cid, cnt]) => {
      if (!m.stocks[cid]) m.stocks[cid] = { pnl: 0, chairs: 0, bankruptcies: 0, matches: 0 };
      m.stocks[cid].chairs += cnt;
    });
    Object.entries(state.stats?.stockBankruptcies || {}).forEach(([cid, cnt]) => {
      if (!m.stocks[cid]) m.stocks[cid] = { pnl: 0, chairs: 0, bankruptcies: 0, matches: 0 };
      m.stocks[cid].bankruptcies += cnt;
    });
    Object.entries(state.stats?.cardCounts || {}).forEach(([tid, cnt]) => {
      m.cards[tid] = (m.cards[tid] || 0) + cnt;
    });
    try { localStorage.setItem(this.MASTERY_KEY, JSON.stringify(m)); } catch (e) {}
  },

  // --- v5.8c: House Cup (3-Match Tournament) ---
  loadHouseCup() {
    try {
      const raw = localStorage.getItem(this.HOUSE_CUP_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  },
  saveHouseCup(cup) {
    try {
      if (!cup) localStorage.removeItem(this.HOUSE_CUP_KEY);
      else localStorage.setItem(this.HOUSE_CUP_KEY, JSON.stringify(cup));
    } catch (e) {}
  },
  recordHouseCupMatch(rankedPlayers) {
    const cup = this.loadHouseCup();
    if (!cup || cup.completed) return null;
    const ptsTable = [10, 6, 4, 2, 1, 1, 1, 1];
    rankedPlayers.forEach((pl, idx) => {
      const pts = ptsTable[idx] ?? 1;
      const entry = cup.standings.find(st => st.seatIdx === pl.idx);
      if (entry) {
        entry.points += pts;
        entry.totalNetWorth += Math.round(engine.getPlayerNetWorth(pl));
        entry.matchRanks.push(idx + 1);
      }
    });
    cup.matchesPlayed += 1;
    if (cup.matchesPlayed >= cup.totalMatches) cup.completed = true;
    cup.standings.sort((a, b) => (b.points - a.points) || (b.totalNetWorth - a.totalNetWorth));
    this.saveHouseCup(cup);
    return cup;
  },

  resetAllProgress() {
    try {
      [
        this.SAVE_KEY,
        this.STATS_KEY,
        this.HOF_KEY,
        this.RECORDS_KEY,
        this.ACHIEVEMENTS_KEY,
        this.DAILY_KEY,
        this.PRESETS_KEY,
        this.PROGRESSION_KEY,
        this.AI_PROFILE_KEY,
        this.MASTERY_KEY,
        this.HOUSE_CUP_KEY
      ].forEach(k => localStorage.removeItem(k));
      return true;
    } catch (e) {
      return false;
    }
  },

  // --- v5.6b: Full Career Profile Backup / Restore ---
  exportFullProfileJSON() {
    try {
      const payload = {
        type: 'SE_FULL_PROFILE_BACKUP',
        version: '5.11a',
        exportedAt: Date.now(),
        data: {
          settings: this.loadSettings(),
          stats: this.loadStats(),
          hallOfFame: this.loadHallOfFame(),
          records: this.loadRecords(),
          achievements: this.loadAchievements(),
          dailyResults: this.loadDailyResults(),
          housePresets: this.loadHousePresets(),
          progression: this.loadProgression(),
          setupPrefs: this.loadSetupPrefs(),
          aiProfile: this.loadAdaptiveProfile(),
          mastery: this.loadMastery()
        }
      };
      const fname = `stock_exchange_full_profile_${getLocalDateKey()}.json`;
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fname;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1200);
      return fname;
    } catch (e) {
      return false;
    }
  },

  isFullProfileBackup(obj) {
    return !!(obj && typeof obj === 'object' && obj.type === 'SE_FULL_PROFILE_BACKUP' && obj.data && typeof obj.data === 'object');
  },

  importFullProfile(parsed) {
    if (!this.isFullProfileBackup(parsed)) return false;
    const d = parsed.data;
    try {
      if (d.settings && typeof d.settings === 'object') localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(d.settings));
      if (d.stats && typeof d.stats === 'object') localStorage.setItem(this.STATS_KEY, JSON.stringify(d.stats));
      if (Array.isArray(d.hallOfFame)) localStorage.setItem(this.HOF_KEY, JSON.stringify(d.hallOfFame));
      if (d.records && typeof d.records === 'object') localStorage.setItem(this.RECORDS_KEY, JSON.stringify(d.records));
      if (d.achievements && typeof d.achievements === 'object') localStorage.setItem(this.ACHIEVEMENTS_KEY, JSON.stringify(d.achievements));
      if (d.dailyResults && typeof d.dailyResults === 'object') localStorage.setItem(this.DAILY_KEY, JSON.stringify(d.dailyResults));
      if (Array.isArray(d.housePresets)) localStorage.setItem(this.PRESETS_KEY, JSON.stringify(d.housePresets));
      if (d.progression && typeof d.progression === 'object') localStorage.setItem(this.PROGRESSION_KEY, JSON.stringify(d.progression));
      if (d.setupPrefs && typeof d.setupPrefs === 'object') localStorage.setItem(this.SETUP_PREFS_KEY, JSON.stringify(d.setupPrefs));
      if (d.aiProfile && typeof d.aiProfile === 'object') localStorage.setItem(this.AI_PROFILE_KEY, JSON.stringify(d.aiProfile));
      if (d.mastery && typeof d.mastery === 'object') localStorage.setItem(this.MASTERY_KEY, JSON.stringify(d.mastery));
      return true;
    } catch (e) {
      return false;
    }
  }
};

// ========================================================================
// 5. AchievementEngine — LIVE CHECKS & TOAST POPUPS
// ========================================================================
const AchievementEngine = {
  sessionUnlocked: [],

  resetSession() {
    this.sessionUnlocked = [];
  },

  trigger(id) {
    if (!StorageManager.unlockAchievement(id)) return false;
    this.sessionUnlocked.push(id);
    const def = ACHIEVEMENT_MAP[id];
    SoundFX.playAchievement();
    Haptics.achievement();
    this.showToast(def);
    return true;
  },

  checkLive(state) {
    if (!state || !state.matchMetrics) return;
    const m = state.matchMetrics;
    const human = state.players[0];
    if (!human) return;
    const nw = engine.getPlayerNetWorth(human);

    const dRank = DIFFICULTY_META[state.config.difficulty]?.rank || 2;
    const isCompetitive = (state.config.mode !== 'ai' || dRank >= 2) && (state.config.startingCash || 500000) <= 1000000;

    if (isCompetitive && (nw >= 10000000 || m.hitCrorepati)) this.trigger('CROREPATI_CLUB');
    if (isCompetitive && nw >= 25000000) this.trigger('MULTI_CROREPATI');
    if (isCompetitive && (m.bestMultiBagger?.pct || 0) >= 900) this.trigger('TEN_BAGGER');

    if (m.hostileTakeover) this.trigger('HOSTILE_TAKEOVER');
    if (m.vetoExecuted) this.trigger('VETO_ASSASSIN');
    if (isCompetitive && (m.maxSimultaneousChairmanships || 0) >= 3) this.trigger('MONOPOLY');
    if (isCompetitive && (m.chairmanCompanies?.length || 0) >= 5) this.trigger('BOARDROOM_SWEEP');
    if (isCompetitive && (m.humanVetoesCount || 0) >= 5) this.trigger('GAVEL_GOD');
    if (isCompetitive && (m.currencyMinusDrained || 0) >= 200000) this.trigger('TAX_COLLECTOR');

    if (m.claimedDebenture) this.trigger('PHOENIX');
    if (isCompetitive && (m.bigShortProfit || 0) >= 100000) this.trigger('THE_BIG_SHORT');
    if (isCompetitive && state.config.goldEnabled && state.companies.GOLD) {
      const goldPnl = engine.getPlayerStockPnLMap(human).GOLD || 0;
      if (goldPnl >= 500000) this.trigger('GOLD_BUG');
    }
    if (m.humanStopLossSaved) this.trigger('STOP_LOSS_SAVIOR');
    if (state.config.endlessMode && state.period >= 15) this.trigger('ENDLESS_SURVIVOR');
    if (state.config.endlessMode && nw >= (state.config.endlessTarget || 50000000)) this.trigger('ENDLESS_LEGEND');
  },

  checkEndgame(state, won) {
    this.checkLive(state);
    const m = state.matchMetrics || {};
    const human = state.players[0];
    const stats = StorageManager.loadStats();

    const prog = StorageManager.loadProgression();
    if (stats.gamesPlayed >= 25) this.trigger('DALAL_VETERAN');
    if (stats.bestStreak >= 3) this.trigger('HAT_TRICK');
    if (stats.bestStreak >= 5) this.trigger('UNSTOPPABLE');
    if ((prog.campaignCleared?.length || 0) >= 1) this.trigger('FIRST_BLOOD');
    if ((prog.campaignCleared?.length || 0) >= 4) this.trigger('HALFWAY_MOGUL');
    if ((prog.campaignCleared?.length || 0) >= 8) this.trigger('CAMPAIGN_CONQUEROR');
    if ((prog.bountiesCompleted || 0) >= 10) this.trigger('BOUNTY_HUNTER');

    if (won && human) {
      const nw = Math.max(1, engine.getPlayerNetWorth(human));
      if (m.dippedBelowStart) this.trigger('PHOENIX');
      if (human.startingCash <= 100000) this.trigger('PENNY_TO_PALACE');
      if (human.startingCash >= 2500000) this.trigger('WHALE_FLOOR');
      if ((state.config.totalPeriods || 0) >= 15 || (state.config.endlessMode && state.period >= 15)) this.trigger('MARATHON_RUNNER');
      if (m.humanPlayedDoubleAction) this.trigger('FLASH_TRADER');
      if (m.humanPlayedDarkPool) this.trigger('GHOST_OPERATOR');
      if (m.humanHitByRaid) this.trigger('RAID_SURVIVOR');
      if (state.config.marginEnabled && (m.humanMarginBorrowed || 0) === 0) this.trigger('DEBT_FREE_TYCOON');
      if ((human.cash / nw) >= 0.4) this.trigger('CASH_IS_KING');
      if (state.config.scenarioId === 'crash2008') this.trigger('CRASH_SURVIVOR');
      if (state.config.marginEnabled && (m.humanMarginBorrowed || 0) >= 200000 && (m.humanMarginCalls || 0) === 0) {
        this.trigger('MARGIN_MASTER');
      }
      if ((m.worstRankAfterP5 || 0) >= state.players.length && state.players.length >= 3) {
        this.trigger('ZERO_TO_HERO');
      }
      if (state.config.mode === 'ai') {
        const dRank = (DIFFICULTY_META[state.config.difficulty] && DIFFICULTY_META[state.config.difficulty].rank) || 2;
        if (dRank >= 3) this.trigger('BIG_BULL');
        if (dRank >= 4) this.trigger('SYNDICATE_SLAYER');
        if (dRank >= 5) this.trigger('OPERATOR_SLAYER');
      }
    }
  },

  showToast(def) {
    const layer = document.getElementById('toast-layer');
    if (!layer || !def) return;
    const el = document.createElement('div');
    el.className = 'badge-toast animate-toast rounded-2xl bg-[#1F150F] border-2 border-[#E2C070] shadow-2xl px-3.5 py-2.5 flex items-center gap-2.5 text-left';
    el.innerHTML = `
      <span class="text-2xl shrink-0">${def.icon}</span>
      <div class="min-w-0">
        <div class="text-[9px] uppercase tracking-widest font-extrabold text-[#E2C070]">🏆 Badge Unlocked!</div>
        <div class="text-xs font-extrabold text-[#F7F2E7] leading-tight">${def.title}</div>
        <div class="text-[10px] text-white/75 leading-snug">${def.desc}</div>
      </div>
    `;
    layer.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      el.style.opacity = '0';
      el.style.transform = 'translateY(-10px)';
      setTimeout(() => el.remove(), 380);
    }, 3800);
  }
};

// ========================================================================
// 6. ShareCardBuilder — HIGH-RES CANVAS GAZETTE SCORECARD & WHATSAPP SHARE
// ========================================================================
const ShareCardBuilder = {
  buildText(state) {
    const ranked = [...state.players].sort((a, b) => engine.getPlayerNetWorth(b) - engine.getPlayerNetWorth(a));
    const cfg = state.config;
    const isPassPlay = cfg.mode === 'passplay' || cfg.mode === 'hybrid';
    const focus = isPassPlay ? ranked[0] : state.players[0];
    const rank = ranked.findIndex(p => p.idx === focus.idx) + 1;
    const nw = engine.getPlayerNetWorth(focus);
    const roi = ((nw - focus.startingCash) / focus.startingCash) * 100;
    const diffLabel = cfg.mode === 'hybrid'
      ? 'Hybrid Floor'
      : cfg.mode === 'passplay'
        ? 'Pass & Play'
        : (DIFFICULTY_META[cfg.difficulty]?.badge || 'Dalal St. Pro');

    const headerTag = cfg.isDaily
      ? `📅 Daily Market (${formatDailyDateLabel(cfg.dailyDate)})`
      : `🏛️ ${cfg.activeCompanyIds.length}-Stock · ${cfg.totalPeriods} Rounds · ${diffLabel}`;

    const m = state.matchMetrics || {};
    const medal = rank === 1 ? `🏆 ${focus.name} (#1 TYCOON)` : `📊 ${focus.name} (#${rank}/${state.players.length})`;
    const badges = AchievementEngine.sessionUnlocked.map(id => `${ACHIEVEMENT_MAP[id].icon} ${ACHIEVEMENT_MAP[id].title}`);

    const lines = [
      `📰 *DALAL STREET GAZETTE — Tabletop Edition*`,
      headerTag,
      `━━━━━━━━━━━━━━━━━━`,
      `${medal} — *${formatINR(nw, true)}* (${roi >= 0 ? '+' : ''}${roi.toFixed(1)}% ROI)`,
      `💵 Cash: ${formatINR(focus.cash, true)} | 📜 Equity: ${formatINR(engine.getPlayerEquity(focus), true)}`
    ];

    if (isPassPlay) {
      lines.push(`🏆 Standings: ${ranked.slice(0, 4).map((p, i) => `#${i + 1} ${p.name} (${formatINR(engine.getPlayerNetWorth(p), true)})`).join(' · ')}`);
    }
    if (m.bestMultiBagger && m.bestMultiBagger.pct > 0) {
      lines.push(`🚀 Top Pick: ${m.bestMultiBagger.companyName} (+${m.bestMultiBagger.pct}%)`);
    }
    if (m.bestRoundWindfall && m.bestRoundWindfall.gain > 0) {
      lines.push(`⚡ Best Round: +${formatINR(m.bestRoundWindfall.gain, true)} (P${m.bestRoundWindfall.period})`);
    }
    const awards = typeof engine.computeMatchAwards === 'function' ? engine.computeMatchAwards() : [];
    if (awards.length > 0) {
      lines.push(`🏅 Awards: ${awards.slice(0, 4).map(a => `${a.icon} ${a.title} (${a.playerName})`).join(' · ')}`);
    }
    if (badges.length > 0) {
      lines.push(`🎖️ Badges: ${badges.join(', ')}`);
    }
    if (cfg.isDaily) {
      lines.push(`🔑 Seed: ${cfg.seedStr} — Can you beat this score on today’s exact market?`);
    }
    return lines.join('\n');
  },

  _roundRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  },

  _truncText(ctx, text, maxW) {
    const s = String(text || '');
    if (ctx.measureText(s).width <= maxW) return s;
    let out = s;
    while (out.length > 1 && ctx.measureText(out + '…').width > maxW) {
      out = out.slice(0, -1);
    }
    return out + '…';
  },

  renderScorecardCanvas(state) {
    const W = 1080;
    const H = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const themeId = (typeof ThemeManager !== 'undefined' && ThemeManager.current) || 'emerald';
    const palettes = {
      emerald:  { bg1: '#22604B', bg2: '#0E2D22', walnut: '#261912', brass: '#C59B43', brassHi: '#E8C876', accent: '#194737' },
      burgundy: { bg1: '#5E1B2F', bg2: '#280A13', walnut: '#220F11', brass: '#D4AF5A', brassHi: '#F3D78B', accent: '#4B1726' },
      amoled:   { bg1: '#141B24', bg2: '#000000', walnut: '#0B1016', brass: '#D8B154', brassHi: '#F4D88A', accent: '#15803D' }
    };
    const pal = palettes[themeId] || palettes.emerald;

    const bgGrad = ctx.createRadialGradient(W / 2, H * 0.28, 60, W / 2, H / 2, H * 0.78);
    bgGrad.addColorStop(0, pal.bg1);
    bgGrad.addColorStop(1, pal.bg2);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    for (let y = 18; y < H; y += 26) {
      for (let x = 18; x < W; x += 26) {
        ctx.fillRect(x, y, 2, 2);
      }
    }

    ctx.strokeStyle = pal.brass;
    ctx.lineWidth = 6;
    this._roundRect(ctx, 30, 30, W - 60, H - 60, 36);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(226,192,112,0.32)';
    ctx.lineWidth = 2;
    this._roundRect(ctx, 44, 44, W - 88, H - 88, 28);
    ctx.stroke();

    const ranked = [...state.players].sort((a, b) => engine.getPlayerNetWorth(b) - engine.getPlayerNetWorth(a));
    const winner = ranked[0];
    const cfg = state.config;
    const isPassPlay = cfg.mode === 'passplay' || cfg.mode === 'hybrid';
    const focus = isPassPlay ? winner : state.players[0];
    const focusRank = ranked.findIndex(p => p.idx === focus.idx) + 1;
    const winnerNw = engine.getPlayerNetWorth(winner);
    const winnerRoi = ((winnerNw - winner.startingCash) / winner.startingCash) * 100;

    ctx.textAlign = 'center';
    ctx.fillStyle = pal.brassHi;
    ctx.font = '800 22px Inter, -apple-system, sans-serif';
    ctx.fillText('OFFICIAL MATCH SCORECARD', W / 2, 102);

    ctx.fillStyle = '#F7F2E7';
    ctx.font = '800 62px "Playfair Display", Georgia, serif';
    ctx.fillText('Dalal Street', W / 2, 170);

    const diffLabel = cfg.mode === 'hybrid'
      ? 'HYBRID FLOOR'
      : cfg.mode === 'passplay'
        ? 'PASS & PLAY'
        : (DIFFICULTY_META[cfg.difficulty]?.badge || 'DALAL ST. PRO').toUpperCase();
    const modePillText = cfg.isDaily
      ? `DAILY MARKET  ·  ${formatDailyDateLabel(cfg.dailyDate).toUpperCase()}  ·  8-STOCK`
      : `${cfg.activeCompanyIds.length}-STOCK FLOOR  ·  ${cfg.totalPeriods} ROUNDS  ·  ${diffLabel}${cfg.wildPackEnabled ? '  ·  WILDS ON' : ''}`;

    ctx.font = '700 21px "JetBrains Mono", monospace';
    const pillW = Math.min(W - 140, ctx.measureText(modePillText).width + 54);
    this._roundRect(ctx, (W - pillW) / 2, 194, pillW, 44, 22);
    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    ctx.fill();
    ctx.strokeStyle = pal.brass;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = pal.brassHi;
    ctx.fillText(modePillText, W / 2, 224);

    // Cream Ledger Paper Card
    const cardX = 64, cardY = 266, cardW = W - 128, cardH = 970;
    this._roundRect(ctx, cardX, cardY, cardW, cardH, 28);
    ctx.fillStyle = '#F7F2E7';
    ctx.fill();
    ctx.strokeStyle = pal.brass;
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.save();
    this._roundRect(ctx, cardX, cardY, cardW, cardH, 28);
    ctx.clip();
    ctx.strokeStyle = 'rgba(28,25,23,0.055)';
    ctx.lineWidth = 1.5;
    for (let ly = cardY + 56; ly < cardY + cardH; ly += 42) {
      ctx.beginPath();
      ctx.moveTo(cardX, ly);
      ctx.lineTo(cardX + cardW, ly);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(184,58,58,0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cardX + 44, cardY);
    ctx.lineTo(cardX + 44, cardY + cardH);
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#78716C';
    ctx.font = '800 18px Inter, sans-serif';
    ctx.fillText('DALAL STREET GAZETTE  ·  FINAL SETTLEMENT', W / 2, cardY + 46);

    ctx.strokeStyle = 'rgba(28,25,23,0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cardX + 66, cardY + 64);
    ctx.lineTo(cardX + cardW - 44, cardY + 64);
    ctx.stroke();

    // Winner Spotlight Box
    const heroX = cardX + 66, heroY = cardY + 84, heroW = cardW - 110, heroH = 196;
    this._roundRect(ctx, heroX, heroY, heroW, heroH, 20);
    ctx.fillStyle = '#FFFDF8';
    ctx.fill();
    ctx.strokeStyle = pal.brass;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#9A6E1C';
    ctx.font = '800 20px Inter, sans-serif';
    const progInfo = StorageManager.loadProgression();
    const prestigeNum = progInfo.prestige || 0;
    const isMogulRank = StorageManager.isRankUnlocked(10);
    const sealTitle = prestigeNum > 0
      ? `🌟 PRESTIGE ★${prestigeNum}  ·  GOLDEN MOGUL SEAL`
      : isMogulRank
        ? '👑  GOLDEN MOGUL SEAL  ·  TYCOON'
        : '🏆  DALAL STREET TYCOON';
    ctx.fillText(sealTitle, heroX + 28, heroY + 42);

    ctx.fillStyle = '#1C1917';
    ctx.font = '800 46px "Playfair Display", Georgia, serif';
    ctx.fillText(this._truncText(ctx, `${winner.name}`, heroW - 320), heroX + 28, heroY + 100);

    ctx.fillStyle = '#57534E';
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillText(`Cash ${formatINR(winner.cash, true)}  ·  Equity ${formatINR(engine.getPlayerEquity(winner), true)}`, heroX + 28, heroY + 146);

    ctx.textAlign = 'right';
    ctx.fillStyle = pal.accent;
    ctx.font = '800 44px "JetBrains Mono", monospace';
    ctx.fillText(formatINR(winnerNw, true), heroX + heroW - 28, heroY + 96);

    const roiStr = `${winnerRoi >= 0 ? '+' : ''}${winnerRoi.toFixed(1)}% ROI`;
    ctx.font = '800 22px "JetBrains Mono", monospace';
    const roiW = ctx.measureText(roiStr).width + 28;
    this._roundRect(ctx, heroX + heroW - 28 - roiW, heroY + 118, roiW, 38, 12);
    ctx.fillStyle = winnerRoi >= 0 ? '#DCFCE7' : '#FFE4E6';
    ctx.fill();
    ctx.fillStyle = winnerRoi >= 0 ? '#166534' : '#9F1239';
    ctx.textAlign = 'center';
    ctx.fillText(roiStr, heroX + heroW - 28 - roiW / 2, heroY + 144);

    // Standings Table
    let curY = heroY + heroH + 38;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#57534E';
    ctx.font = '800 18px Inter, sans-serif';
    ctx.fillText('FINAL STANDINGS', heroX + 6, curY);
    curY += 16;

    const maxRows = Math.min(8, ranked.length);
    const rowH = maxRows <= 4 ? 60 : maxRows <= 6 ? 52 : 44;
    const rowGap = maxRows <= 6 ? 8 : 6;

    for (let i = 0; i < maxRows; i++) {
      const p = ranked[i];
      const nw = engine.getPlayerNetWorth(p);
      const roi = ((nw - p.startingCash) / p.startingCash) * 100;
      const isWinnerRow = i === 0;
      const isFocusRow = !isPassPlay && p.idx === 0;

      this._roundRect(ctx, heroX, curY, heroW, rowH, 14);
      ctx.fillStyle = isWinnerRow ? '#FEF7E0' : isFocusRow ? '#ECFDF5' : 'rgba(255,255,255,0.86)';
      ctx.fill();
      ctx.strokeStyle = isWinnerRow ? pal.brass : isFocusRow ? '#10B981' : 'rgba(28,25,23,0.12)';
      ctx.lineWidth = isWinnerRow || isFocusRow ? 2.5 : 1.5;
      ctx.stroke();

      const midY = curY + rowH / 2 + 8;
      ctx.textAlign = 'left';
      ctx.fillStyle = isWinnerRow ? '#9A6E1C' : '#57534E';
      ctx.font = '800 22px "JetBrains Mono", monospace';
      ctx.fillText(`#${i + 1}`, heroX + 20, midY);

      ctx.fillStyle = '#1C1917';
      ctx.font = '800 24px Inter, sans-serif';
      const roleTag = isPassPlay ? '' : (p.isAI ? ` (${p.aiTag})` : ' ★');
      ctx.fillText(this._truncText(ctx, `${p.name}${roleTag}`, heroW - 345), heroX + 74, midY);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#194737';
      ctx.font = '800 24px "JetBrains Mono", monospace';
      ctx.fillText(formatINR(nw, true), heroX + heroW - 140, midY);

      ctx.fillStyle = roi >= 0 ? '#15803D' : '#B83A3A';
      ctx.font = '800 19px "JetBrains Mono", monospace';
      ctx.fillText(`${roi >= 0 ? '+' : ''}${roi.toFixed(0)}%`, heroX + heroW - 22, midY);

      curY += rowH + rowGap;
    }

    // Awards Ceremony Superlatives Strip (v5.6b)
    const awards = typeof engine.computeMatchAwards === 'function' ? engine.computeMatchAwards() : [];
    const awardsToDraw = awards.slice(0, 3);
    const statBoxY = cardY + cardH - 186;
    if (awardsToDraw.length > 0) {
      ctx.textAlign = 'left';
      ctx.fillStyle = '#9A6E1C';
      ctx.font = '800 16px Inter, sans-serif';
      ctx.fillText('🏅  AWARDS CEREMONY', heroX + 6, statBoxY - 10);

      const gap = 12;
      const bw = (heroW - gap * (awardsToDraw.length - 1)) / awardsToDraw.length;
      awardsToDraw.forEach((aw, idx) => {
        const bx = heroX + idx * (bw + gap);
        this._roundRect(ctx, bx, statBoxY, bw, 102, 14);
        ctx.fillStyle = '#FFFDF8';
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = '#9A6E1C';
        ctx.font = '800 16px Inter, sans-serif';
        ctx.fillText(this._truncText(ctx, `${aw.icon} ${aw.title.toUpperCase()}`, bw - 16), bx + bw / 2, statBoxY + 28);

        ctx.fillStyle = '#1C1917';
        ctx.font = '800 22px Inter, sans-serif';
        ctx.fillText(this._truncText(ctx, aw.playerName, bw - 16), bx + bw / 2, statBoxY + 60);

        ctx.fillStyle = '#57534E';
        ctx.font = '700 15px "JetBrains Mono", monospace';
        ctx.fillText(this._truncText(ctx, aw.detail, bw - 16), bx + bw / 2, statBoxY + 86);
      });
    } else {
      const m = state.matchMetrics || {};
      const boxes = [];
      if (m.bestRoundWindfall && m.bestRoundWindfall.gain > 0) {
        boxes.push({ label: `BEST ROUND (P${m.bestRoundWindfall.period})`, val: `+${formatINR(m.bestRoundWindfall.gain, true)}` });
      }
      if (m.bestMultiBagger && m.bestMultiBagger.pct > 0) {
        boxes.push({ label: 'TOP MULTI-BAGGER', val: `${m.bestMultiBagger.companyName} +${m.bestMultiBagger.pct}%` });
      }
      const displayBoxes = boxes.slice(0, 3);
      if (displayBoxes.length > 0) {
        const gap = 14;
        const bw = (heroW - gap * (displayBoxes.length - 1)) / displayBoxes.length;
        displayBoxes.forEach((b, idx) => {
          const bx = heroX + idx * (bw + gap);
          this._roundRect(ctx, bx, statBoxY + 12, bw, 84, 14);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.strokeStyle = 'rgba(28,25,23,0.14)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.textAlign = 'center';
          ctx.fillStyle = '#78716C';
          ctx.font = '800 15px Inter, sans-serif';
          ctx.fillText(this._truncText(ctx, b.label, bw - 20), bx + bw / 2, statBoxY + 42);
          ctx.fillStyle = '#1C1917';
          ctx.font = '800 22px "JetBrains Mono", monospace';
          ctx.fillText(this._truncText(ctx, b.val, bw - 20), bx + bw / 2, statBoxY + 76);
        });
      }
    }

    const badges = AchievementEngine.sessionUnlocked.map(id => `${ACHIEVEMENT_MAP[id].icon} ${ACHIEVEMENT_MAP[id].title}`);
    ctx.textAlign = 'center';
    if (badges.length > 0) {
      ctx.fillStyle = '#194737';
      ctx.font = '800 20px Inter, sans-serif';
      ctx.fillText(this._truncText(ctx, `Badges Unlocked: ${badges.join('  ·  ')}`, heroW), W / 2, cardY + cardH - 40);
    } else if (cfg.isDaily) {
      ctx.fillStyle = '#9A6E1C';
      ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.fillText(`Daily Seed: ${cfg.seedStr}  ·  Can you beat this score?`, W / 2, cardY + cardH - 40);
    } else {
      ctx.fillStyle = '#78716C';
      ctx.font = '600 19px Inter, sans-serif';
      ctx.fillText('Classic Indian Tabletop Stock Market Game  ·  ₹ Lakhs & Crores', W / 2, cardY + cardH - 40);
    }

    const hostLabel = (typeof location !== 'undefined' && location.hostname && location.hostname !== 'localhost' && !location.hostname.startsWith('127.'))
      ? location.hostname
      : 'Dalal Street — Tabletop Edition';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(247,242,231,0.75)';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText(`${hostLabel}  ·  v5.11a`, W / 2, H - 62);

    return canvas;
  },

  async toBlob(state) {
    const canvas = this.renderScorecardCanvas(state);
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), 'image/png', 1.0);
    });
  },

  async downloadImage(state) {
    const blob = await this.toBlob(state);
    if (!blob) return false;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const tag = state.config.isDaily ? `daily_${state.config.dailyDate}` : `P${state.period}`;
    a.download = `dalal-street-gazette-${tag}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return true;
  },

  async shareImage(state) {
    const blob = await this.toBlob(state);
    if (!blob) return 'failed';
    const file = new File([blob], 'dalal-street-gazette.png', { type: 'image/png' });
    const ranked = [...state.players].sort((a, b) => engine.getPlayerNetWorth(b) - engine.getPlayerNetWorth(a));
    const winner = ranked[0];
    const caption = `🏆 ${winner.name} finished #1 with ${formatINR(engine.getPlayerNetWorth(winner), true)} in Dalal Street — Tabletop Edition!`;

    const shareData = {
      files: [file],
      title: 'Dalal Street Gazette',
      text: caption
    };

    try {
      if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
        await navigator.share(shareData);
        return 'shared';
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return 'cancelled';
    }

    await this.downloadImage(state);
    return 'downloaded';
  },

  async copyToClipboard(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) {
      return false;
    }
  },

  openWhatsApp(text) {
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }
};

// ========================================================================
// 7. PWAManager — SEAMLESS AUTO-UPDATE, INSTALL PROMPT & iOS GUIDE
// ========================================================================
const PWAManager = {
  APP_VERSION: '5.11.1',
  deferredPrompt: null,
  isInstalled: false,
  isIOS: false,
  updateReady: false,
  checkingUpdate: false,
  updateStatus: '',
  swReg: null,
  _reloading: false,
  _applyingUpdate: false,

  init() {
    this.isInstalled =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    this.isIOS = (/iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    if (window.__deferredInstallPrompt) {
      this.deferredPrompt = window.__deferredInstallPrompt;
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      window.__deferredInstallPrompt = e;
      this.deferredPrompt = e;
      if (typeof UI !== 'undefined') UI.render();
    });

    window.addEventListener('appinstalled', () => {
      this.isInstalled = true;
      this.deferredPrompt = null;
      window.__deferredInstallPrompt = null;
      if (typeof UI !== 'undefined') UI.render();
    });

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      const hadController = !!navigator.serviceWorker.controller;

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (this._reloading) return;
        if (!hadController && !this._applyingUpdate) return;
        if (!this._applyingUpdate && typeof UI !== 'undefined' && UI.screen === 'play') {
          this.updateReady = true;
          UI.render();
        } else {
          this._reloading = true;
          try { sessionStorage.setItem('ds_skip_splash_once', '1'); } catch (e) {}
          window.location.reload();
        }
      });

      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
        this.swReg = reg;

        if (reg.waiting && navigator.serviceWorker.controller) {
          this.updateReady = true;
          if (typeof UI !== 'undefined') UI.render();
        }

        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              this.updateReady = true;
              if (typeof UI !== 'undefined') UI.render();
            }
          });
        });

        // Bridge Mode: single lightweight launch-only version.json check
        this.checkForUpdates(true);
      }).catch(() => {});
    }
  },

  async checkForUpdates(silent = false) {
    if (this.checkingUpdate) return;
    this.checkingUpdate = true;
    if (!silent) {
      this.updateStatus = 'Checking for updates…';
      if (typeof UI !== 'undefined') UI.render();
    }
    try {
      const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      const remoteVer = String(data?.version || '').trim();
      if (remoteVer && remoteVer !== this.APP_VERSION) {
        this.updateReady = true;
        if (!silent) this.updateStatus = `✨ Update v${remoteVer} available — pulling…`;
        if (this.swReg) {
          await this.swReg.update().catch(() => {});
        }
      } else {
        if (!silent) this.updateStatus = `✓ Up to date (v5.11a)`;
      }
    } catch (e) {
      if (!silent) this.updateStatus = 'Offline — running from local cache.';
    } finally {
      this.checkingUpdate = false;
      if (typeof UI !== 'undefined') UI.render();
    }
  },

  canShowInstallButton() {
    return !this.isInstalled;
  },
  hasNativeInstallPrompt() {
    return !!this.deferredPrompt;
  },

  async triggerInstall() {
    if (this.deferredPrompt) {
      this.deferredPrompt.prompt();
      const choice = await this.deferredPrompt.userChoice;
      this.deferredPrompt = null;
      if (choice && choice.outcome === 'accepted') this.isInstalled = true;
      if (typeof UI !== 'undefined') UI.render();
      return 'prompted';
    }
    if (this.isIOS) {
      return 'ios';
    }
    return 'manual';
  },

  applyUpdate() {
    if (typeof UI !== 'undefined' && UI.screen === 'play' && typeof engine !== 'undefined' && engine.state) {
      try { StorageManager.saveActive(); } catch (e) {}
    }
    this._applyingUpdate = true;
    try { sessionStorage.setItem('ds_skip_splash_once', '1'); } catch (e) {}
    if (this.swReg && this.swReg.waiting) {
      this.swReg.waiting.postMessage({ type: 'SKIP_WAITING' });
      // Wait for controllerchange to fire cleanly, with a 1200ms fallback reload
      setTimeout(() => {
        if (!this._reloading) {
          this._reloading = true;
          window.location.reload();
        }
      }, 1200);
      return;
    }
    this._reloading = true;
    window.location.reload();
  }
};

// ========================================================================
// 8. v5.9 SEEDED CHALLENGE LINKS (ZERO-SERVER FRIEND BATTLES)
// ========================================================================
const ChallengeLinkHelper = {
  encode(cfg) {
    if (!cfg) return '';
    const payload = {
      v: 1,
      sd: cfg.seedStr || generateMatchSeedStr(),
      pc: cfg.playerCount || 6,
      df: cfg.difficulty || 'pro',
      tp: cfg.totalPeriods || 10,
      tr: cfg.turnsPerRound || 3,
      sc: cfg.startingCash || 500000,
      pm: cfg.poolMode || 'deep',
      co: Array.isArray(cfg.activeCompanyIds) ? cfg.activeCompanyIds : [...COMPANY_PRESETS.balanced8],
      wp: cfg.wildPackEnabled ? 1 : 0,
      wl: Array.isArray(cfg.enabledWilds) ? cfg.enabledWilds : [],
      gl: cfg.goldEnabled ? 1 : 0,
      nf: cfg.niftyEnabled ? 1 : 0,
      ss: cfg.sectorSynergyEnabled !== false ? 1 : 0,
      cp: cfg.chairmanPowerEnabled !== false ? 1 : 0,
      mc: cfg.macroEnabled ? 1 : 0,
      mg: cfg.marginEnabled ? 1 : 0,
      fn: cfg.flashNewsEnabled ? 1 : 0,
      bb: cfg.blindClosingBell ? 1 : 0,
      vl: cfg.volatilityMult || 1.0,
      by: (cfg.hostName || '').slice(0, 16)
    };
    try {
      const json = JSON.stringify(payload);
      const b64 = btoa(unescape(encodeURIComponent(json)))
        .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      const base = window.location.origin + window.location.pathname;
      return `${base}?c=${b64}`;
    } catch (e) {
      return window.location.origin + window.location.pathname;
    }
  },

  decodeFromSearch(searchStr = window.location.search) {
    try {
      const params = new URLSearchParams(searchStr);
      const raw = params.get('c');
      if (!raw) return null;
      const b64 = raw.replace(/-/g, '+').replace(/_/g, '/');
      const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
      const json = decodeURIComponent(escape(atob(b64 + pad)));
      const p = JSON.parse(json);
      if (!p || !p.sd || !Array.isArray(p.co)) return null;
      const validCos = p.co.filter(id => COMPANY_MAP[id]);
      if (validCos.length !== 6 && validCos.length !== 8) return null;
      return {
        seedStr: String(p.sd),
        mode: 'ai',
        playerCount: Math.min(8, Math.max(2, Number(p.pc) || 6)),
        difficulty: DIFFICULTY_META[p.df] ? p.df : 'pro',
        totalPeriods: Math.min(20, Math.max(5, Number(p.tp) || 10)),
        turnsPerRound: p.tr === 2 ? 2 : 3,
        startingCash: Number(p.sc) || 500000,
        poolMode: ['classic', 'deep', 'mega'].includes(p.pm) ? p.pm : 'deep',
        activeCompanyIds: validCos,
        wildPackEnabled: !!p.wp,
        enabledWilds: Array.isArray(p.wl) ? p.wl.filter(id => TRUMP_DEFS[id]) : [...DEFAULT_WILD_IDS],
        goldEnabled: !!p.gl,
        niftyEnabled: !!p.nf,
        sectorSynergyEnabled: p.ss !== 0,
        chairmanPowerEnabled: p.cp !== 0,
        macroEnabled: !!p.mc,
        marginEnabled: !!p.mg,
        flashNewsEnabled: !!p.fn,
        blindClosingBell: !!p.bb,
        volatilityMult: Number(p.vl) || 1.0,
        hostName: p.by || 'A Friend'
      };
    } catch (e) {
      return null;
    }
  }
};

// ========================================================================
// 9. v5.9b SCREEN WAKE LOCK MANAGER (KEEPS SCREEN AWAKE DURING PLAY)
// ========================================================================
const WakeLockManager = {
  enabled: true,
  activeWanted: false,
  sentinel: null,

  isSupported() {
    return typeof navigator !== 'undefined' && 'wakeLock' in navigator && typeof navigator.wakeLock.request === 'function';
  },

  async acquire() {
    this.activeWanted = true;
    if (!this.enabled || !this.isSupported() || document.visibilityState !== 'visible') return;
    if (this.sentinel) return;
    try {
      this.sentinel = await navigator.wakeLock.request('screen');
      this.sentinel.addEventListener('release', () => { this.sentinel = null; });
    } catch (e) {
      this.sentinel = null;
    }
  },

  async release() {
    this.activeWanted = false;
    if (this.sentinel) {
      try { await this.sentinel.release(); } catch (e) {}
      this.sentinel = null;
    }
  },

  setEnabled(flag) {
    this.enabled = !!flag;
    if (!this.enabled) {
      if (this.sentinel) { try { this.sentinel.release(); } catch (e) {} this.sentinel = null; }
    } else if (this.activeWanted) {
      this.acquire();
    }
  },

  initVisibilityHook() {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && this.enabled && this.activeWanted) {
        this.acquire();
      }
    });
  }
};
