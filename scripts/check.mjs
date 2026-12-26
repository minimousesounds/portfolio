import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '..');
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/strings.js'), 'utf8'), ctx);
const S = ctx.window.STRINGS;
let errors = 0;
const fail = (m) => { console.error('FAIL:', m); errors++; };

const ru = Object.keys(S.ru), en = Object.keys(S.en);
for (const k of ru) if (!(k in S.en)) fail(`нет EN для ${k}`);
for (const k of en) if (!(k in S.ru)) fail(`нет RU для ${k}`);
for (const k of ru) if (!S.ru[k].trim() || !S.en[k]?.trim()) fail(`пустой текст ${k}`);

const pages = ['index.html', 'work.html', ...fs.readdirSync(path.join(root, 'case')).map((f) => 'case/' + f)];
for (const p of pages) {
  const html = fs.readFileSync(path.join(root, p), 'utf8');
  for (const m of html.matchAll(/data-i18n(?:-attr)?="([^"]+)"/g)) {
    const key = m[1].includes(':') ? m[1].split(':')[1] : m[1];
    if (!(key in S.ru)) fail(`${p}: ключ ${key} не определён`);
  }
  for (const m of html.matchAll(/(?:src|href)="(?!https?:|mailto:|tg:|#)([^"]+)"/g)) {
    const file = path.join(root, path.dirname(p), m[1].split('#')[0]);
    if (!fs.existsSync(file)) fail(`${p}: файла нет ${m[1]}`);
  }
}
if (errors) { console.error(`${errors} ошибок`); process.exit(1); }
console.log(`OK: ${ru.length} ключей, ${pages.length} страниц`);
