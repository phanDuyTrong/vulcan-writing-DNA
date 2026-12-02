import { Checkbox, Label, ListBox, Select } from '@heroui/react';
import { purposes, purposeByCode, NO_SUB } from '../lib/catalog.js';

/** Multi-select purposes (first = primary) with one optional sub-purpose each. onChange(purposes[]). */
export default function TagEditor({ it, onChange }) {
  const list = it.purposes;
  const has = (c) => list.find((p) => p.code === c);

  function toggle(code, on) {
    if (on) onChange([...list, { code, sub: '' }]);
    else if (list.length > 1) onChange(list.filter((p) => p.code !== code));
  }
  function setSub(code, sub) {
    onChange(list.map((p) => (p.code === code ? { ...p, sub } : p)));
  }

  return (
    <div className="flex flex-col gap-1.5" role="group" aria-label="Purposes">
      {purposes.map((p) => {
        const cur = has(p.code);
        return (
          <div key={p.code} className="flex flex-col gap-1.5" data-purpose={p.code}>
            <Checkbox isSelected={!!cur} isDisabled={!!cur && list.length === 1} onChange={(v) => toggle(p.code, v)}>
              <Checkbox.Content>
                <Checkbox.Control><Checkbox.Indicator /></Checkbox.Control>
                <span className="dna-dot" />
                <span className="text-sm">{p.name}</span>
                {cur && list[0].code === p.code && <span className="ml-1 text-[11px] text-muted">primary</span>}
              </Checkbox.Content>
            </Checkbox>
            {cur && (
              <Select aria-label={`Sub-purpose for ${p.name}`} className="ml-6" variant="secondary" value={cur.sub || '__none'} onChange={(v) => setSub(p.code, v === '__none' ? '' : String(v))}>
                <Select.Trigger><Select.Value /><Select.Indicator /></Select.Trigger>
                <Select.Popover>
                  <ListBox>
                    <ListBox.Item id="__none" textValue={NO_SUB}>{NO_SUB}<ListBox.ItemIndicator /></ListBox.Item>
                    {purposeByCode[p.code].subs.map((s) => (<ListBox.Item key={s} id={s} textValue={s}>{s}<ListBox.ItemIndicator /></ListBox.Item>))}
                  </ListBox>
                </Select.Popover>
              </Select>
            )}
          </div>
        );
      })}
    </div>
  );
}
