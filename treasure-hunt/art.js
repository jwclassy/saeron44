(function (global) {
  'use strict';

  var ASSETS = {
    hero: './assets/hero.png',
    hero_crown: './assets/hero_crown.png',
    chest: './assets/chest.png',
    gem: './assets/gem.png',
    sword: './assets/sword.png',
    ker: './assets/char_ker.png',
    devil_boy: './assets/char_devil_boy.png',
    kera: './assets/char_kera.png',
    hayangi: './assets/char_hayangi.png',
    suho: './assets/char_suho.png',
    dragon: './assets/char_dragon.png'
  };

  function getAssetPath(key) {
    return ASSETS[key] || ASSETS.hero;
  }

  function getImageHtml(key, altText, extraClass) {
    var src = getAssetPath(key);
    var cls = extraClass ? ' class="' + extraClass + '"' : '';
    return '<img' + cls + ' src="' + src + '" alt="' + (altText || key) + '">';
  }

  global.TreasureArt = {
    getAssetPath: getAssetPath,
    getImageHtml: getImageHtml
  };
})(window);
