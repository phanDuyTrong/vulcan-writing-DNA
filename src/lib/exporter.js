import { Zip, ZipPassThrough } from 'fflate';
import { foldersFor, fileName, sourceLabel, safeSegment } from './catalog.js';

export function isFileProtocol() {
  return typeof location !== 'undefined' && location.protocol === 'file:';
}

export const FILE_MSG =
  'Export needs the page to be served over http(s). Double-click start.command (macOS) / start.sh (Linux) / start.bat (Windows) in this folder, or run npx serve / python3 -m http.server; it also works on GitHub Pages.';

/** [[kind, src]] of the contact sheets: one for most DNAs, three for the 36-slide ones. */
export const sheetFiles = (it) => (it.sheets ? it.sheets.map((src, i) => [`sheet-${i + 1}`, src]) : [['sheet', it.sheet]]);

/** Plan: [{path, src}] with collision-free DNA folder names. A DNA is written once per purpose. */
export function planEntries(list, kind, includeDep = false, levels) {
  const kinds = kind === 'both' ? ['cover', 'sheet'] : [kind];
  const used = new Map();
  const out = [];
  for (const it of list) {
    if (it.isDep && !includeDep) continue;
    for (const folder of foldersFor(it, levels)) {
      let base = safeSegment(it.name);
      const dir = (name) => (folder ? `${folder}/${name}` : name);
      const slot = dir(base).toLowerCase();
      if (used.has(slot) && used.get(slot) !== it.id) base = safeSegment(`${it.name} (${it.key})`);
      used.set(dir(base).toLowerCase(), it.id);
      for (const k of kinds) {
        const nm = base === safeSegment(it.name) ? it : { ...it, name: base };
        for (const [kk, src] of k === 'sheet' ? sheetFiles(it) : [[k, it[k]]]) out.push({ path: `${dir(base)}/${fileName(nm, kk)}`, src });
      }
    }
  }
  return out;
}

export async function buildZip(entries, { onProgress, signal }) {
  const chunks = [];
  let failed = null;
  const zip = new Zip((err, chunk) => {
    if (err) failed = err;
    else chunks.push(chunk);
  });
  for (let i = 0; i < entries.length; i++) {
    if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
    const e = entries[i];
    let res;
    try {
      res = await fetch(e.src, { signal });
    } catch (err) {
      if (err.name === 'AbortError') throw err;
      const ex = new Error(i === 0 ? 'BLOCKED' : `Could not load ${e.src}`);
      throw ex;
    }
    if (!res.ok) throw new Error(`Could not load ${e.src} (${res.status})`);
    const buf = new Uint8Array(await res.arrayBuffer());
    const f = new ZipPassThrough(e.path);
    zip.add(f);
    f.push(buf, true);
    if (failed) throw failed;
    onProgress(i + 1);
    if (i % 4 === 3) await new Promise((r) => setTimeout(r, 0));
  }
  zip.end();
  if (failed) throw failed;
  return new Blob(chunks, { type: 'application/zip' });
}

export function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

export function downloadUrl(href, name) {
  const a = document.createElement('a');
  a.href = href;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export { sourceLabel };
