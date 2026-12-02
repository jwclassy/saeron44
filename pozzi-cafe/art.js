(function (global) {
  'use strict';

  var ASSETS = {
    mascot_pozzi: './assets/mascot_pozzi.png',
    title_pozzi: './assets/title_pozzi.png',
    ing_cider: './assets/ing_cider.png',
    ing_puppy_scoop: './assets/ing_puppy_scoop.png',
    ing_lemon: './assets/ing_lemon.png',
    customer_sketch: './assets/customer_sketch.png',
    lemonade: './assets/menu_lemonade.png',
    choco_cake: './assets/menu_choco_cake.png',
    matcha_latte: './assets/menu_matcha_latte.png',
    baseball_cake: './assets/menu_baseball_cake.png',
    mango_bingsu: './assets/menu_mango_bingsu.png',
    rainbow_tteok: './assets/menu_rainbow_tteok.png',
    xmas_cake: './assets/menu_xmas_cake.png',
    strawberry_mochi: './assets/menu_strawberry_mochi.png',
    cloud_bread: './assets/menu_cloud_bread.png',
    cheonggyul_latte: './assets/menu_cheonggyul_latte.png',
    choco_baguette: './assets/menu_choco_baguette.png',
    sokcho_cookie: './assets/menu_sokcho_cookie.png',
    who_cookie: './assets/menu_who_cookie.png',
    grape_cookie: './assets/menu_grape_cookie.png',
    rudolph_icecream: './assets/menu_rudolph_icecream.png',
    graph_bingsu: './assets/menu_graph_bingsu.png',
    boss_cookie: './assets/menu_boss_cookie.png'
  };

  var MAX_STEPS = {
    lemonade: 5,
    choco_cake: 4,
    matcha_latte: 4,
    baseball_cake: 4,
    mango_bingsu: 4,
    rainbow_tteok: 4,
    xmas_cake: 4,
    strawberry_mochi: 4,
    cloud_bread: 4,
    cheonggyul_latte: 4,
    choco_baguette: 4,
    sokcho_cookie: 4,
    who_cookie: 4,
    grape_cookie: 4,
    rudolph_icecream: 4,
    graph_bingsu: 4,
    boss_cookie: 6
  };

  var STEP_BADGES = {
    lemonade: [
      { img: './assets/ing_lemon.png', alt: '레몬 조각' },
      { img: './assets/ing_cider.png', alt: '사이다' },
      { emoji: '🫧', alt: '흔들기' },
      { emoji: '⛱️', alt: '미니 우산' },
      { img: './assets/ing_puppy_scoop.png', alt: '강아지 아이스크림' }
    ],
    choco_cake: [
      { emoji: '🍰', alt: '초코 시트' },
      { emoji: '🍮', alt: '초코 크림' },
      { emoji: '⚫', alt: '초코칩' },
      { emoji: '🍫', alt: '미니 초콜릿' }
    ],
    matcha_latte: [
      { emoji: '🍵', alt: '말차 & 우유' },
      { emoji: '🌀', alt: '흔들어 섞기' },
      { emoji: '☁️', alt: '우유 거품' },
      { emoji: '🌿', alt: '초록 잎사귀' }
    ],
    baseball_cake: [
      { emoji: '🥯', alt: '동그란 빵' },
      { emoji: '🍦', alt: '하얀 생크림' },
      { emoji: '⚾', alt: '빨간 실밥' },
      { emoji: '🍓', alt: '딸기' }
    ],
    mango_bingsu: [
      { emoji: '🍧', alt: '우유 얼음' },
      { emoji: '🥭', alt: '망고 토핑' },
      { emoji: '🍡', alt: '인절미 떡' },
      { emoji: '⛱️', alt: '미니 우산' }
    ],
    rainbow_tteok: [
      { emoji: '🍡', alt: '찹쌀떡 반죽' },
      { emoji: '🌈', alt: '7빛깔 시트' },
      { emoji: '✨', alt: '반짝 가루' },
      { img: './assets/ing_puppy_scoop.png', alt: '강아지 데코' }
    ],
    xmas_cake: [
      { emoji: '🎄', alt: '초록 줄무늬' },
      { emoji: '🎀', alt: '빨간 리본' },
      { img: './assets/mascot_pozzi.png', alt: '루돌프 포찌' },
      { emoji: '🦌', alt: '사슴 뿔' }
    ],
    strawberry_mochi: [
      { emoji: '🍡', alt: '노란 찹쌀 반죽' },
      { emoji: '🍧', alt: '딸기 앙금' },
      { emoji: '🍓', alt: '생딸기' },
      { emoji: '✨', alt: '반달 모양' }
    ],
    cloud_bread: [
      { emoji: '🥚', alt: '머랭 거품' },
      { emoji: '🌀', alt: '폭신 휘핑' },
      { emoji: '☁️', alt: '하늘빛 굽기' },
      { emoji: '😐', alt: '심드렁 표정' }
    ],
    cheonggyul_latte: [
      { emoji: '🍊', alt: '청귤청' },
      { emoji: '🥛', alt: '노란 에이드' },
      { emoji: '🍊', alt: '청귤 슬라이스' },
      { emoji: '⛱️', alt: '보라 우산' }
    ],
    choco_baguette: [
      { emoji: '🥖', alt: '바게트 반죽' },
      { emoji: '🧀', alt: '노란 크림치즈' },
      { emoji: '🍫', alt: '초코 청크' },
      { emoji: '🔥', alt: '노릇 굽기' }
    ],
    sokcho_cookie: [
      { emoji: '🍪', alt: '모래 쿠키' },
      { emoji: '🌊', alt: '하얀 파도' },
      { emoji: '💙', alt: '푸른 바다' },
      { emoji: '✨', alt: '속초 완성' }
    ],
    who_cookie: [
      { emoji: '🍪', alt: '황금 쿠키' },
      { emoji: '🌀', alt: '바삭 굽기' },
      { emoji: '🍫', alt: '두 눈 초코칩' },
      { emoji: '😐', alt: '나 누구게 표정' }
    ],
    grape_cookie: [
      { emoji: '🍇', alt: '보라 반죽' },
      { emoji: '🟣', alt: '포도알 붙이기' },
      { emoji: '✨', alt: '달콤 시럽' },
      { emoji: '🌱', alt: '초록 꼭지' }
    ],
    rudolph_icecream: [
      { emoji: '🧇', alt: '바삭 콘' },
      { emoji: '🍨', alt: '초코 스쿱' },
      { emoji: '🔴', alt: '빨간 코' },
      { emoji: '🦌', alt: '사슴 뿔' }
    ],
    graph_bingsu: [
      { emoji: '🍧', alt: '초록 그릇 얼음' },
      { emoji: '📈', alt: '빨간 꺾은선 시럽' },
      { emoji: '🔴', alt: '그래프 점' },
      { emoji: '⛱️', alt: '초록 우산' }
    ],
    boss_cookie: [
      { emoji: '🟩', alt: '진한 초록 층' },
      { emoji: '🌀', alt: '힘차게 섞기' },
      { emoji: '💚', alt: '연두 크림 층' },
      { emoji: '🩵', alt: '청록 마법 층' },
      { emoji: '✨', alt: '겹겹이 쌓기' },
      { emoji: '👑', alt: '보스 봉인 굽기' }
    ]
  };

  var CUSTOMER_THEMES = [
    { bg: '#FFF0F6', border: '#FFADD2', badge: '🐰' },
    { bg: '#F3F0FF', border: '#D0BFFF', badge: '🐱' },
    { bg: '#FFF4E6', border: '#FFD8A8', badge: '🐻' },
    { bg: '#E6FCF5', border: '#96F2D7', badge: '🐿️' },
    { bg: '#FFF9DB', border: '#FFE066', badge: '🐶' }
  ];

  // 1. Page 1 Mascot: Pozzi the fluffy puppy-snowman (김서은's real drawing)
  function getMascotSvg() {
    return (
      '<div class="hand-drawn-wrap">' +
        '<img class="hand-drawn-img" src="' + ASSETS.mascot_pozzi + '" alt="포찌 캐릭터">' +
      '</div>'
    );
  }

  // 2. Page 1 Hand-drawn Customer Sketch in Pastel Medallion
  function getCustomerSvg(index, mood) {
    var theme = CUSTOMER_THEMES[Math.abs(index || 0) % CUSTOMER_THEMES.length];
    var isHappy = mood === 'happy';
    return (
      '<div class="hand-customer-card' + (isHappy ? ' happy' : '') + '" style="background:' + theme.bg + '; border-color:' + theme.border + ';">' +
        '<img class="hand-customer-img" src="' + ASSETS.customer_sketch + '" alt="손님 캐릭터">' +
        '<span class="hand-customer-badge">' + theme.badge + '</span>' +
        (isHappy ? '<span class="hand-customer-sparkle left">💖</span><span class="hand-customer-sparkle right">✨</span>' : '') +
      '</div>'
    );
  }

  // 3. Hand-Drawn Ingredient Icons mapped where drawn on Page 1
  function getIngredientIconHtml(itemId, fallbackEmoji) {
    if (itemId === 'lemon') {
      return '<img class="hand-ing-icon" src="' + ASSETS.ing_lemon + '" alt="레몬 조각">';
    }
    if (itemId === 'soda') {
      return '<img class="hand-ing-icon" src="' + ASSETS.ing_cider + '" alt="탄산음료(사이다)">';
    }
    if (itemId === 'dog_ice' || itemId === 'puppy_deco') {
      return '<img class="hand-ing-icon" src="' + ASSETS.ing_puppy_scoop + '" alt="강아지 아이스크림">';
    }
    return '<span>' + (fallbackEmoji || '✨') + '</span>';
  }

  // 4. Progressive Hand-Drawn Dessert Reveal Stage (no flat SVG desserts)
  function getDessertSvg(menuId, stepCount) {
    var src = ASSETS[menuId] || ASSETS.lemonade;
    var total = MAX_STEPS[menuId] || 4;

    if (stepCount === 'full' || Number(stepCount) >= total) {
      return (
        '<div class="hand-drawn-wrap layer-pop">' +
          '<img class="hand-drawn-img" src="' + src + '" alt="' + menuId + '">' +
        '</div>'
      );
    }

    var s = Math.max(0, Number(stepCount) || 0);
    var topPct = Math.max(0, Math.round((1 - s / total) * 100));
    var badges = STEP_BADGES[menuId] || [];

    var pillsHtml = '';
    for (var i = 0; i < s && i < badges.length; i++) {
      var b = badges[i];
      pillsHtml +=
        '<span class="hand-step-pill layer-pop">' +
          (b.img ? '<img src="' + b.img + '" alt="' + b.alt + '">' : b.emoji) +
        '</span>';
    }

    return (
      '<div class="hand-reveal-stage">' +
        '<img class="hand-sketch-guide" src="' + src + '" alt="' + menuId + ' 스케치">' +
        (s > 0
          ? '<img class="hand-reveal-color layer-pop" src="' + src + '" alt="' + menuId + '" style="clip-path: inset(' + topPct + '% 0 0 0); -webkit-clip-path: inset(' + topPct + '% 0 0 0);">'
          : '') +
        (pillsHtml ? '<div class="hand-step-rim">' + pillsHtml + '</div>' : '') +
      '</div>'
    );
  }

  // 5. Service Cookie Mini-Game using 김서은's Hand-Drawn Puppy & Mascot Art
  function getCookieDoughSvg(progress) {
    var p = Number(progress) || 0;
    if (p < 40) {
      return (
        '<div class="hand-cookie-stage dough-early">' +
          '<div class="cookie-bowl-ring">' +
            '<img class="cookie-raw-art" src="' + ASSETS.ing_puppy_scoop + '" alt="강아지 쿠키 반죽">' +
          '</div>' +
          '<span class="cookie-stage-tag">🥣 반죽 모으는 중...</span>' +
        '</div>'
      );
    }
    if (p < 85) {
      return (
        '<div class="hand-cookie-stage dough-mid">' +
          '<div class="cookie-tray-pad">' +
            '<img class="cookie-dough-art" src="' + ASSETS.ing_puppy_scoop + '" alt="둥근 강아지 반죽">' +
          '</div>' +
          '<span class="cookie-stage-tag">🐾 귀엽게 모양 빚는 중!</span>' +
        '</div>'
      );
    }
    return (
      '<div class="hand-cookie-stage dough-ready">' +
        '<div class="cookie-tray-pad">' +
          '<img class="cookie-dough-art" src="' + ASSETS.ing_puppy_scoop + '" alt="강아지 쿠키 1">' +
          '<img class="cookie-dough-art" src="' + ASSETS.mascot_pozzi + '" alt="포찌 쿠키 2">' +
        '</div>' +
      '</div>'
    );
  }

  function getBakedCookiesSvg(isGolden) {
    var tintCls = isGolden ? 'cookie-baked-tint golden' : 'cookie-baked-tint';
    return (
      '<div class="hand-cookie-stage baked">' +
        '<div class="cookie-plate">' +
          '<img class="' + tintCls + '" src="' + ASSETS.ing_puppy_scoop + '" alt="구운 강아지 쿠키 1">' +
          '<img class="' + tintCls + '" src="' + ASSETS.mascot_pozzi + '" alt="구운 포찌 쿠키">' +
          '<img class="' + tintCls + '" src="' + ASSETS.ing_puppy_scoop + '" alt="구운 강아지 쿠키 2">' +
        '</div>' +
        (isGolden ? '<span class="cookie-sparkle-top">✨ 🌟 ✨</span>' : '') +
      '</div>'
    );
  }

  global.PozziArt = {
    getMascotSvg: getMascotSvg,
    getCustomerSvg: getCustomerSvg,
    getIngredientIconHtml: getIngredientIconHtml,
    getDessertSvg: getDessertSvg,
    getCookieDoughSvg: getCookieDoughSvg,
    getBakedCookiesSvg: getBakedCookiesSvg
  };
})(window);
