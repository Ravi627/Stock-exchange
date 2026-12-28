/**************************************************************************
 * STOCK EXCHANGE — TABLETOP EDITION (v5.5 PWA)
 * meta.js — Themes, StorageManager (Auto-Save, Hall of Fame, Records,
 *           Profile, Daily Market), Achievements, AI Quips,
 *           ShareCardBuilder & PWAManager
 **************************************************************************/

// ========================================================================
// 1. TABLE FELT THEMES
// ========================================================================
const THEMES = {
  emerald: {
    id: 'emerald',
    name: 'Heritage Emerald',
    short: 'Emerald',
    swatch: '#12372A',
    accent: '#C59B43',
    themeColor: '#261912'
  },
  burgundy: {
    id: 'burgundy',
    name: 'Royal Burgundy Club',
    short: 'Burgundy',
    swatch: '#471423',
    accent: '#D4AF5A',
    themeColor: '#220F11'
  },
  amoled: {
    id: 'amoled',
    name: 'Midnight Dalal Dark',
    short: 'AMOLED',
    swatch: '#000000',
    accent: '#F3D582',
    themeColor: '#05070A'
  }
};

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

// ========================================================================
// 2. DALAL STREET ACHIEVEMENTS / BADGES
// ========================================================================
const ACHIEVEMENT_DEFS = [
  {
    id: 'HOSTILE_TAKEOVER',
    icon: '⚔️',
    title: 'Hostile Takeover',
    desc: 'Seize a Chairman seat directly from a rival trader.'
  },
  {
    id: 'VETO_ASSASSIN',
    icon: '⚖️',
    title: 'Veto Assassin',
    desc: 'Use your Director or Chairman seat to veto a Showdown card.'
  },
  {
    id: 'PHOENIX',
    icon: '🔥',
    title: 'Phoenix',
    desc: 'Claim a Debenture after bankruptcy, or win after dipping below starting cash.'
  },
  {
    id: 'THE_BIG_SHORT',
    icon: '📉',
    title: 'The Big Short',
    desc: 'Bank ₹1,00,000+ profit from a single Short Sell Ticket.'
  },
  {
    id: 'CROREPATI_CLUB',
    icon: '💰',
    title: 'Crorepati Club',
    desc: 'Cross ₹1.00 Cr Net Worth on the trading floor.'
  },
  {
    id: 'BIG_BULL',
    icon: '🐂',
    title: 'Big Bull',
    desc: 'Win a complete match on Big Bull difficulty.'
  }
];

const ACHIEVEMENT_MAP = Object.fromEntries(ACHIEVEMENT_DEFS.map(a => [a.id, a]));

// ========================================================================
// 3. CONTEXTUAL AI QUIPS (SHORT 1-LINE SPEECH BUBBLES)
// ========================================================================
const QuipEngine = {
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
    ]
  },

  lastShownAt: 0,
  dismissTimer: null,

  pick(category, seedOffset = 0) {
    const arr = this.lines[category];
    if (!arr || arr.length === 0) return '';
    const idx = Math.abs(Math.floor((Date.now() / 137 + seedOffset) % arr.length));
    return arr[idx];
  },

  show(player, category, customText = null) {
    if (!player) return;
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

  // --- Settings (Theme, Haptics, Sound) ---
  loadSettings() {
    const defaults = { theme: 'emerald', haptics: true, sound: true };
    try {
      const raw = localStorage.getItem(this.SETTINGS_KEY);
      return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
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
        version: '5.5',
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
      rivalLosses: {}   // { [aiName]: count of matches finished ahead of you }
    };
    try {
      const raw = localStorage.getItem(this.STATS_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        ...defaults,
        ...parsed,
        stockPnL: parsed.stockPnL || {},
        rivalLosses: parsed.rivalLosses || {}
      };
    } catch (e) {
      return defaults;
    }
  },

  recordMatchOutcome({ outcome, netWorth = 0, stockPnLMap = {}, beatingRivals = [] }) {
    const stats = this.loadStats();
    stats.gamesPlayed += 1;
    stats.lastPlayedAt = Date.now();
    if (outcome === 'win') {
      stats.wins += 1;
      stats.currentStreak += 1;
      if (stats.currentStreak > stats.bestStreak) stats.bestStreak = stats.currentStreak;
    } else if (outcome === 'forfeit') {
      stats.forfeits += 1;
      stats.currentStreak = 0;
    } else {
      stats.currentStreak = 0;
    }
    if (netWorth > stats.bestNetWorth) stats.bestNetWorth = netWorth;

    Object.entries(stockPnLMap || {}).forEach(([cid, pnl]) => {
      stats.stockPnL[cid] = (stats.stockPnL[cid] || 0) + Math.round(pnl);
    });
    (beatingRivals || []).forEach(rName => {
      stats.rivalLosses[rName] = (stats.rivalLosses[rName] || 0) + 1;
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
      if (sorted[0][1] > 0) luckiestStock = { id: sorted[0][0], name: COMPANY_MAP[sorted[0][0]]?.name || sorted[0][0], pnl: sorted[0][1] };
      const worst = sorted[sorted.length - 1];
      if (worst[1] < 0) nemesisStock = { id: worst[0], name: COMPANY_MAP[worst[0]]?.name || worst[0], pnl: worst[1] };
    }

    const rivalEntries = Object.entries(stats.rivalLosses || {}).sort((a, b) => b[1] - a[1]);
    let nemesisRival = null;
    if (rivalEntries.length > 0 && rivalEntries[0][1] > 0) {
      const rProf = AI_PROFILES.find(a => a.name === rivalEntries[0][0]);
      nemesisRival = { name: rivalEntries[0][0], icon: rProf?.icon || '🤖', losses: rivalEntries[0][1] };
    }

    return { stats, winRate, luckiestStock, nemesisStock, nemesisRival };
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
      biggestWindfall:   { value: 0, period: null, date: null },
      bestMultiBagger:   { value: 0, companyName: '', date: null },
      mostChairmanSeats: { value: 0, date: null },
      longestWinStreak:  { value: 0, date: null },
      highestNetWorth:   { value: 0, roiPct: 0, difficulty: '', date: null }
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

  updateRecordsFromMatch(state, netWorth, roiPct) {
    const recs = this.loadRecords();
    const m = state.matchMetrics || {};
    const now = Date.now();
    const broken = [];

    if (m.bestRoundWindfall && m.bestRoundWindfall.gain > (recs.biggestWindfall.value || 0)) {
      recs.biggestWindfall = { value: Math.round(m.bestRoundWindfall.gain), period: m.bestRoundWindfall.period, date: now };
      broken.push('Biggest Single-Round Windfall');
    }
    if (m.bestMultiBagger && m.bestMultiBagger.pct > (recs.bestMultiBagger.value || 0)) {
      recs.bestMultiBagger = { value: Math.round(m.bestMultiBagger.pct), companyName: m.bestMultiBagger.companyName, date: now };
      broken.push('Best Multi-Bagger %');
    }
    if ((m.maxSimultaneousChairmanships || 0) > (recs.mostChairmanSeats.value || 0)) {
      recs.mostChairmanSeats = { value: m.maxSimultaneousChairmanships, date: now };
      broken.push('Most Simultaneous Chairman Seats');
    }
    if (netWorth > (recs.highestNetWorth.value || 0)) {
      recs.highestNetWorth = { value: Math.round(netWorth), roiPct: Number(roiPct.toFixed(1)), difficulty: state.config.difficulty, date: now };
      broken.push('Highest Net Worth');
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

    if (m.hostileTakeover) this.trigger('HOSTILE_TAKEOVER');
    if (m.vetoExecuted) this.trigger('VETO_ASSASSIN');
    if (m.claimedDebenture) this.trigger('PHOENIX');
    if (m.bigShortProfit >= 100000) this.trigger('THE_BIG_SHORT');
    if (nw >= 10000000 || m.hitCrorepati) this.trigger('CROREPATI_CLUB');
  },

  checkEndgame(state, won) {
    this.checkLive(state);
    if (won) {
      if (state.matchMetrics?.dippedBelowStart) this.trigger('PHOENIX');
      if (state.config.mode === 'ai' && state.config.difficulty === 'bigbull') this.trigger('BIG_BULL');
    }
  },

  showToast(def) {
    const layer = document.getElementById('toast-layer');
    if (!layer || !def) return;
    const el = document.createElement('div');
    el.className = 'animate-toast rounded-2xl bg-[#1F150F] border-2 border-[#E2C070] shadow-2xl px-3.5 py-2.5 flex items-center gap-2.5 text-left';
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
// 6. ShareCardBuilder — "DALAL STREET GAZETTE" SCORECARD COPY & WHATSAPP
// ========================================================================
const ShareCardBuilder = {
  buildText(state) {
    const ranked = [...state.players].sort((a, b) => engine.getPlayerNetWorth(b) - engine.getPlayerNetWorth(a));
    const human = state.players[0];
    const rank = ranked.findIndex(p => p.idx === human.idx) + 1;
    const nw = engine.getPlayerNetWorth(human);
    const roi = ((nw - human.startingCash) / human.startingCash) * 100;
    const cfg = state.config;
    const diffLabel = cfg.mode === 'passplay'
      ? 'Pass & Play'
      : cfg.difficulty === 'bigbull' ? 'Big Bull' : cfg.difficulty === 'pro' ? 'Dalal St. Pro' : 'Casual';

    const headerTag = cfg.isDaily
      ? `📅 Daily Market (${formatDailyDateLabel(cfg.dailyDate)})`
      : `🏛️ ${cfg.activeCompanyIds.length}-Stock · ${cfg.totalPeriods} Rounds · ${diffLabel}`;

    const m = state.matchMetrics || {};
    const medal = rank === 1 ? '🏆 TYCOON #1' : `📊 Rank #${rank}/${state.players.length}`;
    const badges = AchievementEngine.sessionUnlocked.map(id => `${ACHIEVEMENT_MAP[id].icon} ${ACHIEVEMENT_MAP[id].title}`);

    const lines = [
      `📰 *DALAL STREET GAZETTE — Stock Exchange*`,
      headerTag,
      `━━━━━━━━━━━━━━━━━━`,
      `${medal} — *${formatINR(nw, true)}* (${roi >= 0 ? '+' : ''}${roi.toFixed(1)}% ROI)`,
      `💵 Cash: ${formatINR(human.cash, true)} | 📜 Equity: ${formatINR(engine.getPlayerEquity(human), true)}`
    ];

    if (m.bestMultiBagger && m.bestMultiBagger.pct > 0) {
      lines.push(`🚀 Top Pick: ${m.bestMultiBagger.companyName} (+${m.bestMultiBagger.pct}%)`);
    }
    if (m.bestRoundWindfall && m.bestRoundWindfall.gain > 0) {
      lines.push(`⚡ Best Round: +${formatINR(m.bestRoundWindfall.gain, true)} (P${m.bestRoundWindfall.period})`);
    }
    if (badges.length > 0) {
      lines.push(`🎖️ Badges: ${badges.join(', ')}`);
    }
    if (cfg.isDaily) {
      lines.push(`🔑 Seed: ${cfg.seedStr} — Can you beat my score on today’s exact market?`);
    }
    return lines.join('\n');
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
// 7. PWAManager — SERVICE WORKER, INSTALL PROMPT & iOS GUIDE
// ========================================================================
const PWAManager = {
  deferredPrompt: null,
  isInstalled: false,
  isIOS: false,
  updateReady: false,
  swReg: null,

  init() {
    this.isInstalled =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    this.isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
      if (typeof UI !== 'undefined') UI.render();
    });

    window.addEventListener('appinstalled', () => {
      this.isInstalled = true;
      this.deferredPrompt = null;
      if (typeof UI !== 'undefined') UI.render();
    });

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        this.swReg = reg;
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
      }).catch(() => {});
    }
  },

  canShowInstallButton() {
    if (this.isInstalled) return false;
    return !!this.deferredPrompt || this.isIOS;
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
    if (this.swReg && this.swReg.waiting) {
      this.swReg.waiting.postMessage({ type: 'SKIP_WAITING' });
    }
    window.location.reload();
  }
};
