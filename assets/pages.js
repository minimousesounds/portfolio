// Сборка двух страниц: главной и страницы кейса
(function () {
  var main = document.querySelector('main'), page = document.body.dataset.page;
  function t(k, tag, cls) { return '<' + (tag || 'span') + (cls ? ' class="' + cls + '"' : '') + ' data-t="' + k + '"></' + (tag || 'span') + '>'; }
  function word(w, cls, o) { return '<svg class="nb ' + (cls || '') + '" data-ru="' + w[0] + '" data-en="' + w[1] + '"' + (o ? ' data-o' : '') + ' aria-hidden="true"></svg>'; }
  function said(w, tag) { return '<' + tag + ' class="hid" data-say-ru="' + low(w[0]) + '" data-say-en="' + low(w[1]) + '"></' + tag + '>'; }
  function low(s) { s = s.replace(/-\|/g, '-').replace(/\|/g, ' ').toLowerCase(); return s.charAt(0).toUpperCase() + s.slice(1); }
  function ink(f, bg, cls, mv) { return '<div class="bo ' + cls + '" data-f="' + f + '" data-bg="' + bg + '"' + (mv ? ' data-mv="' + mv + '"' : '') + ' aria-hidden="true"></div>'; }
  var LANG = '<div class="lang" role="group" data-label="lang"><i class="blot"></i>' + ['ru', 'en'].map(function (l) { return '<button type="button" data-lang="' + l + '" lang="' + l + '" aria-label="' + (l === 'ru' ? 'Русский' : 'English') + '">' + l.toUpperCase() + '</button>'; }).join('') + '</div>';
  var TG = 'https://t.me/astorath_the_grim', MAIL = 'mailto:minimousesounds@gmail.com';
  function link(href, k) { return '<a href="' + href + '" data-t="' + k + '"' + (/^http/.test(href) ? ' target="_blank" rel="noopener"' : '') + '></a>'; }
  var UAC = 'https://minimousesounds.github.io/portfolio-uac/';
  function deep(slug) { return '<a class="deep" data-uac="' + (slug ? '#/case/' + slug : '') + '" data-t="deep" href="' + UAC + '" target="_blank" rel="noopener"></a>'; }
  function pic(c, s) { return c.loc && c.loc.indexOf(s) >= 0 ? 'data-p="' + c.id + '/' + s + '"' : 'src="' + (/\//.test(s) ? s : 'img/' + c.id + '/' + s + '.webp') + '"'; }
  function pdf(k, t) { return '<a data-href="' + k + '" data-t="' + t + '" target="_blank"></a>'; }

  if (page === 'home') {
    main.innerHTML = '<section id="top" class="w">' +
      '<header class="top"><b data-t="where"></b><nav>' + link('#exp', 'exp.h') + pdf('resume.href', 'resume') + pdf('pdf.href', 'pdf.download') + link(TG, 'tg') + '</nav>' + LANG + '</header>' +
      '<h1 class="hid" data-say-ru="Тимур Шафигуллин" data-say-en="Timur Shafigullin"></h1>' + word(['ТИМУР', 'TIMUR'], 'n1') +
      '<div class="job">' + t('job', 'b') + t('hero.p', 'p') + '</div>' + ink('runner', 'w', 'run', '-1,0,1,0,.95') + word(['ШАФИГУЛЛИН', 'SHAFIGULLIN'], 'n2', 1) + '</section>' +
      CASES.map(function (c) {
        var href = 'case.html#' + c.id, k = c.cols ? c.c + '.lead' : c.c.replace('c', 'l'),
          scr = '<a class="scr" href="' + href + '" tabindex="-1" aria-hidden="true"><img ' + (c.cover ? pic(c, c.cover) : 'data-shot="' + c.id + '" data-i="' + (c.first || 1) + '"') + ' alt="" loading="lazy" decoding="async"></a>',
          art = ink(c.f, c.bg, 'art', c.id === 'ticket' ? '' : c.mv);
        return (c.more ? '<section id="more" class="k">' + said(['Другие работы', 'Other work'], 'h2') + word(['ДРУГИЕ|РАБОТЫ', 'MORE|WORK'], 'ttl') + t('other.p', 'p') + '</section>' : '') + '<section id="' + c.id + '" class="case ' + c.bg + '">' + said(c.w, 'h2') + word(c.w, 'ttl') +
          '<div class="tx">' + t(c.c + '.tag', 'b') + t(k, 'p') + '<a class="go" href="' + href + '" data-t="go"></a></div>' +
          (c.id === 'ticket' ? '<div class="push" data-mv="' + c.mv + '">' + art + scr + '</div>' : scr + art) + '</section>';
      }).join('') +
      '<section id="deep" class="k"><p class="boil">' + deep('') + '</p>' + t('deep.p', 'p') + '</section>' +
      '<section id="exp" class="r"><div class="pin"><div class="crowd">' + ink('bar', 'r', '') + '</div>' + word(['ОПЫТ', 'EXPERIENCE'], 'ttl') + '</div>' + said(['Опыт', 'Experience'], 'h2') +
      '<div class="papers">' + [1, 2, 3, 4].map(function (i) { return '<article class="paper">' + t('exp.' + i + '.when', 'p', 'when') + t('exp.' + i + '.title', 'h3') + t('exp.' + i + '.text', 'p') + '</article>'; }).join('') +
      '<article class="paper dark">' + t('team.h', 'h3') + '<ul>' + [1, 2, 3, 4].map(function (i) { return t('team.' + i, 'li'); }).join('') + '</ul>' + t('team.p', 'p') + '</article>' +
      '<article class="paper">' + t('skills.h', 'h3') + '<p class="skills">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return t('skills.' + i); }).join(', ') + '</p>' + t('ai.note', 'p') + '</article></div></section>' +
      '<section id="contact" class="k">' + ink('dragon', 'k', 'drag', '0,-1.1,0,-1.1,.8') + LANG + '<h2 class="hid" data-t="contact.h"></h2><nav class="boil">' + link(TG, 'tg') + link(MAIL, 'mail') + pdf('resume.href', 'resume') + pdf('pdf.href', 'pdf.download') + '</nav>' + t('contact.text', 'p', 'open') +
      '<button id="cl" type="button" data-label="claude"><img src="ink/claude.svg" alt="">' + t('claude') + '</button></section>';
  } else {
    var hash = location.hash.slice(1); if (hash === 'train') hash = 'punch';
    var i = CASES.findIndex(function (c) { return c.id === hash; }); if (i < 0) i = 0;
    var c = CASES[i], nx = CASES[(i + 1) % CASES.length], p = c.c + '.', n = 0;
    function col(h, ps) { return '<div class="col">' + t(h, 'h2') + ps.map(function (k) { return t(k, 'p'); }).join('') + '</div>'; }
    var cols = c.cols ? c.cols.map(function (x) { return col(p + x[0] + '.h', Array.from({ length: x[1] }, function (_, j) { return p + x[0] + '.p' + (j ? j + 1 : ''); })); }).join('') :
      col('w.l.problem', [p + 'problem']) + col('w.l.did', [p + 'did']) + col('w.l.res', [p + 'res']);
    var fig = c.num ? '<div class="fig">' + word([c.num, c.num]) + '<span class="hid">' + c.num + '</span>' + t(p + 'figl', 'p') + '</div>' : '';
    var facts = c.cols ? fig + '<dl>' + c.facts.map(function (f) { return '<div>' + t(p + 'm.' + f, 'dt') + t(p + f, 'dd') + '</div>'; }).join('') + '</dl>' + (c.out ? '<a class="go" href="' + c.out + '" target="_blank" rel="noopener" data-t="' + c.outT + '"></a>' : '') :
      fig + '<dl><div>' + t('w.l.role', 'dt') + t(p + 'role', 'dd') + '</div></dl>';
    var shots = c.shots ? c.shots.map(function (s) { return '<img ' + pic(c, s) + ' alt="" loading="lazy" decoding="async">'; }) :
      Array.from({ length: c.n }, function (_, j) { return '<img data-shot="' + c.id + '" data-i="' + (j + 1) + '" alt="" width="1920" height="1080" loading="' + (j ? 'lazy' : 'eager') + '" decoding="async">'; });
    document.body.className = c.bg;
    main.innerHTML = '<section id="head" class="' + c.bg + ' on-' + c.id + '"><header class="top"><a class="back" href="index.html#' + c.id + '" data-t="nav.back"></a>' + LANG + '</header>' + word(c.w, 'ttl') +
      '<h1 data-t="' + p + (c.cols ? 'lead' : 'title') + '"></h1>' + t(p + 'tag', 'b', 'tag') + ink(c.f, c.bg, 'art', c.mv) + '</section>' +
      '<section id="story" class="' + c.bg + '"><div class="cols">' + cols + '</div><div class="facts">' + facts + '</div>' +
      '<div class="wall ' + (c.shots ? 'free' : '') + '">' + shots.map(function (s) { n++; return '<button type="button" class="scr" data-n="' + n + '">' + s + '</button>'; }).join('') + '</div>' +
      '<div class="more">' + t('w.cta.h', 'h2') + (c.cols ? '' : t('deep.c', 'p') + '<p class="boil">' + deep(c.uac || c.id) + '</p>') + t(c.cols ? 'contact.text' : 'w.cta.p', 'p') + '<p class="ways">' + link(TG, 'tg') + link(MAIL, 'mail') + '</p></div></section>' +
      '<section id="next" class="' + nx.bg + '"><a href="case.html#' + nx.id + '">' + t('next', 'b') + word(nx.w, 'ttl') + '<span class="hid" data-say-ru="' + low(nx.w[0]) + '" data-say-en="' + low(nx.w[1]) + '"></span></a>' + ink(nx.f, nx.bg, 'art', nx.mv) + '</section>' +
      '<dialog id="view"><div class="pic"><img alt=""></div><footer><button type="button" data-a="-1" data-label="z.prev">&larr;</button><span class="cnt"></span><button type="button" data-a="1" data-label="z.next">&rarr;</button><button type="button" data-a="0" data-t="z.close"></button></footer></dialog>';
    addEventListener('hashchange', function () { scrollTo(0, 0); location.reload(); });
  }
})();
