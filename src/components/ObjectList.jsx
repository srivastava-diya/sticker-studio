import { OBJECTS } from '../data/objects.js';

// The column of object tabs on the left.
export default function ObjectList({ current, onPick }) {
  return (
    <nav aria-label="Objects" style={{ width: '112px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '5px' }}>
      {OBJECTS.map((o) => {
        const sel = o.id === current;
        return (
          <button key={o.id} className="tab" onClick={() => onPick(o.id)} aria-pressed={sel ? 'true' : 'false'} style={{ height: '26px', padding: '0 9px', borderRadius: '6px', border: '1px solid ' + (sel ? '#3a2e24' : '#cdbfa8'), background: sel ? '#3a2e24' : 'transparent', color: sel ? '#fbf6ec' : '#3a2e24', fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '14px', lineHeight: 1, textAlign: 'left', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', cursor: 'pointer' }}>{o.name}</button>
        );
      })}
    </nav>
  );
}
