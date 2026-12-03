import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button, Label, ListBox, SearchField, Select, Slider, Tabs, ToggleButton, Tooltip } from '@heroui/react';
import { items, purposes, purposeByCode, effective, matchesPurpose, normPurposes, clearSubs, NO_SUB } from './lib/catalog.js';
import { load, save } from './lib/storage.js';
import Card, { ViewToggle } from './components/Card.jsx';
import Detail from './components/Detail.jsx';
import ExportModal from './components/ExportModal.jsx';
import { IconImages, IconMonitor, IconMoon, IconSun } from './components/icons.jsx';

const K_PICKS = 'dna-gallery-picks';
const K_REST = 'dna-gallery-restored';
const K_SUBS_CLEARED = 'dna-gallery-subs-cleared';
const K_VIEW = 'dna-gallery-view';
const K_UI = 'dna-gallery-ui';
const K_THEME = 'dna-gallery-theme';

function useWidth() {
  const [w, setW] = useState(() => window.innerWidth);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);
  return w;
}

function applyTheme(mode) {
  const dark = mode === 'dark' || (mode === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  const r = document.documentElement;
  r.classList.toggle('dark', dark);
  r.classList.toggle('light', !dark);
  r.setAttribute('data-theme', dark ? 'dark' : 'light');
  r.style.colorScheme = dark ? 'dark' : 'light';
}

function ThemeToggle() {
  const [mode, setMode] = useState(() => load(K_THEME, 'system'));
  useEffect(() => {
    applyTheme(mode);
    save(K_THEME, mode);
    if (mode !== 'system') return;
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const h = () => applyTheme('system');
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, [mode]);
  const next = { system: 'light', light: 'dark', dark: 'system' }[mode];
  const Icon = { system: IconMonitor, light: IconSun, dark: IconMoon }[mode];
  return (
    <Tooltip delay={300}>
      <Button isIconOnly variant="tertiary" aria-label={`Theme: ${mode}. Switch to ${next}`} onPress={() => setMode(next)}><Icon /></Button>
      <Tooltip.Content><p>Theme: {mode}</p></Tooltip.Content>
    </Tooltip>
  );
}

export default function App() {
  const ui0 = useMemo(() => load(K_UI, {}), []);
  const [tab, setTab] = useState(['new', 'dep'].includes(ui0.tab) ? ui0.tab : 'original');
  const [density, setDensity] = useState(Math.min(8, Math.max(2, ui0.density || 5)));
  const [picks, setPicks] = useState(() => {
    const saved = load(K_PICKS, {});
    if (load(K_SUBS_CLEARED, false)) return saved;
    const cleared = clearSubs(saved);
    save(K_PICKS, cleared);
    save(K_SUBS_CLEARED, true);
    return cleared;
  });
  const [restoredIds, setRestoredIds] = useState(() => { const v = load(K_REST, []); return Array.isArray(v) ? v : []; });
  const view0 = useMemo(() => load(K_VIEW, {}), []);
  const [globalView, setGlobalView] = useState(['cover', 'sheet', 'both'].includes(view0.global) ? view0.global : 'cover');
  const [purpose, setPurpose] = useState('ALL');
  const [sub, setSub] = useState('ALL');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);
  const [exportOpen, setExportOpen] = useState(false);
  const navIds = useRef([]);
  const width = useWidth();

  useEffect(() => { save(K_UI, { tab, density }); }, [tab, density]);
  useEffect(() => { save(K_PICKS, picks); }, [picks]);
  useEffect(() => { save(K_REST, restoredIds); }, [restoredIds]);
  useEffect(() => { save(K_VIEW, { global: globalView }); }, [globalView]);

  const restored = useMemo(() => new Set(restoredIds), [restoredIds]);
  const all = useMemo(() => items.map((i) => effective(i, picks, restored)), [picks, restored]);
  const byId = useMemo(() => Object.fromEntries(all.map((i) => [i.id, i])), [all]);

  const inTab = (i, t) => (t === 'dep' ? i.isDep : !i.isDep && i.source === (t === 'new' ? 'new' : 'original'));
  const tabItems = useMemo(() => all.filter((i) => inTab(i, tab)), [all, tab]);
  const counts = useMemo(() => ({
    original: all.filter((i) => inTab(i, 'original')).length,
    new: all.filter((i) => inTab(i, 'new')).length,
    dep: all.filter((i) => inTab(i, 'dep')).length,
  }), [all]);

  const q = query.trim().toLowerCase();
  const visible = useMemo(() => tabItems.filter((i) => !q || i.name.toLowerCase().includes(q) || i.id.toLowerCase().includes(q)), [tabItems, q]);

  const purposeCounts = useMemo(() => {
    const c = { ALL: visible.length };
    for (const p of purposes) c[p.code] = visible.filter((i) => matchesPurpose(i, p.code)).length;
    return c;
  }, [visible]);

  const inPurpose = useMemo(() => visible.filter((i) => matchesPurpose(i, purpose)), [visible, purpose]);
  const subCounts = useMemo(() => {
    const c = { ALL: inPurpose.length, '': 0 };
    if (purpose !== 'ALL') for (const i of inPurpose) { const e = i.purposes.find((p) => p.code === purpose); if (e) c[e.sub] = (c[e.sub] || 0) + 1; }
    return c;
  }, [inPurpose, purpose]);

  const filtered = useMemo(() => {
    if (sub === 'ALL' || purpose === 'ALL') return inPurpose;
    const want = sub === '__none' ? '' : sub;
    return inPurpose.filter((i) => i.purposes.some((p) => p.code === purpose && p.sub === want));
  }, [inPurpose, sub, purpose]);

  const onOpen = useCallback((id) => { navIds.current = filtered.map((i) => i.id); setOpenId(id); }, [filtered]);
  const step = useCallback((d) => {
    setOpenId((cur) => {
      const ids = navIds.current;
      const i = ids.indexOf(cur);
      const n = i + d;
      return i < 0 || n < 0 || n >= ids.length ? cur : ids[n];
    });
  }, []);

  const setPick = useCallback((id, list) => {
    setPicks((prev) => {
      const base = items.find((i) => i.id === id);
      const purposes = normPurposes({ purposes: list });
      const out = { ...prev };
      if (!purposes || JSON.stringify(purposes) === JSON.stringify(base.purposes)) delete out[id];
      else out[id] = { purposes };
      return out;
    });
  }, []);

  const restore = useCallback((id) => setRestoredIds((r) => (r.includes(id) ? r : [...r, id])), []);

  function pickTab(k) {
    setTab(String(k)); setPurpose('ALL'); setSub('ALL');
  }
  function pickPurpose(code) { setPurpose(code); setSub('ALL'); }

  const maxCols = width < 480 ? 2 : width < 768 ? 3 : width < 1024 ? 5 : 8;
  const cols = Math.min(density, maxCols);
  const openItem = openId ? byId[openId] : null;
  const pos = openItem ? navIds.current.indexOf(openId) : -1;
  const subs = purpose === 'ALL' ? [] : purposeByCode[purpose].subs;

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-[1800px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
          <h1 className="mr-auto text-lg font-semibold tracking-tight">Slide DNA Gallery</h1>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="primary" size="sm" onPress={() => setExportOpen(true)}><IconImages />Export all images</Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1800px] px-4 pb-16 pt-4 sm:px-6">
        <Tabs selectedKey={tab} onSelectionChange={pickTab}>
          <Tabs.ListContainer className="max-w-lg">
            <Tabs.List aria-label="DNA source">
              <Tabs.Tab id="original">DNA gốc <span className="ml-1.5 text-xs tabular-nums text-muted">{counts.original}</span><Tabs.Indicator /></Tabs.Tab>
              <Tabs.Tab id="new">DNA mới <span className="ml-1.5 text-xs tabular-nums text-muted">{counts.new}</span><Tabs.Indicator /></Tabs.Tab>
              <Tabs.Tab id="dep">Deprecated{counts.dep > 0 && <span className="ml-1.5 text-xs tabular-nums text-muted">{counts.dep}</span>}<Tabs.Indicator /></Tabs.Tab>
            </Tabs.List>
          </Tabs.ListContainer>
        </Tabs>

        <section aria-label="Filters" className="mt-4 flex flex-col gap-3">
 
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Purpose filter">
            {[{ code: 'ALL', name: 'All' }, ...purposes].map((p) => (
              <ToggleButton key={p.code} size="sm" className="dna-pfilter" data-purpose={p.code === 'ALL' ? undefined : p.code} isSelected={purpose === p.code} onChange={() => pickPurpose(p.code)} aria-label={`${p.name}, ${purposeCounts[p.code]} DNAs`}>
                {p.code !== 'ALL' && <span className="dna-dot" />}
                <span className="dna-pname" title={p.name}>{p.name}</span>
                <span className="text-xs tabular-nums opacity-70">{purposeCounts[p.code]}</span>
              </ToggleButton>
            ))}
          </div>

          <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
            <SearchField aria-label="Search by name or id" value={query} onChange={setQuery} variant="secondary" className="w-full sm:w-64">
              <SearchField.Group><SearchField.SearchIcon /><SearchField.Input placeholder="Search name or id" /><SearchField.ClearButton /></SearchField.Group>
            </SearchField>

            <Select aria-label="Sub-purpose filter" variant="secondary" className="w-full sm:w-72" isDisabled={purpose === 'ALL'} value={sub} onChange={(v) => setSub(String(v))} placeholder="Sub-purpose">
              <Select.Trigger><Select.Value /><Select.Indicator /></Select.Trigger>
              <Select.Popover>
                <ListBox>
                  <ListBox.Item id="ALL" textValue="All sub-purposes">All sub-purposes ({subCounts.ALL})<ListBox.ItemIndicator /></ListBox.Item>
                  <ListBox.Item id="__none" textValue={NO_SUB}>{NO_SUB} ({subCounts[''] || 0})<ListBox.ItemIndicator /></ListBox.Item>
                  {subs.map((s) => (<ListBox.Item key={s} id={s} textValue={s}>{s} ({subCounts[s] || 0})<ListBox.ItemIndicator /></ListBox.Item>))}
                </ListBox>
              </Select.Popover>
            </Select>

            <Slider aria-label="Columns" className="w-40" minValue={2} maxValue={8} step={1} value={density} onChange={(v) => setDensity(Array.isArray(v) ? v[0] : v)}>
              <div className="flex justify-between text-xs text-muted"><Label>Columns</Label><Slider.Output /></div>
              <Slider.Track><Slider.Fill /><Slider.Thumb /></Slider.Track>
            </Slider>

            <div className="ml-auto flex flex-wrap items-center gap-3">
              <ViewToggle value={globalView} onChange={setGlobalView} label="Default image view" />
              <span className="text-sm tabular-nums text-muted" aria-live="polite">{filtered.length} of {tabItems.length} DNAs</span>
            </div>
          </div>
        </section>

        {filtered.length ? (
          <div className="mt-5 grid gap-3 sm:gap-4" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
            {filtered.map((it) => (<Card key={it.id} it={it} view={globalView} onOpen={onOpen} onPick={setPick} onRestore={restore} />))}
          </div>
        ) : (
          <div className="mt-16 flex flex-col items-center gap-3 text-center">
            <p className="text-base font-medium">No DNAs match these filters</p>
            <p className="max-w-sm text-sm text-muted">{tab === 'dep' && !counts.dep ? 'No deprecated DNAs.' : 'Try another purpose or sub-purpose, or clear the search.'}</p>
            <Button variant="secondary" size="sm" onPress={() => { setQuery(''); setPurpose('ALL'); setSub('ALL'); }}>Clear filters</Button>
          </div>
        )}
      </main>

      <Detail it={openItem} pos={pos} total={navIds.current.length} onClose={() => setOpenId(null)} onStep={step} onPick={setPick} onRestore={restore} />
      <ExportModal isOpen={exportOpen} onOpenChange={setExportOpen} all={all} />

    </div>
  );
}
