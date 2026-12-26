(function () {
  var COUNT = {};
  document.querySelectorAll('.thumbs').forEach(function (t) { COUNT[t.dataset.shot] = +t.dataset.n; });

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ru'; }
  function src(name, i) { return 'assets/img/cases/' + (lang() === 'en' ? 'en/' : '') + name + '-' + i + '.jpg'; }
  function T(key) { return window.STRINGS[lang()][key]; }
  function title(name) {
    var box = document.querySelector('.thumbs[data-shot="' + name + '"]');
    var h = box && box.closest('.wcase').querySelector('h2');
    return h ? h.textContent : '';
  }

  // Миниатюры всех экранов кейса
  document.querySelectorAll('.thumbs').forEach(function (box) {
    for (var i = 1; i <= +box.dataset.n; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      var img = document.createElement('img');
      img.loading = 'lazy';
      img.alt = '';
      img.width = 1920;
      img.height = 1080;
      img.dataset.shot = box.dataset.shot;
      img.dataset.i = i;
      b.appendChild(img);
      box.appendChild(b);
    }
  });

  // Картинки меняются вместе с языком
  function refresh() {
    document.querySelectorAll('img[data-shot]').forEach(function (img) {
      var s = src(img.dataset.shot, img.dataset.i);
      if (img.getAttribute('src') !== s) img.setAttribute('src', s);
    });
    document.querySelectorAll('.thumbs button').forEach(function (b) {
      var i = b.firstChild.dataset.i;
      b.setAttribute('aria-label', T('z.open') + ' ' + i);
    });
  }
  new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  refresh();

  if (!document.querySelector('.thumbs')) return;

  // Просмотр экрана во весь размер
  var dlg = document.createElement('dialog');
  dlg.className = 'zoom';
  dlg.innerHTML = '<header><span class="name"></span><button type="button" data-a="close"></button></header>' +
    '<div class="view"><img alt=""></div>' +
    '<footer><button type="button" data-a="prev">&larr;</button><span class="count"></span><button type="button" data-a="next">&rarr;</button></footer>';
  document.body.appendChild(dlg);
  var view = dlg.querySelector('.view'), big = view.querySelector('img'), cur = { name: '', i: 1 };

  function show(i) {
    var n = COUNT[cur.name];
    cur.i = (i - 1 + n) % n + 1;
    view.classList.remove('full');
    big.src = src(cur.name, cur.i);
    big.alt = title(cur.name) + ', ' + cur.i + '/' + n;
    dlg.querySelector('.name').textContent = title(cur.name);
    dlg.querySelector('.count').textContent = cur.i + ' / ' + n;
  }
  function open(name, i) {
    cur.name = name;
    dlg.querySelector('[data-a="close"]').textContent = T('z.close');
    dlg.querySelector('[data-a="prev"]').setAttribute('aria-label', T('z.prev'));
    dlg.querySelector('[data-a="next"]').setAttribute('aria-label', T('z.next'));
    show(i);
    dlg.showModal();
    document.documentElement.style.overflow = 'hidden';
  }
  dlg.addEventListener('close', function () { document.documentElement.style.overflow = ''; });

  document.addEventListener('click', function (e) {
    var a = e.target.closest('.zoom [data-a]');
    if (a) {
      if (a.dataset.a === 'close') dlg.close();
      else show(cur.i + (a.dataset.a === 'next' ? 1 : -1));
      return;
    }
    if (e.target === big) { view.classList.toggle('full'); return; }
    var t = e.target.closest('.thumbs button');
    var img = t ? t.firstChild : e.target.closest('.shot img[data-shot]');
    if (img) open(img.dataset.shot, +img.dataset.i);
  });
  document.addEventListener('keydown', function (e) {
    if (!dlg.open) return;
    if (e.key === 'ArrowRight') show(cur.i + 1);
    if (e.key === 'ArrowLeft') show(cur.i - 1);
  });
})();
