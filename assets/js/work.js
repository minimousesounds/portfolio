(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;
  if (!('IntersectionObserver' in window) || reduce) {
    document.querySelectorAll('.num').forEach(function (n) { n.textContent = (n.dataset.to || '') + (n.dataset.suffix || ''); });
    return;
  }
  root.classList.add('js');

  // Появление блоков с небольшой задержкой по порядку внутри родителя
  document.querySelectorAll('.wtext, .whero, .stats, .wvisual, .wcta').forEach(function (g) {
    g.querySelectorAll(':scope .rv, :scope > .rv').forEach(function (el, i) { el.style.setProperty('--d', (i * 0.08) + 's'); });
  });

  function countUp(el) {
    var from = parseFloat(el.dataset.from || '0');
    var to = parseFloat(el.dataset.to);
    var suffix = el.dataset.suffix || '';
    var t0 = null, dur = 1400;
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (to - from) * e) + (p === 1 ? suffix : '');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      el.classList.add('in');
      el.querySelectorAll('.shot').forEach(function (sh) { sh.classList.add('in'); });
      el.querySelectorAll('.num').forEach(countUp);
      if (el.classList.contains('num')) countUp(el);
      io.unobserve(el);
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv, .wvisual').forEach(function (el) { io.observe(el); });

  // Полоса прогресса
  var bar = document.querySelector('.progress i');
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    if (bar && max > 0) bar.style.transform = 'scaleX(' + (h.scrollTop / max) + ')';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Точки справа показывают текущий кейс
  var links = {};
  document.querySelectorAll('.dots a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var io2 = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        Object.keys(links).forEach(function (k) { links[k].classList.toggle('on', k === en.target.id); });
      }
    });
  }, { threshold: 0.35 });
  document.querySelectorAll('.wcase').forEach(function (c) { io2.observe(c); });

  // Лёгкий наклон картинки за курсором, только для мыши
  if (matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.shot').forEach(function (s) {
      var img = s.querySelector('img');
      s.addEventListener('mousemove', function (e) {
        var r = s.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        img.style.transform = 'scale(1.03) translate(' + (-x * 14) + 'px,' + (-y * 10) + 'px)';
      });
      s.addEventListener('mouseleave', function () { img.style.transform = ''; });
    });
  }
})();
