import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const topicsDir = path.resolve(ROOT, 'src', 'data', 'topics');
const htmlPath = path.resolve(ROOT, 'VeriYapilariPortali.html');
const imagesFile = path.resolve(ROOT, 'src', 'generated', 'examImages.ts');

let javaUtilHits = 0;
let ternaryHits = 0;
const topicFiles = fs
  .readdirSync(topicsDir)
  .filter((f) => /^topic\d+\.ts$/.test(f))
  .sort();

const codeBlockRegex = /code:\s*`([\s\S]*?)`/g;

for (const file of topicFiles) {
  const src = fs.readFileSync(path.join(topicsDir, file), 'utf8');
  let match;
  while ((match = codeBlockRegex.exec(src)) !== null) {
    const code = match[1];
    if (/java\.util\./.test(code)) {
      javaUtilHits++;
      console.error(`[FAIL] java.util.* bulundu: ${file}`);
    }
    // Check for Java ternary ? : outside strings/comments
    const cleaned = code.replace(/\/\/.*$/gm, '').replace(/"[^"]*"/g, '""');
    if (/\?[^?]*:/.test(cleaned)) {
      ternaryHits++;
      console.error(`[FAIL] Ternary ?: bulundu: ${file}`);
    }
  }
}

const html = fs.existsSync(htmlPath) ? fs.readFileSync(htmlPath, 'utf8') : '';
const extLinkRegex = /<(?:script[^>]+src|link[^>]+href)\s*=\s*["']https?:\/\//gi;
const extLinks = (html.match(extLinkRegex) || []).length;

const imgSrc = fs.existsSync(imagesFile) ? fs.readFileSync(imagesFile, 'utf8') : '';
const imgCountMatch = imgSrc.match(/EXAM_IMAGE_COUNT\s*=\s*(\d+)/);
const imgCount = imgCountMatch ? Number(imgCountMatch[1]) : 0;

const sizeMB = fs.existsSync(htmlPath) ? (fs.statSync(htmlPath).size / 1024 / 1024).toFixed(2) : '0';

console.log('=== FINAL KALITE KONTROLU ===');
console.log(`Konu dosyasi     : ${topicFiles.length}/11`);
console.log(`java.util.*      : ${javaUtilHits}`);
console.log(`Sikisik ?:       : ${ternaryHits}`);
console.log(`Dis script/link  : ${extLinks}`);
console.log(`Inline fotograf  : ${imgCount}/27`);
console.log(`Final HTML boyut : ${sizeMB} MB`);

if (topicFiles.length !== 11 || javaUtilHits > 0 || ternaryHits > 0 || extLinks > 0 || imgCount !== 27) {
  process.exit(1);
}
console.log('TUM KONTROLLER BASARILI!');
