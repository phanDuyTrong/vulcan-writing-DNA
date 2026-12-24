import { useEffect, useRef } from 'react';
import { Button, Chip, Modal } from '@heroui/react';
import { fileName } from '../lib/catalog.js';
import PurposeChip from './PurposeChip.jsx';
import TagEditor from './TagEditor.jsx';
import { downloadUrl, sheetFiles } from '../lib/exporter.js';
import { IconChevL, IconChevR, IconDownload } from './icons.jsx';

const TYPING = 'input, textarea, select, [contenteditable="true"], [role="listbox"], [role="option"], [role="combobox"], [aria-haspopup="listbox"]';

export default function Detail({ it, pos, total, onClose, onStep, onPick, onRestore }) {
  const open = !!it;
  const stepRef = useRef(onStep);
  stepRef.current = onStep;

  useEffect(() => {
    if (!open) return;
    const h = (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.target instanceof Element && e.target.closest(TYPING)) return;
      e.preventDefault();
      stepRef.current(e.key === 'ArrowLeft' ? -1 : 1);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open]);

  return (
    <Modal.Backdrop isOpen={open} onOpenChange={(o) => !o && onClose()}>
      <Modal.Container size="cover">
        <Modal.Dialog aria-label={it ? `DNA ${it.name}` : 'DNA detail'} className="max-h-[calc(100dvh-2rem)] sm:max-h-[calc(100dvh-5rem)]">
          {it && (
            <>
              <Modal.CloseTrigger />
              <Modal.Header className="flex-row items-center gap-3 pr-12">
                <div className="flex shrink-0 items-center gap-1">
                  <Button isIconOnly size="sm" variant="secondary" aria-label="Previous DNA" isDisabled={pos <= 0} onPress={() => onStep(-1)}><IconChevL /></Button>
                  <Button isIconOnly size="sm" variant="secondary" aria-label="Next DNA" isDisabled={pos < 0 || pos >= total - 1} onPress={() => onStep(1)}><IconChevR /></Button>
                </div>
                <Modal.Heading className="min-w-0 truncate font-mono text-sm">{it.name}</Modal.Heading>
                <span className="shrink-0 text-xs text-muted tabular-nums">{pos >= 0 ? `${pos + 1} / ${total}` : ''}</span>
              </Modal.Header>
              <Modal.Body className="grid min-h-0 grid-cols-1 gap-5 overflow-y-auto lg:grid-cols-[minmax(0,1fr)_300px]">
                <div className="min-w-0">
                  {(it.sheets || [it.sheet]).map((src, i) => (
                    <img key={it.id + i} src={src} alt={`Contact sheet ${i + 1} for ${it.name}`} decoding="async" className={`w-full rounded-xl bg-default${i ? ' mt-3' : ''}`} style={{ boxShadow: '0 0 0 1px var(--border)' }} />
                  ))}
                </div>
                <aside className="flex min-w-0 flex-col gap-4">
                  <img key={it.id + 'c'} src={it.cover} alt={`Cover of ${it.name}`} className="w-full rounded-xl bg-default" style={{ aspectRatio: '16/9', objectFit: 'cover', boxShadow: '0 0 0 1px var(--border)' }} />
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Chip size="sm" variant="soft">{it.source === 'new' ? 'DNA mới' : 'DNA gốc'}</Chip>
                    {it.isDep && <Chip size="sm" variant="soft" color="danger">Deprecated</Chip>}
                  </div>
                  <div className="flex flex-wrap items-start gap-1.5">
                    {it.purposes.map((p) => (<PurposeChip key={p.code} code={p.code} sub={p.sub} />))}
                  </div>

                  <TagEditor it={it} onChange={(list) => onPick(it.id, list)} />

                  <div className="flex flex-col gap-2">
                    <Button variant="primary" onPress={() => downloadUrl(it.cover, fileName(it, 'cover'))}><IconDownload />Download cover</Button>
                    <Button variant="secondary" onPress={() => sheetFiles(it).forEach(([k, src]) => downloadUrl(src, fileName(it, k)))}><IconDownload />Download {it.sheets ? 'sheets' : 'sheet'}</Button>
                    {it.isDep && <Button variant="secondary" onPress={() => onRestore(it.id)}>Restore</Button>}
                  </div>
                  <p className="text-xs text-muted">Use the left and right arrow keys to move between DNAs. Esc closes.</p>
                </aside>
              </Modal.Body>
            </>
          )}
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}
