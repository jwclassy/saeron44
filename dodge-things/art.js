(function (global) {
  'use strict';

  var ASSETS = {
    char_normal: './assets/char_normal.png',
    char_boy: './assets/char_boy.png',
    char_girl: './assets/char_girl.png',
    char_lab: './assets/char_lab.png',
    char_nemo: './assets/char_nemo.png',
    char_olive: './assets/char_olive.png',
    proj_can: './assets/proj_can.png',
    proj_paper: './assets/proj_paper.png',
    proj_cig: './assets/proj_cig.png',
    proj_game: './assets/proj_game.png',
    proj_cloud: './assets/proj_cloud.png',
    boss_cloud: './assets/boss_cloud.png',
    boss_hug: './assets/boss_hug.png',
    boss_final: './assets/boss_final.png'
  };

  var loadedImages = {};
  var isPreloaded = false;

  function getAssetPath(key) {
    return ASSETS[key] || ASSETS.char_normal;
  }

  function getImageHtml(key, altText, extraClass) {
    var src = getAssetPath(key);
    var cls = extraClass ? ' class="' + extraClass + '"' : '';
    return '<img' + cls + ' src="' + src + '" alt="' + (altText || key) + '">';
  }

  function getLoadedImages() {
    return loadedImages;
  }

  function preloadAll(onReady) {
    var keys = Object.keys(ASSETS);
    if (isPreloaded) {
      if (typeof onReady === 'function') onReady(loadedImages);
      return;
    }

    var remaining = keys.length;
    function markDone() {
      remaining--;
      if (remaining <= 0) {
        isPreloaded = true;
        if (typeof onReady === 'function') onReady(loadedImages);
      }
    }

    keys.forEach(function (key) {
      var img = new Image();
      img.onload = function () {
        loadedImages[key] = img;
        markDone();
      };
      img.onerror = function () {
        markDone();
      };
      img.src = ASSETS[key];
      loadedImages[key] = img;
    });
  }

  global.DodgeArt = {
    getAssetPath: getAssetPath,
    getImageHtml: getImageHtml,
    getLoadedImages: getLoadedImages,
    preloadAll: preloadAll
  };
})(window);
