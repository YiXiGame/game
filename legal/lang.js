/* Inline language switch: English is the default for all App Store listings. */
(function () {
  var blocks = document.querySelectorAll('[data-lang]');
  var buttons = document.querySelectorAll('.lang-switch button');
  function pick(lang) {
    lang = lang === 'zh' ? 'zh' : 'en';
    blocks.forEach(function (b) { b.hidden = b.getAttribute('data-lang') !== lang; });
    buttons.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-set') === lang); });
    document.querySelectorAll('[data-en][data-zh]').forEach(function (n) {
      n.textContent = n.getAttribute(lang === 'zh' ? 'data-zh' : 'data-en');
    });
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    try { localStorage.setItem('policy_lang', lang); } catch (e) {}
    try {
      var u = new URL(location.href);
      u.searchParams.set('lang', lang);
      history.replaceState(null, '', u.toString());
    } catch (e) {}
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () { pick(b.getAttribute('data-set')); });
  });
  var q = null;
  try { q = new URL(location.href).searchParams.get('lang'); } catch (e) {}
  var saved = null;
  try { saved = localStorage.getItem('policy_lang'); } catch (e) {}
  var sys = (navigator.language || '').toLowerCase();
  pick(q || saved || (sys.indexOf('zh') === 0 ? 'zh' : 'en'));
})();
