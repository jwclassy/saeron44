(function () {
  'use strict';

  var RANKING_KEY = 'lemon_cafe_ranking_v1';
  var GOAL_COINS = 10000;
  var TOTAL_SECONDS = 180;
  var MAX_HEARTS = 5;
  var NEAR_Z = 0.18;

  var MENUS = [
    {
      id: 'latte',
      name: '레몬 라떼',
      price: 1000,
      desc: '휘핑크림을 추가할 수 있다.',
      art: 'latte',
      whipArt: 'latte_whip',
      canWantWhip: true
    },
    {
      id: 'smoothie',
      name: '레몬 스무디',
      price: 1500,
      desc: '종이컵으로 스무디를 담았다.',
      art: 'smoothie',
      canWantWhip: false
    },
    {
      id: 'ade',
      name: '레몬 에이드',
      price: 2000,
      desc: '시원하고, 톡쏜다.',
      art: 'ade',
      canWantWhip: false
    },
    {
      id: 'cake',
      name: '레몬 케잌',
      price: 2500,
      desc: '라임소스가 뿌려져 있다.',
      art: 'cake',
      canWantWhip: false
    }
  ];

  var CUSTOMERS = [
    {
      id: 'pipi',
      name: '피피',
      trait: '여자 · 바보같은 손님',
      art: 'pipi',
      arriveLine: '어...? 여기가 상큼한 레몬 카페 맞나요? 물음표 백개!',
      happyLines: [
        '우와아!! 진짜 상큼해! 코인 두고 갈게요~!',
        '헤헤 맛있어서 춤이 저절로 나와요! 최고~!'
      ],
      wrongOrderLine: '어라? 내가 주문한 게 이게 아니었던 것 같은데... 으앙!',
      wrongWhipMissing: '힝! 내 레몬 라떼에 폭신한 휘핑크림을 안 넣어줬어요!',
      wrongWhipExtra: '에구, 휘핑크림은 빼달라고 했는데 크림이 잔뜩 있네!'
    },
    {
      id: 'chichi',
      name: '치치',
      trait: '여자 · 말썽꾸러기 손님',
      art: 'chichi',
      arriveLine: '히히~ 치치 등장! 오늘은 무슨 상큼한 거 먹을까~?',
      happyLines: [
        '키야~ 딱 내 스타일! 백 점 만점에 천 점 드립니다!',
        '맛있으니까 장난은 안 칠게요! 또 올게용~!'
      ],
      wrongOrderLine: '메롱~ 이거 내가 시킨 메뉴 아니거든! 삐졌어!',
      wrongWhipMissing: '야호! 라떼에 휘핑크림 넣으랬잖아~ 크림 어디 갔어!',
      wrongWhipExtra: '으악! 휘핑크림 빼달라구 했는데 왜 넣었어!'
    }
  ];

  var POS = {
    counter: { x: 0, z: 2.05 },
    fridge: { x: 3.15, z: 0.45 },
    whip: { x: -3.15, z: 0.45 }
  };

  function $(id) {
    return document.getElementById(id);
  }

  function findMenu(id) {
    for (var i = 0; i < MENUS.length; i++) {
      if (MENUS[i].id === id) return MENUS[i];
    }
    return MENUS[0];
  }

  function formatMoney(n) {
    return Number(n || 0).toLocaleString('ko-KR') + '원';
  }

  function formatTime(sec) {
    var s = Math.max(0, Math.floor(sec));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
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
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol || 0.08, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function sfxDoorChime() {
    playTone(784, 0.16, 'sine', 0.08);
    setTimeout(function () { playTone(1046.5, 0.28, 'sine', 0.08); }, 110);
  }

  function sfxOk() {
    playTone(587.3, 0.1, 'triangle', 0.09);
    setTimeout(function () { playTone(880, 0.14, 'triangle', 0.09); }, 70);
  }

  function sfxFridge() {
    playTone(440, 0.12, 'sine', 0.07, 660);
    setTimeout(function () { playTone(987.7, 0.12, 'sine', 0.06); }, 80);
  }

  function sfxWhip() {
    playTone(523, 0.14, 'sine', 0.07, 1046);
    setTimeout(function () { playTone(1318, 0.14, 'triangle', 0.06); }, 90);
  }

  function sfxCoin() {
    playTone(987.7, 0.09, 'sine', 0.09);
    setTimeout(function () { playTone(1318.5, 0.22, 'sine', 0.09); }, 80);
  }

  function sfxWrong() {
    playTone(300, 0.18, 'sawtooth', 0.06, 170);
    setTimeout(function () { playTone(210, 0.24, 'sawtooth', 0.05, 130); }, 140);
  }

  function sfxWin() {
    var notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach(function (n, idx) {
      setTimeout(function () { playTone(n, 0.22, 'triangle', 0.09); }, idx * 110);
    });
  }

  function startBgm() {
    if (bgmTimer) return;
    var melody = [523.25, 659.25, 587.33, 783.99, 659.25, 523.25, 587.33, 493.88];
    bgmTimer = setInterval(function () {
      if (!soundEnabled || state.screen !== 'game' || state.ended) return;
      var note = melody[bgmStep % melody.length];
      playTone(note, 0.22, 'sine', 0.022);
      bgmStep++;
    }, 460);
  }

  function syncSoundButtons() {
    var icon = soundEnabled ? '🔊' : '🔇';
    $('btn-sound-start').textContent = icon;
    $('btn-sound').textContent = icon;
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    syncSoundButtons();
    if (soundEnabled) {
      ensureAudio();
      playTone(660, 0.1, 'sine', 0.07);
    }
  }

  // ==================== GAME STATE ====================
  var state = {
    screen: 'start',
    coins: 0,
    hearts: MAX_HEARTS,
    timeLeft: TOTAL_SECONDS,
    servedCount: 0,
    ended: false,
    savedRank: false,

    cam: {
      x: 0,
      z: -5.0,
      y: 1.65,
      yaw: 0,
      bobPhase: 0,
      entering: false,
      enterProgress: 0
    },

    keys: {
      up: false,
      down: false,
      left: false,
      right: false
    },

    customer: null,
    orderTaken: false,
    order: null,
    customerMood: 'waiting', // waiting | ordered | happy | angry
    customerBubble: '',
    customerAnimTimer: 0,
    servedDisplay: null, // { menuId, whipped }

    heldItem: null, // { id, whipped }
    floatEffects: [], // { text, color, life, maxLife }
    clickZones: { fridge: null, whip: null, counter: null }
  };

  var toastTimeout = null;
  var lastFrameTime = 0;
  var secondAcc = 0;

  function showToast(msg) {
    var el = $('game-toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function () {
      el.classList.add('hidden');
    }, 2200);
  }

  function isAnyModalOpen() {
    return !$('modal-menu').classList.contains('hidden') ||
           !$('modal-fridge').classList.contains('hidden') ||
           !$('modal-result').classList.contains('hidden') ||
           !$('modal-ranking').classList.contains('hidden');
  }

  function isTimerPaused() {
    return state.ended ||
           state.cam.entering ||
           !$('modal-menu').classList.contains('hidden') ||
           !$('modal-result').classList.contains('hidden') ||
           !$('modal-ranking').classList.contains('hidden');
  }

  // ==================== CUSTOMERS & ORDERS ====================
  function spawnNextCustomer(preferAlternate) {
    var idx = 0;
    if (preferAlternate && state.customer) {
      idx = state.customer.id === 'pipi' ? 1 : 0;
    } else {
      idx = Math.random() < 0.55 ? 0 : 1;
    }
    var cust = CUSTOMERS[idx];
    state.customer = cust;
    state.orderTaken = false;
    state.order = null;
    state.customerMood = 'waiting';
    state.customerBubble = cust.arriveLine;
    state.servedDisplay = null;
    updateOrderHud();
    updateGuideBanner();
  }

  function generateOrderForCustomer() {
    var menu = MENUS[Math.floor(Math.random() * MENUS.length)];
    var wantWhip = false;
    if (menu.canWantWhip && Math.random() < 0.58) {
      wantWhip = true;
    }
    return {
      menuId: menu.id,
      name: menu.name,
      price: menu.price,
      wantWhip: wantWhip
    };
  }

  function takeOrder() {
    if (state.ended || state.cam.entering) return;
    if (state.customerMood === 'happy' || state.customerMood === 'angry') return;

    if (state.orderTaken && state.order) {
      showToast('이미 ' + state.customer.name + ' 손님의 주문을 받았어요!');
      return;
    }

    sfxOk();
    state.orderTaken = true;
    state.order = generateOrderForCustomer();
    state.customerMood = 'ordered';

    if (state.order.wantWhip) {
      state.customerBubble = state.order.name + ' 주세요! 휘핑크림 꼭 추가해 주세요!';
    } else {
      state.customerBubble = state.order.name + ' 하나 시원하게 주세요~!';
    }

    updateOrderHud();
    updateGuideBanner();
    showToast('📝 ' + state.customer.name + ': "' + state.order.name + (state.order.wantWhip ? ' + 휘핑크림' : '') + ' 주문!"');
  }

  function pickFromFridge(menuId) {
    var menu = findMenu(menuId);
    state.heldItem = { id: menu.id, whipped: false };
    sfxFridge();
    $('modal-fridge').classList.add('hidden');
    updateHeldItemView();
    updateGuideBanner();

    if (state.order && state.order.menuId === 'latte' && state.order.wantWhip && menu.id === 'latte') {
      showToast('🧊 레몬 라떼를 꺼냈어요! 왼쪽 휘핑크림 바에서 휘핑크림을 추가하세요!');
    } else {
      showToast('🧊 냉장고에서 ' + menu.name + '을(를) 꺼냈어요!');
    }
  }

  function addWhippedCream() {
    if (state.ended || state.cam.entering) return;
    if (!state.heldItem) {
      showToast('먼저 오른쪽 냉장고에서 음식을 꺼내와 주세요!');
      return;
    }
    if (state.heldItem.whipped) {
      showToast('이미 폭신한 휘핑크림이 듬뿍 올라가 있어요!');
      return;
    }
    state.heldItem.whipped = true;
    sfxWhip();
    updateHeldItemView();
    updateGuideBanner();

    if (state.heldItem.id === 'latte') {
      showToast('🍦 레몬 라떼 위에 휘핑크림을 예쁘게 올렸어요!');
    } else {
      showToast('🍦 ' + findMenu(state.heldItem.id).name + '에 휘핑크림을 추가했어요!');
    }
  }

  function serveItem() {
    if (state.ended || state.cam.entering) return;
    if (state.customerMood === 'happy' || state.customerMood === 'angry') return;

    if (!state.orderTaken || !state.order) {
      showToast('먼저 [OK!] 버튼을 눌러 손님의 주문을 받아주세요!');
      return;
    }

    if (!state.heldItem) {
      showToast('오른쪽 냉장고에서 음식을 먼저 꺼내와 주세요!');
      return;
    }

    var dCounter = distTo(state.cam, POS.counter);
    if (dCounter > 2.95) {
      showToast('앞쪽 카운터 손님 가까이로 다가가서 [완료]를 눌러주세요!');
      return;
    }

    var menu = findMenu(state.order.menuId);
    var rightMenu = (state.heldItem.id === state.order.menuId);
    var rightWhip = (Boolean(state.heldItem.whipped) === Boolean(state.order.wantWhip));

    state.servedDisplay = {
      menuId: state.heldItem.id,
      whipped: state.heldItem.whipped
    };
    state.heldItem = null;
    updateHeldItemView();

    if (rightMenu && rightWhip) {
      state.coins += state.order.price;
      state.servedCount++;
      state.customerMood = 'happy';
      state.customerAnimTimer = 1.25;
      var lines = state.customer.happyLines;
      state.customerBubble = lines[Math.floor(Math.random() * lines.length)];
      state.floatEffects.push({
        text: '+' + formatMoney(state.order.price) + ' 🪙',
        color: '#E65100',
        life: 1.3,
        maxLife: 1.3
      });
      sfxCoin();
      updateCoinsHud();
      updateGuideBanner();
      showToast('😋 ' + state.customer.name + ' 대만족! ' + formatMoney(state.order.price) + ' 획득!');
    } else {
      state.hearts = Math.max(0, state.hearts - 1);
      state.customerMood = 'angry';
      state.customerAnimTimer = 1.35;
      if (rightMenu && !rightWhip) {
        state.customerBubble = state.order.wantWhip
          ? state.customer.wrongWhipMissing
          : state.customer.wrongWhipExtra;
      } else {
        state.customerBubble = state.customer.wrongOrderLine;
      }
      state.floatEffects.push({
        text: '하트 -1 💔',
        color: '#C62828',
        life: 1.3,
        maxLife: 1.3
      });
      sfxWrong();
      updateHeartsHud();
      updateGuideBanner();
      showToast('💔 앗! 손님 입맛에 맞지 않아 하트 1개가 사라졌어요!');
    }
  }

  // ==================== HUD RENDERING ====================
  function updateCoinsHud() {
    $('hud-coins').textContent = formatMoney(state.coins);
    var pct = Math.min(100, Math.round((state.coins / GOAL_COINS) * 100));
    $('hud-coin-fill').style.width = pct + '%';
  }

  function updateHeartsHud() {
    var html = '';
    for (var i = 0; i < MAX_HEARTS; i++) {
      var full = i < state.hearts;
      html += '<span class="heart-icon ' + (full ? 'full' : 'lost') + '">' + (full ? '♥' : '♡') + '</span>';
    }
    $('hud-hearts').innerHTML = html;
  }

  function updateTimerHud() {
    $('hud-timer').textContent = formatTime(state.timeLeft);
    var pill = $('hud-timer').parentElement;
    if (state.timeLeft <= 30) {
      pill.classList.add('urgent');
    } else {
      pill.classList.remove('urgent');
    }
  }

  function updateOrderHud() {
    var pill = $('order-pill');
    if (!state.orderTaken || !state.order || !state.customer) {
      pill.classList.add('hidden');
      return;
    }
    pill.classList.remove('hidden');
    $('order-customer-img').src = window.LemonArt.getAssetPath(state.customer.art);
    $('order-text').textContent = state.customer.name + ' 주문: ' + state.order.name + ' (' + formatMoney(state.order.price) + ')';
    if (state.order.wantWhip) {
      $('order-whip-tag').classList.remove('hidden');
    } else {
      $('order-whip-tag').classList.add('hidden');
    }
  }

  function updateHeldItemView() {
    var box = $('held-item-view');
    if (!state.heldItem) {
      box.classList.add('hidden');
      return;
    }
    box.classList.remove('hidden');
    var menu = findMenu(state.heldItem.id);
    var artKey = (menu.id === 'latte' && state.heldItem.whipped && menu.whipArt)
      ? menu.whipArt
      : menu.art;
    $('held-item-img').src = window.LemonArt.getAssetPath(artKey);
    $('held-item-label').textContent = menu.name;
    if (state.heldItem.whipped) {
      $('held-whip-badge').classList.remove('hidden');
    } else {
      $('held-whip-badge').classList.add('hidden');
    }
  }

  function distTo(a, b) {
    var dx = a.x - b.x;
    var dz = a.z - b.z;
    return Math.sqrt(dx * dx + dz * dz);
  }

  function getProximityAction() {
    var dFridge = distTo(state.cam, POS.fridge);
    var dWhip = distTo(state.cam, POS.whip);
    var dCounter = distTo(state.cam, POS.counter);

    if (dFridge < 2.25) {
      return { zone: 'fridge', label: '🧊 냉장고 열기 (Space)', cls: 'highlight-fridge' };
    }
    if (dWhip < 2.25) {
      return { zone: 'whip', label: '🍦 휘핑크림 추가하기 (Space)', cls: 'highlight-whip' };
    }
    if (!state.orderTaken) {
      return { zone: 'ok', label: '💬 주문 받기 [OK!] (Space)', cls: '' };
    }
    if (state.heldItem && dCounter < 2.95) {
      return { zone: 'serve', label: '🍽️ 손님에게 내주기 [완료] (Space)', cls: '' };
    }
    return { zone: 'guide', label: '🚶 이동하여 냉장고 / 휘핑크림 바 이용하기', cls: '' };
  }

  function updateInteractButton() {
    var act = getProximityAction();
    var btn = $('btn-interact');
    btn.textContent = act.label;
    btn.className = 'interact-btn' + (act.cls ? ' ' + act.cls : '');
  }

  function updateGuideBanner() {
    var banner = $('guide-banner');
    if (state.cam.entering) {
      banner.textContent = '🍋 레몬 카페 안으로 걸어 들어가고 있어요!';
      return;
    }
    if (!state.customer) return;
    if (state.customerMood === 'happy') {
      banner.textContent = '🪙 ' + state.customer.name + ' 손님이 맛있게 먹고 코인을 줬어요!';
      return;
    }
    if (state.customerMood === 'angry') {
      banner.textContent = '💔 앗! 주문과 달라서 하트가 1개 사라졌어요!';
      return;
    }
    if (!state.orderTaken) {
      banner.textContent = '😊 손님 ' + state.customer.name + '가 왔어요! [OK!]를 눌러 주문을 받으세요!';
      return;
    }
    if (!state.heldItem) {
      banner.textContent = '👉 오른쪽 [냉장고]로 가서 "' + state.order.name + '"를 꺼내세요!';
      return;
    }
    if (state.order.wantWhip && !state.heldItem.whipped) {
      banner.textContent = '👈 왼쪽 [휘핑크림 바]에서 휘핑크림을 추가해 주세요!';
      return;
    }
    banner.textContent = '⬆️ 앞쪽 카운터 손님에게 다가가 [완료]를 누르세요!';
  }

  // ==================== BIG MENU & FRIDGE MODALS ====================
  function renderBigMenuModal() {
    var grid = $('menu-board-grid');
    grid.innerHTML = '';
    MENUS.forEach(function (menu) {
      var card = document.createElement('div');
      card.className = 'menu-board-item';
      card.innerHTML =
        window.LemonArt.getImageHtml(menu.art, menu.name) +
        '<div class="menu-board-info">' +
          '<h3>' + menu.name + '</h3>' +
          '<span class="menu-board-price">' + formatMoney(menu.price) + '</span>' +
          '<p class="menu-board-desc">' + menu.desc + '</p>' +
        '</div>';
      grid.appendChild(card);
    });
  }

  function renderFridgeModal() {
    var grid = $('fridge-grid');
    grid.innerHTML = '';
    MENUS.forEach(function (menu) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fridge-item-btn';
      btn.innerHTML =
        window.LemonArt.getImageHtml(menu.art, menu.name) +
        '<strong>' + menu.name + ' 꺼내기</strong>' +
        '<span>' + formatMoney(menu.price) + '</span>';
      btn.addEventListener('click', function () {
        pickFromFridge(menu.id);
      });
      grid.appendChild(btn);
    });
  }

  function openMenuModal() {
    if (state.screen !== 'game') return;
    $('modal-menu').classList.remove('hidden');
    playTone(698, 0.08, 'sine', 0.06);
  }

  function closeMenuModal() {
    $('modal-menu').classList.add('hidden');
    playTone(523, 0.08, 'sine', 0.05);
  }

  function openFridgeModal() {
    if (state.screen !== 'game' || state.ended || state.cam.entering) return;
    $('modal-fridge').classList.remove('hidden');
    sfxFridge();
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
    var list = loadRankings();
    var container = $('ranking-list');
    container.innerHTML = '';
    if (list.length === 0) {
      container.innerHTML = '<div class="rank-empty">아직 저장된 기록이 없어요! 10,000원 달성에 도전해 보세요 🍋</div>';
      return;
    }
    list.forEach(function (entry, idx) {
      var row = document.createElement('div');
      row.className = 'rank-row';
      var medal = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : (idx + 1) + '위'));
      var badge = entry.cleared ? '🎉 성공' : '🍋 도전';
      row.innerHTML =
        '<div><strong>' + medal + ' ' + escapeHtml(entry.name) + '</strong> <small>(' + badge + ' · ♥' + entry.hearts + ')</small></div>' +
        '<div><strong>' + formatMoney(entry.coins) + '</strong> <small>(' + formatTime(entry.elapsedSec) + ')</small></div>';
      container.appendChild(row);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function endGame(reason) {
    if (state.ended) return;
    state.ended = true;
    state.savedRank = false;
    $('modal-menu').classList.add('hidden');
    $('modal-fridge').classList.add('hidden');

    var elapsed = TOTAL_SECONDS - Math.ceil(state.timeLeft);
    var isWin = reason === 'win';
    if (isWin) {
      sfxWin();
      $('result-emoji').textContent = '🎉';
      $('result-title').textContent = '10,000원 달성! 레몬 카페 대성공!';
      $('result-desc').textContent = '피피와 치치에게 상큼한 메뉴를 멋지게 대접했어요!';
    } else if (reason === 'hearts') {
      sfxWrong();
      $('result-emoji').textContent = '💔';
      $('result-title').textContent = '하트가 모두 사라졌어요!';
      $('result-desc').textContent = '메뉴판과 휘핑크림 요청을 꼭 확인해서 다시 도전해 봐요!';
    } else {
      sfxWrong();
      $('result-emoji').textContent = '⏰';
      $('result-title').textContent = '영업 시간이 끝났어요!';
      $('result-desc').textContent = '조금만 더 빠르게 움직이면 10,000원을 모을 수 있어요!';
    }

    $('result-coins').textContent = formatMoney(state.coins);
    $('result-time').textContent = formatTime(elapsed);
    $('result-hearts').textContent = state.hearts + '개';
    $('result-served').textContent = state.servedCount + '명';
    $('btn-save-rank').disabled = false;
    $('btn-save-rank').textContent = '🏆 랭킹 저장';
    $('modal-result').classList.remove('hidden');
  }

  function saveCurrentRank() {
    if (state.savedRank) return;
    var name = ($('input-player-name').value || '').trim() || '레몬사장님';
    var elapsed = TOTAL_SECONDS - Math.ceil(state.timeLeft);
    var list = loadRankings();
    list.push({
      name: name,
      coins: state.coins,
      elapsedSec: elapsed,
      hearts: state.hearts,
      cleared: state.coins >= GOAL_COINS,
      date: new Date().toISOString().slice(0, 10)
    });
    list.sort(function (a, b) {
      if (a.cleared !== b.cleared) return a.cleared ? -1 : 1;
      if (b.coins !== a.coins) return b.coins - a.coins;
      return a.elapsedSec - b.elapsedSec;
    });
    saveRankings(list.slice(0, 10));
    state.savedRank = true;
    $('btn-save-rank').disabled = true;
    $('btn-save-rank').textContent = '✅ 저장 완료';
    showToast('🏆 랭킹에 기록되었어요!');
  }

  // ==================== 1ST-PERSON 3D PROJECTION & RENDERER ====================
  function toCamSpace(wx, wy, wz, cam, sinY, cosY, camY) {
    var dx = wx - cam.x;
    var dz = wz - cam.z;
    return {
      cx: dx * cosY - dz * sinY,
      cy: wy - camY,
      cz: dx * sinY + dz * cosY
    };
  }

  function clipPolygonNearZ(pts) {
    var out = [];
    for (var i = 0; i < pts.length; i++) {
      var cur = pts[i];
      var prev = pts[(i + pts.length - 1) % pts.length];
      var curIn = cur.cz >= NEAR_Z;
      var prevIn = prev.cz >= NEAR_Z;

      if (curIn !== prevIn) {
        var t = (NEAR_Z - prev.cz) / (cur.cz - prev.cz);
        out.push({
          cx: prev.cx + (cur.cx - prev.cx) * t,
          cy: prev.cy + (cur.cy - prev.cy) * t,
          cz: NEAR_Z
        });
      }
      if (curIn) {
        out.push(cur);
      }
    }
    return out;
  }

  function drawQuad3D(ctx, worldPts, fillStyle, strokeStyle, cam, sinY, cosY, camY, w, h, focal) {
    var camPts = [];
    for (var i = 0; i < worldPts.length; i++) {
      var p = worldPts[i];
      camPts.push(toCamSpace(p[0], p[1], p[2], cam, sinY, cosY, camY));
    }
    var clipped = clipPolygonNearZ(camPts);
    if (clipped.length < 3) return;

    ctx.beginPath();
    for (var j = 0; j < clipped.length; j++) {
      var cp = clipped[j];
      var sx = w * 0.5 + (cp.cx / cp.cz) * focal;
      var sy = h * 0.5 - (cp.cy / cp.cz) * focal;
      if (j === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    if (fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.fill();
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
  }

  function projectBillboard(wx, wy, wz, cam, sinY, cosY, camY, w, h, focal) {
    var p = toCamSpace(wx, wy, wz, cam, sinY, cosY, camY);
    if (p.cz < 0.28) return null;
    return {
      sx: w * 0.5 + (p.cx / p.cz) * focal,
      sy: h * 0.5 - (p.cy / p.cz) * focal,
      scale: focal / p.cz,
      depth: p.cz
    };
  }

  function drawSprite3D(ctx, img, wx, wy, wz, worldW, worldH, cam, sinY, cosY, camY, w, h, focal) {
    if (!img || !img.complete || img.naturalWidth === 0) return null;
    var pr = projectBillboard(wx, wy, wz, cam, sinY, cosY, camY, w, h, focal);
    if (!pr) return null;
    var pw = worldW * pr.scale;
    var ph = worldH * pr.scale;
    var rx = pr.sx - pw * 0.5;
    var ry = pr.sy - ph * 0.5;
    ctx.drawImage(img, rx, ry, pw, ph);
    return { x: rx, y: ry, w: pw, h: ph, sx: pr.sx, sy: pr.sy, scale: pr.scale };
  }

  function drawRoundedBoxScreen(ctx, x, y, w, h, r, fill, stroke, lineW) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lineW || 2.5; ctx.stroke(); }
  }

  function render3D(nowSec) {
    var canvas = $('fp-canvas');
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

    var cam = state.cam;
    var bobOffset = Math.sin(cam.bobPhase) * 0.032;
    var camY = cam.y + bobOffset;
    var sinY = Math.sin(cam.yaw);
    var cosY = Math.cos(cam.yaw);
    var focal = Math.min(w, h) * 0.78;
    var imgs = window.LemonArt.getLoadedImages();

    state.clickZones = { fridge: null, whip: null, counter: null };

    // 1. Sky / Ceiling & Background Fill
    var skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.55);
    skyGrad.addColorStop(0, '#FFF8D6');
    skyGrad.addColorStop(1, '#FFFDE7');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h * 0.55);

    var floorBase = ctx.createLinearGradient(0, h * 0.45, 0, h);
    floorBase.addColorStop(0, '#FFF3B0');
    floorBase.addColorStop(1, '#FDE68A');
    ctx.fillStyle = floorBase;
    ctx.fillRect(0, h * 0.45, w, h * 0.55);

    // 2. Floor Checkerboard Tiles (7x7 across room x: -3.5..3.5, z: -3.2..3.5)
    var cols = 7;
    var rows = 7;
    var minX = -3.5, maxX = 3.5;
    var minZ = -3.2, maxZ = 3.5;
    var stepX = (maxX - minX) / cols;
    var stepZ = (maxZ - minZ) / rows;
    for (var gx = 0; gx < cols; gx++) {
      for (var gz = 0; gz < rows; gz++) {
        var x0 = minX + gx * stepX;
        var x1 = x0 + stepX;
        var z0 = minZ + gz * stepZ;
        var z1 = z0 + stepZ;
        var isAlt = (gx + gz) % 2 === 0;
        drawQuad3D(
          ctx,
          [[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]],
          isAlt ? '#FFF9C4' : '#FFECB3',
          'rgba(121, 85, 72, 0.14)',
          cam, sinY, cosY, camY, w, h, focal
        );
      }
    }

    // Exterior porch mat if entering
    if (cam.z < -2.6) {
      drawQuad3D(
        ctx,
        [[-3.5, 0, -6.0], [3.5, 0, -6.0], [3.5, 0, -3.2], [-3.5, 0, -3.2]],
        '#FEF3C7',
        'rgba(121, 85, 72, 0.18)',
        cam, sinY, cosY, camY, w, h, focal
      );
    }

    // 3. Ceiling
    drawQuad3D(
      ctx,
      [[-3.5, 3.25, -3.2], [3.5, 3.25, -3.2], [3.5, 3.25, 3.5], [-3.5, 3.25, 3.5]],
      '#FFFDE7',
      'rgba(121, 85, 72, 0.12)',
      cam, sinY, cosY, camY, w, h, focal
    );

    // 4. Walls + Cream Wainscoting
    // North wall (z = 3.5)
    drawQuad3D(ctx, [[-3.5, 0, 3.5], [3.5, 0, 3.5], [3.5, 3.25, 3.5], [-3.5, 3.25, 3.5]], '#FFF59D', '#795548', cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[-3.5, 0, 3.49], [3.5, 0, 3.49], [3.5, 1.0, 3.49], [-3.5, 1.0, 3.49]], '#FFFDE7', 'rgba(121,85,72,0.35)', cam, sinY, cosY, camY, w, h, focal);

    // West wall (x = -3.5)
    drawQuad3D(ctx, [[-3.5, 0, -3.2], [-3.5, 0, 3.5], [-3.5, 3.25, 3.5], [-3.5, 3.25, -3.2]], '#FFF9C4', '#795548', cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[-3.49, 0, -3.2], [-3.49, 0, 3.5], [-3.49, 1.0, 3.5], [-3.49, 1.0, -3.2]], '#FFFDE7', 'rgba(121,85,72,0.35)', cam, sinY, cosY, camY, w, h, focal);

    // East wall (x = 3.5)
    drawQuad3D(ctx, [[3.5, 0, 3.5], [3.5, 0, -3.2], [3.5, 3.25, -3.2], [3.5, 3.25, 3.5]], '#FFF9C4', '#795548', cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[3.49, 0, 3.5], [3.49, 0, -3.2], [3.49, 1.0, -3.2], [3.49, 1.0, 3.5]], '#FFFDE7', 'rgba(121,85,72,0.35)', cam, sinY, cosY, camY, w, h, focal);

    // South wall frames around door (z = -3.2)
    drawQuad3D(ctx, [[-3.5, 0, -3.2], [-1.15, 0, -3.2], [-1.15, 3.25, -3.2], [-3.5, 3.25, -3.2]], '#FFF59D', '#795548', cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[1.15, 0, -3.2], [3.5, 0, -3.2], [3.5, 3.25, -3.2], [1.15, 3.25, -3.2]], '#FFF59D', '#795548', cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[-1.15, 2.35, -3.2], [1.15, 2.35, -3.2], [1.15, 3.25, -3.2], [-1.15, 3.25, -3.2]], '#FFF59D', '#795548', cam, sinY, cosY, camY, w, h, focal);

    // Sunny Window on North-left & North-right
    drawQuad3D(ctx, [[-2.95, 1.45, 3.48], [-1.75, 1.45, 3.48], [-1.75, 2.45, 3.48], [-2.95, 2.45, 3.48]], '#E0F7FA', '#5D4037', cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[1.75, 1.45, 3.48], [2.95, 1.45, 3.48], [2.95, 2.45, 3.48], [1.75, 2.45, 3.48]], '#E0F7FA', '#5D4037', cam, sinY, cosY, camY, w, h, focal);

    // Pastel Bunting Flags along North Wall
    var flagColors = ['#FF8A80', '#FFD180', '#FFFF8D', '#CCFF90', '#80D8FF', '#FF80AB'];
    for (var fi = 0; fi < 10; fi++) {
      var fx0 = -3.0 + fi * 0.6;
      var fx1 = fx0 + 0.52;
      drawQuad3D(
        ctx,
        [[fx0, 2.98, 3.46], [fx1, 2.98, 3.46], [(fx0 + fx1) * 0.5, 2.72, 3.46]],
        flagColors[fi % flagColors.length],
        '#5D4037',
        cam, sinY, cosY, camY, w, h, focal
      );
    }

    // Swinging Front Glass Doors at South (z = -3.2)
    var doorAngle = cam.entering ? Math.sin(Math.min(1, cam.enterProgress) * Math.PI) * 1.15 : 0.04;
    var dlx = -1.15 + Math.cos(doorAngle) * 1.13;
    var dlz = -3.2 + Math.sin(doorAngle) * 1.13;
    var drx = 1.15 - Math.cos(doorAngle) * 1.13;
    var drz = -3.2 + Math.sin(doorAngle) * 1.13;
    drawQuad3D(ctx, [[-1.15, 0.02, -3.2], [dlx, 0.02, dlz], [dlx, 2.34, dlz], [-1.15, 2.34, -3.2]], 'rgba(224, 247, 250, 0.58)', '#4E342E', cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[1.15, 0.02, -3.2], [drx, 0.02, drz], [drx, 2.34, drz], [1.15, 2.34, -3.2]], 'rgba(224, 247, 250, 0.58)', '#4E342E', cam, sinY, cosY, camY, w, h, focal);

    // Overhead café sign during door entry
    if (cam.z < -2.2) {
      drawSprite3D(ctx, imgs.sign_title, 0, 2.82, -3.14, 1.95, 0.85, cam, sinY, cosY, camY, w, h, focal);
    }

    // Back-wall Hand-drawn Cafe Sign & Logo (z = 3.44)
    drawSprite3D(ctx, imgs.sign_title, 0, 2.45, 3.44, 1.85, 0.82, cam, sinY, cosY, camY, w, h, focal);
    drawSprite3D(ctx, imgs.logo_lemon, -1.32, 2.42, 3.44, 0.65, 0.65, cam, sinY, cosY, camY, w, h, focal);
    drawSprite3D(ctx, imgs.logo_lemon, 1.32, 2.42, 3.44, 0.65, 0.65, cam, sinY, cosY, camY, w, h, focal);

    // 5. Painter's Sorted Interior Props: Fridge (East), Whip Station (West), Counter+Customer (North)
    var drawItems = [
      { name: 'fridge', dist: distTo(cam, POS.fridge) },
      { name: 'whip', dist: distTo(cam, POS.whip) },
      { name: 'counter', dist: distTo(cam, POS.counter) }
    ];
    drawItems.sort(function (a, b) { return b.dist - a.dist; });

    drawItems.forEach(function (item) {
      if (item.name === 'fridge') {
        renderFridgeProp(ctx, cam, sinY, cosY, camY, w, h, focal, imgs, item.dist < 2.25);
      } else if (item.name === 'whip') {
        renderWhipProp(ctx, cam, sinY, cosY, camY, w, h, focal, item.dist < 2.25);
      } else {
        renderCounterAndCustomer(ctx, cam, sinY, cosY, camY, w, h, focal, imgs, nowSec);
      }
    });
  }

  function renderFridgeProp(ctx, cam, sinY, cosY, camY, w, h, focal, imgs, isNear) {
    var x0 = 2.88, x1 = 3.48, z0 = -0.35, z1 = 1.25;
    var bodyFill = isNear ? '#CCFBF1' : '#E0F7FA';
    var trim = isNear ? '#00838F' : '#4E342E';

    // Cabinet faces (front facing -x, sides facing -z and +z, top)
    drawQuad3D(ctx, [[x0, 0, z0], [x0, 0, z1], [x0, 2.38, z1], [x0, 2.38, z0]], bodyFill, trim, cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[x0, 0, z0], [x1, 0, z0], [x1, 2.38, z0], [x0, 2.38, z0]], '#B2EBF2', trim, cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[x0, 0, z1], [x1, 0, z1], [x1, 2.38, z1], [x0, 2.38, z1]], '#B2EBF2', trim, cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[x0, 2.38, z0], [x1, 2.38, z0], [x1, 2.38, z1], [x0, 2.38, z1]], '#FFFDE7', trim, cam, sinY, cosY, camY, w, h, focal);

    // Glass window interior
    drawQuad3D(ctx, [[x0 - 0.01, 0.45, z0 + 0.14], [x0 - 0.01, 0.45, z1 - 0.14], [x0 - 0.01, 2.1, z1 - 0.14], [x0 - 0.01, 2.1, z0 + 0.14]], '#FFFFFF', '#0097A7', cam, sinY, cosY, camY, w, h, focal);

    // Preview shelves of hand-drawn food inside the glass
    drawSprite3D(ctx, imgs.latte, x0 - 0.05, 1.65, 0.15, 0.34, 0.4, cam, sinY, cosY, camY, w, h, focal);
    drawSprite3D(ctx, imgs.ade, x0 - 0.05, 1.65, 0.72, 0.34, 0.4, cam, sinY, cosY, camY, w, h, focal);
    drawSprite3D(ctx, imgs.smoothie, x0 - 0.05, 0.95, 0.15, 0.34, 0.4, cam, sinY, cosY, camY, w, h, focal);
    drawSprite3D(ctx, imgs.cake, x0 - 0.05, 0.95, 0.72, 0.4, 0.32, cam, sinY, cosY, camY, w, h, focal);

    var lbl = projectBillboard(x0 - 0.08, 2.6, 0.45, cam, sinY, cosY, camY, w, h, focal);
    if (lbl) {
      var bw = Math.max(105, lbl.scale * 0.65);
      var bh = 32;
      drawRoundedBoxScreen(ctx, lbl.sx - bw * 0.5, lbl.sy - bh * 0.5, bw, bh, 14, isNear ? '#80DEEA' : '#E0F7FA', '#4E342E', 2.5);
      ctx.fillStyle = '#004D40';
      ctx.font = 'bold 15px Jua, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(isNear ? '🧊 냉장고 열기!' : '🧊 냉장고', lbl.sx, lbl.sy);
    }

    var centerPr = projectBillboard(x0, 1.2, 0.45, cam, sinY, cosY, camY, w, h, focal);
    if (centerPr) {
      state.clickZones.fridge = {
        x: centerPr.sx - centerPr.scale * 0.85,
        y: centerPr.sy - centerPr.scale * 1.15,
        w: centerPr.scale * 1.7,
        h: centerPr.scale * 2.2
      };
    }
  }

  function renderWhipProp(ctx, cam, sinY, cosY, camY, w, h, focal, isNear) {
    var x0 = -3.48, x1 = -2.85, z0 = -0.25, z1 = 1.15;
    var topFill = isNear ? '#FCE4EC' : '#FFF1F6';
    var trim = isNear ? '#C2185B' : '#4E342E';

    // Counter table (facing +x)
    drawQuad3D(ctx, [[x1, 0, z0], [x1, 0, z1], [x1, 1.05, z1], [x1, 1.05, z0]], '#F8BBD0', trim, cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[x0, 0, z0], [x1, 0, z0], [x1, 1.05, z0], [x0, 1.05, z0]], '#F48FB1', trim, cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[x0, 0, z1], [x1, 0, z1], [x1, 1.05, z1], [x0, 1.05, z1]], '#F48FB1', trim, cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[x0, 1.05, z0], [x1, 1.05, z0], [x1, 1.05, z1], [x0, 1.05, z1]], topFill, trim, cam, sinY, cosY, camY, w, h, focal);

    // Cream Dispenser Machine box on table
    drawQuad3D(ctx, [[-2.95, 1.05, 0.25], [-2.95, 1.05, 0.65], [-2.95, 1.65, 0.65], [-2.95, 1.65, 0.25]], '#FFFFFF', '#C2185B', cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[-3.3, 1.65, 0.25], [-2.95, 1.65, 0.25], [-2.95, 1.65, 0.65], [-3.3, 1.65, 0.65]], '#FCE4EC', '#C2185B', cam, sinY, cosY, camY, w, h, focal);

    var lbl = projectBillboard(x1 + 0.05, 2.08, 0.45, cam, sinY, cosY, camY, w, h, focal);
    if (lbl) {
      var bw = Math.max(122, lbl.scale * 0.78);
      var bh = 32;
      drawRoundedBoxScreen(ctx, lbl.sx - bw * 0.5, lbl.sy - bh * 0.5, bw, bh, 14, isNear ? '#F8BBD0' : '#FCE4EC', '#4E342E', 2.5);
      ctx.fillStyle = '#880E4F';
      ctx.font = 'bold 15px Jua, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(isNear ? '🍦 휘핑크림 넣기!' : '🍦 휘핑크림 바', lbl.sx, lbl.sy);
    }

    var centerPr = projectBillboard(x1, 1.25, 0.45, cam, sinY, cosY, camY, w, h, focal);
    if (centerPr) {
      state.clickZones.whip = {
        x: centerPr.sx - centerPr.scale * 0.85,
        y: centerPr.sy - centerPr.scale * 0.9,
        w: centerPr.scale * 1.7,
        h: centerPr.scale * 1.8
      };
    }
  }

  function renderCounterAndCustomer(ctx, cam, sinY, cosY, camY, w, h, focal, imgs, nowSec) {
    // Customer stands behind counter at z = 2.85 (drawn BEFORE counter so counter hides lower edge cleanly)
    if (state.customer) {
      var custImg = imgs[state.customer.art];
      var bounceY = Math.sin(nowSec * 4.2) * 0.04;
      if (state.customerMood === 'happy') {
        bounceY = Math.abs(Math.sin(nowSec * 12)) * 0.14;
      } else if (state.customerMood === 'angry') {
        bounceY = 0;
      }
      var shakeX = state.customerMood === 'angry' ? Math.sin(nowSec * 36) * 0.06 : 0;

      var custBox = drawSprite3D(ctx, custImg, shakeX, 1.58 + bounceY, 2.85, 1.28, 1.28, cam, sinY, cosY, camY, w, h, focal);
      if (custBox) {
        state.clickZones.counter = {
          x: custBox.x - 20,
          y: custBox.y - 40,
          w: custBox.w + 40,
          h: custBox.h + 80
        };

        // Speech bubble above customer
        if (state.customerBubble) {
          ctx.font = 'bold 14px "Noto Sans KR", sans-serif';
          var textW = Math.min(340, ctx.measureText(state.customerBubble).width + 28);
          var bx = custBox.sx - textW * 0.5;
          var by = Math.max(76, custBox.y - 46);
          bx = Math.max(180, Math.min(w - textW - 190, bx));
          drawRoundedBoxScreen(ctx, bx, by, textW, 38, 14, 'rgba(255, 255, 255, 0.96)', '#4E342E', 2.5);
          ctx.fillStyle = '#4E342E';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(state.customerBubble, bx + textW * 0.5, by + 19, textW - 16);
        }
      }
    }

    // North Counter Box (x: -2.4..2.4, y: 0..1.05, z: 1.95..2.55)
    drawQuad3D(ctx, [[-2.4, 0, 1.95], [2.4, 0, 1.95], [2.4, 1.05, 1.95], [-2.4, 1.05, 1.95]], '#FFE082', '#4E342E', cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[-2.4, 1.05, 1.95], [2.4, 1.05, 1.95], [2.4, 1.05, 2.55], [-2.4, 1.05, 2.55]], '#FFFDE7', '#4E342E', cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[-2.4, 0, 2.55], [-2.4, 0, 1.95], [-2.4, 1.05, 1.95], [-2.4, 1.05, 2.55]], '#FFD54F', '#4E342E', cam, sinY, cosY, camY, w, h, focal);
    drawQuad3D(ctx, [[2.4, 0, 1.95], [2.4, 0, 2.55], [2.4, 1.05, 2.55], [2.4, 1.05, 1.95]], '#FFD54F', '#4E342E', cam, sinY, cosY, camY, w, h, focal);

    // Cute mini order bell / stand on counter
    drawQuad3D(ctx, [[-1.55, 1.05, 2.15], [-1.05, 1.05, 2.15], [-1.05, 1.32, 2.25], [-1.55, 1.32, 2.25]], '#FFF59D', '#4E342E', cam, sinY, cosY, camY, w, h, focal);

    // Served dish sitting on counter during reaction animation
    if (state.servedDisplay) {
      var m = findMenu(state.servedDisplay.menuId);
      var k = (m.id === 'latte' && state.servedDisplay.whipped && m.whipArt) ? m.whipArt : m.art;
      drawSprite3D(ctx, imgs[k], 0, 1.3, 2.2, 0.56, 0.56, cam, sinY, cosY, camY, w, h, focal);
    }

    // Floating coin / heart particle above counter
    for (var i = state.floatEffects.length - 1; i >= 0; i--) {
      var fx = state.floatEffects[i];
      var t = 1 - fx.life / fx.maxLife;
      var pr = projectBillboard(0, 1.95 + t * 0.85, 2.55, cam, sinY, cosY, camY, w, h, focal);
      if (pr) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, fx.life / fx.maxLife);
        ctx.font = 'bold 26px Jua, sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 5;
        ctx.strokeText(fx.text, pr.sx, pr.sy);
        ctx.fillStyle = fx.color;
        ctx.fillText(fx.text, pr.sx, pr.sy);
        ctx.restore();
      }
    }
  }

  // ==================== MINIMAP RENDERER ====================
  function renderMinimap() {
    var canvas = $('minimap-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var mw = canvas.width;
    var mh = canvas.height;

    ctx.clearRect(0, 0, mw, mh);
    ctx.fillStyle = '#FFFDE7';
    ctx.fillRect(0, 0, mw, mh);

    function mapX(wx) {
      return ((wx + 3.5) / 7.0) * (mw - 12) + 6;
    }
    function mapY(wz) {
      return (1 - (wz + 3.2) / 6.7) * (mh - 12) + 6;
    }

    // Counter (top)
    ctx.fillStyle = '#FFD54F';
    ctx.strokeStyle = '#4E342E';
    ctx.lineWidth = 1.5;
    ctx.fillRect(mapX(-2.4), mapY(2.55), mapX(2.4) - mapX(-2.4), mapY(1.95) - mapY(2.55));
    ctx.strokeRect(mapX(-2.4), mapY(2.55), mapX(2.4) - mapX(-2.4), mapY(1.95) - mapY(2.55));

    // Customer dot
    ctx.fillStyle = '#FF5C8D';
    ctx.beginPath();
    ctx.arc(mapX(0), mapY(2.85), 5, 0, Math.PI * 2);
    ctx.fill();

    // Fridge (right)
    ctx.fillStyle = '#80DEEA';
    ctx.fillRect(mapX(2.75), mapY(1.25), 11, mapY(-0.35) - mapY(1.25));
    ctx.strokeRect(mapX(2.75), mapY(1.25), 11, mapY(-0.35) - mapY(1.25));

    // Whipped cream (left)
    ctx.fillStyle = '#F8BBD0';
    ctx.fillRect(mapX(-3.45), mapY(1.15), 11, mapY(-0.25) - mapY(1.15));
    ctx.strokeRect(mapX(-3.45), mapY(1.15), 11, mapY(-0.25) - mapY(1.15));

    // Player cone & dot
    var px = mapX(state.cam.x);
    var py = Math.max(10, Math.min(mh - 8, mapY(state.cam.z)));
    var dirX = Math.sin(state.cam.yaw);
    var dirY = -Math.cos(state.cam.yaw);

    ctx.fillStyle = 'rgba(245, 127, 23, 0.28)';
    ctx.beginPath();
    ctx.moveTo(px, py);
    var a0 = Math.atan2(dirY, dirX);
    ctx.arc(px, py, 16, a0 - 0.45, a0 + 0.45);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#E65100';
    ctx.beginPath();
    ctx.arc(px, py, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // ==================== MAIN GAME LOOP ====================
  function updateGame(dt) {
    var cam = state.cam;

    // 1st-person cafe entry animation when clicking Start
    if (cam.entering) {
      cam.enterProgress += dt * 0.92;
      var t = Math.min(1, cam.enterProgress);
      var eased = 1 - Math.pow(1 - t, 3);
      cam.z = -5.0 + (-1.25 - -5.0) * eased;
      cam.x = 0;
      cam.yaw = 0;
      cam.bobPhase += dt * 11;
      if (t >= 1) {
        cam.entering = false;
        cam.z = -1.25;
        updateGuideBanner();
      }
      return;
    }

    if (state.ended) return;

    // Customer eating/reaction countdown
    if (state.customerMood === 'happy' || state.customerMood === 'angry') {
      state.customerAnimTimer -= dt;
      if (state.customerAnimTimer <= 0) {
        if (state.coins >= GOAL_COINS) {
          endGame('win');
          return;
        }
        if (state.hearts <= 0) {
          endGame('hearts');
          return;
        }
        spawnNextCustomer(true);
      }
    }

    // Float effects
    for (var i = state.floatEffects.length - 1; i >= 0; i--) {
      state.floatEffects[i].life -= dt;
      if (state.floatEffects[i].life <= 0) {
        state.floatEffects.splice(i, 1);
      }
    }

    // Pause movement & timer while big modal is open
    if (isTimerPaused()) return;

    // Countdown Timer
    state.timeLeft -= dt;
    secondAcc += dt;
    if (secondAcc >= 0.25) {
      secondAcc = 0;
      updateTimerHud();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      updateTimerHud();
      endGame(state.coins >= GOAL_COINS ? 'win' : 'time');
      return;
    }

    // Movement & Turning (when fridge modal closed)
    if ($('modal-fridge').classList.contains('hidden')) {
      var turnSpeed = 2.15;
      var moveSpeed = 2.65;
      if (state.keys.left) cam.yaw -= turnSpeed * dt;
      if (state.keys.right) cam.yaw += turnSpeed * dt;

      var moveDir = (state.keys.up ? 1 : 0) - (state.keys.down ? 1 : 0);
      if (moveDir !== 0) {
        var nx = cam.x + Math.sin(cam.yaw) * moveSpeed * moveDir * dt;
        var nz = cam.z + Math.cos(cam.yaw) * moveSpeed * moveDir * dt;
        cam.x = Math.max(-2.45, Math.min(2.45, nx));
        cam.z = Math.max(-2.45, Math.min(1.42, nz));
        cam.bobPhase += dt * 11.5;

        var handView = $('held-item-view');
        if (handView && !handView.classList.contains('hidden')) {
          handView.style.transform = 'translateY(' + (Math.sin(cam.bobPhase) * 6).toFixed(1) + 'px)';
        }
      }
    }

    updateInteractButton();
  }

  function frame(ts) {
    if (!lastFrameTime) lastFrameTime = ts;
    var dt = Math.min(0.06, (ts - lastFrameTime) / 1000);
    lastFrameTime = ts;

    if (state.screen === 'game') {
      updateGame(dt);
      render3D(ts / 1000);
      renderMinimap();
    }

    requestAnimationFrame(frame);
  }

  // ==================== START & SCREEN SWITCHING ====================
  function startNewGame() {
    ensureAudio();
    sfxDoorChime();

    state.screen = 'game';
    state.coins = 0;
    state.hearts = MAX_HEARTS;
    state.timeLeft = TOTAL_SECONDS;
    state.servedCount = 0;
    state.ended = false;
    state.savedRank = false;
    state.heldItem = null;
    state.servedDisplay = null;
    state.floatEffects = [];
    state.cam = {
      x: 0,
      z: -5.0,
      y: 1.65,
      yaw: 0,
      bobPhase: 0,
      entering: true,
      enterProgress: 0
    };

    $('screen-start').classList.add('hidden');
    $('screen-start').classList.remove('active');
    $('screen-game').classList.remove('hidden');
    $('screen-game').classList.add('active');
    $('modal-result').classList.add('hidden');
    $('modal-menu').classList.add('hidden');
    $('modal-fridge').classList.add('hidden');

    updateCoinsHud();
    updateHeartsHud();
    updateTimerHud();
    updateHeldItemView();
    spawnNextCustomer(false);
    startBgm();
  }

  function handleContextInteract() {
    if (state.screen !== 'game' || state.ended || state.cam.entering) return;
    if (isAnyModalOpen()) return;
    var act = getProximityAction();
    if (act.zone === 'fridge') {
      openFridgeModal();
    } else if (act.zone === 'whip') {
      addWhippedCream();
    } else if (act.zone === 'ok') {
      takeOrder();
    } else if (act.zone === 'serve') {
      serveItem();
    } else {
      showToast('오른쪽 [냉장고]나 왼쪽 [휘핑크림 바] 가까이로 이동해 주세요!');
    }
  }

  // ==================== INPUT BINDING ====================
  function bindDpadButton(id, keyName) {
    var btn = $(id);
    function down(e) {
      e.preventDefault();
      ensureAudio();
      state.keys[keyName] = true;
      btn.classList.add('active');
    }
    function up() {
      state.keys[keyName] = false;
      btn.classList.remove('active');
    }
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointerleave', up);
    btn.addEventListener('pointercancel', up);
  }

  function initInputs() {
    $('btn-start').addEventListener('click', startNewGame);
    $('btn-restart').addEventListener('click', startNewGame);

    $('btn-sound-start').addEventListener('click', toggleSound);
    $('btn-sound').addEventListener('click', toggleSound);

    $('btn-ranking-start').addEventListener('click', function () {
      renderRankingModal();
      $('modal-ranking').classList.remove('hidden');
    });
    $('btn-ranking').addEventListener('click', function () {
      renderRankingModal();
      $('modal-ranking').classList.remove('hidden');
    });
    $('btn-ranking-close').addEventListener('click', function () {
      $('modal-ranking').classList.add('hidden');
    });

    $('btn-ok').addEventListener('click', function () {
      ensureAudio();
      takeOrder();
    });
    $('btn-serve').addEventListener('click', function () {
      ensureAudio();
      serveItem();
    });
    $('btn-menu-open').addEventListener('click', openMenuModal);
    $('btn-menu-close').addEventListener('click', closeMenuModal);
    $('btn-menu-modal-close').addEventListener('click', closeMenuModal);
    $('btn-fridge-close').addEventListener('click', function () {
      $('modal-fridge').classList.add('hidden');
    });
    $('btn-drop-item').addEventListener('click', function () {
      if (!state.heldItem) return;
      state.heldItem = null;
      updateHeldItemView();
      updateGuideBanner();
      showToast('손에 든 음식을 내려놓았어요. 냉장고에서 다시 고르세요!');
    });

    $('btn-interact').addEventListener('click', handleContextInteract);
    $('btn-save-rank').addEventListener('click', saveCurrentRank);

    bindDpadButton('btn-up', 'up');
    bindDpadButton('btn-down', 'down');
    bindDpadButton('btn-left', 'left');
    bindDpadButton('btn-right', 'right');

    // Pointer Drag to Look & Direct Click on 3D Props
    var canvas = $('fp-canvas');
    var dragging = false;
    var dragStartX = 0;
    var dragLastX = 0;
    var movedDist = 0;

    canvas.addEventListener('pointerdown', function (e) {
      if (state.screen !== 'game' || isAnyModalOpen()) return;
      dragging = true;
      dragStartX = e.clientX;
      dragLastX = e.clientX;
      movedDist = 0;
    });

    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - dragLastX;
      dragLastX = e.clientX;
      movedDist += Math.abs(e.clientX - dragStartX);
      state.cam.yaw += dx * 0.0055;
    });

    window.addEventListener('pointerup', function (e) {
      if (!dragging) return;
      dragging = false;
      if (movedDist < 10 && state.screen === 'game' && !isAnyModalOpen() && !state.cam.entering) {
        var rect = canvas.getBoundingClientRect();
        var sx = e.clientX - rect.left;
        var sy = e.clientY - rect.top;

        function hit(box) {
          return box && sx >= box.x && sx <= box.x + box.w && sy >= box.y && sy <= box.y + box.h;
        }

        if (hit(state.clickZones.fridge)) {
          if (distTo(state.cam, POS.fridge) < 2.65) openFridgeModal();
          else showToast('냉장고 앞으로 조금 더 가까이 걸어가세요!');
        } else if (hit(state.clickZones.whip)) {
          if (distTo(state.cam, POS.whip) < 2.65) addWhippedCream();
          else showToast('휘핑크림 바 앞으로 조금 더 가까이 걸어가세요!');
        } else if (hit(state.clickZones.counter)) {
          if (!state.orderTaken) takeOrder();
          else if (state.heldItem) serveItem();
        }
      }
    });

    // Keyboard Support (Spacebar to Start / Interact, Arrows & WASD to Move)
    window.addEventListener('keydown', function (e) {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;

      if (e.code === 'Space') {
        e.preventDefault();
        if (state.screen === 'start' && $('modal-ranking').classList.contains('hidden')) {
          startNewGame();
        } else if (state.screen === 'game') {
          handleContextInteract();
        }
        return;
      }

      if (e.code === 'Escape') {
        $('modal-menu').classList.add('hidden');
        $('modal-fridge').classList.add('hidden');
        $('modal-ranking').classList.add('hidden');
        return;
      }

      if (e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); state.keys.up = true; }
      if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); state.keys.down = true; }
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); state.keys.left = true; }
      if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); state.keys.right = true; }
    });

    window.addEventListener('keyup', function (e) {
      if (e.code === 'ArrowUp' || e.code === 'KeyW') state.keys.up = false;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') state.keys.down = false;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') state.keys.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') state.keys.right = false;
    });
  }

  // ==================== INIT ====================
  function init() {
    $('start-logo-art').innerHTML = window.LemonArt.getImageHtml('logo_lemon', 'Lemon 로고');
    $('start-pipi-art').innerHTML = window.LemonArt.getImageHtml('pipi', '피피 캐릭터');
    $('start-sign-art').innerHTML = window.LemonArt.getImageHtml('sign_title', '레몬 카페 간판');

    renderBigMenuModal();
    renderFridgeModal();
    syncSoundButtons();
    initInputs();

    window.LemonArt.preloadAll(function () {
      requestAnimationFrame(frame);
    });
  }

  init();
})();
