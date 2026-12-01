(function () {
  'use strict';

  var STORAGE_KEY = 'magic_fox_v1';

  var FRIENDS = {
    injured_dragon: {
      id: 'injured_dragon',
      name: '다친 용 친구',
      zone: 'meadow',
      x: 22,
      y: 34,
      desc: '에르비아 약초와 테이프 붕대가 필요해요!'
    },
    stone_pulse: {
      id: 'stone_pulse',
      name: '스톤 펄스 친구',
      zone: 'meadow',
      x: 76,
      y: 68,
      desc: '경계심이 많지만 친해지면 마법 돌을 줘요!'
    },
    octopus_cat: {
      id: 'octopus_cat',
      name: '문어 고양이 친구',
      zone: 'starforest',
      x: 22,
      y: 66,
      desc: '마법 재료 3가지(스티커, 돌, 별)를 모아 주세요!'
    },
    love_dragon: {
      id: 'love_dragon',
      name: '러브 드래곤',
      zone: 'starforest',
      x: 80,
      y: 28,
      desc: '몽유병으로 숲을 헤매고 있는 아기 용이에요!'
    },
    angel_dragon: {
      id: 'angel_dragon',
      name: '엔젤 드래곤',
      zone: 'starforest',
      x: 76,
      y: 70,
      desc: '러브 드래곤을 찾으면 엄청난 기술을 알려 줘요!'
    }
  };

  var MONSTERS = {
    ervia_gem: {
      id: 'ervia_gem',
      name: '에르비아 보석 몬스터',
      role: '보석 몬스터',
      zone: 'meadow',
      x: 76,
      y: 32,
      maxHp: 12,
      attackMs: 3200,
      dropLabel: '에르비아 약초 + 고기',
      dropItem: 'ervia_herb'
    },
    sticker_tape: {
      id: 'sticker_tape',
      name: '스티커 테이프 몬스터',
      role: '장난꾸러기 몬스터',
      zone: 'starforest',
      x: 47,
      y: 30,
      maxHp: 18,
      attackMs: 2800,
      dropLabel: '감정 스티커 + 테이프 붕대',
      dropItem: 'sticker'
    },
    star_monster: {
      id: 'star_monster',
      name: '스타 몬스터',
      role: '보스의 왼팔! (달 위에서 잡기 어려움)',
      zone: 'moonsanctuary',
      x: 28,
      y: 42,
      maxHp: 38,
      attackMs: 2400,
      dropLabel: '마법 별 + 고기',
      dropItem: 'star'
    },
    boss_angelstar: {
      id: 'boss_angelstar',
      name: '엔젤스타 몬스터',
      role: '이 숲의 최종 보스!',
      zone: 'moonsanctuary',
      x: 74,
      y: 44,
      maxHp: 85,
      attackMs: 2200,
      dropLabel: '빛나는 숲의 평화!',
      dropItem: null
    }
  };

  var DEFAULT_LEADERBOARD = [
    { name: '박지현', level: 12, friends: 3, boss: false },
    { name: '이아호 마스터', level: 20, friends: 5, boss: true },
    { name: '엔젤 친구', level: 9, friends: 2, boss: false }
  ];

  // ==================== WEB AUDIO SYNTH ====================
  var MagicAudio = {
    ctx: null,
    muted: false,
    bgmTimer: null,
    bgmStep: 0,
    ensure: function () {
      if (this.muted) return null;
      try {
        if (!this.ctx) {
          var AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return null;
          this.ctx = new AudioCtx();
        }
        if (this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
        return this.ctx;
      } catch (e) {
        return null;
      }
    },
    tone: function (freq, dur, type, delay, vol) {
      var ctx = this.ensure();
      if (!ctx) return;
      try {
        var now = ctx.currentTime + (delay || 0);
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(vol || 0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur);
      } catch (e) {}
    },
    startBgm: function () {
      if (this.bgmTimer || this.muted) return;
      var self = this;
      var melody = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 783.99];
      this.bgmTimer = setInterval(function () {
        if (self.muted) return;
        var note = melody[self.bgmStep % melody.length];
        self.tone(note, 0.32, 'sine', 0, 0.03);
        self.bgmStep += 1;
      }, 520);
    },
    stopBgm: function () {
      if (this.bgmTimer) {
        clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
    },
    wakeUp: function () {
      this.tone(523.25, 0.16, 'triangle', 0, 0.1);
      this.tone(659.25, 0.16, 'triangle', 0.09, 0.1);
      this.tone(783.99, 0.24, 'triangle', 0.18, 0.11);
    },
    obtain: function () {
      this.tone(659.25, 0.14, 'triangle', 0, 0.1);
      this.tone(987.77, 0.24, 'triangle', 0.08, 0.1);
    },
    munch: function () {
      this.tone(380 + Math.random() * 90, 0.08, 'sine', 0, 0.09);
    },
    evolve: function () {
      var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      for (var i = 0; i < notes.length; i++) {
        this.tone(notes[i], 0.28, 'triangle', i * 0.08, 0.11);
      }
    },
    teleport: function () {
      this.tone(880, 0.16, 'sine', 0, 0.09);
      this.tone(1174.66, 0.22, 'sine', 0.06, 0.09);
    },
    hit: function () {
      this.tone(280, 0.08, 'triangle', 0, 0.1);
    },
    hurt: function () {
      this.tone(180, 0.18, 'sawtooth', 0, 0.06);
    },
    beam: function () {
      this.tone(783.99, 0.18, 'triangle', 0, 0.12);
      this.tone(1046.5, 0.22, 'triangle', 0.06, 0.12);
      this.tone(1567.98, 0.32, 'sine', 0.12, 0.12);
    },
    questClear: function () {
      this.evolve();
    }
  };

  // ==================== STATE ====================
  var state = {
    level: 1,
    evoGauge: 0,
    hp: 5,
    maxHp: 5,
    stamina: 100,
    maxStamina: 100,
    zone: 'home',
    posX: 50,
    posY: 58,
    isRunning: false,
    isEating: false,
    eatingTimer: null,
    foods: { apple: 2, meat: 1 },
    items: {
      ervia_herb: false,
      bandage: false,
      stone: false,
      sticker: false,
      star: false
    },
    stoneTrustStep: 0,
    loveDragonFollowing: false,
    hasAngelBeam: false,
    helpedFriends: {},
    defeatedMonsters: {},
    bossDefeated: false,
    victoryShown: false,
    worldFoodNodes: [],
    battle: null,
    attackTimer: null,
    beamCooldown: false,
    activeDialogFriendId: null,
    leaderboard: DEFAULT_LEADERBOARD.slice()
  };

  var bannerTimer = null;
  var homeHealTimer = null;

  function $(id) {
    return document.getElementById(id);
  }

  function loadStorage() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (typeof p.level === 'number') state.level = Math.max(1, Math.min(20, p.level));
      if (typeof p.evoGauge === 'number') state.evoGauge = p.evoGauge;
      if (typeof p.hp === 'number') state.hp = Math.max(1, Math.min(5, p.hp));
      if (typeof p.stamina === 'number') state.stamina = Math.max(0, Math.min(100, p.stamina));
      if (p.foods) state.foods = p.foods;
      if (p.items) state.items = p.items;
      if (typeof p.stoneTrustStep === 'number') state.stoneTrustStep = p.stoneTrustStep;
      if (typeof p.loveDragonFollowing === 'boolean') state.loveDragonFollowing = p.loveDragonFollowing;
      if (typeof p.hasAngelBeam === 'boolean') state.hasAngelBeam = p.hasAngelBeam;
      if (p.helpedFriends) state.helpedFriends = p.helpedFriends;
      if (p.defeatedMonsters) state.defeatedMonsters = p.defeatedMonsters;
      if (typeof p.bossDefeated === 'boolean') state.bossDefeated = p.bossDefeated;
      if (typeof p.victoryShown === 'boolean') state.victoryShown = p.victoryShown;
      if (Array.isArray(p.leaderboard) && p.leaderboard.length) state.leaderboard = p.leaderboard;
    } catch (e) {}
  }

  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        level: state.level,
        evoGauge: state.evoGauge,
        hp: state.hp,
        stamina: state.stamina,
        foods: state.foods,
        items: state.items,
        stoneTrustStep: state.stoneTrustStep,
        loveDragonFollowing: state.loveDragonFollowing,
        hasAngelBeam: state.hasAngelBeam,
        helpedFriends: state.helpedFriends,
        defeatedMonsters: state.defeatedMonsters,
        bossDefeated: state.bossDefeated,
        victoryShown: state.victoryShown,
        leaderboard: state.leaderboard
      }));
    } catch (e) {}
  }

  function getLevelTitle(lvl) {
    if (lvl >= 20) return '완전체 20미호!';
    if (lvl === 10) return '황금 십미호';
    if (lvl === 9) return '신비의 구미호';
    if (lvl === 1) return '아기 이아호';
    return '꼬리 ' + lvl + '개 이아호';
  }

  function showObtainBanner(msg) {
    var el = $('obtain-banner');
    el.textContent = msg;
    el.classList.remove('hidden');
    if (bannerTimer) clearTimeout(bannerTimer);
    bannerTimer = setTimeout(function () {
      el.classList.add('hidden');
    }, 2600);
  }

  function addEvoGauge(amount) {
    if (state.level >= 20) {
      state.evoGauge = 100;
      return;
    }
    state.evoGauge += amount;
    updateHudAndDock();
    saveStorage();
  }

  function updateHudAndDock() {
    var hearts = '';
    for (var i = 0; i < state.maxHp; i++) {
      hearts += i < state.hp ? '❤️' : '🤍';
    }
    $('hud-hp-hearts').textContent = hearts;
    $('hud-hp-text').textContent = state.hp + '/' + state.maxHp;

    $('hud-stamina-fill').style.width = Math.round(state.stamina) + '%';
    $('hud-stamina-text').textContent = Math.round(state.stamina) + '/' + state.maxStamina;

    var evoDisplay = state.level >= 20 ? 100 : Math.min(100, Math.round(state.evoGauge));
    $('hud-evo-fill').style.width = evoDisplay + '%';
    $('hud-evo-text').textContent = state.level >= 20 ? 'MAX!' : evoDisplay + '%';
    $('hud-level-badge').textContent = 'Lv.' + state.level + ' ' + getLevelTitle(state.level) + ' (꼬리 ' + state.level + '개)';

    var totalFoods = (state.foods.apple || 0) + (state.foods.meat || 0);
    $('food-count-badge').textContent = totalFoods;

    var evBtn = $('btn-evolve');
    if (state.level < 20 && state.evoGauge >= 100) {
      evBtn.disabled = false;
      evBtn.classList.add('ready');
      evBtn.textContent = '✨ 진화하기! (꼬리 +1)';
    } else if (state.level >= 20) {
      evBtn.disabled = true;
      evBtn.classList.remove('ready');
      evBtn.textContent = '👑 20미호 달성!';
    } else {
      evBtn.disabled = true;
      evBtn.classList.remove('ready');
      evBtn.textContent = '✨ 진화 (' + Math.min(99, Math.round(state.evoGauge)) + '%)';
    }

    var runBtn = $('btn-run-toggle');
    runBtn.textContent = state.isRunning ? '🏃 뛰기 모드' : '🚶 걷기 모드';
    if (state.isRunning) runBtn.classList.add('active-run');
    else runBtn.classList.remove('active-run');

    // Bag summary chips
    var bagHtml =
      '<span class="bag-chip">🍎 ' + (state.foods.apple || 0) + '</span>' +
      '<span class="bag-chip">🍖 ' + (state.foods.meat || 0) + '</span>';
    if (state.items.ervia_herb) bagHtml += '<span class="bag-chip">🌿 약초</span>';
    if (state.items.bandage) bagHtml += '<span class="bag-chip">🩹 붕대</span>';
    if (state.items.stone) bagHtml += '<span class="bag-chip">🪨 돌</span>';
    if (state.items.sticker) bagHtml += '<span class="bag-chip">🏷️ 스티커</span>';
    if (state.items.star) bagHtml += '<span class="bag-chip">⭐ 별</span>';
    if (state.hasAngelBeam) bagHtml += '<span class="bag-chip">🌟 매직 빔</span>';
    $('bag-summary').innerHTML = bagHtml;

    updatePlayerSprite();
  }

  function updatePlayerSprite() {
    var mode = state.isEating ? 'eat' : (state.isRunning ? 'run' : 'walk');
    $('player-fox-art').innerHTML = MagicArt.getFoxSvg(state.level, mode);

    var foxEl = $('player-fox');
    foxEl.classList.toggle('running', state.isRunning && !state.isEating);
    foxEl.classList.toggle('walking', !state.isRunning && !state.isEating);

    var follower = $('player-follower');
    if (state.loveDragonFollowing && !state.helpedFriends.angel_dragon) {
      follower.innerHTML = MagicArt.getFriendSvg('love_dragon', true);
      follower.classList.remove('hidden');
    } else {
      follower.classList.add('hidden');
    }
  }

  function spawnZoneFoods(zone) {
    if (zone === 'home') {
      state.worldFoodNodes = [
        { uid: 'home_apple', type: 'apple', x: 24, y: 72 },
        { uid: 'home_meat', type: 'meat', x: 76, y: 74 }
      ];
      return;
    }
    if (zone === 'meadow') {
      state.worldFoodNodes = [
        { uid: 'm_a1', type: 'apple', x: 18, y: 74 },
        { uid: 'm_a2', type: 'apple', x: 48, y: 44 },
        { uid: 'm_m1', type: 'meat', x: 46, y: 80 }
      ];
      return;
    }
    if (zone === 'starforest') {
      state.worldFoodNodes = [
        { uid: 's_a1', type: 'apple', x: 18, y: 30 },
        { uid: 's_m1', type: 'meat', x: 48, y: 80 }
      ];
      return;
    }
    state.worldFoodNodes = [
      { uid: 'b_a1', type: 'apple', x: 20, y: 82 },
      { uid: 'b_m1', type: 'meat', x: 80, y: 82 }
    ];
  }

  function switchZone(zone, withTeleportFx) {
    state.zone = zone;
    state.posX = 50;
    state.posY = 66;
    $('player-fox').style.left = '50%';
    $('player-fox').style.top = '66%';

    var tabs = document.querySelectorAll('.zone-tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle('active', tabs[i].getAttribute('data-zone') === zone);
    }

    var stage = $('world-stage');
    stage.className = 'world-stage zone-' + zone;

    if (withTeleportFx) {
      MagicAudio.teleport();
      var fx = $('teleport-fx');
      fx.classList.remove('hidden');
      setTimeout(function () { fx.classList.add('hidden'); }, 540);
    }

    spawnZoneFoods(zone);
    renderWorldEntities();
    updateHudAndDock();
  }

  function renderWorldEntities() {
    var container = $('world-entities');
    container.innerHTML = '';

    if (state.zone === 'home') {
      var house = document.createElement('button');
      house.type = 'button';
      house.className = 'entity-node house-node';
      house.style.left = '50%';
      house.style.top = '34%';
      house.innerHTML =
        '<div class="entity-art">' + MagicArt.getHouseSvg() + '</div>' +
        '<span class="entity-tag">포근한 집 (체력 회복 중 💚)</span>';
      house.addEventListener('click', function (e) {
        e.stopPropagation();
        state.hp = state.maxHp;
        state.stamina = state.maxStamina;
        MagicAudio.obtain();
        showObtainBanner('집에서 쉬어서 체력과 HP가 가득 찼어요! 💚');
        updateHudAndDock();
      });
      container.appendChild(house);
    }

    // Foods
    state.worldFoodNodes.forEach(function (f) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'entity-node food-node';
      btn.style.left = f.x + '%';
      btn.style.top = f.y + '%';
      btn.innerHTML =
        '<div class="entity-art">' + MagicArt.getFoodSvg(f.type) + '</div>' +
        '<span class="entity-tag">' + (f.type === 'apple' ? '사과 줍기' : '고기 줍기') + '</span>';
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        moveFoxTo(f.x, f.y);
        MagicAudio.obtain();
        state.foods[f.type] = (state.foods[f.type] || 0) + 1;
        showObtainBanner((f.type === 'apple' ? '사과' : '고기') + '을(를) 얻었습니닷! ✨');
        state.worldFoodNodes = state.worldFoodNodes.filter(function (n) { return n.uid !== f.uid; });
        renderWorldEntities();
        updateHudAndDock();
        saveStorage();
        // Respawn food after 7 seconds
        setTimeout(function () {
          if (state.zone) {
            state.worldFoodNodes.push(f);
            renderWorldEntities();
          }
        }, 7000);
      });
      container.appendChild(btn);
    });

    // Friends in current zone
    Object.keys(FRIENDS).forEach(function (fid) {
      var fr = FRIENDS[fid];
      if (fr.zone !== state.zone) return;
      if (fid === 'love_dragon' && state.loveDragonFollowing && !state.helpedFriends.angel_dragon) return;

      var isHelped = !!state.helpedFriends[fid];
      var sizeClass = (fid === 'injured_dragon' || fid === 'angel_dragon')
        ? ' big-dragon'
        : (fid === 'love_dragon' ? ' baby-friend' : '');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'entity-node friend-node' + sizeClass;
      btn.style.left = fr.x + '%';
      btn.style.top = fr.y + '%';
      btn.innerHTML =
        '<div class="entity-art">' + MagicArt.getFriendSvg(fid, isHelped) + '</div>' +
        '<span class="entity-tag' + (isHelped ? ' done' : '') + '">' +
          fr.name + (isHelped ? ' ✓' : ' 💬') +
        '</span>';
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        moveFoxTo(fr.x, Math.min(84, fr.y + 10));
        openFriendDialog(fid);
      });
      container.appendChild(btn);
    });

    // Monsters in current zone
    Object.keys(MONSTERS).forEach(function (mid) {
      var mon = MONSTERS[mid];
      if (mon.zone !== state.zone) return;
      if (mid === 'boss_angelstar' && state.bossDefeated) return;

      var isBossTier = (mid === 'boss_angelstar' || mid === 'star_monster');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'entity-node monster-node' + (isBossTier ? ' boss-node' : '');
      btn.style.left = mon.x + '%';
      btn.style.top = mon.y + '%';
      btn.innerHTML =
        '<div class="entity-art">' + MagicArt.getMonsterSvg(mid) + '</div>' +
        '<span class="entity-tag' + (mid === 'boss_angelstar' || mid === 'star_monster' ? ' boss' : '') + '">' +
          mon.name + ' ⚔️' +
        '</span>';
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        moveFoxTo(mon.x, Math.min(84, mon.y + 10));
        startBattle(mid);
      });
      container.appendChild(btn);
    });
  }

  function moveFoxTo(xPct, yPct) {
    var nx = Math.max(8, Math.min(92, xPct));
    var ny = Math.max(16, Math.min(86, yPct));

    if (state.isRunning) {
      if (state.stamina < 6) {
        state.isRunning = false;
        showObtainBanner('체력이 다 떨어져서 걸어야 해요! 🚶');
      } else {
        state.stamina = Math.max(0, state.stamina - 6);
      }
    }

    state.posX = nx;
    state.posY = ny;
    var fox = $('player-fox');
    fox.style.transitionDuration = state.isRunning ? '0.18s' : '0.36s';
    fox.style.left = nx + '%';
    fox.style.top = ny + '%';
    updateHudAndDock();
  }

  // ==================== EATING (5 SECONDS) & EVOLVING ====================
  function startEating() {
    if (state.isEating) return;
    var hasMeat = (state.foods.meat || 0) > 0;
    var hasApple = (state.foods.apple || 0) > 0;
    if (!hasMeat && !hasApple) {
      showObtainBanner('먹을 사과나 고기가 없어요! 땅에서 주워 오세요!');
      return;
    }

    var foodType = hasMeat ? 'meat' : 'apple';
    state.foods[foodType] -= 1;
    state.isEating = true;
    updateHudAndDock();

    var bubble = $('eating-bubble');
    bubble.classList.remove('hidden');
    var secondsLeft = 5;
    $('eating-timer-text').textContent = (foodType === 'meat' ? '🍖 고기' : '🍎 사과') + ' 냠냠... ' + secondsLeft + '초';
    MagicAudio.munch();

    var tick = 0;
    state.eatingTimer = setInterval(function () {
      tick += 1;
      if (tick % 2 === 0) {
        secondsLeft -= 1;
        MagicAudio.munch();
        if (secondsLeft > 0) {
          $('eating-timer-text').textContent = (foodType === 'meat' ? '🍖 고기' : '🍎 사과') + ' 냠냠... ' + secondsLeft + '초';
        }
      }
      if (tick >= 10) {
        clearInterval(state.eatingTimer);
        state.eatingTimer = null;
        state.isEating = false;
        bubble.classList.add('hidden');

        var evoGain = foodType === 'meat' ? 85 : 60;
        state.stamina = Math.min(state.maxStamina, state.stamina + 45);
        state.hp = Math.min(state.maxHp, state.hp + 1);
        addEvoGauge(evoGain);
        MagicAudio.obtain();
        showObtainBanner((foodType === 'meat' ? '고기' : '사과') + '를 맛있게 먹고 힘이 솟았어요! (+' + evoGain + '%)');
      }
    }, 500);
  }

  function handleEvolve() {
    if (state.level >= 20 || state.evoGauge < 100) return;
    state.evoGauge = Math.max(0, state.evoGauge - 100);
    state.level += 1;
    state.hp = state.maxHp;
    state.stamina = state.maxStamina;
    MagicAudio.evolve();
    showObtainBanner('✨ 진화 성공! 꼬리가 ' + state.level + '개가 되었습니닷!');
    updateHudAndDock();
    saveStorage();
    checkGrandVictory();
  }

  // ==================== FRIEND QUEST DIALOG ====================
  function openFriendDialog(fid) {
    state.activeDialogFriendId = fid;
    var fr = FRIENDS[fid];
    var isHelped = !!state.helpedFriends[fid];
    $('dialog-art').innerHTML = MagicArt.getFriendSvg(fid, isHelped);
    $('dialog-name').textContent = fr.name;

    var actionBtn = $('btn-dialog-action');
    actionBtn.classList.remove('hidden');

    if (fid === 'injured_dragon') {
      if (isHelped) {
        $('dialog-text').textContent = '네 덕분에 다 나았어! 고마워 이아호!';
        $('dialog-req').textContent = '도움 완료! ✓';
        actionBtn.classList.add('hidden');
      } else {
        $('dialog-text').textContent = '으앙… 몬스터들에게 맞아서 너무 아파. 에르비아 약초랑 테이프 붕대가 있으면 나을 수 있을 텐데!';
        $('dialog-req').textContent = '필요 재료: 🌿 에르비아 약초 (' + (state.items.ervia_herb ? '보유' : '미보유') + ') + 🩹 테이프 붕대 (' + (state.items.bandage ? '보유' : '미보유') + ')';
        actionBtn.textContent = '치료해 주기! 🩹';
      }
    } else if (fid === 'stone_pulse') {
      if (isHelped) {
        $('dialog-text').textContent = '우린 이제 멋진 친구야! 내가 준 마법 돌을 잘 써 줘!';
        $('dialog-req').textContent = '도움 완료! (마법 돌 획득) ✓';
        actionBtn.classList.add('hidden');
      } else if (state.stoneTrustStep === 0) {
        $('dialog-text').textContent = '크르릉…! 넌 누구야? 난 쉽게 마음을 열지 않는다고! (안 좋은 기억이 있어 경계심을 보인다)';
        $('dialog-req').textContent = '먼저 다정하게 말을 걸거나 사과를 선물해 볼까요?';
        actionBtn.textContent = (state.foods.apple || 0) > 0 ? '🍎 사과 선물하며 친해지기' : '💬 다정하게 인사하기';
      } else {
        $('dialog-text').textContent = '어…? 넌 나쁜 친구가 아니구나! 고마워, 내 소중한 마법 돌을 줄게!';
        $('dialog-req').textContent = '한 번 더 누르면 친구가 되고 마법 돌을 받아요!';
        actionBtn.textContent = '🪨 마법 돌 받기!';
      }
    } else if (fid === 'octopus_cat') {
      if (isHelped) {
        $('dialog-text').textContent = '멋진 마법 재료를 모아 줘서 고마워! 너의 진화를 응원해!';
        $('dialog-req').textContent = '도움 완료! ✓';
        actionBtn.classList.add('hidden');
      } else {
        $('dialog-text').textContent = '큰일이야! 인어 마법이 풀리려면 감정 스티커, 마법 돌, 마법 별 3가지가 필요해!';
        $('dialog-req').textContent =
          '🏷️ 스티커(' + (state.items.sticker ? 'O' : 'X') + ') · 🪨 돌(' + (state.items.stone ? 'O' : 'X') + ') · ⭐ 별(' + (state.items.star ? 'O' : 'X') + ')';
        actionBtn.textContent = '✨ 마법 재료 3개 건네기!';
      }
    } else if (fid === 'love_dragon') {
      if (isHelped) {
        $('dialog-text').textContent = '언니랑 다시 만나서 정말 행복해!';
        $('dialog-req').textContent = '도움 완료! ✓';
        actionBtn.classList.add('hidden');
      } else {
        $('dialog-text').textContent = '음냐… 여기가 어디지…? 몽유병으로 아침에 일어났더니 이상한 숲에 와 버렸어…';
        $('dialog-req').textContent = '엔젤 드래곤 언니에게 데려다 줄까요?';
        actionBtn.textContent = '💕 함께 데려가기!';
      }
    } else if (fid === 'angel_dragon') {
      if (isHelped) {
        $('dialog-text').textContent = '러브 드래곤을 찾아 줘서 고마워! 내가 알려 준 [엔젤 매직 빔]으로 보스를 물리쳐 봐!';
        $('dialog-req').textContent = '🌟 엔젤 매직 빔 습득 완료! ✓';
        actionBtn.classList.add('hidden');
      } else if (state.loveDragonFollowing) {
        $('dialog-text').textContent = '앗! 내 동생 러브 드래곤을 데려왔구나! 정말 고마워! 보답으로 엄청난 기술을 알려 줄게!';
        $('dialog-req').textContent = '보상: 🌟 엔젤 매직 빔 습득!';
        actionBtn.textContent = '🌟 기술 배우기!';
      } else {
        $('dialog-text').textContent = '흑흑… 내 동생 러브 드래곤이 없어졌어… 보라빛 별숲 어딘가에 있을 텐데 찾아 주면 엄청난 기술을 알려 줄게!';
        $('dialog-req').textContent = '별숲 위쪽에서 러브 드래곤을 먼저 만나 보세요!';
        actionBtn.classList.add('hidden');
      }
    }

    $('modal-dialog').classList.remove('hidden');
  }

  function handleDialogAction() {
    var fid = state.activeDialogFriendId;
    if (!fid) return;

    if (fid === 'injured_dragon') {
      if (!state.items.ervia_herb || !state.items.bandage) {
        showObtainBanner('아직 에르비아 약초와 테이프 붕대가 부족해요!');
        return;
      }
      state.helpedFriends.injured_dragon = true;
      MagicAudio.questClear();
      addEvoGauge(200);
      showObtainBanner('신비의 황금 진화 열매 선물을 얻었습니닷! (+200%) 🎁');
    } else if (fid === 'stone_pulse') {
      if (state.stoneTrustStep === 0) {
        if ((state.foods.apple || 0) > 0) {
          state.foods.apple -= 1;
        }
        state.stoneTrustStep = 1;
        MagicAudio.obtain();
        openFriendDialog('stone_pulse');
        updateHudAndDock();
        saveStorage();
        return;
      }
      state.helpedFriends.stone_pulse = true;
      state.items.stone = true;
      MagicAudio.questClear();
      showObtainBanner('마법 돌을 얻었습니닷! 🪨');
    } else if (fid === 'octopus_cat') {
      if (!state.items.sticker || !state.items.stone || !state.items.star) {
        showObtainBanner('스티커, 마법 돌, 마법 별 3가지가 모두 필요해요!');
        return;
      }
      state.helpedFriends.octopus_cat = true;
      state.hp = state.maxHp;
      state.stamina = state.maxStamina;
      addEvoGauge(200);
      MagicAudio.questClear();
      showObtainBanner('문어 고양이의 축복을 얻었습니닷! (+200% 진화 게이지!) 🐙');
    } else if (fid === 'love_dragon') {
      state.loveDragonFollowing = true;
      MagicAudio.obtain();
      showObtainBanner('러브 드래곤이 이아호를 따라오기 시작했어요! 💕');
    } else if (fid === 'angel_dragon' && state.loveDragonFollowing) {
      state.helpedFriends.love_dragon = true;
      state.helpedFriends.angel_dragon = true;
      state.hasAngelBeam = true;
      MagicAudio.questClear();
      addEvoGauge(150);
      showObtainBanner('엄청난 기술 [엔젤 매직 빔]을 얻었습니닷! 🌟');
    }

    $('modal-dialog').classList.add('hidden');
    renderWorldEntities();
    updateHudAndDock();
    saveStorage();
    checkGrandVictory();
  }

  // ==================== BATTLE SYSTEM ====================
  function startBattle(monsterId) {
    var template = MONSTERS[monsterId];
    state.battle = {
      id: monsterId,
      name: template.name,
      role: template.role,
      hp: template.maxHp,
      maxHp: template.maxHp,
      attackMs: template.attackMs,
      attackProgress: 0,
      minion: null,
      summoned66: false,
      summoned33: false
    };

    $('modal-battle').classList.remove('hidden');
    renderBattleUi();
    startMonsterAttackLoop();
  }

  function renderBattleUi() {
    var b = state.battle;
    if (!b) return;
    var activeTarget = b.minion ? b.minion : b;

    $('battle-monster-name').textContent = activeTarget.name;
    $('battle-monster-role').textContent = b.minion ? '소환된 부하 몬스터!' : b.role;
    $('battle-monster-art').innerHTML = MagicArt.getMonsterSvg(activeTarget.id);

    var pct = Math.max(0, Math.round((activeTarget.hp / activeTarget.maxHp) * 100));
    $('battle-monster-hp-fill').style.width = pct + '%';
    $('battle-monster-hp-text').textContent = activeTarget.hp + ' / ' + activeTarget.maxHp;

    $('battle-minion-bar').classList.toggle('hidden', !b.minion);
    $('btn-skill-beam').classList.toggle('hidden', !state.hasAngelBeam);
  }

  function startMonsterAttackLoop() {
    stopMonsterAttackLoop();
    var stepMs = 80;
    state.attackTimer = setInterval(function () {
      if (!state.battle) {
        stopMonsterAttackLoop();
        return;
      }
      var b = state.battle;
      var activeAttackMs = b.minion ? 2400 : b.attackMs;
      b.attackProgress += (stepMs / activeAttackMs) * 100;
      $('battle-attack-fill').style.width = Math.min(100, b.attackProgress) + '%';

      if (b.attackProgress >= 100) {
        b.attackProgress = 0;
        MagicAudio.hurt();
        state.hp = Math.max(0, state.hp - 1);
        updateHudAndDock();
        saveStorage();

        if (state.hp <= 0) {
          endBattle();
          $('modal-gameover').classList.remove('hidden');
        }
      }
    }, stepMs);
  }

  function stopMonsterAttackLoop() {
    if (state.attackTimer) {
      clearInterval(state.attackTimer);
      state.attackTimer = null;
    }
  }

  function endBattle() {
    stopMonsterAttackLoop();
    state.battle = null;
    $('modal-battle').classList.add('hidden');
  }

  function spawnDamageNumber(dmg, isBeam) {
    var layer = $('battle-dmg-layer');
    var el = document.createElement('span');
    el.className = 'dmg-pop';
    el.textContent = (isBeam ? '🌟 -' : '-') + dmg + '!';
    el.style.left = (35 + Math.random() * 30) + '%';
    el.style.top = (25 + Math.random() * 30) + '%';
    layer.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 660);
  }

  function damageActiveMonster(dmg, isBeam) {
    var b = state.battle;
    if (!b) return;

    var art = $('battle-monster-art');
    art.classList.remove('hit');
    void art.offsetWidth;
    art.classList.add('hit');
    spawnDamageNumber(dmg, isBeam);

    if (b.minion) {
      b.minion.hp -= dmg;
      if (b.minion.hp <= 0) {
        b.minion = null;
        MagicAudio.obtain();
      }
      renderBattleUi();
      return;
    }

    b.hp -= dmg;

    // Boss summon mechanic (Page 4 #6: "이때까지 온 몬스터를 소환")
    if (b.id === 'boss_angelstar' && b.hp > 0) {
      if (!b.summoned66 && b.hp <= b.maxHp * 0.66) {
        b.summoned66 = true;
        b.minion = { id: 'ervia_gem', name: '소환된 보석 몬스터', hp: 10, maxHp: 10 };
      } else if (!b.summoned33 && b.hp <= b.maxHp * 0.33) {
        b.summoned33 = true;
        b.minion = { id: 'star_monster', name: '소환된 스타 몬스터', hp: 14, maxHp: 14 };
      }
    }

    if (b.hp <= 0) {
      handleMonsterVictory(b.id);
      return;
    }

    renderBattleUi();
  }

  function handleMonsterVictory(mid) {
    var mon = MONSTERS[mid];
    endBattle();
    MagicAudio.questClear();
    state.defeatedMonsters[mid] = (state.defeatedMonsters[mid] || 0) + 1;

    if (mid === 'ervia_gem') {
      state.items.ervia_herb = true;
      state.foods.meat = (state.foods.meat || 0) + 1;
      addEvoGauge(50);
      showObtainBanner('에르비아 약초와 고기를 얻었습니닷! 🌿🍖');
    } else if (mid === 'sticker_tape') {
      state.items.sticker = true;
      state.items.bandage = true;
      state.foods.apple = (state.foods.apple || 0) + 1;
      addEvoGauge(60);
      showObtainBanner('감정 스티커와 테이프 붕대를 얻었습니닷! 🏷️🩹');
    } else if (mid === 'star_monster') {
      state.items.star = true;
      state.foods.meat = (state.foods.meat || 0) + 1;
      addEvoGauge(90);
      showObtainBanner('마법 별을 얻었습니닷! ⭐');
    } else if (mid === 'boss_angelstar') {
      state.bossDefeated = true;
      addEvoGauge(300);
      showObtainBanner('최종 보스 엔젤스타 몬스터를 물리쳤습니닷! 👑');
    }

    renderWorldEntities();
    updateHudAndDock();
    saveStorage();
    checkGrandVictory();
  }

  function handleFlee() {
    if (!state.battle) return;
    if (state.stamina < 25) {
      MagicAudio.hurt();
      showObtainBanner('체력이 없어서 뛰지 못해 도망갈 수 없어요! 💦');
      return;
    }
    state.stamina -= 25;
    MagicAudio.teleport();
    endBattle();
    updateHudAndDock();
    showObtainBanner('휴! 무사히 도망쳤어요!');
  }

  function checkGrandVictory() {
    if (state.victoryShown) return;
    var helpedCount = Object.keys(state.helpedFriends).length;
    if (state.level >= 20 && helpedCount >= 5 && state.bossDefeated) {
      state.victoryShown = true;
      saveStorage();
      MagicAudio.evolve();
      $('victory-summary').textContent =
        '이아호를 20미호까지 진화시키고, 환상의 동물 친구 5명의 곤란함을 모두 풀어 준 뒤, 엔젤스타 보스까지 물리쳤어요!';
      $('modal-victory').classList.remove('hidden');
    }
  }

  // ==================== BOOK / HINT / RANKING ====================
  function openBookModal() {
    MagicAudio.obtain();
    var helpedCount = Object.keys(state.helpedFriends).length;
    $('book-goals').innerHTML =
      '<div>' + (state.level >= 20 ? '✅' : '⬜') + ' 목표 1: 20미호까지 진화하기 (현재 Lv.' + state.level + ')</div>' +
      '<div>' + (helpedCount >= 5 ? '✅' : '⬜') + ' 목표 2: 환상의 친구 5명 돕기 (' + helpedCount + '/5)</div>' +
      '<div>' + (state.bossDefeated ? '✅' : '⬜') + ' 목표 3: 엔젤스타 보스 몬스터 물리치기</div>';

    var fGrid = $('book-friends');
    fGrid.innerHTML = '';
    Object.keys(FRIENDS).forEach(function (fid) {
      var fr = FRIENDS[fid];
      var done = !!state.helpedFriends[fid];
      var div = document.createElement('div');
      div.className = 'book-item' + (done ? ' cleared' : '');
      div.innerHTML =
        '<div class="book-art">' + MagicArt.getFriendSvg(fid, done) + '</div>' +
        '<div><strong>' + fr.name + '</strong></div>' +
        '<div>' + (done ? '도움 완료 ✓' : fr.desc) + '</div>';
      fGrid.appendChild(div);
    });

    var mGrid = $('book-monsters');
    mGrid.innerHTML = '';
    Object.keys(MONSTERS).forEach(function (mid) {
      var mon = MONSTERS[mid];
      var cnt = state.defeatedMonsters[mid] || 0;
      var div = document.createElement('div');
      div.className = 'book-item' + (cnt > 0 ? ' cleared' : '');
      div.innerHTML =
        '<div class="book-art">' + MagicArt.getMonsterSvg(mid) + '</div>' +
        '<div><strong>' + mon.name + '</strong></div>' +
        '<div>' + (cnt > 0 ? cnt + '번 승리 ✓' : mon.dropLabel) + '</div>';
      mGrid.appendChild(div);
    });

    $('modal-book').classList.remove('hidden');
  }

  function openHintModal() {
    var msg = '';
    if (!state.items.ervia_herb) {
      msg = '🌸 [햇살 초원]에서 에르비아 보석 몬스터를 터치해 이기면 "에르비아 약초"를 얻을 수 있어요!';
    } else if (!state.helpedFriends.stone_pulse) {
      msg = '🌸 [햇살 초원] 아래쪽 "스톤 펄스 친구"에게 사과를 선물하며 친해져 보세요!';
    } else if (!state.items.sticker || !state.items.bandage) {
      msg = '🔮 [보라빛 별숲]에서 스티커 테이프 몬스터를 이기면 "감정 스티커"와 "테이프 붕대"를 얻어요!';
    } else if (!state.helpedFriends.injured_dragon) {
      msg = '🌸 [햇살 초원]의 "다친 용 친구"에게 약초와 붕대로 치료해 주면 엄청난 선물을 받아요!';
    } else if (!state.helpedFriends.angel_dragon) {
      msg = '🔮 [보라빛 별숲] 위쪽의 "러브 드래곤"을 데리고 아래쪽 "엔젤 드래곤"에게 가 보세요!';
    } else if (!state.items.star) {
      msg = '🌙 [달빛 성소]의 "스타 몬스터"를 물리쳐서 "마법 별"을 얻어 보세요!';
    } else if (!state.helpedFriends.octopus_cat) {
      msg = '🔮 [보라빛 별숲]의 "문어 고양이 친구"에게 스티커, 돌, 별 3가지를 전해 주세요!';
    } else if (!state.bossDefeated) {
      msg = '🌙 [달빛 성소]에서 최종 보스 "엔젤스타 몬스터"에게 엔젤 매직 빔을 쏴 보세요!';
    } else if (state.level < 20) {
      msg = '🍎🍖 사과와 고기를 먹고 "✨ 진화하기!"를 눌러 꼬리 20개(20미호)를 완성해 보세요!';
    } else {
      msg = '🎉 모든 모험을 완수했어요! 랭킹에 기록을 남겨 친구들과 공유해 보세요!';
    }
    $('hint-text').textContent = msg;
    $('modal-hint').classList.remove('hidden');
  }

  function openRankingModal() {
    var helpedCount = Object.keys(state.helpedFriends).length;
    $('ranking-summary').textContent =
      '현재 이아호 Lv.' + state.level + ' (꼬리 ' + state.level + '개) · 도운 친구 ' + helpedCount + '/5명 · 보스 ' + (state.bossDefeated ? '처치 완료!' : '도전 중');

    var listEl = $('ranking-list');
    listEl.innerHTML = '';
    var sorted = state.leaderboard.slice().sort(function (a, b) {
      if (b.level !== a.level) return b.level - a.level;
      return b.friends - a.friends;
    });

    var medals = ['🥇', '🥈', '🥉'];
    sorted.forEach(function (entry, idx) {
      var li = document.createElement('li');
      li.className = 'rank-row';
      li.innerHTML =
        '<span><strong>' + (medals[idx] || (idx + 1) + '위') + ' ' + escapeHtml(entry.name) + '</strong></span>' +
        '<span>Lv.' + entry.level + ' · 친구 ' + entry.friends + '/5' + (entry.boss ? ' · 👑보스클리어' : '') + '</span>';
      listEl.appendChild(li);
    });
    $('modal-ranking').classList.remove('hidden');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function saveRanking() {
    var name = ($('rank-name-input').value || '').trim() || '박지현';
    var helpedCount = Object.keys(state.helpedFriends).length;
    var record = { name: name, level: state.level, friends: helpedCount, boss: state.bossDefeated };

    var found = -1;
    for (var i = 0; i < state.leaderboard.length; i++) {
      if (state.leaderboard[i].name === name) {
        found = i;
        break;
      }
    }
    if (found >= 0) state.leaderboard[found] = record;
    else state.leaderboard.push(record);

    saveStorage();
    openRankingModal();
  }

  function resetAllData() {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  }

  function toggleSound() {
    MagicAudio.muted = !MagicAudio.muted;
    var icon = MagicAudio.muted ? '🔇' : '🔊';
    $('btn-sound').textContent = icon;
    $('btn-sound-start').textContent = icon;
    if (MagicAudio.muted) MagicAudio.stopBgm();
    else if ($('screen-start').classList.contains('hidden')) MagicAudio.startBgm();
  }

  // ==================== INIT ====================
  function init() {
    loadStorage();
    $('start-fox-svg').innerHTML = MagicArt.getFoxSvg(1, 'sleep');
    updateHudAndDock();

    $('btn-start').addEventListener('click', function () {
      MagicAudio.wakeUp();
      MagicAudio.startBgm();
      $('screen-start').classList.add('hidden');
      $('screen-start').classList.remove('active');
      $('screen-game').classList.remove('hidden');
      $('screen-game').classList.add('active');
      $('game-hud').classList.remove('hidden');
      switchZone('home', true);
      showObtainBanner('집에서 이아호가 깨어났어요! 사과와 고기를 찾아보세요!');
    });

    // Passive heal while inside home
    homeHealTimer = setInterval(function () {
      if (!$('screen-game').classList.contains('hidden') && state.zone === 'home' && !state.battle) {
        if (state.hp < state.maxHp || state.stamina < state.maxStamina) {
          state.hp = Math.min(state.maxHp, state.hp + 1);
          state.stamina = Math.min(state.maxStamina, state.stamina + 15);
          updateHudAndDock();
        }
      }
    }, 2400);

    $('btn-home-teleport').addEventListener('click', function () {
      switchZone('home', true);
      showObtainBanner('🏠 순간이동으로 포근한 집에 돌아왔어요!');
    });

    var zoneTabs = document.querySelectorAll('.zone-tab');
    for (var i = 0; i < zoneTabs.length; i++) {
      zoneTabs[i].addEventListener('click', function () {
        switchZone(this.getAttribute('data-zone'), false);
      });
    }

    $('world-stage').addEventListener('click', function (e) {
      var rect = this.getBoundingClientRect();
      var xPct = ((e.clientX - rect.left) / rect.width) * 100;
      var yPct = ((e.clientY - rect.top) / rect.height) * 100;
      moveFoxTo(xPct, yPct);
    });

    document.addEventListener('keydown', function (e) {
      if ($('screen-game').classList.contains('hidden') || state.battle) return;
      var step = state.isRunning ? 8 : 4.5;
      if (e.key === 'ArrowLeft' || e.key === 'a') moveFoxTo(state.posX - step, state.posY);
      else if (e.key === 'ArrowRight' || e.key === 'd') moveFoxTo(state.posX + step, state.posY);
      else if (e.key === 'ArrowUp' || e.key === 'w') moveFoxTo(state.posX, state.posY - step);
      else if (e.key === 'ArrowDown' || e.key === 's') moveFoxTo(state.posX, state.posY + step);
    });

    $('btn-run-toggle').addEventListener('click', function () {
      if (!state.isRunning && state.stamina < 6) {
        showObtainBanner('체력이 부족해요! 음식을 먹거나 집에서 쉬세요!');
        return;
      }
      state.isRunning = !state.isRunning;
      updateHudAndDock();
    });

    $('btn-eat').addEventListener('click', startEating);
    $('btn-evolve').addEventListener('click', handleEvolve);

    $('battle-monster-btn').addEventListener('click', function () {
      if (!state.battle) return;
      MagicAudio.hit();
      var atk = 2 + Math.floor(state.level / 2);
      damageActiveMonster(atk, false);
    });

    $('btn-skill-beam').addEventListener('click', function () {
      if (!state.battle || !state.hasAngelBeam || state.beamCooldown) return;
      state.beamCooldown = true;
      $('btn-skill-beam').disabled = true;
      MagicAudio.beam();
      damageActiveMonster(12 + state.level, true);
      setTimeout(function () {
        state.beamCooldown = false;
        $('btn-skill-beam').disabled = false;
      }, 2800);
    });

    $('btn-flee').addEventListener('click', handleFlee);

    $('btn-dialog-action').addEventListener('click', handleDialogAction);
    $('btn-dialog-close').addEventListener('click', function () {
      $('modal-dialog').classList.add('hidden');
    });

    $('btn-open-book').addEventListener('click', openBookModal);
    $('btn-close-book').addEventListener('click', function () {
      $('modal-book').classList.add('hidden');
    });

    $('btn-open-hint').addEventListener('click', openHintModal);
    $('btn-close-hint').addEventListener('click', function () {
      $('modal-hint').classList.add('hidden');
    });

    $('btn-open-ranking').addEventListener('click', openRankingModal);
    $('btn-open-ranking-start').addEventListener('click', openRankingModal);
    $('btn-close-ranking').addEventListener('click', function () {
      $('modal-ranking').classList.add('hidden');
    });
    $('btn-save-rank').addEventListener('click', saveRanking);
    $('btn-reset-data').addEventListener('click', resetAllData);

    $('btn-retry-continue').addEventListener('click', function () {
      $('modal-gameover').classList.add('hidden');
      state.hp = state.maxHp;
      state.stamina = state.maxStamina;
      switchZone('home', true);
      updateHudAndDock();
      saveStorage();
    });
    $('btn-retry-fresh').addEventListener('click', resetAllData);

    $('btn-victory-ranking').addEventListener('click', function () {
      $('modal-victory').classList.add('hidden');
      openRankingModal();
    });
    $('btn-victory-keep-playing').addEventListener('click', function () {
      $('modal-victory').classList.add('hidden');
    });

    $('btn-sound').addEventListener('click', toggleSound);
    $('btn-sound-start').addEventListener('click', toggleSound);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
