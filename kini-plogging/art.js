(function (global) {
  'use strict';

  var ASSETS = {
    kini_stand: './assets/kini_stand.png',
    kini_happy: './assets/kini_happy.png',
    kini_cry: './assets/kini_cry.png',
    trash_bottle_can: './assets/trash_bottle_can.png',
    trash_cig: './assets/trash_cig.png',
    trash_pet: './assets/trash_pet.png',
    trash_cap: './assets/trash_cap.png',
    trash_milk: './assets/trash_milk.png',
    trash_bag: './assets/trash_bag.png',
    trash_hotpack: './assets/trash_hotpack.png',
    trash_glove: './assets/trash_glove.png',
    trash_straw: './assets/trash_straw.png',
    trash_exam: './assets/trash_exam.png',
    trash_candy: './assets/trash_candy.png',
    trash_chopsticks: './assets/trash_chopsticks.png',
    trash_poopbag: './assets/trash_poopbag.png',
    trash_burger: './assets/trash_burger.png'
  };

  var loadedImages = {};
  var isPreloaded = false;

  function getAssetPath(key) {
    return ASSETS[key] || ASSETS.kini_stand;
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

  global.KiniArt = {
    getAssetPath: getAssetPath,
    getImageHtml: getImageHtml,
    getLoadedImages: getLoadedImages,
    preloadAll: preloadAll
  };
})(window);
