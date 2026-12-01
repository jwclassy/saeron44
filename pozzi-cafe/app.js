(function () {
  'use strict';

  var STORAGE_KEY = 'pozzi_cafe_v1';

  var LEVELS = [
    { level: 1, title: '견습 파티시에', minPoints: 0 },
    { level: 2, title: '반짝 바리스타', minPoints: 150 },
    { level: 3, title: '달콤 디저트 셰프', minPoints: 350 },
    { level: 4, title: '무지개 요리사', minPoints: 600 },
    { level: 5, title: '신비의 포찌 마스터', minPoints: 950 },
    { level: 6, title: '전설의 황금 별 셰프', minPoints: 1400 }
  ];

  var CUSTOMERS = [
    '달빛 토끼',
    '별똥별 고양이',
    '구름 곰돌이',
    '무지개 다람쥐',
    '요정 강아지'
  ];

  var MENUS = [
    {
      id: 'lemonade',
      name: '강아지 레몬 에이드',
      tagline: '상큼 레몬과 귀여운 강아지 아이스크림의 만남!',
      recipeText: '레몬을 넣고 탄산음료를 넣는다. 그리고 미니 우산을 꽂아주고 강아지 아이스크림도 넣어주기!',
      steps: [
        { type: 'click', id: 'lemon', label: '레몬 조각', icon: '🍋', instruction: '먼저 상큼한 레몬 조각을 넣어요!', reaction: '시원한 레몬 조각이 쏙 들어갔어요!' },
        { type: 'click', id: 'soda', label: '탄산음료(사이다)', icon: '🫧', instruction: '이제 톡톡 쏘는 탄산음료를 부어요!', reaction: '보글보글 시원한 에이드가 채워졌어요!' },
        { type: 'shake', id: 'shake_lemon', label: '흔들어 섞기', icon: '🌀', instruction: '레몬과 탄산이 잘 섞이게 흔들어 주세요!', reaction: '상큼함이 가득 퍼졌어요!' },
        { type: 'click', id: 'umbrella', label: '미니 우산', icon: '⛱️', instruction: '알록달록 미니 우산을 꽂아 주세요!', reaction: '예쁜 미니 우산이 꽂혔어요!' },
        { type: 'click', id: 'dog_ice', label: '강아지 아이스크림', icon: '🐶', instruction: '마지막으로 귀여운 강아지 아이스크림 올리기!', reaction: '포찌 닮은 강아지 레몬 에이드 완성!' }
      ],
      distractors: [
        { id: 'chocochip', label: '초코칩', icon: '🍫' },
        { id: 'mango', label: '망고', icon: '🥭' }
      ]
    },
    {
      id: 'choco_cake',
      name: '초코 케이크',
      tagline: '달콤한 초코칩과 미니 초콜릿이 올라간 케이크!',
      recipeText: '촉촉한 초코 빵을 쌓고 달콤한 초코 크림을 바른 뒤, 초코칩과 미니 초콜릿을 올려요!',
      steps: [
        { type: 'click', id: 'choco_sheet', label: '초코 빵 시트', icon: '🍰', instruction: '세모 모양 초코 빵 시트를 놓아 주세요!', reaction: '촉촉한 초코 시트가 놓였어요!' },
        { type: 'click', id: 'choco_cream', label: '초코 크림', icon: '🍮', instruction: '부드러운 초코 크림을 골고루 발라요!', reaction: '달콤한 초코 크림이 듬뿍 발렸어요!' },
        { type: 'click', id: 'chocochip', label: '초코칩', icon: '⚫', instruction: '바삭한 초코칩을 톡톡 뿌려 주세요!', reaction: '초코칩이 콕콕 박혔어요!' },
        { type: 'click', id: 'mini_choco', label: '미니 초콜릿', icon: '🍫', instruction: '마지막으로 네모 미니 초콜릿을 올려요!', reaction: '진하고 달콤한 초코 케이크 완성!' }
      ],
      distractors: [
        { id: 'lemon', label: '레몬 조각', icon: '🍋' },
        { id: 'strawberry', label: '딸기', icon: '🍓' }
      ]
    },
    {
      id: 'matcha_latte',
      name: '말차 라떼',
      tagline: '보글보글 우유 거품과 초록 잎사귀가 멋져요!',
      recipeText: '말차와 우유를 붓고 신나게 흔들어 섞은 다음, 하얀 우유 거품과 초록 잎사귀로 꾸며요!',
      steps: [
        { type: 'click', id: 'matcha_milk', label: '말차 & 우유', icon: '🍵', instruction: '진한 말차와 시원한 우유를 부어요!', reaction: '초록빛 말차 라떼가 담겼어요!' },
        { type: 'shake', id: 'shake_matcha', label: '흔들어 섞기', icon: '🌀', instruction: '말차와 우유가 부드럽게 섞이도록 흔들어요!', reaction: '부드럽게 잘 섞였어요!' },
        { type: 'click', id: 'milk_foam', label: '하얀 우유 거품', icon: '☁️', instruction: '몽글몽글 하얀 우유 거품을 올려요!', reaction: '구름 같은 우유 거품이 얹어졌어요!' },
        { type: 'click', id: 'green_leaf', label: '초록 잎사귀', icon: '🌿', instruction: '향긋한 초록 잎사귀를 꽂아 마무리!', reaction: '시원하고 고소한 말차 라떼 완성!' }
      ],
      distractors: [
        { id: 'umbrella', label: '미니 우산', icon: '⛱️' },
        { id: 'sprinkle', label: '반짝이 가루', icon: '✨' }
      ]
    },
    {
      id: 'baseball_cake',
      name: '야구공 모양 케이크',
      tagline: '빨간 실밥과 딸기가 돋보이는 동그란 케이크!',
      recipeText: '동그란 빵에 하얀 생크림을 바르고 빨간 야구공 실밥을 그린 뒤, 딸기를 올려 완성해요!',
      steps: [
        { type: 'click', id: 'round_bread', label: '동그란 빵', icon: '🥯', instruction: '먼저 동그란 케이크 빵을 올려요!', reaction: '동글동글 폭신한 빵이 놓였어요!' },
        { type: 'click', id: 'whipped_cream', label: '하얀 생크림', icon: '🍦', instruction: '하얀 생크림을 둥글게 발라 주세요!', reaction: '새하얀 야구공처럼 변했어요!' },
        { type: 'click', id: 'red_stitch', label: '빨간 실밥 크림', icon: '⚾', instruction: '빨간 크림으로 멋진 야구공 실밥을 그려요!', reaction: '짜잔! 진짜 야구공 같아요!' },
        { type: 'click', id: 'strawberry', label: '싱싱한 딸기', icon: '🍓', instruction: '맨 위에 예쁜 딸기를 쏙 올려 주세요!', reaction: '홈런을 부르는 야구공 케이크 완성!' }
      ],
      distractors: [
        { id: 'mini_choco', label: '미니 초콜릿', icon: '🍫' },
        { id: 'injeolmi', label: '인절미 떡', icon: '🍡' }
      ]
    },
    {
      id: 'mango_bingsu',
      name: '인절미 망고 빙수',
      tagline: '달콤한 망고와 쫀득 인절미 떡이 가득한 빙수!',
      recipeText: '시원한 얼음을 갈아 담고 노란 망고와 인절미 떡을 올린 뒤, 미니 우산을 꽂아요!',
      steps: [
        { type: 'click', id: 'shaved_ice', label: '사르르 얼음', icon: '🍧', instruction: '초록 그릇에 눈꽃 얼음을 소복이 담아요!', reaction: '시원한 얼음 산이 쌓였어요!' },
        { type: 'click', id: 'mango', label: '달콤 망고', icon: '🥭', instruction: '노랗고 달콤한 망고를 듬뿍 올려요!', reaction: '황금빛 망고가 반짝여요!' },
        { type: 'click', id: 'injeolmi', label: '인절미 떡', icon: '🍡', instruction: '쫀득쫀득 인절미 떡을 송송 올려요!', reaction: '고소하고 쫀득한 떡이 더해졌어요!' },
        { type: 'click', id: 'umbrella', label: '미니 우산', icon: '⛱️', instruction: '마지막으로 귀여운 미니 우산을 꽂아 주세요!', reaction: '시원달콤 인절미 망고 빙수 완성!' }
      ],
      distractors: [
        { id: 'red_stitch', label: '빨간 실밥 크림', icon: '⚾' },
        { id: 'matcha_milk', label: '말차 & 우유', icon: '🍵' }
      ]
    },
    {
      id: 'rainbow_tteok',
      name: '무지무지무지개 떡',
      tagline: '일곱 빛깔 무지개 위에 핑크 강아지가 쏙!',
      recipeText: '무지개 반죽을 신나게 흔들어 섞고 예쁘게 찐 다음, 반짝이 가루와 핑크 강아지를 올려요!',
      steps: [
        { type: 'shake', id: 'shake_dough', label: '무지개 반죽 섞기', icon: '🌀', instruction: '알록달록 무지개 반죽을 흔들어 섞어요!', reaction: '반죽이 쫀득하게 잘 섞였어요!' },
        { type: 'click', id: 'steam_rainbow', label: '무지개 떡 찌기', icon: '🌈', instruction: '찜기에서 일곱 빛깔 무지개 떡을 쪄내요!', reaction: '와! 알록달록 무지개 줄무늬가 나타났어요!' },
        { type: 'click', id: 'sprinkle', label: '반짝이 가루', icon: '✨', instruction: '신비로운 반짝이 별 가루를 솔솔 뿌려요!', reaction: '무지개 떡이 반짝반짝 빛나요!' },
        { type: 'click', id: 'pink_puppy', label: '핑크 강아지 데코', icon: '🐩', instruction: '마지막으로 핑크 강아지 장식을 올려요!', reaction: '세상에서 가장 귀여운 무지개 떡 완성!' }
      ],
      distractors: [
        { id: 'soda', label: '탄산음료', icon: '🫧' },
        { id: 'choco_cream', label: '초코 크림', icon: '🍮' }
      ]
    }
  ];

  var DEFAULT_LEADERBOARD = [
    { name: '포찌 셰프', points: 420, level: 3, title: '달콤 디저트 셰프' },
    { name: '김서은', points: 260, level: 2, title: '반짝 바리스타' },
    { name: '별빛 토끼', points: 120, level: 1, title: '견습 파티시에' }
  ];

  // ==================== SOUND FX (Web Audio) ====================
  var SoundFX = {
    ctx: null,
    muted: false,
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
    tone: function (freq, duration, type, delay, vol) {
      var ctx = this.ensure();
      if (!ctx) return;
      try {
        var now = ctx.currentTime + (delay || 0);
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(vol || 0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration);
      } catch (e) {}
    },
    magicPortal: function () {
      var notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98];
      for (var i = 0; i < notes.length; i++) {
        this.tone(notes[i], 0.38, 'triangle', i * 0.09, 0.09);
      }
    },
    pop: function () {
      this.tone(587.33, 0.12, 'sine', 0, 0.12);
      this.tone(880, 0.12, 'triangle', 0.04, 0.08);
    },
    shake: function () {
      this.tone(360 + Math.random() * 140, 0.09, 'triangle', 0, 0.09);
    },
    wrong: function () {
      this.tone(240, 0.15, 'sine', 0, 0.1);
      this.tone(196, 0.18, 'sine', 0.08, 0.08);
    },
    success: function () {
      this.tone(523.25, 0.18, 'triangle', 0, 0.12);
      this.tone(659.25, 0.18, 'triangle', 0.1, 0.12);
      this.tone(783.99, 0.22, 'triangle', 0.2, 0.12);
      this.tone(1046.5, 0.42, 'sine', 0.32, 0.13);
    },
    levelUp: function () {
      var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      for (var i = 0; i < notes.length; i++) {
        this.tone(notes[i], 0.3, 'triangle', i * 0.08, 0.11);
      }
    },
    ovenDing: function () {
      this.tone(1174.66, 0.45, 'sine', 0, 0.13);
      this.tone(1567.98, 0.55, 'sine', 0.08, 0.1);
    }
  };

  // ==================== APP STATE ====================
  var state = {
    points: 0,
    level: 1,
    totalMade: 0,
    cookiesBaked: 0,
    menuStats: {},
    leaderboard: DEFAULT_LEADERBOARD.slice(),
    currentOrderMenuId: 'lemonade',
    currentCustomerIdx: 0,
    activeMenu: null,
    stepIdx: 0,
    score: 10,
    shakeProgress: 0,
    trayItems: [],
    kneadProgress: 0,
    bakeProgress: 0,
    bakeTimer: null,
    isBaking: false
  };

  function $(id) {
    return document.getElementById(id);
  }

  function loadStorage() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (typeof parsed.points === 'number') state.points = parsed.points;
      if (typeof parsed.totalMade === 'number') state.totalMade = parsed.totalMade;
      if (typeof parsed.cookiesBaked === 'number') state.cookiesBaked = parsed.cookiesBaked;
      if (parsed.menuStats && typeof parsed.menuStats === 'object') state.menuStats = parsed.menuStats;
      if (Array.isArray(parsed.leaderboard) && parsed.leaderboard.length) {
        state.leaderboard = parsed.leaderboard;
      }
      state.level = calcLevelInfo(state.points).level;
    } catch (e) {}
  }

  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        points: state.points,
        totalMade: state.totalMade,
        cookiesBaked: state.cookiesBaked,
        menuStats: state.menuStats,
        leaderboard: state.leaderboard
      }));
    } catch (e) {}
  }

  function calcLevelInfo(points) {
    var current = LEVELS[0];
    var next = LEVELS[1];
    for (var i = 0; i < LEVELS.length; i++) {
      if (points >= LEVELS[i].minPoints) {
        current = LEVELS[i];
        next = LEVELS[i + 1] || null;
      }
    }
    return {
      level: current.level,
      title: current.title,
      minPoints: current.minPoints,
      nextPoints: next ? next.minPoints : null
    };
  }

  function addPoints(delta) {
    var oldLevel = calcLevelInfo(state.points).level;
    state.points += delta;
    var info = calcLevelInfo(state.points);
    state.level = info.level;
    updateHud();
    saveStorage();
    if (info.level > oldLevel) {
      showLevelUpToast(info);
      SoundFX.levelUp();
      return true;
    }
    return false;
  }

  function showLevelUpToast(info) {
    var toast = $('levelup-toast');
    $('levelup-toast-text').textContent = 'Lv.' + info.level + ' ' + info.title + '가 되었어요!';
    toast.classList.remove('hidden');
    setTimeout(function () {
      toast.classList.add('hidden');
    }, 3200);
  }

  function updateHud() {
    var info = calcLevelInfo(state.points);
    $('hud-level').textContent = 'Lv.' + info.level + ' ' + info.title;
    $('hud-points').textContent = state.points + ' P';

    if (info.nextPoints) {
      var span = info.nextPoints - info.minPoints;
      var gained = state.points - info.minPoints;
      var pct = Math.max(0, Math.min(100, Math.round((gained / span) * 100)));
      $('hud-xp-fill').style.width = pct + '%';
      $('hud-xp-text').textContent = state.points + ' / ' + info.nextPoints + ' P';
    } else {
      $('hud-xp-fill').style.width = '100%';
      $('hud-xp-text').textContent = '최고 레벨! ✨';
    }
  }

  function showScreen(screenId) {
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) {
      screens[i].classList.add('hidden');
      screens[i].classList.remove('active');
    }
    var target = $(screenId);
    target.classList.remove('hidden');
    target.classList.add('active');

    if (screenId === 'screen-start') {
      $('cafe-hud').classList.add('hidden');
    } else {
      $('cafe-hud').classList.remove('hidden');
      updateHud();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== MAGICAL START PORTAL ====================
  function playMagicPortal(onMidpoint) {
    var portal = $('magic-portal');
    var canvas = $('portal-canvas');
    var ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    portal.classList.remove('hidden');
    // Force layout flush so opacity transition runs
    void portal.offsetWidth;
    portal.classList.add('active');
    SoundFX.magicPortal();

    var particles = [];
    var colors = ['#FFE066', '#D0BFFF', '#FFADDF', '#FFF9DB', '#96F2D7'];
    for (var i = 0; i < 95; i++) {
      particles.push({
        angle: Math.random() * Math.PI * 2,
        radius: 15 + Math.random() * Math.max(canvas.width, canvas.height) * 0.55,
        speed: 0.03 + Math.random() * 0.05,
        size: 2 + Math.random() * 4.5,
        color: colors[i % colors.length]
      });
    }

    var startTime = performance.now();
    var swapped = false;

    function frame(now) {
      var elapsed = now - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      var cx = canvas.width / 2;
      var cy = canvas.height / 2;
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.angle += p.speed;
        p.radius *= 0.985;
        var x = cx + Math.cos(p.angle) * p.radius;
        var y = cy + Math.sin(p.angle) * p.radius;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }

      if (!swapped && elapsed >= 850) {
        swapped = true;
        if (onMidpoint) onMidpoint();
      }

      if (elapsed < 1450) {
        requestAnimationFrame(frame);
      } else {
        portal.classList.remove('active');
        setTimeout(function () {
          portal.classList.add('hidden');
        }, 420);
      }
    }
    requestAnimationFrame(frame);
  }

  // ==================== MENU SCREEN ====================
  function pickNewCustomer() {
    state.currentCustomerIdx = Math.floor(Math.random() * CUSTOMERS.length);
    var randomMenu = MENUS[Math.floor(Math.random() * MENUS.length)];
    state.currentOrderMenuId = randomMenu.id;
  }

  function renderMenuScreen() {
    var orderMenu = MENUS.filter(function (m) { return m.id === state.currentOrderMenuId; })[0] || MENUS[0];
    var customerName = CUSTOMERS[state.currentCustomerIdx % CUSTOMERS.length];

    $('order-customer-svg').innerHTML = PozziArt.getCustomerSvg(state.currentCustomerIdx, 'waiting');
    $('order-customer-name').textContent = customerName + ' 손님';
    $('order-speech').textContent = '"' + orderMenu.name + ' 만들어 주세요! 주문 메뉴를 만들면 +20 P 보너스!"';

    var grid = $('menu-grid');
    grid.innerHTML = '';

    MENUS.forEach(function (menu) {
      var stats = state.menuStats[menu.id] || { count: 0, bestScore: 0 };
      var isOrdered = menu.id === state.currentOrderMenuId;

      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'menu-card' + (isOrdered ? ' ordered' : '');
      card.innerHTML =
        (isOrdered ? '<span class="menu-order-tag">⭐ 손님 주문 (+20 P)</span>' : '') +
        '<div class="menu-art">' + PozziArt.getDessertSvg(menu.id, 'full') + '</div>' +
        '<div class="menu-title">' + menu.name + '</div>' +
        '<div class="menu-tagline">' + menu.tagline + '</div>' +
        '<div class="menu-meta">' +
          (stats.count > 0 ? '만든 횟수 ' + stats.count + '회 · 최고 ' + stats.bestScore + '/10점' : '아직 안 만들어 봤어요!') +
        '</div>';

      card.addEventListener('click', function () {
        SoundFX.pop();
        startMakingMenu(menu);
      });

      grid.appendChild(card);
    });
  }

  // ==================== MAKE DESSERT SCREEN ====================
  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function startMakingMenu(menu) {
    state.activeMenu = menu;
    state.stepIdx = 0;
    state.score = 10;
    state.shakeProgress = 0;

    // Collect clickable ingredients + distractors into tray
    var items = [];
    menu.steps.forEach(function (st) {
      if (st.type === 'click') {
        items.push({ id: st.id, label: st.label, icon: st.icon });
      }
    });
    menu.distractors.forEach(function (d) {
      items.push({ id: d.id, label: d.label, icon: d.icon });
    });
    state.trayItems = shuffleArray(items);

    $('recipe-menu-name').textContent = menu.name;
    $('recipe-summary').textContent = menu.recipeText;
    showScreen('screen-make');
    renderMakeScreen();
  }

  function spawnSparkle(emoji) {
    var fx = $('stage-fx');
    var el = document.createElement('span');
    el.className = 'fx-float';
    el.textContent = emoji || '✨';
    el.style.left = (30 + Math.random() * 40) + '%';
    el.style.top = (35 + Math.random() * 30) + '%';
    fx.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 880);
  }

  function renderMakeScreen() {
    var menu = state.activeMenu;
    var stepsEl = $('recipe-steps');
    stepsEl.innerHTML = '';

    menu.steps.forEach(function (st, idx) {
      var li = document.createElement('li');
      var cls = 'recipe-step-item';
      if (idx < state.stepIdx) cls += ' done';
      else if (idx === state.stepIdx) cls += ' active';
      li.className = cls;
      li.innerHTML =
        '<span class="step-num-dot">' + (idx < state.stepIdx ? '✓' : (idx + 1)) + '</span>' +
        '<span>' + st.icon + ' ' + st.label + '</span>';
      stepsEl.appendChild(li);
    });

    $('dessert-preview').innerHTML = PozziArt.getDessertSvg(menu.id, state.stepIdx);

    var currentStep = menu.steps[state.stepIdx];
    var tray = $('ingredient-tray');
    var shakePanel = $('shake-panel');
    var serveBtn = $('btn-serve');

    if (!currentStep) {
      // All steps finished!
      $('helper-msg').textContent = '완성되었어요! [손님에게 내기] 버튼을 눌러 주세요!';
      tray.classList.add('hidden');
      shakePanel.classList.add('hidden');
      serveBtn.classList.remove('hidden');
      return;
    }

    serveBtn.classList.add('hidden');
    if (state.stepIdx === 0) {
      $('helper-msg').textContent = currentStep.instruction;
    }

    if (currentStep.type === 'shake') {
      tray.classList.add('hidden');
      shakePanel.classList.remove('hidden');
      $('shake-fill').style.width = state.shakeProgress + '%';
      $('shake-percent').textContent = state.shakeProgress + '%';
      $('helper-msg').textContent = currentStep.instruction;
    } else {
      shakePanel.classList.add('hidden');
      tray.classList.remove('hidden');
      tray.innerHTML = '';

      // Track used step IDs
      var usedIds = {};
      for (var i = 0; i < state.stepIdx; i++) {
        usedIds[menu.steps[i].id] = true;
      }

      state.trayItems.forEach(function (item) {
        var btn = document.createElement('button');
        btn.type = 'button';
        var isUsed = !!usedIds[item.id];
        btn.className = 'ing-btn' + (isUsed ? ' used' : '');
        btn.disabled = isUsed;
        btn.innerHTML = PozziArt.getIngredientIconHtml(item.id, item.icon) + '<span>' + item.label + '</span>';

        btn.addEventListener('click', function () {
          handleIngredientClick(item, btn);
        });
        tray.appendChild(btn);
      });
    }
  }

  function handleIngredientClick(item, btn) {
    var currentStep = state.activeMenu.steps[state.stepIdx];
    if (!currentStep || currentStep.type !== 'click') return;

    if (item.id === currentStep.id) {
      SoundFX.pop();
      spawnSparkle(item.icon);
      spawnSparkle('✨');
      $('helper-msg').textContent = currentStep.reaction;
      state.stepIdx += 1;
      renderMakeScreen();
    } else {
      SoundFX.wrong();
      if (state.score > 7) {
        state.score -= 1;
      }
      btn.classList.add('wrong-flash');
      setTimeout(function () { btn.classList.remove('wrong-flash'); }, 350);
      $('helper-msg').textContent = '앗! 레시피를 보고 "' + currentStep.label + '" 재료를 골라 보세요!';
    }
  }

  function handleShakeClick() {
    var currentStep = state.activeMenu.steps[state.stepIdx];
    if (!currentStep || currentStep.type !== 'shake') return;

    SoundFX.shake();
    state.shakeProgress = Math.min(100, state.shakeProgress + 25);
    $('shake-fill').style.width = state.shakeProgress + '%';
    $('shake-percent').textContent = state.shakeProgress + '%';

    var preview = $('dessert-preview');
    preview.classList.remove('shaking');
    void preview.offsetWidth;
    preview.classList.add('shaking');
    spawnSparkle('🫧');

    if (state.shakeProgress >= 100) {
      SoundFX.pop();
      spawnSparkle('✨');
      $('helper-msg').textContent = currentStep.reaction;
      state.shakeProgress = 0;
      state.stepIdx += 1;
      setTimeout(renderMakeScreen, 260);
    }
  }

  // ==================== RESULT SCREEN ====================
  function serveDessert() {
    SoundFX.success();
    var menu = state.activeMenu;
    var score = state.score;
    var isOrdered = menu.id === state.currentOrderMenuId;
    var basePts = score * 10;
    var orderBonus = isOrdered ? 20 : 0;
    var earned = basePts + orderBonus;

    // Update menu stats
    var prev = state.menuStats[menu.id] || { count: 0, bestScore: 0 };
    state.menuStats[menu.id] = {
      count: prev.count + 1,
      bestScore: Math.max(prev.bestScore, score)
    };
    state.totalMade += 1;

    var leveledUp = addPoints(earned);

    $('result-customer-svg').innerHTML = PozziArt.getCustomerSvg(state.currentCustomerIdx, 'happy');
    $('result-dessert-svg').innerHTML = PozziArt.getDessertSvg(menu.id, 'full');
    $('result-score-num').textContent = score;
    $('result-score-ratio').textContent = score + '/10';

    var starCount = score >= 10 ? 5 : (score >= 8 ? 4 : 3);
    $('result-stars').textContent = '⭐'.repeat(starCount);

    $('result-comment').textContent =
      score === 10
        ? '우와! 레시피 순서 그대로 완벽하게 만들었어요!'
        : (score >= 8 ? '정말 맛있어 보여요! 정성이 가득해요!' : '달콤하고 귀여운 디저트예요! 다음엔 10점에 도전해요!');

    $('result-points-earned').textContent =
      '+' + earned + ' P 획득!' + (orderBonus ? ' (손님 주문 보너스 +20 P 포함)' : '');

    if (leveledUp) {
      $('result-levelup-banner').classList.remove('hidden');
    } else {
      $('result-levelup-banner').classList.add('hidden');
    }

    showScreen('screen-result');
  }

  // ==================== SERVICE COOKIE MINI-GAME ====================
  function startCookieGame() {
    SoundFX.pop();
    stopBakeTimer();
    state.kneadProgress = 0;
    state.bakeProgress = 0;
    state.isBaking = false;

    $('cookie-phase-knead').classList.remove('hidden');
    $('cookie-phase-bake').classList.add('hidden');
    $('cookie-phase-done').classList.add('hidden');

    $('knead-fill').style.width = '0%';
    $('knead-percent').textContent = '0%';
    $('cookie-dough-svg').innerHTML = PozziArt.getCookieDoughSvg(0);

    $('btn-bake-start').classList.remove('hidden');
    $('btn-bake-take').classList.add('hidden');
    $('bake-fill').style.width = '0%';
    $('bake-percent').textContent = '0%';

    showScreen('screen-cookie');
  }

  function handleKneadClick() {
    SoundFX.pop();
    state.kneadProgress = Math.min(100, state.kneadProgress + 15);
    $('knead-fill').style.width = state.kneadProgress + '%';
    $('knead-percent').textContent = state.kneadProgress + '%';

    var doughBox = $('cookie-dough-svg');
    doughBox.innerHTML = PozziArt.getCookieDoughSvg(state.kneadProgress);
    doughBox.classList.remove('squish');
    void doughBox.offsetWidth;
    doughBox.classList.add('squish');

    if (state.kneadProgress >= 100) {
      SoundFX.success();
      setTimeout(function () {
        $('cookie-phase-knead').classList.add('hidden');
        $('cookie-phase-bake').classList.remove('hidden');
        $('cookie-oven-svg').innerHTML = PozziArt.getCookieDoughSvg(100);
      }, 360);
    }
  }

  function stopBakeTimer() {
    if (state.bakeTimer) {
      cancelAnimationFrame(state.bakeTimer);
      state.bakeTimer = null;
    }
    state.isBaking = false;
  }

  function startBaking() {
    if (state.isBaking) return;
    SoundFX.pop();
    state.isBaking = true;
    state.bakeProgress = 0;
    $('btn-bake-start').classList.add('hidden');
    $('btn-bake-take').classList.remove('hidden');

    var start = performance.now();
    var duration = 3600;

    function tick(now) {
      if (!state.isBaking) return;
      var pct = Math.min(100, ((now - start) / duration) * 100);
      state.bakeProgress = pct;
      $('bake-fill').style.width = pct.toFixed(1) + '%';
      $('bake-percent').textContent = Math.round(pct) + '%';

      if (pct >= 100) {
        finishBaking(false);
      } else {
        state.bakeTimer = requestAnimationFrame(tick);
      }
    }
    state.bakeTimer = requestAnimationFrame(tick);
  }

  function finishBaking(manualClick) {
    stopBakeTimer();
    SoundFX.ovenDing();

    var isGolden = manualClick && state.bakeProgress >= 65 && state.bakeProgress <= 92;
    var bonus = isGolden ? 70 : 50;

    state.cookiesBaked += 1;
    addPoints(bonus);

    $('cookie-phase-bake').classList.add('hidden');
    $('cookie-phase-done').classList.remove('hidden');

    $('cookie-done-customer').innerHTML = PozziArt.getCustomerSvg(state.currentCustomerIdx, 'happy');
    $('cookie-done-svg').innerHTML = PozziArt.getBakedCookiesSvg(isGolden);
    $('cookie-done-msg').textContent = isGolden
      ? '와! 황금빛으로 노릇노릇 구워진 완벽한 강아지 쿠키!'
      : '따뜻하고 달콤한 강아지 쿠키가 완성되었어요!';
    $('cookie-points-earned').textContent = '+' + bonus + ' P 서비스 보너스!';
  }

  // ==================== RECORDS & LEADERBOARD MODAL ====================
  function openRankingModal(tab) {
    SoundFX.pop();
    $('modal-ranking').classList.remove('hidden');
    switchModalTab(tab || 'records');
    renderModalContent();
  }

  function closeRankingModal() {
    $('modal-ranking').classList.add('hidden');
  }

  function switchModalTab(tab) {
    if (tab === 'records') {
      $('tab-records').classList.add('active');
      $('tab-leaderboard').classList.remove('active');
      $('panel-records').classList.remove('hidden');
      $('panel-leaderboard').classList.add('hidden');
    } else {
      $('tab-leaderboard').classList.add('active');
      $('tab-records').classList.remove('active');
      $('panel-leaderboard').classList.remove('hidden');
      $('panel-records').classList.add('hidden');
    }
  }

  function renderModalContent() {
    var info = calcLevelInfo(state.points);
    $('record-level').textContent = 'Lv.' + info.level;
    $('record-points').textContent = state.points + ' P';
    $('record-made').textContent = state.totalMade + '개';
    $('record-cookies').textContent = state.cookiesBaked + '번';

    var colGrid = $('record-collection');
    colGrid.innerHTML = '';
    MENUS.forEach(function (menu) {
      var stats = state.menuStats[menu.id] || { count: 0, bestScore: 0 };
      var div = document.createElement('div');
      div.className = 'col-item' + (stats.count === 0 ? ' locked' : '');
      div.innerHTML =
        '<div class="col-art">' + PozziArt.getDessertSvg(menu.id, 'full') + '</div>' +
        '<div><strong>' + menu.name + '</strong></div>' +
        '<div>' + (stats.count > 0 ? stats.count + '번 · 최고 ' + stats.bestScore + '점' : '미완성') + '</div>';
      colGrid.appendChild(div);
    });

    var listEl = $('ranking-list');
    listEl.innerHTML = '';
    var sorted = state.leaderboard.slice().sort(function (a, b) {
      return b.points - a.points;
    });
    var medals = ['🥇', '🥈', '🥉'];
    sorted.forEach(function (entry, idx) {
      var li = document.createElement('li');
      li.className = 'rank-row' + (idx === 0 ? ' top-1' : '');
      li.innerHTML =
        '<span class="rank-left">' +
          '<span class="rank-medal">' + (medals[idx] || (idx + 1) + '위') + '</span>' +
          '<span>' + escapeHtml(entry.name) + '</span>' +
          '<small style="color:#78553a;font-weight:500;">(Lv.' + entry.level + ' ' + escapeHtml(entry.title) + ')</small>' +
        '</span>' +
        '<strong>' + entry.points + ' P</strong>';
      listEl.appendChild(li);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function saveToLeaderboard() {
    SoundFX.pop();
    var name = ($('rank-name-input').value || '').trim() || '김서은';
    var info = calcLevelInfo(state.points);

    var existingIdx = -1;
    for (var i = 0; i < state.leaderboard.length; i++) {
      if (state.leaderboard[i].name === name) {
        existingIdx = i;
        break;
      }
    }

    var record = { name: name, points: state.points, level: info.level, title: info.title };
    if (existingIdx >= 0) {
      if (state.points >= state.leaderboard[existingIdx].points) {
        state.leaderboard[existingIdx] = record;
      }
    } else {
      state.leaderboard.push(record);
    }

    saveStorage();
    renderModalContent();
  }

  function resetAllData() {
    state.points = 0;
    state.level = 1;
    state.totalMade = 0;
    state.cookiesBaked = 0;
    state.menuStats = {};
    state.leaderboard = DEFAULT_LEADERBOARD.slice();
    saveStorage();
    updateHud();
    renderModalContent();
    if (!$('screen-menu').classList.contains('hidden')) {
      renderMenuScreen();
    }
  }

  function toggleSound() {
    SoundFX.muted = !SoundFX.muted;
    var icon = SoundFX.muted ? '🔇' : '🔊';
    $('btn-sound').textContent = icon;
    $('btn-sound-start').textContent = icon;
  }

  // ==================== INIT ====================
  function init() {
    loadStorage();
    $('mascot-start').innerHTML = PozziArt.getMascotSvg();
    pickNewCustomer();
    updateHud();

    $('btn-start').addEventListener('click', function () {
      playMagicPortal(function () {
        pickNewCustomer();
        renderMenuScreen();
        showScreen('screen-menu');
      });
    });

    $('btn-home').addEventListener('click', function () {
      SoundFX.pop();
      stopBakeTimer();
      showScreen('screen-start');
    });

    $('btn-sound').addEventListener('click', toggleSound);
    $('btn-sound-start').addEventListener('click', toggleSound);

    $('btn-open-ranking').addEventListener('click', function () { openRankingModal('records'); });
    $('btn-open-ranking-start').addEventListener('click', function () { openRankingModal('records'); });
    $('btn-close-ranking').addEventListener('click', closeRankingModal);
    $('modal-ranking').addEventListener('click', function (e) {
      if (e.target === $('modal-ranking')) closeRankingModal();
    });

    $('tab-records').addEventListener('click', function () { switchModalTab('records'); });
    $('tab-leaderboard').addEventListener('click', function () { switchModalTab('leaderboard'); });
    $('btn-save-rank').addEventListener('click', saveToLeaderboard);
    $('btn-reset-data').addEventListener('click', resetAllData);

    $('btn-shake').addEventListener('click', handleShakeClick);
    $('btn-serve').addEventListener('click', serveDessert);

    $('btn-service').addEventListener('click', startCookieGame);
    $('btn-next-menu').addEventListener('click', function () {
      SoundFX.pop();
      pickNewCustomer();
      renderMenuScreen();
      showScreen('screen-menu');
    });

    $('btn-knead').addEventListener('click', handleKneadClick);
    $('btn-bake-start').addEventListener('click', startBaking);
    $('btn-bake-take').addEventListener('click', function () {
      if (state.isBaking) finishBaking(true);
    });
    $('btn-cookie-done').addEventListener('click', function () {
      SoundFX.pop();
      pickNewCustomer();
      renderMenuScreen();
      showScreen('screen-menu');
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
