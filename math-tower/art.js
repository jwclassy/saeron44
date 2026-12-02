(function (global) {
  'use strict';

  var ASSETS = {
    tower: './assets/scene_tower.png',
    knight: './assets/hero_knight.png',
    stairs: './assets/scene_stairs.png',
    rooftop: './assets/scene_rooftop.png',
    moon: './assets/moon_sketch.png'
  };

  function getImageHtml(key, altText, extraClass) {
    var src = ASSETS[key] || ASSETS.knight;
    var cls = extraClass ? ' class="' + extraClass + '"' : '';
    return '<img' + cls + ' src="' + src + '" alt="' + (altText || key) + '">';
  }

  global.MathTowerArt = {
    ASSETS: ASSETS,
    getImageHtml: getImageHtml
  };
})(window);
