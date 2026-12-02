(function (global) {
  'use strict';

  var INK = '#3B1F5E';

  function buildTailAuraSvg(count) {
    var total = Math.max(0, Math.min(20, Number(count) || 0));
    if (total < 2) return '';
    var out = '<svg class="fox-tail-aura" viewBox="0 0 180 165" aria-hidden="true">';
    var startAngle = -82;
    var endAngle = 82;
    var step = (endAngle - startAngle) / (total - 1);

    for (var i = 0; i < total; i++) {
      var angle = startAngle + step * i;
      var tipColor = i % 3 === 0 ? '#E9D5FF' : (i % 3 === 1 ? '#FBCFE8' : '#FEF08A');
      out +=
        '<g transform="translate(95,104) rotate(' + angle.toFixed(1) + ')">' +
          '<path d="M0,0 C-9,-28 -12,-56 0,-70 C12,-56 9,-28 0,0 Z" fill="#FFFFFF" fill-opacity="0.88" stroke="' + INK + '" stroke-width="2"/>' +
          '<path d="M-4,-52 C-2,-62 2,-62 4,-52 C2,-48 -2,-48 -4,-52 Z" fill="' + tipColor + '"/>' +
        '</g>';
    }
    out += '</svg>';
    return out;
  }

  // 1. Iaho (이아호) — uses 박지현's hand-drawn PNGs + progressive tail aura for Lv.2~20
  function getFoxSvg(tailsCount, mode) {
    var m = mode || 'walk';
    if (m === 'sleep') {
      return (
        '<div class="hand-drawn-wrap">' +
          '<img class="hand-drawn-img" src="./assets/fox_sleep.png" alt="잠자는 이아호">' +
        '</div>'
      );
    }

    var imgSrc = './assets/fox_walk.png';
    if (m === 'run') imgSrc = './assets/fox_run.png';
    else if (m === 'eat') imgSrc = './assets/fox_stand.png';

    var extra = m === 'eat' ? '<span class="hand-drawn-badge">💖</span>' : '';
    var aura = buildTailAuraSvg(tailsCount);

    return (
      '<div class="hand-drawn-wrap">' +
        aura +
        '<img class="hand-drawn-img fox-fg" src="' + imgSrc + '" alt="이아호">' +
        extra +
      '</div>'
    );
  }

  // 2. 5 Fantasy Friends — 박지현's hand-drawn PNGs
  function getFriendSvg(id, healed) {
    var map = {
      injured_dragon: { src: './assets/friend_injured_dragon.png', alt: '다친 용 친구' },
      stone_pulse: { src: './assets/friend_stone_pulse.png', alt: '스톤 펄스 친구' },
      octopus_cat: { src: './assets/friend_octopus_cat.png', alt: '문어 고양이 친구' },
      angel_dragon: { src: './assets/friend_angel_dragon.png', alt: '엔젤 드래곤' },
      love_dragon: { src: './assets/friend_love_dragon.png', alt: '러브 드래곤' },
      love_dragon_adult: { src: './assets/friend_love_dragon_adult.png', alt: '성체 러브 드래곤' }
    };
    var info = map[id] || map.love_dragon;
    var badge = healed ? '<span class="hand-drawn-badge">💖✨</span>' : '';
    return (
      '<div class="hand-drawn-wrap">' +
        '<img class="hand-drawn-img" src="' + info.src + '" alt="' + info.alt + '">' +
        badge +
      '</div>'
    );
  }

  // 3. 5 Monsters — 박지현's hand-drawn PNGs
  function getMonsterSvg(id) {
    var map = {
      ervia_gem: { src: './assets/monster_ervia_gem.png', alt: '에르비아 보석 몬스터' },
      sticker_tape: { src: './assets/monster_sticker_tape.png', alt: '스티커 테이프 몬스터' },
      starlight_dragon: { src: './assets/monster_starlight_dragon.png', alt: '별빛 드래곤' },
      star_monster: { src: './assets/monster_star.png', alt: '스타 몬스터' },
      boss_angelstar: { src: './assets/monster_boss_angelstar.png', alt: '엔젤스타 몬스터' }
    };
    var info = map[id] || map.ervia_gem;
    return (
      '<div class="hand-drawn-wrap">' +
        '<img class="hand-drawn-img" src="' + info.src + '" alt="' + info.alt + '">' +
      '</div>'
    );
  }

  // 4. Food PNGs (Apple & Meat drawn by 박지현)
  function getFoodSvg(type) {
    var src = type === 'apple' ? './assets/food_apple.png' : './assets/food_meat.png';
    var alt = type === 'apple' ? '사과' : '고기';
    return (
      '<div class="hand-drawn-wrap">' +
        '<img class="hand-drawn-img" src="' + src + '" alt="' + alt + '">' +
      '</div>'
    );
  }

  // 5. House PNG (drawn by 박지현)
  function getHouseSvg() {
    return (
      '<div class="hand-drawn-wrap">' +
        '<img class="hand-drawn-img" src="./assets/house.png" alt="포근한 집">' +
      '</div>'
    );
  }

  global.MagicArt = {
    getFoxSvg: getFoxSvg,
    getFriendSvg: getFriendSvg,
    getMonsterSvg: getMonsterSvg,
    getFoodSvg: getFoodSvg,
    getHouseSvg: getHouseSvg
  };
})(window);
