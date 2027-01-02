/**************************************************************************
 * DALAL STREET — TABLETOP EDITION (v5.11a PWA)
 * ui.js — Complete Tabletop UI Controller (M1 + M2 + M3 + M4)
 **************************************************************************/

const UI = {
  screen: 'setup',   // 'setup' | 'play' | 'endgame'
  phase: 'trading',  // 'trading' | 'privacy' | 'showdown' | 'gazette'
  speed: 1,
  dockTab: 'hand',   // 'hand' | 'wallet' | 'certs' | 'tape'
  callout: { text: 'Trading floor is open. Tap any company wedge to trade.', tone: 'neutral' },
  wedgeFlash: null,

  // Setup State (v5.6a: Hybrid Seats, Avatars, Mixed AI, Scenarios & Toggles)
  setup: {
    mode: 'ai',             // 'ai' | 'passplay' | 'hybrid'
    scenarioId: 'classic',  // 'classic' | 'bull1992' | 'crash2008' | 'penny1l' | 'blitz5'
    playerCount: 6,
    difficulty: 'pro',
    totalPeriods: 10,
    turnsPerRound: 3,
    startingCash: 500000,
    poolMode: 'deep',
    preset: 'balanced8',
    selectedCompanies: [...COMPANY_PRESETS.balanced8],
    showCustomPicker: false,
    showRosterEditor: false,
    wildPackEnabled: true,
    enabledWilds: [...DEFAULT_WILD_IDS],
    goldEnabled: false,
    niftyEnabled: false,
    sectorSynergyEnabled: true,
    chairmanPowerEnabled: true,
    macroEnabled: false,
    marginEnabled: false,
    coachEnabled: false,
    volatilityMult: 1.0,
    bearTilt: false,
    bullTilt: false,
    endlessMode: false,
    flashNewsEnabled: false,
    blindClosingBell: false,
    regimesEnabled: false,
    slippageEnabled: false,
    contagionEnabled: false,
    realTaxEnabled: false,
    auctionsEnabled: false,
    rumorsEnabled: false,
    maBuyoutsEnabled: false,
    archetypeId: 'classic',
    ascensionLevel: 0,
    names: ['You', 'Player 2', 'Player 3', 'Player 4', 'Player 5', 'Player 6', 'Player 7', 'Player 8'],
    avatars: ['🎩', '🦁', '🚀', '💎', '👑', '🦊', '⚡', '🎯'],
    seatTypes: [false, true, true, true, true, true, true, true],
    seatDiffs: ['pro', 'pro', 'pro', 'pro', 'pro', 'pro', 'pro', 'pro'],
    seatBots: [null, null, null, null, null, null, null, null]
  },

  // Modals & Flow State
  tradeModal: null,       // { companyId, mode, qty, stepDir }
  misclickModal: null,    // { companyId, qty, cost, pct, cashAfter }
  trumpModal: null,       // { cardUid, qty }
  optionModal: null,      // { optionId, mode, qty }
  intelModal: null,       // { targetName, targetIcon, cards }
  peekPlayerIdx: null,
  shareSheetOpen: false,
  analyticsOpen: false,
  analyticsTab: 'curve',  // 'curve' | 'stock'
  analyticsStockId: null,
  analyticsShowLeader: true,
  howToPlayOpen: false,
  openedRulesFromMenu: false,

  // M2 State
  matchMenuOpen: false,
  matchMenuConfirmRestart: false,
  matchMenuWasPaused: false,
  matchMenuStatus: '',
  recapOpen: false,
  recapSavedAt: null,
  pendingResumePhase: null,
  forfeitStage: null,     // null | 'confirm' | 'postmortem'
  revealRivalHands: false,
  discardSaveConfirm: false,
  importNotice: '',

  // M3 State
  hofOpen: false,
  hofTab: 'leaderboard',  // 'leaderboard' | 'records' | 'profile'
  hofBadgeCat: 'all',     // 'all' | 'wealth' | 'boardroom' | 'risk' | 'career'
  hofFilters: { difficulty: 'all', boardSize: 'all', rounds: 'all', wilds: 'all' },
  undoSnapshot: null,
  _turnActionDone: false,     // Casual-only 1-step Undo serialized state
  copyStatus: '',
  shareStatus: '',
  endgameRecordsBroken: [],

  // M4 & v5.6b State
  iosInstallOpen: false,
  installBannerDismissed: false,
  marginModalOpen: false,
  setupTab: 'floor',        // 'floor' | 'rules' | 'stocks'
  avatarPickerSeat: null,   // null | seat index (0..7)
  presetNameInput: '',
  presetNotice: '',
  profileNotice: '',
  coachStep: 0,             // 0..3 when active
  coachDismissed: false,
  setupGuideOpen: false,    // 4-step Setup Guided Tour modal
  setupGuideStep: 0,
  rulesTab: 'rules',        // 'rules' | 'glossary'
  resetConfirmStage: 0,     // 0 | 1 (double confirm Career Reset in HoF)
  wildLimitNotice: '',
  inviteStatus: '',
  campaignOpen: false,
  settingsOpen: false,
  bountiesOpen: false,
  scratchpadOpen: false,
  scratchpad: {},
  textSize: 'md',
  reducedMotion: false,
  wedgeMarkers: true,
  walkthroughStep: 0,
  stockFilterTab: 'small',
  wildDeckModalOpen: false,
  housePresetsModalOpen: false,
  houseCupOpen: false,
  comparePlayerIdx: null,
  masterySubTab: 'stocks',
  rankLockNotice: '',
  themeLockNotice: '',
  endgameProgression: null,
  endgameBossRead: '',
  endgameCupUpdate: null,
  raceRoundIdx: 0,
  raceProgress: 0,
  raceSpeed: 1,
  raceViewMode: 'line',
  raceScope: 'periods',
  experienceMode: 'complex', // 'simple' | 'complex'
  floorIntelOpen: false,
  personaModalOpen: false,
  auctionDraftLotId: null,
  auctionDraftBid: 0,
  rulesModalOpen: false,
  endgameTab: 'scorecard', // 'scorecard' | 'replay' | 'standings'
  chronicleCopyStatus: '',
  mulliganMode: false,
  racePlaying: false,
  raceTimer: null,
  raceRaf: null,
  _raceLastRoundSound: -1,
  incomingChallenge: null,
  challengeStatus: '',
  landscapeLocked: false,
  orientationNotice: '',

  // Showdown & Gazette
  showdown: null,
  showdownSkipToVeto: false,
  gazette: null,
  humanVetoResolver: null,

  iosTapticOverlay() {
    if (!Haptics.enabled || !Haptics.isIOS()) return '';
    return '<input type="checkbox" switch tabindex="-1" aria-hidden="true" class="ios-taptic-overlay" />';
  },

  getViewer() {
    if (!engine.state) return null;
    if (engine.getHumanCount() <= 1) return engine.state.players[0];
    return engine.getActivePlayer();
  },

  canUndoNow() {
    if (!engine.state || !this.undoSnapshot) return false;
    if (this.screen !== 'play' || this.phase !== 'trading') return false;
    if (engine.state.config.mode !== 'ai') return false;
    return engine.state.config.difficulty === 'casual';
  },

  buildSeatsFromSetup() {
    const s = this.setup;
    const out = [];
    const allowManualBots = StorageManager.isRankUnlocked(8);
    for (let i = 0; i < s.playerCount; i++) {
      const isAI = i === 0 ? false : !!s.seatTypes[i];
      const seatObj = {
        isAI,
        name: (s.names[i] || '').trim() || (i === 0 ? 'You' : `Player ${i + 1}`),
        avatar: s.avatars[i] || HUMAN_AVATARS[i % HUMAN_AVATARS.length],
        aiDifficulty: s.seatDiffs[i] || s.difficulty
      };
      if (isAI && allowManualBots && Array.isArray(s.seatBots) && typeof s.seatBots[i] === 'number') {
        seatObj.aiProfileIdx = s.seatBots[i];
      }
      out.push(seatObj);
    }
    return out;
  },

  startNewGame(overrideConfig = null) {
    if (!overrideConfig && DYNAMIC_PRESETS.includes(this.setup.preset)) {
      this.setup.selectedCompanies = generatePresetCompanies(this.setup.preset);
    }
    const maxSlots = StorageManager.getMaxWildSlots();
    const adaptiveSnap = StorageManager.loadAdaptiveProfile();
    const isSimple = this.experienceMode === 'simple';
    const cfg = overrideConfig ? { maxWildSlots: maxSlots, adaptiveSnapshot: adaptiveSnap, mandatesEnabled: !isSimple, ...overrideConfig } : {
      mode: this.setup.mode,
      scenarioId: this.setup.scenarioId,
      playerCount: this.setup.playerCount,
      difficulty: this.setup.difficulty,
      totalPeriods: this.setup.totalPeriods,
      turnsPerRound: this.setup.turnsPerRound || 3,
      startingCash: this.setup.startingCash,
      poolMode: this.setup.poolMode,
      activeCompanyIds: [...this.setup.selectedCompanies],
      wildPackEnabled: this.setup.wildPackEnabled,
      enabledWilds: [...this.setup.enabledWilds].slice(0, maxSlots),
      maxWildSlots: maxSlots,
      goldEnabled: !!this.setup.goldEnabled,
      niftyEnabled: !!this.setup.niftyEnabled,
      sectorSynergyEnabled: this.setup.sectorSynergyEnabled !== false,
      chairmanPowerEnabled: this.setup.chairmanPowerEnabled !== false,
      macroEnabled: !!this.setup.macroEnabled,
      marginEnabled: isSimple ? false : !!this.setup.marginEnabled,
      coachEnabled: !!this.setup.coachEnabled,
      flashNewsEnabled: isSimple ? false : !!this.setup.flashNewsEnabled,
      blindClosingBell: isSimple ? false : !!this.setup.blindClosingBell,
      regimesEnabled: isSimple ? false : !!this.setup.regimesEnabled,
      slippageEnabled: isSimple ? false : !!this.setup.slippageEnabled,
      contagionEnabled: isSimple ? false : !!this.setup.contagionEnabled,
      realTaxEnabled: isSimple ? false : !!this.setup.realTaxEnabled,
      auctionsEnabled: isSimple ? false : !!this.setup.auctionsEnabled,
      rumorsEnabled: isSimple ? false : !!this.setup.rumorsEnabled,
      maBuyoutsEnabled: isSimple ? false : !!this.setup.maBuyoutsEnabled,
      archetypeId: isSimple ? 'classic' : (this.setup.archetypeId || 'classic'),
      ascensionLevel: isSimple ? 0 : (Number(this.setup.ascensionLevel) || 0),
      mandatesEnabled: !isSimple,
      volatilityMult: isSimple ? 1.0 : (this.setup.volatilityMult || 1.0),
      bearTilt: !!this.setup.bearTilt,
      bullTilt: !!this.setup.bullTilt,
      endlessMode: isSimple ? false : !!this.setup.endlessMode,
      endlessTarget: 50000000,
      campaignStageId: null,
      houseCupMatch: null,
      adaptiveSnapshot: adaptiveSnap,
      names: [...this.setup.names],
      avatars: [...this.setup.avatars],
      seats: this.buildSeatsFromSetup(),
      isDaily: false,
      dailyDate: null,
      seedStr: null,
      botProfileIndices: null
    };
    if (cfg.activeCompanyIds.length !== 6 && cfg.activeCompanyIds.length !== 8) return;
    Playback.cancelAll();
    Playback.paused = false;
    AchievementEngine.resetSession();

    const res = engine.initGame(cfg);

    this.screen = 'play';
    this.phase = 'trading';
    this.dockTab = 'hand';
    this.tradeModal = null;
    this.misclickModal = null;
    this.trumpModal = null;
    this.optionModal = null;
    this.intelModal = null;
    this.marginModalOpen = false;
    this.avatarPickerSeat = null;
    this.scratchpad = {};
    this.scratchpadOpen = false;
    this.coachStep = 0;
    this.coachDismissed = !cfg.coachEnabled;
    this.peekPlayerIdx = null;
    this.shareSheetOpen = false;
    this.analyticsOpen = false;
    this.matchMenuOpen = false;
    this.matchMenuConfirmRestart = false;
    this.matchMenuStatus = '';
    this.recapOpen = false;
    this.hofOpen = false;
    this.forfeitStage = null;
    this.revealRivalHands = false;
    this.discardSaveConfirm = false;
    this.importNotice = '';
    this.undoSnapshot = null;
    this._turnActionDone = false;
    this.copyStatus = '';
    this.chronicleCopyStatus = '';
    this.mulliganMode = false;
    this.floorIntelOpen = false;
    this.personaModalOpen = false;
    this.rulesModalOpen = false;
    this.endgameTab = 'scorecard';
    this.endgameRecordsBroken = [];
    this.analyticsStockId = engine.state.activeCompanyIds[0];
    this.showdown = null;
    this.gazette = null;
    this.callout = {
      text: cfg.isDaily ? `📅 Daily Market (${formatDailyDateLabel(cfg.dailyDate)}) Open — ${res.msg}` : res.msg,
      tone: 'brass'
    };
    StorageManager.saveActive({ phase: 'trading' });
    SoundFX.playBell();
    Haptics.trade();
    if (engine.state.pendingAuction && !engine.state.pendingAuction.resolved) {
      this._initAuctionDraft();
      this.render();
    } else {
      this.runTurnLoop();
    }
  },

  startDailyMarket() {
    const cfg = getDailyMarketConfig(getLocalDateKey());
    const myName = (this.setup.names[0] || '').trim() || 'You';
    cfg.names[0] = myName;
    cfg.avatars[0] = this.setup.avatars[0] || '🎩';
    this.startNewGame(cfg);
  },

  handleDispatchEvents(events) {
    if (!Array.isArray(events) || events.length === 0) return;
    const s = engine.state;
    events.forEach(ev => {
      if (ev.type === 'CHAIRMAN_CHANGE') {
        Haptics.chairman();
        if (ev.prevChairIdx !== null && ev.prevChairIdx !== ev.newChairIdx) {
          const dethroned = s.players[ev.prevChairIdx];
          if (dethroned && dethroned.isAI) {
            QuipEngine.show(dethroned, 'lost_chairman');
          }
        }
      } else if (ev.type === 'CURRENCY_MINUS_HIT') {
        Haptics.error();
        const victim = s.players[ev.targetIdx];
        if (victim && victim.isAI) {
          QuipEngine.show(victim, 'currency_minus');
        }
      } else if (ev.type === 'HOSTILE_BLOCK_HIT') {
        Haptics.chairman();
        const victim = s.players[ev.victimIdx];
        if (victim && victim.isAI) {
          QuipEngine.show(victim, 'hostile_block');
        }
      } else if (ev.type === 'BANKRUPTCY') {
        Haptics.bankrupt();
        const ai = s.players.find(p => p.isAI);
        if (ai) QuipEngine.show(ai, 'bankruptcy');
      } else if (ev.type === 'DEBENTURE_CLAIMED') {
        Haptics.chairman();
      } else if (ev.type === 'MARGIN_CALL') {
        Haptics.bankrupt();
        const ai = s.players.find(p => p.isAI && p.idx !== ev.playerIdx);
        if (ai) QuipEngine.show(ai, 'margin_call');
      }
    });
    AchievementEngine.checkLive(s);
  },

  spawnFX(fx) {
    if (!fx) return;
    const durMs = Math.round(1250 * Playback.getMult());
    if (fx.companyId) {
      this.wedgeFlash = { companyId: fx.companyId, type: fx.type, badge: fx.badge, durMs };
      setTimeout(() => {
        if (this.wedgeFlash && this.wedgeFlash.companyId === fx.companyId && this.wedgeFlash.badge === fx.badge) {
          this.wedgeFlash = null;
          this.render();
        }
      }, durMs);
    }
    if (this.speed !== 4 && fx.fly) {
      const layer = document.getElementById('fx-layer');
      if (!layer) return;
      const el = document.createElement('div');
      const isBuy = fx.type === 'buy';
      el.className = 'fixed left-1/2 top-1/2 px-3 py-1.5 rounded-lg text-[11px] font-extrabold font-mono-num shadow-2xl border border-white/50 animate-fly-token';
      el.style.background = fx.color || '#194737';
      el.style.color = '#FFFDF8';
      el.style.setProperty('--fx-dur', `${Math.round(1000 * Playback.getMult())}ms`);
      el.style.setProperty('--tx0', isBuy ? '-70px' : '50px');
      el.style.setProperty('--ty0', isBuy ? '-115px' : '15px');
      el.style.setProperty('--tx1', isBuy ? '45px' : '-65px');
      el.style.setProperty('--ty1', isBuy ? '18px' : '-115px');
      el.textContent = fx.fly;
      layer.appendChild(el);
      setTimeout(() => el.remove(), Math.round(1050 * Playback.getMult()));
    }
  },

  async runTurnLoop() {
    const myToken = Playback.token;
    const active = engine.getActivePlayer();
    this._turnActionDone = false;

    // 🔒 Promoter Freeze check: skip this player's turn automatically
    if (active.frozenTurns > 0) {
      this.phase = 'trading';
      const fRes = engine.dispatch({ type: 'FROZEN_PASS', playerIdx: active.idx });
      this._turnActionDone = true;
      this.callout = { text: fRes.msg, tone: 'sell' };
      SoundFX.playGavel(); Haptics.error();
      this.render();
      if (!(await Playback.wait(1350, { token: myToken, stopForStep: true }))) return;
      this.advanceTurn();
      return;
    }

    if (!active.isAI) {
      const maxT = engine.getTurnsPerRound();
      if (engine.getHumanCount() > 1) {
        this.phase = 'privacy';
      } else {
        this.phase = 'trading';
        const extraTag = active.extraActions > 0 ? ` · ⚡ FLASH ORDER (${active.extraActions} move${active.extraActions > 1 ? 's' : ''} left!)` : '';
        this.callout = { text: `Your turn (Turn ${engine.state.turn}/${maxT})${extraTag} — Tap any wedge${engine.state.config.goldEnabled ? ' or Gold' : ''}, play a card, or Pass.`, tone: 'brass' };
      }
      this.render();
      return;
    }

    this.phase = 'trading';
    this.callout = { text: `${active.icon} ${active.name} (${active.aiTag}) is reading the board…`, tone: 'neutral' };
    this.render();
    if (!(await Playback.wait(700, { token: myToken }))) return;

    const action = AIController.chooseAction(engine, active);
    const res = engine.dispatch(action);
    this._turnActionDone = true;
    if (res.ok) {
      this.callout = { text: res.msg, tone: res.tone };
      if (action.type === 'BUY' || action.type === 'SELL') { SoundFX.playNoteRustle(); Haptics.tap(); }
      else if (action.type === 'PLAY_TRUMP' || action.type === 'EXERCISE_OPTION') { SoundFX.playChipClack(); Haptics.tap(); }
      else SoundFX.playCardFlick();
      this.spawnFX(res.fx);
      this.handleDispatchEvents(res.events);
    }
    this.render();
    if (!(await Playback.wait(1100, { token: myToken }))) return;
    if (!(await Playback.wait(1150, { token: myToken, trackProgress: true, stopForStep: true }))) return;

    this.advanceTurn();
  },

  _advanceTurnSync(silent = false) {
    this.tradeModal = null;
    this.misclickModal = null;
    this.trumpModal = null;
    this.optionModal = null;
    this.marginModalOpen = false;
    this._turnActionDone = false;
    const s = engine.state;
    const active = engine.getActivePlayer();
    if (active && active.extraActions > 0) {
      active.extraActions -= 1;
      return 'next';
    }
    const maxT = engine.getTurnsPerRound();
    s.turnIndex++;
    if (s.turnIndex >= s.turnOrder.length) {
      engine.recordTurnSnapshot(`P${s.period}·T${s.turn}`, false);
      s.turnIndex = 0;
      s.turn++;
      if (s.turn > maxT) {
        this.undoSnapshot = null;
        return 'showdown';
      }
      if (s.turn === maxT && s.config.flashNewsEnabled && !s.currentFlashNews) {
        const fn = engine.triggerFlashNews();
        if (fn && !silent) {
          this.callout = { text: `${fn.icon} BREAKING FLASH: ${fn.title} (${fn.delta > 0 ? '+' : ''}₹${fn.delta} at Showdown!)`, tone: fn.delta > 0 ? 'buy' : 'sell' };
          SoundFX.playBell(); Haptics.chairman();
        }
      }
    }
    return 'next';
  },

  advanceTurn() {
    const step = this._advanceTurnSync(false);
    if (step === 'showdown') {
      StorageManager.saveActive({ phase: 'showdown' });
      this.startShowdown();
      return;
    }
    StorageManager.saveActive({ phase: 'trading' });
    this.runTurnLoop();
  },

  dispatchHumanAction(action) {
    // Capture 1-step Undo snapshot on Casual mode before mutating
    if (engine.state.config.mode === 'ai' && engine.state.config.difficulty === 'casual') {
      this.undoSnapshot = engine.serialize();
    } else {
      this.undoSnapshot = null;
    }

    const res = engine.dispatch(action);
    if (!res.ok) {
      this.undoSnapshot = null;
      return;
    }
    this.callout = { text: res.msg, tone: res.tone };
    if (action.type === 'BUY' || action.type === 'SELL') { SoundFX.playNoteRustle(); Haptics.trade(); }
    else if (action.type === 'PLAY_TRUMP' || action.type === 'EXERCISE_OPTION') { SoundFX.playChipClack(); Haptics.trade(); }
    else { SoundFX.playCardFlick(); Haptics.tap(); }
    this.spawnFX(res.fx);
    this.handleDispatchEvents(res.events);

    if (res.intelReveal) {
      this.intelModal = res.intelReveal;
      this.trumpModal = null;
      this.render();
      return;
    }
    this.advanceTurn();
  },

  performCasualUndo() {
    if (!this.canUndoNow()) return;
    Playback.cancelAll();
    Playback.paused = false;
    engine.hydrate(this.undoSnapshot);
    this.undoSnapshot = null;
    this._turnActionDone = false;
    this.tradeModal = null;
    this.misclickModal = null;
    this.trumpModal = null;
    this.optionModal = null;
    this.intelModal = null;
    this.marginModalOpen = false;
    this.callout = { text: `↩ Undone! Back to your Turn ${engine.state.turn}/${engine.getTurnsPerRound()} (Casual Undo).`, tone: 'brass' };
    StorageManager.saveActive({ phase: 'trading' });
    SoundFX.playCardFlick();
    Haptics.tap();
    this.runTurnLoop();
  },

  closeIntelAndAdvance() {
    this.intelModal = null;
    this.advanceTurn();
  },

  claimDebenture(claimId) {
    const viewer = this.getViewer();
    const res = engine.dispatch({ type: 'CLAIM_DEBENTURE', playerIdx: viewer.idx, claimId });
    if (res.ok) {
      SoundFX.playChipClack();
      this.handleDispatchEvents(res.events);
      this.callout = { text: res.msg, tone: 'brass' };
      this.render();
    }
  },

  // --- SHOWDOWN PLAYBACK ---
  _captureShowdownHolders(cid, isGold) {
    const s = engine.state;
    if (!s || !s.companies?.[cid]) return [];
    const comp = s.companies[cid];
    const proxySet = new Set((!isGold && s.proxyVotes && s.proxyVotes[cid]) ? s.proxyVotes[cid] : []);
    return s.players.map(p => {
      const shares = p.positions?.[cid]?.shares || 0;
      const role = isGold ? null : engine.getPlayerRole(p.idx, cid);
      const isProxy = proxySet.has(p.idx);
      const hasStopLoss = !isGold && (p.vault?.stopLosses || []).some(sl => sl.companyId === cid);
      const shorts = !isGold ? (p.vault?.shorts || []).filter(sh => sh.companyId === cid).map(sh => ({ qty: sh.qty, shortPrice: sh.shortPrice })) : [];
      const shortQty = shorts.reduce((sum, sh) => sum + sh.qty, 0);
      return { idx: p.idx, name: p.name, icon: p.icon, shares, role, isProxy, hasStopLoss, shorts, shortQty, openPrice: comp.openPrice };
    }).filter(h => h.shares > 0 || h.shortQty > 0 || h.isProxy);
  },

  _getCardEffectiveDelta(card, vetoedMap) {
    const v = vetoedMap && vetoedMap[card.uid];
    if (!v) return card.delta;
    if (v.halved) return v.newDelta;
    return 0;
  },

  _buildShowdownVetoQueue(cid, cards) {
    const s = engine.state;
    const comp = s.companies[cid];
    const queue = [];
    const added = new Set();
    const goldenHolders = new Set((s.goldenShares && s.goldenShares[cid]) ? s.goldenShares[cid] : []);
    const effRoleOf = (pIdx) => {
      const base = engine.getPlayerRole(pIdx, cid);
      if (!goldenHolders.has(pIdx)) return base;
      if (base === 'chairman' || base === 'director') return 'chairman';
      if (base === 'vp') return 'director';
      return 'vp';
    };
    if (comp.chairmanIdx !== null) {
      queue.push({ playerIdx: comp.chairmanIdx, role: 'chairman' });
      added.add(comp.chairmanIdx);
    }
    s.players.forEach(p => {
      if (added.has(p.idx)) return;
      if (effRoleOf(p.idx) === 'chairman') {
        queue.push({ playerIdx: p.idx, role: 'chairman' });
        added.add(p.idx);
      }
    });
    s.players.forEach(p => {
      if (added.has(p.idx)) return;
      if (effRoleOf(p.idx) === 'director' && cards.some(card => card.playerIdx === p.idx)) {
        queue.push({ playerIdx: p.idx, role: 'director' });
        added.add(p.idx);
      }
    });
    s.players.forEach(p => {
      if (added.has(p.idx)) return;
      if (effRoleOf(p.idx) === 'vp' && cards.some(card => card.playerIdx === p.idx)) {
        queue.push({ playerIdx: p.idx, role: 'vp' });
        added.add(p.idx);
      }
    });
    // Proxy Votes (can cancel any card)
    ((s.proxyVotes && s.proxyVotes[cid]) || []).forEach(pIdx => {
      if (!added.has(pIdx)) {
        queue.push({ playerIdx: pIdx, role: 'proxy' });
        added.add(pIdx);
      }
    });
    return queue;
  },

  startShowdown() {
    Playback.cancelAll();
    this.undoSnapshot = null;
    this.showdownSkipToVeto = false;
    const s = engine.state;
    s.activeCompanyIds.forEach(cid => {
      const ch = s.companies[cid].chairmanIdx;
      if (ch !== null) s.stats.chairmanships[ch]++;
    });

    if (s.period === 1 && s.config.coachEnabled && !this.coachDismissed) {
      this.coachStep = 3;
    }
    this.phase = 'showdown';
    this.showdown = {
      compIdx: 0,
      revealedCount: 0,
      cards: [],
      vetoedMap: {},
      vetoBanner: '',
      activeHumanVeto: null,
      stage: 'intro',
      results: []
    };
    SoundFX.playBell();
    Haptics.tap();
    this.runShowdownLoop();
  },

  skipToMyVeto() {
    if (this.phase !== 'showdown' || !this.showdown) return;
    if (this.showdown.activeHumanVeto) return; // Already paused at your veto!
    this.showdownSkipToVeto = true;
    Playback.paused = false;
    Playback.waitingForStep = false;
    Playback.skipCurrent = true;
    SoundFX.playCardFlick();
    Haptics.tap();
  },

  async runShowdownLoop() {
    const myToken = Playback.token;
    const sd = this.showdown;
    const s = engine.state;
    const cids = s.activeCompanyIds;

    for (let idx = 0; idx < cids.length; idx++) {
      if (myToken !== Playback.token) return;
      const cid = cids[idx];
      const comp = s.companies[cid];

      const cards = [];
      s.players.forEach(p => {
        p.hand.forEach(card => {
          if (card.type === 'price' && card.companyId === cid) {
            const effDelta = card.isDecoy ? 0 : card.delta;
            cards.push({ ...card, delta: effDelta, rawDelta: card.delta, playerIdx: p.idx, playerName: p.name, icon: p.icon });
          }
        });
      });

      sd.compIdx = idx;
      sd.cards = cards;
      sd.revealedCount = 0;
      sd.vetoedMap = {};
      sd.vetoBanner = '';
      sd.activeHumanVeto = null;
      sd.holderSnap = this._captureShowdownHolders(cid, false);
      sd.stage = 'intro';

      if (!this.showdownSkipToVeto) {
        this.render();
        if (!(await Playback.wait(1100, { token: myToken, stopForStep: true }))) return;
      }

      if (comp.suspended) {
        const res = engine.dispatch({ type: 'SETTLE_COMPANY', companyId: cid, netDelta: 0 });
        sd.results.push(res.result);
        sd.stage = 'settled';
        if (!this.showdownSkipToVeto) {
          this.render();
          if (!(await Playback.wait(1300, { token: myToken, stopForStep: true }))) return;
        }
        continue;
      }

      sd.stage = 'flipping';
      if (this.showdownSkipToVeto) {
        sd.revealedCount = cards.length;
      } else {
        for (let k = 1; k <= cards.length; k++) {
          if (myToken !== Playback.token) return;
          if (this.showdownSkipToVeto) {
            sd.revealedCount = cards.length;
            break;
          }
          sd.revealedCount = k;
          SoundFX.playCardFlick();
          Haptics.tap();
          this.render();
          if (!(await Playback.wait(1250, { token: myToken, stopForStep: true }))) return;
        }
      }

      // 3-Tier Boardroom Veto Queue (Chairman -> Directors -> VP Half-Shield -> Proxy)
      const vetoQueue = this._buildShowdownVetoQueue(cid, cards);

      if (vetoQueue.length > 0 && cards.length > 0) {
        sd.stage = 'veto';
        for (const v of vetoQueue) {
          if (myToken !== Playback.token) return;
          const player = s.players[v.playerIdx];
          const isAnyCard = v.role === 'chairman' || v.role === 'proxy';
          const isVp = v.role === 'vp';
          const eligible = cards.filter(card => !sd.vetoedMap[card.uid] && (isAnyCard || card.playerIdx === player.idx) && (!isVp || getVpHalvedDelta(card.delta) !== card.delta));
          if (eligible.length === 0) continue;

          if (player.isAI) {
            const owned = player.positions[cid].shares;
            const aiDiff = player.aiDifficulty || s.config.difficulty || 'pro';
            const topRival = s.players
              .filter(pl => pl.idx !== player.idx)
              .sort((a, b) => engine.getPlayerNetWorth(b) - engine.getPlayerNetWorth(a))[0];
            const rivalOwned = topRival ? (topRival.positions[cid]?.shares || 0) : 0;
            const humanLeader = (s.config.ascensionLevel || 0) >= 8 && v.role === 'chairman' && s.players[0] && !s.players[0].isAI && engine.getPlayerRank(0) === 1;
            const humanOwned = humanLeader ? (s.players[0].positions[cid]?.shares || 0) : 0;
            const vetoScore = (card) => {
              const deltaGain = isVp ? (getVpHalvedDelta(card.delta) - card.delta) : (-card.delta);
              const ownImpact = owned * deltaGain;
              if (humanLeader && humanOwned > 0 && card.delta > 0) {
                return ownImpact + humanOwned * card.delta * 1.1;
              }
              if (aiDiff === 'dalalgod' && v.role === 'chairman' && topRival) {
                const rivalImpact = rivalOwned * deltaGain;
                return ownImpact - rivalImpact * 0.85;
              }
              return ownImpact;
            };
            const best = eligible
              .filter(card => vetoScore(card) > 0)
              .sort((a, b) => vetoScore(b) - vetoScore(a))[0];

            if (best) {
              if (isVp) {
                const newDelta = getVpHalvedDelta(best.delta);
                sd.vetoedMap[best.uid] = { byName: player.name, role: 'vp', halved: true, origDelta: best.delta, newDelta };
                sd.vetoBanner = `🛡️ ${player.icon} ${player.name} (VP) HALF-SHIELDED ${best.playerName}’s ₹${best.delta} → ${newDelta >= 0 ? '+' : ''}₹${newDelta}!`;
              } else {
                sd.vetoedMap[best.uid] = { byName: player.name, role: v.role, halved: false };
                sd.vetoBanner = `⚖️ ${player.icon} ${player.name} (${v.role.toUpperCase()}) VETOED ${best.playerName}’s ${best.delta > 0 ? '+' : ''}₹${best.delta} card!`;
              }
              s.stats.vetoesUsed[player.idx]++;
              if (!this.showdownSkipToVeto) {
                SoundFX.playGavel();
                Haptics.veto();
                QuipEngine.show(player, 'veto');
                this.render();
                if (!(await Playback.wait(1700, { token: myToken, stopForStep: true }))) return;
              }
            }
          } else {
            // Reached a human veto! Stop fast-forwarding & reveal full boardroom prompt cleanly
            this.showdownSkipToVeto = false;
            sd.revealedCount = cards.length;
            sd.activeHumanVeto = v;
            sd.vetoBanner = isVp
              ? `🛡️ Your VP Half-Shield — Tap 1 of YOUR OWN cards to cut its impact in HALF (50% trim), or keep all.`
              : `⚖️ Your ${v.role.toUpperCase()} Veto — Tap ${isAnyCard ? 'ANY card' : '1 of YOUR OWN cards'} to cancel it, or keep all.`;
            Haptics.chairman();
            this.render();
            const chosenUid = await new Promise(res => { this.humanVetoResolver = res; });
            this.humanVetoResolver = null;
            if (myToken !== Playback.token) return;

            sd.activeHumanVeto = null;
            if (chosenUid) {
              const targetCard = cards.find(x => x.uid === chosenUid);
              if (targetCard) {
                if (isVp) {
                  const newDelta = getVpHalvedDelta(targetCard.delta);
                  sd.vetoedMap[chosenUid] = { byName: player.name, role: 'vp', halved: true, origDelta: targetCard.delta, newDelta };
                  sd.vetoBanner = `🛡️ You (VP) HALF-SHIELDED ₹${targetCard.delta} → ${newDelta >= 0 ? '+' : ''}₹${newDelta}!`;
                } else {
                  sd.vetoedMap[chosenUid] = { byName: player.name, role: v.role, halved: false };
                  sd.vetoBanner = `⚖️ You (${v.role.toUpperCase()}) VETOED ${targetCard.playerName}’s ${targetCard.delta > 0 ? '+' : ''}₹${targetCard.delta} card!`;
                }
                s.stats.vetoesUsed[player.idx]++;
                if (player.idx === 0 && s.matchMetrics) {
                  s.matchMetrics.vetoExecuted = true;
                  s.matchMetrics.humanVetoesCount = (s.matchMetrics.humanVetoesCount || 0) + 1;
                  AchievementEngine.checkLive(s);
                }
                SoundFX.playGavel();
                Haptics.veto();
                this.render();
                if (!(await Playback.wait(1100, { token: myToken }))) return;
              }
            } else {
              sd.vetoBanner = '';
            }
          }
        }
      }

      const netDelta = cards.reduce((sum, card) => sum + this._getCardEffectiveDelta(card, sd.vetoedMap), 0);
      const settleRes = engine.dispatch({ type: 'SETTLE_COMPANY', companyId: cid, netDelta });

      if (settleRes.debentureClaimsCreated) {
        settleRes.debentureClaimsCreated.forEach(item => {
          if (s.players[item.playerIdx].isAI) {
            engine.dispatch({ type: 'CLAIM_DEBENTURE', playerIdx: item.playerIdx, claimId: item.claim.id });
          }
        });
      }

      this.handleDispatchEvents(settleRes.events);
      sd.results.push(settleRes.result);
      sd.stage = 'settled';
      if (!this.showdownSkipToVeto) {
        if (settleRes.result.insolvent) { SoundFX.playBell(); Haptics.bankrupt(); }
        else SoundFX.playPegSlide();
        this.render();
        if (!(await Playback.wait(1500, { token: myToken, stopForStep: true }))) return;
      }
    }

    // Final Showdown Step: Gold Bullion (±15%–25% Safe-Haven)
    if (myToken === Playback.token && s.config.goldEnabled && s.companies.GOLD) {
      const gCards = [];
      s.players.forEach(p => {
        p.hand.forEach(card => {
          if (card.type === 'gold') {
            gCards.push({ ...card, playerIdx: p.idx, playerName: p.name, icon: p.icon });
          }
        });
      });
      sd.compIdx = cids.length;
      sd.isGoldStep = true;
      sd.cards = gCards;
      sd.revealedCount = 0;
      sd.vetoedMap = {};
      sd.vetoBanner = '';
      sd.activeHumanVeto = null;
      sd.holderSnap = this._captureShowdownHolders('GOLD', true);
      sd.stage = 'intro';

      if (!this.showdownSkipToVeto) {
        this.render();
        if (!(await Playback.wait(1000, { token: myToken, stopForStep: true }))) return;
      }

      sd.stage = 'flipping';
      if (this.showdownSkipToVeto) {
        sd.revealedCount = gCards.length;
      } else {
        for (let k = 1; k <= gCards.length; k++) {
          if (myToken !== Playback.token) return;
          if (this.showdownSkipToVeto) {
            sd.revealedCount = gCards.length;
            break;
          }
          sd.revealedCount = k;
          SoundFX.playCardFlick();
          Haptics.tap();
          this.render();
          if (!(await Playback.wait(1150, { token: myToken, stopForStep: true }))) return;
        }
      }

      const netPct = gCards.reduce((sum, c) => sum + c.pct, 0);
      const gRes = engine.dispatch({ type: 'SETTLE_GOLD', netPct });
      sd.results.push(gRes.result);
      sd.stage = 'settled';
      if (!this.showdownSkipToVeto) {
        SoundFX.playPegSlide();
        this.render();
        if (!(await Playback.wait(1400, { token: myToken, stopForStep: true }))) return;
      }
      sd.isGoldStep = false;
    }

    this.showdownSkipToVeto = false;
    if (myToken === Playback.token) this.finishShowdown();
  },

  submitShowdownVeto(cardUid = null) {
    if (this.humanVetoResolver) this.humanVetoResolver(cardUid);
  },

  instantSettleShowdown() {
    Playback.cancelAll();
    this.showdownSkipToVeto = false;
    if (this.humanVetoResolver) { this.humanVetoResolver(null); this.humanVetoResolver = null; }
    const sd = this.showdown;
    const s = engine.state;
    s.activeCompanyIds.forEach(cid => {
      if (!sd.results.some(r => r.id === cid)) {
        const comp = s.companies[cid];
        if (comp.suspended) {
          sd.results.push(engine.dispatch({ type: 'SETTLE_COMPANY', companyId: cid, netDelta: 0 }).result);
        } else {
          const cards = [];
          s.players.forEach(p => p.hand.forEach(c => { if (c.type === 'price' && c.companyId === cid) cards.push({ ...c, delta: c.isDecoy ? 0 : c.delta, playerIdx: p.idx }); }));
          const vMap = {};
          const vq = this._buildShowdownVetoQueue(cid, cards);
          vq.forEach(v => {
            const isAny = v.role === 'chairman' || v.role === 'proxy';
            const isVp = v.role === 'vp';
            const best = cards
              .filter(x => !vMap[x.uid] && (isAny || x.playerIdx === v.playerIdx) && x.delta < 0)
              .sort((a, b) => a.delta - b.delta)[0];
            if (best) {
              vMap[best.uid] = isVp
                ? { role: 'vp', halved: true, origDelta: best.delta, newDelta: getVpHalvedDelta(best.delta) }
                : { role: v.role, halved: false };
            }
          });
          const netDelta = cards.reduce((sum, x) => sum + this._getCardEffectiveDelta(x, vMap), 0);
          const res = engine.dispatch({ type: 'SETTLE_COMPANY', companyId: cid, netDelta });
          if (res.debentureClaimsCreated) {
            res.debentureClaimsCreated.forEach(item => {
              if (s.players[item.playerIdx].isAI) engine.dispatch({ type: 'CLAIM_DEBENTURE', playerIdx: item.playerIdx, claimId: item.claim.id });
            });
          }
          this.handleDispatchEvents(res.events);
          sd.results.push(res.result);
        }
      }
    });
    if (s.config.goldEnabled && s.companies.GOLD && !sd.results.some(r => r.id === 'GOLD')) {
      let netPct = 0;
      s.players.forEach(p => p.hand.forEach(c => { if (c.type === 'gold') netPct += c.pct; }));
      sd.results.push(engine.dispatch({ type: 'SETTLE_GOLD', netPct }).result);
    }
    this.finishShowdown();
  },

  finishShowdown() {
    engine.dispatch({ type: 'SETTLE_POST_ROUND', stockResults: this.showdown.results });
    if (engine.state.config.niftyEnabled && engine.state.companies.NIFTY && !this.showdown.results.some(r => r.id === 'NIFTY')) {
      const nRes = engine.dispatch({ type: 'SETTLE_NIFTY', stockResults: this.showdown.results });
      if (nRes && nRes.ok && nRes.result) this.showdown.results.push(nRes.result);
    }
    if (engine.state.config.marginEnabled) {
      const mRes = engine.dispatch({ type: 'SETTLE_MARGIN_ROUND' });
      if (mRes && mRes.events) this.handleDispatchEvents(mRes.events);
    }
    engine.recordRoundSnapshot(this.showdown.results);
    engine.recordTurnSnapshot(`P${engine.state.period} End`, true);
    AchievementEngine.checkLive(engine.state);

    // Big-round AI brag quip if an AI had a massive gain
    const s = engine.state;
    const bestGainer = [...s.players]
      .filter(p => p.isAI)
      .map(p => ({ p, gain: engine.getPlayerNetWorth(p) - p.prevNetWorth }))
      .sort((a, b) => b.gain - a.gain)[0];
    if (bestGainer && bestGainer.gain >= 250000) {
      QuipEngine.show(bestGainer.p, 'big_round');
    }

    this.gazette = this.showdown.results;
    this.phase = 'gazette';
    StorageManager.saveActive({ phase: 'gazette' });
    SoundFX.playBell();
    this.render();
  },

  nextAfterGazette(forceEnd = false) {
    const s = engine.state;
    const h0 = s.players[0];
    const h0Nw = h0 ? engine.getPlayerNetWorth(h0) : 0;
    const endlessDone = !!s.config.endlessMode && (forceEnd || h0Nw >= (s.config.endlessTarget || 50000000) || h0Nw <= 0);
    const normalDone = !s.config.endlessMode && s.period >= s.config.totalPeriods;
    if (normalDone || endlessDone) {
      engine.evaluateSecretMandate();
      const ranked = [...s.players].sort((a, b) => engine.getPlayerNetWorth(b) - engine.getPlayerNetWorth(a));
      const human = s.players[0];
      const rank = ranked.findIndex(p => p.idx === human.idx) + 1;
      const won = rank === 1;
      const nw = engine.getPlayerNetWorth(human);
      const roiPct = ((nw - human.startingCash) / human.startingCash) * 100;

      const beatingRivals = ranked
        .slice(0, rank - 1)
        .filter(p => p.isAI)
        .map(p => p.name);
      const beatenRivals = ranked
        .slice(rank)
        .filter(p => p.isAI)
        .map(p => p.name);

      if (s.config.mode === 'passplay' || s.config.mode === 'hybrid') {
        ranked.forEach((pl, idx) => {
          if (pl.isAI) return;
          const pNw = engine.getPlayerNetWorth(pl);
          const pRoi = ((pNw - pl.startingCash) / pl.startingCash) * 100;
          StorageManager.addHallOfFameEntry({
            playerName: pl.name,
            netWorth: Math.round(pNw),
            roiPct: Number(pRoi.toFixed(1)),
            rank: idx + 1,
            playerCount: s.players.length,
            difficulty: s.config.mode === 'hybrid' ? 'hybrid' : 'passplay',
            boardSize: s.activeCompanyIds.length,
            rounds: s.config.totalPeriods,
            wilds: !!s.config.wildPackEnabled,
            isDaily: false,
            dailyDate: null,
            won: idx === 0
          });
        });
        const topNw = engine.getPlayerNetWorth(ranked[0]);
        const topRoi = ((topNw - ranked[0].startingCash) / ranked[0].startingCash) * 100;
        this.endgameRecordsBroken = StorageManager.updateRecordsFromMatch(s, topNw, topRoi, true);
      } else {
        StorageManager.recordMatchOutcome({
          outcome: won ? 'win' : 'loss',
          netWorth: nw,
          stockPnLMap: engine.getPlayerStockPnLMap(human),
          beatingRivals,
          beatenRivals
        });

        StorageManager.addHallOfFameEntry({
          playerName: human.name,
          netWorth: Math.round(nw),
          roiPct: Number(roiPct.toFixed(1)),
          rank,
          playerCount: s.players.length,
          difficulty: s.config.difficulty,
          boardSize: s.activeCompanyIds.length,
          rounds: s.config.totalPeriods,
          wilds: !!s.config.wildPackEnabled,
          isDaily: !!s.config.isDaily,
          dailyDate: s.config.dailyDate || null,
          won
        });

        this.endgameRecordsBroken = StorageManager.updateRecordsFromMatch(s, nw, roiPct, won);

        if (s.config.isDaily && s.config.dailyDate) {
          StorageManager.recordDailyResult(s.config.dailyDate, { netWorth: nw, roiPct, rank, won });
        }

        AchievementEngine.checkEndgame(s, won);
      }

      const awardsList = engine.computeMatchAwards();
      const humanAwards = awardsList.filter(a => a.playerName === human.name).length;
      const endlessVictory = !!s.config.endlessMode && nw >= (s.config.endlessTarget || 50000000);
      this.endgameProgression = StorageManager.awardMatchProgression(s, {
        won: endlessVictory || won,
        rank,
        roiPct,
        nw,
        awardsCount: humanAwards
      });

      StorageManager.recordMasteryFromMatch(s);
      if (s.config.mode === 'ai') {
        StorageManager.updateAdaptiveProfileFromMatch(s);
        const dossier = StorageManager.getOperatorDossierSummary();
        if (s.config.difficulty === 'dalalgod') {
          this.endgameBossRead = `👁️ Dalal God adapted live to your ${dossier.shortRead} — inspect Operator’s Dossier in HoF.`;
        } else if (s.config.difficulty === 'syndicate') {
          this.endgameBossRead = `🦈 Syndicate countered your historical ${dossier.shortRead} — inspect Operator’s Dossier in HoF.`;
        } else {
          this.endgameBossRead = '';
        }
      } else {
        this.endgameBossRead = '';
      }

      if (s.config.houseCupMatch) {
        this.endgameCupUpdate = StorageManager.recordHouseCupMatch(ranked);
      } else {
        this.endgameCupUpdate = null;
      }
      this.comparePlayerIdx = null;
      AchievementEngine.checkEndgame(s, endlessVictory || won);

      StorageManager.clearActive();
      this.copyStatus = '';
      this.shareStatus = '';
      this.stopRaceAnimation();
      this.raceRoundIdx = Math.max(0, (s.players[0]?.roundHistory?.length || 1) - 1);
      this.endgameTab = 'scorecard';
      this.raceViewMode = 'line';
      this.raceScope = 'periods';
      this.raceProgress = this.raceRoundIdx;
      this._raceLastRoundSound = this.raceRoundIdx;
      this.chronicleCopyStatus = '';
      this.challengeStatus = '';
      this.screen = 'endgame';
      SoundFX.playBell();
      Haptics.chairman();
      this.render();
    } else {
      const res = engine.dispatch({ type: 'DEAL_ROUND', period: s.period + 1 });
      this.undoSnapshot = null;
      this._turnActionDone = false;
      this.callout = { text: res.msg, tone: 'brass' };
      StorageManager.saveActive({ phase: 'trading' });
      SoundFX.playBell();
      if (engine.state.pendingAuction && !engine.state.pendingAuction.resolved) {
        this._initAuctionDraft();
        this.render();
      } else {
        this.runTurnLoop();
      }
    }
  },

  // ======================================================================
  // RENDERING METHODS
  // ======================================================================
  renderSpeedPills() {
    return `
      <div class="flex items-center bg-black/30 rounded-lg p-0.5 border border-white/10">
        ${[0.5, 1, 2, 4].map(sp => `
          <button onclick="UI.setSpeed(${sp})" class="px-1.5 py-0.5 rounded text-[9.5px] font-extrabold font-mono-num transition-all ${this.speed === sp ? 'bg-[#C59B43] text-[#1C1917] shadow' : 'text-white/70 hover:text-white'}">
            ${SPEED_CONFIG[sp].label}
          </button>
        `).join('')}
      </div>
    `;
  },

  render() {
    const shell = document.getElementById('app-shell');
    if (shell) {
      shell.classList.toggle('is-play-screen', this.screen === 'play');
      shell.classList.toggle('is-setup-screen', this.screen === 'setup');
      shell.classList.toggle('is-endgame-screen', this.screen === 'endgame');
      shell.classList.toggle('is-showdown', this.screen === 'play' && this.phase === 'showdown' && !this.recapOpen && !this.forfeitStage);
    }
    if (this.screen === 'play') WakeLockManager.acquire();
    else WakeLockManager.release();
    const root = document.getElementById('app-root');
    const modalRoot = document.getElementById('modal-root');

    if (this.screen === 'setup') {
      root.innerHTML = this.renderSetupScreen();
      let setupModals = '';
      if (this.howToPlayOpen) setupModals += this.renderHowToPlayModal();
      if (this.hofOpen) setupModals += this.renderHallOfFameModal();
      if (this.iosInstallOpen) setupModals += this.renderIOSInstallModal();
      if (this.avatarPickerSeat !== null) setupModals += this.renderAvatarPickerModal();
      if (this.recapOpen && engine.state) setupModals += this.renderRecapModal();
      if (this.setupGuideOpen) setupModals += this.renderSetupGuideModal();
      if (this.campaignOpen) setupModals += this.renderCampaignModal();
      if (this.settingsOpen) setupModals += this.renderSettingsDrawerModal();
      if (this.bountiesOpen) setupModals += this.renderBountiesModal();
      if (this.wildDeckModalOpen) setupModals += this.renderWildDeckModal();
      if (this.housePresetsModalOpen) setupModals += this.renderHousePresetsModal();
      if (this.houseCupOpen) setupModals += this.renderHouseCupModal();
      if (this.personaModalOpen) setupModals += this.renderPersonaAscensionModal();
      if (this.rulesModalOpen) setupModals += this.renderRulesCustomizerModal();
      if (this.incomingChallenge) setupModals += this.renderIncomingChallengeModal();
      modalRoot.innerHTML = setupModals;
      return;
    }

    if (this.screen === 'endgame') {
      root.innerHTML = this.renderEndgameScreen();
      let endModals = '';
      if (this.shareSheetOpen) endModals += this.renderShareSheetModal();
      if (this.analyticsOpen) endModals += this.renderAnalyticsModal();
      if (this.hofOpen) endModals += this.renderHallOfFameModal();
      if (this.comparePlayerIdx !== null) endModals += this.renderRivalCompareModal();
      if (this.houseCupOpen) endModals += this.renderHouseCupModal();
      modalRoot.innerHTML = endModals;
      return;
    }

    const s = engine.state;
    const viewer = this.getViewer();
    const active = engine.getActivePlayer();
    const isMyTurn = !active.isAI && active.idx === viewer.idx && this.phase === 'trading';
    const n = s.players.length;
    const gridCols = n <= 2 ? 'grid-cols-2' : n === 3 ? 'grid-cols-3' : 'grid-cols-4';
    const showUndo = this.canUndoNow();

    root.innerHTML = `
      ${PWAManager.updateReady ? `
        <button onclick="PWAManager.applyUpdate()" class="w-full py-1.5 px-3 bg-emerald-600 text-white text-[10.5px] font-extrabold text-center">
          ✨ New Dalal Street update ready — Tap to refresh
        </button>
      ` : ''}

      <!-- Walnut Top HUD -->
      <header class="play-header walnut-bar sticky top-0 z-30 px-2.5 pt-1.5 pb-1.5 space-y-1.5">
        <div class="play-header-grp-a flex items-center justify-between gap-1">
          <div class="flex items-center gap-1 min-w-0">
            <span class="px-2 py-0.5 rounded bg-[#C59B43]/20 border border-[#C59B43]/50 text-[#E2C070] text-[10px] font-bold font-mono-num shrink-0">
              P${s.period}/${s.config.totalPeriods} · T${Math.min(s.turn, engine.getTurnsPerRound())}/${engine.getTurnsPerRound()}
            </span>
            ${s.config.isDaily ? `<span class="px-1.5 py-0.5 rounded bg-amber-400/20 border border-amber-300/50 text-amber-200 text-[8.5px] font-extrabold uppercase shrink-0">📅 Daily</span>` :
              (s.config.scenarioId && s.config.scenarioId !== 'classic' && SCENARIO_PRESETS[s.config.scenarioId]) ? `<span class="px-1.5 py-0.5 rounded bg-amber-400/20 border border-amber-300/50 text-amber-200 text-[8.5px] font-extrabold shrink-0">${SCENARIO_PRESETS[s.config.scenarioId].icon} ${SCENARIO_PRESETS[s.config.scenarioId].short}</span>` : ''}
          </div>
          <div class="flex items-center gap-1">
            ${s.config.marginEnabled ? `
              <button onclick="UI.openMarginModal()" class="px-1.5 py-1 rounded text-[10px] font-extrabold shadow flex items-center gap-0.5 ${viewer.loan > 0 ? 'bg-rose-600 text-white' : 'bg-amber-500 text-[#1C1917]'}" title="Margin Loan / Overdraft">
                🏦${viewer.loan > 0 ? ` ${formatINR(viewer.loan, true)}` : ''}
              </button>
            ` : ''}
            <button onclick="UI.openAnalytics()" class="px-2 py-1 rounded bg-emerald-600 text-white text-[10px] font-extrabold shadow flex items-center gap-0.5">
              📈 ROI
            </button>
            <button onclick="UI.openShareSheet()" class="px-2 py-1 rounded bg-[#F7F2E7] text-[#1C1917] text-[10px] font-extrabold shadow">
              📋 Sheet
            </button>
            <button onclick="UI.openScratchpad()" class="w-6 h-6 rounded bg-white/10 text-[11px] flex items-center justify-center" title="Private Deduction Scratchpad">
              🗒️
            </button>
            <button onclick="UI.toggleAudio()" class="w-6 h-6 rounded bg-white/10 text-[11px] flex items-center justify-center" title="Sound">
              ${SoundFX.enabled ? '🔊' : '🔇'}
            </button>
            <button onclick="UI.toggleHaptics()" class="w-6 h-6 rounded bg-white/10 text-[11px] flex items-center justify-center" title="Haptics">
              ${Haptics.enabled ? '📳' : '📴'}
            </button>
            <button onclick="UI.openMatchMenu()" class="w-7 h-6 rounded bg-white/15 hover:bg-white/25 text-[13px] font-bold text-[#E2C070] flex items-center justify-center border border-[#C59B43]/40" title="Match Menu">☰</button>
          </div>
        </div>

        <div class="play-header-grp-b flex items-center justify-between gap-1.5">
          ${this.renderSpeedPills()}
          <div class="flex items-center gap-1">
            <button onclick="Playback.togglePause()" class="px-2 py-0.5 rounded-lg text-[10px] font-extrabold border ${Playback.paused ? 'bg-amber-400 text-[#1C1917] border-amber-200' : 'bg-white/10 text-white border-white/15'}">
              ${Playback.paused ? '▶ Play' : '⏸ Pause'}
            </button>
            <button onclick="Playback.toggleStepMode()" class="px-2 py-0.5 rounded-lg text-[10px] font-extrabold border ${Playback.stepMode ? 'bg-emerald-500 text-[#1C1917] border-emerald-200' : 'bg-white/10 text-white/85 border-white/15'}">
              ✋ Step
            </button>
            ${active.isAI && this.phase === 'trading' ? `
              <button onclick="Playback.triggerNext()" class="px-2 py-0.5 rounded-lg text-[10px] font-extrabold ${Playback.waitingForStep ? 'bg-[#E2C070] text-[#1C1917] animate-pulse' : 'bg-white/15 text-white'}">
                Next ⏭
              </button>
              <button onclick="UI.skipToMyTurn()" class="px-2 py-0.5 rounded-lg text-[10px] font-extrabold bg-[#C59B43]/85 text-[#1C1917] border border-[#F3D582]/70" title="Skip remaining AI turns until your turn or Showdown">
                Skip ⏩
              </button>
            ` : ''}
          </div>
        </div>
      </header>

      <!-- Dual-Orientation Boardroom Grid (Stacked in Portrait · 2-Column Split-Screen in Landscape) -->
      <div class="play-grid-shell">
        <!-- LEFT COLUMN (Landscape): Board + Bullion / NIFTY Strip -->
        <main class="play-left-col flex-1 overflow-y-auto px-2.5 py-2 pb-60 flex flex-col justify-center gap-2">
          <div class="theme-board-frame relative rounded-2xl p-1.5 border-2 border-[#C59B43]/45 shadow-2xl">
            ${this.renderBoardSVG()}
            ${this.wedgeFlash ? `
              <div class="absolute left-1/2 top-1/2 z-20 pointer-events-none px-3.5 py-1.5 rounded-full font-extrabold text-xs shadow-2xl border border-white/50 animate-float-badge ${
                this.wedgeFlash.type === 'buy' ? 'bg-emerald-700 text-white' :
                this.wedgeFlash.type === 'sell' ? 'bg-rose-700 text-white' :
                'bg-[#C59B43] text-[#1C1917]'
              }" style="--fx-dur:${this.wedgeFlash.durMs}ms">${this.wedgeFlash.badge}</div>
            ` : ''}

            ${(s.config.goldEnabled && s.companies.GOLD) || (s.config.niftyEnabled && s.companies.NIFTY) ? `
              <div class="mt-1.5 grid ${(s.config.goldEnabled && s.config.niftyEnabled) ? 'grid-cols-2' : 'grid-cols-1'} gap-1.5">
                ${s.config.goldEnabled && s.companies.GOLD ? `
                  <button onclick="UI.openTradeModal('GOLD')" class="w-full rounded-xl px-2.5 py-1.5 bg-gradient-to-r from-[#4A3512] via-[#6B4E19] to-[#4A3512] border border-[#E2C070]/80 flex items-center justify-between text-left shadow-lg active:scale-[0.99]">
                    <div class="min-w-0 pr-1">
                      <div class="text-[10.5px] font-extrabold text-[#FFF5D1] truncate">🥇 Gold Bullion</div>
                      <div class="text-[9px] font-mono-num text-[#F7E5AE]/85">Own <b>${formatShares(viewer.positions.GOLD?.shares || 0)}</b> · ±15–25%</div>
                    </div>
                    <div class="text-right shrink-0">
                      <div class="text-xs font-mono-num font-extrabold text-[#FFE58F]">₹${s.companies.GOLD.price}</div>
                      <div class="text-[8px] font-extrabold text-[#1C1917] bg-[#E2C070] px-1.5 py-0.2 rounded">Trade</div>
                    </div>
                  </button>
                ` : ''}
                ${s.config.niftyEnabled && s.companies.NIFTY ? `
                  <button onclick="UI.openTradeModal('NIFTY')" class="w-full rounded-xl px-2.5 py-1.5 bg-gradient-to-r from-[#0C2D48] via-[#12456D] to-[#0C2D48] border border-sky-400/75 flex items-center justify-between text-left shadow-lg active:scale-[0.99]">
                    <div class="min-w-0 pr-1">
                      <div class="text-[10.5px] font-extrabold text-sky-100 truncate">📈 NIFTY 50</div>
                      <div class="text-[9px] font-mono-num text-sky-200/85">Own <b>${formatShares(viewer.positions.NIFTY?.shares || 0)}</b> · Index</div>
                    </div>
                    <div class="text-right shrink-0">
                      <div class="text-xs font-mono-num font-extrabold text-sky-200">₹${s.companies.NIFTY.price}</div>
                      <div class="text-[8px] font-extrabold text-[#0B192C] bg-sky-300 px-1.5 py-0.2 rounded">Trade</div>
                    </div>
                  </button>
                ` : ''}
              </div>
            ` : ''}
          </div>
        </main>

        <!-- RIGHT COLUMN (Landscape): Player Mats + Callout + News + Bottom Dock -->
        <div class="play-right-col">
          <!-- 2-8 Player Mats Ribbon -->
          <section class="play-ribbon theme-ribbon px-2 pt-1.5 pb-1.5 border-b border-white/10">
            <div class="grid ${gridCols} gap-1">
              ${s.players.map(p => {
                const isAct = active.idx === p.idx && this.phase === 'trading';
                const heldCids = engine.getTradeableIds().filter(cid => p.positions[cid]?.shares > 0);
                const nw = engine.getPlayerNetWorth(p);
                return `
                  <button onclick="UI.openPeekModal(${p.idx})" class="rounded-lg p-1 text-left transition-all border ${isAct ? 'theme-mat-active spotlight-active' : 'theme-mat border-white/10 hover:border-white/25'}">
                    <div class="flex items-center justify-between gap-0.5">
                      <span class="text-[9px] font-bold truncate text-[#F7F2E7]">${p.icon} ${p.name}</span>
                    </div>
                    <div class="text-[9.5px] font-mono-num font-extrabold text-[#E2C070] leading-tight mt-0.5">${formatINR(nw, true)}</div>
                    <div class="text-[8px] font-mono-num text-white/55 leading-tight">💵 ${formatINR(p.cash, true)}${p.loan > 0 ? ` <span class="text-rose-300">−${formatINR(p.loan, true)}</span>` : ''}</div>
                    <div class="mt-0.5 flex flex-wrap gap-0.5 min-h-[10px]">
                      ${heldCids.length === 0 ? `<span class="text-[7.5px] text-white/30">Cash</span>` : heldCids.slice(0, 4).map(cid => {
                        const role = engine.getPlayerRole(p.idx, cid);
                        return `<span class="px-1 rounded text-[7px] font-bold text-white leading-tight" style="background:${s.companies[cid].color}">${formatShares(p.positions[cid].shares)}${role === 'chairman' ? '👑' : role === 'director' ? 'D' : role === 'vp' ? 'VP' : ''}</span>`;
                      }).join('')}
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
          </section>

          <!-- Live Floor Callout Banner -->
          <div class="play-callout relative px-3 py-2 text-[11px] font-semibold flex items-center justify-between gap-1.5 border-b border-white/15 ${
            this.callout.tone === 'buy' ? 'bg-emerald-900/85 text-emerald-50' :
            this.callout.tone === 'sell' ? 'bg-rose-950/90 text-rose-50' :
            this.callout.tone === 'brass' ? 'bg-[#C59B43]/25 text-[#FFF3CE]' :
            'bg-black/35 text-[#F7F2E7]'
          }">
            <div class="leading-snug flex-1 min-w-0">
              <div>${this.callout.text}</div>
              ${Playback.paused ? `<div class="text-[9.5px] text-amber-300 font-bold mt-0.5">⏸ PAUSED — Tap ▶ Play or Next ⏭</div>` :
                Playback.waitingForStep ? `<div class="text-[9.5px] text-[#E2C070] font-bold mt-0.5">✋ STEP MODE — Tap Next ⏭</div>` : ''}
            </div>
            <div class="flex items-center gap-1 shrink-0">
              ${showUndo ? `<button onclick="UI.performCasualUndo()" class="px-2 py-1 rounded bg-amber-400/25 hover:bg-amber-400/35 border border-amber-300/60 text-[10px] font-extrabold text-amber-100" title="Undo last move (Casual mode)">↩ Undo</button>` : ''}
              ${isMyTurn ? `<button onclick="UI.dispatchHumanAction({type:'PASS', playerIdx:${viewer.idx}})" class="relative overflow-hidden px-2.5 py-1 rounded bg-white/15 hover:bg-white/25 text-[10px] font-bold text-white">${this.iosTapticOverlay()}Pass</button>` : (active.isAI && this.phase === 'trading' ? `<button onclick="UI.skipToMyTurn()" class="px-2.5 py-1 rounded bg-[#C59B43] hover:bg-[#E2C070] text-[10px] font-extrabold text-[#1C1917]" title="Fast-forward AI turns to your turn">To My Turn ⏩</button>` : '')}
            </div>
            <div id="callout-progress-bar" class="absolute bottom-0 left-0 h-[3px] bg-[#E2C070]" style="width:${Playback.progressPct}%; opacity:${Playback.showProgress ? 1 : 0}"></div>
          </div>

          ${this.renderPlayIntelStrip(viewer)}

          ${this.renderCoachBanner()}

          <!-- Walnut Bottom Dock (Fixed in Portrait · Static inside Right Column in Landscape) -->
          <section class="play-dock walnut-dock fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-30 shadow-2xl">
            <div class="px-2 pt-1.5 flex items-center justify-between border-b border-white/10">
              <div class="flex gap-1">
                <button onclick="UI.setDockTab('hand')" class="px-2 py-1 rounded-t-lg text-[10.5px] font-bold ${this.dockTab === 'hand' ? 'theme-dock-tab-active border-t border-x border-[#C59B43]/40' : 'text-white/60'}">
                  🃏 Hand (${viewer.hand.length})
                </button>
                <button onclick="UI.setDockTab('wallet')" class="px-2 py-1 rounded-t-lg text-[10.5px] font-bold ${this.dockTab === 'wallet' ? 'theme-dock-tab-active border-t border-x border-[#C59B43]/40' : 'text-white/60'}">
                  💵 Cash
                </button>
                <button onclick="UI.setDockTab('certs')" class="px-2 py-1 rounded-t-lg text-[10.5px] font-bold ${this.dockTab === 'certs' ? 'theme-dock-tab-active border-t border-x border-[#C59B43]/40' : 'text-white/60'}">
                  📜 Shares
                </button>
                <button onclick="UI.setDockTab('tape')" class="px-2 py-1 rounded-t-lg text-[10.5px] font-bold ${this.dockTab === 'tape' ? 'theme-dock-tab-active border-t border-x border-[#C59B43]/40' : 'text-white/60'}">
                  📡 Tape (${s.floorTape.length})
                </button>
              </div>
              <span class="text-[9.5px] font-mono-num text-[#E2C070] font-bold">#${engine.getPlayerRank(viewer.idx)} · ${formatINR(engine.getPlayerNetWorth(viewer), true)}</span>
            </div>

            <div class="theme-dock-body p-2 min-h-[132px]">
              ${this.dockTab === 'hand' ? this.renderDockHand(viewer) : ''}
              ${this.dockTab === 'wallet' ? this.renderDockWallet(viewer) : ''}
              ${this.dockTab === 'certs' ? this.renderDockCerts(viewer) : ''}
              ${this.dockTab === 'tape' ? this.renderDockTape() : ''}
            </div>
          </section>
        </div>
      </div>
    `;

    let modals = '';
    if (this.phase === 'privacy') modals += this.renderPrivacyCurtain(active);
    if (this.tradeModal) modals += this.renderTradeSlipModal();
    if (this.marginModalOpen) modals += this.renderMarginModal();
    if (this.misclickModal) modals += this.renderMisclickGuardModal();
    if (this.trumpModal) modals += this.renderTrumpModal();
    if (this.optionModal) modals += this.renderOptionExerciseModal();
    if (this.intelModal) modals += this.renderIntelModal();
    if (this.peekPlayerIdx !== null) modals += this.renderPeekModal(s.players[this.peekPlayerIdx]);
    if (this.shareSheetOpen) modals += this.renderShareSheetModal();
    if (this.scratchpadOpen) modals += this.renderScratchpadModal();
    if (this.floorIntelOpen) modals += this.renderFloorIntelModal();
    if (s.pendingAuction) modals += this.renderAuctionModal();
    if (this.analyticsOpen) modals += this.renderAnalyticsModal();
    if (this.phase === 'showdown' && !this.recapOpen && !this.forfeitStage) modals += this.renderShowdownOverlay();
    if (this.phase === 'gazette' && !this.recapOpen && !this.forfeitStage) modals += this.renderGazetteModal();
    if (this.matchMenuOpen) modals += this.renderMatchMenuModal();
    if (this.forfeitStage) modals += this.renderForfeitModal();
    if (this.recapOpen) modals += this.renderRecapModal();
    if (this.hofOpen) modals += this.renderHallOfFameModal();
    if (this.iosInstallOpen) modals += this.renderIOSInstallModal();
    if (this.howToPlayOpen) modals += this.renderHowToPlayModal();
    modalRoot.innerHTML = modals;
  },

  // --- DYNAMIC 6-WEDGE HEXAGON / 8-WEDGE OCTAGON BOARD SVG (THEME-AWARE) ---
  renderBoardSVG() {
    const s = engine.state;
    const cids = s.activeCompanyIds;
    const count = cids.length;
    const stepDeg = 360 / count;
    const cx = 180, cy = 175, R = 160, rInner = 46;
    const viewer = this.getViewer();

    const wedges = cids.map((cid, i) => {
      const comp = s.companies[cid];
      const a1 = (i * stepDeg - 90) * Math.PI / 180;
      const a2 = ((i + 1) * stepDeg - 90) * Math.PI / 180;
      const mid = ((i + 0.5) * stepDeg - 90) * Math.PI / 180;

      const x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
      const x2 = cx + R * Math.cos(a2), y2 = cy + R * Math.sin(a2);
      const xi1 = cx + rInner * Math.cos(a1), yi1 = cy + rInner * Math.sin(a1);
      const xi2 = cx + rInner * Math.cos(a2), yi2 = cy + rInner * Math.sin(a2);

      const pegRatio = Math.min(1, Math.max(0, comp.price / 200));
      const pegR = 58 + pegRatio * 82;
      const trackAngle = mid - (count === 8 ? 0.17 : 0.22);
      const pegX = cx + pegR * Math.cos(trackAngle);
      const pegY = cy + pegR * Math.sin(trackAngle);

      const labelR = count === 8 ? 108 : 100;
      const lx = cx + labelR * Math.cos(mid + 0.05);
      const ly = cy + labelR * Math.sin(mid + 0.05);

      const isFlashed = this.wedgeFlash && this.wedgeFlash.companyId === cid;
      const flashStroke = isFlashed ? (this.wedgeFlash.type === 'buy' ? '#34D399' : this.wedgeFlash.type === 'sell' ? '#FB7185' : '#E2C070') : 'rgba(247,242,231,0.18)';

      const hasShort = s.players.some(p => p.vault.shorts.some(sh => sh.companyId === cid));
      const hasOpt = viewer && viewer.vault.options.some(o => o.companyId === cid);
      const statusBadge = comp.suspended ? '❄️ FROZEN' : comp.circuitBreaker ? '⚡ ±15 CAP' : hasShort ? '📉 SHORT' : hasOpt ? '🔒 OPT' : '';

      return `
        <g class="board-wedge" onclick="UI.openTradeModal('${cid}')">
          <polygon points="${xi1},${yi1} ${x1},${y1} ${x2},${y2} ${xi2},${yi2}"
            style="fill: var(--felt-wedge)" stroke="${flashStroke}" stroke-width="${isFlashed ? 3.5 : 1.2}" />
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${comp.color}" stroke-width="7" stroke-linecap="round" />

          <line x1="${cx + 56 * Math.cos(trackAngle)}" y1="${cy + 56 * Math.sin(trackAngle)}"
                x2="${cx + 142 * Math.cos(trackAngle)}" y2="${cy + 142 * Math.sin(trackAngle)}"
                stroke="rgba(247,242,231,0.22)" stroke-width="2.2" stroke-dasharray="2 3" />

          <circle class="price-peg" cx="${pegX}" cy="${pegY}" r="${count === 8 ? 5 : 6}" fill="${comp.color}" stroke="#F7F2E7" stroke-width="1.6" />

          <text x="${lx}" y="${ly - 11}" text-anchor="middle" fill="#F7F2E7" font-size="${count === 8 ? 8.8 : 10.2}" font-weight="800" font-family="Inter">${this.wedgeMarkers && comp.glyph ? `${comp.glyph} ` : ''}${comp.id}${comp.chairmanIdx !== null ? '👑' : ''}</text>
          <text x="${lx}" y="${ly + 3}" text-anchor="middle" fill="#E2C070" font-size="${count === 8 ? 12 : 13.5}" font-weight="800" font-family="JetBrains Mono">₹${comp.price}</text>
          <text x="${lx}" y="${ly + 14}" text-anchor="middle" fill="rgba(247,242,231,0.65)" font-size="7.5" font-family="JetBrains Mono">${formatShares(comp.availableShares)}</text>

          ${statusBadge ? `
            <rect x="${lx - 26}" y="${ly + 17}" width="52" height="12" rx="3" fill="rgba(0,0,0,0.72)" stroke="#E2C070" stroke-width="0.7" />
            <text x="${lx}" y="${ly + 25.5}" text-anchor="middle" fill="#FFF3CE" font-size="6.8" font-weight="800">${statusBadge}</text>
          ` : ''}
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 360 350" class="w-full max-w-[350px] mx-auto block select-none">
        ${wedges}
        <circle cx="${cx}" cy="${cy}" r="${rInner}" style="fill: var(--hub-fill)" stroke="#C59B43" stroke-width="2.5" />
        <circle cx="${cx}" cy="${cy}" r="${rInner - 4}" fill="none" stroke="#E2C070" stroke-width="0.8" stroke-dasharray="2 2" />
        <text x="${cx}" y="${cy - 12}" text-anchor="middle" fill="#34D399" font-size="8.5" font-weight="800" letter-spacing="1.2">BULL</text>
        <text x="${cx}" y="${cy + 3}" text-anchor="middle" fill="#F7F2E7" font-size="8.5" font-weight="700" font-family="JetBrains Mono">${count === 8 ? 'OCTA' : 'HEXA'} · P${s.period}</text>
        <text x="${cx}" y="${cy + 18}" text-anchor="middle" fill="#FB7185" font-size="8.5" font-weight="800" letter-spacing="1.2">BEAR</text>
      </svg>
    `;
  },

  // --- BOTTOM DOCK TABS ---
  renderDockHand(viewer) {
    const s = engine.state;
    const signals = AIController.getHandSignals(engine, viewer);
    const tradeIds = engine.getTradeableIds();
    const cols = tradeIds.length === 10 ? 'grid-cols-10' : tradeIds.length === 9 ? 'grid-cols-9' : tradeIds.length === 8 ? 'grid-cols-8' : tradeIds.length === 7 ? 'grid-cols-7' : 'grid-cols-6';
    const v = viewer.vault;
    const hasGolden = Object.values(s.goldenShares || {}).some(arr => Array.isArray(arr) && arr.includes(viewer.idx));
    const hasVault = v.debentures > 0 || v.options.length > 0 || v.shorts.length > 0 || (v.stopLosses && v.stopLosses.length > 0) || (v.poisonPills && v.poisonPills.length > 0) || hasGolden || v.pendingClaims.length > 0 || v.intel.length > 0;

    return `
      ${hasVault ? `
        <div class="flex flex-wrap gap-1 mb-1.5">
          ${v.pendingClaims.map(cl => `
            <button onclick="UI.claimDebenture('${cl.id}')" class="px-2 py-0.5 rounded-full bg-amber-400 text-[#1C1917] text-[9px] font-extrabold animate-pulse">
              🛡️ Claim ${cl.companyName} (${formatINR(cl.lostCost, true)})
            </button>
          `).join('')}
          ${v.debentures > 0 ? `<span class="px-2 py-0.5 rounded-full bg-[#C59B43]/25 border border-[#C59B43]/60 text-[#FFF3CE] text-[9px] font-bold">🛡️ Debenture ×${v.debentures}</span>` : ''}
          ${v.options.map(opt => `
            <button onclick="UI.openOptionModal('${opt.id}')" class="px-2 py-0.5 rounded-full bg-emerald-700/80 border border-emerald-300/50 text-white text-[9px] font-bold">
              🔒 Opt ${opt.companyId} @ ₹${opt.lockedPrice} (P${opt.expiresRound})
            </button>
          `).join('')}
          ${v.shorts.map(sh => `
            <span class="px-2 py-0.5 rounded-full bg-purple-800/80 border border-purple-300/40 text-purple-100 text-[9px] font-bold">
              📉 Short ${formatShares(sh.qty)} ${sh.companyId} @ ₹${sh.shortPrice}
            </span>
          `).join('')}
          ${(v.stopLosses || []).map(sl => `
            <span class="px-2 py-0.5 rounded-full bg-cyan-800/85 border border-cyan-300/50 text-cyan-100 text-[9px] font-bold">
              🛡️ Stop-Loss ${sl.companyId} (P${sl.expiresRound})
            </span>
          `).join('')}
          ${(v.poisonPills || []).map(pp => `
            <span class="px-2 py-0.5 rounded-full bg-sky-800/90 border border-sky-300/60 text-sky-100 text-[9px] font-bold">
              🧪 Poison Pill (P${pp.expiresRound})
            </span>
          `).join('')}
          ${Object.entries(s.goldenShares || {}).filter(([, arr]) => Array.isArray(arr) && arr.includes(viewer.idx)).map(([cid]) => `
            <span class="px-2 py-0.5 rounded-full bg-amber-700/90 border border-[#FFE58F]/70 text-[#FFF3CE] text-[9px] font-bold">
              🏛️ Golden ${cid} (+1 Tier)
            </span>
          `).join('')}
          ${v.intel.map(it => `
            <span class="px-2 py-0.5 rounded-full bg-indigo-900/80 border border-indigo-300/40 text-indigo-100 text-[9px] font-bold">
              👁️ ${it.targetName}: ${it.cards.map(c => c.type === 'price' ? `${c.companyId}${c.delta > 0 ? '+' : ''}${c.delta}` : c.type === 'gold' ? `🥇${c.pct > 0 ? '+' : ''}${c.pct}%` : TRUMP_DEFS[c.trumpId].title).join(', ')}
            </span>
          `).join('')}
        </div>
      ` : ''}

      <div class="signal-strip grid ${cols} gap-1 mb-1.5" data-count="${tradeIds.length}">
        ${tradeIds.map(cid => {
          const sig = signals[cid] || { sum: 0, count: 0 };
          const isG = cid === 'GOLD';
          const isN = cid === 'NIFTY';
          return `
            <div class="rounded px-0.5 py-0.5 text-center border ${isG ? 'bg-amber-900/50 border-[#E2C070]/60' : isN ? 'bg-sky-950/65 border-sky-400/50' : 'bg-black/25 border-white/10'}">
              <div class="text-[7.5px] font-bold ${isG ? 'text-[#FFE58F]' : isN ? 'text-sky-200' : 'text-white/75'} truncate">${isG ? '🥇GLD' : isN ? '📈NFT' : cid}</div>
              <div class="text-[9px] font-mono-num font-bold ${sig.sum > 0 ? 'text-emerald-300' : sig.sum < 0 ? 'text-rose-300' : 'text-white/40'}">
                ${sig.count === 0 ? '—' : `${sig.sum > 0 ? '+' : ''}${sig.sum}${isG ? '%' : ''}`}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      ${(viewer.archetypeId === 'arbitrageur' && !viewer.mulliganUsed && !engine.getActivePlayer().isAI && engine.getActivePlayer().idx === viewer.idx && this.phase === 'trading') ? `
        <div class="mb-1 flex items-center justify-between gap-2 px-2 py-1 rounded-lg bg-amber-950/80 border border-[#E2C070]/60 text-[9.5px]">
          <span class="text-[#FFE58F] font-bold">${this.mulliganMode ? '⚡ Tap any card below to swap it for a fresh draw!' : '⚡ Arbitrageur: 1 Free Redraw ready this period'}</span>
          <button type="button" onclick="UI.toggleMulliganMode()" class="px-2 py-0.5 rounded font-extrabold shrink-0 ${this.mulliganMode ? 'bg-rose-700 text-white' : 'bg-[#C59B43] text-[#1C1917]'}">${this.mulliganMode ? 'Cancel' : 'Redraw 1'}</button>
        </div>
      ` : ''}
      <div class="hand-card-row flex gap-2 overflow-x-auto pb-1 pt-1 px-0.5">
        ${viewer.hand.map(card => {
          if (card.type === 'trump') {
            const t = TRUMP_DEFS[card.trumpId];
            const isWild = t.category === 'wild';
            return `
              <button onclick="${this.mulliganMode ? `UI.executeMulligan('${card.uid}')` : `UI.openTrumpModal('${card.uid}')`}" class="playing-card playing-card-trump ${isWild ? 'playing-card-wild' : 'playing-card-classic'} shrink-0 w-[88px] h-[94px] rounded-xl p-2 flex flex-col justify-between text-left">
                <div class="text-[8px] font-extrabold uppercase tracking-wider ${isWild ? 'text-purple-800' : 'text-[#9A6E1C]'}">${isWild ? '⚡ Wild' : '★ Classic'}</div>
                <div class="text-[10px] font-extrabold leading-tight text-[#1C1917]">${t.title}</div>
                <div class="text-[8px] font-bold ${isWild ? 'text-purple-900 bg-purple-500/20' : 'text-[#8A641E] bg-[#C59B43]/20'} rounded px-1 py-0.5 text-center">${t.short}</div>
              </button>
            `;
          } else if (card.type === 'gold') {
            const bull = card.pct > 0;
            return `
              <button onclick="${this.mulliganMode ? `UI.executeMulligan('${card.uid}')` : `UI.openTradeModal('GOLD')`}" class="playing-card playing-card-gold shrink-0 w-[78px] h-[94px] rounded-xl overflow-hidden flex flex-col justify-between">
                <div class="px-1 py-1 text-[8.5px] font-extrabold text-[#FFFDF5] text-center truncate w-full bg-[#8C661D]">🥇 GOLD</div>
                <div class="flex-1 flex flex-col items-center justify-center w-full">
                  <span class="text-base font-extrabold font-mono-num ${bull ? 'text-emerald-800' : 'text-rose-800'}">${bull ? '+' : ''}${card.pct}%</span>
                  <span class="text-[7.5px] font-extrabold uppercase text-amber-950/80">Bullion</span>
                </div>
              </button>
            `;
          } else {
            const comp = s.companies[card.companyId];
            const bull = card.delta > 0;
            return `
              <button onclick="${this.mulliganMode ? `UI.executeMulligan('${card.uid}')` : `UI.openTradeModal('${comp.id}')`}" class="playing-card playing-card-stock shrink-0 w-[74px] h-[94px] rounded-xl overflow-hidden flex flex-col justify-between">
                <div class="px-1 py-1 text-[8.5px] font-extrabold text-white text-center truncate w-full" style="background:${comp.color}">${comp.name}</div>
                <div class="flex-1 flex flex-col items-center justify-center w-full">
                  <span class="text-base font-extrabold font-mono-num ${bull ? 'text-emerald-700' : 'text-rose-700'}">${bull ? '+' : ''}₹${card.delta}</span>
                  <span class="text-[7.5px] font-bold uppercase ${bull ? 'text-emerald-800/70' : 'text-rose-800/70'}">${bull ? 'Bull' : 'Bear'}</span>
                </div>
              </button>
            `;
          }
        }).join('')}
      </div>
    `;
  },

  renderDockWallet(viewer) {
    const notes = breakIntoNotes(viewer.cash);
    const marginOn = engine.state.config.marginEnabled;
    return `
      <div class="space-y-2">
        <div class="flex items-center justify-between text-xs gap-2">
          <span class="text-[#F7F2E7]/80 font-medium">Cash: <b class="font-mono-num text-[#E2C070]">${formatINR(viewer.cash)}</b></span>
          ${marginOn ? `
            <button onclick="UI.openMarginModal()" class="px-2 py-0.5 rounded-lg text-[10px] font-extrabold ${viewer.loan > 0 ? 'bg-rose-600 text-white' : 'bg-[#C59B43] text-[#1C1917]'}">
              🏦 ${viewer.loan > 0 ? `Debt ${formatINR(viewer.loan, true)}` : 'Margin Loan'}
            </button>
          ` : ''}
        </div>
        <div class="flex gap-2 overflow-x-auto pb-1">
          ${notes.length === 0 ? `<div class="text-xs text-white/50 py-4">Fully invested — ₹0 cash in wallet!</div>` :
            notes.map(n => `
              <div class="banknote shrink-0 w-[108px] h-[64px] p-2 flex flex-col justify-between" style="background:${n.bg}; color:${n.text}">
                <div class="flex items-center justify-between text-[8px] font-bold uppercase opacity-85">
                  <span>Bank of India</span>
                  <span class="px-1.5 rounded bg-black/30 font-mono-num text-[9px]">×${n.count}</span>
                </div>
                <div class="text-sm font-extrabold font-mono-num">${n.label}</div>
              </div>
            `).join('')
          }
        </div>
      </div>
    `;
  },

  renderDockCerts(viewer) {
    const s = engine.state;
    const held = engine.getTradeableIds().filter(cid => viewer.positions[cid]?.shares > 0);
    if (held.length === 0) {
      return `<div class="text-center text-xs text-white/60 py-6">No Share Certificates yet. Tap any company wedge to buy.</div>`;
    }
    return `
      <div class="flex gap-2 overflow-x-auto pb-1">
        ${held.map(cid => {
          const comp = s.companies[cid];
          const pos = viewer.positions[cid];
          const avg = engine.getAvgBuyPrice(viewer, cid);
          const roiPct = avg > 0 ? ((comp.price - avg) / avg) * 100 : 100;
          const role = engine.getPlayerRole(viewer.idx, cid);
          const certs = breakIntoCerts(pos.shares);
          return `
            <div onclick="UI.openTradeModal('${cid}')" class="share-cert shrink-0 w-[142px] p-2 cursor-pointer border-t-4" style="border-top-color:${comp.color}">
              <div class="flex items-center justify-between">
                <span class="text-[10.5px] font-extrabold truncate">${comp.name}</span>
                ${role === 'chairman' ? `<span class="text-[10px]">👑</span>` : role === 'director' ? `<span class="px-1 rounded bg-amber-600 text-white text-[8px] font-bold">D</span>` : role === 'vp' ? `<span class="px-1 rounded bg-sky-700 text-white text-[8px] font-bold">VP</span>` : ''}
              </div>
              <div class="flex items-center justify-between mt-0.5">
                <span class="text-xs font-mono-num font-extrabold" style="color:${comp.color}">${formatShares(pos.shares)}</span>
                <span class="px-1 py-0.2 rounded text-[8.5px] font-mono-num font-extrabold ${roiPct >= 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
                  ${roiPct >= 0 ? '+' : ''}${roiPct.toFixed(0)}%
                </span>
              </div>
              <div class="text-[9px] font-mono-num text-stone-600 mt-0.5">Avg ₹${avg.toFixed(1)} → ₹${comp.price}</div>
              <div class="mt-1 flex flex-wrap gap-0.5">
                ${certs.map(ct => `<span class="px-1 rounded bg-black/10 text-[7.5px] font-mono-num font-bold">${ct.label}×${ct.count}</span>`).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  renderDockTape() {
    if (engine.isBlindBellActive()) {
      return `<div class="text-center text-xs text-amber-200/85 py-6 px-3">🔕 <b>Blind Closing Bell Active</b> — Final Period Floor Tape is silenced so rivals can’t copy your closing trades!</div>`;
    }
    const tape = engine.state.floorTape;
    if (tape.length === 0) return `<div class="text-center text-xs text-white/55 py-6">No trades recorded yet in Period ${engine.state.period}.</div>`;
    return `
      <div class="max-h-[114px] overflow-y-auto space-y-1 pr-1">
        ${tape.map(item => `
          <div class="flex items-center justify-between text-[10px] py-1 px-2 rounded bg-black/20 border border-white/5">
            <span class="truncate pr-2 ${item.tone === 'buy' ? 'text-emerald-300' : item.tone === 'sell' ? 'text-rose-300' : item.tone === 'brass' ? 'text-[#E2C070]' : 'text-white/75'}">
              <b>${item.icon} ${item.playerName}</b> ${item.text}
            </span>
            <span class="font-mono-num text-[9px] text-white/45 shrink-0">T${item.turn}</span>
          </div>
        `).join('')}
      </div>
    `;
  },

  // --- v5.8c: ZERO-SCROLL LOBBY + BROKER LEVEL SHIELD + DYNAMIC PRESETS + RANK UNLOCKS ---
  renderSetupScreen() {
    const s = this.setup;
    const validCount = s.selectedCompanies.length === 6 || s.selectedCompanies.length === 8;
    const todayKey = getLocalDateKey();
    const dailyBest = StorageManager.getDailyResult(todayKey);
    const canInstall = PWAManager.canShowInstallButton();
    const housePresets = StorageManager.loadHousePresets();
    const prog = StorageManager.loadProgression();
    const rInfo = StorageManager.getCareerRankInfo(prog.xp);
    const curRank = rInfo.current.rank;
    const maxWildSlots = StorageManager.getMaxWildSlots();
    const activeCup = StorageManager.loadHouseCup();
    const isNewPlayer = StorageManager.loadStats().gamesPlayed === 0;
    const isDynamic = DYNAMIC_PRESETS.includes(s.preset);
    const isSimple = this.experienceMode === 'simple';
    const activeChips = [
      s.goldEnabled ? '🥇' : null,
      s.niftyEnabled ? '📈' : null,
      s.sectorSynergyEnabled !== false ? '🏭' : null,
      s.chairmanPowerEnabled !== false ? '🏛️' : null,
      s.macroEnabled ? '📰' : null,
      !isSimple && s.marginEnabled ? '🏦' : null,
      !isSimple && s.flashNewsEnabled ? '📣' : null,
      !isSimple && s.blindClosingBell ? '🔕' : null,
      !isSimple && s.regimesEnabled ? '🌊' : null,
      !isSimple && s.slippageEnabled ? '⚖️' : null,
      !isSimple && s.contagionEnabled ? '🦠' : null,
      !isSimple && s.realTaxEnabled ? '🧾' : null,
      !isSimple && s.auctionsEnabled ? '🔨' : null,
      !isSimple && s.rumorsEnabled ? '🔥' : null,
      !isSimple && s.maBuyoutsEnabled ? '🤝' : null,
      !isSimple && (Number(s.ascensionLevel) || 0) > 0 ? `🔥A${s.ascensionLevel}` : null,
      !isSimple && s.endlessMode ? '♾️' : null,
      s.coachEnabled ? '🎓' : null,
      s.wildPackEnabled ? `⚡${Math.min(s.enabledWilds.length, maxWildSlots)}` : null
    ].filter(Boolean);

    const stockList = this.stockFilterTab === 'picked'
      ? COMPANY_ROSTER.filter(c => s.selectedCompanies.includes(c.id))
      : COMPANY_ROSTER.filter(c => c.tier === this.stockFilterTab);

    return `
      <div class="setup-outer flex-1 flex flex-col min-h-0 animate-fade-in">
        <div class="setup-scroll flex-1 overflow-y-auto px-3.5 pt-2 pb-3 space-y-1.5">
          <div class="setup-grid-shell">
            <div class="setup-left-col">
          ${PWAManager.updateReady ? `
            <button onclick="PWAManager.applyUpdate()" class="w-full py-1.5 px-3 rounded-xl bg-emerald-600 text-white text-[11px] font-extrabold text-center shadow">
              ✨ Update ready — Tap to reload
            </button>
          ` : ''}

          <!-- Title Bar + Minimal 2-Action Right Cluster -->
          <div class="flex items-center justify-between gap-2">
            <div>
              <h1 class="font-serif-heritage text-[24px] font-extrabold text-[#F7F2E7] leading-none">Dalal <span class="text-[#E2C070]">Street</span></h1>
              <div class="flex items-center gap-1.5 mt-0.5">
                <p class="text-[9.5px] text-[#F7F2E7]/65">v5.11a · ${s.selectedCompanies.length}-Stock</p>
                <button type="button" onclick="UI.toggleExperienceMode()" class="px-1.5 py-0.2 rounded text-[8.5px] font-extrabold border ${this.experienceMode === 'simple' ? 'bg-emerald-950/80 border-emerald-400/55 text-emerald-200' : 'bg-amber-950/80 border-[#E2C070]/60 text-[#FFE58F]'}" title="Switch between Simple Classic and Complex Pro Mode">${this.experienceMode === 'simple' ? '🎯 Simple' : '🔥 Complex'}</button>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              ${canInstall ? `<button onclick="UI.handleInstallApp()" class="px-2 py-1 rounded-lg bg-emerald-500 text-[#1C1917] text-[10px] font-extrabold shadow" title="Install App">📲</button>` : ''}
              <button onclick="UI.openSettingsDrawer()" class="px-2 py-1 rounded-lg bg-white/10 border border-white/15 text-white text-[10px] font-bold" title="Settings & Themes">⚙️</button>
              <button onclick="UI.openHowToPlay('walkthrough')" class="px-2 py-1 rounded-lg bg-[#C59B43]/25 border border-[#C59B43]/50 text-[#FFF3CE] text-[10px] font-extrabold">📖 Rules</button>
              <button onclick="UI.exitApp()" class="px-2 py-1 rounded-lg bg-rose-950/80 border border-rose-400/50 text-rose-100 text-[10px] font-extrabold" title="End Session & Exit App"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-1px;margin-right:3px" aria-hidden="true"><path d="M12 2v10"/><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/></svg>Exit</button>
            </div>
          </div>

          <!-- 🎖️ Upgraded Broker Level Shield Strip (Compact ~46px, Real Game Rank Vibe) -->
          <button onclick="UI.openBounties()" class="w-full rounded-xl px-2.5 py-2 bg-gradient-to-r from-[#2D2013]/95 via-[#1C382B]/95 to-[#241A10]/95 border border-[#E2C070]/65 flex items-center gap-2.5 text-left shadow-lg active:scale-[0.99] transition-transform">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-b from-[#F2D68B] via-[#C59B43] to-[#8A641E] text-[#1C1917] flex flex-col items-center justify-center shrink-0 shadow border border-[#FFF5D1]/70">
              <span class="text-[7.5px] font-black uppercase leading-none tracking-wider">LVL</span>
              <span class="text-sm font-black font-mono-num leading-none mt-0.5">${curRank}</span>
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-1">
                <span class="text-[11.5px] font-extrabold text-[#FFF5D6] truncate">${rInfo.current.icon} ${rInfo.current.title}${prog.prestige > 0 ? ` <span class="text-[#FFE58F]">★${prog.prestige}</span>` : ''}</span>
                ${rInfo.next && rInfo.next.unlockLabel ? `
                  <span class="px-1.5 py-0.5 rounded bg-black/40 border border-[#E2C070]/45 text-[8.5px] font-bold text-[#FFE58F] shrink-0">L${rInfo.next.rank}: ${rInfo.next.unlockLabel}</span>
                ` : `<span class="px-1.5 py-0.5 rounded bg-[#E2C070]/25 text-[8.5px] font-extrabold text-[#FFE58F] shrink-0">👑 MAX</span>`}
              </div>
              <div class="mt-1 h-1.5 w-full rounded-full bg-black/50 overflow-hidden border border-white/10">
                <div class="h-full bg-gradient-to-r from-[#C59B43] via-[#F2D68B] to-[#FFF2B2]" style="width:${rInfo.pct}%"></div>
              </div>
            </div>
          </button>

          ${this.renderSavedMatchBanner()}
          ${this.rankLockNotice ? `<div class="px-3 py-1.5 rounded-xl bg-amber-950/90 border border-amber-400/60 text-amber-100 text-[10px] font-bold">${this.rankLockNotice}</div>` : ''}
          ${this.importNotice ? `<div class="px-3 py-1.5 rounded-xl bg-amber-950/90 border border-amber-400/60 text-amber-100 text-[10.5px] font-semibold">${this.importNotice}</div>` : ''}
          ${this.inviteStatus ? `<div class="px-3 py-1.5 rounded-xl bg-emerald-950/90 border border-emerald-400/50 text-emerald-100 text-[10.5px] font-semibold">${this.inviteStatus}</div>` : ''}
          ${PWAManager.updateStatus ? `<div class="px-3 py-1.5 rounded-xl bg-sky-950/90 border border-sky-400/50 text-sky-100 text-[10px] font-semibold">${PWAManager.updateStatus}</div>` : ''}

          ${isNewPlayer ? `
            <button onclick="UI.openSetupGuide()" class="w-full rounded-xl px-3 py-1.5 bg-gradient-to-r from-sky-900/95 to-indigo-950/95 border border-sky-400/75 flex items-center justify-between gap-2 text-left shadow">
              <div class="text-[10px] font-extrabold text-sky-100 truncate">🎓 New to Dalal Street? 1-Tap Beginner Setup</div>
              <span class="px-2 py-0.5 rounded bg-sky-400 text-[#0B192C] text-[9.5px] font-extrabold shrink-0">Guide →</span>
            </button>
          ` : ''}

          <!-- Compact 3-Card Hub: Campaign · House Cup · Daily -->
          <div class="setup-hub-row grid grid-cols-3 gap-1.5">
            <button onclick="UI.openCampaign()" class="p-2 rounded-xl bg-black/30 border border-[#C59B43]/50 text-left">
              <div class="text-[10px] font-extrabold text-[#FFE58F] truncate">🏆 Campaign</div>
              <div class="text-[9px] font-mono-num text-white/75">${prog.campaignCleared.length}/8 Bosses</div>
            </button>
            <button onclick="UI.openHouseCup()" class="p-2 rounded-xl bg-black/30 border border-purple-400/45 text-left">
              <div class="text-[10px] font-extrabold text-purple-200 truncate">🏅 House Cup</div>
              <div class="text-[9px] font-mono-num text-white/75">${activeCup && !activeCup.completed ? `M${activeCup.matchesPlayed + 1}/3 Live` : '3-Match Cup'}</div>
            </button>
            <button onclick="UI.startDailyMarket()" class="p-2 rounded-xl bg-black/30 border border-emerald-400/45 text-left">
              <div class="text-[10px] font-extrabold text-emerald-200 truncate">📅 Daily</div>
              <div class="text-[9px] font-mono-num text-white/75 truncate">${dailyBest ? formatINR(dailyBest.bestNetWorth, true) : formatDailyDateLabel(todayKey).split(' ').slice(0, 2).join(' ')}</div>
            </button>
          </div>

            </div>
            <div class="setup-right-col">
          <!-- 3-Tab Clean Setup Navigation -->
          <div class="grid grid-cols-3 gap-1 p-1 rounded-xl bg-black/35 border border-white/15">
            <button onclick="UI.setSetupTab('floor')" class="py-1.5 rounded-lg text-[11px] font-extrabold transition-all ${this.setupTab === 'floor' ? 'bg-[#C59B43] text-[#1C1917] shadow' : 'text-white/75'}">
              🏛️ Floor
            </button>
            <button onclick="UI.setSetupTab('rules')" class="py-1.5 rounded-lg text-[11px] font-extrabold transition-all ${this.setupTab === 'rules' ? 'bg-[#C59B43] text-[#1C1917] shadow' : 'text-white/75'}">
              ⚙️ Rules (${activeChips.length})
            </button>
            <button onclick="UI.setSetupTab('stocks')" class="py-1.5 rounded-lg text-[11px] font-extrabold transition-all ${this.setupTab === 'stocks' ? 'bg-[#C59B43] text-[#1C1917] shadow' : 'text-white/75'}">
              🏢 Stocks (${s.selectedCompanies.length})
            </button>
          </div>

          ${this.setupTab === 'floor' ? `
            <!-- TAB 1: CLEAN 1-SCREEN FLOOR SETUP -->
            <div class="setup-floor-pane space-y-2">
              <div class="flex gap-1 overflow-x-auto pb-0.5">
                ${housePresets.map(hp => `
                  <button onclick="UI.loadHousePreset('${hp.id}')" class="shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-extrabold border border-emerald-400/55 bg-emerald-950/75 text-emerald-100">
                    ⭐ ${this.escapeAttr(hp.name)}
                  </button>
                `).join('')}
                ${Object.values(SCENARIO_PRESETS).map(sc => `
                  <button onclick="UI.applyScenario('${sc.id}')" class="shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-extrabold border transition-all ${s.scenarioId === sc.id ? 'bg-[#C59B43] text-[#1C1917] border-[#F3D582] shadow' : 'bg-white/10 text-white/80 border-white/10'}">
                    ${sc.icon} ${sc.short}
                  </button>
                `).join('')}
              </div>

              <div class="grid grid-cols-3 gap-1.5">
                <button onclick="UI.setTableMode('ai')" class="py-1.5 px-2 rounded-xl border text-center ${s.mode === 'ai' ? 'theme-mat-active text-white' : 'bg-black/20 border-white/15 text-white/65'}">
                  <div class="text-[11px] font-extrabold">🤖 Solo AI</div>
                </button>
                <button onclick="UI.setTableMode('passplay')" class="py-1.5 px-2 rounded-xl border text-center ${s.mode === 'passplay' ? 'theme-mat-active text-white' : 'bg-black/20 border-white/15 text-white/65'}">
                  <div class="text-[11px] font-extrabold">👥 Pass & Play</div>
                </button>
                <button onclick="UI.setTableMode('hybrid')" class="py-1.5 px-2 rounded-xl border text-center ${s.mode === 'hybrid' ? 'theme-mat-active text-white' : 'bg-black/20 border-white/15 text-white/65'}">
                  <div class="text-[11px] font-extrabold">⚡ Hybrid</div>
                </button>
              </div>

              <div class="rounded-xl bg-black/25 border border-white/10 p-2 space-y-1.5">
                <div class="flex items-center justify-between text-[9.5px] uppercase text-[#E2C070] font-bold">
                  <span>Seats (${s.playerCount}) · ${curRank >= 8 ? 'Manual / Random Bots' : '14 Random Bots'}</span>
                  <button onclick="UI.toggleRosterEditor()" class="text-[9.5px] font-extrabold text-emerald-300 underline">
                    ${s.showRosterEditor ? 'Hide ▴' : 'Seats ▾'}
                  </button>
                </div>
                <div class="grid grid-cols-7 gap-1">
                  ${[2,3,4,5,6,7,8].map(n => `
                    <button onclick="UI.setPlayerCount(${n})" class="py-1 rounded-lg text-xs font-extrabold font-mono-num ${s.playerCount === n ? 'bg-[#C59B43] text-[#1C1917]' : 'bg-white/10 text-white/75'}">${n}</button>
                  `).join('')}
                </div>

                ${s.mode !== 'passplay' ? `
                  <div class="grid grid-cols-5 gap-1">
                    ${['casual','pro','bigbull','syndicate','dalalgod'].map(id => {
                      const d = DIFFICULTY_META[id];
                      const isAdapt = id === 'syndicate' || id === 'dalalgod';
                      return `<button onclick="UI.setAllBotDifficulty('${d.id}')" class="py-1 rounded-lg text-[9.5px] font-extrabold ${s.difficulty === d.id ? 'bg-[#C59B43] text-[#1C1917]' : isAdapt ? 'bg-purple-950/60 text-purple-100 border border-purple-400/25' : 'bg-white/10 text-white/75'}">${d.short}${isAdapt ? '🧠' : ''}</button>`;
                    }).join('')}
                  </div>
                ` : ''}

                <div class="pt-1 border-t border-white/10 flex items-center gap-2">
                  <button type="button" onclick="UI.openAvatarPicker(0)" title="Change Avatar"
                    class="relative w-8 h-8 rounded-lg bg-white/15 border border-[#E2C070] text-base flex items-center justify-center shrink-0">
                    <span>${s.avatars[0] || '🎩'}</span>
                    <span class="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#E2C070] text-[#1C1917] text-[8px] font-extrabold flex items-center justify-center">✎</span>
                  </button>
                  <input type="text" maxlength="18" value="${this.escapeAttr(s.names[0] || '')}" placeholder="Your trader name"
                    oninput="UI.setPlayerName(0, this.value)"
                    class="flex-1 min-w-0 px-2.5 py-1 rounded-lg bg-black/35 border border-white/20 focus:border-[#E2C070] outline-none text-xs font-bold text-[#F7F2E7] placeholder-white/40" />
                </div>

                ${(s.showRosterEditor || s.mode !== 'ai') ? `
                  <div class="space-y-1 pt-1 max-h-36 overflow-y-auto pr-0.5">
                    ${Array.from({ length: s.playerCount - 1 }, (_, k) => {
                      const idx = k + 1;
                      const isAI = !!s.seatTypes[idx];
                      const diff = s.seatDiffs[idx] || s.difficulty;
                      const botPick = Array.isArray(s.seatBots) && typeof s.seatBots[idx] === 'number' ? AI_PROFILES[s.seatBots[idx]] : null;
                      return `
                        <div class="flex items-center gap-1 p-1 rounded-lg bg-black/25 border border-white/10">
                          ${isAI ? `
                            <button type="button" onclick="UI.cycleSeatBot(${idx})" class="flex-1 flex items-center gap-1.5 text-left min-w-0 px-1 py-0.5 rounded bg-white/5" title="${curRank >= 8 ? 'Tap to pick AI bot' : 'Unlocks Rank 8'}">
                              <span class="text-xs shrink-0">${botPick ? botPick.icon : '🎲'}</span>
                              <span class="text-[10px] font-bold text-white/90 truncate">${botPick ? `${botPick.name}` : `Random Bot #${idx}`}${curRank < 8 ? ' 🔒R8' : ''}</span>
                            </button>
                            <button type="button" onclick="UI.cycleSeatDifficulty(${idx})" class="px-1.5 py-0.5 rounded text-[9px] font-extrabold font-mono-num shrink-0 ${(DIFFICULTY_META[diff] || DIFFICULTY_META.pro).cls}">
                              ${(DIFFICULTY_META[diff] || DIFFICULTY_META.pro).short}
                            </button>
                          ` : `
                            <button type="button" onclick="UI.openAvatarPicker(${idx})" class="w-7 h-7 rounded-lg bg-white/15 border border-[#E2C070]/80 text-xs flex items-center justify-center shrink-0">${s.avatars[idx] || HUMAN_AVATARS[idx % HUMAN_AVATARS.length]}</button>
                            <input type="text" maxlength="16" value="${this.escapeAttr(s.names[idx] || '')}" placeholder="Player ${idx + 1}"
                              oninput="UI.setPlayerName(${idx}, this.value)"
                              class="flex-1 min-w-0 px-2 py-1 rounded bg-black/40 border border-white/15 text-[10.5px] font-bold text-white outline-none" />
                          `}
                          <button type="button" onclick="UI.toggleSeatType(${idx})" class="px-1.5 py-0.5 rounded text-[9px] font-extrabold shrink-0 ${isAI ? 'bg-indigo-700/80 text-indigo-100' : 'bg-emerald-700/85 text-emerald-50'}">
                            ${isAI ? '🤖' : '👤'}
                          </button>
                        </div>
                      `;
                    }).join('')}
                  </div>
                ` : ''}
              </div>

              ${!isSimple ? (() => {
                const selArch = BROKER_ARCHETYPE_MAP[s.archetypeId || 'classic'] || BROKER_ARCHETYPE_MAP.classic;
                const maxAsc = prog.maxAscensionCleared || 0;
                const curAsc = Math.min(maxAsc, Number(s.ascensionLevel) || 0);
                return `
                  <button type="button" onclick="UI.openPersonaModal()" class="w-full rounded-xl px-2.5 py-1.5 bg-black/25 border border-[#C59B43]/40 flex items-center justify-between gap-2 text-left">
                    <span class="text-[10px] font-extrabold text-[#FFF3CE] truncate">${selArch.icon} ${selArch.name} <span class="text-white/45 mx-0.5">·</span> <span class="text-rose-300">🔥 A${curAsc}/${maxAsc}</span></span>
                    <span class="text-[9.5px] font-extrabold text-[#E2C070] shrink-0">Persona &amp; Ascend ▸</span>
                  </button>
                `;
              })() : ''}

              <!-- Scale Row: Cash (with R5 Whale 25L/50L), Rounds (5–20), Pool (2L–10L) -->
              <div class="rounded-xl bg-black/25 border border-white/10 p-2 space-y-1.5">
                <div class="flex items-center gap-1.5">
                  <span class="text-[9px] uppercase text-[#E2C070] font-bold w-10 shrink-0">Cash</span>
                  <div class="flex-1 grid grid-cols-7 gap-0.5">
                    ${[{v:100000,l:'1L',r:1},{v:200000,l:'2L',r:1},{v:300000,l:'3L',r:1},{v:500000,l:'5L',r:1},{v:1000000,l:'10L',r:1},{v:2500000,l:'25L',r:5},{v:5000000,l:'50L',r:5}].map(c => {
                      const locked = curRank < c.r;
                      return `<button onclick="UI.selectCashTier(${c.v},${c.r})" class="py-1 rounded text-[8.5px] font-bold font-mono-num ${s.startingCash === c.v ? 'bg-[#C59B43] text-[#1C1917]' : locked ? 'bg-black/30 text-white/35' : 'bg-white/10 text-white/80'}">${locked ? `🔒${c.l}` : c.l}</button>`;
                    }).join('')}
                  </div>
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="text-[9px] uppercase text-[#E2C070] font-bold w-10 shrink-0">Rnds</span>
                  <div class="flex-1 grid grid-cols-6 gap-1">
                    ${[5,8,10,12,15,20].map(r => `
                      <button onclick="UI.setSetup('totalPeriods',${r})" class="py-1 rounded text-[9.5px] font-bold font-mono-num ${!s.endlessMode && s.totalPeriods === r ? 'bg-[#C59B43] text-[#1C1917]' : 'bg-white/10 text-white/75'}">${r}</button>
                    `).join('')}
                  </div>
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="text-[9px] uppercase text-[#E2C070] font-bold w-10 shrink-0">Pool</span>
                  <div class="flex-1 grid grid-cols-3 gap-1">
                    <button onclick="UI.setSetup('poolMode','classic')" class="py-1 rounded text-[9.5px] font-bold font-mono-num ${s.poolMode === 'classic' ? 'bg-[#C59B43] text-[#1C1917]' : 'bg-white/10 text-white/75'}">2L</button>
                    <button onclick="UI.setSetup('poolMode','deep')" class="py-1 rounded text-[9.5px] font-bold font-mono-num ${s.poolMode === 'deep' ? 'bg-[#C59B43] text-[#1C1917]' : 'bg-white/10 text-white/75'}">5L</button>
                    <button onclick="UI.setSetup('poolMode','mega')" class="py-1 rounded text-[9.5px] font-bold font-mono-num ${s.poolMode === 'mega' ? 'bg-[#C59B43] text-[#1C1917]' : 'bg-white/10 text-white/75'}">10L Mega</button>
                  </div>
                </div>
              </div>

              <div class="rounded-xl bg-black/20 border border-white/10 px-2.5 py-1.5 flex items-center justify-between gap-2">
                <div class="flex flex-wrap gap-1 text-[10px]">
                  <button onclick="UI.setSetupTab('stocks')" class="px-1.5 py-0.5 rounded bg-white/10 text-[#E2C070] font-bold">${isDynamic ? '🎲' : '🏢'}${s.selectedCompanies.length}</button>
                  ${activeChips.length === 0
                    ? `<span class="text-white/55 text-[9.5px] py-0.5">Classic Rules</span>`
                    : activeChips.map(ch => `<button onclick="UI.setSetupTab('rules')" class="px-1.5 py-0.5 rounded bg-[#C59B43]/20 border border-[#C59B43]/40 text-[#FFF3CE] font-bold">${ch}</button>`).join('')}
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <button onclick="UI.shareLobbyChallenge()" class="text-[9.5px] font-extrabold text-sky-300 hover:text-sky-200 underline" title="Share Seeded Friend Challenge Link & Play">🔗 Challenge</button>
                  <button onclick="UI.resetSetupToDefault()" class="text-[9.5px] font-bold text-white/55 hover:text-rose-300 underline">↺ Reset</button>
                </div>
              </div>
            </div>
          ` : this.setupTab === 'rules' ? `
            <!-- TAB 2: TRUE ZERO-SCROLL RULES (3 Presets + 6 Core Toggles + Pop-Up Full Rules Customizer) -->
            <div class="setup-rules-pane space-y-1.5">
              <!-- 1-Tap Floor Presets -->
              <div class="grid grid-cols-3 gap-1">
                <button type="button" onclick="UI.applyRulesPreset('classic')" class="py-1.5 px-1.5 rounded-xl bg-black/30 border border-white/15 hover:border-[#E2C070] text-center">
                  <div class="text-[10px] font-extrabold text-[#FFF3CE]">🎩 Classic</div>
                  <div class="text-[7.5px] text-white/55 truncate">Pure tabletop</div>
                </button>
                <button type="button" onclick="UI.applyRulesPreset('pro')" class="py-1.5 px-1.5 rounded-xl bg-emerald-950/65 border border-emerald-400/50 text-center">
                  <div class="text-[10px] font-extrabold text-emerald-100">📊 Pro Floor</div>
                  <div class="text-[7.5px] text-emerald-200/75 truncate">Gold·NIFTY·Wild</div>
                </button>
                <button type="button" onclick="UI.applyRulesPreset(UI.experienceMode === 'simple' ? 'wild' : 'chaos')" class="py-1.5 px-1.5 rounded-xl bg-rose-950/65 border border-rose-400/55 text-center">
                  <div class="text-[10px] font-extrabold text-rose-100">${isSimple ? '⚡ Wild Fun' : '🔥 Chaos'}</div>
                  <div class="text-[7.5px] text-rose-200/75 truncate">${isSimple ? 'Max action' : 'All volatility'}</div>
                </button>
              </div>

              <!-- 6 Core Quick-Toggles (3 compact rows — zero vertical overflow!) -->
              <div class="grid grid-cols-2 gap-1">
                ${[
                  { k: 'goldEnabled',          icon: '🥇', title: 'Gold Bullion', sub: '±15–25% · ₹25 floor',   on: s.goldEnabled,          cls: 'border-[#E2C070] bg-amber-950/60 text-[#FFE58F]' },
                  { k: 'niftyEnabled',         icon: '📈', title: 'NIFTY 50',     sub: 'Weighted + panic drag', on: s.niftyEnabled,         cls: 'border-sky-400 bg-sky-950/65 text-sky-100' },
                  { k: 'sectorSynergyEnabled', icon: '🏭', title: 'Sector Bonus', sub: '2×20K → +₹20K',         on: s.sectorSynergyEnabled !== false, cls: 'border-emerald-400 bg-emerald-950/55 text-emerald-100' },
                  { k: 'chairmanPowerEnabled', icon: '🏛️', title: 'Chair Power',  sub: 'Div ₹5 vs +₹5',         on: s.chairmanPowerEnabled !== false, cls: 'border-[#E2C070] bg-amber-950/55 text-[#FFE58F]' },
                  { k: 'macroEnabled',         icon: '📰', title: 'Market News',  sub: '1 event/round',         on: s.macroEnabled,         cls: 'border-[#E2C070] bg-amber-950/50 text-amber-100' },
                  { k: 'wildPackEnabled',      icon: '⚡', title: 'Wild Cards',   sub: `${Math.min(s.enabledWilds.length, maxWildSlots)}/${maxWildSlots} active`, on: s.wildPackEnabled, cls: 'border-purple-400 bg-purple-950/65 text-purple-100' }
                ].map(sw => `
                  <button onclick="UI.setSetup('${sw.k}', ${!sw.on})" class="px-2 py-1.5 rounded-xl border text-left transition-all ${sw.on ? sw.cls : 'bg-black/25 border-white/10 text-white/55'}">
                    <div class="flex items-center justify-between gap-1">
                      <span class="text-[10.5px] font-extrabold truncate leading-tight">${sw.icon} ${sw.title}</span>
                      <span class="text-[8px] font-mono-num px-1 py-0.2 rounded shrink-0 ${sw.on ? 'bg-black/35 text-white' : 'bg-white/10 text-white/45'}">${sw.on ? 'ON' : 'OFF'}</span>
                    </div>
                    <div class="text-[8px] opacity-75 truncate leading-tight mt-0.5">${sw.sub}</div>
                  </button>
                `).join('')}
              </div>

              ${!isSimple ? `
                ${(() => {
                  const advCount = [s.marginEnabled, s.flashNewsEnabled, s.blindClosingBell, s.endlessMode, s.regimesEnabled, s.slippageEnabled, s.contagionEnabled, s.realTaxEnabled, s.auctionsEnabled, s.rumorsEnabled, s.maBuyoutsEnabled].filter(Boolean).length;
                  return `
                    <button type="button" onclick="UI.openRulesModal()" class="w-full py-1.5 px-2.5 rounded-xl bg-amber-950/75 border border-[#E2C070]/65 flex items-center justify-between text-[10px] font-extrabold text-[#FFE58F]">
                      <span class="truncate">🔥 Advanced &amp; High-Stakes Rules (${advCount}/11 ON · ${(s.volatilityMult || 1.0)}× Vol)</span>
                      <span class="text-[#FFF3CE] shrink-0">Customize ▸</span>
                    </button>
                  `;
                })()}
              ` : `
                <button type="button" onclick="UI.setExperienceMode('complex')" class="w-full py-1.5 px-2.5 rounded-xl bg-black/25 border border-white/15 flex items-center justify-between text-[9.5px] font-bold text-white/75">
                  <span class="truncate">🎯 Simple Mode · Heavy volatility mechanics hidden</span>
                  <span class="text-[#E2C070] font-extrabold shrink-0">Complex ▸</span>
                </button>
              `}

              <!-- Side-by-side Pop-Up Editors: Zero vertical growth -->
              <div class="grid grid-cols-2 gap-1">
                <button onclick="UI.openWildDeckModal()" class="py-1.5 px-2.5 rounded-xl bg-purple-950/70 border border-purple-400/55 flex items-center justify-between text-[10px] font-extrabold text-purple-100">
                  <span class="truncate">⚡ Wilds (${Math.min(s.enabledWilds.length, maxWildSlots)}/${maxWildSlots})</span>
                  <span class="text-purple-200 shrink-0">Edit ▸</span>
                </button>
                <button onclick="UI.openHousePresetsModal()" class="py-1.5 px-2.5 rounded-xl bg-emerald-950/75 border border-emerald-400/55 flex items-center justify-between text-[10px] font-extrabold text-emerald-100">
                  <span class="truncate">⭐ Presets (${housePresets.length})</span>
                  <span class="text-emerald-200 shrink-0">Manage ▸</span>
                </button>
              </div>
            </div>
          ` : `
            <!-- TAB 3: ZERO-SCROLL TIER-FILTERED 30-STOCK PICKER + DYNAMIC RANDOM PRESETS -->
            <div class="rounded-xl bg-black/25 border border-white/10 p-2.5 space-y-2">
              <div class="flex items-center justify-between text-[10px] font-bold">
                <span class="text-[#E2C070] uppercase">${isDynamic ? '🎲 Dynamic Random Preset' : '🏢 Custom Lineup'}</span>
                <span class="${validCount ? 'text-emerald-300' : 'text-rose-300'}">${validCount ? `✓ ${s.selectedCompanies.length} Ready` : `Pick 6 or 8 (${s.selectedCompanies.length})`}</span>
              </div>

              <div class="flex gap-1 overflow-x-auto pb-0.5">
                ${[
                  { id: 'balanced8', l: '🎲 Balanced 8' },
                  { id: 'classic6',  l: '🎲 Classic 6' },
                  { id: 'penny8',    l: '🎲 Penny 8' },
                  { id: 'random8',   l: '🎲 Any 8' },
                  { id: 'random6',   l: '🎲 Any 6' },
                  { id: 'tech8',     l: '💻 Tech 8' },
                  { id: 'bankInfra8',l: '🏦 Bank/Infra 8' }
                ].map(p => `
                  <button onclick="UI.applyPreset('${p.id}')" class="shrink-0 px-2 py-1 rounded-lg text-[9.5px] font-extrabold ${s.preset === p.id ? 'bg-[#C59B43] text-[#1C1917]' : 'bg-white/10 text-white/80'}">${p.l}</button>
                `).join('')}
              </div>

              ${isDynamic ? `
                <div class="px-2 py-1 rounded-lg bg-emerald-950/60 border border-emerald-400/35 text-[9.5px] text-emerald-200 flex items-center justify-between gap-2">
                  <span>🎲 Auto-draws fresh random stocks every new match!</span>
                  <button onclick="UI.applyPreset('${s.preset}')" class="px-1.5 py-0.5 rounded bg-emerald-500/30 text-emerald-100 font-extrabold shrink-0">Shuffle</button>
                </div>
              ` : ''}

              <div class="grid grid-cols-4 gap-1 p-0.5 rounded-lg bg-black/35">
                ${[
                  { id: 'small',  l: 'Small (10)' },
                  { id: 'mid',    l: 'Mid (10)' },
                  { id: 'blue',   l: 'Blue (10)' },
                  { id: 'picked', l: `Picked (${s.selectedCompanies.length})` }
                ].map(tb => `
                  <button onclick="UI.setStockFilterTab('${tb.id}')" class="py-1 rounded text-[9.5px] font-extrabold ${this.stockFilterTab === tb.id ? 'bg-[#C59B43] text-[#1C1917]' : 'text-white/70'}">${tb.l}</button>
                `).join('')}
              </div>

              <div class="setup-stocks-grid grid grid-cols-2 gap-1">
                ${stockList.length === 0 ? `<div class="col-span-2 text-center text-[10px] text-white/50 py-4">No stocks picked yet — tap Small, Mid, or Blue above.</div>` :
                  stockList.map(c => {
                    const sel = s.selectedCompanies.includes(c.id);
                    return `
                      <button onclick="UI.toggleCompany('${c.id}')" class="px-2 py-1.5 rounded-lg text-left text-[10px] font-bold flex items-center justify-between border ${sel ? 'theme-mat-active text-white' : 'bg-black/25 border-white/10 text-white/65'}">
                        <span class="flex items-center gap-1.5 truncate"><span class="w-2 h-2 rounded-full shrink-0" style="background:${c.color}"></span>${c.name}</span>
                        <span class="font-mono-num text-[9px] text-[#E2C070]">₹${c.startPrice}</span>
                      </button>
                    `;
                  }).join('')
                }
              </div>
            </div>
          `}
            </div>
          </div>
        </div>

        <!-- Clean Static/Bounded Bottom Hub Dock (Never overlaps left col in any orientation!) -->
        <div class="setup-sticky-dock walnut-dock w-full px-3 pt-1.5 pb-2.5 z-30 shadow-2xl space-y-1.5">
          <div class="setup-dock-links grid grid-cols-4 gap-1">
            <button onclick="UI.openHallOfFame()" class="py-1 rounded-lg bg-white/8 hover:bg-white/15 text-[#FFF3CE] text-[9.5px] font-bold">🏆 HoF</button>
            <button onclick="UI.openBounties()" class="py-1 rounded-lg bg-white/8 hover:bg-white/15 text-emerald-200 text-[9.5px] font-bold">🎯 Bounties</button>
            <button onclick="UI.openSetupGuide()" class="py-1 rounded-lg bg-white/8 hover:bg-white/15 text-sky-200 text-[9.5px] font-bold">🎓 Guide</button>
            <button onclick="UI.shareGameInvite()" class="py-1 rounded-lg bg-white/8 hover:bg-white/15 text-amber-200 text-[9.5px] font-bold">📤 Share</button>
          </div>
          <button onclick="UI.startNewGame()" ${!validCount ? 'disabled' : ''} class="setup-dock-play btn-brass relative overflow-hidden w-full py-2.5 rounded-xl font-extrabold text-sm uppercase tracking-wide disabled:opacity-40">
            ${validCount ? this.iosTapticOverlay() : ''}
            ${validCount ? `▶ PLAY (${s.selectedCompanies.length} STOCKS)` : `Select 6 or 8 Stocks (${s.selectedCompanies.length})`}
          </button>
        </div>
      </div>
    `;
  },

  // --- v5.6b: VISUAL 4x3 AVATAR PICKER MODAL ---
  renderAvatarPickerModal() {
    const idx = this.avatarPickerSeat;
    if (idx === null || idx === undefined) return '';
    const cur = this.setup.avatars[idx] || HUMAN_AVATARS[0];
    const pName = (this.setup.names[idx] || '').trim() || (idx === 0 ? 'Seat 1' : `Player ${idx + 1}`);
    return `
      <div class="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4" onclick="if(event.target===this) UI.closeAvatarPicker()">
        <div class="ledger-paper w-full max-w-[360px] rounded-2xl p-5 pl-8 border-2 border-[#C59B43] shadow-2xl animate-pop-in">
          <div class="flex items-center justify-between border-b border-stone-900/15 pb-2">
            <div>
              <div class="text-[9.5px] uppercase tracking-widest font-extrabold text-[#9A6E1C]">Choose Trader Avatar</div>
              <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">${this.escapeAttr(pName)}</h3>
            </div>
            <button onclick="UI.closeAvatarPicker()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold text-stone-800">✕</button>
          </div>
          <div class="mt-3 grid grid-cols-4 gap-2">
            ${HUMAN_AVATARS.map(av => `
              <button type="button" onclick="UI.selectPlayerAvatar(${idx}, '${av}')"
                class="h-12 rounded-xl text-2xl flex items-center justify-center border-2 transition-transform active:scale-95 ${cur === av ? 'bg-amber-100 border-[#C59B43] ring-2 ring-[#194737] scale-105 shadow' : 'bg-white/85 border-stone-900/15 hover:border-[#C59B43]'}">
                ${av}
              </button>
            `).join('')}
          </div>
          <div class="mt-3 pt-2 border-t border-stone-900/15">
            <div class="text-[9.5px] uppercase font-extrabold text-[#9A6E1C] mb-1.5">🎭 VIP Avatar Pack ${StorageManager.isRankUnlocked(2) ? '(Unlocked!)' : '🔒 Unlocks Rank 2'}</div>
            <div class="grid grid-cols-6 gap-1.5">
              ${VIP_AVATARS.map(av => {
                const ok = StorageManager.isRankUnlocked(2);
                return `
                  <button type="button" onclick="${ok ? `UI.selectPlayerAvatar(${idx}, '${av}')` : `UI.showRankLockNotice('🎭 VIP Avatars unlock at Career Rank 2!')`}"
                    class="h-10 rounded-xl text-lg flex items-center justify-center border-2 ${cur === av ? 'bg-amber-100 border-[#C59B43]' : ok ? 'bg-amber-50/70 border-[#C59B43]/40' : 'bg-stone-200/70 border-stone-900/10 opacity-45'}">
                    ${ok ? av : '🔒'}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // --- v5.6b: INTERACTIVE FIRST-ROUND COACH BANNER (PERIOD 1, SKIPPABLE) ---
  renderCoachBanner() {
    const s = engine.state;
    if (!s || !s.config.coachEnabled || this.coachDismissed || s.period !== 1 || this.phase !== 'trading') return '';
    const steps = [
      {
        title: '🎓 Coach 1/4 · Read Hand Signals',
        body: 'Check the colored summary bar right above your 10 secret cards: green (+) means your hand pushes that stock UP at Showdown; red (−) pulls it DOWN.'
      },
      {
        title: '🎓 Coach 2/4 · Tap Any Wedge to Trade',
        body: `Tap any company wedge${s.config.goldEnabled ? ' or the 🥇 Gold bar' : ''} to Buy/Sell in 1K lots. Reach 50K shares to become Director or 100K (top stake) for Chairman!`
      },
      {
        title: '🎓 Coach 3/4 · Trumps, Wilds & Bank',
        body: `Tap golden Classic or purple Wild cards in your Hand to play them${s.config.marginEnabled ? ', use 🏦 Margin anytime as a free action' : ''}, or tap Pass to hold your cash.`
      },
      {
        title: '🎓 Coach 4/4 · Showdown & Vetoes',
        body: `After ${engine.getTurnsPerRound()} turns, all price cards flip! Directors veto 1 of their own cards; Chairmen veto ANY card on the board.`
      }
    ];
    const st = steps[Math.min(3, Math.max(0, this.coachStep))];
    return `
      <div class="play-banner px-3 py-2 bg-gradient-to-r from-sky-950/95 to-emerald-950/95 border-b border-sky-300/45 flex items-start justify-between gap-2 text-[10.5px] animate-fade-in">
        <div class="min-w-0 leading-snug">
          <div class="font-extrabold text-sky-200">${st.title}</div>
          <div class="text-white/90 mt-0.5">${st.body}</div>
        </div>
        <div class="flex flex-col gap-1 shrink-0">
          <div class="flex gap-1">
            ${this.coachStep > 0 ? `<button onclick="UI.prevCoachStep()" class="px-2 py-1 rounded bg-white/15 text-white text-[9.5px] font-bold">←</button>` : ''}
            <button onclick="UI.nextCoachStep()" class="px-2 py-1 rounded bg-[#E2C070] text-[#1C1917] text-[9.5px] font-extrabold">${this.coachStep < 3 ? 'Next →' : 'Done ✓'}</button>
          </div>
          <button onclick="UI.skipCoach()" class="text-[9px] text-white/65 underline text-right">Skip Coach</button>
        </div>
      </div>
    `;
  },

  // --- PRECISION TRADE SLIP MODAL (M1: ZERO-SCROLL, TARGETED DOM UPDATES) ---
  getTradeBounds() {
    const tm = this.tradeModal;
    const comp = engine.state.companies[tm.companyId];
    const viewer = this.getViewer();
    let maxBuy = (!isSpecialAsset(comp) && comp.asmLocked) ? 0 : Math.min(comp.availableShares, Math.floor(viewer.cash / comp.price / LOT_SIZE) * LOT_SIZE);
    while (maxBuy > 0 && (maxBuy * comp.price + engine.getTradeFee(maxBuy * comp.price)) > viewer.cash) maxBuy -= LOT_SIZE;
    const maxSell = viewer.positions[comp.id].shares;
    const maxQty = tm.mode === 'buy' ? maxBuy : maxSell;
    return { comp, viewer, maxBuy, maxSell, maxQty };
  },

  renderTradeSlipModal() {
    const tm = this.tradeModal;
    const { comp, viewer, maxBuy, maxSell, maxQty } = this.getTradeBounds();
    const active = engine.getActivePlayer();
    const isMyTurn = !active.isAI && active.idx === viewer.idx && this.phase === 'trading';

    const pos = viewer.positions[comp.id];
    const avg = engine.getAvgBuyPrice(viewer, comp.id);
    const unrealPnL = pos.shares > 0 ? (comp.price - avg) * pos.shares : 0;
    const unrealPct = pos.totalCost > 0 ? (unrealPnL / pos.totalCost) * 100 : 0;

    const qty = Math.min(Math.max(0, Math.floor(tm.qty / LOT_SIZE) * LOT_SIZE), maxQty);
    tm.qty = qty;
    const stepDir = tm.stepDir || 1;
    const grossTotal = qty * comp.price;
    const sttFee = engine.getTradeFee(grossTotal);
    const total = tm.mode === 'buy' ? (grossTotal + sttFee) : Math.max(0, grossTotal - sttFee);
    const cashAfter = tm.mode === 'buy' ? viewer.cash - total : viewer.cash + total;
    const govTh = !isSpecialAsset(comp) ? engine.getGovernanceThresholds(comp.id, viewer) : { vp: 0, director: 0, chairman: 0 };
    const needVp = Math.max(0, govTh.vp - maxSell);
    const needDir = Math.max(0, govTh.director - maxSell);
    const needChair = Math.max(0, govTh.chairman - maxSell);
    const stepAmounts = [1000, 2000, 3000, 5000, 10000, 20000];

    return `
      <div class="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4" onclick="if(event.target===this) UI.closeTradeModal()">
        <div class="modal-trade-slip ledger-paper w-full max-w-[440px] rounded-t-3xl sm:rounded-2xl px-4 pt-3.5 pb-4 pl-7 border-t-4 animate-slide-up shadow-2xl" style="border-top-color:${comp.color}">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[9px] uppercase tracking-widest font-extrabold" style="color:${comp.color}">${comp.isGold ? '🥇 Safe-Haven Bullion · ±15–25%' : comp.isIndex ? '📈 NIFTY 50 · Board Avg Index' : `${comp.tierLabel}-Cap · ${SECTOR_ICONS[comp.sector] || '🏭'} ${comp.sector || ''}`}</span>
                <span class="text-[9px] font-mono-num text-stone-500">· Cash ${formatINR(viewer.cash, true)}</span>
              </div>
              <div class="flex items-center gap-2">
                <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917] truncate">${comp.isGold ? '🥇 ' : comp.isIndex ? '📈 ' : ''}${comp.name}</h3>
                <span class="font-mono-num text-sm font-extrabold" style="color:${comp.color}">₹${comp.price}</span>
                ${this.renderMiniSparklineSVG(comp.id, comp.color, 54, 18)}
              </div>
              <div class="text-[10px] font-mono-num text-stone-600">Bank ${formatShares(comp.availableShares)} · Own ${formatShares(maxSell)}</div>
            </div>
            <button onclick="UI.closeTradeModal()" class="w-7 h-7 rounded-full bg-stone-800/10 text-stone-800 font-bold shrink-0">✕</button>
          </div>

          ${(!isSpecialAsset(comp) && comp.asmLocked) ? `
            <div class="mt-2 px-2.5 py-1.5 rounded-xl bg-rose-100 border border-rose-500/70 text-[10px] font-extrabold text-rose-950">
              🚨 SEBI ASM LOCK — Further BUY orders suspended this period (Sells still allowed).
            </div>
          ` : ''}

          ${(!isSpecialAsset(comp) && comp.hungBoard) ? `
            <div class="mt-2 px-2.5 py-1.5 rounded-xl bg-amber-100 border border-amber-500/70 text-[10px] font-extrabold text-amber-950">
              🏛️ HUNG BOARD — Tied at top stake! No Chairman until someone buys +1K more.
            </div>
          ` : ''}

          ${(!isSpecialAsset(comp) && engine.state.config.chairmanPowerEnabled && comp.chairmanIdx === viewer.idx && isMyTurn) ? `
            <div class="mt-2 p-2 rounded-xl bg-amber-50/95 border border-[#C59B43]/70 space-y-1.5">
              <div class="flex items-center justify-between text-[9.5px] font-extrabold text-[#8A641E]">
                <span>🏛️ CHAIRMAN BOARDROOM POWER (Free · 1/Period)</span>
                ${comp.chairmanPowerUsed ? `<span class="text-stone-500">✓ Used</span>` : `<span class="text-emerald-700">READY</span>`}
              </div>
              ${!comp.chairmanPowerUsed ? `
                <div class="grid grid-cols-2 gap-1.5">
                  <button type="button" onclick="UI.useChairmanPower('${comp.id}','dividend')" class="py-1.5 px-2 rounded-lg bg-emerald-700 text-white text-[10px] font-extrabold shadow">💰 Dividend (+₹5/sh)</button>
                  <button type="button" onclick="UI.useChairmanPower('${comp.id}','reinvest')" class="py-1.5 px-2 rounded-lg bg-[#1C1917] text-[#FFE58F] border border-[#C59B43] text-[10px] font-extrabold shadow">📈 Reinvest (+₹5 ₹)</button>
                </div>
              ` : ''}
            </div>
          ` : ''}

          ${(pos.shares > 0 || pos.realizedPnL !== 0) ? `
            <div class="mt-2 px-2 py-1.5 rounded-xl bg-white/80 border border-stone-900/15 grid grid-cols-3 gap-1 text-center font-mono-num">
              <div>
                <div class="text-[8px] uppercase text-stone-500 font-bold">Avg Buy</div>
                <div class="text-[11px] font-extrabold text-[#1C1917]">${pos.shares > 0 ? `₹${avg.toFixed(1)}` : '—'}</div>
              </div>
              <div>
                <div class="text-[8px] uppercase text-stone-500 font-bold">Unrealized</div>
                <div class="text-[11px] font-extrabold ${unrealPnL >= 0 ? 'text-emerald-700' : 'text-rose-700'}">
                  ${pos.shares > 0 ? `${unrealPnL >= 0 ? '+' : ''}${formatINR(unrealPnL, true)} (${unrealPct >= 0 ? '+' : ''}${unrealPct.toFixed(0)}%)` : '—'}
                </div>
              </div>
              <div>
                <div class="text-[8px] uppercase text-stone-500 font-bold">Realized</div>
                <div class="text-[11px] font-extrabold ${pos.realizedPnL >= 0 ? 'text-emerald-700' : 'text-rose-700'}">
                  ${pos.realizedPnL >= 0 ? '+' : ''}${formatINR(pos.realizedPnL, true)}
                </div>
              </div>
            </div>
          ` : ''}

          <div class="mt-2.5 grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-stone-900/10">
            <button onclick="UI.setTradeMode('buy')" class="py-1.5 rounded-lg text-xs font-extrabold transition-colors ${tm.mode === 'buy' ? 'bg-[#194737] text-white shadow' : 'text-stone-700'}">BUY SHARES</button>
            <button onclick="UI.setTradeMode('sell')" class="py-1.5 rounded-lg text-xs font-extrabold transition-colors ${tm.mode === 'sell' ? 'bg-[#B83A3A] text-white shadow' : 'text-stone-700'}">SELL SHARES</button>
          </div>

          <div class="mt-2.5">
            <div class="flex items-center justify-between text-[10px] mb-1">
              <span class="font-bold uppercase tracking-wide text-stone-600">Quantity (1K Lots · Max ${formatShares(maxQty)})</span>
              <span id="ts-qty-badge" class="font-mono-num font-extrabold text-[#1C1917]">${formatShares(qty)} Shares</span>
            </div>
            <div class="flex items-center gap-1.5">
              <div class="relative flex-1">
                <input id="ts-qty-input" type="number" inputmode="numeric" min="0" max="${maxQty}" step="${LOT_SIZE}" value="${qty}"
                  oninput="UI.onTradeQtyInput(this.value)" onblur="UI.onTradeQtyBlur()"
                  class="w-full py-2 pl-3 pr-16 rounded-xl bg-white border-2 border-stone-900/20 focus:border-[#194737] outline-none font-mono-num text-base font-extrabold text-[#1C1917]" />
                <button type="button" onclick="UI.setTradeQtyDirect(0)" class="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded-md bg-stone-900/10 hover:bg-stone-900/20 text-[10px] font-bold text-stone-700">Clear</button>
              </div>
              <div class="flex rounded-xl bg-stone-900/10 p-0.5 border border-stone-900/15 shrink-0">
                <button id="ts-dir-plus" type="button" onclick="UI.setTradeStepDir(1)" class="px-2.5 py-2 rounded-lg text-xs font-extrabold font-mono-num ${stepDir === 1 ? 'bg-emerald-700 text-white shadow' : 'text-stone-700'}">＋</button>
                <button id="ts-dir-minus" type="button" onclick="UI.setTradeStepDir(-1)" class="px-2.5 py-2 rounded-lg text-xs font-extrabold font-mono-num ${stepDir === -1 ? 'bg-rose-700 text-white shadow' : 'text-stone-700'}">−</button>
              </div>
            </div>
          </div>

          <div class="mt-2 grid grid-cols-6 gap-1">
            ${stepAmounts.map(amt => `
              <button id="ts-chip-${amt}" type="button" onclick="UI.nudgeTradeQty(${amt})"
                class="py-1.5 rounded-lg text-[10.5px] font-mono-num font-extrabold border transition-transform active:scale-95 ${
                  stepDir === 1
                    ? 'bg-emerald-700/12 border-emerald-800/25 text-emerald-950 hover:bg-emerald-700/20'
                    : 'bg-rose-700/12 border-rose-800/25 text-rose-950 hover:bg-rose-700/20'
                }">
                ${stepDir === 1 ? '+' : '−'}${amt / 1000}K
              </button>
            `).join('')}
          </div>

          <div class="mt-1.5 grid grid-cols-3 gap-1.5">
            <button type="button" onclick="UI.setTradePct(0.5)" class="py-1.5 rounded-lg bg-stone-900/10 hover:bg-stone-900/20 text-[10.5px] font-mono-num font-extrabold text-stone-800">
              50% <span class="text-[9px] font-semibold text-stone-600">(${formatShares(Math.floor((maxQty * 0.5) / LOT_SIZE) * LOT_SIZE)})</span>
            </button>
            <button type="button" onclick="UI.setTradePct(0.75)" class="py-1.5 rounded-lg bg-stone-900/10 hover:bg-stone-900/20 text-[10.5px] font-mono-num font-extrabold text-stone-800">
              75% <span class="text-[9px] font-semibold text-stone-600">(${formatShares(Math.floor((maxQty * 0.75) / LOT_SIZE) * LOT_SIZE)})</span>
            </button>
            <button type="button" onclick="UI.setTradePct(1)" class="py-1.5 rounded-lg bg-[#C59B43]/25 hover:bg-[#C59B43]/35 border border-[#C59B43]/50 text-[10.5px] font-mono-num font-extrabold text-[#1C1917]">
              Max 100% <span class="text-[9px] font-semibold text-stone-700">(${formatShares(maxQty)})</span>
            </button>
          </div>

          ${!comp.isGold && !comp.isIndex && tm.mode === 'buy' && ((needVp > 0 && needVp <= maxBuy) || (needDir > 0 && needDir <= maxBuy) || (needChair > 0 && needChair <= maxBuy)) ? `
            <div class="mt-1.5 flex gap-1.5">
              ${(needVp > 0 && needVp <= maxBuy) ? `<button type="button" onclick="UI.setTradeQtyDirect(${needVp})" class="flex-1 py-1.5 rounded-lg bg-sky-700/15 border border-sky-700/40 text-[10px] font-extrabold text-sky-950">🎖️ Hit VP (+${formatShares(needVp)})</button>` : ''}
              ${(needDir > 0 && needDir <= maxBuy && !(needVp > 0 && needChair > 0 && needChair <= maxBuy)) ? `<button type="button" onclick="UI.setTradeQtyDirect(${needDir})" class="flex-1 py-1.5 rounded-lg bg-amber-600/20 border border-amber-700/40 text-[10px] font-extrabold text-amber-950">🏅 Hit Dir (+${formatShares(needDir)})</button>` : ''}
              ${needChair > 0 && needChair <= maxBuy ? `<button type="button" onclick="UI.setTradeQtyDirect(${needChair})" class="flex-1 py-1.5 rounded-lg bg-amber-600/25 border border-amber-700/50 text-[10px] font-extrabold text-amber-950">👑 Hit Chair (+${formatShares(needChair)})</button>` : ''}
            </div>
          ` : ''}

          <!-- 🧮 Live "What-If" Trade Preview (v5.8b) -->
          <div id="ts-whatif-bar" class="mt-2 px-2.5 py-1.5 rounded-xl bg-stone-900/8 border border-stone-900/15 flex items-center justify-between gap-2 text-[9.5px] font-mono-num text-stone-800">
            ${this.buildTradeWhatIfHTML(comp, viewer, tm.mode, qty)}
          </div>

          <div class="mt-2.5 pt-2.5 border-t border-stone-900/15 flex items-center justify-between gap-2">
            <div>
              <div class="text-[9px] uppercase font-bold text-stone-500">${tm.mode === 'buy' ? 'Total Payable' : 'Total Proceeds'}${engine.state.config.realTaxEnabled ? ' (incl. 2% STT)' : ''}</div>
              <div id="ts-total-val" class="text-base font-extrabold font-mono-num text-[#1C1917] leading-tight">${formatINR(total)}</div>
              <div id="ts-cash-after" class="text-[9.5px] font-mono-num text-stone-600">Cash After: ${formatINR(cashAfter, true)}</div>
            </div>
            <div class="flex items-center gap-1.5">
              ${isMyTurn ? `<button type="button" onclick="UI.dispatchHumanAction({type:'PASS', playerIdx:${viewer.idx}})" class="relative overflow-hidden px-3 py-2.5 rounded-xl bg-stone-900/15 font-extrabold text-xs text-stone-800">${this.iosTapticOverlay()}PASS</button>` : ''}
              <button id="ts-confirm-btn" type="button" onclick="UI.confirmTrade()" ${(!isMyTurn || qty <= 0) ? 'disabled' : ''}
                class="relative overflow-hidden px-5 py-2.5 rounded-xl font-extrabold text-xs text-white shadow-lg disabled:opacity-40 ${tm.mode === 'buy' ? 'bg-[#194737]' : 'bg-[#B83A3A]'}">
                ${(isMyTurn && qty > 0) ? this.iosTapticOverlay() : ''}
                ${!isMyTurn ? 'WAIT' : tm.mode === 'buy' ? 'BUY' : 'SELL'}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  updateTradeSlipDOM(syncInput = true) {
    if (!this.tradeModal) return;
    const tm = this.tradeModal;
    const { comp, viewer, maxQty } = this.getTradeBounds();
    const active = engine.getActivePlayer();
    const isMyTurn = !active.isAI && active.idx === viewer.idx && this.phase === 'trading';

    const validQty = Math.min(Math.max(0, Math.floor(tm.qty / LOT_SIZE) * LOT_SIZE), maxQty);
    const grossTotal = validQty * comp.price;
    const sttFee = engine.getTradeFee(grossTotal);
    const total = tm.mode === 'buy' ? (grossTotal + sttFee) : Math.max(0, grossTotal - sttFee);
    const cashAfter = tm.mode === 'buy' ? viewer.cash - total : viewer.cash + total;
    const stepDir = tm.stepDir || 1;

    const inp = document.getElementById('ts-qty-input');
    if (inp && syncInput) inp.value = validQty;
    const badge = document.getElementById('ts-qty-badge');
    if (badge) badge.textContent = `${formatShares(validQty)} Shares`;
    const totEl = document.getElementById('ts-total-val');
    if (totEl) totEl.textContent = formatINR(total);
    const cashEl = document.getElementById('ts-cash-after');
    if (cashEl) cashEl.textContent = `Cash After: ${formatINR(cashAfter, true)}`;
    const btn = document.getElementById('ts-confirm-btn');
    if (btn) btn.disabled = !isMyTurn || validQty <= 0;
    const wiEl = document.getElementById('ts-whatif-bar');
    if (wiEl) wiEl.innerHTML = this.buildTradeWhatIfHTML(comp, viewer, tm.mode, validQty);

    const pBtn = document.getElementById('ts-dir-plus');
    const mBtn = document.getElementById('ts-dir-minus');
    if (pBtn && mBtn) {
      pBtn.className = `px-2.5 py-2 rounded-lg text-xs font-extrabold font-mono-num ${stepDir === 1 ? 'bg-emerald-700 text-white shadow' : 'text-stone-700'}`;
      mBtn.className = `px-2.5 py-2 rounded-lg text-xs font-extrabold font-mono-num ${stepDir === -1 ? 'bg-rose-700 text-white shadow' : 'text-stone-700'}`;
    }

    [1000, 2000, 3000, 5000, 10000, 20000].forEach(amt => {
      const chip = document.getElementById(`ts-chip-${amt}`);
      if (chip) {
        chip.textContent = `${stepDir === 1 ? '+' : '−'}${amt / 1000}K`;
        chip.className = `py-1.5 rounded-lg text-[10.5px] font-mono-num font-extrabold border transition-transform active:scale-95 ${
          stepDir === 1
            ? 'bg-emerald-700/12 border-emerald-800/25 text-emerald-950 hover:bg-emerald-700/20'
            : 'bg-rose-700/12 border-rose-800/25 text-rose-950 hover:bg-rose-700/20'
        }`;
      }
    });
  },

  // --- M3: MISCLICK PROTECTION MODAL (>60% CASH SPEND) ---
  renderMisclickGuardModal() {
    const mm = this.misclickModal;
    const comp = engine.state.companies[mm.companyId];
    return `
      <div class="fixed inset-0 z-[60] bg-black/82 backdrop-blur-xs flex items-center justify-center p-4">
        <div class="ledger-paper w-full max-w-[380px] rounded-2xl p-5 pl-8 border-2 border-amber-600 shadow-2xl animate-pop-in">
          <div class="text-[10px] uppercase tracking-widest font-extrabold text-amber-800">⚠️ High-Stake Order Confirmation</div>
          <h3 class="font-serif-heritage text-xl font-extrabold text-[#1C1917] mt-0.5">Deploy ${mm.pct}% of Your Cash?</h3>
          <p class="text-xs text-stone-700 mt-1.5 leading-relaxed">
            You are buying <b>${formatShares(mm.qty)} ${comp.name}</b> at <b>₹${comp.price}</b> for <b>${formatINR(mm.cost)}</b>.
          </p>
          <div class="mt-2.5 p-2.5 rounded-xl bg-amber-100/80 border border-amber-600/40 font-mono-num text-xs flex items-center justify-between">
            <span class="text-stone-700 font-bold">Liquid Cash Left:</span>
            <span class="font-extrabold text-[#1C1917]">${formatINR(mm.cashAfter)}</span>
          </div>
          <div class="mt-4 grid grid-cols-2 gap-2">
            <button onclick="UI.cancelBigTrade()" class="py-2.5 rounded-xl bg-stone-900/15 font-extrabold text-xs text-stone-800">Edit Order</button>
            <button onclick="UI.executeConfirmedBigTrade()" class="py-2.5 rounded-xl bg-[#194737] text-white font-extrabold text-xs shadow-lg">Confirm Buy →</button>
          </div>
        </div>
      </div>
    `;
  },


  // --- v5.6a: MARGIN LOAN / BANK OVERDRAFT MODAL (FREE ACTION) ---
  renderMarginModal() {
    const viewer = this.getViewer();
    const active = engine.getActivePlayer();
    const isMyTurn = !active.isAI && active.idx === viewer.idx && this.phase === 'trading';
    const equity = engine.getPlayerEquity(viewer);
    const loan = viewer.loan || 0;
    const maxCredit = engine.getMaxMarginCredit(viewer);
    const maxBorrow = engine.getMaxMarginBorrow(viewer);
    const nextInterest = loan > 0 ? Math.max(1000, Math.round((loan * MARGIN_INTEREST_RATE) / 1000) * 1000) : 0;
    const utilPct = equity > 0 ? Math.min(100, Math.round((loan / Math.max(1, equity * MARGIN_LTV)) * 100)) : 0;
    const maxRepay = Math.min(viewer.cash, loan);

    return `
      <div class="fixed inset-0 z-50 bg-black/78 backdrop-blur-xs flex items-end justify-center" onclick="if(event.target===this) UI.closeMarginModal()">
        <div class="ledger-paper w-full max-w-[440px] rounded-t-3xl px-4 pt-4 pb-5 pl-7 border-t-4 border-[#C59B43] shadow-2xl animate-slide-up">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="text-[9px] uppercase tracking-widest font-extrabold text-[#9A6E1C]">🏦 Dalal Street Bank · Free Action</div>
              <h3 class="font-serif-heritage text-xl font-extrabold text-[#1C1917]">Margin Loan / Overdraft</h3>
              <div class="text-[10px] font-mono-num text-stone-600">50% Equity Collateral · 10% Interest / Round</div>
            </div>
            <button onclick="UI.closeMarginModal()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold text-stone-800">✕</button>
          </div>

          <div class="mt-2.5 grid grid-cols-3 gap-1.5 text-center font-mono-num">
            <div class="p-2 rounded-xl bg-white/85 border border-stone-900/15">
              <div class="text-[8px] uppercase font-bold text-stone-500">Holdings Equity</div>
              <div class="text-xs font-extrabold text-[#194737]">${formatINR(equity, true)}</div>
            </div>
            <div class="p-2 rounded-xl bg-white/85 border border-stone-900/15">
              <div class="text-[8px] uppercase font-bold text-stone-500">Current Debt</div>
              <div class="text-xs font-extrabold ${loan > 0 ? 'text-rose-700' : 'text-stone-700'}">${formatINR(loan, true)}</div>
            </div>
            <div class="p-2 rounded-xl bg-white/85 border border-stone-900/15">
              <div class="text-[8px] uppercase font-bold text-stone-500">Credit Left</div>
              <div class="text-xs font-extrabold text-[#9A6E1C]">${formatINR(maxBorrow, true)}</div>
            </div>
          </div>

          <div class="mt-2">
            <div class="flex items-center justify-between text-[9.5px] font-mono-num font-bold text-stone-600 mb-1">
              <span>Credit Line Used (${formatINR(loan, true)} / ${formatINR(maxCredit, true)})</span>
              <span>${loan > 0 ? `Next Interest: ${formatINR(nextInterest, true)}` : 'No Interest Due'}</span>
            </div>
            <div class="w-full h-2 rounded-full bg-stone-900/15 overflow-hidden">
              <div class="h-full transition-all ${utilPct >= 85 ? 'bg-rose-600' : utilPct >= 50 ? 'bg-amber-600' : 'bg-emerald-600'}" style="width:${utilPct}%"></div>
            </div>
          </div>

          <div class="mt-3 p-2.5 rounded-xl bg-white/80 border border-stone-900/15">
            <div class="text-[9.5px] uppercase font-extrabold text-[#194737] mb-1.5">Borrow Cash (Does Not End Turn)</div>
            ${maxBorrow <= 0 ? `
              <div class="text-[11px] text-stone-600">${equity <= 0 ? 'Buy shares or Gold first to unlock 50% margin collateral.' : 'Credit limit reached (50% of current holdings equity).'}</div>
            ` : `
              <div class="grid grid-cols-4 gap-1.5">
                ${[50000, 100000, 200000, maxBorrow].map((amt, i) => {
                  const val = Math.min(amt, maxBorrow);
                  const disabled = !isMyTurn || val < MARGIN_STEP;
                  return `
                    <button type="button" onclick="UI.borrowMargin(${val})" ${disabled ? 'disabled' : ''}
                      class="py-2 rounded-lg bg-[#194737] text-white font-mono-num text-[10.5px] font-extrabold disabled:opacity-35">
                      ${i === 3 ? `Max (${formatINR(maxBorrow, true)})` : `+${formatINR(val, true)}`}
                    </button>
                  `;
                }).join('')}
              </div>
            `}
          </div>

          ${loan > 0 ? `
            <div class="mt-2 p-2.5 rounded-xl bg-white/80 border border-stone-900/15">
              <div class="text-[9.5px] uppercase font-extrabold text-rose-800 mb-1.5">Repay Debt (Cash: ${formatINR(viewer.cash, true)})</div>
              <div class="grid grid-cols-3 gap-1.5">
                <button type="button" onclick="UI.repayMargin(${Math.min(50000, maxRepay)})" ${(!isMyTurn || maxRepay <= 0) ? 'disabled' : ''}
                  class="py-2 rounded-lg bg-stone-900/15 text-stone-900 font-mono-num text-[10.5px] font-extrabold disabled:opacity-35">−₹50K</button>
                <button type="button" onclick="UI.repayMargin(${Math.min(Math.floor(loan / 2), maxRepay)})" ${(!isMyTurn || maxRepay <= 0) ? 'disabled' : ''}
                  class="py-2 rounded-lg bg-stone-900/15 text-stone-900 font-mono-num text-[10.5px] font-extrabold disabled:opacity-35">Repay 50%</button>
                <button type="button" onclick="UI.repayMargin(${maxRepay})" ${(!isMyTurn || maxRepay <= 0) ? 'disabled' : ''}
                  class="py-2 rounded-lg bg-rose-700 text-white font-mono-num text-[10.5px] font-extrabold disabled:opacity-35">Pay Max (${formatINR(maxRepay, true)})</button>
              </div>
            </div>
          ` : ''}

          <div class="mt-2.5 text-[10px] text-stone-600 leading-snug">
            ⚠️ If your debt exceeds total share + gold value after Showdown, the Bank triggers a <b>Margin Call</b> and liquidates holdings at closing prices.
          </div>
        </div>
      </div>
    `;
  },

  // --- TRUMP, OPTION, INTEL, ANALYTICS, PEEK, SHARE SHEET ---
  renderTrumpModal() {
    const s = engine.state;
    const viewer = this.getViewer();
    const active = engine.getActivePlayer();
    const isMyTurn = !active.isAI && active.idx === viewer.idx && this.phase === 'trading';
    const card = viewer.hand.find(c => c.uid === this.trumpModal.cardUid);
    if (!card) return '';
    const t = TRUMP_DEFS[card.trumpId];
    if (!t) return '';
    const isWild = t.category === 'wild';
    const catMeta = isWild ? WILD_CATEGORY_MAP[t.group] : null;
    const lastPub = s.lastPublicTrade;
    const copyDisabled = t.id === 'COPYCAT_ORDER' && (!lastPub || !s.companies[lastPub.companyId] || (lastPub.type === 'BUY' && (s.companies[lastPub.companyId].asmLocked || viewer.cash < lastPub.price * LOT_SIZE)) || (lastPub.type === 'SELL' && (viewer.positions[lastPub.companyId]?.shares || 0) < LOT_SIZE));

    return `
      <div class="fixed inset-0 z-40 bg-black/75 flex items-end sm:items-center justify-center p-0 sm:p-4" onclick="if(event.target===this) UI.closeTrumpModal()">
        <div class="ledger-paper w-full max-w-[440px] max-h-[86dvh] overflow-y-auto rounded-t-3xl sm:rounded-2xl p-5 pl-8 border-t-4 ${isWild ? 'border-purple-600' : 'border-[#C59B43]'} animate-slide-up">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10px] font-extrabold uppercase tracking-widest ${isWild ? 'text-purple-800' : 'text-[#9A6E1C]'}">${catMeta ? `${catMeta.icon} ${catMeta.title}` : '★ Classic Trump Card'}</span>
            <button onclick="UI.closeTrumpModal()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold text-stone-800">✕</button>
          </div>
          <h3 class="font-serif-heritage text-xl font-extrabold text-[#1C1917] mt-1">${t.icon} ${t.title}</h3>
          <p class="text-xs text-stone-700 mt-1 leading-relaxed">${t.desc}</p>

          ${t.id === 'COPYCAT_ORDER' ? `
            <div class="mt-2.5 p-2 rounded-xl bg-white/85 border border-stone-900/15 text-[10.5px] font-mono-num">
              ${lastPub && s.companies[lastPub.companyId]
                ? `Last Tape Trade: <b>${lastPub.type} ${formatShares(Math.min(25000, lastPub.qty))} ${s.companies[lastPub.companyId].name} @ ₹${lastPub.price}</b>`
                : 'No public BUY/SELL on the Floor Tape yet this period.'}
            </div>
          ` : ''}

          ${t.targetType === 'none' ? `
            <button onclick="UI.dispatchHumanAction({type:'PLAY_TRUMP', playerIdx:${viewer.idx}, cardUid:'${card.uid}'})" ${(!isMyTurn || copyDisabled) ? 'disabled' : ''}
              class="btn-brass mt-4 w-full py-3 rounded-xl font-extrabold text-xs uppercase disabled:opacity-40">
              ${!isMyTurn ? 'Wait for Your Turn' : copyDisabled ? 'No Eligible Trade to Mirror' : `Play ${t.title}`}
            </button>
          ` : t.targetType === 'rival' ? `
            <div class="mt-3 space-y-1.5">
              <div class="text-[10px] uppercase font-bold text-stone-500">Select Target Rival</div>
              <div class="grid grid-cols-2 gap-1.5">
                ${s.players.filter(p => p.idx !== viewer.idx).map(p => `
                  <button onclick="UI.dispatchHumanAction({type:'PLAY_TRUMP', playerIdx:${viewer.idx}, cardUid:'${card.uid}', targetPlayerIdx:${p.idx}})" ${!isMyTurn ? 'disabled' : ''}
                    class="p-2 rounded-lg border border-stone-900/20 bg-white/80 text-left disabled:opacity-40">
                    <div class="text-xs font-extrabold">${p.icon} ${p.name}</div>
                    <div class="text-[10px] font-mono-num text-stone-600">${t.id === 'PLEDGE_INVOCATION' ? (p.loan > 0 ? `Debt: ${formatINR(p.loan, true)}` : `Cash: ${formatINR(p.cash, true)} (₹40K fine)`) : `Cash: ${formatINR(p.cash, true)}`}</div>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : t.targetType === 'sector' ? `
            <div class="mt-3 space-y-1.5">
              <div class="text-[10px] uppercase font-bold text-stone-500">Select Active Sector (2+ Stocks)</div>
              <div class="space-y-1.5">
                ${(() => {
                  const bySec = {};
                  s.activeCompanyIds.forEach(cid => {
                    const c = s.companies[cid];
                    if (c && !c.suspended) {
                      if (!bySec[c.sector]) bySec[c.sector] = [];
                      bySec[c.sector].push(c);
                    }
                  });
                  const valid = Object.entries(bySec).filter(([, arr]) => arr.length >= 2);
                  if (valid.length === 0) return `<div class="text-xs text-stone-500 py-2">No active sector has 2+ stocks on this board.</div>`;
                  return valid.map(([sec, arr]) => {
                    const sorted = [...arr].sort((a, b) => b.price - a.price);
                    const hi = sorted[0], lo = sorted[sorted.length - 1];
                    return `
                      <button onclick="UI.dispatchHumanAction({type:'PLAY_TRUMP', playerIdx:${viewer.idx}, cardUid:'${card.uid}', sector:'${sec}'})" ${!isMyTurn ? 'disabled' : ''}
                        class="w-full p-2 rounded-xl border border-stone-900/20 bg-white/85 text-left disabled:opacity-40">
                        <div class="text-xs font-extrabold text-[#1C1917]">${SECTOR_ICONS[sec] || '🏭'} ${sec}</div>
                        <div class="text-[10px] font-mono-num text-stone-700 mt-0.5"><span class="text-rose-700">${hi.name} −₹10</span> → <span class="text-emerald-700">${lo.name} +₹10</span></div>
                      </button>
                    `;
                  }).join('');
                })()}
              </div>
            </div>
          ` : t.targetType === 'fake_order' ? `
            <div class="mt-3 space-y-2">
              <div class="grid grid-cols-2 gap-1.5">
                <button onclick="UI.setTrumpField('mode','buy')" class="py-1.5 rounded-lg text-xs font-extrabold ${(this.trumpModal.mode || 'buy') === 'buy' ? 'bg-[#194737] text-white' : 'bg-stone-900/10 text-stone-700'}">🎭 Fake 30K BUY</button>
                <button onclick="UI.setTrumpField('mode','sell')" class="py-1.5 rounded-lg text-xs font-extrabold ${this.trumpModal.mode === 'sell' ? 'bg-[#B83A3A] text-white' : 'bg-stone-900/10 text-stone-700'}">🎭 Fake 30K SELL</button>
              </div>
              <div class="grid grid-cols-2 gap-1.5">
                ${s.activeCompanyIds.map(cid => {
                  const comp = s.companies[cid];
                  const mode = this.trumpModal.mode || 'buy';
                  return `
                    <button onclick="UI.dispatchHumanAction({type:'PLAY_TRUMP', playerIdx:${viewer.idx}, cardUid:'${card.uid}', companyId:'${cid}', mode:'${mode}'})" ${!isMyTurn ? 'disabled' : ''}
                      class="p-2 rounded-lg border border-stone-900/20 bg-white/85 text-left disabled:opacity-35">
                      <div class="text-xs font-extrabold" style="color:${comp.color}">${comp.name}</div>
                      <div class="text-[10px] font-mono-num text-stone-600">Broadcast 30K ${mode.toUpperCase()}</div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          ` : t.targetType === 'grey_market' ? `
            <div class="mt-3 space-y-2">
              <div class="text-[10px] uppercase font-bold text-stone-500">1. Pick 1 Spare-Deck Card to Snipe:</div>
              <div class="grid grid-cols-3 gap-1.5">
                ${(s.spareDeck || []).slice(0, 3).map((sc, sIdx) => {
                  const picked = (this.trumpModal.takeIdx ?? 0) === sIdx;
                  const lbl = sc.type === 'trump' ? (TRUMP_DEFS[sc.trumpId]?.title || 'Trump') : sc.type === 'gold' ? `🥇 ${sc.pct > 0 ? '+' : ''}${sc.pct}%` : `${s.companies[sc.companyId]?.id || sc.companyId} ${sc.delta > 0 ? '+' : ''}₹${sc.delta}`;
                  return `
                    <button onclick="UI.setTrumpField('takeIdx', ${sIdx})" class="p-2 rounded-xl border text-center text-[10px] font-extrabold ${picked ? 'bg-purple-100 border-purple-700 text-purple-950 ring-1 ring-purple-700' : 'bg-white/90 border-stone-900/15 text-stone-800'}">
                      ${lbl}
                    </button>
                  `;
                }).join('') || `<div class="col-span-3 text-xs text-stone-500">Spare deck is empty this period.</div>`}
              </div>
              <div class="text-[10px] uppercase font-bold text-stone-500">2. Tap 1 Card in Your Hand to Discard:</div>
              <div class="grid grid-cols-2 gap-1 max-h-36 overflow-y-auto">
                ${viewer.hand.filter(hc => hc.uid !== card.uid).map(hc => {
                  const hLbl = hc.type === 'trump' ? `${TRUMP_DEFS[hc.trumpId]?.icon || '⚡'} ${TRUMP_DEFS[hc.trumpId]?.title || 'Trump'}` : hc.type === 'gold' ? `🥇 Gold ${hc.pct > 0 ? '+' : ''}${hc.pct}%` : `${s.companies[hc.companyId]?.name || hc.companyId} ${hc.delta > 0 ? '+' : ''}₹${hc.delta}`;
                  return `
                    <button onclick="UI.dispatchHumanAction({type:'PLAY_TRUMP', playerIdx:${viewer.idx}, cardUid:'${card.uid}', takeIdx:${this.trumpModal.takeIdx ?? 0}, dropUid:'${hc.uid}'})" ${(!isMyTurn || !(s.spareDeck && s.spareDeck.length)) ? 'disabled' : ''}
                      class="p-1.5 rounded-lg border border-stone-900/20 bg-white/85 text-left text-[10px] font-bold truncate disabled:opacity-35">
                      ${hLbl}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          ` : t.targetType === 'company_qty' ? `
            <div class="mt-3 space-y-2">
              <div class="flex items-center justify-between text-xs font-bold text-stone-700">
                <span>Short Quantity (max 20K)</span>
                <span class="font-mono-num">${formatShares(this.trumpModal.qty || 10000)}</span>
              </div>
              <div class="grid grid-cols-4 gap-1">
                ${[5000, 10000, 15000, 20000].map(q => `
                  <button onclick="UI.setTrumpQty(${q})" class="py-1 rounded text-[10px] font-mono-num font-bold ${(this.trumpModal.qty || 10000) === q ? 'bg-purple-700 text-white' : 'bg-stone-900/10 text-stone-800'}">${formatShares(q)}</button>
                `).join('')}
              </div>
              <div class="grid grid-cols-2 gap-1.5">
                ${s.activeCompanyIds.map(cid => {
                  const comp = s.companies[cid];
                  return `
                    <button onclick="UI.dispatchHumanAction({type:'PLAY_TRUMP', playerIdx:${viewer.idx}, cardUid:'${card.uid}', companyId:'${cid}', qty:${this.trumpModal.qty || 10000}})" ${!isMyTurn ? 'disabled' : ''}
                      class="p-2 rounded-lg border border-stone-900/20 bg-white/80 text-left disabled:opacity-40">
                      <div class="text-xs font-extrabold" style="color:${comp.color}">${comp.name}</div>
                      <div class="text-[10px] font-mono-num text-stone-600">Price: ₹${comp.price}</div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          ` : t.targetType === 'dark_pool' ? `
            <div class="mt-3 space-y-2">
              <div class="grid grid-cols-2 gap-1.5">
                <button onclick="UI.setTrumpField('mode','buy')" class="py-1.5 rounded-lg text-xs font-extrabold ${(this.trumpModal.mode || 'buy') === 'buy' ? 'bg-[#194737] text-white' : 'bg-stone-900/10 text-stone-700'}">🕵️ Stealth BUY</button>
                <button onclick="UI.setTrumpField('mode','sell')" class="py-1.5 rounded-lg text-xs font-extrabold ${this.trumpModal.mode === 'sell' ? 'bg-[#B83A3A] text-white' : 'bg-stone-900/10 text-stone-700'}">🕵️ Stealth SELL</button>
              </div>
              <div class="grid grid-cols-5 gap-1">
                ${[5000, 10000, 15000, 20000, 25000].map(q => `
                  <button onclick="UI.setTrumpQty(${q})" class="py-1 rounded text-[10px] font-mono-num font-bold ${(this.trumpModal.qty || 10000) === q ? 'bg-purple-700 text-white' : 'bg-stone-900/10 text-stone-800'}">${formatShares(q)}</button>
                `).join('')}
              </div>
              <div class="grid grid-cols-2 gap-1.5">
                ${s.activeCompanyIds.map(cid => {
                  const comp = s.companies[cid];
                  const mode = this.trumpModal.mode || 'buy';
                  const dis = mode === 'sell' ? viewer.positions[cid].shares < LOT_SIZE : (comp.asmLocked || comp.availableShares < LOT_SIZE || viewer.cash < comp.price * LOT_SIZE);
                  return `
                    <button onclick="UI.dispatchHumanAction({type:'PLAY_TRUMP', playerIdx:${viewer.idx}, cardUid:'${card.uid}', companyId:'${cid}', mode:'${mode}', qty:${this.trumpModal.qty || 10000}})" ${(!isMyTurn || dis) ? 'disabled' : ''}
                      class="p-2 rounded-lg border border-stone-900/20 bg-white/80 text-left disabled:opacity-35">
                      <div class="text-xs font-extrabold" style="color:${comp.color}">${comp.name}</div>
                      <div class="text-[10px] font-mono-num text-stone-600">₹${comp.price} · Own: ${formatShares(viewer.positions[cid].shares)}</div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          ` : `
            <div class="mt-3 grid grid-cols-2 gap-1.5">
              ${s.activeCompanyIds.map(cid => {
                const comp = s.companies[cid];
                let dis = false;
                if (t.id === 'SHARE_SUSPENDED' && comp.suspended) dis = true;
                if (t.id === 'SEBI_ASM_LOCK' && comp.asmLocked) dis = true;
                if (t.id === 'STOCK_SPLIT' && comp.price < 10) dis = true;
                if (t.id === 'HOSTILE_BLOCK' && !s.players.some(pl => pl.idx !== viewer.idx && pl.positions[cid].shares >= LOT_SIZE)) dis = true;
                if (t.targetType === 'company_owned' && viewer.positions[cid].shares <= 0) dis = true;
                const ofsPx = Math.max(5, Math.min(comp.price - 5, Math.round((comp.price * 0.85) / 5) * 5));
                if (t.id === 'OFS_DISCOUNT' && (comp.asmLocked || comp.availableShares < Math.round(comp.maxShares * 0.4) || viewer.cash < ofsPx * LOT_SIZE)) dis = true;
                const myShares = viewer.positions[cid].shares;
                const rivals = s.players.filter(pl => pl.idx !== viewer.idx && (pl.positions[cid]?.shares || 0) > 0)
                  .sort((a, b) => (b.positions[cid].shares) - (a.positions[cid].shares));
                const rivalTotal = rivals.reduce((sum, pl) => sum + pl.positions[cid].shares, 0);
                const topRival = rivals[0] || null;
                const isSharedBuff = ['RIGHTS_ISSUE', 'STOCK_SPLIT', 'QIP_ANCHOR'].includes(t.id);
                const rivalEdge = isSharedBuff && rivalTotal > myShares;
                const myEdge = isSharedBuff && myShares > 0 && myShares >= rivalTotal;
                const sub = t.id === 'OFS_DISCOUNT'
                  ? `OFS ₹${ofsPx} (Mkt ₹${comp.price})`
                  : t.id === 'TENDER_BUYBACK'
                    ? `Exit ₹${Math.max(comp.price + 5, Math.round((comp.price * 1.25) / 5) * 5)} · You ${formatShares(myShares)}`
                    : `₹${comp.price} · You: ${formatShares(myShares)}`;
                const rivalLine = topRival
                  ? `Rivals: ${formatShares(rivalTotal)} (${comp.chairmanIdx === topRival.idx ? '👑' : ''}${topRival.name} ${formatShares(topRival.positions[cid].shares)})`
                  : 'Rivals: 0';
                return `
                  <button onclick="UI.dispatchHumanAction({type:'PLAY_TRUMP', playerIdx:${viewer.idx}, cardUid:'${card.uid}', companyId:'${cid}'})" ${(!isMyTurn || dis) ? 'disabled' : ''}
                    class="p-2 rounded-lg border text-left disabled:opacity-35 ${myEdge ? 'bg-emerald-50 border-emerald-600/60' : rivalEdge ? 'bg-amber-50/90 border-rose-500/50' : 'bg-white/85 border-stone-900/20'}">
                    <div class="flex items-center justify-between gap-1">
                      <span class="text-xs font-extrabold truncate" style="color:${comp.color}">${comp.name}</span>
                      ${myEdge ? `<span class="text-[8px] px-1 rounded bg-emerald-700 text-white font-extrabold shrink-0">✓ Edge</span>` : rivalEdge ? `<span class="text-[8px] px-1 rounded bg-rose-700 text-white font-extrabold shrink-0">⚠ Rivals+</span>` : ''}
                    </div>
                    <div class="text-[9.5px] font-mono-num text-stone-700">${sub}</div>
                    <div class="text-[8.5px] font-mono-num ${rivalEdge ? 'text-rose-800 font-bold' : 'text-stone-500'} truncate">${rivalLine}</div>
                  </button>
                `;
              }).join('')}
            </div>
          `}
        </div>
      </div>
    `;
  },

  renderOptionExerciseModal() {
    const viewer = this.getViewer();
    const active = engine.getActivePlayer();
    const isMyTurn = !active.isAI && active.idx === viewer.idx && this.phase === 'trading';
    const opt = viewer.vault.options.find(o => o.id === this.optionModal.optionId);
    if (!opt) return '';
    const comp = engine.state.companies[opt.companyId];
    const held = viewer.positions[comp.id].shares;

    return `
      <div class="fixed inset-0 z-40 bg-black/75 flex items-center justify-center p-4" onclick="if(event.target===this) UI.closeOptionModal()">
        <div class="ledger-paper w-full max-w-[390px] rounded-2xl p-5 pl-8 border-2 border-[#C59B43] animate-pop-in">
          <div class="flex items-center justify-between">
            <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">🔒 Exercise Option</h3>
            <button onclick="UI.closeOptionModal()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>
          <p class="text-xs text-stone-700 mt-1">
            <b>${comp.name}</b> locked at <b>₹${opt.lockedPrice}</b> (Current Market: ₹${comp.price}, valid through P${opt.expiresRound}).
          </p>
          <div class="mt-4 grid grid-cols-2 gap-2">
            <button onclick="UI.dispatchHumanAction({type:'EXERCISE_OPTION', playerIdx:${viewer.idx}, optionId:'${opt.id}', mode:'buy', qty:25000})"
              ${(!isMyTurn || viewer.cash < opt.lockedPrice * LOT_SIZE) ? 'disabled' : ''}
              class="py-3 rounded-xl bg-[#194737] text-white font-extrabold text-xs disabled:opacity-40">
              BUY up to 25K @ ₹${opt.lockedPrice}
            </button>
            <button onclick="UI.dispatchHumanAction({type:'EXERCISE_OPTION', playerIdx:${viewer.idx}, optionId:'${opt.id}', mode:'sell', qty:${held}})"
              ${(!isMyTurn || held <= 0) ? 'disabled' : ''}
              class="py-3 rounded-xl bg-[#B83A3A] text-white font-extrabold text-xs disabled:opacity-40">
              SELL ${formatShares(held)} @ ₹${opt.lockedPrice}
            </button>
          </div>
        </div>
      </div>
    `;
  },

  renderIntelModal() {
    const im = this.intelModal;
    return `
      <div class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
        <div class="ledger-paper w-full max-w-[380px] rounded-2xl p-5 pl-8 border-2 border-purple-600 animate-pop-in">
          <div class="text-[10px] uppercase font-extrabold text-purple-800">👁️ Private Insider Peek</div>
          <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917] mt-0.5">${im.targetIcon} ${im.targetName}’s Secret Cards</h3>
          <div class="mt-3 grid grid-cols-2 gap-2">
            ${im.cards.map(c => {
              if (c.type === 'trump') {
                const t = TRUMP_DEFS[c.trumpId];
                return `<div class="p-3 rounded-xl bg-amber-100 border border-amber-500 text-center"><div class="text-xs font-extrabold">${t.title}</div><div class="text-[10px] text-amber-900 mt-1">${t.short}</div></div>`;
              }
              if (c.type === 'gold') {
                return `<div class="p-3 rounded-xl bg-amber-50 border-t-4 border-[#C59B43] text-center shadow"><div class="text-xs font-extrabold text-[#8A641E]">🥇 Gold Bullion</div><div class="text-lg font-mono-num font-extrabold ${c.pct > 0 ? 'text-emerald-700' : 'text-rose-700'}">${c.pct > 0 ? '+' : ''}${c.pct}%</div></div>`;
              }
              const comp = engine.state.companies[c.companyId];
              return `<div class="p-3 rounded-xl bg-white border-t-4 text-center shadow" style="border-top-color:${comp.color}"><div class="text-xs font-extrabold">${comp.name}</div><div class="text-lg font-mono-num font-extrabold ${c.delta > 0 ? 'text-emerald-700' : 'text-rose-700'}">${c.delta > 0 ? '+' : ''}₹${c.delta}</div></div>`;
            }).join('')}
          </div>
          ${im.verifiedRumor ? `
            <div class="mt-3 p-2.5 rounded-xl ${im.verifiedRumor.isBull ? 'bg-emerald-100 border-emerald-500 text-emerald-950' : 'bg-rose-100 border-rose-500 text-rose-950'} border-2 text-left">
              <div class="text-[9px] uppercase font-black tracking-wider">🔥 Hot Rumor Verified (Private Intel)</div>
              <div class="text-xs font-extrabold mt-0.5">${im.verifiedRumor.companyName}: ${im.verifiedRumor.outcomeTitle}</div>
              <div class="text-[10.5px] font-mono-num font-extrabold mt-0.5">Showdown Shock: ${im.verifiedRumor.delta > 0 ? '+' : ''}₹${im.verifiedRumor.delta}</div>
            </div>
          ` : ''}
          <button onclick="UI.closeIntelAndAdvance()" class="btn-brass mt-4 w-full py-2.5 rounded-xl font-extrabold text-xs uppercase">Got It — Continue Turn</button>
        </div>
      </div>
    `;
  },

  renderAnalyticsModal() {
    const s = engine.state;
    const viewer = this.getViewer();
    const nw = engine.getPlayerNetWorth(viewer);
    const overallRoi = ((nw - viewer.startingCash) / viewer.startingCash) * 100;
    const unreal = engine.getPlayerUnrealizedPnL(viewer);
    const real = engine.getPlayerRealizedPnL(viewer);

    return `
      <div class="fixed inset-0 z-50 bg-black/82 flex items-center justify-center p-3" onclick="if(event.target===this) UI.closeAnalytics()">
        <div class="ledger-paper w-full max-w-[430px] max-h-[90dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-[#C59B43] shadow-2xl animate-pop-in">
          <div class="flex items-center justify-between border-b border-stone-900/20 pb-2">
            <div>
              <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">📈 Portfolio & ROI Analytics</h3>
              <div class="text-[10px] font-mono-num text-stone-600">${viewer.icon} ${viewer.name} · Period ${s.period}/${s.config.totalPeriods}</div>
            </div>
            <button onclick="UI.closeAnalytics()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>

          <div class="mt-2.5 grid grid-cols-3 gap-1 p-1 rounded-xl bg-stone-900/10">
            <button onclick="UI.setAnalyticsTab('curve')" class="py-1.5 rounded-lg text-[10.5px] font-extrabold ${this.analyticsTab === 'curve' ? 'bg-[#194737] text-white shadow' : 'text-stone-700'}">📈 Net Worth</button>
            <button onclick="UI.setAnalyticsTab('mix')" class="py-1.5 rounded-lg text-[10.5px] font-extrabold ${this.analyticsTab === 'mix' ? 'bg-[#194737] text-white shadow' : 'text-stone-700'}">🍩 Mix & Sim</button>
            <button onclick="UI.setAnalyticsTab('stock')" class="py-1.5 rounded-lg text-[10.5px] font-extrabold ${this.analyticsTab === 'stock' ? 'bg-[#194737] text-white shadow' : 'text-stone-700'}">📊 Stocks</button>
          </div>

          ${this.analyticsTab === 'curve' ? `
            <div class="mt-3 grid grid-cols-2 gap-1.5 font-mono-num">
              <div class="p-2 rounded-lg bg-white/80 border border-stone-900/10">
                <div class="text-[8.5px] uppercase text-stone-500 font-bold">Total Net Worth</div>
                <div class="text-sm font-extrabold text-[#194737]">${formatINR(nw, true)}</div>
              </div>
              <div class="p-2 rounded-lg bg-white/80 border border-stone-900/10">
                <div class="text-[8.5px] uppercase text-stone-500 font-bold">Overall ROI</div>
                <div class="text-sm font-extrabold ${overallRoi >= 0 ? 'text-emerald-700' : 'text-rose-700'}">${overallRoi >= 0 ? '+' : ''}${overallRoi.toFixed(1)}%</div>
              </div>
              <div class="p-2 rounded-lg bg-white/80 border border-stone-900/10">
                <div class="text-[8.5px] uppercase text-stone-500 font-bold">Unrealized P&L</div>
                <div class="text-xs font-extrabold ${unreal >= 0 ? 'text-emerald-700' : 'text-rose-700'}">${unreal >= 0 ? '+' : ''}${formatINR(unreal, true)}</div>
              </div>
              <div class="p-2 rounded-lg bg-white/80 border border-stone-900/10">
                <div class="text-[8.5px] uppercase text-stone-500 font-bold">Realized P&L</div>
                <div class="text-xs font-extrabold ${real >= 0 ? 'text-emerald-700' : 'text-rose-700'}">${real >= 0 ? '+' : ''}${formatINR(real, true)}</div>
              </div>
            </div>

            <div class="mt-2.5 flex items-center justify-between text-[10px]">
              <span class="font-bold text-stone-600">Net Worth (Green) vs Cost Deployed (Gold)</span>
              <label class="flex items-center gap-1 font-bold text-stone-700 cursor-pointer">
                <input type="checkbox" ${this.analyticsShowLeader ? 'checked' : ''} onchange="UI.toggleAnalyticsLeader()" />
                Leader Overlay
              </label>
            </div>

            <div class="mt-1.5 rounded-xl bg-white/90 border border-stone-900/15 p-2">
              ${this.renderNetWorthChartSVG(viewer)}
            </div>
          ` : this.analyticsTab === 'mix' ? this.renderAllocationAndSimTab(viewer) : this.renderStockTimelineTab(viewer)}
        </div>
      </div>
    `;
  },


  // --- v5.6b: PORTFOLIO ALLOCATION DONUT + "MY HAND ONLY" SIMULATOR ---
  renderAllocationAndSimTab(viewer) {
    const s = engine.state;
    const segments = [];
    if (viewer.cash > 0) {
      segments.push({ id: 'CASH', name: 'Liquid Cash', color: '#15803D', val: viewer.cash, shares: 0 });
    }
    engine.getTradeableIds().forEach(cid => {
      const comp = s.companies[cid];
      const sh = viewer.positions[cid]?.shares || 0;
      if (sh > 0) {
        segments.push({ id: cid, name: comp.isGold ? '🥇 Gold Bullion' : comp.isIndex ? '📈 NIFTY 50' : comp.name, color: comp.color, val: sh * comp.price, shares: sh });
      }
    });
    const grossAssets = segments.reduce((sum, x) => sum + x.val, 0);
    segments.sort((a, b) => b.val - a.val);

    // SVG Donut using circumference = 100 (r = 15.915494) rotated -90deg
    let cumPct = 0;
    const donutCircles = grossAssets > 0 ? segments.map(seg => {
      const pct = (seg.val / grossAssets) * 100;
      const dash = `${pct.toFixed(2)} ${(100 - pct).toFixed(2)}`;
      const offset = (100 - cumPct).toFixed(2);
      cumPct += pct;
      return `<circle cx="21" cy="21" r="15.9155" fill="transparent" stroke="${seg.color}" stroke-width="6.2" stroke-dasharray="${dash}" stroke-dashoffset="${offset}"><title>${seg.name}: ${pct.toFixed(1)}%</title></circle>`;
    }).join('') : '';

    const equityPct = grossAssets > 0 ? Math.round((engine.getPlayerEquity(viewer) / grossAssets) * 100) : 0;
    const sim = engine.simulateHandOnly(viewer.idx);

    return `
      <!-- Portfolio Allocation Donut -->
      <div class="mt-2.5 p-2.5 rounded-xl bg-white/85 border border-stone-900/15">
        <div class="flex items-center justify-between mb-2">
          <span class="text-[10px] uppercase font-extrabold text-stone-600">🍩 Portfolio Allocation</span>
          <span class="text-[10px] font-mono-num font-bold text-stone-600">${equityPct}% Invested · ${100 - equityPct}% Cash</span>
        </div>
        <div class="flex items-center gap-3">
          <div class="relative w-[108px] h-[108px] shrink-0">
            <svg viewBox="0 0 42 42" class="w-full h-full -rotate-90">
              <circle cx="21" cy="21" r="15.9155" fill="transparent" stroke="rgba(28,25,23,0.08)" stroke-width="6.2" />
              ${donutCircles}
            </svg>
            <div class="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <div class="text-[8px] uppercase font-bold text-stone-500">Net Worth</div>
              <div class="text-[10.5px] font-mono-num font-extrabold text-[#194737]">${formatINR(engine.getPlayerNetWorth(viewer), true)}</div>
              ${viewer.loan > 0 ? `<div class="text-[7.5px] font-mono-num font-bold text-rose-700">−${formatINR(viewer.loan, true)}</div>` : ''}
            </div>
          </div>
          <div class="flex-1 min-w-0 space-y-1 max-h-[112px] overflow-y-auto pr-0.5">
            ${segments.length === 0 ? `<div class="text-[10.5px] text-stone-500">No assets yet.</div>` : segments.map(seg => {
              const pct = grossAssets > 0 ? (seg.val / grossAssets) * 100 : 0;
              return `
                <div class="flex items-center justify-between gap-1 text-[10px] font-mono-num">
                  <span class="flex items-center gap-1.5 truncate text-stone-800 font-bold">
                    <span class="w-2.5 h-2.5 rounded-sm shrink-0" style="background:${seg.color}"></span>
                    <span class="truncate">${seg.name}</span>
                  </span>
                  <span class="shrink-0 font-extrabold text-stone-900">${pct.toFixed(0)}% <span class="text-stone-500 font-semibold">(${formatINR(seg.val, true)})</span></span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>

      <!-- 🔮 "My Hand Only" Simulator -->
      ${sim ? `
        <div class="mt-2.5 p-2.5 rounded-xl bg-amber-50/90 border border-[#C59B43]/70">
          <div class="flex items-center justify-between">
            <span class="text-[10px] uppercase font-extrabold text-[#9A6E1C]">🔮 “My Hand Only” Simulator</span>
            <span class="text-[9px] font-bold text-stone-500">Private cards${s.config.macroEnabled ? ' + Macro' : ''} only</span>
          </div>
          <div class="mt-1.5 grid grid-cols-3 gap-1.5 font-mono-num text-center">
            <div class="p-1.5 rounded-lg bg-white border border-stone-900/10">
              <div class="text-[8px] uppercase font-bold text-stone-500">Now</div>
              <div class="text-[11px] font-extrabold text-stone-800">${formatINR(sim.currentNetWorth, true)}</div>
            </div>
            <div class="p-1.5 rounded-lg bg-white border border-stone-900/10">
              <div class="text-[8px] uppercase font-bold text-stone-500">Projected</div>
              <div class="text-[11px] font-extrabold text-[#194737]">${formatINR(sim.projNetWorth, true)}</div>
            </div>
            <div class="p-1.5 rounded-lg bg-white border border-stone-900/10">
              <div class="text-[8px] uppercase font-bold text-stone-500">Est. Delta</div>
              <div class="text-[11px] font-extrabold ${sim.diff >= 0 ? 'text-emerald-700' : 'text-rose-700'}">${sim.diff >= 0 ? '+' : ''}${formatINR(sim.diff, true)}</div>
            </div>
          </div>

          ${sim.marginInterest > 0 || sim.projShortPnL !== 0 ? `
            <div class="mt-1.5 flex flex-wrap gap-1.5 text-[9.5px] font-mono-num font-bold">
              ${sim.projShortPnL !== 0 ? `<span class="px-1.5 py-0.5 rounded bg-purple-100 text-purple-900">📉 Short Est: ${sim.projShortPnL >= 0 ? '+' : ''}${formatINR(sim.projShortPnL, true)}</span>` : ''}
              ${sim.marginInterest > 0 ? `<span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-900">🏦 Interest: −${formatINR(sim.marginInterest, true)}</span>` : ''}
            </div>
          ` : ''}

          <div class="mt-2 space-y-1 max-h-36 overflow-y-auto pr-0.5">
            ${sim.rows.length === 0 ? `<div class="text-[10px] text-stone-500 text-center py-2">Hold shares or price cards to preview settlement impact.</div>` : sim.rows.map(r => `
              <div class="flex items-center justify-between text-[10px] font-mono-num px-2 py-1 rounded bg-white/85 border border-stone-900/10">
                <div class="min-w-0 truncate pr-1">
                  <span class="font-extrabold" style="color:${r.color}">${r.isGold ? '🥇GLD' : r.isIndex ? '📈NFT' : r.id}</span>
                  ${r.shares > 0 ? `<span class="text-stone-600">(${formatShares(r.shares)})</span>` : `<span class="text-stone-400">(0)</span>`}
                  ${r.vetoSaved > 0 ? `<span class="text-[8.5px] text-amber-800 font-bold">⚖️−₹${r.vetoSaved}</span>` : ''}
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <span class="text-stone-600">₹${r.nowPrice}→<b class="${r.insolvent ? 'text-rose-700' : r.simPrice > r.nowPrice ? 'text-emerald-700' : r.simPrice < r.nowPrice ? 'text-rose-700' : 'text-stone-800'}">${r.insolvent ? '💥₹0' : `₹${r.simPrice}`}</b></span>
                  ${r.shares > 0 ? `<span class="px-1 rounded text-[9px] font-extrabold ${r.valDiff >= 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${r.valDiff >= 0 ? '+' : ''}${formatINR(r.valDiff, true)}</span>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
          <div class="mt-1.5 text-[9px] text-stone-500 italic">Does not include hidden rival cards — use this to sanity-check your own risk!</div>
        </div>
      ` : ''}
    `;
  },

  renderNetWorthChartSVG(viewer) {
    const s = engine.state;
    const hist = viewer.roundHistory;
    const leader = [...s.players].sort((a, b) => engine.getPlayerNetWorth(b) - engine.getPlayerNetWorth(a))[0];
    const lHist = leader.roundHistory;

    const W = 340, H = 165, padL = 44, padR = 12, padT = 14, padB = 22;
    const allVals = [
      ...hist.map(h => h.netWorth),
      ...hist.map(h => h.investedCost),
      ...(this.analyticsShowLeader ? lHist.map(h => h.netWorth) : [])
    ];
    const minV = 0;
    const maxV = Math.max(viewer.startingCash * 1.2, ...allVals);
    const maxR = Math.max(1, hist.length - 1);

    const xOf = i => padL + (i / maxR) * (W - padL - padR);
    const yOf = v => H - padB - ((v - minV) / (maxV - minV || 1)) * (H - padT - padB);
    const linePath = arr => arr.map((v, i) => `${i === 0 ? 'M' : 'L'}${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');

    return `
      <svg viewBox="0 0 ${W} ${H}" class="w-full h-auto block">
        ${[0, 0.5, 1].map(f => {
          const val = maxV * f;
          const y = yOf(val);
          return `
            <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(0,0,0,0.08)" stroke-dasharray="3 3" />
            <text x="${padL - 4}" y="${y + 3}" text-anchor="end" font-size="8" fill="#57534E" font-family="JetBrains Mono">${formatINR(val, true)}</text>
          `;
        }).join('')}

        ${this.analyticsShowLeader && leader.idx !== viewer.idx ? `
          <path d="${linePath(lHist.map(h => h.netWorth))}" fill="none" stroke="#9333EA" stroke-width="1.8" stroke-dasharray="4 3" />
        ` : ''}

        <path d="${linePath(hist.map(h => h.investedCost))}" fill="none" stroke="#C59B43" stroke-width="1.8" stroke-dasharray="2 2" />
        <path d="${linePath(hist.map(h => h.netWorth))}" fill="none" stroke="#15803D" stroke-width="2.6" />

        ${hist.map((h, i) => `
          <circle cx="${xOf(i)}" cy="${yOf(h.netWorth)}" r="3.5" fill="#15803D" stroke="#FFF" stroke-width="1.2">
            <title>P${h.round}: Net Worth ${formatINR(h.netWorth)}</title>
          </circle>
          <text x="${xOf(i)}" y="${H - 6}" text-anchor="middle" font-size="8" fill="#57534E" font-family="JetBrains Mono">P${h.round}</text>
        `).join('')}
      </svg>
    `;
  },

  renderStockTimelineTab(viewer) {
    const s = engine.state;
    const cid = this.analyticsStockId || s.activeCompanyIds[0];
    const comp = s.companies[cid];
    const pos = viewer.positions[cid];
    const avg = engine.getAvgBuyPrice(viewer, cid);
    const stockTrades = viewer.trades.filter(tr => tr.companyId === cid);

    const rounds = Object.keys(s.priceHistory).map(Number).sort((a, b) => a - b);
    const prices = rounds.map(r => s.priceHistory[r][cid]);

    const W = 340, H = 155, padL = 34, padR = 14, padT = 16, padB = 22;
    const maxP = Math.max(comp.startPrice + 40, ...prices, avg || 0);
    const maxR = Math.max(1, rounds.length - 1);
    const xOf = idx => padL + (idx / maxR) * (W - padL - padR);
    const yOf = p => H - padB - (p / (maxP || 1)) * (H - padT - padB);
    const path = prices.map((p, i) => `${i === 0 ? 'M' : 'L'}${xOf(i).toFixed(1)},${yOf(p).toFixed(1)}`).join(' ');

    return `
      <div class="mt-2.5 flex flex-wrap gap-1">
        ${engine.getTradeableIds().map(id => `
          <button onclick="UI.setAnalyticsStock('${id}')" class="px-2 py-1 rounded-lg text-[9.5px] font-extrabold text-white ${cid === id ? 'ring-2 ring-stone-900 scale-105' : 'opacity-65'}" style="background:${s.companies[id].color}">${id === 'GOLD' ? '🥇GOLD' : id}</button>
        `).join('')}
      </div>

      <div class="mt-2 p-2 rounded-lg bg-white/80 border border-stone-900/15 flex items-center justify-between text-xs font-mono-num">
        <span><b style="color:${comp.color}">${comp.name}</b> · Now ₹${comp.price}</span>
        <span>${pos.shares > 0 ? `Avg ₹${avg.toFixed(1)} (${formatShares(pos.shares)})` : 'Not Held'}</span>
      </div>

      <div class="mt-2 rounded-xl bg-white/90 border border-stone-900/15 p-2">
        <svg viewBox="0 0 ${W} ${H}" class="w-full h-auto block">
          ${[0, 0.5, 1].map(f => {
            const v = Math.round(maxP * f);
            const y = yOf(v);
            return `
              <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(0,0,0,0.08)" stroke-dasharray="3 3" />
              <text x="${padL - 4}" y="${y + 3}" text-anchor="end" font-size="8" fill="#57534E" font-family="JetBrains Mono">₹${v}</text>
            `;
          }).join('')}

          ${pos.shares > 0 ? `
            <line x1="${padL}" y1="${yOf(avg)}" x2="${W - padR}" y2="${yOf(avg)}" stroke="#C59B43" stroke-width="1.6" stroke-dasharray="4 3" />
            <text x="${W - padR}" y="${yOf(avg) - 3}" text-anchor="end" font-size="7.5" font-weight="800" fill="#9A6E1C">Avg ₹${avg.toFixed(1)}</text>
          ` : ''}

          <path d="${path}" fill="none" stroke="${comp.color}" stroke-width="2.5" />

          ${prices.map((p, i) => `
            <circle cx="${xOf(i)}" cy="${yOf(p)}" r="3.2" fill="${comp.color}" stroke="#FFF" stroke-width="1" />
            <text x="${xOf(i)}" y="${H - 6}" text-anchor="middle" font-size="8" fill="#57534E" font-family="JetBrains Mono">P${rounds[i]}</text>
          `).join('')}

          ${stockTrades.map(tr => {
            const rIdx = Math.min(rounds.length - 1, Math.max(0, tr.round - 1));
            const tx = xOf(rIdx);
            const ty = yOf(tr.price);
            const isBuy = tr.type === 'BUY';
            return `
              <circle cx="${tx}" cy="${ty}" r="6.5" fill="${isBuy ? '#15803D' : '#B83A3A'}" stroke="#FFF" stroke-width="1.2" />
              <text x="${tx}" y="${ty + 2.5}" text-anchor="middle" font-size="7" font-weight="800" fill="#FFF">${isBuy ? 'B' : 'S'}</text>
            `;
          }).join('')}
        </svg>
      </div>

      <div class="mt-2 max-h-28 overflow-y-auto space-y-1">
        ${stockTrades.length === 0 ? `<div class="text-center text-[10px] text-stone-500 py-2">No trades yet in ${comp.name}.</div>` :
          stockTrades.slice().reverse().map(tr => `
            <div class="flex items-center justify-between text-[10px] font-mono-num px-2 py-1 rounded bg-white/75 border border-stone-900/10">
              <span class="font-extrabold ${tr.type === 'BUY' ? 'text-emerald-700' : 'text-rose-700'}">${tr.type} ${formatShares(tr.qty)} @ ₹${tr.price}</span>
              <span class="text-stone-500">P${tr.round} · T${tr.turn}</span>
            </div>
          `).join('')
        }
      </div>
    `;
  },

  renderPeekModal(p) {
    const s = engine.state;
    const held = engine.getTradeableIds().filter(cid => p.positions[cid]?.shares > 0);
    return `
      <div class="fixed inset-0 z-[60] bg-black/75 flex items-center justify-center p-4" onclick="if(event.target===this) UI.closePeekModal()">
        <div class="ledger-paper w-full max-w-[400px] rounded-2xl p-5 pl-8 border-2 border-[#C59B43] animate-pop-in">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">${p.icon} ${p.name}</h3>
              <div class="text-[11px] font-semibold text-stone-600">${p.aiTag} · Rank #${engine.getPlayerRank(p.idx)}</div>
            </div>
            <button onclick="UI.closePeekModal()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>
          <div class="mt-2.5 grid ${p.loan > 0 ? 'grid-cols-3' : 'grid-cols-2'} gap-2 text-xs font-mono-num">
            <div class="p-2 rounded bg-white/75 border border-stone-900/10"><div class="text-[9px] uppercase text-stone-500 font-bold">Cash</div><div class="font-extrabold text-[#194737]">${formatINR(p.cash, true)}</div></div>
            ${p.loan > 0 ? `<div class="p-2 rounded bg-rose-50 border border-rose-300"><div class="text-[9px] uppercase text-rose-700 font-bold">Debt</div><div class="font-extrabold text-rose-700">−${formatINR(p.loan, true)}</div></div>` : ''}
            <div class="p-2 rounded bg-white/75 border border-stone-900/10"><div class="text-[9px] uppercase text-stone-500 font-bold">Net Worth</div><div class="font-extrabold text-[#1C1917]">${formatINR(engine.getPlayerNetWorth(p), true)}</div></div>
          </div>
          <div class="mt-3">
            <div class="text-[10px] uppercase font-bold text-stone-500 mb-1">Share Stacks</div>
            <div class="grid grid-cols-2 gap-1.5">
              ${held.length === 0 ? `<div class="col-span-2 text-xs text-stone-500">All Cash</div>` :
                held.map(cid => {
                  const comp = s.companies[cid];
                  const role = engine.getPlayerRole(p.idx, cid);
                  return `<div class="p-1.5 rounded bg-white/80 border-l-4" style="border-left-color:${comp.color}"><div class="text-xs font-extrabold">${comp.name} ${role === 'chairman' ? '👑' : role === 'director' ? '🏅' : role === 'vp' ? '🎖️' : ''}</div><div class="text-[10.5px] font-mono-num font-bold text-stone-700">${formatShares(p.positions[cid].shares)}</div></div>`;
                }).join('')
              }
            </div>
          </div>
          ${p.recentMoves.length > 0 ? `<div class="mt-3 pt-2 border-t border-stone-900/15"><div class="text-[10px] uppercase font-bold text-stone-500 mb-1">Recent Moves</div>${p.recentMoves.slice(0, 5).map(m => `<div class="text-[10.5px] text-stone-700">• ${m}</div>`).join('')}</div>` : ''}
        </div>
      </div>
    `;
  },

  renderShareSheetModal() {
    const s = engine.state;
    const ranked = [...s.players].sort((a, b) => engine.getPlayerNetWorth(b) - engine.getPlayerNetWorth(a));
    return `
      <div class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-3" onclick="if(event.target===this) UI.closeShareSheet()">
        <div class="ledger-paper w-full max-w-[430px] max-h-[88dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-[#C59B43] shadow-2xl animate-pop-in">
          <div class="w-16 h-2 bg-gradient-to-b from-[#E2C070] to-[#9A6E1C] rounded-full mx-auto mb-2"></div>
          <div class="flex items-center justify-between border-b-2 border-stone-900/20 pb-2">
            <div>
              <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">Official Share Sheet</h3>
              <div class="text-[10px] font-mono-num text-stone-600">Period ${s.period}/${s.config.totalPeriods} · ${s.activeCompanyIds.length} Companies · All in ₹</div>
            </div>
            <button onclick="UI.closeShareSheet()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>
          <div class="mt-3 overflow-x-auto">
            <table class="w-full text-[9.5px] font-mono-num border-collapse">
              <thead><tr class="border-b border-stone-900/25 text-stone-600"><th class="text-left py-1">Per</th>${engine.getTradeableIds().map(cid => `<th class="text-right py-1" style="color:${s.companies[cid].color}">${cid === 'GOLD' ? '🥇GLD' : cid === 'NIFTY' ? '📈NFT' : cid}</th>`).join('')}</tr></thead>
              <tbody>
                <tr class="border-b border-stone-900/15 bg-white/50"><td class="py-1 font-bold text-stone-500">5R</td>${engine.getTradeableIds().map(cid => `<td class="text-right py-1"><div class="inline-block">${this.renderMiniSparklineSVG(cid, s.companies[cid].color, 34, 13)}</div></td>`).join('')}</tr>
                <tr class="border-b border-stone-900/10"><td class="py-1 font-bold">IPO</td>${engine.getTradeableIds().map(cid => `<td class="text-right py-1">₹${s.companies[cid].startPrice}</td>`).join('')}</tr>
                ${s.ledgerHistory.map(row => `<tr class="border-b border-stone-900/10"><td class="py-1 font-bold">P${row.period}</td>${engine.getTradeableIds().map(cid => { const r = row.prices[cid] || { close: s.companies[cid].price, delta: 0 }; return `<td class="text-right py-1 font-bold ${r.delta > 0 ? 'text-emerald-800' : r.delta < 0 ? 'text-rose-800' : ''}">₹${r.close}</td>`; }).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="mt-4 space-y-1.5">
            <div class="text-[10px] uppercase font-extrabold text-[#194737]">Shareholders & Net Worth</div>
            ${ranked.map((p, idx) => `
              <div class="p-2 rounded-lg bg-white/75 border border-stone-900/15">
                <div class="flex items-center justify-between text-xs"><span class="font-extrabold">#${idx + 1} ${p.icon} ${p.name}</span><span class="font-mono-num font-extrabold text-[#194737]">${formatINR(engine.getPlayerNetWorth(p))}</span></div>
                <div class="text-[10px] font-mono-num text-stone-600">Cash: ${formatINR(p.cash, true)} · Equity: ${formatINR(engine.getPlayerEquity(p), true)}${p.loan > 0 ? ` · <span class="text-rose-700 font-bold">Debt: −${formatINR(p.loan, true)}</span>` : ''}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  renderShowdownOverlay() {
    const sd = this.showdown;
    const s = engine.state;
    const isGold = !!sd.isGoldStep;
    const cid = isGold ? 'GOLD' : s.activeCompanyIds[sd.compIdx];
    const comp = s.companies[cid];
    const totalSteps = s.activeCompanyIds.length + (s.config.goldEnabled ? 1 : 0);
    const revealed = sd.cards.slice(0, sd.revealedCount);
    const runningNet = isGold
      ? revealed.reduce((sum, x) => sum + x.pct, 0)
      : revealed.reduce((sum, x) => sum + this._getCardEffectiveDelta(x, sd.vetoedMap), 0);
    const macroAdj = s.config.macroEnabled && s.currentMacro
      ? (isGold ? getMacroGoldPct(s.currentMacro) : getMacroDeltaForStock(s.currentMacro, comp))
      : 0;
    const flashAdj = (!isGold && s.currentFlashNews && s.currentFlashNews.companyId === cid)
      ? s.currentFlashNews.delta
      : 0;
    const rumorObj = (!isGold && s.config.rumorsEnabled && s.activeRumors && s.activeRumors[cid]) ? s.activeRumors[cid] : null;
    const viewerIdx = this.getViewer()?.idx ?? 0;
    const rumorKnown = !!(rumorObj && (sd.stage === 'settled' || rumorObj.verifiedBy.includes(viewerIdx)));
    const rumorAdj = rumorKnown ? rumorObj.delta : 0;
    const hv = sd.activeHumanVeto;
    const settledRes = sd.stage === 'settled' ? sd.results.find(r => r.id === cid) : null;

    // Live projected settlement price & per-holder P&L impact
    const baseOpen = settledRes ? settledRes.open : comp.openPrice;
    let totalDisplayNet = runningNet + macroAdj + flashAdj + rumorAdj;
    let effNet = totalDisplayNet;
    let isCapped = false;
    let isBankrupt = false;
    let projClose = baseOpen;
    let longPerShareDelta = 0;

    if (comp.suspended) {
      effNet = 0;
      projClose = baseOpen;
      longPerShareDelta = 0;
    } else if (isGold) {
      const rawGoldDelta = Math.round((baseOpen * totalDisplayNet / 100) / 5) * 5;
      projClose = settledRes ? settledRes.close : Math.max(GOLD_DEF.minPrice, baseOpen + rawGoldDelta);
      longPerShareDelta = projClose - baseOpen;
    } else {
      if (comp.circuitBreaker && Math.abs(effNet) > 15) {
        effNet = Math.max(-15, Math.min(15, effNet));
        isCapped = true;
      }
      isBankrupt = settledRes ? !!settledRes.insolvent : (baseOpen + effNet <= 0);
      projClose = settledRes ? settledRes.close : (isBankrupt ? 0 : baseOpen + effNet);
      longPerShareDelta = isBankrupt ? -baseOpen : (projClose - baseOpen);
    }

    const holderList = (Array.isArray(sd.holderSnap) ? sd.holderSnap : this._captureShowdownHolders(cid, isGold))
      .map(h => {
        const slTriggered = !isGold && !comp.suspended && h.hasStopLoss && effNet <= -15;
        const longImpact = slTriggered ? 0 : (h.shares * longPerShareDelta);
        const settlePx = isBankrupt ? 0 : projClose;
        const shortImpact = (h.shorts || []).reduce((sum, sh) => sum + (sh.shortPrice - settlePx) * sh.qty, 0);
        const totalImpact = longImpact + shortImpact;
        return { ...h, slTriggered, totalImpact };
      })
      .sort((a, b) => ((b.shares + b.shortQty) - (a.shares + a.shortQty)) || (a.idx - b.idx));

    return `
      <div class="showdown-backdrop fixed inset-0 z-40 flex items-center justify-center p-3">
        <div class="modal-showdown theme-showdown-card w-full max-w-[425px] rounded-2xl border-2 border-[#C59B43] p-4 shadow-2xl animate-pop-in">
          <div class="flex flex-wrap items-center justify-between gap-1.5 pb-2 border-b border-white/15">
            ${this.renderSpeedPills()}
            <div class="flex items-center gap-1">
              <button onclick="Playback.togglePause()" class="px-2 py-0.5 rounded text-[10px] font-extrabold ${Playback.paused ? 'bg-amber-400 text-[#1C1917]' : 'bg-white/15 text-white'}">${Playback.paused ? '▶ Play' : '⏸ Pause'}</button>
              <button onclick="Playback.toggleStepMode()" class="px-2 py-0.5 rounded text-[10px] font-extrabold ${Playback.stepMode ? 'bg-emerald-500 text-[#1C1917]' : 'bg-white/15 text-white'}">✋ Step</button>
              ${!hv ? `<button onclick="Playback.triggerNext()" class="px-2 py-0.5 rounded text-[10px] font-extrabold ${Playback.waitingForStep ? 'bg-[#E2C070] text-[#1C1917] animate-pulse' : 'bg-white/20 text-white'}">Next ⏭</button>` : ''}
              ${(!hv && !isGold) ? `<button onclick="UI.skipToMyVeto()" class="px-2 py-0.5 rounded bg-[#C59B43] text-[#1C1917] text-[10px] font-extrabold" title="Fast-forward to your next Veto or Half-Shield">⏩ My Veto</button>` : ''}
              <button onclick="UI.instantSettleShowdown()" class="px-2 py-0.5 rounded bg-rose-700/85 text-[10px] font-extrabold text-white">⚡ Settle</button>
            </div>
          </div>

          ${(s.period === 1 && s.config.coachEnabled && !this.coachDismissed && this.coachStep === 3) ? `
            <div class="mt-2 p-2.5 rounded-xl bg-amber-950/90 border border-[#E2C070] text-[10.5px] text-[#FFF3CE] flex items-start justify-between gap-2">
              <div class="leading-snug">
                <b class="text-[#FFE58F]">🎓 Coach 4/4 · Showdown & Vetoes:</b> Cards flip here! <b>🎖️ VP</b> halves 1 own card, <b>🏅 Director</b> cancels 1 own card, and <b>👑 Sole Chairman</b> cancels <b>ANY</b> card (ties = Hung Board). Tap <b>⏩ My Veto</b> anytime to jump straight to your vetoes!
              </div>
              <button onclick="UI.skipCoach()" class="px-2 py-1 rounded bg-[#C59B43] text-[#1C1917] text-[9.5px] font-extrabold shrink-0">Got It ✓</button>
            </div>
          ` : ''}

          <div class="mt-2.5 flex items-center justify-between">
            <div>
              <div class="text-[9.5px] font-bold uppercase tracking-widest text-[#E2C070]">${isGold ? `🥇 Safe-Haven Bullion · Step ${sd.compIdx + 1}/${totalSteps}` : `Company ${sd.compIdx + 1} of ${totalSteps}`} · ${sd.stage.toUpperCase()}</div>
              <div class="flex items-center gap-2 mt-0.5">
                <span class="w-3.5 h-3.5 rounded-full border border-white/40" style="background:${comp.color}"></span>
                <h3 class="font-serif-heritage text-xl font-extrabold text-[#F7F2E7]">${isGold ? '🥇 ' : ''}${comp.name}</h3>
                ${comp.hungBoard ? `<span class="px-1.5 py-0.5 rounded bg-amber-500/25 border border-amber-300/60 text-[8.5px] font-extrabold text-amber-200 uppercase">🏛️ Hung Board</span>` : ''}
              </div>
            </div>
            <div class="text-right font-mono-num">
              <div class="text-xs text-white/75">Open: ₹${baseOpen} → <b class="text-[#FFE58F]">${isBankrupt ? '₹0💥' : `₹${projClose}`}</b></div>
              <div class="text-base font-extrabold ${effNet > 0 ? 'text-emerald-300' : effNet < 0 ? 'text-rose-300' : 'text-white/80'}">
                ${comp.suspended ? '❄️ FROZEN' : isGold ? `Net: ${effNet >= 0 ? '+' : ''}${effNet}%` : `Net: ${effNet >= 0 ? '+' : ''}₹${effNet}${isCapped ? ' ⚡' : ''}`}
              </div>
            </div>
          </div>

          ${macroAdj !== 0 && !comp.suspended ? `
            <div class="mt-1.5 px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-300/45 text-[10px] font-bold text-[#FFE596] flex items-center justify-between">
              <span>📰 ${s.currentMacro.title}</span>
              <span class="font-mono-num">${macroAdj > 0 ? '+' : ''}${isGold ? `${macroAdj}%` : `₹${macroAdj}`}</span>
            </div>
          ` : ''}

          ${flashAdj !== 0 && !comp.suspended ? `
            <div class="mt-1 px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-300/45 text-[10px] font-bold text-rose-100 flex items-center justify-between">
              <span class="truncate">📣 ${s.currentFlashNews.title}</span>
              <span class="font-mono-num shrink-0">${flashAdj > 0 ? '+' : ''}₹${flashAdj}</span>
            </div>
          ` : ''}

          ${rumorObj && !comp.suspended ? `
            <div class="mt-1 px-2.5 py-1 rounded-lg ${rumorKnown ? (rumorObj.isBull ? 'bg-emerald-600/30 border-emerald-300/60 text-emerald-100' : 'bg-rose-600/35 border-rose-300/60 text-rose-100') : 'bg-amber-600/25 border-amber-300/55 text-amber-100'} border text-[10px] font-bold flex items-center justify-between gap-2">
              <span class="truncate">${rumorKnown ? `${rumorObj.isBull ? '🚀' : '🚨'} RUMOR: ${rumorObj.outcomeTitle}` : `🔥 HOT RUMOR: Unverified (+₹20 / −₹30)`}</span>
              <span class="font-mono-num shrink-0 font-extrabold">${rumorKnown ? `${rumorObj.delta > 0 ? '+' : ''}₹${rumorObj.delta}` : '???'}</span>
            </div>
          ` : ''}

          <!-- 💼 Live Holder Stakes & P&L Impact Strip (v5.9s) -->
          <div class="showdown-stakes-box mt-2">
            <div class="flex items-center justify-between text-[9px] uppercase tracking-wider font-extrabold text-[#E2C070] mb-1">
              <span>💼 Active Stakes (${holderList.length})</span>
              <span class="font-mono-num text-white/75">${comp.suspended ? '❄️ Frozen' : isBankrupt ? '💥 Wipeout Risk' : isCapped ? '⚡ ±₹15 Cap' : `Live Impact @ ₹${projClose}`}</span>
            </div>
            ${holderList.length === 0 ? `
              <div class="text-[10px] text-white/55 py-0.5">No players hold shares in ${comp.name}.</div>
            ` : `
              <div class="grid grid-cols-2 gap-1 max-h-24 overflow-y-auto pr-0.5">
                ${holderList.map(h => {
                  const impCls = h.totalImpact > 0 ? 'text-emerald-300' : h.totalImpact < 0 ? 'text-rose-300' : 'text-white/65';
                  const impTxt = h.slTriggered
                    ? '🛡️ Safe'
                    : h.totalImpact === 0
                      ? '₹0'
                      : `${h.totalImpact > 0 ? '+' : ''}${formatINR(h.totalImpact, true)}`;
                  const roleTag = h.role === 'chairman' ? '👑' : h.role === 'director' ? 'D' : h.role === 'vp' ? 'VP' : h.isProxy ? '⚖️' : '';
                  const qtyTag = h.shares > 0
                    ? `${formatShares(h.shares)}${h.shortQty > 0 ? ` · 📉${formatShares(h.shortQty)}` : ''}`
                    : h.shortQty > 0
                      ? `📉${formatShares(h.shortQty)}`
                      : 'Proxy';
                  return `
                    <div class="showdown-stake-pill ${h.idx === 0 ? 'is-you' : ''} flex items-center justify-between gap-1 text-[9.5px] font-mono-num">
                      <span class="truncate text-[#F7F2E7] font-bold">${h.icon} ${h.name}${roleTag ? ` <span class="text-[#FFE58F]">${roleTag}</span>` : ''}</span>
                      <span class="shrink-0 text-right leading-tight">
                        <span class="text-white/70 text-[8.5px]">${qtyTag}</span>
                        <span class="font-extrabold ${impCls} ml-0.5">${impTxt}</span>
                      </span>
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>

          ${sd.stage === 'intro' ? `
            <div class="my-6 text-center animate-fade-in">
              <div class="text-xs uppercase tracking-widest text-white/60">Preparing Reveal</div>
              <div class="mt-1 font-mono-num text-2xl font-extrabold text-[#E2C070]">Opening ₹${baseOpen}</div>
              <div class="mt-1 text-xs text-white/75">${sd.cards.length} ${isGold ? 'bullion' : 'price'} card${sd.cards.length === 1 ? '' : 's'} in play ${comp.circuitBreaker ? '· ⚡ ±₹15 CAP' : ''}</div>
            </div>
          ` : comp.suspended ? `
            <div class="my-5 text-center"><div class="inline-block px-4 py-1.5 rounded border-2 border-[#E2C070] bg-[#B83A3A] text-white font-extrabold text-sm animate-stamp">❄️ PRICE FROZEN</div></div>
          ` : `
            <div class="mt-2.5 grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-0.5">
              ${revealed.length === 0 ? `<div class="col-span-2 text-center text-xs text-white/60 py-4">No ${isGold ? 'bullion' : 'price'} cards held for ${comp.name}.</div>` :
                revealed.map((card, idx) => {
                  const vetoInfo = sd.vetoedMap[card.uid];
                  const canHumanVeto = !isGold && !!hv && !vetoInfo && (hv.role === 'chairman' || hv.role === 'proxy' || card.playerIdx === hv.playerIdx) && (hv.role !== 'vp' || getVpHalvedDelta(card.delta) !== card.delta);
                  const isNewest = idx === revealed.length - 1 && sd.stage === 'flipping';
                  const val = isGold ? card.pct : card.delta;
                  return `
                    <button onclick="${canHumanVeto ? `UI.submitShowdownVeto('${card.uid}')` : ''}" ${!canHumanVeto ? 'disabled' : ''}
                      class="playing-card ${isGold ? 'playing-card-gold' : ''} relative rounded-xl p-2.5 text-left ${isNewest ? 'animate-card-flip ring-2 ring-[#E2C070]' : ''} ${canHumanVeto ? 'ring-2 ring-amber-400 cursor-pointer' : ''}">
                      <div class="text-[10px] font-bold text-stone-700 truncate">${card.icon} ${card.playerName}</div>
                      <div class="text-lg font-extrabold font-mono-num ${card.isDecoy ? 'text-stone-500' : val > 0 ? 'text-emerald-800' : 'text-rose-800'}">${card.isDecoy ? '🎭 ₹0' : `${val > 0 ? '+' : ''}${isGold ? `${val}%` : `₹${val}`}`}</div>
                      ${card.isDecoy ? `<div class="text-[8px] font-extrabold text-amber-800 uppercase">Ascension Decoy</div>` : ''}
                      ${vetoInfo ? `<div class="absolute inset-0 bg-black/45 rounded-xl flex items-center justify-center p-1"><span class="px-2 py-0.5 ${vetoInfo.halved ? 'bg-amber-700' : 'bg-[#B83A3A]'} border border-white/60 text-white text-[8.5px] font-extrabold rounded text-center animate-stamp">${vetoInfo.halved ? `🛡️ HALF (VP) → ${vetoInfo.newDelta >= 0 ? '+' : ''}₹${vetoInfo.newDelta}` : `VETOED (${vetoInfo.role.toUpperCase()})`}</span></div>` : ''}
                    </button>
                  `;
                }).join('')
              }
            </div>
            ${sd.vetoBanner ? `
              <div class="mt-2.5 p-2.5 rounded-xl bg-[#2C1E16] border border-[#C59B43]/70 text-xs text-[#FFF3CE] font-semibold">
                ${sd.vetoBanner}
                ${hv ? `<button onclick="UI.submitShowdownVeto(null)" class="relative overflow-hidden mt-2 w-full py-1.5 rounded bg-white/15 font-bold text-white">${this.iosTapticOverlay()}Keep All Cards</button>` : ''}
              </div>
            ` : ''}
          `}

          ${settledRes ? `
            <div class="mt-2.5 pt-2 border-t border-white/15 space-y-1 animate-fade-in">
              <div class="flex items-center justify-between">
                <div class="text-xs font-semibold text-white/80">
                  ${settledRes.insolvent ? '💥 BANKRUPT — Reset to ₹20' : settledRes.capped ? '⚡ Capped by SEBI Circuit Breaker' : 'Price Peg Settled'}
                </div>
                <div class="font-mono-num text-base font-extrabold text-[#E2C070]">₹${settledRes.open} → ₹${settledRes.close}</div>
              </div>
              ${settledRes.shortNotes.map(sn => `<div class="text-[10px] text-purple-200 font-mono-num">📉 ${sn}</div>`).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    `;
  },

  renderGazetteModal() {
    const s = engine.state;
    const results = this.gazette;
    const ranked = [...s.players].sort((a, b) => engine.getPlayerNetWorth(b) - engine.getPlayerNetWorth(a));
    return `
      <div class="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-3">
        <div class="modal-gazette ledger-paper w-full max-w-[420px] max-h-[88dvh] overflow-y-auto rounded-2xl p-5 pl-8 border-2 border-[#C59B43] animate-pop-in">
          <div class="text-center border-b-2 border-stone-900 pb-2">
            <div class="text-[9px] uppercase tracking-[0.25em] font-bold text-stone-600">End of Bargain Period ${s.period}</div>
            <h2 class="font-serif-heritage text-2xl font-extrabold text-[#1C1917]">Dalal Street Gazette</h2>
          </div>
          ${(() => {
            const wire = engine.buildRoundWireSummary(results);
            if (!wire) return '';
            const wCls = wire.tone === 'crash'
              ? 'bg-rose-950 text-rose-50 border-rose-500'
              : wire.tone === 'rally'
                ? 'bg-emerald-950 text-emerald-50 border-emerald-400'
                : 'bg-[#1C1917] text-[#FFF3CE] border-[#C59B43]';
            return `
              <div class="mt-2.5 p-2.5 rounded-xl border-2 ${wCls} shadow space-y-1">
                <div class="text-[8.5px] uppercase tracking-[0.2em] font-black text-[#E2C070]">📡 DALAL STREET BREAKING WIRE</div>
                <div class="text-xs font-extrabold leading-snug">${wire.headline}</div>
                ${wire.bullets.length > 0 ? `<div class="space-y-0.5 pt-0.5">${wire.bullets.map(b => `<div class="text-[9.5px] opacity-90">${b}</div>`).join('')}</div>` : ''}
              </div>
            `;
          })()}
          ${s.config.macroEnabled && s.currentMacro ? `
            <div class="mt-2 px-2.5 py-1.5 rounded-lg bg-amber-100/90 border border-amber-500/50 text-[10.5px] font-bold text-amber-950">
              📰 ${s.currentMacro.icon} ${s.currentMacro.title} (${getMacroEffectSummary(s.currentMacro, s.config.goldEnabled)})
            </div>
          ` : ''}
          <div class="mt-2.5 space-y-1">
            ${results.map(r => `
              <div class="flex items-center justify-between text-xs font-mono-num py-1 border-b border-stone-900/10">
                <span class="font-bold">${r.isGold ? '🥇 ' : r.isIndex ? '📈 ' : ''}${r.name} ${r.suspended ? '<span class="text-[9px] text-amber-700">[FROZEN]</span>' : r.insolvent ? '<span class="text-[9px] text-rose-700">[BANKRUPT]</span>' : r.capped ? '<span class="text-[9px] text-purple-700">[±15 CAP]</span>' : (r.isGold || r.isIndex) ? `<span class="text-[9px] text-sky-800">[${r.netPct >= 0 ? '+' : ''}${r.netPct}%]</span>` : ''}</span>
                <span>₹${r.open} → <b class="${r.delta > 0 ? 'text-emerald-800' : r.delta < 0 ? 'text-rose-800' : ''}">₹${r.close}</b></span>
              </div>
            `).join('')}
          </div>
          ${s.lastDelistEvents && s.lastDelistEvents.length > 0 ? `
            <div class="mt-2 p-2 rounded-xl bg-purple-50 border border-purple-400 space-y-0.5">
              <div class="text-[9px] uppercase font-extrabold text-purple-900">🔄 Delisting & Fresh IPO</div>
              ${s.lastDelistEvents.map(d => `<div class="text-[10px] font-bold text-purple-950"><b>${d.oldName}</b> delisted after 2nd bust → Fresh IPO: <b>${d.newName}</b> @ ₹${d.ipoPrice}!</div>`).join('')}
            </div>
          ` : ''}
          ${s.lastSectorBonuses && s.lastSectorBonuses.length > 0 ? `
            <div class="mt-2 p-2 rounded-xl bg-emerald-50 border border-emerald-400/70 space-y-0.5">
              <div class="text-[9px] uppercase font-extrabold text-emerald-900">🏭 Sector Synergy Dividends (+₹20K)</div>
              ${s.lastSectorBonuses.map(b => `<div class="text-[10px] font-semibold text-emerald-950">${b.icon} <b>${b.playerName}</b> · ${b.sectorIcon} ${b.sector} (${b.stocks.join(' + ')}) → <b>+${formatINR(b.amount, true)}</b></div>`).join('')}
            </div>
          ` : ''}
          ${s.lastMaBuyouts && s.lastMaBuyouts.length > 0 ? `
            <div class="mt-2 p-2 rounded-xl bg-sky-50 border border-sky-500/70 space-y-0.5">
              <div class="text-[9px] uppercase font-extrabold text-sky-900">🤝 Forced M&amp;A Buyout &amp; Takeover Bonus</div>
              ${s.lastMaBuyouts.map(ma => `<div class="text-[10px] font-semibold text-sky-950"><b>${ma.acquirerName}</b> acquired distressed <b>${ma.targetName}</b> @ ₹${ma.buyoutPrice}/sh${ma.bonusWinners.length > 0 ? ` · Bonus: ${ma.bonusWinners.join(', ')}` : ''}${ma.freshIpoName ? ` → Fresh IPO: <b>${ma.freshIpoName}</b> @ ₹${ma.freshIpoPrice}` : ''}</div>`).join('')}
            </div>
          ` : ''}
          ${(() => {
            const rumHits = results.filter(r => r && r.rumorNote);
            if (rumHits.length === 0) return '';
            return `
              <div class="mt-2 p-2 rounded-xl bg-amber-50 border border-amber-500/70 space-y-0.5">
                <div class="text-[9px] uppercase font-extrabold text-amber-950">🔥 Hot Rumors &amp; Auditor Verdicts</div>
                ${rumHits.map(r => `<div class="text-[10px] font-semibold text-amber-950"><b>${r.name}:</b> ${r.rumorNote}</div>`).join('')}
              </div>
            `;
          })()}
          ${s.lastContagionEvents && s.lastContagionEvents.length > 0 ? `
            <div class="mt-2 p-2 rounded-xl bg-amber-50 border border-amber-500/70 space-y-0.5">
              <div class="text-[9px] uppercase font-extrabold text-amber-950">🦠 Sector Contagion & Halo</div>
              ${s.lastContagionEvents.map(c => `<div class="text-[10px] font-semibold text-amber-950"><b>${c.sourceName}</b> → <b>${c.peerName}</b> (${c.sector}) <b>${c.delta > 0 ? '+' : ''}₹${c.delta}</b></div>`).join('')}
            </div>
          ` : ''}
          ${s.lastCapitalCalls && s.lastCapitalCalls.length > 0 ? `
            <div class="mt-2 p-2 rounded-xl bg-rose-50 border border-rose-400 space-y-0.5">
              <div class="text-[9px] uppercase font-extrabold text-rose-900">⚠️ Distressed Capital Calls (A5)</div>
              ${s.lastCapitalCalls.map(n => `<div class="text-[10px] font-semibold text-rose-950">${n}</div>`).join('')}
            </div>
          ` : ''}
          ${s.lastWealthTaxNotes && s.lastWealthTaxNotes.length > 0 ? `
            <div class="mt-2 p-2 rounded-xl bg-orange-50 border border-orange-400 space-y-0.5">
              <div class="text-[9px] uppercase font-extrabold text-orange-900">💸 Idle-Cash Wealth Tax (A10)</div>
              ${s.lastWealthTaxNotes.map(n => `<div class="text-[10px] font-semibold text-orange-950">${n}</div>`).join('')}
            </div>
          ` : ''}
          ${s.lastMarginNotes && s.lastMarginNotes.length > 0 ? `
            <div class="mt-2.5 p-2 rounded-xl bg-rose-50 border border-rose-300 space-y-0.5">
              <div class="text-[9px] uppercase font-extrabold text-rose-800">🏦 Margin Interest & Calls</div>
              ${s.lastMarginNotes.map(n => `<div class="text-[10px] font-semibold text-rose-950">${n}</div>`).join('')}
            </div>
          ` : ''}
          <div class="mt-3">
            <div class="text-[10px] uppercase font-extrabold text-stone-500 mb-1">Leaderboard</div>
            ${ranked.map((p, i) => `<div class="flex items-center justify-between text-xs py-0.5"><span class="font-bold">#${i + 1} ${p.icon} ${p.name}</span><span class="font-mono-num font-extrabold text-[#194737]">${formatINR(engine.getPlayerNetWorth(p), true)}</span></div>`).join('')}
          </div>
          ${(() => {
            const h0 = s.players[0];
            const h0Nw = h0 ? engine.getPlayerNetWorth(h0) : 0;
            const target = s.config.endlessTarget || 50000000;
            if (s.config.endlessMode) {
              if (h0Nw >= target) {
                return `<button onclick="UI.nextAfterGazette(true)" class="btn-brass mt-4 w-full py-3 rounded-xl font-extrabold text-xs uppercase">🏆 ₹5 Cr Target Hit — Claim Endless Victory →</button>`;
              }
              if (h0Nw <= 0) {
                return `<button onclick="UI.nextAfterGazette(true)" class="mt-4 w-full py-3 rounded-xl bg-rose-700 text-white font-extrabold text-xs uppercase">💥 Wiped Out — View Final Ledger →</button>`;
              }
              return `
                <div class="mt-4 space-y-1.5">
                  <button onclick="UI.nextAfterGazette(false)" class="btn-brass w-full py-3 rounded-xl font-extrabold text-xs uppercase">
                    ♾️ Deal Period ${s.period + 1} (Wave ${Math.floor(s.period / 5) + 1}) →
                  </button>
                  <button onclick="UI.nextAfterGazette(true)" class="w-full py-2 rounded-xl bg-stone-900/12 text-stone-800 font-extrabold text-[11px]">
                    💰 Cash Out & Retire Now (${formatINR(h0Nw, true)})
                  </button>
                </div>
              `;
            }
            return `
              <button onclick="UI.nextAfterGazette()" class="btn-brass mt-4 w-full py-3 rounded-xl font-extrabold text-xs uppercase">
                ${s.period >= s.config.totalPeriods ? 'Crown Dalal Street Tycoon →' : `Deal Period ${s.period + 1} Cards →`}
              </button>
            `;
          })()}
        </div>
      </div>
    `;
  },

  // --- M3 + v5.10a: ZERO-CLUTTER TABBED ENDGAME (2-COL ON DESKTOP/TABLET, 3-TAB ON MOBILE) ---
  renderEndgameScreen() {
    const s = engine.state;
    const ranked = [...s.players].sort((a, b) => engine.getPlayerNetWorth(b) - engine.getPlayerNetWorth(a));
    const winner = ranked[0];
    const human = s.players[0];
    const humanRank = ranked.findIndex(p => p.idx === human.idx) + 1;
    const humanNw = engine.getPlayerNetWorth(human);
    const humanRoi = ((humanNw - human.startingCash) / human.startingCash) * 100;
    const m = s.matchMetrics || {};
    const unlockedNow = AchievementEngine.sessionUnlocked.map(id => ACHIEVEMENT_MAP[id]).filter(Boolean);
    const awards = engine.computeMatchAwards();
    const mvpTrade = engine.computeMvpTrade(0);
    const turningPoint = s.stats?.turningPoint || null;
    const isMogulRank = StorageManager.isRankUnlocked(10);
    const prestigeNum = StorageManager.loadProgression().prestige || 0;
    const cup = this.endgameCupUpdate;
    const tab = this.endgameTab || 'scorecard';
    const chr = engine.buildEndgameChronicle();

    const scorecardHTML = `
      <div class="ledger-paper rounded-2xl p-3.5 pl-7 border-2 border-[#C59B43] shadow-2xl">
        <div class="border-b-2 border-stone-900/20 pb-1.5 flex items-center justify-between">
          <div>
            <div class="text-[8.5px] uppercase tracking-[0.2em] font-extrabold text-[#9A6E1C]">Official Scorecard</div>
            <h2 class="font-serif-heritage text-lg font-extrabold text-[#1C1917] leading-tight">Dalal Street Gazette</h2>
            ${prestigeNum > 0
              ? `<span class="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-300 via-[#E2C070] to-amber-500 text-[#1C1917] text-[8.5px] font-black uppercase tracking-wider">🌟 Prestige ★${prestigeNum}</span>`
              : isMogulRank
                ? `<span class="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-gradient-to-r from-[#C59B43] to-[#F2D68B] text-[#1C1917] text-[8.5px] font-black uppercase tracking-wider">👑 Golden Mogul Seal</span>`
                : ''}
          </div>
          <span class="px-2 py-0.5 rounded-full bg-[#194737] text-[#E2C070] text-[10px] font-mono-num font-extrabold">
            #${humanRank}/${s.players.length}
          </span>
        </div>

        <div class="mt-2 grid grid-cols-2 gap-1.5 font-mono-num text-xs">
          <div class="p-2 rounded-lg bg-white/80 border border-stone-900/10">
            <div class="text-[8.5px] uppercase text-stone-500 font-bold">Your Net Worth</div>
            <div class="text-sm font-extrabold text-[#194737]">${formatINR(humanNw, true)}</div>
          </div>
          <div class="p-2 rounded-lg bg-white/80 border border-stone-900/10">
            <div class="text-[8.5px] uppercase text-stone-500 font-bold">Match ROI</div>
            <div class="text-sm font-extrabold ${humanRoi >= 0 ? 'text-emerald-700' : 'text-rose-700'}">${humanRoi >= 0 ? '+' : ''}${humanRoi.toFixed(1)}%</div>
          </div>
          ${m.bestRoundWindfall?.gain > 0 ? `
            <div class="p-2 rounded-lg bg-white/80 border border-stone-900/10">
              <div class="text-[8.5px] uppercase text-stone-500 font-bold">Best Round (P${m.bestRoundWindfall.period})</div>
              <div class="text-xs font-extrabold text-emerald-700">+${formatINR(m.bestRoundWindfall.gain, true)}</div>
            </div>
          ` : ''}
          ${m.bestMultiBagger?.pct > 0 ? `
            <div class="p-2 rounded-lg bg-white/80 border border-stone-900/10">
              <div class="text-[8.5px] uppercase text-stone-500 font-bold">Top Multi-Bagger</div>
              <div class="text-xs font-extrabold text-[#1C1917] truncate">${m.bestMultiBagger.companyName} +${m.bestMultiBagger.pct}%</div>
            </div>
          ` : ''}
        </div>

        ${turningPoint ? `
          <div class="mt-2 px-2.5 py-1.5 rounded-lg bg-stone-900/8 border border-stone-900/15 text-[10px] font-bold text-[#1C1917]">
            📰 <b>Turning Point:</b> ${turningPoint.headline}
          </div>
        ` : ''}

        ${mvpTrade ? `
          <div class="mt-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-600/35 text-[10px] font-bold text-emerald-950">
            🏅 <b>MVP Trade:</b> ${mvpTrade.companyName} (${formatShares(mvpTrade.qty)} · ₹${mvpTrade.entryPrice} → ₹${mvpTrade.exitPrice}) <span class="font-mono-num text-emerald-700">+${formatINR(mvpTrade.profit, true)}</span>
          </div>
        ` : ''}

        ${this.endgameBossRead ? `
          <div class="mt-1.5 px-2.5 py-1.5 rounded-lg bg-purple-950 text-purple-100 border border-purple-400/50 text-[10px] font-bold">
            ${this.endgameBossRead}
          </div>
        ` : ''}

        ${cup ? `
          <div class="mt-2 p-2.5 rounded-xl bg-gradient-to-r from-purple-950 to-indigo-950 text-white border border-[#E2C070]/70 space-y-1.5">
            <div class="flex items-center justify-between text-xs font-extrabold">
              <span>🏅 House Cup · ${cup.completed ? 'FINAL CHAMPION' : `Match ${cup.matchesPlayed}/${cup.totalMatches} Done`}</span>
              <span class="text-[#FFE58F] font-mono-num">${cup.standings[0].icon} ${cup.standings[0].name} (${cup.standings[0].points} pts)</span>
            </div>
            <div class="flex gap-1.5">
              ${!cup.completed ? `<button onclick="UI.launchNextHouseCupMatch()" class="btn-brass flex-1 py-1.5 rounded-lg text-[10.5px] font-extrabold uppercase">Play Match ${cup.matchesPlayed + 1}/3 →</button>` : `<button onclick="UI.openHouseCup()" class="btn-brass flex-1 py-1.5 rounded-lg text-[10.5px] font-extrabold uppercase">🏆 View Cup Trophy →</button>`}
            </div>
          </div>
        ` : ''}

        ${this.endgameRecordsBroken.length > 0 ? `
          <div class="mt-1.5 px-2.5 py-1.5 rounded-lg bg-amber-100 border border-amber-500/60 text-[10px] font-bold text-amber-950">
            🏅 New Record${this.endgameRecordsBroken.length > 1 ? 's' : ''}: ${this.endgameRecordsBroken.join(' · ')}
          </div>
        ` : ''}

        ${unlockedNow.length > 0 ? `
          <div class="mt-1.5 flex flex-wrap gap-1">
            ${unlockedNow.map(b => `<span class="px-2 py-0.5 rounded-full bg-[#194737] text-[#FFF3CE] text-[9.5px] font-extrabold">${b.icon} ${b.title}</span>`).join('')}
          </div>
        ` : ''}

        ${this.endgameProgression ? `
          <div class="mt-2 p-2 rounded-xl bg-gradient-to-r from-[#194737]/12 to-[#C59B43]/18 border border-[#C59B43]/60 space-y-1">
            <div class="flex items-center justify-between text-xs">
              <span class="font-extrabold text-[#1C1917]">${this.endgameProgression.rankObj.icon} Rank ${this.endgameProgression.afterRank} · ${this.endgameProgression.rankObj.title}</span>
              <span class="font-mono-num font-extrabold text-emerald-800">+${this.endgameProgression.earnedXp} XP</span>
            </div>
            ${this.endgameProgression.leveledUp ? `
              <div class="px-2 py-1 rounded-lg bg-[#194737] text-[#FFE58F] text-[10px] font-extrabold">
                🎉 RANK UP! Promoted to ${this.endgameProgression.rankObj.title}!
                ${this.endgameProgression.newlyUnlockedThemes.length > 0 ? ` · Unlocked 🎨 ${this.endgameProgression.newlyUnlockedThemes.map(t => t.name).join(', ')}!` : ''}
              </div>
            ` : ''}
            ${this.endgameProgression.ascensionUnlocked ? `
              <div class="px-2 py-1 rounded-lg bg-rose-900 text-rose-50 text-[10px] font-extrabold">
                🔥 ASCENSION UNLOCKED: Tier A${this.endgameProgression.ascensionUnlocked} (${(ASCENSION_LEVELS[this.endgameProgression.ascensionUnlocked] || {}).title || ''})!
              </div>
            ` : ''}
            ${s.mandateAwarded ? `
              <div class="px-2 py-1 rounded-lg ${s.mandateAwarded.cleared ? 'bg-emerald-800 text-emerald-50' : 'bg-stone-900/10 text-stone-700'} text-[10px] font-extrabold">
                ${s.mandateAwarded.icon} Secret Mandate (${s.mandateAwarded.title}): ${s.mandateAwarded.cleared ? `CLEARED +${formatINR(s.mandateAwarded.bonus, true)}!` : 'Missed'}
              </div>
            ` : ''}
            ${this.endgameProgression.completedBounties.length > 0 ? `
              <div class="text-[10px] font-bold text-emerald-900">
                🎯 Daily Bounties: ${this.endgameProgression.completedBounties.map(b => `${b.icon} ${b.title} (+${b.xp} XP)`).join(' · ')}
              </div>
            ` : ''}
            ${this.endgameProgression.campaignClearedStage ? `
              <div class="px-2 py-1 rounded-lg bg-purple-900 text-purple-50 text-[10px] font-extrabold flex items-center justify-between gap-2">
                <span>🏆 Stage ${this.endgameProgression.campaignClearedStage.id} Cleared!${this.endgameProgression.campaignClearedStage.firstClear ? ` (+${this.endgameProgression.campaignClearedStage.xpReward} XP)` : ''}</span>
                ${this.endgameProgression.campaignClearedStage.id < 8 ? `<button onclick="UI.startCampaignStage(${this.endgameProgression.campaignClearedStage.id + 1})" class="px-2 py-0.5 rounded bg-[#E2C070] text-[#1C1917] text-[9.5px] font-extrabold">Stage ${this.endgameProgression.campaignClearedStage.id + 1} →</button>` : ''}
              </div>
            ` : ''}
          </div>
        ` : ''}

        <div class="mt-2.5 space-y-1.5">
          <button onclick="UI.shareGazetteImage()" class="w-full py-2 rounded-xl bg-[#25D366] hover:brightness-105 text-[#0B2A15] font-extrabold text-xs shadow-md flex items-center justify-center gap-1.5">
            ${this.shareStatus || '📸 Share Scorecard Image (WhatsApp)'}
          </button>
          <div class="grid grid-cols-3 gap-1">
            <button onclick="UI.downloadGazetteImage()" class="py-1.5 rounded-lg bg-stone-900/12 hover:bg-stone-900/20 text-[#1C1917] font-extrabold text-[10px]">💾 PNG</button>
            <button onclick="UI.copyGazetteScorecard()" class="py-1.5 rounded-lg bg-stone-900/12 hover:bg-stone-900/20 text-[#1C1917] font-extrabold text-[10px]">${this.copyStatus || '📋 Copy'}</button>
            <button onclick="UI.shareSeededChallenge()" class="py-1.5 rounded-lg bg-[#194737] text-[#FFE58F] font-extrabold text-[10px] truncate">${this.challengeStatus || '🔗 Challenge'}</button>
          </div>
        </div>
      </div>
    `;

    const replayHTML = `
      <div class="space-y-2.5">
        ${this.renderNetWorthRaceCard()}
        ${(chr && chr.headline) ? `
          <div class="ledger-paper rounded-2xl p-3.5 pl-7 border-2 border-[#C59B43]/85 shadow-lg space-y-1.5">
            <div class="flex items-start justify-between gap-2 border-b border-stone-900/15 pb-1.5">
              <div>
                <div class="text-[8.5px] uppercase tracking-[0.22em] font-black text-[#9A6E1C]">📰 Closing Bell Chronicle · Desk Summary</div>
                <h3 class="font-serif-heritage text-sm font-extrabold text-[#1C1917] leading-snug mt-0.5">${chr.headline}</h3>
              </div>
              <button type="button" onclick="UI.copyEndgameChronicle()" class="px-2 py-1 rounded-lg bg-stone-900/10 hover:bg-stone-900/20 text-[9.5px] font-extrabold text-[#1C1917] shrink-0">${this.chronicleCopyStatus || '📋 Copy'}</button>
            </div>
            <div class="space-y-1.5 text-[11px] leading-relaxed text-stone-800">
              ${chr.paragraphs.map(par => `<p>${par}</p>`).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;

    const standingsHTML = `
      <div class="space-y-2.5">
        ${awards.length > 0 ? `
          <div class="ledger-paper rounded-2xl p-3 pl-7 border-2 border-[#C59B43]/85 shadow-lg">
            <div class="text-[9px] uppercase tracking-[0.2em] font-extrabold text-[#9A6E1C] mb-1.5">🏅 Awards Ceremony</div>
            <div class="grid grid-cols-2 gap-1.5">
              ${awards.map(aw => `
                <div class="p-2 rounded-xl bg-white/85 border border-stone-900/12">
                  <div class="text-[9.5px] font-extrabold text-[#9A6E1C] truncate">${aw.icon} ${aw.title}</div>
                  <div class="text-xs font-extrabold text-[#1C1917] truncate mt-0.5">${aw.playerIcon} ${aw.playerName}</div>
                  <div class="text-[9px] font-mono-num text-stone-600 truncate">${aw.detail}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
        <div class="space-y-1.5">
          <div class="text-[9.5px] uppercase tracking-wider font-extrabold text-[#E2C070]/85 px-1">⚖️ Tap any rival to compare match stats</div>
          ${ranked.map((p, i) => `
            <button onclick="UI.openRivalCompare(${p.idx})" class="w-full text-left ledger-paper rounded-xl p-2.5 pl-8 flex items-center justify-between border ${i === 0 ? 'border-[#C59B43]' : 'border-stone-900/15'} active:scale-[0.99] transition-transform">
              <div>
                <div class="text-xs font-extrabold">#${i + 1} ${p.icon} ${p.name} ${p.idx !== 0 ? `<span class="text-[9px] text-stone-500 font-bold">⚖️</span>` : ''}</div>
                <div class="text-[10px] font-mono-num text-stone-600">Cash ${formatINR(p.cash, true)} · Equity ${formatINR(engine.getPlayerEquity(p), true)}${p.loan > 0 ? ` · <span class="text-rose-700 font-bold">Debt −${formatINR(p.loan, true)}</span>` : ''}</div>
              </div>
              <div class="font-mono-num text-xs font-extrabold text-[#194737]">${formatINR(engine.getPlayerNetWorth(p), true)}</div>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    return `
      <div class="endgame-outer flex-1 flex flex-col min-h-0 animate-fade-in">
        <!-- Compact Winner Header -->
        <div class="endgame-hero px-4 pt-2.5 pb-1.5 flex items-center justify-between gap-2 border-b border-white/10">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-2xl shrink-0">${humanRank === 1 ? '🏆' : '📰'}</span>
            <div class="min-w-0">
              <div class="text-[8.5px] uppercase tracking-widest text-[#E2C070] font-bold truncate">
                ${s.config.isDaily ? `Daily · ${formatDailyDateLabel(s.config.dailyDate)}` : 'Dalal Street Tycoon'}
              </div>
              <h1 class="font-serif-heritage text-lg font-extrabold text-[#F7F2E7] leading-tight truncate">${winner.name}</h1>
            </div>
          </div>
          <div class="text-right shrink-0">
            <div class="font-mono-num text-base font-extrabold text-[#E2C070] leading-tight">${formatINR(engine.getPlayerNetWorth(winner), true)}</div>
            <div class="text-[9px] font-mono-num text-white/70">You #${humanRank}/${s.players.length}</div>
          </div>
        </div>

        <!-- Mobile / Compact 3-Tab Switcher (Hidden on >=900px 2-Col Desktop Dashboard) -->
        <div class="endgame-mobile-tabs px-3 pt-2 pb-1">
          <div class="grid grid-cols-3 gap-1 p-1 rounded-xl bg-black/35 border border-white/15">
            <button type="button" onclick="UI.setEndgameTab('scorecard')" class="py-1.5 rounded-lg text-[10.5px] font-extrabold ${tab === 'scorecard' ? 'bg-[#C59B43] text-[#1C1917] shadow' : 'text-white/75'}">📰 Scorecard</button>
            <button type="button" onclick="UI.setEndgameTab('replay')" class="py-1.5 rounded-lg text-[10.5px] font-extrabold ${tab === 'replay' ? 'bg-[#C59B43] text-[#1C1917] shadow' : 'text-white/75'}">📈 Replay</button>
            <button type="button" onclick="UI.setEndgameTab('standings')" class="py-1.5 rounded-lg text-[10.5px] font-extrabold ${tab === 'standings' ? 'bg-[#C59B43] text-[#1C1917] shadow' : 'text-white/75'}">🏆 Ranks</button>
          </div>
        </div>

        <!-- Responsive Content Grid (1-Pane Tabbed on Mobile · 2-Column Split on Tablet/Desktop >=900px) -->
        <div class="endgame-body flex-1 min-h-0 overflow-y-auto px-3 py-2">
          <div class="endgame-grid">
            <div class="endgame-col-score ${tab === 'scorecard' ? 'is-tab-active' : ''}">
              ${scorecardHTML}
            </div>
            <div class="endgame-col-right">
              <div class="endgame-desktop-tabs grid grid-cols-2 gap-1 p-1 rounded-xl bg-black/35 border border-white/15 mb-2">
                <button type="button" onclick="UI.setEndgameTab('replay')" class="py-1.5 rounded-lg text-[10.5px] font-extrabold ${tab !== 'standings' ? 'bg-[#C59B43] text-[#1C1917] shadow' : 'text-white/75'}">📈 Replay &amp; Chronicle</button>
                <button type="button" onclick="UI.setEndgameTab('standings')" class="py-1.5 rounded-lg text-[10.5px] font-extrabold ${tab === 'standings' ? 'bg-[#C59B43] text-[#1C1917] shadow' : 'text-white/75'}">🏆 Awards &amp; Standings</button>
              </div>
              <div class="endgame-pane-replay ${tab === 'replay' ? 'is-tab-active' : ''} ${tab !== 'standings' ? 'is-desk-active' : ''}">
                ${replayHTML}
              </div>
              <div class="endgame-pane-standings ${tab === 'standings' ? 'is-tab-active is-desk-active' : ''}">
                ${standingsHTML}
              </div>
            </div>
          </div>
        </div>

        <!-- Pinned Bottom Rematch Dock -->
        <div class="endgame-dock walnut-dock px-3 pt-1.5 pb-2.5 space-y-1.5">
          <div class="endgame-dock-inner space-y-1.5">
            <button onclick="UI.quickRematchShuffled()" class="endgame-rematch-btn btn-brass w-full py-2 rounded-xl font-extrabold text-xs uppercase shadow-lg">
              🎲 Quick Rematch (Shuffled Bots &amp; Fresh Stocks) →
            </button>
            <div class="endgame-dock-links grid grid-cols-4 gap-1.5">
              <button onclick="UI.openHallOfFame()" class="py-1.5 rounded-xl bg-[#C59B43]/25 border border-[#C59B43]/55 text-[#FFF3CE] font-extrabold text-[10px]">🏆 HoF</button>
              <button onclick="UI.openAnalytics()" class="py-1.5 rounded-xl bg-emerald-700 text-white font-extrabold text-[10px]">📈 ROI</button>
              <button onclick="UI.openShareSheet()" class="py-1.5 rounded-xl bg-[#F7F2E7] text-[#1C1917] font-extrabold text-[10px]">📋 Sheet</button>
              <button onclick="UI.resetToSetup()" class="py-1.5 rounded-xl bg-white/15 text-white font-extrabold text-[10px] uppercase">Lobby</button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  renderPrivacyCurtain(active) {
    const s = engine.state;
    const maxT = engine.getTurnsPerRound();
    const unseen = s.floorTape
      .filter(item => item.seq > (active.lastSeenTapeSeq || 0) && item.playerIdx !== active.idx)
      .slice(0, 4);

    return `
      <div class="theme-privacy-bg fixed inset-0 z-50 flex flex-col items-center justify-center p-5 text-center overflow-y-auto">
        <div class="w-full max-w-[380px] space-y-3">
          <div>
            <div class="text-4xl mb-2">${active.icon || '🎩'}</div>
            <div class="text-[10px] uppercase tracking-widest text-[#E2C070] font-bold">Pass Device Privately</div>
            <h2 class="font-serif-heritage text-2xl font-extrabold text-[#F7F2E7] mt-1">Hand Phone to ${active.name}</h2>
            <p class="text-xs font-mono-num text-white/70 mt-1">Period ${s.period}/${s.config.totalPeriods} · Turn ${s.turn}/${maxT} · Rank #${engine.getPlayerRank(active.idx)}</p>
          </div>

          ${s.config.macroEnabled && s.currentMacro ? `
            <div class="p-2.5 rounded-xl bg-amber-950/85 border border-[#E2C070]/55 text-left">
              <div class="text-[9px] uppercase font-extrabold text-[#E2C070]">📰 Period ${s.period} Macro Headline</div>
              <div class="text-xs font-bold text-[#FFF3CE] mt-0.5">${s.currentMacro.icon} ${s.currentMacro.title}</div>
              <div class="text-[10px] font-mono-num text-amber-200">${getMacroEffectSummary(s.currentMacro, s.config.goldEnabled)}</div>
            </div>
          ` : ''}

          <div class="p-3 rounded-2xl bg-black/30 border border-white/15 text-left space-y-1.5">
            <div class="text-[9.5px] uppercase tracking-wider font-extrabold text-[#E2C070]">📡 Since Your Last Turn</div>
            ${unseen.length === 0 ? `
              <div class="text-[11px] text-white/65">Opening move — no rival actions yet since your last turn.</div>
            ` : unseen.map(item => `
              <div class="flex items-center justify-between text-[11px] py-1 px-2 rounded-lg bg-white/5 border border-white/10">
                <span class="truncate pr-2 text-[#F7F2E7]"><b>${item.icon} ${item.playerName}</b> ${item.text}</span>
                <span class="font-mono-num text-[9px] text-white/50 shrink-0">T${item.turn}</span>
              </div>
            `).join('')}
          </div>

          <button onclick="UI.unlockPrivacy()" class="btn-brass relative overflow-hidden w-full py-3.5 rounded-xl font-extrabold text-sm uppercase tracking-wide">
            ${this.iosTapticOverlay()}
            Reveal ${active.name}’s Hand →
          </button>
        </div>
      </div>
    `;
  },

  // --- M2: SAVED MATCH BANNER, RECAP MODAL, MATCH MENU & FORFEIT ---
  renderSavedMatchBanner() {
    const saved = StorageManager.loadActive();
    if (!saved) return '';
    const st = saved.engineState;
    const human = (st.config.mode === 'passplay' || st.config.mode === 'hybrid') ? (st.players[st.turnOrder[st.turnIndex]] || st.players[0]) : st.players[0];
    const ids = [...st.activeCompanyIds, ...(st.config.goldEnabled && st.companies.GOLD ? ['GOLD'] : []), ...(st.config.niftyEnabled && st.companies.NIFTY ? ['NIFTY'] : [])];
    const equity = ids.reduce((sum, cid) => sum + (human.positions[cid]?.shares || 0) * (st.companies[cid]?.price || 0), 0);
    const nw = human.cash + equity - (human.loan || 0);
    const maxT = st.config.turnsPerRound || 3;
    const phaseTag = saved.phase === 'showdown' ? 'Showdown' : saved.phase === 'gazette' ? 'Gazette' : `T${Math.min(st.turn, maxT)}/${maxT}`;

    return `
      <div class="theme-banner-card rounded-2xl p-3 border-2 border-[#E2C070] shadow-lg space-y-2 animate-fade-in">
        <div class="flex items-center justify-between gap-2">
          <div>
            <div class="text-[9.5px] uppercase tracking-wider font-extrabold text-[#E2C070]">💾 Saved Match Ready · ${formatTimeAgo(saved.savedAt)}</div>
            <div class="text-xs font-extrabold text-white mt-0.5">
              ${st.config.isDaily ? '📅 Daily · ' : ''}Period ${st.period}/${st.config.totalPeriods} · ${phaseTag} · ${st.activeCompanyIds.length}-Stock (${st.players.length}P)
            </div>
            <div class="text-[10.5px] font-mono-num text-emerald-200 mt-0.5">
              ${human.icon} ${human.name}: <b>${formatINR(nw, true)}</b> · Cash ${formatINR(human.cash, true)}
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button onclick="UI.openSavedMatchRecap()" class="btn-brass px-3 py-2 rounded-xl text-[11px] font-extrabold uppercase">▶ Resume</button>
            <button onclick="UI.requestDiscardSave()" class="w-8 h-8 rounded-xl bg-black/30 hover:bg-rose-900/60 text-white/75 text-xs font-bold" title="Discard Save">🗑</button>
          </div>
        </div>
        ${this.discardSaveConfirm ? `
          <div class="pt-2 border-t border-white/15 flex items-center justify-between gap-2 text-[10.5px]">
            <span class="text-rose-200 font-semibold">Delete saved match permanently?</span>
            <div class="flex gap-1.5">
              <button onclick="UI.cancelDiscardSave()" class="px-2.5 py-1 rounded bg-white/15 text-white font-bold">Keep</button>
              <button onclick="UI.confirmDiscardSave()" class="px-2.5 py-1 rounded bg-rose-700 text-white font-extrabold">Delete</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  },

  renderRecapModal() {
    const s = engine.state;
    const viewer = this.getViewer();
    const nw = engine.getPlayerNetWorth(viewer);
    const roiPct = ((nw - viewer.startingCash) / viewer.startingCash) * 100;
    const rank = engine.getPlayerRank(viewer.idx);
    const ranked = [...s.players].sort((a, b) => engine.getPlayerNetWorth(b) - engine.getPlayerNetWorth(a));
    const leader = ranked[0];
    const leaderNw = engine.getPlayerNetWorth(leader);
    const secondNw = ranked[1] ? engine.getPlayerNetWorth(ranked[1]) : nw;
    const isLeader = leader.idx === viewer.idx;
    const gapText = isLeader
      ? `Leading by +${formatINR(nw - secondNw, true)}`
      : `−${formatINR(leaderNw - nw, true)} behind ${leader.name}`;

    const holdings = engine.getTradeableIds()
      .map(cid => {
        const comp = s.companies[cid];
        const pos = viewer.positions[cid];
        if (!pos || pos.shares <= 0) return null;
        const val = pos.shares * comp.price;
        const avg = engine.getAvgBuyPrice(viewer, cid);
        const pnlPct = avg > 0 ? ((comp.price - avg) / avg) * 100 : 100;
        return { cid, comp, shares: pos.shares, val, pnlPct };
      })
      .filter(Boolean)
      .sort((a, b) => b.val - a.val)
      .slice(0, 3);

    const alerts = [];
    viewer.vault.pendingClaims.forEach(cl => {
      alerts.push(`🛡️ Unclaimed Debenture on ${cl.companyName} (${formatINR(cl.lostCost, true)}) — expires end of P${cl.expiresRound}!`);
    });
    viewer.vault.options.forEach(opt => {
      const left = opt.expiresRound - s.period;
      const comp = s.companies[opt.companyId];
      alerts.push(`🔒 Option ${comp.name} @ ₹${opt.lockedPrice} (now ₹${comp.price}) — ${left <= 0 ? 'EXPIRES THIS ROUND!' : `expires P${opt.expiresRound} (${left} rnd${left === 1 ? '' : 's'} left)`}`);
    });
    viewer.vault.shorts.forEach(sh => {
      const comp = s.companies[sh.companyId];
      alerts.push(`📉 Active Short: ${formatShares(sh.qty)} ${comp.name} @ ₹${sh.shortPrice} — auto-covers at Showdown!`);
    });
    if (viewer.vault.debentures > 0) {
      alerts.push(`🛡️ Debenture Shield active (×${viewer.vault.debentures}) — covers bankruptcy losses.`);
    }

    const lastLedger = s.ledgerHistory.length > 0 ? s.ledgerHistory[s.ledgerHistory.length - 1] : null;
    let topMover = null;
    let bigCrash = null;
    if (lastLedger) {
      const rows = Object.values(lastLedger.prices);
      const gainers = rows.filter(r => r.delta > 0 && !r.insolvent).sort((a, b) => b.delta - a.delta);
      const losers = rows.filter(r => r.insolvent || r.delta < 0).sort((a, b) => (a.insolvent ? -9999 : a.delta) - (b.insolvent ? -9999 : b.delta));
      topMover = gainers[0] || null;
      bigCrash = losers[0] || null;
    }

    const recentTape = s.floorTape.slice(0, 3);
    const maxT = engine.getTurnsPerRound();
    const phaseLabel = this.pendingResumePhase === 'showdown'
      ? `Period ${s.period}/${s.config.totalPeriods} · Showdown Ready`
      : this.pendingResumePhase === 'gazette'
        ? `Period ${s.period}/${s.config.totalPeriods} · Gazette`
        : `Period ${s.period}/${s.config.totalPeriods} · Turn ${Math.min(s.turn, maxT)}/${maxT}`;
    const resumeBtnText = this.pendingResumePhase === 'showdown'
      ? `Start Period ${s.period} Showdown →`
      : this.pendingResumePhase === 'gazette'
        ? `Open Period ${s.period} Gazette →`
        : 'Resume Trading Floor →';

    return `
      <div class="fixed inset-0 z-50 bg-black/82 backdrop-blur-xs flex items-center justify-center p-3">
        <div class="ledger-paper w-full max-w-[425px] max-h-[90dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-[#C59B43] shadow-2xl animate-pop-in">
          <div class="border-b-2 border-stone-900/20 pb-2 flex items-start justify-between gap-2">
            <div>
              <div class="text-[9px] uppercase tracking-[0.2em] font-extrabold text-[#9A6E1C]">Welcome Back · Saved ${formatTimeAgo(this.recapSavedAt)}</div>
              <h2 class="font-serif-heritage text-xl font-extrabold text-[#1C1917] leading-tight">Previously on Dalal Street…</h2>
              <div class="text-[10.5px] font-mono-num font-bold text-stone-600 mt-0.5">${s.config.isDaily ? '📅 Daily · ' : ''}${phaseLabel}</div>
            </div>
            <span class="px-2 py-0.5 rounded-full bg-[#194737] text-[#E2C070] text-[10px] font-mono-num font-extrabold shrink-0">#${rank}/${s.players.length}</span>
          </div>

          <div class="mt-2.5 grid grid-cols-2 gap-1.5 font-mono-num">
            <div class="p-2 rounded-xl bg-white/85 border border-stone-900/15">
              <div class="text-[8.5px] uppercase font-bold text-stone-500">Your Net Worth</div>
              <div class="text-sm font-extrabold text-[#194737]">${formatINR(nw, true)} <span class="text-[10px] ${roiPct >= 0 ? 'text-emerald-700' : 'text-rose-700'}">(${roiPct >= 0 ? '+' : ''}${roiPct.toFixed(0)}%)</span></div>
              <div class="text-[9.5px] text-stone-600">Cash: ${formatINR(viewer.cash, true)}</div>
            </div>
            <div class="p-2 rounded-xl bg-white/85 border border-stone-900/15">
              <div class="text-[8.5px] uppercase font-bold text-stone-500">Table Leader</div>
              <div class="text-xs font-extrabold text-[#1C1917] truncate">👑 ${leader.name} · ${formatINR(leaderNw, true)}</div>
              <div class="text-[9.5px] font-bold ${isLeader ? 'text-emerald-700' : 'text-amber-800'} truncate">${gapText}</div>
            </div>
          </div>

          <div class="mt-2.5">
            <div class="text-[9.5px] uppercase font-extrabold text-stone-500 mb-1">Top Active Holdings</div>
            ${holdings.length === 0 ? `
              <div class="p-2 rounded-lg bg-white/70 border border-stone-900/10 text-[11px] text-stone-600 font-medium">100% Liquid Cash — no active share positions yet.</div>
            ` : `
              <div class="space-y-1">
                ${holdings.map(h => `
                  <div class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white/85 border-l-4 text-xs font-mono-num" style="border-left-color:${h.comp.color}">
                    <span class="font-extrabold text-[#1C1917] truncate">${h.comp.name} <span class="text-[10px] font-semibold text-stone-600">(${formatShares(h.shares)})</span></span>
                    <span class="flex items-center gap-1.5 shrink-0">
                      <span class="font-bold text-stone-800">${formatINR(h.val, true)}</span>
                      <span class="px-1.5 py-0.5 rounded text-[9px] font-extrabold ${h.pnlPct >= 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${h.pnlPct >= 0 ? '+' : ''}${h.pnlPct.toFixed(0)}%</span>
                    </span>
                  </div>
                `).join('')}
              </div>
            `}
          </div>

          ${alerts.length > 0 ? `
            <div class="mt-2.5 p-2 rounded-xl bg-amber-100/90 border border-amber-600/50 space-y-1">
              <div class="text-[9px] uppercase font-extrabold text-amber-900">⚠️ Vault & Expiry Alerts</div>
              ${alerts.map(a => `<div class="text-[10.5px] font-semibold text-amber-950 leading-snug">${a}</div>`).join('')}
            </div>
          ` : ''}

          <div class="mt-2.5 p-2 rounded-xl bg-white/75 border border-stone-900/10">
            <div class="text-[9px] uppercase font-extrabold text-stone-500 mb-1">${lastLedger ? `Period ${lastLedger.period} Headline` : 'Market Pulse'}</div>
            ${lastLedger ? `
              <div class="flex flex-wrap gap-1.5 text-[10.5px] font-mono-num font-bold">
                ${topMover ? `<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900">🚀 ${topMover.name} +₹${topMover.delta} (₹${topMover.close})</span>` : ''}
                ${bigCrash ? `<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-900">💥 ${bigCrash.name} ${bigCrash.insolvent ? 'BANKRUPT' : `−₹${Math.abs(bigCrash.delta)} (₹${bigCrash.close})`}</span>` : ''}
                ${!topMover && !bigCrash ? `<span class="text-stone-600">Flat settlement across all stocks.</span>` : ''}
              </div>
            ` : `<div class="text-[10.5px] text-stone-600">Opening Bargain Period — IPO opening prices active.</div>`}
          </div>

          <div class="mt-2.5">
            <div class="text-[9.5px] uppercase font-extrabold text-stone-500 mb-1">Last 3 Floor Moves</div>
            ${recentTape.length === 0 ? `
              <div class="text-[10.5px] text-stone-500 italic">No trades logged yet this period.</div>
            ` : `
              <div class="space-y-1">
                ${recentTape.map(item => `
                  <div class="flex items-center justify-between text-[10.5px] px-2 py-1 rounded bg-white/80 border border-stone-900/10">
                    <span class="truncate pr-2 text-stone-800"><b>${item.icon} ${item.playerName}</b> ${item.text}</span>
                    <span class="font-mono-num text-[9px] text-stone-500 shrink-0">T${item.turn}</span>
                  </div>
                `).join('')}
              </div>
            `}
          </div>

          <div class="mt-3.5 flex items-center gap-2">
            <button onclick="UI.returnToLobbyFromRecap()" class="px-3.5 py-3 rounded-xl bg-stone-900/15 font-extrabold text-xs text-stone-800">Lobby</button>
            <button onclick="UI.confirmResumeFromRecap()" class="btn-brass flex-1 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wide">${resumeBtnText}</button>
          </div>
        </div>
      </div>
    `;
  },

  renderMatchMenuModal() {
    const s = engine.state;
    const stats = StorageManager.loadStats();
    const canInstall = PWAManager.canShowInstallButton();
    return `
      <div class="fixed inset-0 z-50 bg-black/78 backdrop-blur-xs flex items-center justify-center p-4" onclick="if(event.target===this) UI.closeMatchMenu()">
        <div class="ledger-paper w-full max-w-[395px] max-h-[90dvh] overflow-y-auto rounded-2xl p-5 pl-8 border-2 border-[#C59B43] shadow-2xl animate-pop-in">
          <div class="flex items-center justify-between border-b border-stone-900/15 pb-2.5">
            <div>
              <div class="text-[9.5px] uppercase tracking-widest font-extrabold text-[#9A6E1C]">Period ${s.period}/${s.config.totalPeriods} · Auto-Save Active</div>
              <h3 class="font-serif-heritage text-xl font-extrabold text-[#1C1917]">Match Menu</h3>
            </div>
            <button onclick="UI.closeMatchMenu()" class="w-8 h-8 rounded-full bg-stone-900/10 font-bold text-stone-800">✕</button>
          </div>

          <div class="mt-3 space-y-2">
            <button onclick="UI.saveAndReturnToLobby()" class="w-full py-2.5 px-3.5 rounded-xl bg-[#194737] text-white font-extrabold text-xs flex items-center justify-between shadow">
              <span>💾 Save & Return to Lobby</span>
              <span class="text-[10px] text-emerald-200">Resume later</span>
            </button>

            ${!this.matchMenuConfirmRestart ? `
              <button onclick="UI.requestRestartSameSetup()" class="w-full py-2.5 px-3.5 rounded-xl bg-white/85 border border-stone-900/20 text-[#1C1917] font-extrabold text-xs flex items-center justify-between">
                <span>🔄 Restart Same Setup</span>
                <span class="text-[10px] text-stone-500">${s.activeCompanyIds.length} stocks · ${s.players.length}P</span>
              </button>
            ` : `
              <div class="p-2.5 rounded-xl bg-amber-100 border border-amber-600/50 space-y-1.5">
                <div class="text-[11px] font-bold text-amber-950">Start a fresh Period 1 with this exact setup?</div>
                <div class="grid grid-cols-2 gap-1.5">
                  <button onclick="UI.cancelRestartSameSetup()" class="py-1.5 rounded-lg bg-white text-stone-800 text-xs font-bold border border-stone-900/15">Cancel</button>
                  <button onclick="UI.confirmRestartSameSetup()" class="py-1.5 rounded-lg bg-amber-700 text-white text-xs font-extrabold">Yes, Restart</button>
                </div>
              </div>
            `}

            <!-- Table Felt Theme Selector (M3) -->
            <div class="p-2.5 rounded-xl bg-white/80 border border-stone-900/15">
              <div class="text-[9.5px] uppercase font-extrabold text-stone-500 mb-1.5">🎨 Table Felt Theme</div>
              <div class="grid grid-cols-3 gap-1.5">
                ${Object.values(THEMES).map(th => {
                  const unlocked = StorageManager.isThemeUnlocked(th.id);
                  return `
                    <button onclick="UI.setTheme('${th.id}')" class="py-1.5 px-1.5 rounded-lg text-[10px] font-extrabold flex items-center justify-center gap-1 border ${ThemeManager.current === th.id ? 'bg-[#1C1917] text-[#E2C070] border-[#C59B43]' : unlocked ? 'bg-white text-stone-800 border-stone-900/15' : 'bg-stone-200/70 text-stone-500 border-stone-900/10 opacity-75'}">
                      <span class="w-2.5 h-2.5 rounded-full border border-black/25 shrink-0" style="background:${th.swatch}"></span>
                      ${unlocked ? th.short : `🔒 R${th.unlockRank}`}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Sound, Haptics, Test Haptics & Check Update -->
            <div class="grid grid-cols-2 gap-2">
              <button onclick="UI.toggleAudio()" class="py-2 px-2.5 rounded-xl bg-white/85 border border-stone-900/20 text-[#1C1917] font-bold text-[11px]">
                ${SoundFX.enabled ? '🔊 Sound: ON' : '🔇 Sound: OFF'}
              </button>
              <button onclick="UI.toggleHaptics()" class="py-2 px-2.5 rounded-xl bg-white/85 border border-stone-900/20 text-[#1C1917] font-bold text-[11px]">
                ${Haptics.enabled ? '📳 Haptics: ON' : '📴 Haptics: OFF'}
              </button>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <button onclick="UI.testHaptics()" class="relative overflow-hidden py-2 px-2.5 rounded-xl bg-white/85 border border-stone-900/20 text-[#1C1917] font-bold text-[11px]">
                ${this.iosTapticOverlay()}📳 Test Haptics
              </button>
              <button onclick="UI.checkAppUpdate()" class="py-2 px-2.5 rounded-xl bg-white/85 border border-stone-900/20 text-[#1C1917] font-bold text-[11px]">
                🔄 Check Update
              </button>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <button onclick="UI.exportSaveBackup()" class="py-2 px-2.5 rounded-xl bg-white/85 border border-stone-900/20 text-[#1C1917] font-bold text-[11px]">📤 Export Match</button>
              <button onclick="UI.exportFullProfileBackup()" class="py-2 px-2.5 rounded-xl bg-white/85 border border-stone-900/20 text-[#1C1917] font-bold text-[11px]">💾 Backup Profile</button>
            </div>
            <button onclick="UI.triggerImportJSON()" class="w-full py-2 px-2.5 rounded-xl bg-white/85 border border-stone-900/20 text-[#1C1917] font-bold text-[11px]">📥 Import Match Save or Career Profile JSON</button>

            <div class="grid grid-cols-2 gap-2">
              <button onclick="UI.openHallOfFameFromMenu()" class="py-2 px-2.5 rounded-xl bg-[#C59B43]/20 border border-[#C59B43]/50 text-[#1C1917] font-extrabold text-[11px]">🏆 Hall of Fame</button>
              <button onclick="UI.openRulesFromMenu()" class="py-2 px-2.5 rounded-xl bg-white/75 border border-stone-900/15 text-stone-800 font-bold text-[11px]">📖 Rules</button>
            </div>

            ${canInstall ? `
              <button onclick="UI.handleInstallApp()" class="w-full py-2 px-3.5 rounded-xl bg-emerald-700/15 border border-emerald-700/40 text-emerald-950 font-extrabold text-xs text-left">
                📲 Install Dalal Street App (Offline PWA)
              </button>
            ` : ''}

            <button onclick="UI.openForfeitConfirm()" class="w-full py-2.5 px-3.5 rounded-xl bg-rose-700/12 hover:bg-rose-700/20 border border-rose-700/40 text-rose-900 font-extrabold text-xs flex items-center justify-between">
              <span>🏳️ Forfeit Match</span>
              <span class="text-[10px] text-rose-700">Logs forfeit + Rival Hands</span>
            </button>
            <button onclick="UI.exitApp()" class="w-full py-2.5 px-3.5 rounded-xl bg-zinc-950 text-rose-200 border border-rose-500/50 font-extrabold text-xs flex items-center justify-between">
              <span><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-1px;margin-right:3px" aria-hidden="true"><path d="M12 2v10"/><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/></svg>Save & Exit App</span>
              <span class="text-[10px] text-rose-300">Ends session & closes</span>
            </button>
          </div>

          ${this.matchMenuStatus ? `
            <div class="mt-2.5 px-2.5 py-1.5 rounded-lg bg-emerald-100 border border-emerald-600/40 text-[10.5px] font-bold text-emerald-900">${this.matchMenuStatus}</div>
          ` : ''}

          <div class="mt-3 pt-2 border-t border-stone-900/15 flex items-center justify-between text-[10px] font-mono-num text-stone-500">
            <span>Career: ${stats.gamesPlayed}G · ${stats.wins}W · ${stats.forfeits}F</span>
            <button onclick="UI.closeMatchMenu()" class="font-bold text-[#194737] underline">Back to Floor</button>
          </div>
        </div>
      </div>
    `;
  },

  renderForfeitModal() {
    const s = engine.state;
    const ranked = [...s.players].sort((a, b) => engine.getPlayerNetWorth(b) - engine.getPlayerNetWorth(a));
    const stats = StorageManager.loadStats();

    if (this.forfeitStage === 'confirm') {
      return `
        <div class="fixed inset-0 z-50 bg-black/82 backdrop-blur-xs flex items-center justify-center p-4">
          <div class="ledger-paper w-full max-w-[385px] rounded-2xl p-5 pl-8 border-2 border-rose-700 shadow-2xl animate-pop-in">
            <div class="text-[10px] uppercase tracking-widest font-extrabold text-rose-700">Confirm Forfeit</div>
            <h3 class="font-serif-heritage text-xl font-extrabold text-[#1C1917] mt-0.5">Walk Off the Trading Floor?</h3>
            <p class="text-xs text-stone-700 mt-2 leading-relaxed">
              Forfeiting ends <b>Period ${s.period}/${s.config.totalPeriods}</b> immediately, clears your active save, and logs a <b>Forfeit</b> in your career stats. Before resetting, you can reveal every rival’s secret hand!
            </p>
            <div class="mt-4 grid grid-cols-2 gap-2">
              <button onclick="UI.cancelForfeit()" class="py-2.5 rounded-xl bg-stone-900/15 font-extrabold text-xs text-stone-800">Keep Playing</button>
              <button onclick="UI.confirmForfeitMatch()" class="py-2.5 rounded-xl bg-rose-700 text-white font-extrabold text-xs shadow-lg">🏳️ Confirm Forfeit</button>
            </div>
          </div>
        </div>
      `;
    }

    const viewer = this.getViewer();
    const rivals = s.players.filter(p => p.idx !== viewer.idx);
    return `
      <div class="fixed inset-0 z-50 bg-black/88 backdrop-blur-xs flex items-center justify-center p-3">
        <div class="ledger-paper w-full max-w-[430px] max-h-[90dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-[#C59B43] shadow-2xl animate-pop-in">
          <div class="border-b-2 border-stone-900/20 pb-2">
            <div class="text-[9.5px] uppercase tracking-widest font-extrabold text-rose-700">Match Forfeited · Period ${s.period}/${s.config.totalPeriods}</div>
            <h2 class="font-serif-heritage text-xl font-extrabold text-[#1C1917]">Post-Mortem Ledger</h2>
            <div class="text-[10px] font-mono-num text-stone-600 mt-0.5">Career Logged: ${stats.gamesPlayed} Games · ${stats.wins} Wins · ${stats.forfeits} Forfeits</div>
          </div>

          <div class="mt-2.5 space-y-1">
            ${ranked.map((p, i) => `
              <div class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white/80 border ${p.idx === viewer.idx ? 'border-rose-600/50' : 'border-stone-900/10'} text-xs">
                <span class="font-extrabold text-[#1C1917]">#${i + 1} ${p.icon} ${p.name}</span>
                <span class="font-mono-num font-extrabold text-[#194737]">${formatINR(engine.getPlayerNetWorth(p), true)}</span>
              </div>
            `).join('')}
          </div>

          <div class="mt-3">
            <button onclick="UI.toggleRevealRivalHands()" class="w-full py-2.5 px-3 rounded-xl font-extrabold text-xs border transition-colors ${
              this.revealRivalHands
                ? 'bg-indigo-900 text-white border-indigo-400'
                : 'bg-indigo-700/15 hover:bg-indigo-700/25 text-indigo-950 border-indigo-700/40'
            }">
              ${this.revealRivalHands ? '👁️ Hide Rival Hands' : '👁️ Reveal Rival Hands (Post-Mortem)'}
            </button>

            ${this.revealRivalHands ? `
              <div class="mt-2.5 space-y-2 max-h-56 overflow-y-auto pr-0.5">
                ${rivals.map(r => `
                  <div class="p-2 rounded-xl bg-white/90 border border-stone-900/15">
                    <div class="flex items-center justify-between text-xs font-extrabold text-[#1C1917] mb-1">
                      <span>${r.icon} ${r.name} <span class="text-[10px] font-semibold text-stone-500">(${r.aiTag})</span></span>
                      <span class="font-mono-num text-[10px] text-stone-600">${r.hand.length} cards</span>
                    </div>
                    <div class="flex flex-wrap gap-1">
                      ${r.hand.length === 0 ? `<span class="text-[10px] text-stone-500 italic">No cards left</span>` : r.hand.map(c => {
                        if (c.type === 'trump') {
                          const t = TRUMP_DEFS[c.trumpId];
                          return `<span class="px-1.5 py-0.5 rounded text-[9.5px] font-extrabold ${t.category === 'wild' ? 'bg-purple-100 text-purple-900 border border-purple-300' : 'bg-amber-100 text-amber-900 border border-amber-400'}">${t.category === 'wild' ? '⚡' : '★'} ${t.title}</span>`;
                        }
                        if (c.type === 'gold') {
                          return `<span class="px-1.5 py-0.5 rounded text-[9.5px] font-mono-num font-extrabold bg-[#8C661D] text-[#FFFDF5]">🥇 ${c.pct > 0 ? '+' : ''}${c.pct}%</span>`;
                        }
                        const comp = s.companies[c.companyId];
                        const bull = c.delta > 0;
                        return `<span class="px-1.5 py-0.5 rounded text-[9.5px] font-mono-num font-extrabold text-white" style="background:${comp.color}">${comp.id} ${bull ? '+' : ''}₹${c.delta}</span>`;
                      }).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <div class="mt-4 grid grid-cols-2 gap-2">
            <button onclick="UI.rematchAfterForfeit()" class="py-2.5 rounded-xl bg-[#194737] text-white font-extrabold text-xs">🔄 Rematch Setup</button>
            <button onclick="UI.exitAfterForfeit()" class="btn-brass py-2.5 rounded-xl font-extrabold text-xs uppercase">Return to Lobby</button>
          </div>
        </div>
      </div>
    `;
  },

  // --- M3: HALL OF FAME MODAL (LEADERBOARD + RECORD BOOK + TRADER PROFILE) ---
  renderHallOfFameModal() {
    const f = this.hofFilters;
    const entries = StorageManager.getFilteredLeaderboard(f);
    const recs = StorageManager.loadRecords();
    const prof = StorageManager.getProfileHighlights();
    const unlockedMap = StorageManager.loadAchievements();
    const unlockedCount = Object.keys(unlockedMap).length;

    return `
      <div class="fixed inset-0 z-50 bg-black/84 backdrop-blur-xs flex items-center justify-center p-3" onclick="if(event.target===this) UI.closeHallOfFame()">
        <div class="ledger-paper w-full max-w-[432px] max-h-[90dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-[#C59B43] shadow-2xl animate-pop-in">
          <div class="flex items-center justify-between border-b-2 border-stone-900/20 pb-2">
            <div>
              <div class="text-[9px] uppercase tracking-[0.2em] font-extrabold text-[#9A6E1C]">Dalal Street Archives</div>
              <h2 class="font-serif-heritage text-xl font-extrabold text-[#1C1917]">🏆 Hall of Fame</h2>
            </div>
            <button onclick="UI.closeHallOfFame()" class="w-8 h-8 rounded-full bg-stone-900/10 font-bold text-stone-800">✕</button>
          </div>

          <!-- 4 Sub-Tabs (v5.8c Mastery Ledger added) -->
          <div class="mt-2.5 grid grid-cols-4 gap-1 p-1 rounded-xl bg-stone-900/10">
            <button onclick="UI.setHofTab('leaderboard')" class="py-1.5 rounded-lg text-[10px] font-extrabold ${this.hofTab === 'leaderboard' ? 'bg-[#194737] text-white shadow' : 'text-stone-700'}">Top 10</button>
            <button onclick="UI.setHofTab('records')" class="py-1.5 rounded-lg text-[10px] font-extrabold ${this.hofTab === 'records' ? 'bg-[#194737] text-white shadow' : 'text-stone-700'}">Records</button>
            <button onclick="UI.setHofTab('mastery')" class="py-1.5 rounded-lg text-[10px] font-extrabold ${this.hofTab === 'mastery' ? 'bg-[#194737] text-white shadow' : 'text-stone-700'}">🃏 Mastery</button>
            <button onclick="UI.setHofTab('profile')" class="py-1.5 rounded-lg text-[10px] font-extrabold ${this.hofTab === 'profile' ? 'bg-[#194737] text-white shadow' : 'text-stone-700'}">Profile (${unlockedCount}/${ACHIEVEMENT_DEFS.length})</button>
          </div>

          ${this.hofTab === 'leaderboard' ? `
            <!-- Multi-Filter Controls -->
            <div class="mt-2.5 grid grid-cols-2 gap-1.5 text-[10px]">
              <select onchange="UI.setHofFilter('difficulty', this.value)" class="px-2 py-1.5 rounded-lg bg-white border border-stone-900/20 font-bold text-stone-800">
                <option value="all" ${f.difficulty === 'all' ? 'selected' : ''}>Difficulty: All</option>
                <option value="casual" ${f.difficulty === 'casual' ? 'selected' : ''}>Casual</option>
                <option value="pro" ${f.difficulty === 'pro' ? 'selected' : ''}>Dalal St. Pro</option>
                <option value="bigbull" ${f.difficulty === 'bigbull' ? 'selected' : ''}>Big Bull 🔥</option>
                <option value="syndicate" ${f.difficulty === 'syndicate' ? 'selected' : ''}>🦈 Syndicate</option>
                <option value="dalalgod" ${f.difficulty === 'dalalgod' ? 'selected' : ''}>👁️ Dalal God</option>
                <option value="passplay" ${f.difficulty === 'passplay' ? 'selected' : ''}>Pass & Play</option>
                <option value="hybrid" ${f.difficulty === 'hybrid' ? 'selected' : ''}>Hybrid Floor</option>
              </select>
              <select onchange="UI.setHofFilter('boardSize', this.value)" class="px-2 py-1.5 rounded-lg bg-white border border-stone-900/20 font-bold text-stone-800">
                <option value="all" ${f.boardSize === 'all' ? 'selected' : ''}>Board: 6 & 8</option>
                <option value="6" ${f.boardSize === '6' ? 'selected' : ''}>Hexagon (6)</option>
                <option value="8" ${f.boardSize === '8' ? 'selected' : ''}>Octagon (8)</option>
              </select>
              <select onchange="UI.setHofFilter('rounds', this.value)" class="px-2 py-1.5 rounded-lg bg-white border border-stone-900/20 font-bold text-stone-800">
                <option value="all" ${f.rounds === 'all' ? 'selected' : ''}>Rounds: All</option>
                <option value="6" ${f.rounds === '6' ? 'selected' : ''}>6 Rounds</option>
                <option value="8" ${f.rounds === '8' ? 'selected' : ''}>8 Rounds</option>
                <option value="10" ${f.rounds === '10' ? 'selected' : ''}>10 Rounds</option>
                <option value="12" ${f.rounds === '12' ? 'selected' : ''}>12 Rounds</option>
              </select>
              <select onchange="UI.setHofFilter('wilds', this.value)" class="px-2 py-1.5 rounded-lg bg-white border border-stone-900/20 font-bold text-stone-800">
                <option value="all" ${f.wilds === 'all' ? 'selected' : ''}>Wild Cards: All</option>
                <option value="on" ${f.wilds === 'on' ? 'selected' : ''}>Wilds ON</option>
                <option value="off" ${f.wilds === 'off' ? 'selected' : ''}>Wilds OFF</option>
              </select>
            </div>

            <div class="mt-2.5 space-y-1.5">
              ${entries.length === 0 ? `
                <div class="p-5 rounded-xl bg-white/75 border border-stone-900/10 text-center text-xs text-stone-600">
                  No completed matches match these filters yet. Finish a game to claim #1 on the Dalal Street board!
                </div>
              ` : entries.map((e, i) => `
                <div class="p-2 rounded-xl bg-white/85 border ${i === 0 ? 'border-[#C59B43]' : 'border-stone-900/12'} flex items-center justify-between gap-2">
                  <div class="min-w-0">
                    <div class="text-xs font-extrabold text-[#1C1917] truncate">
                      #${i + 1} ${e.won ? '🏆' : '📊'} ${e.playerName}
                      ${e.isDaily ? `<span class="px-1 py-0.2 rounded bg-amber-100 text-amber-900 text-[8.5px] font-bold">DAILY</span>` : ''}
                    </div>
                    <div class="text-[9.5px] font-mono-num text-stone-600">
                      ${e.boardSize}S · ${e.rounds}R · ${e.difficulty} · ${e.wilds ? 'Wild' : 'Classic'} · Rank #${e.rank}/${e.playerCount}
                    </div>
                  </div>
                  <div class="text-right font-mono-num shrink-0">
                    <div class="text-xs font-extrabold text-[#194737]">${formatINR(e.netWorth, true)}</div>
                    <div class="text-[9.5px] font-extrabold ${e.roiPct >= 0 ? 'text-emerald-700' : 'text-rose-700'}">${e.roiPct >= 0 ? '+' : ''}${e.roiPct}% ROI</div>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : this.hofTab === 'records' ? `
            <!-- 12-Entry Dalal Street Record Book (v5.7a) -->
            <div class="mt-3 space-y-1.5">
              <div class="p-2.5 rounded-xl bg-white/85 border border-[#C59B43] flex items-center justify-between">
                <div>
                  <div class="text-[9px] uppercase font-extrabold text-[#9A6E1C]">🏛️ Highest Career Net Worth</div>
                  <div class="text-[11px] text-stone-600">${recs.highestNetWorth.value > 0 ? `+${recs.highestNetWorth.roiPct}% ROI (${DIFFICULTY_META[recs.highestNetWorth.difficulty]?.badge || recs.highestNetWorth.difficulty})` : 'Not set yet'}</div>
                </div>
                <div class="font-mono-num text-sm font-extrabold text-[#194737]">${recs.highestNetWorth.value > 0 ? formatINR(recs.highestNetWorth.value, true) : '—'}</div>
              </div>

              <div class="p-2.5 rounded-xl bg-white/85 border border-stone-900/15 flex items-center justify-between">
                <div>
                  <div class="text-[9px] uppercase font-extrabold text-stone-500">📈 Highest Match ROI %</div>
                  <div class="text-[11px] text-stone-600">${recs.highestRoi.value > 0 ? `${formatINR(recs.highestRoi.netWorth, true)} (${DIFFICULTY_META[recs.highestRoi.difficulty]?.badge || recs.highestRoi.difficulty})` : 'Not set yet'}</div>
                </div>
                <div class="font-mono-num text-sm font-extrabold text-emerald-700">${recs.highestRoi.value > 0 ? `+${recs.highestRoi.value}%` : '—'}</div>
              </div>

              <div class="p-2.5 rounded-xl bg-white/85 border border-stone-900/15 flex items-center justify-between">
                <div>
                  <div class="text-[9px] uppercase font-extrabold text-stone-500">⚡ Biggest Single-Round Windfall</div>
                  <div class="text-[11px] text-stone-600">${recs.biggestWindfall.period ? `Period ${recs.biggestWindfall.period}` : 'Not set yet'}</div>
                </div>
                <div class="font-mono-num text-sm font-extrabold text-emerald-700">${recs.biggestWindfall.value > 0 ? `+${formatINR(recs.biggestWindfall.value, true)}` : '—'}</div>
              </div>

              <div class="p-2.5 rounded-xl bg-white/85 border border-stone-900/15 flex items-center justify-between">
                <div>
                  <div class="text-[9px] uppercase font-extrabold text-stone-500">🚀 Best Multi-Bagger %</div>
                  <div class="text-[11px] text-stone-600">${recs.bestMultiBagger.companyName || 'Not set yet'}</div>
                </div>
                <div class="font-mono-num text-sm font-extrabold text-emerald-700">${recs.bestMultiBagger.value > 0 ? `+${recs.bestMultiBagger.value}%` : '—'}</div>
              </div>

              <div class="p-2.5 rounded-xl bg-white/85 border border-stone-900/15 flex items-center justify-between">
                <div>
                  <div class="text-[9px] uppercase font-extrabold text-stone-500">⏱️ Fastest Crorepati (₹1 Cr)</div>
                  <div class="text-[11px] text-stone-600">Earliest Bargain Period to cross ₹1.00 Cr</div>
                </div>
                <div class="font-mono-num text-sm font-extrabold text-[#9A6E1C]">${recs.fastestCrorepati.period ? `Period ${recs.fastestCrorepati.period}` : '—'}</div>
              </div>

              <div class="p-2.5 rounded-xl bg-white/85 border border-stone-900/15 flex items-center justify-between gap-2">
                <div>
                  <div class="text-[9px] uppercase font-extrabold text-stone-500">🔥 Solo Win Streak</div>
                  <div class="text-[11px] text-stone-600">Active: <b class="font-mono-num text-emerald-700">${prof.stats.currentStreak || 0}</b> · Pass & Play guarded</div>
                </div>
                <div class="text-right font-mono-num shrink-0">
                  <div class="text-[9px] uppercase font-bold text-stone-500">Best</div>
                  <div class="text-sm font-extrabold text-amber-800">${recs.longestWinStreak.value > 0 ? `${recs.longestWinStreak.value} Wins` : '—'}</div>
                </div>
              </div>

              <div class="p-2.5 rounded-xl bg-white/85 border border-stone-900/15 flex items-center justify-between">
                <div>
                  <div class="text-[9px] uppercase font-extrabold text-stone-500">👑 Most Simultaneous Chairman Seats</div>
                  <div class="text-[11px] text-stone-600">Boardroom dominance in one match</div>
                </div>
                <div class="font-mono-num text-sm font-extrabold text-[#9A6E1C]">${recs.mostChairmanSeats.value > 0 ? `${recs.mostChairmanSeats.value} Seats` : '—'}</div>
              </div>

              <div class="p-2.5 rounded-xl bg-white/85 border border-stone-900/15 flex items-center justify-between">
                <div>
                  <div class="text-[9px] uppercase font-extrabold text-stone-500">⚖️ Most Vetoes in 1 Match</div>
                  <div class="text-[11px] text-stone-600">Showdown cards struck down</div>
                </div>
                <div class="font-mono-num text-sm font-extrabold text-rose-700">${recs.mostVetoesInMatch.value > 0 ? `${recs.mostVetoesInMatch.value} Vetoes` : '—'}</div>
              </div>

              <div class="p-2.5 rounded-xl bg-white/85 border border-stone-900/15 flex items-center justify-between">
                <div>
                  <div class="text-[9px] uppercase font-extrabold text-stone-500">📉 Biggest Short-Sell Profit</div>
                  <div class="text-[11px] text-stone-600">Single Short Sell Ticket windfall</div>
                </div>
                <div class="font-mono-num text-sm font-extrabold text-purple-800">${recs.biggestShortProfit.value > 0 ? `+${formatINR(recs.biggestShortProfit.value, true)}` : '—'}</div>
              </div>

              <div class="p-2.5 rounded-xl bg-white/85 border border-stone-900/15 flex items-center justify-between">
                <div>
                  <div class="text-[9px] uppercase font-extrabold text-stone-500">🥇 Biggest Gold Bullion Profit</div>
                  <div class="text-[11px] text-stone-600">Single-match Gold net profit</div>
                </div>
                <div class="font-mono-num text-sm font-extrabold text-amber-800">${recs.biggestGoldProfit.value > 0 ? `+${formatINR(recs.biggestGoldProfit.value, true)}` : '—'}</div>
              </div>

              <div class="p-2.5 rounded-xl bg-white/85 border border-stone-900/15 flex items-center justify-between">
                <div>
                  <div class="text-[9px] uppercase font-extrabold text-stone-500">🔄 Biggest Comeback Victory</div>
                  <div class="text-[11px] text-stone-600">Lowest mid-game rank to finish #1</div>
                </div>
                <div class="font-mono-num text-sm font-extrabold text-emerald-700">${recs.biggestComeback.fromRank > 0 ? `#${recs.biggestComeback.fromRank}/${recs.biggestComeback.playerCount} → #1` : '—'}</div>
              </div>

              <div class="p-2.5 rounded-xl bg-white/85 border border-stone-900/15 flex items-center justify-between">
                <div>
                  <div class="text-[9px] uppercase font-extrabold text-stone-500">⚡ Highest 5-Round Blitz Score</div>
                  <div class="text-[11px] text-stone-600">${recs.highestBlitzScore.value > 0 ? `+${recs.highestBlitzScore.roiPct}% ROI in 5 rounds` : 'Play 5-Rnd Blitz to set'}</div>
                </div>
                <div class="font-mono-num text-sm font-extrabold text-[#194737]">${recs.highestBlitzScore.value > 0 ? formatINR(recs.highestBlitzScore.value, true) : '—'}</div>
              </div>
            </div>
          ` : this.hofTab === 'mastery' ? `
            <!-- 🃏 Card & Stock Mastery Ledger (v5.8c) -->
            ${(() => {
              const mast = StorageManager.loadMastery();
              const stockRows = Object.entries(mast.stocks || {})
                .map(([cid, st]) => ({ cid, name: cid === 'GOLD' ? '🥇 Gold Bullion' : cid === 'NIFTY' ? '📈 NIFTY 50' : (COMPANY_MAP[cid]?.name || cid), ...st }))
                .sort((a, b) => b.pnl - a.pnl);
              const cardRows = Object.entries(mast.cards || {})
                .map(([tid, cnt]) => ({ tid, def: TRUMP_DEFS[tid], cnt }))
                .filter(x => x.def)
                .sort((a, b) => b.cnt - a.cnt);
              return `
                <div class="mt-3 space-y-2">
                  <div class="grid grid-cols-2 gap-1 p-1 rounded-lg bg-stone-900/10">
                    <button onclick="UI.setMasterySubTab('stocks')" class="py-1 rounded text-[10.5px] font-extrabold ${this.masterySubTab === 'stocks' ? 'bg-[#194737] text-white' : 'text-stone-700'}">🏢 Stock Mastery (${stockRows.length})</button>
                    <button onclick="UI.setMasterySubTab('cards')" class="py-1 rounded text-[10.5px] font-extrabold ${this.masterySubTab === 'cards' ? 'bg-[#194737] text-white' : 'text-stone-700'}">🃏 Card Mastery (${cardRows.length})</button>
                  </div>
                  ${this.masterySubTab === 'stocks' ? `
                    <div class="space-y-1 max-h-[48dvh] overflow-y-auto pr-0.5">
                      ${stockRows.length === 0 ? `<div class="p-4 text-center text-xs text-stone-500 bg-white/75 rounded-xl">Complete matches to log lifetime Stock Profit, Chairmanships & Bankruptcies.</div>` :
                        stockRows.map(r => `
                          <div class="p-2 rounded-xl bg-white/85 border border-stone-900/12 flex items-center justify-between gap-2 text-xs">
                            <div class="min-w-0">
                              <div class="font-extrabold text-[#1C1917] truncate">${r.name}</div>
                              <div class="text-[9.5px] font-mono-num text-stone-500">👑 ${r.chairs || 0} Chair · 💥 ${r.bankruptcies || 0} Bust · ${r.matches || 0}G</div>
                            </div>
                            <span class="font-mono-num font-extrabold shrink-0 ${r.pnl >= 0 ? 'text-emerald-700' : 'text-rose-700'}">${r.pnl >= 0 ? '+' : ''}${formatINR(r.pnl, true)}</span>
                          </div>
                        `).join('')}
                    </div>
                  ` : `
                    <div class="space-y-1 max-h-[48dvh] overflow-y-auto pr-0.5">
                      ${cardRows.length === 0 ? `<div class="p-4 text-center text-xs text-stone-500 bg-white/75 rounded-xl">Play Classic Trumps & Wild Cards in matches to build your Card Mastery ledger.</div>` :
                        cardRows.map(c => `
                          <div class="p-2 rounded-xl bg-white/85 border border-stone-900/12 flex items-center justify-between gap-2 text-xs">
                            <span class="font-extrabold text-[#1C1917] truncate">${c.def.icon} ${c.def.title}</span>
                            <span class="px-2 py-0.5 rounded bg-purple-100 text-purple-900 font-mono-num text-[10px] font-extrabold shrink-0">${c.cnt}× Played</span>
                          </div>
                        `).join('')}
                    </div>
                  `}
                </div>
              `;
            })()}
          ` : `
            <!-- Personal Trader Profile & Achievements -->
            <div class="mt-3 space-y-2.5">
              ${(() => {
                const prog = StorageManager.loadProgression();
                const rInfo = StorageManager.getCareerRankInfo(prog.xp);
                return `
                  <div class="p-2.5 rounded-xl bg-gradient-to-r from-[#194737] to-[#23392E] text-[#F7F2E7] border border-[#C59B43] space-y-1">
                    <div class="flex items-center justify-between">
                      <span class="text-xs font-extrabold">${rInfo.current.icon} Rank ${rInfo.current.rank} · ${rInfo.current.title}</span>
                      <span class="text-[10px] font-mono-num text-[#FFE58F] font-extrabold">${rInfo.xp.toLocaleString('en-IN')} XP</span>
                    </div>
                    <div class="h-1.5 rounded-full bg-black/40 overflow-hidden">
                      <div class="h-full bg-[#E2C070]" style="width:${rInfo.pct}%"></div>
                    </div>
                    <div class="flex items-center justify-between text-[9.5px] font-mono-num text-white/80">
                      <span>🏆 Campaign: ${prog.campaignCleared.length}/8</span>
                      <span>🎯 Bounties: ${prog.bountiesCompleted || 0}</span>
                      <span>♾️ Endless Best: P${prog.endlessBestPeriod || 0}</span>
                    </div>
                  </div>
                `;
              })()}
              <div class="grid grid-cols-4 gap-1.5 font-mono-num text-center">
                <div class="p-2 rounded-xl bg-white/85 border border-stone-900/15">
                  <div class="text-[8px] uppercase font-bold text-stone-500">Win Rate</div>
                  <div class="text-sm font-extrabold text-[#194737]">${prof.winRate}%</div>
                </div>
                <div class="p-2 rounded-xl bg-white/85 border border-stone-900/15">
                  <div class="text-[8px] uppercase font-bold text-stone-500">Streak</div>
                  <div class="text-sm font-extrabold text-amber-800">🔥 ${prof.stats.currentStreak || 0}</div>
                </div>
                <div class="p-2 rounded-xl bg-white/85 border border-stone-900/15">
                  <div class="text-[8px] uppercase font-bold text-stone-500">Games</div>
                  <div class="text-sm font-extrabold text-[#1C1917]">${prof.stats.gamesPlayed}</div>
                </div>
                <div class="p-2 rounded-xl bg-white/85 border border-stone-900/15">
                  <div class="text-[8px] uppercase font-bold text-stone-500">W / F</div>
                  <div class="text-sm font-extrabold text-[#9A6E1C]">${prof.stats.wins}/${prof.stats.forfeits}</div>
                </div>
              </div>

              <div class="grid grid-cols-1 gap-1.5 text-xs">
                <div class="p-2 rounded-xl bg-white/85 border border-stone-900/15 flex items-center justify-between">
                  <span class="font-bold text-stone-600">🍀 Luckiest Stock</span>
                  <span class="font-mono-num font-extrabold text-emerald-700">
                    ${prof.luckiestStock ? `${prof.luckiestStock.name} (+${formatINR(prof.luckiestStock.pnl, true)})` : '—'}
                  </span>
                </div>
                <div class="p-2 rounded-xl bg-white/85 border border-stone-900/15 flex items-center justify-between">
                  <span class="font-bold text-stone-600">💀 Nemesis Stock</span>
                  <span class="font-mono-num font-extrabold text-rose-700">
                    ${prof.nemesisStock ? `${prof.nemesisStock.name} (${formatINR(prof.nemesisStock.pnl, true)})` : '—'}
                  </span>
                </div>
                <div class="p-2 rounded-xl bg-white/85 border border-stone-900/15 flex items-center justify-between">
                  <span class="font-bold text-stone-600">😈 Nemesis AI Rival</span>
                  <span class="font-extrabold text-[#1C1917]">
                    ${prof.nemesisRival ? `${prof.nemesisRival.icon} ${prof.nemesisRival.name} (${prof.nemesisRival.losses}×)` : '—'}
                  </span>
                </div>
              </div>

              <!-- 👁️ The Operator's Dossier (Adaptive Boss AI Memory, v5.8c) -->
              ${(() => {
                const dos = StorageManager.getOperatorDossierSummary();
                const ap = dos.profile;
                return `
                  <div class="p-2.5 rounded-xl bg-gradient-to-r from-zinc-900 to-purple-950 text-[#F7F2E7] border border-purple-400/50 space-y-1.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-[9.5px] uppercase tracking-wider font-extrabold text-[#FFE58F]">👁️ The Operator’s Dossier (${ap.samples}G)</span>
                      <button onclick="UI.resetOperatorMemory()" class="px-2 py-0.5 rounded bg-white/15 text-[9px] font-bold text-rose-200">🔄 Reset AI</button>
                    </div>
                    <div class="text-[11px] font-bold text-purple-100 leading-snug">${dos.headline}</div>
                    ${ap.samples > 0 ? `
                      <div class="grid grid-cols-3 gap-1 text-[9px] font-mono-num text-center pt-0.5">
                        <div class="p-1 rounded bg-black/35"><div class="text-white/55">Honesty</div><div class="font-extrabold text-emerald-300">${Math.round(ap.tapeHonesty * 100)}%</div></div>
                        <div class="p-1 rounded bg-black/35"><div class="text-white/55">Chair Rush</div><div class="font-extrabold text-amber-300">${Math.round(ap.boardroomDrive * 100)}%</div></div>
                        <div class="p-1 rounded bg-black/35"><div class="text-white/55">Cash Hold</div><div class="font-extrabold text-sky-300">${Math.round(ap.cashHoarding * 100)}%</div></div>
                      </div>
                    ` : ''}
                    <div class="text-[8.5px] text-white/60">Used by 🦈 Syndicate (moderate cross-match) & 👁️ Dalal God (deep cross-match + live).</div>
                  </div>
                `;
              })()}

              <!-- Full Career Profile Backup / Restore (v5.6b) -->
              <div class="p-2.5 rounded-xl bg-white/85 border border-[#C59B43]/60 space-y-1.5">
                <div class="text-[9.5px] uppercase font-extrabold text-[#9A6E1C]">💾 Career Data Safety</div>
                <div class="text-[10px] text-stone-600 leading-snug">Back up Hall of Fame, Records, Badges, Daily history, Names, Avatars & House Presets to a JSON file.</div>
                <div class="grid grid-cols-2 gap-1.5 pt-0.5">
                  <button onclick="UI.exportFullProfileBackup()" class="py-2 rounded-lg bg-[#194737] text-white font-extrabold text-[10.5px]">📤 Backup Profile</button>
                  <button onclick="UI.triggerImportJSON()" class="py-2 rounded-lg bg-stone-900/12 text-[#1C1917] font-extrabold text-[10.5px]">📥 Restore Profile</button>
                </div>
                ${this.resetConfirmStage === 0 ? `
                  <button onclick="UI.requestResetAllProgress()" class="w-full py-1.5 rounded-lg bg-rose-700/10 border border-rose-700/30 text-rose-900 font-extrabold text-[10px]">
                    🗑️ Reset All Career Progress
                  </button>
                ` : `
                  <div class="p-2 rounded-lg bg-rose-50 border border-rose-500 space-y-1.5">
                    <div class="text-[10px] font-extrabold text-rose-900">⚠️ Permanently wipe Hall of Fame, 24 Badges, 12 Records & Saved Match? Back up your Profile first!</div>
                    <div class="grid grid-cols-2 gap-1.5">
                      <button onclick="UI.cancelResetAllProgress()" class="py-1.5 rounded bg-stone-200 text-stone-800 font-bold text-[10px]">Cancel</button>
                      <button onclick="UI.confirmResetAllProgress()" class="py-1.5 rounded bg-rose-700 text-white font-extrabold text-[10px]">Yes, Wipe Everything</button>
                    </div>
                  </div>
                `}
                ${this.profileNotice ? `<div class="text-[10px] font-bold text-emerald-800">${this.profileNotice}</div>` : ''}
              </div>

              <!-- ⚔️ Rival Head-to-Head Ledger (v5.7a) -->
              <div class="p-2.5 rounded-xl bg-white/85 border border-stone-900/15 space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="text-[9.5px] uppercase font-extrabold text-stone-600">⚔️ Rival Head-to-Head Ledger</span>
                  <span class="text-[9px] font-mono-num text-stone-500">W – L (Solo)</span>
                </div>
                <div class="space-y-1">
                  ${prof.rivalH2HList.map(r => `
                    <div class="flex items-center justify-between text-[10.5px] px-2 py-1 rounded-lg bg-stone-900/5">
                      <span class="font-bold text-[#1C1917] truncate">${r.icon} ${r.name} <span class="text-[9px] font-normal text-stone-500">${r.tag}</span></span>
                      <span class="font-mono-num font-extrabold shrink-0 ${r.total === 0 ? 'text-stone-400' : r.wins >= r.losses ? 'text-emerald-700' : 'text-rose-700'}">
                        ${r.total === 0 ? '0 – 0' : `${r.wins}W – ${r.losses}L (${r.winPct}%)`}
                      </span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- 24 Dalal Street Badges with 4 Category Filter Pills -->
              <div>
                <div class="flex items-center justify-between mb-1.5">
                  <span class="text-[9.5px] uppercase font-extrabold text-stone-500">🎖️ Dalal Street Badges (${unlockedCount}/${ACHIEVEMENT_DEFS.length})</span>
                </div>
                <div class="flex gap-1 overflow-x-auto pb-1 mb-1.5">
                  ${ACHIEVEMENT_CATEGORIES.map(c => `
                    <button onclick="UI.setHofBadgeCat('${c.id}')" class="shrink-0 px-2 py-1 rounded-lg text-[9.5px] font-extrabold border ${this.hofBadgeCat === c.id ? 'bg-[#194737] text-white border-[#194737]' : 'bg-white text-stone-700 border-stone-900/15'}">
                      ${c.label}
                    </button>
                  `).join('')}
                </div>
                <div class="grid grid-cols-2 gap-1.5">
                  ${ACHIEVEMENT_DEFS.filter(a => this.hofBadgeCat === 'all' || a.cat === this.hofBadgeCat).map(a => {
                    const got = !!unlockedMap[a.id];
                    return `
                      <div class="p-2 rounded-xl border ${got ? 'bg-amber-50 border-[#C59B43]' : 'bg-white/55 border-stone-900/10 opacity-60'}">
                        <div class="flex items-center gap-1.5">
                          <span class="text-base">${a.icon}</span>
                          <span class="text-[10.5px] font-extrabold text-[#1C1917] leading-tight">${a.title}</span>
                        </div>
                        <div class="text-[9.5px] text-stone-600 mt-1 leading-snug">${a.desc}</div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          `}
        </div>
      </div>
    `;
  },

  // --- M4/v5.6d: UNIVERSAL INSTALL GUIDE MODAL (iOS / ANDROID CHROME / SAMSUNG INTERNET) ---
  renderIOSInstallModal() {
    const ua = navigator.userAgent || '';
    const isIOS = PWAManager.isIOS;
    const isSamsung = /SamsungBrowser/i.test(ua);
    const title = isIOS
      ? '📲 Install on iPhone / iPad'
      : isSamsung
        ? '📲 Install in Samsung Internet'
        : '📲 Install on Android Chrome';
    const stepsHtml = isIOS
      ? `
          <li>Tap the <b>Share</b> button (square with upward arrow) in Safari’s toolbar.</li>
          <li>Scroll down and tap <b>“Add to Home Screen”</b>.</li>
          <li>Tap <b>Add</b> — Dalal Street launches full-screen offline!</li>
        `
      : isSamsung
        ? `
          <li>Tap the <b>Download / Install</b> icon in the address bar, or tap <b>☰ Menu</b> at the bottom.</li>
          <li>Tap <b>“Add page to” → “Home screen”</b> (or <b>Apps screen</b>).</li>
          <li>Tap <b>Install</b> — launches full-screen with haptics & offline cache!</li>
        `
        : `
          <li>Tap the <b>⋮ Menu</b> (top-right corner of Chrome).</li>
          <li>Tap <b>“Install app”</b> (or <b>“Add to Home screen” → “Install”</b>).</li>
          <li>Tap <b>Install</b> — Dalal Street installs as an offline full-screen app!</li>
        `;

    return `
      <div class="fixed inset-0 z-[60] bg-black/82 flex items-center justify-center p-4" onclick="if(event.target===this) UI.closeIOSInstall()">
        <div class="ledger-paper w-full max-w-[380px] rounded-2xl p-5 pl-8 border-2 border-[#C59B43] shadow-2xl animate-pop-in">
          <div class="flex items-center justify-between">
            <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">${title}</h3>
            <button onclick="UI.closeIOSInstall()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>
          <ol class="mt-3 space-y-2 text-xs text-stone-800 list-decimal pl-4 leading-relaxed">
            ${stepsHtml}
          </ol>
          <p class="mt-2.5 text-[10px] text-stone-600">Once installed, the app runs straight from your phone’s storage and only checks for updates on launch.</p>
          <button onclick="UI.closeIOSInstall()" class="btn-brass mt-3.5 w-full py-2.5 rounded-xl font-extrabold text-xs uppercase">Got It</button>
        </div>
      </div>
    `;
  },

  renderHowToPlayModal() {
    const walkthroughSteps = [
      { icon: '💰', title: '1. Goal & Net Worth', body: 'Finish with the highest <b>Net Worth = Liquid Cash + Share Value − Margin Debt</b> after the final Bargain Period (or cross ₹5 Cr in Endless Mode). In Complex Mode, completing your <b>🎯 Secret Mandate</b> adds a +₹4.5L–₹6L Endgame cash bonus.' },
      { icon: '🃏', title: '2. Read Your Secret Hand', body: 'Each round, traders receive 10 private cards (9 for Arbitrageur). Your <b>Hand Signal strip</b> sums your Bull (+₹) and Bear (−₹) cards per stock — buy your Bull stocks and dump or freeze Bear stocks.' },
      { icon: '🏛️', title: '3. Trading Turns & Skip Controls', body: 'Take 3 turns per round (2 in Blitz) in <b>1K lots</b>. Watch <b>📡 Floor Tape</b> to spot rival buys, tap <b>Skip ⏩</b> during AI turns to jump straight to your turn, and tap any chip on the <b>📡 Floor Intel</b> strip to inspect live rules.' },
      { icon: '👑', title: '4. 3-Tier Boardroom & Hung Boards', body: 'Board seats scale with the Bank Share Pool (<b>2L / 5L / 10L</b>): <b>🎖️ VP</b> (25K / 50K / 100K) gets a <b>50% Half-Shield</b> on 1 own card; <b>🏅 Director</b> (50K / 100K / 200K) cancels 1 own card; <b>👑 Sole Chairman</b> (100K / 200K / 400K, strict #1) cancels <b>ANY card</b> + uses free <b>🏛️ Boardroom Power</b> (💰 ₹5/sh Dividend or 📈 +₹5 Reinvest). If 2+ players tie at the top, a <b>🏛️ Hung Board</b> forms: no Chairman, and tied leaders drop to Director vetoes!' },
      { icon: '💥', title: '5. Showdown, To My Veto & Delisting', body: 'After Turn 3, cards flip with the <b>Player Ribbon unblurred</b> and live <b>Active Stakes</b> P&L swings. Tap <b>⏩ My Veto</b> to fast-forward straight to your next veto! Hits to ₹0 wipe out shares (reset to ₹20; 2nd bust in 15–20 rnd / Endless delists for a <b>🔄 Fresh IPO</b>).' },
      { icon: '📈', title: '6. NIFTY 50, Gold & Sectors', body: 'Hold <b>20K+ in 2+ same-sector stocks</b> for a <b>🏭 +₹20K Sector Bonus</b>. <b>📈 NIFTY 50</b> tracks Rupee-Weighted board movement plus Macro, Market Cycle, and <b>FII Panic Drag</b> (−5% to −8% on multi-stock crashes) so it rises and falls realistically. <b>🥇 Gold</b> swings ±15–25% with a ₹25 floor.' },
      { icon: '🎛️', title: '7. Simple vs. Complex Mode & Career', body: 'Toggle <b>🎯 Simple</b> (clean classic tabletop) or <b>🔥 Complex</b> (Market Cycles, Slippage, Contagion, 2% STT, Broker Personas, Secret Mandates & 10-Tier Ascension) anytime in <b>⚙️ Settings</b> or the Lobby header. Climb <b>15 Broker Ranks</b> via matches & the <b>Daily 3-Contract Bounty Board</b>, and relive matches on the <b>📈 Line-Graph / All-Turns Replay</b>.' }
    ];
    const ws = walkthroughSteps[this.walkthroughStep] || walkthroughSteps[0];

    return `
      <div class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-3" onclick="if(event.target===this) UI.closeHowToPlay()">
        <div class="ledger-paper w-full max-w-[440px] max-h-[88dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-[#C59B43] animate-pop-in">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">Dalal Street Rulebook</h3>
            <button onclick="UI.closeHowToPlay()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>
          <div class="grid grid-cols-4 gap-1 p-1 rounded-xl bg-stone-900/10 mb-3">
            <button onclick="UI.setRulesTab('walkthrough')" class="py-1.5 rounded-lg text-[9.5px] font-extrabold ${this.rulesTab === 'walkthrough' ? 'bg-[#194737] text-white shadow' : 'text-stone-700'}">🎓 Tour</button>
            <button onclick="UI.setRulesTab('rules')" class="py-1.5 rounded-lg text-[9.5px] font-extrabold ${this.rulesTab === 'rules' ? 'bg-[#194737] text-white shadow' : 'text-stone-700'}">📖 Rules</button>
            <button onclick="UI.setRulesTab('complex')" class="py-1.5 rounded-lg text-[9.5px] font-extrabold ${this.rulesTab === 'complex' ? 'bg-[#194737] text-white shadow' : 'text-stone-700'}">🔥 Complex</button>
            <button onclick="UI.setRulesTab('glossary')" class="py-1.5 rounded-lg text-[9.5px] font-extrabold ${this.rulesTab === 'glossary' ? 'bg-[#194737] text-white shadow' : 'text-stone-700'}">🃏 32 Cards</button>
          </div>

          ${this.rulesTab === 'walkthrough' ? `
            <div class="space-y-3">
              <div class="p-3 rounded-xl bg-white/90 border border-[#C59B43]/60 space-y-2">
                <div class="flex items-center justify-between">
                  <span class="text-[9.5px] uppercase tracking-wider font-extrabold text-[#9A6E1C]">Step ${this.walkthroughStep + 1} of ${walkthroughSteps.length}</span>
                  <span class="text-xl">${ws.icon}</span>
                </div>
                <h4 class="font-serif-heritage text-base font-extrabold text-[#1C1917]">${ws.title}</h4>
                <p class="text-xs text-stone-800 leading-relaxed">${ws.body}</p>
              </div>
              <div class="flex gap-1 justify-center">
                ${walkthroughSteps.map((_, i) => `<button onclick="UI.setWalkthroughStep(${i})" class="h-1.5 rounded-full transition-all ${i === this.walkthroughStep ? 'w-6 bg-[#194737]' : 'w-2 bg-stone-400'}"></button>`).join('')}
              </div>
              <div class="flex items-center justify-between gap-2">
                <button onclick="UI.setWalkthroughStep(${Math.max(0, this.walkthroughStep - 1)})" ${this.walkthroughStep === 0 ? 'disabled' : ''} class="px-3 py-2 rounded-xl bg-stone-900/10 text-stone-800 font-bold text-xs disabled:opacity-30">← Prev</button>
                ${this.walkthroughStep < walkthroughSteps.length - 1 ? `
                  <button onclick="UI.setWalkthroughStep(${this.walkthroughStep + 1})" class="px-4 py-2 rounded-xl bg-[#194737] text-white font-extrabold text-xs">Next Step →</button>
                ` : `
                  <button onclick="UI.setRulesTab('complex')" class="px-4 py-2 rounded-xl bg-[#C59B43] text-[#1C1917] font-extrabold text-xs">Explore Complex →</button>
                `}
              </div>
            </div>
          ` : this.rulesTab === 'rules' ? `
            <div class="space-y-2.5 text-xs text-stone-800 leading-relaxed">
              <div class="p-2.5 rounded-xl bg-white/90 border border-[#C59B43]/60 space-y-1">
                <div class="text-[9.5px] uppercase font-extrabold text-[#9A6E1C]">👑 Pool-Scaled 3-Tier Boardroom &amp; Vetoes</div>
                <div class="grid grid-cols-4 gap-1 text-[9.5px] font-mono-num text-center pt-0.5">
                  <div class="font-extrabold text-stone-500">Pool</div><div class="font-extrabold text-sky-900">🎖️ VP</div><div class="font-extrabold text-amber-900">🏅 Dir</div><div class="font-extrabold text-[#194737]">👑 Chair</div>
                  <div class="font-bold">2L</div><div>25K</div><div>50K</div><div>100K</div>
                  <div class="font-bold">5L</div><div>50K</div><div>100K</div><div>200K</div>
                  <div class="font-bold">10L</div><div>100K</div><div>200K</div><div>400K</div>
                </div>
                <div class="text-[10px] text-stone-700 pt-1 space-y-0.5">
                  <div>• <b>🎖️ VP (50% Half-Shield):</b> Cuts 1 of your own cards in HALF (e.g. −₹20 → −₹10, −₹15 → −₹5).</div>
                  <div>• <b>🏅 Director:</b> Cancels 1 of your own cards completely (₹0).</div>
                  <div>• <b>👑 Sole Chairman:</b> Strict #1 stake. Cancels <b>ANY</b> card + 1/period Boardroom Power (💰 ₹5/sh Dividend or 📈 +₹5).</div>
                  <div>• <b>🏛️ Hung Board:</b> Tied at top stake → No Chairman! Tied leaders drop to Director vetoes until someone buys +1K.</div>
                </div>
              </div>
              <p><b>Showdown &amp; Skip Controls:</b> Tap <b>Skip ⏩</b> on AI turns to jump to your turn; tap <b>⏩ My Veto</b> in Showdown to skip directly to your next veto prompt without missing a decision.</p>
              <p><b>NIFTY 50, Gold &amp; Breaking Wire:</b> <b>📈 NIFTY 50</b> uses Rupee-Weighted board moves + Macro/Cycle shocks + FII Panic Drag (−5% to −8% when 2+ stocks crash). Every Gazette opens with a <b>📡 Breaking Wire</b> headline, and Endgame features the <b>📰 Closing Bell Chronicle</b> + <b>📈 Line-Graph / All-Turns Replay</b>.</p>
              <p><b>15-Rank Career &amp; Daily Bounties:</b> Earn XP across 15 ranks (Prestige at Rank 15). Complete up to <b>3 Daily Bounties</b> per day (Pro+ · Top-2 finish). Hardcore badges require Pro+ &amp; ≤₹10L start.</p>
              <p><b>Desktop Hotkeys:</b> <b>1–8</b> (stocks), <b>G</b> (Gold), <b>N</b> (NIFTY), <b>Space</b> (Pass / Next), <b>P</b> (Pause), <b>S</b> (Sheet), <b>A</b> (ROI), <b>Esc</b> (Close).</p>
            </div>
          ` : this.rulesTab === 'complex' ? `
            <div class="space-y-2.5 text-xs text-stone-800">
              <div class="p-2.5 rounded-xl bg-amber-50 border border-[#C59B43]/60 space-y-1">
                <div class="text-[9.5px] uppercase font-extrabold text-[#9A6E1C]">🎛️ Simple vs. Complex Mode</div>
                <div class="text-[10.5px] leading-snug">Switch anytime in <b>⚙️ Settings</b> or the Lobby header. <b>🎯 Simple</b> runs lean classic rules; <b>🔥 Complex</b> unlocks Volatility Rules, Personas, Secret Mandates &amp; Ascension (while keeping Play clutter-free via the <b>📡 Floor Intel</b> chip strip).</div>
              </div>

              <div class="space-y-1">
                <div class="text-[9.5px] uppercase font-extrabold text-rose-900">🌊 4 Volatility &amp; Market Rules</div>
                <div class="grid grid-cols-1 gap-1 text-[10.5px]">
                  <div class="p-2 rounded-xl bg-white/90 border border-stone-900/12"><b>🌊 Market Cycles:</b> Shifts every 2–3 periods (Bull Run, FII Sell-Off, RBI Squeeze 2× margin int, Retail Mania 1.5× Small/Mid swings, Stagflation ±₹20 whipsaws).</div>
                  <div class="p-2 rounded-xl bg-white/90 border border-stone-900/12"><b>⚖️ Intraday Slippage:</b> Every 50K net shares bought bumps price +₹5 intraday; every 50K dumped drops −₹5 (capped ±₹15).</div>
                  <div class="p-2 rounded-xl bg-white/90 border border-stone-900/12"><b>🦠 Sector Contagion:</b> A ≥₹25 crash or bust hits same-sector peers −₹10; a ₹200+ mega-rally lifts peers +₹5.</div>
                  <div class="p-2 rounded-xl bg-white/90 border border-stone-900/12"><b>🧾 2% STT &amp; Escalating Debt:</b> 2% brokerage/STT on trades + consecutive Margin rounds escalate 10% → 15% → 25%.</div>
                  <div class="p-2 rounded-xl bg-amber-50/90 border border-[#C59B43]/55"><b>🔨 Pre-Market Mystery Auctions:</b> Before Period 1 &amp; Period 6, bid secretly on 3 bundles (Share Block + 1 Hidden Price Card + 1 Mystery Wild). Highest bidder wins!</div>
                  <div class="p-2 rounded-xl bg-orange-50/90 border border-orange-400/60"><b>🔥 Hot Rumors &amp; Auditor Shocks:</b> 1–2 stocks carry a 50/50 rumor (+₹20 Blockbuster vs. −₹30 SEBI/Auditor Shock). Play <b>🕵️ Insider Peek</b> (or Tape Reader) to verify the truth!</div>
                  <div class="p-2 rounded-xl bg-sky-50/90 border border-sky-400/60"><b>🤝 Forced M&amp;A Buyouts:</b> If a Small-Cap drops ≤₹20 while a same-sector peer (≥₹120) or Blue-Chip (≥₹140) thrives, a forced buyout pays ₹25/sh + <b>+₹1.5L / +₹75K</b> Takeover Bonuses to the top 2 holders and launches a Fresh IPO!</div>
                </div>
              </div>

              <div class="space-y-1">
                <div class="text-[9.5px] uppercase font-extrabold text-[#194737]">🎩 5 Unlockable Broker Personas</div>
                <div class="space-y-1 text-[10px]">
                  ${BROKER_ARCHETYPES.map(ar => `
                    <div class="p-1.5 rounded-lg bg-white/90 border border-stone-900/12 flex items-start justify-between gap-2">
                      <div><b>${ar.icon} ${ar.name}</b> <span class="text-stone-500">(R${ar.rank})</span>: <span class="text-emerald-900">${ar.perk}</span> · <span class="text-rose-800">${ar.drawback}</span></div>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="p-2 rounded-xl bg-emerald-50 border border-emerald-500/50 space-y-1 text-[10px]">
                <div class="text-[9.5px] uppercase font-extrabold text-emerald-900">🎯 6 Secret Match Mandates (+₹4.5L–₹6L Bonus)</div>
                <div>Each Complex match deals 1 hidden goal (Sector Baron, Fully Deployed, Boardroom Raider, Index Architect, Zero-Debt Discipline, or Blue-Chip Fortress). Check live progress in <b>📡 Floor Intel</b>.</div>
              </div>

              <div class="p-2.5 rounded-xl bg-rose-950 text-rose-50 border border-rose-400/50 space-y-1 text-[9.5px]">
                <div class="text-[9.5px] uppercase font-extrabold text-rose-300">🔥 10-Tier Ascension Ladder (Win Pro+ ≤₹10L to Climb)</div>
                ${ASCENSION_LEVELS.slice(1).map(a => `<div><b>${a.short} · ${a.title}:</b> ${a.desc}</div>`).join('')}
              </div>
            </div>
          ` : `
            <div class="space-y-3 text-xs">
              <div>
                <div class="text-[10px] uppercase font-extrabold text-[#9A6E1C] mb-1">★ Classic Core Trumps (7 · Always ON)</div>
                <div class="space-y-1.5">
                  ${CLASSIC_IDS.map(id => {
                    const t = TRUMP_DEFS[id];
                    const m = CARD_RULEBOOK_META[id] || {};
                    return `
                      <div class="p-2 rounded-xl bg-amber-50/90 border border-[#C59B43]/60">
                        <div class="flex items-center justify-between gap-1">
                          <span class="font-extrabold text-[#1C1917]">${t.icon} ${t.title}</span>
                          <span class="px-1.5 py-0.5 rounded bg-[#C59B43]/25 text-[#8A641E] text-[8.5px] font-extrabold shrink-0">${m.timing || t.short}</span>
                        </div>
                        <div class="text-[10.5px] text-stone-700 mt-0.5 leading-snug">${t.desc}</div>
                        ${m.tip ? `<div class="text-[9.5px] text-emerald-900 font-semibold mt-1">💡 ${m.tip}</div>` : ''}
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>

              <div class="space-y-2.5">
                <div class="text-[10px] uppercase font-extrabold text-purple-800">⚡ Dalal Street Wild Pool (25 Cards · 5 Categories × 5)</div>
                ${WILD_CATEGORIES.map(cat => {
                  const catCards = WILD_IDS.map(id => TRUMP_DEFS[id]).filter(t => t && t.group === cat.id);
                  return `
                    <div class="space-y-1">
                      <div class="text-[9.5px] uppercase tracking-wider font-black ${cat.hdrCls}">${cat.icon} ${cat.title} (${catCards.length})</div>
                      ${catCards.map(t => {
                        const m = CARD_RULEBOOK_META[t.id] || {};
                        return `
                          <div class="p-2 rounded-xl bg-white/90 border border-stone-900/15">
                            <div class="flex items-center justify-between gap-1">
                              <span class="font-extrabold text-[#1C1917]">${t.icon} ${t.title}</span>
                              <span class="px-1.5 py-0.5 rounded border text-[8.5px] font-extrabold shrink-0 ${cat.badgeCls}">${m.timing || t.short}</span>
                            </div>
                            <div class="text-[10.5px] text-stone-700 mt-0.5 leading-snug">${t.desc}</div>
                            ${m.tip ? `<div class="text-[9.5px] text-stone-800 font-semibold mt-1">💡 ${m.tip}</div>` : ''}
                          </div>
                        `;
                      }).join('')}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `}
        </div>
      </div>
    `;
  },

  // --- v5.7b + v5.10b: 4-STEP SETUP GUIDED TOUR MODAL ---
  renderSetupGuideModal() {
    const steps = [
      {
        title: '1. Choose Simple or Complex Mode',
        icon: '🎛️',
        body: 'Tap the <b>🎯 Simple / 🔥 Complex</b> pill in the Lobby (or inside ⚙️ Settings). Start in <b>Simple</b> for pure classic tabletop, or switch to <b>Complex</b> for Market Cycles, Slippage, Sector Contagion, Personas, Secret Mandates &amp; Ascension.'
      },
      {
        title: '2. Seats & 5 AI Difficulty Tiers',
        icon: '🦈',
        body: 'Play <b>🤖 Solo AI</b>, <b>👥 Pass &amp; Play</b>, or <b>⚡ Hybrid</b> with 2–8 seats. Learn on <b>Casual (Undo)</b>, then climb through <b>Pro</b>, <b>Big Bull 🔥</b>, <b>🦈 Syndicate</b>, and <b>👁️ Dalal God</b>.'
      },
      {
        title: '3. 3-Tier Boardroom & Rules',
        icon: '👑',
        body: 'Board seats scale with your Share Pool (<b>2L / 5L / 10L</b>): <b>🎖️ VP</b> halves 1 own card, <b>🏅 Director</b> cancels 1 own card, and <b>👑 Sole Chairman</b> cancels ANY card (ties cause a <b>🏛️ Hung Board</b>!). Pick 1-tap Rule Presets or customize in the <b>⚙️ Rules</b> tab.'
      },
      {
        title: '4. Pick 6 or 8 Indian Stocks',
        icon: '🏢',
        body: 'Choose from <b>30 Indian stocks</b> or dynamic random presets, plus <b>📈 NIFTY 50</b> and <b>🥇 Gold</b>. Tap any chip on the in-match <b>📡 Floor Intel</b> bar to check live market conditions anytime.'
      }
    ];
    const st = steps[this.setupGuideStep] || steps[0];
    const isLast = this.setupGuideStep >= steps.length - 1;

    return `
      <div class="fixed inset-0 z-[60] bg-black/82 flex items-center justify-center p-4" onclick="if(event.target===this) UI.closeSetupGuide()">
        <div class="ledger-paper w-full max-w-[395px] rounded-2xl p-5 pl-8 border-2 border-[#C59B43] shadow-2xl animate-pop-in">
          <div class="flex items-center justify-between">
            <span class="text-[10px] uppercase tracking-widest font-extrabold text-[#9A6E1C]">🎓 Setup Guided Tour (${this.setupGuideStep + 1}/${steps.length})</span>
            <button onclick="UI.closeSetupGuide()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>
          <div class="mt-2 flex items-center gap-2">
            <span class="text-2xl">${st.icon}</span>
            <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">${st.title}</h3>
          </div>
          <p class="mt-2 text-xs text-stone-800 leading-relaxed">${st.body}</p>

          <div class="mt-4 flex items-center justify-between gap-2">
            <button onclick="UI.prevSetupGuideStep()" ${this.setupGuideStep === 0 ? 'disabled' : ''} class="px-3 py-2 rounded-xl bg-stone-900/10 text-stone-800 font-bold text-xs disabled:opacity-30">← Back</button>
            ${isLast ? `
              <button onclick="UI.closeSetupGuide()" class="px-4 py-2 rounded-xl bg-[#194737] text-white font-extrabold text-xs">Done</button>
            ` : `
              <button onclick="UI.nextSetupGuideStep()" class="px-4 py-2 rounded-xl bg-[#194737] text-white font-extrabold text-xs">Next →</button>
            `}
          </div>

          <div class="mt-3 pt-3 border-t border-stone-900/15">
            <button onclick="UI.applyBeginnerSetupAndStart()" class="btn-brass w-full py-2.5 rounded-xl font-extrabold text-xs uppercase shadow">
              🎓 Apply Beginner Setup &amp; Start with Coach →
            </button>
            <div class="text-[9.5px] text-stone-600 text-center mt-1">6 Classic Stocks · Casual AI (Undo) · Period 1 Floor Coach ON</div>
          </div>
        </div>
      </div>
    `;
  },

  // --- v5.8: 8-STAGE DALAL STREET CAMPAIGN MODAL ---
  renderCampaignModal() {
    const prog = StorageManager.loadProgression();
    const cleared = prog.campaignCleared || [];
    const maxCleared = cleared.length > 0 ? Math.max(...cleared) : 0;

    return `
      <div class="fixed inset-0 z-[60] bg-black/82 flex items-center justify-center p-3" onclick="if(event.target===this) UI.closeCampaign()">
        <div class="ledger-paper w-full max-w-[424px] max-h-[88dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-[#C59B43] shadow-2xl animate-pop-in">
          <div class="flex items-center justify-between border-b-2 border-stone-900/20 pb-2">
            <div>
              <div class="text-[9px] uppercase tracking-[0.2em] font-extrabold text-[#9A6E1C]">Offline Boss Ladder (${cleared.length}/8 Cleared)</div>
              <h2 class="font-serif-heritage text-xl font-extrabold text-[#1C1917]">🏆 Dalal Street Campaign</h2>
            </div>
            <button onclick="UI.closeCampaign()" class="w-8 h-8 rounded-full bg-stone-900/10 font-bold text-stone-800">✕</button>
          </div>
          <p class="mt-2 text-[11px] text-stone-700">Finish <b>#1</b> in each handcrafted stage to unlock the next boss and bank huge first-clear Career XP bonuses.</p>

          <div class="mt-3 space-y-2">
            ${CAMPAIGN_STAGES.map(st => {
              const isCleared = cleared.includes(st.id);
              const isUnlocked = st.id === 1 || st.id <= maxCleared + 1;
              return `
                <div class="p-2.5 rounded-xl border ${isCleared ? 'bg-emerald-50/90 border-emerald-600/50' : isUnlocked ? 'bg-white/90 border-[#C59B43]' : 'bg-stone-200/60 border-stone-900/10 opacity-60'}">
                  <div class="flex items-center justify-between gap-2">
                    <div class="min-w-0">
                      <div class="text-xs font-extrabold text-[#1C1917] truncate">
                        ${st.icon} Stage ${st.id}: ${st.title}
                        ${isCleared ? `<span class="ml-1 px-1.5 py-0.2 rounded bg-emerald-700 text-white text-[8.5px]">✓ CLEAR</span>` : ''}
                      </div>
                      <div class="text-[10px] font-semibold text-stone-600">${st.summary}</div>
                      <div class="text-[9.5px] font-mono-num font-bold text-[#9A6E1C] mt-0.5">Boss: ${st.boss} · First-Clear +${st.xpReward} XP</div>
                    </div>
                    <button onclick="UI.startCampaignStage(${st.id})" ${!isUnlocked ? 'disabled' : ''}
                      class="shrink-0 px-2.5 py-1.5 rounded-lg text-[10px] font-extrabold uppercase ${isUnlocked ? 'bg-[#194737] text-white shadow' : 'bg-stone-300 text-stone-500'}">
                      ${!isUnlocked ? '🔒 Locked' : isCleared ? 'Replay' : 'Play →'}
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  },

  // --- v5.8b: UNIFIED SETTINGS & ACCESSIBILITY DRAWER ---
  renderSettingsDrawerModal() {
    const canInstall = PWAManager.canShowInstallButton();
    return `
      <div class="fixed inset-0 z-[60] bg-black/80 flex items-end sm:items-center justify-center p-3" onclick="if(event.target===this) UI.closeSettingsDrawer()">
        <div class="modal-settings ledger-paper w-full max-w-[410px] max-h-[88dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-[#C59B43] shadow-2xl animate-pop-in space-y-3">
          <div class="settings-hdr flex items-center justify-between border-b border-stone-900/15 pb-2">
            <div>
              <div class="text-[9px] uppercase tracking-widest font-extrabold text-[#9A6E1C]">Tabletop Preferences</div>
              <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">⚙️ Settings & Themes</h3>
            </div>
            <button onclick="UI.closeSettingsDrawer()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>

          ${this.themeLockNotice ? `<div class="p-2 rounded-lg bg-amber-100 border border-amber-500 text-[10px] font-bold text-amber-950">${this.themeLockNotice}</div>` : ''}

          <div class="settings-grid">
            <div class="settings-col-l space-y-2.5">
          <div>
            <div class="text-[9.5px] uppercase font-extrabold text-stone-600 mb-1">🎛️ Gameplay Complexity Mode</div>
            <div class="grid grid-cols-2 gap-1.5">
              <button onclick="UI.setExperienceMode('simple')" class="py-1.5 px-2 rounded-lg text-left border ${this.experienceMode === 'simple' ? 'bg-[#194737] text-white border-[#194737] shadow' : 'bg-white text-stone-800 border-stone-900/15'}">
                <div class="text-[10.5px] font-extrabold">🎯 Simple</div>
                <div class="text-[8.5px] opacity-80 leading-tight">Classic core rules only</div>
              </button>
              <button onclick="UI.setExperienceMode('complex')" class="py-1.5 px-2 rounded-lg text-left border ${this.experienceMode === 'complex' ? 'bg-[#1C1917] text-[#FFE58F] border-[#C59B43] shadow' : 'bg-white text-stone-800 border-stone-900/15'}">
                <div class="text-[10.5px] font-extrabold">🔥 Complex</div>
                <div class="text-[8.5px] opacity-80 leading-tight">Personas·Cycles·Ascend</div>
              </button>
            </div>
          </div>

          <div>
            <div class="text-[9.5px] uppercase font-extrabold text-stone-600 mb-1.5">🎨 Table Felt Theme (6)</div>
            <div class="grid grid-cols-3 gap-1.5">
              ${Object.values(THEMES).map(th => {
                const unlocked = StorageManager.isThemeUnlocked(th.id);
                return `
                  <button onclick="UI.setTheme('${th.id}')" class="py-1.5 px-1.5 rounded-lg text-[10px] font-extrabold flex items-center justify-center gap-1 border ${ThemeManager.current === th.id ? 'bg-[#1C1917] text-[#E2C070] border-[#C59B43]' : unlocked ? 'bg-white text-stone-800 border-stone-900/15' : 'bg-stone-200/70 text-stone-500 border-stone-900/10 opacity-75'}">
                    <span class="w-2.5 h-2.5 rounded-full border border-black/25 shrink-0" style="background:${th.swatch}"></span>
                    ${unlocked ? th.short : `🔒 R${th.unlockRank}`}
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div>
            <div class="text-[9.5px] uppercase font-extrabold text-stone-600 mb-1.5">🔔 Audio Sound Pack</div>
            <div class="grid grid-cols-3 gap-1.5">
              ${[{id:'classic',l:'🔔 Classic'},{id:'quiet',l:'🔉 Quiet'},{id:'off',l:'🔇 Off'}].map(sp => `
                <button onclick="UI.setSoundPack('${sp.id}')" class="py-1.5 rounded-lg text-[10.5px] font-extrabold border ${SoundFX.pack === sp.id ? 'bg-[#194737] text-white border-[#194737]' : 'bg-white text-stone-800 border-stone-900/15'}">${sp.l}</button>
              `).join('')}
            </div>
          </div>

          <div>
            <div class="text-[9.5px] uppercase font-extrabold text-stone-600 mb-1.5">🗣️ AI Quip Pack</div>
            <div class="grid grid-cols-3 gap-1.5">
              ${[{id:'classic',l:'🎩 Classic'},{id:'hinglish',l:'🇮🇳 Hinglish'},{id:'off',l:'🔇 Off'}].map(qp => `
                <button onclick="UI.setQuipPack('${qp.id}')" class="py-1.5 rounded-lg text-[10.5px] font-extrabold border ${QuipEngine.pack === qp.id ? 'bg-[#194737] text-white border-[#194737]' : 'bg-white text-stone-800 border-stone-900/15'}">${qp.l}</button>
              `).join('')}
            </div>
          </div>

          <div>
            <div class="text-[9.5px] uppercase font-extrabold text-stone-600 mb-1.5">🔡 Text Size</div>
            <div class="grid grid-cols-3 gap-1.5">
              ${[{id:'sm',l:'Small'},{id:'md',l:'Medium'},{id:'lg',l:'Large'}].map(ts => `
                <button onclick="UI.setTextSize('${ts.id}')" class="py-1.5 rounded-lg text-[10.5px] font-extrabold border ${this.textSize === ts.id ? 'bg-[#194737] text-white border-[#194737]' : 'bg-white text-stone-800 border-stone-900/15'}">${ts.l}</button>
              `).join('')}
            </div>
          </div>

            </div>
            <div class="settings-col-r space-y-1.5">
          <div class="space-y-1.5">
            <button onclick="UI.toggleHaptics()" class="w-full py-2 px-3 rounded-xl bg-white/90 border border-stone-900/15 flex items-center justify-between text-xs font-bold text-[#1C1917]">
              <span>📳 Haptic Feedback</span>
              <span class="font-mono-num ${Haptics.enabled ? 'text-emerald-700' : 'text-stone-400'}">${Haptics.enabled ? 'ON' : 'OFF'}</span>
            </button>
            <button onclick="UI.toggleWakeLock()" class="w-full py-2 px-3 rounded-xl bg-white/90 border border-stone-900/15 flex items-center justify-between text-xs font-bold text-[#1C1917]">
              <span>🔆 Keep Screen Awake (During Match)</span>
              <span class="font-mono-num ${WakeLockManager.enabled ? 'text-emerald-700' : 'text-stone-400'}">${WakeLockManager.enabled ? 'ON' : 'OFF'}</span>
            </button>
            <button onclick="UI.toggleWedgeMarkers()" class="w-full py-2 px-3 rounded-xl bg-white/90 border border-stone-900/15 flex items-center justify-between text-xs font-bold text-[#1C1917]">
              <span>👁️ Colorblind Wedge Symbols (● ▲ ■)</span>
              <span class="font-mono-num ${this.wedgeMarkers ? 'text-emerald-700' : 'text-stone-400'}">${this.wedgeMarkers ? 'ON' : 'OFF'}</span>
            </button>
            <button onclick="UI.toggleReducedMotion()" class="w-full py-2 px-3 rounded-xl bg-white/90 border border-stone-900/15 flex items-center justify-between text-xs font-bold text-[#1C1917]">
              <span>✨ Reduced Motion (Battery Saver)</span>
              <span class="font-mono-num ${this.reducedMotion ? 'text-emerald-700' : 'text-stone-400'}">${this.reducedMotion ? 'ON' : 'OFF'}</span>
            </button>
            <button onclick="UI.toggleLandscapeLock()" class="w-full py-2 px-3 rounded-xl bg-white/90 border border-stone-900/15 flex items-center justify-between text-xs font-bold text-[#1C1917]">
              <span>📱 Lock Landscape Mode (Android)</span>
              <span class="font-mono-num ${this.landscapeLocked ? 'text-emerald-700' : 'text-stone-500'}">${this.landscapeLocked ? 'LOCKED' : 'AUTO'}</span>
            </button>
            ${this.orientationNotice ? `<div class="text-[9.5px] font-bold text-amber-900 px-1">${this.orientationNotice}</div>` : ''}
          </div>

          <div class="grid grid-cols-2 gap-1.5 pt-1 border-t border-stone-900/15">
            <button onclick="UI.checkAppUpdate()" class="py-2 rounded-xl bg-sky-700/12 border border-sky-700/30 text-sky-950 font-extrabold text-[10.5px]">🔄 Check Update</button>
            <button onclick="UI.triggerImportJSON()" class="py-2 rounded-xl bg-stone-900/10 text-[#1C1917] font-extrabold text-[10.5px]">📥 Import Save/Profile</button>
          </div>
          <div class="grid grid-cols-2 gap-1.5">
            <button onclick="UI.replayIntroSplash()" class="py-2 rounded-xl bg-amber-600/20 border border-amber-700/40 text-amber-950 font-extrabold text-[10.5px]">🎬 Replay Intro</button>
            <button onclick="UI.exitApp()" class="py-2 rounded-xl bg-rose-700/12 border border-rose-700/40 text-rose-900 font-extrabold text-[10.5px]"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-1px;margin-right:3px" aria-hidden="true"><path d="M12 2v10"/><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/></svg>Exit App</button>
          </div>
          ${canInstall ? `
            <button onclick="UI.closeSettingsDrawer(); UI.handleInstallApp()" class="w-full py-2.5 rounded-xl bg-emerald-700 text-white font-extrabold text-xs">
              📲 Install Offline PWA App
            </button>
          ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // --- v5.8b: COMPACT BOUNTIES & CAREER RANK MODAL ---
  // --- v5.10a: ZERO-CLUTTER PLAY INTEL CHIP STRIP + POP-UP MODALS ---
  renderPlayIntelStrip(viewer) {
    const s = engine.state;
    if (!s) return '';
    const chips = [];
    if (s.config.endlessMode) {
      const wave = Math.floor((s.period - 1) / 5) + 1;
      chips.push({ cls: 'bg-indigo-950/90 border-indigo-400/50 text-indigo-100', label: `♾️ W${wave} · ${formatINR(engine.getPlayerNetWorth(viewer), true)}/5Cr` });
    } else if (s.config.campaignStageId) {
      chips.push({ cls: 'bg-purple-950/90 border-purple-400/50 text-purple-100', label: `🏆 Stage ${s.config.campaignStageId}/8` });
    } else if (s.config.houseCupMatch) {
      chips.push({ cls: 'bg-indigo-950/90 border-indigo-400/50 text-indigo-100', label: `🏅 Cup M${s.config.houseCupMatch}/3` });
    }
    if (s.currentFlashNews) {
      const d = s.currentFlashNews.delta;
      chips.push({ cls: 'bg-rose-950/95 border-rose-400/70 text-rose-100', label: `📣 ${s.currentFlashNews.companyId} ${d > 0 ? '+' : ''}₹${d}` });
    }
    const activeRums = Object.values(s.activeRumors || {});
    if (activeRums.length > 0) {
      const vIdx = viewer?.idx ?? 0;
      const rumLbl = activeRums.map(r => r.verifiedBy.includes(vIdx) ? `🔥${r.companyId} ${r.delta > 0 ? '+20' : '-30'}` : `🔥${r.companyId}?`).join(' · ');
      chips.push({ cls: 'bg-orange-950/90 border-orange-400/65 text-orange-100', label: rumLbl });
    }
    if (s.currentRegime) {
      chips.push({ cls: 'bg-slate-900/90 border-sky-400/50 text-sky-100', label: `${s.currentRegime.icon} ${s.currentRegime.title}` });
    }
    if (s.config.macroEnabled && s.currentMacro) {
      chips.push({ cls: 'bg-amber-950/90 border-[#E2C070]/55 text-[#FFE596]', label: `📰 ${s.currentMacro.title}` });
    }
    if (s.secretMandateId && MATCH_MANDATE_MAP[s.secretMandateId]) {
      const mDef = MATCH_MANDATE_MAP[s.secretMandateId];
      chips.push({ cls: 'bg-emerald-950/90 border-emerald-400/45 text-emerald-100', label: `🎯 ${mDef.title}` });
    }
    if ((s.config.ascensionLevel || 0) > 0) {
      chips.push({ cls: 'bg-rose-950/90 border-rose-400/55 text-rose-200', label: `🔥 A${s.config.ascensionLevel}` });
    }
    if (engine.isBlindBellActive()) {
      chips.push({ cls: 'bg-zinc-950/95 border-amber-400/50 text-amber-200', label: `🔕 Blind Bell` });
    }
    if (chips.length === 0) return '';
    return `
      <div class="play-banner play-intel-strip px-2 py-1 bg-black/35 border-b border-white/10 flex items-center gap-1 overflow-x-auto">
        ${chips.map(ch => `
          <button type="button" onclick="UI.openFloorIntel()" class="shrink-0 px-2 py-0.5 rounded-full border text-[9px] font-extrabold leading-tight ${ch.cls}">${ch.label}</button>
        `).join('')}
        <button type="button" onclick="UI.openFloorIntel()" class="shrink-0 ml-auto px-1.5 py-0.5 rounded bg-white/10 text-[8.5px] font-extrabold text-[#E2C070]">Intel ▸</button>
      </div>
    `;
  },

  renderFloorIntelModal() {
    const s = engine.state;
    if (!s) return '';
    const viewer = this.getViewer();
    const mandate = s.secretMandateId ? MATCH_MANDATE_MAP[s.secretMandateId] : null;
    const mandateLive = (mandate && viewer) ? !!mandate.check(s, viewer, engine) : false;
    const curAsc = Number(s.config.ascensionLevel) || 0;
    const arch = BROKER_ARCHETYPE_MAP[viewer?.archetypeId || 'classic'] || BROKER_ARCHETYPE_MAP.classic;
    return `
      <div class="fixed inset-0 z-[60] bg-black/80 flex items-end sm:items-center justify-center p-3" onclick="if(event.target===this) UI.closeFloorIntel()">
        <div class="ledger-paper w-full max-w-[420px] max-h-[84dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-[#C59B43] shadow-2xl animate-pop-in space-y-2.5">
          <div class="flex items-center justify-between border-b border-stone-900/15 pb-2">
            <div>
              <div class="text-[9px] uppercase tracking-widest font-extrabold text-[#9A6E1C]">Period ${s.period} Live Conditions</div>
              <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">📡 Floor Intel &amp; Active Rules</h3>
            </div>
            <button onclick="UI.closeFloorIntel()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>

          ${Object.keys(s.activeRumors || {}).length > 0 ? `
            <div class="p-2.5 rounded-xl bg-orange-50 border border-orange-400 space-y-1">
              <div class="text-[9px] uppercase font-extrabold text-orange-900">🔥 Active Hot Rumors (50/50: +₹20 vs. −₹30)</div>
              ${Object.values(s.activeRumors).map(r => {
                const isVer = viewer && r.verifiedBy.includes(viewer.idx);
                return `
                  <div class="text-[10.5px] text-orange-950">
                    <b>${r.companyName}:</b> ${isVer ? `<span class="font-extrabold ${r.isBull ? 'text-emerald-800' : 'text-rose-800'}">VERIFIED → ${r.outcomeTitle} (${r.delta > 0 ? '+' : ''}₹${r.delta})</span>` : `${r.whisper} <span class="text-stone-600">(Play 🕵️ Insider Peek to verify)</span>`}
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}

          ${s.currentRegime ? `
            <div class="p-2.5 rounded-xl bg-slate-900 text-sky-100 border border-sky-400/50 space-y-0.5">
              <div class="text-[9px] uppercase font-extrabold text-sky-300">🌊 Multi-Round Market Cycle (${(s.regimeRoundsLeft || 0) + 1} rnd left)</div>
              <div class="text-xs font-extrabold">${s.currentRegime.icon} ${s.currentRegime.title}</div>
              <div class="text-[10.5px] opacity-90">${s.currentRegime.desc}</div>
            </div>
          ` : ''}

          ${s.config.macroEnabled && s.currentMacro ? `
            <div class="p-2.5 rounded-xl bg-amber-100 border border-amber-500/60 space-y-0.5">
              <div class="text-[9px] uppercase font-extrabold text-amber-900">📰 Period ${s.period} Macro Headline</div>
              <div class="text-xs font-extrabold text-[#1C1917]">${s.currentMacro.icon} ${s.currentMacro.title}</div>
              <div class="text-[10.5px] font-mono-num font-bold text-amber-950">${getMacroEffectSummary(s.currentMacro, s.config.goldEnabled)}</div>
            </div>
          ` : ''}

          ${s.currentFlashNews ? `
            <div class="p-2.5 rounded-xl bg-rose-100 border border-rose-500/70 space-y-0.5">
              <div class="text-[9px] uppercase font-extrabold text-rose-900">📣 Breaking Flash News</div>
              <div class="text-xs font-extrabold text-rose-950">${s.currentFlashNews.icon} ${s.currentFlashNews.title} (${s.currentFlashNews.delta > 0 ? '+' : ''}₹${s.currentFlashNews.delta})</div>
            </div>
          ` : ''}

          ${mandate ? `
            <div class="p-2.5 rounded-xl ${mandateLive ? 'bg-emerald-100 border-emerald-500' : 'bg-white/90 border-[#C59B43]/60'} border space-y-0.5">
              <div class="flex items-center justify-between text-[9px] uppercase font-extrabold">
                <span class="text-[#194737]">🎯 Secret Match Mandate</span>
                <span class="font-mono-num ${mandateLive ? 'text-emerald-800' : 'text-amber-800'}">${mandateLive ? '✓ ON TRACK' : `+${formatINR(mandate.bonus, true)}`}</span>
              </div>
              <div class="text-xs font-extrabold text-[#1C1917]">${mandate.icon} ${mandate.title}</div>
              <div class="text-[10.5px] text-stone-700">${mandate.desc}</div>
            </div>
          ` : ''}

          ${arch.id !== 'classic' ? `
            <div class="p-2 rounded-xl bg-white/85 border border-stone-900/15 text-[10.5px]">
              <b>${arch.icon} Persona (${arch.name}):</b> ${arch.perk} <span class="text-rose-800">· ${arch.drawback}</span>
            </div>
          ` : ''}

          ${curAsc > 0 ? `
            <div class="p-2.5 rounded-xl bg-rose-950 text-rose-50 border border-rose-400/50 space-y-1">
              <div class="text-[9px] uppercase font-extrabold text-rose-300">🔥 Active Ascension Constraints (A1–A${curAsc})</div>
              ${ASCENSION_LEVELS.slice(1, curAsc + 1).map(a => `<div class="text-[10px]"><b>${a.short}:</b> ${a.title} — ${a.desc}</div>`).join('')}
            </div>
          ` : ''}

          <div class="flex flex-wrap gap-1 pt-1 border-t border-stone-900/15 text-[9.5px] font-bold">
            ${s.config.slippageEnabled ? `<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-950">⚖️ Slippage ±₹5</span>` : ''}
            ${s.config.contagionEnabled ? `<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-950">🦠 Sector Contagion</span>` : ''}
            ${s.config.realTaxEnabled ? `<span class="px-2 py-0.5 rounded bg-orange-100 text-orange-950">🧾 2% STT &amp; Escalating Debt</span>` : ''}
            ${s.config.auctionsEnabled ? `<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-950">🔨 Mystery Auctions (P1/P6)</span>` : ''}
            ${s.config.rumorsEnabled ? `<span class="px-2 py-0.5 rounded bg-orange-100 text-orange-950">🔥 Hot Rumors</span>` : ''}
            ${s.config.maBuyoutsEnabled ? `<span class="px-2 py-0.5 rounded bg-sky-100 text-sky-950">🤝 Forced M&amp;A Buyouts</span>` : ''}
            ${s.config.marginEnabled ? `<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-950">🏦 Bank Margin</span>` : ''}
            ${engine.isBlindBellActive() ? `<span class="px-2 py-0.5 rounded bg-stone-900 text-amber-200">🔕 Blind Closing Bell</span>` : ''}
          </div>
        </div>
      </div>
    `;
  },

  renderPersonaAscensionModal() {
    const s = this.setup;
    const prog = StorageManager.loadProgression();
    const maxAsc = prog.maxAscensionCleared || 0;
    const curAsc = Math.min(maxAsc, Number(s.ascensionLevel) || 0);
    const ascDef = ASCENSION_LEVELS[curAsc] || ASCENSION_LEVELS[0];
    return `
      <div class="fixed inset-0 z-[60] bg-black/82 flex items-end sm:items-center justify-center p-3" onclick="if(event.target===this) UI.closePersonaModal()">
        <div class="modal-settings ledger-paper w-full max-w-[430px] max-h-[88dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-[#C59B43] shadow-2xl animate-pop-in space-y-3">
          <div class="flex items-center justify-between border-b border-stone-900/15 pb-2">
            <div>
              <div class="text-[9px] uppercase tracking-widest font-extrabold text-[#9A6E1C]">Complex Mode Loadout</div>
              <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">🎩 Persona &amp; 🔥 Ascension</h3>
            </div>
            <button onclick="UI.closePersonaModal()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>

          ${this.rankLockNotice ? `<div class="p-2 rounded-lg bg-amber-100 border border-amber-500 text-[10px] font-bold text-amber-950">${this.rankLockNotice}</div>` : ''}

          <div class="space-y-1.5">
            <div class="text-[9.5px] uppercase font-extrabold text-stone-600">Broker Archetype (Horizontal Trade-Offs)</div>
            ${BROKER_ARCHETYPES.map(ar => {
              const unlocked = StorageManager.isRankUnlocked(ar.rank);
              const sel = (s.archetypeId || 'classic') === ar.id;
              return `
                <button type="button" onclick="UI.selectArchetype('${ar.id}')" class="w-full p-2 rounded-xl border text-left flex items-center justify-between gap-2 ${sel ? 'bg-[#194737] text-white border-[#C59B43] shadow' : unlocked ? 'bg-white/90 text-[#1C1917] border-stone-900/15' : 'bg-stone-200/70 text-stone-500 border-stone-900/10 opacity-80'}">
                  <div class="min-w-0">
                    <div class="text-xs font-extrabold">${ar.icon} ${ar.name} ${!unlocked ? `<span class="text-[9px] text-amber-800">🔒 Rank ${ar.rank}</span>` : ''}</div>
                    <div class="text-[10px] ${sel ? 'text-emerald-200' : 'text-emerald-800'} font-semibold">${ar.perk}</div>
                    <div class="text-[9.5px] ${sel ? 'text-rose-200' : 'text-rose-700'}">${ar.drawback}</div>
                  </div>
                  <span class="text-[10px] font-extrabold shrink-0">${sel ? '✓ ACTIVE' : unlocked ? 'Select' : '🔒'}</span>
                </button>
              `;
            }).join('')}
          </div>

          <div class="p-2.5 rounded-xl bg-rose-950 text-rose-50 border border-rose-400/60 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <div>
                <div class="text-[9px] uppercase font-extrabold text-rose-300">🔥 10-Tier Ascension Ladder</div>
                <div class="text-xs font-extrabold">${ascDef.short}: ${ascDef.title}</div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" onclick="UI.stepAscension(-1)" class="w-7 h-7 rounded-lg bg-white/15 font-extrabold text-xs">−</button>
                <span class="font-mono-num text-xs font-extrabold text-[#FFE58F] min-w-[38px] text-center">A${curAsc}/${maxAsc}</span>
                <button type="button" onclick="UI.stepAscension(1)" class="w-7 h-7 rounded-lg bg-white/15 font-extrabold text-xs">＋</button>
              </div>
            </div>
            <div class="text-[10px] text-rose-100/90">${curAsc === 0 ? 'Win a Pro+ Solo match (≤₹10L start) to unlock Ascension A1 and stack permanent constraints.' : ASCENSION_LEVELS.slice(1, curAsc + 1).map(a => `<div>• <b>${a.short}:</b> ${a.desc}</div>`).join('')}</div>
          </div>

          <button type="button" onclick="UI.closePersonaModal()" class="btn-brass w-full py-2 rounded-xl font-extrabold text-xs uppercase">Done ✓</button>
        </div>
      </div>
    `;
  },

  renderRulesCustomizerModal() {
    const s = this.setup;
    const prog = StorageManager.loadProgression();
    const curRank = StorageManager.getCareerRankInfo(prog.xp).current.rank;
    const advSwitches = [
      { k: 'marginEnabled',    icon: '🏦', title: 'Bank Margin',   sub: '50% loan · 10% int',   on: s.marginEnabled },
      { k: 'flashNewsEnabled', icon: '📣', title: 'Flash News',    sub: 'T3 breaking ±₹10',     on: s.flashNewsEnabled },
      { k: 'blindClosingBell', icon: '🔕', title: 'Blind Bell',    sub: 'Final silent tape',    on: s.blindClosingBell },
      { k: 'endlessMode',      icon: '♾️', title: 'Endless Mode',  sub: '₹5 Cr target',         on: s.endlessMode },
      { k: 'regimesEnabled',   icon: '🌊', title: 'Market Cycles', sub: 'Bull/Sell-Off/Squeeze',on: s.regimesEnabled },
      { k: 'slippageEnabled',  icon: '⚖️', title: 'Slippage ±₹5',  sub: '50K flow moves price', on: s.slippageEnabled },
      { k: 'contagionEnabled', icon: '🦠', title: 'Contagion',     sub: 'Sector domino crashes',on: s.contagionEnabled },
      { k: 'realTaxEnabled',   icon: '🧾', title: '2% STT & Debt', sub: '2% fee · 10→25% int',  on: s.realTaxEnabled },
      { k: 'auctionsEnabled',  icon: '🔨', title: 'Mystery Lots',  sub: 'P1 & P6 sealed bids',  on: s.auctionsEnabled },
      { k: 'rumorsEnabled',    icon: '🔥', title: 'Hot Rumors',    sub: '50/50 +₹20 or −₹30',   on: s.rumorsEnabled },
      { k: 'maBuyoutsEnabled', icon: '🤝', title: 'Forced M&A',    sub: '≤₹20 buyout + bonus',  on: s.maBuyoutsEnabled }
    ];
    return `
      <div class="fixed inset-0 z-[60] bg-black/82 flex items-end sm:items-center justify-center p-3" onclick="if(event.target===this) UI.closeRulesModal()">
        <div class="modal-settings ledger-paper w-full max-w-[440px] max-h-[88dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-[#C59B43] shadow-2xl animate-pop-in space-y-2.5">
          <div class="flex items-center justify-between border-b border-stone-900/15 pb-2">
            <div>
              <div class="text-[9px] uppercase tracking-widest font-extrabold text-[#9A6E1C]">Complex Floor Rules</div>
              <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">🔥 Volatility &amp; Risk Rules</h3>
            </div>
            <button onclick="UI.closeRulesModal()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>

          ${this.rankLockNotice ? `<div class="p-2 rounded-lg bg-amber-100 border border-amber-500 text-[10px] font-bold text-amber-950">${this.rankLockNotice}</div>` : ''}

          <div class="grid grid-cols-2 gap-1.5">
            ${advSwitches.map(sw => `
              <button type="button" onclick="UI.setSetup('${sw.k}', ${!sw.on})" class="p-2 rounded-xl border text-left transition-all ${sw.on ? 'bg-[#194737] text-white border-[#C59B43] shadow' : 'bg-white/90 text-[#1C1917] border-stone-900/15'}">
                <div class="flex items-center justify-between gap-1">
                  <span class="text-[10.5px] font-extrabold truncate">${sw.icon} ${sw.title}</span>
                  <span class="text-[8.5px] font-mono-num px-1 rounded ${sw.on ? 'bg-[#C59B43] text-[#1C1917]' : 'bg-stone-900/10 text-stone-500'}">${sw.on ? 'ON' : 'OFF'}</span>
                </div>
                <div class="text-[8.5px] ${sw.on ? 'text-emerald-100/85' : 'text-stone-600'} truncate mt-0.5">${sw.sub}</div>
              </button>
            `).join('')}
          </div>

          <div class="p-2.5 rounded-xl bg-stone-900/8 border border-stone-900/15 space-y-1.5">
            <div class="flex items-center justify-between text-[9.5px] font-extrabold text-[#1C1917]">
              <span>🎚️ Card Volatility Multiplier${curRank < 7 ? ' (Unlocks Rank 7 🔒)' : ''}</span>
              <span class="font-mono-num text-[#194737]">${s.volatilityMult || 1.0}×</span>
            </div>
            <div class="grid grid-cols-6 gap-1">
              ${[0.5, 0.75, 1.0, 1.25, 1.5, 2.0].map(v => `
                <button type="button" onclick="UI.selectVolatility(${v})" class="py-1 rounded text-[9.5px] font-mono-num font-extrabold ${(s.volatilityMult || 1.0) === v ? 'bg-[#194737] text-[#FFE58F]' : curRank < 7 ? 'bg-stone-200 text-stone-400' : 'bg-white text-stone-800 border border-stone-900/15'}">${v}×</button>
              `).join('')}
            </div>
          </div>

          <button type="button" onclick="UI.closeRulesModal()" class="btn-brass w-full py-2 rounded-xl font-extrabold text-xs uppercase">Apply Rules ✓</button>
        </div>
      </div>
    `;
  },

  renderAuctionModal() {
    const s = engine.state;
    const auc = s?.pendingAuction;
    if (!auc) return '';
    const viewer = s.players[0]; // Human host / Player 1
    const selLot = auc.lots.find(l => l.id === this.auctionDraftLotId) || auc.lots[0];
    const bidAmt = Math.min(viewer.cash, Math.max(selLot ? selLot.reserve : 0, Number(this.auctionDraftBid) || (selLot ? selLot.reserve : 0)));
    const canAffordSel = selLot && viewer.cash >= selLot.reserve;

    return `
      <div class="fixed inset-0 z-[65] bg-black/82 flex items-end sm:items-center justify-center p-3">
        <div class="modal-settings ledger-paper w-full max-w-[445px] max-h-[88dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-[#C59B43] shadow-2xl animate-pop-in space-y-2.5">
          <div class="flex items-center justify-between border-b border-stone-900/15 pb-2">
            <div>
              <div class="text-[9px] uppercase tracking-widest font-extrabold text-[#9A6E1C]">Pre-Market Sealed Bid · Period ${auc.period}</div>
              <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">🔨 Mystery Lot Auction</h3>
            </div>
            <span class="px-2 py-0.5 rounded-lg bg-[#194737] text-[#FFE58F] font-mono-num text-[10px] font-extrabold">💵 ${formatINR(viewer.cash, true)}</span>
          </div>

          ${!auc.resolved ? `
            <div class="text-[10.5px] text-stone-700 leading-snug">
              Pick <b>1 Mystery Lot</b> to submit a blind bid against rivals (or Skip to keep cash). Each lot includes shares + <b>1 Hidden Price Card</b> + <b>1 Mystery Wild</b>!
            </div>

            <div class="space-y-1.5">
              ${auc.lots.map(lot => {
                const isSel = selLot && selLot.id === lot.id;
                const afford = viewer.cash >= lot.reserve;
                return `
                  <button type="button" onclick="UI.selectAuctionLot('${lot.id}')" class="w-full p-2.5 rounded-xl border-2 text-left transition-all ${isSel ? 'bg-[#194737] text-white border-[#C59B43] shadow-md' : afford ? 'bg-white/90 text-[#1C1917] border-stone-900/15' : 'bg-stone-200/70 text-stone-500 border-stone-900/10 opacity-70'}">
                    <div class="flex items-center justify-between gap-2">
                      <div class="flex items-center gap-1.5 min-w-0">
                        <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${lot.color}"></span>
                        <span class="text-xs font-extrabold truncate">${lot.label}: ${formatShares(lot.qty)} ${lot.companyName}</span>
                      </div>
                      <span class="font-mono-num text-[10px] font-extrabold shrink-0 ${isSel ? 'text-[#FFE58F]' : 'text-[#194737]'}">Min ${formatINR(lot.reserve, true)}</span>
                    </div>
                    <div class="flex items-center justify-between text-[9.5px] mt-1 ${isSel ? 'text-emerald-100/90' : 'text-stone-600'}">
                      <span>Mkt Value ${formatINR(lot.mktVal, true)} (@ ₹${lot.price})</span>
                      <span class="font-bold">🃏 +1 Price · ⚡ +1 Wild</span>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>

            ${selLot && canAffordSel ? `
              <div class="p-2.5 rounded-xl bg-stone-900/8 border border-stone-900/15 space-y-2">
                <div class="flex items-center justify-between text-xs font-mono-num">
                  <span class="font-extrabold text-[#1C1917]">Your Sealed Bid (${selLot.label}):</span>
                  <span class="text-base font-extrabold text-[#194737]">${formatINR(bidAmt)}</span>
                </div>
                <div class="grid grid-cols-4 gap-1">
                  <button type="button" onclick="UI.nudgeAuctionBid(-25000)" class="py-1.5 rounded-lg bg-rose-700/12 border border-rose-800/25 text-rose-950 font-mono-num text-[10px] font-extrabold">−25K</button>
                  <button type="button" onclick="UI.nudgeAuctionBid(-10000)" class="py-1.5 rounded-lg bg-rose-700/12 border border-rose-800/25 text-rose-950 font-mono-num text-[10px] font-extrabold">−10K</button>
                  <button type="button" onclick="UI.nudgeAuctionBid(10000)" class="py-1.5 rounded-lg bg-emerald-700/12 border border-emerald-800/25 text-emerald-950 font-mono-num text-[10px] font-extrabold">+10K</button>
                  <button type="button" onclick="UI.nudgeAuctionBid(25000)" class="py-1.5 rounded-lg bg-emerald-700/12 border border-emerald-800/25 text-emerald-950 font-mono-num text-[10px] font-extrabold">+25K</button>
                </div>
              </div>
            ` : `<div class="p-2 rounded-lg bg-amber-100 text-[10px] font-bold text-amber-950">Not enough liquid cash for this lot’s reserve bid — tap Skip Auction below.</div>`}

            <div class="grid grid-cols-2 gap-1.5 pt-1">
              <button type="button" onclick="UI.submitAuctionBid(true)" class="py-2.5 rounded-xl bg-stone-900/12 text-stone-800 font-extrabold text-xs">Skip Auction</button>
              <button type="button" onclick="UI.submitAuctionBid(false)" ${!canAffordSel ? 'disabled' : ''} class="btn-brass py-2.5 rounded-xl font-extrabold text-xs uppercase disabled:opacity-40">🔨 Lock Bid</button>
            </div>
          ` : `
            <div class="space-y-1.5">
              ${(auc.results || []).map(r => {
                const youWon = r.winnerIdx === 0;
                const wDef = r.hiddenWildCard ? TRUMP_DEFS[r.hiddenWildCard.trumpId] : null;
                return `
                  <div class="p-2.5 rounded-xl border ${youWon ? 'bg-emerald-50 border-emerald-500' : 'bg-white/90 border-stone-900/15'} space-y-1">
                    <div class="flex items-center justify-between text-xs">
                      <span class="font-extrabold text-[#1C1917]">${r.label}: ${formatShares(r.qty)} ${r.companyName}</span>
                      <span class="font-mono-num font-extrabold ${r.winnerIdx !== null ? 'text-[#194737]' : 'text-stone-400'}">${r.winnerIdx !== null ? formatINR(r.amount, true) : 'Unsold'}</span>
                    </div>
                    <div class="text-[10.5px] font-bold ${youWon ? 'text-emerald-900' : 'text-stone-600'}">
                      ${r.winnerIdx !== null ? `Winner: ${r.winnerIcon} ${r.winnerName}${youWon ? ' (YOU!)' : ''}` : 'No qualifying bids — returned to Bank.'}
                    </div>
                    ${youWon && r.hiddenPriceCard ? `
                      <div class="text-[10px] font-mono-num font-extrabold text-[#9A6E1C] bg-amber-100/80 px-2 py-1 rounded-lg">
                        🎁 Unlocked: ${r.companyName} ${r.hiddenPriceCard.delta > 0 ? '+' : ''}₹${r.hiddenPriceCard.delta} + ${wDef ? `${wDef.icon} ${wDef.title}` : 'Wild Card'}
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>
            <button type="button" onclick="UI.closeAuctionAndStartFloor()" class="btn-brass w-full py-2.5 rounded-xl font-extrabold text-xs uppercase shadow-lg">▶ Open Trading Floor →</button>
          `}
        </div>
      </div>
    `;
  },

  renderBountiesModal() {
    const prog = StorageManager.loadProgression();
    const rInfo = StorageManager.getCareerRankInfo(prog.xp);
    const activeBounties = (prog.activeBounties || []).map(id => BOUNTY_MAP[id]).filter(Boolean);

    return `
      <div class="fixed inset-0 z-[60] bg-black/82 flex items-center justify-center p-3" onclick="if(event.target===this) UI.closeBounties()">
        <div class="ledger-paper w-full max-w-[405px] max-h-[86dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-[#C59B43] shadow-2xl animate-pop-in space-y-3">
          <div class="flex items-center justify-between border-b border-stone-900/15 pb-2">
            <div>
              <div class="text-[9px] uppercase tracking-widest font-extrabold text-[#9A6E1C]">Broker Career Progress</div>
              <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">${rInfo.current.icon} Rank ${rInfo.current.rank} · ${rInfo.current.title}</h3>
            </div>
            <button onclick="UI.closeBounties()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>

          <div class="p-2.5 rounded-xl bg-[#194737] text-[#F7F2E7] space-y-1">
            <div class="flex items-center justify-between text-xs font-mono-num">
              <span class="font-extrabold text-[#FFE58F]">${rInfo.xp.toLocaleString('en-IN')} XP</span>
              <span class="text-white/80">${rInfo.next ? `Next: ${rInfo.next.xp.toLocaleString('en-IN')} XP` : 'MAX RANK'}</span>
            </div>
            <div class="h-2 rounded-full bg-black/40 overflow-hidden">
              <div class="h-full bg-gradient-to-r from-[#C59B43] to-[#FFE58F]" style="width:${rInfo.pct}%"></div>
            </div>
            <div class="text-[10px] text-emerald-100/90">
              ${rInfo.next ? `Next Rank: <b>${rInfo.next.title}</b>${rInfo.next.unlockLabel ? ` (${rInfo.next.unlockLabel})` : ''}` : '🏛️ You have reached Dalal Street Mogul!'}
              ${prog.prestige > 0 ? ` · <b class="text-[#FFE58F]">Prestige ★${prog.prestige}</b>` : ''}
            </div>
            ${rInfo.current.rank >= 15 ? `
              <button onclick="UI.triggerCareerPrestige()" class="mt-2 w-full py-1.5 rounded-lg bg-gradient-to-r from-[#E2C070] to-[#F6DE99] text-[#1C1917] font-extrabold text-[10.5px] shadow">
                🌟 Prestige to ★${(prog.prestige || 0) + 1} (Keep All Unlocks · Fresh XP Climb)
              </button>
            ` : ''}
          </div>

          <div class="space-y-2">
            <div class="flex items-center justify-between text-[10px] uppercase font-extrabold text-stone-600">
              <span>🎯 Daily 3-Contract Board (Pro+ · Top 2)</span>
              <span class="font-mono-num text-emerald-800">${(prog.bountiesClearedToday || []).length}/3 Today · 🔥A${prog.maxAscensionCleared || 0}</span>
            </div>
            ${activeBounties.map(b => {
              const done = (prog.bountiesClearedToday || []).includes(b.id);
              const dailyXp = Math.round(b.xp * 0.65);
              return `
                <div class="p-2.5 rounded-xl ${done ? 'bg-emerald-50 border-emerald-500/60 opacity-85' : 'bg-white/90 border-[#C59B43]/50'} border flex items-center justify-between gap-2">
                  <div class="min-w-0">
                    <div class="text-xs font-extrabold text-[#1C1917]">${b.icon} ${b.title}</div>
                    <div class="text-[10.5px] text-stone-600 leading-snug">${b.desc}</div>
                  </div>
                  <span class="px-2 py-1 rounded-lg ${done ? 'bg-emerald-700 text-white' : 'bg-emerald-700/15 text-emerald-900'} font-mono-num text-[10px] font-extrabold shrink-0">${done ? '✓ DONE' : `+${dailyXp} XP`}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  },

  // --- v5.8b: PRIVATE DEDUCTION SCRATCHPAD MODAL (PER-HUMAN, PRIVACY-SAFE) ---
  renderScratchpadModal() {
    const s = engine.state;
    const viewer = this.getViewer();
    if (!viewer) return '';
    const pad = this.scratchpad[viewer.idx] || { tags: {}, note: '' };
    const states = [
      { id: '',      label: '—',       cls: 'bg-stone-900/10 text-stone-600' },
      { id: 'accum', label: '🟢 Accum', cls: 'bg-emerald-700 text-white' },
      { id: 'dump',  label: '🔴 Dump',  cls: 'bg-rose-700 text-white' },
      { id: 'watch', label: '❓ Watch', cls: 'bg-amber-600 text-white' }
    ];

    return `
      <div class="fixed inset-0 z-50 bg-black/75 flex items-end sm:items-center justify-center p-3" onclick="if(event.target===this) UI.closeScratchpad()">
        <div class="ledger-paper w-full max-w-[400px] max-h-[82dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-[#C59B43] shadow-2xl animate-pop-in space-y-2.5">
          <div class="flex items-center justify-between border-b border-stone-900/15 pb-2">
            <div>
              <div class="text-[9px] uppercase tracking-widest font-extrabold text-[#9A6E1C]">Private to ${viewer.name}</div>
              <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">🗒️ Deduction Scratchpad</h3>
            </div>
            <button onclick="UI.closeScratchpad()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>
          <div class="text-[10px] text-stone-600">Tap a stock to cycle rival tape reads (auto-clears next match; private in Pass & Play).</div>

          <div class="grid grid-cols-2 gap-1.5">
            ${s.activeCompanyIds.map(cid => {
              const comp = s.companies[cid];
              const cur = pad.tags[cid] || '';
              const st = states.find(x => x.id === cur) || states[0];
              return `
                <button onclick="UI.cycleScratchpadTag('${cid}')" class="p-2 rounded-xl bg-white/85 border border-stone-900/15 flex items-center justify-between gap-1 text-left">
                  <span class="text-[11px] font-extrabold truncate" style="color:${comp.color}">${comp.id}</span>
                  <span class="px-1.5 py-0.5 rounded text-[9px] font-extrabold shrink-0 ${st.cls}">${st.label}</span>
                </button>
              `;
            }).join('')}
          </div>

          <textarea rows="2" placeholder="Quick private notes (e.g. Vikram buying HDFC)…"
            oninput="UI.setScratchpadNote(this.value)"
            class="w-full p-2 rounded-xl bg-white/90 border border-stone-900/20 text-xs text-[#1C1917] outline-none">${this.escapeAttr(pad.note || '')}</textarea>
        </div>
      </div>
    `;
  },

  // --- v5.8b: LIVE "WHAT-IF" TRADE PREVIEW BUILDER ---
  buildTradeWhatIfHTML(comp, viewer, mode, qty) {
    const pos = viewer.positions[comp.id];
    const oldShares = pos.shares || 0;
    const newShares = mode === 'buy' ? oldShares + qty : Math.max(0, oldShares - qty);
    let newAvg = 0;
    if (newShares > 0) {
      if (mode === 'buy') {
        newAvg = ((pos.totalCost || 0) + qty * comp.price) / newShares;
      } else {
        newAvg = oldShares > 0 ? (pos.totalCost || 0) / oldShares : comp.price;
      }
    }
    const sigs = AIController.getHandSignals(engine, viewer);
    const sig = sigs[comp.id] || { sum: 0 };
    const estSwing = comp.isGold
      ? Math.round((newShares * comp.price) * (sig.sum / 100))
      : newShares * sig.sum;

    let govTxt = '';
    if (!comp.isGold && !comp.isIndex) {
      const thW = engine.getGovernanceThresholds(comp.id, viewer);
      if (newShares >= thW.chairman) govTxt = comp.hungBoard ? '🏛️ Chair/Tie' : '👑 Chair Tier';
      else if (newShares >= thW.director) govTxt = `🏅 Dir (+${formatShares(thW.chairman - newShares)} 👑)`;
      else if (newShares >= thW.vp) govTxt = `🎖️ VP (+${formatShares(thW.director - newShares)} 🏅)`;
      else govTxt = `+${formatShares(thW.vp - newShares)} to 🎖️VP`;
    } else {
      govTxt = `Hold ${formatShares(newShares)}`;
    }

    return `
      <span class="truncate">Avg: <b>${newShares > 0 ? `₹${newAvg.toFixed(1)}` : '—'}</b></span>
      <span class="truncate text-[#9A6E1C] font-bold">${govTxt}</span>
      <span class="shrink-0 font-extrabold ${estSwing > 0 ? 'text-emerald-700' : estSwing < 0 ? 'text-rose-700' : 'text-stone-500'}">
        Hand: ${estSwing >= 0 ? '+' : ''}${formatINR(estSwing, true)}
      </span>
    `;
  },

  // --- v5.8c: POP-UP WILD DECK EDITOR MODAL (KEEPS RULES TAB ZERO-SCROLL) ---
  renderWildDeckModal() {
    const s = this.setup;
    const maxSlots = StorageManager.getMaxWildSlots();
    s.enabledWilds = sanitizeWildIds(s.enabledWilds, maxSlots);
    return `
      <div class="fixed inset-0 z-[60] bg-black/82 flex items-end sm:items-center justify-center p-3" onclick="if(event.target===this) UI.closeWildDeckModal()">
        <div class="modal-settings ledger-paper w-full max-w-[445px] max-h-[88dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-purple-600 shadow-2xl animate-pop-in space-y-2.5">
          <div class="flex items-center justify-between border-b border-stone-900/15 pb-2">
            <div>
              <div class="text-[9px] uppercase tracking-widest font-extrabold text-purple-800">25-Card Pool (5×5) · ${s.enabledWilds.length}/${maxSlots} Active</div>
              <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">⚡ Edit Wild Card Deck</h3>
            </div>
            <button onclick="UI.closeWildDeckModal()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>

          <div class="flex gap-1 overflow-x-auto pb-0.5">
            ${Object.entries(WILD_DECK_PRESETS).map(([pid, p]) => `
              <button onclick="UI.applyWildPreset('${pid}')" class="shrink-0 px-2.5 py-1 rounded-lg bg-purple-800 text-white text-[9.5px] font-extrabold">${p.label}</button>
            `).join('')}
            <button onclick="UI.randomizeWilds()" class="shrink-0 px-2.5 py-1 rounded-lg bg-[#C59B43] text-[#1C1917] text-[9.5px] font-extrabold">🎲 Random ${maxSlots}</button>
          </div>

          ${this.wildLimitNotice ? `<div class="text-[10px] font-bold text-rose-700">${this.wildLimitNotice}</div>` : ''}

          <div class="space-y-2.5">
            ${WILD_CATEGORIES.map(cat => {
              const catCards = WILD_IDS.map(id => TRUMP_DEFS[id]).filter(t => t && t.group === cat.id);
              const activeInCat = catCards.filter(t => s.enabledWilds.includes(t.id)).length;
              return `
                <div class="space-y-1">
                  <div class="flex items-center justify-between text-[9.5px] uppercase tracking-wider font-black ${cat.hdrCls}">
                    <span>${cat.icon} ${cat.title}</span>
                    <span class="font-mono-num text-[9px] opacity-80">${activeInCat}/5</span>
                  </div>
                  <div class="grid grid-cols-2 gap-1">
                    ${catCards.map(t => {
                      const on = s.enabledWilds.includes(t.id);
                      const locked = !on && s.enabledWilds.length >= maxSlots;
                      return `
                        <button onclick="UI.toggleWild('${t.id}')" class="p-2 rounded-xl text-left border ${on ? 'bg-purple-100 border-purple-700 text-purple-950 shadow-sm' : locked ? 'bg-stone-200/50 border-stone-900/10 text-stone-400' : 'bg-white/90 border-stone-900/15 text-stone-800'}">
                          <div class="text-[10px] font-extrabold truncate">${on ? '☑' : '☐'} ${t.icon} ${t.title}</div>
                          <div class="text-[8.5px] opacity-80 truncate mt-0.5">${t.short}</div>
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <button onclick="UI.closeWildDeckModal()" class="w-full py-2.5 rounded-xl bg-[#194737] text-white font-extrabold text-xs uppercase">Done (${s.enabledWilds.length}/${maxSlots})</button>
        </div>
      </div>
    `;
  },

  // --- v5.9d: POP-UP HOUSE PRESETS MODAL (UP TO 12 PRESETS, ZERO LOBBY SCROLL!) ---
  renderHousePresetsModal() {
    const housePresets = StorageManager.loadHousePresets();
    return `
      <div class="fixed inset-0 z-[60] bg-black/82 flex items-end sm:items-center justify-center p-3" onclick="if(event.target===this) UI.closeHousePresetsModal()">
        <div class="modal-presets ledger-paper w-full max-w-[416px] max-h-[82dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-emerald-700 shadow-2xl animate-pop-in space-y-2.5">
          <div class="flex items-center justify-between border-b border-stone-900/15 pb-2">
            <div>
              <div class="text-[9px] uppercase tracking-widest font-extrabold text-emerald-800">Saved Table Configurations (${housePresets.length}/12)</div>
              <h3 class="font-serif-heritage text-lg font-extrabold text-[#1C1917]">⭐ House Presets</h3>
            </div>
            <button onclick="UI.closeHousePresetsModal()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>

          <div class="flex gap-1.5">
            <input type="text" maxlength="24" value="${this.escapeAttr(this.presetNameInput)}"
              oninput="UI.presetNameInput = this.value"
              placeholder="Name current setup (e.g. Friday Night)…"
              class="flex-1 min-w-0 px-2.5 py-2 rounded-xl bg-white border border-stone-900/20 focus:border-emerald-700 outline-none text-xs font-bold text-[#1C1917]" />
            <button onclick="UI.saveCurrentHousePreset()" class="px-3.5 py-2 rounded-xl bg-[#194737] text-white text-xs font-extrabold shrink-0">💾 Save</button>
          </div>

          ${this.presetNotice ? `<div class="px-2.5 py-1.5 rounded-lg bg-emerald-100 border border-emerald-600/35 text-[10.5px] font-bold text-emerald-900">${this.presetNotice}</div>` : ''}

          <div class="space-y-1.5 max-h-[48dvh] overflow-y-auto pr-0.5">
            ${housePresets.length === 0 ? `
              <div class="p-4 rounded-xl bg-white/75 border border-stone-900/10 text-center text-xs text-stone-500">
                No presets saved yet. Save your favorite seats, rules, and stock lineup above for 1-tap launch!
              </div>
            ` : housePresets.map(hp => {
              const c = hp.config || {};
              const tags = [
                `${c.playerCount || 6}P`,
                `${c.totalPeriods || 10}R`,
                c.goldEnabled ? '🥇' : null,
                c.niftyEnabled ? '📈' : null,
                c.marginEnabled ? '🏦' : null,
                c.wildPackEnabled ? '⚡' : null
              ].filter(Boolean).join(' · ');
              return `
                <div class="p-2 rounded-xl bg-white/90 border border-stone-900/15 flex items-center justify-between gap-2">
                  <button onclick="UI.loadHousePreset('${hp.id}')" class="flex-1 min-w-0 text-left">
                    <div class="text-xs font-extrabold text-[#1C1917] truncate">⭐ ${this.escapeAttr(hp.name)}</div>
                    <div class="text-[9.5px] font-mono-num text-stone-500 truncate">${tags}</div>
                  </button>
                  <div class="flex items-center gap-1 shrink-0">
                    <button onclick="UI.loadHousePreset('${hp.id}')" class="px-2 py-1 rounded-lg bg-[#194737] text-white text-[10px] font-extrabold">Load</button>
                    <button onclick="UI.deleteHousePreset('${hp.id}')" class="px-2 py-1 rounded-lg bg-rose-700/12 text-rose-800 text-[10px] font-extrabold">✕</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <button onclick="UI.closeHousePresetsModal()" class="w-full py-2 rounded-xl bg-stone-900/10 text-stone-800 font-extrabold text-xs">Done</button>
        </div>
      </div>
    `;
  },

  // --- v5.8c: HOUSE CUP (3-MATCH TOURNAMENT) MODAL ---
  renderHouseCupModal() {
    const cup = StorageManager.loadHouseCup();
    return `
      <div class="fixed inset-0 z-[60] bg-black/82 flex items-center justify-center p-3" onclick="if(event.target===this) UI.closeHouseCup()">
        <div class="ledger-paper w-full max-w-[410px] max-h-[86dvh] overflow-y-auto rounded-2xl p-4 pl-7 border-2 border-[#C59B43] shadow-2xl animate-pop-in space-y-3">
          <div class="flex items-center justify-between border-b-2 border-stone-900/20 pb-2">
            <div>
              <div class="text-[9px] uppercase tracking-[0.2em] font-extrabold text-[#9A6E1C]">3-Match Trophy Series</div>
              <h2 class="font-serif-heritage text-xl font-extrabold text-[#1C1917]">🏅 House Cup</h2>
            </div>
            <button onclick="UI.closeHouseCup()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>

          ${!cup ? `
            <p class="text-xs text-stone-700 leading-relaxed">
              Built for Friday-night Pass & Play, Hybrid, or Solo marathons: play <b>3 consecutive 6-round matches</b> with your current lobby seats & rules. Earn Trophy Points every match: <b>1st = 10 pts · 2nd = 6 · 3rd = 4 · 4th = 2</b>.
            </p>
            <div class="p-2.5 rounded-xl bg-white/85 border border-stone-900/15 text-xs space-y-1">
              <div class="font-extrabold text-[#1C1917]">Current Lobby Roster: ${this.setup.playerCount} Players (${this.setup.mode === 'passplay' ? 'Pass & Play' : this.setup.mode === 'hybrid' ? 'Hybrid' : 'Solo AI'})</div>
              <div class="text-[10.5px] text-stone-600">6 Rounds × 3 Matches · Dynamic Shuffled Stocks</div>
            </div>
            <button onclick="UI.startNewHouseCup()" class="btn-brass w-full py-3 rounded-xl font-extrabold text-xs uppercase shadow">
              🏆 Launch 3-Match House Cup →
            </button>
          ` : `
            <div class="p-2.5 rounded-xl ${cup.completed ? 'bg-amber-100 border-2 border-[#C59B43]' : 'bg-[#194737] text-[#F7F2E7]'}">
              <div class="text-[10px] uppercase font-extrabold ${cup.completed ? 'text-[#9A6E1C]' : 'text-[#FFE58F]'}">
                ${cup.completed ? '🏆 HOUSE CUP CHAMPION CROWNED!' : `Match ${cup.matchesPlayed} of ${cup.totalMatches} Completed`}
              </div>
              <div class="font-serif-heritage text-lg font-extrabold mt-0.5">
                ${cup.standings[0].icon} ${cup.standings[0].name} — ${cup.standings[0].points} pts
              </div>
            </div>

            <div class="space-y-1.5">
              ${cup.standings.map((st, idx) => `
                <div class="p-2 rounded-xl bg-white/90 border ${idx === 0 ? 'border-[#C59B43]' : 'border-stone-900/12'} flex items-center justify-between text-xs">
                  <div>
                    <div class="font-extrabold text-[#1C1917]">#${idx + 1} ${st.icon} ${st.name}</div>
                    <div class="text-[9.5px] font-mono-num text-stone-500">Ranks: ${st.matchRanks.length ? st.matchRanks.map(r => `#${r}`).join(', ') : '—'} · Total ${formatINR(st.totalNetWorth, true)}</div>
                  </div>
                  <span class="px-2 py-0.5 rounded-lg bg-[#194737] text-[#FFE58F] font-mono-num font-extrabold">${st.points} pts</span>
                </div>
              `).join('')}
            </div>

            <div class="grid grid-cols-2 gap-1.5 pt-1">
              ${!cup.completed ? `<button onclick="UI.launchNextHouseCupMatch()" class="btn-brass py-2.5 rounded-xl font-extrabold text-xs uppercase">Play Match ${cup.matchesPlayed + 1}/3 →</button>` : `<button onclick="UI.startNewHouseCup()" class="btn-brass py-2.5 rounded-xl font-extrabold text-xs uppercase">New Cup →</button>`}
              <button onclick="UI.abandonHouseCup()" class="py-2.5 rounded-xl bg-rose-700/12 border border-rose-700/30 text-rose-900 font-extrabold text-xs">End / Reset Cup</button>
            </div>
          `}
        </div>
      </div>
    `;
  },

  // --- v5.8c: RIVAL H2H MATCH COMPARE MODAL (ENDGAME) ---
  renderRivalCompareModal() {
    const s = engine.state;
    const p1 = s && s.players[0];
    const p2 = s && s.players[this.comparePlayerIdx];
    if (!p1 || !p2) return '';
    const nw1 = engine.getPlayerNetWorth(p1), nw2 = engine.getPlayerNetWorth(p2);
    const roi1 = ((nw1 - p1.startingCash) / p1.startingCash) * 100;
    const roi2 = ((nw2 - p2.startingCash) / p2.startingCash) * 100;
    const rows = [
      { label: 'Net Worth',    v1: formatINR(nw1, true), v2: formatINR(nw2, true), w1: nw1 >= nw2 },
      { label: 'Match ROI',    v1: `${roi1 >= 0 ? '+' : ''}${roi1.toFixed(1)}%`, v2: `${roi2 >= 0 ? '+' : ''}${roi2.toFixed(1)}%`, w1: roi1 >= roi2 },
      { label: 'Liquid Cash',  v1: formatINR(p1.cash, true), v2: formatINR(p2.cash, true), w1: p1.cash >= p2.cash },
      { label: 'Share Equity', v1: formatINR(engine.getPlayerEquity(p1), true), v2: formatINR(engine.getPlayerEquity(p2), true), w1: engine.getPlayerEquity(p1) >= engine.getPlayerEquity(p2) },
      { label: 'Peak Rank',    v1: `#${s.stats?.peakRank?.[p1.idx] || engine.getPlayerRank(p1.idx)}`, v2: `#${s.stats?.peakRank?.[p2.idx] || engine.getPlayerRank(p2.idx)}`, w1: (s.stats?.peakRank?.[p1.idx] || 9) <= (s.stats?.peakRank?.[p2.idx] || 9) },
      { label: 'Vetoes Used',  v1: `${s.stats?.vetoesUsed?.[p1.idx] || 0}`, v2: `${s.stats?.vetoesUsed?.[p2.idx] || 0}`, w1: (s.stats?.vetoesUsed?.[p1.idx] || 0) >= (s.stats?.vetoesUsed?.[p2.idx] || 0) },
      { label: 'Special Cards',v1: `${s.stats?.trumpsPlayed?.[p1.idx] || 0}`, v2: `${s.stats?.trumpsPlayed?.[p2.idx] || 0}`, w1: (s.stats?.trumpsPlayed?.[p1.idx] || 0) >= (s.stats?.trumpsPlayed?.[p2.idx] || 0) },
      { label: 'Total Trades', v1: `${(p1.trades || []).length}`, v2: `${(p2.trades || []).length}`, w1: (p1.trades || []).length >= (p2.trades || []).length },
      { label: 'Bust Losses',  v1: formatINR(s.stats?.bankruptcyHits?.[p1.idx] || 0, true), v2: formatINR(s.stats?.bankruptcyHits?.[p2.idx] || 0, true), w1: (s.stats?.bankruptcyHits?.[p1.idx] || 0) <= (s.stats?.bankruptcyHits?.[p2.idx] || 0) }
    ];

    return `
      <div class="fixed inset-0 z-[60] bg-black/82 flex items-center justify-center p-3" onclick="if(event.target===this) UI.closeRivalCompare()">
        <div class="ledger-paper w-full max-w-[400px] rounded-2xl p-4 pl-7 border-2 border-[#C59B43] shadow-2xl animate-pop-in space-y-2.5">
          <div class="flex items-center justify-between border-b border-stone-900/15 pb-2">
            <div>
              <div class="text-[9px] uppercase tracking-widest font-extrabold text-[#9A6E1C]">⚖️ Head-to-Head Match Compare</div>
              <h3 class="font-serif-heritage text-base font-extrabold text-[#1C1917]">${p1.icon} ${p1.name} vs ${p2.icon} ${p2.name}</h3>
            </div>
            <button onclick="UI.closeRivalCompare()" class="w-7 h-7 rounded-full bg-stone-900/10 font-bold">✕</button>
          </div>
          <div class="space-y-1 font-mono-num text-[11px]">
            ${rows.map(r => `
              <div class="grid grid-cols-3 items-center px-2 py-1 rounded-lg bg-white/85 border border-stone-900/10">
                <span class="font-extrabold ${r.w1 ? 'text-emerald-700' : 'text-stone-700'}">${r.v1}</span>
                <span class="text-center text-[9.5px] font-sans font-bold text-stone-500">${r.label}</span>
                <span class="text-right font-extrabold ${!r.w1 ? 'text-emerald-700' : 'text-stone-700'}">${r.v2}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  // --- v5.9: 5-ROUND MINI PRICE SPARKLINE SVG ---
  renderMiniSparklineSVG(cid, color = '#C59B43', W = 54, H = 18) {
    const s = engine.state;
    if (!s || !s.companies[cid]) return '';
    const hist = s.priceHistory || {};
    const keys = Object.keys(hist).map(Number).sort((a, b) => a - b);
    const pts = [];
    keys.forEach(k => {
      if (hist[k] && typeof hist[k][cid] === 'number') pts.push(hist[k][cid]);
    });
    const curPrice = s.companies[cid].price;
    if (pts.length === 0 || pts[pts.length - 1] !== curPrice) pts.push(curPrice);
    const slice = pts.slice(-6);
    if (slice.length < 2) slice.unshift(slice[0]);
    const minV = Math.min(...slice);
    const maxV = Math.max(...slice);
    const span = Math.max(1, maxV - minV);
    const pad = 2;
    const coords = slice.map((v, i) => {
      const x = pad + (i / (slice.length - 1)) * (W - pad * 2);
      const y = H - pad - ((v - minV) / span) * (H - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    const up = slice[slice.length - 1] >= slice[0];
    const strokeCol = up ? '#15803D' : '#B83A3A';
    const last = coords.split(' ').pop().split(',');
    return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" class="inline-block align-middle shrink-0"><polyline fill="none" stroke="${strokeCol}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" points="${coords}" /><circle cx="${last[0]}" cy="${last[1]}" r="2" fill="${color}" /></svg>`;
  },

  // --- v5.9: ANIMATED NET-WORTH RACE SCRUBBER CARD (ENDGAME) ---
  _getRaceSeries() {
    const s = engine.state;
    if (!s || !Array.isArray(s.players) || s.players.length === 0) return { points: [], isTurns: false };
    const useTurns = this.raceScope === 'turns' && Array.isArray(s.turnSnapshots) && s.turnSnapshots.length > 2;
    if (useTurns) {
      return {
        isTurns: true,
        points: s.turnSnapshots.map((sn, i) => ({
          idx: i,
          period: sn.period,
          label: sn.label || `S${i}`,
          isShowdown: !!sn.isShowdown,
          values: s.players.map((p, pi) => (sn.netWorths && typeof sn.netWorths[pi] === 'number') ? sn.netWorths[pi] : p.startingCash)
        }))
      };
    }
    const len = s.players[0]?.roundHistory?.length || 1;
    const pts = [];
    for (let i = 0; i < len; i++) {
      const rnd = s.players[0].roundHistory?.[i]?.round ?? i;
      pts.push({
        idx: i,
        period: rnd,
        label: rnd === 0 ? 'Opening Bell (P0)' : `After Period ${rnd}`,
        isShowdown: true,
        values: s.players.map(p => (p.roundHistory?.[i]?.netWorth ?? p.startingCash))
      });
    }
    return { isTurns: false, points: pts };
  },

  _computeRaceSnapshot(progressVal) {
    const s = engine.state;
    const series = this._getRaceSeries();
    const pts = series.points;
    const maxIdx = Math.max(0, pts.length - 1);
    const prog = Math.min(maxIdx, Math.max(0, Number(progressVal) || 0));
    const lo = Math.floor(prog);
    const hi = Math.min(maxIdx, lo + 1);
    const rawFrac = prog - lo;
    const moveFrac = Math.min(1, rawFrac / (series.isTurns ? 0.88 : 0.78));
    const eased = moveFrac < 0.5
      ? 2 * moveFrac * moveFrac
      : 1 - Math.pow(-2 * moveFrac + 2, 2) / 2;

    const pLo = pts[lo] || { period: 0, label: 'Open', values: (s?.players || []).map(p => p.startingCash) };
    const pHi = pts[hi] || pLo;
    const refIdx = rawFrac >= 0.5 ? hi : lo;
    const prevIdx = Math.max(0, refIdx - 1);
    const pCur = pts[refIdx] || pLo;
    const pPrev = pts[prevIdx] || pCur;

    const rows = (s?.players || []).map((p, pi) => {
      const vLo = pLo.values[pi] ?? p.startingCash;
      const vHi = pHi.values[pi] ?? vLo;
      const curNw = vLo + (vHi - vLo) * eased;
      const periodDelta = refIdx === 0 ? 0 : ((pCur.values[pi] ?? vLo) - (pPrev.values[pi] ?? vLo));
      return { p, pi, curNw, periodDelta };
    });

    const ranked = [...rows].sort((a, b) => (b.curNw - a.curNw) || (a.p.idx - b.p.idx));
    const rankByIdx = {};
    ranked.forEach((r, i) => { rankByIdx[r.p.idx] = i; });
    const topNw = Math.max(100000, ranked[0]?.curNw || 100000);

    const displayIdx = rawFrac >= 0.65 ? hi : lo;
    const dispPt = pts[displayIdx] || pLo;
    return {
      isTurns: series.isTurns,
      points: pts,
      maxIdx,
      prog,
      displayIdx,
      roundNum: dispPt.period ?? 0,
      stepLabel: dispPt.label || 'Open',
      rows,
      ranked,
      rankByIdx,
      topNw
    };
  },

  _buildRaceLineSVG(snap) {
    const s = engine.state;
    const pts = snap.points || [];
    const maxIdx = Math.max(1, snap.maxIdx);
    const W = 360, H = 166;
    const padL = 40, padR = 12, padT = 14, padB = 22;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const colors = ['#15803D', '#C59B43', '#DC2626', '#2563EB', '#9333EA', '#EA580C', '#0891B2', '#BE185D'];

    let minVal = Infinity, maxVal = 0;
    pts.forEach(pt => pt.values.forEach(v => {
      if (v < minVal) minVal = v;
      if (v > maxVal) maxVal = v;
    }));
    if (!isFinite(minVal)) minVal = 0;
    minVal = Math.max(0, Math.min(minVal * 0.9, (s.players[0]?.startingCash || 500000) * 0.5));
    maxVal = Math.max(minVal + 100000, maxVal * 1.06);

    const xOf = (i) => padL + (i / maxIdx) * plotW;
    const yOf = (v) => padT + plotH - ((Math.max(minVal, v) - minVal) / (maxVal - minVal)) * plotH;
    const headX = xOf(snap.prog);

    const gridTicks = [0, 0.5, 1].map(f => {
      const val = minVal + (maxVal - minVal) * f;
      const y = yOf(val);
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="rgba(28,25,23,0.12)" stroke-dasharray="3,3" />
        <text x="${padL - 4}" y="${(y + 3).toFixed(1)}" text-anchor="end" fill="#57534E" font-size="8" font-family="JetBrains Mono, monospace">${formatINR(val, true)}</text>`;
    }).join('');

    const tp = s.stats?.turningPoint;
    let tpMarker = '';
    if (tp) {
      const tpPt = pts.find(pt => pt.period === tp.period && pt.isShowdown);
      if (tpPt) {
        const tx = xOf(tpPt.idx);
        tpMarker = `<line x1="${tx.toFixed(1)}" y1="${padT}" x2="${tx.toFixed(1)}" y2="${H - padB}" stroke="#D97706" stroke-width="1.2" stroke-dasharray="2,2" />
          <text x="${tx.toFixed(1)}" y="${padT - 3}" text-anchor="middle" fill="#B45309" font-size="7.5" font-weight="800">📰P${tp.period}</text>`;
      }
    }

    const lo = Math.floor(snap.prog);
    const lines = snap.rows.map(row => {
      const col = colors[row.pi % colors.length];
      const coords = [];
      for (let i = 0; i <= lo && i < pts.length; i++) {
        coords.push(`${xOf(i).toFixed(1)},${yOf(pts[i].values[row.pi]).toFixed(1)}`);
      }
      coords.push(`${headX.toFixed(1)},${yOf(row.curNw).toFixed(1)}`);
      const isHum = row.p.idx === 0;
      const hx = headX.toFixed(1);
      const hy = yOf(row.curNw).toFixed(1);
      return `
        <polyline fill="none" stroke="${col}" stroke-width="${isHum ? 2.6 : 1.7}" stroke-linecap="round" stroke-linejoin="round" opacity="${isHum ? 1 : 0.82}" points="${coords.join(' ')}" />
        <circle cx="${hx}" cy="${hy}" r="${isHum ? 3.8 : 2.6}" fill="${col}" stroke="#FFFDF8" stroke-width="1.2" />
      `;
    }).join('');

    return `
      <svg viewBox="0 0 ${W} ${H}" class="w-full h-auto block select-none">
        ${gridTicks}
        ${tpMarker}
        <line x1="${headX.toFixed(1)}" y1="${padT}" x2="${headX.toFixed(1)}" y2="${H - padB}" stroke="#194737" stroke-width="1" opacity="0.45" />
        ${lines}
        <text x="${padL}" y="${H - 6}" fill="#57534E" font-size="8" font-family="JetBrains Mono, monospace">Start</text>
        <text x="${W - padR}" y="${H - 6}" text-anchor="end" fill="#57534E" font-size="8" font-family="JetBrains Mono, monospace">${snap.isTurns ? `${pts.length - 1} Turns` : `P${snap.maxIdx}`}</text>
      </svg>
    `;
  },

  renderNetWorthRaceCard() {
    const s = engine.state;
    if (!s || !s.players || s.players.length === 0) return '';
    const snap = this._computeRaceSnapshot(this.raceProgress);
    const ROW_H = 38;
    const trackH = s.players.length * ROW_H;
    const hasTurns = Array.isArray(s.turnSnapshots) && s.turnSnapshots.length > 2;
    const tp = s.stats?.turningPoint;
    const isTp = tp && tp.period === snap.roundNum;
    const ledRow = (s.ledgerHistory || []).find(l => l.period === snap.roundNum);
    const bustedNames = ledRow ? Object.values(ledRow.prices || {}).filter(pr => pr && pr.insolvent).map(pr => pr.name) : [];
    const colors = ['#15803D', '#C59B43', '#DC2626', '#2563EB', '#9333EA', '#EA580C', '#0891B2', '#BE185D'];

    return `
      <div id="race-replay-card" class="ledger-paper rounded-2xl p-3.5 pl-7 border-2 border-[#C59B43]/85 shadow-lg space-y-2">
        <div class="flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-[9px] uppercase tracking-[0.2em] font-extrabold text-[#9A6E1C]">📽️ Net-Worth Replay</div>
            <div id="race-period-label" class="text-xs font-extrabold text-[#1C1917] font-mono-num">${snap.stepLabel}</div>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            ${[0.5, 1, 2].map(sp => `
              <button type="button" data-race-speed="${sp}" onclick="UI.setRaceSpeed(${sp})" class="race-speed-btn font-mono-num ${this.raceSpeed === sp ? 'is-active' : ''}">${sp}×</button>
            `).join('')}
            <button type="button" id="race-play-btn" onclick="UI.toggleRacePlayback()" class="px-2.5 py-1 rounded-lg ${this.racePlaying ? 'bg-rose-700 text-white' : 'bg-[#194737] text-[#FFE58F]'} text-[10px] font-extrabold ml-0.5">
              ${this.racePlaying ? '⏸ Pause' : '▶ Play'}
            </button>
          </div>
        </div>

        <div class="flex items-center justify-between gap-1.5">
          <div class="flex items-center gap-1">
            <button type="button" data-race-view="line" onclick="UI.setRaceViewMode('line')" class="race-speed-btn ${this.raceViewMode === 'line' ? 'is-active' : ''}">📈 Line Graph</button>
            <button type="button" data-race-view="bars" onclick="UI.setRaceViewMode('bars')" class="race-speed-btn ${this.raceViewMode === 'bars' ? 'is-active' : ''}">📊 Bar Race</button>
          </div>
          ${hasTurns ? `
            <div class="flex items-center gap-1">
              <button type="button" data-race-scope="periods" onclick="UI.setRaceScope('periods')" class="race-speed-btn ${this.raceScope === 'periods' ? 'is-active' : ''}">Periods</button>
              <button type="button" data-race-scope="turns" onclick="UI.setRaceScope('turns')" class="race-speed-btn ${this.raceScope === 'turns' ? 'is-active' : ''}">All Turns</button>
            </div>
          ` : ''}
        </div>

        <div id="race-event-slot" class="space-y-1">
          ${isTp ? `<div class="px-2 py-1 rounded bg-amber-100 border border-amber-500 text-[9.5px] font-extrabold text-amber-950">📰 Turning Point: ${tp.headline}</div>` : ''}
          ${bustedNames.length > 0 ? `<div class="px-2 py-1 rounded bg-rose-100 border border-rose-400 text-[9.5px] font-bold text-rose-900">💥 Bankruptcy Round: ${bustedNames.join(', ')}</div>` : ''}
        </div>

        <div id="race-line-wrap" class="rounded-xl bg-white/80 border border-stone-900/12 p-1.5 space-y-1.5" style="display:${this.raceViewMode === 'line' ? 'block' : 'none'}">
          <div id="race-line-svg">${this._buildRaceLineSVG(snap)}</div>
          <div id="race-line-legend" class="grid grid-cols-2 gap-1">
            ${snap.ranked.map((row, idx) => `
              <div class="flex items-center justify-between gap-1 px-1.5 py-0.5 rounded bg-stone-900/5 text-[9px] font-mono-num">
                <span class="flex items-center gap-1 truncate font-bold text-[#1C1917]">
                  <span class="w-2 h-2 rounded-full shrink-0" style="background:${colors[row.pi % colors.length]}"></span>
                  #${idx + 1} ${row.p.icon} ${row.p.name}
                </span>
                <span class="font-extrabold text-[#194737] shrink-0">${formatINR(row.curNw, true)}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div id="race-bars-wrap" class="race-track" style="height:${trackH}px; display:${this.raceViewMode === 'bars' ? 'block' : 'none'}">
          ${snap.rows.map(row => {
            const rank = snap.rankByIdx[row.p.idx] || 0;
            const pct = Math.max(6, Math.min(100, (Math.max(0, row.curNw) / snap.topNw) * 100));
            const isHum = row.p.idx === 0;
            const dCls = row.periodDelta > 0 ? 'is-up' : row.periodDelta < 0 ? 'is-down' : 'is-flat';
            const dTxt = snap.displayIdx === 0 ? '' : `${row.periodDelta > 0 ? '+' : ''}${formatINR(row.periodDelta, true)}`;
            return `
              <div class="race-row" data-race-player="${row.p.idx}" style="transform:translateY(${rank * ROW_H}px)">
                <div class="flex items-center justify-between text-[10px] font-mono-num gap-1">
                  <span class="font-extrabold text-[#1C1917] truncate">
                    <span data-race-rank="${row.p.idx}">${rank === 0 ? '👑 #1' : `#${rank + 1}`}</span> ${row.p.icon} ${row.p.name}
                  </span>
                  <span class="shrink-0 flex items-center">
                    <span data-race-nw="${row.p.idx}" class="font-extrabold ${isHum ? 'text-[#194737]' : 'text-stone-700'}">${formatINR(row.curNw, true)}</span>
                    <span data-race-delta="${row.p.idx}" class="race-delta ${dCls}" style="display:${dTxt ? 'inline-block' : 'none'}">${dTxt}</span>
                  </span>
                </div>
                <div class="race-bar-wrap">
                  <div data-race-bar="${row.p.idx}" class="race-bar-fill ${rank === 0 ? 'is-leader' : ''} ${isHum ? 'is-human' : ''}" style="width:${pct.toFixed(2)}%"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="pt-1 flex items-center gap-1.5">
          <button type="button" onclick="UI.stepRaceRound(-1)" class="race-step-btn" title="Previous Step">◀</button>
          <span class="text-[9px] font-mono-num font-bold text-stone-500">Start</span>
          <input id="race-scrubber" type="range" min="0" max="${snap.maxIdx * 100}" value="${Math.round(snap.prog * 100)}" oninput="UI.scrubRaceRound(this.value)" class="flex-1 accent-[#194737]" />
          <span id="race-end-label" class="text-[9px] font-mono-num font-bold text-stone-500">${snap.isTurns ? `T${snap.maxIdx}` : `P${snap.maxIdx}`}</span>
          <button type="button" onclick="UI.stepRaceRound(1)" class="race-step-btn" title="Next Step">▶</button>
        </div>
      </div>
    `;
  },

  // --- v5.9: INCOMING SEEDED CHALLENGE LINK MODAL ---
  renderIncomingChallengeModal() {
    const ch = this.incomingChallenge;
    if (!ch) return '';
    return `
      <div class="fixed inset-0 z-[65] bg-black/85 flex items-center justify-center p-4">
        <div class="ledger-paper w-full max-w-[395px] rounded-2xl p-5 pl-8 border-2 border-[#C59B43] shadow-2xl animate-pop-in space-y-3">
          <div class="text-[9.5px] uppercase tracking-widest font-extrabold text-[#9A6E1C]">🔗 Seeded Friend Challenge</div>
          <h3 class="font-serif-heritage text-xl font-extrabold text-[#1C1917]">${this.escapeAttr(ch.hostName)} Challenged You!</h3>
          <p class="text-xs text-stone-700 leading-relaxed">
            Play the <b>exact same card deal, stocks & rules</b> offline on your phone (Seed <b class="font-mono-num">${ch.seedStr}</b>), then compare Dalal Street Gazette scorecards!
          </p>
          <div class="p-2.5 rounded-xl bg-white/85 border border-stone-900/15 text-[11px] font-mono-num space-y-0.5 text-stone-800">
            <div>🏛️ ${ch.activeCompanyIds.length} Stocks · ${ch.playerCount}P · ${DIFFICULTY_META[ch.difficulty]?.badge || ch.difficulty}</div>
            <div>📅 ${ch.totalPeriods} Rounds · Cash ${formatINR(ch.startingCash, true)}${ch.goldEnabled ? ' · 🥇Gold' : ''}${ch.niftyEnabled ? ' · 📈NIFTY' : ''}${ch.macroEnabled ? ' · 📰News' : ''}</div>
          </div>
          <div class="grid grid-cols-2 gap-2 pt-1">
            <button onclick="UI.dismissIncomingChallenge()" class="py-2.5 rounded-xl bg-stone-900/10 text-stone-800 font-bold text-xs">Cancel</button>
            <button onclick="UI.acceptIncomingChallenge()" class="btn-brass py-2.5 rounded-xl font-extrabold text-xs uppercase shadow">Accept & Play →</button>
          </div>
        </div>
      </div>
    `;
  },

  // ======================================================================
  // UI HANDLERS
  // ======================================================================
  setSetupTab(tab) {
    this.setupTab = tab;
    this.presetNotice = '';
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  openAvatarPicker(idx) {
    this.avatarPickerSeat = idx;
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  closeAvatarPicker() {
    this.avatarPickerSeat = null;
    this.render();
  },
  selectPlayerAvatar(idx, avatar) {
    this.setup.avatars[idx] = avatar;
    StorageManager.saveSettings({ playerAvatars: [...this.setup.avatars] });
    this.avatarPickerSeat = null;
    SoundFX.playChipClack(); Haptics.tap();
    this.render();
  },
  saveCurrentHousePreset() {
    const name = (this.presetNameInput || '').trim();
    if (!name) {
      this.presetNotice = 'Enter a preset name first.';
      Haptics.error();
      this.render();
      return;
    }
    const saved = StorageManager.saveHousePreset(name, this.setup);
    if (saved) {
      this.presetNameInput = '';
      this.presetNotice = `✓ Saved preset “${saved.name}” — available on Floor tab!`;
      SoundFX.playChipClack(); Haptics.trade();
      this.render();
    }
  },
  loadHousePreset(id) {
    const preset = StorageManager.loadHousePresets().find(p => p.id === id);
    if (!preset || !preset.config) return;
    const c = preset.config;
    this.setup.scenarioId = 'classic';
    this.setup.mode = c.mode || 'ai';
    this.setup.playerCount = c.playerCount || 6;
    this.setup.difficulty = c.difficulty || 'pro';
    this.setup.totalPeriods = c.totalPeriods || 10;
    this.setup.turnsPerRound = c.turnsPerRound || 3;
    this.setup.startingCash = c.startingCash || 500000;
    this.setup.poolMode = c.poolMode || 'deep';
    this.setup.preset = c.preset || 'balanced8';
    this.setup.selectedCompanies = Array.isArray(c.selectedCompanies) ? [...c.selectedCompanies] : [...COMPANY_PRESETS.balanced8];
    this.setup.wildPackEnabled = !!c.wildPackEnabled;
    this.setup.enabledWilds = Array.isArray(c.enabledWilds) ? [...c.enabledWilds] : [...WILD_IDS];
    this.setup.goldEnabled = !!c.goldEnabled;
    this.setup.niftyEnabled = !!c.niftyEnabled;
    this.setup.sectorSynergyEnabled = c.sectorSynergyEnabled !== false;
    this.setup.chairmanPowerEnabled = c.chairmanPowerEnabled !== false;
    this.setup.macroEnabled = !!c.macroEnabled;
    this.setup.marginEnabled = !!c.marginEnabled;
    this.setup.coachEnabled = !!c.coachEnabled;
    this.setup.flashNewsEnabled = !!c.flashNewsEnabled;
    this.setup.blindClosingBell = !!c.blindClosingBell;
    this.setup.endlessMode = !!c.endlessMode;
    this.setup.volatilityMult = c.volatilityMult || 1.0;
    this.setup.bearTilt = !!c.bearTilt;
    if (Array.isArray(c.seatTypes) && c.seatTypes.length >= 8) this.setup.seatTypes = [...c.seatTypes];
    if (Array.isArray(c.seatDiffs) && c.seatDiffs.length >= 8) this.setup.seatDiffs = [...c.seatDiffs];
    if (Array.isArray(c.seatBots) && c.seatBots.length >= 8) this.setup.seatBots = [...c.seatBots];
    this.presetNotice = `✓ Loaded “${preset.name}”`;
    this.housePresetsModalOpen = false;
    this.setupTab = 'floor';
    StorageManager.saveSetupPrefs(this.setup);
    SoundFX.playChipClack(); Haptics.trade();
    this.render();
  },
  deleteHousePreset(id) {
    StorageManager.deleteHousePreset(id);
    this.presetNotice = 'Preset removed.';
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  nextCoachStep() {
    if (this.coachStep < 3) { this.coachStep++; }
    else { this.coachDismissed = true; }
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  prevCoachStep() {
    this.coachStep = Math.max(0, this.coachStep - 1);
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  skipCoach() {
    this.coachDismissed = true;
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  testHaptics() {
    const res = Haptics.test();
    this.matchMenuStatus = res.msg;
    SoundFX.playChipClack();
    this.render();
  },
  async checkAppUpdate() {
    SoundFX.playCardFlick(); Haptics.tap();
    await PWAManager.checkForUpdates(false);
    if (this.matchMenuOpen) {
      this.matchMenuStatus = PWAManager.updateStatus;
      this.render();
    }
  },
  exportFullProfileBackup() {
    const fname = StorageManager.exportFullProfileJSON();
    const msg = fname ? `✓ Exported ${fname}` : 'Could not export profile backup.';
    this.matchMenuStatus = msg;
    this.profileNotice = msg;
    SoundFX.playChipClack(); Haptics.trade();
    this.render();
  },
  setSetup(k, v) {
    this.setup[k] = v;
    if (['totalPeriods', 'startingCash', 'goldEnabled', 'macroEnabled', 'marginEnabled', 'wildPackEnabled'].includes(k)) {
      if (this.setup.scenarioId !== 'classic') {
        this.setup.scenarioId = 'classic';
        this.setup.turnsPerRound = 3;
        this.setup.volatilityMult = 1.0;
        this.setup.bearTilt = false;
      }
    }
    StorageManager.saveSetupPrefs(this.setup);
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  applyScenario(id) {
    const sc = SCENARIO_PRESETS[id];
    if (!sc) return;
    this.setup.scenarioId = id;
    if (sc.apply) {
      const a = sc.apply;
      this.setup.preset = a.preset;
      this.setup.selectedCompanies = [...COMPANY_PRESETS[a.preset]];
      this.setup.showCustomPicker = false;
      this.setup.totalPeriods = a.totalPeriods;
      this.setup.turnsPerRound = a.turnsPerRound;
      this.setup.startingCash = a.startingCash;
      this.setup.volatilityMult = a.volatilityMult;
      this.setup.bearTilt = !!a.bearTilt;
      this.setup.bullTilt = !!a.bullTilt;
      this.setup.wildPackEnabled = a.wildPackEnabled;
      this.setup.goldEnabled = a.goldEnabled;
      this.setup.macroEnabled = a.macroEnabled;
      this.setup.marginEnabled = a.marginEnabled;
      if (a.difficulty) {
        this.setup.difficulty = a.difficulty;
        this.setup.seatDiffs = Array(8).fill(a.difficulty);
      }
    } else {
      this.setup.turnsPerRound = 3;
      this.setup.volatilityMult = 1.0;
      this.setup.bearTilt = false;
      this.setup.bullTilt = false;
    }
    StorageManager.saveSetupPrefs(this.setup);
    SoundFX.playChipClack(); Haptics.tap();
    this.render();
  },
  setTableMode(mode) {
    this.setup.mode = mode;
    if (mode === 'ai') {
      this.setup.seatTypes = [false, true, true, true, true, true, true, true];
      this.setup.showRosterEditor = false;
    } else if (mode === 'passplay') {
      this.setup.seatTypes = [false, false, false, false, false, false, false, false];
      this.setup.showRosterEditor = true;
    } else {
      this.setup.seatTypes = [false, false, true, true, true, true, true, true];
      this.setup.showRosterEditor = true;
    }
    StorageManager.saveSetupPrefs(this.setup);
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  toggleRosterEditor() {
    this.setup.showRosterEditor = !this.setup.showRosterEditor;
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  toggleSeatType(idx) {
    if (idx === 0) return;
    this.setup.seatTypes[idx] = !this.setup.seatTypes[idx];
    const activeSlice = this.setup.seatTypes.slice(0, this.setup.playerCount);
    const aiCount = activeSlice.filter(Boolean).length;
    const humCount = activeSlice.length - aiCount;
    this.setup.mode = aiCount === 0 ? 'passplay' : humCount > 1 ? 'hybrid' : 'ai';
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  setAllBotDifficulty(diff) {
    this.setup.difficulty = diff;
    this.setup.seatDiffs = Array(8).fill(diff);
    StorageManager.saveSetupPrefs(this.setup);
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  cycleSeatDifficulty(idx) {
    const order = ['casual', 'pro', 'bigbull', 'syndicate', 'dalalgod'];
    const cur = this.setup.seatDiffs[idx] || this.setup.difficulty;
    this.setup.seatDiffs[idx] = order[(order.indexOf(cur) + 1) % order.length];
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  cyclePlayerAvatar(idx) {
    const cur = this.setup.avatars[idx] || HUMAN_AVATARS[0];
    const next = HUMAN_AVATARS[(HUMAN_AVATARS.indexOf(cur) + 1) % HUMAN_AVATARS.length];
    this.setup.avatars[idx] = next;
    StorageManager.saveSettings({ playerAvatars: [...this.setup.avatars] });
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  setPlayerCount(n) {
    this.setup.playerCount = n;
    if (this.setup.poolMode !== 'mega') this.setup.poolMode = n >= 5 ? 'deep' : 'classic';
    StorageManager.saveSetupPrefs(this.setup);
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  openMarginModal() { this.marginModalOpen = true; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeMarginModal() { this.marginModalOpen = false; this.render(); },
  borrowMargin(amount) {
    const viewer = this.getViewer();
    const res = engine.dispatch({ type: 'BORROW_MARGIN', playerIdx: viewer.idx, amount });
    if (res.ok) {
      this.callout = { text: res.msg, tone: 'brass' };
      SoundFX.playNoteRustle(); Haptics.trade();
      this.render();
    }
  },
  repayMargin(amount) {
    const viewer = this.getViewer();
    const res = engine.dispatch({ type: 'REPAY_MARGIN', playerIdx: viewer.idx, amount });
    if (res.ok) {
      this.callout = { text: res.msg, tone: 'buy' };
      SoundFX.playChipClack(); Haptics.trade();
      this.render();
    }
  },
  applyPreset(p) {
    this.setup.preset = p;
    this.setup.selectedCompanies = DYNAMIC_PRESETS.includes(p) ? generatePresetCompanies(p) : [...(COMPANY_PRESETS[p] || COMPANY_PRESETS.balanced8)];
    this.setup.showCustomPicker = false;
    StorageManager.saveSetupPrefs(this.setup);
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  toggleCustomPicker() { this.setup.showCustomPicker = !this.setup.showCustomPicker; this.setup.preset = 'custom'; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  toggleCompany(cid) {
    const arr = this.setup.selectedCompanies;
    const idx = arr.indexOf(cid);
    if (idx >= 0) arr.splice(idx, 1);
    else if (arr.length < 8) arr.push(cid);
    this.setup.preset = 'custom';
    StorageManager.saveSetupPrefs(this.setup);
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  toggleWild(wid) {
    const maxSlots = StorageManager.getMaxWildSlots();
    const arr = this.setup.enabledWilds;
    const idx = arr.indexOf(wid);
    this.wildLimitNotice = '';
    if (idx >= 0) {
      arr.splice(idx, 1);
      SoundFX.playCardFlick(); Haptics.tap();
    } else if (arr.length < maxSlots) {
      arr.push(wid);
      SoundFX.playCardFlick(); Haptics.tap();
    } else {
      this.wildLimitNotice = `Max ${maxSlots} Wild Cards active${maxSlots < 7 ? ' (7th slot unlocks at Rank 4!)' : ''} — uncheck one first.`;
      Haptics.error();
    }
    StorageManager.saveSetupPrefs(this.setup);
    this.render();
  },
  applyWildPreset(pid) {
    const p = WILD_DECK_PRESETS[pid];
    if (!p) return;
    this.setup.enabledWilds = [...p.ids];
    this.wildLimitNotice = `Loaded ${p.label} Wild deck.`;
    StorageManager.saveSetupPrefs(this.setup);
    SoundFX.playChipClack(); Haptics.tap();
    this.render();
  },
  randomizeWilds() {
    const maxSlots = StorageManager.getMaxWildSlots();
    const picked = [];
    WILD_CATEGORIES.forEach(cat => {
      const group = WILD_IDS.filter(id => TRUMP_DEFS[id]?.group === cat.id);
      if (group.length > 0 && picked.length < maxSlots) {
        picked.push(group[Math.floor(Math.random() * group.length)]);
      }
    });
    const rest = WILD_IDS.filter(id => !picked.includes(id));
    for (let i = rest.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rest[i], rest[j]] = [rest[j], rest[i]];
    }
    while (picked.length < maxSlots && rest.length > 0) picked.push(rest.shift());
    this.setup.enabledWilds = picked;
    this.wildLimitNotice = `🎲 Picked ${maxSlots} balanced random Wild Cards (1 from each category)!`;
    StorageManager.saveSetupPrefs(this.setup);
    SoundFX.playChipClack(); Haptics.tap();
    this.render();
  },
  resetSetupToDefault() {
    const savedNames = [...this.setup.names];
    const savedAvatars = [...this.setup.avatars];
    this.setup = {
      mode: 'ai',
      scenarioId: 'classic',
      playerCount: 6,
      difficulty: 'pro',
      totalPeriods: 10,
      turnsPerRound: 3,
      startingCash: 500000,
      poolMode: 'deep',
      preset: 'balanced8',
      selectedCompanies: [...COMPANY_PRESETS.balanced8],
      showCustomPicker: false,
      showRosterEditor: false,
      wildPackEnabled: true,
      enabledWilds: [...DEFAULT_WILD_IDS],
      goldEnabled: false,
      macroEnabled: false,
      marginEnabled: false,
      coachEnabled: false,
      volatilityMult: 1.0,
      bearTilt: false,
      bullTilt: false,
      endlessMode: false,
      niftyEnabled: false,
      sectorSynergyEnabled: true,
      chairmanPowerEnabled: true,
      flashNewsEnabled: false,
      blindClosingBell: false,
      seatBots: [null, null, null, null, null, null, null, null],
      names: savedNames,
      avatars: savedAvatars,
      seatTypes: [false, true, true, true, true, true, true, true],
      seatDiffs: ['pro', 'pro', 'pro', 'pro', 'pro', 'pro', 'pro', 'pro']
    };
    this.wildLimitNotice = '';
    StorageManager.saveSetupPrefs(this.setup);
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  openSetupGuide() { this.setupGuideOpen = true; this.setupGuideStep = 0; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeSetupGuide() { this.setupGuideOpen = false; this.render(); },
  nextSetupGuideStep() { if (this.setupGuideStep < 3) { this.setupGuideStep++; SoundFX.playCardFlick(); Haptics.tap(); this.render(); } },
  prevSetupGuideStep() { if (this.setupGuideStep > 0) { this.setupGuideStep--; SoundFX.playCardFlick(); Haptics.tap(); this.render(); } },
  applyBeginnerSetupAndStart() {
    this.resetSetupToDefault();
    this.setup.playerCount = 4;
    this.setup.difficulty = 'casual';
    this.setup.seatDiffs = Array(8).fill('casual');
    this.setup.totalPeriods = 8;
    this.setup.preset = 'classic6';
    this.setup.selectedCompanies = [...COMPANY_PRESETS.classic6];
    this.setup.wildPackEnabled = false;
    this.setup.coachEnabled = true;
    this.setupGuideOpen = false;
    this.startNewGame();
  },
  setRulesTab(tab) { this.rulesTab = tab; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  requestResetAllProgress() { this.resetConfirmStage = 1; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  cancelResetAllProgress() { this.resetConfirmStage = 0; this.render(); },
  confirmResetAllProgress() {
    StorageManager.resetAllProgress();
    this.resetConfirmStage = 0;
    this.profileNotice = '✓ All career progress, Hall of Fame, Badges & Records wiped.';
    SoundFX.playGavel(); Haptics.error();
    this.render();
  },
  async shareGameInvite() {
    SoundFX.playChipClack(); Haptics.tap();
    const url = window.location.origin + window.location.pathname;
    const text = `🏛️ Come play Dalal Street — Tabletop Edition! 30 Indian stocks, 5 AI tiers (adaptive Syndicate & Dalal God), 18 Wild Cards & Pass-and-Play (works offline!): ${url}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Dalal Street — Tabletop Edition', text, url });
        this.inviteStatus = '✓ Invite shared!';
        this.render();
        setTimeout(() => { this.inviteStatus = ''; if (this.screen === 'setup') this.render(); }, 2500);
        return;
      } catch (e) {}
    }
    const copied = await ShareCardBuilder.copyToClipboard(text);
    this.inviteStatus = copied ? '✓ Invite link copied — paste in WhatsApp!' : 'Opening WhatsApp share…';
    if (!copied) ShareCardBuilder.openWhatsApp(text);
    this.render();
    setTimeout(() => { this.inviteStatus = ''; if (this.screen === 'setup') this.render(); }, 3000);
  },
  setSpeed(sp) {
    this.speed = sp;
    if (this.screen === 'play' && engine.state && this.phase !== 'showdown') StorageManager.saveActive();
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  skipToMyTurn() {
    if (this.screen !== 'play' || this.phase !== 'trading' || !engine.state) return;
    Playback.cancelAll();
    Playback.paused = false;
    Playback.waitingForStep = false;

    // If the currently active AI already dispatched its action and was only in post-action wait, advance first (no double-move!)
    if (this._turnActionDone) {
      const preStep = this._advanceTurnSync(true);
      if (preStep === 'showdown') {
        this.callout = { text: 'Trading round complete — starting Showdown…', tone: 'brass' };
        StorageManager.saveActive({ phase: 'showdown' });
        this.startShowdown();
        return;
      }
    }

    let guard = 0;
    let skippedCount = 0;
    let lastMsg = '';
    while (guard++ < 64 && this.phase === 'trading' && engine.state) {
      if (engine.state.turn > engine.getTurnsPerRound()) {
        this.callout = { text: 'Trading round complete — starting Showdown…', tone: 'brass' };
        StorageManager.saveActive({ phase: 'showdown' });
        this.startShowdown();
        return;
      }
      const p = engine.getActivePlayer();
      if (!p || !p.isAI) break;

      if (p.frozenTurns > 0) {
        const fRes = engine.dispatch({ type: 'FROZEN_PASS', playerIdx: p.idx });
        if (fRes && fRes.msg) lastMsg = fRes.msg;
      } else {
        const action = AIController.chooseAction(engine, p);
        let res = engine.dispatch(action || { type: 'PASS', playerIdx: p.idx });
        if (!res || !res.ok) {
          res = engine.dispatch({ type: 'PASS', playerIdx: p.idx });
        }
        if (res && res.msg) lastMsg = res.msg;
        if (res && res.events) this.handleDispatchEvents(res.events);
      }
      skippedCount++;

      const step = this._advanceTurnSync(true);
      if (step === 'showdown') {
        this.callout = { text: `⏩ Skipped ${skippedCount} AI turn${skippedCount === 1 ? '' : 's'} — starting Showdown…`, tone: 'brass' };
        StorageManager.saveActive({ phase: 'showdown' });
        this.startShowdown();
        return;
      }
    }

    StorageManager.saveActive({ phase: 'trading' });
    SoundFX.playCardFlick(); Haptics.tap();
    const nextActive = engine.getActivePlayer();
    if (nextActive && !nextActive.isAI) {
      this.runTurnLoop();
      // Preserve crisp skip confirmation for single-human play (multi-human uses Privacy Curtain)
      if (engine.getHumanCount() <= 1 && this.phase === 'trading' && skippedCount > 0) {
        const maxT = engine.getTurnsPerRound();
        const extraTag = nextActive.extraActions > 0 ? ` · ⚡ FLASH ORDER` : '';
        this.callout = { text: `⏩ Skipped ${skippedCount} AI move${skippedCount === 1 ? '' : 's'} — Your turn (T${engine.state.turn}/${maxT}${extraTag}).${lastMsg ? ' Last: ' + lastMsg : ''}`, tone: 'brass' };
        this.render();
      }
      return;
    }
    this.runTurnLoop();
  },
  toggleAudio() {
    SoundFX.enabled = !SoundFX.enabled;
    StorageManager.saveSettings({ sound: SoundFX.enabled });
    this.render();
  },
  toggleHaptics() {
    Haptics.enabled = !Haptics.enabled;
    StorageManager.saveSettings({ haptics: Haptics.enabled });
    if (Haptics.enabled) Haptics.tap();
    this.render();
  },
  setTheme(themeId) {
    const th = THEMES[themeId];
    if (th && !StorageManager.isThemeUnlocked(themeId)) {
      const msg = `🔒 ${th.name} unlocks at Career Rank ${th.unlockRank}! Play matches & Bounties to earn XP.`;
      this.themeLockNotice = msg;
      this.matchMenuStatus = msg;
      Haptics.error();
      this.render();
      setTimeout(() => { this.themeLockNotice = ''; if (this.screen === 'setup') this.render(); }, 3200);
      return;
    }
    this.themeLockNotice = '';
    ThemeManager.apply(themeId);
    StorageManager.saveSettings({ theme: themeId });
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  openCampaign() { this.campaignOpen = true; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeCampaign() { this.campaignOpen = false; this.render(); },
  openSettingsDrawer() { this.settingsOpen = true; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeSettingsDrawer() { this.settingsOpen = false; this.render(); },
  openBounties() { this.bountiesOpen = true; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeBounties() { this.bountiesOpen = false; this.render(); },
  openScratchpad() { this.scratchpadOpen = true; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeScratchpad() { this.scratchpadOpen = false; this.render(); },
  cycleScratchpadTag(cid) {
    const v = this.getViewer();
    if (!v) return;
    if (!this.scratchpad[v.idx]) this.scratchpad[v.idx] = { tags: {}, note: '' };
    const order = ['', 'accum', 'dump', 'watch'];
    const cur = this.scratchpad[v.idx].tags[cid] || '';
    this.scratchpad[v.idx].tags[cid] = order[(order.indexOf(cur) + 1) % order.length];
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  setScratchpadNote(val) {
    const v = this.getViewer();
    if (!v) return;
    if (!this.scratchpad[v.idx]) this.scratchpad[v.idx] = { tags: {}, note: '' };
    this.scratchpad[v.idx].note = val;
  },
  setWalkthroughStep(step) { this.walkthroughStep = step; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  setSoundPack(pack) {
    SoundFX.setPack(pack);
    StorageManager.saveSettings({ soundPack: SoundFX.pack, sound: SoundFX.enabled });
    SoundFX.playChipClack(); Haptics.tap();
    this.render();
  },
  setTextSize(sz) {
    this.textSize = ['sm', 'md', 'lg'].includes(sz) ? sz : 'md';
    document.documentElement.setAttribute('data-text-size', this.textSize);
    StorageManager.saveSettings({ textSize: this.textSize });
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  toggleReducedMotion() {
    this.reducedMotion = !this.reducedMotion;
    document.documentElement.setAttribute('data-motion', this.reducedMotion ? 'reduced' : 'full');
    StorageManager.saveSettings({ reducedMotion: this.reducedMotion });
    Haptics.tap();
    this.render();
  },
  toggleWedgeMarkers() {
    this.wedgeMarkers = !this.wedgeMarkers;
    StorageManager.saveSettings({ wedgeMarkers: this.wedgeMarkers });
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  showRankLockNotice(msg) {
    this.rankLockNotice = msg;
    Haptics.error();
    this.render();
    setTimeout(() => { this.rankLockNotice = ''; if (this.screen === 'setup') this.render(); }, 3000);
  },
  setStockFilterTab(tab) { this.stockFilterTab = tab; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  setExperienceMode(mode) {
    this.experienceMode = mode === 'simple' ? 'simple' : 'complex';
    StorageManager.saveSettings({ experienceMode: this.experienceMode });
    if (this.experienceMode === 'simple') {
      this.personaModalOpen = false;
      this.rulesModalOpen = false;
    }
    SoundFX.playChipClack(); Haptics.tap();
    this.render();
  },
  toggleExperienceMode() {
    this.setExperienceMode(this.experienceMode === 'simple' ? 'complex' : 'simple');
  },
  applyRulesPreset(presetId) {
    const s = this.setup;
    if (presetId === 'classic') {
      Object.assign(s, {
        goldEnabled: false, niftyEnabled: false, sectorSynergyEnabled: true, chairmanPowerEnabled: true,
        macroEnabled: false, marginEnabled: false, flashNewsEnabled: false, blindClosingBell: false,
        endlessMode: false, wildPackEnabled: false, regimesEnabled: false, slippageEnabled: false,
        contagionEnabled: false, realTaxEnabled: false, auctionsEnabled: false, rumorsEnabled: false, maBuyoutsEnabled: false, volatilityMult: 1.0
      });
    } else if (presetId === 'pro') {
      Object.assign(s, {
        goldEnabled: true, niftyEnabled: true, sectorSynergyEnabled: true, chairmanPowerEnabled: true,
        macroEnabled: true, marginEnabled: true, flashNewsEnabled: false, blindClosingBell: false,
        endlessMode: false, wildPackEnabled: true, regimesEnabled: false, slippageEnabled: false,
        contagionEnabled: false, realTaxEnabled: false, auctionsEnabled: false, rumorsEnabled: false, maBuyoutsEnabled: false
      });
    } else if (presetId === 'wild') {
      Object.assign(s, {
        goldEnabled: true, niftyEnabled: true, sectorSynergyEnabled: true, chairmanPowerEnabled: true,
        macroEnabled: true, wildPackEnabled: true
      });
    } else if (presetId === 'chaos') {
      Object.assign(s, {
        goldEnabled: true, niftyEnabled: true, sectorSynergyEnabled: true, chairmanPowerEnabled: true,
        macroEnabled: true, marginEnabled: true, flashNewsEnabled: true, blindClosingBell: true,
        endlessMode: false, wildPackEnabled: true, regimesEnabled: true, slippageEnabled: true,
        contagionEnabled: true, realTaxEnabled: true, auctionsEnabled: true, rumorsEnabled: true, maBuyoutsEnabled: true
      });
    }
    StorageManager.saveSetupPrefs(s);
    SoundFX.playChipClack(); Haptics.tap();
    this.render();
  },
  setEndgameTab(tab) {
    if (tab !== 'replay') this.stopRaceAnimation();
    this.endgameTab = ['scorecard', 'replay', 'standings'].includes(tab) ? tab : 'scorecard';
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  openFloorIntel() { this.floorIntelOpen = true; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeFloorIntel() { this.floorIntelOpen = false; this.render(); },
  openPersonaModal() { this.personaModalOpen = true; this.rankLockNotice = ''; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closePersonaModal() { this.personaModalOpen = false; this.rankLockNotice = ''; this.render(); },
  openRulesModal() { this.rulesModalOpen = true; this.rankLockNotice = ''; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeRulesModal() { this.rulesModalOpen = false; this.rankLockNotice = ''; this.render(); },
  _initAuctionDraft() {
    const auc = engine.state?.pendingAuction;
    if (!auc || !Array.isArray(auc.lots) || auc.lots.length === 0) return;
    const first = auc.lots[0];
    this.auctionDraftLotId = first.id;
    this.auctionDraftBid = first.reserve;
  },
  selectAuctionLot(lotId) {
    const auc = engine.state?.pendingAuction;
    const lot = auc?.lots?.find(l => l.id === lotId);
    if (!lot) return;
    this.auctionDraftLotId = lot.id;
    this.auctionDraftBid = lot.reserve;
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  nudgeAuctionBid(delta) {
    const auc = engine.state?.pendingAuction;
    const lot = auc?.lots?.find(l => l.id === this.auctionDraftLotId) || auc?.lots?.[0];
    const viewer = engine.state?.players?.[0];
    if (!lot || !viewer) return;
    const next = Math.min(Math.floor(viewer.cash / 5000) * 5000, Math.max(lot.reserve, (Number(this.auctionDraftBid) || lot.reserve) + delta));
    this.auctionDraftBid = next;
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  submitAuctionBid(skip = false) {
    const auc = engine.state?.pendingAuction;
    if (!auc || auc.resolved) return;
    const humanBids = {};
    if (!skip && this.auctionDraftLotId) {
      humanBids[0] = { lotId: this.auctionDraftLotId, amount: Number(this.auctionDraftBid) || 0 };
    }
    const res = engine.dispatch({ type: 'RESOLVE_AUCTION', humanBids });
    if (res && res.ok) {
      if (res.events) this.handleDispatchEvents(res.events);
      SoundFX.playGavel(); Haptics.chairman();
      StorageManager.saveActive({ phase: 'trading' });
    }
    this.render();
  },
  closeAuctionAndStartFloor() {
    if (engine.state) engine.state.pendingAuction = null;
    StorageManager.saveActive({ phase: 'trading' });
    SoundFX.playBell(); Haptics.tap();
    this.runTurnLoop();
  },
  openWildDeckModal() { this.wildDeckModalOpen = true; this.wildLimitNotice = ''; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeWildDeckModal() { this.wildDeckModalOpen = false; this.render(); },
  openHousePresetsModal() { this.housePresetsModalOpen = true; this.presetNotice = ''; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeHousePresetsModal() { this.housePresetsModalOpen = false; this.render(); },
  selectCashTier(val, reqRank) {
    if (!StorageManager.isRankUnlocked(reqRank)) {
      this.showRankLockNotice(`🔒 ₹${val / 100000}L Whale Cash unlocks at Career Rank ${reqRank}!`);
      return;
    }
    this.setSetup('startingCash', val);
  },
  selectVolatility(val) {
    if (!StorageManager.isRankUnlocked(7)) {
      this.showRankLockNotice('🔒 Custom Volatility Slider unlocks at Career Rank 7!');
      return;
    }
    this.setup.volatilityMult = val;
    StorageManager.saveSetupPrefs(this.setup);
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  cycleSeatBot(idx) {
    if (!StorageManager.isRankUnlocked(8)) {
      this.showRankLockNotice('🔒 Manual Bot Picker (14 AI) unlocks at Career Rank 8!');
      return;
    }
    if (!Array.isArray(this.setup.seatBots)) this.setup.seatBots = Array(8).fill(null);
    const cur = this.setup.seatBots[idx];
    this.setup.seatBots[idx] = cur === null || cur === undefined ? 0 : (cur + 1 >= AI_PROFILES.length ? null : cur + 1);
    StorageManager.saveSetupPrefs(this.setup);
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  setMasterySubTab(tab) { this.masterySubTab = tab; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  resetOperatorMemory() {
    StorageManager.resetAdaptiveProfile();
    this.profileNotice = '✓ Adaptive AI memory wiped — Operator’s Dossier reset.';
    SoundFX.playChipClack(); Haptics.tap();
    this.render();
  },
  openRivalCompare(idx) { this.comparePlayerIdx = idx; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeRivalCompare() { this.comparePlayerIdx = null; this.render(); },
  quickRematchShuffled() {
    const prevCfg = engine.state ? JSON.parse(JSON.stringify(engine.state.config)) : null;
    if (!prevCfg) { this.resetToSetup(); return; }
    prevCfg.botProfileIndices = null;
    prevCfg.seedStr = null;
    prevCfg.isDaily = false;
    prevCfg.houseCupMatch = null;
    if (Array.isArray(prevCfg.seats)) {
      prevCfg.seats = prevCfg.seats.map(st => ({ isAI: st.isAI, name: st.name, avatar: st.avatar, aiDifficulty: st.aiDifficulty }));
    }
    if (DYNAMIC_PRESETS.includes(this.setup.preset)) {
      prevCfg.activeCompanyIds = generatePresetCompanies(this.setup.preset);
    }
    this.startNewGame(prevCfg);
  },
  openHouseCup() { this.houseCupOpen = true; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeHouseCup() { this.houseCupOpen = false; this.render(); },
  startNewHouseCup() {
    const seats = this.buildSeatsFromSetup();
    const cup = {
      id: `cup_${Date.now()}`,
      totalMatches: 3,
      matchesPlayed: 0,
      completed: false,
      seats,
      standings: seats.map((st, idx) => ({
        seatIdx: idx,
        name: st.isAI ? `Bot #${idx}` : st.name,
        icon: st.isAI ? '🤖' : st.avatar,
        isAI: st.isAI,
        points: 0,
        totalNetWorth: 0,
        matchRanks: []
      }))
    };
    StorageManager.saveHouseCup(cup);
    this.launchNextHouseCupMatch();
  },
  launchNextHouseCupMatch() {
    const cup = StorageManager.loadHouseCup();
    if (!cup || cup.completed) return;
    this.houseCupOpen = false;
    const companies = generatePresetCompanies(this.setup.selectedCompanies.length === 6 ? 'classic6' : 'balanced8');
    const cfg = {
      mode: this.setup.mode,
      scenarioId: 'classic',
      playerCount: cup.seats.length,
      difficulty: this.setup.difficulty,
      totalPeriods: 6,
      turnsPerRound: 3,
      startingCash: this.setup.startingCash,
      poolMode: this.setup.poolMode,
      activeCompanyIds: companies,
      wildPackEnabled: this.setup.wildPackEnabled,
      enabledWilds: [...this.setup.enabledWilds],
      goldEnabled: !!this.setup.goldEnabled,
      niftyEnabled: !!this.setup.niftyEnabled,
      sectorSynergyEnabled: this.setup.sectorSynergyEnabled !== false,
      chairmanPowerEnabled: this.setup.chairmanPowerEnabled !== false,
      macroEnabled: !!this.setup.macroEnabled,
      marginEnabled: !!this.setup.marginEnabled,
      flashNewsEnabled: !!this.setup.flashNewsEnabled,
      blindClosingBell: !!this.setup.blindClosingBell,
      coachEnabled: false,
      endlessMode: false,
      houseCupMatch: cup.matchesPlayed + 1,
      seats: cup.seats
    };
    this.startNewGame(cfg);
  },
  abandonHouseCup() {
    StorageManager.saveHouseCup(null);
    this.endgameCupUpdate = null;
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },

  // --- v5.9 Handlers: Chairman Power, Quips, Prestige, Landscape Lock, Race Replay, Seeded Challenges ---
  useChairmanPower(companyId, mode) {
    const viewer = this.getViewer();
    if (!viewer) return;
    const res = engine.dispatch({ type: 'CHAIRMAN_POWER', playerIdx: viewer.idx, companyId, mode });
    if (res && res.ok) {
      this.callout = { text: res.msg, tone: 'brass' };
      SoundFX.playChipClack(); Haptics.chairman();
      this.spawnFX(res.fx);
      this.render();
    }
  },
  setQuipPack(pack) {
    QuipEngine.pack = ['classic', 'hinglish', 'off'].includes(pack) ? pack : 'classic';
    StorageManager.saveSettings({ quipPack: QuipEngine.pack });
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  triggerCareerPrestige() {
    const res = StorageManager.triggerPrestige();
    if (res) {
      SoundFX.playBell(); Haptics.chairman();
      this.render();
    }
  },
  _sleep(ms) { return new Promise(r => setTimeout(r, ms)); },
  _syncOrientationState() {
    const isFs = !!document.fullscreenElement;
    const isLand = (screen.orientation && screen.orientation.type)
      ? screen.orientation.type.startsWith('landscape')
      : (window.innerWidth > window.innerHeight);
    this.landscapeLocked = isFs && isLand;
  },
  async toggleLandscapeLock() {
    this.orientationNotice = '';
    const isCurrentlyLand = (screen.orientation && screen.orientation.type)
      ? screen.orientation.type.startsWith('landscape')
      : (window.innerWidth > window.innerHeight);

    try {
      if (!this.landscapeLocked || !isCurrentlyLand) {
        const el = document.documentElement;
        if (!document.fullscreenElement && el.requestFullscreen) {
          try { await el.requestFullscreen({ navigationUI: 'hide' }); }
          catch (fe) { try { await el.requestFullscreen(); } catch (fe2) {} }
          // Wait for Android Chrome's fullscreen transition to settle before locking orientation
          await this._sleep(220);
        }
        if (screen.orientation && typeof screen.orientation.lock === 'function') {
          let locked = false;
          try {
            await screen.orientation.lock('landscape');
            locked = true;
          } catch (le1) {
            await this._sleep(360);
            try {
              await screen.orientation.lock('landscape');
              locked = true;
            } catch (le2) {}
          }
          if (locked) {
            this.landscapeLocked = true;
            SoundFX.playChipClack(); Haptics.tap();
            this.render();
            return;
          }
        }
      } else {
        if (screen.orientation && typeof screen.orientation.unlock === 'function') {
          try { screen.orientation.unlock(); } catch (ue) {}
        }
        if (document.fullscreenElement && document.exitFullscreen) {
          try { await document.exitFullscreen(); } catch (ee) {}
        }
        this.landscapeLocked = false;
        SoundFX.playChipClack(); Haptics.tap();
        this.render();
        return;
      }
    } catch (e) {}
    this._syncOrientationState();
    this.orientationNotice = 'ℹ️ Turn Auto-rotate ON in phone settings. If installed before v5.9, uninstall & re-add the home-screen app once to refresh orientation.';
    this.render();
  },
  updateRaceDOM() {
    const card = document.getElementById('race-replay-card');
    if (!card || !engine.state) return;
    const s = engine.state;
    const snap = this._computeRaceSnapshot(this.raceProgress);
    const ROW_H = 38;
    const colors = ['#15803D', '#C59B43', '#DC2626', '#2563EB', '#9333EA', '#EA580C', '#0891B2', '#BE185D'];

    const lbl = document.getElementById('race-period-label');
    if (lbl) lbl.textContent = snap.stepLabel;

    const endLbl = document.getElementById('race-end-label');
    if (endLbl) endLbl.textContent = snap.isTurns ? `T${snap.maxIdx}` : `P${snap.maxIdx}`;

    const playBtn = document.getElementById('race-play-btn');
    if (playBtn) {
      playBtn.textContent = this.racePlaying ? '⏸ Pause' : (snap.prog >= snap.maxIdx - 0.01 ? '↺ Replay' : '▶ Play');
      playBtn.className = `px-2.5 py-1 rounded-lg ${this.racePlaying ? 'bg-rose-700 text-white' : 'bg-[#194737] text-[#FFE58F]'} text-[10px] font-extrabold ml-0.5`;
    }

    card.querySelectorAll('[data-race-speed]').forEach(btn => {
      btn.classList.toggle('is-active', Number(btn.getAttribute('data-race-speed')) === this.raceSpeed);
    });
    card.querySelectorAll('[data-race-view]').forEach(btn => {
      btn.classList.toggle('is-active', btn.getAttribute('data-race-view') === this.raceViewMode);
    });
    card.querySelectorAll('[data-race-scope]').forEach(btn => {
      btn.classList.toggle('is-active', btn.getAttribute('data-race-scope') === this.raceScope);
    });

    const lineWrap = document.getElementById('race-line-wrap');
    const barsWrap = document.getElementById('race-bars-wrap');
    if (lineWrap) lineWrap.style.display = this.raceViewMode === 'line' ? 'block' : 'none';
    if (barsWrap) barsWrap.style.display = this.raceViewMode === 'bars' ? 'block' : 'none';

    const scrubber = document.getElementById('race-scrubber');
    if (scrubber) {
      const mxStr = String(snap.maxIdx * 100);
      if (scrubber.max !== mxStr) scrubber.max = mxStr;
      const targetVal = String(Math.round(snap.prog * 100));
      if (scrubber.value !== targetVal) scrubber.value = targetVal;
    }

    const evSlot = document.getElementById('race-event-slot');
    if (evSlot) {
      const prevKey = evSlot.getAttribute('data-round-key');
      const curKey = String(snap.roundNum);
      if (prevKey !== curKey) {
        evSlot.setAttribute('data-round-key', curKey);
        const tp = s.stats?.turningPoint;
        const isTp = tp && tp.period === snap.roundNum;
        const ledRow = (s.ledgerHistory || []).find(l => l.period === snap.roundNum);
        const bustedNames = ledRow ? Object.values(ledRow.prices || {}).filter(pr => pr && pr.insolvent).map(pr => pr.name) : [];
        let html = '';
        if (isTp) html += `<div class="px-2 py-1 rounded bg-amber-100 border border-amber-500 text-[9.5px] font-extrabold text-amber-950">📰 Turning Point: ${tp.headline}</div>`;
        if (bustedNames.length > 0) html += `<div class="px-2 py-1 rounded bg-rose-100 border border-rose-400 text-[9.5px] font-bold text-rose-900">💥 Bankruptcy Round: ${bustedNames.join(', ')}</div>`;
        evSlot.innerHTML = html;
      }
    }

    if (this.raceViewMode === 'line') {
      const svgBox = document.getElementById('race-line-svg');
      if (svgBox) svgBox.innerHTML = this._buildRaceLineSVG(snap);
      const legBox = document.getElementById('race-line-legend');
      if (legBox) {
        legBox.innerHTML = snap.ranked.map((row, idx) => `
          <div class="flex items-center justify-between gap-1 px-1.5 py-0.5 rounded bg-stone-900/5 text-[9px] font-mono-num">
            <span class="flex items-center gap-1 truncate font-bold text-[#1C1917]">
              <span class="w-2 h-2 rounded-full shrink-0" style="background:${colors[row.pi % colors.length]}"></span>
              #${idx + 1} ${row.p.icon} ${row.p.name}
            </span>
            <span class="font-extrabold text-[#194737] shrink-0">${formatINR(row.curNw, true)}</span>
          </div>
        `).join('');
      }
    } else {
      snap.rows.forEach(row => {
        const pidx = row.p.idx;
        const rank = snap.rankByIdx[pidx] || 0;
        const pct = Math.max(6, Math.min(100, (Math.max(0, row.curNw) / snap.topNw) * 100));

        const rowEl = card.querySelector(`[data-race-player="${pidx}"]`);
        if (rowEl) rowEl.style.transform = `translateY(${rank * ROW_H}px)`;
        const rankEl = card.querySelector(`[data-race-rank="${pidx}"]`);
        if (rankEl) rankEl.textContent = rank === 0 ? '👑 #1' : `#${rank + 1}`;
        const nwEl = card.querySelector(`[data-race-nw="${pidx}"]`);
        if (nwEl) nwEl.textContent = formatINR(row.curNw, true);
        const barEl = card.querySelector(`[data-race-bar="${pidx}"]`);
        if (barEl) {
          barEl.style.width = `${pct.toFixed(2)}%`;
          barEl.classList.toggle('is-leader', rank === 0);
        }
        const dEl = card.querySelector(`[data-race-delta="${pidx}"]`);
        if (dEl) {
          if (snap.displayIdx === 0) {
            dEl.style.display = 'none';
          } else {
            dEl.style.display = 'inline-block';
            dEl.textContent = `${row.periodDelta > 0 ? '+' : ''}${formatINR(row.periodDelta, true)}`;
            dEl.className = `race-delta ${row.periodDelta > 0 ? 'is-up' : row.periodDelta < 0 ? 'is-down' : 'is-flat'}`;
          }
        }
      });
    }
  },
  setRaceViewMode(mode) {
    this.raceViewMode = mode === 'bars' ? 'bars' : 'line';
    SoundFX.playCardFlick(); Haptics.tap();
    this.updateRaceDOM();
  },
  setRaceScope(scope) {
    this.stopRaceAnimation();
    this.raceScope = scope === 'turns' ? 'turns' : 'periods';
    const maxIdx = Math.max(0, this._getRaceSeries().points.length - 1);
    this.raceProgress = maxIdx;
    this.raceRoundIdx = maxIdx;
    this._raceLastRoundSound = maxIdx;
    SoundFX.playCardFlick(); Haptics.tap();
    this.updateRaceDOM();
  },
  setRaceSpeed(mult) {
    this.raceSpeed = [0.5, 1, 2].includes(mult) ? mult : 1;
    SoundFX.playCardFlick(); Haptics.tap();
    this.updateRaceDOM();
  },
  stepRaceRound(dir) {
    this.stopRaceAnimation();
    const maxIdx = Math.max(0, this._getRaceSeries().points.length - 1);
    const cur = Math.round(this.raceProgress);
    const next = Math.min(maxIdx, Math.max(0, cur + (dir > 0 ? 1 : -1)));
    this.raceProgress = next;
    this.raceRoundIdx = next;
    this._raceLastRoundSound = next;
    SoundFX.playCardFlick(); Haptics.tap();
    this.updateRaceDOM();
  },
  scrubRaceRound(val) {
    this.stopRaceAnimation();
    const maxIdx = Math.max(0, this._getRaceSeries().points.length - 1);
    const p = Math.min(maxIdx, Math.max(0, (Number(val) || 0) / 100));
    this.raceProgress = p;
    this.raceRoundIdx = Math.round(p);
    this._raceLastRoundSound = this.raceRoundIdx;
    this.updateRaceDOM();
  },
  stopRaceAnimation() {
    this.racePlaying = false;
    if (this.raceTimer) { clearInterval(this.raceTimer); this.raceTimer = null; }
    if (this.raceRaf) { cancelAnimationFrame(this.raceRaf); this.raceRaf = null; }
  },
  toggleRacePlayback() {
    if (this.racePlaying) {
      this.stopRaceAnimation();
      SoundFX.playCardFlick(); Haptics.tap();
      this.updateRaceDOM();
      return;
    }
    const series = this._getRaceSeries();
    const maxIdx = Math.max(0, series.points.length - 1);
    if (maxIdx <= 0) return;
    if (this.raceProgress >= maxIdx - 0.02) {
      this.raceProgress = 0;
      this.raceRoundIdx = 0;
      this._raceLastRoundSound = 0;
    }
    this.racePlaying = true;
    SoundFX.playCardFlick(); Haptics.tap();
    this.updateRaceDOM();

    let lastTs = performance.now();
    const BASE_MS_PER_STEP = series.isTurns ? 680 : 2100;
    const tick = (now) => {
      if (!this.racePlaying || this.screen !== 'endgame' || !engine.state) {
        this.stopRaceAnimation();
        return;
      }
      const dt = Math.min(64, Math.max(0, now - lastTs));
      lastTs = now;
      const mx = Math.max(0, this._getRaceSeries().points.length - 1);
      const step = (dt / BASE_MS_PER_STEP) * (this.raceSpeed || 1);
      this.raceProgress = Math.min(mx, this.raceProgress + step);
      const curFloor = Math.floor(this.raceProgress + 0.001);
      this.raceRoundIdx = Math.round(this.raceProgress);

      if (curFloor > this._raceLastRoundSound && curFloor < mx) {
        this._raceLastRoundSound = curFloor;
        SoundFX.playCardFlick();
      }

      if (this.raceProgress >= mx) {
        this.raceProgress = mx;
        this.raceRoundIdx = mx;
        this._raceLastRoundSound = mx;
        this.stopRaceAnimation();
        SoundFX.playBell(); Haptics.tap();
        this.updateRaceDOM();
        return;
      }
      this.updateRaceDOM();
      this.raceRaf = requestAnimationFrame(tick);
    };
    this.raceRaf = requestAnimationFrame(tick);
  },
  selectArchetype(archId) {
    const ar = BROKER_ARCHETYPE_MAP[archId];
    if (!ar) return;
    if (!StorageManager.isRankUnlocked(ar.rank)) {
      this.rankLockNotice = `🔒 ${ar.icon} ${ar.name} Persona unlocks at Broker Rank ${ar.rank}!`;
      Haptics.error();
      this.render();
      return;
    }
    this.rankLockNotice = '';
    this.setup.archetypeId = ar.id;
    StorageManager.saveSetupPrefs(this.setup);
    SoundFX.playChipClack(); Haptics.tap();
    this.render();
  },
  stepAscension(dir) {
    const maxAsc = StorageManager.loadProgression().maxAscensionCleared || 0;
    const cur = Number(this.setup.ascensionLevel) || 0;
    if (dir > 0 && cur >= maxAsc) {
      this.rankLockNotice = maxAsc >= 10
        ? '🔥 You are already at max Ascension A10!'
        : `🔒 Win a Pro+ match (≤₹10L start) on A${maxAsc} to unlock Ascension A${maxAsc + 1}!`;
      Haptics.error();
      this.render();
      return;
    }
    this.rankLockNotice = '';
    this.setup.ascensionLevel = Math.min(maxAsc, Math.max(0, cur + (dir > 0 ? 1 : -1)));
    StorageManager.saveSetupPrefs(this.setup);
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  toggleMulliganMode() {
    this.mulliganMode = !this.mulliganMode;
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  executeMulligan(cardUid) {
    const viewer = this.getViewer();
    if (!viewer) return;
    const res = engine.dispatch({ type: 'MULLIGAN_CARD', playerIdx: viewer.idx, cardUid });
    this.mulliganMode = false;
    if (res && res.ok) {
      this.callout = { text: res.msg, tone: 'brass' };
      SoundFX.playChipClack(); Haptics.trade();
      StorageManager.saveActive({ phase: 'trading' });
    }
    this.render();
  },
  async copyEndgameChronicle() {
    const chr = engine.buildEndgameChronicle();
    if (!chr || !chr.copyText) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(chr.copyText);
        this.chronicleCopyStatus = '✓ Copied';
      } else {
        this.chronicleCopyStatus = 'Ready';
      }
      SoundFX.playChipClack(); Haptics.tap();
    } catch (e) {
      this.chronicleCopyStatus = 'Copy failed';
    }
    this.render();
  },
  async shareSeededChallenge() {
    const s = engine.state;
    if (!s) return;
    SoundFX.playChipClack(); Haptics.tap();
    const hostName = s.players[0]?.name || 'Your Friend';
    const url = ChallengeLinkHelper.encode({ ...s.config, hostName });
    const hNw = engine.getPlayerNetWorth(s.players[0]);
    const text = `🔗 Beat my ${formatINR(hNw, true)} on Dalal Street! Same exact ${s.config.totalPeriods}-round deal & stocks (Seed ${s.config.seedStr}): ${url}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Dalal Street Seeded Challenge', text, url });
        this.challengeStatus = '✓ Challenge Link Shared!';
        this.render();
        return;
      } catch (e) {}
    }
    const copied = await ShareCardBuilder.copyToClipboard(text);
    this.challengeStatus = copied ? '✓ Challenge Link Copied — Paste in WhatsApp!' : 'Opening WhatsApp…';
    if (!copied) ShareCardBuilder.openWhatsApp(text);
    this.render();
  },
  dismissIncomingChallenge() {
    this.incomingChallenge = null;
    try { window.history.replaceState({}, '', window.location.pathname); } catch (e) {}
    this.render();
  },
  toggleWakeLock() {
    WakeLockManager.setEnabled(!WakeLockManager.enabled);
    StorageManager.saveSettings({ wakeLock: WakeLockManager.enabled });
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  splashDone: false,
  exitedSession: false,
  _splashRaf: null,
  _splashHoldTimer: null,
  _splashSafetyTimer: null,
  _splashVolRaf: null,
  _splashVfcId: null,
  _splashWmPlan: null,
  _getSplashWmPlan() {
    if (this._splashWmPlan) return this._splashWmPlan;
    const W = 52, H = 52, N = W * H;
    const b64 = 'AAAAAAAAAAAADwAAAAAAAfwAAAAAAB/AAAAAAAP8AAAAAAA/wAAAAAAD/AAAAAAAf+AAAAAAB/4AAAAAAP/wAAAAAA//gAAAAAH/+AAAAAA//8AAAAAH//4AAAAAf//wAAAAD///AAAAA////AAAAH///+AAAA////+AAAf////+AAB/////4AAf/////4AP//////8D///////8f///////5////////n///////+f///////5////////A///////wAf/////4AA/////+AAA/////wAAA////8AAAB////gAAAD///8AAAAH///AAAAAP//8AAAAAf//gAAAAA//8AAAAAB//gAAAAAD/8AAAAAAP/wAAAAAAf/AAAAAAB/4AAAAAAD/AAAAAAAP8AAAAAAA/gAAAAAAB+AAAAAAAH4AAAAAAAfgAAAAAAAAAAAA=';
    const bin = atob(b64);
    const mask = new Uint8Array(N);
    for (let i = 0; i < N; i++) {
      mask[i] = (bin.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1;
    }
    const known = new Uint8Array(N);
    const rem = new Uint8Array(N);
    let remCount = 0;
    for (let i = 0; i < N; i++) {
      if (mask[i]) { rem[i] = 1; remCount++; }
      else { known[i] = 1; }
    }
    // Precompute exact outside-in onion peel BFS order + Gauss-Seidel indices ONCE (zero allocation per frame!)
    const dyArr = [-1, 1, 0, 0, -1, -1, 1, 1];
    const dxArr = [0, 0, -1, 1, -1, 1, -1, 1];
    const wtArr = [1, 1, 1, 1, 0.7071, 0.7071, 0.7071, 0.7071];
    const peelPixels = [];
    const peelNbrStart = [];
    const peelNbrLen = [];
    const allNbrIdx = [];
    const allNbrWt = [];
    let guard = 0;
    while (remCount > 0 && guard++ < 40) {
      const batch = [];
      for (let y = 1; y < H - 1; y++) {
        const rowOff = y * W;
        for (let x = 1; x < W - 1; x++) {
          const idx = rowOff + x;
          if (!rem[idx]) continue;
          const nStart = allNbrIdx.length;
          let nLen = 0;
          for (let k = 0; k < 8; k++) {
            const nIdx = (y + dyArr[k]) * W + (x + dxArr[k]);
            if (known[nIdx]) {
              allNbrIdx.push(nIdx);
              allNbrWt.push(wtArr[k]);
              nLen++;
            }
          }
          if (nLen > 0) batch.push({ idx, nStart, nLen });
        }
      }
      if (batch.length === 0) break;
      for (let b = 0; b < batch.length; b++) {
        const it = batch[b];
        peelPixels.push(it.idx);
        peelNbrStart.push(it.nStart);
        peelNbrLen.push(it.nLen);
        known[it.idx] = 1;
        rem[it.idx] = 0;
        remCount--;
      }
    }
    this._splashWmPlan = {
      roiX: 1134, roiY: 574, W, H, N,
      peelPixels: new Int16Array(peelPixels),
      peelNbrStart: new Int32Array(peelNbrStart),
      peelNbrLen: new Uint8Array(peelNbrLen),
      nbrIdx: new Int16Array(allNbrIdx),
      nbrWt: new Float32Array(allNbrWt),
      rBuf: new Float32Array(N),
      gBuf: new Float32Array(N),
      bBuf: new Float32Array(N)
    };
    return this._splashWmPlan;
  },
  _inpaintWmROI(imgData) {
    const p = this._getSplashWmPlan();
    const d = imgData.data;
    const r = p.rBuf, g = p.gBuf, b = p.bBuf;
    const N = p.N, W = p.W;
    for (let i = 0; i < N; i++) {
      const o = i * 4;
      r[i] = d[o]; g[i] = d[o + 1]; b[i] = d[o + 2];
    }
    // Pass 1: Onion-peel weighted boundary propagation
    const pp = p.peelPixels, ps = p.peelNbrStart, pl = p.peelNbrLen;
    const ni = p.nbrIdx, nw = p.nbrWt;
    const count = pp.length;
    for (let j = 0; j < count; j++) {
      const dst = pp[j];
      const st = ps[j];
      const ln = pl[j];
      let sr = 0, sg = 0, sb = 0, sw = 0;
      for (let k = 0; k < ln; k++) {
        const src = ni[st + k];
        const wt = nw[st + k];
        sr += r[src] * wt; sg += g[src] * wt; sb += b[src] * wt; sw += wt;
      }
      if (sw > 0) {
        const inv = 1 / sw;
        r[dst] = sr * inv; g[dst] = sg * inv; b[dst] = sb * inv;
      }
    }
    // Pass 2: 18 Gauss-Seidel harmonic smoothing iterations (matches OpenCV Telea visually!)
    for (let it = 0; it < 18; it++) {
      for (let j = 0; j < count; j++) {
        const idx = pp[j];
        r[idx] = (r[idx - W] + r[idx + W] + r[idx - 1] + r[idx + 1]) * 0.25;
        g[idx] = (g[idx - W] + g[idx + W] + g[idx - 1] + g[idx + 1]) * 0.25;
        b[idx] = (b[idx - W] + b[idx + W] + b[idx - 1] + b[idx + 1]) * 0.25;
      }
    }
    for (let j = 0; j < count; j++) {
      const idx = pp[j];
      const o = idx * 4;
      d[o]     = r[idx] < 0 ? 0 : (r[idx] > 255 ? 255 : (r[idx] + 0.5) | 0);
      d[o + 1] = g[idx] < 0 ? 0 : (g[idx] > 255 ? 255 : (g[idx] + 0.5) | 0);
      d[o + 2] = b[idx] < 0 ? 0 : (b[idx] > 255 ? 255 : (b[idx] + 0.5) | 0);
    }
  },
  clearSplashTimers() {
    if (this._splashRaf) { cancelAnimationFrame(this._splashRaf); this._splashRaf = null; }
    if (this._splashHoldTimer) { clearTimeout(this._splashHoldTimer); this._splashHoldTimer = null; }
    if (this._splashSafetyTimer) { clearTimeout(this._splashSafetyTimer); this._splashSafetyTimer = null; }
    if (this._splashVolRaf) { cancelAnimationFrame(this._splashVolRaf); this._splashVolRaf = null; }
    if (this._splashVfcId) {
      const vid = document.getElementById('splash-video');
      if (vid && typeof vid.cancelVideoFrameCallback === 'function') {
        try { vid.cancelVideoFrameCallback(this._splashVfcId); } catch (e) {}
      }
      this._splashVfcId = null;
    }
  },
  startIntroFromTapGate(e) {
    if (e && e.stopPropagation) e.stopPropagation();
    const gate = document.getElementById('splash-tap-gate');
    if (gate) gate.classList.add('is-hidden');
    if (Haptics.enabled) {
      try { Haptics.tap(); } catch (err) {}
    }
    this.initSplashVideo(true);
  },
  dismissSplash(immediate = false) {
    if (this.splashDone) return;
    this.splashDone = true;
    this.clearSplashTimers();
    const el = document.getElementById('splash-screen');
    const vid = document.getElementById('splash-video');
    const gate = document.getElementById('splash-tap-gate');
    if (gate) gate.classList.add('is-hidden');
    if (!el) return;
    if (!immediate && Haptics.enabled) {
      try { Haptics.vibrate([30, 35, 55]); } catch (e) {}
    }
    if (immediate) {
      el.classList.add('is-instant', 'is-hidden');
      if (vid) { try { vid.pause(); vid.volume = 0.85; } catch (e) {} }
      return;
    }
    el.classList.add('is-hidden');
    const FADE_MS = 450;
    const startVol = (vid && typeof vid.volume === 'number' && !vid.muted) ? vid.volume : 0;
    const t0 = performance.now();
    const rampDown = (now) => {
      const p = Math.min(1, (now - t0) / FADE_MS);
      if (vid && startVol > 0 && !vid.muted && !vid.paused) {
        const factor = 0.5 * (1 + Math.cos(Math.PI * p));
        try { vid.volume = Math.max(0, startVol * factor); } catch (e) {}
      }
      if (p < 1) {
        this._splashVolRaf = requestAnimationFrame(rampDown);
      } else {
        this._splashVolRaf = null;
        if (vid) {
          try { vid.pause(); vid.volume = 0.85; } catch (e) {}
        }
        el.style.display = 'none';
      }
    };
    this._splashVolRaf = requestAnimationFrame(rampDown);
  },
  warmSplashCache() {
    try {
      if ('caches' in window && navigator.onLine) {
        caches.open('dalal-street-media-v1').then((c) => {
          c.match('./assets/splash.mp4', { ignoreSearch: true }).then((hit) => {
            if (!hit || hit.headers.get('content-length') === '3645413') {
              fetch('./assets/splash.mp4', { cache: 'no-cache' }).then((r) => {
                if (r && r.status === 200) c.put('./assets/splash.mp4', r);
              }).catch(() => {});
            }
          });
        }).catch(() => {});
      }
    } catch (e) {}
  },
  initSplashVideo(fromUserTap = false) {
    const el = document.getElementById('splash-screen');
    const vid = document.getElementById('splash-video');
    const cvs = document.getElementById('splash-canvas');
    const gate = document.getElementById('splash-tap-gate');
    if (!el) return;

    this.clearSplashTimers();

    let skipOnce = false;
    if (!fromUserTap) {
      try {
        sessionStorage.removeItem('ds_splash_shown_v1');
        if (sessionStorage.getItem('ds_skip_splash_once') === '1') {
          skipOnce = true;
          sessionStorage.removeItem('ds_skip_splash_once');
        }
      } catch (e) {}
    }

    if (!fromUserTap && skipOnce) {
      this.dismissSplash(true);
      return;
    }

    this.splashDone = false;
    this.exitedSession = false;
    el.style.display = 'flex';
    el.classList.remove('is-instant', 'is-hidden', 'has-video', 'has-canvas');

    this.warmSplashCache();

    // Sole cold-start flow: minimal Dalal Street icon + TAP TO ENTER button
    if (!fromUserTap) {
      if (gate) gate.classList.remove('is-hidden');
      return;
    }

    if (gate) gate.classList.add('is-hidden');

    if (!vid) {
      this._splashSafetyTimer = setTimeout(() => this.dismissSplash(false), 1100);
      return;
    }

    if (!vid.getAttribute('src')) {
      vid.setAttribute('src', './assets/splash.mp4');
      vid.load();
    }

    // Option A: Pure native 1.0x speed, live canvas watermark inpaint (zero black hole!),
    // 600ms cosine audio + zoom cross-fade starting at 4.90s before the 5.83s hard black cut.
    const FADE_AT_SEC = 5.30;
    let fading = false;
    let canvasFailed = false;
    let ctx = null;
    if (cvs) {
      try {
        ctx = cvs.getContext('2d', { willReadFrequently: true });
        this._getSplashWmPlan();
      } catch (e) {
        canvasFailed = true;
      }
    }

    const paintCleanFrame = () => {
      if (!ctx || canvasFailed || vid.readyState < 2) return false;
      try {
        ctx.drawImage(vid, 0, 0, 1280, 720);
        const plan = this._getSplashWmPlan();
        const roi = ctx.getImageData(plan.roiX, plan.roiY, plan.W, plan.H);
        this._inpaintWmROI(roi);
        ctx.putImageData(roi, plan.roiX, plan.roiY);
        el.classList.add('has-canvas');
        el.classList.add('has-video');
        return true;
      } catch (err) {
        canvasFailed = true;
        el.classList.remove('has-canvas');
        el.classList.add('has-video');
        return false;
      }
    };

    const finishSmooth = () => {
      if (fading) return;
      fading = true;
      this.dismissSplash(false);
    };

    const checkTime = () => {
      const t = vid.currentTime || 0;
      if (t >= FADE_AT_SEC) {
        finishSmooth();
        return true;
      }
      return false;
    };

    const useVfc = typeof vid.requestVideoFrameCallback === 'function';
    const onVideoFrame = () => {
      if (this.splashDone && !this._splashVolRaf) return;
      paintCleanFrame();
      if (!fading && checkTime()) {
        // Keep painting cleanly while volume + CSS zoom fade runs!
        if (this._splashVolRaf && useVfc) {
          this._splashVfcId = vid.requestVideoFrameCallback(onVideoFrame);
        }
        return;
      }
      if (useVfc) {
        this._splashVfcId = vid.requestVideoFrameCallback(onVideoFrame);
      }
    };

    const syncRafFallback = () => {
      if (this.splashDone && !this._splashVolRaf) return;
      paintCleanFrame();
      checkTime();
      this._splashRaf = requestAnimationFrame(syncRafFallback);
    };

    vid.onloadeddata = () => {
      if (!paintCleanFrame() && canvasFailed) el.classList.add('has-video');
    };
    vid.onplaying = () => {
      paintCleanFrame();
      if (useVfc) {
        if (!this._splashVfcId) this._splashVfcId = vid.requestVideoFrameCallback(onVideoFrame);
      } else {
        if (!this._splashRaf) syncRafFallback();
      }
    };
    vid.ontimeupdate = () => {
      if (canvasFailed) el.classList.add('has-video');
      checkTime();
    };
    vid.onended = finishSmooth;
    vid.onerror = () => {
      setTimeout(finishSmooth, 1200);
    };

    this._splashSafetyTimer = setTimeout(finishSmooth, 12000);
    if (vid.readyState >= 2) paintCleanFrame();

    const tryPlay = async () => {
      try {
        if (vid.readyState >= 1 && (vid.ended || vid.currentTime > 0.05)) {
          vid.currentTime = 0;
        }
      } catch (e) {}

      try {
        vid.playbackRate = 1.0;
        vid.defaultPlaybackRate = 1.0;
        vid.muted = false;
        vid.defaultMuted = false;
        vid.removeAttribute('muted');
        vid.volume = 0.85;
        await vid.play();
        paintCleanFrame();
        if (useVfc && !this._splashVfcId) {
          this._splashVfcId = vid.requestVideoFrameCallback(onVideoFrame);
        } else if (!useVfc && !this._splashRaf) {
          syncRafFallback();
        }
      } catch (e) {
        try {
          vid.muted = true;
          vid.defaultMuted = true;
          vid.setAttribute('muted', '');
          await vid.play();
          paintCleanFrame();
          if (useVfc && !this._splashVfcId) {
            this._splashVfcId = vid.requestVideoFrameCallback(onVideoFrame);
          } else if (!useVfc && !this._splashRaf) {
            syncRafFallback();
          }
        } catch (e2) {
          setTimeout(finishSmooth, 1500);
        }
      }
    };
    tryPlay();
  },
  replayIntroSplash() {
    this.settingsOpen = false;
    this.render();
    this.initSplashVideo(true);
  },
  exitApp() {
    if (this.screen === 'play' && engine.state) {
      try { StorageManager.saveActive(); } catch (e) {}
    }
    Playback.cancelAll();
    this.stopRaceAnimation();
    this.clearSplashTimers();
    WakeLockManager.release();
    const vid = document.getElementById('splash-video');
    if (vid) { try { vid.pause(); vid.volume = 0.85; } catch (e) {} }
    try { sessionStorage.clear(); } catch (e) {}
    this.splashDone = false;
    this.exitedSession = true;
    this.recapOpen = false;
    this.settingsOpen = false;
    this.matchMenuOpen = false;
    this.housePresetsModalOpen = false;
    this.screen = 'setup';
    this.setupTab = 'floor';
    SoundFX.playCardFlick(); Haptics.tap();
    const hasSave = !!StorageManager.loadActive();
    const resumeBtn = document.getElementById('exit-resume-btn');
    if (resumeBtn) {
      resumeBtn.hidden = !hasSave;
      resumeBtn.style.display = hasSave ? 'block' : 'none';
    }
    const exitEl = document.getElementById('exit-screen');
    if (exitEl) {
      exitEl.hidden = false;
      exitEl.style.display = 'flex';
      exitEl.classList.remove('is-hidden');
      exitEl.setAttribute('aria-hidden', 'false');
    }
    this.render();
  },
  resumeFromExit() {
    const exitEl = document.getElementById('exit-screen');
    if (exitEl) {
      exitEl.classList.add('is-hidden');
      exitEl.setAttribute('aria-hidden', 'true');
      exitEl.hidden = true;
      exitEl.style.display = 'none';
    }
    this.exitedSession = false;
    const saved = StorageManager.loadActive();
    if (saved) {
      this.loadEnvelopeIntoRecap(saved);
    } else {
      this.screen = 'setup';
      this.render();
    }
  },
  tryCloseWindow() {
    try { window.close(); } catch (e) {}
  },
  freshRelaunch() {
    const exitEl = document.getElementById('exit-screen');
    if (exitEl) {
      exitEl.classList.add('is-hidden');
      exitEl.setAttribute('aria-hidden', 'true');
      exitEl.hidden = true;
      exitEl.style.display = 'none';
    }
    try { sessionStorage.clear(); } catch (e) {}
    this.exitedSession = false;
    this.recapOpen = false;
    this.screen = 'setup';
    this.setupTab = 'floor';
    this.render();
    this.initSplashVideo(true);
  },
  async shareLobbyChallenge() {
    const s = this.setup;
    if (s.selectedCompanies.length !== 6 && s.selectedCompanies.length !== 8) return;
    SoundFX.playChipClack(); Haptics.tap();
    if (DYNAMIC_PRESETS.includes(s.preset)) {
      s.selectedCompanies = generatePresetCompanies(s.preset);
    }
    const seedStr = generateMatchSeedStr();
    const maxSlots = StorageManager.getMaxWildSlots();
    const cfg = {
      seedStr,
      mode: 'ai',
      playerCount: s.playerCount,
      difficulty: s.difficulty,
      totalPeriods: s.totalPeriods,
      turnsPerRound: s.turnsPerRound || 3,
      startingCash: s.startingCash,
      poolMode: s.poolMode,
      activeCompanyIds: [...s.selectedCompanies],
      wildPackEnabled: s.wildPackEnabled,
      enabledWilds: [...s.enabledWilds].slice(0, maxSlots),
      goldEnabled: !!s.goldEnabled,
      niftyEnabled: !!s.niftyEnabled,
      sectorSynergyEnabled: s.sectorSynergyEnabled !== false,
      chairmanPowerEnabled: s.chairmanPowerEnabled !== false,
      macroEnabled: !!s.macroEnabled,
      marginEnabled: !!s.marginEnabled,
      flashNewsEnabled: !!s.flashNewsEnabled,
      blindClosingBell: !!s.blindClosingBell,
      volatilityMult: s.volatilityMult || 1.0,
      hostName: s.names[0] || 'Your Friend'
    };
    const url = ChallengeLinkHelper.encode(cfg);
    const text = `🔗 Dalal Street Seeded Challenge! Play my exact ${cfg.totalPeriods}-round deal & stocks (Seed ${seedStr}) offline and compare scorecards: ${url}`;
    if (navigator.share) {
      try { await navigator.share({ title: 'Dalal Street Seeded Challenge', text, url }); } catch (e) {}
    } else {
      const copied = await ShareCardBuilder.copyToClipboard(text);
      this.inviteStatus = copied ? `✓ Challenge Seed ${seedStr} copied — launching same deal!` : `Seed ${seedStr} ready!`;
      if (!copied) ShareCardBuilder.openWhatsApp(text);
    }
    this.startNewGame({
      ...cfg,
      names: [...s.names],
      avatars: [...s.avatars],
      seats: Array.from({ length: cfg.playerCount }, (_, i) => ({
        isAI: i > 0,
        name: i === 0 ? (s.names[0] || 'You') : '',
        avatar: s.avatars[i] || HUMAN_AVATARS[i % HUMAN_AVATARS.length],
        aiDifficulty: cfg.difficulty
      }))
    });
  },
  handleGlobalKeydown(e) {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    const tapGate = document.getElementById('splash-tap-gate');
    if (tapGate && !tapGate.classList.contains('is-hidden')) {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        this.startIntroFromTapGate(e);
      }
      return;
    }

    if (e.key === 'Escape') {
      const wasMenuPaused = this.matchMenuOpen || this.forfeitStage === 'confirm';
      let closed = false;
      const flags = ['tradeModal', 'misclickModal', 'trumpModal', 'optionModal', 'intelModal', 'peekPlayerIdx'];
      flags.forEach(f => { if (this[f] !== null && this[f] !== undefined) { this[f] = null; closed = true; } });
      if (this.forfeitStage === 'confirm') { this.forfeitStage = null; closed = true; }
      const bools = ['shareSheetOpen', 'analyticsOpen', 'howToPlayOpen', 'matchMenuOpen', 'hofOpen', 'marginModalOpen', 'settingsOpen', 'bountiesOpen', 'scratchpadOpen', 'wildDeckModalOpen', 'housePresetsModalOpen', 'houseCupOpen', 'campaignOpen', 'setupGuideOpen', 'iosInstallOpen', 'floorIntelOpen', 'personaModalOpen', 'rulesModalOpen'];
      bools.forEach(b => { if (this[b]) { this[b] = false; closed = true; } });
      if (this.comparePlayerIdx !== null) { this.comparePlayerIdx = null; closed = true; }
      if (this.avatarPickerSeat !== null) { this.avatarPickerSeat = null; closed = true; }
      if (wasMenuPaused && !this.matchMenuOpen && !this.forfeitStage) {
        Playback.paused = this.matchMenuWasPaused;
      }
      if (closed) { e.preventDefault(); this.render(); }
      return;
    }

    if (this.screen !== 'play' || !engine.state) return;
    const s = engine.state;
    const key = e.key.toLowerCase();

    if (key === ' ') {
      if (this.phase === 'showdown' || Playback.waitingForStep) {
        e.preventDefault();
        Playback.triggerNext();
      } else if (this.phase === 'trading' && !this.tradeModal && !this.trumpModal) {
        const viewer = this.getViewer();
        const active = engine.getActivePlayer();
        if (viewer && active && !active.isAI && active.idx === viewer.idx) {
          e.preventDefault();
          this.dispatchHumanAction({ type: 'PASS', playerIdx: viewer.idx });
        }
      }
      return;
    }
    if (key === 'p') { e.preventDefault(); Playback.togglePause(); return; }
    if (key === 's' && this.phase === 'trading') { e.preventDefault(); this.shareSheetOpen ? this.closeShareSheet() : this.openShareSheet(); return; }
    if (key === 'a' && this.phase === 'trading') { e.preventDefault(); this.analyticsOpen ? this.closeAnalytics() : this.openAnalytics(); return; }
    if (key === 'g' && this.phase === 'trading' && s.config.goldEnabled && s.companies.GOLD) { e.preventDefault(); this.openTradeModal('GOLD'); return; }
    if (key === 'n' && this.phase === 'trading' && s.config.niftyEnabled && s.companies.NIFTY) { e.preventDefault(); this.openTradeModal('NIFTY'); return; }
    if (/^[1-8]$/.test(key) && this.phase === 'trading') {
      const idx = Number(key) - 1;
      const cid = s.activeCompanyIds[idx];
      if (cid) { e.preventDefault(); this.openTradeModal(cid); }
    }
  },
  acceptIncomingChallenge() {
    const ch = this.incomingChallenge;
    if (!ch) return;
    this.incomingChallenge = null;
    try { window.history.replaceState({}, '', window.location.pathname); } catch (e) {}
    const cfg = {
      ...ch,
      names: [...this.setup.names],
      avatars: [...this.setup.avatars],
      seats: Array.from({ length: ch.playerCount }, (_, i) => ({
        isAI: i > 0,
        name: i === 0 ? (this.setup.names[0] || 'You') : '',
        avatar: this.setup.avatars[i] || HUMAN_AVATARS[i % HUMAN_AVATARS.length],
        aiDifficulty: ch.difficulty
      }))
    };
    this.startNewGame(cfg);
  },
  startCampaignStage(stageId) {
    const st = CAMPAIGN_STAGES.find(c => c.id === stageId);
    if (!st) return;
    this.campaignOpen = false;
    const cfg = {
      ...st.config,
      campaignStageId: st.id,
      scenarioId: 'classic',
      coachEnabled: false,
      names: [...this.setup.names],
      avatars: [...this.setup.avatars],
      seats: Array.from({ length: st.config.playerCount }, (_, i) => ({
        isAI: i > 0,
        name: i === 0 ? (this.setup.names[0] || 'You') : '',
        avatar: this.setup.avatars[i] || HUMAN_AVATARS[i % HUMAN_AVATARS.length],
        aiDifficulty: st.config.difficulty
      }))
    };
    this.startNewGame(cfg);
  },
  setDockTab(t) { this.dockTab = t; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  openShareSheet() { this.shareSheetOpen = true; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeShareSheet() { this.shareSheetOpen = false; this.render(); },
  openAnalytics() { this.analyticsOpen = true; if (!this.analyticsStockId && engine.state) this.analyticsStockId = engine.state.activeCompanyIds[0]; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeAnalytics() { this.analyticsOpen = false; this.render(); },
  setAnalyticsTab(t) { this.analyticsTab = t; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  setAnalyticsStock(cid) { this.analyticsStockId = cid; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  toggleAnalyticsLeader() { this.analyticsShowLeader = !this.analyticsShowLeader; this.render(); },
  openHowToPlay(tab = 'rules') { this.rulesTab = tab; this.howToPlayOpen = true; this.openedRulesFromMenu = false; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeHowToPlay() {
    this.howToPlayOpen = false;
    if (this.screen === 'play' && this.openedRulesFromMenu) {
      this.openedRulesFromMenu = false;
      Playback.paused = this.matchMenuWasPaused;
    }
    this.render();
  },
  openPeekModal(idx) { this.peekPlayerIdx = idx; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closePeekModal() { this.peekPlayerIdx = null; this.render(); },
  unlockPrivacy() {
    const active = engine.getActivePlayer();
    if (active) active.lastSeenTapeSeq = engine.state.tapeSeq || 0;
    this.phase = 'trading';
    this.callout = { text: `${active.icon} ${active.name}’s turn (Turn ${engine.state.turn}/${engine.getTurnsPerRound()}) — Tap any wedge${engine.state.config.goldEnabled ? ' or Gold' : ''}, play a card, or Pass.`, tone: 'brass' };
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  resetToSetup() { Playback.cancelAll(); this.screen = 'setup'; this.render(); },

  // --- M1: Precision Trade Slip + M3 Misclick Guard ---
  openTradeModal(companyId) {
    const comp = engine.state.companies[companyId];
    const viewer = this.getViewer();
    let maxBuy = (!isSpecialAsset(comp) && comp.asmLocked) ? 0 : Math.min(comp.availableShares, Math.floor(viewer.cash / comp.price / LOT_SIZE) * LOT_SIZE);
    while (maxBuy > 0 && (maxBuy * comp.price + engine.getTradeFee(maxBuy * comp.price)) > viewer.cash) maxBuy -= LOT_SIZE;
    this.tradeModal = { companyId, mode: 'buy', qty: Math.min(10000, maxBuy), stepDir: 1 };
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  closeTradeModal() { this.tradeModal = null; this.misclickModal = null; this.render(); },
  setTradeMode(mode) {
    this.tradeModal.mode = mode;
    this.tradeModal.stepDir = 1;
    const viewer = this.getViewer();
    const comp = engine.state.companies[this.tradeModal.companyId];
    this.tradeModal.qty = mode === 'sell'
      ? viewer.positions[comp.id].shares
      : Math.min(10000, Math.min(comp.availableShares, Math.floor(viewer.cash / comp.price / LOT_SIZE) * LOT_SIZE));
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  setTradeStepDir(dir) {
    if (!this.tradeModal) return;
    this.tradeModal.stepDir = dir;
    SoundFX.playCardFlick(); Haptics.tap();
    this.updateTradeSlipDOM(false);
  },
  nudgeTradeQty(amount) {
    if (!this.tradeModal) return;
    const { maxQty } = this.getTradeBounds();
    const dir = this.tradeModal.stepDir || 1;
    const raw = (this.tradeModal.qty || 0) + dir * amount;
    this.tradeModal.qty = Math.min(maxQty, Math.max(0, Math.floor(raw / LOT_SIZE) * LOT_SIZE));
    SoundFX.playCardFlick(); Haptics.tap();
    this.updateTradeSlipDOM(true);
  },
  setTradeQtyDirect(qty) {
    if (!this.tradeModal) return;
    const { maxQty } = this.getTradeBounds();
    this.tradeModal.qty = Math.min(maxQty, Math.max(0, Math.floor((Number(qty) || 0) / LOT_SIZE) * LOT_SIZE));
    SoundFX.playCardFlick(); Haptics.tap();
    this.updateTradeSlipDOM(true);
  },
  setTradePct(pct) {
    if (!this.tradeModal) return;
    const { maxQty } = this.getTradeBounds();
    const qty = pct >= 1 ? maxQty : Math.floor((maxQty * pct) / LOT_SIZE) * LOT_SIZE;
    this.tradeModal.qty = Math.min(maxQty, Math.max(0, qty));
    SoundFX.playCardFlick(); Haptics.tap();
    this.updateTradeSlipDOM(true);
  },
  onTradeQtyInput(rawVal) {
    if (!this.tradeModal) return;
    const { maxQty } = this.getTradeBounds();
    const parsed = parseInt(String(rawVal).replace(/[^0-9]/g, ''), 10);
    this.tradeModal.qty = Number.isFinite(parsed) ? Math.min(maxQty, Math.max(0, parsed)) : 0;
    this.updateTradeSlipDOM(false);
  },
  onTradeQtyBlur() {
    if (!this.tradeModal) return;
    const { maxQty } = this.getTradeBounds();
    this.tradeModal.qty = Math.min(maxQty, Math.max(0, Math.floor((this.tradeModal.qty || 0) / LOT_SIZE) * LOT_SIZE));
    this.updateTradeSlipDOM(true);
  },
  confirmTrade() {
    if (!this.tradeModal) return;
    const { comp, viewer, maxQty } = this.getTradeBounds();
    const qty = Math.min(maxQty, Math.max(0, Math.floor((this.tradeModal.qty || 0) / LOT_SIZE) * LOT_SIZE));
    if (qty <= 0) return;

    // Misclick Protection: Confirm when buying with >60% of current liquid cash
    if (this.tradeModal.mode === 'buy' && viewer.cash > 0) {
      const cost = qty * comp.price;
      const ratio = cost / viewer.cash;
      if (ratio > 0.6) {
        this.misclickModal = {
          companyId: comp.id,
          qty,
          cost,
          pct: Math.round(ratio * 100),
          cashAfter: viewer.cash - cost
        };
        SoundFX.playChipClack();
        Haptics.tap();
        this.render();
        return;
      }
    }

    this.dispatchHumanAction({
      type: this.tradeModal.mode === 'buy' ? 'BUY' : 'SELL',
      playerIdx: viewer.idx,
      companyId: comp.id,
      qty
    });
  },
  cancelBigTrade() {
    this.misclickModal = null;
    Haptics.tap();
    this.render();
  },
  executeConfirmedBigTrade() {
    if (!this.misclickModal) return;
    const mm = this.misclickModal;
    const viewer = this.getViewer();
    this.misclickModal = null;
    this.dispatchHumanAction({ type: 'BUY', playerIdx: viewer.idx, companyId: mm.companyId, qty: mm.qty });
  },

  // --- M2: Auto-Save, Recap, Match Menu & Forfeit ---
  loadEnvelopeIntoRecap(envelope) {
    Playback.cancelAll();
    Playback.paused = false;
    AchievementEngine.resetSession();
    engine.hydrate(envelope.engineState);
    this.speed = envelope.speed || 1;
    this.callout = envelope.callout || { text: 'Welcome back to Dalal Street.', tone: 'brass' };
    this.gazette = envelope.gazette || null;
    this.analyticsStockId = engine.state.activeCompanyIds[0];
    this.tradeModal = null;
    this.misclickModal = null;
    this.trumpModal = null;
    this.optionModal = null;
    this.intelModal = null;
    this.marginModalOpen = false;
    this.matchMenuOpen = false;
    this.forfeitStage = null;
    this.revealRivalHands = false;
    this.undoSnapshot = null;
    this._turnActionDone = false;
    this.pendingResumePhase = envelope.phase || 'trading';
    this.recapSavedAt = envelope.savedAt || Date.now();
    this.screen = 'play';
    this.phase = this.pendingResumePhase === 'gazette' ? 'gazette' : 'trading';
    this.recapOpen = true;
    this.render();
  },
  openSavedMatchRecap() {
    const saved = StorageManager.loadActive();
    if (!saved) return;
    SoundFX.playCardFlick(); Haptics.tap();
    this.loadEnvelopeIntoRecap(saved);
  },
  confirmResumeFromRecap() {
    const targetPhase = this.pendingResumePhase || 'trading';
    this.recapOpen = false;
    this.pendingResumePhase = null;
    SoundFX.playBell(); Haptics.trade();
    if (targetPhase === 'showdown') this.startShowdown();
    else if (targetPhase === 'gazette' && this.gazette) { this.phase = 'gazette'; this.render(); }
    else if (engine.state?.pendingAuction && !engine.state.pendingAuction.resolved) { this._initAuctionDraft(); this.render(); }
    else this.runTurnLoop();
  },
  returnToLobbyFromRecap() { Playback.cancelAll(); this.recapOpen = false; this.screen = 'setup'; SoundFX.playCardFlick(); this.render(); },
  requestDiscardSave() { this.discardSaveConfirm = true; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  cancelDiscardSave() { this.discardSaveConfirm = false; this.render(); },
  confirmDiscardSave() { StorageManager.clearActive(); this.discardSaveConfirm = false; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },

  openMatchMenu() {
    this.matchMenuWasPaused = Playback.paused;
    Playback.paused = true;
    this.matchMenuOpen = true;
    this.matchMenuConfirmRestart = false;
    this.matchMenuStatus = '';
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  closeMatchMenu() {
    this.matchMenuOpen = false;
    this.matchMenuConfirmRestart = false;
    this.matchMenuStatus = '';
    Playback.paused = this.matchMenuWasPaused;
    this.render();
  },
  saveAndReturnToLobby() {
    if (this.phase !== 'showdown') StorageManager.saveActive();
    Playback.cancelAll();
    this.matchMenuOpen = false;
    this.screen = 'setup';
    SoundFX.playCardFlick(); Haptics.tap();
    this.render();
  },
  requestRestartSameSetup() { this.matchMenuConfirmRestart = true; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  cancelRestartSameSetup() { this.matchMenuConfirmRestart = false; this.render(); },
  confirmRestartSameSetup() {
    const cfg = JSON.parse(JSON.stringify(engine.state.config));
    this.startNewGame(cfg);
  },
  openRulesFromMenu() { this.matchMenuOpen = false; this.openedRulesFromMenu = true; this.howToPlayOpen = true; this.render(); },
  openHallOfFameFromMenu() { this.matchMenuOpen = false; this.hofOpen = true; this.render(); },
  exportSaveBackup() {
    const fname = StorageManager.exportActiveJSON();
    this.matchMenuStatus = fname ? `Saved backup file: ${fname}` : 'Could not export backup.';
    SoundFX.playChipClack(); Haptics.tap();
    this.render();
  },
  triggerImportJSON() {
    const inp = document.getElementById('save-import-input');
    if (inp) { inp.value = ''; inp.click(); }
  },
  handleImportFile(ev) {
    const file = ev.target?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (StorageManager.isFullProfileBackup(parsed)) {
          const ok = StorageManager.importFullProfile(parsed);
          if (ok) {
            const st = StorageManager.loadSettings();
            ThemeManager.apply(st.theme);
            SoundFX.enabled = st.sound !== false;
            Haptics.enabled = st.haptics !== false;
            if (Array.isArray(st.playerNames) && st.playerNames.length >= 8) this.setup.names = [...st.playerNames];
            if (Array.isArray(st.playerAvatars) && st.playerAvatars.length >= 8) this.setup.avatars = [...st.playerAvatars];
            const msg = '✓ Full Career Profile restored (Hall of Fame, Records, Badges & Presets)!';
            this.importNotice = msg;
            this.matchMenuStatus = msg;
            this.profileNotice = msg;
            SoundFX.playAchievement(); Haptics.achievement();
            this.render();
            return;
          }
        }
        const env = StorageManager.normalizeImport(parsed);
        if (!env) {
          this.importNotice = 'Invalid JSON — pick a Dalal Street Match Save or Full Profile Backup.';
          this.matchMenuStatus = this.importNotice;
          this.profileNotice = this.importNotice;
          Haptics.error();
          this.render();
          return;
        }
        localStorage.setItem(StorageManager.SAVE_KEY, JSON.stringify(env));
        this.importNotice = '';
        SoundFX.playBell(); Haptics.trade();
        this.loadEnvelopeIntoRecap(env);
      } catch (e) {
        this.importNotice = 'Could not parse JSON save file.';
        this.matchMenuStatus = this.importNotice;
        Haptics.error();
        this.render();
      }
    };
    reader.readAsText(file);
  },

  openForfeitConfirm() { this.matchMenuOpen = false; this.forfeitStage = 'confirm'; this.revealRivalHands = false; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  cancelForfeit() { this.forfeitStage = null; Playback.paused = this.matchMenuWasPaused; this.render(); },
  confirmForfeitMatch() {
    Playback.cancelAll();
    const s = engine.state;
    const viewer = this.getViewer();
    const ranked = [...s.players].sort((a, b) => engine.getPlayerNetWorth(b) - engine.getPlayerNetWorth(a));
    const vRank = ranked.findIndex(p => p.idx === viewer.idx) + 1;
    const beatingRivals = ranked.slice(0, vRank - 1).filter(p => p.isAI).map(p => p.name);

    const isSolo = s.config.mode === 'ai';
    if (isSolo) {
      StorageManager.recordMatchOutcome({
        outcome: 'forfeit',
        netWorth: engine.getPlayerNetWorth(viewer),
        stockPnLMap: engine.getPlayerStockPnLMap(viewer),
        beatingRivals,
        isSolo: true
      });
    }
    StorageManager.clearActive();
    this.forfeitStage = 'postmortem';
    this.revealRivalHands = false;
    SoundFX.playGavel(); Haptics.error();
    this.render();
  },
  toggleRevealRivalHands() { this.revealRivalHands = !this.revealRivalHands; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  rematchAfterForfeit() { const cfg = JSON.parse(JSON.stringify(engine.state.config)); this.forfeitStage = null; this.revealRivalHands = false; this.startNewGame(cfg); },
  exitAfterForfeit() { this.forfeitStage = null; this.revealRivalHands = false; this.screen = 'setup'; SoundFX.playCardFlick(); this.render(); },

  // --- M3: Hall of Fame & Gazette Share Handlers ---
  openHallOfFame() { this.hofOpen = true; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeHallOfFame() {
    this.hofOpen = false;
    if (this.screen === 'play') Playback.paused = this.matchMenuWasPaused;
    this.render();
  },
  setHofTab(tab) { this.hofTab = tab; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  setHofBadgeCat(cat) { this.hofBadgeCat = cat; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  setHofFilter(key, val) { this.hofFilters[key] = val; Haptics.tap(); this.render(); },
  async copyGazetteScorecard() {
    const txt = ShareCardBuilder.buildText(engine.state);
    const ok = await ShareCardBuilder.copyToClipboard(txt);
    this.copyStatus = ok ? '✓ Copied!' : 'Copy Failed';
    SoundFX.playChipClack(); Haptics.tap();
    this.render();
    setTimeout(() => { this.copyStatus = ''; if (this.screen === 'endgame') this.render(); }, 2200);
  },
  escapeAttr(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/\x22/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  },
  setPlayerName(idx, val) {
    this.setup.names[idx] = val;
    StorageManager.saveSettings({ playerNames: [...this.setup.names] });
  },
  async shareGazetteImage() {
    this.shareStatus = '⏳ Rendering Scorecard…';
    SoundFX.playChipClack(); Haptics.tap();
    this.render();
    const res = await ShareCardBuilder.shareImage(engine.state);
    if (res === 'shared') this.shareStatus = '✓ Shared Scorecard!';
    else if (res === 'downloaded') this.shareStatus = '✓ PNG Saved — Attach in WhatsApp!';
    else if (res === 'cancelled') this.shareStatus = '';
    else this.shareStatus = 'Could not create image';
    if (this.screen === 'endgame') this.render();
    if (this.shareStatus) {
      setTimeout(() => { this.shareStatus = ''; if (this.screen === 'endgame') this.render(); }, 3000);
    }
  },
  async downloadGazetteImage() {
    SoundFX.playChipClack(); Haptics.tap();
    const ok = await ShareCardBuilder.downloadImage(engine.state);
    this.shareStatus = ok ? '✓ Saved dalal-street-gazette.png' : 'Save failed';
    if (this.screen === 'endgame') this.render();
    setTimeout(() => { this.shareStatus = ''; if (this.screen === 'endgame') this.render(); }, 2500);
  },
  shareGazetteWhatsApp() {
    const txt = ShareCardBuilder.buildText(engine.state);
    SoundFX.playChipClack(); Haptics.tap();
    ShareCardBuilder.openWhatsApp(txt);
  },

  // --- M4: PWA Install Handlers ---
  async handleInstallApp() {
    SoundFX.playCardFlick(); Haptics.tap();
    const res = await PWAManager.triggerInstall();
    if (res === 'ios' || res === 'manual') {
      this.matchMenuOpen = false;
      this.iosInstallOpen = true;
      this.render();
    }
  },
  dismissInstallBanner() { this.installBannerDismissed = true; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeIOSInstall() { this.iosInstallOpen = false; this.render(); },

  // --- Trump & Option Modal Handlers ---
  openTrumpModal(cardUid) { this.trumpModal = { cardUid, qty: 10000, mode: 'buy', sourceId: null }; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  setTrumpField(k, v) { if (this.trumpModal) { this.trumpModal[k] = v; SoundFX.playCardFlick(); Haptics.tap(); this.render(); } },
  closeTrumpModal() { this.trumpModal = null; this.render(); },
  setTrumpQty(q) { this.trumpModal.qty = q; Haptics.tap(); this.render(); },
  openOptionModal(optionId) { this.optionModal = { optionId }; SoundFX.playCardFlick(); Haptics.tap(); this.render(); },
  closeOptionModal() { this.optionModal = null; this.render(); }
};

// Wire silent auto-save to every dispatched engine action
engine.onStateChange = function() {
  if (UI.screen === 'play' && UI.phase !== 'showdown') {
    StorageManager.saveActive();
  }
};

window.addEventListener('DOMContentLoaded', () => {
  const settings = StorageManager.loadSettings();
  // Native-App Touch Lock: block browser long-press context menu / text-search outside text inputs
  document.addEventListener('contextmenu', (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
      e.preventDefault();
    }
  });

  ThemeManager.apply(settings.theme);
  SoundFX.setPack(settings.soundPack || (settings.sound === false ? 'off' : 'classic'));
  QuipEngine.pack = settings.quipPack || 'classic';
  WakeLockManager.setEnabled(settings.wakeLock !== false);
  WakeLockManager.initVisibilityHook();
  document.addEventListener('keydown', (e) => UI.handleGlobalKeydown(e));
  Haptics.enabled = settings.haptics !== false;
  UI.textSize = settings.textSize || 'md';
  UI.reducedMotion = !!settings.reducedMotion;
  UI.experienceMode = settings.experienceMode === 'simple' ? 'simple' : 'complex';

  // Keep orientation lock state synced & nudge viewport height cleanly on phone tilt
  document.addEventListener('fullscreenchange', () => UI._syncOrientationState());
  const onOrientChange = () => {
    UI._syncOrientationState();
    setTimeout(() => {
      const tag = (document.activeElement && document.activeElement.tagName) ? document.activeElement.tagName.toUpperCase() : '';
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT' && !UI.exitedSession) {
        UI.render();
      }
    }, 160);
  };
  if (screen.orientation && screen.orientation.addEventListener) {
    screen.orientation.addEventListener('change', onOrientChange);
  }
  window.addEventListener('orientationchange', onOrientChange);
  UI.wedgeMarkers = settings.wedgeMarkers !== false;
  document.documentElement.setAttribute('data-text-size', UI.textSize);
  document.documentElement.setAttribute('data-motion', UI.reducedMotion ? 'reduced' : 'full');
  const savedSetup = StorageManager.loadSetupPrefs();
  if (savedSetup && typeof savedSetup === 'object') {
    UI.setup = {
      ...UI.setup,
      ...savedSetup,
      names: UI.setup.names,
      avatars: UI.setup.avatars
    };
    if (!Array.isArray(UI.setup.selectedCompanies) || (UI.setup.selectedCompanies.length !== 6 && UI.setup.selectedCompanies.length !== 8)) {
      UI.setup.selectedCompanies = [...COMPANY_PRESETS.balanced8];
    }
    UI.setup.enabledWilds = sanitizeWildIds(UI.setup.enabledWilds, StorageManager.getMaxWildSlots());
  }
  if (Array.isArray(settings.playerNames) && settings.playerNames.length >= 8) {
    UI.setup.names = [...settings.playerNames];
  }
  if (Array.isArray(settings.playerAvatars) && settings.playerAvatars.length >= 8) {
    UI.setup.avatars = [...settings.playerAvatars];
  }
  PWAManager.init();

  const incomingChallenge = ChallengeLinkHelper.decodeFromSearch(window.location.search);
  if (incomingChallenge) {
    UI.incomingChallenge = incomingChallenge;
  }
  UI.screen = 'setup';
  UI.recapOpen = false;
  UI.render();
  UI.initSplashVideo(false);
});

window.addEventListener('pageshow', (event) => {
  if (event.persisted && !UI.exitedSession) {
    UI.initSplashVideo(false);
  }
});
