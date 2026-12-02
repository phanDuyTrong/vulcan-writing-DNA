// Builds by-purpose/<TYPE - Purpose>/<Sub-purpose>/<DNA name>/ from the new DNAs.
// Usage: node scripts/build-by-purpose.mjs [path/to/Slide-DNA-Viewer]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const viewer = path.resolve(process.argv[2] || path.join(root, '..', 'Slide-DNA-Viewer'));
const newDnaDir = path.join(viewer, 'new-dna');
const imagesDir = path.join(root, 'images', 'new');
const outDir = path.join(root, 'by-purpose');

const PURPOSE_NAMES = {
  RPT: 'Inform / Report', DEC: 'Management Decision', INV: 'Investment Pitch',
  PRD: 'Product Proposal', SAL: 'Sales / Client Pitch', TRW: 'Training (Worker)',
  EDU: 'Education (Student)', ALN: 'Internal Alignment', MKT: 'External Marketing / Brand',
};

// filesystem-safe: no / \ : * ? " < > | and no trailing dots/spaces
const safe = s => String(s).replace(/\s*\(candidate\)/gi, '').replace(/[\/\\:*?"<>|]+/g, ' - ')
  .replace(/\s+/g, ' ').replace(/[. ]+$/, '').trim();

const purposes = JSON.parse(fs.readFileSync(path.join(newDnaDir, 'purposes.json'), 'utf8'));
const slugs = fs.readdirSync(newDnaDir, { withFileTypes: true })
  .filter(d => d.isDirectory() && !d.name.startsWith('_') && fs.existsSync(path.join(newDnaDir, d.name, 'cover.jpg')))
  .map(d => d.name);

fs.rmSync(outDir, { recursive: true, force: true });
const counts = {};
const used = new Set();

function uniqueDir(parent, name, slug) {
  let dir = path.join(parent, name);
  if (used.has(dir)) dir = path.join(parent, `${name} (${slug})`);
  used.add(dir);
  return dir;
}

function copyImages(slug, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const f of ['cover.jpg', 'sheet.jpg']) {
    const src = [path.join(imagesDir, slug, f), path.join(newDnaDir, slug, f)].find(p => fs.existsSync(p));
    if (src) fs.copyFileSync(src, path.join(dest, f));
  }
}

for (const slug of slugs) {
  const p = purposes[slug];
  let dest;
  if (p) {
    const purposeName = `${p.type} - ${safe(PURPOSE_NAMES[p.type] || p.type)}`;
    const sub = safe(p.subtype || 'No sub-purpose');
    dest = uniqueDir(path.join(outDir, purposeName, sub), safe(p.name || slug), slug);
    counts[`${purposeName} / ${sub}`] = (counts[`${purposeName} / ${sub}`] || 0) + 1;
  } else {
    dest = uniqueDir(path.join(outDir, '_Unassigned'), safe(slug), slug);
    counts['_Unassigned'] = (counts['_Unassigned'] || 0) + 1;
  }
  copyImages(slug, dest);
}

console.log(`DNAs: ${slugs.length}`);
for (const k of Object.keys(counts).sort()) console.log(`${String(counts[k]).padStart(3)}  ${k}`);
