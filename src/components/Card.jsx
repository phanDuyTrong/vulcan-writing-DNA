import { memo } from 'react';
import { Button, Popover, ToggleButton, ToggleButtonGroup } from '@heroui/react';
import PurposeChip from './PurposeChip.jsx';
import TagEditor from './TagEditor.jsx';
import { IconRestore, IconTag } from './icons.jsx';

export const VIEWS = [['cover', 'Cover'], ['sheet', 'Sheet'], ['both', 'Both']];

export function ViewToggle({ value, onChange, label = 'Image view' }) {
  return (
    <ToggleButtonGroup size="sm" aria-label={label} selectionMode="single" disallowEmptySelection selectedKeys={new Set([value])} onSelectionChange={(k) => { const v = [...k][0]; if (v) onChange(String(v)); }}>
      {VIEWS.map(([id, text], i) => (
        <ToggleButton key={id} id={id}>{i > 0 && <ToggleButtonGroup.Separator />}{text}</ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}

function Card({ it, view, onOpen, onPick, onRestore }) {
  const dep = it.isDep;
  return (
    <div className="dna-card">
      <div className="dna-media">
        <button type="button" className="dna-open" onClick={() => onOpen(it.id)} aria-label={`Open ${it.name} (${it.source})`}>
          {view !== 'sheet' && <img className="dna-thumb" src={it.cover} alt="" loading="lazy" decoding="async" />}
          {view !== 'cover' && <img className="dna-thumb" src={it.sheet} alt="" loading="lazy" decoding="async" />}
        </button>
      </div>
      <div className="flex flex-col gap-2 p-3">
        <button type="button" className="dna-open truncate font-mono text-[12px] font-medium text-foreground" title={it.name} onClick={() => onOpen(it.id)}>{it.name}</button>
        <div className="flex min-w-0 flex-wrap items-start gap-1.5">
          {it.purposes.map((p) => (<PurposeChip key={p.code} code={p.code} sub={p.sub} />))}
        </div>
        <div className="flex items-center gap-2">
          <Popover>
            <Button size="sm" variant="tertiary" aria-label={`Edit tags for ${it.name}`}><IconTag />Tags</Button>
            <Popover.Content placement="bottom start" className="w-80 max-w-[calc(100vw-1.5rem)]">
              <Popover.Dialog className="max-h-[min(70dvh,34rem)] overflow-y-auto">
                <Popover.Heading className="mb-2 text-sm font-medium">Tags</Popover.Heading>
                <TagEditor it={it} onChange={(list) => onPick(it.id, list)} />
              </Popover.Dialog>
            </Popover.Content>
          </Popover>
          {dep && <Button size="sm" variant="secondary" onPress={() => onRestore(it.id)}><IconRestore />Restore</Button>}
        </div>
      </div>
    </div>
  );
}
export default memo(Card);
