import { ARTS, PACKS, THEMES } from '../data/packs.js';

// Doodle sizes beside the wax seal: desktop and phone 14 px, iPad 19 px.
const ART_SMALL = { size: 14, top: 21, inset: 7 };
const ART_LARGE = { size: 19, top: 25, inset: 13 };

function Doodle({ d, color, art, right }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" style={{ position: 'absolute', top: art.top + 'px', [right ? 'right' : 'left']: art.inset + 'px', width: art.size + 'px', height: art.size + 'px', transform: right ? 'rotate(12deg) scaleX(-1)' : 'rotate(-12deg)', fill: 'none', stroke: color, strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', opacity: 0.6 }}>
      <path d={d}></path>
    </svg>
  );
}

// One themed envelope: flap, wax seal with a doodle each side, pack name and sticker count.
function Envelope({ pk, onOpen, art, style }) {
  const t = THEMES[pk.id];
  const lbg = pk.id === 'baddie' ? '#2a1a1e' : 'transparent';
  const artC = pk.id === 'baddie' ? '#2a1a1e' : t.fg;
  return (
    <button className="env" onClick={() => onOpen(pk.id)} aria-label={'Open the ' + t.title + ' sticker sheet'} style={Object.assign({ background: t.env }, style)}>
      <span aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '29px', background: t.flap, clipPath: 'polygon(0 0, 100% 0, 50% 100%)', opacity: 0.95 }}></span>
      <span aria-hidden="true" style={{ position: 'absolute', top: '22px', left: '50%', width: '13px', height: '13px', marginLeft: '-6.5px', borderRadius: '50%', background: t.seal, boxShadow: '0 1px 2px rgba(0,0,0,.25), inset 0 0 0 2px rgba(255,255,255,.35)' }}></span>
      <Doodle d={ARTS[pk.id]} color={artC} art={art} />
      <Doodle d={ARTS[pk.id]} color={artC} art={art} right />
      <span style={{ position: 'absolute', left: '50%', bottom: '15px', transform: 'translateX(-50%)', padding: '1px 6px 0', borderRadius: '8px', background: lbg, textAlign: 'center', fontFamily: t.font, fontSize: Math.round(t.size * 0.78) + 'px', lineHeight: 1.1, color: t.fg, whiteSpace: 'nowrap' }}>{t.title}</span>
      <span style={{ position: 'absolute', left: '50%', bottom: '4px', transform: 'translateX(-50%)', padding: '0 6px', borderRadius: '6px', background: lbg, textAlign: 'center', fontFamily: "'DM Mono', monospace", fontSize: '8px', letterSpacing: '.5px', color: t.fg, whiteSpace: 'nowrap' }}>{pk.kinds.length + ' stickers'}</span>
    </button>
  );
}

const card = { background: '#fffdf8', borderRadius: '18px', padding: '14px 16px 16px', boxShadow: '0 1px 0 #e6ddcd, 0 10px 30px rgba(90,70,40,.08)', display: 'flex', flexDirection: 'column', gap: '10px' };
const label = { margin: 0, fontSize: '11px', letterSpacing: '1.4px', textTransform: 'uppercase', color: '#7a6a5a' };
const row = { display: 'flex', overflowX: 'auto', padding: '4px 2px 8px', margin: '-4px -2px -8px', scrollSnapType: 'x proximity' };

// The sticker packs, one envelope per pack.
// - desktop: a card whose grid rows share the spare height of the right column (never below 66 px).
// - tablet: a card with one swipeable row of 100 × 88 envelopes.
// - phone: just the swipeable row of 74 × 74 envelopes, for the bottom tray.
export default function EnvelopeGrid({ variant = 'desktop', cols = 3, onOpen }) {
  if (variant === 'tablet') {
    return (
      <div style={card}>
        <p style={label}>sticker packs · swipe for more</p>
        <div className="hscroll" style={Object.assign({ gap: '10px' }, row)}>
          {PACKS.map((pk) => <Envelope key={pk.id} pk={pk} onOpen={onOpen} art={ART_LARGE} style={{ flex: '0 0 100px', height: '88px', scrollSnapAlign: 'start' }} />)}
        </div>
      </div>
    );
  }
  if (variant === 'phone') {
    return (
      <div className="hscroll" style={Object.assign({ gap: '8px' }, row)}>
        {PACKS.map((pk) => <Envelope key={pk.id} pk={pk} onOpen={onOpen} art={ART_SMALL} style={{ flex: '0 0 74px', height: '74px', scrollSnapAlign: 'start' }} />)}
      </div>
    );
  }
  return (
    <div style={Object.assign({}, card, { flex: '1 1 auto', minHeight: 0 })}>
      <p style={label}>sticker packs</p>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gridAutoRows: 'minmax(66px, 1fr)', gap: '7px', flex: '1 1 auto', minHeight: 0 }}>
        {PACKS.map((pk) => <Envelope key={pk.id} pk={pk} onOpen={onOpen} art={ART_SMALL} style={{ height: 'auto' }} />)}
      </div>
    </div>
  );
}
