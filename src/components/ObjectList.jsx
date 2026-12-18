import { useEffect, useRef, useState } from 'react';
import { OBJECTS } from '../data/objects.js';

// The object tabs: a column on desktop, a swipeable row of chips on tablet and phone. The row has a
// small arrow at its right end showing there's more; tapping it scrolls on, and it goes at the end.
export default function ObjectList({ variant = 'desktop', current, onPick }) {
  const row = useRef(null);
  const [more, setMore] = useState(false);
  useEffect(() => {
    const el = row.current;
    if (!el) { return undefined; }
    const read = () => setMore(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    read();
    el.addEventListener('scroll', read, { passive: true });
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => { el.removeEventListener('scroll', read); ro.disconnect(); };
  }, [variant]);
  if (variant !== 'desktop') {
    const phone = variant === 'phone';
    const step = () => { const el = row.current; if (el) { el.scrollBy({ left: el.clientWidth * 0.6, behavior: 'smooth' }); } };
    return (
      <div style={{ position: 'relative', flexShrink: 0 }}>
      <nav ref={row} aria-label="Objects" className="hscroll" style={{ flexShrink: 0, display: 'flex', gap: '6px', overflowX: 'auto', padding: '2px 2px 4px', margin: '0 -2px', scrollSnapType: 'x proximity' }}>
        {OBJECTS.map((o) => {
          const sel = o.id === current;
          return (
            <button key={o.id} className="tab" onClick={() => onPick(o.id)} aria-pressed={sel ? 'true' : 'false'} style={{ flexShrink: 0, scrollSnapAlign: 'start', height: phone ? '34px' : '36px', padding: '0 13px', borderRadius: '8px', border: '1px solid ' + (sel ? '#3a2e24' : '#cdbfa8'), background: sel ? '#3a2e24' : 'transparent', color: sel ? '#fbf6ec' : '#3a2e24', fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: phone ? '14px' : '15px', lineHeight: 1, textAlign: 'left', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', cursor: 'pointer' }}>{o.name}</button>
          );
        })}
      </nav>
      {more && (
        <div style={{ position: 'absolute', top: 0, right: '-2px', bottom: '4px', width: '52px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', background: 'linear-gradient(90deg, rgba(247,241,230,0), #f7f1e6 60%)', pointerEvents: 'none' }}>
          <button onClick={step} aria-label="More objects" style={{ pointerEvents: 'auto', width: '26px', height: '26px', borderRadius: '50%', border: '1px solid #cdbfa8', background: '#fffdf8', color: '#3a2e24', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 6px rgba(60,40,20,.12)' }}>
            <span className="nudge" aria-hidden="true" style={{ fontSize: '13px', lineHeight: 1 }}>→</span>
          </button>
        </div>
      )}
      </div>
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
