// Real Google Snake WAV audio player with zero-latency polyphonic pools
// Works directly over file:// without CORS errors, with silent fallback if files unavailable

(function (global) {
  'use strict';

  const SOUND_FILES = {
    eat: { src: 'sounds/eat.wav', volume: 0.9, poolSize: 5 },
    gameover: { src: 'sounds/gameover.wav', volume: 0.85, poolSize: 2 },
    win: { src: 'sounds/win.wav', volume: 0.85, poolSize: 2 },
    up: { src: 'sounds/turn_up.wav', volume: 0.72, poolSize: 4 },
    down: { src: 'sounds/turn_down.wav', volume: 0.72, poolSize: 4 },
    left: { src: 'sounds/turn_left.wav', volume: 0.72, poolSize: 4 },
    right: { src: 'sounds/turn_right.wav', volume: 0.72, poolSize: 4 },
  };

  class SnakeAudio {
    constructor() {
      this.muted = false;
      this.pools = {};
      this.cursors = {};
      this.unlocked = false;
      this.initPools();
    }

    initPools() {
      if (typeof Audio === 'undefined') return;
      Object.entries(SOUND_FILES).forEach(([key, cfg]) => {
        const list = [];
        for (let i = 0; i < cfg.poolSize; i++) {
          const el = new Audio(cfg.src);
          el.preload = 'auto';
          el.volume = cfg.volume;
          list.push(el);
        }
        this.pools[key] = list;
        this.cursors[key] = 0;
      });
    }

    // Unlock audio elements on first user gesture so subsequent plays are instant
    ensureContext() {
      if (this.unlocked || this.muted) return;
      this.unlocked = true;
      Object.values(this.pools).forEach((list) => {
        if (list[0] && list[0].readyState === 0) {
          try {
            list[0].load();
          } catch (_) {}
        }
      });
    }

    setMuted(muted) {
      this.muted = Boolean(muted);
    }

    playClip(key, playbackRate = 1.0) {
      if (this.muted) return;
      const pool = this.pools[key];
      if (!pool || pool.length === 0) return;

      const idx = this.cursors[key] % pool.length;
      this.cursors[key] = (idx + 1) % pool.length;
      const el = pool[idx];

      try {
        el.pause();
        el.currentTime = 0;
        el.playbackRate = playbackRate;
        const promise = el.play();
        if (promise && typeof promise.catch === 'function') {
          promise.catch(() => {});
        }
      } catch (_) {}
    }

    playTurn(dirName) {
      if (SOUND_FILES[dirName]) {
        this.playClip(dirName, 1.0);
      } else {
        this.playClip('right', 1.0);
      }
    }

    playEat(combo = 0) {
      // Genuine Google Snake crisp apple chomp with subtle pitch progression on fast combos
      const rate = 1.0 + Math.min(combo, 6) * 0.025;
      this.playClip('eat', rate);
    }

    playPortal() {
      this.playClip('eat', 1.16);
    }

    playCrash() {
      this.playClip('gameover', 1.0);
    }

    playWin() {
      this.playClip('win', 1.0);
    }
  }

  global.SnakeAudio = SnakeAudio;
})(window);
