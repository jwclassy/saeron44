(function () {
  'use strict';

  var RANKING_KEY = 'minecraft_rescue_ranking_v1';
  var TOTAL_SECONDS = 300; // 5분 타이머
  var GRID_COLS = 5;
  var GRID_ROWS = 4;

  var DIFFICULTIES = {
    easy: { id: 'easy', label: '쉬움', goal: 5, diffBonus: 0 },
    medium: { id: 'medium', label: '중간', goal: 10, diffBonus: 900 },
    hard: { id: 'hard', label: '어려움', goal: 15, diffBonus: 2000 }
  };

  var PICKAXES = [
    { id: 'wood', name: '나무 곡괭이', icon: '🪵', reqLevel: 1, power: 1, cost: {}, color: '#A16207', edge: '#78350F' },
    { id: 'stone', name: '돌 곡괭이', icon: '🪨', reqLevel: 2, power: 2, cost: { stone: 4 }, color: '#94A3B8', edge: '#475569' },
    { id: 'iron', name: '철 곡괭이', icon: '⛓️', reqLevel: 3, power: 3, cost: { stone: 4, iron: 3 }, color: '#E2E8F0', edge: '#64748B' },
    { id: 'gold', name: '금 곡괭이', icon: '🪙', reqLevel: 4, power: 4, cost: { iron: 3, gold: 3 }, color: '#FACC15', edge: '#B45309' },
    { id: 'diamond', name: '다이아 곡괭이', icon: '💎', reqLevel: 5, power: 6, cost: { gold: 3, diamond: 3 }, color: '#38BDF8', edge: '#0369A1' },
    { id: 'netherite', name: '네더라이트 곡괭이', icon: '🔮', reqLevel: 6, power: 9, cost: { gold: 4, diamond: 5 }, color: '#7C3AED', edge: '#4C1D95' }
  ];

  var RANK_TIERS = [
    { name: '브론즈', art: 'bronze', isMythic: false },
    { name: '실버', art: 'silver', isMythic: false },
    { name: '골드', art: 'gold', isMythic: false },
    { name: '플레티넘', art: 'platinum', isMythic: false },
    { name: '다이아', art: 'diamond', isMythic: false },
    { name: '오닉스', art: 'onyx', isMythic: false },
    { name: '네메시스', art: 'nemesis', isMythic: false },
    { name: '아크네메시스', art: 'nemesis', isMythic: true }
  ];

  var ANIMALS = [
    { id: 'turtle', name: '거북이', desc: '다친 거북이', bubble: '다쳤어요! 클릭해서 구해줘요!' },
    { id: 'nemo', name: '니모', desc: '줄에 걸린 니모', bubble: '줄에 걸렸어요! 클릭해주세요!' },
    { id: 'crab', name: '게', desc: '줄에 걸린 게', bubble: '집게가 줄에 걸렸어요! 클릭!' }
  ];

  var BLOCK_TYPES = {
    dirt: { name: '흙', hp: 2, base: '#9A6336', top: '#4ADE80', speck: '#713F12', ore: 'stone', drop: 1, xp: 8 },
    stone: { name: '돌', hp: 3, base: '#64748B', top: '#94A3B8', speck: '#475569', ore: 'stone', drop: 1, xp: 10 },
    coal: { name: '석탄 광석', hp: 3, base: '#64748B', top: '#94A3B8', speck: '#1E293B', ore: 'stone', drop: 2, xp: 14 },
    iron: { name: '철 광석', hp: 4, base: '#64748B', top: '#94A3B8', speck: '#FDBA74', ore: 'iron', drop: 1, xp: 18 },
    gold: { name: '금 광석', hp: 6, base: '#64748B', top: '#94A3B8', speck: '#FACC15', ore: 'gold', drop: 1, xp: 24 },
    diamond: { name: '다이아몬드', hp: 8, base: '#475569', top: '#64748B', speck: '#38BDF8', ore: 'diamond', drop: 1, xp: 32 }
  };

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

  function computeRankFromScore(score) {
    var maxScore = 5200;
    var clamped = Math.max(0, Math.min(maxScore, score));
    var idx = Math.min(23, Math.floor((clamped / (maxScore + 1)) * 24));
    var tierIdx = Math.floor(idx / 3);
    var div = (idx % 3) + 1;
    var tier = RANK_TIERS[tierIdx];
    return {
      idx: idx,
      tierName: tier.name,
      division: div,
      fullTitle: tier.name + ' ' + div,
      art: tier.art,
      isMythic: tier.isMythic
    };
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
    osc.type = type || 'square';
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol || 0.06, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function sfxHit() {
    playTone(210, 0.07, 'square', 0.06, 120);
  }

  function sfxBreak(ore) {
    playTone(320, 0.1, 'triangle', 0.08, 180);
    if (ore === 'diamond' || ore === 'gold') {
      setTimeout(function () { playTone(1046.5, 0.16, 'sine', 0.08); }, 50);
    } else {
      setTimeout(function () { playTone(587.3, 0.1, 'sine', 0.06); }, 45);
    }
  }

  function sfxRescue() {
    [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
      setTimeout(function () { playTone(f, 0.16, 'triangle', 0.08); }, i * 65);
    });
  }

  function sfxLevelUp() {
    [440, 554.37, 659.25, 880].forEach(function (f, i) {
      setTimeout(function () { playTone(f, 0.18, 'square', 0.05); }, i * 80);
    });
  }

  function sfxCraft() {
    playTone(587, 0.09, 'triangle', 0.08);
    setTimeout(function () { playTone(880, 0.15, 'triangle', 0.08); }, 80);
  }

  function startBgm() {
    if (bgmTimer) return;
    var notes = [392, 493.88, 587.33, 493.88, 440, 523.25, 659.25, 523.25];
    bgmTimer = setInterval(function () {
      if (!soundEnabled || state.screen !== 'game' || state.paused || state.ended || state.countingDown) return;
      playTone(notes[bgmStep % notes.length], 0.2, 'triangle', 0.022);
      bgmStep++;
    }, 480);
  }

  function syncSoundButtons() {
    var icon = soundEnabled ? '🔊' : '🔇';
    $('btn-sound-start').textContent = icon;
    $('btn-sound').textContent = icon;
    $('btn-settings-sound').textContent = soundEnabled ? '켜짐 🔊' : '꺼짐 🔇';
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    syncSoundButtons();
    if (soundEnabled) {
      ensureAudio();
      playTone(660, 0.1, 'sine', 0.06);
    }
  }

  // ==================== STATE ====================
  var state = {
    screen: 'start',
    difficulty: 'medium',
    timeLeft: TOTAL_SECONDS,
    paused: false,
    countingDown: false,
    ended: false,
    savedRank: false,

    rescued: 0,
    level: 1,
    xp: 0,
    depth: 1,
    blocksBrokenInChamber: 0,

    ores: { stone: 0, iron: 0, gold: 0, diamond: 0 },
    ownedPickaxes: { wood: true },
    equippedPickaxe: 'wood',

    blocks: [], // 2D [r][c]
    chamberAnimals: [], // [{ id, r0, c0, cells, rescued, revealed }]
    particles: [],
    floatTexts: [],

    lookX: 0,
    lookY: 0,
    swingTimer: 0,
    walkTimer: 0,

    craftHitbox: null,
    blockHitboxes: [],
    animalHitboxes: []
  };

  var toastTimer = null;
  var lastFrameTs = 0;
  var secAccum = 0;

  function showToast(msg) {
    var el = $('game-toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.add('hidden');
    }, 2100);
  }

  function getDiffConfig() {
    return DIFFICULTIES[state.difficulty] || DIFFICULTIES.medium;
  }

  function getEquippedPickaxe() {
    for (var i = 0; i < PICKAXES.length; i++) {
      if (PICKAXES[i].id === state.equippedPickaxe) return PICKAXES[i];
    }
    return PICKAXES[0];
  }

  function xpForNextLevel(lv) {
    return 45 + (lv - 1) * 35;
  }

  function addXp(amount) {
    state.xp += amount;
    var leveled = false;
    while (state.xp >= xpForNextLevel(state.level)) {
      state.xp -= xpForNextLevel(state.level);
      state.level++;
      leveled = true;
    }
    if (leveled) {
      sfxLevelUp();
      showToast('⭐ 레벨 업! Lv.' + state.level + '이 되었어요! 제작대를 확인해 보세요!');
    }
    updateHud();
  }

  // ==================== CHAMBER GENERATOR ====================
  function pickBlockType(depth, row) {
    var r = Math.random();
    if (depth === 1 && row === 0 && r < 0.65) return 'dirt';
    var dBonus = Math.min(0.28, (depth - 1) * 0.045);
    if (r < 0.08 + dBonus * 0.65) return 'diamond';
    if (r < 0.22 + dBonus) return 'gold';
    if (r < 0.45 + dBonus * 0.5) return 'iron';
    if (r < 0.68) return 'coal';
    return row === 0 && depth === 1 ? 'dirt' : 'stone';
  }

  function generateChamber(depth) {
    state.blocks = [];
    state.blocksBrokenInChamber = 0;
    for (var r = 0; r < GRID_ROWS; r++) {
      var rowArr = [];
      for (var c = 0; c < GRID_COLS; c++) {
        var t = pickBlockType(depth, r);
        var info = BLOCK_TYPES[t];
        var extraHp = Math.floor((depth - 1) / 3);
        rowArr.push({
          type: t,
          hp: info.hp + extraHp,
          maxHp: info.hp + extraHp,
          broken: false,
          flash: 0
        });
      }
      state.blocks.push(rowArr);
    }

    // Hide 1 or 2 trapped animals behind 2x2 areas in the wall
    state.chamberAnimals = [];
    var goal = getDiffConfig().goal;
    var remainingToGoal = Math.max(1, goal - state.rescued);
    var count = (remainingToGoal >= 2 && depth % 2 === 0) ? 2 : 1;

    var positions = [
      { r0: 1, c0: 1 },
      { r0: 1, c0: 3 }
    ];
    if (count === 1) {
      var randCol = 1 + Math.floor(Math.random() * 2);
      var randRow = Math.random() < 0.55 ? 1 : 0;
      positions = [{ r0: randRow, c0: randCol }];
    }

    for (var i = 0; i < count; i++) {
      var pos = positions[i];
      var animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
      var cells = [];
      for (var dr = 0; dr < 2; dr++) {
        for (var dc = 0; dc < 2; dc++) {
          var rr = Math.min(GRID_ROWS - 1, pos.r0 + dr);
          var cc = Math.min(GRID_COLS - 1, pos.c0 + dc);
          cells.push({ r: rr, c: cc });
        }
      }
      state.chamberAnimals.push({
        uid: depth + '_' + i,
        id: animal.id,
        name: animal.name,
        desc: animal.desc,
        bubble: animal.bubble,
        r0: pos.r0,
        c0: pos.c0,
        cells: cells,
        revealed: false,
        rescued: false
      });
    }

    updateGuideBanner();
    updateAdvanceButton();
  }

  function checkAnimalReveal() {
    var newlyRevealed = null;
    state.chamberAnimals.forEach(function (a) {
      if (a.rescued || a.revealed) return;
      for (var i = 0; i < a.cells.length; i++) {
        var cell = a.cells[i];
        if (state.blocks[cell.r][cell.c].broken) {
          a.revealed = true;
          newlyRevealed = a;
          break;
        }
      }
    });
    if (newlyRevealed) {
      showToast('🐾 ' + newlyRevealed.desc + '가 나타났어요! 클릭해서 구해주세요!');
      updateGuideBanner();
    }
  }

  function rescueAnimal(animal) {
    if (!animal || animal.rescued || state.ended || state.paused) return;
    animal.rescued = true;
    state.rescued++;
    sfxRescue();

    state.floatTexts.push({
      text: '💖 ' + animal.name + ' 구출!',
      x: 0.5,
      y: 0.42,
      color: '#EC4899',
      life: 1.3,
      maxLife: 1.3
    });
    spawnParticles(0.5, 0.48, '#F472B6', 18);

    addXp(55);
    updateHud();
    updateGuideBanner();
    updateAdvanceButton();

    var goal = getDiffConfig().goal;
    if (state.rescued >= goal) {
      setTimeout(function () {
        finishGame(true);
      }, 650);
    } else {
      showToast('🎉 ' + animal.name + ' 구출 성공! (' + state.rescued + '/' + goal + ')');
    }
  }

  function advanceChamber() {
    if (state.ended || state.paused || state.countingDown) return;
    var unrescued = state.chamberAnimals.filter(function (a) { return !a.rescued; }).length;
    if (unrescued > 0 && state.blocksBrokenInChamber < 6) {
      showToast('먼저 이 동굴의 블록을 더 캐거나 갇힌 동물을 구해 주세요!');
      return;
    }
    state.depth++;
    state.walkTimer = 0.65;
    playTone(392, 0.1, 'triangle', 0.06);
    setTimeout(function () { playTone(523, 0.12, 'triangle', 0.06); }, 90);
    generateChamber(state.depth);
    updateHud();
  }

  // ==================== HUD & UI SYNC ====================
  function updateStartDiffBadge() {
    var d = getDiffConfig();
    $('start-diff-badge').textContent = '난이도: ' + d.label + ' (' + d.goal + '마리 구출 · 5분 제한)';
    var cards = document.querySelectorAll('.diff-card');
    cards.forEach(function (card) {
      if (card.getAttribute('data-diff') === state.difficulty) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });
  }

  function updateHud() {
    var d = getDiffConfig();
    var pick = getEquippedPickaxe();
    var need = xpForNextLevel(state.level);
    $('hud-timer').textContent = formatTime(state.timeLeft);
    $('hud-rescued').textContent = state.rescued + ' / ' + d.goal;
    $('hud-level').textContent = 'Lv.' + state.level;
    $('hud-xp-fill').style.width = Math.min(100, Math.round((state.xp / need) * 100)) + '%';
    $('hud-xp-text').textContent = state.xp + ' / ' + need + ' XP';
    $('hud-pickaxe').textContent = pick.icon + ' ' + pick.name + ' (힘 ' + pick.power + ')';
    $('ore-stone').textContent = state.ores.stone;
    $('ore-iron').textContent = state.ores.iron;
    $('ore-gold').textContent = state.ores.gold;
    $('ore-diamond').textContent = state.ores.diamond;
    $('hud-depth').textContent = '지하 ' + state.depth + '층';
  }

  function updateAdvanceButton() {
    var btn = $('btn-next-chamber');
    var allRescued = state.chamberAnimals.every(function (a) { return a.rescued; });
    if (allRescued) {
      btn.classList.add('ready');
      btn.textContent = '⬇️ 동물 모두 구출! 다음 동굴로 전진!';
    } else {
      btn.classList.remove('ready');
      btn.textContent = '⬇️ 다음 동굴로 전진';
    }
  }

  function updateGuideBanner() {
    var revealed = null;
    for (var i = 0; i < state.chamberAnimals.length; i++) {
      if (state.chamberAnimals[i].revealed && !state.chamberAnimals[i].rescued) {
        revealed = state.chamberAnimals[i];
        break;
      }
    }
    if (revealed) {
      $('game-guide').textContent = '🐾 ' + revealed.desc + '가 보여요! 동물을 클릭해서 구해주세요!';
    } else if (state.chamberAnimals.every(function (a) { return a.rescued; })) {
      $('game-guide').textContent = '✨ 이 층의 동물을 모두 구했어요! 아래 [다음 동굴로 전진]을 누르세요!';
    } else {
      $('game-guide').textContent = '⛏️ 앞의 블록을 클릭해 땅을 파고, 오른쪽 [제작대]에서 곡괭이를 업그레이드하세요!';
    }
  }

  // ==================== CRAFTING TABLE ====================
  function formatCostText(cost) {
    var parts = [];
    if (cost.stone) parts.push('🪨 돌 ' + cost.stone);
    if (cost.iron) parts.push('⛓️ 철 ' + cost.iron);
    if (cost.gold) parts.push('🪙 금 ' + cost.gold);
    if (cost.diamond) parts.push('💎 다이아 ' + cost.diamond);
    return parts.length ? parts.join(' · ') : '기본 지급 (무료)';
  }

  function canAfford(cost) {
    return state.ores.stone >= (cost.stone || 0) &&
           state.ores.iron >= (cost.iron || 0) &&
           state.ores.gold >= (cost.gold || 0) &&
           state.ores.diamond >= (cost.diamond || 0);
  }

  function spendCost(cost) {
    state.ores.stone -= (cost.stone || 0);
    state.ores.iron -= (cost.iron || 0);
    state.ores.gold -= (cost.gold || 0);
    state.ores.diamond -= (cost.diamond || 0);
  }

  function renderCraftModal() {
    var list = $('craft-list');
    list.innerHTML = '';
    PICKAXES.forEach(function (pick) {
      var owned = Boolean(state.ownedPickaxes[pick.id]);
      var equipped = state.equippedPickaxe === pick.id;
      var lvOk = state.level >= pick.reqLevel;
      var afford = canAfford(pick.cost);

      var card = document.createElement('div');
      card.className = 'craft-card' + (equipped ? ' equipped' : '');

      var btnLabel = '';
      var disabled = false;
      if (equipped) {
        btnLabel = '✅ 장착됨';
        disabled = true;
      } else if (owned) {
        btnLabel = '🔧 장착하기';
      } else if (!lvOk) {
        btnLabel = '🔒 Lv.' + pick.reqLevel + ' 필요';
        disabled = true;
      } else if (!afford) {
        btnLabel = '광물 부족';
        disabled = true;
      } else {
        btnLabel = '🛒 구매하기';
      }

      card.innerHTML =
        '<div>' +
          '<div class="craft-top">' +
            '<strong>' + pick.icon + ' ' + pick.name + '</strong>' +
            '<span class="craft-lv">Lv.' + pick.reqLevel + ' 이상</span>' +
          '</div>' +
          '<div class="craft-meta">' +
            '<div>채굴 힘: <strong>' + pick.power + '</strong></div>' +
            '<div>필요 광물: ' + formatCostText(pick.cost) + '</div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="mc-btn btn-small">' + btnLabel + '</button>';

      var btn = card.querySelector('button');
      btn.disabled = disabled;
      btn.addEventListener('click', function () {
        if (owned) {
          state.equippedPickaxe = pick.id;
          sfxCraft();
          showToast(pick.icon + ' ' + pick.name + '를 장착했어요!');
        } else if (lvOk && afford) {
          spendCost(pick.cost);
          state.ownedPickaxes[pick.id] = true;
          state.equippedPickaxe = pick.id;
          sfxCraft();
          showToast('🎉 ' + pick.name + ' 구매 & 장착 완료!');
        }
        updateHud();
        renderCraftModal();
      });

      list.appendChild(card);
    });
  }

  function openCraftModal() {
    if (state.screen !== 'game' || state.ended || state.countingDown) return;
    $('modal-menu').classList.add('hidden');
    state.paused = true;
    renderCraftModal();
    $('modal-craft').classList.remove('hidden');
  }

  function closeCraftModal() {
    $('modal-craft').classList.add('hidden');
    state.paused = false;
  }

  // ==================== RANKING & RESULT ====================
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
    var ladder = $('rank-ladder');
    ladder.innerHTML = '';
    RANK_TIERS.forEach(function (t) {
      var card = document.createElement('div');
      card.className = 'tier-card' + (t.isMythic ? ' mythic' : '');
      card.innerHTML =
        window.McArt.getImageHtml(t.art, t.name) +
        '<strong>' + t.name + '</strong>' +
        '<span>1 · 2 · 3 등급</span>';
      ladder.appendChild(card);
    });

    var list = loadRankings();
    var container = $('ranking-list');
    container.innerHTML = '';
    if (list.length === 0) {
      container.innerHTML = '<div class="rank-empty">아직 랭킹 기록이 없어요! 동물을 구하고 첫 번째 주인공이 되어 보세요 ⛏️</div>';
      return;
    }

    list.forEach(function (entry, idx) {
      var row = document.createElement('div');
      row.className = 'rank-row';
      row.innerHTML =
        '<div class="rank-row-left">' +
          '<strong>' + (idx + 1) + '위</strong>' +
          window.McArt.getImageHtml(entry.art || 'bronze', entry.rankTitle || '브론즈 1') +
          '<div><strong>' + escapeHtml(entry.name) + '</strong> · <span>' + escapeHtml(entry.rankTitle) + '</span></div>' +
        '</div>' +
        '<div><strong>' + entry.rescued + '마리</strong> <small>(' + formatTime(entry.elapsed) + ')</small></div>';
      container.appendChild(row);
    });
  }

  function computeFinalScore() {
    var d = getDiffConfig();
    var orePoints = state.ores.stone * 10 + state.ores.iron * 25 + state.ores.gold * 45 + state.ores.diamond * 85;
    var timeBonus = (state.rescued >= d.goal) ? Math.round(state.timeLeft * 6) : 0;
    return d.diffBonus + state.rescued * 170 + state.level * 120 + Math.min(800, orePoints) + timeBonus;
  }

  function finishGame(isVictory) {
    if (state.ended) return;
    state.ended = true;
    state.paused = true;
    state.savedRank = false;
    $('modal-menu').classList.add('hidden');
    $('modal-craft').classList.add('hidden');

    var d = getDiffConfig();
    var elapsed = TOTAL_SECONDS - Math.ceil(state.timeLeft);
    var score = computeFinalScore();
    var rank = computeRankFromScore(score);

    if (isVictory) {
      sfxLevelUp();
      $('result-emoji').textContent = '🎉';
      $('result-title').textContent = '동물 구출 대성공!';
      $('result-desc').textContent = d.label + ' 난이도 ' + d.goal + '마리를 5분 안에 모두 구했어요!';
    } else {
      playTone(220, 0.28, 'sawtooth', 0.06, 130);
      $('result-emoji').textContent = '⏰';
      $('result-title').textContent = '5분이 지났어요!';
      $('result-desc').textContent = '아쉽지만 5분 안에 목표 마리수를 다 구하지 못했어요!';
    }

    var badge = $('result-rank-badge');
    badge.className = 'result-rank-badge' + (rank.isMythic ? ' mythic' : '');
    badge.innerHTML =
      window.McArt.getImageHtml(rank.art, rank.fullTitle) +
      '<div><small>획득 랭킹 등급</small><br><strong>' + rank.fullTitle + '</strong></div>';

    $('result-animals').textContent = state.rescued + ' / ' + d.goal + '마리';
    $('result-time').textContent = formatTime(elapsed);
    $('result-level').textContent = 'Lv.' + state.level;
    $('result-score').textContent = score.toLocaleString('ko-KR') + '점';

    $('btn-save-rank').disabled = false;
    $('btn-save-rank').textContent = '🏆 랭킹 등록';
    $('modal-result').classList.remove('hidden');
  }

  function saveCurrentRank() {
    if (state.savedRank) return;
    var name = ($('input-player-name').value || '').trim() || '장유준';
    var elapsed = TOTAL_SECONDS - Math.ceil(state.timeLeft);
    var score = computeFinalScore();
    var rank = computeRankFromScore(score);

    var list = loadRankings();
    list.push({
      name: name,
      score: score,
      rankTitle: rank.fullTitle,
      art: rank.art,
      rescued: state.rescued,
      elapsed: elapsed,
      diff: state.difficulty
    });
    list.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.elapsed - b.elapsed;
    });
    saveRankings(list.slice(0, 12));
    state.savedRank = true;
    $('btn-save-rank').disabled = true;
    $('btn-save-rank').textContent = '✅ 등록 완료';
    showToast('🏆 ' + rank.fullTitle + ' 등급으로 랭킹에 등록되었어요!');
  }

  // ==================== PARTICLES & 1ST-PERSON VOXEL RENDERER ====================
  function spawnParticles(nx, ny, color, count) {
    for (var i = 0; i < count; i++) {
      state.particles.push({
        x: nx,
        y: ny,
        vx: (Math.random() - 0.5) * 0.65,
        vy: -Math.random() * 0.45 - 0.1,
        size: 6 + Math.random() * 7,
        color: color,
        life: 0.55 + Math.random() * 0.25,
        maxLife: 0.8
      });
    }
  }

  function renderFP(nowSec) {
    var canvas = $('mc-canvas');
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

    var walkZoom = state.walkTimer > 0 ? Math.sin((state.walkTimer / 0.65) * Math.PI) * 0.08 : 0;
    var bob = state.walkTimer > 0 ? Math.sin(nowSec * 22) * 8 : 0;

    // 1. Background sky or deep cavern ceiling
    if (state.depth === 1) {
      var sky = ctx.createLinearGradient(0, 0, 0, h * 0.35);
      sky.addColorStop(0, '#38BDF8');
      sky.addColorStop(1, '#BAE6FD');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);
    } else {
      var cave = ctx.createLinearGradient(0, 0, 0, h);
      cave.addColorStop(0, '#0F172A');
      cave.addColorStop(1, '#1E293B');
      ctx.fillStyle = cave;
      ctx.fillRect(0, 0, w, h);
    }

    // Center block-wall viewport rectangle (with look parallax & walk zoom)
    var wallW = Math.min(w * 0.56, 560) * (1 + walkZoom);
    var wallH = Math.min(h * 0.56, 400) * (1 + walkZoom);
    var wallX = (w - wallW) * 0.5 + state.lookX * 36;
    var wallY = (h - wallH) * 0.52 + state.lookY * 22 + bob;

    // 2. 1st-Person Perspective Side Walls, Ceiling & Floor
    // Left Tunnel Wall
    ctx.fillStyle = state.depth === 1 ? '#64748B' : '#334155';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(wallX, wallY);
    ctx.lineTo(wallX, wallY + wallH);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Right Tunnel Wall
    ctx.fillStyle = state.depth === 1 ? '#64748B' : '#334155';
    ctx.beginPath();
    ctx.moveTo(w, 0);
    ctx.lineTo(wallX + wallW, wallY);
    ctx.lineTo(wallX + wallW, wallY + wallH);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Ceiling
    if (state.depth > 1) {
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(w, 0);
      ctx.lineTo(wallX + wallW, wallY);
      ctx.lineTo(wallX, wallY);
      ctx.closePath();
      ctx.fill();
    } else {
      // Grassy surface edge above mine pit on Layer 1
      ctx.fillStyle = '#4ADE80';
      ctx.fillRect(wallX - 18, wallY - 18, wallW + 36, 20);
      ctx.strokeRect(wallX - 18, wallY - 18, wallW + 36, 20);
    }

    // Tunnel Floor
    ctx.fillStyle = '#78350F';
    ctx.beginPath();
    ctx.moveTo(wallX, wallY + wallH);
    ctx.lineTo(wallX + wallW, wallY + wallH);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cozy wall torches
    [wallX - 28, wallX + wallW + 28].forEach(function (tx) {
      var ty = wallY + wallH * 0.35;
      ctx.fillStyle = '#78350F';
      ctx.fillRect(tx - 5, ty, 10, 32);
      ctx.fillStyle = 'rgba(253, 224, 71, 0.35)';
      ctx.beginPath();
      ctx.arc(tx, ty - 6, 22 + Math.sin(nowSec * 9) * 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F97316';
      ctx.fillRect(tx - 6, ty - 12, 12, 12);
      ctx.fillStyle = '#FEF08A';
      ctx.fillRect(tx - 3, ty - 9, 6, 6);
    });

    // 3. Carved Inner Cave Backdrop behind the 5x4 blocks
    var caveGrad = ctx.createLinearGradient(wallX, wallY, wallX, wallY + wallH);
    caveGrad.addColorStop(0, '#0F172A');
    caveGrad.addColorStop(1, '#1E293B');
    ctx.fillStyle = caveGrad;
    ctx.fillRect(wallX, wallY, wallW, wallH);

    // Subtle cavern rock background lines
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 2;
    ctx.strokeRect(wallX + 6, wallY + 6, wallW - 12, wallH - 12);

    var cellW = wallW / GRID_COLS;
    var cellH = wallH / GRID_ROWS;
    var imgs = window.McArt.getLoadedImages();

    // 4. Trapped Animals sitting inside the carved cave wall
    state.animalHitboxes = [];
    state.chamberAnimals.forEach(function (a) {
      if (a.rescued) return;
      var ax = wallX + a.c0 * cellW;
      var ay = wallY + a.r0 * cellH;
      var aw = cellW * 2;
      var ah = cellH * 2;

      if (a.revealed) {
        // Glowing rescue alcove aura
        var glow = ctx.createRadialGradient(ax + aw * 0.5, ay + ah * 0.5, 10, ax + aw * 0.5, ay + ah * 0.5, aw * 0.6);
        glow.addColorStop(0, 'rgba(253, 224, 71, 0.55)');
        glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(ax, ay, aw, ah);
      }

      var img = imgs[a.id];
      var bobY = Math.sin(nowSec * 4.5 + a.c0) * 4;
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, ax + aw * 0.14, ay + ah * 0.14 + bobY, aw * 0.72, ah * 0.72);
      }

      if (a.revealed) {
        state.animalHitboxes.push({ animal: a, x: ax, y: ay, w: aw, h: ah });
      }
    });

    // 5. 5x4 Mineable Voxel Blocks
    state.blockHitboxes = [];
    for (var r = 0; r < GRID_ROWS; r++) {
      for (var c = 0; c < GRID_COLS; c++) {
        var blk = state.blocks[r][c];
        if (blk.broken) continue;

        var info = BLOCK_TYPES[blk.type];
        var bx = wallX + c * cellW;
        var by = wallY + r * cellH;

        ctx.fillStyle = blk.flash > 0 ? '#FEF08A' : info.base;
        ctx.fillRect(bx, by, cellW, cellH);

        // Grass top for dirt
        if (blk.type === 'dirt') {
          ctx.fillStyle = info.top;
          ctx.fillRect(bx, by, cellW, cellH * 0.24);
        } else {
          // Voxel highlight top edge
          ctx.fillStyle = info.top;
          ctx.fillRect(bx, by, cellW, cellH * 0.12);
        }

        // Ore flecks
        ctx.fillStyle = info.speck;
        ctx.fillRect(bx + cellW * 0.18, by + cellH * 0.34, cellW * 0.18, cellH * 0.18);
        ctx.fillRect(bx + cellW * 0.62, by + cellH * 0.28, cellW * 0.16, cellH * 0.16);
        ctx.fillRect(bx + cellW * 0.42, by + cellH * 0.64, cellW * 0.2, cellH * 0.18);

        // Block border
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.75)';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(bx, by, cellW, cellH);

        // Cracks based on damage
        var dmgRatio = 1 - blk.hp / blk.maxHp;
        if (dmgRatio > 0) {
          ctx.strokeStyle = '#0F172A';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(bx + cellW * 0.2, by + cellH * 0.25);
          ctx.lineTo(bx + cellW * 0.5, by + cellH * 0.52);
          ctx.lineTo(bx + cellW * 0.78, by + cellH * 0.35);
          if (dmgRatio > 0.45) {
            ctx.moveTo(bx + cellW * 0.5, by + cellH * 0.52);
            ctx.lineTo(bx + cellW * 0.3, by + cellH * 0.82);
            ctx.lineTo(bx + cellW * 0.7, by + cellH * 0.78);
          }
          ctx.stroke();
        }

        state.blockHitboxes.push({ r: r, c: c, x: bx, y: by, w: cellW, h: cellH });
      }
    }

    // Redraw Speech Bubbles ON TOP of partially broken blocks for revealed animals!
    state.chamberAnimals.forEach(function (a) {
      if (a.rescued || !a.revealed) return;
      var cx = wallX + (a.c0 + 1) * cellW;
      var ty = wallY + a.r0 * cellH - 8;
      ctx.font = 'bold 13px Jua, sans-serif';
      var txt = '👆 ' + a.name + ' 구출하기!';
      var bw = ctx.measureText(txt).width + 22;
      ctx.fillStyle = '#FCE7F3';
      ctx.strokeStyle = '#BE185D';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(cx - bw * 0.5, ty - 26, bw, 28, 12) : ctx.rect(cx - bw * 0.5, ty - 26, bw, 28);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#9D174D';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, cx, ty - 12);
    });

    // 6. 3D Crafting Table on the Right Tunnel Wall (clickable!)
    var ctw = Math.min(115, (w - (wallX + wallW)) * 0.65);
    if (ctw > 46) {
      var ctxX = wallX + wallW + Math.max(14, (w - (wallX + wallW) - ctw) * 0.35);
      var ctyY = wallY + wallH * 0.55;
      var cth = ctw * 0.92;

      // Top angled surface
      ctx.fillStyle = '#F59E0B';
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(ctxX + 12, ctyY - 20);
      ctx.lineTo(ctxX + ctw + 12, ctyY - 12);
      ctx.lineTo(ctxX + ctw, ctyY);
      ctx.lineTo(ctxX, ctyY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Front wooden face
      ctx.fillStyle = '#B45309';
      ctx.fillRect(ctxX, ctyY, ctw, cth);
      ctx.strokeRect(ctxX, ctyY, ctw, cth);

      // Tool silhouette pattern on front
      ctx.fillStyle = '#78350F';
      ctx.fillRect(ctxX + ctw * 0.18, ctyY + cth * 0.22, ctw * 0.64, cth * 0.14);
      ctx.fillRect(ctxX + ctw * 0.44, ctyY + cth * 0.36, ctw * 0.12, cth * 0.42);

      // Label
      ctx.fillStyle = '#FEF08A';
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2.5;
      ctx.fillRect(ctxX - 6, ctyY - 52, ctw + 12, 26);
      ctx.strokeRect(ctxX - 6, ctyY - 52, ctw + 12, 26);
      ctx.fillStyle = '#1E293B';
      ctx.font = 'bold 14px Jua, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🪵 클릭! 제작대', ctxX + ctw * 0.5, ctyY - 39);

      state.craftHitbox = { x: ctxX - 8, y: ctyY - 54, w: ctw + 20, h: cth + 60 };
    } else {
      state.craftHitbox = null;
    }

    // 7. Debris Particles
    for (var pi = state.particles.length - 1; pi >= 0; pi--) {
      var pt = state.particles[pi];
      ctx.fillStyle = pt.color;
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillRect(pt.x * w - pt.size * 0.5, pt.y * h - pt.size * 0.5, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    // Floating Texts
    for (var fi = state.floatTexts.length - 1; fi >= 0; fi--) {
      var ft = state.floatTexts[fi];
      var alpha = Math.max(0, ft.life / ft.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = 'bold 22px Jua, sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 5;
      ctx.strokeText(ft.text, ft.x * w, ft.y * h);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x * w, ft.y * h);
      ctx.restore();
    }

    // 8. 1st-Person Held Pickaxe (bottom-right foreground)
    renderHeldPickaxe(ctx, w, h, nowSec);
  }

  function renderHeldPickaxe(ctx, w, h, nowSec) {
    var pick = getEquippedPickaxe();
    var swing = state.swingTimer > 0 ? Math.sin((state.swingTimer / 0.16) * Math.PI) : 0;
    var px = w * 0.84 - swing * 48;
    var py = h * 0.85 + Math.sin(nowSec * 3) * 4 - swing * 36;
    var angle = -0.35 - swing * 0.95;

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(angle);

    // Handle
    ctx.fillStyle = '#92400E';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 3;
    ctx.fillRect(-10, -85, 18, 125);
    ctx.strokeRect(-10, -85, 18, 125);

    // Pickaxe Head
    ctx.fillStyle = pick.color;
    ctx.strokeStyle = pick.edge;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-66, -72);
    ctx.lineTo(-10, -96);
    ctx.lineTo(54, -92);
    ctx.lineTo(66, -68);
    ctx.lineTo(14, -68);
    ctx.lineTo(-42, -52);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  // ==================== INTERACTION ====================
  function mineBlock(r, c, clickNx, clickNy) {
    var blk = state.blocks[r][c];
    if (!blk || blk.broken) return;

    var pick = getEquippedPickaxe();
    var info = BLOCK_TYPES[blk.type];
    blk.hp -= pick.power;
    blk.flash = 0.08;
    state.swingTimer = 0.16;

    if (blk.hp > 0) {
      sfxHit();
      spawnParticles(clickNx, clickNy, info.speck, 5);
      return;
    }

    blk.broken = true;
    state.blocksBrokenInChamber++;
    sfxBreak(info.ore);
    spawnParticles(clickNx, clickNy, info.base, 12);
    spawnParticles(clickNx, clickNy, info.speck, 6);

    state.ores[info.ore] += info.drop;
    var oreLabel = info.ore === 'diamond' ? '💎 다이아' : (info.ore === 'gold' ? '🪙 금' : (info.ore === 'iron' ? '⛓️ 철' : '🪨 돌'));
    state.floatTexts.push({
      text: '+' + info.drop + ' ' + oreLabel,
      x: clickNx,
      y: clickNy - 0.03,
      color: info.ore === 'diamond' ? '#7DD3FC' : '#FEF08A',
      life: 0.9,
      maxLife: 0.9
    });

    addXp(info.xp);
    checkAnimalReveal();
    updateHud();
  }

  function handleCanvasClick(e) {
    if (state.screen !== 'game' || state.ended || state.paused || state.countingDown) return;

    ensureAudio();
    var canvas = $('mc-canvas');
    var rect = canvas.getBoundingClientRect();
    var sx = e.clientX - rect.left;
    var sy = e.clientY - rect.top;
    var nx = sx / rect.width;
    var ny = sy / rect.height;

    function hit(box) {
      return box && sx >= box.x && sx <= box.x + box.w && sy >= box.y && sy <= box.y + box.h;
    }

    // 1. Click Crafting Table in 3D world
    if (hit(state.craftHitbox)) {
      openCraftModal();
      return;
    }

    // 2. Click un-broken block in front (blocks take priority over animal behind unbroken cells)
    for (var i = 0; i < state.blockHitboxes.length; i++) {
      var b = state.blockHitboxes[i];
      if (hit(b)) {
        mineBlock(b.r, b.c, nx, ny);
        return;
      }
    }

    // 3. Click revealed trapped animal behind cleared blocks
    for (var j = 0; j < state.animalHitboxes.length; j++) {
      var ah = state.animalHitboxes[j];
      if (hit(ah)) {
        rescueAnimal(ah.animal);
        return;
      }
    }
  }

  // ==================== LOOP & FLOW ====================
  function updateGame(dt) {
    if (state.swingTimer > 0) state.swingTimer = Math.max(0, state.swingTimer - dt);
    if (state.walkTimer > 0) state.walkTimer = Math.max(0, state.walkTimer - dt);

    for (var r = 0; r < GRID_ROWS; r++) {
      for (var c = 0; c < GRID_COLS; c++) {
        if (state.blocks[r] && state.blocks[r][c] && state.blocks[r][c].flash > 0) {
          state.blocks[r][c].flash = Math.max(0, state.blocks[r][c].flash - dt);
        }
      }
    }

    for (var i = state.particles.length - 1; i >= 0; i--) {
      var p = state.particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 1.4 * dt;
      if (p.life <= 0) state.particles.splice(i, 1);
    }

    for (var j = state.floatTexts.length - 1; j >= 0; j--) {
      var ft = state.floatTexts[j];
      ft.life -= dt;
      ft.y -= 0.08 * dt;
      if (ft.life <= 0) state.floatTexts.splice(j, 1);
    }

    if (state.paused || state.ended || state.countingDown) return;

    state.timeLeft -= dt;
    secAccum += dt;
    if (secAccum >= 0.25) {
      secAccum = 0;
      $('hud-timer').textContent = formatTime(state.timeLeft);
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      $('hud-timer').textContent = '00:00';
      finishGame(false);
    }
  }

  function frame(ts) {
    if (!lastFrameTs) lastFrameTs = ts;
    var dt = Math.min(0.05, (ts - lastFrameTs) / 1000);
    lastFrameTs = ts;

    if (state.screen === 'game') {
      updateGame(dt);
      renderFP(ts / 1000);
    }
    requestAnimationFrame(frame);
  }

  function beginPlayAfterCountdown() {
    state.screen = 'game';
    state.timeLeft = TOTAL_SECONDS;
    state.paused = false;
    state.countingDown = false;
    state.ended = false;
    state.savedRank = false;
    state.rescued = 0;
    state.level = 1;
    state.xp = 0;
    state.depth = 1;
    state.ores = { stone: 0, iron: 0, gold: 0, diamond: 0 };
    state.ownedPickaxes = { wood: true };
    state.equippedPickaxe = 'wood';
    state.particles = [];
    state.floatTexts = [];

    $('screen-start').classList.add('hidden');
    $('screen-start').classList.remove('active');
    $('screen-game').classList.remove('hidden');
    $('screen-game').classList.add('active');
    $('modal-result').classList.add('hidden');
    $('modal-menu').classList.add('hidden');
    $('modal-craft').classList.add('hidden');

    generateChamber(1);
    updateHud();
    startBgm();
  }

  function startWithCountdown() {
    ensureAudio();
    $('modal-result').classList.add('hidden');
    $('modal-settings').classList.add('hidden');
    $('modal-ranking').classList.add('hidden');

    state.countingDown = true;
    var ov = $('countdown-overlay');
    var numEl = $('countdown-number');
    ov.classList.remove('hidden');

    var steps = ['1', '2', '3', '⛏️ 출발!'];
    var idx = 0;

    function nextStep() {
      if (idx >= steps.length) {
        ov.classList.add('hidden');
        beginPlayAfterCountdown();
        return;
      }
      numEl.textContent = steps[idx];
      numEl.style.animation = 'none';
      void numEl.offsetWidth;
      numEl.style.animation = 'popNum 0.55s ease';
      playTone(idx === 3 ? 1046.5 : 523.25 + idx * 130, 0.14, 'triangle', 0.08);
      idx++;
      setTimeout(nextStep, idx === steps.length ? 480 : 620);
    }

    nextStep();
  }

  function returnToStartScreen() {
    state.screen = 'start';
    state.paused = true;
    state.ended = true;
    $('modal-menu').classList.add('hidden');
    $('modal-craft').classList.add('hidden');
    $('modal-result').classList.add('hidden');
    $('screen-game').classList.add('hidden');
    $('screen-game').classList.remove('active');
    $('screen-start').classList.remove('hidden');
    $('screen-start').classList.add('active');
  }

  function openPauseMenu() {
    if (state.screen !== 'game' || state.ended || state.countingDown) return;
    state.paused = true;
    var d = getDiffConfig();
    $('menu-rescued-summary').textContent = state.rescued + ' / ' + d.goal;
    $('menu-level-summary').textContent = 'Lv.' + state.level + ' · ' + d.label;
    $('modal-menu').classList.remove('hidden');
  }

  function resumeFromPauseMenu() {
    $('modal-menu').classList.add('hidden');
    state.paused = false;
  }

  function initInputs() {
    $('btn-start').addEventListener('click', startWithCountdown);
    $('btn-result-restart').addEventListener('click', startWithCountdown);
    $('btn-result-home').addEventListener('click', returnToStartScreen);

    $('btn-start-exit').addEventListener('click', function () {
      window.location.href = '../index.html';
    });
    $('btn-game-exit').addEventListener('click', returnToStartScreen);
    $('btn-menu-exit').addEventListener('click', returnToStartScreen);

    $('btn-start-settings').addEventListener('click', function () {
      updateStartDiffBadge();
      $('modal-settings').classList.remove('hidden');
    });
    $('btn-settings-close').addEventListener('click', function () {
      $('modal-settings').classList.add('hidden');
    });
    $('btn-settings-sound').addEventListener('click', toggleSound);

    document.querySelectorAll('.diff-card').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.difficulty = btn.getAttribute('data-diff') || 'medium';
        updateStartDiffBadge();
        playTone(660, 0.08, 'triangle', 0.06);
      });
    });

    $('btn-start-ranking').addEventListener('click', function () {
      renderRankingModal();
      $('modal-ranking').classList.remove('hidden');
    });
    $('btn-ranking-close').addEventListener('click', function () {
      $('modal-ranking').classList.add('hidden');
    });

    $('btn-sound-start').addEventListener('click', toggleSound);
    $('btn-sound').addEventListener('click', toggleSound);

    $('btn-open-menu').addEventListener('click', openPauseMenu);
    $('btn-menu-resume').addEventListener('click', resumeFromPauseMenu);
    $('btn-menu-craft').addEventListener('click', openCraftModal);

    $('btn-open-craft').addEventListener('click', openCraftModal);
    $('btn-craft-close').addEventListener('click', closeCraftModal);
    $('btn-next-chamber').addEventListener('click', advanceChamber);
    $('btn-save-rank').addEventListener('click', saveCurrentRank);

    var canvas = $('mc-canvas');
    canvas.addEventListener('click', handleCanvasClick);
    canvas.addEventListener('pointermove', function (e) {
      var rect = canvas.getBoundingClientRect();
      state.lookX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      state.lookY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });

    window.addEventListener('keydown', function (e) {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;

      if (e.code === 'Escape') {
        if (!$('modal-craft').classList.contains('hidden')) {
          closeCraftModal();
        } else if (!$('modal-menu').classList.contains('hidden')) {
          resumeFromPauseMenu();
        } else if (state.screen === 'game' && !state.ended) {
          openPauseMenu();
        } else {
          $('modal-settings').classList.add('hidden');
          $('modal-ranking').classList.add('hidden');
        }
        return;
      }

      if ((e.code === 'Space' || e.code === 'KeyW' || e.code === 'ArrowUp') && state.screen === 'game' && !state.paused && !state.ended) {
        if (state.chamberAnimals.every(function (a) { return a.rescued; })) {
          e.preventDefault();
          advanceChamber();
        }
      }
    });
  }

  function init() {
    $('start-animals-row').innerHTML =
      window.McArt.getImageHtml('turtle', '거북이') +
      window.McArt.getImageHtml('nemo', '니모') +
      window.McArt.getImageHtml('crab', '게');

    updateStartDiffBadge();
    syncSoundButtons();
    initInputs();

    window.McArt.preloadAll(function () {
      requestAnimationFrame(frame);
    });
  }

  init();
})();
