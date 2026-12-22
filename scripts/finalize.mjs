import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const srcHtml = path.resolve(ROOT, 'dist', 'index.html');
const destHtml = path.resolve(ROOT, 'VeriYapilariPortali.html');

if (!fs.existsSync(srcHtml)) {
  console.error('dist/index.html bulunamadi.');
  process.exit(1);
}

fs.copyFileSync(srcHtml, destHtml);
const stats = fs.statSync(destHtml);
console.log(
  `[finalize] VeriYapilariPortali.html olusturuldu (${(stats.size / 1024 / 1024).toFixed(2)} MB)`
);
