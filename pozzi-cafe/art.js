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
    rainbow_tteok: './assets/menu_rainbow_tteok.png'
  };

  var MAX_STEPS = {
    lemonade: 5,
    choco_cake: 4,
    matcha_latte: 4,
    baseball_cake: 4,
    mango_bingsu: 4,
    rainbow_tteok: 4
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
