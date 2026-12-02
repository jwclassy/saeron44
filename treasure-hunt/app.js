(function () {
  'use strict';

  var STORAGE_KEY = 'treasure_hunt_v1';

  var ZONES = {
    forest: {
      id: 'forest',
      name: '🌲 신비의 숲',
      desc: '열쇠를 지키는 늑대 케르와 치료사 수호가 사는 푸른 숲이에요.',
      story: '신비의 숲에 도착했어요! 케르를 사냥해 구리 열쇠를 얻고 상자를 열어 보세요!',
      monsterId: 'ker',
      chestTier: 'copper'
    },
    cave: {
      id: 'cave',
      name: '🪨 수수께끼 동굴',
      desc: '문제를 내는 악마 소년과 빛나는 보석이 가득한 동굴이에요.',
      story: '반짝이는 수수께끼 동굴이에요! 악마 소년의 문제를 맞히고 은 열쇠를 얻어 봐요!',
      monsterId: 'ker',
      chestTier: 'silver'
    },
    valley: {
      id: 'valley',
      name: '🔥 붉은 늑대 계곡',
      desc: '강력한 괴물 케르라와 보석을 노리는 흑마법사가 사는 곳이에요.',
      story: '붉은 늑대 계곡이에요! 케르라와 흑마법사에게 도전해 흑마법을 배워 보세요!',
      monsterId: 'kera',
      chestTier: 'silver'
    },
    underworld: {
      id: 'underworld',
      name: '🌋 저승 봉인의 제단',
      desc: '킹콩이 죽음의 낫을 지키는 전설의 제단! 이기면 보석 50개와 왕관을 줘요!',
      story: '저승 봉인의 제단이에요! 킹콩을 이겨 킹콩의 왕관을 얻고 죽음의 낫 봉인을 푸세요!',
      monsterId: 'kingkong',
      chestTier: 'gold'
    },
    shrine: {
      id: 'shrine',
      name: '🐉 드레곤 보물 신전',
      desc: '불을 뿜는 드레곤 보스가 지키는 전설의 신전! 신화 무기를 노려 보세요!',
      story: '드디어 드레곤의 보물 신전! 보스를 물리치고 신화 등급 무기와 왕관을 얻어 보세요!',
      monsterId: 'dragon',
      chestTier: 'gold'
    }
  };

  var MONSTERS = {
    ker: {
      id: 'ker',
      name: '케르',
      role: '보물 열쇠를 지키는 늑대 몬스터',
      maxHp: 20,
      atk: 3,
      attackMs: 2600,
      gemDrop: 2,
      keyDrop: 'copper',
      keyName: '구리 열쇠'
    },
    eyeball: {
      id: 'eyeball',
      name: '눈박이',
      role: '화풀이를 한다! 이기면 소원을 들어준다 (5승 시 비밀의 칼!)',
      maxHp: 28,
      atk: 4,
      attackMs: 2300,
      gemDrop: 3,
      keyDrop: 'copper',
      keyName: '구리 열쇠'
    },
    kera: {
      id: 'kera',
      name: '케르라',
      role: '사람을 괴롭히는 못된 괴물 (좋은 도구 드롭!)',
      maxHp: 38,
      atk: 5,
      attackMs: 2300,
      gemDrop: 4,
      keyDrop: 'silver',
      keyName: '은 열쇠'
    },
    dark_mage: {
      id: 'dark_mage',
      name: '흑마법사',
      role: '흑마법으로 보석을 가져간다! 이기면 마법을 알려준다!',
      maxHp: 44,
      atk: 5,
      attackMs: 2400,
      gemDrop: 5,
      keyDrop: 'silver',
      keyName: '은 열쇠'
    },
    kingkong: {
      id: 'kingkong',
      name: '킹콩',
      role: '봉인된 죽음의 낫을 지킨다! 지면 보석 50개 & 킹콩의 왕관!',
      maxHp: 68,
      atk: 6,
      attackMs: 2100,
      gemDrop: 50,
      keyDrop: 'gold',
      keyName: '황금 열쇠'
    },
    dragon: {
      id: 'dragon',
      name: '드레곤',
      role: '최종 보스! 불을 뿜고 날카로운 발톱으로 공격!',
      maxHp: 82,
      atk: 7,
      attackMs: 2000,
      gemDrop: 8,
      keyDrop: 'gold',
      keyName: '황금 열쇠'
    }
  };

  var QUIZZES = [
    { q: '보물 열쇠를 지키는 성실한 늑대 몬스터의 이름은 무엇일까요?', choices: ['케르', '케르라', '하양이'], ans: 0 },
    { q: '주인공에게 큰일이 나면 물 마법으로 치료해 주는 애완동물은?', choices: ['드레곤', '하양이', '악마 소년'], ans: 1 },
    { q: '수호에게 보석 6개를 주면 받을 수 있는 도구는 무엇일까요?', choices: ['구급상자', '황금 왕관', '폭탄'], ans: 0 },
    { q: '수호에게 보석 9개를 주면 받을 수 있는 도구는 무엇일까요?', choices: ['치료 물약', '나무 칼', '지도'], ans: 0 },
    { q: '보물을 모두 찾기 위해 열쇠를 누르면 무엇을 열 수 있나요?', choices: ['보물 상자', '냉장고', '우산'], ans: 0 },
    { q: '신화 등급 무기와 갑옷을 얻을 수 있는 최종 보스 몬스터는?', choices: ['케르', '드레곤', '수호'], ans: 1 },
    { q: '실패해서 HP가 모두 닳았을 때, 더 강해져서 다시 시작하는 기능은?', choices: ['환생', '낮잠', '숨바꼭질'], ans: 0 },
    { q: '눈박이를 5번 이기면 사용할 수 있는 번개 무기는 무엇일까요?', choices: ['비밀의 칼', '나무 숟가락', '얼음 방패'], ans: 0 },
    { q: '봉인된 죽음의 낫을 지키며 지면 보석 50개를 주는 몬스터는?', choices: ['킹콩', '케르', '눈박이'], ans: 0 },
    { q: '흑마법사를 이기면 보상으로 무엇을 얻을 수 있나요?', choices: ['흑마법 기술', '낚시대', '모자'], ans: 0 },
    { q: '7 × 8은 얼마일까요?', choices: ['54', '56', '64'], ans: 1 }
  ];

  var GACHA_LOOT = [
    { rarity: '일반', name: '단단한 나무 검', kind: 'weapon', power: 3, score: 1 },
    { rarity: '일반', name: '가죽 모험가 조끼', kind: 'armor', def: 1, score: 1 },
    { rarity: '희귀', name: '은빛 별빛 검', kind: 'weapon', power: 6, score: 2 },
    { rarity: '희귀', name: '신비의 수호 망토', kind: 'armor', def: 2, score: 2 },
    { rarity: '영웅', name: '불꽃 늑대 대검', kind: 'weapon', power: 10, score: 4 },
    { rarity: '영웅', name: '빛나는 보석 왕관', kind: 'crown', power: 2, score: 5 },
    { rarity: '신화', name: '신화 드레곤 소드', kind: 'weapon', power: 16, score: 8 }
  ];

  var DEFAULT_LEADERBOARD = [
    { name: '강서린', score: 24, hunts: 9, boss: true },
    { name: '보물 사냥꾼', score: 15, hunts: 6, boss: false },
    { name: '물방울 하양이', score: 8, hunts: 3, boss: false }
  ];

  // ==================== WEB AUDIO ====================
  var Sfx = {
    ctx: null,
    muted: false,
    ensure: function () {
      if (this.muted) return null;
      try {
        if (!this.ctx) {
          var Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return null;
          this.ctx = new Ctx();
        }
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return this.ctx;
      } catch (e) { return null; }
    },
    tone: function (freq, dur, type, delay, vol) {
      var ctx = this.ensure();
      if (!ctx) return;
      try {
        var now = ctx.currentTime + (delay || 0);
        var osc = ctx.createOscillator();
        var g = ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(vol || 0.09, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + dur);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur);
      } catch (e) {}
    },
    pop: function () { this.tone(620, 0.1, 'triangle', 0, 0.1); },
    hit: function () { this.tone(260, 0.09, 'triangle', 0, 0.12); },
    hurt: function () { this.tone(170, 0.16, 'sawtooth', 0, 0.07); },
    poof: function () { this.tone(220, 0.18, 'sine', 0, 0.1); this.tone(440, 0.18, 'triangle', 0.08, 0.09); },
    fanfare: function () {
      var n = [523.25, 659.25, 783.99, 1046.5];
      for (var i = 0; i < n.length; i++) this.tone(n[i], 0.25, 'triangle', i * 0.08, 0.1);
    }
  };

  // ==================== STATE ====================
  var state = {
    zone: 'forest',
    posX: 24,
    posY: 64,
    isRunning: false,
    score: 0,
    gems: 2,
    hunts: 0,
    hp: 30,
    maxHp: 30,
    level: 1,
    reincarnations: 0,
    keys: { copper: 1, silver: 0, gold: 0 },
    tools: [
      { id: 'starter_sword', name: '모험가 기본 검', kind: 'weapon', power: 4, equipped: true }
    ],
    consumables: { kit: 1, potion: 0 },
    hasCrown: false,
    bossDefeated: false,
    eyeballWins: 0,
    hasDarkMagic: false,
    hasKingKongCrown: false,
    hasDeathScythe: false,
    secretSwordUnlocked: false,
    darkMagicCd: false,
    lightningCd: false,
    weaponUpgrade: 0,
    armorUpgrade: 0,
    zoneGems: [],
    battle: null,
    attackTimer: null,
    currentQuiz: null,
    leaderboard: DEFAULT_LEADERBOARD.slice()
  };

  var toastTimer = null;

  function $(id) {
    return document.getElementById(id);
  }

  function loadStorage() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (typeof p.score === 'number') state.score = p.score;
      if (typeof p.gems === 'number') state.gems = p.gems;
      if (typeof p.hunts === 'number') state.hunts = p.hunts;
      if (typeof p.hp === 'number') state.hp = Math.max(1, p.hp);
      if (typeof p.maxHp === 'number') state.maxHp = p.maxHp;
      if (typeof p.level === 'number') state.level = p.level;
      if (typeof p.reincarnations === 'number') state.reincarnations = p.reincarnations;
      if (p.keys) state.keys = p.keys;
      if (Array.isArray(p.tools) && p.tools.length) state.tools = p.tools;
      if (p.consumables) state.consumables = p.consumables;
      if (typeof p.hasCrown === 'boolean') state.hasCrown = p.hasCrown;
      if (typeof p.bossDefeated === 'boolean') state.bossDefeated = p.bossDefeated;
      if (typeof p.eyeballWins === 'number') state.eyeballWins = p.eyeballWins;
      if (typeof p.hasDarkMagic === 'boolean') state.hasDarkMagic = p.hasDarkMagic;
      if (typeof p.hasKingKongCrown === 'boolean') state.hasKingKongCrown = p.hasKingKongCrown;
      if (typeof p.hasDeathScythe === 'boolean') state.hasDeathScythe = p.hasDeathScythe;
      if (typeof p.secretSwordUnlocked === 'boolean') state.secretSwordUnlocked = p.secretSwordUnlocked;
      if (typeof p.weaponUpgrade === 'number') state.weaponUpgrade = p.weaponUpgrade;
      if (typeof p.armorUpgrade === 'number') state.armorUpgrade = p.armorUpgrade;
      if (Array.isArray(p.leaderboard) && p.leaderboard.length) state.leaderboard = p.leaderboard;
    } catch (e) {}
  }

  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        score: state.score,
        gems: state.gems,
        hunts: state.hunts,
        hp: state.hp,
        maxHp: state.maxHp,
        level: state.level,
        reincarnations: state.reincarnations,
        keys: state.keys,
        tools: state.tools,
        consumables: state.consumables,
        hasCrown: state.hasCrown,
        bossDefeated: state.bossDefeated,
        eyeballWins: state.eyeballWins,
        hasDarkMagic: state.hasDarkMagic,
        hasKingKongCrown: state.hasKingKongCrown,
        hasDeathScythe: state.hasDeathScythe,
        secretSwordUnlocked: state.secretSwordUnlocked,
        weaponUpgrade: state.weaponUpgrade,
        armorUpgrade: state.armorUpgrade,
        leaderboard: state.leaderboard
      }));
    } catch (e) {}
  }

  function getEquippedWeapon() {
    var equipped = null;
    state.tools.forEach(function (t) {
      if (t.kind === 'weapon' && t.equipped) equipped = t;
    });
    return equipped;
  }

  function getAttackPower() {
    var bestWeapon = 3;
    state.tools.forEach(function (t) {
      if (t.kind === 'weapon' && t.equipped && t.power > bestWeapon) bestWeapon = t.power;
    });
    return bestWeapon + state.weaponUpgrade * 2 + state.reincarnations * 3 + Math.floor(state.level / 2);
  }

  function getDefensePower() {
    var bestArmor = 0;
    state.tools.forEach(function (t) {
      if (t.kind === 'armor' && t.equipped && t.def > bestArmor) bestArmor = t.def;
    });
    return bestArmor + state.armorUpgrade;
  }

  function showToast(msg) {
    var el = $('event-toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.add('hidden'); }, 2600);
  }

  function setStory(text) {
    $('story-text').textContent = text;
  }

  function updateHudAndBag() {
    $('hud-score').textContent = state.score;
    $('hud-gems').textContent = state.gems;
    $('hud-hunts').textContent = state.hunts;
    $('hud-hp-fill').style.width = Math.max(0, Math.min(100, Math.round((state.hp / state.maxHp) * 100))) + '%';
    $('hud-hp-text').textContent = state.hp + '/' + state.maxHp;
    $('hud-level').textContent = 'Lv.' + state.level + ' · 환생 ' + state.reincarnations + '회';
    $('hud-keys').textContent =
      '🗝️ 구리 ' + (state.keys.copper || 0) + ' · 은 ' + (state.keys.silver || 0) + ' · 황금 ' + (state.keys.gold || 0);

    var runBtn = $('btn-run');
    runBtn.textContent = state.isRunning ? '🏃 달리기: ON' : '🏃 달리기: OFF';
    runBtn.classList.toggle('active-run', state.isRunning);
    $('player-hero').classList.toggle('running', state.isRunning);

    $('player-hero-art').innerHTML = TreasureArt.getImageHtml(state.hasCrown ? 'hero_crown' : 'hero', '주인공');
    $('player-pet-art').innerHTML = TreasureArt.getImageHtml('hayangi', '하양이');

    renderToolBag();
  }

  function renderToolBag() {
    var bag = $('tool-bag');
    bag.innerHTML = '';

    // Consumables
    if (state.consumables.kit > 0) {
      var kBtn = document.createElement('button');
      kBtn.type = 'button';
      kBtn.className = 'tool-chip';
      kBtn.textContent = '🧰 구급상자 x' + state.consumables.kit + ' (HP+15)';
      kBtn.addEventListener('click', function () { useConsumable('kit'); });
      bag.appendChild(kBtn);
    }
    if (state.consumables.potion > 0) {
      var pBtn = document.createElement('button');
      pBtn.type = 'button';
      pBtn.className = 'tool-chip';
      pBtn.textContent = '🧪 치료 물약 x' + state.consumables.potion + ' (HP 전체)';
      pBtn.addEventListener('click', function () { useConsumable('potion'); });
      bag.appendChild(pBtn);
    }

    // Weapons / Armor / Crown
    state.tools.forEach(function (t, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tool-chip' + (t.equipped ? ' equipped' : '');
      var statTxt = t.kind === 'weapon' ? '공격+' + t.power : (t.kind === 'armor' ? '방어+' + t.def : '봉인 해제/보물 왕관');
      var artPrefix = t.artKey ? TreasureArt.getImageHtml(t.artKey, t.name) : '';
      btn.innerHTML = artPrefix + '<span>' + (t.equipped ? '✓ ' : '') + escapeHtml(t.name) + ' (' + statTxt + ')</span>';
      btn.addEventListener('click', function () {
        Sfx.pop();
        if (t.kind === 'weapon' || t.kind === 'armor') {
          state.tools.forEach(function (other) {
            if (other.kind === t.kind) other.equipped = false;
          });
          state.tools[idx].equipped = true;
          showToast(t.name + '을(를) 장착했어요!');
          saveStorage();
          updateHudAndBag();
        } else {
          state.hasCrown = true;
          showToast('👑 빛나는 왕관을 썼어요!');
          updateHudAndBag();
        }
      });
      bag.appendChild(btn);
    });
  }

  function useConsumable(kind) {
    if (kind === 'kit' && state.consumables.kit > 0) {
      state.consumables.kit -= 1;
      state.hp = Math.min(state.maxHp, state.hp + 15);
      Sfx.fanfare();
      showToast('🧰 구급상자로 HP +15 회복!');
    } else if (kind === 'potion' && state.consumables.potion > 0) {
      state.consumables.potion -= 1;
      state.hp = state.maxHp;
      Sfx.fanfare();
      showToast('🧪 치료 물약으로 HP를 모두 회복했어요!');
    } else {
      showToast('사용할 치료 도구가 없어요!');
      return;
    }
    saveStorage();
    updateHudAndBag();
    if (state.battle) renderBattleHp();
  }

  function spawnZoneGems(zoneId) {
    if (zoneId === 'forest') {
      state.zoneGems = [{ uid: 'fg1', x: 16, y: 78 }, { uid: 'fg2', x: 46, y: 34 }];
    } else if (zoneId === 'cave') {
      state.zoneGems = [{ uid: 'cg1', x: 24, y: 36 }, { uid: 'cg2', x: 52, y: 76 }];
    } else if (zoneId === 'valley') {
      state.zoneGems = [{ uid: 'vg1', x: 20, y: 74 }, { uid: 'vg2', x: 82, y: 74 }];
    } else if (zoneId === 'underworld') {
      state.zoneGems = [{ uid: 'ug1', x: 18, y: 74 }, { uid: 'ug2', x: 52, y: 78 }];
    } else {
      state.zoneGems = [{ uid: 'sg1', x: 22, y: 76 }];
    }
  }

  function switchZone(zoneId) {
    state.zone = zoneId;
    state.posX = 24;
    state.posY = 66;
    $('player-hero').style.left = '24%';
    $('player-hero').style.top = '66%';

    var pills = document.querySelectorAll('.zone-pill');
    for (var i = 0; i < pills.length; i++) {
      pills[i].classList.toggle('active', pills[i].getAttribute('data-zone') === zoneId);
    }

    $('world-stage').className = 'world-stage zone-' + zoneId;
    setStory(ZONES[zoneId].story);
    spawnZoneGems(zoneId);
    renderWorldEntities();
  }

  function moveHeroTo(xPct, yPct) {
    var nx = Math.max(8, Math.min(92, xPct));
    var ny = Math.max(18, Math.min(86, yPct));
    state.posX = nx;
    state.posY = ny;
    var hero = $('player-hero');
    hero.style.transitionDuration = state.isRunning ? '0.16s' : '0.34s';
    hero.style.left = nx + '%';
    hero.style.top = ny + '%';
  }

  function renderWorldEntities() {
    var box = $('world-entities');
    box.innerHTML = '';

    // Gems
    state.zoneGems.forEach(function (g) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'entity-node gem-node';
      btn.style.left = g.x + '%';
      btn.style.top = g.y + '%';
      btn.innerHTML =
        '<div class="entity-art">' + TreasureArt.getImageHtml('gem', '보석') + '</div>' +
        '<span class="entity-tag">💎 보석 줍기</span>';
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        moveHeroTo(g.x, g.y);
        Sfx.pop();
        state.gems += 1;
        state.zoneGems = state.zoneGems.filter(function (n) { return n.uid !== g.uid; });
        showToast('💎 반짝이는 보석 +1 획득!');
        renderWorldEntities();
        updateHudAndBag();
        saveStorage();
        setTimeout(function () {
          state.zoneGems.push(g);
          renderWorldEntities();
        }, 7000);
      });
      box.appendChild(btn);
    });

    // Chest in every zone
    var chestBtn = document.createElement('button');
    chestBtn.type = 'button';
    chestBtn.className = 'entity-node chest-node';
    chestBtn.style.left = '80%';
    chestBtn.style.top = '72%';
    chestBtn.innerHTML =
      '<div class="entity-art">' + TreasureArt.getImageHtml('chest', '보물 상자') + '</div>' +
      '<span class="entity-tag">🔑 보물 상자</span>';
    chestBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      moveHeroTo(76, 76);
      openChestGacha();
    });
    box.appendChild(chestBtn);

    // Zone-specific NPCs & Monsters
    if (state.zone === 'forest') {
      addEntity(box, 'npc-node', 'suho', '수호 (치료사 💬)', 34, 34, function () { openSuhoModal(); });
      addEntity(box, 'monster-node', 'ker', '케르 (사냥 ⚔️)', 74, 34, function () { startBattle('ker'); });
    } else if (state.zone === 'cave') {
      addEntity(box, 'npc-node', 'devil_boy', '악마 소년 (퀴즈 ❓)', 68, 34, function () { openDevilQuiz(); });
      addEntity(box, 'monster-node', 'ker', '동굴 케르 ⚔️', 28, 58, function () { startBattle('ker'); });
      addEntity(box, 'monster-node', 'eyeball', '눈박이 (' + state.eyeballWins + '/5승 ⚔️)', 50, 32, function () { startBattle('eyeball'); });
    } else if (state.zone === 'valley') {
      addEntity(box, 'monster-node', 'kera', '케르라 (강한 괴물 ⚔️)', 34, 38, function () { startBattle('kera'); });
      addEntity(box, 'monster-node', 'dark_mage', '흑마법사 (마법 도전 🔮)', 74, 38, function () { startBattle('dark_mage'); });
    } else if (state.zone === 'underworld') {
      addEntity(box, 'npc-node', 'death_scythe', state.hasDeathScythe ? '죽음의 낫 (봉인 해제됨 ✓)' : (state.hasKingKongCrown ? '죽음의 낫 (봉인 풀기 ✨)' : '죽음의 낫 (봉인 🔒)'), 28, 36, function () { tryUnsealScythe(); });
      addEntity(box, 'monster-node boss-node', 'kingkong', '킹콩 (보석 50개 & 왕관 👑)', 66, 38, function () { startBattle('kingkong'); }, true);
    } else if (state.zone === 'shrine') {
      addEntity(box, 'monster-node boss-node', 'dragon', '드레곤 (최종 보스 🐉)', 64, 38, function () { startBattle('dragon'); }, true);
    }
  }

  function tryUnsealScythe() {
    if (state.hasDeathScythe) {
      showToast('✨ 이미 [죽음의 낫]을 얻어 가방에 보관 중이에요!');
      return;
    }
    if (!state.hasKingKongCrown) {
      Sfx.hurt();
      showToast('🔒 저승에 봉인된 낫이에요! 킹콩을 이겨 [킹콩의 왕관]을 얻어야 봉인을 풀 수 있어요!');
      setStory('죽음의 낫은 저승에 봉인되어 있어요. 먼저 옆에 있는 킹콩을 물리쳐 보세요!');
      return;
    }
    Sfx.fanfare();
    state.hasDeathScythe = true;
    addUniqueTool({
      rarity: '전설',
      name: '죽음의 낫',
      kind: 'weapon',
      power: 24,
      score: 10,
      artKey: 'death_scythe'
    });
    state.tools.forEach(function (t) {
      if (t.kind === 'weapon') t.equipped = (t.name === '죽음의 낫');
    });
    showToast('⚡ [킹콩의 왕관]으로 봉인을 풀어 최강 무기 [죽음의 낫](공격+24)을 얻었어요!');
    setStory('죽음의 낫 봉인을 풀고 장착했어요! 이제 어떤 보스든 맞설 수 있어요!');
    renderWorldEntities();
    updateHudAndBag();
    saveStorage();
  }

  function addEntity(parent, cls, artKey, label, x, y, onClick, isBoss) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'entity-node ' + cls;
    btn.style.left = x + '%';
    btn.style.top = y + '%';
    btn.innerHTML =
      '<div class="entity-art">' + TreasureArt.getImageHtml(artKey, label) + '</div>' +
      '<span class="entity-tag' + (isBoss ? ' boss' : '') + '">' + label + '</span>';
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      moveHeroTo(x, Math.min(84, y + 12));
      onClick();
    });
    parent.appendChild(btn);
  }

  // ==================== BATTLE SYSTEM ====================
  function startBattle(monsterId) {
    var tmpl = MONSTERS[monsterId] || MONSTERS.ker;
    state.battle = {
      id: monsterId,
      name: tmpl.name,
      role: tmpl.role,
      hp: tmpl.maxHp,
      maxHp: tmpl.maxHp,
      atk: tmpl.atk,
      attackMs: tmpl.attackMs,
      attackProgress: 0,
      stolenGems: 0,
      petHealedOnce: false,
      dying: false
    };
    state.darkMagicCd = false;
    state.lightningCd = false;

    $('battle-monster-name').textContent = tmpl.name;
    $('battle-monster-role').textContent = tmpl.role;
    $('battle-monster-art').innerHTML = TreasureArt.getImageHtml(monsterId, tmpl.name);
    $('battle-xx-overlay').classList.add('hidden');
    $('battle-smoke-overlay').classList.add('hidden');
    $('battle-pet-alert').classList.add('hidden');
    $('btn-battle-darkmagic').disabled = false;
    $('btn-battle-lightning').disabled = false;
    $('modal-battle').classList.remove('hidden');
    renderBattleHp();

    if (state.attackTimer) clearInterval(state.attackTimer);
    state.attackTimer = setInterval(function () {
      var b = state.battle;
      if (!b || b.dying) return;
      b.attackProgress += (80 / b.attackMs) * 100;
      $('battle-attack-fill').style.width = Math.min(100, b.attackProgress) + '%';

      if (b.attackProgress >= 100) {
        b.attackProgress = 0;
        var dmg = Math.max(1, b.atk - getDefensePower());
        state.hp = Math.max(0, state.hp - dmg);
        if (b.id === 'dark_mage' && state.gems > 0) {
          var take = Math.min(2, state.gems);
          state.gems -= take;
          b.stolenGems += take;
          showToast('🔮 흑마법사가 흑마법으로 보석 ' + take + '개를 가져갔어요! 이기면 되찾아요!');
        }
        Sfx.hurt();

        // Hayangi auto-heal when HP <= 25%
        if (state.hp > 0 && state.hp <= Math.ceil(state.maxHp * 0.25) && !b.petHealedOnce) {
          b.petHealedOnce = true;
          state.hp = Math.min(state.maxHp, state.hp + 12);
          Sfx.fanfare();
          $('battle-pet-alert').classList.remove('hidden');
        }

        renderBattleHp();
        updateHudAndBag();
        saveStorage();

        if (state.hp <= 0) {
          closeBattle();
          openReincarnateModal();
        }
      }
    }, 80);
  }

  function renderBattleHp() {
    var b = state.battle;
    if (!b) return;
    $('battle-monster-hp-fill').style.width = Math.max(0, Math.round((b.hp / b.maxHp) * 100)) + '%';
    $('battle-monster-hp-text').textContent = Math.max(0, b.hp) + '/' + b.maxHp;
    $('battle-hero-hp-fill').style.width = Math.max(0, Math.round((state.hp / state.maxHp) * 100)) + '%';
    $('battle-hero-hp-text').textContent = state.hp + '/' + state.maxHp;

    var eq = getEquippedWeapon();
    var hasSecretEquipped = !!(eq && eq.lightning);
    $('btn-battle-darkmagic').classList.toggle('hidden', !state.hasDarkMagic);
    $('btn-battle-lightning').classList.toggle('hidden', !hasSecretEquipped);
  }

  function closeBattle() {
    if (state.attackTimer) {
      clearInterval(state.attackTimer);
      state.attackTimer = null;
    }
    state.battle = null;
    $('modal-battle').classList.add('hidden');
  }

  function dealMonsterDamage(dmg, tagPrefix, resetGauge) {
    var b = state.battle;
    if (!b || b.dying) return;

    Sfx.hit();
    b.hp -= dmg;
    if (resetGauge) {
      b.attackProgress = 0;
      $('battle-attack-fill').style.width = '0%';
    }

    var art = $('battle-monster-art');
    art.classList.remove('hit');
    void art.offsetWidth;
    art.classList.add('hit');

    var layer = $('battle-dmg-layer');
    var pop = document.createElement('span');
    pop.className = 'dmg-pop';
    pop.textContent = (tagPrefix || '-') + dmg + '!';
    pop.style.left = (35 + Math.random() * 30) + '%';
    pop.style.top = (25 + Math.random() * 30) + '%';
    layer.appendChild(pop);
    setTimeout(function () { if (pop.parentNode) pop.parentNode.removeChild(pop); }, 660);

    if (b.hp <= 0) {
      b.hp = 0;
      b.dying = true;
      renderBattleHp();
      playDefeatAnimation(b.id, b.stolenGems || 0);
      return;
    }

    renderBattleHp();
  }

  function attackBattleMonster() {
    dealMonsterDamage(getAttackPower(), '-', false);
  }

  // Page 2 Doodle Animation: X_X eyes -> Smoke puff!
  function playDefeatAnimation(monsterId, stolenGems) {
    $('battle-xx-overlay').classList.remove('hidden');
    Sfx.poof();
    setTimeout(function () {
      $('battle-xx-overlay').classList.add('hidden');
      $('battle-smoke-overlay').classList.remove('hidden');
    }, 450);

    setTimeout(function () {
      closeBattle();
      handleMonsterDefeated(monsterId, stolenGems);
    }, 950);
  }

  function handleMonsterDefeated(mid, stolenGems) {
    var tmpl = MONSTERS[mid];
    state.hunts += 1;
    state.gems += tmpl.gemDrop + (stolenGems || 0);
    state.keys[tmpl.keyDrop] = (state.keys[tmpl.keyDrop] || 0) + 1;
    state.level = 1 + Math.floor(state.hunts / 3);
    Sfx.fanfare();

    if (mid === 'kera') {
      // Kera drops good tool!
      addUniqueTool({ rarity: '희귀', name: '케르라의 강철 방패', kind: 'armor', def: 3, score: 3 });
      showToast('케르라 처치! ' + tmpl.keyName + ' + 강철 방패 + 💎' + tmpl.gemDrop + '개!');
      setStory('못된 괴물 케르라를 물리치고 멋진 방패와 열쇠를 얻었어요!');
    } else if (mid === 'eyeball') {
      state.eyeballWins += 1;
      var unlockedSecretNow = false;
      if (state.eyeballWins >= 5 && !state.secretSwordUnlocked) {
        state.secretSwordUnlocked = true;
        unlockedSecretNow = true;
        addUniqueTool({
          rarity: '전설',
          name: '비밀의 칼',
          kind: 'weapon',
          power: 15,
          score: 7,
          artKey: 'secret_sword',
          lightning: true
        });
        state.tools.forEach(function (t) {
          if (t.kind === 'weapon') t.equipped = (t.name === '비밀의 칼');
        });
      }
      renderWorldEntities();
      openWishModal(unlockedSecretNow);
    } else if (mid === 'dark_mage') {
      var firstMagic = !state.hasDarkMagic;
      state.hasDarkMagic = true;
      var backMsg = stolenGems ? ' (빼앗긴 보석 ' + stolenGems + '개도 되찾음!)' : '';
      showToast(firstMagic
        ? '🔮 흑마법사 격파! [흑마법 발사!] 기술을 배웠어요!' + backMsg
        : '흑마법사 격파! 💎+' + tmpl.gemDrop + '개 + 은 열쇠!' + backMsg);
      setStory('흑마법사를 이겨 자기의 흑마법을 전수받았어요! 전투에서 [🔮 흑마법 발사!]를 써 보세요!');
    } else if (mid === 'kingkong') {
      state.hasKingKongCrown = true;
      addUniqueTool({
        rarity: '전설',
        name: '킹콩의 왕관',
        kind: 'crown',
        power: 0,
        score: 8,
        artKey: 'kingkong_crown'
      });
      renderWorldEntities();
      showToast('👑 킹콩 격파! 보석 💎50개 + [킹콩의 왕관] 획득! 이제 죽음의 낫 봉인을 풀 수 있어요!');
      setStory('킹콩을 이겨 보석 50개와 킹콩의 왕관을 얻었어요! 옆에 봉인된 [죽음의 낫]을 터치해 보세요!');
    } else if (mid === 'dragon') {
      state.bossDefeated = true;
      state.hasCrown = true;
      state.score += 10;
      addUniqueTool({ rarity: '신화', name: '드레곤 불꽃 대검', kind: 'weapon', power: 20, score: 6 });
      addUniqueTool({ rarity: '신화', name: '드레곤 용비늘 갑옷', kind: 'armor', def: 5, score: 6 });
      openEndingModal();
    } else {
      showToast(tmpl.name + ' 사냥 성공! ' + tmpl.keyName + ' + 💎' + tmpl.gemDrop + '개!');
      setStory('케르를 물리쳐서 보물 열쇠를 얻었어요! 상자로 가 볼까요?');
    }

    updateHudAndBag();
    saveStorage();
  }

  function openWishModal(unlockedSecretNow) {
    $('wish-art').innerHTML = TreasureArt.getImageHtml('eyeball', '눈박이');
    $('wish-desc').textContent = unlockedSecretNow
      ? '👁️ 눈박이를 5번이나 이겼어요! 번개 능력이 담긴 [⚡ 비밀의 칼]을 얻고 소원도 1가지 들어줘요!'
      : '👁️ 눈박이를 이겼어요! (현재 ' + state.eyeballWins + '/5승 — 5번 이기면 [비밀의 칼] 해금!) 소원 1가지를 골라 보세요!';
    var box = $('wish-choices');
    box.innerHTML = '';
    var wishes = [
      { label: '💎 보석 +6개 받기', run: function () { state.gems += 6; showToast('💎 소원으로 보석 +6개를 얻었어요!'); } },
      { label: '🗝️ 은 열쇠 +1개 받기', run: function () { state.keys.silver = (state.keys.silver || 0) + 1; showToast('🗝️ 소원으로 은 열쇠 +1개를 얻었어요!'); } },
      { label: '❤️ HP 전체 회복 & 최대 HP +4', run: function () { state.maxHp += 4; state.hp = state.maxHp; showToast('❤️ 최대 HP가 +4 늘어나고 모두 회복됐어요!'); } }
    ];
    wishes.forEach(function (w) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-primary small';
      btn.textContent = w.label;
      btn.addEventListener('click', function () {
        w.run();
        Sfx.fanfare();
        $('modal-wish').classList.add('hidden');
        updateHudAndBag();
        saveStorage();
      });
      box.appendChild(btn);
    });
    $('modal-wish').classList.remove('hidden');
  }

  function addUniqueTool(item) {
    var exists = state.tools.some(function (t) { return t.name === item.name; });
    if (!exists) {
      state.tools.push({
        id: 't_' + Date.now() + '_' + Math.floor(Math.random() * 999),
        name: item.name,
        kind: item.kind,
        power: item.power || 0,
        def: item.def || 0,
        artKey: item.artKey || '',
        lightning: !!item.lightning,
        equipped: false
      });
      if (item.kind === 'crown') state.hasCrown = true;
    }
    state.score += (item.score || 1);
  }

  // ==================== CHEST GACHA ====================
  function openChestGacha() {
    var tier = ZONES[state.zone].chestTier;
    if ((state.keys[tier] || 0) <= 0) {
      // Fallback: allow any key if player has one
      if ((state.keys.gold || 0) > 0) tier = 'gold';
      else if ((state.keys.silver || 0) > 0) tier = 'silver';
      else if ((state.keys.copper || 0) > 0) tier = 'copper';
      else {
        showToast('🔑 열쇠가 없어요! 몬스터를 사냥하거나 상점에서 구하세요!');
        return;
      }
    }

    state.keys[tier] -= 1;
    Sfx.fanfare();

    // Higher tier key boosts luck for rare/mythic loot
    var roll = Math.random();
    if (tier === 'silver') roll = Math.min(0.99, roll + 0.25);
    if (tier === 'gold') roll = Math.min(0.99, roll + 0.45);

    var idx = Math.min(GACHA_LOOT.length - 1, Math.floor(roll * GACHA_LOOT.length));
    var loot = GACHA_LOOT[idx];
    var bonusGems = tier === 'gold' ? 5 : (tier === 'silver' ? 3 : 2);
    state.gems += bonusGems;
    addUniqueTool(loot);

    $('chest-modal-art').innerHTML = TreasureArt.getImageHtml('chest', '보물 상자');
    $('chest-rarity').textContent = loot.rarity + ' 등급!';
    $('chest-loot-text').textContent =
      '보물 점수 +' + loot.score + '점, 💎 보석 +' + bonusGems + '개, 그리고 [' + loot.name + ']을(를) 얻었어요!';
    $('modal-chest').classList.remove('hidden');

    updateHudAndBag();
    saveStorage();
  }

  // ==================== SUHO & DEVIL BOY ====================
  function openSuhoModal() {
    Sfx.pop();
    $('suho-art').innerHTML = TreasureArt.getImageHtml('suho', '수호');
    $('suho-speech').textContent = '안녕! 지금 보석이 ' + state.gems + '개 있구나. 무엇을 도와줄까?';
    $('modal-suho').classList.remove('hidden');
  }

  function openDevilQuiz() {
    Sfx.pop();
    var q = QUIZZES[Math.floor(Math.random() * QUIZZES.length)];
    state.currentQuiz = q;
    $('devil-art').innerHTML = TreasureArt.getImageHtml('devil_boy', '악마 소년');
    $('devil-question').textContent = '크크크! 내 문제를 맞히면 지옥으로 돌아가고 보상을 주지! 틀리면 열쇠를 뺏을 거야! 😈\n\nQ. ' + q.q;

    var cBox = $('devil-choices');
    cBox.innerHTML = '';
    q.choices.forEach(function (label, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-primary small';
      btn.textContent = (idx + 1) + '. ' + label;
      btn.addEventListener('click', function () {
        $('modal-devil').classList.add('hidden');
        if (idx === q.ans) {
          Sfx.fanfare();
          state.gems += 3;
          state.keys.silver = (state.keys.silver || 0) + 1;
          showToast('정답! 악마 소년이 지옥으로 돌아갔어요! (💎+3, 은 열쇠+1)');
          setStory('악마 소년의 문제를 맞혀서 지옥으로 돌려보내고 은 열쇠를 얻었어요!');
        } else {
          Sfx.hurt();
          if (state.keys.gold > 0) state.keys.gold -= 1;
          else if (state.keys.silver > 0) state.keys.silver -= 1;
          else if (state.keys.copper > 0) state.keys.copper -= 1;
          showToast('앗! 틀려서 악마 소년이 열쇠 1개를 훔쳐갔어요! 😈');
        }
        updateHudAndBag();
        saveStorage();
      });
      cBox.appendChild(btn);
    });

    $('modal-devil').classList.remove('hidden');
  }

  // ==================== MAP, SHOP, REINCARNATE, ENDING ====================
  function openMapModal() {
    Sfx.pop();
    var grid = $('map-grid');
    grid.innerHTML = '';
    Object.keys(ZONES).forEach(function (zid) {
      var z = ZONES[zid];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'map-card' + (zid === state.zone ? ' current' : '');
      btn.innerHTML = '<div><strong>' + z.name + '</strong></div><div style="font-size:12.5px;margin-top:4px;">' + z.desc + '</div>';
      btn.addEventListener('click', function () {
        $('modal-map').classList.add('hidden');
        switchZone(zid);
      });
      grid.appendChild(btn);
    });
    $('modal-map').classList.remove('hidden');
  }

  function openShopModal() {
    Sfx.pop();
    $('shop-gems-label').textContent = '보유 보석: 💎 ' + state.gems + '개';
    var items = [
      { label: '🗝️ 구리 열쇠 1개 구매', cost: 2, run: function () { state.keys.copper += 1; } },
      { label: '🗝️ 은 열쇠 1개 구매', cost: 4, run: function () { state.keys.silver += 1; } },
      { label: '🗝️ 황금 열쇠 1개 구매', cost: 7, run: function () { state.keys.gold += 1; } },
      { label: '⚔️ 무기 공격력 업그레이드 (+2)', cost: 5, run: function () { state.weaponUpgrade += 1; } },
      { label: '🛡️ 갑옷 방어력 업그레이드 (+1)', cost: 5, run: function () { state.armorUpgrade += 1; } }
    ];

    var list = $('shop-list');
    list.innerHTML = '';
    items.forEach(function (it) {
      var row = document.createElement('div');
      row.className = 'shop-row';
      row.innerHTML = '<span><strong>' + it.label + '</strong></span>';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-primary small';
      btn.textContent = '💎 ' + it.cost + '개';
      btn.addEventListener('click', function () {
        if (state.gems < it.cost) {
          showToast('보석이 부족해요! 몬스터를 사냥하거나 주워 오세요!');
          return;
        }
        state.gems -= it.cost;
        it.run();
        Sfx.fanfare();
        saveStorage();
        updateHudAndBag();
        openShopModal();
      });
      row.appendChild(btn);
      list.appendChild(row);
    });

    var lockedRow = document.createElement('div');
    lockedRow.className = 'shop-row locked-row';
    lockedRow.innerHTML =
      '<span><strong>👑 킹콩의 왕관</strong></span>' +
      '<span class="shop-locked-tag">살 수 없다! (킹콩을 이겨 획득)</span>';
    list.appendChild(lockedRow);

    $('modal-shop').classList.remove('hidden');
  }

  function openReincarnateModal() {
    $('reincarnate-info').textContent =
      '지금 환생하면 모은 보물 점수(' + state.score + '점)와 장비를 지킨 채, 공격력 +3 보너스를 받고 새롭게 모험을 이어갈 수 있어요!';
    $('modal-reincarnate').classList.remove('hidden');
  }

  function openEndingModal() {
    $('ending-art').innerHTML = TreasureArt.getImageHtml('hero_crown', '보물 왕관을 쓴 주인공');
    $('ending-summary').textContent =
      '드레곤 보스를 물리치고 신화 무기와 갑옷을 얻었어요! 이제 어떤 이야기를 이어갈까요?';
    var box = $('ending-choices');
    box.classList.remove('hidden');
    $('ending-result-box').classList.add('hidden');
    box.innerHTML = '';

    var endings = [
      {
        btn: '🤝 다른 사냥꾼들을 도우며 보물 나누기',
        text: '주인공과 하양이는 다른 사냥꾼들을 모두 구해 주고 보물을 나누며 숲의 영웅이 되었어요! (해피 엔딩 ①)'
      },
      {
        btn: '🌊 하양이와 끝없는 미지의 세계로 모험 떠나기',
        text: '왕관을 쓴 주인공과 하양이는 더 큰 보물을 찾아 새로운 세계로 신나는 여행을 떠났어요! (모험 엔딩 ②)'
      }
    ];

    endings.forEach(function (ed) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn-primary small';
      b.textContent = ed.btn;
      b.addEventListener('click', function () {
        Sfx.fanfare();
        box.classList.add('hidden');
        $('ending-result-box').textContent = ed.text;
        $('ending-result-box').classList.remove('hidden');
      });
      box.appendChild(b);
    });

    $('modal-ending').classList.remove('hidden');
  }

  function openHintModal() {
    var msg = '';
    if ((state.keys.copper || 0) === 0 && state.hunts === 0) {
      msg = '🌲 [신비의 숲]에서 케르를 사냥하면 구리 열쇠와 보석을 얻을 수 있어요!';
    } else if (!state.secretSwordUnlocked) {
      msg = '🪨 [수수께끼 동굴]의 눈박이를 5번 이기면 소원과 함께 번개 무기 [비밀의 칼]을 얻어요! (현재 ' + state.eyeballWins + '/5승)';
    } else if (!state.hasDarkMagic) {
      msg = '🔥 [붉은 늑대 계곡]에서 흑마법사를 이기면 강력한 [🔮 흑마법 발사!] 기술을 배울 수 있어요!';
    } else if (!state.hasKingKongCrown || !state.hasDeathScythe) {
      msg = '🌋 [저승 봉인의 제단]에서 킹콩을 이겨 보석 50개와 [킹콩의 왕관]을 얻은 뒤, [죽음의 낫] 봉인을 풀어 보세요!';
    } else if (!state.bossDefeated) {
      msg = '🐉 [지도]에서 [드레곤 보물 신전]으로 가면 최종 보스 드레곤에게 도전할 수 있어요!';
    } else {
      msg = '👑 대단해요! 상자를 더 열어서 모든 등급의 보물을 모아 랭킹 1위에 도전해 보세요!';
    }
    $('hint-text').textContent = msg;
    $('modal-hint').classList.remove('hidden');
  }

  function openRankingModal() {
    $('ranking-summary').textContent =
      '현재 보물 점수: ' + state.score + '점 · 사냥: ' + state.hunts + '회 · 환생: ' + state.reincarnations + '회';
    var list = $('ranking-list');
    list.innerHTML = '';
    var sorted = state.leaderboard.slice().sort(function (a, b) { return b.score - a.score; });
    var medals = ['🥇', '🥈', '🥉'];
    sorted.forEach(function (r, idx) {
      var li = document.createElement('li');
      li.className = 'rank-row';
      li.innerHTML =
        '<span><strong>' + (medals[idx] || (idx + 1) + '위') + ' ' + escapeHtml(r.name) + '</strong></span>' +
        '<span>점수 ' + r.score + ' · 사냥 ' + r.hunts + (r.boss ? ' · 🐉클리어' : '') + '</span>';
      list.appendChild(li);
    });
    $('modal-ranking').classList.remove('hidden');
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function saveRanking() {
    var name = ($('rank-name-input').value || '').trim() || '강서린';
    var rec = { name: name, score: state.score, hunts: state.hunts, boss: state.bossDefeated };
    var idx = -1;
    for (var i = 0; i < state.leaderboard.length; i++) {
      if (state.leaderboard[i].name === name) { idx = i; break; }
    }
    if (idx >= 0) state.leaderboard[idx] = rec;
    else state.leaderboard.push(rec);
    saveStorage();
    openRankingModal();
  }

  function toggleSound() {
    Sfx.muted = !Sfx.muted;
    var ic = Sfx.muted ? '🔇' : '🔊';
    $('btn-sound').textContent = ic;
    $('btn-sound-start').textContent = ic;
  }

  // ==================== INIT ====================
  function init() {
    loadStorage();

    $('start-scene-art').innerHTML =
      TreasureArt.getImageHtml('hero', '모험가 주인공') +
      TreasureArt.getImageHtml('hayangi', '하양이', 'pet-sm') +
      TreasureArt.getImageHtml('ker', '케르') +
      TreasureArt.getImageHtml('chest', '보물 상자');

    $('sword-btn-icon').innerHTML = TreasureArt.getImageHtml('sword', '칼');

    $('btn-start').addEventListener('click', function () {
      Sfx.fanfare();
      $('screen-start').classList.add('hidden');
      $('screen-start').classList.remove('active');
      $('screen-game').classList.remove('hidden');
      $('screen-game').classList.add('active');
      $('game-hud').classList.remove('hidden');
      switchZone(state.zone);
      updateHudAndBag();
    });

    var pills = document.querySelectorAll('.zone-pill');
    for (var i = 0; i < pills.length; i++) {
      pills[i].addEventListener('click', function () {
        Sfx.pop();
        switchZone(this.getAttribute('data-zone'));
      });
    }

    $('world-stage').addEventListener('click', function (e) {
      var rect = this.getBoundingClientRect();
      moveHeroTo(((e.clientX - rect.left) / rect.width) * 100, ((e.clientY - rect.top) / rect.height) * 100);
    });

    document.addEventListener('keydown', function (e) {
      if ($('screen-game').classList.contains('hidden') || state.battle) return;
      var step = state.isRunning ? 8 : 4.5;
      if (e.key === 'ArrowLeft' || e.key === 'a') moveHeroTo(state.posX - step, state.posY);
      else if (e.key === 'ArrowRight' || e.key === 'd') moveHeroTo(state.posX + step, state.posY);
      else if (e.key === 'ArrowUp' || e.key === 'w') moveHeroTo(state.posX, state.posY - step);
      else if (e.key === 'ArrowDown' || e.key === 's') moveHeroTo(state.posX, state.posY + step);
    });

    $('btn-run').addEventListener('click', function () {
      Sfx.pop();
      state.isRunning = !state.isRunning;
      updateHudAndBag();
    });

    $('btn-hunt').addEventListener('click', function () {
      Sfx.pop();
      startBattle(ZONES[state.zone].monsterId);
    });

    $('btn-open-chest').addEventListener('click', openChestGacha);
    $('btn-close-chest').addEventListener('click', function () { $('modal-chest').classList.add('hidden'); });

    $('btn-open-map').addEventListener('click', openMapModal);
    $('btn-map-dock').addEventListener('click', openMapModal);
    $('btn-close-map').addEventListener('click', function () { $('modal-map').classList.add('hidden'); });

    $('btn-open-shop').addEventListener('click', openShopModal);
    $('btn-close-shop').addEventListener('click', function () { $('modal-shop').classList.add('hidden'); });

    $('btn-open-hint').addEventListener('click', openHintModal);
    $('btn-close-hint').addEventListener('click', function () { $('modal-hint').classList.add('hidden'); });

    $('btn-open-ranking').addEventListener('click', openRankingModal);
    $('btn-open-ranking-start').addEventListener('click', openRankingModal);
    $('btn-close-ranking').addEventListener('click', function () { $('modal-ranking').classList.add('hidden'); });
    $('btn-save-rank').addEventListener('click', saveRanking);
    $('btn-reset-data').addEventListener('click', function () { localStorage.removeItem(STORAGE_KEY); location.reload(); });

    $('btn-battle-attack').addEventListener('click', attackBattleMonster);
    $('battle-monster-btn').addEventListener('click', attackBattleMonster);
    $('btn-battle-darkmagic').addEventListener('click', function () {
      if (!state.battle || state.battle.dying || !state.hasDarkMagic || state.darkMagicCd) return;
      state.darkMagicCd = true;
      $('btn-battle-darkmagic').disabled = true;
      dealMonsterDamage(getAttackPower() * 2 + 8, '🔮 -', false);
      setTimeout(function () {
        state.darkMagicCd = false;
        if ($('btn-battle-darkmagic')) $('btn-battle-darkmagic').disabled = false;
      }, 3500);
    });
    $('btn-battle-lightning').addEventListener('click', function () {
      var eq = getEquippedWeapon();
      if (!state.battle || state.battle.dying || !eq || !eq.lightning || state.lightningCd) return;
      state.lightningCd = true;
      $('btn-battle-lightning').disabled = true;
      dealMonsterDamage(getAttackPower() * 2 + 12, '⚡ -', true);
      setTimeout(function () {
        state.lightningCd = false;
        if ($('btn-battle-lightning')) $('btn-battle-lightning').disabled = false;
      }, 3000);
    });
    $('btn-battle-heal').addEventListener('click', function () {
      if (state.consumables.potion > 0) useConsumable('potion');
      else useConsumable('kit');
    });

    $('btn-suho-story').addEventListener('click', function () {
      Sfx.pop();
      $('suho-speech').textContent = '전설에 따르면 드레곤 보스를 물리치면 신화 무기와 왕관을 얻을 수 있대! 하양이를 믿고 힘내!';
    });
    $('btn-suho-heal3').addEventListener('click', function () {
      if (state.gems < 3) { showToast('💎 보석이 3개 필요해요!'); return; }
      state.gems -= 3;
      state.hp = state.maxHp;
      Sfx.fanfare();
      $('suho-speech').textContent = '마법 치료 완료! 상처가 깨끗이 나았어!';
      updateHudAndBag();
      saveStorage();
    });
    $('btn-suho-kit6').addEventListener('click', function () {
      if (state.gems < 6) { showToast('💎 보석이 6개 필요해요!'); return; }
      state.gems -= 6;
      state.consumables.kit += 1;
      Sfx.fanfare();
      $('suho-speech').textContent = '자, 🧰 구급상자야! 위험할 때 가방에서 사용해!';
      updateHudAndBag();
      saveStorage();
    });
    $('btn-suho-potion9').addEventListener('click', function () {
      if (state.gems < 9) { showToast('💎 보석이 9개 필요해요!'); return; }
      state.gems -= 9;
      state.consumables.potion += 1;
      Sfx.fanfare();
      $('suho-speech').textContent = '🧪 특별한 치료 물약을 만들었어! 체력을 전부 채워 줄 거야!';
      updateHudAndBag();
      saveStorage();
    });
    $('btn-close-suho').addEventListener('click', function () { $('modal-suho').classList.add('hidden'); });
    $('btn-close-devil').addEventListener('click', function () { $('modal-devil').classList.add('hidden'); });

    $('btn-reincarnate').addEventListener('click', function () {
      state.reincarnations += 1;
      state.hp = state.maxHp;
      Sfx.fanfare();
      $('modal-reincarnate').classList.add('hidden');
      switchZone('forest');
      updateHudAndBag();
      saveStorage();
      showToast('✨ 환생 성공! 공격력이 영구적으로 +3 올라갔어요!');
    });
    $('btn-reset-fresh').addEventListener('click', function () { localStorage.removeItem(STORAGE_KEY); location.reload(); });

    $('btn-ending-ranking').addEventListener('click', function () {
      $('modal-ending').classList.add('hidden');
      openRankingModal();
    });
    $('btn-ending-continue').addEventListener('click', function () { $('modal-ending').classList.add('hidden'); });

    $('btn-sound').addEventListener('click', toggleSound);
    $('btn-sound-start').addEventListener('click', toggleSound);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
