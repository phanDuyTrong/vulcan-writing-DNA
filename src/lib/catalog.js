import data from '../data.json';

export const purposes = data.purposes;
export const purposeByCode = Object.fromEntries(purposes.map((p) => [p.code, p]));
export const NO_SUB = '(no sub-purpose)';
export const items = data.items;

export function subValid(code, sub) {
  return !sub || !!purposeByCode[code]?.subs.includes(sub);
}

/** Normalise a stored pick (new {purposes} or old {purpose,sub,also}) into a valid purposes list, or null. */
export function normPurposes(p) {
  let list = null;
  if (p && Array.isArray(p.purposes)) list = p.purposes;
  else if (p && p.purpose) list = [{ code: p.purpose, sub: p.sub || '' }, ...(p.also || []).map((c) => ({ code: c, sub: '' }))];
  if (!list) return null;
  const seen = new Set();
  const out = [];
  for (const e of list) {
    if (!e || !purposeByCode[e.code] || seen.has(e.code)) continue;
    seen.add(e.code);
    out.push({ code: e.code, sub: subValid(e.code, e.sub) ? e.sub || '' : '' });
  }
  return out.length ? out : null;
}

/** One-time cleanup: drop sub-purposes saved before they were cleared everywhere. */
export function clearSubs(picks) {
  return Object.fromEntries(
    Object.entries(picks || {}).map(([id, p]) => {
      const list = normPurposes(p);
      return [id, list ? { purposes: list.map((e) => ({ code: e.code, sub: '' })) } : p];
    }),
  );
}

/** Apply user overrides + restored flags on top of the generated defaults. */
export function effective(item, picks, restored) {
  const list = normPurposes(picks[item.id]) || item.purposes;
  return {
    ...item,
    purposes: list,
    purpose: list[0].code,
    sub: list[0].sub,
    isDep: !!item.deprecated && !restored.has(item.id),
  };
}

export function matchesPurpose(it, code) {
  return code === 'ALL' || it.purposes.some((p) => p.code === code);
}

const BAD = /[\\:*?"<>|\u0000-\u001f]/g;
export function safeSegment(s, max = 80) {
  let out = String(s ?? '').replace(/\//g, '-').replace(BAD, '').trim();
  out = out.slice(0, max).replace(/[. ]+$/, '').trim();
  return out || '_';
}

export function sourceLabel(it) {
  return it.source === 'new' ? 'new' : 'original';
}

export function fileName(it, kind) {
  return `${safeSegment(it.name, 100)} [${sourceLabel(it)}] ${kind}.jpg`;
}

/** Folders (without the DNA name) for the chosen levels; '' = ZIP root. Deprecated ones under "Deprecated/". */
export function foldersFor(it, levels = { purpose: true, sub: false }) {
  const folders = it.purposes.map((p) =>
    [
      it.isDep && 'Deprecated',
      levels.purpose && safeSegment(purposeByCode[p.code]?.name || p.code),
      levels.sub && safeSegment(p.sub || NO_SUB),
    ].filter(Boolean).join('/'),
  );
  return [...new Set(folders)];
}
