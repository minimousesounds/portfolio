// Кейсы по порядку. bg: фон (w белый, r красный, k чёрный), f: рисунок, w: рисованное название [ru, en], n: сколько экранов, num: крупная цифра
window.CASES = [
  { id: 'ticket', c: 'c1', bg: 'r', f: 'orc', w: ['ТИКЕТ', 'TICKET'], n: 6, num: '4', mv: '-1,0,1,0,.8' },
  { id: 'map', uac: 'project-map', c: 'c2', bg: 'w', f: 'fisher', w: ['КАРТА|ПРОЕКТА', 'PROJECT|MAP'], n: 6, num: '3', mv: '.8,0,.8,0,.9' },
  { id: 'autotests', c: 'c3', bg: 'k', f: 'crew', w: ['АВТОТЕСТЫ', 'AUTOTESTS'], n: 5, num: '20', mv: '0,.8,0,.8,.7' },
  { id: 'wiki', c: 'c4', bg: 'r', f: 'scholar', w: ['ВИКИ', 'WIKI'], n: 6, num: '7', mv: '0,1,.7,0,.8' },
  { id: 'admin', c: 'c5', bg: 'w', f: 'guard', w: ['АДМИНКА', 'ADMIN'], n: 5, num: '4', mv: '.6,0,.6,0,.7' },
  { id: 'system', uac: 'design-system', c: 'c6', bg: 'r', f: 'parts', w: ['ДИЗАЙН-|СИСТЕМА', 'DESIGN|SYSTEM'], n: 6, first: 4, num: '401', mv: '-.6,0,0,-1.1,.7' },
  { id: 'panel', uac: 'operator-panel', c: 'c7', bg: 'w', f: 'mech', w: ['ПУЛЬТ', 'PANEL'], n: 7, num: '8', mv: '0,1.1,.6,0,.8' },
  { id: 'chatbot', c: 'c8', bg: 'k', f: 'cosmo', w: ['ЧАТ-БОТ', 'CHATBOT'], n: 8, num: '3', mv: '.2,-1.1,.2,-1.1,1' },
  { id: 'kama', c: 'kama', bg: 'r', f: 'worker', w: ['КАМА-|ФИЛЬТР', 'KAMA|FILTER'], mv: '-.7,0,-.7,0,.8',
    cols: [['task', 1], ['design', 1], ['build', 1]], facts: ['role', 'year', 'tools'], out: 'https://kama-filtr.ru', outT: 'kama.live',
    cover: 'img/kama/cover.webp', shots: ['live-home', 'live-product', 'home-desktop', 'catalog-desktop', 'product-desktop', 'checkout-desktop', 'mobile-set'] },
  { id: 'train', c: 'train', bg: 'w', f: 'boss', w: ['TRAIN', 'TRAIN'], mv: '1.1,0,0,1.1,.7',
    cols: [['task', 1], ['req', 2], ['system', 3], ['scen', 2], ['result', 1]], facts: ['role', 'year', 'tools'], out: 'train-prototype/index.html', outT: 'train.proto',
    cover: 'img/train/cover.webp', shots: ['screen-01', 'screen-02', 'screen-04', 'screen-05', 'screen-06', 'screen-03', 'screen-07'] }
];
(function (S) {
  var ru = {
    'job': 'продуктовый дизайнер', 'hero.p': 'Шесть лет делаю веб и мобильные приложения. Больше двух лет я единственный дизайнер трекера задач для команд.',
    'where': 'Набережные Челны, работаю удалённо', 'go': 'Открыть кейс', 'next': 'Следующий кейс', 'tg': 'Телеграм', 'mail': 'Почта', 'lang': 'Язык',
    'claude': 'Сайт собран вместе с Claude', 'kama.tag': 'Дизайн и разработка', 'train.tag': 'Свой проект', 'skip': 'Все экраны', 'alt': 'Экран', 'deep': 'Глянуть поподробнее', 'deep.p': 'Есть второй сайт для тех, кто сам делает дизайн. Там восемь кейсов разобраны по шагам, со схемами и компонентами.', 'deep.c': 'На втором сайте этот кейс разобран по шагам, со схемами и компонентами.'
  }, en = {
    'job': 'product designer', 'hero.p': 'Six years of web and mobile apps. For more than two years I have been the only designer of a task tracker for teams.',
    'where': 'Naberezhnye Chelny, Russia, working remotely', 'go': 'Open the case', 'next': 'Next case', 'tg': 'Telegram', 'mail': 'Email', 'lang': 'Language',
    'claude': 'Built together with Claude', 'kama.tag': 'Design and development', 'train.tag': 'My own project', 'skip': 'All screens', 'alt': 'Screen', 'deep': 'Take a closer look', 'deep.p': 'There is a second site for people who design interfaces themselves. It walks through eight cases step by step, with diagrams and components.', 'deep.c': 'The second site walks through this case step by step, with diagrams and components.'
  };
  for (var k in ru) { S.ru[k] = ru[k]; S.en[k] = en[k]; }
})(window.STRINGS);
