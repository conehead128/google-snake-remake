// High-DPI HTML5 Canvas Renderer matching authentic Google Snake visuals & Doodle menu artwork

(function (global) {
  'use strict';

  const THEMES = {
    day: {
      label: 'Classic',
      isDark: false,
      pageBg: '#F1F3F4',
      hudBg: '#4A752C',
      borderBg: '#578A34',
      lightTile: '#AAD751',
      darkTile: '#A2D149',
      shadowColor: 'rgba(74, 117, 44, 0.25)',
      wallFill: '#578A34',
      wallStroke: '#436E26',
      wallTop: '#6BA443',
      portalColors: ['#29B6F6', '#FF7043'],
      scene: {
        skyTop: '#4DC1F9',
        skyMid: '#70CEFA',
        hillBack: '#97D459',
        hillFront: '#84C443',
        ground: '#578A34',
        treeLeaf: '#5E9B33',
        treeHi: '#6FB23F',
        accent: 'clouds',
      },
    },
    night: {
      label: 'Night',
      isDark: true,
      pageBg: '#121826',
      hudBg: '#1B253A',
      borderBg: '#23304A',
      lightTile: '#334466',
      darkTile: '#2B3A58',
      shadowColor: 'rgba(10, 16, 28, 0.36)',
      wallFill: '#1B253A',
      wallStroke: '#101726',
      wallTop: '#3E5278',
      portalColors: ['#40C4FF', '#FFAB40'],
      scene: {
        skyTop: '#16213B',
        skyMid: '#213154',
        hillBack: '#2D4168',
        hillFront: '#253658',
        ground: '#1B253A',
        treeLeaf: '#1C2C49',
        treeHi: '#273B61',
        accent: 'stars',
      },
    },
    sunset: {
      label: 'Sunset',
      isDark: false,
      pageBg: '#F6ECE8',
      hudBg: '#7A2E52',
      borderBg: '#993D63',
      lightTile: '#F5A26B',
      darkTile: '#EB925B',
      shadowColor: 'rgba(122, 46, 82, 0.24)',
      wallFill: '#7A2E52',
      wallStroke: '#571E3A',
      wallTop: '#B24B75',
      portalColors: ['#4DD0E1', '#FFEE58'],
      scene: {
        skyTop: '#6B2D5C',
        skyMid: '#E66F58',
        hillBack: '#C25566',
        hillFront: '#9E3E5C',
        ground: '#7A2E52',
        treeLeaf: '#692445',
        treeHi: '#853159',
        accent: 'sun',
      },
    },
    desert: {
      label: 'Desert',
      isDark: false,
      pageBg: '#F7F1E1',
      hudBg: '#A67229',
      borderBg: '#C28A38',
      lightTile: '#F2D791',
      darkTile: '#E7C97E',
      shadowColor: 'rgba(145, 98, 32, 0.24)',
      wallFill: '#A67229',
      wallStroke: '#78501A',
      wallTop: '#D19947',
      portalColors: ['#26C6DA', '#EC407A'],
      scene: {
        skyTop: '#5BC2EB',
        skyMid: '#B9E5F5',
        hillBack: '#E8C574',
        hillFront: '#D8B058',
        ground: '#A67229',
        treeLeaf: '#4D9B45',
        treeHi: '#62B858',
        accent: 'desert',
      },
    },
    volcano: {
      label: 'Volcano',
      isDark: true,
      pageBg: '#1A1112',
      hudBg: '#5A1F1B',
      borderBg: '#752923',
      lightTile: '#544042',
      darkTile: '#493739',
      shadowColor: 'rgba(20, 8, 8, 0.38)',
      wallFill: '#332425',
      wallStroke: '#1B1112',
      wallTop: '#A63A29',
      portalColors: ['#00E5FF', '#FFD740'],
      scene: {
        skyTop: '#2E1418',
        skyMid: '#6E2620',
        hillBack: '#4F3335',
        hillFront: '#3C2729',
        ground: '#5A1F1B',
        treeLeaf: '#2E1D1E',
        treeHi: '#7D2E25',
        accent: 'embers',
      },
    },
  };

  // Authentic vibrant Google Snake palettes (clean saturation from head to tail)
  const SNAKE_PALETTES = [
    { id: 'blue', name: 'Classic Blue', head: '#4E7CF6', tail: '#3360E2', nostril: '#2148B8' },
    { id: 'green', name: 'Emerald', head: '#34C759', tail: '#1FA346', nostril: '#11702D' },
    { id: 'purple', name: 'Purple', head: '#A259FF', tail: '#7836D8', nostril: '#541FA6' },
    { id: 'orange', name: 'Orange', head: '#FF8A34', tail: '#E06012', nostril: '#A84205' },
    { id: 'pink', name: 'Pink', head: '#F85C96', tail: '#D43270', nostril: '#9C1C4E' },
    { id: 'teal', name: 'Teal', head: '#1EC2CE', tail: '#1095A3', nostril: '#086773' },
    { id: 'yellow', name: 'Yellow', head: '#FFD02C', tail: '#E6A60A', nostril: '#A87402' },
    { id: 'rainbow', name: 'Rainbow', head: '#FF5252', tail: '#448AFF', nostril: '#37474F', rainbow: true },
  ];

  const FRUITS = ['apple', 'banana', 'cherry', 'strawberry', 'watermelon', 'orange', 'blueberry'];

  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255,
    };
  }

  function lerpColor(hexA, hexB, t) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    const r = Math.round(a.r + (b.r - a.r) * t);
    const g = Math.round(a.g + (b.g - a.g) * t);
    const bl = Math.round(a.b + (b.b - a.b) * t);
    return `rgb(${r}, ${g}, ${bl})`;
  }

  // Crisp flat Google Doodle style fruit drawings
  function drawFruitGraphic(ctx, type, cx, cy, radius) {
    if (!Number.isFinite(radius) || radius <= 0.5) return;
    ctx.save();
    ctx.translate(cx, cy);

    switch (type) {
      case 'banana': {
        ctx.rotate(-0.28);
        ctx.beginPath();
        ctx.moveTo(-radius * 0.86, -radius * 0.2);
        ctx.quadraticCurveTo(0, radius * 1.12, radius * 0.94, -radius * 0.35);
        ctx.quadraticCurveTo(radius * 0.1, radius * 0.36, -radius * 0.86, -radius * 0.2);
        ctx.closePath();
        ctx.fillStyle = '#FFD54F';
        ctx.fill();
        ctx.strokeStyle = '#E0A800';
        ctx.lineWidth = Math.max(1.2, radius * 0.08);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(-radius * 0.45, radius * 0.1);
        ctx.quadraticCurveTo(0, radius * 0.5, radius * 0.52, -radius * 0.05);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = Math.max(1.3, radius * 0.11);
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.fillStyle = '#6D4C41';
        ctx.beginPath();
        ctx.arc(-radius * 0.86, -radius * 0.2, radius * 0.11, 0, Math.PI * 2);
        ctx.arc(radius * 0.94, -radius * 0.35, radius * 0.12, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case 'cherry': {
        ctx.strokeStyle = '#4E8C2A';
        ctx.lineWidth = Math.max(1.8, radius * 0.13);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-radius * 0.36, radius * 0.16);
        ctx.quadraticCurveTo(-radius * 0.15, -radius * 0.65, radius * 0.15, -radius * 0.9);
        ctx.moveTo(radius * 0.38, radius * 0.22);
        ctx.quadraticCurveTo(radius * 0.36, -radius * 0.46, radius * 0.15, -radius * 0.9);
        ctx.stroke();

        ctx.fillStyle = '#65B53B';
        ctx.beginPath();
        ctx.ellipse(radius * 0.4, -radius * 0.72, radius * 0.34, radius * 0.15, 0.32, 0, Math.PI * 2);
        ctx.fill();

        [
          { x: -radius * 0.38, y: radius * 0.36, r: radius * 0.44 },
          { x: radius * 0.36, y: radius * 0.42, r: radius * 0.44 },
        ].forEach((b) => {
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fillStyle = '#D92626';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.28, b.r * 0.22, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.48)';
          ctx.fill();
        });
        break;
      }

      case 'strawberry': {
        ctx.beginPath();
        ctx.moveTo(0, radius * 0.94);
        ctx.bezierCurveTo(radius * 0.96, radius * 0.34, radius * 0.88, -radius * 0.65, 0, -radius * 0.54);
        ctx.bezierCurveTo(-radius * 0.88, -radius * 0.65, -radius * 0.96, radius * 0.34, 0, radius * 0.94);
        ctx.closePath();
        ctx.fillStyle = '#EA3333';
        ctx.fill();

        ctx.fillStyle = '#FFE082';
        [
          [-0.32, -0.08], [0, -0.14], [0.32, -0.08],
          [-0.24, 0.22], [0.06, 0.2], [0.3, 0.24],
          [-0.08, 0.52], [0.14, 0.5],
        ].forEach(([sx, sy]) => {
          ctx.beginPath();
          ctx.ellipse(sx * radius, sy * radius, radius * 0.06, radius * 0.09, 0.15, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.fillStyle = '#4CAF50';
        ctx.beginPath();
        ctx.moveTo(0, -radius * 0.88);
        ctx.lineTo(radius * 0.22, -radius * 0.55);
        ctx.lineTo(radius * 0.58, -radius * 0.62);
        ctx.lineTo(radius * 0.28, -radius * 0.32);
        ctx.lineTo(0, -radius * 0.45);
        ctx.lineTo(-radius * 0.28, -radius * 0.32);
        ctx.lineTo(-radius * 0.58, -radius * 0.62);
        ctx.lineTo(-radius * 0.22, -radius * 0.55);
        ctx.closePath();
        ctx.fill();
        break;
      }

      case 'watermelon': {
        ctx.rotate(-0.2);
        ctx.beginPath();
        ctx.arc(0, -radius * 0.1, radius * 0.94, 0.12 * Math.PI, 0.88 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#2E7D32';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(0, -radius * 0.1, radius * 0.79, 0.13 * Math.PI, 0.87 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#E8F5E9';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(0, -radius * 0.1, radius * 0.71, 0.14 * Math.PI, 0.86 * Math.PI);
        ctx.closePath();
        ctx.fillStyle = '#F44336';
        ctx.fill();

        ctx.fillStyle = '#263238';
        [[-0.28, 0.22], [0, 0.3], [0.28, 0.22], [-0.14, 0.06], [0.14, 0.06]].forEach(([sx, sy]) => {
          ctx.beginPath();
          ctx.ellipse(sx * radius, sy * radius, radius * 0.055, radius * 0.09, 0, 0, Math.PI * 2);
          ctx.fill();
        });
        break;
      }

      case 'orange': {
        ctx.beginPath();
        ctx.arc(0, radius * 0.08, radius * 0.82, 0, Math.PI * 2);
        ctx.fillStyle = '#FB8C00';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(-radius * 0.28, -radius * 0.16, radius * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.36)';
        ctx.fill();

        ctx.fillStyle = '#4CAF50';
        ctx.beginPath();
        ctx.ellipse(radius * 0.28, -radius * 0.76, radius * 0.34, radius * 0.17, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#6D4C41';
        ctx.fillRect(-radius * 0.06, -radius * 0.9, radius * 0.12, radius * 0.24);
        break;
      }

      case 'blueberry': {
        ctx.beginPath();
        ctx.arc(0, radius * 0.06, radius * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = '#3F51B5';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(-radius * 0.24, -radius * 0.18, radius * 0.24, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(197, 202, 233, 0.45)';
        ctx.fill();
        ctx.fillStyle = '#1A237E';
        ctx.beginPath();
        ctx.arc(0, -radius * 0.68, radius * 0.22, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case 'apple':
      default: {
        // Authentic Google Snake glossy bright red apple
        ctx.beginPath();
        ctx.moveTo(0, -radius * 0.56);
        ctx.bezierCurveTo(radius * 0.6, -radius * 0.94, radius * 1.08, -radius * 0.2, radius * 0.78, radius * 0.52);
        ctx.bezierCurveTo(radius * 0.54, radius * 0.98, radius * 0.16, radius * 0.94, 0, radius * 0.8);
        ctx.bezierCurveTo(-radius * 0.16, radius * 0.94, -radius * 0.54, radius * 0.98, -radius * 0.78, radius * 0.52);
        ctx.bezierCurveTo(-radius * 1.08, -radius * 0.2, -radius * 0.6, -radius * 0.94, 0, -radius * 0.56);
        ctx.closePath();
        ctx.fillStyle = '#E7471D';
        ctx.fill();

        // Subtle deeper red lower-right crescent
        ctx.beginPath();
        ctx.arc(radius * 0.14, radius * 0.16, radius * 0.62, -0.15, Math.PI * 0.68);
        ctx.strokeStyle = 'rgba(170, 22, 0, 0.18)';
        ctx.lineWidth = radius * 0.24;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Crisp Google Doodle white-pink specular highlight
        ctx.beginPath();
        ctx.ellipse(-radius * 0.35, -radius * 0.15, radius * 0.16, radius * 0.29, -0.38, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
        ctx.fill();

        // Curved woody stem
        ctx.strokeStyle = '#795548';
        ctx.lineWidth = Math.max(2, radius * 0.17);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, -radius * 0.5);
        ctx.quadraticCurveTo(radius * 0.04, -radius * 0.82, radius * 0.16, -radius * 0.98);
        ctx.stroke();

        // Vibrant Google leaf
        ctx.fillStyle = '#5BB73B';
        ctx.beginPath();
        ctx.ellipse(radius * 0.38, -radius * 0.79, radius * 0.36, radius * 0.18, -0.38, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
    }

    ctx.restore();
  }

  // Draws the iconic Google Snake flat vector scenery inside the 300x270 Sky Card
  function drawMenuScene(canvas, state, nowMs) {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const w = 300;
    const h = 270;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const theme = THEMES[state.settings.theme] || THEMES.day;
    const sc = theme.scene;
    const palette = SNAKE_PALETTES.find((p) => p.id === state.settings.color) || SNAKE_PALETTES[0];
    const isWon = state.status === 'won';
    const isOver = state.status === 'gameover';

    // Sky backdrop matching the active Theme!
    const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.78);
    if (isWon) {
      skyGrad.addColorStop(0, '#FFB300');
      skyGrad.addColorStop(1, '#FFE082');
    } else {
      skyGrad.addColorStop(0, sc.skyTop);
      skyGrad.addColorStop(1, sc.skyMid);
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    // Theme-specific sky accents (clouds, starry moonlit night, sunset sun, or volcano embers)
    if (sc.accent === 'stars' && !isWon) {
      // Twinkling night stars + crescent moon
      const starCoords = [
        [28, 30], [72, 22], [148, 28], [228, 24], [268, 48],
        [44, 78], [192, 62], [254, 96], [110, 108], [22, 128],
      ];
      starCoords.forEach(([sx, sy], i) => {
        const tw = 0.45 + 0.55 * Math.sin(nowMs * 0.004 + i * 1.3);
        ctx.fillStyle = `rgba(255, 250, 220, ${tw.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, i % 3 === 0 ? 1.8 : 1.2, 0, Math.PI * 2);
        ctx.fill();
      });
      // Crescent moon
      ctx.fillStyle = '#FFF59D';
      ctx.beginPath();
      ctx.arc(258, 42, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = sc.skyTop;
      ctx.beginPath();
      ctx.arc(264, 38, 12, 0, Math.PI * 2);
      ctx.fill();
    } else if (sc.accent === 'sun' && !isWon) {
      ctx.fillStyle = 'rgba(255, 224, 130, 0.78)';
      ctx.beginPath();
      ctx.arc(150, 166, 36, 0, Math.PI * 2);
      ctx.fill();
    } else if (sc.accent === 'embers' && !isWon) {
      for (let i = 0; i < 8; i++) {
        const ey = 185 - ((nowMs * 0.03 + i * 29) % 150);
        const ex = 26 + i * 36 + Math.sin(nowMs * 0.003 + i) * 8;
        ctx.fillStyle = 'rgba(255, 138, 61, 0.65)';
        ctx.beginPath();
        ctx.arc(ex, ey, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Soft flat drifting Google Doodle clouds
      const drift1 = ((nowMs * 0.008) % (w + 90)) - 45;
      const drift2 = (((nowMs * 0.005) + 165) % (w + 90)) - 45;
      const drawCloud = (cx, cy, s) => {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
        ctx.beginPath();
        ctx.arc(cx, cy, 14 * s, 0, Math.PI * 2);
        ctx.arc(cx + 14 * s, cy - 4 * s, 17 * s, 0, Math.PI * 2);
        ctx.arc(cx + 30 * s, cy, 13 * s, 0, Math.PI * 2);
        ctx.fill();
      };
      drawCloud(drift1, 46, 0.85);
      drawCloud(drift2, 118, 0.72);
    }

    // Distant rolling hill matching theme
    ctx.fillStyle = sc.hillBack;
    ctx.beginPath();
    ctx.moveTo(0, 198);
    ctx.quadraticCurveTo(80, 152, 172, 184);
    ctx.quadraticCurveTo(245, 208, 300, 170);
    ctx.lineTo(300, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Theme-styled trees (or desert cacti!)
    if (sc.accent === 'desert') {
      const drawCactus = (tx, ty, s) => {
        ctx.fillStyle = sc.treeLeaf;
        ctx.beginPath();
        ctx.roundRect(tx - 4 * s, ty - 18 * s, 8 * s, 26 * s, 4 * s);
        ctx.roundRect(tx - 12 * s, ty - 12 * s, 9 * s, 5 * s, 2.5 * s);
        ctx.roundRect(tx - 12 * s, ty - 18 * s, 5 * s, 10 * s, 2.5 * s);
        ctx.roundRect(tx + 3 * s, ty - 9 * s, 9 * s, 5 * s, 2.5 * s);
        ctx.roundRect(tx + 7 * s, ty - 15 * s, 5 * s, 10 * s, 2.5 * s);
        ctx.fill();
      };
      drawCactus(34, 178, 0.9);
      drawCactus(264, 180, 0.82);
    } else {
      const drawTree = (tx, ty, scale) => {
        ctx.fillStyle = '#5D4037';
        ctx.fillRect(tx - 2.5 * scale, ty, 5 * scale, 16 * scale);
        ctx.fillStyle = sc.treeLeaf;
        ctx.beginPath();
        ctx.arc(tx, ty - 6 * scale, 12 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = sc.treeHi;
        ctx.beginPath();
        ctx.arc(tx - 3 * scale, ty - 9 * scale, 7 * scale, 0, Math.PI * 2);
        ctx.fill();
      };
      drawTree(34, 170, 0.92);
      drawTree(264, 174, 0.84);
    }

    // Front vibrant hill matching theme
    ctx.fillStyle = sc.hillFront;
    ctx.beginPath();
    ctx.moveTo(0, 206);
    ctx.quadraticCurveTo(148, 172, 300, 210);
    ctx.lineTo(300, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Foreground ground strip matching theme
    ctx.fillStyle = sc.ground;
    ctx.fillRect(0, 246, w, 24);

    // Cute coiled Google Snake character resting on the hill
    const snakeHeadColor = palette.rainbow
      ? `hsl(${(nowMs * 0.04) % 360}, 82%, 56%)`
      : palette.head;
    const snakeTailColor = palette.rainbow
      ? `hsl(${(nowMs * 0.04 + 120) % 360}, 82%, 52%)`
      : palette.tail;

    // Snake shadow on hill
    ctx.fillStyle = theme.shadowColor;
    ctx.beginPath();
    ctx.ellipse(130, 238, 76, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Snake coiled tube
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 26;
    const grad = ctx.createLinearGradient(58, 224, 194, 214);
    grad.addColorStop(0, snakeTailColor);
    grad.addColorStop(1, snakeHeadColor);
    ctx.strokeStyle = grad;
    ctx.beginPath();
    ctx.moveTo(64, 228);
    ctx.bezierCurveTo(96, 228, 110, 208, 138, 212);
    ctx.bezierCurveTo(162, 215, 168, 226, 188, 222);
    ctx.stroke();

    // Snake head on right
    const hx = 192;
    const hy = 221;

    // Periodic playful forked tongue flick on menu snake (when not dizzy/game over)
    if (!isOver) {
      const cycle = nowMs % 3200;
      if (cycle < 420) {
        const p = cycle / 420;
        const ext = p < 0.25 ? p / 0.25 : p > 0.72 ? (1 - p) / 0.28 : 1;
        const wiggle = Math.sin(p * Math.PI * 5) * 2.6 * ext;
        const tx = hx + 14;
        const tipX = tx + 13 * ext;
        ctx.strokeStyle = '#EF3B56';
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(tx, hy);
        ctx.quadraticCurveTo(tx + 6 * ext, hy + wiggle * 0.5, tipX, hy + wiggle);
        ctx.lineTo(tipX + 4 * ext, hy + wiggle - 3.2 * ext);
        ctx.moveTo(tipX, hy + wiggle);
        ctx.lineTo(tipX + 4 * ext, hy + wiggle + 3.2 * ext);
        ctx.stroke();
      }
    } else {
      // Cute knocked-out side tongue on Game Over menu snake
      ctx.fillStyle = '#EF3B56';
      ctx.beginPath();
      ctx.ellipse(hx + 14, hy + 5, 5.5, 3.2, 0.35, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = snakeHeadColor;
    ctx.beginPath();
    ctx.ellipse(hx, hy, 16, 14, -0.06, 0, Math.PI * 2);
    ctx.fill();

    // Bulging Google Snake eye sockets
    const blink = (nowMs % 3400) > 3260;
    [
      { ex: hx - 2, ey: hy - 10 },
      { ex: hx - 2, ey: hy + 10 },
    ].forEach(({ ex, ey }) => {
      ctx.fillStyle = snakeHeadColor;
      ctx.beginPath();
      ctx.arc(ex, ey, 8.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex, ey, 6.2, 0, Math.PI * 2);
      ctx.fill();

      if (isOver) {
        ctx.strokeStyle = '#1E2430';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ex - 3, ey - 3);
        ctx.lineTo(ex + 3, ey + 3);
        ctx.moveTo(ex + 3, ey - 3);
        ctx.lineTo(ex - 3, ey + 3);
        ctx.stroke();
      } else if (blink) {
        ctx.strokeStyle = '#1E2430';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ex - 3.5, ey);
        ctx.lineTo(ex + 3.5, ey);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#1C2230';
        ctx.beginPath();
        ctx.arc(ex + 2, ey, 3.3, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Nostrils
    ctx.fillStyle = palette.nostril;
    ctx.beginPath();
    ctx.arc(hx + 10, hy - 3.2, 1.5, 0, Math.PI * 2);
    ctx.arc(hx + 10, hy + 3.2, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Dizzy 4-point cartoon stars on Game Over
    if (isOver) {
      for (let i = 0; i < 3; i++) {
        const a = nowMs * 0.0055 + (i * Math.PI * 2) / 3;
        const sx = hx + Math.cos(a) * 19;
        const sy = hy - 22 + Math.sin(a) * 5.5;
        drawFourPointStar(ctx, sx, sy, 5.2, '#FFD43B', '#FFF9C4');
      }
    }
    ctx.restore();

    // Fruit resting on the grass right in front of the snake
    const fruitType = state.settings.fruit === 'random' ? 'apple' : state.settings.fruit;
    ctx.fillStyle = theme.shadowColor;
    ctx.beginPath();
    ctx.ellipse(234, 236, 13, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    drawFruitGraphic(ctx, fruitType, 234, 223 + Math.sin(nowMs * 0.004) * 1.4, 15);
  }

  function drawFourPointStar(ctx, cx, cy, outerR, fill, innerFill) {
    const innerR = outerR * 0.36;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / 4;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (innerFill) {
      ctx.beginPath();
      ctx.arc(0, 0, innerR * 0.65, 0, Math.PI * 2);
      ctx.fillStyle = innerFill;
      ctx.fill();
    }
    ctx.restore();
  }

  class SnakeRenderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.cellSize = 32;
      this.cols = 17;
      this.rows = 15;
      this.dpr = window.devicePixelRatio || 1;
      this.isBlinking = false;
      this.nextBlinkAt = 2400;
      this.mouthOpen = 0;
      this.visualHeadAngle = 0;
      this.tongueStartAt = -9999;
      this.nextTongueAt = 1200;
    }

    resetVisualState() {
      this.mouthOpen = 0;
      this.visualHeadAngle = 0;
      this.tongueStartAt = -9999;
      this.nextTongueAt = performance.now() + 900 + Math.random() * 900;
    }

    resize(cols, rows, cellSize) {
      this.cols = cols;
      this.rows = rows;
      this.cellSize = cellSize;
      this.dpr = window.devicePixelRatio || 1;

      const width = cols * cellSize;
      const height = rows * cellSize;
      this.canvas.style.width = `${width}px`;
      this.canvas.style.height = `${height}px`;
      this.canvas.width = Math.round(width * this.dpr);
      this.canvas.height = Math.round(height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    getTheme(themeId) {
      return THEMES[themeId] || THEMES.day;
    }

    getPalette(paletteId) {
      return SNAKE_PALETTES.find((p) => p.id === paletteId) || SNAKE_PALETTES[0];
    }

    render(state, nowMs) {
      const ctx = this.ctx;
      const theme = this.getTheme(state.settings.theme);
      const palette = this.getPalette(state.settings.color);

      if (nowMs > this.nextBlinkAt) {
        this.isBlinking = true;
        if (nowMs > this.nextBlinkAt + 125) {
          this.isBlinking = false;
          this.nextBlinkAt = nowMs + 2200 + Math.random() * 2600;
        }
      }

      ctx.save();

      if (state.shakeTime > 0) {
        const decay = Math.min(1, state.shakeTime / 260);
        const crashDir = state.crashInfo ? state.crashInfo.dir : { x: 1, y: 0 };
        const osc = Math.sin(nowMs * 0.095) * decay * 6.5;
        const jitter = (Math.random() - 0.5) * 2.5 * decay;
        const dx = crashDir.x * osc + (crashDir.y !== 0 ? jitter : 0);
        const dy = crashDir.y * osc + (crashDir.x !== 0 ? jitter : 0);
        ctx.translate(dx, dy);
      }

      this.drawBoard(ctx, theme);
      this.drawWalls(ctx, state.walls, theme);
      this.drawFoods(ctx, state.foods, state.settings.mode, theme, nowMs);
      this.drawSnake(ctx, state, palette, theme, nowMs);
      this.drawCrashEffects(ctx, state, nowMs);
      this.drawParticles(ctx, state.particles);

      ctx.restore();
    }

    drawBoard(ctx, theme) {
      const cs = this.cellSize;
      const w = this.cols * cs;
      const h = this.rows * cs;

      ctx.fillStyle = theme.lightTile;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = theme.darkTile;
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          if ((r + c) % 2 === 1) {
            ctx.fillRect(c * cs, r * cs, cs, cs);
          }
        }
      }

      // Authentic Google Snake subtle shadow lip along top edge of playfield
      ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
      ctx.fillRect(0, 0, w, Math.max(3, cs * 0.1));
    }

    drawWalls(ctx, walls, theme) {
      if (!walls || walls.length === 0) return;
      const cs = this.cellSize;
      const pad = Math.max(1.5, cs * 0.05);
      const rad = Math.max(4, cs * 0.18);

      for (const wall of walls) {
        const x = wall.x * cs + pad;
        const y = wall.y * cs + pad;
        const w = cs - pad * 2;
        const h = cs - pad * 2;

        ctx.fillStyle = theme.shadowColor;
        this.roundRect(ctx, x, y + cs * 0.08, w, h, rad);
        ctx.fill();

        ctx.fillStyle = theme.wallFill;
        this.roundRect(ctx, x, y, w, h, rad);
        ctx.fill();

        ctx.fillStyle = theme.wallTop;
        this.roundRect(ctx, x + 2, y + 2, w - 4, h * 0.52, rad * 0.72);
        ctx.fill();

        ctx.strokeStyle = theme.wallStroke;
        ctx.lineWidth = Math.max(1.2, cs * 0.045);
        this.roundRect(ctx, x, y, w, h, rad);
        ctx.stroke();
      }
    }

    drawFoods(ctx, foods, mode, theme, nowMs) {
      const cs = this.cellSize;
      const bob = Math.sin(nowMs * 0.0052) * (cs * 0.04);
      const pulse = 1 + Math.sin(nowMs * 0.0052) * 0.03;

      foods.forEach((food, idx) => {
        const cx = (food.x + 0.5) * cs;
        const cy = (food.y + 0.5) * cs;

        if (mode === 'portal') {
          const portalColor = theme.portalColors[idx % theme.portalColors.length];
          const ringR = cs * (0.43 + Math.sin(nowMs * 0.007 + idx * Math.PI) * 0.035);
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = portalColor;
          ctx.lineWidth = Math.max(2.5, cs * 0.1);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(cx, cy, ringR * 0.72, nowMs * 0.004, nowMs * 0.004 + Math.PI * 1.4);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
          ctx.lineWidth = Math.max(1.5, cs * 0.05);
          ctx.stroke();
          ctx.restore();
        }

        // Authentic flat olive ground shadow
        ctx.fillStyle = theme.shadowColor;
        ctx.beginPath();
        ctx.ellipse(cx, cy + cs * 0.35, cs * 0.29, cs * 0.1, 0, 0, Math.PI * 2);
        ctx.fill();

        const age = Math.max(0, nowMs - (food.spawnedAt || 0));
        const popScale = age < 160 ? Math.min(1, 0.3 + (age / 160) * 0.7) : 1;

        drawFruitGraphic(ctx, food.fruit, cx, cy + bob, cs * 0.41 * pulse * popScale);
      });
    }

    getInterpolatedPoints(state) {
      const cs = this.cellSize;
      const segs = state.segments;
      const prev = state.prevSegments;
      const t = state.status === 'playing' ? Math.max(0, Math.min(1, state.moveProgress)) : 1;

      const points = [];
      for (let i = 0; i < segs.length; i++) {
        const curr = segs[i];
        const p = prev[i] || curr;
        const dx = curr.x - p.x;
        const dy = curr.y - p.y;

        if (Math.abs(dx) + Math.abs(dy) > 1) {
          points.push({
            x: (curr.x + 0.5) * cs,
            y: (curr.y + 0.5) * cs,
            curr,
            prev: curr,
            jumped: true,
          });
        } else {
          points.push({
            x: (p.x + dx * t + 0.5) * cs,
            y: (p.y + dy * t + 0.5) * cs,
            curr,
            prev: p,
            jumped: false,
          });
        }
      }
      return points;
    }

    getCornerPivot(ptTailSide, ptHeadSide) {
      const c = ptTailSide.curr;
      const pA = ptTailSide.prev;
      const pB = ptHeadSide.curr;
      if (ptTailSide.jumped || ptHeadSide.jumped) return null;
      if (ptHeadSide.prev.x !== c.x || ptHeadSide.prev.y !== c.y) return null;
      const distA = Math.abs(c.x - pA.x) + Math.abs(c.y - pA.y);
      const distB = Math.abs(pB.x - c.x) + Math.abs(pB.y - c.y);
      if (distA !== 1 || distB !== 1) return null;
      if (pA.x === pB.x || pA.y === pB.y) return null;
      const cs = this.cellSize;
      return { x: (c.x + 0.5) * cs, y: (c.y + 0.5) * cs };
    }

    drawSnake(ctx, state, palette, theme, nowMs) {
      const segs = state.segments;
      if (!segs || segs.length === 0) return;

      const cs = this.cellSize;
      const points = this.getInterpolatedPoints(state);
      const baseRadius = cs * 0.415; // Plump iconic Google Snake thickness

      // Compute authentic Google Snake Wall-Hit / Self-Hit bonk & recoil physics
      const crash = state.status === 'gameover' ? state.crashInfo : null;
      const crashElapsed = crash ? Math.max(0, nowMs - crash.at) : -1;
      let headBumpX = 0;
      let headBumpY = 0;
      let headScaleX = 1;
      let headScaleY = 1;

      if (crash && crashElapsed >= 0) {
        const cDir = crash.dir || state.direction;
        if (crashElapsed < 115) {
          // Phase 1: Slam into wall / body & cartoon squish!
          const p = Math.sin((crashElapsed / 115) * Math.PI * 0.5);
          const slam = (crash.type === 'wall' ? 0.14 : 0.2) * cs * p;
          headBumpX = cDir.x * slam;
          headBumpY = cDir.y * slam;
          headScaleX = 1 - (crash.type === 'wall' ? 0.26 : 0.2) * p;
          headScaleY = 1 + (crash.type === 'wall' ? 0.28 : 0.2) * p;
        } else if (crashElapsed < 440) {
          // Phase 2: Elastic spring recoil bounce back!
          const t = (crashElapsed - 115) / 325;
          const spring = Math.exp(-t * 4.2) * Math.cos(t * Math.PI * 2.5);
          const offset = (-0.24 * cs) * (1 - Math.exp(-t * 6)) + spring * 0.34 * cs;
          headBumpX = cDir.x * offset;
          headBumpY = cDir.y * offset;
          headScaleX = 1 - spring * 0.14;
          headScaleY = 1 + spring * 0.14;
        } else {
          // Phase 3: Settled slightly recoiled & gentle dizzy shiver
          const shiver = Math.sin(crashElapsed * 0.022) * 0.025 * cs;
          headBumpX = cDir.x * (-0.16 * cs) + (-cDir.y) * shiver;
          headBumpY = cDir.y * (-0.16 * cs) + cDir.x * shiver;
        }

        // Apply subtle accordion compression / self-hit body flinch to body segments!
        for (let i = 0; i < points.length; i++) {
          if (i === 0) {
            points[0].x += headBumpX;
            points[0].y += headBumpY;
          } else if (i <= 4 && crashElapsed < 420) {
            const wave = Math.exp(-crashElapsed * 0.008) * Math.sin(crashElapsed * 0.035 - i * 0.7);
            const falloff = (5 - i) / 5;
            points[i].x += cDir.x * wave * cs * 0.08 * falloff;
            points[i].y += cDir.y * wave * cs * 0.08 * falloff;
          }

          // Self-hit: make the bitten segment & neighbors visibly flinch outward!
          if (crash.type === 'self' && crash.hitIndex >= 0 && crashElapsed < 420) {
            const segDist = Math.abs(i - crash.hitIndex);
            if (segDist <= 2) {
              const flinch = Math.exp(-crashElapsed * 0.009) * Math.sin((crashElapsed / 420) * Math.PI * 2.5);
              const strength = (1 - segDist * 0.32) * cs * 0.18 * flinch;
              points[i].x += cDir.x * strength;
              points[i].y += cDir.y * strength;
            }
          }
        }
      }

      // Subtle gulp bulge traveling briefly down the neck right after chomping an apple
      const sinceEat = nowMs - (state.lastEatTime || -9999);
      const gulpActive = sinceEat >= 0 && sinceEat < 280;
      const gulpIdx = gulpActive ? (sinceEat / 280) * 2.2 : -10;

      const runs = [];
      let currentRun = [points[0]];
      for (let i = 1; i < points.length; i++) {
        const headSide = points[i - 1];
        const tailSide = points[i];
        const dist = Math.hypot(tailSide.x - headSide.x, tailSide.y - headSide.y);
        if (dist > cs * 1.5 || tailSide.jumped || headSide.jumped) {
          runs.push(currentRun);
          currentRun = [tailSide];
        } else {
          const pivot = this.getCornerPivot(tailSide, headSide);
          if (pivot) currentRun.push(pivot);
          currentRun.push(tailSide);
        }
      }
      runs.push(currentRun);

      // Authentic flat translucent olive body shadow
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = theme.shadowColor;
      ctx.lineWidth = baseRadius * 1.92;
      for (const run of runs) {
        if (run.length === 1) {
          ctx.beginPath();
          ctx.arc(run[0].x, run[0].y + cs * 0.09, baseRadius * 0.96, 0, Math.PI * 2);
          ctx.fillStyle = theme.shadowColor;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(run[0].x, run[0].y + cs * 0.09);
          for (let i = 1; i < run.length; i++) {
            ctx.lineTo(run[i].x, run[i].y + cs * 0.09);
          }
          ctx.stroke();
        }
      }
      ctx.restore();

      const total = points.length;
      const getRadiusAt = (idx) => {
        const fromTail = total - 1 - idx;
        let taper = 1;
        if (fromTail <= 0) taper = 0.65;
        else if (fromTail === 1) taper = 0.82;
        else if (fromTail === 2) taper = 0.93;

        let gulpBoost = 1;
        if (gulpActive) {
          const d = Math.abs(idx - gulpIdx);
          if (d < 1.1) gulpBoost = 1 + (1 - d / 1.1) * 0.15;
        }
        // Self-hit bruise/flinch bulge on the bitten segment
        if (crash && crash.type === 'self' && crash.hitIndex >= 0 && crashElapsed < 360) {
          const d = Math.abs(idx - crash.hitIndex);
          if (d < 1.5) {
            const bump = Math.sin((crashElapsed / 360) * Math.PI) * (1 - d / 1.5);
            gulpBoost += bump * 0.22;
          }
        }
        return baseRadius * taper * gulpBoost;
      };

      const getColor = (idxFloat) => {
        if (palette.rainbow) {
          return `hsl(${(idxFloat * 18 - nowMs * 0.05) % 360}, 85%, 56%)`;
        }
        const ratio = total > 1 ? Math.max(0, Math.min(1, idxFloat / (total - 1))) : 0;
        return lerpColor(palette.head, palette.tail, ratio);
      };

      const drawTaperedSpan = (a, b, idxStart, idxEnd, rStart, rEnd) => {
        const steps = 8;
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const sx = a.x + (b.x - a.x) * u;
          const sy = a.y + (b.y - a.y) * u;
          const sr = rStart + (rEnd - rStart) * u;
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fillStyle = getColor(idxStart + (idxEnd - idxStart) * u);
          ctx.fill();
        }
      };

      for (let i = total - 1; i >= 0; i--) {
        const pt = points[i];
        const rCurr = getRadiusAt(i);

        if (i > 0) {
          const prevPt = points[i - 1];
          const dist = Math.hypot(prevPt.x - pt.x, prevPt.y - pt.y);
          if (dist <= cs * 1.5 && !pt.jumped && !prevPt.jumped) {
            const pivot = this.getCornerPivot(pt, prevPt);
            const rPrev = getRadiusAt(i - 1);
            const needsSubstep = Math.abs(rPrev - rCurr) > 0.25 || palette.rainbow;

            if (pivot) {
              if (needsSubstep) {
                const len1 = Math.hypot(pivot.x - pt.x, pivot.y - pt.y);
                const len2 = Math.hypot(prevPt.x - pivot.x, prevPt.y - pivot.y);
                const frac = len1 + len2 > 0 ? len1 / (len1 + len2) : 0.5;
                const rMid = rCurr + (rPrev - rCurr) * frac;
                const idxMid = i - frac;
                drawTaperedSpan(pt, pivot, i, idxMid, rCurr, rMid);
                drawTaperedSpan(pivot, prevPt, idxMid, i - 1, rMid, rPrev);
              } else {
                ctx.beginPath();
                ctx.moveTo(pt.x, pt.y);
                ctx.lineTo(pivot.x, pivot.y);
                ctx.lineTo(prevPt.x, prevPt.y);
                ctx.strokeStyle = getColor(i - 0.5);
                ctx.lineWidth = rCurr * 2;
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.stroke();
              }
            } else if (needsSubstep) {
              drawTaperedSpan(pt, prevPt, i, i - 1, rCurr, rPrev);
            } else {
              ctx.beginPath();
              ctx.moveTo(pt.x, pt.y);
              ctx.lineTo(prevPt.x, prevPt.y);
              ctx.strokeStyle = getColor(i - 0.5);
              ctx.lineWidth = rCurr * 2;
              ctx.lineCap = 'round';
              ctx.stroke();
            }
          }
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, rCurr, 0, Math.PI * 2);
        ctx.fillStyle = getColor(i);
        ctx.fill();
      }

      // Draw iconic Google Snake Head with smooth pivot, tongue flicks, chomp mouth & crash face!
      const head = points[0];
      const dir = crash ? (crash.dir || state.direction) : state.direction;
      let targetAngle = Math.atan2(dir.y, dir.x);

      // Subtle instant visual anticipation toward queued turn direction
      if (state.status === 'playing' && state.directionQueue.length > 0) {
        const queued = state.directionQueue[0];
        const qAngle = Math.atan2(queued.y, queued.x);
        let qDiff = qAngle - targetAngle;
        while (qDiff > Math.PI) qDiff -= Math.PI * 2;
        while (qDiff < -Math.PI) qDiff += Math.PI * 2;
        targetAngle += qDiff * 0.2 * Math.max(0.2, state.moveProgress);
      }

      // Smoothly pivot head angle around corners (Google Snake decoupled head smoothness)
      if (state.status === 'ready' || state.status === 'menu') {
        this.visualHeadAngle = targetAngle;
      } else {
        let aDiff = targetAngle - this.visualHeadAngle;
        while (aDiff > Math.PI) aDiff -= Math.PI * 2;
        while (aDiff < -Math.PI) aDiff += Math.PI * 2;
        this.visualHeadAngle += aDiff * 0.42;
      }
      const angle = this.visualHeadAngle;

      const headColor = palette.rainbow
        ? `hsl(${(-nowMs * 0.05) % 360}, 85%, 56%)`
        : palette.head;

      // Locate nearest apple for eye tracking and chomp mouth trigger
      let nearestFood = null;
      let nearestDist = Infinity;
      for (const food of state.foods) {
        const fx = (food.x + 0.5) * cs;
        const fy = (food.y + 0.5) * cs;
        const d = Math.hypot(fx - head.x, fy - head.y);
        if (d < nearestDist) {
          nearestDist = d;
          nearestFood = { x: fx, y: fy };
        }
      }

      // Open mouth wide when approaching an apple in front of the snout!
      let targetMouth = 0;
      if (nearestFood && state.status === 'playing' && nearestDist < cs * 2.35) {
        const toFoodX = (nearestFood.x - head.x) / Math.max(1, nearestDist);
        const toFoodY = (nearestFood.y - head.y) / Math.max(1, nearestDist);
        const alignment = toFoodX * dir.x + toFoodY * dir.y;
        if (alignment > 0.25) {
          targetMouth = Math.min(1, (2.35 - nearestDist / cs) / 1.35);
        }
      }
      const chompSnap = sinceEat >= 0 && sinceEat < 110;
      if (chompSnap) {
        this.mouthOpen *= 0.35;
      } else {
        this.mouthOpen += (targetMouth - this.mouthOpen) * 0.3;
      }

      // Schedule periodic playful Google Snake tongue flicks while alive
      const canFlickTongue = (state.status === 'playing' || state.status === 'ready') && this.mouthOpen < 0.08;
      if (canFlickTongue && nowMs >= this.nextTongueAt) {
        this.tongueStartAt = nowMs;
        this.nextTongueAt = nowMs + 1750 + Math.random() * 1900;
      }
      const tongueDuration = 430;
      const tongueElapsed = nowMs - this.tongueStartAt;
      const tongueActive = canFlickTongue && tongueElapsed >= 0 && tongueElapsed < tongueDuration;

      // Subtle satisfied cheek puff right after chomping an apple
      const chompCheek = sinceEat >= 0 && sinceEat < 150
        ? Math.sin((sinceEat / 150) * Math.PI) * 0.1
        : 0;

      ctx.save();
      ctx.translate(head.x, head.y);
      ctx.rotate(angle);
      ctx.scale(headScaleX, headScaleY + chompCheek);

      // 1. Iconic Google Snake Flicking Forked Tongue (slides out, wiggles, retracts!)
      if (tongueActive) {
        const p = tongueElapsed / tongueDuration;
        const ext = p < 0.24 ? p / 0.24 : p > 0.72 ? (1 - p) / 0.28 : 1;
        const wiggle = Math.sin(p * Math.PI * 5) * cs * 0.11 * ext;
        const startX = baseRadius * 0.88;
        const len = cs * 0.5 * ext;
        const tipX = startX + len;
        const forkLen = cs * 0.14 * ext;
        const forkSpread = cs * 0.11 * ext;

        ctx.strokeStyle = '#EF3B56';
        ctx.lineWidth = Math.max(2.2, cs * 0.082);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(startX, 0);
        ctx.quadraticCurveTo(startX + len * 0.5, wiggle * 0.55, tipX, wiggle);
        ctx.lineTo(tipX + forkLen, wiggle - forkSpread);
        ctx.moveTo(tipX, wiggle);
        ctx.lineTo(tipX + forkLen, wiggle + forkSpread);
        ctx.stroke();
      } else if (state.status === 'gameover' && crashElapsed > 160) {
        // Cute knocked-out droopy tongue poking gently out the side after bonking
        const droopP = Math.min(1, (crashElapsed - 160) / 140);
        ctx.fillStyle = '#EF3B56';
        ctx.beginPath();
        ctx.ellipse(
          baseRadius * (0.85 + 0.18 * droopP),
          baseRadius * 0.34,
          baseRadius * 0.32 * droopP,
          baseRadius * 0.18 * droopP,
          0.42,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      // 2. Plump sculpted Google Snake head
      ctx.beginPath();
      ctx.ellipse(cs * 0.08, 0, baseRadius * 1.12, baseRadius * 1.02, 0, 0, Math.PI * 2);
      ctx.fillStyle = headColor;
      ctx.fill();

      // 3. Wide-Open Apple Chomp Mouth OR Nostrils
      if (this.mouthOpen > 0.06 && state.status === 'playing') {
        const m = this.mouthOpen;
        const mouthX = baseRadius * 0.62;
        const mouthRx = baseRadius * (0.42 + m * 0.28);
        const mouthRy = baseRadius * (0.28 + m * 0.46);

        ctx.beginPath();
        ctx.ellipse(mouthX, 0, mouthRx, mouthRy, 0, -Math.PI * 0.65, Math.PI * 0.65);
        ctx.closePath();
        ctx.fillStyle = '#801725';
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(mouthX + mouthRx * 0.16, 0, mouthRx * 0.56, mouthRy * 0.52, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#F06277';
        ctx.fill();
      } else {
        ctx.fillStyle = palette.nostril;
        ctx.beginPath();
        ctx.ellipse(baseRadius * 0.72, -baseRadius * 0.24, Math.max(1.5, cs * 0.052), Math.max(1.2, cs * 0.038), 0.2, 0, Math.PI * 2);
        ctx.ellipse(baseRadius * 0.72, baseRadius * 0.24, Math.max(1.5, cs * 0.052), Math.max(1.2, cs * 0.038), -0.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Signature Bulging Google Snake Eye Sockets & Expressive Eyes
      const eyeOffsetX = baseRadius * 0.05;
      const eyeOffsetY = baseRadius * 0.66;
      const isShockPhase = state.status === 'gameover' && crashElapsed >= 0 && crashElapsed < 145;
      const socketRadius = baseRadius * (isShockPhase ? 0.56 : 0.5);
      const eyeRadius = baseRadius * (isShockPhase ? 0.46 : 0.39);

      let lookLocalX = eyeRadius * 0.3;
      let lookLocalY = 0;
      if (nearestFood) {
        const worldAngle = Math.atan2(nearestFood.y - head.y, nearestFood.x - head.x);
        const relAngle = worldAngle - angle;
        lookLocalX = Math.cos(relAngle) * eyeRadius * 0.34;
        lookLocalY = Math.sin(relAngle) * eyeRadius * 0.34;
      }

      [-1, 1].forEach((side) => {
        const ex = eyeOffsetX;
        const ey = side * eyeOffsetY;

        ctx.beginPath();
        ctx.arc(ex, ey, socketRadius, 0, Math.PI * 2);
        ctx.fillStyle = headColor;
        ctx.fill();

        if (isShockPhase) {
          // Instant impact SHOCK eyes: wide white eyes with tiny startled pinprick pupils!
          ctx.beginPath();
          ctx.arc(ex, ey, eyeRadius, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(ex + eyeRadius * 0.14, ey, eyeRadius * 0.26, 0, Math.PI * 2);
          ctx.fillStyle = '#1A233A';
          ctx.fill();
        } else if (state.status === 'gameover') {
          // Knocked-out dizzy X eyes
          ctx.beginPath();
          ctx.arc(ex, ey, eyeRadius, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();

          const xSize = eyeRadius * 0.46;
          ctx.strokeStyle = '#1C2230';
          ctx.lineWidth = Math.max(2, cs * 0.068);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(ex - xSize, ey - xSize);
          ctx.lineTo(ex + xSize, ey + xSize);
          ctx.moveTo(ex + xSize, ey - xSize);
          ctx.lineTo(ex - xSize, ey + xSize);
          ctx.stroke();
        } else if (chompSnap) {
          // Happy "^ ^" chew squint right as the apple crunches!
          ctx.strokeStyle = '#1C2230';
          ctx.lineWidth = Math.max(2.2, cs * 0.07);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(ex, ey, eyeRadius * 0.45, -Math.PI * 0.45, Math.PI * 0.45);
          ctx.stroke();
        } else if (this.isBlinking && this.mouthOpen < 0.2) {
          ctx.strokeStyle = '#1C2230';
          ctx.lineWidth = Math.max(2, cs * 0.065);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(ex - eyeRadius * 0.5, ey);
          ctx.lineTo(ex + eyeRadius * 0.5, ey);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(ex, ey, eyeRadius, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(ex + lookLocalX, ey + lookLocalY, eyeRadius * 0.56, 0, Math.PI * 2);
          ctx.fillStyle = '#1A233A';
          ctx.fill();
        }
      });

      ctx.restore();

      // 5. Orbiting 4-Point Cartoon Dizzy Stars over the bonked head!
      if (state.status === 'gameover' && crashElapsed > 130) {
        const starAlpha = Math.min(1, (crashElapsed - 130) / 140);
        ctx.save();
        ctx.globalAlpha = starAlpha;
        for (let i = 0; i < 3; i++) {
          const a = nowMs * 0.0068 + (i * Math.PI * 2) / 3;
          const sx = head.x + Math.cos(a) * cs * 0.52;
          const sy = head.y - cs * 0.42 + Math.sin(a) * cs * 0.17;
          drawFourPointStar(ctx, sx, sy, Math.max(4.5, cs * 0.16), '#FFD43B', '#FFFDE7');
        }
        ctx.restore();
      }
    }

    // Crisp comic impact flash ring & knock rays right where wall-hit or self-hit occurred
    drawCrashEffects(ctx, state, nowMs) {
      if (state.status !== 'gameover' || !state.crashInfo) return;
      const crash = state.crashInfo;
      const elapsed = nowMs - crash.at;
      if (elapsed < 0 || elapsed > 320) return;

      const cs = this.cellSize;
      const p = elapsed / 320;
      const alpha = 1 - p;

      let ix = (crash.x + 0.5) * cs;
      let iy = (crash.y + 0.5) * cs;
      if (crash.type === 'wall' && crash.dir) {
        ix += crash.dir.x * cs * 0.44;
        iy += crash.dir.y * cs * 0.44;
      }

      ctx.save();
      ctx.globalAlpha = alpha;

      // Expanding white/yellow impact ring
      ctx.beginPath();
      ctx.arc(ix, iy, cs * (0.18 + p * 0.58), 0, Math.PI * 2);
      ctx.strokeStyle = crash.type === 'wall' ? '#FFFFFF' : '#FFD43B';
      ctx.lineWidth = Math.max(2, cs * 0.09 * (1 - p * 0.6));
      ctx.stroke();

      // Comic radiating knock spikes (6 crisp lines!)
      const rayCount = 6;
      const innerR = cs * (0.16 + p * 0.24);
      const outerR = cs * (0.34 + p * 0.48);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = Math.max(2, cs * 0.075);
      ctx.lineCap = 'round';
      for (let i = 0; i < rayCount; i++) {
        const a = (i * Math.PI * 2) / rayCount + 0.25;
        ctx.beginPath();
        ctx.moveTo(ix + Math.cos(a) * innerR, iy + Math.sin(a) * innerR);
        ctx.lineTo(ix + Math.cos(a) * outerR, iy + Math.sin(a) * outerR);
        ctx.stroke();
      }

      ctx.restore();
    }

    drawParticles(ctx, particles) {
      if (!particles || particles.length === 0) return;

      for (const p of particles) {
        const alpha = Math.max(0, p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation || 0);
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }
  }

  global.SNAKE_THEMES = THEMES;
  global.SNAKE_PALETTES = SNAKE_PALETTES;
  global.SNAKE_FRUITS = FRUITS;
  global.drawFruitGraphic = drawFruitGraphic;
  global.drawMenuScene = drawMenuScene;
  global.SnakeRenderer = SnakeRenderer;
})(window);
