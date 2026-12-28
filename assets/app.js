// Язык, движение, щелчки, просмотр экранов
(function () {
  var root = document.documentElement, L = window.LETTERS, still = L.still, S = window.STRINGS, page = document.body.dataset.page;
  function $(s, e) { return (e || document).querySelector(s); }
  function all(s, e) { return [].slice.call((e || document).querySelectorAll(s)); }
  // на телефоне адресная строка то прячется, то выезжает и меняет высоту окна. Высоту разделов закрепляем и пересчитываем только при повороте экрана
  var touch = matchMedia('(pointer:coarse)').matches, VH = innerHeight, VW = innerWidth;
  function size() { VH = innerHeight; VW = innerWidth; if (touch && VH > 200) root.style.setProperty('--H', VH + 'px'); }
  size(); addEventListener('resize', function () { if (!touch || innerWidth !== VW || VH < 200) size(); });
  var NS = 'http://www.w3.org/2000/svg', words = all('.nb'), lang = '';

  // дрожащий текст: три фильтра по очереди
  var f = document.createElementNS(NS, 'svg'); f.setAttribute('width', 0); f.setAttribute('height', 0); f.style.position = 'absolute'; f.setAttribute('aria-hidden', 'true');
  f.innerHTML = [3, 10, 17].map(function (seed, i) { return '<filter id="w' + i + '" x="-2%" y="-10%" width="104%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="' + seed + '"/><feDisplacementMap in="SourceGraphic" scale="4.5" xChannelSelector="R" yChannelSelector="G"/></filter>'; }).join('');
  document.body.prepend(f);

  /* Язык */
  function src(im, l) { return 'img/cases/' + (l === 'en' ? 'en/' : '') + im.dataset.shot + '-' + im.dataset.i + '.jpg'; }
  function seen(e) { var r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0; }
  function apply(l) {
    lang = l; root.lang = l; var T = S[l];
    all('[data-t]').forEach(function (e) { var v = T[e.dataset.t]; if (v == null) console.error('нет текста', l, e.dataset.t); e.textContent = v || ''; });
    all('[data-href]').forEach(function (e) { e.href = T[e.dataset.href]; });
    all('[data-uac]').forEach(function (e) { e.href = 'https://minimousesounds.github.io/portfolio-uac/?lang=' + l + e.dataset.uac; });
    all('[data-label]').forEach(function (e) { e.setAttribute('aria-label', T[e.dataset.label]); });
    all('[data-say-ru]').forEach(function (e) { e.textContent = e.dataset[l === 'ru' ? 'sayRu' : 'sayEn']; });
    all('img[data-shot]').forEach(function (im) { im.src = src(im, l); im.alt = T.alt + ' ' + im.dataset.i; });
    all('.scr[data-n]').forEach(function (b) { b.setAttribute('aria-label', T['z.open'] + ' ' + b.dataset.n); });
    all('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l); });
    words.forEach(function (w) { var v = w.dataset[l]; if (w._w === v) return; w._w = v; var on = w._d; L.write(w, v); if (on) L.draw(w, 0); });
    if (page === 'home') { document.title = T['hero.title']; $('meta[name=description]').content = T['meta.desc']; }
    else { var h = $('#head h1'); document.title = h.textContent.replace(/\.$/, '') + ', ' + (l === 'ru' ? 'Тимур Шафигуллин' : 'Timur Shafigullin'); }
  }
  // язык при первом открытии: из России и стран СНГ русский, из любой другой страны английский. Страна видна по часовому поясу. Грузия не в СНГ, там решает язык браузера
  function home() {
    var z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { }
    if (/^(Europe\/(Moscow|Kaliningrad|Samara|Saratov|Ulyanovsk|Astrakhan|Volgograd|Kirov|Simferopol|Minsk|Chisinau|Tiraspol)|Asia\/(Yekaterinburg|Omsk|Novosibirsk|Barnaul|Tomsk|Novokuznetsk|Krasnoyarsk|Irkutsk|Chita|Yakutsk|Khandyga|Vladivostok|Ust-Nera|Magadan|Sakhalin|Srednekolymsk|Kamchatka|Anadyr|Almaty|Qyzylorda|Qostanay|Kostanay|Aqtobe|Aqtau|Atyrau|Oral|Bishkek|Dushanbe|Tashkent|Samarkand|Yerevan|Baku|Ashgabat|Ashkhabad)|W-SU)$/.test(z)) return 'ru';
    if (!z || /^(UTC|GMT|Etc\/|Asia\/Tbilisi)/.test(z)) return /^(ru|be|uk|kk|tt|ky|hy|az|uz|tg)\b/.test(navigator.language || '') ? 'ru' : 'en';
    return 'en';
  }
  var first = /[?&]lang=(ru|en)/.exec(location.search), saved = null;
  try { if (first) sessionStorage.setItem('lang', first[1]); saved = sessionStorage.getItem('lang') || localStorage.getItem('lang'); } catch (e) { }
  apply(first ? first[1] : saved === 'ru' || saved === 'en' ? saved : home());

  // край кляксы: круг, который неровно растёт и пускает потёки
  function blot(x, y) {
    var R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 1.45, n = 90, ph = [0, 1, 2, 3, 4].map(function () { return Math.random() * 6.28; }), out = [], k, i;
    for (k = 0; k <= 10; k++) {
      var q = k / 10, pts = []; for (i = 0; i < n; i++) {
        var a = i / n * 6.283, w = .16 * Math.sin(a * 3 + ph[0] + q) + .1 * Math.sin(a * 7 + ph[1] - q * 2) + .06 * Math.sin(a * 13 + ph[2]) + .05 * Math.pow(Math.max(0, Math.sin(a * 9 + ph[3] + q)), 6) * 3;
        var r = R * q * (1 + w * (1 - q * .45)); pts.push((x + Math.cos(a) * r).toFixed(1) + 'px ' + (y + Math.sin(a) * r).toFixed(1) + 'px');
      } out.push('polygon(' + pts.join(',') + ')');
    } return { clipPath: out };
  }
  var busy = false;
  function wave(x, y, ms, change) {
    var v = document.startViewTransition(change);
    return v.ready.then(function () { root.animate(blot(x, y), { duration: ms, easing: 'cubic-bezier(.45,.05,.55,.95)', pseudoElement: '::view-transition-new(root)', fill: 'both' }); return v.finished; });
  }
  function speak(l, x, y) {
    if (busy || l === lang) return; try { localStorage.setItem('lang', l); sessionStorage.setItem('lang', l); } catch (e) { }
    if (!document.startViewTransition || still) { apply(l); return; }
    busy = true;
    // сначала подгружаем видимые экраны на новом языке, чтобы под кляксой не мелькали пустые места
    var pics = all('img[data-shot]').filter(seen).map(function (im) { var p = new Image(); p.src = src(im, l); return p.decode().catch(function () { }); });
    Promise.race([Promise.all(pics), new Promise(function (r) { setTimeout(r, 700); })]).then(function () {
      return wave(x, y, 850, function () { root.classList.add('neg'); INK.neg(true); apply(l); INK.now(); });
    }).then(function () { return wave(x, y, 700, function () { root.classList.remove('neg'); INK.neg(false); INK.now(); }); })
      .catch(function (e) { console.error(e); root.classList.remove('neg'); INK.neg(false); if (lang !== l) apply(l); }).then(function () { busy = false; });
  }
  all('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { var r = b.getBoundingClientRect(); speak(b.dataset.lang, r.left + r.width / 2, r.top + r.height / 2); }); });
  all('[data-lang]').forEach(function (b) { b.addEventListener('pointerenter', function () { all('img[data-shot]').filter(seen).forEach(function (im) { new Image().src = src(im, b.dataset.lang); }); }); });

  /* Буквы и разделы */
  all('[data-f]').forEach(INK.mount);
  var secs = all('section');
  secs.forEach(function (s) {
    new IntersectionObserver(function (e) { s._on = e[0].isIntersecting; if (s._on && s.id !== 'top') all('.nb', s).forEach(function (w) { L.draw(w, 900, 200); }); }, { rootMargin: '-10% 0px' }).observe(s);
  });
  if (page === 'home') { L.draw($('.n1'), 900, 200); L.draw($('.n2'), 1500, 900); }
  var beat = 0, shaky = all('.boil,.job b');
  if (!still) setInterval(function () {
    if (document.hidden || busy) return; beat = (beat + 1) % 3;
    shaky.forEach(function (e) { if (e.closest('section')._on) e.style.filter = 'url(#w' + beat + ')'; });
    words.forEach(function (w) { if (w._d === 2 && w.closest('section')._on) L.boil(w, 1 + beat); });
  }, 140);

  // неровный край листов бумаги
  all('.paper').forEach(function (p, i) {
    function r(k) { var v = Math.sin((i + 1) * 91.7 + k * 47.3) * 43758.5; return v - Math.floor(v); }
    var a = [], k, n = 16; for (k = 0; k <= n; k++) a.push([k / n * 100, r(k) * 9]); for (k = 1; k < n; k++) a.push([-1, k / n * 100, r(k + 30) * 6]); for (k = n; k >= 0; k--) a.push([k / n * 100, r(k + 60) * 9, 1]); for (k = n - 1; k > 0; k--) a.push([-2, k / n * 100, r(k + 90) * 6]);
    p.style.clipPath = 'polygon(' + a.map(function (q) { return q[0] === -1 ? 'calc(100% - ' + q[2].toFixed(1) + 'px) ' + q[1] + '%' : q[0] === -2 ? q[2].toFixed(1) + 'px ' + q[1] + '%' : q[2] ? q[0] + '% calc(100% - ' + q[1].toFixed(1) + 'px)' : q[0] + '% ' + q[1].toFixed(1) + 'px'; }).join(',') + ')';
  });

  /* Рисунки въезжают и стоят, а когда раздел уходит, уезжают. data-mv: откуда x,y, куда x,y (доли экрана), секунды */
  var movers = all('[data-mv]').map(function (e) { return { e: e, s: e.closest('section'), m: e.dataset.mv.split(',').map(Number), q: 0, side: 1, on: false, run: e.classList.contains('run') }; });
  var crowd = $('.crowd'), exp = $('#exp'), last = 0, hot = 0, fire = 0, lastSp = 0;
  function tf(e, v) { if (e._t !== v) { e._t = v; e.style.transform = v; } }
  function frame(n) {
    requestAnimationFrame(frame); var dt = Math.min(.05, (n - last) / 1000); last = n; if (busy) return;
    movers.forEach(function (o) {
      var r = o.s.getBoundingClientRect(), H = VH; if (touch && o.q >= 1) return; if (r.bottom < -H * .5 || r.top > H * 1.5) { if (o.q) { o.q = 0; o.on = false; } return; }
      var v = (Math.min(H, r.bottom) - Math.max(0, r.top)) / Math.min(H, r.height), go = n > 350 && (touch ? o.on || v > .3 : v > (o.on ? .4 : .5)); if (go !== o.on) { o.on = go; if (go && o.q <= 0) o.side = 1; if (!go && o.q >= 1) o.side = r.top > 0 ? 1 : 2; }
      o.q = still ? 1 : Math.max(0, Math.min(1, o.q + (go ? dt : -dt * 1.5) / o.m[4])); var e = Math.pow(1 - o.q, 3), k = o.side === 2 ? 2 : 0; if (o.side === 2 && go && o.q >= 1) o.side = 1;
      var hop = o.run && o.q > 0 && o.q < 1 ? -Math.abs(Math.sin(o.q * 13)) * 30 * (1 - o.q) : 0;
      tf(o.e, e < .0005 ? 'none' : 'translate(' + (o.m[k] * e * innerWidth).toFixed(1) + 'px,' + (o.m[k + 1] * e * H + hop).toFixed(1) + 'px)');
    });
    if (exp && exp._on && !still) { var z = Math.max(0, Math.min(1, -exp.getBoundingClientRect().top / VH)); tf(crowd, 'translateY(' + (-z * .04 * VH).toFixed(1) + 'px) scale(' + (1.7 - z * .66).toFixed(4) + ')'); }
    if (hot || fire > .01) breathe(n);
    INK.frame(n, dt);
  }
  requestAnimationFrame(frame);

  /* Логотип Claude: дракон становится оранжевым и выдыхает искры туда, куда смотрит */
  var cl = $('#cl'), tap;
  function breathe(n) {
    fire += (hot - fire) * .09; if (!hot && fire < .01) fire = 0; INK.fire(fire); if (!hot || still || fire < .35 || n - lastSp < 55) return; lastSp = n;
    var sec = $('#contact'), a = sec.getBoundingClientRect(), d = $('.drag').getBoundingClientRect(), k0 = d.width / 1280, x = d.left - a.left + 510 * k0, y = d.top - a.top + 285 * k0, g = (38 + (Math.random() + Math.random() - 1) * 17) * Math.PI / 180, l = innerHeight * (.55 + Math.random() * .5), z = .5 + Math.random() * 1.5, m = new Image(); m.src = 'ink/claude.svg'; m.alt = ''; m.className = 'sp'; sec.appendChild(m);
    function at(k, sc, ro) { return 'translate(' + (x - 15 + Math.cos(g) * l * k).toFixed(0) + 'px,' + (y - 15 + Math.sin(g) * l * k + k * k * l * .05).toFixed(0) + 'px) scale(' + sc + ') rotate(' + ro + 'deg)'; }
    m.animate([{ transform: at(0, .15, 0), opacity: 1 }, { transform: at(.55, z, 150), opacity: 1, offset: .5 }, { transform: at(1, z * .5, 320), opacity: 0 }], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.15,.6,.5,1)' }).onfinish = function () { m.remove(); };
  }
  if (cl) {
    var heat = function (v) { hot = v; cl.classList.toggle('on', !!v); };
    cl.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') heat(1); }); cl.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') heat(0); });
    cl.addEventListener('focus', function () { if (cl.matches(':focus-visible')) heat(1); }); cl.addEventListener('blur', function () { heat(0); });
    cl.addEventListener('click', function () { heat(1); clearTimeout(tap); tap = setTimeout(function () { if (!cl.matches(':hover')) heat(0); }, 3500); });
  }

  /* Щелчок мимо ссылок: «pew» */
  addEventListener('click', function (e) {
    if (e.target.closest('a,button,dialog') || String(getSelection())) return; var i = new Image(), r = Math.random() * 50 - 25, s = e.target.closest('section'); i.src = 'ink/pew' + (1 + Math.floor(Math.random() * 3)) + '.webp'; i.className = 'pw'; i.alt = ''; i.style.left = e.pageX - 65 + 'px'; i.style.top = e.pageY - 40 + 'px';
    if (s && s.classList.contains('r') && !e.target.closest('.paper')) i.style.filter = 'brightness(0) invert(1)'; document.body.appendChild(i);
    i.animate([{ transform: 'scale(.2) rotate(' + r + 'deg)' }, { transform: 'scale(1.15) rotate(' + r + 'deg)', offset: .2 }, { transform: 'scale(1) rotate(' + r + 'deg)', offset: .75, opacity: 1 }, { transform: 'translateY(-40px) scale(.9) rotate(' + r + 'deg)', opacity: 0 }], { duration: still ? 1 : 900 }).onfinish = function () { i.remove(); };
  });

  /* Просмотр экрана во весь размер */
  var dlg = $('#view'), pics = all('.wall img'), at = 0;
  if (dlg) {
    var big = $('.pic img', dlg), pic = $('.pic', dlg);
    var show = function (i) { at = (i + pics.length) % pics.length; pic.classList.remove('full'); big.src = pics[at].getAttribute('src'); big.alt = pics[at].alt; $('.cnt', dlg).textContent = at + 1 + ' / ' + pics.length; pic.scrollTop = 0; };
    all('.wall .scr').forEach(function (b, i) { b.addEventListener('click', function () { show(i); dlg.showModal(); }); });
    dlg.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b) { if (b.dataset.a === '0') dlg.close(); else show(at + +b.dataset.a); } else if (e.target === big) pic.classList.toggle('full'); else if (!e.target.closest('footer')) dlg.close(); });
    dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });
    dlg.addEventListener('close', function () { all('.wall .scr')[at].focus({ preventScroll: true }); });
  }

  // разделы собраны скриптом, поэтому к якорю прокручиваем сами
  if (page === 'home' && location.hash.length > 1) { var to = document.getElementById(location.hash.slice(1)); if (to) to.scrollIntoView(); }
})();
