import { useRef, useState } from 'react';
import { Alert, Button, Checkbox, Label, Modal, ProgressBar, ToggleButton, ToggleButtonGroup } from '@heroui/react';
import { buildZip, downloadBlob, FILE_MSG, isFileProtocol, planEntries } from '../lib/exporter.js';

function Group({ label, value, onChange, options, disabled }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium">{label}</span>
      <ToggleButtonGroup aria-label={label} selectionMode="single" disallowEmptySelection isDisabled={disabled} selectedKeys={new Set([value])} onSelectionChange={(k) => { const v = [...k][0]; if (v) onChange(String(v)); }}>
        {options.map(([id, text], i) => (
          <ToggleButton key={id} id={id}>{i > 0 && <ToggleButtonGroup.Separator />}{text}</ToggleButton>
        ))}
      </ToggleButtonGroup>
    </div>
  );
}

export default function ExportModal({ isOpen, onOpenChange, all }) {
  const [scope, setScope] = useState('both');
  const [kind, setKind] = useState('cover');
  const [incDep, setIncDep] = useState(false);
  const [byPurpose, setByPurpose] = useState(true);
  const [bySub, setBySub] = useState(false);
  const [state, setState] = useState('idle'); // idle | running | done | error | blocked
  const [done, setDone] = useState(0);
  const [msg, setMsg] = useState('');
  const abort = useRef(null);

  const list = all.filter((i) => scope === 'both' || i.source === scope);
  const entries = planEntries(list, kind, incDep, { purpose: byPurpose, sub: bySub });
  const tree = [byPurpose && 'Purpose', bySub && 'Sub-purpose', 'DNA'].filter(Boolean).join(' / ');
  const running = state === 'running';

  async function start() {
    setMsg('');
    setDone(0);
    if (isFileProtocol()) { setState('blocked'); setMsg(FILE_MSG); return; }
    const ac = new AbortController();
    abort.current = ac;
    setState('running');
    try {
      const blob = await buildZip(entries, { onProgress: setDone, signal: ac.signal });
      downloadBlob(blob, 'vulcan-writing-dna-export.zip');
      setState('done');
    } catch (e) {
      if (e.name === 'AbortError') { setState('idle'); setDone(0); }
      else if (e.message === 'BLOCKED') { setState('blocked'); setMsg(FILE_MSG); }
      else { setState('error'); setMsg(e.message || 'Export failed.'); }
    }
  }

  function close(o) {
    if (!o && running) abort.current?.abort();
    if (!o) { setState('idle'); setDone(0); setMsg(''); }
    onOpenChange(o);
  }

  const pct = entries.length ? (done / entries.length) * 100 : 0;

  return (
    <Modal.Backdrop isOpen={isOpen} onOpenChange={close} isDismissable={!running}>
      <Modal.Container size="md">
        <Modal.Dialog aria-label="Export all images">
          <Modal.CloseTrigger />
          <Modal.Header><Modal.Heading>Export all images</Modal.Heading></Modal.Header>
          <Modal.Body className="flex flex-col gap-5">
            <p className="text-sm text-muted">Builds one ZIP in your browser, organised as {tree}, using your current tags.{byPurpose && ' A DNA with several purposes appears under each one.'}</p>
            <Group label="Scope" value={scope} onChange={setScope} disabled={running} options={[['original', 'DNA gốc'], ['new', 'DNA mới'], ['both', 'Both']]} />
            <Group label="Images" value={kind} onChange={setKind} disabled={running} options={[['cover', 'Cover'], ['sheet', 'Sheet'], ['both', 'Both']]} />
            <div className="flex flex-col gap-2" role="group" aria-label="Folder level">
              <span className="text-sm font-medium">Folder level</span>
              <div className="flex gap-5">
                {[['Purpose', byPurpose, setByPurpose], ['Sub-purpose', bySub, setBySub]].map(([text, on, set]) => (
                  <Checkbox key={text} isSelected={on} isDisabled={running} onChange={set}>
                    <Checkbox.Content>
                      <Checkbox.Control><Checkbox.Indicator /></Checkbox.Control>
                      <span className="text-sm">{text}</span>
                    </Checkbox.Content>
                  </Checkbox>
                ))}
              </div>
            </div>
            <Checkbox isSelected={incDep} isDisabled={running} onChange={setIncDep}>
              <Checkbox.Content>
                <Checkbox.Control><Checkbox.Indicator /></Checkbox.Control>
                <span className="text-sm">Include deprecated (under a Deprecated folder)</span>
              </Checkbox.Content>
            </Checkbox>
            <ProgressBar aria-label="Export progress" value={pct} color={state === 'done' ? 'success' : 'accent'}>
              <Label>{done} / {entries.length} files</Label>
              <ProgressBar.Output />
              <ProgressBar.Track><ProgressBar.Fill /></ProgressBar.Track>
            </ProgressBar>
            {(state === 'blocked' || state === 'error') && (
              <Alert status={state === 'blocked' ? 'warning' : 'danger'}>
                <Alert.Indicator />
                <Alert.Content><Alert.Description>{msg}</Alert.Description></Alert.Content>
              </Alert>
            )}
            {state === 'done' && (
              <Alert status="success"><Alert.Indicator /><Alert.Content><Alert.Description>Done. vulcan-writing-dna-export.zip was downloaded.</Alert.Description></Alert.Content></Alert>
            )}
          </Modal.Body>
          <Modal.Footer>
            {running ? (
              <Button variant="secondary" onPress={() => abort.current?.abort()}>Cancel</Button>
            ) : (
              <>
                <Button variant="secondary" slot="close">Close</Button>
                <Button isDisabled={!entries.length} onPress={start}>Export {entries.length} files</Button>
              </>
            )}
          </Modal.Footer>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}
