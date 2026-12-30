// Кейсы по порядку: три главных, потом остальные (more: перед этим кейсом стоит раздел «Другие работы»). bg: фон (w белый, r красный, k чёрный), f: рисунок, w: рисованное название [ru, en], n: сколько экранов, num: крупная цифра, loc: картинки со своим вариантом на английском
window.CASES = [
  { id: 'ticket', c: 'c1', bg: 'r', f: 'orc', w: ['ТИКЕТ', 'TICKET'], n: 6, num: '2', mv: '-1,0,1,0,.8' },
  { id: 'punch', c: 'punch', bg: 'w', f: 'boss', w: ['PUNCH', 'PUNCH'], num: '17', mv: '1.1,0,0,1.1,.7',
    cols: [['task', 1], ['ai', 3], ['voice', 3], ['system', 2], ['result', 2]], facts: ['role', 'year', 'tools'],
    cover: 'cover', shots: ['build-1', 'build-2', 'build-3', 'build-4', 'icons', 'tiles', 'dark'], loc: ['cover', 'build-1', 'build-2', 'build-3', 'build-4', 'dark'] },
  { id: 'kama', c: 'kama', bg: 'r', f: 'worker', w: ['КАМА-|ФИЛЬТР', 'KAMA|FILTER'], mv: '-.7,0,-.7,0,.8',
    cols: [['task', 1], ['design', 1], ['build', 1]], facts: ['role', 'year', 'tools'], out: 'https://kama-filtr.ru', outT: 'kama.live',
    cover: 'img/kama/cover.webp', shots: ['live-home', 'live-product', 'home-desktop', 'catalog-desktop', 'product-desktop', 'checkout-desktop', 'mobile-set'] },
  { id: 'map', more: 1, uac: 'project-map', c: 'c2', bg: 'w', f: 'fisher', w: ['КАРТА|ПРОЕКТА', 'PROJECT|MAP'], n: 6, num: '3', mv: '.8,0,.8,0,.9' },
  { id: 'autotests', c: 'c3', bg: 'k', f: 'crew', w: ['АВТОТЕСТЫ', 'AUTOTESTS'], n: 5, num: '20', mv: '0,.8,0,.8,.7' },
  { id: 'wiki', c: 'c4', bg: 'r', f: 'scholar', w: ['ВИКИ', 'WIKI'], n: 6, num: '7', mv: '0,1,.7,0,.8' },
  { id: 'admin', c: 'c5', bg: 'w', f: 'guard', w: ['АДМИНКА', 'ADMIN'], n: 5, num: '1', mv: '.6,0,.6,0,.7' },
  { id: 'system', uac: 'design-system', c: 'c6', bg: 'r', f: 'parts', w: ['ДИЗАЙН-|СИСТЕМА', 'DESIGN|SYSTEM'], n: 6, first: 4, num: '30', mv: '-.6,0,0,-1.1,.7' },
  { id: 'chatbot', c: 'c8', bg: 'k', f: 'cosmo', w: ['ЧАТ-БОТ', 'CHATBOT'], n: 8, num: '3', mv: '.2,-1.1,.2,-1.1,1' },
  { id: 'panel', uac: 'operator-panel', c: 'c7', bg: 'w', f: 'mech', w: ['ПУЛЬТ', 'PANEL'], n: 7, num: '8', mv: '0,1.1,.6,0,.8' }
];
(function (S) {
  var ru = {
    'job': 'продуктовый дизайнер', 'hero.p': 'Шесть лет делаю веб и мобильные приложения. Больше двух лет я единственный дизайнер трекера задач. С ИИ довожу идеи до рабочих сборок.',
    'where': 'Набережные Челны, работаю удалённо', 'go': 'Открыть кейс', 'next': 'Следующий кейс', 'tg': 'Телеграм', 'mail': 'Почта', 'lang': 'Язык',
    'claude': 'Сайт собран вместе с Claude', 'kama.tag': 'Дизайн и разработка', 'punch.tag': 'Свой проект, собран с ИИ', 'skip': 'Все экраны', 'alt': 'Экран', 'deep': 'Глянуть поподробнее', 'deep.p': 'Есть второй сайт для тех, кто сам делает дизайн. Там восемь кейсов разобраны по шагам, со схемами и компонентами.', 'deep.c': 'На втором сайте этот кейс разобран по шагам, со схемами и компонентами.'
  }, en = {
    'job': 'product designer', 'hero.p': 'Six years of web and mobile apps. For more than two years I have been the only designer of a task tracker. With AI I take ideas to working builds.',
    'where': 'Naberezhnye Chelny, Russia, working remotely', 'go': 'Open the case', 'next': 'Next case', 'tg': 'Telegram', 'mail': 'Email', 'lang': 'Language',
    'claude': 'Built together with Claude', 'kama.tag': 'Design and development', 'punch.tag': 'My own project, built with AI', 'skip': 'All screens', 'alt': 'Screen', 'deep': 'Take a closer look', 'deep.p': 'There is a second site for people who design interfaces themselves. It walks through eight cases step by step, with diagrams and components.', 'deep.c': 'The second site walks through this case step by step, with diagrams and components.'
  };
  for (var k in ru) { S.ru[k] = ru[k]; S.en[k] = en[k]; }
})(window.STRINGS);
