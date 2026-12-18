return new Promise(function (resolve) {
  var PLP_PATH = 'led-profile-fuer-led-streifen';
  var path = decodeURIComponent(location.pathname).replace(/^\/+|\/+$/g, '').toLowerCase();
  if (path === PLP_PATH) return resolve(true);

  function hasSection() {
    var names = document.querySelectorAll('.k2p-cross-selling-name');
    for (var i = 0; i < names.length; i++) {
      if (/passende led-streifen/i.test(names[i].textContent)) return true;
    }
    return false;
  }

  var waited = 0;
  (function check() {
    if (hasSection()) return resolve(true);
    if (document.readyState !== 'loading' || waited >= 8000) return resolve(hasSection());
    waited += 100;
    setTimeout(check, 100);
  })();
});