(function (global) {
  'use strict';

  var ASSETS = {
    logo_lemon: './assets/logo_lemon.png',
    sign_title: './assets/sign_title.png',
    latte: './assets/menu_latte.png',
    latte_whip: './assets/menu_latte_whip.png',
    ade: './assets/menu_ade.png',
    smoothie: './assets/menu_smoothie.png',
    cake: './assets/menu_cake.png',
    pipi: './assets/customer_pipi.png',
    chichi: './assets/customer_chichi.png'
  };

  var loadedImages = {};
  var isPreloaded = false;

  function getAssetPath(key) {
    return ASSETS[key] || ASSETS.logo_lemon;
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

  global.LemonArt = {
    getAssetPath: getAssetPath,
    getImageHtml: getImageHtml,
    getLoadedImages: getLoadedImages,
    preloadAll: preloadAll
  };
})(window);
