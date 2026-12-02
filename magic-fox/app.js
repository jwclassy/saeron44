(function () {
  'use strict';

  var STORAGE_KEY = 'magic_fox_v2';

  var FRIENDS = {
    injured_dragon: {
      id: 'injured_dragon',
      name: '다친 용 친구',
      zone: 'meadow',
      x: 22,
      y: 34,
      desc: '에르비아 약초와 붕대가 필요해요! 치료해 주면 날기 기술을 가르쳐 줘요!'
    },
    stone_pulse: {
      id: 'stone_pulse',
      name: '스톤 펄스 친구',
      zone: 'meadow',
      x: 76,
      y: 68,
      desc: '산성 용액으로 상반신 돌을 녹여 주면 고맙다며 붕대(+35 HP)와 마법 돌을 줘요!'
    },
    octopus_cat: {
      id: 'octopus_cat',
      name: '문어 고양이 친구',
      zone: 'starforest',
      x: 22,
      y: 66,
      desc: '마법 재료 3가지(스티커, 돌, 별)를 모아 주면 꼬리 +2개 문어꼬치를 줘요!'
    },
    love_dragon: {
      id: 'love_dragon',
      name: '러브 드래곤',
      zone: 'secretcave',
      x: 78,
      y: 36,
      desc: '별빛 드래곤이 지키는 비밀 동굴에 갇혀 있는 귀여운 아기 용이에요!'
    },
    angel_dragon: {
      id: 'angel_dragon',
      name: '엔젤 드래곤',
      zone: 'starforest',
      x: 76,
      y: 70,
      desc: '러브 드래곤을 구해 오면 [엔젤 스타 빔]과 러브 드래곤 동행을 허락해 줘요!'
    }
  };

  var MONSTERS = {
    ervia_gem: {
      id: 'ervia_gem',
      name: '에르비아 보석 몬스터',
      role: 'HP 250 · 공격 290 · 산성 피해 (+50)',
      zone: 'meadow',
      x: 76,
      y: 32,
      maxHp: 250,
      atk: 290,
      attackMs: 2900,
      dropLabel: '에르비아 약초 + 산성 용액 + 고기',
      dropItem: 'ervia_herb'
    },
    sticker_tape: {
      id: 'sticker_tape',
      name: '스티커 테이프 몬스터',
      role: 'HP 360 · 공격 156 · 테이프로 3초 속박!',
      zone: 'starforest',
      x: 47,
      y: 30,
      maxHp: 360,
      atk: 156,
      attackMs: 2700,
      dropLabel: '감정 스티커 + 붕대',
      dropItem: 'sticker'
    },
    starlight_dragon: {
      id: 'starlight_dragon',
      name: '별빛 드래곤',
      role: 'HP 350 · 공격 110 · 날개 펄럭이기(250 피해)!',
      zone: 'secretcave',
      x: 34,
      y: 44,
      maxHp: 350,
      atk: 110,
      attackMs: 2500,
      dropLabel: '비밀 동굴 개방 + 붕대 2개',
      dropItem: 'bandage'
    },
    star_monster: {
      id: 'star_monster',
      name: '스타 몬스터',
      role: 'HP 4500 · 공격 150 · 달 조각 낙하(공격력 -15)!',
      zone: 'moonsanctuary',
      x: 28,
      y: 42,
      maxHp: 4500,
      atk: 150,
      attackMs: 2400,
      dropLabel: '마법 별 + 고기',
      dropItem: 'star'
    },
    boss_angelstar: {
      id: 'boss_angelstar',
      name: '엔젤스타 몬스터',
      role: 'HP 7500 · 공격 360 · 최종 보스(지구 낙하!)',
      zone: 'moonsanctuary',
      x: 74,
      y: 44,
      maxHp: 7500,
      atk: 360,
      attackMs: 2300,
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
    hp: 5500,
    maxHp: 5500,
    baseAtk: 175,
    stamina: 100,
    maxStamina: 100,
    zone: 'home',
    posX: 50,
    posY: 58,
    isRunning: false,
    isFlying: false,
    hasFlySkill: false,
    isEating: false,
    eatingTimer: null,
    foods: { apple: 2, meat: 1 },
    bandages: 0,
    octoSkewers: 0,
    items: {
      ervia_herb: false,
      acid: false,
      stone: false,
      sticker: false,
      star: false
    },
    loveDragonFollowing: false,
    loveDragonAlly: false,
    loveDragonAdult: false,
    loveDragonHp: 150,
    loveDragonMaxHp: 150,
    hasAngelBeam: false,
    helpedFriends: {},
    defeatedMonsters: {},
    bossDefeated: false,
    victoryShown: false,
    worldFoodNodes: [],
    battle: null,
    attackTimer: null,
    allyTimer: null,
    bindTimer: null,
    beamCooldown: false,
    loveBeamCooldown: false,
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
      if (typeof p.hp === 'number') state.hp = Math.max(1, Math.min(state.maxHp, p.hp));
      if (typeof p.stamina === 'number') state.stamina = Math.max(0, Math.min(100, p.stamina));
      if (p.foods) state.foods = p.foods;
      if (typeof p.bandages === 'number') state.bandages = p.bandages;
      if (typeof p.octoSkewers === 'number') state.octoSkewers = p.octoSkewers;
      if (p.items) state.items = p.items;
      if (typeof p.hasFlySkill === 'boolean') state.hasFlySkill = p.hasFlySkill;
      if (typeof p.isFlying === 'boolean') state.isFlying = p.isFlying;
      if (typeof p.loveDragonFollowing === 'boolean') state.loveDragonFollowing = p.loveDragonFollowing;
      if (typeof p.loveDragonAlly === 'boolean') state.loveDragonAlly = p.loveDragonAlly;
      if (typeof p.loveDragonAdult === 'boolean') state.loveDragonAdult = p.loveDragonAdult;
      if (typeof p.loveDragonHp === 'number') state.loveDragonHp = Math.max(0, Math.min(150, p.loveDragonHp));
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
        bandages: state.bandages,
        octoSkewers: state.octoSkewers,
        items: state.items,
        hasFlySkill: state.hasFlySkill,
        isFlying: state.isFlying,
        loveDragonFollowing: state.loveDragonFollowing,
        loveDragonAlly: state.loveDragonAlly,
        loveDragonAdult: state.loveDragonAdult,
        loveDragonHp: state.loveDragonHp,
        hasAngelBeam: state.hasAngelBeam,
        helpedFriends: state.helpedFriends,
        defeatedMonsters: state.defeatedMonsters,
        bossDefeated: state.bossDefeated,
        victoryShown: state.victoryShown,
        leaderboard: state.leaderboard
      }));
    } catch (e) {}
  }

  function getPlayerAtk() {
    var debuff = state.battle ? (state.battle.atkDebuff || 0) : 0;
    return Math.max(20, state.baseAtk + (state.level - 1) * 18 - debuff);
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
    var hpPct = Math.max(0, Math.min(100, Math.round((state.hp / state.maxHp) * 100)));
    $('hud-hp-fill').style.width = hpPct + '%';
    $('hud-hp-text').textContent = state.hp + '/' + state.maxHp;
    $('hud-atk-badge').textContent = '⚔️ 공격 ' + (state.baseAtk + (state.level - 1) * 18);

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
    runBtn.classList.toggle('active-run', state.isRunning);

    var flyBtn = $('btn-fly-toggle');
    flyBtn.classList.toggle('hidden', !state.hasFlySkill);
    flyBtn.textContent = state.isFlying ? '🪽 날기 ON (체력소모X)' : '🪽 날기 OFF';
    flyBtn.classList.toggle('active-fly', state.isFlying);

    var skBtn = $('btn-skewer');
    skBtn.classList.toggle('hidden', state.octoSkewers <= 0 || state.level >= 20);
    $('skewer-count-badge').textContent = state.octoSkewers;

    var growBtn = $('btn-feed-love');
    growBtn.classList.toggle('hidden', !state.loveDragonAlly || state.loveDragonAdult);

    $('btn-use-bandage').textContent = '🩹 붕대 x' + state.bandages + ' (+35)';

    // Bag summary chips
    var bagHtml =
      '<span class="bag-chip">🍎 ' + (state.foods.apple || 0) + '</span>' +
      '<span class="bag-chip">🍖 ' + (state.foods.meat || 0) + '</span>' +
      '<span class="bag-chip">🩹 붕대 ' + state.bandages + '</span>';
    if (state.items.ervia_herb) bagHtml += '<span class="bag-chip">🌿 약초</span>';
    if (state.items.acid) bagHtml += '<span class="bag-chip">🧪 산성</span>';
    if (state.items.stone) bagHtml += '<span class="bag-chip">🪨 돌</span>';
    if (state.items.sticker) bagHtml += '<span class="bag-chip">🏷️ 스티커</span>';
    if (state.items.star) bagHtml += '<span class="bag-chip">⭐ 별</span>';
    if (state.octoSkewers > 0) bagHtml += '<span class="bag-chip">🍢 문어꼬치 x' + state.octoSkewers + '</span>';
    if (state.hasFlySkill) bagHtml += '<span class="bag-chip">🪽 날기</span>';
    if (state.hasAngelBeam) bagHtml += '<span class="bag-chip">🌟 엔젤 스타 빔</span>';
    if (state.loveDragonAdult) bagHtml += '<span class="bag-chip">💘 성체 러브 드래곤</span>';
    $('bag-summary').innerHTML = bagHtml;

    updatePlayerSprite();
  }

  function updatePlayerSprite() {
    var mode = state.isEating ? 'eat' : (state.isRunning || state.isFlying ? 'run' : 'walk');
    $('player-fox-art').innerHTML = MagicArt.getFoxSvg(state.level, mode);

    var foxEl = $('player-fox');
    foxEl.classList.toggle('running', state.isRunning && !state.isEating && !state.isFlying);
    foxEl.classList.toggle('walking', !state.isRunning && !state.isEating && !state.isFlying);
    foxEl.classList.toggle('flying', state.isFlying && !state.isEating);

    var follower = $('player-follower');
    if (state.loveDragonAlly) {
      follower.innerHTML = MagicArt.getFriendSvg(state.loveDragonAdult ? 'love_dragon_adult' : 'love_dragon', true);
      follower.classList.remove('hidden');
    } else if (state.loveDragonFollowing && !state.helpedFriends.angel_dragon) {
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
    if (zone === 'secretcave') {
      state.worldFoodNodes = [
        { uid: 'c_m1', type: 'meat', x: 24, y: 78 },
        { uid: 'c_a1', type: 'apple', x: 76, y: 76 }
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
      if (fid === 'love_dragon' && (state.loveDragonFollowing || state.loveDragonAlly)) return;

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

      var isBossTier = (mid === 'boss_angelstar' || mid === 'star_monster' || mid === 'starlight_dragon');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'entity-node monster-node' + (isBossTier ? ' boss-node' : '');
      btn.style.left = mon.x + '%';
      btn.style.top = mon.y + '%';
      btn.innerHTML =
        '<div class="entity-art">' + MagicArt.getMonsterSvg(mid) + '</div>' +
        '<span class="entity-tag' + (isBossTier ? ' boss' : '') + '">' +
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

    if (state.isRunning && !state.isFlying) {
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
    fox.style.transitionDuration = state.isFlying ? '0.14s' : (state.isRunning ? '0.18s' : '0.36s');
    fox.style.left = nx + '%';
    fox.style.top = ny + '%';
    updateHudAndDock();
  }

  // ==================== EATING (5 SECONDS), SKEWER & EVOLVING ====================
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
        state.hp = Math.min(state.maxHp, state.hp + 260);
        addEvoGauge(evoGain);
        MagicAudio.obtain();
        showObtainBanner((foodType === 'meat' ? '고기' : '사과') + '를 맛있게 먹고 힘이 솟았어요! (+' + evoGain + '%, HP +260)');
      }
    }, 500);
  }

  function eatOctoSkewer() {
    if (state.octoSkewers <= 0) return;
    if (state.level >= 20) {
      showObtainBanner('이미 최고 레벨 20미호예요!');
      return;
    }
    state.octoSkewers -= 1;
    state.level = Math.min(20, state.level + 2);
    state.hp = state.maxHp;
    state.stamina = state.maxStamina;
    MagicAudio.evolve();
    showObtainBanner('🍢 문어꼬치를 먹고 꼬리가 2개 더 생겼어요! (현재 Lv.' + state.level + ')');
    updateHudAndDock();
    saveStorage();
    checkGrandVictory();
  }

  function feedLoveDragonToAdult() {
    if (!state.loveDragonAlly || state.loveDragonAdult) return;
    if ((state.foods.meat || 0) <= 0) {
      showObtainBanner('러브 드래곤에게 줄 고기가 1개 필요해요! 🍖');
      return;
    }
    state.foods.meat -= 1;
    state.loveDragonAdult = true;
    state.loveDragonHp = state.loveDragonMaxHp;
    MagicAudio.evolve();
    showObtainBanner('💘 러브 드래곤이 고기를 먹고 [성체 러브 드래곤]으로 자랐어요! (공격력 35 · 러브러브 빔 해금!)');
    updateHudAndDock();
    saveStorage();
  }

  function useBandageHeal(reviveLove) {
    if (state.bandages <= 0) {
      showObtainBanner('붕대가 없어요! 스톤 펄스·스티커 테이프·별빛 드래곤에게 구하세요!');
      return;
    }
    if (reviveLove) {
      state.bandages -= 1;
      state.loveDragonHp = state.loveDragonMaxHp;
      MagicAudio.obtain();
      showObtainBanner('🩹 붕대로 러브 드래곤을 다시 살렸어요! (HP 150/150)');
      renderBattleUi();
      updateHudAndDock();
      saveStorage();
      return;
    }
    state.bandages -= 1;
    state.hp = Math.min(state.maxHp, state.hp + 35);
    MagicAudio.obtain();
    showObtainBanner('🩹 붕대로 피 +35를 회복했어요!');
    renderBattleUi();
    updateHudAndDock();
    saveStorage();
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
        $('dialog-text').textContent = '네 덕분에 다 나았어! 고마워 이아호! 내가 알려 준 [날기 기술]로 신나게 날아다녀 봐!';
        $('dialog-req').textContent = '🪽 날기 기술 습득 완료! ✓';
        actionBtn.classList.add('hidden');
      } else {
        $('dialog-text').textContent = '으앙… 다쳐서 날지를 못하겠어… 약초랑 붕대로 치료해 주면 날기 기술을 가르쳐 줄게!';
        $('dialog-req').textContent = '필요 재료: 🌿 에르비아 약초 (' + (state.items.ervia_herb ? '보유' : '미보유') + ') + 🩹 붕대 1개 (보유: ' + state.bandages + '개)';
        actionBtn.textContent = '치료하고 날기 배우기! 🪽';
      }
    } else if (fid === 'stone_pulse') {
      if (isHelped) {
        $('dialog-text').textContent = '상반신 돌을 녹여 줘서 정말 고마워! 붕대와 마법 돌을 잘 써 줘!';
        $('dialog-req').textContent = '도움 완료! (마법 돌 & 붕대 +2 획득) ✓';
        actionBtn.classList.add('hidden');
      } else {
        $('dialog-text').textContent = '으으… 상반신이 돌로 굳어서 답답해! 에르비아 보석 몬스터의 산성 용액으로 녹여 줄 수 있니?';
        $('dialog-req').textContent = '필요 재료: 🧪 산성 용액 (' + (state.items.acid ? '보유' : '에르비아 보석 몬스터 처치!') + ')';
        actionBtn.textContent = '🧪 산성으로 돌 녹여주기!';
      }
    } else if (fid === 'octopus_cat') {
      if (isHelped) {
        $('dialog-text').textContent = '부탁을 들어줘서 고마워! 선물한 [문어꼬치]를 먹으면 꼬리가 2개 더 생길 거야!';
        $('dialog-req').textContent = '🍢 문어꼬치 선물 완료! ✓';
        actionBtn.classList.add('hidden');
      } else {
        $('dialog-text').textContent = '내 부탁을 들어줘! 감정 스티커, 마법 돌, 마법 별 3가지를 구해 오면 꼬리가 2개 더 생기는 문어꼬치를 줄게!';
        $('dialog-req').textContent =
          '🏷️ 스티커(' + (state.items.sticker ? 'O' : 'X') + ') · 🪨 돌(' + (state.items.stone ? 'O' : 'X') + ') · ⭐ 별(' + (state.items.star ? 'O' : 'X') + ')';
        actionBtn.textContent = '🍢 부탁 들어주고 문어꼬치 받기!';
      }
    } else if (fid === 'love_dragon') {
      if (isHelped || state.loveDragonFollowing || state.loveDragonAlly) {
        $('dialog-text').textContent = '고마워! 어서 엔젤 드래곤 언니에게 돌아가자!';
        $('dialog-req').textContent = '동행 중! 💕';
        actionBtn.classList.add('hidden');
      } else if (!state.defeatedMonsters.starlight_dragon) {
        $('dialog-text').textContent = '무서워… 비밀 동굴을 지키는 별빛 드래곤 때문에 밖으로 나갈 수가 없어!';
        $('dialog-req').textContent = '먼저 옆에 있는 🐉 [별빛 드래곤]을 없애 주세요!';
        actionBtn.classList.add('hidden');
      } else {
        $('dialog-text').textContent = '별빛 드래곤을 물리쳐 줬구나! 이제 엔젤 드래곤 언니가 있는 별숲으로 데려가 줘!';
        $('dialog-req').textContent = '엔젤 드래곤에게 데려갈까요?';
        actionBtn.textContent = '💕 비밀 동굴에서 구출하기!';
      }
    } else if (fid === 'angel_dragon') {
      if (isHelped) {
        $('dialog-text').textContent = '러브 드래곤이 너를 따라다니며 도울 거야! 고기를 주면 성체로 자라서 [러브러브 빔]도 쏠 수 있어!';
        $('dialog-req').textContent = '🌟 엔젤 스타 빔(250) & 러브 드래곤 동행 허락! ✓';
        actionBtn.classList.add('hidden');
      } else if (state.loveDragonFollowing) {
        $('dialog-text').textContent = '내 동생 러브 드래곤을 구해 왔구나! 정말 고마워! [엔젤 스타 빔]을 알려 줄게, 그리고 러브 드래곤도 네 모험을 도와줄 거야!';
        $('dialog-req').textContent = '보상: 🌟 엔젤 스타 빔 (250 피해) + 💕 러브 드래곤 동료 합류!';
        actionBtn.textContent = '🌟 허락받고 기술 배우기!';
      } else {
        $('dialog-text').textContent = '내 동생 러브 드래곤이 [비밀 동굴]에 갇혀 있어… 그곳을 지키는 [별빛 드래곤]을 없애고 데려와 줘!';
        $('dialog-req').textContent = '🕳️ [비밀 동굴]에서 별빛 드래곤을 이기고 러브 드래곤을 구해 오세요!';
        actionBtn.classList.add('hidden');
      }
    }

    $('modal-dialog').classList.remove('hidden');
  }

  function handleDialogAction() {
    var fid = state.activeDialogFriendId;
    if (!fid) return;

    if (fid === 'injured_dragon') {
      if (!state.items.ervia_herb || state.bandages <= 0) {
        showObtainBanner('에르비아 약초와 붕대 1개가 필요해요!');
        return;
      }
      state.bandages -= 1;
      state.helpedFriends.injured_dragon = true;
      state.hasFlySkill = true;
      state.isFlying = true;
      MagicAudio.questClear();
      addEvoGauge(150);
      showObtainBanner('다친 용 친구를 치료해 [🪽 날기 기술]을 배웠습니닷! ✨');
    } else if (fid === 'stone_pulse') {
      if (!state.items.acid) {
        showObtainBanner('에르비아 보석 몬스터를 이겨 [🧪 산성 용액]을 먼저 얻어 오세요!');
        return;
      }
      state.helpedFriends.stone_pulse = true;
      state.items.stone = true;
      state.bandages += 2;
      MagicAudio.questClear();
      showObtainBanner('고마운 스톤 펄스 친구가 [🩹 붕대 2개(+35 HP)]와 [🪨 마법 돌]을 주었어요!');
    } else if (fid === 'octopus_cat') {
      if (!state.items.sticker || !state.items.stone || !state.items.star) {
        showObtainBanner('스티커, 마법 돌, 마법 별 3가지가 모두 필요해요!');
        return;
      }
      state.helpedFriends.octopus_cat = true;
      state.octoSkewers += 1;
      state.hp = state.maxHp;
      state.stamina = state.maxStamina;
      MagicAudio.questClear();
      showObtainBanner('🍢 [문어꼬치]를 얻었어요! 먹으면 꼬리가 2개 더 생겨요!');
    } else if (fid === 'love_dragon') {
      if (!state.defeatedMonsters.starlight_dragon) {
        showObtainBanner('먼저 별빛 드래곤을 없애야 구출할 수 있어요!');
        return;
      }
      state.loveDragonFollowing = true;
      MagicAudio.obtain();
      showObtainBanner('러브 드래곤을 구출해 별숲의 엔젤 드래곤에게 가고 있어요! 💕');
    } else if (fid === 'angel_dragon' && state.loveDragonFollowing) {
      state.helpedFriends.love_dragon = true;
      state.helpedFriends.angel_dragon = true;
      state.loveDragonAlly = true;
      state.loveDragonHp = state.loveDragonMaxHp;
      state.hasAngelBeam = true;
      MagicAudio.questClear();
      addEvoGauge(120);
      showObtainBanner('🌟 [엔젤 스타 빔] 습득 + 💕 러브 드래곤이 정식 동료가 되었어요! 고기를 먹여 키워 보세요!');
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
      atk: template.atk,
      attackMs: template.attackMs,
      attackProgress: 0,
      attackCount: 0,
      atkDebuff: 0,
      boundUntil: 0,
      statusMsg: '',
      minion: null,
      summoned75: false,
      summoned50: false,
      summoned25: false
    };

    $('modal-battle').classList.remove('hidden');
    renderBattleUi();
    startMonsterAttackLoop();
    startAllyAttackLoop();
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
    $('battle-monster-hp-text').textContent = Math.max(0, activeTarget.hp) + ' / ' + activeTarget.maxHp;

    $('battle-hero-hp').textContent = state.hp + '/' + state.maxHp;
    $('battle-hero-atk').textContent = getPlayerAtk();

    $('battle-minion-bar').classList.toggle('hidden', !b.minion);
    $('btn-skill-beam').classList.toggle('hidden', !state.hasAngelBeam);

    var now = Date.now();
    var isBound = b.boundUntil > now;
    var statusBar = $('battle-status-bar');
    if (isBound) {
      var secs = ((b.boundUntil - now) / 1000).toFixed(1);
      statusBar.textContent = '🩹 스티커 테이프에 묶여 있어요! ' + secs + '초 동안 공격 불가!';
      statusBar.classList.remove('hidden');
      $('battle-tap-hint').textContent = '⛓️ 테이프에 묶여서 공격할 수 없어요!';
    } else if (b.statusMsg) {
      statusBar.textContent = b.statusMsg;
      statusBar.classList.remove('hidden');
      $('battle-tap-hint').textContent = '👆 몬스터를 터치(클릭)해서 공격!';
    } else {
      statusBar.classList.add('hidden');
      $('battle-tap-hint').textContent = '👆 몬스터를 터치(클릭)해서 공격!';
    }

    var allyBar = $('battle-ally-bar');
    if (state.loveDragonAlly) {
      allyBar.classList.remove('hidden');
      $('battle-ally-art').innerHTML = MagicArt.getFriendSvg(state.loveDragonAdult ? 'love_dragon_adult' : 'love_dragon', true);
      $('battle-ally-name').textContent = state.loveDragonAdult
        ? '💘 성체 러브 드래곤 (HP ' + state.loveDragonHp + '/150 · 공격 35)'
        : '💕 아기 러브 드래곤 (HP ' + state.loveDragonHp + '/150 · 공격 20)';
      $('battle-ally-hp-fill').style.width = Math.max(0, Math.round((state.loveDragonHp / state.loveDragonMaxHp) * 100)) + '%';
      $('battle-ally-hp-text').textContent = state.loveDragonHp + '/' + state.loveDragonMaxHp;
      $('btn-revive-love').classList.toggle('hidden', state.loveDragonHp > 0);
      $('btn-skill-lovebeam').classList.toggle('hidden', !state.loveDragonAdult || state.loveDragonHp <= 0);
    } else {
      allyBar.classList.add('hidden');
      $('btn-skill-lovebeam').classList.add('hidden');
    }

    $('btn-battle-bandage').textContent = '🩹 붕대 x' + state.bandages + ' (+35 HP)';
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
      if (b.boundUntil > Date.now()) {
        renderBattleUi();
      } else if (b.boundUntil > 0 && b.boundUntil <= Date.now()) {
        b.boundUntil = 0;
        renderBattleUi();
      }

      var activeAttackMs = b.minion ? 2400 : b.attackMs;
      b.attackProgress += (stepMs / activeAttackMs) * 100;
      $('battle-attack-fill').style.width = Math.min(100, b.attackProgress) + '%';

      if (b.attackProgress >= 100) {
        b.attackProgress = 0;
        b.attackCount += 1;
        MagicAudio.hurt();

        var curId = b.minion ? b.minion.id : b.id;
        var dmg = b.minion ? (b.minion.atk || 150) : b.atk;

        if (curId === 'ervia_gem') {
          dmg += 50;
          b.statusMsg = '🧪 에르비아 보석 몬스터가 산성을 뿜어 +50 추가 피해! (총 ' + dmg + ')';
        } else if (curId === 'sticker_tape') {
          b.boundUntil = Date.now() + 3000;
          b.statusMsg = '🩹 테이프로 이미호를 3초 동안 묶었어요!';
        } else if (curId === 'starlight_dragon' && b.attackCount % 2 === 0) {
          dmg = 250;
          b.statusMsg = '🪽 별빛 드래곤이 날개를 펄럭여 250 피해!';
        } else if (curId === 'star_monster') {
          b.atkDebuff = Math.min(150, (b.atkDebuff || 0) + 15);
          b.statusMsg = '🌙 달 조각 낙하! 내 공격력이 -15 낮아졌어요! (총 -' + b.atkDebuff + ')';
        } else if (curId === 'boss_angelstar' && b.attackCount % 2 === 0) {
          dmg = 520;
          b.statusMsg = '🌍 엔젤스타 몬스터가 지구를 떨어뜨려 520 파괴 피해!';
        }

        state.hp = Math.max(0, state.hp - dmg);
        if (state.loveDragonAlly && state.loveDragonHp > 0) {
          state.loveDragonHp = Math.max(0, state.loveDragonHp - 25);
        }

        updateHudAndDock();
        renderBattleUi();
        saveStorage();

        if (state.hp <= 0) {
          endBattle();
          $('modal-gameover').classList.remove('hidden');
        }
      }
    }, stepMs);
  }

  function startAllyAttackLoop() {
    stopAllyAttackLoop();
    if (!state.loveDragonAlly) return;
    state.allyTimer = setInterval(function () {
      if (!state.battle || !state.loveDragonAlly || state.loveDragonHp <= 0) return;
      var atk = state.loveDragonAdult ? 35 : 20;
      damageActiveMonster(atk, false, state.loveDragonAdult ? '💖 -' : '💕 -');
    }, 2200);
  }

  function stopMonsterAttackLoop() {
    if (state.attackTimer) {
      clearInterval(state.attackTimer);
      state.attackTimer = null;
    }
  }

  function stopAllyAttackLoop() {
    if (state.allyTimer) {
      clearInterval(state.allyTimer);
      state.allyTimer = null;
    }
  }

  function endBattle() {
    stopMonsterAttackLoop();
    stopAllyAttackLoop();
    state.battle = null;
    $('modal-battle').classList.add('hidden');
  }

  function spawnDamageNumber(dmg, prefix) {
    var layer = $('battle-dmg-layer');
    var el = document.createElement('span');
    el.className = 'dmg-pop';
    el.textContent = (prefix || '-') + dmg + '!';
    el.style.left = (35 + Math.random() * 30) + '%';
    el.style.top = (25 + Math.random() * 30) + '%';
    layer.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 660);
  }

  function damageActiveMonster(dmg, isBeam, customPrefix) {
    var b = state.battle;
    if (!b) return;

    var art = $('battle-monster-art');
    art.classList.remove('hit');
    void art.offsetWidth;
    art.classList.add('hit');
    spawnDamageNumber(dmg, customPrefix || (isBeam ? '🌟 -' : '-'));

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
      if (!b.summoned75 && b.hp <= b.maxHp * 0.75) {
        b.summoned75 = true;
        b.minion = { id: 'ervia_gem', name: '소환된 보석 몬스터', hp: 250, maxHp: 250, atk: 240 };
      } else if (!b.summoned50 && b.hp <= b.maxHp * 0.50) {
        b.summoned50 = true;
        b.minion = { id: 'sticker_tape', name: '소환된 스티커 몬스터', hp: 360, maxHp: 360, atk: 156 };
      } else if (!b.summoned25 && b.hp <= b.maxHp * 0.25) {
        b.summoned25 = true;
        b.minion = { id: 'star_monster', name: '소환된 스타 몬스터', hp: 1200, maxHp: 1200, atk: 150 };
      }
    }

    if (b.hp <= 0) {
      handleMonsterVictory(b.id);
      return;
    }

    renderBattleUi();
  }

  function handleMonsterVictory(mid) {
    endBattle();
    MagicAudio.questClear();
    state.defeatedMonsters[mid] = (state.defeatedMonsters[mid] || 0) + 1;

    if (mid === 'ervia_gem') {
      state.items.ervia_herb = true;
      state.items.acid = true;
      state.foods.meat = (state.foods.meat || 0) + 1;
      addEvoGauge(60);
      showObtainBanner('에르비아 약초, 🧪 산성 용액, 고기를 얻었습니닷! 🌿🍖');
    } else if (mid === 'sticker_tape') {
      state.items.sticker = true;
      state.bandages += 1;
      state.foods.apple = (state.foods.apple || 0) + 1;
      addEvoGauge(70);
      showObtainBanner('감정 스티커와 🩹 붕대 1개를 얻었습니닷! 🏷️🩹');
    } else if (mid === 'starlight_dragon') {
      state.bandages += 2;
      addEvoGauge(80);
      showObtainBanner('별빛 드래곤 격파! 🩹 붕대 2개 획득! 이제 비밀 동굴의 러브 드래곤을 구하세요! 💕');
    } else if (mid === 'star_monster') {
      state.items.star = true;
      state.foods.meat = (state.foods.meat || 0) + 1;
      addEvoGauge(110);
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
      showObtainBanner('체력이 없어서 뛰지 못해 도망을 못 가요! 💦');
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
      var artKey = (fid === 'love_dragon' && state.loveDragonAdult) ? 'love_dragon_adult' : fid;
      var title = (fid === 'love_dragon' && state.loveDragonAdult) ? '성체 러브 드래곤' : fr.name;
      var div = document.createElement('div');
      div.className = 'book-item' + (done ? ' cleared' : '');
      div.innerHTML =
        '<div class="book-art">' + MagicArt.getFriendSvg(artKey, done) + '</div>' +
        '<div><strong>' + title + '</strong></div>' +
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
        '<div>HP ' + mon.maxHp + ' · 공격 ' + mon.atk + '</div>' +
        '<div>' + (cnt > 0 ? cnt + '번 승리 ✓' : mon.dropLabel) + '</div>';
      mGrid.appendChild(div);
    });

    $('modal-book').classList.remove('hidden');
  }

  function openHintModal() {
    var msg = '';
    if (!state.items.ervia_herb || !state.items.acid) {
      msg = '🌸 [햇살 초원]에서 에르비아 보석 몬스터(HP 250)를 이기면 "약초"와 "🧪 산성 용액"을 얻어요!';
    } else if (!state.helpedFriends.stone_pulse) {
      msg = '🌸 [햇살 초원] 아래쪽 "스톤 펄스 친구"의 상반신 돌을 산성 용액으로 녹여 붕대와 마법 돌을 받으세요!';
    } else if (!state.helpedFriends.injured_dragon) {
      msg = '🌸 [햇살 초원]의 "다친 용 친구"를 약초와 붕대로 치료해 주면 [🪽 날기 기술]을 배워요!';
    } else if (!state.items.sticker) {
      msg = '🔮 [보라빛 별숲]에서 스티커 테이프 몬스터를 이기면 "감정 스티커"와 "🩹 붕대"를 얻어요!';
    } else if (!state.defeatedMonsters.starlight_dragon || !state.helpedFriends.angel_dragon) {
      msg = '🕳️ [비밀 동굴]의 "별빛 드래곤"을 물리쳐 "러브 드래곤"을 구한 뒤 [엔젤 드래곤]에게 데려가세요!';
    } else if (!state.loveDragonAdult) {
      msg = '🍖 아래 도구 창에서 [러브 드래곤 성장]을 눌러 고기를 주면 [성체 러브 드래곤(러브러브 빔)]이 돼요!';
    } else if (!state.items.star) {
      msg = '🌙 [달빛 성소]의 "스타 몬스터(HP 4500)"를 물리쳐서 "마법 별"을 얻어 보세요!';
    } else if (!state.helpedFriends.octopus_cat) {
      msg = '🔮 [보라빛 별숲]의 "문어 고양이 친구"에게 3가지를 전해주면 꼬리 +2개 [🍢 문어꼬치]를 줘요!';
    } else if (!state.bossDefeated) {
      msg = '🌙 [달빛 성소]에서 최종 보스 "엔젤스타 몬스터(HP 7500)"에게 빔을 쏴 보세요!';
    } else if (state.level < 20) {
      msg = '🍎🍖 음식이나 문어꼬치를 먹고 "✨ 진화하기!"를 눌러 20미호를 완성해 보세요!';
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
          state.hp = Math.min(state.maxHp, state.hp + 150);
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
      var step = state.isFlying ? 9.5 : (state.isRunning ? 8 : 4.5);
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

    $('btn-fly-toggle').addEventListener('click', function () {
      if (!state.hasFlySkill) return;
      state.isFlying = !state.isFlying;
      updateHudAndDock();
    });

    $('btn-eat').addEventListener('click', startEating);
    $('btn-skewer').addEventListener('click', eatOctoSkewer);
    $('btn-feed-love').addEventListener('click', feedLoveDragonToAdult);
    $('btn-use-bandage').addEventListener('click', function () { useBandageHeal(false); });
    $('btn-battle-bandage').addEventListener('click', function () { useBandageHeal(false); });
    $('btn-revive-love').addEventListener('click', function () { useBandageHeal(true); });
    $('btn-evolve').addEventListener('click', handleEvolve);

    $('battle-monster-btn').addEventListener('click', function () {
      if (!state.battle) return;
      if (state.battle.boundUntil > Date.now()) {
        MagicAudio.hurt();
        showObtainBanner('🩹 테이프에 묶여서 3초 동안 공격할 수 없어요!');
        return;
      }
      MagicAudio.hit();
      damageActiveMonster(getPlayerAtk(), false);
    });

    $('btn-skill-beam').addEventListener('click', function () {
      if (!state.battle || !state.hasAngelBeam || state.beamCooldown) return;
      if (state.battle.boundUntil > Date.now()) {
        MagicAudio.hurt();
        return;
      }
      state.beamCooldown = true;
      $('btn-skill-beam').disabled = true;
      MagicAudio.beam();
      damageActiveMonster(250, true, '🌟 -');
      setTimeout(function () {
        state.beamCooldown = false;
        $('btn-skill-beam').disabled = false;
      }, 2500);
    });

    $('btn-skill-lovebeam').addEventListener('click', function () {
      if (!state.battle || !state.loveDragonAdult || state.loveDragonHp <= 0 || state.loveBeamCooldown) return;
      state.loveBeamCooldown = true;
      $('btn-skill-lovebeam').disabled = true;
      MagicAudio.beam();
      damageActiveMonster(55, true, '💘 -');
      setTimeout(function () {
        state.loveBeamCooldown = false;
        $('btn-skill-lovebeam').disabled = false;
      }, 2200);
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
