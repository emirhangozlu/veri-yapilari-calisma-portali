import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SOURCE_CANDIDATES = [
  path.resolve(ROOT, 'VERI_YAPILARI_KAYNAK_PAKETI', '02_CIKMIS_SORULAR', 'orijinal_gorseller'),
  path.resolve(ROOT, '..', 'veri-yapilari-portali', 'VERI_YAPILARI_KAYNAK_PAKETI', '02_CIKMIS_SORULAR', 'orijinal_gorseller'),
];

const SRC_DIR = SOURCE_CANDIDATES.find((dir) => fs.existsSync(dir));
if (!SRC_DIR) {
  console.error('Kaynak gorsel klasoru bulunamadi:', SOURCE_CANDIDATES);
  process.exit(1);
}

const OUT_FILE = path.resolve(ROOT, 'src', 'generated', 'examImages.ts');
fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else if (/\.(jpg|jpeg|png|webp)$/i.test(entry.name)) {
      results.push(full);
    }
  }
  return results.sort();
}

const files = walk(SRC_DIR);
const entries = [];
let totalRaw = 0;
let totalOpt = 0;

for (const filePath of files) {
  const relKey = path.relative(SRC_DIR, filePath).split(path.sep).join('/');
  const rawBuf = fs.readFileSync(filePath);
  totalRaw += rawBuf.length;

  const optBuf = await sharp(rawBuf)
    .rotate()
    .resize({ width: 1400, withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer();

  totalOpt += optBuf.length;
  const dataUri = `data:image/jpeg;base64,${optBuf.toString('base64')}`;
  entries.push(`  ${JSON.stringify(relKey)}: ${JSON.stringify(dataUri)},`);
}

const content = `// Otomatik uretildi: scripts/prepare.mjs (${files.length} fotograf)
export const EXAM_IMAGES: Record<string, string> = {
${entries.join('\n')}
};

export const EXAM_IMAGE_COUNT = ${files.length};
`;

fs.writeFileSync(OUT_FILE, content, 'utf8');
console.log(
  `[prepare] ${files.length} fotograf optimize edildi: ${(totalRaw / 1024 / 1024).toFixed(2)} MB -> ${(totalOpt / 1024 / 1024).toFixed(2)} MB`
);
