import { purposeByCode } from '../lib/catalog.js';

export default function PurposeChip({ code, sub }) {
  const name = purposeByCode[code]?.name || code;
  return (
    <div className="dna-pchip" data-purpose={code} title={sub ? `${name}: ${sub}` : name}>
      <span>{name}</span>
      {sub ? <span className="dna-psub">{sub}</span> : null}
    </div>
  );
}
