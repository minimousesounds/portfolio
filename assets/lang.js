// Язык выбираем до отрисовки страницы: от него зависят и тексты, и цвета. Русская версия обычная, английская в негативе
(function () {
  // язык при первом открытии: из России и стран СНГ русский, из любой другой страны английский. Страна видна по часовому поясу. Грузия не в СНГ, там решает язык браузера
  function home() {
    var z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { }
    if (/^(Europe\/(Moscow|Kaliningrad|Samara|Saratov|Ulyanovsk|Astrakhan|Volgograd|Kirov|Simferopol|Minsk|Chisinau|Tiraspol)|Asia\/(Yekaterinburg|Omsk|Novosibirsk|Barnaul|Tomsk|Novokuznetsk|Krasnoyarsk|Irkutsk|Chita|Yakutsk|Khandyga|Vladivostok|Ust-Nera|Magadan|Sakhalin|Srednekolymsk|Kamchatka|Anadyr|Almaty|Qyzylorda|Qostanay|Kostanay|Aqtobe|Aqtau|Atyrau|Oral|Bishkek|Dushanbe|Tashkent|Samarkand|Yerevan|Baku|Ashgabat|Ashkhabad)|W-SU)$/.test(z)) return 'ru';
    if (!z || /^(UTC|GMT|Etc\/|Asia\/Tbilisi)/.test(z)) return /^(ru|be|uk|kk|tt|ky|hy|az|uz|tg)\b/.test(navigator.language || '') ? 'ru' : 'en';
    return 'en';
  }
  var first = /[?&]lang=(ru|en)/.exec(location.search), saved = null;
  try { if (first) sessionStorage.setItem('lang', first[1]); saved = sessionStorage.getItem('lang') || localStorage.getItem('lang'); } catch (e) { }
  window.LANG = first ? first[1] : saved === 'ru' || saved === 'en' ? saved : home();
  document.documentElement.lang = LANG; document.documentElement.classList.toggle('neg', LANG === 'en');
})();
