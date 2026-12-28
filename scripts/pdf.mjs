// Собирает PDF портфолио из тех же текстов и экранов, что на сайте.
// Запуск: node scripts/pdf.mjs   (KEEP_HTML=<папка> сохраняет промежуточные страницы для проверки)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const site = 'https://minimousesounds.github.io/portfolio/';

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/strings.js'), 'utf8'), ctx);
const STRINGS = ctx.window.STRINGS;

// сколько экранов у кейса и какая цифра под ним берётся из work.html, чтобы не повторять это здесь
const work = fs.readFileSync(path.join(root, 'work.html'), 'utf8');
const cases = work.split('<article').slice(1).map((a) => ({
  shot: a.match(/class="thumbs rv" data-shot="(\w+)"/)[1],
  n: +a.match(/data-n="(\d+)"/)[1],
  fig: a.match(/<p class="fig rv">.*?data-to="(\d+)"/s)[1],
}));

// перед какими кейсами на странице стоит заголовок группы
const groupAt = {};
let seen = 0;
for (const m of work.matchAll(/<article|class="wgroup" id="(g\d)"/g)) { if (m[1]) groupAt[seen] = m[1]; else seen++; }

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const css = `
@page { size: 1600px 900px; margin: 0; }
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
html, body { margin: 0; background: #0e0e0e; color: #f2f2ee; font: 400 18px/1.5 Inter, "Segoe UI", system-ui, sans-serif; }
a { color: inherit; text-decoration: none; }
img { display: block; }
.page { width: 1600px; height: 899px; overflow: hidden; break-after: page; padding: 64px 72px; position: relative; }
.page:last-child { break-after: auto; }
.no { position: absolute; right: 72px; bottom: 24px; color: #9a9a94; font-size: 14px; }
.tag { color: #ffcc00; font-size: 15px; letter-spacing: .1em; text-transform: uppercase; margin: 0 0 16px; }
.muted { color: #9a9a94; }
h1 { font-size: 80px; line-height: 1.04; letter-spacing: -.02em; margin: 0 0 32px; max-width: 1100px; }
h2 { font-size: 34px; line-height: 1.12; letter-spacing: -.01em; margin: 0 0 24px; }
h3 { font-size: 20px; margin: 0; }
p { margin: 0 0 16px; }
.lead { font-size: 24px; max-width: 900px; color: #9a9a94; margin-bottom: 24px; }
.contacts { display: flex; gap: 48px; position: absolute; left: 72px; bottom: 72px; font-size: 20px; }
.contacts b { display: block; color: #9a9a94; font-weight: 400; font-size: 15px; margin-bottom: 4px; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; }
.job { border-top: 1px solid #2a2a2a; padding: 12px 0; }
.job p { margin: 4px 0 0; color: #9a9a94; font-size: 16px; }
.job .when { color: #ffcc00; font-size: 14px; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; padding: 0; margin: 0 0 40px; }
.chips li { border: 1px solid #2a2a2a; padding: 4px 14px; font-size: 16px; }
.toc { list-style: none; padding: 0; margin: 0; }
.toc li { display: grid; grid-template-columns: 48px 1fr; border-top: 1px solid #2a2a2a; padding: 9px 0; }
.toc .g { display: block; border: 0; padding: 14px 0 6px; color: #9a9a94; font-size: 15px; }
.toc .g:first-child { padding-top: 0; }
.toc h3 { font-size: 19px; line-height: 1.3; }
.toc b { color: #ffcc00; }
.toc span { display: block; color: #9a9a94; font-size: 15px; font-weight: 400; }
.case { display: grid; grid-template-columns: 560px 1fr; gap: 56px; }
.case dt { color: #ffcc00; font-size: 13px; letter-spacing: .1em; text-transform: uppercase; }
.case dd { margin: 4px 0 18px; font-size: 17px; line-height: 1.45; }
.case dl { margin: 0; }
.main img { width: 840px; height: 472.5px; border-radius: 14px; border: 1px solid #2a2a2a; }
.fig { display: flex; align-items: baseline; gap: 20px; margin-top: 32px; }
.fig b { font-size: 88px; line-height: 1; color: #ffcc00; letter-spacing: -.03em; }
.fig span { color: #9a9a94; max-width: 360px; }
.screens { padding: 24px 40px 48px; display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; align-content: center; }
.screens img { border-radius: 10px; border: 1px solid #2a2a2a; width: 720px; height: 405px; }
.screens.one img { width: 1456px; height: 819px; }
.screens h3 { position: absolute; left: 72px; bottom: 16px; font-size: 14px; font-weight: 400; color: #9a9a94; }
`;

function build(lang) {
  const t = (k) => {
    if (!(k in STRINGS[lang])) throw new Error('нет строки ' + lang + ' ' + k);
    return esc(STRINGS[lang][k]);
  };
  const img = (c, i) => `<img src="assets/img/cases/${lang === 'en' ? 'en/' : ''}${c.shot}-${i}.jpg" alt="">`;
  const contacts = `<div class="contacts">
    <a href="https://t.me/astorath_the_grim"><b>Telegram</b>@astorath_the_grim</a>
    <a href="mailto:minimousesounds@gmail.com"><b>${t('contact.mail')}</b>minimousesounds@gmail.com</a>
    <a href="${site}?lang=${lang}"><b>${t('pdf.site')}</b>minimousesounds.github.io/portfolio</a>
  </div>`;
  const pages = [];

  pages.push(`<p class="tag">${t('pdf.tag')}</p><h1>${t('hero.title').replace(/ \/ /g, '\u00a0/\u00a0')}</h1>
    <p class="lead">${t('hero.sub')}</p><p class="lead">${t('ai.note')} ${t('contact.text')}</p>${contacts}`);

  pages.push(`<div class="cols"><div>
      <p class="tag">${t('cases.h')}</p>
      <ul class="toc">${cases.map((c, i) => `${groupAt[i] ? `<li class="g">${t(groupAt[i] + '.h')}</li>` : ''}<li><b>0${i + 1}</b><h3>${t(`c${i + 1}.title`)}<span>${t(`l${i + 1}`)}</span></h3></li>`).join('')}</ul>
    </div><div>
      <p class="tag">${t('team.h')}</p>
      <ul class="chips">${[1, 2, 3, 4].map((i) => `<li>${t('team.' + i)}</li>`).join('')}</ul>
      <p class="tag">${t('exp.h')}</p>
      ${[1, 2, 3, 4].map((i) => `<div class="job"><div class="when">${t(`exp.${i}.when`)}</div><h3>${t(`exp.${i}.title`)}</h3><p>${t(`exp.${i}.text`)}</p></div>`).join('')}
    </div></div>`);

  cases.forEach((c, i) => {
    const k = 'c' + (i + 1);
    pages.push(`<div class="case"><div>
        <p class="tag">0${i + 1} &nbsp; ${t(k + '.tag')}</p><h2>${t(k + '.title')}</h2>
        <dl>${['problem', 'role', 'did', 'res'].map((f) => `<dt>${t('w.l.' + f)}</dt><dd>${t(k + '.' + f)}</dd>`).join('')}</dl>
      </div><div class="main">${img(c, 1)}<div class="fig"><b>${c.fig}</b><span>${t(k + '.figl')}</span></div></div></div>`);
    // остальные экраны по четыре на страницу
    for (let from = 2; from <= c.n; from += 4) {
      const list = [];
      for (let s = from; s < from + 4 && s <= c.n; s++) list.push(img(c, s));
      pages.push({ cls: 'screens' + (list.length === 1 ? ' one' : ''), body: list.join('') + `<h3>${t(k + '.title')}</h3>` });
    }
  });

  pages.push(`<p class="tag">${t('other.h')}</p><h2>${t('pdf.other')}</h2>
    <p class="lead">${t('w.cta.p')}</p>${contacts}`);

  const total = pages.length;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><base href="${pathToFileURL(root).href}/">
<title>${t('hero.title')}</title><style>${css}</style></head><body>
${pages.map((p, i) => {
    const cls = typeof p === 'string' ? '' : ' ' + p.cls;
    const body = typeof p === 'string' ? p : p.body;
    return `<section class="page${cls}">${body}<div class="no">${i + 1} / ${total}</div></section>`;
  }).join('\n')}
</body></html>`;
}

const tmp = process.env.KEEP_HTML || fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-pdf-'));
fs.mkdirSync(tmp, { recursive: true });
for (const lang of ['ru', 'en']) {
  const html = path.join(tmp, `portfolio-${lang}.html`);
  fs.writeFileSync(html, build(lang));
  const target = path.join(root, 'pdf', `Timur-Shafigullin-Portfolio-${lang.toUpperCase()}.pdf`);
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--allow-file-access-from-files',
    '--virtual-time-budget=10000', `--print-to-pdf=${target}`, pathToFileURL(html).href], { stdio: 'inherit' });
  console.log('written', target, (fs.statSync(target).size / 1e6).toFixed(1) + ' MB');
}
