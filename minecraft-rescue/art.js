(function (global) {
  'use strict';

  var ASSETS = {
    turtle: './assets/animal_turtle.png',
    nemo: './assets/animal_nemo.png',
    crab: './assets/animal_crab.png',
    bronze: './assets/rank_bronze.png',
    silver: './assets/rank_silver.png',
    gold: './assets/rank_gold.png',
    platinum: './assets/rank_platinum.png',
    diamond: './assets/rank_diamond.png',
    onyx: './assets/rank_onyx.png',
    nemesis: './assets/rank_nemesis.png'
  };

  var loadedImages = {};
  var isPreloaded = false;

  function getAssetPath(key) {
    return ASSETS[key] || ASSETS.turtle;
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

  global.McArt = {
    getAssetPath: getAssetPath,
    getImageHtml: getImageHtml,
    getLoadedImages: getLoadedImages,
    preloadAll: preloadAll
  };
})(window);
