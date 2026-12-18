import { OBJECTS } from '../data/objects.js';

// The object tabs: a column on desktop, a swipeable row of chips on tablet and phone.
export default function ObjectList({ variant = 'desktop', current, onPick }) {
  if (variant !== 'desktop') {
    const phone = variant === 'phone';
    return (
      <nav aria-label="Objects" className="hscroll" style={{ flexShrink: 0, display: 'flex', gap: '6px', overflowX: 'auto', padding: '2px 2px 4px', margin: '0 -2px', scrollSnapType: 'x proximity' }}>
        {OBJECTS.map((o) => {
          const sel = o.id === current;
          return (
            <button key={o.id} className="tab" onClick={() => onPick(o.id)} aria-pressed={sel ? 'true' : 'false'} style={{ flexShrink: 0, scrollSnapAlign: 'start', height: phone ? '34px' : '36px', padding: '0 13px', borderRadius: '8px', border: '1px solid ' + (sel ? '#3a2e24' : '#cdbfa8'), background: sel ? '#3a2e24' : 'transparent', color: sel ? '#fbf6ec' : '#3a2e24', fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: phone ? '14px' : '15px', lineHeight: 1, textAlign: 'left', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', cursor: 'pointer' }}>{o.name}</button>
          );
        })}
      </nav>
    );
  }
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
