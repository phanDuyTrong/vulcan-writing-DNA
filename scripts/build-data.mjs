// Regenerate src/data.json + images/ from the Vulcan workspace.
// Usage: node scripts/build-data.mjs [path/to/Slide-DNA-Viewer] [path/to/types-catalog.md]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const viewer = path.resolve(process.argv[2] || path.join(root, '..', 'Slide-DNA-Viewer'));
const catalogPath = process.argv[3] || path.join(os.homedir(), '.claude/skills/slide-dna/references/types-catalog.md');
const MAX_COVER_W = 1920;

// ---- catalog: purposes + sub-purposes
const PURPOSE_NAMES = { RPT: 'Inform / Report', DEC: 'Management Decision', INV: 'Investment Pitch', PRD: 'Product Proposal', SAL: 'Sales / Client Pitch', TRW: 'Training (Worker)', EDU: 'Education (Student)', ALN: 'Internal Alignment', MKT: 'External Marketing / Brand' };
const subs = {}; let cur = null;
for (const line of fs.readFileSync(catalogPath, 'utf8').split('## Slide skeleton')[0].split('\n')) {
  const m = line.match(/^\|\s*([A-Z]{3})\s*\|[^|]*\|\s*([^|]+?)\s*\|/);
  if (m && PURPOSE_NAMES[m[1]] && m[2] !== 'Subtype') (subs[m[1]] ||= []).push(m[2].replace(/\s*\(candidate\)/, ''));
}
const purposes = Object.keys(PURPOSE_NAMES).map(code => ({ code, name: PURPOSE_NAMES[code], subs: subs[code] || [] }));

const words = t => new Set((t || '').toLowerCase().match(/[a-z]+/g) || []);
function matchSub(code, text) {
  const list = subs[code] || []; if (!text) return '';
  const exact = list.find(x => x.toLowerCase() === text.toLowerCase()); if (exact) return exact;
  const w = words(text); let best = '', bs = 0;
  for (const x of list) { const sc = [...words(x)].filter(t => w.has(t)).length; if (sc > bs) { bs = sc; best = x; } }
  return best;
}

// ---- images
function copyImg(src, dst, maxW) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
  if (maxW) {
    const out = execFileSync('sips', ['-g', 'pixelWidth', dst]).toString();
    const w = +out.match(/pixelWidth:\s*(\d+)/)[1];
    if (w > maxW) execFileSync('sips', ['--resampleWidth', String(maxW), '-s', 'formatOptions', '85', dst], { stdio: 'ignore' });
  }
}
fs.rmSync(path.join(root, 'images'), { recursive: true, force: true });

// ---- originals
const html = fs.readFileSync(path.join(viewer, 'index.html'), 'utf8');
const grab = n => JSON.parse(html.match(new RegExp('const ' + n + ' = (.*?);\\n'))[1]);
const ORIG = grab('ORIG'), PURPOSE = grab('PURPOSE');
const items = [];
for (const id of ORIG) {
  const dir = path.join(viewer, 'img', id);
  copyImg(path.join(dir, 'cover.jpg'), path.join(root, 'images/original', id, 'cover.jpg'));
  copyImg(path.join(dir, 'sheet.jpg'), path.join(root, 'images/original', id, 'sheet.jpg'));
  items.push({ id: 'orig:' + id, key: id, name: id, source: 'original', purpose: PURPOSE[id] || '', sub: '', cover: `images/original/${id}/cover.jpg`, sheet: `images/original/${id}/sheet.jpg` });
}

// ---- new
const newDir = path.join(viewer, 'new-dna');
let assigned = {};
const pj = path.join(newDir, 'purposes.json');
if (fs.existsSync(pj)) assigned = JSON.parse(fs.readFileSync(pj, 'utf8')); else console.warn('purposes.json missing: falling back to dna.json / content.json');
let fromFile = 0;
for (const slug of fs.readdirSync(newDir).sort()) {
  const d = path.join(newDir, slug);
  if (!fs.existsSync(path.join(d, 'sheet.jpg'))) continue;
  const meta = JSON.parse(fs.readFileSync(path.join(d, 'dna.json'), 'utf8')).meta;
  let content = {}; try { content = JSON.parse(fs.readFileSync(path.join(d, 'content.json'), 'utf8')); } catch {}
  const a = assigned[slug];
  if (a) fromFile++;
  const purpose = (a && a.type) || meta.type_code || content.type || '';
  const sub = matchSub(purpose, (a && a.subtype) || content.subtype);
  copyImg(path.join(d, 'cover.jpg'), path.join(root, 'images/new', slug, 'cover.jpg'), MAX_COVER_W);
  copyImg(path.join(d, 'sheet.jpg'), path.join(root, 'images/new', slug, 'sheet.jpg'));
  items.push({ id: 'new:' + slug, key: slug, name: meta.name, source: 'new', purpose, sub, cover: `images/new/${slug}/cover.jpg`, sheet: `images/new/${slug}/sheet.jpg` });
}
// ---- user's saved tags from the old viewer (data/original-picks.json = its "dna-types.json" export), optional
const picksFile = path.join(root, 'data/original-picks.json');
let applied = 0, deprecatedCount = 0;
const P = fs.existsSync(picksFile) ? JSON.parse(fs.readFileSync(picksFile, 'utf8')) : null;
const depr = new Set(((P && P.deprecated) || []).map(d => String(d.id || d)));
for (const it of items) {
  it.purposes = [{ code: it.purpose, sub: it.sub }];
  if (!P || it.source !== 'original') continue;
  const types = (P.all && P.all[it.key]) || (P.changes || []).find(c => String(c.id) === it.key)?.types;
  const subOf = t => { const v = P.subpurposes && (P.subpurposes['orig:' + it.key] ?? P.subpurposes[it.key]); const s = typeof v === 'string' ? v : v && (v.type === t || !v.type) ? v.subtype : ''; return matchSub(t, s); };
  if (types && types.length) { it.purposes = types.map(t => ({ code: t, sub: subOf(t) })); applied++; }
  else it.purposes = [{ code: it.purpose, sub: subOf(it.purpose) }];
  it.purpose = it.purposes[0].code; it.sub = it.purposes[0].sub;
  if (depr.has(it.key)) { it.deprecated = true; deprecatedCount++; }
}
const out = { generated: new Date().toISOString().slice(0, 10), purposes, items };
fs.writeFileSync(path.join(root, 'src/data.json'), JSON.stringify(out));
const c = s => items.filter(i => i.source === s).length;
console.log(`picks file: ${P ? 'yes' : 'NO'}, types applied ${applied}, deprecated ${deprecatedCount}\noriginal ${c('original')}, new ${c('new')} (purposes.json rows used: ${fromFile}), no sub: ${items.filter(i => !i.sub).length}`);
