import { PACKS, THEMES } from '../data/packs.js';

// The "sticker packs" card: one themed envelope per pack. The card takes the spare height of
// the right column and the rows share it, so the envelopes grow taller (never below 66 px).
export default function EnvelopeGrid({ cols = 3, onOpen }) {
  return (
    <div style={{ background: '#fffdf8', borderRadius: '18px', padding: '14px 16px 16px', boxShadow: '0 1px 0 #e6ddcd, 0 10px 30px rgba(90,70,40,.08)', display: 'flex', flexDirection: 'column', gap: '10px', flex: '1 1 auto', minHeight: 0 }}>
      <p style={{ margin: 0, fontSize: '11px', letterSpacing: '1.4px', textTransform: 'uppercase', color: '#7a6a5a' }}>sticker packs</p>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gridAutoRows: 'minmax(66px, 1fr)', gap: '7px', flex: '1 1 auto', minHeight: 0 }}>
        {PACKS.map((pk) => {
          const t = THEMES[pk.id];
          const lbg = pk.id === 'baddie' ? '#2a1a1e' : 'transparent';
          return (
            <button key={pk.id} className="env" onClick={() => onOpen(pk.id)} aria-label={'Open the ' + t.title + ' sticker sheet'} style={{ background: t.env, height: 'auto' }}>
              <span aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '29px', background: t.flap, clipPath: 'polygon(0 0, 100% 0, 50% 100%)', opacity: 0.95 }}></span>
              <span aria-hidden="true" style={{ position: 'absolute', top: '22px', left: '50%', width: '13px', height: '13px', marginLeft: '-6.5px', borderRadius: '50%', background: t.seal, boxShadow: '0 1px 2px rgba(0,0,0,.25), inset 0 0 0 2px rgba(255,255,255,.35)' }}></span>
              <span style={{ position: 'absolute', left: '50%', bottom: '15px', transform: 'translateX(-50%)', padding: '1px 6px 0', borderRadius: '8px', background: lbg, textAlign: 'center', fontFamily: t.font, fontSize: Math.round(t.size * 0.78) + 'px', lineHeight: 1.1, color: t.fg, whiteSpace: 'nowrap' }}>{t.title}</span>
              <span style={{ position: 'absolute', left: '50%', bottom: '4px', transform: 'translateX(-50%)', padding: '0 6px', borderRadius: '6px', background: lbg, textAlign: 'center', fontFamily: "'DM Mono', monospace", fontSize: '8px', letterSpacing: '.5px', color: t.fg, whiteSpace: 'nowrap' }}>{pk.kinds.length + ' stickers'}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
