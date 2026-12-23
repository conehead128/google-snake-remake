// Core Google Snake Game Engine — Zero-Lag Unlocked Controls, Coyote Rescue & Crash States

(function (global) {
  'use strict';

  const STORAGE_SETTINGS_KEY = 'google_snake_remake_settings_v2';
  const STORAGE_SCORES_KEY = 'google_snake_remake_scores_v1';

  const DIRECTIONS = {
    up: { x: 0, y: -1, name: 'up' },
    down: { x: 0, y: 1, name: 'down' },
    left: { x: -1, y: 0, name: 'left' },
    right: { x: 1, y: 0, name: 'right' },
  };

  const MODE_OPTIONS = [
    {
      id: 'classic',
      title: 'Classic',
      svg: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2z"/></svg>',
    },
    {
      id: 'wrap',
      title: 'Peaceful / Wrap-Around',
      svg: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M18.6 6.62c-1.44 0-2.8.56-3.77 1.53L12 10.66 10.48 12h.01L7.8 14.39c-.64.64-1.49.99-2.4.99-1.87 0-3.39-1.51-3.39-3.38S3.53 8.62 5.4 8.62c.91 0 1.76.35 2.44 1.03l1.13 1 1.51-1.34L9.22 8.2A5.37 5.37 0 0 0 5.4 6.62C2.42 6.62 0 9.04 0 12s2.42 5.38 5.4 5.38c1.44 0 2.8-.56 3.77-1.53l2.83-2.5.01.01L13.52 12h-.01l2.69-2.39c.64-.64 1.49-.99 2.4-.99 1.87 0 3.39 1.51 3.39 3.38s-1.52 3.38-3.39 3.38c-.9 0-1.76-.35-2.44-1.03l-1.14-1.01-1.51 1.34 1.27 1.12a5.386 5.386 0 0 0 3.82 1.57c2.98 0 5.4-2.41 5.4-5.38s-2.42-5.37-5.4-5.37z"/></svg>',
    },
    {
      id: 'wall',
      title: 'Wall Mode',
      svg: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 5h8v5H3V5zm10 0h8v5h-8V5zM3 12h5v5H3v-5zm7 0h11v5H10v-5zM3 19h11v2H3v-2zm13 0h5v2h-5v-2z"/></svg>',
    },
    {
      id: 'portal',
      title: 'Portal Mode',
      svg: '<svg viewBox="0 0 24 24"><circle cx="8" cy="12" r="5" fill="none" stroke="#29B6F6" stroke-width="2.6"/><circle cx="16" cy="12" r="5" fill="none" stroke="#FF7043" stroke-width="2.6"/></svg>',
    },
    {
      id: 'twin',
      title: 'Twin Mode',
      svg: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z"/></svg>',
    },
  ];

  const APPLE_COUNTS = [
    { id: 1, label: '1' },
    { id: 3, label: '3' },
    { id: 5, label: '5' },
  ];

  const SPEEDS = [
    {
      id: 'slow',
      title: 'Slow',
      stepMs: 175,
      svg: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 6c-3.87 0-7 2.69-7 6v2H3v2h2.2c.4 1.16 1.5 2 2.8 2s2.4-.84 2.8-2h2.4c.4 1.16 1.5 2 2.8 2s2.4-.84 2.8-2H21v-2h-1c0-1.66-1.34-3-3-3h-1.26C15.1 7.98 13.71 6 12 6z"/></svg>',
    },
    {
      id: 'normal',
      title: 'Normal',
      stepMs: 126,
      svg: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>',
    },
    {
      id: 'fast',
      title: 'Fast',
      stepMs: 84,
      svg: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M7 2v11h3v9l7-12h-4l4-8z"/></svg>',
    },
  ];

  const BOARD_SIZES = [
    {
      id: 'small',
      title: 'Small (10×9)',
      cols: 10,
      rows: 9,
      svg: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z"/></svg>',
    },
    {
      id: 'normal',
      title: 'Normal (17×15)',
      cols: 17,
      rows: 15,
      svg: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 3h5v5H3V3zm6.5 0h5v5h-5V3zM16 3h5v5h-5V3zM3 9.5h5v5H3v-5zm6.5 0h5v5h-5v-5zm6.5 0h5v5h-5v-5zM3 16h5v5H3v-5zm6.5 0h5v5h-5v-5zm6.5 0h5v5h-5v-5z"/></svg>',
    },
    {
      id: 'large',
      title: 'Large (24×21)',
      cols: 24,
      rows: 21,
      svg: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M2 2h4v4H2V2zm5.33 0h4v4h-4V2zm5.34 0h4v4h-4V2zM18 2h4v4h-4V2zM2 7.33h4v4H2v-4zm5.33 0h4v4h-4v-4zm5.34 0h4v4h-4v-4zm5.33 0h4v4h-4v-4zM2 12.67h4v4H2v-4zm5.33 0h4v4h-4v-4zm5.34 0h4v4h-4v-4zm5.33 0h4v4h-4v-4zM2 18h4v4H2v-4zm5.33 0h4v4h-4v-4zm5.34 0h4v4h-4v-4zM18 18h4v4h-4v-4z"/></svg>',
    },
  ];

  const FRUIT_OPTIONS = ['apple', 'banana', 'cherry', 'strawberry', 'watermelon', 'orange', 'blueberry', 'random'];

  const FRUIT_PARTICLE_COLORS = {
    apple: ['#E7471D', '#FF7043', '#5BB73B'],
    banana: ['#FFD54F', '#FFE082', '#FFB300'],
    cherry: ['#D92626', '#FF5252', '#65B53B'],
    strawberry: ['#EA3333', '#FF6F61', '#4CAF50'],
    watermelon: ['#F44336', '#2E7D32', '#E8F5E9'],
    orange: ['#FB8C00', '#FFB74D', '#4CAF50'],
    blueberry: ['#3F51B5', '#7986CB', '#C5CAE9'],
  };

  class GoogleSnakeGame {
    constructor() {
      this.canvas = document.getElementById('gameCanvas');
      this.renderer = new global.SnakeRenderer(this.canvas);
      this.audio = new global.SnakeAudio();

      this.settings = this.loadSettings();
      this.highScores = this.loadScores();
      this.audio.setMuted(this.settings.muted);

      this.state = {
        status: 'menu', // 'menu' | 'ready' | 'playing' | 'paused' | 'gameover' | 'won'
        cols: 17,
        rows: 15,
        segments: [],
        prevSegments: [],
        direction: DIRECTIONS.right,
        directionQueue: [],
        foods: [],
        walls: [],
        particles: [],
        score: 0,
        combo: 0,
        lastEatTime: -9999,
        moveAccumulator: 0,
        moveProgress: 1,
        stepCommitted: false, // Prevents redirecting off a tile where food/portal/twin already triggered
        graceTimer: 0,
        pendingCrash: null,
        crashInfo: null, // { type: 'wall'|'self', at, dir, x, y, hitIndex }
        shakeTime: 0,
        isNewBest: false,
        settings: this.settings,
      };

      this.settingsOpen = false;
      this.gameOverTimer = null;
      this.menuReadyAt = 0;
      this.lastFrameTime = performance.now();
      this.touchStart = null;

      this.cacheDom();
      this.buildSettingsUI();
      this.bindEvents();
      this.applyTheme();
      this.resetBoard(true);
      this.updateHUD();
      this.showMenu(false);

      requestAnimationFrame(() => this.loop());
    }

    cacheDom() {
      this.dom = {
        scoreValue: document.getElementById('scoreValue'),
        bestValue: document.getElementById('bestValue'),
        hudFruitIcon: document.getElementById('hudFruitIcon'),
        bannerFruitIcon: document.getElementById('bannerFruitIcon'),
        menuSceneCanvas: document.getElementById('menuSceneCanvas'),
        soundBtn: document.getElementById('soundBtn'),
        soundIconOn: document.getElementById('soundIconOn'),
        soundIconOff: document.getElementById('soundIconOff'),
        pauseBtn: document.getElementById('pauseBtn'),
        settingsBtn: document.getElementById('settingsBtn'),
        startHint: document.getElementById('startHint'),
        pauseOverlay: document.getElementById('pauseOverlay'),
        resumeBtn: document.getElementById('resumeBtn'),
        pauseRestartBtn: document.getElementById('pauseRestartBtn'),
        menuOverlay: document.getElementById('menuOverlay'),
        menuDialog: document.getElementById('menuDialog'),
        sceneCard: document.getElementById('sceneCard'),
        settingsCard: document.getElementById('settingsCard'),
        closeSettingsBtn: document.getElementById('closeSettingsBtn'),
        bannerStatus: document.getElementById('bannerStatus'),
        menuScore: document.getElementById('menuScore'),
        menuBest: document.getElementById('menuBest'),
        newBestPill: document.getElementById('newBestPill'),
        playBtn: document.getElementById('playBtn'),
        playBtnText: document.getElementById('playBtnText'),
        toggleCustomizeBtn: document.getElementById('toggleCustomizeBtn'),
        shuffleBtn: document.getElementById('shuffleBtn'),
        touchControls: document.getElementById('touchControls'),
        modeOptions: document.getElementById('modeOptions'),
        appleCountOptions: document.getElementById('appleCountOptions'),
        speedOptions: document.getElementById('speedOptions'),
        boardSizeOptions: document.getElementById('boardSizeOptions'),
        fruitOptions: document.getElementById('fruitOptions'),
        colorOptions: document.getElementById('colorOptions'),
        themeOptions: document.getElementById('themeOptions'),
      };
    }

    loadSettings() {
      const defaults = {
        mode: 'classic',
        appleCount: 1,
        speed: 'normal',
        boardSize: 'normal',
        fruit: 'apple',
        color: 'blue',
        theme: 'day',
        muted: false,
      };
      try {
        const raw = localStorage.getItem(STORAGE_SETTINGS_KEY);
        if (!raw) return defaults;
        return Object.assign({}, defaults, JSON.parse(raw));
      } catch (_) {
        return defaults;
      }
    }

    saveSettings() {
      try {
        localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(this.settings));
      } catch (_) {}
    }

    loadScores() {
      try {
        const raw = localStorage.getItem(STORAGE_SCORES_KEY);
        return raw ? JSON.parse(raw) : {};
      } catch (_) {
        return {};
      }
    }

    saveScores() {
      try {
        localStorage.setItem(STORAGE_SCORES_KEY, JSON.stringify(this.highScores));
      } catch (_) {}
    }

    getScoreKey() {
      const apples = this.settings.mode === 'portal' ? 2 : this.settings.appleCount;
      return `${this.settings.mode}_${apples}_${this.settings.speed}_${this.settings.boardSize}`;
    }

    getBestScore() {
      return this.highScores[this.getScoreKey()] || 0;
    }

    setBestScore(val) {
      this.highScores[this.getScoreKey()] = val;
      this.saveScores();
    }

    getBoardConfig() {
      return BOARD_SIZES.find((b) => b.id === this.settings.boardSize) || BOARD_SIZES[1];
    }

    getStepMs() {
      const cfg = SPEEDS.find((s) => s.id === this.settings.speed) || SPEEDS[1];
      return cfg.stepMs;
    }

    buildSettingsUI() {
      this.dom.modeOptions.innerHTML = '';
      MODE_OPTIONS.forEach((m) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'g-opt-btn';
        btn.title = m.title;
        btn.dataset.value = m.id;
        btn.innerHTML = m.svg;
        btn.addEventListener('click', () => this.updateSetting('mode', m.id));
        this.dom.modeOptions.appendChild(btn);
      });

      this.dom.fruitOptions.innerHTML = '';
      FRUIT_OPTIONS.forEach((fId) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'g-opt-btn';
        btn.title = fId === 'random' ? 'Mixed Fruits' : fId.charAt(0).toUpperCase() + fId.slice(1);
        btn.dataset.value = fId;
        if (fId === 'random') {
          btn.innerHTML = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM7.5 18c-.83 0-1.5-.67-1.5-1.5S6.67 15 7.5 15s1.5.67 1.5 1.5S8.33 18 7.5 18zm0-9C6.67 9 6 8.33 6 7.5S6.67 6 7.5 6 9 6.67 9 7.5 8.33 9 7.5 9zm4.5 4.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5 4.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm0-9c-.83 0-1.5-.67-1.5-1.5S15.67 6 16.5 6s1.5.67 1.5 1.5S17.33 9 16.5 9z"/></svg>';
        } else {
          const c = document.createElement('canvas');
          c.width = 44;
          c.height = 44;
          global.drawFruitGraphic(c.getContext('2d'), fId, 22, 22, 16);
          btn.appendChild(c);
        }
        btn.addEventListener('click', () => this.updateSetting('fruit', fId));
        this.dom.fruitOptions.appendChild(btn);
      });

      this.dom.appleCountOptions.innerHTML = '';
      APPLE_COUNTS.forEach((a) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'g-opt-btn';
        btn.title = `${a.label} ${a.id === 1 ? 'Apple' : 'Apples'}`;
        btn.dataset.value = String(a.id);
        btn.textContent = a.label;
        btn.addEventListener('click', () => this.updateSetting('appleCount', a.id));
        this.dom.appleCountOptions.appendChild(btn);
      });

      this.dom.speedOptions.innerHTML = '';
      SPEEDS.forEach((sp) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'g-opt-btn';
        btn.title = sp.title;
        btn.dataset.value = sp.id;
        btn.innerHTML = sp.svg;
        btn.addEventListener('click', () => this.updateSetting('speed', sp.id));
        this.dom.speedOptions.appendChild(btn);
      });

      this.dom.boardSizeOptions.innerHTML = '';
      BOARD_SIZES.forEach((bs) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'g-opt-btn';
        btn.title = bs.title;
        btn.dataset.value = bs.id;
        btn.innerHTML = bs.svg;
        btn.addEventListener('click', () => this.updateSetting('boardSize', bs.id));
        this.dom.boardSizeOptions.appendChild(btn);
      });

      this.dom.colorOptions.innerHTML = '';
      global.SNAKE_PALETTES.forEach((pal) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'g-swatch';
        btn.title = pal.name;
        btn.dataset.value = pal.id;
        btn.style.background = pal.rainbow
          ? 'conic-gradient(#FF5252, #FFD740, #69F0AE, #448AFF, #E040FB, #FF5252)'
          : pal.head;
        btn.addEventListener('click', () => {
          this.settings.color = pal.id;
          this.saveSettings();
          this.syncSettingsHighlights();
          this.renderer.render(this.state, performance.now());
        });
        this.dom.colorOptions.appendChild(btn);
      });

      this.dom.themeOptions.innerHTML = '';
      Object.entries(global.SNAKE_THEMES).forEach(([id, t]) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'g-theme-tile';
        btn.title = t.label;
        btn.dataset.value = id;
        [t.lightTile, t.darkTile, t.darkTile, t.lightTile].forEach((col) => {
          const sq = document.createElement('span');
          sq.style.background = col;
          btn.appendChild(sq);
        });
        btn.addEventListener('click', () => this.updateSetting('theme', id));
        this.dom.themeOptions.appendChild(btn);
      });

      this.syncSettingsHighlights();
    }

    updateSetting(key, val) {
      this.settings[key] = val;
      this.saveSettings();
      this.syncSettingsHighlights();
      this.applyTheme();
      this.resetBoard(true);
      this.updateHUD();
      this.dom.menuBest.textContent = String(this.getBestScore());
    }

    shuffleSettings() {
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
      this.settings.mode = pick(MODE_OPTIONS).id;
      this.settings.fruit = pick(FRUIT_OPTIONS);
      this.settings.appleCount = pick(APPLE_COUNTS).id;
      this.settings.speed = pick(SPEEDS).id;
      this.settings.color = pick(global.SNAKE_PALETTES).id;
      this.settings.theme = pick(Object.keys(global.SNAKE_THEMES));
      this.saveSettings();
      this.syncSettingsHighlights();
      this.applyTheme();
      this.resetBoard(true);
      this.updateHUD();
      this.dom.menuBest.textContent = String(this.getBestScore());
    }

    syncSettingsHighlights() {
      const syncGroup = (container, currentVal) => {
        Array.from(container.children).forEach((el) => {
          el.classList.toggle('active', el.dataset.value === String(currentVal));
        });
      };

      syncGroup(this.dom.modeOptions, this.settings.mode);
      syncGroup(this.dom.fruitOptions, this.settings.fruit);
      syncGroup(this.dom.appleCountOptions, this.settings.appleCount);
      syncGroup(this.dom.speedOptions, this.settings.speed);
      syncGroup(this.dom.boardSizeOptions, this.settings.boardSize);
      syncGroup(this.dom.colorOptions, this.settings.color);
      syncGroup(this.dom.themeOptions, this.settings.theme);

      const isPortal = this.settings.mode === 'portal';
      Array.from(this.dom.appleCountOptions.children).forEach((btn) => {
        btn.disabled = isPortal;
      });
    }

    applyTheme() {
      const theme = this.renderer.getTheme(this.settings.theme);
      const root = document.documentElement.style;
      root.setProperty('--page-bg', theme.pageBg);
      root.setProperty('--hud-bg', theme.hudBg);
      root.setProperty('--border-bg', theme.borderBg);
      root.setProperty('--sky-bg', theme.scene ? theme.scene.skyTop : '#4DC1F9');

      if (theme.isDark) {
        root.setProperty('--card-bg', '#1F2633');
        root.setProperty('--card-text', '#E8EAED');
        root.setProperty('--card-muted', '#9AA0A6');
        root.setProperty('--opt-bg', '#2B3445');
        root.setProperty('--opt-hover', '#364156');
        root.setProperty('--opt-active-bg', 'rgba(138, 180, 248, 0.2)');
        root.setProperty('--opt-active-accent', '#8AB4F8');
      } else {
        root.setProperty('--card-bg', '#FFFFFF');
        root.setProperty('--card-text', '#3C4043');
        root.setProperty('--card-muted', '#5F6368');
        root.setProperty('--opt-bg', '#F1F3F4');
        root.setProperty('--opt-hover', '#E8EAED');
        root.setProperty('--opt-active-bg', '#E8F0FE');
        root.setProperty('--opt-active-accent', '#1573E6');
      }

      this.drawIconFruits();
      this.updateSoundIcon();
    }

    drawIconFruits() {
      const fruitType = this.settings.fruit === 'random' ? 'apple' : this.settings.fruit;
      const drawToCanvas = (canvas, radius) => {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        global.drawFruitGraphic(ctx, fruitType, canvas.width / 2, canvas.height / 2, radius);
      };
      drawToCanvas(this.dom.hudFruitIcon, 14.5);
      drawToCanvas(this.dom.bannerFruitIcon, 21);
    }

    updateSoundIcon() {
      this.dom.soundIconOn.classList.toggle('hidden', this.settings.muted);
      this.dom.soundIconOff.classList.toggle('hidden', !this.settings.muted);
    }

    updateHUD() {
      this.dom.scoreValue.textContent = String(this.state.score);
      this.dom.bestValue.textContent = String(this.getBestScore());
    }

    resizeCanvas() {
      const cfg = this.getBoardConfig();
      this.state.cols = cfg.cols;
      this.state.rows = cfg.rows;

      const isMobile = window.innerWidth <= 640;
      const pagePad = isMobile ? 8 : 36;
      const boardPad = isMobile ? 20 : 44;
      const hudHeight = isMobile ? 54 : 64;
      const touchPadHeight = isMobile ? 124 : 0;

      const maxW = Math.max(260, window.innerWidth - pagePad - boardPad);
      const maxH = Math.max(240, window.innerHeight - pagePad - boardPad - hudHeight - touchPadHeight);

      const maxCell = Math.floor(Math.min(maxW / cfg.cols, maxH / cfg.rows));
      const cellSize = Math.max(16, Math.min(44, maxCell));

      this.renderer.resize(cfg.cols, cfg.rows, cellSize);
    }

    resetBoard(keepMenuStatus = false) {
      if (this.gameOverTimer) {
        clearTimeout(this.gameOverTimer);
        this.gameOverTimer = null;
      }

      this.resizeCanvas();
      const { cols, rows } = this.state;
      const midY = Math.floor(rows / 2);
      const headX = Math.max(3, Math.floor(cols * 0.25));

      const startSegments = [
        { x: headX, y: midY },
        { x: headX - 1, y: midY },
        { x: headX - 2, y: midY },
      ];

      this.state.segments = startSegments.map((s) => ({ ...s }));
      this.state.prevSegments = startSegments.map((s) => ({ ...s }));
      this.state.direction = DIRECTIONS.right;
      this.state.directionQueue = [];
      this.state.foods = [];
      this.state.walls = [];
      this.state.particles = [];
      this.state.score = 0;
      this.state.combo = 0;
      this.state.lastEatTime = -9999;
      this.state.moveAccumulator = 0;
      this.state.moveProgress = 1;
      this.state.stepCommitted = false;
      this.state.graceTimer = 0;
      this.state.pendingCrash = null;
      this.state.crashInfo = null;
      this.state.shakeTime = 0;
      this.state.isNewBest = false;

      if (this.renderer.resetVisualState) {
        this.renderer.resetVisualState();
      }

      const firstAppleX = Math.min(cols - 2, Math.max(headX + 3, Math.floor(cols * 0.72)));
      this.state.foods.push({
        x: firstAppleX,
        y: midY,
        fruit: this.pickFruitType(),
        spawnedAt: performance.now(),
      });

      const targetFoodCount = this.settings.mode === 'portal' ? 2 : this.settings.appleCount;
      while (this.state.foods.length < targetFoodCount) {
        if (!this.spawnFood()) break;
      }

      if (!keepMenuStatus) {
        this.state.status = 'ready';
        this.setSettingsOpen(false);
        this.dom.menuOverlay.classList.add('hidden');
        this.dom.pauseOverlay.classList.add('hidden');
        this.dom.startHint.classList.remove('hidden');
      }

      this.updateHUD();
      this.renderer.render(this.state, performance.now());
    }

    pickFruitType() {
      if (this.settings.fruit === 'random') {
        const list = global.SNAKE_FRUITS;
        return list[Math.floor(Math.random() * list.length)];
      }
      return this.settings.fruit;
    }

    isOccupied(x, y) {
      for (const seg of this.state.segments) {
        if (seg.x === x && seg.y === y) return true;
      }
      for (const f of this.state.foods) {
        if (f.x === x && f.y === y) return true;
      }
      for (const w of this.state.walls) {
        if (w.x === x && w.y === y) return true;
      }
      return false;
    }

    getFreeCells() {
      const cells = [];
      for (let y = 0; y < this.state.rows; y++) {
        for (let x = 0; x < this.state.cols; x++) {
          if (!this.isOccupied(x, y)) {
            cells.push({ x, y });
          }
        }
      }
      return cells;
    }

    spawnFood() {
      const free = this.getFreeCells();
      if (free.length === 0) return false;
      const cell = free[Math.floor(Math.random() * free.length)];
      this.state.foods.push({
        x: cell.x,
        y: cell.y,
        fruit: this.pickFruitType(),
        spawnedAt: performance.now(),
      });
      return true;
    }

    spawnWall() {
      const free = this.getFreeCells();
      if (free.length <= 2) return;

      const head = this.state.segments[0];
      const dir = this.state.direction;
      const frontX = head.x + dir.x;
      const frontY = head.y + dir.y;
      const front2X = head.x + dir.x * 2;
      const front2Y = head.y + dir.y * 2;

      const safe = free.filter((c) => {
        const dist = Math.abs(c.x - head.x) + Math.abs(c.y - head.y);
        const inFront = (c.x === frontX && c.y === frontY) || (c.x === front2X && c.y === front2Y);
        return dist >= 3 && !inFront;
      });

      const pool = safe.length > 0 ? safe : free;
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      this.state.walls.push({ x: chosen.x, y: chosen.y });
    }

    spawnBurstParticles(gridX, gridY, colors, count = 12) {
      const cs = this.renderer.cellSize;
      const cx = (gridX + 0.5) * cs;
      const cy = (gridY + 0.5) * cs;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = cs * (1.7 + Math.random() * 2.6);
        this.state.particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.max(2.5, cs * (0.08 + Math.random() * 0.075)),
          color: colors[i % colors.length],
          life: 280 + Math.random() * 200,
          maxLife: 480,
          gravity: cs * 4.8,
          shape: 'circle',
          rotation: 0,
          vRot: 0,
        });
      }
    }

    spawnVictoryConfetti() {
      const cs = this.renderer.cellSize;
      const width = this.state.cols * cs;
      const colors = ['#FF5252', '#FFD740', '#69F0AE', '#40C4FF', '#E040FB', '#FFAB40'];

      for (let i = 0; i < 85; i++) {
        this.state.particles.push({
          x: Math.random() * width,
          y: -10 - Math.random() * 120,
          vx: (Math.random() - 0.5) * 90,
          vy: 90 + Math.random() * 140,
          size: 7 + Math.random() * 5,
          color: colors[i % colors.length],
          life: 2400 + Math.random() * 1200,
          maxLife: 3600,
          gravity: 40,
          shape: 'rect',
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 8,
        });
      }
    }

    // Evaluate stepping in `dir` from an arbitrary origin cell (defaults to current head)
    evaluateStep(dir, origin = null, segsOverride = null) {
      const state = this.state;
      const segs = segsOverride || state.segments;
      const base = origin || segs[0];
      let nx = base.x + dir.x;
      let ny = base.y + dir.y;

      if (state.settings.mode === 'wrap') {
        nx = (nx + state.cols) % state.cols;
        ny = (ny + state.rows) % state.rows;
      } else if (nx < 0 || nx >= state.cols || ny < 0 || ny >= state.rows) {
        return { crash: true, type: 'wall', x: base.x, y: base.y, hitIndex: -1, dir };
      }

      for (const wall of state.walls) {
        if (wall.x === nx && wall.y === ny) {
          return { crash: true, type: 'wall', x: base.x, y: base.y, hitIndex: -1, dir };
        }
      }

      const willEat = state.foods.some((f) => f.x === nx && f.y === ny);
      const checkLen = willEat ? segs.length : segs.length - 1;
      for (let i = 0; i < checkLen; i++) {
        if (segs[i].x === nx && segs[i].y === ny) {
          return { crash: true, type: 'self', x: nx, y: ny, hitIndex: i, dir };
        }
      }

      return { crash: false, type: null, x: nx, y: ny, hitIndex: -1, dir };
    }

    // Attempt zero-lag in-flight turn redirection when the player pressed a turn right as
    // the visual head was still on the previous tile (moveProgress <= 0.42).
    // This eliminates the "missed column by 1 square / locked on rails" lag feel!
    tryInFlightRedirect(newDir) {
      const state = this.state;
      if (state.stepCommitted) return false;
      if (state.directionQueue.length > 0) return false;
      if (state.moveProgress > 0.42) return false;
      if (state.segments.length < 2 || state.prevSegments.length < 2) return false;

      const pivot = state.prevSegments[0]; // The tile the snake JUST departed from
      const neck = state.prevSegments[1];  // Behind the pivot
      // Never reverse back into the neck behind the pivot
      if (pivot.x + newDir.x === neck.x && pivot.y + newDir.y === neck.y) {
        return false;
      }
      if (newDir.x === state.direction.x && newDir.y === state.direction.y) {
        return false;
      }

      // Test redirecting head from `pivot` into `pivot + newDir` against prevSegments layout
      const check = this.evaluateStep(newDir, pivot, state.prevSegments);
      if (check.crash) return false;

      // Redirect the in-flight head immediately to the new tile!
      const newHead = { x: check.x, y: check.y };
      const eatenIndex = state.foods.findIndex((f) => f.x === newHead.x && f.y === newHead.y);

      state.direction = newDir;
      this.audio.playTurn(newDir.name);

      if (eatenIndex !== -1) {
        // Redirected directly onto an apple — rollback tail pop and process the eat cleanly!
        state.segments = state.prevSegments.map((s) => ({ ...s }));
        this.applyEatAndAdvance(newHead, eatenIndex, state.prevSegments.map((s) => ({ ...s })));
        state.stepCommitted = true;
      } else {
        state.segments[0] = newHead;
      }

      return true;
    }

    // Unlocked, ultra-responsive movement input handler
    queueDirection(dirKey) {
      const newDir = DIRECTIONS[dirKey];
      if (!newDir) return;

      const state = this.state;
      this.audio.ensureContext();

      if (state.status === 'ready') {
        if (newDir.x === -state.direction.x && newDir.y === -state.direction.y) {
          return;
        }
        state.status = 'playing';
        this.dom.startHint.classList.add('hidden');
        this.lastFrameTime = performance.now();
        if (newDir !== state.direction) {
          state.directionQueue.push(newDir);
        } else {
          this.audio.playTurn(newDir.name);
        }
        this.stepSimulation();
        const stepMs = this.getStepMs();
        state.moveAccumulator = stepMs * 0.16;
        state.moveProgress = 0.16;
        this.renderer.render(state, performance.now());
        return;
      }

      if (state.status !== 'playing') return;

      // 1. Instant rescue during wall/self coyote-turn grace window
      if (state.graceTimer > 0) {
        const isOpposite = newDir.x === -state.direction.x && newDir.y === -state.direction.y;
        if (!isOpposite && !this.evaluateStep(newDir).crash) {
          state.graceTimer = 0;
          state.pendingCrash = null;
          state.directionQueue = [newDir];
          state.moveAccumulator = 0;
          this.stepSimulation();
          state.moveProgress = 0.14;
          return;
        }
      }

      // 2. Zero-lag in-flight redirect if player pressed turn right after entering current tile
      if (this.tryInFlightRedirect(newDir)) {
        return;
      }

      const queue = state.directionQueue;

      // 3. Smart override if 1 turn is waiting and player switches to the other perpendicular turn
      if (
        queue.length === 1 &&
        newDir.x === -queue[0].x &&
        newDir.y === -queue[0].y &&
        (newDir.x !== -state.direction.x || newDir.y !== -state.direction.y)
      ) {
        queue[0] = newDir;
        return;
      }

      const reference = queue.length > 0 ? queue[queue.length - 1] : state.direction;
      if (newDir.x === reference.x && newDir.y === reference.y) return;
      if (newDir.x === -reference.x && newDir.y === -reference.y) return;

      // Keep crisp 2-slot active buffer (plus 1 in-flight redirect = 3 rapid turns!)
      // If 2 turns are already queued and a 3rd valid turn arrives, smoothly update the 2nd slot
      // so controls NEVER feel locked behind stale old buffered inputs!
      if (queue.length >= 2) {
        const prevRef = queue[0];
        if (newDir.x !== prevRef.x || newDir.y !== prevRef.y) {
          if (newDir.x !== -prevRef.x || newDir.y !== -prevRef.y) {
            queue[1] = newDir;
          }
        }
        return;
      }

      queue.push(newDir);
    }

    applyEatAndAdvance(nextHeadPos, eatenIndex, oldSegments) {
      const state = this.state;
      const eatenFood = state.foods[eatenIndex];
      const pColors = FRUIT_PARTICLE_COLORS[eatenFood.fruit] || FRUIT_PARTICLE_COLORS.apple;
      this.spawnBurstParticles(eatenFood.x, eatenFood.y, pColors, 12);

      let finalHead = { ...nextHeadPos };
      let didPortal = false;

      if (state.settings.mode === 'portal' && state.foods.length >= 2) {
        const exitFood = state.foods.find((_, idx) => idx !== eatenIndex);
        if (exitFood) {
          finalHead = { x: exitFood.x, y: exitFood.y };
          didPortal = true;
          const theme = this.renderer.getTheme(state.settings.theme);
          this.spawnBurstParticles(exitFood.x, exitFood.y, theme.portalColors, 14);
        }
        state.foods = [];
      } else {
        state.foods.splice(eatenIndex, 1);
      }

      state.segments.unshift(finalHead);
      state.prevSegments = [oldSegments[0], ...oldSegments];
      if (didPortal) {
        state.prevSegments[0] = { ...finalHead };
      }

      const now = performance.now();
      if (now - state.lastEatTime < 2200) {
        state.combo = Math.min(state.combo + 1, 10);
      } else {
        state.combo = 0;
      }
      state.lastEatTime = now;

      state.score += 1;
      if (state.score > this.getBestScore()) {
        this.setBestScore(state.score);
        state.isNewBest = true;
      }

      if (didPortal) {
        this.audio.playPortal();
      } else {
        this.audio.playEat(state.combo);
      }

      // Twin mode: head & tail swap
      if (state.settings.mode === 'twin' && state.segments.length >= 2) {
        state.segments.reverse();
        state.prevSegments = state.segments.map((s) => ({ ...s }));
        state.directionQueue = [];
        const newHead = state.segments[0];
        const newNeck = state.segments[1];
        const dx = newHead.x - newNeck.x;
        const dy = newHead.y - newNeck.y;
        if (dx === 1) state.direction = DIRECTIONS.right;
        else if (dx === -1) state.direction = DIRECTIONS.left;
        else if (dy === 1) state.direction = DIRECTIONS.down;
        else if (dy === -1) state.direction = DIRECTIONS.up;
      }

      if (state.settings.mode === 'wall') {
        this.spawnWall();
      }

      const occupiedTotal = state.segments.length + state.walls.length;
      if (occupiedTotal >= state.cols * state.rows) {
        this.updateHUD();
        this.triggerVictory();
        return;
      }

      const targetFoods = state.settings.mode === 'portal' ? 2 : state.settings.appleCount;
      while (state.foods.length < targetFoods) {
        if (!this.spawnFood()) break;
      }

      this.updateHUD();
    }

    stepSimulation() {
      const state = this.state;
      state.stepCommitted = false;

      let nextDir = state.direction;
      let consumedTurn = false;
      if (state.directionQueue.length > 0) {
        const candidate = state.directionQueue[0];
        if (candidate.x !== -state.direction.x || candidate.y !== -state.direction.y) {
          nextDir = candidate;
          consumedTurn = true;
        } else {
          state.directionQueue.shift();
        }
      }

      const check = this.evaluateStep(nextDir);
      if (check.crash) {
        // Brief Google Snake coyote-turn grace window (~95ms)
        if (state.graceTimer <= 0) {
          state.graceTimer = 95;
          state.pendingCrash = {
            type: check.type,
            x: check.x,
            y: check.y,
            hitIndex: check.hitIndex,
            dir: nextDir,
          };
          state.moveProgress = 1;
        }
        return;
      }

      state.graceTimer = 0;
      state.pendingCrash = null;
      if (consumedTurn) {
        state.directionQueue.shift();
        if (nextDir !== state.direction) {
          state.direction = nextDir;
          this.audio.playTurn(nextDir.name);
        }
      }

      const nextPos = { x: check.x, y: check.y };
      const eatenIndex = state.foods.findIndex((f) => f.x === nextPos.x && f.y === nextPos.y);
      const oldSegments = state.segments.map((s) => ({ ...s }));

      if (eatenIndex !== -1) {
        state.stepCommitted = true;
        this.applyEatAndAdvance(nextPos, eatenIndex, oldSegments);
      } else {
        state.segments.unshift(nextPos);
        state.segments.pop();
        state.prevSegments = oldSegments;
      }
    }

    triggerGameOver(crashData) {
      const state = this.state;
      const head = state.segments[0] || { x: 0, y: 0 };
      const info = {
        type: (crashData && crashData.type) || 'wall',
        at: performance.now(),
        dir: (crashData && crashData.dir) || state.direction,
        x: crashData ? crashData.x : head.x,
        y: crashData ? crashData.y : head.y,
        hitIndex: crashData && typeof crashData.hitIndex === 'number' ? crashData.hitIndex : -1,
      };

      state.status = 'gameover';
      this.dom.startHint.classList.add('hidden');
      state.graceTimer = 0;
      state.pendingCrash = null;
      state.crashInfo = info;
      state.shakeTime = 260;
      state.moveProgress = 1;

      this.audio.playCrash();

      // Comic impact dust/spark burst right at the collision point
      const impactX = info.type === 'wall' ? head.x + info.dir.x * 0.42 : info.x;
      const impactY = info.type === 'wall' ? head.y + info.dir.y * 0.42 : info.y;
      const burstColors = info.type === 'wall'
        ? ['#FFFFFF', '#FFD43B', '#DCE775']
        : ['#FFFFFF', '#FFD43B', '#90CAF9'];
      this.spawnBurstParticles(impactX, impactY, burstColors, 14);

      // Give the player a full satisfying ~760ms to watch the wall/self bonk & dizzy animation
      this.gameOverTimer = setTimeout(() => {
        this.showMenu(true, false);
      }, 760);
    }

    triggerVictory() {
      this.state.status = 'won';
      this.state.moveProgress = 1;
      this.audio.playWin();
      this.spawnVictoryConfetti();

      this.gameOverTimer = setTimeout(() => {
        this.showMenu(true, true);
      }, 950);
    }

    setSettingsOpen(open) {
      this.settingsOpen = Boolean(open);
      this.dom.sceneCard.classList.toggle('hidden', this.settingsOpen);
      this.dom.settingsCard.classList.toggle('hidden', !this.settingsOpen);
      this.dom.menuDialog.classList.toggle('wide-settings', this.settingsOpen);
    }

    showMenu(isResult, isVictory = false) {
      this.menuReadyAt = performance.now() + 260;
      this.dom.pauseOverlay.classList.add('hidden');
      this.dom.startHint.classList.add('hidden');
      this.dom.menuOverlay.classList.remove('hidden');
      this.setSettingsOpen(false);

      this.dom.menuScore.textContent = String(this.state.score);
      this.dom.menuBest.textContent = String(this.getBestScore());
      this.dom.newBestPill.classList.toggle('hidden', !isResult || !this.state.isNewBest);

      if (isVictory) {
        this.dom.bannerStatus.textContent = 'YOU WIN!';
        this.dom.bannerStatus.classList.remove('hidden');
        this.dom.playBtnText.textContent = 'Play again';
      } else if (isResult) {
        this.dom.bannerStatus.classList.add('hidden');
        this.dom.playBtnText.textContent = 'Play again';
      } else {
        this.dom.bannerStatus.classList.add('hidden');
        this.dom.playBtnText.textContent = 'Play';
      }

      global.drawMenuScene(this.dom.menuSceneCanvas, this.state, performance.now());
    }

    startNewGame() {
      this.audio.ensureContext();
      if (this.dom.playBtn) this.dom.playBtn.blur();
      this.resetBoard(false);
    }

    togglePause() {
      if (this.state.status === 'playing') {
        this.state.status = 'paused';
        this.dom.pauseOverlay.classList.remove('hidden');
      } else if (this.state.status === 'paused') {
        this.state.status = 'playing';
        this.dom.pauseOverlay.classList.add('hidden');
        this.lastFrameTime = performance.now();
      }
    }

    toggleMute() {
      this.settings.muted = !this.settings.muted;
      this.audio.setMuted(this.settings.muted);
      this.saveSettings();
      this.updateSoundIcon();
    }

    openSettingsFromHud() {
      if (this.state.status === 'playing' || this.state.status === 'paused' || this.state.status === 'ready') {
        this.state.status = 'menu';
        this.showMenu(false);
      }
      this.setSettingsOpen(true);
    }

    updateParticles(dtMs) {
      const dt = dtMs / 1000;
      const list = this.state.particles;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.life -= dtMs;
        if (p.life <= 0) {
          list.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += (p.gravity || 0) * dt;
        p.rotation += (p.vRot || 0) * dt;
      }
    }

    loop() {
      requestAnimationFrame(() => this.loop());

      const nowMs = performance.now();
      const rawDt = nowMs - this.lastFrameTime;
      this.lastFrameTime = nowMs;
      const dtMs = Math.max(0, Math.min(rawDt, 80));

      if (this.state.shakeTime > 0) {
        this.state.shakeTime = Math.max(0, this.state.shakeTime - dtMs);
      }

      if (this.state.status === 'playing') {
        if (this.state.graceTimer > 0) {
          this.state.graceTimer -= dtMs;
          this.state.moveProgress = 1;
          if (this.state.graceTimer <= 0) {
            this.triggerGameOver(this.state.pendingCrash);
          }
        } else {
          const stepMs = this.getStepMs();
          this.state.moveAccumulator += dtMs;

          while (
            this.state.moveAccumulator >= stepMs &&
            this.state.status === 'playing' &&
            this.state.graceTimer <= 0
          ) {
            this.state.moveAccumulator -= stepMs;
            this.stepSimulation();
          }

          this.state.moveProgress = this.state.status === 'playing' && this.state.graceTimer <= 0
            ? Math.min(1, this.state.moveAccumulator / stepMs)
            : 1;
        }
      }

      this.updateParticles(dtMs);
      this.renderer.render(this.state, nowMs);

      if (!this.dom.menuOverlay.classList.contains('hidden') && !this.settingsOpen) {
        global.drawMenuScene(this.dom.menuSceneCanvas, this.state, nowMs);
      }
    }

    bindEvents() {
      this.dom.playBtn.addEventListener('click', () => this.startNewGame());
      this.dom.toggleCustomizeBtn.addEventListener('click', () => this.setSettingsOpen(!this.settingsOpen));
      this.dom.closeSettingsBtn.addEventListener('click', () => this.setSettingsOpen(false));
      this.dom.shuffleBtn.addEventListener('click', () => this.shuffleSettings());
      this.dom.soundBtn.addEventListener('click', () => this.toggleMute());
      this.dom.pauseBtn.addEventListener('click', () => this.togglePause());
      this.dom.settingsBtn.addEventListener('click', () => this.openSettingsFromHud());
      this.dom.resumeBtn.addEventListener('click', () => this.togglePause());
      this.dom.pauseRestartBtn.addEventListener('click', () => this.startNewGame());

      window.addEventListener('keydown', (e) => {
        if (e.repeat) return;
        const key = e.key.toLowerCase();

        const menuVisible = !this.dom.menuOverlay.classList.contains('hidden');

        if ((key === ' ' || key === 'enter') && menuVisible) {
          e.preventDefault();
          this.startNewGame();
          return;
        }

        if (key === 'p' || key === 'escape') {
          if (menuVisible && this.settingsOpen) {
            e.preventDefault();
            this.setSettingsOpen(false);
            return;
          }
          if (this.state.status === 'playing' || this.state.status === 'paused') {
            e.preventDefault();
            this.togglePause();
            return;
          }
        }

        if (key === 'm') {
          this.toggleMute();
          return;
        }

        if (key === 'r' && (this.state.status === 'playing' || this.state.status === 'paused' || this.state.status === 'ready')) {
          e.preventDefault();
          this.startNewGame();
          return;
        }

        const dirMap = {
          arrowup: 'up',
          w: 'up',
          arrowdown: 'down',
          s: 'down',
          arrowleft: 'left',
          a: 'left',
          arrowright: 'right',
          d: 'right',
        };

        if (dirMap[key]) {
          e.preventDefault();
          if (menuVisible && !this.settingsOpen && performance.now() >= this.menuReadyAt) {
            this.startNewGame();
          }
          this.queueDirection(dirMap[key]);
        }
      });

      this.dom.touchControls.querySelectorAll('.dpad-btn').forEach((btn) => {
        const handler = (e) => {
          e.preventDefault();
          this.queueDirection(btn.dataset.dir);
        };
        btn.addEventListener('touchstart', handler, { passive: false });
        btn.addEventListener('mousedown', handler);
      });

      this.canvas.addEventListener('touchstart', (e) => {
        if (e.touches.length === 0) return;
        this.touchStart = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }, { passive: true });

      this.canvas.addEventListener('touchmove', (e) => {
        if (!this.touchStart || e.touches.length === 0) return;
        const dx = e.touches[0].clientX - this.touchStart.x;
        const dy = e.touches[0].clientY - this.touchStart.y;
        const threshold = 20;

        if (Math.abs(dx) > threshold || Math.abs(dy) > threshold) {
          if (Math.abs(dx) > Math.abs(dy)) {
            this.queueDirection(dx > 0 ? 'right' : 'left');
          } else {
            this.queueDirection(dy > 0 ? 'down' : 'up');
          }
          this.touchStart = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY,
          };
        }
      }, { passive: true });

      this.canvas.addEventListener('touchend', () => {
        this.touchStart = null;
      });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden && this.state.status === 'playing') {
          this.togglePause();
        }
      });

      window.addEventListener('resize', () => {
        this.resizeCanvas();
        this.renderer.render(this.state, performance.now());
      });
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    global.googleSnakeGame = new GoogleSnakeGame();
  });
})(window);
