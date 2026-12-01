(function (global) {
  'use strict';

  var INK = '#4A3321';

  var ASSETS = {
    mascot_baker: './assets/mascot_baker.png',
    oreo_latte: './assets/menu_oreo_latte.png',
    baguette: './assets/menu_baguette.png',
    heart_muffin: './assets/menu_heart_muffin.png',
    grape_ade: './assets/menu_grape_ade.png',
    choco_latte: './assets/menu_choco_latte.png',
    croissant: './assets/menu_croissant.png',
    strawberry_cake: './assets/menu_strawberry_cake.png',
    boba: './assets/menu_boba.png',
    hot_matcha: './assets/menu_hot_matcha.png',
    bear_cookie: './assets/menu_bear_cookie.png',
    pudding: './assets/menu_pudding.png',
    blue_lemonade: './assets/menu_blue_lemonade.png'
  };

  function getAssetPath(key) {
    return ASSETS[key] || ASSETS.mascot_baker;
  }

  function getImageHtml(key, altText, extraClass) {
    var src = getAssetPath(key);
    var cls = extraClass ? ' class="' + extraClass + '"' : '';
    return '<img' + cls + ' src="' + src + '" alt="' + (altText || key) + '">';
  }

  // 8 Diverse Customers honoring 한윤아's "손님은 다양한 모습으로 해주세요" + Page 1 cat (> <)
  var CUSTOMERS = [
    { name: '나비 (고양이 손님)', type: 'cat', fill: '#F8FAFC', inner: '#FBCFE8', shirt: '#FDE047', cheek: '#FDA4AF' },
    { name: '토순이 (핑크 토끼)', type: 'rabbit', fill: '#FFF1F2', inner: '#FECDD3', shirt: '#FB7185', cheek: '#FB7185' },
    { name: '곰돌이 (달콤 베어)', type: 'bear', fill: '#D97706', inner: '#FDE68A', shirt: '#60A5FA', cheek: '#F87171' },
    { name: '다람이 (다람쥐)', type: 'squirrel', fill: '#B45309', inner: '#FEF3C7', shirt: '#4ADE80', cheek: '#FB923C' },
    { name: '삐약이 (노란 병아리)', type: 'chick', fill: '#FEF08A', inner: '#FACC15', shirt: '#F97316', cheek: '#FB7185' },
    { name: '여울이 (보라 여우)', type: 'fox', fill: '#E9D5FF', inner: '#C084FC', shirt: '#A855F7', cheek: '#F472B6' },
    { name: '판다 (대나무 팬)', type: 'panda', fill: '#FFFFFF', inner: '#1E293B', shirt: '#22C55E', cheek: '#FDA4AF' },
    { name: '콩이 (시바 강아지)', type: 'shiba', fill: '#FCD34D', inner: '#FEF3C7', shirt: '#EF4444', cheek: '#F87171' }
  ];

  function getCustomerMeta(index) {
    return CUSTOMERS[Math.abs(index || 0) % CUSTOMERS.length];
  }

  function getCustomerSvg(index, mood) {
    var c = getCustomerMeta(index);
    var isHappy = mood === 'happy';
    var ears = '';
    var extraFace = '';

    if (c.type === 'cat') {
      ears =
        '<polygon points="24,48 30,14 52,32" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<polygon points="29,42 33,22 46,33" fill="' + c.inner + '"/>' +
        '<polygon points="96,48 90,14 68,32" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<polygon points="91,42 87,22 74,33" fill="' + c.inner + '"/>';
      extraFace =
        '<line x1="22" y1="60" x2="34" y2="62" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>' +
        '<line x1="22" y1="68" x2="34" y2="67" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>' +
        '<line x1="98" y1="60" x2="86" y2="62" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>' +
        '<line x1="98" y1="68" x2="86" y2="67" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>';
    } else if (c.type === 'rabbit') {
      ears =
        '<ellipse cx="42" cy="22" rx="10" ry="20" transform="rotate(-10 42 22)" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<ellipse cx="42" cy="22" rx="5" ry="13" transform="rotate(-10 42 22)" fill="' + c.inner + '"/>' +
        '<ellipse cx="78" cy="22" rx="10" ry="20" transform="rotate(10 78 22)" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<ellipse cx="78" cy="22" rx="5" ry="13" transform="rotate(10 78 22)" fill="' + c.inner + '"/>';
    } else if (c.type === 'chick') {
      ears =
        '<path d="M56,28 Q60,10 68,26 Q76,14 72,30" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    } else if (c.type === 'fox' || c.type === 'shiba') {
      ears =
        '<polygon points="24,46 28,12 52,32" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<polygon points="30,41 32,20 46,32" fill="' + c.inner + '"/>' +
        '<polygon points="96,46 92,12 68,32" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<polygon points="90,41 88,20 74,32" fill="' + c.inner + '"/>';
    } else if (c.type === 'panda') {
      ears =
        '<circle cx="32" cy="30" r="12" fill="#1E293B" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="88" cy="30" r="12" fill="#1E293B" stroke="' + INK + '" stroke-width="3"/>';
      extraFace =
        '<ellipse cx="45" cy="56" rx="9" ry="7" transform="rotate(-15 45 56)" fill="#1E293B"/>' +
        '<ellipse cx="75" cy="56" rx="9" ry="7" transform="rotate(15 75 56)" fill="#1E293B"/>';
    } else {
      ears =
        '<circle cx="32" cy="32" r="12" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="32" cy="32" r="6" fill="' + c.inner + '"/>' +
        '<circle cx="88" cy="32" r="12" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="88" cy="32" r="6" fill="' + c.inner + '"/>';
    }

    var eyeColor = c.type === 'panda' ? '#FFFFFF' : INK;
    var eyes = isHappy
      ? '<path d="M38,57 Q44,49 50,57" fill="none" stroke="' + eyeColor + '" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M70,57 Q76,49 82,57" fill="none" stroke="' + eyeColor + '" stroke-width="3.2" stroke-linecap="round"/>'
      : (c.type === 'cat'
        ? '<polyline points="38,51 47,56 38,61" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<polyline points="82,51 73,56 82,61" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
        : '<circle cx="44" cy="56" r="4" fill="' + eyeColor + '"/><circle cx="43" cy="54.5" r="1.3" fill="#FFF"/>' +
          '<circle cx="76" cy="56" r="4" fill="' + eyeColor + '"/><circle cx="75" cy="54.5" r="1.3" fill="#FFF"/>');

    var nose = c.type === 'chick'
      ? '<polygon points="56,60 64,60 60,67" fill="#F97316" stroke="' + INK + '" stroke-width="2"/>'
      : '<ellipse cx="60" cy="63" rx="3.5" ry="2.4" fill="' + INK + '"/>';

    var mouth = isHappy
      ? '<path d="M51,70 Q60,82 69,70 Z" fill="#FB7185" stroke="' + INK + '" stroke-width="2.2"/>'
      : '<path d="M53,70 Q60,76 67,70" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>';

    var sparkles = isHappy ? '<text x="8" y="30" font-size="16">💛</text><text x="95" y="28" font-size="16">✨</text>' : '';

    return (
      '<svg viewBox="0 0 120 120" width="100%" height="100%" aria-label="' + c.name + '">' +
        ears +
        '<path d="M30,115 C34,90 86,90 90,115 Z" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="60" cy="60" r="32" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3"/>' +
        extraFace +
        '<ellipse cx="38" cy="66" rx="5.5" ry="3.2" fill="' + c.cheek + '" opacity="0.72"/>' +
        '<ellipse cx="82" cy="66" rx="5.5" ry="3.2" fill="' + c.cheek + '" opacity="0.72"/>' +
        eyes + nose + mouth + sparkles +
      '</svg>'
    );
  }

  global.BakeryArt = {
    getAssetPath: getAssetPath,
    getImageHtml: getImageHtml,
    getCustomerMeta: getCustomerMeta,
    getCustomerSvg: getCustomerSvg
  };
})(window);
