(function () {
  'use strict';

  var RANKING_KEY = 'kini_plogging_ranking_v1';
  var WORLD_W = 2800;
  var TOTAL_SECONDS = 300; // 5분
  var GOAL_COUNT = 14;

  var TRASH_DEFS = [
    { key: 'trash_bottle_can', name: '누가 버린지 모르는 음료통', desc: '길에 가만히 굴러 떨어져 있다.', behavior: 'still' },
    { key: 'trash_cig', name: '담배 꽁초', desc: '길가에 가만히 떨어져 있다.', behavior: 'still' },
    { key: 'trash_pet', name: '찌그러진 페트병', desc: '찌그러진 채 길에 가만히 있다.', behavior: 'still' },
    { key: 'trash_cap', name: '병뚜껑', desc: '작은 파란 병뚜껑이 길에 있다.', behavior: 'still' },
    { key: 'trash_milk', name: '터진 우유팩', desc: '우유가 흘러나온 채 길에 있다.', behavior: 'still' },
    { key: 'trash_bag', name: '비닐봉지', desc: '길에서 바람에 팔랑팔랑 날린다!', behavior: 'wind' },
    { key: 'trash_hotpack', name: '핫팩', desc: '사람들한테 밟혀서 터질 직전이다!', behavior: 'pulse' },
    { key: 'trash_glove', name: '비닐 장갑', desc: '길바닥에 힘없이 떨어져 있다.', behavior: 'still' },
    { key: 'trash_straw', name: '빨대', desc: '바람을 타고 데굴데굴 굴러다닌다!', behavior: 'roll' },
    { key: 'trash_exam', name: '누가 밟은 0점 시험지', desc: '빨간 0점 시험지가 구겨져 있다.', behavior: 'wind' },
    { key: 'trash_candy', name: '사탕 봉지', desc: '파란 사탕 껍질이 길에 있다.', behavior: 'still' },
    { key: 'trash_chopsticks', name: '나무 젓가락', desc: '사용한 나무 젓가락이 버려져 있다.', behavior: 'still' },
    { key: 'trash_poopbag', name: '배변봉투', desc: '누군가 길에 두고 간 배변봉투다!', behavior: 'still' },
    { key: 'trash_burger', name: '버거 흐물해진 종이', desc: '불고기 버거 포장지가 눅눅하게 있다.', behavior: 'still' }
  ];

  function $(id) {
    return document.getElementById(id);
  }

  function formatTime(sec) {
    var s = Math.max(0, Math.floor(sec));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getLevelLabel(count) {
    if (count >= 14) return 'Lv.4 환경 히어로!';
    if (count >= 10) return 'Lv.3 마을 지킴이';
    if (count >= 5) return 'Lv.2 거리 지킴이';
    return 'Lv.1 새싹 지킴이';
  }

  // ==================== WEB AUDIO ====================
  var audioCtx = null;
  var soundEnabled = true;
  var bgmTimer = null;
  var bgmStep = 0;

  function ensureAudio() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, dur, type, vol, slideTo) {
    var ctx = ensureAudio();
    if (!ctx) return;
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol || 0.07, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function sfxIntroPop() {
    [523.25, 659.25, 783.99, 1046.5].forEach(function (n, idx) {
      setTimeout(function () { playTone(n, 0.14, 'sine', 0.07); }, idx * 55);
    });
  }

  function sfxPickupYay() {
    playTone(587.33, 0.1, 'triangle', 0.08);
    setTimeout(function () { playTone(880, 0.16, 'triangle', 0.08); }, 70);
  }

  function sfxCrySad() {
    playTone(392, 0.16, 'sine', 0.07, 261.63);
    setTimeout(function () { playTone(293.66, 0.22, 'sine', 0.06, 220); }, 110);
  }

  function sfxWin() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (n, idx) {
      setTimeout(function () { playTone(n, 0.2, 'triangle', 0.08); }, idx * 95);
    });
  }

  function startBgm() {
    if (bgmTimer) return;
    var tune = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 659.25];
    bgmTimer = setInterval(function () {
      if (!soundEnabled || state.screen !== 'game' || state.ended || state.countingDown) return;
      playTone(tune[bgmStep % tune.length], 0.2, 'sine', 0.02);
      bgmStep++;
    }, 460);
  }

  function syncSoundButtons() {
    var icon = soundEnabled ? '🔊' : '🔇';
    $('btn-sound-start').textContent = icon;
    $('btn-sound-game').textContent = icon;
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    syncSoundButtons();
    if (soundEnabled) {
      ensureAudio();
      playTone(660, 0.1, 'sine', 0.06);
    }
  }

  // ==================== GAME STATE ====================
  var state = {
    screen: 'start',
    timeLeft: TOTAL_SECONDS,
    collected: 0,
    ended: false,
    countingDown: false,
    savedRank: false,

    kini: {
      x: 160,
      yNorm: 0.72,
      facing: 1,
      mood: 'stand', // stand | happy | cry
      moodTimer: 0,
      bubble: '',
      walkPhase: 0,
      targetX: null,
      targetYNorm: null,
      autoPickUid: null
    },

    camX: 0,
    keys: { left: false, right: false, up: false, down: false },
    items: [], // spawned trash on street
    popEffects: []
  };

  var lastTs = 0;
  var secAccum = 0;

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = copy[i];
      copy[i] = copy[j];
      copy[j] = t;
    }
    return copy;
  }

  function spawnStreetTrash() {
    // All 14 unique items + 2 bonus items = 16 items spread across 2800px street
    var pool = shuffle(TRASH_DEFS).concat([TRASH_DEFS[0], TRASH_DEFS[5]]);
    state.items = [];
    for (var i = 0; i < pool.length; i++) {
      var baseX = 290 + (i / (pool.length - 1)) * (WORLD_W - 430);
      var jitterX = (Math.random() - 0.5) * 75;
      var def = pool[i];
      state.items.push({
        uid: 't_' + i,
        key: def.key,
        name: def.name,
        desc: def.desc,
        behavior: def.behavior,
        x: Math.max(240, Math.min(WORLD_W - 100, baseX + jitterX)),
        yNorm: 0.60 + (i % 3) * 0.10 + (Math.random() - 0.5) * 0.05,
        phase: Math.random() * Math.PI * 2,
        collected: false,
        teased: false
      });
    }
    renderStreetDots();
  }

  function renderStreetDots() {
    var dots = $('street-dots');
    dots.innerHTML = '';
    state.items.forEach(function (item) {
      if (item.collected) return;
      var dot = document.createElement('span');
      dot.className = 'sdot';
      dot.style.left = Math.round((item.x / WORLD_W) * 100) + '%';
      dots.appendChild(dot);
    });
  }

  function updateHud() {
    var prevLv = $('hud-level').textContent;
    var nextLv = getLevelLabel(state.collected);
    $('hud-timer').textContent = formatTime(state.timeLeft);
    $('hud-count').textContent = state.collected + ' / ' + GOAL_COUNT;
    $('hud-level').textContent = nextLv;

    if (prevLv !== nextLv && state.collected > 0) {
      playTone(880, 0.16, 'triangle', 0.08);
    }

    $('street-progress-fill').style.width = Math.min(100, Math.round((state.kini.x / WORLD_W) * 100)) + '%';
  }

  function setReaction(mood, bubbleText, bannerText, bannerCls) {
    state.kini.mood = mood;
    state.kini.moodTimer = 1.6;
    state.kini.bubble = bubbleText;

    var banner = $('reaction-banner');
    banner.textContent = bannerText;
    banner.className = 'reaction-banner' + (bannerCls ? ' ' + bannerCls : '');
  }

  function findNearestItem(maxDist) {
    var best = null;
    var bestD = Infinity;
    state.items.forEach(function (item) {
      if (item.collected) return;
      var dy = (item.yNorm - state.kini.yNorm) * 420;
      var d = Math.hypot(item.x - state.kini.x, dy);
      if (d <= maxDist && d < bestD) {
        bestD = d;
        best = item;
      }
    });
    return best;
  }

  function collectTrashItem(item) {
    if (!item || item.collected || state.ended) return;
    item.collected = true;
    state.collected++;
    sfxPickupYay();

    setReaction('happy', '야호!', '✨ [' + item.name + '] 쓰레기 획득! 키니: "야호!"', 'yay');
    state.popEffects.push({
      text: '✨ 쓰레기 획득!',
      x: item.x,
      yNorm: item.yNorm - 0.08,
      color: '#16A34A',
      life: 1.1,
      maxLife: 1.1
    });

    renderStreetDots();
    updateHud();

    if (state.collected >= GOAL_COUNT) {
      setTimeout(function () {
        finishGame(true);
      }, 650);
    }
  }

  function triggerLeaveTrash(reasonItem) {
    if (state.ended) return;
    sfxCrySad();
    var msg = reasonItem
      ? '😢 [' + reasonItem.name + ']를 나두고 지나가나요? 키니: "정말요? 힝..."'
      : '😢 쓰레기를 그냥 나두실 건가요? 키니: "정말요? 힝..."';
    setReaction('cry', '힝...', msg, 'sad');

    state.popEffects.push({
      text: '정말요? 😢',
      x: state.kini.x,
      yNorm: state.kini.yNorm - 0.16,
      color: '#1D4ED8',
      life: 1.25,
      maxLife: 1.25
    });
  }

  // ==================== STREET CANVAS RENDERER ====================
  function renderStreet(nowSec) {
    var canvas = $('street-canvas');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(320, Math.round(rect.width));
    var h = Math.max(240, Math.round(rect.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }

    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var imgs = window.KiniArt.getLoadedImages();
    var camX = state.camX;
    var roadY = h * 0.54;

    // 1. Sky
    var sky = ctx.createLinearGradient(0, 0, 0, roadY);
    sky.addColorStop(0, '#7DD3FC');
    sky.addColorStop(1, '#E0F2FE');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, roadY);

    // Parallax Clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    for (var ci = 0; ci < 7; ci++) {
      var cx = ((ci * 420 - camX * 0.35) % (WORLD_W)) - 80;
      var cy = 42 + (ci % 3) * 32;
      ctx.beginPath();
      ctx.arc(cx, cy, 24, 0, Math.PI * 2);
      ctx.arc(cx + 24, cy - 8, 28, 0, Math.PI * 2);
      ctx.arc(cx + 52, cy, 22, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Korean Street Storefronts, Park Trees, Benches & Streetlamps
    var buildings = [
      { x: 140, w: 190, h: 165, color: '#FEF9C3', roof: '#F59E0B', sign: '편의점 🏪' },
      { x: 520, w: 200, h: 185, color: '#FFE4E6', roof: '#FB7185', sign: '행복 빵집 🥐' },
      { x: 980, w: 185, h: 155, color: '#DCFCE7', roof: '#22C55E', sign: '달콤 카페 ☕' },
      { x: 1450, w: 210, h: 175, color: '#E0E7FF', roof: '#6366F1', sign: '무지개 문구 ✏️' },
      { x: 1940, w: 190, h: 180, color: '#FFEDD5', roof: '#EA580C', sign: '꽃과 나무 🌸' },
      { x: 2380, w: 210, h: 165, color: '#F0FDFA', roof: '#0D9488', sign: '환경 공원 🌳' }
    ];

    buildings.forEach(function (b) {
      var sx = b.x - camX;
      if (sx + b.w < -40 || sx > w + 40) return;
      var by = roadY - b.h;
      ctx.fillStyle = b.color;
      ctx.strokeStyle = '#1E3A5F';
      ctx.lineWidth = 3;
      ctx.fillRect(sx, by, b.w, b.h);
      ctx.strokeRect(sx, by, b.w, b.h);

      // Roof Awning
      ctx.fillStyle = b.roof;
      ctx.fillRect(sx - 6, by, b.w + 12, 26);
      ctx.strokeRect(sx - 6, by, b.w + 12, 26);

      // Signboard
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(sx + 24, by + 34, b.w - 48, 28);
      ctx.strokeRect(sx + 24, by + 34, b.w - 48, 28);
      ctx.fillStyle = '#1E3A5F';
      ctx.font = 'bold 14px Jua, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.sign, sx + b.w * 0.5, by + 48);

      // Window & Door
      ctx.fillStyle = '#BAE6FD';
      ctx.fillRect(sx + 20, by + 80, b.w * 0.44, 52);
      ctx.strokeRect(sx + 20, by + 80, b.w * 0.44, 52);
      ctx.fillStyle = '#93C5FD';
      ctx.fillRect(sx + b.w * 0.68, by + 76, 42, b.h - 76);
      ctx.strokeRect(sx + b.w * 0.68, by + 76, 42, b.h - 76);
    });

    // Roadside Trees & Lamps
    for (var lx = 380; lx < WORLD_W; lx += 440) {
      var sx = lx - camX;
      if (sx < -60 || sx > w + 60) continue;
      // Tree
      ctx.fillStyle = '#92400E';
      ctx.fillRect(sx - 8, roadY - 76, 16, 76);
      ctx.fillStyle = '#4ADE80';
      ctx.strokeStyle = '#166534';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(sx, roadY - 96, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Streetlamp beside tree
      var lampX = sx + 88;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(lampX, roadY);
      ctx.lineTo(lampX, roadY - 120);
      ctx.lineTo(lampX + 18, roadY - 120);
      ctx.stroke();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(lampX + 18, roadY - 114, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Sidewalk & Street Road
    ctx.fillStyle = '#F1F5F9';
    ctx.fillRect(0, roadY, w, h - roadY);
    ctx.strokeStyle = '#1E3A5F';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, roadY);
    ctx.lineTo(w, roadY);
    ctx.stroke();

    // Sidewalk brick lines
    ctx.strokeStyle = 'rgba(30, 58, 95, 0.14)';
    ctx.lineWidth = 2;
    for (var tx = Math.floor(camX / 90) * 90; tx < camX + w + 90; tx += 90) {
      var px = tx - camX;
      ctx.beginPath();
      ctx.moveTo(px, roadY);
      ctx.lineTo(px - 28, h);
      ctx.stroke();
    }

    // Bottom roadway asphalt strip
    var asphaltY = h * 0.90;
    ctx.fillStyle = '#64748B';
    ctx.fillRect(0, asphaltY, w, h - asphaltY);
    ctx.fillStyle = '#FEF08A';
    for (var dx = Math.floor(camX / 110) * 110; dx < camX + w + 110; dx += 110) {
      ctx.fillRect(dx - camX, asphaltY + 12, 54, 6);
    }

    // 4. Draw All Uncollected Hand-Drawn Trash Items
    var nearest = findNearestItem(135);
    state.items.forEach(function (item) {
      if (item.collected) return;
      var ix = item.x - camX;
      if (ix < -90 || ix > w + 90) return;

      var drawY = item.yNorm * h;
      var rot = 0;
      if (item.behavior === 'wind') {
        drawY += Math.sin(nowSec * 3.5 + item.phase) * 7;
        ix += Math.cos(nowSec * 2.4 + item.phase) * 5;
      } else if (item.behavior === 'roll') {
        rot = Math.sin(nowSec * 3 + item.phase) * 0.25;
      } else if (item.behavior === 'pulse') {
        rot = Math.sin(nowSec * 14 + item.phase) * 0.08;
      }

      // Highlight ring if Kini is within pickup range
      if (nearest && nearest.uid === item.uid) {
        ctx.save();
        ctx.strokeStyle = '#22C55E';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.ellipse(ix, drawY + 18, 38, 16, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      var img = imgs[item.key];
      ctx.save();
      ctx.translate(ix, drawY);
      if (rot) ctx.rotate(rot);
      if (img && img.complete && img.naturalWidth > 0) {
        var sz = 66;
        ctx.drawImage(img, -sz * 0.5, -sz * 0.5, sz, sz);
      }
      ctx.restore();

      // Tiny item label
      ctx.font = 'bold 11.5px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      var lblW = ctx.measureText(item.name).width + 12;
      ctx.fillRect(ix - lblW * 0.5, drawY + 28, lblW, 18);
      ctx.fillStyle = '#1E3A5F';
      ctx.fillText(item.name, ix, drawY + 41);
    });

    // 5. Draw Kini the Frog
    var kx = state.kini.x - camX;
    var ky = state.kini.yNorm * h + Math.abs(Math.sin(state.kini.walkPhase)) * -6;
    var kKey = state.kini.mood === 'happy'
      ? 'kini_happy'
      : (state.kini.mood === 'cry' ? 'kini_cry' : 'kini_stand');
    var kImg = imgs[kKey];

    // Shadow
    ctx.fillStyle = 'rgba(30, 58, 95, 0.2)';
    ctx.beginPath();
    ctx.ellipse(kx, state.kini.yNorm * h + 44, 38, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    if (kImg && kImg.complete && kImg.naturalWidth > 0) {
      ctx.save();
      ctx.translate(kx, ky);
      if (state.kini.facing < 0) ctx.scale(-1, 1);
      ctx.drawImage(kImg, -56, -64, 112, 112);
      ctx.restore();
    }

    // Speech Bubble above Kini
    if (state.kini.bubble) {
      ctx.font = 'bold 16px Jua, sans-serif';
      var bw = ctx.measureText(state.kini.bubble).width + 26;
      var bx = kx - bw * 0.5;
      var by = Math.max(12, ky - 96);
      ctx.fillStyle = state.kini.mood === 'cry' ? '#DBEAFE' : '#BBF7D0';
      ctx.strokeStyle = '#1E3A5F';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(bx, by, bw, 32, 14) : ctx.rect(bx, by, bw, 32);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E3A5F';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(state.kini.bubble, kx, by + 16);
    }

    // 6. Floating Pop Texts
    state.popEffects.forEach(function (ef) {
      var ex = ef.x - camX;
      var ey = ef.yNorm * h;
      ctx.save();
      ctx.globalAlpha = Math.max(0, ef.life / ef.maxLife);
      ctx.font = 'bold 20px Jua, sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 5;
      ctx.strokeText(ef.text, ex, ey);
      ctx.fillStyle = ef.color;
      ctx.fillText(ef.text, ex, ey);
      ctx.restore();
    });
  }

  // ==================== UPDATE LOOP ====================
  function updateGame(dt) {
    if (state.ended || state.countingDown) return;

    // Timer
    state.timeLeft -= dt;
    secAccum += dt;
    if (secAccum >= 0.25) {
      secAccum = 0;
      $('hud-timer').textContent = formatTime(state.timeLeft);
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      $('hud-timer').textContent = '00:00';
      finishGame(state.collected >= GOAL_COUNT);
      return;
    }

    // Kini Mood Revert
    if (state.kini.moodTimer > 0) {
      state.kini.moodTimer -= dt;
      if (state.kini.moodTimer <= 0) {
        state.kini.mood = 'stand';
        state.kini.bubble = '';
      }
    }

    // Movement via keys OR click-target
    var speed = 265;
    var vx = (state.keys.right ? 1 : 0) - (state.keys.left ? 1 : 0);
    var vy = (state.keys.down ? 1 : 0) - (state.keys.up ? 1 : 0);

    if (vx !== 0 || vy !== 0) {
      state.kini.targetX = null;
      state.kini.targetYNorm = null;
      state.kini.autoPickUid = null;
      var len = Math.sqrt(vx * vx + vy * vy);
      state.kini.x = Math.max(60, Math.min(WORLD_W - 60, state.kini.x + (vx / len) * speed * dt));
      state.kini.yNorm = Math.max(0.57, Math.min(0.87, state.kini.yNorm + (vy / len) * 0.42 * dt));
      if (vx !== 0) state.kini.facing = vx > 0 ? 1 : -1;
      state.kini.walkPhase += dt * 12;
    } else if (state.kini.targetX !== null) {
      var dx = state.kini.targetX - state.kini.x;
      var dy = (state.kini.targetYNorm - state.kini.yNorm) * 400;
      var d = Math.hypot(dx, dy);
      if (d < 16) {
        if (state.kini.autoPickUid) {
          for (var i = 0; i < state.items.length; i++) {
            if (state.items[i].uid === state.kini.autoPickUid) {
              collectTrashItem(state.items[i]);
              break;
            }
          }
        }
        state.kini.targetX = null;
        state.kini.targetYNorm = null;
        state.kini.autoPickUid = null;
      } else {
        state.kini.x += (dx / d) * speed * dt;
        state.kini.yNorm += ((dy / d) * 0.42 * dt) / 170;
        state.kini.yNorm = Math.max(0.57, Math.min(0.87, state.kini.yNorm));
        if (Math.abs(dx) > 4) state.kini.facing = dx > 0 ? 1 : -1;
        state.kini.walkPhase += dt * 12;
      }
    }

    // Check passing past uncollected trash without picking it up ("정말요? 힝...")
    state.items.forEach(function (item) {
      if (item.collected || item.teased) return;
      if (state.kini.facing > 0 && state.kini.x > item.x + 125 && state.kini.x < item.x + 190) {
        item.teased = true;
        triggerLeaveTrash(item);
      }
    });

    // Camera Follow
    var canvas = $('street-canvas');
    var viewW = canvas ? canvas.getBoundingClientRect().width : 800;
    var targetCam = Math.max(0, Math.min(WORLD_W - viewW, state.kini.x - viewW * 0.42));
    state.camX += (targetCam - state.camX) * Math.min(1, dt * 8);
    $('street-progress-fill').style.width = Math.min(100, Math.round((state.kini.x / WORLD_W) * 100)) + '%';

    // Update pop effects
    for (var j = state.popEffects.length - 1; j >= 0; j--) {
      state.popEffects[j].life -= dt;
      state.popEffects[j].yNorm -= 0.06 * dt;
      if (state.popEffects[j].life <= 0) state.popEffects.splice(j, 1);
    }
  }

  function frame(ts) {
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    if (state.screen === 'game') {
      updateGame(dt);
      renderStreet(ts / 1000);
    }
    requestAnimationFrame(frame);
  }

  // ==================== START -> INTRO -> 3, 2, 1 -> PLAY ====================
  function openKiniIntro() {
    ensureAudio();
    sfxIntroPop();
    $('intro-kini-art').innerHTML = window.KiniArt.getImageHtml('kini_stand', '환경 지킴이 키니');
    $('modal-intro').classList.remove('hidden');
  }

  function startCountdownAndPlay() {
    $('modal-intro').classList.add('hidden');
    state.countingDown = true;

    // Show game street behind countdown
    state.screen = 'game';
    state.timeLeft = TOTAL_SECONDS;
    state.collected = 0;
    state.ended = false;
    state.savedRank = false;
    state.camX = 0;
    state.popEffects = [];
    state.kini = {
      x: 160,
      yNorm: 0.72,
      facing: 1,
      mood: 'stand',
      moodTimer: 0,
      bubble: '',
      walkPhase: 0,
      targetX: null,
      targetYNorm: null,
      autoPickUid: null
    };
    spawnStreetTrash();
    updateHud();

    $('screen-start').classList.add('hidden');
    $('screen-start').classList.remove('active');
    $('screen-game').classList.remove('hidden');
    $('screen-game').classList.add('active');
    $('modal-result').classList.add('hidden');

    var ov = $('countdown-overlay');
    var num = $('countdown-number');
    ov.classList.remove('hidden');

    var seq = ['3', '2', '1', '🌿 출발!'];
    var idx = 0;
    function stepCount() {
      if (idx >= seq.length) {
        ov.classList.add('hidden');
        state.countingDown = false;
        startBgm();
        return;
      }
      num.textContent = seq[idx];
      playTone(idx === 3 ? 1046.5 : 523.25 + idx * 120, 0.14, 'triangle', 0.08);
      idx++;
      setTimeout(stepCount, idx === seq.length ? 480 : 650);
    }
    stepCount();
  }

  function returnHome() {
    state.screen = 'start';
    state.ended = true;
    $('modal-result').classList.add('hidden');
    $('modal-intro').classList.add('hidden');
    $('screen-game').classList.add('hidden');
    $('screen-game').classList.remove('active');
    $('screen-start').classList.remove('hidden');
    $('screen-start').classList.add('active');
  }

  function finishGame(isWin) {
    if (state.ended) return;
    state.ended = true;
    state.savedRank = false;
    var elapsed = TOTAL_SECONDS - Math.ceil(state.timeLeft);

    if (isWin) {
      sfxWin();
      $('result-kini-art').innerHTML = window.KiniArt.getImageHtml('kini_happy', '기쁜 키니');
      $('result-title').textContent = '🎉 해냈어요! 환경을 지켰어요!';
      $('result-desc').textContent = '멋지게 걸어 다니며 길가의 쓰레기를 모두 주웠어요!';
    } else {
      sfxCrySad();
      $('result-kini-art').innerHTML = window.KiniArt.getImageHtml('kini_cry', '아쉬운 키니');
      $('result-title').textContent = '⏰ 5분이 다 지났어요! (힝...)';
      $('result-desc').textContent = '아쉽지만 다음에는 14개 이상을 주워 환경을 지켜보아요!';
    }

    $('result-count').textContent = state.collected + '개';
    $('result-time').textContent = formatTime(elapsed);
    $('result-level').textContent = getLevelLabel(state.collected);
    $('btn-save-rank').disabled = false;
    $('btn-save-rank').textContent = '💾 랭킹 저장';
    $('modal-result').classList.remove('hidden');
  }

  // ==================== CATALOG & RANKING ====================
  function renderCatalogModal() {
    var grid = $('catalog-grid');
    grid.innerHTML = '';
    TRASH_DEFS.forEach(function (t) {
      var card = document.createElement('div');
      card.className = 'cat-card';
      card.innerHTML =
        window.KiniArt.getImageHtml(t.key, t.name) +
        '<strong>' + t.name + '</strong>' +
        '<p>' + t.desc + '</p>';
      grid.appendChild(card);
    });
  }

  function loadRankings() {
    try {
      var raw = localStorage.getItem(RANKING_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveRankings(list) {
    try {
      localStorage.setItem(RANKING_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function renderRankingModal() {
    var list = loadRankings();
    var container = $('ranking-list');
    container.innerHTML = '';
    if (list.length === 0) {
      container.innerHTML = '<div class="rank-empty">아직 랭킹 기록이 없어요! 환경을 지키고 첫 주인공이 되어 보세요 🐸</div>';
      return;
    }
    list.forEach(function (entry, idx) {
      var medal = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : (idx + 1) + '위'));
      var row = document.createElement('div');
      row.className = 'rank-row';
      row.innerHTML =
        '<div><strong>' + medal + ' ' + escapeHtml(entry.name) + '</strong> <small>(' + escapeHtml(entry.level) + ')</small></div>' +
        '<div><strong>' + entry.count + '개</strong> <small>(' + formatTime(entry.elapsed) + ')</small></div>';
      container.appendChild(row);
    });
  }

  function saveCurrentRank() {
    if (state.savedRank) return;
    var name = ($('input-rank-name').value || '').trim() || '이서현';
    var elapsed = TOTAL_SECONDS - Math.ceil(state.timeLeft);
    var list = loadRankings();
    list.push({
      name: name,
      count: state.collected,
      elapsed: elapsed,
      level: getLevelLabel(state.collected)
    });
    list.sort(function (a, b) {
      if (b.count !== a.count) return b.count - a.count;
      return a.elapsed - b.elapsed;
    });
    saveRankings(list.slice(0, 12));
    state.savedRank = true;
    $('btn-save-rank').disabled = true;
    $('btn-save-rank').textContent = '✅ 저장 완료';
  }

  // ==================== INPUTS ====================
  function bindMoveButton(id, key) {
    var btn = $(id);
    function down(e) { e.preventDefault(); ensureAudio(); state.keys[key] = true; btn.classList.add('active'); }
    function up() { state.keys[key] = false; btn.classList.remove('active'); }
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointerleave', up);
    btn.addEventListener('pointercancel', up);
  }

  function initInputs() {
    $('btn-start').addEventListener('click', openKiniIntro);
    $('btn-intro-go').addEventListener('click', startCountdownAndPlay);

    $('btn-sound-start').addEventListener('click', toggleSound);
    $('btn-sound-game').addEventListener('click', toggleSound);

    $('btn-start-catalog').addEventListener('click', function () {
      renderCatalogModal();
      $('modal-catalog').classList.remove('hidden');
    });
    $('btn-game-catalog').addEventListener('click', function () {
      renderCatalogModal();
      $('modal-catalog').classList.remove('hidden');
    });
    $('btn-catalog-close').addEventListener('click', function () {
      $('modal-catalog').classList.add('hidden');
    });

    $('btn-start-ranking').addEventListener('click', function () {
      renderRankingModal();
      $('modal-ranking').classList.remove('hidden');
    });
    $('btn-game-ranking').addEventListener('click', function () {
      renderRankingModal();
      $('modal-ranking').classList.remove('hidden');
    });
    $('btn-result-ranking').addEventListener('click', function () {
      renderRankingModal();
      $('modal-ranking').classList.remove('hidden');
    });
    $('btn-ranking-close').addEventListener('click', function () {
      $('modal-ranking').classList.add('hidden');
    });

    $('btn-game-home').addEventListener('click', returnHome);
    $('btn-result-home').addEventListener('click', returnHome);
    $('btn-save-rank').addEventListener('click', saveCurrentRank);

    $('btn-pickup').addEventListener('click', function () {
      if (state.ended || state.countingDown) return;
      ensureAudio();
      var near = findNearestItem(150);
      if (near) {
        collectTrashItem(near);
      } else {
        var anyNear = findNearestItem(360);
        if (anyNear) {
          state.kini.targetX = anyNear.x;
          state.kini.targetYNorm = anyNear.yNorm;
          state.kini.autoPickUid = anyNear.uid;
        } else {
          $('reaction-banner').textContent = '🚶 주변에 쓰레기가 없어요! 쓰레기 쪽으로 걸어가 보세요!';
        }
      }
    });

    $('btn-leave').addEventListener('click', function () {
      if (state.ended || state.countingDown) return;
      ensureAudio();
      var near = findNearestItem(190);
      if (near) near.teased = true;
      triggerLeaveTrash(near);
    });

    bindMoveButton('move-left', 'left');
    bindMoveButton('move-right', 'right');
    bindMoveButton('move-up', 'up');
    bindMoveButton('move-down', 'down');

    // Click on street canvas to pick up or walk there
    var canvas = $('street-canvas');
    canvas.addEventListener('click', function (e) {
      if (state.screen !== 'game' || state.ended || state.countingDown) return;
      ensureAudio();
      var rect = canvas.getBoundingClientRect();
      var sx = e.clientX - rect.left;
      var sy = e.clientY - rect.top;
      var worldX = sx + state.camX;
      var yNorm = Math.max(0.57, Math.min(0.87, sy / rect.height));

      // Check if user clicked directly on a trash sprite
      var clickedItem = null;
      var bestD = 58;
      state.items.forEach(function (item) {
        if (item.collected) return;
        var d = Math.hypot(item.x - worldX, item.yNorm * rect.height - sy);
        if (d < bestD) {
          bestD = d;
          clickedItem = item;
        }
      });

      if (clickedItem) {
        var distToKini = Math.hypot(clickedItem.x - state.kini.x, (clickedItem.yNorm - state.kini.yNorm) * rect.height);
        if (distToKini < 135) {
          collectTrashItem(clickedItem);
        } else {
          state.kini.targetX = clickedItem.x;
          state.kini.targetYNorm = clickedItem.yNorm;
          state.kini.autoPickUid = clickedItem.uid;
        }
      } else {
        state.kini.targetX = Math.max(60, Math.min(WORLD_W - 60, worldX));
        state.kini.targetYNorm = yNorm;
        state.kini.autoPickUid = null;
      }
    });

    window.addEventListener('keydown', function (e) {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); state.keys.left = true; }
      if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); state.keys.right = true; }
      if (e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); state.keys.up = true; }
      if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); state.keys.down = true; }
      if (e.code === 'Space' && state.screen === 'game' && !state.ended && !state.countingDown) {
        e.preventDefault();
        var near = findNearestItem(150);
        if (near) collectTrashItem(near);
      }
      if (e.code === 'Escape') {
        $('modal-catalog').classList.add('hidden');
        $('modal-ranking').classList.add('hidden');
      }
    });

    window.addEventListener('keyup', function (e) {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') state.keys.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') state.keys.right = false;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') state.keys.up = false;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') state.keys.down = false;
    });
  }

  function init() {
    $('start-kini-art').innerHTML = window.KiniArt.getImageHtml('kini_stand', '환경 지킴이 키니');
    syncSoundButtons();
    initInputs();

    window.KiniArt.preloadAll(function () {
      requestAnimationFrame(frame);
    });
  }

  init();
})();
