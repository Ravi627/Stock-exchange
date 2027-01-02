/**************************************************************************
 * DALAL STREET — TABLETOP EDITION (v5.11a PWA)
 * engine.js — Core Rules, Gold Bullion (±15–25%), Macro Market Events,
 *             Margin Loans, Hybrid Seats, Mixed AI, Challenge Scenarios,
 *             Seeded PRNG, SoundFX, Haptics, GameEngine & Playback
 **************************************************************************/

// ========================================================================
// 1. COMPANY_ROSTER, GOLD_DEF, MACRO_EVENTS, SCENARIOS & TRUMP_DEFS
// ========================================================================
const BOARD_PALETTE = [
  '#DC2626', // Crimson
  '#2563EB', // Royal Blue
  '#059669', // Emerald
  '#EA580C', // Tangerine
  '#7C3AED', // Violet
  '#DB2777', // Magenta
  '#0891B2', // Cyan
  '#CA8A04'  // Mustard Gold
];

const BOARD_GLYPHS = ['●', '▲', '■', '◆', '★', '✚', '⬟', '▼'];

const COMPANY_ROSTER = [
  // Small-Cap / High Beta (₹20–₹35) — 10 Stocks
  { id: 'WOCK', name: 'Wockhardt',     sector: 'Pharma',   tier: 'small', tierLabel: 'Small', startPrice: 20, color: '#DC2626', steps: [5, 5, 10, 10, 15, 15, 20, 25] },
  { id: 'PAYT', name: 'Paytm',         sector: 'IT',       tier: 'small', tierLabel: 'Small', startPrice: 20, color: '#0891B2', steps: [5, 5, 10, 10, 15, 15, 20, 25] },
  { id: 'SUZL', name: 'Suzlon',        sector: 'Infra',    tier: 'small', tierLabel: 'Small', startPrice: 25, color: '#059669', steps: [5, 5, 10, 10, 15, 15, 20, 25] },
  { id: 'IDEA', name: 'Vodafone Idea', sector: 'IT',       tier: 'small', tierLabel: 'Small', startPrice: 25, color: '#DB2777', steps: [5, 5, 10, 10, 15, 15, 20, 25] },
  { id: 'YESB', name: 'YES Bank',      sector: 'Banking',  tier: 'small', tierLabel: 'Small', startPrice: 25, color: '#2563EB', steps: [5, 5, 10, 10, 15, 15, 20, 25] },
  { id: 'NYKA', name: 'Nykaa',         sector: 'Consumer', tier: 'small', tierLabel: 'Small', startPrice: 25, color: '#EC4899', steps: [5, 5, 10, 10, 15, 15, 20, 25] },
  { id: 'ZOMA', name: 'Zomato',        sector: 'Consumer', tier: 'small', tierLabel: 'Small', startPrice: 30, color: '#E11D48', steps: [5, 10, 10, 15, 15, 20, 20, 25] },
  { id: 'IRFC', name: 'IRFC',          sector: 'Infra',    tier: 'small', tierLabel: 'Small', startPrice: 35, color: '#EA580C', steps: [5, 10, 10, 15, 15, 20, 20, 25] },
  { id: 'IRCT', name: 'IRCTC',         sector: 'Infra',    tier: 'small', tierLabel: 'Small', startPrice: 35, color: '#7C3AED', steps: [5, 10, 10, 15, 15, 20, 20, 25] },
  { id: 'PATA', name: 'Patanjali',     sector: 'Consumer', tier: 'small', tierLabel: 'Small', startPrice: 35, color: '#CA8A04', steps: [5, 10, 10, 15, 15, 20, 20, 25] },

  // Mid-Cap / Cyclicals (₹45–₹65) — 10 Stocks
  { id: 'TISC', name: 'TISCO',         sector: 'Infra',    tier: 'mid',   tierLabel: 'Mid',   startPrice: 45, color: '#EA580C', steps: [5, 10, 10, 15, 15, 20, 25, 30] },
  { id: 'TREN', name: 'Trent',         sector: 'Consumer', tier: 'mid',   tierLabel: 'Mid',   startPrice: 45, color: '#DB2777', steps: [5, 10, 10, 15, 15, 20, 25, 30] },
  { id: 'ONGC', name: 'ONGC',          sector: 'Infra',    tier: 'mid',   tierLabel: 'Mid',   startPrice: 50, color: '#059669', steps: [5, 10, 10, 15, 15, 20, 25, 30] },
  { id: 'MNML', name: 'Mahindra',      sector: 'Auto',     tier: 'mid',   tierLabel: 'Mid',   startPrice: 50, color: '#DC2626', steps: [5, 10, 10, 15, 15, 20, 25, 30] },
  { id: 'TAMO', name: 'Tata Motors',   sector: 'Auto',     tier: 'mid',   tierLabel: 'Mid',   startPrice: 55, color: '#2563EB', steps: [5, 10, 10, 15, 15, 20, 25, 30] },
  { id: 'ZYDU', name: 'Zydus',         sector: 'Pharma',   tier: 'mid',   tierLabel: 'Mid',   startPrice: 55, color: '#7C3AED', steps: [5, 10, 10, 15, 15, 20, 25, 30] },
  { id: 'SUNP', name: 'Sun Pharma',    sector: 'Pharma',   tier: 'mid',   tierLabel: 'Mid',   startPrice: 60, color: '#CA8A04', steps: [5, 10, 15, 15, 20, 20, 25, 30] },
  { id: 'ADAN', name: 'Adani Power',   sector: 'Infra',    tier: 'mid',   tierLabel: 'Mid',   startPrice: 65, color: '#0891B2', steps: [5, 10, 15, 15, 20, 20, 25, 30] },
  { id: 'DIXO', name: 'Dixon Tech',    sector: 'IT',       tier: 'mid',   tierLabel: 'Mid',   startPrice: 65, color: '#DC2626', steps: [5, 10, 15, 15, 20, 20, 25, 30] },
  { id: 'HALI', name: 'HAL',           sector: 'Infra',    tier: 'mid',   tierLabel: 'Mid',   startPrice: 65, color: '#059669', steps: [5, 10, 15, 15, 20, 20, 25, 30] },

  // Blue-Chip Giants (₹75–₹100) — 10 Stocks
  { id: 'HDFC', name: 'HDFC Bank',     sector: 'Banking',  tier: 'blue',  tierLabel: 'Blue',  startPrice: 75, color: '#2563EB', steps: [5, 10, 15, 15, 20, 20, 25, 30] },
  { id: 'RELI', name: 'Reliance',      sector: 'Infra',    tier: 'blue',  tierLabel: 'Blue',  startPrice: 80, color: '#7C3AED', steps: [5, 10, 15, 15, 20, 20, 25, 30] },
  { id: 'TCSA', name: 'TCS',           sector: 'IT',       tier: 'blue',  tierLabel: 'Blue',  startPrice: 80, color: '#0891B2', steps: [5, 10, 15, 15, 20, 20, 25, 30] },
  { id: 'INFY', name: 'Infosys',       sector: 'IT',       tier: 'blue',  tierLabel: 'Blue',  startPrice: 85, color: '#059669', steps: [5, 10, 15, 15, 20, 20, 25, 30] },
  { id: 'SBIN', name: 'SBI',           sector: 'Banking',  tier: 'blue',  tierLabel: 'Blue',  startPrice: 85, color: '#EA580C', steps: [5, 10, 15, 15, 20, 20, 25, 30] },
  { id: 'TITA', name: 'Titan',         sector: 'Consumer', tier: 'blue',  tierLabel: 'Blue',  startPrice: 85, color: '#DB2777', steps: [5, 10, 15, 15, 20, 20, 25, 30] },
  { id: 'ITCL', name: 'ITC',           sector: 'Consumer', tier: 'blue',  tierLabel: 'Blue',  startPrice: 90, color: '#CA8A04', steps: [5, 10, 15, 15, 20, 20, 25, 30] },
  { id: 'LART', name: 'L&T',           sector: 'Infra',    tier: 'blue',  tierLabel: 'Blue',  startPrice: 95, color: '#2563EB', steps: [5, 10, 15, 15, 20, 20, 25, 30] },
  { id: 'AIRT', name: 'Bharti Airtel', sector: 'IT',       tier: 'blue',  tierLabel: 'Blue',  startPrice: 95, color: '#DC2626', steps: [5, 10, 15, 15, 20, 20, 25, 30] },
  { id: 'BAJF', name: 'Bajaj Finance', sector: 'Banking',  tier: 'blue',  tierLabel: 'Blue',  startPrice: 100, color: '#7C3AED', steps: [5, 10, 15, 15, 20, 20, 25, 30] }
];

const COMPANY_MAP = Object.fromEntries(COMPANY_ROSTER.map(c => [c.id, c]));

const SECTOR_ICONS = {
  Banking: '🏦', IT: '💻', Pharma: '💊', Auto: '🚗', Infra: '🏗️', Consumer: '🛍️'
};

// Safe-Haven Bullion Asset (Minimum ±15% Volatility, Bankruptcy-Proof Floor ₹25)
const GOLD_DEF = {
  id: 'GOLD',
  name: 'Gold Bullion',
  sector: 'Bullion',
  tier: 'gold',
  tierLabel: 'Bullion',
  startPrice: 100,
  minPrice: 25,
  color: '#C59B43',
  isGold: true,
  isIndex: false,
  pctSteps: [15, 15, 20, 20, 25]
};

// Optional Broad-Market Index Asset (Tracks average % move of active board stocks, Floor ₹25)
const NIFTY_DEF = {
  id: 'NIFTY',
  name: 'NIFTY 50 Index',
  sector: 'Index',
  tier: 'index',
  tierLabel: 'Index',
  startPrice: 100,
  minPrice: 25,
  color: '#0EA5E9',
  isGold: false,
  isIndex: true
};

function isSpecialAsset(comp) {
  return !!(comp && (comp.isGold || comp.isIndex));
}

function generateMatchSeedStr() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'SE-';
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

const COMPANY_PRESETS = {
  balanced8: ['WOCK', 'ZOMA', 'IRFC', 'TISC', 'ONGC', 'TAMO', 'HDFC', 'RELI'],
  classic6:  ['WOCK', 'HDFC', 'TISC', 'ONGC', 'RELI', 'INFY'],
  penny8:    ['WOCK', 'PAYT', 'SUZL', 'IDEA', 'YESB', 'ZOMA', 'IRFC', 'IRCT'],
  tech8:     ['PAYT', 'ZOMA', 'IRCT', 'DIXO', 'TCSA', 'INFY', 'RELI', 'BAJF'],
  bankInfra8:['YESB', 'IRFC', 'TISC', 'ADAN', 'HDFC', 'SBIN', 'LART', 'BAJF']
};

const HUMAN_AVATARS = ['🎩', '🦁', '🚀', '💎', '👑', '🦊', '⚡', '🎯', '🔥', '😎', '🦄', '🐯'];
const VIP_AVATARS = ['🦅', '🐉', '🦈', '🏛️', '💼', '🎰'];

const DYNAMIC_PRESETS = ['balanced8', 'classic6', 'penny8', 'random6', 'random8'];

function generatePresetCompanies(presetId, rng = Math.random) {
  const smalls = COMPANY_ROSTER.filter(c => c.tier === 'small').map(c => c.id);
  const mids   = COMPANY_ROSTER.filter(c => c.tier === 'mid').map(c => c.id);
  const blues  = COMPANY_ROSTER.filter(c => c.tier === 'blue').map(c => c.id);
  const all    = COMPANY_ROSTER.map(c => c.id);
  const pick = (arr, n) => seededShuffle(arr, rng).slice(0, n);

  if (presetId === 'balanced8') return [...pick(smalls, 3), ...pick(mids, 3), ...pick(blues, 2)];
  if (presetId === 'classic6')  return [...pick(smalls, 2), ...pick(mids, 2), ...pick(blues, 2)];
  if (presetId === 'penny8')    return pick(smalls, 8);
  if (presetId === 'random6')   return pick(all, 6);
  if (presetId === 'random8')   return pick(all, 8);
  if (COMPANY_PRESETS[presetId]) return [...COMPANY_PRESETS[presetId]];
  return [...COMPANY_PRESETS.balanced8];
}

const FLASH_NEWS_HEADLINES = {
  bull: [
    'bags mega ₹12,000 Cr order!',
    'posts blockbuster quarterly profit!',
    'announces surprise bonus & FII inflow!',
    'wins landmark government tender!'
  ],
  bear: [
    'hit by sudden SEBI compliance notice!',
    'faces surprise promoter block sell-off!',
    'reports sharp margin contraction!',
    'slumps on abrupt ratings downgrade!'
  ]
};

const MACRO_EVENTS = [
  { id: 'RBI_RATE_CUT',        icon: '🏦', title: 'RBI Cuts Repo Rate 50 bps',       stockTier: 'blue',      stockDelta: 10,  goldPct: 0,   baseText: 'Blue-Chips +₹10' },
  { id: 'SEBI_SMALLCAP_AUDIT', icon: '🔍', title: 'SEBI Small-Cap Valuation Audit',  stockTier: 'small',     stockDelta: -10, goldPct: 0,   baseText: 'Small-Caps −₹10' },
  { id: 'UNION_BUDGET_INFRA',  icon: '🏗️', title: 'Union Budget Infra Capex Surge',  stockTier: 'mid',       stockDelta: 10,  goldPct: 0,   baseText: 'Mid-Caps +₹10' },
  { id: 'GLOBAL_SAFE_HAVEN',   icon: '🥇', title: 'Global Flight to Safety',         stockTier: 'all',       stockDelta: -5,  goldPct: 15,  baseText: 'All Stocks −₹5', goldText: 'Gold +15%' },
  { id: 'FII_INFLOW_BOOM',     icon: '🌍', title: 'Record FII Inflows Hit Dalal St.',stockTier: 'all',       stockDelta: 10,  goldPct: 0,   baseText: 'All Stocks +₹10' },
  { id: 'CRUDE_OIL_SPIKE',     icon: '🛢️', title: 'Crude Oil Surges Past $110/bbl',  stockTier: 'mid',       stockDelta: -10, goldPct: 15,  baseText: 'Mid-Caps −₹10',  goldText: 'Gold +15%' },
  { id: 'MONSOON_BUMPER',      icon: '🌧️', title: 'Bumper Monsoon Boosts Demand',    stockTier: 'small',     stockDelta: 10,  goldPct: 0,   baseText: 'Small-Caps +₹10' },
  { id: 'US_FED_HIKE',         icon: '🇺🇸', title: 'US Fed Surprise Rate Hike',       stockTier: 'blue',      stockDelta: -10, goldPct: 15,  baseText: 'Blue-Chips −₹10',goldText: 'Gold +15%' },
  { id: 'RETAIL_SIP_WAVE',     icon: '📱', title: 'Record ₹30,000 Cr Monthly SIPs',  stockTier: 'small_mid', stockDelta: 5,   goldPct: 0,   baseText: 'Small & Mid +₹5' },
  { id: 'PROFIT_BOOKING',      icon: '📉', title: 'Broad Dalal St. Profit Booking',  stockTier: 'all',       stockDelta: -5,  goldPct: -15, baseText: 'All Stocks −₹5', goldText: 'Gold −15%' }
];

function getMacroEffectSummary(macro, goldEnabled) {
  if (!macro) return '';
  if (goldEnabled && macro.goldText) return `${macro.baseText} · ${macro.goldText}`;
  return macro.baseText;
}

function getMacroDeltaForStock(macro, comp) {
  if (!macro || !comp || isSpecialAsset(comp)) return 0;
  if (macro.stockTier === 'all') return macro.stockDelta;
  if (macro.stockTier === 'small_mid') return (comp.tier === 'small' || comp.tier === 'mid') ? macro.stockDelta : 0;
  return comp.tier === macro.stockTier ? macro.stockDelta : 0;
}

function getMacroGoldPct(macro) {
  if (!macro) return 0;
  return macro.goldPct || 0;
}

// ========================================================================
// v5.10 VOLATILITY & DEPTH: REGIMES, ARCHETYPES, ASCENSION & MANDATES
// ========================================================================
const MARKET_REGIMES = [
  { id: 'bull',         icon: '🐂', title: 'Bull Run',              desc: 'Optimism lifts floor (+₹10 cards added).',             niftyPct: 4,  marginMult: 1.0,  smallMult: 1.0  },
  { id: 'fii_selloff',  icon: '📉', title: 'FII Sell-Off',          desc: 'Foreign outflows inject extra red cards & -6% NIFTY.', niftyPct: -6, marginMult: 1.0,  smallMult: 1.0  },
  { id: 'rbi_squeeze',  icon: '🏦', title: 'RBI Liquidity Squeeze', desc: 'Margin interest DOUBLES (20%) & -3% NIFTY drag.',      niftyPct: -3, marginMult: 2.0,  smallMult: 1.0  },
  { id: 'retail_mania', icon: '🔥', title: 'Retail Mania',          desc: 'Small & Mid-Cap card swings amplified 1.5×!',          niftyPct: 2,  marginMult: 1.0,  smallMult: 1.5  },
  { id: 'stagflation',  icon: '⛈️', title: 'Stagflation Chop',      desc: 'Violent ±₹20 whipsaw cards added across board.',       niftyPct: -4, marginMult: 1.25, smallMult: 1.15 }
];
const MARKET_REGIME_MAP = Object.fromEntries(MARKET_REGIMES.map(r => [r.id, r]));

const BROKER_ARCHETYPES = [
  { id: 'classic',     rank: 1,  icon: '🎩', name: 'Classic',     short: 'Classic',  perk: 'Balanced tabletop rules',                   drawback: 'No trade-offs',          cashMult: 1.0,  chairThresh: 100000, shortMult: 1.0, marginMult: 1.0, handSize: 10 },
  { id: 'promoter',    rank: 3,  icon: '🏛️', name: 'Promoter',    short: 'Promoter', perk: '−20% Chairman share threshold (80K/160K/320K)',  drawback: 'Starts with −15% cash',  cashMult: 0.85, chairThresh: 80000,  shortMult: 1.0, marginMult: 1.0, handSize: 10 },
  { id: 'bear_cartel', rank: 6,  icon: '🐻', name: 'Bear Cartel', short: 'Bear',     perk: '+30% Short profit · Free P1 Short card',    drawback: 'Margin credit halved',   cashMult: 1.0,  chairThresh: 100000, shortMult: 1.3, marginMult: 0.5, handSize: 10 },
  { id: 'arbitrageur', rank: 9,  icon: '⚡', name: 'Arbitrageur', short: 'Arb',      perk: '1 Free Card Redraw per period',             drawback: 'Plays with 9-card hand', cashMult: 1.0,  chairThresh: 100000, shortMult: 1.0, marginMult: 1.0, handSize: 9  },
  { id: 'tape_reader', rank: 12, icon: '👁️', name: 'Tape Reader', short: 'Reader',   perk: 'Auto-peeks 1 rival top card each period',   drawback: 'Starts with −10% cash',  cashMult: 0.90, chairThresh: 100000, shortMult: 1.0, marginMult: 1.0, handSize: 10 }
];
const BROKER_ARCHETYPE_MAP = Object.fromEntries(BROKER_ARCHETYPES.map(a => [a.id, a]));

const ASCENSION_LEVELS = [
  { level: 0,  short: 'A0',  title: 'Standard Floor',    desc: 'No Ascension constraints active.' },
  { level: 1,  short: 'A1',  title: 'Brokerage & STT',   desc: '2% Brokerage/STT fee locked ON for all trades.' },
  { level: 2,  short: 'A2',  title: 'Tight Float',       desc: 'Bank share pools shrunk by 20% (earlier squeezes).' },
  { level: 3,  short: 'A3',  title: 'Debt Spiral',       desc: 'Consecutive Margin rounds escalate 10% → 15% → 25%.' },
  { level: 4,  short: 'A4',  title: 'Live Friction',     desc: 'Intraday Slippage & Sector Contagion forced ON.' },
  { level: 5,  short: 'A5',  title: 'Capital Calls',     desc: 'Stocks closing ≤₹25 charge ₹5/sh or dilute 25%.' },
  { level: 6,  short: 'A6',  title: 'Hidden Debt Floor', desc: '1 random stock goes bankrupt at ₹15 instead of ₹0.' },
  { level: 7,  short: 'A7',  title: 'Bearish Cycles',    desc: 'Market Regimes forced ON & skewed toward Sell-Offs.' },
  { level: 8,  short: 'A8',  title: 'Hostile Syndicate', desc: 'AI Chairmen target your best green card when you lead.' },
  { level: 9,  short: 'A9',  title: 'Decoy Wire',        desc: '1 card in your hand each round secretly flips as ₹0.' },
  { level: 10, short: 'A10', title: 'Dalal Nightmare',   desc: '10% Wealth Tax on idle cash >₹3L every 3rd period.' }
];

const MATCH_MANDATES = [
  {
    id: 'SECTOR_EMPIRE', icon: '🏭', title: 'Sector Baron', bonus: 500000,
    desc: 'Finish holding 2+ share blocks (20K+) in the same sector.',
    check: (s, p) => {
      const bySec = {};
      s.activeCompanyIds.forEach(cid => {
        if ((p.positions[cid]?.shares || 0) >= 20000) {
          const sec = s.companies[cid]?.sector || 'Other';
          bySec[sec] = (bySec[sec] || 0) + 1;
        }
      });
      return Object.values(bySec).some(c => c >= 2);
    }
  },
  {
    id: 'ALL_IN_BULL', icon: '🔥', title: 'Fully Deployed', bonus: 500000,
    desc: 'End the match with ≤₹1,00,000 idle cash & positive ROI.',
    check: (s, p, eng) => p.cash <= 100000 && eng.getPlayerNetWorth(p) > p.startingCash
  },
  {
    id: 'BOARDROOM_COUP', icon: '👑', title: 'Boardroom Raider', bonus: 600000,
    desc: 'Hold at least 1 Chairman seat at Endgame (or seize one from a rival).',
    check: (s, p) => s.activeCompanyIds.some(cid => s.companies[cid]?.chairmanIdx === p.idx) || !!(s.matchMetrics?.hostileTakeover)
  },
  {
    id: 'DIVERSIFIED_FUND', icon: '📊', title: 'Index Architect', bonus: 500000,
    desc: 'Finish holding positions (10K+ each) in 4 or more stocks.',
    check: (s, p) => s.activeCompanyIds.filter(cid => (p.positions[cid]?.shares || 0) >= 10000).length >= 4
  },
  {
    id: 'STEEL_NERVES', icon: '🛡️', title: 'Zero-Debt Discipline', bonus: 450000,
    desc: 'Finish with zero unpaid Margin debt and +25% or higher ROI.',
    check: (s, p, eng) => (p.loan || 0) === 0 && ((eng.getPlayerNetWorth(p) - p.startingCash) / Math.max(1, p.startingCash)) >= 0.25
  },
  {
    id: 'BLUE_CHIP_VAULT', icon: '🏛️', title: 'Blue-Chip Fortress', bonus: 500000,
    desc: 'Finish holding ₹4,00,000+ in value of any single company.',
    check: (s, p) => s.activeCompanyIds.some(cid => ((p.positions[cid]?.shares || 0) * (s.companies[cid]?.price || 0)) >= 400000)
  }
];
const MATCH_MANDATE_MAP = Object.fromEntries(MATCH_MANDATES.map(m => [m.id, m]));

function getMacroNiftyPct(macro) {
  if (!macro) return 0;
  if (macro.target === 'all') return macro.delta > 0 ? 7 : -10;
  if (macro.target === 'tier') return macro.delta > 0 ? 4 : -6;
  if (macro.target === 'sector') return macro.delta > 0 ? 3 : -5;
  if (macro.target === 'gold_only') return -5;
  return 0;
}

const RUMOR_TEMPLATES = [
  { bullTitle: 'Blockbuster Q4 Earnings Leak',   bearTitle: 'Auditor Resignation & SEBI Probe' },
  { bullTitle: 'Mega Export Order Confirmed',    bearTitle: 'Promoter Pledge Margin Default' },
  { bullTitle: 'Global Sovereign Fund Buy-In',   bearTitle: 'GST Raid & Revenue Restatement' },
  { bullTitle: 'Breakthrough Patent Approval',   bearTitle: 'Regulatory Ban & Whistleblower' }
];



const SCENARIO_PRESETS = {
  classic: {
    id: 'classic', icon: '🏛️', title: 'Custom Floor', short: 'Custom',
    desc: 'Standard rules with your chosen toggles'
  },
  bull1992: {
    id: 'bull1992', icon: '🐂', title: '1992 Bull Run', short: '1992 Bull',
    desc: '1.5× price swings · 8 stocks · 8 rnds · Macro + Wilds ON',
    apply: {
      preset: 'balanced8', totalPeriods: 8, startingCash: 500000, turnsPerRound: 3,
      volatilityMult: 1.5, bearTilt: false, bullTilt: false, wildPackEnabled: true,
      goldEnabled: false, macroEnabled: true, marginEnabled: false
    }
  },
  crash2008: {
    id: 'crash2008', icon: '📉', title: '2008 Crash Survival', short: '2008 Crash',
    desc: 'Bear-heavy deck · Gold + Macro + Margin ON',
    apply: {
      preset: 'balanced8', totalPeriods: 8, startingCash: 500000, turnsPerRound: 3,
      volatilityMult: 1.0, bearTilt: true, bullTilt: false, wildPackEnabled: true,
      goldEnabled: true, macroEnabled: true, marginEnabled: true
    }
  },
  penny1l: {
    id: 'penny1l', icon: '🪙', title: 'Penny Millionaire', short: 'Penny ₹1L',
    desc: '₹1L start · Penny 8 · 10 rnds · Margin ON',
    apply: {
      preset: 'penny8', totalPeriods: 10, startingCash: 100000, turnsPerRound: 3,
      volatilityMult: 1.0, bearTilt: false, bullTilt: false, wildPackEnabled: true,
      goldEnabled: false, macroEnabled: false, marginEnabled: true
    }
  },
  blitz5: {
    id: 'blitz5', icon: '⚡', title: '5-Round Blitz', short: '5-Rnd Blitz',
    desc: '6 stocks · 5 rnds · 2 turns/rnd (fast 5-min game)',
    apply: {
      preset: 'classic6', totalPeriods: 5, startingCash: 500000, turnsPerRound: 2,
      volatilityMult: 1.0, bearTilt: false, bullTilt: false, wildPackEnabled: true,
      goldEnabled: false, macroEnabled: true, marginEnabled: false
    }
  },
  lib1991: {
    id: 'lib1991', icon: '🇮🇳', title: '1991 Liberalization', short: '1991 Boom',
    desc: '₹3L start · Blue/Mid-Caps · Bull-biased deck · Macro ON',
    apply: {
      preset: 'bankInfra8', totalPeriods: 8, startingCash: 300000, turnsPerRound: 3,
      volatilityMult: 1.0, bearTilt: false, bullTilt: true, wildPackEnabled: true,
      goldEnabled: false, macroEnabled: true, marginEnabled: false
    }
  },
  covid2020: {
    id: 'covid2020', icon: '🦠', title: '2020 COVID V-Crash', short: '2020 V-Crash',
    desc: '1.5× volatility · Tech & Digital 8 · 10 rnds · Gold + Macro ON',
    apply: {
      preset: 'tech8', totalPeriods: 10, startingCash: 500000, turnsPerRound: 3,
      volatilityMult: 1.5, bearTilt: false, bullTilt: false, wildPackEnabled: true,
      goldEnabled: true, macroEnabled: true, marginEnabled: false
    }
  },
  leverageKing: {
    id: 'leverageKing', icon: '🏦', title: 'Leverage King', short: 'Leverage ₹2L',
    desc: '₹2L start · 6 stocks · Margin ON · Big Bull AI',
    apply: {
      preset: 'classic6', totalPeriods: 8, startingCash: 200000, turnsPerRound: 3,
      volatilityMult: 1.0, bearTilt: false, bullTilt: false, wildPackEnabled: true,
      goldEnabled: false, macroEnabled: true, marginEnabled: true, difficulty: 'bigbull'
    }
  },
  boardroomBrawl: {
    id: 'boardroomBrawl', icon: '👑', title: 'Boardroom Brawl', short: 'Boardroom',
    desc: '₹10L start · 6 stocks · 8 rnds · Fast Chairman & Veto wars',
    apply: {
      preset: 'classic6', totalPeriods: 8, startingCash: 1000000, turnsPerRound: 3,
      volatilityMult: 1.0, bearTilt: false, bullTilt: false, wildPackEnabled: true,
      goldEnabled: false, macroEnabled: false, marginEnabled: false
    }
  }
};

const WILD_CATEGORIES = [
  { id: 'sabotage',  icon: '⚔️', title: 'Sabotage & Raids',    badgeCls: 'bg-rose-100 text-rose-900 border-rose-400/60',          hdrCls: 'text-rose-800' },
  { id: 'defense',   icon: '🛡️', title: 'Defense & Veto',      badgeCls: 'bg-sky-100 text-sky-900 border-sky-400/60',             hdrCls: 'text-sky-800' },
  { id: 'execution', icon: '⚡', title: 'Execution & Tempo',   badgeCls: 'bg-emerald-100 text-emerald-900 border-emerald-400/60', hdrCls: 'text-emerald-800' },
  { id: 'corporate', icon: '📊', title: 'Corporate & Market',  badgeCls: 'bg-amber-100 text-amber-950 border-amber-500/60',       hdrCls: 'text-amber-900' },
  { id: 'intel',     icon: '🕵️', title: 'Intel & Mind Games',  badgeCls: 'bg-purple-100 text-purple-900 border-purple-400/60',    hdrCls: 'text-purple-800' }
];
const WILD_CATEGORY_MAP = Object.fromEntries(WILD_CATEGORIES.map(c => [c.id, c]));

const RETIRED_WILD_MIGRATION = {
  DELISTING_SQUEEZE: 'SEBI_ASM_LOCK',
  DIVIDEND_PAYOUT:   'REVERSE_SPLIT',
  IPO_ALLOTMENT:     'OFS_DISCOUNT',
  MERGER_SWAP:       'COPYCAT_ORDER'
};

const TRUMP_DEFS = {
  // --- 7 CLASSIC BASE TRUMPS (Always On) ---
  RIGHTS_ISSUE: {
    id: 'RIGHTS_ISSUE', category: 'classic', icon: '📜', title: 'Rights Issue', short: '+50% Free', count: 2,
    targetType: 'company',
    desc: 'Pick 1 company → ALL shareholders receive +50% FREE bonus shares (1 per 2 held, rounded down to 1K lots), lowering your Avg Buy cost!'
  },
  SHARE_SUSPENDED: {
    id: 'SHARE_SUSPENDED', category: 'classic', icon: '❄️', title: 'Share Suspended', short: 'Freeze Price', count: 2,
    targetType: 'company',
    desc: 'Pick 1 company → freezes its share price at opening price for this Bargain Period. All price cards for it are ignored at settlement.'
  },
  LOAN_MATURED: {
    id: 'LOAN_MATURED', category: 'classic', icon: '💵', title: 'Loan Stocks Matured', short: '+₹1,00,000', count: 2,
    targetType: 'none',
    desc: 'Collect ₹1,00,000 in crisp Indian Rupee banknotes directly from the Bank immediately.'
  },
  CURRENCY_PLUS: {
    id: 'CURRENCY_PLUS', category: 'classic', icon: '📈', title: 'Currency +10%', short: 'Own Cash +10%', count: 2,
    targetType: 'none',
    desc: 'Collect +10% of YOUR OWN current liquid cash from the Bank (rounded to nearest ₹1,000). Best played when sitting on a big cash stack!'
  },
  CURRENCY_MINUS: {
    id: 'CURRENCY_MINUS', category: 'classic', icon: '📉', title: 'Currency -10%', short: 'Rival Cash -10%', count: 2,
    targetType: 'rival',
    desc: 'Target ANY RIVAL → they immediately forfeit 10% of their current liquid cash to the Bank (rounded to nearest ₹1,000).'
  },
  DEBENTURE: {
    id: 'DEBENTURE', category: 'classic', icon: '🛡️', title: 'Debenture', short: 'Bankruptcy Shield', count: 1,
    targetType: 'none',
    desc: 'Retainable Insurance! Store in your Active Vault across rounds. If any company you own goes bankrupt (₹0), claim it within 2 rounds to recover 100% of your cost basis!'
  },
  OPTION_CONTRACT: {
    id: 'OPTION_CONTRACT', category: 'classic', icon: '📑', title: 'Option Contract', short: '3-Rnd Price Lock', count: 1,
    targetType: 'company',
    desc: 'Retainable Lock! Pick 1 company and lock its current ₹ price for 3 rounds in your Vault. Exercise anytime on your turn to Buy up to 25K or Sell ALL your shares at the locked price!'
  },

  // --- 25 ZERO-OVERLAP WILD CARDS (5 Categories × 5 Cards Each) ---
  // 1. ⚔️ SABOTAGE & RAIDS (5)
  HOSTILE_BLOCK: {
    id: 'HOSTILE_BLOCK', category: 'wild', group: 'sabotage', icon: '🦈', title: 'Hostile Block Deal', short: 'Force-Buy 20K', count: 1,
    targetType: 'company_rival_held',
    desc: 'Pick 1 company held by a rival → force-buy up to 20,000 shares directly from its Chairman/largest rival holder at market price (even if Bank pool is empty!).'
  },
  IT_RAID: {
    id: 'IT_RAID', category: 'wild', group: 'sabotage', icon: '💸', title: 'IT / ED Raid', short: '5% Leader Tax', count: 1,
    targetType: 'none',
    desc: 'Targets the #1 Net Worth rival leader → levies an immediate 5% Net Worth tax (paid from cash, or auto-liquidates shares if short).'
  },
  PROMOTER_FREEZE: {
    id: 'PROMOTER_FREEZE', category: 'wild', group: 'sabotage', icon: '🔒', title: 'Promoter Freeze', short: 'Skip Rival Turn', count: 1,
    targetType: 'rival',
    desc: 'SEBI Account Freeze! Pick 1 rival → their trading account is frozen on their very next turn (forced Pass).'
  },
  SEBI_ASM_LOCK: {
    id: 'SEBI_ASM_LOCK', category: 'wild', group: 'sabotage', icon: '🚨', title: 'SEBI ASM Lock', short: 'Block All Buys', count: 1,
    targetType: 'company',
    desc: 'Places 1 stock under SEBI Additional Surveillance Measure for this period — blocks ALL further BUY orders on it (sells still allowed), freezing boardroom chases!'
  },
  PLEDGE_INVOCATION: {
    id: 'PLEDGE_INVOCATION', category: 'wild', group: 'sabotage', icon: '🧲', title: 'Pledge Invocation', short: 'Force ₹1L Debt', count: 1,
    targetType: 'rival',
    desc: 'Target a rival → if carrying Margin Debt, forces an immediate ₹1L loan repayment (cash or forced share sale); if debt-free, levies a ₹40K SEBI collateral penalty!'
  },

  // 2. 🛡️ DEFENSE & VETO (5)
  CIRCUIT_BREAKER: {
    id: 'CIRCUIT_BREAKER', category: 'wild', group: 'defense', icon: '⚡', title: 'SEBI Circuit Breaker', short: 'Cap ±₹15', count: 1,
    targetType: 'company',
    desc: 'Pick 1 company → caps its net price movement this round to ±₹15 max (⚡ ±15 CAP). Protects against crashes or spoils a rival moonshot.'
  },
  STOP_LOSS: {
    id: 'STOP_LOSS', category: 'wild', group: 'defense', icon: '🛡️', title: 'Stop-Loss Order', short: '3-Rnd Crash Exit', count: 1,
    targetType: 'company',
    desc: 'Vaultable Shield (3 rounds)! If the chosen stock drops ₹15 or more at Showdown, your shares auto-sell at Opening Price before the crash hits!'
  },
  PROXY_VOTE: {
    id: 'PROXY_VOTE', category: 'wild', group: 'defense', icon: '⚖️', title: 'Proxy Vote', short: 'Free Veto Seat', count: 1,
    targetType: 'company',
    desc: 'Pick 1 company → grants you 1 full Showdown Veto on that company this round, even if you hold zero shares!'
  },
  POISON_PILL: {
    id: 'POISON_PILL', category: 'wild', group: 'defense', icon: '🧪', title: 'Poison Pill', short: '2-Rnd Reflect Trap', count: 1,
    targetType: 'none',
    desc: 'Vaultable Counter-Trap (2 rounds)! Automatically blocks and REFLECTS the next Hostile Block, Promoter Freeze, Currency −10%, Pledge Invocation, or Rumor Mill aimed at you!'
  },
  GOLDEN_SHARE: {
    id: 'GOLDEN_SHARE', category: 'wild', group: 'defense', icon: '🏛️', title: 'Golden Share', short: '+1 Veto Tier & Lock', count: 1,
    targetType: 'company_owned',
    desc: 'Pick 1 company you hold → upgrades your Showdown veto by +1 tier this period (None→VP, VP→Director, Director→Chairman) and blocks Hostile Block steals on it!'
  },

  // 3. ⚡ EXECUTION & TEMPO (5)
  DOUBLE_ACTION: {
    id: 'DOUBLE_ACTION', category: 'wild', group: 'execution', icon: '⚡', title: 'Double Action', short: '2 Moves Now', count: 1,
    targetType: 'none',
    desc: 'Flash Order! Immediately take 2 consecutive moves on this turn (e.g., dump a crashing stock and buy into a surging one before rivals react).'
  },
  DARK_POOL: {
    id: 'DARK_POOL', category: 'wild', group: 'execution', icon: '🕵️', title: 'Dark Pool Trade', short: 'Stealth 25K', count: 1,
    targetType: 'dark_pool',
    desc: 'Buy or sell up to 25,000 shares completely OFF the Floor Tape — rivals and AI bots cannot see your move or read your signal!'
  },
  TENDER_BUYBACK: {
    id: 'TENDER_BUYBACK', category: 'wild', group: 'execution', icon: '💰', title: 'Tender Buyback', short: 'Sell 20K @ +25%', count: 1,
    targetType: 'company_owned',
    desc: 'Pick 1 company you own → sell up to 20,000 shares back to the company at +25% above current market price (instant SEBI premium exit!).'
  },
  COPYCAT_ORDER: {
    id: 'COPYCAT_ORDER', category: 'wild', group: 'execution', icon: '🪞', title: 'Copycat Order', short: 'Mirror Last Trade', count: 1,
    targetType: 'none',
    desc: 'Mirrors the last public BUY or SELL on the Floor Tape (up to 25K shares) at its original execution price — bypassing any Intraday Slippage that moved the price afterward!'
  },
  OFS_DISCOUNT: {
    id: 'OFS_DISCOUNT', category: 'wild', group: 'execution', icon: '🏷️', title: 'OFS Floor Discount', short: 'Buy 25K @ −15%', count: 1,
    targetType: 'company',
    desc: 'Offer for Sale! Pick any stock where the Bank holds ≥40% of its pool → buy up to 25,000 shares at a −15% discount (min −₹5/sh off market price)!'
  },

  // 4. 📊 CORPORATE & MARKET (5)
  STOCK_SPLIT: {
    id: 'STOCK_SPLIT', category: 'wild', group: 'corporate', icon: '✂️', title: 'Stock Split (2:1)', short: '2× Shares, ½ ₹', count: 1,
    targetType: 'company',
    desc: 'Pick 1 company (price ≥ ₹10) → doubles every shareholder’s shares & halves its price (nearest ₹5, min ₹5), instantly updating VP, Director & Chairman seats!'
  },
  QIP_ANCHOR: {
    id: 'QIP_ANCHOR', category: 'wild', group: 'corporate', icon: '🏦', title: 'QIP / Anchor Buy', short: '−50% Pool & +₹10', count: 1,
    targetType: 'company',
    desc: 'Pick 1 company → institutional buyers absorb 50% of remaining Bank shares and immediately boost its live price by +₹10!'
  },
  SHORT_SELL: {
    id: 'SHORT_SELL', category: 'wild', group: 'corporate', icon: '📉', title: 'Short Sell Ticket', short: 'Short up to 20K', count: 1,
    targetType: 'company_qty',
    desc: 'Pick 1 company & quantity (up to 20K) → short at current market price (📉 SHORT). Auto-covers at settlement: profit if price drops, pay if it rallies!'
  },
  REVERSE_SPLIT: {
    id: 'REVERSE_SPLIT', category: 'wild', group: 'corporate', icon: '📐', title: 'Reverse Split (1:2)', short: '½ Shares, 2× ₹', count: 1,
    targetType: 'company',
    desc: 'Pick 1 company → halves every shareholder’s share count and doubles its live price (max ₹400), instantly kicking rivals below VP / Director / Chairman thresholds!'
  },
  SECTOR_ROTATION: {
    id: 'SECTOR_ROTATION', category: 'wild', group: 'corporate', icon: '🔄', title: 'Sector Rotation', short: '−₹10 Top / +₹10 Low', count: 1,
    targetType: 'sector',
    desc: 'Pick 1 sector with 2+ stocks on the board → shifts −₹10 off the highest-priced stock in that sector and adds +₹10 to the lowest-priced peer!'
  },

  // 5. 🕵️ INTEL & MIND GAMES (5)
  INSIDER_PEEK: {
    id: 'INSIDER_PEEK', category: 'wild', group: 'intel', icon: '🕵️', title: 'Insider Peek', short: 'See 2 Rival Cards', count: 1,
    targetType: 'rival',
    desc: 'Pick 1 rival → secretly reveal 2 random cards from their current hand (plus verify 1 Hot Rumor if active) and log them in your private Intel tray.'
  },
  RUMOR_MILL: {
    id: 'RUMOR_MILL', category: 'wild', group: 'intel', icon: '🔀', title: 'Rumor Mill', short: 'Swap 2 Cards', count: 1,
    targetType: 'rival',
    desc: 'Pick 1 rival → randomly swap up to 2 price cards between your hand and theirs. Dump Bear cards or fish for Bull cards!'
  },
  WHISTLEBLOWER_LEAK: {
    id: 'WHISTLEBLOWER_LEAK', category: 'wild', group: 'intel', icon: '📢', title: 'Whistleblower Leak', short: 'Expose Top Card', count: 1,
    targetType: 'rival',
    desc: 'Pick 1 rival → publicly exposes their single largest price card on the Floor Tape for the entire table (and exposes any Hot Rumor they verified)!'
  },
  FAKE_ORDER_BLUFF: {
    id: 'FAKE_ORDER_BLUFF', category: 'wild', group: 'intel', icon: '🎭', title: 'Fake Order Bluff', short: 'Ghost 30K Tape', count: 1,
    targetType: 'fake_order',
    desc: 'Prints a fake 30K BUY or SELL on the Floor Tape for ₹0 cost — tricking adaptive AI bots (Syndicate / Dalal God) and rivals into piling into your trap stock!'
  },
  GREY_MARKET_SNIPE: {
    id: 'GREY_MARKET_SNIPE', category: 'wild', group: 'intel', icon: '🔁', title: 'Grey Market Snipe', short: 'Swap From Deck', count: 1,
    targetType: 'grey_market',
    desc: 'Peek the top 3 spare-deck cards for this period, pick 1 to swap into your hand, and discard 1 unwanted card from your hand!'
  }
};

const CLASSIC_IDS = Object.values(TRUMP_DEFS).filter(t => t.category === 'classic').map(t => t.id);
const WILD_IDS = Object.values(TRUMP_DEFS).filter(t => t.category === 'wild').map(t => t.id);
const WILD_MAX_SLOTS = 6;
const DEFAULT_WILD_IDS = ['CIRCUIT_BREAKER', 'STOCK_SPLIT', 'HOSTILE_BLOCK', 'INSIDER_PEEK', 'SHORT_SELL', 'DOUBLE_ACTION'];

function sanitizeWildIds(ids, maxSlots = 7) {
  if (!Array.isArray(ids)) return [...DEFAULT_WILD_IDS];
  const out = [];
  ids.forEach(raw => {
    const mapped = TRUMP_DEFS[raw] && TRUMP_DEFS[raw].category === 'wild'
      ? raw
      : (RETIRED_WILD_MIGRATION[raw] || null);
    if (mapped && TRUMP_DEFS[mapped] && !out.includes(mapped)) out.push(mapped);
  });
  return out.length > 0 ? out.slice(0, maxSlots) : [...DEFAULT_WILD_IDS].slice(0, maxSlots);
}

const WILD_DECK_PRESETS = {
  balanced6:  { label: '⚖️ Balanced',   ids: ['HOSTILE_BLOCK', 'POISON_PILL', 'DOUBLE_ACTION', 'REVERSE_SPLIT', 'INSIDER_PEEK', 'STOP_LOSS'] },
  classic6:   { label: '🎩 Classic 6',  ids: ['CIRCUIT_BREAKER', 'STOCK_SPLIT', 'HOSTILE_BLOCK', 'INSIDER_PEEK', 'SHORT_SELL', 'DOUBLE_ACTION'] },
  chaos6:     { label: '🔥 Chaos 6',    ids: ['SEBI_ASM_LOCK', 'PLEDGE_INVOCATION', 'RUMOR_MILL', 'PROMOTER_FREEZE', 'IT_RAID', 'REVERSE_SPLIT'] },
  boardroom6: { label: '👑 Boardroom',  ids: ['GOLDEN_SHARE', 'PROXY_VOTE', 'HOSTILE_BLOCK', 'SEBI_ASM_LOCK', 'REVERSE_SPLIT', 'QIP_ANCHOR'] },
  tactical6:  { label: '⚡ Tactical',   ids: ['DOUBLE_ACTION', 'OFS_DISCOUNT', 'COPYCAT_ORDER', 'DARK_POOL', 'TENDER_BUYBACK', 'STOP_LOSS'] },
  mindgames6: { label: '🕵️ Mind Games', ids: ['WHISTLEBLOWER_LEAK', 'FAKE_ORDER_BLUFF', 'GREY_MARKET_SNIPE', 'INSIDER_PEEK', 'RUMOR_MILL', 'POISON_PILL'] }
};

const BANKNOTES = [
  { denom: 500000, label: '₹5,00,000', short: '₹5L',  bg: 'linear-gradient(135deg, #B58932 0%, #8A641E 100%)', text: '#FFF9E8' },
  { denom: 100000, label: '₹1,00,000', short: '₹1L',  bg: 'linear-gradient(135deg, #683B7A 0%, #4A2758 100%)', text: '#F9EEFF' },
  { denom: 50000,  label: '₹50,000',   short: '₹50K', bg: 'linear-gradient(135deg, #1E776B 0%, #14534B 100%)', text: '#E7FFF9' },
  { denom: 10000,  label: '₹10,000',   short: '₹10K', bg: 'linear-gradient(135deg, #BD5B28 0%, #8E4018 100%)', text: '#FFF2EA' },
  { denom: 5000,   label: '₹5,000',    short: '₹5K',  bg: 'linear-gradient(135deg, #2B599C 0%, #1D3E6E 100%)', text: '#EAF3FF' },
  { denom: 1000,   label: '₹1,000',    short: '₹1K',  bg: 'linear-gradient(135deg, #9C4A54 0%, #73313A 100%)', text: '#FFEDF0' }
];

const AI_PROFILES = [
  { name: 'Vikram',    tag: 'The Shark',          icon: '🦈', style: 'bigbull' },
  { name: 'Meera',     tag: 'The Analyst',        icon: '📐', style: 'quant' },
  { name: 'Kabir',     tag: 'The Bluffer',        icon: '🎭', style: 'operator' },
  { name: 'Ananya',    tag: 'The Value Hunter',   icon: '💎', style: 'valueshark' },
  { name: 'Rohan',     tag: 'The Tape Rider',     icon: '🚀', style: 'tapereader' },
  { name: 'Priya',     tag: 'The Contrarian',     icon: '⚡', style: 'contrarian' },
  { name: 'Dev',       tag: 'Boardroom Boss',     icon: '🐂', style: 'boardroom' },
  { name: 'Aarav',     tag: 'Flash Jobber',       icon: '🔥', style: 'bigbull' },
  { name: 'Nisha',     tag: 'Chairman Hunter',    icon: '👑', style: 'boardroom' },
  { name: 'Siddharth', tag: 'Deep Value',         icon: '🏛️', style: 'valueshark' },
  { name: 'Kavya',     tag: 'Momentum Queen',     icon: '📈', style: 'tapereader' },
  { name: 'Arjun',     tag: 'Short Specialist',   icon: '📉', style: 'contrarian' },
  { name: 'Tara',      tag: 'Dark Pool Ace',      icon: '🕵️', style: 'operator' },
  { name: 'Vivek',     tag: 'Risk Quant',         icon: '🧮', style: 'quant' }
];

const DIFFICULTY_META = {
  casual:    { id: 'casual',    label: 'Casual (Undo)',  short: 'Cas',  badge: 'Casual',    rank: 1, cls: 'bg-emerald-700 text-white' },
  pro:       { id: 'pro',       label: 'Dalal St. Pro',  short: 'Pro',  badge: 'Pro',       rank: 2, cls: 'bg-[#C59B43] text-[#1C1917]' },
  bigbull:   { id: 'bigbull',   label: 'Big Bull 🔥',    short: 'Bull', badge: 'Big Bull',  rank: 3, cls: 'bg-rose-700 text-white' },
  syndicate: { id: 'syndicate', label: '🦈 Syndicate',   short: 'Synd', badge: 'Syndicate', rank: 4, cls: 'bg-purple-700 text-white' },
  dalalgod:  { id: 'dalalgod',  label: '👁️ Dalal God',   short: 'God',  badge: 'Dalal God', rank: 5, cls: 'bg-zinc-950 text-[#FFE58F] border border-[#E2C070]' }
};

const SPEED_CONFIG = {
  0.5: { label: '0.5×', mult: 1.6 },
  1:   { label: '1×',   mult: 1.0 },
  2:   { label: '2×',   mult: 0.5 },
  4:   { label: '⚡',   mult: 0.2 }
};

const VP_THRESHOLD = 25000;
const DIRECTOR_THRESHOLD = 50000;
const CHAIRMAN_THRESHOLD = 100000;

function getVpHalvedDelta(delta) {
  if (!delta) return 0;
  return Math.trunc((delta / 2) / 5) * 5;
}
const LOT_SIZE = 1000;
const MARGIN_STEP = 50000;
const MARGIN_LTV = 0.5;
const MARGIN_INTEREST_RATE = 0.10;

// ========================================================================
// 2. UTILITIES & SEEDED DAILY MARKET PRNG (MULBERRY32)
// ========================================================================
function formatINR(amount, compact = false) {
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(Math.round(amount));
  if (compact) {
    if (abs >= 10000000) return `${sign}₹${(abs / 10000000).toFixed(2)} Cr`;
    if (abs >= 100000) return `${sign}₹${(abs / 100000).toFixed(2)} L`;
    if (abs >= 1000) return `${sign}₹${(abs / 1000).toFixed(1)}K`;
    return `${sign}₹${abs}`;
  }
  return `${sign}₹${abs.toLocaleString('en-IN')}`;
}

function formatShares(n) {
  if (!n) return '0';
  if (n >= 900000000) return '∞';
  if (n >= 100000) return `${(n / 1000).toFixed(0)}K`;
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K`;
  return String(n);
}

function breakIntoNotes(cash) {
  let rem = Math.max(0, Math.floor(cash / 1000) * 1000);
  const out = [];
  for (const note of BANKNOTES) {
    const c = Math.floor(rem / note.denom);
    if (c > 0) {
      out.push({ ...note, count: c });
      rem -= c * note.denom;
    }
  }
  return out;
}

function breakIntoCerts(shares) {
  let rem = Math.max(0, Math.floor(shares / 1000) * 1000);
  const out = [];
  for (const d of [50000, 10000, 5000, 1000]) {
    const c = Math.floor(rem / d);
    if (c > 0) {
      out.push({ denom: d, label: `${d / 1000}K`, count: c });
      rem -= c * d;
    }
  }
  return out;
}

function formatTimeAgo(ts) {
  if (!ts) return 'recently';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 45) return 'just now';
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function getLocalDateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatDailyDateLabel(dateKey) {
  const parts = String(dateKey || getLocalDateKey()).split('-').map(Number);
  const dt = new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
  return dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function hashStringToUint32(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h || 0x9e3779b9;
}

function mulberry32Step(seed) {
  let t = (seed + 0x6D2B79F5) >>> 0;
  const nextSeed = t;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  const value = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  return { value, nextSeed };
}

function createLocalRng(seedStr) {
  let state = hashStringToUint32(seedStr);
  return () => {
    const step = mulberry32Step(state);
    state = step.nextSeed;
    return step.value;
  };
}

function seededShuffle(list, rng) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getDailyMarketConfig(dateKey = getLocalDateKey()) {
  const seedStr = `DALAL-MARKET-${dateKey}`;
  const rng = createLocalRng(seedStr);
  const smalls = seededShuffle(COMPANY_ROSTER.filter(c => c.tier === 'small'), rng).slice(0, 3);
  const mids   = seededShuffle(COMPANY_ROSTER.filter(c => c.tier === 'mid'), rng).slice(0, 3);
  const blues  = seededShuffle(COMPANY_ROSTER.filter(c => c.tier === 'blue'), rng).slice(0, 2);
  const activeCompanyIds = [...smalls, ...mids, ...blues].map(c => c.id);
  const botOrder = seededShuffle(AI_PROFILES.map((_, i) => i), rng).slice(0, 5);

  return {
    mode: 'ai',
    playerCount: 6,
    difficulty: 'pro',
    totalPeriods: 10,
    turnsPerRound: 3,
    startingCash: 500000,
    poolMode: 'deep',
    activeCompanyIds,
    wildPackEnabled: true,
    enabledWilds: [...WILD_IDS],
    goldEnabled: false,
    macroEnabled: false,
    marginEnabled: false,
    volatilityMult: 1.0,
    bearTilt: false,
    scenarioId: 'daily',
    names: ['You', 'Player 2', 'Player 3', 'Player 4', 'Player 5', 'Player 6'],
    avatars: ['🎩', '🦁', '🚀', '💎', '👑', '🦊'],
    isDaily: true,
    dailyDate: dateKey,
    seedStr,
    botProfileIndices: botOrder
  };
}

// ========================================================================
// 3. SoundFX & Haptics
// ========================================================================
const SoundFX = {
  enabled: true,
  pack: 'classic', // 'classic' | 'quiet' | 'off'
  ctx: null,
  vol() { return this.pack === 'quiet' ? 0.35 : 1.0; },
  setPack(p) {
    this.pack = ['classic', 'quiet', 'off'].includes(p) ? p : 'classic';
    this.enabled = this.pack !== 'off';
  },
  init() {
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (this.ctx.state === 'suspended') this.ctx.resume();
  },
  playCardFlick() {
    if (!this.enabled) return;
    try {
      this.init();
      const now = this.ctx.currentTime;
      const buf = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.05, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.3));
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1850, now);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.2 * this.vol(), now);
      src.connect(filter); filter.connect(gain); gain.connect(this.ctx.destination);
      src.start(now);
    } catch (e) {}
  },
  playNoteRustle() {
    if (!this.enabled) return;
    try {
      this.init();
      const now = this.ctx.currentTime;
      const buf = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.12, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.sin((i / data.length) * Math.PI);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(2400, now);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.11 * this.vol(), now);
      src.connect(filter); filter.connect(gain); gain.connect(this.ctx.destination);
      src.start(now);
    } catch (e) {}
  },
  playChipClack() {
    if (!this.enabled) return;
    try {
      this.init();
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1150, now);
      osc.frequency.exponentialRampToValueAtTime(380, now + 0.05);
      gain.gain.setValueAtTime(0.2 * this.vol(), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.065);
    } catch (e) {}
  },
  playGavel() {
    if (!this.enabled) return;
    try {
      this.init();
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(70, now + 0.12);
      gain.gain.setValueAtTime(0.18 * this.vol(), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.15);
    } catch (e) {}
  },
  playPegSlide() {
    if (!this.enabled) return;
    try {
      this.init();
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(720, now + 0.08);
      gain.gain.setValueAtTime(0.11 * this.vol(), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.095);
    } catch (e) {}
  },
  playBell() {
    if (!this.enabled) return;
    try {
      this.init();
      const now = this.ctx.currentTime;
      [880, 1318.5, 1760].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime((idx === 0 ? 0.12 : 0.045) * this.vol(), now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.68);
        osc.connect(gain); gain.connect(this.ctx.destination);
        osc.start(now); osc.stop(now + 0.7);
      });
    } catch (e) {}
  },
  playAchievement() {
    if (!this.enabled) return;
    try {
      this.init();
      const now = this.ctx.currentTime;
      [587.33, 880, 1174.66].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.11, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.32);
        osc.connect(gain); gain.connect(this.ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.34);
      });
    } catch (e) {}
  }
};

const Haptics = {
  enabled: true,
  isSupported() {
    return typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';
  },
  isIOS() {
    if (typeof navigator === 'undefined') return false;
    return (/iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  },
  triggerIOSTaptic() {
    try {
      const lbl = document.getElementById('ios-haptic-label');
      if (lbl) lbl.click();
    } catch (e) {}
  },
  shake() {
    try {
      const shell = document.getElementById('app-shell');
      if (!shell) return;
      shell.classList.remove('animate-micro-shake');
      void shell.offsetWidth;
      shell.classList.add('animate-micro-shake');
      setTimeout(() => shell.classList.remove('animate-micro-shake'), 260);
    } catch (e) {}
  },
  vibrate(pattern) {
    if (!this.enabled) return false;
    if (this.isSupported()) {
      try { return !!navigator.vibrate(pattern); } catch (e) { return false; }
    }
    if (this.isIOS()) {
      this.triggerIOSTaptic();
      return true;
    }
    return false;
  },
  tap()         { this.vibrate(30); },
  trade()       { this.vibrate(45); },
  chairman()    { this.vibrate([40, 40, 65]); },
  veto()        { this.vibrate([50, 35, 70]); this.shake(); },
  bankrupt()    { this.vibrate([85, 45, 85, 45, 130]); this.shake(); },
  achievement() { this.vibrate([30, 30, 30, 30, 60]); },
  error()       { this.vibrate([55, 30, 55]); this.shake(); },
  test() {
    this.shake();
    if (this.isSupported()) {
      let ok = false;
      try { ok = !!navigator.vibrate([40, 35, 60]); } catch (e) {}
      return {
        mode: 'vibrate',
        ok,
        msg: ok
          ? '📳 Vibrate API returned true (40–60ms). If silent on Chrome Android, Chrome’s <1001ms bug is active — Samsung Internet works now.'
          : '📳 Vibrate API returned false (blocked by browser or system vibration settings).'
      };
    }
    if (this.isIOS()) {
      this.triggerIOSTaptic();
      return {
        mode: 'ios',
        ok: true,
        msg: '📳 iOS Taptic fallback triggered (direct-tap switches active on main action buttons).'
      };
    }
    return {
      mode: 'visual',
      ok: false,
      msg: '📳 Browser has no Vibration API — visual micro-physics active.'
    };
  }
};

// ========================================================================
// 4. GameEngine — PURE SERIALIZABLE STATE, HYBRID SEATS, GOLD, MACRO, MARGIN
// ========================================================================
class GameEngine {
  constructor() {
    this.state = null;
    this.onStateChange = null;
  }

  initGame(config) {
    const {
      mode = 'ai',
      playerCount = 6,
      difficulty = 'pro',
      totalPeriods = 10,
      turnsPerRound = 3,
      startingCash = 500000,
      poolMode = 'deep',
      activeCompanyIds = COMPANY_PRESETS.balanced8,
      wildPackEnabled = true,
      enabledWilds = [...DEFAULT_WILD_IDS],
      goldEnabled = false,
      niftyEnabled = false,
      sectorSynergyEnabled = true,
      chairmanPowerEnabled = true,
      macroEnabled = false,
      marginEnabled = false,
      coachEnabled = false,
      volatilityMult = 1.0,
      bearTilt = false,
      bullTilt = false,
      endlessMode = false,
      endlessTarget = 50000000,
      campaignStageId = null,
      flashNewsEnabled = false,
      blindClosingBell = false,
      regimesEnabled = false,
      slippageEnabled = false,
      contagionEnabled = false,
      realTaxEnabled = false,
      auctionsEnabled = false,
      rumorsEnabled = false,
      maBuyoutsEnabled = false,
      archetypeId = 'classic',
      ascensionLevel = 0,
      mandatesEnabled = true,
      maxWildSlots = 6,
      houseCupMatch = null,
      adaptiveSnapshot = null,
      scenarioId = 'classic',
      names = ['You', 'Player 2', 'Player 3', 'Player 4', 'Player 5', 'Player 6', 'Player 7', 'Player 8'],
      avatars = ['🎩', '🦁', '🚀', '💎', '👑', '🦊', '⚡', '🎯'],
      seats = null,
      isDaily = false,
      dailyDate = null,
      seedStr = null,
      botProfileIndices = null
    } = config;

    const ascLvl = Math.max(0, Math.min(10, Number(ascensionLevel) || 0));
    const effRealTax = !!realTaxEnabled || ascLvl >= 1;
    const effSlippage = !!slippageEnabled || ascLvl >= 4;
    const effContagion = !!contagionEnabled || ascLvl >= 4;
    const effRegimes = !!regimesEnabled || ascLvl >= 7;
    const effectiveSeed = seedStr || generateMatchSeedStr();
    const setupRng = createLocalRng(`${effectiveSeed}-SETUP`);
    const rawMaxShares = poolMode === 'mega' ? 1000000 : poolMode === 'deep' ? 500000 : 200000;
    const maxShares = ascLvl >= 2 ? Math.round((rawMaxShares * 0.8) / LOT_SIZE) * LOT_SIZE : rawMaxShares;
    const companies = {};
    const priceHistory = { 0: {} };
    const debtFloorIdx = ascLvl >= 6 ? Math.floor(setupRng() * activeCompanyIds.length) : -1;

    activeCompanyIds.forEach((id, idx) => {
      const def = COMPANY_MAP[id];
      companies[id] = {
        ...def,
        color: BOARD_PALETTE[idx % BOARD_PALETTE.length],
        glyph: BOARD_GLYPHS[idx % BOARD_GLYPHS.length],
        maxShares,
        price: def.startPrice,
        openPrice: def.startPrice,
        availableShares: maxShares,
        suspended: false,
        asmLocked: false,
        circuitBreaker: false,
        chairmanIdx: null,
        hungBoard: false,
        chairmanPowerUsed: false,
        bankruptcyCount: 0,
        bankruptThisRound: false,
        debtFloor: idx === debtFloorIdx ? 15 : 0
      };
      priceHistory[0][id] = def.startPrice;
    });

    if (goldEnabled) {
      companies.GOLD = {
        ...GOLD_DEF,
        maxShares: 999999999,
        price: GOLD_DEF.startPrice,
        openPrice: GOLD_DEF.startPrice,
        availableShares: 999999999,
        suspended: false,
        asmLocked: false,
        circuitBreaker: false,
        chairmanIdx: null,
        bankruptThisRound: false
      };
      priceHistory[0].GOLD = GOLD_DEF.startPrice;
    }

    if (niftyEnabled) {
      companies.NIFTY = {
        ...NIFTY_DEF,
        maxShares: 999999999,
        price: NIFTY_DEF.startPrice,
        openPrice: NIFTY_DEF.startPrice,
        availableShares: 999999999,
        suspended: false,
        asmLocked: false,
        circuitBreaker: false,
        chairmanIdx: null,
        bankruptThisRound: false
      };
      priceHistory[0].NIFTY = NIFTY_DEF.startPrice;
    }

    const tradeableIds = [...activeCompanyIds];
    if (goldEnabled) tradeableIds.push('GOLD');
    if (niftyEnabled) tradeableIds.push('NIFTY');
    const players = [];
    const chairmanships = {};
    const vetoesUsed = {};
    const marginBorrowed = {};
    const bankruptcyHits = {};
    const trumpsPlayed = {};
    const lowestRank = {};
    const peakRank = {};
    const cardCounts = {};
    const stockBankruptcies = {};
    const stockChairs = {};
    let botCounter = 0;
    const initRng = createLocalRng(`${effectiveSeed}-BOTS`);
    const shuffledBotIds = seededShuffle(Array.from({ length: AI_PROFILES.length }, (_, k) => k), initRng);

    for (let i = 0; i < playerCount; i++) {
      const seatCfg = Array.isArray(seats) && seats[i] ? seats[i] : null;
      const isAI = seatCfg ? (i === 0 ? false : !!seatCfg.isAI) : (mode === 'ai' && i > 0);
      let prof = null;
      let aiDiff = difficulty;

      if (isAI) {
        const pIdx = seatCfg && typeof seatCfg.aiProfileIdx === 'number'
          ? seatCfg.aiProfileIdx % AI_PROFILES.length
          : (Array.isArray(botProfileIndices) && botProfileIndices[botCounter] !== undefined
              ? botProfileIndices[botCounter]
              : shuffledBotIds[botCounter % shuffledBotIds.length]);
        prof = AI_PROFILES[pIdx];
        aiDiff = (seatCfg && seatCfg.aiDifficulty) || difficulty;
        botCounter++;
      }

      const positions = {};
      tradeableIds.forEach(cid => {
        positions[cid] = { shares: 0, totalCost: 0, realizedPnL: 0 };
      });

      const humanName = (seatCfg?.name || names[i] || '').trim() || (i === 0 ? 'You' : `Player ${i + 1}`);
      const humanAvatar = seatCfg?.avatar || avatars[i] || HUMAN_AVATARS[i % HUMAN_AVATARS.length];
      const diffBadge = (DIFFICULTY_META[aiDiff] && DIFFICULTY_META[aiDiff].badge) || 'Pro';

      const pArchId = (!isAI && i === 0 && BROKER_ARCHETYPE_MAP[archetypeId]) ? archetypeId : 'classic';
      const pArch = BROKER_ARCHETYPE_MAP[pArchId] || BROKER_ARCHETYPE_MAP.classic;
      const pStartCash = Math.max(50000, Math.round((startingCash * pArch.cashMult) / 5000) * 5000);
      players.push({
        idx: i,
        name: isAI ? prof.name : humanName,
        isAI,
        archetypeId: pArchId,
        aiStyle: isAI ? prof.style : null,
        aiDifficulty: isAI ? aiDiff : null,
        aiTag: isAI ? `${prof.tag} · ${diffBadge}` : (pArchId !== 'classic' ? `${pArch.icon} ${pArch.name}` : 'Human'),
        icon: isAI ? prof.icon : humanAvatar,
        cash: pStartCash,
        loan: 0,
        loanStreak: 0,
        mulliganUsed: false,
        startingCash: pStartCash,
        positions,
        trades: [],
        hand: [],
        vault: {
          debentures: 0,
          options: [],
          shorts: [],
          stopLosses: [],
          poisonPills: [],
          pendingClaims: [],
          intel: []
        },
        extraActions: 0,
        frozenTurns: 0,
        roundHistory: [
          { round: 0, cash: pStartCash, stockValue: 0, loan: 0, netWorth: pStartCash, investedCost: 0 }
        ],
        prevNetWorth: pStartCash,
        recentMoves: [],
        lastSeenTapeSeq: 0
      });
      chairmanships[i] = 0;
      vetoesUsed[i] = 0;
      marginBorrowed[i] = 0;
      bankruptcyHits[i] = 0;
      trumpsPlayed[i] = 0;
      lowestRank[i] = 1;
      peakRank[i] = playerCount;
    }

    const humanCount = players.filter(p => !p.isAI).length;
    const aiCount = players.length - humanCount;
    const derivedMode = aiCount === 0 ? 'passplay' : humanCount > 1 ? 'hybrid' : 'ai';

    const rngState = hashStringToUint32(`${effectiveSeed}-DECK`);

    this.state = {
      config: {
        mode: derivedMode,
        playerCount,
        difficulty,
        totalPeriods,
        turnsPerRound,
        startingCash,
        poolMode,
        activeCompanyIds: [...activeCompanyIds],
        wildPackEnabled,
        enabledWilds: sanitizeWildIds(enabledWilds, Math.max(6, Number(maxWildSlots) || 6)),
        maxWildSlots: Math.max(6, Number(maxWildSlots) || 6),
        goldEnabled: !!goldEnabled,
        niftyEnabled: !!niftyEnabled,
        sectorSynergyEnabled: !!sectorSynergyEnabled,
        chairmanPowerEnabled: !!chairmanPowerEnabled,
        macroEnabled: !!macroEnabled,
        marginEnabled: !!marginEnabled,
        coachEnabled: !!coachEnabled,
        flashNewsEnabled: !!flashNewsEnabled,
        blindClosingBell: !!blindClosingBell,
        regimesEnabled: effRegimes,
        slippageEnabled: effSlippage,
        contagionEnabled: effContagion,
        realTaxEnabled: effRealTax,
        auctionsEnabled: !!auctionsEnabled,
        rumorsEnabled: !!rumorsEnabled,
        maBuyoutsEnabled: !!maBuyoutsEnabled,
        archetypeId: BROKER_ARCHETYPE_MAP[archetypeId] ? archetypeId : 'classic',
        ascensionLevel: ascLvl,
        mandatesEnabled: !!mandatesEnabled,
        volatilityMult: Number(volatilityMult) || 1.0,
        bearTilt: !!bearTilt,
        bullTilt: !!bullTilt,
        endlessMode: !!endlessMode,
        endlessTarget: Number(endlessTarget) || 50000000,
        campaignStageId: campaignStageId || null,
        houseCupMatch: houseCupMatch || null,
        scenarioId: scenarioId || 'classic',
        seats: players.map((p, i) => ({
          isAI: p.isAI,
          name: p.name,
          avatar: p.icon,
          aiDifficulty: p.aiDifficulty || difficulty,
          aiProfileIdx: p.isAI ? Math.max(0, AI_PROFILES.findIndex(a => a.name === p.name)) : i % AI_PROFILES.length
        })),
        isDaily: !!isDaily,
        dailyDate: dailyDate || null,
        seedStr: effectiveSeed,
        botProfileIndices: botProfileIndices ? [...botProfileIndices] : null
      },
      rngState,
      period: 0,
      turn: 1,
      turnIndex: 0,
      turnOrder: [],
      activeCompanyIds: [...activeCompanyIds],
      delistedIds: [],
      lastSectorBonuses: [],
      lastDelistEvents: [],
      lastContagionEvents: [],
      lastCapitalCalls: [],
      lastWealthTaxNotes: [],
      lastMaBuyouts: [],
      activeRumors: {},
      pendingAuction: null,
      lastAuctionSummary: null,
      actionLog: [],
      companies,
      players,
      currentMacro: null,
      currentFlashNews: null,
      currentRegime: null,
      regimeRoundsLeft: 0,
      periodNetFlow: {},
      spareDeck: [],
      secretMandateId: mandatesEnabled ? MATCH_MANDATES[Math.floor(setupRng() * MATCH_MANDATES.length)].id : null,
      mandateAwarded: null,
      turnSnapshots: [
        { step: 0, period: 0, turn: 0, label: 'Open', isShowdown: true, netWorths: players.map(pl => pl.startingCash) }
      ],
      lastMarginNotes: [],
      adaptiveCareer: adaptiveSnapshot || null,
      liveBehavior: {
        rounds: 0,
        t1SpendSum: 0,
        t3CashRatioSum: 0,
        chairPushCount: 0,
        honestHits: 0,
        honestTotal: 0,
        tierShares: { small: 0, mid: 0, blue: 0 },
        marginUseRounds: 0
      },
      periodFlow: {},
      proxyVotes: {},
      goldenShares: {},
      lastPublicTrade: null,
      priceHistory,
      ledgerHistory: [],
      floorTape: [],
      tapeSeq: 0,
      stats: {
        chairmanships,
        vetoesUsed,
        marginBorrowed,
        bankruptcyHits,
        trumpsPlayed,
        lowestRank,
        peakRank,
        cardCounts,
        stockBankruptcies,
        stockChairs,
        bestPeriodGain: { playerIdx: 0, gain: -Infinity, period: 1 },
        turningPoint: null
      },
      matchMetrics: {
        maxSimultaneousChairmanships: 0,
        chairmanCompanies: [],
        bestRoundWindfall: { gain: 0, period: 1 },
        bestMultiBagger: { companyId: null, companyName: '', pct: 0 },
        dippedBelowStart: false,
        claimedDebenture: false,
        bigShortProfit: 0,
        hostileTakeover: false,
        vetoExecuted: false,
        humanVetoesCount: 0,
        currencyMinusDrained: 0,
        humanMarginBorrowed: 0,
        humanMarginCalls: 0,
        hitCrorepati: startingCash >= 10000000,
        fastestCrorepatiPeriod: startingCash >= 10000000 ? 1 : null,
        worstRankAfterP5: 0,
        lowestMidGameRank: 1,
        humanSoldAnyShares: false,
        humanTriggeredSplit: false,
        humanPlayedDoubleAction: false,
        humanPlayedDarkPool: false,
        humanStopLossSaved: false,
        humanHitByRaid: false
      }
    };

    return this.dispatch({ type: 'DEAL_ROUND', period: 1 });
  }

  nextRandom() {
    if (this.state && typeof this.state.rngState === 'number') {
      const step = mulberry32Step(this.state.rngState);
      this.state.rngState = step.nextSeed;
      return step.value;
    }
    return Math.random();
  }

  serialize() {
    return JSON.stringify(this.state);
  }

  hydrate(json) {
    const parsed = typeof json === 'string' ? JSON.parse(json) : json;
    if (!parsed.matchMetrics) parsed.matchMetrics = {};
    const mDef = {
      maxSimultaneousChairmanships: 0,
      chairmanCompanies: [],
      bestRoundWindfall: { gain: 0, period: 1 },
      bestMultiBagger: { companyId: null, companyName: '', pct: 0 },
      dippedBelowStart: false,
      claimedDebenture: false,
      bigShortProfit: 0,
      hostileTakeover: false,
      vetoExecuted: false,
      humanVetoesCount: 0,
      currencyMinusDrained: 0,
      humanMarginBorrowed: 0,
      humanMarginCalls: 0,
      hitCrorepati: false,
      fastestCrorepatiPeriod: null,
      worstRankAfterP5: 0,
      lowestMidGameRank: 1,
      humanSoldAnyShares: false,
      humanTriggeredSplit: false,
      humanPlayedDoubleAction: false,
      humanPlayedDarkPool: false,
      humanStopLossSaved: false,
      humanHitByRaid: false
    };
    parsed.matchMetrics = { ...mDef, ...parsed.matchMetrics };
    if (!Array.isArray(parsed.matchMetrics.chairmanCompanies)) parsed.matchMetrics.chairmanCompanies = [];
    if (!parsed.config.turnsPerRound) parsed.config.turnsPerRound = 3;
    if (typeof parsed.tapeSeq !== 'number') parsed.tapeSeq = (parsed.floorTape || []).length;
    if (!Array.isArray(parsed.lastMarginNotes)) parsed.lastMarginNotes = [];
    if (parsed.stats) {
      if (!parsed.stats.marginBorrowed) parsed.stats.marginBorrowed = {};
      if (!parsed.stats.bankruptcyHits) parsed.stats.bankruptcyHits = {};
      if (!parsed.stats.trumpsPlayed) parsed.stats.trumpsPlayed = {};
      if (!parsed.stats.lowestRank) parsed.stats.lowestRank = {};
      if (!parsed.stats.peakRank) parsed.stats.peakRank = {};
      if (!parsed.stats.cardCounts) parsed.stats.cardCounts = {};
      if (!parsed.stats.stockBankruptcies) parsed.stats.stockBankruptcies = {};
      if (!parsed.stats.stockChairs) parsed.stats.stockChairs = {};
    }
    if (!parsed.liveBehavior) {
      parsed.liveBehavior = { rounds: 0, t1SpendSum: 0, t3CashRatioSum: 0, chairPushCount: 0, honestHits: 0, honestTotal: 0, tierShares: { small: 0, mid: 0, blue: 0 }, marginUseRounds: 0 };
    }
    if (!parsed.proxyVotes) parsed.proxyVotes = {};
    if (!Array.isArray(parsed.delistedIds)) parsed.delistedIds = [];
    if (!Array.isArray(parsed.lastSectorBonuses)) parsed.lastSectorBonuses = [];
    if (!Array.isArray(parsed.lastDelistEvents)) parsed.lastDelistEvents = [];
    if (!Array.isArray(parsed.actionLog)) parsed.actionLog = [];
    Object.values(parsed.companies || {}).forEach(c => {
      if (typeof c.bankruptcyCount !== 'number') c.bankruptcyCount = 0;
      if (typeof c.chairmanPowerUsed !== 'boolean') c.chairmanPowerUsed = false;
      if (!c.sector && COMPANY_MAP[c.id]) c.sector = COMPANY_MAP[c.id].sector;
    });
    (parsed.players || []).forEach(p => {
      if (typeof p.loan !== 'number') p.loan = 0;
      if (typeof p.lastSeenTapeSeq !== 'number') p.lastSeenTapeSeq = 0;
      if (typeof p.extraActions !== 'number') p.extraActions = 0;
      if (typeof p.frozenTurns !== 'number') p.frozenTurns = 0;
      if (p.vault && !Array.isArray(p.vault.stopLosses)) p.vault.stopLosses = [];
      if (p.isAI && !p.aiDifficulty) p.aiDifficulty = parsed.config.difficulty || 'pro';
    });
    this.state = parsed;
  }

  // --- Computed Helpers ---
  getTradeableIds() {
    if (!this.state) return [];
    const ids = [...this.state.activeCompanyIds];
    if (this.state.config.goldEnabled && this.state.companies.GOLD) ids.push('GOLD');
    if (this.state.config.niftyEnabled && this.state.companies.NIFTY) ids.push('NIFTY');
    return ids;
  }

  getHumanCount() {
    if (!this.state) return 1;
    return this.state.players.filter(p => !p.isAI).length;
  }

  getTurnsPerRound() {
    return (this.state && this.state.config && this.state.config.turnsPerRound) || 3;
  }

  getActivePlayer() {
    return this.state.players[this.state.turnOrder[this.state.turnIndex]];
  }

  getPlayerEquity(p) {
    return this.getTradeableIds().reduce((sum, cid) => {
      return sum + (p.positions[cid]?.shares || 0) * this.state.companies[cid].price;
    }, 0);
  }

  getPlayerInvestedCost(p) {
    return this.getTradeableIds().reduce((sum, cid) => {
      return sum + (p.positions[cid]?.totalCost || 0);
    }, 0);
  }

  getPlayerRealizedPnL(p) {
    return this.getTradeableIds().reduce((sum, cid) => {
      return sum + (p.positions[cid]?.realizedPnL || 0);
    }, 0);
  }

  getPlayerUnrealizedPnL(p) {
    return this.getPlayerEquity(p) - this.getPlayerInvestedCost(p);
  }

  getPlayerNetWorth(p) {
    return p.cash + this.getPlayerEquity(p) - (p.loan || 0);
  }

  getGovernanceThresholds(companyId, player = null) {
    const comp = companyId ? this.state?.companies?.[companyId] : null;
    const fallbackCid = this.state?.activeCompanyIds?.[0];
    const refComp = (comp && !isSpecialAsset(comp)) ? comp : (fallbackCid ? this.state?.companies?.[fallbackCid] : null);
    const maxSh = (refComp && refComp.maxShares) ? refComp.maxShares : 200000;
    const isClassicPool = maxSh <= 200000;
    const vp = Math.max(LOT_SIZE, Math.round((maxSh * (isClassicPool ? 0.125 : 0.10)) / 5000) * 5000);
    const director = Math.max(LOT_SIZE, Math.round((maxSh * (isClassicPool ? 0.25 : 0.20)) / 5000) * 5000);
    const baseChair = Math.max(LOT_SIZE, Math.round((maxSh * (isClassicPool ? 0.50 : 0.40)) / 5000) * 5000);
    const chairman = (player && player.archetypeId === 'promoter')
      ? Math.max(director, Math.round((baseChair * 0.8) / LOT_SIZE) * LOT_SIZE)
      : baseChair;
    return { vp, director, chairman, baseChair };
  }

  getChairmanThreshold(p, companyId = null) {
    return this.getGovernanceThresholds(companyId, p).chairman;
  }

  _consumePoisonPill(targetPlayer) {
    if (!targetPlayer || !targetPlayer.vault || !Array.isArray(targetPlayer.vault.poisonPills) || targetPlayer.vault.poisonPills.length === 0) return false;
    targetPlayer.vault.poisonPills.shift();
    return true;
  }

  getTradeFee(grossAmount) {
    if (!this.state || !this.state.config.realTaxEnabled) return 0;
    if (grossAmount <= 0) return 0;
    return Math.max(1000, Math.round((grossAmount * 0.02) / 1000) * 1000);
  }

  getMaxMarginCredit(p) {
    if (!this.state || !this.state.config.marginEnabled || !p) return 0;
    const arch = BROKER_ARCHETYPE_MAP[p.archetypeId] || BROKER_ARCHETYPE_MAP.classic;
    const rMult = (this.state.currentRegime && this.state.currentRegime.id === 'rbi_squeeze') ? 0.75 : 1.0;
    return Math.floor((this.getPlayerEquity(p) * MARGIN_LTV * (arch.marginMult || 1.0) * rMult) / MARGIN_STEP) * MARGIN_STEP;
  }

  recordTurnSnapshot(label = '', isShowdown = false) {
    const s = this.state;
    if (!s || !Array.isArray(s.players)) return;
    if (!Array.isArray(s.turnSnapshots)) {
      s.turnSnapshots = [{ step: 0, period: 0, turn: 0, label: 'Open', isShowdown: true, netWorths: s.players.map(pl => pl.startingCash) }];
    }
    const step = s.turnSnapshots.length;
    const tag = label || (isShowdown ? `P${s.period} End` : `P${s.period}·T${Math.min(s.turn, this.getTurnsPerRound())}`);
    s.turnSnapshots.push({
      step,
      period: s.period,
      turn: s.turn,
      label: tag,
      isShowdown: !!isShowdown,
      netWorths: s.players.map(pl => Math.round(this.getPlayerNetWorth(pl)))
    });
  }

  getMaxMarginBorrow(p) {
    if (!this.state || !this.state.config.marginEnabled) return 0;
    const cap = this.getMaxMarginCredit(p);
    return Math.max(0, Math.floor((cap - (p.loan || 0)) / MARGIN_STEP) * MARGIN_STEP);
  }

  getPlayerRank(pIdx) {
    const sorted = [...this.state.players].sort((a, b) => this.getPlayerNetWorth(b) - this.getPlayerNetWorth(a));
    return sorted.findIndex(p => p.idx === pIdx) + 1;
  }

  getPlayerRole(pIdx, companyId) {
    const comp = this.state.companies[companyId];
    if (!comp || isSpecialAsset(comp)) return null;
    if (comp.chairmanIdx === pIdx) return 'chairman';
    const pl = this.state.players[pIdx];
    const sh = pl?.positions?.[companyId]?.shares || 0;
    const th = this.getGovernanceThresholds(companyId, pl);
    if (sh >= th.director) return 'director';
    if (sh >= th.vp) return 'vp';
    return null;
  }

  getAvgBuyPrice(p, companyId) {
    const pos = p.positions[companyId];
    if (!pos || pos.shares <= 0) return 0;
    return pos.totalCost / pos.shares;
  }

  countChairmanSeats(pIdx) {
    return this.state.activeCompanyIds.filter(cid => this.state.companies[cid].chairmanIdx === pIdx).length;
  }

  updateHumanMetricsSnapshot() {
    const s = this.state;
    const human = s.players[0];
    if (!human || !s.matchMetrics) return;
    const nw = this.getPlayerNetWorth(human);
    if (nw >= 10000000) {
      s.matchMetrics.hitCrorepati = true;
      if (s.matchMetrics.fastestCrorepatiPeriod === null && s.period >= 1) {
        s.matchMetrics.fastestCrorepatiPeriod = s.period;
      }
    }
    if (nw < human.startingCash) s.matchMetrics.dippedBelowStart = true;

    const seats = this.countChairmanSeats(0);
    if (seats > s.matchMetrics.maxSimultaneousChairmanships) {
      s.matchMetrics.maxSimultaneousChairmanships = seats;
    }
    s.activeCompanyIds.forEach(cid => {
      if (s.companies[cid].chairmanIdx === 0 && !s.matchMetrics.chairmanCompanies.includes(cid)) {
        s.matchMetrics.chairmanCompanies.push(cid);
      }
    });

    this.getTradeableIds().forEach(cid => {
      const comp = s.companies[cid];
      const pos = human.positions[cid];
      if (pos && pos.shares > 0 && pos.totalCost > 0) {
        const avg = pos.totalCost / pos.shares;
        const pct = ((comp.price - avg) / avg) * 100;
        if (pct > s.matchMetrics.bestMultiBagger.pct) {
          s.matchMetrics.bestMultiBagger = { companyId: cid, companyName: comp.name, pct: Math.round(pct) };
        }
      }
    });
  }

  updateGovernance(companyId, actorIdx = null) {
    const comp = this.state.companies[companyId];
    if (!comp || isSpecialAsset(comp)) {
      return { announcement: '', prevChairIdx: null, newChairIdx: null, chairmanChanged: false, seizedFromRival: false, hungBoard: false };
    }
    const prevChairIdx = comp.chairmanIdx;
    const prevHung = !!comp.hungBoard;
    let announcement = '';

    const eligible = this.state.players
      .filter(p => (p.positions[companyId]?.shares || 0) >= this.getGovernanceThresholds(companyId, p).chairman)
      .sort((a, b) => b.positions[companyId].shares - a.positions[companyId].shares);

    if (eligible.length >= 2 && eligible[0].positions[companyId].shares === eligible[1].positions[companyId].shares) {
      // Hung Board: tie at top — Chairman seat goes vacant & tied leaders drop to Board of Directors!
      comp.chairmanIdx = null;
      comp.hungBoard = true;
      if (!prevHung || prevChairIdx !== null) {
        announcement = '🏛️ Hung Board! (Tied — No Chairman)';
      }
    } else if (eligible.length >= 1) {
      comp.hungBoard = false;
      const top = eligible[0];
      if (comp.chairmanIdx !== top.idx) {
        comp.chairmanIdx = top.idx;
        announcement = 'New CHAIRMAN! 👑';
      }
    } else {
      comp.hungBoard = false;
      comp.chairmanIdx = null;
    }

    if (!announcement && actorIdx !== null && comp.chairmanIdx !== actorIdx) {
      const actor = this.state.players[actorIdx];
      const sh = actor?.positions?.[companyId]?.shares || 0;
      const th = this.getGovernanceThresholds(companyId, actor);
      if (sh >= th.director) announcement = 'Now Director! 🏅';
      else if (sh >= th.vp) announcement = 'Now VP! 🎖️';
    }

    const seizedFromRival = comp.chairmanIdx !== null && prevChairIdx !== null && comp.chairmanIdx !== prevChairIdx;
    if (seizedFromRival && comp.chairmanIdx === 0 && this.state.matchMetrics) {
      this.state.matchMetrics.hostileTakeover = true;
    }

    return {
      announcement,
      prevChairIdx,
      newChairIdx: comp.chairmanIdx,
      chairmanChanged: comp.chairmanIdx !== prevChairIdx && comp.chairmanIdx !== null,
      seizedFromRival,
      hungBoard: !!comp.hungBoard
    };
  }

  createScaledDeck() {
    const deck = [];
    let uid = 1;
    const cfg = this.state.config;
    const cids = this.state.activeCompanyIds;
    const endlessWave = cfg.endlessMode ? Math.floor((Math.max(1, this.state.period) - 1) / 5) : 0;
    const endlessMult = cfg.endlessMode ? (1 + Math.min(1.0, endlessWave * 0.25)) : 1.0;
    const volMult = (cfg.volatilityMult || 1.0) * endlessMult;

    const reg = this.state.currentRegime;
    cids.forEach(cid => {
      const def = COMPANY_MAP[cid];
      const tierAmp = (reg && reg.id === 'retail_mania' && (def.tier === 'small' || def.tier === 'mid')) ? 1.5 : 1.0;
      def.steps.forEach(step => {
        const sVal = Math.max(5, Math.round((step * volMult * tierAmp) / 5) * 5);
        deck.push({ uid: `p_${uid++}`, type: 'price', companyId: cid, delta: sVal });
        deck.push({ uid: `p_${uid++}`, type: 'price', companyId: cid, delta: -sVal });
      });
      if (cfg.bearTilt) {
        deck.push({ uid: `b_${uid++}`, type: 'price', companyId: cid, delta: -15 });
        deck.push({ uid: `b_${uid++}`, type: 'price', companyId: cid, delta: -20 });
      }
      if (cfg.bullTilt) {
        deck.push({ uid: `u_${uid++}`, type: 'price', companyId: cid, delta: 15 });
        deck.push({ uid: `u_${uid++}`, type: 'price', companyId: cid, delta: 20 });
      }
      if (reg && reg.id === 'fii_selloff') {
        deck.push({ uid: `rf_${uid++}`, type: 'price', companyId: cid, delta: -10 });
        deck.push({ uid: `rf_${uid++}`, type: 'price', companyId: cid, delta: -15 });
      } else if (reg && reg.id === 'bull') {
        deck.push({ uid: `rb_${uid++}`, type: 'price', companyId: cid, delta: 10 });
      } else if (reg && reg.id === 'stagflation') {
        deck.push({ uid: `rs_${uid++}`, type: 'price', companyId: cid, delta: 20 });
        deck.push({ uid: `rs_${uid++}`, type: 'price', companyId: cid, delta: -20 });
      }
    });

    // Gold Bullion percentage cards (minimum ±15% volatility!)
    if (cfg.goldEnabled) {
      GOLD_DEF.pctSteps.forEach(pct => {
        const scaledPct = Math.max(15, Math.round((pct * volMult) / 5) * 5);
        deck.push({ uid: `g_${uid++}`, type: 'gold', companyId: 'GOLD', pct: scaledPct });
        deck.push({ uid: `g_${uid++}`, type: 'gold', companyId: 'GOLD', pct: -scaledPct });
      });
    }

    Object.values(TRUMP_DEFS).filter(t => t.category === 'classic').forEach(t => {
      for (let i = 0; i < t.count; i++) {
        deck.push({ uid: `t_${uid++}`, type: 'trump', trumpId: t.id });
      }
    });

    if (cfg.wildPackEnabled) {
      cfg.enabledWilds.slice(0, cfg.maxWildSlots || WILD_MAX_SLOTS).forEach(wid => {
        const t = TRUMP_DEFS[wid];
        if (t) {
          for (let i = 0; i < t.count; i++) {
            deck.push({ uid: `w_${uid++}`, type: 'trump', trumpId: t.id });
          }
        }
      });
    }

    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(this.nextRandom() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }

  isBlindBellActive() {
    const s = this.state;
    return !!(s && s.config && s.config.blindClosingBell && !s.config.endlessMode && s.period >= s.config.totalPeriods);
  }

  triggerFlashNews() {
    const s = this.state;
    if (!s || !s.config.flashNewsEnabled || s.currentFlashNews) return null;
    const cids = s.activeCompanyIds;
    const cid = cids[Math.floor(this.nextRandom() * cids.length)];
    const comp = s.companies[cid];
    if (!comp) return null;
    const isBull = this.nextRandom() >= 0.5;
    const delta = isBull ? 10 : -10;
    const pool = isBull ? FLASH_NEWS_HEADLINES.bull : FLASH_NEWS_HEADLINES.bear;
    const headline = pool[Math.floor(this.nextRandom() * pool.length)];
    s.currentFlashNews = {
      companyId: cid,
      companyName: comp.name,
      delta,
      icon: isBull ? '📣' : '🚨',
      title: `${comp.name} ${headline}`
    };
    return s.currentFlashNews;
  }

  logTape(player, text, tone = 'neutral') {
    this.state.tapeSeq = (this.state.tapeSeq || 0) + 1;
    this.state.floorTape.unshift({
      seq: this.state.tapeSeq,
      turn: this.state.turn,
      playerIdx: player.idx,
      playerName: player.name,
      icon: player.icon,
      text,
      tone
    });
    player.recentMoves.unshift(`T${this.state.turn}: ${text}`);
    if (player.recentMoves.length > 8) player.recentMoves.pop();
  }

  dispatch(action) {
    const res = this._applyAction(action);
    if (res && res.ok) {
      if (this.state && Array.isArray(this.state.actionLog)) {
        const entry = {
          seq: this.state.actionLog.length + 1,
          p: this.state.period,
          t: this.state.turn,
          type: action.type
        };
        if (action.playerIdx !== undefined) entry.pi = action.playerIdx;
        if (action.companyId) entry.cid = action.companyId;
        if (action.qty) entry.q = action.qty;
        if (action.mode) entry.m = action.mode;
        if (action.cardUid) entry.card = action.cardUid;
        if (action.targetPlayerIdx !== undefined) entry.tp = action.targetPlayerIdx;
        if (action.amount) entry.amt = action.amount;
        this.state.actionLog.push(entry);
        if (this.state.actionLog.length > 600) this.state.actionLog.shift();
      }
      this.updateHumanMetricsSnapshot();
      if (action.type !== 'SETTLE_COMPANY' && action.type !== 'SETTLE_GOLD' && typeof this.onStateChange === 'function') {
        this.onStateChange(action, res);
      }
    }
    return res;
  }

  _applyAction(action) {
    const s = this.state;
    const events = [];

    switch (action.type) {
      case 'DEAL_ROUND': {
        const periodNum = action.period;
        s.period = periodNum;
        s.turn = 1;
        s.turnIndex = 0;
        s.floorTape = [];
        s.tapeSeq = 0;
        s.lastMarginNotes = [];
        s.lastSectorBonuses = [];
        s.lastDelistEvents = [];
        s.lastContagionEvents = [];
        s.lastCapitalCalls = [];
        s.lastWealthTaxNotes = [];
        s.lastMaBuyouts = [];
        s.activeRumors = {};
        s.pendingAuction = null;
        s.currentFlashNews = null;
        s.periodFlow = {};
        s.periodNetFlow = {};
        s.proxyVotes = {};
        s.goldenShares = {};
        s.lastPublicTrade = null;
        this.getTradeableIds().forEach(cid => {
          s.periodFlow[cid] = [];
          s.periodNetFlow[cid] = 0;
          s.proxyVotes[cid] = [];
          const c = s.companies[cid];
          c.suspended = false;
          c.asmLocked = false;
          c.circuitBreaker = false;
          c.chairmanPowerUsed = false;
          c.bankruptThisRound = false;
          c.openPrice = c.price;
        });

        if (s.config.regimesEnabled) {
          if (!s.currentRegime || (s.regimeRoundsLeft || 0) <= 0) {
            const asc = s.config.ascensionLevel || 0;
            const pool = asc >= 7
              ? [MARKET_REGIME_MAP.fii_selloff, MARKET_REGIME_MAP.rbi_squeeze, MARKET_REGIME_MAP.stagflation, MARKET_REGIME_MAP.retail_mania, MARKET_REGIME_MAP.fii_selloff]
              : MARKET_REGIMES.filter(r => !s.currentRegime || r.id !== s.currentRegime.id);
            const pick = pool[Math.floor(this.nextRandom() * pool.length)] || MARKET_REGIMES[0];
            s.currentRegime = { ...pick };
            s.regimeRoundsLeft = 2 + (this.nextRandom() > 0.55 ? 1 : 0);
          }
          s.regimeRoundsLeft = Math.max(0, (s.regimeRoundsLeft || 1) - 1);
        } else {
          s.currentRegime = null;
          s.regimeRoundsLeft = 0;
        }

        const n = s.players.length;
        const offset = (periodNum - 1) % n;
        s.turnOrder = Array.from({ length: n }, (_, i) => (offset + i) % n);

        const deck = this.createScaledDeck();
        s.players.forEach(p => {
          const arch = BROKER_ARCHETYPE_MAP[p.archetypeId] || BROKER_ARCHETYPE_MAP.classic;
          const hSize = arch.handSize || 10;
          p.hand = deck.splice(0, hSize);
          p.mulliganUsed = false;
          if (periodNum === 1 && p.archetypeId === 'bear_cartel' && !p.hand.some(c => c.trumpId === 'SHORT_SELL')) {
            p.hand.push({ uid: `arch_ss_${p.idx}`, type: 'trump', trumpId: 'SHORT_SELL' });
          }
          if (!p.isAI && (s.config.ascensionLevel || 0) >= 9) {
            const pCards = p.hand.filter(c => c.type === 'price');
            if (pCards.length > 0) {
              const decoy = pCards[Math.floor(this.nextRandom() * pCards.length)];
              decoy.isDecoy = true;
            }
          }
          p.prevNetWorth = this.getPlayerNetWorth(p);
          p.recentMoves = [];
          p.lastSeenTapeSeq = 0;
          p.vault.intel = [];
          p.extraActions = 0;
          p.frozenTurns = 0;
          p.vault.options = p.vault.options.filter(o => o.expiresRound >= periodNum);
          p.vault.stopLosses = (p.vault.stopLosses || []).filter(sl => sl.expiresRound >= periodNum);
          p.vault.poisonPills = (p.vault.poisonPills || []).filter(pp => pp.expiresRound >= periodNum);
          p.vault.pendingClaims = p.vault.pendingClaims.filter(cl => cl.expiresRound >= periodNum);
        });
        s.spareDeck = deck.slice(0, 12);

        // v5.11 Hot Rumors & Auditor Shocks (1 on 6-stock, 2 on 8-stock; 50/50 +₹20 vs -₹30)
        if (s.config.rumorsEnabled) {
          const rumorCount = s.activeCompanyIds.length >= 8 ? 2 : 1;
          const shuffledCids = seededShuffle([...s.activeCompanyIds], () => this.nextRandom());
          shuffledCids.slice(0, rumorCount).forEach((cid, rIdx) => {
            const tmpl = RUMOR_TEMPLATES[(periodNum + rIdx + Math.floor(this.nextRandom() * RUMOR_TEMPLATES.length)) % RUMOR_TEMPLATES.length];
            const isBull = this.nextRandom() >= 0.5;
            s.activeRumors[cid] = {
              companyId: cid,
              companyName: s.companies[cid].name,
              isBull,
              delta: isBull ? 20 : -30,
              outcomeTitle: isBull ? tmpl.bullTitle : tmpl.bearTitle,
              whisper: `${tmpl.bullTitle} vs. ${tmpl.bearTitle}`,
              verifiedBy: []
            };
          });
        }

        // Tape Reader archetype: auto-peek 1 rival card + auto-verify 1 Hot Rumor!
        s.players.forEach(p => {
          if (p.archetypeId === 'tape_reader') {
            const rivals = s.players.filter(r => r.idx !== p.idx);
            if (rivals.length > 0) {
              const rv = rivals[Math.floor(this.nextRandom() * rivals.length)];
              const bestC = [...rv.hand].filter(c => c.type === 'price').sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta))[0];
              if (bestC) {
                p.vault.intel.push({ targetName: rv.name, targetIcon: rv.icon, cards: [bestC] });
              }
            }
            const rumIds = Object.keys(s.activeRumors || {});
            if (rumIds.length > 0) {
              const rPick = s.activeRumors[rumIds[0]];
              if (rPick && !rPick.verifiedBy.includes(p.idx)) rPick.verifiedBy.push(p.idx);
            }
          }
        });

        // v5.11 Pre-Market Mystery Lot Auction before Period 1 and Period 6
        if (s.config.auctionsEnabled && (periodNum === 1 || periodNum === 6)) {
          const lotCids = seededShuffle([...s.activeCompanyIds], () => this.nextRandom()).slice(0, 3);
          const baseLotQty = s.config.poolMode === 'mega' ? 60000 : s.config.poolMode === 'deep' ? 40000 : 25000;
          const wildPool = (s.config.wildPackEnabled && Array.isArray(s.config.enabledWilds) && s.config.enabledWilds.length > 0)
            ? s.config.enabledWilds
            : CLASSIC_IDS;
          const lots = lotCids.map((cid, idx) => {
            const comp = s.companies[cid];
            const maxAffordableByCash = Math.max(10000, Math.floor((s.config.startingCash * 0.45) / Math.max(10, comp.price) / 5000) * 5000);
            const qty = Math.min(baseLotQty, comp.availableShares, maxAffordableByCash);
            const mktVal = qty * comp.price;
            const reserve = Math.max(25000, Math.round((mktVal * 0.65) / 5000) * 5000);
            const pSign = this.nextRandom() >= 0.45 ? 1 : -1;
            const pMag = this.nextRandom() >= 0.5 ? 20 : 15;
            const hiddenPriceCard = { uid: `auc_p_${periodNum}_${idx}`, type: 'price', companyId: cid, delta: pSign * pMag };
            const wId = wildPool[Math.floor(this.nextRandom() * wildPool.length)] || 'LOAN_MATURED';
            const hiddenWildCard = { uid: `auc_w_${periodNum}_${idx}`, type: 'trump', trumpId: wId };
            return {
              id: `LOT_${idx + 1}`,
              label: `Lot ${String.fromCharCode(65 + idx)}`,
              companyId: cid,
              companyName: comp.name,
              color: comp.color,
              price: comp.price,
              qty,
              mktVal,
              reserve,
              hiddenPriceCard,
              hiddenWildCard
            };
          }).filter(l => l.qty >= 10000);
          if (lots.length > 0) {
            s.pendingAuction = { period: periodNum, resolved: false, lots, results: [] };
          }
        }

        // Draw public Macro Market Headline if toggle is ON
        if (s.config.macroEnabled) {
          const pool = s.config.goldEnabled
            ? MACRO_EVENTS
            : MACRO_EVENTS.filter(ev => ev.id !== 'GLOBAL_SAFE_HAVEN');
          const picked = pool[Math.floor(this.nextRandom() * pool.length)];
          s.currentMacro = { ...picked };
        } else {
          s.currentMacro = null;
        }

        const macroTag = s.currentMacro ? ` · 📰 ${s.currentMacro.title}` : '';
        return { ok: true, msg: `Bargain Period ${periodNum} Open — 10 secret cards dealt to ${n} traders${macroTag}.`, tone: 'brass', events };
      }

      case 'BUY': {
        const p = s.players[action.playerIdx];
        const comp = s.companies[action.companyId];
        const qty = Math.floor(action.qty / LOT_SIZE) * LOT_SIZE;
        if (!p || !comp || qty <= 0) return { ok: false };
        const grossCost = qty * comp.price;
        const fee = this.getTradeFee(grossCost);
        const totalCost = grossCost + fee;
        const isSpec = isSpecialAsset(comp);
        if (!isSpec && comp.asmLocked) return { ok: false };
        if ((!isSpec && qty > comp.availableShares) || totalCost > p.cash) return { ok: false };

        const execPrice = comp.price;
        const pos = p.positions[comp.id];
        const thBuy = !isSpec ? this.getGovernanceThresholds(comp.id, p) : null;
        const hadDir = !isSpec && pos.shares >= thBuy.director;
        const hadVp = !isSpec && pos.shares >= thBuy.vp;
        p.cash -= totalCost;
        pos.shares += qty;
        pos.totalCost += totalCost;
        if (!isSpec) comp.availableShares -= qty;
        p.trades.push({ round: s.period, turn: s.turn, companyId: comp.id, type: 'BUY', qty, price: execPrice });
        if (!s.periodFlow[comp.id]) s.periodFlow[comp.id] = [];
        s.periodFlow[comp.id].push({ playerIdx: p.idx, deltaShares: qty, turn: s.turn });

        let slipNote = '';
        if (s.config.slippageEnabled && !isSpec && !comp.suspended) {
          if (!s.periodNetFlow) s.periodNetFlow = {};
          s.periodNetFlow[comp.id] = (s.periodNetFlow[comp.id] || 0) + qty;
          const steps = Math.max(-3, Math.min(3, Math.trunc(s.periodNetFlow[comp.id] / 50000)));
          const targetPx = Math.max(10, comp.openPrice + steps * 5);
          if (targetPx !== comp.price) {
            comp.price = targetPx;
            slipNote = ` · 📈 Demand → ₹${comp.price}`;
          }
        }

        const gov = this.updateGovernance(comp.id, p.idx);
        if (gov.chairmanChanged) {
          events.push({ type: 'CHAIRMAN_CHANGE', companyId: comp.id, newChairIdx: gov.newChairIdx, prevChairIdx: gov.prevChairIdx, seizedFromRival: gov.seizedFromRival });
        }
        const govNote = gov.announcement === 'New CHAIRMAN! 👑'
          ? ' — New CHAIRMAN! 👑'
          : gov.announcement.includes('Hung Board')
            ? ' — 🏛️ Hung Board!'
            : (!isSpec && !hadDir && pos.shares >= thBuy.director)
              ? ' — Now Director! 🏅'
              : (!isSpec && !hadVp && pos.shares >= thBuy.vp)
                ? ' — Now VP! 🎖️'
                : '';
        const feeTag = fee > 0 ? ` + ${formatINR(fee, true)} STT` : '';
        const label = comp.isGold ? '🥇 Gold' : comp.isIndex ? '📈 NIFTY 50' : comp.name;
        const msg = `${p.icon} ${p.name} BOUGHT ${qty.toLocaleString('en-IN')} ${label} @ ₹${execPrice} (${formatINR(grossCost, true)}${feeTag})${slipNote}${govNote}`;
        if (!isSpec) s.lastPublicTrade = { type: 'BUY', companyId: comp.id, qty, price: execPrice, playerIdx: p.idx };
        this.logTape(p, `Bought ${formatShares(qty)} ${comp.id} @ ₹${execPrice}${slipNote}${govNote}`, 'buy');
        return { ok: true, msg, tone: 'buy', events, fx: { type: 'buy', companyId: isSpec ? null : comp.id, color: comp.color, badge: `+${formatShares(qty)} ${comp.isGold ? 'GOLD' : comp.isIndex ? 'NIFTY' : 'BUY'}`, fly: `${comp.isGold ? '🥇' : comp.isIndex ? '📈' : '📜'} +${formatShares(qty)} ${comp.id}` } };
      }

      case 'SELL': {
        const p = s.players[action.playerIdx];
        const comp = s.companies[action.companyId];
        const pos = p.positions[comp.id];
        const qty = Math.floor(action.qty / LOT_SIZE) * LOT_SIZE;
        if (!p || !comp || qty <= 0 || qty > pos.shares) return { ok: false };

        const execPrice = comp.price;
        const avg = pos.shares > 0 ? pos.totalCost / pos.shares : 0;
        const grossProceeds = qty * execPrice;
        const fee = this.getTradeFee(grossProceeds);
        const proceeds = Math.max(0, grossProceeds - fee);
        const pnl = (execPrice - avg) * qty - fee;

        if (p.idx === 0 && avg > 0) {
          const pct = ((execPrice - avg) / avg) * 100;
          if (pct > s.matchMetrics.bestMultiBagger.pct) {
            s.matchMetrics.bestMultiBagger = { companyId: comp.id, companyName: comp.name, pct: Math.round(pct) };
          }
        }

        p.cash += proceeds;
        pos.shares -= qty;
        pos.totalCost = pos.shares === 0 ? 0 : Math.max(0, pos.totalCost - avg * qty);
        pos.realizedPnL += pnl;
        const isSpec = isSpecialAsset(comp);
        if (!isSpec) comp.availableShares += qty;
        if (p.idx === 0 && s.matchMetrics) s.matchMetrics.humanSoldAnyShares = true;
        p.trades.push({ round: s.period, turn: s.turn, companyId: comp.id, type: 'SELL', qty, price: execPrice });
        if (!s.periodFlow[comp.id]) s.periodFlow[comp.id] = [];
        s.periodFlow[comp.id].push({ playerIdx: p.idx, deltaShares: -qty, turn: s.turn });

        let slipNote = '';
        if (s.config.slippageEnabled && !isSpec && !comp.suspended) {
          if (!s.periodNetFlow) s.periodNetFlow = {};
          s.periodNetFlow[comp.id] = (s.periodNetFlow[comp.id] || 0) - qty;
          const steps = Math.max(-3, Math.min(3, Math.trunc(s.periodNetFlow[comp.id] / 50000)));
          const targetPx = Math.max(10, comp.openPrice + steps * 5);
          if (targetPx !== comp.price) {
            comp.price = targetPx;
            slipNote = ` · 📉 Sell-Off → ₹${comp.price}`;
          }
        }

        this.updateGovernance(comp.id);

        const pnlTag = pnl >= 0 ? `+${formatINR(pnl, true)}` : formatINR(pnl, true);
        const label = comp.isGold ? '🥇 Gold' : comp.isIndex ? '📈 NIFTY 50' : comp.name;
        const msg = `${p.icon} ${p.name} SOLD ${qty.toLocaleString('en-IN')} ${label} @ ₹${execPrice} (${pnlTag} P&L)${slipNote}`;
        if (!isSpec) s.lastPublicTrade = { type: 'SELL', companyId: comp.id, qty, price: execPrice, playerIdx: p.idx };
        this.logTape(p, `Sold ${formatShares(qty)} ${comp.id} @ ₹${execPrice}${slipNote}`, 'sell');
        return { ok: true, msg, tone: 'sell', events, fx: { type: 'sell', companyId: isSpec ? null : comp.id, color: '#1E776B', badge: `-${formatShares(qty)} SELL`, fly: `💵 +${formatINR(proceeds, true)}` } };
      }

      case 'MULLIGAN_CARD': {
        const p = s.players[action.playerIdx];
        if (!p || p.archetypeId !== 'arbitrageur' || p.mulliganUsed) return { ok: false };
        const cIdx = p.hand.findIndex(c => c.uid === action.cardUid);
        if (cIdx < 0 || !Array.isArray(s.spareDeck) || s.spareDeck.length === 0) return { ok: false };
        p.hand.splice(cIdx, 1);
        const drawn = s.spareDeck.shift();
        p.hand.push(drawn);
        p.mulliganUsed = true;
        return { ok: true, msg: `⚡ Arbitrageur Redraw: swapped 1 hand card for a fresh draw!`, tone: 'brass', events };
      }

      case 'BORROW_MARGIN': {
        if (!s.config.marginEnabled) return { ok: false };
        const p = s.players[action.playerIdx];
        if (!p) return { ok: false };
        const maxB = this.getMaxMarginBorrow(p);
        const amt = Math.min(maxB, Math.floor((Number(action.amount) || 0) / MARGIN_STEP) * MARGIN_STEP);
        if (amt <= 0) return { ok: false };
        p.cash += amt;
        p.loan = (p.loan || 0) + amt;
        if (s.stats && s.stats.marginBorrowed) {
          s.stats.marginBorrowed[p.idx] = (s.stats.marginBorrowed[p.idx] || 0) + amt;
        }
        if (p.idx === 0 && s.matchMetrics) {
          s.matchMetrics.humanMarginBorrowed = (s.matchMetrics.humanMarginBorrowed || 0) + amt;
        }
        const msg = `🏦 ${p.icon} ${p.name} borrowed ${formatINR(amt, true)} Margin Loan (Total Debt: ${formatINR(p.loan, true)}).`;
        this.logTape(p, `Borrowed ${formatINR(amt, true)} Margin`, 'brass');
        return { ok: true, msg, tone: 'brass', events };
      }

      case 'REPAY_MARGIN': {
        if (!s.config.marginEnabled) return { ok: false };
        const p = s.players[action.playerIdx];
        if (!p || !p.loan) return { ok: false };
        const amt = Math.min(p.cash, p.loan, Math.max(0, Math.round(Number(action.amount) || 0)));
        if (amt <= 0) return { ok: false };
        p.cash -= amt;
        p.loan = Math.max(0, p.loan - amt);
        const msg = `🏦 ${p.icon} ${p.name} repaid ${formatINR(amt, true)} Margin Loan (${p.loan > 0 ? `Debt left: ${formatINR(p.loan, true)}` : 'Debt-Free!'}).`;
        this.logTape(p, `Repaid ${formatINR(amt, true)} Margin`, 'buy');
        return { ok: true, msg, tone: 'buy', events };
      }

      case 'SETTLE_MARGIN_ROUND': {
        if (!s.config.marginEnabled) return { ok: true, notes: [], events };
        const notes = [];
        const escalating = !!s.config.realTaxEnabled || (s.config.ascensionLevel || 0) >= 3;
        const regMult = (s.currentRegime && s.currentRegime.marginMult) ? s.currentRegime.marginMult : 1.0;
        s.players.forEach(p => {
          if (!p.loan || p.loan <= 0) {
            p.loanStreak = 0;
            return;
          }
          p.loanStreak = (p.loanStreak || 0) + 1;
          const baseRate = !escalating ? MARGIN_INTEREST_RATE : (p.loanStreak >= 3 ? 0.25 : p.loanStreak === 2 ? 0.15 : 0.10);
          const effRate = Math.min(0.40, baseRate * regMult);
          const ratePct = Math.round(effRate * 100);
          const interest = Math.max(1000, Math.round((p.loan * effRate) / 1000) * 1000);
          if (p.cash >= interest) {
            p.cash -= interest;
            notes.push(`${p.icon} ${p.name}: paid ${formatINR(interest, true)} margin interest (${ratePct}%)`);
          } else {
            const paidCash = p.cash;
            const rolled = interest - paidCash;
            p.cash = 0;
            p.loan += rolled;
            notes.push(`${p.icon} ${p.name}: ${formatINR(rolled, true)} unpaid interest added to loan`);
          }

          // Forced Liquidation (Margin Call) if loan > total equity after settlement
          let equity = this.getPlayerEquity(p);
          if (p.loan > equity && equity > 0) {
            let liquidatedVal = 0;
            const holdings = this.getTradeableIds()
              .filter(cid => p.positions[cid].shares > 0)
              .sort((a, b) => (p.positions[b].shares * s.companies[b].price) - (p.positions[a].shares * s.companies[a].price));

            for (const cid of holdings) {
              if (p.loan <= this.getPlayerEquity(p)) break;
              const comp = s.companies[cid];
              const pos = p.positions[cid];
              const deficit = p.loan - this.getPlayerEquity(p);
              // Selling 1 share reduces equity by price and reduces loan by price; liquidate full block or needed lots
              const lotsNeeded = Math.min(pos.shares, Math.ceil((deficit / Math.max(1, comp.price)) / LOT_SIZE) * LOT_SIZE);
              const qty = Math.min(pos.shares, Math.max(LOT_SIZE, lotsNeeded));
              const avg = pos.shares > 0 ? pos.totalCost / pos.shares : 0;
              const proceeds = qty * comp.price;
              pos.shares -= qty;
              pos.totalCost = pos.shares === 0 ? 0 : Math.max(0, pos.totalCost - avg * qty);
              pos.realizedPnL += (comp.price - avg) * qty;
              if (!isSpecialAsset(comp)) comp.availableShares += qty;
              this.updateGovernance(cid);
              const applied = Math.min(p.loan, proceeds);
              p.loan -= applied;
              p.cash += (proceeds - applied);
              liquidatedVal += proceeds;
            }
            if (liquidatedVal > 0) {
              if (p.idx === 0 && s.matchMetrics) {
                s.matchMetrics.humanMarginCalls = (s.matchMetrics.humanMarginCalls || 0) + 1;
              }
              events.push({ type: 'MARGIN_CALL', playerIdx: p.idx, amount: liquidatedVal });
              notes.push(`⚠️ MARGIN CALL on ${p.icon} ${p.name}: Bank liquidated ${formatINR(liquidatedVal, true)} of holdings!`);
            }
          }
        });
        s.lastMarginNotes = notes;
        return { ok: true, notes, events };
      }

      case 'PASS': {
        const p = s.players[action.playerIdx];
        const msg = `${p.icon} ${p.name} PASSED on Turn ${s.turn}.`;
        this.logTape(p, 'Passed', 'neutral');
        return { ok: true, msg, tone: 'neutral', events };
      }

      case 'FROZEN_PASS': {
        const p = s.players[action.playerIdx];
        p.frozenTurns = Math.max(0, (p.frozenTurns || 0) - 1);
        const msg = `🔒 ${p.icon} ${p.name} is FROZEN by SEBI Promoter Ban — Turn skipped!`;
        this.logTape(p, 'Frozen (SEBI Ban)', 'sell');
        return { ok: true, msg, tone: 'sell', events };
      }

      case 'PLAY_TRUMP': {
        const p = s.players[action.playerIdx];
        const idx = p.hand.findIndex(c => c.uid === action.cardUid);
        if (idx === -1) return { ok: false };
        const card = p.hand[idx];
        const tid = card.trumpId;
        let msg = '';
        let fx = null;
        let intelReveal = null;

        if (tid === 'RIGHTS_ISSUE') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp)) return { ok: false };
          let totalIssued = 0;
          s.players.forEach(pl => {
            const pos = pl.positions[comp.id];
            if (pos.shares >= 2000) {
              let bonus = Math.floor((pos.shares * 0.5) / LOT_SIZE) * LOT_SIZE;
              bonus = Math.min(bonus, comp.availableShares);
              if (bonus > 0) {
                pos.shares += bonus;
                comp.availableShares -= bonus;
                totalIssued += bonus;
                const gov = this.updateGovernance(comp.id, pl.idx);
                if (gov.chairmanChanged) {
                  events.push({ type: 'CHAIRMAN_CHANGE', companyId: comp.id, newChairIdx: gov.newChairIdx, prevChairIdx: gov.prevChairIdx, seizedFromRival: gov.seizedFromRival });
                }
              }
            }
          });
          msg = `${p.icon} ${p.name} played RIGHTS ISSUE on ${comp.name}! All holders got +50% FREE shares (${formatShares(totalIssued)} issued).`;
          fx = { type: 'buy', companyId: comp.id, color: comp.color, badge: `RIGHTS +50%`, fly: `📜 RIGHTS ${comp.id}` };
        }
        else if (tid === 'SHARE_SUSPENDED') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp) || comp.suspended) return { ok: false };
          comp.suspended = true;
          msg = `${p.icon} ${p.name} played SHARE SUSPENDED — ${comp.name} price is ❄️ FROZEN for Period ${s.period}!`;
          fx = { type: 'windfall', companyId: comp.id, color: '#27569B', badge: `❄️ FROZEN`, fly: `❄️ ${comp.id}` };
        }
        else if (tid === 'LOAN_MATURED') {
          p.cash += 100000;
          msg = `${p.icon} ${p.name} played LOAN STOCKS MATURED — collected ₹1,00,000 from Bank!`;
          fx = { type: 'sell', companyId: null, color: '#683B7A', badge: `+₹1L`, fly: `💵 +₹1,00,000` };
        }
        else if (tid === 'CURRENCY_PLUS') {
          const bonus = Math.round((p.cash * 0.1) / 1000) * 1000;
          p.cash += bonus;
          msg = `${p.icon} ${p.name} played CURRENCY +10% (Own) — collected +${formatINR(bonus)} from Bank!`;
          fx = { type: 'sell', companyId: null, color: '#B58932', badge: `+10% CASH`, fly: `💵 +${formatINR(bonus, true)}` };
        }
        else if (tid === 'CURRENCY_MINUS') {
          let target = s.players[action.targetPlayerIdx];
          if (!target || target.idx === p.idx) return { ok: false };
          const reflected = this._consumePoisonPill(target);
          if (reflected) target = p;
          const loss = Math.round((target.cash * 0.1) / 1000) * 1000;
          target.cash = Math.max(0, target.cash - loss);
          if (!reflected && p.idx === 0 && s.matchMetrics) {
            s.matchMetrics.currencyMinusDrained = (s.matchMetrics.currencyMinusDrained || 0) + loss;
          }
          events.push({ type: 'CURRENCY_MINUS_HIT', actorIdx: p.idx, targetIdx: target.idx, loss });
          msg = reflected
            ? `🧪 POISON PILL REFLECTED! ${p.icon} ${p.name}’s Currency −10% bounced back — lost ${formatINR(loss)}!`
            : `${p.icon} ${p.name} hit ${target.icon} ${target.name} with CURRENCY -10% — forfeited ${formatINR(loss)}!`;
          fx = { type: 'sell', companyId: null, color: reflected ? '#0284C7' : '#B83A3A', badge: reflected ? `🧪 REFLECTED` : `-10% RIVAL`, fly: `💸 -${formatINR(loss, true)}` };
        }
        else if (tid === 'DEBENTURE') {
          p.vault.debentures += 1;
          msg = `${p.icon} ${p.name} vaulted a DEBENTURE (Bankruptcy Insurance Shield)!`;
          fx = { type: 'windfall', companyId: null, color: '#C59B43', badge: `🛡️ DEBENTURE`, fly: `🛡️ VAULTED` };
        }
        else if (tid === 'OPTION_CONTRACT') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp)) return { ok: false };
          p.vault.options.push({
            id: `opt_${s.period}_${s.turn}_${p.idx}_${Math.floor(this.nextRandom() * 1e6)}`,
            companyId: comp.id,
            lockedPrice: comp.price,
            expiresRound: s.period + 3
          });
          msg = `${p.icon} ${p.name} locked an OPTION CONTRACT on ${comp.name} @ ₹${comp.price} (valid 3 rounds)!`;
          fx = { type: 'windfall', companyId: comp.id, color: '#C59B43', badge: `🔒 OPT ₹${comp.price}`, fly: `🔒 ${comp.id} ₹${comp.price}` };
        }
        else if (tid === 'CIRCUIT_BREAKER') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp)) return { ok: false };
          comp.circuitBreaker = true;
          msg = `${p.icon} ${p.name} triggered SEBI CIRCUIT BREAKER on ${comp.name} — movement capped at ±₹15!`;
          fx = { type: 'windfall', companyId: comp.id, color: '#9333EA', badge: `⚡ ±₹15 CAP`, fly: `⚡ ${comp.id}` };
        }
        else if (tid === 'STOCK_SPLIT') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp) || comp.price < 10) return { ok: false };
          const newPrice = Math.max(5, Math.round((comp.price / 2) / 5) * 5);
          comp.price = newPrice;
          comp.openPrice = newPrice;
          s.players.forEach(pl => {
            const pos = pl.positions[comp.id];
            if (pos.shares > 0) pos.shares *= 2;
          });
          const gov = this.updateGovernance(comp.id, p.idx);
          if (gov.chairmanChanged) {
            events.push({ type: 'CHAIRMAN_CHANGE', companyId: comp.id, newChairIdx: gov.newChairIdx, prevChairIdx: gov.prevChairIdx, seizedFromRival: gov.seizedFromRival });
          }
          if (p.idx === 0 && s.matchMetrics) s.matchMetrics.humanTriggeredSplit = true;
          msg = `${p.icon} ${p.name} triggered 2:1 STOCK SPLIT on ${comp.name} — Shares 2×, Price now ₹${newPrice}!`;
          fx = { type: 'buy', companyId: comp.id, color: '#9333EA', badge: `2:1 SPLIT`, fly: `✨ ${comp.id} 2:1` };
        }
        else if (tid === 'HOSTILE_BLOCK') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp)) return { ok: false };
          let victim = null;
          if (comp.chairmanIdx !== null && comp.chairmanIdx !== p.idx) {
            victim = s.players[comp.chairmanIdx];
          } else {
            const rivals = s.players.filter(pl => pl.idx !== p.idx && pl.positions[comp.id].shares >= LOT_SIZE)
              .sort((a, b) => b.positions[comp.id].shares - a.positions[comp.id].shares);
            victim = rivals[0] || null;
          }
          if (!victim) return { ok: false };
          const goldenLock = s.goldenShares && s.goldenShares[comp.id] && s.goldenShares[comp.id].includes(victim.idx);
          if (goldenLock) {
            msg = `🏛️ GOLDEN SHARE BLOCKED ${p.icon} ${p.name}’s Hostile Block Deal on ${comp.name}!`;
            fx = { type: 'windfall', companyId: comp.id, color: '#0284C7', badge: `🏛️ BLOCKED`, fly: `🏛️ GOLDEN SHIELD` };
          } else if (this._consumePoisonPill(victim)) {
            const pen = Math.min(p.cash, 50000);
            p.cash -= pen;
            victim.cash += pen;
            msg = `🧪 POISON PILL TRIGGERED! ${victim.icon} ${victim.name} blocked ${p.icon} ${p.name}’s Hostile Block & collected ${formatINR(pen, true)} breakup fee!`;
            fx = { type: 'windfall', companyId: comp.id, color: '#0284C7', badge: `🧪 POISON PILL`, fly: `🧪 BLOCKED!` };
          } else {
          const maxAfford = Math.floor(p.cash / comp.price / LOT_SIZE) * LOT_SIZE;
          const qty = Math.min(20000, victim.positions[comp.id].shares, maxAfford);
          if (qty <= 0) return { ok: false };

          const cost = qty * comp.price;
          const vPos = victim.positions[comp.id];
          const vAvg = vPos.shares > 0 ? vPos.totalCost / vPos.shares : 0;
          vPos.shares -= qty;
          vPos.totalCost = vPos.shares === 0 ? 0 : Math.max(0, vPos.totalCost - vAvg * qty);
          vPos.realizedPnL += (comp.price - vAvg) * qty;
          victim.cash += cost;

          const pPos = p.positions[comp.id];
          p.cash -= cost;
          pPos.shares += qty;
          pPos.totalCost += cost;
          p.trades.push({ round: s.period, turn: s.turn, companyId: comp.id, type: 'BUY', qty, price: comp.price });
          const gov = this.updateGovernance(comp.id, p.idx);
          events.push({ type: 'HOSTILE_BLOCK_HIT', actorIdx: p.idx, victimIdx: victim.idx, companyId: comp.id, qty });
          if (gov.chairmanChanged) {
            events.push({ type: 'CHAIRMAN_CHANGE', companyId: comp.id, newChairIdx: gov.newChairIdx, prevChairIdx: gov.prevChairIdx, seizedFromRival: gov.seizedFromRival });
          }

          msg = `${p.icon} ${p.name} executed HOSTILE BLOCK DEAL on ${comp.name} — seized ${formatShares(qty)} shares from ${victim.name}!`;
          fx = { type: 'buy', companyId: comp.id, color: '#9333EA', badge: `⚔️ BLOCK ${formatShares(qty)}`, fly: `⚔️ ${formatShares(qty)} ${comp.id}` };
          }
        }
        else if (tid === 'INSIDER_PEEK') {
          const target = s.players[action.targetPlayerIdx];
          if (!target || target.idx === p.idx || target.hand.length === 0) return { ok: false };
          const shuffled = seededShuffle(target.hand, () => this.nextRandom());
          const revealed = shuffled.slice(0, Math.min(2, shuffled.length));
          p.vault.intel.push({ targetName: target.name, targetIcon: target.icon, cards: revealed });
          // v5.11: Insider Peek also verifies 1 unverified Hot Rumor!
          let verifiedRumor = null;
          const unverified = Object.values(s.activeRumors || {}).find(r => r && !r.verifiedBy.includes(p.idx));
          if (unverified) {
            unverified.verifiedBy.push(p.idx);
            verifiedRumor = { companyId: unverified.companyId, companyName: unverified.companyName, delta: unverified.delta, outcomeTitle: unverified.outcomeTitle, isBull: unverified.isBull };
          }
          intelReveal = { targetName: target.name, targetIcon: target.icon, cards: revealed, verifiedRumor };
          const rumTag = verifiedRumor ? ` + verified 🔥 ${verifiedRumor.companyName} rumor!` : '';
          msg = `${p.icon} ${p.name} used INSIDER PEEK on ${target.icon} ${target.name} — secretly inspected ${revealed.length} cards${rumTag}`;
          fx = { type: 'windfall', companyId: null, color: '#9333EA', badge: verifiedRumor ? `👁️ PEEK+RUMOR` : `👁️ PEEK`, fly: `👁️ INTEL` };
        }
        else if (tid === 'SHORT_SELL') {
          const comp = s.companies[action.companyId];
          const qty = Math.min(20000, Math.max(LOT_SIZE, Math.floor((action.qty || 10000) / LOT_SIZE) * LOT_SIZE));
          if (!comp || isSpecialAsset(comp)) return { ok: false };
          p.vault.shorts.push({
            id: `sh_${s.period}_${s.turn}_${p.idx}_${Math.floor(this.nextRandom() * 1e6)}`,
            companyId: comp.id,
            qty,
            shortPrice: comp.price
          });
          s.periodFlow[comp.id].push({ playerIdx: p.idx, deltaShares: -qty, turn: s.turn });
          msg = `${p.icon} ${p.name} opened a SHORT SELL on ${formatShares(qty)} ${comp.name} @ ₹${comp.price}!`;
          fx = { type: 'sell', companyId: comp.id, color: '#9333EA', badge: `📉 SHORT ${formatShares(qty)}`, fly: `📉 SHORT ${comp.id}` };
        }

        else if (tid === 'DOUBLE_ACTION') {
          p.extraActions = (p.extraActions || 0) + 2;
          msg = `${p.icon} ${p.name} played ⚡ DOUBLE ACTION — gets 2 consecutive moves right now!`;
          fx = { type: 'windfall', companyId: null, color: '#7C3AED', badge: `⚡ 2× MOVES`, fly: `⚡ FLASH ORDER` };
        }
        else if (tid === 'PROXY_VOTE') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp)) return { ok: false };
          if (!s.proxyVotes) s.proxyVotes = {};
          if (!s.proxyVotes[comp.id]) s.proxyVotes[comp.id] = [];
          if (!s.proxyVotes[comp.id].includes(p.idx)) s.proxyVotes[comp.id].push(p.idx);
          msg = `${p.icon} ${p.name} played ⚖️ PROXY VOTE on ${comp.name} — gained a Showdown Veto seat!`;
          fx = { type: 'windfall', companyId: comp.id, color: '#7C3AED', badge: `⚖️ PROXY`, fly: `⚖️ VETO ${comp.id}` };
        }
        else if (tid === 'DARK_POOL') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp)) return { ok: false };
          const mode = action.mode === 'sell' ? 'sell' : 'buy';
          const reqQty = Math.min(25000, Math.max(LOT_SIZE, Math.floor((action.qty || 10000) / LOT_SIZE) * LOT_SIZE));
          const pos = p.positions[comp.id];
          if (mode === 'buy') {
            const maxAfford = Math.floor(p.cash / comp.price / LOT_SIZE) * LOT_SIZE;
            const qty = Math.min(reqQty, comp.availableShares, maxAfford);
            if (qty <= 0) return { ok: false };
            const cost = qty * comp.price;
            p.cash -= cost;
            pos.shares += qty;
            pos.totalCost += cost;
            comp.availableShares -= qty;
            p.trades.push({ round: s.period, turn: s.turn, companyId: comp.id, type: 'BUY', qty, price: comp.price });
            const gov = this.updateGovernance(comp.id, p.idx);
            if (gov.chairmanChanged) {
              events.push({ type: 'CHAIRMAN_CHANGE', companyId: comp.id, newChairIdx: gov.newChairIdx, prevChairIdx: gov.prevChairIdx, seizedFromRival: gov.seizedFromRival });
            }
          } else {
            const qty = Math.min(reqQty, pos.shares);
            if (qty <= 0) return { ok: false };
            const avg = pos.shares > 0 ? pos.totalCost / pos.shares : 0;
            const proceeds = qty * comp.price;
            p.cash += proceeds;
            pos.shares -= qty;
            pos.totalCost = pos.shares === 0 ? 0 : Math.max(0, pos.totalCost - avg * qty);
            pos.realizedPnL += (comp.price - avg) * qty;
            comp.availableShares += qty;
            if (p.idx === 0 && s.matchMetrics) s.matchMetrics.humanSoldAnyShares = true;
        p.trades.push({ round: s.period, turn: s.turn, companyId: comp.id, type: 'SELL', qty, price: comp.price });
            this.updateGovernance(comp.id, p.idx);
          }
          msg = `${p.icon} ${p.name} executed a confidential 🕵️ DARK POOL order off the Floor Tape.`;
          fx = { type: 'windfall', companyId: null, color: '#334155', badge: `🕵️ DARK POOL`, fly: `🕵️ OFF-TAPE` };
        }
        else if (tid === 'TENDER_BUYBACK') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp)) return { ok: false };
          const pos = p.positions[comp.id];
          const qty = Math.min(20000, pos.shares);
          if (qty <= 0) return { ok: false };
          const buybackPrice = Math.max(comp.price + 5, Math.round((comp.price * 1.25) / 5) * 5);
          const avg = pos.shares > 0 ? pos.totalCost / pos.shares : 0;
          const proceeds = qty * buybackPrice;
          p.cash += proceeds;
          pos.shares -= qty;
          pos.totalCost = pos.shares === 0 ? 0 : Math.max(0, pos.totalCost - avg * qty);
          pos.realizedPnL += (buybackPrice - avg) * qty;
          comp.availableShares += qty;
          p.trades.push({ round: s.period, turn: s.turn, companyId: comp.id, type: 'SELL', qty, price: buybackPrice });
          s.periodFlow[comp.id].push({ playerIdx: p.idx, deltaShares: -qty, turn: s.turn });
          this.updateGovernance(comp.id, p.idx);
          msg = `${p.icon} ${p.name} tendered ${formatShares(qty)} ${comp.name} via 💰 BUYBACK @ ₹${buybackPrice} (+25%) for ${formatINR(proceeds, true)}!`;
          fx = { type: 'sell', companyId: comp.id, color: '#059669', badge: `💰 +25% EXIT`, fly: `💰 +${formatINR(proceeds, true)}` };
        }
        else if (tid === 'RUMOR_MILL') {
          const target = s.players[action.targetPlayerIdx];
          if (!target || target.idx === p.idx) return { ok: false };
          if (this._consumePoisonPill(target)) {
            msg = `🧪 POISON PILL BLOCKED! ${target.icon} ${target.name} deflected ${p.icon} ${p.name}’s Rumor Mill swap!`;
            fx = { type: 'windfall', companyId: null, color: '#0284C7', badge: `🧪 BLOCKED`, fly: `🧪 SHIELD` };
          } else {
          const myPriceIdxs = p.hand.map((c, i) => (c.type === 'price' ? i : -1)).filter(i => i >= 0);
          const theirPriceIdxs = target.hand.map((c, i) => (c.type === 'price' ? i : -1)).filter(i => i >= 0);
          const swapCount = Math.min(2, myPriceIdxs.length, theirPriceIdxs.length);
          if (swapCount <= 0) return { ok: false };
          const pickMy = seededShuffle(myPriceIdxs, () => this.nextRandom()).slice(0, swapCount);
          const pickTheir = seededShuffle(theirPriceIdxs, () => this.nextRandom()).slice(0, swapCount);
          for (let k = 0; k < swapCount; k++) {
            const tmp = p.hand[pickMy[k]];
            p.hand[pickMy[k]] = target.hand[pickTheir[k]];
            target.hand[pickTheir[k]] = tmp;
          }
          msg = `${p.icon} ${p.name} stirred the 🔀 RUMOR MILL — swapped ${swapCount} price card${swapCount > 1 ? 's' : ''} with ${target.icon} ${target.name}!`;
          fx = { type: 'windfall', companyId: null, color: '#7C3AED', badge: `🔀 SWAP ×${swapCount}`, fly: `🔀 RUMOR MILL` };
          }
        }
        else if (tid === 'STOP_LOSS') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp)) return { ok: false };
          if (!Array.isArray(p.vault.stopLosses)) p.vault.stopLosses = [];
          p.vault.stopLosses.push({
            id: `sl_${s.period}_${s.turn}_${p.idx}_${Math.floor(this.nextRandom() * 1e6)}`,
            companyId: comp.id,
            expiresRound: s.period + 2
          });
          msg = `${p.icon} ${p.name} vaulted a 🛡️ STOP-LOSS on ${comp.name} (auto-exits at Open if it drops ₹15+, thru P${s.period + 2})!`;
          fx = { type: 'windfall', companyId: comp.id, color: '#0891B2', badge: `🛡️ STOP-LOSS`, fly: `🛡️ ${comp.id}` };
        }
        else if (tid === 'PROMOTER_FREEZE') {
          let target = s.players[action.targetPlayerIdx];
          if (!target || target.idx === p.idx) return { ok: false };
          const reflected = this._consumePoisonPill(target);
          if (reflected) target = p;
          target.frozenTurns = (target.frozenTurns || 0) + 1;
          msg = reflected
            ? `🧪 POISON PILL REFLECTED! ${p.icon} ${p.name}’s Promoter Freeze bounced back — own next turn blocked!`
            : `${p.icon} ${p.name} slapped 🔒 PROMOTER FREEZE on ${target.icon} ${target.name} — next turn blocked!`;
          fx = { type: 'sell', companyId: null, color: reflected ? '#0284C7' : '#DC2626', badge: reflected ? `🧪 REFLECTED` : `🔒 FROZEN`, fly: `🔒 ${target.name}` };
        }
        else if (tid === 'QIP_ANCHOR') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp)) return { ok: false };
          const absorbed = Math.floor((comp.availableShares * 0.5) / LOT_SIZE) * LOT_SIZE;
          comp.availableShares = Math.max(0, comp.availableShares - absorbed);
          comp.price += 10;
          msg = `${p.icon} ${p.name} triggered 🏦 QIP ANCHOR BUY on ${comp.name} — ${formatShares(absorbed)} shares absorbed & price boosted +₹10 to ₹${comp.price}!`;
          fx = { type: 'buy', companyId: comp.id, color: comp.color, badge: `🏦 QIP +₹10`, fly: `🏦 ${comp.id} +₹10` };
        }
        else if (tid === 'IT_RAID') {
          const rivals = s.players.filter(pl => pl.idx !== p.idx).sort((a, b) => this.getPlayerNetWorth(b) - this.getPlayerNetWorth(a));
          const target = rivals[0];
          if (!target) return { ok: false };
          const nw = this.getPlayerNetWorth(target);
          const tax = Math.max(10000, Math.round((nw * 0.05) / 5000) * 5000);
          let paid = Math.min(target.cash, tax);
          target.cash -= paid;
          let rem = tax - paid;
          if (rem > 0) {
            const heldIds = this.getTradeableIds()
              .filter(cid => target.positions[cid].shares > 0)
              .sort((a, b) => s.companies[b].price - s.companies[a].price);
            for (const cid of heldIds) {
              if (rem <= 0) break;
              const comp = s.companies[cid];
              const pos = target.positions[cid];
              const lotsNeeded = Math.min(pos.shares, Math.ceil((rem / Math.max(1, comp.price)) / LOT_SIZE) * LOT_SIZE);
              const qty = Math.min(pos.shares, Math.max(LOT_SIZE, lotsNeeded));
              const avg = pos.shares > 0 ? pos.totalCost / pos.shares : 0;
              const proceeds = qty * comp.price;
              pos.shares -= qty;
              pos.totalCost = pos.shares === 0 ? 0 : Math.max(0, pos.totalCost - avg * qty);
              pos.realizedPnL += (comp.price - avg) * qty;
              if (!isSpecialAsset(comp)) comp.availableShares += qty;
              this.updateGovernance(cid);
              const take = Math.min(rem, proceeds);
              rem -= take;
              paid += take;
              target.cash += (proceeds - take);
            }
          }
          if (target.idx === 0 && s.matchMetrics) s.matchMetrics.humanHitByRaid = true;
          msg = `${p.icon} ${p.name} triggered 💸 IT / ED RAID on leader ${target.icon} ${target.name} — taxed ${formatINR(paid, true)} (5% Net Worth)!`;
          fx = { type: 'sell', companyId: null, color: '#DC2626', badge: `💸 RAID −${formatINR(paid, true)}`, fly: `💸 IT RAID` };
        }
        else if (tid === 'SEBI_ASM_LOCK') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp) || comp.asmLocked) return { ok: false };
          comp.asmLocked = true;
          msg = `🚨 ${p.icon} ${p.name} placed ${comp.name} under SEBI ASM LOCK — all further BUYs blocked this period!`;
          fx = { type: 'sell', companyId: comp.id, color: '#DC2626', badge: `🚨 ASM LOCK`, fly: `🚨 ${comp.id} LOCKED` };
        }
        else if (tid === 'PLEDGE_INVOCATION') {
          let target = s.players[action.targetPlayerIdx];
          if (!target || target.idx === p.idx) return { ok: false };
          const reflected = this._consumePoisonPill(target);
          if (reflected) target = p;
          if ((target.loan || 0) > 0) {
            const callAmt = Math.min(target.loan, 100000);
            let paid = Math.min(target.cash, callAmt);
            target.cash -= paid;
            target.loan -= paid;
            let rem = callAmt - paid;
            if (rem > 0) {
              const heldIds = this.getTradeableIds().filter(cid => target.positions[cid].shares > 0).sort((a, b) => s.companies[b].price - s.companies[a].price);
              for (const cid of heldIds) {
                if (rem <= 0) break;
                const comp = s.companies[cid];
                const pos = target.positions[cid];
                const qty = Math.min(pos.shares, Math.max(LOT_SIZE, Math.ceil((rem / Math.max(1, comp.price)) / LOT_SIZE) * LOT_SIZE));
                const avg = pos.shares > 0 ? pos.totalCost / pos.shares : 0;
                const proceeds = qty * comp.price;
                pos.shares -= qty;
                pos.totalCost = pos.shares === 0 ? 0 : Math.max(0, pos.totalCost - avg * qty);
                pos.realizedPnL += (comp.price - avg) * qty;
                if (!isSpecialAsset(comp)) comp.availableShares += qty;
                this.updateGovernance(cid);
                const applied = Math.min(rem, proceeds);
                target.loan = Math.max(0, target.loan - applied);
                target.cash += (proceeds - applied);
                paid += applied;
                rem -= applied;
              }
            }
            msg = reflected
              ? `🧪 POISON PILL REFLECTED! ${p.icon} ${p.name}’s Pledge Invocation forced ${formatINR(paid, true)} of their own debt repayment!`
              : `🧲 ${p.icon} ${p.name} triggered PLEDGE INVOCATION on ${target.icon} ${target.name} — forced ${formatINR(paid, true)} margin repayment!`;
          } else {
            const fine = Math.min(target.cash, 40000);
            target.cash -= fine;
            msg = reflected
              ? `🧪 POISON PILL REFLECTED! ${p.icon} ${p.name} paid ${formatINR(fine, true)} SEBI collateral penalty!`
              : `🧲 ${p.icon} ${p.name} hit ${target.icon} ${target.name} with PLEDGE INVOCATION — ₹${(fine / 1000).toFixed(0)}K collateral penalty!`;
          }
          fx = { type: 'sell', companyId: null, color: reflected ? '#0284C7' : '#DC2626', badge: reflected ? `🧪 REFLECTED` : `🧲 PLEDGE CALL`, fly: `🧲 PLEDGE` };
        }
        else if (tid === 'POISON_PILL') {
          if (!Array.isArray(p.vault.poisonPills)) p.vault.poisonPills = [];
          p.vault.poisonPills.push({ id: `pp_${s.period}_${s.turn}_${p.idx}`, expiresRound: s.period + 1 });
          msg = `🧪 ${p.icon} ${p.name} vaulted a POISON PILL — next hostile attack reflects back (thru P${s.period + 1})!`;
          fx = { type: 'windfall', companyId: null, color: '#0284C7', badge: `🧪 POISON PILL`, fly: `🧪 SHIELDED` };
        }
        else if (tid === 'GOLDEN_SHARE') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp) || (p.positions[comp.id]?.shares || 0) <= 0) return { ok: false };
          if (!s.goldenShares) s.goldenShares = {};
          if (!s.goldenShares[comp.id]) s.goldenShares[comp.id] = [];
          if (!s.goldenShares[comp.id].includes(p.idx)) s.goldenShares[comp.id].push(p.idx);
          msg = `🏛️ ${p.icon} ${p.name} played GOLDEN SHARE on ${comp.name} — +1 Showdown Veto tier & Hostile Block shield!`;
          fx = { type: 'windfall', companyId: comp.id, color: '#0284C7', badge: `🏛️ GOLDEN`, fly: `🏛️ ${comp.id} +1 TIER` };
        }
        else if (tid === 'COPYCAT_ORDER') {
          const last = s.lastPublicTrade;
          if (!last || !s.companies[last.companyId]) return { ok: false };
          const comp = s.companies[last.companyId];
          const execPx = last.price;
          const pos = p.positions[comp.id];
          if (last.type === 'BUY') {
            if (comp.asmLocked) return { ok: false };
            const maxAfford = Math.floor(p.cash / execPx / LOT_SIZE) * LOT_SIZE;
            const qty = Math.min(25000, last.qty, comp.availableShares, maxAfford);
            if (qty <= 0) return { ok: false };
            const cost = qty * execPx;
            p.cash -= cost;
            pos.shares += qty;
            pos.totalCost += cost;
            comp.availableShares -= qty;
            p.trades.push({ round: s.period, turn: s.turn, companyId: comp.id, type: 'BUY', qty, price: execPx });
            s.periodFlow[comp.id].push({ playerIdx: p.idx, deltaShares: qty, turn: s.turn });
            const gov = this.updateGovernance(comp.id, p.idx);
            if (gov.chairmanChanged) events.push({ type: 'CHAIRMAN_CHANGE', companyId: comp.id, newChairIdx: gov.newChairIdx, prevChairIdx: gov.prevChairIdx, seizedFromRival: gov.seizedFromRival });
            msg = `🪞 ${p.icon} ${p.name} used COPYCAT ORDER — mirrored BUY ${formatShares(qty)} ${comp.name} @ ₹${execPx}!`;
            fx = { type: 'buy', companyId: comp.id, color: comp.color, badge: `🪞 COPY +${formatShares(qty)}`, fly: `🪞 ${comp.id} @ ₹${execPx}` };
          } else {
            const qty = Math.min(25000, last.qty, pos.shares);
            if (qty <= 0) return { ok: false };
            const avg = pos.shares > 0 ? pos.totalCost / pos.shares : 0;
            const proceeds = qty * execPx;
            p.cash += proceeds;
            pos.shares -= qty;
            pos.totalCost = pos.shares === 0 ? 0 : Math.max(0, pos.totalCost - avg * qty);
            pos.realizedPnL += (execPx - avg) * qty;
            comp.availableShares += qty;
            p.trades.push({ round: s.period, turn: s.turn, companyId: comp.id, type: 'SELL', qty, price: execPx });
            s.periodFlow[comp.id].push({ playerIdx: p.idx, deltaShares: -qty, turn: s.turn });
            this.updateGovernance(comp.id, p.idx);
            msg = `🪞 ${p.icon} ${p.name} used COPYCAT ORDER — mirrored SELL ${formatShares(qty)} ${comp.name} @ ₹${execPx}!`;
            fx = { type: 'sell', companyId: comp.id, color: '#059669', badge: `🪞 COPY −${formatShares(qty)}`, fly: `🪞 +${formatINR(proceeds, true)}` };
          }
        }
        else if (tid === 'OFS_DISCOUNT') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp) || comp.asmLocked) return { ok: false };
          if (comp.availableShares < Math.round(comp.maxShares * 0.4)) return { ok: false };
          const ofsPrice = Math.max(5, Math.min(comp.price - 5, Math.round((comp.price * 0.85) / 5) * 5));
          const maxAfford = Math.floor(p.cash / ofsPrice / LOT_SIZE) * LOT_SIZE;
          const qty = Math.min(25000, comp.availableShares, maxAfford);
          if (qty <= 0) return { ok: false };
          const cost = qty * ofsPrice;
          p.cash -= cost;
          p.positions[comp.id].shares += qty;
          p.positions[comp.id].totalCost += cost;
          comp.availableShares -= qty;
          p.trades.push({ round: s.period, turn: s.turn, companyId: comp.id, type: 'BUY', qty, price: ofsPrice });
          s.periodFlow[comp.id].push({ playerIdx: p.idx, deltaShares: qty, turn: s.turn });
          const gov = this.updateGovernance(comp.id, p.idx);
          if (gov.chairmanChanged) events.push({ type: 'CHAIRMAN_CHANGE', companyId: comp.id, newChairIdx: gov.newChairIdx, prevChairIdx: gov.prevChairIdx, seizedFromRival: gov.seizedFromRival });
          msg = `🏷️ ${p.icon} ${p.name} grabbed OFS FLOOR DISCOUNT — bought ${formatShares(qty)} ${comp.name} @ ₹${ofsPrice} (−15%)!`;
          fx = { type: 'buy', companyId: comp.id, color: comp.color, badge: `🏷️ OFS ₹${ofsPrice}`, fly: `🏷️ +${formatShares(qty)} ${comp.id}` };
        }
        else if (tid === 'REVERSE_SPLIT') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp)) return { ok: false };
          const newPrice = Math.min(400, comp.price * 2);
          comp.price = newPrice;
          comp.openPrice = Math.min(400, comp.openPrice * 2);
          let totalReturned = 0;
          s.players.forEach(pl => {
            const pos = pl.positions[comp.id];
            if (pos.shares > 0) {
              const keep = Math.max(LOT_SIZE, Math.floor((pos.shares / 2) / LOT_SIZE) * LOT_SIZE);
              totalReturned += (pos.shares - keep);
              pos.shares = keep;
            }
          });
          comp.availableShares = Math.min(comp.maxShares, comp.availableShares + totalReturned);
          const gov = this.updateGovernance(comp.id, p.idx);
          if (gov.chairmanChanged) events.push({ type: 'CHAIRMAN_CHANGE', companyId: comp.id, newChairIdx: gov.newChairIdx, prevChairIdx: gov.prevChairIdx, seizedFromRival: gov.seizedFromRival });
          msg = `📐 ${p.icon} ${p.name} triggered 1:2 REVERSE SPLIT on ${comp.name} — Shares ½, Price now ₹${newPrice}!`;
          fx = { type: 'sell', companyId: comp.id, color: '#D97706', badge: `📐 1:2 SPLIT`, fly: `📐 ${comp.id} ₹${newPrice}` };
        }
        else if (tid === 'SECTOR_ROTATION') {
          const sec = action.sector;
          const peers = s.activeCompanyIds.map(id => s.companies[id]).filter(c => c && c.sector === sec && !c.suspended);
          if (peers.length < 2) return { ok: false };
          peers.sort((a, b) => b.price - a.price);
          const highC = peers[0];
          const lowC = peers[peers.length - 1];
          highC.price = Math.max(10, highC.price - 10);
          lowC.price += 10;
          msg = `🔄 ${p.icon} ${p.name} triggered SECTOR ROTATION (${sec}): ${highC.name} −₹10 (₹${highC.price}) → ${lowC.name} +₹10 (₹${lowC.price})!`;
          fx = { type: 'windfall', companyId: lowC.id, color: lowC.color, badge: `🔄 ROTATION`, fly: `🔄 ${sec}` };
        }
        else if (tid === 'WHISTLEBLOWER_LEAK') {
          const target = s.players[action.targetPlayerIdx];
          if (!target || target.idx === p.idx) return { ok: false };
          const pCards = target.hand.filter(c => c.type === 'price').sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
          const topCard = pCards[0] || null;
          if (!topCard) return { ok: false };
          const tComp = s.companies[topCard.companyId];
          let rumLeak = '';
          const tRum = Object.values(s.activeRumors || {}).find(r => r && r.verifiedBy.includes(target.idx));
          if (tRum) {
            s.players.forEach(pl => { if (!tRum.verifiedBy.includes(pl.idx)) tRum.verifiedBy.push(pl.idx); });
            rumLeak = ` + leaked 🔥 ${tRum.companyName} (${tRum.delta > 0 ? '+' : ''}₹${tRum.delta})!`;
          }
          const leakTxt = `📢 LEAKED: ${target.name} holds ${tComp ? tComp.name : topCard.companyId} ${topCard.delta > 0 ? '+' : ''}₹${topCard.delta}${rumLeak}`;
          this.logTape(p, leakTxt, 'brass');
          msg = `📢 ${p.icon} ${p.name} blew the WHISTLEBLOWER LEAK on ${target.icon} ${target.name} — exposed ${tComp ? tComp.name : topCard.companyId} (${topCard.delta > 0 ? '+' : ''}₹${topCard.delta}) to the entire floor!${rumLeak}`;
          fx = { type: 'windfall', companyId: topCard.companyId, color: '#9333EA', badge: `📢 LEAKED`, fly: `📢 ${topCard.companyId} ${topCard.delta > 0 ? '+' : ''}₹${topCard.delta}` };
        }
        else if (tid === 'FAKE_ORDER_BLUFF') {
          const comp = s.companies[action.companyId];
          if (!comp || isSpecialAsset(comp)) return { ok: false };
          const side = action.mode === 'sell' ? 'sell' : 'buy';
          const fakeQty = 30000;
          if (!s.periodFlow[comp.id]) s.periodFlow[comp.id] = [];
          s.periodFlow[comp.id].push({ playerIdx: p.idx, deltaShares: side === 'buy' ? fakeQty : -fakeQty, turn: s.turn });
          this.logTape(p, `${side === 'buy' ? 'Bought' : 'Sold'} ${formatShares(fakeQty)} ${comp.id} @ ₹${comp.price}`, side);
          msg = `🎭 ${p.icon} ${p.name} printed a FAKE ORDER BLUFF on the Floor Tape (30K ${side.toUpperCase()} ${comp.name} — ₹0 spent)!`;
          fx = { type: 'windfall', companyId: comp.id, color: '#7C3AED', badge: `🎭 BLUFF`, fly: `🎭 GHOST 30K` };
        }
        else if (tid === 'GREY_MARKET_SNIPE') {
          if (!Array.isArray(s.spareDeck) || s.spareDeck.length === 0) return { ok: false };
          const takeIdx = Math.max(0, Math.min(Math.min(2, s.spareDeck.length - 1), Number(action.takeIdx) || 0));
          const dropUid = action.dropUid;
          const drawn = s.spareDeck.splice(takeIdx, 1)[0];
          if (dropUid && dropUid !== card.uid) {
            const dIdx = p.hand.findIndex(c => c.uid === dropUid);
            if (dIdx >= 0) {
              const dropped = p.hand.splice(dIdx, 1)[0];
              s.spareDeck.push(dropped);
            }
          }
          p.hand.push(drawn);
          msg = `🔁 ${p.icon} ${p.name} pulled a GREY MARKET SNIPE — swapped 1 hand card with the spare deck!`;
          fx = { type: 'windfall', companyId: null, color: '#9333EA', badge: `🔁 SNIPED`, fly: `🔁 GREY MKT` };
        }

        const curIdx = p.hand.findIndex(c => c.uid === card.uid);
        if (curIdx >= 0) p.hand.splice(curIdx, 1);
        if (s.stats && s.stats.trumpsPlayed) {
          s.stats.trumpsPlayed[p.idx] = (s.stats.trumpsPlayed[p.idx] || 0) + 1;
        }
        if (p.idx === 0 && s.stats && s.stats.cardCounts) {
          s.stats.cardCounts[tid] = (s.stats.cardCounts[tid] || 0) + 1;
        }
        if (p.idx === 0 && s.matchMetrics) {
          if (tid === 'DOUBLE_ACTION') s.matchMetrics.humanPlayedDoubleAction = true;
          if (tid === 'DARK_POOL') s.matchMetrics.humanPlayedDarkPool = true;
        }
        this.logTape(p, tid === 'DARK_POOL' ? 'Executed a Dark Pool order' : msg.replace(`${p.icon} ${p.name} `, ''), 'brass');
        return { ok: true, msg, tone: 'brass', fx, intelReveal, events };
      }

      case 'EXERCISE_OPTION': {
        const p = s.players[action.playerIdx];
        const optIdx = p.vault.options.findIndex(o => o.id === action.optionId);
        if (optIdx === -1) return { ok: false };
        const opt = p.vault.options[optIdx];
        const comp = s.companies[opt.companyId];
        const pos = p.positions[comp.id];

        if (action.mode === 'buy') {
          const maxAfford = Math.floor(p.cash / opt.lockedPrice / LOT_SIZE) * LOT_SIZE;
          const qty = Math.min(25000, comp.availableShares, maxAfford, Math.floor((action.qty || 25000) / LOT_SIZE) * LOT_SIZE);
          if (qty <= 0) return { ok: false };
          const cost = qty * opt.lockedPrice;
          p.cash -= cost;
          pos.shares += qty;
          pos.totalCost += cost;
          comp.availableShares -= qty;
          p.trades.push({ round: s.period, turn: s.turn, companyId: comp.id, type: 'BUY', qty, price: opt.lockedPrice });
          const gov = this.updateGovernance(comp.id, p.idx);
          if (gov.chairmanChanged) {
            events.push({ type: 'CHAIRMAN_CHANGE', companyId: comp.id, newChairIdx: gov.newChairIdx, prevChairIdx: gov.prevChairIdx, seizedFromRival: gov.seizedFromRival });
          }
          p.vault.options.splice(optIdx, 1);
          const msg = `${p.icon} ${p.name} EXERCISED OPTION — BOUGHT ${formatShares(qty)} ${comp.name} @ locked ₹${opt.lockedPrice}!`;
          this.logTape(p, `Exercised Option: Buy ${formatShares(qty)} ${comp.id} @ ₹${opt.lockedPrice}`, 'buy');
          return { ok: true, msg, tone: 'buy', events, fx: { type: 'buy', companyId: comp.id, color: comp.color, badge: `🔒 OPT BUY`, fly: `🔒 +${formatShares(qty)} ${comp.id}` } };
        } else {
          const qty = Math.min(pos.shares, Math.floor((action.qty || pos.shares) / LOT_SIZE) * LOT_SIZE);
          if (qty <= 0) return { ok: false };
          const avg = pos.shares > 0 ? pos.totalCost / pos.shares : 0;
          const proceeds = qty * opt.lockedPrice;
          p.cash += proceeds;
          pos.shares -= qty;
          pos.totalCost = pos.shares === 0 ? 0 : Math.max(0, pos.totalCost - avg * qty);
          pos.realizedPnL += (opt.lockedPrice - avg) * qty;
          comp.availableShares += qty;
          p.trades.push({ round: s.period, turn: s.turn, companyId: comp.id, type: 'SELL', qty, price: opt.lockedPrice });
          this.updateGovernance(comp.id);
          p.vault.options.splice(optIdx, 1);
          const msg = `${p.icon} ${p.name} EXERCISED OPTION — SOLD ${formatShares(qty)} ${comp.name} @ locked ₹${opt.lockedPrice}!`;
          this.logTape(p, `Exercised Option: Sell ${formatShares(qty)} ${comp.id} @ ₹${opt.lockedPrice}`, 'sell');
          return { ok: true, msg, tone: 'sell', events, fx: { type: 'sell', companyId: comp.id, color: '#1E776B', badge: `🔒 OPT SELL`, fly: `💵 +${formatINR(proceeds, true)}` } };
        }
      }

      case 'CLAIM_DEBENTURE': {
        const p = s.players[action.playerIdx];
        const clIdx = p.vault.pendingClaims.findIndex(c => c.id === action.claimId);
        if (clIdx === -1 || p.vault.debentures <= 0) return { ok: false };
        const claim = p.vault.pendingClaims[clIdx];
        p.vault.debentures -= 1;
        p.vault.pendingClaims.splice(clIdx, 1);
        p.cash += claim.lostCost;
        if (p.idx === 0 && s.matchMetrics) s.matchMetrics.claimedDebenture = true;
        events.push({ type: 'DEBENTURE_CLAIMED', playerIdx: p.idx, amount: claim.lostCost, companyId: claim.companyId });
        const msg = `🛡️ ${p.icon} ${p.name} claimed DEBENTURE on ${claim.companyName} — recovered ${formatINR(claim.lostCost)}!`;
        this.logTape(p, `Claimed Debenture: +${formatINR(claim.lostCost, true)}`, 'brass');
        return { ok: true, msg, tone: 'brass', events };
      }

      case 'CHAIRMAN_POWER': {
        if (!s.config.chairmanPowerEnabled) return { ok: false };
        const p = s.players[action.playerIdx];
        const comp = s.companies[action.companyId];
        if (!p || !comp || isSpecialAsset(comp) || comp.chairmanIdx !== p.idx || comp.chairmanPowerUsed) return { ok: false };
        comp.chairmanPowerUsed = true;
        const mode = action.mode === 'dividend' ? 'dividend' : 'reinvest';
        let msg = '';
        let fx = null;
        if (mode === 'dividend') {
          let totalPaid = 0;
          s.players.forEach(pl => {
            const sh = pl.positions[comp.id]?.shares || 0;
            if (sh > 0) {
              const pay = sh * 5;
              pl.cash += pay;
              totalPaid += pay;
            }
          });
          msg = `🏛️ Chairman ${p.icon} ${p.name} declared ₹5/sh BOARD DIVIDEND on ${comp.name} (${formatINR(totalPaid, true)} paid)!`;
          fx = { type: 'windfall', companyId: comp.id, color: '#15803D', badge: `👑 DIV +₹5/sh`, fly: `💰 ${comp.id} DIV` };
        } else {
          comp.price += 5;
          msg = `🏛️ Chairman ${p.icon} ${p.name} REINVESTED profits in ${comp.name} — share price boosted +₹5 to ₹${comp.price}!`;
          fx = { type: 'buy', companyId: comp.id, color: comp.color, badge: `👑 REINVEST +₹5`, fly: `📈 ${comp.id} +₹5` };
        }
        this.logTape(p, mode === 'dividend' ? `Boardroom Dividend ₹5/sh on ${comp.id}` : `Boardroom Reinvest +₹5 on ${comp.id}`, 'brass');
        return { ok: true, msg, tone: 'brass', fx, events };
      }

      case 'RESOLVE_AUCTION': {
        const auc = s.pendingAuction;
        if (!auc || auc.resolved) return { ok: false };
        const humanBids = action.humanBids || {}; // { [playerIdx]: { lotId, amount } }
        const allBidsByLot = {};
        auc.lots.forEach(l => { allBidsByLot[l.id] = []; });

        // Register human bids
        Object.entries(humanBids).forEach(([pIdxStr, bid]) => {
          const pIdx = Number(pIdxStr);
          const pl = s.players[pIdx];
          if (!pl || !bid || !bid.lotId) return;
          const lot = auc.lots.find(l => l.id === bid.lotId);
          const amt = Math.floor((Number(bid.amount) || 0) / 5000) * 5000;
          if (lot && amt >= lot.reserve && amt <= pl.cash) {
            allBidsByLot[lot.id].push({ playerIdx: pIdx, amount: amt });
          }
        });

        // Generate smart AI sealed bids (each AI bids on at most 1 lot)
        s.players.forEach(ai => {
          if (!ai.isAI) return;
          const affordableLots = auc.lots.filter(l => ai.cash >= l.reserve + 25000);
          if (affordableLots.length === 0) return;
          if (this.nextRandom() < 0.22) return; // Some bots pass to stay liquid
          const pick = affordableLots[Math.floor(this.nextRandom() * affordableLots.length)];
          const agg = (ai.aiDifficulty === 'dalalgod' || ai.aiDifficulty === 'syndicate') ? 1.15 : ai.aiDifficulty === 'casual' ? 0.90 : 1.02;
          const targetVal = pick.mktVal * (0.78 + this.nextRandom() * 0.34) * agg;
          const maxCap = Math.floor((ai.cash * 0.55) / 5000) * 5000;
          const bidAmt = Math.min(maxCap, Math.max(pick.reserve, Math.round(targetVal / 5000) * 5000));
          if (bidAmt >= pick.reserve && bidAmt <= ai.cash) {
            allBidsByLot[pick.id].push({ playerIdx: ai.idx, amount: bidAmt });
          }
        });

        const results = [];
        auc.lots.forEach(lot => {
          const bids = (allBidsByLot[lot.id] || []).sort((a, b) => (b.amount - a.amount) || (a.playerIdx - b.playerIdx));
          const winBid = bids.find(b => s.players[b.playerIdx].cash >= b.amount) || null;
          if (!winBid) {
            results.push({ lotId: lot.id, label: lot.label, companyName: lot.companyName, qty: lot.qty, winnerIdx: null, winnerName: 'Unsold', winnerIcon: '🏛️', amount: 0 });
            return;
          }
          const winner = s.players[winBid.playerIdx];
          const comp = s.companies[lot.companyId];
          const qty = Math.min(lot.qty, comp.availableShares);
          winner.cash -= winBid.amount;
          winner.positions[comp.id].shares += qty;
          winner.positions[comp.id].totalCost += winBid.amount;
          comp.availableShares -= qty;
          winner.hand.push(lot.hiddenPriceCard, lot.hiddenWildCard);
          const gov = this.updateGovernance(comp.id, winner.idx);
          if (gov.chairmanChanged) {
            events.push({ type: 'CHAIRMAN_CHANGE', companyId: comp.id, newChairIdx: gov.newChairIdx, prevChairIdx: gov.prevChairIdx, seizedFromRival: gov.seizedFromRival });
          }
          this.logTape(winner, `Won ${lot.label}: ${formatShares(qty)} ${comp.id} + 2 Mystery Cards (${formatINR(winBid.amount, true)})`, 'brass');
          results.push({
            lotId: lot.id,
            label: lot.label,
            companyId: comp.id,
            companyName: comp.name,
            qty,
            winnerIdx: winner.idx,
            winnerName: winner.name,
            winnerIcon: winner.icon,
            amount: winBid.amount,
            hiddenPriceCard: lot.hiddenPriceCard,
            hiddenWildCard: lot.hiddenWildCard
          });
        });

        auc.resolved = true;
        auc.results = results;
        s.lastAuctionSummary = { period: auc.period, results };
        return { ok: true, results, events };
      }

      case 'SETTLE_POST_ROUND': {
        const stockResults = Array.isArray(action.stockResults) ? action.stockResults : [];
        const contagionEvents = [];
        const capitalCalls = [];
        const wealthTaxNotes = [];

        if (s.config.contagionEnabled) {
          const appliedDelta = {};
          stockResults.forEach(r => {
            if (!r || r.isGold || r.isIndex) return;
            const src = s.companies[r.id];
            if (!src) return;
            const isCrash = r.insolvent || (r.delta <= -25);
            const isMegaRally = !r.insolvent && r.delta >= 20 && r.close >= 200;
            if (!isCrash && !isMegaRally) return;
            s.activeCompanyIds.forEach(peerId => {
              if (peerId === r.id) return;
              const peer = s.companies[peerId];
              if (!peer || peer.sector !== src.sector || peer.suspended || peer.bankruptThisRound) return;
              const hit = isCrash ? -10 : 5;
              appliedDelta[peerId] = (appliedDelta[peerId] || 0) + hit;
              contagionEvents.push({
                sourceName: r.name,
                peerId,
                peerName: peer.name,
                sector: src.sector,
                delta: hit,
                reason: isCrash ? 'Domino Crash' : 'Sector Halo'
              });
            });
          });
          Object.entries(appliedDelta).forEach(([peerId, d]) => {
            const peer = s.companies[peerId];
            const resObj = stockResults.find(x => x.id === peerId);
            if (peer && resObj && !resObj.insolvent) {
              const nextPx = Math.max(10, peer.price + d);
              const actual = nextPx - peer.price;
              peer.price = nextPx;
              resObj.close = nextPx;
              resObj.delta += actual;
            }
          });
        }

        if ((s.config.ascensionLevel || 0) >= 5) {
          s.activeCompanyIds.forEach(cid => {
            const comp = s.companies[cid];
            if (!comp || comp.bankruptThisRound || comp.price > 25) return;
            s.players.forEach(pl => {
              const pos = pl.positions[cid];
              if (!pos || pos.shares < 5000) return;
              const callCost = pos.shares * 5;
              if (pl.cash >= callCost) {
                pl.cash -= callCost;
                pos.totalCost += callCost;
                capitalCalls.push(`${pl.icon} ${pl.name} paid ${formatINR(callCost, true)} Capital Call on ${comp.name}`);
              } else {
                const cut = Math.max(LOT_SIZE, Math.floor((pos.shares * 0.25) / LOT_SIZE) * LOT_SIZE);
                const avg = pos.totalCost / Math.max(1, pos.shares);
                pos.shares -= cut;
                pos.totalCost = Math.max(0, pos.totalCost - avg * cut);
                comp.availableShares = Math.min(comp.maxShares, comp.availableShares + cut);
                this.updateGovernance(cid);
                capitalCalls.push(`${pl.icon} ${pl.name} diluted −${formatShares(cut)} ${comp.name} (missed Capital Call)`);
              }
            });
          });
        }

        if ((s.config.ascensionLevel || 0) >= 10 && s.period > 0 && s.period % 3 === 0) {
          s.players.forEach(pl => {
            if (pl.cash > 300000) {
              const tax = Math.max(1000, Math.round(((pl.cash - 300000) * 0.10) / 1000) * 1000);
              pl.cash -= tax;
              wealthTaxNotes.push(`${pl.icon} ${pl.name} paid ${formatINR(tax, true)} idle-cash Wealth Tax`);
            }
          });
        }

        // 4. v5.11 Forced M&A Buyouts (Distressed Small-Cap <= ₹20 acquired by thriving >= ₹120 peer -> ₹25/sh + Top-2 Takeover Bonus + Fresh IPO!)
        const maBuyouts = [];
        if (s.config.maBuyoutsEnabled) {
          const distressed = s.activeCompanyIds.filter(cid => {
            const c = s.companies[cid];
            return c && c.tier === 'small' && !c.bankruptThisRound && !c.suspended && c.price > 0 && c.price <= 20;
          });
          distressed.forEach(cid => {
            const target = s.companies[cid];
            if (!target) return;
            const acquirerId = s.activeCompanyIds.find(aid => {
              const a = s.companies[aid];
              return aid !== cid && a && !a.bankruptThisRound && a.sector === target.sector && a.price >= 120;
            }) || s.activeCompanyIds.find(aid => {
              const a = s.companies[aid];
              return aid !== cid && a && !a.bankruptThisRound && a.tier === 'blue' && a.price >= 140;
            });
            if (!acquirerId) return;
            const acquirer = s.companies[acquirerId];
            const buyoutPrice = 25;

            // Rank top shareholders before payout for Takeover Bonus (+₹1.5L for #1, +₹75K for #2, min 10K shares)
            const holders = s.players
              .map(pl => ({ pl, shares: pl.positions[cid]?.shares || 0 }))
              .filter(h => h.shares > 0)
              .sort((a, b) => b.shares - a.shares);

            const bonusWinners = [];
            holders.forEach((h, rankIdx) => {
              const pos = h.pl.positions[cid];
              const payout = h.shares * buyoutPrice;
              const bonus = (rankIdx === 0 && h.shares >= 10000) ? 150000 : (rankIdx === 1 && h.shares >= 10000) ? 75000 : 0;
              h.pl.cash += payout + bonus;
              pos.realizedPnL += (payout + bonus) - pos.totalCost;
              pos.shares = 0;
              pos.totalCost = 0;
              if (bonus > 0) bonusWinners.push(`${h.pl.icon} ${h.pl.name} (+${formatINR(bonus, true)})`);
            });

            // Replace acquired ticker with a Fresh IPO from the 30-stock bench
            const usedSet = new Set([...s.activeCompanyIds, ...(s.delistedIds || [])]);
            const bench = COMPANY_ROSTER.filter(c => !usedSet.has(c.id));
            let freshIpoName = null;
            let freshIpoPrice = 30;
            if (bench.length > 0) {
              const pick = bench[Math.floor(this.nextRandom() * bench.length)];
              freshIpoPrice = Math.max(25, Math.min(40, Math.round(pick.startPrice / 5) * 5));
              const slotIdx = s.activeCompanyIds.indexOf(cid);
              if (slotIdx >= 0) {
                if (!Array.isArray(s.delistedIds)) s.delistedIds = [];
                s.delistedIds.push(cid);
                s.activeCompanyIds[slotIdx] = pick.id;
                s.companies[pick.id] = {
                  ...pick,
                  color: target.color,
                  glyph: target.glyph,
                  maxShares: target.maxShares,
                  price: freshIpoPrice,
                  openPrice: freshIpoPrice,
                  availableShares: target.maxShares,
                  suspended: false,
                  asmLocked: false,
                  circuitBreaker: false,
                  chairmanIdx: null,
                  hungBoard: false,
                  chairmanPowerUsed: false,
                  bankruptcyCount: 0,
                  bankruptThisRound: false,
                  debtFloor: 0
                };
                s.players.forEach(pl => {
                  if (!pl.positions[pick.id]) pl.positions[pick.id] = { shares: 0, totalCost: 0, realizedPnL: 0 };
                });
                if (!s.priceHistory[0]) s.priceHistory[0] = {};
                s.priceHistory[0][pick.id] = freshIpoPrice;
                freshIpoName = pick.name;
              }
            } else {
              target.availableShares = target.maxShares;
              target.chairmanIdx = null;
              target.hungBoard = false;
              target.price = 25;
            }
            maBuyouts.push({
              targetName: target.name,
              acquirerName: acquirer.name,
              buyoutPrice,
              bonusWinners,
              freshIpoName,
              freshIpoPrice
            });
          });
        }

        s.lastContagionEvents = contagionEvents;
        s.lastCapitalCalls = capitalCalls;
        s.lastWealthTaxNotes = wealthTaxNotes;
        s.lastMaBuyouts = maBuyouts;
        return { ok: true, contagionEvents, capitalCalls, wealthTaxNotes, maBuyouts, events };
      }

      case 'SETTLE_NIFTY': {
        const nifty = s.companies.NIFTY;
        if (!nifty) return { ok: false };
        const stockResults = Array.isArray(action.stockResults) ? action.stockResults : [];
        let openSum = 0;
        let closeSum = 0;
        let crashCount = 0;
        let bankruptCount = 0;
        stockResults.forEach(r => {
          if (r && !r.isGold && !r.isIndex && r.open > 0) {
            const effClose = r.insolvent ? 0 : r.close;
            openSum += r.open;
            closeSum += effClose;
            if (r.insolvent) bankruptCount++;
            else if (r.delta <= -15) crashCount++;
          }
        });
        const weightedPct = openSum > 0 ? ((closeSum - openSum) / openSum) * 100 : 0;
        const macroPct = s.config.macroEnabled ? getMacroNiftyPct(s.currentMacro) : 0;
        const regimePct = s.currentRegime ? (s.currentRegime.niftyPct || 0) : 0;
        const panicPct = (bankruptCount > 0 || crashCount >= 3) ? -8 : (crashCount >= 2 ? -5 : 0);
        const totalPct = Math.round(weightedPct + macroPct + regimePct + panicPct);
        const rawDelta = Math.round(((nifty.price * totalPct) / 100) / 5) * 5;
        const newPrice = Math.max(NIFTY_DEF.minPrice, nifty.price + rawDelta);
        const actualDelta = newPrice - nifty.openPrice;
        nifty.price = newPrice;
        return {
          ok: true,
          events,
          result: {
            id: 'NIFTY',
            name: nifty.name,
            isIndex: true,
            open: nifty.openPrice,
            close: nifty.price,
            delta: actualDelta,
            netPct: totalPct,
            macroDelta: macroPct,
            panicPct,
            suspended: false,
            capped: false,
            insolvent: false,
            shortNotes: []
          }
        };
      }

      case 'SETTLE_GOLD': {
        const comp = s.companies.GOLD;
        if (!comp) return { ok: false };
        const macroPct = s.config.macroEnabled ? getMacroGoldPct(s.currentMacro) : 0;
        const totalPct = (action.netPct || 0) + macroPct;
        const rawDelta = Math.round((comp.openPrice * totalPct / 100) / 5) * 5;
        const newPrice = Math.max(GOLD_DEF.minPrice, comp.openPrice + rawDelta);
        const actualDelta = newPrice - comp.openPrice;
        comp.price = newPrice;
        return {
          ok: true,
          events,
          result: {
            id: 'GOLD',
            name: 'Gold Bullion',
            isGold: true,
            open: comp.openPrice,
            close: comp.price,
            delta: actualDelta,
            netPct: totalPct,
            macroPct,
            macroDelta: 0,
            suspended: false,
            capped: false,
            insolvent: false,
            shortNotes: []
          }
        };
      }

      case 'SETTLE_COMPANY': {
        const comp = s.companies[action.companyId];
        if (!comp) return { ok: false };
        if (comp.suspended) {
          return {
            ok: true,
            events,
            result: { id: comp.id, name: comp.name, open: comp.openPrice, close: comp.price, delta: 0, macroDelta: 0, suspended: true, capped: false, insolvent: false, shortNotes: [] }
          };
        }

        const macroDelta = s.config.macroEnabled ? getMacroDeltaForStock(s.currentMacro, comp) : 0;
        const flashDelta = (s.currentFlashNews && s.currentFlashNews.companyId === comp.id) ? s.currentFlashNews.delta : 0;
        const rumorObj = (s.config.rumorsEnabled && s.activeRumors && s.activeRumors[comp.id]) ? s.activeRumors[comp.id] : null;
        const rumorDelta = rumorObj ? rumorObj.delta : 0;
        let netDelta = action.netDelta + macroDelta + flashDelta + rumorDelta;
        let capped = false;
        if (comp.circuitBreaker && Math.abs(netDelta) > 15) {
          netDelta = Math.max(-15, Math.min(15, netDelta));
          capped = true;
        }

        const shortNotes = [];
        // 🛡️ Stop-Loss Order check: if stock drops ₹15+ at Showdown, auto-sell at openPrice before crash hits!
        if (netDelta <= -15) {
          s.players.forEach(pl => {
            const slList = (pl.vault.stopLosses || []).filter(sl => sl.companyId === comp.id);
            const pos = pl.positions[comp.id];
            if (slList.length > 0 && pos && pos.shares > 0) {
              const qty = pos.shares;
              const avg = pos.totalCost / qty;
              const proceeds = qty * comp.openPrice;
              pl.cash += proceeds;
              pos.shares = 0;
              pos.totalCost = 0;
              pos.realizedPnL += (comp.openPrice - avg) * qty;
              comp.availableShares += qty;
              pl.vault.stopLosses = pl.vault.stopLosses.filter(sl => sl.id !== slList[0].id);
              this.updateGovernance(comp.id);
              if (pl.idx === 0 && s.matchMetrics) s.matchMetrics.humanStopLossSaved = true;
              shortNotes.push(`🛡️ ${pl.icon} ${pl.name} Stop-Loss auto-sold ${formatShares(qty)} ${comp.id} @ ₹${comp.openPrice}!`);
            }
          });
        }

        const newPrice = comp.price + netDelta;
        let insolvent = false;
        const debentureClaimsCreated = [];

        let delistedIpo = null;
        const debtFloor = comp.debtFloor || 0;
        if (newPrice <= debtFloor) {
          insolvent = true;
          comp.bankruptThisRound = true;
          comp.bankruptcyCount = (comp.bankruptcyCount || 0) + 1;
          if (s.stats && s.stats.stockBankruptcies) s.stats.stockBankruptcies[comp.id] = (s.stats.stockBankruptcies[comp.id] || 0) + 1;
          events.push({ type: 'BANKRUPTCY', companyId: comp.id, companyName: comp.name });
          s.players.forEach(pl => {
            const pos = pl.positions[comp.id];
            if (pos.shares > 0) {
              const lostCost = pos.totalCost;
              pos.realizedPnL -= lostCost;
              pos.shares = 0;
              pos.totalCost = 0;
              if (s.stats && s.stats.bankruptcyHits) {
                s.stats.bankruptcyHits[pl.idx] = (s.stats.bankruptcyHits[pl.idx] || 0) + lostCost;
              }
              if (pl.vault.debentures > 0 && lostCost > 0) {
                const claim = {
                  id: `cl_${s.period}_${pl.idx}_${comp.id}`,
                  companyId: comp.id,
                  companyName: comp.name,
                  lostCost,
                  expiresRound: s.period + 2
                };
                pl.vault.pendingClaims.push(claim);
                debentureClaimsCreated.push({ playerIdx: pl.idx, claim });
              }
            }
          });
          comp.availableShares = comp.maxShares;
          comp.chairmanIdx = null;
          comp.hungBoard = false;
          comp.price = 20;

          // 🔄 Mid-Game Delisting & Fresh IPO (15–20 rnd or Endless: 2nd bankruptcy delists ticker!)
          const longMatch = s.config.endlessMode || (s.config.totalPeriods || 10) >= 15;
          if (longMatch && comp.bankruptcyCount >= 2) {
            const usedSet = new Set([...s.activeCompanyIds, ...(s.delistedIds || [])]);
            const bench = COMPANY_ROSTER.filter(c => !usedSet.has(c.id));
            if (bench.length > 0) {
              const pick = bench[Math.floor(this.nextRandom() * bench.length)];
              const ipoPrice = Math.max(25, Math.min(40, Math.round(pick.startPrice / 5) * 5));
              const slotIdx = s.activeCompanyIds.indexOf(comp.id);
              if (slotIdx >= 0) {
                if (!Array.isArray(s.delistedIds)) s.delistedIds = [];
                s.delistedIds.push(comp.id);
                s.activeCompanyIds[slotIdx] = pick.id;
                s.companies[pick.id] = {
                  ...pick,
                  color: comp.color,
                  glyph: comp.glyph,
                  maxShares: comp.maxShares,
                  price: ipoPrice,
                  openPrice: ipoPrice,
                  availableShares: comp.maxShares,
                  suspended: false,
                  asmLocked: false,
                  circuitBreaker: false,
                  chairmanIdx: null,
                  hungBoard: false,
                  chairmanPowerUsed: false,
                  bankruptcyCount: 0,
                  bankruptThisRound: false
                };
                s.players.forEach(pl => {
                  if (!pl.positions[pick.id]) {
                    pl.positions[pick.id] = { shares: 0, totalCost: 0, realizedPnL: 0 };
                  }
                });
                if (!s.priceHistory[0]) s.priceHistory[0] = {};
                s.priceHistory[0][pick.id] = ipoPrice;
                delistedIpo = { oldId: comp.id, oldName: comp.name, newId: pick.id, newName: pick.name, ipoPrice };
                if (!Array.isArray(s.lastDelistEvents)) s.lastDelistEvents = [];
                s.lastDelistEvents.push(delistedIpo);
                shortNotes.push(`🔄 DELISTED ${comp.name} (2nd Bust) → Fresh IPO: ${pick.name} @ ₹${ipoPrice}!`);
              }
            }
          }
        } else {
          comp.price = newPrice;
        }

        const settlePrice = insolvent ? 0 : comp.price;
        s.players.forEach(pl => {
          const activeShorts = pl.vault.shorts.filter(sh => sh.companyId === comp.id);
          if (activeShorts.length > 0) {
            activeShorts.forEach(sh => {
              const archShortMult = (BROKER_ARCHETYPE_MAP[pl.archetypeId]?.shortMult || 1.0);
              const rawShortPnl = (sh.shortPrice - settlePrice) * sh.qty;
              const pnl = rawShortPnl > 0 ? Math.round(rawShortPnl * archShortMult) : rawShortPnl;
              pl.cash = Math.max(0, pl.cash + pnl);
              pl.positions[comp.id].realizedPnL += pnl;
              if (pl.idx === 0 && pnl > 0 && s.matchMetrics) {
                if (pnl > s.matchMetrics.bigShortProfit) s.matchMetrics.bigShortProfit = pnl;
                events.push({ type: 'SHORT_PROFIT', playerIdx: 0, companyId: comp.id, pnl });
              }
              shortNotes.push(`${pl.icon} ${pl.name} short ${formatShares(sh.qty)} ${comp.id}: ${pnl >= 0 ? '+' : ''}${formatINR(pnl, true)}`);
            });
            pl.vault.shorts = pl.vault.shorts.filter(sh => sh.companyId !== comp.id);
          }
        });

        return {
          ok: true,
          events,
          debentureClaimsCreated,
          result: {
            id: comp.id, name: comp.name, open: comp.openPrice, close: comp.price,
            delta: netDelta, macroDelta, rumorDelta,
            rumorNote: rumorObj ? `${rumorObj.isBull ? '🚀' : '🚨'} ${rumorObj.outcomeTitle} (${rumorDelta > 0 ? '+' : ''}₹${rumorDelta})` : '',
            suspended: false, capped, insolvent, shortNotes, delistedIpo
          }
        };
      }

      default:
        return { ok: false };
    }
  }

  recordRoundSnapshot(results) {
    const s = this.state;
    const pricesMap = {};
    s.priceHistory[s.period] = {};
    results.forEach(r => {
      pricesMap[r.id] = r;
      s.priceHistory[s.period][r.id] = r.close;
    });
    s.ledgerHistory.push({ period: s.period, prices: pricesMap });

    // Record live Chairman mastery counts
    s.activeCompanyIds.forEach(cid => {
      if (s.companies[cid].chairmanIdx === 0 && s.stats && s.stats.stockChairs) {
        s.stats.stockChairs[cid] = (s.stats.stockChairs[cid] || 0) + 1;
      }
    });

    // 🏭 Sector Synergy Dividend (+₹20K per sector with 20K+ shares in 2+ companies of that sector)
    s.lastSectorBonuses = [];
    if (s.config.sectorSynergyEnabled) {
      s.players.forEach(pl => {
        const secMap = {};
        s.activeCompanyIds.forEach(cid => {
          const c = s.companies[cid];
          if (c && c.sector && (pl.positions[cid]?.shares || 0) >= 20000) {
            if (!secMap[c.sector]) secMap[c.sector] = [];
            secMap[c.sector].push(c.id);
          }
        });
        Object.entries(secMap).forEach(([sec, cids]) => {
          if (cids.length >= 2) {
            const bonus = 20000;
            pl.cash += bonus;
            s.lastSectorBonuses.push({
              playerIdx: pl.idx,
              playerName: pl.name,
              icon: pl.icon,
              sector: sec,
              sectorIcon: SECTOR_ICONS[sec] || '🏭',
              stocks: cids,
              amount: bonus
            });
          }
        });
      });
    }

    // Biggest stock move this round for Turning Point headline
    const topMove = [...results].filter(r => r.id !== 'GOLD' && r.id !== 'NIFTY').sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta))[0] || null;

    s.players.forEach(p => {
      const stockValue = this.getPlayerEquity(p);
      const loan = p.loan || 0;
      const netWorth = p.cash + stockValue - loan;
      const investedCost = this.getPlayerInvestedCost(p);
      p.roundHistory.push({ round: s.period, cash: p.cash, stockValue, loan, netWorth, investedCost });

      const gain = netWorth - p.prevNetWorth;
      if (gain > s.stats.bestPeriodGain.gain) {
        s.stats.bestPeriodGain = { playerIdx: p.idx, gain, period: s.period };
        const moveTxt = topMove ? `${topMove.name} ${topMove.delta >= 0 ? '+' : ''}₹${topMove.delta}` : 'a huge Showdown';
        s.stats.turningPoint = {
          period: s.period,
          playerName: p.name,
          playerIcon: p.icon,
          gain: Math.round(gain),
          headline: `P${s.period}: ${moveTxt} — ${p.icon} ${p.name} surged +${formatINR(gain, true)}!`
        };
      }
      if (p.idx === 0 && s.matchMetrics && gain > s.matchMetrics.bestRoundWindfall.gain) {
        s.matchMetrics.bestRoundWindfall = { gain, period: s.period };
      }
    });

    // Track per-player lowestRank (mid-game) & peakRank for Comeback King & H2H Compare
    s.players.forEach(p => {
      const rNow = this.getPlayerRank(p.idx);
      if (s.stats.peakRank) {
        s.stats.peakRank[p.idx] = Math.min(s.stats.peakRank[p.idx] || s.players.length, rNow);
      }
      if (s.period >= 2 && s.period < (s.config.endlessMode ? 999 : s.config.totalPeriods) && s.stats.lowestRank) {
        s.stats.lowestRank[p.idx] = Math.max(s.stats.lowestRank[p.idx] || 1, rNow);
      }
    });

    // Update live in-match behavior model (used by Dalal God) from public trades + revealed Showdown cards!
    const h0 = s.players[0];
    if (h0 && !h0.isAI && s.liveBehavior) {
      const lb = s.liveBehavior;
      lb.rounds += 1;
      const hNw = Math.max(1, this.getPlayerNetWorth(h0));
      const t1Buys = (h0.trades || []).filter(tr => tr.round === s.period && tr.turn === 1 && tr.type === 'BUY');
      const t1Spend = t1Buys.reduce((sum, tr) => sum + tr.qty * tr.price, 0);
      lb.t1SpendSum += Math.min(1, t1Spend / Math.max(1, h0.prevNetWorth || hNw));
      lb.t3CashRatioSum += Math.min(1, h0.cash / hNw);
      if (this.countChairmanSeats(0) > 0 || s.activeCompanyIds.some(cid => (h0.positions[cid]?.shares || 0) >= this.getGovernanceThresholds(cid, h0).director)) {
        lb.chairPushCount += 1;
      }
      if ((h0.loan || 0) > 0) lb.marginUseRounds += 1;

      // Tier preference + Post-Showdown Tape Honesty (public buys vs revealed Showdown hand cards)
      const roundBuys = (h0.trades || []).filter(tr => tr.round === s.period && tr.type === 'BUY');
      const boughtByCid = {};
      roundBuys.forEach(tr => {
        if (s.companies[tr.companyId] && !isSpecialAsset(s.companies[tr.companyId])) {
          boughtByCid[tr.companyId] = (boughtByCid[tr.companyId] || 0) + tr.qty;
          const tier = s.companies[tr.companyId].tier;
          if (lb.tierShares[tier] !== undefined) lb.tierShares[tier] += tr.qty;
        }
      });
      const hSigs = AIController.getHandSignals(this, h0);
      Object.entries(boughtByCid).forEach(([cid, qty]) => {
        if (qty >= 5000 && hSigs[cid]) {
          lb.honestTotal += 1;
          if (hSigs[cid].sum >= 5) lb.honestHits += 1;
        }
      });
    }

    if (s.matchMetrics && s.period >= 2) {
      const hRank = this.getPlayerRank(0);
      if (hRank > (s.matchMetrics.lowestMidGameRank || 1)) {
        s.matchMetrics.lowestMidGameRank = hRank;
      }
      if (s.period >= 5 && hRank > (s.matchMetrics.worstRankAfterP5 || 0)) {
        s.matchMetrics.worstRankAfterP5 = hRank;
      }
    }
    this.updateHumanMetricsSnapshot();
  }

  getPlayerStockPnLMap(p) {
    const map = {};
    this.getTradeableIds().forEach(cid => {
      const comp = this.state.companies[cid];
      const pos = p.positions[cid];
      const unreal = pos.shares > 0 ? pos.shares * comp.price - pos.totalCost : 0;
      const total = Math.round((pos.realizedPnL || 0) + unreal);
      const traded = p.trades.some(t => t.companyId === cid) || pos.shares > 0 || pos.realizedPnL !== 0;
      if (traded) map[cid] = total;
    });
    return map;
  }

  // --- v5.6b: "MY HAND ONLY" SIMULATOR (ZERO RIVAL SPOILERS) ---
  simulateHandOnly(playerIdx) {
    const s = this.state;
    const p = s.players[playerIdx];
    if (!p) return null;
    const signals = AIController.getHandSignals(this, p);
    const currentNetWorth = this.getPlayerNetWorth(p);
    let projEquity = 0;
    let projShortPnL = 0;
    const rows = [];

    // Pass 1: Stocks + Gold Bullion (track stock % moves for NIFTY 50 index projection)
    let stockPctSum = 0;
    let stockPctCount = 0;

    this.getTradeableIds().forEach(cid => {
      const comp = s.companies[cid];
      if (!comp || comp.isIndex) return;
      const pos = p.positions[cid];
      const sig = signals[cid] || { sum: 0, count: 0, cards: [] };
      const role = this.getPlayerRole(p.idx, cid);
      let simClose = comp.price;
      let deltaDisplay = 0;
      let insolvent = false;
      let vetoSaved = 0;

      if (comp.isGold) {
        const macroPct = s.config.macroEnabled ? getMacroGoldPct(s.currentMacro) : 0;
        const totPct = sig.sum + macroPct;
        const rawDelta = Math.round((comp.openPrice * totPct / 100) / 5) * 5;
        simClose = Math.max(GOLD_DEF.minPrice, comp.openPrice + rawDelta);
        deltaDisplay = totPct;
      } else if (!comp.suspended) {
        let handNet = sig.sum;
        if (role && pos.shares > 0) {
          const neg = sig.cards.filter(d => d < 0).sort((a, b) => a - b);
          if (neg.length > 0) {
            if (role === 'vp') {
              const halved = getVpHalvedDelta(neg[0]);
              vetoSaved = Math.abs(neg[0] - halved);
              handNet += (halved - neg[0]);
            } else {
              vetoSaved = Math.abs(neg[0]);
              handNet -= neg[0];
            }
          }
        }
        const macroDelta = s.config.macroEnabled ? getMacroDeltaForStock(s.currentMacro, comp) : 0;
        const flashDelta = (s.currentFlashNews && s.currentFlashNews.companyId === cid) ? s.currentFlashNews.delta : 0;
        let netDelta = handNet + macroDelta + flashDelta;
        if (comp.circuitBreaker && Math.abs(netDelta) > 15) {
          netDelta = Math.max(-15, Math.min(15, netDelta));
        }
        if (comp.price + netDelta <= 0) {
          insolvent = true;
          simClose = 0;
        } else {
          simClose = comp.price + netDelta;
        }
        deltaDisplay = netDelta;
      }

      if (!comp.isGold && comp.openPrice > 0) {
        stockPctSum += (((insolvent ? 0 : simClose) - comp.openPrice) / comp.openPrice) * 100;
        stockPctCount++;
      }

      const curVal = (pos?.shares || 0) * comp.price;
      const simVal = insolvent ? 0 : (pos?.shares || 0) * simClose;
      projEquity += simVal;

      const shorts = (p.vault.shorts || []).filter(sh => sh.companyId === cid);
      shorts.forEach(sh => {
        projShortPnL += (sh.shortPrice - simClose) * sh.qty;
      });

      if ((pos?.shares || 0) > 0 || shorts.length > 0 || sig.count > 0) {
        rows.push({
          id: cid,
          name: comp.name,
          color: comp.color,
          isGold: !!comp.isGold,
          isIndex: false,
          shares: pos?.shares || 0,
          nowPrice: comp.price,
          simPrice: insolvent ? 0 : simClose,
          deltaDisplay,
          valDiff: simVal - curVal,
          insolvent,
          suspended: !!comp.suspended,
          vetoSaved
        });
      }
    });

    // Pass 2: Project NIFTY 50 Index from simulated board average % move
    if (s.config.niftyEnabled && s.companies.NIFTY) {
      const nComp = s.companies.NIFTY;
      const pos = p.positions.NIFTY;
      const avgPct = stockPctCount > 0 ? Math.round(stockPctSum / stockPctCount) : 0;
      const rawDelta = Math.round(((nComp.price * avgPct) / 100) / 5) * 5;
      const simClose = Math.max(NIFTY_DEF.minPrice, nComp.price + rawDelta);
      const curVal = (pos?.shares || 0) * nComp.price;
      const simVal = (pos?.shares || 0) * simClose;
      projEquity += simVal;
      if ((pos?.shares || 0) > 0 || avgPct !== 0) {
        rows.push({
          id: 'NIFTY',
          name: nComp.name,
          color: nComp.color,
          isGold: false,
          isIndex: true,
          shares: pos?.shares || 0,
          nowPrice: nComp.price,
          simPrice: simClose,
          deltaDisplay: avgPct,
          valDiff: simVal - curVal,
          insolvent: false,
          suspended: false,
          vetoSaved: 0
        });
      }
    }

    const marginInterest = (s.config.marginEnabled && p.loan > 0)
      ? Math.max(1000, Math.round((p.loan * MARGIN_INTEREST_RATE) / 1000) * 1000)
      : 0;

    const projCash = Math.max(0, p.cash + projShortPnL - marginInterest);
    const projNetWorth = projCash + projEquity - (p.loan || 0);
    const diff = projNetWorth - currentNetWorth;
    const diffPct = currentNetWorth > 0 ? (diff / currentNetWorth) * 100 : 0;

    // Prioritize held assets first, then largest absolute impact
    rows.sort((a, b) => ((b.shares > 0 ? 1 : 0) - (a.shares > 0 ? 1 : 0)) || (Math.abs(b.valDiff) - Math.abs(a.valDiff)));

    return {
      currentNetWorth,
      projNetWorth,
      diff,
      diffPct,
      projShortPnL,
      marginInterest,
      rows
    };
  }

  // --- v5.6b: ENDGAME AWARDS CEREMONY (SUPERLATIVES) ---
  evaluateSecretMandate() {
    const s = this.state;
    if (!s || !s.secretMandateId || s.mandateAwarded !== null) return s?.mandateAwarded || null;
    const def = MATCH_MANDATE_MAP[s.secretMandateId];
    const h0 = s.players[0];
    if (!def || !h0) return null;
    const cleared = !!def.check(s, h0, this);
    if (cleared) {
      h0.cash += def.bonus;
    }
    s.mandateAwarded = { id: def.id, icon: def.icon, title: def.title, desc: def.desc, bonus: def.bonus, cleared };
    return s.mandateAwarded;
  }

  buildRoundWireSummary(results) {
    const s = this.state;
    if (!s || !Array.isArray(results)) return null;
    const stocks = results.filter(r => r && !r.isGold && !r.isIndex);
    const topGain = [...stocks].filter(r => r.delta > 0 && !r.insolvent).sort((a, b) => b.delta - a.delta)[0] || null;
    const topDrop = [...stocks].filter(r => r.insolvent || r.delta < 0).sort((a, b) => (a.insolvent ? -999 : a.delta) - (b.insolvent ? -999 : b.delta))[0] || null;
    const niftyRes = results.find(r => r && r.isIndex) || null;
    const swings = s.players.map(p => ({ p, delta: Math.round(this.getPlayerNetWorth(p) - p.prevNetWorth) })).sort((a, b) => b.delta - a.delta);
    const hero = swings[0] || null;
    const victim = swings[swings.length - 1] || null;

    let headline = `Period ${s.period} Closes Calmly Across Dalal Street`;
    let tone = 'brass';
    if (topDrop && topDrop.insolvent) {
      headline = `💥 ${topDrop.name.toUpperCase()} WIPED OUT! BANKRUPTCY ROCKS THE FLOOR`;
      tone = 'crash';
    } else if (topGain && topGain.delta >= 25) {
      headline = `🚀 ${topGain.name.toUpperCase()} EXPLODES +₹${topGain.delta} TO ₹${topGain.close}!`;
      tone = 'rally';
    } else if (topDrop && topDrop.delta <= -25) {
      headline = `🩸 BLOODBATH IN ${topDrop.name.toUpperCase()} (${topDrop.delta}₹ → ₹${topDrop.close})!`;
      tone = 'crash';
    } else if (niftyRes && niftyRes.netPct <= -8) {
      headline = `📉 NIFTY 50 PLUNGES ${niftyRes.netPct}% ON HEAVY SELLING!`;
      tone = 'crash';
    } else if (topGain && topDrop) {
      headline = `📊 ${topGain.name} Leads (+₹${topGain.delta}) While ${topDrop.name} Slides (${topDrop.delta}₹)`;
      tone = topGain.delta >= Math.abs(topDrop.delta) ? 'rally' : 'crash';
    }

    const bullets = [];
    if (hero && hero.delta > 0) bullets.push(`🏆 Top Mover: ${hero.p.icon} ${hero.p.name} surged +${formatINR(hero.delta, true)}`);
    if (victim && victim.delta < 0 && victim.p.idx !== hero?.p.idx) bullets.push(`📉 Hardest Hit: ${victim.p.icon} ${victim.p.name} bled ${formatINR(victim.delta, true)}`);
    if (s.lastMaBuyouts && s.lastMaBuyouts.length > 0) {
      const ma0 = s.lastMaBuyouts[0];
      bullets.push(`🤝 Forced M&A: ${ma0.acquirerName} bought ${ma0.targetName} @ ₹${ma0.buyoutPrice}${ma0.freshIpoName ? ` → IPO: ${ma0.freshIpoName}` : ''}`);
    }
    if (s.lastContagionEvents && s.lastContagionEvents.length > 0) {
      const c0 = s.lastContagionEvents[0];
      bullets.push(`🦠 Sector Contagion: ${c0.sourceName} triggered ${c0.delta > 0 ? '+' : ''}₹${c0.delta} across ${c0.sector}`);
    }
    if (s.currentRegime) {
      bullets.push(`${s.currentRegime.icon} Market Cycle: ${s.currentRegime.title}`);
    }
    return { headline, tone, bullets };
  }

  buildEndgameChronicle() {
    const s = this.state;
    if (!s || !Array.isArray(s.players) || s.players.length === 0) return { headline: '', paragraphs: [], copyText: '' };
    const ranked = [...s.players].sort((a, b) => this.getPlayerNetWorth(b) - this.getPlayerNetWorth(a));
    const win = ranked[0];
    const runner = ranked[1] || null;
    const human = s.players[0];
    const winNw = this.getPlayerNetWorth(win);
    const runNw = runner ? this.getPlayerNetWorth(runner) : 0;
    const margin = Math.max(0, winNw - runNw);
    const winRoi = ((winNw - win.startingCash) / Math.max(1, win.startingCash)) * 100;
    const humanRank = ranked.findIndex(p => p.idx === human.idx) + 1;

    const totalBusts = Object.values(s.stats?.stockBankruptcies || {}).reduce((a, b) => a + b, 0);
    const totalVetoes = Object.values(s.stats?.vetoesUsed || {}).reduce((a, b) => a + b, 0);
    let biggestSwing = { name: win.name, round: 1, delta: 0 };
    s.players.forEach(p => {
      const rh = p.roundHistory || [];
      for (let i = 1; i < rh.length; i++) {
        const d = rh[i].netWorth - rh[i - 1].netWorth;
        if (Math.abs(d) > Math.abs(biggestSwing.delta)) {
          biggestSwing = { name: p.name, round: rh[i].round, delta: d };
        }
      }
    });

    const headline = win.idx === 0
      ? `DALAL STREET BOWS TO ${win.name.toUpperCase()} — ${formatINR(winNw, true)} (${winRoi >= 0 ? '+' : ''}${winRoi.toFixed(0)}% ROI)`
      : `${win.name.toUpperCase()} SEIZES THE RING WITH ${formatINR(winNw, true)} FINISH`;

    const p1 = `${win.icon} ${win.name} closed a fierce ${s.period}-period session on top at ${formatINR(winNw, true)} (${winRoi >= 0 ? '+' : ''}${winRoi.toFixed(1)}% ROI)${runner ? `, outpacing runner-up ${runner.icon} ${runner.name} by ${formatINR(margin, true)}` : ''}.${(s.config.ascensionLevel || 0) > 0 ? ` Played under Ascension A${s.config.ascensionLevel} rules.` : ''}`;

    const tp = s.stats?.turningPoint;
    const p2 = tp
      ? `The decisive turning point struck in Period ${tp.period}: ${tp.headline}. Across the floor, ${totalBusts} corporate bankruptc${totalBusts === 1 ? 'y' : 'ies'} and ${totalVetoes} boardroom veto${totalVetoes === 1 ? '' : 'es'} reshaped control—highlighted by ${biggestSwing.name}’s ${biggestSwing.delta >= 0 ? '+' : ''}${formatINR(biggestSwing.delta, true)} swing in Period ${biggestSwing.round}.`
      : `Across ${s.period} turbulent periods, ${totalBusts} bankruptc${totalBusts === 1 ? 'y' : 'ies'} and ${totalVetoes} boardroom veto${totalVetoes === 1 ? '' : 'es'} kept every trader on edge, peaking with ${biggestSwing.name}’s ${biggestSwing.delta >= 0 ? '+' : ''}${formatINR(biggestSwing.delta, true)} shock in Period ${biggestSwing.round}.`;

    const mand = s.mandateAwarded;
    const mandNote = mand ? (mand.cleared ? ` Secret Mandate "${mand.title}" cleared for +${formatINR(mand.bonus, true)}!` : ` Secret Mandate "${mand.title}" fell short.`) : '';
    const p3 = humanRank === 1
      ? `Desk Verdict: Clinical tape reading and conviction sizing sealed the trophy.${mandNote}`
      : `Desk Verdict: ${human.name} finished #${humanRank}/${s.players.length} (${formatINR(this.getPlayerNetWorth(human), true)}). Tighter veto timing and regime defense could flip the next rematch.${mandNote}`;

    const copyText = `📰 DALAL STREET CHRONICLE\n${headline}\n\n${p1}\n${p2}\n${p3}`;
    return { headline, paragraphs: [p1, p2, p3], copyText };
  }

  computeMatchAwards() {
    const s = this.state;
    if (!s || !Array.isArray(s.players) || s.players.length === 0) return [];
    const awards = [];
    const players = s.players;

    // 1. 👑 Boardroom Boss — Most Chairman periods
    let bestChair = null, bestChairVal = 0;
    players.forEach(p => {
      const c = (s.stats.chairmanships && s.stats.chairmanships[p.idx]) || 0;
      if (c > bestChairVal) { bestChairVal = c; bestChair = p; }
    });
    if (bestChair && bestChairVal >= 1) {
      awards.push({
        id: 'boardroom_boss', icon: '👑', title: 'Boardroom Boss',
        playerIdx: bestChair.idx, playerName: bestChair.name, playerIcon: bestChair.icon,
        detail: `${bestChairVal} Chairman period${bestChairVal === 1 ? '' : 's'}`
      });
    }

    // 2. ⚖️ Veto Assassin — Most Showdown vetoes
    let bestVeto = null, bestVetoVal = 0;
    players.forEach(p => {
      const v = (s.stats.vetoesUsed && s.stats.vetoesUsed[p.idx]) || 0;
      if (v > bestVetoVal) { bestVetoVal = v; bestVeto = p; }
    });
    if (bestVeto && bestVetoVal >= 1) {
      awards.push({
        id: 'veto_assassin', icon: '⚖️', title: 'Veto Assassin',
        playerIdx: bestVeto.idx, playerName: bestVeto.name, playerIcon: bestVeto.icon,
        detail: `${bestVetoVal} card${bestVetoVal === 1 ? '' : 's'} vetoed`
      });
    }

    // 3. 🚀 Multibagger Hunter — Highest single-stock % gain (held or sold)
    let bestMB = null, bestMBPct = 24, bestMBName = '';
    players.forEach(p => {
      this.getTradeableIds().forEach(cid => {
        const comp = s.companies[cid];
        const pos = p.positions[cid];
        if (pos && pos.shares > 0 && pos.totalCost > 0) {
          const avg = pos.totalCost / pos.shares;
          const pct = Math.round(((comp.price - avg) / avg) * 100);
          if (pct > bestMBPct) { bestMBPct = pct; bestMB = p; bestMBName = comp.name; }
        }
      });
      // Also inspect profitable sells vs earliest buy price
      const buysByCid = {};
      (p.trades || []).forEach(tr => {
        if (tr.type === 'BUY') {
          if (!buysByCid[tr.companyId] || tr.price < buysByCid[tr.companyId]) buysByCid[tr.companyId] = tr.price;
        } else if (tr.type === 'SELL' && buysByCid[tr.companyId] > 0) {
          const pct = Math.round(((tr.price - buysByCid[tr.companyId]) / buysByCid[tr.companyId]) * 100);
          if (pct > bestMBPct) {
            bestMBPct = pct; bestMB = p;
            bestMBName = s.companies[tr.companyId]?.name || tr.companyId;
          }
        }
      });
    });
    if (bestMB) {
      awards.push({
        id: 'multibagger_hunter', icon: '🚀', title: 'Multibagger Hunter',
        playerIdx: bestMB.idx, playerName: bestMB.name, playerIcon: bestMB.icon,
        detail: `${bestMBName} +${bestMBPct}%`
      });
    }

    // 4. 💎 Diamond Hands — Highest final equity with minimal selling
    const diamondCands = players
      .map(p => ({
        p,
        equity: this.getPlayerEquity(p),
        sells: (p.trades || []).filter(t => t.type === 'SELL').length,
        buys: (p.trades || []).filter(t => t.type === 'BUY').length
      }))
      .filter(x => x.equity >= 100000 && x.buys >= 1)
      .sort((a, b) => (a.sells - b.sells) || (b.equity - a.equity));
    if (diamondCands.length > 0) {
      const dh = diamondCands[0];
      awards.push({
        id: 'diamond_hands', icon: '💎', title: 'Diamond Hands',
        playerIdx: dh.p.idx, playerName: dh.p.name, playerIcon: dh.p.icon,
        detail: `${dh.sells === 0 ? '0 sells' : `${dh.sells} sell${dh.sells === 1 ? '' : 's'}`} · ${formatINR(dh.equity, true)} held`
      });
    }

    // 5. 📉 Bag Holder — Worst single-stock loss or bankruptcy hit
    let worstP = null, worstLoss = -20000, worstStock = '';
    players.forEach(p => {
      const pnlMap = this.getPlayerStockPnLMap(p);
      Object.entries(pnlMap).forEach(([cid, val]) => {
        if (val < worstLoss) {
          worstLoss = val;
          worstP = p;
          worstStock = s.companies[cid]?.name || cid;
        }
      });
    });
    if (worstP) {
      awards.push({
        id: 'bag_holder', icon: '📉', title: 'Bag Holder',
        playerIdx: worstP.idx, playerName: worstP.name, playerIcon: worstP.icon,
        detail: `${worstStock} ${formatINR(worstLoss, true)}`
      });
    }

    // 6. Optional bonus: 🏦 Leverage Daredevil (if Margin enabled & borrowed >= 1L)
    if (s.config.marginEnabled && s.stats.marginBorrowed) {
      let topLev = null, topLevAmt = 99999;
      players.forEach(p => {
        const amt = s.stats.marginBorrowed[p.idx] || 0;
        if (amt > topLevAmt) { topLevAmt = amt; topLev = p; }
      });
      if (topLev) {
        awards.push({
          id: 'leverage_king', icon: '🏦', title: 'Margin Daredevil',
          playerIdx: topLev.idx, playerName: topLev.name, playerIcon: topLev.icon,
          detail: `Borrowed ${formatINR(topLevAmt, true)}`
        });
      }
    }

    // 7. 🔄 Comeback King — Biggest rank climb from mid-game low to final rank
    let bestClimbP = null, bestClimb = 1, bestFrom = 0, bestTo = 0;
    players.forEach(p => {
      const finalR = this.getPlayerRank(p.idx);
      const lowR = (s.stats.lowestRank && s.stats.lowestRank[p.idx]) || finalR;
      const climb = lowR - finalR;
      if (climb > bestClimb) { bestClimb = climb; bestClimbP = p; bestFrom = lowR; bestTo = finalR; }
    });
    if (bestClimbP) {
      awards.push({
        id: 'comeback_king', icon: '🔄', title: 'Comeback King',
        playerIdx: bestClimbP.idx, playerName: bestClimbP.name, playerIcon: bestClimbP.icon,
        detail: `Climbed #${bestFrom} → #${bestTo}`
      });
    }

    // 8. ⚡ Floor Day-Trader — Most Buy/Sell orders executed
    const topTrader = [...players]
      .map(p => ({ p, cnt: (p.trades || []).length }))
      .filter(x => x.cnt >= 4)
      .sort((a, b) => b.cnt - a.cnt)[0];
    if (topTrader) {
      awards.push({
        id: 'day_trader', icon: '⚡', title: 'Floor Day-Trader',
        playerIdx: topTrader.p.idx, playerName: topTrader.p.name, playerIcon: topTrader.p.icon,
        detail: `${topTrader.cnt} trades executed`
      });
    }

    // 9. 🃏 Wild Card Menace — Most Trump & Wild cards played
    if (s.stats.trumpsPlayed) {
      const topWild = [...players]
        .map(p => ({ p, cnt: s.stats.trumpsPlayed[p.idx] || 0 }))
        .filter(x => x.cnt >= 2)
        .sort((a, b) => b.cnt - a.cnt)[0];
      if (topWild) {
        awards.push({
          id: 'wild_menace', icon: '🃏', title: 'Wild Card Menace',
          playerIdx: topWild.p.idx, playerName: topWild.p.name, playerIcon: topWild.p.icon,
          detail: `${topWild.cnt} special cards played`
        });
      }
    }

    // 10. 💵 Cash Hoarder — Highest % of final Net Worth kept in cash (min 30%)
    const cashHoarder = [...players]
      .map(p => {
        const nw = Math.max(1, this.getPlayerNetWorth(p));
        return { p, pct: Math.round((p.cash / nw) * 100) };
      })
      .filter(x => x.pct >= 30)
      .sort((a, b) => b.pct - a.pct)[0];
    if (cashHoarder) {
      awards.push({
        id: 'cash_hoarder', icon: '💵', title: 'Cash Hoarder',
        playerIdx: cashHoarder.p.idx, playerName: cashHoarder.p.name, playerIcon: cashHoarder.p.icon,
        detail: `${cashHoarder.pct}% held in liquid cash`
      });
    }

    // 11. 🥇 Gold Bug (conditional when Gold ON & >= ₹2L profit from Gold)
    if (s.config.goldEnabled && s.companies.GOLD) {
      let topGoldP = null, topGoldPnl = 199999;
      players.forEach(p => {
        const gPnl = this.getPlayerStockPnLMap(p).GOLD || 0;
        if (gPnl > topGoldPnl) { topGoldPnl = gPnl; topGoldP = p; }
      });
      if (topGoldP) {
        awards.push({
          id: 'gold_bug_award', icon: '🥇', title: 'Gold Bug',
          playerIdx: topGoldP.idx, playerName: topGoldP.name, playerIcon: topGoldP.icon,
          detail: `+${formatINR(topGoldPnl, true)} on Bullion`
        });
      }
    }

    return awards.slice(0, 8);
  }

  // --- v5.8c: MVP TRADE OF THE MATCH ---
  computeMvpTrade(playerIdx = 0) {
    const s = this.state;
    const p = s && s.players[playerIdx];
    if (!p) return null;
    let best = null;
    this.getTradeableIds().forEach(cid => {
      const comp = s.companies[cid];
      const pos = p.positions[cid];
      const buys = (p.trades || []).filter(t => t.companyId === cid && t.type === 'BUY');
      if (buys.length === 0) return;
      const minBuy = buys.reduce((m, t) => Math.min(m, t.price), Infinity);
      const totalBought = buys.reduce((sum, t) => sum + t.qty, 0);
      const pnlMap = this.getPlayerStockPnLMap(p);
      const profit = pnlMap[cid] || 0;
      if (profit > 0 && (!best || profit > best.profit)) {
        const sells = (p.trades || []).filter(t => t.companyId === cid && t.type === 'SELL');
        const exitPrice = sells.length > 0 ? sells[sells.length - 1].price : comp.price;
        best = {
          companyId: cid,
          companyName: comp.name,
          qty: totalBought,
          entryPrice: minBuy,
          exitPrice,
          profit: Math.round(profit),
          status: pos.shares > 0 ? 'Held' : 'Sold'
        };
      }
    });
    return best;
  }
}

// ========================================================================
// 5. AIController — MIXED DIFFICULTY, GOLD HEDGE, MACRO & MARGIN AWARE
// ========================================================================
const AIController = {
  getHandSignals(engine, player) {
    const sig = {};
    engine.getTradeableIds().forEach(cid => { sig[cid] = { sum: 0, count: 0, cards: [] }; });
    player.hand.forEach(card => {
      if (card.type === 'price' && sig[card.companyId]) {
        sig[card.companyId].sum += card.delta;
        sig[card.companyId].count++;
        sig[card.companyId].cards.push(card.delta);
      } else if (card.type === 'gold' && sig.GOLD) {
        sig.GOLD.sum += card.pct;
        sig.GOLD.count++;
        sig.GOLD.cards.push(card.pct);
      }
    });
    return sig;
  },

  evaluateMarket(engine, ai) {
    const s = engine.state;
    const diff = ai.aiDifficulty || s.config.difficulty || 'pro';
    const signals = this.getHandSignals(engine, ai);
    const tapeWeight = diff === 'dalalgod' ? 1.25 : diff === 'syndicate' ? 1.15 : diff === 'bigbull' ? 1.0 : diff === 'pro' ? 0.72 : 0.25;
    const personaTapeBoost = (ai.aiStyle === 'tapereader' || ai.aiStyle === 'operator') ? 1.25 : 1.0;
    const isApex = diff === 'syndicate' || diff === 'dalalgod';
    const isGod = diff === 'dalalgod';
    const human = s.players[0];
    const blindBell = engine.isBlindBellActive();

    // Build blended adaptive read: Syndicate = 35% career-only; Dalal God = 80% career + live in-match
    const career = s.adaptiveCareer || null;
    const live = s.liveBehavior || null;
    const hasCareer = !!(career && (career.samples || 0) >= 1);
    const hasLive = !!(isGod && live && (live.rounds || 0) >= 1);
    const adaptWeight = isGod ? 0.80 : diff === 'syndicate' ? 0.35 : 0;

    let readFavTier = null;
    let readHonesty = 0.65;
    let readChairDrive = 0.35;
    if (adaptWeight > 0 && (hasCareer || hasLive)) {
      const ts = { small: 0, mid: 0, blue: 0 };
      if (hasCareer && career.tierBias) {
        ts.small += (career.tierBias.small || 0) * (hasLive ? 0.35 : 1.0);
        ts.mid   += (career.tierBias.mid   || 0) * (hasLive ? 0.35 : 1.0);
        ts.blue  += (career.tierBias.blue  || 0) * (hasLive ? 0.35 : 1.0);
      }
      if (hasLive && live.tierShares) {
        const lTot = Math.max(1, live.tierShares.small + live.tierShares.mid + live.tierShares.blue);
        ts.small += (live.tierShares.small / lTot) * 0.65;
        ts.mid   += (live.tierShares.mid   / lTot) * 0.65;
        ts.blue  += (live.tierShares.blue  / lTot) * 0.65;
      }
      const bestTier = Object.entries(ts).sort((a, b) => b[1] - a[1])[0];
      if (bestTier && bestTier[1] >= 0.42) readFavTier = bestTier[0];

      const cChair = hasCareer ? (career.boardroomDrive || 0.35) : 0.35;
      const lChair = hasLive ? (live.chairPushCount / Math.max(1, live.rounds)) : cChair;
      readChairDrive = hasLive ? (cChair * 0.35 + lChair * 0.65) : cChair;

      if (isGod) {
        const cHon = hasCareer ? (career.tapeHonesty ?? 0.65) : 0.65;
        const lHon = (hasLive && live.honestTotal >= 2) ? (live.honestHits / live.honestTotal) : cHon;
        readHonesty = (hasLive && live.honestTotal >= 2) ? (cHon * 0.3 + lHon * 0.7) : cHon;
      }
    }

    const evals = {};
    s.activeCompanyIds.forEach(cid => {
      const comp = s.companies[cid];
      let handNet = signals[cid].sum;

      const role = engine.getPlayerRole(ai.idx, cid);
      const negCards = signals[cid].cards.filter(d => d < 0).sort((a, b) => a - b);
      if (role && negCards.length > 0) handNet -= negCards[0];

      // Syndicate & Dalal God: Deck probability counting (mean-reversion of unseen deck + bearTilt awareness)
      let deckProbAdj = 0;
      if (isApex) {
        const seenCards = signals[cid].cards;
        const deckMean = s.config.bearTilt ? -3.5 : 0;
        const seenSum = seenCards.reduce((a, b) => a + b, 0);
        // Unseen cards in play tend slightly opposite to extreme cards already held by this AI
        deckProbAdj = Math.max(-8, Math.min(8, (-seenSum * 0.14) + deckMean * 1.4));
        if (diff === 'dalalgod' && human && (human.positions[cid]?.shares || 0) >= 30000) {
          // Operator reads human's heavy conviction as extra bullish tape signal
          deckProbAdj += 4.5;
        }
      }

      const macroDelta = s.config.macroEnabled ? getMacroDeltaForStock(s.currentMacro, comp) : 0;
      const flashDelta = (s.currentFlashNews && s.currentFlashNews.companyId === cid) ? s.currentFlashNews.delta : 0;

      let rivalNetShares = 0, rivalBuyers = 0, rivalSellers = 0;
      if (!blindBell) {
        (s.periodFlow[cid] || []).forEach(f => {
          if (f.playerIdx !== ai.idx) {
            // Dalal God discounts human tape flow if the human bluffs often!
            const flowMult = (isGod && f.playerIdx === 0) ? (0.35 + readHonesty * 0.95) : 1.0;
            rivalNetShares += f.deltaShares * flowMult;
            if (f.deltaShares > 0) rivalBuyers += flowMult;
            else if (f.deltaShares < 0) rivalSellers += flowMult;
          }
        });
      }
      let rawTape = (rivalNetShares / 4500) + (rivalBuyers - rivalSellers) * 2.5;
      rawTape = Math.max(-22, Math.min(22, rawTape));
      const tapeSignal = rawTape * tapeWeight * personaTapeBoost;

      const expectedDelta = handNet + macroDelta + flashDelta + tapeSignal + deckProbAdj;
      const expectedNewPrice = comp.price + expectedDelta;
      let expectedROI = expectedDelta / Math.max(comp.price, 10);

      // Polished Persona-Specific Strategy Weights (v5.8b)
      if (ai.aiStyle === 'valueshark') {
        if (comp.price <= comp.startPrice && expectedDelta >= 0) expectedROI += 0.16;
        else if (comp.price <= 40 && expectedDelta > 0) expectedROI += 0.12;
      }
      if (ai.aiStyle === 'contrarian') {
        if (comp.price <= comp.startPrice * 0.85 && expectedDelta >= -5) expectedROI += 0.14;
        if (comp.price >= comp.startPrice * 1.4 && expectedDelta <= 0) expectedROI -= 0.10;
      }
      if (ai.aiStyle === 'tapereader') {
        const lastHist = s.ledgerHistory && s.ledgerHistory[s.ledgerHistory.length - 1];
        const prevGain = lastHist && lastHist.prices && lastHist.prices[cid] ? lastHist.prices[cid].delta : 0;
        if (prevGain > 0 && rivalBuyers >= rivalSellers) expectedROI += 0.11;
      }
      if (ai.aiStyle === 'quant' && expectedNewPrice <= 15) {
        expectedROI -= 0.15;
      }
      if (diff === 'casual') expectedROI += (engine.nextRandom() - 0.5) * 0.18;

      let govBonus = 0;
      const held = ai.positions[cid].shares;
      const thAi = engine.getGovernanceThresholds(cid, ai);
      const maxAfford = Math.min(comp.availableShares, Math.floor(ai.cash / comp.price / LOT_SIZE) * LOT_SIZE);
      if (!role && negCards.length > 0 && expectedDelta > -5) {
        if (held + maxAfford >= thAi.chairman) govBonus = (Math.abs(negCards[0]) / Math.max(comp.price, 10)) * 0.45;
        else if (held + maxAfford >= thAi.director) govBonus = (Math.abs(negCards[0]) / Math.max(comp.price, 10)) * 0.3;
        else if (held + maxAfford >= thAi.vp) govBonus = (Math.abs(negCards[0]) / Math.max(comp.price, 10)) * 0.16;
      }
      if (ai.aiStyle === 'boardroom') {
        if (held + maxAfford >= thAi.chairman && expectedROI > 0.01) govBonus += 0.24;
        else if (held + maxAfford >= thAi.director && expectedROI > 0.02) govBonus += 0.14;
      } else if ((ai.aiStyle === 'bigbull' || isApex) && held + maxAfford >= thAi.chairman && expectedROI > 0.04) {
        govBonus += isApex ? 0.18 : 0.12;
      }
      if (isApex && comp.chairmanIdx === 0 && held + maxAfford >= thAi.chairman && expectedROI > 0) {
        // Syndicate (moderate) & Dalal God (deep) scale Chairman-contesting to your Boardroom Drive
        govBonus += (0.10 + readChairDrive * 0.22) * adaptWeight;
      }
      if (isApex && readFavTier && comp.tier === readFavTier && expectedROI > 0.02) {
        // Front-run Bank share pool in the human's favorite tier
        govBonus += 0.08 * adaptWeight;
      }

      evals[cid] = {
        id: cid,
        isGold: false,
        price: comp.price,
        suspended: comp.suspended,
        available: comp.availableShares,
        held,
        expectedDelta,
        expectedNewPrice,
        expectedROI,
        buyScore: expectedROI + govBonus,
        insolvencyDanger: !comp.suspended && expectedNewPrice <= 0
      };
    });

    // Evaluate Gold Bullion if enabled
    if (s.config.goldEnabled && s.companies.GOLD) {
      const g = s.companies.GOLD;
      const handPct = signals.GOLD ? signals.GOLD.sum : 0;
      const macroPct = s.config.macroEnabled ? getMacroGoldPct(s.currentMacro) : 0;
      let expectedPct = handPct + macroPct;
      if (ai.aiStyle === 'contrarian' && s.config.macroEnabled && s.currentMacro && s.currentMacro.stockDelta < 0) {
        expectedPct += 10;
      }
      if (diff === 'casual') expectedPct += (engine.nextRandom() - 0.5) * 20;
      const expectedROI = expectedPct / 100;
      const expectedDelta = Math.round((g.price * expectedROI) / 5) * 5;
      evals.GOLD = {
        id: 'GOLD',
        isGold: true,
        price: g.price,
        suspended: false,
        available: g.availableShares,
        held: ai.positions.GOLD.shares,
        expectedDelta,
        expectedNewPrice: Math.max(GOLD_DEF.minPrice, g.price + expectedDelta),
        expectedROI,
        buyScore: expectedROI,
        insolvencyDanger: false
      };
    }

    // Evaluate NIFTY 50 Index if enabled
    if (s.config.niftyEnabled && s.companies.NIFTY) {
      const nComp = s.companies.NIFTY;
      const stockEvals = s.activeCompanyIds.map(id => evals[id]).filter(Boolean);
      const avgRoi = stockEvals.length > 0
        ? stockEvals.reduce((sum, e) => sum + e.expectedROI, 0) / stockEvals.length
        : 0;
      const expDelta = Math.round((nComp.price * avgRoi) / 5) * 5;
      evals.NIFTY = {
        id: 'NIFTY',
        isGold: false,
        isIndex: true,
        price: nComp.price,
        suspended: false,
        available: nComp.availableShares,
        held: ai.positions.NIFTY?.shares || 0,
        expectedDelta: expDelta,
        expectedNewPrice: Math.max(NIFTY_DEF.minPrice, nComp.price + expDelta),
        expectedROI: avgRoi,
        buyScore: avgRoi * 0.92,
        insolvencyDanger: false
      };
    }

    return evals;
  },

  chooseAction(engine, ai) {
    const s = engine.state;
    const diff = ai.aiDifficulty || s.config.difficulty || 'pro';
    const maxTurns = engine.getTurnsPerRound();
    const isFinalTurn = s.turn >= maxTurns;

    // Free Boardroom Action: AI Chairman Power (Dividend ₹5/sh vs Reinvest +₹5 price, once per period)
    if (s.config.chairmanPowerEnabled && diff !== 'casual') {
      s.activeCompanyIds.forEach(cid => {
        const comp = s.companies[cid];
        if (comp && comp.chairmanIdx === ai.idx && !comp.chairmanPowerUsed) {
          const mySh = ai.positions[cid]?.shares || 0;
          const rivalSh = s.players.filter(pl => pl.idx !== ai.idx).reduce((sum, pl) => sum + (pl.positions[cid]?.shares || 0), 0);
          const pickMode = (ai.cash < 150000 && mySh >= rivalSh) ? 'dividend' : 'reinvest';
          engine.dispatch({ type: 'CHAIRMAN_POWER', playerIdx: ai.idx, companyId: cid, mode: pickMode });
        }
      });
    }

    // Free Bank Action: Repay margin debt if holding idle cash on final turn or borrow on high conviction
    if (s.config.marginEnabled && diff !== 'casual') {
      if (ai.loan > 0 && ai.cash >= 50000 && isFinalTurn) {
        engine.dispatch({ type: 'REPAY_MARGIN', playerIdx: ai.idx, amount: Math.min(ai.cash, ai.loan) });
      }
    }

    const evals = this.evaluateMarket(engine, ai);
    const trumps = ai.hand.filter(c => c.type === 'trump');
    const netWorth = Math.max(1, engine.getPlayerNetWorth(ai));
    const cashRatio = ai.cash / netWorth;
    const deployRatio = (diff === 'bigbull' || diff === 'syndicate' || diff === 'dalalgod') ? 1.0 : diff === 'pro' ? 0.92 : 0.62;
    const isApex = diff === 'syndicate' || diff === 'dalalgod';
    const isGod = diff === 'dalalgod';
    const human = s.players[0];

    for (const opt of ai.vault.options) {
      const comp = s.companies[opt.companyId];
      const held = ai.positions[comp.id].shares;
      if (comp.price - opt.lockedPrice >= 15 && ai.cash >= opt.lockedPrice * 5000 && comp.availableShares >= 5000) {
        return { type: 'EXERCISE_OPTION', playerIdx: ai.idx, optionId: opt.id, mode: 'buy', qty: 25000 };
      }
      if (opt.lockedPrice - comp.price >= 15 && held >= 5000) {
        return { type: 'EXERCISE_OPTION', playerIdx: ai.idx, optionId: opt.id, mode: 'sell', qty: held };
      }
    }

    const buyCandidates = Object.values(evals)
      .filter(e => !e.suspended && !(s.companies[e.id]?.asmLocked) && e.available >= LOT_SIZE && ai.cash >= (e.price * LOT_SIZE + engine.getTradeFee(e.price * LOT_SIZE)))
      .sort((a, b) => b.buyScore - a.buyScore);
    const bestBuy = buyCandidates[0] || null;

    // Opportunistic Margin Borrowing (Syndicate/Dalal God leverage aggressively on >=18% ROI)
    const marginThresh = isApex ? 0.18 : 0.22;
    if (s.config.marginEnabled && diff !== 'casual' && bestBuy && bestBuy.expectedROI >= marginThresh && !isFinalTurn) {
      const availCredit = engine.getMaxMarginBorrow(ai);
      if (availCredit >= MARGIN_STEP && ai.loan === 0) {
        const borrowAmt = Math.min(availCredit, isApex ? 250000 : 150000);
        engine.dispatch({ type: 'BORROW_MARGIN', playerIdx: ai.idx, amount: borrowAmt });
      }
    }

    const heldList = Object.values(evals)
      .filter(e => e.held > 0 && !e.suspended)
      .sort((a, b) => a.expectedROI - b.expectedROI);
    const worstHeld = heldList[0] || null;
    const stockHeldList = heldList.filter(e => !e.isGold && !e.isIndex);
    const stockBestBuy = buyCandidates.find(e => !e.isGold && !e.isIndex) || null;
    const richestCashRival = s.players.filter(p => p.idx !== ai.idx).sort((a, b) => b.cash - a.cash)[0] || null;

    // --- v5.7b: SMART AI SUPPORT FOR ALL 12 NEW WILD CARDS ---
    const dblCard = trumps.find(t => t.trumpId === 'DOUBLE_ACTION');
    if (dblCard && (ai.extraActions || 0) === 0 && bestBuy && bestBuy.buyScore > 0.06) {
      return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: dblCard.uid };
    }
    const raidCard = trumps.find(t => t.trumpId === 'IT_RAID');
    if (raidCard && s.period >= 2) {
      // Dalal God saves IT/ED Raid for when the human is #1 or leveraged on Margin
      const hLeveraged = isGod && human && !human.isAI && (human.loan || 0) >= 100000;
      if (!isGod || hLeveraged || engine.getPlayerRank(0) === 1 || s.period >= Math.max(3, s.config.totalPeriods - 2)) {
        return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: raidCard.uid };
      }
    }
    const ofsCard = trumps.find(t => t.trumpId === 'OFS_DISCOUNT');
    if (ofsCard) {
      const ofsBest = Object.values(evals)
        .filter(e => !e.isGold && !e.isIndex && !e.suspended && !s.companies[e.id].asmLocked && e.available >= Math.round(s.companies[e.id].maxShares * 0.4) && ai.cash >= Math.max(5, e.price - 5) * LOT_SIZE && e.expectedDelta >= -5)
        .sort((a, b) => b.buyScore - a.buyScore)[0];
      if (ofsBest) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: ofsCard.uid, companyId: ofsBest.id };
    }
    const pillCard = trumps.find(t => t.trumpId === 'POISON_PILL');
    if (pillCard && (!ai.vault.poisonPills || ai.vault.poisonPills.length === 0)) {
      return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: pillCard.uid };
    }
    const goldenCard = trumps.find(t => t.trumpId === 'GOLDEN_SHARE');
    if (goldenCard) {
      const gTarget = stockHeldList.filter(e => e.held >= 10000).sort((a, b) => b.held - a.held)[0];
      if (gTarget) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: goldenCard.uid, companyId: gTarget.id };
    }
    const asmCard = trumps.find(t => t.trumpId === 'SEBI_ASM_LOCK');
    if (asmCard && !isFinalTurn) {
      const asmTarget = Object.values(evals).filter(e => !e.isGold && !e.isIndex && !s.companies[e.id].asmLocked && e.expectedROI >= 0.12 && e.held >= 10000).sort((a, b) => b.expectedROI - a.expectedROI)[0];
      if (asmTarget) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: asmCard.uid, companyId: asmTarget.id };
    }
    const pledgeCard = trumps.find(t => t.trumpId === 'PLEDGE_INVOCATION');
    if (pledgeCard) {
      const indebted = s.players.filter(pl => pl.idx !== ai.idx && (pl.loan || 0) > 0).sort((a, b) => b.loan - a.loan)[0] || richestCashRival;
      if (indebted) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: pledgeCard.uid, targetPlayerIdx: indebted.idx };
    }
    const revSplitCard = trumps.find(t => t.trumpId === 'REVERSE_SPLIT');
    if (revSplitCard) {
      const rvTarget = Object.values(evals).filter(e => !e.isGold && !e.isIndex && s.companies[e.id].chairmanIdx !== null && s.companies[e.id].chairmanIdx !== ai.idx)[0];
      if (rvTarget) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: revSplitCard.uid, companyId: rvTarget.id };
    }
    const rotCard = trumps.find(t => t.trumpId === 'SECTOR_ROTATION');
    if (rotCard) {
      const bySec = {};
      s.activeCompanyIds.forEach(cid => { const sec = s.companies[cid].sector; if (!bySec[sec]) bySec[sec] = []; bySec[sec].push(s.companies[cid]); });
      const validSec = Object.entries(bySec).find(([, arr]) => arr.length >= 2 && arr.some(c => (ai.positions[c.id]?.shares || 0) > 0));
      if (validSec) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: rotCard.uid, sector: validSec[0] };
    }
    const copyCard = trumps.find(t => t.trumpId === 'COPYCAT_ORDER');
    if (copyCard && s.lastPublicTrade && s.lastPublicTrade.type === 'BUY' && !s.companies[s.lastPublicTrade.companyId]?.asmLocked && ai.cash >= s.lastPublicTrade.price * LOT_SIZE) {
      const ev = evals[s.lastPublicTrade.companyId];
      if (ev && ev.expectedROI > 0.05) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: copyCard.uid };
    }
    const leakCard = trumps.find(t => t.trumpId === 'WHISTLEBLOWER_LEAK');
    if (leakCard && richestCashRival && richestCashRival.hand.some(c => c.type === 'price')) {
      return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: leakCard.uid, targetPlayerIdx: richestCashRival.idx };
    }
    const bluffCard = trumps.find(t => t.trumpId === 'FAKE_ORDER_BLUFF');
    if (bluffCard && !isFinalTurn && worstHeld && !worstHeld.isGold && !worstHeld.isIndex) {
      return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: bluffCard.uid, companyId: worstHeld.id, mode: 'buy' };
    }
    const snipeCard = trumps.find(t => t.trumpId === 'GREY_MARKET_SNIPE');
    if (snipeCard && Array.isArray(s.spareDeck) && s.spareDeck.length > 0) {
      const worstHandCard = [...ai.hand].filter(c => c.type === 'price').sort((a, b) => a.delta - b.delta)[0];
      if (worstHandCard && worstHandCard.delta < 0) {
        return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: snipeCard.uid, takeIdx: 0, dropUid: worstHandCard.uid };
      }
    }
    const buybackCard = trumps.find(t => t.trumpId === 'TENDER_BUYBACK');
    if (buybackCard) {
      const bbTarget = stockHeldList.find(e => e.held >= 5000 && e.expectedROI < 0.12);
      if (bbTarget) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: buybackCard.uid, companyId: bbTarget.id };
    }
    const qipCard = trumps.find(t => t.trumpId === 'QIP_ANCHOR');
    if (qipCard) {
      const qipTarget = stockHeldList.filter(e => e.held >= 10000).sort((a, b) => b.held - a.held)[0];
      if (qipTarget) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: qipCard.uid, companyId: qipTarget.id };
    }
    const freezeCard = trumps.find(t => t.trumpId === 'PROMOTER_FREEZE');
    if (freezeCard && richestCashRival && !isFinalTurn) {
      const fTarget = (isApex && human && !human.isAI && human.idx !== ai.idx) ? human : richestCashRival;
      if (fTarget) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: freezeCard.uid, targetPlayerIdx: fTarget.idx };
    }
    const slCard = trumps.find(t => t.trumpId === 'STOP_LOSS');
    if (slCard) {
      const riskOwn = stockHeldList.find(e => e.held >= 15000 && e.expectedDelta <= -10);
      if (riskOwn) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: slCard.uid, companyId: riskOwn.id };
    }
    const proxyCard = trumps.find(t => t.trumpId === 'PROXY_VOTE');
    if (proxyCard) {
      const pTarget = stockHeldList.find(e => e.held >= 10000 && !engine.getPlayerRole(ai.idx, e.id));
      if (pTarget) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: proxyCard.uid, companyId: pTarget.id };
    }

    const darkCard = trumps.find(t => t.trumpId === 'DARK_POOL');
    if (darkCard && stockBestBuy && stockBestBuy.expectedROI > (ai.aiStyle === 'operator' ? 0.04 : 0.1) && ai.cash >= stockBestBuy.price * LOT_SIZE && stockBestBuy.available >= LOT_SIZE) {
      const qty = Math.min(25000, stockBestBuy.available, Math.floor(ai.cash / stockBestBuy.price / LOT_SIZE) * LOT_SIZE);
      if (qty >= LOT_SIZE) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: darkCard.uid, companyId: stockBestBuy.id, mode: 'buy', qty };
    }
    const rumorCard = trumps.find(t => t.trumpId === 'RUMOR_MILL');
    if (rumorCard && richestCashRival) {
      const myNeg = ai.hand.filter(c => c.type === 'price' && c.delta < 0).length;
      if (myNeg >= (ai.aiStyle === 'operator' ? 1 : 2) && richestCashRival.hand.some(c => c.type === 'price')) {
        return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: rumorCard.uid, targetPlayerIdx: richestCashRival.idx };
      }
    }

    // --- TURN 1 ---
    if (s.turn === 1) {
      const loan = trumps.find(t => t.trumpId === 'LOAN_MATURED');
      if (loan) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: loan.uid };

      const currPlus = trumps.find(t => t.trumpId === 'CURRENCY_PLUS');
      if (currPlus && (cashRatio > 0.5 || ai.cash >= 250000)) {
        return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: currPlus.uid };
      }

      const deb = trumps.find(t => t.trumpId === 'DEBENTURE');
      if (deb && ai.vault.debentures === 0) {
        return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: deb.uid };
      }

      if (worstHeld) {
        const bestBuyROI = bestBuy ? bestBuy.expectedROI : 0;
        if (worstHeld.insolvencyDanger || worstHeld.expectedROI < -0.02 || (bestBuy && (bestBuyROI - worstHeld.expectedROI) >= 0.15)) {
          return { type: 'SELL', playerIdx: ai.idx, companyId: worstHeld.id, qty: worstHeld.held };
        }
      }

      if (bestBuy && bestBuy.buyScore > 0.04) {
        const maxAfford = Math.min(bestBuy.available, Math.floor(ai.cash / (bestBuy.price * (s.config.realTaxEnabled ? 1.025 : 1.0)) / LOT_SIZE) * LOT_SIZE);
        const qty = Math.max(LOT_SIZE, Math.floor((maxAfford * deployRatio) / LOT_SIZE) * LOT_SIZE);
        if (qty >= LOT_SIZE) return { type: 'BUY', playerIdx: ai.idx, companyId: bestBuy.id, qty };
      }
    }

    // --- MIDDLE TURN (Turn 2 in 3-turn game) ---
    if (s.turn === 2 && !isFinalTurn) {
      const rights = trumps.find(t => t.trumpId === 'RIGHTS_ISSUE');
      if (rights) {
        const topHeld = stockHeldList.filter(e => e.held >= 10000).sort((a, b) => (b.held * b.price) - (a.held * a.price))[0];
        if (topHeld) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: rights.uid, companyId: topHeld.id };
      }



      const splitCard = trumps.find(t => t.trumpId === 'STOCK_SPLIT');
      if (splitCard) {
        const splitTarget = stockHeldList.filter(e => e.held >= 25000 && e.price >= 40).sort((a, b) => b.held - a.held)[0];
        if (splitTarget) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: splitCard.uid, companyId: splitTarget.id };
      }

      const shortCard = trumps.find(t => t.trumpId === 'SHORT_SELL');
      if (shortCard) {
        const crashTarget = Object.values(evals).filter(e => !e.isGold && !e.isIndex && !e.suspended && e.expectedDelta <= -15).sort((a, b) => a.expectedDelta - b.expectedDelta)[0];
        if (crashTarget) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: shortCard.uid, companyId: crashTarget.id, qty: 20000 };
      }

      if (worstHeld && (worstHeld.insolvencyDanger || worstHeld.expectedROI < -0.08)) {
        return { type: 'SELL', playerIdx: ai.idx, companyId: worstHeld.id, qty: worstHeld.held };
      }

      if (bestBuy && bestBuy.buyScore > 0.02) {
        const maxAfford = Math.min(bestBuy.available, Math.floor(ai.cash / (bestBuy.price * (s.config.realTaxEnabled ? 1.025 : 1.0)) / LOT_SIZE) * LOT_SIZE);
        const qty = Math.max(LOT_SIZE, Math.floor((maxAfford * deployRatio) / LOT_SIZE) * LOT_SIZE);
        if (qty >= LOT_SIZE) return { type: 'BUY', playerIdx: ai.idx, companyId: bestBuy.id, qty };
      }
    }

    // --- FINAL TURN (Turn 3 in normal, Turn 2 in Blitz) ---
    if (isFinalTurn) {
      const currMinus = trumps.find(t => t.trumpId === 'CURRENCY_MINUS');
      if (currMinus) {
        // Syndicate & Dalal God specifically snipe the human if cash-heavy
        const target = (isApex && human && !human.isAI && human.idx !== ai.idx && human.cash >= 150000)
          ? human
          : richestCashRival;
        if (target && target.cash >= 100000) {
          return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: currMinus.uid, targetPlayerIdx: target.idx };
        }
      }

      const cb = trumps.find(t => t.trumpId === 'CIRCUIT_BREAKER');
      if (cb) {
        const crashOwn = stockHeldList.find(e => e.held >= 15000 && e.expectedDelta <= -20);
        if (crashOwn) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: cb.uid, companyId: crashOwn.id };
        // Dalal God trap: cap human's biggest surging stock!
        if (isGod && human && !human.isAI) {
          const humanMoon = Object.values(evals)
            .filter(e => !e.isGold && !e.isIndex && !e.suspended && (human.positions[e.id]?.shares || 0) >= 25000 && e.held < (human.positions[e.id]?.shares || 0) && e.expectedDelta >= 20)
            .sort((a, b) => (human.positions[b.id].shares * b.expectedDelta) - (human.positions[a.id].shares * a.expectedDelta))[0];
          if (humanMoon) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: cb.uid, companyId: humanMoon.id };
        }
      }

      const susp = trumps.find(t => t.trumpId === 'SHARE_SUSPENDED');
      if (susp) {
        const crashOwn = stockHeldList.find(e => e.held >= 20000 && e.expectedROI < -0.12);
        if (crashOwn) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: susp.uid, companyId: crashOwn.id };
        // Dalal God trap: freeze human's massive bull bet!
        if (isGod && human && !human.isAI) {
          const humanBull = Object.values(evals)
            .filter(e => !e.isGold && !e.isIndex && !e.suspended && (human.positions[e.id]?.shares || 0) >= 35000 && e.held === 0 && e.expectedROI >= 0.15)
            .sort((a, b) => (human.positions[b.id].shares * b.expectedDelta) - (human.positions[a.id].shares * a.expectedDelta))[0];
          if (humanBull) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: susp.uid, companyId: humanBull.id };
        }
      }

      const optCard = trumps.find(t => t.trumpId === 'OPTION_CONTRACT');
      if (optCard && stockBestBuy && stockBestBuy.expectedROI > 0.1) {
        return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: optCard.uid, companyId: stockBestBuy.id };
      }

      const blockCard = trumps.find(t => t.trumpId === 'HOSTILE_BLOCK');
      if (blockCard) {
        // Syndicate & Dalal God prioritize sniping a Chairman seat directly from the human
        if (isApex && human && !human.isAI) {
          const chairTarget = Object.values(evals)
            .filter(e => !e.isGold && !e.isIndex && !e.suspended && s.companies[e.id].chairmanIdx === human.idx && ai.cash >= e.price * 10000 && e.expectedROI >= 0)
            .sort((a, b) => b.expectedROI - a.expectedROI)[0];
          if (chairTarget) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: blockCard.uid, companyId: chairTarget.id };
        }
        if (stockBestBuy && stockBestBuy.expectedROI > 0.12 && ai.cash >= stockBestBuy.price * 10000) {
          const hasRival = s.players.some(pl => pl.idx !== ai.idx && pl.positions[stockBestBuy.id].shares >= 10000);
          if (hasRival) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: blockCard.uid, companyId: stockBestBuy.id };
        }
      }

      const loan = trumps.find(t => t.trumpId === 'LOAN_MATURED');
      if (loan) return { type: 'PLAY_TRUMP', playerIdx: ai.idx, cardUid: loan.uid };

      if (worstHeld && (worstHeld.insolvencyDanger || worstHeld.expectedROI < -0.10)) {
        return { type: 'SELL', playerIdx: ai.idx, companyId: worstHeld.id, qty: worstHeld.held };
      }

      if (bestBuy && bestBuy.buyScore > 0.05) {
        const maxAfford = Math.min(bestBuy.available, Math.floor(ai.cash / (bestBuy.price * (s.config.realTaxEnabled ? 1.025 : 1.0)) / LOT_SIZE) * LOT_SIZE);
        const qty = Math.max(LOT_SIZE, Math.floor((maxAfford * deployRatio) / LOT_SIZE) * LOT_SIZE);
        if (qty >= LOT_SIZE) return { type: 'BUY', playerIdx: ai.idx, companyId: bestBuy.id, qty };
      }
    }

    return { type: 'PASS', playerIdx: ai.idx };
  }
};

// ========================================================================
// 6. PlaybackController — PAUSE-AWARE, STEP-CAPABLE TIMING ENGINE
// ========================================================================
const Playback = {
  token: 0,
  paused: false,
  stepMode: false,
  waitingForStep: false,
  skipCurrent: false,
  progressPct: 0,
  showProgress: false,

  cancelAll() {
    this.token++;
    this.waitingForStep = false;
    this.skipCurrent = false;
    this.showProgress = false;
    this.progressPct = 0;
  },

  getMult() {
    return (SPEED_CONFIG[UI.speed] || SPEED_CONFIG[1]).mult;
  },

  togglePause() {
    this.paused = !this.paused;
    SoundFX.playCardFlick();
    Haptics.tap();
    UI.render();
  },

  toggleStepMode() {
    this.stepMode = !this.stepMode;
    if (!this.stepMode && this.waitingForStep) this.skipCurrent = true;
    SoundFX.playCardFlick();
    Haptics.tap();
    UI.render();
  },

  triggerNext() {
    this.skipCurrent = true;
    this.waitingForStep = false;
    SoundFX.playCardFlick();
    Haptics.tap();
  },

  wait(baseMs, opts = {}) {
    const myToken = opts.token !== undefined ? opts.token : this.token;
    const trackProgress = !!opts.trackProgress;
    const stopForStep = !!opts.stopForStep;

    this.skipCurrent = false;
    if (trackProgress) {
      this.showProgress = true;
      this.progressPct = 0;
      this.updateBarDOM(0);
    }

    return new Promise(resolve => {
      let elapsed = 0;
      let lastTs = performance.now();

      const tick = (now) => {
        if (myToken !== this.token) {
          if (trackProgress) { this.showProgress = false; this.updateBarDOM(0); }
          resolve(false);
          return;
        }
        if (this.skipCurrent) {
          this.skipCurrent = false;
          this.waitingForStep = false;
          if (trackProgress) { this.showProgress = false; this.updateBarDOM(0); }
          resolve(true);
          return;
        }
        const dt = Math.min(80, now - lastTs);
        lastTs = now;
        const targetMs = Math.max(80, baseMs * this.getMult());
        if (!this.paused) elapsed += dt;

        const pct = Math.min(100, (elapsed / targetMs) * 100);
        if (trackProgress) { this.progressPct = pct; this.updateBarDOM(pct); }

        if (elapsed >= targetMs) {
          if (stopForStep && this.stepMode) {
            if (!this.waitingForStep) {
              this.waitingForStep = true;
              UI.render();
            }
            requestAnimationFrame(tick);
            return;
          }
          this.waitingForStep = false;
          if (trackProgress) { this.showProgress = false; this.updateBarDOM(0); }
          resolve(true);
          return;
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  },

  updateBarDOM(pct) {
    const bar = document.getElementById('callout-progress-bar');
    if (bar) {
      bar.style.width = `${pct}%`;
      bar.style.opacity = this.showProgress ? '1' : '0';
    }
  }
};

const engine = new GameEngine();
