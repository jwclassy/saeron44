(function () {
  'use strict';

  var STATE_KEY = 'dodge_things_state_v1';
  var RANKING_KEY = 'dodge_things_ranking_v1';

  var MAX_PLAYER_HP = 30;
  var HIT_DAMAGE = 10;
  var BOSS_MAX_HP = 45;
  var BOSS_HIT_DAMAGE = 5;
  var POINTS_PER_ACTION = 10;
  var POINTS_PER_LEVELUP = 50;
  var BOSS_CLEAR_LEVEL_BONUS = 5;
  var QUEST_LEVEL_BONUS = 1;
  var MAX_LEVEL = 80;

  var CHARACTERS = [
    { id: 'char_normal', name: '일반', desc: '기본이 제일 튼튼!' },
    { id: 'char_boy', name: '남자애', desc: '씩씩한 모험가!' },
    { id: 'char_girl', name: '여자', desc: '날렵한 회피 고수!' },
    { id: 'char_lab', name: '과학 실험옷', desc: '똑똑한 꼬마 과학자!' },
    { id: 'char_nemo', name: '네모맨', desc: '반짝반짝 노란 네모 영웅!' },
    { id: 'char_olive', name: '올리브영', desc: '화려한 스타일의 멋쟁이!' }
  ];

  var STAGES = [
    {
      id: 'plogging',
      num: 1,
      title: '플로깅 하기',
      reqLevel: 1,
      bossName: '쓰레기 범인',
      bossArt: null,
      mode: 'catch',
      iconArt: 'proj_can',
      tip: '🧹 [1단계 플로깅] 집게를 들고 날아오는 쓰레기(캔·종이·담배)를 받아 주우세요! (주울 때마다 보스 -5!)'
    },
    {
      id: 'game_dodge',
      num: 2,
      title: '게임 피하기',
      reqLevel: 5,
      bossName: '게임중독 친구',
      bossArt: null,
      mode: 'dodge',
      iconArt: 'proj_game',
      tip: '🎮 [2단계] 날아오는 게임기를 이리저리 움직여 모두 피하세요! (피할 때마다 보스 -5!)'
    },
    {
      id: 'cloud_dodge',
      num: 3,
      title: '구름 피하기',
      reqLevel: 10,
      bossName: '구름구름구름 친구',
      bossArt: 'boss_cloud',
      mode: 'dodge',
      iconArt: 'proj_cloud',
      tip: '☁️ [3단계] 구름구름구름 친구가 던지는 둥실둥실 구름을 피하세요! (피할 때마다 보스 -5!)'
    },
    {
      id: 'hug_boss',
      num: 4,
      title: '보스전!',
      reqLevel: 15,
      bossName: '안아줘요 친구',
      bossArt: 'boss_hug',
      mode: 'dodge',
      iconArt: 'boss_hug',
      tip: '🤗 [4단계 보스전] "안아주세요!" 돌진과 총알 공격을 재빠르게 피하세요!'
    },
    {
      id: 'final_boss',
      num: 5,
      title: '최종보스',
      reqLevel: 20,
      bossName: '최종보스',
      bossArt: 'boss_final',
      mode: 'dodge',
      iconArt: 'boss_final',
      tip: '👑 [5단계 최종보스] 레이저 총알과 빙글빙글 바나나를 피해 모두 깨세요!'
    }
  ];

  var QUEST_DEFS = [
    { id: 'q_plogging', title: '플로깅 쓰레기 5개 줍기', target: 5, stat: 'caughtTrash' },
    { id: 'q_dodge10', title: '물건 10개 피하기', target: 10, stat: 'dodgedItems' },
    { id: 'q_boss1', title: '보스 1마리 처치하기', target: 1, stat: 'bossesDefeated' },
    { id: 'q_boss3', title: '보스 3마리 처치하기', target: 3, stat: 'bossesDefeated' },
    { id: 'q_final', title: '최종보스 물리치기', target: 1, stat: 'finalClears' },
    { id: 'q_char', title: '캐릭터 바꿔서 장착하기', target: 1, stat: 'switchedChar' }
  ];

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function findStage(idx) {
    return STAGES[Math.max(0, Math.min(STAGES.length - 1, idx))];
  }

  function findCharacter(id) {
    for (var i = 0; i < CHARACTERS.length; i++) {
      if (CHARACTERS[i].id === id) return CHARACTERS[i];
    }
    return CHARACTERS[0];
  }

  // ==================== PERSISTENCE ====================
  var meta = {
    level: 1,
    totalScore: 0,
    scoreTowardLevel: 0,
    charId: 'char_normal',
    cleared: {},
    stats: {
      caughtTrash: 0,
      dodgedItems: 0,
      bossesDefeated: 0,
      finalClears: 0,
      switchedChar: 0
    },
    claimedQuests: {}
  };

  function loadMeta() {
    try {
      var raw = localStorage.getItem(STATE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        meta.level = Math.max(1, Math.min(MAX_LEVEL, Number(parsed.level) || 1));
        meta.totalScore = Number(parsed.totalScore) || 0;
        meta.scoreTowardLevel = Number(parsed.scoreTowardLevel) || 0;
        meta.charId = parsed.charId || 'char_normal';
        meta.cleared = parsed.cleared || {};
        if (parsed.stats) {
          meta.stats.caughtTrash = Number(parsed.stats.caughtTrash) || 0;
          meta.stats.dodgedItems = Number(parsed.stats.dodgedItems) || 0;
          meta.stats.bossesDefeated = Number(parsed.stats.bossesDefeated) || 0;
          meta.stats.finalClears = Number(parsed.stats.finalClears) || 0;
          meta.stats.switchedChar = Number(parsed.stats.switchedChar) || 0;
        }
        meta.claimedQuests = parsed.claimedQuests || {};
      }
    } catch (e) {}
  }

  function saveMeta() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(meta));
    } catch (e) {}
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
    osc.type = type || 'triangle';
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

  function sfxBossHit() {
    playTone(587, 0.08, 'triangle', 0.08);
    setTimeout(function () { playTone(880, 0.1, 'triangle', 0.07); }, 55);
  }

  function sfxPlayerHurt() {
    playTone(220, 0.16, 'sawtooth', 0.07, 110);
  }

  function sfxLevelUp() {
    [523.25, 659.25, 783.99, 1046.5].forEach(function (n, idx) {
      setTimeout(function () { playTone(n, 0.18, 'square', 0.05); }, idx * 80);
    });
  }

  function startBgm() {
    if (bgmTimer) return;
    var notes = [440, 523.25, 659.25, 587.33, 523.25, 659.25, 783.99, 659.25];
    bgmTimer = setInterval(function () {
      if (!soundEnabled || battle.active === false || battle.paused || battle.ended) return;
      playTone(notes[bgmStep % notes.length], 0.18, 'triangle', 0.02);
      bgmStep++;
    }, 380);
  }

  function syncSoundButtons() {
    var icon = soundEnabled ? '🔊' : '🔇';
    $('btn-sound-lobby').textContent = icon;
    $('btn-sound-battle').textContent = icon;
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    syncSoundButtons();
    if (soundEnabled) {
      ensureAudio();
      playTone(660, 0.1, 'sine', 0.06);
    }
  }

  // ==================== LEVEL & QUEST HELPERS ====================
  function gainLevel(amount, reasonText) {
    if (meta.level >= MAX_LEVEL) return;
    var before = meta.level;
    meta.level = Math.min(MAX_LEVEL, meta.level + amount);
    saveMeta();
    if (meta.level > before) {
      sfxLevelUp();
      showToast('🎉 레벨업!! Lv.' + meta.level + (reasonText ? ' (' + reasonText + ')' : ''));
    }
    syncLobbyHud();
    if (battle.active) updateBattleHud();
  }

  function awardActionPoints() {
    meta.totalScore += POINTS_PER_ACTION;
    meta.scoreTowardLevel += POINTS_PER_ACTION;
    battle.stageScore += POINTS_PER_ACTION;

    if (meta.scoreTowardLevel >= POINTS_PER_LEVELUP) {
      var lvs = Math.floor(meta.scoreTowardLevel / POINTS_PER_LEVELUP);
      meta.scoreTowardLevel = meta.scoreTowardLevel % POINTS_PER_LEVELUP;
      gainLevel(lvs, '50점 달성!');
    }
    saveMeta();
  }

  function countClaimableQuests() {
    var count = 0;
    QUEST_DEFS.forEach(function (q) {
      var val = meta.stats[q.stat] || 0;
      if (val >= q.target && !meta.claimedQuests[q.id]) count++;
    });
    return count;
  }

  // ==================== BATTLE STATE ====================
  var selectedStageIdx = 0;

  var battle = {
    active: false,
    paused: false,
    ended: false,
    stageIdx: 0,
    playerHp: MAX_PLAYER_HP,
    bossHp: BOSS_MAX_HP,
    stageScore: 0,
    invulnTimer: 0,
    bossHitFlash: 0,

    player: { x: 0.78, y: 0.54, speed: 0.56 },
    boss: { x: 0.14, y: 0.5, dir: 1, lungeTimer: 4.5, lunging: false, lungePhase: 0 },
    keys: { up: false, down: false, left: false, right: false },

    projectiles: [],
    popTexts: [],
    spawnTimer: 0.7
  };

  var toastTimeout = null;
  var lastTs = 0;

  function showToast(msg) {
    var el = $('game-toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function () {
      el.classList.add('hidden');
    }, 2000);
  }

  // ==================== LOBBY RENDERING ====================
  function syncLobbyHud() {
    $('lobby-char-preview').innerHTML = window.DodgeArt.getImageHtml(meta.charId, '내 캐릭터');
    $('lobby-level-badge').textContent = 'Lv.' + meta.level + ' / ' + MAX_LEVEL;
    $('lobby-score-badge').textContent = meta.totalScore.toLocaleString('ko-KR') + '점';
    $('quest-badge-count').textContent = countClaimableQuests();
  }

  function renderStageGrid() {
    var grid = $('stage-grid');
    grid.innerHTML = '';
    STAGES.forEach(function (st, idx) {
      var unlocked = meta.level >= st.reqLevel;
      var cleared = Boolean(meta.cleared[st.id]);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stage-card' +
        (idx === selectedStageIdx ? ' selected' : '') +
        (cleared ? ' cleared' : '') +
        (!unlocked ? ' locked' : '');

      var statusText = !unlocked
        ? ('🔒 Lv.' + st.reqLevel + ' 조건')
        : (cleared ? ('✅ Lv.' + st.reqLevel + ' 완료') : ('⚔️ Lv.' + st.reqLevel + ' 도전!'));

      btn.innerHTML =
        '<span class="stage-req">' + statusText + '</span>' +
        window.DodgeArt.getImageHtml(st.iconArt, st.bossName) +
        '<strong>' + st.num + '단계 · ' + st.title + '</strong>' +
        '<span class="stage-boss-name">' + st.bossName + '</span>';

      btn.addEventListener('click', function () {
        if (!unlocked) {
          showToast('🔒 Lv.' + st.reqLevel + '부터 도전할 수 있어요! (퀘스트나 앞 단계로 레벨업!)');
          return;
        }
        selectedStageIdx = idx;
        playTone(620, 0.08, 'triangle', 0.06);
        renderStageGrid();
      });

      grid.appendChild(btn);
    });
  }

  // ==================== MODALS ====================
  function renderCharModal() {
    var grid = $('char-grid');
    grid.innerHTML = '';
    CHARACTERS.forEach(function (c) {
      var equipped = meta.charId === c.id;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'char-card' + (equipped ? ' equipped' : '');
      btn.innerHTML =
        window.DodgeArt.getImageHtml(c.id, c.name) +
        '<strong>' + c.name + (equipped ? ' ✅' : '') + '</strong>' +
        '<span style="font-size:0.82rem;color:#475569;">' + c.desc + '</span>';
      btn.addEventListener('click', function () {
        if (meta.charId !== c.id) {
          meta.charId = c.id;
          meta.stats.switchedChar = 1;
          saveMeta();
        }
        playTone(740, 0.1, 'triangle', 0.07);
        renderCharModal();
        syncLobbyHud();
      });
      grid.appendChild(btn);
    });
  }

  function renderQuestsModal() {
    var list = $('quest-list');
    list.innerHTML = '';
    QUEST_DEFS.forEach(function (q) {
      var cur = Math.min(q.target, meta.stats[q.stat] || 0);
      var ready = cur >= q.target;
      var claimed = Boolean(meta.claimedQuests[q.id]);

      var row = document.createElement('div');
      row.className = 'quest-row';
      row.innerHTML =
        '<div>' +
          '<strong>' + q.title + '</strong>' +
          '<p>진행도: ' + cur + ' / ' + q.target + '</p>' +
        '</div>' +
        '<button type="button" class="sketch-btn btn-small">' +
          (claimed ? '✅ 완료됨' : (ready ? '🎁 보상 받기 (+1 Lv!)' : '진행 중')) +
        '</button>';

      var btn = row.querySelector('button');
      btn.disabled = claimed || !ready;
      btn.addEventListener('click', function () {
        if (!ready || claimed) return;
        meta.claimedQuests[q.id] = true;
        saveMeta();
        gainLevel(QUEST_LEVEL_BONUS, '퀘스트 완료!');
        renderQuestsModal();
        renderStageGrid();
      });
      list.appendChild(row);
    });
  }

  function renderRankingModal() {
    var list = loadRankings();
    var container = $('ranking-list');
    container.innerHTML = '';
    if (list.length === 0) {
      container.innerHTML = '<div class="rank-empty">아직 저장된 레벨 랭킹이 없어요! 내 레벨을 저장해 보세요 🏆</div>';
      return;
    }
    list.forEach(function (entry, idx) {
      var medal = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : (idx + 1) + '위'));
      var row = document.createElement('div');
      row.className = 'rank-row';
      row.innerHTML =
        '<div class="rank-left">' +
          '<strong>' + medal + '</strong>' +
          window.DodgeArt.getImageHtml(entry.charId || 'char_normal', entry.name) +
          '<div><strong>' + escapeHtml(entry.name) + '</strong> <small>(' + escapeHtml(entry.charName || '') + ')</small></div>' +
        '</div>' +
        '<div><strong>Lv.' + entry.level + '</strong> <small>(' + Number(entry.score || 0).toLocaleString('ko-KR') + '점)</small></div>';
      container.appendChild(row);
    });
  }

  function saveRankRecord(nameRaw) {
    var name = (nameRaw || '').trim() || '전총명';
    var ch = findCharacter(meta.charId);
    var list = loadRankings();
    list.push({
      name: name,
      level: meta.level,
      score: meta.totalScore,
      charId: meta.charId,
      charName: ch.name
    });
    list.sort(function (a, b) {
      if (b.level !== a.level) return b.level - a.level;
      return b.score - a.score;
    });
    saveRankings(list.slice(0, 12));
  }

  // ==================== BATTLE HUD & FLOW ====================
  function updateBattleHud() {
    var st = findStage(battle.stageIdx);
    $('hud-player-hp-fill').style.width = Math.max(0, Math.round((battle.playerHp / MAX_PLAYER_HP) * 100)) + '%';
    $('hud-player-hp-text').textContent = Math.max(0, battle.playerHp) + ' / ' + MAX_PLAYER_HP;
    $('hud-boss-name').textContent = '👾 ' + st.num + '단계 보스: ' + st.bossName;
    $('hud-boss-hp-fill').style.width = Math.max(0, Math.round((battle.bossHp / BOSS_MAX_HP) * 100)) + '%';
    $('hud-boss-hp-text').textContent = '보스 체력 ' + Math.max(0, battle.bossHp) + ' / ' + BOSS_MAX_HP;
    $('hud-level').textContent = 'Lv.' + meta.level + ' / ' + MAX_LEVEL;
    $('hud-score').textContent = '점수: ' + battle.stageScore;
  }

  function startStage(idx) {
    ensureAudio();
    var st = findStage(idx);
    if (meta.level < st.reqLevel) {
      showToast('🔒 Lv.' + st.reqLevel + '이 되어야 입장할 수 있어요!');
      return;
    }

    selectedStageIdx = idx;
    battle.active = true;
    battle.paused = false;
    battle.ended = false;
    battle.stageIdx = idx;
    battle.playerHp = MAX_PLAYER_HP;
    battle.bossHp = BOSS_MAX_HP;
    battle.stageScore = 0;
    battle.invulnTimer = 0;
    battle.bossHitFlash = 0;
    battle.player = { x: 0.78, y: 0.54, speed: 0.58 };
    battle.boss = { x: 0.13, y: 0.5, dir: 1, lungeTimer: 3.8, lunging: false, lungePhase: 0 };
    battle.projectiles = [];
    battle.popTexts = [];
    battle.spawnTimer = 0.65;

    $('screen-lobby').classList.add('hidden');
    $('screen-lobby').classList.remove('active');
    $('screen-battle').classList.remove('hidden');
    $('screen-battle').classList.add('active');
    $('modal-result').classList.add('hidden');

    $('battle-tip').textContent = st.tip;
    updateBattleHud();
    startBgm();
  }

  function backToLobby() {
    battle.active = false;
    battle.ended = true;
    $('modal-result').classList.add('hidden');
    $('screen-battle').classList.add('hidden');
    $('screen-battle').classList.remove('active');
    $('screen-lobby').classList.remove('hidden');
    $('screen-lobby').classList.add('active');
    syncLobbyHud();
    renderStageGrid();
  }

  function finishBattle(isWin) {
    if (battle.ended) return;
    battle.ended = true;
    battle.paused = true;

    var st = findStage(battle.stageIdx);
    var card = document.querySelector('.modal-result-card');
    card.classList.remove('grand-clear');

    if (isWin) {
      meta.cleared[st.id] = true;
      meta.stats.bossesDefeated++;
      if (st.id === 'final_boss') meta.stats.finalClears++;
      saveMeta();
      gainLevel(BOSS_CLEAR_LEVEL_BONUS, st.bossName + ' 처치!');

      if (st.id === 'final_boss') {
        card.classList.add('grand-clear');
        $('result-emoji').textContent = '👑🎉';
        $('result-title').textContent = '당신은 모든 것을 깨셨습니다!';
        $('result-desc').textContent = '최종보스까지 전부 물리쳤어요! "다시 시작"을 누르면 언제든 또 즐길 수 있어요!';
      } else {
        $('result-emoji').textContent = '🎉';
        $('result-title').textContent = st.bossName + ' 처치! 레벨업!!';
        $('result-desc').textContent = '보스를 물리쳐 레벨이 +5 올라 Lv.' + meta.level + '이 되었어요!';
      }
    } else {
      sfxPlayerHurt();
      $('result-emoji').textContent = '💥';
      $('result-title').textContent = '아쉬워요! 체력이 0이 되었어요';
      $('result-desc').textContent = '물건에 맞으면 체력이 10씩 깎여요. 다시 도전해서 보스 체력 45를 깎아봐요!';
    }

    $('result-score').textContent = battle.stageScore + '점 / 100점';
    $('result-level').textContent = 'Lv.' + meta.level + ' / ' + MAX_LEVEL;

    var nextIdx = battle.stageIdx + 1;
    var hasNext = isWin && nextIdx < STAGES.length && meta.level >= STAGES[nextIdx].reqLevel;
    $('btn-result-next').style.display = hasNext ? 'inline-flex' : 'none';
    $('btn-result-save-rank').disabled = false;
    $('btn-result-save-rank').textContent = '🏆 레벨 랭킹 저장';

    $('modal-result').classList.remove('hidden');
  }

  // ==================== PROJECTILES & COLLISION ====================
  function spawnProjectile(st) {
    var bx = battle.boss.x + 0.06;
    var by = battle.boss.y;
    var targetY = Math.max(0.14, Math.min(0.86, battle.player.y + (Math.random() - 0.5) * 0.42));

    if (st.id === 'plogging') {
      var trashKeys = ['proj_can', 'proj_paper', 'proj_cig'];
      var key = trashKeys[Math.floor(Math.random() * trashKeys.length)];
      battle.projectiles.push({
        kind: 'sprite',
        art: key,
        x: bx,
        y: by,
        vx: 0.34 + Math.random() * 0.14,
        vy: (targetY - by) * 0.45,
        radius: 0.048,
        wavy: false,
        rot: 0,
        spin: 2.2
      });
    } else if (st.id === 'game_dodge') {
      battle.projectiles.push({
        kind: 'sprite',
        art: 'proj_game',
        x: bx,
        y: Math.max(0.14, Math.min(0.86, Math.random() * 0.72 + 0.14)),
        vx: 0.43 + Math.random() * 0.16,
        vy: (Math.random() - 0.5) * 0.14,
        radius: 0.046,
        wavy: false,
        rot: 0,
        spin: 3.0
      });
    } else if (st.id === 'cloud_dodge') {
      battle.projectiles.push({
        kind: 'sprite',
        art: 'proj_cloud',
        x: bx,
        y: Math.max(0.16, Math.min(0.84, Math.random() * 0.68 + 0.16)),
        vx: 0.38 + Math.random() * 0.15,
        vy: 0,
        baseY: Math.max(0.16, Math.min(0.84, Math.random() * 0.68 + 0.16)),
        phase: Math.random() * Math.PI * 2,
        radius: 0.052,
        wavy: true,
        rot: 0,
        spin: 0
      });
    } else if (st.id === 'hug_boss') {
      var dy = battle.player.y - by;
      var len = Math.max(0.1, Math.sqrt(0.65 * 0.65 + dy * dy));
      battle.projectiles.push({
        kind: 'bullet',
        color: '#F43F5E',
        x: bx,
        y: by,
        vx: (0.56 / len) * 0.55,
        vy: (dy / len) * 0.55,
        radius: 0.025,
        wavy: false
      });
    } else if (st.id === 'final_boss') {
      var isBanana = Math.random() < 0.45;
      var fdy = (battle.player.y + (Math.random() - 0.5) * 0.25) - by;
      var flen = Math.max(0.1, Math.sqrt(0.65 * 0.65 + fdy * fdy));
      battle.projectiles.push({
        kind: isBanana ? 'banana' : 'bullet',
        color: '#FACC15',
        x: bx,
        y: by,
        vx: (0.62 / flen) * 0.58,
        vy: (fdy / flen) * 0.58,
        radius: isBanana ? 0.036 : 0.024,
        rot: 0,
        spin: 7.5
      });
    }
  }

  function damageBoss(reasonLabel) {
    battle.bossHp = Math.max(0, battle.bossHp - BOSS_HIT_DAMAGE);
    battle.bossHitFlash = 0.22;
    sfxBossHit();
    awardActionPoints();

    battle.popTexts.push({
      text: reasonLabel + ' 보스 -' + BOSS_HIT_DAMAGE + '!',
      x: battle.boss.x + 0.04,
      y: battle.boss.y - 0.08,
      color: '#7C3AED',
      life: 0.85,
      maxLife: 0.85
    });

    updateBattleHud();
    if (battle.bossHp <= 0) {
      finishBattle(true);
    }
  }

  function damagePlayer(msg) {
    if (battle.invulnTimer > 0) return;
    battle.playerHp = Math.max(0, battle.playerHp - HIT_DAMAGE);
    battle.invulnTimer = 0.85;
    sfxPlayerHurt();
    showToast(msg || '💥 맞았다! 체력 -10!');

    battle.popTexts.push({
      text: '체력 -' + HIT_DAMAGE + '!',
      x: battle.player.x,
      y: battle.player.y - 0.07,
      color: '#E11D48',
      life: 0.9,
      maxLife: 0.9
    });

    updateBattleHud();
    if (battle.playerHp <= 0) {
      finishBattle(false);
    }
  }

  function updateBattle(dt) {
    if (!battle.active || battle.paused || battle.ended) return;

    var st = findStage(battle.stageIdx);
    if (battle.invulnTimer > 0) battle.invulnTimer = Math.max(0, battle.invulnTimer - dt);
    if (battle.bossHitFlash > 0) battle.bossHitFlash = Math.max(0, battle.bossHitFlash - dt);

    // Move Player
    var mx = (battle.keys.right ? 1 : 0) - (battle.keys.left ? 1 : 0);
    var my = (battle.keys.down ? 1 : 0) - (battle.keys.up ? 1 : 0);
    if (mx !== 0 || my !== 0) {
      var len = Math.sqrt(mx * mx + my * my);
      battle.player.x = Math.max(0.24, Math.min(0.93, battle.player.x + (mx / len) * battle.player.speed * dt));
      battle.player.y = Math.max(0.11, Math.min(0.89, battle.player.y + (my / len) * battle.player.speed * dt));
    }

    // Move Boss (Stage 4 periodically lunges!)
    var b = battle.boss;
    if (st.id === 'hug_boss') {
      b.lungeTimer -= dt;
      if (b.lunging) {
        b.lungePhase += dt * 1.45;
        var p = Math.min(1, b.lungePhase);
        b.x = 0.13 + Math.sin(p * Math.PI) * 0.56;
        b.y += (battle.player.y - b.y) * dt * 2.4;
        if (Math.hypot(b.x - battle.player.x, b.y - battle.player.y) < 0.095) {
          damagePlayer('🤗 안아줘요 친구에게 붙잡혔어요! -10');
        }
        if (p >= 1) {
          b.lunging = false;
          b.x = 0.13;
          b.lungeTimer = 4.2;
          damageBoss('안아줘요 회피!');
        }
      } else {
        b.y += b.dir * 0.32 * dt;
        if (b.y > 0.82) { b.y = 0.82; b.dir = -1; }
        if (b.y < 0.18) { b.y = 0.18; b.dir = 1; }
        if (b.lungeTimer <= 0) {
          b.lunging = true;
          b.lungePhase = 0;
          showToast('🤗 안아줘요 친구가 돌진해 와요! 피하세요!');
        }
      }
    } else {
      b.y += b.dir * (st.id === 'final_boss' ? 0.36 : 0.25) * dt;
      if (b.y > 0.82) { b.y = 0.82; b.dir = -1; }
      if (b.y < 0.18) { b.y = 0.18; b.dir = 1; }
    }

    // Spawn projectiles
    battle.spawnTimer -= dt;
    if (battle.spawnTimer <= 0 && !b.lunging) {
      spawnProjectile(st);
      var interval = st.id === 'final_boss' ? 0.82 : (st.id === 'plogging' ? 1.1 : 1.0);
      battle.spawnTimer = interval;
    }

    // Update projectiles & check Catch / Dodge / Hit
    for (var i = battle.projectiles.length - 1; i >= 0; i--) {
      var pr = battle.projectiles[i];
      pr.x += pr.vx * dt;
      if (pr.wavy) {
        pr.phase += dt * 4.5;
        pr.y = Math.max(0.12, Math.min(0.88, pr.baseY + Math.sin(pr.phase) * 0.11));
      } else {
        pr.y += (pr.vy || 0) * dt;
      }
      if (pr.spin) pr.rot += pr.spin * dt;

      var d = Math.hypot(pr.x - battle.player.x, pr.y - battle.player.y);
      var hitDist = pr.radius + (st.mode === 'catch' ? 0.068 : 0.042);

      if (d < hitDist) {
        battle.projectiles.splice(i, 1);
        if (st.mode === 'catch') {
          meta.stats.caughtTrash++;
          saveMeta();
          damageBoss('집게로 줍기!');
        } else {
          damagePlayer('💥 날아온 물건에 맞았어요! 체력 -10');
        }
        continue;
      }

      // Passed off right side of arena
      if (pr.x > 1.05 || pr.y < -0.08 || pr.y > 1.08) {
        battle.projectiles.splice(i, 1);
        if (st.mode === 'catch') {
          damagePlayer('🗑️ 쓰레기를 놓쳤어요! 체력 -10');
        } else {
          meta.stats.dodgedItems++;
          saveMeta();
          damageBoss('피하기 성공!');
        }
      }
    }

    for (var j = battle.popTexts.length - 1; j >= 0; j--) {
      var pt = battle.popTexts[j];
      pt.life -= dt;
      pt.y -= 0.07 * dt;
      if (pt.life <= 0) battle.popTexts.splice(j, 1);
    }
  }

  // ==================== 2D CANVAS ARENA RENDERER ====================
  function drawSketchBoss(ctx, x, y, st, imgs, hitFlash) {
    ctx.save();
    if (hitFlash > 0) ctx.filter = 'brightness(1.4)';

    if (st.bossArt && imgs[st.bossArt] && imgs[st.bossArt].complete && imgs[st.bossArt].naturalWidth > 0) {
      var img = imgs[st.bossArt];
      var sz = 112;
      ctx.drawImage(img, x - sz * 0.5, y - sz * 0.5, sz, sz);
    } else {
      // Comic hand-drawn villain for Stages 1 & 2 matching 전총명's stick-figure style
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 4;
      ctx.fillStyle = st.id === 'plogging' ? '#E2E8F0' : '#DDD6FE';
      ctx.beginPath();
      ctx.arc(x, y - 28, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Mischievous eyes
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(x - 9, y - 34, 5, 5);
      ctx.fillRect(x + 4, y - 34, 5, 5);

      // Stick body & throwing arm
      ctx.beginPath();
      ctx.moveTo(x, y - 8);
      ctx.lineTo(x, y + 28);
      ctx.moveTo(x - 24, y + 2);
      ctx.lineTo(x + 28, y - 6);
      ctx.moveTo(x, y + 28);
      ctx.lineTo(x - 16, y + 52);
      ctx.moveTo(x, y + 28);
      ctx.lineTo(x + 16, y + 52);
      ctx.stroke();

      ctx.font = '24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(st.id === 'plogging' ? '🗑️' : '🎮', x + 28, y - 14);
    }

    if (st.id === 'hug_boss') {
      ctx.font = 'bold 14px Jua, sans-serif';
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.rect(x - 42, y - 78, 96, 26);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#BE185D';
      ctx.textAlign = 'center';
      ctx.fillText('안아 주세요!!', x + 6, y - 60);
    }

    ctx.restore();
  }

  function renderArena(nowSec) {
    var canvas = $('battle-canvas');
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

    var st = findStage(battle.stageIdx);
    var imgs = window.DodgeArt.getLoadedImages();

    // Background sketchbook sky & floor band
    var grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, st.id === 'final_boss' ? '#F3E8FF' : '#E0F2FE');
    grad.addColorStop(1, '#FFFDF5');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Notebook dots
    ctx.fillStyle = 'rgba(30, 41, 59, 0.1)';
    for (var gx = 20; gx < w; gx += 32) {
      for (var gy = 20; gy < h; gy += 32) {
        ctx.fillRect(gx, gy, 2.5, 2.5);
      }
    }

    // Center divider lane
    ctx.setLineDash([8, 8]);
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w * 0.22, 16);
    ctx.lineTo(w * 0.22, h - 16);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw Boss on Left
    drawSketchBoss(ctx, battle.boss.x * w, battle.boss.y * h, st, imgs, battle.bossHitFlash);

    // Draw Projectiles
    battle.projectiles.forEach(function (pr) {
      var px = pr.x * w;
      var py = pr.y * h;
      ctx.save();
      ctx.translate(px, py);
      if (pr.rot) ctx.rotate(pr.rot);

      if (pr.kind === 'sprite' && imgs[pr.art] && imgs[pr.art].complete && imgs[pr.art].naturalWidth > 0) {
        var sz = pr.art === 'proj_cloud' ? 78 : 58;
        ctx.drawImage(imgs[pr.art], -sz * 0.5, -sz * 0.5, sz, sz);
      } else if (pr.kind === 'banana') {
        ctx.font = '34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🍌', 0, 0);
      } else {
        ctx.fillStyle = pr.color || '#FACC15';
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    });

    // Draw Player Character
    var plx = battle.player.x * w;
    var ply = battle.player.y * h;
    ctx.save();
    if (battle.invulnTimer > 0 && Math.floor(nowSec * 16) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    }

    if (st.mode === 'catch') {
      // Catch ring around tongs
      ctx.strokeStyle = 'rgba(22, 163, 74, 0.45)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(plx - 24, ply, 32, 0, Math.PI * 2);
      ctx.stroke();
      ctx.font = '28px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🥢', plx - 38, ply + 8);
    }

    var pImg = imgs[meta.charId];
    if (pImg && pImg.complete && pImg.naturalWidth > 0) {
      ctx.drawImage(pImg, plx - 42, ply - 42, 84, 84);
    }
    ctx.restore();

    // Pop Texts
    battle.popTexts.forEach(function (pt) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.font = 'bold 20px Jua, sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 5;
      ctx.strokeText(pt.text, pt.x * w, pt.y * h);
      ctx.fillStyle = pt.color;
      ctx.fillText(pt.text, pt.x * w, pt.y * h);
      ctx.restore();
    });
  }

  function frame(ts) {
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    if (battle.active) {
      updateBattle(dt);
      renderArena(ts / 1000);
    }
    requestAnimationFrame(frame);
  }

  // ==================== INPUTS ====================
  function bindPadButton(id, key) {
    var btn = $(id);
    function down(e) {
      e.preventDefault();
      battle.keys[key] = true;
      btn.classList.add('active');
    }
    function up() {
      battle.keys[key] = false;
      btn.classList.remove('active');
    }
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointerleave', up);
    btn.addEventListener('pointercancel', up);
  }

  function initInputs() {
    $('btn-open-chars').addEventListener('click', function () {
      renderCharModal();
      $('modal-chars').classList.remove('hidden');
    });
    $('btn-chars-close').addEventListener('click', function () {
      $('modal-chars').classList.add('hidden');
    });

    $('btn-open-quests').addEventListener('click', function () {
      renderQuestsModal();
      $('modal-quests').classList.remove('hidden');
    });
    $('btn-quests-close').addEventListener('click', function () {
      $('modal-quests').classList.add('hidden');
    });

    $('btn-open-ranking').addEventListener('click', function () {
      renderRankingModal();
      $('modal-ranking').classList.remove('hidden');
    });
    $('btn-ranking-close').addEventListener('click', function () {
      $('modal-ranking').classList.add('hidden');
    });
    $('btn-quick-save-rank').addEventListener('click', function () {
      saveRankRecord($('input-rank-name').value);
      renderRankingModal();
      showToast('🏆 현재 레벨 Lv.' + meta.level + '이 랭킹에 저장되었어요!');
    });

    $('btn-open-hint').addEventListener('click', function () {
      $('modal-hint').classList.remove('hidden');
    });
    $('btn-battle-hint').addEventListener('click', function () {
      battle.paused = true;
      $('modal-hint').classList.remove('hidden');
    });
    $('btn-hint-close').addEventListener('click', function () {
      $('modal-hint').classList.add('hidden');
      if (battle.active && !battle.ended) battle.paused = false;
    });

    $('btn-sound-lobby').addEventListener('click', toggleSound);
    $('btn-sound-battle').addEventListener('click', toggleSound);

    $('btn-start-stage').addEventListener('click', function () {
      startStage(selectedStageIdx);
    });
    $('btn-battle-retry').addEventListener('click', function () {
      startStage(battle.stageIdx);
    });
    $('btn-battle-lobby').addEventListener('click', backToLobby);

    $('btn-result-save-rank').addEventListener('click', function () {
      saveRankRecord($('input-result-name').value);
      $('btn-result-save-rank').disabled = true;
      $('btn-result-save-rank').textContent = '✅ 저장됨!';
      showToast('🏆 레벨 랭킹에 저장되었어요!');
    });
    $('btn-result-next').addEventListener('click', function () {
      startStage(battle.stageIdx + 1);
    });
    $('btn-result-retry').addEventListener('click', function () {
      startStage(battle.stageIdx);
    });
    $('btn-result-lobby').addEventListener('click', backToLobby);

    bindPadButton('pad-up', 'up');
    bindPadButton('pad-down', 'down');
    bindPadButton('pad-left', 'left');
    bindPadButton('pad-right', 'right');

    // Canvas drag-to-move for easy touch & mouse control
    var canvas = $('battle-canvas');
    var pointerDown = false;
    function moveToPointer(e) {
      var rect = canvas.getBoundingClientRect();
      var nx = (e.clientX - rect.left) / rect.width;
      var ny = (e.clientY - rect.top) / rect.height;
      battle.player.x = Math.max(0.24, Math.min(0.93, nx));
      battle.player.y = Math.max(0.11, Math.min(0.89, ny));
    }

    canvas.addEventListener('pointerdown', function (e) {
      if (!battle.active || battle.paused || battle.ended) return;
      ensureAudio();
      pointerDown = true;
      moveToPointer(e);
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!pointerDown || !battle.active || battle.paused || battle.ended) return;
      moveToPointer(e);
    });
    window.addEventListener('pointerup', function () {
      pointerDown = false;
    });

    // Keyboard WASD / Arrow Keys
    window.addEventListener('keydown', function (e) {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); battle.keys.up = true; }
      if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); battle.keys.down = true; }
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); battle.keys.left = true; }
      if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); battle.keys.right = true; }
      if (e.code === 'Escape') {
        $('modal-chars').classList.add('hidden');
        $('modal-quests').classList.add('hidden');
        $('modal-ranking').classList.add('hidden');
        $('modal-hint').classList.add('hidden');
        if (battle.active && !battle.ended) battle.paused = false;
      }
    });

    window.addEventListener('keyup', function (e) {
      if (e.code === 'ArrowUp' || e.code === 'KeyW') battle.keys.up = false;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') battle.keys.down = false;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') battle.keys.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') battle.keys.right = false;
    });
  }

  function init() {
    loadMeta();
    syncLobbyHud();
    syncSoundButtons();
    renderStageGrid();
    initInputs();

    window.DodgeArt.preloadAll(function () {
      requestAnimationFrame(frame);
    });
  }

  init();
})();
