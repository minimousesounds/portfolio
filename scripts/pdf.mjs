import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const base = process.env.BASE_URL || 'http://localhost:3340';
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const pages = ['index.html', 'case/kama-filter.html', 'case/train.html', 'case/chatbot-old.html'];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-pdf-'));

for (const lang of ['ru', 'en']) {
  const parts = [];
  pages.forEach((p, i) => {
    const out = path.join(tmp, `${lang}-${i}.pdf`);
    execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer',
      '--virtual-time-budget=8000', `--print-to-pdf=${out}`, `${base}/${p}?lang=${lang}`], { stdio: 'inherit' });
    parts.push(out);
  });
  const target = path.join(root, 'pdf', `Timur-Shafigullin-Portfolio-${lang.toUpperCase()}.pdf`);
  const py = `
import sys, pypdf
w = pypdf.PdfWriter()
for f in sys.argv[2:]:
    for pg in pypdf.PdfReader(f).pages: w.add_page(pg)
w.write(sys.argv[1])
print(len(w.pages), 'pages')`;
  execFileSync('python', ['-I', '-c', py, target, ...parts], { stdio: 'inherit' });
  console.log('written', target, (fs.statSync(target).size / 1e6).toFixed(1) + ' MB');
}
