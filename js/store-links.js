(function () {
  'use strict';

  function isAndroidLike() {
    var uad = navigator.userAgentData;
    if (uad && /Android|Chrome ?OS/i.test(uad.platform || '')) return true;
    if (/Android|CrOS/i.test(navigator.userAgent)) return true;
    return /Linux/i.test(navigator.platform || '') && window.matchMedia('(pointer: coarse)').matches;
  }

  function resolve(el) {
    var steam = el.dataset.linkSteam;
    var android = el.dataset.linkAndroid;
    var url = steam && android ? (isAndroidLike() ? android : steam) : (steam || android);
    if (url) el.setAttribute('href', url);
  }

  function init() {
    document.querySelectorAll('[data-link-steam],[data-link-android]').forEach(resolve);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();