(function () {
  var KEY = 'lang';
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(l) { try { localStorage.setItem(KEY, l); } catch (e) {} }
  function initial() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'ru' || q === 'en') return q;
    var s = stored();
    if (s === 'ru' || s === 'en') return s;
    return (navigator.language || '').toLowerCase().indexOf('ru') === 0 ? 'ru' : 'en';
  }
  function apply(lang) {
    var dict = window.STRINGS[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = el.getAttribute('data-i18n');
      if (v.indexOf(':') > -1) {
        var p = v.split(':');
        el.setAttribute(p[0], dict[p[1]]);
      } else {
        el.textContent = dict[v];
      }
    });
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-btn') === lang));
    });
    save(lang);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang-btn]');
    if (b) apply(b.getAttribute('data-lang-btn'));
  });
  apply(initial());
})();
